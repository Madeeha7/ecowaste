const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./config/database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Waste Management System API');
});

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/waste', require('./routes/waste'));
app.use('/api/marketplace', require('./routes/marketplace'));
app.use('/api/grievance', require('./routes/grievance'));

// Sync Database and Start Server
sequelize.sync({ force: false }) // Set force: true to drop tables and recreate (dev only)
  .then(() => {
    console.log('Database synced...');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.log('Error syncing database: ' + err));
