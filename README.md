# Kadai Voice — Shop Ledger

Single-store browser app for customer bills, credit, change owed, repayments, supplier invoices and a buying list. No demo loader or seeded records are included. All figures start at zero.

## Run

Requires Node.js 20+. No dependencies or build step. Run node server.mjs, then open http://127.0.0.1:4173. Leave the server running while using the app. Check ledger calculations with node --test tests/ledger.test.mjs.

The hackathon requires `docker-compose.yml`. Run `docker compose up --build` from this directory, then open http://localhost:4173. The container needs no API keys, database or environment file. Stop it with `docker compose down`. The voice microphone still needs a browser that supports speech recognition and microphone access; Docker only serves the app.

## Voice input

The default **One-tap microphone** mode starts the browser's speech recognizer when you tap Speak. A Speak button is available on every ledger screen. Choose English, Tamil or Kannada at the top. The app extracts a proposed entry, asks aloud for missing details, and reads the result back. Say save or cancel using the Speak button in the review dialog. No transaction fields are shown in this mode. Recognition support and microphone access depend on the browser and device; use a current Chrome or Edge if the embedded browser does not support it.

## Wispr Flow dictation

Install and sign in to the official Wispr Flow app. Select Wispr Flow dictation in Kadai Voice. Tap the main microphone button to focus the dictation field, then use your configured Flow shortcut. Flow inserts text into this field; after a pause the app opens a review. Correct the details, then dictate save into the confirmation field or tap Save entry. On Windows, the default hands-free shortcut is Ctrl+Windows+Space to start and stop dictation; confirm your actual shortcut in Flow settings.

This uses Wispr's documented cross-app dictation behavior, not an embedded SDK or API connection. The website cannot start Wispr's microphone or verify its sign-in. No private session tokens are used. Live Flow dictation still needs end-to-end verification on the user's signed-in installation.

The one-tap browser microphone uses Web Speech recognition. It is not Wispr Flow. Tamil/Kannada recognition and mixed-language transcription depend on the selected service. The app uses a limited local command interpreter, not a connected general-purpose language model. Tested Tamil and Kannada phrasing is shown under What can I say? Unfamiliar phrasing may require a retry or Wispr dictation review.

Tamil/Kannada confirmation text is shown in the selected language, including whether a balance is customer credit, supplier payment or change owed. If an owner says an ambiguous amount is "pending," they can answer who owes whom in Tamil or Kannada before saving. Spoken confirmations and summaries use matching installed browser voices when available; otherwise English is used. Accent and language coverage have not been validated with shopkeepers.

## Features

- Customer bills, partial payments, carried-forward credit, linked repayments and separate change owed.
- Supplier invoices and payments; duplicate invoice-reference checks.
- Optional single-item quantities on supplier purchases and sales. When both are recorded for the same item, the daily report shows gross profit for the sales whose wholesale cost can be matched. Sales without a matched cost are excluded from that figure.
- Optional supplier JPG, PNG or PDF attachments up to 1 MB each.
- Printable bills showing later payments and remaining balances. These are not GST tax invoices.
- Buying lists with repeated-request counts and bought/unbought controls. Common Tamil, Kannada and English names for milk, rice, sugar, soap and shampoo sheets merge on the list. Ask for the list or mark an item restocked in Tamil or Kannada; the response is shown in the selected language and spoken with a matching browser voice when available.
- Recorded daily sales, collections and outstanding balances.
- Explicit confirmation before financial saves and editable proposal fields.
- Store name, browser persistence, JSON backup download and restore.
- Start-fresh ledger control with an explicit in-app confirmation.
- Reversal of the last unchanged entry during the current app session.

## Storage and limits

Records and invoices remain in localStorage in this browser and origin. This is not multi-device cloud storage or a multi-user authenticated app. Download regular backups through Store & backup. Browser storage limits apply, especially to attachments; failed saves remain unsaved and display an error.

The app retains no microphone audio; the chosen dictation service handles its audio. No payment transfers, full stock accounting, automatic invoice OCR or tax filing are implemented. Tracked gross profit subtracts matched wholesale item costs from those sales only; it is not net profit and excludes rent, wages, waste, taxes and sales without recorded quantities. Summaries cover recorded entries only. No Wispr development usage is claimed; document actual use separately for the competition.

