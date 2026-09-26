import express from 'express';
import path from 'path';
const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/student', (req, res) => {
  const { name, branch, semester } = req.body;

  res.send(`
        <h2>Student Information</h2>

        <p>Name: <b>${name}</b></p>
        <p>Branch: <u>${branch}</u></p>
        <p>Semester: ${semester}</p>
    `);
});

app.get('/student', (req, res) => {
  const { name, branch, semester } = req.body;

  res.send(`
        <h2>Student Information</h2>

        <p>Name: <b>${name}</b></p>
        <p>Branch: <u>${branch}</u></p>
        <p>Semester: ${semester}</p>
    `);
});

app.listen(PORT, () => {
  console.log(`Server is listening in http://localhost:${PORT}`);
});
