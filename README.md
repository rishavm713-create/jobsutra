<p align="center"><img src="assets/hero.gif" width="900" alt="JobSutra: Built to get you interview calls, not silence. Turning 3D panels."></p>

<h3 align="center">Built to get you interview calls, not silence.<br>It finds the jobs, fixes your CV for each, fills the form. You say yes.</h3>

<p align="center">
<img src="https://img.shields.io/badge/price-%E2%82%B9999%20one%20time-1a7f37?style=for-the-badge&labelColor=161b22" alt="Price ₹999 one time"> <img src="https://img.shields.io/badge/built%20with-Claude-b35a32?style=for-the-badge&labelColor=161b22" alt="Built with Claude"> <img src="https://img.shields.io/badge/you%20approve-every%20application-6f42c1?style=for-the-badge&labelColor=161b22" alt="You approve every application"> <img src="https://img.shields.io/badge/your%20data-stays%20on%20your%20computer-1f6feb?style=for-the-badge&labelColor=161b22" alt="Your data stays on your computer"> <img src="https://img.shields.io/badge/made%20for-macOS-30363d?style=for-the-badge&labelColor=161b22" alt="Made for macOS">
</p>

<p align="center">
<a href="#watch">Watch</a> · <a href="#how-it-works">How it works</a> · <a href="#features">Features</a> · <a href="#limits">Limits</a> · <a href="#price-and-licence-key">Price</a> · <a href="#faq">FAQ</a> · <a href="#the-maker">Maker</a> · <a href="https://rishavm713-create.github.io/jobsutra/">Website</a>
</p>

## The goal

**Your phone rings for an interview, instead of one more day of silence.**

That is what JobSutra is built for. It does the boring part, you say yes, and your time goes into preparing. It cannot promise a call or an offer.

## Sound familiar?

| You right now | What changes |
|---|---|
| **Placements are over, and you are still looking** | A daily search, scored against your CV, queued for one yes |
| **Editing your CV again at 1 am** | A CV and cover letter tailored to each role |
| **Typing the same answers into every form** | Forms filled from facts you approved |
| **Applied on Naukri, no reply, lost track** | Follow-ups and a dashboard that shows where each one stands |

## Watch

<p align="center"><a href="assets/trailer.mp4"><img src="assets/trailer.gif" width="900" alt="JobSutra trailer: jobs scored against a CV, documents per role, a cover letter, form filling on a practice page"></a><br><sub><a href="assets/trailer.mp4">MP4 version</a> · fictional demo data, real program output</sub></p>

## How it works

<p align="center"><img src="assets/how.svg" width="900" alt="Brief, search, tailor, your yes, fill, follow up"></p>

<p align="center"><img src="assets/cards.svg" width="900" alt="CV and cover letter for each role; asks before it submits; follow-ups and a local dashboard"></p>

## Why believe it

- It writes from your real facts and shows you every document.
- `jobsutra practice` lets you watch it fill a pretend form before any real one.
- It does not apply without your yes.

**How soon:** after your brief, one `day` run searches, tailors and queues applications. It takes a few minutes.

**Your part:** read, then say yes. Want less? Full auto is opt-in and stops at sign-in, CAPTCHA, unknown questions, declarations and salary.

## Quick look

```text
$ jobsutra practice
practice passed: Application received
Confirmation number MOCK-0001
Nothing left this computer.
```

| At a glance | |
|---|---|
| **What it is** | A program on your Mac that runs your job search |
| **Who decides** | You. It never applies or sends without your yes, unless you turn auto on |
| **Accounts** | None needed to search, tailor, queue and fill. You sign in to job sites yourself |
| **Paid services** | None needed. AI help is optional and uses your own subscription |

## Features

<details>
<summary><b>Search</b></summary>

- One-time setup from your CV
- Daily job search and fit scoring
- Warnings on exclusivity and hours
- Watches company career boards you name

</details>
<details>
<summary><b>Tailor</b></summary>

- A CV and cover letter for each role
- A one-page portfolio from your real work
- Company research with source links

</details>
<details>
<summary><b>Apply</b></summary>

