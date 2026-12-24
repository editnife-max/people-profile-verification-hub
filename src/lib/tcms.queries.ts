import { queryOptions } from '@tanstack/react-query';
import { getOverview, listRecords, getChoices, candidateDetail } from './tcms.functions';
export const overviewOptions=(from?:string,to?:string)=>queryOptions({queryKey:['overview',from??'',to??''],queryFn:()=>getOverview({data:{...(from?{from}:{}),...(to?{to}:{})}})});
export const recordsOptions=(table:Parameters<typeof listRecords>[0]['data']['table'],q='',page=1,status='')=>queryOptions({queryKey:['records',table,q,page,status],queryFn:()=>listRecords({data:{table,q,page,status}})});
export const choicesOptions=queryOptions({queryKey:['choices'],queryFn:()=>getChoices()});
export const detailOptions=(id:string)=>queryOptions({queryKey:['candidate',id],queryFn:()=>candidateDetail({data:{id}})});
