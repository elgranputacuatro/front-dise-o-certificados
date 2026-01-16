import { useState } from 'react';
import { Upload, Search, Image, Trash2 } from 'lucide-react';
import { useCertificate } from '../../context/CertificateContext';
import { templates, fonts } from '../../data/templates';
import { Signature, ElementPosition } from '../../types/certificate';
import { ColorPicker } from '../ColorPicker';

export function DesignStep() {
  const { state, updateDesign, addLogo, removeLogo, updateLogoSize, updateLeftImage, setActiveColorTarget } = useCertificate();
  const [showFontSearch, setShowFontSearch] = useState(false);
  const [fontSearch, setFontSearch] = useState('');

  const currentTemplate = templates.find(t => t.id === state.design.templateId);
  const headerLogo = state.design.logos.find(logo => logo.position === 'top-left');

  const handleTemplateChange = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      const signatures: Signature[] = Array(template.signatureCount).fill(null).map(() => ({
        name: '',
        title: '',
      }));
      const signaturePositions: ElementPosition[] = Array(template.signatureCount).fill(null).map((_, i) => ({
        x: template.signatureCount === 1 ? 50 : (i + 1) * (100 / (template.signatureCount + 1)),
        y: 85
      }));
      updateDesign({
        templateId,
        signatures,
        signaturePositions,
        elements: template.defaultElements
      });
    }
  };

  const handleLogoUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/jpg';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // Validación de tamaño (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          alert('El archivo es muy grande. El tamaño máximo es 5MB.');
          return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          addLogo({
            image: result,
            position: 'top-left',
            x: 50,
            y: 50,
            size: 'medium',
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleLeftImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/jpg';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // Validación de tamaño (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          alert('El archivo es muy grande. El tamaño máximo es 5MB.');
          return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          updateLeftImage(result);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleSignatureUpload = (index: number) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          const newSignatures = [...state.design.signatures];
          newSignatures[index] = { ...newSignatures[index], image: result };
          updateDesign({ signatures: newSignatures });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const filteredFonts = fonts.filter(font =>
    font.toLowerCase().includes(fontSearch.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-musa-text">Diseño de certificado</h2>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-3">
          Elegir diseño:
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {templates.map(template => (
            <div
              key={template.id}
              onClick={() => handleTemplateChange(template.id)}
              className="group cursor-pointer"
            >
              <div
                className={`relative aspect-[1.4/1] rounded-lg border-2 transition-all overflow-hidden flex flex-col items-center justify-center p-4 ${state.design.templateId === template.id
                  ? 'border-musa-primary bg-white shadow-lg ring-4 ring-purple-100'
                  : 'border-musa-border bg-gray-50 hover:border-musa-accent hover:bg-white hover:shadow-md'
                  }`}
              >
                {/* Mini Certificate Mockup */}
                <div className="w-full h-full border border-gray-200 rounded p-1 flex flex-col bg-white overflow-hidden relative">
                  {/* Decorative Border */}
                  <div className="absolute inset-1 border-2 border-musa-border opacity-20 pointer-events-none" />

                  <div className="flex-1 p-2 flex flex-col items-center justify-between">
                    {/* Header Logo Placeholder */}
                    <div className="w-8 h-2 bg-gray-200 rounded-full mb-2" />

                    {/* Content Lines */}
                    <div className="flex-1 w-full flex flex-col items-center justify-center gap-1">
                      <div className="w-3/4 h-1.5 bg-gray-300 rounded-full" />
                      <div className="w-1/2 h-2.5 bg-musa-primary/20 rounded-full" />
                      <div className="w-2/3 h-1.5 bg-gray-200 rounded-full" />
                    </div>

                    {/* Bottom Image/Signature Mockup */}
                    <div className="w-full flex justify-between items-end mt-2 px-1">
                      <div className="w-full flex gap-1">
                        {template.hasLeftImage && <div className="w-[40%] h-4 bg-gray-100 rounded" />}
                        <div className="flex-1 flex justify-end gap-1">
                          {Array(template.signatureCount).fill(0).map((_, i) => (
                            <div key={i} className="w-6 h-3 border-t border-gray-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer Mockup */}
                  {template.hasFooter && (
                    <div className="h-4 w-full bg-gray-50 border-t border-gray-200 flex items-center justify-center">
                      <div className="w-10 h-2 bg-gray-300 rounded-sm" />
                    </div>
                  )}
                </div>

                {state.design.templateId === template.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-musa-primary text-white rounded-full flex items-center justify-center shadow-sm scale-110 transition-transform">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="mt-2 text-center">
                <h3 className={`text-sm font-semibold transition-colors ${state.design.templateId === template.id ? 'text-musa-primary' : 'text-musa-text'
                  }`}>
                  {template.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-musa-text">
            Color de {state.activeColorTarget === 'bg' ? 'Fondo' : 'Pie de Página'}
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveColorTarget('bg')}
              className={`text-xs px-2 py-1 rounded transition-colors ${state.activeColorTarget === 'bg' ? 'bg-musa-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Fondo
            </button>
            {currentTemplate?.hasFooter && (
              <button
                onClick={() => setActiveColorTarget('footer')}
                className={`text-xs px-2 py-1 rounded transition-colors ${state.activeColorTarget === 'footer' ? 'bg-musa-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                Footer
              </button>
            )}
          </div>
        </div>
        <ColorPicker
          value={state.activeColorTarget === 'bg' ? state.design.color : state.design.footerColor}
          onChange={(color) => updateDesign({
            [state.activeColorTarget === 'bg' ? 'color' : 'footerColor']: color
          })}
        />
        <p className="text-[10px] text-gray-400 italic">
          Tip: Haz click directamente en el certificado para elegir qué color cambiar.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-musa-text mb-2">
          Tipografía
        </label>
        {!showFontSearch ? (
          <button
            onClick={() => setShowFontSearch(true)}
            className="w-full flex items-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors"
          >
            <Search className="w-5 h-5 text-gray-500" />
            <span className="text-gray-600">{state.design.font}</span>
          </button>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              value={fontSearch}
              onChange={(e) => setFontSearch(e.target.value)}
              placeholder="Buscar fuente..."
              className="w-full px-4 py-2 border border-musa-border rounded-lg focus:outline-none focus:ring-2 focus:ring-musa-primary"
              autoFocus
            />
            <div className="max-h-40 overflow-y-auto space-y-1">
              {filteredFonts.map(font => (
                <button
                  key={font}
                  onClick={() => {
                    updateDesign({ font });
                    setShowFontSearch(false);
                    setFontSearch('');
                  }}
                  className={`w-full text-left px-4 py-2 rounded transition-colors ${state.design.font === font
                    ? 'bg-musa-primary text-white'
                    : 'hover:bg-purple-50'
                    }`}
                  style={{ fontFamily: font }}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-musa-border pt-4">
        <h3 className="text-lg font-medium text-musa-text mb-1">Logotipo suelto</h3>
        <p className="text-xs text-gray-500 mb-3 italic">
          Tip: Una vez cargado, puedes arrastrarlo libremente sobre el certificado.
        </p>

        {headerLogo ? (
          <div className="space-y-3">
            <div className="border border-musa-border rounded-lg p-4 bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-musa-text">Logo actual</span>
                <button
                  onClick={() => removeLogo(headerLogo.id)}
                  className="text-red-600 hover:text-red-700"
                  title="Eliminar logo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center bg-white border border-musa-border rounded p-4 mb-3">
                <img
                  src={headerLogo.image}
                  alt="Logo"
                  className="max-h-16 w-auto object-contain"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-musa-text mb-2">
                  Tamaño del logo
                </label>
                <div className="flex gap-2">
                  {(['small', 'medium', 'large'] as const).map(size => (
                    <button
                      key={size}
                      onClick={() => updateLogoSize(headerLogo.id, size)}
                      className={`flex-1 px-3 py-2 rounded border transition-colors ${headerLogo.size === size
                        ? 'bg-musa-primary text-white border-musa-primary'
                        : 'bg-white text-gray-700 border-musa-border hover:border-musa-accent'
                        }`}
                    >
                      {size === 'small' ? 'Pequeño' : size === 'medium' ? 'Mediano' : 'Grande'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleLogoUpload}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors text-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Cambiar logo</span>
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogoUpload}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-musa-border rounded-lg hover:border-musa-primary transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span>Cargar logotipo</span>
          </button>
        )}
      </div>

      {currentTemplate?.hasFooter && (
        <div className="border-t border-musa-border pt-4">
          <h3 className="text-lg font-medium text-musa-text mb-3">Logotipo en pie de página</h3>

          {state.design.logos.find(l => l.position === 'footer') ? (
            <div className="space-y-3">
              <div className="border border-musa-border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-musa-text">Logo actual</span>
                  <button
                    onClick={() => removeLogo(state.design.logos.find(l => l.position === 'footer')!.id)}
                    className="text-red-600 hover:text-red-700"
                    title="Eliminar logo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-center bg-white border border-musa-border rounded p-4 mb-3">
                  <img
                    src={state.design.logos.find(l => l.position === 'footer')?.image}
                    alt="Logo Footer"
                    className="max-h-16 w-auto object-contain"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-musa-text mb-2">
                    Tamaño del logo
                  </label>
                  <div className="flex gap-2">
                    {(['small', 'medium', 'large'] as const).map(size => (
                      <button
                        key={size}
                        onClick={() => updateLogoSize(state.design.logos.find(l => l.position === 'footer')!.id, size)}
                        className={`flex-1 px-3 py-2 rounded border transition-colors ${state.design.logos.find(l => l.position === 'footer')?.size === size
                          ? 'bg-musa-primary text-white border-musa-primary'
                          : 'bg-white text-gray-700 border-musa-border hover:border-musa-accent'
                          }`}
                      >
                        {size === 'small' ? 'Pequeño' : size === 'medium' ? 'Mediano' : 'Grande'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/*';
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (re) => {
                        const result = re.target?.result as string;
                        addLogo({
                          image: result,
                          position: 'footer',
                          x: 50,
                          y: 50,
                          size: 'medium',
                        });
                      };
                      reader.readAsDataURL(file);
                    }
                  };
                  input.click();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors text-sm"
              >
                <Upload className="w-4 h-4" />
                <span>Cambiar logo footer</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (re) => {
                      const result = re.target?.result as string;
                      addLogo({
                        image: result,
                        position: 'footer',
                        x: 50,
                        y: 50,
                        size: 'medium',
                      });
                    };
                    reader.readAsDataURL(file);
                  }
                };
                input.click();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-musa-border rounded-lg hover:border-musa-primary transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span>Cargar logotipo footer</span>
            </button>
          )}
        </div>
      )}

      {currentTemplate?.hasLeftImage && (
        <div className="border-t border-musa-border pt-4">
          <h3 className="text-lg font-medium text-musa-text mb-3">Imagen lateral</h3>

          {state.design.leftImage ? (
            <div className="space-y-3">
              <div className="border border-musa-border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-musa-text">Imagen actual</span>
                  <button
                    onClick={() => updateLeftImage(undefined)}
                    className="text-red-600 hover:text-red-700"
                    title="Eliminar imagen"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-center bg-white border border-musa-border rounded p-4">
                  <img
                    src={state.design.leftImage}
                    alt="Imagen lateral"
                    className="max-h-32 w-auto object-contain"
                  />
                </div>
              </div>

              <button
                onClick={handleLeftImageUpload}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors text-sm"
              >
                <Upload className="w-4 h-4" />
                <span>Cambiar imagen</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                onClick={handleLeftImageUpload}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-musa-border rounded-lg hover:border-musa-primary transition-colors"
              >
                <Image className="w-5 h-5" />
                <span>Añadir imagen lateral</span>
              </button>
              <p className="text-xs text-gray-500 text-center">
                La imagen aparecerá en el lado izquierdo del certificado
              </p>
            </div>
          )}
        </div>
      )}

      <div className="border-t border-musa-border pt-4">
        <h3 className="text-lg font-medium text-musa-text mb-3">Firmas</h3>
        <div className="space-y-2">
          {state.design.signatures.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSignatureUpload(index)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors text-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Cargar firma {index + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}