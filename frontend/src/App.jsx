import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Award, Check, ChevronRight, Clock3, Compass, Heart, LockKeyhole, MessageCircle, RotateCcw, Sparkles, Star, Trophy, Zap, ShieldCheck, Send, LoaderCircle, BookOpen, Target } from 'lucide-react'
import AICompanion from './components/AICompanion'
import { levels } from './data/levels'
import { evaluateChoice } from './services/api'
import './styles.css'
import firstImpressionArt from './assets/level-first-impression.png'
import behindScreenArt from './assets/level-behind-screen.png'
import truthTrapArt from './assets/level-truth-trap.png'
import digitalShadowArt from './assets/level-digital-shadow.png'

const freshProgress = () => ({ xp:0, completed:[], unlocked:[1], badges:[] })
function Brand(){return <div className="brand"><span className="brand-mark"><Sparkles size={18}/></span>empathy<span>verse</span></div>}
function Header({onHome,xp,active,onNavigate}){return <header className="topbar"><button className="brand-button" onClick={onHome}><Brand/></button><nav className="main-nav" aria-label="Main navigation"><button className={active==='journey'?'active':''} onClick={()=>onNavigate('map')}><Compass size={15}/> My Journey</button><button className={active==='companion'?'active':''} onClick={()=>onNavigate('companion')}><Heart size={15}/> AI Companion</button></nav><div className="top-pill"><Zap size={14}/> {xp} XP</div></header>}

function StoryArt({type='school'}){
  const artwork={school:firstImpressionArt,friends:firstImpressionArt,chat:behindScreenArt,reflect:digitalShadowArt,news:truthTrapArt}
  const labels={school:'Classmates welcoming a new student',friends:'Friends including a classmate',chat:'A friend supporting someone upset online',reflect:'A student thinking about online privacy',news:'Students checking information together'}
  return <div className="story-art story-image"><img src={artwork[type]||firstImpressionArt} alt={labels[type]||'EmpathyVerse story illustration'} /></div>
}

