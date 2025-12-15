const express = require('express');
const cors = require('cors'); // Opcional: Recomendado instalar (npm install cors)
const app = express();

app.use(express.json()); // Importante para que lea JSON
// app.use(cors()); // Si instalas cors, descomenta esto

const userRouter = require('./router/user');
app.use('/api/user', userRouter);

// CAMBIO AQUÍ: Quita el '0.0.0.0', deja solo el puerto
app.listen(7225, () => {
  console.log('Server is running on port 7225');
});