import React from "react";

import ProductCard from "../components/ProductCard";
import CartSummary from "../components/CartSummary";

const products = [
  {
    id: 1,
    name: "React Course",
    description: "Learn React and build modern web applications.",
    price: 50,
  },
  {
    id: 2,
    name: "JavaScript Course",
    description: "Improve your JavaScript programming skills.",
    price: 40,
  },
  {
    id: 3,
    name: "Web Design Course",
    description: "Learn the basics of HTML, CSS and responsive design.",
    price: 35,
  },
];

function Products() {
  return (
    <section className="page-container">
      <div className="content-card">
        <div className="mb-4">
          <h1>Products</h1>

          <p className="text-muted">
            Choose a course and add it to your shopping cart.
          </p>
        </div>

        <div className="row">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <CartSummary />
      </div>
    </section>
  );
}

export default Products;