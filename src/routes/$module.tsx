import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { modules } from '@/lib/tcms';
import { recordsOptions } from '@/lib/tcms.queries';
import { ModulePage } from '@/components/tcms/module-page';
import { PageSkeleton, PageError } from '@/components/tcms/page-feedback';
export const Route=createFileRoute('/$module')({
 validateSearch:z.object({q:z.string().optional(),page:z.number().optional(),status:z.string().optional(),sort:z.string().optional(),direction:z.string().optional()}),
 loaderDeps:({search})=>({q:search.q??'',page:Math.max(1,Math.floor(search.page??1)),status:search.status??''}),
 loader:async({context,params,deps})=>{const module=modules.find(m=>m.key===params.module);if(!module)throw notFound();await context.queryClient.ensureQueryData(recordsOptions(module.table,deps.q,deps.page,deps.status));},
 head:({params})=>{const name=modules.find(m=>m.key===params.module)?.name??'Workspace';return {meta:[{title:`${name} | TCMS`},{name:'description',content:`Manage ${name.toLowerCase()} in your private training center workspace.`},{property:'og:title',content:`${name} | TCMS`},{property:'og:description',content:'Training Center Management System'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};},
 pendingComponent:PageSkeleton,component:ModuleRoute,errorComponent:({reset})=><PageError title="Unable to load this section" reset={reset}/>,notFoundComponent:()=> <div className="page"><h1>Section not found</h1><Link to="/">Back to overview</Link></div>,
});
function ModuleRoute(){const {module}=Route.useParams();const search=Route.useSearch();return <ModulePage moduleKey={module} q={search.q??''} page={Math.max(1,Math.floor(search.page??1))} status={search.status??''} sort={search.sort??''} direction={search.direction??'asc'}/>;}
