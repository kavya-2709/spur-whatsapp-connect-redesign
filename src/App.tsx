import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, CardSim, ChevronDown, ChevronRight, CircleCheck, CircleHelp,
  Clock, Download, Gift, Headset, Info, LayoutDashboard, LockKeyhole, LockKeyholeOpen, Package,
  Phone, ShieldCheck, ShoppingBag, Smartphone, Sparkles,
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
      <circle cx="12" cy="12" r="11" fill="var(--brand-facebook)" />
      <path d="M13.3 19v-6h2l.3-2.4h-2.3V9.2c0-.7.2-1.2 1.2-1.2h1.2V5.9c-.2 0-1-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.7H9v2.4h2V19h2.3Z" fill="#fff" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Answer = 'business' | 'regular' | 'provider' | 'fresh'

const PROVIDERS = ['Wati', 'Interakt', 'AiSensy', 'Gupshup', 'Twilio', 'Other'] as const
type Provider = (typeof PROVIDERS)[number]

const OPTIONS: { id: Answer; title: string; sub: string; icon: ReactNode }[] = [
  { id: 'business', title: 'WhatsApp Business app', sub: 'On a phone. Most stores reply this way.', icon: <WaGlyph business size={24} /> },
  { id: 'regular', title: 'Regular WhatsApp', sub: 'The same app you use with friends and family.', icon: <WaGlyph size={24} /> },
  { id: 'provider', title: 'A tool like Wati or Interakt', sub: 'From a dashboard on your computer.', icon: <LayoutDashboard size={19} /> },
  { id: 'fresh', title: 'I don’t use WhatsApp for my store yet', sub: 'I’ll connect a new number.', icon: <CardSim size={19} /> },
]

type Prep = { icon: ReactNode; text: string; hint?: string; todo?: boolean }
type Plan = {
  title: string
  sub: string
  time: string
  number: string
  prep: Prep[]
  steps: { title: string; hint: string }[]
  stays: string
  changes: string
  more?: string[]
}

const PHONE: Prep = { icon: <Smartphone size={16} />, text: 'The phone with this number, in your hand' }
const FB: Prep = { icon: <FbGlyph size={16} />, text: 'Your Facebook login', hint: 'The one that manages your business page' }
const FB_STEP = { title: 'Log in with Facebook', hint: 'A secure Facebook window opens on top of Spur.' }

function getPlan(a: Answer, provider: Provider): Plan {
  const tool = provider === 'Other' ? 'your current tool' : provider
  switch (a) {
    case 'business':
      return {
        title: 'Link your WhatsApp Business app',
        sub: 'Keep replying from your phone. New chats also show up in Spur.',
        time: 'About 3 minutes',
        number: 'Same number',
        prep: [PHONE, FB, { icon: <Download size={16} />, text: 'WhatsApp Business updated to the latest version' }],
        steps: [
          FB_STEP,
          { title: 'Enter your number', hint: 'Type in the 6-digit code we send to your phone.' },
          { title: 'Scan the QR code with your phone', hint: 'Allow “share chat history” when the app asks.' },
        ],
        stays: 'Your phone keeps working. Customers see no change.',
        changes: 'Open the app at least once every 14 days to stay linked.',
        more: [
          'Old chats stay on your phone. New chats show in both places.',
          'Calls and in-chat payments stay in the app.',
          'Broadcast lists become read-only. Send broadcasts from Spur.',
          'Disappearing and view-once messages turn off. Groups stay in the app.',
          'Linked computers log out once. You can link them again.',
        ],
      }
    case 'regular':
      return {
        title: 'Switch to WhatsApp Business first',
        sub: 'Spur only links with the Business app. Switching is free and keeps your chats.',
        time: 'About 5 minutes',
        number: 'Same number',
        prep: [
          { icon: <Download size={16} />, text: 'Install WhatsApp Business on this phone', hint: 'Sign in with your current number. It brings your chats along.', todo: true },
          PHONE,
          FB,
        ],
        steps: [
          FB_STEP,
          { title: 'Enter your number', hint: 'Type in the 6-digit code we send to your phone.' },
          { title: 'Scan the QR code with your phone', hint: 'Allow “share chat history” when the app asks.' },
        ],
        stays: 'Your chats and contacts move to the Business app with you.',
        changes: 'Regular WhatsApp stops working on this number once you switch.',
      }
    case 'provider':
      return {
        title: `Move your number from ${tool}`,
        sub: 'Customers keep the same number and chats. Only your dashboard changes.',
        time: 'About 5 minutes',
        number: 'Same number',
        prep: [
          { icon: <LockKeyholeOpen size={16} />, text: `Turn off the WhatsApp PIN in ${tool}`, hint: 'Also called two-step verification. Their support can do it for you.', todo: true },
          { icon: <Phone size={16} />, text: 'The phone or SIM that gets this number’s SMS' },
          FB,
        ],
        steps: [
          FB_STEP,
          { title: 'Pick the number to move', hint: 'Confirm it with the code sent by SMS.' },
          { title: 'Wait for the move to finish', hint: 'Usually a few minutes. The number works the whole time.' },
        ],
        stays: 'Customers keep messaging the same number, with no downtime.',
        changes: `Cancel your ${tool} plan only after the move is complete.`,
      }
    case 'fresh':
      return {
        title: 'Set up a new number',
        sub: 'The simplest setup, with no app limits. Customers message this new number.',
        time: 'About 5 minutes',
        number: 'New number',
        prep: [
          { icon: <CardSim size={16} />, text: 'A SIM or virtual number that has never used WhatsApp', hint: 'It must be able to receive an SMS or a call.' },
          { icon: <ShieldCheck size={16} />, text: 'Admin access to your business on Facebook', hint: 'If someone else owns the page, ask them to make you an admin.' },
        ],
        steps: [
          FB_STEP,
          { title: 'Add your business details', hint: 'Name, website and country.' },
          { title: 'Verify the new number', hint: 'Enter the code you get by SMS or call.' },
        ],
        stays: 'Nothing to switch off or move.',
        changes: 'Share the new number with customers once you’re live.',
      }
  }
}

