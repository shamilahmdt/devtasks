import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import SIDEBAR_SECTIONS from "../../config/sidebarSections";
import { Tag, Calendar } from "lucide-react";

const DevUtilities = () => {
  const { dark } = useTheme();

  const theme = {
    light: {
      wrapper: "bg-[#F8F9FA] text-zinc-900",
      card: "bg-white border-zinc-200/85 hover:border-zinc-400 hover:shadow-md hover:-translate-y-1",
      icon: "bg-black text-white border border-black/10",
    },
    dark: {
      wrapper: "bg-[#090A0F] text-zinc-100",
      card: "bg-zinc-900/50 border-zinc-800/85 hover:border-zinc-600 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:-translate-y-1",
      icon: "bg-white text-black border border-white/10",
    },
  };
  const t = dark ? theme.dark : theme.light;

  // Initialize favorites from storage only in the browser.
  const FAVORITES_STORAGE_KEY = "favorite_utilities";
  const [favoritePaths, setFavoritePaths] = useState(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);

      if (!savedFavorites) {
        return [];
      }

      const parsedFavorites = JSON.parse(savedFavorites);

      if (!Array.isArray(parsedFavorites)) {
        return [];
      }

      return parsedFavorites.filter((path) => typeof path === "string");
    } catch (error) {
      console.error("Unable to load favorite tools", error);
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const CATEGORIES = [
    "All",
    "JSON & Data",
    "CSS & Styling",
    "Security & Crypto",
    "Web & Network",
    "Media & Graphics",
    "Code & Text",
  ];

  const cards = [
    {
  title: "FIGlet ASCII Art Generator",
  description:
    "Generate stylized ASCII text using a wide variety of FIGlet fonts.",
  category: "Code & Text",
  path: "/devutilities/figlet-generator",
  keywords:
    "figlet ascii art text banner typography font generator",
  icon: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  ),
},
{
  title: "HTML & CSS Minifier & Beautifier",
      description:
        "Minify, compress, format, and beautify HTML and CSS code client-side offline.",
      category: "Code & Text",
      path: "/devutilities/html-css-minifier",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
    {
      title: "Keyboard Keycode & Event Inspector",
      description:
        "Inspect keyboard keys, key codes, and keyboard event information in real time.",
      category: "Code & Text",
      path: "/devutilities/keyboard-inspector",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <rect
            x="3"
            y="6"
            width="18"
            height="12"
            rx="2"
            strokeWidth={2}
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"
          />
        </svg>
      ),
    },

    {
      title: "Hex Viewer & Binary Inspector",
      description:
        "Inspect file binary headers, offsets, hex patterns, and ASCII streams client-side offline.",
      category: "Code & Text",
      path: "/devutilities/hex-inspector",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7zM9 9h6M9 13h6"
          />
        </svg>
      ),
    },
    {
      title: "Base64 & URL Converter Suite",
      description:
        "Encode and decode Base64 strings, URL components, and image files completely offline.",
      category: "Security & Crypto",
      path: "/devutilities/base64",

      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      ),
    },
    {
      title: "SemVer Calculator & Range Tester",
      description: "Calculate semantic version bumps, pre-release tags and test caret and tilde package ranges.",
      category: "Code & Text",
      path: "/devutilities/semver-calculator",
      icon: <Tag className="w-5 h-5" />,
    },
    {
      title: "SVG Toolkit",
      description:
        "Optimize, clean, and convert SVG code into optimized React JSX/TSX components or Data URIs.",
      keywords: "jsx react component tsx svg data uri",
      category: "Media & Graphics",
      path: "/devutilities/svg-optimizer",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h10"
          />
        </svg>
      ),
    },
    {
      title: "SVG Spritesheet Merger",
      description:
        "Merge multiple standalone SVGs into a single optimized <symbol>-based spritesheet.",
      keywords: "svg sprite spritesheet symbol icon merge bundle",
      category: "Media & Graphics",
      path: "/devutilities/svg-spritesheet-merger",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"
          />
        </svg>
      ),
    },
    {
      title: "Morse Code Converter",
      description:
        "Convert text to Morse code and decode Morse code back to text.",
      category: "Code & Text",
      path: "/devutilities/morse-code",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 12h2m2 0h1m2 0h4m2 0h1m2 0h2"
          />
        </svg>
      ),
    },
    {
      title: "YAML ↔ TOML Converter",
      description:
        "Convert configuration structures between YAML and TOML syntax patterns completely offline.",
      category: "JSON & Data",
      path: "/devutilities/yaml-toml",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Aspect Ratio Calculator",
      description:
        "Calculate aspect ratios, resize dimensions proportionally, and copy CSS or Tailwind output.",
      keywords: "aspect ratio resize dimensions image video css tailwind proportion",
      category: "CSS & Styling",
      path: "/devutilities/aspect-ratio-calculator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 5h16v14H4zM4 9h16M9 5v14"
          />
        </svg>
      ),
    },
    {
      title: "CSS Unit & Fluid Typography",
      description:
        "Convert CSS units instantly and generate fluid typography clamp() functions.",
      category: "CSS & Styling",
      path: "/devutilities/css-unit-converter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      ),
    },
    {
      title: "Regex Tester",
      description:
        "Test regular expressions with flags, highlights, matching text, and capturing groups.",
      category: "Code & Text",
      path: "/devutilities/regex",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Glob Pattern Tester",
      description:
        "Test file paths against glob patterns with brace expansion, dotfiles control, and live compiled RegExp preview.",
      category: "Code & Text",
      path: "/devutilities/glob-tester",
      keywords: "glob pattern wildcard match file path regex tester",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Selector Tester",
      description:
        "Test CSS selectors against HTML and instantly see matching elements.",
      category: "Code & Text",
      path: "/devutilities/css-selector-tester",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      ),
    },
    {
      title: "NanoID & ULID Generator",
      description:
        "Generate collision-resistant NanoIDs and ULIDs with custom alphabets, size controls, and timestamp decoding.",
      category: "Security & Crypto",
      path: "/devutilities/nanoid",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
          />
        </svg>
      ),
    },
    {
      title: "JSON & Data Format Suite",
      description:
        "Format, validate, beautify, minify, and convert JSON, YAML, CSV and XML data.",
      category: "JSON & Data",
      path: "/devutilities/json-yaml-csv-xml",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
    {
      title: ".env ⇄ JSON Converter",
      description:
        "Convert .env files to JSON objects and JSON objects back to .env syntax. Fully offline.",
      category: "JSON & Data",
      path: "/devutilities/env-json",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7h8M8 12h8M8 17h5M4 5a1 1 0 011-1h6l2 2h6a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
          />
        </svg>
      ),
    },
    {
      title: "JSON to Types & Zod Converter",
      description:
        "Convert raw JSON into TypeScript interfaces/types, Go structs, or Zod schemas with customizable configurations.",
      category: "JSON & Data",
      path: "/devutilities/json-types-converter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
          />
        </svg>
      ),
    },
    {
      title: "XML Validator & Formatter",
      description:
        "Validate syntax and beautify or minify XML data, with exact error line and column details.",
      category: "JSON & Data",
      path: "/devutilities/xml-validator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 8l-4 4 4 4m6-8l4 4-4 4M13 6l-2 12"
          />
        </svg>
      ),
    },

    {
      title: "URL Parser & Query Builder",
      description:
        "Parse URLs into protocol, hostname, port, pathname, hash, and editable query parameters in real time.",
      category: "Web & Network",
      path: "/devutilities/url-parser",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13.828 10.172a4 4 0 00-5.656 0l-2 2a4 4 0 105.656 5.656l2-2m-3.656-7.656l2-2a4 4 0 115.656 5.656l-2 2"
          />
        </svg>
      ),
    },

    {
      title: "Keyboard Keycode Inspector",
      description:
        "Inspect keyboard events, key codes, modifiers and physical keyboard layout in real time.",
      category: "Code & Text",
      path: "/devutilities/keycode-inspector",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8h16M4 12h16M4 16h16"
          />
        </svg>
      ),
    },
    {
      title: "API Response Diff & Analyzer",
      description:
        "Compare two API responses and analyze their differences before and after changes.",
      keywords: "api response diff compare analyze",
      category: "JSON & Data",
      path: "/devutilities/api-response-diff",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          />
        </svg>
      ),
    },
    {
      title: "UUID Generator",
      description:
        "Generate RFC4122-compliant v4 UUIDs offline with formatting options.",
      category: "Security & Crypto",
      path: "/devutilities/uuid",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
          />
        </svg>
      ),
    },
    {
      title: "JWT Studio",
      description:
        "Decode, inspect, edit, sign, and encode JSON Web Token header and payload data offline.",
      category: "Security & Crypto",
      path: "/devutilities/jwt",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Diff Checker & JSON Diff",
      description:
        "Compare two text blocks line-by-line, or perform a structural JSON comparison ignoring key order and formatting.",
      keywords: "json diff structural compare",
      category: "JSON & Data",
      path: "/devutilities/diff",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          />
        </svg>
      ),
    },
    {
      title: "Code Sandbox",
      description:
        "Instantly test raw HTML/CSS/JS with a live preview. No local environment required.",
      category: "Code & Text",
      path: "/devutilities/code",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="m16 18 6-6-6-6M8 6l-6 6 6 6"
          />
        </svg>
      ),
    },
    {
      title: "Hash Generator",
      description:
        "Generate MD5, SHA-1, SHA-256, and SHA-512 cryptographic hashes directly in the browser.",
      category: "Security & Crypto",
      path: "/devutilities/hash",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
          />
        </svg>
      ),
    },
    {
      title: "Bcrypt Generator",
      description:
        "Generate and verify bcrypt password hashes entirely offline.",
      category: "Security & Crypto",
      path: "/devutilities/bcrypt",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      title: "TOTP Generator",
      description:
        "Generate live time-based one-time passwords (RFC 6238) from a base32 secret or otpauth link, fully offline.",
      category: "Security & Crypto",
      path: "/devutilities/totp",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Color Converter & Analyzer",
      description:
        "Convert CSS colors (HEX, RGB, HSL, CMYK, XYZ, Lab), evaluate WCAG accessibility contrast, and generate harmonic palettes and design system exports.",
      keywords:
        "harmony palette tint shade tone cielab xyz colorref contrast ratio wcag",
      category: "Media & Graphics",
      path: "/devutilities/color",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-3M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
    },
    {
      title: "Image Color Palette Extractor",
      description:
        "Extract dominant color palettes and HEX, RGB, or HSL codes from any uploaded image. Export as CSS variables, Tailwind config, Sass, or JSON. Fully offline.",
      category: "Media & Graphics",
      path: "/devutilities/color-extractor",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "QR Code Generator",
      description:
        "Create customizable QR codes from text or URLs with color and size options. Fully offline.",
      category: "Media & Graphics",
      path: "/devutilities/qrcode",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm13 0h1v1h-1v-1zm-3 0h1v1h-1v-1zm3 3h1v1h-1v-1zm-3 0h1v1h-1v-1zm3 3h1v1h-1v-1zm-3 0h1v1h-1v-1zm3-6h1v1h-1v-1z"
          />
        </svg>
      ),
    },
    {
      title: "Text Processing Suite",
      description:
        "Convert string cases, inspect layout metrics, analyze word densities, and clean/sort lists.",
      category: "Code & Text",
      path: "/devutilities/text-case",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 18L8.5 5.5L14 18M4.5 14h8M21 12v6m0-3a2.5 2.5 0 10-5 0 2.5 2.5 0 005 0"
          />
        </svg>
      ),
    },
    {
      title: "Image Optimizer",
      description:
        "Compress, resize, and convert PNG, JPEG, and GIF images to WebP, JPEG, or PNG entirely in your browser.",
      category: "Media & Graphics",
      path: "/devutilities/image-optimizer",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4-4 4 4 6-6M4 20h16M6 4h12a2 2 0 012 2v12H4V6a2 2 0 012-2z"
          />
        </svg>
      ),
    },

    {
      title: "Timestamp",
      description:
        "Convert epoch/unix values to human-readable datetime formats and parse date strings.",
      category: "Code & Text",
      path: "/devutilities/timestamp",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },

    {
      title: "Timezone Converter",
      description:
        "Convert date/time across timezones and track a live multi-timezone world clock, fully offline.",
      category: "Code & Text",
      path: "/devutilities/timezone-converter",
      keywords: "timezone convert world clock utc offset dst",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },

    {
      title: "Markdown Studio",
      description:
        "Write markdown and instantly preview rendered HTML output, or build markdown tables visually.",
      category: "Code & Text",
      path: "/devutilities/markdown",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2zm2 3v6l3-3 3 3V9m4 0v6m0-6h2"
          />
        </svg>
      ),
    },
    {
      title: "Mock JSON Generator",
      description:
        "Generate mock JSON data for testing and prototyping. Fully offline.",
      category: "JSON & Data",
      path: "/devutilities/mock-json-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 6a1.5 1.5 0 00-1.5 1.5v3A1.5 1.5 0 015 12a1.5 1.5 0 011.5 1.5v3A1.5 1.5 0 008 18M16 6a1.5 1.5 0 011.5 1.5v3a1.5 1.5 0 001.5 1.5 1.5 1.5 0 00-1.5 1.5v3a1.5 1.5 0 01-1.5 1.5M11 10h2m-2 4h2"
          />
        </svg>
      ),
    },
    {
      title: "JSON Schema Validator",
      description: "Validate JSON data against a schema.",
      category: "JSON & Data",
      path: "/devutilities/json-schema-validator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      ),
    },
    {
      title: "JSON to Schema",
      description: "Generate JSON Schema from raw JSON data.",
      category: "JSON & Data",
      path: "/devutilities/json-to-schema",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
    },
    {
      title: "Robots.txt Generator",
      description:
        "Generate robots.txt files with live preview, sitemap, crawl delay and copy support.",
      category: "Web & Network",
      path: "/devutilities/robots-txt-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
          />
        </svg>
      ),
    },
    {
      title: "SQL Formatter & Minifier",
      description:
        "Beautify messy SQL with proper keyword casing and indentation, or minify to a single line. Fully offline.",
      category: "JSON & Data",
      path: "/devutilities/sql",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4"
          />
        </svg>
      ),
    },
    {
      title: "SQL Schema Converter",
      description:
        "Convert SQL CREATE TABLE schemas into JSON Schema and Markdown tables.",
      category: "JSON & Data",
      path: "/devutilities/sql-converter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4C7.582 4 4 5.79 4 8s3.582 4 8 4 8-1.79 8-4-3.582-4-8-4zm8 4v4c0 2.21-3.582 4-8 4s-8-1.79-8-4V8m16 4v4c0 2.21-3.582 4-8 4s-8-1.79-8-4v-4"
          />
        </svg>
      ),
    },
    {
      title: "JSON ↔ SQL INSERT Converter",
      description:
        "Convert JSON arrays to SQL INSERT statements and supported SQL INSERT statements back to JSON. Fully offline.",
      category: "JSON & Data",
      path: "/devutilities/json-sql",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4C7.582 4 4 5.79 4 8s3.582 4 8 4 8-1.79 8-4-3.582-4-8-4zm8 4v4c0 2.21-3.582 4-8 4s-8-1.79-8-4V8m16 4v4c0 2.21-3.582 4-8 4s-8-1.79-8-4v-4"
          />
        </svg>
      ),
    },
    {
      title: "GraphQL Formatter & Validator",
      description:
        "Beautify, minify, and validate GraphQL queries, mutations, and fragments. Fully offline.",
      keywords: "graphql gql query mutation subscription fragment beautifier prettify lint",
      category: "JSON & Data",
      path: "/devutilities/graphql-formatter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3l7.5 4.33v8.66L12 20.33 4.5 15.99V7.33L12 3zM12 3v17.33M4.5 7.33l15 8.66M19.5 7.33l-15 8.66"
          />
        </svg>
      ),
    },
    {
      title: "HTML Entity Converter",
      description:
        "Encode and decode HTML/XML entities using named or numeric formats. Fully offline.",
      category: "Code & Text",
      path: "/devutilities/html-entity",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l-3 3 3 3m8-6l3 3-3 3M13 5l-2 14"
          />
        </svg>
      ),
    },
    {
      title: "Flexbox & Grid Generator",
      description:
        "Generate flexbox and grid layouts for responsive design. Fully offline.",
      category: "CSS & Styling",
      path: "/devutilities/flexbox-grid-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h3a1 1 0 011 1v6a1 1 0 01-1 1h-3a1 1 0 01-1-1v-6z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Grid Area Generator",
      description:
        "Visually paint named grid areas and generate grid-template-areas CSS and matching HTML.",
      category: "CSS & Styling",
      path: "/devutilities/css-grid-areas",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4h16v16H4V4zm0 6h16M4 14h16M10 4v16"
          />
        </svg>
      ),
    },
    {
      title: "IP Subnet Calculator",
      description:
        "Calculate IPv4 subnet masks, host ranges, wildcard masks, and visualize CIDR bit maps — completely offline.",
      category: "Web & Network",
      path: "/devutilities/subnet",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
          />
        </svg>
      ),
    },
    {
      title: "User Agent Parser",
      description:
        "Parse browser user-agent strings and inspect client environment information.",
      category: "Web & Network",
      path: "/devutilities/user-agent",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Chmod Calculator",
      description:
        "Calculate Unix file permissions in octal and symbolic formats visually.",
      category: "Security & Crypto",
      path: "/devutilities/chmod",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      title: "CRON Expression Generator & Descriptor",
      description: "Generate and inspect CRON expressions. Fully offline.",
      category: "Code & Text",
      path: "/devutilities/cron",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Neumorphism & Soft UI Generator",
      description:
        "Generate soft UI neumorphic shadow effects with flat, concave, convex, and inset shapes.",
      category: "CSS & Styling",
      path: "/devutilities/neumorphism",
      keywords: "neumorphism soft ui shadow inset convex concave css",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      ),
    },
    {
      title: "CSS Glassmorphism & Box-Shadow Playground",
      description:
        "Design modern glassmorphism effects with backdrop blur, shadows, and live CSS export.",
      category: "CSS & Styling",
      path: "/devutilities/glassmorphism",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Filter & Backdrop Playground",
      description:
        "Experiment with image filters and backdrop effects, custom images, presets, and copy-ready CSS.",
      category: "CSS & Styling",
      path: "/devutilities/css-filter",
      keywords:
        "filter backdrop-filter blur brightness contrast grayscale image effects",
      icon: (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 5h16M7 12h10M10 19h4"
          />
          <circle cx="7" cy="5" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="17" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="10" cy="19" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },

    {
      title: "Number Base Converter & Bitwise Visualizer",
      description:
        "Convert numbers between decimal, hexadecimal, binary, and octal, and visualize bitwise AND/OR/XOR/NOT/shift operations bit by bit.",
      category: "Code & Text",
      path: "/devutilities/number-base-converter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 6v12a1 1 0 001 1h14a1 1 0 001-1V6M8 10h.01M8 14h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01"
          />
        </svg>
      ),
    },
    {
      title: "CSS Clip-path Maker & Shape Generator",
      description:
        "Design CSS clip-path shapes with draggable vertices, presets, and instant copy-ready CSS output.",
      category: "CSS & Styling",
      path: "/devutilities/clip-path",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 2l7 4v8l-7 8-7-8V6l7-4z"
          />
          <circle cx="12" cy="2" r="1" fill="currentColor" stroke="none" />
          <circle cx="19" cy="6" r="1" fill="currentColor" stroke="none" />
          <circle cx="19" cy="14" r="1" fill="currentColor" stroke="none" />
          <circle cx="12" cy="22" r="1" fill="currentColor" stroke="none" />
          <circle cx="5" cy="14" r="1" fill="currentColor" stroke="none" />
          <circle cx="5" cy="6" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: "URL Slug Generator & Text Sanitizer",
      description:
        "Convert raw text into clean, URL-safe slugs with customizable separators, casing, and accent stripping.",
      category: "Code & Text",
      path: "/devutilities/slug-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5M10.172 13.828a4 4 0 010-5.656l3-3a4 4 0 015.656 5.656l-1.5 1.5"
          />
        </svg>
      ),
    },
    {
      title: "MIME Type Lookup",
      description:
        "Search MIME types by extension or Content-Type and copy ready-to-use response headers offline.",
      category: "Code & Text",
      path: "/devutilities/mime-type-lookup",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Animation Generator",
      description:
        "Create custom keyframe animations, customize duration and timing functions, and copy generated CSS.",
      category: "CSS & Styling",
      path: "/devutilities/css-animation",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Cubic-Bezier Generator",
      description:
        "Design custom transition easing curves visually and preview animations in real time.",
      keywords:
        "cubic bezier easing curve timing function transition animation",
      category: "CSS & Styling",
      path: "/devutilities/cubic-bezier",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 20C4 20 5 4 20 4"
          />
          <circle cx="4" cy="20" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="20" cy="4" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: "CSS Gradient Generator",
      description: "Create beautiful CSS gradients with live preview",
      category: "CSS & Styling",
      path: "/devutilities/css-gradient",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Background Pattern Generator",
      description: "Generate CSS background patterns using gradients.",
      category: "CSS & Styling",
      path: "/devutilities/css-pattern",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Border-Image Generator",
      description:
        "Design custom sliced image borders and generate copy-ready CSS properties visually.",
      category: "CSS & Styling",
      path: "/devutilities/border-image",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8V6a2 2 0 012-2h2m8 0h2a2 2 0 012 2v2m0 8v2a2 2 0 01-2 2h-2m-8 0H6a2 2 0 01-2-2v-2m5-5h6m-6 3h6"
          />
        </svg>
      ),
    },
    {
      title: "CSS Custom Blob & Fancy Border Radius",
      description:
        "Design organic blob shapes using visual handles and advanced 8-point border-radius.",
      category: "CSS & Styling",
      path: "/devutilities/fancy-border-radius",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3c3.5 0 7 1.8 7 6.5S17 20 12 20s-7-3.5-7-10.5S8.5 3 12 3z"
          />
        </svg>
      ),
    },
    {
      title: "Password Generator",
      description:
        "Generate secure passwords and analyze entropy, strength, and crack times.",
      category: "Security & Crypto",
      path: "/devutilities/password-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      title: "Lorem Ipsum Generator",
      description:
        "Generate dummy placeholder text in various formats and lengths entirely offline for layouts and testing.",
      category: "Code & Text",
      path: "/devutilities/lorem-ipsum",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "HTML Multi Converter",
      description:
        "Convert HTML into JSX, Markdown, or Plain Text instantly. Fully offline.",
      category: "Code & Text",
      path: "/devutilities/html-multi-converter",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l-3 3 3 3m8-6l3 3-3 3M13 5l-2 14"
          />
        </svg>
      ),
    },
    {
      title: "JSON Path & JSON Query Playground",
      description: "JSON Path and JSON Query Playground. Fully offline.",
      category: "JSON & Data",
      path: "/devutilities/jsonpath-playground",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
    },
    {
      title: "Design Token Generator",
      description:
        "Generate design system tokens for colors, typography, and spacing. Export as CSS variables, Tailwind config, or Sass. Fully offline.",
      category: "CSS & Styling",
      path: "/devutilities/design-tokens",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 7a3 3 0 116 0c0 .9-.4 1.7-1 2.3l-4.7 4.7a2 2 0 102.8 2.8l.7-.7h1.7a3.5 3.5 0 100-7h-.5M14 7h.01"
          />
        </svg>
      ),
    },
    {
      title: "Docker Configuration Generator",
      description:
        "Generate production-ready Dockerfile and docker-compose.yml configurations client-side.",
      category: "Code & Text",
      path: "/devutilities/docker-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM4 9h16M8 13h.01M12 13h.01M16 13h.01"
          />
        </svg>
      ),
    },
    {
      title: "Bundler Configuration Generator",
      description:
        "Generate Vite or Webpack config files from visual options. Fully offline.",
      category: "Code & Text",
      path: "/devutilities/bundler-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7h16M4 12h16M4 17h10M8 7V5a1 1 0 011-1h6a1 1 0 011 1v2M8 17v2a1 1 0 001 1h6a1 1 0 001-1v-2"
          />
        </svg>
      ),
    },

    {
      title: "Git Command Builder",
      description:
        "Scenario-based Git command builder to help find and customize commands for common tasks.",
      category: "Code & Text",
      path: "/devutilities/git-builder",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18V6"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 12c0-3.3 2.7-6 6-6h3"
          />
          <circle
            cx="6"
            cy="6"
            r="2"
            stroke="currentColor"
            strokeWidth={2}
            fill="currentColor"
          />
          <circle
            cx="6"
            cy="18"
            r="2"
            stroke="currentColor"
            strokeWidth={2}
            fill="currentColor"
          />
          <circle
            cx="16"
            cy="6"
            r="2"
            stroke="currentColor"
            strokeWidth={2}
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      title: "API Status Checker",
      description:
        "Test API endpoints and inspect HTTP status, response time and output.",
      category: "Web & Network",
      path: "/devutilities/api-status-checker",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: ".gitignore Generator",
      description:
        "Generate custom, compiled .gitignore configurations for languages, IDEs, and OS environments.",
      category: "Code & Text",
      path: "/devutilities/gitignore-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },

    {
      title: "HTTP Request Convertor",
      description:
        "Convert between cURL, Fetch API, and Axios request formats offline with accurate request parsing.",
      category: "Web & Network",
      path: "/devutilities/http-request-convertor",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {/* Left bracket */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 6L4 12l4 6"
          />

          {/* Right bracket */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 6l4 6-4 6"
          />

          {/* Bidirectional arrow */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m0 0-2-2m2 2-2 2m-4 0 2-2-2-2"
          />
        </svg>
      ),
    },

    {
      title: "Meta Tags Generator",
      description:
        "Generate SEO, Open Graph, and Twitter Card meta tags with live previews.",
      category: "Web & Network",
      path: "/devutilities/meta-tags",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 7h10M7 12h10m-8 5h8M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"
          />
        </svg>
      ),
    },
    {
      title: "JSON-LD Schema Generator",
      description:
        "Build structured schema.org JSON-LD markup for SEO rich results, entirely offline.",
      category: "Web & Network",
      path: "/devutilities/json-ld-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 5a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V5zM14 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM4 17a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM8 11v2m0 2v-2m0 0h6a2 2 0 012 2v2a2 2 0 01-2 2h-2"
          />
        </svg>
      ),
    },
    {
      title: "SVG Wave & Shape Divider Generator",
      description: "Design organic SVG section dividers and curves visually.",
      category: "Media & Graphics",
      path: "/devutilities/shape-divider",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 6c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 12c2 2 4 2 6 0s4-2 6 0 4 2 6 0M3 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0"
          />
        </svg>
      ),
    },
    {
      title: "Favicon Generator",
      description:
        "Generate multi-size favicons, apple-touch-icon, and site.webmanifest from a single image. Download as ZIP.",
      category: "Media & Graphics",
      path: "/devutilities/favicon-generator",
      keywords: "favicon icon manifest pwa webmanifest apple-touch-icon",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm3 8l3 3 5-5"
          />
        </svg>
      ),
    },
    {
      title: "CSS Box Shadow & Glow Generator",
      description:
        "Design multi-layer box shadows and glows with live preview and copy-ready CSS output.",
      category: "CSS & Styling",
      path: "/devutilities/box-shadow",
      keywords: "shadow glow css box-shadow inset layer tailwind",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4h12v12H4zM8 8h12v12H8z"
          />
        </svg>
      ),
    },
    {
      title: "Cryptographic Keypair Generator",
      description:
        "Generate secure cryptographic key pairs for various algorithms.",
      category: "Security & Crypto",
      path: "/devutilities/keypair-generator",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="8" cy="12" r="3" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11 12h10m-3 0v-2m-3 2v2"
          />
        </svg>
      ),
    },
    {
      title: "HTTP Status Code Explorer",
      description:
        "Search and explore HTTP status codes, meanings, categories, and standard descriptions completely offline.",
      category: "Web & Network",
      path: "/devutilities/http-status-explorer",
      keywords: "http status code 200 404 500 error api response rfc offline",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
      ),
    },
    {
      title: "Security Headers Builder",
      description:
        "Build and configure HTTP security headers for stronger web application security.",
      category: "Security & Crypto",
      path: "/devutilities/security-headers",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3l8 4v5.5c0 5.5-3.5 8.5-8 9.5-4.5-1-8-4-8-9.5V7l8-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4"
          />
        </svg>
      ),
    },
    {
      title: "Cookie & Set-Cookie Inspector",
      description:
        "Parse Cookie and Set-Cookie headers, explain attributes, and catch cookie security issues offline.",
      category: "Web & Network",
      path: "/devutilities/cookie-inspector",
      keywords:
        "cookie set-cookie header samesite secure httponly partitioned chips domain path expires max-age parser",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3a9 9 0 109 9 3 3 0 01-3-3 3 3 0 01-3-3 3 3 0 01-3-3z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.5 11h.01M12 15.5h.01M15.5 14h.01M8 16h.01"
          />
        </svg>
      ),
    },
    {
      title: "Web Vitals & Performance Budget Calculator",
      description: "Calculate budget based on your website's metrics.",
      category: "Web & Network",
      path: "/devutilities/performance-budget",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: "CSS Cursor Playground",
      description:
        "Play around, test, and copy different cursor CSS style effects.",
      category: "CSS & Styling",
      path: "/devutilities/css-cursor-playground",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
          />
        </svg>
      ),
    },
    {
      title: "Code Snippet to Image Studio",
      description:
        "Create beautiful, customizable code screenshots with syntax themes, window frames, and gradient backgrounds offline.",
      category: "Media & Graphics",
      path: "/devutilities/code-to-image",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      title: "HAR Waterfall Analyzer & Network Inspector",
      description:
        "Inspect HTTP Archive (.har) network captures, diagnose waterfall latency, inspect payloads, and audit security offline.",
      category: "Web & Network",
      path: "/devutilities/har-analyzer",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      title: "Database ERD & SQL Schema Studio",
      description:
        "Transform SQL CREATE TABLE statements into interactive entity-relationship diagrams with draggable tables and schema exports.",
      category: "JSON & Data",
      path: "/devutilities/sql-erd",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7zM9 9h6M9 13h6"
          />
        </svg>
      ),
    },
    {
      title: "Date Calculator",
      description: "Calculates the selected date.",
      category: "Code & Text",
      path: "/devutilities/date-calculator",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      title: "Error Message Explainer",
      description:
        "Paste stack traces or error messages to get plain-English explanations and common fixes.",
      category: "Code & Text",
      path: "/devutilities/error-explainer",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      ),
    },
  ];

  const devUtilsSection = SIDEBAR_SECTIONS.find(
    (s) => s.title === "Dev Utilities",
  );
  const pathOrder = devUtilsSection
    ? devUtilsSection.items.map((item) => item.path)
    : [];

  const sortedCards = [...cards].sort((a, b) => {
    const indexA = pathOrder.indexOf(a.path);
    const indexB = pathOrder.indexOf(b.path);
    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  // There are some duplicate cards, so I'm just leaving this here.
  const uniqueCards = Array.from(
    new Map(sortedCards.map((card) => [card.path, card])).values(),
  );

  const matchedCards = uniqueCards.filter((card) => {
    const matchesCategory =
      selectedCategory === "All" || card.category === selectedCategory;
    if (!matchesCategory) return false;

    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;

    const cardTitle = (card.title || "").toLowerCase();
    const cardDesc = (card.description || "").toLowerCase();
    const cardPath = (card.path || "").toLowerCase();
    const cardKeywords = (card.keywords || "").toLowerCase();
    const cardCategory = (card.category || "").toLowerCase();

    // 1. Direct substring match on title, description, path, keywords, or category
    if (
      cardTitle.includes(query) ||
      cardDesc.includes(query) ||
      cardPath.includes(query) ||
      cardKeywords.includes(query) ||
      cardCategory.includes(query)
    ) {
      return true;
    }

    // 2. Split query into terms, filter out common stop words, and check if all terms match
    const stopWords = new Set([
      "to",
      "and",
      "or",
      "a",
      "an",
      "the",
      "in",
      "into",
      "for",
      "with",
      "from",
    ]);
    const queryWords = query
      .split(/\s+/)
      .filter((word) => !stopWords.has(word) && word.length > 0);

    if (queryWords.length > 0) {
      const cardContent = `${cardTitle} ${cardDesc} ${cardPath} ${cardKeywords} ${cardCategory}`;
      return queryWords.every((word) => cardContent.includes(word));
    }

    return false;
  });

  const filteredUniqueCards = matchedCards;

  // Splitting both favourite and other cards
  const favoriteSet = new Set(favoritePaths);
  const favoriteCards = filteredUniqueCards.filter((card) =>
    favoriteSet.has(card.path),
  );
  const otherCards = filteredUniqueCards.filter(
    (card) => !favoriteSet.has(card.path),
  );

  const hasFavorites = favoriteCards.length > 0;

  // Mirror favorites back to localStorage whenever the list changes.
  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritePaths));
  }, [favoritePaths]);

  // Toggle a card between favorite and non-favorite states.
  const toggleFavorite = (path) => {
    setFavoritePaths((currentFavorites) =>
      currentFavorites.includes(path)
        ? currentFavorites.filter((item) => item !== path)
        : [...currentFavorites, path],
    );
  };

  return (
    <div
      className={`${t.wrapper} min-h-screen w-full font-sans overflow-x-hidden flex flex-col p-4 md:p-8 transition-colors duration-300`}
    >
      <title>Dev Utilities — DevTasks</title>
      <meta
        name="description"
        content="Quickly formatting, converting, validating, and checking regular expression statements."
      />

      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto flex flex-col h-full">
        <header className="shrink-0 mb-8 flex flex-col gap-2">
          {/* Back navigation and page title area. */}
          <Link
            to="/dashboard"
            className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all duration-300 w-fit mb-1 ${dark
              ? "text-neutral-400 hover:text-white"
              : "text-neutral-500 hover:text-black"
              }`}
          >
            <span>← Back to Dashboard</span>
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 w-full">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
                Dev Utilities
              </h1>
              <p className="text-gray-400 font-medium mb-6 md:mb-0">
                Essential developer tools and offline code converters
              </p>
            </div>

            <div className="w-full max-w-sm">
              <div className="relative block w-full mb-3">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
                  <svg
                    className="h-4 w-4 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search utilities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full rounded-2xl border py-2.5 pl-11 pr-10 text-xs font-semibold outline-none transition-all duration-300 ${dark
                    ? "bg-zinc-950/60 border-zinc-800 text-white placeholder-zinc-600 focus:border-white"
                    : "bg-white border-neutral-250 text-black placeholder-neutral-400 focus:border-black"
                    }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer ${dark
                      ? "text-zinc-400 hover:text-white hover:bg-zinc-800/80"
                      : "text-black hover:text-black hover:bg-neutral-150"
                      }`}
                    aria-label="Clear search query"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>
              {searchQuery.trim() && matchedCards.length === 0 && (
                <div className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">
                  No matches found.
                </div>
              )}
              <div className="text-xs font-black uppercase tracking-widest mb-2">
                Utility Status: {uniqueCards.length} Active Utilities
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${isSelected
                        ? dark
                          ? "bg-white text-black"
                          : "bg-black text-white"
                        : dark
                          ? "text-gray-400 hover:text-white hover:bg-zinc-800/60"
                          : "text-gray-500 hover:text-black hover:bg-neutral-200/60"
                        }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        <div className="grow w-full">
          {filteredUniqueCards.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 font-semibold uppercase tracking-wider text-sm">
              No utilities matched your search criteria.
            </div>
          ) : (
            <>
              <section
                aria-hidden={!hasFavorites}
                className={`overflow-hidden transition-all duration-500 ease-out ${hasFavorites
                  ? "mb-12 max-h-[3000px] opacity-100 translate-y-0"
                  : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
                  }`}
              >
                <div className="mb-5 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black uppercase tracking-tight">
                      Favourite Tools
                    </h2>
                    <p className="mt-1 text-sm font-medium text-zinc-500">
                      Your saved tools appear here first.
                    </p>
                  </div>
                  <div className="text-xs font-black uppercase tracking-widest text-zinc-500">
                    {favoriteCards.length} item
                    {favoriteCards.length === 1 ? "" : "s"}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
                  {favoriteCards.map((card) => {
                    const isFavorite = favoriteSet.has(card.path);

                    return (
                      // Each card links to the tool, while the star updates local state.
                      <Link
                        key={card.path}
                        to={card.path}
                        id={`devutilities-card-${card.title
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className={`group relative p-6 border rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-70 h-full ${t.card}`}
                      >
                        <button
                          type="button"
                          aria-label={
                            isFavorite
                              ? `Remove ${card.title} from favorites`
                              : `Add ${card.title} to favorites`
                          }
                          aria-pressed={isFavorite}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            toggleFavorite(card.path);
                          }}
                          className={`absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${isFavorite
                            ? "border-amber-400/40 bg-amber-400/15 text-amber-400"
                            : dark
                              ? "border-zinc-800 bg-zinc-950/70 text-zinc-500 hover:border-amber-400/40 hover:text-amber-300"
                              : "border-zinc-200 bg-white/90 text-zinc-400 hover:border-amber-400/40 hover:text-amber-500"
                            }`}
                        >
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill={isFavorite ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth={1.9}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {/* STAR ICON */}
                            <path d="M12 3.6l2.93 5.94 6.55.95-4.74 4.62 1.12 6.52L12 18.55l-5.86 3.08 1.12-6.52L2.52 10.49l6.55-.95L12 3.6z" />
                          </svg>
                        </button>
                        <div>
                          <div
                            className={`mb-6 p-3 w-fit rounded-xl transition-colors shadow-sm ${t.icon}`}
                          >
                            {card.icon}
                          </div>
                          <h2 className="text-xl font-black mb-3 uppercase tracking-tight">
                            {card.title}
                          </h2>
                          <p className="text-sm font-medium text-zinc-500 group-hover:text-zinc-400 transition-colors leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                        <div className="flex items-center text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                          Open Tool{" "}
                          <span className="ml-2 group-hover:translate-x-1 transition-transform">
                            →
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>

              <section>
                <div className="mb-5 flex items-end justify-between gap-4">
                  {hasFavorites && (
                    <>
                      <div>
                        <h2 className="text-2xl font-black uppercase tracking-tight">
                          All Tools
                        </h2>
                        <p className="mt-1 text-sm font-medium text-zinc-500">
                          The full utility list lives below your favorites.
                        </p>
                      </div>
                      <div className="text-xs font-black uppercase tracking-widest text-zinc-500">
                        {filteredUniqueCards.length} item
                        {filteredUniqueCards.length === 1 ? "" : "s"}
                      </div>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
                  {otherCards.map((card) => {
                    const isFavorite = favoriteSet.has(card.path);

                    return (
                      // Each card links to the tool, while the star updates local state.
                      <Link
                        key={card.path}
                        to={card.path}
                        id={`devutilities-card-${card.title
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className={`group relative p-6 border rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-70 h-full ${t.card}`}
                      >
                        <button
                          type="button"
                          aria-label={
                            isFavorite
                              ? `Remove ${card.title} from favorites`
                              : `Add ${card.title} to favorites`
                          }
                          aria-pressed={isFavorite}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            toggleFavorite(card.path);
                          }}
                          className={`absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${isFavorite
                            ? "border-amber-400/40 bg-amber-400/15 text-amber-400"
                            : dark
                              ? "border-zinc-800 bg-zinc-950/70 text-zinc-500 hover:border-amber-400/40 hover:text-amber-300"
                              : "border-zinc-200 bg-white/90 text-zinc-400 hover:border-amber-400/40 hover:text-amber-500"
                            }`}
                        >
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill={isFavorite ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth={1.9}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {/* STAR ICON */}
                            <path d="M12 3.6l2.93 5.94 6.55.95-4.74 4.62 1.12 6.52L12 18.55l-5.86 3.08 1.12-6.52L2.52 10.49l6.55-.95L12 3.6z" />
                          </svg>
                        </button>
                        <div>
                          <div
                            className={`mb-6 p-3 w-fit rounded-xl transition-colors shadow-sm ${t.icon}`}
                          >
                            {card.icon}
                          </div>
                          <h2 className="text-xl font-black mb-3 uppercase tracking-tight">
                            {card.title}
                          </h2>
                          <p className="text-sm font-medium text-zinc-500 group-hover:text-zinc-400 transition-colors leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                        <div className="flex items-center text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                          Open Tool{" "}
                          <span className="ml-2 group-hover:translate-x-1 transition-transform">
                            →
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DevUtilities;
