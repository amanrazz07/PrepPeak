const names='Asha Ravi Kabir Mira Isha Arun Neha Jay Leela Dev Kiran Pari Ria Amol Jia Arjun Tanya Yusuf Anil Sam'.split(' ')
const words='BANK CARD SBIN LOAN GOLD NOTE COIN BOND CASH LEND'.split(' ')
const shift=(word,d)=>[...word].map(l=>String.fromCharCode((l.charCodeAt(0)-65+d)%26+65)).join('')
export function thinking(k,j){
const a=j%10,b=Math.floor(j/10),x=3+a,y=2+b
const [A,B,C,D,E]=[0,1,2,3,4].map(d=>names[(a+d*[1,2,3,4,6,7,8,9,11,12][b])%20])
const [p,q,r,s]=[0,1,2,3].map(d=>String.fromCharCode(65+(a+d*(b+1))%23))
const total=30+a*2+b, rank=x+y
const pairs=['Mother','Father','Sister','Brother']
const side=['west','north','east','south'],f=b%4, direction=side[(f+1)%4]
const month='January February March April May June July August September October November December'.split(' ')
const shiftBy=1+b
const company=['Pune','Jaipur','Mumbai','Chennai','Delhi','Kolkata','Surat','Patna','Kochi','Lucknow']
const towns=[0,1,2,3].map(i=>company[(b+i)%10])
const code=words[a]
const person=(d)=>names[(a+d)%20]
return [
()=>['Which comparison must hold?\n'+p+' ≥ '+q+' '+(b%2?'≤':'<')+' '+r+' < '+s,(b%2?q+' < '+s:q+' < '+s),'Read from '+q+' to '+s+'. The last step is strict, so the combined relation is strict.',[q+' < '+s,p+' < '+s,p+' > '+r,r+' = '+p]],
()=>['Suppose all '+p+' are '+q+', no '+q+' are '+r+' and some '+s+' are '+p+'. Which follows?', 'Some '+s+' are not '+r,'The '+s+' that are '+p+' are also '+q+'. They cannot be '+r+'.',['Some '+s+' are not '+r,'All '+s+' are '+p,'Some '+p+' are '+r,'No '+s+' are '+q]],
()=>['Walk '+(x+5)+' m '+side[f]+', turn right and walk '+(y+x)+' m, then turn right and walk '+(x+5)+' m. Where are you from the start?',(y+x)+' m '+direction,'The first and third moves cancel. Only the first right turn matters.',side.map(s=>(y+x)+' m '+s)],
()=>[person(0)+' is the '+(b%2?'brother':'sister')+' of '+person(b+1)+'. Their '+(b%4<2?'mother':'father')+' is '+person(12)+'. How is '+(b%4<2?person(12):person(0))+' related to '+person(b+1)+'?',b%4<2?'Mother':b%2?'Brother':'Sister',b%4<2?'Both siblings share the stated parent.':'The question asks for the sibling, not the parent.',pairs],
()=>['There are '+total+' people in line. '+A+' stands '+rank+' from the front. After moving '+x+' places forward, what is the rank from the back?',total-y+1,'The new rank from the front is '+y+'. Subtract from '+total+' and add one.'],
()=>['Read the string from the left. What is '+(a%4+1)+' places to the right of the first digit?\n'+code+' '+(b+1)+' '+p+' '+q+' '+r+' '+s,[p,q,r,s][a%4],'Count starting after the first digit. The four symbols are '+[p,q,r,s].join(', ')+'.',[p,q,r,s]],
()=>['With a fixed forward alphabet shift, BANK becomes '+shift('BANK',shiftBy)+'. What is the code for '+(a?code:'WORD')+'?',shift(a?code:'WORD',shiftBy),'Move every letter forward '+shiftBy+' places, wrapping after Z.',[0,1,2,-1].map(d=>shift(a?code:'WORD',shiftBy+d))],
()=>['Five people face north. '+A+' is at the far left. '+B+' is immediately left of '+C+'. '+D+' is immediately right of '+C+'. '+E+' sits somewhere to the right of '+D+'. Who sits in the middle?',C,'Left to right the only order is '+[A,B,C,D,E].join(', ')+'.',[B,C,D,E]],
()=>['Five people face the centre. '+B+' sits immediately left of '+A+', with '+C+' immediately left of '+B+'. '+E+' sits immediately right of '+A+'. Who sits second to the right of '+A+'?',D,'Clockwise the order is '+[A,B,C,D,E].join(', ')+'. Left is clockwise for people facing inwards.',[B,C,D,E]],
()=>['In a building with '+(total+1)+' floors, numbered from 1, '+A+' lives '+x+' floors below the top. '+B+' lives '+y+' floors below '+A+'. Which floor does '+B+' live on?',total+1-x-y,'Subtract both vertical gaps from the top floor number.'],
()=>[person(0)+' starts in '+month[b]+'. '+person(2)+' starts one month later. '+person(5)+' starts one month after '+person(2)+'. In which month does '+person(5)+' start?',month[b+2],'Count two months forward from '+month[b]+'.',[0,1,2,3].map(i=>month[(b+i)%12])],
()=>[[person(0),person(1),person(2),person(3)].join(', ')+' each work in a different city among '+towns.join(', ')+'. '+person(0)+' is in '+towns[0]+', '+person(1)+' is in '+towns[1]+' and '+person(2)+' is not in '+towns[2]+'. Where does '+person(3)+' work?',towns[2],'Only '+towns[2]+' and '+towns[3]+' remain. '+person(2)+' must take '+towns[3]+'.',towns]
][k]()
}
const nouns='officer clerk auditor analyst manager applicant director adviser cashier supervisor'.split(' ')
const events=['reports','loans','projects','accounts','files','requests','transactions','decisions','claims','contracts']
const actions='approved checked reviewed recorded processed signed verified examined updated accepted'.split(' ')
export function language(k,j){
let a=j%10,b=Math.floor(j/10),n=nouns[a],e=events[b],v=actions[(a+b)%10],name=names[a]
const plural=(a+b)%2===1
const intro='The '+n+(plural?'s':'')+' responsible for the '+e
const forms=['has','have','having','to have']
const statements=[
'The '+n+' asked for the '+e+'.',
'The '+e+' arrived an hour later.',
'After checking them, the '+n+' found one error.',
'That error was corrected the next morning.'
]
const order=[[2,3,1,0],[3,2,0,1],[1,3,2,0],[2,1,0,3]][j%4]
const key=[0,1,2,3].map(i=>'ABCD'[order.indexOf(i)]).join('')
const qty=35+a*5,ret=6+(a*3+b)%9,late=1+(a+2*b)%5
const parts=[
['carefully','Adverb','It modifies the action.'],
['the','Article','The is a definite article.'],
[n,'Noun','It names a person by profession.'],
[v,'Verb','It expresses what the subject did.'],
[e,'Noun','It names the items acted on.']
][(b+a)%5]
const timeline=[
['By the time '+name+' arrived yesterday, the '+n+' ___ already '+v+' the '+e+'.','had','The action was complete before a second event in the past. Use the past perfect.'],
['The '+n+' ___ just '+v+' the '+e+'. The ink is still wet. Choose the present perfect.','has','The singular subject takes has with the past participle.'],
['By this time next week the '+n+' ___ '+v+' all the '+e+'. Use the future perfect.','will have','Use will have with a past participle for a future deadline.'],
['The '+e+' ___ being checked by the '+n+' at noon yesterday.','were','Use the plural past continuous passive with being.'],
['The '+n+' ___ checking the '+e+' when the phone rang.','was','A single person was in the middle of an action.']
][(b+a)%5]
const prep=[
['insisted','on'],['apologised','for'],['succeeded','in'],['objected','to'],['refrained','from'],['looked forward','to'],['admitted','to'],['abstained','from'],['took responsibility','for'],['specialised','in']
][(a+b)%10]
const fill=[
['___ the heavy workload, every one was reviewed on time.','Despite','Despite takes a noun phrase and marks contrast.'],
['___ time was limited, every one was reviewed on time.','Although','Although takes a clause and signals contrast.'],
['The review was delayed ___ a power failure.','because of','Because of introduces a noun phrase giving a cause.'],
['The review would fail ___ the missing records were found in time.','unless','Unless means except if.'],
['The branch added staff ___ the review could finish on time.','so that','So that introduces a purpose clause.']
][(a+b)%5]
const conjunction=[
['contrast','had little time, ___ all the '+e+' were checked thoroughly.','yet'],
['a reason','worked late ___ the '+e+' were overdue.','because'],
['a condition','will leave early ___ the '+e+' are ready.','if'],
['a result','was absent, ___ the '+e+' went unchecked.','so'],
['a time limit','waited ___ the '+e+' arrived.','until']
][(a+b)%5]
const verbChoices=['has','had','will have','were','was']
const err=(a+b)%4
const split=['Each of the '+n+'s','has '+v,'the '+e,'very carefully.']
split[err]=['Each of the '+n,'have '+v,'an '+e,'very careful.'][err]
const modifier=[
['did not reviewed','did not review','Did takes the base form.',['did not reviewing','did not reviews','did not to review']],
['will checks','will check','A modal verb takes the base form.',['will checked','will checking','will to check']],
['has examine','has examined','The present perfect uses a past participle.',['has examines','has examining','has to examined']],
['is verify','is verifying','The present continuous uses an -ing form.',['is verifies','is to verifying','is been verify']],
['ought examine','ought to examine','Ought takes a to-infinitive.',['ought examining','ought to examines','ought examined']]
][(a+b)%5]
const swap=[n,'carefully',v,e]
const [u,w]=[[0,3],[1,3],[0,2],[2,3]][(a+b)%4]
;[swap[u],swap[w]]=[swap[w],swap[u]]
return [
()=>['Read the note.\n'+name+' reviewed '+qty+' '+e+' and returned '+ret+' for clarification. All the others were accepted. The next day, '+late+' of the returned '+e+' were accepted.\nHow many were '+(plural?'accepted in total':'still pending')+' after the second day?',plural?qty-ret+late:ret-late,'After day two, '+(ret-late)+' remained pending and '+(qty-ret+late)+' were accepted.'],
()=>['Which part of speech is “'+parts[0]+'” here?\nThe '+n+' carefully '+v+' the '+e+'.',parts[1],parts[2],['Article','Adverb','Noun','Verb']],
()=>['Choose the correct verb.\n'+intro+' ___ already sent the figures.',plural?'have':'has','The subject is '+n+(plural?'s':'')+'. Ignore the intervening phrase “responsible for the '+e+'”.',forms],
()=>[...timeline,verbChoices],
()=>['Identify the part containing an error.\n'+split.map((t,i)=>'('+'ABCD'[i]+') '+t).join(' / '),'ABCD'[err],['Each of the takes a plural noun after the.','Each takes the singular verb has.','An cannot introduce a plural noun.','Use the adverb carefully to describe an action.'][err],['A','B','C','D']],
()=>['Complete the passage.\nThe '+n+' had '+qty+' '+e+' to check. '+fill[0],fill[1],fill[2],['Although','Despite','because of','unless','so that']],
()=>['Fill the gap.\nThe '+n+' '+prep[0]+' ___ reviewing all '+e+' personally.',prep[1],'The phrase is “'+prep.join(' ')+'” followed by a noun or gerund.',['on','for','in','to','from']],
()=>['Arrange the sentences in chronological order.\n'+order.map((i,k)=>'ABCD'[k]+'. '+statements[i]).join('\n'),key,statements.join(' '),[key,key.split('').reverse().join(''),key.slice(1)+key[0],key.slice(2)+key.slice(0,2)]],
()=>['Improve the phrase in brackets.\nThe '+n+' ['+modifier[0]+'] the '+e+'.',modifier[1],modifier[2],[modifier[1],...modifier[3]]],
()=>['Which words need to switch places?\nThe '+swap[0]+' (A) '+swap[1]+' (B) '+swap[2]+' (C) the '+swap[3]+' (D).','ABCD'[u]+' and '+'ABCD'[w],'The '+n+' carefully '+v+' the '+e+'.',['A and D','B and D','A and C','C and D']],
()=>['Choose a connector that signals '+conjunction[0]+'.\nThe '+n+' '+conjunction[1],conjunction[2],'Use “'+conjunction[2]+'” to express '+conjunction[0]+'.',['because','yet','if','so','until']]
][k]()
}
