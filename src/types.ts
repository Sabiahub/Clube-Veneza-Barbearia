export interface Location {
  id: string;
  name: string;
  address: string;
  imageUrl: string;
  planIds: string[];
  mapsUrl?: string;
  imageClassName?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  imageUrl: string;
  imageClassName?: string;
  checkoutUrl: string;
}

export interface Professional {
  name: string;
  imageUrl: string;
  locationId: string;
  description?: string;
}

export interface Service {
  name: string;
  price: number;
  icon: any; // Lucide icon component
}

export interface Franchise {
  id: string;
  name: string;
  address: string;
  addressLines: string[];
  instagramHandle: string;
  instagramUrl: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  imageUrl: string;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'dotlottie-player': any;
    }
  }
}
