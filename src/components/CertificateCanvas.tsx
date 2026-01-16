import { useCertificate } from '../context/CertificateContext';
import { useState, useEffect, useRef } from 'react';
import { templates } from '../data/templates';
import { Logo, CertificateTemplate } from '../types/certificate';

interface ElementPosition {
  x: number;
  y: number;
  id: string;
}

interface DraggableElementProps {
  id: string;
  position: { x: number; y: number };
  allPositions: ElementPosition[];
  onPositionChange: (pos: { x: number; y: number }) => void;
  children: React.ReactNode;
  canvasId: string;
  className?: string;
  onDragStateChange?: (isDragging: boolean, guides: { x: number[]; y: number[] } | null) => void;
}

function DraggableElement({
  id,
  position,
  allPositions,
  onPositionChange,
  children,
  canvasId,
  className = '',
  onDragStateChange
}: DraggableElementProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const canvas = document.getElementById(canvasId);
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        // Calculate relative position based on high-res dimensions (1123x794)
        // using the actual rendered Rect width/height handles the scaling automatically
        let x = ((e.clientX - rect.left) / rect.width) * 100;
        let y = ((e.clientY - rect.top) / rect.height) * 100;

        const guidesX: number[] = [];
        const guidesY: number[] = [];
        const threshold = 1.5;

        // Snapping and Guides logic
        const otherElements = allPositions.filter(p => p.id !== id);

        // Horizontal snapping/guides (X axis)
        if (Math.abs(x - 50) < threshold) {
          x = 50;
          guidesX.push(50);
        }

        otherElements.forEach(other => {
          if (Math.abs(x - other.x) < threshold) {
            x = other.x;
            guidesX.push(other.x);
          }
        });

        // Vertical snapping/guides (Y axis)
        if (Math.abs(y - 50) < threshold) {
          y = 50;
          guidesY.push(50);
        }

        otherElements.forEach(other => {
          if (Math.abs(y - other.y) < threshold) {
            y = other.y;
            guidesY.push(other.y);
          }
        });

        x = Math.max(0, Math.min(100, x));
        y = Math.max(0, Math.min(100, y));

        onPositionChange({ x, y });
        onDragStateChange?.(true, { x: guidesX, y: guidesY });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      onDragStateChange?.(false, null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, canvasId, onPositionChange, onDragStateChange, allPositions, id]);

  return (
    <div
      onMouseDown={handleMouseDown}
      style={{
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 200 : 100,
        touchAction: 'none'
      }}
      className={`transition-shadow ${className} ${isDragging ? 'ring-2 ring-musa-primary ring-offset-2 rounded shadow-xl scale-105' : 'hover:ring-1 hover:ring-musa-accent/50 rounded'}`}
    >
      {children}
    </div>
  );
}

interface AlignmentGuidesProps {
  guides: { x: number[]; y: number[] } | null;
}

function AlignmentGuides({ guides }: AlignmentGuidesProps) {
  if (!guides) return null;

  return (
    <>
      {guides.x.map((x, i) => (
        <div
          key={`v-${i}-${x}`}
          className="absolute top-0 bottom-0 w-px bg-musa-primary/60 z-[150] pointer-events-none ui-artifact"
          style={{ left: `${x}%`, borderLeft: '1px dashed currentColor' }}
        />
      ))}
      {guides.y.map((y, i) => (
        <div
          key={`h-${i}-${y}`}
          className="absolute left-0 right-0 h-px bg-musa-primary/60 z-[150] pointer-events-none ui-artifact"
          style={{ top: `${y}%`, borderTop: '1px dashed currentColor' }}
        />
      ))}
    </>
  );
}

