import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'motion/react';
import { profile } from '../data/portfolio';
import { dossiers, hero } from '../data/hero';
import { AuthorCoverPath, AuthorCoverSunrise } from './ui/hero-cover-art';
import './harshini-hero.css';
import { HeroInkCursor } from './ui/hero-ink-cursor';

// Editorial composition and hinged cover adapted from the supplied Elias reference.
let heroVisited = false;
const ease = [.16, 1, .3, 1] as const;

function ProjectDossier() {
 const [index, setIndex] = useState(0);
 const [open, setOpen] = useState(false);
 const reduce = useReducedMotion();
 const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
 const cancelSwap = () => {
  if (swapTimer.current !== null) clearTimeout(swapTimer.current);
  swapTimer.current = null;
 };
 useEffect(() => () => {
  if (swapTimer.current !== null) clearTimeout(swapTimer.current);
 }, []);
 const changeBook = (step: number) => {
  cancelSwap();
  setOpen(false);
  setIndex(current => (current + step + dossiers.length) % dossiers.length);
 };
 const toggleBook = () => {
  // Let the cover finish shutting before the original side-by-side slide.
  if (swapTimer.current !== null) return;
  if (!open) { setOpen(true); return; }
  setOpen(false);
  if (reduce) { changeBook(1); return; }
  swapTimer.current = setTimeout(() => {
   swapTimer.current = null;
   setIndex(current => (current + 1) % dossiers.length);
  }, 650);
 };
 const book = dossiers[index];
 const rotateX = useSpring(0, {stiffness:120,damping:22});
 const rotateY = useSpring(-12, {stiffness:120,damping:22});
 const CoverArt = book.art === 'sunrise' ? AuthorCoverSunrise : AuthorCoverPath;
 const move = (event: PointerEvent<HTMLButtonElement>) => {
  if (reduce || open || event.pointerType !== 'mouse') return;
  const rect = event.currentTarget.getBoundingClientRect();
  rotateY.set(-12 + ((event.clientX-rect.left)/rect.width-.5)*12);
  rotateX.set(-((event.clientY-rect.top)/rect.height-.5)*8);
 };
 const reset = () => {rotateX.set(0);rotateY.set(open ? 0 : -12);};
 useEffect(() => {rotateX.set(0);rotateY.set(reduce || open ? 0 : -12);}, [open,reduce,rotateX,rotateY]);
 return <figure className="hh-dossier">
  <div className="hh-object-label"><span>THE PROJECT FILES</span><span>0{index+1} / 02</span></div>
  <button type="button" className={`hh-book-trigger ${open ? 'is-open' : ''}`} aria-expanded={open}
   aria-controls="hero-project-brief" aria-label={`${open?'Close':'Open'} project: ${book.title}`}
   onClick={toggleBook} onPointerMove={move} onPointerLeave={reset}
   onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();cancelSwap();setOpen(false);}}}>
   <AnimatePresence initial={false}>
   <motion.span key={index} className="hh-book-slot"
    initial={{x:'100%'}} animate={{x:'0%'}} exit={{x:'-100%'}}
    transition={{duration:reduce?0:.9,ease:[.65,0,.35,1]}}>
   <motion.span className="hh-book" style={{rotateX,rotateY,'--book-cover':book.cover,'--book-spine':book.spine} as CSSProperties}>
    <span className="hh-book-pages"/>
    <span className="hh-book-page" aria-hidden="true">
     <span className="hh-chapter">{book.chapter}</span>
     <strong>{book.chapterTitle}</strong><span className="hh-brief-copy">{book.text}</span><span className="hh-folio">HARSHINI AGGARWAL <span>0{index+1}</span></span>
    </span>
    <motion.span className="hh-book-cover" style={{z:2}} animate={{rotateY:open?-178:0}} transition={{duration:reduce?0:.65,ease}} aria-hidden="true">
     <span className="hh-cover-front"><CoverArt className="hh-cover-art"/><span className="hh-cover-label">A PRODUCT DOSSIER</span><strong className="hh-cover-title">{book.coverLines.map(line=><span key={line}>{line}</span>)}</strong><span className="hh-cover-byline">HARSHINI<br/>AGGARWAL <span>↗</span></span></span>
     <span className="hh-cover-inside"><small>{book.chapter}</small><strong>{book.chapterTitle}</strong><span>HA</span></span>
    </motion.span>
   </motion.span>
   </motion.span>
   </AnimatePresence>
  </button>
  <div id="hero-project-brief" className="sr-only" aria-live="polite">{open ? `${book.chapter}. ${book.chapterTitle}. ${book.text}` : ''}</div>
  <figcaption><div><span className="hh-caption-title">{book.label}</span><span className="hh-topics">{book.topics.join(' / ')}</span></div><div className="hh-book-controls"><button type="button" aria-label="Previous project" onClick={()=>changeBook(-1)}>←</button><button type="button" aria-label="Next project" onClick={()=>changeBook(1)}>→</button></div></figcaption>
  <div className="hh-book-links"><span>{open?'Click to close':'Click to open'} ↗</span><a href="#case-studies">View case studies ↗</a></div>
 </figure>;
}

