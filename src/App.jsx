import { BrowserRouter } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <BrowserRouter>
      <Navbar wishlist={[]} cartItems={cartItems} />

      <ProductList
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
