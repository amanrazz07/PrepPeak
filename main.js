import {bank,bankLink,stats,stopClock} from './bank'
import '@fontsource-variable/dm-sans'
import './style.css'
import './peak.css'
import tiger from './tiger.png'
const tigerAsset=tiger.startsWith('data:')?URL.createObjectURL(new Blob([Uint8Array.from(atob(tiger.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/png'})):tiger
import {logo,trophy,scribble,orbit} from './stickers'
import {daily} from './cards'
import {Zap,Rocket,Bookmark,History,CheckCheck,Goal,ChevronDown,Play,Star} from 'lucide'
import {subjects,topics,phases,links,notice} from './data'
import {LayoutDashboard,BookOpen,Map,LibraryBig,Target,Flame,CalendarDays,ChevronRight,ArrowRight,Calculator,Brain,Languages,Landmark,ChartNoAxesCombined,PenLine,MessagesSquare,Clock,Check,X,Settings2,Layers,ArrowUpRight,Timer,Plus,GraduationCap,ClipboardList} from 'lucide'
const icon=(svg,n=18)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+svg.map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
const pages=['Dashboard','Syllabus','Roadmap','Practice','Resources','Question bank'],icons=[LayoutDashboard,BookOpen,Map,Target,LibraryBig,ClipboardList],si=[Calculator,Brain,BookOpen,Landmark,ChartNoAxesCombined,PenLine,MessagesSquare]
const $=s=>document.querySelector(s),dia=$('dialog'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let now=new Date(),today=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
const db=JSON.parse(localStorage.getItem('peak27')||'null')||{start:today,name:'A',days:{},done:{},notes:{},scores:[],mins:180}
const save=()=>localStorage.setItem('peak27',JSON.stringify(db))
save()
let page,week,phase,tasks,day,log,filter=0
const sum=o=>Object.values(o).filter(Boolean).length
const box=i=>`<span class="box c${i}">${icon(si[i],22)}</span>`
const btn=(label,a,c='link')=>`<button class="${c}" data-act="${a}">${label}</button>`
const tick=(on,a,label)=>`<button class="check ${on?'on':''}" aria-pressed="${!!on}" aria-label="${esc(label)}" data-act="${a}">${on?icon(Check,15):''}</button>`
const bar=p=>`<div class="bar"><div style="width:${p}%"></div></div>`
const link=([title,url])=>`<a href="${url}" target="_blank" rel="noopener">${title} ${icon(ArrowUpRight,16)}</a>`
function render(){
stopClock()
page=location.hash.startsWith('#bank')?5:Math.max(0,pages.findIndex(p=>p.toLowerCase()===location.hash.slice(1)))
day=Math.max(0,(Date.parse(today)-Date.parse(db.start))/86400000)
week=Math.min(24,1+Math.floor(day/7));phase=Math.floor((week-1)/6)
log=db.days[today]??={}
let streak=0
for(let d=0;d<=Object.keys(db.days).length+Object.keys(db.activity||{}).length;d++){
const date=new Date(Date.parse(today)-86400000*d).toISOString().slice(0,10)
if(sum(db.days[date]||{})||db.activity?.[date])streak++
else if(d)break
}
const focus=[
[0,0,0,0],[0,0,2,0],[5,2,0,1],[6,6,6,0],[4,7,5,2],[2,1,4,1],
[8,7,7,3],[10,8,9,4],[11,9,10,5],[9,10,11,3],[14,12,8,6],[15,14,3,4],
[2,5,5,1],[3,11,7,3],[7,15,0,0],[15,14,11,6],[1,13,0,7],[13,4,4,5],
[4,7,6,0],[12,3,3,2],[14,12,10,4],[10,8,9,3],[6,10,11,5],[0,1,0,1]
][week-1]
tasks=[0,1,2,3,day%7===6?6:day%2?5:4].map((i,j)=>{
const k=i===3?(day%2?1+Math.floor(day/2)%11:0):i===6?Math.floor(day/7)%4:i===5?Math.floor(day/2)%4:
day%7<2?focus[i===4?3:i]:(i===4?Math.floor(day/2):5*Math.floor(day/7)+day%7-2)%topics[i].length
return [i,k,Math.round([45,45,30,30,30][j]*db.mins/180)]})
$('header').innerHTML=`<div class="wrap"><a class="logo" href="#dashboard">${logo}Prep<span>Peak</span></a><nav>${[0,5,1,2,3,4].map(i=>pages[i]).map(p=>{let i=pages.indexOf(p);return `<a href="#${i===5?'bank':p.toLowerCase()}" class="${i===page?'active':''}">${icon(icons[i])}<span>${p}</span></a>`}).join('')}</nav><div class="user">${btn(icon(Flame,20)+' '+streak+' day streak','streak','streak')}${btn(esc(db.name[0].toUpperCase()),'settings','avatar')}</div></div>`
$('main').innerHTML=[dashboard,syllabus,roadmap,practice,resources,()=>bank({box,icon,arrow:ChevronRight,db,save,today})][page]()+`<footer>Independent study planner · Saved in this browser · Based on the ${link(['2026 SBI notice',notice])}. Recheck the 2027 notification.</footer>`
}
function dashboard(){
const n=sum(log),{correct,attempts,wrong,saved}=stats(db)
const todaySet=daily(today),played=todaySet.filter(q=>db.answers?.[q.id]).length
const next=todaySet.find(q=>!db.answers?.[q.id])
const resume=db.lastCard
return `<section class="hero">
<div class="aura"></div><div class="dotscreen"></div>${orbit}<img class="tiger" src="${tigerAsset}" alt="Tiger in headphones studying at a desk">
<div class="intro"><span class="pill">${icon(Goal,17)} First attempt</span>
<h1>SBI PO <span>2027${scribble}</span></h1>
<div class="meta">Week ${week} of 24 <i></i> Phase ${phase+1} · ${phases[phase][0]}</div>
<div class="heroActions"><a class="primary" href="#bank${resume?'/'+resume:''}">${icon(Zap,18)} ${resume?'Resume practice':'Start practice'} ${icon(ArrowRight,18)}</a><a class="roadLink" href="#roadmap">${icon(Map,18)} View roadmap</a></div></div></section>
<div class="grid"><div><section class="plan"><div class="row"><h2>Today’s plan</h2><div class="date">${icon(CalendarDays,17)} ${now.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</div></div>
<div class="row sub"><span>${n} of 5 tasks completed</span><strong>${n*20}%</strong></div>${bar(n*20)}
<div class="tasks">${tasks.map(([i,k,m],j)=>`<div class="task ${log[j]?'completed':''}">${tick(log[j],'task '+j,topics[i][k][0])}${btn(box(i)+'<div><b>'+topics[i][k][0]+'</b><small>'+subjects[i]+'</small></div><em>'+icon(Clock,15)+m+' min</em>'+icon(ChevronRight),'topic '+i+' '+k+' '+j,'open')}</div>`).join('')}</div>
<div class="row bottom">${icon(Clock,16)} ${tasks.reduce((s,t,j)=>s+(log[j]?0:t[2]),0)} min remaining ${btn(icon(Settings2,16)+' Edit plan','settings')}</div></section>
<section><h2>Week ${week} · ${phases[phase][0]}</h2><p>${phases[phase][2]}</p><a href="#practice">Practice & mock log ${icon(ArrowRight,16)}</a></section></div>
<aside>
<section class="challenge">${trophy}<div><strong>${icon(Zap,16)} DAILY CHALLENGE</strong><h2>${played===5?'Challenge complete!':'Prelims power-up'}</h2><p>${played?played+' of 5 attempted':'5 questions · Mixed topics'}</p><a class="primary" href="#bank/daily${next?'/'+next.id:''}">${played===5?'Review':played?'Continue':'Take challenge'} ${icon(ArrowRight,17)}</a></div></section>
<section class="miniStats"><div class="row"><h2>Practice stats</h2><a href="#bank">Question bank ${icon(ChevronRight,16)}</a></div>
<div class="statsLine"><div>${icon(Target,19)}<b>${attempts}</b><small>Attempted</small></div><div>${icon(CheckCheck,19)}<b>${correct}</b><small>Correct</small></div><div>${icon(Goal,19)}<b>${attempts?Math.round(correct/attempts*100)+'%':'—'}</b><small>Accuracy</small></div></div>
<a href="#bank/missed">${icon(History,17)} Review mistakes <span>${wrong.length}</span>${icon(ChevronRight,15)}</a><a href="#bank/saved">${icon(Bookmark,17)} Saved questions <span>${saved.length}</span>${icon(ChevronRight,15)}</a></section>
<section><div class="row"><h2>Syllabus progress</h2><a href="#syllabus">View all ${icon(ChevronRight,16)}</a></div>
${subjects.map((s,i)=>{const n=topics[i].filter((_,k)=>db.done[i+'-'+k]).length;return btn(`<div class="row">${icon(si[i],18)}<b>${s}</b><span>${n}/${topics[i].length}</span></div>${bar(n/topics[i].length*100)}`,'subject '+i,'progress c'+i)}).join('')}</section></aside></div>`
}
function title(t,p){return '<h1>'+t+'</h1><p>'+p+'</p>'}
function syllabus(){
return '<div class="past"><a href="#bank">Open question bank →</a></div>'+title('Syllabus','A study checklist based on SBI’s sections and common question types. Mark a topic after two successful practice sets. Your daily tasks are tracked separately.')+
`<div class="tabs">${['All topics','Prelims','Mains','Phase III'].map((s,i)=>btn(s,'filter '+i,filter===i?'primary':'outline')).join('')}</div>`+
subjects.map((s,i)=>{
const list=filter===1?topics[i].slice(0,[16,12,11][i]):topics[i];if(filter===1&&i>2||filter===2&&i===6||filter===3&&i!==6)return ''
return `<details id="s${i}"><summary>${box(i)}${s}<small>${list.filter((_,k)=>db.done[i+'-'+k]).length} / ${list.length}</small>${icon(ChevronRight)}</summary>${topics[i].map(([t],k)=>filter===1&&(i===1&&k>=12||i===2&&k===11)?'':`<div class="task">${tick(db.done[i+'-'+k],'master '+i+' '+k,t)}${btn(t+icon(ChevronRight),'topic '+i+' '+k,'open')}${bankLink(i,k,filter)}</div>`).join('')}</details>`}).join('')
}
function roadmap(){
return title('Your 24-week roadmap','Start from your first study day. This is a flexible training schedule, independent of SBI’s exam dates.')+
`<section class="row">Week ${week} of 24 · ${db.mins} min/day ${btn('Adjust plan','settings')}</section>`+
phases.map(([t,w,p],i)=>`<section class="phase ${phase===i?'current':''}"><strong>${w} ${phase===i?'· Current phase':''}</strong><h2>${i+1}. ${t}</h2><p>${p}</p>${[
'1 · Take a baseline test|2 · Fractions, inequalities and grammar|3 · Ratios, directions and comprehension|4 · Averages, coding and vocabulary|5 · Percentages, seating and tables|6 · Three timed sections and error review',
'7 · Interest and linear puzzles|8 · Work rates and circular seating|9 · Motion and floor puzzles|10 · Mixtures and caselets|11 · Counting, probability and input-output|12 · Mixed DI and section diagnostics',
'13 · Question selection and skipping|14 · Dense reasoning sets|15 · Financial awareness recall|16 · Complex DI and comparisons|17 · Reading speed and typed writing|18 · Review your three weakest topics',
'19 · Simulate sectional timers|20 · Revise monthly news and formulas|21 · Full Mains simulation|22 · Fix repeat mistakes|23 · Practise exam-day pacing|24 · Consolidate short notes and rest'][i].split('|').map(l=>'<p>Week '+l+'</p>').join('')}</section>`).join('')+
`<section><h2>When the notification arrives</h2><p>Confirm eligibility, apply early and save the receipt. If time is short, merge weeks in pairs and retain mock reviews. If the exam is later, repeat weeks 19–22 with fresh papers. Use the daily tasks as rotating drills and replace them with the weekly mock on test days.</p><h3>After Prelims</h3><p>Move straight to Mains. Each week complete two full papers, two typed writing blocks and a banking recall test. Review every section separately. After Mains, rehearse three interviews and two group discussions each week. Prepare original documents and check the call letter.</p><a href="#resources">Check exam pattern ${icon(ArrowRight)}</a></section>`
}
function resources(){
return title('Resources & exam guide','SBI PO 2026–27 · CRPD/PO/2026-27/09. The 2027 pattern and dates are unconfirmed. Check SBI Careers for changes.')+
`<section><h2>Exam pattern</h2>${['Prelims · 100 marks · 60 minutes','Mains · 230 marks · 210 minutes'].map((s,i)=>`<h3>${s}</h3><table><thead><tr><th>Section</th><th>Qs</th><th>Marks</th><th>Min</th></tr></thead><tbody>${(i?['Reasoning & Computer Aptitude|40|60|50','Data Analysis & Interpretation|30|60|45','General Awareness, Economy & Banking|60|60|45','English Language|40|20|40','Descriptive communication|3|30|30']:['English Language|40|—|20','Quantitative Aptitude|30|—|20','Reasoning Ability|30|—|20']).map(r=>'<tr><td>'+r.split('|').join('</td><td>')+'</td></tr>').join('')}</tbody></table><p>${i?'Clear each section, including writing. Immediately after objective questions, type an email, a situation analysis and either a report or a précis. Practise all three in one 30-minute sitting.':'Combined score only. No sectional cutoff. Prelims screens candidates and carries no final weight.'}</p>`).join('')}
<p>Both stages use section timers. Wrong objective answers cost one quarter of the question’s marks. Blanks carry no penalty.</p><h3>Phase III & final merit</h3><p>Mandatory psychometric profiling, group exercise (20) and personal interview (30). Qualify Mains and Phase III separately. Final score = Mains × 75/230 + group and interview total × 25/50.</p>${link(['Read SBI’s original notice',notice])}</section>
<section><h2>Application checklist</h2><p>Check nationality, graduation proof deadline, age reference date, category relaxations and attempt rules in the 2027 advertisement. Gather ID, marksheets and applicable certificates. Prepare the required scans to SBI’s specifications. Verify your form before payment, save confirmation and check call letters for each stage.</p></section>
<section><h2>Study sources</h2>${links.map(l=>'<p>'+link(l)+'</p>').join('')}<p>Use NCERT maths for weak fundamentals. Keep one monthly notebook for RBI decisions, schemes and economic indicators. For mock tests, choose papers matching the section counts and timers above.</p></section>`
}
import {quiz} from './quiz'
function practice(){
return '<div class="past"><a href="#bank">Open question bank →</a></div>'+title('Practice','25 original foundation questions with explanations. Use the mock log for full-length papers taken separately.')+
`<section class="row"><h2>Mixed quiz · 10 min</h2>${btn('Start quiz '+icon(ArrowRight),'quiz 5','primary')}</section>
<section><h2>Calculation sprint</h2><p>10 fresh arithmetic questions in 5 minutes. Practise percentages, ratios, averages, speed and simplification.</p>${btn('Start sprint','quiz 6','outline')}</section>
<section><h2>Subject drills</h2>${subjects.slice(0,5).map((s,i)=>btn(box(i)+s+'<small>5 min</small>'+icon(ChevronRight),'quiz '+i,'open drill')).join('')}</section>
<section><div class="row"><h2>Score history</h2>${btn(icon(Plus)+' Log mock','mock')}</div>${db.scores.length?db.scores.map(([date,s,score,note],i)=>`<div class="task"><div><small>${date}</small><b>${s} · ${score}</b><p>${esc(note)}</p></div>${btn('Remove','remove '+i)}</div>`).join(''):'<p>Your quiz results and mock scores will appear here.</p>'}</section>`
}
function modal(t,body){
dia.innerHTML='<div class="row"><h2>'+t+'</h2>'+btn(icon(X,21),'close','close')+'</div>'+body
if(!dia.open)dia.showModal()
dia.scrollTop=0
}
let timer,qs,pos,end,answers
function showQ(){
let item=qs[pos]
modal('Question '+(pos+1)+' / '+qs.length,'<strong id="time"></strong><h3>'+item.q+'</h3>'+item.options.map((a,i)=>btn(a,'answer '+i,'outline option')).join('')+btn('Skip','answer 4'))
clock()
}
function clock(){
const left=Math.ceil((end-Date.now())/1000)
if(left<=0)return finish()
$('#time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' remaining'
}
function finish(){
clearInterval(timer)
let correct=qs.filter((q,i)=>answers[i]===q.a).length,wrong=answers.filter(Boolean).length-correct
const score=(correct-.25*wrong)+' / '+qs.length
db.activity??={};db.activity[today]=true;db.scores.unshift([today,qs.label,score,correct+' correct · '+wrong+' wrong · '+(qs.length-wrong-correct)+' skipped'])
save();render()
modal('Result · '+score,'<p>'+db.scores[0][3]+'</p>'+qs.map(({q,a,e},i)=>'<h3>'+q+'</h3><small>Your answer · '+(answers[i]||'Skipped')+'</small><p><b>'+a+'</b> · '+e+'</p>').join('')+btn('Done','close','primary'))
}
dia.onclose=()=>clearInterval(timer)
window.onhashchange=()=>{dia.close();render();scrollTo(0,0)}
document.addEventListener('click',e=>{
const action=e.target.closest('[data-act]')?.dataset.act
if(!action)return
const [a,x,y,z]=action.split(' '),i=+x,k=+y,id=x+'-'+y
if(a==='close')dia.close()
if(a==='task'){log[i]=!log[i];save();dia.close();render()}
if(a==='topic'){
const [t,p]=topics[i][k]
modal(t,`<strong>${subjects[i]}</strong><p>${p}</p>${bankLink(i,k,page===1?filter:0)}${i===3?links.slice(2,4).map(link).join(' '):''}<label>Study notes<textarea placeholder="Key ideas, errors and what to revise…">${esc(db.notes[id]||'')}</textarea></label><small>Notes save automatically in this browser.</small><div class="tabs">${z!==undefined?btn(log[z]?'Undo task':'Complete task','task '+z,'primary'):''}${btn(db.done[id]?'Undo mastery':'Mark as mastered','master '+i+' '+k,'outline')}</div>`)
$('textarea').oninput=e=>{db.notes[id]=e.target.value;save()}
}
if(a==='master'){
db.done[id]=!db.done[id];save();dia.close()
let open=[...document.querySelectorAll('details[open]')].map(d=>d.id)
render();open.forEach(id=>$('#'+id).open=true)
}
if(a==='filter'){filter=i;render()}
if(a==='subject'){filter=0;history.pushState({},'','#syllabus');render();let d=$('#s'+i);d.open=true;d.scrollIntoView()}
if(a==='streak'){
const dates=[...new Set([...Object.keys(db.days).filter(d=>sum(db.days[d])),...Object.keys(db.activity||{})])].sort().reverse()
modal('Study streak','<p>Complete a task or answer a question in the bank each day. You have studied on '+dates.length+' days.</p>'+dates.map(d=>'<p>'+d+' · '+sum(db.days[d]||{})+' tasks'+(db.activity?.[d]?' · Practice':'')+'</p>').join(''))
}
if(a==='settings'){
modal('Study settings',`<form><label>First name<input required maxlength="32" value="${esc(db.name)}"></label><label>Roadmap start date<input required type="date" max="${today}" value="${db.start}"></label><label>Daily study time<select>${[60,120,180,240,300,360].map(n=>'<option value="'+n+'" '+(n===db.mins?'selected':'')+'>'+n/60+' hours</option>').join('')}</select></label><p>Changing the start date rotates your daily topics and resets today’s tasks. Notes and mastery are retained.</p>${btn('Save plan','submit','primary')}</form>`)
$('form').onsubmit=e=>{e.preventDefault();let [name,start,m]=e.target.elements;db.name=name.value.trim()||'A';if(start.value!==db.start)db.days[today]={};db.start=start.value;db.mins=+m.value;save();dia.close();render()}
}
if(a==='quiz'){qs=quiz(i);qs.label=i===6?'Calculation sprint':subjects.slice(0,5)[i]||'Mixed quiz';pos=0;answers=[];end=Date.now()+qs.length*(i===6?30000:60000);timer=setInterval(clock,500);showQ()}
if(a==='answer'){answers.push(qs[pos].options[i]);if(++pos===qs.length)finish();else showQ()}
if(a==='remove'){db.scores.splice(i,1);save();render()}
if(a==='mock'){
modal('Log a mock test',`<form><label>Paper<select><option>Prelims</option><option>Mains</option></select></label><label>Net score out of <span>100</span><input required type="number" min="-25" max="100" step="any"></label><label>Review<textarea placeholder="What cost marks? What will you change next time?"></textarea></label>${btn('Save result','submit','primary')}</form>`)
$('select').onchange=e=>{$('input').max=$('form span').textContent=e.target.selectedIndex?230:100;$('input').min=e.target.selectedIndex?-50:-25}
$('form').onsubmit=e=>{e.preventDefault();let [s,v,n]=e.target.elements;db.scores.unshift([today,s.value,v.value+' / '+v.max,n.value]);save();dia.close();render()}
}
})
render()
setInterval(()=>{if(new Date().toDateString()!==now.toDateString()&&!dia.open)location.reload()},30000)
