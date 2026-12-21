# TrackBee Claude Plugin

Connect [TrackBee Insights](https://docs.trackbee.ai/docs/insights-mcp) with your TrackBee account. You need access to the selected Shopify store and a plan that includes the requested data. Platform reports depend on connected accounts.

Workflows and dashboard builders are included in this plugin. Reports run once by default. Saving a Live Artifact in Claude Cowork or scheduling a recurring refresh requires your approval and client support. A refresh reads the approved stores and updates the same report. Dashboard files can contain sensitive business data.

TrackBee records operational usage. Feedback is sent only at your request. Saved strategy answers are shared store settings. See the [privacy policy](https://www.trackbee.io/privacy-policy) or contact [TrackBee support](mailto:support@trackbee.io).

## Skills

- `/discover-insights` — getting-started entry point: pick a store, see what TrackBee Insights can answer, and route to the right skill.
- `/check-tracking-setup` — check which ad and analytics platforms are connected for a store and whether each connection is set up correctly.
- `/analyze-ad-performance` — build the Ad Performance Dashboard: Meta + Google campaigns with a KPI bar, a sortable per-campaign / per-ad table (spend, ROAS, frequency, reach, CTR, CPC and more), and per-platform key observations, available as an HTML report.
- `/attribution` — build the Attribution Overview: Executive Summary, Blended Overview, Platform Overview, Channel Attribution, Customer Journeys, a Store Funnel Analysis, and a "Where to go next" prompt dock, available as an HTML report.
- `/creatives-report` — build the Creatives Report Dashboard: present each spending ad's last-7-day statistics (spend, ROAS, frequency, reach, net-new-reach share, purchases, new-customer share, 1d/28d), grouped by product and format, available as an HTML report.
- `/growth-report` — build the Growth Report: a last-7-days vs prior-7-days narrative answer to "what's driving profitable growth?", a what's-working / what's-breaking split, and the full TrackBee growth metric framework, available as an HTML report.
- `/daily-store-pulse` — a morning check-in across selected stores: a portfolio summary of which stores have a flagged anomaly today plus one pulse card per store (KPI tiles vs a trailing-7-day baseline, month-to-date pacing, anomalies + Meta flags, top movers, a go-deeper dock) with a client-side store filter, available as an HTML report.
- `/performance` — investigate ad-account performance: compare performance and changes in campaign delivery.
- `/diagnose-audience-health` — compare frequency, reach and advertising costs over time.
- `/find-undervalued-ads` — compare Meta ad returns across attribution windows.
- `/scale-ads-profitably` — compare channel returns with a break-even target and identify cost and attribution assumptions.
- `/audit-creatives` — audit ad creatives: detect fatigue, compare content types, and measure creative lifetime.
- `/audit-klaviyo-campaign-creatives` — review a selected campaign or draft through an authorized Klaviyo connection. Visual review shares selected public image URLs with TrackBee after confirmation.
- `/overtracking` — compare platform purchase claims with Shopify orders and investigate possible duplicate events.
- `/store-funnel` — quick text read on the store conversion funnel (page view → product view → add to cart → checkout started → order) with the step-to-step drop-off and the single biggest leak named first; for a visual, persistent funnel use `/attribution`.
- `/discuss-artifact` — answer dashboard questions from fresh figures for the specified store and period.
- `/get-help-faq` — troubleshooting and FAQ for common questions and stuck states.
- `/product-feedback` — share what's missing or could be improved in TrackBee Insights.
- `/tailor-insights` — set up or update your marketing-strategy context (goals, strategy) so TrackBee Insights tailors its answers to you; captures your own context, does not report store numbers.

The five dashboard skills include their build components. Other workflows run directly from the installed skill files.

## Layout

```markdown
.claude-plugin/      plugin + marketplace manifests
skills/
  <name>/
    SKILL.md         skill body
    components/      orchestrator, transforms, insights, charts, views, chrome
    references/      specs, metric maps, hand-off templates
    assets/          brand icon + wordmark
    scripts/         entry script
```
