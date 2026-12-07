import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';

// Adapted from Skiper UI's Skiper39 by @gurvinder-singh02 (https://skiper-ui.com/v1/skiper39).
// Original crowd: https://codepen.io/zadvorsky/pen/xxwbBQV
// Illustrations: https://www.openpeeps.com/. Free Skiper UI usage requires attribution.
interface CrowdCanvasProps { src: string; rows?: number; cols?: number; paused?: boolean }
interface Peep { x: number; y: number; anchorY: number; direction: number; sprite: number; width: number; height: number }

export function CrowdCanvas({ src, rows = 15, cols = 7, paused = false }: CrowdCanvasProps) {
 const canvasRef = useRef<HTMLCanvasElement>(null);
 const [failed, setFailed] = useState(false);
 useEffect(() => {
   const canvas = canvasRef.current;
   const ctx = canvas?.getContext('2d');
   if (!canvas || !ctx) return;
   let disposed = false, loaded = false, visible = false;
   let width = 0, height = 0, dpr = 1;
   const image = new Image();
   const crowd: Peep[] = [];
   let walks: gsap.core.Timeline[] = [];
   const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
   const random = (min: number, max: number) => min + Math.random() * (max - min);
   const draw = () => {
     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
     ctx.clearRect(0, 0, width, height);
     if (!loaded) return;
     const sw = image.naturalWidth / rows, sh = image.naturalHeight / cols;
     for (const peep of crowd) {
       ctx.save(); ctx.translate(peep.x, peep.y); ctx.scale(peep.direction, 1);
       ctx.drawImage(image, peep.sprite % rows * sw, Math.floor(peep.sprite / rows) * sh, sw, sh, 0, 0, peep.width, peep.height);
       ctx.restore();
     }
   };
   const sync = () => {
     const playing = visible && !document.hidden && !paused && !preference.matches;
     walks.forEach(walk => playing ? walk.play() : walk.pause());
     gsap.ticker.remove(draw);
     if (playing && loaded) gsap.ticker.add(draw);
     draw();
   };
   const resize = () => {
     if (disposed || !loaded) return;
     width = canvas.clientWidth; height = canvas.clientHeight;
     dpr = Math.min(window.devicePixelRatio || 1, 2);
     canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
     walks.forEach(walk => walk.kill()); walks = []; crowd.length = 0;
     const count = Math.min(42, Math.max(12, Math.round(width / 25)));
     const ratio = (image.naturalWidth / rows) / (image.naturalHeight / cols);
     for (let i = 0; i < count; i++) {
       const peepHeight = random(175, 265);
       const direction = Math.random() > .5 ? 1 : -1;
       const y = height - peepHeight + random(-25, 45);
       const peep: Peep = { x: 0, y, anchorY: y, direction, sprite: Math.floor(Math.random() * rows * cols), width: peepHeight * ratio, height: peepHeight };
       const start = direction === 1 ? -peep.width : width + peep.width;
       const end = direction === 1 ? width + peep.width : -peep.width;
       const duration = random(18, 30);
       const walk = gsap.timeline({repeat:-1, paused:true});
       walk.fromTo(peep, {x:start}, {x:end, duration, ease:'none'}, 0);
       walk.to(peep, {y:y-7, duration:.25, repeat:Math.floor(duration/.5)-1, yoyo:true, ease:'power1.inOut'}, 0);
       walk.progress(Math.random()); walks.push(walk); crowd.push(peep);
     }
     crowd.sort((a,b) => a.anchorY-b.anchorY);
     sync();
   };
   const observer = new ResizeObserver(resize); observer.observe(canvas);
   const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }); intersection.observe(canvas);
   document.addEventListener('visibilitychange', sync);
   preference.addEventListener('change', sync);
   setFailed(false);
   image.onload = () => { if (disposed) return; loaded = true; resize(); };
   image.onerror = () => { if (!disposed) setFailed(true); };
   image.src = src;
   return () => {
     disposed = true; image.onload = null; image.onerror = null;
     observer.disconnect(); intersection.disconnect(); gsap.ticker.remove(draw);
     walks.forEach(walk => walk.kill());
     document.removeEventListener('visibilitychange', sync); preference.removeEventListener('change', sync);
   };
 }, [src, rows, cols, paused]);
 return <canvas ref={canvasRef} className="intro-crowd-canvas" aria-hidden="true" style={{visibility:failed ? 'hidden' : 'visible'}} />;
}

export function IntroductionCrowd() {
 return <div className="intro-crowd" aria-hidden="true">
   <CrowdCanvas src="/images/peeps/all-peeps.png" />
 </div>;
}
