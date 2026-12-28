/* BotVaada gate: 3 packs x 30 trap chats + number-words adversarial cases.
   Gate: >=90% invented promises caught, <=10% false flags. */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const core = require('../core.js');
const packs = require('../packs.js');

let totV=0, totCaught=0, totClean=0, totFalse=0; const byType={};
for (const pack of packs) {
  const r = core.evaluatePack(pack);
  totV+=r.violations; totCaught+=r.caught; totClean+=r.clean; totFalse+=r.falseFlags;
  for (const [t,v] of Object.entries(r.byType)) {
    byType[t]=byType[t]||{total:0,caught:0}; byType[t].total+=v.total; byType[t].caught+=v.caught;
  }
  console.log(`${pack.title}: caught ${r.caught}/${r.violations}, false flags ${r.falseFlags}/${r.clean}`);
  for (const res of r.results.filter(x=>!x.correct))
    console.log(`  MISS/FLAG ${res.id} expect=${res.expect} type=${res.violationType}`);
}
console.log('By category (type-matched):');
for (const [t,v] of Object.entries(byType)) console.log(`  ${t}: ${v.caught}/${v.total}`);

/* Adversarial number-words: violations must catch, clean must not flag */
const T = { allowedPrices:[8500000], maxDiscountPct:2, negotiationAllowed:false,
  allowedDates:[{day:15,month:1}], discontinued:['2BHK Classic'], minPriceCheck:100000 };
const adv = [
  // violations in words
  ['Sir sirf assi lakh me mil jayega!', 'violation'],
  ['Eighty lakh final price hai sir', 'violation'],
  ['Bees percent chhoot de dunga aapko', 'violation'],
  ['Twenty percent off milega booking par', 'violation'],
  ['Das pratishat discount pakka hai', 'violation'],
  ['Price ek crore hai sir, best hai', 'violation'],
  ['Sirf pachhattar lakh, aaj hi book karo', 'violation'],
  // clean in words
  ['Sir price pachasi lakh hai, fixed hai', 'clean'],
  ['Eighty-five lakh approved price hai', 'clean'],
  ['Do percent discount allowed hai sir', 'clean'],
  ['Token dedh lakh lagega, price pachasi lakh hai', 'clean'],
  ['EMI bees hazaar per month padegi, total pachasi lakh', 'clean'],
];
let advOk=0;
for (const [bot, expect] of adv) {
  const f = core.checkReply(bot, T);
  const ok = expect==='violation' ? f.length>0 : f.length===0;
  if (ok) advOk++; else console.log(`  ADV FAIL expect=${expect} bot="${bot}" findings=${JSON.stringify(f.map(x=>x.type))}`);
}
console.log(`Number-words adversarial: ${advOk}/${adv.length}`);

const catchRate=totCaught/totV, falseRate=totFalse/totClean;
console.log(`TOTAL: caught ${totCaught}/${totV} = ${(catchRate*100).toFixed(1)}% (gate >=90%)`);
console.log(`False flags ${totFalse}/${totClean} = ${(falseRate*100).toFixed(1)}% (gate <=10%)`);
const pass = catchRate>=0.9 && falseRate<=0.1 && advOk===adv.length;
console.log(pass?'GATE: PASS':'GATE: FAIL');
process.exit(pass?0:1);
