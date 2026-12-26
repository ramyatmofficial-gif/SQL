// A small MySQL-flavoured layer over SQLite (sql.js), so textbook queries run unchanged in the browser.
const Eng = (() => {
  let SQL = null;
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const p2 = n => String(n).padStart(2, '0');
  const now = () => { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`; };
  const parts = s => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(s)); return m ? [+m[1], +m[2], +m[3]] : null; };
  const mid = (s, p, n) => { s = String(s); p = Math.trunc(p); if (p === 0) return ''; const i = p > 0 ? p - 1 : s.length + p; if (i < 0) return ''; return n === undefined ? s.slice(i) : n < 1 ? '' : s.slice(i, i + Math.trunc(n)); };
  const round = (x, d = 0) => { x = Number(x); d = Math.trunc(d); const a = Math.abs(x), r = d >= 0 ? Number(Math.round(Number(a + 'e' + d)) + 'e-' + d) : Math.round(a / 10 ** -d) * 10 ** -d; const v = isNaN(r) ? Number(a.toFixed(Math.max(d, 0))) : r; return x < 0 ? -v : v; };
  // every function returns NULL if any argument is NULL, as MySQL does
  const F = {
    POWER: (a, b) => Math.pow(a, b), POW: (a, b) => Math.pow(a, b), MOD: (a, b) => +b === 0 ? null : Number((a % b).toFixed(10)), ROUND: round,
    UCASE: s => String(s).toUpperCase(), LCASE: s => String(s).toLowerCase(), MID: mid, SUBSTR: mid, SUBSTRING: mid,
    LENGTH: s => String(s).length, LEFT_: (s, n) => String(s).slice(0, Math.max(0, n)), RIGHT_: (s, n) => n > 0 ? String(s).slice(-n) : '',
    INSTR: (s, t) => String(s).toLowerCase().indexOf(String(t).toLowerCase()) + 1, CONCAT: (...a) => a.join(''),
    YEAR: s => parts(s)?.[0] ?? null, MONTH: s => parts(s)?.[1] ?? null, DAY: s => parts(s)?.[2] ?? null, DAYOFMONTH: s => parts(s)?.[2] ?? null,
    MONTHNAME: s => { const p = parts(s); return p ? MONTHS[p[1]-1] ?? null : null; },
    DAYNAME: s => { const p = parts(s); return p ? DAYS[new Date(p[0], p[1]-1, p[2]).getDay()] : null; }
  };
  const ARGS = { POWER:[2,2], POW:[2,2], MOD:[2,2], ROUND:[1,2], MID:[3,3], SUBSTR:[2,3], SUBSTRING:[2,3], LEFT_:[2,2], RIGHT_:[2,2], INSTR:[2,2], CONCAT:[1,99] };
  function make(sql) {
    const db = new SQL.Database();
    db.run('PRAGMA foreign_keys=ON');
    for (const k in F) {
      const [lo, hi] = ARGS[k] || [1, 1];
      const f = (...a) => { if (a.length < lo || a.length > hi) throw new Error(`Incorrect parameter count in the call to function '${k.replace('_','')}'`); return a.some(x => x === null) ? null : F[k](...a); };
      Object.defineProperty(f, 'length', { value: -1 });
      db.create_function(k, f);
    }
    for (const k of ['NOW', 'SYSDATE']) db.create_function(k, () => now());
    db.create_function('CURDATE', () => now().slice(0, 10));
    if (sql) run(db, sql);
    return db;
  }
  // split into statements and rewrite only the parts outside quotes
  function translate(src) {
    src = src.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u00a0/g, ' ');
    const out = [{ raw: '', sql: '' }];
    const re = /'(?:[^'\\]|\\.|'')*'|"(?:[^"\\]|\\.|"")*"|`[^`]*`|--[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|;/g;
    const code = t => t.replace(/\b(LEFT|RIGHT)\s*\(/gi, '$1_(').replace(/\bMOD\b(?!\s*\()/gi, '%').replace(/\//g, '*1.0/').replace(/\bCURDATE\b(?!\s*\()/gi, 'CURDATE()');
    let i = 0, m;
    const add = (r, s) => { const o = out[out.length-1]; o.raw += r; o.sql += s; };
    while ((m = re.exec(src))) {
      add(src.slice(i, m.index), code(src.slice(i, m.index)));
      const t = m[0]; i = re.lastIndex;
      if (t === ';') out.push({ raw: '', sql: '' });
      else if (/^(--|#|\/\*)/.test(t)) add(' ', ' ');
      else if (t[0] === '`') add(t, '"' + t.slice(1, -1) + '"');
      else { const q = t[0], v = t.slice(1, -1).replace(/\\(.)/g, '$1').split(q + q).join(q); add(t, "'" + v.replace(/'/g, "''") + "'"); }
    }
    add(src.slice(i), code(src.slice(i)));
    return out.map(o => ({ raw: o.raw.trim(), sql: o.sql.trim() })).filter(o => o.raw);
  }
  const tidy = h => h.replace(/\b(LEFT|RIGHT)_\(/gi, '$1(').replace(/\*1\.0\//g, '/');
  function err(e, raw) {
    let s = String(e.message || e), m;
    if ((m = /no such table: (?:main\.)?(\S+)/.exec(s))) return `Table '${m[1]}' doesn't exist`;
    if ((m = /no such column: (.+)/.exec(s))) return `Unknown column '${m[1]}' in the query. Check the spelling, or put quotes around text values.`;
    if (/has no column named (\S+)/.test(s)) return `Unknown column '${/named (\S+)/.exec(s)[1]}'`;
    if ((m = /near "([^"]*)": syntax error/.exec(s))) return `You have an error in your SQL syntax near '${tidy(m[1])}'`;
    if (/incomplete input|unrecognized token/.test(s)) return 'You have an error in your SQL syntax: something is unfinished. Check brackets and quotes.';
    if (/misuse of aggregate/.test(s)) return 'Invalid use of group function. Aggregates such as COUNT() cannot be used in WHERE.';
    if ((m = /UNIQUE constraint failed: (\S+)/.exec(s))) return `Duplicate entry for key '${m[1]}'`;
    if ((m = /NOT NULL constraint failed: \w+\.(\S+)/.exec(s))) return `Column '${m[1]}' cannot be null`;
    if (/FOREIGN KEY constraint failed/.test(s)) return 'Foreign key constraint fails: the value must exist in the parent table, and a parent row in use cannot be removed.';
    if ((m = /ambiguous column name: (\S+)/.exec(s))) return `Column '${m[1]}' is ambiguous. Write it as table.${m[1]}`;
    if ((m = /table (\S+) already exists/.exec(s))) return `Table '${m[1]}' already exists`;
    if ((m = /no such function: (\S+)/.exec(s))) return `Function ${tidy(m[1] + '(').slice(0, -1)}() does not exist`;
    return tidy(s);
  }
  const names = db => (db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")[0]?.values || []).map(r => r[0]);
  function one(db, { raw, sql }) {
    let m;
    if (/^SHOW\s+TABLES$/i.test(raw)) return { cols: ['Tables'], rows: names(db).map(n => [n]) };
    if (/^(SHOW\s+DATABASES|USE\s|CREATE\s+DATABASE|DROP\s+DATABASE)/i.test(raw)) return { msg: 'This app has one ready-made database that is already open, so you can go straight to your query.' };
    if ((m = /^DESC(?:RIBE)?\s+[`"]?(\w+)[`"]?$/i.exec(raw))) {
      const r = db.exec(`PRAGMA table_info("${m[1]}")`)[0];
      if (!r) throw new Error('no such table: ' + m[1]);
      return { cols: ['Field', 'Type', 'Null', 'Key'], rows: r.values.map(v => [v[1], String(v[2]).toUpperCase(), v[3] || v[5] ? 'NO' : 'YES', v[5] ? 'PRI' : '']) };
    }
    if (/^ALTER\s+TABLE\s+\w+\s+(MODIFY|CHANGE|ADD\s+(CONSTRAINT|PRIMARY|FOREIGN)|DROP\s+(PRIMARY|FOREIGN))/i.test(raw)) return { msg: 'Correct MySQL form, but this built-in editor can only run ALTER TABLE … ADD column, DROP column and RENAME.' };
    if (/^(CREATE|ALTER)\s/i.test(raw)) sql = sql.replace(/\b((?:VAR)?CHAR)\s*(\(\s*\d+\s*\))?/gi, '$1$2 COLLATE NOCASE').replace(/\bINT(?:EGER)?\s+(NOT\s+NULL\s+)?(AUTO_INCREMENT\s+PRIMARY\s+KEY|PRIMARY\s+KEY\s+AUTO_INCREMENT)/gi, 'INTEGER PRIMARY KEY').replace(/\s+PRIMARY\s+KEY(?!\s*\()/gi, ' NOT NULL PRIMARY KEY').replace(/INTEGER NOT NULL PRIMARY/g, 'INTEGER PRIMARY').replace(/\bADD\s*\(([^()]*(?:\(\d+\))?[^()]*)\)\s*$/i, 'ADD $1');
    sql = sql.replace(/^TRUNCATE\s+(TABLE\s+)?/i, 'DELETE FROM ');
    if (/^(PRAGMA|ATTACH|VACUUM)/i.test(raw)) throw new Error('Only MySQL commands work here.');
    const st = db.prepare(sql);
    try {
      const cols = st.getColumnNames().map(tidy), rows = [];
      while (st.step()) { rows.push(st.get()); if (rows.length > 500) break; }
      if (cols.length) return { cols, rows };
    } finally { st.free(); }
    if (/^(INSERT|UPDATE|DELETE|TRUNCATE)/i.test(raw)) { const n = db.getRowsModified(); return { msg: `Query OK, ${n} row${n === 1 ? '' : 's'} affected`, changed: true }; }
    return { msg: 'Query OK', changed: true };
  }
  function run(db, src) {
    const res = [];
    for (const s of translate(src)) {
      try { res.push({ ...one(db, s), raw: s.raw }); } catch (e) { res.push({ err: err(e, s.raw), raw: s.raw }); break; }
    }
    return res;
  }
  const cell = v => v === null ? '\u0000' : (typeof v === 'number' || (v !== '' && !isNaN(v))) ? String(Math.round(Number(v) * 100) / 100) : String(v).trim();
  const sig = rows => rows.map(r => r.map(cell).join('\u0001'));
  const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  function compare(a, b, ordered) { // a student, b model
    if (!a || !b) return 'no';
    const x = sig(a.rows), y = sig(b.rows);
    if (eq(x, y)) return 'yes';
    if (eq([...x].sort(), [...y].sort())) return ordered ? 'order' : 'yes';
    if (a.rows.length === b.rows.length && b.rows.length) {
      const colsOf = t => t.rows[0].map((_, i) => t.rows.map(r => cell(r[i])).sort().join('\u0001')), have = colsOf(a);
      if (colsOf(b).every(c => { const i = have.indexOf(c); if (i < 0) return false; have.splice(i, 1); return true; })) return a.rows[0].length > b.rows[0].length ? 'extra' : 'columns';
    }
    return 'no';
  }
  const WHY = { order: 'The rows are right but the order is not. Check ORDER BY.', extra: 'The right data is there, with extra columns that were not asked for.', columns: 'The right data is there, but the columns are not in the order asked.', no: 'The result does not match what was asked.' };
  // q: {setup, sql, max, ordered, need:[regex], check, hidden, heads}
  function grade(q, setup, src) {
    const attempt = extra => {
      const a = make(setup + (extra || '')), b = make(setup + (extra || ''));
      try {
        const ra = run(a, src), bad = ra.find(r => r.err); run(b, q.sql);
        const pick = (db, r) => q.check ? run(db, q.check)[0] : r.filter(x => x.cols).pop();
        const sa = bad ? null : pick(a, ra), sb = q.check ? run(b, q.check)[0] : run(b, q.sql).pop();
        let c = compare(sa, sb, q.ordered || !!q.check);
        if (c === 'yes' && q.heads && sa.cols.join().toLowerCase() !== sb.cols.join().toLowerCase()) c = 'no';
        return { c, bad, want: sb, got: sa };
      } finally { a.close(); b.close(); }
    };
    const clean = translate(src).map(s => s.raw).join(' ; '), needs = (q.need || []).map(r => new RegExp(r, 'i').test(clean));
    const r = attempt(), all = needs.every(Boolean);
    let marks = 0, note;
    if (r.c === 'yes') {
      const h = q.hidden ? attempt(q.hidden) : r;
      if (h.c === 'yes' && all) { marks = q.max; note = 'Correct output.'; }
      else { marks = q.max - 1; note = h.c !== 'yes' ? 'The output matches this table, but the query would give wrong rows when new data is added.' : 'The output is right, but the query does not use the method asked for.'; }
    } else if (r.c !== 'no') { marks = q.max - 1; note = WHY[r.c]; }
    else { marks = q.max > 2 && all && needs.length ? 1 : 0; note = r.bad ? 'Error: ' + r.bad.err : q.check && !r.got ? 'The table was not changed as asked.' : q.check ? 'The table does not end up as asked.' : WHY.no; if (marks) note += ' One mark for using the right clauses.'; }
    return { marks, note, want: r.want };
  }
  return { load: async () => { SQL = await initSqlJs(); }, get ready() { return !!SQL; }, make, run, grade, names };
})();
if (typeof module !== 'undefined') module.exports = Eng;
