export const recalled={
'5.63':['Ten consecutive integers have a second term and a last term averaging 32. Five consecutive odd numbers start at the ninth integer. What is their mean?',39,'Write the first integer as x. Then x + 5 = 32. The ninth term is 35, so the middle odd number is 39.'],
'7.67':['List three successive multiples of nine, then four successive even numbers starting at the last multiple. The two lists’ first terms average 27. How far apart are the middle multiple and the second largest even number?',13,'The first terms differ by 18 and average 27, so they are 18 and 36. Subtract 27 from 40.'],
'9.66':['Two five-term lists contain consecutive evens and consecutive odds respectively. The initial terms total 397. At position three, the even entry exceeds the odd entry by 3. What is the sum at that position?',405,'Each third term is four above its initial term. Add 8 to 397. The terms are 204 and 201.'],
'11.69':['Five successive multiples of 3 average 36. In a second list of four successive multiples of 4, entry two is 13 above entry four of the first list. Add the smallest term in the first list to the largest in the second.',90,'The first list runs from 30 to 42. The second starts at 48 because its second term is 39 + 13 = 52. Add 30 and 60.'],
'14.56':['The last of three successive multiples of seven starts a list of five successive odd integers. The starting numbers average 28. Find the gap between the middle multiple and the fourth odd integer.',13,'The lists start at 21 and 35. The requested terms are 28 and 41.'],
'14.57':['For a positive integer x, lcm(16, x, 40) = 160. Which clue fixes x uniquely? I. It is even. II. It is divisible by five.','II alone','The existing LCM is 80. To reach 160, x can only be 32 or 160. Both are even, but only 160 is a multiple of five.'],
'23.52':['The mean of five successive even integers is eight below that of four successive odd integers. The smallest terms total 33. Find the gap between the third odd term and the second even term.',11,'Call the first terms e and o. Then o + 3 = e + 4 + 8. With e + o = 33, this gives 12 and 21. Subtract 14 from 25.'],
'29.49':['In a run of five natural numbers, the last is 140% of the first. What is the mean?',12,'The range of 4 equals 40% of the first value. The list runs from 10 through 14.'],
'42.37':['Five successive multiples of four total 100. Start a second list of four successive even integers so its second entry is six below the first list’s maximum. Calculate the second mean.',23,'The middle multiple is 20 and the largest is 28. The even numbers are 20, 22, 24 and 26.'],
'53.52':['Reversing a two-digit integer produces both 175% of its original value and nine below twice that value. What do the two digits add up to?',9,'Solve 1.75x = 2x − 9 to get 36. Reversing gives 63. The digits sum to 9.'],
'63.73':['For eight consecutive even integers, compare the sum at positions 2 and 8 with the sum at positions 3 and 6.','The first sum is larger','If the first term is x, compare 2x + 16 with 2x + 14. The difference is two.'],
'100.1':['Two positive integers have a greatest common divisor and least common multiple totalling 37. Can you order the product of the integers relative to their sum?','No fixed order','The GCD divides 37, so it is 1 and the LCM is 36. Both (1, 36) and (4, 9) work. Their sums are on opposite sides of 36.']
}
export function extra(k,j){
const x=11+j%20,y=2+Math.floor(j/20),a=10+j,b=5+j%10
const prime=[2,3,5,7,11,13,17,19,23,29][j%10]
const v=1+Math.floor(j/10)
const number=[
()=>['Find the greatest common divisor of '+(3*a)+' and '+(5*a)+'.',a,'After factoring out '+a+', the remaining factors 3 and 5 are coprime.'],
()=>['What is the first positive common multiple of '+(2*a)+' and '+(3*a)+'?',6*a,'The remaining factors after dividing by '+a+' are 2 and 3. Multiply all three factors.'],
()=>['What is the least amount to add to '+(a*17+3)+' to make it divisible by '+a+'?',a-3,'The remainder is 3. Subtract this from the divisor.'],
()=>['How many positive divisors does '+(2**v*3**(b-4))+' have?',(v+1)*(b-3),'Prime factorisation gives 2^'+v+' × 3^'+(b-4)+'. Add one to each exponent and multiply.'],
()=>['Find the units digit of 7 raised to the power '+a+'.',[1,7,9,3][a%4],'The units repeat 7, 9, 3, 1 every four powers. The exponent modulo 4 is '+a%4+'.'],
()=>['What is the sum of the five consecutive odd numbers centred on '+(2*a+1)+'?',5*(2*a+1),'The middle term is also the mean. Multiply it by five.'],
()=>['Find the smallest three-digit multiple of '+a+'.',Math.ceil(100/a)*a,'Round 100 ÷ '+a+' up to a whole number and multiply by '+a+'.'],
()=>['How many zeros end '+(a*2)+' factorial?',Math.floor(a*2/5)+Math.floor(a*2/25)+Math.floor(a*2/125),'Count factors of five by adding the integer parts after dividing by 5, 25 and 125.'],
()=>['What remainder does '+(a*a+v)+' leave on division by '+a+'?',v,'Remove the perfect square '+a+'². The leftover is smaller than the divisor.'],
()=>['What smallest positive integer makes '+(a*a*prime)+' a square when multiplied by it?',prime,'The value is '+a+'² × '+prime+'. Pair the remaining prime factor.']
]
const d=x+2*y
return [
()=>[x+' × '+y+' + '+(a*b)+' ÷ '+b+' = ?',x*y+a,'Work out multiplication and division first. Add '+x*y+' and '+a+'.'],
()=>number[(j+Math.floor(j/10))%10](),
()=>['Find the next term using constant second differences. '+[0,1,2,3].map(i=>x+y*i*i).join(', '),x+16*y,'The gaps are odd multiples of '+y+'. Add '+7*y+' next.'],
()=>['Find the larger root of t² − '+(x+y)+'t + '+x*y+' = 0.',x,'Factor into (t − '+x+')(t − '+y+').'],
()=>['A price of ₹'+20*x+' rises by '+5*y+'%. What is the new price in rupees?',x*(20+y),'Five percent is ₹'+x+'. Add '+y+' times that to the original.'],
()=>['Divide ₹'+x*(y+3)+' in the ratio '+y+' : 3. How many rupees go to the first share?',x*y,'One part is ₹'+x+'. The first share has '+y+' parts.'],
()=>['The mean of '+y+' scores is '+x+'. A new score of '+(x+y+1)+' is added. Find the mean.',x+1,'The extra points above the old mean are '+(y+1)+', shared over '+(y+1)+' scores.'],
()=>['An item costing ₹'+100*x+' is marked up '+(10*y)+'% and discounted 10%. Find its selling price in rupees.',9*x*(10+y),'Multiply the cost by '+(10+y)+'/10 and then 9/10.'],
()=>['Find simple interest in rupees on ₹'+100*x+' at '+y+'% per year for three years.',x*y*3,'Use principal × rate × years ÷ 100.'],
()=>['Milk and water in a '+(x*(y+1))+' L mixture are in ratio '+y+' : 1. How many litres of pure water will make them equal?',x*(y-1),'Milk is '+x*y+' L and water is '+x+' L. Add the difference.'],
()=>['A pipe fills a tank in '+x*(y+1)+' hours. A second pipe is '+y+' times as fast. How many hours together?',x,'The combined rate is '+(1+y)+' times the first rate.'],
()=>['A '+x*y+' m train takes '+y+' seconds to pass a pole. Find the speed in m/s.',x,'Divide the length by the time.'],
()=>['A rectangle has perimeter '+2*(x+y)+' cm and width '+y+' cm. What is its area in cm²?',x*y,'Subtract width from half the perimeter, then multiply by width.'],
()=>['How many ways can a captain and deputy be selected from '+a+' distinct people if nobody holds both roles?',a*(a-1),'There are '+a+' choices followed by '+(a-1)+' remaining candidates.'],
()=>['A bag holds '+x+' red and '+y+' blue balls. What is the probability of picking two blue balls without replacement?',y*(y-1)+'/'+((x+y)*(x+y-1)),'Multiply '+y+'/'+(x+y)+' by '+(y-1)+'/'+(x+y-1)+'. The fraction need not be reduced.'],
()=>['Compare A = '+x+' × '+d+' and B = '+(x+y)+'². Find B − A.',y*y,'Expand (x + y)² − x(x + 2y). Only y² remains.']
][k]()
}
