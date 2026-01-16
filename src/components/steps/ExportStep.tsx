import { useState } from 'react';
import { Download } from 'lucide-react';
import { ExportFormat } from '../../types/certificate';
import { exportCertificate } from '../../utils/exportUtils';

export function ExportStep() {
  const [format, setFormat] = useState<ExportFormat>('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportCertificate(format);
    } catch (error) {
      console.error('Error exporting certificate:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-musa-text">Descargar certificado</h2>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-2">
          Formato de certificado
        </label>
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value as ExportFormat)}
          className="w-full px-4 py-3 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all"
        >
          <option value="pdf">PDF</option>
          <option value="png">PNG</option>
          <option value="jpg">JPG</option>
        </select>
      </div>

      <div className="pt-4">
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-musa-primary text-white rounded-lg hover:bg-musa-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-medium text-lg"
        >
          <Download className="w-6 h-6" />
          <span>{isExporting ? 'Descargando...' : 'Descargar Certificado'}</span>
        </button>
      </div>

      <div className="mt-8 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <h3 className="font-semibold text-musa-text mb-2">Información:</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• PDF: Ideal para imprimir y compartir oficialmente</li>
          <li>• PNG: Mejor calidad para uso digital</li>
          <li>• JPG: Tamaño de archivo más pequeño</li>
        </ul>
      </div>
    </div>
  );
}
