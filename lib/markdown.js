import { Marked } from 'marked';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Content is written only by the site owner through the admin panel. Raw HTML
// blocks are escaped anyway so a stray tag can't break the page layout.
const md = new Marked({ gfm: true }).use({
  renderer: {
    html(token) {
      return esc(token.text);
    },
    link(token) {
      const text = this.parser.parseInline(token.tokens);
      const href = token.href || '';
      if (/^\s*javascript:/i.test(href)) return text;
      const external = /^https?:\/\//.test(href);
      return `<a href="${esc(href)}"${token.title ? ` title="${esc(token.title)}"` : ''}${
        external ? ' target="_blank" rel="noopener noreferrer"' : ''
      }>${text}</a>`;
    },
    image(token) {
      return `<img src="${esc(token.href)}" alt="${esc(token.text)}" loading="lazy" decoding="async" />`;
    },
  },
});

export function renderMarkdown(src = '') {
  return md.parse(src || '');
}

// Turns "I build *fast* apps" into parts; italic segments get the serif
// accent style used across the site.
export function splitEmphasis(text = '') {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*')
        ? { em: true, text: part.slice(1, -1) }
        : { em: false, text: part }
    );
}
