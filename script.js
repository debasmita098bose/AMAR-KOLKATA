const notices = [
  {type:'COMMUNITY NOTICE', title:'Community clean-up this Sunday', text:'Residents are invited to join a neighbourhood clean-up near Lake Gardens. Gloves and bags will be provided.', place:'Lake Gardens', time:'Sample listing · 9:00 AM'},
  {type:'PUBLIC INFORMATION', title:'Water supply maintenance', text:'A sample service update for selected lanes. Check with your local authority for confirmed schedules.', place:'Jadavpur', time:'Sample listing · 14 Nov'},
  {type:'NEIGHBOURHOOD', title:'Footpath repair update', text:'A local works notice with a suggested pedestrian diversion while repairs are underway.', place:'Ballygunge', time:'Sample listing · Updated today'}
];
const events = [
  {name:'Neighbourhood book exchange', detail:'Saturday · Deshapriya Park'},
  {name:'Youth football meet', detail:'Sunday · Jadavpur'},
  {name:'Handmade crafts fair', detail:'22 Nov · South City area'}
];
const services = [
  ['Bicycle repair','Jadavpur'], ['Tailoring','Gariahat'], ['Math tutor','Lake Gardens'], ['Electrician','Ballygunge'], ['Graphic designer','Nearby']
];
const noticeList = document.querySelector('#notice-list');
const eventList = document.querySelector('#event-list');
const serviceList = document.querySelector('#service-list');
function renderNotices(items){
  noticeList.innerHTML = items.length ? items.map(item => `<article class="notice-card"><span class="tag">${item.type}</span><h3>${item.title}</h3><p>${item.text}</p><div class="card-meta"><span>⌖ ${item.place}</span><span>•</span><span>${item.time}</span></div></article>`).join('') : '<div class="empty-state">No matching sample updates. Try another search.</div>';
}
renderNotices(notices);
eventList.innerHTML = events.map(event => `<div class="mini-row"><strong>${event.name}</strong><span>${event.detail}</span></div>`).join('');
serviceList.innerHTML = services.map(service => `<span class="service-pill">${service[0]} <span>· ${service[1]}</span></span>`).join('');
const input = document.querySelector('#search-input');
function search(){
  const term = input.value.trim().toLowerCase();
  if(!term){renderNotices(notices);return;}
  const matches = notices.filter(item => Object.values(item).join(' ').toLowerCase().includes(term));
  renderNotices(matches);
  document.querySelector('#updates').scrollIntoView({behavior:'smooth'});
}
document.querySelector('#search-button').addEventListener('click',search);
input.addEventListener('keydown',event=>{if(event.key==='Enter')search();});
document.querySelector('#report-form').addEventListener('submit',event=>{
  event.preventDefault();
  const type=document.querySelector('#issue-type').value;
  const location=document.querySelector('#issue-location').value.trim();
  const reports=JSON.parse(localStorage.getItem('amarKolkataReports')||'[]');
  reports.unshift({type,location,createdAt:new Date().toISOString()});
  localStorage.setItem('amarKolkataReports',JSON.stringify(reports));
  document.querySelector('#form-message').textContent=`Sample report saved in this browser: ${type} near ${location}.`;
  event.target.reset();
});
document.querySelector('#area-button').addEventListener('click',()=>alert('Prototype location: South Kolkata. Add a neighbourhood selector as a next step.'));
document.querySelector('#menu-toggle').addEventListener('click',()=>document.querySelector('#main-nav').classList.toggle('open'));
document.querySelectorAll('#main-nav a').forEach(link=>link.addEventListener('click',()=>document.querySelector('#main-nav').classList.remove('open')));
