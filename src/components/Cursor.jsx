import { useCursor } from '@/hooks/useCursor'

export default function Cursor() {
  const { cursorRef, dotRef } = useCursor()
  return (
    <>
      <div
        ref={cursorRef}
        style={{
          position:'fixed', width:16, height:16,
          border:'1.5px solid #00ffe0', borderRadius:'50%',
          pointerEvents:'none', zIndex:9999,
          transform:'translate(-50%,-50%)',
          transition:'width .15s, height .15s, border-color .15s',
          left:0, top:0,
        }}
      />
      <div
        ref={dotRef}
        style={{
          position:'fixed', width:4, height:4,
          background:'#ff2d55', borderRadius:'50%',
          pointerEvents:'none', zIndex:9999,
          transform:'translate(-50%,-50%)',
          left:0, top:0,
        }}
      />
    </>
  )
}
