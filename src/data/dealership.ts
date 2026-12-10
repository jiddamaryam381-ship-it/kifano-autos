export const DEALERSHIP_INFO = {
  name: 'Kefiano Autos',
  tagline: 'New & Used Car Deals in Abuja, Nigeria',
  subTagline: 'New & Used Car Deals!',
  summary:
    'At Kefiano Autos we deliver excellent products and services to our customers, giving them the highest value for their money.',
  incorporatedYear: 2009,
  chairman: 'Kefas Ropshik',
  chairmanTitle: 'Chairman of Kefiano Autos',
  chairmanStatement:
    'Since incorporation in 2009, Kefiano Autos has been driven by the vision to build an institution of international standard, providing services at competitive prices and being timeless in repute and value. Over the years, Kefiano Autos has weaved in credibility and trust throughout its operations, which has made it a coveted company among customers and associates.',
  whyInBusiness:
    'At Kefiano Autos we deliver excellent products and services to our customers, giving them the highest value for their money. We contribute to societal development and progress by exploring and exploiting innovations, giving back resources to the society, providing fulfilment and a sense of pride in our employees; and ensure the sustenance of these values by operating with increasing profit and waxing stronger and bigger into the future.',
  vision:
    'To build an institution of international standard at competitive prices, that will be timeless in its services and value.',
  mission:
    'To be among the prime drivers in the Nigeria Automobile Industry standards and value in all ramifications.',
  headOffice: {
    label: 'Head Office',
    address: 'Plot 750/760 Muhammadu Buhari Way, Central Business District, Abuja, Nigeria.',
    city: 'Abuja, Nigeria',
  },
  phones: [
    { display: '+234 803 703 4308', href: 'tel:+2348037034308', whatsapp: '2348037034308' },
    { display: '+234 807 722 2286', href: 'tel:+2348077222286', whatsapp: '2348077222286' },
  ],
  email: 'info@kefianoautos.co',
  officialWebsite: 'https://kefianoautos.co/',
  officialExploreUrl: 'https://kefianoautos.co/explore/',
  logoUrl: 'https://kefianoautos.co/wp-content/uploads/2019/10/Kefiano-Autos-Logo.svg',
  showroomImageUrl:
    'https://i0.wp.com/kefianoautos.co/wp-content/uploads/2019/10/Kefiano-Autos-Showroom-e1572001233801.png?fit=1920%2C752&ssl=1',
  heroShowroomBannerUrl:
    'https://i0.wp.com/kefianoautos.co/wp-content/uploads/2019/10/New-Used-Cars-Sale.jpg',
  conceptCredit:
    'Independent website redesign concept created by AutoLeadWebs. Not an official Kefiano Autos website.',
} as const;

export function buildWhatsAppUrl(message: string, phoneDigits = '2348037034308'): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
