const express = require('express');
const app = express();
const db = require('./DbSetup/MySqlConnection');
const PerfumeRoutes = require('./routes/PerfumeRoutes');
const UserRoutes = require('./routes/UserRoutes');
const OrdersRoutes = require('./routes/OrdersRoutes');
const ReviewRoutes = require('./routes/ReviewRoutes');
const CartItemRoutes = require('./routes/CartItemRoutes');

app.use(express.json()); // Parse JSON bodies
const cors = require('cors');
app.use(cors());

// 🔍 Check MySQL DB connection
db.query('SELECT 1')
  .then(() => {
    console.log('✅ Connected to MySQL database successfully.');
  })
  .catch((err) => {
    console.error('❌ Failed to connect to MySQL database:', err.message);
  });

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Routes
app.use('/api/perfumes', PerfumeRoutes);
app.use('/api/users', UserRoutes);
app.use('/api/orders', OrdersRoutes);
app.use('/api/reviews', ReviewRoutes);
app.use('/api/cart_items', CartItemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
