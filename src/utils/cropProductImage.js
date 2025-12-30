// src/utils/cropProductImage.js
export default function cropProductImage(imageSrc, croppedAreaPixels) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = imageSrc;
    image.crossOrigin = "anonymous";

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 800;

      // ALWAYS output 800x800
      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        size,
        size
      );

      canvas.toBlob(
        (blob) => resolve(blob),
        "image/jpeg",
        0.9
      );
    };

    image.onerror = () => reject(new Error("Image load failed"));
  });
}
