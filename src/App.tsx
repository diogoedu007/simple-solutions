import { useMemo, useState } from 'react'
import {
  Activity, ArrowRight, Bell, CalendarDays, Check, CheckCircle2, ChevronLeft,
  ChevronRight, CirclePlay, Clock3, Dumbbell, Flame, Heart, Home, Info,
  Menu, Play, Settings, Sparkles, Target, X, Zap
} from 'lucide-react'

type Exercise = {
  name: string
  group: string
  duration: string
  level: string
  image: string
  description: string
  steps: string[]
  video: string
}

const exercises: Exercise[] = [
  {
    name: 'Agachamento livre', group: 'Pernas e glúteos', duration: '3 séries · 12 repetições', level: 'Iniciante',
    image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=900&q=85',
    description: 'Fortalece pernas e glúteos. Mantenha o peito aberto e desça como se fosse sentar em uma cadeira.',
    steps: ['Afaste os pés na largura dos ombros.', 'Leve o quadril para trás e flexione os joelhos.', 'Desça até onde conseguir sem perder a postura.', 'Empurre o chão e volte à posição inicial.'],
    video: 'https://www.youtube.com/results?search_query=como+fazer+agachamento+livre'
  },
  {
    name: 'Ponte de glúteos', group: 'Glúteos', duration: '3 séries · 15 repetições', level: 'Iniciante',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
    description: 'Ativa os glúteos e a região posterior. Faça o movimento com controle, sem arquear a lombar.',
    steps: ['Deite de barriga para cima e flexione os joelhos.', 'Apoie os pés no chão, próximos ao quadril.', 'Eleve o quadril contraindo os glúteos.', 'Segure por um segundo e desça devagar.'],
    video: 'https://www.youtube.com/results?search_query=ponte+de+gluteos+exercicio'
  },
  {
    name: 'Prancha', group: 'Abdômen', duration: '3 séries · 20 segundos', level: 'Iniciante',
    image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=900&q=85',
    description: 'Trabalha a estabilidade do abdômen. Mantenha o corpo alinhado e respire durante o exercício.',
    steps: ['Apoie os antebraços e as pontas dos pés.', 'Alinhe cabeça, quadril e calcanhares.', 'Contraia o abdômen sem prender a respiração.', 'Mantenha a posição pelo tempo indicado.'],
    video: 'https://www.youtube.com/results?search_query=como+fazer+prancha+abdominal'
  },
  {
    name: 'Afundo alternado', group: 'Pernas', duration: '3 séries · 10 por perna', level: 'Intermediário',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
    description: 'Exercício unilateral para pernas e equilíbrio. Dê um passo confortável e mantenha o tronco estável.',
    steps: ['Fique em pé com os pés afastados.', 'Dê um passo à frente.', 'Flexione os joelhos mantendo o tronco ereto.', 'Volte e alterne o lado.'],
    video: 'https://www.youtube.com/results?search_query=como+fazer+afundo+alternado'
  }
]

const week = [
  { day: 'SEG', name: 'Pernas e glúteos', type: 'Treino A', time: '30 min', done: true },
  { day: 'TER', name: 'Braços e abdômen', type: 'Treino B', time: '30 min', done: false },
  { day: 'QUA', name: 'Cardio + mobilidade', type: 'Treino C', time: '30 min', done: false },
  { day: 'QUI', name: 'Pernas e glúteos', type: 'Treino D', time: '30 min', done: false },
  { day: 'SEX', name: 'Corpo todo', type: 'Treino E', time: '30 min', done: false },
  { day: 'SÁB', name: 'Dia de descanso', type: 'Pausa', time: 'Recupere', done: false },
  { day: 'DOM', name: 'Dia de descanso', type: 'Pausa', time: 'Recupere', done: false },
]

