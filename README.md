# Spur: "Connect WhatsApp" redesign

A redesign of the **"Where is your WhatsApp number today?"** step in Spur's onboarding (`use.spurnow.com/app/onboarding`), built as a working React prototype in Spur's own design tokens.

Run it:

```
npm install
npm run dev
```

## The problem

A new brand's 14-day trial **only starts once a channel is connected**, and for most Indian D2C brands that channel is WhatsApp. So this step is the gate to the whole product.

The current screen asks the brand to sort itself into one of three technical categories:

| Current card | What a new brand has to know to pick it |
|---|---|
| A fresh number · *Direct Meta signup* | What "Meta signup" means |
| With another API provider · *Extra step needed first* | What an "API provider" is, and that Wati/Interakt count as one |
| Keep using the WhatsApp Business app · *Extra step needed first* | Whether their app is "Business" or regular |

What goes wrong:
1. **Jargon first.** "API provider", "Direct Meta signup", "migrates". A store owner thinks in terms of *where they reply to customers*, not Meta's architecture.
2. **The most common answer looks like the hard path.** Most small brands reply from the WhatsApp Business app on a phone. That card is labelled *"Extra step needed first"* and says *"We recommend moving to a dedicated number"*, which nudges them away from the path that suits them.
3. **The decision aid comes after the decision.** The "Not sure? Pick the third option" line sits below the cards in small grey text.
4. **No preview of the cost.** Nothing says what you'll need (your Facebook login, the phone in your hand, access to Wati) or how long it takes, so people start, hit a wall inside Meta's popup, and drop.
5. **Regular WhatsApp users have no card.** They're told in a footnote to go and switch apps, then come back.

## The redesign

**One question in the owner's language:** *"Do you reply to customers on WhatsApp today?"*

- Yes, on the WhatsApp Business app (marked *Most stores*)
- Yes, on regular WhatsApp
- Yes, through a tool like Wati or Interakt
- No, I'll use a new number

Spur works out the technical path. Picking an answer shows a **"Your path" card** right away:

- **What happens**: 2–3 numbered steps. Anything to do *before* Meta's window is flagged "Do this first".
- **Keep these handy**: the Facebook login, the phone, access to the old tool.
- **Time**: about 2, 3 or 5 minutes.
- **What stays the same** (green) and **what changes** (amber), in plain words.
- For Wati/Interakt users, provider chips personalise the steps ("Turn off two-step verification in Interakt").
- For regular WhatsApp users, the primary button stays disabled until they confirm they've switched. They can't start a Meta signup that will fail.

Also:
- An inline **"Not sure which WhatsApp you have?"** comparison (the "B" icon, "Business tools" in settings).
- The primary button says what it does: **"Continue with Facebook"**, with a line saying a Meta window will open and bring them back.
- **Closing Meta's window early** (the most common drop-off) now shows: *nothing changed on your number, your answer is saved*, and the button becomes "Try Facebook again".
- The success state names the trial end date and the ₹100 credit, then hands off to the first job (cart recovery).

## Kept on purpose

- The **right-hand phone preview** (cart recovery / order updates / AI replies). It sells the outcome well and isn't what confuses people.
- The **top bar, progress dashes, "Book a call", ₹100 credit**, and every token: font (Geist), colours (`--primary: oklch(48.8% .243 264.376)` etc.), radius `.45rem`, borders. These are copied from Spur's production CSS.

## Not changing yet (deliberately)

**The "Choose a plan / view-only mode" card on Home.** On day 1, Home shows four calls to action at once (banner, red "view-only, choose a plan", blue "Connect WhatsApp", channel list), and their status messages clash ("trial hasn't started" vs "view-only mode" vs "Free"). That needs fixing, but it's a pricing and lifecycle decision tied to billing logic, so it shouldn't change alongside this. Fix the gate first, then measure how many brands reach Home connected. If this works, fewer people will ever see that card.

## Built with

Vite + React + TypeScript, plain CSS on Spur's tokens, `lucide-react` icons, `@fontsource-variable/geist`. The Meta Embedded Signup popup is simulated with a modal, so both "finish" and "close midway" can be shown.
