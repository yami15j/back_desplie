const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];
let id = 1;

app.get('/messages', (req, res) => {
  res.json(messages);
});

app.post('/messages', (req, res) => {
  const { text } = req.body;

  const message = {
    id: id++,
    text,
    createdAt: new Date()
  };

  messages.unshift(message);
  res.json(message);
});

app.listen(3000, () => {
  console.log('Backend en http://localhost:3000');
});
