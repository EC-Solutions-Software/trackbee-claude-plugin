---
name: get-help-faq
description: Explain TrackBee Insights access, troubleshooting, plan features, Shopify tracking and Meta Pixel reporting.
---

# TrackBee help

Use the relevant topic below to answer a help question. No store lookup is needed for general information. Plan details and features can change. Identify any uncertainty and give the user the [Insights documentation](https://docs.trackbee.ai/docs/insights-mcp) for current requirements.

## Troubleshooting

- Missing or stale tools: check that TrackBee Insights is connected and that the organization has the required access. Refresh the connection or reconnect through the client's connector settings if needed.
- Expired authorization: the user can sign in to TrackBee through the connector. Never request credentials in chat.
- Wrong store or stale figures: for an account-specific check requested by the user, confirm the store with `tool__list_my_stores` and available dates with `tool__get_range_calendar`.
- Service errors: retry a transient read once. If it persists, provide support@trackbee.io. Do not send reports, requests or conversation data.

## Insights plans

Observe covers store and ad metrics, creative analysis and product performance. Explain adds attribution, customer journeys and customer value. A store’s trial or legacy access may differ. If a data response includes an `insights_plan` note, distinguish trial coverage from ongoing access. Direct current price and billing questions to the [TrackBee app](https://app.trackbee.io/insights). Do not activate trials or change a plan.

## Meta Pixel — setup and structure

### Can you use the same Meta Pixel for multiple countries at the same time? When is that smart, and when is it not?

You could, but generally we recommend separating pixels per country to get a better overview and tighter control over the data. Separation makes troubleshooting and functionality checks easier. Meta pixels are very adaptable and learn quickly, so a single pixel will still work — separation is mainly about clarity.

### Is it smart to run multiple stores on the same pixel?

You could, but we recommend separating. One pixel per store gives a cleaner overview, easier troubleshooting, and clearer confirmation that things are working. Meta pixels are adaptable enough that this is a clarity decision, not a performance one.

### When would you recommend starting a new pixel instead of continuing with an existing one?

Only when you're changing the entire niche or industry. Even then, an existing pixel can adopt to new visitors and customers quickly. In most cases, keep the pixel you have.

### If you were starting a new store today, what would your ideal Meta tracking setup look like?

One pixel per store, created in Meta and connected to TrackBee Tracking with **all features enabled**. Keep it simple.

### How do you properly warm up a new Meta Pixel?

Meta pixels warm up automatically when they receive high-quality data. The key actions:

- Connect the pixel to TrackBee Tracking.
- Enable all available features (especially the **TrackBee conversion booster**, which uses the Meta Facebook & Instagram app to speed up Meta's processing).

Pixels are designed to process large amounts of data and are versatile — they don't need a manual warm-up routine.

### What are the biggest mistakes stores make with their pixel setup?

The most common one: **not enabling the TrackBee conversion booster**. The booster uses the Meta Facebook & Instagram app to increase the speed at which Meta processes the data, which materially improves how quickly conversions become usable for optimisation.

## Data delay and attribution timing

### How long does it usually take before purchases become visible in your ad account? What is considered a normal data delay?

- With the **TrackBee conversion booster**: as fast as **~1 hour**.
- Worst case: up to **72 hours**.
- Most orders show up in campaigns **within 24 hours**.

### Why do sales sometimes only appear in Meta Ads Manager hours later?

Meta isn't just processing one sale — it's processing all events across all advertisers and **modelling attribution** to assign credit to the right campaign. That's millions of events continuously, so the pipeline can't be real-time. Some delay between purchase and Ads Manager attribution is expected.

### How do you scale intelligently when tracking data comes in delayed and your numbers are lagging behind?

Patience. Campaigns and ads also need time to spin up and learn. Practical tips:

- Use **UTM parameters** for a real-time directional signal of performance.
- Trust **Meta Ads Manager** over time — its attribution becomes much more accurate once events finish processing.

Don't make scaling decisions on the first few hours of data.

## Learning, testing, and audiences

### Roughly how much purchase data does a pixel need before it becomes truly stable?

This is **per ad set**, not per pixel. An ad set needs **50 purchases per ad set** to exit the learning phase. After exit, it keeps learning, but performance is more stable.

Reference: https://www.facebook.com/business/help/112167992830700?id=561906377587030

### What happens if you test too many products at the same time on one pixel?

Not a big issue, as long as **each product and ad set gets enough time to accumulate data** before you make decisions. Don't kill ad sets before they have meaningful data.

### How do you prevent Meta from learning the wrong audiences during testing?

Use **Ad Set Budget Optimization** and set the **purchase event as the main optimisation event**. That keeps Meta focused on the right signal during testing.

## Server-side tracking and tracking quality

### How important is server-side tracking / Conversion API nowadays?

Critical. On a typical store, browser-only tracking loses **20–40% of events**; server-side tracking is required to close that gap. Meta is also automating more of the optimisation stack, which depends on high-quality data — which TrackBee Tracking supplies. Without server-side tracking you're flying partially blind and bidding less efficiently.

### What are signs that your tracking is not set up properly and that you might be losing revenue because of it?

- **Low EMQ scores** (Event Match Quality).
- **Server purchase events not matching Shopify orders** — counts or values that don't reconcile.

Both indicate identity/match data isn't reaching Meta cleanly.

### Why does Meta show more NewCustomerPurchase than Purchase on one ad?

TrackBee Tracking sends Meta one **Purchase** for every order, plus one **NewCustomerPurchase** or **ReturningCustomerPurchase** for the same order when new vs returning is on. Each order sends at most one of the two. When TrackBee's Meta script recorded the checkout, its new/returning status is used: Shopify's first-order flag, or new if that flag was absent. Otherwise, TrackBee uses a customer lookup in Shopify, including order count and customers sharing the email address. If that lookup cannot establish the status, the order is sent as new. This fallback can classify returning customers as new.

Meta reports each event under its own attribution. The two reported counts need not match on a single ad and a single day. A higher NewCustomerPurchase count does not by itself prove duplicate tracking or identify the cause of the gap. Compare the same attribution window and date range; seven days or more gives a broader view than one day. Meta's own "new customer" targeting and audience segments are Meta's definition, not a customer's first order in Shopify.

## Performance drops

### Why does a campaign sometimes suddenly perform worse even though the creatives are still the same? Could that be caused by the pixel?

It can be tracking-related, but usually isn't if nothing changed on the tracking side. With TrackBee Tracking connected, performance drops are **not caused by event tracking nor by the pixel itself**. Common real causes:

- **Audience fatigue** — the audience has seen the ad too many times.
- **Creative fatigue** — the creative itself stops performing.
- **External shifts** — competitor spend spikes, seasonality, market conditions.
- **Adjustments resetting the learning phase** — significant edits to budget, audience, or bid trigger a learning reset even when creatives are untouched.

When investigating a sudden drop, check these before suspecting the pixel.
