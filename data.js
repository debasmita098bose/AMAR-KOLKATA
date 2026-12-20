/* JanSetu demo data layer.
 * DEMO MODE: everything below is stored in this browser's localStorage only.
 * Nothing is sent to any server or authority. To go live, replace the
 * functions in this file with calls to a real backend (e.g. Supabase) and
 * keep the same function names so the pages do not need to change.
 */
(function () {
  'use strict';
  const KEY = { c: 'jansetu.v1.complaints', n: 'jansetu.v1.notices', s: 'jansetu.v1.schedules', q: 'jansetu.v1.seq', r: 'jansetu.v1.rate', mine: 'jansetu.v1.mine' };
  const AUTH_KEY = 'jansetu.demoAuth';

  const MUNIS = ['Raiganj Municipality', 'Islampur Municipality', 'Dalkhola Municipality', 'Kaliaganj Municipality'];
  const WARDS = [1, 2, 3, 4, 5, 6];
  const LOCS = ['Main road side', 'Interior lanes'];
  const CATS = {
    'Road and infrastructure': ['Broken road', 'Pothole', 'Road blockage', 'Damaged footpath', 'Broken streetlight', 'Waterlogging'],
    'Waste management': ['Garbage accumulation', 'Overflowing dustbin', 'Irregular garbage collection', 'Illegal dumping', 'Unclean public space'],
    'Water and drainage': ['Blocked drain', 'Water leakage', 'Water supply problem', 'Open drain', 'Other drainage issue'],
    'Public facilities': ['Damaged public infrastructure', 'Unsafe public space', 'Damaged community facility']
  };
  const DEPTS = ['Roads and works', 'Solid waste management', 'Water supply and drainage', 'Public works and facilities', 'Electrical (streetlights)'];
  const STATUSES = ['Submitted', 'Received', 'Under review', 'In progress', 'Resolved', 'Rejected'];
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const NOTICE_CATS = ['Announcement', 'Community programme', 'Cultural event', 'Awareness campaign', 'Workshop', 'Educational event', 'Festival', 'Government notice'];
  const SEVA_CATS = ['Donate', 'Volunteer', 'Food rescue', 'Education support', 'Animal welfare'];

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clean = s => String(s == null ? '' : s).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
  const rd = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const p2 = n => String(n).padStart(2, '0');
  const day = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  const ago = h => new Date(Date.now() - h * 3600e3).toISOString();
  const fmtDate = iso => { const [y, m, d] = String(iso).split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); };
  const fmtTime = iso => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const slug = s => String(s).toLowerCase().replace(/[^a-z]+/g, '-');
  const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s));
  const safeImg = s => (typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s)) ? s : null;

  /* ---------- demo complaints ---------- */
  function seedComplaints() {
    const U = (h, status, remark, by) => ({ at: ago(h), status, remark, by: by || 'Demo ward office' });
    const mk = (n, category, type, desc, muni, ward, locality, status, dept, hrs, updates) => ({
      id: 'JS-DEMO-' + p2(n).padStart(3, '0'), category, type, desc, muni, ward, locality, landmark: '', photo: null,
      status, dept, createdAt: ago(hrs), demo: true, updates: [U(hrs, 'Submitted', 'Complaint submitted by a resident.', 'Resident')].concat(updates)
    });
    return [
      mk(1, 'Road and infrastructure', 'Pothole', 'Large pothole near the market junction. Two-wheelers swerve to avoid it, especially after rain.', MUNIS[0], 3, LOCS[1], 'In progress', DEPTS[0], 120,
        [U(110, 'Received', 'Logged at the ward office.'), U(90, 'Under review', 'Site inspection scheduled.'), U(30, 'In progress', 'Patch repair crew assigned. Work expected within 3 days.')]),
      mk(2, 'Waste management', 'Overflowing dustbin', 'The dustbin at the bus stand lane has been overflowing for several days and smells badly.', MUNIS[0], 1, LOCS[0], 'Resolved', DEPTS[1], 200,
        [U(190, 'Received', 'Forwarded to the sanitation team.'), U(60, 'Resolved', 'Bin emptied and pickup frequency increased for this stretch.')]),
      mk(3, 'Water and drainage', 'Blocked drain', 'The drain beside the primary school lane is blocked and water collects after every shower.', MUNIS[0], 5, LOCS[1], 'Submitted', '', 6, []),
      mk(4, 'Road and infrastructure', 'Broken streetlight', 'Three streetlights are off on the stretch between the temple and the school. Unsafe after dark.', MUNIS[0], 2, LOCS[0], 'Under review', DEPTS[4], 70,
        [U(60, 'Received', 'Logged. Electrical team to verify.'), U(40, 'Under review', 'Inspection planned for this week.')]),
      mk(5, 'Public facilities', 'Unsafe public space', 'Broken railing around the pond steps. Children play here in the evening.', MUNIS[0], 4, LOCS[0], 'Received', DEPTS[3], 30, [U(20, 'Received', 'Complaint acknowledged.')]),
      mk(6, 'Waste management', 'Illegal dumping', 'Someone is dumping construction waste on the empty plot near the highway.', MUNIS[1], 2, LOCS[1], 'Rejected', '', 150,
        [U(100, 'Rejected', 'The location is outside municipal limits. Please contact the local gram panchayat office.')]),
      mk(7, 'Water and drainage', 'Water leakage', 'Main pipe is leaking near the community tap and wasting water all day.', MUNIS[1], 4, LOCS[0], 'In progress', DEPTS[2], 80,
        [U(70, 'Received', 'Logged.'), U(24, 'In progress', 'Plumbing crew scheduled.')]),
      mk(8, 'Road and infrastructure', 'Waterlogging', 'Water stands on the main road for hours after rain and blocks pedestrians.', MUNIS[2], 1, LOCS[0], 'Submitted', '', 10, []),
      mk(9, 'Public facilities', 'Damaged community facility', 'Door of the community hall toilet is broken and cannot be locked.', MUNIS[3], 3, LOCS[1], 'Resolved', DEPTS[3], 300,
        [U(280, 'Received', 'Logged.'), U(100, 'Resolved', 'Door replaced.')])
    ];
  }
  const complaints = () => { let c = rd(KEY.c, null); if (!c) { c = seedComplaints(); wr(KEY.c, c); } return c; };
  const saveC = c => wr(KEY.c, c);
  const nextId = () => { const n = rd(KEY.q, 1000) + 1; wr(KEY.q, n); return 'JS-' + new Date().getFullYear() + '-' + n; };
  const mine = () => rd(KEY.mine, []);

  function addComplaint(f) {
    if (f.website) return { ok: false, errors: ['Submission blocked.'] }; // honeypot: real users never see this field
    const errs = [];
    if (!CATS[f.category]) errs.push('Choose a category.');
    else if (!CATS[f.category].includes(f.type)) errs.push('Choose the type of problem.');
    const desc = clean(f.desc);
    if (desc.length < 20) errs.push('Describe the problem in at least 20 characters.');
    if (desc.length > 600) errs.push('Keep the description under 600 characters.');
    if (!MUNIS.includes(f.muni)) errs.push('Choose your municipality.');
    if (!WARDS.includes(Number(f.ward))) errs.push('Choose your ward.');
    if (!LOCS.includes(f.locality)) errs.push('Choose your locality.');
    const landmark = clean(f.landmark).slice(0, 100);
    const photo = f.photo == null ? null : safeImg(f.photo);
    if (f.photo && !photo) errs.push('The photo could not be used. Try a JPG or PNG.');
    const now = Date.now();
    const rate = rd(KEY.r, []).filter(t => now - t < 3600e3);
    if (rate.length >= 5) errs.push('You have reached the limit of 5 reports per hour. Please try again later.');
    else if (rate.length && now - rate[rate.length - 1] < 15000) errs.push('Please wait a few seconds before sending another report.');
    const list = complaints();
    if (list.some(c => !c.demo && c.desc === desc && c.muni === f.muni && c.ward === Number(f.ward) && now - new Date(c.createdAt) < 864e5)) errs.push('You already reported this problem today.');
    if (errs.length) return { ok: false, errors: errs };
    const c = { id: nextId(), category: f.category, type: f.type, desc, muni: f.muni, ward: Number(f.ward), locality: f.locality, landmark, photo, status: 'Submitted', dept: '', createdAt: new Date().toISOString(), demo: false,
      updates: [{ at: new Date().toISOString(), status: 'Submitted', remark: 'Complaint submitted.', by: 'Resident' }] };
    list.unshift(c);
    if (!saveC(list)) return { ok: false, errors: ['This browser could not save the report (storage full). Try a smaller photo or use "Reset demo data" on the authority page.'] };
    rate.push(now); wr(KEY.r, rate);
    const m = mine(); m.unshift(c.id); wr(KEY.mine, m.slice(0, 50));
    return { ok: true, complaint: c };
  }

  function updateComplaint(id, u) {
    const list = complaints(); const c = list.find(x => x.id === id);
    if (!c) return { ok: false, errors: ['Complaint not found.'] };
    const remark = clean(u.remark), errs = [];
    if (!STATUSES.includes(u.status)) errs.push('Choose a status.');
    if (remark.length < 5) errs.push('Add a remark so the resident can see what happened.');
    if (u.status === 'Rejected' && remark.length < 15) errs.push('Explain why the complaint is rejected (at least 15 characters).');
    if (u.dept && !DEPTS.includes(u.dept)) errs.push('Choose a department from the list.');
    const photo = u.photo ? safeImg(u.photo) : null;
    if (errs.length) return { ok: false, errors: errs };
    c.status = u.status; if (u.dept) c.dept = u.dept;
    c.updates.push({ at: new Date().toISOString(), status: u.status, remark: remark.slice(0, 500), by: u.by || 'Demo officer', photo });
    return saveC(list) ? { ok: true, complaint: c } : { ok: false, errors: ['Could not save (browser storage full).'] };
  }
  const findComplaint = id => complaints().find(c => c.id.toLowerCase() === String(id).trim().toLowerCase());

  /* ---------- notices (community, schedule changes, holidays) ---------- */
  function seedNotices() {
    const n = (id, cat, title, text, muni, date) => ({ id, cat, title, text, muni, date, demo: true });
    return [
      n('s1', 'Government notice', 'Property tax counter timings', 'Sample notice showing how a municipality can post counter timings. Confirm real timings with your municipal office.', MUNIS[0], day(-1)),
      n('s2', 'Community programme', 'Ward-level clean-up morning', 'Residents are invited to a neighbourhood clean-up. Gloves and bags provided by the organiser.', MUNIS[0], day(3)),
      n('s3', 'Workshop', 'Free workshop: composting at home', 'A hands-on session on turning kitchen waste into compost. Open to all residents.', MUNIS[1], day(6)),
      n('s4', 'Cultural event', 'Evening of local music and storytelling', 'A community evening featuring local performers. Bring a mat to sit on.', MUNIS[0], day(9)),
      n('s5', 'Awareness campaign', 'Keep drains clear before the rains', 'A campaign reminding households not to dump plastic and food waste into open drains.', MUNIS[2], day(2)),
      n('s6', 'Educational event', 'Career guidance session for Class 10 and 12', 'A free talk on courses and scholarships. Students and parents welcome.', MUNIS[3], day(12)),
      n('s7', 'Festival', 'Winter fair at the town ground', 'Local stalls, games and food. Entry is free.', MUNIS[1], day(15)),
      n('s8', 'Announcement', 'Ward meeting for residents', 'Open ward meeting to discuss local issues with the ward representative.', MUNIS[0], day(5)),
      n('h1', 'Holiday', 'Garbage collection on public holidays', 'Sample announcement: collection may shift or pause on public holidays. Check this page for changes.', 'All', day(1))
    ];
  }
  const notices = () => rd(KEY.n, []).concat(seedNotices()).sort((a, b) => b.date.localeCompare(a.date));

  function publishNotice(o, muni) {
    const errs = [], title = clean(o.title), text = clean(o.text);
    if (!MUNIS.includes(muni)) errs.push('Sign in to the demo dashboard first.');
    if (title.length < 5 || title.length > 100) errs.push('Title must be 5 to 100 characters.');
    if (text.length < 10 || text.length > 500) errs.push('Details must be 10 to 500 characters.');
    if (!NOTICE_CATS.concat(['Schedule change', 'Holiday']).includes(o.cat)) errs.push('Choose a category.');
    if (!validDate(o.date)) errs.push('Choose a date.');
    if (errs.length) return { ok: false, errors: errs };
    const list = rd(KEY.n, []);
    list.unshift({ id: 'u' + Date.now(), cat: o.cat, title, text, muni, date: o.date, demo: false });
    return wr(KEY.n, list) ? { ok: true } : { ok: false, errors: ['Could not save (browser storage full).'] };
  }

  /* ---------- waste schedules ---------- */
  const PAT = [['Mon', 'Wed', 'Fri'], ['Tue', 'Thu', 'Sat'], ['Mon', 'Thu'], ['Daily']];
  function getSchedule(muni, ward, loc) {
    const o = rd(KEY.s, []).find(s => s.muni === muni && s.ward === Number(ward));
    if (o) return { days: o.days, time: o.time, note: o.note, published: true, at: o.at };
    const mi = Math.max(0, MUNIS.indexOf(muni));
    return { days: PAT[(mi + Number(ward)) % 4], time: loc === LOCS[1] ? '9:00 AM to 11:00 AM' : '6:30 AM to 8:30 AM', note: 'Door-to-door collection', published: false };
  }
  function publishSchedule(o, muni) {
    const errs = [], time = clean(o.time), note = clean(o.note).slice(0, 120);
    if (!MUNIS.includes(muni)) errs.push('Sign in to the demo dashboard first.');
    if (!WARDS.includes(Number(o.ward))) errs.push('Choose a ward.');
    const days = (o.days || []).filter(d => DAYS.includes(d));
    if (!days.length) errs.push('Choose at least one collection day.');
    if (time.length < 3 || time.length > 40) errs.push('Enter the collection time, for example 6:30 AM to 8:30 AM.');
    if (errs.length) return { ok: false, errors: errs };
    const list = rd(KEY.s, []).filter(s => !(s.muni === muni && s.ward === Number(o.ward)));
    list.push({ muni, ward: Number(o.ward), days: days.length === 7 ? ['Daily'] : days, time, note, at: new Date().toISOString() });
    return wr(KEY.s, list) ? { ok: true } : { ok: false, errors: ['Could not save (browser storage full).'] };
  }
  function nextCollection(days) {
    const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 8; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (days.includes('Daily') || days.includes(names[d.getDay()])) return { i, label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : fmtDate(day(i)) }; }
    return null;
  }

  /* ---------- Seva (charity) listings: sample content ---------- */
  function seva() {
    const s = (cat, title, text, muni, place, date, how) => ({ cat, title, text, muni, place, date, organiser: 'Sample organiser (demo listing)', how });
    return [
      s('Donate', 'Winter clothing drive', 'Collecting clean, usable winter clothes for families who need them.', MUNIS[0], 'Ward 3 community hall (sample venue)', day(4), 'Drop items at the venue between 10 AM and 4 PM. Please wash clothes before donating.'),
      s('Donate', 'Books and stationery for students', 'Notebooks, pens and schoolbooks for children in nearby learning centres.', MUNIS[1], 'Public library entrance (sample venue)', day(8), 'Bring items to the collection desk. Pencils, notebooks and textbooks are most useful.'),
      s('Donate', 'Community meal kitchen supplies', 'Rice, lentils and cooking oil for a weekly community meal.', MUNIS[3], 'Ward 2 relief room (sample venue)', day(6), 'Sealed packets only. Contact the organiser through the platform once verified.'),
      s('Volunteer', 'Weekend teaching for children', 'Help children with reading and basic maths for two hours on Saturdays.', MUNIS[1], 'Community learning room (sample venue)', day(5), 'Register your interest. A short orientation is held before you start.'),
      s('Volunteer', 'Canal-side clean-up', 'A community cleanliness drive. Tools and gloves provided.', MUNIS[0], 'Ward 1 canal bank (sample venue)', day(3), 'Wear closed shoes. Children must come with an adult.'),
      s('Volunteer', 'Visit programme for senior citizens', 'Spend an hour talking with, or helping, elderly residents living alone.', MUNIS[3], 'Ward 4 (sample location)', day(10), 'Volunteers visit in pairs after a short briefing.'),
      s('Food rescue', 'Surplus food pickup network', 'Restaurants, caterers and event organisers can list surplus food. Registered NGOs coordinate pickup and distribution.', MUNIS[0], 'Raiganj town (sample area)', day(7), 'Prototype: the registration form is not live yet. Food providers would register once, then post surplus with quantity and pickup time.'),
      s('Education support', 'Free evening learning centre', 'Free homework help for children in classes 5 to 10.', MUNIS[2], 'Ward 2 community centre (sample venue)', day(2), 'Children can join any weekday evening. Bring a notebook.'),
      s('Education support', 'Free digital skills workshop', 'An introduction to using a phone and computer for everyday tasks.', MUNIS[0], 'Municipal hall (sample venue)', day(11), 'Free entry. Limited seats, so register in advance.'),
      s('Animal welfare', 'Street dog vaccination camp', 'Free rabies vaccination for community dogs, run by volunteer vets.', MUNIS[1], 'Town ground (sample venue)', day(9), 'Bring dogs on a leash. Volunteers are also needed for registration.'),
      s('Animal welfare', 'Pet adoption drive', 'Meet rescued animals looking for homes.', MUNIS[0], 'Ward 5 park (sample venue)', day(13), 'Adopters complete a short form and a home check.'),
      s('Animal welfare', 'Shelter supplies needed', 'A small shelter needs blankets, newspapers and dog food.', MUNIS[3], 'Shelter gate (sample venue)', day(5), 'Drop supplies at the gate between 9 AM and 5 PM.')
    ];
  }

  /* ---------- demo auth (NOT real security) ---------- */
  const Auth = {
    login: m => { if (!MUNIS.includes(m)) return false; try { sessionStorage.setItem(AUTH_KEY, m); return true; } catch (e) { return false; } },
    current: () => { try { const m = sessionStorage.getItem(AUTH_KEY); return MUNIS.includes(m) ? m : null; } catch (e) { return null; } },
    logout: () => { try { sessionStorage.removeItem(AUTH_KEY); } catch (e) { /* ignore */ } }
  };

  function stats() {
    const c = complaints();
    const n = s => c.filter(x => s.includes(x.status)).length;
    return { total: c.length, pending: n(['Submitted', 'Received', 'Under review']), progress: n(['In progress']), resolved: n(['Resolved']), rejected: n(['Rejected']) };
  }
  function resetDemo() { Object.values(KEY).forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }); }

  window.JS = { MUNIS, WARDS, LOCS, CATS, DEPTS, STATUSES, DAYS, NOTICE_CATS, SEVA_CATS, esc, clean, day, fmtDate, fmtTime, slug, safeImg,
    complaints, mine, addComplaint, updateComplaint, findComplaint, notices, publishNotice, getSchedule, publishSchedule, nextCollection, seva, Auth, stats, resetDemo };
})();
