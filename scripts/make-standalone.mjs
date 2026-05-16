import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";

const root = resolve("out");
const input = join(root, "index.html");
const outputDir = resolve("dist");
const output = join(outputDir, "standalone.html");

const mime = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function toDataUri(file) {
  const type = mime[extname(file).toLowerCase()] || "application/octet-stream";
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

function resolveAsset(fromDir, value) {
  if (!value || value.startsWith("data:") || value.startsWith("http")) return null;
  const clean = value.split("?")[0];
  const file = clean.startsWith("/")
    ? join(root, clean.replace(/^\/+/, ""))
    : resolve(fromDir, clean);
  return existsSync(file) ? file : null;
}

function inlineCssUrls(css, cssFile) {
  const cssDir = dirname(cssFile);
  return css.replace(/url\((['"]?)(?!data:|http|#)([^'")]+)\1\)/g, (match, quote, url) => {
    const file = resolveAsset(cssDir, url);
    return file ? `url("${toDataUri(file)}")` : match;
  });
}

function inlineKnownAssets(text) {
  return text.replace(/(["'`])(\.?\/?(?:works|music)\/[^"'`?#]+)(\?[^"'`]*)?\1/g, (match, quote, url) => {
    const file = resolveAsset(root, url);
    return file ? `${quote}${toDataUri(file)}${quote}` : match;
  });
}

function escapeInlineScript(js) {
  return js.replace(/<\/script/gi, "<\\/script");
}

function escapeInlineStyle(css) {
  return css.replace(/<\/style/gi, "<\\/style");
}

if (!existsSync(input)) {
  console.error("没有找到 out/index.html。请先运行 npm run build。");
  process.exit(1);
}

let html = readFileSync(input, "utf8");

html = html.replace(/<link rel="preconnect"[^>]*>/g, "");
html = html.replace(/<link rel="preload" as="script"[^>]*>/g, "");

html = html.replace(
  /<link rel="stylesheet" href="([^"]+)"[^>]*>/g,
  (match, href) => {
    const file = resolveAsset(root, href);
    if (!file) return match;
    const css = inlineCssUrls(readFileSync(file, "utf8"), file);
    return `<style data-inline="${href}">\n${escapeInlineStyle(css)}\n</style>`;
  },
);

html = html.replace(
  /<script src="([^"]+)"([^>]*)><\/script>/g,
  (match, src, attrs) => {
    const file = resolveAsset(root, src);
    if (!file) return match;
    const asyncAttr = attrs.replace(/\s*async=""/g, "");
    const js = escapeInlineScript(inlineKnownAssets(readFileSync(file, "utf8")));
    return `<script${asyncAttr} data-inline="${src}">\n${js}\n</script>`;
  },
);

html = html.replace(
  /\b(src|href)="([^"]+)"/g,
  (match, attr, value) => {
    if (value.startsWith("#") || value.startsWith("data:")) return match;
    const file = resolveAsset(root, value);
    if (!file) return match;
    const extension = extname(file).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".svg", ".ico", ".mp3"].includes(extension)) {
      return match;
    }
    return `${attr}="${toDataUri(file)}"`;
  },
);

html = inlineKnownAssets(html);
html = html.replace(/<link rel="preload" as="image" href="data:[^"]+"[^>]*>/g, "");

const standaloneBootstrap = String.raw`
<script data-standalone-bootstrap>
(function () {
  function enterScene(event) {
    var target = document.getElementById("scene-01");
    if (!target) return;
    if (event) event.preventDefault();
    document.documentElement.style.overflowY = "auto";
    document.body.style.overflowY = "auto";
    window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    setTimeout(function () {
      window.scrollTo(0, target.offsetTop);
    }, 450);
  }

  function bind() {
    document.documentElement.style.overflowY = "auto";
    document.body.style.overflowY = "auto";
    document.addEventListener("click", function (event) {
      var link = event.target && event.target.closest && event.target.closest('a[href="#scene-01"]');
      if (link) enterScene(event);
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
</script>
`;

html = html.includes("<head>")
  ? html.replace("<head>", `<head>${standaloneBootstrap}`)
  : `${standaloneBootstrap}${html}`;

const movedHeadScripts = [];
html = html.replace(/<head>([\s\S]*?)<\/head>/, (match, head) => {
  const lightHead = head.replace(
    /<script data-inline="[^"]+">[\s\S]*?<\/script>/g,
    (script) => {
      movedHeadScripts.push(script);
      return "";
    },
  );
  return `<head>${lightHead}</head>`;
});
if (movedHeadScripts.length) {
  html = html.includes("</main>")
    ? html.replace("</main>", `</main>${movedHeadScripts.join("")}`)
    : html.replace("</body>", `${movedHeadScripts.join("")}</body>`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(output, html, "utf8");

const mb = (readFileSync(output).length / 1024 / 1024).toFixed(1);
const inspectableHtml = html
  .replace(/<script\b[\s\S]*?<\/script>/g, "")
  .replace(/<style\b[\s\S]*?<\/style>/g, "");
const unresolvedAttrs = Array.from(
  inspectableHtml.matchAll(/\b(?:src|href)="(?!data:|#)([^"]+)"/g),
).map((match) => match[1]);

console.log(`已生成单文件 HTML：${output}`);
console.log(`文件大小约 ${mb} MB。`);
if (unresolvedAttrs.length) {
  console.warn("仍有未内嵌的 src/href：");
  for (const value of unresolvedAttrs.slice(0, 20)) console.warn(`- ${value}`);
  if (unresolvedAttrs.length > 20) console.warn(`... 还有 ${unresolvedAttrs.length - 20} 项`);
} else {
  console.log("检查通过：没有外部 src/href 资源。");
}
