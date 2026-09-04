import ShopHero from "../ShopHero/ShopHero";
import { useOutletContext } from "react-router";
import ShopProducts from "../ShopProducts/ShopProducts";

function Shop() {
  const [cart, setCart] = useOutletContext();

  return (
    <section>
      <ShopHero />
      <ShopProducts cart={cart} setCart={setCart} />
    </section>
  );
}

export default Shop;
