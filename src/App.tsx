import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, CalendarDays, CardSim, Check, ChevronDown, CircleCheck, CircleHelp,
  Clock, Gift, LockKeyhole, Info, KeyRound, LayoutDashboard, Package, QrCode, RefreshCw, ShieldCheck,
  ShoppingBag, Smartphone, Sparkles, Store, TriangleAlert,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Brand marks                                                         */
/* ------------------------------------------------------------------ */

function SpurMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M8 11h16l-1.4 15.2A2 2 0 0 1 20.6 28H11.4a2 2 0 0 1-2-1.8L8 11Z" stroke="var(--primary)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M12 11V9a4 4 0 0 1 8 0v2" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12.5 18.5c1.8 2.2 5.2 2.2 7 0" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function WaGlyph({ size = 22, business = false }: { size?: number; business?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z" fill="var(--brand-whatsapp)" />
      {business ? (
        <text x="12" y="16.2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Geist Variable, sans-serif">B</text>
      ) : (
        <path d="M9.2 7.6c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2Z" fill="#fff" />
      )}
    </svg>
  )
}

function FbGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M13.3 19v-6h2l.3-2.4h-2.3V9.2c0-.7.2-1.2 1.2-1.2h1.2V5.9c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.7H9v2.4h2V19h2.3Z" fill="#fff" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Answer = 'business' | 'regular' | 'provider' | 'fresh'

const PROVIDERS = ['Wati', 'Interakt', 'AiSensy', 'Gupshup', 'Twilio', '360dialog', 'Other'] as const
type Provider = (typeof PROVIDERS)[number]

const OPTIONS: { id: Answer; title: string; sub: string; icon: ReactNode; tag?: string }[] = [
  { id: 'business', title: 'WhatsApp Business app', sub: 'On a phone. The app icon has a “B”.', icon: <WaGlyph business size={26} />, tag: 'Most stores' },
  { id: 'regular', title: 'Regular WhatsApp', sub: 'The same app you use with friends and family.', icon: <WaGlyph size={26} /> },
  { id: 'provider', title: 'A tool like Wati or Interakt', sub: 'You send messages from a website dashboard.', icon: <LayoutDashboard size={20} color="var(--primary)" /> },
  { id: 'fresh', title: 'Not on WhatsApp yet', sub: 'I’ll use a new number for my store.', icon: <CardSim size={20} color="var(--primary)" /> },
]

type Step = { icon: ReactNode; title: string; hint: string; first?: boolean }
type Note = { tone: 'good' | 'heads'; text: string }
type Plan = {
  title: string
  sub: string
  time: string
  badge: string
  steps: Step[]
  needs: string[]
  notes: Note[]
  more?: string[]
}

const fbStep = (hint = 'Use the Facebook account that runs your business page.'): Step => ({ icon: <FbGlyph size={15} />, title: 'Log in with Facebook', hint })

