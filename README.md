# 🚀 Real-Time Chat Room using WebSockets

A modern, real-time chat application built with HTML, CSS, JavaScript, and WebSockets. Chat instantly with multiple users without page refreshes!

## ✨ Features

### ✅ Core Features
- **Real-time Messaging** - Messages appear instantly for all connected users
- **WebSocket Connection** - Persistent connection for live communication
- **Connection Status** - Visual indicator showing connection state
- **Auto-scroll** - Automatically scrolls to latest messages
- **Username Customization** - Change your username anytime
- **System Messages** - Notifications when users join/leave

### 🎨 Optional Enhancements Included
- **Timestamps** ⏰ - Each message shows when it was sent
- **User Detection** 👤 - See who sent each message
- **Message Styling** - Different styles for sender vs receiver
- **Typing Indicator** - Shows when someone is typing (UI ready)
- **Enter to Send** - Press Enter to send messages quickly
- **Responsive Design** - Works on desktop and mobile
- **Dark Mode Support** - Automatic dark mode based on system preference
- **Smooth Animations** - Polished UI with sliding and typing animations

## 📋 Requirements

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## 🔧 Installation & Setup

### Step 1: Install Dependencies

```bash
cd /workspaces/Real-Time-Chat-Room-using-WebSockets
npm install
```

This installs the `ws` package needed for the WebSocket server.

### Step 2: Start the Server

```bash
npm start
```

or

```bash
node server.js
```

You should see:
```
✅ WebSocket server running on ws://localhost:3000
```

### Step 3: Open the Chat Interface

You have two options:

**Option A: Using VS Code Live Server (Recommended)**
1. Right-click on `index.html`
2. Select "Open with Live Server"
3. The chat will open automatically in your browser

**Option B: Manual Browser Access**
1. Open your browser
2. Navigate to `http://localhost:5500` (if using Live Server) or use the file path

### Step 4: Test the Chat

1. Open `index.html` in two different browser tabs (or windows)
2. Enter a username in one tab
3. Type a message and click "Send" or press Enter
4. The message appears instantly in the other tab! ✅

## 📚 How It Works

### Architecture

```
┌─────────────────────┐
│   Browser Tab 1     │
│  (Client 1)         │
└──────────┬──────────┘
           │ WebSocket
           │
┌──────────▼──────────┐
│   Node.js Server    │
│  (ws://localhost:   │
│   3000)             │
└──────────┬──────────┘
           │ WebSocket
           │
┌──────────▼──────────┐
│   Browser Tab 2     │
│  (Client 2)         │
└─────────────────────┘
```

### Message Flow

1. User types a message and clicks "Send"
2. JavaScript captures the message
3. Message is sent via WebSocket to the server
4. Server broadcasts to all connected clients
5. All clients receive the message instantly
6. Message appears in each user's chat window

## 🎯 Key Code Components

### Server-side (`server.js`)
- Creates WebSocket server on port 3000
- Manages connected clients
- Broadcasts messages to all clients
- Handles client disconnect events

### Client-side (`script.js`)
- Connects to WebSocket server
- Sends/receives messages
- Updates UI dynamically
- Handles connection status
- Implements auto-scroll and Enter-to-send

## ⚙️ Usage Guide

### Setting Your Username
1. Enter your desired username in the "Username:" field
2. The name will be displayed with all your messages

### Sending Messages
- **Method 1**: Type message and click "Send" button
- **Method 2**: Type message and press **Enter**

### Viewing Connection Status
- **Green dot** = Connected ✅
- **Red dot** = Disconnected ❌
- Status text shows "Connected" or "Disconnected"

### System Messages
- Yellow notifications show when users join/leave
- Helpful alerts about connection issues

## 🚨 Troubleshooting

### "Disconnected from server" message
**Issue**: Server isn't running
**Solution**: 
```bash
node server.js
```

### Messages not sending
**Issue**: Not connected to server
**Solution**: 
1. Check server is running
2. Verify URL is correct: `ws://localhost:3000`
3. Check browser console for errors (F12)

