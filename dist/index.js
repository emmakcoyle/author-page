import { createRequire } from 'module';

createRequire(import.meta.url);

// node_modules/@quartz-community/types/dist/index.js
function joinSegments(...segments) {
  return segments.filter((segment) => segment.length > 0).join("/").replace(/\/+/g, "/");
}
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Math.random().toString(8);

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/AuthorContent.tsx
function isTemplate(f3) {
  return typeof f3.slug === "string" && f3.slug.startsWith("templates/");
}
function firstLetter(title) {
  const c2 = title.trim().charAt(0).toUpperCase();
  return /[A-Z0-9]/.test(c2) ? c2 : "#";
}
function lastName(name) {
  const parts = name.trim().split(/\s+/);
  return parts[parts.length - 1] ?? name;
}
var DIACRITIC_MARKS_RE = new RegExp(
  "[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]",
  "g"
);
function slugifyName(name) {
  return name.normalize("NFD").replace(DIACRITIC_MARKS_RE, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
var AuthorContent_default = (() => {
  const AuthorContent = ({ fileData, allFiles }) => {
    const slug = fileData.slug ?? "";
    if (slug === "authors/index") {
      const nameSet = /* @__PURE__ */ new Set();
      allFiles.forEach((f3) => {
        if (isTemplate(f3)) return;
        const authors = f3.frontmatter?.authors;
        if (Array.isArray(authors)) authors.forEach((a2) => a2 && nameSet.add(String(a2)));
      });
      const names = Array.from(nameSet).sort((a2, b2) => lastName(a2).localeCompare(lastName(b2)));
      return /* @__PURE__ */ u2("div", { class: "markdown-preview-view markdown-rendered", children: /* @__PURE__ */ u2("div", { class: "wrap", children: [
        /* @__PURE__ */ u2("div", { class: "page-header-mini", children: /* @__PURE__ */ u2("div", { class: "masthead-group-mini", children: [
          /* @__PURE__ */ u2("p", { class: "eyebrow", children: /* @__PURE__ */ u2("span", { class: "eyebrow-text", children: "an interdisciplinary research archive" }) }),
          /* @__PURE__ */ u2("a", { href: "../", class: "masthead-mini", style: "font-family:'MyHand','Fraunces',serif; font-weight:normal;", children: "Annotated" }),
          /* @__PURE__ */ u2("img", { src: "../static/underline-thick-gold.png", class: "pencil-rule-mini", alt: "" })
        ] }) }),
        /* @__PURE__ */ u2("div", { style: "text-align:center; margin: 0 0 1.4rem;", children: /* @__PURE__ */ u2(
          "h1",
          {
            class: "note-title",
            "data-edge-multi": "3",
            style: "display:inline-block; position:relative; font-size:32px; font-family:'MyHand','Fraunces',serif; font-weight:normal; margin:0; padding-bottom:0.2em;",
            children: [
              "Authors",
              /* @__PURE__ */ u2("span", { class: "title-underline" })
            ]
          }
        ) }),
        /* @__PURE__ */ u2("p", { style: "text-align:center; color:var(--ink-soft); max-width:500px; margin:0 auto 2.4rem;", children: [
          names.length,
          " ",
          names.length === 1 ? "author" : "authors",
          " across the archive"
        ] }),
        /* @__PURE__ */ u2("div", { class: "tag-browse", style: "max-width:640px; margin:0 auto;", children: /* @__PURE__ */ u2("div", { class: "tag-browse-list", style: "justify-content:center;", children: names.map((n2, i2) => /* @__PURE__ */ u2("a", { href: `./${slugifyName(n2)}`, class: "tag-pill", children: n2 }, i2)) }) })
      ] }) });
    }
    const authorSlug = slug.slice("authors/".length);
    const allNames = /* @__PURE__ */ new Set();
    allFiles.forEach((f3) => {
      if (isTemplate(f3)) return;
      const authors = f3.frontmatter?.authors;
      if (Array.isArray(authors)) authors.forEach((a2) => a2 && allNames.add(String(a2)));
    });
    const authorName = Array.from(allNames).find((n2) => slugifyName(n2) === authorSlug) ?? authorSlug;
    const matches = allFiles.filter((f3) => {
      if (isTemplate(f3)) return false;
      const authors = f3.frontmatter?.authors;
      return Array.isArray(authors) && authors.includes(authorName);
    });
    const sorted = [...matches].sort(
      (a2, b2) => String(a2.frontmatter?.title ?? "").localeCompare(String(b2.frontmatter?.title ?? ""))
    );
    const groups = [];
    sorted.forEach((e2) => {
      const letter = firstLetter(String(e2.frontmatter?.title ?? ""));
      const last = groups[groups.length - 1];
      if (last && last.letter === letter) last.entries.push(e2);
      else groups.push({ letter, entries: [e2] });
    });
    return /* @__PURE__ */ u2("div", { class: "markdown-preview-view markdown-rendered", children: /* @__PURE__ */ u2("div", { class: "wrap", children: [
      /* @__PURE__ */ u2("div", { class: "page-header-mini", children: /* @__PURE__ */ u2("div", { class: "masthead-group-mini", children: [
        /* @__PURE__ */ u2("p", { class: "eyebrow", children: /* @__PURE__ */ u2("span", { class: "eyebrow-text", children: "an interdisciplinary research archive" }) }),
        /* @__PURE__ */ u2("a", { href: "../", class: "masthead-mini", style: "font-family:'MyHand','Fraunces',serif; font-weight:normal;", children: "Annotated" }),
        /* @__PURE__ */ u2("img", { src: "../static/underline-thick-gold.png", class: "pencil-rule-mini", alt: "" })
      ] }) }),
      /* @__PURE__ */ u2("div", { style: "text-align:center; margin: 0 0 1.4rem;", children: /* @__PURE__ */ u2(
        "h1",
        {
          class: "note-title",
          "data-edge-multi": "3",
          style: "display:inline-block; position:relative; font-size:32px; font-family:'MyHand','Fraunces',serif; font-weight:normal; margin:0; padding-bottom:0.2em;",
          children: [
            authorName,
            /* @__PURE__ */ u2("span", { class: "title-underline" })
          ]
        }
      ) }),
      /* @__PURE__ */ u2("p", { style: "text-align:center; color:var(--ink-soft); max-width:500px; margin:0 auto 2.4rem;", children: [
        matches.length,
        " ",
        matches.length === 1 ? "note" : "notes"
      ] }),
      groups.length > 1 && /* @__PURE__ */ u2("nav", { class: "toc", style: "max-width:300px; margin:0 0 2.4rem;", children: [
        /* @__PURE__ */ u2("div", { class: "toc-header", children: /* @__PURE__ */ u2("h3", { children: "Jump to" }) }),
        /* @__PURE__ */ u2("ul", { class: "toc-content", style: "display:flex;flex-wrap:wrap;gap:0.6rem;list-style:none;padding:0;margin:0.6rem 0 0;", children: groups.map((g2, i2) => /* @__PURE__ */ u2("li", { children: /* @__PURE__ */ u2("a", { href: `#letter-${g2.letter}`, children: g2.letter }) }, i2)) })
      ] }),
      groups.map((g2, gi) => /* @__PURE__ */ u2("div", { children: [
        groups.length > 1 && /* @__PURE__ */ u2("h2", { id: `letter-${g2.letter}`, style: "font-family:'MyHand','Fraunces',serif; font-weight:normal; font-size:24px; color:var(--rubric); margin:2rem 0 0.6rem;", children: g2.letter }),
        /* @__PURE__ */ u2("div", { class: "entry-list-block", children: g2.entries.map((e2, i2) => /* @__PURE__ */ u2("div", { class: "entry", children: [
          /* @__PURE__ */ u2("span", { class: "num", children: String(e2.frontmatter?.coordinate ?? "") }),
          /* @__PURE__ */ u2("div", { children: [
            /* @__PURE__ */ u2("p", { class: "title", children: /* @__PURE__ */ u2("a", { href: `../${e2.slug}`, style: "color:inherit;text-decoration:none;", children: String(e2.frontmatter?.title ?? "") }) }),
            /* @__PURE__ */ u2("p", { class: "dek", children: String(e2.frontmatter?.description ?? "") }),
            /* @__PURE__ */ u2("span", { class: "mode", children: String(e2.frontmatter?.mode ?? "") })
          ] }),
          /* @__PURE__ */ u2("span", { class: "kind", children: String(e2.frontmatter?.kind ?? "") })
        ] }, i2)) })
      ] }, gi))
    ] }) });
  };
  return AuthorContent;
});

// src/pageType.ts
var DIACRITIC_MARKS_RE2 = new RegExp(
  "[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]",
  "g"
);
function slugifyName2(name) {
  return name.normalize("NFD").replace(DIACRITIC_MARKS_RE2, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
var authorMatcher = ({ slug }) => {
  return slug.startsWith("authors/") || slug === "authors";
};
var AuthorPage = (opts) => ({
  name: "AuthorPage",
  priority: 10,
  match: authorMatcher,
  generate({ content }) {
    const allFiles = content.map((c2) => c2[1].data).filter((d2) => d2?.unlisted !== true);
    const nameBySlug = /* @__PURE__ */ new Map();
    allFiles.forEach((data) => {
      const authors = data.frontmatter?.authors ?? [];
      authors.forEach((a2) => {
        if (!a2) return;
        const s2 = slugifyName2(a2);
        if (!nameBySlug.has(s2)) nameBySlug.set(s2, a2);
      });
    });
    const existingAuthorSlugs = /* @__PURE__ */ new Set();
    for (const [, file] of content) {
      const slug = file.data?.slug;
      if (slug && slug.startsWith("authors/")) {
        existingAuthorSlugs.add(slug);
      }
    }
    const virtualPages = [];
    const indexSlug = joinSegments("authors", "index");
    if (!existingAuthorSlugs.has(indexSlug)) {
      virtualPages.push({ slug: indexSlug, title: "Authors", data: {} });
    }
    for (const [slugPart, realName] of nameBySlug) {
      const slug = joinSegments("authors", slugPart);
      if (existingAuthorSlugs.has(slug)) continue;
      const title = opts?.prefixAuthors ? `Author: ${realName}` : realName;
      virtualPages.push({
        slug,
        title,
        data: {}
      });
    }
    return virtualPages;
  },
  layout: "author",
  body: AuthorContent_default
});

export { AuthorContent_default as AuthorContent, AuthorPage };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map