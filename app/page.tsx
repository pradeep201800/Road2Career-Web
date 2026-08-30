"use client";

import { useMemo, useState } from "react";
import { Apple, ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, Check, CheckCircle2, Code2, ExternalLink, LockKeyhole, Mail, MessageCircle, Search, Sparkles, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const careers = [
  { title:"Frontend", category:"Web & App", duration:"5–7 months", skills:["HTML & CSS","JavaScript","React","Projects"] },
  { title:"Backend", category:"Web & App", duration:"6–8 months", skills:["APIs","Databases","Node.js","Security"] },
  { title:"Full Stack", category:"Web & App", duration:"8–12 months", skills:["Frontend","Backend","Database","Deployment"] },
  { title:"Android", category:"Web & App", duration:"6–9 months", skills:["Kotlin","Android Studio","APIs","Play Store"] },
  { title:"iOS", category:"Web & App", duration:"6–9 months", skills:["Swift","SwiftUI","APIs","App Store"] },
  { title:"Game Developer", category:"Web & App", duration:"8–12 months", skills:["Game Logic","Unity","C#","3D Basics"] },
  { title:"Server Side Game Developer", category:"Web & App", duration:"8–12 months", skills:["Networking","Servers","Databases","Scaling"] },
  { title:"Data Analyst", category:"AI & Data", duration:"4–6 months", skills:["Excel","SQL","Power BI","Python"] },
  { title:"AI Engineer", category:"AI & Data", duration:"8–12 months", skills:["Python","LLMs","RAG","AI Apps"] },
  { title:"AI & Data Scientist", category:"AI & Data", duration:"9–14 months", skills:["Statistics","Python","ML","Deep Learning"] },
  { title:"Data Engineer", category:"AI & Data", duration:"7–10 months", skills:["SQL","Pipelines","Cloud","Data Warehouses"] },
  { title:"Machine Learning", category:"AI & Data", duration:"8–12 months", skills:["Maths","Python","Models","MLOps"] },
  { title:"MLOps", category:"AI & Data", duration:"7–10 months", skills:["ML Systems","Docker","CI/CD","Monitoring"] },
  { title:"BI Analyst", category:"AI & Data", duration:"4–6 months", skills:["SQL","Dashboards","Business","Storytelling"] },
  { title:"DevOps", category:"Cloud & Security", duration:"6–9 months", skills:["Linux","Docker","CI/CD","Cloud"] },
  { title:"DevSecOps", category:"Cloud & Security", duration:"8–11 months", skills:["DevOps","Security","Automation","Compliance"] },
  { title:"Cyber Security", category:"Cloud & Security", duration:"8–12 months", skills:["Networks","Linux","Security Tools","Labs"] },
  { title:"Network Engineer", category:"Cloud & Security", duration:"6–9 months", skills:["TCP/IP","Routing","Firewalls","Cloud Networks"] },
  { title:"PostgreSQL DBA", category:"Cloud & Security", duration:"5–7 months", skills:["SQL","PostgreSQL","Backup","Performance"] },
  { title:"Blockchain", category:"Cloud & Security", duration:"8–12 months", skills:["Web3","Solidity","Smart Contracts","Security"] },
  { title:"Product Designer", category:"Product & Design", duration:"4–6 months", skills:["Research","UI Design","Figma","Prototyping"] },
  { title:"UX Designer", category:"Product & Design", duration:"3–5 months", skills:["User Research","Wireframes","Testing","Portfolio"] },
  { title:"QA Engineer", category:"Product & Design", duration:"4–6 months", skills:["Testing","Automation","APIs","Bug Reports"] },
  { title:"Technical Writer", category:"Product & Design", duration:"3–5 months", skills:["Writing","Docs","Git","API Documentation"] },
  { title:"Product Manager", category:"Leadership", duration:"5–8 months", skills:["Strategy","Research","Metrics","Roadmaps"] },
  { title:"Software Architect", category:"Leadership", duration:"10–15 months", skills:["System Design","Patterns","Cloud","Decisions"] },
  { title:"Engineering Manager", category:"Leadership", duration:"8–12 months", skills:["Leadership","Delivery","Hiring","Architecture"] },
  { title:"Developer Relations", category:"Leadership", duration:"4–7 months", skills:["Community","Content","Speaking","Developer Tools"] },
  { title:"Forward Deployed Engineer", category:"Leadership", duration:"7–10 months", skills:["Engineering","Clients","AI Systems","Delivery"] },
];

const categories = ["All roles","Web & App","AI & Data","Cloud & Security","Product & Design","Leadership"];

const skillGroups = [
  { name:"AI & Modern Development", skills:["Claude Code","Vibe Coding","OpenClaw","AI Product Builders","Prompt Engineering","AI Red Teaming","AI Agents"] },
  { name:"Data & Computer Science", skills:["Python for Data Analysis","Power BI","LeetCode","Python","Computer Science","SQL","Data Structures & Algorithms"] },
  { name:"Frontend Development", skills:["React","Vue","Angular","JavaScript","TypeScript","HTML","CSS","Next.js","Design System","Frontend Best Practices","Frontend Performance"] },
  { name:"Backend & APIs", skills:["Node.js","System Design","API Design","GraphQL","MongoDB","Redis","PHP","Laravel","Django","Elasticsearch","Backend Best Practices","Backend Performance","API Security"] },
  { name:"Languages & Frameworks", skills:["Java","ASP.NET Core","Spring Boot","C Programming","C++","Rust","Go Roadmap","Kotlin","Swift & SwiftUI","Shell / Bash","Ruby","Ruby on Rails","Scala"] },
  { name:"Mobile & Product", skills:["Flutter","React Native","Product Design and Architecture","WordPress","Project Ideas"] },
  { name:"Cloud & DevOps", skills:["Linux","Kubernetes","Docker","AWS","Terraform","Cloudflare","DevOps","Git and GitHub"] },
  { name:"Engineering Quality", skills:["Code Review","Software Design and Architecture","Frontend Performance","Backend Performance","API Security"] },
];

const frontendSteps = [
  { title:"Internet", description:"Understand what happens between entering a URL and seeing a webpage.", topics:["How the internet works","HTTP and HTTPS","Domain names","Hosting","DNS","Browsers and rendering"], resources:[{label:"MDN: How the web works",type:"Article",url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"},{label:"MDN Web Standards",type:"Notes",url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards"}] },
  { title:"HTML", description:"Build meaningful, accessible structure for every webpage.", topics:["Elements and attributes","Semantic HTML","Forms and validation","Tables and media","Accessibility basics","SEO-friendly markup"], resources:[{label:"web.dev Learn HTML",type:"Course",url:"https://web.dev/learn/html"},{label:"MDN HTML Guide",type:"Notes",url:"https://developer.mozilla.org/en-US/docs/Web/HTML"},{label:"Microsoft HTML & CSS path",type:"Video + lab",url:"https://learn.microsoft.com/en-us/training/paths/build-web-pages-html-css-for-beginners/"}] },
  { title:"CSS", description:"Style responsive layouts that work across screen sizes.", topics:["Selectors and cascade","Box model","Flexbox","CSS Grid","Responsive design","Transitions and animation"], resources:[{label:"web.dev Learn CSS",type:"Course",url:"https://web.dev/learn/css"},{label:"MDN CSS Guide",type:"Notes",url:"https://developer.mozilla.org/en-US/docs/Web/CSS"}] },
  { title:"JavaScript", description:"Add logic, interactivity and data to your websites.", topics:["Variables and data types","Functions and scope","Arrays and objects","DOM manipulation","Async JavaScript","Fetch APIs and modules"], resources:[{label:"web.dev Learn JavaScript",type:"Course",url:"https://web.dev/learn/javascript"},{label:"MDN JavaScript Guide",type:"Notes",url:"https://developer.mozilla.org/en-US/docs/Web/JavaScript"},{label:"Microsoft Web Development",type:"Interactive module",url:"https://learn.microsoft.com/en-us/training/modules/get-started-with-web-development/"}] },
  { title:"Browser DevTools", description:"Inspect, debug and measure websites directly inside the browser.", topics:["Elements inspector","Console","Network panel","JavaScript debugger","Performance profiler","Lighthouse"], resources:[{label:"Chrome DevTools",type:"Official docs",url:"https://developer.chrome.com/docs/devtools/"},{label:"Firefox Developer Tools",type:"Official docs",url:"https://firefox-source-docs.mozilla.org/devtools-user/"}] },
  { title:"Git & GitHub", description:"Track code changes and collaborate like a professional developer.", topics:["Git basics","Commits","Branches and merging","GitHub repositories","Pull requests","GitHub Pages deployment"], resources:[{label:"GitHub Skills",type:"Interactive course",url:"https://skills.github.com/"},{label:"Git documentation",type:"Notes",url:"https://git-scm.com/doc"}] },
  { title:"Package Managers", description:"Install, update and manage project dependencies.", topics:["npm basics","package.json","Semantic versions","npm scripts","pnpm or yarn","Vite project setup"], resources:[{label:"npm Documentation",type:"Official docs",url:"https://docs.npmjs.com/"},{label:"Vite Getting Started",type:"Guide",url:"https://vite.dev/guide/"}] },
  { title:"Build Tools", description:"Bundle, transform and optimize modern frontend projects.", topics:["Vite","Module bundlers","ESBuild and SWC","Linters","Formatters","Environment variables"], resources:[{label:"Vite Guide",type:"Official docs",url:"https://vite.dev/guide/"},{label:"ESLint Getting Started",type:"Official docs",url:"https://eslint.org/docs/latest/use/getting-started"}] },
  { title:"React", description:"Build modern interfaces from reusable components.", topics:["Components and JSX","Props and state","Events and forms","Hooks","Routing","API integration"], resources:[{label:"React Quick Start",type:"Official course",url:"https://react.dev/learn"},{label:"React Tic-Tac-Toe",type:"Project tutorial",url:"https://react.dev/learn/tutorial-tic-tac-toe"},{label:"Thinking in React",type:"Article",url:"https://react.dev/learn/thinking-in-react"}] },
  { title:"CSS Ecosystem", description:"Choose maintainable styling tools after mastering core CSS.", topics:["Tailwind CSS","CSS Modules","Sass","CSS-in-JS","Design systems","Component libraries"], resources:[{label:"Tailwind CSS Docs",type:"Official docs",url:"https://tailwindcss.com/docs"},{label:"Sass Guide",type:"Official guide",url:"https://sass-lang.com/guide/"}] },
  { title:"Testing", description:"Verify components, user flows and browser behaviour.", topics:["Testing fundamentals","Unit testing","Component testing","Integration testing","End-to-end testing","Test accessibility"], resources:[{label:"Vitest Guide",type:"Official docs",url:"https://vitest.dev/guide/"},{label:"Testing Library",type:"Official docs",url:"https://testing-library.com/docs/"}] },
  { title:"TypeScript", description:"Add safe types and better tooling to JavaScript projects.", topics:["Basic types","Interfaces","Unions","Generics","Type narrowing","React with TypeScript"], resources:[{label:"TypeScript Handbook",type:"Official docs",url:"https://www.typescriptlang.org/docs/handbook/intro.html"},{label:"React with TypeScript",type:"Guide",url:"https://react.dev/learn/typescript"}] },
  { title:"Rendering Patterns", description:"Understand client, server and pre-rendered frontend applications.", topics:["Client-side rendering","Server-side rendering","Static site generation","Hydration","Routing","Next.js fundamentals"], resources:[{label:"Next.js Learn",type:"Official course",url:"https://nextjs.org/learn"},{label:"web.dev Rendering",type:"Article",url:"https://web.dev/articles/rendering-on-the-web"}] },
  { title:"Web Security", description:"Protect users and frontend applications from common attacks.", topics:["HTTPS","CORS","Content Security Policy","XSS prevention","Secure authentication","Dependency security"], resources:[{label:"MDN Web Security",type:"Official guide",url:"https://developer.mozilla.org/en-US/docs/Web/Security"},{label:"OWASP Top 10",type:"Security guide",url:"https://owasp.org/www-project-top-ten/"}] },
  { title:"Quality & Performance", description:"Make your applications accessible, fast and reliable.", topics:["Accessibility checks","Browser DevTools","Core Web Vitals","Testing basics","Security basics","Performance audit"], resources:[{label:"web.dev Learn Performance",type:"Course",url:"https://web.dev/learn/performance"},{label:"web.dev Accessibility",type:"Course",url:"https://web.dev/learn/accessibility"}] },
  { title:"Progressive Web Apps", description:"Make web applications installable, resilient and app-like.", topics:["Web app manifest","Service workers","Offline support","Caching strategies","Push notifications","Install experience"], resources:[{label:"web.dev Learn PWA",type:"Official course",url:"https://web.dev/learn/pwa"},{label:"MDN PWA Guide",type:"Official guide",url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps"}] },
  { title:"Portfolio Projects", description:"Turn knowledge into proof employers and clients can evaluate.", topics:["Responsive landing page","JavaScript utility app","API-powered dashboard","React application","Personal portfolio","Deploy and document"], resources:[{label:"Frontend Mentor Challenges",type:"Projects",url:"https://www.frontendmentor.io/challenges"},{label:"GitHub Pages",type:"Deployment guide",url:"https://docs.github.com/en/pages"}] },
];

function stepsFor(career:(typeof careers)[number]) {
  if(career.title === "Frontend") return frontendSteps;
  return career.skills.map((skill,index)=>({title:skill,description:`Step ${index+1} of the ${career.title} learning path. Learn the fundamentals, practise them and create proof of work.`,topics:[`${skill} fundamentals`,`Essential tools`,`Guided practice`,`Common mistakes`,`Mini project`,`Interview questions`],resources:[{label:`${skill} documentation library`,type:"Open reference",url:"https://devdocs.io/"},{label:"Microsoft Learn",type:"Free learning",url:"https://learn.microsoft.com/en-us/training/"},{label:"MDN Learn",type:"Web learning",url:"https://developer.mozilla.org/en-US/docs/Learn_web_development"}]}));
}

function RoadmapFlow({career}:{career:(typeof careers)[number]}) {
  const steps=stepsFor(career);
  const [active,setActive]=useState(0);
  const [done,setDone]=useState<number[]>([]);
  const [question,setQuestion]=useState("");
  const [answer,setAnswer]=useState(`Hi! I can guide you through the ${career.title} roadmap. Ask what to learn first, which resource to use, or what project to build.`);
  const current=steps[active];
  function askTutor(){const q=question.trim().toLowerCase();if(!q)return;if(q.includes("first")||q.includes("start")||q.includes("पहले"))setAnswer(`Start with “${steps[0].title}”. Complete its topics in order, open one resource, then build the suggested mini project before moving ahead.`);else if(q.includes("resource")||q.includes("video")||q.includes("material")||q.includes("notes"))setAnswer(`For “${current.title}”, begin with ${current.resources[0]?.label}. Use the other resources for revision and practice.`);else if(q.includes("project"))setAnswer(`After ${current.title}, create a small project using its main concepts. Publish it on GitHub with a clear README and screenshots.`);else setAnswer(`Focus on “${current.title}” now: ${current.topics.slice(0,3).join(", ")}. Mark it done only after you can explain the concepts and use them in a mini project.`);setQuestion("")}
  return <div className="flow-app">
    <aside className="flow-sidebar"><div className="flow-badge">ROLE ROADMAP</div><h2>{career.title}</h2><p>{career.duration} guided path</p><div className="flow-progress"><span style={{width:`${done.length/steps.length*100}%`}}/></div><small>{done.length} of {steps.length} steps completed</small><div className="roadmap-tip"><b>How to use this roadmap</b><p>Select a step, study its branches, open the resources and mark it complete.</p></div><a href="#careers"><ArrowLeft/> Browse other roadmaps</a></aside>
    <section className="flow-canvas"><div className="ai-tutor ai-tutor-top"><div className="tutor-answer"><WandSparkles/><p>{answer}</p></div><div className="tutor-input"><span><MessageCircle/> AI Tutor</span><Input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")askTutor()}} placeholder={`Ask about ${current.title}...`}/><button onClick={askTutor}><ArrowRight/></button></div></div><div className="flow-canvas-head"><div><span>ADAPTED FROM ROADMAP.SH PUBLIC ROADMAP</span><h3>{career.title} Roadmap</h3></div><div className="flow-legend"><span><i className="learning-dot"/>Learning</span><span><i className="done-dot"/>Done</span></div></div><div className="flow-track">{steps.map((step,index)=><div className={`flow-row ${index%2===0?"branches-right":"branches-left"}`} key={step.title}><div className="flow-side flow-side-left">{index%2!==0&&step.topics.slice(0,4).map(topic=><button key={topic} onClick={()=>setActive(index)}>{topic}<CheckCircle2/></button>)}</div><button className={`flow-node ${active===index?"active":""} ${done.includes(index)?"done":""}`} onClick={()=>setActive(index)}><span>{done.includes(index)?<Check/>:index+1}</span><b>{step.title}</b><small>{index===0?"Start here":index===steps.length-1?"Final stage":`After ${steps[index-1].title}`}</small></button><div className="flow-side flow-side-right">{index%2===0&&step.topics.slice(0,4).map(topic=><button key={topic} onClick={()=>setActive(index)}>{topic}<CheckCircle2/></button>)}</div></div>)}</div><p className="roadmap-credit">Learning order adapted from the public <a href="https://roadmap.sh/frontend" target="_blank" rel="noreferrer">roadmap.sh Frontend Roadmap</a> and expanded with official resources.</p></section>
    <aside className="topic-panel"><div className="topic-head"><span>STEP {active+1}</span><h3>{current.title}</h3><p>{current.description}</p></div><div className="topic-branches">{current.topics.map((topic,index)=><div className="branch-item" key={topic}><span>{index+1}</span><b>{topic}</b><CheckCircle2/></div>)}</div><div className="resource-section"><h4><BookOpen/> Learning materials</h4>{current.resources.map(resource=><a href={resource.url} target="_blank" rel="noreferrer" key={resource.label}><span><b>{resource.label}</b><small>{resource.type}</small></span><ExternalLink/></a>)}</div><Button className="complete-step" onClick={()=>setDone(old=>old.includes(active)?old.filter(i=>i!==active):[...old,active])}>{done.includes(active)?<><Check/> Completed</>:<>Mark step complete <CheckCircle2/></>}</Button></aside>
  </div>;
}

function LoginDialog() {
  return <Dialog><DialogTrigger asChild><Button variant="outline" className="login-trigger">Login</Button></DialogTrigger><DialogContent className="login-dialog">
    <DialogHeader><DialogTitle className="login-title">Login or Signup</DialogTitle><DialogDescription className="login-description">Sign in to save roadmaps and track your progress.</DialogDescription></DialogHeader>
    <div className="social-login-list">
      <button><span className="provider-badge github-badge">GH</span><span>Continue with GitHub</span></button>
      <button><span className="google-g">G</span><span>Continue with Google</span></button>
      <button><span className="provider-badge linkedin-badge">in</span><span>Continue with LinkedIn</span></button>
      <button><Apple/><span>Continue with Apple</span></button>
    </div>
    <div className="or-divider"><span>OR</span></div>
    <button className="email-login"><Mail/><span>Use your email address</span></button>
    <p className="login-note"><LockKeyhole/> Demo login interface — provider connection can be added next.</p>
  </DialogContent></Dialog>;
}

export default function Home() {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All roles");
  const filtered = useMemo(() => careers.filter(c => (category === "All roles" || c.category === category) && `${c.title} ${c.skills.join(" ")}`.toLowerCase().includes(query.toLowerCase())),[query,category]);

  return <main>
    <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="#top"><span className="brand-mark">R</span><span>Road<span>2</span>Career</span></a>
      <div className="nav-links"><a href="#careers">Roadmaps</a><a href="/career-tools">Career Tools</a><a href="#how">How it works</a></div>
      <div className="nav-actions"><LoginDialog/><Button asChild className="nav-cta"><a href="#careers">Explore careers <ArrowRight size={16}/></a></Button></div>
    </nav></header>

    <section id="top" className="hero shell">
      <div className="eyebrow"><Sparkles size={15}/> Your career journey starts here</div>
      <h1>Stop guessing.<br/><span>Start building your career.</span></h1>
      <p>Clear, practical roadmaps made for students. Learn the right skills, build real projects and move confidently towards your first job.</p>
      <div className="hero-actions"><Button asChild size="lg" className="primary-btn"><a href="#careers">Find your career path <ArrowRight size={18}/></a></Button><Button asChild size="lg" variant="outline" className="secondary-btn"><a href="#how">See how it works</a></Button></div>
      <div className="trust-row"><span><CheckCircle2/> Beginner-friendly</span><span><CheckCircle2/> Project-based</span><span><CheckCircle2/> Free roadmaps</span></div>
      <div className="path-visual" aria-label="Career journey: explore, learn, build, get hired">{[{n:"01",t:"Explore",d:"Choose your path"},{n:"02",t:"Learn",d:"Master the skills"},{n:"03",t:"Build",d:"Create projects"},{n:"04",t:"Get hired",d:"Start your career"}].map((item,i)=><div className="path-step" key={item.n}><div className="step-number">{item.n}</div><div><b>{item.t}</b><small>{item.d}</small></div>{i<3&&<ArrowRight className="path-arrow"/>}</div>)}</div>
    </section>

    <section id="careers" className="careers-section"><div className="shell">
      <div className="section-heading"><div><span className="kicker">ROLE-BASED ROADMAPS</span><h2>Choose your role. Follow the roadmap.</h2><p>Explore structured learning paths across development, data, design and more.</p></div><span className="roadmap-count">{careers.length} paths available</span></div>
      <div className="ai-strip"><span className="ai-icon"><WandSparkles/></span><div><b>Learn with AI</b><p>Use AI guidance to understand topics, practise skills and move through your roadmap faster.</p></div><Button variant="outline" onClick={() => setCategory("AI & Data")}>Explore AI roadmaps <ArrowRight/></Button></div>
      <div className="career-controls"><div className="search-box"><Search size={18}/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search roles or skills..." aria-label="Search roadmaps"/></div></div>
      <div className="filters role-filters" aria-label="Roadmap categories">{categories.map(item=><button key={item} onClick={()=>setCategory(item)} className={category===item?"active":""}>{item}</button>)}</div>
      <div className="results-meta"><b>{category}</b><span>{filtered.length} roadmaps</span></div>
      <div className="career-grid role-grid">{filtered.map((career,index)=><article className={`career-card role-card tone-${index%6}`} key={career.title}>
        <div className="card-top"><span className="career-icon"><Code2/></span><span className="level">{career.category}</span></div><h3>{career.title}</h3><p className="duration">{career.duration} guided learning path</p>
        <div className="skill-list">{career.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
        <div className="card-footer"><span><BriefcaseBusiness size={16}/>Role roadmap</span><a href={`/roadmap?role=${encodeURIComponent(career.title)}`}>View roadmap <ArrowRight size={16}/></a></div>
      </article>)}</div>
      {!filtered.length&&<div className="empty-state">No matching roadmap found. Try another role, skill or category.</div>}

      <div className="skill-roadmaps">
        <div className="section-heading skill-heading"><div><span className="kicker">SKILL-BASED ROADMAPS</span><h2>Build one skill at a time.</h2><p>Focused learning paths for languages, frameworks, tools and engineering practices.</p></div><span className="roadmap-count">{skillGroups.reduce((total,group)=>total+group.skills.length,0)} skills</span></div>
        <div className="skill-groups">{skillGroups.map((group,index)=><section className={`skill-group skill-tone-${index%4}`} key={group.name}><div className="skill-group-title"><span><Code2/></span><h3>{group.name}</h3><small>{group.skills.length} roadmaps</small></div><div className="skill-links">{group.skills.map(skill=><a key={skill} href={`/roadmap?role=${encodeURIComponent(skill)}`}>{skill}<ArrowRight/></a>)}</div></section>)}</div>
      </div>
    </div></section>

    <section className="career-tools-preview shell"><div className="tools-preview-heading"><span className="kicker">NEW CAREER TOOLS</span><h2>From learning to getting hired.</h2><p>Optimize your application and find roles that match your actual skills.</p></div><div className="tools-preview-grid"><a href="/career-tools"><span className="preview-tool-icon"><WandSparkles/></span><div><small>AI-ASSISTED</small><h3>ATS Resume Optimizer</h3><p>Compare your resume with any job description, check keyword match and get practical improvements.</p><b>Optimize resume <ArrowRight/></b></div></a><a href="/career-tools"><span className="preview-tool-icon job"><BriefcaseBusiness/></span><div><small>SMART MATCHING</small><h3>AI Job Finder</h3><p>Match your skills with internships and entry-level roles, then open targeted searches on trusted portals.</p><b>Find opportunities <ArrowRight/></b></div></a></div></section>

    <section id="how" className="how shell"><div className="section-heading compact"><div><span className="kicker">HOW IT WORKS</span><h2>From confused to career-ready.</h2></div></div><div className="how-grid">
      <article><span>1</span><BookOpen/><h3>Pick a roadmap</h3><p>Explore career options and choose the path that fits your interest.</p></article><article><span>2</span><Code2/><h3>Learn by doing</h3><p>Follow ordered topics and complete practical mini-projects.</p></article><article><span>3</span><BriefcaseBusiness/><h3>Build your proof</h3><p>Create a portfolio that shows employers what you can actually do.</p></article>
    </div></section>
    <section id="resources" className="cta-section"><div className="shell cta-inner"><div><span className="kicker light">START TODAY</span><h2>Your future needs a roadmap,<br/>not another random tutorial.</h2><p>Choose your career and take the first clear step today.</p></div><Button asChild size="lg" className="cta-button"><a href="#careers">Explore all roadmaps <ArrowRight size={18}/></a></Button></div></section>
    <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">R</span><span>Road<span>2</span>Career</span></a><p>Built to help students move forward with clarity.</p><span>© 2026 Road2Career</span></footer>

  </main>;
}
