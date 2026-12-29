{
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const S = window.SITE, clamp = (v) => Math.min(1, Math.max(0, v));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rupee = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  const store = { get() { try { return JSON.parse(sessionStorage.getItem('draft')) || {}; } catch { return {}; } }, set(v) { try { sessionStorage.setItem('draft', JSON.stringify({ ...store.get(), ...v })); } catch {} } };
  const progress = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  const goTo = (el, p) => scrollTo({ top: el.offsetTop + p * (el.offsetHeight - innerHeight), behavior: calm ? 'auto' : 'smooth' });
  const onScroll = (fn) => { let q = false; const go = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); fn(); };
  // Each block below runs only on pages that contain its section.

  // ---------- hero ----------
  if ($('#home')) {
  const hero = $('#home'), stage = $('.stage', hero), copies = $$('.copy', hero), stops = $$('#stages button'), bar = $('#stagebar');
  const from = [0, .13, .285, .475, .635, .82, 1.001]; // where each stage begins in the rendered sequence
  const film = Hero.start($('#scene'));
  stops.forEach((b, i) => { b.onclick = () => goTo(hero, [0, .22, .4, .55, .755, 1][i]); });
  addEventListener('resize', () => film.resize());
  onScroll(() => {
    const p = progress(hero); let i = 0; while (p >= from[i + 1]) i++;
    film.set(p); film.visible(hero.getBoundingClientRect().bottom > 0);
    copies.forEach((c, k) => { c.classList.toggle('on', k === i); c.inert = k !== i; });
    stops.forEach((b, k) => { b.classList.toggle('done', k <= i); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    bar.style.transform = `scaleX(${clamp((i + (p - from[i]) / (from[i + 1] - from[i])) / 6)})`;
    stage.classList.toggle('moved', p > .02);
  });
  window.__film = film;
  }

  // ---------- brands ----------
  if ($('#brandlist')) {
    const list = S.brands.length ? S.brands : Array(6).fill(null);
    $('#brandlist').innerHTML = list.map((b) => !b ? '<li class="empty">Client logo</li>' : b.logo ? `<li><img src="${esc(b.logo)}" alt="${esc(b.name)}"></li>` : `<li>${b.mark ? `<img src="${esc(b.mark)}" alt="">` : ''}<span>${esc(b.name)}</span></li>`).join('');
    $('#brands .note').hidden = S.brands.length > 0 && !S.brands.some((b) => b.sample);
  }

  // ---------- plans ----------
  // The four plans as a list; the chosen one shows its room and materials beside it.
  if ($('#planlist')) {
    $('#planlist').innerHTML = `<div id="planpick" role="group" aria-label="Choose a plan">${S.plans.map((p, i) => `<button type="button" data-k="${i}"><span><b>${esc(p.name)}</b>${p.badge ? `<em>${esc(p.badge)}</em>` : ''}<small>${esc(p.forWho)}</small></span><span class="rate"><b>₹${rupee.format(p.rate)}</b><small>per sq ft</small></span></button>`).join('')}</div>`
      + `<div id="planshow"><div id="planroom">${S.plans.map((p) => `<img src="images/${esc(p.photo)}.jpg" alt="" loading="lazy">`).join('')}</div><div aria-live="polite"><h3></h3><dl></dl></div><a class="btn" href="#estimate"></a></div>`;
    const pick = (k) => {
      const p = S.plans[k], go = $('#planshow .btn');
      $$('#planpick button').forEach((x, i) => x.setAttribute('aria-pressed', i === k));
      $$('#planroom img').forEach((x, i) => x.classList.toggle('on', i === k));
      $('#planshow h3').textContent = `What the ${p.name} plan includes`;
      $('#planshow dl').innerHTML = p.items.map((t, i) => `<div><dt>${esc(S.planLines[i] || '')}</dt><dd>${esc(t)}</dd></div>`).join('');
      go.textContent = `Estimate with ${p.name}`; go.dataset.plan = k;
    };
    $('#planpick').onclick = (e) => { const x = e.target.closest('button'); if (x) pick(+x.dataset.k); };
    pick(Math.max(0, S.plans.findIndex((p) => p.badge)));
  }

  // ---------- process ----------
  // Numbered stops. Choosing one shows the house at that phase with its steps beside it.
  if ($('.phases')) {
    // Phase, its photo, then each step with the check that closes it.
    const phases = [
      ['Base', 'stage-base', [['Survey and soil test', 'You get a site report and soil bearing value'], ['Design and approvals', 'You sign off drawings before any digging'], ['Excavation and footings', 'Steel is checked against the drawing before each pour'], ['Plinth and damp proofing', 'Levels are checked at every corner']]],
      ['Structure', 'stage-structure', [['Columns, beams and slabs', 'Concrete cubes are tested at 7 and 28 days'], ['Brickwork', 'Walls are checked for line, level and plumb']]],
      ['Services and plaster', 'stage-walls', [['Electrical and plumbing', 'Pipes are pressure tested before plastering'], ['Plaster and waterproofing', 'Wet areas are flooded and watched for leaks']]],
      ['Finishing', 'stage-ready', [['Flooring, doors and windows', 'Every tile is tapped to find hollow spots'], ['Paint, kitchen and fittings', 'You approve colour patches on the real wall'], ['Snag list and handover', 'You receive drawings, warranties and manuals']]],
    ];
$('.dots').innerHTML = phases.map(([name], i) => `<button type="button" data-k="${i}" aria-pressed="${!i}"><i>${i + 1}</i>${name}</button>`).join('');
    $('.phases').innerHTML = phases.map(([name, shot, steps], i) => `<div class="phase" ${i ? 'hidden' : ''}><img src="images/${shot}.jpg" alt="The house at the end of this phase"><div><h3>${name}</h3><ol>${steps.map(([t, c]) => `<li><b>${t}</b>${c}</li>`).join('')}</ol></div></div>`).join('');
    $('.dots').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; $$('.dots button').forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.phase').forEach((x, i) => { x.hidden = i !== +b.dataset.k; }); };
  }

  // ---------- the plans side by side, on the Services page ----------
  if ($('.packs')) {
    const icons = ['M8 42V22l16-13 16 13v20zM20 42V30h8v12', 'M9 42V8h30v34zM9 25h30M16 14h6v5h-6zM27 14h6v5h-6zM20 42V32h8v10', 'M6 42V24h16v18M22 42V9h20v33zM28 16h8M28 23h8M28 42V31h8v11M4 24h20', 'M5 42V26h15v16M20 42V7h23v35zM20 18h23M26 12h11M26 42V27h11v15M3 26h17M9 32h6v10'];
    $('.packs').innerHTML = S.plans.map((p, i) => `<article class="pack${p.badge ? ' best' : ''}">${p.badge ? `<em>${esc(p.badge)}</em>` : ''}<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${icons[i % icons.length]}"/></svg><h3>${esc(p.name)}</h3><p>${esc(p.forWho)}</p><p class="rate"><b>₹${p.rate.toLocaleString('en-IN')}</b> per sq ft</p><ul>${p.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="cost-estimator.html" data-take="${i}">Estimate with ${esc(p.name)}</a></article>`).join('');
    // The chosen plan is already picked when the cost estimator opens.
    $('.packs').onclick = (e) => { const go = e.target.closest('[data-take]'); if (go) store.set({ plan: +go.dataset.take }); };
  }

  // ---------- guarantee ----------
  // The first three covers are drawn on the house: structure, roof, then doors and fittings. The fourth sits below.
  if ($('#covers')) {
    const text = ([n, t, d]) => [`<b>${esc(n)}</b>`, `<h3>${esc(t)}</h3><p>${esc(d)}</p>`], [first, roof, rest, person] = S.guarantee.map(text);
    $('#covers').innerHTML = `<div class="cover"><div class="house"><img src="images/rising/home.webp" width="1800" height="756" alt="A finished two-storey house"><svg viewBox="0 0 1800 756" aria-hidden="true"><path d="M-95 610H640M1390 262L1560 115H1895M1485 640H1895"/><circle cx="640" cy="610" r="17"/><circle cx="1390" cy="262" r="17"/><circle cx="1485" cy="640" r="17"/></svg></div>${[first, roof, rest].map((x) => `<article>${x.join('')}</article>`).join('')}</div>${person ? `<div class="helper">${person[0]}<div>${person[1]}</div><a class="btn" href="contact.html">Contact us</a></div>` : ''}`;
  }

  // ---------- the build, stage by stage ----------
  if ($('#track')) {
    const list = S.milestones, box = $('#growth'), n = list.length;
    // Moments from the opening animation, one for each stage.
    const moments = ['000', '034', '048', '060', '066', '072', '078', '120'];
    box.style.setProperty('--n', n);
    box.innerHTML = '<ol>' + list.map(([t, share], i) => `<li style="--i:${i}"><img src="frames/desktop/${moments[Math.min(i, moments.length - 1)]}.webp" alt="" loading="lazy"><h3>${esc(t)}</h3><p>${share}%</p></li>`).join('') + '</ol>';
    // The first time it comes into view the columns rise one after another.
    if (!calm) { box.classList.add('waits'); new IntersectionObserver(([e], me) => { if (e.isIntersecting) { me.disconnect(); box.classList.remove('waits'); } }, { rootMargin: '0px 0px -30% 0px' }).observe(box); }
  }

  // ---------- testimonials ----------
  // Three reviews show at once. The gold bar on the middle one fills up, then the column moves on by one.
  if ($('#words')) {
    const all = S.testimonials, box = $('#testimonials'), words = $('#words');
    box.hidden = !all.length;
    const outline = '<svg class="who" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="33" r="15"/><path d="M12 84c1-20 13-30 30-30s29 10 30 30z"/></svg>';
    const ring = []; while (all.length && ring.length < 5) ring.push(...all);
    words.innerHTML = ring.map((t) => `<figure>${t.photo ? `<img src="${esc(t.photo)}" alt="">` : outline}<div><figcaption><b>${esc(t.name)}</b> ${esc(t.place)}</figcaption><blockquote>${esc(t.words)}</blockquote></div><svg class="marks" viewBox="0 0 96 76" aria-hidden="true"><path d="M40 0v14C28 16 22 24 22 36h18v40H0V40C0 16 14 2 40 0zM96 0v14C84 16 78 24 78 36h18v40H56V40C56 16 70 2 96 0z"/></svg></figure>`).join('');
    const cards = $$('figure', words), n = cards.length;
    let at = 0, held = false, seen = false;
    const place = (k) => { const d = (((k - at) % n) + n) % n; return d > n / 2 ? d - n : d; };
    const run = () => box.classList.toggle('run', !held && seen);
    const show = (k) => { at = (k + n) % n; cards.forEach((x, i) => { const d = place(i); x.style.setProperty('--d', d); x.classList.toggle('on', !d); x.classList.toggle('off', Math.abs(d) > 1); x.setAttribute('aria-hidden', d !== 0); }); };
    // It waits while someone points at it, touches it or moves through it with the keyboard.
    words.onkeydown = (e) => { const by = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (by) { e.preventDefault(); show(at + by); } };
    words.addEventListener('focus', () => { held = true; run(); }); words.addEventListener('blur', () => { held = false; run(); });
    cards.forEach((x, i) => { x.onclick = () => show(i); });
    words.addEventListener('animationend', (e) => { if (e.animationName === 'fill') show(at + 1); });
    words.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { held = true; run(); } });
    words.addEventListener('pointerleave', () => { held = false; run(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .3 }).observe(words);
    if (n) { show(0); run(); }
  }

  // ---------- services ----------
  $$('[data-type]').forEach((x) => { x.onclick = () => store.set({ fields: { ...store.get().fields, 'visit-type': x.dataset.type } }); });

  // ---------- questions ----------
  $$('[data-faqs]').forEach((el) => { el.innerHTML = S.faqs.slice(0, +el.dataset.faqs || undefined).map(([q, a], i) => `<details name="faq" ${i || el.closest('.qa') ? '' : 'open'}><summary><span>${esc(q)}</span></summary><p>${esc(a)}</p></details>`).join(''); });

  // The Help page: the search box narrows the list of questions.
  if ($('#answers')) {
    const ask = $('#ask'), wide = matchMedia('(min-width:1001px)');
    const list = () => {
      const words = ask.value.toLowerCase().split(/\s+/).filter(Boolean);
      const found = S.faqs.filter(([q, a, t]) => words.every((w) => `${q} ${a} ${t}`.toLowerCase().includes(w)));
      // Read out by screen readers only.
      $('#found').textContent = found.length === 1 ? '1 question' : `${found.length} questions`;
      // Two separate columns on a wide screen, so opening one answer never moves the questions beside it.
      const card = ([q, a]) => `<details name="faq"><summary><span>${esc(q)}</span></summary><p>${esc(a)}</p></details>`;
      const half = Math.ceil(found.length / 2), cols = wide.matches ? [found.slice(0, half), found.slice(half)] : [found];
      $('#answers').innerHTML = found.length ? cols.map((c) => `<div class="col" data-faqs="0">${c.map(card).join('')}</div>`).join('') : '<p class="none">No question matches that. Try a shorter word, or call us and ask.</p>';
    };
    ask.oninput = list; wide.onchange = list; list();
  }

  // ---------- major projects ----------
  // The same rising columns as the milestones, here filled with the photo.
  if ($('#wall')) {
    const list = S.projects, wall = $('#wall');
    wall.style.setProperty('--n', list.length);
    wall.innerHTML = list.map((p, i) => `<li style="--i:${i}"><div class="pic"><img src="images/${esc(p.photo)}.jpg" alt="" loading="lazy"></div><h3>${esc(p.title)}</h3><p>${esc(p.place)}</p><p class="big-as">${esc(p.size)}</p></li>`).join('');
    if (!calm) { wall.classList.add('waits'); new IntersectionObserver(([e], me) => { if (e.isIntersecting) { me.disconnect(); wall.classList.remove('waits'); } }, { rootMargin: '0px 0px -30% 0px' }).observe(wall); }
  }

  // ---------- project types ----------
  if ($('#homes')) {
    const types = [
      ['residential', 'white', 'Residential', 'Independent houses and duplexes'],
      ['commercial', 'office', 'Commercial', 'Offices, shops, clinics and warehouses'],
      ['villas', 'villa', 'Villas', 'Large plots, pools and gardens'],
      ['apartments', 'apartment', 'Apartments', 'Builder floors and small blocks'],
    ];
    $('#homes').innerHTML = types.map(([id, f, t, d]) => `<button type="button" id="${id}"><img src="images/${f}.jpg" alt=""><span><b>${t}</b><i>${d}</i></span></button>`).join('');
    const panels = $$('#homes button');
    const openType = (b) => panels.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    panels.forEach((b) => { b.onclick = b.onfocus = () => openType(b); b.onpointerenter = (e) => { if (e.pointerType === 'mouse') openType(b); }; });
    const fromHash = () => { const b = panels.find((x) => '#' + x.id === location.hash); openType(b || panels[0]); if (b) $('#homes').scrollIntoView(); };
    addEventListener('hashchange', fromHash); fromHash();
  }

  // ---------- walk through a finished home ----------
  if ($('#inside')) {
  const rooms = [
    ['Entrance', 'hall', 'Come in and look around', 'Keep scrolling to walk through a finished home, one doorway at a time.'],
    ['Living', 'living', 'The living room', 'Lime-washed walls, woven pendants and light from two sides.'],
    ['Kitchen', 'kitchen', 'The kitchen', 'A stone island set to your height, with sockets and lights where you cook.'],
    ['Dining', 'dining', 'The dining room', 'Room for eight, close to the kitchen and open to the garden.'],
    ['Bedroom', 'bedroom', 'The bedroom', 'Quiet walls, soft lighting and storage built into the plan.'],
    ['Bathroom', 'bath', 'The bathroom', 'Waterproofed and flood tested before a single tile goes down.'],
  ];
  $('#rooms').innerHTML = rooms.map(([, f], i) => `<div><img src="images/${f}.jpg" alt="" ${i > 1 ? 'loading="lazy"' : ''}></div>`).join('');
  $('#roomcopy').innerHTML = rooms.map(([, , t, d], i) => `<div>${i ? `<h3>${t}</h3>` : `<h2>${t}</h2>`}<p>${d}</p></div>`).join('');
  $('#roomnav').innerHTML = rooms.map(([n]) => `<button type="button">${n}</button>`).join('');
  const tour = $('#inside'), doors = $$('#rooms div'), roomCopy = $$('#roomcopy > div'), roomBtns = $$('#roomnav button');
  roomBtns.forEach((b, i) => { b.onclick = () => goTo(tour, (i + .4) / rooms.length); });
  onScroll(() => {
    // Each next room starts as a doorway in the middle of the current one and opens to fill the screen.
    const f = progress(tour) * rooms.length, r = Math.min(rooms.length - 1, Math.floor(f + .15));
    doors.forEach((d, k) => {
      const o = k ? clamp((f - k + .4) / .4) : 1, e = o * o * (3 - 2 * o), out = clamp(f - k - .6 + (k === rooms.length - 1 ? -1 : 0)) / .4;
      d.style.visibility = o > 0 ? 'visible' : 'hidden';
      d.style.clipPath = e < 1 ? `inset(${(1 - e) * 32}% ${(1 - e) * 44}% ${(1 - e) * 22}%)` : 'none';
      d.style.opacity = clamp(o * 5);
      d.firstChild.style.transform = calm ? 'none' : `scale(${1.12 - .12 * e + .35 * clamp(out)})`;
    });
    roomCopy.forEach((c, k) => c.classList.toggle('on', k === r));
    roomBtns.forEach((b, k) => { k === r ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  });
  }

  // ---------- milestones ----------
  if ($('#stones')) {
    const shots = ['dusk', 'stage-base', 'rebar', 'stage-structure', 'frame', 'stage-walls', 'stage-finishing', 'stage-ready'];
    let paid = 0;
    $('#stones').innerHTML = S.milestones.map(([t, share, d], i) => { paid += share; return `<li><img src="images/${shots[i % shots.length]}.jpg" alt="" loading="lazy"><div><h2>${esc(t)}</h2><p>${esc(d)}</p></div><div class="pay"><b>${share}%</b><p>due now, ${paid}% paid in total</p></div></li>`; }).join('');
  }

  // ---------- estimate ----------
  // The same sheet we fill in by hand: area x package rate for each floor, plus miscellaneous.
  if ($('#estimate')) {
    const names = ['Ground floor', 'First floor', 'Second floor', 'Third floor', 'Fourth floor'], LOW = 100, HIGH = 20000;
    const split = Object.entries(S.split), saved = store.get(), hint = $('#est-hint');
    const cash = (n) => `₹${rupee.format(n)}`, digits = (x) => +x.value.replace(/[^\d.]/g, '') || 0;
    let first = S.plans.findIndex((p) => p.badge); if (first < 0) first = 0;
    // A package chosen on the Services page is used for every floor.
    const start = names.map((_, i) => { const [a, k] = saved.sheet?.[i] || [i < 2 ? 1200 : 0, first], plan = saved.plan ?? k; return [a, S.plans[plan] ? plan : first]; });
    const cell = (label, html, extra = '') => `<td role="cell" data-label="${label}"${extra}>${html}</td>`;
    $('#est-rows').innerHTML = names.map((n, i) => `<tr role="row"><td role="cell">${i + 1}</td><th role="rowheader" scope="row">${n}</th>`
      + cell('Area', `<span class="typed"><input class="area" type="text" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="0" value="${start[i][0] ? rupee.format(start[i][0]) : ''}" aria-label="${n}, area in sq ft" aria-describedby="est-hint"><span>sq ft</span></span>`)
      + cell('Package', `<select aria-label="${n}, package">${S.plans.map((p, k) => `<option value="${k}" ${k === start[i][1] ? 'selected' : ''}>${esc(p.name)}, ₹${rupee.format(p.rate)}</option>`).join('')}</select>`)
      + cell('Total', '', ' class="due"') + '</tr>').join('')
      + `<tr role="row" class="misc"><td role="cell">${names.length + 1}</td><th role="rowheader" scope="row">Miscellaneous</th><td role="cell" colspan="2">Compound wall, sump, lift or other extras</td>` + cell('Total', `<span class="typed"><span>₹</span><input id="est-misc" type="text" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="0" value="${saved.misc ? rupee.format(saved.misc) : ''}" aria-label="Miscellaneous, amount in rupees"></span>`) + '</tr>';
    $('#est-out').innerHTML = [...split, ['Miscellaneous', 0]].map(([k]) => `<li><span>${esc(k)}</span><b></b><i><u></u></i></li>`).join('');
    const rows = $$('#est-rows tr:not(.misc)'), misc = $('#est-misc'), bars = $$('#est-out li');
    let said = '';
    const estimate = () => {
      let built = 0, work = 0, wrong = ''; const lines = [], sheet = [];
      rows.forEach((r, i) => {
        const x = $('.area', r), k = +$('select', r).value, p = S.plans[k], n = digits(x), good = !n || (n >= LOW && n <= HIGH), cost = good ? n * p.rate : 0;
        if (!good) wrong = `${names[i]}: enter an area from ${LOW} to ${rupee.format(HIGH)} sq ft.`;
        x.setAttribute('aria-invalid', !good); r.classList.toggle('unbuilt', !cost);
        $('.due', r).textContent = cost ? cash(cost) : '–';
        if (cost) { built += n; work += cost; lines.push(`${names[i]} ${rupee.format(n)} sq ft (${p.name})`); }
        sheet.push([good ? n : 0, k]);
      });
      const extra = Math.round(digits(misc)), total = work + extra;
      hint.textContent = wrong;
      $('#est-built').textContent = `${rupee.format(built)} sq ft`;
      $('#est-total').textContent = $('#est-foot').textContent = cash(total);
      [...split.map(([, v]) => work * v / 100), extra].forEach((n, i) => { $('b', bars[i]).textContent = cash(n); $('u', bars[i]).style.width = `${total ? n / total * 100 : 0}%`; });
      if (extra) lines.push(`Miscellaneous ${cash(extra)}`);
      said = total ? `${lines.join(', ')}. Tentative total ${cash(total)}.` : '';
      store.set({ sheet, misc: extra, plan: null });
    };
    $('#estimate').addEventListener('input', estimate);
    $$('#est-rows input').forEach((x) => x.addEventListener('blur', () => { x.value = digits(x) ? rupee.format(digits(x)) : ''; }));
    $$('[data-plan]').forEach((a) => a.addEventListener('click', () => { rows.forEach((r) => { $('select', r).value = a.dataset.plan; }); estimate(); }));
    // With a WhatsApp number in config.js the button opens a chat with the calculation written in. Without one it opens the site visit form.
    const use = $('#est-use');
    if (S.whatsapp) { use.textContent = 'Get full quote on WhatsApp'; use.target = '_blank'; use.rel = 'noopener'; }
    use.onclick = () => { if (S.whatsapp) use.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(`Please send me a full quotation. ${said}`)}`; else store.set({ note: said }); };
    estimate();
  }

  // ---------- site visit form ----------
  if ($('#visit')) {
  const form = $('#visit'), sent = $('#ready');
  // The plot starts empty. Each of the three answers adds a stage, and the ready request finishes the home.
  const build = () => { const done = form.classList.contains('sent') ? 4 : ['name', 'place', 'phone'].filter((id) => { const x = $('#visit-' + id); return x.value.trim() && x.checkValidity(); }).length; $$('#site img').forEach((x, i) => x.classList.toggle('up', i === done)); };
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = (id) => $('#visit-' + id).value.trim();
    const text = [`Site visit request for ${S.name} ${S.tagline}`, `Name: ${v('name')}`, `Phone: ${v('phone')}`, `Project: ${v('type')}`, v('place') && `Plot location: ${v('place')}`, v('note') && `Notes: ${v('note')}`].filter(Boolean).join('\n');
    $('#ready-text').textContent = text;
    $('#ready-mail').href = `mailto:${S.email}?subject=${encodeURIComponent('Site visit request')}&body=${encodeURIComponent(text)}`;
    const wa = $('#ready-wa'); wa.hidden = !S.whatsapp; wa.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
    form.classList.add('sent'); sent.hidden = false; sent.focus({ preventScroll: innerWidth > 1000 }); build();
  };
  $('#ready-edit').onclick = () => { form.classList.remove('sent'); sent.hidden = true; build(); $('#visit-name').focus(); };
  $('#ready-copy').onclick = async (e) => { try { await navigator.clipboard.writeText($('#ready-text').textContent); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select the text to copy it'; } };
  // Keep what was typed if the page reloads in this tab, and bring in the note from the cost estimator.
  const fields = $$('#visit input, #visit textarea, #visit select'), saved = store.get();
  fields.forEach((x) => { const v = saved.fields?.[x.id]; if (v) x.value = v; });
  if (saved.note) { $('#visit-note').value = saved.note; store.set({ note: '' }); }
  const keep = () => store.set({ fields: Object.fromEntries(fields.map((x) => [x.id, x.value])) });
  form.addEventListener('input', () => { keep(); build(); }); keep(); build();
  }

  // ---------- gallery ----------
  if ($('#mosaic')) {
  const gallery = [['stage-ready', 'Finished house with pool at sunset'], ['lounge', 'Lounge with a round mirror and plants'], ['kitchen2', 'Dark green kitchen'], ['arches', 'Living room with arched windows'], ['dusk', 'Stone and timber house at dusk'], ['bath', 'White bathroom with a freestanding bath'], ['glass', 'Glass-fronted house in the evening'], ['bedroom', 'Bedroom with a red painting'], ['poolhouse', 'Single-storey house beside a pool']];
  $('#mosaic').innerHTML = gallery.map(([f, t], i) => `<button type="button" data-i="${i}" aria-label="Open photo: ${t}"><img src="images/${f}.jpg" alt="${t}" loading="lazy"></button>`).join('');
  const box = $('#lightbox'); let at = 0;
  const show = (i) => { at = (i + gallery.length) % gallery.length; const im = $('img', box); im.src = `images/${gallery[at][0]}.jpg`; im.alt = gallery[at][1]; $('p', box).textContent = gallery[at][1]; };
  $('#mosaic').onclick = (e) => { const b = e.target.closest('button'); if (b) { show(+b.dataset.i); box.showModal(); } };
  $('#prev').onclick = () => show(at - 1); $('#next').onclick = () => show(at + 1); $('#close').onclick = () => box.close();
  box.onclick = (e) => { if (e.target === box) box.close(); };
  box.onkeydown = (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
  }


  // ---------- one section, one screen ----------
  // On a computer each landing section is scaled a little so it fills the space under the menu without running past it.
  const screens = $$('#who,#track,#plans,#process,#guarantee,#testimonials,#estimate,#faqs.qa,#map,#construction,#packages');
  if (screens.length) {
    const wide = matchMedia('(min-width:1001px)');
    let width = 0, height = 0;
    const fit = () => {
      if (innerWidth === width && innerHeight === height) return;
      width = innerWidth; height = innerHeight;
      const room = innerHeight - $('header').offsetHeight;
      screens.forEach((s) => {
        // The questions are measured with the longest answer open, so opening one never pushes the section past the screen.
        const ask = s.matches('.qa') && wide.matches; s.classList.toggle('sizing', ask || (s.id === 'process' && wide.matches));
        s.style.zoom = ''; s.style.setProperty('--z', 1); s.style.minHeight = '0';
        if (!wide.matches) { s.style.minHeight = ''; return; }
        const most = Math.max(1, Math.min(1.25, innerWidth / 1300));
        let z = Math.min(most, room / s.offsetHeight);
        // Scaling changes the line breaks, so check the result and trim once more if needed.
        for (let k = 0; k < 4; k++) { z = Math.max(.78, z); s.style.zoom = z; s.style.setProperty('--z', z); const h = s.getBoundingClientRect().height; if (h <= room + 1) break; z *= room / h; }
        s.style.minHeight = `${room / z}px`; s.classList.remove('sizing');
      });
    };
    fit(); addEventListener('resize', fit);
    // Web fonts change the heights, so measure again once they arrive, and return to a linked section if the page was opened on one.
    const again = () => { width = 0; fit(); if (location.hash.length > 1 && !moved) document.getElementById(location.hash.slice(1))?.scrollIntoView(); };
    let moved = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((v) => addEventListener(v, () => { moved = true; }, { once: true, passive: true }));
    document.fonts.ready.then(again); addEventListener('load', again);
  }
  // ---------- gentle entrance ----------
  // Blocks below the first screen rise into place once. Without script, or with reduced motion, they are simply there.
  if (!calm) {
    const seen = new IntersectionObserver((list) => list.filter((e) => e.isIntersecting).forEach((e) => { seen.unobserve(e.target); e.target.classList.add('risen'); }), { rootMargin: '0px 0px -8% 0px' });
    $$('.say,.does,.hero-man,.tell,.lede,#brandlist,#planlist,.six,.core,.packs,.whys,.phases,.versus,#covers,.vows,#words,.duo,[data-faqs],.cta,.story,#mosaic').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rise'); el.addEventListener('transitionend', (e) => { if (e.target === el && e.propertyName === 'transform') el.classList.remove('rise', 'risen'); });
      seen.observe(el);
    });
  }
  // Sections above are filled in by script, so go to the linked one again now that heights are final.
  if (location.hash.length > 1 && !$('#homes')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
