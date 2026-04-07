const express = require("express");
const app = express();

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => console.log("Backend running"));
