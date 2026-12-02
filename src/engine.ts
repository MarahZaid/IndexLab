export type Column = 'category' | 'added_date' | 'price';
export type Op = '=' | '>' | '>=' | '<' | '<=';
export interface Product { id:number; product_name:string; category:string; added_date:string; price:number }
export interface Predicate {column:Column; op:Op; value:string}
export interface Sort {column:Column; direction:'ASC'|'DESC'}
export interface Query {predicates:Predicate[]; orderBy:Sort[]; limit?:number}
export const columns:Column[]=['category','added_date','price'];
export const categories=['Books','Clothing','Electronics','Home','Sports'];
const names=[['Database Essentials','SQL Field Notes','The Query Atlas','Algorithms Illustrated','Data Design','Systems Handbook'],['Cotton Tee','Linen Shirt','Trail Jacket','Wool Scarf','Canvas Cap','Everyday Socks'],['USB Hub','Desk Keyboard','Wireless Mouse','Travel Charger','Audio Cable','Studio Headphones'],['Ceramic Mug','Desk Lamp','Cotton Throw','Storage Basket','Glass Vase','Reading Cushion'],['Yoga Mat','Water Bottle','Training Band','Jump Rope','Trail Compass','Gym Towel']];
export const products:Product[]=Array.from({length:30},(_,i)=>{const c=i%5;const n=Math.floor(i/5);return {id:i+1,product_name:names[c][n],category:categories[c],added_date:`2026-03-${['01','01','08','08','15','22'][n]}`,price:[20,35,20,50,35,20][n]+(c===2?30:0)}});
export const compare=(a:string|number,b:string|number)=>a<b?-1:a>b?1:0;
export function ordered(index:Column[],data=products){return [...data].sort((a,b)=>index.reduce((n,c)=>n||compare(a[c],b[c]),0)||a.id-b.id)}
export function matches(row:Product,p:Predicate){const n=compare(row[p.column],p.column==='price'?Number(p.value):p.value);return p.op==='='?n===0:p.op==='>'?n>0:p.op==='>='?n>=0:p.op==='<'?n<0:n<=0}
export function validate(index:Column[],q:Query){
 if(!index.length||index.length>3||new Set(index).size!==index.length||index.some(c=>!columns.includes(c)))throw new Error('Choose one to three distinct supported index columns.');
 if(!Array.isArray(q.predicates)||!Array.isArray(q.orderBy))throw new Error('Only structured AND predicates and ORDER BY are supported.');
 for(const p of q.predicates){if(!columns.includes(p.column)||!['=','>','>=','<','<='].includes(p.op)||typeof p.value!=='string'||!p.value.trim())throw new Error('Use a supported column, comparison and nonempty value.');
 if(p.column==='price'&&(!Number.isFinite(Number(p.value))||Number(p.value)<0))throw new Error('Price must be a finite nonnegative number.');
 if(p.column==='added_date'&&(!/^\d{4}-\d{2}-\d{2}$/.test(p.value)||Number.isNaN(Date.parse(p.value))||new Date(p.value).toISOString().slice(0,10)!==p.value))throw new Error('Use a valid ISO date.');}
 if(q.orderBy.some(s=>!columns.includes(s.column)||!['ASC','DESC'].includes(s.direction))||new Set(q.orderBy.map(s=>s.column)).size!==q.orderBy.length)throw new Error('Choose distinct supported sort columns and ASC or DESC.');
 if(q.limit!==undefined&&(!Number.isInteger(q.limit)||q.limit<1))throw new Error('LIMIT must be a positive integer.');
}
export function orderingCompatible(index:Column[],q:Query){
 const fixed=new Set(q.predicates.filter(p=>p.op==='=').map(p=>p.column));
 const keys=index.filter(c=>!fixed.has(c));const sorts=q.orderBy.filter(s=>!fixed.has(s.column));
 return sorts.every((s,i)=>s.column===keys[i])&&new Set(sorts.map(s=>s.direction)).size<=1;
}
export function simulate(index:Column[],q:Query,data=products){
 validate(index,q);const prefix:Column[]=[];const equality:Column[]=[];let range:Column|undefined;
 for(const c of index){const ps=q.predicates.filter(p=>p.column===c);if(!ps.length)break;prefix.push(c);if(ps.some(p=>p.op==='='))equality.push(c);else{range=c;break;}}
 const bounds=q.predicates.filter(p=>prefix.includes(p.column));const residual=q.predicates.filter(p=>!prefix.includes(p.column));
 const keys=ordered(index,data);const candidates=keys.filter(r=>bounds.every(p=>matches(r,p)));const matched=candidates.filter(r=>q.predicates.every(p=>matches(r,p)));
 const sorted=[...matched].sort((a,b)=>q.orderBy.reduce((n,s)=>n||compare(a[s.column],b[s.column])*(s.direction==='ASC'?1:-1),0)||a.id-b.id);
 const rows=q.limit===undefined?sorted:sorted.slice(0,q.limit);
 return {prefix,equality,range,residual,keys,candidates,matched,rows,orderCompatible:orderingCompatible(index,q),explanation:prefix.length?`The conventional lookup uses ${prefix.join(', ')}. ${range?`A range on ${range} ends interval extension in this model.`:'Consecutive equalities narrow the search region.'} ${residual.length?`${residual.length} additional condition(s) filter the candidates.`:'Every predicate contributes to the search bounds.'}`:'No conventional leftmost-prefix lookup. This model examines every index entry and then filters. MySQL may choose a table scan, a full index scan, or an eligible skip scan instead.'};
}
const literal=(p:Predicate)=>p.column==='price'?String(Number(p.value)):`'${p.value.replaceAll("'","''")}'`;
export const predicateSQL=(p:Predicate)=>`${p.column} ${p.op} ${literal(p)}`;
export function querySQL(q:Query){return 'SELECT * FROM products'+(q.predicates.length?'\nWHERE '+q.predicates.map(predicateSQL).join('\n  AND '):'')+(q.orderBy.length?'\nORDER BY '+q.orderBy.map(s=>`${s.column} ${s.direction}`).join(', '):'')+(q.limit?'\nLIMIT '+q.limit:'')+';'}
export const indexSQL=(index:Column[])=>`CREATE INDEX idx_products\nON products (${index.join(', ')});`;
export const pred=(column:Column,value:string,op:Op='='):Predicate=>({column,op,value});
const a=pred('category','Books'),b=pred('added_date','2026-03-08'),c=pred('price','20'),r=pred('added_date','2026-03-08','>=');
export const presets:{name:string;query:Query;index?:Column[]}[]=[
 ['First column',[a]],['Two-column prefix',[a,b]],['Full prefix',[a,b,c]],['Missing first column',[b]],['Price alone',[c]],['Missing middle column',[a,c]],['Equality + range',[a,r]],['Filter after range',[a,r,c]],['Reordered WHERE',[c,a]],
].map(([name,predicates])=>({name:name as string,query:{predicates:predicates as Predicate[],orderBy:[]}}));
presets.push({name:'Category + date ordering',query:{predicates:[a],orderBy:[{column:'added_date',direction:'ASC'}]}},{name:'Global category / date ordering',query:{predicates:[],orderBy:[{column:'category',direction:'ASC'},{column:'added_date',direction:'ASC'}]}},{name:'Date ordering across categories',query:{predicates:[],orderBy:[{column:'added_date',direction:'ASC'}]}},{name:'Date-first index',query:{predicates:[b],orderBy:[]},index:['added_date','category','price']});
