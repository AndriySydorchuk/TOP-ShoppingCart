import { Outlet } from "react-router";
import Header from "../../common/Header/Header";
import styles from "./App.module.css";
import Footer from "../../common/Footer/Footer";
import { useState } from "react";
import { Cart, CartContextType } from "../../../types";

function App() {
  const [cart, setCart] = useState<Cart>({ products: [] });

  return (
    <div className={styles.container}>
      <Header cart={cart} />
      <Outlet context={[cart, setCart] satisfies CartContextType} />
      <Footer />
    </div>
  );
}

export default App;
