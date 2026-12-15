import { FastifyPluginAsync } from "fastify";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { resolveTenantId, getTenantFilePath, loadTenantsFromDisk } from "../tenants/tenants.service";
import { MobilePushService } from "../mobile/push.service";
import {
  getAssets,
  loadProducts,
  createPersonnelAssignment,
  returnPersonnelAssignment,
  adjustStock,
} from "../inventory/inventory.service";

export interface ApartadoAppPermission {
  id: string;
  name: string;
  description: string;
}

export interface ApartadoAppDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: string;
  badge: string;
  scope?: "tecnicos" | "almacen" | "operaciones";
  permissions: ApartadoAppPermission[];
}

export interface ApartadoConfig {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  themeColor: string;
  routePath: string;
  isActive: boolean;
  exclusiveAccess: boolean; // Si true, el usuario asignado no entra al sistema general, solo a su apartado
  assignedRoleIds: number[];
  assignedUserIds: number[];
  enabledApps: string[];
  enabledPermissions: string[];
  updatedAt: string;
}

export interface FieldInstallationOrder {
  id: string;
  code: string;
  type: "instalacion" | "averia" | "migracion" | "retiro";
  priority: "alta" | "normal" | "urgente";
  status: "pendiente" | "en_camino" | "en_progreso" | "completada";
  customerId?: number;
  customerName: string;
  customerCiz: string;
  customerDni: string;
  customerPhone: string;
  address: string;
  reference?: string;
  planName: string;
  napCode?: string;
  napPort?: string;
  lat?: number;
  lng?: number;
  assignedTechId?: number;
  assignedTechName: string;
  scheduledTime: string;
  scheduledDate: string;
  opticalPowerDbm?: string;
  onuSerial?: string;
  fiberMetersUsed?: number;
  notes?: string;
  completedAt?: string;
  createdAt: string;
}

