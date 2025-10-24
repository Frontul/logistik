import React, { useEffect, useRef } from "react";
import "./Header.scss";
import foxLogo from "../../assets/services/fox1.png";

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    // Підключаємо three.js і vanta через CDN
    const threeScript = document.createElement("script");
    threeScript.src =
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js";
    threeScript.async = true;
    document.body.appendChild(threeScript);

    const vantaScript = document.createElement("script");
    vantaScript.src = "https://cdn.jsdelivr.net/npm/vanta/dist/vanta.waves.min.js";
    vantaScript.async = true;
    document.body.appendChild(vantaScript);

    vantaScript.onload = () => {
      if (window.VANTA && headerRef.current) {
        window.VANTA.WAVES({
          el: headerRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 400.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          backgroundAlpha: 0.0,
          color: 0x0a0228, 
          shininess: 120.0,
          waveHeight: 30.0,
          waveSpeed: 1.0,
          zoom: 0.9,
        });
      }
    };

    return () => {
      if (window.VANTA && window.VANTA.current) {
        window.VANTA.current.destroy();
      }
    };
  }, []);

  return (
    <header className="header" id="vanta-header" ref={headerRef}>
      <div className="header__container">
        <img src={foxLogo} alt="Fox Logo" className="header__logo" />
        <nav className="header__nav">
          <ul className="header__list">
            <li><a href="#about" className="header__link">About Us</a></li>
            <li><a href="#projects" className="header__link">Projects</a></li>
            <li><a href="#news" className="header__link">News</a></li>
            <li><a href="#contact" className="header__link">Contact</a></li>
          </ul>
        </nav>
      </div>

      <div className="header__title-box">
        <h1 className="header__title">Montichello Logistics</h1>
        <p className="header__subtitle">Reliable delivery across Europe</p>
      </div>
    </header>
  );
};

export default Header;
