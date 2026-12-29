{
  // The part of the original board that fills the screen.
  const AREA = { x: 30, y: 15, w: 1670, h: 862 };

  // Each group hangs from its own dot on the line.
  // from: its top left corner on the original board. to: where that corner goes now. grow: size against the original.
  // dot: its point on the line. label: [x, y, month, words, anchor]. Dot and label move with the group.
  // Later groups lie on top of earlier ones where they overlap.
  const GROUPS = {
    breathing:    { from: [64, 439], to: [14, 388], grow: 1.29, dot: [352, 370], label: [339, 376, 'March 2026', 'Breathing Pixels', 'end'] },
    june:         { from: [120, 162], to: [455, 490], grow: 1.27, dot: [447, 476], label: [460, 482, 'June 2026', 'website development'] },
    april:        { from: [165, 606], to: [14, 604], grow: 1.4, dot: [424, 600], label: [402, 606, 'April 2026', 'workshop', 'end'] },
    illustration: { from: [353, 392], to: [455, 344], grow: 1.35, dot: [447, 340], label: [460, 345, '', 'focus on illustration'] },
    internet:     { from: [621, 95], to: [628, 22], grow: 1.5, dot: [764, 301], label: [774, 292, '', 'worrying about the internet'] },
    july:         { from: [444, 176], to: [380, 108], grow: 1.38, dot: [466, 301], label: [477, 292, 'July 2026', 'website design & development'] },
    august:       { from: [2000, 100], to: [928, 48], grow: 1.05, dot: [1282, 303], label: [1270, 292, 'August 2026', 'The Reverse Centaur’s Guide', 'end'] },
    school:       { from: [2900, 100], to: [976, 317], grow: 1, dot: [958, 308], label: [1070, 356, '', 'LAN Party Summer School'] },
    november:     { from: [1065, 276], to: [1262, 26], grow: 1.65, dot: [1675, 404], label: [1662, 410, 'November 2026', 'workshop', 'end'] },
    december:     { from: [1500, 100], to: [1412, 52], grow: 1.04, dot: [1680, 35], label: [1667, 41, 'December 2026', 'pillow for a friend', 'end'] },
    september:    { from: [731, 300], to: [862, 450], grow: 1.75, dot: [850, 435], label: [863, 441, 'September 2026', 'exhibition - game showcase'] },
    mozilla:      { from: [940, 701], to: [1366, 656], grow: 1.4, dot: [1675, 626], label: [1662, 631, '', 'Mozilla Festival', 'end'] },
    october:      { from: [665, 648], to: [846, 716], grow: 1.5, dot: [846, 702], label: [859, 708, 'October 2026', 'eight hours / net art'] },
    february:     { from: [422, 652], to: [14, 112], grow: 1.14, dot: [350, 94], label: [18, 100, 'February 2026', 'Magic the gathering of self'] }
  };
  // Pieces given their own place inside a group: top left corner, same units as `to`.
  const PLACE = {
    'breathing-pixels': [14, 386], 'breathing-pixels-laptop': [136, 472], 'breathing-pixels-clouds': [14, 494],
    'long-live-the-web': [14, 604], 'local-network': [482, 676], 'workshop-people': [222, 614], 'workshop-table': [366, 668], 'global-network': [588, 748], 'workshop-pair': [240, 748],
    'girl-and-dog': [455, 356], 'egg-thought': [491, 338], 'its-time': [520, 350], 'who-is-hungry': [597, 334], 'lizard-dancer': [672, 330], 'im-not-afraid': [739, 333], 'fishing-rod': [812, 336], 'red-shelter': [702, 455], 'under-water': [745, 520],
    'how-to-navigate': [862, 450], 'player-headphones': [1100, 448], 'playground': [1276, 452], 'players-pair': [900, 537], 'game-showcase': [1196, 562],
    'ai-confession': [1518, 448],
    'hello-stranger': [846, 716], 'day-wheel': [1252, 722], 'artist-worker': [848, 804], 'colour-wheel': [1140, 780],
    'time-left': [1016, 718], 'new-plan': [1150, 718], 'blob': [984, 784],
    'are-websites-dead': [628, 22], 'platforms-notes': [772, 24], 'anti-ux-map': [764, 204], 'ai-panic-text': [812, 212], 'token-text': [856, 202],
    'reverse-centaur': [924, 50], 'human-in-the-loop': [1035, 48], 'accountability-sink': [1140, 60],
    'drawing-together': [1296, 222], 'take-back-the-time': [1262, 26], 'box-head': [1446, 250], 'workshop-text': [1534, 218],
    'pillow-chair': [1412, 52], 'pillow-paw': [1514, 60]
  };
  // The timeline: one wave from February (top left) to December (top right).
  // A name is that group's dot; the points between only shape the curve,
  // and move with a group when they start with its name.
  const LINE = ['february', [366, 230], 'breathing', ['april', 374, 490], ['april', 408, 575], 'april', 'june', [437, 405], 'illustration', 'july', ['july', 620, 306], 'internet', ['internet', 860, 306], 'school', ['august', 1110, 309], 'august', ['school', 1288, 356], ['school', 1200, 404], ['school', 1000, 413], 'september', [838, 570], 'october', [885, 792], [1080, 806], [1330, 780], [1560, 735], 'mozilla', [1688, 520], 'november', ['december', 1690, 220], 'december'];

  // The moments in the order the line passes them; previous and next follow this.
  const NAMES = {
    february: 'February, Magic the gathering of self',
    breathing: 'March, Breathing Pixels',
    april: 'April, Long Live the Web',
    june: 'June, XX00',
    illustration: 'Focus on illustration',
    july: 'July, Studio Karasa',
    internet: 'Worrying about the internet',
    school: 'July, LAN Party Summer School',
    august: 'August, reading Cory Doctorow and feeling better about AI panic',
    september: 'September, Falling from Clouds',
    october: 'October, eight hours',
    mozilla: 'Mozilla Festival',
    november: 'November, Take Back the Time',
    december: 'December, pillow for a friend'
  };
  // A sentence shown under the name when zoomed in.
  const NOTES = {
    february: 'Creating my own MTG cards from my inner demons & healing process.',
    breathing: 'A collection of interactive poems you explore with the position of your nose. An older piece, now published in Remediate mag.',
    april: 'A workshop I cohosted at Klif about the internet & how to make websites.',
    june: 'Website development for an architect’s portfolio.',
    illustration: 'I took an illustration course on Domestika & started experimenting more with my personal style.',
    july: 'Design, development & full accessibility audit of an architect’s portfolio.',
    internet: 'I tried to self-regulate my anxiety by writing & mapping the current state of the internet.',
    school: 'An online summer school about video game art that I attended.',
    september: 'Game showcase at an exhibition with Local Group at Klif.',
    october: 'Net art on productivity & existential anxiety.',
    mozilla: 'I attended the festival & got inspired by the people & organizations that participated.',
    november: 'A workshop I facilitated at Klif about timekeeping & creating your own calendar.'
  };
  const ORDER = Object.keys(NAMES);

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.append(n);
    return n;
  };
  const board = document.getElementById('board');
  const stage = document.getElementById('stage');
  const view = document.getElementById('view');

  const camera = el('g', { id: 'camera' }, board);
  const clusters = el('g', {}, camera);
  const halo = el('path', { class: 'line halo' }, camera);
  const line = el('path', { class: 'line' }, camera);
  const dots = el('g', {}, camera);

  const captions = el('g', { 'aria-hidden': 'true' }, camera);

  const shift = (p, g) => PLACE[p.name] ? PLACE[p.name].map((v, i) => (v - g.to[i]) / g.grow + g.from[i] - p.box[i]) : [0, 0];

  for (const [name, g] of Object.entries(GROUPS)) {
    const alts = PIECES.filter(p => p.group === name).map(p => p.alt).join('. ');
    g.node = el('g', { id: name, class: 'moment', 'data-moment': name, role: 'button', tabindex: 0, 'aria-label': `Zoom into ${NAMES[name]}. ${alts}` }, clusters);
    g.tag = el('g', { class: 'moment', 'data-moment': name }, captions);
    const pieces = PIECES.filter(p => p.group === name);
    const images = el('g', { transform: `scale(${g.grow}) translate(${-g.from[0]} ${-g.from[1]})` }, g.node);
    for (const p of pieces) {
      const [x, y, width, height] = p.box;
      const piece = el('g', { class: 'piece', id: p.name, transform: `translate(${shift(p, g)})` }, images);
      const move = el('g', { class: 'move' }, piece);
      move.style.setProperty('--tilt', p.tilt + 'deg');
      const clip = el('clipPath', { id: 'cut-' + p.name }, move);
      el('path', { d: p.cut }, clip);
      el('path', { d: p.cut, class: 'shadow' }, move);
      el('path', { d: p.cut, class: 'paper' }, move);
      el('image', { href: `cutouts/${p.name}.webp`, x, y, width, height, preserveAspectRatio: 'none', 'clip-path': `url(#cut-${p.name})` }, move);
    }
    const [, , month, words, anchor = 'start'] = g.label;
    g.point = el('circle', { class: month ? 'dot' : 'dot small' }, dots);
    g.text = el('text', { 'text-anchor': anchor }, g.tag);
    if (month) el('tspan', { class: 'month' }, g.text).textContent = month;
    el('tspan', month ? { dx: 8 } : {}, g.text).textContent = words;
  }

  const smooth = pts => pts.reduce((d, b, i) => {
    if (!i) return `M${b}`;
    const a = pts[i - 1], z = pts[i - 2] || a, c = pts[i + 1] || b;
    return d + `C${a[0] + (b[0] - z[0]) / 6} ${a[1] + (b[1] - z[1]) / 6} ${b[0] - (c[0] - a[0]) / 6} ${b[1] - (c[1] - a[1]) / 6} ${b}`;
  }, '');

  // Positions stretch to fill the screen; the cutouts themselves never distort.
  function layout() {
    const H = view.clientHeight;
    // Laptops and larger show the whole year; tall, narrow screens pan sideways through it.
    const W = view.clientWidth > H * 1.25 ? view.clientWidth : H * 1.94;
    stage.style.width = W + 'px';
    const sx = W / AREA.w, sy = H / AREA.h, fit = Math.min(sx, sy);
    const s = sx > sy ? fit * Math.min(1.04, Math.sqrt(sx / sy)) : fit; // spare room in one direction becomes size, not gaps
    const place = ([x, y]) => [(x - AREA.x) * sx, (y - AREA.y) * sy];
    stage.style.setProperty('--title', Math.max(18, 31 * fit) + 'px');
    for (const g of Object.values(GROUPS)) {
      const p = g.node.getBBox(), w = p.width * s, h = p.height * s;
      const [X, Y] = place([g.to[0] + p.x + p.width / 2, g.to[1] + p.y + p.height / 2]);
      // Keep every cluster inside the page.
      const left = Math.max(6, Math.min(W - 6 - w, X - w / 2));
      const top = Math.max(6, Math.min(H - 6 - h, Y - h / 2));
      const tx = left - p.x * s, ty = top - p.y * s;
      g.node.setAttribute('transform', `translate(${tx} ${ty}) scale(${s})`);
      const beside = ([x, y]) => [tx + (x - g.to[0]) * s, ty + (y - g.to[1]) * s];
      g.beside = beside;
      g.at = beside(g.dot);
      g.point.setAttribute('cx', g.at[0]);
      g.point.setAttribute('cy', g.at[1]);
      g.text.setAttribute('transform', `translate(${beside(g.label)}) scale(${fit})`);
      const q = g.tag.getBBox();
      const x0 = Math.min(left, q.x), y0 = Math.min(top, q.y);
      g.box = { x: x0, y: y0, w: Math.max(left + w, q.x + q.width) - x0, h: Math.max(top + h, q.y + q.height) - y0 }; // for the camera
    }
    const path = smooth(LINE.map(p => typeof p === 'string' ? GROUPS[p].at : p.length === 3 ? GROUPS[p[0]].beside(p.slice(1)) : place(p)));
    for (const l of [halo, line]) l.setAttribute('d', path);
    aim(false);
  }

  // --- Zoom ---
  const bar = document.getElementById('bar');
  const nameOut = document.getElementById('moment-name'), noteOut = document.getElementById('moment-note');
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  let current = null;

  function setCamera(x, y, k, animate) {
    camera.classList.toggle('still', !animate);
    camera.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    camera.style.setProperty('--zoom', k);
    if (!animate) camera.getBoundingClientRect(); // apply now, so the next move starts from here
  }

  function aim(animate) {
    if (!current) return setCamera(0, 0, 1, animate);
    const b = GROUPS[current].box, W = view.clientWidth, H = view.clientHeight - bar.offsetHeight;
    const k = Math.min(W * .88 / b.w, H * .88 / b.h);
    setCamera(view.scrollLeft + W / 2 - (b.x + b.w / 2) * k, H / 2 - (b.y + b.h / 2) * k, k, animate);
  }

  const LAYERS = Object.values(GROUPS).map(g => g.node);
  function raise(node) {
    const focused = document.activeElement;
    for (const n of LAYERS) if (n !== node) clusters.insertBefore(n, node);
    if (LAYERS.includes(focused)) focused.focus({ preventScroll: true });
  }

  function zoomTo(name) {
    current = name;
    LAYERS.forEach(n => clusters.append(n));
    raise(GROUPS[name].node);
    document.body.classList.add('zoomed');
    for (const [n, g] of Object.entries(GROUPS)) {
      for (const e of [g.node, g.tag]) e.classList.toggle('current', n === name);
      g.node.setAttribute('tabindex', n === name ? 0 : -1);
    }
    const i = ORDER.indexOf(name);
    nameOut.textContent = NAMES[name];
    noteOut.textContent = NOTES[name] || '';
    prev.disabled = i === 0;
    next.disabled = i === ORDER.length - 1;
    bar.inert = false;
    aim(true);
  }

  function zoomOut() {
    if (!current) return;
    const g = GROUPS[current], b = g.box, before = view.scrollLeft;
    current = null;
    document.body.classList.remove('zoomed');
    for (const o of Object.values(GROUPS)) { o.node.classList.remove('current'); o.tag.classList.remove('current'); clusters.append(o.node); o.node.setAttribute('tabindex', 0); }
    for (const p of PIECES) if (p.group === g.node.id) document.getElementById(p.name).parentNode.append(document.getElementById(p.name)); // original stacking
    bar.inert = true;
    // On narrow screens, land on the part of the year you were looking at.
    const m = new DOMMatrix(getComputedStyle(camera).transform);
    view.scrollLeft = b.x + b.w / 2 - view.clientWidth / 2;
    setCamera(m.e + view.scrollLeft - before, m.f, m.a, false);
    aim(true);
    g.node.focus({ preventScroll: true });
  }

  const step = d => { const n = ORDER[ORDER.indexOf(current) + d]; if (current && n) zoomTo(n); };

  view.addEventListener('click', e => {
    const m = e.target.closest('.moment');
    if (!m) zoomOut();
    else if (m.dataset.moment !== current) zoomTo(m.dataset.moment);
    else { // already zoomed in: bring the clicked piece to the front
      const piece = e.target.closest('.piece');
      if (piece) piece.parentNode.append(piece);
    }
  });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  document.getElementById('whole').addEventListener('click', zoomOut);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') zoomOut();
    else if (current && e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (current && e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('moment')) { e.preventDefault(); zoomTo(e.target.id); }
  });
  document.fonts.ready.then(layout); // label widths settle once the font arrives

  new ResizeObserver(layout).observe(view);
  layout();
}
