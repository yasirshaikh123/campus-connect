# Project Guide: Campus Connect

## Project at a glance

**Title:** Campus Connect — College FAQ Chatbot  
**Purpose:** Help students find basic college information through a simple chat interface.  
**Project type:** Browser-based, rule-based prototype.

## How a reply is made

1. The student types a message or chooses a suggested question.
2. `app.js` reads the message and makes it lowercase, then removes punctuation and extra spaces.
3. The program checks the message for keywords listed with each FAQ answer.
4. When a keyword matches, the matching answer is added to the chat. If nothing matches, the bot suggests topics it knows about.
5. A short typing animation appears before the answer. Replies are queued so fast messages are answered in order.

The visible chat and controls are in `index.html`. Their appearance and the scrollable chat area are in `styles.css`. The question matching and message behavior are in `app.js`.

## Topics the demo can answer

Admissions, fees, scholarships, timetable, exams and results, office hours, contact and location, library, hostel, greetings, and help.

## Suggested demonstration

1. Start the project in VS Code using the steps in `README.md`.
2. Ask “What are the office hours?” and point out the matched FAQ answer.
3. Ask “Where is the college?” to show the contact and location answer.
4. Type an unrelated question to show the fallback reply.
5. Send a few questions quickly, then scroll through the chat to show that earlier messages remain accessible.

## Practice explanation

> “Campus Connect is a browser-based college FAQ chatbot prototype. It matches keywords in a student's question with answers stored in JavaScript. HTML builds the chat page, CSS styles it, and JavaScript handles messages, FAQ matching, and the reply queue. This version is a local demo; WhatsApp connection is a future extension.”

## Questions you may be asked

**How does the chatbot choose an answer?**  
It normalizes the message and checks for a matching keyword in the FAQ list in `app.js`.

**What happens when there is no match?**  
The chatbot displays a fallback message with examples of topics it understands.

**Is it already connected to WhatsApp?**  
No. It is a local browser prototype with a WhatsApp-inspired interface. A live connection would require a backend and WhatsApp Business Platform setup.

**What are its limitations?**  
It uses fixed keyword rules, so it can miss questions phrased in an unexpected way. Some college information in the demo also needs confirmation from the college.

**What could be added next?**  
More verified FAQs, improved matching, language options, a backend, and then an approved WhatsApp integration.

Be ready to explain the files and personalize the FAQs so the project reflects your understanding. If asked about your process or tools, describe it honestly.
