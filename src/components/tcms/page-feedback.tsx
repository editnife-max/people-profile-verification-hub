import { Link, useRouter } from '@tanstack/react-router';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function PageSkeleton() {
  return <div className="page" role="status" aria-label="Loading workspace"><div className="loading-heading"><Skeleton className="h-8 w-64"/><Skeleton className="mt-3 h-4 w-80 max-w-full"/></div><section className="panel loading-panel">{Array.from({length:6},(_,i)=><Skeleton key={i} className="h-12 w-full"/>)}</section><span className="sr-only">Loading records…</span></div>;
}

export function PageError({title,reset}:{title:string,reset:()=>void}) {
  const router=useRouter();
  return <div className="page"><section className="panel large-empty error-state"><span className="empty-chart-icon"><AlertCircle size={24}/></span><h1>{title}</h1><p>We couldn’t load these records. Try again, or return to your dashboard.</p><div className="feedback-actions"><button className="button button-primary" onClick={()=>{void router.invalidate();reset();}}><RefreshCw size={16}/>Try again</button><Link to="/" className="button button-outline"><ArrowLeft size={16}/>Dashboard</Link></div></section></div>;
}