# Calculator UI Upgrade

Runnable recreation of the supplied video **CALCULATOR UI UPGRADE**.

## Included
- Basic calculator UI with light gray keys and blue operator/equal buttons.
- Premium calculator UI with purple gradients, rounded pill keys, soft shadows and a styled display.
- Arithmetic: addition, subtraction, multiplication, division.
- AC, delete/backspace, percentage, decimal, double-zero and equals.
- Keyboard support: digits, `.`, `+`, `-`, `*`, `/`, `%`, Enter/`=`, Backspace, Escape/Delete.
- Division-by-zero handling and compact decimal formatting.
- Both calculator designs operate independently from their own on-screen buttons. Keyboard input keeps both synchronized.

## Run locally
No package installation or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

You can also open `index.html` directly in a modern browser.

## Structure
```text
calculator-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video shows a basic calculator and a premium calculator, including a small HTML/CSS/JavaScript code panel. The code panel text is too small to transcribe completely and reliably. This is a full runnable implementation recreating the visible UI and calculator behavior, not a verbatim copy of the original source.