export default function App(){
  const [screen,setScreen]=useState('map')
  const [progress,setProgress]=useState(freshProgress)
  const [levelId,setLevelId]=useState(1)
  const [sceneIndex,setSceneIndex]=useState(0)
  const [answers,setAnswers]=useState({})
  const [challengeAnswer,setChallengeAnswer]=useState(null)
  const [challengeChecked,setChallengeChecked]=useState(false)
  const [aiFeedback,setAiFeedback]=useState(null)
  const [aiLoading,setAiLoading]=useState(false)
  const [mastery,setMastery]=useState(null)

  const level=useMemo(()=>levels.find(x=>x.id===levelId)||levels[0],[levelId])
  const scene=level.scenes[sceneIndex]
  const decisionScenes=level.scenes.filter(s=>s.type==='decision')
  const decisionScore=decisionScenes.reduce((sum,s)=>sum+(s.choices.find(c=>c.id===answers[level.scenes.indexOf(s)])?.quality||0),0)
  const maxDecisionScore=decisionScenes.reduce((sum,s)=>sum+Math.max(...s.choices.map(c=>c.quality)),0)
  const decisionDone=decisionScenes.every(s=>Boolean(answers[level.scenes.indexOf(s)]))
  const challengeScene=level.scenes.find(s=>s.type==='challenge')
  const challengeComplete=Boolean(challengeScene && challengeChecked && challengeAnswer===challengeScene.answer)
  const percent=Math.round(((sceneIndex+1)/level.scenes.length)*100)

  function beginLevel(id){
    const target=levels.find(x=>x.id===id)
    if(!target||!progress.unlocked.includes(id))return
    setLevelId(id);setSceneIndex(0);setAnswers({});setChallengeAnswer(null);setChallengeChecked(false);setAiFeedback(null);setMastery(null);setScreen('level')
  }
  function goHome(){setScreen('map')}
  function choose(id){setAnswers(p=>({...p,[sceneIndex]:id}));setAiFeedback(null)}
  async function evaluateSelected(){
    const selected=scene.choices.find(c=>c.id===answers[sceneIndex])
    if(!selected||aiLoading)return
    setAiLoading(true)
    const result=await evaluateChoice({levelTitle:level.title,sceneTitle:scene.title,situation:scene.narration,choice:selected.label,learningObjective:level.objective,fallbackFeedback:selected.feedback,fallbackReflection:selected.impact})
    setAiFeedback(result);setAiLoading(false)
  }
  function checkChallenge(){if(challengeAnswer!==null)setChallengeChecked(true)}
  function nextScene(){
    if(scene.type==='decision'&&!answers[sceneIndex])return
    if(scene.type==='challenge'&&!challengeComplete)return
    if(sceneIndex<level.scenes.length-1){setSceneIndex(i=>i+1);setAiFeedback(null);setChallengeAnswer(null);setChallengeChecked(false)}
    else finishLevel()
  }
  function finishLevel(){
    const ratio=maxDecisionScore?decisionScore/maxDecisionScore:0
    const passed=ratio>=0.6&&decisionDone&&challengeComplete
    const earned=passed?level.xp:Math.round(level.xp*0.25)
    setMastery({passed,score:Math.round(ratio*100),earned})
    setProgress(prev=>{
      const already=prev.completed.includes(level.id)
      const completed=passed&&!already?[...prev.completed,level.id]:prev.completed
      const unlocked=passed?[...new Set([...prev.unlocked,Math.min(level.id+1,levels.length)])]:prev.unlocked
      const badges=passed?[...new Set([...prev.badges,level.badge])]:prev.badges
      return {xp:prev.xp+(already?0:earned),completed,unlocked,badges}
    })
    setScreen('complete')
  }
  const selected=scene.type==='decision'?scene.choices.find(c=>c.id===answers[sceneIndex]):null
  const canContinue=scene.type==='decision'?Boolean(selected):scene.type==='challenge'?challengeComplete:true

  return <div className="app-shell">
    <Header onHome={()=>setScreen('map')} xp={progress.xp} active={screen==='companion'?'companion':'journey'} onNavigate={setScreen}/>
    {screen==='welcome'&&<main className="welcome-page"><div className="welcome-copy"><div className="eyebrow"><span>✳</span> A DIGITAL WORLD WITH MORE HEART</div><h1>Every choice<br/>builds <em>empathy.</em></h1><p className="welcome-desc">Step into illustrated adventures, meet characters, make brave choices and see how your actions shape the story. Learn by experiencing—not memorising.</p><button className="primary-btn" onClick={()=>setScreen('map')}>Start your journey <ArrowRight size={18}/></button><div className="welcome-foot"><span><ShieldCheck size={15}/> Made for curious minds</span><span><Clock3 size={15}/> Story missions</span></div></div><div className="welcome-visual"><div className="welcome-orbit orbit-a"/><div className="welcome-orbit orbit-b"/><div className="welcome-feature-card"><span>LEVEL 01 · STARTER</span><StoryArt type="school"/><strong>The First Impression</strong><small>A new student. A small moment. A chance to include.</small></div><div className="welcome-float float-heart"><Heart fill="currentColor" size={18}/></div><div className="welcome-float float-star"><Sparkles size={19}/></div></div><div className="welcome-bottom"><span>THINK KINDLY · SHARE WISELY · STAY CURIOUS</span><span>YOUR JOURNEY STARTS HERE ↓</span></div></main>}

    {screen==='map'&&<main className="page-wrap map-page dashboard-page">
      <section className="dashboard-metrics">
        <div className="dashboard-title"><span className="eyebrow">YOUR EMPATHY JOURNEY</span><h1>Choose your next <em>adventure.</em></h1></div>
        <div className="metric-card"><span className="metric-icon"><Trophy size={17}/></span><div><strong>{progress.xp}</strong><small>XP EARNED</small></div></div>
        <div className="metric-card"><span className="metric-icon cyan"><Compass size={17}/></span><div><strong>{progress.completed.length}/{levels.length}</strong><small>LEVELS COMPLETED</small></div></div>
        <div className="metric-card"><span className="metric-icon gold"><Award size={17}/></span><div><strong>{progress.badges.length}</strong><small>BADGES EARNED</small></div></div>
      </section>
      <div className="map-section-title"><div><span className="eyebrow">THE ADVENTURES</span><h2>Explore the levels</h2></div><span className="map-note">Complete each adventure to unlock the next</span></div>
      <div className="level-list">{levels.map((item,index)=>{const unlocked=progress.unlocked.includes(item.id),done=progress.completed.includes(item.id);return <article className={`level-card ${unlocked?'available':'locked'} ${done?'mastered':''}`} key={item.id}><div className="level-number">{done?<Check size={20}/>:String(item.id).padStart(2,'0')}</div><div className="level-art-mini"><StoryArt type={['school','chat','news','reflect'][index]}/></div><div className="level-copy"><div className="level-meta"><span>{item.topic}</span><span>·</span><span>{item.difficulty}</span></div><h3>{item.title}</h3><p>{item.subtitle}</p><div className="level-foot"><span><Clock3 size={13}/> {item.duration}</span><span><Zap size={13}/> {item.xp} XP</span>{done&&<span className="mastered-label"><Award size={13}/> Completed</span>}</div></div><div className="level-action">{unlocked?<button className={done?'secondary-btn':'primary-btn'} onClick={()=>beginLevel(item.id)}>{done?'Replay level':'Start adventure'} <ArrowRight size={16}/></button>:<span className="locked-label"><LockKeyhole size={16}/> Locked</span>}</div></article>})}</div>

    </main>}

    {screen==='companion'&&<main className="page-wrap companion-page"><AICompanion/></main>}

    {screen==='level'&&scene&&<main className="page-wrap level-page">
      <div className="level-toolbar"><button className="back-btn" onClick={goHome}><ArrowLeft size={16}/> Level path</button><div className="level-progress"><span>LEVEL {String(level.id).padStart(2,'0')}</span><div className="progress-track"><i style={{width:`${percent}%`}}/></div><span>{sceneIndex+1}/{level.scenes.length}</span></div><span className="topic-pill">{level.topic}</span></div>
      <div className="level-heading"><div><div className="eyebrow">{scene.eyebrow}</div><h1>{level.title}</h1></div><span className="scene-count">STEP {String(sceneIndex+1).padStart(2,'0')}</span></div>
      <div className="game-layout"><section className="scene-card" key={`${level.id}-${sceneIndex}`}>
        <div className="chapter-progress">{level.scenes.map((s,i)=><i key={i} className={i<sceneIndex?'visited':i===sceneIndex?'current':''}/>)}</div>
        <div className="scene-copy"><span className="story-label"><BookOpen size={13}/> STORY</span><h2>{scene.title}</h2><p>{scene.narration}</p></div>
        <StoryArt type={scene.art} stage={sceneIndex}/>
        {scene.panels&&<div className="comic-dialogue">{scene.panels.map((p,i)=><div className={`dialogue-row ${p.side==='right'?'right':''}`} key={i} style={{animationDelay:`${i*.22}s`}}><span>{p.speaker}</span><div>{p.text}</div></div>)}</div>}
        {scene.learning&&<div className="learning-caption"><Sparkles size={16}/><span>{scene.learning}</span></div>}
        {scene.type==='decision'&&<div className="decision-section"><div className="section-kicker"><span><MessageCircle size={14}/> YOUR DECISION</span><small>Choose the response you think is most thoughtful.</small></div><h3>{scene.question}</h3><div className="decision-options">{scene.choices.map((c,i)=><button className={`decision-option ${answers[sceneIndex]===c.id?'selected':''}`} key={c.id} onClick={()=>choose(c.id)}><span className="option-letter">{String.fromCharCode(65+i)}</span><span><strong>{c.label}</strong><small>{c.hint}</small></span><span className="option-check">{answers[sceneIndex]===c.id&&<Check size={16}/>}</span></button>)}</div>{selected&&<div className="choice-feedback"><div className="feedback-heading"><Sparkles size={15}/> YOUR CHOICE SHAPES THE STORY</div><p>{selected.feedback}</p><small>{selected.impact}</small><button className="text-btn" onClick={evaluateSelected} disabled={aiLoading}>{aiLoading?'EVA is thinking…':'Ask EVA for a story insight'} <ArrowRight size={14}/></button>{aiFeedback&&<div className="ai-insight"><span>{aiFeedback.mode==='live'?'EVA · AI INSIGHT':'EVA · STORY INSIGHT'}</span><p>{aiFeedback.feedback}</p></div>}</div>}</div>}


        {scene.type==='challenge'&&<div className="challenge-section"><div className="section-kicker"><span><Trophy size={14}/> MINI MISSION</span><small>One quick activity</small></div><h3>{scene.question}</h3><div className="decision-options">{scene.options.map((o,i)=><button key={i} className={`decision-option ${challengeAnswer===i?'selected':''} ${challengeChecked&&i===scene.answer?'correct':''} ${challengeChecked&&challengeAnswer===i&&i!==scene.answer?'incorrect':''}`} onClick={()=>{setChallengeAnswer(i);setChallengeChecked(false)}}><span className="option-letter">{String.fromCharCode(65+i)}</span><strong>{o}</strong>{challengeChecked&&i===scene.answer&&<Check size={16}/>}</button>)}</div>{challengeChecked&&<div className={`challenge-explanation ${challengeComplete?'good':'retry'}`}><strong>{challengeComplete?'Challenge cleared!':'Almost there. Try again.'}</strong><p>{scene.explanation}</p></div>}<button className="secondary-btn" disabled={challengeAnswer===null} onClick={checkChallenge}>{challengeChecked?'Check another answer':'Lock in answer'}</button></div>}
      </section>
      </div>
      <div className="scene-navigation"><button className="text-btn" onClick={()=>{if(sceneIndex>0){setSceneIndex(i=>i-1);setAiFeedback(null)}}} disabled={sceneIndex===0}><ArrowLeft size={15}/> Previous</button><div><small>{canContinue?'You can continue':'Choose an answer to continue'}</small><button className="primary-btn" onClick={nextScene} disabled={!canContinue}>{sceneIndex===level.scenes.length-1?'Finish adventure':'Continue'} <ArrowRight size={17}/></button></div></div>
    </main>}

    {screen==='complete'&&mastery&&<main className="page-wrap complete-page"><div className="complete-confetti">✳　✦　✧　✳　✦</div><div className="complete-medal"><Trophy size={34}/></div><div className="eyebrow">LEVEL {String(level.id).padStart(2,'0')} · COMPLETE</div><h1>{mastery.passed?'Adventure complete!':'One more try!'}</h1><p className="complete-sub">{mastery.passed?`You earned the ${level.badge} badge. Great work!`:'Choose a thoughtful response and try the mini mission again.'}</p><div className="mastery-results"><div><strong>+{mastery.earned}</strong><span>XP earned</span></div><div><strong>{progress.completed.length}/{levels.length}</strong><span>Adventures complete</span></div></div><div className="takeaway-card"><span className="eyebrow">WHAT YOU LEARNED</span><p>{level.objective}</p></div><div className="complete-actions">{mastery.passed&&level.id<levels.length?<button className="primary-btn" onClick={()=>beginLevel(level.id+1)}>Start Level {level.id+1} <ArrowRight size={17}/></button>:<button className="primary-btn" onClick={goHome}>{mastery.passed?'Back to adventures':'Try this adventure again'} <ArrowRight size={17}/></button>}</div></main>}
    <footer className="site-footer"><span>© EMPATHYVERSE</span><span>THINK KINDLY · SHARE WISELY · STAY CURIOUS</span><span>MADE FOR A MORE THOUGHTFUL INTERNET ✳</span></footer>
  </div>
}
