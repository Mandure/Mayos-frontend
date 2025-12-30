import React, { useEffect, useRef } from "react";
import QRCode from "qrcode.react";

export default function QRCodeWithCircularLogo({ size = 220 }) {
  const qrRef = useRef();
  const websiteURL = "https://mayoskids.vercel.app";
  const logoURL = "/mayoskids.png"; // logo in public folder

  useEffect(() => {
    const canvas = qrRef.current.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = logoURL;

    img.onload = () => {
      const logoSize = size * 0.2; // logo is 20% of QR
      const x = (canvas.width - logoSize) / 2;
      const y = (canvas.height - logoSize) / 2;

      // Draw circular background behind logo
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + logoSize / 2, y + logoSize / 2, logoSize / 2 + 4, 0, 2 * Math.PI);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.closePath();
      ctx.restore();

      // Draw logo
      ctx.drawImage(img, x, y, logoSize, logoSize);

      // Optional: Add subtle border around logo
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + logoSize / 2, y + logoSize / 2, logoSize / 2 + 4, 0, 2 * Math.PI);
      ctx.strokeStyle = "#6a0dad";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.closePath();
      ctx.restore();
    };
  }, [size]);

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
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
      <div
        ref={qrRef}
        style={{
          display: "inline-block",
          padding: "16px",
          background: "#fff",
          borderRadius: "16px",
        }}
      >
        <QRCode
          value={websiteURL}
          size={size}
          bgColor="#ffffff"
          fgColor="#6a0dad"
          level="H"
          includeMargin={true}
          style={{ borderRadius: "16px" }} // optional rounded edges
        />
      </div>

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
