import ShopHero from "../ShopHero/ShopHero";
import { Outlet, useOutletContext } from "react-router";

function Shop() {
  const context = useOutletContext();

  return (
    <section>
      <ShopHero />
      <Outlet context={context} />
    </section>
  );
}

export default Shop;
