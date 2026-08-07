import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NeuralCoreView } from './components/NeuralCoreView';
import { DashboardView } from './components/DashboardView';
import { ProductManagementView } from './components/ProductManagementView';
import { TextileManagementView } from './components/TextileManagementView';
import { ProductionView } from './components/ProductionView';
import { OrdersView } from './components/OrdersView';
import { InventoryView } from './components/InventoryView';
import { WarehouseView } from './components/WarehouseView';
import { CustomersView } from './components/CustomersView';
import { BillingView } from './components/BillingView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';

import { DiagnosticModal } from './components/modals/DiagnosticModal';
import { OptimiseSupplyChainModal } from './components/modals/OptimiseSupplyChainModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { InventoryReorderModal } from './components/modals/InventoryReorderModal';
import { SearchModal } from './components/modals/SearchModal';

import {
  NavTab,
  TrendingStyle,
  FabricItem,
  RawMaterial,
  Supplier,
  ProductionLine,
  CustomerOrder,
  BulkOrder,
  OrderTrackingItem,
  StockItem,
  InventoryAlert,
  WarehouseItem,
  CustomerDetail,
  PurchaseHistoryItem,
  LoyaltyAccount,
  InvoiceItem,
  PaymentItem,
  GstItem,
  ReportRecord,
} from './types';

