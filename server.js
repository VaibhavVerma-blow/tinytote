const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let cart = [];

// PRODUCTS API
app.get("/api/products", (req, res) => {
    try {
        const data = fs.readFileSync("products.json", "utf-8");
        res.json(JSON.parse(data));
    } catch (err) {
        res.status(500).send("Error loading products");
    }
});

// CART API
app.get("/api/cart", (req, res) => res.json(cart));

app.post("/api/cart", (req, res) => {
    cart.push(req.body);
    res.json({ message: "Added to cart" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});