import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import {
  VehicleImplementItem,
  InventoryCategory,
  InventoryProduct,
  ProductType,
  ProductVariant,
  StockMovement,
  InventoryMetrics,
  FixedAsset,
  AssetCategory,
  AssetStatus,
  AssetMaintenance,
  AssetAssignment,
  AssetHistoryEvent,
  ProductPurchase,
  ClientInstallation,
  PersonnelAssignment,
  ProductItemUnit,
  ProductTraceabilitySummary,
} from "./inventory.types";

const DEFAULT_CATEGORIES: Omit<InventoryCategory, "tenantId" | "createdAt" | "updatedAt">[] = [
  { id: "cat-fibra", name: "Cables & Fibra Óptica", description: "Bobinas, drops, pigtails y patch cords", color: "#2563eb" },
  { id: "cat-activos", name: "Equipos Activos & ONUs", description: "Routers, ONUs XPON, switches y OLTs", color: "#059669" },
  { id: "cat-pasivos", name: "Ferretería & Pasivos", description: "Splitters, cajas NAP, mangas y conectores", color: "#7c3aed" },
  { id: "cat-epp", name: "EPP & Seguridad Industrial", description: "Equipos de protección personal para técnicos", color: "#d97706" },
  { id: "cat-herramientas", name: "Herramientas & Medición", description: "Fusionadoras, OTDR, power meters y peladoras", color: "#0891b2" },
];

const DEFAULT_PRODUCTS: Omit<InventoryProduct, "tenantId" | "createdAt" | "updatedAt">[] = [
  // 1. PRODUCTO SIMPLE
  {
    id: 101,
    type: "simple",
    name: "Router Wi-Fi 6 Gigabit Dual Band AX1800",
    alternativeNames: ["Router AX1800", "Módem WiFi 6 Residencial", "AP Gigabit Dual Band"],
    categoryId: "cat-activos",
    categoryName: "Equipos Activos & ONUs",
    sku: "EQ-RTR-AX1800",
    barcode: "775981029384",
    batchNumber: "LOTE-2026-08A",
    entryDate: "2026-08-15T09:30:00Z",
    barcodePrinted: true,
    barcodePrintedAt: "2026-08-15T10:00:00Z",
    baseCost: 125.0,
    salePrice: 165.0,
    stock: 42,
    stockMin: 10,
    stockCritical: 3,
    images: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=600&q=80",
    ],
    description: "Router de alto rendimiento para abonados FTTH con soporte EasyMesh y 4 puertos Gigabit Ethernet.",
    location: "Estante A-02",
    status: "optimal",
  },
  // 2. PRODUCTO A GRANEL (Bulk)
  {
    id: 102,
    type: "bulk",
    name: "Cable de Fibra Óptica Drop FTTH 1 Hilo G657A2",
    alternativeNames: ["Cable Drop 1H", "Fibra Drop Exterior Negro", "Drop Flat 1 Core"],
    categoryId: "cat-fibra",
    categoryName: "Cables & Fibra Óptica",
    sku: "FBR-DROP-1H-MTR",
    unitOfMeasure: "Metros (m)",
    unitSku: "FBR-DROP-MTR",
    batchNumber: "LOTE-2026-09B",
    entryDate: "2026-09-02T14:15:00Z",
    barcodePrinted: false,
    allowDecimals: true,
    baseCost: 0.38,
    salePrice: 0.65,
    stock: 3500,
    stockMin: 800,
    stockCritical: 250,
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    ],
    description: "Cable de acometida exterior con mensajero de acero galvanizado y protección UV.",
    location: "Pasillo Central - Bobinas 04",
    status: "optimal",
  },
  // 3. PRODUCTO EPP (Equipos de Protección Personal con variantes y costos distintos)
  {
    id: 103,
    type: "epp",
    name: "Casco Dieléctrico con Barbiquejo de Seguridad",
    alternativeNames: ["Casco Liniero Alturas", "Casco Protección Dieléctrica Clase E", "Casco de Faena"],
    categoryId: "cat-epp",
    categoryName: "EPP & Seguridad Industrial",
    sku: "EPP-CSK-GEN",
    batchNumber: "LOTE-2026-07C",
    entryDate: "2026-07-20T11:00:00Z",
    barcodePrinted: true,
    barcodePrintedAt: "2026-07-20T11:45:00Z",
    baseCost: 48.0,
    salePrice: 65.0,
    stock: 38,
    stockMin: 12,
    stockCritical: 4,
    hasDifferentCostPerVariant: true,
    variants: [
      {
        id: "var-1",
        name: "Blanco / Talla Estándar (Liniero)",
        sku: "EPP-CSK-BL",
        quantity: 14,
        costPrice: 48.0,
        salePrice: 65.0,
      },
      {
        id: "var-2",
        name: "Azul Eléctrico / Talla Estándar (Técnico)",
        sku: "EPP-CSK-AZ",
        quantity: 12,
        costPrice: 50.0,
        salePrice: 68.0,
      },
      {
        id: "var-3",
        name: "Amarillo Alta Visibilidad c/ Barbiquejo 4 Puntas",
        sku: "EPP-CSK-AM-BAR",
        quantity: 12,
        costPrice: 56.0,
        salePrice: 75.0,
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    ],
    description: "Casco certificado ANSI Z89.1 Clase E para trabajos en postes y líneas eléctricas.",
    location: "Armario de Seguridad EPP-01",
    status: "optimal",
  },
  // 4. PRODUCTO EN STOCK CRÍTICO
  {
    id: 104,
    type: "simple",
    name: "Conector Rápido SC/APC Monomodo Ensamblado Manual",
    alternativeNames: ["Fast Connector SC/APC", "Conector Verde Fibra", "Conector Mecánico FTTH"],
    categoryId: "cat-pasivos",
    categoryName: "Ferretería & Pasivos",
    sku: "PAS-CON-SCAPC",
    batchNumber: "LOTE-2026-09C",
    entryDate: "2026-09-10T16:20:00Z",
    barcodePrinted: false,
    baseCost: 0.85,
    salePrice: 1.5,
    stock: 8,
    stockMin: 50,
    stockCritical: 15,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    ],
    description: "Conector pre-pulido para terminación rápida en rosetas de cliente sin fusionadora.",
    location: "Cajón B-12",
    status: "critical",
  },
];

// ACTIVOS FIJOS INICIALES (Vehículo, Tecnología, Mobiliario)
const DEFAULT_ASSETS: Omit<FixedAsset, "tenantId" | "createdAt" | "updatedAt">[] = [
  {
    id: 501,
    code: "ACT-VEH-001",
    name: "Camioneta Técnica Toyota Hilux 4x4 Cuadrilla 1",
    category: "vehiculo",
    brand: "Toyota",
    model: "Hilux Doble Cabina 2.4 TDI",
    plateNumber: "ABC-123",
    serialNumber: "8AJFA8920194821",
    assignedTo: "Cuadrilla 1 - Técnico Juan Pérez",
    location: "Sede Principal - Cochera A",
    acquisitionDate: "2025-03-10",
    acquisitionCost: 32500.0,
    status: "operativo",
    description: "Camioneta equipada con portaescaleras reforzado, caja de herramientas metálica y conos de seguridad.",
    photos: [
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=600&q=80",
    ],
    videos: [],
    maintenanceHistory: [
      {
        id: "maint-1",
        assetId: 501,
        type: "preventivo",
        title: "Mantenimiento 20,000 KM & Cambio de Aceite",
        description: "Cambio de aceite sintético 5W-30, filtro de aceite, filtro de aire y rotación de neumáticos.",
        cost: 280.0,
        technician: "Taller Autorizado Mitsui",
        date: "2026-08-10",
        photos: ["https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=600&q=80"],
        videos: [],
        createdAt: "2026-08-10T15:00:00Z",
      },
    ],
    assignmentHistory: [
      {
        id: "assign-501-1",
        assetId: 501,
        assignedTo: "Cuadrilla 1 - Técnico Juan Pérez",
        previousAssignedTo: "Cuadrilla 3 - Técnico Roberto Quispe",
        assignedDate: "2026-03-12",
        assignedTime: "08:30",
        status: "activa",
        location: "Sede Principal - Cochera A / Sector Norte",
        purpose: "Operaciones de Mantenimiento y Averías FTTH",
        condition: "Operativo (20,000 km, 2 llaves y herramientas)",
        assignedBy: "Ing. Marco Silva (Jefe de Operaciones)",
        notes: "Asignación activa para trabajos en sector norte. Cuenta con botiquín, conos y escalera telescópica.",
        createdAt: "2026-03-12T08:30:00Z",
      },
      {
        id: "assign-501-0",
        assetId: 501,
        assignedTo: "Cuadrilla 3 - Técnico Roberto Quispe",
        previousAssignedTo: "Almacén Central / Flota Nueva",
        assignedDate: "2025-03-10",
        assignedTime: "09:00",
        status: "finalizada",
        returnDate: "2026-03-11",
        returnTime: "18:00",
        location: "Sede Principal",
        purpose: "Tendido de Red Dorsal y Conectividad Troncal",
        condition: "Nuevo 0 km a 19,850 km",
        assignedBy: "Admin Sistema",
        notes: "Relevo programado por cambio de proyecto a zona norte.",
        createdAt: "2025-03-10T09:00:00Z",
      },
    ],
    eventHistory: [
      {
        id: "evt-1",
        assetId: 501,
        type: "creacion",
        title: "Alta de Activo en Flota",
        description: "Incorporación a la flota de TurboNetwork.",
        operator: "Admin",
        date: "2025-03-10T10:00:00Z",
      },
      {
        id: "evt-2",
        assetId: 501,
        type: "asignacion",
        title: "Asignación a Cuadrilla 1",
        description: "Entrega de llaves y tarjeta de propiedad a Juan Pérez.",
        operator: "Jefe de Operaciones",
        date: "2025-03-12T08:30:00Z",
      },
    ],
  },
  {
    id: 502,
    code: "ACT-TEC-001",
    name: "Fusionadora de Fibra Óptica Fujikura 90S+ Core Alignment",
    category: "tecnologia",
    brand: "Fujikura",
    model: "90S+ Core Alignment",
    serialNumber: "FJ-90S-984210",
    assignedTo: "Técnico Especialista Carlos Gómez",
    location: "Laboratorio NOC / Cuadrilla Fibra",
    acquisitionDate: "2025-06-20",
    acquisitionCost: 6800.0,
    status: "operativo",
    description: "Equipo de fusión por alineación de núcleo con pérdida < 0.02 dB y cortadora CT-50 Bluetooth.",
    photos: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    ],
    videos: [],
    maintenanceHistory: [
      {
        id: "maint-2",
        assetId: 502,
        type: "calibracion",
        title: "Calibración de Electrodos y Limpieza de Lentes V-Groove",
        description: "Calibración anual con 1,200 arcos realizados, reemplazo de electrodos originales Fujikura.",
        cost: 150.0,
        technician: "Servicio Técnico Óptico",
        date: "2026-06-15",
        photos: [],
        videos: [],
        createdAt: "2026-06-15T12:00:00Z",
      },
    ],
    assignmentHistory: [
      {
        id: "assign-502-1",
        assetId: 502,
        assignedTo: "Técnico Especialista Carlos Gómez",
        previousAssignedTo: "Almacén Central",
        assignedDate: "2025-06-20",
        assignedTime: "11:30",
        status: "activa",
        location: "Laboratorio NOC / Cuadrilla Fibra",
        purpose: "Empalmes y Fusiones de Precisión en Red Troncal",
        condition: "Excelente (Incluye cortadora CT-50 y electrodos de repuesto)",
        assignedBy: "Jefe de Almacén",
        notes: "Equipo de alta precisión bajo custodia directa del técnico especialista.",
        createdAt: "2025-06-20T11:30:00Z",
      },
    ],
    eventHistory: [
      {
        id: "evt-3",
        assetId: 502,
        type: "creacion",
        title: "Compra e ingreso a inventario técnico",
        description: "Adquirida para proyectos de expansión FTTH troncal.",
        operator: "Admin",
        date: "2025-06-20T11:00:00Z",
      },
    ],
  },
  {
    id: 503,
    code: "ACT-MOB-001",
    name: "Gabinete Rack Servidores 42U 800x1000mm Puerta Microperforada",
    category: "mobiliario",
    brand: "Nexxt Solutions",
    model: "Server Rack 42U Heavy Duty",
    serialNumber: "NXT-42U-003",
    assignedTo: "NOC DataCenter Central",
    location: "Data Center Piso 2 - Fila A",
    acquisitionDate: "2024-11-05",
    acquisitionCost: 1150.0,
    status: "operativo",
    description: "Rack para servidores de cabecera MikroTik CCR2216 y OLTs Huawei SmartAX.",
    photos: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    ],
    videos: [],
    maintenanceHistory: [],
    assignmentHistory: [
      {
        id: "assign-503-1",
        assetId: 503,
        assignedTo: "NOC DataCenter Central",
        previousAssignedTo: "Almacén Central",
        assignedDate: "2024-11-05",
        assignedTime: "09:30",
        status: "activa",
        location: "Data Center Piso 2 - Fila A",
        purpose: "Infraestructura de Servidores y OLTs Core",
        condition: "Instalado y Anclado",
        assignedBy: "Admin",
        notes: "Uso exclusivo del personal NOC.",
        createdAt: "2024-11-05T09:30:00Z",
      },
    ],
    eventHistory: [
      {
        id: "evt-4",
        assetId: 503,
        type: "creacion",
        title: "Instalación y anclaje antisísmico en sala de datos",
        description: "Anclaje con barras roscadas a losa de piso técnico.",
        operator: "Admin",
        date: "2024-11-05T09:00:00Z",
      },
    ],
  },
];

