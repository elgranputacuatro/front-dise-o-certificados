import { CertificateTemplate } from '../types/certificate';

export const templates: CertificateTemplate[] = [
  {
    id: 'template1',
    name: 'Template 1',
    signatureCount: 1,
    preview: 'template1',
    maxTitleChars: 60,
    maxDescriptionChars: 300,
    defaultElements: {
      title: { x: 50, y: 25 },
      name: { x: 50, y: 45 },
      description: { x: 50, y: 65 },
      date: { x: 50, y: 78 },
    },
  },
  {
    id: 'template2',
    name: 'Template 2',
    signatureCount: 2,
    preview: 'template2',
    hasLeftImage: true,
    maxTitleChars: 50,
    maxDescriptionChars: 220,
    defaultElements: {
      title: { x: 50, y: 25 },
      name: { x: 50, y: 45 },
      description: { x: 50, y: 65 },
      date: { x: 50, y: 78 },
    },
  },
  {
    id: 'template3',
    name: 'Template 3',
    signatureCount: 3,
    preview: 'template3',
    hasFooter: true,
    maxTitleChars: 60,
    maxDescriptionChars: 300,
    defaultElements: {
      title: { x: 50, y: 25 },
      name: { x: 50, y: 45 },
      description: { x: 50, y: 65 },
      date: { x: 50, y: 78 },
    },
  },
];

export const fonts = [
  'Inter',
  'Montserrat',
  'Arial',
  'Georgia',
  'Times New Roman',
  'Playfair Display',
  'Roboto',
];

export const dateFormats = [
  { value: 'short', label: 'Corto (DD/MM/YYYY)' },
  { value: 'long', label: 'Largo (DD de Mes de YYYY)' },
  { value: 'numeric', label: 'Numérico (YYYY-MM-DD)' },
];
