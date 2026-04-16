import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'VIOLET',
    name: 'VIOLET',
    subtitle: 'FOR OOCYTE CRYOPRESERVATION',
    description: 'AI-powered predictions for blastocyst development and live birth potential',
    tagline: 'Everything your clinic needs to successfully use VIOLET',
    enabled: true,
  },
  {
    id: 'MAGENTA',
    name: 'MAGENTA',
    subtitle: 'FOR IVF-ICSI',
    description: 'Objective oocyte quality scores correlated with high-quality blastocyst development',
    tagline: 'Everything your clinic needs to successfully use MAGENTA',
    enabled: true,
  },
  {
    id: 'ROSE',
    name: 'ROSE',
    subtitle: '',
    description: 'Optimize egg donor programs with AI-powered oocyte assessment',
    tagline: '',
    enabled: false,
  },
];
