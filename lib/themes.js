// Every colour theme on the site. Add one here and it appears in the picker.
// Order: background, raised surface, text, muted text, line, accent, highlight.
const T = (id, name, dark, bg, raised, fg, muted, line, accent, gold) => ({ id, name, dark, bg, raised, fg, muted, line, accent, gold });

export const THEMES = [
  T('daylight', 'Daylight', false, '#ffffff', '#f4f6f5', '#0f1714', '#5b6762', '#dfe5e2', '#08764f', '#c77700'),
  T('github-light', 'GitHub Light', false, '#ffffff', '#f6f8fa', '#1f2328', '#59636e', '#d1d9e0', '#0969da', '#bf8700'),
  T('one-light', 'One Light', false, '#fafafa', '#eeeef0', '#2b2d35', '#6b6d76', '#dcdce0', '#4078f2', '#c18401'),
  T('latte', 'Catppuccin Latte', false, '#eff1f5', '#e3e6ec', '#4c4f69', '#6c6f85', '#ccd0da', '#8839ef', '#df8e1d'),
  T('dawn', 'Rosé Pine Dawn', false, '#faf4ed', '#f2e9e1', '#464261', '#706c88', '#dfdad9', '#286983', '#ea9d34'),
  T('solarized-light', 'Solarized Light', false, '#fdf6e3', '#eee8d5', '#274a54', '#657b83', '#ddd6c1', '#268bd2', '#b58900'),
  T('graphite', 'Graphite', false, '#ffffff', '#f3f3f3', '#111111', '#666666', '#dedede', '#111111', '#8a8a8a'),
  T('midnight', 'Midnight', true, '#0c1110', '#141b19', '#e8efec', '#8b9a94', '#25302c', '#4cc997', '#e5b567'),
  T('github-dark', 'GitHub Dark', true, '#0d1117', '#151b23', '#f0f6fc', '#9198a1', '#2f3742', '#4493f8', '#d29922'),
  T('one-dark', 'One Dark', true, '#282c34', '#21252b', '#d7dae0', '#9da5b4', '#3b4048', '#61afef', '#e5c07b'),
  T('dracula', 'Dracula', true, '#282a36', '#343746', '#f8f8f2', '#a5abce', '#44475a', '#bd93f9', '#f1fa8c'),
  T('tokyo-night', 'Tokyo Night', true, '#1a1b26', '#24283b', '#c8d3f5', '#8f98c4', '#343a55', '#7aa2f7', '#e0af68'),
  T('mocha', 'Catppuccin Mocha', true, '#1e1e2e', '#28283b', '#cdd6f4', '#a6adc8', '#3b3c52', '#cba6f7', '#f9e2af'),
  T('nord', 'Nord', true, '#2e3440', '#3b4252', '#eceff4', '#b3bccb', '#4c566a', '#88c0d0', '#ebcb8b'),
  T('gruvbox', 'Gruvbox', true, '#282828', '#32302f', '#ebdbb2', '#a89984', '#504945', '#b8bb26', '#fabd2f'),
  T('monokai', 'Monokai', true, '#272822', '#33342c', '#f8f8f2', '#a8a594', '#49483e', '#a6e22e', '#e6db74'),
  T('rose-pine', 'Rosé Pine', true, '#191724', '#23203a', '#e0def4', '#908caa', '#3a3650', '#ebbcba', '#f6c177'),
  T('solarized-dark', 'Solarized Dark', true, '#002b36', '#073642', '#d5dedc', '#93a1a1', '#15505e', '#2aa198', '#b58900'),
  T('carbon', 'Carbon', true, '#161616', '#262626', '#f4f4f4', '#a8a8a8', '#393939', '#78a9ff', '#f1c21b'),
  T('contrast', 'High Contrast', true, '#000000', '#0d0d0d', '#ffffff', '#d0d0d0', '#6b6b6b', '#ffd60a', '#40c8ff'),
];

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const lum = (h) => {
  const [r, g, b] = rgb(h).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
// Nudges a colour toward black or white until it reads on both surfaces (AA).
function readable(color, t) {
  const pole = t.dark ? '#ffffff' : '#000000';
  let c = color;
  for (let i = 1; i <= 20 && Math.min(contrast(c, t.bg), contrast(c, t.raised)) < 4.5; i++) c = mix(color, pole, i * 0.05);
  return c;
}

export function resolveTheme(t) {
  const accent = readable(t.accent, t);
  return {
    ...t,
    fg: readable(t.fg, t),
    soft: readable(mix(t.fg, t.bg, 0.2), t),
    muted: readable(t.muted, t),
    accent,
    accentInk: contrast(accent, '#ffffff') >= contrast(accent, '#0a0a0a') ? '#ffffff' : '#0a0a0a',
    selection: mix(t.bg, t.accent, 0.3),
  };
}

export function themeCss() {
  return THEMES.map((raw) => {
    const t = resolveTheme(raw);
    const base = t.id === 'daylight' ? ':root,' : t.id === 'midnight' ? ':root.dark,' : '';
    return `${base}:root[data-theme="${t.id}"]{color-scheme:${t.dark ? 'dark' : 'light'};--bg:${t.bg};--bg-raised:${t.raised};--fg:${t.fg};--fg-soft:${t.soft};--muted:${t.muted};--line:${t.line};--accent:${t.accent};--accent-ink:${t.accentInk};--gold:${t.gold};--selection:${t.selection}}`;
  }).join('\n');
}
