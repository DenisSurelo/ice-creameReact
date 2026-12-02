import { useState } from "react";
import logo from "../assets/logo.png";
import milk from "../assets/milk.png";
import ellipse from "../assets/ellipse.png";
import cone from "../assets/cone.png";
import badgeCafes from "../assets/badge-cafes.png";
import badgeTrucks from "../assets/badge-trucks.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#stats" },
  { label: "How it’s made?", href: "#how" },
  { label: "Our products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" id="home">
      <div className="container">
        <div className="header__bar">
          <a href="#home" className="header__logo">
            <img src={logo} alt="Icecream" />
          </a>

          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav ${open ? "nav--open" : ""}`}>
            <ul className="nav__list">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#products" className="btn btn--light">
              Buy now &gt;
            </a>
          </nav>
        </div>

        <div className="hero">
          <div className="hero__text">
            <h1 className="hero__title">
              ice cream made with <span>passion</span>
            </h1>
            <div className="hero__buttons">
              <a href="#how" className="btn btn--light">
                How it’s made?
              </a>
              <a href="#products" className="btn btn--dark">
                Products
              </a>
            </div>
            <div className="hero__milk">
              <img src={milk} alt="" />
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et
              </p>
            </div>
          </div>

          <div className="hero__visual">
            <img src={ellipse} alt="" className="hero__ellipse" />
            <img src={cone} alt="Ice cream cone" className="hero__cone" />
            <img src={badgeCafes} alt="16 cafes" className="hero__badge hero__badge--1" />
            <img src={badgeTrucks} alt="23 food trucks" className="hero__badge hero__badge--2" />
          </div>
        </div>
      </div>
    </header>
  );
}
