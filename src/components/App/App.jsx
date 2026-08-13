import { Outlet } from "react-router";
import Header from "../Header/Header";
import styles from "./App.module.css";
import Footer from "../Footer/Footer";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
