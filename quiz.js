const pool=[
[['An item costs ₹800. Its price rises 25% and then falls 20%. Find the new price.','₹800','₹840','₹760','₹880','800 × 1.25 × 0.8 = 800. The percentage bases differ.'],
['A finishes a job in 12 days and B in 18. How many days together?','7.2','6','8','9','Together they finish 5/36 per day. Divide 36 by 5.'],
['Find the next term. 3, 8, 15, 24, 35, …','48','46','47','50','The differences are 5, 7, 9, 11, then 13.'],
['Two numbers in ratio 3 to 7 differ by 52. Find their sum.','130','104','156','91','Four parts equal 52, so ten parts equal 130.'],
['What is the average of the first five positive multiples of 8?','24','20','28','32','The middle term of 8, 16, 24, 32, 40 is 24.']],
[['A ≥ B > C = D. Which must hold?','A > D','A = D','C > A','B = D','B strictly exceeds D and A is at least B.'],
['All pens are tools. Some tools are red. Must some pens be red?','Cannot be determined','Yes, always','No pen can be red','All pens are red','The red tools could all be pencils.'],
['Asha walks 6 km east, 8 km north, then 6 km west. Where is she relative to the start?','8 km north','6 km west','10 km north','8 km south','The east and west movements cancel.'],
['M is 12th from the top and 17th from the bottom. How many people are there?','28','27','29','30','Subtract the double-counted person from 12 + 17.'],
['Four people sit in a row. C is immediately left of A. B is rightmost. D is not leftmost. Who is second?','A','B','C','D','Only C A D B satisfies every clue.']],
[['Each of the officers ___ a separate file.','has','have','having','were given','Each is singular and takes has.'],
['The committee decided to ___ the meeting until Friday.','postpone','decline','prevent','expire','Postpone means move an event to a later time.'],
['Select the synonym of prudent.','Cautious','Careless','Rapid','Unclear','A prudent decision shows care and sound judgement.'],
['The manager insisted ___ checking the figures.','on','at','with','for','The standard construction is insist on + gerund.'],
['By the time the branch opened, the queue ___.','had formed','has formed','will form','forms','Past perfect marks the earlier of two past actions.']],
[['Which institution conducts monetary policy in India?','RBI','SEBI','IRDAI','NABARD','The Reserve Bank of India conducts monetary policy.'],
['What does the C in KYC stand for?','Customer','Credit','Cash','Capital','KYC means Know Your Customer.'],
['Which is a liability for a bank?','Customer deposit','Loan advanced','Office building','Cash in vault','The bank owes the deposit amount to the customer.'],
['Which regulator oversees India’s securities market?','SEBI','IRDAI','PFRDA','SIDBI','SEBI regulates securities markets.'],
['What does RTGS stand for?','Real Time Gross Settlement','Retail Transfer Guarantee System','Real Time Group Savings','Rapid Transfer Gateway Service','Individual transfers settle in real time on a gross basis.']],
[['Deposits grow from 120 to 150 lakh. Calculate the growth rate.','25%','20%','30%','15%','Divide the increase of 30 by the starting 120.'],
['A 72° sector represents how many of 850 accounts?','170','180','150','200','72/360 × 850 = 170.'],
['Sales are 24, 30 and 42 lakh. What share comes from month one?','25%','24%','30%','20%','24 divided by the total 96 equals one quarter.'],
['A branch approves 80% of 250 loans and another 60% of 150. How many approvals in all?','290','280','310','300','200 + 90 = 290.'],
['A survey of 500 people finds 320 use cards, 260 use UPI and 140 use both. How many use neither?','60','80','40','100','The union is 320 + 260 − 140 = 440. Subtract from 500.']]]
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function sprint(){
const pick=n=>Math.floor(Math.random()*n)
return shuffle(Array.from({length:10},(_,i)=>{
const x=12+pick(29),y=3+pick(7),z=2+pick(8)
const [q,a,e]=[
[`Find ${5*y}% of ${20*x}.`,y*x,`Divide by 20 to find 5%, then multiply ${x} by ${y}.`],
[`Divide ${x*(y+2)} in the ratio ${y} to 2. What is the larger part?`,x*y,`Each part is ${x}. Take ${y} parts.`],
[`Find the mean of ${x-y}, ${x}, ${x+y}.`,x,'Three equally spaced numbers have the middle value as their mean.'],
[`A bus travels ${x*y} km in ${y} hours. Find its average speed in km/h.`,x,`Divide the distance by ${y} hours.`],
[`${x} × ${y} − ${z*y} ÷ ${y} = ?`,x*y-z,`Multiply and divide first, then subtract ${z} from ${x*y}.`]
][i%5]
return {q,a,e,options:shuffle([a,a-z,a+y,a+y+z])}
}))
}
export function quiz(i){return i===6?sprint():shuffle(i===5?pool.flatMap(a=>shuffle(a).slice(0,2)):pool[i]).map(([q,a,b,c,d,e])=>({q,a,e,options:shuffle([a,b,c,d])}))}