/* ------------------------------------------------------------------ */
/* Empty state: WhatsApp preview                                       */
/* ------------------------------------------------------------------ */

type PreviewTab = 'cart' | 'orders' | 'ai'
const PREVIEW_CAPTION: Record<PreviewTab, string> = {
  cart: 'Bring back shoppers who left items in their cart.',
  orders: 'Send order and delivery updates automatically.',
  ai: 'Your AI agent answers product questions, day and night.',
}

function Preview() {
  const [tab, setTab] = useState<PreviewTab>('cart')
  return (
    <div className="empty">
      <p className="empty-eyebrow">What your customers will get</p>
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
      <p className="empty-caption">{PREVIEW_CAPTION[tab]}</p>
      <p className="empty-hint"><ArrowLeft size={14} /> Choose an option to see your setup steps</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [provider, setProvider] = useState<Provider>('Wati')
  const [done, setDone] = useState(false) // the one "do this first" item
  const [moreOpen, setMoreOpen] = useState(false)
  const [metaOpen, setMetaOpen] = useState(false)
  const [abandoned, setAbandoned] = useState(false)
  const [connected, setConnected] = useState(false)
  const panelRef = useRef<HTMLElement>(null)

  const plan = answer ? getPlan(answer, provider) : null
  const needsTodo = !!plan?.prep.some((p) => p.todo)
  const blocked = needsTodo && !done
  const trialEnd = new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

  useEffect(() => {
    if (answer && window.innerWidth < 960) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [answer])

  function choose(a: Answer) { setAnswer(a); setDone(false); setMoreOpen(false); setAbandoned(false) }
  function reset() { setAnswer(null); setDone(false); setConnected(false); setAbandoned(false); window.scrollTo(0, 0) }

  return (
    <>
      <header className="topbar">
        <div className="logo"><SpurMark /> Spur</div>
        <div className="progress" aria-label="Step 2 of 3"><span className="on" /><span className="on" /><span /></div>
        <div className="topbar-right">
          <button className="ghost-btn" aria-label="Help"><CircleHelp size={16} /></button>
          <div className="who">
            <div className="avatar">KY</div>
            <div><b>kavita yadav</b><small>Workspace 13099 · Free</small></div>
          </div>
        </div>
      </header>

      <div className="strip">
        <span className="strip-icon"><Gift size={14} /></span>
        <span><b>₹100 free credits</b> and your <b>14-day free trial</b> start as soon as WhatsApp is connected. No card needed.</span>
      </div>

      {connected ? (
        <main className="done-wrap">
          <section className="done" aria-live="polite">
            <div className="done-icon"><CircleCheck size={28} /></div>
            <h2>WhatsApp is connected</h2>
            <p>Your free trial runs until <b>{trialEnd}</b>, and ₹100 in credits is ready to use.</p>
            <button className="btn-primary" onClick={reset}>Set up cart recovery <ArrowRight size={16} /></button>
            <button className="btn-text" onClick={reset}>Restart prototype</button>
          </section>
        </main>
      ) : (
        <div className="layout">
          {/* ---------------- LEFT: the question ---------------- */}
          <section className="ask">
            <button className="back" onClick={reset}><ArrowLeft size={15} /> Back</button>

            <p className="eyebrow">Step 2 of 3 · Connect WhatsApp</p>
            <h1>How do you reply to customers on WhatsApp today?</h1>
            <p className="lede">Choose one, and we’ll show the exact steps for your setup.</p>

            <div className="options" role="radiogroup" aria-label="How you reply on WhatsApp today">
              {OPTIONS.map((o) => (
                <button key={o.id} role="radio" aria-checked={answer === o.id} className="option" onClick={() => choose(o.id)}>
                  <span className="option-icon">{o.icon}</span>
                  <span className="option-text">
                    <span className="option-title">{o.title}</span>
                    <span className="option-sub">{o.sub}</span>
                  </span>
                  <span className="radio" aria-hidden />
                </button>
              ))}
            </div>

            <details className="tell-apart">
              <summary>Not sure which WhatsApp you have? <ChevronDown size={14} /></summary>
              <div className="tell-apart-body">
                <div className="app-compare"><WaGlyph business size={28} /><p><b>WhatsApp Business</b>Icon has a “B”. Settings shows “Business tools”.</p></div>
                <div className="app-compare"><WaGlyph size={28} /><p><b>Regular WhatsApp</b>Plain phone icon. No “Business tools”.</p></div>
              </div>
            </details>

            {/* Tertiary option: quiet, at the end, clearly an alternative */}
            <div className="assist">
              <span className="assist-icon"><Headset size={16} /></span>
              <p>Prefer a hand? <span>A Spur expert can set this up with you on a 10-minute call.</span></p>
              <button className="btn-text">Book a call <ChevronRight size={14} /></button>
            </div>
          </section>

          {/* ---------------- RIGHT: the plan ---------------- */}
          <aside className="panel" ref={panelRef} aria-live="polite">
            {!plan || !answer ? (
              <Preview />
            ) : (
              <div className="plan" key={answer}>
                <div className="plan-scroll">
                  <header className="plan-head">
                    <h2>{plan.title}</h2>
                    <p>{plan.sub}</p>
                    <div className="meta">
                      <span><Clock size={14} /> {plan.time}</span>
                      <span className="dot" />
                      <span><Smartphone size={14} /> {plan.number}</span>
                    </div>
                  </header>

                  {answer === 'provider' && (
                    <div className="field">
                      <label className="field-label">Which tool do you use now?</label>
                      <div className="segmented" role="radiogroup">
                        {PROVIDERS.map((p) => (
                          <button key={p} role="radio" aria-checked={provider === p} onClick={() => setProvider(p)}>{p}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  <section className="block">
                    <h3>Before you start</h3>
                    <ul className="prep">
                      {plan.prep.map((p) => (
                        <li key={p.text} className={p.todo ? 'todo' : ''}>
                          <span className="prep-icon">{p.icon}</span>
                          <div className="prep-text">
                            <span>{p.text}</span>
                            {p.hint && <small>{p.hint}</small>}
                            {p.todo && (
                              <label className="check">
                                <input type="checkbox" checked={done} onChange={(e) => setDone(e.target.checked)} />
                                Done
                              </label>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="block">
                    <h3>What happens next</h3>
                    <ol className="steps">
                      {plan.steps.map((s, i) => (
                        <li key={s.title}>
                          <span className="step-n">{i + 1}</span>
                          <div><span className="step-title">{s.title}</span><small>{s.hint}</small></div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="block">
                    <h3>Good to know</h3>
                    <div className="know">
                      <div className="know-row"><CircleCheck size={16} className="ic-good" /><span>{plan.stays}</span></div>
                      <div className="know-row"><Info size={16} className="ic-warn" /><span>{plan.changes}</span></div>
                      {plan.more && (
                        <>
                          <button className="know-more" onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>
                            {moreOpen ? 'Hide' : 'See'} everything that changes in the app
                            <ChevronDown size={14} style={{ transform: moreOpen ? 'rotate(180deg)' : undefined }} />
                          </button>
                          {moreOpen && <ul className="more-list">{plan.more.map((m) => <li key={m}>{m}</li>)}</ul>}
                        </>
                      )}
                    </div>
                  </section>
                </div>

                <footer className="plan-foot">
                  {abandoned && (
                    <div className="alert" role="status">
                      <Info size={15} />
                      <span>The Facebook window closed before finishing. Nothing changed on your number.</span>
                    </div>
                  )}
                  <button className="btn-primary btn-lg" disabled={blocked} onClick={() => setMetaOpen(true)}>
                    {blocked ? 'Tick “Done” above to continue' : <>{abandoned ? 'Try again' : 'Continue'} with Facebook <ArrowRight size={16} /></>}
                  </button>
                  <p className="foot-note"><LockKeyhole size={12} /> Opens a secure Facebook window. You’ll come back here.</p>
                </footer>
              </div>
            )}
          </aside>
        </div>
      )}

      {metaOpen && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Facebook signup (simulated)">
          <div className="modal">
            <span className="meta-badge">Prototype</span>
            <h3>Facebook’s signup window opens here</h3>
            <p>In the live product this is Meta’s own popup. Choose how it ends.</p>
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

