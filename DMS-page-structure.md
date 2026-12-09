# Botree DMS: Product Page Structure (v2)

> **Approach:** the client's own page (botree.ai/dms/botree-dms), with its exact copy and sections, restyled in the Botree homepage v2.1 (monotone) theme.
> **Build:** `site/botree-dms.html` (run `npm run dev` in `site/` → http://localhost:5173/botree-dms.html)
> **Copy source:** a full-page screenshot of the current client page (Dec 2026), transcribed verbatim.

## Story order
Client sections, lightly staged. Two changes from the client page: the 5 features gain an order-to-cash rail, and the CTA banner moves to the end.

| # | Act | Section (client heading) | v2.1 treatment |
|---|---|---|---|
| 1 | Claim | Hero: "India's #1 Distributor Management System" | Light hero with gradient glow, centred; Book Demo; avatars + ★★★★★ "Proven with 100K+ Distributors" |
| 2 | Proof | Trusted by Leading Companies | Homepage logo marquee |
| 3 | Proof | The Impact That Makes Us India's #1 DMS (1M+ · $1.2Bn+ · $60M+) | Ink shell, count-up stats with gradient numerals |
| 4 | How | Every feature crafted with unmatched depth (5 features) | Sticky 01→05 rail with progress; alternating rows with the client's product screenshots in gradient frames |
| 5 | Why Botree | Take full control of your distribution with Botree DMS (AI Power · Integration · Insights · Support) | Scroll-spy: the active item is fully visible and the others are faded (as on the client page); a sticky visual swaps per item |
| 6 | People | Leading companies power their distribution with Botree DMS | Video cards (Royal Canin, JLL featured, Dabur, Masoom); play opens the homepage video modal |
| 7 | Explore | Explore Our Suite of Products | Product tabs: FlexiDMS (client screenshot + copy), then MyDMS, SFA, Retailer App and Botree AI (homepage mega-menu one-liners) |
| 8 | Doubts | Frequently asked questions | Two-column bordered accordion, one open at a time |
| 9 | Act | Make Your Distribution Smarter with India's No.1 DMS | Ink banner with glow and the client's DMS app screenshot; Request a Demo. This replaces the homepage's closing CTA |
| — | — | Header, mega-menu, footer | Homepage, verbatim |

## Still needed from the client
1. **FAQ answers** for 4 questions. They were collapsed in the screenshot and are marked with a purple `.todo` on the page.
2. **Masoom video id.** The card is shown without a play button until the id arrives.
3. **Original product images** (cms.botree.ai) to replace the screenshot crops in `site/assets/dms/`.
4. **AI Power chip label:** the first chip is cut off in the reference ("Disaggreg… Targets & m…"). The page uses "Disaggregate Targets"; confirm the full label.
5. **Suite slides** for MyDMS, SFA, Retailer App and Botree AI. These use homepage copy and product logos. Supply screenshots if they should match the FlexiDMS slide.
