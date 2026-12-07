import { useState, type ReactNode } from 'react'
import {
  ArrowLeft, CalendarDays, CardSim, Check, ChevronDown, CircleCheck, CircleHelp,
  Gift, Info, Package, Plug, ShoppingBag, Sparkles,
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

/* ------------------------------------------------------------------ */
/* Content: one plain question, four answers, one path per answer      */
/* ------------------------------------------------------------------ */

type Answer = 'business' | 'regular' | 'provider' | 'fresh'

const PROVIDERS = ['Wati', 'Interakt', 'AiSensy', 'Gupshup', 'Twilio', '360dialog', 'Other'] as const
type Provider = (typeof PROVIDERS)[number]

const OPTIONS: { id: Answer; title: string; sub: string; icon: ReactNode; tag?: string }[] = [
  {
    id: 'business',
    title: 'Yes, on the WhatsApp Business app',
    sub: 'The green app with a “B” on its icon, on a phone at your store or with your team.',
    icon: <WaGlyph business size={24} />,
    tag: 'Most stores',
  },
  {
    id: 'regular',
    title: 'Yes, on regular WhatsApp',
    sub: 'The same app you use for family and friends.',
    icon: <WaGlyph size={24} />,
  },
  {
    id: 'provider',
    title: 'Yes, through a tool like Wati or Interakt',
    sub: 'You send messages from a website dashboard, not a phone.',
    icon: <Plug size={19} color="var(--muted-foreground)" />,
  },
  {
    id: 'fresh',
    title: 'No, I’ll use a new number',
    sub: 'A new SIM or virtual number that has never been on WhatsApp.',
    icon: <CardSim size={19} color="var(--muted-foreground)" />,
  },
]

type Step = { title: string; hint: string; pre?: boolean }
type Path = {
  time: string
  title: string
  sub: string
  steps: Step[]
  needs: string[]
  keeps: string
  heads?: string
}

function getPath(answer: Answer, provider: Provider): Path {
  const tool = provider === 'Other' ? 'your current tool' : provider
  const fb: Step = { title: 'Log in with Facebook', hint: 'Use the account that manages your business page.' }
  switch (answer) {
    case 'business':
      return {
        time: 'About 3 minutes',
        title: 'Connect the WhatsApp Business app you already use',
        sub: 'Spur and your phone share the same number. Customers see no change.',
        steps: [
          fb,
          { title: 'Enter your number', hint: 'We send a 6-digit code to that phone.' },
          { title: 'Scan a QR code in the app', hint: 'WhatsApp Business → Linked devices. Chats then sync both ways.' },
        ],
        needs: ['The phone with this number, in your hand', 'Your Facebook login', 'WhatsApp Business updated to the latest version'],
        keeps: 'Your chats, contacts and the app on your phone keep working.',
        heads: 'A few app-only features, like disappearing and view-once messages, turn off on this number.',
      }
    case 'regular':
      return {
        time: 'About 5 minutes',
        title: 'Switch to WhatsApp Business, then connect',
        sub: 'Spur can’t connect to regular WhatsApp. Switching is free and takes two minutes.',
        steps: [
          { title: 'Install WhatsApp Business on the same phone', hint: 'Register your current number. It offers to bring your chats across.', pre: true },
          fb,
          { title: 'Enter your number and scan the QR code', hint: 'Same as any WhatsApp Business store from here.' },
        ],
        needs: ['The phone with this number', 'Your Facebook login', 'Two minutes to install WhatsApp Business'],
        keeps: 'Your chat history moves across when you switch apps.',
        heads: 'Regular WhatsApp stops working on this number once you switch.',
      }
    case 'provider':
      return {
        time: 'About 5 minutes',
        title: `Move your number from ${tool} to Spur`,
        sub: 'Same number, same chat thread for your customers. Only the dashboard changes.',
        steps: [
          { title: `Turn off two-step verification in ${tool}`, hint: 'Usually under WhatsApp settings. Their support can do it in a minute.', pre: true },
          fb,
          { title: 'Enter your number and the code', hint: 'The number moves to Spur. Usually done in minutes.' },
        ],
        needs: [`Access to your ${tool} account`, 'Your Facebook login', 'The phone or SIM that receives this number’s SMS'],
        keeps: 'Customers keep messaging the same number.',
        heads: `${tool === 'your current tool' ? 'Your current tool' : tool} stops sending from this number once it moves.`,
      }
    case 'fresh':
      return {
        time: 'About 2 minutes',
        title: 'Set up a new number for your store',
        sub: 'The cleanest start, with no limits from Meta. Customers message this new number.',
        steps: [fb, { title: 'Enter the new number', hint: 'Any SIM or virtual number that can get an SMS or call.' }, { title: 'Verify it with the code', hint: 'That’s it, you’re live.' }],
        needs: ['A number that has never been on WhatsApp', 'It can receive an SMS or call', 'Your Facebook login'],
        keeps: 'Nothing to switch off or move.',
      }
  }
}

/* ------------------------------------------------------------------ */
/* Right-hand preview: kept as-is from the current screen              */
/* ------------------------------------------------------------------ */

type PreviewTab = 'cart' | 'orders' | 'ai'
const PREVIEW_CAPTION: Record<PreviewTab, string> = {
  cart: 'Bring back shoppers who left items in their cart.',
  orders: 'Confirm orders and share tracking without lifting a finger.',
  ai: 'Your AI agent answers product questions, day and night.',
}

function Preview() {
  const [tab, setTab] = useState<PreviewTab>('cart')
  return (
    <aside className="preview" aria-label="What customers will see">
      <div className="phone">
        <div className="screen">
          <div className="wa-bar">
            <div className="wa-av"><ShoppingBag size={14} /></div>
            Your store
          </div>
          <div className="chat">
            {tab === 'cart' && (
              <>
                <div className="bubble">
                  <div className="media"><ShoppingBag size={22} /></div>
                  Hi Priya, you left something behind 👀<br /><b>Linen Overshirt</b><br />₹2,499 · 1 item in your cart
                  <span className="cta">Complete my order</span>
                </div>
                <div className="bubble">Use COMEBACK10 for 10% off, today only.</div>
                <div className="bubble out">Just ordered, thank you! 🙌</div>
              </>
            )}
            {tab === 'orders' && (
              <>
                <div className="bubble">
                  <div className="media"><Package size={22} /></div>
                  Order #1042 is confirmed ✅<br />Arriving Thu, 10 Dec
                  <span className="cta">Track order</span>
                </div>
                <div className="bubble">Out for delivery today 🚚</div>
                <div className="bubble out">Got it, thanks!</div>
              </>
            )}
            {tab === 'ai' && (
              <>
                <div className="bubble out">Does the overshirt come in XL?</div>
                <div className="bubble"><Sparkles size={12} style={{ verticalAlign: -1 }} /> Yes! XL is in stock in Sand and Olive. Want me to add one to your cart?</div>
                <div className="bubble out">Sand please</div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="tabs" role="tablist">
        {(['cart', 'orders', 'ai'] as const).map((t) => (
          <button key={t} role="tab" className="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t === 'cart' ? 'Cart recovery' : t === 'orders' ? 'Order updates' : 'AI replies'}
          </button>
        ))}
      </div>
      <p className="preview-caption">{PREVIEW_CAPTION[tab]}</p>
    </aside>
  )
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [provider, setProvider] = useState<Provider>('Wati')
  const [switched, setSwitched] = useState(false)
  const [metaOpen, setMetaOpen] = useState(false)
  const [connected, setConnected] = useState(false)
  const [abandoned, setAbandoned] = useState(false)

  const path = answer ? getPath(answer, provider) : null
  const blocked = answer === 'regular' && !switched

  const trialEnd = new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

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

      <div className="page">
        <main className="main">
          <button className="back" onClick={reset}><ArrowLeft size={15} /> Back</button>

          {connected ? (
            <section className="done" aria-live="polite">
              <div className="done-icon"><CircleCheck size={26} /></div>
              <h2>WhatsApp is connected</h2>
              <p>Your 14-day trial has started. It ends on {trialEnd}, and your ₹100 in free credits is ready to use.</p>
              <button className="btn-primary" onClick={reset}>Set up cart recovery</button>
              <p style={{ marginTop: 12 }}><button className="link-btn" onClick={reset}>Restart this prototype</button></p>
            </section>
          ) : (
            <>
              <div className="hero">
                <div className="hero-logos"><SpurMark size={34} /> + <WaGlyph size={34} /></div>
                <h1>Do you reply to customers on WhatsApp today?</h1>
                <p>Tell us how, and we’ll pick the right way to connect. You don’t need to know any Meta terms.</p>
              </div>

              <div className="options" role="radiogroup" aria-label="How you use WhatsApp today">
                {OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    role="radio"
                    aria-checked={answer === o.id}
                    className="option"
                    onClick={() => { setAnswer(o.id); setSwitched(false) }}
                  >
                    <span className="option-icon">{o.icon}</span>
                    <span className="option-text">
                      <span className="option-title">{o.title}</span>
                      <span className="option-sub" style={{ display: 'block' }}>{o.sub}</span>
                    </span>
                    {o.tag && <span className="tag">{o.tag}</span>}
                    <span className="radio" />
                  </button>
                ))}
              </div>

              <details className="tell-apart">
                <summary><Info size={14} /> Not sure which WhatsApp you have? <ChevronDown size={14} /></summary>
                <div className="tell-apart-body">
                  <div className="app-compare">
                    <WaGlyph business size={30} />
                    <p><b>WhatsApp Business</b>Icon has a “B”. Settings shows “Business tools”.</p>
                  </div>
                  <div className="app-compare">
                    <WaGlyph size={30} />
                    <p><b>Regular WhatsApp</b>Plain phone icon. No “Business tools” in settings.</p>
                  </div>
                </div>
              </details>

              {path && answer && (
                <section className="path" key={answer} aria-live="polite">
                  <div className="path-head">
                    <div className="eyebrow">Your path · {path.time}</div>
                    <h2>{path.title}</h2>
                    <p>{path.sub}</p>
                  </div>

                  {answer === 'provider' && (
                    <div className="providers" style={{ paddingTop: 14 }} aria-label="Your current tool">
                      {PROVIDERS.map((p) => (
                        <button key={p} className="chip" aria-pressed={provider === p} onClick={() => setProvider(p)}>{p}</button>
                      ))}
                    </div>
                  )}

                  <div className="path-body">
                    <div className="path-col">
                      <div className="col-title">What happens</div>
                      <ol className="steps">
                        {path.steps.map((s, i) => (
                          <li key={s.title} className={s.pre ? 'pre' : ''}>
                            <span className="step-n">{s.pre ? '!' : path.steps[0].pre ? i : i + 1}</span>
                            <span>{s.title}{s.pre && <> <span className="tag" style={{ background: 'var(--warning-soft)', color: 'var(--warning-text)', borderColor: 'transparent' }}>Do this first</span></>}<small>{s.hint}</small></span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="path-col">
                      <div className="col-title">Keep these handy</div>
                      <ul className="checks">
                        {path.needs.map((n) => (
                          <li key={n}><Check size={15} color="var(--primary)" />{n}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="keeps"><CircleCheck size={15} />{path.keeps}</div>
                  {path.heads && <div className="keeps warn"><Info size={15} />{path.heads}</div>}

                  {answer === 'regular' && (
                    <label className="keeps" style={{ background: 'var(--secondary)', color: 'var(--foreground)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={switched} onChange={(e) => setSwitched(e.target.checked)} style={{ margin: '3px 0 0', accentColor: 'var(--primary)' }} />
                      I’ve installed WhatsApp Business and moved my number to it
                    </label>
                  )}
                </section>
              )}

              <div className="actions">
                {abandoned && (
                  <div className="keeps warn" role="status" style={{ margin: 0 }}>
                    <Info size={15} />
                    <span>The Meta window closed before it finished, so nothing changed on your number. Your answer is saved. Continue to pick up where you left off.</span>
                  </div>
                )}
                <button className="btn-primary" disabled={!answer || blocked} onClick={() => setMetaOpen(true)}>
                  {!answer ? 'Pick an answer to continue' : blocked ? 'Switch to WhatsApp Business first' : abandoned ? 'Try Facebook again' : 'Continue with Facebook'}
                </button>
                {answer && !blocked && (
                  <p className="btn-note">A Meta window opens to verify your business. You’ll come back here when it’s done.</p>
                )}
                <p className="credit"><Gift size={15} color="var(--primary)" /><span><b>₹100 in free credits</b> and your 14-day trial start once you’re connected.</span></p>
                <div className="help-row">Stuck? <button className="link-btn">Book a 10-min setup call</button> and we’ll do it with you.</div>
              </div>
            </>
          )}
        </main>

        <Preview />
      </div>

      {metaOpen && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Meta signup (simulated)">
          <div className="modal">
            <span className="meta-badge">Prototype</span>
            <h3>Meta’s signup window opens here</h3>
            <p>In the real product this is Meta’s Embedded Signup. For this prototype, pick how it ends.</p>
            <div className="row">
              <button className="btn-outline" onClick={() => { setMetaOpen(false); setAbandoned(true) }}>Close it midway</button>
              <button className="btn-primary" onClick={() => { setMetaOpen(false); setAbandoned(false); setConnected(true); window.scrollTo(0, 0) }}>Finish signup</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