export interface MaterialFieldRequest {
  id: string;
  type: "solicitud" | "devolucion";
  status: "pendiente" | "en_revision" | "aprobado" | "rechazado";
  techId: number;
  techName: string;
  itemName: string;
  productId?: string | number;
  assignmentId?: string;
  quantity: number;
  unit: string;
  neededDate?: string;
  serialOrMac?: string;
  urgency: "normal" | "alta" | "urgente";
  reason: string;
  evidencePhotos?: string[];
  evidenceVideo?: string;
  adminNote?: string;
  resolvedBy?: string;
  assignmentCreatedId?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface TechAdvanceRequest {
  id: string;
  category: "adelanto_comision" | "viatico_combustible" | "ferreteria_campo" | "otros";
  status: "pendiente" | "aprobado" | "rechazado";
  techId: number;
  techName: string;
  amount: number;
  currency: string;
  reason: string;
  adminNote?: string;
  createdAt: string;
  resolvedAt?: string;
}

export const APARTADO_APPS_CATALOG: ApartadoAppDefinition[] = [
  {
    id: "attendance_gps",
    name: "Asistencia y Marcación GPS",
    shortName: "Asistencia GPS",
    description: "Marcación de entrada, inicio/fin de refrigerio y salida con geolocalización GPS en tiempo real.",
    icon: "clock-gps",
    color: "emerald",
    badge: "GPS Live",
    permissions: [
      { id: "attendance:checkin", name: "Marcar Entrada y Salida", description: "Registrar ingreso y salida con coordenadas GPS" },
      { id: "attendance:lunch", name: "Marcar Refrigerio", description: "Registrar inicio y término de horario de almuerzo" },
      { id: "attendance:history", name: "Ver Mi Historial", description: "Consultar asistencias y puntualidad de la semana/mes" },
    ],
  },
  {
    id: "commissions_advances",
    name: "Comisiones y Adelantos",
    shortName: "Comisiones",
    description: "Consulta de comisiones ganadas por instalaciones, solicitud de adelantos y registro de viáticos.",
    icon: "wallet",
    color: "amber",
    badge: "S/ Pagos",
    permissions: [
      { id: "commissions:view", name: "Ver Mis Comisiones", description: "Consultar comisiones generadas por instalaciones y metas" },
      { id: "advances:request", name: "Solicitar Adelanto / Viático", description: "Enviar solicitud de adelanto o gasto de combustible/campo" },
      { id: "advances:history", name: "Historial de Solicitudes", description: "Ver estado de aprobación de adelantos y descuentos" },
    ],
  },
  {
    id: "nearby_naps",
    name: "Mapas NAP Cercanas",
    shortName: "NAP Cercanas",
    description: "Radar GPS de cajas NAP y mufas FTTH más cercanas a tu ubicación, con puertos libres y ruta.",
    icon: "map-pin",
    color: "blue",
    badge: "FTTH Radar",
    permissions: [
      { id: "naps:view", name: "Ver Cajas NAP por GPS", description: "Localizar cajas NAP cercanas con cálculo de distancia en metros" },
      { id: "naps:ports", name: "Ver Puertos y Potencia", description: "Ver disponibilidad de puertos, hilos y detalles técnicos de la NAP" },
      { id: "naps:navigate", name: "Navegación en 1 Toque", description: "Abrir ruta directa en Google Maps o Waze hacia la caja NAP" },
    ],
  },
  {
    id: "my_stock",
    name: "Mi Stock (Mochila)",
    shortName: "Mi Stock",
    description: "Inventario en mano asignado al técnico: ONUs, routers, bobinas de fibra, herramientas y EPPs.",
    icon: "backpack",
    color: "purple",
    badge: "En Mano",
    permissions: [
      { id: "stock:view", name: "Ver Materiales y Equipos", description: "Consultar ítems activos asignados en su mochila técnica" },
      { id: "stock:serials", name: "Ver Series / MACs y EPPs", description: "Ver números de serie, códigos de barra y vencimiento de EPPs" },
    ],
  },
  {
    id: "qr_scanner",
    name: "Escáner QR / Barras",
    shortName: "Escáner QR",
    description: "Escaneo por cámara de ONUs, routers y materiales para consulta de serie/MAC o asignación inmediata.",
    icon: "qr-code",
    color: "cyan",
    badge: "Cámara",
    permissions: [
      { id: "qr:scan_verify", name: "Escanear y Verificar Equipo", description: "Leer código QR o barras con cámara para ver trazabilidad y estado" },
      { id: "qr:assign_client", name: "Instalar Equipo Escaneado", description: "Vincular equipo escaneado directamente a un cliente en campo" },
    ],
  },
  {
    id: "material_requests",
    name: "Solicitar y Devolver Material",
    shortName: "Pedidos / Devol.",
    description: "Solicitudes rápidas de reposición a almacén y devolución de materiales o equipos sobrantes.",
    icon: "arrows-exchange",
    color: "indigo",
    badge: "Almacén",
    permissions: [
      { id: "materials:request", name: "Solicitar Material a Almacén", description: "Crear pedido de ONUs, fibra, conectores o herramientas" },
      { id: "materials:return", name: "Devolver Material de Mochila", description: "Registrar devolución de equipos o sobrantes al almacén" },
    ],
  },
  {
    id: "my_installations",
    name: "Mis Instalaciones",
    shortName: "Instalaciones",
    description: "Agenda diaria de altas FTTH, averías y migraciones con reporte de potencia óptica y cierre en campo.",
    icon: "wrench-check",
    color: "rose",
    badge: "Agenda Hoy",
    permissions: [
      { id: "installations:view", name: "Ver Agenda de Visitas", description: "Ver órdenes de instalación y soporte asignadas al técnico" },
      { id: "installations:complete", name: "Iniciar y Finalizar Orden", description: "Cambiar estado en camino/en progreso y cerrar acta con potencia dBm" },
      { id: "installations:consume_stock", name: "Descontar Material en Cierre", description: "Descontar automáticamente ONU y metraje de fibra de su mochila" },
    ],
  },
  {
    id: "active_orders",
    name: "Órdenes Activas",
    shortName: "Órdenes Activas",
    description: "Órdenes técnicas asignadas en curso (instalaciones, averías y visitas) con ruta GPS, llamada rápida y cierre en campo.",
    icon: "clipboard-list",
    color: "blue",
    badge: "En Curso",
    scope: "tecnicos",
    permissions: [
      { id: "orders:view", name: "Ver Órdenes Activas", description: "Consultar órdenes técnicas asignadas al técnico" },
      { id: "orders:update", name: "Actualizar y Finalizar Órdenes", description: "Cambiar estado en ruta/en proceso y cerrar órdenes con potencia dBm" },
    ],
  },
  {
    id: "support_tickets",
    name: "Tickets de Soporte",
    shortName: "Tickets Soporte",
    description: "Tickets de soporte asignados desde Mensajes con el detalle del asunto, prioridad, cliente y seguimiento de atención.",
    icon: "ticket-support",
    color: "rose",
    badge: "Soporte",
    scope: "tecnicos",
    permissions: [
      { id: "tickets:view", name: "Ver Tickets Asignados", description: "Consultar tickets de soporte asignados desde Mensajes/CRM" },
      { id: "tickets:update", name: "Atender y Resolver Tickets", description: "Actualizar estado (en camino, en proceso, resuelto) y registrar notas técnicas" },
    ],
  },
  {
    id: "ciz_search",
    name: "Buscador CIZ",
    shortName: "Buscador CIZ",
    description: "Búsqueda ultrarrápida de abonados por CIZ, DNI, nombre o PPPoE con diagnóstico de red y señal.",
    icon: "search-ciz",
    color: "sky",
    badge: "Diagnóstico",
    scope: "tecnicos",
    permissions: [
      { id: "ciz:search", name: "Buscar por CIZ / DNI / Nombre", description: "Consultar ficha técnica, dirección GPS, NAP y plan del cliente" },
      { id: "ciz:diagnostics", name: "Test Ping y Potencia Óptica", description: "Ejecutar diagnóstico rápido de conectividad y estado PPPoE" },
      { id: "ciz:reactivate", name: "Reactivar / Refrescar Puerto", description: "Solicitar o ejecutar reconexión rápida de servicio en campo" },
    ],
  },
  // =========================================================================
  // APPS DEL APARTADO ALMACÉN POS (TurboAlmacén)
  // =========================================================================
  {
    id: "almacen_dispatch",
    name: "Despacho Rápido POS",
    shortName: "Despacho",
    description: "Caja rápida con pistola láser/cámara para armar canasta, despachar a técnicos y atender pedidos de TurboTech.",
    icon: "dispatch-pos",
    color: "emerald",
    badge: "Caja POS",
    scope: "almacen",
    permissions: [
      { id: "almacen:dispatch", name: "Despachar a Técnicos", description: "Escanear y asignar equipos/materiales en lote a la mochila del técnico" },
      { id: "almacen:approve_requests", name: "Atender Pedidos de Campo", description: "Aprobar o rechazar solicitudes de material enviadas desde TurboTech" },
      { id: "almacen:print_ticket", name: "Imprimir Ticket Térmico", description: "Emitir comprobante térmico 58mm/80mm al confirmar despacho" },
    ],
  },
  {
    id: "almacen_returns",
    name: "Devoluciones Express",
    shortName: "Devoluciones",
    description: "Retorno inmediato de equipos y sobrantes desde técnicos escaneando serie/código o por asignación.",
    icon: "returns-box",
    color: "amber",
    badge: "Retornos",
    scope: "almacen",
    permissions: [
      { id: "almacen:return", name: "Registrar Devolución", description: "Reingresar equipos devueltos a stock disponible o marcarlos dañados" },
    ],
  },
  {
    id: "almacen_purchases",
    name: "Ingreso de Compras",
    shortName: "Compras",
    description: "Recepción rápida de facturas y lotes al Kardex con actualización instantánea de stock y costos.",
    icon: "purchase-in",
    color: "blue",
    badge: "Ingresos",
    scope: "almacen",
    permissions: [
      { id: "almacen:purchase", name: "Registrar Compras / Stock", description: "Ingresar nuevas compras con proveedor, comprobante y costo unitario" },
    ],
  },
  {
    id: "almacen_transfers",
    name: "Transferencias (Técnicos / Nodos)",
    shortName: "Transferencias",
    description: "Traspaso ágil de equipos entre técnicos o asignación y retorno de stock hacia nodos POP.",
    icon: "arrows-exchange",
    color: "indigo",
    badge: "Traslados",
    scope: "almacen",
    permissions: [
      { id: "almacen:transfer_tech", name: "Transferir entre Técnicos", description: "Reasignar material de un técnico a otro con trazabilidad" },
      { id: "almacen:transfer_node", name: "Asignar / Retornar en Nodos", description: "Enviar o retirar stock desde nodos POP de infraestructura" },
    ],
  },
  {
    id: "almacen_epp",
    name: "Control de EPP & Vigencias",
    shortName: "Control EPP",
    description: "Semáforo de equipos de protección personal: vencimientos, inspecciones, recambios y entregas por talla.",
    icon: "shield-epp",
    color: "rose",
    badge: "Seguridad",
    scope: "almacen",
    permissions: [
      { id: "almacen:epp_view", name: "Monitorear Semáforo EPP", description: "Ver estado, caducidad y alertas de EPPs asignados y en almacén" },
      { id: "almacen:epp_inspect", name: "Registrar Inspección / Recambio", description: "Actualizar condición y fecha de inspección de unidades EPP" },
    ],
  },
  {
    id: "almacen_verify_labels",
    name: "Verificador y Etiquetas",
    shortName: "Verificador",
    description: "Consulta instantánea de stock/ubicación/trazabilidad por código e impresión de etiquetas térmicas.",
    icon: "qr-code",
    color: "cyan",
    badge: "Escáner",
    scope: "almacen",
    permissions: [
      { id: "almacen:verify", name: "Verificar Producto / Trazabilidad", description: "Consultar ubicación, stock y asignaciones escaneando código" },
      { id: "almacen:print_labels", name: "Imprimir Etiquetas de Barras", description: "Generar etiquetas térmicas de SKU/código de barras para estantes y unidades" },
    ],
  },
  // =========================================================================
  // APPS DEL APARTADO OPERACIONES (TurboOps)
  // =========================================================================
  {
    id: "ops_dispatch",
    name: "Despacho y Órdenes de Campo",
    shortName: "Despacho",
    description: "Creación, asignación a cuadrillas, reprogramación y seguimiento en vivo de instalaciones, averías y migraciones FTTH.",
    icon: "clipboard-list",
    color: "amber",
    badge: "Despacho",
    scope: "operaciones",
    permissions: [
      { id: "ops:orders_view", name: "Ver Órdenes de Campo", description: "Consultar agenda completa de instalaciones, averías y migraciones" },
      { id: "ops:orders_create", name: "Crear Órdenes Operativas", description: "Programar nuevas órdenes de instalación, soporte o migración" },
      { id: "ops:orders_assign", name: "Asignar y Cambiar Estados", description: "Reasignar técnicos/cuadrillas, prioridad y estado de órdenes" },
    ],
  },
  {
    id: "ops_crews",
    name: "Cuadrillas y Asistencia GPS",
    shortName: "Cuadrillas",
    description: "Monitoreo en tiempo real de técnicos activos en campo, marcaciones GPS de entrada/almuerzo/salida y carga operativa.",
    icon: "users-gps",
    color: "emerald",
    badge: "GPS Live",
    scope: "operaciones",
    permissions: [
      { id: "ops:crews_view", name: "Monitorear Cuadrillas en Vivo", description: "Ver asistencia GPS del día, ubicación y carga de órdenes por técnico" },
      { id: "ops:crews_manage", name: "Coordinar Turnos y Rutas", description: "Rebalancear órdenes entre técnicos disponibles en campo" },
    ],
  },
  {
    id: "ops_materials_approvals",
    name: "Aprobación de Material y Viáticos",
    shortName: "Aprobaciones",
    description: "Bandeja de autorización rápida para pedidos/devoluciones de material y adelantos o viáticos enviados desde TurboTech.",
    icon: "check-double",
    color: "blue",
    badge: "Autorizaciones",
    scope: "operaciones",
    permissions: [
      { id: "ops:materials_approve", name: "Aprobar / Rechazar Material", description: "Resolver solicitudes y devoluciones de material de campo" },
      { id: "ops:advances_approve", name: "Aprobar / Rechazar Viáticos", description: "Autorizar adelantos de comisión, combustible y gastos de campo" },
    ],
  },
  {
    id: "ops_noc_network",
    name: "Supervisión NOC y Red FTTH",
    shortName: "Red & NOC",
    description: "Estado de routers MikroTik/OLTs, pruebas rápidas de conectividad y diagnóstico de abonados por CIZ/DNI.",
    icon: "server-noc",
    color: "cyan",
    badge: "NOC",
    scope: "operaciones",
    permissions: [
      { id: "ops:network_view", name: "Ver Equipos y Diagnóstico CIZ", description: "Consultar routers/OLTs y ficha óptica de clientes por CIZ" },
      { id: "ops:network_control", name: "Ejecutar Test de Conexión", description: "Probar conectividad y estado operativo de nodos de red" },
    ],
  },
  {
    id: "ops_actas_qa",
    name: "Actas y Control de Calidad",
    shortName: "Actas & QA",
    description: "Auditoría de actas de instalación y soporte: folios, firmas digitales de conformidad y potencia óptica de cierre.",
    icon: "file-check",
    color: "indigo",
    badge: "Calidad",
    scope: "operaciones",
    permissions: [
      { id: "ops:actas_view", name: "Auditar Actas de Campo", description: "Revisar folios, firmas de clientes y parámetros ópticos registrados" },
      { id: "ops:actas_manage", name: "Gestionar Observaciones QA", description: "Validar cierres técnicos y seguimiento de actas pendientes" },
    ],
  },
  {
    id: "ops_sla_reports",
    name: "Tablero SLA y Productividad",
    shortName: "SLA & Métricas",
    description: "Indicadores clave de operaciones: cumplimiento diario, averías urgentes, tiempos de cierre y exportación CSV.",
    icon: "chart-bar",
    color: "rose",
    badge: "KPIs",
    scope: "operaciones",
    permissions: [
      { id: "ops:sla_view", name: "Ver Tablero SLA", description: "Visualizar métricas de cumplimiento, pendientes y productividad" },
      { id: "ops:sla_export", name: "Exportar Reporte Operativo", description: "Descargar resumen de órdenes y cumplimiento en CSV" },
    ],
  },
  {
    id: "ops_map",
    name: "Mapa Operativo & FTTH",
    shortName: "Mapa",
    description: "Mapa interactivo con nodos NAP/OLT, trazado de fibra, áreas de cobertura, órdenes de campo y cuadrillas GPS en vivo.",
    icon: "map-pin",
    color: "teal",
    badge: "Mapa Live",
    scope: "operaciones",
    permissions: [
      { id: "ops:map_view", name: "Ver Mapa Operativo", description: "Visualizar infraestructura FTTH, órdenes de campo y cuadrillas GPS" },
    ],
  },
];

function getDefaultAlmacenApartado(): ApartadoConfig {
  const almacenApps = APARTADO_APPS_CATALOG.filter((a) => a.scope === "almacen");
  return {
    id: "apt-almacen",
    slug: "almacen",
    name: "Apartado Almacén POS (TurboAlmacén)",
    subtitle: "Terminal Rápida de Almacén, Pistola & Tickets",
    description: "Interfaz ágil tipo caja/supermercado para PC, laptop y móvil con lector láser/cámara, despacho a técnicos, devoluciones, compras, transferencias, control de EPP e impresión térmica.",
    icon: "warehouse",
    themeColor: "#10b981",
    routePath: "/almacen",
    isActive: true,
    exclusiveAccess: true,
    assignedRoleIds: [5],
    assignedUserIds: [],
    enabledApps: almacenApps.map((a) => a.id),
    enabledPermissions: almacenApps.flatMap((a) => a.permissions.map((p) => p.id)),
    updatedAt: new Date().toISOString(),
  };
}

function getDefaultOperacionesApartado(): ApartadoConfig {
  const opsApps = APARTADO_APPS_CATALOG.filter((a) => a.scope === "operaciones");
  return {
    id: "apt-operaciones",
    slug: "operaciones",
    name: "Apartado Operaciones (TurboOps)",
    subtitle: "Centro de Control Operativo, Cuadrillas & NOC",
    description: "Portal de coordinación operativa para jefes de operaciones y supervisores: despacho de órdenes, monitoreo GPS de cuadrillas, aprobaciones de material/viáticos, actas QA, NOC y métricas SLA.",
    icon: "activity",
    themeColor: "#f59e0b",
    routePath: "/operaciones",
    isActive: true,
    exclusiveAccess: true,
    assignedRoleIds: [6],
    assignedUserIds: [],
    enabledApps: opsApps.map((a) => a.id),
    enabledPermissions: opsApps.flatMap((a) => a.permissions.map((p) => p.id)),
    updatedAt: new Date().toISOString(),
  };
}

function getDefaultApartados(): ApartadoConfig[] {
  const techApps = APARTADO_APPS_CATALOG.filter((a) => !a.scope || a.scope === "tecnicos");
  const allAppIds = techApps.map((a) => a.id);
  const allPermIds = techApps.flatMap((a) => a.permissions.map((p) => p.id));

  return [
    {
      id: "apt-tecnicos",
      slug: "tecnicos",
      name: "Apartado Técnico Móvil (TurboTech)",
      subtitle: "Super-App de Campo FTTH & Soporte",
      description: "Portal móvil exclusivo con accesos directos rápidos para técnicos instaladores y cuadrillas de planta externa, sin acceso al panel administrativo general.",
      icon: " smartphone",
      themeColor: "#2563eb",
      routePath: "/tech",
      isActive: true,
      exclusiveAccess: true,
      assignedRoleIds: [4], // Rol 4 = Soporte Técnico en Campo
      assignedUserIds: [],
      enabledApps: allAppIds,
      enabledPermissions: allPermIds,
      updatedAt: new Date().toISOString(),
    },
    getDefaultAlmacenApartado(),
    getDefaultOperacionesApartado(),
  ];
}

export function loadApartadosForTenant(tenantId: string): ApartadoConfig[] {
  const filePath = getTenantFilePath(tenantId, "apartados.json");
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed) && parsed.length > 0) {
        let changed = false;
        // Garantizar que los tenants existentes reciban automáticamente Almacén POS y Operaciones
        const hasAlmacen = parsed.some((a: ApartadoConfig) => a.id === "apt-almacen" || a.slug === "almacen");
        if (!hasAlmacen) {
          parsed.push(getDefaultAlmacenApartado());
          changed = true;
        }
        const hasOperaciones = parsed.some((a: ApartadoConfig) => a.id === "apt-operaciones" || a.slug === "operaciones");
        if (!hasOperaciones) {
          parsed.push(getDefaultOperacionesApartado());
          changed = true;
        } else {
          const opsApt = parsed.find((a: ApartadoConfig) => a.id === "apt-operaciones" || a.slug === "operaciones");
          if (opsApt && Array.isArray(opsApt.enabledApps) && !opsApt.enabledApps.includes("ops_map")) {
            opsApt.enabledApps.push("ops_map");
            if (Array.isArray(opsApt.enabledPermissions) && !opsApt.enabledPermissions.includes("ops:map_view")) {
              opsApt.enabledPermissions.push("ops:map_view");
            }
            changed = true;
          }
        }
        // Garantizar que el apartado técnico existente reciba las apps Órdenes Activas y Tickets de Soporte
        const techApt = parsed.find((a: ApartadoConfig) => a.id === "apt-tecnicos" || a.slug === "tecnicos");
        if (techApt) {
          if (!Array.isArray(techApt.enabledApps)) techApt.enabledApps = [];
          if (!Array.isArray(techApt.enabledPermissions)) techApt.enabledPermissions = [];
          const newTechApps: Array<{ id: string; perms: string[] }> = [
            { id: "active_orders", perms: ["orders:view", "orders:update"] },
            { id: "support_tickets", perms: ["tickets:view", "tickets:update"] },
          ];
          for (const item of newTechApps) {
            if (!techApt.enabledApps.includes(item.id)) {
              techApt.enabledApps.push(item.id);
              for (const perm of item.perms) {
                if (!techApt.enabledPermissions.includes(perm)) {
                  techApt.enabledPermissions.push(perm);
                }
              }
              changed = true;
            }
          }
        }
        if (changed) {
          saveApartadosForTenant(tenantId, parsed);
        }
        return parsed;
      }
    }
  } catch (err) {
    console.error(`[Apartados] Error cargando apartados para ${tenantId}:`, err);
  }
  const defaults = getDefaultApartados();
  saveApartadosForTenant(tenantId, defaults);
  return defaults;
}

