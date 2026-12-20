# Codveda Advanced Level – Full-Stack Application

A full-stack Product Management Application developed as part of the **Codveda Technologies Full-Stack Development Internship – Advanced Level**.

The application allows users to create, view, and delete products through a web interface connected to a PostgreSQL database.

## Technologies Used

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)
- dotenv
- CORS

### Frontend
- HTML5
- CSS3
- JavaScript (Fetch API)

## Project Structure

```text
Task-1-Full-Stack-Application/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── productController.js
│
├── routes/
│   └── productRoutes.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Features

- Add new products.
- View all products.
- Delete products.
- Store product information in PostgreSQL.
- Retrieve saved products from the database.
- Responsive product management interface.
- REST API integration between frontend and backend.

## Database Setup

Create a PostgreSQL database named:

```sql
CREATE DATABASE codveda_fullstack;
```

Connect to the database and create the products table:

```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    price NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/yohannesdaniel042/codveda-advanced-fullstack.git
```

2. Navigate into the project:

```bash
cd codveda-advanced-fullstack
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/codveda_fullstack
PORT=3000
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

5. Start the development server:

```bash
npm run dev
```

6. Open your browser:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| POST | `/api/products` | Add a new product |
| DELETE | `/api/products/:id` | Delete a product |

### Example POST Request

```json
{
    "name": "Laptop",
    "description": "Dell Laptop",
    "price": 1200
}
```

## Security

- Database credentials are stored in environment variables.
- `.env` and `node_modules/` are excluded through `.gitignore`.
- SQL queries use parameterized values.

## Internship

**Organization:** Codveda Technologies  
**Program:** Full-Stack Development Internship  
**Level:** Advanced  
**Task:** Task 1 – Full-Stack Application

## Author

**Yohannes Daniel Alemayehu**

GitHub: [@yohannesdaniel042](https://github.com/yohannesdaniel042)
