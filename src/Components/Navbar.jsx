import React, { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const collapseRef = useRef(null);
  const iconRef = useRef(null);
  const toastRef = useRef(null);
  const toastMsgRef = useRef(null);
  const resumeAnchorRef = useRef(null);
  const navbarRef = useRef(null);

  // state to keep icon (true = dark mode active (sun shown), false = light mode (moon shown))
  const [isDark, setIsDark] = useState(false);

  // Initialize theme from localStorage (runs once)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      const dark = saved === "dark";
      setIsDark(dark);
      if (dark) document.body.classList.add("dark-theme");
      else document.body.classList.remove("dark-theme");
    } catch (e) {
      // ignore storage errors
    }
  }, []);

  // Add / remove scrolled class on navbar for shadow effect
  useEffect(() => {
    const nav = navbarRef.current;
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 50) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Helper: show bootstrap toast (uses ref)
  const showToast = (msg) => {
    try {
      if (!toastRef.current || !toastMsgRef.current) return;
      toastMsgRef.current.innerText = msg;
      // eslint-disable-next-line no-undef
      const t = new window.bootstrap.Toast(toastRef.current);
      t.show();
    } catch (e) {
      // fallback: alert
      // alert(msg);
    }
  };

  // Toggle theme with animated icon
  const toggleTheme = () => {
    const icon = iconRef.current;
    if (!icon) return;

    // start animation class that shrinks & rotates
    icon.classList.add("switching");

    // wait animation duration (match your CSS transition - here 250ms)
    setTimeout(() => {
      const nowDark = !document.body.classList.contains("dark-theme");
      if (nowDark) {
        document.body.classList.add("dark-theme");
        setIsDark(true);
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.remove("dark-theme");
        setIsDark(false);
        localStorage.setItem("theme", "light");
      }

      // show toast
      showToast("Theme saved");

      // remove animation class (so it can run next time)
      icon.classList.remove("switching");
    }, 250);
  };

  // Auto-close collapse (mobile) when a nav link / resume is clicked
  const closeMenu = () => {
    try {
      const menu = collapseRef.current;
      if (!menu) return;
      // eslint-disable-next-line no-undef
      const bs = new window.bootstrap.Collapse(menu, { toggle: false });
      bs.hide();
    } catch (e) {
      // ignore
    }
  };

  // Handle resume download click (from modal's anchor)
  useEffect(() => {
    const a = resumeAnchorRef.current;
    if (!a) return;
    const handler = () => showToast("Resume downloaded");
    a.addEventListener("click", handler);
    return () => a.removeEventListener("click", handler);
  }, []);

  return (
    <>
      <nav
        ref={navbarRef}
        id="mainNavbar"
        className="navbar navbar-expand-lg navbar-dark fixed-top gradient-glass-navbar"
      >
        <div className="container">
          {/* Logo */}
          <a
            className="navbar-brand fw-bold logo-text"
            href="#hero"
            onClick={closeMenu}
          >
            Ashutosh
          </a>

          {/* Toggler */}
          <button
            className="navbar-toggler premium-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbarCollapse"
            aria-controls="mainNavbarCollapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapse */}
          <div
            ref={collapseRef}
            className="collapse navbar-collapse premium-collapse"
            id="mainNavbarCollapse"
          >
            <ul className="navbar-nav ms-auto gap-2">
              <li className="nav-item">
                <a className="nav-link premium-link" href="#hero" onClick={closeMenu}>
                  Home
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link premium-link" href="#skills" onClick={closeMenu}>
                  Skills
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link premium-link" href="#projects" onClick={closeMenu}>
                  Projects
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link premium-link" href="#contact" onClick={closeMenu}>
                  Contact
                </a>
              </li>

              {/* Resume button opens modal */}
              <li className="nav-item">
                <button
                  className="btn resume-btn ms-lg-3 mt-2 mt-lg-0"
                  data-bs-toggle="modal"
                  data-bs-target="#resumeModal"
                  onClick={closeMenu}
                >
                  Download Resume
                </button>
              </li>

              {/* Theme toggle */}
              <li className="nav-item d-flex align-items-center">
                <button
                  className="theme-toggle-btn"
                  id="themeToggleBtn"
                  onClick={toggleTheme}
                >
                  {/* icon is rendered based on state; still has theme-icon class for animation */}
                  <i
                    ref={iconRef}
                    className={`fa-solid theme-icon ${isDark ? "fa-sun" : "fa-moon"}`}
                    aria-hidden="true"
                  ></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Resume modal */}
      <div
        className="modal fade"
        id="resumeModal"
        tabIndex="-1"
        aria-labelledby="resumeModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="resumeModalLabel">
                Download Resume
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body text-center">
              <p className="mb-3">Your resume is ready to download.</p>

              <a
                ref={resumeAnchorRef}
                href="/Ashutosh Dev Resume.pdf"
                download="Ashutosh_Kumar_Resume"
                id="resumeDownloadBtn"
                className="btn btn-primary"
              >
                Download Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Global Toast container - place once in the app; if you already added in App.jsx, remove this block. */}
      <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 2000 }}>
        <div
          id="globalToast"
          ref={toastRef}
          className="toast align-items-center border-0"
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body" ref={toastMsgRef}>
              Toast message
            </div>
            <button
              type="button"
              className="btn-close me-2 m-auto"
              data-bs-dismiss="toast"
            ></button>
          </div>
        </div>
      </div>
    </>
  );
}
