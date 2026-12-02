'use client';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SHOWCASE } from '@/lib/showcase';

// A wall of source code that spells a word, above a row of chips whose traces
// run down into the page. One fragment shader; each frame is a small texture
// with one texel per character. Colours come from the active theme.
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `
precision highp float;
uniform vec2 uRes, uGrid, uMouse, uCell;
uniform float uTime, uMix, uTouch, uTail, uChip, uDpr, uDim;
uniform vec3 uBg, uRaised, uFg, uMuted, uAccent, uGold, uLine;
uniform sampler2D uA, uB, uGlyph;
float hash(vec2 v){ return fract(sin(dot(v, vec2(41.3, 289.1))) * 43758.5453); }
float glyph(float g, vec2 f){
  vec2 at = vec2(mod(g, 16.), floor(g / 16.));
  return texture2D(uGlyph, (at + clamp(f, .03, .97)) / vec2(16., 6.)).r;
}
void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float wall = uRes.y - uTail - uChip;
  vec2 d = px - uMouse;
  float r = 150. * uDpr;
  float near = exp(-dot(d, d) / (r * r)) * uTouch;

  if (px.y > wall) {
    float y = (px.y - wall) / uDpr;
    float chipH = uChip / uDpr, tailH = uTail / uDpr;
    float x = px.x / uDpr;
    float id = floor(x / 144.);
    float lx = mod(x, 144.) - 24.;
    vec3 c = vec3(0.); float a = 0.;
    if (y < chipH) {
      c = uRaised; a = 1.;
      // bus line with packets travelling along it
      float bus = step(abs(y - chipH * .5), .9);
      float pk = step(fract(x / 220. - uTime * .22), .09);
      c = mix(c, mix(uLine, uGold, pk), bus);
      vec2 q = abs(vec2(lx - 48., y - chipH * .5)) - vec2(48., chipH * .5 - 7.);
      float box = step(max(q.x, q.y), 0.);
      vec3 body = mix(uBg, uAccent, .16 + .1 * hash(vec2(id, 2.)));
      float rim = box * step(-1.5, max(q.x, q.y));
      float led = step(length(vec2(lx - 12., y - chipH * .5)), 3.2);
      float on = .35 + .65 * step(.5, fract(uTime * (.35 + .4 * hash(vec2(id, 5.))) + hash(vec2(id, 9.))));
      float bars = step(abs(y - chipH * .5 - 4. * sin(floor((lx - 26.) / 8.) * 2.3 + uTime * 1.2 + id)), 1.6)
                 * step(26., lx) * step(lx, 84.) * step(mod(lx - 26., 8.), 4.6);
      c = mix(c, body, box);
      c = mix(c, uAccent, max(rim, bars * .85));
      c = mix(c, uGold, led * on);
      // pins into the traces
      float pin = step(chipH - 7., y) * step(abs(mod(lx, 12.) - 6.), 1.6) * step(0., lx) * step(lx, 96.);
      c = mix(c, uMuted, pin);
    } else {
      float h = y - chipH;
      float dir = hash(vec2(id, 1.)) > .5 ? 1. : -1.;
      float jogAt = 8. + 10. * hash(vec2(id, 4.));
      float tx = lx - dir * clamp(h - jogAt, 0., 12.);
      float slot = floor(tx / 12.);
      float len = tailH * (.42 + .5 * hash(vec2(slot + id * 8., 7.)));
      float inside = step(0., slot) * step(slot, 7.);
      float cx = abs(mod(tx, 12.) - 6.);
      float wire = inside * step(cx, .8) * step(h, len);
      float pad = inside * smoothstep(3.4, 2.6, length(vec2(mod(tx, 12.) - 6., h - len)));
      float pulse = smoothstep(.16, 0., abs(fract(h / tailH * .8 - uTime * .45 + hash(vec2(slot, id))) - .5));
      c = mix(uLine, uAccent, max(pulse, pad));
      c = mix(c, uGold, pad * step(.7, hash(vec2(slot, id + 3.))));
      a = max(wire, pad);
    }
    gl_FragColor = vec4(c * a, a);
    return;
  }

  vec2 q = px - d * near * .16;
  q.y += sin(px.x * .0035 / uDpr + uTime * .5) * 3. * uDpr;
  vec2 id = floor(q / uCell);
  vec2 f = fract(q / uCell);
  vec2 uv = (id + .5) / uGrid;

  // rows are rewritten as the edge passes, scrambling just behind it
  float edge = uMix * (uGrid.y + 10.) - 5.;
  float row = id.y + (hash(vec2(floor(id.x / 3.), id.y)) - .5) * 5.;
  vec4 t = row < edge ? texture2D(uB, uv) : texture2D(uA, uv);
  float g = floor(t.r * 255. + .5);
  float kind = t.g;
  float word = step(.5, t.b);
  float moving = step(.001, uMix) * step(uMix, .999);
  float hot = exp(-abs(row - edge) * .5) * moving;
  float flip = step(1. - max(hot * .8, near * .35), hash(id + floor(uTime * 12.)));
  if (flip > .5 && (g > .5 || word > .5)) g = 1. + floor(hash(id + floor(uTime * 12.) + 7.) * 93.);

  float ink = glyph(g, f);
  vec3 dim = kind > .6 ? uGold : kind > .2 ? uAccent : uMuted;
  vec3 col = mix(uRaised, dim, ink * (uDim + near * .6 + hot * .6));
  vec2 b = abs(f - .5);
  float tile = step(b.x, .48) * step(b.y, .475);
  vec3 face = mix(uFg, uAccent, clamp(near * 1.3 + hot, 0., 1.));
  col = mix(col, mix(face, uBg, ink * .4), word * tile);
  col = mix(col, uAccent, hot * .14);
  gl_FragColor = vec4(col, 1.);
}`;

