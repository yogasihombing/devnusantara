import clsx from "clsx";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import logo from "../../assets/logo-mark.png";
import LanguageToggle from "./LanguageToggle";
import styles from "./Header.module.css";

type NavItem = {
  label: string;
  path: string;
};

const whatsappLink =
  "https://wa.me/6281290001122?text=Hai%20Dev%20Nusantara%2C%20saya%20ingin%20diskusi%20mengenai%20transformasi%20digital.";

const Header = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = t("nav.items", { returnObjects: true }) as NavItem[];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.wrapper}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand} onClick={closeMenu}>
          <img src={logo} alt="Dev Nusantara" className={styles.logo} />
        </NavLink>

        <nav
          id="navigation"
          className={clsx(styles.nav, menuOpen && styles.navOpen)}
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    clsx(styles.navLink, isActive && styles.navLinkActive)
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className={styles.mobileActions}>
            <a
              href={whatsappLink}
              className={styles.mobileCta}
              target="_blank"
              rel="noreferrer"
            >
              {t("nav.cta")}
              <FiArrowUpRight />
            </a>
            <LanguageToggle />
          </div>
        </nav>

        <div className={styles.actions}>
          <LanguageToggle className={styles.desktopLanguage} />
          <a
            href={whatsappLink}
            className={styles.cta}
            target="_blank"
            rel="noreferrer"
          >
            {t("nav.cta")}
            <FiArrowUpRight />
          </a>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
