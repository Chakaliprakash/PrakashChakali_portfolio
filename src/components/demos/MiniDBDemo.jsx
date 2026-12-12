import { useState } from "react";

const SAMPLE_COMMANDS = [
  "CREATE TABLE users (id INT, role STR);",
  "INSERT INTO users VALUES (1, 'Java Backend');",
  "INSERT INTO users VALUES (2, 'Database Internals');",
  "SELECT * FROM users WHERE id = 1;",
];

const INITIAL_ROWS = [
  { id: 1, role: "Java Backend" },
];

export default function MiniDBDemo() {
  const [tables, setTables] = useState({ users: INITIAL_ROWS });
  const [input, setInput] = useState("SELECT * FROM users WHERE id = 1;");
  const [history, setHistory] = useState([
    {
      cmd: "CREATE TABLE users (id INT, role STR);",
      out: "OK · Table 'users' ready (HashMap index initialized)",
    },
  ]);

  const executeSql = (raw) => {
    const sql = raw.trim();
    if (!sql) return;

    let out = "";
    const upper = sql.toUpperCase();

    if (upper === "HELP") {
      out = "Supported: CREATE TABLE <name> (...); | INSERT INTO users VALUES (id, 'role'); | SELECT * FROM users [WHERE id = N];";
    } else if (/^CREATE\s+TABLE\s+(\w+)/i.test(sql)) {
      const match = sql.match(/^CREATE\s+TABLE\s+(\w+)/i);
      const tbl = match[1].toLowerCase();
      setTables((prev) => (prev[tbl] ? prev : { ...prev, [tbl]: [] }));
      out = `OK · Table '${tbl}' initialized with HashMap index.`;
    } else if (/^INSERT\s+INTO\s+(\w+)\s+VALUES\s*\(\s*(\d+)\s*,\s*'([^']+)'\s*\)/i.test(sql)) {
      const [, tblRaw, idStr, role] = sql.match(
        /^INSERT\s+INTO\s+(\w+)\s+VALUES\s*\(\s*(\d+)\s*,\s*'([^']+)'\s*\)/i
      );
      const tbl = tblRaw.toLowerCase();
      const id = Number(idStr);
      setTables((prev) => {
        const current = prev[tbl] || [];
        return { ...prev, [tbl]: [...current.filter((r) => r.id !== id), { id, role }] };
      });
      out = `1 Record inserted into '${tbl}' (id=${id}).`;
    } else if (/^SELECT\s+\*\s+FROM\s+(\w+)(?:\s+WHERE\s+id\s*=\s*(\d+))?/i.test(sql)) {
      const [, tblRaw, whereId] = sql.match(
        /^SELECT\s+\*\s+FROM\s+(\w+)(?:\s+WHERE\s+id\s*=\s*(\d+))?/i
      );
      const tbl = tblRaw.toLowerCase();
      const rows = tables[tbl];
      if (!rows) {
        out = `ERR · Table '${tbl}' does not exist.`;
      } else {
        const filtered = whereId ? rows.filter((r) => r.id === Number(whereId)) : rows;
        if (!filtered.length) {
          out = "(0 rows)";
        } else {
          out = filtered.map((r) => `Record[id=${r.id}, role="${r.role}"]`).join("\n");
        }
      }
    } else {
      out = "ERR · Try HELP or click one of the sample SQL commands above.";
    }

    setHistory((prev) => [...prev.slice(-4), { cmd: sql, out }]);
  };

  return (
    <div className="demo-box">
      <div className="demo-bar">
        <span className="demo-label">Front-end simulation</span>
        <span className="demo-sub">In-memory SQL parser</span>
      </div>

      <div className="demo-samples">
        {SAMPLE_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="demo-sample-chip"
            onClick={() => {
              setInput(cmd);
              executeSql(cmd);
            }}
          >
            {cmd.split(" ")[0]}
          </button>
        ))}
      </div>

      <div className="demo-terminal" aria-live="polite">
        {history.map((entry, idx) => (
          <div key={idx} className="demo-term-block">
            <div className="demo-term-cmd">minidb&gt; {entry.cmd}</div>
            <pre className="demo-term-out">{entry.out}</pre>
          </div>
        ))}
      </div>

      <form
        className="demo-term-form"
        onSubmit={(e) => {
          e.preventDefault();
          executeSql(input);
        }}
      >
        <label htmlFor="minidb-input" className="skip-link">
          SQL command
        </label>
        <input
          id="minidb-input"
          type="text"
          className="demo-term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type SQL or HELP..."
        />
        <button type="submit" className="demo-btn">
          Run
        </button>
      </form>
    </div>
  );
}
