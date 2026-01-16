import jsPDF from 'jspdf';
import { ExportFormat } from '../types/certificate';

// Función auxiliar para cargar imagen como Image object
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Función para dibujar texto centrado con wrapping
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;

    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

export async function exportCertificate(format: ExportFormat): Promise<void> {
  const containerCanvas = document.getElementById('certificate-canvas');
  if (!containerCanvas) {
    throw new Error('Certificate canvas not found');
  }

  // Dimensiones fijas del certificado
  const certWidth = 1123;
  const certHeight = 794;
  const scale = 3; // Alta resolución para impresión

  // Crear canvas temporal
  const canvas = document.createElement('canvas');
  canvas.width = certWidth * scale;
  canvas.height = certHeight * scale;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('No se pudo crear el contexto del canvas');
  }

  // Escalar el contexto para trabajar en dimensiones normales
  ctx.scale(scale, scale);

  // Obtener datos del DOM
  const bgElement = containerCanvas.querySelector('[style*="backgroundColor"]') as HTMLElement;
  let backgroundColor = bgElement?.style.backgroundColor || '#4B00B4';
  
  // Normalizar color RGB a HEX si es necesario
  if (backgroundColor.startsWith('rgb')) {
    const match = backgroundColor.match(/\d+/g);
    if (match && match.length >= 3) {
      const r = parseInt(match[0]);
      const g = parseInt(match[1]);
      const b = parseInt(match[2]);
      backgroundColor = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  }
  
  const leftImageEl = containerCanvas.querySelector('.certificate-left-image img') as HTMLImageElement;
  const logoEl = containerCanvas.querySelector('img[alt="Logo"]') as HTMLImageElement;
  const titleEl = containerCanvas.querySelector('h1');
  const nameEl = containerCanvas.querySelector('#participant-name');
  const descriptionEl = containerCanvas.querySelector('p.leading-relaxed.text-center');
  const dateEl = containerCanvas.querySelector('.bg-black\\/10 p');
  const signatureElements = containerCanvas.querySelectorAll('[style*="border-t-2"]');

  const hasLeftImage = !!leftImageEl;
  const contentOffsetX = hasLeftImage ? certWidth * 0.4 : 0;
  const contentWidth = hasLeftImage ? certWidth * 0.6 : certWidth;
  const contentCenterX = contentOffsetX + (contentWidth / 2);

  // 1. Dibujar fondo
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, certWidth, certHeight);

  // 2. Dibujar imagen lateral (con control de aspect ratio)
  if (leftImageEl && leftImageEl.src) {
    try {
      const leftImg = await loadImage(leftImageEl.src);
      const leftWidth = certWidth * 0.4;
      const leftHeight = certHeight;
      
      // Calcular cómo hacer crop/cover
      const imgAspect = leftImg.width / leftImg.height;
      const targetAspect = leftWidth / leftHeight;
      
      let sx = 0, sy = 0, sWidth = leftImg.width, sHeight = leftImg.height;
      
      if (imgAspect > targetAspect) {
        // Imagen más ancha, recortar horizontalmente
        sWidth = leftImg.height * targetAspect;
        sx = (leftImg.width - sWidth) / 2;
      } else {
        // Imagen más alta, recortar verticalmente
        sHeight = leftImg.width / targetAspect;
        sy = (leftImg.height - sHeight) / 2;
      }
      
      ctx.drawImage(leftImg, sx, sy, sWidth, sHeight, 0, 0, leftWidth, leftHeight);
    } catch (error) {
      console.error('Error cargando imagen lateral:', error);
    }
  }

  // 3. Dibujar logo
  if (logoEl && logoEl.src) {
    try {
      const logo = await loadImage(logoEl.src);
      const logoSize = 60;
      const logoPosX = contentOffsetX + contentWidth - logoSize - 30;
      const logoPosY = 20;
      ctx.drawImage(logo, logoPosX, logoPosY, logoSize, logoSize);
    } catch (error) {
      console.error('Error cargando logo:', error);
    }
  }

  // 4. Dibujar título
  if (titleEl && titleEl.textContent) {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${hasLeftImage ? 32 : 50}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const titleY = hasLeftImage ? 120 : 130;
    const titleText = titleEl.textContent.toUpperCase();
    
    // Intentar dibujar en una sola línea si cabe
    const titleWidth = ctx.measureText(titleText).width;
    if (titleWidth <= contentWidth * 0.9) {
      ctx.fillText(titleText, contentCenterX, titleY);
    } else {
      // Si no cabe, usar wrap pero con mejor espaciado
      ctx.textBaseline = 'top';
      wrapText(ctx, titleText, contentCenterX, titleY - 25, contentWidth * 0.85, hasLeftImage ? 40 : 55);
    }
  }

  // 5. Dibujar caja del nombre
  const nameBoxY = hasLeftImage ? 240 : 280;
  const nameBoxWidth = 480;
  const nameBoxHeight = 70;
  const nameBoxX = contentCenterX - (nameBoxWidth / 2);
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.beginPath();
  ctx.roundRect(nameBoxX, nameBoxY, nameBoxWidth, nameBoxHeight, 8);
  ctx.fill();
  
  if (nameEl && nameEl.textContent && nameEl.textContent.trim()) {
    ctx.fillStyle = '#374151';
    ctx.font = `bold ${hasLeftImage ? 28 : 36}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(nameEl.textContent, contentCenterX, nameBoxY + nameBoxHeight / 2);
  }

  // 6. Dibujar descripción
  if (descriptionEl && descriptionEl.textContent) {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `${hasLeftImage ? 13 : 15}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    
    const descY = nameBoxY + nameBoxHeight + 50;
    wrapText(ctx, descriptionEl.textContent, contentCenterX, descY, contentWidth * 0.8, hasLeftImage ? 20 : 24);
  }

  // 7. Dibujar fecha
  if (dateEl && dateEl.textContent) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(dateEl.textContent, contentCenterX, certHeight - 140);
  }

  // 8. Dibujar firmas
  const signatureY = certHeight - 100;
  const signatureSpacing = contentWidth / (signatureElements.length + 1);
  
  signatureElements.forEach((sigEl, index) => {
    const sigX = contentOffsetX + signatureSpacing * (index + 1);
    const nameElSig = sigEl.querySelector('.font-bold');
    const titleElSig = sigEl.querySelector('.italic');
    
    // Línea de firma
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sigX - 70, signatureY);
    ctx.lineTo(sigX + 70, signatureY);
    ctx.stroke();
    
    // Nombre
    if (nameElSig && nameElSig.textContent) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(nameElSig.textContent, sigX, signatureY + 20);
    }
    
    // Título
    if (titleElSig && titleElSig.textContent) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = 'italic 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(titleElSig.textContent, sigX, signatureY + 38);
    }
  });

  // Obtener imagen del canvas
  const imgData = canvas.toDataURL('image/png', 1.0);

  switch (format) {
    case 'pdf': {
      // Dimensiones: 546 x 381 mm (del diseñador)
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [381, 546],
        compress: true
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Llenar completamente el PDF sin bordes
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
      pdf.save('certificado.pdf');
      break;
    }

    case 'png': {
      const link = document.createElement('a');
      link.download = 'certificado.png';
      link.href = imgData;
      link.click();
      break;
    }

    case 'jpg': {
      const jpgData = htmlCanvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.download = 'certificado.jpg';
      link.href = jpgData;
      link.click();
      break;
    }
  }
}
