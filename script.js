// WhatsApp Clone - script.js

const contacts = [
  { name: "Ali", message: "Hello! Kya haal hai?", time: "6:10 PM", avatar: "A" },
  { name: "Ahmed", message: "Kal milte hain.", time: "5:45 PM", avatar: "A" },
  { name: "Sara", message: "Photo bhej di hai.", time: "4:30 PM", avatar: "S" },
  { name: "Family Group", message: "Good morning!", time: "3:15 PM", avatar: "F" }
];

function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu) menu.classList.toggle("show");
}

function togglePanel(panelId) {
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.toggle("show");
}

function openChat(name, avatar = "A") {
  const conversation = document.getElementById("conversation");
  const welcome = document.querySelector(".welcome");
  const chatName = document.getElementById("chatName");
  const chatAvatar = document.getElementById("chatAvatar");

  if (welcome) welcome.style.display = "none";
  if (conversation) conversation.style.display = "flex";
  if (chatName) chatName.textContent = name;
  if (chatAvatar) chatAvatar.textContent = avatar;

  const messages = document.getElementById("messages");
  if (messages) {
    messages.innerHTML = `
      <div class="msg">Assalam-o-Alaikum!</div>
      <div class="msg mine">Wa Alaikum Assalam!</div>
    `;
  }
}

function backToChats() {
  const conversation = document.getElementById("conversation");
  const welcome = document.querySelector(".welcome");

  if (conversation) conversation.style.display = "none";
  if (welcome) welcome.style.display = "flex";
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  if (!input) return;

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "mine");
  input.value = "";
  input.focus();
}

function addMessage(text, type = "") {
  const messages = document.getElementById("messages");
  if (!messages) return;

  const messageElement = document.createElement("div");
  messageElement.className = `msg ${type}`;
  messageElement.textContent = text;

  messages.appendChild(messageElement);
  messages.scrollTop = messages.scrollHeight;
}

function voiceMessage() {
  alert("Voice message feature is for demo only.");
}

function videoNote() {
  alert("Video note feature is for demo only.");
}

function addEmoji(emoji) {
  const input = document.getElementById("messageInput");
  if (input) {
    input.value += emoji;
    input.focus();
  }
}

function demoOption(option) {
  alert(option + " feature is for demo only.");
}

function newChat() {
  const name = prompt("Enter contact name:");
  if (!name || !name.trim()) return;

  const chatName = name.trim();
  const avatar = chatName.charAt(0).toUpperCase();

  const chatList = document.querySelector(".chatlist");
  if (chatList) {
    const contact = document.createElement("div");
    contact.className = "contact";

    contact.innerHTML = `
      <div class="avatar"></div>
      <div class="info">
        <strong></strong>
        <p>New chat</p>
      </div>
      <span class="time">Now</span>
    `;

    contact.querySelector(".avatar").textContent = avatar;
    contact.querySelector("strong").textContent = chatName;

    contact.addEventListener("click", () => openChat(chatName, avatar));
    chatList.prepend(contact);
  }

  openChat(chatName, avatar);
}

function showTab(tabName) {
  document.querySelectorAll(".tabs button").forEach(button => {
    button.classList.remove("active");
    if (button.textContent.trim().toLowerCase() === tabName.toLowerCase()) {
      button.classList.add("active");
    }
  });

  alert(tabName + " section selected (demo only).");
}

function filterChats() {
  const search = document.querySelector(".search input");
  const filter = search ? search.value.toLowerCase() : "";

  document.querySelectorAll(".contact").forEach(contact => {
    const name = contact.textContent.toLowerCase();
    contact.style.display = name.includes(filter) ? "flex" : "none";
  });
}

// Send message when Enter is pressed
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("messageInput");

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
      }
    });
  }

  // Attach click events to existing contacts
  document.querySelectorAll(".contact").forEach(contact => {
    contact.addEventListener("click", () => {
      const nameElement = contact.querySelector("strong");
      const avatarElement = contact.querySelector(".avatar");

      const name = nameElement
        ? nameElement.textContent.trim()
        : "Contact";

      const avatar = avatarElement
        ? avatarElement.textContent.trim()
        : name.charAt(0).toUpperCase();

      openChat(name, avatar);
    });
  });

  // Search chats
  const searchInput = document.querySelector(".search input");
  if (searchInput) {
    searchInput.addEventListener("input", filterChats);
  }
});