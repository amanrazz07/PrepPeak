const families=[]
function set(i,topic,premise,why,questions){
for(const [n,ask,answer,options] of questions)families.push([i+'.'+n,topic,ask+'\n'+premise,answer,why,options])
}
set(0,'Floor & box puzzles','Stack A–I. Count positions downwards. H is four above E, and I three above G. G and E differ by two places. Gap H–I equals gap E–D, with E higher. C sits directly on F. F and A are three places apart. B is above A.','From the top the only stack is B H C F I E A G D.',[
[71,'Which box is five positions lower than C?','G',['D','A','G','E']],
[72,'How many boxes are higher than A?',6],
[73,'If A becomes the bottom box and the rest follow alphabetically upwards, how many keep their positions?',2]])
set(0,'Linear seating','Opposite rows A–G (north) and P–V (south). D is at an end. Seat gaps in positions are BD 4, BQ 3, QT 2 and AS 2. U is fourth right of S and avoids facing D. G immediately follows C towards the east. P avoids facing C. F and V have equal counts to their respective right.','From west to east the north-facing row is C G B E A F D. Facing them are R V U T P Q S.',[
[86,'How many people sit between R and P?',3],
[87,'Who faces D?','S',['R','S','T','V']],
[90,'After sorting the north-facing row alphabetically from the left, who stays put?','F',['F','D','C','B']]])
set(1,'Order & ranking','Six distinct heights. A ranks second at 177 cm. Two people separate A and B. C stands immediately above D in height but below E. F is the remaining person.','Tallest first, the order must be E A C D B F. C and D need consecutive free positions and E must precede C.',[
[83,'Who ranks fourth in height?','D',['C','D','B','F']]])
set(1,'Order & ranking','A is 177 cm. A and D have a combined height of 300 cm. B is 114 cm.','D is 300 − 177 = 123 cm tall. Add B’s 114 cm.',[[84,'What is the combined height of B and D in cm?',237]])
set(7,'Scheduling puzzles','Birth years are 1968, 1970, 1972, 1975, 1978, 1983, 1989, 1998 and 2009. L precedes K by three years. One birth separates L and M. R is two years younger than M. At least four births separate M and F. H comes directly after A. D is three positions after A. S is younger than F.','Oldest first: M R L K A H F D S. Match these to the years in ascending order.',[
[81,'How many births fall between S and L?',5],
[82,'Add the ages H, F and K reach in 2025.',128],
[85,'Find the age gap of M and H in years.',15]])
set(13,'Blood relations','D and P are a couple. Their son H has a sister N. H and F have one daughter M and one son L, whose wife is K.','M is the daughter of N’s brother. The women are P, N, F, M and K.',[
[98,'How is M related to N?','Niece',['Sister','Niece','Aunt','Cousin']],
[99,'How many women are in the family?',5]])
set(18,'Coding & decoding','Codes ignore word order.\nSingle, port, around, several → po xl yu vb\nEvent, edition, single, cost → rf zx vb wa\nAround, cost, public, order → km po rf tf\nWinter, host, public, edition → vc ur km zx','The first two lines share vb for single. Cost is rf, around is po, and edition is zx. This leaves wa for event and tf for order.',[
[98,'What codes represent event and around?','wa po',['wa po','vb po','rf wa','km zx']],
[100,'What does zx represent?','Edition',['Edition','Cost','Public','Winter']]])
set(21,'Direction sense','From Z go west 11 m to Y, north 4 m, east 14 m to W, then south 6 m to V. A second route from Z goes north 2 m, east 6 m, north 9 m and west 5 m to R.','Take Z as (0, 0). Y = (−11, 0), W = (3, 4), V = (3, −2) and R = (1, 11).',[
[81,'What is the straight-line distance between W and Y in metres?','√212',['√212','√180','18','14']],
[82,'In which direction does V lie from R?','South-east',['North-east','South-east','North-west','South-west']]])
set(53,'Matching puzzles','Allocate J through R to IT, HR or Production, with 2–4 per team. M and O form a team of two, outside IT and Production. L and Q work together outside IT. P avoids HR. K and R share a team with neither P nor J. J works with N.','M and O fill HR alone. L and Q need Production. K and R must join them, since J, N and P cannot all fit beside L and Q. The remaining three fill IT.',[
[67,'Who else works with L and Q?','K and R',['K and R','J and N','P and R','Only P']],
[68,'How large is HR?',2],
[69,'Where does R work?','Production',['Production','HR','IT','Uncertain']],
[71,'Which group forms IT?','J, N, P',['J, N, P','K, R, P','J, N, L','M, O']]])
set(54,'Direction sense','Take T as the origin. G is 16 m east of T and P is 8 m west of G. P is halfway between F and A with F 12 m north of A. E is 14 m north of T and 5 m north-west of L. H is due east of E and 4 m above L.','The 3–4–5 triangle puts H at (3, 14) and L at (3, 10). F is at (8, 6).',[
[87,'In which direction is L from F?','North-west',['North-west','South-east','North-east','South-west']],
[88,'How many metres apart are E and H?',3]])
set(59,'Direction sense','In X ◇ Y, the symbol tells where X lies relative to Y. Read % as 12 m west, # as 20 m south, & as 15 m north and @ as 23 m east.\nP % Q # R & S @ T # U','Put T at (0, 0). Then S = (23, 0), R = (23, 15), Q = (23, −5), P = (11, −5).',[
[15,'Point X is 5 m south of T. Find the direct distance in metres between X and P.',11],
[16,'How far apart are P and S in metres?',13]])
for(const [id,str] of Object.entries({'0.79':'NOSTALGIA','1.76':'PRESENCE','5.71':'CREATION','9.75':'83573971','11.85':'59267435','18.88':'BONAFIDE','19.90':'SHRINKING','21.74':'MUNICIPAL','27.83':'REVOLUTION','28.82':'MASCULINE','32.66':'EXTINGUISH','34.73':'248375975','36.96':'SIMPLIFICATE','38.83':'48927269485','46.73':'LUCKIEST','54.89':'SPARKLE','57.7':'PERSUADE'})){
const pairs=[]
for(let x=0;x<str.length;x++)for(let y=x+1;y<str.length;y++)if(Math.abs(str.charCodeAt(x)-str.charCodeAt(y))===y-x)pairs.push(str[x]+'–'+str[y]+' ('+(x+1)+', '+(y+1)+')')
families.push([id,'Alphanumeric series','Count the pairs whose positions are as far apart as their '+(Number(str)?'digits are in numerical order':'letters are in the alphabet')+'. Count both directions.\n'+str,pairs.length,'Compare absolute differences. '+(pairs.length?'Matching pairs and positions: '+pairs.join(', ')+'.':'No pair has equal differences.')])
}
export {families}
