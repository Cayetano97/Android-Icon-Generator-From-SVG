export interface IconSize {
  name: string;
  folder: string;
  size: number;
  description: string;
}

export const ANDROID_ICON_SIZES: IconSize[] = [
  {
    name: "mdpi",
    folder: "mipmap-mdpi",
    size: 48,
    description: "Medium ~160dpi",
  },
  {
    name: "hdpi",
    folder: "mipmap-hdpi",
    size: 72,
    description: "High ~240dpi",
  },
  {
    name: "xhdpi",
    folder: "mipmap-xhdpi",
    size: 96,
    description: "Extra High ~320dpi",
  },
  {
    name: "xxhdpi",
    folder: "mipmap-xxhdpi",
    size: 144,
    description: "Extra Extra High ~480dpi",
  },
  {
    name: "xxxhdpi",
    folder: "mipmap-xxxhdpi",
    size: 192,
    description: "Extra Extra Extra High ~640dpi",
  },
  {
    name: "Play Store",
    folder: "playstore",
    size: 512,
    description: "Google Play Store icon",
  },
];

export const ADAPTIVE_ICON_SIZES: IconSize[] = [
  {
    name: "mdpi",
    folder: "mipmap-mdpi",
    size: 108,
    description: "Adaptive foreground",
  },
  {
    name: "hdpi",
    folder: "mipmap-hdpi",
    size: 162,
    description: "Adaptive foreground",
  },
  {
    name: "xhdpi",
    folder: "mipmap-xhdpi",
    size: 216,
    description: "Adaptive foreground",
  },
  {
    name: "xxhdpi",
    folder: "mipmap-xxhdpi",
    size: 324,
    description: "Adaptive foreground",
  },
  {
    name: "xxxhdpi",
    folder: "mipmap-xxxhdpi",
    size: 432,
    description: "Adaptive foreground",
  },
];

export function svgToPng(svgDataUrl: string, size: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas not supported"));

      // Calculate the aspect ratio and dimensions to fit within the square canvas
      const aspectRatio = img.width / img.height;
      let drawWidth = size;
      let drawHeight = size;
      let offsetX = 0;
      let offsetY = 0;

      if (aspectRatio > 1) {
        // Wider than tall
        drawHeight = size / aspectRatio;
        offsetY = (size - drawHeight) / 2;
      } else if (aspectRatio < 1) {
        // Taller than wide
        drawWidth = size * aspectRatio;
        offsetX = (size - drawWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = reject;
    img.src = svgDataUrl;
  });
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const arr = dataUrl.split(",");
  const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
  const bstr = atob(arr[1]);
  const u8arr = new Uint8Array(bstr.length);
  for (let i = 0; i < bstr.length; i++) u8arr[i] = bstr.charCodeAt(i);
  return new Blob([u8arr], { type: mime });
}
