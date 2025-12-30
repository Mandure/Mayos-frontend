import React, { useRef } from "react";
import QRCode from "qrcode.react";

export default function QRCodeComponent() {
  const qrRef = useRef();

  const websiteURL = "https://mayoskids.vercel.app";

  // Download QR code as PNG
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

      <div ref={qrRef} style={{ display: "inline-block", padding: "20px", background: "#fff", borderRadius: "12px" }}>
        <QRCode
          value={websiteURL}
          size={220}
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
            fontWeight: "bold"
          }}
        >
          Download QR Code
        </button>
      </div>
    </div>
  );
}
