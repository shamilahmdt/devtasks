import { useCallback, useEffect, useRef, useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import About from "./pages/About";
import SnippetVault from "./pages/SnippetVault/SnippetVault";
import AddSnippet from "./pages/SnippetVault/snippetvault/AddSnippet";
import DataCenterSnippet from "./pages/SnippetVault/snippetvault/DataCenter";
import DeleteHistorySnippet from "./pages/SnippetVault/snippetvault/DeleteHistory";
import ListSnippets from "./pages/SnippetVault/snippetvault/ListSnippets";
import TaskManage from "./pages/TaskManagement/TaskManage";
import AddTasks from "./pages/TaskManagement/taskmanage/AddTasks";
import DataCenter from "./pages/TaskManagement/taskmanage/DataCenter";
import DeleteHistory from "./pages/TaskManagement/taskmanage/DeleteHistory";
import ListTasks from "./pages/TaskManagement/taskmanage/ListTasks";
import JsonTypesConverter from "./pages/DevUtilities/devutilities/JsonTypesConverter";
import RobotsTxtGenerator from "./pages/DevUtilities/devutilities/RobotsTxtGenerator";
import CssCursorPlayground from "./pages/DevUtilities/devutilities/CssCursorPlayground.jsx";
import ApiResponseDiffAnalyzer from "./pages/DevUtilities/devutilities/ApiResponseDiffAnalyzer.jsx";

// Resource Hub Imports
import ResourceHub from "./pages/ResourceHub/ResourceHub";
import AddResource from "./pages/ResourceHub/resourcehub/AddResource";
import DataCenterResource from "./pages/ResourceHub/resourcehub/DataCenter";
import DeleteHistoryResource from "./pages/ResourceHub/resourcehub/DeleteHistory";
import ListResources from "./pages/ResourceHub/resourcehub/ListResources";

// Dev Utilities Imports
import FigletGenerator from "./pages/DevUtilities/devutilities/FigletGenerator";
import Base64Url from "./pages/DevUtilities/devutilities/Base64Url";
import BcryptGenerator from "./pages/DevUtilities/devutilities/BcryptGenerator";
import TotpGenerator from "./pages/DevUtilities/devutilities/TotpGenerator";
import BorderImageGenerator from "./pages/DevUtilities/devutilities/BorderImageGenerator";
import FancyBorderRadiusGenerator from "./pages/DevUtilities/devutilities/FancyBorderRadiusGenerator";
import ChmodCalculator from "./pages/DevUtilities/devutilities/ChmodCalculator";
import ClipPathMaker from "./pages/DevUtilities/devutilities/ClipPathMaker";
import CodeSandbox from "./pages/DevUtilities/devutilities/CodeSandbox";
import ColorConverter from "./pages/DevUtilities/devutilities/ColorConverter";
import CronExpression from "./pages/DevUtilities/devutilities/CronExpression";
import CssAnimationGenerator from "./pages/DevUtilities/devutilities/CssAnimationGenerator";
import CssGlassmorphismPlayground from "./pages/DevUtilities/devutilities/CssGlassmorphismPlayground";
import CssNeumorphismGenerator from "./pages/DevUtilities/devutilities/CssNeumorphismGenerator";
import CssFilterPlayground from "./pages/DevUtilities/devutilities/CssFilterPlayground";
import BoxShadowGenerator from "./pages/DevUtilities/devutilities/BoxShadowGenerator";

import CssPatternGenerator from "./pages/DevUtilities/devutilities/CssPatternGenerator";
import CssGradientGenerator from "./pages/DevUtilities/devutilities/CssGradientGenerator";
import CssUnitConverter from "./pages/DevUtilities/devutilities/CssUnitConverter";
import CssGridAreaGenerator from "./pages/DevUtilities/devutilities/CssGridAreaGenerator";
import CubicBezierGenerator from "./pages/DevUtilities/devutilities/CubicBezierGenerator";
import DevUtilities from "./pages/DevUtilities/DevUtilities";
import DiffChecker from "./pages/DevUtilities/devutilities/DiffChecker";
import FlexboxGridGenerator from "./pages/DevUtilities/devutilities/FlexboxGridGenerator";
import GraphqlFormatter from "./pages/DevUtilities/devutilities/GraphqlFormatter";
import HashGenerator from "./pages/DevUtilities/devutilities/HashGenerator";
import HtmlEntityConverter from "./pages/DevUtilities/devutilities/HtmlEntityConverter";
import HtmlMultiConverter from "./pages/DevUtilities/devutilities/HtmlMultiConverter";
import JsonYamlCsvXmlConverter from "./pages/DevUtilities/devutilities/JsonYamlCsvXmlConverter";
import JsonPathEvaluator from "./pages/DevUtilities/devutilities/JsonPathEvaluator";
import JsonSchemaValidator from "./pages/DevUtilities/devutilities/JsonSchemaValidator";
import JsonToSchemaGenerator from "./pages/DevUtilities/devutilities/JsonToSchemaGenerator";
import JsonLdGenerator from "./pages/DevUtilities/devutilities/JsonLdGenerator";
import JwtDecoder from "./pages/DevUtilities/devutilities/JwtDecoder";
import XmlValidator from "./pages/DevUtilities/devutilities/XmlValidator";
import KeycodeInspector from "./pages/DevUtilities/devutilities/KeycodeInspector";
import LoremIpsumGenerator from "./pages/DevUtilities/devutilities/LoremIpsumGenerator";
import MarkdownPreviewer from "./pages/DevUtilities/devutilities/MarkdownPreviewer";
import MockJsonGenerator from "./pages/DevUtilities/devutilities/MockJsonDataGenerator";
import NumberBaseConverter from "./pages/DevUtilities/devutilities/NumberBaseConverter";
import PasswordGenerator from "./pages/DevUtilities/devutilities/PasswordGenerator";
import QrCodeGenerator from "./pages/DevUtilities/devutilities/QrCodeGenerator";
import RegexTester from "./pages/DevUtilities/devutilities/RegexTester";
import GlobTester from "./pages/DevUtilities/devutilities/GlobTester";
import NanoIdGenerator from "./pages/DevUtilities/devutilities/NanoIdGenerator";
import CssSelectorTester from "./pages/DevUtilities/devutilities/CssSelectorTester";
import SemverCalculator from "./pages/DevUtilities/devutilities/SemverCalculator.jsx";
import ShapeDividerGenerator from "./pages/DevUtilities/devutilities/ShapeDividerGenerator";
import SqlFormatter from "./pages/DevUtilities/devutilities/SqlFormatter";
import SqlSchemaConverter from "./pages/DevUtilities/devutilities/SqlSchemaConverter";
import JsonSqlConverter from "./pages/DevUtilities/devutilities/JsonSqlConverter";
import EnvJsonConverter from "./pages/DevUtilities/devutilities/EnvJsonConverter";
import SubnetCalculator from "./pages/DevUtilities/devutilities/SubnetCalculator";
import SvgOptimizer from "./pages/DevUtilities/devutilities/SvgOptimizer";
import SvgSpritesheetMerger from "./pages/DevUtilities/devutilities/SvgSpritesheetMerger";
import SlugGenerator from "./pages/DevUtilities/devutilities/SlugGenerator";
import MimeTypeLookup from "./pages/DevUtilities/devutilities/MimeTypeLookup";
import TextCaseConverter from "./pages/DevUtilities/devutilities/TextCaseConverter";
import TimestampConverter from "./pages/DevUtilities/devutilities/TimestampConverter";
import TimezoneConverter from "./pages/DevUtilities/devutilities/TimezoneConverter";
import TokenGenerator from "./pages/DevUtilities/devutilities/TokenGenerator";
import UrlParserBuilder from "./pages/DevUtilities/devutilities/UrlParserBuilder";
import UserAgentParser from "./pages/DevUtilities/devutilities/UserAgentParser";
import UuidGenerator from "./pages/DevUtilities/devutilities/UuidGenerator";
import GitCommandBuilder from "./pages/DevUtilities/devutilities/GitCommandBuilder";
import ImageOptimizer from "./pages/DevUtilities/devutilities/ImageOptimizer";
import ColorPaletteExtractor from "./pages/DevUtilities/devutilities/ColorPaletteExtractor";
import MorseCodeConverter from "./pages/DevUtilities/devutilities/MorseCodeConverter";
import YamlTomlConverter from "./pages/DevUtilities/devutilities/YamlTomlConverter";

import HttpRequestConvertor from "./pages/DevUtilities/devutilities/HttpRequestConvertor";

import NetworkRequestTester from "./pages/DevUtilities/devutilities/ApiStatusChecker";
import BundlerGenerator from "./pages/DevUtilities/devutilities/BundlerGenerator";
import DockerGenerator from "./pages/DevUtilities/devutilities/DockerGenerator";
import GitignoreGenerator from "./pages/DevUtilities/devutilities/GitignoreGenerator";
import MetaTagsGenerator from "./pages/DevUtilities/devutilities/MetaTagsGenerator";
import FaviconGenerator from "./pages/DevUtilities/devutilities/FaviconGenerator";
import HexInspector from "./pages/DevUtilities/devutilities/HexInspector";
import KeyPairGenerator from "./pages/DevUtilities/devutilities/KeyPairGenerator";
import HttpStatusExplorer from "./pages/DevUtilities/devutilities/HttpStatusExplorer";

import SecurityHeaders from "./pages/DevUtilities/devutilities/SecurityHeadersBuilder";
import PerformanceBudgetCalculator from "./pages/DevUtilities/devutilities/PerformanceBudgetCalculator";
import CodeToImage from "./pages/DevUtilities/devutilities/CodeToImage";
import HarAnalyzer from "./pages/DevUtilities/devutilities/HarAnalyzer";
import SqlErdVisualizer from "./pages/DevUtilities/devutilities/SqlErdVisualizer";
import HtmlCssMinifier from "./pages/DevUtilities/devutilities/HtmlCssMinifier";
import CookieInspector from "./pages/DevUtilities/devutilities/CookieInspector";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ShortcutsHUD from "./components/ShortcutsHUD";
import Sidebar from "./components/Sidebar";
import SplashScreen from "./components/SplashScreen";
import SIDEBAR_SECTIONS from "./config/sidebarSections";
import { CategoryProvider } from "./context/CategoryContext";
import { SidebarProvider } from "./context/SidebarContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import useKeyboardShortcuts from "./hooks/useKeyboardShortcuts";
import "./index.css";
import AsciiBannerGenerator from "./pages/DevUtilities/devutilities/AsciiBannerGenerator";
import DateCalculator from "./pages/DevUtilities/devutilities/DateCalculator";

import KeyboardInspector from "./pages/DevUtilities/devutilities/KeyboardInspector";
import ErrorMessageExplainer from "./pages/DevUtilities/devutilities/ErrorMessageExplainer";
import AspectRatioCalculator from "./pages/DevUtilities/devutilities/AspectRatioCalculator";

function App() {
  const [hudVisible, setHudVisible] = useState(false);
  const toggleHUD = useCallback(() => setHudVisible((v) => !v), []);

  return (
    <ThemeProvider>
      <CategoryProvider>
        <SidebarProvider>
          <ShortcutsHUD visible={hudVisible} onClose={toggleHUD} />
          <Router>
            <AppInner toggleHUD={toggleHUD} hudVisible={hudVisible} />
          </Router>
        </SidebarProvider>
      </CategoryProvider>
    </ThemeProvider>
  );
}

function AppInner({ toggleHUD, hudVisible }) {
  useKeyboardShortcuts(toggleHUD, hudVisible);
  const location = useLocation();

  const showNavbar = location.pathname !== "/";
  const { dark } = useTheme();

  // Central SEO Metadata dynamic updating
  useEffect(() => {
    // Find active section and item
    const activeSection = SIDEBAR_SECTIONS.find((section) =>
      section.match(location.pathname),
    );
    let title =
      "DevTasks — Developer Workspace: Tasks, Snippets, Resources & DevUtilities";
    let description =
      "DevTasks is a unified developer workspace. Manage engineering task roadmaps, vault secure code snippets, reference curated bookmark links, and run offline dev utilities with ease.";
    let keywords =
      "devtasks, dev tasks, developer todo workspace, engineer task manager, roadmap builder, bug tracking checklist, code snippet manager, bookmarks manager, dev workflow optimizer";

    if (activeSection) {
      const activeItem = activeSection.items.find((item) => {
        if (item.exact) {
          return item.path === location.pathname;
        }
        return (
          location.pathname === item.path ||
          location.pathname.startsWith(`${item.path}/`)
        );
      });

      if (activeItem) {
        title = `${activeItem.label} — DevTasks`;
        description = `${activeItem.description}. Complete developer utility page.`;
        keywords = `${activeItem.label.toLowerCase()}, ${activeSection.title.toLowerCase()}, devtasks, developer tools, developer workspace`;
      } else if (activeSection.title) {
        title = `${activeSection.title} — DevTasks`;
        description = `${activeSection.description}. Manage tasks, snippets, resources, and dev utilities.`;
        keywords = `${activeSection.title.toLowerCase()}, devtasks, developer workspace`;
      }
    }

    document.title = title;

    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement("meta");
      descMeta.setAttribute("name", "description");
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute("content", description);

    let keysMeta = document.querySelector('meta[name="keywords"]');
    if (!keysMeta) {
      keysMeta = document.createElement("meta");
      keysMeta.setAttribute("name", "keywords");
      document.head.appendChild(keysMeta);
    }
    keysMeta.setAttribute("content", keywords);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);

    const twitterTitle = document.querySelector(
      'meta[property="twitter:title"]',
    );
    if (twitterTitle) twitterTitle.setAttribute("content", title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    const twitterDesc = document.querySelector(
      'meta[property="twitter:description"]',
    );
    if (twitterDesc) twitterDesc.setAttribute("content", description);

    // Canonical link
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const currentUrl = window.location.origin + location.pathname;
      canonical.setAttribute("href", currentUrl);
    }
  }, [location.pathname]);

  const isRestoringRef = useRef(false);

  useEffect(() => {
    const pathAtEffectStart = location.pathname;
    isRestoringRef.current = true;

    const scrollContainer = document.querySelector(".navbar-layout-content");
    if (!scrollContainer) return;

    const savedPosition = sessionStorage.getItem(`scroll_${location.pathname}`);
    const timers = [];
    if (savedPosition) {
      const targetScroll = parseInt(savedPosition, 10);

      scrollContainer.scrollTop = targetScroll;

      timers.push(
        setTimeout(() => {
          scrollContainer.scrollTop = targetScroll;
        }, 50),
      );
      timers.push(
        setTimeout(() => {
          scrollContainer.scrollTop = targetScroll;
        }, 150),
      );
      timers.push(
        setTimeout(() => {
          scrollContainer.scrollTop = targetScroll;
        }, 300),
      );
      timers.push(
        setTimeout(() => {
          scrollContainer.scrollTop = targetScroll;
        }, 500),
      );
    } else {
      scrollContainer.scrollTop = 0;
    }

    const safetyTimeout = setTimeout(() => {
      if (isRestoringRef.current) {
        isRestoringRef.current = false;
      }
    }, 800);

    const handleUserInteraction = () => {
      if (isRestoringRef.current) {
        isRestoringRef.current = false;
      }
    };

    scrollContainer.addEventListener("wheel", handleUserInteraction, {
      passive: true,
    });
    scrollContainer.addEventListener("touchmove", handleUserInteraction, {
      passive: true,
    });
    scrollContainer.addEventListener("keydown", handleUserInteraction, {
      passive: true,
    });
    scrollContainer.addEventListener("mousedown", handleUserInteraction, {
      passive: true,
    });

    let saveTimeout;
    const handleScroll = () => {
      if (pathAtEffectStart !== location.pathname) {
        return;
      }
      if (isRestoringRef.current) {
        return;
      }

      const currentScrollTop = scrollContainer.scrollTop;

      if (saveTimeout) clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        sessionStorage.setItem(`scroll_${location.pathname}`, currentScrollTop);
      }, 50);
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
      scrollContainer.removeEventListener("wheel", handleUserInteraction);
      scrollContainer.removeEventListener("touchmove", handleUserInteraction);
      scrollContainer.removeEventListener("keydown", handleUserInteraction);
      scrollContainer.removeEventListener("mousedown", handleUserInteraction);
      if (saveTimeout) clearTimeout(saveTimeout);
      clearTimeout(safetyTimeout);
      timers.forEach(clearTimeout);
    };
  }, [location.pathname]);

  return (
    <div
      className={`w-full ${showNavbar ? "h-screen overflow-hidden flex flex-col" : "min-h-screen"
        } transition-colors duration-300 ${dark ? "bg-zinc-950 text-white" : "bg-[#FDFDFD] text-black"
        }`}
    >
      <SplashScreen />

      <Toaster position="bottom-right" />
      {showNavbar && <Navbar />}
      <div
        className={
          showNavbar
            ? "relative flex-1 min-h-0 overflow-hidden flex flex-col lg:flex-row"
            : "w-full"
        }
      >
        {showNavbar && <Sidebar />}
        <div
          className={
            showNavbar
              ? "flex-1 min-h-0 overflow-y-auto overflow-x-hidden navbar-layout-content flex flex-col"
              : "w-full overflow-x-hidden"
          }
        >
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Task Management */}
              <Route path="/taskmanage" element={<TaskManage />} />
              <Route path="/taskmanage/add-tasks" element={<AddTasks />} />
              <Route path="/taskmanage/list-tasks" element={<ListTasks />} />
              <Route
                path="/taskmanage/delete-history"
                element={<DeleteHistory />}
              />
              <Route path="/taskmanage/data-center" element={<DataCenter />} />
              <Route
                path="/devutilities/morse-code"
                element={<MorseCodeConverter />}
              />
              <Route
                path="/devutilities/yaml-toml"
                element={<YamlTomlConverter />}
              />
              <Route path="/devutilities/ascii-banner" element={<AsciiBannerGenerator />}
               />
              <Route
                path="/devutilities/date-calculator"
                element={<DateCalculator />}
              />

              <Route path="/devutilities/keyboard-inspector"
                element={<KeyboardInspector />}
              />

              {/* Snippet Vault */}
              <Route path="/snippetvault" element={<SnippetVault />} />
              <Route path="/snippetvault/add" element={<AddSnippet />} />
              <Route path="/snippetvault/edit/:id" element={<AddSnippet />} />
              <Route path="/snippetvault/list" element={<ListSnippets />} />
              <Route
                path="/snippetvault/delete-history"
                element={<DeleteHistorySnippet />}
              />
              <Route
                path="/snippetvault/data-center"
                element={<DataCenterSnippet />}
              />
              <Route
                path="/devutilities/robots-txt-generator"
                element={<RobotsTxtGenerator />}
              />

              {/* Resource Hub */}
              <Route path="/resourcehub" element={<ResourceHub />} />
              <Route path="/resourcehub/add" element={<AddResource />} />
              <Route path="/resourcehub/edit/:id" element={<AddResource />} />
              <Route path="/resourcehub/list" element={<ListResources />} />
              <Route
                path="/resourcehub/delete-history"
                element={<DeleteHistoryResource />}
              />
              <Route
                path="/resourcehub/data-center"
                element={<DataCenterResource />}
              />

              {/* Dev Utilities */}

              <Route path="/devutilities" element={<DevUtilities />} />
              <Route
                path="/devutilities/aspect-ratio-calculator"
                element={<AspectRatioCalculator />}
              />
              <Route
  path="/devutilities/error-explainer"
  element={<ErrorMessageExplainer />}
