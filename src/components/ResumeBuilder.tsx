import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Plus, 
  Trash2, 
  Brain, 
  CheckCircle2, 
  TrendingUp, 
  Linkedin, 
  FolderGit2, 
  RefreshCw, 
  User, 
  AlertCircle,
  Award,
  ChevronRight,
  Info,
  Printer
} from 'lucide-react';
import { ResumeData, ResumeAnalysisResult, WorkExperience, Project, Education } from '../types';

const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Aarav Patel",
    email: "aarav.patel@email.com",
    phone: "+91 98765 43210",
    linkedin: "linkedin.com/in/aaravpatel",
    website: "aaravpatel.dev",
    summary: "Passionate aspiring Software Engineer and Class XII student. Highly motivated developer with practical experience building React apps and automating tasks. Possesses strong analytical and problem-solving skills."
  },
  experience: [
    {
      company: "NextGen Software Labs",
      role: "Web Development Intern",
      startDate: "June 2025",
      endDate: "August 2025",
      description: "Developed modern user-facing interfaces using React and Tailwind. Helped restructure application state which reduced main screen paint latency by 15%. Worked closely with senior developers to integrate RESTful endpoints."
    }
  ],
  projects: [
    {
      title: "StreamMatch - Career Counselor App",
      description: "Designed a lightweight frontend tool in React mapping secondary school interests to class 11 streams. Implemented animated custom dashboard panels and micro-quizzes.",
      techStack: "React, Tailwind CSS, Lucide Icons, Vite",
      link: "https://github.com/aaravpatel/streammatch"
    },
    {
      title: "Local Weather & Air Index Tracker",
      description: "Created a simple command-line script in Python that aggregates air quality indicators using standard government public portals. Designed automated JSON report summaries.",
      techStack: "Python, Requests, JSON Parser",
      link: "https://github.com/aaravpatel/weather-cli"
    }
  ],
  education: [
    {
      institution: "National Public School",
      degree: "Higher Secondary Certificate (Class XII)",
      fieldOfStudy: "Science - PCM with Computer Science (CBSE)",
      startDate: "2024",
      endDate: "2026",
      grade: "Grade Target: 95%"
    }
  ],
  skills: ["React.js", "TypeScript", "Python", "Tailwind CSS", "Git & GitHub", "Problem Solving", "Team Collaboration"],
  certifications: [
    "freeCodeCamp Web Responsive Design Certification (2024)",
    "AWS Certified Cloud Practitioner - Starter (2025)"
  ]
};

const SUGGESTED_TARGET_ROLES = [
  "Software Engineer",
  "AI Specialist",
  "Data Analyst",
  "Product Designer",
  "Marketing Analyst",
  "Business Developer",
  "Finance Associate",
  "Creative Designer"
];

interface ResumeBuilderProps {
  onShowToast?: (message: string, type: 'success' | 'info' | 'warning' | 'error') => void;
}

