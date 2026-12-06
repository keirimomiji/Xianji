import { StrictMode, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion, AnimatePresence } from 'motion/react'
import { hardware, media, milestones, research, replay, stages } from './data'
import './style.css'

const paths: Record<string, ReactNode> = {
  spark: <path d="M12 2c.7 6.8 3.2 9.3 10 10-6.8.7-9.3 3.2-10 10-.7-6.8-3.2-9.3-10-10 6.8-.7 9.3-3.2 10-10Z"/>,
  capture: <><path d="M8 3H4a1 1 0 0 0-1 1v4m13-5h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4m13-5v4a1 1 0 0 1-1 1h-4"/><circle cx="12" cy="12" r="3"/></>,
  pulse: <path d="M2 12h5l3-7 4 14 3-7h5"/>,
  eye: <><path d="M2 12s3.3-6 10-6 10 6 10 6-3.3 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  nodes: <><circle cx="5" cy="12" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="m7 11 9-5M7 13l9 5"/></>,
  source: <><path d="M9 19c-4 1-4-2-6-2m12 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6-1.4 6-6A4.8 4.8 0 0 0 18.8 5a4.5 4.5 0 0 0-.1-3.5S17.5 1 15 2.8a13 13 0 0 0-6 0C6.5 1 5.3 1.5 5.3 1.5A4.5 4.5 0 0 0 5.2 5 4.8 4.8 0 0 0 4 8.5c0 4.6 3 5.7 6 6a3.4 3.4 0 0 0-1 2.6V21"/></>,
  play: <path d="m9 5 11 7-11 7Z"/>,
  pause: <path d="M9 5v14m6-14v14"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  terminal: <path d="m4 6 6 6-6 6m9 0h7"/>,
  shield: <path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
const sections = ['Overview', 'Technology', 'Intelligence', 'Research', 'Roadmap']
const anchor = (name: string) => name.toLowerCase().replaceAll(' ', '-')
const clock = (seconds: number) => '00:' + String(Math.floor(seconds)).padStart(2, '0')
const sourceUrl = (import.meta.env.VITE_REPOSITORY_URL as string | undefined) || 'https://github.com/keirimomiji/Xianji'
const introWasSeen = () => { try { return sessionStorage.getItem('xianji-intro') !== null } catch { return false } }

function Starfield() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current!
    const context = element.getContext('2d')
    if (!context) return
    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
    const small = matchMedia('(max-width: 700px)')
    const count = small.matches ? 105 : 210
    const stars = Array.from({length: count}, () => [Math.random(), Math.random(), Math.random(), Math.random()])
    let width = 0, height = 0, px = 0, py = 0, targetX = 0, targetY = 0, scroll = 0, frame = 0, last = 0
    const draw = (time: number) => {
      if (time - last < (small.matches ? 31 : 15) && frame) {
        frame = requestAnimationFrame(draw)
        return
      }
      last = time
      px += (targetX - px) * .08
      py += (targetY - py) * .08
      context.clearRect(0, 0, width, height)
      for (const [x, y, depth, phase] of stars) {
        const a = .22 + depth * .45 + Math.sin(time / 900 + phase * 20) * .16
        context.fillStyle = 'rgba(' + (phase < .45 ? '177,164,242' : '163,206,245') + ',' + a + ')'
        const sy = ((y * height + py * depth - scroll * depth * .08) % height + height) % height
        const sx = ((x * width + px * depth) % width + width) % width
        const size = .6 + depth * 1.25
        context.fillRect(sx, sy, size, size)
      }
      const progress = (time % 17000) / 1100
      if (progress < 1 && !motionPreference.matches) {
        const x = width * (.74 + progress * .22), y = height * (.10 + progress * .25)
        const trail = context.createLinearGradient(x - 85, y - 46, x, y)
        trail.addColorStop(0, '#d7d8ff00')
        trail.addColorStop(1, 'rgba(204,222,255,' + Math.sin(progress * Math.PI) * .72 + ')')
        context.strokeStyle = trail
        context.beginPath()
        context.moveTo(x - 85, y - 46)
        context.lineTo(x, y)
        context.stroke()
      }
      frame = !motionPreference.matches && !document.hidden ? requestAnimationFrame(draw) : 0
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = 0
      width = element.clientWidth
      height = element.clientHeight
      const scale = Math.min(devicePixelRatio, 1.5)
      element.width = width * scale
      element.height = height * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      draw(performance.now())
    }
    const move = (event: PointerEvent) => {
      targetX = (event.clientX / width - .5) * 27
      targetY = (event.clientY / height - .5) * 20
      document.documentElement.style.setProperty('--cursor-x', event.clientX + 'px')
      document.documentElement.style.setProperty('--cursor-y', event.clientY + 'px')
    }
    const onScroll = () => { scroll = window.scrollY }
    refresh()
    window.addEventListener('resize', refresh)
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', onScroll, {passive: true})
    document.addEventListener('visibilitychange', refresh)
    motionPreference.addEventListener('change', refresh)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', refresh)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', refresh)
      motionPreference.removeEventListener('change', refresh)
    }
  }, [])
  return <div className="cosmos" aria-hidden="true"><div className="nebula"/><canvas ref={canvas}/></div>
}
function SectionTitle({label, title, children}: {label: string; title: string; children: ReactNode}) {
  return <motion.header className="section-heading" initial={{opacity:.55,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}}>
    <p className="eyebrow">{label}</p><h2>{title}</h2><p className="lede">{children}</p>
  </motion.header>
}
function Demo() {
  const [selected, setSelected] = useState(0)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [coaching, setCoaching] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const event = replay.events[selected]
  function seek(time: number) {
    if (video.current) video.current.currentTime = time
    setCurrent(time)
  }
  async function togglePlayback() {
    const clip = video.current
    if (!clip) return
    if (!clip.paused) { clip.pause(); return }
    try { await clip.play() } catch (failure) {
      if (failure instanceof DOMException && failure.name === 'AbortError') return
      setError(true)
    }
  }
  return <div className="console">
    <div className="console-toolbar"><span className="console-label"><i/> Replay console</span><span className="console-session">SESSION 001 <b>•</b> INTERACTIVE PROTOTYPE</span></div>
    <div className="console-grid">
      <div className="console-player">
        <div className="footage">
          <video ref={video} src={media('armor.mp4')} poster={media('armor.webp')} preload="none" muted playsInline onTimeUpdate={e=>setCurrent(e.currentTarget.currentTime)} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>setError(true)} aria-label="Simulated match replay"/>
          <span className="film-label">SIMULATED MATCH <span> / </span> SCHEMATIC REPLAY</span>
          {current===0 && !error && <button className="play-overlay" aria-label="Play replay" onClick={togglePlayback}><Icon name="play"/></button>}
          {error && <p className="media-error" role="status">Playback is unavailable. The event analysis is still accessible below.</p>}
        </div>
        <div className="playback">
          <button className="icon-btn" onClick={togglePlayback} disabled={error} aria-label={playing?'Pause replay':'Play replay'}><Icon name={playing?'pause':'play'} size={17}/></button>
          <span className="timecode">{clock(current)} / 00:18</span>
          <input type="range" min="0" max="18" step=".1" value={current} onChange={e=>seek(Number(e.target.value))} aria-label="Replay position" aria-valuetext={clock(current)} style={{background:'linear-gradient(90deg, var(--accent) '+current/18*100+'%, #2b3046 '+current/18*100+'%)'}}/>
        </div>
        <div className="event-list" aria-label="Replay timeline">{replay.events.map((item,i)=><button key={item.name} aria-pressed={selected===i} onClick={()=>{setSelected(i);setCoaching(false);seek(item.time)}}><span>{clock(item.time)}</span>{item.name}</button>)}</div>
      </div>
      <article className="analysis-panel" aria-label="Event analysis">
        <p className="eyebrow"><Icon name="spark" size={16}/> Example analysis</p>
        <AnimatePresence mode="wait"><motion.div key={selected} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.15}}>
          <h3>{event.name}</h3><p>{event.evidence}</p>
          <div className="confidence"><span>Illustrative confidence</span><strong>{event.confidence}%</strong></div>
          <div className="confidence-track" role="meter" aria-label="Illustrative confidence" aria-valuenow={event.confidence} aria-valuemin={0} aria-valuemax={100}><motion.span initial={{width:0}} animate={{width:event.confidence+'%'}}/></div>
          <p className="fine">The sequence provides incomplete information about player intent.</p>
          <button className="expand" aria-expanded={coaching} aria-controls="coaching-detail" onClick={()=>setCoaching(!coaching)}>Coaching recommendation <Icon name="chevron" size={16}/></button>
          {coaching && <div id="coaching-detail" className="coaching"><p>{event.advice}</p><p><strong>Alternative decision</strong><br/>{event.alternative}</p></div>}
        </motion.div></AnimatePresence>
        <dl className="metrics" aria-label="Illustrative improvement against a sample baseline">{replay.metrics.map(([label,value,baseline])=><div key={label}><dt>{label}</dt><dd><del aria-label={"Sample baseline " + baseline}>{baseline}</del><strong aria-label={"Sample follow-up " + value}>{value}</strong></dd></div>)}</dl>
      </article>
    </div>
  </div>
}
type Detail = { label: string; title: string; text: string; terminal?: boolean }
function DetailDialog({detail,close}: {detail: Detail|null; close: ()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [copied,setCopied]=useState('')
  useEffect(()=>{
    const element = dialog.current!
    if(detail && !element.open) {setCopied('');element.showModal()}
    if(!detail && element.open) element.close()
  },[detail])
  return <dialog ref={dialog} onCancel={event=>{event.preventDefault();close()}} onClick={event=>{if(event.target===event.currentTarget)close()}} aria-labelledby="dialog-title">
    {detail && <div className="dialog-body"><button className="icon-btn dialog-close" onClick={close} autoFocus aria-label="Close details"><Icon name="close"/></button><p className="eyebrow">{detail.label}</p><h2 id="dialog-title">{detail.title}</h2>{detail.terminal
      ? <><pre>{detail.text}</pre><button className="btn ghost" onClick={async()=>{try {await navigator.clipboard.writeText(detail.text);setCopied('Copied')} catch {setCopied('Select the text to copy it.')}}}>Copy output</button><span className="copy-feedback" role="status">{copied}</span></>
      : <p>{detail.text}</p>}</div>}
  </dialog>
}
function App() {
  const [active,setActive]=useState('overview')
  const [menu,setMenu]=useState(false)
  const [intro,setIntro]=useState(()=> !matchMedia('(prefers-reduced-motion: reduce)').matches && !introWasSeen() && !location.hash)
  const [stage,setStage]=useState(0)
  const [device,setDevice]=useState(0)
  const [detail,setDetail]=useState<Detail|null>(null)
  const [focus,setFocus]=useState(false)
  const [constellation,setConstellation]=useState(false)
  const endFocus=useRef<HTMLButtonElement>(null)
  const focusButton=useRef<HTMLButtonElement>(null)
  const changeFocus=(value:boolean)=>{
    setFocus(value)
    requestAnimationFrame(()=>value ? endFocus.current?.focus() : focusButton.current?.focus())
  }
  const finishIntro=()=>{try { sessionStorage.setItem('xianji-intro','1') } catch { /* Storage may be disabled in file previews. */ } setIntro(false)}
  useEffect(()=>{
    if (!intro) return
    const timeout = setTimeout(finishIntro, 1750)
    return ()=>clearTimeout(timeout)
  },[intro])
  useEffect(()=>{
    const sync=()=>{
      const ids=[...sections.map(anchor),'demo']
      const last=ids.map(id=>document.getElementById(id)).filter((element):element is HTMLElement=>!!element && element.getBoundingClientRect().top<=155).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0]
      setActive(last?.id==='demo'?'overview':last?.id??'overview')
      document.documentElement.classList.toggle('scrolled',window.scrollY>35)
    }
    window.addEventListener('scroll',sync,{passive:true})
    sync()
    return ()=>window.removeEventListener('scroll',sync)
  },[])
  useEffect(()=>{
    if(!focus && !menu && !intro) return
    const escape=(event:KeyboardEvent)=>{
      if(event.key!=='Escape') return
      if(focus) changeFocus(false)
      else if(menu) setMenu(false)
      else if(intro) finishIntro()
    }
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[focus,menu,intro])
  const openSource = ()=>setDetail({label:'GitHub',title:'Source repository',text:'The repository URL is awaiting configuration. This website package includes its source, a matching README, and a GitHub Pages workflow.'})
  const source = (text: string, className: string) => sourceUrl
    ? <a className={className} href={sourceUrl}><Icon name="source" size={16}/>{text}</a>
    : <button className={className} onClick={openSource}><Icon name="source" size={16}/>{text}</button>
  const currentStage=stages[stage]
  const currentHardware=hardware[device]
  return <MotionConfig reducedMotion="user">
    <Starfield/>
    {focus && <button className="btn ghost return-focus" ref={endFocus} onClick={()=>changeFocus(false)}>Exit focus mode <kbd>Esc</kbd></button>}
    <div className={focus?'site-content focus-hidden':'site-content'} inert={focus}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="topbar">
        <div className="nav-wrap">
          <a className="brand" href="#overview" aria-label="Xianji home"><span className="brand-mark" lang="zh">先机</span><span>XIANJI</span></a>
          <button className="icon-btn menu-button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="site-navigation" onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
          <nav className={menu?'nav-links open':'nav-links'} id="site-navigation" aria-label="Main navigation">
            {sections.map(name=><a key={name} href={'#'+anchor(name)} aria-current={active===anchor(name)?'location':undefined} onClick={()=>setMenu(false)}>{name}</a>)}
          </nav>
          {source('GitHub','btn nav-source')}
        </div>
      </header>
      <main id="main-content">
        <section id="overview" className={'hero '+(intro?'intro':'')}>
          <div className="hero-scene" aria-hidden="true"><img src={media('xianji.webp')} alt="" fetchPriority="high"/></div>
          <div className="orbital-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><span className="orbit-point"/><span className="orbit-caption">先机 / THE MOMENT BEFORE</span></div>
          <div className="hero-inner wrap">
            <p className="hero-kicker"><span/> LOCAL GAMEPLAY INTELLIGENCE</p>
            <h1>Every match<br/>is a <em>lesson.</em></h1>
            <p className="hero-description">Xianji is a proposed post-match coach that reviews your recorded gameplay on your own device. Its goal: help you choose safer positions, time your moves, and plan a retreat—with feedback linked to specific replay moments.</p>
            <div className="hero-actions"><a className="btn primary" href="#demo">Enter the replay lab <Icon name="spark" size={16}/></a>{source('View source code','btn ghost')}</div>
            <a className="research-link" href="#what-it-does">What would Xianji help me improve? <Icon name="chevron" size={14}/></a>
          </div>
          <div className="hero-rail wrap"><span className="status"><i/> Website prototype</span><a className="scroll-link" href="#demo" aria-label="Scroll to the demo"><Icon name="chevron" size={17}/></a><span className="rail-name"><span lang="zh">先机</span> / XIANJI</span></div>
          {intro && <button className="skip-intro" onClick={finishIntro}>Skip intro</button>}
        </section>
        <section id="what-it-does" className="section wrap explainer" aria-labelledby="explainer-title">
          <header className="section-heading"><p className="eyebrow">What Xianji does / planned experience</p><h2 id="explainer-title">Know what to change.<br/>And why it matters.</h2><p className="lede">After a match, you would import a recording or supported replay. Xianji would look for moments where your positioning, timing, or route choice created a risk, then suggest a specific decision to practise next time.</p></header>
          <div className="learning-grid">
            <article className="panel learning-card"><Icon name="capture"/><p className="eyebrow">01 / Positioning</p><h3>Where should I move?</h3><p>Review when you leave cover, expose your flank, or cross an opponent’s line of sight.</p><p className="practice"><strong>What to practise</strong>Choose a route that keeps terrain between you and a visible threat, even if it takes longer.</p></article>
            <article className="panel learning-card"><Icon name="pulse"/><p className="eyebrow">02 / Timing & awareness</p><h3>When should I commit?</h3><p>Revisit what was visible before you pushed or peeked, and whether pausing could have revealed a threat.</p><p className="practice"><strong>What to practise</strong>Scan an approach from cover before advancing into open ground.</p></article>
            <article className="panel learning-card"><Icon name="nodes"/><p className="eyebrow">03 / Retreat planning</p><h3>How do I get back safely?</h3><p>Look at whether your position left a covered exit, or forced you to turn while exposed.</p><p className="practice"><strong>What to practise</strong>Pick a retreat route before peeking so you can return to cover quickly.</p></article>
          </div>
          <article className="panel worked-example">
            <div><p className="eyebrow">A concrete example / simulated replay</p><h3>At 00:09, you cross open ground.</h3><p>The demo shows an eastern contact with a clear line of sight to your vehicle. That is the evidence behind the recommendation to use the ridge for cover.</p><a className="btn ghost" href="#demo">Explore this example <Icon name="play" size={16}/></a></div>
            <ol className="review-steps"><li><strong>Replay the evidence</strong><span>Jump to the exposed crossing and see the position that created the risk.</span></li><li><strong>Compare a possible alternative</strong><span>Take the longer western approach under cover. It may reduce exposure, but is not a guaranteed winning move.</span></li><li><strong>Take one goal into your next match</strong><span>Before crossing an open area, identify the nearest cover and your route back.</span></li></ol>
          </article>
          <aside className="scope-note"><Icon name="eye"/><p><strong>What can I use today?</strong> This website lets you explore a scripted replay with preset feedback. It does not yet import or analyse your matches. The planned engine would review footage after play; game support, accuracy, hardware requirements, and improvements in player performance have not been validated. Footage also cannot reliably reveal player intent or hidden information.</p></aside>
        </section>
        <section id="demo" className="section wrap">
          <SectionTitle label="Replay lab" title="Read the match again.">Select an event in the simulated match to see the evidence and consider a different decision.</SectionTitle>
          <Demo/>
          <p className="fine demo-note">The footage, metrics and recommendations are illustrative. Game support and model performance are unverified.</p>
        </section>
        <section id="technology" className="section wrap">
          <SectionTitle label="Technology" title="From frames to feedback.">Explore the five stages of the proposed on-device review pipeline.</SectionTitle>
          <div className="pipeline" aria-label="Architecture stages">{stages.map((item,i)=><button key={item.name} aria-pressed={stage===i} onClick={()=>setStage(i)}><span className="node-icon"><Icon name={item.icon}/></span>{item.name}</button>)}</div>
          <div className="panel stage-panel"><motion.div key={currentStage.name} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}}><p className="eyebrow">Proposed stage</p><h3>{currentStage.name}</h3><p>{currentStage.detail}</p></motion.div><dl><div><dt>Implementation approach</dt><dd>{currentStage.stack}</dd></div><div><dt>Hardware</dt><dd>{currentStage.hardware}</dd></div><div><dt>Limitation</dt><dd>{currentStage.limit}</dd></div></dl></div>
        </section>
        <section id="intelligence" className="section wrap">
          <SectionTitle label="Intelligence" title="Designed to stay on-device.">Compare the proposed processing modes and see what each one depends on.</SectionTitle>
          <div className="intelligence-grid">
            <div className="panel hardware-panel"><div className="switch" aria-label="Hardware type">{hardware.map((item,i)=><button key={item.name} aria-pressed={i===device} onClick={()=>setDevice(i)}>{item.name}</button>)}</div><motion.div key={currentHardware.name} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}}><h3>{currentHardware.name}</h3><p>{currentHardware.summary}</p><dl><div><dt>Primary resource</dt><dd>{currentHardware.resource}</dd></div><div><dt>Processing mode</dt><dd>{currentHardware.mode}</dd></div></dl><p className="fine">Model selection, minimum requirements and performance measurements are pending.</p><button className="text-button" onClick={()=>setDetail({label:currentHardware.name,title:"Models and system requirements",text:"Model size, compatible drivers, memory use and throughput depend on the selected runtime and workload. The project needs a pinned model and measured runs before publishing a recommended configuration."})}>Models and requirements <Icon name="chevron" size={15}/></button></motion.div></div>
            <div className="panel privacy-panel"><Icon name="shield" size={27}/><h3>Local by design</h3><p>The proposed engine processes recordings on the same device after gameplay. Its design calls for bundled inference with zero paid AI tokens and zero Ollama setup.</p><button className="text-button" onClick={()=>setDetail({label:'Intelligence',title:'Privacy and local inference',text:'This website loads bundled schematic clips and collects no analytics. The proposed engine keeps recordings, frames and notes on-device. Post-match analysis is intended to keep inference work outside active play. The engine’s privacy and performance need validation once a runtime is available.'})}>How privacy works <Icon name="chevron" size={15}/></button></div>
          </div>
        </section>
        <section id="research" className="section wrap">
          <SectionTitle label="Research" title="The research archive.">Design notes, evaluation plans and open questions for a local gameplay intelligence engine.</SectionTitle>
          <div className="research-grid"><figure className="research-image"><img src={media('research.webp')} alt="Two anime characters in a snowfall under dim blue light" loading="lazy"/></figure><div className="research-list">{research.map(item=><button key={item.name} onClick={()=>setDetail({label:item.type,title:item.name,text:item.text})}><span><small>{item.type}</small>{item.name}</span><Icon name="chevron" size={18}/></button>)}</div></div>
        </section>
        <section id="roadmap" className="section wrap roadmap">
          <SectionTitle label="Roadmap" title="The path to a local engine.">Follow the working website and the milestones proposed for the engine.</SectionTitle>
          <div>{milestones.map(item=><details className="milestone" key={item.name}><summary><span>{item.name}</span><small>{item.status}</small><Icon name="chevron" size={17}/></summary><p>{item.text}</p></details>)}</div>
        </section>
      </main>
      <footer><div className="wrap footer-inner"><a className="brand" href="#overview"><span className="brand-mark" lang="zh">先机</span><span>XIANJI</span></a><div className="footer-controls"><button className="icon-btn" aria-label="Project terminal" title="Project terminal" onClick={()=>setDetail({label:'Project terminal',title:'XIANJI / status',text:'$ xianji status\nwebsite: interactive prototype\nruntime: static, browser only\ndemo: schematic match replay\nengine: implementation unverified\nbenchmarks: awaiting evidence',terminal:true})}><Icon name="terminal" size={18}/></button><button className="icon-btn" ref={focusButton} aria-label="Focus mode" title="Focus mode" onClick={()=>changeFocus(true)}><Icon name="eye" size={18}/></button><button className="icon-btn" aria-label="Reveal constellation" title="Reveal constellation" aria-pressed={constellation} onClick={()=>setConstellation(!constellation)}><Icon name="spark" size={18}/></button></div></div></footer>
    </div>
    {constellation && <svg className="constellation" aria-hidden="true" viewBox="0 0 300 185"><path d="m12 132 53-47 67 28 42-65 59 16 48-48"/>{[[12,132],[65,85],[132,113],[174,48],[233,64],[281,16]].map(([x,y])=><circle key={x} cx={x} cy={y} r={x===174?4:2.6}/>)}</svg>}
    <DetailDialog detail={detail} close={()=>setDetail(null)}/>
  </MotionConfig>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)



