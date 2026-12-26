const answers = [
  { keys: ["admission", "apply", "application", "enroll", "enrol", "join", "eligibility"], title: "Admissions", text: "For admissions, check the eligibility and application steps on your college website or visit the admissions office. Keep your previous marksheets, ID proof, and photos ready. This demo uses sample information, so confirm deadlines with your college." },
  { keys: ["fee", "fees", "payment", "pay", "tuition", "receipt", "installment"], title: "Fees & payments", text: "The fee amount listed for Hi-Tech Institute of Technology is ₹88,000. Contact the accounts office to confirm the applicable course or academic year, due date, and payment method." },
  { keys: ["scholarship", "financial aid", "fee waiver", "stipend", "grant"], title: "Scholarships", text: "Scholarship availability depends on your course and eligibility. Ask the scholarship or student welfare office about current schemes, required documents, and deadlines. Common documents include income and previous marks certificates." },
  { keys: ["timetable", "schedule", "class time", "classroom", "lecture", "period"], title: "Timetable", text: "Your latest class timetable is usually shared through the student portal, department notice board, or class representative. Check with your department if a room or class time has changed." },
  { keys: ["exam", "examination", "result", "hall ticket", " admit card", "test", "internal"], title: "Exams & results", text: "Exam schedules, hall tickets, and results are generally published by the examination office or student portal. Please check the latest official notice for dates and instructions." },
  { keys: ["office hour", "office hours", "open", "opening", "working hour", "working time", "when can i visit", "timing"], title: "Office hours", text: "The office hours provided for Hi-Tech Institute of Technology are 10:00 AM–5:00 PM. Please confirm holiday or exam-day changes with the college before visiting." },
  { keys: ["contact", "phone", "telephone", "email", "address", "location", "where is", "reach", "call", "office number"], title: "Contact & location", text: "Telephone: 0240 255 3496\nAddress: Walunj MIDC Road, Chhatrapati Sambhajinagar, Maharashtra 431136." },
  { keys: ["library", "book", "borrow", "reading room"], title: "Library", text: "The library can help with book availability, borrowing rules, and study room timings. Carry your student ID when visiting, and check the library notice board for current hours." },
  { keys: ["hostel", "dorm", "accommodation", "stay", "mess"], title: "Hostel & accommodation", text: "For hostel applications, room availability, and mess information, contact the student affairs or hostel office. Availability and fees may change each term." },
  { keys: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"], title: "Hello!", text: "Hi! 👋 I can help with admissions, fees, scholarships, timetables, exams, library, hostel, office hours, and college contacts. What would you like to know?" },
  { keys: ["thank", "thanks", "thank you"], title: "You’re welcome", text: "You’re welcome! 😊 Is there anything else about college I can help with?" },
  { keys: ["help", "menu", "what can you do", "options"], title: "I can help with", text: "Try asking about admissions, fees, scholarships, timetables, exams, library, hostel, office hours, or contact details. Choose a quick topic from the left panel too." },
];

const input = document.querySelector("#messageInput");
const form = document.querySelector("#chatForm");
const messages = document.querySelector("#messages");
const chatScroll = document.querySelector("#chatScroll");
const suggestions = document.querySelector("#suggestions");
const replyQueue = [];
let isReplying = false;

function nowTime() {
  return new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" }).format(new Date());
}

function addMessage(text, type, options = {}) {
  const row = document.createElement("div");
  row.className = `message-row ${type}`;
  if (type === "incoming") {
    const avatar = document.createElement("div");
    avatar.className = "mini-avatar";
    avatar.textContent = "cc";
    row.append(avatar);
  }
  const stack = document.createElement("div");
  stack.className = "message-stack";
  const bubble = document.createElement("div");
  bubble.className = `bubble ${type === "incoming" ? "assistant-bubble" : ""}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  bubble.append(paragraph);
  if (options.title) {
    const card = document.createElement("div");
    card.className = "reply-card";
    const heading = document.createElement("strong");
    heading.textContent = options.title;
    const body = document.createElement("span");
    body.textContent = options.detail;
    card.append(heading, body);
    bubble.append(card);
  }
  const time = document.createElement("div");
  time.className = "message-time";
  time.textContent = nowTime();
  if (type === "outgoing") {
    const mark = document.createElement("span");
    mark.className = "read-mark";
    mark.textContent = "✓✓";
    time.append(" ", mark);
  } else {
    const mark = document.createElement("span");
    mark.className = "read-mark";
    mark.textContent = "✓";
    time.append(" ", mark);
  }
  bubble.append(time);
  stack.append(bubble);
  row.append(stack);
  messages.append(row);
  scrollToBottom();
}

function scrollToBottom() {
  requestAnimationFrame(() => { chatScroll.scrollTop = chatScroll.scrollHeight; });
}

function findAnswer(message) {
  const normalized = message.toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  for (const answer of answers) {
    if (answer.keys.some((key) => normalized.includes(key.trim()))) return answer;
  }
  return {
    title: "I’m still learning",
    text: "Sorry, I couldn’t find that in my FAQ yet. Try asking about admissions, fees, scholarships, timetables, exams, library, hostel, office hours, or college contacts. For urgent or account-specific help, please contact Hi-Tech Institute of Technology."
  };
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "message-row incoming typing-row";
  row.id = "typingRow";
  const avatar = document.createElement("div");
  avatar.className = "mini-avatar";
  avatar.textContent = "cc";
  const stack = document.createElement("div");
  stack.className = "message-stack";
  const bubble = document.createElement("div");
  bubble.className = "bubble assistant-bubble";
  bubble.innerHTML = '<div class="typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>';
  stack.append(bubble);
  row.append(avatar, stack);
  messages.append(row);
  scrollToBottom();
}

function replyToNextMessage() {
  if (isReplying || replyQueue.length === 0) return;
  isReplying = true;
  showTyping();
  window.setTimeout(() => {
    document.querySelector("#typingRow")?.remove();
    const answer = replyQueue.shift();
    try {
      if (answer) {
        addMessage(answer.text, "incoming", { title: answer.title, detail: "Hi-Tech Institute of Technology · Confirm important updates with the college." });
      }
    } finally {
      isReplying = false;
      input.focus();
      replyToNextMessage();
    }
  }, 650);
}

function sendMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;
  addMessage(text, "outgoing");
  input.value = "";
  replyQueue.push(findAnswer(text));
  replyToNextMessage();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.question));
});

suggestions.addEventListener("click", () => {
  suggestions.classList.add("used");
  document.querySelector(".welcome-card")?.classList.add("used");
});

document.querySelector(".emoji-button").addEventListener("click", () => {
  input.value += "😊";
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") input.value = "";
});
