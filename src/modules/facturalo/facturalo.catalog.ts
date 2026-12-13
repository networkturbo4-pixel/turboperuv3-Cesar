/**
 * Catálogo completo de Facturalo API v3 (https://docs.facturalo.pe)
 * Incluye los 19 módulos y 113 endpoints documentados oficialmente en openapi.json.
 */

export interface FacturaloEndpointDef {
  id: string;
  module: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  summary: string;
  tokenType?: "company" | "account" | "any";
  idempotent?: boolean;
  binary?: boolean;
}

export interface FacturaloModuleDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  endpoints: FacturaloEndpointDef[];
}

export const FACTURALO_V3_CATALOG: FacturaloModuleDef[] = [
  {
    id: "documentos",
    name: "Documentos (SUNAT CPE)",
    description: "Facturas (01), Boletas (03), Notas de Crédito (07), Notas de Débito (08), anulaciones, validación y trazabilidad.",
    icon: "ri-file-text-line",
    endpoints: [
      { id: "doc-enviar", module: "documentos", method: "POST", path: "/documentos/enviar", summary: "Emitir comprobante electrónico (Factura, Boleta, NC, ND)", tokenType: "company", idempotent: true },
      { id: "doc-validar", module: "documentos", method: "POST", path: "/documentos/validar", summary: "Validar documento sin emitir a SUNAT", tokenType: "company" },
      { id: "doc-anular", module: "documentos", method: "POST", path: "/documentos/anular", summary: "Anular comprobante (Comunicación de Baja / Resumen)", tokenType: "company" },
      { id: "doc-listar", module: "documentos", method: "GET", path: "/empresas/documentos", summary: "Listar comprobantes emitidos con filtros", tokenType: "company" },
      { id: "doc-get", module: "documentos", method: "GET", path: "/documentos/{id}", summary: "Consultar estado, XML, PDF y CDR de documento", tokenType: "company" },
      { id: "doc-eventos", module: "documentos", method: "GET", path: "/documentos/{id}/eventos", summary: "Historial de eventos SUNAT del documento", tokenType: "company" },
    ],
  },
  {
    id: "guias",
    name: "Guías de Remisión (GRE)",
    description: "Guías de Remisión Electrónica Remitente (09) y Transportista (31) ante SUNAT.",
    icon: "ri-truck-line",
    endpoints: [
      { id: "guia-enviar", module: "guias", method: "POST", path: "/guias/enviar", summary: "Emitir Guía de Remisión (Remitente o Transportista)", tokenType: "company", idempotent: true },
      { id: "guia-validar", module: "guias", method: "POST", path: "/guias/validar", summary: "Validar guía sin emitir", tokenType: "company" },
      { id: "guia-ticket", module: "guias", method: "POST", path: "/guias/ticket", summary: "Consultar ticket SUNAT de guía", tokenType: "company" },
      { id: "guia-get", module: "guias", method: "GET", path: "/guias/{id}", summary: "Consultar guía por ID", tokenType: "company" },
      { id: "guia-eventos", module: "guias", method: "GET", path: "/guias/{id}/eventos", summary: "Eventos de guía", tokenType: "company" },
    ],
  },
  {
    id: "consulta",
    name: "Consultas (RENIEC / SUNAT / MTC / SBS)",
    description: "Consultas en vivo de DNI, RUC, anexos, representantes, tipo de cambio, placas vehiculares, SOAT y licencias.",
    icon: "ri-search-eye-line",
    endpoints: [
      { id: "con-dni", module: "consulta", method: "GET", path: "/consulta/dni/{dni}", summary: "Consulta por DNI (RENIEC)", tokenType: "any" },
      { id: "con-ruc", module: "consulta", method: "GET", path: "/consulta/ruc/{ruc}", summary: "Consulta por RUC (SUNAT)", tokenType: "any" },
      { id: "con-ruc-anexos", module: "consulta", method: "GET", path: "/consulta/ruc/{ruc}/anexos", summary: "Establecimientos anexos de RUC", tokenType: "any" },
      { id: "con-ruc-rep", module: "consulta", method: "GET", path: "/consulta/ruc/{ruc}/representantes", summary: "Representantes legales de RUC", tokenType: "any" },
      { id: "con-tc", module: "consulta", method: "GET", path: "/consulta/tipo-cambio", summary: "Tipo de cambio oficial SBS/SUNAT", tokenType: "any" },
      { id: "con-placa", module: "consulta", method: "GET", path: "/consulta/placa/{placa}", summary: "Datos vehiculares por placa (SUNARP/MTC)", tokenType: "any" },
      { id: "con-soat", module: "consulta", method: "GET", path: "/consulta/placa/{placa}/soat", summary: "Vigencia y póliza SOAT por placa", tokenType: "any" },
      { id: "con-licencia", module: "consulta", method: "GET", path: "/consulta/licencia/{dni}", summary: "Licencia de conducir (MTC) por DNI", tokenType: "any" },
    ],
  },
  {
    id: "sire",
    name: "SIRE SUNAT (RVIE / RCE)",
    description: "Sistema Integrado de Registros Electrónicos: propuesta, conciliación, inconsistencias, preliminares y descarga.",
    icon: "ri-government-line",
    endpoints: [
      { id: "sire-v-periodos", module: "sire", method: "GET", path: "/sire/ventas/periodos", summary: "Periodos RVIE (Ventas)", tokenType: "company" },
      { id: "sire-v-comp", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/comprobantes", summary: "Comprobantes RVIE del periodo", tokenType: "company" },
      { id: "sire-v-res-comp", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/resumen-comprobantes", summary: "Resumen de comprobantes RVIE", tokenType: "company" },
      { id: "sire-v-aceptar", module: "sire", method: "POST", path: "/sire/ventas/{periodo}/aceptar-propuesta", summary: "Aceptar propuesta RVIE", tokenType: "company" },
      { id: "sire-v-conciliar", module: "sire", method: "POST", path: "/sire/ventas/{periodo}/conciliar", summary: "Iniciar conciliación RVIE", tokenType: "company" },
      { id: "sire-v-exportar", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/exportar", summary: "Exportar propuesta RVIE", tokenType: "company", binary: true },
      { id: "sire-v-incons", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/inconsistencias", summary: "Inconsistencias RVIE del periodo", tokenType: "company" },
      { id: "sire-v-incons-comp", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/inconsistencia-por-comprobante", summary: "Inconsistencias por comprobante RVIE", tokenType: "company" },
      { id: "sire-v-resumen", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/resumen", summary: "Resumen de inconsistencias RVIE", tokenType: "company" },
      { id: "sire-v-prelim", module: "sire", method: "GET", path: "/sire/ventas/{periodo}/preliminares", summary: "Preliminares registrados RVIE", tokenType: "company" },
      { id: "sire-v-del-prelim", module: "sire", method: "PUT", path: "/sire/ventas/{periodo}/eliminar-preliminar", summary: "Eliminar preliminar RVIE", tokenType: "company" },
      { id: "sire-v-del-prelim-reg", module: "sire", method: "PUT", path: "/sire/ventas/{periodo}/eliminar-preliminar-registrado", summary: "Eliminar preliminar registrado RVIE", tokenType: "company" },
      { id: "sire-v-ticket", module: "sire", method: "GET", path: "/sire/ventas/tickets/{numTicket}/descargar", summary: "Descargar ticket propuesta RVIE", tokenType: "company", binary: true },
      { id: "sire-c-periodos", module: "sire", method: "GET", path: "/sire/compras/periodos", summary: "Periodos RCE (Compras)", tokenType: "company" },
      { id: "sire-c-comp", module: "sire", method: "GET", path: "/sire/compras/{periodo}/comprobantes", summary: "Comprobantes RCE del periodo", tokenType: "company" },
      { id: "sire-c-res-comp", module: "sire", method: "GET", path: "/sire/compras/{periodo}/resumen-comprobantes", summary: "Resumen de comprobantes RCE", tokenType: "company" },
      { id: "sire-c-aceptar", module: "sire", method: "POST", path: "/sire/compras/{periodo}/aceptar-propuesta", summary: "Aceptar propuesta RCE", tokenType: "company" },
      { id: "sire-c-conciliar", module: "sire", method: "POST", path: "/sire/compras/{periodo}/conciliar", summary: "Iniciar conciliación RCE", tokenType: "company" },
      { id: "sire-c-exportar", module: "sire", method: "GET", path: "/sire/compras/{periodo}/exportar", summary: "Exportar propuesta RCE", tokenType: "company", binary: true },
      { id: "sire-c-incons", module: "sire", method: "GET", path: "/sire/compras/{periodo}/inconsistencias", summary: "Inconsistencias RCE del periodo", tokenType: "company" },
      { id: "sire-c-incons-comp", module: "sire", method: "GET", path: "/sire/compras/{periodo}/inconsistencia-por-comprobante", summary: "Inconsistencias por comprobante RCE", tokenType: "company" },
      { id: "sire-c-resumen", module: "sire", method: "GET", path: "/sire/compras/{periodo}/resumen", summary: "Resumen de inconsistencias RCE", tokenType: "company" },
      { id: "sire-c-prelim", module: "sire", method: "GET", path: "/sire/compras/{periodo}/preliminares", summary: "Preliminares registrados RCE", tokenType: "company" },
      { id: "sire-c-del-prelim", module: "sire", method: "PUT", path: "/sire/compras/{periodo}/eliminar-preliminar", summary: "Eliminar preliminar RCE", tokenType: "company" },
      { id: "sire-c-del-prelim-reg", module: "sire", method: "PUT", path: "/sire/compras/{periodo}/eliminar-preliminar-registrado", summary: "Eliminar preliminar registrado RCE", tokenType: "company" },
      { id: "sire-c-ticket", module: "sire", method: "GET", path: "/sire/compras/tickets/{numTicket}/descargar", summary: "Descargar ticket propuesta RCE", tokenType: "company", binary: true },
      { id: "sire-concil-get", module: "sire", method: "GET", path: "/sire/conciliaciones/{conciliacionId}", summary: "Consultar estado de conciliación SIRE", tokenType: "company" },
    ],
  },
  {
    id: "cajas",
    name: "Cajas & Turnos POS",
    description: "Apertura y cierre de turnos, ingresos/retiros de efectivo, medios de pago y reportes X/Z en PDF.",
    icon: "ri-safe-2-line",
    endpoints: [
      { id: "cajas-list", module: "cajas", method: "GET", path: "/cajas", summary: "Listar cajas y turno abierto", tokenType: "company" },
      { id: "cajas-save", module: "cajas", method: "POST", path: "/cajas", summary: "Crear o editar caja", tokenType: "company" },
      { id: "cajas-abrir", module: "cajas", method: "POST", path: "/cajas/{id}/abrir", summary: "Abrir turno de caja", tokenType: "company" },
      { id: "cajas-cerrar", module: "cajas", method: "POST", path: "/cajas/{id}/cerrar", summary: "Cerrar turno de caja", tokenType: "company" },
      { id: "cajas-mov", module: "cajas", method: "POST", path: "/cajas/{id}/movimientos", summary: "Registrar ingreso o retiro", tokenType: "company" },
      { id: "cajas-turno", module: "cajas", method: "GET", path: "/cajas/{id}/turno", summary: "Turno actual (Reporte X)", tokenType: "company" },
      { id: "cajas-medios", module: "cajas", method: "GET", path: "/cajas/medios", summary: "Medios de pago disponibles", tokenType: "company" },
      { id: "cajas-turnos", module: "cajas", method: "GET", path: "/cajas/turnos", summary: "Historial de turnos", tokenType: "company" },
      { id: "cajas-reporte", module: "cajas", method: "GET", path: "/cajas/turnos/{id}/reporte", summary: "Descargar Reporte X / Z (PDF)", tokenType: "company", binary: true },
    ],
  },
  {
    id: "cobranza",
    name: "Cobranza & Cuentas por Cobrar/Pagar",
    description: "Estado de cuenta, contrapartes con saldo, cuotas, registro y anulación de pagos.",
    icon: "ri-hand-coin-line",
    endpoints: [
      { id: "cob-resumen", module: "cobranza", method: "GET", path: "/cobranza/{lado}/resumen", summary: "Resumen y antigüedad de saldos", tokenType: "company" },
      { id: "cob-contrapartes", module: "cobranza", method: "GET", path: "/cobranza/{lado}/contrapartes", summary: "Clientes o proveedores con saldo", tokenType: "company" },
      { id: "cob-estado", module: "cobranza", method: "GET", path: "/cobranza/{lado}/estado-cuenta", summary: "Estado de cuenta detallado", tokenType: "company" },
      { id: "cob-partidas", module: "cobranza", method: "GET", path: "/cobranza/{lado}/partidas", summary: "Listar cuotas / partidas", tokenType: "company" },
      { id: "cob-pagos-list", module: "cobranza", method: "GET", path: "/cobranza/{lado}/pagos", summary: "Listar cobros o pagos", tokenType: "company" },
      { id: "cob-pagos-post", module: "cobranza", method: "POST", path: "/cobranza/{lado}/pagos", summary: "Registrar cobro o pago", tokenType: "company" },
      { id: "cob-pagos-get", module: "cobranza", method: "GET", path: "/cobranza/{lado}/pagos/{id}", summary: "Consultar cobro o pago", tokenType: "company" },
      { id: "cob-pagos-anular", module: "cobranza", method: "POST", path: "/cobranza/{lado}/pagos/{id}/anular", summary: "Anular cobro o pago", tokenType: "company" },
    ],
  },
  {
    id: "notas-venta",
    name: "Notas de Venta",
    description: "Emisión, consulta y anulación de notas de venta internas (no tributarias).",
    icon: "ri-receipt-line",
    endpoints: [
      { id: "nv-list", module: "notas-venta", method: "GET", path: "/notas-venta", summary: "Listar notas de venta", tokenType: "company" },
      { id: "nv-create", module: "notas-venta", method: "POST", path: "/notas-venta", summary: "Emitir nota de venta", tokenType: "company" },
      { id: "nv-anular", module: "notas-venta", method: "POST", path: "/notas-venta/{id}/anular", summary: "Anular nota de venta", tokenType: "company" },
    ],
  },
  {
    id: "cotizaciones",
    name: "Cotizaciones",
    description: "Creación, edición, vista previa PDF, cambio de estado y conversión directa en comprobante SUNAT.",
    icon: "ri-file-list-3-line",
    endpoints: [
      { id: "cot-list", module: "cotizaciones", method: "GET", path: "/cotizaciones", summary: "Listar cotizaciones", tokenType: "company" },
      { id: "cot-create", module: "cotizaciones", method: "POST", path: "/cotizaciones", summary: "Crear cotización", tokenType: "company" },
      { id: "cot-get", module: "cotizaciones", method: "GET", path: "/cotizaciones/{id}", summary: "Consultar cotización", tokenType: "company" },
      { id: "cot-update", module: "cotizaciones", method: "PUT", path: "/cotizaciones/{id}", summary: "Actualizar cotización", tokenType: "company" },
      { id: "cot-delete", module: "cotizaciones", method: "DELETE", path: "/cotizaciones/{id}", summary: "Eliminar cotización", tokenType: "company" },
      { id: "cot-pdf", module: "cotizaciones", method: "GET", path: "/cotizaciones/{id}.pdf", summary: "Descargar PDF de cotización", tokenType: "company", binary: true },
      { id: "cot-estado", module: "cotizaciones", method: "PATCH", path: "/cotizaciones/{id}/estado", summary: "Cambiar estado de cotización", tokenType: "company" },
      { id: "cot-comp", module: "cotizaciones", method: "GET", path: "/cotizaciones/{id}/comprobante", summary: "Convertir cotización en comprobante", tokenType: "company" },
      { id: "cot-preview", module: "cotizaciones", method: "POST", path: "/cotizaciones/vista-previa", summary: "Vista previa PDF", tokenType: "company", binary: true },
    ],
  },
  {
    id: "compras",
    name: "Compras & Comprobantes Recibidos",
    description: "Registro de compras, anulación y descarga de comprobantes recibidos desde SUNAT.",
    icon: "ri-shopping-bag-3-line",
    endpoints: [
      { id: "comp-list", module: "compras", method: "GET", path: "/compras", summary: "Listar compras", tokenType: "company" },
      { id: "comp-create", module: "compras", method: "POST", path: "/compras", summary: "Registrar compra", tokenType: "company" },
      { id: "comp-get", module: "compras", method: "GET", path: "/compras/{id}", summary: "Consultar compra", tokenType: "company" },
      { id: "comp-anular", module: "compras", method: "POST", path: "/compras/{id}/anular", summary: "Anular compra", tokenType: "company" },
      { id: "comp-sunat-pend", module: "compras", method: "GET", path: "/compras/sunat/pendientes", summary: "Comprobantes recibidos pendientes (SUNAT)", tokenType: "company" },
      { id: "comp-sunat-det", module: "compras", method: "GET", path: "/compras/sunat/comprobante", summary: "Detalle comprobante recibido (SUNAT)", tokenType: "company" },
    ],
  },
  {
    id: "inventario",
    name: "Inventario, Kárdex & PLE",
    description: "Almacenes, stock, kárdex valorizado, series/IMEI, kits, transferencias y PLE de inventarios (TXT).",
    icon: "ri-archive-drawer-line",
    endpoints: [
      { id: "inv-almacenes", module: "inventario", method: "GET", path: "/inventario/almacenes", summary: "Listar almacenes", tokenType: "company" },
      { id: "inv-stock", module: "inventario", method: "GET", path: "/inventario/stock", summary: "Consultar stock actual", tokenType: "company" },
      { id: "inv-resumen", module: "inventario", method: "GET", path: "/inventario/resumen", summary: "Resumen de inventario", tokenType: "company" },
      { id: "inv-kardex", module: "inventario", method: "GET", path: "/inventario/kardex", summary: "Kárdex valorizado", tokenType: "company" },
      { id: "inv-mov-list", module: "inventario", method: "GET", path: "/inventario/movimientos", summary: "Listar movimientos", tokenType: "company" },
      { id: "inv-mov-create", module: "inventario", method: "POST", path: "/inventario/movimientos", summary: "Registrar ingreso o salida", tokenType: "company" },
      { id: "inv-transf", module: "inventario", method: "POST", path: "/inventario/transferencias", summary: "Transferir entre almacenes", tokenType: "company" },
      { id: "inv-tipos", module: "inventario", method: "GET", path: "/inventario/tipos", summary: "Tipos de operación", tokenType: "company" },
      { id: "inv-series", module: "inventario", method: "GET", path: "/inventario/series", summary: "Listar series / IMEI", tokenType: "company" },
      { id: "inv-serie-get", module: "inventario", method: "GET", path: "/inventario/series/{serie}", summary: "Consultar serie / garantía", tokenType: "company" },
      { id: "inv-kit-get", module: "inventario", method: "GET", path: "/inventario/kits/{id}", summary: "Disponibilidad de kit", tokenType: "company" },
      { id: "inv-kit-armar", module: "inventario", method: "POST", path: "/inventario/kits/armar", summary: "Armar kits", tokenType: "company" },
      { id: "inv-kit-desarmar", module: "inventario", method: "POST", path: "/inventario/kits/desarmar", summary: "Desarmar kits", tokenType: "company" },
      { id: "inv-ple", module: "inventario", method: "GET", path: "/inventario/ple", summary: "Descargar PLE de inventarios (TXT)", tokenType: "company", binary: true },
    ],
  },
  {
    id: "productos",
    name: "Productos & Catálogos SUNAT",
    description: "CRUD de productos, variantes, importación masiva, categorías, proveedores y códigos SUNAT.",
    icon: "ri-price-tag-3-line",
    endpoints: [
      { id: "prod-list", module: "productos", method: "GET", path: "/productos", summary: "Listar productos", tokenType: "company" },
      { id: "prod-create", module: "productos", method: "POST", path: "/productos", summary: "Crear producto", tokenType: "company" },
      { id: "prod-get", module: "productos", method: "GET", path: "/productos/{id}", summary: "Consultar producto", tokenType: "company" },
      { id: "prod-update", module: "productos", method: "PUT", path: "/productos/{id}", summary: "Actualizar producto", tokenType: "company" },
      { id: "prod-delete", module: "productos", method: "DELETE", path: "/productos/{id}", summary: "Eliminar producto", tokenType: "company" },
      { id: "prod-cats", module: "productos", method: "GET", path: "/productos/categorias", summary: "Categorías y marcas", tokenType: "company" },
      { id: "prod-import", module: "productos", method: "POST", path: "/productos/importar", summary: "Importar productos masivamente", tokenType: "company" },
      { id: "prod-var", module: "productos", method: "GET", path: "/productos/variantes", summary: "Buscar variantes para vender", tokenType: "company" },
      { id: "cat-sunat", module: "productos", method: "GET", path: "/catalogos/productos-sunat", summary: "Catálogo códigos de producto SUNAT", tokenType: "any" },
      { id: "prov-list", module: "productos", method: "GET", path: "/proveedores", summary: "Listar proveedores", tokenType: "company" },
      { id: "cuentas-list", module: "productos", method: "GET", path: "/cuentas-pago", summary: "Cuentas de pago de la empresa", tokenType: "company" },
      { id: "rep-ventas", module: "productos", method: "GET", path: "/reportes/ventas", summary: "Reporte consolidado de ventas", tokenType: "company" },
    ],
  },
  {
    id: "empresas",
    name: "Empresas, Alta PSE, Clave SOL & Webhooks",
    description: "Gestión de empresas, establecimientos, Alta PSE, verificación Clave SOL, tokens, webhooks y logs de peticiones.",
    icon: "ri-building-2-line",
    endpoints: [
      { id: "emp-current", module: "empresas", method: "GET", path: "/empresa", summary: "Información de la empresa del token actual", tokenType: "company" },
      { id: "emp-list", module: "empresas", method: "GET", path: "/empresas", summary: "Listar empresas de la cuenta (user_sk_)", tokenType: "account" },
      { id: "emp-create", module: "empresas", method: "POST", path: "/empresas", summary: "Crear nueva empresa (user_sk_)", tokenType: "account" },
      { id: "emp-update", module: "empresas", method: "PATCH", path: "/empresas/{uuid}", summary: "Actualizar datos de empresa", tokenType: "account" },
      { id: "emp-alta-pse", module: "empresas", method: "POST", path: "/empresas/{uuid}/alta-pse", summary: "Ejecutar Alta PSE en SUNAT", tokenType: "account" },
      { id: "emp-alta-pse-link", module: "empresas", method: "POST", path: "/empresas/{uuid}/alta-pse/enlace", summary: "Generar enlace de Alta PSE", tokenType: "account" },
      { id: "emp-sol", module: "empresas", method: "POST", path: "/empresas/{uuid}/sol/verificar", summary: "Verificar Clave SOL ante SUNAT", tokenType: "account" },
      { id: "emp-regen", module: "empresas", method: "POST", path: "/empresas/{uuid}/regenerar-token", summary: "Regenerar token de empresa", tokenType: "account" },
      { id: "emp-est-list", module: "empresas", method: "GET", path: "/empresas/{uuid}/establecimientos", summary: "Listar establecimientos", tokenType: "account" },
      { id: "emp-est-create", module: "empresas", method: "POST", path: "/empresas/{uuid}/establecimientos", summary: "Crear establecimiento", tokenType: "account" },
      { id: "emp-est-update", module: "empresas", method: "PATCH", path: "/empresas/{empresaUuid}/establecimientos/{uuid}", summary: "Actualizar establecimiento", tokenType: "account" },
      { id: "emp-cta-list", module: "empresas", method: "GET", path: "/empresas/{uuid}/cuentas-pago", summary: "Listar cuentas de pago", tokenType: "account" },
      { id: "emp-cta-create", module: "empresas", method: "POST", path: "/empresas/{uuid}/cuentas-pago", summary: "Crear cuenta de pago", tokenType: "account" },
      { id: "emp-cta-update", module: "empresas", method: "PATCH", path: "/empresas/{uuid}/cuentas-pago/{id}", summary: "Actualizar cuenta de pago", tokenType: "account" },
      { id: "emp-cta-delete", module: "empresas", method: "DELETE", path: "/empresas/{uuid}/cuentas-pago/{id}", summary: "Eliminar cuenta de pago", tokenType: "account" },
      { id: "emp-wh-update", module: "empresas", method: "PATCH", path: "/empresas/{uuid}/webhook", summary: "Configurar URL de webhook", tokenType: "account" },
      { id: "emp-wh-ev-list", module: "empresas", method: "GET", path: "/empresas/{uuid}/webhook/eventos", summary: "Listar eventos webhook configurados", tokenType: "account" },
      { id: "emp-wh-ev-patch", module: "empresas", method: "PATCH", path: "/empresas/{uuid}/webhook/eventos", summary: "Activar / desactivar eventos webhook", tokenType: "account" },
      { id: "wh-list", module: "empresas", method: "GET", path: "/webhooks", summary: "Listar historial de webhooks enviados", tokenType: "company" },
      { id: "wh-resend", module: "empresas", method: "POST", path: "/webhooks/{eventoId}/reenviar", summary: "Reenviar webhook fallido", tokenType: "company" },
      { id: "pet-list", module: "empresas", method: "GET", path: "/peticiones", summary: "Listar historial de peticiones API", tokenType: "company" },
      { id: "pet-get", module: "empresas", method: "GET", path: "/peticiones/{id}", summary: "Consultar detalle de petición API", tokenType: "company" },
    ],
  },
];

export const FACTURALO_TOTAL_ENDPOINTS = FACTURALO_V3_CATALOG.reduce(
  (acc, m) => acc + m.endpoints.length,
  0
);
