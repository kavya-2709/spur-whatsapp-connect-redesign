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

**One screen.** Left: one question in the owner's words. Right: their exact plan, which updates as soon as they pick.

| New answer (left) | Plan shown instantly (right) | What changed |
|---|---|---|
| **WhatsApp Business app** · *Most stores* | "Link your WhatsApp Business app" · 3 min · Same number. Steps: Facebook → number and code → scan QR. Green: "Your phone keeps working." Amber: "Open the app once every 14 days." The full list of app changes is folded under "What else changes in the app". | Positive first, honest second. Same facts as the old screen, ordered by what matters to the owner. |
| **Regular WhatsApp** | "Switch to WhatsApp Business first" · 5 min. Step 1 is flagged *Do this first*. The button stays disabled until they tick "I've installed WhatsApp Business". | Gets its own path. Nobody starts a Meta signup that will fail. |
| **A tool like Wati or Interakt** | "Move your number from Wati" · No downtime. Tool chips (Wati, Interakt, AiSensy…) personalise every line. Step 1: "Turn off the WhatsApp PIN" (two-step verification, explained in brackets). | Brands recognise their tool by name instead of "API provider". |
| **Not on WhatsApp yet** | "Start fresh with a new number" · Fewest limits. Step 1: "Check you're an admin on Facebook", shown **before** they open Meta. | The requirement that used to fail inside the Meta popup is now visible up front. |

**Design system on this screen:**
- **Blue strip** under the top bar: ₹100 credits + 14-day trial + no card. One place, always visible.
- **Green notes**: what stays the same. **Amber notes and "Do this first" tags**: things to know or do beforehand. **Blue step icons**: normal steps.
- **Icons with meaning**: the app icons themselves (WhatsApp vs WhatsApp Business "B"), a dashboard icon for Wati-type tools, a SIM card for a new number; and in the steps, the Facebook logo, a key (code), a QR code, a lock (PIN).
- **The WhatsApp phone preview stays**, smaller, as the empty state of the right panel. Before choosing, it shows what customers will get. After choosing, the panel shows the plan.
- **Closing the Facebook window early** shows "nothing changed, your answer is saved" and the button becomes "Try again with Facebook".

## Count

| | Old | New |
|---|---|---|
| Screens before Facebook opens | 2 | 1 |
| Technical words a brand must understand to choose | "API provider", "Direct Meta signup", "migrates" | none |
| Requirements visible before choosing / before Facebook | no / partly (inside the accordion) | yes / yes |
| Path for regular WhatsApp users | footnote | its own path |
| First thing shown on the most common path | "Some limits from Meta" | "Your phone keeps working" |

## Deliberately not changed
- Spur's tokens, top bar, progress bar, "Book a call", and the Meta popup itself.
- The business details form (name, email, website) from the old fresh-number path. It prefills Meta's popup and is useful, but it belongs **after** the choice. I'd keep it as-is and come back to it once the drop-off at this step is measured.
