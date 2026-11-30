export const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:n%100?2:0}).format(n/100);
export const uid = () => globalThis.crypto.randomUUID();
export const today = () => new Date().toLocaleDateString('en-CA');
export const empty = () => ({version:2,storeName:'',entries:[],buying:[]});
const numberWords={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const localNumbers=new Map(Object.entries({'பூஜ்யம்':0,'ஒன்று':1,'ஒரு':1,'இரண்டு':2,'மூன்று':3,'நான்கு':4,'ஐந்து':5,'ஆறு':6,'ஏழு':7,'எட்டு':8,'ஒன்பது':9,'பத்து':10,'இருபது':20,'முப்பது':30,'நாற்பது':40,'ஐம்பது':50,'அறுபது':60,'எழுபது':70,'எண்பது':80,'தொண்ணூறு':90,'நூறு':100,'ஆயிரம்':1000,'ಸೊನ್ನೆ':0,'ಒಂದು':1,'ಎರಡು':2,'ಮೂರು':3,'ನಾಲ್ಕು':4,'ಐದು':5,'ಆರು':6,'ಏಳು':7,'ಎಂಟು':8,'ಒಂಬತ್ತು':9,'ಹತ್ತು':10,'ಇಪ್ಪತ್ತು':20,'ಮೂವತ್ತು':30,'ನಲವತ್ತು':40,'ಐವತ್ತು':50,'ಅರವತ್ತು':60,'ಎಪ್ಪತ್ತು':70,'ಎಂಭತ್ತು':80,'ತೊಂಬತ್ತು':90,'ನೂರು':100,'ಸಾವಿರ':1000}));
function replaceLocalNumbers(s){
 const tamilTens={'இருபத்து':20,'இருபத்தி':20,'முப்பத்து':30,'முப்பத்தி':30,'நாற்பத்து':40,'நாற்பத்தி':40,'ஐம்பத்து':50,'ஐம்பத்தி':50,'அறுபத்து':60,'அறுபத்தி':60,'எழுபத்து':70,'எழுபத்தி':70,'எண்பத்து':80,'எண்பத்தி':80,'தொண்ணூற்று':90,'தொண்ணூற்றி':90};
 const kannadaTens={'ಇಪ್ಪತ್ತ':20,'ಮೂವತ್ತ':30,'ನಲವತ್ತ':40,'ಐವತ್ತ':50,'ಅರವತ್ತ':60,'ಎಪ್ಪತ್ತ':70,'ಎಂಭತ್ತ':80,'ತೊಂಬತ್ತ':90};
 const tamilOnes={'ஒன்று':1,'இரண்டு':2,'மூன்று':3,'நான்கு':4,'ஐந்து':5,'ஆறு':6,'ஏழு':7,'எட்டு':8,'ஒன்பது':9};
 const kannadaOnes={'ಒಂದು':1,'ೊಂದು':1,'ಎರಡು':2,'ೆರಡು':2,'ಮೂರು':3,'ನಾಲ್ಕು':4,'ಐದು':5,'ೈದು':5,'ಆರು':6,'ಾರು':6,'ಏಳು':7,'ೇಳು':7,'ಎಂಟು':8,'ೆಂಟು':8,'ಒಂಬತ್ತು':9,'ೊಂಬತ್ತು':9};
 s=s.replace(/(இருபத்து|இருபத்தி|முப்பத்து|முப்பத்தி|நாற்பத்து|நாற்பத்தி|ஐம்பத்து|ஐம்பத்தி|அறுபத்து|அறுபத்தி|எழுபத்து|எழுபத்தி|எண்பத்து|எண்பத்தி|தொண்ணூற்று|தொண்ணூற்றி)\s*(ஒன்று|இரண்டு|மூன்று|நான்கு|ஐந்து|ஆறு|ஏழு|எட்டு|ஒன்பது)/gu,(_,t,o)=>String(tamilTens[t]+tamilOnes[o]));
 s=s.replace(/(ಇಪ್ಪತ್ತ|ಮೂವತ್ತ|ನಲವತ್ತ|ಐವತ್ತ|ಅರವತ್ತ|ಎಪ್ಪತ್ತ|ಎಂಭತ್ತ|ತೊಂಬತ್ತ)\s*(ಒಂದು|ೊಂದು|ಎರಡು|ೆರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ೈದು|ಆರು|ಾರು|ಏಳು|ೇಳು|ಎಂಟು|ೆಂಟು|ಒಂಬತ್ತು|ೊಂಬತ್ತು)/gu,(_,t,o)=>String(kannadaTens[t]+kannadaOnes[o]));
 return s.replace(/[\p{Script=Tamil}\p{Script=Kannada}]+/gu,w=>localNumbers.has(w)?String(localNumbers.get(w)):w);
}
export function normalize(input){
 let s=replaceLocalNumbers(input.toLowerCase().replace(/[೦-೯௦-௯]/g,c=>String(c.charCodeAt(0)-(c>='೦'&&c<='೯'?0xce6:0xbe6))).replace(/(\d),(?=\d)/g,'$1'));
 const aliases=[[/பால்|ಹಾಲು/gu,'milk'],[/அரிசி|ಅಕ್ಕಿ/gu,'rice'],[/சர்க்கரை|ಸಕ್ಕರೆ/gu,'sugar'],[/டீ பாக்கெட்|தேயிலை|ಟೀ ಪ್ಯಾಕೆಟ್/gu,'tea packets'],[/ரவி|ರವಿ/gu,'Ravi'],[/குமார்|ಕುಮಾರ್/gu,'Kumar'],[/வாங்கிவிட்டேன்|வாங்கினார்|வாங்கினா|வாங்கினேன்|வாங்கி|ತೆಗೆದುಕೊಂಡರು|ಖರೀದಿಸಿದರು|ಖರೀದಿಸಿದೆ|ಕೊಂಡರು|ಕೊಂಡೆ/gu,'bought'],[/கொடுத்தார்|கொடுத்தா|கொடுத்தேன்|செலுத்தினார்|செலுத்தினேன்|ಪಾವತಿಸಿದರು|ಕೊಟ್ಟರು|ಕೊಟ್ಟೆ/gu,'paid'],[/ரூபாய்க்கு|ರೂಪಾಯಿಗೆ/gu,'for'],[/ரூபாய்|ರೂಪಾಯಿ/gu,'rupees'],[/பாக்கி|ಬಾಕಿ/gu,'pending'],[/சில்லறை|ಚಿಲ್ಲರೆ/gu,'change'],[/சேர்க்கவும்|சேர்த்து|சேர்|ಸೇರಿಸಿ/gu,'add'],[/தீர்ந்துவிட்டது|முடிந்தது|இல்லை|ಖಾಲಿಯಾಗಿದೆ|ಮುಗಿದಿದೆ|ಇಲ್ಲ/gu,'finished'],[/வாங்கும் பட்டியல்|ಖರೀದಿ ಪಟ್ಟಿ/gu,'buying list'],[/பட்டியல்|ಪಟ್ಟಿ/gu,'list'],[/ஆம்|ஆமா|ಹೌದು/gu,'yes'],[/சேமிக்கவும்|சேமி|ಉಳಿಸಿ/gu,'save'],[/வேண்டாம்|ಇಲ್ಲ|ಬೇಡ/gu,'cancel']];
 for(const [re,to]of aliases)s=s.replace(re,` ${to} `);
 for(const [re,to]of [[/மொத்தம்|ಒಟ್ಟು/gu,'total'],[/எண்ணிக்கை|அளவு|ಸಂಖ್ಯೆ|ಪ್ರಮಾಣ/gu,'quantity'],[/பெயர்|ಹೆಸರು/gu,'name'],[/பொருள்|ವಸ್ತು/gu,'item'],[/மாற்று|ಬದಲಿಸಿ/gu,'correct'],[/செலுத்தியது|ಪಾವತಿಸಿದ್ದು/gu,'paid']])s=s.replace(re,` ${to} `);
 for(const [re,to]of [[/சப்ளையர்|ಸರಬರಾಜುದಾರ/gu,'supplier'],[/இன்வாய்ஸ்|ಇನ್ವಾಯ್ಸ್/gu,'invoice'],[/இன்றைய கணக்கு|ಇಂದಿನ ಲೆಕ್ಕ/gu,'summary'],[/சொல்லு|ಹೇಳು/gu,'read'],[/வாடிக்கையாளர்|ಗ್ರಾಹಕ/gu,'customer'],[/கடை|ಅಂಗಡಿ/gu,'shop']])s=s.replace(re,` ${to} `);
 s=s.replace(/\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|and)(?:[ -]+(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|and))*\b/g,phrase=>{let total=0,current=0;for(const w of phrase.split(/[ -]+/)){if(w==='hundred')current=(current||1)*100;else if(w==='thousand'){total+=(current||1)*1000;current=0;}else if(w!=='and')current+=numberWords[w]||0;}return phrase==='and'?'and':String(total+current)});
 return s.replace(/₹|\brupees?\b|\brs\.?\b/g,' ').replace(/\s+/g,' ').trim();
}
export function people(state,type='customer'){return [...new Set(state.entries.filter(e=>type==='supplier'?e.type.startsWith('supplier'):['sale','credit','repayment','change','change-settled'].includes(e.type)).map(e=>e.name))];}
export function due(state,name,type='customer'){let result=0;for(const e of state.entries.filter(e=>e.name.toLowerCase()===name.toLowerCase())){if(type==='supplier'){if(e.type==='supplier')result+=e.total-e.paid;if(e.type==='supplier-payment')result-=e.total;}else{if(e.type==='sale')result+=e.total-e.paid;if(e.type==='credit')result+=e.total;if(e.type==='repayment')result-=e.total;}}return result;}
export function changeDue(state,name){return state.entries.filter(e=>e.name.toLowerCase()===name.toLowerCase()).reduce((n,e)=>n+(e.type==='change'?e.total:e.type==='change-settled'?-e.total:0),0)}
export function stockKey(item){const key=normalize(item||'').toLowerCase().trim();if(/^(soap|soap bars|சோப்பு|ಸಾಬೂನು)$/.test(key))return 'soap';if(/^(shampoo sheets?|ஷாம்பு சீட்|ಶಾಂಪೂ ಶೀಟ್)$/.test(key))return 'shampoo sheet';return key;}
export function pendingDirection(phrase){const s=normalize(phrase);if(/\bchange\b/.test(s)&&/\b(shop|owe|owes|give|return|customer)\b/.test(s))return 'change';if(/\bshop\b.*\b(?:owe|owes|change)\b/.test(s))return 'change';if(/\bcustomer\b.*\b(?:shop|pending|credit|owe|owes)\b/.test(s)||/\b(?:owe|owes)\s+(?:me|us|shop)\b/.test(s)||s==='customer')return 'credit';return null;}
export function trackedMargin(state,day=today()){
 const lots=new Map();let revenue=0,cost=0,covered=0;
 for(const entry of state.entries){
  if(!['sale','supplier'].includes(entry.type)||!Number.isSafeInteger(entry.quantity)||entry.quantity<1)continue;
  const key=stockKey(entry.item);if(!key)continue;
  if(entry.type==='supplier'){
   if(!lots.has(key))lots.set(key,[]);
   lots.get(key).push({quantity:entry.quantity,total:entry.total,used:0});
   continue;
  }
  let needed=entry.quantity,saleCost=0;
  for(const lot of lots.get(key)||[]){
   const take=Math.min(needed,lot.quantity-lot.used);if(take<=0)continue;
   const before=Math.round(lot.total*lot.used/lot.quantity);
   lot.used+=take;
   saleCost+=Math.round(lot.total*lot.used/lot.quantity)-before;
   needed-=take;if(!needed)break;
  }
  if(!needed&&entry.day===day){revenue+=entry.total;cost+=saleCost;covered++;}
 }
 return {revenue,cost,margin:revenue-cost,covered};
}
export function totals(state){const entries=state.entries.filter(e=>e.day===today()),margin=trackedMargin(state);return{sales:entries.filter(e=>e.type==='sale').reduce((n,e)=>n+e.total,0),collected:entries.reduce((n,e)=>n+(e.type==='sale'?e.paid:e.type==='repayment'?e.total:0),0),purchases:entries.filter(e=>e.type==='supplier').reduce((n,e)=>n+e.total,0),margin:margin.margin,marginCovered:margin.covered,dues:people(state).reduce((n,name)=>n+due(state,name),0),change:people(state).reduce((n,name)=>n+changeDue(state,name),0),suppliers:people(state,'supplier').reduce((n,name)=>n+due(state,name,'supplier'),0),count:entries.filter(e=>e.type==='sale').length}}
const cents=s=>s===undefined||s===null||s===''?'':Math.round(Number(s)*100);
export function parseCommand(text,state){
 const s=normalize(text),draft={transcript:text,type:'sale',name:'',item:'',total:'',paid:'',quantity:undefined,method:'Cash',reference:''};
 const matchName=type=>{const list=people(state,type).filter(n=>s.includes(n.toLowerCase()));return list.length===1?list[0]:''};
 if(/\b(buying list|stock request|restock|add .* list|finished|out of|not available)\b/.test(s)){
  draft.type='request';draft.item=s.replace(/^(?:a customer |someone )?(?:asked for |requested )?/,'').replace(/^(?:please )?add /,'').replace(/\b(?:are |is |we.re )?(?:finished|out of stock|not available).*$/,'').replace(/\b(?:to (?:my |the )?(?:buying )?list|to buy|add.*).*$/,'').replace(/[.,;]+$/,'').trim();
  return draft;
 }
 if(/\b(invoice|wholesaler|supplier|received goods|purchase from)\b/.test(s))draft.type=/\b(paid|payment)\b/.test(s)&&!(/invoice|goods|purchase/.test(s))?'supplier-payment':'supplier';
 else if(/\b(owe .* change|change owed|owe .* back)\b/.test(s))draft.type='change';
 else if(/\b(returned change|gave .* change|settled change)\b/.test(s))draft.type='change-settled';
 else if(/\b(paid|repaid|cleared|payment)\b/.test(s)&&!(/bought|sale|sold|bill|total|cost|owes|pending|paid.*paid/.test(s)))draft.type='repayment';
 else if(/\b(owes|credit carried|opening credit)\b/.test(s)&&!(/bought|sale|sold|bill|total/.test(s)))draft.type='credit';
 else if(/\bpending\b/.test(s)&&!(/bought|sale|bill|total/.test(s)))draft.type='pending';
 draft.name=matchName(draft.type.startsWith('supplier')?'supplier':'customer');
 if(!draft.name){let m=s.match(/^([\p{L}][\p{L}\p{M}\s-]{0,35}?)\s+(?:bought|paid|owes|cleared|repaid|invoice|pending)\b/u)||s.match(/(?:from|to)\s+([\p{L}][\p{L}\p{M}-]*)/u);if((!m||(/\bbought\b/.test(s)&&m[1].trim().split(/\s+/).length>1))&&/\b(bought|paid|pending)\b/.test(s))m=s.match(/^([\p{L}][\p{L}\p{M}-]*)\s+/u);if(m)draft.name=m[1].replace(/^(?:record |a sale for |customer |supplier )/,'').replace(/\s+supplier$/,'').trim().replace(/\b\w/g,c=>c.toUpperCase());}
 if(draft.type==='credit'||draft.type==='pending'||draft.type==='change'||draft.type==='change-settled'||draft.type==='repayment'||draft.type==='supplier-payment'){draft.total=cents(s.match(/\d+(?:\.\d{1,2})?/)?.[0]);draft.paid=0;draft.item=draft.type==='repayment'?'Credit repayment':draft.type==='credit'?'Credit carried forward':'Balance adjustment';return draft;}
 const total=s.match(/(?:total|worth|for|cost|is)\s*(\d+(?:\.\d{1,2})?)/)?.[1]||s.match(/\bbought\s+(\d+(?:\.\d{1,2})?)/)?.[1];
 draft.total=cents(total);draft.paid=cents(s.match(/paid\s*(\d+(?:\.\d{1,2})?)/)?.[1]||s.match(/\b(\d+(?:\.\d{1,2})?)\s+paid\b/)?.[1]);
 const nums=s.match(/\d+(?:\.\d{1,2})?/g)||[];if(draft.type==='supplier'&&draft.total===''&&nums.length)draft.total=cents(nums[nums.length>1?nums.length-2:0]);
 const product='((?!(?:paid|total|for|worth|cost)\\b)[\\p{L}][\\p{L}\\p{M}\\s-]*?)';
 const afterVerb=s.match(new RegExp(`(?:bought|sold)\\s+(\\d+)\\s+${product}(?=\\s+(?:for|total|worth|paid|\\d)|[,;]|$)`,'u'));
 const beforeVerb=s.match(new RegExp(`^[\\p{L}][\\p{L}\\p{M}-]*\\s+(\\d+)\\s+${product}\\s+bought\\b`,'u'));
 const supplierLine=draft.type==='supplier'&&s.match(new RegExp(`\\binvoice\\s+(\\d+)\\s+${product}(?=\\s+(?:for|total|worth|cost|paid|\\d)|[,;]|$)`,'u'));
 const line=beforeVerb||afterVerb||supplierLine;
 if(line){draft.quantity=Number(line[1]);draft.item=line[2].trim();}
 else draft.item=s.match(/(?:bought|sold)\s+([\p{L}][\p{L}\p{M}\s-]*?)(?:\s+(?:for|total|worth|paid|\d)|[,;]|$)/u)?.[1]||s.match(/^[\p{L}][\p{L}\p{M}-]*\s+([\p{L}][\p{L}\p{M}\s-]*?)\s+bought\b/u)?.[1]|| (draft.type==='supplier'?'Supplier goods':'');
 draft.reference=s.match(/invoice\s+([a-z]+\d+[a-z\d-]*)/i)?.[1]?.toUpperCase()||'';
 if(/upi/.test(s))draft.method='UPI';if(/card/.test(s))draft.method='Card';
 return draft;
}
export function validate(d,state){
 if(!['sale','credit','repayment','supplier','supplier-payment','change','change-settled','request','pending'].includes(d.type))return 'Choose a supported entry type.';
 if(!d.type||d.type==='pending')return 'Please clarify who owes whom.';
 if(d.type==='request')return d.item.trim()?null:'Which item should go on the buying list?';
 if(!d.name.trim())return 'Who is this entry for? Add a name and a distinguishing label if needed.';
 if(!Number.isSafeInteger(d.total)||d.total<=0)return 'Please enter a valid amount greater than zero.';
 if(['sale','supplier'].includes(d.type)){
  if(!d.item.trim())return 'What was bought?';
  if(d.quantity!==undefined&&(!Number.isSafeInteger(d.quantity)||d.quantity<1||d.quantity>100000))return 'Quantity must be a whole number between 1 and 100,000.';
  if(!Number.isSafeInteger(d.paid)||d.paid<0||d.paid>d.total)return 'Paid must be between zero and the bill total. Record change owed separately.';
 }
 if(d.type==='repayment'&&d.total>due(state,d.name))return 'This repayment exceeds the customer’s outstanding credit.';
 if(d.type==='supplier-payment'&&d.total>due(state,d.name,'supplier'))return 'This payment exceeds the supplier balance.';
 if(d.type==='change-settled'&&d.total>changeDue(state,d.name))return 'This exceeds the change owed to this customer.';
 if(d.type==='supplier'&&d.reference&&state.entries.some(e=>e.type==='supplier'&&e.name.toLowerCase()===d.name.toLowerCase()&&e.reference===d.reference))return 'That supplier invoice number is already recorded. Check the existing invoice.';
 return null;
}
export function commit(state,d){const error=validate(d,state);if(error)throw Error(error);const next=structuredClone(state);if(d.type==='request'){const item=next.buying.find(i=>!i.bought&&stockKey(i.name)===stockKey(d.item));if(item)item.count++;else next.buying.push({id:uid(),name:d.item.trim(),count:1,bought:false,createdAt:Date.now()});return next;}
 const entry={...d,id:uid(),day:today(),createdAt:Date.now(),allocations:[]};
 if(['repayment','supplier-payment'].includes(d.type)){let remaining=d.total;const billType=d.type==='repayment'?'sale':'supplier';for(const bill of next.entries.filter(e=>(e.type===billType||(billType==='sale'&&e.type==='credit'))&&e.name.toLowerCase()===d.name.toLowerCase())){const settled=next.entries.reduce((sum,e)=>sum+(e.allocations||[]).filter(a=>a.billId===bill.id).reduce((n,a)=>n+a.amount,0),0);const take=Math.min(remaining,bill.total-(bill.paid||0)-settled);if(take>0){entry.allocations.push({billId:bill.id,amount:take});remaining-=take;}if(!remaining)break;}if(remaining)throw Error('Could not link the full payment to outstanding bills.');}
 next.entries.push(entry);return next;}
