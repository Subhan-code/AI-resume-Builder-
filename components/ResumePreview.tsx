import React, { useRef } from 'react';
import { ResumeData } from '../types';

interface ResumePreviewProps {
  data: ResumeData;
  scale?: number;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, scale = 1 }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      id="resume-preview"
      ref={containerRef}
      style={{ 
        transform: `scale(${scale})`, 
        transformOrigin: 'top center',
        width: '210mm',
        minHeight: '297mm',
        height: 'max-content',
      }}
      className="bg-white shadow-paper p-[10mm] text-black font-serif leading-relaxed mx-auto transition-transform duration-200"
    >
        {/* Header - Precise match to image */}
        <div className="mb-4 flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-[22px] font-bold uppercase tracking-wide leading-none mb-1.5">{data.fullName}</h1>
            <div className="text-[10pt] leading-snug">
               {data.linkedin && (
                 <div>
                    <span className="font-bold text-blue-900 mr-1">Linkedin:</span>
                    <a href={`https://${data.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline text-blue-900">{data.linkedin.replace(/^https?:\/\//, '')}</a>
                 </div>
               )}
               <div className="flex gap-1 text-black">
                 {data.github && (
                   <>
                      <a href={`https://${data.github}`} target="_blank" rel="noreferrer" className="hover:underline text-blue-900">GitHub</a>
                      <span>|</span>
                   </>
                 )}
                 {data.portfolio && (
                    <a href={`https://${data.portfolio}`} target="_blank" rel="noreferrer" className="hover:underline text-blue-900">Portfolio</a>
                 )}
               </div>
            </div>
          </div>

          <div className="text-right text-[10pt] leading-snug">
             <div><span className="font-bold text-black">Email:</span> <a href={`mailto:${data.email}`} className="text-black hover:underline">{data.email}</a></div>
             <div><span className="font-bold text-black">Mobile:</span> {data.phone}</div>
          </div>
        </div>

        {/* Education - Precise match */}
        {data.education.length > 0 && (
          <div className="mb-4">
            <h2 className="text-[11pt] font-bold uppercase text-center border-b border-black mb-2 tracking-widest">Education</h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline text-[10.5pt]">
                    <span className="font-bold">{edu.school}</span>
                    <span className="font-normal">{edu.location}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-[10.5pt] italic">
                    <span>{edu.degree}</span>
                    <span className="font-bold not-italic">{edu.dates}</span>
                  </div>
                  {edu.details && (
                     <div className="text-[10pt] mt-0.5">{edu.details}{edu.gpa ? `, GPA: ${edu.gpa}` : ''}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills - Precise match */}
        {data.skills.length > 0 && (
          <div className="mb-4">
             <h2 className="text-[11pt] font-bold uppercase text-center border-b border-black mb-2 tracking-widest">Skills Summary</h2>
             <ul className="text-[10.5pt] ml-4 space-y-1">
                {data.skills.map((skill) => (
                  <li key={skill.id} className="flex gap-2 relative pl-3 before:content-['•'] before:absolute before:left-0 before:-ml-1">
                    <span className="font-bold whitespace-nowrap">{skill.name}:</span>
                    <span>{skill.items}</span>
                  </li>
                ))}
             </ul>
          </div>
        )}

        {/* Work Experience - Precise match */}
        {data.experience.length > 0 && (
          <div className="mb-4">
            <h2 className="text-[11pt] font-bold uppercase text-center border-b border-black mb-2 tracking-widest">Work Experience</h2>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1 text-[10.5pt]">
                    <div>
                      <span className="font-bold">{exp.role}</span>
                      <span className="mx-1">|</span>
                      <span>{exp.company}</span>
                    </div>
                    <div className="font-bold">{exp.dates}</div>
                  </div>
                  <ul className="list-disc ml-5 text-[10.5pt] leading-[1.3] space-y-0.5 marker:text-black">
                    {exp.points.map((point, i) => (
                      <li key={i} className="pl-0.5">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects - Precise match */}
        {data.projects.length > 0 && (
           <div className="mb-4">
             <h2 className="text-[11pt] font-bold uppercase text-center border-b border-black mb-2 tracking-widest">Projects</h2>
             <div className="space-y-3">
               {data.projects.map((proj) => (
                 <div key={proj.id}>
                   <div className="flex justify-between items-baseline mb-1 text-[10.5pt]">
                     <div>
                       <span className="font-bold">{proj.name}</span>
                       {proj.link && <span className="mx-1 font-normal">| <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-blue-900 hover:underline">LINK</a></span>}
                     </div>
                     <div className="font-bold">{proj.dates}</div>
                   </div>
                   <ul className="list-disc ml-5 text-[10.5pt] leading-[1.3] space-y-0.5 marker:text-black">
                     {proj.points.map((point, i) => (
                       <li key={i} className="pl-0.5">{point}</li>
                     ))}
                   </ul>
                 </div>
               ))}
             </div>
           </div>
        )}

        {/* Certificates - Precise match */}
         {data.certificates.length > 0 && (
           <div className="mb-4">
             <h2 className="text-[11pt] font-bold uppercase text-center border-b border-black mb-2 tracking-widest">Certificates</h2>
             <ul className="text-[10.5pt] leading-[1.4] space-y-1">
                {data.certificates.map(cert => (
                   <li key={cert.id} className="flex justify-between items-baseline relative pl-4 before:content-['•'] before:absolute before:left-0">
                     <span>
                        <span className="font-bold">{cert.name}</span>
                        <span className="mx-1">-</span>
                        {cert.issuer}
                        {cert.link && <a href={cert.link} className="text-blue-900 ml-1 hover:underline">| CERTIFICATE</a>}
                     </span>
                     <span className="font-bold whitespace-nowrap ml-4">{cert.date}</span>
                   </li>
                ))}
             </ul>
           </div>
        )}
    </div>
  );
};

export default ResumePreview;