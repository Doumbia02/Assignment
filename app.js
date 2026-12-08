const LISTINGS_KEY = 'openscholar-listings-v2';
const LEGACY_LISTINGS_KEY = 'openscholar-listings-v1';
const SAVED_KEY = 'openscholar-saved-v1';
const starterListings = [
  {id:'qecs-2027-cycle-1',title:'Queen Elizabeth Commonwealth Scholarships 2027-28 - Cycle 1',provider:'Association of Commonwealth Universities (ACU)',eligible:'Africa / Commonwealth: citizens or refugees of any Commonwealth country (including Ghana, Kenya, Nigeria, South Africa, and Uganda); must study outside home country.',level:"Master's",field:'Courses listed by participating universities',destination:'Multiple Commonwealth hosts, including Africa',funding:'Fully funded',deadline:'13 January 2027, 15:00 UTC',deadlineDate:'2027-01-13',deadlineStatus:'open',award:'Tuition fees, living allowance, return economy flights, one-off arrival allowance, and a research support grant on request (subject to approval).',summary:'Two-year master\'s awards at participating universities in low- and middle-income Commonwealth countries. Only courses named in the current cycle are eligible.',url:'https://www.acu.ac.uk/funding-opportunities/for-students/scholarships/queen-elizabeth-commonwealth-scholarships/',notes:'Applicants must be citizens or hold refugee status in a Commonwealth country and must apply to study outside their home country. The current cycle lists specific universities and eligible courses; it requires an undergraduate degree at 2:1 or equivalent. Apply to the university separately as well. Confirm the exact host, course, and requirements on ACU before applying.',checked:'7 December 2026',regions:['africa','commonwealth'],status:'Open now',sample:false},
  {id:'australia-rtp-2027',title:'Australian Government Research Training Program (RTP)',provider:'Australian Government - Department of Education',eligible:'Domestic and international students enrolled in an accredited research master\'s or research doctorate at an eligible Australian university; includes applicants from African countries and Azerbaijan.',level:'Research master\'s; Doctoral',field:'Higher degree research programs',destination:'Australia',funding:'Research funding',deadline:'Varies by university',deadlineStatus:'rolling',award:'Universities may provide a tuition-fee offset, living stipend, and/or ancillary allowances. The university determines the selection process and application dates.',summary:'A research funding route for higher degree students. Apply directly to eligible Australian universities; there is no single central RTP application deadline.',url:'https://www.education.gov.au/research-block-grants/research-training-program',notes:'The Australian Government funds eligible higher education providers, which run their own application, selection, and award processes. Confirm international availability, specific benefits, and deadlines with your chosen university. The federal program page explains the framework but is not the application portal.',checked:'7 December 2026',regions:['global','azerbaijan','africa'],status:'University deadlines vary',sample:false},
  {id:'azerbaijan-heydar-2026',title:'Heydar Aliyev International Education Grant Program 2026-27',provider:'Ministry of Foreign Affairs and Ministry of Science and Education, Azerbaijan',eligible:'Foreign nationals from eligible countries; Azerbaijani citizens are not eligible for this grant.',level:'Preparatory; Undergraduate; Graduate; Doctoral; Medicine',field:'Participating Azerbaijan university programs',destination:'Azerbaijan',funding:'Fully funded',deadline:'Closed: final application stage ended 10 June 2026',deadlineDate:'2026-06-10',deadlineStatus:'closed',award:'2026-27 call listed tuition and preparatory courses, annual economy flights, 800 AZN monthly allowance for 10 months, 200 AZN yearly medical allowance, visa, and residence permit.',summary:'The published 2026-27 call is closed. Keep this archived listing as a reference while waiting for any future official call; no next-cycle dates are announced here.',url:'https://studyinazerbaijan.edu.az/H.Aliyev_IEG_CALL_18.04.pdf',notes:'The published application stages ran from February through 10 June 2026 and are now closed. Selection required government nomination. The call excluded Azerbaijani citizens and set eligibility by applicant country and age. No 2027-28 call has been verified; do not rely on this archived cycle for future deadlines.',checked:'7 December 2026',regions:['archive'],status:'Closed - archived',sample:false}
];
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const clean = value => String(value || '').trim();
const lower = value => clean(value).toLowerCase();
const escapeHtml = value => String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let listings = loadListings();
let savedIds = loadSaved();
let activeRegion = 'all';
let savedView = false;

