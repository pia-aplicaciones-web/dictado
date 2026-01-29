import html2canvas from 'html2canvas';
import { DictationEntry } from '../types'; // Eliminado CategorizedList, Category

// Eliminado: function formatCategorizedListToText(list: CategorizedList): string { ... }

function getTextForExport(entry: DictationEntry): string {
  // Con la eliminación de la IA, todo el texto es plano y no necesita procesamiento especial para exportar.
  return entry.text;
}

export const exportToTXT = (entry: DictationEntry) => {
  const text = getTextForExport(entry);
  const element = document.createElement("a");
  const file = new Blob([text], {type: 'text/plain'});
  element.href = URL.createObjectURL(file);
  element.download = `Nota_${new Date().getTime()}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const exportToPNG = async (elementId: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 3,
      logging: false,
      useCORS: true,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    });
    
    const image = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = `Nota_${new Date().getTime()}.png`;
    link.href = image;
    link.click();
  } catch (err) {
    console.error("Error PNG Export:", err);
  }
};

export const shareToWhatsApp = (entry: DictationEntry) => {
  const text = getTextForExport(entry);
  const cleanText = text.trim();
  const url = `https://wa.me/?text=${encodeURIComponent(cleanText)}`;
  window.open(url, '_blank');
};