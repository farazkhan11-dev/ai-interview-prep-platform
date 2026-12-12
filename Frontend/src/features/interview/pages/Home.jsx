import React, { useState, useRef } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#0b1220]">
                <h1 className="text-cyan-400 text-lg font-medium animate-pulse">Loading your interview plan...</h1>
            </main>
        )
    }

    const scoreStyles = (score) =>
        score >= 80
            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
            : score >= 60
            ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
            : 'bg-rose-500/10 text-rose-300 border-rose-500/30'

    return (
        <div className="min-h-screen bg-[#0b1220] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.08),_transparent_60%)] px-4 py-12 sm:py-16">
            <div className="max-w-5xl mx-auto">

                {/* Page Header */}
                <header className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl font-semibold text-white leading-tight">
                        Create your custom <span className="text-cyan-400">interview plan</span>
                    </h1>
                    <p className="text-slate-400 mt-3 text-base max-w-xl mx-auto">
                        Let our AI analyze the job requirements and your unique profile to build a winning strategy.
                    </p>
                </header>

                {/* Main Card */}
                <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/5 overflow-hidden">
                    <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-0 p-6 sm:p-8">

                        {/* Left Panel - Job Description */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <span className="w-7 h-7 rounded-full bg-slate-800/70 border border-slate-700 flex items-center justify-center text-cyan-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                </span>
                                <h2 className="text-white font-medium">Target job description</h2>
                                <span className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">Required</span>
                            </div>
                            <textarea
                                onChange={(e) => { setJobDescription(e.target.value) }}
                                className="w-full min-h-[220px] bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm leading-relaxed outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
                                placeholder={`Paste the full job description here...\ne.g. "Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design..."`}
                                maxLength={5000}
                            />
                            <div className="text-xs text-slate-500 text-right">{jobDescription.length} / 5000 chars</div>
                        </div>

                        {/* Divider with connecting node */}
                        <div className="hidden md:flex flex-col items-center">
                            <div className="w-px flex-1 bg-slate-800" />
                            <span className="w-8 h-8 shrink-0 rounded-full bg-[#0b1220] border border-slate-700 flex items-center justify-center text-[10px] font-medium text-cyan-400 my-2">VS</span>
                            <div className="w-px flex-1 bg-slate-800" />
                        </div>
                        <div className="md:hidden flex items-center gap-3">
                            <div className="h-px flex-1 bg-slate-800" />
                            <span className="text-[10px] font-medium text-cyan-400">VS</span>
                            <div className="h-px flex-1 bg-slate-800" />
                        </div>

                        {/* Right Panel - Profile */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <span className="w-7 h-7 rounded-full bg-slate-800/70 border border-slate-700 flex items-center justify-center text-cyan-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                </span>
                                <h2 className="text-white font-medium">Your profile</h2>
                            </div>

                            {/* Upload Resume */}
                            <div className="flex flex-col gap-1.5">
                                <label className="flex items-center gap-2 text-sm text-slate-400">
                                    Upload resume
                                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">Best results</span>
                                </label>
                                <label
                                    htmlFor="resume"
                                    className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-slate-700 rounded-lg py-7 cursor-pointer transition-colors hover:border-cyan-400 hover:bg-slate-800/30"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                    <p className="text-sm text-white">Click to upload or drag &amp; drop</p>
                                    <p className="text-xs text-slate-500">PDF or DOCX (max 5MB)</p>
                                    <input ref={resumeInputRef} hidden type="file" id="resume" name="resume" accept=".pdf,.docx" />
                                </label>
                            </div>

                            {/* OR Divider */}
                            <div className="flex items-center gap-3 py-1">
                                <div className="h-px flex-1 bg-slate-800" />
                                <span className="text-xs text-slate-500">or</span>
                                <div className="h-px flex-1 bg-slate-800" />
                            </div>

                            {/* Quick Self-Description */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm text-slate-400" htmlFor="selfDescription">Quick self-description</label>
                                <textarea
                                    onChange={(e) => { setSelfDescription(e.target.value) }}
                                    id="selfDescription"
                                    name="selfDescription"
                                    className="w-full min-h-[90px] bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm leading-relaxed outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
                                    placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                                />
                            </div>

                            {/* Info Box */}
                            <div className="flex items-start gap-2 bg-slate-800/40 border border-slate-700 rounded-lg px-3 py-2.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#22d3ee" className="mt-0.5 shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#0b1220" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#0b1220" strokeWidth="2" /></svg>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Either a <strong className="text-slate-200 font-medium">resume</strong> or a <strong className="text-slate-200 font-medium">self description</strong> is required to generate a personalized plan.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-8 py-5 border-t border-slate-800 bg-slate-950/40">
                        <span className="text-xs text-slate-500">AI-powered strategy generation &bull; approx 30s</span>
                        <button
                            onClick={handleGenerateReport}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg px-6 py-2.5 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                            Generate my interview strategy
                        </button>
                    </div>
                </div>

                {/* Recent Reports List */}
                {reports.length > 0 && (
                    <section className="mt-10">
                        <h2 className="text-lg font-medium text-white mb-4">My recent interview plans</h2>
                        <ul className="grid sm:grid-cols-2 gap-3">
                            {reports.map(report => (
                                <li
                                    key={report._id}
                                    onClick={() => navigate(`/interview/${report._id}`)}
                                    className="cursor-pointer bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-4 transition-colors hover:border-slate-700"
                                >
                                    <h3 className="text-white font-medium text-sm">{report.title || 'Untitled position'}</h3>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Generated on {new Date(report.createdAt).toLocaleDateString()}
                                    </p>
                                    <p className={`inline-block mt-3 text-xs font-medium px-2.5 py-1 rounded-full border ${scoreStyles(report.matchScore)}`}>
                                        Match score: {report.matchScore}%
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Page Footer */}
                <footer className="flex items-center justify-center gap-6 mt-14 text-xs text-slate-500">
                    <a href="#" className="hover:text-cyan-400 transition-colors">Privacy policy</a>
                    <a href="#" className="hover:text-cyan-400 transition-colors">Terms of service</a>
                    <a href="#" className="hover:text-cyan-400 transition-colors">Help center</a>
                </footer>
            </div>
        </div>
    )
}

export default Home