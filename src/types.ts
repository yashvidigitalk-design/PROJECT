export type NavTab = 
  | 'Dashboard'
  | 'Product Management'
  | 'Textile Management'
  | 'Production'
  | 'Orders'
  | 'Inventory'
  | 'Warehouse'
  | 'Customers'
  | 'Billing'
  | 'Reports'
  | 'AI Features'
  | 'Settings';

export interface SalesDataPoint {
  week: string;
  actual: number | null;
  forecasted: number;
}

export interface AiRecommendation {
  id: string;
  type: 'optimization' | 'alert' | 'sustainability';
  title: string;
  description: string;
  impact: string;
  actionText: string;
}

// Product Management
export interface TrendingStyle {
  id: string;
  name: string;
  collection: string;
  confidence: number;
  image: string;
  sku: string;
  category: string;
  price: string;
  material: string;
}

export type TextileMaterial = FabricItem;

// Textile Management Sub-types
export interface FabricItem {
  id: string;
  name: string;
  composition: string;
  gsm: number;
  color?: string;
  stockMeters?: number;
  pricePerMeter?: string;
  origin: string;
  stockKg?: number;
  ecoRating?: string;
  pricePerKg?: string;
}

export interface RawMaterial {
  id: string;
  name: string;
  category: 'Fiber' | 'Yarn' | 'Dye' | 'Chemical' | 'Packaging';
  quantityKg: number;
  supplier: string;
  unitPrice: string;
  status: 'In Stock' | 'Low Stock' | 'Critical';
}

export interface Supplier {
  id: string;
  name: string;
  country: string;
  rating: number;
  materialsProvided: string;
  contactPerson: string;
  leadTimeDays: number;
}

// Production & Orders Sub-types
export interface CustomerOrder {
  id: string;
  client: string;
  items: string;
  volume: string;
  status: 'Processing' | 'In Loom' | 'Shipped' | 'Delivered';
  deliveryDate: string;
  value: string;
}

export interface BulkOrder {
  id: string;
  buyer: string;
  fabricType: string;
  quantityMeters: number;
  totalAmount: string;
  productionProgress: number;
  targetDate: string;
  status: 'Queueing' | 'Weaving' | 'Finishing' | 'Completed';
}

export interface OrderTrackingItem {
  id: string;
  orderId: string;
  currentStage: string;
  facility: string;
  estimatedArrival: string;
  carrier: string;
  trackingNumber: string;
  status: 'On Track' | 'Delayed' | 'Dispatched';
}

export interface ProductionLine {
  id: string;
  facility: string;
  location: string;
  activeLooms: number;
  totalCapacity: number;
  currentOrder: string;
  efficiency: number;
  status: 'Operating' | 'Maintenance' | 'Calibrating';
}

// Inventory & Warehouse Sub-types
export interface StockItem {
  id: string;
  sku: string;
  itemName: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  warehouseLocation: string;
}

export interface InventoryAlert {
  id: string;
  material: string;
  status: 'Critical' | 'Low' | 'Stable';
  daysLeft: number;
  currentStock: string;
  burnRate: string;
  progressPercentage: number;
  leadTimeDays: number;
  supplier: string;
}

export interface WarehouseItem {
  id: string;
  name: string;
  location: string;
  capacityUsed: number; // percentage
  totalBays: number;
  manager: string;
  temperatureControlled: boolean;
}

// Customer Management Sub-types
export interface CustomerDetail {
  id: string;
  name: string;
  hq: string;
  tier: string;
  activeContract: string;
  manager: string;
  email: string;
}

export interface PurchaseHistoryItem {
  id: string;
  customerId: string;
  customerName: string;
  orderDate: string;
  itemSummary: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Refunded';
}

export interface LoyaltyAccount {
  id: string;
  customerName: string;
  pointsBalance: number;
  tierStatus: 'Silver' | 'Gold' | 'Platinum' | 'VIP Diamond';
  discountRate: string;
  lastActivity: string;
}

// Billing Sub-types
export interface InvoiceItem {
  id: string;
  inv: string;
  client: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'In Process' | 'Overdue';
  date: string;
}

export interface PaymentItem {
  id: string;
  paymentId: string;
  invoiceRef: string;
  client: string;
  paymentMethod: 'Bank Transfer' | 'Letter of Credit' | 'Crypto' | 'Card';
  amount: string;
  paymentDate: string;
  status: 'Success' | 'Processing' | 'Failed';
}

export interface GstItem {
  id: string;
  taxPeriod: string;
  hsnCode: string;
  taxableValue: string;
  cgstAmount: string;
  sgstAmount: string;
  igstAmount: string;
  status: 'Filed' | 'Pending' | 'Draft';
}

export interface ReportRecord {
  id: string;
  reportName: string;
  category: 'Financial' | 'Inventory' | 'Production' | 'AI Forecast';
  generatedDate: string;
  format: 'PDF' | 'XLSX' | 'JSON';
  fileSize: string;
}

// AI Feature Sub-types
export interface AiPredictionItem {
  id: string;
  metric: string;
  predictedValue: string;
  confidenceScore: number;
  trend: 'Upward' | 'Downward' | 'Stable';
  timeframe: string;
  aiModel: string;
}
