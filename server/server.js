const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok', server: 'LunaMart API' }));

app.listen(PORT, () => {
  console.log(`🚀 LunaMart API server running on http://localhost:${PORT}`);
});
