// 授權輪替的純邏輯：不碰網路、不碰畫面，瀏覽器與 node 都能跑。
// 規則與 Python 版 gadmin_license/rotate.py、plan.py 一致（改一邊要同步改另一邊，tests/logic.test.mjs 逐項比對）。

export const SKUS = {
  "ai-pro": { product: "101047", sku: "1010470004", name: "Google AI Pro for Education", short: "AI Pro" },
  "teaching-learning": { product: "101037", sku: "1010370001", name: "Teaching and Learning Upgrade", short: "T&L" },
  "plus": { product: "101031", sku: "1010310008", name: "Education Plus", short: "Plus" },
  "plus-staff": { product: "101031", sku: "1010310009", name: "Education Plus (Staff)", short: "Plus (Staff)" },
};
// Fundamentals、Gmail Only、封存使用者 SKU 受保護，網頁不提供也不接受

export const DEFAULT_MAX = 500; // 單次執行預設上限；預演畫面可調高，但不超過 HARD_MAX（2026-11-25 Steve 要測極限，原本固定 30）
export const HARD_MAX = 3000;
export const SETTLE_SECONDS = 8; // 收回後、指派前先等幾秒（Google 寫入約 10～20 秒才讀得到）
export const QUOTA_RETRY_WAITS =[5, 10, 20, 40, 60]; // 剛收回的位子要幾秒才釋出（2026-11-22 實測）

export function parseEmails(text) {
  const seen = new Set();
  for (const part of String(text || "").split(/[\s,;，；]+/)) {
    const e = part.trim().toLowerCase();
    if (e.includes("@")) seen.add(e);
  }
  return [...seen];
}

export function classify(status, message) {
  const m = (message || "").toLowerCase();
  if (/rate ?limit|too many requests|user rate/i.test(message || "") || status === 429) return "transient"; // Directory API 超過頻率限制會回 403 rateLimitExceeded，要重試不是沒權限
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 409 || m.includes("already")) return "already";
  if (m.includes("mutually exclusive") || m.includes("conflict")) return "conflict";
  if (["not enough", "enough available", "aren't enough", "insufficient", "quota", "exceed", "no available", "no licenses"]
    .some((w) => m.includes(w))) return "quota";
  if (status === 429 || status >= 500) return "transient";
  return "other";
}

// users: [{email, suspended, archived}]；holders: Set(信箱)；回傳 {actions:[{op,email,reason}], warnings:[]}
// op：remove／add／skip／error。先收回、再指派。
export function planRotation({ add, revoke, keep = [], users, holders }) {
  const byEmail = new Map(users.map((u) => [u.email.toLowerCase(), u]));
  const protectedSet = new Set(keep.map((e) => e.toLowerCase()));
  const warnings = [];
  const addSet = new Set(add);
  const actions = [];

  const both = revoke.filter((e) => addSet.has(e));
  for (const e of both) warnings.push(`${e} 同時出現在「要收回」與「要指派」，請修正名單`);

  const judge = (email, mode) => {
    const u = byEmail.get(email);
    if (protectedSet.has(email)) return { op: "skip", email, reason: "在保留名單，不異動" };
    if (!u) return { op: "error", email, reason: "目錄裡找不到這個使用者" };
    if (u.archived) return { op: "skip", email, reason: "封存使用者，不能指派一般授權" };
    if (u.suspended) return { op: "skip", email, reason: "已停權" };
    if (mode === "remove") return holders.has(email) ? { op: "remove", email, reason: "目前有此授權" } : null; // 本來就沒有：不列，免得洗版
    return holders.has(email) ? { op: "skip", email, reason: "已有此授權" } : { op: "add", email, reason: "沒有此授權" };
  };

  for (const e of revoke) { if (!addSet.has(e)) { const a = judge(e, "remove"); if (a) actions.push(a); } }
  for (const e of add) { if (!both.includes(e)) actions.push(judge(e, "add")); }
  return { actions, warnings, conflicts: both };
}

export function counts(actions) {
  const c = { add: 0, remove: 0, skip: 0, error: 0 };
  for (const a of actions) c[a.op]++;
  return c;
}

