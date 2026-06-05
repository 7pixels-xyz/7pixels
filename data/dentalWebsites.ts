export interface DentalWebsite {
  id: number;
  name: string;
  url: string;
  description: string;
}

export const dentalWebsites: DentalWebsite[] = [
  {
    id: 1,
    name: 'Canary Dental',
    url: 'https://canarydental.ca/',
    description: 'Professional dental care with modern approach',
  },
  {
    id: 2,
    name: 'Smile Isle Orthodontics',
    url: 'https://smileisleorthodontics.com/',
    description: 'Specialized orthodontic treatments and services',
  },
  {
    id: 3,
    name: 'AO Dentistry',
    url: 'https://www.aodentistry.com/',
    description: 'Comprehensive dental solutions for your family',
  },
  {
    id: 4,
    name: 'Beehive Dental',
    url: 'https://beehivedental.com/',
    description: 'Quality dental care in a welcoming environment',
  },
  {
    id: 5,
    name: 'Zen Dental Studio',
    url: 'https://www.zen.dentist/',
    description: 'Holistic approach to dental wellness',
  },
  {
    id: 6,
    name: 'Creative Dental',
    url: 'https://creativedentalclinic.in/',
    description: 'Innovative dental treatments and procedures',
  },
];
