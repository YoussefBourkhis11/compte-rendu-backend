const express = require ('express');
const app = express();
const port = 4000;

app.use (express.json());

app.get('/' , (req,res) => {
    res.send('Bienvenue sur la page À Propos !');
});

app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'youssef' },
    { id: 2, name: 'mohamed' },
    { id: 3, name: 'ali' }
  ];
  res.json(users);
});

app.post('/contact', (req, res) => {
  const { email, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: 'Email et message requis.' });
  }

  res.json({
    message: `Message reçu de ${email} !`
  });
});


app.listen(port, () => {
  console.log(`server is running at http://localhost:${port}`);
});