import assert from 'node:assert/strict'
import {all,past,groups,topicList,byId,daily} from './cards.js'
const prompts=new Set()
for(const card of all){
const {id,prompt,answer,why,source,options,path}=card
assert.ok(prompt&&why&&answer&&source,id)
assert.ok(!/undefined|NaN|find Q\d+ on page|\.pdf/i.test([prompt,answer,why,source].join(' ')),id)
assert.ok(options.length>=3&&options.includes(answer),id)
assert.equal(options.length,new Set(options).size,id)
const [st,s,k,mode,idx]=path.split('/').map(Number)
const g=topicList(st,s)[k]
assert.equal([g.items,g.drills,g.mocks][mode][idx],card,id)
assert.equal(byId.get(id),card,id)
assert.ok(!prompts.has(prompt),id)
prompts.add(prompt)
}
const sets=groups[0].flatMap(m=>[...m.values()]).filter(g=>g.drills.length)
for(const g of sets)assert.equal(g.drills.length,100)
for(let j=0;j<365;j++){
const quiz=daily(new Date(Date.UTC(2027,0,j+1)).toISOString())
assert.equal(new Set(quiz).size,5)
assert.ok(quiz.every(c=>!c.mode&&c.st===0))
}
console.log(all.length,'cards,',past.length,'recalled,',all.filter(q=>q.mode===2).length,'mock,',sets.length,'drill sets')