function getPlan(a: Answer, provider: Provider): Plan {
  const tool = provider === 'Other' ? 'your current tool' : provider
  switch (a) {
    case 'business':
      return {
        title: 'Link your WhatsApp Business app',
        sub: 'Keep replying from your phone. Every new chat also lands in Spur.',
        time: '3 min',
        badge: 'Same number',
        steps: [
          fbStep(),
          { icon: <KeyRound size={15} />, title: 'Enter your number and the code', hint: 'We send a 6-digit code to that phone.' },
          { icon: <QrCode size={15} />, title: 'Scan a QR code with the app', hint: 'Keep “share chat history” on when it asks.' },
        ],
        needs: ['Phone with this number', 'Facebook login', 'Latest WhatsApp Business'],
        notes: [
          { tone: 'good', text: 'Your phone keeps working. Customers see no change.' },
          { tone: 'heads', text: 'Open the app once every 14 days to stay linked.' },
        ],
        more: [
          'Old chats stay on your phone. New ones show in both places.',
          'Calls and in-chat payments stay in the app.',
          'Broadcast lists become read-only. Send broadcasts from Spur instead.',
          'Disappearing and view-once messages turn off. Groups stay in the app.',
          'Linked computers log out once. You can link them again.',
        ],
      }
    case 'regular':
      return {
        title: 'Switch to WhatsApp Business first',
        sub: 'Spur can’t link to regular WhatsApp. Switching is free and keeps your chats.',
        time: '5 min',
        badge: 'Same number',
        steps: [
          { icon: <Smartphone size={15} />, title: 'Install WhatsApp Business', hint: 'Sign in with the same number. It offers to bring your chats along.', first: true },
          fbStep(),
          { icon: <QrCode size={15} />, title: 'Enter your number and scan the QR code', hint: 'Same as any WhatsApp Business store from here.' },
        ],
        needs: ['Phone with this number', 'Facebook login', '2 min to install the app'],
        notes: [
          { tone: 'good', text: 'Your chats and contacts come with you.' },
          { tone: 'heads', text: 'Regular WhatsApp stops working on this number after the switch.' },
        ],
      }
    case 'provider':
      return {
        title: `Move your number from ${tool}`,
        sub: 'Same number, same chats for your customers. Only the dashboard changes.',
        time: '5 min',
        badge: 'No downtime',
        steps: [
          { icon: <LockKeyhole size={15} />, title: `Turn off the WhatsApp PIN in ${tool}`, hint: 'Called “two-step verification”. Their support can do it in a minute.', first: true },
          fbStep(),
          { icon: <RefreshCw size={15} />, title: 'Confirm the move', hint: 'Meta moves the number. It keeps working the whole time.' },
        ],
        needs: [`Login to ${tool}`, 'Facebook login', 'Phone that gets this number’s SMS'],
        notes: [
          { tone: 'good', text: 'Customers keep messaging the same number.' },
          { tone: 'heads', text: `Cancel your ${tool} plan only after the move is done.` },
        ],
      }
    case 'fresh':
      return {
        title: 'Start fresh with a new number',
        sub: 'The cleanest setup, with no limits. Customers message this new number.',
        time: '5 min',
        badge: 'Fewest limits',
        steps: [
          { icon: <ShieldCheck size={15} />, title: 'Check you’re an admin on Facebook', hint: 'Meta needs “Full access” to your business. Ask the owner if you’re not.', first: true },
          fbStep('Pick your business and fill in its name and website.'),
          { icon: <KeyRound size={15} />, title: 'Verify the new number', hint: 'Get the code by SMS or call. Then you’re live.' },
        ],
        needs: ['New SIM or virtual number', 'It can get an SMS or call', 'Facebook admin login'],
        notes: [
          { tone: 'good', text: 'Nothing to switch off or move.' },
          { tone: 'heads', text: 'The number must never have been on WhatsApp before.' },
        ],
      }
  }
}

/* ------------------------------------------------------------------ */
/* Right panel, empty state: the WhatsApp preview (smaller)            */
/* ------------------------------------------------------------------ */

type PreviewTab = 'cart' | 'orders' | 'ai'
const PREVIEW_CAPTION: Record<PreviewTab, string> = {
  cart: 'Bring back shoppers who left items in their cart.',
  orders: 'Send order and delivery updates automatically.',
  ai: 'Your AI agent answers product questions, day and night.',
}