export function saveApartadosForTenant(tenantId: string, list: ApartadoConfig[]): void {
  const filePath = getTenantFilePath(tenantId, "apartados.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.error(`[Apartados] Error guardando apartados para ${tenantId}:`, err);
  }
}

export function syncUserApartadoLink(
  tenantId: string,
  userId: number,
  accessTarget: "system" | "apartado",
  assignedApartadoId?: string
): ApartadoConfig | null {
  if (!Number.isFinite(userId) || userId <= 0) return null;
  const apartados = loadApartadosForTenant(tenantId);
  let linkedApartado: ApartadoConfig | null = null;
  let changed = false;
  const targetKey = (assignedApartadoId || "").trim();

  for (const apt of apartados) {
    if (!Array.isArray(apt.assignedUserIds)) {
      apt.assignedUserIds = [];
    }
    const isTarget = accessTarget === "apartado" && targetKey !== "" && (apt.id === targetKey || apt.slug === targetKey);
    const hasUser = apt.assignedUserIds.includes(userId);

    if (isTarget) {
      linkedApartado = apt;
      if (!hasUser) {
        apt.assignedUserIds.push(userId);
        apt.updatedAt = new Date().toISOString();
        changed = true;
      }
    } else if (hasUser) {
      apt.assignedUserIds = apt.assignedUserIds.filter((id) => id !== userId);
      apt.updatedAt = new Date().toISOString();
      changed = true;
    }
  }

  if (changed) {
    saveApartadosForTenant(tenantId, apartados);
  }
  return linkedApartado;
}

function loadCustomersForSeed(tenantId: string): any[] {
  const filePath = getTenantFilePath(tenantId, "customers.json");
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed)) return parsed;
    }
    if (tenantId === "turbonetwork") {
      const rootCustomers = path.resolve(process.cwd(), "data", "customers.json");
      if (fs.existsSync(rootCustomers)) {
        const parsed = JSON.parse(fs.readFileSync(rootCustomers, "utf-8"));
        if (Array.isArray(parsed)) return parsed;
      }
    }
  } catch {}
  return [];
}

function loadInstallationsForTenant(tenantId: string): FieldInstallationOrder[] {
  const filePath = getTenantFilePath(tenantId, "apartado_installations.json");
  const legacyDemoIds = new Set(["ORD-1001", "ORD-1002", "ORD-1003"]);
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter((item: any) => item && !legacyDemoIds.has(String(item.id || "")));
        if (cleaned.length !== parsed.length) {
          saveInstallationsForTenant(tenantId, cleaned);
        }
        return cleaned;
      }
    }
  } catch {}
  return [];
}

