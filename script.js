// WebSocket connection
let socket;
let isConnected = false;
let usersOnline = 0;

// DOM Elements
const chatContainer = document.getElementById("chatContainer");
const messageInput = document.getElementById("messageInput");
const usernameInput = document.getElementById("usernameInput");
const sendBtn = document.getElementById("sendBtn");
const connectionStatus = document.getElementById("connectionStatus");
const statusIndicator = document.getElementById("statusIndicator");
const typingIndicator = document.getElementById("typingIndicator");
const usersCount = document.getElementById("usersCount");

// Initialize WebSocket connection
function initializeWebSocket() {
    try {
        socket = new WebSocket("ws://localhost:3000");

        // Connection opened
        socket.addEventListener("open", () => {
            console.log("✅ Connected to WebSocket server");
            isConnected = true;
            updateConnectionStatus(true);
            clearChat();
            addSystemMessage("🎉 Connected to chat server! You can now send messages.");
        });

        // Message received
        socket.addEventListener("message", (event) => {
            try {
                const data = JSON.parse(event.data);
                handleReceivedMessage(data);
            } catch (err) {
                console.error("Error parsing message:", err);
            }
        });

        // Connection closed
        socket.addEventListener("close", () => {
            console.log("❌ Disconnected from WebSocket server");
            isConnected = false;
            updateConnectionStatus(false);
            addSystemMessage(
                "⚠️ Disconnected from server. Attempting to reconnect in 3 seconds..."
            );
            setTimeout(initializeWebSocket, 3000);
        });

        // Connection error
        socket.addEventListener("error", (error) => {
            console.error("❌ WebSocket error:", error);
            isConnected = false;
            updateConnectionStatus(false);
            addSystemMessage(
                "❌ Connection error. Make sure the server is running on ws://localhost:3000"
            );
        });
    } catch (err) {
        console.error("Failed to create WebSocket:", err);
        addSystemMessage(
            "❌ Failed to connect. Make sure the server is running: node server.js"
        );
    }
}

// Handle received messages
function handleReceivedMessage(data) {
    if (data.type === "system") {
        addSystemMessage(data.message);
        if (data.message.includes("joined") || data.message.includes("left")) {
            updateUsersCount();
        }
    } else {
        const isOwnMessage = data.username === usernameInput.value;
        addMessage(data.message, data.username, data.timestamp, isOwnMessage);
    }
    hidingTypingIndicator();
}

// Add message to chat
function addMessage(message, username, timestamp, isOwn = false) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${isOwn ? "own" : ""}`;

    const messageBubble = document.createElement("div");
    messageBubble.className = "message-bubble";

    const usernameElement = document.createElement("div");
    usernameElement.className = "message-username";
    usernameElement.textContent = username;

    const textElement = document.createElement("div");
    textElement.className = "message-text";
    textElement.textContent = message;
    textElement.style.wordBreak = "break-word";

    const timestampElement = document.createElement("div");
    timestampElement.className = "message-timestamp";
    timestampElement.textContent = timestamp || new Date().toLocaleTimeString();

    messageBubble.appendChild(usernameElement);
    messageBubble.appendChild(textElement);
    messageBubble.appendChild(timestampElement);

    messageDiv.appendChild(messageBubble);
    chatContainer.appendChild(messageDiv);

    // Auto scroll to latest message
    scrollToBottom();
}

// Add system message
function addSystemMessage(message) {
    const systemDiv = document.createElement("div");
    systemDiv.className = "system-message";
    systemDiv.innerHTML = `<p>${message}</p>`;
    chatContainer.appendChild(systemDiv);
    scrollToBottom();
}

// Clear chat
function clearChat() {
    chatContainer.innerHTML = "";
}

// Scroll to bottom
function scrollToBottom() {
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 0);
}

// Update connection status
function updateConnectionStatus(connected) {
    if (connected) {
        connectionStatus.textContent = "Connected";
        statusIndicator.classList.add("connected");
        sendBtn.disabled = false;
    } else {
        connectionStatus.textContent = "Disconnected";
        statusIndicator.classList.remove("connected");
        sendBtn.disabled = true;
    }
}

// Show typing indicator
function showTypingIndicator() {
    typingIndicator.style.display = "flex";
}

// Hide typing indicator
function hidingTypingIndicator() {
    typingIndicator.style.display = "none";
}

// Update users count
function updateUsersCount() {
    // This could be improved with a more sophisticated count from the server
    usersCount.textContent = "?";
}

// Send message
function sendMessage() {
    const messageText = messageInput.value.trim();
    const username = usernameInput.value.trim() || "Anonymous";

    if (messageText === "") {
        return;
    }

    if (!isConnected) {
        addSystemMessage("⚠️ Not connected to server. Please wait...");
        return;
    }

    try {
        const messageData = {
            type: "message",
            message: messageText,
            username: username,
            timestamp: new Date().toLocaleTimeString(),
        };

        socket.send(JSON.stringify(messageData));

        // Add message to own chat
        addMessage(messageText, username, messageData.timestamp, true);

        // Clear input
        messageInput.value = "";
        messageInput.focus();
    } catch (err) {
        console.error("Error sending message:", err);
        addSystemMessage("❌ Failed to send message. Please try again.");
    }
}

// Event Listeners
sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

// Update username in real-time (allow user to change it)
usernameInput.addEventListener("change", () => {
    const newUsername = usernameInput.value.trim() || "Anonymous";
    usernameInput.value = newUsername;
    addSystemMessage(`📝 Your username is now: ${newUsername}`);
});

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 Initializing chat application...");
    initializeWebSocket();
    messageInput.focus();

    // Display welcome message
    addSystemMessage(
        "📡 Connecting to server... Make sure the server is running (node server.js)"
    );
});

// Handle page unload
window.addEventListener("beforeunload", () => {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.close();
    }
});

// Log for debugging
console.log("✅ Chat script loaded successfully");
