// Makes a page of the website from each document named below, and the sitemap:
//
//   node evals/site/pages.mjs
//
// The Markdown stays the source, and GitHub goes on showing it. test/pages.test.mjs
// fails when a page no longer says what its document says.
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from './vendor/marked.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
export const site = `https://${read('docs/CNAME').trim()}`;
const repository = 'https://github.com/ashkanRmk/rabbit-hole';

export const documents = [
  {
    name: 'usage', menu: 'Guide', title: 'Install and use Explore and Master',
    description: 'How to install, update or remove the two skills in Claude Code and Codex, what each does while you use it, which files it writes, and what leaves your machine.',
  },
  {
    name: 'examples', menu: 'Examples', title: 'Explore: example conversations',
    description: 'Two conversations, word for word, with the Explore skill and with the same model without it: one where the skill did better, and one where the plain model did. The people are simulated.',
  },
  {
    name: 'evidence', menu: 'Evidence', title: 'Explore: what was measured, and its limits',
    description: 'How the Explore skill did against a short prompt in blind comparisons with simulated people, on Claude Opus and Claude Sonnet, what goes wrong, and where it was tested.',
  },
];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const addressOf = (name) => `/${name}/`;

// The anchor that GitHub makes from a heading, so that a link works in both places.
export const slug = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');

