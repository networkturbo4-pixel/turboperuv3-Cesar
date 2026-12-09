export interface TicketCardData {
  id: number | string;
  code?: string;
  subject: string;
  category?: string;
  priority?: string;
  status: string;
  customerName?: string;
  assignedTechnician?: string;
  description?: string;
  updatedAt?: string;
}

const STATUS_META: Record<
  string,
  { label: string; color: string; bg: string; step: number }
> = {
  open: { label: 'ABIERTO', color: '#3b82f6', bg: 'rgba(59,130,246,0.18)', step: 1 },
  in_progress: { label: 'EN PROCESO', color: '#f59e0b', bg: 'rgba(245,158,11,0.18)', step: 2 },
  on_the_way: { label: 'TÉCNICO EN CAMINO', color: '#8b5cf6', bg: 'rgba(139,92,246,0.18)', step: 2 },
  resolved: { label: 'RESUELTO', color: '#10b981', bg: 'rgba(16,185,129,0.18)', step: 3 },
  closed: { label: 'CERRADO', color: '#64748b', bg: 'rgba(100,116,139,0.18)', step: 3 },
};

const PRIORITY_LABELS: Record<string, { label: string; color: string }> = {
  low: { label: 'Baja', color: '#64748b' },
  normal: { label: 'Normal', color: '#2563eb' },
  high: { label: 'Alta', color: '#f59e0b' },
  urgent: { label: 'Urgente', color: '#ef4444' },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = String(text || '').trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) {
    let finalLine = line;
    if (lines.length === maxLines - 1 && words.length > 0) {
      while (ctx.measureText(finalLine + '…').width > maxWidth && finalLine.length > 4) {
        finalLine = finalLine.slice(0, -1);
      }
    }
    lines.push(finalLine);
  }
  return lines.slice(0, maxLines);
}

/**
 * Genera una imagen profesional estilo Apple Wallet / Boarding Pass Ticket (840x480 JPEG)
 * lista para enviar al cliente por WhatsApp, Messenger o Instagram.
 */
export function renderTicketCardDataUrl(
  ticket: TicketCardData,
  brandName = 'Soporte Técnico'
): string {
  const W = 840;
  const H = 480;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const stKey = String(ticket.status || 'open').toLowerCase();
  const st = STATUS_META[stKey] || STATUS_META.open;
  const prKey = String(ticket.priority || 'normal').toLowerCase();
  const pr = PRIORITY_LABELS[prKey] || PRIORITY_LABELS.normal;
  const code = ticket.code || `TKT-${String(ticket.id).padStart(4, '0')}`;
  const dateStr = new Date(ticket.updatedAt || Date.now()).toLocaleString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  // Fondo exterior sutil
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, W, H);

  // Tarjeta principal con sombra suave
  const cardX = 28;
  const cardY = 24;
  const cardW = W - 56;
  const cardH = H - 48;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Clip interno de la tarjeta
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.clip();

  // Cabecera oscura estilo Linear / Apple Wallet
  const headerH = 154;
  const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headerH);
  headerGrad.addColorStop(0, '#0f172a');
  headerGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Barra de acento de estado arriba
  ctx.fillStyle = st.color;
  ctx.fillRect(cardX, cardY, cardW, 6);

  // Nombre comercial + subtítulo
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(brandName.toUpperCase(), cardX + 32, cardY + 42);

  // Código del ticket grande
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`#${code}`, cardX + 32, cardY + 84);

  // Pill de estado a la derecha
  ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const pillTextW = ctx.measureText(st.label).width;
  const pillW = pillTextW + 34;
  const pillH = 34;
  const pillX = cardX + cardW - pillW - 30;
  const pillY = cardY + 34;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 17);
  ctx.fillStyle = st.bg;
  ctx.fill();
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(pillX + 14, pillY + pillH / 2, 4, 0, Math.PI * 2);
  ctx.fillStyle = st.color;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.fillText(st.label, pillX + 24, pillY + 21);

  // Progreso visual de 3 pasos dentro de la cabecera
  const steps = ['Recibido', 'En atención', 'Resuelto'];
  const barY = cardY + 118;
  const startX = cardX + 42;
  const endX = cardX + cardW - 42;
  const stepGap = (endX - startX) / 2;

  // Línea base
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(startX, barY);
  ctx.lineTo(endX, barY);
  ctx.stroke();

  // Línea activa
  const activeEndX = startX + stepGap * Math.min(2, Math.max(0, st.step - 1));
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(startX, barY);
  ctx.lineTo(activeEndX, barY);
  ctx.stroke();

  steps.forEach((lbl, idx) => {
    const cx = startX + stepGap * idx;
    const reached = idx + 1 <= st.step;
    ctx.beginPath();
    ctx.arc(cx, barY, reached ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = reached ? st.color : '#475569';
    ctx.fill();
    if (reached) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = reached ? '#ffffff' : 'rgba(255,255,255,0.5)';
    ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = idx === 0 ? 'left' : idx === 2 ? 'right' : 'center';
    ctx.fillText(lbl, cx, barY + 22);
  });
  ctx.textAlign = 'left';

  // Línea punteada perforada estilo ticket
  const perfY = cardY + headerH + 2;
  ctx.setLineDash([7, 6]);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 18, perfY);
  ctx.lineTo(cardX + cardW - 18, perfY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Cuerpo de información
  const bodyY = perfY + 34;

  // Asunto
  ctx.fillStyle = '#64748b';
  ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('ASUNTO / SOLICITUD', cardX + 32, bodyY);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const subjLines = wrapText(ctx, ticket.subject || 'Atención de soporte', cardW - 64, 2);
  subjLines.forEach((ln, i) => {
    ctx.fillText(ln, cardX + 32, bodyY + 28 + i * 28);
  });

  // Grid de metadatos (Cliente, Categoría, Prioridad, Técnico)
  const metaY = bodyY + 96;
  const col1 = cardX + 32;
  const col2 = cardX + 290;
  const col3 = cardX + 540;

  const drawField = (x: number, y: number, label: string, val: string, valColor = '#0f172a') => {
    ctx.fillStyle = '#64748b';
    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(label.toUpperCase(), x, y);
    ctx.fillStyle = valColor;
    ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(String(val || '—').slice(0, 26), x, y + 22);
  };

  drawField(col1, metaY, 'Cliente', ticket.customerName || 'Cliente');
  drawField(col2, metaY, 'Categoría', ticket.category || 'Soporte Técnico');
  drawField(col3, metaY, 'Prioridad', pr.label, pr.color);

  const metaY2 = metaY + 58;
  drawField(col1, metaY2, 'Técnico asignado', ticket.assignedTechnician || 'Por asignar');
  drawField(col2, metaY2, 'Actualizado', dateStr);

  // Pie sutil
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Responde a este chat si necesitas agregar información adicional.', cardX + 32, cardY + cardH - 22);

  ctx.restore();

  // Muescas circulares laterales del ticket
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.arc(cardX, perfY, 13, 0, Math.PI * 2);
  ctx.arc(cardX + cardW, perfY, 13, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/jpeg', 0.88);
}

export function getTicketStatusLabel(status: string): string {
  const key = String(status || 'open').toLowerCase();
  const map: Record<string, string> = {
    open: 'Abierto',
    in_progress: 'En proceso',
    on_the_way: 'Técnico en camino',
    resolved: 'Resuelto',
    closed: 'Cerrado',
  };
  return map[key] || status;
}
