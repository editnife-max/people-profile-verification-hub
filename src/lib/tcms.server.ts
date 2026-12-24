import { createClient } from '@supabase/supabase-js';
import { getRequestHeader } from '@tanstack/react-start/server';
import type { Database } from '@/integrations/supabase/types';
export async function currentClient() {
 const bearer = getRequestHeader('authorization');
 if (!bearer) return null;
 const url=process.env['SUPABASE_URL'];const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url||!key)throw new Error('The center connection is unavailable.');
 const client=createClient<Database>(url,key,{global:{headers:{Authorization:bearer}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.auth.getUser(bearer.replace(/^Bearer /,''));
 if(error||!data.user)throw new Error('Please sign in again.');
 return {client,user:data.user};
}
