const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Route to handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const newMessage = {
        name,
        email,
        message,
        date: new Date().toISOString()
    };

    const messagesFilePath = path.join(__dirname, 'messages.json');

    // Read existing messages, append the new one, and write back
    let messages = [];
    if (fs.existsSync(messagesFilePath)) {
        try {
            const fileData = fs.readFileSync(messagesFilePath, 'utf8');
            messages = JSON.parse(fileData);
        } catch (err) {
            console.error('Error reading messages file:', err);
        }
    }

    messages.push(newMessage);

    fs.writeFile(messagesFilePath, JSON.stringify(messages, null, 2), (err) => {
        if (err) {
            console.error('Error saving message:', err);
            return res.status(500).json({ error: 'Failed to save message' });
        }
        res.status(200).json({ success: true, message: 'Message received successfully!' });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