// available：後台訂閱頁的可用數（沒填就是 null）。收回的位子可重用。回傳空字串＝沒問題。
export function checkAvailable(actions, available) {
  if (available === null || available === undefined || available === "") return "";
  const c = counts(actions);
  const n = Number(available);
  if (c.add > n + c.remove) return `可用授權只有 ${n}，收回 ${c.remove} 位後仍不夠指派 ${c.add} 位（缺 ${c.add - n - c.remove}）`;
  return "";
}

// 只檢查「這次真的動過的人」：指派的要有、收回的不能有。被跳過的人（停權、保留名單、本來就沒有）不算。
export function verifyAfter(actions, holdersNow) {
  const problems = [];
  for (const a of actions) {
    if (a.op === "add" && !holdersNow.has(a.email)) problems.push(`${a.email} 應該有授權但沒有`);
    if (a.op === "remove" && holdersNow.has(a.email)) problems.push(`${a.email} 應該被收回但還有授權`);
  }
  return problems;
}

// 執行：api = {addLicense(email), removeLicense(email)}；回傳 {ok, failed, stopped, rows}
export const CONCURRENCY = 5; // 同一類動作（全部收回、全部指派）同時送幾筆；Google 有頻率限制，太多會被擋（2026-11-26 原本一筆一筆做，10 筆要 25 秒）
export async function execute(actions, api, { maxChanges = DEFAULT_MAX, concurrency = CONCURRENCY, settle = SETTLE_SECONDS, sleep = (s) => new Promise((r) => setTimeout(r, s * 1000)), onRow = () => {}, onWait = () => {} } = {}) {
  const todo = actions.filter((a) => a.op === "add" || a.op === "remove");
  if (todo.length > maxChanges) throw new Error(`要異動 ${todo.length} 位，超過上限 ${maxChanges}，已中止`);
  const result = { ok: 0, failed: 0, already: 0, stopped: "", rows: [] };
  let removedAny = false;
  // 一筆的完整處理（含額度未釋出的退避重試）。只改自己的 row，計數與停手交給外面
  const one = async (a) => {
    const row = { time: new Date().toLocaleTimeString("zh-TW", { hour12: false }), email: a.email, op: a.op };
    const waits = a.op === "add" && removedAny ? [...QUOTA_RETRY_WAITS] : [];
    for (;;) {
      try {
        await (a.op === "add" ? api.addLicense(a.email) : api.removeLicense(a.email));
        row.result = "ok"; break;
      } catch (e) {
        if (a.op === "add" && e.kind === "already") { row.result = "ok"; row.note = "已有授權"; break; } // 後台已是目標狀態（列表還沒追上時常見）：算成功
        if (e.kind === "quota" && waits.length) { const w = waits.shift(); onWait(a.email, w); await sleep(w); continue; }
        row.result = "fail"; row.kind = e.kind; row.message = e.message; break;
      }
    }
    return row;
  };
  // 一波：同類動作用 concurrency 個工人同時做；一旦有致命錯誤（沒權限、額度用盡）就不再領新的，已經送出的做完
  const wave = async (list) => {
    let next = 0;
    const lane = async () => {
      while (next < list.length && !result.stopped) {
        const a = list[next++], row = await one(a);
        if (row.result === "ok") { result.ok++; if (row.note) result.already++; if (a.op === "remove") removedAny = true; }
        else { result.failed++; if (row.kind === "forbidden" || row.kind === "quota") result.stopped = result.stopped || `${row.kind}：${row.message}`; }
        result.rows.push(row); onRow(row);
      }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, list.length) }, lane));
  };
  const removes = todo.filter((a) => a.op === "remove"), adds = todo.filter((a) => a.op === "add");
  await wave(removes);   // 先全部收回，位子才會空出來
  // 收回後 Google 要 10 到 20 秒才釋出位子：有收回又有指派時，先等一下再指派（2026-12-01 Steve 要求），不夠才靠下面的退避重試
  if (!result.stopped && removedAny && adds.length && settle > 0) { onWait("", settle); await sleep(settle); }
  if (!result.stopped) await wave(adds);
  return result;
}