function MiniPhone() {
  const [tab, setTab] = useState<PreviewTab>('cart')
  return (
    <div className="mini">
      <div className="mini-phone">
        <div className="wa-bar"><div className="wa-av"><ShoppingBag size={12} /></div>Your store</div>
        <div className="chat">
          {tab === 'cart' && (<>
            <div className="bubble">Hi Priya, you left something behind 👀<br /><b>Linen Overshirt</b> · ₹2,499<span className="cta">Complete my order</span></div>
            <div className="bubble out">Just ordered, thank you! 🙌</div>
          </>)}
          {tab === 'orders' && (<>
            <div className="bubble"><Package size={12} style={{ verticalAlign: -2 }} /> Order #1042 has shipped. Arriving Thursday.<span className="cta">Track my order</span></div>
            <div className="bubble out">Great, thanks!</div>
          </>)}
          {tab === 'ai' && (<>
            <div className="bubble out">Do you have this in size M?</div>
            <div className="bubble"><Sparkles size={11} style={{ verticalAlign: -1 }} /> Yes! The Linen Overshirt is in stock in M.<span className="cta">Buy now</span></div>
          </>)}
        </div>
      </div>
      <div className="tabs" role="tablist">
        {(['cart', 'orders', 'ai'] as const).map((t) => (
          <button key={t} role="tab" className="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t === 'cart' ? 'Cart recovery' : t === 'orders' ? 'Order updates' : 'AI replies'}
          </button>
        ))}
      </div>
      <p className="mini-caption">{PREVIEW_CAPTION[tab]}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [provider, setProvider] = useState<Provider>('Wati')
  const [switched, setSwitched] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [metaOpen, setMetaOpen] = useState(false)
  const [abandoned, setAbandoned] = useState(false)
  const [connected, setConnected] = useState(false)
  const panelRef = useRef<HTMLElement>(null)

  const plan = answer ? getPlan(answer, provider) : null
  const blocked = answer === 'regular' && !switched
  const trialEnd = new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

  // On narrow screens the plan sits under the options: bring it into view.
  useEffect(() => {
    if (answer && window.innerWidth < 960) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [answer])

  function choose(a: Answer) {
    setAnswer(a); setSwitched(false); setMoreOpen(false); setAbandoned(false)
  }
  function reset() {
    setAnswer(null); setSwitched(false); setConnected(false); setAbandoned(false); window.scrollTo(0, 0)
  }

  return (
    <>
      <header className="topbar">
        <div className="logo"><SpurMark /> Spur</div>
        <div className="progress" aria-label="Step 2 of 3"><span className="on" /><span className="on" /><span /></div>
        <div className="topbar-right">
          <button className="ghost-btn"><CalendarDays size={15} /><span>Book a call</span></button>
          <button className="ghost-btn" aria-label="Help"><CircleHelp size={16} /></button>
          <div className="who">
            <div className="avatar">KY</div>
            <div><b>kavita yadav</b><small>Workspace 13099 · Free</small></div>
          </div>
        </div>
      </header>

      {/* Offer strip: one colour, one place, always visible */}
      <div className="strip">
        <Gift size={16} />
        <span><b>₹100 free credits</b> and your <b>14-day free trial</b> start the moment WhatsApp is connected. No card needed.</span>
      </div>

      {connected ? (
        <main className="done-wrap">
          <section className="done" aria-live="polite">
            <div className="done-icon"><CircleCheck size={28} /></div>
            <h2>WhatsApp is connected</h2>
            <p>Your 14-day trial is on. It runs until <b>{trialEnd}</b>.</p>
            <div className="strip strip-inline"><Gift size={15} /><span><b>₹100 credits added.</b> Your first messages to customers are on us.</span></div>
            <button className="btn-primary" onClick={reset}>Set up cart recovery <ArrowRight size={16} /></button>
            <button className="link-btn" onClick={reset} style={{ marginTop: 12 }}>Restart prototype</button>
          </section>
        </main>
      ) : (
        <div className="layout">
          {/* LEFT: the one question */}
          <section className="ask">
            <button className="back" onClick={reset}><ArrowLeft size={15} /> Back</button>
            <div className="ask-head">
              <div className="pair"><SpurMark size={30} /><span>+</span><WaGlyph size={30} /></div>
              <h1>How do you reply to customers on WhatsApp today?</h1>
              <p>Pick one. We’ll show you the exact steps for your setup.</p>
            </div>

            <div className="options" role="radiogroup" aria-label="How you reply on WhatsApp today">
              {OPTIONS.map((o) => (
                <button key={o.id} role="radio" aria-checked={answer === o.id} className="option" onClick={() => choose(o.id)}>
                  <span className="option-icon">{o.icon}</span>
                  <span className="option-text">
                    <span className="option-title">{o.title}{o.tag && <span className="tag">{o.tag}</span>}</span>
                    <span className="option-sub">{o.sub}</span>
                  </span>
                  <span className="radio" />
                </button>
              ))}
            </div>

            <details className="tell-apart">
              <summary><CircleHelp size={14} /> Not sure which WhatsApp you have? <ChevronDown size={14} /></summary>
              <div className="tell-apart-body">
                <div className="app-compare"><WaGlyph business size={28} /><p><b>WhatsApp Business</b>“B” on the icon. Settings has “Business tools”.</p></div>
                <div className="app-compare"><WaGlyph size={28} /><p><b>Regular WhatsApp</b>Phone on the icon. No “Business tools”.</p></div>
              </div>
            </details>

            <div className="help-card">
              <div className="help-icon"><CalendarDays size={16} /></div>
              <div><b>Rather do it together?</b><span>A Spur expert sets it up with you in 10 minutes.</span></div>
              <button className="btn-outline-sm">Book a call</button>
            </div>
          </section>

          {/* RIGHT: plan for the chosen answer, always in view */}
          <aside className="panel" ref={panelRef} aria-live="polite">
            {!plan || !answer ? (
              <div className="panel-empty">
                <MiniPhone />
                <div className="empty-hint"><ArrowLeft size={15} /> Pick an answer to see your setup steps here.</div>
              </div>
            ) : (
              <div className="plan" key={answer}>
                <div className="plan-head">
                  <div className="plan-title">
                    <h2>{plan.title}</h2>
                    <p>{plan.sub}</p>
                  </div>
                  <div className="chips">
                    <span className="chip-info"><Clock size={13} /> {plan.time}</span>
                    <span className="chip-info"><Store size={13} /> {plan.badge}</span>
                  </div>
                </div>

                {answer === 'provider' && (
                  <div className="providers" aria-label="Which tool do you use?">
                    <span className="providers-label">Which tool?</span>
                    {PROVIDERS.map((p) => (
                      <button key={p} className="chip" aria-pressed={provider === p} onClick={() => setProvider(p)}>{p}</button>
                    ))}
                  </div>
                )}

                <ol className="stepper">
                  {plan.steps.map((s, i) => (
                    <li key={s.title} className={s.first ? 'first' : ''}>
                      <span className="step-dot">{s.icon}</span>
                      <div>
                        <div className="step-title">
                          <span className="step-num">{i + 1}.</span> {s.title}
                          {s.first && <span className="tag tag-warn">Do this first</span>}
                        </div>
                        <div className="step-hint">{s.hint}</div>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="needs">
                  <span className="needs-label">Keep handy</span>
                  {plan.needs.map((n) => <span key={n} className="need"><Check size={13} /> {n}</span>)}
                </div>

                <div className="notes">
                  {plan.notes.map((n) => (
                    <div key={n.text} className={`note note-${n.tone}`}>
                      {n.tone === 'good' ? <CircleCheck size={15} /> : <TriangleAlert size={15} />}
                      <span>{n.text}</span>
                    </div>
                  ))}
                  {plan.more && (
                    <>
                      <button className="more-btn" onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>
                        <Info size={14} /> What else changes in the app <ChevronDown size={14} style={{ transform: moreOpen ? 'rotate(180deg)' : undefined }} />
                      </button>
                      {moreOpen && <ul className="more-list">{plan.more.map((m) => <li key={m}>{m}</li>)}</ul>}
                    </>
                  )}
                </div>

                {answer === 'regular' && (
                  <label className="confirm">
                    <input type="checkbox" checked={switched} onChange={(e) => setSwitched(e.target.checked)} />
                    I’ve installed WhatsApp Business on this number
                  </label>
                )}

                <div className="plan-foot">
                  {abandoned && (
                    <div className="note note-heads" role="status">
                      <Info size={15} />
                      <span>The Facebook window closed early, so nothing changed. Your answer is saved. Try again when ready.</span>
                    </div>
                  )}
                  <button className="btn-primary btn-fb" disabled={blocked} onClick={() => setMetaOpen(true)}>
                    {blocked ? 'Switch to WhatsApp Business first' : <><FbGlyph size={17} /> {abandoned ? 'Try again with Facebook' : 'Continue with Facebook'}</>}
                  </button>
                  {!blocked && <p className="btn-note">A Facebook window opens. You’ll come back here when it’s done.</p>}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {metaOpen && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Facebook signup (simulated)">
          <div className="modal">
            <span className="meta-badge">Prototype</span>
            <h3>Meta’s signup window opens here</h3>
            <p>In the real product this is Meta’s own popup. Choose how it ends.</p>
            <div className="row">
              <button className="btn-outline" onClick={() => { setMetaOpen(false); setAbandoned(true) }}>Close it early</button>
              <button className="btn-primary" onClick={() => { setMetaOpen(false); setAbandoned(false); setConnected(true); window.scrollTo(0, 0) }}>Finish signup</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