/>
              <Route
                path="/devutilities/figlet-generator"
                element={<FigletGenerator />}
              />
              <Route
                path="/devutilities/keycode-inspector"
                element={<KeycodeInspector />}
              />
              <Route
                path="/devutilities/css-animation"
                element={<CssAnimationGenerator />}
              />
              <Route
                path="/devutilities/api-response-diff"
                element={<ApiResponseDiffAnalyzer />}
              />  
              <Route
                path="/devutilities/cubic-bezier"
                element={<CubicBezierGenerator />}
              />
              <Route path="/devutilities/regex" element={<RegexTester />} />
              <Route
                path="/devutilities/glob-tester"
                element={<GlobTester />}
              />
              <Route path="/devutilities/nanoid" element={<NanoIdGenerator />} />
	      <Route
                    path="/devutilities/css-selector-tester"
                    element={<CssSelectorTester />}
              />
              <Route
                path="/devutilities/css-unit-converter"
                element={<CssUnitConverter />}
              />
              <Route
                path="/devutilities/json"
                element={
                  <Navigate to="/devutilities/json-yaml-csv-xml" replace />
                }
              />
              <Route
                path="/devutilities/json-to-schema"
                element={<JsonToSchemaGenerator />}
              />
              <Route
                path="/devutilities/json-ld-generator"
                element={<JsonLdGenerator />}
              />
              <Route
                path="/devutilities/xml-validator"
                element={<XmlValidator />}
              />
              <Route
                path="/devutilities/json-yaml-csv-xml"
                element={<JsonYamlCsvXmlConverter />}
              />
              <Route
                path="/devutilities/json-csv-yaml"
                element={
                  <Navigate to="/devutilities/json-yaml-csv-xml" replace />
                }
              />
              <Route
                path="/devutilities/xml-json"
                element={
                  <Navigate to="/devutilities/json-yaml-csv-xml" replace />
                }
              />
              <Route
                path="/devutilities/json-yaml"
                element={
                  <Navigate to="/devutilities/json-yaml-csv-xml" replace />
                }
              />
              <Route
                path="/devutilities/markdown"
                element={<MarkdownPreviewer />}
              />
              <Route
                path="/devutilities/html-entity"
                element={<HtmlEntityConverter />}
              />
              <Route path="/devutilities/base64" element={<Base64Url />} />
              <Route
                path="/devutilities/base64-image"
                element={<Navigate to="/devutilities/base64" replace />}
              />
              <Route
                path="/devutilities/json-types-converter"
                element={<JsonTypesConverter />}
              />
              <Route
                path="/devutilities/timestamp"
                element={<TimestampConverter />}
              />
              <Route
                path="/devutilities/timezone-converter"
                element={<TimezoneConverter />}
              />
              <Route path="/devutilities/uuid" element={<UuidGenerator />} />
              <Route path="/devutilities/jwt" element={<JwtDecoder />} />
              <Route
                path="/devutilities/jwt-encode"
                element={<Navigate to="/devutilities/jwt" replace />}
              />
              <Route path="/devutilities/diff" element={<DiffChecker />} />
              <Route path="/devutilities/hash" element={<HashGenerator />} />
              <Route path="/devutilities/color" element={<ColorConverter />} />
              <Route
                path="/devutilities/advanced-color"
                element={<Navigate to="/devutilities/color" replace />}
              />
              <Route path="/devutilities/code" element={<CodeSandbox />} />
              <Route
                path="/devutilities/qrcode"
                element={<QrCodeGenerator />}
              />
              <Route
                path="/devutilities/text-case"
                element={<TextCaseConverter />}
              />
              <Route path="/devutilities/chmod" element={<ChmodCalculator />} />
              <Route
                path="/devutilities/mock-json-generator"
                element={<MockJsonGenerator />}
              />
              <Route
                path="/devutilities/flexbox-grid-generator"
                element={<FlexboxGridGenerator />}
              />
              <Route
                path="/devutilities/markdown-table-generator"
                element={<Navigate to="/devutilities/markdown" replace />}
              />
              <Route
                path="/devutilities/url-parser"
                element={<UrlParserBuilder />}
              />
              <Route
                path="/devutilities/user-agent"
                element={<UserAgentParser />}
              />
              <Route
                path="/devutilities/bcrypt"
                element={<BcryptGenerator />}
              />
              <Route path="/devutilities/totp" element={<TotpGenerator />} />
              <Route path="/devutilities/sql" element={<SqlFormatter />} />
              <Route
                path="/devutilities/json-schema-validator"
                element={<JsonSchemaValidator />}
              />
              <Route path="/devutilities/cron" element={<CronExpression />} />
              <Route
                path="/devutilities/string-inspector"
                element={<Navigate to="/devutilities/text-case" replace />}
              />
              <Route
                path="/devutilities/number-base-converter"
                element={<NumberBaseConverter />}
              />
              <Route
                path="/devutilities/subnet"
                element={<SubnetCalculator />}
              />
              <Route
                path="/devutilities/clip-path"
                element={<ClipPathMaker />}
              />

              <Route
                path="/devutilities/css-gradient"
                element={<CssGradientGenerator />}
              />
              <Route
                path="/devutilities/css-grid-areas"
                element={<CssGridAreaGenerator />}
              />
              <Route
                path="/devutilities/css-pattern"
                element={<CssPatternGenerator />}
              />
              <Route
                path="/devutilities/border-image"
                element={<BorderImageGenerator />}
              />
              <Route
                path="/devutilities/fancy-border-radius"
                element={<FancyBorderRadiusGenerator />}
              />
              <Route
                path="/devutilities/neumorphism"
                element={<CssNeumorphismGenerator />}
              />
              <Route
                path="/devutilities/glassmorphism"
                element={<CssGlassmorphismPlayground />}
              />
              <Route
                path="/devutilities/css-filter"
                element={<CssFilterPlayground />}
              />
              <Route
                path="/devutilities/lorem-ipsum"
                element={<LoremIpsumGenerator />}
              />
              <Route
                path="/devutilities/svg-optimizer"
                element={<SvgOptimizer />}
              />
              <Route
                path="/devutilities/svg-to-data-uri"
                element={<Navigate to="/devutilities/svg-optimizer" replace />}
              />
              <Route
                path="/devutilities/svg-spritesheet-merger"
                element={<SvgSpritesheetMerger />}
              />
              <Route
                path="/devutilities/password-generator"
                element={<PasswordGenerator />}
              />
              <Route
                path="/devutilities/html-multi-converter"
                element={<HtmlMultiConverter />}
              />
              <Route
                path="/devutilities/jsonpath-playground"
                element={<JsonPathEvaluator />}
              />
              <Route
                path="/devutilities/design-tokens"
                element={<TokenGenerator />}
              />
              <Route
                path="/devutilities/word-counter"
                element={<Navigate to="/devutilities/text-case" replace />}
              />
              <Route
                path="/devutilities/text-list-cleaner"
                element={<Navigate to="/devutilities/text-case" replace />}
              />
              <Route
                path="/devutilities/semver-calculator"
                element={<SemverCalculator />}
              />
              <Route
                path="/devutilities/sql-converter"
                element={<SqlSchemaConverter />}
              />
              <Route
                path="/devutilities/json-sql"
                element={<JsonSqlConverter />}
              />
              <Route
                path="/devutilities/env-json"
                element={<EnvJsonConverter />}
              />
              <Route
                path="/devutilities/slug-generator"
                element={<SlugGenerator />}
              />
              <Route
                path="/devutilities/mime-type-lookup"
                element={<MimeTypeLookup />}
              />
              <Route
                path="/devutilities/image-optimizer"
                element={<ImageOptimizer />}
              />
              <Route
                path="/devutilities/color-extractor"
                element={<ColorPaletteExtractor />}
              />
              <Route
                path="/devutilities/robots-generator"
                element={
                  <Navigate to="/devutilities/robots-txt-generator" replace />
                }
              />

              <Route
                path="/devutilities/api-status-checker"
                element={<NetworkRequestTester />}
              />
              <Route
                path="/devutilities/ascii-banner"
                element={<FigletGenerator />}
              />
              <Route
                path="/devutilities/http-request-convertor"
                element={<HttpRequestConvertor />}
              />
              <Route
                path="/devutilities/git-builder"
                element={<GitCommandBuilder />}
              />
              <Route
                path="/devutilities/graphql-formatter"
                element={<GraphqlFormatter />}
              />
              <Route
                path="/devutilities/hex-inspector"
                element={<HexInspector />}
              />
              <Route
                path="/devutilities/bundler-generator"
                element={<BundlerGenerator />}
              />
              <Route
                path="/devutilities/docker-generator"
                element={<DockerGenerator />}
              />
              <Route
                path="/devutilities/gitignore-generator"
                element={<GitignoreGenerator />}
              />
              <Route
                path="/devutilities/meta-tags"
                element={<MetaTagsGenerator />}
              />
              <Route
                path="/devutilities/favicon-generator"
                element={<FaviconGenerator />}
              />
              <Route
                path="/devutilities/shape-divider"
                element={<ShapeDividerGenerator />}
              />
              <Route
                path="/devutilities/box-shadow"
                element={<BoxShadowGenerator />}
              />
              <Route
                path="/devutilities/keypair-generator"
                element={<KeyPairGenerator />}
              />
              <Route
                path="/devutilities/performance-budget"
                element={<PerformanceBudgetCalculator />}
              />
              <Route
                path="/devutilities/http-status-explorer"
                element={<HttpStatusExplorer />}
              />
              <Route
                path="/devutilities/security-headers"
                element={<SecurityHeaders />}
              />
              <Route
                path="/devutilities/cookie-inspector"
                element={<CookieInspector />}
              />
              <Route
                path="/devutilities/css-cursor-playground"
                element={<CssCursorPlayground />}
              />
              <Route
                path="/devutilities/html-css-minifier"
                element={<HtmlCssMinifier />}
              />
              <Route
                path="/devutilities/code-to-image"
                element={<CodeToImage />}
              />
              <Route
                path="/devutilities/har-analyzer"
                element={<HarAnalyzer />}
              />
              <Route
                path="/devutilities/sql-erd"
                element={<SqlErdVisualizer />}
              />
            </Routes>


          </div>
          {showNavbar && <Footer />}
        </div>
      </div>
    </div>
  );
}

export default App;