// 某個信箱目前持有哪幾種（本工具管理的四種）授權，回傳短名稱陣列；held：{授權代號: Set(信箱)}
export function licensesOf(email, held) {
  const e = String(email || "").trim().toLowerCase();
  return Object.keys(SKUS).filter((k) => held?.[k]?.has(e)).map((k) => SKUS[k].short);
}

// ================= 一次多種授權（2026-11-25）=================
// 做法：同一份名單、同一個動作，對每一種勾選的授權各跑一遍（預演、額度、執行、驗證都以授權為單位）。
// 規則與單一授權完全相同，只是外面多一層迴圈，所以不改 planRotation／execute／verifyAfter。

// holdersBy：{授權代號: Set(信箱)}。回傳 [{key, name, plan:{actions,warnings,conflicts}}]
export function planMany(keys, { add, revoke, keep = [], users, holdersBy }) {
  return keys.map((key) => ({ key, name: SKUS[key].name, plan: planRotation({ add, revoke, keep, users, holders: holdersBy[key] }) }));
}
export function totalCounts(plans) {
  const t = { add: 0, remove: 0, skip: 0, error: 0 };
  for (const p of plans) { const c = counts(p.plan.actions); for (const k of Object.keys(t)) t[k] += c[k]; }
  return t;
}
// 一種一種依序做。任何一種遇到致命錯誤（沒權限、名額不足）就停手，後面還沒做的授權列在 notRun，不硬衝。
// apiFor(key) 回傳那種授權的 api；onRow 的資料會帶 license（授權名稱）。
export async function executeMany(plans, apiFor, { maxChanges = DEFAULT_MAX, sleep, onRow = () => {}, onWait = () => {}, onLicense = () => {} } = {}) {
  const total = { ok: 0, failed: 0, already: 0, stopped: "", notRun: [], rows: [] };
  for (const p of plans) {
    const c = counts(p.plan.actions);
    if (c.add + c.remove === 0) continue;
    if (total.stopped) { total.notRun.push(p.name); continue; }
    onLicense(p);
    const opts = { maxChanges, onRow: (row) => { row.license = p.name; total.rows.push(row); onRow(row, p); }, onWait: (email, w) => onWait(email, w, p) };
    if (sleep) opts.sleep = sleep;
    const r = await execute(p.plan.actions, apiFor(p.key), opts).catch((e) => ({ ok: 0, failed: 1, already: 0, stopped: e.message, rows: [] }));
    total.ok += r.ok; total.failed += r.failed; total.already += r.already || 0;
    if (r.stopped) total.stopped = `${p.name}：${r.stopped}`;
  }
  return total;
}
// holdersBy：執行後重新讀到的 {授權代號: Set}。問題訊息前面加授權名稱，才分得出是哪一種。
export function verifyMany(plans, holdersBy) {
  return plans.flatMap((p) => verifyAfter(p.plan.actions, holdersBy[p.key]).map((m) => (plans.length > 1 ? `${p.name}：${m}` : m)));
}

// ================= 名單表格與匯入辨識（純邏輯） =================
export const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
export const ACTION_LABEL = { add: "指派", revoke: "收回", keep: "保留不動" };

const ADD_WORDS = ["指派", "新增", "增加", "啟用", "開通", "授權", "給", "add", "assign", "enable", "grant", "v", "✓", "✔"];
const REVOKE_WORDS = ["收回", "移除", "撤銷", "取消", "拔除", "刪除", "停用", "remove", "revoke", "delete", "unassign"];
const KEEP_WORDS = ["保留", "不動", "不變", "例外", "跳過", "keep", "skip", "protect", "protected"];

// 把格子裡的文字轉成動作；看不懂就回 null（例如後台匯出檔的 Status 欄 ACTIVE/SUSPENDED）
export function normalizeAction(value) {
  const v = String(value ?? "").trim().toLowerCase();
  if (!v) return null;
  if (ADD_WORDS.includes(v)) return "add";
  if (REVOKE_WORDS.includes(v)) return "revoke";
  if (KEEP_WORDS.includes(v)) return "keep";
  return null;
}

