// Wait until the HTML is fully loaded before running JS
window.onload = function() {

// Store chatbot state (memory)
let userData = {
  destination: null,
  days: null,
  interests: [],
};

// Grab references to HTML elements (same names as HTML IDs)
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

// Function to display messages in the chat area
function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to simulate the bot "thinking"
function botReply(message) {
  addMessage("bot", "🤔 Thinking...");
  setTimeout(() => {
    // remove the "Thinking..." message
    chatBox.lastChild.remove();

    // Generate a real reply
    const reply = getBotResponse(message);
    addMessage("bot", reply);
  }, 700);
}

// When user clicks send
sendButton.addEventListener("click", handleSend);

// When user presses Enter
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleSend();
});

// Main message handler
function handleSend() {
  const text = userInput.value.trim();
  if (text === "") return;

  // Add user message to chat
  addMessage("user", text);
  userInput.value = "";

  // Get bot reply
  botReply(text);
}

// Function to generate bot replies
function getBotResponse(message) {
  const msg = message.toLowerCase();

  // 1️⃣ Check for greetings
  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hi there! 👋 Where are you planning to travel?";
  }

  // 2️⃣ Detect destination
  const destinationMatch = msg.match(/go to (\w+)/);
  if (destinationMatch) {
    userData.destination = destinationMatch[1];
    return `Great choice! ${capitalize(
      userData.destination
    )} sounds amazing. How many days are you planning to stay?`;
  }

  // 3️⃣ Detect number of days
  const daysMatch = msg.match(/(\d+)\s*(day|days)/);
  if (daysMatch) {
    userData.days = daysMatch[1];
    return `Got it — ${userData.days} days in ${
      userData.destination ? capitalize(userData.destination) : "your trip"
    }. What kind of activities do you enjoy (beach, hiking, museums...)?`;
  }

  // 4️⃣ Detect interests
  if (
    msg.includes("beach") ||
    msg.includes("mountain") ||
    msg.includes("museum") ||
    msg.includes("food") ||
    msg.includes("shopping")
  ) {
    userData.interests.push(message);
    return `Awesome! I’ll plan some ${message} activities for you. 🌴 Want me to create a day-by-day itinerary?`;
  }

  // 5️⃣ Detect confirmation
  if (msg.includes("yes") || msg.includes("sure")) {
    if (userData.destination && userData.days) {
      return `✨ Here’s a rough itinerary for ${userData.days} days in ${capitalize(
        userData.destination
      )}. (We’ll make this smarter later!)`;
    } else {
      return "Let’s gather your travel details first!";
    }
  }

  // 6️⃣ Fallback
  return "I’m here to help plan your trip. You can say something like: 'I want to go to Paris for 5 days.'";
}

// Helper function to capitalize first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Optional: typing effect before bot reply
function showTyping() {
  const typingMsg = document.createElement("div");
  typingMsg.classList.add("message", "bot");
  typingMsg.textContent = "💭 Typing...";
  chatBox.appendChild(typingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return typingMsg;
}

// Replace botReply function with this version:
function botReply(message) {
  const typingMsg = showTyping(); // show typing animation
  setTimeout(() => {
    typingMsg.remove();
    const reply = getBotResponse(message);
    addMessage("bot", reply);
  }, 900);
}



};
