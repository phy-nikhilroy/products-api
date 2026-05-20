const express = require("express");
const products = require("./products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /api/products — all products, with optional ?category= and ?inStock= filters
app.get("/api/products", (req, res) => {
  let result = [...products];

  if (req.query.category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === req.query.category.toLowerCase()
    );
  }

  if (req.query.inStock !== undefined) {
    const inStock = req.query.inStock === "true";
    result = result.filter((p) => p.inStock === inStock);
  }

  res.json({ count: result.length, products: result });
});

// GET /api/products/:id — single product by id
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// GET /api/categories — list all unique categories
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json({ count: categories.length, categories });
});

app.get("/", (req, res) => {
  res.json({
    message: "Products API",
    endpoints: {
      "GET /api/products": "All products (query: ?category=, ?inStock=true|false)",
      "GET /api/products/:id": "Single product by ID (1–100)",
      "GET /api/categories": "All product categories",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
