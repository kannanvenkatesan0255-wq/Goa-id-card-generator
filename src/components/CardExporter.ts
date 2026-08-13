/**
 * Utility to export SVG Card to High-Res PNG File or Data URL
 */
export async function convertSvgToPngDataUrl(
  svgElement: SVGSVGElement,
  targetWidth = 1800,
  targetHeight = 1200
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      // Clone the SVG so we don't modify the DOM node
      const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;

      // Ensure explicit width/height on root SVG for canvas rendering
      clonedSvg.setAttribute("width", targetWidth.toString());
      clonedSvg.setAttribute("height", targetHeight.toString());

      const svgData = new XMLSerializer().serializeToString(clonedSvg);
      const svgBlob = new Blob([svgData], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.crossOrigin = "anonymous";

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error("Failed to get 2d context"));
          return;
        }

        // Fill with dark green background as fallback behind transparent corners
        ctx.fillStyle = "#0B4022";
        ctx.fillRect(0, 0, targetWidth, targetHeight);

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        URL.revokeObjectURL(url);

        const pngUrl = canvas.toDataURL("image/png", 1.0);
        resolve(pngUrl);
      };

      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };

      img.src = url;
    } catch (err) {
      reject(err);
    }
  });
}

export async function downloadCardAsPng(
  svgElement: SVGSVGElement,
  filename = "HackerHouseGoa2026_Builder_ID.png"
): Promise<void> {
  const pngDataUrl = await convertSvgToPngDataUrl(svgElement, 1800, 1200);
  const link = document.createElement("a");
  link.href = pngDataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
