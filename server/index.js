const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Chatbot backend is running. Use POST /chat to interact.');
});

app.get('/chat', (req, res) => {
    res.send('Chatbot endpoint is ready. Please use POST requests.');
});

app.post('/chat', (req, res) => {
    const userText = req.body.message || '';
    let reply = "I'm here to assist you!";
    if (userText.toLowerCase().includes('hello')) {
        reply = 'Hello! How can I help you today?';
    } else if (userText.toLowerCase().includes('plan')) {
        reply = 'Your plan is Premium.';
    } else if (userText.toLowerCase().includes('customer service')) {
        reply = 'Connecting you to customer service...';
    }
    res.json({ reply });
});

app.listen(PORT, () => {
    console.log(`Chatbot backend running on http://localhost:${PORT}`);
});
