/* ===== v3: palette, goals, badges, log, lab ===== */
const _t=toast;toast=function(m){try{const l=lsj('ecoLog',[]);l.unshift([new Date().toISOString(),m]);lss('ecoLog',JSON.stringify(l.slice(0,40)))}catch(e){}_t(m);if(!$('app').classList.contains('hidden'))showLog()};
function showLog(){$('logList').innerHTML=lsj('ecoLog',[]).slice(0,15).map(([t,m])=>`<div style="padding:7px 0;border-bottom:1px solid var(--line)"><span class="muted">${esc(t.slice(0,16).replace('T',' '))}</span> · ${esc(m)}</div>`).join('')||'<span class="muted">No activity yet.</span>'}
function clearLog(){lss('ecoLog','[]');showLog()}
let best=+lsg('ecoBest')||0;$('nextQuiz').insertAdjacentHTML('afterend','<p class="small muted" id="bestQ"></p>');const bq=()=>$('bestQ').textContent=best?`Best score: ${best} / ${qs.length}`:'';bq();
const _aq=answerQ;answerQ=function(i){const was=answered;_aq(i);if(!was&&qi==qs.length-1&&score>best){best=score;lss('ecoBest',best);bq();render()}};
$('goalIn').onchange=e=>{lss('ecoGoal',e.target.value);render()};$('recIn').onchange=e=>{lss('ecoRec',e.target.value);render()};
function renderImpact(){const st=stats(),g=+lsg('ecoGoal')||0,rec=Math.min(100,Math.max(0,lsg('ecoRec')===null?50:+lsg('ecoRec')||0));
if(document.activeElement!=$('goalIn'))$('goalIn').value=g||'';if(document.activeElement!=$('recIn'))$('recIn').value=rec;
$('goalBar').style.width=(g?Math.min(100,st.col/g*100):0)+'%';$('goalTxt').textContent=g?`${st.col} of ${g} items collected by an authorised recycler (${Math.min(100,Math.round(st.col/g*100))}%).`:'Set a target to track progress.';
const ew=sum(records.filter(r=>r.routing==ROUTES[3]),estW);$('impTxt').innerHTML=`Handed to authorised recycler: <b>≈ ${ew.toFixed(1)} kg</b> kept out of general waste · potentially recoverable: <b>≈ ${(ew*rec/100).toFixed(1)} kg</b>`;
const B=[['🌱','First audit',records.length>0],['📦','50 items logged',st.T>=50],['🏆','100 items logged',st.T>=100],['✅','Half routed properly',st.route>=.5],['🗣️','30 survey responses',surveys.length>=30],['📅','Drive planned',drives.length>0],['🔒','Checklist complete',cks.length>0&&ckDone()==cks.length],['🧠','Quiz ace (9+)',best>=9]];
$('badges').innerHTML=B.map(([e,n,ok])=>`<div class="guideitem" style="margin:0;text-align:center;opacity:${ok?1:.4}"><div style="font-size:28px;filter:${ok?'none':'grayscale(1)'}">${e}</div><div class="small"><b>${n}</b></div></div>`).join('');showLog()}
const _r2=render;render=function(){_r2();renderImpact()};
const T2={impact:'Impact & Goals',lab:'Eco Lab'},_sp2=showPage;showPage=function(p){_sp2(p);if(T2[p])$('topTitle').textContent=T2[p]};
/* sort-it game */
const GI=[['📱','Old smartphone',0],['🔋','Used AA batteries',1],['🍌','Banana peel',2],['💻','Broken laptop',0],['🔌','Damaged charger cable',0],['🧃','Juice carton',2],['🎧','Dead earphones',0],['🪫','Swollen power bank',1]],GB=['E-waste collection','Battery / hazardous point','General or dry waste'];let gq=[],gs=0,gc=null;
function gNext(){if(!gq.length)gq=[...GI].sort(()=>Math.random()-.5);gc=gq.pop();$('gItem').textContent=gc[0];$('gName').textContent=gc[1];$('gBins').innerHTML=GB.map((b,i)=>`<button class="quizopt" onclick="gPick(${i})">${b}</button>`).join('')}
function gPick(i){if(!gc)return;const c=gc,ok=i==c[2];gc=null;if(ok)gs+=10;$('gScore').textContent='Score '+gs;$('gFb').textContent=(ok?'Correct! +10. ':'Not quite. Answer: '+GB[c[2]]+'. ')+(c[1].includes('Swollen')?'Swollen batteries: do not touch; call trained staff.':'');setTimeout(gNext,1500)}gNext();
/* poster */
const po=()=>{$('poT').textContent=$('pTitle').value||'Say no to e-waste dumping';$('poG').textContent=$('pTag').value||'Segregate. Verify. Recycle responsibly.';$('poI').textContent=$('pInfo').value};['pTitle','pTag','pInfo'].forEach(i=>$(i).oninput=po);po();
function printPoster(){document.body.classList.add('pp');print();setTimeout(()=>document.body.classList.remove('pp'),600)}
/* command palette */
const PG=[['Overview','overview'],['E-Waste Audit','audit'],['Inventory','inventory'],['Awareness Survey','survey'],['Insights & Reports','insights'],['Recycling Guide','guide'],['Collection Drive','drive'],['Eco Quiz','quiz'],['Report & Data','report'],['Impact & Goals','impact'],['Eco Lab','lab']];let palCur=[];
function palItems(q){q=q.toLowerCase();return[...PG.map(([n,p])=>['→ Go to '+n,()=>showPage(p)]),['◐ Toggle dark mode',()=>$('themeBtn').click()],['↓ Export audit CSV',()=>exportCSV()],['＋ New audit record',()=>showPage('audit')],...records.slice(0,200).map(r=>['▣ '+r.category+' · '+(r.loc||'no location')+' ('+r.qty+')',()=>{showPage('inventory');$('searchInventory').value=r.loc||r.category;renderInv()}])].filter(a=>a[0].toLowerCase().includes(q)).slice(0,8)}
function palDraw(){palCur=palItems($('palIn').value);$('palList').innerHTML=palCur.map((a,i)=>`<button class="secondary" style="width:100%;text-align:left;margin:4px 0" onclick="palRun(${i})">${esc(a[0])}</button>`).join('')||'<p class="muted small">No matches</p>'}
function palOpen(){if($('app').classList.contains('hidden'))return;$('pal').classList.remove('hidden');$('pal').style.display='grid';$('palIn').value='';palDraw();$('palIn').focus()}
function palClose(){$('pal').classList.add('hidden');$('pal').style.display=''}function palRun(i){palClose();palCur[i][1]()}
$('palIn').oninput=palDraw;$('palIn').onkeydown=e=>{if(e.key=='Enter'&&palCur.length)palRun(0);if(e.key=='Escape')palClose()};$('pal').onclick=e=>{if(e.target==$('pal'))palClose()};$('palBtn').onclick=palOpen;addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();palOpen()}});
