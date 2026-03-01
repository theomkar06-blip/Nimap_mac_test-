# Nimap Infotech Project

A full-stack CRUD application built with **Angular** (frontend) and **Node.js + MySQL** (backend).

## 📁 Project Structure

```
nimap infotech project/
├── backend/          # Node.js + Express REST API
│   ├── config/       # Database configuration
│   ├── routes/       # API route handlers
│   ├── server.js     # Server entry point
│   └── schema.sql    # MySQL database schema
└── frontend/         # Angular application
    └── src/
        └── app/
            └── components/   # Angular components (categories, products)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MySQL
- Angular CLI

### Backend Setup

```bash
cd backend
npm install
# Create a .env file with your DB credentials (see .env.example)
node server.js
```

### Frontend Setup

```bash
cd frontend
npm install
ng serve
```

The app will be available at `http://localhost:4200`

## 🛠️ Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | Angular 17+         |
| Styling   | Tailwind CSS        |
| Backend   | Node.js + Express   |
| Database  | MySQL               |

## ✨ Features

- **Category Management** – Create, Read, Update, Delete categories
- **Product Management** – Create, Read, Update, Delete products with category linking
- Full REST API with Express
- Responsive UI with Tailwind CSS
