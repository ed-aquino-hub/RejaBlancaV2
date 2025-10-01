import pool from "../config/db.js";

export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM producto");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProductoById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM producto WHERE id_producto = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createProducto = async (req, res) => {
  try {
    const { nombre, descripcion, categoria, precio, stock, caducidad, imagen } = req.body;
    const [result] = await pool.query(
      "INSERT INTO producto (nombre, descripcion, categoria, precio, stock, caducidad, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [nombre, descripcion, categoria, precio, stock, caducidad, imagen]
    );
    res.status(201).json({ id: result.insertId, nombre });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, categoria, precio, stock, caducidad, imagen } = req.body;
    const [result] = await pool.query(
      "UPDATE producto SET nombre=?, descripcion=?, categoria=?, precio=?, stock=?, caducidad=?, imagen=? WHERE id_producto=?",
      [nombre, descripcion, categoria, precio, stock, caducidad, imagen, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json({ message: "Producto actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM producto WHERE id_producto = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Producto no encontrado" });
    res.json({ message: "Producto eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
