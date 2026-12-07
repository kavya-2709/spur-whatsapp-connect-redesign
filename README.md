# Spur · Connect WhatsApp, redesigned

A redesign of the WhatsApp connect step in Spur's onboarding (`use.spurnow.com/app/onboarding`), built as a working React prototype on Spur's own design tokens.

- **Live prototype:** https://kavya-2709.github.io/spur-whatsapp-connect-redesign/
- **Design (Figma):** https://www.figma.com/design/NrBgStFOaqPDtEiES7aD0N
- **Before vs after:** [COMPARISON.md](COMPARISON.md)

Run locally:

```
npm install
npm run dev
```

## Why this screen
A brand's 14-day trial only starts once a channel is connected, so this step is the gate to the whole product. Today it asks the brand to sort itself into Meta's categories ("API provider", "Direct Meta signup") and sends each choice to a second, text-heavy screen. The most common choice (WhatsApp Business app on a phone) is labelled "Extra step needed first" and opens with "Some limits from Meta". The full trace of the old flow is in [COMPARISON.md](COMPARISON.md).

## The redesign: one screen

**Left: one question in the owner's words.** *How do you reply to customers on WhatsApp today?*
- WhatsApp Business app *(most stores)*
- Regular WhatsApp
- A tool like Wati or Interakt
- I don't use WhatsApp for my store yet

**Right: the plan for that answer, shown instantly.** It has the same shape for every answer, at about 35 words:
1. Title and time (*Link your Business app · 3 min*)
2. **Do this first** (amber, only if needed): one item with a checkbox. The button stays locked until it's ticked.
3. **You'll need:** two icon tiles (*Your phone*, *Facebook login*)
4. **How it goes:** three icons in a row (*Log in to Facebook → Enter the code → Scan QR*)
5. One green reassurance line (*Keep replying from your phone. Customers see no change.*)
6. **Continue with Facebook →**

Before an answer is picked, the panel shows the WhatsApp preview (cart recovery / order updates / AI replies), so the space still sells the outcome.

**Also:** a blue offer strip (₹100 credits + 14-day trial, no card), a "Not sure which WhatsApp you have?" helper, "Book a call" as a quiet last option below a divider, and a recovery message if the Facebook window is closed early.

## Design rules used
- **Three colours, one job each:** blue = offer, selection, primary action · amber = something you must do first · green = what stays the same.
- **One idea per line, icons before words.** Details (like the 14-day rule for the Business app) sit behind "What changes in the app".
- **Spur's look kept:** Geist, `--primary`, borders and radius copied from production CSS; same top bar and progress dashes.

## Deliberately not changed yet
The day-1 Home dashboard shows four calls to action with clashing status messages ("trial hasn't started", "view-only mode", "Free"). It's tied to pricing and billing, so fix this gate first, then measure how many brands reach Home already connected.

## Built with
Vite, React, TypeScript, plain CSS on Spur's tokens, `lucide-react`, `@fontsource-variable/geist`. Meta's signup popup is simulated so both "finish" and "close early" can be demoed.
