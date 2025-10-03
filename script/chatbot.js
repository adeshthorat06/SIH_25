document.addEventListener("DOMContentLoaded", () => {
    const sendBtn = document.getElementById("send-btn");
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const botReplies = {
        "hello": "👩‍🌾 Hello! How can I assist you with farming today?",
        "crop": "🌱 You can get advisory on crop rotation and soil health in our platform.",
        "market": "🛒 You can sell fresh produce directly to consumers using AgriQuest.",
        "weather": "☀️ Check your local weather app for updates. We’ll integrate weather advisory soon!",
        "bye": "👋 Goodbye! Stay sustainable with AgriQuest!"
    };

    function addMessage(message, type) {
        const msgDiv = document.createElement("div");
        msgDiv.classList.add(type === "user" ? "user-message" : "bot-message");
        msgDiv.textContent = message;
        chatBox.appendChild(msgDiv);
        chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll
    }

    function getBotReply(userMsg) {
        const lowerMsg = userMsg.toLowerCase();

        // Check if any keyword exists in user message
        for (let keyword in botReplies) {
            if (lowerMsg.includes(keyword)) {
                return botReplies[keyword];
            }
        }

        // Default fallback
        return "🤖 Sorry, I didn’t understand that. Try 'crop', 'market', or 'weather'.";
    }

    function sendMessage() {
        const userMsg = userInput.value.trim();
        if (userMsg === "") return;

        addMessage(userMsg, "user");
        userInput.value = "";

        const reply = getBotReply(userMsg);
        setTimeout(() => addMessage(reply, "bot"), 500);
    }

    sendBtn.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });
});
