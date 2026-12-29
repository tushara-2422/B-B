/* The navbar and footer shared by every page. */
{
  const S = window.SITE, here = location.pathname.split('/').pop() || 'index.html';
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const company = [['Home', 'index.html'], ['Services', 'services.html'], ['Projects', 'projects.html'], ['Cost estimator', 'cost-estimator.html'], ['About us', 'about.html'], ['Help', 'help.html'], ['Milestones', 'milestones.html']];
  const links = (list) => list.map(([t, u]) => `<a href="${u}" ${u === here ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  const full = `${esc(S.name)} ${esc(S.tagline)}`;
  const logo = `<img src="images/logo-mark.png" width="242" height="136" alt=""><img src="images/logo-name.png" width="326" height="61" alt="${full}">`;

  document.querySelector('header').innerHTML = `<a class="logo" href="index.html">${logo}</a>
    <nav id="nav" aria-label="Main">${links(company)}<a class="btn" href="contact.html">Book a site visit</a></nav>
    <a class="btn book" href="contact.html">Book a site visit</a>
    <button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>`;

  const col = (title, list) => `<nav aria-label="${title}"><h2>${title}</h2>${links(list)}</nav>`;
  const social = Object.entries(S.social || {}).filter(([, u]) => u);
  document.querySelector('footer').innerHTML = `<div class="sky">
      <div class="last"><p class="motto">From bare land<br>to a finished home.</p>
        <form id="reach"><label for="reach-phone">Start with your phone number</label><p><input id="reach-phone" type="tel" autocomplete="tel" placeholder="Your phone number" required pattern="[0-9+\\s\\-]{7,}" title="Digits, spaces, + or -"><button class="btn dark">Continue</button></p></form></div>
      <div class="rising">${[["plot",1000,248],["base",1000,258],["frame",1100,494],["brick",1240,524],["home",1800,756]].map(([f, w, h]) => `<img src="images/rising/${f}.webp" width="${w}" height="${h}" alt="" loading="lazy">`).join('')}</div>
    </div>
    <div class="base"><div class="cols">
      <div class="call"><span class="sign"><img src="images/logo.png" width="326" height="220" alt="${full}" loading="lazy"></span><h2>Contact</h2><p class="big"><a data-tel>${esc(S.phone)}</a></p><p><a data-mail>${esc(S.email).replace('@', '<wbr>@')}</a></p><p>${esc(S.address)}</p><p>${esc(S.hours)}</p>${social.map(([n, u]) => `<p><a href="${esc(u)}">${esc(n)}</a></p>`).join('')}</div>
      ${col('Company', company)}
      ${col('Services', [['Construction', 'services.html#construction'], ['Planning', 'services.html#planning'], ['Cost packages', 'cost-estimator.html#plans'], ['Architecture', 'services.html#architecture']])}
      ${col('Types', [['Residential', 'projects.html#residential'], ['Commercial', 'projects.html#commercial'], ['Villas', 'projects.html#villas'], ['Apartments', 'projects.html#apartments']])}
    </div></div>`;
  // The number typed here is carried into the site visit form.
  document.getElementById('reach').onsubmit = (e) => {
    e.preventDefault();
    const phone = document.getElementById('reach-phone').value.trim();
    try { const d = JSON.parse(sessionStorage.getItem('draft')) || {}; sessionStorage.setItem('draft', JSON.stringify({ ...d, fields: { ...d.fields, 'visit-phone': phone } })); } catch {}
    const here = document.getElementById('visit-phone');
    if (here) { here.value = phone; here.dispatchEvent(new Event('input', { bubbles: true })); here.scrollIntoView({ block: 'center' }); here.focus(); } else location.href = 'contact.html';
  };

  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  const open = (v) => { nav.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); };
  menu.onclick = () => open(!nav.classList.contains('open'));
  nav.onclick = (e) => { if (e.target.closest('a')) open(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });

  document.querySelectorAll('[data-site]').forEach((el) => { el.textContent = S[el.dataset.site]; if (el.dataset.site === 'email') el.innerHTML = esc(S.email).replace('@', '<wbr>@'); });
  document.querySelectorAll('[data-tel]').forEach((el) => { 
    const link = (a, n) => { a.href = 'tel:' + n.replace(/[^+\d]/g, ''); a.style.whiteSpace = 'nowrap'; };
    link(el, S.phone);
    if (S.phone2) { const two = document.createElement('a'); two.textContent = S.phone2; link(two, S.phone2); const or = document.createElement('span'); or.className = 'or-call'; or.textContent = ' / '; el.after(or, two); }
  });
  document.querySelectorAll('[data-mail]').forEach((el) => { el.href = 'mailto:' + S.email; });
}
