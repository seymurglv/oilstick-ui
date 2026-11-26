/*! Oilstick UI — native controls drawn in oil stick. MIT licence. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const C = { black: '#16130f', soot: '#2e2720', yellow: '#f4b70a', orange: '#ec7a1c', red: '#d92b1c',
              blue: '#1e5bd0', cyan: '#27b4c4', salmon: '#f0957a', sky: '#74b9e8', white: '#f7f2e7' };

  // Stroke alphabet on a 4x6 grid. First item = advance width; 'c' marks a curved stroke.
  const O = ['c', [2, 0], [.5, .9], [0, 3], [.5, 5.1], [2, 6], [3.5, 5.1], [4, 3], [3.5, .9], [2, 0], [1.2, .4]];
  const P = [[0, 6], [0, 0], [2.9, 0], [4, 1.6], [2.9, 3.3], [0, 3.3]];
  const G = {
    A: [4, [[0, 6], [2, 0], [4, 6]], [[.9, 3.9], [3.1, 3.9]]],
    B: [4, [[0, 6], [0, 0], [2.8, 0], [3.8, 1.4], [2.8, 2.9], [0, 2.9]], [[2.8, 2.9], [4, 4.4], [3, 6], [0, 6]]],
    C: [4, ['c', [4, 1.1], [2.6, 0], [.9, .6], [0, 3], [.9, 5.4], [2.6, 6], [4, 4.9]]],
    D: [4, [[0, 0], [0, 6]], ['c', [0, 0], [2.6, .2], [4, 3], [2.6, 5.8], [0, 6]]],
    E: [3.6, [[3.6, 0], [0, 0], [0, 6], [3.6, 6]], [[0, 3], [2.8, 3]]],
    F: [3.6, [[3.6, 0], [0, 0], [0, 6]], [[0, 3], [2.8, 3]]],
    G: [4, ['c', [4, 1.1], [2.6, 0], [.9, .6], [0, 3], [.9, 5.4], [2.6, 6], [4, 5]], [[4, 5.2], [4, 3.3], [2.3, 3.3]]],
    H: [4, [[0, 0], [0, 6]], [[4, 0], [4, 6]], [[0, 3], [4, 3]]],
    I: [2, [[1, 0], [1, 6]], [[0, 0], [2, 0]], [[0, 6], [2, 6]]],
    J: [3.6, ['c', [3.6, 0], [3.6, 4.6], [2.6, 6], [1, 6], [0, 4.6]]],
    K: [4, [[0, 0], [0, 6]], [[3.8, 0], [0, 3.5], [4, 6]]],
    L: [3.4, [[0, 0], [0, 6], [3.4, 6]]],
    M: [5, [[0, 6], [0, 0], [2.5, 3.6], [5, 0], [5, 6]]],
    N: [4, [[0, 6], [0, 0], [4, 6], [4, 0]]],
    O: [4, O], P: [4, P],
    Q: [4, O, [[2.4, 4.4], [4.3, 6.5]]],
    R: [4, P, [[1.6, 3.3], [4, 6]]],
    S: [4, ['c', [3.9, 1], [2.7, 0], [1, .2], [0, 1.6], [1, 2.8], [3, 3.3], [4, 4.6], [3, 5.9], [1.2, 6], [0, 5]]],
    T: [4, [[0, 0], [4, 0]], [[2, 0], [2, 6]]],
    U: [4, ['c', [0, 0], [0, 4.6], [1, 6], [3, 6], [4, 4.6], [4, 0]]],
    V: [4, [[0, 0], [2, 6], [4, 0]]],
    W: [5.4, [[0, 0], [1.3, 6], [2.7, 2.4], [4.1, 6], [5.4, 0]]],
    X: [4, [[0, 0], [4, 6]], [[4, 0], [0, 6]]],
    Y: [4, [[0, 0], [2, 3.1], [4, 0]], [[2, 3.1], [2, 6]]],
    Z: [4, [[0, 0], [4, 0], [0, 6], [4, 6]]],
    0: [4, O],
    1: [2, [[0, 1.3], [1.4, 0], [1.4, 6]]],
    2: [4, [[0, 1.3], [1.4, 0], [3, .2], [4, 1.7], [0, 6], [4, 6]]],
    3: [4, [[0, 0], [4, 0], [1.8, 2.6], [4, 4.1], [3, 6], [0, 5.5]]],
    4: [4, [[3, 6], [3, 0], [0, 4.1], [4, 4.1]]],
    5: [4, [[4, 0], [.4, 0], [0, 2.6], [2.8, 2.6], [4, 4.2], [3, 6], [0, 5.5]]],
    6: [4, ['c', [3.6, .2], [1.2, 1.6], [0, 4.2], [1.2, 6], [3, 6], [4, 4.6], [3, 3.2], [.6, 3.6]]],
    7: [4, [[0, 0], [4, 0], [1.4, 6]]],
    8: [4, ['c', [2, 3], [.5, 1.5], [2, 0], [3.5, 1.5], [2, 3], [0, 4.6], [2, 6], [4, 4.6], [2, 3]]],
    9: [4, ['c', [3.8, 2.4], [2, 3.2], [.3, 1.7], [2, 0], [3.8, 1.3], [3.8, 2.6], [3, 6]]],
    '!': [1, [[.5, 0], [.5, 4.2]], [[.5, 5.6], [.5, 6]]],
    '.': [1, [[.4, 5.6], [.6, 6]]],
    '-': [3, [[.3, 3.2], [2.7, 3.2]]],
  };

  const rng = seed => () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const f = n => n.toFixed(1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // S: structure, stable per control. J: hand jitter, re-rolled every frame. K: line-weight scale.
  let S, J, K = 1;

  function dPath(q, curved) {
    if (!curved || q.length < 3) return 'M' + q.map(p => f(p[0]) + ' ' + f(p[1])).join('L');
    let s = `M${f(q[0][0])} ${f(q[0][1])}`;
    for (let i = 1; i < q.length - 1; i++)
      s += `Q${f(q[i][0])} ${f(q[i][1])} ${f((q[i][0] + q[i + 1][0]) / 2)} ${f((q[i][1] + q[i + 1][1]) / 2)}`;
    const l = q[q.length - 1];
    return s + `L${f(l[0])} ${f(l[1])}`;
  }

  // One oil-stick line: the same path traced `passes` times by a shaky hand.
  function line(out, pts, { c, w, amp = 1.1, passes = 2, curved = false, step = 16 }) {
    for (let p = 0; p < passes; p++) {
      const q = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
        for (let k = i ? 1 : 0; k <= n; k++) {
          const t = k / n;
          q.push([x1 + (x2 - x1) * t + (J() - .5) * 2 * amp, y1 + (y2 - y1) * t + (J() - .5) * 2 * amp]);
        }
      }
      out.push(`<path d="${dPath(q, curved)}" stroke="${c}" stroke-width="${f(w * K * (.8 + J() * .45))}"/>`);
    }
  }

  function measure(text, size) {
    let u = 0;
    for (const ch of text.toUpperCase()) u += (G[ch] ? G[ch][0] : 1.5) + 1.5;
    return (u - 1.5) * size / 6;
  }
  function word(out, text, x, y, size, o) {
    const u = size / 6;
    for (const ch of text.toUpperCase()) {
      const gl = G[ch];
      if (!gl) { x += 3 * u; continue; }
      const gw = gl[0], dy = (S() - .5) * u * .8, sx = 1 + (S() - .5) * .16, rot = (S() - .5) * .1;
      const cos = Math.cos(rot), sin = Math.sin(rot), ox = x + gw * u / 2, oy = y + size / 2 + dy;
      for (let i = 1; i < gl.length; i++) {
        const curved = gl[i][0] === 'c';
        const pts = (curved ? gl[i].slice(1) : gl[i]).map(([px, py]) => {
          const lx = (px - gw / 2) * u * sx, ly = (py - 3) * u;
          return [ox + lx * cos - ly * sin, oy + lx * sin + ly * cos];
        });
        line(out, pts, { ...o, curved });
      }
      x += (gw + 1.5) * u * sx;
    }
  }
  function ring(out, cx, cy, rx, ry, turns, o) {
    const pts = [], n = Math.round(10 * turns), a0 = S() * 6.28;
    for (let i = 0; i <= n; i++) {
      const a = a0 + i / 10 * 6.283, k = 1 + (S() - .5) * .2;
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    line(out, pts, { ...o, curved: true, passes: 1, step: 999 });
  }
  function zig(out, x, y, bw, bh, rot, n, o) {
    const pts = [], cos = Math.cos(rot), sin = Math.sin(rot);
    for (let i = 0; i <= n; i++) {
      const px = -bw / 2 + bw * (i + (S() - .5) * .8) / n, py = (i % 2 ? -1 : 1) * bh / 2 * (.55 + S() * .5);
      pts.push([x + px * cos - py * sin, y + px * sin + py * cos]);
    }
    line(out, pts, { ...o, passes: 1, step: 40 });
  }
  function tally(out, x, y, hgt, o) {
    const g = hgt * .5;
    for (let i = 0; i < 4; i++) line(out, [[x + i * g + (S() - .5) * 3, y], [x + i * g + (S() - .5) * 4, y + hgt]], { ...o, passes: 1 });
    line(out, [[x - g * .7, y + hgt * .75], [x + g * 3.8, y + hgt * .2]], { ...o, passes: 1 });
  }
  function arrow(out, x1, y1, x2, y2, o) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    line(out, [[x1, y1], [x2, y2]], o);
    for (const d of [-.55, .55]) line(out, [[x2, y2], [x2 - Math.cos(a + d) * 13, y2 - Math.sin(a + d) * 13]], { ...o, passes: 1 });
  }
  function star(out, x, y, r, o) {
    for (let i = 0; i < 3; i++) {
      const a = i * 1.047 + S() * .4;
      line(out, [[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]], { ...o, passes: 1 });
    }
  }
  function windowBox(out, x, y, s, o) {
    line(out, [[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y - 2]], { ...o, passes: 1 });
    line(out, [[x + s / 2, y], [x + s / 2, y + s]], { ...o, passes: 1 });
    line(out, [[x, y + s / 2], [x + s, y + s / 2]], { ...o, passes: 1 });
  }
  // Four separate strokes that overshoot the corners, the way a box gets drawn by hand.
  function rectLines(out, x1, y1, x2, y2, o, g = 6) {
    const e = () => (S() - .5) * g;
    line(out, [[x1 - g + e(), y1 + e() / 2], [x2 + g + e(), y1 + e() / 2]], o);
    line(out, [[x2 + e() / 2, y1 - g + e()], [x2 + e() / 2, y2 + g + e()]], o);
    line(out, [[x2 + g + e(), y2 + e() / 2], [x1 - g + e(), y2 + e() / 2]], o);
    line(out, [[x1 + e() / 2, y2 + g + e()], [x1 + e() / 2, y1 - g + e()]], o);
  }
  const focusRing = (out, w, h) => rectLines(out, -9, -9, w + 9, h + 9, { c: C.blue, w: 3.4 }, 4);

  // Flat paint: a polygon with shaky edges. Texture comes from the filter.
  function patch(out, pts, color, r, amp = 3, step = 26) {
    const q = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n];
      const m = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
      for (let k = 0; k < m; k++) {
        const t = k / m;
        q.push([x1 + (x2 - x1) * t + (r() - .5) * 2 * amp, y1 + (y2 - y1) * t + (r() - .5) * 2 * amp]);
      }
    }
    out.push(`<path d="${dPath(q)}Z" fill="${color}"/>`);
  }
  const box = (x1, y1, x2, y2, r, j) =>
    [[x1, y1], [x2, y1], [x2, y2], [x1, y2]].map(([x, y]) => [x + (r() - .5) * 2 * j, y + (r() - .5) * 2 * j]);
  const disc = (cx, cy, rad) => Array.from({ length: 10 }, (_, i) => [cx + Math.cos(i * .6283) * rad, cy + Math.sin(i * .6283) * rad]);
  const spiky = (cx, cy, rx1, ry1, rx2, ry2, n, r) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (i + (r() - .5) * .5) * Math.PI / n, o = i % 2, m = o ? .8 + r() * .45 : .9 + r() * .2;
    return [cx + Math.cos(a) * (o ? rx2 : rx1) * m, cy + Math.sin(a) * (o ? ry2 : ry1) * m];
  });

  // Dry brush: ragged edges plus horizontal streaks where the bristles skipped.
  const paintFilter = (id, s1, s2, fq, k) => `
    <filter id="${id}" x="-20%" y="-30%" width="140%" height="160%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${s1}" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="${f(10 * k)}" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="${fq}" numOctaves="2" seed="${s2}" result="s"/>
      <feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -14 9.3" result="k"/>
      <feComposite in="d" in2="k" operator="in"/>
    </filter>`;
  // Oil stick: a wandering, rough-edged line with canvas tooth showing through.
  const defs = (id, k) => `<defs>${paintFilter(id + 'a', 4, 11, '.011 .24', k)}${paintFilter(id + 'b', 6, 23, '.006 .33', k)}
    <filter id="${id}c" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="2" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="${f(4 * k)}" xChannelSelector="R" yChannelSelector="G" result="d1"/>
      <feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="1" seed="9" result="r"/>
      <feDisplacementMap in="d1" in2="r" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="d2"/>
      <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="31" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.95" result="k"/>
      <feComposite in="d2" in2="k" operator="in"/>
    </filter></defs>`;

  /* ---- shared control machinery ------------------------------------------------------------
     A control has a stage 0..4. Each tick (10 a second, so it plays "on twos") the stage moves
     one step towards its goal and the ink is redrawn with fresh jitter. `hot` is a countdown of
     excited frames that each control tops up from its own events. */
  let count = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  function control(el, host, name, k, build) {
    const id = 'oil' + (++count);
    let seed = count * 977;
    for (const ch of (el.textContent.trim() || name)) seed = seed * 31 + ch.charCodeAt(0) | 0;

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'oil-svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = defs(id, k) + '<g></g><g></g>';
    host.append(svg);
    const [gPaint, gInk] = svg.querySelectorAll(':scope > g');

    const c = { el, host, seed, k, w: 0, h: 0, stage: 0, frame: 0, hot: 0, ring: false };
    const api = build(c);
    let hover = false, timer = null, key = '', settle = 0;
    const goal = () => host.hasAttribute('data-oil-hold') ? 4 : api.goal();

    function draw() {
      if (!c.w || !c.h) return;
      K = k;
      const nk = c.stage + '|' + c.w + '|' + c.h + '|' + (api.key ? api.key() : '');
      if (nk !== key) {
        key = nk;
        const [back, front] = api.paint();
        gPaint.innerHTML = `<g filter="url(#${id}a)">${back}</g><g filter="url(#${id}b)">${front}</g>`;
      }
      S = rng(seed + 101); J = rng(seed * 7 + c.frame * 7919 | 0);
      gInk.innerHTML = `<g filter="url(#${id}c)" fill="none" stroke-linecap="round" stroke-linejoin="round">${api.ink()}</g>`;
      const state = c.stage >= 2 ? 'unleashed' : 'rest';
      if (el.dataset.oil !== state) { el.dataset.oil = state; host.style.zIndex = c.stage >= 2 ? 2 : ''; }
    }
    function tick() {
      c.frame++;
      if (c.hot > 0) c.hot--;
      const g = goal();
      c.stage += Math.sign(g - c.stage);
      draw();
      // a held control keeps redrawing; everything else goes quiet once it has settled
      if (!hover && !c.hot && c.stage === g && !host.hasAttribute('data-oil-hold')) { clearInterval(timer); timer = null; }
    }
    c.kick = () => {
      if (still.matches) { // no motion: jump to the peak, then settle
        c.frame++; c.stage = goal(); draw();
        clearTimeout(settle);
        settle = setTimeout(() => { c.hot = 0; c.stage = goal(); draw(); }, 1600);
        return;
      }
      tick();
      if (!timer) timer = setInterval(tick, 100);
    };

    host.addEventListener('pointerenter', () => { hover = true; if (!still.matches) c.kick(); });
    host.addEventListener('pointerleave', () => { hover = false; });
    el.addEventListener('focus', () => { c.ring = el.matches(':focus-visible'); draw(); });
    el.addEventListener('blur', () => { c.ring = false; draw(); });
    new MutationObserver(() => c.kick()).observe(host, { attributes: true, attributeFilter: ['data-oil-hold'] });
    const size = () => {
      if (host.offsetWidth === c.w && host.offsetHeight === c.h) return;
      c.w = host.offsetWidth; c.h = host.offsetHeight;
      if (api.layout) api.layout();
      key = ''; draw();
    };
    new ResizeObserver(size).observe(host);
    size();
    return c;
  }

  /* ---- button: a black block that turns out to be a mouth ---------------------------------- */
  function button(el) {
    control(el, el, 'button', clamp(el.offsetHeight / 74, .7, 1.3), c => {
      const z = v => v * c.k;
      let head = [], eyes = [], cx = 0;
      const layout = () => {
        const { w, h } = c, r = rng(c.seed + 21), hw = w * 1.25;
        cx = w / 2;
        head = [[-.5, -1.15], [-.43, -1.8], [-.12, -2.1], [.24, -2.02], [.5, -1.5], [.55, -.4], [.57, .5],
                [.5, 1.72], [-.47, 1.78], [-.58, .55], [-.55, -.45]]
          .map(([a, b]) => [cx + a * hw + (r() - .5) * z(10), b * h + (r() - .5) * z(10)]);
        eyes = [[cx - .3 * w, -h, .44 * h], [cx + .27 * w, -1.08 * h, .32 * h]];
      };
      const press = s => c.stage >= 1 ? `<g transform="translate(2 3)">${s}</g>` : s;

      const paint = () => {
        const { w, h, stage } = c, rA = rng(c.seed + 7), rB = rng(c.seed + 13), back = [], blk = [];
        if (stage >= 2) {
          patch(back, box(-.62 * w, -2.55 * h, .2 * w, -.45 * h, rA, 10), C.sky, rA, 4);
          patch(back, box(.58 * w, -.25 * h, 1.6 * w, 1.95 * h, rA, 10), C.salmon, rA, 4);
          patch(back, box(.97 * w, -2.3 * h, 1.46 * w, -1.25 * h, rA, 8), C.red, rA, 3);
          patch(back, box(-.8 * w, -1.5 * h, -.7 * w, 1.7 * h, rA, 5), C.black, rA, 3);
          patch(back, head, C.yellow, rA, 3);
          patch(back, box(cx + .2 * w, -.75 * h, cx + .62 * w, .1 * h, rA, 14), C.orange, rA, 5);
          patch(back, box(.9 * w, .9 * h, 1.5 * w, 1.45 * h, rA, 12), C.white, rA, 5);
          patch(back, box(-.5 * w, -1.2 * h, -.05 * w, -.7 * h, rA, 12), C.white, rA, 5);
        } else {
          patch(back, box(z(-13), z(-8), w + z(9), h + z(12), rA, z(7)), C.yellow, rA, 3.5);
        }
        if (stage >= 3) for (const [ex, ey, er] of eyes) patch(back, disc(ex, ey, er * .95), C.white, rA, 2, 12);
        patch(blk, box(1, 1, w - 1, h - 1, rB, z(5)), C.black, rB, 3);
        for (let i = 0; i < 3; i++) { // dry-brush passes inside the black
          const y = h * (.25 + .25 * i);
          blk.push(`<path d="M${f(8 + rB() * 10)} ${f(y)}L${f(w - 8 - rB() * 14)} ${f(y + (rB() - .5) * 6)}" stroke="${C.soot}" stroke-width="${f(h * .2)}" stroke-linecap="round" fill="none"/>`);
        }
        return [back.join(''), press(blk.join(''))];
      };

      const ink = () => {
        const { w, h, stage } = c, label = el.textContent.trim();
        const base = [], strike = [], onBlock = [], teeth = [], face = [], wild = [], eyeInk = [];
        const blackInk = { c: C.black, w: 4.2 };

        // rest marks
        word(base, 'CALM', 2, z(-30), z(14), { c: C.black, w: 2.5, amp: .7 });
        tally(base, w - z(50), z(-31), z(19), { c: C.red, w: 3 });
        zig(strike, z(30), z(-23), z(70), z(15), .05, 9, { c: C.red, w: 3.4 });

        // attached to the block
        rectLines(onBlock, -z(5), -z(5), w + z(5), h + z(5), { c: C.cyan, w: 3.8, amp: 1.5 });
        let size = h * .4, lw = measure(label, size);
        if (lw > w - 40) { size *= (w - 40) / lw; lw = w - 40; }
        word(onBlock, label, (w - lw) / 2, (h - size) / 2, size, { c: C.white, w: Math.max(2.6, size * .17) / c.k, amp: 1 });
        const n = Math.max(5, Math.round(w / z(24)));
        for (let i = 0; i < n; i++) {
          const x = 16 + i * (w - 32) / (n - 1) + (S() - .5) * 5;
          line(teeth, [[x, 2], [x + (S() - .5) * 4, h * .2]], { c: C.white, w: 3.2, passes: 1 });
          line(teeth, [[x + (S() - .5) * 8, h - 2], [x + (S() - .5) * 4, h * .8]], { c: C.white, w: 3.2, passes: 1 });
        }

        // the head the button turns into
        line(face, [...head, head[0], head[1]], { c: C.black, w: 6.5, amp: 2 });
        const top = [10, 0, 1, 2, 3, 4, 5].map(i => head[i]);
        for (let i = 0; i < top.length - 1; i++) for (let j = 0; j < 4; j++) { // spikes
          const t = (j + S() * .6) / 4, x = top[i][0] + (top[i + 1][0] - top[i][0]) * t, y = top[i][1] + (top[i + 1][1] - top[i][1]) * t;
          const a = Math.atan2(y + .4 * h, x - cx) + (S() - .5) * .5, len = z(12 + S() * 26);
          line(wild, [[x + Math.cos(a) * 4, y + Math.sin(a) * 4], [x + Math.cos(a) * len, y + Math.sin(a) * len]], { c: C.black, w: 3.4, passes: 1 });
        }
        for (const [ex, ey, er] of eyes) {
          ring(eyeInk, ex, ey, er, er * .9, 2.2, blackInk);
          ring(eyeInk, ex + er * .1, ey + er * .05, er * .36, er * .36, 3, { c: C.red, w: 5 });
          ring(eyeInk, ex + er * .1, ey + er * .05, er * .1, er * .1, 1.5, { c: C.black, w: 4 });
        }
        line(eyeInk, [[cx - z(12), -.2 * h], [cx - 1, -.52 * h], [cx + z(10), -.22 * h]], blackInk);
        ring(eyeInk, cx, h / 2 + 3, w * .56, h * .9, 2.4, { c: C.red, w: 4.6 });

        // everything else
        zig(wild, 1.36 * w, -.75 * h, .5 * w, .85 * h, .5, 15, { c: C.red, w: 4.4 });
        zig(wild, -.36 * w, .3 * h, .5 * w, 1.1 * h, -1.1, 15, { c: C.blue, w: 4.6 });
        zig(wild, cx + .1 * w, 2.25 * h, .9 * w, .4 * h, .04, 22, { c: C.black, w: 3.6 });
        zig(wild, -.3 * w, -1.1 * h, .42 * w, .5 * h, .3, 10, { c: C.cyan, w: 4.2 });
        word(wild, 'AAAA', -.56 * w, -2.36 * h, z(17), { c: C.red, w: 3, amp: .8 });
        windowBox(wild, -.55 * w, -1.95 * h, z(20), { c: C.black, w: 2.8 });
        windowBox(wild, -.55 * w + z(30), -1.93 * h, z(19), { c: C.black, w: 2.8 });
        windowBox(wild, -.55 * w + 3, -1.95 * h + z(30), z(20), { c: C.black, w: 2.8 });
        word(wild, 'NOW', 1.03 * w, -1.98 * h, z(22), { c: C.white, w: 3.6, amp: .9 });
        for (let i = 0; i < 3; i++) {
          word(wild, String(i + 1), 1.3 * w, (.25 + .45 * i) * h, z(15), { c: C.black, w: 2.8, amp: .7 });
          line(wild, [[1.3 * w + z(16), (.35 + .45 * i) * h], [1.3 * w + z(52 - S() * 14), (.33 + .45 * i) * h]], { c: C.black, w: 2.8, passes: 1 });
        }
        arrow(wild, 1.52 * w, -.3 * h, 1.2 * w, .28 * h, { c: C.blue, w: 4 });
        star(wild, -.75 * w, -1.1 * h, z(11), { c: C.white, w: 3 });
        star(wild, 1.45 * w, 1.6 * h, z(12), { c: C.white, w: 3.2 });
        star(wild, -.55 * w, -.75 * h, z(10), { c: C.black, w: 3 });
        const ringInk = [];
        if (c.ring) focusRing(ringInk, w, h);

        return (stage >= 2 ? face.join('') : '') + (stage >= 4 ? wild.join('') : '')
          + base.join('') + (stage >= 1 ? strike.join('') : '')
          + press(onBlock.join('') + (stage >= 3 ? teeth.join('') : ''))
          + (stage >= 3 ? eyeInk.join('') : '') + ringInk.join('');
      };

      el.addEventListener('click', () => { c.hot = 20; c.kick(); });
      return { layout, paint, ink, goal: () => c.hot > 0 ? 4 : 0 };
    });
  }

  /* ---- range: the thumb is an eye; push it and the old numbers get crossed out -------------- */
  function range(el, host) {
    control(el, host, 'range', .9, c => {
      const pad = 14; // half the native thumb width set in oilstick.css
      let hist = [], last = null;
      const pos = () => {
        const min = +el.min || 0, max = el.max === '' ? 100 : +el.max;
        return clamp((+el.value - min) / ((max - min) || 1), 0, 1);
      };
      const txt = () => String(+(+el.value).toFixed(1));
      const geo = () => {
        const { w, h, stage } = c, er = h * (stage ? .46 : .36), ty = h / 2, tx = pad + pos() * (w - 2 * pad);
        return { w, h, stage, er, ty, tx, burst: spiky(tx, ty, er * 1.5, er * 1.5, er * 3.1, er * 3.1, 11, rng(c.seed + 31)) };
      };

      const paint = () => {
        const { w, h, stage, er, ty, tx, burst } = geo(), r = rng(c.seed + 7), back = [], front = [];
        if (stage >= 2) {
          patch(back, box(-.12 * w, ty - h * 1.25, Math.max(tx - er * .4, -.12 * w + 12), ty + h * 1.05, r, 8), C.red, r, 4);
          patch(back, box(Math.min(tx + er * .4, 1.12 * w - 12), ty - h, 1.12 * w, ty + h * 1.3, r, 8), C.sky, r, 4);
          patch(back, burst, C.yellow, r, 2);
        }
        if (tx - pad > 6) patch(front, box(pad - 4, ty - h * .13, tx, ty + h * .13, r, 2.5), stage >= 2 ? C.black : C.red, r, 2);
        patch(front, disc(tx, ty, er), C.white, r, 1.5, 10);
        return [back.join(''), front.join('')];
      };

      const ink = () => {
        const { w, h, stage, er, ty, tx, burst } = geo(), o = [], black = { c: C.black, w: 3.6 };
        const sub = i => { S = rng(c.seed + 101 + i * 53); };
        if (!stage) hist = [];

        line(o, [[pad - 8, ty + (S() - .5) * 3], [w - pad + 8, ty + (S() - .5) * 3]], black);
        line(o, [[pad - 7, ty - 8], [pad - 8, ty + 9]], { c: C.black, w: 3, passes: 1 });
        line(o, [[w - pad + 7, ty - 9], [w - pad + 8, ty + 8]], { c: C.black, w: 3, passes: 1 });

        if (stage >= 1) { // two scribbles pushing against the eye
          const l = tx - er - pad, rr = w - pad - tx - er;
          sub(1); if (l > 14) zig(o, pad + l / 2, ty, l, h * .9, 0, Math.max(3, Math.round(l / 11)), { c: stage >= 2 ? C.yellow : C.red, w: 4 });
          sub(2); if (rr > 14) zig(o, tx + er + rr / 2, ty, rr, h * .9, 0, Math.max(3, Math.round(rr / 11)), { c: C.blue, w: 4 });
        }
        sub(3);
        if (stage >= 2) line(o, [...burst, burst[0]], { c: C.black, w: 3.4, amp: 1.4 });
        const px = (pos() - .5) * er * .5; // the pupil looks where it is going
        ring(o, tx, ty, er, er * .92, 2.2, black);
        ring(o, tx + px, ty, er * .36, er * .36, 3, { c: C.red, w: 4.4 });
        ring(o, tx + px, ty, er * .1, er * .1, 1.5, { c: C.black, w: 3.6 });
        if (stage >= 3) for (let i = 0; i < 9; i++) { // lashes
          const a = -2.8 + i * .31 + (S() - .5) * .2;
          line(o, [[tx + Math.cos(a) * er * 1.15, ty + Math.sin(a) * er * 1.15], [tx + Math.cos(a) * er * (1.5 + S() * .3), ty + Math.sin(a) * er * (1.5 + S() * .3)]], { c: C.black, w: 2.8, passes: 1 });
        }

        // the value, and at full tilt the values it replaced
        sub(4);
        const cur = txt(), size = stage >= 3 ? 20 : 13, mw = measure(cur, size);
        const y = ty - (stage >= 2 ? er * 3.3 : er + 8) - size;
        word(o, cur, tx - mw / 2, y, size, { c: C.black, w: stage >= 3 ? 3.4 : 2.6, amp: .7 });
        if (stage >= 3) {
          let x = tx - mw / 2 - 12;
          for (let i = hist.length - 1; i >= 0; i--) {
            const hw = measure(hist[i], 13);
            x -= hw;
            sub(5 + i);
            word(o, hist[i], x, y + 6, 13, { c: C.black, w: 2.4, amp: .6 });
            line(o, [[x - 3, y + 16], [x + hw + 3, y + 9]], { c: C.red, w: 3 });
            x -= 11;
          }
        }
        if (stage >= 4) {
          sub(9);
          word(o, 'LESS', pad - 10, ty + h * .72, 12, { c: C.white, w: 2.6, amp: .6 });
          word(o, 'MORE', w - pad - 26, ty + h * .8, 12, { c: C.black, w: 2.6, amp: .6 });
          star(o, -.04 * w, ty - h * .85, 9, { c: C.white, w: 3 });
          star(o, 1.04 * w, ty + h * .2, 9, { c: C.black, w: 3 });
          tally(o, w - 30, ty - h * .95, 14, { c: C.red, w: 2.8 });
        }
        if (c.ring) focusRing(o, w, h);
        return o.join('');
      };

      el.addEventListener('input', () => {
        const t = txt();
        if (last !== null && t !== last) hist = [...hist, last].slice(-3);
        last = t;
        c.hot = 10; c.kick();
      });
      last = txt();
      return { paint, ink, key: () => el.value, goal: () => c.hot > 0 ? 4 : 0 };
    });
  }

  /* ---- progress: WAIT, scrubbed in; then DONE with a halo ----------------------------------- */
  function progress(el, host) {
    const c = control(el, host, 'progress', .9, c => {
      const frac = () => el.position < 0 ? -1 : clamp(el.position, 0, 1);
      const halo = () => spiky(c.w / 2, c.h / 2, c.w * .5, c.h * 1.7, c.w * .63, c.h * 2.7, 16, rng(c.seed + 31));

      const paint = () => {
        const { w, h, stage } = c, p = frac(), r = rng(c.seed + 7), back = [], front = [];
        if (stage >= 2) {
          patch(back, box(-.2 * w, -2.5 * h, .3 * w, -.3 * h, r, 8), C.sky, r, 4);
          patch(back, box(.8 * w, .1 * h, 1.26 * w, 3 * h, r, 8), C.salmon, r, 4);
          patch(back, box(-.27 * w, -.6 * h, -.21 * w, 2.7 * h, r, 4), C.black, r, 3);
          patch(back, halo(), C.yellow, r, 2);
        }
        if (p > .01) {
          const x2 = 4 + (w - 8) * p;
          patch(front, box(4, 4, x2, h - 4, r, 2.5), stage >= 2 ? C.red : C.yellow, r, 2.5);
          if (stage < 2 && p < 1) patch(front, box(Math.max(4, x2 - w * .1), 5, x2, h - 5, r, 3), C.orange, r, 2.5); // wet edge
        }
        return [back.join(''), front.join('')];
      };

      const ink = () => {
        const { w, h, stage } = c, p = frac(), o = [], black = { c: C.black, w: 3.6 };
        const sub = i => { S = rng(c.seed + 101 + i * 53); };
        rectLines(o, 0, 0, w, h, black);
        for (const q of [.25, .5, .75]) line(o, [[w * q, h - 2], [w * q + (S() - .5) * 3, h + 8]], { c: C.black, w: 2.8, passes: 1 });
        word(o, 'WAIT', 2, -24, 13, { c: C.black, w: 2.6, amp: .6 });
        if (p < 0) zig(o, w / 2, h / 2, w - 18, h * .6, 0, 16, { c: C.blue, w: 4.2 }); // indeterminate: keeps scribbling
        else if (stage < 3) word(o, String(Math.round(p * 100)), w + 13, (h - 16) / 2, 16, { c: C.black, w: 3, amp: .7 });
        sub(1);
        if (stage >= 1) zig(o, 24, -17, 56, 13, .05, 8, { c: C.red, w: 3.4 });
        if (stage >= 2) { const hl = halo(); line(o, [...hl, hl[0]], { c: C.black, w: 3.6, amp: 1.5 }); }
        if (stage >= 3) {
          const mw = measure('DONE', 24);
          word(o, 'DONE', w * .56 - mw / 2, -h * 1.05 - 6, 24, { c: C.black, w: 4, amp: .9 });
          line(o, [[w * .56 - mw / 2 - 4, -h * .22], [w * .56 + mw / 2 + 6, -h * .3]], { c: C.red, w: 3.4 });
        }
        if (stage >= 4) {
          sub(2);
          zig(o, w * .45, h * 2.75, w * .6, h * .45, .03, 16, { c: C.red, w: 4.2 });
          zig(o, -.08 * w, -1.4 * h, .2 * w, h * 1.5, 1.2, 9, { c: C.blue, w: 4.4 });
          ['25', '50', '75'].forEach((t, i) => { // the milestones it passed
            const x = w * (.25 + .25 * i) - 9, y = h + 13;
            word(o, t, x, y, 12, { c: C.black, w: 2.6, amp: .6 });
            line(o, [[x - 3, y + 9], [x + 24, y + 3]], { c: C.red, w: 2.8, passes: 1 });
          });
          arrow(o, 1.17 * w, 2.5 * h, 1.15 * w, 1 * h, { c: C.blue, w: 3.8 });
          star(o, -.24 * w, .2 * h, 8, { c: C.white, w: 3 });
          star(o, 1.1 * w, 2.7 * h, 9, { c: C.white, w: 3 });
          star(o, .2 * w, -2.1 * h, 9, { c: C.black, w: 3 });
        }
        return o.join('');
      };

      return { paint, ink, key: () => String(frac()),
        goal: () => { const p = frac(); if (p < 0) c.hot = 2; return p >= 1 ? 4 : 0; } };
    });
    new MutationObserver(() => { c.hot = 5; c.kick(); }).observe(el, { attributes: true, attributeFilter: ['value', 'max'] });
    if (el.position < 0 || el.position >= 1) c.kick();
  }

  /* ---- checkbox: NO, an empty square; YES, crossed out and meant it ------------------------- */
  function check(el, host) {
    control(el, host, 'check', .9, c => {
      // clipped on the right so the burst never sits on the label text
      const burst = () => spiky(c.w * .3, c.h * .55, c.w * .85, c.w * .85, c.w * 1.5, c.w * 1.5, 10, rng(c.seed + 31))
        .map(([x, y]) => [Math.min(x, c.w + 7), y]);

      const paint = () => {
        const { w, h, stage } = c, r = rng(c.seed + 7), back = [], front = [];
        if (stage >= 2) {
          patch(back, box(-1.7 * w, -1.3 * h, -.2 * w, .3 * h, r, 6), C.sky, r, 3);
          patch(back, box(-1 * w, 1 * h, .9 * w, 2 * h, r, 6), C.salmon, r, 3);
          patch(back, burst(), C.yellow, r, 2);
          patch(front, box(2, 2, w - 2, h - 2, r, 2), C.white, r, 1.5);
        } else if (stage >= 1) {
          patch(back, box(-5, -4, w + 5, h + 6, r, 3), C.yellow, r, 2);
        }
        return [back.join(''), front.join('')];
      };

      const ink = () => {
        const { w, h, stage } = c, o = [];
        const sub = i => { S = rng(c.seed + 101 + i * 53); };
        rectLines(o, 0, 0, w, h, { c: C.black, w: 3.6 }, 5);
        word(o, 'NO', 1, -20, 11, { c: C.black, w: 2.4, amp: .5 });
        sub(1);
        if (stage >= 1) {
          line(o, [[-5, -4], [w + 6, h + 5]], { c: C.red, w: 5.2, passes: 3, amp: 1.7 });
          line(o, [[w + 5, -5], [-6, h + 6]], { c: C.red, w: 5.2, passes: 3, amp: 1.7 });
          line(o, [[-3, -11], [21, -17]], { c: C.red, w: 3 });
          word(o, 'YES', w + 13, -23, 13, { c: C.black, w: 2.8, amp: .6 });
        }
        if (stage >= 2) { const b = burst(); line(o, [...b, b[0]], { c: C.black, w: 3.4, amp: 1.4 }); }
        if (stage >= 3) for (let i = 0; i < 10; i++) { // sparks off the box
          const a = i * .628 + S() * .4, r1 = w * .85, r2 = w * (1.1 + S() * .25);
          line(o, [[w / 2 + Math.cos(a) * r1, h / 2 + Math.sin(a) * r1], [w / 2 + Math.cos(a) * r2, h / 2 + Math.sin(a) * r2]], { c: C.black, w: 2.8, passes: 1 });
        }
        if (stage >= 4) {
          sub(2);
          zig(o, -.95 * w, -.5 * h, 1.1 * w, .8 * h, -.9, 9, { c: C.blue, w: 4.2 });
          zig(o, 0, 1.5 * h, 1.5 * w, .45 * h, .05, 12, { c: C.black, w: 3.2 });
          star(o, -1.35 * w, -.95 * h, 7, { c: C.white, w: 3 });
          star(o, -.7 * w, 1.55 * h, 7, { c: C.white, w: 3 });
          tally(o, -1.5 * w, .6 * h, 13, { c: C.red, w: 2.8 });
        }
        if (c.ring) focusRing(o, w, h);
        return o.join('');
      };

      el.addEventListener('change', () => { c.hot = el.checked ? 16 : 0; c.kick(); });
      return { paint, ink, key: () => el.checked, goal: () => c.hot > 0 ? 4 : el.checked ? 1 : 0 };
    });
  }

  /* ---- mounting ----------------------------------------------------------------------------- */
  const kinds = { range, progress, check };
  function mount(root = document) {
    for (const el of root.querySelectorAll('.oil:not([data-oil])')) {
      if (el.localName === 'button') { el.dataset.oil = 'rest'; button(el); continue; }
      const kind = el.localName === 'progress' ? 'progress' : el.type === 'range' ? 'range' : el.type === 'checkbox' ? 'check' : '';
      if (!kind) continue;
      // inputs cannot hold the drawing, so it lives in a wrapper next to them
      let host = el.parentElement;
      if (!host.classList.contains('oil-wrap')) {
        host = document.createElement('span');
        host.className = 'oil-wrap';
        el.before(host);
        host.append(el);
      }
      host.classList.add('oil-' + kind);
      el.dataset.oil = 'rest';
      kinds[kind](el, host);
    }
  }

  window.Oilstick = { mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mount());
  else mount();
})();
