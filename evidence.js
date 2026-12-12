'use strict';

// Each panel uses a within-study unit. Values are transcribed from the cited comparison.
const stories = [
  {
    id: 'correction', title: 'When does a correction help?', source: 'hil-serl-dashboard',
    refs: ['hil-serl-dashboard','hil-serl-ram','hil-serl-flipping'],
    locator: 'Table 1(b) · §4.5 · Apps. A.1, A.7 and A.11',
    heading: 'The same training choice has different effects across tasks.',
    intro: 'Compare the full training system with reinforcement learning given 200 offline demonstrations and no live corrections.',
    kind: 'paired', labels: ['No live corrections','Full training'], unit:'Policy success (%)',
    rows: [['Dashboard assembly',0,100],['RAM insertion',48,100],['Object flipping',100,100]],
    note: 'The offline demonstration budgets differ. For dashboard assembly, a person also reset the scene. RAM insertion and flipping used scripted resets.',
    question: 'Does the correction prevent a later slip or teach the robot to recover from it?'
  },
  {
    id:'rescue',title:'Why did the robot need help?',source:'find',refs:['find','tether','gear-pusher'],
    locator:'Table II · one six-hour run',
    heading:'Most calls involved an awkward pose.',
    intro:'FIND completed 456 practice episodes in this run. A manual scene recovery was recorded only when the robot needed someone to restore the workspace before continuing.',
    kind:'units',unit:'30 manual recoveries',rows:[['Unfavorable pose',21],['Hard to separate',7],['Out of reach',2]],
    note:'The other 426 episodes proceeded without a manual recovery. A call records what happened with this policy and workspace. Another skill might handle the same pose.',
    question:'Which calls would a new recovery policy prevent from those same starting poses?'
  },
  {
    id:'time',title:'Does automatic reset save time?',source:'halter-time',refs:['halter-time','halter'],
    locator:'Table II · 100 episodes',
    heading:'Less operator time, longer robot cycles.',
    intro:'HALTER plans and verifies resets using a library of skills. The study priced each intervention as one manual reset.',
    kind:'cost',labels:['Manual reset','HALTER'],rows:[['Estimated operator time',88,24,'min / campaign'],['Mean cycle time',53,121,'s / episode']],
    note:'One measure adds human work across the campaign. The other measures elapsed time per episode. Their units and scales differ.',
    question:'How many evaluations will share the cost of teaching the reset skills?'
  },
  {
    id:'feedback',title:'Can the robot trust its reward?',source:'robofume',refs:['robofume','autoeval','tether'],
    locator:'Table II · real-robot fine-tuning',
    heading:'An accurate classifier can miss most successes.',
    intro:'RoboFuME checked a learned reward against a hand-engineered reference on the robot’s own trajectories. Choose a task to see which mistakes its overall accuracy conceals.',
    kind:'errors',tasks:[['Cloth covering',89.4,80.9,6.3],['Cloth folding',84.1,59.8,1.2],['Pot lid',86.9,81.3,6.1]],
    note:'A missed success removes a useful reward. A false positive gives credit for a failure. The percentages use different denominators.',
    question:'How do these errors change as the policy improves?'
  },
  {
    id:'curation',title:'When does pruning data backfire?',source:'demo-score-square',refs:['demo-score-square','demo-score'],
    locator:'Appendix F · Table VII · standard Square environment',
    heading:'The relative advantage reverses with the data mix.',
    intro:'In simulation, the initial nut orientation defines two groups. Each group contains 100 demonstrations. The study varies which strategy supplied them.',
    kind:'paired',labels:['Auto-IL','Demo-SCORE'],unit:'Task success (%)',rows:[['Balanced mix',76.2,91.4],['Skewed mix',56.2,52.3]],
    note:'Balanced uses both strategies equally in each group. Skewed uses only Square A in one group and keeps the other group balanced. These are two selected rows from the same table.',
    question:'Which starts lose examples when we remove inconsistent demonstrations?'
  },
  {
    id:'teaching',title:'Can a person teach inside a model?',source:'hi-wm',refs:['hi-wm','rise','hil-serl-dashboard'],
    locator:'Fig. 3 · Table 2 · diffusion policy',
    heading:'A virtual correction can carry over to hardware.',
    intro:'Hi-WM lets an operator rewind a predicted rollout and steer from before a failure. The comparison uses successful model rollouts collected without live teaching. Both policies are tested on the real robot.',
    kind:'paired',labels:['Self-generated successes','With virtual corrections'],unit:'Physical task success (%)',
    rows:[['Fold towel',76.3,92.1],['Push-T',64.7,85.3],['Route rope',70.6,94.1]],
    note:'The post-training budgets are matched. The collection procedure changes both the source of the action and the states selected for teaching.',
    question:'At a matched contact state, what does the operator lose by working through a predictive model?'
  },
  {
    id:'practice',title:'Should we just train longer?',source:'ibrl',refs:['ibrl','hil-serl-dashboard'],
    locator:'Table I · §XII-A–B · drawer opening',
    heading:'The gap shrinks as the robot gets more practice.',
    intro:'Both learners receive 30 demonstrations. IBRL can use an imitation policy to suggest actions while the robot practices. The authors test each condition on 20 trials.',
    kind:'paired',labels:['RLPD','IBRL'],unit:'Drawer-opening success (%)',rows:[['10,000 steps',0,100],['16,000 steps',85,95]],
    note:'People close the drawer when necessary. A side camera checks whether a red patch is visible. Extra practice still requires a reset and a way to score each attempt.',
    question:'What is the cost of 6,000 more steps once we include the time spent resetting the drawer?'
  },
  {
    id:'reuse',title:'Did an old skill help on a new run?',source:'roborsi-reuse',refs:['roborsi-reuse','roborsi-repair','recursia'],
    locator:'Code consolidation · paired LIBERO-Plus evaluation',
    heading:'Reusing skills added 45 successes in 600 trials.',
    intro:'RoboRSI varied access to previously consolidated skills. The model, tools, 120 tasks and five starting seeds per task stayed fixed.',
    kind:'paired',labels:['Skills withheld','Skills available'],unit:'Success on paired starts (%)',rows:[['All 600 episodes',21.5,29]],
    note:'129/600 episodes succeeded without the skills and 174/600 with them. The 7.5 percentage-point difference measures the benefit of using existing code during execution.',
    question:'With the same skills available, can a revised development rule fix a new fault in fewer trials?'
  }
];

