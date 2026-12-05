export interface AssetsManifest {
  audio: {
    welcomeSong: string;
    songTitle: string;
  };
  images: {
    coupleHero: string;
    venuePhoto: string;
    floralTopBorder?: string;
    floralBottomBorder?: string;
  };
  links: {
    googleMapsVenue: string;
    wedShootsAlbum: string;
  };
  rsvp: {
    deadlineText: string;
  };
}

export const ASSETS_MANIFEST: AssetsManifest = {
  audio: {
    // Sustituir por el MP3 definitivo (ej. Concerning Hobbits / canción elegida)
    welcomeSong: '/assets/audio/The-Shire.mp3',
    songTitle: 'Nuestra Canción — La Comarca',
  },
  images: {
    coupleHero: '/assets/images/couple-placeholder.jpg',
    venuePhoto: '/assets/images/finca-acadi-placeholder.jpg',
    floralTopBorder: '/assets/images/flores-arriba.jpeg',
    floralBottomBorder: '/assets/images/flores-abajo.jpeg',
  },
  links: {
    googleMapsVenue:
      'https://www.google.com/maps/search/?api=1&query=Finca+Jardin+de+Acadi+Camino+de+Batres+7+Cubas+de+la+Sagra+Madrid',
    wedShootsAlbum:
      process.env.NEXT_PUBLIC_WEDSHOOTS_URL || 'https://www.wedshoots.com/es',
  },
  rsvp: {
    deadlineText: 'Se ruega confirmar antes del 30 de enero',
  },
};