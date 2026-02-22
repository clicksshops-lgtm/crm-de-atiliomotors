import { Vehicle, MotosanGroup, Raffle } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Corolla Cross',
    version: 'XEI 2.0 CVT',
    year: 2023,
    price: 28500,
    km: 15000,
    fuel: 'Nafta',
    transmission: 'Automática',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_qPzAPtQS8PMkC-oYFx753sK8OoUOWQqEyW-BKDD6bqqOx4z4uL9zAh109GrdXViqBXJANTIKKWv0u__MwT_kfoNJG11FlUTe4uV4aRumipbEfJj90YixmTCnrnkyQVYGY0_F7cQtOpgvFlNMbdji8LcupWiYukqbOy__LdAO_OmkY4GQuXRThTvFW6lo25VJ9dC0Vcywak4cH-8dVJWKbmGubOTaozcqn0ZUoqS4FepQIIR7KtbADudQgnLV-Jm2ERJE9eqGdGl4',
    type: 'suv',
    featured: true
  },
  {
    id: '2',
    make: 'Ducati',
    model: 'Scrambler',
    version: 'Icon Dark 800cc',
    year: 2024,
    price: 14200,
    km: 0,
    fuel: 'Nafta',
    transmission: 'Manual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHnWdIY3tX8nG-me321pQkiPbilhYZStHysdZ_0q5mN8okGVSiPj3MSgWFM_qLTdSnkkiZ6-_uTrOWIgW4fffPqIJclKAcMziLEfpZ0IfLjnx_Wxa48qbb37J7rnHIaM2AY9QO0glSHtwCBQLH8DE6HvAWdzU61x7ivrTe1FFz6lc9ZONz5RnNy9B557FTWpvlb_eDH-5o4lAtasw7gDr3xxjvpeAalrwPPZJ5dArmfGhVWpEURMmDLhWTXT8s3jlPirFuwp-o39CY',
    type: 'moto',
    featured: true
  },
  {
    id: '3',
    make: 'Ford',
    model: 'Ranger',
    version: 'Raptor 4x4 Diesel',
    year: 2022,
    price: 52000,
    km: 42000,
    fuel: 'Diesel',
    transmission: 'Automática',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcLz2eUJ2rXWGjmeQS1kEKUwvdr6QdlIt5VmgDD42sJdzxJfV6QnwNUwPSmC0MKuO4z5aWIeXhNFAFlrb5JMSz6G2rD_y-rf2xtbUV6Ael7nP4J9nCcZwM5pIZDwkTNCetM8mKGA4d-o520WiaAF7Ehm55XCxJPArEL6rMFY2jn2RSYHDbDtFC8SHN6fUvBj0X6qUaJD-3FgHXqbPMrMQFC4IQIa7he6lderI1z752fF7whIQ0GL1ZjjcVpul852xDVF3Fguju5mh3',
    type: 'pickup',
    featured: true
  }
];

export const MOTOSAN_GROUPS: MotosanGroup[] = [
  {
    id: 'm1',
    name: 'MT-03 Dark Side',
    model: 'MT-03',
    specs: '321cc • Bicilíndrica • Naked',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwsxjkFjDn0_XE3p0J55tCUQqAeYL9TfunYCefboXLjYPzaVyUBkdzjnAPHgNo7YSPQYjfwJSOVUhs2eO0HwbaOCaH280wUu4TYo_Mm2nFzMB9BPBF8lBg1g1GA6fb9bPhihKcIyYY-L9W68Jo6sDCnec2vAn1YHkdfTwp1LZRtuCtsKC5HHRgDBSTYRoc4gAT71DKEpcj5TnszMkpzRpmxViCTDBKXocmsymcizrqhEDdkSQFQVmzyPyzEdmxGgZb4RonLJ1FNPKi',
    brand: 'Yamaha',
    members: 6,
    maxMembers: 10,
    monthlyFee: 185000
  },
  {
    id: 'm2',
    name: 'CB 250 Twister',
    model: 'CB 250',
    specs: '250cc • Monocilíndrica • Street',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQWUarodfeLSi6ds8zNrp5YEa-NvE-6kMt7GZOX-G_Q7bXiYuMKdNY6-QIH9w7zg6STrxa0ztDyDJFSNCadPBrSdhL_KQ6eNA7BZIKNw-0eC5QuHJLhGMuSKehZ7Zi2JX3tTEtwhUq1UES4tnbPeuEK9IGbfRgaIoNCSzlerPDUkY_l8ejyuFt_j4vXr5pU_yw19TN3qUeaILeqGdYNpiyeZWBzOC7ckpd3CkqH5JB7dXumBW0HaOcFvn--Drxm2Y31voo5J3jlnkS',
    brand: 'Honda',
    members: 8,
    maxMembers: 10,
    monthlyFee: 142000
  }
];

export const RAFFLES: Raffle[] = [
  {
    id: 'r1',
    title: 'Yamaha MT-07 2024',
    description: 'Minimalismo oscuro. Potencia pura. La reina de la noche.',
    pricePerTicket: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJMOB1H9zb1olbwDMKfHMozPh_m4uzUVzUrVRNuQ-Uidi-KBrWyvDZ8auv_6P06D_4ppegDMR1EOsGETTdwOdp6Wux9lG4UyIavD1hN4HhN3WTQMBndlVDJbiR7pif73gJylDoNC-qjMh3H5Rq-jx_VlhJBvarhzpm1moiaPlNgjx00qRbdV6dU7kVW2LKvWAZu5yR8S-Sv4GW2hQyl8pxJZT8n7wHyS7Njp-tJLUwAIl4XT2xDOZr4HZ1uXiasSTtTl2QEVHREftD',
    endsAt: '2026-03-01T00:00:00Z',
    totalTickets: 1000,
    soldTickets: 450
  }
];