export function isEmail(value) { return EMAIL_RE.test(String(value ?? "").trim()); }

// 從「Name <a@b.com>」或「a@b.com」取出信箱，不是信箱就回 ""
export function cleanEmail(value) {
  const s = String(value ?? "").trim();
  const m = s.match(/<([^<>\s]+@[^<>\s]+)>/);
  const e = (m ? m[1] : s).toLowerCase();
  return EMAIL_RE.test(e) ? e : "";
}

// CSV／TSV 解析：支援引號、逗號內換行、BOM，分隔符號自動判斷（逗號、tab、分號）
export function parseCsv(text) {
  let s = String(text ?? "").replace(/^﻿/, "");
  const first = s.split(/\r?\n/, 1)[0] || "";
  const count = (ch) => first.split(ch).length - 1;
  const delim = [["\t", count("\t")], [",", count(",")], [";", count(";")]].sort((a, b) => b[1] - a[1])[0][1] > 0
    ? [["\t", count("\t")], [",", count(",")], [";", count(";")]].sort((a, b) => b[1] - a[1])[0][0] : ",";
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => String(x).trim() !== ""));
}

// 自動辨識：哪一欄是信箱、哪一欄是動作、標題列在哪。rows2d 是二維陣列（CSV、Excel、試算表都先轉成它）。
export function detectTable(rows2d) {
  const rows = (rows2d || []).map((r) => (r || []).map((c) => (c == null ? "" : String(c))));
  const ncols = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const emailCount = Array(ncols).fill(0);
  let firstDataRow = -1;
  rows.forEach((r, ri) => r.forEach((c, ci) => { if (cleanEmail(c)) { emailCount[ci]++; if (firstDataRow < 0) firstDataRow = ri; } }));
  const best = Math.max(0, ...emailCount);
  if (best === 0) return { ok: false, headers: [], emailCol: -1, actionCol: -1, headerRow: -1, dataStart: 0, emailTotal: 0, rows };
  const headerHint = /e-?mail|信箱|帳號|電子郵件|mail/i;
  let emailCol = emailCount.indexOf(best);
  // 數量相同時，標題像信箱的優先
  const topCols = emailCount.map((n, i) => [n, i]).filter(([n]) => n === best).map(([, i]) => i);
  if (topCols.length > 1 && firstDataRow > 0) {
    const hr = rows[firstDataRow - 1] || [];
    const hit = topCols.find((i) => headerHint.test(hr[i] || ""));
    if (hit !== undefined) emailCol = hit;
  }
  // 標題列：第一筆資料列之前最近的非空列（沒有就是無標題）
  let headerRow = -1;
  for (let i = firstDataRow - 1; i >= 0; i--) { if (rows[i].some((c) => c.trim())) { headerRow = i; break; } }
  const dataStart = firstDataRow;
  const headers = Array.from({ length: ncols }, (_, i) => (headerRow >= 0 && rows[headerRow][i]?.trim()) || `第 ${i + 1} 欄`);
  const data = rows.slice(dataStart);
  const actionHint = /動作|操作|action|處理|異動|指派|授權動作/i;
  let actionCol = -1, bestScore = 0;
  for (let ci = 0; ci < ncols; ci++) {
    if (ci === emailCol) continue;
    const vals = data.map((r) => (r[ci] || "").trim()).filter(Boolean);
    if (!vals.length) continue;
    const recognized = vals.filter((v) => normalizeAction(v)).length / vals.length;
    let score = recognized >= 0.6 ? 5 : 0;
    if (score && actionHint.test(headers[ci])) score += 3;
    if (score > bestScore) { bestScore = score; actionCol = ci; }
  }
  return { ok: true, headers, emailCol, actionCol, headerRow, dataStart, emailTotal: best, rows };
}

