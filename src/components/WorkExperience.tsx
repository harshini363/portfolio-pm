import { motion, useReducedMotion } from 'motion/react';
import { experience } from '../data/portfolio';

// Original implementation of a viewport-reveal grid; no Skiper Pro source is used.
export default function WorkExperience() {
 const reduced = useReducedMotion();
 return <div className="experience-composition">
   <div className="experience-heading">
     <h2>From insight<br/><em>to execution.</em></h2>
     <p>Learning by doing. Building with intention.</p>
   </div>
   <div className="experience-grid">
     {experience.map((job, index) => <motion.article key={job.company} className="experience-card"
       initial={reduced ? false : {opacity:0, y:55, rotateX:8, clipPath:'inset(12% 0 0 0 round 20px)'}}
       whileInView={{opacity:1, y:0, rotateX:0, clipPath:'inset(0% 0 0 0 round 20px)'}}
       viewport={{once:true, amount:.15}}
       transition={{duration:reduced ? 0 : .7, delay:reduced ? 0 : index * .12, ease:[.22,1,.36,1]}}>
       <div className="experience-card-meta"><span>0{index+1}</span><span>{job.date}</span></div>
       <h3>{job.company}</h3>
       <p className="experience-role">{job.role}</p>
       <h4>{job.description}</h4>
       <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
       <div className="experience-results" aria-label={`${job.company} results`}>
         {index === 0 ? <><div><strong>12+</strong><span>PRDs written</span></div><div><strong>10+</strong><span>Product modules</span></div><div><strong>6</strong><span>Research functions</span></div></> : <><div><strong>26</strong><span>Active clients</span></div><div><strong>35%</strong><span>Less screening time</span></div><div><strong>20%</strong><span>Higher conversion</span></div></>}
       </div>
     </motion.article>)}
   </div>
 </div>;
}
