/**
 * Central sidebar navigation configuration used by section-aware UI.
 *
 * Update this file when adding, removing, or renaming sidebar entries.
 * Keep each item path aligned with route definitions in src/App.jsx.
 *
 * Shape:
 * - section.title: section heading shown in sidebar
 * - section.description: short section summary
 * - section.match(pathname): returns true when section should be active
 * - section.items: clickable links shown for the active section
 * - item.exact (optional): when true, only exact path is treated as active
 */
const SIDEBAR_SECTIONS = [
  {
    title: "Overview",
    description: "Jump back to the main workspace",
    match: (pathname) => pathname === "/" || pathname === "/dashboard",
    items: [
      { label: "Home", description: "Landing page", path: "/", exact: true },
      {
        label: "Dashboard",
        description: "App overview",
        path: "/dashboard",
        exact: true,
      },
    ],
  },

  {
    title: "Task Management",
    description: "Roadmaps, logs, and backups",
    match: (pathname) => pathname.startsWith("/taskmanage"),
    items: [
      {
        label: "Task Workspace",
        description: "Task section hub",
        path: "/taskmanage",
        exact: true,
      },
      {
        label: "Add Tasks",
        description: "Create new roadmap items",
        path: "/taskmanage/add-tasks",
      },
      {
        label: "Task List",
        description: "Review active and completed tasks",
        path: "/taskmanage/list-tasks",
      },
      {
        label: "Delete History",
        description: "Restore removed items",
        path: "/taskmanage/delete-history",
      },
      {
        label: "Data Center",
        description: "Import and export backups",
        path: "/taskmanage/data-center",
      },
    ],
  },
  {
    title: "Snippet Vault",
    description: "Save, review, and restore snippets",
    match: (pathname) => pathname.startsWith("/snippetvault"),
    items: [
      {
        label: "Vault Home",
        description: "Snippet overview",
        path: "/snippetvault",
        exact: true,
      },
      {
        label: "Add Snippet",
        description: "Create a new snippet",
        path: "/snippetvault/add",
      },
      {
        label: "Snippet List",
        description: "Browse saved snippets",
        path: "/snippetvault/list",
      },
      {
        label: "Delete History",
        description: "Restore removed snippets",
        path: "/snippetvault/delete-history",
      },
      {
        label: "Data Center",
        description: "Import and export backups",
        path: "/snippetvault/data-center",
      },
    ],
  },
  {
    title: "Resource Hub",
    description: "Links, references, and backups",
    match: (pathname) => pathname.startsWith("/resourcehub"),
    items: [
      {
        label: "Hub Home",
        description: "Resource overview",
        path: "/resourcehub",
        exact: true,
      },
      {
        label: "Add Resource",
        description: "Save a new link",
        path: "/resourcehub/add",
      },
      {
        label: "Resource List",
        description: "Browse saved resources",
        path: "/resourcehub/list",
      },
      {
        label: "Delete History",
        description: "Restore removed resources",
        path: "/resourcehub/delete-history",
      },
      {
        label: "Data Center",
        description: "Import and export backups",
        path: "/resourcehub/data-center",
      },
    ],
  },
  {
    title: "Dev Utilities",
    description: "Quick tools and converters",
    match: (pathname) => pathname.startsWith("/devutilities"),
    items: [
      {
        label: "Utilities Home",
        description: "Tool overview",
        path: "/devutilities",
        exact: true,
      },
      {
    label: "Keyboard Keycode Inspector",
    path: "/devutilities/keyboard-inspector",
    description: "Inspect keyboard events in real time.",
  },
  {
    label: "Error Message Explainer",
    description:
      "Understand common JavaScript, Python, Java, and C++ errors with offline explanations and debugging tips.",
    path: "/devutilities/error-explainer",
  },
      {
        label: "JSON & Data Format Suite",
        description:
          "Format, beautify, minify, and convert JSON, YAML, CSV and XML data",
        path: "/devutilities/json-yaml-csv-xml",
      },
      {
        label: "API Response Diff & Analyzer",
        description: "Compare two API responses and analyze their differences before and after changes.",
        path: "/devutilities/api-response-diff",
      },
      {
        label: "SemVer Calculator",
        description: "Semantic version bump and package range tester",
        path: "/devutilities/semver-calculator",
      },
      {
        label: "Date Calculator",
        description: "Calculates the selected date.",
        path: "/devutilities/date-calculator",
      },
      {
        label: "XML Validator & Formatter",
        description: "Validate syntax and beautify or minify XML data.",
        path: "/devutilities/xml-validator",
      },
      {
        label: "JSON Schema Validator",
        description: "Validate JSON data against a schema",
        path: "/devutilities/json-schema-validator",
      },
      {
        label: "JSON to Schema",
        description: "Generate JSON Schema from raw JSON data",
        path: "/devutilities/json-to-schema",
      },
      {
        label: ".env ⇄ JSON Converter",
        description: "Convert .env files to JSON and JSON back to .env",
        path: "/devutilities/env-json",
      },
      {
        label: "Mock JSON Generator",
        description: "Generate mock JSON data",
        path: "/devutilities/mock-json-generator",
      },
      {
        label: "SQL Formatter",
        description: "Format and minify SQL queries",
        path: "/devutilities/sql",
      },
      {
        label: "Markdown Studio",
        description: "Preview markdown syntax and build tables visually",
        path: "/devutilities/markdown",
      },
      {
        label: "Regex Tester",
        description: "Test expressions",
        path: "/devutilities/regex",
      },
      {
        label: "Glob Pattern Tester",
        description:
          "Test file paths against glob patterns with compiled regex preview and presets",
        path: "/devutilities/glob-tester",
      },
      {
        label: "NanoID & ULID Generator",
        description: "Generate NanoID and ULID identifiers",
        path: "/devutilities/nanoid",
      },
      {
        label: "CSS Selector Tester",
        path: "/devutilities/css-selector-tester",
      },
      {
        label: "Text Processing Suite",
        description:
          "Convert string cases, inspect text layout, analyze word densities, and sort/clean lists",
        path: "/devutilities/text-case",
      },
      {
        label: "Diff Checker",
        description:
          "Compare text differences or perform structural JSON diffing",
        path: "/devutilities/diff",
      },
      {
        label: "Base64 & URL Converter Suite",
        description:
          "Encode/decode text base64, URL components, and image files offline",
        path: "/devutilities/base64",
      },
      {
        label: "Morse Code Converter",
        description: "Convert text and Morse code",
        path: "/devutilities/morse-code",
      },
      {
        label: "YAML ↔ TOML Converter",
        description: "Convert between YAML and TOML formats",
        path: "/devutilities/yaml-toml",
      },
      {
        label: "JSON to Types & Zod Converter",
        description:
          "Convert JSON structures into TypeScript interfaces, Go structs, or Zod schemas offline.",
        path: "/devutilities/json-types-converter",
      },
      {
        label: "HTML Entity Converter",
        description: "Encode/decode HTML entities",
        path: "/devutilities/html-entity",
      },
      {
        label: "URL Parser",
        description: "Parse and build URLs",
        path: "/devutilities/url-parser",
      },
      {
        label: "User Agent Parser",
        description:
          "Parse browser user-agent strings and inspect client environment",
        path: "/devutilities/user-agent",
      },
      {
        label: "Subnet Calculator",
        description: "Calculate IPv4 subnets, CIDR ranges, and host counts",
        path: "/devutilities/subnet",
      },
      {
        label: "Chmod Calculator",
        description:
          "Calculate Unix file permissions in decimal and octal notation.",
        path: "/devutilities/chmod",
      },
      {
        label: "Number Base Converter",
        description: "Convert between decimal, hex, binary, and octal",
        path: "/devutilities/number-base-converter",
      },
      {
        label: "Timestamp",
        description: "Convert timestamps",
        path: "/devutilities/timestamp",
      },
      {
        label: "Timezone Converter",
        description:
          "Convert date/time across timezones with a live world clock.",
        path: "/devutilities/timezone-converter",
      },
      {
        label: "UUID Generator",
        description: "Generate UUIDs",
        path: "/devutilities/uuid",
      },
      {
        label: "Hash Generator",
        description: "Generate crypto hashes",
        path: "/devutilities/hash",
      },
      {
        label: "Bcrypt Generator",
        description:
          "Generate and verify bcrypt password hashes entirely offline.",
        path: "/devutilities/bcrypt",
      },
      {
        label: "TOTP Generator",
        description: "Generate 2FA one-time codes from a secret or otpauth link",
        path: "/devutilities/totp",
      },
      {
        label: "JWT Studio",
        description: "Decode, sign, and encode JWT tokens offline",
        path: "/devutilities/jwt",
      },
      {
        label: "Public / Private Key Pair Generator",
        description:
          "Generate RSA, ECDSA, and Ed25519 public/private cryptographic key pairs offline.",
        path: "/devutilities/keypair-generator",
      },
      {
        label: "CSS Clip-path Maker & Shape Generator",
        description:
          "Design CSS clip-path shapes with draggable vertices, presets, and instant copy-ready CSS output.",
        path: "/devutilities/clip-path",
      },
      {
        label: "CSS Animation Generator",
        description:
          "Create custom keyframe animations, customize duration and timing functions, and copy generated CSS.",
        path: "/devutilities/css-animation",
      },
      {
        label: "CSS Cubic-Bezier Generator",
        description:
          "Design custom transition easing curves visually and preview animations in real time.",
        path: "/devutilities/cubic-bezier",
      },
      {
        label: "CSS Gradient Generator",
        description: "Create beautiful CSS gradients with live preview",
        path: "/devutilities/css-gradient",
      },
      {
        label: "CSS Border-Image Generator",
        description:
          "Design custom sliced image borders and generate copy-ready CSS properties visually.",
        path: "/devutilities/border-image",
      },
      {
        label: "CSS Custom Blob & Fancy Border Radius",
        description:
          "Design organic blob shapes using visual handles and advanced 8-point border-radius.",
        path: "/devutilities/fancy-border-radius",
      },
      {
        label: "Neumorphism Studio",
        description: "Design soft UI neumorphic shadow and surface effects",
        path: "/devutilities/neumorphism",
      },
      {
        label: "Glassmorphism Playground",
        description: "Design glassmorphism effects with shadows and blur",
        path: "/devutilities/glassmorphism",
      },
      {
        label: "CSS Filter & Backdrop Playground",
        description:
          "Preview image filters and backdrop-filter effects, then copy ready-to-use CSS.",
        path: "/devutilities/css-filter",
      },
      {
        label: "Aspect Ratio Calculator",
        description: "Calculate ratios and resize dimensions proportionally",
        path: "/devutilities/aspect-ratio-calculator",
      },
      {
        label: "CSS Unit Converter",
        description:
          "Convert CSS units and generate fluid typography clamp function",
        path: "/devutilities/css-unit-converter",
      },
      {
        label: "Flexbox & Grid Generator",
        description: "Generate CSS flexbox and grid completely offline",
        path: "/devutilities/flexbox-grid-generator",
      },
      {
        label: "CSS Grid Area Generator",
        description:
          "Visually paint named grid areas and generate grid-template-areas CSS and matching HTML.",
        path: "/devutilities/css-grid-areas",
      },
      {
        label: "CSS Pattern Generator",
        description:
          "Generate repeatable background patterns and geometric textures in pure CSS.",
        path: "/devutilities/css-pattern",
      },
      {
        label: "Color Converter & Analyzer",
        description:
          "Convert color formats, evaluate WCAG contrast, and generate design palettes.",
        path: "/devutilities/color",
      },
      {
        label: "Image Color Palette Extractor",
        description:
          "Extract dominant color palettes and HEX codes from any uploaded image client-side.",
        path: "/devutilities/color-extractor",
      },
      {
        label: "QR Code Generator",
        description: "Generate QR codes",
        path: "/devutilities/qrcode",
      },
      {
        label: "Code Sandbox",
        description: "Live HTML/CSS/JS preview",
        path: "/devutilities/code",
      },
      {
        label: "CRON Expression Generator & Descriptor",
        description: "Generate and inspect CRON expressions. Fully offline.",
        path: "/devutilities/cron",
      },
      {
        label: "SVG Toolkit",
        description:
          "Optimize SVGs, generate React JSX components, and compile Data URIs",
        path: "/devutilities/svg-optimizer",
      },
      {
        label: "SVG Spritesheet Merger",
        description:
          "Merge multiple SVGs into a single optimized <symbol>-based spritesheet.",
        path: "/devutilities/svg-spritesheet-merger",
      },
      {
        label: "Password Generator",
        description:
          "Generate secure passwords and analyze entropy, strength, and crack times.",
        path: "/devutilities/password-generator",
      },
      {
        label: "Lorem Ipsum Generator",
        description: "Generate dummy placeholder text offline",
        path: "/devutilities/lorem-ipsum",
      },
      {
        label: "HTML Multi Converter",
        description: "HTML to JSX, Markdown & Text",
        path: "/devutilities/html-multi-converter",
      },
      {
        label: "JSON Path & JSON Query Playground",
        description: "JSON Path and JSON Query Playground. Fully offline.",
        path: "/devutilities/jsonpath-playground",
      },
      {
        label: "Design Token Generator",
        description:
          "Generate design system tokens for colors, typography, and spacing. Export as CSS variables, Tailwind config, or Sass. Fully offline.",
        path: "/devutilities/design-tokens",
      },
      {
        label: "Docker Configuration Generator",
        description:
          "Generate production-ready Dockerfile and docker-compose.yml configurations client-side.",
        path: "/devutilities/docker-generator",
      },
      {
        label: "Bundler Configuration Generator",
        description:
          "Generate Vite or Webpack config files from visual options. Fully offline.",
        path: "/devutilities/bundler-generator",
      },
      {
        label: "SQL Schema Converter",
        description:
          "Convert SQL CREATE TABLE schemas into JSON Schema and Markdown tables.",
        path: "/devutilities/sql-converter",
      },
      {
        label: "JSON ↔ SQL INSERT Converter",
        description:
          "Convert JSON arrays to SQL INSERT statements and supported SQL INSERT statements back to JSON. Fully offline.",
        path: "/devutilities/json-sql",
      },
      {
        label: "GraphQL Formatter & Validator",
        description:
          "Format, minify, and validate GraphQL documents offline",
        path: "/devutilities/graphql-formatter",
      },
      {
        label: "Git Command Builder",
        description:
          "Scenario-based Git command builder to help find and customize commands for common tasks.",
        path: "/devutilities/git-builder",
      },
      {
        label: "Hex Viewer & Binary Inspector",
        description:
          "Inspect file binary headers, offsets, hex patterns, and ASCII streams client-side offline.",
        path: "/devutilities/hex-inspector",
      },

      {
        label: ".gitignore Generator",
        description:
          "Generate custom, compiled .gitignore configurations for languages, IDEs, and OS environments.",
        path: "/devutilities/gitignore-generator",
      },
      {
        label: "URL Slug Generator & Text Sanitizer",
        description:
          "Convert raw text into clean, URL-safe slugs with customizable separators, casing, and accent stripping.",
        path: "/devutilities/slug-generator",
      },
      {
        label: "MIME Type Lookup",
        description:
          "Look up MIME types by file extension or Content-Type and copy response headers offline.",
        path: "/devutilities/mime-type-lookup",
      },
      {
        label: "Robots.txt Generator",
        description: "Generate robots.txt files for your website.",
        path: "/devutilities/robots-txt-generator",
      },
      {
        label: "HTTP Request Convertor",
        description:
          "Convert between cURL, Fetch API, and Axios request formats offline with accurate request parsing.",
        path: "/devutilities/http-request-convertor",
      },
      {
        label: "Image Optimizer",
        description:
          "Compress, resize, and convert images to WebP/JPEG/PNG client-side.",
        path: "/devutilities/image-optimizer",
      },
      {
        label: "API Status Checker",
        description:
          "Test API endpoints and inspect HTTP status, response time and output",
        path: "/devutilities/api-status-checker",
      },
      {
        label: "Meta Tags Generator",
        description:
          "Generate SEO, Open Graph, and Twitter Card meta tags with live previews",
        path: "/devutilities/meta-tags",
      },
      {
        label: "JSON-LD Schema Generator",
        description:
          "Build structured schema.org JSON-LD markup for SEO rich results, entirely offline.",
        path: "/devutilities/json-ld-generator",
      },
      {
        label: "Favicon Generator",
        description:
          "Generate multi-size favicons and web manifest from a single image.",
        path: "/devutilities/favicon-generator",
      },
      {
        label: "SVG Wave & Shape Divider Generator",
        description: "Design organic SVG section dividers and curves visually.",
        path: "/devutilities/shape-divider",
      },
      {
        label: "CSS Box Shadow & Glow Generator",
        description:
          "Design multi-layer box shadows and glows with live preview and copy-ready CSS.",
        path: "/devutilities/box-shadow",
      },
      {
        label: "HTTP Status Code Explorer",
        description: "Browse and search HTTP status codes offline.",
        path: "/devutilities/http-status-explorer",
      },
      {
        label: "Security Headers Builder",
        description:
          "Build and configure HTTP security headers for stronger web application security.",
        path: "/devutilities/security-headers",
      },
      {
        label: "Cookie & Set-Cookie Inspector",
        description:
          "Parse Cookie and Set-Cookie headers and catch cookie security issues offline.",
        path: "/devutilities/cookie-inspector",
      },
      {
        label: "Web Vitals & Performance Budget Calculator",
        description: "Calculate budget based on your website's metrics.",
        path: "/devutilities/performance-budget",
      },
      {
        label: "CSS Cursor Playground",
        description: "Play around, test, and copy different cursor CSS style effects.",
        path: "/devutilities/css-cursor-playground",
      },
      {
        label: "Code Snippet to Image Studio",
        description:
          "Create customizable code screenshots with themes, window frames, and gradients offline.",
        path: "/devutilities/code-to-image",
      },
      {
        label: "HAR Network Waterfall Analyzer",
        description:
          "Inspect HTTP Archive (.har) captures, diagnose waterfall latency, and audit security offline.",
        path: "/devutilities/har-analyzer",
      },
      {
        label: "Database ERD & SQL Schema Studio",
        description:
          "Transform SQL CREATE TABLE statements into interactive entity-relationship diagrams.",
        path: "/devutilities/sql-erd",
      },
      {
        label: "HTML & CSS Minifier & Beautifier",
        description:
          "Minify, compress, format, and beautify HTML and CSS code client-side offline.",
        path: "/devutilities/html-css-minifier",
      },
      {
        label: "FIGlet ASCII Art Generator",
        description:
          "Generate stylized ASCII text using a wide variety of FIGlet fonts.",
        path: "/devutilities/figlet-generator",
      },
      {
        label: "Keyboard Keycode & Event Inspector",
        description:
          "Inspect keyboard keys, key codes, and keyboard event information in real time.",
        path: "/devutilities/keycode-inspector",
      },
    ],
  },
];

export default SIDEBAR_SECTIONS;
