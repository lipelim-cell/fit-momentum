function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Combina o SVG guia (fundo) com o traçado da criança (canvas) em uma única
 * imagem PNG, na mesma resolução do canvas de desenho.
 */
export async function buildFinalImage(
  canvas: HTMLCanvasElement,
  guideSvg: SVGSVGElement
): Promise<string> {
  const width = canvas.width;
  const height = canvas.height;

  const svgString = new XMLSerializer().serializeToString(guideSvg);
  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  const guideImage = await loadImage(svgDataUrl);

  const output = document.createElement("canvas");
  output.width = width;
  output.height = height;
  const ctx = output.getContext("2d");
  if (!ctx) return canvas.toDataURL("image/png");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(guideImage, 0, 0, width, height);
  ctx.drawImage(canvas, 0, 0, width, height);

  return output.toDataURL("image/png");
}
