import React from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight,BookOpen,Brain,Calculator,Atom,FlaskConical,Dna,Languages,Code2,CalendarDays,MessageCircle,GraduationCap,Sparkles,Menu,X,CheckCircle2,Clock3,Target} from 'lucide-react';
import './styles.css';

const subjects=[
{name:'Mathematics',desc:'Build confidence with numbers, formulas and step-by-step solutions.',icon:Calculator,color:'violet',prompt:'Mathematics'},
{name:'Physics',desc:'Understand forces, energy, motion and the world around you.',icon:Atom,color:'blue',prompt:'Physics'},
{name:'Chemistry',desc:'Explore atoms, reactions, elements and everyday chemistry.',icon:FlaskConical,color:'orange',prompt:'Chemistry'},
{name:'Biology',desc:'Discover living things, cells, ecosystems and the human body.',icon:Dna,color:'green',prompt:'Biology'},
{name:'English',desc:'Improve grammar, vocabulary, reading and writing skills.',icon:Languages,color:'pink',prompt:'English'},
{name:'Computer Science',desc:'Learn programming, algorithms and digital concepts.',icon:Code2,color:'cyan',prompt:'Computer Science'}
];
const tools=[
{title:'AI Quiz Generator',desc:'Practise with multiple-choice questions and get feedback on your answers.',icon:Brain,tag:'Practice',prompt:'Create a 5-question quiz. Ask me the subject and difficulty, then ask one question at a time and score my answers.'},
{title:'Homework Helper',desc:'Work through homework problems with clear, step-by-step explanations.',icon:BookOpen,tag:'Understand',prompt:'I need help with my homework. Ask me to share the question and guide me step by step.'},
{title:'Study Planner',desc:'Create a weekly study timetable with breaks and revision time.',icon:CalendarDays,tag:'Organise',prompt:'Help me create a weekly study timetable. Ask about my subjects, available time and deadlines.'}
];
let botpressReady = false;
let botpressReadyListenerRegistered = false;
let pendingBotpressMessage = null;

function openBotpress(message){
 const botpress = window.botpress;

 if(botpress && typeof botpress.open === 'function'){
  if(message) pendingBotpressMessage = message;

  // Wait for the first opening to finish before sending the selected subject.
  if(!botpressReadyListenerRegistered && typeof botpress.on === 'function'){
   botpressReadyListenerRegistered = true;
   botpress.on('webchat:ready', async () => {
    botpressReady = true;
    const messageToSend = pendingBotpressMessage;
    pendingBotpressMessage = null;
    if(messageToSend && typeof botpress.sendMessage === 'function'){
     await botpress.sendMessage(messageToSend);
    }
   });
  }

  botpress.open();

  // If the chat has already been opened once, it is ready to receive messages.
  if(botpressReady && pendingBotpressMessage && typeof botpress.sendMessage === 'function'){
   const messageToSend = pendingBotpressMessage;
   pendingBotpressMessage = null;
   botpress.sendMessage(messageToSend);
  }
  return;
 }

 alert('Botpress is not connected yet. Check that your Botpress embed code is in index.html, save and reload.');
}
function Header(){const[open,setOpen]=React.useState(false);return <header className="header"><a className="brand" href="#home"><span className="brand-icon"><GraduationCap/></span>Edu<span>AI</span></a><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><nav className={open?'nav nav-open':'nav'}><a href="#subjects" onClick={()=>setOpen(false)}>Subjects</a><a href="#tools" onClick={()=>setOpen(false)}>Learning tools</a><a href="#about" onClick={()=>setOpen(false)}>About</a><button className="nav-cta" onClick={()=>openBotpress()}>Ask EduAI <ArrowRight size={16}/></button></nav></header>}
function App(){return <div className="app-shell"><Header/><main>
<section className="hero" id="home"><div className="glow glow-one"></div><div className="glow glow-two"></div><div className="hero-content"><div className="eyebrow"><Sparkles size={15}/> YOUR PERSONAL AI LEARNING COMPANION</div><h1>Learn smarter.<br/><span>Grow further.</span></h1><p className="hero-copy">A supportive learning space for curious minds. Understand difficult topics, practise what you know and build better study habits with EduAI.</p><div className="hero-actions"><button className="button primary" onClick={()=>openBotpress('Hello EduAI! Please introduce yourself and show me the learning options.')}>Start learning <ArrowRight size={18}/></button><a className="button ghost" href="#subjects">Explore subjects</a></div><div className="hero-proof"><span><CheckCircle2/> Learn at your pace</span><span><CheckCircle2/> Friendly explanations</span></div></div>
<div className="hero-art"><div className="orbit"></div><div className="study-card"><div className="card-top"><span className="mini-mark"><GraduationCap/></span><i></i><small>EduAI is ready to help</small></div><div className="book-art"><BookOpen size={65}/><b>✦</b></div><strong>Today's learning goal</strong><p>One question at a time.</p><div className="progress"><span/></div><small>Keep making progress</small></div><div className="float-chip quiz-chip"><Brain/> Quiz practice</div><div className="float-chip plan-chip"><CalendarDays/> Study plan</div></div></section>
<section className="trust"><div><BookOpen/><span><b>Understand</b><small>Clear explanations</small></span></div><div><Brain/><span><b>Practise</b><small>Build your confidence</small></span></div><div><Clock3/><span><b>Stay organised</b><small>Plan your study time</small></span></div></section>
<section className="section subjects" id="subjects"><div className="section-head"><div><label>EXPLORE AND DISCOVER</label><h2>Choose what you want to <em>learn.</em></h2></div><p>Start with a subject that interests you. EduAI can explain concepts, give examples and help you practise.</p></div><div className="subject-grid">{subjects.map(({name,desc,icon:Icon,color,prompt})=><button className="subject-card" key={name} onClick={()=>openBotpress(prompt)}><span className={'subject-icon '+color}><Icon/></span><b>{name}</b><p>{desc}</p><strong>Explore subject <ArrowRight size={15}/></strong></button>)}</div></section>
<section className="section tools" id="tools"><div className="center-head"><label>TOOLS FOR BETTER LEARNING</label><h2>Make every study session <em>count.</em></h2><p>Use EduAI to practise, get unstuck and plan your next steps.</p></div><div className="tool-grid">{tools.map(({title,desc,icon:Icon,tag,prompt},i)=><article className="tool-card" key={title}><div className="tool-top"><span className={'tool-icon t'+i}><Icon/></span><small>{tag}</small></div><h3>{title}</h3><p>{desc}</p><button onClick={()=>openBotpress(prompt)}>Try with EduAI <ArrowRight size={16}/></button></article>)}</div></section>
<section className="cta" id="about"><div><label>YOUR NEXT STEP STARTS HERE</label><h2>Curiosity is the beginning<br/>of <em>every great idea.</em></h2><p>Ask a question, explore a subject or make a plan. Your learning journey starts with one conversation.</p></div><button className="button light" onClick={()=>openBotpress('Hello EduAI! I am ready to learn. What can you help me with?')}>Chat with EduAI <MessageCircle/></button></section>
</main><footer><a className="brand" href="#home"><span className="brand-icon"><GraduationCap/></span>Edu<span>AI</span></a><p>Learn with curiosity. Grow with confidence.</p><small>© {new Date().getFullYear()} EduAI. Educational support powered by Botpress.</small></footer></div>}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
