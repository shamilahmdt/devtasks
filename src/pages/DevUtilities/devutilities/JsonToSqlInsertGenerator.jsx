import { useMemo, useState } from "react";
import { Copy, Database, RotateCcw, WandSparkles } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "../../../context/ThemeContext";

const SAMPLE = JSON.stringify(
  [
    { id: 1, name: "Ada Lovelace", email: "ada@example.com", active: true },
    { id: 2, name: "Grace Hopper", email: "grace@example.com", active: false },
  ],
  null,
  2,
);

const quoteIdentifier = (identifier, dialect) => {
  const quote = dialect === "MySQL" ? "\`" : '"';
  return quote + identifier.replaceAll(quote, quote + quote) + quote;
};

const formatValue = (value) => {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("SQL cannot represent a non-finite number.");
    return String(value);
  }
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return "'" + text.replaceAll("'", "''") + "'";
};

const buildInsert = (rows, tableName, dialect) => {
  const validTable = /^[A-Za-z_][A-Za-z0-9_$]*(\.[A-Za-z_][A-Za-z0-9_$]*)?$/.test(tableName);
  if (!validTable) {
    throw new Error("Use a table name such as users or public.users (letters, numbers, _ and $ only).");
  }
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("Enter a non-empty JSON array containing objects.");
  }
  if (rows.some((row) => row === null || typeof row !== "object" || Array.isArray(row))) {
    throw new Error("Every item in the JSON array must be an object.");
  }

  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  if (columns.length === 0) throw new Error("At least one object property is required.");

  const quoteTable = tableName.split(".").map((part) => quoteIdentifier(part, dialect)).join(".");
  const quotedColumns = columns.map((column) => quoteIdentifier(column, dialect)).join(", ");
  const values = rows.map((row) => {
    const rowValues = columns.map((column) => formatValue(row[column]));
    return "  (" + rowValues.join(", ") + ")";
  });

  return "INSERT INTO " + quoteTable + " (" + quotedColumns + ")\nVALUES\n" + values.join(",\n") + ";";
};

export default function JsonToSqlInsertGenerator() {
  const { dark } = useTheme();
  const [input, setInput] = useState(SAMPLE);
  const [tableName, setTableName] = useState("users");
  const [dialect, setDialect] = useState("PostgreSQL");

  const result = useMemo(() => {
    try {
      const parsed = JSON.parse(input);
      return { sql: buildInsert(parsed, tableName.trim(), dialect), error: "" };
    } catch (err) {
      return { sql: "", error: err instanceof Error ? err.message : "Unable to generate SQL." };
    }
  }, [input, tableName, dialect]);

  const panel = dark ? "border-zinc-800 bg-zinc-900/60 text-zinc-100" : "border-zinc-200 bg-white text-zinc-900";
  const field = dark ? "border-zinc-700 bg-zinc-950 text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-400" : "border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-700";
  const muted = dark ? "text-zinc-400" : "text-zinc-500";

  const copySql = async () => {
    if (!result.sql) return;
    try {
      await navigator.clipboard.writeText(result.sql);
      toast.success("SQL copied to clipboard");
    } catch {
      toast.error("Clipboard access is unavailable in this browser.");
    }
  };

  const loadSample = () => {
    setInput(SAMPLE);
    setTableName("users");
    setDialect("PostgreSQL");
  };

  return (
    <main className={"min-h-screen px-4 py-8 sm:px-6 lg:px-8 " + (dark ? "bg-[#090A0F]" : "bg-[#F8F9FA]")}>
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className={"mb-2 flex items-center gap-2 text-sm font-medium " + muted}>
              <Database size={16} /> Dev Utilities / JSON & Data
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">JSON to SQL INSERT Generator</h1>
            <p className={"mt-2 max-w-2xl text-sm " + muted}>
              Convert an array of JSON objects into a multi-row SQL INSERT statement. Everything runs locally in your browser.
            </p>
          </div>
          <button type="button" onClick={loadSample} className={"inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:opacity-80 " + panel}>
            <RotateCcw size={15} /> Load example
          </button>
        </header>

        <section className={"grid gap-4 rounded-xl border p-4 sm:grid-cols-2 " + panel}>
          <label className="space-y-2 text-sm font-medium">
            Target table
            <input value={tableName} onChange={(event) => setTableName(event.target.value)} placeholder="users or public.users" className={"w-full rounded-lg border px-3 py-2 outline-none " + field} />
          </label>
          <label className="space-y-2 text-sm font-medium">
            SQL dialect
            <select value={dialect} onChange={(event) => setDialect(event.target.value)} className={"w-full rounded-lg border px-3 py-2 outline-none " + field}>
              <option>PostgreSQL</option>
              <option>MySQL</option>
              <option>SQLite</option>
            </select>
          </label>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className={"overflow-hidden rounded-xl border " + panel}>
            <div className={"border-b px-4 py-3 text-sm font-semibold " + (dark ? "border-zinc-800" : "border-zinc-200")}>Input JSON</div>
            <textarea value={input} onChange={(event) => setInput(event.target.value)} spellCheck="false" aria-label="Input JSON array" className={"min-h-[360px] w-full resize-y border-0 bg-transparent p-4 font-mono text-sm leading-6 outline-none focus:ring-0 " + (dark ? "text-zinc-200" : "text-zinc-800")} placeholder='[{"id": 1, "name": "Ada"}]' />
          </div>
          <div className={"overflow-hidden rounded-xl border " + panel}>
            <div className={"flex items-center justify-between gap-3 border-b px-4 py-3 " + (dark ? "border-zinc-800" : "border-zinc-200")}>
              <span className="text-sm font-semibold">Generated SQL</span>
              <button type="button" onClick={copySql} disabled={!result.sql} className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                <Copy size={14} /> Copy SQL
              </button>
            </div>
            {result.error ? (
              <div role="alert" className="m-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">{result.error}</div>
            ) : (
              <pre className={"min-h-[360px] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-6 " + (dark ? "text-emerald-300" : "text-emerald-800")}>{result.sql}</pre>
            )}
          </div>
        </section>

        <div className={"flex items-start gap-2 rounded-lg border p-3 text-xs leading-5 " + panel + " " + muted}>
          <WandSparkles size={15} className="mt-0.5 shrink-0" />
          <p>Missing properties are written as NULL. String values are escaped by doubling single quotes, and identifiers are quoted for the selected dialect. Review generated SQL and adapt column types or constraints to your database before executing it.</p>
        </div>
      </div>
    </main>
  );
}
