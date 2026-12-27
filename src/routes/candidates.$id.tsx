import { createFileRoute, Link, type ErrorComponentProps } from '@tanstack/react-router';
import { z } from 'zod';
import { detailOptions } from '@/lib/tcms.queries';
import { CandidateProfile } from '@/components/tcms/candidate-profile';
export const Route=createFileRoute('/candidates/$id')({
 validateSearch:z.object({tab:z.string().optional()}),
 loader:async({context,params})=>{if(typeof window==='undefined')return;await context.queryClient.ensureQueryData(detailOptions(params.id));},
 head:()=>({meta:[{title:'Candidate Profile | TCMS'},{name:'description',content:'Private candidate training, attendance, files, delivery and return history.'},{property:'og:title',content:'Candidate Profile | TCMS'},{property:'og:description',content:'Private candidate records.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},{name:'robots',content:'noindex'}]}),
 component:ProfileRoute,errorComponent:({error}:ErrorComponentProps)=><div className="page"><h1>Candidate record unavailable</h1><p>{error instanceof Error ? error.message : 'Please try again.'}</p><Link to="/$module" params={{module:'candidates'}}>Back to candidates</Link></div>,notFoundComponent:()=> <div className="page">Candidate not found.</div>,
});
function ProfileRoute(){const {id}=Route.useParams();const {tab}=Route.useSearch();return <CandidateProfile id={id} tab={tab??'overview'}/>;}
