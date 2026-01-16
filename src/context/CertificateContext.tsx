import { createContext, useContext, useState, ReactNode } from 'react';
import { CertificateState, CertificateDesign, CertificateData, Logo, ElementPosition } from '../types/certificate';

interface CertificateContextType {
  state: CertificateState & { activeColorTarget: 'bg' | 'footer' };
  updateDesign: (design: Partial<CertificateDesign>) => void;
  updateData: (data: Partial<CertificateData>) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  addLogo: (logo: Omit<Logo, 'id'>) => void;
  removeLogo: (logoId: string) => void;
  updateLogoPosition: (logoId: string, position: { x: number, y: number }) => void;
  updateLogoSize: (logoId: string, size: 'small' | 'medium' | 'large') => void;
  updateElementPosition: (elementKey: keyof CertificateDesign['elements'], position: ElementPosition) => void;
  updateSignaturePosition: (index: number, position: ElementPosition) => void;
  updateLeftImage: (image: string | undefined) => void;
  setActiveColorTarget: (target: 'bg' | 'footer') => void;
}

const CertificateContext = createContext<CertificateContextType | undefined>(undefined);

const initialState: CertificateState = {
  design: {
    templateId: 'template1',
    color: '#4B00B4',
    font: 'Inter',
    logos: [],
    showFooter: true,
    signatures: [
      { name: '', title: '' },
    ],
    signaturePositions: [
      { x: 50, y: 85 }
    ],
    footerColor: '#FFFFFF',
    elements: {
      title: { x: 50, y: 25 },
      name: { x: 50, y: 45 },
      description: { x: 50, y: 65 },
      date: { x: 50, y: 78 },
    }
  },
  data: {
    title: '',
    description: 'En reconocimiento a su dedicación y compromiso, se le otorga el presente certificado por haber aprobado satisfactoriamente el módulo virtual: del Programa de Liderazgo Juvenil del proyecto Generaciones.',
    date: '',
    dateFormat: 'long',
    validity: '',
  },
  currentStep: 1,
};

export function CertificateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CertificateState>(initialState);
  const [activeColorTarget, setActiveColorTarget] = useState<'bg' | 'footer'>('bg');

  const updateDesign = (design: Partial<CertificateDesign>) => {
    setState(prev => ({
      ...prev,
      design: { ...prev.design, ...design },
    }));
  };

  const updateData = (data: Partial<CertificateData>) => {
    setState(prev => ({
      ...prev,
      data: { ...prev.data, ...data },
    }));
  };

  const setCurrentStep = (step: number) => {
    setState(prev => ({ ...prev, currentStep: step }));
  };

  const nextStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, 3),
    }));
  };

  const prevStep = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1),
    }));
  };

  const addLogo = (logoData: Omit<Logo, 'id'>) => {
    const newLogo: Logo = {
      id: Date.now().toString(),
      ...logoData,
    };
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        logos: [...prev.design.logos, newLogo],
      },
    }));
  };

  const removeLogo = (logoId: string) => {
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        logos: prev.design.logos.filter(logo => logo.id !== logoId),
      },
    }));
  };

  const updateLogoPosition = (logoId: string, position: { x: number, y: number }) => {
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        logos: prev.design.logos.map(logo =>
          logo.id === logoId ? { ...logo, ...position } : logo
        ),
      },
    }));
  };

  const updateLogoSize = (logoId: string, size: 'small' | 'medium' | 'large') => {
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        logos: prev.design.logos.map(logo =>
          logo.id === logoId ? { ...logo, size } : logo
        ),
      },
    }));
  };

  const updateElementPosition = (elementKey: keyof CertificateDesign['elements'], position: ElementPosition) => {
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        elements: {
          ...prev.design.elements,
          [elementKey]: position
        }
      }
    }));
  };

  const updateSignaturePosition = (index: number, position: ElementPosition) => {
    setState(prev => {
      const newPositions = [...prev.design.signaturePositions];
      newPositions[index] = position;
      return {
        ...prev,
        design: {
          ...prev.design,
          signaturePositions: newPositions
        }
      };
    });
  };

  const updateLeftImage = (image: string | undefined) => {
    setState(prev => ({
      ...prev,
      design: {
        ...prev.design,
        leftImage: image,
      },
    }));
  };

  return (
    <CertificateContext.Provider
      value={{
        state: { ...state, activeColorTarget },
        updateDesign,
        updateData,
        setCurrentStep,
        nextStep,
        prevStep,
        addLogo,
        removeLogo,
        updateLogoPosition,
        updateLogoSize,
        updateElementPosition,
        updateSignaturePosition,
        updateLeftImage,
        setActiveColorTarget,
      }}
    >
      {children}
    </CertificateContext.Provider>
  );
}

export function useCertificate() {
  const context = useContext(CertificateContext);
  if (!context) {
    throw new Error('useCertificate must be used within CertificateProvider');
  }
  return context;
}