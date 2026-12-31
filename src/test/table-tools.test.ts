import { describe, expect, it } from 'vitest';
import { sortPage, selectedPage } from '@/components/tcms/table-tools';
describe('Authorized table page tools',()=>{
  it('sorts numbers numerically without mutating loaded records',()=>{const rows=[{id:'a',capacity:25},{id:'b',capacity:5}];expect(sortPage(rows,'capacity','asc').map(r=>r['id'])).toEqual(['b','a']);expect(rows.map(r=>r.id)).toEqual(['a','b']);});
  it('supports descending text sorting and keeps missing values last',()=>{expect(sortPage([{name:'Alpha'},{name:null},{name:'Zulu'}],'name','desc').map(r=>r['name'])).toEqual(['Zulu','Alpha',null]);});
  it('exports only selected records on the loaded page',()=>{expect(selectedPage([{id:'a',name:'A'},{id:'b',name:'B'}],['b','not-loaded'])).toEqual([{id:'b',name:'B'}]);});
});