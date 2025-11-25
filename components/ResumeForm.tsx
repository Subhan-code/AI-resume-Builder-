import React, { useState } from 'react';
import { ResumeData } from '../types';
import { improveText } from '../services/geminiService';
import { SparklesIcon, TrashIcon, PlusIcon, ChevronDownIcon, ChevronRightIcon, UserIcon, AcademicCapIcon, BriefcaseIcon, WrenchScrewdriverIcon, FolderIcon, TrophyIcon } from '@heroicons/react/24/outline';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange }) => {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('personal');

  const handleAIImprove = async (text: string, id: string, path: string, index?: number) => {
    if (!text) return;
    setLoadingId(id);
    try {
      const improved = await improveText(text, 'bullet');
      const newData = JSON.parse(JSON.stringify(data));
      
      if (path === 'experience') {
         if (typeof index === 'number') newData.experience.find((e: any) => e.id === id.split('_')[0]).points[index] = improved;
      } else if (path === 'projects') {
         if (typeof index === 'number') newData.projects.find((p: any) => p.id === id.split('_')[0]).points[index] = improved;
      }

      onChange(newData);
    } catch (error) {
      console.error("Failed to improve text", error);
    } finally {
      setLoadingId(null);
    }
  };

  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const Input = ({ label, value, onChange, placeholder, className = "" }: any) => (
    <div className={`space-y-1.5 ${className}`}>
      {label && <label className="text-[11px] uppercase tracking-wider font-bold text-slate-400">{label}</label>}
      <input 
        type="text" 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300" 
      />
    </div>
  );

  const TextArea = ({ label, value, onChange, rows = 3 }: any) => (
    <div className="space-y-1.5">
       {label && <label className="text-[11px] uppercase tracking-wider font-bold text-slate-400">{label}</label>}
      <textarea 
        value={value} 
        onChange={onChange} 
        rows={rows}
        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all resize-y placeholder:text-slate-300"
      />
    </div>
  );

  const SectionHeader = ({ title, icon: Icon, id }: { title: string, icon: any, id: string }) => {
    const isActive = activeSection === id;
    return (
      <button 
        onClick={() => setActiveSection(isActive ? '' : id)}
        className={`w-full flex items-center justify-between p-4 transition-colors ${isActive ? 'bg-indigo-50/50 border-l-4 border-indigo-500' : 'bg-white hover:bg-slate-50 border-l-4 border-transparent'}`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-md ${isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
             <Icon className="w-5 h-5" />
          </div>
          <span className={`font-semibold text-sm ${isActive ? 'text-indigo-900' : 'text-slate-700'}`}>{title}</span>
        </div>
        {isActive ? <ChevronDownIcon className="w-4 h-4 text-indigo-400" /> : <ChevronRightIcon className="w-4 h-4 text-slate-400" />}
      </button>
    );
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Editor Header */}
      <div className="px-6 py-5 border-b border-slate-100 bg-white sticky top-0 z-20 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">Resume Details</h2>
        <p className="text-sm text-slate-400 mt-1">Fill in the sections below. Use AI to polish your bullet points.</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-slate-100">
          
          {/* Personal Info */}
          <SectionHeader title="Personal Details" icon={UserIcon} id="personal" />
          {activeSection === 'personal' && (
            <div className="p-6 grid grid-cols-2 gap-5 bg-white animate-fade-in pb-8">
              <Input label="Full Name" value={data.fullName} onChange={(e: any) => updateField('fullName', e.target.value)} />
              <Input label="Email" value={data.email} onChange={(e: any) => updateField('email', e.target.value)} />
              <Input label="Phone" value={data.phone} onChange={(e: any) => updateField('phone', e.target.value)} />
              <Input label="LinkedIn URL" value={data.linkedin} onChange={(e: any) => updateField('linkedin', e.target.value)} />
              <Input label="GitHub URL" value={data.github} onChange={(e: any) => updateField('github', e.target.value)} />
              <Input label="Portfolio URL" value={data.portfolio} onChange={(e: any) => updateField('portfolio', e.target.value)} />
            </div>
          )}

          {/* Education */}
          <SectionHeader title="Education" icon={AcademicCapIcon} id="education" />
          {activeSection === 'education' && (
            <div className="p-6 space-y-6 bg-slate-50/50 pb-8">
              {data.education.map((edu, idx) => (
                <div key={edu.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow relative group">
                  <button 
                    onClick={() => updateField('education', data.education.filter(e => e.id !== edu.id))}
                    className="absolute top-3 right-3 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 gap-4">
                    <Input label="School / University" value={edu.school} onChange={(e: any) => {
                      const newEdu = [...data.education]; newEdu[idx].school = e.target.value; updateField('education', newEdu);
                    }} className="font-medium" />
                    
                    <div className="grid grid-cols-2 gap-4">
                       <Input label="Degree" value={edu.degree} onChange={(e: any) => {
                        const newEdu = [...data.education]; newEdu[idx].degree = e.target.value; updateField('education', newEdu);
                      }} />
                      <Input label="GPA / Grade" value={edu.gpa} onChange={(e: any) => {
                        const newEdu = [...data.education]; newEdu[idx].gpa = e.target.value; updateField('education', newEdu);
                      }} />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                       <Input label="Location" value={edu.location} onChange={(e: any) => {
                        const newEdu = [...data.education]; newEdu[idx].location = e.target.value; updateField('education', newEdu);
                      }} />
                      <Input label="Dates" value={edu.dates} onChange={(e: any) => {
                        const newEdu = [...data.education]; newEdu[idx].dates = e.target.value; updateField('education', newEdu);
                      }} />
                    </div>
                    <Input label="Details (Honors/Rank)" value={edu.details || ''} onChange={(e: any) => {
                        const newEdu = [...data.education]; newEdu[idx].details = e.target.value; updateField('education', newEdu);
                      }} />
                  </div>
                </div>
              ))}
              <button 
                onClick={() => updateField('education', [...data.education, { id: Date.now().toString(), school: '', degree: '', location: '', dates: '' }])}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex justify-center items-center gap-2 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" /> Add Education
              </button>
            </div>
          )}

          {/* Skills */}
          <SectionHeader title="Skills" icon={WrenchScrewdriverIcon} id="skills" />
          {activeSection === 'skills' && (
            <div className="p-6 space-y-4 bg-slate-50/50 pb-8">
              {data.skills.map((skill, idx) => (
                <div key={skill.id} className="flex gap-3 items-start p-3 bg-white border border-slate-200 rounded-lg group">
                  <div className="flex-1 space-y-2">
                     <input 
                      value={skill.name} 
                      onChange={(e) => {
                        const newSkills = [...data.skills]; newSkills[idx].name = e.target.value; updateField('skills', newSkills);
                      }}
                      className="w-full bg-transparent border-b border-transparent focus:border-indigo-300 outline-none font-semibold text-sm text-slate-800 placeholder:text-slate-400"
                      placeholder="Category Name (e.g. Languages)"
                    />
                    <textarea 
                      value={skill.items} 
                      onChange={(e) => {
                        const newSkills = [...data.skills]; newSkills[idx].items = e.target.value; updateField('skills', newSkills);
                      }}
                      className="w-full text-sm text-slate-600 bg-transparent outline-none resize-none placeholder:text-slate-300"
                      placeholder="List skills comma separated..."
                      rows={2}
                    />
                  </div>
                   <button 
                    onClick={() => updateField('skills', data.skills.filter(s => s.id !== skill.id))}
                    className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
               <button 
                onClick={() => updateField('skills', [...data.skills, { id: Date.now().toString(), name: '', items: '' }])}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex justify-center items-center gap-2 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" /> Add Skill Category
              </button>
            </div>
          )}

          {/* Experience */}
          <SectionHeader title="Work Experience" icon={BriefcaseIcon} id="experience" />
          {activeSection === 'experience' && (
            <div className="p-6 space-y-8 bg-slate-50/50 pb-8">
              {data.experience.map((exp, expIdx) => (
                <div key={exp.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow relative group">
                  <button 
                    onClick={() => updateField('experience', data.experience.filter(e => e.id !== exp.id))}
                    className="absolute top-3 right-3 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-1 gap-4 mb-6">
                     <Input label="Company" value={exp.company} onChange={(e: any) => {
                        const newExp = [...data.experience]; newExp[expIdx].company = e.target.value; updateField('experience', newExp);
                      }} />
                      <div className="grid grid-cols-2 gap-4">
                         <Input label="Role Title" value={exp.role} onChange={(e: any) => {
                          const newExp = [...data.experience]; newExp[expIdx].role = e.target.value; updateField('experience', newExp);
                        }} />
                         <Input label="Dates" value={exp.dates} onChange={(e: any) => {
                          const newExp = [...data.experience]; newExp[expIdx].dates = e.target.value; updateField('experience', newExp);
                        }} />
                      </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Key Achievements</label>
                    {exp.points.map((point, pIdx) => (
                       <div key={pIdx} className="flex gap-3 items-start group/point">
                          <span className="mt-2.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0" />
                          <div className="flex-1 relative">
                            <textarea
                              value={point}
                              onChange={(e) => {
                                 const newExp = [...data.experience];
                                 newExp[expIdx].points[pIdx] = e.target.value;
                                 updateField('experience', newExp);
                              }}
                              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y transition-all"
                              rows={2}
                            />
                            {/* AI Tooltip Button */}
                             <button
                              onClick={() => handleAIImprove(point, `${exp.id}_${pIdx}`, 'experience', pIdx)}
                              className={`absolute bottom-2 right-2 p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all
                                ${loadingId === `${exp.id}_${pIdx}` 
                                  ? 'bg-indigo-100 text-indigo-700' 
                                  : 'bg-white shadow-sm border border-indigo-100 text-indigo-600 opacity-0 group-hover/point:opacity-100 hover:bg-indigo-50'}`}
                              title="Rewrite with AI"
                            >
                              <SparklesIcon className={`w-3.5 h-3.5 ${loadingId === `${exp.id}_${pIdx}` ? 'animate-spin' : ''}`} />
                              {loadingId !== `${exp.id}_${pIdx}` && "Enhance"}
                            </button>
                          </div>
                          <button
                            onClick={() => {
                               const newExp = [...data.experience];
                               newExp[expIdx].points.splice(pIdx, 1);
                               updateField('experience', newExp);
                            }}
                            className="pt-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover/point:opacity-100"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                       </div>
                    ))}
                     <button 
                      onClick={() => {
                        const newExp = [...data.experience];
                        newExp[expIdx].points.push("Achieved...");
                        updateField('experience', newExp);
                      }}
                      className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors"
                    >
                      <PlusIcon className="w-3 h-3" /> Add Achievement
                    </button>
                  </div>
                </div>
              ))}
              <button 
                onClick={() => updateField('experience', [...data.experience, { id: Date.now().toString(), company: '', role: '', location: '', dates: '', points: [''] }])}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex justify-center items-center gap-2 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" /> Add Position
              </button>
            </div>
          )}

          {/* Projects */}
          <SectionHeader title="Projects" icon={FolderIcon} id="projects" />
          {activeSection === 'projects' && (
            <div className="p-6 space-y-8 bg-slate-50/50 pb-8">
              {data.projects.map((proj, projIdx) => (
                 <div key={proj.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow relative group">
                   <button 
                    onClick={() => updateField('projects', data.projects.filter(p => p.id !== proj.id))}
                    className="absolute top-3 right-3 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 gap-4 mb-6">
                     <Input label="Project Name" value={proj.name} onChange={(e: any) => {
                        const newProjs = [...data.projects]; newProjs[projIdx].name = e.target.value; updateField('projects', newProjs);
                      }} />
                      <div className="grid grid-cols-2 gap-4">
                         <Input label="Link" value={proj.link} onChange={(e: any) => {
                          const newProjs = [...data.projects]; newProjs[projIdx].link = e.target.value; updateField('projects', newProjs);
                        }} />
                         <Input label="Dates" value={proj.dates} onChange={(e: any) => {
                          const newProjs = [...data.projects]; newProjs[projIdx].dates = e.target.value; updateField('projects', newProjs);
                        }} />
                      </div>
                  </div>

                   <div className="space-y-3">
                     <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Key Features</label>
                    {proj.points.map((point, pIdx) => (
                       <div key={pIdx} className="flex gap-3 items-start group/point">
                          <span className="mt-2.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0" />
                          <div className="flex-1 relative">
                            <textarea
                              value={point}
                              onChange={(e) => {
                                 const newProjs = [...data.projects];
                                 newProjs[projIdx].points[pIdx] = e.target.value;
                                 updateField('projects', newProjs);
                              }}
                              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y transition-all"
                              rows={2}
                            />
                             <button
                              onClick={() => handleAIImprove(point, `${proj.id}_${pIdx}`, 'projects', pIdx)}
                              className={`absolute bottom-2 right-2 p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all
                                ${loadingId === `${proj.id}_${pIdx}` 
                                  ? 'bg-indigo-100 text-indigo-700' 
                                  : 'bg-white shadow-sm border border-indigo-100 text-indigo-600 opacity-0 group-hover/point:opacity-100 hover:bg-indigo-50'}`}
                              title="Rewrite with AI"
                            >
                              <SparklesIcon className={`w-3.5 h-3.5 ${loadingId === `${proj.id}_${pIdx}` ? 'animate-spin' : ''}`} />
                              {loadingId !== `${proj.id}_${pIdx}` && "Enhance"}
                            </button>
                          </div>
                          <button
                            onClick={() => {
                               const newProjs = [...data.projects];
                               newProjs[projIdx].points.splice(pIdx, 1);
                               updateField('projects', newProjs);
                            }}
                            className="pt-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover/point:opacity-100"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                       </div>
                    ))}
                    <button 
                      onClick={() => {
                        const newProjs = [...data.projects];
                        newProjs[projIdx].points.push("Developed...");
                        updateField('projects', newProjs);
                      }}
                      className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-md inline-flex items-center gap-1 transition-colors"
                    >
                      <PlusIcon className="w-3 h-3" /> Add Feature
                    </button>
                   </div>
                 </div>
              ))}
              <button 
                onClick={() => updateField('projects', [...data.projects, { id: Date.now().toString(), name: '', dates: '', points: [''] }])}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex justify-center items-center gap-2 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" /> Add Project
              </button>
            </div>
          )}

          {/* Certificates */}
          <SectionHeader title="Certificates" icon={TrophyIcon} id="certificates" />
          {activeSection === 'certificates' && (
            <div className="p-6 space-y-4 bg-slate-50/50 pb-8">
              {data.certificates.map((cert, idx) => (
                 <div key={cert.id} className="flex gap-3 items-start p-4 bg-white border border-slate-200 rounded-lg group shadow-sm">
                    <div className="flex-1 space-y-3">
                       <Input placeholder="Certificate Name" value={cert.name} onChange={(e: any) => {
                          const newCerts = [...data.certificates]; newCerts[idx].name = e.target.value; updateField('certificates', newCerts);
                       }} className="font-medium" />
                       <div className="flex gap-3">
                          <Input placeholder="Issuer" value={cert.issuer} onChange={(e: any) => {
                              const newCerts = [...data.certificates]; newCerts[idx].issuer = e.target.value; updateField('certificates', newCerts);
                          }} />
                          <Input placeholder="Date" value={cert.date} onChange={(e: any) => {
                              const newCerts = [...data.certificates]; newCerts[idx].date = e.target.value; updateField('certificates', newCerts);
                          }} />
                       </div>
                        <Input placeholder="Credential URL" value={cert.link} onChange={(e: any) => {
                              const newCerts = [...data.certificates]; newCerts[idx].link = e.target.value; updateField('certificates', newCerts);
                          }} />
                    </div>
                     <button 
                      onClick={() => updateField('certificates', data.certificates.filter(c => c.id !== cert.id))}
                      className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                 </div>
              ))}
               <button 
                onClick={() => updateField('certificates', [...data.certificates, { id: Date.now().toString(), name: '', issuer: '', date: '' }])}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex justify-center items-center gap-2 text-sm font-medium"
              >
                <PlusIcon className="w-4 h-4" /> Add Certificate
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ResumeForm;