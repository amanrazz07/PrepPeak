import relations from './relations.json' with {type:'json'}
import {subjects,topics} from './data.js'
import {extra,recalled} from './numbers.js'
import {language,thinking} from './drills.js'
import {adapted,words} from './adaptations.js'
import {families} from './puzzles.js'

const dates={0:'4 Aug · Shift 1',1:'4 Aug · Shift 2',5:'24 Mar · Shift 1',7:'16 Mar · Shift 1',9:'8 Mar · Shift 1',11:'8 Mar · Shift 2',13:'8 Mar · Shift 3',14:'8 Mar · Shift 4',18:'1 Nov',53:'4 Jan',54:'5 Jan'}
const years=i=>i===100?'2018':i<5?'2025':i<18?'2024–25':i<26?'2023':i<=44?'2022':i<=52?'2021':i<57?'2020–21':i<61?'2019':'2018'
const mocks={19:2,21:3,23:4,28:2,29:3,30:4,31:5,32:6,33:4,34:8,36:10,38:11,40:12,42:7,45:2,46:5,47:6,48:7,49:8,50:1}
const special={
'14.57':['I alone','II alone','Both together only','Neither is enough'],
'63.73':['The first sum is larger','The second sum is larger','Both are equal','Cannot determine'],
'100.1':['Product is always larger','Sum is always larger','Always equal','No fixed order']
}
export const subject=(s,st)=>st&&s===0?'Data Analysis & Interpretation':st&&s===1?'Reasoning & Computer Aptitude':subjects[s]
const seed=id=>[...id].reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),7)
function options(id,a,original){
let list=original?.map(String)??special[id]
const correct=String(a)
if(!list){
if(correct.includes('/')){
const [n,d]=correct.split('/').map(Number)
list=[n,n+1,n-1,n+2].map(x=>x+'/'+d)
}else{
if(!Number.isFinite(+a))throw Error(id+' missing choices')
const delta=Math.max(1,10**(Math.floor(Math.log10(Math.abs(+a)||1))-1))
list=[correct,...[1,-1,2,-2,3,4].map(v=>Math.round((+a+delta*v)*100)/100).filter(x=>x>=0).slice(0,3).map(String)]
}}
list=[...new Set(list)]
let state=seed(id+'-order')
for(let j=list.length-1;j>0;j--){state=(Math.imul(state,1664525)+1013904223)>>>0;let k=state%(j+1);[list[j],list[k]]=[list[k],list[j]]}
return list
}
export const groups=[Array.from({length:3},()=>new Map()),Array.from({length:3},()=>new Map())]
export const byId=new Map()
function pack(st,s,t){
const map=groups[st][s]
if(!map.has(t))map.set(t,{title:t,st,s,items:[],mocks:[],drills:[],path:st+'/'+s+'/'+map.size})
return map.get(t)
}
function add(g,id,mode,[prompt,answer,why,opts],source){
const bucket=[g.items,g.drills,g.mocks][mode]
const card={id,prompt,answer:String(answer),why,options:options(id,answer,opts),source,path:g.path+'/'+mode+'/'+bucket.length,title:g.title,st:g.st,s:g.s,mode}
bucket.push(card)
byId.set(id,card)
}
for(let s=0;s<3;s++)for(let k=0;k<[16,12,11][s];k++){
const g=pack(0,s,topics[s][k][0])
for(let j=0;j<100;j++)add(g,(s?'drill-'+s:'extra')+'-'+k+'-'+j,1,[extra,thinking,language][s](k,j),'PrepPeak · Original drill')
}
const numbers=Object.entries(recalled).map(([id,row])=>[id,1,...row])
const used=new Set()
for(const [id,topic,...content] of [...numbers,...adapted,...relations,...words,...families]){
const [i,n]=id.split('.').map(Number)
const st=+[2,3,4,15,16,17,25,44,52,59].includes(i)
const t=typeof topic==='number'?topic===16?'Data interpretation':topics[0][topic][0]:topic
const s=t==='Vocabulary in context'?2:topics[1].some(([label])=>label===t)?1:0
if(used.has(content[0]))continue
used.add(content[0])
const label=mocks[i]?'Shift mock '+mocks[i]:dates[i]||([2,3,4].includes(i)?'13 Sep':[15,16,17].includes(i)?'5 May':'')
const src=['SBI PO '+years(i),st?'Mains':'Prelims',label,i===100?'':'Q'+n,i===100?'Testbook':'Adda247',mocks[i]?'Adapted mock':'Memory-based adaptation'].filter(Boolean).join(' · ')
add(pack(st,s,t),id,mocks[i]?2:0,content,src)
}
export const all=[...byId.values()]
export const past=all.filter(x=>!x.mode)
export const daily=date=>{
const j=Math.floor(Date.parse(date)/86400000)
return [0,1,2,0,1].map((s,i)=>{
const set=past.filter(q=>q.s===s&&q.st===0)
return set[(j+i*5)%set.length]
})
}
export const topicList=(st,s)=>[...groups[st][s].values()]
export const groupCards=g=>[...g.items,...g.mocks,...g.drills]
export const sectionCards=(st,s)=>topicList(st,s).flatMap(groupCards)
