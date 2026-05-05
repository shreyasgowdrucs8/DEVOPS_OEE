const express = require('express');
const path = require('path');
const app = express();

const students = [
  { name: "Alice", course: "Math" },
  { name: "Bob", course: "Science" }
];

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/students', (req, res) => {
  let list = students.map(s => `<li>${s.name} - ${s.course}</li>`).join('');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Students</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <h1>Student List</h1>
      <ul>${list}</ul>
      <a href="/">Home</a> | <a href="/add">Add Student</a>
    </body>
    </html>
  `);
});

app.get('/add', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'add.html'));
});

app.post('/add', (req, res) => {
  const { name, course } = req.body;
  if (name && course) {
    students.push({ name, course });
  }
  res.redirect('/students');
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(3000, () => {
  console.log('Student Portal running on port 3000');
});