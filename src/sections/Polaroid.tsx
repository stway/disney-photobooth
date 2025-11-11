import { useEffect, useRef, useState } from 'react'
import { Stage, Layer, Image as KImage, Rect, Text, Group } from 'react-konva'
import useImage from 'use-image'
import { useAppTheme } from '@/theme/ThemeContext'

export default function Polaroid(){
  const gallery: string[] = JSON.parse(localStorage.getItem('gallery')||'[]')
  const [current, setCurrent] = useState<string | null>(gallery[0]||null)
  const frame = JSON.parse(localStorage.getItem('shared:frame')||'{"style":"classic","color":"#ccc","thickness":12}')
  const caption = JSON.parse(localStorage.getItem('shared:caption')||'{"text":"","font":"body"}')
  const { theme } = useAppTheme()

  useEffect(()=>{ if(!current && gallery[0]) setCurrent(gallery[0]) }, [gallery.length])

  return (
    <div className="grid lg:grid-cols-3 gap-4" id="gallery">
      <div className="lg:col-span-2 rounded-xl bg-white/80 p-3 border">
        <CanvasPolaroid src={current} frame={frame} caption={caption} onExport={(url)=>{
          const a = document.createElement('a'); a.href=url; a.download='polaroid.png'; a.click()
        }} />
      </div>
      <div className="rounded-xl bg-white/80 p-3 border max-h-[70vh] overflow-auto">
        <div className="grid grid-cols-3 gap-2">
          {gallery.map((g,i)=> (
            <button key={i} className={`polaroid ${current===g?'ring-2 ring-black':''}`} onClick={()=>setCurrent(g)}>
              <img src={g} className="w-full h-24 object-cover rounded"/>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function CanvasPolaroid({src, frame, caption, onExport}:{src:string|null, frame:any, caption:any, onExport:(url:string)=>void}){
  const { theme } = useAppTheme()
  const [image] = useImage(src||'')
  const stageRef = useRef<any>(null)
  const [stickEvt, setStickEvt] = useState<any>(null)
  const [stickers, setStickers] = useState<{id:number, emoji:string, x:number, y:number, scale:number}[]>([])

  useEffect(()=>{
    const on = (e:any)=>{ if(e.detail?.key==='addSticker') setStickEvt(JSON.parse(localStorage.getItem('shared:addSticker')||'{}')) }
    window.addEventListener('shared-change', on as any)
    return ()=> window.removeEventListener('shared-change', on as any)
  }, [])

  useEffect(()=>{
    if(stickEvt?.emoji){ setStickers(s=> [...s, { id: Date.now(), emoji: stickEvt.emoji, x: 60, y: 60, scale: 1 }]) }
  }, [stickEvt?.at])

  const width = 720; const height = 900
  const innerPad = 20

  const exportPNG = ()=>{
    const dataURL = stageRef.current.toDataURL({ mimeType: 'image/png', pixelRatio: 2 })
    onExport(dataURL)
  }

  const captionFont = caption.font==='heading'? theme.fonts.heading : caption.font==='typewriter' ? '"Courier New", monospace' : caption.font==='marker' ? '"Permanent Marker", cursive' : theme.fonts.body

  return (
    <div>
      <Stage width={width} height={height} ref={stageRef} className="mx-auto block bg-white rounded-xl" style={{ boxShadow: '0 15px 40px rgba(0,0,0,.15)' }}>
        <Layer>
          <Rect x={0} y={0} width={width} height={height} fill={frame.color} cornerRadius={16} />
          <Group x={frame.thickness} y={frame.thickness}>
            <Rect width={width - frame.thickness*2} height={height - frame.thickness*2 - 100} fill="#fff" cornerRadius={8} />
          </Group>
          {image && (
            <KImage
              image={image}
              x={frame.thickness + innerPad}
              y={frame.thickness + innerPad}
              width={width - (frame.thickness+innerPad)*2}
              height={height - (frame.thickness+innerPad)*2 - 120}
            />
          )}
          {stickers.map(s=> (
            <Text key={s.id} text={s.emoji} fontSize={48*s.scale} x={s.x} y={s.y}
              draggable onDragEnd={e=>{ const {x,y}=e.target.position(); setStickers(prev=> prev.map(p=> p.id===s.id? {...p, x,y}:p)) }} />
          ))}
          <Text
            text={caption.text}
            x={frame.thickness}
            y={height - frame.thickness - 84}
            width={width - frame.thickness*2}
            height={64}
            align="center"
            verticalAlign="middle"
            fontSize={28}
            fontStyle="bold"
            fill={theme.palette.fg}
            fontFamily={captionFont}
          />
        </Layer>
      </Stage>

      <div className="flex gap-2 mt-3">
        <button onClick={exportPNG} className="rounded-xl bg-black text-white px-4 py-2">Download PNG</button>
      </div>
    </div>
  )
}