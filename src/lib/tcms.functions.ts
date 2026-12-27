import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { modules, type DataRow } from './tcms';
import { currentClient } from './tcms.server';
const tableSchema=z.enum(['candidates','agencies','brokers','coc_centers','training_batches','profiles','attendance','training_records','recording_sessions','candidate_videos','candidate_documents','video_deliveries','candidate_returns','activity_logs','center_settings','user_roles']);
export const getOverview=createServerFn({method:'GET'}).inputValidator(z.object({from:z.string().optional(),to:z.string().optional()})).handler(async({data})=>{
 const auth=await currentClient(); if(!auth)return {signedIn:false,stats:{} as DataRow,profile:null as DataRow|null,role:null as string|null,recent:[] as DataRow[],schedule:[] as DataRow[],missing:[] as DataRow[]};
 const {client,user}=auth;
 const [stats,profile,role,recent,schedule,missing]=await Promise.all([client.rpc('dashboard_stats',{...(data.from?{from_date:data.from}:{}),...(data.to?{to_date:data.to}:{})}),client.from('profiles').select('*').eq('id',user.id).maybeSingle(),client.from('user_roles').select('role').eq('user_id',user.id).maybeSingle(),client.from('candidates').select('*').order('created_at',{ascending:false}).order('id').limit(5),client.from('recording_sessions').select('*').gte('scheduled_at',new Date().toISOString().slice(0,10)).lt('scheduled_at',new Date(Date.now()+86400000).toISOString().slice(0,10)).order('scheduled_at').limit(5),client.from('candidates').select('id,candidate_code,full_name,identity_number,labor_id,photo_path,consent,candidate_documents(id)').order('id').limit(200)]);
 for(const r of [stats,profile,role,recent,schedule,missing])if(r.error)throw new Error(r.error.message);
 return {signedIn:true,stats:(stats.data??{}) as DataRow,profile:profile.data as DataRow|null,role:role.data?.role??null,recent:(recent.data??[]) as DataRow[],schedule:(schedule.data??[]) as DataRow[],missing:(missing.data??[]) as DataRow[]};
});
export const listRecords=createServerFn({method:'GET'}).inputValidator(z.object({table:tableSchema,q:z.string().default(''),page:z.number().default(1),status:z.string().default('')})).handler(async({data})=>{
 const auth=await currentClient();if(!auth)return {rows:[] as DataRow[],count:0,signedIn:false};
 let query=auth.client.from(data.table).select('*',{count:'exact'}).order(data.table==='center_settings'?'id':'created_at',{ascending:false}).order('id');
 const q=data.q.replace(/[,%()]/g,'').trim();if(q){if(data.table==='candidates')query=query.or(`full_name.ilike.%${q}%,candidate_code.ilike.%${q}%,phone.ilike.%${q}%`);else if(['agencies','brokers','coc_centers','training_batches'].includes(data.table))query=query.ilike('name',`%${q}%`);else if(data.table==='profiles')query=query.ilike('full_name',`%${q}%`);}
 if(data.status&&data.table==='candidates')query=query.filter('training_status','eq',data.status);
 const page=Math.max(1,Math.floor(data.page));const result=await query.range((page-1)*20,page*20-1);if(result.error)throw new Error(result.error.message);
 return {rows:(result.data??[]) as unknown as DataRow[],count:result.count??0,signedIn:true};
});
export const getChoices=createServerFn({method:'GET'}).handler(async()=>{
 const auth=await currentClient(); if(!auth)return {} as Record<string,DataRow[]>;
 const tables=['agencies','brokers','candidates','training_batches','profiles','candidate_videos','recording_sessions'] as const;
 const entries=await Promise.all(tables.map(async table=>{const result=await auth.client.from(table).select('*').order('id').limit(200);if(result.error)throw new Error(result.error.message);return [table,(result.data??[]) as unknown as DataRow[]] as const;}));return Object.fromEntries(entries);
});
export const saveRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:tableSchema,id:z.string().optional(),values:z.record(z.string(),z.unknown())})).handler(async({data,context})=>{
 if(['activity_logs','candidate_videos','candidate_documents'].includes(data.table))throw new Error('Use the dedicated workflow.');
 const allowed:Record<string,string[]>={candidates:['full_name','phone','date_of_birth','address','identity_number','labor_id','agency_id','broker_id','batch_id','training_purpose','registration_date','expected_start_date','notes','consent'],agencies:['name','country','contact_person','phone','whatsapp','email','address','notes','active'],brokers:['name','phone','whatsapp','address','notes','active'],coc_centers:['name','contact_person','phone','address','notes','active'],training_batches:['name','start_date','end_date','teacher_id','capacity','status','notes','curriculum'],training_records:['candidate_id','teacher_id','progress','memorization_status','status','notes','ready_for_assessment'],attendance:['candidate_id','batch_id','teacher_id','date','status','notes'],recording_sessions:['candidate_id','recorder_id','scheduled_at','status','notes'],video_deliveries:['candidate_id','video_id','recipient','recipient_contact','channel','date_sent','status','notes'],candidate_returns:['candidate_id','return_date','received_by','receiving_contact','status','notes'],profiles:['full_name','phone','active'],user_roles:['user_id','role'],center_settings:['name','capacity','notification_preferences']};
 const keys=allowed[data.table]??[];const values=Object.fromEntries(Object.entries(data.values).filter(([k])=>keys.includes(k)));
 if(!Object.keys(values).length)throw new Error('Complete the required fields.');
 const result=data.id?await context.supabase.from(data.table).update(values as never).eq('id',data.id).select().single():await context.supabase.from(data.table).insert(values as never).select().single();
 if(result.error)throw new Error(result.error.message);return result.data as unknown as DataRow;
});
export const candidateDetail=createServerFn({method:'GET'}).inputValidator(z.object({id:z.string().uuid()})).handler(async({data})=>{
 const auth=await currentClient();if(!auth)throw new Error('Sign in to view candidate records.');
 const candidate=await auth.client.from('candidates').select('*').eq('id',data.id).single();if(candidate.error)throw new Error('Candidate not found or access is not authorized.');
 const tables=['training_records','attendance','candidate_documents','candidate_videos','video_deliveries','candidate_returns','activity_logs'] as const;
 const entries=await Promise.all(tables.map(async table=>{const r=await auth.client.from(table).select('*').eq('candidate_id',data.id).order('created_at',{ascending:false}).limit(200);if(r.error)throw new Error(r.error.message);return [table,r.data as unknown as DataRow[]] as const;}));return {candidate:candidate.data as DataRow,history:Object.fromEntries(entries)};
});
export const exportRecords=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:tableSchema})).handler(async({data,context})=>{const rows:DataRow[]=[];let offset=0;for(;;){const r=await context.supabase.from(data.table).select('*').order('id').range(offset,offset+499);if(r.error)throw new Error(r.error.message);if(!r.data.length)break;rows.push(...r.data as unknown as DataRow[]);offset+=r.data.length;}return rows;});
