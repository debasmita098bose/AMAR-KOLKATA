/* Shared UI: header, footer, icons, card renderers, photo handling. */
(function () {
  'use strict';
  const { esc, fmtDate, slug } = JS;

  const ICONS = {
    report: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    waste: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
    community: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
  };
  const icon = n => '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>';

  const NAV = [['report.html', 'Report a problem'], ['track.html', 'Track'], ['waste.html', 'Waste collection'], ['seva.html', 'Seva'], ['community.html', 'Community']];
  const page = location.pathname.split('/').pop() || 'index.html';
  const cur = h => (h === page ? ' aria-current="page"' : '');

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="ribbon">Demo prototype. Sample data is labelled. Reports are stored only in your browser and are not sent to any authority.</div>' +
      '<div class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="index.html" aria-label="JanSetu home"><span class="brand-mark" aria-hidden="true">জ</span><span>Jan<b>Setu</b></span></a>' +
      '<button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">Menu</button>' +
      '<nav class="nav" id="main-nav" aria-label="Main">' + NAV.map(n => '<a href="' + n[0] + '"' + cur(n[0]) + '>' + n[1] + '</a>').join('') +
      '<a class="auth" href="authority.html"' + cur('authority.html') + '>Authority dashboard</a></nav></div></div>';
    const t = document.getElementById('menu-toggle'), nav = document.getElementById('main-nav');
    t.addEventListener('click', () => { const o = nav.classList.toggle('open'); t.setAttribute('aria-expanded', o); });
  }
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = '<div class="wrap foot-in"><div><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">জ</span><span>Jan<b>Setu</b></span></a>' +
      '<p>Connecting People, Communities and Local Governance.</p></div>' +
      '<div><strong>Explore</strong><a href="report.html">Report a problem</a><a href="track.html">Track a complaint</a><a href="waste.html">Waste collection</a><a href="seva.html">JanSetu Seva</a><a href="community.html">Community</a></div>' +
      '<div><strong>Trust</strong><a href="privacy.html">Privacy and terms</a><a href="authority.html">Authority dashboard (demo)</a>' +
      '<p class="fine">Prototype built for the Seva First Innovation Challenge. It is not connected to any government system. Sample listings are not real announcements.</p></div></div>';
  }

  const pill = s => '<span class="pill s-' + slug(s) + '">' + esc(s) + '</span>';
  const badge = n => n.demo ? '<span class="badge">Sample listing</span>' : '<span class="badge pub">Published in demo dashboard</span>';

  function noticeCard(n) {
    return '<article class="card"><div class="meta"><span class="tag">' + esc(n.cat) + '</span>' + badge(n) + '</div><h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p>' +
      '<div class="foot"><span>' + esc(n.muni === 'All' ? 'All municipalities' : n.muni) + '</span><span>' + esc(fmtDate(n.date)) + '</span></div></article>';
  }
  function sevaCard(i) {
    return '<article class="card"><div class="meta"><span class="tag">' + esc(i.cat) + '</span><span class="badge">Sample listing</span></div><h3>' + esc(i.title) + '</h3><p>' + esc(i.text) + '</p>' +
      '<dl class="facts"><dt>Where</dt><dd>' + esc(i.place) + ', ' + esc(i.muni) + '</dd><dt>When</dt><dd>' + esc(fmtDate(i.date)) + '</dd><dt>Organiser</dt><dd>' + esc(i.organiser) + '</dd><dt>How to take part</dt><dd>' + esc(i.how) + '</dd></dl></article>';
  }

  /* Validates, resizes and compresses a photo so it fits browser storage. Resolves to a data URL. */
  function readPhoto(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return reject(new Error('Photo must be a JPG, PNG or WebP image.'));
      if (file.size > 8 * 1024 * 1024) return reject(new Error('Photo must be smaller than 8 MB.'));
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const max = 800, r = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That file could not be read as an image.')); };
      img.src = url;
    });
  }

  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3500);
  }
  const options = (arr, placeholder) => (placeholder ? '<option value="">' + esc(placeholder) + '</option>' : '') + arr.map(a => '<option value="' + esc(a) + '">' + esc(a) + '</option>').join('');
  const errList = errs => '<ul class="errs">' + errs.map(e => '<li>' + esc(e) + '</li>').join('') + '</ul>';
  const timeline = ups => '<ol class="timeline">' + ups.map(u => '<li><div class="t-head">' + pill(u.status) + '<time>' + esc(JS.fmtTime(u.at)) + '</time></div><p>' + esc(u.remark) + '</p><small>' + esc(u.by) + '</small>' +
    (JS.safeImg(u.photo) ? '<img class="shot" src="' + JS.safeImg(u.photo) + '" alt="Resolution photo added by the authority">' : '') + '</li>').join('') + '</ol>';

  Object.assign(JS, { icon, pill, badge, noticeCard, sevaCard, readPhoto, toast, options, errList, timeline });
})();