// 依使用者確認的欄位，把表格轉成 [{email, action}]。沒有動作欄、或該格看不懂時，用 defaultAction。
export function rowsFromTable(table, { emailCol, actionCol = -1, defaultAction = "add" }) {
  const out = [], seen = new Map(); let skipped = 0, dups = 0, unknownAction = 0;
  for (const r of table.rows.slice(table.dataStart)) {
    const email = cleanEmail(r[emailCol]);
    if (!email) { if ((r[emailCol] || "").trim()) skipped++; continue; }
    let action = defaultAction;
    if (actionCol >= 0 && (r[actionCol] || "").trim()) {
      const a = normalizeAction(r[actionCol]);
      if (a) action = a; else unknownAction++;
    }
    if (seen.has(email)) { dups++; out[seen.get(email)].action = action; continue; }
    seen.set(email, out.length); out.push({ email, action });
  }
  return { rows: out, skipped, dups, unknownAction };
}

// 貼上的文字（一行一筆，信箱與動作可用 tab 或逗號隔開）轉成列
export function parsePasted(text, defaultAction = "add") {
  const lines = String(text ?? "").split(/\r?\n/).filter((l) => l.trim());
  const out = [], seen = new Set();
  for (const line of lines) {
    const cells = line.split(/[\s,;，；]+/).filter((x) => x !== "");
    let action = defaultAction;
    const emails = [];
    for (const c of cells) { const e = cleanEmail(c); if (e) emails.push(e); else { const a = normalizeAction(c); if (a) action = a; } }
    // 一列裡有多個信箱（例如整串用空白、逗號貼在同一行）：每個信箱各自一列，套同一個動作
    for (const email of emails) if (!seen.has(email)) { seen.add(email); out.push({ email, action }); }
  }
  return out;
}

// 貼上後的檢查報告（防呆）：items 同 parsePasted；dup＝重複被合併幾個；glued＝疑似兩個信箱黏在一起的片段；bad＝有 @ 但格式不對的片段。
// 不含 @ 的普通文字（標題、動作字）不算問題，靜默略過。
export function pasteReport(text, defaultAction = "add") {
  const items = parsePasted(text, defaultAction);
  const tokens = String(text ?? "").split(/[\s,;，；]+/).filter(Boolean);
  let valid = 0; const glued = [], bad = [];
  for (const t of tokens) {
    if (cleanEmail(t)) { valid++; continue; }
    const at = (t.match(/@/g) || []).length;
    if (at > 1) glued.push(t); else if (at === 1) bad.push(t);
  }
  return { items, dup: Math.max(0, valid - items.length), glued, bad };
}
export function pasteMessage(rep) {
  const parts = [`辨識到 ${rep.items.length} 個信箱`];
  if (rep.dup) parts.push(`重複 ${rep.dup} 個已合併`);
  const cut = (a) => a.slice(0, 3).join("、") + (a.length > 3 ? ` 等 ${a.length} 段` : "");
  if (rep.glued.length) parts.push(`有信箱黏在一起沒拆開（請補上空白或換行）：${cut(rep.glued)}`);
  if (rep.bad.length) parts.push(`格式不對被略過：${cut(rep.bad)}`);
  return parts.join("；") + "。";
}

// 表格列 -> 三份名單；回傳 {add, revoke, keep, invalid}。同一信箱重複出現時，後面的列蓋掉前面的。
export function listsFromRows(rows) {
  const final = new Map(); let invalid = 0;
  for (const r of rows) {
    const raw = String(r.email ?? "").trim();
    if (!raw) continue;
    const e = cleanEmail(raw);
    if (!e) { invalid++; continue; }
    final.set(e, r.action);
  }
  const lists = { add: [], revoke: [], keep: [], invalid };
  for (const [e, a] of final) lists[a === "revoke" ? "revoke" : a === "keep" ? "keep" : "add"].push(e);
  return lists;
}

// 位元組轉文字：先試 UTF-8，失敗就用 Big5（台灣 Excel 另存的 CSV 常是 Big5）
export function decodeText(bytes) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { try { return new TextDecoder("big5").decode(bytes); } catch { return new TextDecoder("utf-8").decode(bytes); } }
}

export function sheetIdFromUrl(url) {
  const m = String(url || "").match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/) || String(url || "").match(/^([a-zA-Z0-9_-]{30,})$/);
  const g = String(url || "").match(/[#&?]gid=(\d+)/);
  return m ? { id: m[1], gid: g ? g[1] : "" } : null;
}
