import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Anthropic } from '@anthropic-ai/sdk';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Types
interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

interface ChatRequest {
  message: string;
  conversation?: ChatMessage[];
}

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Chat backend is running!' });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversation = [] }: ChatRequest = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ 
        error: 'Message is required' 
      });
    }

    // Build conversation history for Claude
    const messages = [
      ...conversation.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: message
      }
    ];

    // Call Claude API
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: messages,
      system: "You are a helpful AI assistant. Be conversational, friendly, and provide useful responses."
    });

    const assistantMessage = response.content[0];
    
    if (assistantMessage.type !== 'text') {
      throw new Error('Unexpected response format from Claude');
    }

    const chatResponse: ChatMessage = {
      role: 'assistant',
      content: assistantMessage.text,
      timestamp: new Date().toISOString()
    };

    res.json({
      success: true,
      message: chatResponse,
      conversationId: req.headers['x-conversation-id'] || null
    });

  } catch (error) {
    console.error('Chat API error:', error);
    
    if (error instanceof Error && error.message.includes('API key')) {
      return res.status(401).json({
        error: 'Invalid API key configuration'
      });
    }

    res.status(500).json({
      error: 'Failed to process chat message',
      details: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
});

app.post('/api/chat/clear', (req, res) => {
  // Endpoint to clear conversation history if needed
  res.json({
    success: true,
    message: 'Conversation cleared'
  });
});

// Error handling middleware
app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Chat backend server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
  console.log(`💬 Chat endpoint: http://localhost:${PORT}/api/chat`);
  
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  Warning: ANTHROPIC_API_KEY not found in environment variables');
  }
});

export default app;