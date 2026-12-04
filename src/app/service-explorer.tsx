"use client";
import {useRef,useState} from "react";
import {ArrowLeft,ArrowRight,Check,ChevronDown,MapPin} from "lucide-react";
import {House,Hammer,Wrench,Paintbrush,Leaf,Snowflake,Package,Sparkles} from "lucide-react";
const services=[
 {name:"Hausmeisterservice",icon:House,tag:"Regelmäßige Unterstützung",intro:"Ein verlässlicher Blick auf Haus und Außenbereiche – passend zum Objekt und zum vereinbarten Umfang.",includes:["Kontrollgänge und Sichtprüfungen nach Absprache","Kleinere Pflege- und Instandhaltungsarbeiten","Rückmeldung zu Auffälligkeiten, die dir bekannt sein sollten"],note:"Welche Aufgaben, Häufigkeit und Reaktionszeiten dazugehören, klären wir vorab individuell."},
 {name:"Montagearbeiten",icon:Hammer,tag:"Praktisch aufgebaut",intro:"Möbel und ausgewählte Einrichtungsgegenstände montieren lassen, ohne dich allein durch die Anleitung zu kämpfen.",includes:["Möbelmontage nach Herstellerangaben","Aufbau vorbereiteter Einrichtungsgegenstände","Abstimmung zu Wand, Untergrund und Befestigung"],note:"Elektro-, Gas- und Wasseranschlüsse sind nicht Teil einer Montageanfrage; Umfang und Machbarkeit prüfen wir vorher."},
 {name:"Kleinreparaturen",icon:Wrench,tag:"Kleine Dinge angehen",intro:"Wenn etwas klemmt, locker ist oder nicht mehr richtig schließt, beschreibst du das Problem – wir besprechen den nächsten sinnvollen Schritt.",includes:["Kleine Ausbesserungen im und am Gebäude","Prüfen und Nachstellen einfacher Beschläge","Material- und Zeitbedarf vorab gemeinsam klären"],note:"Bei sicherheitsrelevanten oder zulassungspflichtigen Arbeiten empfehlen wir einen passenden Fachbetrieb."},
 {name:"Maler- & Ausbesserungsarbeiten",icon:Paintbrush,tag:"Frischer Eindruck",intro:"Kleine Flächen, Ausbesserungen und einfache Malerarbeiten – sauber umrissen statt mit unklarer Erwartung gestartet.",includes:["Kleinere Wand- und Oberflächenarbeiten","Ausbessern sichtbarer Gebrauchsspuren nach Prüfung","Abstimmung zu Farbton, Material und Vorbereitung"],note:"Flächengröße, Zustand und gewünschtes Finish beeinflussen Aufwand und Preis; das klären wir vorher."},
 {name:"Garten- & Grundstückspflege",icon:Leaf,tag:"Draußen in Ordnung",intro:"Pflegearbeiten für Grünflächen und Außenbereiche, abgestimmt auf Jahreszeit, Grundstück und deine Prioritäten.",includes:["Rasen- und Grünflächenpflege nach Absprache","Laub und kleinere Rückschnitte im vereinbarten Rahmen","Wege und Außenbereiche ordentlich halten"],note:"Umfang, Entsorgung und wiederkehrende Termine werden passend zum Grundstück vereinbart."},
 {name:"Winterdienst",icon:Snowflake,tag:"Saisonal vorbereitet",intro:"Unterstützung bei Schnee und Glätte – mit klar vereinbarten Flächen, Zeitfenstern und Zuständigkeiten.",includes:["Räumen vereinbarter Zugänge und Wege","Streuen geeigneter Flächen nach Vereinbarung","Saisonale Einsatzplanung vor Beginn abstimmen"],note:"Wetterabhängige Einsatzzeiten und örtliche Pflichten müssen vor Beauftragung genau abgestimmt werden."},
 {name:"Entrümpelungen",icon:Package,tag:"Platz schaffen",intro:"Wenn Räume oder Bereiche frei werden sollen, strukturieren wir den Umfang mit dir und besprechen Abtransport und Entsorgung transparent.",includes:["Besichtigung oder genaue Beschreibung des Umfangs","Sortieren und Tragen nach vereinbartem Plan","Entsorgungsweg und mögliche Zusatzkosten vorher klären"],note:"Keine pauschalen Festpreise ohne Kenntnis der Menge, Zugänge und Entsorgungsart."},
 {name:"Grabpflege",icon:Sparkles,tag:"Sorgfältig betreut",intro:"Pflege und Instandhaltung einer Grabstätte mit respektvollem Umgang und einem vorher gemeinsam besprochenen Umfang.",includes:["Saisonale Pflege nach vereinbartem Rhythmus","Pflanzen und kleinere Pflegearbeiten nach Absprache","Klärung besonderer Vorgaben des Friedhofs"],note:"Leistungsumfang und Häufigkeit richten sich nach deinen Wünschen und den örtlichen Vorgaben."}
];
export default function ServiceExplorer(){const [active,setActive]=useState(0),[details,setDetails]=useState(true),[direction,setDirection]=useState(1);const start=useRef<number|null>(null);const item=services[active],Icon=item.icon;
 function go(n:number){setDirection(n>active?1:-1);setActive((n+services.length)%services.length);setDetails(true)}
 function end(x:number){if(start.current===null)return;const d=x-start.current;start.current=null;if(Math.abs(d)>48)go(active+(d<0?1:-1))}
 return (
  <section className="explorer-section">
   <div className="explorer-top">
    <div><div className="eyebrow">Entdecke die Möglichkeiten</div><h2>Welche Aufgabe<br/><em>steht bei dir an?</em></h2></div>
    <p>Wische durch die Karten oder tippe eine Leistung an. Öffne die Details, um zu sehen, was dahintersteckt.</p>
   </div>
   <div className="service-tabs" aria-label="Leistung auswählen">
    {services.map((service,index)=>(
     <button key={service.name} className={index===active?"selected":""} onClick={()=>{setActive(index);setDetails(true)}} aria-pressed={index===active}>
      <span>{String(index+1).padStart(2,"0")}</span>{service.name}
     </button>
    ))}
   </div>
   <div className="swipe-area" onTouchStart={event=>{start.current=event.touches[0].clientX}} onTouchEnd={event=>end(event.changedTouches[0].clientX)}>
    <article className={"swipe-card direction-"+direction} key={item.name}>
     <div className="swipe-card-heading">
      <div className="swipe-icon"><Icon size={28}/></div>
      <span className="swipe-count">{String(active+1).padStart(2,"0")} <i>/ {String(services.length).padStart(2,"0")}</i></span>
     </div>
     <div className="eyebrow">{item.tag}</div>
     <h3>{item.name}</h3>
     <p className="swipe-intro">{item.intro}</p>
     <button className="details-toggle" onClick={()=>setDetails(!details)} aria-expanded={details}>
      {details?"Details schließen":"Was ist dabei?"}<ChevronDown className={details?"turned":""} size={17}/>
     </button>
     {details&&(
      <div className="service-details">
       <h4>Was wir gemeinsam abstimmen</h4>
       <ul>{item.includes.map(point=><li key={point}><Check size={16}/>{point}</li>)}</ul>
       <p className="scope-note">{item.note}</p>
      </div>
     )}
     <div className="swipe-card-footer">
      <span><MapPin size={15}/> Rhein-Main-Gebiet</span>
      <a className="button" href={"https://dienstleistungen-mainwerk.de/buchen?leistung="+encodeURIComponent(item.name)}>Diese Leistung anfragen <ArrowRight size={17}/></a>
     </div>
    </article>
   </div>
   <div className="swipe-controls">
    <button onClick={()=>go(active-1)} aria-label="Vorherige Leistung"><ArrowLeft/></button>
    <div className="swipe-dots">{services.map((service,index)=><button key={service.name} className={index===active?"on":""} aria-label={service.name} onClick={()=>{setActive(index);setDetails(true)}}/>)}</div>
    <span className="swipe-hint">Wischen zum Wechseln</span>
    <button onClick={()=>go(active+1)} aria-label="Nächste Leistung"><ArrowRight/></button>
   </div>
   <div className="service-process">
    <div><span>01</span><h3>Du beschreibst die Aufgabe</h3><p>Erzähl uns, was gemacht werden soll, wo die Arbeit anfällt und was dir wichtig ist.</p></div>
    <div><span>02</span><h3>Wir klären den Rahmen</h3><p>Wir besprechen Rückfragen, Material, Aufwand und ob die Aufgabe zu unserem Angebot passt.</p></div>
    <div><span>03</span><h3>Du erhältst eine klare Rückmeldung</h3><p>Erst nach Abstimmung bestätigst du den Auftrag. Eine Anfrage allein ist noch kein verbindlicher Termin.</p></div>
   </div>
   <div className="service-faq">
    <div className="eyebrow">Gut zu wissen</div><h2>Erst fragen.<br/><em>Dann klar vereinbaren.</em></h2>
    <details><summary>Kann ich mehrere Leistungen zusammen anfragen?</summary><p>Ja. Beschreibe im Anfrageformular alle Aufgaben. Wir melden uns, um Umfang und Reihenfolge gemeinsam zu klären.</p></details>
    <details><summary>Ist der Termin nach dem Absenden schon fest?</summary><p>Nein. Du sendest zunächst eine unverbindliche Anfrage. Main-Werk meldet sich persönlich; erst mit der gemeinsamen Bestätigung steht der Termin.</p></details>
    <details><summary>Was kostet eine Leistung?</summary><p>Der Preis hängt von Aufgabe, Umfang, Ort, Material und Zugänglichkeit ab. Wir klären die relevanten Punkte vor einer verbindlichen Beauftragung.</p></details>
   </div>
  </section>
 );

}