### "ERR_MODULE_NOT_FOUND"
**Issue**: Dependencies not installed
**Solution**:
```bash
npm install ws
```

### Connection works but no messages appear
**Issue**: Possible port conflict
**Solution**:
1. Check if port 3000 is in use:
   - Linux/Mac: `lsof -i :3000`
   - Windows: `netstat -ano | findstr :3000`
2. Kill the process or change port in `server.js`

## 🎮 Testing Scenarios

### Test 1: Multiple Users
1. Open 3 browser tabs with the chat
2. Change username in each tab
3. Send messages from different tabs
4. Verify all messages appear in all tabs ✅

### Test 2: Connection Loss
1. Send a message (should work)
2. Stop the server (Ctrl+C)
3. Verify "Disconnected" message appears
4. Restart server
5. Chat should automatically reconnect ✅

### Test 3: Rapid Messages
1. Send multiple messages quickly
2. Verify all appear in correct order ✅

## 🚀 Optional Enhancements You Can Add

### 1. Private Messaging
```javascript
// Send to specific user instead of broadcasting
```

### 2. Online Users List
```javascript
// Server tracks active users and broadcasts the list
```

### 3. Message History
```javascript
// Store messages in a database like MongoDB
```

### 4. Sound Notifications
```javascript
// Play sound on new message
const audio = new Audio("notification.mp3");
audio.play();
```

### 5. User Avatars
```javascript
// Add emoji or image avatars for each user
```

### 6. Message Search
```javascript
// Search through message history
```

### 7. Channels/Rooms
```javascript
// Create multiple chat channels
```

### 8. Deploy to Cloud
- **Heroku**: `git push heroku main`
- **Railway**: Similar to Heroku
- **Replit**: Free online hosting
- **AWS EC2**: Full control but more complex

## 📁 Project Structure

```
Real-Time-Chat-Room-using-WebSockets/
├── index.html          # Chat interface HTML
├── styles.css          # Chat styling
├── script.js           # Client-side WebSocket logic
├── server.js           # Node.js WebSocket server
├── package.json        # Project dependencies
└── README.md           # This file
```

## 🔐 Security Notes

This is a **demo project** for learning. For production use:

1. **Add Authentication** - User login/registration
2. **Validate Messages** - Check message content
3. **Rate Limiting** - Prevent spam
4. **HTTPS/WSS** - Use secure connections
5. **Database** - Persist messages
6. **Input Sanitization** - Prevent XSS attacks

## 🐛 Known Issues

- Typing indicator UI is ready but needs backend support
- User count shows "?" - could be improved with backend tracking
- No message persistence (refreshing clears history)

## 📝 API Reference

### WebSocket Message Format

#### Client → Server (Message)
```json
{
  "type": "message",
  "message": "Hello everyone!",
  "username": "John",
  "timestamp": "2:45:30 PM"
}
```

#### Server → All Clients
```json
{
  "type": "message",
  "message": "Hello everyone!",
  "username": "John",
  "timestamp": "2:45:30 PM"
}
```

#### System Messages
```json
{
  "type": "system",
  "message": "A new user has joined the chat",
  "timestamp": "2:45:25 PM"
}
```

## 🎓 Learning Outcomes

By completing this project, you'll learn:

- ✅ WebSocket API fundamentals
- ✅ Real-time communication patterns
- ✅ Node.js server creation
- ✅ Client-server architecture
- ✅ Event-driven programming
- ✅ DOM manipulation
- ✅ Responsive design
- ✅ Error handling & reconnection logic

## 🤝 Contributing

Feel free to fork and improve this project!

## 📄 License

This project is open source and available under the ISC License.

## 🙋 Support

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Look at browser console (F12 → Console tab)
3. Check server logs in terminal
4. Verify port 3000 is accessible

## 🎉 Enjoy Chatting!

You've successfully built a real-time chat application! Share it with friends and see it in action.

For questions or improvements, feel free to modify the code and experiment. Happy coding! 🚀