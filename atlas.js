'use strict';

const $ = selector => document.querySelector(selector);
const icons = {
  down: 'M12 4v16m-7-7 7 7 7-7',
  external: 'M5 19 19 5M6 5h13v13',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  compare: 'M3 5h7v14H3zM14 5h7v14h-7z',
  sliders: 'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  repeat: 'M20 9a8 8 0 0 0-14-3L3 9m0-5v5h5m-4 6a8 8 0 0 0 14 3l3-3m0 5v-5h-5',
  judge: 'M4 3h16v14H9l-5 4zm4 7 3 3 5-6',
  change: 'M2 18l7-7 5 4 8-10m-7 0h7v7',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
  right: 'M9 5l7 7-7 7',
  close: 'M5 5l14 14M19 5 5 19',
  link: 'M9 14l6-6M7 10l-2 2a5 5 0 0 0 7 7l3-3M9 8l3-3a5 5 0 0 1 7 7l-2 2',
  github: 'M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.52-1.35-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.71 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.19 1.19a11 11 0 0 1 5.81 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.23 2.78.12 3.07a4.49 4.49 0 0 1 1.19 3.11c0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z'
};
function icon(key) {
  return `<svg viewBox="0 0 24 24" fill="${key === 'github' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${key === 'github' ? 0 : 1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));
const axes = {data:'Experience',practice:'Practice',feedback:'Feedback',update:'Improvement'};
const fields = {...axes, roles:'Human input', evidence:'Evidence type', setting:'Setting'};
const pairs = [
  ['Training or execution?', 'When does a human correction affect what the robot learns?', ['hil-serl-dashboard','thriftydagger']],
  ['Three views of GR00T 2', 'What changes between adaptation, physical execution and recipe search?', ['groot-transfer','groot-insertion','groot-autorl']],
  ['When can hardware teach?', 'Can a physical failure guide the next revision of the program?', ['reskill','enpire-pin']]
];
const records = new Map(experiments.map(item => [item.slug,item]));
const selected = new Set();
const pageSize = 12;
let visible = experiments;
let library = [];
let page = 1;
let returnHash = '#experiments';
const panel = $('#panel');
const searchText = value => value.toLowerCase().replace(/[^a-z0-9π]+/g,'');
const human = item => item.roles.map(role => `<span class="role ${role.split(' ').pop().toLowerCase()}">${role}</span>`).join('');
const optionsFor = (item,key) => axes[key] ? [item[key].type] : [item[key]].flat();
const titles = Object.entries(sources);
$('#refCount').textContent = titles.length;
$('#experimentCount').textContent = experiments.length;
const guide={
  data:['Where does experience come from?',{
    Demonstrations:'A person or script shows a complete action sequence',
    Takeover:'A supervisor steps in during an attempt',
    Rollouts:'The robot or model generates its own attempts',
    Curation:'The team selects from existing examples',
    Reuse:'Prior skills, code or recordings are reused'
  }],
  practice:['How can the next attempt begin?',{
    Reset:'Restore a starting scene',Resample:'Sample a different object or goal',Retry:'Try again from the changed scene',
    'Task switching':'Choose another goal that fits the scene',
    Takeover:'A supervisor takes the controls',Prevention:'Turn away before a predicted failure',
    Unknown:'The reset procedure is unclear','Out of scope':'This comparison concerns another stage'
  }],
  feedback:['What is the judgment used for?',{
    Audit:'Check a verdict against another reference',Reward:'Train the learner',
    'Decision gate':'Decide whether to continue, stop or ask',
    Selection:'Choose data, actions or a new version',Test:'Measure a result',
    'Out of scope':'This comparison concerns another stage'
  }],
  update:['What changes as a result?',{
    Dataset:'Examples or stored cases',Policy:'How the robot acts in later trials',
    Program:'The code used for a task','Development rules':'How future revisions are screened',
    'Retry action':'The next action in this trial','Fixed at test':'The tested version stays fixed',
    'Training recipe':'How the policy is trained'
  }],
  evidence:['What did the authors test?',{
    Audit:'Checked errors on recorded attempts',Comparison:'Compared two or more conditions',
    Observation:'Recorded what happened during a run',Protocol:'Described who performs a step',
    Transfer:'Moved to another task, setting or robot'
  }],
  setting:['Where was it tested?',{
    Sim:'Simulation',Real:'Physical robot','Sim + real':'Both simulated and physical experiments',
    'Sim to real':'Developed in simulation, tested on hardware',Model:'Model or recorded-data analysis'
  }]
};
const phases = {
  Setup:'Prepare tasks, examples or equipment',
  'During operation':'Teach, judge or assist during a run',
  Rescue:'Restore the scene after a stall',
  Audit:'Check judgments after the run',
  'Final test':'Evaluate the resulting system'
};
let activePhase='';
function drawPhases(pool){
  $('#stages').innerHTML=Object.entries(phases).map(([name,detail])=>{
    const n=pool.filter(item=>item.roles.includes(name)).length;
    return `<button data-phase="${name}" aria-pressed="${name===activePhase}" ${n||activePhase===name?'':'disabled'}>
        <span class="line"><b>${name}</b><strong>${n}</strong></span>
        <span class="track"><span class="fill c1" style="width:${100*n/(pool.length||1)}%"></span></span>
        <small>${detail}</small></button>`;
  }).join('');
}
$('#stages').onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  activePhase=activePhase===button.dataset.phase?'':button.dataset.phase;
  filter();
  $('#stages button[aria-pressed=true]')?.focus({preventScroll:true});
};
for(const [key,[question,options]] of Object.entries(guide)){
  const field=document.createElement('label');
  field.textContent=question;
  const menu=document.createElement('select');
  menu.id='filter-'+key;
  menu.add(new Option('All options',''));
  for(const [key,value] of Object.entries(options))menu.add(new Option(value,key));
  menu.onchange=filter;
  field.append(menu);
  $('#filters').append(field);
}
for (const topic of [...new Set(Object.values(sources).flatMap(source => source.topics))].sort()) {
  $('#topic').add(new Option(topic,topic));
}
$('#pairLinks').innerHTML = pairs.map(([title,desc,ids]) =>
  `<a href="#compare/${ids.join(',')}"><small>${ids.map(id=>records.get(id).work).filter((work,i,a)=>a.indexOf(work)===i).join(' × ')} ↗</small><h3>${title}</h3><p>${desc}</p></a>`).join('');
function filter() {
  const search = searchText($('#query').value);
  const keys = Object.keys(guide).filter(key => {
    const menu = $('#filter-'+key);
    menu.classList.toggle('filtered',!!menu.value);
    return menu.value;
  });
  const words=$('#query').value.trim().toLowerCase().split(/\s+/).map(searchText).filter(Boolean);
  const matching=experiments.filter(item=>{
    const contents=searchText([item.work,item.task,item.result,item.question,item.human,item.setting,
      ...Object.keys(axes).map(key=>item[key].detail),sources[item.source].title,sources[item.source].year].join(' '));
    return words.every(word=>contents.includes(word));
  });
  const differs = item => keys.filter(key => !optionsFor(item,key).includes($('#filter-'+key).value));
  const pool=matching.filter(item=>!differs(item).length);
  drawPhases(pool);
  visible=pool.filter(item=>!activePhase||item.roles.includes(activePhase));
  $('#active').hidden = !search && !keys.length && !activePhase;
  $('#context').textContent = [visible.length+' matches',activePhase,...keys.map(key=>guide[key][1][$('#filter-'+key).value])].filter(Boolean).join('  ·  ');
  $('#count').textContent = visible.length;
  $('#export').disabled = !visible.length;
  page = 1;
  drawTable();
  if (!visible.length) {
    const near = matching.filter(item => differs(item).length===1 && (!activePhase||item.roles.includes(activePhase))).slice(0,4);
    $('#results').innerHTML = `<tr><td class="empty" colspan="7">No exact matches. ${near.length ? 'These experiments differ on one filter.' : 'Try a broader search or clear the filters.'}
      ${near.map(item=>`<p><button class="text" data-open="${item.slug}">${item.work} · ${item.task}</button> — ${fields[differs(item)[0]]}</p>`).join('')}</td></tr>`;
  }
}
function drawTable() {
  const start = (page-1)*pageSize;
  const items = visible.slice(start,start+pageSize);
  $('#results').innerHTML = items.map(item =>
    `<tr data-row="${item.slug}">
      <td><div class="study"><input aria-label="Compare ${item.work}, ${item.task}" type="checkbox" value="${item.slug}">
      <div><button data-open="${item.slug}">${item.work}</button><small>${item.task}</small></div></div></td>
      ${Object.entries(axes).map(([key,title])=>`<td data-name="${title}">${item[key].detail}</td>`).join('')}
      <td data-name="Human input">${human(item)}</td><td>${icon('right')}</td></tr>`).join('');
  $('#range').textContent = visible.length ? `${start+1}–${start+items.length} of ${visible.length} experiments` : '';
  const count = Math.ceil(visible.length/pageSize);
  $('#pages').innerHTML = count<2 ? '' : Array.from({length:count},(_,i)=>
    `<button aria-label="Page ${i+1}" class="${i+1===page?'current':''}">${i+1}</button>`).join('');
  updateSelection();
}
function updateSelection() {
  document.querySelectorAll('tbody input').forEach(input=>{
    input.checked = selected.has(input.value);
    input.disabled = selected.size>=3 && !input.checked;
    input.closest('tr').classList.toggle('selected',input.checked);
  });
  $('#manage').hidden=selected.size<2;
  $('#compareText').textContent = selected.size ? 'Compare ('+selected.size+')' : 'Compare';
  $('#compare').classList.toggle('active',!!selected.size);
}
$('#pages').onclick = e => {
  if (!e.target.matches('button')) return;
  page=Number(e.target.textContent);
  drawTable();
  $('#experiments').scrollIntoView();
};
$('#results').onchange = e => {
  const input=e.target;
  if (input.checked) selected.add(input.value);
  else selected.delete(input.value);
  updateSelection();
};
$('#results').onclick = e => {
  if (e.target.closest('input')) return;
  const slug=e.target.closest('[data-open]')?.dataset.open || e.target.closest('[data-row]')?.dataset.row;
  if (slug) location.hash='study/'+slug;
};
$('#query').oninput = filter;
$('#extra').onclick = ()=>{
  $('#advanced').hidden = !$('#advanced').hidden;
  $('#extra').setAttribute('aria-expanded',String(!$('#advanced').hidden));
};
$('#clear').onclick = ()=>{
  activePhase='';
  $('#query').value='';
  for (const key of Object.keys(guide)) $('#filter-'+key).value='';
  filter();
};
function renderBooks() {
  const term=searchText($('#lookup').value);
  const topic=$('#topic').value;
  library=titles.filter(([key,s])=>{
    const alias=experiments.filter(e=>e.source===key).map(e=>e.work).join(' ');
    return (!topic||s.topics.includes(topic)) && searchText(s.title+s.year+alias).includes(term);
  });
  const sortByTitle=(a,b)=>a[1].title.localeCompare(b[1].title);
  const mode=$('#order').selectedIndex;
  library.sort((a,b)=>mode===2 ? sortByTitle(a,b) : (mode ? 1 : -1)*(a[1].year-b[1].year)||sortByTitle(a,b));
  $('#total').textContent=library.length;
  $('#listExport').disabled=!library.length;
  $('#books').innerHTML=library.map(([key,s])=>{
    const rows=experiments.filter(item=>item.source===key);
    const link=rows.length===1 ? 'study/'+rows[0].slug : 'compare/'+rows.map(r=>r.slug).join(',');
    return `<article class="book"><time>${s.year}</time><div>
      <a target="_blank" rel="noopener" href="${s.url}">${s.title} ↗</a><div>${s.topics.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>
      ${rows.length?`<a class="booklink" href="#${link}">View ${rows.length===1?'experiment':rows.length+' experiments'} →</a>`:''}</article>`;
  }).join('') || '<p class="empty">No results. Try a different topic or title.</p>';
}
$('#lookup').oninput=renderBooks;
$('#topic').onchange=renderBooks;
$('#order').onchange=renderBooks;
function profile(item) {
  const source=sources[item.source];
  const story=stories.find(story=>story.source===item.slug || (story.id==='correction' && story.refs.includes(item.slug)));
  return `<article class="record">
    <small>${source.year}　/　${item.setting}　/　${item.evidence}</small>
    <h3>${item.work}</h3><p>${item.task}</p>
    <dl>${Object.entries(axes).map(([key,title])=>`<dt>${title}</dt><dd>${item[key].detail}</dd>`).join('')}</dl>
    <div>${human(item)}</div>
    <details class="terms"><summary>Explain this experiment’s terms</summary>
      ${Object.entries(axes).map(([k,title])=>`<p><b>${title}</b> · ${guide[k][1][item[k].type]}</p>`).join('')}
      <p><b>Evidence</b> · ${guide.evidence[1][item.evidence]}</p>
    </details>
    <div><h4>What people supplied</h4><p>${item.human}</p></div>
    <div><h4>Reported evidence</h4><p>${item.result}</p>
    ${story?`<a class="jump" href="#evidence/${story.id}">View the comparison chart →</a>`:''}</div>
    <div><h4>Open question</h4><p>${item.question}</p></div>
    <div><a target="_blank" rel="noopener" href="${source.url}">${source.title} ↗</a><small>${item.locator}</small></div>
  </article>`;
}
function showPanel(items) {

  $('#modalHeading').textContent=items.length>1?'Compare experiments':'Experiment profile';
  $('#shareText').textContent='Copy link';
  $('#detail').innerHTML=items.map(profile).join('');
  panel.showModal();
  panel.scrollTop=0;
}
function picker() {
  $('#modalHeading').textContent='Select two or three experiments';
  $('#detail').innerHTML='<div class="record" id="picker"><input type="search" id="pickerSearch" aria-label="Find an experiment" placeholder="Find a study or task…"><div class="line"><button id="unpick">Clear</button><button class="solid" id="go">Compare</button></div>'+
    [...experiments].sort((a,b)=>a.work.localeCompare(b.work)).map(r=>`<label class="study"><input type="checkbox" value="${r.slug}"><span><b>${r.work}</b> · ${r.task}</span></label>`).join('')+'</div>';
  const refresh=()=>{
    $('#go').disabled=selected.size<2;
    document.querySelectorAll('#picker input').forEach(input=>{
      input.checked=selected.has(input.value);
      input.disabled=selected.size>=3&&!input.checked;
    });
    updateSelection();
  };
  $('#pickerSearch').oninput=e=>{
    const term=searchText(e.target.value);
    for(const row of document.querySelectorAll('#picker label'))row.hidden=!searchText(row.textContent).includes(term);
  };
  $('#picker').onchange=e=>{
    if(e.target.type!=='checkbox')return;
    if(e.target.checked) selected.add(e.target.value);
    else selected.delete(e.target.value);
    refresh();
  };
  $('#unpick').onclick=()=>{selected.clear();refresh()};
  $('#go').onclick=()=>location.hash='compare/'+[...selected].join(',');
  $('#share').hidden=true;
  refresh();
  panel.showModal();
  panel.scrollTop=0;
}
$('#manage').onclick=picker;
$('#compare').onclick=()=>{
  if (selected.size<2) picker();
  else location.hash='compare/'+[...selected].join(',');
};
function dismiss(){
  if (/^#(study|compare)\//.test(location.hash)) history.replaceState(null,'',returnHash);
  panel.close();
}
$('#close').onclick=dismiss;
panel.oncancel=e=>{e.preventDefault();dismiss()};
panel.onclick=e=>{if(e.target===panel)dismiss()};
$('#share').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('#shareText').textContent='Copied'}
  catch{window.prompt('Copy this link',location.href)}
};
function route(){
  const [view,ids='']=location.hash.slice(1).split('/');
  $('#share').hidden=false;
  if (view==='study'||view==='compare') {
    const items=[...new Set(ids.split(','))].map(id=>records.get(id)).filter(Boolean).slice(0,3);
    if(items.length){showPanel(items);return}
  }
  panel.close();
  const id=['method','library'].includes(view)?view:'experiments';
  returnHash=location.hash||location.pathname;
  for (const section of ['method','library','experiments']) $('#'+section).hidden=section!==id;
  $('#home').hidden=id!=='experiments';
  $('#evidence').hidden=id!=='experiments';
  document.querySelectorAll('.navlinks a').forEach(a=>{
    if(a.hash==='#'+view) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  if(id==='library')renderBooks();
  if(view==='evidence'){
    showStory(ids);
    $('#evidence').scrollIntoView();
  } else if(id==='experiments' && view==='experiments')$('#experiments').scrollIntoView();
  else window.scrollTo({top:0,behavior:'instant'});
}
function download(name,rows){
  const values=[Object.keys(rows[0]),...rows.map(row=>Object.values(row))];
  const csv=values.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
  a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('#export').onclick=()=>download('autonomy-experiments',visible.map(r=>({
  work:r.work,task:r.task,setting:r.setting,...Object.fromEntries(Object.keys(axes).map(k=>[k,r[k].detail])),
  roles:r.roles.join(', '),human:r.human,evidence:r.evidence,result:r.result,question:r.question,source:sources[r.source].url,locator:r.locator
})));
$('#listExport').onclick=()=>download('autonomy-reading-list',library.map(([,s])=>({...s,topics:s.topics.join(', ')})));
startStories();
filter();
window.addEventListener('hashchange',route);
route();
