const express = require('express');
const app = express();
app.use(express.json()); // lets Express read JSON request bodies
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello, server!');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});