import { useRef, useState } from 'react';
import { X, Printer, Download, Upload, FileText, ExternalLink } from 'lucide-react';
import { PROFILE, EXPERIENCE, PROJECTS, EDUCATION } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, skills }) {
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState(PROFILE.staticResumeUrl || '');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const groupedSkills = skills.reduce((acc, s) => {
    acc[s.category] = acc[s.category] ? [...acc[s.category], s.name] : [s.name];
    return acc;
  }, {});

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== 'application/pdf') return;
    const blobUrl = URL.createObjectURL(file);
    setUploadedPdfUrl(blobUrl);
    setUploadedFileName(file.name);
  };

  const handleDownloadHtml = () => {
    const resumeNode = document.getElementById('printable-resume');
    if (!resumeNode) return;
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} - Resume</title>
  <style>
    body { font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; color: #111827; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 28px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.5px solid #e5e7eb; padding-bottom: 4px; margin-top: 22px; color: #374151; }
    h3 { margin: 8px 0 2px; font-size: 16px; }
    p, li { font-size: 13.5px; color: #374151; }
    ul { margin: 6px 0 12px; padding-left: 20px; }
  </style>
</head>
<body>${resumeNode.innerHTML}</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${PROFILE.name.replace(/\s+/g, '_')}_Resume.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
            <h3 className="font-bold text-zinc-900 dark:text-white">
              Resume Preview &amp; Download
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-indigo-500 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Attach My PDF
            </button>

            {uploadedPdfUrl ? (
              <a
                href={uploadedPdfUrl}
                download={uploadedFileName || `${PROFILE.name.replace(/\s+/g, '_')}_Resume.pdf`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download Attached PDF
              </a>
            ) : (
              <>
                <button
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-indigo-500 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download (.html)
                </button>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Save as PDF / Print
                </button>
              </>
            )}

            <button
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Area */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1">
          {uploadedPdfUrl ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>Previewing custom PDF: {uploadedFileName || uploadedPdfUrl}</span>
                <button
                  onClick={() => {
                    setUploadedPdfUrl('');
                    setUploadedFileName('');
                  }}
                  className="text-indigo-600 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  Switch back to ATS Resume
                </button>
              </div>
              <iframe
                src={uploadedPdfUrl}
                title="Uploaded Resume PDF"
                className="w-full h-[70vh] rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white"
              />
            </div>
          ) : (
            <div
              id="printable-resume"
              className="max-w-3xl mx-auto bg-white text-zinc-900 rounded-xl shadow-lg p-6 sm:p-10 space-y-6 border border-zinc-200"
            >
              {/* Resume Header */}
              <div className="border-b border-zinc-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
                    {PROFILE.name}
                  </h1>
                  <p className="text-sm sm:text-base font-semibold text-indigo-700 mt-0.5">
                    {PROFILE.role} &bull; {PROFILE.experience} Experience
                  </p>
                </div>
                <div className="text-xs text-zinc-600 space-y-0.5 sm:text-right">
                  <p>{PROFILE.email}</p>
                  <p>{PROFILE.phone}</p>
                  <p>{PROFILE.location}</p>
                  <p className="inline-flex items-center gap-1 text-indigo-700">
                    <ExternalLink className="w-3 h-3" /> {PROFILE.github.replace('https://', '')}
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1 mb-2">
                  Professional Summary
                </h2>
                <p className="text-sm text-zinc-700 leading-relaxed">{PROFILE.summary}</p>
              </div>

              {/* Technical Skills (Synced dynamically with Portfolio) */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1 mb-2.5">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-sm">
                  {Object.entries(groupedSkills).map(([cat, list]) => (
                    <p key={cat} className="text-zinc-700">
                      <span className="font-semibold text-zinc-900">{cat}:</span> {list.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1 mb-3">
                  Experience
                </h2>
                <div className="space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-bold text-zinc-900 text-sm sm:text-base">
                          {exp.role} — <span className="text-indigo-700">{exp.company}</span>
                        </h3>
                        <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                      </div>
                      <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-zinc-700">
                        {exp.achievements.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Projects */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1 mb-3">
                  Key Projects
                </h2>
                <div className="space-y-3">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-bold text-zinc-900 text-sm">{proj.title}</h3>
                        <span className="text-xs font-mono text-zinc-500">
                          {proj.tech.join(' • ')}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-700 mt-0.5">{proj.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1 mb-2.5">
                  Education
                </h2>
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-zinc-900 text-sm">{edu.degree}</h3>
                      <p className="text-xs text-zinc-600">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-500">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
