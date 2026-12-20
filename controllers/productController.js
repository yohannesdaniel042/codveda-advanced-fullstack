import pool from "../config/db.js";

export const getProducts = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM products ORDER BY id DESC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { name, description, price } = req.body;

        if (!name || price === undefined || isNaN(Number(price)) || Number(price) < 0) {
            return res.status(400).json({ error: "Valid name and price are required" });
        }

        const result = await pool.query(
            "INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING *",
            [name, description || null, Number(price)]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const result = await pool.query(
            "DELETE FROM products WHERE id = $1 RETURNING *",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};