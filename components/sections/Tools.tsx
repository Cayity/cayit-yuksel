'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { TOOLS_CSS } from './tools.styles'
import { TOOL_SLUGS, TOOL_TABS, type ToolTab } from '@/lib/tools'

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
type T = Record<string, any>

interface Props {
  locale: string
  t: T
  heroImage: string
  /** Araç sayfasında (/araclar/<slug>) açılacak sekme; yoksa genel araçlar sayfası */
  initialTab?: ToolTab
}

const WHATSAPP_NUMBER = '905445715543'
const STORAGE_KEY = 'cylab'

const DEF = {
  sex: 'm', age: 28, h: 180, w: 80, act: 1.55, goal: 'cut',
  lw: 100, lr: 5, pct: 100, waist: 85, neck: 38, hip: 98, ffbf: 15,
  train: 60, hot: 0, drinks: {} as Record<number, number>, tab: 'kcal' as ToolTab,
}
type State = typeof DEF
type NumKey = 'age' | 'h' | 'w' | 'lw' | 'lr' | 'waist' | 'neck' | 'hip' | 'ffbf' | 'train'

const ACTS = [1.2, 1.375, 1.55, 1.725, 1.9]
const GOALS = ['cut', 'keep', 'bulk'] as const
const GOAL_F = { cut: 0.8, keep: 1, bulk: 1.1 } as Record<string, number>
const PROT = { cut: 2.2, keep: 2, bulk: 2 } as Record<string, number>
const FAT = { cut: 0.8, keep: 0.9, bulk: 1 } as Record<string, number>
// [kg, yükseklik px, genişlik px, renk]
const PLATES: [number, number, number, string][] = [
  [25, 150, 22, '#dc2626'], [20, 150, 18, '#e5e5e5'], [15, 128, 15, '#6b7280'], [10, 106, 13, '#3f3f46'],
  [5, 82, 10, '#e5e5e5'], [2.5, 64, 8, '#dc2626'], [1.25, 50, 6, '#6b7280'],
]
const PCTS: [number, string][] = [[100, '1'], [95, '2'], [90, '4'], [85, '6'], [80, '8'], [75, '10'], [70, '12'], [65, '15'], [60, '18+']]
const DRINK_MG = [60, 95, 65, 40, 35, 80, 200]
const BOTTLE = 'M44 4h32v26c0 8 26 16 26 44v144c0 10-6 16-16 16H34c-10 0-16-6-16-16V74c0-28 26-36 26-44z'

/* Sayı değişince eski değerden yenisine sayan gösterge */
function Num({ v, d = 0, loc }: { v: number; d?: number; loc: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const cur = useRef<number | null>(null)
  // İlk metin bir kez hesaplanır; sonraki güncellemeleri efekt doğrudan DOM'a yazar
  const [initial] = useState(() => (isFinite(v) ? v.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }) : '—'))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fmt = (x: number) => x.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
    if (!isFinite(v)) { el.textContent = '—'; cur.current = null; return }
    const from = cur.current ?? v * 0.6
    if (from === v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = fmt(v); cur.current = v; return
    }
    let raf = 0
    const t0 = performance.now()
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 450)
      const val = from + (v - from) * (1 - Math.pow(1 - k, 3))
      cur.current = val
      el.textContent = fmt(val)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [v, d, loc])

  return <span ref={ref} suppressHydrationWarning>{initial}</span>
}

/* Bantlı skala: değer hangi aralıktaysa o bant kırmızı yanar */
function Scale({ min, max, cuts, labels, val, text }: { min: number; max: number; cuts: number[]; labels: string[]; val: number; text: string }) {
  const edges = [min, ...cuts, max]
  let idx = cuts.findIndex(c => val < c)
  if (idx < 0) idx = cuts.length
  const flex = (i: number): CSSProperties => ({ flex: `${edges[i + 1] - edges[i]} 0 0` })
  const left = isFinite(val) ? Math.max(2, Math.min(98, ((val - min) / (max - min)) * 100)) : 2
  return (
    <div className="t-scale">
      <div className="mark" style={{ left: `${left}%` }}>{text}</div>
      <div className="track">{labels.map((_, i) => <i key={i} style={flex(i)} className={i === idx ? 'on' : ''} />)}</div>
      <div className="labs">{labels.map((l, i) => <span key={i} style={flex(i)} className={i === idx ? 'on' : ''}>{l}</span>)}</div>
    </div>
  )
}

