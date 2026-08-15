import ShopHero from "../ShopHero/ShopHero";
import { Outlet } from "react-router";

function Shop() {
  return (
    <section>
      <ShopHero />
      <Outlet />
    </section>
  );
}

export default Shop;
