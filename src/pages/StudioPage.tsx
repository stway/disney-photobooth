import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ThemeProvider, useAppTheme } from '@/theme/ThemeContext'
import { THEMES } from '@/theme/themes'
import { motion } from 'framer-motion'
import { Camera, LayoutGrid, ImagePlus, PanelRightOpen, PanelRightClose, Settings2, Wand2 } from 'lucide-react'
import Photobooth from '@/sections/Photobooth'
import Polaroid from '@/sections/Polaroid'

export default function StudioPage(){
  return (
    <ThemeProvider>
      <StudioLayout />
    </ThemeProvider>
  )
}

function StudioLayout(){
  const { theme, setThemeByKey } = useAppTheme()
  const username = localStorage.getItem('username') || 'Friend'
  const [tab, setTab] = useState<'photobooth'|'polaroid'>('photobooth')
  const [open, setOpen] = useState(true)

  useEffect(()=>{
    document.body.style.background = theme.palette.bg
  }, [theme])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/60 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="font-bold text-xl" style={{fontFamily: theme.fonts.heading}}>✨ PinkLens</Link>
          <span className="text-sm">Hi, {username}!</span>
          <div className="ml-auto flex items-center gap-2">
            <select className="rounded-xl border px-3 py-2" value={(theme as any).key} onChange={(e)=>setThemeByKey(e.target.value as any)}>
              {THEMES.map(t=> <option key={t.key} value={t.key}>{t.name}</option>)}
            </select>
            <button className="rounded-xl border px-3 py-2" onClick={()=>setOpen(o=>!o)}>{open? <PanelRightClose size={18}/> : <PanelRightOpen size={18}/>} Panel</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 grid grid-cols-12 gap-4">
        <section className="col-span-12 lg:col-span-8">
          <div className="rounded-2xl p-3 bg-white/80 backdrop-blur shadow-glow">
            <div className="flex gap-2 mb-3">
              <button onClick={()=>setTab('photobooth')} className={`rounded-xl px-3 py-2 ${tab==='photobooth'? 'bg-black text-white':'bg-white border'}`}><Camera size={16} className="inline -mt-0.5"/> Photobooth</button>
              <button onClick={()=>setTab('polaroid')} className={`rounded-xl px-3 py-2 ${tab==='polaroid'? 'bg-black text-white':'bg-white border'}`}><LayoutGrid size={16} className="inline -mt-0.5"/> Polaroid</button>
            </div>
            {tab==='photobooth'? <Photobooth/> : <Polaroid/>}
          </div>
        </section>

        {open && (
        <aside className="col-span-12 lg:col-span-4 grid gap-4">
          <ControlCard title="Filters & Adjustments" icon={<Wand2 size={16}/> }>
            <FilterControls />
          </ControlCard>
          <ControlCard title="Frames & Colors" icon={<Settings2 size={16}/> }>
            <FrameControls />
          </ControlCard>
          <ControlCard title="Stickers & Text" icon={<ImagePlus size={16}/> }>
            <StickerControls />
          </ControlCard>
        </aside>
        )}
      </main>
    </div>
  )
}

function ControlCard({title, icon, children}:{title:string, icon:React.ReactNode, children:React.ReactNode}){
  const { theme } = useAppTheme()
  return (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} className="rounded-2xl bg-white/80 backdrop-blur p-4 border shadow">
      <div className="flex items-center gap-2 mb-2" style={{fontFamily: theme.fonts.heading}}>
        {icon}<h3 className="text-lg">{title}</h3>
      </div>
      {children}
    </motion.div>
  )
}

