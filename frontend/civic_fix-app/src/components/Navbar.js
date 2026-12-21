"use client";
import Link from "next/link";
import { useState } from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <nav className="premiumNavbar">
      <Link href="/" className="premiumLogo" onClick={closeMenu}>
        <span className="premiumLogoIcon">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path
              d="M24 3L42 10V22C42 33 34.5 41 24 46C13.5 41 6 33 6 22V10L24 3Z"
              fill="#168b68"
            />
            <path
              d="M24 11C18.5 11 14 15.5 14 21C14 28 24 38 24 38C24 38 34 28 34 21C34 15.5 29.5 11 24 11Z"
              fill="white"
            />
            <path
              d="M19 21L22.5 24.5L29.5 17.5"
              fill="none"
              stroke="#168b68"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span className="premiumLogoText">
          Civic<span>Fix</span>
          <small>Better Communities, Together</small>
        </span>
      </Link>

      <div className={`premiumNavLinks ${menuOpen ? "navOpen" : ""}`}>
        <Link href="/" onClick={closeMenu} className="premiumNavLink">
          Home
        </Link>

        <Link href="/#about" onClick={closeMenu} className="premiumNavLink">
          About
        </Link>

        <Link href="/#services" onClick={closeMenu} className="premiumNavLink">
          Services
        </Link>

        <Link href="/#contact" onClick={closeMenu} className="premiumNavLink">
          Contact
        </Link>

        <div className="premiumMobileButtons">
          <Link href="/login" onClick={closeMenu} className="premiumLogin">
            Login
          </Link>

          <Link href="/register" onClick={closeMenu} className="premiumSignup">
            Get Started <span>→</span>
          </Link>
        </div>
      </div>

      <div className="premiumNavActions">
        <Link href="/login" className="premiumLogin">
          Login
        </Link>

        <Link href="/register" className="premiumSignup">
          Get Started <span>→</span>
        </Link>
      </div>

      <button
        type="button"
        className={`premiumMenuToggle ${menuOpen ? "menuActive" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
