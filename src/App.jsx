

// src/App.jsx
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./Pages/Homepage";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function App() {
  useEffect(() => {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const iconEl = document.querySelector(".theme-icon");

  if (!toggleBtn || !iconEl) return;

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    iconEl.classList.remove("fa-moon");
    iconEl.classList.add("fa-sun");
  }

  toggleBtn.addEventListener("click", () => {

    // start animation
    iconEl.classList.add("switching");

    setTimeout(() => {
      const darkMode = document.body.classList.toggle("dark-theme");

      if (darkMode) {
        iconEl.classList.remove("fa-moon");
        iconEl.classList.add("fa-sun");
        localStorage.setItem("theme", "dark");
      } else {
        iconEl.classList.remove("fa-sun");
        iconEl.classList.add("fa-moon");
        localStorage.setItem("theme", "light");
      }

      iconEl.classList.remove("switching");
    }, 250);

  });

}, []);

  useEffect(() => {
  const nav = document.getElementById("mainNavbar");

  const onScroll = () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };

  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);


  useEffect(() => {
  const nav = document.getElementById("mainNavbar");

  const onScroll = () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };

  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);


  return (
    <Router>
      <Navbar />

      <div
        data-bs-spy="scroll"
        data-bs-target="#mainNavbar"   // <-- FIXED
        data-bs-offset="100"
        tabIndex="0"
      >
        <Routes>
          <Route path="/" element={<Homepage />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

