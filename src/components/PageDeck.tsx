import { Children, isValidElement, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const pages = ['home', 'about', 'work', 'case-studies', 'certifications', 'skills', 'contact'];
const names = ['Portfolio', 'Introduction', 'Experience', 'Case studies', 'Certifications', 'Beyond the brief', 'Contact'];
const hashIndex = () => Math.max(0, pages.indexOf(window.location.hash.slice(1)));

export default function PageDeck({ children }: { children: ReactNode }) {
 const [active, setActive] = useState(hashIndex);
 const [direction, setDirection] = useState(1);
 const reduced = useReducedMotion();
 const viewport = useRef<HTMLDivElement>(null);
 const activeRef = useRef(active);
 const lockedUntil = useRef(0);
 const wheelTotal = useRef(0);
 const lastWheel = useRef(0);
 const panels = Children.toArray(children).filter(isValidElement);
 const go = useCallback((next: number, updateHash = true) => {
   if (next < 0 || next >= pages.length || next === activeRef.current) return;
   setDirection(next > activeRef.current ? 1 : -1);
   activeRef.current = next;
   setActive(next);
   lockedUntil.current = performance.now() + 850;
   wheelTotal.current = 0;
   if (updateHash) window.history.pushState(null, '', `#${pages[next]}`);
 }, []);
 useEffect(() => {
   const sync = () => go(hashIndex(), false);
   const click = (event: MouseEvent) => {
     if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
     const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
     if (!link) return;
     const next = pages.indexOf(link.hash.slice(1));
     if (next === -1) return;
     event.preventDefault(); go(next);
   };
   window.addEventListener('popstate', sync); window.addEventListener('hashchange', sync);
   document.addEventListener('click', click);
   return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); document.removeEventListener('click', click); };
 }, [go]);
 useEffect(() => {
   const el = viewport.current;
   if (!el) return;
   const atEdge = (delta: number) => delta > 0 ? el.scrollTop + el.clientHeight >= el.scrollHeight - 3 : el.scrollTop <= 3;
   const wheel = (event: WheelEvent) => {
     if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
     const now = performance.now();
     const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1);
     // Wait for the trackpad gesture to end before accepting another page turn.
     const idle = now - lastWheel.current > 180;
     lastWheel.current = now;
     if (now < lockedUntil.current) { event.preventDefault(); lockedUntil.current = now + 200; return; }
     if (!atEdge(delta)) { wheelTotal.current = 0; return; }
     event.preventDefault();
     if (idle || Math.sign(wheelTotal.current) !== Math.sign(delta)) wheelTotal.current = 0;
     wheelTotal.current += delta;
     if (Math.abs(wheelTotal.current) >= 65) go(activeRef.current + Math.sign(delta));
   };
   let touchY = 0, touchX = 0, edgeDown = false, edgeUp = false;
   const start = (event: TouchEvent) => {
     touchY = event.touches[0].clientY; touchX = event.touches[0].clientX;
     edgeDown = atEdge(1); edgeUp = atEdge(-1);
   };
   const end = (event: TouchEvent) => {
     const dy = touchY - event.changedTouches[0].clientY;
     const dx = touchX - event.changedTouches[0].clientX;
     if (performance.now() < lockedUntil.current || Math.abs(dy) < 75 || Math.abs(dx) > Math.abs(dy)) return;
     if ((dy > 0 && edgeDown && atEdge(1)) || (dy < 0 && edgeUp && atEdge(-1))) go(activeRef.current + Math.sign(dy));
   };
   const key = (event: KeyboardEvent) => {
     if (event.target !== el || !['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', ' '].includes(event.key)) return;
     const delta = event.key === 'PageUp' || event.key === 'ArrowUp' || (event.key === ' ' && event.shiftKey) ? -1 : 1;
     if (atEdge(delta)) { event.preventDefault(); go(activeRef.current + delta); }
   };
   el.addEventListener('wheel', wheel, {passive:false}); el.addEventListener('touchstart', start, {passive:true}); el.addEventListener('touchend', end, {passive:true}); el.addEventListener('keydown', key);
   return () => { el.removeEventListener('wheel', wheel); el.removeEventListener('touchstart', start); el.removeEventListener('touchend', end); el.removeEventListener('keydown', key); };
 }, [go]);
 return <><main className="page-deck"><div ref={viewport} className="page-viewport" tabIndex={-1} aria-label={`${names[active]} page`}>
   <AnimatePresence mode="wait" custom={direction} onExitComplete={() => { viewport.current?.scrollTo(0,0); }}>
     <motion.div key={active} custom={direction} className="page-panel"
       variants={{enter:(dir:number)=>({opacity:0,y:reduced?0:dir*55,scale:reduced?1:.985}),center:{opacity:1,y:0,scale:1},exit:(dir:number)=>({opacity:0,y:reduced?0:dir*-45,scale:reduced?1:.975})}}
       initial="enter" animate="center" exit="exit" transition={{duration:reduced?0:.28,ease:[.22,1,.36,1]}}
       onAnimationComplete={(definition) => { if (definition === 'center') viewport.current?.focus({preventScroll:true}); }}>
       {panels[active]}
     </motion.div>
   </AnimatePresence>
 </div></main></>;
}
