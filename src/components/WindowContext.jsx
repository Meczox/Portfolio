import { createContext, useContext, useState } from 'react'

const Ctx = createContext({ closed: [], close: () => {}, restore: () => {} })

export function WindowProvider({ children }) {
  const [closed, setClosed] = useState([])
  const close = t => setClosed(c => (c.includes(t) ? c : [...c, t]))
  const restore = t => setClosed(c => c.filter(x => x !== t))
  return <Ctx.Provider value={{ closed, close, restore }}>{children}</Ctx.Provider>
}

export const useWindows = () => useContext(Ctx)