function loadListings(){try{const saved=JSON.parse(localStorage.getItem(LISTINGS_KEY));if(Array.isArray(saved))return saved;const legacy=JSON.parse(localStorage.getItem(LEGACY_LISTINGS_KEY));if(Array.isArray(legacy))return [...starterListings,...legacy.filter(x=>!starterListings.some(s=>s.id===x.id))]}catch(e){}return [...starterListings]}
function loadSaved(){try{return new Set(JSON.parse(localStorage.getItem(SAVED_KEY)||'[]'))}catch(e){return new Set()}}
function saveListings(){localStorage.setItem(LISTINGS_KEY,JSON.stringify(listings))}
function saveSaved(){localStorage.setItem(SAVED_KEY,JSON.stringify([...savedIds]))}
function currentFilters(){return {search:lower($('#search').value),eligible:$('#eligible').value,level:$('#level').value,field:$('#field').value,destination:$('#destination').value,funding:$('#funding').value,deadline:$('#deadline').value}}
function matches(item,f){
  const haystack=[item.title,item.provider,item.eligible,item.level,item.field,item.destination,item.funding,item.award,item.summary].join(' ').toLowerCase();
  if(f.search&&!haystack.includes(f.search))return false;
  if(savedView&&!savedIds.has(item.id))return false;
  if(activeRegion!=='all'&&!(item.regions||[]).includes(activeRegion))return false;
  if(f.eligible&&!lower(item.eligible).includes(lower(f.eligible)))return false;
  if(f.level&&!lower(item.level).includes(lower(f.level)))return false;
  if(f.field&&!lower(item.field).includes(lower(f.field)))return false;
  if(f.destination&&!lower(item.destination).includes(lower(f.destination)))return false;
  if(f.funding&&!lower(item.funding).includes(lower(f.funding)))return false;
  if(f.deadline&&item.deadlineStatus!==f.deadline)return false;
  return true;
}
function cardMarkup(item){
  const saved=savedIds.has(item.id);
  const region=(item.regions||[]).includes('africa')&&(item.regions||[]).includes('commonwealth')?'AFRICA / COMMONWEALTH':(item.regions||[]).includes('africa')&&(item.regions||[]).includes('global')?'AFRICA / INTERNATIONAL':(item.regions||[]).includes('africa')?'AFRICA FOCUSED':(item.regions||[]).includes('azerbaijan')?'AZERBAIJAN APPLICANTS':(item.regions||[]).includes('archive')?'ARCHIVED CALL':'INTERNATIONAL';
  const icon=(item.regions||[]).includes('africa')?'&#10040;':(item.regions||[]).includes('azerbaijan')?'&#10022;':'&#8599;';
  const summary=item.summary||'See provider details for current eligibility and award information.';
  const statusClass=item.deadlineStatus==='closed'?'status-closed':item.deadlineStatus==='rolling'?'status-rolling':'status-open';
  return `<article class="scholarship-card" tabindex="0" role="button" aria-label="View ${escapeHtml(item.title)}" data-id="${escapeHtml(item.id)}"><div class="card-top"><span class="card-category">${region}</span><div class="card-top-actions"><span class="listing-status ${statusClass}">${escapeHtml(item.status||'Check deadline')}</span><button class="save-card ${saved?'is-saved':''}" data-save="${escapeHtml(item.id)}" aria-label="${saved?'Remove saved opportunity':'Save opportunity'}" title="${saved?'Remove saved':'Save for later'}">${saved?'&#9829;':'&#9825;'}</button></div></div><h3 class="card-title">${escapeHtml(item.title)}</h3><div class="card-provider">${escapeHtml(item.provider)}</div><p class="card-summary">${escapeHtml(summary)}</p><div class="card-tags"><span class="tag">${escapeHtml(item.level)}</span><span class="tag">${escapeHtml(item.funding)}</span><span class="tag">${escapeHtml(item.destination)}</span></div><div class="card-footer"><span class="card-deadline">&#9719; &nbsp;${escapeHtml(item.deadline||'Deadline not listed')}</span><span class="card-arrow">&#8599;</span></div><div class="last-checked">Last checked ${escapeHtml(item.checked||'Not recorded')}</div></article>`;
}
function render(){
  const cards=$('#cards');
  const result=listings.filter(item=>matches(item,currentFilters()));
  const sort=$('#sort').value;
  if(sort==='title')result.sort((a,b)=>a.title.localeCompare(b.title));
  if(sort==='deadline')result.sort((a,b)=>{const rank=item=>item.deadlineStatus==='closed'?2:item.deadlineDate?0:1;return rank(a)-rank(b)||(a.deadlineDate||'9999-12-31').localeCompare(b.deadlineDate||'9999-12-31')});
  cards.innerHTML=result.map(cardMarkup).join('');
  $('#result-count').textContent=`${result.length} ${result.length===1?'opportunity':'opportunities'} to explore${savedView?' - saved':''}`;
  $('#empty-state').hidden=result.length>0;cards.hidden=result.length===0;
  $('#saved-count').textContent=savedIds.size;$('#saved-nav-count').textContent=savedIds.size;
  $('#saved-view').classList.toggle('active',savedView);$('#saved-view').setAttribute('aria-pressed',String(savedView));
  cards.querySelectorAll('.scholarship-card').forEach(card=>{
    card.addEventListener('click',()=>openDetail(card.dataset.id));
    card.addEventListener('keydown',event=>{if(event.target.closest('button'))return;if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetail(card.dataset.id)}});
  });
  cards.querySelectorAll('[data-save]').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();const id=button.dataset.save;if(savedIds.has(id))savedIds.delete(id);else savedIds.add(id);saveSaved();render()}));
}
function openDetail(id){
  const item=listings.find(row=>row.id===id);if(!item)return;
  const facts=[['Eligible students',item.eligible],['Study level',item.level],['Field',item.field],['Study destination',item.destination],['Funding',item.funding],['Deadline',item.deadline],['Award',item.award]];
  $('#detail-content').innerHTML=`<div class="detail-category">${escapeHtml((item.regions||[]).join(' / ').toUpperCase())}</div><div class="detail-status ${item.deadlineStatus==='closed'?'is-closed':''}">${escapeHtml(item.status||'Check deadline')}</div><h2>${escapeHtml(item.title)}</h2><div class="detail-provider">${escapeHtml(item.provider)}</div>${item.summary?`<p class="detail-summary">${escapeHtml(item.summary)}</p>`:''}<div class="detail-grid">${facts.map(([label,value])=>`<div class="detail-item"><span>${label}</span><strong>${escapeHtml(value||'Not specified')}</strong></div>`).join('')}</div><div class="detail-notes"><strong>Eligibility and notes</strong><br>${escapeHtml(item.notes||'Confirm current eligibility and application details with the official provider.')}</div><div class="detail-checked">Last checked: ${escapeHtml(item.checked||'Not recorded')} - Confirm details with the provider.</div>${item.url?`<a class="source-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Visit official source <span>&#8599;</span></a>`:'<span class="source-link disabled">No official source provided</span>'}`;
  $('#detail-dialog').showModal();
}
function clearFilters(){['search','eligible','level','field','destination','funding','deadline'].forEach(id=>$('#'+id).value='');activeRegion='all';savedView=false;$$('.focus-tab').forEach(tab=>{tab.classList.toggle('active',tab.dataset.region==='all');tab.setAttribute('aria-selected',String(tab.dataset.region==='all'))});render()}
['search','eligible','level','field','destination','funding','deadline','sort'].forEach(id=>$('#'+id).addEventListener(id==='search'?'input':'change',render));
$$('.focus-tab').forEach(tab=>tab.addEventListener('click',()=>{activeRegion=tab.dataset.region;savedView=false;$$('.focus-tab').forEach(other=>{other.classList.toggle('active',other===tab);other.setAttribute('aria-selected',String(other===tab))});render()}));
$('#clear-filters').addEventListener('click',clearFilters);$('#empty-reset').addEventListener('click',clearFilters);
$('#saved-view').addEventListener('click',()=>{savedView=!savedView;render()});$('#saved-toggle').addEventListener('click',()=>{savedView=true;render()});
$$('[data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()}));

function openAdmin(){renderAdmin();$('#admin-dialog').showModal()}
$('#admin-open').addEventListener('click',openAdmin);$('#footer-admin').addEventListener('click',openAdmin);
function renderAdmin(){
  const custom=listings;$('#admin-count').textContent=`(${custom.length} listings)`;
  const rows=$('#admin-rows');rows.innerHTML=custom.length?custom.map(item=>`<div class="admin-row"><div>${escapeHtml(item.title)}<small>${escapeHtml(item.status||'Status unrecorded')} - checked ${escapeHtml(item.checked||'not recorded')}</small></div><div class="admin-row-actions"><button data-edit="${escapeHtml(item.id)}">Edit</button><button class="delete" data-delete="${escapeHtml(item.id)}">Delete</button></div></div>`).join(''):'<div class="admin-empty">No listings saved yet.</div>';
  rows.querySelectorAll('[data-edit]').forEach(button=>button.addEventListener('click',()=>editListing(button.dataset.edit)));
  rows.querySelectorAll('[data-delete]').forEach(button=>button.addEventListener('click',()=>deleteListing(button.dataset.delete)));
}
const formFields={title:'f-title',provider:'f-provider',eligible:'f-eligible',level:'f-level',field:'f-field',destination:'f-destination',funding:'f-funding',status:'f-status',deadline:'f-deadline',deadlineDate:'f-deadline-date',award:'f-award',url:'f-url',checked:'f-checked',summary:'f-summary',notes:'f-notes'};
function editListing(id){const item=listings.find(row=>row.id===id);if(!item)return;$('#edit-id').value=id;Object.entries(formFields).forEach(([key,input])=>$('#'+input).value=key==='status'?(item.deadlineStatus||'open'):(item[key]||''));$('#cancel-edit').hidden=false;$('#f-title').focus()}
function resetForm(){$('#listing-form').reset();$('#edit-id').value='';$('#cancel-edit').hidden=true}
function deleteListing(id){listings=listings.filter(item=>item.id!==id);savedIds.delete(id);saveSaved();saveListings();renderAdmin();render()}
function deriveRegions(eligible){const value=lower(eligible),regions=[];if(value.includes('africa'))regions.push('africa');if(value.includes('azerbaijan'))regions.push('azerbaijan');if(value.includes('international')||value.includes('global')||value.includes('commonwealth'))regions.push('global');return regions.length?regions:['global']}
$('#cancel-edit').addEventListener('click',resetForm);
$('#listing-form').addEventListener('submit',event=>{
  event.preventDefault();const id=$('#edit-id').value||`custom-${Date.now()}`;
  const fields=Object.fromEntries(Object.entries(formFields).map(([key,input])=>[key,clean($('#'+input).value)]));
  const item={id,...fields,regions:deriveRegions(fields.eligible),deadlineStatus:fields.status,status:fields.status==='open'?'Open now':fields.status==='rolling'?'Deadline varies':'Closed - archived',deadlineDate:fields.deadlineDate||'',sample:false};
  listings=listings.filter(row=>row.id!==id);listings.push(item);saveListings();resetForm();renderAdmin();render();
});
$$('[data-service]').forEach(button=>button.addEventListener('click',()=>{const service=button.dataset.service;$('#support-title').textContent=service;$('#support-description').textContent=service==='Essay feedback'?'Essay feedback is listed at $25 per essay (up to 1,000 words). This is a preview only; no payment is taken.':'Application review is listed at $45 per application (one review). This is a preview only; no payment is taken.';$('#support-dialog').showModal()}));
$('#mobile-menu').addEventListener('click',()=>$('.nav-links').classList.toggle('mobile-open'));
$$('.nav-links a').forEach(link=>link.addEventListener('click',()=>$('.nav-links').classList.remove('mobile-open')));
document.addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();$('#search').focus();$('#search').scrollIntoView({block:'center'})}});
let pendingInstallPrompt=null;
const installButton=$('#install-app');
installButton.hidden=false;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pendingInstallPrompt=event;installButton.hidden=false});
window.addEventListener('appinstalled',()=>{pendingInstallPrompt=null;installButton.hidden=true});
installButton.addEventListener('click',async()=>{if(!pendingInstallPrompt){window.alert('To add OpenScholar to your home screen, open your browser menu and choose Install app or Add to Home Screen.');return}pendingInstallPrompt.prompt();await pendingInstallPrompt.userChoice;pendingInstallPrompt=null;installButton.hidden=true});
if('serviceWorker' in navigator&&['http:','https:'].includes(location.protocol))navigator.serviceWorker.register('/sw.js').catch(()=>{});
render();