function App() {
  const [activeNav, setActiveNav] = useState('Início')
  const [selectedDay, setSelectedDay] = useState(1)
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [completed, setCompleted] = useState<number[]>([0])
  const [reminderOpen, setReminderOpen] = useState(false)
  const [reminderTime, setReminderTime] = useState('18:00')
  const [reminderSaved, setReminderSaved] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  const progress = useMemo(() => Math.round((completed.length / 5) * 100), [completed])
  const current = week[selectedDay]
  const navItems = [
    { name: 'Início', icon: Home },
    { name: 'Meu plano', icon: CalendarDays },
    { name: 'Exercícios', icon: Dumbbell },
    { name: 'Meu progresso', icon: Activity },
  ]

  function completeSelectedDay() {
    if (!completed.includes(selectedDay) && selectedDay < 5) setCompleted([...completed, selectedDay])
  }

  return (
    <div className="app-shell">
      <aside className={mobileMenu ? 'sidebar sidebar-open' : 'sidebar'}>
        <div className="brand"><div className="brand-mark"><Heart size={21} fill="currentColor" /></div><span>Bella<span className="brand-light">Move</span></span></div>
        <div className="side-label">MENU PRINCIPAL</div>
        <nav className="nav-list">
          {navItems.map(item => {
            const Icon = item.icon
            return <button key={item.name} className={activeNav === item.name ? 'nav-item active' : 'nav-item'} onClick={() => { setActiveNav(item.name); setMobileMenu(false) }}><Icon size={19} /><span>{item.name}</span>{activeNav === item.name && <span className="nav-dot" />}</button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card"><div className="support-icon"><Sparkles size={18} /></div><strong>Um passo de cada vez ✨</strong><p>Seu progresso é único. Celebre cada conquista!</p></div>
          <button className="nav-item settings-item" onClick={() => setReminderOpen(true)}><Settings size={19} /><span>Configurações</span></button>
          <div className="profile-mini"><div className="avatar">B</div><div><strong>Bem-vinda!</strong><span>Minha jornada</span></div><ChevronRight size={17} /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menu"><Menu size={22} /></button>
          <div className="breadcrumb">Bella Move <span>/</span> <strong>{activeNav}</strong></div>
          <div className="top-actions"><span className="today-label">SUA JORNADA COMEÇA HOJE</span><button className="icon-button" onClick={() => setReminderOpen(true)} aria-label="Configurar lembrete"><Bell size={19} />{reminderSaved && <i />}</button><div className="avatar top-avatar">B</div></div>
        </header>

        {activeNav === 'Início' && <div className="page-wrap">
          <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={15} /> SEU ESPAÇO, SEU RITMO</div><h1>Oi, Bella! <span className="wave">✦</span></h1><p>Que tal reservar um tempinho para você hoje?</p></div><div className="date-pill"><CalendarDays size={17} /> Sua semana de evolução</div></section>
          <section className="hero-card">
            <div className="hero-copy"><span className="hero-tag"><Zap size={14} fill="currentColor" /> FOCO NA SUA EVOLUÇÃO</span><h2>Pequenos passos.<br /><em>Grandes mudanças.</em></h2><p>30 minutinhos para cuidar de você, fortalecer seu corpo e renovar sua energia.</p><button className="primary-button" onClick={() => { setActiveNav('Meu plano'); setSelectedDay(1) }}>Ver meu treino <ArrowRight size={17} /></button></div>
            <div className="hero-art"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-sun"><Heart size={48} strokeWidth={1.2} /></div><div className="hero-sticker">MOVE<br />WITH<br />LOVE</div><div className="hero-caption">FEITO PARA VOCÊ <span>♡</span></div></div>
          </section>

          <section className="stats-grid">
            <div className="stat-card"><div className="stat-icon lilac"><CalendarDays size={19} /></div><div><span>Treinos na semana</span><strong>5 <small>dias</small></strong></div><div className="stat-note">+ 2 dias de descanso</div></div>
            <div className="stat-card"><div className="stat-icon peach"><Clock3 size={19} /></div><div><span>Tempo por treino</span><strong>30 <small>min</small></strong></div><div className="stat-note">Seu momento de cuidado</div></div>
            <div className="stat-card"><div className="stat-icon pink"><Flame size={19} /></div><div><span>Treinos concluídos</span><strong>{completed.length} <small>/ 5</small></strong></div><div className="stat-note">Continue no seu ritmo!</div></div>
          </section>

          <div className="content-grid">
            <section className="panel week-panel"><div className="section-heading"><div><span className="section-kicker">ORGANIZE SUA ROTINA</span><h3>Sua semana</h3></div><button className="text-button" onClick={() => setActiveNav('Meu plano')}>Ver plano completo <ArrowRight size={15} /></button></div><div className="week-list">{week.map((item, index) => <button key={item.day} className={selectedDay === index ? 'week-row selected' : 'week-row'} onClick={() => { setSelectedDay(index); setActiveNav('Meu plano') }}><span className="day-badge">{item.day}</span><span className="week-info"><strong>{item.name}</strong><small>{item.type} · {item.time}</small></span><span className={completed.includes(index) ? 'status-done' : item.type === 'Pausa' ? 'status-rest' : 'status-pending'}>{completed.includes(index) ? <Check size={14} /> : item.type === 'Pausa' ? 'Descanso' : 'Ver treino'}</span></button>)}</div></section>
            <section className="panel progress-panel"><div className="section-heading"><div><span className="section-kicker">CADA CONQUISTA CONTA</span><h3>Seu progresso</h3></div><div className="progress-symbol"><Target size={19} /></div></div><div className="progress-ring-wrap"><div className="progress-ring" style={{ background: 'conic-gradient(#9875d5 ' + progress * 3.6 + 'deg, #eee8f7 0deg)' }}><div className="progress-inner"><strong>{progress}%</strong><span>da semana</span></div></div></div><p className="progress-message">{completed.length === 0 ? 'Seu primeiro treino está esperando por você.' : completed.length >= 5 ? 'Você completou sua meta semanal! Incrível!' : 'Você está construindo uma rotina. Continue assim!'}</p><div className="progress-days">{week.slice(0,5).map((d,i)=><span key={d.day} className={completed.includes(i) ? 'progress-day done' : 'progress-day'}>{completed.includes(i) ? <Check size={13} /> : d.day[0]}</span>)}</div></section>
          </div>

          <section className="panel exercise-section"><div className="section-heading"><div><span className="section-kicker">MOVIMENTO COM PROPÓSITO</span><h3>Conheça seus exercícios</h3></div><button className="text-button" onClick={() => setActiveNav('Exercícios')}>Ver biblioteca <ArrowRight size={15} /></button></div><div className="exercise-grid">{exercises.slice(0,3).map((exercise,i)=><button className="exercise-card" key={exercise.name} onClick={() => setSelectedExercise(exercise)}><div className={'exercise-image exercise-image-' + i} style={{ backgroundImage: 'linear-gradient(180deg, transparent 50%, rgba(42,27,53,.5)), url(' + exercise.image + ')' }}><span className="play-bubble"><Play size={16} fill="currentColor" /></span><span className="image-level">{exercise.level}</span></div><div className="exercise-card-copy"><strong>{exercise.name}</strong><span>{exercise.group}</span><small><Clock3 size={13} /> {exercise.duration}</small></div></button>)}</div></section>
        </div>}

        {activeNav === 'Meu plano' && <div className="page-wrap"><section className="welcome-row"><div><div className="eyebrow"><CalendarDays size={15} /> PLANEJAMENTO SEMANAL</div><h1>Meu plano <span className="wave">♡</span></h1><p>Uma rotina equilibrada para evoluir com constância.</p></div></section><div className="plan-layout"><section className="panel plan-calendar"><div className="section-heading"><div><span className="section-kicker">5 DIAS DE MOVIMENTO · 2 DE PAUSA</span><h3>Escolha seu dia</h3></div><span className="month-chip">Sua semana</span></div><div className="plan-days">{week.map((d,i)=><button key={d.day} className={selectedDay===i?'plan-day active':'plan-day'} onClick={()=>setSelectedDay(i)}><span>{d.day}</span><div className="plan-day-dot">{completed.includes(i)?<Check size={16}/>:d.type==='Pausa'?<Heart size={15}/>:<Dumbbell size={16}/>}</div><small>{d.type==='Pausa'?'Descanso':d.type}</small></button>)}</div><div className="selected-workout"><div className="selected-workout-top"><div><span className="section-kicker">{current.type.toUpperCase()}</span><h2>{current.name}</h2></div><span className="duration-chip"><Clock3 size={15}/>{current.time}</span></div>{current.type==='Pausa'?<div className="rest-message"><Heart size={24}/><div><strong>Descansar também faz parte.</strong><p>Use esse dia para recuperar as energias, se alongar suavemente e respeitar seu corpo.</p></div></div>:<><p className="workout-intro">Prepare sua água, escolha uma playlist e faça esse momento ser seu.</p><div className="workout-exercises">{exercises.slice(0,3).map((e,i)=><button key={e.name} className="workout-exercise" onClick={()=>setSelectedExercise(e)}><img src={e.image} alt={e.name}/><span><strong>{e.name}</strong><small>{e.duration}</small></span><ChevronRight size={18}/></button>)}</div><button className={completed.includes(selectedDay)?'complete-button completed':'complete-button'} onClick={completeSelectedDay}>{completed.includes(selectedDay)?<><CheckCircle2 size={18}/> Treino concluído</>:<>Marcar treino como concluído <Check size={17}/></>}</button></>}</div></section><aside className="panel plan-tip"><div className="tip-icon"><Sparkles size={21}/></div><span className="section-kicker">LEMBRETE BELLA</span><h3>Seu ritmo é o ritmo certo.</h3><p>Não precisa ser perfeito. O importante é respeitar seus limites e manter a constância.</p><div className="tip-divider"/><div className="tip-stat"><strong>30 min</strong><span>por dia de treino</span></div><div className="tip-stat"><strong>2 dias</strong><span>para descansar</span></div></aside></div></div>}

        {activeNav === 'Exercícios' && <div className="page-wrap"><section className="welcome-row"><div><div className="eyebrow"><Dumbbell size={15}/> APRENDA E PRATIQUE</div><h1>Biblioteca de exercícios</h1><p>Veja como fazer cada movimento com segurança e confiança.</p></div></section><div className="exercise-library">{exercises.map(e=><button key={e.name} className="library-card" onClick={()=>setSelectedExercise(e)}><img src={e.image} alt={e.name}/><div><span className="section-kicker">{e.group}</span><h3>{e.name}</h3><p>{e.description}</p><small><Clock3 size={13}/> {e.duration}</small></div><ArrowRight size={19}/></button>)}</div></div>}

        {activeNav === 'Meu progresso' && <div className="page-wrap"><section className="welcome-row"><div><div className="eyebrow"><Activity size={15}/> SUA EVOLUÇÃO</div><h1>Olha só o que você já fez!</h1><p>Pequenas conquistas que constroem grandes hábitos.</p></div></section><div className="progress-page-grid"><section className="panel progress-large"><span className="section-kicker">META DA SEMANA</span><h3>Você está no caminho!</h3><div className="big-progress"><div className="progress-ring" style={{background:'conic-gradient(#9875d5 '+progress*3.6+'deg, #eee8f7 0deg)'}}><div className="progress-inner"><strong>{progress}%</strong><span>concluído</span></div></div><div><strong>{completed.length} de 5 treinos</strong><p>Continue respeitando seu tempo e celebrando cada passo.</p></div></div></section><section className="panel progress-large"><span className="section-kicker">SEU HISTÓRICO</span><h3>Esta semana</h3><div className="history-list">{week.slice(0,5).map((d,i)=><div key={d.day} className="history-row"><span>{d.day}</span><strong>{d.name}</strong>{completed.includes(i)?<span className="history-done"><CheckCircle2 size={16}/> Feito</span>:<span className="history-pending">Pendente</span>}</div>)}</div></section></div></div>}
      </main>

      {selectedExercise && <div className="modal-backdrop" onClick={()=>setSelectedExercise(null)}><div className="exercise-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedExercise(null)}><X size={20}/></button><img className="modal-image" src={selectedExercise.image} alt={selectedExercise.name}/><div className="modal-body"><span className="section-kicker">{selectedExercise.group} · {selectedExercise.level}</span><h2>{selectedExercise.name}</h2><p>{selectedExercise.description}</p><h4>Como fazer</h4><ol>{selectedExercise.steps.map(step=><li key={step}>{step}</li>)}</ol><a className="video-link" href={selectedExercise.video} target="_blank" rel="noreferrer"><CirclePlay size={18}/> Assistir explicação em vídeo <ArrowRight size={16}/></a><div className="safety-note"><Info size={17}/><span>Faça os movimentos sem dor e respeite seus limites. Se tiver dúvidas, procure orientação profissional.</span></div></div></div></div>}

      {reminderOpen && <div className="modal-backdrop" onClick={()=>setReminderOpen(false)}><div className="reminder-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setReminderOpen(false)}><X size={20}/></button><div className="reminder-icon"><Bell size={23}/></div><span className="section-kicker">UM CARINHO NA SUA ROTINA</span><h2>Hora de se movimentar!</h2><p>Escolha o horário em que gostaria de receber seu lembrete diário.</p><label htmlFor="reminder-time">Horário do lembrete</label><input id="reminder-time" type="time" value={reminderTime} onChange={e=>setReminderTime(e.target.value)}/><button className="primary-button full-button" onClick={()=>{setReminderSaved(true);setReminderOpen(false)}}>Salvar lembrete <Check size={17}/></button><small className="reminder-disclaimer">Nesta primeira versão, o horário fica salvo nesta tela durante a sessão. Notificações reais serão adicionadas em uma próxima etapa.</small></div></div>}
    </div>
  )
}

export default App
