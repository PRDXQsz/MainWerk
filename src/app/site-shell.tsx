"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Home, Wrench, CalendarDays, MessageCircle, Menu, X, UserRound } from "lucide-react";
const root="https://dienstleistungen-mainwerk.de";
const links=[
 {key:"start",label:"Start",href:root,icon:Home},
 {key:"leistungen",label:"Leistungen",href:root+"/leistungen",icon:Wrench},
 {key:"buchen",label:"Buchen",href:root+"/buchen",icon:CalendarDays},
 {key:"kontakt",label:"Kontakt",href:root+"/kontakt",icon:MessageCircle},
];
export default function SiteShell({children,active="start"}:{children:React.ReactNode;active?:string}) {
 const [open,setOpen]=useState(false);
 return <><header className="topbar"><Link className="brand-logo" href={root} aria-label="Main-Werk Startseite"><Image src="/mainwerk-logo.svg" alt="Main-Werk" width={720} height={240} priority/></Link><nav className={"topnav "+(open?"is-open":"")} aria-label="Hauptmenü">{links.map(x=><a key={x.key} href={x.href} onClick={()=>setOpen(false)}>{x.label}</a>)}<a href={root+"/ueber-uns"}>Über uns</a><a href={root+"/admin"} className="admin-shortcut"><UserRound size={15}/> Admin</a></nav><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Menü schließen":"Menü öffnen"} aria-expanded={open}>{open?<X/>:<Menu/>}</button></header><main className="site-content">{children}</main><footer className="site-footer"><Link href={root}>Main-Werk</Link><span>Handwerk im Rhein-Main-Gebiet</span><div><a href={root+"/kontakt"}>Kontakt</a><a href={root+"/impressum"}>Impressum</a><a href={root+"/datenschutz"}>Datenschutz</a></div></footer><nav className="mobile-dock" aria-label="Schnellnavigation">{links.map(({key,label,href,icon:Icon})=><a key={key} href={href} className={active===key?"active":""} aria-current={active===key?"page":undefined}><Icon size={19} strokeWidth={1.8}/><span>{label}</span></a>)}</nav></>;
}
