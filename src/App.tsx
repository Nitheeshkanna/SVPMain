import React from "react";
import { Routes, Route } from "react-router-dom";
import Menubar from "./component/pages/Menubar";
import Home from "./component/pages/Home";
import About from "./component/pages/About";
import Product from "./component/pages/Product";
import Infrac from "./component/pages/Infrac";
import Contact from "./component/pages/Contact";
import Footer from "./component/pages/Footer";

function App() {
  return (
    <>
      <Menubar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/infrac" element={<Infrac />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