function renderPlot(story, taskIndex=0) {
  const panel=document.querySelector('#plot');
  const key=(names)=>'<div class="legend">'+names.map((name,i)=>`<span><i class="c${i}"></i>${name}</span>`).join('')+'</div>';
  const bar=(n,max,color,unit,desc)=>`<div class="bar" aria-label="${desc}"><div class="track"><div class="fill c${color}" style="width:${100*n/max}%"></div></div><b>${n}${unit}</b></div>`;
  if(story.kind==='units'){
    panel.innerHTML=`<div class="measure">${story.unit}</div><div class="unitChart">${story.rows.map(([name,n],i)=>`<div><div class="tally">${`<i class="c${i}"></i>`.repeat(n)}</div><span><b>${n}</b> ${name}</span></div>`).join('')}</div>`;
  } else if(story.kind==='errors'){
    const [task,accuracy,fn,fp]=story.tasks[taskIndex];
    panel.innerHTML=`<div class="switcher" aria-label="Task">${story.tasks.map(([name],i)=>`<button data-task="${i}" aria-pressed="${name===task}">${name}</button>`).join('')}</div>
      <div class="stats">${[['Correct decisions','of all judgments',accuracy],['Missed successes','of actual successes',fn],['False positives','of actual failures',fp]].map(([label,unit,val],i)=>`<div><small>${label}</small><strong>${val}%</strong><span>${unit}</span><div class="track"><div class="fill c${i}" style="width:${val}%"></div></div></div>`).join('')}</div>`;
    panel.querySelectorAll('button').forEach(button=>button.onclick=()=>{
      renderPlot(story,Number(button.dataset.task));
      panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    });
  } else {
    const isCost=story.kind==='cost';
    panel.innerHTML=key(story.labels)+(!isCost?`<div class="measure">${story.unit}</div>`:'')+story.rows.map(([name,a,b,unit])=>{
      const max=isCost?Math.max(a,b):100;
      return `<div class="plotRow"><span>${name}${unit?`<small>${unit}</small>`:''}</span><div>${bar(a,max,0,isCost?'':'%',story.labels[0])}${bar(b,max,1,isCost?'':'%',story.labels[1])}</div></div>`;
    }).join('');
  }
}
function showStory(id) {
  const story=stories.find(item=>item.id===id)||stories[0];
  const ref=records.get(story.source);
  const study=sources[ref.source];
  document.querySelectorAll('[data-story]').forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.story===story.id));
  });
  document.querySelector('#storyBody').innerHTML=`
    <div class="storyMeta"><a href="#study/${ref.slug}">${ref.work} · ${study.year}</a><span>${ref.setting}</span></div>
    <h3>${story.heading}</h3><p>${story.intro}</p>
    <div id="plot"></div>
    <p class="annotation">${story.note}</p>
    <div class="follow"><b>Next experiment</b> ${story.question}</div>
    <div class="storyFoot"><a href="${study.url}" target="_blank" rel="noopener">Source ↗　${story.locator}</a><a href="#compare/${story.refs.join(',')}">Compare protocols →</a></div>`;
  renderPlot(story);
}
function startStories(){
  $('#questions').innerHTML=stories.map(story=>`<button data-story="${story.id}">${story.title}${icon('right')}</button>`).join('');
  $('#questions').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const hash='#evidence/'+button.dataset.story;
    history.replaceState(null,'',hash);
    returnHash=hash;
    showStory(button.dataset.story);
    if(matchMedia('(max-width: 800px)').matches)$('#storyBody').scrollIntoView();
  };
  showStory(location.hash.split('/')[1]);
}
