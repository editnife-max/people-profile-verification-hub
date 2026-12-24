import { describe, expect, it } from 'vitest';
import { canReturn, missingInformation, csv } from '@/lib/tcms';
describe('Center workflow requirements',()=>{
 it('never allows a return without a receiver and date',()=>{expect(canReturn('Completed',true,'','2026-12-24')).toBe(false);expect(canReturn('Completed',true,'Agency representative','')).toBe(false);expect(canReturn('Completed',true,'Agency representative','2026-12-24')).toBe(true);});
 it('requires completed training and confirmed delivery for a return',()=>{expect(canReturn('In Progress',true,'Receiver','2026-12-24')).toBe(false);expect(canReturn('Completed',false,'Receiver','2026-12-24')).toBe(false);});
 it('flags missing labor ID, scan, identity and consent',()=>{expect(missingInformation({full_name:'Candidate'},0)).toEqual(['Identity number','Labor ID','Scanned identity document','Recording consent']);expect(missingInformation({full_name:'Candidate',identity_number:'ID-1',labor_id:'L-1',consent:true},1)).toEqual([]);});
 it('escapes CSV values and prevents spreadsheet formulas',()=>{expect(csv([{name:'=1+1',notes:'a"b'}])).toContain('"\'=1+1","a""b"');});
});
