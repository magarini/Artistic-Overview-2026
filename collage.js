{
  // The part of the original board that fills the screen.
  const AREA = { x: 30, y: 15, w: 1670, h: 862 };

  // Each group hangs from its own dot on the line.
  // from: its top left corner on the original board. to: where that corner goes now. grow: size against the original.
  // dot: its point on the line. label: [x, y, month, words, anchor]. Dot and label move with the group.
  // Later groups lie on top of earlier ones where they overlap.
  const GROUPS = {
    breathing:    { from: [64, 439], to: [14, 388], grow: 1.15, dot: [352, 351], label: [339, 357, 'end'] },
    folder:       { from: [3100, 100], to: [349, 440], grow: 1, dot: [336, 408], label: [349, 413] },
    april:        { from: [165, 606], to: [14, 604], grow: 1.4, dot: [424, 585], label: [402, 591, 'end'] },
    illustration: { from: [353, 392], to: [465, 332], grow: 1.7, dot: [447, 325], label: [460, 331] },
    internet:     { from: [621, 95], to: [456, 26], grow: 1.6, dot: [545, 301], label: [555, 275] },
    august:       { from: [2000, 100], to: [928, 48], grow: 1.05, dot: [1288, 303], label: [1278, 275, 'end'] },
    school:       { from: [2900, 100], to: [1000, 317], grow: 1, dot: [982, 308], label: [1094, 346] },
    november:     { from: [1065, 276], to: [1262, 26], grow: 1.4, dot: [1675, 404], label: [1662, 410, 'end'] },
    december:     { from: [1500, 100], to: [1412, 52], grow: 1.04, dot: [1680, 35], label: [1667, 41, 'end'] },
    september:    { from: [731, 300], to: [862, 450], grow: 1.25, dot: [850, 425], label: [863, 431] },
    mozilla:      { from: [940, 701], to: [1366, 656], grow: 1.4, dot: [1675, 618], label: [1662, 624, 'end'] },
    october:      { from: [665, 648], to: [846, 716], grow: 1.5, dot: [846, 690], label: [859, 696] },
    february:     { from: [422, 652], to: [14, 153], grow: .9, dot: [350, 122], label: [18, 128] }
  };
  // Pieces given their own place inside a group: top left corner, same units as `to`.
  const PLACE = {
    'breathing-pixels': [14, 386], 'breathing-pixels-laptop': [123, 463], 'breathing-pixels-clouds': [14, 482],
    'long-live-the-web': [14, 604], 'local-network': [482, 676], 'workshop-people': [222, 614], 'workshop-table': [366, 668], 'global-network': [588, 748], 'workshop-pair': [240, 748],
    'girl-and-dog': [465, 372], 'egg-thought': [514, 344], 'its-time': [548, 352], 'who-is-hungry': [652, 340], 'lizard-dancer': [740, 338], 'im-not-afraid': [465, 500], 'on-the-bench': [804, 488], 'fire-horse': [834, 332],
    'red-shelter': [570, 505], 'fishing-rod': [798, 600], 'leaping-dogs': [704, 498], 'red-tangle': [704, 560], 'under-water': [574, 592], 'all-day-sitting': [688, 622],
    'how-to-navigate': [862, 447], 'local-group-poster': [1022, 448], 'game-shelter': [1106, 458], 'player-headphones': [1226, 450], 'playground': [1348, 449],
    'players-pair': [866, 562], 'game-devil-card': [998, 582], 'game-sun-card': [1122, 565], 'game-support-system': [1184, 566], 'game-showcase': [1286, 562], 'game-magenta-rain': [1396, 562],
    'ai-confession': [1518, 452],
    'hello-stranger': [846, 716], 'day-wheel': [1252, 722], 'artist-worker': [848, 804], 'colour-wheel': [1140, 780],
    'time-left': [1016, 718], 'new-plan': [1150, 718], 'blob': [984, 784], 'game-plans': [1290, 778],
    'are-websites-dead': [456, 26], 'platforms-notes': [587.56, 26], 'digital-world': [828.6, 60.96], 'future-interface': [747.64, 27.84], 'anti-ux-map': [760.52, 94.08], 'ai-panic-text': [801, 121.68], 'token-text': [762.36, 180.56],
    'reverse-centaur': [924, 50], 'human-in-the-loop': [1035, 48], 'accountability-sink': [1140, 60],
    'take-back-the-time': [1266, 26], 'workshop-above': [1280, 188], 'workshop-room': [1488, 201],
    'drawing-together': [1318, 279], 'box-head': [1474, 274], 'workshop-text': [1564, 270],
    'pillow-chair': [1412, 52], 'pillow-paw': [1514, 68]
  };
  // The timeline: one wave from February (top left) to December (top right).
  // A name is that group's dot; the points between only shape the curve,
  // and move with a group when they start with its name.
  const LINE = ['february', [366, 230], 'breathing', 'folder', ['folder', 334, 488], ['april', 372, 552], 'april', [467, 490], [465, 400], 'illustration', 'internet', ['internet', 620, 306], ['internet', 860, 306], 'school', ['august', 1110, 309], 'august', ['school', 1288, 356], ['school', 1200, 400], ['school', 1000, 408], 'september', [838, 570], 'october', [885, 792], [1080, 806], [1330, 780], [1560, 735], 'mozilla', [1688, 520], 'november', ['december', 1690, 220], 'december'];

  // Month, title and type of every moment, in the order the line passes them;
  // previous and next follow this. An empty month gives a smaller dot and no date.
  const ENTRIES = {
    february: ['February 2026', 'Magic the gathering of self', 'card design'],
    breathing: ['March 2026', 'Breathing Pixels', 'interactive poems'],
    folder: ['', 'Common folder', 'love letters'],
    april: ['April 2026', 'Long Live the Web', 'workshop'],
    illustration: ['', 'Focus on illustration', 'online course'],
    internet: ['July 2026', 'Worrying about the internet', 'writing & mapping'],
    school: ['', 'LAN Party Summer School', 'webinar series'],
    august: ['August 2026', 'The Reverse Centaur’s Guide', 'book'],
    september: ['September 2026', 'Falling from Clouds', 'game showcase'],
    october: ['October 2026', 'Eight Hours', 'net art'],
    mozilla: ['', 'Mozilla Festival', 'festival visit'],
    november: ['November 2026', 'Take Back the Time', 'workshop'],
    december: ['December 2026', 'Pillow for a friend', 'handmade gift']
  };
  const NAMES = Object.fromEntries(Object.entries(ENTRIES).map(([k, [month, title, type]]) => [k, `${month ? month + ', ' : ''}${title} (${type})`]));
  // A sentence shown under the name when zoomed in.
  const NOTES = {
    february: 'Creating my own MTG cards from my inner demons & healing process.',
    breathing: 'A collection of interactive poems you explore with the position of your nose. An older piece, now published in re-mediate litmag.',
    folder: 'Excerpts from a writing archive I share with Ioanna Koutava. Our first public collaborative project, published in March on everyone is a girl, as part of the Love-letters collection curated by Jess Hewett.',
    april: 'Something is wrong with the internet & we all feel it. A three-day collective manifesto & workshop we cohosted as Klif with Iliana Papadopoulou & Alexandra Olympia Peristeraki, supported by SOFTER, to name that feeling together, map our digital lives, draft the principles we refuse to live without online & build webpages from scratch. Poster by SOFTER.',
    illustration: 'I made illustration a bigger part of my practice this year & let myself explore more.',
    internet: 'I tried to self-regulate my anxiety by writing & mapping the current state of the internet.',
    school: 'An online summer school about video game art that I attended.',
    august: 'I read The Reverse Centaur’s Guide to Life After AI by Cory Doctorow & felt a lot better about AI panic.',
    september: 'A first-person exploration game that follows a heroine’s journey through healing & self-discovery. Instead of defeating enemies, she looks for shelter, support & community. Shown at an exhibition with Local Group at Klif. Poster by Local Group.',
    october: 'A reflection on the struggles of a creative worker trying to create time for their own art, on existential anxiety & the nature of time & desire. In a series of episodes, free time is investigated, measured, optimized & deconstructed. I made it to satirize myself & gain some distance from my attempts to optimize my time.',
    mozilla: 'I attended the festival & got inspired by the people & organizations that participated.',
    november: 'How do we measure time & how do we experience it? An art workshop I facilitated at Klif about time & our own rhythms, for people who draw or haven’t in years. We drew, wrote & played with different materials to make the calendar of the future, or simply of 2027.',
    december: 'I made a pillow for a friend & tried to level up my pillow-making skills, with more complicated shapes & connections.'
  };
  // Pieces that can be opened online: a link shown when zoomed in.
  const LINKS = {
    breathing: ['Open Breathing Pixels', 'https://magarini.github.io/nosePoems/'],
    folder: ['Read Common folder', 'https://everyoneisagirl.substack.com/p/we-may-not-live-together-but-some'],
    april: ['Open Long Live the Web', 'https://long-live-the-web.github.io/weaving-webs-of-wonder/'],
    september: ['Open Falling from Clouds', 'https://magarini.itch.io/falling-from-clouds-11'],
    october: ['Open Eight Hours', 'https://magarini.github.io/EightHours/']
  };
  const ORDER = Object.keys(ENTRIES);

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
    const [month, title, type] = ENTRIES[name], anchor = g.label[2] || 'start';
    g.point = el('circle', { class: month ? 'dot' : 'dot small' }, dots);
    g.text = el('text', { 'text-anchor': anchor }, g.tag);
    if (month) el('tspan', { class: 'month' }, g.text).textContent = month;
    el('tspan', month ? { class: 'name', dx: 8 } : { class: 'name' }, g.text).textContent = title;
    el('tspan', { x: 0, dy: 16 }, g.text).textContent = type;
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
    stage.style.setProperty('--title', Math.max(18, 29 * fit) + 'px');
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
  const nameOut = document.getElementById('moment-name'), noteOut = document.getElementById('moment-note'), linkOut = document.getElementById('moment-link');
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
    const [words, url] = LINKS[name] || [];
    linkOut.hidden = !url;
    if (url) { linkOut.textContent = words + ' ↗'; linkOut.href = url; linkOut.setAttribute('aria-label', words + ' (new tab)'); }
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
