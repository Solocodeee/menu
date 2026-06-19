// 'use client'

// import { useEffect, useState } from 'react'

// export default function Loader() {
//   const [hidden, setHidden] = useState(false)

//   useEffect(() => {
//     const timer = setTimeout(() => setHidden(true), 1000)
//     return () => clearTimeout(timer)
//   }, [])

//   return (
//     <div className={`loader${hidden ? ' hide' : ''}`} aria-hidden="true">
//       <div className="loader-inner">
//         <div className="loader-logo">STAGE</div>
//         <div className="loader-bar" />
//       </div>
//     </div>
//   )
// }
'use client'

import { useEffect, useState } from 'react'

export default function Loader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (hidden) return null

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-inner">
        <div className="loader-logo">STAGE</div>
        <div className="loader-bar" />
      </div>
    </div>
  )
}