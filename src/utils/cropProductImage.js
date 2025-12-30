// src/utils/cropProductImage.js
export default function cropProductImage(imageSrc, croppedAreaPixels) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = imageSrc;
    image.crossOrigin = "anonymous";

    image.onload = () => {
      const size = 800;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      // 🟢 CASE 1: image already 800x800 → just resize/export
      if (
        image.width === size &&
        image.height === size &&
        !croppedAreaPixels
      ) {
        ctx.drawImage(image, 0, 0, size, size);
      } 
      // 🟡 CASE 2: crop & resize
      else {
        const crop = croppedAreaPixels || {
          x: (image.width - image.height) / 2,
          y: 0,
          width: Math.min(image.width, image.height),
          height: Math.min(image.width, image.height),
        };

        ctx.drawImage(
          image,
          crop.x,
          crop.y,
          crop.width,
          crop.height,
          0,
          0,
          size,
          size
        );
      }

      canvas.toBlob(
        (blob) => resolve(blob),
        "image/jpeg",
        0.9
      );
    };

    image.onerror = () => reject(new Error("Image load failed"));
  });
}