function FilterControls(){
  const [state, setState] = useShared('filters', { brightness:100, contrast:100, saturation:100, sepia:0, blur:0, vignette:0 })
  return (
    <div className="grid gap-3">
      {['brightness','contrast','saturation','sepia','blur','vignette'].map(k=> (
        <label key={k} className="grid text-sm">
          <span className="flex justify-between"><b>{k}</b><i>{(state as any)[k]}</i></span>
          <input type="range" min={0} max={k==='blur'?10: k==='vignette'?100:200} value={(state as any)[k]} onChange={e=>setState({...state, [k]: Number(e.target.value)})}/>
        </label>
      ))}
    </div>
  )
}

function FrameControls(){
  const { theme } = useAppTheme()
  const [state, setState] = useShared('frame', { style:'classic', color: theme.frameDefaults.borderColor, thickness: 12 })
  useEffect(()=>{ setState((s:any)=>({...s, color: theme.frameDefaults.borderColor})) }, [(theme as any).key])
  return (
    <div className="grid gap-3 text-sm">
      <label className="grid">
        <span className="mb-1 font-semibold">Style</span>
        <select value={(state as any).style} onChange={e=>setState({...state, style:(e.target as HTMLSelectElement).value})} className="rounded border px-2 py-1">
          <option value="classic">Classic Polaroid</option>
          <option value="square">Square</option>
          <option value="postcard">Postcard</option>
          <option value="strip">Photo Strip</option>
        </select>
      </label>
      <label className="grid">
        <span className="mb-1 font-semibold">Frame color</span>
        <input type="color" value={(state as any).color} onChange={e=>setState({...state, color:(e.target as HTMLInputElement).value})} />
      </label>
      <label className="grid">
        <span className="mb-1 font-semibold">Thickness</span>
        <input type="range" min={4} max={40} value={(state as any).thickness} onChange={e=>setState({...state, thickness:Number((e.target as HTMLInputElement).value)})}/>
      </label>
    </div>
  )
}

function StickerControls(){
  const { theme } = useAppTheme()
  const [_, setAdd] = useShared('addSticker', { at: Date.now(), emoji:'' })
  const [caption, setCaption] = useShared('caption', { text:'', font:'body' })
  return (
    <div className="grid gap-3 text-sm">
      <div>
        <div className="mb-1 font-semibold">Quick stickers</div>
        <div className="flex flex-wrap gap-2">
          {theme.stickers.map(s=> (
            <button key={s.label} className="px-2 py-1 rounded border bg-white hover:bg-gray-50" onClick={()=>setAdd({at:Date.now(), emoji:s.emoji})}>{s.emoji} {s.label}</button>
          ))}
        </div>
      </div>
      <div className="grid">
        <span className="mb-1 font-semibold">Caption</span>
        <input className="rounded border px-2 py-1" placeholder="Type caption" value={(caption as any).text} onChange={e=>setCaption({...caption, text:(e.target as HTMLInputElement).value})}/>
        <select className="mt-2 rounded border px-2 py-1" value={(caption as any).font} onChange={e=>setCaption({...caption, font:(e.target as HTMLSelectElement).value})}>
          <option value="heading">Theme Heading</option>
          <option value="body">Theme Body</option>
          <option value="typewriter">Typewriter</option>
          <option value="marker">Marker</option>
        </select>
      </div>
    </div>
  )
}

// Shared state helper
function useShared<T>(key:string, initial:T|(()=>T)){
  const read = ()=>{
    const raw = localStorage.getItem('shared:'+key)
    return raw? JSON.parse(raw) as T : (typeof initial==='function'? (initial as any)(): initial)
  }
  const [state, _set] = useState<T>(read)
  useEffect(()=>{
    const on = (e:any)=>{ if(e.detail?.key===key) _set(read()) }
    window.addEventListener('shared-change', on as any)
    return ()=> window.removeEventListener('shared-change', on as any)
  }, [key])
  const setState = (v:any)=>{
    const next = typeof v==='function'? v(state): v
    localStorage.setItem('shared:'+key, JSON.stringify(next))
    _set(next)
    window.dispatchEvent(new CustomEvent('shared-change', { detail:{ key } }))
  }
  return [state, setState] as const
}