import { useState } from "react";
import { products } from "../data/products";

import ProductCard from "./ProductCard";
import SearchFilter from "./SearchFilter";

import "./ProductList.css";

export default function ProductList({ cartItems, setCartItems }) {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category)),
  ];

  const filteredProducts = products.filter((item) => {
    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchSearch && matchCategory;
  });

  const handleAddToCart = (product) => {
  setCartItems((prev) => [...prev, product]);
};

    

  return (
    <div className="product-page">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <div className="product-grid">
        {filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