/* "{x}" yer tutucularını kalın değerlerle değiştirir */
function rich(str: string, vars: Record<string, string>): ReactNode[] {
  return str.split(/(\{\w+\})/).map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/)
    return m ? <b key={i}>{vars[m[1]] ?? ''}</b> : part
  })
}

export default function Tools({ locale, t, heroImage, initialTab }: Props) {
  const [S, setS] = useState<State>(() => ({ ...DEF, tab: initialTab ?? DEF.tab }))
  const loaded = useRef(false)
  const loc = locale === 'tr' ? 'tr-TR' : 'en-US'
  const isTR = locale === 'tr'

  // Kayıtlı profili tarayıcıdan yükle (SSR ile uyum için mount sonrası)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved && typeof saved === 'object') {
        const tab = initialTab ?? ((TOOL_TABS as readonly string[]).includes(saved.tab) ? saved.tab : DEF.tab)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setS(s => ({ ...s, ...saved, tab, drinks: { ...(saved.drinks || {}) } }))
      }
    } catch { /* bozuk kayıt — varsayılanlarla devam */ }
    loaded.current = true
  }, [initialTab])
  useEffect(() => {
    if (!loaded.current) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)) } catch { /* depolama kapalı */ }
  }, [S])

  const set = (patch: Partial<State>) => setS(s => ({ ...s, ...patch }))
  const page = t.pages?.[S.tab] as T | undefined
  // Bir araca geçilince (ya da araç sayfasında açılınca) hero ve sekme başlığı o araca ait olur
  const [routed, setRouted] = useState(Boolean(initialTab))
  const heroPage = routed ? page : undefined
  useEffect(() => {
    if (routed && page?.title) document.title = page.title as string
  }, [routed, page])

  // Sekme değişince adres o aracın sayfasına geçer (sayfa yenilenmeden)
  const openTab = (e: MouseEvent, k: ToolTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    set({ tab: k })
    setRouted(true)
    window.history.replaceState(null, '', `/${locale}/araclar/${TOOL_SLUGS[k]}`)
  }
  const fmt = (v: number, d = 0) => v.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })
  const pct = (v: number, d = 1) => (isTR ? `%${fmt(v, d)}` : `${fmt(v, d)}%`)

  const { sex, age, h, w } = S
  const male = sex === 'm'
  const hm = h / 100

  /* Kalori (Mifflin-St Jeor) */
  const bmr = 10 * w + 6.25 * h - 5 * age + (male ? 5 : -161)
  const tdee = bmr * S.act
  const kcal = Math.round((tdee * GOAL_F[S.goal]) / 10) * 10
  const pg = Math.round(w * PROT[S.goal])
  const fg = Math.round(w * FAT[S.goal])
  const cg = Math.max(0, Math.round((kcal - pg * 4 - fg * 9) / 4))
  const diff = kcal - Math.round(tdee)
  const weekly = fmt((Math.abs(diff) * 7) / 7700, 1)

  /* 1RM (Epley) + plaka dizilimi */
  const orm = S.lr === 1 ? S.lw : S.lw * (1 + S.lr / 30)
  const r25 = (v: number) => Math.round(v / 2.5) * 2.5
  const load = Math.max(20, r25((orm * S.pct) / 100))
  const side: typeof PLATES = []
  let rest = (load - 20) / 2
  PLATES.forEach(p => { while (rest >= p[0] - 1e-9) { side.push(p); rest -= p[0] } })
  const plateKey = side.map(p => p[0]).join('-')

  /* Yağ oranı (US Navy) */
  const L = Math.log10
  let bf = male
    ? 495 / (1.0324 - 0.19077 * L(S.waist - S.neck) + 0.15456 * L(h)) - 450
    : 495 / (1.29579 - 0.35004 * L(S.waist + S.hip - S.neck) + 0.221 * L(h)) - 450
  bf = isFinite(bf) ? Math.max(3, Math.min(60, bf)) : NaN
  const bfOk = isFinite(bf)

  /* FFMI */
  const lean = w * (1 - S.ffbf / 100)
  const rawFfmi = lean / (hm * hm)
  const ffmi = rawFfmi + 6.1 * (1.8 - hm)
  const o = male ? 0 : -4
  const ffCuts = [18 + o, 20 + o, 22 + o, 24 + o, 25 + o]
  let ffIdx = ffCuts.findIndex(c => ffmi < c)
  if (ffIdx < 0) ffIdx = ffCuts.length

  /* VKİ + ideal kilo */
  const bmi = w / (hm * hm)
  const lo = 18.5 * hm * hm
  const hi = 24.9 * hm * hm
  const devine = (male ? 50 : 45.5) + 2.3 * Math.max(0, h / 2.54 - 60)
  const gap = w < lo ? `+${fmt(lo - w, 1)} kg` : w > hi ? `−${fmt(w - hi, 1)} kg` : t.bmi.inRange

  /* Su */
  const lit = w * 0.035 + (S.train / 60) * 0.6 + (S.hot ? 0.5 : 0)
  const glasses = Math.round(lit * 4)

  /* Kafein */
  const cafLim = Math.min(400, Math.round((w * 5.7) / 5) * 5)
  const cafTot = DRINK_MG.reduce((a, mg, i) => a + (S.drinks[i] || 0) * mg, 0)
  const cafR = cafTot / cafLim
  const cafState = cafR > 1 ? 'over' : cafR > 0.8 ? 'warn' : ''
  const cafPre = Math.min(200, Math.round((w * 3) / 5) * 5)

  const railVal: Record<string, string> = {
    kcal: `${fmt(kcal)} kcal`,
    rm: `${fmt(orm)} kg`,
    bf: bfOk ? pct(bf) : '—',
    ffmi: fmt(ffmi, 1),
    bmi: fmt(bmi, 1),
    water: `${fmt(lit, 1)} L`,
    caf: `${fmt(cafTot)} / ${cafLim} mg`,
  }

  const waMsg = (t.cta.waMsg as string)
    .replace('{h}', fmt(h)).replace('{w}', fmt(w, 1)).replace('{age}', String(age))
    .replace('{kcal}', fmt(kcal)).replace('{p}', String(pg))
    .replace('{bf}', bfOk ? pct(bf) : '-').replace('{ffmi}', fmt(ffmi, 1)).replace('{rm}', fmt(orm))
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`

  const range = (k: NumKey, label: string, min: number, max: number, step = 1, unit = '') => {
    const v = S[k]
    return (
      <div className="t-fld">
        <label htmlFor={`t-${k}`}>{label} <output>{fmt(v, v % 1 ? 1 : 0)}{unit && <small>{unit}</small>}</output></label>
        <input
          type="range" id={`t-${k}`} min={min} max={max} step={step} value={v}
          style={{ '--p': `${((v - min) / (max - min)) * 100}%` } as CSSProperties}
          onChange={e => set({ [k]: +e.target.value, ...(k === 'lw' || k === 'lr' ? { pct: 100 } : {}) } as Partial<State>)}
        />
      </div>
    )
  }

  const head = (x: T) => (
    <>
      <p className="t-tag">{x.tag}</p>
      <h2>{x.title}</h2>
      <p className="t-lead">{x.lead}</p>
    </>
  )

  return (
    <div className="t-lab">
      <style>{TOOLS_CSS}</style>

      <div className="t-hero">
        <div className="t-hero-img" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="t-wrap">
          <p className="t-tag">{t.tag}</p>
          <h1 key={heroPage ? S.tab : 'hub'}>{((heroPage ? heroPage.h1 : t.h1) as string).split('\n').map((line, i) => <span key={i}><i>{line}</i></span>)}</h1>
          <p className="t-sub">{heroPage ? heroPage.desc : t.sub}</p>
        </div>
      </div>
      <div className="t-ruler" aria-hidden="true"><div /></div>

      <div className="t-profile" role="group" aria-label={t.profile}>
        <div className="t-wrap">
          <div className="t-seg">
            <button className={male ? 'on' : ''} aria-pressed={male} onClick={() => set({ sex: 'm' })}>{t.male}</button>
            <button className={!male ? 'on' : ''} aria-pressed={!male} onClick={() => set({ sex: 'f' })}>{t.female}</button>
          </div>
          {range('age', t.age, 16, 70)}
          {range('h', t.height, 145, 210, 1, 'cm')}
          {range('w', t.weight, 40, 160, 0.5, 'kg')}
        </div>
      </div>

      <div className="t-body">
        <div className="t-wrap">
          <div className="t-rail" role="tablist" aria-label={t.toolsLabel}>
            {TOOL_TABS.map(k => (
              <a key={k} href={`/${locale}/araclar/${TOOL_SLUGS[k]}`} role="tab" aria-selected={S.tab === k} className={S.tab === k ? 'on' : ''} onClick={e => openTab(e, k)}>
                <span className="n">{t.tabs[k]}</span><span className="v">{railVal[k]}</span>
              </a>
            ))}
          </div>

          <div className="t-stage">
            {S.tab === 'kcal' && (
              <article className="t-panel">
                {head(t.kcal)}
                <div className="t-cols">
                  <div className="t-inputs">
                    <div><span className="t-lbl">{t.kcal.activity}</span>
                      <div className="t-chips">{ACTS.map((a, i) => <button key={a} className={S.act === a ? 'on' : ''} aria-pressed={S.act === a} onClick={() => set({ act: a })}>{t.kcal.acts[i]}</button>)}</div>
                    </div>
                    <div><span className="t-lbl">{t.kcal.goal}</span>
                      <div className="t-chips">{GOALS.map((g, i) => <button key={g} className={S.goal === g ? 'on' : ''} aria-pressed={S.goal === g} onClick={() => set({ goal: g })}>{t.kcal.goals[i]}</button>)}</div>
                    </div>
                    <div className="t-kv">
                      <div><b><Num v={Math.round(bmr)} loc={loc} /></b><span className="k">{t.kcal.bmr}</span></div>
                      <div><b><Num v={Math.round(tdee)} loc={loc} /></b><span className="k">{t.kcal.tdee}</span></div>
                      <div><b>{diff > 0 ? '+' : ''}{fmt(diff)}</b><span className="k">{t.kcal.diff}</span></div>
                    </div>
                  </div>
                  <div>
                    <span className="t-lbl">{t.kcal.target}</span>
                    <div className="t-big"><Num v={kcal} loc={loc} /><small>KCAL</small></div>
                    <div className="t-macro">
                      <div className="p" style={{ flexGrow: pg * 4 }}>{pg} g {t.kcal.pS}</div>
                      <div className="c" style={{ flexGrow: cg * 4 }}>{cg} g {t.kcal.cS}</div>
                      <div className="f" style={{ flexGrow: fg * 9 }}>{fg} g {t.kcal.fS}</div>
                    </div>
                    <div className="t-legend">
                      <span><i style={{ background: '#dc2626' }} />{t.kcal.protein}</span>
                      <span><i style={{ background: '#e5e5e5' }} />{t.kcal.carbs}</span>
                      <span><i style={{ background: '#3f3f46' }} />{t.kcal.fat}</span>
                    </div>
                    <p className="t-note">{rich(t.kcal.notes[S.goal], { x: `${weekly} kg` })}</p>
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'rm' && (
              <article className="t-panel">
                {head(t.rm)}
                <div className="t-cols">
                  <div className="t-inputs">
                    {range('lw', t.rm.lifted, 20, 300, 2.5, 'kg')}
                    {range('lr', t.rm.reps, 1, 12)}
                    <div><span className="t-lbl">{t.rm.est}</span><div className="t-big"><Num v={orm} d={1} loc={loc} /><small>KG</small></div></div>
                    <p className="t-note">{rich(t.rm.note, { x: fmt(orm / w, 2) })}</p>
                  </div>
                  <div>
                    <span className="t-lbl">{t.rm.onBar}: <b style={{ color: '#fff' }}>{fmt(load, 1)} kg</b> — {side.length ? `${t.rm.perSide} ${side.map(p => fmt(p[0], p[0] % 1 ? 2 : 0)).join(' + ')}` : t.rm.empty}</span>
                    <div className="t-barbell" aria-hidden="true">
                      {(['l', 'r'] as const).map((sd, n) => (
                        <div key={`${sd}-${plateKey}`} className={`side ${sd}`} style={{ order: n * 2 }}>
                          <div className="collar" />
                          {side.map((p, i) => <div key={i} className="t-plate" style={{ '--i': i, height: p[1], width: p[2], background: p[3] } as CSSProperties} />)}
                        </div>
                      ))}
                      <div className="grip" style={{ order: 1 }} />
                    </div>
                    <div className="t-rm">
                      {PCTS.map(([p, reps]) => (
                        <button key={p} className={S.pct === p ? 'on' : ''} aria-pressed={S.pct === p} onClick={() => set({ pct: p })}>
                          <b>{pct(p, 0)}</b><span className="bar"><i style={{ width: `${p}%` }} /></span>
                          <span>{fmt(r25((orm * p) / 100), 1)} kg · {reps} {t.rm.rep}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'bf' && (
              <article className="t-panel">
                {head(t.bf)}
                <div className="t-cols">
                  <div className="t-inputs">
                    {range('waist', t.bf.waist, 55, 150, 0.5, 'cm')}
                    {range('neck', t.bf.neck, 25, 55, 0.5, 'cm')}
                    {!male && range('hip', t.bf.hip, 70, 150, 0.5, 'cm')}
                    <div className="t-kv two">
                      <div><b><Num v={(w * bf) / 100} d={1} loc={loc} /> kg</b><span className="k">{t.bf.fatMass}</span></div>
                      <div><b><Num v={w * (1 - bf / 100)} d={1} loc={loc} /> kg</b><span className="k">{t.bf.leanMass}</span></div>
                    </div>
                  </div>
                  <div>
                    <div className="t-gauge">
                      <svg viewBox="0 0 200 112" aria-hidden="true">
                        <path className="arc" d="M12 104 A88 88 0 0 1 188 104" stroke="#262626" />
                        <path className="arc fg" d="M12 104 A88 88 0 0 1 188 104" pathLength={100} strokeDasharray={100} strokeDashoffset={bfOk ? 100 - Math.min(100, (bf / 45) * 100) : 100} />
                      </svg>
                      <div className="mid"><div className="t-big" style={{ fontSize: '4.2rem' }}>{isTR && '%'}<Num v={bf} d={1} loc={loc} />{!isTR && '%'}</div></div>
                    </div>
                    <Scale min={male ? 2 : 10} max={male ? 35 : 42} cuts={male ? [6, 14, 18, 25] : [14, 21, 25, 32]} labels={t.bf.cats} val={bf} text={bfOk ? fmt(bf, 1) : '—'} />
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'ffmi' && (
              <article className="t-panel">
                {head(t.ffmi)}
                <div className="t-cols">
                  <div className="t-inputs">
                    {range('ffbf', t.ffmi.bf, 4, 45, 0.5, '%')}
                    <button
                      className="btn-primary t-ghost" style={{ alignSelf: 'flex-start' }}
                      onClick={() => (bfOk ? set({ ffbf: Math.round(Math.max(4, Math.min(45, bf)) * 2) / 2 }) : set({ tab: 'bf' }))}
                    >
                      {bfOk ? (t.ffmi.use as string).replace('{x}', pct(bf)) : t.ffmi.useNone}
                    </button>
                    <div className="t-kv two">
                      <div><b><Num v={lean} d={1} loc={loc} /> kg</b><span className="k">{t.ffmi.lean}</span></div>
                      <div><b><Num v={rawFfmi} d={1} loc={loc} /></b><span className="k">{t.ffmi.raw}</span></div>
                    </div>
                  </div>
                  <div>
                    <span className="t-lbl">{t.ffmi.norm}</span>
                    <div className="t-big"><Num v={ffmi} d={1} loc={loc} /></div>
                    <Scale min={15 + o} max={28 + o} cuts={ffCuts} labels={t.ffmi.cats} val={ffmi} text={fmt(ffmi, 1)} />
                    <p className="t-note">{t.ffmi.notes[ffIdx]}</p>
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'bmi' && (
              <article className="t-panel">
                {head(t.bmi)}
                <div className="t-cols">
                  <div>
                    <span className="t-lbl">{t.bmi.yours}</span>
                    <div className="t-big"><Num v={bmi} d={1} loc={loc} /></div>
                    <Scale min={15} max={40} cuts={[18.5, 25, 30, 35]} labels={t.bmi.cats} val={bmi} text={fmt(bmi, 1)} />
                  </div>
                  <div>
                    <span className="t-lbl">{t.bmi.range}</span>
                    <div className="t-big" style={{ fontSize: 'clamp(3rem,6vw,4.6rem)' }}><Num v={lo} loc={loc} />–<Num v={hi} loc={loc} /><small>KG</small></div>
                    <div className="t-kv two">
                      <div><b><Num v={devine} d={1} loc={loc} /> kg</b><span className="k">{t.bmi.devine}</span></div>
                      <div><b>{gap}</b><span className="k">{t.bmi.gap}</span></div>
                    </div>
                    <p className="t-note">{t.bmi.note}{' '}
                      <a className="t-link" href="#ffmi" onClick={e => { e.preventDefault(); set({ tab: 'ffmi' }) }}>{t.bmi.noteLink} →</a>
                    </p>
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'water' && (
              <article className="t-panel">
                {head(t.water)}
                <div className="t-cols">
                  <div className="t-inputs">
                    {range('train', t.water.train, 0, 180, 15, t.water.min)}
                    <div><span className="t-lbl">{t.water.env}</span>
                      <div className="t-chips">
                        <button className={!S.hot ? 'on' : ''} aria-pressed={!S.hot} onClick={() => set({ hot: 0 })}>{t.water.normal}</button>
                        <button className={S.hot ? 'on' : ''} aria-pressed={!!S.hot} onClick={() => set({ hot: 1 })}>{t.water.hot}</button>
                      </div>
                    </div>
                    <p className="t-note">{t.water.note}</p>
                  </div>
                  <div className="t-water">
                    <svg viewBox="0 0 120 240" aria-hidden="true">
                      <defs><clipPath id="t-bottle"><path d={BOTTLE} /></clipPath></defs>
                      <g clipPath="url(#t-bottle)">
                        <rect width="120" height="240" fill="#141414" />
                        <g className="t-wfill" style={{ transform: `translateY(${240 - Math.min(1, lit / 6) * 232}px)` }}>
                          <path className="t-wave" fill="#dc2626" d="M0 8 Q15 0 30 8 T60 8 T90 8 T120 8 T150 8 T180 8 T210 8 T240 8 V260 H0z" />
                        </g>
                      </g>
                      <path d={BOTTLE} fill="none" stroke="#444" strokeWidth="2" />
                    </svg>
                    <div>
                      <div className="t-big"><Num v={lit} d={1} loc={loc} /><small>{t.water.liter}</small></div>
                      <p className="t-lbl" style={{ marginTop: '.6rem' }}>{(t.water.glasses as string).replace('{n}', String(glasses))}</p>
                      <div className="t-glasses" key={glasses}>{Array.from({ length: glasses }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</div>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {S.tab === 'caf' && (
              <article className="t-panel">
                {head(t.caf)}
                <div className="t-cols">
                  <div className="t-drinks">
                    {DRINK_MG.map((mg, i) => {
                      const n = S.drinks[i] || 0
                      const bump = (x: number) => set({ drinks: { ...S.drinks, [i]: Math.max(0, n + x) } })
                      return (
                        <div key={i}>
                          <span>{t.caf.drinks[i]}</span><small>{mg} mg</small>
                          <button aria-label={`${t.caf.drinks[i]} −`} onClick={() => bump(-1)}>−</button>
                          <b>{n}</b>
                          <button aria-label={`${t.caf.drinks[i]} +`} onClick={() => bump(1)}>+</button>
                        </div>
                      )
                    })}
                  </div>
                  <div>
                    <span className="t-lbl">{t.caf.total}</span>
                    <div className="t-big"><Num v={cafTot} loc={loc} /><small>/ {cafLim} MG</small></div>
                    <div className={`t-meter ${cafState}`}><i style={{ transform: `scaleX(${Math.min(1, cafR)})` }} /></div>
                    <p className="t-note" aria-live="polite">
                      {cafR > 1 ? rich(t.caf.over, { x: `${fmt(cafTot - cafLim)} mg` })
                        : cafR > 0.8 ? rich(t.caf.near, { x: `${fmt(cafLim - cafTot)} mg` })
                        : cafTot ? rich(t.caf.ok, { x: `${fmt(cafLim - cafTot)} mg` })
                        : t.caf.empty}
                    </p>
                    <div className="t-kv two">
                      <div><b><Num v={cafPre} loc={loc} /> mg</b><span className="k">{t.caf.pre}</span></div>
                      <div><b>{t.caf.cutoff}</b><span className="k">{t.caf.cutoffLbl}</span></div>
                    </div>
                  </div>
                </div>
              </article>
            )}

            <div className="t-cta">
              <div><h3>{t.cta.title}</h3><p>{t.cta.text}</p></div>
              <div className="row">
                <a className="btn-primary" href={`/${locale}/basvuru`}>{t.cta.form}</a>
                <a className="btn-primary t-ghost" href={waUrl} target="_blank" rel="noopener noreferrer">{t.cta.wa}</a>
              </div>
            </div>

            {page && (
              <article className="t-article">
                <p className="t-tag">{t.articleTag}</p>
                {(page.sections as T[]).map((sec, i) => (
                  <section key={i}><h2>{sec.h}</h2><p>{sec.p}</p></section>
                ))}
                <h2>{t.faqTitle}</h2>
                <dl>
                  {(page.faq as T[]).map((f, i) => (<div key={i}><dt>{f.q}</dt><dd>{f.a}</dd></div>))}
                </dl>
                {initialTab && <a className="t-link" href={`/${locale}/araclar`}>← {t.allTools}</a>}
              </article>
            )}
          </div>
        </div>
      </div>

      <div className="t-disc"><div className="t-wrap">{t.disclaimer}</div></div>
    </div>
  )
}
