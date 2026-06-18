const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')

const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend-domain.vercel.app'
  ],
  credentials: true
}))
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err))


app.get('/', (req, res) => {
  res.send('Backend Running');
});
app.use('/api', authRoutes)

// app.listen(process.env.PORT, () => {
//     console.log(`Server Running On Port ${process.env.PORT}`)
// })
const PORT = process.env.PORT || 8000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server Running On Port ${PORT}`);
});