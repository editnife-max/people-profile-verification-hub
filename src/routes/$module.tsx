import { createFileRoute, notFound, Link, type ErrorComponentProps } from '@tanstack/react-router';
import { z } from 'zod';
import { modules } from '@/lib/tcms';
import { recordsOptions } from '@/lib/tcms.queries';
import { ModulePage } from '@/components/tcms/module-page';
export const Route=createFileRoute('/$module')({
 validateSearch:z.object({q:z.string().optional(),page:z.number().optional(),status:z.string().optional()}),
 loaderDeps:({search})=>({q:search.q??'',page:Math.max(1,Math.floor(search.page??1)),status:search.status??''}),
 loader:async({context,params,deps})=>{const module=modules.find(m=>m.key===params.module);if(!module)throw notFound();await context.queryClient.ensureQueryData(recordsOptions(module.table,deps.q,deps.page,deps.status));},
 head:({params})=>{const name=modules.find(m=>m.key===params.module)?.name??'Workspace';return {meta:[{title:`${name} | TCMS`},{name:'description',content:`Manage ${name.toLowerCase()} in your private training center workspace.`},{property:'og:title',content:`${name} | TCMS`},{property:'og:description',content:'Training Center Management System'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};},
 component:ModuleRoute,errorComponent:({error}:ErrorComponentProps)=><div className="page"><h1>Unable to load this section</h1><p>{error instanceof Error ? error.message : 'Please try again.'}</p><Link to="/">Back to overview</Link></div>,notFoundComponent:()=> <div className="page"><h1>Section not found</h1><Link to="/">Back to overview</Link></div>,
});
function ModuleRoute(){const {module}=Route.useParams();const search=Route.useSearch();return <ModulePage moduleKey={module} q={search.q??''} page={Math.max(1,Math.floor(search.page??1))} status={search.status??''}/>;}
