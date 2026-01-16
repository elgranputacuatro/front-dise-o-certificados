import { Calendar } from 'lucide-react';
import { useCertificate } from '../../context/CertificateContext';
import { dateFormats, templates } from '../../data/templates';

export function DataStep() {
  const { state, updateData } = useCertificate();
  const currentTemplate = templates.find(t => t.id === state.design.templateId) || templates[0];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-musa-text">Información de certificado</h2>

      <div>
        <div className="flex justify-between items-end mb-2">
          <label className="block text-sm font-medium text-musa-text">
            Título de certificado
          </label>
          <span className={`text-[10px] ${state.data.title.length >= currentTemplate.maxTitleChars ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
            {state.data.title.length}/{currentTemplate.maxTitleChars}
          </span>
        </div>
        <input
          type="text"
          value={state.data.title}
          onChange={(e) => {
            if (e.target.value.length <= currentTemplate.maxTitleChars) {
              updateData({ title: e.target.value });
            }
          }}
          placeholder="Ej: Certificado de Participación"
          className="w-full px-4 py-3 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all"
        />
      </div>

      <div>
        <div className="flex justify-between items-end mb-2">
          <label className="block text-sm font-medium text-musa-text">
            Descripción del certificado
          </label>
          <span className={`text-[10px] ${state.data.description.length >= currentTemplate.maxDescriptionChars ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
            {state.data.description.length}/{currentTemplate.maxDescriptionChars}
          </span>
        </div>
        <textarea
          value={state.data.description}
          onChange={(e) => {
            if (e.target.value.length <= currentTemplate.maxDescriptionChars) {
              updateData({ description: e.target.value });
            }
          }}
          placeholder="Escribe la descripción del certificado aquí..."
          className="w-full px-4 py-3 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all min-h-[100px] resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-2">
          Fecha
        </label>
        <div className="relative">
          <input
            type="date"
            value={state.data.date}
            onChange={(e) => updateData({ date: e.target.value })}
            className="w-full px-4 py-3 pr-10 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all"
          />
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-2">
          Formato de Fecha
        </label>
        <select
          value={state.data.dateFormat}
          onChange={(e) => updateData({ dateFormat: e.target.value as 'short' | 'long' | 'numeric' })}
          className="w-full px-4 py-3 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all"
        >
          {dateFormats.map(format => (
            <option key={format.value} value={format.value}>
              {format.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-2">
          Validez de Credencial
        </label>
        <input
          type="text"
          value={state.data.validity}
          onChange={(e) => updateData({ validity: e.target.value })}
          placeholder="Ej: 2 años desde la fecha de emisión"
          className="w-full px-4 py-3 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary transition-all"
        />
      </div>

      <div className="pt-4">
        <p className="text-sm text-gray-600">
          Esta información aparecerá en el certificado generado. Asegúrate de que todos los datos sean correctos antes de continuar.
        </p>
      </div>
    </div>
  );
}
