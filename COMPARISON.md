# Old flow vs new flow: Connect WhatsApp

## The old flow (live on use.spurnow.com, traced 7 Dec 2026)

**Screen 1 · "Where is your WhatsApp number today?"** has 3 cards. The brand picks one and presses Continue. Then a **different screen 2** opens for each card:

| Old card (screen 1) | What screen 2 shows | Problems for a new brand |
|---|---|---|
| **A fresh number** · *Direct Meta signup* | "Get ready to connect WhatsApp": a 4-step accordion. ① Check Facebook access (open Meta Business Settings, check the profile photo, the "business portfolio" and "Full access") ② Business details form (name, email, website, country) ③ Have the number ready ④ Create a WhatsApp Business account. Then Continue with Facebook. | Only now do they learn they need **Full admin access** on Facebook. Words like "business portfolio", "WhatsApp Business account", "Meta credit line". About 5 min. |
| **With another API provider** · *Extra step needed first* | "Move your number to Spur": ① Turn off two-step verification (open WhatsApp Manager, 4 sub-steps, confirm an email) ② Business details ③ Number ready ④ Create account. | "API provider", "2FA", "WhatsApp Manager". A brand on Wati doesn't know it counts as an "API provider". |
| **Keep using the WhatsApp Business app** · *Extra step needed first* | "Link your WhatsApp Business app": opens with **"Some limits from Meta"** (4 limits), then "we recommend a dedicated number", then a hidden "What changes in the app" list, then Continue with Facebook / "Use a dedicated number instead". It also says "Best done with Spur support on a call". | This is the option **most small stores need**, but it's labelled "Extra step needed first", and its next screen leads with limits and pushes them away. It feels risky, so they hesitate or drop off. |
| *(no card)* **Regular WhatsApp** | Only a footnote under the cards: "move to the WhatsApp Business app first, then pick the third option". | No path of its own. They leave, switch apps, and have to find their way back. |

**What all of this means:**
1. The brand has to **understand Meta's setup before choosing**: the words describe Meta's system, not the shop owner's day.
2. **Two screens** to read before Facebook opens, and the real requirements (admin access, PIN off, phone in hand) appear only on screen 2.
3. **The labels push people away** from the right choice: "Extra step needed first", "Some limits from Meta", "we recommend a dedicated number".
4. **No time or effort shown** up front, except on one path.
5. The important offer (₹100 credit, trial starts on connect) is a **small grey line** inside the card area.

## The new flow (this prototype)

**One screen.** Left: one question in the owner's words. Right: their plan, which updates as soon as they pick. Each plan is about 35 words and has the same shape: title + time, optional "Do this first", two "You'll need" tiles, three "How it goes" icons, one green reassurance line, and the button.

| New answer | Do this first | You'll need | How it goes | Reassurance |
|---|---|---|---|---|
| **WhatsApp Business app** (most stores) | — | Your phone · Facebook login | Log in to Facebook → Enter the code → Scan QR | Keep replying from your phone. Customers see no change. *(Details behind "What changes in the app")* |
| **Regular WhatsApp** | Install WhatsApp Business with this number | Your phone · Facebook login | same as above | Your chats and contacts come with you. |
| **A tool like Wati or Interakt** (pick your tool) | Turn off the WhatsApp PIN in Wati | Phone for SMS · Facebook login | Log in → Enter the code → Number moves | Same number, same chats. No downtime. |
| **Not on WhatsApp yet** | — | A new SIM · Facebook admin | Log in → Add store details → Verify number | The simplest setup, with no app limits. |

**Colour roles:** blue = offer strip, selection, main button · amber = do this first · green = what stays the same.
**Help:** "Book a call" sits below a divider on the left as a quiet last option.
**Facebook window closed early:** "Facebook closed early. Nothing changed." The button becomes "Try again with Facebook".

## Count

| | Old | New |
|---|---|---|
| Screens before Facebook opens | 2 | 1 |
| Technical words a brand must understand to choose | "API provider", "Direct Meta signup", "migrates" | none |
| Requirements visible before Facebook opens | partly (inside the accordion, screen 2) | yes, as two tiles |
| Words to read on the most common path | ~150 (limits list + recommendation + accordion) | ~35 |
| Path for regular WhatsApp users | footnote | its own path |
| First thing shown on the most common path | "Some limits from Meta" | "Your phone keeps working" |

## Deliberately not changed
- Spur's tokens, top bar, progress bar, "Book a call", and the Meta popup itself.
- The business details form (name, email, website) from the old fresh-number path. It prefills Meta's popup and is useful, but it belongs **after** the choice. I'd keep it as-is and come back to it once the drop-off at this step is measured.
