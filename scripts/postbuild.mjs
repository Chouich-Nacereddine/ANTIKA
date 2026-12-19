/**
 * Runs after `npm run build`. Adds to the built site:
 *  - index.html: sends visitors to their language
 *  - 404.html: the "page not found" page used by most hosts
 *  - robots.txt and sitemap.xml (the sitemap needs `siteUrl` in site.config.ts)
 */
import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.argv[2] ?? 'dist/saffra-angular/browser';
const LANGS = ['fr', 'en', 'ar'];

await cp(join(root, '404/index.html'), join(root, '404.html'));
await rm(join(root, '404'), { recursive: true });
await rm(join(root, 'index.csr.html'), { force: true });

const pages = (await readdir(root, { recursive: true })).filter(
  (f) => LANGS.includes(f.split(/[\\/]/)[0]) && f.endsWith('index.html'),
);
const attribute = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const entries = [];
for (const file of pages) {
  const links = (await readFile(join(root, file), 'utf8')).match(/<link [^>]*>/g) ?? [];
  const canonical = links.find((l) => attribute(l, 'rel') === 'canonical');
  if (!canonical) continue; // private or not ready to be listed
  entries.push({
    url: attribute(canonical, 'href'),
    alternates: links.filter((l) => attribute(l, 'hreflang')),
  });
}
entries.sort((a, b) => a.url.localeCompare(b.url));

const site = entries.length ? new URL(entries[0].url).origin : '';
await writeFile(
  join(root, 'robots.txt'),
  `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`,
);
if (site) {
  const urls = entries.map(
    ({ url, alternates }) =>
      `  <url>\n    <loc>${url}</loc>\n${alternates
        .map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${attribute(l, 'hreflang')}" href="${attribute(l, 'href')}"/>\n`,
        )
        .join('')}  </url>`,
  );
  await writeFile(
    join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
  );
}

await writeFile(
  join(root, 'index.html'),
  `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>ANTIKA</title>
${site ? `    <link rel="canonical" href="${site}/fr" />\n` : '    <meta name="robots" content="noindex" />\n'}    <script>
      var lang = 'fr';
      try { lang = localStorage.getItem('saffra_lang') || lang; } catch (e) {}
      if (${JSON.stringify(LANGS)}.indexOf(lang) < 0) lang = 'fr';
      location.replace('/' + lang + location.search + location.hash);
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=/fr" /></noscript>
  </head>
  <body><a href="/fr">Français</a> <a href="/en">English</a> <a href="/ar">العربية</a></body>
</html>
`,
);

console.log(
  site
    ? `SEO: ${pages.length} pages, ${entries.length} in ${site}/sitemap.xml`
    : `SEO: ${pages.length} pages. siteUrl is empty in site.config.ts: the site asks Google not to list it.`,
);
