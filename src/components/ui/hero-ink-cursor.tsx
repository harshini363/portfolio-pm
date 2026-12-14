import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// Adapted from InkCursor in the user-supplied Elias reference: dot, link ring, and read disc.
export function HeroInkCursor() {
 const root = useRef<HTMLDivElement>(null);
 const [mode,setMode] = useState<'dot'|'link'|'read'>('dot');
 const x=useMotionValue(-100), y=useMotionValue(-100), visible=useMotionValue(0);
 const trailX=useSpring(x,{stiffness:420,damping:34,mass:.5});
 const trailY=useSpring(y,{stiffness:420,damping:34,mass:.5});
 useEffect(()=>{
  const hero=root.current?.parentElement;
  if(!hero) return;
  const move=(event:PointerEvent)=>{
   if(event.pointerType!=='mouse') return;
   const rect=hero.getBoundingClientRect();
   x.set(event.clientX-rect.left);y.set(event.clientY-rect.top);visible.set(1);
   const target=event.target instanceof Element?event.target:null;
   setMode(target?.closest('.hh-book-trigger')?'read':target?.closest('a,button')?'link':'dot');
   const stage=hero.querySelector<HTMLElement>('.hh-name-stage');
   if(stage){const r=stage.getBoundingClientRect();stage.style.setProperty('--ink-x',`${event.clientX-r.left}px`);stage.style.setProperty('--ink-y',`${event.clientY-r.top}px`);stage.style.setProperty('--ink-radius','145px');}
  };
  const leave=()=>{visible.set(0);hero.querySelector<HTMLElement>('.hh-name-stage')?.style.setProperty('--ink-radius','0px');};
  hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave);
  hero.addEventListener('focusin',leave);
  return()=>{hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);hero.removeEventListener('focusin',leave);};
 },[x,y,visible]);
 return <div className="hh-cursor" ref={root} aria-hidden="true">
  <motion.div className="hh-cursor-position" style={{x:trailX,y:trailY,opacity:visible}}>
   <motion.div className="hh-cursor-ring" animate={{scale:mode==='link'?1:.2,opacity:mode==='link'?1:0}} transition={{duration:.35}}/>
   <motion.div className="hh-cursor-disc" animate={{scale:mode==='read'?1:0,opacity:mode==='read'?1:0}} transition={{duration:.4}}>Click</motion.div>
  </motion.div>
  <motion.div className="hh-cursor-position" style={{x,y,opacity:visible}}><motion.div className="hh-cursor-dot" animate={{scale:mode==='dot'?1:mode==='link'?.5:0}}/></motion.div>
 </div>;
}
