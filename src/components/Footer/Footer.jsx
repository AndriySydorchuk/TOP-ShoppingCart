import styles from "./Footer.module.css";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <h2>Shopping Cart</h2>
        <p>© 2026 Shopping Cart. All rights reserved.</p>
      </div>
      <div>
        <h3>Contact Us</h3>
        <a href="mailto:hello@shippingcart.com" className={styles.footerLink}>
          <Mail />
          hello@shippingcart.com
        </a>
        <a href="tel:+15550001234" className={styles.footerLink}>
          <Phone />
          +1 (555) 000-1234
        </a>
        <a
          href="https://maps.app.goo.gl/RTVJwAx86BtvujHB8"
          className={styles.footerLink}
        >
          <MapPin />
          123 Design St, Barcelona
        </a>
      </div>
    </footer>
  );
}

export default Footer;
