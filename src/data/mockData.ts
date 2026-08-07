import { 
  SalesDataPoint, 
  AiRecommendation, 
  TrendingStyle, 
  InventoryAlert, 
  ProductionLine, 
  CustomerOrder, 
  TextileMaterial 
} from '../types';

export const salesForecastData: SalesDataPoint[] = [
  { week: 'Week 1', actual: 42, forecasted: 40 },
  { week: 'Week 2', actual: 45, forecasted: 42 },
  { week: 'Week 3', actual: 43, forecasted: 45 },
  { week: 'Week 4', actual: 48, forecasted: 50 },
  { week: 'Week 5', actual: 52, forecasted: 54 },
  { week: 'Week 6', actual: 58, forecasted: 56 },
  { week: 'Week 7', actual: 62, forecasted: 60 },
  { week: 'Week 8', actual: null, forecasted: 68 },
  { week: 'Week 9', actual: null, forecasted: 72 },
  { week: 'Week 10', actual: null, forecasted: 75 },
  { week: 'Week 11', actual: null, forecasted: 82 },
  { week: 'Week 12', actual: null, forecasted: 88 },
];

export const aiRecommendations: AiRecommendation[] = [
  {
    id: 'rec-1',
    type: 'optimization',
    title: 'Optimization Opportunity',
    description: 'Based on current lead times in Vietnam, shifting 15% of silk production to our Mumbai facility could reduce logistics costs by 8.4% without impacting delivery windows.',
    impact: '-8.4% Shipping Cost',
    actionText: 'Optimise Supply Chain'
  },
  {
    id: 'rec-2',
    type: 'alert',
    title: 'Margin Alert',
    description: 'Predicted raw material price surge for Egyptian Cotton in October. Suggesting early bulk procurement of 2,500 kg to lock in current rate.',
    impact: 'Save $14,200',
    actionText: 'Lock Procurement'
  },
  {
    id: 'rec-3',
    type: 'sustainability',
    title: 'Sustainability Index',
    description: 'Recycled polyester blend usage increased by 22% this month, lowering overall product carbon intensity to 1.8 kg CO2e/meter.',
    impact: 'ESG Compliant',
    actionText: 'View Carbon Report'
  }
];

export const trendingStyles: TrendingStyle[] = [
  {
    id: 'style-1',
    name: 'Silk Minimalist Wrap',
    collection: 'FW24 Collection',
    confidence: 94,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnmv6fhCxEqklq4jnjwop3UwWggnkNKQNcxbrACWL3U1w7gPKC-vKaYVZOV0sAHar5GL4tAv5u8qq9MO3FLxbh1dtG1TP7OH0GY0ir5Qri120_1AhL8q4jQKiUd4Tuzd3-lAgOyQdQMKSc908MXKaeZA7T71hITVJWKLQJGg8wJ3aX4lhRcewaJy0SUB-XSHmX-fHqVWiA6KIFhcCM6WqiLi3hQwWYpPfnjT0bIox4erSzsD6TnIoXLvfPCMAkB6XMOEsFbJ87Of9I',
    sku: 'SKU-SLK-904',
    category: 'Womenswear / Evening',
    price: '$480.00',
    material: '100% Mulberry Silk (22 Momme)'
  },
  {
    id: 'style-2',
    name: 'Linen Utility Jacket',
    collection: 'Sustainable Core',
    confidence: 88,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_19QQa9uCXzPcizE1ZOhaHtYjeKwhOkx4p0y2Rl8tWsWkrOZGq-SDe08dz07Xz5OgBp35yhbukIIGnSOoH-4rpUvhleN1XgCsJmw0XjAt9Ea-Cn4ORhGaY8_RzSR9ERST2y3NDXPup3C6B-qI7WkmftR5VX5CxPbKEA_TVO4wCqYMuKefOrq107aZzULpsL4JKaIV23plIhhUJ39Z7cNz1iWE6utbmk2yvnuxxJM7Fk0VSolzYsrbsYWWDv32tNidCv7cYhlK6FM5',
    sku: 'SKU-LIN-402',
    category: 'Outerwear / Tailored',
    price: '$340.00',
    material: 'Organic French Flax Linen (240 GSM)'
  },
  {
    id: 'style-3',
    name: 'Cashmere Crewneck',
    collection: 'Winter Essentials',
    confidence: 81,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_znywcpCqi2up73Gv1jrYrw3ibmNRaTjWCsuBHbx_5y0EB2MM5IAybzyoiray8lI4UmXtQTGTR9ksFhhYbN0pU1fUs4XON2FXFRG0XhUheWyPfdScOx30J3rsnx9_woTfFMcuw-7A1XAA4buhtXzetLwTpMzNg66ja51vNB8IDDEqtzfyjBCnL5-dj1fXpvIJrmvpBS4lV6Lprd02ro4JYRwdQIX_47ofYJL3tjYs-fK6rM8iH8z0_XEUvKxwIp0exeq9Qj7iGeiV',
    sku: 'SKU-CSM-108',
    category: 'Knitwear / Premium',
    price: '$590.00',
    material: 'Grade-A Mongolian Cashmere (12 Gauge)'
  }
];

