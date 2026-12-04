import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, LoaderCircle, RotateCcw, UserRound } from 'lucide-react'
import { chatWithEVA } from '../services/api'

const starters = [
  'I feel left out by my friends',
  'Someone was unkind to me online',
  'I had an argument with my friend',
  'How can I support someone who is upset?'
]
const welcome = {
  role: 'assistant',
  content: "Hi, I'm EVA 💜 I'm glad you're here. You can ask me a question or tell me about something that's on your mind. I'll listen and help you think it through — one step at a time."
}

export default function AICompanion() {
  const [messages, setMessages] = useState([welcome])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  async function sendMessage(value = draft) {
    const content = value.trim()
    if (!content || loading) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setDraft('')
    setLoading(true)
    try {
      const result = await chatWithEVA(next.slice(-12))
      setMessages(current => [...current, { role: 'assistant', content: result.reply }])
      setMode(result.mode)
    } catch {
      setMessages(current => [...current, { role: 'assistant', content: "I'm having a little trouble replying right now. You can try again in a moment, or talk to a trusted adult if something feels urgent or unsafe." }])
      setMode('offline')
    } finally {
      setLoading(false)
    }
  }

  function resetChat() {
    setMessages([welcome])
    setMode('')
    setDraft('')
  }

  return <section className="eva-chat-layout">
    <section className="eva-chat-card" aria-label="Chat with EVA">
      <header className="eva-chat-header"><div className="eva-chat-avatar"><Sparkles size={19}/></div><div><strong>EVA</strong><span><i/> Your empathy companion</span></div><button className="eva-reset" onClick={resetChat} title="Start a new conversation" aria-label="Start a new conversation"><RotateCcw size={15}/></button></header>
      <div className="eva-messages" aria-live="polite">
        {messages.map((message, index) => <div className={`eva-message-row ${message.role}`} key={`${index}-${message.role}`}>
          <span className="eva-message-avatar">{message.role === 'assistant' ? <Sparkles size={14}/> : <UserRound size={14}/>}</span>
          <div className="eva-message-bubble">{message.content}</div>
        </div>)}
        {loading && <div className="eva-message-row assistant"><span className="eva-message-avatar"><Sparkles size={14}/></span><div className="eva-message-bubble eva-typing"><i/><i/><i/> EVA is thinking</div></div>}
        <div ref={bottomRef}/>
      </div>
      {messages.length === 1 && <div className="eva-starters"><span>Not sure where to start?</span><div>{starters.map(item => <button key={item} onClick={() => sendMessage(item)}>{item}</button>)}</div></div>}
      <form className="eva-chat-composer" onSubmit={event => { event.preventDefault(); sendMessage() }}><input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Write what's on your mind…" maxLength={1000} aria-label="Message EVA"/><button type="submit" disabled={!draft.trim() || loading} aria-label="Send message">{loading ? <LoaderCircle className="spin" size={18}/> : <Send size={17}/>}</button></form>
      <div className="eva-chat-foot"><span>{mode === 'live' ? 'EVA is ready to listen' : mode === 'demo' ? 'EVA is in demo mode — add your Groq key for live replies' : 'EVA can make mistakes. A trusted adult can help with serious concerns.'}</span><span>{draft.length}/1000</span></div>
      <p className="eva-trusted-adult">If someone is hurting you, threatening you, asking you to keep an unsafe secret, or you feel in danger, please tell a trusted adult such as a parent, teacher or school counsellor. EVA is an AI learning companion, not an emergency service or counsellor.</p>
    </section>
  </section>
}
