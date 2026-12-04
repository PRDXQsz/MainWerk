import {NextRequest,NextResponse} from "next/server";
export const COOKIE="mainwerk_admin_token";
export function env(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,email=(process.env.MAINWERK_ADMIN_EMAIL||"").toLowerCase();if(!url||!key||!email)throw new Error("Adminzugang ist noch nicht konfiguriert.");return {url:url.replace(/\/$/,""),key,email}}
export async function adminToken(req:NextRequest){const token=req.cookies.get(COOKIE)?.value;if(!token)return null;const c=env();const r=await fetch(c.url+"/auth/v1/user",{headers:{apikey:c.key,Authorization:"Bearer "+token},cache:"no-store"});if(!r.ok)return null;const u=await r.json();return typeof u.email==="string"&&u.email.toLowerCase()===c.email?token:null}
export function unauthorized(){return NextResponse.json({error:"Bitte melde dich an."},{status:401})}
