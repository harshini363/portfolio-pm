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
   <div className="certifications-heading"><h2>Always learning.<br/><em>Always building.</em></h2><p>Certifications & coursework across product, AI and analytics.</p></div>
   <WarpCarousel cards={cards} index={index} onIndexChange={setIndex} autoplay={false} step={1} warp={0.12} glow="#f9f9ed"
     background="#f9f9ed" ariaLabel="Certifications and coursework" className="certification-warp"
     style={{height:'clamp(360px, calc(100cqh - 290px), 720px)', minHeight:360, aspectRatio:'auto', borderRadius:0}} />
   <div className="certification-controls">
     <button onClick={() => change(-1)} aria-label="Previous certification">←</button>
     <span>{String(index + 1).padStart(2,'0')} / {cards.length}</span>
     <button onClick={() => change(1)} aria-label="Next certification">→</button>
   </div>
 </div>;
}
