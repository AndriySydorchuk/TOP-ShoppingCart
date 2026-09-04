import { Outlet } from "react-router";
import Header from "../../common/Header/Header";
import styles from "./App.module.css";
import Footer from "../../common/Footer/Footer";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState({
    id: 0,
    userId: 0,
    products: [],
  });

  return (
    <div className={styles.container}>
      <Header cart={cart} />
      <Outlet context={[cart, setCart]} />
      <Footer />
    </div>
  );
}

export default App;