export function syncInstallationOrderFromActa(tenantId: string, acta: any): FieldInstallationOrder | null {
  if (!acta) return null;
  const techIdRaw = String(acta.detallesServicio?.tecnicoId || "").trim();
  const techNameRaw = String(acta.detallesServicio?.tecnicoNombre || "").trim();
  if (!techIdRaw && !techNameRaw) return null;

  const list = loadInstallationsForTenant(tenantId);
  const orderId = `ACTA-${acta.id}`;
  const existingIdx = list.findIndex((o) => o.id === orderId || o.code === acta.folioCompleto);

  const tipoLower = String(acta.detallesServicio?.tipo || "").toLowerCase();
  const orderType: FieldInstallationOrder["type"] = tipoLower.includes("aver") || tipoLower.includes("mant")
    ? "averia"
    : tipoLower.includes("migra")
    ? "migracion"
    : tipoLower.includes("retiro")
    ? "retiro"
    : "instalacion";

  const estadoActa = String(acta.detallesServicio?.estadoFinal || "");
  const orderStatus: FieldInstallationOrder["status"] =
    estadoActa === "Finalizada (Éxito)"
      ? "completada"
      : estadoActa === "En Proceso"
      ? "en_progreso"
      : "pendiente";

  const numericTechId = Number(techIdRaw);
  const entry: FieldInstallationOrder = {
    id: existingIdx >= 0 ? list[existingIdx].id : orderId,
    code: acta.folioCompleto || (existingIdx >= 0 ? list[existingIdx].code : `ORD-${Date.now().toString().slice(-4)}`),
    type: orderType,
    priority: "normal",
    status: orderStatus,
    customerId: acta.cliente?.customerId ? Number(acta.cliente.customerId) : undefined,
    customerName: acta.cliente?.nombreCompleto || "Cliente",
    customerCiz: acta.cliente?.customerId ? `CIZ-${String(acta.cliente.customerId).padStart(4, "0")}` : (acta.cliente?.dniRuc || "S/C"),
    customerDni: acta.cliente?.dniRuc || "",
    customerPhone: acta.cliente?.whatsappPrincipal || acta.cliente?.celularAlternativo || "",
    address: [acta.cliente?.direccion, acta.cliente?.distrito].filter(Boolean).join(" - ") || "Sin dirección",
    reference: acta.cliente?.referencia || "",
    planName: acta.detallesServicio?.servicioContratadoNombre || "Sin plan",
    napCode: acta.plantaExterna?.napCaja || "",
    napPort: acta.plantaExterna?.puerto || "",
    lat: acta.cliente?.latitud ? Number(acta.cliente.latitud) : undefined,
    lng: acta.cliente?.longitud ? Number(acta.cliente.longitud) : undefined,
    assignedTechId: isFinite(numericTechId) && numericTechId > 0 ? numericTechId : undefined,
    assignedTechName: techNameRaw || "Técnico",
    scheduledTime: acta.detallesServicio?.horaInicio || "09:00",
    scheduledDate: acta.detallesServicio?.fecha || new Date().toISOString().slice(0, 10),
    opticalPowerDbm: acta.plantaExterna?.potenciaDbm || undefined,
    notes: acta.observaciones || "",
    completedAt: orderStatus === "completada" ? new Date().toISOString() : undefined,
    createdAt: existingIdx >= 0 ? list[existingIdx].createdAt : new Date().toISOString(),
  };

  if (existingIdx >= 0) {
    list[existingIdx] = { ...list[existingIdx], ...entry };
  } else {
    list.unshift(entry);
  }
  saveInstallationsForTenant(tenantId, list);
  return entry;
}

function saveInstallationsForTenant(tenantId: string, list: FieldInstallationOrder[]): void {
  const filePath = getTenantFilePath(tenantId, "apartado_installations.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf-8");
  } catch {}
}

