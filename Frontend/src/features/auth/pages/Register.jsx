import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading, handleRegister } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleRegister({ username, email, password })
        navigate("/")
    }

    if (loading) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#0b1220]">
                <h1 className="text-cyan-400 text-lg font-medium animate-pulse">Loading.......</h1>
            </main>
        )
    }

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#0b1220] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.08),_transparent_60%)]">
            <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/5 p-8 sm:p-10">
                <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-8 text-center">Register</h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="username" className="text-sm text-slate-400">Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm text-slate-400">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className="text-sm text-slate-400">Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter password"
                            className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                        />
                    </div>

                    <button className="w-full mt-2 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg py-2.5 transition-colors">
                        Register
                    </button>
                </form>

                <p className="text-sm text-slate-400 text-center mt-6">
                    Already have an account?{' '}
                    <Link to={"/login"} className="text-cyan-400 hover:text-cyan-300 font-medium">
                        Login
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Register