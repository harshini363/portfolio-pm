import { projects } from './portfolio';

export const hero = {
 name: { first: 'Harshini', last: 'Aggarwal' },
 roles: ['Product Management', 'Strategy', 'Research'],
 headline: ['Curiosity to clarity.', 'Ideas to impact.'],
 description: 'I’m Harshini, an MBA candidate at IIT Kharagpur with an electronics engineering background. I turn research and complex workflows into clear product decisions.',
 notes: [
  'Understand the problem before defining the solution.',
  'Turn research into clear, actionable product decisions.',
  'Connect user needs with business goals and technical possibilities.',
  'Stay curious, test assumptions, and keep learning.',
 ],
};
export const dossiers = [
 {title:projects[0].title, label:'Selected case study', coverLines:['The Good','Health','Clinic'], topics:['Market research','Positioning','Go-to-market'], art:'sunrise', cover:'#d9edf3', spine:'#226db0', chapter:'Project brief · 2026', chapterTitle:'From research to market', text:'Developed a go-to-market strategy for a consumer healthcare portfolio. Used market research to define customer segments, positioning and launch channels.'},
 {title:'Student Life Satisfaction', label:'Research project', coverLines:['Student','Life','Satisfaction'], topics:['Survey research','SPSS','Insights'], art:'path', cover:'#e4e8da', spine:'#7b927d', chapter:'Research brief · 2023', chapterTitle:'Understanding student life', text:'Presented survey methods and SPSS results for 108 LNMIIT students to faculty. Correlation and regression identified work-life balance as the strongest predictor of life satisfaction.'},
] as const;
