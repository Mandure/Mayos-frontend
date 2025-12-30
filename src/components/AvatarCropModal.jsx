// src/components/AvatarCropModal.jsx
import React, { useState } from "react";
import Cropper from "react-easy-crop";
import "../styles/AvatarCropModal.css";

export default function AvatarCropModal({ image, onClose, onSave }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  const createImage = (url) =>
    new Promise((resolve) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(img);
    });

  const getCroppedImg = async () => {
    const imageEl = await createImage(image);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    ctx.drawImage(
      imageEl,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/jpeg");
    });
  };

  const handleSave = async () => {
    const blob = await getCroppedImg();
    onSave(blob);
  };

  return (
    <div className="crop-overlay">
      <div className="crop-modal">
        <h3>Adjust your photo</h3>

        <div className="crop-area">
          <Cropper
  image={image}
  crop={crop}
  zoom={zoom}
  aspect={1}
  cropShape="round"
  showGrid={false}          // ✅ remove grid
  onCropChange={setCrop}
  onZoomChange={setZoom}
  onCropComplete={onCropComplete}
/>

        </div>

        <input
          type="range"
          min={1}
          max={3}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(e.target.value)}
        />

        <div className="crop-actions">
          <button className="btn outline" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary small" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
