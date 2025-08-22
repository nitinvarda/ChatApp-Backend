# Claude Chat App

A full-stack React Native chat application that integrates with Claude AI via a Node.js backend.


## Project Structure
```
claude-chat-app/
├── backend/                 # Node.js/Express server
│   ├── src/
│   │   └── server.ts       # Main server file with Claude API integration
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example        # Environment variables template
```


## Features

- 💬 Real-time chat interface with Claude AI
- 📱 Native iOS and Android support
- 🎨 Beautiful message bubbles with timestamps
- ⚡ Typing indicators and loading states
- 🔄 Conversation history management
- 🚨 Error handling and connection status
- 🧹 Clear conversation functionality


## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- React Native development environment setup
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment variables:
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   PORT=3000
   NODE_ENV=development
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

   The backend will be running at `http://localhost:3000`



   ## API Endpoints

### Backend API

- `GET /health` - Health check endpoint
- `POST /api/chat` - Send chat message to Claude
- `POST /api/chat/clear` - Clear conversation history

### Example API Usage

```typescript
// Send a message
const response = await fetch('http://localhost:3000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: 'Hello Claude!',
    conversation: [] // Previous messages for context
  })
});
```



## Development

### Backend Development

- `npm run dev` - Start with hot reload
- `npm run build` - Build TypeScript
- `npm start` - Start production server


## Architecture

### Backend
- **Express.js** server with TypeScript
- **Anthropic SDK** for Claude AI integration
- **CORS** enabled for React Native requests
- Environment-based configuration


## Troubleshooting

### Backend Issues
- Ensure your Anthropic API key is valid and set in `.env`
- Check if port 3000 is available
- Verify Node.js version (16+)


### Network Issues
- If running on physical device, update `BASE_URL` in `chatApi.ts` to your computer's IP address
- Ensure both backend and mobile app are on the same network

## License

MIT License - see LICENSE file for details