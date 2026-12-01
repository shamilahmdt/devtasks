import { useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useTheme } from "../../../context/ThemeContext";

const OPTION_DEFS = [
  {
    key: "caseInsensitive",
    label: "Case-Insensitive",
    title: "Ignore uppercase/lowercase differences when matching paths",
  },
  {
    key: "matchDotfiles",
    label: "Dotfiles",
    title: "Allow wildcards (*, **, ?) to match dotfiles and dot-directories",
  },
  {
    key: "matchBase",
    label: "Match Basename",
    title: "When pattern has no '/', match against the filename in any directory",
  },
];

const PRESETS = [
  {
    label: "JS / TS Sources",
    pattern: "src/**/*.{js,jsx,ts,tsx}",
  },
  {
    label: "Test Files",
    pattern: "**/*.{test,spec}.{js,ts,jsx,tsx}",
  },
  {
    label: "Root Configs",
    pattern: "*.{json,js,cjs,mjs}",
  },
  {
    label: "Ignore node_modules",
    pattern: "!node_modules/**",
  },
  {
    label: "GitHub Workflows",
    pattern: ".github/workflows/*.{yml,yaml}",
  },
];

const SAMPLE_PATHS = `src/App.jsx
src/pages/DevUtilities/DevUtilities.jsx
src/pages/DevUtilities/devutilities/RegexTester.jsx
src/pages/DevUtilities/devutilities/ChmodCalculator.tsx
src/utils/glob.test.ts
src/styles/index.css
.github/workflows/ci.yml
.env.local
package.json
vite.config.js
README.md
node_modules/react/index.js`;

const SYNTAX_HINTS = [
  { token: "*", desc: "Any chars except /" },
  { token: "**", desc: "Zero or more directories" },
  { token: "?", desc: "Single char except /" },
  { token: "[a-z]", desc: "Character range / [!a-z] negate" },
  { token: "{a,b}", desc: "Brace alternatives" },
  { token: "!pat", desc: "Invert match" },
];

function escapeRegexChar(ch) {
  return ch.replace(/[.+^$|()\\]/g, "\\$&");
}

