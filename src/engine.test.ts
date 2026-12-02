import {describe,it,expect} from 'vitest';
import {columns,ordered,products,simulate,presets,pred,querySQL,indexSQL,type Query,type Column,type Op} from './engine';
const run=(predicates:Query['predicates'],orderBy:Query['orderBy']=[],limit?:number)=>simulate(columns,{predicates,orderBy,limit});
describe('lexicographic ordering and bounds',()=>{
 it('orders all columns and preserves duplicate tuples by ID',()=>{const data=ordered(columns);expect(data.slice(0,6).map(r=>r.id)).toEqual([1,6,11,16,21,26]);expect(ordered(['price'])[0].price).toBe(20);expect(ordered(columns,[products[0],{...products[0],id:99}]).map(r=>r.id)).toEqual([1,99])});
 it.each([[0,1,6,6],[1,2,2,2],[2,3,1,1],[3,0,30,10],[4,0,30,12],[5,1,6,3],[6,2,4,4],[7,2,4,2],[8,1,6,3]])('preset %s has expected prefix, candidates and matches',(n,p,c,m)=>{const r=simulate(columns,presets[n].query);expect([r.prefix.length,r.candidates.length,r.matched.length]).toEqual([p,c,m])});
 it('ignores textual order of AND predicates',()=>{const ps=[pred('category','Books'),pred('price','20')];expect(run(ps)).toEqual(run([...ps].reverse()))});
 it('range stops extension and preserves later filtering',()=>{const r=simulate(columns,presets[7].query);expect(r.range).toBe('added_date');expect(r.residual.map(p=>p.column)).toEqual(['price']);expect(r.rows.map(r=>r.id)).toEqual([11,26])});
 it('range on first key stops immediately',()=>expect(run([pred('category','Books','>'),pred('price','20')]).prefix).toEqual(['category']));
 it('supports paired range bounds',()=>expect(run([pred('category','Books'),pred('added_date','2026-03-08','>='),pred('added_date','2026-03-15','<')]).rows.map(r=>r.id)).toEqual([11,16]));
 it('handles contradictory equality and range',()=>expect(run([pred('price','20'),pred('price','50','>')]).rows).toEqual([]));
 it('empty result and no predicates',()=>{expect(run([pred('category','Missing')]).rows).toHaveLength(0);expect(run([]).rows).toHaveLength(30)});
 it('all comparison operators',()=>{for(const op of ['=','>','>=','<','<='] as Op[]){const r=run([pred('price','35',op)]);expect(r.rows.every(row=>op==='='?row.price===35:op==='>'?row.price>35:op==='>='?row.price>=35:op==='<'?row.price<35:row.price<=35)).toBe(true)}});
 it('index comparison changes candidates, never logical matches',()=>{const a=simulate(columns,presets[3].query),b=simulate(['added_date','category','price'],presets[3].query);expect(a.candidates).toHaveLength(30);expect(b.candidates).toHaveLength(10);expect(a.rows.map(r=>r.id).sort()).toEqual(b.rows.map(r=>r.id).sort())});
});
describe('ordering and limit',()=>{
 it.each([[9,true],[10,true],[11,false]])('sort preset %s eligibility',(n,expected)=>expect(simulate(columns,presets[n].query).orderCompatible).toBe(expected));
 it('supports backward scans',()=>expect(run([],[{column:'category',direction:'DESC'},{column:'added_date',direction:'DESC'}]).orderCompatible).toBe(true));
 it('rejects mixed order on unrestricted ascending keys',()=>expect(run([],[{column:'category',direction:'ASC'},{column:'added_date',direction:'DESC'}]).orderCompatible).toBe(false));
 it('ignores fixed parts for ordering, including mixed directions',()=>expect(run([pred('category','Books')],[{column:'category',direction:'DESC'},{column:'added_date',direction:'ASC'}]).orderCompatible).toBe(true));
 it('applies sorting then limit without reducing candidate metrics',()=>{const r=run([pred('category','Books')],[{column:'price',direction:'DESC'}],2);expect(r.rows.map(r=>r.price)).toEqual([50,35]);expect(r.candidates).toHaveLength(6);expect(r.matched).toHaveLength(6)});
});
describe('input boundaries',()=>{
 it.each([[[]],[['category','category']],[['invalid']]])('rejects invalid indexes %j',index=>expect(()=>simulate(index as Column[],{predicates:[],orderBy:[]})).toThrow());
 it.each(['','NaN','Infinity','-1'])('rejects price %s',value=>expect(()=>run([pred('price',value)])).toThrow());
 it.each(['2026-02-30','yesterday','2026-13-01'])('rejects invalid date %s',value=>expect(()=>run([pred('added_date',value)])).toThrow());
 it('rejects unsupported operator',()=>expect(()=>run([{column:'category',op:'LIKE' as Op,value:'B%'}])).toThrow());
 it.each([0,-1,1.5,NaN])('rejects limit %s',limit=>expect(()=>run([],[],limit)).toThrow());
 it('rejects duplicate sort parts',()=>expect(()=>run([],[{column:'price',direction:'ASC'},{column:'price',direction:'DESC'}])).toThrow());
 it('escapes quoted SQL literals',()=>expect(querySQL({predicates:[pred('category',"O'Reilly")],orderBy:[]})).toContain("'O''Reilly'"));
 it('generates CREATE INDEX',()=>expect(indexSQL(columns)).toContain('category, added_date, price'));
 it('all presets contain real matching values',()=>presets.forEach(p=>expect(simulate(p.index||columns,p.query).matched.length).toBeGreaterThan(0)));
});

