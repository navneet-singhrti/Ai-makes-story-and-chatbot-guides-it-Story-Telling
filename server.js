const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 🔑 API Key (Replace with process.env.OPENROUTER_KEY in production)
const OPENROUTER_API_KEY = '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';

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages format' });
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://aidocbuilder.com',
        'X-Title': 'CineAI Documentary Builder'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-70b-instruct', // Reliable, high-quality model
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenRouter API Error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('🔴 Server Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch AI response' });
  }
});

app.listen(PORT, () => console.log(`🚀 CineAI Server running on http://localhost:${PORT}`));