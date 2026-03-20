import React, { useState } from "react";

const App = () => {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    fetch("https://node-app-oskw.onrender.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.productsData))
      .catch(err => console.log(err));
  };

  return (
    <div>
      <h3>Products</h3>
      <button onClick={getProducts}>Click me</button>

      {products.map((item) => (
        <div key={item.id}>
          <p>{item.title} - {item.brand}</p>
        </div>
      ))}
    </div>
  );
};

export default App;