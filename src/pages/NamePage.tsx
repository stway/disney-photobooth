import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function NamePage(){
  const nav = useNavigate()
  const [name, setName] = useState(localStorage.getItem('username')||'')
  return (
    <div className="min-h-screen bg-doodle flex items-center justify-center p-6" style={{backgroundColor:'#ffc0cb33'}}>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="w-full max-w-xl rounded-2xl bg-white/80 backdrop-blur p-8 shadow-glow">
        <h1 className="text-4xl font-bold text-center" style={{fontFamily:'Great Vibes'}}>Welcome to your Fairy‑tale Photobooth ✨</h1>
        <p className="text-center mt-2 text-gray-700">Enter your name to begin.</p>
        <form className="mt-6" onSubmit={(e)=>{e.preventDefault(); localStorage.setItem('username', name); nav('/studio')}}>
          <input className="w-full rounded-xl border px-4 py-3 text-lg" placeholder="Your name" value={name} onChange={(e)=>setName(e.target.value)} required />
          <button className="mt-4 w-full rounded-xl bg-brand-pink text-white font-semibold py-3 hover:opacity-90 shadow-lg">
            Enter the studio
          </button>
        </form>
        <p className="text-xs text-center mt-4">Logo color: <span className="inline-block rounded px-2 py-0.5" style={{background:'#ffc0cb'}}>Baby Pink</span></p>
      </motion.div>
    </div>
  )
}