function findMatchingBrace(str, startIndex) {
  let depth = 0;
  for (let i = startIndex; i < str.length; i++) {
    if (str[i] === "\\") {
      i++;
      continue;
    }
    if (str[i] === "{") depth++;
    else if (str[i] === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitBraceAlternatives(inner) {
  const parts = [];
  let current = "";
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "\\" && i + 1 < inner.length) {
      current += ch + inner[i + 1];
      i++;
      continue;
    }
    if (ch === "{") {
      depth++;
      current += ch;
    } else if (ch === "}") {
      depth--;
      current += ch;
    } else if (ch === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts;
}

/**
 * Compiles a glob expression body into a RegExp source string.
 */
function globToRegexBody(glob, matchDotfiles, startAtSegment = true) {
  let regex = "";
  let i = 0;
  let atSegmentStart = startAtSegment;

  while (i < glob.length) {
    const ch = glob[i];

    if (ch === "\\") {
      if (i + 1 < glob.length) {
        regex += escapeRegexChar(glob[i + 1]);
        atSegmentStart = glob[i + 1] === "/";
        i += 2;
      } else {
        regex += "\\\\";
        atSegmentStart = false;
        i++;
      }
      continue;
    }

    if (ch === "/") {
      if (glob.slice(i) === "/**") {
        regex += matchDotfiles ? "(?:/.*)?" : "(?:/[^./][^/]*)*";
        atSegmentStart = false;
        i += 3;
        continue;
      }
      regex += "/";
      atSegmentStart = true;
      i++;
      continue;
    }

    if (ch === "*") {
      if (glob[i + 1] === "*") {
        let next = i + 2;
        while (glob[next] === "*") next++;

        if (glob[next] === "/") {
          regex += matchDotfiles ? "(?:.*/)?" : "(?:[^./][^/]*/)*";
          atSegmentStart = true;
          i = next + 1;
        } else {
          regex += matchDotfiles
            ? ".*"
            : atSegmentStart
              ? "(?:[^./][^/]*(?:/[^./][^/]*)*)?"
              : "[^/]*(?:/[^./][^/]*)*";
          atSegmentStart = false;
          i = next;
        }
      } else {
        regex += !matchDotfiles && atSegmentStart ? "(?!\\.)[^/]*" : "[^/]*";
        atSegmentStart = false;
        i++;
      }
      continue;
    }

    if (ch === "?") {
      regex += !matchDotfiles && atSegmentStart ? "[^./]" : "[^/]";
      atSegmentStart = false;
      i++;
      continue;
    }

    if (ch === "[") {
      let j = i + 1;
      let negatedClass = false;
      if (j < glob.length && (glob[j] === "!" || glob[j] === "^")) {
        negatedClass = true;
        j++;
      }
      if (j < glob.length && glob[j] === "]") {
        j++;
      }
      while (j < glob.length && glob[j] !== "]") {
        if (glob[j] === "\\") j++;
        j++;
      }
      if (j >= glob.length || glob[j] !== "]") {
        throw new Error("Unclosed character class '['");
      }
      const contentStart = i + 1 + (negatedClass ? 1 : 0);
      const classBody = glob.slice(contentStart, j);
      if (!classBody) {
        throw new Error("Empty character class '[]'");
      }
      const safeBody = classBody.replace(/\//g, "");
      if (!safeBody) {
        throw new Error("Character class cannot contain only '/'");
      }
      regex += negatedClass ? `[^/${safeBody}]` : `[${safeBody}]`;
      atSegmentStart = false;
      i = j + 1;
      continue;
    }

    if (ch === "{") {
      const closeIndex = findMatchingBrace(glob, i);
      if (closeIndex === -1) {
        throw new Error("Unclosed brace group '{'");
      }
      const inner = glob.slice(i + 1, closeIndex);
      const parts = splitBraceAlternatives(inner);
      const compiledParts = parts.map((part) =>
        globToRegexBody(part, matchDotfiles, atSegmentStart),
      );
      regex += `(?:${compiledParts.join("|")})`;
      atSegmentStart = parts.every((part) => part.endsWith("/"));
      i = closeIndex + 1;
      continue;
    }

    if (ch === "}") {
      throw new Error("Unexpected closing brace '}'");
    }

    regex += escapeRegexChar(ch);
    atSegmentStart = false;
    i++;
  }

  return regex;
}

function compileGlob(rawPattern, { caseInsensitive, matchDotfiles, matchBase }) {
  if (!rawPattern.trim()) {
    return { regex: null, regexLiteral: "", negated: false, error: null };
  }

  const negated = rawPattern.startsWith("!");
  const stripped = negated ? rawPattern.slice(1) : rawPattern;
  const normalized = stripped.replace(/\\/g, "/").replace(/^\.\//, "");

  if (!normalized) {
    return {
      regex: null,
      regexLiteral: "",
      negated,
      error: "Pattern cannot be empty after '!'.",
    };
  }

  try {
    const body = globToRegexBody(normalized, matchDotfiles, true);
    const useBasenamePrefix = matchBase && !normalized.includes("/");
    const prefix = useBasenamePrefix
      ? matchDotfiles
        ? "(?:.*/)?"
        : "(?:[^./][^/]*/)*"
      : "";
    const source = `^${prefix}${body}$`;
    const flags = caseInsensitive ? "i" : "";
    const regex = new RegExp(source, flags);
    return {
      regex,
      regexLiteral: `/${source}/${flags}`,
      negated,
      error: null,
    };
  } catch (err) {
    return {
      regex: null,
      regexLiteral: "",
      negated,
      error: err.message,
    };
  }
}

const GlobTester = () => {
  const { dark } = useTheme();

  const [pattern, setPattern] = useState("src/**/*.{js,jsx,ts,tsx}");
  const [pathsText, setPathsText] = useState(SAMPLE_PATHS);
  const [filterMode, setFilterMode] = useState("all");
  const [options, setOptions] = useState({
    caseInsensitive: false,
    matchDotfiles: false,
    matchBase: false,
  });

  const compiled = useMemo(
    () => compileGlob(pattern, options),
    [pattern, options],
  );

  const evaluations = useMemo(() => {
    const lines = pathsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    return lines.map((rawPath, index) => {
      const normalizedPath = rawPath.replace(/\\/g, "/").replace(/^\.\//, "");
      let matched = false;
      if (compiled.regex) {
        const rawMatch = compiled.regex.test(normalizedPath);
        matched = compiled.negated ? !rawMatch : rawMatch;
      }
      return {
        id: `${index}-${rawPath}`,
        path: rawPath,
        matched,
      };
    });
  }, [pathsText, compiled]);

  const matchedCount = useMemo(
    () => evaluations.filter((item) => item.matched).length,
    [evaluations],
  );

  const visibleEvaluations = useMemo(() => {
    if (filterMode === "matched") {
      return evaluations.filter((item) => item.matched);
    }
    if (filterMode === "unmatched") {
      return evaluations.filter((item) => !item.matched);
    }
    return evaluations;
  }, [evaluations, filterMode]);

  const toggleOption = useCallback((key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleClear = useCallback(() => {
    setPattern("");
    setPathsText("");
    setFilterMode("all");
    setOptions({
      caseInsensitive: false,
      matchDotfiles: false,
      matchBase: false,
    });
  }, []);

  const handleSample = useCallback(() => {
    setPattern("src/**/*.{js,jsx,ts,tsx}");
    setPathsText(SAMPLE_PATHS);
    setFilterMode("all");
    setOptions({
      caseInsensitive: false,
      matchDotfiles: false,
      matchBase: false,
    });
  }, []);

  const handleCopyRegex = useCallback(() => {
    if (!compiled.regexLiteral) {
      toast.error("No compiled regex to copy.");
      return;
    }
    navigator.clipboard
      .writeText(compiled.regexLiteral)
      .then(() => toast.success("Compiled RegExp copied to clipboard!"))
      .catch(() => toast.error("Failed to copy to clipboard."));
  }, [compiled.regexLiteral]);

  const handleCopyMatched = useCallback(() => {
    const matchedLines = evaluations
      .filter((item) => item.matched)
      .map((item) => item.path)
      .join("\n");

    if (!matchedLines) {
      toast.error("No matched paths to copy.");
      return;
    }
    navigator.clipboard
      .writeText(matchedLines)
      .then(() => toast.success("Matched paths copied to clipboard!"))
      .catch(() => toast.error("Failed to copy to clipboard."));
  }, [evaluations]);

  return (
    <div
      className={`min-h-[calc(100vh-76px)] md:h-[calc(100vh-76px)] px-4 sm:px-6 py-6 transition-colors duration-300 overflow-y-auto overflow-x-hidden md:overflow-hidden relative flex flex-col justify-center ${
        dark ? "bg-zinc-950" : "bg-[#F7F7F7]"
      }`}
    >
      <title>Glob Pattern Tester — DevTasks</title>
      <meta
        name="description"
        content="Test file paths against glob patterns with brace expansion, dotfiles control, and live compiled RegExp preview."
      />

      {/* Background glows */}
      <div
        className={`absolute top-[-10%] right-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full blur-[100px] opacity-30 transition-colors duration-500 ${
          dark ? "bg-zinc-800" : "bg-neutral-200"
        }`}
      />
      <div
        className={`absolute bottom-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full blur-[100px] opacity-30 transition-colors duration-500 ${
          dark ? "bg-zinc-900" : "bg-neutral-100"
        }`}
      />

      {/* Main card */}
      <div
        className={`relative z-10 w-full max-w-5xl md:mx-auto rounded-[32px] border shadow-xl flex flex-col max-h-full md:max-h-[85vh] overflow-hidden transition-all duration-300 ${
          dark ? "bg-zinc-900 border-zinc-800" : "bg-white border-neutral-200"
        }`}
      >
        {/* Top accent bar */}
        <div
          className={`h-2 w-full transition-colors duration-500 ${
            dark ? "bg-white" : "bg-black"
          }`}
        />

        {/* Header */}
        <div className="px-5 sm:px-8 pt-6 sm:pt-8 flex items-center gap-3 w-full min-w-0">
          <Link
            to="/devutilities"
            className={`p-2.5 rounded-xl border transition-all duration-200 active:scale-95 flex items-center justify-center shrink-0 ${
              dark
                ? "bg-zinc-800/80 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-600"
                : "bg-white border-neutral-200 text-neutral-600 hover:text-black hover:border-neutral-350"
            }`}
            title="Back to Workspace"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <h1
            className={`text-xl sm:text-2xl font-black uppercase tracking-tight transition-colors duration-300 min-w-0 flex-1 ${
              dark ? "text-white" : "text-black"
            }`}
          >
            Glob Pattern Tester
          </h1>
        </div>

        {/* Content area */}
        <div className="p-5 sm:p-6 flex-1 overflow-y-auto min-h-0">
          {/* TOP PANEL: Pattern + Presets + Options + Actions */}
          <div className="flex flex-col gap-4 mb-6">
            {/* Pattern input */}
            <div className="group flex flex-col space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  className={`text-xs font-black uppercase tracking-widest transition-colors duration-300 ${
                    dark
                      ? "text-zinc-400 group-focus-within:text-white"
                      : "text-neutral-500 group-focus-within:text-black"
                  }`}
                >
                  Glob Pattern
                </label>
                {compiled.negated && !compiled.error && (
                  <span
                    className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                      dark
                        ? "bg-zinc-800 border-zinc-700 text-zinc-200"
                        : "bg-neutral-100 border-neutral-300 text-zinc-700"
                    }`}
                  >
                    Negated (!)
                  </span>
                )}
              </div>
              <input
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="e.g. src/**/*.{js,jsx,ts,tsx} or !node_modules/**"
                spellCheck={false}
                autoComplete="off"
                className={`w-full px-4 py-3 rounded-2xl border text-sm font-mono outline-none transition-all duration-300 ${
                  compiled.error
                    ? dark
                      ? "bg-zinc-950 border-zinc-600 text-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
                      : "bg-neutral-50 border-neutral-400 text-zinc-800 focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500"
                    : dark
                      ? "bg-zinc-950 border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:border-white focus:ring-1 focus:ring-white"
                      : "bg-neutral-50 border-neutral-200 text-zinc-800 placeholder-neutral-400 focus:border-black focus:ring-1 focus:ring-black"
                }`}
              />
            </div>

            {/* Presets row */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[10px] font-black uppercase tracking-widest mr-1 ${
                  dark ? "text-zinc-500" : "text-neutral-400"
                }`}
              >
                Presets:
              </span>
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPattern(preset.pattern)}
                  className={`px-3 py-1 rounded-xl border text-[11px] font-bold transition-all duration-200 active:scale-95 ${
                    pattern === preset.pattern
                      ? dark
                        ? "bg-white text-black border-white"
                        : "bg-black text-white border-black"
                      : dark
                        ? "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                        : "bg-neutral-50 border-neutral-200 text-zinc-600 hover:border-neutral-400 hover:text-black"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Options + Actions row */}
            <div className="flex flex-wrap items-end justify-between gap-4 w-full">
              <div className="flex flex-col space-y-2">
                <label
                  className={`text-xs font-black uppercase tracking-widest transition-colors duration-300 ${
                    dark ? "text-zinc-400" : "text-neutral-500"
                  }`}
                >
                  Options
                </label>
                <div className="flex flex-wrap gap-2">
                  {OPTION_DEFS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      title={opt.title}
                      onClick={() => toggleOption(opt.key)}
                      className={`px-3.5 py-2 rounded-xl border font-black text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 ${
                        options[opt.key]
                          ? dark
                            ? "bg-white text-black border-white"
                            : "bg-black text-white border-black"
                          : dark
                            ? "border-zinc-700 text-zinc-300 hover:border-white hover:text-white"
                            : "border-neutral-200 text-zinc-600 hover:text-black"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleClear}
                  className={`px-4 py-2 rounded-xl border font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 ${
                    dark
                      ? "bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
                      : "bg-white border-neutral-200 text-zinc-600 hover:text-black hover:border-neutral-400"
                  }`}
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleSample}
                  className={`px-4 py-2 rounded-xl border font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 ${
                    dark
                      ? "bg-white text-black border-white hover:bg-zinc-200"
                      : "bg-black text-white border-black hover:bg-zinc-800"
                  }`}
                >
                  Sample
                </button>
                <button
                  type="button"
                  onClick={handleCopyRegex}
                  className={`px-4 py-2 rounded-xl border font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 ${
                    dark
                      ? "bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
                      : "bg-white border-neutral-200 text-zinc-600 hover:text-black hover:border-neutral-400"
                  }`}
                >
                  Copy RegExp
                </button>
              </div>
            </div>

            {/* Compiled RegExp preview */}
            {compiled.regexLiteral && !compiled.error && (
              <div className="flex flex-col space-y-1.5">
                <label
                  className={`text-xs font-black uppercase tracking-widest ${
                    dark ? "text-zinc-400" : "text-neutral-500"
                  }`}
                >
                  Compiled RegExp
                </label>
                <div
                  className={`font-mono text-xs px-4 py-2.5 rounded-2xl border overflow-x-auto select-all ${
                    dark
                      ? "bg-zinc-950 border-zinc-800 text-zinc-300"
                      : "bg-neutral-100 border-neutral-200 text-zinc-700"
                  }`}
                >
                  {compiled.regexLiteral}
                </div>
              </div>
            )}

            {/* Error banner */}
            {compiled.error && (
              <div
                className={`px-4 py-3 rounded-2xl border text-sm font-mono transition-colors duration-300 ${
                  dark
                    ? "bg-zinc-950 border-zinc-700 text-zinc-400"
                    : "bg-neutral-100 border-neutral-300 text-zinc-500"
                }`}
              >
                <span
                  className={`font-black uppercase tracking-widest text-xs mr-2 ${
                    dark ? "text-zinc-300" : "text-zinc-700"
                  }`}
                >
                  Invalid Glob:
                </span>
                {compiled.error}
              </div>
            )}
          </div>

          {/* TWO-COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-5">
            {/* LEFT: Test Paths */}
            <div className="flex flex-col space-y-2">
              <div className="flex items-center justify-between">
                <label
                  className={`text-xs font-black uppercase tracking-widest transition-colors duration-300 ${
                    dark ? "text-zinc-400" : "text-neutral-500"
                  }`}
                >
                  Test Paths ({evaluations.length})
                </label>
                <span
                  className={`text-[11px] font-medium ${
                    dark ? "text-zinc-500" : "text-neutral-400"
                  }`}
                >
                  One path per line
                </span>
              </div>
              <textarea
                value={pathsText}
                onChange={(e) => setPathsText(e.target.value)}
                placeholder="Enter file paths, one per line..."
                spellCheck={false}
                className={`w-full h-56 px-4 py-3 rounded-2xl border text-sm font-mono outline-none transition-all duration-300 resize-none ${
                  dark
                    ? "bg-zinc-950 border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:border-white focus:ring-1 focus:ring-white"
                    : "bg-neutral-50 border-neutral-200 text-zinc-800 placeholder-neutral-400 focus:border-black focus:ring-1 focus:ring-black"
                }`}
              />
            </div>

            {/* RIGHT: Match Results */}
            <div className="flex flex-col space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  className={`text-xs font-black uppercase tracking-widest transition-colors duration-300 ${
                    dark ? "text-zinc-400" : "text-neutral-500"
                  }`}
                >
                  Results — {matchedCount}/{evaluations.length} matched
                </label>
                <div className="flex items-center gap-1.5">
                  {["all", "matched", "unmatched"].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFilterMode(mode)}
                      className={`px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all ${
                        filterMode === mode
                          ? dark
                            ? "bg-white text-black border-white"
                            : "bg-black text-white border-black"
                          : dark
                            ? "border-zinc-800 text-zinc-400 hover:text-white"
                            : "border-neutral-200 text-zinc-500 hover:text-black"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleCopyMatched}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all ${
                      dark
                        ? "bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white"
                        : "bg-white border-neutral-200 text-zinc-600 hover:text-black"
                    }`}
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div
                className={`w-full h-56 overflow-y-auto rounded-2xl border divide-y font-mono text-xs transition-all duration-300 ${
                  dark
                    ? "bg-zinc-950/60 border-zinc-800 divide-zinc-800/80"
                    : "bg-neutral-50 border-neutral-200 divide-neutral-200/80"
                }`}
              >
                {visibleEvaluations.length === 0 ? (
                  <div
                    className={`h-full flex items-center justify-center px-4 text-center ${
                      dark ? "text-zinc-600" : "text-zinc-400"
                    }`}
                  >
                    {evaluations.length === 0
                      ? "Matched and unmatched paths will appear here..."
                      : `No ${filterMode} paths for the current pattern.`}
                  </div>
                ) : (
                  visibleEvaluations.map((item) => (
                    <div
                      key={item.id}
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                        item.matched
                          ? dark
                            ? "bg-zinc-900/70 text-white"
                            : "bg-white text-black"
                          : dark
                            ? "text-zinc-500"
                            : "text-zinc-400"
                      }`}
                    >
                      <span className="truncate" title={item.path}>
                        {item.path}
                      </span>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest border ${
                          item.matched
                            ? dark
                              ? "bg-white text-black border-white"
                              : "bg-black text-white border-black"
                            : dark
                              ? "border-zinc-800 text-zinc-500"
                              : "border-neutral-200 text-zinc-400"
                        }`}
                      >
                        {item.matched ? "Match" : "Skip"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Quick syntax reference */}
          <div
            className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${
              dark
                ? "bg-zinc-950/60 border-zinc-800 text-zinc-400"
                : "bg-neutral-50 border-neutral-200 text-zinc-600"
            }`}
          >
            <span
              className={`text-[10px] font-black uppercase tracking-widest ${
                dark ? "text-zinc-300" : "text-zinc-800"
              }`}
            >
              Syntax:
            </span>
            {SYNTAX_HINTS.map((hint) => (
              <span key={hint.token} className="inline-flex items-center gap-1.5">
                <code
                  className={`px-1.5 py-0.5 rounded font-mono text-[11px] font-bold ${
                    dark
                      ? "bg-zinc-800 text-zinc-100"
                      : "bg-neutral-200 text-black"
                  }`}
                >
                  {hint.token}
                </code>
                <span className="text-[11px]">{hint.desc}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobTester;
