# Campus Connect

**College FAQ Chatbot — Mini Project**

Campus Connect is a small browser-based chatbot prototype for Hi-Tech Institute of Technology. It uses a WhatsApp-inspired chat screen to answer common college questions. The current version runs locally and is not connected to WhatsApp.

## Open and run the demo

1. Open the `Campus Connect - College Chatbot` folder in VS Code to view the source files.
2. For a quick demo, open `index.html` in Chrome or Edge. No server is needed.

For the optional VS Code preview task, VS Code may ask whether to trust this folder before running tasks. If you trust the project files, choose **Trust Folder & Continue**, then press **Ctrl+Shift+B** and select **Run Campus Connect locally**. Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser. Stop the server with **Ctrl+C** in its VS Code terminal.

Python 3 is needed only for the optional preview task. The chatbot itself has no packages to install and no API key is needed.

## Try these questions

- What are the office hours?
- How much are the fees?
- Where is the college?
- How do I apply for admission?
- Where can I find my timetable?
- Tell me about the library.
- What can you help me with?

You can also click the suggested questions and topic buttons.

## Project files

- `index.html` — page content and chat layout
- `styles.css` — colors, layout, responsive design, and scrolling
- `app.js` — FAQ matching and chat behavior
- `.vscode/tasks.json` — one-click local preview task for VS Code
- `PROJECT_GUIDE.md` — how the app works and presentation practice notes

## College details in this demo

- Fees: ₹88,000
- Office hours: 10:00 AM–5:00 PM
- Telephone: 0240 255 3496
- Address: Walunj MIDC Road, Chhatrapati Sambhajinagar, Maharashtra 431136

These details were supplied for the prototype. Confirm them with the college before relying on or publishing them.

## Scope

This is a rule-based FAQ chatbot prototype. It matches words in a question to answers stored in `app.js`; it does not use AI, a database, or the WhatsApp Business Platform. A real WhatsApp version would need a server and an approved WhatsApp integration. See `PROJECT_GUIDE.md` for the current flow, limitations, and possible next steps.
