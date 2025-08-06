const express = require('express');
const app = express();

const cors = require('cors');
const helloRoutes = require('./routes/helloRoutes');
const userRoutes = require('./routes/userRoutes');
const loginRoutes = require('./routes/loginRoutes');

const port = 3000;

app.use(cors());
app.use(express.json());

// app.use('/server', helloRoutes);
app.use('/server', loginRoutes);
app.use('/server/users', userRoutes);
  
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});