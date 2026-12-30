import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { FaArrowLeft, FaCopy, FaExchangeAlt } from "react-icons/fa";
import { useTheme } from "../../../context/ThemeContext";

const PRESETS = [
  { label: "16:9", ratioWidth: 16, ratioHeight: 9 },
  { label: "4:3", ratioWidth: 4, ratioHeight: 3 },
  { label: "3:2", ratioWidth: 3, ratioHeight: 2 },
  { label: "1:1", ratioWidth: 1, ratioHeight: 1 },
  { label: "9:16", ratioWidth: 9, ratioHeight: 16 },
  { label: "21:9", ratioWidth: 21, ratioHeight: 9 },
];

const greatestCommonDivisor = (a, b) => (b === 0 ? a : greatestCommonDivisor(b, a % b));

const formatNumber = (value) => {
  if (!Number.isFinite(value)) return "0";
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/\.?0+$/, "");
};

export default function AspectRatioCalculator() {
  const { dark } = useTheme();
  const [ratioWidth, setRatioWidth] = useState(16);
  const [ratioHeight, setRatioHeight] = useState(9);
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);

  const theme = {
    light: {
      wrapper: "bg-[#F8F9FA] text-zinc-900",
      heading: "text-zinc-900",
      subtext: "text-zinc-500",
      card: "bg-white border-zinc-200/85 shadow-sm",
      input:
        "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-zinc-400 focus:outline-none",
      secondaryBtn:
        "bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50 transition-all duration-200",
      activeBtn: "bg-zinc-900 text-white border-zinc-900",
      backLink:
        "bg-white border-neutral-200 text-neutral-600 hover:text-black hover:border-neutral-350",
      codeBox: "bg-zinc-900 text-zinc-100 border-zinc-800",
      preview: "bg-zinc-100 border-zinc-300 text-zinc-500",
    },
    dark: {
      wrapper: "bg-[#090A0F] text-zinc-100",
      heading: "text-zinc-100",
      subtext: "text-zinc-500",
      card: "bg-zinc-900/50 border-zinc-800/85 backdrop-blur-md shadow-md",
      input:
        "bg-zinc-900 border-zinc-700 text-zinc-100 placeholder-zinc-600 focus:border-zinc-500 focus:outline-none",
      secondaryBtn:
        "bg-zinc-800/50 text-zinc-300 border-zinc-700 hover:bg-zinc-700/50 transition-all duration-200",
      activeBtn: "bg-white text-zinc-900 border-white",
      backLink:
        "bg-zinc-800/80 border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-600",
      codeBox: "bg-black/40 text-emerald-400 border-zinc-800/80 font-mono",
      preview: "bg-zinc-900 border-zinc-700 text-zinc-400",
    },
  };
  const t = dark ? theme.dark : theme.light;

  const isValid = ratioWidth > 0 && ratioHeight > 0 && width > 0 && height > 0;

  const simplifiedRatio = useMemo(() => {
    if (!isValid) return "—";
    const roundedWidth = Math.round(width);
    const roundedHeight = Math.round(height);
    const divisor = greatestCommonDivisor(roundedWidth, roundedHeight) || 1;
    return `${roundedWidth / divisor}:${roundedHeight / divisor}`;
  }, [height, isValid, width]);

  const outputs = useMemo(() => {
    if (!isValid) return [];
    return [
      {
        label: "CSS",
        value: `aspect-ratio: ${formatNumber(ratioWidth)} / ${formatNumber(ratioHeight)};`,
      },
      {
        label: "Tailwind CSS",
        value: `aspect-[${formatNumber(ratioWidth)}/${formatNumber(ratioHeight)}]`,
      },
      {
        label: "Padding-top fallback",
        value: `padding-top: ${formatNumber((ratioHeight / ratioWidth) * 100)}%;`,
      },
    ];
  }, [isValid, ratioHeight, ratioWidth]);

  const updateRatio = (nextRatioWidth, nextRatioHeight) => {
    setRatioWidth(nextRatioWidth);
    setRatioHeight(nextRatioHeight);
    if (nextRatioWidth > 0 && nextRatioHeight > 0 && width > 0) {
      setHeight(Number(((width * nextRatioHeight) / nextRatioWidth).toFixed(2)));
    }
  };

  const updateWidth = (value) => {
    const nextWidth = Number(value);
    setWidth(nextWidth);
    if (nextWidth > 0 && ratioWidth > 0 && ratioHeight > 0) {
      setHeight(Number(((nextWidth * ratioHeight) / ratioWidth).toFixed(2)));
    }
  };

  const updateHeight = (value) => {
    const nextHeight = Number(value);
    setHeight(nextHeight);
    if (nextHeight > 0 && ratioWidth > 0 && ratioHeight > 0) {
      setWidth(Number(((nextHeight * ratioWidth) / ratioHeight).toFixed(2)));
    }
  };

  const swapDimensions = () => {
    updateRatio(ratioHeight, ratioWidth);
    setWidth(height);
    setHeight(width);
  };

  const copyOutput = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Unable to copy. Please copy it manually.");
    }
  };

  const numberInputClass = `w-full px-4 py-3 rounded-xl border text-sm ${t.input}`;

  return (
    <div className={`min-h-screen ${t.wrapper} px-4 sm:px-6 py-6 sm:py-10 transition-colors duration-300`}>
      <title>Aspect Ratio Calculator — DevTasks</title>
      <meta
        name="description"
        content="Calculate aspect ratios, resize dimensions proportionally, preview common ratios, and copy CSS or Tailwind output offline."
      />

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <Link
            to="/devutilities"
            className={`p-2 rounded-xl border transition-all duration-200 active:scale-95 flex items-center justify-center shrink-0 ${t.backLink}`}
            title="Back to Utilities"
          >
            <FaArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className={`text-xl sm:text-2xl font-semibold tracking-tight ${t.heading}`}>
              Aspect Ratio Calculator
            </h1>
            <p className={`mt-0.5 text-xs sm:text-sm ${t.subtext}`}>
              Resize images, videos, and UI containers without distorting their proportions.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className={`rounded-3xl border ${t.card} p-5 sm:p-6 space-y-6`}>
            <div>
              <p className={`text-xs uppercase tracking-widest font-medium ${t.subtext}`}>Presets</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PRESETS.map((preset) => {
                  const isActive =
                    ratioWidth === preset.ratioWidth && ratioHeight === preset.ratioHeight;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => updateRatio(preset.ratioWidth, preset.ratioHeight)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold tracking-widest border transition-all duration-200 ${
                        isActive ? t.activeBtn : t.secondaryBtn
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
              <label className="space-y-2">
                <span className={`block text-xs font-semibold uppercase tracking-widest ${t.subtext}`}>
                  Ratio width
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={ratioWidth}
                  onChange={(event) => updateRatio(Number(event.target.value), ratioHeight)}
                  className={numberInputClass}
                />
              </label>
              <span className={`pb-3 font-bold ${t.subtext}`}>:</span>
              <label className="space-y-2">
                <span className={`block text-xs font-semibold uppercase tracking-widest ${t.subtext}`}>
                  Ratio height
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={ratioHeight}
                  onChange={(event) => updateRatio(ratioWidth, Number(event.target.value))}
                  className={numberInputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
              <label className="space-y-2">
                <span className={`block text-xs font-semibold uppercase tracking-widest ${t.subtext}`}>
                  Width (px)
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={width}
                  onChange={(event) => updateWidth(event.target.value)}
                  className={numberInputClass}
                />
              </label>
              <button
                type="button"
                onClick={swapDimensions}
                className={`mb-1 p-3 rounded-xl border ${t.secondaryBtn}`}
                title="Swap width and height"
                aria-label="Swap width and height"
              >
                <FaExchangeAlt className="w-4 h-4" />
              </button>
              <label className="space-y-2">
                <span className={`block text-xs font-semibold uppercase tracking-widest ${t.subtext}`}>
                  Height (px)
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={height}
                  onChange={(event) => updateHeight(event.target.value)}
                  className={numberInputClass}
                />
              </label>
            </div>

            {!isValid && (
              <p className="text-sm text-rose-500">Enter positive numbers for the ratio and dimensions.</p>
            )}

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className={`rounded-2xl border p-4 ${t.preview}`}>
                <p className="text-[10px] font-bold uppercase tracking-widest">Simplified ratio</p>
                <p className={`mt-1 text-xl font-bold ${t.heading}`}>{simplifiedRatio}</p>
              </div>
              <div className={`rounded-2xl border p-4 ${t.preview}`}>
                <p className="text-[10px] font-bold uppercase tracking-widest">Dimensions</p>
                <p className={`mt-1 text-xl font-bold ${t.heading}`}>
                  {formatNumber(width)} × {formatNumber(height)}
                </p>
              </div>
            </div>
          </section>

          <section className={`rounded-3xl border ${t.card} p-5 sm:p-6 space-y-6`}>
            <div>
              <p className={`text-xs uppercase tracking-widest font-medium ${t.subtext}`}>Preview</p>
              <div className="mt-3 flex min-h-56 items-center justify-center rounded-2xl border border-dashed border-zinc-300 p-4 dark:border-zinc-700">
                {isValid ? (
                  <div
                    className={`flex max-h-64 w-full max-w-sm items-center justify-center rounded-xl border text-sm font-bold ${t.preview}`}
                    style={{ aspectRatio: `${ratioWidth} / ${ratioHeight}` }}
                  >
                    {formatNumber(ratioWidth)} : {formatNumber(ratioHeight)}
                  </div>
                ) : (
                  <p className={`text-sm ${t.subtext}`}>Preview unavailable</p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <p className={`text-xs uppercase tracking-widest font-medium ${t.subtext}`}>Copy-ready output</p>
              {outputs.map((output) => (
                <div key={output.label} className={`flex items-center gap-3 rounded-2xl border p-3 ${t.codeBox}`}>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">{output.label}</p>
                    <code className="block truncate text-sm">{output.value}</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyOutput(output.value)}
                    className="shrink-0 rounded-lg p-2 transition hover:bg-white/10"
                    aria-label={`Copy ${output.label} output`}
                  >
                    <FaCopy className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
