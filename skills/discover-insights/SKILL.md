---
name: discover-insights
description: Explore the store performance, attribution and advertising questions TrackBee Insights can answer.
---

# Explore TrackBee Insights

For a general introduction, explain the options without reading store data. If the user asks for an account-specific view, use `tool__list_my_stores`. Confirm the store if several are available. Explain a missing connection or access limit without guessing.

Offer a few examples relevant to the question. Wait for the user to select a topic before reading performance figures. Confirm the reporting window if needed.

- Ad performance: compare spending, reach and returns with the selected platform’s campaign and ad insights.
- Attribution: compare channel credit with store orders using `tool__get_attribution_channels` and `tool__get_dashboard_overview`. Keep platform claims separate from store totals.
- Revenue changes: check `tool__detect_anomalies` for changes in orders or revenue and `tool__get_daily_store_statistics` for the affected dates.
- Profit: compare `tool__get_profit_on_ad_spend` with spend and revenue for the same period. Identify missing costs.
- Store funnel: use `tool__get_funnel_overview` to identify the largest drop between steps.

For a requested dashboard or deeper analysis, offer the matching installed TrackBee skill. Leave the choice to the user.
