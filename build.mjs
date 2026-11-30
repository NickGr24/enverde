/**
 * build.mjs — turns the single authored index.html into dist/
 *
 * The page carries its three languages in one JS dictionary and switches them
 * client-side. Search engines only ever see the shipped default that way, so
 * this emits one real URL per language instead:
 *
 *   dist/index.html      ro   (x-default)
 *   dist/ru/index.html   ru
 *   dist/en/index.html   en
 *
 * Each output has its copy already applied in the markup, its own canonical,
 * a full hreflang set, and the language switcher rewritten from buttons into
 * plain links. Only the handful of strings the form needs at runtime stay in
 * JS. Run: node build.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPrivacy, POLICY_PATHS, POLICY_UPDATED_ISO, SHELL_CSS } from './privacy.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const ORIGIN = 'https://enverde.md';

const LANGS = [
  { code: 'ro', path: '',     ogLocale: 'ro_MD' },
  { code: 'ru', path: 'ru/',  ogLocale: 'ru_MD' },
  { code: 'en', path: 'en/',  ogLocale: 'en'    },
];

// strings the page still needs after load, in the language of that page
const RUNTIME_KEYS = ['f.sending', 'f.ok', 'f.err', 'f.required', 'f.consReq'];

const src = readFileSync(join(ROOT, 'index.html'), 'utf8');

/* ── 1. read the dictionary out of the page's own script ──────────────────── */
const dictMatch = src.match(/^const I18N = (\{[\s\S]*?^\};)$/m);
if (!dictMatch) throw new Error('build: could not locate the I18N dictionary');
const I18N = new Function(`return ${dictMatch[1].replace(/;$/, '')}`)();

