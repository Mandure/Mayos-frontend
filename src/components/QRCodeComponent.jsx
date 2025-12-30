import React, { useEffect, useRef } from "react";
import QRCode from "qrcode.react";

export default function QRCodeWithLogo({ size = 220 }) {
  const qrRef = useRef();
  const websiteURL = "https://mayoskids.vercel.app";
  const logoURL = "/mayoskids.png"; // your logo in public folder

  useEffect(() => {
    const canvas = qrRef.current.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = logoURL;
    img.onload = () => {
      // Logo takes 20% of QR code size
      const logoSize = size * 0.2;
      const x = (canvas.width - logoSize) / 2;
      const y = (canvas.height - logoSize) / 2;
      ctx.drawImage(img, x, y, logoSize, logoSize);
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
      <h2>Scan QR code to visit Mayos Kids</h2>
      <div
        ref={qrRef}
        style={{
          display: "inline-block",
          padding: "20px",
          background: "#fff",
          borderRadius: "12px",
        }}
      >
        <QRCode
          value={websiteURL}
          size={size}
          bgColor="#ffffff"
          fgColor="#6a0dad"
          level="H"
          includeMargin={true}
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
