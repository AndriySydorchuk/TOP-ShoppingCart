import ShopHero from "../ShopHero/ShopHero";
import ShopProducts from "../ShopProducts/ShopProducts";
import { useCartContext } from "../../../hooks/useCartContext";

function Shop() {
  const [cart, setCart] = useCartContext();

  return (
    <section>
      <ShopHero />
      <ShopProducts cart={cart} setCart={setCart} />
    </section>
  );
}

export default Shop;
