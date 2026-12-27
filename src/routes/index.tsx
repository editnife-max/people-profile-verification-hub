import { createFileRoute, type ErrorComponentProps, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { Dashboard } from '@/components/tcms/dashboard';
import { overviewOptions } from '@/lib/tcms.queries';
export const Route=createFileRoute('/')({
 validateSearch:z.object({range:z.string().optional(),from:z.string().optional(),to:z.string().optional()}),
 loaderDeps:({search})=>({range:search.range,from:search.from,to:search.to}),
 loader:async({context,deps})=>{const end=new Date().toISOString().slice(0,10);const start=deps.range==='today'?end:deps.range==='week'?new Date(Date.now()-6*86400000).toISOString().slice(0,10):deps.range==='custom'?deps.from:end.slice(0,7)+'-01';await context.queryClient.ensureQueryData(overviewOptions(start,deps.range==='custom'?deps.to:end));},
 head:()=>({meta:[{title:'Center Overview | TCMS'},{name:'description',content:'Your training center’s candidates, Arabic learning, video production and verified handovers in one private workspace.'},{property:'og:title',content:'Center Overview | TCMS'},{property:'og:description',content:'A connected workspace for training center operations.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Index,errorComponent:({error}:ErrorComponentProps)=><div className="page"><h1>Unable to load your overview</h1><p>{error instanceof Error ? error.message : 'Please try again.'}</p><Link to="/">Return to overview</Link></div>,notFoundComponent:()=> <div className="page">Overview not found.</div>,
});
function Index(){const search=Route.useSearch();return <Dashboard range={search.range??'month'} {...(search.from?{from:search.from}:{})} {...(search.to?{to:search.to}:{})}/>;}
