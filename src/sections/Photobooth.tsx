import { useEffect, useRef, useState } from 'react'
import { useAppTheme } from '@/theme/ThemeContext'

export default function Photobooth(){
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const { theme } = useAppTheme()
  const [dragOver, setDragOver] = useState(false)

  const filters = JSON.parse(
    localStorage.getItem('shared:filters') ||
      '{"brightness":100,"contrast":100,"saturation":100,"sepia":0,"blur":0,"vignette":0}'
  )

  useEffect(()=>{
    // Try webcam but don't fail the whole section if blocked
    navigator.mediaDevices.getUserMedia?.({ video: true }).then(stream=>{
      if(videoRef.current){
        videoRef.current.srcObject = stream
        videoRef.current.play().catch(()=>{})
      }
    }).catch(()=>{})
    return ()=>{
      const s = videoRef.current?.srcObject as MediaStream|undefined
      s?.getTracks().forEach(t=>t.stop())
    }
  },[])

  const capture = ()=>{
    const v = videoRef.current
    const c = canvasRef.current
    if(!v || !c) return
    c.width = v.videoWidth || 1080
    c.height = v.videoHeight || 1440
    const ctx = c.getContext('2d')!
    ctx.filter = cssToCanvasFilter(filters)
    if(v.readyState >= 2){
      ctx.drawImage(v, 0, 0, c.width, c.height)
    }
    if(filters.vignette>0){ drawVignette(ctx, c.width, c.height, filters.vignette/100) }
    pushToGallery(c.toDataURL('image/png'))
    alert('Captured to gallery! Switch to Polaroid to compose.')
  }

  // ---- NEW: import from device ----
  const openPicker = ()=> fileRef.current?.click()

  const onPick: React.ChangeEventHandler<HTMLInputElement> = async (e)=>{
    if(!e.target.files?.length) return
    await importFiles(Array.from(e.target.files))
    e.target.value = '' // reset so picking the same file again re-triggers
  }

  const onDrop: React.DragEventHandler<HTMLDivElement> = async (e)=>{
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files || []).filter(f=>f.type.startsWith('image/'))
    if(files.length) await importFiles(files)
  }

  const importFiles = async (files: File[])=>{
    // Read images as Data URLs and push to gallery (newest first)
    const urls = await Promise.all(files.map(f => readAsDataURL(f)))
    const gal: string[] = JSON.parse(localStorage.getItem('gallery')||'[]')
    // Put newest first, limit to a reasonable size (e.g., keep last 100)
    const next = [...urls.reverse(), ...gal].slice(0, 100)
    localStorage.setItem('gallery', JSON.stringify(next))
    alert(`${urls.length} photo${urls.length>1?'s':''} imported to gallery! Open Polaroid to use them.`)
  }

  return (
    <div className="grid gap-3">
      {/* Webcam preview (if available) */}
      <div className="rounded-xl overflow-hidden border relative">
        <video ref={videoRef} className="w-full" style={{ filter: theme.filterCss }} playsInline muted/>
        <div className="absolute inset-0 pointer-events-none" style={{ filter: cssFilterString(filters) }} />
      </div>

      {/* Import + Capture controls */}
      <div className="flex flex-wrap gap-2">
        <button onClick={capture} className="rounded-xl bg-black text-white px-4 py-2">Capture</button>
        <button onClick={openPicker} className="rounded-xl border px-4 py-2">Import from device</button>
        <a className="rounded-xl border px-4 py-2" href="#gallery">Open Gallery</a>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          capture="environment"
          className="hidden"
          onChange={onPick}
        />
      </div>

      {/* Drag & drop zone */}
      <div
        onDragOver={(e)=>{e.preventDefault(); setDragOver(true)}}
        onDragLeave={()=>setDragOver(false)}
        onDrop={onDrop}
        className={`rounded-xl border border-dashed p-6 text-center transition ${
          dragOver ? 'bg-black/5' : 'bg-white/60'
        }`}
      >
        <p className="text-sm">Drag & drop photos here to import, or click “Import from device”.</p>
      </div>

      <canvas ref={canvasRef} className="hidden"/>
    </div>
  )
}

// helpers
function cssFilterString(f:any){
  return `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%) sepia(${f.sepia}%) blur(${f.blur}px)`
}
function cssToCanvasFilter(f:any){
  return `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%) sepia(${f.sepia}%) blur(${f.blur}px)`
}
function drawVignette(ctx:CanvasRenderingContext2D, w:number, h:number, power:number){
  const grd = ctx.createRadialGradient(w/2, h/2, Math.min(w,h)*0.1, w/2, h/2, Math.max(w,h)/1.2)
  grd.addColorStop(0, 'rgba(0,0,0,0)')
  grd.addColorStop(1, `rgba(0,0,0,${0.6*power})`)
  ctx.fillStyle = grd
  ctx.fillRect(0,0,w,h)
}
function readAsDataURL(file: File){
  return new Promise<string>((res, rej)=>{
    const fr = new FileReader()
    fr.onload = ()=> res(String(fr.result))
    fr.onerror = rej
    fr.readAsDataURL(file)
  })
}
function pushToGallery(url: string){
  const gal = JSON.parse(localStorage.getItem('gallery')||'[]')
  gal.unshift(url)
  localStorage.setItem('gallery', JSON.stringify(gal))
}