function calculateStatus(stock: number, stockMin: number, stockCritical: number): "optimal" | "low" | "critical" | "out_of_stock" {
  if (stock <= 0) return "out_of_stock";
  if (stock <= stockCritical) return "critical";
  if (stock <= stockMin) return "low";
  return "optimal";
}

// 60 Días de caducidad automática para productos en papelera
const TRASH_TTL_MS = 60 * 24 * 60 * 60 * 1000;

function purgeOldTrash(products: InventoryProduct[]): { products: InventoryProduct[]; purgedCount: number } {
  const now = Date.now();
  let purgedCount = 0;

  const validProducts = products.filter((p) => {
    if (!p.isDeleted || !p.deletedAt) return true;
    const deletedTime = new Date(p.deletedAt).getTime();
    if (now - deletedTime > TRASH_TTL_MS) {
      purgedCount++;
      return false; // Eliminar definitivamente tras 60 días
    }
    return true;
  });

  return { products: validProducts, purgedCount };
}

// ==========================================
// PERSISTENCIA Y CARGA DE PRODUCTOS
// ==========================================

export function loadCategories(tenantId: string): InventoryCategory[] {
  const filePath = getTenantFilePath(tenantId, "inventory_categories.json");
  if (!fs.existsSync(filePath)) {
    const initialCategories: InventoryCategory[] = DEFAULT_CATEGORIES.map((c) => ({
      ...c,
      tenantId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    fs.writeFileSync(filePath, JSON.stringify(initialCategories, null, 2), "utf-8");
    return initialCategories;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error loading inventory categories for tenant ${tenantId}:`, err);
    return [];
  }
}

export function saveCategories(tenantId: string, categories: InventoryCategory[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_categories.json");
  fs.writeFileSync(filePath, JSON.stringify(categories, null, 2), "utf-8");
}

// ==========================================
// GENERACIÓN INFINITA DE SKUs (ESTILO SUPERMERCADO)
// ==========================================
// Alfabeto alfanumérico limpio de 30 caracteres (sin 0/O, sin 1/I para evitar ambigüedades al leer o escanear con pistola láser)
export const SKU_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/**
 * Genera un código aleatorio infinito con el alfabeto limpio.
 */
export function generateRandomCode(length: number = 4): string {
  let res = "";
  for (let i = 0; i < length; i++) {
    res += SKU_ALPHABET.charAt(Math.floor(Math.random() * SKU_ALPHABET.length));
  }
  return res;
}

/**
 * Genera un SKU aleatorio infinito para productos (ej: EQ-9X4K2L).
 */
export function generateRandomSku(preferredPrefix: string = "SKU", existingSkus?: Set<string>): string {
  const prefix = (preferredPrefix || "SKU").trim().toUpperCase();
  let attempts = 0;
  while (attempts < 500) {
    const code = generateRandomCode(6);
    const candidate = `${prefix}-${code}`;
    if (!existingSkus || !existingSkus.has(candidate)) {
      return candidate;
    }
    attempts++;
  }
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

/**
 * Genera un SKU infinito único por ítem individual (estilo supermercado).
 * Cada unidad física recibe su propio SKU individual y código de barras irrepetible.
 * Ejemplos: EQ-VR9UD5-7K82, PAS-ZKTC39-M4P9
 */
export function generateInfiniteUnitSku(
  baseSku: string,
  existingUnitsOrSkus?: (ProductItemUnit | string)[] | Set<string>,
  extraExistingSkus?: Set<string>
): string {
  const prefix = (baseSku || "SKU").trim().toUpperCase();
  const used = new Set<string>();

  if (existingUnitsOrSkus instanceof Set) {
    existingUnitsOrSkus.forEach((s) => used.add(s.toUpperCase()));
  } else if (Array.isArray(existingUnitsOrSkus)) {
    existingUnitsOrSkus.forEach((item) => {
      if (typeof item === "string") {
        used.add(item.toUpperCase());
      } else if (item && item.sku) {
        used.add(item.sku.toUpperCase());
      }
    });
  }

  if (extraExistingSkus) {
    extraExistingSkus.forEach((s) => used.add(s.toUpperCase()));
  }

  let codeLen = 4;
  let attempts = 0;

  while (attempts < 500) {
    const rand = generateRandomCode(codeLen);
    const candidate = `${prefix}-${rand}`;
    if (!used.has(candidate)) {
      return candidate;
    }
    attempts++;
    if (attempts > 50) codeLen = 5;
    if (attempts > 150) codeLen = 6;
  }

  // Fallback con timestamp de alta resolución
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}`;
}

export function ensureItemUnits(product: InventoryProduct): boolean {
  // Productos a granel (ej. bobinas/cables en metros) no generan miles de unidades individuales si no tienen unidades previas
  if (product.type === "bulk" && (!product.itemUnits || product.itemUnits.length === 0)) {
    return false;
  }

  let changed = false;
  const stockCount = Math.max(1, Number(product.stock) || 1);

  if (!product.itemUnits || !Array.isArray(product.itemUnits) || product.itemUnits.length === 0) {
    product.itemUnits = [];
    const usedSkus = new Set<string>();
    for (let i = 1; i <= stockCount; i++) {
      const unitSku = generateInfiniteUnitSku(product.sku, usedSkus);
      usedSkus.add(unitSku);
      product.itemUnits.push({
        id: `unit_${product.id}_${i}_${Date.now()}_${i}`,
        itemNumber: i,
        sku: unitSku,
        barcode: unitSku,
        status: "disponible",
        serialNumber: "",
        notes: "",
        barcodePrinted: Boolean(product.barcodePrinted),
        barcodePrintedAt: product.barcodePrintedAt,
        createdAt: product.entryDate || product.createdAt || new Date().toISOString(),
        expirationDate: product.expirationDate || undefined,
        conditionStatus: "optimo",
      });
    }
    changed = true;
  } else if (product.itemUnits.length < stockCount) {
    const curLen = product.itemUnits.length;
    const usedSkus = new Set<string>(product.itemUnits.map((u) => u.sku));
    for (let i = curLen + 1; i <= stockCount; i++) {
      const unitSku = generateInfiniteUnitSku(product.sku, usedSkus);
      usedSkus.add(unitSku);
      product.itemUnits.push({
        id: `unit_${product.id}_${i}_${Date.now()}_${i}`,
        itemNumber: i,
        sku: unitSku,
        barcode: unitSku,
        status: "disponible",
        serialNumber: "",
        notes: "",
        barcodePrinted: false,
        createdAt: new Date().toISOString(),
        expirationDate: product.expirationDate || undefined,
        conditionStatus: "optimo",
      });
    }
    changed = true;
  }
  return changed;
}

// Caché en memoria validado por mtimeMs para evitar lecturas síncronas repetitivas de archivos JSON pesados (p.ej. 10MB+)
const productsMemCache = new Map<string, { mtimeMs: number; data: InventoryProduct[] }>();
const assignmentsMemCache = new Map<string, { mtimeMs: number; data: PersonnelAssignment[] }>();

export function toLightweightProductImageUrl(
  tenantId: string,
  productId: number | undefined,
  rawImage?: string
): string | undefined {
  if (!rawImage || typeof rawImage !== "string") return undefined;
  // Si es una imagen data:image/... grande (>2KB), servirla por endpoint binario cacheable en vez de inflar el JSON con MBs de base64
  if (rawImage.startsWith("data:image/") && rawImage.length > 2048 && productId) {
    return `/api/inventory/products/${productId}/image?tenantId=${encodeURIComponent(tenantId)}&idx=0`;
  }
  return rawImage;
}

export function loadProducts(tenantId: string): InventoryProduct[] {
  const filePath = getTenantFilePath(tenantId, "inventory_products.json");
  if (!fs.existsSync(filePath)) {
    const initialProducts: InventoryProduct[] = DEFAULT_PRODUCTS.map((p) => {
      const stock = p.type === "epp" && p.variants ? p.variants.reduce((acc, v) => acc + (v.quantity || 0), 0) : p.stock;
      const prod: InventoryProduct = {
        ...p,
        stock,
        tenantId,
        isDeleted: false,
        status: calculateStatus(stock, p.stockMin, p.stockCritical),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      ensureItemUnits(prod);
      return prod;
    });
    fs.writeFileSync(filePath, JSON.stringify(initialProducts, null, 2), "utf-8");
    try {
      const stat = fs.statSync(filePath);
      productsMemCache.set(tenantId, { mtimeMs: stat.mtimeMs, data: initialProducts });
    } catch (_) {}
    return initialProducts;
  }

  try {
    const stat = fs.statSync(filePath);
    const cached = productsMemCache.get(tenantId);
    if (cached && cached.mtimeMs === stat.mtimeMs) {
      return cached.data;
    }

    const raw = fs.readFileSync(filePath, "utf-8");
    const rawProducts: InventoryProduct[] = JSON.parse(raw);

    // Depuración automática de papelera > 60 días
    const { products, purgedCount } = purgeOldTrash(rawProducts);

    // Asegurar que TODOS los elementos del sistema tengan sus unidades individuales serializadas
    let anyUnitsChanged = false;
    products.forEach((p) => {
      if (ensureItemUnits(p)) {
        anyUnitsChanged = true;
      }
    });

    if (purgedCount > 0 || anyUnitsChanged) {
      saveProducts(tenantId, products);
    }

    const normalized = products.map((p) => {
      const totalStock = p.type === "epp" && p.variants && p.variants.length > 0
        ? p.variants.reduce((sum, v) => sum + (Number(v.quantity) || 0), 0)
        : Number(p.stock) || 0;
      return {
        ...p,
        stock: totalStock,
        status: calculateStatus(totalStock, p.stockMin, p.stockCritical),
      };
    });
    const finalMtime = purgedCount > 0 || anyUnitsChanged ? (fs.statSync(filePath).mtimeMs) : stat.mtimeMs;
    productsMemCache.set(tenantId, { mtimeMs: finalMtime, data: normalized });
    return normalized;
  } catch (err) {
    console.error(`Error loading inventory products for tenant ${tenantId}:`, err);
    return [];
  }
}

export function saveProducts(tenantId: string, products: InventoryProduct[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_products.json");
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2), "utf-8");
  productsMemCache.delete(tenantId);
}

export function loadMovements(tenantId: string): StockMovement[] {
  const filePath = getTenantFilePath(tenantId, "inventory_movements.json");
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveMovement(tenantId: string, movement: StockMovement): void {
  const filePath = getTenantFilePath(tenantId, "inventory_movements.json");
  const movements = loadMovements(tenantId);
  movements.unshift(movement);
  fs.writeFileSync(filePath, JSON.stringify(movements.slice(0, 1000), null, 2), "utf-8");
}

// ==========================================
// SERVICIOS DE PRODUCTOS (CATÁLOGO ACTIVO)
// ==========================================

export function getInventoryProducts(
  tenantId: string,
  filters?: {
    type?: string;
    categoryId?: string;
    search?: string;
    status?: string;
    includeDeleted?: boolean;
  }
): InventoryProduct[] {
  let products = loadProducts(tenantId);

  // Por defecto excluimos papelera
  if (!filters?.includeDeleted) {
    products = products.filter((p) => !p.isDeleted);
  }

  const categories = loadCategories(tenantId);
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  products = products.map((p) => ({
    ...p,
    categoryName: catMap.get(p.categoryId) || p.categoryName || "Sin categoría",
  }));

  if (filters?.type && filters.type !== "all") {
    products = products.filter((p) => p.type === filters.type);
  }

  if (filters?.categoryId && filters.categoryId !== "all") {
    products = products.filter((p) => p.categoryId === filters.categoryId);
  }

  if (filters?.status && filters.status !== "all") {
    products = products.filter((p) => p.status === filters.status);
  }

  if (filters?.search) {
    const q = filters.search.toLowerCase().trim();
    products = products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchSku = p.sku.toLowerCase().includes(q);
      const matchBarcode = p.barcode?.toLowerCase().includes(q);
      const matchCat = p.categoryName?.toLowerCase().includes(q);
      const matchAlt = (p.alternativeNames || []).some((alt) => alt.toLowerCase().includes(q));
      const matchVariants = (p.variants || []).some(
        (v) => v.name.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q)
      );
      return matchName || matchSku || matchBarcode || matchCat || matchAlt || matchVariants;
    });
  }

  return products;
}

export function getProductById(tenantId: string, id: number): InventoryProduct | null {
  const products = loadProducts(tenantId);
  const found = products.find((p) => p.id === id);
  if (!found) return null;

  const categories = loadCategories(tenantId);
  const cat = categories.find((c) => c.id === found.categoryId);
  return {
    ...found,
    categoryName: cat ? cat.name : found.categoryName,
  };
}

export function createProduct(
  tenantId: string,
  payload: Omit<InventoryProduct, "id" | "tenantId" | "status" | "createdAt" | "updatedAt">
): InventoryProduct {
  const products = loadProducts(tenantId);
  const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 101;

  let totalStock = Number(payload.stock) || 0;
  if (payload.type === "epp" && payload.variants && payload.variants.length > 0) {
    totalStock = payload.variants.reduce((sum, v) => sum + (Number(v.quantity) || 0), 0);
  }

  const now = new Date().toISOString();
  const existingSkus = new Set<string>(products.map((p) => (p.sku || "").toUpperCase()));
  const productSku = (payload.sku || "").trim().toUpperCase() || generateRandomSku("SKU", existingSkus);
  const newProduct: InventoryProduct = {
    ...payload,
    sku: productSku,
    id: newId,
    tenantId,
    stock: totalStock,
    stockMin: Number(payload.stockMin) || 0,
    stockCritical: Number(payload.stockCritical) || 0,
    baseCost: Number(payload.baseCost) || 0,
    salePrice: Number(payload.salePrice) || 0,
    alternativeNames: Array.isArray(payload.alternativeNames) ? payload.alternativeNames : [],
    images: Array.isArray(payload.images) ? payload.images : [],
    variants: Array.isArray(payload.variants) ? payload.variants : [],
    // Control de Caducidad y Vida Útil
    hasLifespanControl: Boolean(payload.hasLifespanControl),
    lifespanType: payload.lifespanType || (payload.hasLifespanControl ? "expiration_date" : undefined),
    expirationDate: payload.expirationDate || undefined,
    lifespanValue: payload.lifespanValue !== undefined && payload.lifespanValue !== null ? Number(payload.lifespanValue) : undefined,
    lifespanUnit: payload.lifespanUnit || undefined,
    alertBeforeDays: payload.alertBeforeDays !== undefined && payload.alertBeforeDays !== null ? Number(payload.alertBeforeDays) : 30,
    requiresInspection: Boolean(payload.requiresInspection),
    inspectionFrequencyDays: payload.inspectionFrequencyDays !== undefined && payload.inspectionFrequencyDays !== null ? Number(payload.inspectionFrequencyDays) : undefined,
    replacementCriteria: payload.replacementCriteria || undefined,
    isDeleted: false,
    entryDate: payload.entryDate || now,
    barcodePrinted: false,
    status: calculateStatus(totalStock, payload.stockMin, payload.stockCritical),
    createdAt: now,
    updatedAt: now,
  };

  ensureItemUnits(newProduct);

  products.unshift(newProduct);
  saveProducts(tenantId, products);

  if (totalStock > 0) {
    saveMovement(tenantId, {
      id: crypto.randomUUID(),
      tenantId,
      productId: newId,
      productName: newProduct.name,
      type: "in",
      quantity: totalStock,
      reason: "Inventario Inicial",
      timestamp: now,
    });
  }

  return newProduct;
}

export function updateProduct(
  tenantId: string,
  id: number,
  payload: Partial<InventoryProduct>
): InventoryProduct | null {
  const products = loadProducts(tenantId);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const current = products[index];

  let totalStock = payload.stock !== undefined ? Number(payload.stock) : current.stock;
  if (payload.type === "epp" || (current.type === "epp" && !payload.type)) {
    const variants = payload.variants || current.variants || [];
    if (variants.length > 0) {
      totalStock = variants.reduce((sum, v) => sum + (Number(v.quantity) || 0), 0);
    }
  }

  const stockMin = payload.stockMin !== undefined ? Number(payload.stockMin) : current.stockMin;
  const stockCritical = payload.stockCritical !== undefined ? Number(payload.stockCritical) : current.stockCritical;

  const updated: InventoryProduct = {
    ...current,
    ...payload,
    id: current.id,
    tenantId,
    stock: totalStock,
    stockMin,
    stockCritical,
    baseCost: payload.baseCost !== undefined ? Number(payload.baseCost) : current.baseCost,
    salePrice: payload.salePrice !== undefined ? Number(payload.salePrice) : current.salePrice,
    alternativeNames: payload.alternativeNames || current.alternativeNames,
    images: payload.images || current.images,
    variants: payload.variants || current.variants,
    itemUnits: payload.itemUnits !== undefined ? payload.itemUnits : current.itemUnits,
    // Control de Caducidad y Vida Útil
    hasLifespanControl: payload.hasLifespanControl !== undefined ? Boolean(payload.hasLifespanControl) : current.hasLifespanControl,
    lifespanType: payload.lifespanType !== undefined ? payload.lifespanType : current.lifespanType,
    expirationDate: payload.expirationDate !== undefined ? (payload.expirationDate || undefined) : current.expirationDate,
    lifespanValue: payload.lifespanValue !== undefined ? (payload.lifespanValue !== null && payload.lifespanValue !== undefined ? Number(payload.lifespanValue) : undefined) : current.lifespanValue,
    lifespanUnit: payload.lifespanUnit !== undefined ? (payload.lifespanUnit || undefined) : current.lifespanUnit,
    alertBeforeDays: payload.alertBeforeDays !== undefined ? (payload.alertBeforeDays !== null ? Number(payload.alertBeforeDays) : 30) : current.alertBeforeDays,
    requiresInspection: payload.requiresInspection !== undefined ? Boolean(payload.requiresInspection) : current.requiresInspection,
    inspectionFrequencyDays: payload.inspectionFrequencyDays !== undefined ? (payload.inspectionFrequencyDays !== null ? Number(payload.inspectionFrequencyDays) : undefined) : current.inspectionFrequencyDays,
    replacementCriteria: payload.replacementCriteria !== undefined ? (payload.replacementCriteria || undefined) : current.replacementCriteria,
    status: calculateStatus(totalStock, stockMin, stockCritical),
    updatedAt: new Date().toISOString(),
  };

  ensureItemUnits(updated);

  products[index] = updated;
  saveProducts(tenantId, products);
  return updated;
}

// Soft Delete hacia la papelera
export function softDeleteProduct(tenantId: string, id: number): boolean {
  const products = loadProducts(tenantId);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;

  products[index].isDeleted = true;
  products[index].deletedAt = new Date().toISOString();
  saveProducts(tenantId, products);

  saveMovement(tenantId, {
    id: crypto.randomUUID(),
    tenantId,
    productId: id,
    productName: products[index].name,
    type: "out",
    quantity: 0,
    reason: "Enviado a papelera de reciclaje",
    timestamp: new Date().toISOString(),
  });

  return true;
}

// Operaciones masivas (Bulk / Lote)
export function bulkSoftDeleteProducts(
  tenantId: string,
  ids: number[]
): { successCount: number; failedCount: number } {
  let successCount = 0;
  let failedCount = 0;
  for (const id of ids) {
    if (softDeleteProduct(tenantId, id)) {
      successCount++;
    } else {
      failedCount++;
    }
  }
  return { successCount, failedCount };
}

export function bulkUpdateProductCategory(
  tenantId: string,
  ids: number[],
  categoryId: string
): { successCount: number; failedCount: number } {
  const cats = loadCategories(tenantId);
  const cat = cats.find((c) => c.id === categoryId);
  const categoryName = cat ? cat.name : undefined;

  let successCount = 0;
  let failedCount = 0;
  for (const id of ids) {
    const updated = updateProduct(tenantId, id, {
      categoryId,
      ...(categoryName ? { categoryName } : {}),
    });
    if (updated) {
      successCount++;
    } else {
      failedCount++;
    }
  }
  return { successCount, failedCount };
}

// ==========================================
// PAPELERA DE RECICLAJE (HASTA 60 DÍAS)
// ==========================================

export interface TrashItem extends InventoryProduct {
  daysRemaining: number;
}

export function getTrashProducts(tenantId: string): TrashItem[] {
  const products = loadProducts(tenantId);
  const now = Date.now();

  return products
    .filter((p) => p.isDeleted && p.deletedAt)
    .map((p) => {
      const deletedTime = new Date(p.deletedAt!).getTime();
      const elapsedMs = now - deletedTime;
      const daysRemaining = Math.max(0, 60 - Math.floor(elapsedMs / (24 * 60 * 60 * 1000)));
      return {
        ...p,
        daysRemaining,
      };
    })
    .sort((a, b) => new Date(b.deletedAt!).getTime() - new Date(a.deletedAt!).getTime());
}

export function restoreProduct(tenantId: string, id: number): boolean {
  const products = loadProducts(tenantId);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;

  products[index].isDeleted = false;
  delete products[index].deletedAt;
  products[index].updatedAt = new Date().toISOString();
  saveProducts(tenantId, products);

  saveMovement(tenantId, {
    id: crypto.randomUUID(),
    tenantId,
    productId: id,
    productName: products[index].name,
    type: "in",
    quantity: 0,
    reason: "Restaurado desde papelera de reciclaje",
    timestamp: new Date().toISOString(),
  });

  return true;
}

export function permanentDeleteProduct(tenantId: string, id: number): boolean {
  const products = loadProducts(tenantId);
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  saveProducts(tenantId, filtered);
  return true;
}

export function emptyTrash(tenantId: string): number {
  const products = loadProducts(tenantId);
  const kept = products.filter((p) => !p.isDeleted);
  const deletedCount = products.length - kept.length;
  saveProducts(tenantId, kept);
  return deletedCount;
}

// ==========================================
// MARCACIÓN DE CÓDIGOS DE BARRA IMPRESOS
// ==========================================

export function markBarcodesPrinted(
  tenantId: string,
  productIds: number[],
  unitSkus?: Record<number, string[]>,
  printed: boolean = true
): { updatedCount: number; updatedUnitsCount: number } {
  const products = loadProducts(tenantId);
  const now = new Date().toISOString();
  let count = 0;
  let unitsCount = 0;

  products.forEach((p) => {
    if (productIds.includes(p.id)) {
      const targetUnitSkus = unitSkus?.[p.id];

      if (Array.isArray(p.itemUnits) && p.itemUnits.length > 0) {
        p.itemUnits.forEach((u) => {
          if (!targetUnitSkus || targetUnitSkus.includes(u.sku)) {
            u.barcodePrinted = printed;
            if (printed) {
              u.barcodePrintedAt = now;
            } else {
              delete u.barcodePrintedAt;
            }
            unitsCount++;
          }
        });

        // Calcular si todas las unidades están impresas
        const allPrinted = p.itemUnits.every((u) => Boolean(u.barcodePrinted));
        p.barcodePrinted = allPrinted;
        if (allPrinted && printed) {
          p.barcodePrintedAt = now;
        } else if (!allPrinted) {
          if (!p.itemUnits.some((u) => Boolean(u.barcodePrinted))) {
            delete p.barcodePrintedAt;
          }
        }
      } else {
        p.barcodePrinted = printed;
        if (printed) {
          p.barcodePrintedAt = now;
        } else {
          delete p.barcodePrintedAt;
        }
      }
      count++;
    }
  });

  if (count > 0 || unitsCount > 0) {
    saveProducts(tenantId, products);
  }
  return { updatedCount: count, updatedUnitsCount: unitsCount };
}

// ==========================================
// AJUSTE DE STOCK & KARDEX
// ==========================================

export function adjustStock(
  tenantId: string,
  productId: number,
  params: {
    type: "in" | "out" | "adjustment";
    quantity: number;
    variantId?: string;
    reason: string;
    operatorName?: string;
    technicianName?: string;
    selectedUnitSkus?: string[];
    targetStatus?: ProductItemUnit["status"];
  }
): (InventoryProduct & { lastUnitsAffected?: string[] }) | null {
  const products = loadProducts(tenantId);
  const p = products.find((item) => item.id === productId);
  if (!p) return null;

  const qty = Number(params.quantity);
  if (isNaN(qty) || (params.type !== "adjustment" && qty <= 0) || (params.type === "adjustment" && qty < 0)) {
    return null;
  }

  ensureItemUnits(p);
  const previousStock = p.stock;
  const unitsAffected: string[] = [];
  const now = new Date().toISOString();
  let variantName = "";

  if (p.type === "epp" && params.variantId && p.variants) {
    const vIndex = p.variants.findIndex((v) => v.id === params.variantId);
    if (vIndex !== -1) {
      variantName = p.variants[vIndex].name;
      if (params.type === "in") {
        p.variants[vIndex].quantity += qty;
      } else if (params.type === "out") {
        p.variants[vIndex].quantity = Math.max(0, p.variants[vIndex].quantity - qty);
      } else if (params.type === "adjustment") {
        p.variants[vIndex].quantity = qty;
      }
      p.stock = p.variants.reduce((sum, v) => sum + (Number(v.quantity) || 0), 0);
    }
  } else {
    if (params.type === "in") {
      p.stock += qty;
      if (!p.itemUnits) p.itemUnits = [];
      const maxNum = p.itemUnits.reduce((max, u) => Math.max(max, u.itemNumber || 0), 0);
      const usedSkus = new Set<string>(p.itemUnits.map((u) => u.sku));
      for (let i = 1; i <= qty; i++) {
        const nextNum = maxNum + i;
        const unitSku = generateInfiniteUnitSku(p.sku, usedSkus);
        usedSkus.add(unitSku);
        const newUnit: ProductItemUnit = {
          id: `unit_${p.id}_${nextNum}_${Date.now() + i}`,
          itemNumber: nextNum,
          sku: unitSku,
          barcode: unitSku,
          status: "disponible",
          serialNumber: "",
          notes: params.reason || "Ingreso de stock",
          barcodePrinted: false,
          createdAt: now,
        };
        p.itemUnits.push(newUnit);
        unitsAffected.push(unitSku);
      }
    } else if (params.type === "out") {
      let targetStatus: ProductItemUnit["status"] = params.targetStatus || "entregado";
      if (!params.targetStatus) {
        const lowerReason = (params.reason || "").toLowerCase();
        if (/merma|dañado|baja|quemado|roto|fallado/i.test(lowerReason)) {
          targetStatus = "baja";
        } else if (/garantia|rma/i.test(lowerReason)) {
          targetStatus = "en_garantia";
        } else if (/cliente|instalacion|instalado|abonado|ftth/i.test(lowerReason)) {
          targetStatus = "instalado";
        } else if (/tecnico|técnico|personal|cuadrilla|asign/i.test(lowerReason)) {
          targetStatus = "asignado";
        }
      }

      if (p.itemUnits && p.itemUnits.length > 0) {
        const assignedName = params.technicianName || params.operatorName || "Despacho";
        if (params.selectedUnitSkus && params.selectedUnitSkus.length > 0) {
          const skuSet = new Set(params.selectedUnitSkus);
          p.itemUnits.forEach((u) => {
            if (skuSet.has(u.sku)) {
              u.status = targetStatus;
              u.assignedTo = assignedName;
              u.assignedAt = now;
              u.notes = params.reason;
              unitsAffected.push(u.sku);
            }
          });
        } else {
          let count = 0;
          for (const u of p.itemUnits) {
            if (u.status === "disponible") {
              u.status = targetStatus;
              u.assignedTo = assignedName;
              u.assignedAt = now;
              u.notes = params.reason;
              unitsAffected.push(u.sku);
              count++;
              if (count >= qty) break;
            }
          }
        }
      }
      const actualDeduction = unitsAffected.length > 0 ? unitsAffected.length : qty;
      p.stock = Math.max(0, p.stock - actualDeduction);
    } else if (params.type === "adjustment") {
      if (p.itemUnits && p.itemUnits.length > 0) {
        if (qty < p.stock) {
          const diff = p.stock - qty;
          if (params.selectedUnitSkus && params.selectedUnitSkus.length > 0) {
            const skuSet = new Set(params.selectedUnitSkus);
            p.itemUnits.forEach((u) => {
              if (skuSet.has(u.sku)) {
                u.status = "baja";
                u.notes = params.reason;
                unitsAffected.push(u.sku);
              }
            });
          } else {
            let count = 0;
            for (let i = p.itemUnits.length - 1; i >= 0; i--) {
              const u = p.itemUnits[i];
              if (u.status === "disponible") {
                u.status = "baja";
                u.notes = params.reason;
                unitsAffected.push(u.sku);
                count++;
                if (count >= diff) break;
              }
            }
          }
        } else if (qty > p.stock) {
          const diff = qty - p.stock;
          const maxNum = p.itemUnits.reduce((max, u) => Math.max(max, u.itemNumber || 0), 0);
          const usedSkus = new Set<string>(p.itemUnits.map((u) => u.sku));
          for (let i = 1; i <= diff; i++) {
            const nextNum = maxNum + i;
            const unitSku = generateInfiniteUnitSku(p.sku, usedSkus);
            usedSkus.add(unitSku);
            p.itemUnits.push({
              id: `unit_${p.id}_${nextNum}_${Date.now() + i}`,
              itemNumber: nextNum,
              sku: unitSku,
              barcode: unitSku,
              status: "disponible",
              serialNumber: "",
              notes: params.reason || "Ajuste de inventario",
              barcodePrinted: false,
              createdAt: now,
            });
            unitsAffected.push(unitSku);
          }
        }
      }
      p.stock = qty;
    }
  }

  p.status = calculateStatus(p.stock, p.stockMin, p.stockCritical);
  p.updatedAt = now;

  saveProducts(tenantId, products);

  saveMovement(tenantId, {
    id: crypto.randomUUID(),
    tenantId,
    productId,
    productName: p.name,
    type: params.type,
    quantity: qty,
    variantId: params.variantId,
    variantName,
    reason: params.reason || "Ajuste de stock",
    operatorName: params.operatorName || "Operador",
    technicianName: params.technicianName,
    unitsAffected: unitsAffected.length > 0 ? unitsAffected : undefined,
    previousStock,
    newStock: p.stock,
    timestamp: now,
  });

  (p as any).lastUnitsAffected = unitsAffected;
  return p;
}

// ==========================================
// CATEGORÍAS
// ==========================================

export function getCategories(tenantId: string): InventoryCategory[] {
  return loadCategories(tenantId);
}

export function createCategory(
  tenantId: string,
  payload: { name: string; description?: string; color?: string }
): InventoryCategory {
  const categories = loadCategories(tenantId);
  const slugId = "cat-" + crypto.randomBytes(3).toString("hex");
  const now = new Date().toISOString();

  const newCat: InventoryCategory = {
    id: slugId,
    tenantId,
    name: payload.name.trim(),
    description: payload.description?.trim() || "",
    color: payload.color || "#3b82f6",
    createdAt: now,
    updatedAt: now,
  };

  categories.push(newCat);
  saveCategories(tenantId, categories);
  return newCat;
}

export function updateCategory(
  tenantId: string,
  id: string,
  payload: { name?: string; description?: string; color?: string }
): InventoryCategory | null {
  const categories = loadCategories(tenantId);
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return null;

  categories[index] = {
    ...categories[index],
    name: payload.name ? payload.name.trim() : categories[index].name,
    description: payload.description !== undefined ? payload.description.trim() : categories[index].description,
    color: payload.color || categories[index].color,
    updatedAt: new Date().toISOString(),
  };

  saveCategories(tenantId, categories);
  return categories[index];
}

export function deleteCategory(tenantId: string, id: string): { success: boolean; message?: string } {
  const categories = loadCategories(tenantId);
  const products = loadProducts(tenantId);

  const inUse = products.some((p) => p.categoryId === id);
  if (inUse) {
    return { success: false, message: "No se puede eliminar la categoría porque tiene productos asignados." };
  }

  const filtered = categories.filter((c) => c.id !== id);
  if (filtered.length === categories.length) {
    return { success: false, message: "Categoría no encontrada." };
  }

  saveCategories(tenantId, filtered);
  return { success: true };
}

// ==========================================
// ACTIVOS FIJOS (VEHÍCULO, TECNOLOGÍA, MOBILIARIO)
// ==========================================

export function loadAssets(tenantId: string): FixedAsset[] {
  const filePath = getTenantFilePath(tenantId, "inventory_assets.json");
  if (!fs.existsSync(filePath)) {
    const initialAssets: FixedAsset[] = DEFAULT_ASSETS.map((a) => ({
      ...a,
      tenantId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    fs.writeFileSync(filePath, JSON.stringify(initialAssets, null, 2), "utf-8");
    return initialAssets;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8").replace(/^\uFEFF/, "").trim();
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error loading fixed assets for tenant ${tenantId}:`, err);
    return [];
  }
}

export function saveAssets(tenantId: string, assets: FixedAsset[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_assets.json");
  fs.writeFileSync(filePath, JSON.stringify(assets, null, 2), "utf-8");
}

export function getAssets(tenantId: string, category?: AssetCategory): FixedAsset[] {
  let assets = loadAssets(tenantId);
  if (category && category !== ("all" as any)) {
    assets = assets.filter((a) => a.category === category);
  }
  return assets;
}

export function getAssetById(tenantId: string, id: number): FixedAsset | null {
  const assets = loadAssets(tenantId);
  return assets.find((a) => a.id === id) || null;
}

export function createAsset(
  tenantId: string,
  payload: Omit<FixedAsset, "id" | "tenantId" | "maintenanceHistory" | "assignmentHistory" | "eventHistory" | "createdAt" | "updatedAt">
): FixedAsset {
  const assets = loadAssets(tenantId);
  const newId = assets.length > 0 ? Math.max(...assets.map((a) => a.id)) + 1 : 501;
  const now = new Date().toISOString();
  const dateStr = now.split("T")[0];
  const timeStr = new Date().toTimeString().split(" ")[0].slice(0, 5);

  const initialAssignments: AssetAssignment[] = payload.assignedTo && payload.assignedTo.trim() !== "" ? [
    {
      id: "assign-" + crypto.randomBytes(3).toString("hex"),
      assetId: newId,
      assignedTo: payload.assignedTo.trim(),
      previousAssignedTo: "Almacén Central / Registro Nuevo",
      assignedDate: payload.acquisitionDate || dateStr,
      assignedTime: timeStr,
      status: "activa",
      location: payload.location || "Sede Principal",
      purpose: "Asignación inicial de activo",
      condition: "Nuevo / Operativo",
      assignedBy: "Sistema / Registro Patrimonial",
      notes: "Asignación inicial configurada durante el alta del activo.",
      createdAt: now,
    }
  ] : [];

  const prefixMap: Record<string, string> = {
    vehiculo: "ACT-VEH",
    tecnologia: "ACT-TEC",
    mobiliario: "ACT-MOB",
    nodo: "NOD",
  };
  const defaultPrefix = prefixMap[payload.category] || "ACT";
  const generatedCode = (payload.code && String(payload.code).trim())
    ? String(payload.code).trim()
    : `${defaultPrefix}-${String(newId).padStart(3, "0")}`;

  const newAsset: FixedAsset = {
    ...payload,
    code: generatedCode,
    id: newId,
    tenantId,
    photos: Array.isArray(payload.photos) ? payload.photos : [],
    videos: Array.isArray(payload.videos) ? payload.videos : [],
    maintenanceHistory: [],
    assignmentHistory: initialAssignments,
    eventHistory: [
      {
        id: crypto.randomUUID(),
        assetId: newId,
        type: "creacion",
        title: "Alta de Activo Fijo",
        description: `Registro inicial de ${payload.name} (${payload.category})`,
        operator: "Sistema",
        date: now,
      },
      ...(payload.assignedTo && payload.assignedTo.trim() !== "" ? [{
        id: crypto.randomUUID(),
        assetId: newId,
        type: "asignacion" as const,
        title: `Asignación Inicial a ${payload.assignedTo.trim()}`,
        description: `Entrega inicial a ${payload.assignedTo.trim()} en ${payload.location || "Sede Principal"}.`,
        operator: "Sistema",
        date: now,
      }] : []),
    ],
    createdAt: now,
    updatedAt: now,
  };

  if (payload.category !== "vehiculo") {
    delete (newAsset as any).vehicleDocs;
  }
  if (payload.category !== "nodo") {
    delete (newAsset as any).nodeDetails;
  }
  if (payload.category !== "tecnologia") {
    delete (newAsset as any).techDetails;
  }
  if (payload.category !== "mobiliario") {
    delete (newAsset as any).furnitureDetails;
  }
  assets.unshift(newAsset);
  saveAssets(tenantId, assets);
  return newAsset;
}

export function updateAsset(
  tenantId: string,
  id: number,
  payload: Partial<FixedAsset>
): FixedAsset | null {
  const assets = loadAssets(tenantId);
  const index = assets.findIndex((a) => a.id === id);
  if (index === -1) return null;

  const current = assets[index];
  if (!payload.code || !String(payload.code).trim()) {
    delete (payload as any).code;
  }
  const now = new Date();
  const nowIso = now.toISOString();

  // Sincronizar historial de asignaciones si cambia el responsable desde el formulario principal
  if (payload.assignedTo !== undefined && payload.assignedTo.trim() !== (current.assignedTo || "").trim()) {
    if (!current.assignmentHistory) current.assignmentHistory = [];
    const dateStr = nowIso.split("T")[0];
    const timeStr = now.toTimeString().split(" ")[0].slice(0, 5);

    // Finalizar asignación activa anterior
    current.assignmentHistory.forEach((a) => {
      if (a.status === "activa") {
        a.status = "finalizada";
        a.returnDate = dateStr;
        a.returnTime = timeStr;
      }
    });

    const prevHolder = current.assignedTo || "Almacén Central";
    if (payload.assignedTo.trim() !== "") {
      current.assignmentHistory.unshift({
        id: "assign-" + crypto.randomBytes(3).toString("hex"),
        assetId: id,
        assignedTo: payload.assignedTo.trim(),
        previousAssignedTo: prevHolder,
        assignedDate: dateStr,
        assignedTime: timeStr,
        status: "activa",
        location: payload.location || current.location || "Base Operativa",
        purpose: "Reasignación desde Ficha General",
        condition: "Operativo",
        assignedBy: "Admin / Edición General",
        notes: "Responsable actualizado directamente desde la edición de datos generales del activo.",
        createdAt: nowIso,
      });

      if (!current.eventHistory) current.eventHistory = [];
      current.eventHistory.unshift({
        id: crypto.randomUUID(),
        assetId: id,
        type: "asignacion",
        title: `Reasignado a ${payload.assignedTo.trim()}`,
        description: `Cambio de asignación de "${prevHolder}" a "${payload.assignedTo.trim()}".`,
        operator: "Admin",
        date: nowIso,
      });
    }
  }

  const updatedVehicleDocs = payload.vehicleDocs !== undefined
    ? {
        ...(current.vehicleDocs || {}),
        ...payload.vehicleDocs,
        tiv: { ...(current.vehicleDocs?.tiv || {}), ...(payload.vehicleDocs?.tiv || {}) },
        soat: { ...(current.vehicleDocs?.soat || {}), ...(payload.vehicleDocs?.soat || {}) },
        citv: { ...(current.vehicleDocs?.citv || {}), ...(payload.vehicleDocs?.citv || {}) },
      }
    : current.vehicleDocs;

  assets[index] = {
    ...current,
    ...payload,
    ...(payload.vehicleDocs !== undefined ? { vehicleDocs: updatedVehicleDocs } : {}),
    updatedAt: nowIso,
  };

  if (assets[index].category !== "vehiculo") {
    delete (assets[index] as any).vehicleDocs;
  }
  if (assets[index].category !== "nodo") {
    delete (assets[index] as any).nodeDetails;
  }
  if (assets[index].category !== "tecnologia") {
    delete (assets[index] as any).techDetails;
  }
  if (assets[index].category !== "mobiliario") {
    delete (assets[index] as any).furnitureDetails;
  }

  saveAssets(tenantId, assets);
  return assets[index];
}

export function deleteAsset(tenantId: string, id: number): boolean {
  const assets = loadAssets(tenantId);
  const filtered = assets.filter((a) => a.id !== id);
  if (filtered.length === assets.length) return false;
  saveAssets(tenantId, filtered);
  return true;
}

export function addAssetMaintenance(
  tenantId: string,
  assetId: number,
  payload: Omit<AssetMaintenance, "id" | "assetId" | "createdAt">
): AssetMaintenance | null {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return null;

  const now = new Date().toISOString();
  const maintenance: AssetMaintenance = {
    ...payload,
    id: "maint-" + crypto.randomBytes(3).toString("hex"),
    assetId,
    photos: Array.isArray(payload.photos) ? payload.photos : [],
    videos: Array.isArray(payload.videos) ? payload.videos : [],
    createdAt: now,
  };

  asset.maintenanceHistory.unshift(maintenance);

  // Registrar automáticamente evento en la línea de tiempo del activo
  asset.eventHistory.unshift({
    id: crypto.randomUUID(),
    assetId,
    type: "mantenimiento",
    title: maintenance.title,
    description: `Mantenimiento ${maintenance.type}: ${maintenance.description} ($${maintenance.cost.toFixed(2)})`,
    operator: maintenance.technician,
    date: maintenance.date || now,
    photos: maintenance.photos,
    videos: maintenance.videos,
  });

  asset.updatedAt = now;
  saveAssets(tenantId, assets);
  return maintenance;
}

export function addAssetEvent(
  tenantId: string,
  assetId: number,
  payload: Omit<AssetHistoryEvent, "id" | "assetId">
): AssetHistoryEvent | null {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return null;

  const event: AssetHistoryEvent = {
    ...payload,
    id: crypto.randomUUID(),
    assetId,
  };

  asset.eventHistory.unshift(event);
  asset.updatedAt = new Date().toISOString();
  saveAssets(tenantId, assets);
  return event;
}

export function addAssetAssignment(
  tenantId: string,
  assetId: number,
  payload: {
    assignedTo: string;
    previousAssignedTo?: string;
    assignedDate: string;
    assignedTime?: string;
    location?: string;
    purpose?: string;
    condition?: string;
    assignedBy?: string;
    documentUrl?: string;
    notes?: string;
  }
): AssetAssignment | null {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return null;

  const now = new Date();
  const nowIso = now.toISOString();
  if (!asset.assignmentHistory) {
    asset.assignmentHistory = [];
  }

  const prevHolder = payload.previousAssignedTo || asset.assignedTo || "Almacén Central";

  // Relevar / finalizar asignación activa previa
  asset.assignmentHistory.forEach((item) => {
    if (item.status === "activa") {
      item.status = "finalizada";
      item.returnDate = payload.assignedDate;
      item.returnTime = payload.assignedTime || "";
    }
  });

  const assignment: AssetAssignment = {
    id: "assign-" + crypto.randomBytes(3).toString("hex"),
    assetId,
    assignedTo: payload.assignedTo.trim(),
    previousAssignedTo: prevHolder,
    assignedDate: payload.assignedDate,
    assignedTime: payload.assignedTime || now.toTimeString().split(" ")[0].slice(0, 5),
    status: "activa",
    location: payload.location || asset.location || "",
    purpose: payload.purpose || "",
    condition: payload.condition || "Operativo",
    assignedBy: payload.assignedBy || "Supervisor",
    documentUrl: payload.documentUrl || "",
    notes: payload.notes || "",
    createdAt: nowIso,
  };

  asset.assignmentHistory.unshift(assignment);
  asset.assignedTo = assignment.assignedTo;
  if (assignment.location) {
    asset.location = assignment.location;
  }

  if (!asset.eventHistory) {
    asset.eventHistory = [];
  }
  asset.eventHistory.unshift({
    id: crypto.randomUUID(),
    assetId,
    type: "asignacion",
    title: `Asignación a ${assignment.assignedTo}`,
    description: `Asignado el ${assignment.assignedDate}${assignment.assignedTime ? ` a las ${assignment.assignedTime}` : ""}. Venía de: ${prevHolder}. Motivo: ${assignment.purpose || "Operativo"}. Ubicación: ${assignment.location || "Sede"}. Condición: ${assignment.condition || "Operativo"}. Autorizado por: ${assignment.assignedBy || "Admin"}`,
    operator: assignment.assignedBy || "Admin",
    date: nowIso,
  });

  asset.updatedAt = nowIso;
  saveAssets(tenantId, assets);
  return assignment;
}

// ==========================================
// HISTORIAL & TRAZABILIDAD 360° (COMPRAS, CLIENTES, PERSONAL)
// ==========================================

export function loadPurchases(tenantId: string): ProductPurchase[] {
  const filePath = getTenantFilePath(tenantId, "inventory_purchases.json");
  if (!fs.existsSync(filePath)) {
    const starterPurchases: ProductPurchase[] = [
      {
        id: "pch-001",
        tenantId,
        productId: 101,
        supplier: "Huawei Enterprise Tech SAC",
        invoiceNumber: "F001-002891",
        date: "2026-08-15",
        quantity: 50,
        unitCost: 125.0,
        totalCost: 6250.0,
        notes: "Importación Lote 2026-08A Routers Wi-Fi 6",
        createdAt: "2026-08-15T09:30:00Z",
      },
      {
        id: "pch-002",
        tenantId,
        productId: 102,
        supplier: "OptoFibre Telecom Perú",
        invoiceNumber: "F003-009841",
        date: "2026-09-02",
        quantity: 4000,
        unitCost: 0.38,
        totalCost: 1520.0,
        notes: "Carretes de 1000m Drop G657A2 exterior",
        createdAt: "2026-09-02T14:15:00Z",
      },
    ];
    fs.writeFileSync(filePath, JSON.stringify(starterPurchases, null, 2), "utf-8");
    return starterPurchases;
  }
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function savePurchases(tenantId: string, purchases: ProductPurchase[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_purchases.json");
  fs.writeFileSync(filePath, JSON.stringify(purchases, null, 2), "utf-8");
}

export function loadInstallations(tenantId: string): ClientInstallation[] {
  const filePath = getTenantFilePath(tenantId, "inventory_installations.json");
  if (!fs.existsSync(filePath)) {
    const starterInstallations: ClientInstallation[] = [
      {
        id: "inst-001",
        tenantId,
        productId: 101,
        customerId: 1,
        customerName: "Carlos Méndez Soto",
        address: "Av. Los Rosales 450 - Dpto 301, San Isidro",
        assignedIp: "192.168.10.15",
        installedAt: "2026-08-20T11:30:00Z",
        technicianName: "Juan Pérez",
        quantity: 1,
        notes: "Instalación Plan 300 Mbps Fibra",
      },
      {
        id: "inst-002",
        tenantId,
        productId: 101,
        customerId: 2,
        customerName: "María Fernández Dávila",
        address: "Calle Los Pinos 182, Miraflores",
        assignedIp: "192.168.10.16",
        installedAt: "2026-08-25T16:00:00Z",
        technicianName: "Carlos Gómez",
        quantity: 1,
        notes: "Migración de HFC a FTTH Wi-Fi 6",
      },
      {
        id: "inst-003",
        tenantId,
        productId: 102,
        customerId: 1,
        customerName: "Carlos Méndez Soto",
        address: "Av. Los Rosales 450, San Isidro",
        assignedIp: "192.168.10.15",
        installedAt: "2026-08-20T11:30:00Z",
        technicianName: "Juan Pérez",
        quantity: 120, // 120 metros de drop
        notes: "Tirada desde caja NAP-04 hasta roseta interior",
      },
    ];
    fs.writeFileSync(filePath, JSON.stringify(starterInstallations, null, 2), "utf-8");
    return starterInstallations;
  }
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveInstallations(tenantId: string, installations: ClientInstallation[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_installations.json");
  fs.writeFileSync(filePath, JSON.stringify(installations, null, 2), "utf-8");
}

export function loadAssignments(tenantId: string): PersonnelAssignment[] {
  const filePath = getTenantFilePath(tenantId, "inventory_assignments.json");
  if (!fs.existsSync(filePath)) {
    const starterAssignments: PersonnelAssignment[] = [
      {
        id: "asg-001",
        tenantId,
        productId: 103, // Casco EPP
        employeeId: 1,
        employeeName: "Juan Pérez (Técnico Alturas)",
        assignedAt: "2026-07-22T08:00:00Z",
        quantity: 1,
        status: "en_uso",
        variantName: "Blanco / Talla Estándar (Liniero)",
        notes: "Asignación semestral de EPP normado",
      },
      {
        id: "asg-002",
        tenantId,
        productId: 103,
        employeeId: 2,
        employeeName: "Carlos Gómez (Técnico Fibra)",
        assignedAt: "2026-07-22T08:15:00Z",
        quantity: 1,
        status: "en_uso",
        variantName: "Azul Eléctrico / Talla Estándar (Técnico)",
        notes: "Asignación semestral de EPP normado",
      },
      {
        id: "asg-003",
        tenantId,
        productId: 101, // Router en cuadrilla de móvil
        employeeId: 1,
        employeeName: "Juan Pérez",
        assignedAt: "2026-09-28T07:30:00Z",
        quantity: 4,
        status: "en_uso",
        notes: "Stock móvil en camioneta para instalaciones del día",
      },
    ];
    fs.writeFileSync(filePath, JSON.stringify(starterAssignments, null, 2), "utf-8");
    return starterAssignments;
  }
  try {
    const stat = fs.statSync(filePath);
    const cached = assignmentsMemCache.get(tenantId);
    if (cached && cached.mtimeMs === stat.mtimeMs) {
      return cached.data;
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    assignmentsMemCache.set(tenantId, { mtimeMs: stat.mtimeMs, data: parsed });
    return parsed;
  } catch {
    return [];
  }
}

export function saveAssignments(tenantId: string, assignments: PersonnelAssignment[]): void {
  const filePath = getTenantFilePath(tenantId, "inventory_assignments.json");
  fs.writeFileSync(filePath, JSON.stringify(assignments, null, 2), "utf-8");
  assignmentsMemCache.delete(tenantId);
}

// REGISTRAR COMPRA (Aumenta stock e inserta movimiento)
export function createPurchase(
  tenantId: string,
  payload: Omit<ProductPurchase, "id" | "tenantId" | "createdAt">
): ProductPurchase {
  const purchases = loadPurchases(tenantId);
  const now = new Date().toISOString();
  const purchaseDate = (payload as any).purchaseDate || payload.date || now.split("T")[0];
  const newPurchase: ProductPurchase = {
    ...payload,
    id: "pch-" + crypto.randomBytes(3).toString("hex"),
    tenantId,
    date: purchaseDate,
    purchaseDate,
    totalCost: Number(payload.quantity) * Number(payload.unitCost),
    createdAt: now,
  };

  purchases.unshift(newPurchase);
  savePurchases(tenantId, purchases);

  // Aumentar stock del producto en el catálogo
  adjustStock(tenantId, payload.productId, {
    type: "in",
    quantity: payload.quantity,
    reason: `Compra Fac #${payload.invoiceNumber} - ${payload.supplier}`,
    operatorName: "Compras / Recepción",
  });

  return newPurchase;
}

// REGISTRAR INSTALACIÓN EN CLIENTE (Disminuye stock de almacén)
export function createClientInstallation(
  tenantId: string,
  payload: Omit<ClientInstallation, "id" | "tenantId">
): ClientInstallation {
  const installations = loadInstallations(tenantId);
  const clientName = (payload as any).clientName || payload.customerName || "Cliente";
  const technicianName = (payload as any).technician || payload.technicianName || "Técnico General";
  const newInstallation: ClientInstallation = {
    ...payload,
    id: "inst-" + crypto.randomBytes(3).toString("hex"),
    tenantId,
    customerName: clientName,
    clientName,
    technicianName,
    technician: technicianName,
  };

  installations.unshift(newInstallation);
  saveInstallations(tenantId, installations);

  // Buscar unidades seleccionadas si se especificó serial/MAC o SKU de unidad
  const products = loadProducts(tenantId);
  const prod = products.find((p) => p.id === payload.productId);
  let selectedUnitSkus: string[] | undefined = (payload as any).selectedUnitSkus;

  if (!selectedUnitSkus && (payload as any).unitSku) {
    selectedUnitSkus = [(payload as any).unitSku];
  }

  if (!selectedUnitSkus && payload.serialOrMac && prod && Array.isArray(prod.itemUnits)) {
    const cleanKey = (s?: string) => (s || "").toLowerCase().replace(/[\s\-_./]/g, "");
    const target = cleanKey(payload.serialOrMac);
    const matchedUnit = prod.itemUnits.find(
      (u) =>
        cleanKey(u.sku) === target ||
        cleanKey(u.barcode) === target ||
        cleanKey(u.serialNumber) === target
    );
    if (matchedUnit) {
      selectedUnitSkus = [matchedUnit.sku];
      if (!matchedUnit.serialNumber) {
        matchedUnit.serialNumber = payload.serialOrMac;
      }
    }
  }

  // Descontar del almacén y registrar la salida como instalada
  adjustStock(tenantId, payload.productId, {
    type: "out",
    quantity: payload.quantity || (selectedUnitSkus ? selectedUnitSkus.length : 1),
    reason: `Instalación Cliente: ${clientName}`,
    operatorName: technicianName,
    technicianName: technicianName,
    selectedUnitSkus,
    targetStatus: "instalado",
  });

  return newInstallation;
}

// ASIGNAR MATERIAL / EPP A PERSONAL
export function createPersonnelAssignment(
  tenantId: string,
  payload: Omit<PersonnelAssignment, "id" | "tenantId">
): PersonnelAssignment {
  const assignments = loadAssignments(tenantId);
  const products = loadProducts(tenantId);
  const product = products.find((p) => p.id === payload.productId);

  const cleanUnitKey = (s?: string) => (s || "").toLowerCase().replace(/[\s\-_./]/g, "");

  let matchedUnitNumber: number | undefined = payload.unitNumber;
  let matchedUnitSku: string | undefined = payload.unitSku;
  let matchedUnitId: string | undefined = payload.itemUnitId;

  // Si tiene unidades individuales y se especificó una unidad (por ID, SKU o variante)
  if (product && Array.isArray(product.itemUnits) && (payload.itemUnitId || payload.unitSku || payload.variantName)) {
    const targetKey = cleanUnitKey(payload.itemUnitId || payload.unitSku || payload.variantName);
    const unit = product.itemUnits.find(
      (u) =>
        (payload.itemUnitId && u.id === payload.itemUnitId) ||
        cleanUnitKey(u.sku) === targetKey ||
        cleanUnitKey(u.id) === targetKey ||
        (payload.variantName && cleanUnitKey(payload.variantName).includes(cleanUnitKey(u.sku)))
    );

    if (unit) {
      unit.status = "en_uso";
      unit.assignedTo = payload.employeeName;
      unit.assignedAt = payload.assignedAt || new Date().toISOString();
      matchedUnitNumber = unit.itemNumber;
      matchedUnitSku = unit.sku;
      matchedUnitId = unit.id;
      saveProducts(tenantId, products);
    }
  }

  const newAssignment: PersonnelAssignment = {
    ...payload,
    productName: payload.productName || product?.name || "Material",
    productSku: payload.productSku || product?.sku || "SKU-GEN",
    productImage: payload.productImage || (product?.images && product.images[0]) || "",
    expirationDate: (payload.expirationDate || product?.expirationDate) ?? undefined,
    alertBeforeDays: (payload.alertBeforeDays !== undefined ? payload.alertBeforeDays : product?.alertBeforeDays) ?? undefined,
    lifespanValue: (payload.lifespanValue !== undefined ? payload.lifespanValue : product?.lifespanValue) ?? undefined,
    lifespanUnit: (payload.lifespanUnit || product?.lifespanUnit) ?? undefined,
    hasLifespanControl: payload.hasLifespanControl !== undefined ? payload.hasLifespanControl : product?.hasLifespanControl,
    id: "asg-" + crypto.randomBytes(3).toString("hex"),
    tenantId,
    unitNumber: matchedUnitNumber,
    unitSku: matchedUnitSku,
    itemUnitId: matchedUnitId,
  };

  assignments.unshift(newAssignment);
  saveAssignments(tenantId, assignments);

  // Descontar del almacén principal
  adjustStock(tenantId, payload.productId, {
    type: "out",
    quantity: payload.quantity,
    reason: `Asignación a técnico: ${payload.employeeName}${matchedUnitSku ? ` [Unidad #${matchedUnitNumber || ""} ${matchedUnitSku}]` : ""}`,
    operatorName: "Despacho Almacén",
  });

  return newAssignment;
}

// ASIGNACIÓN MÚLTIPLE / POR LOTE (VALE DE DESPACHO)
export function createPersonnelAssignmentsBatch(
  tenantId: string,
  employeeId: number | string,
  employeeName: string,
  items: Array<Omit<PersonnelAssignment, "id" | "tenantId" | "employeeId" | "employeeName">>
): PersonnelAssignment[] {
  const created: PersonnelAssignment[] = [];
  for (const item of items) {
    const asg = createPersonnelAssignment(tenantId, {
      ...item,
      employeeId,
      employeeName,
    });
    created.push(asg);
  }
  return created;
}

// DEVOLUCIÓN DE ASIGNACIÓN (TOTAL O PARCIAL)
export function returnPersonnelAssignment(
  tenantId: string,
  assignmentId: string,
  options?: {
    notes?: string;
    condition?: "buen_estado" | "danado" | "observacion";
    quantity?: number;
    failureReason?: string;
  } | string
): PersonnelAssignment | null {
  const assignments = loadAssignments(tenantId);
  const asg = assignments.find((a) => a.id === assignmentId);
  if (!asg || asg.status === "devuelto") return null;

  const notes = typeof options === "string" ? options : options?.notes;
  const condition = typeof options === "object" ? options?.condition || "buen_estado" : "buen_estado";
  const failureReason = typeof options === "object" ? options?.failureReason : undefined;
  const requestedQty = typeof options === "object" && options?.quantity ? Number(options.quantity) : asg.quantity;
  const returnQty = Math.min(Math.max(1, requestedQty || asg.quantity), asg.quantity);
  const isPartial = returnQty < asg.quantity;
  const now = new Date().toISOString();
  const fullNote = [notes, failureReason ? `Motivo: ${failureReason}` : ""].filter(Boolean).join(" • ");

  let targetRecord: PersonnelAssignment = asg;

  if (isPartial) {
    asg.quantity = Number((asg.quantity - returnQty).toFixed(2));
    asg.notes = (asg.notes ? asg.notes + " | " : "") + `Devolución parcial (${returnQty}): ${fullNote || condition}`;
    const partialRecord: PersonnelAssignment = {
      ...asg,
      id: "asg-ret-" + crypto.randomBytes(3).toString("hex"),
      quantity: returnQty,
      status: "devuelto",
      returnCondition: condition,
      returnedAt: now,
      notes: `Devolución parcial (${returnQty}) de ${asg.id}${fullNote ? " | " + fullNote : ""}`,
    };
    assignments.unshift(partialRecord);
    targetRecord = partialRecord;
  } else {
    asg.status = "devuelto";
    asg.returnCondition = condition;
    asg.returnedAt = now;
    if (fullNote) asg.notes = (asg.notes ? asg.notes + " | " : "") + fullNote;
  }

  saveAssignments(tenantId, assignments);

  // Actualizar estado de la unidad individual serializada si existía
  if (!isPartial && (asg.itemUnitId || asg.unitSku)) {
    const products = loadProducts(tenantId);
    const product = products.find((p) => p.id === asg.productId);
    if (product && Array.isArray(product.itemUnits)) {
      const cleanUnitKey = (s?: string) => (s || "").toLowerCase().replace(/[\s\-_./]/g, "");
      const targetKey = cleanUnitKey(asg.itemUnitId || asg.unitSku);
      const unit = product.itemUnits.find(
        (u) => (asg.itemUnitId && u.id === asg.itemUnitId) || cleanUnitKey(u.sku) === targetKey
      );
      if (unit) {
        if (condition === "buen_estado") {
          unit.status = "disponible";
          unit.assignedTo = undefined;
          unit.assignedAt = undefined;
        } else if (condition === "danado") {
          unit.status = "baja";
          unit.conditionStatus = "baja";
        } else {
          unit.conditionStatus = "regular";
        }
        if (fullNote) unit.notes = fullNote;
        saveProducts(tenantId, products);
      }
    }
  }

  // Reingresar stock al almacén principal solo si está en buen estado
  if (condition === "buen_estado") {
    adjustStock(tenantId, asg.productId, {
      type: "in",
      quantity: returnQty,
      reason: `Devolución${isPartial ? " parcial" : ""} de material/EPP por ${asg.employeeName} (Buen estado)${asg.unitSku ? ` [Unidad ${asg.unitSku}]` : ""}`,
      operatorName: "Recepción Almacén",
    });
  } else {
    adjustStock(tenantId, asg.productId, {
      type: "adjustment",
      quantity: 0,
      reason: `Devolución${isPartial ? " parcial" : ""} de ${asg.employeeName} reportada como: ${condition}${failureReason ? ` (${failureReason})` : ""} [Cant: ${returnQty}]${asg.unitSku ? ` [Unidad ${asg.unitSku}]` : ""}`,
      operatorName: "Recepción Almacén",
    });
  }

  return targetRecord;
}

// TRANSFERENCIA DIRECTA ENTRE TÉCNICOS EN CAMPO
export function transferPersonnelAssignment(
  tenantId: string,
  assignmentId: string,
  targetEmployeeId: number | string,
  targetEmployeeName: string,
  options?: { notes?: string; quantity?: number }
): { oldAssignment: PersonnelAssignment; newAssignment: PersonnelAssignment } | null {
  const assignments = loadAssignments(tenantId);
  const asg = assignments.find((a) => a.id === assignmentId);
  if (!asg || asg.status === "devuelto" || asg.status === "baja") return null;

  const qtyToTransfer = Math.min(Math.max(1, Number(options?.quantity) || asg.quantity), asg.quantity);
  const now = new Date().toISOString();
  const transferReason = options?.notes || `Transferencia en campo de ${asg.employeeName} hacia ${targetEmployeeName}`;

  let newAssignment: PersonnelAssignment;

  if (qtyToTransfer >= asg.quantity) {
    // Transferencia total
    asg.status = "devuelto";
    asg.returnedAt = now;
    asg.returnCondition = "buen_estado";
    asg.notes = (asg.notes ? asg.notes + " | " : "") + `Transferido a ${targetEmployeeName}: ${transferReason}`;

    newAssignment = {
      id: `asg-${Math.random().toString(36).substring(2, 8)}`,
      tenantId,
      productId: asg.productId,
      productName: asg.productName,
      productSku: asg.productSku,
      productImage: asg.productImage,
      category: asg.category,
      employeeId: targetEmployeeId,
      employeeName: targetEmployeeName,
      assignedAt: now,
      quantity: qtyToTransfer,
      status: "en_uso",
      variantName: asg.variantName,
      unitSku: asg.unitSku,
      itemUnitId: asg.itemUnitId,
      unitNumber: asg.unitNumber,
      notes: `Recibido por transferencia de ${asg.employeeName}. ${transferReason}`,
    };
    assignments.push(newAssignment);
  } else {
    // Transferencia parcial
    asg.quantity -= qtyToTransfer;
    asg.notes = (asg.notes ? asg.notes + " | " : "") + `Transferidas ${qtyToTransfer} und a ${targetEmployeeName}`;

    newAssignment = {
      id: `asg-${Math.random().toString(36).substring(2, 8)}`,
      tenantId,
      productId: asg.productId,
      productName: asg.productName,
      productSku: asg.productSku,
      productImage: asg.productImage,
      category: asg.category,
      employeeId: targetEmployeeId,
      employeeName: targetEmployeeName,
      assignedAt: now,
      quantity: qtyToTransfer,
      status: "en_uso",
      variantName: asg.variantName,
      notes: `Recibido por transferencia parcial de ${asg.employeeName}. ${transferReason}`,
    };
    assignments.push(newAssignment);
  }

  // Si tiene unidad individual serializada, actualizar custodia en el catálogo
  if (asg.itemUnitId || asg.unitSku) {
    const products = loadProducts(tenantId);
    const product = products.find((p) => p.id === asg.productId);
    if (product && Array.isArray(product.itemUnits)) {
      const cleanUnitKey = (s?: string) => (s || "").toLowerCase().replace(/[\s\-_./]/g, "");
      const targetKey = cleanUnitKey(asg.itemUnitId || asg.unitSku);
      const unit = product.itemUnits.find(
        (u) => (asg.itemUnitId && u.id === asg.itemUnitId) || cleanUnitKey(u.sku) === targetKey
      );
      if (unit) {
        unit.status = "en_uso";
        unit.assignedTo = targetEmployeeName;
        unit.assignedAt = now;
        saveProducts(tenantId, products);
      }
    }
  }

  saveAssignments(tenantId, assignments);
  return { oldAssignment: asg, newAssignment };
}

export function getPersonnelAssignments(
  tenantId: string,
  options?: { employeeId?: string | number; status?: string }
): PersonnelAssignment[] {
  let list = loadAssignments(tenantId);
  const products = loadProducts(tenantId);
  const productMap = new Map<number, InventoryProduct>();
  products.forEach((p) => productMap.set(p.id, p));

  list = list.map((a) => {
    const prod = a.productId ? productMap.get(a.productId) : undefined;
    let name = a.productName;
    let sku = a.productSku;
    let image = a.productImage;
    let category = (a as any).category || (prod as any)?.category || (prod as any)?.categoryName;

    if (!name && prod) name = prod.name;
    if (!sku && prod) sku = prod.sku;
    if (!image && prod) image = (prod as any).image || (prod.images && prod.images[0]);
    image = toLightweightProductImageUrl(tenantId, a.productId, image);

    // Fallbacks para IDs estándar conocidos si faltasen en base de datos
    if (!name) {
      if (a.productId === 103) {
        name = "Casco Dieléctrico con Barbiquejo ANSI Z89.1";
        category = "EPP & Seguridad";
        sku = sku || "EPP-CSK-ANSI";
      } else if (a.productId === 101) {
        name = "Cinta Doble Cara / Material de Sujeción";
        category = "Insumos";
        sku = sku || "PAS-UZQLCB";
      } else if (a.productId === 102) {
        name = "ONT Router ZTE GPON Dual Band";
        category = "Equipos";
        sku = sku || "EQ-VR9UD5";
      } else if (a.productId === 105) {
        name = "ONU GPON Bridge 1GE XPON";
        category = "Equipos";
        sku = sku || "EQ-ONU-1GE";
      }
    }

    return {
      ...a,
      productName: name || a.notes || "Material Telecom",
      productSku: sku || "--",
      productImage: image || undefined,
      category: category || "Insumos",
      unit: (a as any).unit || (prod as any)?.unit || (prod as any)?.measurementUnit || "ud",
      expirationDate: a.expirationDate || prod?.expirationDate || undefined,
      hasLifespanControl: a.hasLifespanControl !== undefined ? a.hasLifespanControl : (prod?.hasLifespanControl || false),
      alertBeforeDays: a.alertBeforeDays !== undefined ? a.alertBeforeDays : (prod?.alertBeforeDays ?? 30),
      lifespanValue: a.lifespanValue !== undefined ? a.lifespanValue : prod?.lifespanValue,
      lifespanUnit: a.lifespanUnit || prod?.lifespanUnit || undefined,
      expectedReturnDate: a.expectedReturnDate || undefined,
    } as PersonnelAssignment;
  });

  if (options?.employeeId) {
    const target = String(options.employeeId).trim();
    list = list.filter((a) => String(a.employeeId).trim() === target);
  }
  if (options?.status) {
    list = list.filter((a) => a.status === options.status);
  }
  return list;
}

// TRAZABILIDAD 360° POR SKU O CÓDIGO DE BARRAS O ID
export function getProductTraceability(
  tenantId: string,
  skuOrBarcodeOrId: string
): ProductTraceabilitySummary | null {
  const rawQuery = (skuOrBarcodeOrId || "").trim();
  if (!rawQuery) return null;

  const needle = rawQuery.toLowerCase();
  const cleanNeedle = needle.replace(/[\s\-_./]/g, "");

  const cleanMatch = (str?: any) => {
    if (str === undefined || str === null || str === "") return false;
    const s = String(str).toLowerCase().trim();
    if (s === needle) return true;
    const c = s.replace(/[\s\-_./]/g, "");
    return c === cleanNeedle;
  };

  let matchedUnit: ProductItemUnit | undefined = undefined;
  let effectiveTenantId = tenantId;
  const products = loadProducts(tenantId);

  // 1. Buscar coincidencia exacta o normalizada (insensible a espacios, guiones o mayúsculas)
  let product = products.find((p) => {
    if (String(p.id) === needle || String(p.id) === cleanNeedle) return true;
    if (cleanMatch(p.sku) || cleanMatch(p.barcode) || cleanMatch(p.unitSku)) return true;
    if (p.variants && p.variants.some((v) => cleanMatch(v.sku) || cleanMatch((v as any).barcode))) return true;

    if (p.itemUnits && p.itemUnits.length > 0) {
      const uMatch = p.itemUnits.find(
        (u) => cleanMatch(u.sku) || cleanMatch(u.barcode) || cleanMatch(u.serialNumber)
      );
      if (uMatch) {
        matchedUnit = uMatch;
        return true;
      }
    }

    return false;
  });

  // 2. Si no hubo coincidencia directa por código, buscar por prefijo de SKU o por nombre
  if (!product) {
    product = products.find((p) => {
      const cSku = (p.sku || "").toLowerCase().replace(/[\s\-_./]/g, "");
      if (cSku && (cleanNeedle.startsWith(cSku) || cSku.startsWith(cleanNeedle))) {
        if (p.itemUnits && p.itemUnits.length > 0) {
          const uMatch = p.itemUnits.find(
            (u) => cleanMatch(u.sku) || cleanMatch(u.barcode) || cleanMatch(u.serialNumber)
          );
          if (uMatch) matchedUnit = uMatch;
        }
        return true;
      }
      return p.name && p.name.toLowerCase().includes(needle);
    });
  }

  // 3. Fallback Multi-tenant: Si no fue hallado en el tenant activo, buscar en los demás tenants
  if (!product) {
    const tenantsBase = path.join(process.cwd(), "data", "tenants");
    if (fs.existsSync(tenantsBase)) {
      try {
        const tenantDirs = fs.readdirSync(tenantsBase).filter((d) => d !== tenantId);
        for (const otherTenant of tenantDirs) {
          const otherProducts = loadProducts(otherTenant);
          const foundOther = otherProducts.find((p) => {
            if (String(p.id) === needle || String(p.id) === cleanNeedle) return true;
            if (cleanMatch(p.sku) || cleanMatch(p.barcode) || cleanMatch(p.unitSku)) return true;
            if (p.variants && p.variants.some((v) => cleanMatch(v.sku) || cleanMatch((v as any).barcode))) return true;
            if (p.itemUnits && p.itemUnits.length > 0) {
              const uMatch = p.itemUnits.find(
                (u) => cleanMatch(u.sku) || cleanMatch(u.barcode) || cleanMatch(u.serialNumber)
              );
              if (uMatch) {
                matchedUnit = uMatch;
                return true;
              }
            }
            return false;
          });

          if (foundOther) {
            product = foundOther;
            effectiveTenantId = otherTenant;
            break;
          }
        }
      } catch (err) {}
    }
  }

  if (!product) return null;

  const allMovements = loadMovements(effectiveTenantId).filter((m) => m.productId === product.id);
  const allPurchases = loadPurchases(effectiveTenantId).filter((p) => p.productId === product.id);
  const allInstallations = loadInstallations(effectiveTenantId).filter((i) => i.productId === product.id);
  const allAssignments = loadAssignments(effectiveTenantId).filter((a) => a.productId === product.id);

  // Cálculo de las 6 tarjetas de información
  const totalPurchasedQty = allPurchases.reduce((acc, p) => acc + (Number(p.quantity) || 0), 0);
  const installedCustomersQty = allInstallations.reduce((acc, i) => acc + (Number(i.quantity) || 0), 0);
  const inPersonnelEppQty = allAssignments
    .filter((a) => a.status === "en_uso" || a.status === "entregado")
    .reduce((acc, a) => acc + (Number(a.quantity) || 0), 0);

  // Movimientos clasificados
  const damagedOrDischarged = allMovements
    .filter((m) => m.type === "out" && /merma|dañado|quemado|baja|garantia|roto/i.test(m.reason))
    .reduce((acc, m) => acc + (Number(m.quantity) || 0), 0);

  const inObservation = allMovements
    .filter((m) => /observacion|taller|laboratorio|prueba/i.test(m.reason))
    .reduce((acc, m) => acc + (Number(m.quantity) || 0), 0);

  const totalRegistered = Math.max(
    product.stock + installedCustomersQty + inPersonnelEppQty + damagedOrDischarged,
    totalPurchasedQty || product.stock
  );

  return {
    product,
    stats: {
      totalRegistered,
      stockAvailable: product.stock,
      installedCustomers: installedCustomersQty,
      damagedOrDischarged,
      inObservation,
      inPersonnelEpp: inPersonnelEppQty,
    },
    movements: allMovements,
    purchases: allPurchases.map((p) => ({
      ...p,
      date: p.date || (p as any).purchaseDate,
      purchaseDate: (p as any).purchaseDate || p.date,
    })),
    installations: allInstallations.map((ins) => ({
      ...ins,
      clientName: (ins as any).clientName || ins.customerName,
      customerName: ins.customerName || (ins as any).clientName,
      technician: (ins as any).technician || ins.technicianName,
      technicianName: ins.technicianName || (ins as any).technician,
    })),
    assignments: allAssignments,
    matchedUnit,
  };
}

// ==========================================
// MÉTRICAS DE INVENTARIO
// ==========================================

export function getInventoryMetrics(tenantId: string): InventoryMetrics {
  const products = loadProducts(tenantId);
  const categories = loadCategories(tenantId);
  const assets = loadAssets(tenantId);

  const activeProducts = products.filter((p) => !p.isDeleted);
  const trashProducts = products.filter((p) => p.isDeleted);

  let totalValuation = 0;
  let criticalCount = 0;
  let lowCount = 0;
  let optimalCount = 0;
  let outOfStockCount = 0;
  let expiringCount = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  activeProducts.forEach((p) => {
    if (p.type === "epp" && p.hasDifferentCostPerVariant && p.variants && p.variants.length > 0) {
      p.variants.forEach((v) => {
        const cost = v.costPrice !== undefined ? v.costPrice : p.baseCost;
        totalValuation += (Number(v.quantity) || 0) * (Number(cost) || 0);
      });
    } else {
      totalValuation += (Number(p.stock) || 0) * (Number(p.baseCost) || 0);
    }

    if (p.status === "out_of_stock") outOfStockCount++;
    else if (p.status === "critical") criticalCount++;
    else if (p.status === "low") lowCount++;
    else optimalCount++;

    if (p.hasLifespanControl && p.expirationDate) {
      const expDate = new Date(p.expirationDate + "T00:00:00");
      if (!isNaN(expDate.getTime())) {
        const diffDays = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        const alertThreshold = p.alertBeforeDays !== undefined && p.alertBeforeDays !== null ? p.alertBeforeDays : 30;
        if (diffDays <= alertThreshold) {
          expiringCount++;
        }
      }
    }
  });

  return {
    totalProducts: activeProducts.length,
    totalValuation: Math.round(totalValuation * 100) / 100,
    criticalStockCount: criticalCount,
    lowStockCount: lowCount,
    optimalStockCount: optimalCount,
    outOfStockCount: outOfStockCount,
    categoriesCount: categories.length,
    trashCount: trashProducts.length,
    assetsCount: assets.length,
    expiringProductsCount: expiringCount,
  };
}



// ==========================================
// ASIGNACIÓN DE EQUIPOS DEL STOCK A NODOS POP
// ==========================================

export function getNodeStock(tenantId: string, assetId: number): any[] {
  const asset = getAssetById(tenantId, assetId);
  if (!asset) return [];
  return (asset as any).nodeStock || [];
}

export function assignStockToNode(
  tenantId: string,
  assetId: number,
  data: {
    productId: number;
    quantity: number;
    rackLocation?: string;
    serialNumber?: string;
    itemUnitId?: string;
    assignedBy?: string;
    notes?: string;
  }
): { success: boolean; message: string; item?: any } {
  const assets = loadAssets(tenantId);
  const assetIndex = assets.findIndex((a) => a.id === assetId);
  if (assetIndex === -1) return { success: false, message: "Nodo no encontrado" };

  const products = loadProducts(tenantId);
  const prodIndex = products.findIndex((p) => p.id === data.productId);
  if (prodIndex === -1) return { success: false, message: "Producto no encontrado en inventario" };

  const product = products[prodIndex];
  const qty = Number(data.quantity) || 1;
  if (qty <= 0) return { success: false, message: "La cantidad debe ser mayor a 0" };

  if (product.stock < qty) {
    return { success: false, message: `Stock insuficiente en almacén (Disponible: ${product.stock}, Solicitado: ${qty})` };
  }

  // 1. Decrementar stock en almacén general
  product.stock -= qty;
  product.updatedAt = new Date().toISOString();

  if (data.itemUnitId && Array.isArray(product.itemUnits)) {
    const unit = product.itemUnits.find((u) => u.id === data.itemUnitId || u.serialNumber === data.serialNumber);
    if (unit) {
      unit.status = "asignado";
      unit.assignedTo = `Nodo POP: ${assets[assetIndex].name}`;
      unit.assignedAt = new Date().toISOString();
    }
  }
  saveProducts(tenantId, products);

  // 2. Registrar movimiento de stock (salida hacia el nodo)
  const now = new Date().toISOString();
  saveMovement(tenantId, {
    id: `mov-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    tenantId,
    productId: product.id,
    productName: product.name,
    type: "out",
    quantity: qty,
    previousStock: product.stock + qty,
    newStock: product.stock,
    reason: `Asignación a Nodo POP: ${assets[assetIndex].name} (${assets[assetIndex].code})`,
    operatorName: data.assignedBy || "Sistema / Inventario",
    timestamp: now,
  });

  // 3. Vincular al nodo
  const nodeAsset = assets[assetIndex] as any;
  if (!Array.isArray(nodeAsset.nodeStock)) {
    nodeAsset.nodeStock = [];
  }

  const newItem = {
    id: `nstk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    assetId,
    assetCode: nodeAsset.code,
    assetName: nodeAsset.name,
    productId: product.id,
    productName: product.name,
    productSku: product.sku,
    productImage: (Array.isArray(product.images) && product.images[0]) || "",
    category: product.categoryName || product.categoryId,
    quantity: qty,
    unitPrice: product.baseCost || 0,
    serialNumber: data.serialNumber || (data.itemUnitId ? "S/N-" + data.itemUnitId : undefined),
    itemUnitId: data.itemUnitId,
    rackLocation: data.rackLocation || "Gabinete Principal",
    assignedDate: now.split("T")[0],
    assignedBy: data.assignedBy || "Personal NOC",
    status: "en_operacion",
    notes: data.notes,
    createdAt: now,
    updatedAt: now,
  };

  nodeAsset.nodeStock.unshift(newItem);
  nodeAsset.updatedAt = now;

  // Registrar en línea de vida del activo
  if (!Array.isArray(nodeAsset.eventHistory)) nodeAsset.eventHistory = [];
  nodeAsset.eventHistory.unshift({
    id: crypto.randomUUID(),
    assetId,
    type: "asignacion" as const,
    title: `Equipamiento Instalado: ${product.name} (x${qty})`,
    description: `Asignación de ${qty} unidad(es) de ${product.name} [SKU: ${product.sku}] al nodo. Ubicación: ${data.rackLocation || "Gabinete Principal"}.`,
    operator: data.assignedBy || "Sistema",
    date: now,
  });

  saveAssets(tenantId, assets);
  return { success: true, message: "Equipo asignado al nodo exitosamente", item: newItem };
}

export function returnStockFromNode(
  tenantId: string,
  assetId: number,
  stockItemId: string,
  data?: { returnedBy?: string; notes?: string }
): { success: boolean; message: string } {
  const assets = loadAssets(tenantId);
  const assetIndex = assets.findIndex((a) => a.id === assetId);
  if (assetIndex === -1) return { success: false, message: "Nodo no encontrado" };

  const nodeAsset = assets[assetIndex] as any;
  if (!Array.isArray(nodeAsset.nodeStock)) return { success: false, message: "No hay stock asignado" };

  const itemIndex = nodeAsset.nodeStock.findIndex((i: any) => i.id === stockItemId);
  if (itemIndex === -1) return { success: false, message: "Artículo asignado no encontrado" };

  const item = nodeAsset.nodeStock[itemIndex];
  if (item.status === "retornado") return { success: false, message: "Este artículo ya fue retornado" };

  // 1. Restaurar stock en almacén central
  const products = loadProducts(tenantId);
  const prodIndex = products.findIndex((p) => p.id === item.productId);
  if (prodIndex !== -1) {
    const product = products[prodIndex];
    product.stock += item.quantity;
    product.updatedAt = new Date().toISOString();

    if (item.itemUnitId && Array.isArray(product.itemUnits)) {
      const unit = product.itemUnits.find((u) => u.id === item.itemUnitId);
      if (unit) {
        unit.status = "disponible";
        unit.assignedTo = undefined;
      }
    }
    saveProducts(tenantId, products);

    // Movimiento de entrada
    const now = new Date().toISOString();
    saveMovement(tenantId, {
      id: `mov-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      tenantId,
      productId: product.id,
      productName: product.name,
      type: "in",
      quantity: item.quantity,
      previousStock: product.stock - item.quantity,
      newStock: product.stock,
      reason: `Retorno desde Nodo POP: ${nodeAsset.name} (${nodeAsset.code})`,
      operatorName: data?.returnedBy || "Personal NOC",
      timestamp: now,
    });
  }

  // 2. Actualizar estado en el nodo
  const now = new Date().toISOString();
  item.status = "retornado";
  item.returnedDate = now.split("T")[0];
  item.updatedAt = now;
  if (data?.notes) {
    item.notes = (item.notes ? item.notes + " | " : "") + `Retornado: ${data.notes}`;
  }

  if (!Array.isArray(nodeAsset.eventHistory)) nodeAsset.eventHistory = [];
  nodeAsset.eventHistory.unshift({
    id: crypto.randomUUID(),
    assetId,
    type: "mantenimiento" as const,
    title: `Equipamiento Retornado a Almacén: ${item.productName}`,
    description: `Se retiró del nodo y devolvió al almacén central ${item.quantity} unidad(es) de ${item.productName}.`,
    operator: data?.returnedBy || "Sistema",
    date: now,
  });

  saveAssets(tenantId, assets);
  return { success: true, message: "Equipo retornado al almacén central exitosamente" };
}

export function updateNodeStockItem(
  tenantId: string,
  assetId: number,
  stockItemId: string,
  data: {
    rackLocation?: string;
    serialNumber?: string;
    status?: string;
    notes?: string;
    quantity?: number;
  }
): { success: boolean; message: string; item?: any } {
  const assets = loadAssets(tenantId);
  const assetIndex = assets.findIndex((a) => a.id === assetId);
  if (assetIndex === -1) return { success: false, message: "Nodo no encontrado" };

  const nodeAsset = assets[assetIndex] as any;
  if (!Array.isArray(nodeAsset.nodeStock)) return { success: false, message: "No hay stock asignado" };

  const itemIndex = nodeAsset.nodeStock.findIndex((i: any) => i.id === stockItemId);
  if (itemIndex === -1) return { success: false, message: "Artículo asignado no encontrado" };

  const item = nodeAsset.nodeStock[itemIndex];
  if (data.rackLocation !== undefined) item.rackLocation = data.rackLocation;
  if (data.serialNumber !== undefined) item.serialNumber = data.serialNumber;
  if (data.status !== undefined) item.status = data.status;
  if (data.notes !== undefined) item.notes = data.notes;
  if (data.quantity !== undefined && Number(data.quantity) > 0) item.quantity = Number(data.quantity);
  item.updatedAt = new Date().toISOString();

  saveAssets(tenantId, assets);
  return { success: true, message: "Equipamiento del nodo actualizado exitosamente", item };
}


// ==========================================
// CHECKLIST DE IMPLEMENTOS DE VEHÍCULOS
// ==========================================
export const DEFAULT_VEHICLE_IMPLEMENTS: Omit<VehicleImplementItem, "id" | "updatedAt">[] = [
  { name: "Extintor PQS 6kg (Vigente y recargado)", category: "emergencia", status: "ok", checked: true, quantity: 1, notes: "Con manómetro en verde y precinto intacto", expirationDate: "2027-06-30" },
  { name: "Botiquín de Primeros Auxilios completo", category: "emergencia", status: "ok", checked: true, quantity: 1, notes: "Normado por MINSA / MTC", expirationDate: "2026-12-31" },
  { name: "Triángulos / Conos de Seguridad (Par)", category: "emergencia", status: "ok", checked: true, quantity: 2, notes: "Reflectivos reglamentarios", expirationDate: "2027-10-31" },
  { name: "Chalecos Reflectivos de Seguridad", category: "seguridad", status: "ok", checked: true, quantity: 2, notes: "Alta visibilidad para personal técnico" },
  { name: "Gata Hidráulica (Capacidad acorde al peso)", category: "mecanica", status: "ok", checked: true, quantity: 1, notes: "Tipo caimán o botella con palanca" },
  { name: "Llave de Ruedas tipo Cruz / Telescópica", category: "mecanica", status: "ok", checked: true, quantity: 1, notes: "En buen estado" },
  { name: "Llanta de Repuesto Operativa", category: "mecanica", status: "ok", checked: true, quantity: 1, notes: "Presión de aire calibrada a 35 PSI" },
  { name: "Cables Pasacorriente para Batería", category: "emergencia", status: "ok", checked: true, quantity: 1, notes: "Calibre 4 AWG con pinzas aisladas", expirationDate: "2028-05-15" },
  { name: "Cable de Remolque / Eslinga con Grilletes", category: "emergencia", status: "ok", checked: true, quantity: 1, notes: "Capacidad mínima 3 Toneladas", expirationDate: "2027-08-30" },
  { name: "Linterna de Mano Recargable / Baterías", category: "herramientas", status: "ok", checked: true, quantity: 1, notes: "LED de alta potencia para inspecciones nocturnas" },
  { name: "Escalera Telescópica de Fibra de Vidrio", category: "herramientas", status: "ok", checked: true, quantity: 1, notes: "Dieléctrica 24 o 28 pasos" },
  { name: "Caja / Maletín de Herramientas Básicas", category: "herramientas", status: "ok", checked: true, quantity: 1, notes: "Alicates, desarmadores, llaves mixtas y cinta aislante" },
  { name: "Documentación FÍSICA (SOAT, TIV, CITV)", category: "documentos", status: "ok", checked: true, quantity: 1, notes: "Originales o copias legalizadas al día" },
  { name: "Medidor / Manómetro de Presión de Llantas", category: "mecanica", status: "ok", checked: true, quantity: 1, notes: "Para control diario antes de ruta" },
];

export function getVehicleChecklist(tenantId: string, assetId: number): VehicleImplementItem[] {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return [];

  if (Array.isArray(asset.vehicleChecklist) && asset.vehicleChecklist.length > 0) {
    return asset.vehicleChecklist;
  }

  // Inicializar checklist por defecto si aún no tiene elementos
  const now = new Date().toISOString();
  const initialItems: VehicleImplementItem[] = DEFAULT_VEHICLE_IMPLEMENTS.map((item, idx) => ({
    id: `imp-${Date.now()}-${idx + 1}-${Math.random().toString(36).substring(2, 5)}`,
    ...item,
    updatedAt: now,
  }));

  asset.vehicleChecklist = initialItems;
  asset.updatedAt = now;
  saveAssets(tenantId, assets);
  return initialItems;
}

export function updateVehicleChecklist(tenantId: string, assetId: number, items: VehicleImplementItem[]): VehicleImplementItem[] {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return [];

  const now = new Date().toISOString();
  asset.vehicleChecklist = items.map((it) => ({
    ...it,
    id: it.id || `imp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    expirationDate: it.category === "emergencia" && it.expirationDate ? it.expirationDate.trim() : null,
    updatedAt: now,
  }));
  asset.updatedAt = now;
  saveAssets(tenantId, assets);
  return asset.vehicleChecklist;
}

export function addVehicleChecklistItem(tenantId: string, assetId: number, itemData: Partial<VehicleImplementItem>): VehicleImplementItem[] {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset) return [];

  if (!Array.isArray(asset.vehicleChecklist)) {
    asset.vehicleChecklist = [];
  }

  const now = new Date().toISOString();
  const category = (itemData.category as any) || "otro";
  const newItem: VehicleImplementItem = {
    id: `imp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: itemData.name?.trim() || "Nuevo Implemento",
    category,
    status: itemData.status || "ok",
    checked: itemData.checked !== undefined ? itemData.checked : true,
    quantity: Number(itemData.quantity) || 1,
    notes: itemData.notes?.trim() || "",
    expirationDate: category === "emergencia" && itemData.expirationDate ? itemData.expirationDate.trim() : null,
    updatedAt: now,
  };

  asset.vehicleChecklist.push(newItem);
  asset.updatedAt = now;
  saveAssets(tenantId, assets);
  return asset.vehicleChecklist;
}

export function removeVehicleChecklistItem(tenantId: string, assetId: number, itemId: string): VehicleImplementItem[] {
  const assets = loadAssets(tenantId);
  const asset = assets.find((a) => a.id === assetId);
  if (!asset || !Array.isArray(asset.vehicleChecklist)) return [];

  asset.vehicleChecklist = asset.vehicleChecklist.filter((it) => it.id !== itemId);
  asset.updatedAt = new Date().toISOString();
  saveAssets(tenantId, assets);
  return asset.vehicleChecklist;
}

// ==========================================
// REGENERACIÓN MASIVA DE SKUs INFINITOS (MODO SUPERMERCADO)
// ==========================================
export function regenerateProductUnitSkusInfinite(
  tenantId: string,
  productId: number
): { success: boolean; product?: InventoryProduct; count: number } {
  const products = loadProducts(tenantId);
  const p = products.find((item) => item.id === productId);
  if (!p) return { success: false, count: 0 };

  ensureItemUnits(p);
  const usedSkus = new Set<string>();
  if (Array.isArray(p.itemUnits)) {
    p.itemUnits.forEach((u) => {
      const newSku = generateInfiniteUnitSku(p.sku, usedSkus);
      usedSkus.add(newSku);
      u.sku = newSku;
      u.barcode = newSku;
    });
  }

  p.updatedAt = new Date().toISOString();
  saveProducts(tenantId, products);
  return { success: true, product: p, count: (p.itemUnits || []).length };
}

export function regenerateAllTenantUnitSkusInfinite(
  tenantId: string
): { success: boolean; productsCount: number; unitsCount: number } {
  const products = loadProducts(tenantId);
  let unitsCount = 0;
  let productsCount = 0;

  for (const p of products) {
    if (p.itemUnits && p.itemUnits.length > 0) {
      const usedSkus = new Set<string>();
      p.itemUnits.forEach((u) => {
        const newSku = generateInfiniteUnitSku(p.sku, usedSkus);
        usedSkus.add(newSku);
        u.sku = newSku;
        u.barcode = newSku;
        unitsCount++;
      });
      p.updatedAt = new Date().toISOString();
      productsCount++;
    }
  }

  if (productsCount > 0) {
    saveProducts(tenantId, products);
  }
  return { success: true, productsCount, unitsCount };
}
