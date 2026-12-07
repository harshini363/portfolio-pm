import { useState } from 'react';
import { WarpCarousel, type WarpCard } from './ui/warp-carousel';
import { certifications } from '../data/portfolio';

const palettes = [
 ['#022852', '#01040f', '#165bd4', '#71dcff'],
 ['#33204f', '#140a1b', '#693bca', '#d48cff'],
 ['#063c42', '#031b29', '#167e91', '#a6e7db'],
 ['#48001c', '#10000c', '#b11348', '#ff9fd9'],
];
const cards: WarpCard[] = certifications.map((item, i) => ({
 title: item.title, value: "", date: item.year, description: item.topics, footer: item.issuer,
 detail: 'none', mesh: palettes[i % palettes.length],
 numeral: ['#ffffff', '#9cdcf4'], glow: '#32a8d5',
}));

export default function Certifications() {
 const [index, setIndex] = useState(0);
 const change = (step: number) => setIndex(current => (current + step + cards.length) % cards.length);
 return <div className="certifications-carousel">
   <div className="section-title"><h2>Always learning.<br/><em>Always building.</em></h2><p>Certifications & coursework<br/>Drag, swipe or use the arrows to explore.</p></div>
   <WarpCarousel cards={cards} index={index} onIndexChange={setIndex} autoplay={false} step={1}
     background="#f9f9ed" ariaLabel="Certifications and coursework" className="certification-warp"
     style={{height:'clamp(420px, 60vw, 680px)', aspectRatio:'auto', borderRadius:16}} />
   <div className="certification-controls">
     <button onClick={() => change(-1)} aria-label="Previous certification">←</button>
     <span>{String(index + 1).padStart(2,'0')} / {cards.length}</span>
     <button onClick={() => change(1)} aria-label="Next certification">→</button>
   </div>
   <p className="certification-source">Resume-listed certifications & coursework. Cards are learning summaries, not certificate scans.</p>
 </div>;
}
