// Reusable demo content: update this file to adapt the site for another business.
export const site = {
  name: 'Chelmsford Landscaping',
  brandLine: 'Chelmsford',
  brandSubline: 'Landscaping',

  phone: '+44 7538 088614',
  phoneHref: 'tel:+447538088614',

  address: '37 The Green, Chelmsford, Essex, England, CM1 3DT',
  area: 'Chelmsford, Essex',
  areaSentence: 'Chelmsford and surrounding areas in Essex',
  coverage: 'Chelmsford and surrounding areas',

  logo: '',

  rating: 'TBC',
  reviewCount: 'TBC',

  heroVideo: '/video/garden-hero.mp4',
  heroPoster: '/images/hero-poster.webp',
  supportingImage: '/images/garden-evening.webp',

  imageryNote: 'Illustrative demo imagery · Not verified completed projects',

  projects: [
    {
      title: 'Garden Transformation',
      image: '/images/garden-transformation.webp',
      alt: 'Residential landscaped garden with lawn, planting beds and patio'
    },
    {
      title: 'Fresh Lawn Finish',
      image: '/images/fresh-lawn-finish.webp',
      alt: 'Freshly finished residential lawn with neat landscaping and planting'
    },
    {
      title: 'Landscape Maintenance',
      image: '/images/regular-garden-maintenance.webp',
      alt: 'Professionally maintained residential garden and landscaped outdoor space'
    },
  ],

  reviews: [] as { name: string; quote: string }[],

  services: [
    {
      title: 'Landscaping',
      copy: 'Professional landscaping services for attractive, practical and well-finished outdoor spaces.'
    },
    {
      title: 'Garden Landscaping',
      copy: 'Landscaping solutions designed around residential gardens, outdoor spaces and property requirements.'
    },
    {
      title: 'Garden Transformations',
      copy: 'Complete garden improvements focused on creating cleaner, more usable and visually appealing spaces.'
    },
    {
      title: 'Landscape Maintenance',
      copy: 'Ongoing landscape care to keep gardens, lawns, planting areas and outdoor spaces well maintained.'
    },
    {
      title: 'Residential Landscaping',
      copy: 'Practical landscaping services for homes across Chelmsford and surrounding areas.'
    },
    {
      title: 'Landscape Service',
      copy: 'Flexible landscape service support for maintaining and improving residential outdoor spaces.'
    }
  ],

  company: {
    registeredName: 'CHELMSFORD LANDSCAPING LTD',
    companyNumber: '14448015',
    status: 'Active',
    incorporated: '27 October 2022',
    sic: '81300 — Landscape service activities'
  }
};