function saveMaterialEvidenceDataUrl(dataUrl: string, prefix: string): string {
  if (!dataUrl || typeof dataUrl !== "string") return "";
  if (dataUrl.startsWith("/api/apartados/material-evidence/")) return dataUrl;
  const match = dataUrl.match(/^data:([a-z0-9/+.-]+);base64,(.+)$/i);
  if (!match) return "";
  const mime = match[1].toLowerCase();
  const base64Body = match[2];
  let ext = "bin";
  if (mime.includes("jpeg") || mime.includes("jpg")) ext = "jpg";
  else if (mime.includes("png")) ext = "png";
  else if (mime.includes("webp")) ext = "webp";
  else if (mime.includes("mp4")) ext = "mp4";
  else if (mime.includes("webm")) ext = "webm";
  else if (mime.includes("quicktime") || mime.includes("mov")) ext = "mov";
  else if (mime.includes("3gpp")) ext = "3gp";

  const dir = path.resolve(process.cwd(), "data", "uploads", "material-evidence");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const fileName = `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  const fullPath = path.join(dir, fileName);
  fs.writeFileSync(fullPath, Buffer.from(base64Body, "base64"));
  return `/api/apartados/material-evidence/${fileName}`;
}

function loadMaterialRequestsForTenant(tenantId: string): MaterialFieldRequest[] {
  const filePath = getTenantFilePath(tenantId, "apartado_material_requests.json");
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

function saveMaterialRequestsForTenant(tenantId: string, list: MaterialFieldRequest[]): void {
  const filePath = getTenantFilePath(tenantId, "apartado_material_requests.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf-8");
  } catch {}
}

function loadAdvancesForTenant(tenantId: string): TechAdvanceRequest[] {
  const filePath = getTenantFilePath(tenantId, "apartado_advances.json");
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

function saveAdvancesForTenant(tenantId: string, list: TechAdvanceRequest[]): void {
  const filePath = getTenantFilePath(tenantId, "apartado_advances.json");
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf-8");
  } catch {}
}

export const apartadosRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Catálogo maestro de mini-aplicaciones y permisos de apartados
  fastify.get("/apartados/catalog", async (_request, reply) => {
    return reply.send({
      success: true,
      data: APARTADO_APPS_CATALOG,
    });
  });

  // 2. Listar todos los apartados configurados para el tenant activo
  fastify.get("/apartados", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const apartados = loadApartadosForTenant(tenantId);
    const installations = loadInstallationsForTenant(tenantId);
    const materialRequests = loadMaterialRequestsForTenant(tenantId);
    const advances = loadAdvancesForTenant(tenantId);

    return reply.send({
      success: true,
      tenantId,
      data: apartados,
      catalog: APARTADO_APPS_CATALOG,
      stats: {
        totalApartados: apartados.length,
        activeApartados: apartados.filter((a) => a.isActive).length,
        pendingInstallations: installations.filter((i) => i.status !== "completada").length,
        pendingMaterialRequests: materialRequests.filter((m) => m.status === "pendiente").length,
        pendingAdvances: advances.filter((ad) => ad.status === "pendiente").length,
      },
    });
  });

  // 3. Consultar si un usuario/rol tiene acceso exclusivo a un apartado y obtener sus apps/permisos
  fastify.get("/apartados/my-access", async (request, reply) => {
    const query = request.query as { userId?: string; roleId?: string; slug?: string; tenantId?: string; apartadoId?: string };
    const authAssignedTenant =
      request.authUser?.assignedTenantId && request.authUser.assignedTenantId !== "*"
        ? request.authUser.assignedTenantId.trim().toLowerCase()
        : "";
    const tenantId =
      (query.tenantId && query.tenantId.trim().toLowerCase()) ||
      authAssignedTenant ||
      resolveTenantId(request);
    const userId = Number(query.userId || request.authUser?.sub || 0);
    const roleId = Number(query.roleId || request.authUser?.roleId || 0);
    const slug = (query.slug || "tecnicos").trim();
    const apartadoId = (query.apartadoId || "").trim();

    const apartados = loadApartadosForTenant(tenantId);
    let matched: ApartadoConfig | undefined;

    if (apartadoId) {
      matched = apartados.find((a) => a.isActive && (a.id === apartadoId || a.slug === apartadoId));
    }
    if (!matched && userId > 0) {
      matched = apartados.find((a) => a.isActive && Array.isArray(a.assignedUserIds) && a.assignedUserIds.includes(userId));
    }
    if (!matched && roleId > 0) {
      matched = apartados.find((a) => a.isActive && Array.isArray(a.assignedRoleIds) && a.assignedRoleIds.includes(roleId));
    }
    if (!matched && slug) {
      matched = apartados.find((a) => a.slug === slug) || apartados[0];
    }

    const activeApps = APARTADO_APPS_CATALOG.filter((app) =>
      matched ? matched.enabledApps.includes(app.id) : true
    );

    return reply.send({
      success: true,
      apartado: matched || apartados[0],
      apps: activeApps,
      catalog: APARTADO_APPS_CATALOG,
    });
  });

  // 4. Crear un nuevo Apartado personalizado
  fastify.post("/apartados", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<ApartadoConfig>;
    if (!body.name || !body.name.trim()) {
      return reply.status(400).send({ success: false, message: "El nombre del apartado es obligatorio" });
    }

    const apartados = loadApartadosForTenant(tenantId);
    const slug = (body.slug || body.name)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const defaultApps = Array.isArray(body.enabledApps) && body.enabledApps.length > 0
      ? body.enabledApps
      : APARTADO_APPS_CATALOG.map((a) => a.id);

    const defaultPerms = Array.isArray(body.enabledPermissions) && body.enabledPermissions.length > 0
      ? body.enabledPermissions
      : APARTADO_APPS_CATALOG.filter((a) => defaultApps.includes(a.id)).flatMap((a) => a.permissions.map((p) => p.id));

    const newApartado: ApartadoConfig = {
      id: `apt-${Date.now()}`,
      slug: slug || `apartado-${Date.now()}`,
      name: body.name.trim(),
      subtitle: body.subtitle?.trim() || "Portal Operativo Móvil",
      description: body.description?.trim() || "Apartado rápido con accesos directos personalizados.",
      icon: body.icon || "smartphone",
      themeColor: body.themeColor || "#2563eb",
      routePath: body.routePath || `/tech?apartado=${slug}`,
      isActive: body.isActive !== undefined ? !!body.isActive : true,
      exclusiveAccess: body.exclusiveAccess !== undefined ? !!body.exclusiveAccess : true,
      assignedRoleIds: Array.isArray(body.assignedRoleIds) ? body.assignedRoleIds.map(Number) : [],
      assignedUserIds: Array.isArray(body.assignedUserIds) ? body.assignedUserIds.map(Number) : [],
      enabledApps: defaultApps,
      enabledPermissions: defaultPerms,
      updatedAt: new Date().toISOString(),
    };

    apartados.push(newApartado);
    saveApartadosForTenant(tenantId, apartados);

    return reply.send({
      success: true,
      message: "Apartado creado correctamente",
      data: newApartado,
    });
  });

  // 5. Actualizar configuración de aplicaciones, permisos y roles de un Apartado
  fastify.put("/apartados/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as Partial<ApartadoConfig>;

    const apartados = loadApartadosForTenant(tenantId);
    const idx = apartados.findIndex((a) => a.id === id || a.slug === id);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Apartado no encontrado" });
    }

    const current = apartados[idx];
    const updated: ApartadoConfig = {
      ...current,
      name: body.name !== undefined ? body.name.trim() : current.name,
      subtitle: body.subtitle !== undefined ? body.subtitle.trim() : current.subtitle,
      description: body.description !== undefined ? body.description.trim() : current.description,
      themeColor: body.themeColor !== undefined ? body.themeColor : current.themeColor,
      isActive: body.isActive !== undefined ? !!body.isActive : current.isActive,
      exclusiveAccess: body.exclusiveAccess !== undefined ? !!body.exclusiveAccess : current.exclusiveAccess,
      assignedRoleIds: Array.isArray(body.assignedRoleIds) ? body.assignedRoleIds.map(Number) : current.assignedRoleIds,
      assignedUserIds: Array.isArray(body.assignedUserIds) ? body.assignedUserIds.map(Number) : current.assignedUserIds,
      enabledApps: Array.isArray(body.enabledApps) ? body.enabledApps : current.enabledApps,
      enabledPermissions: Array.isArray(body.enabledPermissions) ? body.enabledPermissions : current.enabledPermissions,
      updatedAt: new Date().toISOString(),
    };

    apartados[idx] = updated;
    saveApartadosForTenant(tenantId, apartados);

    return reply.send({
      success: true,
      message: "Configuración del apartado actualizada",
      data: updated,
    });
  });

  // 6. Eliminar un Apartado
  fastify.delete("/apartados/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const apartados = loadApartadosForTenant(tenantId);
    if (id === "apt-tecnicos" || id === "apt-almacen" || id === "apt-operaciones") {
      return reply.status(400).send({
        success: false,
        message: "Los Apartados principales del sistema no pueden eliminarse, pero puedes configurar o desactivar sus aplicaciones.",
      });
    }
    const filtered = apartados.filter((a) => a.id !== id);
    saveApartadosForTenant(tenantId, filtered);
    return reply.send({ success: true, message: "Apartado eliminado" });
  });

  // =========================================================================
  // SUB-APIS OPERATIVAS PARA LAS 8 MINI-APPS DEL APARTADO TÉCNICO
  // =========================================================================

  // A. MIS INSTALACIONES Y AVERÍAS DE CAMPO
  fastify.get("/apartados/installations", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadInstallationsForTenant(tenantId);
    return reply.send({ success: true, data: list });
  });

  fastify.post("/apartados/installations", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<FieldInstallationOrder>;
    if (!body.customerName || !body.address) {
      return reply.status(400).send({ success: false, message: "Nombre del cliente y dirección son obligatorios" });
    }
    const list = loadInstallationsForTenant(tenantId);
    const newOrder: FieldInstallationOrder = {
      id: `ORD-${Date.now()}`,
      code: body.code || `INS-${new Date().getFullYear()}-${String(list.length + 101).padStart(3, "0")}`,
      type: body.type || "instalacion",
      priority: body.priority || "normal",
      status: "pendiente",
      customerId: body.customerId ? Number(body.customerId) : undefined,
      customerName: body.customerName.trim(),
      customerCiz: body.customerCiz || `CIZ-${String(body.customerId || list.length + 200).padStart(4, "0")}`,
      customerDni: body.customerDni || "",
      customerPhone: body.customerPhone || "",
      address: body.address.trim(),
      reference: body.reference || "",
      planName: body.planName || "Fibra Hogar 200 Mbps",
      napCode: body.napCode || "NAP-01",
      napPort: body.napPort || "Puerto 1",
      lat: body.lat ? Number(body.lat) : -12.0765,
      lng: body.lng ? Number(body.lng) : -77.0842,
      assignedTechId: body.assignedTechId ? Number(body.assignedTechId) : undefined,
      assignedTechName: body.assignedTechName || "Cuadrilla FTTH",
      scheduledTime: body.scheduledTime || "10:00 AM",
      scheduledDate: body.scheduledDate || new Date().toISOString().slice(0, 10),
      notes: body.notes || "",
      createdAt: new Date().toISOString(),
    };
    list.unshift(newOrder);
    saveInstallationsForTenant(tenantId, list);
    return reply.send({ success: true, message: "Orden asignada al apartado técnico", data: newOrder });
  });

  fastify.put("/apartados/installations/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as Partial<FieldInstallationOrder>;
    const list = loadInstallationsForTenant(tenantId);
    const idx = list.findIndex((o) => o.id === id);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Orden no encontrada" });
    }
    const updated: FieldInstallationOrder = {
      ...list[idx],
      ...body,
      completedAt: body.status === "completada" ? new Date().toISOString() : list[idx].completedAt,
    };
    list[idx] = updated;
    saveInstallationsForTenant(tenantId, list);
    return reply.send({ success: true, message: "Orden actualizada", data: updated });
  });

  // B. SOLICITUDES Y DEVOLUCIONES DE MATERIAL A ALMACÉN
  fastify.get("/apartados/material-evidence/:filename", async (request, reply) => {
    const { filename } = request.params as { filename: string };
    const safeName = path.basename(filename || "");
    const fullPath = path.resolve(process.cwd(), "data", "uploads", "material-evidence", safeName);
    if (!fs.existsSync(fullPath)) {
      return reply.status(404).send({ success: false, message: "Archivo no encontrado" });
    }
    const ext = path.extname(safeName).toLowerCase();
    const mimeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".mov": "video/quicktime",
      ".3gp": "video/3gpp",
    };
    reply.header("Content-Type", mimeMap[ext] || "application/octet-stream");
    reply.header("Cache-Control", "public, max-age=86400");
    return reply.send(fs.createReadStream(fullPath));
  });

  const materialRequestEventListeners = new Set<(payload: any) => void>();
  const emitMaterialRequestEvent = (payload: any) => {
    for (const fn of materialRequestEventListeners) {
      try {
        fn(payload);
      } catch {
        // ignore listener error
      }
    }
  };

  fastify.get("/apartados/material-requests/events", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });
    reply.raw.write(`data: ${JSON.stringify({ type: "connected", tenantId, ts: Date.now() })}\n\n`);

    const onEvent = (evt: any) => {
      if (evt.tenantId && evt.tenantId !== tenantId) return;
      try {
        reply.raw.write(`data: ${JSON.stringify(evt)}\n\n`);
      } catch {
        // ignore broken pipe
      }
    };
    materialRequestEventListeners.add(onEvent);

    const heartbeat = setInterval(() => {
      try {
        reply.raw.write(`: ping ${Date.now()}\n\n`);
      } catch {
        // ignore
      }
    }, 25000);

    request.raw.on("close", () => {
      clearInterval(heartbeat);
      materialRequestEventListeners.delete(onEvent);
    });
    return reply;
  });

  fastify.get("/apartados/material-requests", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadMaterialRequestsForTenant(tenantId);
    const products = loadProducts(tenantId);

    const enriched = list.map((req) => {
      const matchedProd =
        products.find((p) => req.productId && String(p.id) === String(req.productId)) ||
        products.find((p) => p.name.trim().toLowerCase() === String(req.itemName || "").trim().toLowerCase());
      return {
        ...req,
        currentStock: matchedProd ? Number(matchedProd.stock || 0) : null,
        productSku: matchedProd?.sku || "",
        productUnit: (matchedProd as any)?.unit || req.unit || "und",
        resolvedProductId: matchedProd?.id ?? (req.productId ? Number(req.productId) : null),
      };
    });

    reply.header("Cache-Control", "no-store");
    return reply.send({ success: true, data: enriched });
  });

  fastify.post("/apartados/material-requests", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<MaterialFieldRequest>;
    if (!body.itemName || !body.quantity) {
      return reply.status(400).send({ success: false, message: "Material y cantidad son obligatorios" });
    }
    const reqType = body.type === "devolucion" ? "devolucion" : "solicitud";

    let savedPhotos: string[] = [];
    if (Array.isArray(body.evidencePhotos)) {
      savedPhotos = body.evidencePhotos
        .slice(0, 8)
        .map((p, idx) => saveMaterialEvidenceDataUrl(p, `photo${idx + 1}`))
        .filter(Boolean);
    }
    const savedVideo = body.evidenceVideo ? saveMaterialEvidenceDataUrl(body.evidenceVideo, "video") : "";

    if (reqType === "devolucion") {
      if (savedPhotos.length < 2) {
        return reply.status(400).send({
          success: false,
          message: "Para devolver material debes adjuntar al menos 2 fotos de evidencia.",
        });
      }
      if (!savedVideo) {
        return reply.status(400).send({
          success: false,
          message: "Para devolver material debes grabar un video corto de evidencia.",
        });
      }
    }

    const list = loadMaterialRequestsForTenant(tenantId);
    const entry: MaterialFieldRequest = {
      id: `MAT-${Date.now()}`,
      type: reqType,
      status: "pendiente",
      techId: Number(body.techId || request.authUser?.sub || 0),
      techName: body.techName || request.authUser?.name || "Técnico de Campo",
      itemName: body.itemName.trim(),
      productId: body.productId,
      assignmentId: body.assignmentId,
      quantity: Number(body.quantity) || 1,
      unit: body.unit || "und",
      neededDate: body.neededDate || "",
      serialOrMac: body.serialOrMac || "",
      urgency: body.urgency || "normal",
      reason: body.reason || (reqType === "devolucion" ? "Devolución con evidencia multimedia" : "Solicitud de campo"),
      evidencePhotos: savedPhotos,
      evidenceVideo: savedVideo,
      createdAt: new Date().toISOString(),
    };
    list.unshift(entry);
    saveMaterialRequestsForTenant(tenantId, list);
    emitMaterialRequestEvent({
      type: "material_request_created",
      tenantId,
      requestId: entry.id,
      techId: entry.techId,
      reqType: entry.type,
      status: entry.status,
      itemName: entry.itemName,
      ts: Date.now(),
    });
    return reply.send({
      success: true,
      message: entry.type === "devolucion" ? "Devolución enviada con evidencia al almacén" : "Solicitud enviada al almacén",
      data: entry,
    });
  });

  fastify.put("/apartados/material-requests/:id/status", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as {
      status: "en_revision" | "aprobado" | "rechazado";
      adminNote?: string;
      condition?: "buen_estado" | "danado" | "observacion";
    };
    const list = loadMaterialRequestsForTenant(tenantId);
    const idx = list.findIndex((m) => m.id === id);
    if (idx === -1) return reply.status(404).send({ success: false, message: "Solicitud no encontrada" });

    const reqItem = list[idx];
    const prevStatus = reqItem.status;
    const operatorName = request.authUser?.name || "Almacén";

    if (body.status === "aprobado" && prevStatus !== "aprobado") {
      const products = loadProducts(tenantId);
      const matchedProd =
        products.find((p) => reqItem.productId && String(p.id) === String(reqItem.productId)) ||
        products.find((p) => p.name.trim().toLowerCase() === String(reqItem.itemName || "").trim().toLowerCase());

      if (reqItem.type === "solicitud") {
        if (!matchedProd) {
          return reply.status(400).send({
            success: false,
            message: `El producto "${reqItem.itemName}" no existe en el catálogo de inventario.`,
          });
        }
        const qty = Number(reqItem.quantity) || 1;
        if (Number(matchedProd.stock || 0) < qty) {
          return reply.status(400).send({
            success: false,
            message: `Stock insuficiente en inventario para "${matchedProd.name}" (disponible: ${matchedProd.stock}, solicitado: ${qty}).`,
          });
        }
        const createdAsg = createPersonnelAssignment(tenantId, {
          employeeId: reqItem.techId || 0,
          employeeName: reqItem.techName || "Técnico",
          productId: matchedProd.id,
          productName: matchedProd.name,
          productSku: matchedProd.sku,
          quantity: qty,
          status: "en_uso",
          assignedAt: new Date().toISOString(),
          notes: `Solicitud ${reqItem.id} aprobada por ${operatorName}${reqItem.neededDate ? ` (Para: ${reqItem.neededDate})` : ""}`,
        });
        reqItem.assignmentCreatedId = createdAsg.id;
      } else if (reqItem.type === "devolucion") {
        const qty = Number(reqItem.quantity) || 1;
        let handledByAssignment = false;
        if (reqItem.assignmentId) {
          const ret = returnPersonnelAssignment(tenantId, reqItem.assignmentId, {
            quantity: qty,
            condition: body.condition || "buen_estado",
            notes: `Devolución ${reqItem.id} aprobada por ${operatorName}${body.adminNote ? ` - ${body.adminNote}` : ""}`,
          });
          if (ret) handledByAssignment = true;
        }
        if (!handledByAssignment && matchedProd) {
          adjustStock(tenantId, matchedProd.id, {
            type: "in",
            quantity: qty,
            reason: `Devolución aprobada (${reqItem.id}) de ${reqItem.techName}${body.adminNote ? `: ${body.adminNote}` : ""}`,
            operatorName,
          });
        }
      }
    }

    reqItem.status = body.status;
    reqItem.adminNote = body.adminNote || reqItem.adminNote || "";
    reqItem.resolvedBy = operatorName;
    if (body.status === "aprobado" || body.status === "rechazado") {
      reqItem.resolvedAt = new Date().toISOString();
    }
    list[idx] = reqItem;
    saveMaterialRequestsForTenant(tenantId, list);

    emitMaterialRequestEvent({
      type: "material_request_status",
      tenantId,
      requestId: reqItem.id,
      techId: reqItem.techId,
      techName: reqItem.techName,
      reqType: reqItem.type,
      prevStatus,
      status: reqItem.status,
      itemName: reqItem.itemName,
      quantity: reqItem.quantity,
      adminNote: reqItem.adminNote || "",
      ts: Date.now(),
    });

    if (prevStatus !== reqItem.status && reqItem.techId) {
      const isDev = reqItem.type === "devolucion";
      const statusLabel =
        reqItem.status === "aprobado"
          ? isDev
            ? "Aprobada (Devuelto)"
            : "Aprobada (Asignado)"
          : reqItem.status === "rechazado"
          ? "Rechazada"
          : "En Revisión";
      const title = isDev
        ? `Devolución ${statusLabel}`
        : `Solicitud de Material ${statusLabel}`;
      const bodyText = `${reqItem.itemName} (×${reqItem.quantity})${reqItem.adminNote ? ` • ${reqItem.adminNote}` : ""}`;
      MobilePushService.sendToUser(tenantId, Number(reqItem.techId), {
        title,
        body: bodyText,
        channelId: "turbo_urgent_orders",
        url: "/tech?open=material_requests",
        tag: `mat-${reqItem.id}`,
        data: {
          kind: isDev ? "return_status" : "material_status",
          requestId: reqItem.id,
          status: reqItem.status,
        },
      }).catch(() => {});
    }

    return reply.send({
      success: true,
      message:
        body.status === "aprobado"
          ? reqItem.type === "devolucion"
            ? "Devolución aprobada y reingresada al stock de inventario"
            : "Solicitud aprobada, stock descontado y asignado a la mochila del técnico"
          : body.status === "rechazado"
          ? "Solicitud rechazada"
          : "Solicitud marcada en revisión",
      data: reqItem,
    });
  });

  // C. SOLICITUDES DE ADELANTOS Y VIÁTICOS DEL TÉCNICO
  fastify.get("/apartados/advances", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadAdvancesForTenant(tenantId);
    return reply.send({ success: true, data: list });
  });

  fastify.post("/apartados/advances", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<TechAdvanceRequest>;
    if (!body.amount || Number(body.amount) <= 0) {
      return reply.status(400).send({ success: false, message: "Ingrese un monto válido" });
    }
    const list = loadAdvancesForTenant(tenantId);
    const entry: TechAdvanceRequest = {
      id: `ADV-${Date.now()}`,
      category: body.category || "adelanto_comision",
      status: "pendiente",
      techId: Number(body.techId || 0),
      techName: body.techName || "Técnico de Campo",
      amount: Number(body.amount),
      currency: body.currency || "S/",
      reason: body.reason || "Solicitud desde App Móvil Técnica",
      createdAt: new Date().toISOString(),
    };
    list.unshift(entry);
    saveAdvancesForTenant(tenantId, list);
    return reply.send({
      success: true,
      message: "Solicitud de adelanto/viático enviada a RRHH",
      data: entry,
    });
  });

  fastify.put("/apartados/advances/:id/status", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { status: "aprobado" | "rechazado"; adminNote?: string };
    const list = loadAdvancesForTenant(tenantId);
    const idx = list.findIndex((a) => a.id === id);
    if (idx === -1) return reply.status(404).send({ success: false, message: "Registro no encontrado" });
    list[idx].status = body.status;
    list[idx].adminNote = body.adminNote || "";
    list[idx].resolvedAt = new Date().toISOString();
    saveAdvancesForTenant(tenantId, list);
    return reply.send({ success: true, data: list[idx] });
  });

  // D. BUSCADOR CIZ Y DIAGNÓSTICO RÁPIDO DE CLIENTE EN CAMPO
  fastify.get("/apartados/ciz-search", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = request.query as { q?: string };
    const q = (query.q || "").trim().toLowerCase();
    const customers = loadCustomersForSeed(tenantId);

    const enriched = customers.map((c: any, index: number) => {
      const cizCode = c.cizCode || c.code || `CIZ-${String(c.id || index + 1).padStart(4, "0")}`;
      const isActive = c.status === "active" || c.status === "activo";
      // Señal óptica determinística realista por ID para diagnóstico de campo
      const dbmBase = -18.2 - ((Number(c.id || index) * 7) % 65) / 10;
      return {
        id: c.id,
        cizCode,
        name: c.name || "Cliente sin nombre",
        documentNumber: c.documentNumber || c.dni || "--",
        phone: c.phone || "--",
        address: c.address || "Dirección registrada en contrato",
        status: c.status || "active",
        planName: c.planName || c.plan || "Plan Fibra FTTH",
        monthlyPrice: c.monthlyPrice || c.price || 0,
        ipAddress: c.ipAddress || `10.20.${(Number(c.id || 1) % 20) + 1}.${(Number(c.id || 1) % 240) + 10}`,
        pppoeUser: c.pppoeUser || `pppoe_${(c.documentNumber || c.id || "user").toString().toLowerCase()}`,
        napBox: c.napBox || `NAP-0${((Number(c.id || 1) % 8) + 1)}`,
        napPort: c.napPort || `Puerto ${((Number(c.id || 1) % 16) + 1)}`,
        onuModel: c.onuModel || "Huawei EchoLife HG8145V5",
        opticalRxDbm: isActive ? dbmBase.toFixed(1) : "-32.5 (LOS)",
        pingMs: isActive ? `${2 + (Number(c.id || 1) % 6)} ms` : "Timeout",
        uptime: isActive ? `${(Number(c.id || 1) * 3) % 28 + 1}d 14h 22m` : "Sin sesión",
        lat: c.lat || -12.0765 + ((Number(c.id || 1) % 10) - 5) * 0.0015,
        lng: c.lng || -77.0842 + ((Number(c.id || 1) % 10) - 5) * 0.0015,
      };
    });

    const filtered = !q
      ? enriched.slice(0, 25)
      : enriched.filter(
          (item) =>
            item.cizCode.toLowerCase().includes(q) ||
            String(item.id).toLowerCase() === q ||
            item.name.toLowerCase().includes(q) ||
            item.documentNumber.toLowerCase().includes(q) ||
            item.ipAddress.toLowerCase().includes(q) ||
            item.pppoeUser.toLowerCase().includes(q) ||
            item.address.toLowerCase().includes(q)
        );

    return reply.send({
      success: true,
      total: filtered.length,
      data: filtered,
    });
  });

  // E. MARCACIÓN GPS DIRECTA DESDE EL APARTADO MÓVIL DE TÉCNICOS (SIN ERRORES 400/403)
  fastify.post("/apartados/attendance/:action", async (request, reply) => {
    const { action } = request.params as { action: string };
    const body = (request.body || {}) as {
      employeeId?: number;
      employeeName?: string;
      latitude?: number;
      longitude?: number;
      locationLabel?: string;
    };

    const empId = Number(body.employeeId || 1);
    const empName = (body.employeeName || "Técnico de Campo").trim();
    const tenantId = resolveTenantId(request);

    const now = new Date();
    const peruDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Lima",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
    const peruTime = new Intl.DateTimeFormat("es-PE", {
      timeZone: "America/Lima",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);

    const attFile = path.resolve(process.cwd(), "data", "attendance.json");
    let records: any[] = [];
    try {
      if (fs.existsSync(attFile)) {
        const parsed = JSON.parse(fs.readFileSync(attFile, "utf-8"));
        if (Array.isArray(parsed)) records = parsed;
      }
    } catch {}

    let record = records.find(
      (r) =>
        (Number(r.employeeId) === empId ||
          (r.employeeName && r.employeeName.toLowerCase() === empName.toLowerCase())) &&
        r.date === peruDate
    );

    const locObj = {
      latitude: Number(body.latitude ?? -12.046374),
      longitude: Number(body.longitude ?? -77.042793),
      address: body.locationLabel || "App Móvil TurboTech GPS",
    };

    const isNewRecord = !record;
    if (!record) {
      if (action !== "check-in") {
        return reply.status(400).send({
          success: false,
          message: "Primero debes marcar tu Entrada GPS antes de registrar almuerzo o salida.",
        });
      }
      const nextId = records.length > 0 ? Math.max(...records.map((r) => Number(r.id) || 0)) + 1 : 1;
      const authAssignedTenant = String((request as any).authUser?.assignedTenantId || "").trim().toLowerCase();
      const effectiveTenantId =
        authAssignedTenant && authAssignedTenant !== "*" && authAssignedTenant !== "shared"
          ? authAssignedTenant
          : String(tenantId || "turbonetwork").trim().toLowerCase();
      const tenantList = loadTenantsFromDisk();
      const matchedTenant = tenantList.find((t) => String(t.id).toLowerCase() === effectiveTenantId);
      const effectiveTenantName = matchedTenant?.name || effectiveTenantId;
      const isSharedAttendance = authAssignedTenant === "shared" || authAssignedTenant === "*";
      record = {
        id: nextId,
        employeeId: empId,
        employeeName: empName,
        tenantId: effectiveTenantId,
        tenantName: effectiveTenantName,
        isShared: isSharedAttendance,
        date: peruDate,
        checkIn: now.toISOString(),
        checkInTime: peruTime,
        lunchStart: null,
        lunchEndTime: null,
        checkOut: null,
        overtimeUnlocked: true,
        location: locObj,
        modality: "geolocation",
        biometricVerified: false,
        gpsVerified: true,
        manualApprovalStatus: "not_required",
        status: "on_time",
        minutesLate: 0,
        lastAttendanceActionAt: now.toISOString(),
      };
      records.unshift(record);
    } else {
      const lastActionMs = record.lastAttendanceActionAt ? new Date(record.lastAttendanceActionAt).getTime() : 0;
      if (lastActionMs && now.getTime() - lastActionMs < 60_000) {
        const waitSec = Math.ceil((60_000 - (now.getTime() - lastActionMs)) / 1000);
        return reply.status(429).send({
          success: false,
          message: `Espera ${waitSec}s antes de registrar la siguiente marcación.`,
        });
      }
      if (action === "check-in" && record.checkInTime) {
        return reply.status(400).send({ success: false, message: "Ya registraste tu entrada de hoy." });
      }
      if (action === "lunch-start") {
        if (!record.checkInTime) return reply.status(400).send({ success: false, message: "Primero debes marcar tu entrada." });
        if (record.lunchStart) return reply.status(400).send({ success: false, message: "Ya registraste el inicio de almuerzo." });
      }
      if (action === "lunch-end") {
        if (!record.lunchStart) return reply.status(400).send({ success: false, message: "Primero debes iniciar tu almuerzo." });
        if (record.lunchEndTime) return reply.status(400).send({ success: false, message: "Ya registraste el fin de almuerzo." });
      }
      if (action === "check-out") {
        if (!record.checkInTime) return reply.status(400).send({ success: false, message: "Primero debes marcar tu entrada." });
        if (record.checkOut || record.checkOutTime) return reply.status(400).send({ success: false, message: "Ya registraste tu salida de hoy." });
      }
      record.location = locObj;
      record.gpsVerified = true;
      record.lastAttendanceActionAt = now.toISOString();
    }

    let message = `Marcación GPS registrada a las ${peruTime}`;
    if (action === "check-in") {
      if (!isNewRecord) {
        record.checkIn = now.toISOString();
        record.checkInTime = peruTime;
        record.checkOut = null;
      }
      message = `✓ Entrada GPS registrada a las ${peruTime}`;
    } else if (action === "lunch-start") {
      record.lunchStart = peruTime;
      message = `🍴 Inicio de almuerzo registrado a las ${peruTime}`;
    } else if (action === "lunch-end") {
      record.lunchEndTime = peruTime;
      message = `✓ Fin de almuerzo registrado a las ${peruTime}`;
    } else if (action === "check-out") {
      record.checkOut = peruTime;
      message = `🏁 Salida de turno GPS registrada a las ${peruTime}`;
    }

    try {
      fs.writeFileSync(attFile, JSON.stringify(records, null, 2), "utf-8");
    } catch {}

    return reply.send({
      success: true,
      message,
      data: record,
    });
  });

  // E2. CONSTRUCTOR DE CUADRILLAS (CREWS)
  interface OpsCrewMember {
    id: number;
    name: string;
    roleName?: string;
    phone?: string;
  }

  interface OpsCrew {
    id: string;
    name: string;
    vehicleId?: number;
    vehicleName?: string;
    vehiclePlate?: string;
    vehicleType?: "auto" | "moto" | "camioneta";
    trackerImei?: string;
    trackerModel?: string;
    leaderId?: number;
    leaderName?: string;
    members: OpsCrewMember[];
    createdAt: string;
    updatedAt: string;
  }

  function loadCrewsForTenant(tenantId: string): OpsCrew[] {
    const filePath = getTenantFilePath(tenantId, "apartado_crews.json");
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  }

  function saveCrewsForTenant(tenantId: string, list: OpsCrew[]): void {
    const filePath = getTenantFilePath(tenantId, "apartado_crews.json");
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf-8");
    } catch (err) {
      console.error(`[Apartados] Error guardando cuadrillas para ${tenantId}:`, err);
    }
  }

  fastify.get("/apartados/operaciones/crews", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: loadCrewsForTenant(tenantId) });
  });

  fastify.post("/apartados/operaciones/crews", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as {
      name?: string;
      vehicleId?: number;
      vehicleName?: string;
      vehiclePlate?: string;
      vehicleType?: "auto" | "moto" | "camioneta";
      trackerImei?: string;
      trackerModel?: string;
      leaderId?: number;
      members?: OpsCrewMember[];
    };
    const name = String(body.name || "").trim();
    if (!name) {
      return reply.status(400).send({ success: false, message: "El nombre de la cuadrilla es obligatorio" });
    }
    const members = Array.isArray(body.members)
      ? body.members
          .filter((m) => m && String(m.name || "").trim())
          .map((m) => ({
            id: Number(m.id || 0),
            name: String(m.name).trim(),
            roleName: m.roleName ? String(m.roleName).trim() : undefined,
            phone: m.phone ? String(m.phone).trim() : undefined,
          }))
      : [];
    if (members.length === 0) {
      return reply.status(400).send({ success: false, message: "Selecciona al menos un técnico para la cuadrilla" });
    }

    const leaderId = body.leaderId ? Number(body.leaderId) : undefined;
    const leader = leaderId ? members.find((m) => m.id === leaderId) : undefined;
    const vehicleId = body.vehicleId ? Number(body.vehicleId) : undefined;
    const now = new Date().toISOString();
    const crew: OpsCrew = {
      id: `CREW-${Date.now().toString(36).toUpperCase()}`,
      name,
      vehicleId: vehicleId || undefined,
      vehicleName: body.vehicleName ? String(body.vehicleName).trim() : undefined,
      vehiclePlate: body.vehiclePlate ? String(body.vehiclePlate).trim() : undefined,
      vehicleType: body.vehicleType && ["auto", "moto", "camioneta"].includes(body.vehicleType) ? body.vehicleType : undefined,
      trackerImei: body.trackerImei ? String(body.trackerImei).trim() : undefined,
      trackerModel: body.trackerModel ? String(body.trackerModel).trim() : undefined,
      leaderId: leader ? leader.id : undefined,
      leaderName: leader ? leader.name : undefined,
      members,
      createdAt: now,
      updatedAt: now,
    };

    const list = loadCrewsForTenant(tenantId);
    list.unshift(crew);
    saveCrewsForTenant(tenantId, list);
    return reply.status(201).send({ success: true, data: crew });
  });

  fastify.put<{ Params: { id: string } }>("/apartados/operaciones/crews/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadCrewsForTenant(tenantId);
    const idx = list.findIndex((c) => c.id === request.params.id);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Cuadrilla no encontrada" });
    }
    const body = (request.body || {}) as {
      name?: string;
      vehicleId?: number | null;
      vehicleName?: string | null;
      vehiclePlate?: string | null;
      vehicleType?: "auto" | "moto" | "camioneta" | null;
      trackerImei?: string | null;
      trackerModel?: string | null;
      leaderId?: number;
      members?: OpsCrewMember[];
    };
    const name = body.name !== undefined ? String(body.name).trim() : list[idx].name;
    if (!name) {
      return reply.status(400).send({ success: false, message: "El nombre de la cuadrilla es obligatorio" });
    }
    const members = Array.isArray(body.members)
      ? body.members
          .filter((m) => m && String(m.name || "").trim())
          .map((m) => ({
            id: Number(m.id || 0),
            name: String(m.name).trim(),
            roleName: m.roleName ? String(m.roleName).trim() : undefined,
            phone: m.phone ? String(m.phone).trim() : undefined,
          }))
      : list[idx].members;
    if (members.length === 0) {
      return reply.status(400).send({ success: false, message: "Selecciona al menos un técnico para la cuadrilla" });
    }
    const leaderId = body.leaderId !== undefined ? Number(body.leaderId) : list[idx].leaderId;
    const leader = leaderId ? members.find((m) => m.id === leaderId) : undefined;

    list[idx] = {
      ...list[idx],
      name,
      vehicleId: body.vehicleId !== undefined ? (body.vehicleId ? Number(body.vehicleId) : undefined) : list[idx].vehicleId,
      vehicleName: body.vehicleName !== undefined ? (body.vehicleName ? String(body.vehicleName).trim() : undefined) : list[idx].vehicleName,
      vehiclePlate: body.vehiclePlate !== undefined ? (body.vehiclePlate ? String(body.vehiclePlate).trim() : undefined) : list[idx].vehiclePlate,
      vehicleType: body.vehicleType !== undefined ? (body.vehicleType && ["auto", "moto", "camioneta"].includes(body.vehicleType) ? body.vehicleType : undefined) : list[idx].vehicleType,
      trackerImei: body.trackerImei !== undefined ? (body.trackerImei ? String(body.trackerImei).trim() : undefined) : list[idx].trackerImei,
      trackerModel: body.trackerModel !== undefined ? (body.trackerModel ? String(body.trackerModel).trim() : undefined) : list[idx].trackerModel,
      leaderId: leader ? leader.id : undefined,
      leaderName: leader ? leader.name : undefined,
      members,
      updatedAt: new Date().toISOString(),
    };
    saveCrewsForTenant(tenantId, list);
    return reply.send({ success: true, data: list[idx] });
  });

  fastify.delete<{ Params: { id: string } }>("/apartados/operaciones/crews/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const list = loadCrewsForTenant(tenantId);
    const filtered = list.filter((c) => c.id !== request.params.id);
    if (filtered.length === list.length) {
      return reply.status(404).send({ success: false, message: "Cuadrilla no encontrada" });
    }
    saveCrewsForTenant(tenantId, filtered);
    return reply.send({ success: true });
  });

  // F. RESUMEN OPERATIVO PARA APARTADO OPERACIONES (TurboOps)
  fastify.get("/apartados/operaciones/overview", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const installations = loadInstallationsForTenant(tenantId);
    const materialRequests = loadMaterialRequestsForTenant(tenantId);
    const advances = loadAdvancesForTenant(tenantId);
    const crews = loadCrewsForTenant(tenantId);

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Lima",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    // Cargar asistencia GPS de hoy filtrada por tenant
    let todayAttendance: any[] = [];
    try {
      const attFile = path.resolve(process.cwd(), "data", "attendance.json");
      if (fs.existsSync(attFile)) {
        const parsed = JSON.parse(fs.readFileSync(attFile, "utf-8"));
        if (Array.isArray(parsed)) {
          todayAttendance = parsed.filter((r) => {
            if (r.date !== today) return false;
            const recTenant = String(r.tenantId || "turbonetwork").trim().toLowerCase();
            return recTenant === tenantId || r.isShared === true;
          });
        }
      }
    } catch {}

    // Cargar técnicos / usuarios del sistema y colaboradores RRHH filtrados por tenant
    const techMap = new Map<string, { id: number; name: string; roleName: string; phone?: string }>();
    try {
      const usersFile = path.resolve(process.cwd(), "data", "users.json");
      if (fs.existsSync(usersFile)) {
        const parsed = JSON.parse(fs.readFileSync(usersFile, "utf-8"));
        if (Array.isArray(parsed)) {
          for (const u of parsed) {
            if (!u || u.isActive === false) continue;
            const uTenant = String(u.assignedTenantId || "*").trim().toLowerCase();
            if (uTenant !== "*" && uTenant !== "shared" && uTenant !== tenantId) continue;
            const isTech = Number(u.roleId) === 4 || /tecnic|campo|cuadrilla|instalador/i.test(String(u.roleName || ""));
            if (!isTech) continue;
            const name = String(u.name || u.username || "Técnico").trim();
            techMap.set(name.toLowerCase(), {
              id: Number(u.id),
              name,
              roleName: String(u.roleName || "Soporte Técnico en Campo"),
              phone: u.phone || "",
            });
          }
        }
      }
    } catch {}
    try {
      const tenantEmpFile = getTenantFilePath(tenantId, "employees.json");
      const rootEmpFile = path.resolve(process.cwd(), "data", "employees.json");
      const empFile = fs.existsSync(tenantEmpFile)
        ? tenantEmpFile
        : tenantId === "turbonetwork"
          ? rootEmpFile
          : "";
      if (empFile && fs.existsSync(empFile)) {
        const parsed = JSON.parse(fs.readFileSync(empFile, "utf-8"));
        if (Array.isArray(parsed)) {
          for (const e of parsed) {
            if (!e || e.status === "inactive" || e.status === "cesado") continue;
            const cargo = String(e.position || e.role || e.area || "");
            if (!/tecnic|campo|cuadrilla|instalador|planta|fibra/i.test(cargo)) continue;
            const name = String(e.name || e.fullName || "").trim();
            if (!name || techMap.has(name.toLowerCase())) continue;
            techMap.set(name.toLowerCase(), {
              id: Number(e.id || 0),
              name,
              roleName: cargo || "Técnico de Campo",
              phone: e.phone || "",
            });
          }
        }
      }
    } catch {}
    const technicians = Array.from(techMap.values());

    // Cargar dispositivos de red del tenant
    let networkDevices: any[] = [];
    try {
      const netFile = getTenantFilePath(tenantId, "network_devices.json");
      const fallbackNet = path.resolve(process.cwd(), "data", "network_devices.json");
      const targetNet = fs.existsSync(netFile)
        ? netFile
        : tenantId === "turbonetwork"
          ? fallbackNet
          : "";
      if (targetNet && fs.existsSync(targetNet)) {
        const parsed = JSON.parse(fs.readFileSync(targetNet, "utf-8"));
        if (Array.isArray(parsed)) networkDevices = parsed;
      }
    } catch {}

    // Cargar actas del tenant
    let actas: any[] = [];
    try {
      const actasFile = getTenantFilePath(tenantId, "actas.json");
      if (fs.existsSync(actasFile)) {
        const parsed = JSON.parse(fs.readFileSync(actasFile, "utf-8"));
        if (Array.isArray(parsed)) actas = parsed;
      }
    } catch {}

    const pendingOrders = installations.filter((i) => i.status !== "completada");
    const completedToday = installations.filter(
      (i) => i.status === "completada" && (i.completedAt || "").slice(0, 10) === today
    );
    const urgentOrders = pendingOrders.filter((i) => i.priority === "urgente" || i.priority === "alta");

    let vehicles: any[] = [];
    try {
      vehicles = getAssets(tenantId, "vehiculo").map((v) => ({
        id: v.id,
        code: v.code,
        name: v.name,
        brand: v.brand,
        model: v.model,
        plateNumber: v.plateNumber,
        status: v.status,
      }));
    } catch {}

    return reply.send({
      success: true,
      tenantId,
      date: today,
      kpis: {
        totalOrders: installations.length,
        pendingOrders: pendingOrders.length,
        inProgressOrders: installations.filter((i) => i.status === "en_progreso" || i.status === "en_camino").length,
        completedToday: completedToday.length,
        completedTotal: installations.filter((i) => i.status === "completada").length,
        urgentOrders: urgentOrders.length,
        pendingMaterialRequests: materialRequests.filter((m) => m.status === "pendiente").length,
        pendingAdvances: advances.filter((a) => a.status === "pendiente").length,
        activeCrewsToday: todayAttendance.length,
        crewsCount: crews.length,
        techniciansCount: technicians.length,
        networkDevicesCount: networkDevices.length,
        actasCount: actas.length,
      },
      installations,
      materialRequests,
      advances,
      todayAttendance,
      technicians,
      crews,
      vehicles,
      networkDevices,
      actas: actas.slice(0, 50),
    });
  });
};
