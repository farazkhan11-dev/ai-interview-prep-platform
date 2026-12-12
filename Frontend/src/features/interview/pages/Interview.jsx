import React, { useState, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate, useParams } from 'react-router'

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>) },
    { id: 'behavioral', label: 'Behavioral questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>) },
    { id: 'roadmap', label: 'Road map', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>) },
]

const severityStyles = (severity) => {
    switch (severity) {
        case 'high':
            return 'bg-rose-500/10 text-rose-300 border-rose-500/30'
        case 'medium':
            return 'bg-amber-500/10 text-amber-300 border-amber-500/30'
        default:
            return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
    }
}

const ringColor = (score) =>
    score >= 80 ? '#22d3ee' : score >= 60 ? '#fbbf24' : '#fb7185'

// ── Sub-components
const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-700">
            <div
                className="flex items-center gap-3 px-4 sm:px-5 py-4 cursor-pointer select-none"
                onClick={() => setOpen(o => !o)}
            >
                <span className="shrink-0 w-7 h-7 rounded-full bg-slate-800/70 border border-slate-700 flex items-center justify-center text-xs font-medium text-cyan-400">
                    Q{index + 1}
                </span>
                <p className="flex-1 text-sm sm:text-[15px] text-white leading-snug">{item.question}</p>
                <span className={`shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                </span>
            </div>
            {open && (
                <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-slate-800">
                    <div className="pt-4">
                        <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800/70 text-slate-400 border border-slate-700 mb-2">Intention</span>
                        <p className="text-sm text-slate-400 leading-relaxed">{item.intention}</p>
                    </div>
                    <div>
                        <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-2">Model answer</span>
                        <p className="text-sm text-slate-300 leading-relaxed">{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-4">
        <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                Day {day.day}
            </span>
            <h3 className="text-sm font-medium text-white">{day.focus}</h3>
        </div>
        <ul className="space-y-2">
            {day.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

// ── Main Component 
const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [interviewId])

    if (loading || !report) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#0b1220]">
                <h1 className="text-cyan-400 text-lg font-medium animate-pulse">Loading your interview plan...</h1>
            </main>
        )
    }

    const circumference = 2 * Math.PI * 42
    const offset = circumference - (report.matchScore / 100) * circumference

    return (
        <div className="min-h-screen bg-[#0b1220] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.08),_transparent_60%)] px-4 py-10 sm:py-14">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[220px_1px_1fr_1px_280px] gap-6 lg:gap-8">

                {/* ── Left Nav ── */}
                <nav className="flex lg:flex-col justify-between gap-6">
                    <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible w-full">
                        <p className="hidden lg:block text-[11px] font-medium text-slate-500 uppercase tracking-wide mb-1 px-3">Sections</p>
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveNav(item.id)}
                                className={`flex items-center gap-2.5 shrink-0 lg:w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    activeNav === item.id
                                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                                        : 'text-slate-400 border border-transparent hover:bg-slate-800/50 hover:text-slate-200'
                                }`}
                            >
                                <span className={activeNav === item.id ? 'text-cyan-400' : 'text-slate-500'}>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className="hidden lg:flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-medium rounded-lg px-4 py-2.5 transition-colors"
                    >
                        <svg width="13" height="13" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path></svg>
                        Download resume
                    </button>
                </nav>

                <div className="hidden lg:block bg-slate-800 w-px" />

                {/* ── Center Content ── */}
                <main className="min-w-0">
                    {activeNav === 'technical' && (
                        <section>
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-xl font-semibold text-white">Technical questions</h2>
                                <span className="text-xs text-slate-500">{report.technicalQuestions.length} questions</span>
                            </div>
                            <div className="space-y-3">
                                {report.technicalQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-xl font-semibold text-white">Behavioral questions</h2>
                                <span className="text-xs text-slate-500">{report.behavioralQuestions.length} questions</span>
                            </div>
                            <div className="space-y-3">
                                {report.behavioralQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-xl font-semibold text-white">Preparation road map</h2>
                                <span className="text-xs text-slate-500">{report.preparationPlan.length}-day plan</span>
                            </div>
                            <div className="space-y-3">
                                {report.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}

                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className="lg:hidden w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-medium rounded-lg px-4 py-2.5 mt-8 transition-colors"
                    >
                        Download resume
                    </button>
                </main>

                <div className="hidden lg:block bg-slate-800 w-px" />

                {/* ── Right Sidebar ── */}
                <aside className="space-y-6">

                    {/* Match Score */}
                    <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-6 flex flex-col items-center text-center">
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-4">Match score</p>
                        <div className="relative w-28 h-28">
                            <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
                                <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                                <circle
                                    cx="50" cy="50" r="42" fill="none"
                                    stroke={ringColor(report.matchScore)}
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={offset}
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-semibold text-white">{report.matchScore}</span>
                                <span className="text-sm text-slate-400 ml-0.5 mt-2">%</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 mt-4">Strong match for this role</p>
                    </div>

                    {/* Skill Gaps */}
                    <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-5">
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">Skill gaps</p>
                        <div className="flex flex-wrap gap-2">
                            {report.skillGaps.map((gap, i) => (
                                <span
                                    key={i}
                                    className={`text-xs font-medium px-2.5 py-1 rounded-full border ${severityStyles(gap.severity)}`}
                                >
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    )
}

export default Interview