function ProductNote() {
 const [index,setIndex] = useState(0);
 const [characters,setCharacters] = useState(0);
 const [sealed,setSealed] = useState(false);
 const reduce = useReducedMotion();
 const message = hero.notes[index];
 useEffect(()=>{
  setCharacters(0);
  if(reduce) return;
  let frame = 0, last = performance.now(), elapsed = 0;
  const tick = (now:number) => {
   const delta = now-last; last=now;
   if(!document.hidden) elapsed+=Math.min(delta,100);
   const count = Math.min(message.length,Math.floor(elapsed/22));
   setCharacters(count);
   if(count<message.length) frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return ()=>cancelAnimationFrame(frame);
 },[message,reduce]);
 return <aside className="hh-note" aria-label="A note on product thinking">
  <div className="hh-note-top"><span>A NOTE ON<br/>PRODUCT THINKING</span><span className="hh-note-stamp" aria-hidden="true">HA<br/><small>PRODUCT NOTES</small></span></div>
  <p className="hh-greeting">Start with a <br/>good question.</p>
  <div className="hh-note-message"><span aria-hidden="true">{reduce?message:message.slice(0,characters)}{!reduce && characters<message.length && <span className="hh-caret">|</span>}</span><span className="sr-only">{message}</span></div>
  <div className="hh-note-bottom"><span>Note 0{index+1} / 04</span><button type="button" aria-label="Next product-thinking note" onClick={()=>{setSealed(false);setIndex((index+1)%hero.notes.length);}}>Next thought ↗</button></div>
  <button type="button" className={`hh-seal ${sealed?'is-sealed':''}`} onClick={()=>setSealed(!sealed)} aria-pressed={sealed}><span className="hh-wax" aria-hidden="true">HA</span><span>{sealed?'A thought to build on':'Keep this thought'}</span></button>
 </aside>;
}

export default function HarshiniHero() {
 const reduce = useReducedMotion();
 const [finePointer,setFinePointer]=useState(false);
 useEffect(()=>{const mq=window.matchMedia('(hover: hover) and (pointer: fine)');const sync=()=>setFinePointer(mq.matches);sync();mq.addEventListener('change',sync);return()=>mq.removeEventListener('change',sync);},[]);
 const cursorActive=finePointer && !reduce;
 const firstVisit = useRef(!heroVisited);
 useEffect(()=>{heroVisited=true;},[]);
 const nameX = useSpring(0,{stiffness:90,damping:25});
 const nameY = useSpring(0,{stiffness:90,damping:25});
 const move = (event:PointerEvent<HTMLElement>) => {
  if(reduce || event.pointerType!=='mouse') return;
  const rect=event.currentTarget.getBoundingClientRect();
  nameX.set(((event.clientX-rect.left)/rect.width-.5)*8);
  nameY.set(((event.clientY-rect.top)/rect.height-.5)*5);
 };
 const portrait = <motion.img className="hh-portrait" src="/images/harshini.webp" alt="Harshini Aggarwal" width={1086} height={1448} fetchPriority="high"
   initial={reduce || !firstVisit.current ? false : {opacity:0,y:24}}
   animate={{opacity:1,y:0}} transition={{duration:.8,delay:.4,ease}}/>;
 return <section id="home" className={`hh-root ${cursorActive ? "hh-custom-cursor" : ""}`} aria-label="Harshini Aggarwal portfolio" onPointerMove={move} onPointerLeave={()=>{nameX.set(0);nameY.set(0);}}>
  {firstVisit.current && !reduce && <motion.div className="hh-ink-reveal" aria-hidden="true" initial={{scaleY:1}} animate={{scaleY:0}} transition={{duration:.65,ease}}/>}
  <div className="hh-topline"><span>PRODUCT THINKING. HUMAN PERSPECTIVE.</span></div>
  {cursorActive && <HeroInkCursor />}
  <div className="hh-name-stage">
  <motion.h1 className="hh-name" style={{x:reduce?0:nameX,y:reduce?0:nameY}} aria-label="Harshini Aggarwal">
   {[hero.name.first,hero.name.last].map((word,row)=><span className={`hh-name-row hh-name-row-${row}`} aria-hidden="true" key={word}>{[...word].map((letter,i)=><span className="hh-letter-mask" key={`${letter}-${i}`}><motion.span initial={reduce || !firstVisit.current?false:{y:row?'-105%':'105%'}} animate={{y:0}} transition={{duration:.7,delay:.12+row*.1+i*.035,ease}}>{letter}</motion.span></span>)}</span>)}
  </motion.h1>
  {cursorActive && <div className="hh-ink-name-layer" aria-hidden="true"><motion.div className="hh-name hh-ink-name" style={{x:nameX,y:nameY}}>{[hero.name.first,hero.name.last].map((word,row)=><span className={`hh-name-row hh-name-row-${row}`} key={word}>{[...word].map((letter,i)=><span className="hh-letter-mask" key={i}><span>{letter}</span></span>)}</span>)}</motion.div></div>}
  {portrait}
  <ProjectDossier />
  </div>

  {portrait}
  <div className="hh-content">
   <motion.div className="hh-intro" initial={reduce?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5,delay:.3}}>
    <p className="hh-roles">{hero.roles.join(' / ')}</p><h2>{hero.headline[0]}<br/><em>{hero.headline[1]}</em></h2><span className="hh-rule"/>
    <p className="hh-description">{hero.description}</p>
    <a className="hh-primary" href="#case-studies">Explore my work <span>↗</span></a>
    <div className="hh-intro-links"><a href={profile.resume} target="_blank" rel="noreferrer">View resume ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={`mailto:${profile.email}`}>Email ↗</a></div>
   </motion.div>
   <ProductNote/>
  </div>
 </section>;
}
