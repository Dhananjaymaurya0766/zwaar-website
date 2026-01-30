import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <img
        src="/logo.jpg"
        alt="Zwaar Logo"
        style={styles.logo}
      />
      <ul style={styles.menu}>
        <li>Company</li>
        <li>Products</li>
        <li>About Us</li>
      </ul>
    </nav>
  );
};
const styles = {
  navbar: {
    display: "flex",
    alignItems: "center",
    height: "80px",
    backgroundColor: "#2e0791ff",
    color: "white",
    width:"100%",
  },
  logo: {
    width: "100px",
    hight: "auto",
    marginRight: "10px",
    // border: "2px solid red",
  },
  menu: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    paddingLeft: "10px",
    marginLeft: "auto",
    marginRight: "20px",
  },
};

export default Navbar;
