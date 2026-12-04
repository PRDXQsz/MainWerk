import { ArrowRight, Hammer, House, Leaf, Paintbrush, Snowflake, Sparkles, Wrench, Package } from "lucide-react";
import SiteShell from "../site-shell";
const items=[
 ["Hausmeisterservice","Zuverlässige Unterstützung rund um Haus, Hof und Immobilie.",House],
 ["Montagearbeiten","Möbelmontage und praktische Montagearbeiten für private und gewerbliche Räume.",Hammer],
 ["Kleinreparaturen","Kleinere Reparaturen und einfache Instandhaltung im und am Gebäude.",Wrench],
 ["Maler- & Ausbesserungsarbeiten","Einfache Malerarbeiten und Ausbesserungen nach Absprache.",Paintbrush],
 ["Garten- & Grundstückspflege","Pflege von Außenflächen, Grundstücken und Grünbereichen.",Leaf],
 ["Winterdienst","Saisonale Unterstützung für gepflegte und sichere Außenbereiche.",Snowflake],
 ["Entrümpelungen","Hilfe bei Entrümpelungen und Haushaltsauflösungen.",Package],
 ["Grabpflege","Sorgfältige Pflege von Grabstätten nach individueller Absprache.",Sparkles]
] as const;
export default function Leistungen(){return <SiteShell active="leistungen"><section className="page-hero"><div className="eyebrow">Leistungen</div><h1>Eine helfende Hand<br/><em>für viele Aufgaben.</em></h1><p>Hier findest du einen Überblick. Was genau möglich ist, stimmen wir anhand deines Vorhabens persönlich ab.</p></section><section className="service-list">{items.map(([name,desc,Icon],i)=><article className="service-row" key={name}><span className="service-count">0{i+1}</span><div className="service-symbol"><Icon/></div><div className="service-copy"><h2>{name}</h2><p>{desc}</p></div><a href="https://buchen.dienstleistungen-mainwerk.de" aria-label={name+" anfragen"}><ArrowRight/></a></article>)}</section></SiteShell>}
