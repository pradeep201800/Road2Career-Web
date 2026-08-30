"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Bot, BriefcaseBusiness, Check, CheckCircle2, ExternalLink, FileSearch, FileText, Lightbulb, MapPin, Search, Sparkles, Target, WandSparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const stopWords=new Set(["with","from","that","this","your","have","will","into","using","work","role","team","skills","experience","candidate","required","preferred","about","responsible","strong","knowledge"]);
function words(text:string){return text.toLowerCase().replace(/[^a-z0-9+#.\s-]/g," ").split(/\s+/).filter(word=>word.length>2&&!stopWords.has(word))}

const jobs=[
  {title:"Frontend Developer Intern",company:"Startup & product companies",location:"Remote / Delhi",mode:"Remote",level:"Internship",skills:["html","css","javascript","react","git"],portal:"Internshala"},
  {title:"Junior React Developer",company:"Web development agencies",location:"Delhi NCR",mode:"On-site",level:"Entry-level",skills:["javascript","react","css","api","git"],portal:"LinkedIn"},
  {title:"Data Analyst Intern",company:"Analytics & consulting teams",location:"Remote / Delhi",mode:"Hybrid",level:"Internship",skills:["excel","sql","power bi","python","statistics"],portal:"Internshala"},
  {title:"Junior Data Analyst",company:"E-commerce & operations",location:"Delhi NCR",mode:"On-site",level:"Entry-level",skills:["sql","excel","dashboard","power bi","analytics"],portal:"Naukri"},
  {title:"UI/UX Design Intern",company:"Design studios & startups",location:"Remote",mode:"Remote",level:"Internship",skills:["figma","wireframe","prototype","research","design"],portal:"Internshala"},
  {title:"Python Developer Trainee",company:"Software service companies",location:"Delhi NCR",mode:"Hybrid",level:"Entry-level",skills:["python","django","api","sql","git"],portal:"LinkedIn"},
  {title:"AI/ML Intern",company:"AI product teams",location:"Remote / Bengaluru",mode:"Remote",level:"Internship",skills:["python","machine learning","pandas","numpy","llm"],portal:"LinkedIn"},
  {title:"Graphic Design Intern",company:"Marketing & creative agencies",location:"Remote / Delhi",mode:"Hybrid",level:"Internship",skills:["photoshop","illustrator","canva","branding","social media"],portal:"Internshala"},
];

function portalUrl(portal:string,title:string,location:string){const query=encodeURIComponent(title);const place=encodeURIComponent(location);if(portal==="LinkedIn")return `https://www.linkedin.com/jobs/search/?keywords=${query}&location=${place}`;if(portal==="Naukri")return `https://www.naukri.com/${title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-jobs`;return `https://internshala.com/internships/keywords-${query.replace(/%20/g,"-")}/`;}

export default function CareerToolsPage(){
  const [resume,setResume]=useState("");
  const [description,setDescription]=useState("");
  const [analysed,setAnalysed]=useState(false);
  const [skills,setSkills]=useState("HTML, CSS, JavaScript, React, Git");
  const [role,setRole]=useState("Frontend Developer");
  const [location,setLocation]=useState("Delhi");
  const [mode,setMode]=useState("All");
  const [searched,setSearched]=useState(false);

  const analysis=useMemo(()=>{
    const resumeWords=new Set(words(resume));
    const jdWords=words(description);
    const frequency=new Map<string,number>();jdWords.forEach(word=>frequency.set(word,(frequency.get(word)??0)+1));
    const keywords=[...frequency.entries()].sort((a,b)=>b[1]-a[1]).map(([word])=>word).slice(0,24);
    const matched=keywords.filter(word=>resumeWords.has(word));
    const missing=keywords.filter(word=>!resumeWords.has(word));
    const lower=resume.toLowerCase();
    const sections=["skills","experience","education","projects"].filter(section=>lower.includes(section));
    const contact=/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(resume)?1:0;
    const score=Math.min(98,Math.round((matched.length/Math.max(keywords.length,1))*72+(sections.length/4)*23+contact*5));
    return {keywords,matched,missing,sections,score};
  },[resume,description]);

  const rankedJobs=useMemo(()=>{
    const userSkills=skills.toLowerCase().split(/[,\n]/).map(skill=>skill.trim()).filter(Boolean);
    return jobs.map(job=>{const matched=job.skills.filter(skill=>userSkills.some(user=>skill.includes(user)||user.includes(skill)));const roleBoost=job.title.toLowerCase().includes(role.split(" ")[0].toLowerCase())?2:0;const modeMatch=mode==="All"||job.mode===mode;const score=Math.min(96,Math.round(((matched.length+roleBoost)/Math.max(job.skills.length+2,1))*100));return {...job,matched,score,modeMatch}}).filter(job=>job.modeMatch).sort((a,b)=>b.score-a.score);
  },[skills,role,mode]);

  function loadSample(){setResume("PRADEEP KUMAR\nEmail: student@example.com\n\nSKILLS\nHTML, CSS, JavaScript, React, Git, Canva\n\nPROJECTS\nBuilt a responsive portfolio website and a weather application using REST API.\n\nEDUCATION\nB.Sc. Computer Science student");setDescription("We are looking for a Frontend Developer Intern with HTML, CSS, JavaScript, React, Git, REST API, responsive design, accessibility, debugging and teamwork experience.")}

  return <main className="career-tools-page">
    <header className="tools-topbar"><a href="/" className="brand"><span className="brand-mark">R</span><span>Road<span>2</span>Career</span></a><a href="/"><ArrowLeft/>Back to roadmaps</a></header>
    <section className="tools-hero"><div className="tools-hero-icon"><WandSparkles/></div><span>AI-ASSISTED CAREER TOOLS</span><h1>Optimize your resume.<br/><em>Find the right opportunities.</em></h1><p>Practical tools for students preparing for internships and entry-level roles.</p></section>
    <div className="tools-shell"><Tabs defaultValue="resume" className="career-tool-tabs"><TabsList className="career-tool-list"><TabsTrigger value="resume"><FileSearch/>ATS Resume Optimizer</TabsTrigger><TabsTrigger value="jobs"><Bot/>AI Job Finder</TabsTrigger></TabsList>
      <TabsContent value="resume"><section className="tool-intro"><div><span className="tool-number">01</span><div><h2>ATS Resume Optimizer</h2><p>Paste your resume and a target job description. The analyzer checks keyword alignment, important sections and ATS readability signals.</p></div></div><Button variant="outline" onClick={loadSample}>Load sample</Button></section><div className="optimizer-grid"><div className="optimizer-inputs"><label><span>Your resume text</span><small>Copy the text from your resume PDF or Word file.</small><Textarea value={resume} onChange={event=>{setResume(event.target.value);setAnalysed(false)}} placeholder="Paste your complete resume here..."/></label><label><span>Target job description</span><small>Paste the description of the job or internship you want.</small><Textarea value={description} onChange={event=>{setDescription(event.target.value);setAnalysed(false)}} placeholder="Paste the job description here..."/></label><Button className="analyze-button" disabled={!resume.trim()||!description.trim()} onClick={()=>setAnalysed(true)}><Sparkles/>Analyze ATS match</Button></div><aside className={`ats-result ${analysed?"ready":""}`}>{analysed?<><div className="ats-score"><div><strong>{analysis.score}</strong><span>/100</span></div><h3>{analysis.score>=75?"Strong match":analysis.score>=50?"Needs optimization":"Low keyword match"}</h3><p>{analysis.score>=75?"Your resume aligns well. Review the missing keywords before applying.":"Add relevant missing skills naturally and strengthen your project descriptions."}</p><Progress value={analysis.score}/></div><div className="ats-checks"><h4>ATS checks</h4><span className={analysis.sections.length>=3?"pass":"warn"}>{analysis.sections.length>=3?<CheckCircle2/>:<XCircle/>}{analysis.sections.length}/4 important sections found</span><span className={resume.length>350?"pass":"warn"}>{resume.length>350?<CheckCircle2/>:<XCircle/>}Resume detail and content length</span><span className={/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(resume)?"pass":"warn"}>{/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(resume)?<CheckCircle2/>:<XCircle/>}Contact email detected</span></div><div className="keyword-block matched"><h4>Matched keywords <span>{analysis.matched.length}</span></h4><div>{analysis.matched.slice(0,12).map(keyword=><i key={keyword}><Check/>{keyword}</i>)}</div></div><div className="keyword-block missing"><h4>Missing keywords <span>{analysis.missing.length}</span></h4><div>{analysis.missing.slice(0,12).map(keyword=><i key={keyword}>{keyword}</i>)}</div></div><div className="optimizer-tips"><Lightbulb/><div><b>Recommended improvements</b><p>Use measurable project results, mirror relevant job terminology, keep headings simple, and never add a skill you cannot explain in an interview.</p></div></div></>:<div className="result-empty"><Target/><h3>Your ATS report appears here</h3><p>Add both texts and click “Analyze ATS match” to see your score, missing keywords and recommendations.</p></div>}</aside></div></TabsContent>
      <TabsContent value="jobs"><section className="tool-intro"><div><span className="tool-number">02</span><div><h2>AI Job Finder</h2><p>Enter your current skills and preferences. The matcher ranks suitable entry-level roles and creates targeted searches on trusted job portals.</p></div></div></section><div className="job-search-panel"><label><span>Your skills</span><Input value={skills} onChange={event=>setSkills(event.target.value)} placeholder="React, JavaScript, SQL, Canva..."/></label><label><span>Target role</span><Select value={role} onValueChange={setRole}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Frontend Developer">Frontend Developer</SelectItem><SelectItem value="Data Analyst">Data Analyst</SelectItem><SelectItem value="UI UX Designer">UI/UX Designer</SelectItem><SelectItem value="Python Developer">Python Developer</SelectItem><SelectItem value="AI ML">AI/ML</SelectItem><SelectItem value="Graphic Designer">Graphic Designer</SelectItem></SelectContent></Select></label><label><span>Location</span><Input value={location} onChange={event=>setLocation(event.target.value)} placeholder="Delhi or Remote"/></label><label><span>Work mode</span><Select value={mode} onValueChange={setMode}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="All">All modes</SelectItem><SelectItem value="Remote">Remote</SelectItem><SelectItem value="Hybrid">Hybrid</SelectItem><SelectItem value="On-site">On-site</SelectItem></SelectContent></Select></label><Button onClick={()=>setSearched(true)}><Search/>Find matching roles</Button></div>{searched?<div className="job-results"><div className="job-results-head"><div><span>AI-MATCHED OPPORTUNITIES</span><h3>Best matches for your profile</h3></div><small>{rankedJobs.length} suggested searches</small></div><div className="job-result-grid">{rankedJobs.map(job=><article key={job.title}><div className="job-top"><span className="job-logo"><BriefcaseBusiness/></span><div><h4>{job.title}</h4><p>{job.company}</p></div><strong>{job.score}% match</strong></div><div className="job-meta"><span><MapPin/>{job.location}</span><span>{job.mode}</span><span>{job.level}</span></div><div className="job-match"><b>Matched skills</b><div>{job.matched.length?job.matched.map(skill=><i key={skill}><Check/>{skill}</i>):<i>Build more matching skills</i>}</div></div><div className="job-actions"><span>Search on {job.portal}</span><a href={portalUrl(job.portal,job.title,location)} target="_blank" rel="noreferrer">View live results <ExternalLink/></a></div></article>)}</div><div className="jobs-disclaimer"><Lightbulb/><p>These are AI-ranked role suggestions, not scraped live vacancies. “View live results” opens the current search on the selected job portal. Always verify the company and never pay money for a job application.</p></div></div>:<div className="job-empty"><Bot/><h3>Tell us what you know</h3><p>Your best role matches and targeted job searches will appear here.</p></div>}</TabsContent>
    </Tabs></div>
  </main>;
}
