export interface CertificateTemplate {
  id: string;
  name: string;
  signatureCount: 1 | 2 | 3;
  preview: string;
  hasLeftImage?: boolean;
  hasFooter?: boolean;
  maxTitleChars: number;
  maxDescriptionChars: number;
  defaultElements: {
    title: ElementPosition;
    name: ElementPosition;
    description: ElementPosition;
    date: ElementPosition;
  };
}

export interface Signature {
  image?: string;
  name: string;
  title: string;
}

export interface Logo {
  id: string;
  image: string;
  position: 'top-left' | 'footer';
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
}

export interface ElementPosition {
  x: number;
  y: number;
}

export interface CertificateDesign {
  templateId: string;
  color: string;
  font: string;
  logos: Logo[];
  showFooter: boolean;
  signatures: Signature[];
  signaturePositions: ElementPosition[];
  leftImage?: string;
  footerColor: string;
  elements: {
    title: ElementPosition;
    name: ElementPosition;
    description: ElementPosition;
    date: ElementPosition;
  };
}

export interface CertificateData {
  title: string;
  description: string;
  date: string;
  dateFormat: 'short' | 'long' | 'numeric';
  validity: string;
}

export interface CertificateState {
  design: CertificateDesign;
  data: CertificateData;
  currentStep: number;
}

export type ExportFormat = 'pdf' | 'png' | 'jpg';
