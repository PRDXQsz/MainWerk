"use client";
import {ArrowRight,Check,HeartHandshake,MessageCircle,ShieldCheck} from "lucide-react";
const cards=[
 {icon:MessageCircle,title:"Klare Absprachen",text:"Wir hören zu, fragen nach und klären vorab, was genau gemacht werden soll – damit beide Seiten denselben Umfang meinen."},
 {icon:ShieldCheck,title:"Ehrliche Einschätzung",text:"Wenn Details offen sind oder eine Aufgabe nicht zu unserem Angebot passt, sprechen wir es an, bevor du dich entscheidest."},
 {icon:HeartHandshake,title:"Persönlicher Kontakt",text:"Deine Anfrage wird nicht automatisch als bestätigter Termin behandelt. Wir melden uns zur Abstimmung zurück."},
 {icon:Check,title:"Sorgfältig im vereinbarten Rahmen",text:"Wir richten uns nach dem gemeinsam vereinbarten Umfang und klären Änderungen, sobald sie sichtbar werden."}
];
export default function PromiseCarousel(){return <section className="promise-section"><div className="promise-heading"><div><div className="eyebrow">Main-Werk · Unser Anspruch</div><h2>Was du von uns<br/><em>erwarten kannst.</em></h2></div><a href="https://dienstleistungen-mainwerk.de/ueber-uns">So arbeiten wir <ArrowRight size={16}/></a></div><div className="promise-rail">{cards.map(({icon:Icon,title,text},i)=><article className="promise-card" key={title}><div className="promise-card-top"><span>0{i+1} / VERSPRECHEN</span><Icon size={20}/></div><h3>{title}</h3><p>{text}</p></article>)}</div><p className="promise-caption">Das sind unsere eigenen Arbeitsgrundsätze – keine Kundenbewertungen.</p></section>}