- Fills application forms in a real browser and asks before Submit
- Stops at sign-in, password, OTP, CAPTCHA and questions it cannot answer
- Full auto is opt-in; it also stops at declarations and salary questions

</details>
<details>
<summary><b>Follow up</b></summary>

- Tracking, follow-ups and a local dashboard
- Interview pack and slides when an interview is booked

</details>

<details>
<summary><b>Commands</b></summary>

| Command | Does |
|---|---|
| `jobsutra day` | The whole day up to sending, ends with a report |
| `jobsutra queue` | Read what it prepared |
| `jobsutra ok 1` | Your yes |
| `jobsutra fill 1` | Fills the form, asks before Submit |
| `jobsutra practice` | A pretend form on your computer |
| `jobsutra report` | Responses, ready applications, next actions |

</details>

<details>
<summary><b>Requirements</b></summary>

- A Mac
- Python 3.10 or newer, and Rust from [rustup.rs](https://rustup.rs)
- Google Chrome, and `pdftotext` (`brew install poppler`)
- Internet
- Optional: Claude Code with your own plan, Gmail and Google Calendar connected inside it

</details>

## Limits

- Mac only.
- Form filling is tested on a practice site only. Real job sites differ and may block automated browsers.
- Job sites' terms may forbid automated searching or applying. Your account could be limited. That is your choice.
- Matching and warnings are keyword rules. Read each posting yourself.
- AI drafts can be wrong. Check every line.
- No interviews or offers are promised.

## Price and licence key

### What ₹999 gets you

| Included | So you can |
|---|---|
| Daily job search and fit scoring | stop scrolling job boards |
| CV, cover letter and portfolio per role | stop rewriting |
| Form filling with your approval | stop retyping |
| Interview pack and slides | walk in prepared |
| Follow-ups, tracking and dashboard | know where each application stands |
| Your own licence key | run your copy |


**₹999, one time, for one person. Checkout is not open yet.**

1. After payment you receive the download and your own licence key by email.
2. Activate it once: `python3 adapters/licence.py activate YOUR-KEY`
3. Activate once, with internet. The key then works on that one computer. To move it, reply to your purchase mail.

**Licence:** one person, one computer. No sharing or reselling.

**Refunds:** this is a digital product that can be copied and kept, so there are no refunds once the key and download are delivered. You are refunded if you are charged twice, if they are never delivered, or if it does not work as described on a supported computer and we cannot fix it within 7 days.

Paid software, not open source. This repository holds the description and website, not the product.

## FAQ

<details>
<summary><b>Will it apply without asking?</b></summary>

No, unless you turn auto on yourself.

</details>
<details>
<summary><b>Does it type my passwords?</b></summary>

No. You sign in yourself in the browser window.

</details>
<details>
<summary><b>Do I need a paid AI?</b></summary>

No. It is optional.

</details>
<details>
<summary><b>Can I buy it now?</b></summary>

Not yet. Checkout is not open.

</details>

---

<p align="center">JobSutra is one of the <a href="https://rishavm713-create.github.io/sutra-intelligence-site/">Sutra Intelligence</a> products · Created by <a href="https://github.com/rishavm713-create">Rishav Mishra</a> · <a href="https://rishavm713-create.github.io/">Portfolio</a></p>

<p align="center"><a href="https://rishavm713-create.github.io/sutra-intelligence-site/">Sutra Intelligence</a> · <a href="https://github.com/rishavm713-create/file-sutra">FileSutra</a> · <a href="https://editsutra.github.io/">EditSutra</a> · <a href="https://github.com/rishavm713-create/token-zombie">Token Zombie</a> · <a href="https://github.com/rishavm713-create/clientsutra">ClientSutra</a> · <a href="https://github.com/rishavm713-create/websutra">WebSutra</a></p>

## Star history

<a href="https://star-history.com/#rishavm713-create/jobsutra&Date"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=rishavm713-create/jobsutra&type=Date&theme=dark">
<img alt="Star history chart for rishavm713-create/jobsutra" src="https://api.star-history.com/svg?repos=rishavm713-create/jobsutra&type=Date" width="600">
</picture></a>
