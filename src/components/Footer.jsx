import React from "react";
import mapIcon from "../assets/map.svg";
import { FaTiktok } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = ({ openMap }) => {
  return (
    <footer className="footer-bar">
      <div className="footer-left">
        <div className="logo-small">
          <span className="logo-gradient">Mayos</span>
          <span className="logo-kids">Kids</span>
        </div>
      </div>

      <div className="footer-center">
        <button className="map-btn" onClick={openMap}>
         <a
  href="https://maps.app.goo.gl/bhJjfJ41HPe24VvA7"
  target="_blank"
  rel="noreferrer"
  className="map-btn"
>
  <img src={mapIcon} alt="map" className="map-icon" />
  View Location
</a>

        </button>
        <span>📞 +251 994 190 782</span>
        <span>📞 +251 707 677 205</span>
        <span>📧 mayoskids@gmail.com</span>
      </div>

      <div className="footer-right">
        <a href="/products">Products</a>
        <a href="/orders">Orders</a>
        <a href="/about">About</a> {/* Added */}
        <a href="/contact">Contact</a> {/* Added */}
        <a
          href="https://www.tiktok.com/@mayoskids"
          target="_blank"
          rel="noreferrer"
          className="tiktok-link"
        >
          <FaTiktok /> TikTok
        </a>
        <span className="copyright">© 2025 All rights reserved</span>
      </div>
    </footer>
  );
};

export default Footer;
