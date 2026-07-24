import type {
  QuartzPageTypePlugin,
  PageMatcher,
  FullSlug,
  VirtualPage,
} from "@quartz-community/types";
import { joinSegments } from "@quartz-community/types";
import AuthorContentComponent from "./components/AuthorContent";

/**
 * Unicode-aware slugify: normalizes to NFD (decomposed form) and strips
 * combining diacritical marks before the usual lowercase/replace pass.
 * Without this, a name like "An-My Lê" collapses "ê" straight into a
 * separator instead of "e" — "an-my-l" instead of "an-my-le" — because
 * a bare [^a-z0-9]+ regex treats the accented character as non-matching
 * and drops it entirely rather than folding it to its base letter.
 * entrylist.tsx uses this exact same function when building author
 * links, so the two always agree on what slug a given name produces.
 */
// Built via String.fromCharCode rather than a literal character-class
// escape in source, to avoid any risk of raw combining characters
// ending up embedded in this file — this constructs the character
// class covering U+0300-U+036F (the Unicode "Combining Diacritical
// Marks" block) at module load time instead.
const DIACRITIC_MARKS_RE = new RegExp(
  "[" + String.fromCharCode(0x0300) + "-" + String.fromCharCode(0x036f) + "]",
  "g",
);

function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(DIACRITIC_MARKS_RE, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export interface AuthorPageOptions {
  /** Show "Author: " prefix before the name in generated page titles. Default: false */
  prefixAuthors?: boolean;
}

const authorMatcher: PageMatcher = ({ slug }) => {
  return slug.startsWith("authors/") || slug === "authors";
};

export const AuthorPage: QuartzPageTypePlugin<AuthorPageOptions> = (opts) => ({
  name: "AuthorPage",
  priority: 10,
  match: authorMatcher,
  generate({ content }) {
    const allFiles = content
      .map((c) => c[1].data)
      .filter((d) => (d as { unlisted?: unknown } | undefined)?.unlisted !== true);

    // Map slugified name -> real display name (as written in frontmatter,
    // with correct capitalization/diacritics), so generated page titles
    // read as "An-My Lê" rather than "an-my-le".
    const nameBySlug = new Map<string, string>();
    (allFiles as { frontmatter?: { authors?: string[] } }[]).forEach((data) => {
      const authors = data.frontmatter?.authors ?? [];
      authors.forEach((a) => {
        if (!a) return;
        const s = slugifyName(a);
        if (!nameBySlug.has(s)) nameBySlug.set(s, a);
      });
    });

    const existingAuthorSlugs = new Set<string>();
    for (const [, file] of content) {
      const slug = (file.data as { slug?: string } | undefined)?.slug;
      if (slug && slug.startsWith("authors/")) {
        existingAuthorSlugs.add(slug);
      }
    }

    const virtualPages: VirtualPage[] = [];

    const indexSlug = joinSegments("authors", "index") as unknown as FullSlug;
    if (!existingAuthorSlugs.has(indexSlug as string)) {
      virtualPages.push({ slug: indexSlug, title: "Authors", data: {} });
    }

    for (const [slugPart, realName] of nameBySlug) {
      const slug = joinSegments("authors", slugPart) as unknown as FullSlug;
      if (existingAuthorSlugs.has(slug as string)) continue;

      const title = opts?.prefixAuthors ? `Author: ${realName}` : realName;

      virtualPages.push({
        slug,
        title,
        data: {},
      });
    }

    return virtualPages;
  },
  layout: "author",
  body: AuthorContentComponent,
});