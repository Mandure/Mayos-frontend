import React, { useEffect, useState , useContext} from "react";
import { FaTiktok, FaTelegramPlane, FaMapMarkerAlt, FaInstagram } from "react-icons/fa";
import QRCodeWithCircularLogo from "../components/QRCodeWithCircularLogo";
import "../styles/About.css";
import { AuthContext } from "../context/AuthContext";

export default function About({ theme }) {
  const [animate, setAnimate] = useState(false);
   const { user } = useContext(AuthContext);
  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className={`about-page ${theme === "dark" ? "dark" : ""}`}>
      <div className={`anim-wrapper heading ${animate ? "active" : ""}`}>
        <h2>About Mayos Kids</h2>
      </div>

      <div className={`anim-wrapper text ${animate ? "active" : ""}`}>
        <p>
          Mayos Kids Store is dedicated to providing the cutest and most
          comfortable clothing for children. Our mission is to make every child
          feel special and happy.
        </p>
      </div>

      <div className="social-links">
        <div className={`anim-wrapper ${animate ? "active" : ""}`}>
  <button
    onClick={() =>
      window.open(
        "https://maps.app.goo.gl/bhJjfJ41HPe24VvA7",
        "_blank"
      )
    }
  >
    <FaMapMarkerAlt /> View Map
  </button>
</div>


        <div className={`anim-wrapper ${animate ? "active" : ""}`}>
          <a
            href="https://www.tiktok.com/@mayoskids"
            target="_blank"
            rel="noreferrer"
          >
            <FaTiktok /> TikTok
          </a>
        </div>

        <div className={`anim-wrapper ${animate ? "active" : ""}`}>
          <a
            href="https://t.me/mayoskids_et"
            target="_blank"
            rel="noreferrer"
          >
            <FaTelegramPlane /> Telegram
          </a>
        </div>

        <div className={`anim-wrapper ${animate ? "active" : ""}`}>
          <a
            href="https://www.instagram.com/weirdoo_ff/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram /> Contact Developer
          </a>
        </div>
   {/* ✅ Pass user from context */}
        <QRCodeWithCircularLogo
          size={200}
          user={user}
          defaultAvatar="/mayoskids.png"
        />
      </div>
    </div>
  );
}
