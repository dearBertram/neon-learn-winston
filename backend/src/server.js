// backend/server.js
import express from 'express';

const app = express();
const PORT = process.env.PORT || 5001;

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from backend!' });
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});