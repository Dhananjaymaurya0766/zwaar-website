import React from "react";
import ZwaarImage4 from "../assets/ZwaarImage4.jpeg";
import Card from "./Card";
import Card1 from "./Card1";
import Footer from "./Footer";
import useScreenSize from "../hook/useScreenSize";

const Text = () => {
  const isMobile = useScreenSize();

  const heroText = [
    "A Zwaar is a detergent manufacturing Company",
    "Its aim is to provide economical and good quality detergent",
    "When stains go heavy,",
    "Zwaar goes harder.",
    "घर की सफाई का स्ट्रॉन्ग पार्टनर - Zwaar"
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <div style={styles.box(isMobile)}>
        <div style={styles.text}>
          {heroText.map((line, index) => (
            <h1 key={index}>{line}</h1>
          ))}
        </div>

        <div style={styles.imageBox(isMobile)}>
          <img src={ZwaarImage4} alt="Zwaar Logo" style={styles.image} />
        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <div>
        <h1 style={{ textAlign: "center" }}>
          Our products have 2 different packaging
        </h1>

        <div style={styles.page2}>
          <Card />
          <Card1 />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

const styles = {
  box: (isMobile) => ({
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    gap: "16px",
    padding: isMobile ? "16px" : "80px 100px",
    alignItems: "center",
    width: "100%",
    boxSizing: "border-box",
  }),

  imageBox: (isMobile) => ({
    width: "100%",
    maxWidth: isMobile ? "100%" : "700px",
    minHeight: isMobile ? "220px" : "360px",
    margin: "30px auto",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
  }),

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  text: {
    margin: "10px",
    color: "#225cd0ff",
  },

  page2: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    margin: "5vw",
    justifyContent: "center",
  },
};

export default Text;
