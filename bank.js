import {Bookmark,Check,X,ArrowRight,ArrowLeft,RotateCcw,Lightbulb,BookmarkCheck,History,Star,CheckCheck,Timer,Flag,Zap,ArrowUpRight,Target} from 'lucide'
import {trophy} from './stickers'
import {topics} from './data'
import {groups,subject,topicList,sectionCards,groupCards,byId,past,daily} from './cards'

const link=(path,label,cls='')=>'<a href="#bank/'+path+'" class="'+cls+'">'+label+'</a>'
const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const stage=st=>st?'Mains':'Prelims'
export function bankLink(s,k,filter){
let st=Number(filter===2),title=topics[s][k][0]
if(s===4){s=0;title='Data interpretation';st=1}
if(s>2)return ''
const g=groups[st][s].get(title)
return link(g?.path||st+'/'+s,g?'Solve questions →':'Browse subject →','pastlink')
}
export const stats=db=>{
const answers=Object.entries(db.answers||{}).filter(([id,a])=>byId.has(id)&&a)
const correct=answers.filter(([id,a])=>byId.get(id).answer===a).length
const wrong=answers.filter(([id,a])=>byId.get(id).answer!==a).map(([id])=>byId.get(id))
const saved=Object.keys(db.saved||{}).filter(id=>db.saved[id]&&byId.has(id)).map(id=>byId.get(id))
return {correct,attempts:answers.length,wrong,saved}
}
let ticker
export function stopClock(){clearInterval(ticker)}
const progress=(list,db)=>list.filter(c=>db.answers[c.id]!=null).length
const formats=n=>n.toLocaleString('en-IN')
function celebrate(element){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
const rect=element.getBoundingClientRect()
for(let j=0;j<16;j++){
const piece=document.createElement('i')
piece.className='burst'
piece.style.left=rect.left+28+'px'
piece.style.top=rect.top+rect.height/2+'px'
piece.style.background=['#6e43f2','#ff9040','#ffcc1c','#29bc90'][j%4]
document.body.append(piece)
const angle=Math.PI*2*j/16,r=40+(j%3)*27
piece.animate([{opacity:1},{transform:'translate('+Math.cos(angle)*r+'px,'+(Math.sin(angle)*r-15)+'px) rotate(280deg)',opacity:0}],{duration:680,easing:'ease-out'}).onfinish=()=>piece.remove()
}
}
export function bank({box,icon,arrow,db,save,today}){
db.answers??={};db.saved??={};db.reviewed??={};db.activity??={}
const args=location.hash.split('/').slice(1)
let [st,s,k,mode,idx=0]=args.map(Number)
const type=args[0]
let {saved,wrong,correct,attempts}=stats(db)
const custom=['daily','saved','missed'].includes(type)
if(!groups[st])st=0
const switcher='<div class="tabs switches">'+[0,1].map(i=>link(i,stage(i),st===i?'active':'')).join('')+'</div>'
const top='<div class="row bankHead"><h1>Question bank</h1>'+switcher+'</div>'
const back=link(st,'Question bank')
const row=(path,title,sub,ico='',side='')=>link(path,ico+'<div>'+title+'<small>'+sub+'</small></div><em>'+side+'</em>'+icon(arrow),'open drill')
const crumb=parts=>'<div class="crumbs">'+parts.join(icon(arrow,15))+'</div>'
const note='<p class="banknote">Adapted questions use recalled papers and shift mocks from Adda247 and Testbook. Wording, context and choices may differ from the exam. Original drills are labelled separately.</p>'
const challenge=link('daily','<div><strong>'+icon(Zap,16)+' DAILY CHALLENGE</strong><h2>Prelims power-up</h2><p>Five recalled questions, with a fresh mix each day.</p></div><span class="primary">Take challenge '+icon(ArrowRight,16)+'</span>'+trophy,'challenge banner')
const mainNote=st?'<p>Selected Mains questions in three subjects. For writing prompts and awareness tasks, open the <a href="#syllabus">syllabus</a>.</p>':''
const summary='<div class="collections">'+link('saved',icon(Bookmark)+'Saved questions <b>'+saved.length+'</b>')+link('missed',icon(History)+'Try again <b>'+wrong.length+'</b>')+'<span>'+icon(CheckCheck)+'Correct <b>'+correct+' / '+attempts+'</b></span></div>'
if(!custom&&!(s>=0&&s<3&&Number.isInteger(s)))return top+summary+
'<div class="subjects">'+[0,1,2].map(i=>{
let list=sectionCards(st,i),done=progress(list,db),src=list.filter(x=>!x.mode).length, mocks=list.filter(x=>x.mode===2).length
return link(st+'/'+i,box(i)+'<h2>'+subject(i,st)+'</h2><div>'+src+' recalled'+(mocks?' · '+mocks+' mock':'')+(src===list.length?'':' · '+formats(list.length-src-mocks)+' drills')+'</div><div class="bar"><div style="width:'+100*done/list.length+'%"></div></div><div class="row"><span>'+done+' of '+formats(list.length)+' tried</span>'+icon(ArrowRight,22)+'</div>','subjectcard c'+i)
}).join('')+'</div>'+mainNote+(st?'':challenge)+'<section class="bankIndex"><h2>Jump into a topic</h2>'+[0,1,2].map(i=>{
let g=topicList(st,i).filter(g=>g.items.length).sort((a,b)=>b.items.length-a.items.length)[0]
if(!st&&i===0)g=topicList(0,0)[1]
return row(g.path,g.title,subject(i,st),box(i),g.items.length+' recalled')
}).join('')+'</section>'+note
let g,items,title,path,head='',crumbs=''
if(custom){
items=type==='daily'?daily(today):type==='saved'?saved:wrong
title={daily:'Daily challenge',saved:'Saved questions',missed:'Try again'}[type]
idx=items.findIndex(x=>x.id===args[1])
if(idx<0)idx=type==='daily'?Math.max(0,items.findIndex(x=>!db.answers[x.id])):0
path=j=>type+'/'+items[j].id
crumbs=crumb([back,title])
if(!items.length)return crumbs+'<section class="empty">'+icon(type==='saved'?Bookmark:CheckCheck,44)+'<h2>'+title+'</h2><p>'+(type==='saved'?'Bookmark a question to find it here.':'No missed questions waiting. Any incorrect answer will appear here for another try.')+'</p>'+link(0,'Browse questions','primary')+'</section>'
}else{
const sub=st+'/'+s, list=topicList(st,s)
g=list[k]
if(!g)return crumb([back,stage(st)])+'<div class="row bankHead"><h1>'+subject(s,st)+'</h1>'+switcher+'</div><section class="topicIndex">'+list.slice().sort((a,b)=>Number(!!b.items.length)-Number(!!a.items.length)).map(item=>row(item.path,item.title,[item.items.length?item.items.length+' recalled':'',item.mocks.length?item.mocks.length+' mock':'',item.drills.length?item.drills.length+' original drills':''].filter(Boolean).join(' · '),'<span class="num c'+s+'">'+icon(Target,19)+'</span>',progress(groupCards(item),db)+' tried')).join('')+'</section>'+note
title=g.title
crumbs=crumb([link(st,stage(st)),link(sub,subject(s,st))])
const kinds=[g.items,g.drills,g.mocks],available=[0,2,1].filter(i=>kinds[i].length)
if(!available.includes(mode))mode=available[0]
items=kinds[mode]
head='<div class="tabs switches">'+available.map(i=>link(g.path+(i?'/'+i:''),['Recalled','Drills','Mock'][i]+' ('+kinds[i].length+')',mode===i?'active':'')).join('')+'</div>'
path=j=>g.path+'/'+mode+'/'+j
}
if(!items[idx])idx=0
const q=items[idx],id=q.id
const done=!!db.reviewed[id],mark=!!db.saved[id]
const total=items.length
const select='<select id="pick" aria-label="Choose question">'+items.map((c,j)=>'<option value="'+j+'" '+(idx===j?'selected':'')+'>Question '+(j+1)+(db.answers[c.id]?' ✓':'')+'</option>').join('')+'</select>'
const nav=j=>link(path(j),'Next '+icon(ArrowRight),'primary')
const last=idx+1===total
const next=last?'<button class="primary" id="finish">Finish '+icon(Flag,17)+'</button>':nav(idx+1)
const choices=q.options.map((opt,i)=>'<button class="choice" data-index="'+i+'"><b>'+String.fromCharCode(65+i)+'</b><span>'+safe(opt)+'</span></button>').join('')
const prompt=q.prompt.split('\n').map((p,i)=>i?'<div class="formula">'+safe(p)+'</div>':'<h2>'+safe(p)+'</h2>').join('')
const visited=items.filter(c=>db.answers[c.id]).length
const palette=items.map((c,j)=>link(path(j),j+1,(idx===j?'here ':'')+(db.answers[c.id]?db.answers[c.id]===c.answer?'hit':'miss':''))).join('')
const time=Date.now()
db.lastCard=q.path
save()
queueMicrotask(()=>{
const $=id=>document.getElementById(id)
if(!$('pick'))return
$('pick').onchange=e=>location.hash='bank/'+path(+e.target.value)
$('bookmark').onclick=()=>{const set=db.saved[id]=!db.saved[id];save();$('bookmark').innerHTML=icon(set?BookmarkCheck:Bookmark,20);$('bookmark').setAttribute('aria-pressed',!!set)}
$('review').onclick=()=>{const check=db.reviewed[id]=!db.reviewed[id];save();$('review').textContent=check?'✓ Reviewed':'Mark reviewed';$('review').setAttribute('aria-pressed',!!check)}
const opts=[...document.querySelectorAll('.choice')]
function update(){
const n=progress(items,db)
$('solved').textContent=n+' of '+total+' tried'
$('barInner').style.width=n/total*100+'%'
const a=db.answers[id]
const dot=document.querySelector('.here')
dot.classList.toggle('hit',a===q.answer)
dot.classList.toggle('miss',!!a&&a!==q.answer)
$('pick').selectedOptions[0].textContent='Question '+(idx+1)+(a?' ✓':'')
}

const display=(choice,show=false)=>{
stopClock()
const locked=choice!==undefined||show
opts.forEach((o,i)=>{
const value=q.options[i]
o.disabled=locked
o.classList.toggle('right',locked&&value===q.answer)
o.classList.toggle('incorrect',locked&&value===choice&&choice!==q.answer)
o.querySelector('b').innerHTML=locked&&value===q.answer?icon(Check):locked&&value===choice?icon(X):String.fromCharCode(65+i)
})
$('reveal').hidden=locked
const detail=$('feedback')
detail.hidden=!locked
if(!locked){
const tick=()=>{const sec=Math.floor((Date.now()-time)/1000);if($('seconds'))$('seconds').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
tick();ticker=setInterval(tick,1000)
return
}
const ok=choice===q.answer
detail.className=ok?'good':'explain'
detail.innerHTML='<div class="row"><b>'+(ok?'Correct!':show?'Solution':'Correct answer · '+safe(q.answer))+'</b><button class="link" id="retry">'+icon(RotateCcw,15)+' Retry</button></div><p>'+safe(q.why)+'</p>'
$('retry').onclick=()=>{display(undefined);opts[0].focus()}
}
opts.forEach((o,i)=>o.onclick=()=>{
db.answers[id]=q.options[i];db.activity[today]=true;save();display(db.answers[id]);update();if(q.options[i]===q.answer)celebrate(o)
})
$('reveal').onclick=()=>display(undefined,true)
display(type==='missed'?undefined:db.answers[id])
if($('finish'))$('finish').onclick=()=>{
const n=progress(items,db), correct=items.filter(c=>db.answers[c.id]===c.answer).length
const remaining=items.findIndex(c=>!db.answers[c.id])
const missed=items.findIndex(c=>db.answers[c.id]&&db.answers[c.id]!==c.answer)
document.querySelector('.playArea').innerHTML='<section class="empty">'+icon(Star,46)+'<h2>'+correct+' correct out of '+n+' attempted</h2><p>'+title+' · '+(total-n)+' unanswered</p><div class="tabs">'+(remaining>=0?link(path(remaining),'Continue set','primary'):'')+(missed>=0?link('missed/'+items[missed].id,'Review mistakes','outline'):'')+link(0,'All subjects','outline')+'</div></section>'
stopClock()
}
})
return crumbs+'<div class="row bankHead"><h1>'+title+'</h1>'+head+'</div><div class="playArea"><section class="play"><div class="row"><strong>Question '+(idx+1)+' of '+total+'</strong><div class="utilities"><span>'+icon(Timer,17)+'<span id="seconds">0:00</span></span><button title="Save question" aria-label="Save question" aria-pressed="'+mark+'" id="bookmark">'+icon(mark?BookmarkCheck:Bookmark,20)+'</button></div></div>'+prompt+'<small class="source">'+q.source+'</small><div class="answers">'+choices+'</div><div id="feedback" role="status" hidden></div><div class="row helpers"><button id="reveal" class="link">'+icon(Lightbulb,17)+'Show answer</button><button id="review" aria-pressed="'+done+'">'+(done?'✓ Reviewed':'Mark reviewed')+'</button></div><div class="row navigation">'+(idx?link(path(idx-1),icon(ArrowLeft,17)+' Previous','outline'):'<span></span>')+next+'</div></section><aside><section class="palette"><h2>Your progress</h2><div id="solved">'+visited+' of '+total+' tried</div><div class="bar"><div id="barInner" style="width:'+visited/total*100+'%"></div></div>'+select+'<div class="dots">'+palette+'</div><small><i></i>Correct <i></i>Retry</small></section>'+link('saved',icon(Bookmark)+' Saved questions '+icon(arrow),'bookmarkLink')+'</aside></div>'+(mode===1?'':note)
}