export const inventoryForecasts: InventoryAlert[] = [
  {
    id: 'inv-1',
    material: 'Egyptian Cotton (Grade A)',
    status: 'Critical',
    daysLeft: 8,
    currentStock: '1,240 kg',
    burnRate: '+140 kg/day',
    progressPercentage: 15,
    leadTimeDays: 12,
    supplier: 'Nile Textile Corp (Cairo)'
  },
  {
    id: 'inv-2',
    material: 'Mulberry Silk (Black Dye)',
    status: 'Low',
    daysLeft: 14,
    currentStock: '450 kg',
    burnRate: '+32 kg/day',
    progressPercentage: 38,
    leadTimeDays: 10,
    supplier: 'Zhejiang Silk Industries (Hangzhou)'
  },
  {
    id: 'inv-3',
    material: 'Recycled Polyester Mesh',
    status: 'Stable',
    daysLeft: 42,
    currentStock: '3,800 kg',
    burnRate: '+90 kg/day',
    progressPercentage: 75,
    leadTimeDays: 5,
    supplier: 'EcoFiber Global (Rotterdam)'
  }
];

export const productionLines: ProductionLine[] = [
  {
    id: 'prod-1',
    facility: 'Mumbai Main Facility',
    location: 'India',
    activeLooms: 42,
    totalCapacity: 45,
    currentOrder: 'FW24 Silk Minimalist Wrap',
    efficiency: 94.2,
    status: 'Operating'
  },
  {
    id: 'prod-2',
    facility: 'Bình Dương Mills',
    location: 'Vietnam',
    activeLooms: 28,
    totalCapacity: 30,
    currentOrder: 'Sustainable Core Linen Utility',
    efficiency: 89.5,
    status: 'Operating'
  },
  {
    id: 'prod-3',
    facility: 'Biella Cashmere Lab',
    location: 'Italy',
    activeLooms: 12,
    totalCapacity: 15,
    currentOrder: 'Winter Cashmere Crewnecks',
    efficiency: 98.1,
    status: 'Operating'
  },
  {
    id: 'prod-4',
    facility: 'Porto Weaving Hub',
    location: 'Portugal',
    activeLooms: 18,
    totalCapacity: 20,
    currentOrder: 'Egyptian Cotton Sheeting',
    efficiency: 76.0,
    status: 'Maintenance'
  }
];

export const customerOrders: CustomerOrder[] = [
  {
    id: 'ORD-2024-8841',
    client: 'Totême Stockholm',
    items: '450 units Silk Wraps',
    volume: '$216,000',
    status: 'In Loom',
    deliveryDate: '2024-08-15',
    value: '$216,000'
  },
  {
    id: 'ORD-2024-8842',
    client: 'Khaite New York',
    items: '800 units Cashmere Sweaters',
    volume: '$472,000',
    status: 'Shipped',
    deliveryDate: '2024-08-02',
    value: '$472,000'
  },
  {
    id: 'ORD-2024-8843',
    client: 'Acne Studios',
    items: '1,200 meters French Linen',
    volume: '$128,400',
    status: 'Processing',
    deliveryDate: '2024-08-28',
    value: '$128,400'
  },
  {
    id: 'ORD-2024-8844',
    client: 'ARKET Global',
    items: '2,500 units Recycled Poly Outerwear',
    volume: '$310,000',
    status: 'Delivered',
    deliveryDate: '2024-07-18',
    value: '$310,000'
  }
];

export const textileMaterials: TextileMaterial[] = [
  {
    id: 'TEX-001',
    name: 'Mulberry Silk 22 Momme',
    composition: '100% Silk',
    gsm: 95,
    origin: 'Zhejiang, China',
    stockKg: 450,
    ecoRating: 'A',
    pricePerKg: '$112.00'
  },
  {
    id: 'TEX-002',
    name: 'Long-Staple Egyptian Cotton',
    composition: '100% Giza Cotton',
    gsm: 160,
    origin: 'Alexandria, Egypt',
    stockKg: 1240,
    ecoRating: 'A+',
    pricePerKg: '$48.50'
  },
  {
    id: 'TEX-003',
    name: 'Grade-A Mongolian Cashmere',
    composition: '100% Cashmere',
    gsm: 320,
    origin: 'Ulaanbaatar, Mongolia',
    stockKg: 620,
    ecoRating: 'A',
    pricePerKg: '$240.00'
  },
  {
    id: 'TEX-004',
    name: 'French Organic Flax Linen',
    composition: '100% Organic Linen',
    gsm: 240,
    origin: 'Normandy, France',
    stockKg: 2100,
    ecoRating: 'A+',
    pricePerKg: '$32.00'
  },
  {
    id: 'TEX-005',
    name: 'Ocean-Bound Recycled Polyester',
    composition: '100% rPET',
    gsm: 180,
    origin: 'Rotterdam, Netherlands',
    stockKg: 3800,
    ecoRating: 'A+',
    pricePerKg: '$18.20'
  }
];