const CODE = [
  "import { decide, explain } from './rules';",
  "import { model } from './ai';",
  '',
  ...SHOWCASE.flatMap((s) => [
    `export const ${s.slug.replace(/-(\w)/g, (_, c) => c.toUpperCase())} = pipeline({`,
    `  input: '${s.input}',`,
    ...s.stages.map(([a]) => `  ${a.toLowerCase().replace(/ (\w)/g, (_, c) => c.toUpperCase())}: async (data) => next(data),`),
    `  result: '${s.result}',`,
    '});',
    '',
  ]),
  '// decisions stay in code you can test',
  'export async function handle(request) {',
  '  const verdict = decide(await request.json());',
  "  if (!verdict.ok) return fail(verdict.reason);",
  '  return respond(await model.polish(explain(verdict)));',
  '}',
  '',
];
const KEY = /^(import|export|const|async|await|function|return|if|from)$/;

// Per-character tone for a line: 0 plain, 1 keyword, 2 string or comment.
function tones(line) {
  const out = new Uint8Array(line.length);
  for (const m of line.matchAll(/\/\/.*|'[^']*'|[A-Za-z]+/g)) {
    const v = /^['/]/.test(m[0]) ? 2 : KEY.test(m[0]) ? 1 : 0;
    out.fill(v, m.index, m.index + m[0].length);
  }
  return out;
}
const LINES = CODE.map((l) => [l, tones(l)]);
const COLUMN = Math.max(...CODE.map((l) => l.length)) + 4;

function paint(cols, rows, word, cw, ch, top, family) {
  const c = document.createElement('canvas');
  c.width = cols;
  c.height = rows;
  const g = c.getContext('2d', { willReadFrequently: true });
  const W = cols * cw, H = (rows - top) * ch;
  g.scale(1 / cw, 1 / ch);
  g.font = `800 100px ${family}`;
  const m = g.measureText(word);
  const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const size = 100 * Math.min((W * 0.88) / m.width, (H * 0.84) / tall);
  g.font = `800 ${size}px ${family}`;
  g.textAlign = 'center';
  const b = g.measureText(word);
  g.fillText(word, W / 2, top * ch + H / 2 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2);
  const mask = g.getImageData(0, 0, cols, rows).data;
  const out = g.createImageData(cols, rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const k = (y * cols + x) * 4;
    const col = Math.floor(x / COLUMN);
    const [line, tone] = LINES[(y + col * 13) % LINES.length];
    const i = x - col * COLUMN - 1;
    const on = mask[k + 3] > 110;
    // a one-character moat keeps the letter edges clean
    const edge = !on && [-4, 4, -cols * 4, cols * 4].some((o) => mask[k + 3 + o] > 110);
    let code = i >= 0 && i < line.length ? line.charCodeAt(i) - 32 : 0;
    if (edge) code = 0;
    if (on && !code) code = 1 + ((Math.imul(x * 374761 + y * 668265, 1274126177) >>> 16) % 93);
    out.data[k] = code;
    out.data[k + 1] = (i >= 0 && i < line.length ? tone[i] : 0) * 110;
    out.data[k + 2] = on ? 255 : 0;
    out.data[k + 3] = 255;
  }
  return out;
}

function atlas(family) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 288;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 512, 288);
  g.fillStyle = '#fff';
  g.font = `500 40px ${family}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let i = 1; i < 95; i++) g.fillText(String.fromCharCode(32 + i), (i % 16) * 32 + 16, Math.floor(i / 16) * 48 + 25);
  return c;
}

export default function CodeWall({ words }) {
  const ref = useRef(null);
  const nextRef = useRef(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const list = words.join('\n');

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('CodeWall shader:', gl.getShaderInfoLog(fs));
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const cache = {};
    const U = (n) => (cache[n] ??= gl.getUniformLocation(prog, n));
    const texture = (unit, filter) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    const tex = [texture(0, gl.NEAREST), texture(1, gl.NEAREST), texture(2, gl.LINEAR)];
    gl.uniform1i(U('uA'), 0);
    gl.uniform1i(U('uB'), 1);
    gl.uniform1i(U('uGlyph'), 2);

    const css = getComputedStyle(canvas);
    const sans = css.getPropertyValue('--font-geist-sans').trim() || 'sans-serif';
    const mono = css.getPropertyValue('--font-geist-mono').trim() || 'monospace';
    const texts = list.split('\n');
    const CHIP = 40;
    let images = [], cols = 1, rows = 1, cw = 8, ch = 12, tail = 60, dpr = 1;
    let from = -1, to = 0, mix = 0, hold = 0, time = 0, last = 0, raf = 0, visible = true, dead = false, started = false;
    let mx = -9999, my = -9999, tx = -9999, ty = -9999, touch = 0, want = 0;

    const put = (unit, img) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    };
    const upload = () => { put(0, images[from]); put(1, images[to]); };
    const colours = () => {
      const s = getComputedStyle(document.documentElement);
      for (const [n, v] of [['uBg', '--bg'], ['uRaised', '--bg-raised'], ['uFg', '--fg'], ['uMuted', '--muted'], ['uAccent', '--accent'], ['uGold', '--gold'], ['uLine', '--line']]) {
        const h = s.getPropertyValue(v).trim();
        gl.uniform3f(U(n), ...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
      }
    };
    const draw = () => {
      gl.uniform2f(U('uMouse'), mx * dpr, my * dpr);
      gl.uniform1f(U('uTime'), time);
      gl.uniform1f(U('uMix'), mix);
      gl.uniform1f(U('uTouch'), touch);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || !started) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      tail = w < 700 ? 44 : 68;
      cw = w < 700 ? 4 : w < 1100 ? 5.5 : 6.5;
      ch = cw * 1.5;
      cols = Math.ceil(w / cw);
      rows = Math.ceil((h - tail - CHIP) / ch);
      images = texts.map((t) => paint(cols, rows, t, cw, ch, Math.ceil(68 / ch), sans));
      gl.uniform2f(U('uRes'), canvas.width, canvas.height);
      gl.uniform2f(U('uGrid'), cols, rows);
      gl.uniform2f(U('uCell'), cw * dpr, ch * dpr);
      gl.uniform1f(U('uTail'), tail * dpr);
      gl.uniform1f(U('uChip'), CHIP * dpr);
      gl.uniform1f(U('uDpr'), dpr);
      gl.uniform1f(U('uDim'), w < 700 ? 0.4 : 0.36);
      upload();
      draw();
    };
    const next = () => {
      from = to;
      to = (to + 1) % texts.length;
      mix = reduce ? 1 : 0;
      hold = 0;
      upload();
      draw();
    };
    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const p = pausedRef.current;
      if (!p) time += dt;
      if (mix < 1) mix = Math.min(1, mix + dt / 1.8);
      else if (!p && (hold += dt) > 6) next();
      const k = 1 - Math.exp(-dt * 9);
      mx += (tx - mx) * k;
      my += (ty - my) * k;
      touch += (want - touch) * (1 - Math.exp(-dt * 5));
      draw();
      run();
    };
    const run = () => {
      if (!raf && visible && !reduce && !dead && started && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const move = (e) => {
      const b = canvas.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (want === 0 && touch < 0.02) { mx = tx; my = ty; }
      want = 1;
    };
    const leave = () => { want = 0; };
    const theme = () => { colours(); if (started) draw(); };
    canvas.addEventListener('pointermove', move, { passive: true });
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    document.addEventListener('visibilitychange', run);
    window.addEventListener('themechange', theme);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    nextRef.current = next;

    Promise.all([document.fonts.load(`800 40px ${sans}`), document.fonts.load(`500 40px ${mono}`)]).catch(() => {}).then(() => {
      if (dead) return;
      started = true;
      mix = reduce ? 1 : 0;
      gl.activeTexture(gl.TEXTURE2);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas(mono));
      colours();
      resize();
      setReady(true);
      run();
    });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', run);
      window.removeEventListener('themechange', theme);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
      tex.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
      nextRef.current = null;
    };
  }, [list, reduce]);

  const btn = 'h-9 rounded-lg border border-line bg-bg px-3.5 text-sm text-soft transition-colors hover:border-fg hover:text-fg';
  return (
    <div className="relative h-full w-full">
      <canvas ref={ref} aria-hidden className="block h-full w-full" />
      {ready && (
        <div className="absolute bottom-2 right-5 flex gap-2 md:right-10">
          <button type="button" className={btn} onClick={() => nextRef.current?.()}>Recompile</button>
          {!reduce && <button type="button" className={btn} onClick={() => setPaused((v) => !v)}>{paused ? 'Play' : 'Pause'}</button>}
        </div>
      )}
    </div>
  );
}