// A document that has a page is linked there. Everything else in the repository is on GitHub.
function follow(href) {
  if (/^(?:https?:|#)/.test(href)) return href;
  const [file, anchor] = href.split('#'), target = path.posix.join('docs', file), hash = anchor ? `#${anchor}` : '';
  if (!fs.existsSync(path.join(root, target))) throw new Error(`${href} leads nowhere`);
  const page = documents.find(({ name }) => target === `docs/${name}.md`);
  return (page ? addressOf(page.name) : `${repository}/blob/main/${target}`) + hash;
}

export function render({ name, title, description }) {
  const headings = [], blocks = new Map();
  let code = 0;
  const marked = new Marked({ renderer: {
    html({ raw }) { throw new Error(`docs/${name}.md: HTML is not taken over: ${raw}`); },
    image({ raw }) { throw new Error(`docs/${name}.md: images are not taken over: ${raw}`); },
    link({ href, tokens }) { return `<a href="${escape(follow(href))}">${this.parser.parseInline(tokens)}</a>`; },
    heading({ depth, text, tokens }) {
      const id = slug(text), inner = this.parser.parseInline(tokens);
      if (headings.some((heading) => heading.id === id)) throw new Error(`docs/${name}.md: two headings are called ${text}`);
      headings.push({ id, depth, inner, text: text.replace(/`/g, '') });
      return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
    },
    // What is meant for a terminal or a settings file gets a button, which copy.js shows.
    code({ text, lang }) {
      if (!['bash', 'json'].includes(lang)) return `<div class="code"><pre tabindex="0"><code>${escape(text)}</code></pre></div>\n`;
      const id = `code-${++code}`, under = headings.at(-1).text, nth = (blocks.get(under) ?? 0) + 1;
      blocks.set(under, nth);
      return `<div class="code can-copy${text.includes('\n') ? '' : ' short'}"><pre tabindex="0"><code id="${id}">${escape(text)}</code></pre>`
        + `<button type="button" class="copy" data-copy="${id}" hidden><span class="word">Copy</span><span class="sr"> the code under “${escape(under)}”${nth > 1 ? `, number ${nth}` : ''}</span></button></div>\n`;
    },
    // A wide table scrolls by itself, also with the keyboard. A head without words is left out.
    // Where nothing stands over the first column, its cells are the heads of their rows.
    table({ header, rows, align }) {
      const cell = (head) => ({ tokens }, i) => {
        const inner = this.parser.parseInline(tokens), side = align[i] ? ` style="text-align:${align[i]}"` : '';
        const scope = !inner ? '' : head ? 'col' : i === 0 && !header[0].text ? 'row' : '';
        return scope ? `<th scope="${scope}"${side}>${inner}</th>` : `<td${side}>${inner}</td>`;
      };
      const head = header.some(({ text }) => text) ? `<thead><tr>${header.map(cell(true)).join('')}</tr></thead>\n` : '';
      const body = rows.map((row) => `<tr>${row.map(cell(false)).join('')}</tr>`).join('\n');
      return `<div class="table" role="group" aria-label="Table under “${escape(headings.at(-1).text)}”" tabindex="0"><table>\n${head}<tbody>\n${body}\n</tbody></table></div>\n`;
    },
  } });

  // The title and the first paragraph stand in the sky, the rest below the grass.
  const tokens = marked.lexer(read(`docs/${name}.md`)).filter(({ type }) => type !== 'space');
  if (tokens[0].type !== 'heading' || tokens[0].depth !== 1 || tokens[1].type !== 'paragraph') throw new Error(`docs/${name}.md has to begin with a title and a paragraph`);
  const opening = marked.parser(tokens.slice(0, 2)).trim(), text = marked.parser(tokens.slice(2)).trim();

  const parts = [];
  for (const heading of headings.slice(1)) {
    if (heading.depth === 2) parts.push({ ...heading, below: [] });
    else if (heading.depth === 3) parts.at(-1).below.push(heading);
  }
  const entry = ({ id, inner }) => `<a href="#${id}">${inner}</a>`;
  const contents = parts.map((part) => `      <li>${entry(part)}${part.below.length ? `\n        <ol>${part.below.map((below) => `<li>${entry(below)}</li>`).join('')}</ol>\n      ` : ''}</li>`).join('\n');
  const menu = documents.map((page) => `    <a href="${addressOf(page.name)}"${page.name === name ? ' aria-current="page"' : ''}>${page.menu}</a>`).join('\n');
  const address = site + addressOf(name);

  return `<!doctype html>
<html lang="en">
<!-- Made from docs/${name}.md by evals/site/pages.mjs. Change that file and run the script. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} – Rabbit Hole</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${address}">
<link rel="alternate" type="text/markdown" href="/${name}.md">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:site_name" content="Rabbit Hole">
<meta property="og:type" content="article">
<meta property="og:url" content="${address}">
<meta property="og:image" content="${site}/site/hero.png">
<meta property="og:image:alt" content="A fluffy white rabbit on the grass, next to a Claude flower and a Codex flower">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#b9dbe0">
<link rel="icon" href="/site/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caprasimo&family=Figtree:ital,wght@0,400;0,600;0,800;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site/style.css">
<link rel="stylesheet" href="/site/docs.css">
</head>
<body class="doc" id="top">

<a class="skip" href="#text">Skip to the text</a>

<header class="top wrap">
  <a class="mark" href="/">Rabbit Hole</a>
  <nav aria-label="Site">
${menu}
    <a href="${repository}">GitHub</a>
  </nav>
</header>

<main>
<div class="sky">
<div class="wrap">
${opening}
</div>
</div>
<div class="turf" aria-hidden="true"></div>

<div class="ground wrap">
  <nav class="toc" aria-label="On this page">
    <ol>
${contents}
    </ol>
  </nav>
<article id="text" tabindex="-1">
${text}
</article>
</div>
</main>

<footer class="wrap">
  <p class="actions">
    <a class="btn" href="/#use">Install Rabbit Hole</a>
    <a class="quiet" href="${repository}/blob/main/docs/${name}.md">This page on GitHub</a>
    <a class="quiet" href="#top">Back to the surface ↑</a>
  </p>
  <p class="small">MIT licence, © 2026 Ashkan Rahmani. An independent project: Claude is a trademark of Anthropic, Codex of OpenAI, and neither is behind it.</p>
</footer>

<p id="copied" class="sr" role="status"></p>
<script src="/site/copy.js"></script>
<script src="/site/docs.js"></script>
</body>
</html>
`;
}

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...documents.map(({ name }) => addressOf(name))].map((address) => `  <url><loc>${site}${address}</loc></url>`).join('\n')}
</urlset>
`;

// Every file that is made, by its place in docs/.
export const files = () => new Map([...documents.map((page) => [`${page.name}/index.html`, render(page)]), ['sitemap.xml', sitemap()]]);

if (import.meta.main) {
  for (const [name, text] of files()) {
    fs.mkdirSync(path.dirname(path.join(root, 'docs', name)), { recursive: true });
    fs.writeFileSync(path.join(root, 'docs', name), text);
    console.log(`docs/${name}`);
  }
}
