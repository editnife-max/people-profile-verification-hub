import { describe, expect, it } from 'vitest';
import { canReturn, missingInformation, csv, staffRoles, sectionsFor, canOpen } from '@/lib/tcms';
describe('Center workflow requirements',()=>{
 it('never allows a return without a receiver and date',()=>{expect(canReturn('Completed',true,'','2026-12-24')).toBe(false);expect(canReturn('Completed',true,'Agency representative','')).toBe(false);expect(canReturn('Completed',true,'Agency representative','2026-12-24')).toBe(true);});
 it('requires completed training and confirmed delivery for a return',()=>{expect(canReturn('In Progress',true,'Receiver','2026-12-24')).toBe(false);expect(canReturn('Completed',false,'Receiver','2026-12-24')).toBe(false);});
 it('flags missing labor ID, scan, identity and consent',()=>{expect(missingInformation({full_name:'Candidate'},0)).toEqual(['Identity number','Labor ID','Photo','Scanned identity document','Recording consent']);expect(missingInformation({full_name:'Candidate',identity_number:'ID-1',labor_id:'L-1',photo_path:'p.jpg',consent:true},1)).toEqual([]);});
 it('has exactly four staff roles',()=>{expect(staffRoles.map(r=>r.label)).toEqual(['Register','Video Recorder','Supervisor','Manager']);});
 it('gives the Register only agencies, brokers and COC centers beside the dashboard',()=>{expect(sectionsFor('registration_officer')).toEqual(['agencies','brokers','coc']);expect(canOpen('registration_officer','staff')).toBe(false);expect(canOpen('registration_officer','recording')).toBe(false);});
 it('keeps the Video Recorder and Supervisor out of staff management and lets the Manager open everything',()=>{expect(canOpen('recording_officer','staff')).toBe(false);expect(canOpen('recording_officer','recording')).toBe(true);expect(canOpen('training_officer','agencies')).toBe(false);expect(canOpen('training_officer','training')).toBe(true);expect(sectionsFor('director')).toBeNull();expect(canOpen('director','staff')).toBe(true);});
 it('escapes CSV values and prevents spreadsheet formulas',()=>{expect(csv([{name:'=1+1',notes:'a"b'}])).toContain('"\'=1+1","a""b"');});
});