import {
  trendingStyles as initialProducts,
  inventoryForecasts as initialAlerts,
  productionLines as initialProduction,
  customerOrders as initialCustomerOrders,
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('Product Management');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState<boolean>(false);
  const [isOptimiseOpen, setIsOptimiseOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<TrendingStyle | null>(null);
  const [selectedInventory, setSelectedInventory] = useState<InventoryAlert | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // ---------------- STATE COLLECTIONS ----------------
  // Products
  const [products, setProducts] = useState<TrendingStyle[]>(initialProducts);

  // Textile Management
  const [fabrics, setFabrics] = useState<FabricItem[]>([
    { id: 'FAB-001', name: 'Mulberry Silk 22 Momme', composition: '100% Silk', gsm: 95, color: 'Midnight Black', stockMeters: 4500, pricePerMeter: '$28.00', origin: 'China' },
    { id: 'FAB-002', name: 'French Organic Linen', composition: '100% Organic Linen', gsm: 240, color: 'Natural Beige', stockMeters: 8200, pricePerMeter: '$16.50', origin: 'France' },
    { id: 'FAB-003', name: 'Egyptian Giza Cotton', composition: '100% Giza Cotton', gsm: 160, color: 'Optic White', stockMeters: 12000, pricePerMeter: '$12.00', origin: 'Egypt' },
  ]);

  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([
    { id: 'RAW-001', name: 'Egyptian Cotton Yarn', category: 'Yarn', quantityKg: 1240, supplier: 'Nile Textile Corp', unitPrice: '$48.50/kg', status: 'Critical' },
    { id: 'RAW-002', name: 'Mulberry Silk Thread', category: 'Fiber', quantityKg: 450, supplier: 'Zhejiang Silk', unitPrice: '$112.00/kg', status: 'Low Stock' },
    { id: 'RAW-003', name: 'Organic Indigo Dye', category: 'Dye', quantityKg: 3800, supplier: 'EcoFiber Global', unitPrice: '$18.20/kg', status: 'In Stock' },
  ]);

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 'SUP-001', name: 'Nile Textile Corp', country: 'Egypt (Cairo)', rating: 4.8, materialsProvided: 'Egyptian Cotton & Yarn', contactPerson: 'tariq@niletextile.eg', leadTimeDays: 12 },
    { id: 'SUP-002', name: 'Zhejiang Silk Industries', country: 'China (Hangzhou)', rating: 4.9, materialsProvided: 'Mulberry Silk & Organza', contactPerson: 'chen@zhejiangsilk.cn', leadTimeDays: 10 },
    { id: 'SUP-003', name: 'EcoFiber Global', country: 'Netherlands (Rotterdam)', rating: 4.7, materialsProvided: 'Recycled Polyester & Dyes', contactPerson: 'sophie@ecofiber.nl', leadTimeDays: 5 },
  ]);

  // Production Lines
  const [productionLines, setProductionLines] = useState<ProductionLine[]>(initialProduction);

  // Orders
  const [customerOrders, setCustomerOrders] = useState<CustomerOrder[]>(initialCustomerOrders);

  const [bulkOrders, setBulkOrders] = useState<BulkOrder[]>([
    { id: 'BLK-9901', buyer: 'Nordstrom Luxury Group', fabricType: 'Mulberry Silk 22 Momme', quantityMeters: 10000, totalAmount: '$280,000', productionProgress: 65, targetDate: '2024-09-15', status: 'Weaving' },
    { id: 'BLK-9902', buyer: 'Inditex Global Sourcing', fabricType: 'Organic Linen Blend', quantityMeters: 25000, totalAmount: '$412,000', productionProgress: 90, targetDate: '2024-08-30', status: 'Finishing' },
  ]);

  const [trackingItems, setTrackingItems] = useState<OrderTrackingItem[]>([
    { id: 'TRK-101', orderId: 'ORD-2024-8841', currentStage: 'Maritime Freight En Route', facility: 'Mumbai Port', estimatedArrival: '2024-08-15', carrier: 'Maersk Logistics', trackingNumber: 'MSK-88410291', status: 'On Track' },
    { id: 'TRK-102', orderId: 'ORD-2024-8842', currentStage: 'Air Cargo Dispatched', facility: 'Bình Dương Hub', estimatedArrival: '2024-08-08', carrier: 'DHL Aviation', trackingNumber: 'DHL-99201844', status: 'On Track' },
  ]);

  // Inventory & Stock
  const [stockItems, setStockItems] = useState<StockItem[]>([
    { id: 'STK-001', sku: 'SKU-SLK-904', itemName: 'Mulberry Silk Roll (100m)', category: 'Finished Fabric', quantity: 45, unit: 'rolls', reorderLevel: 10, warehouseLocation: 'Rotterdam Bay A-04' },
    { id: 'STK-002', sku: 'SKU-LIN-402', itemName: 'French Organic Linen Roll', category: 'Finished Fabric', quantity: 82, unit: 'rolls', reorderLevel: 15, warehouseLocation: 'Mumbai Bay B-12' },
    { id: 'STK-003', sku: 'SKU-CSM-108', itemName: 'Mongolian Cashmere Yarn', category: 'Raw Yarn', quantity: 620, unit: 'kg', reorderLevel: 100, warehouseLocation: 'Florence Vault C-01' },
  ]);

  const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlert[]>(initialAlerts);

  const [warehouses, setWarehouses] = useState<WarehouseItem[]>([
    { id: 'WH-01', name: 'Rotterdam Central Hub', location: 'Netherlands', capacityUsed: 82, totalBays: 120, manager: 'Lars Van Der Berg', temperatureControlled: true },
    { id: 'WH-02', name: 'Mumbai Express Hub #4', location: 'India', capacityUsed: 91, totalBays: 200, manager: 'Rajesh Sharma', temperatureControlled: false },
    { id: 'WH-03', name: 'Florence Luxury Textile Vault', location: 'Italy', capacityUsed: 64, totalBays: 80, manager: 'Matteo Rossi', temperatureControlled: true },
  ]);

  // Customer Management
  const [customers, setCustomers] = useState<CustomerDetail[]>([
    { id: 'CUST-01', name: 'Totême Stockholm', hq: 'Stockholm, Sweden', tier: 'Tier 1 Luxury', activeContract: '$840,000 / yr', manager: 'Sofia Lindqvist', email: 'orders@toteme-studio.com' },
    { id: 'CUST-02', name: 'Khaite New York', hq: 'New York, USA', tier: 'Tier 1 Luxury', activeContract: '$1,200,000 / yr', manager: 'Marcus Vance', email: 'sourcing@khaite.com' },
    { id: 'CUST-03', name: 'Acne Studios', hq: 'Stockholm, Sweden', tier: 'Tier 2 Premium', activeContract: '$520,000 / yr', manager: 'Astrid Nordin', email: 'textile@acnestudios.com' },
    { id: 'CUST-04', name: 'ARKET Global', hq: 'London, UK', tier: 'Tier 2 Commercial', activeContract: '$950,000 / yr', manager: 'Edward Sterling', email: 'b2b@arket.com' },
  ]);

  const [purchaseHistory, setPurchaseHistory] = useState<PurchaseHistoryItem[]>([
    { id: 'PUR-801', customerId: 'CUST-01', customerName: 'Totême Stockholm', orderDate: '2024-07-15', itemSummary: '450 units Silk Wraps', amount: '$216,000', status: 'Completed' },
    { id: 'PUR-802', customerId: 'CUST-02', customerName: 'Khaite New York', orderDate: '2024-07-28', itemSummary: '800 units Cashmere Sweaters', amount: '$472,000', status: 'Completed' },
  ]);

  const [loyaltyAccounts, setLoyaltyAccounts] = useState<LoyaltyAccount[]>([
    { id: 'LOY-01', customerName: 'Totême Stockholm', pointsBalance: 48500, tierStatus: 'VIP Diamond', discountRate: '15%', lastActivity: '2024-08-01' },
    { id: 'LOY-02', customerName: 'Khaite New York', pointsBalance: 82000, tierStatus: 'VIP Diamond', discountRate: '18%', lastActivity: '2024-08-04' },
    { id: 'LOY-03', customerName: 'Acne Studios', pointsBalance: 24000, tierStatus: 'Platinum', discountRate: '12%', lastActivity: '2024-07-29' },
  ]);

  // Billing
  const [invoices, setInvoices] = useState<InvoiceItem[]>([
    { id: 'INV-1', inv: 'INV-2024-001', client: 'Totême Stockholm', amount: '$216,000.00', status: 'Paid', date: '2024-07-15' },
    { id: 'INV-2', inv: 'INV-2024-002', client: 'Khaite New York', amount: '$472,000.00', status: 'Pending', date: '2024-07-28' },
    { id: 'INV-3', inv: 'INV-2024-003', client: 'Acne Studios', amount: '$128,400.00', status: 'In Process', date: '2024-08-05' },
    { id: 'INV-4', inv: 'INV-2024-004', client: 'Nile Textile Corp', amount: '$68,200.00', status: 'Paid', date: '2024-07-20' },
  ]);

  const [payments, setPayments] = useState<PaymentItem[]>([
    { id: 'PAY-101', paymentId: 'PAY-884101', invoiceRef: 'INV-2024-001', client: 'Totême Stockholm', paymentMethod: 'Bank Transfer', amount: '$216,000.00', paymentDate: '2024-07-15', status: 'Success' },
    { id: 'PAY-102', paymentId: 'PAY-884102', invoiceRef: 'INV-2024-004', client: 'Nile Textile Corp', paymentMethod: 'Letter of Credit', amount: '$68,200.00', paymentDate: '2024-07-20', status: 'Success' },
  ]);

  const [gstItems, setGstItems] = useState<GstItem[]>([
    { id: 'GST-01', taxPeriod: 'July 2024', hsnCode: 'HSN-5208 (Woven Cotton)', taxableValue: '$1,840,000.00', cgstAmount: '$46,000.00', sgstAmount: '$46,000.00', igstAmount: '$92,000.00', status: 'Filed' },
    { id: 'GST-02', taxPeriod: 'August 2024', hsnCode: 'HSN-5007 (Silk Fabric)', taxableValue: '$1,200,000.00', cgstAmount: '$30,000.00', sgstAmount: '$30,000.00', igstAmount: '$60,000.00', status: 'Draft' },
  ]);

  const [reports, setReports] = useState<ReportRecord[]>([
    { id: 'REP-01', reportName: 'Q2 2024 Financial Ledger & Profitability', category: 'Financial', generatedDate: '2024-07-30', format: 'PDF', fileSize: '4.2 MB' },
    { id: 'REP-02', reportName: 'Global Loom Capacity & Maintenance Audit', category: 'Production', generatedDate: '2024-08-01', format: 'XLSX', fileSize: '1.8 MB' },
  ]);

  // Keyboard shortcut Cmd+K search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // ---------------- CRUD HANDLERS ----------------
  // Products CRUD
  const handleAddProduct = (item: Omit<TrendingStyle, 'id'>) => {
    const newProduct: TrendingStyle = { id: `style-${Date.now()}`, ...item };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Product "${item.name}" created successfully!`);
  };

  const handleEditProduct = (item: TrendingStyle) => {
    setProducts((prev) => prev.map((p) => (p.id === item.id ? item : p)));
    showToast(`Product "${item.name}" updated!`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Product deleted successfully.`);
  };

  // Fabric CRUD
  const handleAddFabric = (item: Omit<FabricItem, 'id'>) => {
    const newItem: FabricItem = { id: `FAB-${Date.now().toString().slice(-3)}`, ...item };
    setFabrics((prev) => [newItem, ...prev]);
    showToast(`Fabric "${item.name}" logged!`);
  };
  const handleEditFabric = (item: FabricItem) => {
    setFabrics((prev) => prev.map((f) => (f.id === item.id ? item : f)));
    showToast(`Fabric "${item.name}" updated!`);
  };
  const handleDeleteFabric = (id: string) => {
    setFabrics((prev) => prev.filter((f) => f.id !== id));
    showToast(`Fabric entry removed.`);
  };

  // Raw Material CRUD
  const handleAddRawMaterial = (item: Omit<RawMaterial, 'id'>) => {
    const newItem: RawMaterial = { id: `RAW-${Date.now().toString().slice(-3)}`, ...item };
    setRawMaterials((prev) => [newItem, ...prev]);
    showToast(`Raw material "${item.name}" added!`);
  };
  const handleEditRawMaterial = (item: RawMaterial) => {
    setRawMaterials((prev) => prev.map((rm) => (rm.id === item.id ? item : rm)));
    showToast(`Raw material updated!`);
  };
  const handleDeleteRawMaterial = (id: string) => {
    setRawMaterials((prev) => prev.filter((rm) => rm.id !== id));
    showToast(`Raw material entry deleted.`);
  };

  // Supplier CRUD
  const handleAddSupplier = (item: Omit<Supplier, 'id'>) => {
    const newItem: Supplier = { id: `SUP-${Date.now().toString().slice(-3)}`, ...item };
    setSuppliers((prev) => [newItem, ...prev]);
    showToast(`Supplier "${item.name}" registered!`);
  };
  const handleEditSupplier = (item: Supplier) => {
    setSuppliers((prev) => prev.map((s) => (s.id === item.id ? item : s)));
    showToast(`Supplier profile updated!`);
  };
  const handleDeleteSupplier = (id: string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
    showToast(`Supplier removed.`);
  };

  // Render view
  const renderActiveView = () => {
    switch (activeTab) {
      case 'AI Features':
        return (
          <NeuralCoreView
            onRunDiagnostic={() => setIsDiagnosticOpen(true)}
            onOptimiseSupplyChain={() => setIsOptimiseOpen(true)}
            onSelectProduct={(product) => setSelectedProduct(product)}
            onSelectInventory={(alert) => setSelectedInventory(alert)}
            onViewCatalog={() => setActiveTab('Product Management')}
          />
        );
      case 'Dashboard':
        return <DashboardView onNavigate={(tab) => setActiveTab(tab)} />;
      case 'Product Management':
        return (
          <ProductManagementView
            products={products}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        );
      case 'Textile Management':
        return (
          <TextileManagementView
            fabrics={fabrics}
            rawMaterials={rawMaterials}
            suppliers={suppliers}
            onAddFabric={handleAddFabric}
            onEditFabric={handleEditFabric}
            onDeleteFabric={handleDeleteFabric}
            onAddRawMaterial={handleAddRawMaterial}
            onEditRawMaterial={handleEditRawMaterial}
            onDeleteRawMaterial={handleDeleteRawMaterial}
            onAddSupplier={handleAddSupplier}
            onEditSupplier={handleEditSupplier}
            onDeleteSupplier={handleDeleteSupplier}
          />
        );
      case 'Production':
        return (
          <ProductionView
            productionLines={productionLines}
            onAddLine={(p) => {
              const newLine = { id: `prod-${Date.now()}`, ...p };
              setProductionLines((prev) => [newLine, ...prev]);
              showToast(`Production line "${p.facility}" added!`);
            }}
            onEditLine={(p) => {
              setProductionLines((prev) => prev.map((l) => (l.id === p.id ? p : l)));
              showToast(`Production facility updated!`);
            }}
            onDeleteLine={(id) => {
              setProductionLines((prev) => prev.filter((l) => l.id !== id));
              showToast(`Production line deleted.`);
            }}
          />
        );
      case 'Orders':
        return (
          <OrdersView
            customerOrders={customerOrders}
            bulkOrders={bulkOrders}
            trackingItems={trackingItems}
            onAddCustomerOrder={(o) => {
              const newItem = { id: `ORD-${Date.now().toString().slice(-4)}`, ...o };
              setCustomerOrders((prev) => [newItem, ...prev]);
              showToast(`Customer order created!`);
            }}
            onEditCustomerOrder={(o) => {
              setCustomerOrders((prev) => prev.map((item) => (item.id === o.id ? o : item)));
              showToast(`Order updated!`);
            }}
            onDeleteCustomerOrder={(id) => {
              setCustomerOrders((prev) => prev.filter((o) => o.id !== id));
              showToast(`Order deleted.`);
            }}
            onAddBulkOrder={(b) => {
              const newItem = { id: `BLK-${Date.now().toString().slice(-4)}`, ...b };
              setBulkOrders((prev) => [newItem, ...prev]);
              showToast(`Bulk order logged!`);
            }}
            onEditBulkOrder={(b) => {
              setBulkOrders((prev) => prev.map((item) => (item.id === b.id ? b : item)));
              showToast(`Bulk order updated!`);
            }}
            onDeleteBulkOrder={(id) => {
              setBulkOrders((prev) => prev.filter((b) => b.id !== id));
              showToast(`Bulk order deleted.`);
            }}
            onAddTracking={(t) => {
              const newItem = { id: `TRK-${Date.now().toString().slice(-3)}`, ...t };
              setTrackingItems((prev) => [newItem, ...prev]);
              showToast(`Tracking entry added!`);
            }}
            onEditTracking={(t) => {
              setTrackingItems((prev) => prev.map((item) => (item.id === t.id ? t : item)));
              showToast(`Tracking status updated!`);
            }}
            onDeleteTracking={(id) => {
              setTrackingItems((prev) => prev.filter((t) => t.id !== id));
              showToast(`Tracking entry deleted.`);
            }}
          />
        );
      case 'Inventory':
        return (
          <InventoryView
            stockItems={stockItems}
            inventoryAlerts={inventoryAlerts}
            warehouses={warehouses}
            onAddStock={(s) => {
              const newItem = { id: `STK-${Date.now().toString().slice(-3)}`, ...s };
              setStockItems((prev) => [newItem, ...prev]);
              showToast(`Stock item "${s.itemName}" added!`);
            }}
            onEditStock={(s) => {
              setStockItems((prev) => prev.map((item) => (item.id === s.id ? s : item)));
              showToast(`Stock updated!`);
            }}
            onDeleteStock={(id) => {
              setStockItems((prev) => prev.filter((s) => s.id !== id));
              showToast(`Stock item removed.`);
            }}
            onAddAlert={(a) => {
              const newItem = { id: `inv-${Date.now()}`, ...a };
              setInventoryAlerts((prev) => [newItem, ...prev]);
              showToast(`Inventory alert added!`);
            }}
            onEditAlert={(a) => {
              setInventoryAlerts((prev) => prev.map((item) => (item.id === a.id ? a : item)));
              showToast(`Alert updated!`);
            }}
            onDeleteAlert={(id) => {
              setInventoryAlerts((prev) => prev.filter((a) => a.id !== id));
              showToast(`Alert removed.`);
            }}
            onAddWarehouse={(w) => {
              const newItem = { id: `WH-${Date.now().toString().slice(-2)}`, ...w };
              setWarehouses((prev) => [newItem, ...prev]);
              showToast(`Warehouse facility added!`);
            }}
            onEditWarehouse={(w) => {
              setWarehouses((prev) => prev.map((item) => (item.id === w.id ? w : item)));
              showToast(`Warehouse profile updated!`);
            }}
            onDeleteWarehouse={(id) => {
              setWarehouses((prev) => prev.filter((w) => w.id !== id));
              showToast(`Warehouse deleted.`);
            }}
            onSelectInventory={(inv) => setSelectedInventory(inv)}
          />
        );
      case 'Warehouse':
        return <WarehouseView />;
      case 'Customers':
        return (
          <CustomersView
            customers={customers}
            purchaseHistory={purchaseHistory}
            loyaltyAccounts={loyaltyAccounts}
            onAddCustomer={(c) => {
              const newItem = { id: `CUST-${Date.now().toString().slice(-2)}`, ...c };
              setCustomers((prev) => [newItem, ...prev]);
              showToast(`Customer account "${c.name}" created!`);
            }}
            onEditCustomer={(c) => {
              setCustomers((prev) => prev.map((item) => (item.id === c.id ? c : item)));
              showToast(`Customer updated!`);
            }}
            onDeleteCustomer={(id) => {
              setCustomers((prev) => prev.filter((c) => c.id !== id));
              showToast(`Customer account deleted.`);
            }}
            onAddPurchase={(p) => {
              const newItem = { id: `PUR-${Date.now().toString().slice(-3)}`, ...p };
              setPurchaseHistory((prev) => [newItem, ...prev]);
              showToast(`Purchase logged!`);
            }}
            onEditPurchase={(p) => {
              setPurchaseHistory((prev) => prev.map((item) => (item.id === p.id ? p : item)));
              showToast(`Purchase history updated!`);
            }}
            onDeletePurchase={(id) => {
              setPurchaseHistory((prev) => prev.filter((p) => p.id !== id));
              showToast(`Purchase entry deleted.`);
            }}
            onAddLoyalty={(l) => {
              const newItem = { id: `LOY-${Date.now().toString().slice(-2)}`, ...l };
              setLoyaltyAccounts((prev) => [newItem, ...prev]);
              showToast(`Loyalty account initialized!`);
            }}
            onEditLoyalty={(l) => {
              setLoyaltyAccounts((prev) => prev.map((item) => (item.id === l.id ? l : item)));
              showToast(`Loyalty account updated!`);
            }}
            onDeleteLoyalty={(id) => {
              setLoyaltyAccounts((prev) => prev.filter((l) => l.id !== id));
              showToast(`Loyalty record deleted.`);
            }}
          />
        );
      case 'Billing':
        return (
          <BillingView
            invoices={invoices}
            payments={payments}
            gstItems={gstItems}
            reports={reports}
            onAddInvoice={(i) => {
              const newItem = { id: `INV-${Date.now().toString().slice(-3)}`, ...i };
              setInvoices((prev) => [newItem, ...prev]);
              showToast(`Invoice "${i.inv}" generated!`);
            }}
            onEditInvoice={(i) => {
              setInvoices((prev) => prev.map((item) => (item.id === i.id ? i : item)));
              showToast(`Invoice updated!`);
            }}
            onDeleteInvoice={(id) => {
              setInvoices((prev) => prev.filter((i) => i.id !== id));
              showToast(`Invoice deleted.`);
            }}
            onAddPayment={(p) => {
              const newItem = { id: `PAY-${Date.now().toString().slice(-3)}`, ...p };
              setPayments((prev) => [newItem, ...prev]);
              showToast(`Payment receipt logged!`);
            }}
            onEditPayment={(p) => {
              setPayments((prev) => prev.map((item) => (item.id === p.id ? p : item)));
              showToast(`Payment updated!`);
            }}
            onDeletePayment={(id) => {
              setPayments((prev) => prev.filter((p) => p.id !== id));
              showToast(`Payment deleted.`);
            }}
            onAddGst={(g) => {
              const newItem = { id: `GST-${Date.now().toString().slice(-2)}`, ...g };
              setGstItems((prev) => [newItem, ...prev]);
              showToast(`GST filing draft created!`);
            }}
            onEditGst={(g) => {
              setGstItems((prev) => prev.map((item) => (item.id === g.id ? g : item)));
              showToast(`GST record updated!`);
            }}
            onDeleteGst={(id) => {
              setGstItems((prev) => prev.filter((g) => g.id !== id));
              showToast(`GST entry deleted.`);
            }}
            onAddReport={(r) => {
              const newItem = { id: `REP-${Date.now().toString().slice(-2)}`, ...r };
              setReports((prev) => [newItem, ...prev]);
              showToast(`Report "${r.reportName}" generated!`);
            }}
            onEditReport={(r) => {
              setReports((prev) => prev.map((item) => (item.id === r.id ? r : item)));
              showToast(`Report record updated!`);
            }}
            onDeleteReport={(id) => {
              setReports((prev) => prev.filter((r) => r.id !== id));
              showToast(`Report deleted.`);
            }}
          />
        );
      case 'Reports':
        return <ReportsView />;
      case 'Settings':
        return <SettingsView />;
      default:
        return (
          <ProductManagementView
            products={products}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#eff1f4] flex flex-col font-body dark">
      {/* Fixed Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col">
        {/* Sticky Top Header */}
        <Header
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
          unreadCount={2}
        />

        {/* Notifications Slide-over Popover */}
        {isNotificationsOpen && (
          <div className="fixed top-16 right-8 w-80 bg-[#191d28] rounded-2xl border border-slate-800 shadow-2xl p-4 z-50 space-y-3 animate-fade-in font-mono-geist">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h4 className="font-display font-bold text-sm text-white flex items-center space-x-1.5">
                <span className="material-symbols-outlined text-base text-[#68fadd]">notifications</span>
                <span>Supply Chain Alerts</span>
              </h4>
              <button
                onClick={() => setIsNotificationsOpen(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-[#93000a]/30 rounded-lg border-l-2 border-[#ffb4ab]">
                <p className="font-bold text-[#ffb4ab]">Egyptian Cotton Stock Low</p>
                <p className="text-[10px] text-slate-300">8 days remaining at current burn rate (+140kg/day).</p>
              </div>
              <div className="p-2.5 bg-[#68fadd]/20 rounded-lg border-l-2 border-[#68fadd]">
                <p className="font-bold text-[#68fadd]">Mumbai Capacity Ready</p>
                <p className="text-[10px] text-slate-300">15% silk batch transfer ready for execution.</p>
              </div>
            </div>
          </div>
        )}

        {/* Main View Area */}
        <main className="ml-72 flex-1">
          {renderActiveView()}
        </main>
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#161a26] text-white px-5 py-3 rounded-xl shadow-2xl font-mono-geist text-xs font-bold flex items-center space-x-2 border border-[#68fadd] animate-bounce">
          <span className="material-symbols-outlined text-base text-[#68fadd]">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals */}
      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
      />

      <OptimiseSupplyChainModal
        isOpen={isOptimiseOpen}
        onClose={() => setIsOptimiseOpen(false)}
        onApplyOptimization={() => {
          showToast('Supply chain optimization applied across Mumbai & Vietnam looms!');
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <InventoryReorderModal
        alert={selectedInventory}
        onClose={() => setSelectedInventory(null)}
        onConfirmOrder={(qty) => {
          showToast(`Purchase order issued for ${qty} kg of ${selectedInventory?.material}!`);
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}
