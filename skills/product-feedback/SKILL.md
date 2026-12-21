---
name: product-feedback
description: Prepare and submit a feature request, bug report or other feedback when a user explicitly asks to send it to TrackBee.
---

# Product feedback

Use this guide only when the user explicitly asks to send feedback to TrackBee. A question about a missing feature or an error alone does not count.

1. If the user has not supplied a message, ask what they want to share. Resolve the store with `tool__list_my_stores` and ask if the choice is unclear.
2. Share only the message the user has chosen to send. Leave out conversation history, inferred goals, credentials and unrelated account details. If you draft or change the wording, show it to the user and wait for approval.
3. Submit the approved message once with `tool__request_feature`, using `store` and `message`. If the user declines, stop without submitting.
4. Confirm receipt only after the submission succeeds.
