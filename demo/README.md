# Interactive demos

The six GTM systems (lists, Slack, routing, CRM, reporting, call prep) are the first path on the [home page](https://josephdeville.com/#systems). These pages are the walkthroughs those rows open.

Static, self-contained. No backend, no API keys, no tracking.

| Walkthrough | Path | GTM motion |
|---|---|---|
| Deep Research + Hermes | [`/demo/`](./index.html) | Research + outbound |
| Signal list building | [`/case-studies/#cs-02`](../case-studies/index.html#cs-02) | Lists |
| Slack agents | [`/demo/slack-assistant/`](./slack-assistant/index.html) | Slack |
| Lead routing | [`/demo/lead-routing/`](./lead-routing/index.html) | Routing |
| Salesforce + HubSpot | [`/demo/crm/`](./crm/index.html) | CRM |
| Reporting automation | [`/demo/closed-lost/`](./closed-lost/index.html) | Reporting |
| BDR/SDR call prep | [`/demo/call-prep/`](./call-prep/index.html) | Call setup |
| SE request routing | [`/demo/se-request/`](./se-request/index.html) | SE coverage |

## View it

**Option 1 — Open the file directly**
Double-click `index.html` or drag it into your browser. Works offline.

**Option 2 — Live site**
Served directly at:
`https://josephdeville.com/demo/`

**Option 3 — Any static host**
Drop the repository root into Netlify, Vercel, Cloudflare Pages/Workers, or GitHub Pages — anything that serves static files.

## What the demo shows

Three pre-loaded prospects representing different personas × verticals:

1. **Technical Decisive** — VP of Engineering at a dev-tools SaaS
2. **Consensus Risk-aware** — Head of Operations at a mid-market law firm
3. **Numbers-First Analytical** — Director of Finance at a Series B payments company

For each prospect, you see:

- The research packet Deep Research would pull
- The persona read it would infer
- The close plan it would recommend
- Three Hermes-generated outbound variants

Click any variant to see the simulated learning signal that would re-weight it for future sends to that persona.

## What the demo doesn't do (and why)

This is a **static walkthrough**, not a live API that generates fresh outputs. Two reasons:

1. **Cost and abuse surface.** A live demo calling LLM APIs needs rate limits, auth, and ongoing spend. Not the right starting point for a portfolio piece.
2. **Fidelity of example.** The point of this demo is to show what the agent *produces*, not to prove the generator works. Hand-picked examples with full context are a better signal than live calls with no context.

If you want a live run against a real prospect, that's a 30-minute conversation and a shared screen — happy to do it on the next call.

## Full architecture

See [`../case-studies/01-cortex-deep-research-agent.md`](../case-studies/01-cortex-deep-research-agent.md) for the stack, the learning loop, and the measurable impact at Cortex.
