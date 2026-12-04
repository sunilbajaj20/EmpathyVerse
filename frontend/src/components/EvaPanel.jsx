import { useState } from 'react'
import { Sparkles, Send, Bot, LoaderCircle } from 'lucide-react'
import { askEVA } from '../services/api'

export default function EvaPanel({ mission, choice, prompt = 'What might the other person be feeling right now?' }) {
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState('Let’s look at this from another point of view. There may be feelings and experiences we cannot see on the screen.')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('demo')

  async function send(text = message) {
    if (!text.trim() || loading) return
    setLoading(true)
    const result = await askEVA({ missionTitle: mission.title, missionContext: mission.description, choiceLabel: choice?.label || '', choiceOutcome: choice?.outcome || '', prompt, studentMessage: text })
    setReply(result.reply)
    setMode(result.mode)
    setMessage('')
    setLoading(false)
  }

  return <section className="eva-panel">
    <div className="eva-head"><div className="eva-avatar"><Sparkles size={20}/></div><div><strong>Meet EVA</strong><span>Your empathy companion</span></div><span className="ai-pill">AI GUIDE</span></div>
    <div className="eva-message"><div className="eva-mini"><Bot size={15}/></div><p>{reply}</p></div>
    <div className="eva-prompt">{prompt}</div>
    <div className="suggestions"><button onClick={() => send('Why might someone feel this way?')}>Why might they feel this way?</button><button onClick={() => send('What could I do to help?')}>How could I help?</button></div>
    <form className="eva-input" onSubmit={e => { e.preventDefault(); send() }}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Think out loud with EVA…" maxLength={500}/><button aria-label="Send to EVA" disabled={!message.trim() || loading}>{loading ? <LoaderCircle className="spin" size={18}/> : <Send size={17}/>}</button></form>
    <span className="mode-note">{mode === 'live' ? 'EVA is connected' : 'Demo responses · Add a Groq key to enable live AI'}</span>
  </section>
}
