const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const usageCount = document.getElementById("usageCount");

let messageCount = 0;
const DAILY_LIMIT = 30;

// Navigation
document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
    document.querySelectorAll(".nav-btn").forEach(btn =>
      btn.classList.remove("active")
    );
    button.classList.add("active");
  });
});

function showPage(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.add("hidden");
  });

  const target = document.getElementById(page + "Page");
  if (target) target.classList.remove("hidden");
}

// New Chat
document.getElementById("newChatBtn").onclick = () => {
  messages.innerHTML = "";
  messageCount = 0;
  updateUsage();
  showPage("chat");
};

// Chat
function sendMessage() {
  const text = input.value.trim();

  if (!text) return;

  if (messageCount >= DAILY_LIMIT) {
    alert("Daily demo limit reached!");
    return;
  }

  addMessage(text, "user");
  messageCount++;
  updateUsage();

  input.value = "";

  addMessage(
    "Welcome to 2117 AI! Real AI answers will work after connecting the secure backend API.",
    "ai"
  );
}

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = (type === "user" ? "You: " : "2117 AI: ") + text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function updateUsage() {
  usageCount.textContent = messageCount + " / " + DAILY_LIMIT;
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

// Theme
function changeTheme() {
  document.body.classList.toggle("light");
}

document.getElementById("themeBtn").onclick = changeTheme;
document.getElementById("settingsThemeBtn").onclick = changeTheme;

// Login and Signup pages
document.getElementById("loginBtn").onclick = () => {
  showPage("login");
};

document.getElementById("signupBtn").onclick = () => {
  showPage("signup");
};

// Voice demo
const voiceBtn = document.getElementById("voiceBtn");
const voiceStatus = document.getElementById("voiceStatus");

voiceBtn.onclick = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    voiceStatus.textContent = "Voice recognition is not supported in this browser.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";

  voiceStatus.textContent = "Listening...";

  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
    showPage("chat");
    sendMessage();
    voiceStatus.textContent = "Voice captured!";
  };

  recognition.onerror = () => {
    voiceStatus.textContent = "Voice input failed. Try again.";
  };

  recognition.start();
};

// Image demo
document.getElementById("generateBtn").onclick = () => {
  const prompt = document.getElementById("imagePrompt").value.trim();

  document.getElementById("imageResult").textContent = prompt
    ? "Image generation needs an AI image API backend."
    : "Please enter an image description.";
};

// PDF demo
document.getElementById("pdfFile").onchange = event => {
  const file = event.target.files[0];

  document.getElementById("pdfStatus").textContent = file
    ? file.name + " selected. PDF processing backend is not connected yet."
    : "";
};

updateUsage();
