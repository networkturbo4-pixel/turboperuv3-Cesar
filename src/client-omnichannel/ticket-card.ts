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
  { label: string; color: string; glow: string; bg: string; step: number }
> = {
  open: {
    label: 'ABIERTO',
    color: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.38)',
    bg: 'rgba(59, 130, 246, 0.16)',
    step: 1,
  },
  in_progress: {
    label: 'EN PROCESO',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.36)',
    bg: 'rgba(245, 158, 11, 0.16)',
    step: 2,
  },
  on_the_way: {
    label: 'TÉCNICO EN CAMINO',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.38)',
    bg: 'rgba(139, 92, 246, 0.16)',
    step: 2,
  },
  resolved: {
    label: 'RESUELTO',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.36)',
    bg: 'rgba(16, 185, 129, 0.16)',
    step: 3,
  },
  closed: {
    label: 'CERRADO',
    color: '#64748b',
    glow: 'rgba(100, 116, 139, 0.3)',
    bg: 'rgba(100, 116, 139, 0.16)',
    step: 3,
  },
};

const PRIORITY_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  low: { label: 'Baja', color: '#64748b', bg: 'rgba(100,116,139,0.12)' },
  normal: { label: 'Normal', color: '#2563eb', bg: 'rgba(37,99,235,0.12)' },
  high: { label: 'Alta', color: '#d97706', bg: 'rgba(245,158,11,0.14)' },
  urgent: { label: 'Urgente', color: '#dc2626', bg: 'rgba(239,68,68,0.14)' },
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
    if (lines.length === maxLines - 1) {
      while (ctx.measureText(finalLine + '…').width > maxWidth && finalLine.length > 4) {
        finalLine = finalLine.slice(0, -1);
      }
    }
    lines.push(finalLine);
  }
  return lines.slice(0, maxLines);
}

/**
 * Genera una imagen vertical tamaño Reels 9:16 (720×1280 JPEG) estilo Apple Wallet / iOS Live Pass
 * optimizada para verse a pantalla completa en WhatsApp desde el celular.
 */
