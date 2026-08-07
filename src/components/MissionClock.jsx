import { useEffect, useState } from 'react'

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function MissionClock() {
  const [label, setLabel] = useState('T+00:00:00')

  useEffect(() => {
    const start = new Date()
    function tick() {
      const diff = Math.floor((new Date() - start) / 1000)
      const hh = Math.floor(diff / 3600)
      const mm = Math.floor((diff % 3600) / 60)
      const ss = diff % 60
      setLabel(`T+${pad(hh)}:${pad(mm)}:${pad(ss)}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return <span>{label}</span>
}
