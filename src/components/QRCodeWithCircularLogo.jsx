// src/components/QRCodeWithCircularLogo.jsx
import React, { useEffect, useRef } from "react";
import QRCode from "qrcode";

export default function QRCodeWithCircularLogo({ size = 220, user, defaultAvatar }) {
  const canvasRef = useRef();
  const websiteURL = "https://mayoskids.vercel.app";
  const logoURL = user?.profilePic || defaultAvatar;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Draw QR code on canvas
    QRCode.toCanvas(
      canvas,
      websiteURL,
      {
        width: size,
        margin: 2,
        color: { dark: "#6a0dad", light: "#ffffff" },
      },
      function (error) {
        if (error) {
          console.error(error);
          return;
        }

        // Draw logo after QR is ready
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.src = logoURL;
        img.crossOrigin = "anonymous"; // avoid CORS issues

        img.onload = () => {
          const logoSize = size * 0.2;
          const x = (canvas.width - logoSize) / 2;
          const y = (canvas.height - logoSize) / 2;

          // Circular white background behind logo
          ctx.save();
          ctx.beginPath();
          ctx.arc(x + logoSize / 2, y + logoSize / 2, logoSize / 2 + 4, 0, 2 * Math.PI);
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.closePath();
          ctx.restore();

          // Draw logo
          ctx.drawImage(img, x, y, logoSize, logoSize);

          // Optional border
          ctx.save();
          ctx.beginPath();
          ctx.arc(x + logoSize / 2, y + logoSize / 2, logoSize / 2 + 4, 0, 2 * Math.PI);
          ctx.strokeStyle = "#6a0dad";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.closePath();
          ctx.restore();
        };
      }
    );
  }, [size, websiteURL, logoURL]); // ✅ include logoURL to update when user changes

  const downloadQR = () => {
    const canvas = canvasRef.current;
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "mayoskids_qr.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h3>Scan QR code to visit Mayos Kids</h3>
      <canvas
        ref={canvasRef}
        style={{
          borderRadius: "16px",
          background: "#fff",
          padding: "16px",
        }}
      />
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={downloadQR}
          style={{
            padding: "10px 20px",
            backgroundColor: "#6a0dad",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Download QR Code
        </button>
      </div>
    </div>
  );
}
