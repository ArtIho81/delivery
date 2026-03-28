import React from "react";
import { NavLink } from "react-router-dom";

import styles from "./Header.module.css";

export const Header = () => {
  return (
    <header>
      <nav className={styles.header_nav}>
        <NavLink to="/">
          Shop
        </NavLink>
        <NavLink to="/cart">Shopping Cart</NavLink>
      </nav>
    </header>
  );
};
