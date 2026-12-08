import { siteConfig } from '../config';

export type Locale = 'tl' | 'en';

interface GuideCopy {
  intro: string;
  about: string;
  visit: string;
  explore: string;
  stay: string;
  facts: { type: string; duration: string };
  route: string[];
  faq: { q: string; a: string }[];
  operator?: string;
  operatorLabel?: string;
  highlight: string;
  transport: string;
  tip: string;
  photo: string;
  next: string;
}

interface Place {
  slug: string;
  name: string;
  location: string;
  mapQuery: string;
  placeId?: string;
  source: string;
  operator?: string;
  managementSource?: string;
  historySource?: string;
  visitSource?: string;
  accessSource?: string;
  hoursSource?: string;
  feeSource?: string;
  hours?: Record<Locale, string>;
  fee?: Record<Locale, string>;
  image?: string;
  imageSource?: string;
  imageCredit?: string;
  rating?: { value: number; count: number; date: string; url: string; source?: string; sourceName?: string };
  en: GuideCopy;
  tl: GuideCopy;
}

const catalogs = import.meta.glob<Place[]>('../data/{east,west,north}.json', {
  eager: true,
  import: 'default',
});

export const places = Object.values(catalogs).flat();
export const nearbyPath = (lang: Locale, slug?: string) =>
  `/${lang}/nearby${slug ? '/' + slug : ''}/`;
export const nearbyAlternates = (slug?: string) => ({
  tl: siteConfig.baseUrl + nearbyPath('tl', slug),
  en: siteConfig.baseUrl + nearbyPath('en', slug),
  xDefault: siteConfig.baseUrl + nearbyPath('tl', slug),
});
export const placeMap = ({ mapQuery, placeId }: Place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}${placeId ? `&query_place_id=${encodeURIComponent(placeId)}` : ''}`;

export const labels = {
  en: {
    directory: 'Places to visit near Wright Park',
    intro: 'Explore Baguio and nearby Benguet by area, from the eastern pine parks to the city centre and the hills of La Trinidad.',
    introHeading: 'Explore', focus: 'History, character and what to look for',
    stay: 'Where to stay', directions: 'Address and directions',
    category: 'Type of attraction', duration: 'Suggested time', hoursSource: 'Opening hours source', feeSource: 'Admission source',
    about: 'About', historySource: 'History and background',
    plan: 'Visiting tips', onward: 'Continue your visit', facts: 'Visitor information', location: 'Address or area', operator: 'Managed by',
    hours: 'Opening hours', fee: 'Admission', highlights: 'What to see and do',
    transport: 'How to get there', tips: 'Before you go', photo: 'Photo spots',
    itinerary: 'Plan your visit', reviews: 'Visitor reviews', map: 'Open location in Google Maps',
    googleReviews: 'Read Google Maps reviews', reviewed: 'Accessed', source: 'Visitor information source',
    nearby: 'Other places nearby', write: 'Where is the entrance?', see: 'What should I see first?',
    bring: 'What should I know before visiting?', take: 'Where can I take photos?',
    when: 'When can I visit?', cost: 'What does the visit cost?',
    combine: 'What can I combine with this stop?', faq: 'Frequently asked questions',
    photographer: 'Photo source',
    areas: { east: 'East Baguio and the central parks', west: 'City centre and west Baguio', north: 'North Baguio and nearby Benguet' },
  },
  tl: {
    directory: 'Mga lugar na mapupuntahan malapit sa Wright Park',
    intro: 'Galugarin ang Baguio at mga kalapit na bayan sa Benguet, mula sa mga parkeng may pino sa silangan hanggang sa sentro ng lungsod at mga burol ng La Trinidad.',
    introHeading: 'Kilalanin', focus: 'Kasaysayan, mga katangian at dapat pagmasdan',
    stay: 'Saan magandang tumuloy', directions: 'Tirahan at direksiyon',
    category: 'Uri ng pasyalan', duration: 'Mungkahing tagal ng pagbisita', hoursSource: 'Sanggunian sa oras ng pagbubukas', feeSource: 'Sanggunian sa bayad sa pagpasok',
    about: 'Tungkol sa', historySource: 'Sanggunian sa kasaysayan',
    plan: 'Mga payo sa pagbisita', onward: 'Ipagpatuloy ang pagbisita', facts: 'Impormasyon sa pagbisita', location: 'Tirahan o lugar', operator: 'Pinamamahalaan ng',
    hours: 'Oras ng pagbubukas', fee: 'Bayad sa pagpasok', highlights: 'Mga tanawin at gawain',
    transport: 'Paano pumunta', tips: 'Bago bumisita', photo: 'Mga puwedeng kuhanan ng litrato',
    itinerary: 'Ayusin ang pagbisita', reviews: 'Mga pagsusuri ng bisita', map: 'Buksan ang lokasyon sa Google Maps',
    googleReviews: 'Basahin ang mga pagsusuri sa Google Maps', reviewed: 'Tiningnan noong', source: 'Sanggunian para sa pagbisita',
    nearby: 'Iba pang kalapit na lugar', write: 'Saan ang pasukan?', see: 'Ano ang magandang unahing tingnan?',
    bring: 'Ano ang dapat malaman bago bumisita?', take: 'Saan magandang kumuha ng litrato?',
    when: 'Kailan puwedeng bumisita?', cost: 'Magkano ang pagbisita?',
    combine: 'Anong lugar ang puwedeng isabay?', faq: 'Mga madalas itanong',
    photographer: 'Pinagmulan ng litrato',
    areas: { east: 'Silangang Baguio at mga parke sa sentro', west: 'Sentro at kanlurang Baguio', north: 'Hilagang Baguio at kalapit na Benguet' },
  },
};

export const neighborhoods = (Object.entries(catalogs)).map(([path, group]) => ({
  area: path.split('/').at(-1)!.replace('.json', '') as keyof typeof labels.en.areas,
  group,
}));