const formatDate = (dateString: string, format: string) => {
  if (!dateString) return '';

  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  switch (format) {
    case 'short':
      return `${day.toString().padStart(2, '0')}/${(month + 1).toString().padStart(2, '0')}/${year}`;
    case 'long':
      return `${day} de ${monthNames[month]} de ${year}`;
    case 'numeric':
      return `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    default:
      return dateString;
  }
};

export function CertificateCanvas() {
  const { state, updateLogoPosition, updateElementPosition, updateSignaturePosition, setActiveColorTarget } = useCertificate();
  const currentTemplate = templates.find((t: CertificateTemplate) => t.id === state.design.templateId);
  const hasLeftImage = currentTemplate?.hasLeftImage && state.design.leftImage;
  const canvasId = 'certificate-canvas';
  const [activeGuides, setActiveGuides] = useState<{ x: number[]; y: number[] } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        // 1123 es el ancho fijo del certificado. Agregamos un poco de padding (32px total)
        const newScale = (containerWidth - 32) / 1123;
        setScale(Math.min(newScale, 1));
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleDragStateChange = (isDragging: boolean, guides: { x: number[]; y: number[] } | null) => {
    setActiveGuides(isDragging ? guides : null);
  };

  // Collect all element positions for alignment tracking
  const allPositions: ElementPosition[] = [
    { id: 'title', ...state.design.elements.title },
    { id: 'name', ...state.design.elements.name },
    { id: 'description', ...state.design.elements.description },
    { id: 'date', ...state.design.elements.date },
    ...state.design.logos.map(l => ({ id: `logo-${l.id}`, x: l.x, y: l.y })),
    ...state.design.signaturePositions.map((pos, i) => ({ id: `sig-${i}`, ...pos }))
  ];

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center p-4 bg-gray-100/50 rounded-xl border border-musa-border/30 overflow-hidden">
      <div
        id={canvasId}
        className="bg-white shadow-2xl relative flex-shrink-0 transition-transform"
        style={{
          width: '1123px',
          height: '794px',
          fontFamily: state.design.font,
          transform: `scale(${scale})`,
        }}
      >
        <div
          className={`relative w-full h-full transition-all cursor-default ${state.activeColorTarget === 'bg' ? 'ring-4 ring-musa-primary ring-inset z-20' : ''}`}
          style={{ backgroundColor: state.design.color }}
          onClick={(e) => {
            e.stopPropagation();
            setActiveColorTarget('bg');
          }}
        >
          {/* Imagen lateral izquierda */}
          {hasLeftImage && (
            <div className="absolute left-0 top-0 w-[40%] h-full pointer-events-none overflow-hidden certificate-left-image">
              <img
                src={state.design.leftImage}
                alt="Imagen del certificado"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Área de contenido flexible */}
          <div
            id="certificate-content-area"
            className="absolute top-0 h-full transition-all duration-300"
            style={{
              left: hasLeftImage ? '40%' : '0%',
              width: hasLeftImage ? '60%' : '100%'
            }}
          >
            <AlignmentGuides guides={activeGuides} />

            {/* Renderizado de logos */}
            {state.design.logos.map(logo => (
              <DraggableElement
                key={logo.id}
                id={`logo-${logo.id}`}
                canvasId="certificate-content-area"
                position={{ x: logo.x, y: logo.y }}
                allPositions={allPositions}
                onPositionChange={(pos) => updateLogoPosition(logo.id, pos)}
                onDragStateChange={handleDragStateChange}
              >
                <img
                  src={logo.image}
                  alt="Logo"
                  style={{
                    height: logo.size === 'small' ? 48 : logo.size === 'medium' ? 64 : 80,
                    width: 'auto'
                  }}
                  className="object-contain pointer-events-none select-none"
                />
              </DraggableElement>
            ))}

            {/* Contenido principal dragueable */}
            <DraggableElement
              id="title"
              canvasId="certificate-content-area"
              position={state.design.elements.title}
              allPositions={allPositions}
              onPositionChange={(pos) => updateElementPosition('title', pos)}
              onDragStateChange={handleDragStateChange}
              className="w-full max-w-2xl px-4"
            >
              <h1 className={`${hasLeftImage ? 'text-3xl' : 'text-5xl'} font-bold text-white uppercase tracking-wide text-center drop-shadow-sm`}>
                {state.data.title || 'Certificado de participación'}
              </h1>
            </DraggableElement>

            <DraggableElement
              id="name"
              canvasId="certificate-content-area"
              position={state.design.elements.name}
              allPositions={allPositions}
              onPositionChange={(pos) => updateElementPosition('name', pos)}
              onDragStateChange={handleDragStateChange}
              className="w-full max-w-lg"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-lg px-6 py-4 shadow-lg border border-white/20 min-h-[5rem] flex items-center justify-center">
                <p
                  id="participant-name"
                  className={`${hasLeftImage ? 'text-2xl' : 'text-4xl'} text-gray-800 font-bold text-center w-full`}
                >
                </p>
              </div>
            </DraggableElement>

            <DraggableElement
              id="description"
              canvasId="certificate-content-area"
              position={state.design.elements.description}
              allPositions={allPositions}
              onPositionChange={(pos) => updateElementPosition('description', pos)}
              onDragStateChange={handleDragStateChange}
              className="w-full max-w-xl px-4"
            >
              <p className={`text-white ${hasLeftImage ? 'text-base' : 'text-lg'} leading-relaxed text-center drop-shadow-sm whitespace-pre-wrap`}>
                {state.data.description || 'En reconocimiento a su dedicación...'}
              </p>
            </DraggableElement>

            {state.data.date && (
              <DraggableElement
                id="date"
                canvasId="certificate-content-area"
                position={state.design.elements.date}
                allPositions={allPositions}
                onPositionChange={(pos) => updateElementPosition('date', pos)}
                onDragStateChange={handleDragStateChange}
              >
                <div className="bg-black/10 backdrop-blur-sm rounded px-3 py-1">
                  <p className="text-white text-sm font-medium">
                    Fecha: {formatDate(state.data.date, state.data.dateFormat)}
                  </p>
                </div>
              </DraggableElement>
            )}

            {/* Firmas */}
            {state.design.signatures.map((signature, index) => (
              <DraggableElement
                key={index}
                id={`sig-${index}`}
                canvasId="certificate-content-area"
                position={state.design.signaturePositions[index]}
                allPositions={allPositions}
                onPositionChange={(pos) => updateSignaturePosition(index, pos)}
                onDragStateChange={handleDragStateChange}
              >
                <div className="flex flex-col items-center space-y-2">
                  {signature.image && (
                    <img
                      src={signature.image}
                      alt={`Firma ${index + 1}`}
                      className="h-20 w-auto object-contain drop-shadow-md"
                    />
                  )}
                  <div className="border-t-2 border-white/80 w-48 pt-2 text-center">
                    <p className="text-white text-base font-bold tracking-tight">
                      {signature.name || 'Firma'}
                    </p>
                    <p className="text-white text-xs opacity-90 italic">
                      {signature.title || 'Título'}
                    </p>
                  </div>
                </div>
              </DraggableElement>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
