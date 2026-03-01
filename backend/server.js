// ============================================================
// server.js — Entry Point
// Sets up Express app, loads middleware, and mounts API routes.
// ============================================================

const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load .env variables (DB creds, PORT)

const app = express();

// ---------- Middleware ----------
// Allow requests from Angular (port 4200) to reach this API (port 3000)
app.use(cors({ origin: 'http://localhost:4200' }));

// Parse incoming JSON request bodies (e.g. { name: "Electronics" })
app.use(express.json());

// ---------- Routes ----------
// All category CRUD endpoints live in routes/categories.js
app.use('/api/categories', require('./routes/categories'));

// All product CRUD + pagination endpoints live in routes/products.js
app.use('/api/products', require('./routes/products'));

// ---------- Start Server ----------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
