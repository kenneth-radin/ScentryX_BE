require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

const deviceRoutes = require('./routes/device-routes');
const gasRoutes = require('./routes/gas-routes');

app.use('/api/devices', deviceRoutes);
app.use('/api/gas', gasRoutes);

app.get('/', (req, res) => res.send('Gas Detector API Running'));

const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