export default function ResumeBuilder({ onShowToast }: ResumeBuilderProps = {}) {
  const [resume, setResume] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [template, setTemplate] = useState<'classic' | 'modern' | 'mono'>('modern');
  const [activeSubTab, setActiveSubTab] = useState<'edit' | 'preview' | 'analyzer'>('edit');
  const [targetRole, setTargetRole] = useState<string>("Software Engineer");
  
  // AI State
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);
  const [polishLoading, setPolishLoading] = useState<Record<string, boolean>>({});
  const [polishFeedback, setPolishFeedback] = useState<Record<string, { polishedText: string; explanation: string }>>({});
  const [error, setError] = useState<string | null>(null);

  const resumePrintRef = useRef<HTMLDivElement>(null);

  // Form Handlers
  const handlePersonalInfoChange = (field: string, value: string) => {
    setResume(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleExperienceChange = (index: number, field: keyof WorkExperience, value: string) => {
    setResume(prev => {
      const newExp = [...prev.experience];
      newExp[index] = { ...newExp[index], [field]: value };
      return { ...prev, experience: newExp };
    });
  };

  const addExperience = () => {
    setResume(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: "", role: "", startDate: "", endDate: "", description: "" }
      ]
    }));
  };

  const removeExperience = (index: number) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const handleProjectChange = (index: number, field: keyof Project, value: string) => {
    setResume(prev => {
      const newProj = [...prev.projects];
      newProj[index] = { ...newProj[index], [field]: value };
      return { ...prev, projects: newProj };
    });
  };

  const addProject = () => {
    setResume(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        { title: "", description: "", techStack: "", link: "" }
      ]
    }));
  };

  const removeProject = (index: number) => {
    setResume(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    setResume(prev => {
      const newEdu = [...prev.education];
      newEdu[index] = { ...newEdu[index], [field]: value };
      return { ...prev, education: newEdu };
    });
  };

  const addEducation = () => {
    setResume(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { institution: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "", grade: "" }
      ]
    }));
  };

  const removeEducation = (index: number) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const handleSkillChange = (index: number, value: string) => {
    setResume(prev => {
      const newSkills = [...prev.skills];
      newSkills[index] = value;
      return { ...prev, skills: newSkills };
    });
  };

  const addSkill = (skillText: string = "") => {
    setResume(prev => ({
      ...prev,
      skills: [...prev.skills, skillText || ""]
    }));
  };

  const removeSkill = (index: number) => {
    setResume(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleCertChange = (index: number, value: string) => {
    setResume(prev => {
      const newCerts = [...prev.certifications];
      newCerts[index] = value;
      return { ...prev, certifications: newCerts };
    });
  };

  const addCertification = () => {
    setResume(prev => ({
      ...prev,
      certifications: [...prev.certifications, ""]
    }));
  };

  const removeCertification = (index: number) => {
    setResume(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  // AI Functionality
  const handleAnalyzeResume = async () => {
    setAnalyzing(true);
    setError(null);
    try {
      const res = await fetch('/api/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: resume, targetRole })
      });
      if (!res.ok) {
        throw new Error(await res.text() || "Failed to analyze resume");
      }
      const data = await res.json();
      setAnalysisResult(data);
      // Switch view once parsed
      setActiveSubTab('analyzer');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during resume analysis.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handlePolishBullet = async (index: number, type: 'experience' | 'project', text: string) => {
    if (!text.trim()) return;
    const key = `${type}-${index}`;
    setPolishLoading(prev => ({ ...prev, [key]: true }));
    try {
      const res = await fetch('/api/resume/polish-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bulletText: text, targetRole })
      });
      if (!res.ok) {
        throw new Error("Failed to polish bullet");
      }
      const data = await res.json();
      setPolishFeedback(prev => ({
        ...prev,
        [key]: {
          polishedText: data.polishedText,
          explanation: data.explanation
        }
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setPolishLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  const applyPolishedText = (index: number, type: 'experience' | 'project', text: string) => {
    const key = `${type}-${index}`;
    setResume(prev => {
      if (type === 'experience') {
        const newExp = [...prev.experience];
        newExp[index].description = text;
        return { ...prev, experience: newExp };
      } else {
        const newProj = [...prev.projects];
        newProj[index].description = text;
        return { ...prev, projects: newProj };
      }
    });
    // Clear feedback once applied
    setPolishFeedback(prev => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  // Downloads & Print
  const handleDownloadPDF = () => {
    // Elegant client-side printing trick: we open browser print dialog
    // which relies on standard CSS `@media print` rules.
    window.print();
  };

  const handleDownloadDOCX = () => {
    // Generate a simple well-styled inline HTML structure that MS Word parses beautifully as a document.
    const personal = resume.personalInfo;
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>${personal.fullName} - Resume</title>
        <style>
          body { font-family: 'Calibri', 'Arial', sans-serif; color: #333333; line-height: 1.4; padding: 20px; }
          h1 { font-size: 24pt; margin-bottom: 5px; color: #1e3a8a; font-weight: bold; }
          .subtitle { font-size: 11pt; color: #666666; margin-bottom: 15px; border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; }
          h2 { font-size: 14pt; color: #1e3a8a; margin-top: 20px; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; font-weight: bold; }
          .section { margin-bottom: 15px; }
          .item-title { font-weight: bold; font-size: 11pt; color: #0f172a; }
          .item-meta { color: #475569; font-size: 10pt; margin-bottom: 5px; }
          .item-desc { font-size: 10.5pt; color: #334155; margin-bottom: 10px; }
          ul { margin-top: 3px; margin-bottom: 10px; padding-left: 20px; }
          li { font-size: 10.5pt; color: #334155; margin-bottom: 4px; }
          .skills-box { font-size: 10.5pt; background: #f8fafc; padding: 10px; border: 1px solid #e2e8f0; border-radius: 4px; }
        </style>
      </head>
      <body>
        <h1>${personal.fullName || 'Full Name'}</h1>
        <div class="subtitle">
          ${personal.email ? `${personal.email} | ` : ''}
          ${personal.phone ? `${personal.phone} | ` : ''}
          ${personal.linkedin ? `${personal.linkedin} | ` : ''}
          ${personal.website ? `${personal.website}` : ''}
        </div>

        ${personal.summary ? `
          <div class="section">
            <h2>Professional Summary</h2>
            <p class="item-desc">${personal.summary}</p>
          </div>
        ` : ''}

        ${resume.experience.length > 0 ? `
          <div class="section">
            <h2>Work Experience</h2>
            ${resume.experience.map(exp => `
              <div>
                <div class="item-title">${exp.role || 'Role'} &mdash; ${exp.company || 'Company'}</div>
                <div class="item-meta">${exp.startDate || ''} - ${exp.endDate || 'Present'}</div>
                <p class="item-desc">${exp.description ? exp.description.replace(/\n/g, '<br/>') : ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.projects.length > 0 ? `
          <div class="section">
            <h2>Academic & Personal Projects</h2>
            ${resume.projects.map(proj => `
              <div>
                <div class="item-title">${proj.title || 'Project'} ${proj.link ? `(${proj.link})` : ''}</div>
                <div class="item-meta"><strong>Tech Stack:</strong> ${proj.techStack || ''}</div>
                <p class="item-desc">${proj.description || ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.education.length > 0 ? `
          <div class="section">
            <h2>Education</h2>
            ${resume.education.map(edu => `
              <div>
                <div class="item-title">${edu.degree || 'Degree'} - ${edu.institution || 'Institution'}</div>
                <div class="item-meta">${edu.fieldOfStudy || ''} ${edu.grade ? `(${edu.grade})` : ''} | ${edu.startDate || ''} - ${edu.endDate || ''}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.skills.length > 0 ? `
          <div class="section">
            <h2>Skills & Expertise</h2>
            <div class="skills-box">
              ${resume.skills.join(', ')}
            </div>
          </div>
        ` : ''}

        ${resume.certifications.length > 0 ? `
          <div class="section">
            <h2>Certifications</h2>
            <ul>
              ${resume.certifications.map(cert => `<li>${cert}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Rendering Helpers for Templates
  const renderResumeTemplate = () => {
    const personal = resume.personalInfo;
    
    if (template === 'classic') {
      return (
        <div className="bg-white p-8 sm:p-12 text-slate-900 shadow-sm border border-slate-100 font-serif max-w-[800px] mx-auto print:border-0 print:shadow-none print:p-0" id="classic-resume-preview">
          {/* Header */}
          <div className="text-center pb-6 border-b-2 border-slate-800">
            <h1 className="text-3xl font-bold tracking-wide text-slate-950 uppercase">{personal.fullName || "Full Name"}</h1>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2 font-sans">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>• {personal.phone}</span>}
              {personal.linkedin && <span>• {personal.linkedin}</span>}
              {personal.website && <span>• {personal.website}</span>}
            </div>
          </div>

          {/* Summary */}
          {personal.summary && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Professional Summary</h2>
              <p className="text-xs text-slate-700 leading-relaxed mt-2 text-justify">{personal.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Professional Experience</h2>
              <div className="space-y-4 mt-3">
                {resume.experience.map((exp, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-950">
                      <span>{exp.role || "Role / Position"}</span>
                      <span>{exp.startDate} – {exp.endDate || "Present"}</span>
                    </div>
                    <div className="text-slate-600 italic font-medium mt-0.5">{exp.company || "Company Name"}</div>
                    <p className="text-slate-700 leading-relaxed mt-1.5 whitespace-pre-wrap">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Key Projects</h2>
              <div className="space-y-4 mt-3">
                {resume.projects.map((proj, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-950">
                      <span>{proj.title || "Project Title"}</span>
                      {proj.link && <span className="text-slate-500 font-sans font-medium text-[10px]">{proj.link}</span>}
                    </div>
                    <div className="text-slate-600 font-medium mt-0.5 font-sans text-[10px]"><strong className="font-bold">Tech Stack:</strong> {proj.techStack}</div>
                    <p className="text-slate-700 leading-relaxed mt-1">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Education</h2>
              <div className="space-y-3 mt-3">
                {resume.education.map((edu, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-950">
                      <span>{edu.degree || "Degree Certificate"}</span>
                      <span>{edu.startDate} – {edu.endDate}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 font-medium mt-0.5">
                      <span>{edu.institution || "School / Institution Name"}</span>
                      {edu.grade && <span className="italic">{edu.grade}</span>}
                    </div>
                    {edu.fieldOfStudy && <p className="text-slate-500 text-[11px] mt-0.5">{edu.fieldOfStudy}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Skills & Competencies</h2>
              <p className="text-xs text-slate-700 leading-relaxed mt-2 font-sans">
                {resume.skills.join(' • ')}
              </p>
            </div>
          )}

          {/* Certifications */}
          {resume.certifications.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 pb-1 border-b border-slate-300">Certifications</h2>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 mt-2">
                {resume.certifications.map((cert, i) => (
                  <li key={i}>{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    }

    if (template === 'mono') {
      return (
        <div className="bg-slate-950 p-8 sm:p-12 text-slate-350 shadow-sm border border-slate-800 font-mono max-w-[800px] mx-auto print:bg-white print:text-slate-900 print:border-0 print:p-0" id="mono-resume-preview">
          {/* Header */}
          <div className="border border-slate-800 p-6 rounded-lg print:border-slate-300">
            <h1 className="text-2xl font-black text-indigo-400 uppercase tracking-tight print:text-indigo-800">{personal.fullName || "NAME_REQUIRED"}</h1>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest border-t border-slate-900 pt-2 print:border-slate-200">=== CONTACT DETAILS ===</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-2xs mt-2 text-slate-400 print:text-slate-600">
              {personal.email && <div>EMAIL: {personal.email}</div>}
              {personal.phone && <div>PHONE: {personal.phone}</div>}
              {personal.linkedin && <div>LINKEDIN: {personal.linkedin}</div>}
              {personal.website && <div>SITE: {personal.website}</div>}
            </div>
          </div>

          {/* Summary */}
          {personal.summary && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; SUMMARY</div>
              <p className="text-2xs leading-relaxed text-slate-400 mt-2 text-justify print:text-slate-700">{personal.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; EXPERIENCE</div>
              <div className="space-y-4 mt-3">
                {resume.experience.map((exp, i) => (
                  <div key={i} className="text-2xs border-l-2 border-indigo-500/30 pl-4 py-0.5 print:border-slate-300">
                    <div className="flex justify-between font-bold text-slate-200 print:text-slate-950">
                      <span>ROLE: {exp.role}</span>
                      <span>[{exp.startDate} - {exp.endDate || "Present"}]</span>
                    </div>
                    <div className="text-slate-500 mt-0.5 font-bold uppercase text-[10px] print:text-slate-600">COMPANY: {exp.company}</div>
                    <p className="text-slate-400 leading-relaxed mt-2 whitespace-pre-wrap print:text-slate-700">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; KEY_PROJECTS</div>
              <div className="space-y-4 mt-3">
                {resume.projects.map((proj, i) => (
                  <div key={i} className="text-2xs border-l-2 border-slate-800 pl-4 py-0.5 print:border-slate-200">
                    <div className="flex justify-between font-bold text-slate-200 print:text-slate-950">
                      <span>PROJECT: {proj.title}</span>
                      {proj.link && <span className="text-slate-600 text-[10px]">{proj.link}</span>}
                    </div>
                    <div className="text-indigo-400/80 font-bold mt-0.5 text-[9px] uppercase print:text-slate-600">STACK: {proj.techStack}</div>
                    <p className="text-slate-400 leading-relaxed mt-1.5 print:text-slate-700">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; EDUCATION</div>
              <div className="space-y-3 mt-3">
                {resume.education.map((edu, i) => (
                  <div key={i} className="text-2xs pl-4">
                    <div className="flex justify-between font-bold text-slate-200 print:text-slate-950">
                      <span>{edu.degree}</span>
                      <span>[{edu.startDate} - {edu.endDate}]</span>
                    </div>
                    <div className="flex justify-between text-slate-500 mt-0.5 font-bold print:text-slate-600">
                      <span>INSTITUTION: {edu.institution}</span>
                      {edu.grade && <span>SCORE: {edu.grade}</span>}
                    </div>
                    {edu.fieldOfStudy && <p className="text-slate-600 text-[10px] mt-0.5 uppercase">FIELD: {edu.fieldOfStudy}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; CORE_COMPETENCIES</div>
              <div className="flex flex-wrap gap-2 mt-3">
                {resume.skills.map((skill, i) => (
                  <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 text-indigo-300 px-2 py-0.5 rounded print:bg-slate-100 print:border-slate-300 print:text-slate-800">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {resume.certifications.length > 0 && (
            <div className="mt-6">
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:border-slate-300 print:text-slate-950">&gt; CREDENTIALS</div>
              <ul className="text-2xs text-slate-400 space-y-1 mt-2.5 list-none">
                {resume.certifications.map((cert, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-indigo-500 font-black">-</span>
                    <span className="print:text-slate-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    }

    // Default: Modern Slate (Clean, left-aligned column with accent sidebar)
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 text-slate-800 shadow-sm border border-slate-200/80 max-w-[820px] mx-auto print:border-0 print:shadow-none print:p-0" id="modern-resume-preview">
        {/* Header Block with high design craft */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-100 pb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">{personal.fullName || "Aarav Patel"}</h1>
            <p className="text-xs font-bold text-indigo-600 mt-1 uppercase tracking-wider">{targetRole || "Aspirant Professional"}</p>
          </div>
          <div className="flex flex-col gap-1.5 text-right sm:items-end text-3xs font-semibold text-slate-500 font-mono">
            {personal.email && <div className="flex items-center gap-1.5 sm:justify-end"><span>{personal.email}</span></div>}
            {personal.phone && <div className="flex items-center gap-1.5 sm:justify-end"><span>{personal.phone}</span></div>}
            {personal.linkedin && <div className="flex items-center gap-1.5 sm:justify-end text-indigo-600"><span>{personal.linkedin}</span></div>}
            {personal.website && <div className="flex items-center gap-1.5 sm:justify-end"><span>{personal.website}</span></div>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {/* Sidebar Left Column */}
          <div className="md:col-span-1 space-y-8 border-r border-slate-100 pr-4 print:border-0 print:pr-0">
            {/* Skills */}
            {resume.skills.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Expertise</h3>
                <div className="flex flex-wrap gap-1.5">
                  {resume.skills.map((skill, i) => (
                    <span key={i} className="text-4xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100/40 px-2.5 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Certifications</h3>
                <div className="space-y-2">
                  {resume.certifications.map((cert, i) => (
                    <div key={i} className="text-3xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-100 p-2 rounded-xl">
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Education</h3>
                <div className="space-y-3">
                  {resume.education.map((edu, i) => (
                    <div key={i} className="text-3xs space-y-0.5">
                      <div className="font-extrabold text-slate-900">{edu.degree}</div>
                      <div className="text-slate-500 font-medium">{edu.institution}</div>
                      {edu.grade && <div className="text-indigo-600 font-bold">{edu.grade}</div>}
                      <div className="text-4xs text-slate-400 font-mono">{edu.startDate} – {edu.endDate}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Right Column */}
          <div className="md:col-span-2 space-y-8">
            {/* About / Summary */}
            {personal.summary && (
              <div className="space-y-2">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Professional Summary</h3>
                <p className="text-xs text-slate-600 leading-relaxed text-justify">
                  {personal.summary}
                </p>
              </div>
            )}

            {/* Experience */}
            {resume.experience.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-100">Work Experience</h3>
                <div className="space-y-6">
                  {resume.experience.map((exp, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{exp.role}</h4>
                          <p className="text-3xs text-slate-400 font-medium">{exp.company}</p>
                        </div>
                        <span className="text-[10px] font-mono text-indigo-600 bg-indigo-50/60 px-2 py-0.5 rounded-md self-start sm:self-center">
                          {exp.startDate} – {exp.endDate || "Present"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {resume.projects.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-100">Featured Projects</h3>
                <div className="space-y-6">
                  {resume.projects.map((proj, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className="text-xs font-extrabold text-slate-900">{proj.title}</h4>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-4xs font-mono text-indigo-600 hover:underline">
                            {proj.link}
                          </a>
                        )}
                      </div>
                      <div className="text-4xs text-slate-400 font-mono bg-slate-50 border border-slate-100 px-2 py-1 rounded-md inline-block">
                        <strong>Stack:</strong> {proj.techStack}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8" id="resume-builder-workspace">
      {/* Workspace Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="h-6 w-6 text-indigo-600" />
            <span>AI Resume Builder</span>
          </h2>
          <p className="text-xs text-slate-500">Draft beautiful standard resumes, optimize for applicant tracking systems (ATS), and get personalized career advice.</p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveSubTab('edit')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'edit'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Edit & Build
          </button>
          <button
            onClick={() => setActiveSubTab('preview')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'preview'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Preview Templates
          </button>
          <button
            onClick={() => {
              if (analysisResult) {
                setActiveSubTab('analyzer');
              } else {
                handleAnalyzeResume();
              }
            }}
            disabled={analyzing}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all inline-flex items-center gap-1.5 ${
              activeSubTab === 'analyzer'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
            }`}
          >
            <Brain className="h-4 w-4" />
            <span>{analyzing ? "Analyzing..." : "ATS Analyzer"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl flex items-start gap-3 text-xs leading-relaxed">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold block mb-0.5">Analysis Failed</span>
            {error}
          </div>
        </div>
      )}

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Control Column (Form / Config) */}
        <div className={`lg:col-span-6 space-y-6 ${activeSubTab !== 'edit' ? 'hidden lg:block' : ''}`}>
          
          {/* Target Role Selector */}
          <div className="bg-white border border-slate-200 p-5 rounded-3xl space-y-4 shadow-3xs">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-slate-100">
              <TrendingUp className="h-4 w-4 text-indigo-500" />
              <span>Target Role & Industry Match</span>
            </div>
            <div className="space-y-3">
              <label className="text-3xs font-extrabold text-slate-400 uppercase">Target Career Role</label>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_TARGET_ROLES.map((role) => (
                  <button
                    key={role}
                    onClick={() => setTargetRole(role)}
                    className={`text-4xs font-bold px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                      targetRole === role
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-3xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Or enter custom role (e.g. Mechanical Engineer)"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-indigo-600"
              />
              <button
                onClick={handleAnalyzeResume}
                disabled={analyzing}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 px-4 rounded-xl text-xs transition-all shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Analyzing Resume with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4" />
                    <span>Run AI ATS Analyzer & Content Optimizer</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Form Editor */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-8 shadow-3xs">
            
            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-slate-100 flex items-center gap-2">
                <User className="h-4.5 w-4.5 text-indigo-500" />
                <span>Personal Information</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-4xs font-bold text-slate-400 uppercase">Full Name</label>
                  <input
                    type="text"
                    value={resume.personalInfo.fullName}
                    onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-4xs font-bold text-slate-400 uppercase">Email Address</label>
                  <input
                    type="email"
                    value={resume.personalInfo.email}
                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-4xs font-bold text-slate-400 uppercase">Phone Number</label>
                  <input
                    type="text"
                    value={resume.personalInfo.phone}
                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-4xs font-bold text-slate-400 uppercase">LinkedIn Profile</label>
                  <input
                    type="text"
                    value={resume.personalInfo.linkedin}
                    onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-4xs font-bold text-slate-400 uppercase">Personal Website / Portfolio Link</label>
                  <input
                    type="text"
                    value={resume.personalInfo.website}
                    onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-4xs font-bold text-slate-400 uppercase">Professional Summary</label>
                  <textarea
                    rows={3}
                    value={resume.personalInfo.summary}
                    onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
                    className="w-full text-xs font-medium p-2.5 rounded-xl border border-slate-200 focus:outline-indigo-600"
                  />
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <Briefcase className="h-4.5 w-4.5 text-indigo-500" />
                  <span>Work Experience</span>
                </h3>
                <button
                  onClick={addExperience}
                  className="text-4xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Experience</span>
                </button>
              </div>

              {resume.experience.map((exp, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl space-y-3 relative group/card">
                  <button
                    onClick={() => removeExperience(i)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Job Role / Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Intern Developer"
                        value={exp.role}
                        onChange={(e) => handleExperienceChange(i, 'role', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Company Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Google India"
                        value={exp.company}
                        onChange={(e) => handleExperienceChange(i, 'company', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Start Date</label>
                      <input
                        type="text"
                        placeholder="e.g. Jun 2025"
                        value={exp.startDate}
                        onChange={(e) => handleExperienceChange(i, 'startDate', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">End Date</label>
                      <input
                        type="text"
                        placeholder="e.g. Aug 2025 (or 'Present')"
                        value={exp.endDate}
                        onChange={(e) => handleExperienceChange(i, 'endDate', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Job Description / Bullet Points</label>
                        <button
                          onClick={() => handlePolishBullet(i, 'experience', exp.description)}
                          disabled={polishLoading[`experience-${i}`]}
                          className="text-4xs font-black text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>{polishLoading[`experience-${i}`] ? "Polishing..." : "AI Enhance Bullet"}</span>
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Detail your achievements (e.g. Built responsive dashboards using React. Collaborated with designers to deliver 5 client features...)"
                        value={exp.description}
                        onChange={(e) => handleExperienceChange(i, 'description', e.target.value)}
                        className="w-full text-xs font-medium p-2.5 rounded-xl border border-slate-200 bg-white focus:outline-indigo-600"
                      />

                      {/* AI Polish Suggestion Popup inside form */}
                      {polishFeedback[`experience-${i}`] && (
                        <div className="mt-2 bg-emerald-50 border border-emerald-200/60 p-3 rounded-xl space-y-2 text-2xs animate-fade-in">
                          <div className="flex items-center gap-1.5 text-emerald-800 font-extrabold">
                            <Brain className="h-3.5 w-3.5 text-emerald-600" />
                            <span>AI Polished Suggestion</span>
                          </div>
                          <p className="text-slate-700 italic">"{polishFeedback[`experience-${i}`].polishedText}"</p>
                          <p className="text-3xs text-slate-500 font-medium">{polishFeedback[`experience-${i}`].explanation}</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => applyPolishedText(i, 'experience', polishFeedback[`experience-${i}`].polishedText)}
                              className="bg-emerald-600 text-white font-extrabold px-3 py-1 rounded text-3xs cursor-pointer hover:bg-emerald-700 transition-all"
                            >
                              Apply & Replace
                            </button>
                            <button
                              onClick={() => setPolishFeedback(prev => {
                                const updated = { ...prev };
                                delete updated[`experience-${i}`];
                                return updated;
                              })}
                              className="text-slate-500 hover:text-slate-800 font-bold text-3xs cursor-pointer"
                            >
                              Discard
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Projects */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <FolderGit2 className="h-4.5 w-4.5 text-indigo-500" />
                  <span>Personal & Academic Projects</span>
                </h3>
                <button
                  onClick={addProject}
                  className="text-4xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Project</span>
                </button>
              </div>

              {resume.projects.map((proj, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl space-y-3 relative group/card">
                  <button
                    onClick={() => removeProject(i)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Project Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Space Odyssey Game"
                        value={proj.title}
                        onChange={(e) => handleProjectChange(i, 'title', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Project Link (optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. github.com/user/space-odyssey"
                        value={proj.link || ""}
                        onChange={(e) => handleProjectChange(i, 'link', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Tech Stack (comma separated)</label>
                      <input
                        type="text"
                        placeholder="e.g. HTML5, CSS3, JavaScript, Canvas API"
                        value={proj.techStack}
                        onChange={(e) => handleProjectChange(i, 'techStack', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Project Description</label>
                        <button
                          onClick={() => handlePolishBullet(i, 'project', proj.description)}
                          disabled={polishLoading[`project-${i}`]}
                          className="text-4xs font-black text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>{polishLoading[`project-${i}`] ? "Polishing..." : "AI Enhance Bullet"}</span>
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Detail what you built, what tools you used, and the direct impact of the project..."
                        value={proj.description}
                        onChange={(e) => handleProjectChange(i, 'description', e.target.value)}
                        className="w-full text-xs font-medium p-2.5 rounded-xl border border-slate-200 bg-white focus:outline-indigo-600"
                      />

                      {/* AI Project Polish Suggestion */}
                      {polishFeedback[`project-${i}`] && (
                        <div className="mt-2 bg-emerald-50 border border-emerald-200/60 p-3 rounded-xl space-y-2 text-2xs animate-fade-in">
                          <div className="flex items-center gap-1.5 text-emerald-800 font-extrabold">
                            <Brain className="h-3.5 w-3.5 text-emerald-600" />
                            <span>AI Project Polish Suggestion</span>
                          </div>
                          <p className="text-slate-700 italic">"{polishFeedback[`project-${i}`].polishedText}"</p>
                          <p className="text-3xs text-slate-500 font-medium">{polishFeedback[`project-${i}`].explanation}</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => applyPolishedText(i, 'project', polishFeedback[`project-${i}`].polishedText)}
                              className="bg-emerald-600 text-white font-extrabold px-3 py-1 rounded text-3xs cursor-pointer hover:bg-emerald-700 transition-all"
                            >
                              Apply & Replace
                            </button>
                            <button
                              onClick={() => setPolishFeedback(prev => {
                                const updated = { ...prev };
                                delete updated[`project-${i}`];
                                return updated;
                              })}
                              className="text-slate-500 hover:text-slate-800 font-bold text-3xs cursor-pointer"
                            >
                              Discard
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education History */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <GraduationCap className="h-4.5 w-4.5 text-indigo-500" />
                  <span>Education History</span>
                </h3>
                <button
                  onClick={addEducation}
                  className="text-4xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Education</span>
                </button>
              </div>

              {resume.education.map((edu, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl space-y-3 relative group/card">
                  <button
                    onClick={() => removeEducation(i)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Institution / School Name</label>
                      <input
                        type="text"
                        placeholder="e.g. National Public School"
                        value={edu.institution}
                        onChange={(e) => handleEducationChange(i, 'institution', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Degree / Certificate</label>
                      <input
                        type="text"
                        placeholder="e.g. Class XII CBSE"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(i, 'degree', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Field of Study / Subjects</label>
                      <input
                        type="text"
                        placeholder="e.g. Science (PCM with CS)"
                        value={edu.fieldOfStudy}
                        onChange={(e) => handleEducationChange(i, 'fieldOfStudy', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Grade / Percentage / CGPA</label>
                      <input
                        type="text"
                        placeholder="e.g. 95% or 9.6 CGPA"
                        value={edu.grade}
                        onChange={(e) => handleEducationChange(i, 'grade', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Start Year</label>
                      <input
                        type="text"
                        placeholder="e.g. 2024"
                        value={edu.startDate}
                        onChange={(e) => handleEducationChange(i, 'startDate', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">End Year (or Expected)</label>
                      <input
                        type="text"
                        placeholder="e.g. 2026"
                        value={edu.endDate}
                        onChange={(e) => handleEducationChange(i, 'endDate', e.target.value)}
                        className="w-full text-xs font-semibold p-2 rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills & Expertise List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <Code className="h-4.5 w-4.5 text-indigo-500" />
                  <span>Skills & Core Strengths</span>
                </h3>
                <button
                  onClick={() => addSkill()}
                  className="text-4xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Skill</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resume.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 p-2 rounded-xl">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => handleSkillChange(i, e.target.value)}
                      placeholder="e.g. React"
                      className="flex-1 text-xs font-semibold bg-transparent focus:outline-none"
                    />
                    <button
                      onClick={() => removeSkill(i)}
                      className="text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Awards */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <Award className="h-4.5 w-4.5 text-indigo-500" />
                  <span>Certifications & Coursework</span>
                </h3>
                <button
                  onClick={addCertification}
                  className="text-4xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>Add Certification</span>
                </button>
              </div>
              <div className="space-y-3">
                {resume.certifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 p-2 rounded-xl">
                    <input
                      type="text"
                      value={cert}
                      onChange={(e) => handleCertChange(i, e.target.value)}
                      placeholder="e.g. AWS Certified Cloud Practitioner"
                      className="flex-1 text-xs font-semibold bg-transparent focus:outline-none"
                    />
                    <button
                      onClick={() => removeCertification(i)}
                      className="text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Preview Column */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Controls for Template Preview (Hidden in raw Edit mode on mobile for screen spacing) */}
          <div className="bg-white border border-slate-200 p-4 rounded-3xl flex flex-wrap items-center justify-between gap-4 shadow-3xs">
            {/* Template Selector */}
            <div className="flex items-center gap-2">
              <span className="text-3xs font-black text-slate-400 uppercase tracking-wider">Template:</span>
              <div className="flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-bold">
                <button
                  onClick={() => setTemplate('modern')}
                  className={`px-3 py-1.5 rounded-md cursor-pointer transition-all ${
                    template === 'modern'
                      ? 'bg-white text-indigo-600 shadow-3xs font-black'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Modern Slate
                </button>
                <button
                  onClick={() => setTemplate('classic')}
                  className={`px-3 py-1.5 rounded-md cursor-pointer transition-all ${
                    template === 'classic'
                      ? 'bg-white text-indigo-600 shadow-3xs font-black'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Classic Serif
                </button>
                <button
                  onClick={() => setTemplate('mono')}
                  className={`px-3 py-1.5 rounded-md cursor-pointer transition-all ${
                    template === 'mono'
                      ? 'bg-white text-indigo-600 shadow-3xs font-black'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Tech Mono
                </button>
              </div>
            </div>

            {/* Downloader triggers */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleDownloadPDF}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-black px-3 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF (Print)</span>
              </button>
              <button
                onClick={handleDownloadDOCX}
                className="bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-black px-3 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>DOCX (Word)</span>
              </button>
            </div>
          </div>

          {/* Hidden printable layout for standard browser printing (PDF) */}
          <style dangerouslySetInnerHTML={{__html: `
            @media print {
              header, footer, nav, aside, #resume-builder-workspace > div:first-child, #resume-builder-workspace > div:nth-child(2), .lg\\:col-span-6:first-child, .bg-white.border.border-slate-200.p-4, #app-root-shell > header, #app-footer {
                display: none !important;
              }
              body, html {
                background: white !important;
                color: black !important;
                padding: 0 !important;
                margin: 0 !important;
              }
              #tab-content-render-area, #resume-builder-workspace, .grid.grid-cols-1.lg\\:grid-cols-12, .lg\\:col-span-6 {
                display: block !important;
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 !important;
                margin: 0 !important;
                border: none !important;
                box-shadow: none !important;
              }
              #modern-resume-preview, #classic-resume-preview, #mono-resume-preview {
                border: none !important;
                box-shadow: none !important;
                padding: 0px !important;
                margin: 0px !important;
                width: 100% !important;
                max-width: 100% !important;
              }
            }
          `}} />

          {/* Render Active Template in Live Container */}
          <div ref={resumePrintRef} className="rounded-3xl overflow-hidden print:m-0 print:p-0">
            {renderResumeTemplate()}
          </div>
        </div>
      </div>

      {/* AI Analyzer Dashboard View (Visible when data exists or activeSubTab is 'analyzer') */}
      {(activeSubTab === 'analyzer' || analysisResult) && (
        <div className="bg-slate-900 text-slate-150 p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-8 animate-fade-in" id="ats-analysis-panel">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-3xs font-black text-emerald-400 uppercase tracking-widest">
                <Brain className="h-3.5 w-3.5" />
                <span>AI Evaluation Completed</span>
              </div>
              <h3 className="text-xl font-extrabold text-white">AI ATS Analyzer & Profile Optimizer</h3>
              <p className="text-xs text-slate-400">Personalized score card and key optimization guides tailored for <span className="text-indigo-400 font-extrabold">{targetRole}</span>.</p>
            </div>
            
            <button
              onClick={handleAnalyzeResume}
              disabled={analyzing}
              className="bg-slate-800 hover:bg-slate-700 text-indigo-400 text-2xs font-extrabold py-2 px-4 border border-slate-700/60 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{analyzing ? "Re-analyzing..." : "Recalculate Scores"}</span>
            </button>
          </div>

          {analysisResult ? (
            <div className="space-y-8">
              
              {/* Score Dials Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Dial 1: ATS Score */}
                <div className="bg-slate-950/60 border border-slate-850 p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
                  <span className="text-3xs font-black text-slate-500 uppercase tracking-widest">ATS Match Score</span>
                  <div className="relative flex items-center justify-center h-28 w-28">
                    {/* SVG Progress Circle */}
                    <svg className="absolute w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#1e293b" fill="transparent" />
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#059669" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 48}
                        strokeDashoffset={2 * Math.PI * 48 * (1 - analysisResult.atsScore / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-3xl font-black text-white">{analysisResult.atsScore}%</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-3xs font-extrabold text-slate-400 uppercase">Target: 80%+ Match</span>
                    <p className="text-4xs text-slate-500 leading-normal">Evaluates structural keywords, syntax parses, and role alignment.</p>
                  </div>
                </div>

                {/* Dial 2: Formatting Score */}
                <div className="bg-slate-950/60 border border-slate-850 p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
                  <span className="text-3xs font-black text-slate-500 uppercase tracking-widest">Formatting & Clarity</span>
                  <div className="relative flex items-center justify-center h-28 w-28">
                    <svg className="absolute w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#1e293b" fill="transparent" />
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#4f46e5" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 48}
                        strokeDashoffset={2 * Math.PI * 48 * (1 - analysisResult.formattingScore / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-3xl font-black text-white">{analysisResult.formattingScore}%</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-3xs font-extrabold text-slate-400 uppercase">Target: Clean Parsability</span>
                    <p className="text-4xs text-slate-500 leading-normal">Measures structural density, contact presence, and readable bullet lengths.</p>
                  </div>
                </div>

                {/* Dial 3: Content/Impact Score */}
                <div className="bg-slate-950/60 border border-slate-850 p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
                  <span className="text-3xs font-black text-slate-500 uppercase tracking-widest">Content & Metrics Impact</span>
                  <div className="relative flex items-center justify-center h-28 w-28">
                    <svg className="absolute w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#1e293b" fill="transparent" />
                      <circle cx="56" cy="56" r="48" strokeWidth="8" stroke="#d97706" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 48}
                        strokeDashoffset={2 * Math.PI * 48 * (1 - analysisResult.contentScore / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-3xl font-black text-white">{analysisResult.contentScore}%</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-3xs font-extrabold text-slate-400 uppercase">Target: Action-Driven STAR</span>
                    <p className="text-4xs text-slate-500 leading-normal">Rates use of active verbs, quantified stats, and technical outcome phrasing.</p>
                  </div>
                </div>

              </div>

              {/* Key Findings and Missing Keywords */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-850">
                {/* Findings */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                    <Info className="h-4.5 w-4.5" />
                    <span>Key Recruiter Observations</span>
                  </h4>
                  <ul className="space-y-3">
                    {analysisResult.keyFindings.map((finding, i) => (
                      <li key={i} className="text-2xs text-slate-300 flex items-start gap-2.5 bg-slate-950/40 p-3 rounded-xl border border-slate-850/60">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing Keywords & Skills */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black text-rose-400 uppercase tracking-widest flex items-center gap-2">
                    <AlertCircle className="h-4.5 w-4.5" />
                    <span>Missing Industry Keywords</span>
                  </h4>
                  <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-850/60 space-y-4">
                    <p className="text-3xs text-slate-400 leading-normal">
                      The ATS checks your resume for these specific terms. Click a skill badge to immediately append it to your resume's skills section:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.missingKeywords.map((keyword, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            if (!resume.skills.includes(keyword)) {
                              addSkill(keyword);
                            }
                          }}
                          className="text-3xs font-extrabold bg-slate-900 hover:bg-indigo-950 hover:text-indigo-300 hover:border-indigo-800 text-slate-300 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                        >
                          <Plus className="h-3 w-3 text-indigo-400" />
                          <span>{keyword}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Bullet Point Suggestions */}
              {analysisResult.bulletPointSuggestions && analysisResult.bulletPointSuggestions.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-slate-850">
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5" />
                    <span>AI Bullet Optimization Proposals</span>
                  </h4>
                  <div className="space-y-4">
                    {analysisResult.bulletPointSuggestions.map((suggestion, i) => (
                      <div key={i} className="bg-slate-950/50 border border-slate-850 p-4 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-4 text-2xs">
                        <div className="space-y-1.5">
                          <span className="text-4xs font-black text-rose-500 bg-rose-950/40 border border-rose-900/30 px-2 py-0.5 rounded uppercase">Your Original Phrasing</span>
                          <p className="text-slate-400 italic">"{suggestion.original}"</p>
                        </div>
                        <div className="space-y-3 border-t md:border-t-0 md:border-l border-slate-850 pt-3 md:pt-0 md:pl-4">
                          <div>
                            <span className="text-4xs font-black text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded uppercase">AI Recommended STAR Format</span>
                            <p className="text-white font-semibold mt-1">"{suggestion.improved}"</p>
                          </div>
                          <p className="text-3xs text-slate-500 leading-normal"><strong className="text-slate-400">Why it works:</strong> {suggestion.reason}</p>
                          
                          {/* Apply advice callback to let them easily patch the resume! */}
                          <button
                            onClick={() => {
                              // Find experience item matching the original text, or default to first
                              const matchingExpIndex = resume.experience.findIndex(exp => exp.description.includes(suggestion.original)) !== -1
                                ? resume.experience.findIndex(exp => exp.description.includes(suggestion.original))
                                : 0;
                              
                              setResume(prev => {
                                const updatedExp = [...prev.experience];
                                if (updatedExp[matchingExpIndex]) {
                                  updatedExp[matchingExpIndex].description = suggestion.improved;
                                }
                                return { ...prev, experience: updatedExp };
                              });
                              if (onShowToast) {
                                onShowToast("Polished bullet point applied to your Work Experience section!", "success");
                              }
                            }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-3xs px-3 py-1.5 rounded-lg transition-all cursor-pointer self-start"
                          >
                            Apply this optimization
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* LinkedIn Profile Optimizer */}
              <div className="space-y-4 pt-4 border-t border-slate-850">
                <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <Linkedin className="h-4.5 w-4.5" />
                  <span>LinkedIn Profile Optimizer</span>
                </h4>
                <div className="bg-slate-950/60 border border-slate-850 p-6 rounded-2xl space-y-6">
                  
                  {/* Headline */}
                  <div className="space-y-2">
                    <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Recommended Professional Headline</span>
                    <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-xs text-white font-mono leading-relaxed select-all">
                      {analysisResult.linkedinOptimization.headline}
                    </div>
                    <span className="text-4xs text-slate-500 font-medium leading-normal block">
                      Tip: Keywords in your headline act as powerful SEO search hooks for executive search consultants.
                    </span>
                  </div>

                  {/* About Summary */}
                  <div className="space-y-2">
                    <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Optimized 'About Me' / Summary section</span>
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-2xs text-slate-300 leading-relaxed whitespace-pre-wrap select-all">
                      {analysisResult.linkedinOptimization.aboutMeSummary}
                    </div>
                  </div>

                  {/* Skills lists to add */}
                  <div className="space-y-2">
                    <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">High-Value LinkedIn Endorsements to seek</span>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.linkedinOptimization.skillsToAdd.map((skill, i) => (
                        <span key={i} className="text-3xs font-bold text-slate-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Tailored Portfolio Suggestions */}
              <div className="space-y-4 pt-4 border-t border-slate-850">
                <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <FolderGit2 className="h-4.5 w-4.5" />
                  <span>Recommended Standout Projects</span>
                </h4>
                <p className="text-3xs text-slate-400 max-w-2xl">
                  Build one of these highly relevant portfolio projects to validate your skills and immediately hook hiring managers:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {analysisResult.portfolioSuggestions.map((proj, i) => (
                    <div key={i} className="bg-slate-950/50 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <span className="text-4xs font-black text-indigo-400 uppercase tracking-widest block">Project {i + 1}</span>
                        <h5 className="text-xs font-extrabold text-white leading-snug">{proj.title}</h5>
                        <p className="text-3xs text-slate-400 leading-relaxed text-justify">{proj.description}</p>
                      </div>
                      <div className="space-y-2 pt-3 border-t border-slate-900">
                        <span className="text-4xs font-bold text-slate-500 uppercase tracking-wider block">Recommended Stack</span>
                        <div className="flex flex-wrap gap-1">
                          {proj.techStack.map((tech, j) => (
                            <span key={j} className="text-[9px] font-mono font-bold text-indigo-300 bg-indigo-950/40 border border-indigo-900/30 px-1.5 py-0.5 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* High-Value Skill Suggestions */}
              <div className="space-y-4 pt-4 border-t border-slate-850">
                <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <Code className="h-4.5 w-4.5" />
                  <span>Curated Skills & Technologies to Acquire</span>
                </h4>
                <div className="flex flex-wrap gap-2 bg-slate-950/40 p-4 rounded-2xl border border-slate-850/60">
                  {analysisResult.skillSuggestions.map((skill, i) => (
                    <span key={i} className="text-3xs font-extrabold text-slate-200 bg-indigo-950/20 border border-indigo-900/40 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                      <ChevronRight className="h-3 w-3 text-indigo-400" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 space-y-3">
              <RefreshCw className="h-8 w-8 text-slate-700 animate-spin mx-auto" />
              <p className="text-xs font-semibold">Gemini AI model is preparing your complete dashboard. Please hold on...</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
