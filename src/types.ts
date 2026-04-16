export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'PDF' | 'Video' | 'Template' | 'Guide';
  section: string;
  product: 'VIOLET' | 'MAGENTA';
}

export interface Product {
  id: 'VIOLET' | 'MAGENTA' | 'ROSE';
  name: string;
  subtitle: string;
  description: string;
  tagline: string;
  enabled: boolean;
}

export interface Section {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
}

export interface Newsletter {
  id: string;
  title: string;
  date: string;
  description: string;
  url?: string;
}
