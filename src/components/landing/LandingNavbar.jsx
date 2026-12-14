
import React from "react";

function LandingNavbar() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about-us" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faqs" },
  ];

  return (
    <nav className="landing-navbar">
      <div className="landing-navbar-inner">
        <a href="#home" className="landing-navbar-logo">
          Ecobin.
        </a>

        <div className="landing-navbar-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default LandingNavbar;
