import type { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "@quartz-community/types"

function isTemplate(f: any): boolean {
  return typeof f.slug === "string" && f.slug.startsWith("templates/")
}

function firstLetter(title: string): string {
  const c = title.trim().charAt(0).toUpperCase()
  return /[A-Z0-9]/.test(c) ? c : "#"
}

function lastName(name: string): string {
  const parts = name.trim().split(/\s+/)
  return parts[parts.length - 1] ?? name
}

// Built via String.fromCharCode rather than a literal character-class
// escape in source, to avoid any risk of raw combining characters
// ending up embedded in this file — this constructs the character
// class covering U+0300-U+036F (the Unicode "Combining Diacritical
// Marks" block) at module load time instead. Must stay byte-for-byte
// identical to the version in pageType.ts and entrylist.tsx, since
// all three need to agree on what slug a given author name produces.
const DIACRITIC_MARKS_RE = new RegExp(
  "[" + String.fromCharCode(0x0300) + "-" + String.fromCharCode(0x036f) + "]",
  "g",
)

function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(DIACRITIC_MARKS_RE, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export default (() => {
  const AuthorContent: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    const slug = fileData.slug ?? ""

    // /authors/index — index of every author with at least one note
    if (slug === "authors/index") {
      const nameSet = new Set<string>()
      allFiles.forEach((f) => {
        if (isTemplate(f)) return
        const authors = f.frontmatter?.authors as string[] | undefined
        if (Array.isArray(authors)) authors.forEach((a) => a && nameSet.add(String(a)))
      })
      const names = Array.from(nameSet).sort((a, b) => lastName(a).localeCompare(lastName(b)))

      return (
        <div class="markdown-preview-view markdown-rendered">
          <div class="wrap">
            <div class="page-header-mini">
              <div class="masthead-group-mini">
                <p class="eyebrow"><span class="eyebrow-text">an interdisciplinary research archive</span></p>
                <a href="../" class="masthead-mini" style="font-family:'MyHand','Fraunces',serif; font-weight:normal;">Annotated</a>
                <img src="../static/underline-thick-gold.png" class="pencil-rule-mini" alt="" />
              </div>
            </div>

            <div style="text-align:center; margin: 0 0 1.4rem;">
              <h1
                class="note-title"
                data-edge-multi="3"
                style="display:inline-block; position:relative; font-size:32px; font-family:'MyHand','Fraunces',serif; font-weight:normal; margin:0; padding-bottom:0.2em;"
              >
                Authors
                <span class="title-underline"></span>
              </h1>
            </div>

            <p style="text-align:center; color:var(--ink-soft); max-width:500px; margin:0 auto 2.4rem;">
              {names.length} {names.length === 1 ? "author" : "authors"} across the archive
            </p>
            <div class="tag-browse" style="max-width:640px; margin:0 auto;">
              <div class="tag-browse-list" style="justify-content:center;">
                {names.map((n, i) => (
                  <a key={i} href={`./${slugifyName(n)}`} class="tag-pill">{n}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    }

    // /authors/<slug>
    const authorSlug = slug.slice("authors/".length)

    // Author links use a slugified name in the URL, but matching and
    // display need the real name as written in frontmatter (correct
    // capitalization and diacritics) — recover it by slugifying every
    // known author name and finding the one that matches this slug.
    const allNames = new Set<string>()
    allFiles.forEach((f) => {
      if (isTemplate(f)) return
      const authors = f.frontmatter?.authors as string[] | undefined
      if (Array.isArray(authors)) authors.forEach((a) => a && allNames.add(String(a)))
    })
    const authorName = Array.from(allNames).find((n) => slugifyName(n) === authorSlug) ?? authorSlug

    const matches = allFiles.filter((f) => {
      if (isTemplate(f)) return false
      const authors = f.frontmatter?.authors as string[] | undefined
      return Array.isArray(authors) && authors.includes(authorName)
    })

    const sorted = [...matches].sort((a, b) =>
      String(a.frontmatter?.title ?? "").localeCompare(String(b.frontmatter?.title ?? "")),
    )
    const groups: { letter: string; entries: typeof sorted }[] = []
    sorted.forEach((e) => {
      const letter = firstLetter(String(e.frontmatter?.title ?? ""))
      const last = groups[groups.length - 1]
      if (last && last.letter === letter) last.entries.push(e)
      else groups.push({ letter, entries: [e] })
    })

    return (
      <div class="markdown-preview-view markdown-rendered">
        <div class="wrap">
          <div class="page-header-mini">
            <div class="masthead-group-mini">
              <p class="eyebrow"><span class="eyebrow-text">an interdisciplinary research archive</span></p>
              <a href="../" class="masthead-mini" style="font-family:'MyHand','Fraunces',serif; font-weight:normal;">Annotated</a>
              <img src="../static/underline-thick-gold.png" class="pencil-rule-mini" alt="" />
            </div>
          </div>

          <div style="text-align:center; margin: 0 0 1.4rem;">
            <h1
              class="note-title"
              data-edge-multi="3"
              style="display:inline-block; position:relative; font-size:32px; font-family:'MyHand','Fraunces',serif; font-weight:normal; margin:0; padding-bottom:0.2em;"
            >
              {authorName}
              <span class="title-underline"></span>
            </h1>
          </div>

          <p style="text-align:center; color:var(--ink-soft); max-width:500px; margin:0 auto 2.4rem;">
            {matches.length} {matches.length === 1 ? "note" : "notes"}
          </p>

          {groups.length > 1 && (
            <nav class="toc" style="max-width:300px; margin:0 0 2.4rem;">
              <div class="toc-header"><h3>Jump to</h3></div>
              <ul class="toc-content" style="display:flex;flex-wrap:wrap;gap:0.6rem;list-style:none;padding:0;margin:0.6rem 0 0;">
                {groups.map((g, i) => (
                  <li key={i}><a href={`#letter-${g.letter}`}>{g.letter}</a></li>
                ))}
              </ul>
            </nav>
          )}

          {groups.map((g, gi) => (
            <div key={gi}>
              {groups.length > 1 && (
                <h2 id={`letter-${g.letter}`} style="font-family:'MyHand','Fraunces',serif; font-weight:normal; font-size:24px; color:var(--rubric); margin:2rem 0 0.6rem;">{g.letter}</h2>
              )}
              <div class="entry-list-block">
                {g.entries.map((e, i) => (
                  <div class="entry" key={i}>
                    <span class="num">{String(e.frontmatter?.coordinate ?? "")}</span>
                    <div>
                      <p class="title"><a href={`../${e.slug}`} style="color:inherit;text-decoration:none;">{String(e.frontmatter?.title ?? "")}</a></p>
                      <p class="dek">{String(e.frontmatter?.description ?? "")}</p>
                      <span class="mode">{String(e.frontmatter?.mode ?? "")}</span>
                    </div>
                    <span class="kind">{String(e.frontmatter?.kind ?? "")}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return AuthorContent
}) satisfies QuartzComponentConstructor