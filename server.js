const WebSocket = require("ws");

// Create WebSocket server
const wss = new WebSocket.Server({ port: 3000 });

console.log("✅ WebSocket server running on ws://localhost:3000");

// Store connected clients
let clients = [];

wss.on("connection", (ws) => {
    console.log("🔌 New client connected. Total clients:", clients.length + 1);

    clients.push(ws);

    // Send a welcome message to the new client
    ws.send(JSON.stringify({
        type: "system",
        message: "Connected to chat server",
        timestamp: new Date().toLocaleTimeString()
    }));

    // Notify other clients about the new user
    broadcastMessage({
        type: "system",
        message: "A new user has joined the chat",
        timestamp: new Date().toLocaleTimeString()
    }, ws);

    ws.on("message", (data) => {
        try {
            const messageData = JSON.parse(data.toString());
            console.log("📩 Received:", messageData);

            // Broadcast message to all clients
            broadcastMessage(messageData);
        } catch (err) {
            console.error("❌ Error parsing message:", err.message);
        }
    });

    ws.on("close", () => {
        console.log("❌ Client disconnected. Total clients:", clients.length - 1);
        clients = clients.filter((client) => client !== ws);

        // Notify remaining clients
        broadcastMessage({
            type: "system",
            message: "A user has left the chat",
            timestamp: new Date().toLocaleTimeString()
        });
    });

    ws.on("error", (err) => {
        console.error("⚠️ Error:", err.message);
    });
});

// Broadcast message to all connected clients
function broadcastMessage(messageData, excludeClient = null) {
    clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN && client !== excludeClient) {
            client.send(JSON.stringify(messageData));
        }
    });
}

// Handle server shutdown gracefully
process.on("SIGINT", () => {
    console.log("\n🛑 Shutting down server...");
    wss.close(() => {
        console.log("✅ Server closed");
        process.exit(0);
    });
});
