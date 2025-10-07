import Link from "next/link";
import styles from "./styles.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          E-Commerce Store
        </Link>

        <div className={styles.navLinks}>
          <Link href="/" className={styles.activeLink}>
            Home
          </Link>
          <Link href="/products" className={styles.navLink}>
            Products
          </Link>
          <Link href="/cart" className={styles.navLink}>
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
