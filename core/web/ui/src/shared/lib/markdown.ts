import DOMPurify from 'dompurify';
import { Marked, type Token } from 'marked';

const escapeHTML = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A link cannot hold a link: an image inside one becomes its alt text.
function unimage(tokens: Token[]) {
  for (const t of tokens) {
    if (t.type === 'image') Object.assign(t, { type: 'text', text: escapeHTML(t.text || t.href), escaped: true, tokens: undefined });
    else if ('tokens' in t && t.tokens) unimage(t.tokens);
  }
}

// Raw HTML in a note is shown as the text it is, never rendered: a note is
// written by whoever can write the board, and the page runs on loopback with
// the right to change epics.
const md = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html: ({ text }) => escapeHTML(text),
    // Never an <img>: the page fetches nothing from outside, a picture is a
    // link the reader may follow.
    image: ({ href, text }) => `<a href="${escapeHTML(href)}">${escapeHTML(text || href)}</a>`,
  },
  walkTokens: (t) => {
    if (t.type === 'link' && t.tokens) unimage(t.tokens);
  },
});

// A link in a note opens beside the page instead of replacing it.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A' && node.hasAttribute('href')) {
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

// renderMarkdown turns a note into HTML that is safe to insert. Escaping the
// raw HTML above is the first wall; DOMPurify is the second and also strips
// javascript: links and event attributes that markdown itself can produce.
export function renderMarkdown(text: string): string {
  return DOMPurify.sanitize(md.parse(text, { async: false }) as string);
}