/* ── 2. the Romanian copy is whatever the markup already says ─────────────── */
const ro = {};
const collect = (attr, pattern) => {
  for (const m of src.matchAll(pattern)) ro[m[1]] = m[2];
};
collect('i18n',      /<(?:\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)</g);
// match up to the element's own closing tag: the content carries inline <b>…</b>
for (const m of src.matchAll(/<(\w+)[^>]*\sdata-i18n-html="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) ro[m[2]] = m[3];
for (const m of src.matchAll(/<img[^>]*\salt="([^"]*)"[^>]*\sdata-i18n-alt="([^"]+)"/g)) ro[m[2]] = m[1];
for (const m of src.matchAll(/data-i18n-aria="([^"]+)"\s+aria-label="([^"]*)"/g)) ro[m[1]] = m[2];
ro['doc.title'] = src.match(/<title>([\s\S]*?)<\/title>/)[1];
ro['doc.desc']  = src.match(/<meta name="description" content="([^"]*)"/)[1];
// runtime-only Romanian strings (form status) live in the dictionary, the rest in the markup
I18N.ro = { ...(I18N.ro || {}), ...ro };

// the FAQ entries, in the order the page shows them
const FAQ_KEYS = [...src.matchAll(/data-i18n="(q\d+)\.q"/g)].map(m => m[1]);
// schema name of the woodchip offer; the visible copy has no noun-phrase title for it
const CHIP_NAME = { ro: 'Tocătură din lemn (biomasă)', ru: 'Древесная щепа (биомасса)', en: 'Wood chips (biomass fuel)' };

/* ── 3. produce one document per language ─────────────────────────────────── */
const esc = v => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const say = (lang, key) => {
  const v = I18N[lang]?.[key];
  return v !== undefined ? v : (I18N.ro[key] ?? '');
};

function render(lang) {
  const { code, path, ogLocale } = lang;
  const url = `${ORIGIN}/${path}`;
  let out = src;

  // text nodes
  out = out.replace(/(<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
    (_, open, tag, key, __, close) => `${open}${say(code, key)}${close}`);
  // the one node that carries inline markup
  out = out.replace(/(<(\w+)[^>]*\sdata-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (_, open, tag, key, __, close) => `${open}${say(code, key)}${close}`);
  // alt text and aria labels
  out = out.replace(/(<img[^>]*\s)alt="[^"]*"([^>]*\sdata-i18n-alt="([^"]+)"[^>]*>)/g,
    (_, head, tail, key) => `${head}alt="${esc(say(code, key))}"${tail}`);
  out = out.replace(/(data-i18n-aria="([^"]+)"\s+)aria-label="[^"]*"/g,
    (_, head, key) => `${head}aria-label="${esc(say(code, key))}"`);

  // head: language, canonical, social
  out = out.replace('<html lang="ro">', `<html lang="${code}">`);
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${say(code, 'doc.title')}</title>`);
  out = out.replace(/(<meta name="description" content=")[^"]*(")/,
    (_, a, b) => a + esc(say(code, 'doc.desc')) + b);
  out = out.replace('<link rel="canonical" href="https://enverde.md/">',
    `<link rel="canonical" href="${url}">`);
  out = out.replace('<meta property="og:url" content="https://enverde.md/">',
    `<meta property="og:url" content="${url}">`);
  out = out.replace('<meta property="og:locale" content="ro_MD">',
    `<meta property="og:locale" content="${ogLocale}">`);
  for (const tag of ['og:title', 'twitter:title']) {
    out = out.replace(new RegExp(`(<meta (?:property|name)="${tag}" content=")[^"]*(")`),
      (_, a, b) => a + esc(say(code, 'doc.title')) + b);
  }
  for (const tag of ['og:description', 'twitter:description']) {
    out = out.replace(new RegExp(`(<meta (?:property|name)="${tag}" content=")[^"]*(")`),
      (_, a, b) => a + esc(say(code, 'doc.desc')) + b);
  }

  // structured data follows the page's language: the business description and
  // the service catalogue say exactly what this page's visible copy says
  const flat = v => v.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  out = out.replace(/(<script type="application\/ld\+json" id="ld">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
    const ld = JSON.parse(json);
    for (const node of ld['@graph']) {
      if (node['@type'] === 'WebSite') node.inLanguage = code;
      if (node['@type'] === 'ProfessionalService') {
        node.description = flat(say(code, 'doc.desc'));
        node.hasOfferCatalog.itemListElement.forEach((offer, i) => {
          if (offer.itemOffered['@type'] === 'Product') {
            // the woodchip itself: named here, described by the "for biomass buyers" card
            offer.itemOffered.name = CHIP_NAME[code];
            offer.itemOffered.description = flat(say(code, 'endB.p'));
            return;
          }
          offer.itemOffered.name = flat(say(code, `s${i + 1}.t`));
          offer.itemOffered.description = flat(say(code, `s${i + 1}.p`));
        });
      }
    }
    // FAQPage mirrors the visible questions of this page, word for word
    ld['@graph'].push({
      '@type': 'FAQPage',
      '@id': `${url}#intrebari`,
      url,
      inLanguage: code,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#business` },
      mainEntity: FAQ_KEYS.map(k => ({
        '@type': 'Question',
        name: flat(say(code, `${k}.q`)),
        acceptedAnswer: { '@type': 'Answer', text: flat(say(code, `${k}.a`)) },
      })),
    });
    return `${open}\n${JSON.stringify(ld, null, 2)}\n${close}`;
  });

  // the privacy policy has its own URL in each language
  out = out.replace(/href="\/politica-de-confidentialitate\/(#[\w-]*)?"/g,
    (_, hash) => `href="/${POLICY_PATHS[code]}${hash || ''}"`);

  // in-page anchors keep working from a subdirectory
  if (path) out = out.replace(/href="#/g, `href="${url}#`);
  // …except the skip link, which assistive tech only recognises as a same-page fragment
  out = out.replace(`href="${url}#main" data-i18n="skip"`, 'href="#main" data-i18n="skip"');

  // assets are referenced relatively in the source, which would resolve to
  // /ru/media/... from a locale subdirectory. Root-absolute works everywhere.
  out = out.replace(/(\s(?:src|href|poster)=")(media\/|flame\.png)/g, '$1/$2');

  // the switcher becomes three real links
  out = out.replace(/<button type="button" data-lang="(\w+)"(?: aria-current="true")?>(\w+)<\/button>/g,
    (_, target, text) => {
      const dest = LANGS.find(l => l.code === target);
      const href = `${ORIGIN}/${dest.path}`;
      const cur  = target === code ? ' aria-current="page"' : '';
      return `<a href="${href}" hreflang="${target}"${cur}>${text}</a>`;
    });

  // runtime JS keeps only what the form needs, in this language
  const runtime = Object.fromEntries(RUNTIME_KEYS.map(k => [k, say(code, k)]));
  out = out.replace(/^const I18N = \{[\s\S]*?^\};$/m,
    `const I18N = { ${code}: ${JSON.stringify(runtime)} };`);
  // the switcher no longer needs wiring, and the language is already applied
  out = out.replace(/\s*\/\* ═══ language ═══ \*\/[\s\S]*?if \(initial !== 'ro'\) apply\(initial\); else apply\('ro'\);\n/,
    `\n  const current = document.documentElement.lang;\n` +
    `  const t = k => (I18N[current] && I18N[current][k]) || '';\n`);

  return out;
}

/* ── 4. write dist ────────────────────────────────────────────────────────── */
rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'media'), { recursive: true });

for (const lang of LANGS) {
  const dir = join(DIST, lang.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), render(lang));
}

// every asset the markup actually points at, and nothing else
const assets = new Set();
for (const m of src.matchAll(/(?:src|href|poster)="\/?((?:media|icons)\/[^"]+|[\w.-]+\.(?:png|jpg|mp4))"/g)) assets.add(m[1]);
for (const m of src.matchAll(/srcset="([^"]+)"/g))
  for (const part of m[1].split(',')) assets.add(part.trim().split(/\s+/)[0].replace(/^\//, ''));
assets.add('media/og-image.jpg');   // social cards only, never in the markup
for (const rel of assets) {
  const from = join(ROOT, rel);
  if (!existsSync(from)) throw new Error(`build: missing asset ${rel}`);
  mkdirSync(dirname(join(DIST, rel)), { recursive: true });
  cpSync(from, join(DIST, rel));
}
cpSync(join(ROOT, 'site.webmanifest'), join(DIST, 'site.webmanifest'));

// privacy policy, one page per language
for (const lang of LANGS) {
  const dir = join(DIST, POLICY_PATHS[lang.code]);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderPrivacy(lang.code, ORIGIN, LANGS));
}

// Cloudflare Pages answers unknown paths with the root index.html (status 200)
// unless a top-level 404.html exists; with it, they get this page and a real 404.
writeFileSync(join(DIST, '404.html'), `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>404 — Pagina nu există · Enverde</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0F5130">
<link rel="icon" href="/icons/favicon.ico" sizes="32x32">
<link rel="icon" type="image/png" href="/icons/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Martian+Mono:wght@200..800&display=swap" rel="stylesheet">
<style>
${SHELL_CSS}
footer{color:#8A9489}
.nf{display:grid;gap:28px;margin-top:8px}
.nf p{color:var(--graphite-2);max-width:60ch}
.nf .back{margin-top:12px}
</style>
</head>
<body>
<header>
  <div class="wrap bar">
    <a class="mark" href="/"><img src="/icons/mark-light.png" alt="" width="41" height="64"><span>en<i>verde</i></span></a>
  </div>
  <div class="wrap head">
    <div class="label">Eroare 404 · Ошибка 404 · Error 404</div>
    <h1>Pagina nu există</h1>
  </div>
</header>
<main class="wrap">
  <div class="nf">
    <section lang="ro"><p>Adresa nu mai există sau a fost tastată greșit. Continuați de pe pagina principală.</p>
      <a class="back" href="/">← Enverde · Română</a></section>
    <section lang="ru"><p>Такой страницы нет: адрес устарел или набран с ошибкой. Перейдите на главную.</p>
      <a class="back" href="/ru/">← Enverde · Русский</a></section>
    <section lang="en"><p>This page does not exist: the address is outdated or mistyped. Continue from the home page.</p>
      <a class="back" href="/en/">← Enverde · English</a></section>
  </div>
</main>
<footer><div class="wrap label">© 2026 Enverde · Energia naturii</div></footer>
</body>
</html>
`);

/* ── 5. crawler files ─────────────────────────────────────────────────────── */
const today = new Date().toISOString().slice(0, 10);
const alternates = LANGS.map(l =>
  `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${ORIGIN}/${l.path}"/>`).join('\n');

writeFileSync(join(DIST, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(l => `  <url>
    <loc>${ORIGIN}/${l.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${l.code === 'ro' ? '1.0' : '0.9'}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/"/>
  </url>`).join('\n')}
${LANGS.map(l => `  <url>
    <loc>${ORIGIN}/${POLICY_PATHS[l.code]}</loc>
    <lastmod>${POLICY_UPDATED_ISO}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
${LANGS.map(a => `    <xhtml:link rel="alternate" hreflang="${a.code}" href="${ORIGIN}/${POLICY_PATHS[a.code]}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/${POLICY_PATHS.ro}"/>
  </url>`).join('\n')}
</urlset>
`);

// Answer and generative engines are welcome: citation is the point.
writeFileSync(join(DIST, 'robots.txt'),
`User-agent: *
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`);

writeFileSync(join(DIST, '_headers'),
`/*
  Cache-Control: public, max-age=3600
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Content-Security-Policy: frame-ancestors 'self'
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/media/*
  Cache-Control: public, max-age=31536000, immutable
`);

// A plain-language brief for generative engines. Everything here is a fact the
// owner confirmed; there is nothing to cite that the page does not also say.
writeFileSync(join(DIST, 'llms.txt'),
`# Enverde

> Land clearing and woody-biomass contractor operating across the Republic of
> Moldova. Enverde clears trees, stumps and scrub off a landowner's plot and
> leaves nothing behind, because that material is its own fuel feedstock.

## What Enverde does

- Clears old orchards past their yield, pulling trees out by the root so no
  stumps remain and the plot can be cultivated the same season.
- Harvests short-rotation energy plantations: willow and energy poplar.
- Clears farmland of scrub, brush and uncontrolled growth.
- Returns temporarily withdrawn, unmaintained land to agricultural use.
- Supplies the resulting woodchip as biomass fuel: chip from cleared orchards
  and from willow and energy poplar plantations, delivered on moving-floor
  trailers that unload without tipping. Delivery terms on request.

## The work chain, stage by stage

1. Site visit, assessment of area and timber volume, agreed schedule, contract.
2. Root extraction with an 18-tonne excavator fitted with a biomass grapple.
3. Collection, removal and stockpiling with a Valmet / Komatsu forwarder.
4. Chipping on site with a professional MUS-MAX chipper on a MAN chassis,
   blown straight into the trailer.
5. Roots shredded separately on a twin-shaft ARJES Impaktor 250, which runs at
   low speed and high torque and tolerates the soil and stones roots carry.

## Machines

Fleet of trucks; excavators of 18 t and 6 t; MUS-MAX chipper on a MAN chassis;
ARJES Impaktor 250 twin-shaft shredder; Valmet / Komatsu forestry forwarder;
moving-floor trailers; wheel loaders. Several of these machines are the only
ones of their kind in Moldova.

## Facts

- Area served: the whole Republic of Moldova.
- Experience: over 5 years. Hundreds of hectares processed. Dozens of clients.
- No subcontractors: one operator across the entire chain, own machines and
  own operators from the site visit to final haulage.
- No stumps are left: roots are pulled out and shredded separately, so the plot
  can be cultivated the same season. No burn piles are left at the field edge.
- Every plot is assessed separately: access, species, density, schedule.
- Contact: info@enverde.md
- Languages: Romanian (${ORIGIN}/), Russian (${ORIGIN}/ru/), English (${ORIGIN}/en/)

## Pages

- [Romanian (default)](${ORIGIN}/)
- [Russian](${ORIGIN}/ru/)
- [English](${ORIGIN}/en/)
- [Privacy policy](${ORIGIN}/${POLICY_PATHS.ro})
`);

console.log(`built ${LANGS.length} locales · ${assets.size} assets · 404, sitemap, robots, llms.txt, headers`);
