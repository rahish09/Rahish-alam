import { Material, LogisticsHub } from './types';

export const MATERIALS: Material[] = [
  {
    id: 'cotton-premium',
    name: 'Premium Combed Cotton',
    gsm: 140,
    pricePerMeter: 150.0,
    moq: 100,
    composition: '100% Giza Long-Staple Cotton',
    description: 'Super-combed, bio-washed, highly breathable fabric with an ultra-smooth finish. Best for fashion wear & premium everyday garments.',
    tag: 'Best Seller',
    colorHex: '#F0E6D2',
    image: 'https://images.unsplash.com/photo-1594913785162-e678574d3fc2?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'linen-organic',
    name: 'Organic Linen Blend',
    gsm: 180,
    pricePerMeter: 290.0,
    moq: 80,
    composition: '65% Belgian Flax, 35% Organic Cotton',
    description: 'Crisp hand feel, exquisite natural slub texture, and incredible breathability. Naturally antimicrobial and highly sustainable.',
    tag: 'Sustainable',
    colorHex: '#D2C1B1',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'duck-canvas',
    name: 'Reinforced Duck Canvas',
    gsm: 280,
    pricePerMeter: 195.0,
    moq: 150,
    composition: '100% Unbleached Heavy Cotton Canvas',
    description: 'Tightly woven heavy-duty structural canvas. Exceptional puncture resistance, ideal for accessories, workwear, and thick aprons.',
    tag: 'Industrial Grade',
    colorHex: '#C5B59E',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'silk-georgette',
    name: 'Mulberry Silk Georgette',
    gsm: 65,
    pricePerMeter: 520.0,
    moq: 50,
    composition: '100% Grade 6A Pure Mulberry Silk',
    description: 'Fluid drape with a subtle, elegant crinkle texture. Ultra-light, semi-sheer premium luxury fabric woven from high-twist silk yarns.',
    tag: 'Luxury',
    colorHex: '#ECE0FF',
    image: 'https://images.unsplash.com/photo-1517524008436-138b320a7b6e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'recycled-poly',
    name: 'Technical Repreve® Polyester',
    gsm: 120,
    pricePerMeter: 110.0,
    moq: 200,
    composition: '100% Recycled PET Ocean Plastic',
    description: 'High-performance athletic knit featuring moisture-wicking technology and GRS global recycled standard certification.',
    tag: 'Eco Tech',
    colorHex: '#D1E8E2',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=400',
  },
];

export const REGIONAL_HUBS: LogisticsHub[] = [
  {
    id: 'ludhiana',
    name: 'Ludhiana Industrial Hub (Punjab)',
    state: 'Punjab',
    coordinates: 'Lat: 30.9010, Lng: 75.8573',
    approach: 'Wide Road (Heavy Truck & Container Accessible)',
    isHeavyAccessible: true,
    freightCost: 3500.0,
  },
  {
    id: 'tirupur',
    name: 'Tirupur Knitwear Cluster (Tamil Nadu)',
    state: 'Tamil Nadu',
    coordinates: 'Lat: 11.1085, Lng: 77.3411',
    approach: 'Express Highway Connection (Full Container Load Compliant)',
    isHeavyAccessible: true,
    freightCost: 4500.0,
  },
  {
    id: 'surat',
    name: 'Surat Textile GIDC (Gujarat)',
    state: 'Gujarat',
    coordinates: 'Lat: 21.1702, Lng: 72.8311',
    approach: 'Highly Congested Area (Schedule Night Unloading Only)',
    isHeavyAccessible: true,
    freightCost: 3800.0,
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad Naroda Zone (Gujarat)',
    state: 'Gujarat',
    coordinates: 'Lat: 23.0225, Lng: 72.5714',
    approach: 'Standard Industrial Sector Link (All Cargo Vehicles Allowed)',
    isHeavyAccessible: true,
    freightCost: 3600.0,
  },
];

export const PRESET_PRINTS = [
  {
    id: 'print1',
    name: 'Indigo Block Print (Traditional)',
    color: '#1E3A8A',
    svgType: 'indigo-block',
    desc: 'Artisanal indigo floral dabu style pattern'
  },
  {
    id: 'print2',
    name: 'Minimalist Charcoal Grid',
    color: '#374151',
    svgType: 'charcoal-grid',
    desc: 'Symmetry grids for structured clean uniform look'
  },
  {
    id: 'print3',
    name: 'Warm Sunset Terrazzo',
    color: '#D97706',
    svgType: 'sunset-terrazzo',
    desc: 'Playful organic stone flecks for unique resort-wear'
  },
  {
    id: 'print4',
    name: 'Monochrome Floral Outline',
    color: '#0F172A',
    svgType: 'floral-outline',
    desc: 'Dainty romantic botanical outline graphics'
  }
];