export function renderTicketCardDataUrl(
  ticket: TicketCardData,
  brandName = 'Soporte Técnico'
): string {
  const W = 720;
  const H = 1280;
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

  // 1. Fondo Reels oscuro moderno con halo ambiental del color del estado
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#07090f');
  bgGrad.addColorStop(0.5, '#0f1320');
  bgGrad.addColorStop(1, '#090b12');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Halo radial superior sutil
  const radialTop = ctx.createRadialGradient(W * 0.5, 140, 20, W * 0.5, 140, 420);
  radialTop.addColorStop(0, st.glow);
  radialTop.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radialTop;
  ctx.fillRect(0, 0, W, 620);

  // Marca superior centrada
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(brandName.toUpperCase(), W / 2, 74);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Actualización de Ticket', W / 2, 114);
  ctx.textAlign = 'left';

  // 2. Tarjeta Pass central vertical (estilo Apple Wallet)
  const cardX = 44;
  const cardY = 152;
  const cardW = W - 88;
  const cardH = H - 252;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Clip interno de la tarjeta
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.clip();

  // Cabecera oscura de la tarjeta Pass
  const headH = 310;
  const headGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headH);
  headGrad.addColorStop(0, '#0f172a');
  headGrad.addColorStop(1, '#182235');
  ctx.fillStyle = headGrad;
  ctx.fillRect(cardX, cardY, cardW, headH);

  // Línea superior de acento
  ctx.fillStyle = st.color;
  ctx.fillRect(cardX, cardY, cardW, 8);

  // Pill de estado centrado
  ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const stW = ctx.measureText(st.label).width + 44;
  const stX = W / 2 - stW / 2;
  const stY = cardY + 42;
  drawRoundedRect(ctx, stX, stY, stW, 40, 20);
  ctx.fillStyle = st.bg;
  ctx.fill();
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(stX + 18, stY + 20, 5, 0, Math.PI * 2);
  ctx.fillStyle = st.color;
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.fillText(st.label, stX + 30, stY + 25);

  // Código gigante centrado
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`#${code}`, W / 2, cardY + 154);

  ctx.fillStyle = 'rgba(255,255,255,0.58)';
  ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(dateStr, W / 2, cardY + 188);

  // Progreso de 3 pasos dentro de la cabecera
  const steps = ['Recibido', 'En atención', 'Resuelto'];
  const barY = cardY + 244;
  const sX = cardX + 64;
  const eX = cardX + cardW - 64;
  const gap = (eX - sX) / 2;

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(sX, barY);
  ctx.lineTo(eX, barY);
  ctx.stroke();

  const activeEnd = sX + gap * Math.min(2, Math.max(0, st.step - 1));
  ctx.strokeStyle = st.color;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(sX, barY);
  ctx.lineTo(activeEnd, barY);
  ctx.stroke();

  steps.forEach((lbl, idx) => {
    const cx = sX + gap * idx;
    const ok = idx + 1 <= st.step;
    ctx.beginPath();
    ctx.arc(cx, barY, ok ? 10 : 7, 0, Math.PI * 2);
    ctx.fillStyle = ok ? st.color : '#334155';
    ctx.fill();
    if (ok) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.fillStyle = ok ? '#ffffff' : 'rgba(255,255,255,0.48)';
    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = idx === 0 ? 'left' : idx === 2 ? 'right' : 'center';
    ctx.fillText(lbl, cx, barY + 30);
  });
  ctx.textAlign = 'left';

  // Línea perforada estilo ticket
  const perfY = cardY + headH + 2;
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 26, perfY);
  ctx.lineTo(cardX + cardW - 26, perfY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Cuerpo estructurado con mini-tarjetas modernas
  const padX = cardX + 34;
  const innerW = cardW - 68;
  let curY = perfY + 42;

  // Bloque Asunto
  ctx.fillStyle = '#64748b';
  ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('ASUNTO / SOLICITUD', padX, curY);
  curY += 32;

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const subjLines = wrapText(ctx, ticket.subject || 'Soporte Técnico', innerW, 2);
  subjLines.forEach((ln) => {
    ctx.fillText(ln, padX, curY);
    curY += 36;
  });

  if (ticket.description) {
    curY += 4;
    ctx.fillStyle = '#475569';
    ctx.font = '400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const descLines = wrapText(ctx, ticket.description, innerW, 3);
    descLines.forEach((ln) => {
      ctx.fillText(ln, padX, curY);
      curY += 24;
    });
  }

  curY += 20;

  // Helper para cajita moderna de metadato
  const drawInfoBox = (
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    value: string,
    valColor = '#0f172a'
  ) => {
    drawRoundedRect(ctx, x, y, w, h, 18);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(label.toUpperCase(), x + 18, y + 28);

    ctx.fillStyle = valColor;
    ctx.font = '700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(String(value || '—').slice(0, 26), x + 18, y + 58);
  };

  const halfW = (innerW - 14) / 2;
  drawInfoBox(padX, curY, innerW, 80, 'Cliente', ticket.customerName || 'Cliente');
  curY += 94;

  drawInfoBox(padX, curY, halfW, 80, 'Categoría', ticket.category || 'Soporte');
  drawInfoBox(padX + halfW + 14, curY, halfW, 80, 'Prioridad', pr.label, pr.color);
  curY += 94;

  drawInfoBox(
    padX,
    curY,
    innerW,
    80,
    'Técnico asignado',
    ticket.assignedTechnician || 'Por asignar'
  );

  // Pie interior de verificación
  const footY = cardY + cardH - 54;
  drawRoundedRect(ctx, padX, footY - 12, innerW, 44, 14);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#475569';
  ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Responde a este chat si necesitas ayuda adicional', W / 2, footY + 15);
  ctx.textAlign = 'left';

  ctx.restore();

  // Muescas circulares laterales del ticket perforado
  ctx.fillStyle = '#0d111c';
  ctx.beginPath();
  ctx.arc(cardX, perfY, 18, 0, Math.PI * 2);
  ctx.arc(cardX + cardW, perfY, 18, 0, Math.PI * 2);
  ctx.fill();

  // Pie exterior Reels
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`Ticket verificado · ${brandName}`, W / 2, H - 44);
  ctx.textAlign = 'left';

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
