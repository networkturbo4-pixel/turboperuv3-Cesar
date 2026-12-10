"use strict";(()=>{function C(t,e,n="info"){let o=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,o);return}console.log(`[Toast ${o}] ${t}: ${e}`)}function Dt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let o=document.createElement("dialog");o.id="omnichannel-confirm-dialog",o.className="crm-modal-surface",o.setAttribute("data-style","modern-clean"),o.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";o.innerHTML=`
      <div style="padding:20px 22px;">
        <h3 style="margin:0 0 8px 0;font-size:16px;font-weight:700;">${t.title}</h3>
        <p style="margin:0 0 18px 0;font-size:13px;line-height:1.5;opacity:0.85;">${t.message}</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="omni-confirm-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.cancelText||"Cancelar"}
          </button>
          <button type="button" id="omni-confirm-ok" style="padding:8px 16px;border-radius:10px;border:none;background:${i};color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            <span>${t.confirmText||"Confirmar"}</span>
            <kbd style="font-size:10px;line-height:1;padding:2px 5px;border-radius:5px;background:rgba(255,255,255,0.18);font-family:inherit;font-weight:600;">Enter \u21B5</kbd>
          </button>
        </div>
      </div>
    `,document.body.appendChild(o);let a=!1,s=l=>{if(!a)if(l.key==="Enter"&&!l.shiftKey&&!l.ctrlKey&&!l.altKey&&!l.metaKey){let p=document.activeElement;if(p&&p.id==="omni-confirm-cancel")return;l.preventDefault(),l.stopPropagation(),c(!0)}else l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),c(!1))},c=l=>{if(!a){a=!0,document.removeEventListener("keydown",s,!0);try{o.close()}catch{}o.remove(),e(l)}};document.addEventListener("keydown",s,!0),o.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>c(!1)),o.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>c(!0)),o.addEventListener("cancel",l=>{l.preventDefault(),c(!1)}),typeof o.showModal=="function"?(o.showModal(),setTimeout(()=>{o.querySelector("#omni-confirm-ok")?.focus()},0)):c(window.confirm(`${t.title}

${t.message}`))})}var Un={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function x(t,e=16,n=""){let o=Un[t]||Un.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var Fn={all:"fa-regular fa-comments",whatsapp:"fa-brands fa-whatsapp",whatsapp2:"fa-brands fa-whatsapp",facebook:"fa-brands fa-facebook-messenger",instagram:"fa-brands fa-instagram",tiktok:"fa-brands fa-tiktok"};function Qe(t,e=18,n=""){return`<i class="${Fn[t]||Fn.whatsapp} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function mo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],c=(a.x+s.x)/2,l=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,c,l)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function Ut(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),c=Math.min(a,s/2);t.beginPath(),t.moveTo(e+c,n),t.lineTo(e+o-c,n),t.quadraticCurveTo(e+o,n,e+o,n+c),t.lineTo(e+o,n+i-c),t.quadraticCurveTo(e+o,n+i,e+o-c,n+i),t.lineTo(e+c,n+i),t.quadraticCurveTo(e,n+i,e,n+i-c),t.lineTo(e,n+c),t.quadraticCurveTo(e,n,e+c,n),t.closePath()}function ln(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let c=new Image;c.onload=()=>{s(c)},c.src=String(a.result)},a.readAsDataURL(e);function s(c){let l=0,p="#10b981",y=7,f="none",b=[],w=[],g=[],m=null,k=!1,I=!1,_=null,H=0,P=0,r=0,j=0,M=0,V=0,S=36,D=0,U=null,ne=0,pe=0,ie=0,ue=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${x("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${x("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${x("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${x("trash",16)}
              </button>
            </div>

            <div class="wa-editor-styling-right">
              <!-- Selector de Grosor de Trazos -->
              <div class="wa-stroke-palette" id="wa-stroke-palette" title="Grosor de trazo">
                <button type="button" class="wa-stroke-btn" data-width="3" title="Trazo fino (3px)">
                  <span style="width:4px;height:4px;"></span>
                </button>
                <button type="button" class="wa-stroke-btn active" data-width="7" title="Trazo medio (7px)">
                  <span style="width:7px;height:7px;"></span>
                </button>
                <button type="button" class="wa-stroke-btn" data-width="14" title="Trazo grueso (14px)">
                  <span style="width:11px;height:11px;"></span>
                </button>
                <button type="button" class="wa-stroke-btn" data-width="24" title="Trazo extra grueso (24px)">
                  <span style="width:15px;height:15px;"></span>
                </button>
              </div>

              <!-- Paleta de Color R\xE1pida -->
              <div class="wa-color-palette" id="wa-color-palette">
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((O,F)=>`
                    <button type="button" class="wa-color-swatch ${F===0?"active":""}" style="background-color:${O};" data-color="${O}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${x("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${x("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${x("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${x("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${x("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${x("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${x("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${x("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(O=>`
                <button type="button" class="wa-emoji-item" data-emoji="${O}">${O}</button>
              `).join("")}
          </div>
        </div>

        <!-- Modal overlay para Texto y Ubicaci\xF3n (Reemplazo sin window.prompt) -->
        <div class="wa-editor-modal" id="wa-input-modal" style="display:none;">
          <div class="wa-editor-modal-card">
            <h3 id="wa-input-modal-title">Escribir Texto</h3>
            <input type="text" id="wa-input-modal-text" class="form-control" placeholder="Escriba aqu\xED..." autocomplete="off" />
            <div class="wa-editor-modal-actions">
              <button type="button" class="btn btn-secondary btn-sm" id="wa-input-modal-cancel">Cancelar</button>
              <button type="button" class="btn btn-primary btn-sm" id="wa-input-modal-confirm">Aceptar</button>
            </div>
          </div>
        </div>

        <!-- \xC1rea Central de Lienzo / Canvas -->
        <div class="wa-editor-viewport" id="wa-editor-viewport">
          <canvas id="wa-photo-canvas"></canvas>
        </div>

        <!-- Barra Inferior WhatsApp: Pie de Foto Moderno Glassmorphism + Bot\xF3n Enviar Circular -->
        <footer class="wa-editor-bottombar">
          <div class="wa-editor-caption-card">
            <span class="wa-editor-caption-prefix">
              ${x("smile",18)}
            </span>
            <input
              type="text"
              id="wa-caption-input"
              class="wa-caption-input"
              placeholder="A\xF1adir un pie de foto..."
              autocomplete="off"
            />
          </div>
          <button type="button" class="wa-btn-send-photo" id="wa-btn-send" title="Enviar Foto a WhatsApp">
            ${x("send",19)}
          </button>
        </footer>
      </div>
    `;let A=i.querySelector("#wa-photo-canvas"),v=A.getContext("2d"),le=i.querySelector("#wa-editor-viewport"),me=i.querySelector("#wa-stickers-popover"),ke=i.querySelector("#wa-caption-input"),J=i.querySelector("#wa-btn-delete-selected"),he=i.querySelector("#wa-input-modal"),be=i.querySelector("#wa-input-modal-title"),ge=i.querySelector("#wa-input-modal-text"),z=i.querySelector("#wa-input-modal-cancel"),Se=i.querySelector("#wa-input-modal-confirm"),X=null;function je(O,F){return new Promise(W=>{be.textContent=O,ge.value=F,he.style.display="flex",ge.focus(),ge.select(),X=W})}let Pe=O=>{he.style.display="none",X&&(X(O),X=null)};z.addEventListener("click",()=>Pe(null)),Se.addEventListener("click",()=>Pe(ge.value.trim()||null)),ge.addEventListener("keydown",O=>{O.key==="Enter"?(O.preventDefault(),Pe(ge.value.trim()||null)):O.key==="Escape"&&Pe(null)});function L(){g.push({objects:JSON.parse(JSON.stringify(b)),strokes:JSON.parse(JSON.stringify(w))}),g.length>25&&g.shift()}function R(){let O=l===90||l===270,F=O?c.naturalHeight:c.naturalWidth,W=O?c.naturalWidth:c.naturalHeight,B=Math.min(le.clientWidth-20,960),G=Math.min(le.clientHeight-20,680),K=Math.min(B/F,G/W,1);A.width=F,A.height=W,A.style.width=`${Math.round(F*K)}px`,A.style.height=`${Math.round(W*K)}px`,N()}function N(){v.clearRect(0,0,A.width,A.height),v.save(),v.translate(A.width/2,A.height/2),v.rotate(l*Math.PI/180);let O=l===90||l===270,F=O?A.height:A.width,W=O?A.width:A.height;v.drawImage(c,-F/2,-W/2,F,W),v.restore();for(let B of w)mo(v,B);for(let B of b){v.save(),v.translate(B.x+B.width/2,B.y+B.height/2),v.rotate(B.rotation);let G=B.width/2,K=B.height/2;if(B.type==="rect")v.lineWidth=B.strokeWidth||6,v.strokeStyle=B.color,v.strokeRect(-G,-K,B.width,B.height);else if(B.type==="circle")v.beginPath(),v.lineWidth=B.strokeWidth||6,v.strokeStyle=B.color,v.ellipse(0,0,Math.abs(G),Math.abs(K),0,0,Math.PI*2),v.stroke();else if(B.type==="arrow"){let Y=B.strokeWidth||7;v.beginPath(),v.lineWidth=Y,v.strokeStyle=B.color,v.fillStyle=B.color,v.moveTo(-G,0),v.lineTo(G-Y*2.5,0),v.stroke(),v.beginPath(),v.moveTo(G,0),v.lineTo(G-Y*3.5,-Y*2),v.lineTo(G-Y*3.5,Y*2),v.closePath(),v.fill()}else if(B.type==="text")v.font=`bold ${B.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.fillStyle=B.color,v.textAlign="center",v.textBaseline="middle",v.shadowColor="rgba(0,0,0,0.85)",v.shadowBlur=Math.round((B.fontSize||36)*.2),v.fillText(B.text||"",0,0);else if(B.type==="emoji")v.font=`${B.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,v.textAlign="center",v.textBaseline="middle",v.fillText(B.text||"\u2B50",0,0);else if(B.type==="location"){let Y=B.width,re=B.height,_e=re/2,we=re/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.28)",v.shadowBlur=Math.round(14*we),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*we);let $e=B.cardStyle==="dark";$e?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",Ut(v,-G,-K,Y,re,_e),v.fill(),v.restore(),v.strokeStyle=$e?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=$e?1.5:1,Ut(v,-G,-K,Y,re,_e),v.stroke();let Me=we,Ue=-G+20*Me+6*Me,Fe=-2*Me;v.save(),v.translate(Ue,Fe),v.scale(Me,Me),v.beginPath(),v.ellipse(0,11,4.5,2,0,0,Math.PI*2),v.fillStyle="rgba(0, 0, 0, 0.22)",v.fill(),v.beginPath(),v.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),v.lineTo(0,9.5),v.closePath(),v.fillStyle=B.color&&B.color!=="#ffffff"&&B.color!=="#000000"?B.color:"#ef4444",v.fill(),v.beginPath(),v.arc(0,-3,3,0,Math.PI*2),v.fillStyle="#ffffff",v.fill(),v.restore();let Te=Ue+17*Me;v.font=`bold ${B.fontSize||Math.round(20*Me)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=$e?"#ffffff":"#0f172a",v.fillText(B.text||"Lima, Per\xFA",Te,0)}else if(B.type==="clock"){let Y=B.width,re=B.height,_e=re/2,we=re/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.32)",v.shadowBlur=Math.round(14*we),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*we);let $e=B.cardStyle!=="white";$e?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",Ut(v,-G,-K,Y,re,_e),v.fill(),v.restore(),v.strokeStyle=$e?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=$e?1.5:1,Ut(v,-G,-K,Y,re,_e),v.stroke();let Me=-G+20*we+6*we,Ue=0,Fe=9.8*we;v.beginPath(),v.arc(Me,Ue,Fe,0,Math.PI*2),v.fillStyle=$e?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",v.fill(),v.strokeStyle=B.color&&B.color!=="#ffffff"&&B.color!=="#000000"?B.color:$e?"#38bdf8":"#2563eb",v.lineWidth=2*we,v.stroke(),v.beginPath(),v.arc(Me,Ue,1.8*we,0,Math.PI*2),v.fillStyle=$e?"#38bdf8":"#2563eb",v.fill();let Te=(B.text||"12:00").split(":"),ze=parseInt(Te[0],10)||12,We=parseInt(Te[1],10)||0,Re=(ze%12+We/60)*(Math.PI/6)-Math.PI/2,lt=We*(Math.PI/30)-Math.PI/2;v.beginPath(),v.moveTo(Me,Ue),v.lineTo(Me+Math.cos(Re)*(Fe*.54),Ue+Math.sin(Re)*(Fe*.54)),v.strokeStyle=$e?"#ffffff":"#0f172a",v.lineWidth=2.2*we,v.lineCap="round",v.stroke(),v.beginPath(),v.moveTo(Me,Ue),v.lineTo(Me+Math.cos(lt)*(Fe*.78),Ue+Math.sin(lt)*(Fe*.78)),v.strokeStyle=$e?"#38bdf8":"#2563eb",v.lineWidth=1.6*we,v.lineCap="round",v.stroke();let it=Me+17*we;v.font=`bold ${B.fontSize||Math.round(24*we)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=$e?"#ffffff":"#0f172a",v.fillText(B.text||"12:00",it,0)}if(m===B.id){let Y=ae(),re=10*Y,_e=Math.max(8*Y,8),we=26*Y;v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*Y,2),v.setLineDash([6*Y,6*Y]),v.strokeRect(-G-re,-K-re,B.width+re*2,B.height+re*2),v.setLineDash([]);let $e=[{x:-G-re,y:-K-re},{x:G+re,y:-K-re},{x:-G-re,y:K+re},{x:G+re,y:K+re}];for(let Me of $e)v.beginPath(),v.arc(Me.x,Me.y,_e,0,Math.PI*2),v.fillStyle="#10b981",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*Y,2),v.stroke();v.beginPath(),v.moveTo(0,-K-re),v.lineTo(0,-K-re-we),v.strokeStyle="#3b82f6",v.lineWidth=Math.max(2*Y,2),v.stroke(),v.beginPath(),v.arc(0,-K-re-we,_e,0,Math.PI*2),v.fillStyle="#3b82f6",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*Y,2),v.stroke()}v.restore()}J&&(J.style.display=m?"inline-flex":"none")}function ae(){let O=A.getBoundingClientRect();return O.width?A.width/O.width:1}function Q(O){let F=A.getBoundingClientRect(),W="touches"in O&&O.touches.length>0?O.touches[0].clientX:O.clientX,B="touches"in O&&O.touches.length>0?O.touches[0].clientY:O.clientY,G=A.width/F.width,K=A.height/F.height;return{x:(W-F.left)*G,y:(B-F.top)*K}}function oe(O,F){let W=ae(),B=Math.max(30*W,30),G=26*W;for(let K=b.length-1;K>=0;K--){let Y=b[K],re=Y.x+Y.width/2,_e=Y.y+Y.height/2,we=O-re,$e=F-_e,Me=Math.cos(-Y.rotation),Ue=Math.sin(-Y.rotation),Fe=we*Me-$e*Ue,Te=we*Ue+$e*Me,ze=Y.width/2,We=Y.height/2,Re=10*W;if(m===Y.id){if(Math.hypot(Fe,Te-(-We-Re-G))<=B)return{hitObject:Y,handle:"rotate"};let lt=[{x:-ze-Re,y:-We-Re},{x:ze+Re,y:-We-Re},{x:-ze-Re,y:We+Re},{x:ze+Re,y:We+Re}];for(let it of lt)if(Math.hypot(Fe-it.x,Te-it.y)<=B)return{hitObject:Y,handle:"scale"}}if(Math.abs(Fe)<=ze+Re+15*W&&Math.abs(Te)<=We+Re+15*W)return{hitObject:Y,handle:null}}return{hitObject:null,handle:null}}let fe=O=>{let{x:F,y:W}=Q(O);if(ne=F,pe=W,ie=F,ue=W,f==="pencil"){L();let K=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720));U={color:p,width:Math.round(y*K),points:[{x:F,y:W}]},w.push(U),N(),O.cancelable&&O.preventDefault();return}let{hitObject:B,handle:G}=oe(F,W);B?(m=B.id,H=F,P=W,r=B.x,j=B.y,M=B.width,V=B.height,S=B.fontSize||36,D=B.rotation||0,G==="scale"||G==="rotate"?(I=!0,_=G):k=!0,N(),O.cancelable&&O.preventDefault()):(m=null,N())},Oe=O=>{let{x:F,y:W}=Q(O);if(ie=F,ue=W,f==="pencil"&&U){let B=U.points[U.points.length-1];(!B||Math.hypot(F-B.x,W-B.y)>=2)&&(U.points.push({x:F,y:W}),N()),O.cancelable&&O.preventDefault();return}if(k&&m){let B=b.find(G=>G.id===m);B&&(B.x=r+(F-H),B.y=j+(W-P),N()),O.cancelable&&O.preventDefault();return}if(I&&m&&_){let B=b.find(G=>G.id===m);if(B){let G=r+M/2,K=j+V/2;if(_==="scale"){let Y=Math.hypot(F-G,W-K),re=Math.max(20,Math.hypot(H-G,P-K)),_e=Y/re,we=Math.max(28,Math.round(M*_e)),$e=Math.max(28,Math.round(V*_e));B.x=G-we/2,B.y=K-$e/2,B.width=we,B.height=$e,S&&(B.fontSize=Math.max(14,Math.round(S*_e)))}else if(_==="rotate"){let Y=Math.atan2(W-K,F-G),re=Math.atan2(P-K,H-G);B.rotation=D+(Y-re)}N()}O.cancelable&&O.preventDefault()}},Xe=()=>{let O=Math.hypot(ne-ie,pe-ue);if(m&&!I&&!U&&O<8){let F=b.find(W=>W.id===m);F&&(F.type==="location"||F.type==="clock")&&(L(),F.cardStyle=F.cardStyle==="white"?"dark":"white",N())}f==="pencil"&&U&&(U=null),(k||I)&&L(),k=!1,I=!1,_=null};A.addEventListener("mousedown",fe),window.addEventListener("mousemove",Oe),window.addEventListener("mouseup",Xe),A.addEventListener("touchstart",fe,{passive:!1}),window.addEventListener("touchmove",Oe,{passive:!1}),window.addEventListener("touchend",Xe,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(O=>{O.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(F=>F.classList.remove("active")),O.classList.add("active"),p=O.getAttribute("data-color")||"#10b981",m){let F=b.find(W=>W.id===m);F&&(L(),F.color=p,N())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(O=>{O.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(F=>F.classList.remove("active")),O.classList.add("active"),y=Number(O.getAttribute("data-width"))||7,m){let F=b.find(W=>W.id===m);if(F){L();let W=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720));F.strokeWidth=Math.round(y*W),N()}}})}),J.addEventListener("click",()=>{if(m){L();let O=b.findIndex(F=>F.id===m);O!==-1&&b.splice(O,1),m=null,N()}}),window.addEventListener("keydown",O=>{if((O.key==="Delete"||O.key==="Backspace")&&m){let F=document.activeElement;if(F===ke||F===ge)return;L();let W=b.findIndex(B=>B.id===m);W!==-1&&b.splice(W,1),m=null,N()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(O=>{O.addEventListener("click",async()=>{let F=O.getAttribute("data-tool");if(F==="emoji"){me.style.display=me.style.display==="none"?"block":"none";return}if(me.style.display="none",F==="pencil"){f=f==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(K=>K.classList.remove("active")),f==="pencil"&&O.classList.add("active");return}f="none",i.querySelectorAll(".wa-tool-pill").forEach(K=>K.classList.remove("active"));let W=Math.max(1,Math.max(A.width,A.height)/750),B=A.width/2,G=A.height/2;if(F==="arrow"){L();let K=Math.round(180*W),Y=Math.round(50*W),re={id:`arrow_${Date.now()}`,type:"arrow",x:B-K/2,y:G-Y/2,width:K,height:Y,rotation:0,color:p,strokeWidth:Math.round(y*W)};b.push(re),m=re.id,N()}else if(F==="rect"){L();let K=Math.round(180*W),Y={id:`rect_${Date.now()}`,type:"rect",x:B-K/2,y:G-K/2,width:K,height:K,rotation:0,color:p,strokeWidth:Math.round(y*W)};b.push(Y),m=Y.id,N()}else if(F==="circle"){L();let K=Math.round(180*W),Y={id:`circle_${Date.now()}`,type:"circle",x:B-K/2,y:G-K/2,width:K,height:K,rotation:0,color:p,strokeWidth:Math.round(y*W)};b.push(Y),m=Y.id,N()}else if(F==="text"){let K=await je("Escriba el texto para la foto:","Texto corporativo");if(K){L();let Y=Math.round(38*W),re=Math.round(Math.max(200,K.length*24)*W),_e=Math.round(60*W),we={id:`text_${Date.now()}`,type:"text",text:K,x:B-re/2,y:G-_e/2,width:re,height:_e,rotation:0,color:p,fontSize:Y};b.push(we),m=we.id,N()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(O=>{O.addEventListener("click",()=>{let F=O.getAttribute("data-emoji")||"\u2B50";me.style.display="none",L();let W=Math.max(1,Math.max(A.width,A.height)/750),B=Math.round(100*W),G={id:`emoji_${Date.now()}`,type:"emoji",text:F,x:A.width/2-B/2,y:A.height/2-B/2,width:B,height:B,rotation:0,color:p,fontSize:Math.round(64*W)};b.push(G),m=G.id,N()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let O=await je("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";L();let F=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720)),W=Math.round(18*F);v.font=`bold ${W}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let B=v.measureText(O),G=Math.round(B.width+68*F),K=Math.round(48*F),Y={id:`loc_${Date.now()}`,type:"location",text:O,x:A.width/2-G/2,y:A.height/2-K/2,width:G,height:K,rotation:0,color:p==="#ffffff"?"#ef4444":p,fontSize:W,cardStyle:"white"};b.push(Y),m=Y.id,N()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let O=new Date,F=`${String(O.getHours()).padStart(2,"0")}:${String(O.getMinutes()).padStart(2,"0")}`;L();let W=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720)),B=Math.round(22*W);v.font=`bold ${B}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let G=v.measureText(F),K=Math.round(G.width+68*W),Y=Math.round(48*W),re={id:`clock_${Date.now()}`,type:"clock",text:F,x:A.width/2-K/2,y:A.height/2-Y/2,width:K,height:Y,rotation:0,color:p==="#ffffff"?"#38bdf8":p,fontSize:B,cardStyle:"dark"};b.push(re),m=re.id,N()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{l=(l+90)%360,R()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(g.length>0){let O=g.pop();b.length=0,b.push(...O.objects),w.length=0,w.push(...O.strokes),m=null,N()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Ze(),o&&o()});let Ve=()=>{m=null,N();let O=A.toDataURL("image/jpeg",.9),F=ke.value.trim(),W=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Ze(),n({dataUrl:O,filename:W,caption:F})};i.querySelector("#wa-btn-send")?.addEventListener("click",Ve),ke.addEventListener("keydown",O=>{O.key==="Enter"&&(O.preventDefault(),Ve())});function Ze(){A.removeEventListener("mousedown",fe),window.removeEventListener("mousemove",Oe),window.removeEventListener("mouseup",Xe),A.removeEventListener("touchstart",fe),window.removeEventListener("touchmove",Oe),window.removeEventListener("touchend",Xe),i.remove()}R(),window.addEventListener("resize",R,{once:!0}),ke.focus()}}function Ce(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var go=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Wn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${x("bot",20)}</span>
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:0.98rem;letter-spacing:-0.01em;line-height:1.25;">Bot de Mensajes &amp; Base de Conocimientos</div>
            <div id="bot-studio-subtitle" class="bot-studio-subtitle">Cargando configuraci\xF3n del tenant...</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;justify-content:flex-end;">
          <div id="bot-studio-badges" style="display:flex;gap:0.4rem;flex-wrap:wrap;"></div>
          <button type="button" id="btn-close-bot-studio" class="bot-studio-close-btn" aria-label="Cerrar">\u2715</button>
        </div>
      </div>

      <div class="bot-studio-tabs" role="tablist">
        <button type="button" class="bot-tab-btn" data-tab="config">Configuraci\xF3n y Horario</button>
        <button type="button" class="bot-tab-btn" data-tab="kb">Base de Conocimientos</button>
        <button type="button" class="bot-tab-btn" data-tab="ops">Tickets y Pagos</button>
        <button type="button" class="bot-tab-btn" data-tab="sim">Simulador</button>
        <button type="button" class="bot-tab-btn" data-tab="runs">Auditor\xEDa</button>
      </div>

      <div id="bot-studio-body" class="bot-studio-body">
        <p class="bot-studio-subtitle">Cargando...</p>
      </div>
    </div>
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",P=>{P.target===n&&o()});let i="config",a=null,s=!1,c=0,l=[],p=[],y="",f=null,b=()=>{n.querySelectorAll(".bot-tab-btn").forEach(P=>{P.classList.toggle("active",P.dataset.tab===i)})},w=async()=>{let P=await t("/api/bot/settings");a=P.settings,s=!!P.aiConfigured,c=Number(P.tokensUsedToday||0);let r=n.querySelector("#bot-studio-subtitle");r&&(r.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${c.toLocaleString()}`);let j=n.querySelector("#bot-studio-badges");j&&(j.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},g=async()=>{a||await w();let P=a,r=P.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},j=n.querySelector("#bot-studio-body");j.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${P.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${P.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${Ce(P.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(P.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(P.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(P.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(M=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${M}" ${(P.channels||[]).includes(M)?"checked":""} /> ${M.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Ce(P.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${go.map(M=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${M.id}" ${(r.days||[]).includes(M.id)?"checked":""} /> ${M.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${Ce(r.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${Ce(r.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${Ce(r.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Ce(P.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Ce((P.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,j.querySelector("#bot-config-form")?.addEventListener("submit",async M=>{M.preventDefault();let V=Array.from(j.querySelectorAll('input[name="bot-channels"]:checked')).map(pe=>pe.value),S=Array.from(j.querySelectorAll('input[name="bot-days"]:checked')).map(pe=>Number(pe.value)),D={enabled:j.querySelector("#bot-enabled").checked,aiEnabled:j.querySelector("#bot-ai-enabled").checked,botName:j.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(j.querySelector("#bot-pause-min").value||30),debounceMs:Number(j.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(j.querySelector("#bot-rate-limit").value||20),channels:V,personaPrompt:j.querySelector("#bot-persona").value,outOfHoursMessage:j.querySelector("#bot-ooh-msg").value,handoffKeywords:j.querySelector("#bot-handoff-kw").value.split(",").map(pe=>pe.trim()).filter(Boolean),businessHours:{days:S,start:j.querySelector("#bot-bh-start").value||"08:00",end:j.querySelector("#bot-bh-end").value||"20:00",timezone:j.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:r.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(D)})).settings;let ne=j.querySelector("#bot-config-msg");ne&&(ne.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},m=async()=>{l=(await t("/api/bot/kb/articles")).articles||[];let r=n.querySelector("#bot-studio-body");r.innerHTML=`
      <div style="display:grid;gap:1rem;">
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:0.5rem;flex:1;min-width:220px;">
            <input type="text" id="kb-search-input" placeholder="Probar b\xFAsqueda sem\xE1ntica / palabras clave..." style="flex:1;padding:0.45rem 0.65rem;" />
            <button type="button" id="btn-kb-search" class="bot-studio-btn-secondary">Probar</button>
          </div>
          <button type="button" id="btn-kb-reindex" class="bot-studio-btn-secondary">Reindexar</button>
        </div>
        <div id="kb-search-results" class="bot-studio-card" style="display:none;border-style:dashed;font-size:0.82rem;"></div>

        <form id="kb-new-form" class="bot-studio-card" style="display:grid;gap:0.65rem;">
          <div style="font-weight:700;font-size:0.88rem;">Nuevo Art\xEDculo</div>
          <div class="bot-studio-grid-2-1">
            <input type="text" id="kb-new-title" placeholder="T\xEDtulo (ej. Cobertura en San Juan)" required style="padding:0.45rem 0.65rem;" />
            <input type="text" id="kb-new-category" placeholder="Categor\xEDa (planes, pagos...)" value="general" style="padding:0.45rem 0.65rem;" />
          </div>
          <textarea id="kb-new-content" rows="2" placeholder="Contenido detallado que el bot usar\xE1 para responder..." required style="padding:0.45rem 0.65rem;"></textarea>
          <div style="display:flex;gap:0.65rem;align-items:center;flex-wrap:wrap;">
            <input type="text" id="kb-new-keywords" placeholder="Palabras clave separadas por coma" style="flex:1;min-width:180px;padding:0.45rem 0.65rem;" />
            <button type="submit" class="bot-studio-btn-primary">Agregar</button>
          </div>
        </form>

        <div style="display:grid;gap:0.6rem;">
          ${l.map(j=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Ce(j.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Ce(j.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${j.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Ce(j.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,r.querySelector("#kb-new-form")?.addEventListener("submit",async j=>{j.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:r.querySelector("#kb-new-title").value,category:r.querySelector("#kb-new-category").value,content:r.querySelector("#kb-new-content").value,keywords:r.querySelector("#kb-new-keywords").value})}),await m()}),r.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let j=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${j.articles} art\xEDculos, ${j.chunks} fragmentos.`)}),r.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let j=r.querySelector("#kb-search-input").value.trim();if(!j)return;let M=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:j})}),V=r.querySelector("#kb-search-results");V.style.display="block",V.innerHTML=(M.hits||[]).length?M.hits.map(S=>`<div style="margin-bottom:0.4rem;"><strong>${Ce(S.title)}</strong> (${S.score}): ${Ce(S.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),r.querySelectorAll(".btn-kb-del").forEach(j=>{j.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${j.dataset.id}`,{method:"DELETE"}),await m()})})},k=async()=>{let[P,r]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),j=P.claims||[],M=r.tickets||[],V=n.querySelector("#bot-studio-body");V.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${j.length})</h4>
          ${j.length===0?`<div class="bot-empty-state">${x("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${j.map(S=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${S.id} \xB7 ${Ce(S.customer_name)}</strong> (${Ce(String(S.method||"").toUpperCase())}) \u2014 <strong>${Number(S.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Ce(S.operation_code||"-")} \xB7 Estado: <strong>${Ce(S.status)}</strong></div>
                      </div>
                      ${S.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${S.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${S.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Ce(S.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${M.length})</h4>
          ${M.length===0?`<div class="bot-empty-state">${x("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${M.map(S=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${S.id} \xB7 ${Ce(S.subject)}</strong> (${Ce(S.customer_name)})
                        <div class="bot-studio-subtitle">${Ce(S.category)} \xB7 Estado: <strong>${Ce(S.status)}</strong></div>
                      </div>
                      ${S.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${S.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,V.querySelectorAll(".btn-claim-act").forEach(S=>{S.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${S.dataset.id}`,{method:"PUT",body:JSON.stringify({status:S.dataset.status})}),await k()})}),V.querySelectorAll(".btn-ticket-resolve").forEach(S=>{S.addEventListener("click",async()=>{await t(`/api/bot/tickets/${S.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await k()})})},I=()=>{let P=n.querySelector("#bot-studio-body");P.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${p.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':p.map(r=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${r.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Ce(r.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,P.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{p=[],y="",f=null,I()}),P.querySelector("#sim-form")?.addEventListener("submit",async r=>{r.preventDefault();let j=P.querySelector("#sim-input"),M=P.querySelector("#sim-phone").value.trim(),V=j.value.trim();if(!V)return;j.value="";let S=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:V,phone:M,customerId:f,pendingFlow:y,history:p})});p.push({senderType:"contact",body:V});let D=S.decision||{},U=D.handoff?`[Traspaso a humano: ${D.reason||""}]`:D.text||"(sin respuesta)";p.push({senderType:"bot",body:U}),y=S.nextPendingFlow||"",f=S.nextCustomerId??f,I();let ne=n.querySelector("#sim-trace");ne&&(ne.textContent=`Ruta: ${D.path} \xB7 Intenci\xF3n: ${D.intent} \xB7 Herramientas: ${(D.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${D.tokens||0} \xB7 Latencia: ${S.latencyMs}ms`)})},_=async()=>{let r=(await t("/api/bot/runs?limit=30")).runs||[],j=n.querySelector("#bot-studio-body");j.innerHTML=r.length?`<div style="display:grid;gap:0.5rem;">${r.map(M=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${M.conversation_id??"-"} \xB7 ${Ce(M.path)} (${Ce(M.intent)})</strong>
                <span class="bot-studio-subtitle">${M.tokens||0} tok \xB7 ${M.latency_ms||0}ms</span>
              </div>
              ${M.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Ce(M.reply_text.slice(0,180))}</div>`:""}
              ${M.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Ce(M.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${x("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},H=async P=>{i=P,b(),P==="config"?await g():P==="kb"?await m():P==="ops"?await k():P==="sim"?I():await _()};n.querySelectorAll(".bot-tab-btn").forEach(P=>{P.addEventListener("click",()=>{H(P.dataset.tab)})}),await w(),await H("config")}function Z(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function Ee(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function Vn(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(g,m)=>{let k=a.filter(_=>_.platform===g),I=[`<option value="">\u2014 Seleccionar cuenta ${g} \u2014</option>`,...k.map(_=>`<option value="${Z(_.id)}" ${_.id===m?"selected":""}>${Z(_.display_name||_.name||_.phone_number||_.username||_.id)} (${Z(_.status||"active")})</option>`)];return m&&!k.some(_=>_.id===m)&&I.push(`<option value="${Z(m)}" selected>${Z(m)}</option>`),I.join("")},c=t.octuvia_whatsapp_account_id||"",l=t.octuvia_facebook_account_id||"",p=t.octuvia_instagram_account_id||"",y=a.filter(g=>g.platform==="whatsapp"),f=a.find(g=>g.id===l),b=a.find(g=>g.id===p),w=y.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${y.map(g=>{let m=g.id===c,k=g.display_name||g.name||g.phone_number||g.id,I=g.phone_number&&g.phone_number!==k?g.phone_number:"",_=g.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${m?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${_?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Z(k)}</span>
                    ${m?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${Z(I||g.id)}${g.quality_rating?` \xB7 ${Z(g.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${Z(g.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${Z(g.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
                </div>
              </div>
            `}).join("")}
      </div>`:`<div style="padding:0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px dashed var(--widget-border);font-size:0.76rem;color:var(--text-muted);">
        Sin n\xFAmeros sincronizados a\xFAn. Conecta uno o varios n\xFAmeros WhatsApp y pulsa <strong>Sincronizar</strong>.
      </div>`;return`
    <!-- 1. CREDENCIALES PRINCIPALES Y WEBHOOK DE OCTUVIA -->
    <div class="crm-widget crm-widget-accent-top" id="octuvia-connections-card" style="border-top-color:#6D28D9;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1.1rem;">
        <div>
          <h3 style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;background:#6D28D9;color:#fff;font-weight:800;font-size:13px;">O</span>
            <span>Octuvia API Omnicanal \u2014 WhatsApp, Messenger e Instagram DM</span>
          </h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.2rem;">
            Unifica todos tus canales oficiales con <strong>api.octuvia.com/v1</strong>: mensajes, plantillas, botones interactivos, archivos, reacciones, lectura, escribiendo\u2026, comentarios, menciones, leads y conversiones.
          </p>
        </div>
        <div style="display:flex;align-items:center;gap:0.6rem;">
          <span class="micro-perm-pill ${o?"on":"off"}">
            <span class="status-dot"></span>
            <span>${o?"Octuvia Activo":"Inactivo"}</span>
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-open-octuvia-hub">
            <span>Abrir Hub Octuvia</span>
          </button>
        </div>
      </div>

      <div style="margin-bottom:0.95rem;padding:0.75rem 0.9rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.88rem;font-weight:600;cursor:pointer;margin:0;">
          <input type="checkbox" id="octuvia-enabled-toggle" switch ${o?"checked":""} ${n} />
          <span>Activar Octuvia como motor principal de mensajer\xEDa omnicanal</span>
        </label>
        <span style="font-size:0.76rem;color:var(--text-muted);">Cuentas sincronizadas: <strong>${a.length}</strong></span>
      </div>

      <div class="config-grid-3" style="gap:0.85rem;">
        <div class="form-group">
          <label class="form-label" for="octuvia-api-key">Secret API Key (Bearer octuvia_live_\u2026) *</label>
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${Z(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${Z(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${Z(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${Z(i)}</code>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-copy-webhook">Copiar URL</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-register-webhook" ${n}>Registrar Webhook Autom\xE1tico</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-test-webhook">Probar Webhook</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.55rem;margin-top:1rem;">
        <button type="button" class="btn btn-primary btn-sm" id="btn-octuvia-save" ${n}>Guardar Configuraci\xF3n Octuvia</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-test">Probar Conexi\xF3n</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-sync">Sincronizar Cuentas y Chats</button>
      </div>
      <div id="octuvia-status-feedback" style="margin-top:0.65rem;font-size:0.8rem;color:var(--text-muted);"></div>
    </div>

    <!-- 2. CANALES CONECTADOS V\xCDA OCTUVIA (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
    <div class="config-grid-3">
      <!-- WHATSAPP OCTUVIA (MULTI-N\xDAMERO) -->
      <div class="crm-widget" style="border-top:3px solid #10b981;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);color:#10b981;border:1px solid rgba(16,185,129,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-whatsapp-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">WhatsApp (Multi-l\xEDnea)</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${y.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${c||y.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${y.length>1?`${y.length} l\xEDneas`:c||y.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${w}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",c)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(c)}" ${n} />
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-onboarding">Modalidad para agregar nuevo n\xFAmero</label>
            <select id="octuvia-wa-onboarding" class="form-control" ${n}>
              <option value="cloud_api">Cloud API (Solo API)</option>
              <option value="business_app">Business App (Coexistencia con m\xF3vil)</option>
            </select>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="whatsapp" ${n}>
            + Agregar WhatsApp (Connect Link)
          </button>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-credentials" style="flex:1;" ${n}>Credenciales</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-profile" style="flex:1;" ${n}>Perfil WA</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-wa-reconnect" ${n}>Reconectar</button>
          </div>
        </div>
      </div>

      <!-- FACEBOOK MESSENGER OCTUVIA -->
      <div class="crm-widget" style="border-top:3px solid #2563eb;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(37,99,235,0.12);color:#2563eb;border:1px solid rgba(37,99,235,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-messenger-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Facebook Messenger</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${Z(f?.display_name||f?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${l?"on":"off"}">
              <span class="status-dot"></span>
              <span>${l?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${s("facebook",l)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(l)}" ${n} />
          </div>

          <p style="font-size:0.76rem;color:var(--text-muted);margin:0;">
            Soporta texto, archivos, respuestas r\xE1pidas, botones, carruseles, ventana <code>human_agent</code> (7 d\xEDas), comentarios y Lead Ads.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="facebook" ${n}>
            + Conectar Messenger (Connect Link)
          </button>
          <button type="button" class="btn btn-secondary btn-sm js-octuvia-sync-channel" data-channel="facebook">
            Sincronizar Chats de Messenger
          </button>
        </div>
      </div>

      <!-- INSTAGRAM DM OCTUVIA -->
      <div class="crm-widget" style="border-top:3px solid #ec4899;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:rgba(236,72,153,0.12);color:#ec4899;border:1px solid rgba(236,72,153,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
                <i class="ri-instagram-line"></i>
              </span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Instagram DM</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${Z(b?.username||b?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${p?"on":"off"}">
              <span class="status-dot"></span>
              <span>${p?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${s("instagram",p)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(p)}" ${n} />
          </div>

          <p style="font-size:0.76rem;color:var(--text-muted);margin:0;">
            Soporta DMs, archivos, respuestas r\xE1pidas, botones, carruseles, menciones en historias, comentarios y ventana <code>human_agent</code>.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="instagram" ${n}>
            + Conectar Instagram (Connect Link)
          </button>
          <button type="button" class="btn btn-secondary btn-sm js-octuvia-sync-channel" data-channel="instagram">
            Sincronizar Chats de Instagram
          </button>
        </div>
      </div>
    </div>

    <!-- ALMACENAMIENTO VPS, COMPRESI\xD3N Y LIMPIEZA AUTOM\xC1TICA -->
    <div class="crm-widget" id="vps-media-storage-card" style="margin-top:1.15rem;display:flex;flex-direction:column;gap:0.95rem;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span style="width:36px;height:36px;border-radius:10px;background:rgba(16,185,129,0.12);color:#10b981;border:1px solid rgba(16,185,129,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
            <i class="ri-hard-drive-2-line"></i>
          </span>
          <div>
            <h4 style="font-size:1rem;margin:0;">Almacenamiento VPS, Compresi\xF3n y Limpieza</h4>
            <span style="font-size:0.76rem;color:var(--text-muted);">
              Guarda im\xE1genes, videos, audios y documentos en tu VPS sin consumir la cuota de 1 GB / 5 GB de Octuvia.
            </span>
          </div>
        </div>
        <span id="vps-storage-summary-pill" class="micro-perm-pill on">
          <span class="status-dot"></span>
          <span>Calculando uso en VPS\u2026</span>
        </span>
      </div>

      <!-- Desglose en vivo por tipo -->
      <div id="vps-storage-breakdown" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0.55rem;">
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-image-line"></i> Im\xE1genes</div>
          <div id="vps-stat-image" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">\u2014</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-video-line"></i> Videos</div>
          <div id="vps-stat-video" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">\u2014</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-mic-line"></i> Audios</div>
          <div id="vps-stat-audio" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">\u2014</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-file-text-line"></i> Documentos</div>
          <div id="vps-stat-document" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">\u2014</div>
        </div>
        <div style="padding:0.6rem 0.75rem;border-radius:0.65rem;border:1px solid var(--widget-border);background:var(--surface-subtle, rgba(148,163,184,0.06));">
          <div style="font-size:0.72rem;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;"><i class="ri-sticker-line"></i> Stickers / Otros</div>
          <div id="vps-stat-other" style="font-size:0.92rem;font-weight:700;margin-top:0.15rem;">\u2014</div>
        </div>
      </div>

      <!-- Opciones de almacenamiento y compresi\xF3n -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
        <div style="display:flex;flex-direction:column;gap:0.55rem;padding:0.75rem;border-radius:0.7rem;border:1px solid var(--widget-border);">
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-media-enabled" checked ${n} />
            <span>Guardar archivos entrantes y salientes en mi VPS</span>
          </label>
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-media-compress" checked ${n} />
            <span>Comprimir im\xE1genes, videos y audios sin p\xE9rdida visible</span>
          </label>
          <div class="form-group" style="margin:0.25rem 0 0 0;">
            <label class="form-label" for="vps-media-public-url" style="font-size:0.75rem;">Dominio HTTPS p\xFAblico del VPS (para URLs firmadas a Octuvia)</label>
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${Z(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
          </div>
          <span style="font-size:0.72rem;color:var(--text-muted);">
            Con dominio HTTPS activo, Octuvia descarga el archivo desde tu VPS con enlace firmado temporal (15 min) sin usar <code>POST /media</code>. Los documentos (PDF/Office) se conservan \xEDntegros.
          </span>
        </div>

        <!-- Limpieza autom\xE1tica -->
        <div style="display:flex;flex-direction:column;gap:0.55rem;padding:0.75rem;border-radius:0.7rem;border:1px solid var(--widget-border);">
          <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
            <input type="checkbox" id="vps-auto-cleanup-enabled" ${n} />
            <span>Activar limpieza autom\xE1tica de archivos antiguos</span>
          </label>

          <div class="form-group" style="margin:0;">
            <label class="form-label" for="vps-auto-cleanup-days" style="font-size:0.75rem;">Eliminar autom\xE1ticamente archivos con m\xE1s de:</label>
            <select id="vps-auto-cleanup-days" class="form-control" ${n}>
              <option value="7">7 d\xEDas</option>
              <option value="15">15 d\xEDas</option>
              <option value="30" selected>30 d\xEDas</option>
              <option value="60">60 d\xEDas</option>
              <option value="90">90 d\xEDas</option>
              <option value="180">180 d\xEDas</option>
            </select>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.55rem;font-size:0.78rem;margin-top:0.15rem;">
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="image" checked ${n} /> Im\xE1genes
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="video" checked ${n} /> Videos
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="audio" checked ${n} /> Audios
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="document" checked ${n} /> Documentos
            </label>
            <label style="display:inline-flex;align-items:center;gap:0.3rem;cursor:pointer;">
              <input type="checkbox" class="js-vps-cleanup-type" value="sticker" checked ${n} /> Stickers
            </label>
          </div>

          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.25rem;">
            <button type="button" id="btn-vps-save-storage" class="btn btn-primary btn-sm" ${n}>
              <i class="ri-save-3-line"></i> Guardar Ajustes VPS
            </button>
          </div>
        </div>
      </div>

      <!-- Limpieza manual inmediata -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;padding-top:0.65rem;border-top:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
          <span style="font-size:0.82rem;font-weight:600;">Limpieza manual:</span>
          <select id="vps-manual-cleanup-days" class="form-control" style="width:auto;min-width:190px;padding:0.35rem 0.6rem;font-size:0.82rem;" ${n}>
            <option value="7">Mayores a 7 d\xEDas</option>
            <option value="15">Mayores a 15 d\xEDas</option>
            <option value="30" selected>Mayores a 30 d\xEDas</option>
            <option value="90">Mayores a 90 d\xEDas</option>
            <option value="0">Todos los archivos del VPS</option>
          </select>
          <button type="button" id="btn-vps-manual-cleanup" class="btn btn-secondary btn-sm" style="color:#ef4444;border-color:rgba(239,68,68,0.35);" ${n}>
            <i class="ri-delete-bin-6-line"></i> Eliminar archivos ahora
          </button>
        </div>
        <span id="vps-storage-feedback" style="font-size:0.78rem;color:var(--text-muted);"></span>
      </div>
    </div>

    <!-- SMARTOLT FTTH \u2014 INTEGRACI\xD3N DE RED Y DIAGN\xD3STICO EN VIVO -->
    <div class="crm-widget" id="smartolt-config-card" style="margin-top:1.15rem;display:flex;flex-direction:column;gap:0.9rem;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span style="width:36px;height:36px;border-radius:10px;background:rgba(59,130,246,0.12);color:#3b82f6;border:1px solid rgba(59,130,246,0.24);display:inline-flex;align-items:center;justify-content:center;font-size:19px;">
            <i class="ri-router-line"></i>
          </span>
          <div>
            <h4 style="font-size:1rem;margin:0;">SmartOLT FTTH \u2014 Diagn\xF3stico y Control ONU en Vivo</h4>
            <span style="font-size:0.76rem;color:var(--text-muted);">
              Consulta potencia \xF3ptica (dBm), estado Online/LOS/Power Fail, reinicia ONUs y suspende o reconecta directo desde cada chat.
            </span>
          </div>
        </div>
        <span id="smartolt-status-pill" class="micro-perm-pill off">
          <span class="status-dot"></span>
          <span>Sin configurar</span>
        </span>
      </div>

      <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-size:0.84rem;font-weight:600;">
        <input type="checkbox" id="smartolt-enabled-toggle" ${n} />
        <span>Activar integraci\xF3n SmartOLT en el Panel CRM y red FTTH</span>
      </label>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.75rem;">
        <div class="form-group" style="margin:0;">
          <label class="form-label" for="smartolt-subdomain">Subdominio SmartOLT *</label>
          <input type="text" id="smartolt-subdomain" class="form-control" placeholder="ej. corploa.smartolt.com" ${n} />
        </div>
        <div class="form-group" style="margin:0;">
          <label class="form-label" for="smartolt-api-key">API Key (X-Token) *</label>
          <input type="password" id="smartolt-api-key" class="form-control" placeholder="Token generado en SmartOLT \u2192 Settings \u2192 API" ${n} />
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
        <button type="button" id="btn-smartolt-save" class="btn btn-primary btn-sm" ${n}>
          <i class="ri-save-3-line"></i> Guardar SmartOLT
        </button>
        <button type="button" id="btn-smartolt-test" class="btn btn-secondary btn-sm" ${n}>
          <i class="ri-wifi-line"></i> Probar Conexi\xF3n y Listar OLTs
        </button>
        <span id="smartolt-feedback" style="font-size:0.78rem;color:var(--text-muted);"></span>
      </div>

      <div id="smartolt-olts-list" style="display:none;flex-wrap:wrap;gap:0.5rem;"></div>
    </div>
  `}function Gn(t){let e=document.getElementById("octuvia-status-feedback"),n=(g,m="info")=>{e&&(e.textContent=g,e.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(g,m)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let g=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(g),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${g}`,"info")}});let o=(g,m)=>{let k=document.getElementById(g),I=document.getElementById(m);k?.addEventListener("change",()=>{I&&k.value&&(I.value=k.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(g,m)=>document.getElementById(m)?.value?.trim()||document.getElementById(g)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let g={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await Ee("/api/octuvia/config",{method:"PUT",body:JSON.stringify(g)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(g){n(`Error guardando Octuvia: ${g.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let g=await Ee("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${g.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(g){n(`Error de conexi\xF3n: ${g.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let g=await Ee("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${g.accounts?.length||0} cuentas, ${g.syncedConversations||0} conversaciones, ${g.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(g){n(`Error al sincronizar: ${g.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let g=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let m=await Ee("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:g,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${m.id||"ok"}) en ${g}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(g){n(`Error registrando webhook: ${g.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let m=(await Ee("/api/octuvia/webhook-endpoints"))?.data||[],k=m.find(I=>String(I.url||"").includes(window.location.host))||m[0];if(!k?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await Ee(`/api/octuvia/webhook-endpoints/${encodeURIComponent(k.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${k.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(g){n(`Error probando webhook: ${g.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(g=>{g.addEventListener("click",async()=>{let m=g.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${m}...`);let k=m==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,I=await Ee("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:m,...k?{onboarding:k}:{}})});I?.url?(window.open(I.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${m} (${I.id||""}).`,"success")):n(`Connect link creado (${I.id||"ok"}).`,"success")}catch(k){n(`Error creando connect link: ${k.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(g=>{g.addEventListener("click",async()=>{let m=g.dataset.channel||"",k=m==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):m==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${m||"Octuvia"}...`);let I=await Ee("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...k?{accountId:k}:{}})});n(`Sincronizado (${m}): ${I.syncedConversations||0} conversaciones, ${I.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(I){n(`Error sincronizando ${m}: ${I.message}`,"error")}})});let a=async g=>{if(!g){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await Ee(`/api/octuvia/accounts/${encodeURIComponent(g)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(m){n(`Error al reconectar: ${m.message}`,"error")}},s=async g=>{if(!g){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let m=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),k=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),I=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(m||k)&&await Ee(`/api/octuvia/accounts/${encodeURIComponent(g)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...m?{about:m}:{},...k?{description:k}:{}})}),I&&await Ee(`/api/octuvia/accounts/${encodeURIComponent(g)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:I})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(_){n(`Error actualizando perfil WA: ${_.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let g=window.prompt("WhatsApp Business Account ID (waba_id):");if(!g)return;let m=window.prompt("Phone Number ID (phone_number_id):");if(!m)return;let k=window.prompt("System User Access Token (access_token):");if(!k)return;let I=window.prompt("Meta App Secret (app_secret):");if(!I)return;let _=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await Ee("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:g,phone_number_id:m,access_token:k,app_secret:I,name:_})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(H){n(`Error conectando credenciales: ${H.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(g=>{g.addEventListener("click",()=>{a(g.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(g=>{g.addEventListener("click",()=>{s(g.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Wt()});let c=document.getElementById("vps-storage-feedback"),l=(g,m="info")=>{c&&(c.textContent=g,c.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(g,m)},p=async()=>{if(document.getElementById("vps-media-storage-card"))try{let g=await Ee("/api/media/storage/stats"),m=g?.stats,k=g?.settings;if(m){let I=document.getElementById("vps-storage-summary-pill");I&&(I.innerHTML=`<span class="status-dot"></span><span>${m.totalFiles} archivos \xB7 ${m.totalMB} MB en VPS</span>`);let _=V=>V?`${V.count} (${V.mb} MB)`:"0 (0 MB)",H=document.getElementById("vps-stat-image"),P=document.getElementById("vps-stat-video"),r=document.getElementById("vps-stat-audio"),j=document.getElementById("vps-stat-document"),M=document.getElementById("vps-stat-other");if(H&&(H.textContent=_(m.byType?.image)),P&&(P.textContent=_(m.byType?.video)),r&&(r.textContent=_(m.byType?.audio)),j&&(j.textContent=_(m.byType?.document)),M){let V=m.byType?.sticker||{count:0,mb:0},S=m.byType?.other||{count:0,mb:0};M.textContent=`${V.count+S.count} (${Number((V.mb+S.mb).toFixed(2))} MB)`}}if(k){let I=document.getElementById("vps-media-enabled"),_=document.getElementById("vps-media-compress"),H=document.getElementById("vps-media-public-url"),P=document.getElementById("vps-auto-cleanup-enabled"),r=document.getElementById("vps-auto-cleanup-days");I&&(I.checked=k.vpsStorageEnabled!==!1),_&&(_.checked=k.compressEnabled!==!1),H&&(H.value=k.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),P&&(P.checked=!!k.autoCleanupEnabled),r&&k.autoCleanupDays&&(r.value=String(k.autoCleanupDays));let j=new Set(k.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(M=>{let V=M;V.checked=j.has(V.value)})}}catch{let g=document.getElementById("vps-storage-summary-pill");g&&(g.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};p(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{l("Guardando ajustes de almacenamiento VPS...");let g=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(k=>{let I=k;I.checked&&g.push(I.value)});let m={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:g};await Ee("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(m)}),l("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await p()}catch(g){l(`Error guardando ajustes VPS: ${g.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let g=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),m=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(I=>{let _=I;_.checked&&m.push(_.value)}),m.length===0){l("Selecciona al menos un tipo de archivo para limpiar.","error");return}let k=g===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${g} d\xEDas`;if(window.confirm(`\xBFEliminar ${k} (${m.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{l("Eliminando archivos antiguos del VPS...");let I=await Ee("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:g,types:m})});l(`Limpieza completada: ${I.deletedFiles||0} archivo(s) eliminado(s), ${I.freedMB||0} MB liberados.`,"success"),await p()}catch(I){l(`Error en limpieza manual: ${I.message}`,"error")}});let y=document.getElementById("smartolt-feedback"),f=(g,m="info")=>{y&&(y.textContent=g,y.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(g,m)},b=g=>{let m=document.getElementById("smartolt-olts-list");if(m){if(!Array.isArray(g)||g.length===0){m.style.display="none";return}m.style.display="flex",m.innerHTML=g.map(k=>`
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid var(--widget-border);background:var(--surface-subtle,rgba(148,163,184,0.08));font-size:0.76rem;font-weight:600;">
          <span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>
          <span>${Z(k.name)}</span>
          ${k.ip?`<span style="font-weight:400;color:var(--text-muted);">${Z(k.ip)}</span>`:""}
          ${k.env_temp?`<span style="color:#f59e0b;">${Z(k.env_temp)}</span>`:""}
        </span>
      `).join("")}},w=async()=>{if(document.getElementById("smartolt-config-card"))try{let m=(await Ee("/api/smartolt/config"))?.config;if(!m)return;let k=document.getElementById("smartolt-enabled-toggle"),I=document.getElementById("smartolt-subdomain"),_=document.getElementById("smartolt-api-key"),H=document.getElementById("smartolt-status-pill");if(k&&(k.checked=!!m.enabled),I&&(I.value=m.subdomain||""),_&&m.apiKeyMasked&&(_.placeholder=m.apiKeyMasked),H){let P=!!(m.enabled&&m.subdomain&&m.hasApiKey);H.className=`micro-perm-pill ${P?"on":"off"}`,H.innerHTML=`<span class="status-dot"></span><span>${P?"SmartOLT Activo":"Sin configurar"}</span>`}m.enabled&&m.subdomain&&m.hasApiKey&&Ee("/api/smartolt/olts").then(P=>b(P?.olts||[])).catch(()=>{})}catch{}};w(),document.getElementById("btn-smartolt-save")?.addEventListener("click",async()=>{try{f("Guardando configuraci\xF3n de SmartOLT...");let g={enabled:document.getElementById("smartolt-enabled-toggle")?.checked,subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""};await Ee("/api/smartolt/config",{method:"PUT",body:JSON.stringify(g)}),f("Configuraci\xF3n de SmartOLT guardada correctamente.","success"),await w()}catch(g){f(`Error guardando SmartOLT: ${g.message}`,"error")}}),document.getElementById("btn-smartolt-test")?.addEventListener("click",async()=>{try{f("Probando conexi\xF3n con SmartOLT API...");let g=await Ee("/api/smartolt/test",{method:"POST",body:JSON.stringify({subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""})});b(g?.olts||[]),f(`Conexi\xF3n exitosa: ${g.count||0} OLT(s) detectada(s) en SmartOLT.`,"success")}catch(g){f(`Error de conexi\xF3n SmartOLT: ${g.message}`,"error")}})}function Ft(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.className="apple-modal-overlay",o.innerHTML=`
    <div class="apple-modal-card" role="dialog" aria-modal="true" aria-label="Mensaje Avanzado">
      <div class="apple-modal-header">
        <div class="apple-modal-head-left">
          <span class="apple-modal-ico"><i class="ri-sparkling-2-line"></i></span>
          <div>
            <h3 class="apple-modal-title">Mensaje Avanzado</h3>
            <p class="apple-modal-sub">${Z(t.contact_name)} \xB7 ${Z(t.contact_handle)} \xB7 <strong>${Z(t.channel.toUpperCase())}</strong></p>
          </div>
        </div>
        <button type="button" id="oct-rich-close" class="apple-modal-close" aria-label="Cerrar">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="apple-segmented-rail" role="tablist">
        <button type="button" class="apple-seg-btn is-active js-oct-rich-tab" data-tab="interactive" data-rich-tab="interactive">
          <i class="ri-cursor-line"></i><span>Botones</span>
        </button>
        ${n?'<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="template" data-rich-tab="template"><i class="ri-file-list-3-line"></i><span>Plantilla</span></button>':""}
        ${n?'<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="location" data-rich-tab="location"><i class="ri-map-pin-2-line"></i><span>Ubicaci\xF3n</span></button>':""}
        ${n?'<button type="button" class="apple-seg-btn js-oct-rich-tab" data-tab="contacts" data-rich-tab="contacts"><i class="ri-contacts-book-2-line"></i><span>Contacto</span></button>':""}
      </div>

      <div class="apple-modal-body">
        <!-- TAB INTERACTIVO -->
        <div id="oct-rich-pane-interactive" class="apple-form-stack">
          <div class="apple-field">
            <label class="apple-label" for="oct-int-type">Tipo de interactivo</label>
            <select id="oct-int-type" class="apple-input">
              ${n?`<option value="buttons">Botones de respuesta r\xE1pida (1\u20133 botones)</option>
                     <option value="cta_url">Bot\xF3n con enlace (CTA URL)</option>
                     <option value="list">Men\xFA de lista desplegable</option>`:`<option value="quick_replies">Respuestas r\xE1pidas (Quick Replies)</option>
                     <option value="button_template">Plantilla con botones (Postback / URL)</option>
                     <option value="generic_template">Carrusel de tarjetas (Generic Template)</option>`}
            </select>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-int-body">Texto del mensaje</label>
            <textarea id="oct-int-body" class="apple-input apple-textarea" rows="3" placeholder="Ej. \xBFC\xF3mo podemos ayudarte hoy?"></textarea>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-int-items">Opciones / Botones <span class="apple-label-hint">(una por l\xEDnea: T\xEDtulo|ID_o_URL)</span></label>
            <textarea id="oct-int-items" class="apple-input apple-textarea" rows="4" placeholder="Soporte t\xE9cnico|SOPORTE&#10;Pagar recibo|PAGAR&#10;Hablar con asesor|ASESOR"></textarea>
          </div>
        </div>

        <!-- TAB PLANTILLA WA -->
        <div id="oct-rich-pane-template" class="apple-form-stack" style="display:none;">
          <div class="apple-field">
            <label class="apple-label" for="oct-tpl-select">Plantilla aprobada</label>
            <div style="display:flex;gap:8px;">
              <select id="oct-tpl-select" class="apple-input" style="flex:1;"><option value="">Cargando plantillas...</option></select>
              <button type="button" id="oct-tpl-reload" class="apple-btn-ghost" title="Recargar plantillas" style="padding:0 12px;"><i class="ri-refresh-line"></i></button>
            </div>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-tpl-name">Nombre manual (opcional)</label>
              <input type="text" id="oct-tpl-name" class="apple-input" placeholder="ej. recordatorio_pago" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-tpl-lang">Idioma</label>
              <input type="text" id="oct-tpl-lang" class="apple-input" value="es" />
            </div>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-tpl-params">Par\xE1metros del cuerpo <span class="apple-label-hint">({{1}}, {{2}}\u2026 uno por l\xEDnea)</span></label>
            <textarea id="oct-tpl-params" class="apple-input apple-textarea" rows="3" placeholder="Juan P\xE9rez&#10;S/ 89.90"></textarea>
          </div>
        </div>

        <!-- TAB UBICACI\xD3N -->
        <div id="oct-rich-pane-location" class="apple-form-stack" style="display:none;">
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" id="btn-oct-loc-gps" class="apple-btn-ghost" style="font-size:0.76rem;padding:6px 11px;">
              <i class="ri-crosshair-2-line"></i> Usar mi ubicaci\xF3n GPS
            </button>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-loc-lat">Latitud</label>
              <input type="number" step="any" id="oct-loc-lat" class="apple-input" placeholder="-12.046374" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-loc-lng">Longitud</label>
              <input type="number" step="any" id="oct-loc-lng" class="apple-input" placeholder="-77.042793" />
            </div>
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-loc-name">Nombre del lugar</label>
            <input type="text" id="oct-loc-name" class="apple-input" placeholder="Oficina Principal" />
          </div>
          <div class="apple-field">
            <label class="apple-label" for="oct-loc-addr">Direcci\xF3n</label>
            <input type="text" id="oct-loc-addr" class="apple-input" placeholder="Av. Principal 123, Lima" />
          </div>
        </div>

        <!-- TAB CONTACTO -->
        <div id="oct-rich-pane-contacts" class="apple-form-stack" style="display:none;">
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-name">Nombre completo</label>
              <input type="text" id="oct-ctc-name" class="apple-input" placeholder="Soporte TurboNetwork" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-phone">Tel\xE9fono (E.164)</label>
              <input type="tel" id="oct-ctc-phone" class="apple-input" placeholder="+51987654321" />
            </div>
          </div>
          <div class="apple-grid-2">
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-email">Correo (opcional)</label>
              <input type="email" id="oct-ctc-email" class="apple-input" placeholder="soporte@empresa.com" />
            </div>
            <div class="apple-field">
              <label class="apple-label" for="oct-ctc-org">Empresa (opcional)</label>
              <input type="text" id="oct-ctc-org" class="apple-input" placeholder="TurboNetwork" />
            </div>
          </div>
        </div>

        <div id="oct-rich-error" class="apple-modal-error"></div>
      </div>

      <div class="apple-modal-footer">
        <button type="button" id="oct-rich-cancel" class="apple-btn-ghost">Cancelar</button>
        <button type="button" id="oct-rich-send" class="apple-btn-primary">
          <i class="ri-send-plane-2-line"></i><span>Enviar Mensaje</span>
        </button>
      </div>
    </div>
  `,document.body.appendChild(o),o.querySelector("#btn-oct-loc-gps")?.addEventListener("click",()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(c=>{let l=o.querySelector("#oct-loc-lat"),p=o.querySelector("#oct-loc-lng");l&&(l.value=c.coords.latitude.toFixed(6)),p&&(p.value=c.coords.longitude.toFixed(6))})});let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",c=>{c.target===o&&a()});let s=async()=>{let c=o.querySelector("#oct-tpl-select");if(c)try{let l=await Ee("/api/octuvia/config"),p=t.octuvia_account_id||l?.config?.whatsappAccountId||"";if(!p){c.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let f=(await Ee(`/api/octuvia/accounts/${encodeURIComponent(p)}/templates`))?.data||[];if(!f.length){c.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}c.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+f.map(b=>`<option value="${Z(b.id)}" data-name="${Z(b.name)}" data-lang="${Z(b.language)}">${Z(b.name)} (${Z(b.language)} \xB7 ${Z(b.status||"")})</option>`).join("")}catch{c.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(c=>{c.addEventListener("click",()=>{i=c.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(l=>{l.classList.toggle("is-active",l===c)}),["interactive","template","location","contacts"].forEach(l=>{let p=o.querySelector(`#oct-rich-pane-${l}`);p&&(p.style.display=l===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let c=o.querySelector("#oct-rich-error");c.textContent="";try{let l={};if(i==="interactive"){let p=o.querySelector("#oct-int-type").value,y=o.querySelector("#oct-int-body").value.trim(),b=o.querySelector("#oct-int-items").value.split(`
`).map(w=>w.trim()).filter(Boolean).map((w,g)=>{let[m,k]=w.split("|").map(I=>I.trim());return{title:m||`Opci\xF3n ${g+1}`,val:k||`OPT_${g+1}`}});if(l.message_type="interactive",l.body=y,p==="quick_replies")l.interactive={type:"quick_replies",body:y||"Elige una opci\xF3n:",quick_replies:b.map(w=>({title:w.title.slice(0,20),payload:w.val}))};else if(p==="button_template")l.interactive={type:"button_template",body:y||"Elige una opci\xF3n:",buttons:b.slice(0,3).map(w=>/^https?:\/\//i.test(w.val)?{type:"web_url",title:w.title.slice(0,20),url:w.val}:{type:"postback",title:w.title.slice(0,20),payload:w.val})};else if(p==="generic_template")l.interactive={type:"generic_template",cards:b.slice(0,10).map(w=>({title:w.title,subtitle:y||void 0,buttons:[/^https?:\/\//i.test(w.val)?{type:"web_url",title:"Abrir",url:w.val}:{type:"postback",title:"Seleccionar",payload:w.val}]}))};else if(p==="cta_url"){let w=b[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};l.interactive={type:"cta_url",body:y||"Visita el enlace:",display_text:w.title,url:w.val}}else p==="list"?l.interactive={type:"list",body:y||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:b.slice(0,10).map(w=>({id:w.val,title:w.title.slice(0,24)}))}]}:l.interactive={type:"buttons",body:y||"Elige una opci\xF3n:",buttons:b.slice(0,3).map(w=>({id:w.val,title:w.title.slice(0,20)}))}}else if(i==="template"){let p=o.querySelector("#oct-tpl-select").value,y=o.querySelector("#oct-tpl-name").value.trim(),f=o.querySelector("#oct-tpl-lang").value.trim()||"es",b=o.querySelector("#oct-tpl-params").value.split(`
`).map(w=>w.trim()).filter(Boolean);if(!p&&!y){c.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}l.message_type="template",l.template=p?{id:p,body_parameters:b}:{name:y,language:f,body_parameters:b}}else if(i==="location"){let p=Number(o.querySelector("#oct-loc-lat").value),y=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(p)||!Number.isFinite(y)){c.textContent="Ingresa latitud y longitud v\xE1lidas.";return}l.message_type="location",l.location={latitude:p,longitude:y,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let p=o.querySelector("#oct-ctc-name").value.trim(),y=o.querySelector("#oct-ctc-phone").value.trim();if(!p||!y){c.textContent="Nombre y tel\xE9fono son obligatorios.";return}let f=o.querySelector("#oct-ctc-email").value.trim(),b=o.querySelector("#oct-ctc-org").value.trim();l.message_type="contacts",l.contacts=[{name:{formatted_name:p,first_name:p.split(" ")[0]},phones:[{phone:y,type:"WORK"}],...f?{emails:[{email:f,type:"WORK"}]}:{},...b?{org:{company:b}}:{}}]}await Ee(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(l)}),a(),await e()}catch(l){c.textContent=l.message||"Error al enviar mensaje"}})}function Wt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:920px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.35);">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:1rem 1.25rem;border-bottom:1px solid var(--widget-border,#e2e8f0);">
        <div>
          <h3 style="margin:0;font-size:1.1rem;">Hub Omnicanal Octuvia</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Comentarios FB/IG \xB7 Menciones \xB7 Leads \xB7 Conversiones CAPI \xB7 Webhooks y Diagn\xF3stico</p>
        </div>
        <button type="button" id="oct-hub-close" class="btn btn-secondary btn-sm">\u2715</button>
      </div>
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;padding:0.75rem 1.25rem;border-bottom:1px solid var(--widget-border,#e2e8f0);background:var(--surface-subtle);">
        <button type="button" class="btn btn-primary btn-sm js-oct-hub-tab" data-tab="comments">Comentarios</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="mentions">Menciones</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="leads">Leads</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="conversions">Conversiones</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="events">Webhooks & Eventos</button>
        <button type="button" class="btn btn-secondary btn-sm js-oct-hub-tab" data-tab="diagnostics">Diagn\xF3stico</button>
      </div>
      <div id="oct-hub-content" style="padding:1.25rem;overflow:auto;flex:1;font-size:0.84rem;">
        Cargando...
      </div>
    </div>
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async o=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(o==="comments"){let a=(await Ee("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${Z(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${Z(s.platform||"")} \xB7 ${Z(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${Z(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Z(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Z(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Z(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Z(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${Z(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,l=s.dataset.act;try{if(l==="reply"||l==="private"){let p=window.prompt(l==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!p)return;await Ee(`/api/octuvia/comments/${encodeURIComponent(c)}/${l==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:p})})}else l==="delete"?await Ee(`/api/octuvia/comments/${encodeURIComponent(c)}`,{method:"DELETE"}):await Ee(`/api/octuvia/comments/${encodeURIComponent(c)}/${l}`,{method:"POST"});n("comments")}catch(p){window.alert(p.message)}})})}else if(o==="mentions"){let a=(await Ee("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Z(s.author?.username||s.author?.name||s.id)}</strong> (${Z(s.platform||"")})
                  <p style="margin:0.35rem 0;">${Z(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${Z(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,l=window.prompt("Respuesta a la menci\xF3n:");l&&await Ee(`/api/octuvia/mentions/${encodeURIComponent(c)}/replies`,{method:"POST",body:JSON.stringify({text:l})}).catch(p=>window.alert(p.message))})})}else if(o==="leads"){let a=(await Ee("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${Z(s.id)}</strong> \xB7 Form: ${Z(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${Z(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await Ee("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Z(s.event_name||s.id)}</strong> \u2014 Estado: ${Z(s.status||"")} \xB7 Valor: ${Z(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await Ee("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${Z(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${Z(s.platform||"")} \xB7 ${Z(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await Ee("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${Z(s.method||"")} ${Z(s.path||"")}</strong> \xB7 HTTP ${Z(s.status_code||s.status||"")} \xB7 <code>${Z(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${Z(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function Jn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Kn(t,e=.992){return t/1e3*e/(1-e)}function Qn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Xn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function Yn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,c=0,l=!1,p=!1,y=(b=!0)=>{e.style.transition=b?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",b=>{if(window.innerWidth>960||b.touches.length!==1)return;let w=b.touches[0];w.clientX>34||(n=!0,l=!1,p=!1,o=w.clientX,i=w.clientY,a=o,s=performance.now(),c=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",b=>{if(!n||b.touches.length!==1)return;let w=b.touches[0],g=w.clientX-o,m=w.clientY-i;if(!l){if(Math.abs(m)>Math.abs(g)&&Math.abs(m)>10){n=!1,y(!1);return}if(g>10&&Math.abs(g)>Math.abs(m)*1.2)l=!0,e.classList.add("is-edge-dragging");else return}let k=performance.now(),I=Math.max(1,k-s);c=(w.clientX-a)/I*1e3,a=w.clientX,s=k;let _=Math.max(0,g),H=Math.max(280,e.clientWidth||window.innerWidth),P=_>H*.85?H*.85+Jn(_-H*.85,H):_;!p&&P>H*.28&&(p=!0,Qn()),e.style.transform=`translate3d(${P}px, 0, 0)`},{passive:!0});let f=()=>{if(!n)return;if(n=!1,!l){y(!1);return}let b=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+Kn(c,.99)>b*.34||c>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${b}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{y(!1),t()},210)):y(!0)};e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,y(!0)},{passive:!0})}function Zn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",l=>{if(l.touches.length!==1)return;let p=e.getBoundingClientRect(),y=l.touches[0];y.clientY-p.top>72||(n=!0,o=y.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",l=>{if(!n||l.touches.length!==1)return;let p=l.touches[0],y=p.clientY-o,f=performance.now(),b=Math.max(1,f-a);s=(p.clientY-i)/b*1e3,i=p.clientY,a=f;let w=Math.max(240,e.clientHeight||400),g=y<0?Jn(y,w,.25):y;e.style.transform=`translate3d(0, ${g}px, 0)`},{passive:!0});let c=()=>{if(!n)return;n=!1,i-o+Kn(s,.99)>110||s>540?(Qn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",c,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function dn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function ea(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ta(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Vt(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function un(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var yo=1,bo=1,gt="emoji",St="keyvalue",yn="favorites",fo="tokens",ia="tokens",ho="unicode",sa="count",vo="group",wo="order",ra="group-order",pn="eTag",Kt="url",na="skinTone",$t="readonly",bn="readwrite",ca="skinUnicodes",xo="skinUnicodes",Eo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",ko="en";function To(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function aa(t){return To(t,e=>e.unicode)}function So(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[c,l]]of Object.entries(i))a.createIndex(s,c,{multiEntry:l});return a}e(St),e(gt,ho,{[ia]:[fo,!0],[ra]:[[vo,wo]],[ca]:[xo,!0]}),e(yn,void 0,{[sa]:[""]})}var mn={},Jt={},Qt={};function la(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function $o(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,yo);mn[t]=i,i.onupgradeneeded=a=>{a.oldVersion<bo&&So(i.result)},la(n,o,i)});return e.onclose=()=>fn(t),e}function Lo(t){return Jt[t]||(Jt[t]=$o(t)),Jt[t]}function at(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),c=typeof e=="string"?s.objectStore(e):e.map(p=>s.objectStore(p)),l;o(c,s,p=>{l=p}),s.oncomplete=()=>i(l),s.onerror=()=>a(s.error)})}function fn(t){let e=mn[t],n=e&&e.result;if(n){n.close();let o=Qt[t];if(o)for(let i of o)i()}delete mn[t],delete Jt[t],delete Qt[t]}function Mo(t){return new Promise((e,n)=>{fn(t);let o=indexedDB.deleteDatabase(t);la(e,n,o)})}function Co(t,e){let n=Qt[t];n||(n=Qt[t]=[]),n.push(e)}var jo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function Tt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||jo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Io=2;function da(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Io)}function _o(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:c,tags:l,emoji:p,version:y})=>{let f=[...new Set(da([...(s||[]).map(Tt).flat(),...(l||[]).map(Tt).flat(),...Tt(n),o]))].sort(),b={annotation:n,group:i,order:a,tags:l,tokens:f,unicode:p,version:y};if(o&&(b.emoticon=o),s&&(b.shortcodes=s),c){b.skinTones=[],b.skinUnicodes=[],b.skinVersions=[];for(let{tone:w,emoji:g,version:m}of c)b.skinTones.push(w),b.skinUnicodes.push(g),b.skinVersions.push(m)}return b})}function ua(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function mt(t,e,n){ua(t,"get",e,n)}function pa(t,e,n){ua(t,"getAll",e,n)}function hn(t){t.commit&&t.commit()}function Ao(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function ma(t,e){let n=Ao(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function Bo(t){return!await vn(t,St,Kt)}async function Ho(t,e,n){let[o,i]=await Promise.all([pn,Kt].map(a=>vn(t,St,a)));return o===n&&i===e}async function qo(t,e){return at(t,gt,$t,(o,i,a)=>{let s,c=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=l=>{let p=l.target.result;for(let y of p)if(s=y.unicode,e(y))return a(y);if(p.length<50)return a();c()}};c()})}async function ga(t,e,n,o){{let i=_o(e);await at(t,[gt,St],bn,([a,s],c)=>{let l,p,y=0;function f(){++y===2&&b()}function b(){if(!(l===o&&p===n)){a.clear();for(let w of i)a.put(w);s.put(o,pn),s.put(n,Kt),hn(c)}}mt(s,pn,w=>{l=w,f()}),mt(s,Kt,w=>{p=w,f()})})}}async function Po(t,e){return at(t,gt,$t,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);pa(n.index(ra),a,i)})}async function ya(t,e){let n=da(Tt(e));return n.length?at(t,gt,$t,(o,i,a)=>{let s=[],c=()=>{s.length===n.length&&l()},l=()=>{let p=ma(s,y=>y.unicode);a(p.sort((y,f)=>y.order<f.order?-1:1))};for(let p=0;p<n.length;p++){let y=n[p],f=p===n.length-1?IDBKeyRange.bound(y,y+"\uFFFF",!1,!0):IDBKeyRange.only(y);pa(o.index(ia),f,b=>{s.push(b),c()})}}):[]}async function Oo(t,e){let n=await ya(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await qo(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function Ro(t,e){return at(t,gt,$t,(n,o,i)=>mt(n,e,a=>{if(a)return i(a);mt(n.index(ca),e,s=>i(s||null))}))}function vn(t,e,n){return at(t,e,$t,(o,i,a)=>mt(o,n,a))}function No(t,e,n,o){return at(t,e,bn,(i,a)=>{i.put(o,n),hn(a)})}function zo(t,e){return at(t,yn,bn,(n,o)=>mt(n,e,i=>{n.put((i||0)+1,e),hn(o)}))}function Do(t,e,n){return n===0?[]:at(t,[yn,gt],$t,([o,i],a,s)=>{let c=[];o.index(sa).openCursor(void 0,"prev").onsuccess=l=>{let p=l.target.result;if(!p)return s(c);function y(w){if(c.push(w),c.length===n)return s(c);p.continue()}let f=p.primaryKey,b=e.byName(f);if(b)return y(b);mt(i,f,w=>{if(w)return y(w);p.continue()})}})}var Gt="";function Uo(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let c=n;for(let p=0;p<s.length;p++){let y=s.charAt(p),f=c.get(y);f||(f=new Map,c.set(y,f)),c=f}let l=c.get(Gt);l||(l=[],c.set(Gt,l)),l.push(i)}}return(i,a)=>{let s=n;for(let p=0;p<i.length;p++){let y=i.charAt(p),f=s.get(y);if(f)s=f;else return[]}if(a)return s.get(Gt)||[];let c=[],l=[s];for(;l.length;){let y=[...l.shift().entries()].sort((f,b)=>f[0]<b[0]?-1:1);for(let[f,b]of y)f===Gt?c.push(...b):l.push(b)}return c}}var Fo=["name","url"];function Wo(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||Fo.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function oa(t){Wo(t);let e=(b,w)=>b.name.toLowerCase()<w.name.toLowerCase()?-1:1,n=t.sort(e),i=Uo(t,b=>{let w=new Set;if(b.shortcodes)for(let g of b.shortcodes)for(let m of Tt(g))w.add(m);return w}),a=b=>i(b,!0),s=b=>i(b,!1),c=b=>{let w=Tt(b),g=w.map((m,k)=>(k<w.length-1?a:s)(m));return ma(g,m=>m.name).sort(e)},l=new Map,p=new Map;for(let b of t){p.set(b.name.toLowerCase(),b);for(let w of b.shortcodes||[])l.set(w.toLowerCase(),b)}return{all:n,search:c,byShortcode:b=>l.get(b.toLowerCase()),byName:b=>p.get(b.toLowerCase())}}var Vo=typeof wrappedJSObject<"u";function _t(t){if(!t)return t;if(Vo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function ba(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Go=["annotation","emoji","group","order","version"];function Jo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Go.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function fa(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function Ko(t){let e=await fetch(t,{method:"HEAD"});fa(e,t);let n=e.headers.get("etag");return ba(n),n}async function gn(t){let e=await fetch(t);fa(e,t);let n=e.headers.get("etag");ba(n);let o=await e.json();return Jo(o),[n,o]}function Qo(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function Xo(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function ha(t){let e=JSON.stringify(t),n=Xo(e),o=await crypto.subtle.digest("SHA-1",n),i=Qo(o);return btoa(i)}async function Yo(t,e){let n,o=await Ko(e);if(!o){let i=await gn(e);o=i[0],n=i[1],o||(o=await ha(n))}await Ho(t,e,o)||(n||(n=(await gn(e))[1]),await ga(t,n,e,o))}async function Zo(t,e){let[n,o]=await gn(e);n||(n=await ha(o)),await ga(t,o,e,n)}async function ei(t,e){try{await Yo(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var At=class{constructor({dataSource:e=Eo,locale:n=ko,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=oa(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await Lo(this._dbName);Co(this._dbName,this._clear);let n=this.dataSource;await Bo(e)?await Zo(e,n):this._lazyUpdate=ei(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return un(e),await this.ready(),aa(await Po(this._db,e)).map(_t)}async getEmojiBySearchQuery(e){Vt(e),await this.ready();let n=this._custom.search(e),o=aa(await ya(this._db,e)).map(_t);return[...n,...o]}async getEmojiByShortcode(e){Vt(e),await this.ready();let n=this._custom.byShortcode(e);return n||_t(await Oo(this._db,e))}async getEmojiByUnicodeOrName(e){Vt(e),await this.ready();let n=this._custom.byName(e);return n||_t(await Ro(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await vn(this._db,St,na)||0}async setPreferredSkinTone(e){return un(e),await this.ready(),No(this._db,St,na,e)}async incrementFavoriteEmojiCount(e){return Vt(e),await this.ready(),zo(this._db,e)}async getTopFavoriteEmoji(e){return un(e),await this.ready(),(await Do(this._db,this._custom,e)).map(_t)}set customEmoji(e){this._custom=oa(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await fn(this._dbName)}async delete(){await this._shutdown(),await Mo(this._dbName)}};var Ln=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),wn=Ln.slice(1),ti=2,va=6,Ma=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function wa(t){return t.unicode.includes("\u200D")}var ni={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},ai=1e3,oi="\u{1F590}\uFE0F",ii=8,si=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Ca='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',ri=(t,e)=>t<e?-1:t>e?1:0,xa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Ca}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},ci=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function li(t){let e=xa(t,"#000"),n=xa(t,"#fff");return e&&n&&ci(e,n)}function di(){let t=Object.entries(ni);try{for(let[e,n]of t)if(li(e))return n}catch{}return t[0][1]}var xn,En=()=>(xn||(xn=new Promise(t=>Ma(()=>t(di())))),xn),Mn=new Map,ui="\uFE0F",pi="\uD83C",mi="\u200D",gi=127995,yi=57339;function bi(t,e){if(e===0)return t;let n=t.indexOf(mi);return n!==-1?t.substring(0,n)+String.fromCodePoint(gi+e-1)+t.substring(n):(t.endsWith(ui)&&(t=t.substring(0,t.length-1)),t+pi+String.fromCodePoint(yi+e-1))}function nt(t){t.preventDefault(),t.stopPropagation()}function kn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function ja(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function fi(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:c,category:l,annotation:p})=>({unicode:o,name:c,shortcodes:a,url:s,category:l,annotation:p,id:o||c,skins:i&&n(i)}))}var Yt=requestAnimationFrame,hi=typeof ResizeObserver=="function";function vi(t,e,n){let o;hi?(o=new ResizeObserver(n),o.observe(t)):Yt(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function Ea(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var wi="\u{1F600}",Tn,yt;function ka(t,e,n){let o=Ea(e);if(!o){if(!yt){yt=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])yt.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(yt),yt.firstChild.nodeValue=t,Ea(yt)}finally{yt.remove()}}return o}function xi(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof Tn>"u"&&(Tn=ka(wi,e,e));let c=ka(i.unicode,a,e)/1.8<Tn;Mn.set(i.unicode,c),c||(o=!1)}return o}function Ei(t){return ja(t,e=>e)}function ki(t){t&&(t.scrollTop=0)}function Bt(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function Ta(t){return""+t}function Ti(t){let e=document.createElement("template");return e.innerHTML=t,e}var Si=new WeakMap,$i=new WeakMap,Li=Symbol("un-keyed"),Mi="replaceChildren"in Element.prototype;function Ci(t,e){Mi?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function ji(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function Ii(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=ji(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&Ci(o,t)}function _i(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:c,attributeValuePost:l}}=n,p=t[a];if(i!==p)if(n.currentExpression=p,s)if(p===null)o.removeAttribute(s);else{let y=c+Ta(p)+l;o.setAttribute(s,y)}else{let y;Array.isArray(p)?Ii(p,n):p instanceof Element?(y=p,o.replaceWith(y)):o.nodeValue=Ta(p),y&&(n.targetNode=y)}}}function Ai(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],c=0;for(let p=0,y=t.length;p<y;p++){let f=t[p];if(e+=f.slice(c),p===y-1)break;for(let _=0;_<f.length;_++)switch(f.charAt(_)){case"<":{f.charAt(_+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let b=s[s.length-1],w=Bt(a,b,()=>[]),g,m,k;if(o){let _=/(\S+)="?([^"=]*)$/.exec(f);g=_[1],m=_[2];let H=/^([^">]*)("?)/.exec(t[p+1]);k=H[1],e=e.slice(0,-1*_[0].length),c=H[0].length}else c=0;let I={attributeName:g,attributeValuePre:m,attributeValuePost:k,expressionIndex:p};w.push(I),!n&&!o&&(e+=" ")}return{template:Ti(e),elementsToBindings:a}}function Sa(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Bi(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Sa(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let c=e.get(++s);c&&Sa(c,a,n)}while(a=i.nextNode())}return n}function Hi(t){let{template:e,elementsToBindings:n}=Bt(Si,t,()=>Ai(t)),o=e.cloneNode(!0).content.firstElementChild,i=Bi(o,n);return function(s){return _i(s,i),o}}function qi(t){let e=Bt($i,t,()=>new Map),n=Li;function o(a,...s){let c=Bt(e,a,()=>new Map);return Bt(c,n,()=>Hi(a))(s)}function i(a,s,c){return a.map((l,p)=>{let y=n;n=c(l);try{return s(l,p)}finally{n=y}})}return{map:i,html:o}}function Pi(t,e,n,o,i,a,s,c,l){let{labelWithSkin:p,titleForEmoji:y,unicodeWithSkin:f}=n,{html:b,map:w}=qi(e);function g(_,H,P){return w(_,(r,j)=>b`<button role="${H?"option":"menuitem"}" aria-selected="${H?j===e.activeSearchItem:null}" aria-label="${p(r,e.currentSkinTone)}" title="${y(r)}" class="${"emoji"+(H&&j===e.activeSearchItem?" active":"")+(r.unicode?"":" custom-emoji")}" id="${`${P}-${r.id}`}" style="${r.unicode?null:`--custom-emoji-background: url(${JSON.stringify(r.url)})`}">${r.unicode?f(r,e.currentSkinTone):""}</button>`,r=>`${P}-${r.id}`)}let k=b`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${w(e.skinTones,(_,H)=>b`<div id="skintone-${H}" class="emoji ${H===e.activeSkinTone?"active":""}" aria-selected="${H===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[H]}" aria-label="${e.i18n.skinTones[H]}">${_}</div>`,_=>_)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${w(e.groups,_=>b`<button role="tab" class="nav-button" aria-controls="tab-${_.id}" aria-label="${e.i18n.categories[_.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===_.id}" title="${e.i18n.categories[_.name]}" data-group-id="${_.id}"><div class="nav-emoji emoji">${_.emoji}</div></button>`,_=>_.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${w(e.currentEmojisWithCategories,(_,H)=>b`<div><div id="menu-label-${H}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:_.category?_.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${H!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(_.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${H}" id="${e.searchMode?"search-results":null}">${g(_.emojis,e.searchMode,"emo")}</div></div>`,_=>_.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${g(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,I=(_,H)=>{for(let P of t.querySelectorAll(`[${_}]`))H(P,P.getAttribute(_))};if(l){t.appendChild(k);for(let _ of["click","focusout","input","keydown","keyup"])I(`data-on-${_}`,(H,P)=>{H.addEventListener(_,o[P])});I("data-ref",(_,H)=>{a[H]=_}),s.addEventListener("abort",()=>{t.removeChild(k)})}I("data-action",(_,H)=>{let P=c.get(H);P||c.set(H,P=new WeakSet),P.has(_)||(P.add(_),i[H](_))})}var Zt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Oi(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let p=[...i];i.clear();try{for(let y of p)y()}finally{a=!1,i.size&&(a=!0,Zt(s))}},c=new Proxy({},{get(p,y){if(n){let f=o.get(y);f||(f=new Set,o.set(y,f)),f.add(n)}return p[y]},set(p,y,f){if(p[y]!==f){p[y]=f;let b=o.get(y);if(b){for(let w of b)i.add(w);a||(a=!0,Zt(s))}}return!0}}),l=p=>{let y=()=>{let f=n;n=y;try{return p()}finally{n=f}};return y()};return t.addEventListener("abort",()=>{e=!0}),{state:c,createEffect:l}}function Sn(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var $a=new WeakMap;function Ri(t,e,n){{let o=t.closest(".tabpanel"),i=$a.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),$a.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var $n=[],{assign:Xt}=Object;function Ni(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=Oi(i),c=new Map;Xt(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Xt(a,e),Xt(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:ii,isRtl:!1,currentGroupIndex:0,groups:wn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let l=L=>{t.getElementById(L).focus()},p=L=>t.getElementById(`emo-${L.id}`),y=(L,R)=>{n.rootElement.dispatchEvent(new CustomEvent(L,{detail:R,bubbles:!0,composed:!0}))},f=(L,R)=>L.id===R.id,b=(L,R)=>{let{category:N,emojis:ae}=L,{category:Q,emojis:oe}=R;return N!==Q?!1:Sn(ae,oe,f)},w=L=>{Sn(a.currentEmojis,L,f)||(a.currentEmojis=L)},g=L=>{a.searchMode!==L&&(a.searchMode=L)},m=L=>{Sn(a.currentEmojisWithCategories,L,b)||(a.currentEmojisWithCategories=L)},k=(L,R)=>R&&L.skins&&L.skins[R]||L.unicode,H={labelWithSkin:(L,R)=>Ei([L.name||k(L,R),L.annotation,...L.shortcodes||$n].filter(Boolean)).join(", "),titleForEmoji:L=>L.annotation||(L.shortcodes||$n).join(", "),unicodeWithSkin:k},P={onClickSkinToneButton:z,onEmojiClick:he,onNavClick:le,onNavKeydown:me,onSearchKeydown:v,onSkinToneOptionsClick:ge,onSkinToneOptionsFocusOut:je,onSkinToneOptionsKeydown:Se,onSkinToneOptionsKeyup:X,onSearchInput:Pe},r={calculateEmojiGridStyle:V,updateOnIntersection:S},j=!0;s(()=>{Pi(t,a,H,P,r,n,i,c,j),j=!1}),a.emojiVersion||En().then(L=>{L||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function L(){let R=!1,N=setTimeout(()=>{R=!0,a.message=a.i18n.loadingMessage},ai);try{await a.database.ready(),a.databaseLoaded=!0}catch(ae){console.error(ae),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(N),R&&(R=!1,a.message="")}}a.database&&L()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${va};`}),s(()=>{a.customEmoji&&a.database&&M()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Ln&&(a.groups=Ln):a.groups!==wn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=wn)}),s(()=>{async function L(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}L()}),s(()=>{a.skinTones=Array(va).fill().map((L,R)=>bi(a.skinToneEmoji,R))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function L(){let{database:R}=a,N=(await Promise.all(si.map(ae=>R.getEmojiByUnicodeOrName(ae)))).filter(Boolean);a.defaultFavoriteEmojis=N}a.databaseLoaded&&L()});function M(){let{customEmoji:L,database:R}=a,N=L||$n;R.customEmoji!==N&&(R.customEmoji=N)}s(()=>{async function L(){M();let{database:R,defaultFavoriteEmojis:N,numColumns:ae}=a,Q=await R.getTopFavoriteEmoji(ae),oe=await ie(ja([...Q,...N],fe=>fe.unicode||fe.name).slice(0,ae));a.currentFavorites=oe}a.databaseLoaded&&a.defaultFavoriteEmojis&&L()});function V(L){vi(L,i,()=>{{let R=getComputedStyle(n.rootElement),N=parseInt(R.getPropertyValue("--num-columns"),10),ae=R.getPropertyValue("direction")==="rtl";a.numColumns=N,a.isRtl=ae}})}function S(L){Ri(L,i,R=>{for(let{target:N,isIntersecting:ae}of R)N.classList.toggle("onscreen",ae)})}s(()=>{async function L(){let{searchText:R,currentGroup:N,databaseLoaded:ae,customEmoji:Q}=a;if(!ae)a.currentEmojis=[],a.searchMode=!1;else if(R.length>=ti){let oe=await A(R);a.searchText===R&&(w(oe),g(!0))}else{let{id:oe}=N;if(oe!==-1||Q&&Q.length){let fe=await ue(oe);a.currentGroup.id===oe&&(w(fe),g(!1))}}}L()});let D=()=>{Yt(()=>ki(n.tabpanelElement))};s(()=>{let{currentEmojis:L,emojiVersion:R}=a,N=L.filter(ae=>ae.unicode).filter(ae=>wa(ae)&&!Mn.has(ae.unicode));if(!R&&N.length)w(L),Yt(()=>U(N));else{let ae=R?L:L.filter(ne);w(ae),D()}});function U(L){xi(L,n.baselineEmoji,p)?D():a.currentEmojis=[...a.currentEmojis]}function ne(L){return!L.unicode||!wa(L)||Mn.get(L.unicode)}async function pe(L){let R=a.emojiVersion||await En();return L.filter(({version:N})=>!N||N<=R)}async function ie(L){return fi(L,a.emojiVersion||await En())}async function ue(L){let R=L===-1?a.customEmoji:await a.database.getEmojiByGroup(L);return ie(await pe(R))}async function A(L){return ie(await pe(await a.database.getEmojiBySearchQuery(L)))}s(()=>{}),s(()=>{function L(){let{searchMode:N,currentEmojis:ae}=a;if(N)return[{category:"",emojis:ae}];let Q=new Map;for(let oe of ae){let fe=oe.category||"",Oe=Q.get(fe);Oe||(Oe=[],Q.set(fe,Oe)),Oe.push(oe)}return[...Q.entries()].map(([oe,fe])=>({category:oe,emojis:fe})).sort((oe,fe)=>a.customCategorySorting(oe.category,fe.category))}let R=L();m(R)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:L}=a;Ma(()=>{a.searchText=(L||"").trim(),a.activeSearchItem=-1})});function v(L){if(!a.searchMode||!a.currentEmojis.length)return;let R=N=>{nt(L),a.activeSearchItem=kn(N,a.activeSearchItem,a.currentEmojis)};switch(L.key){case"ArrowDown":return R(!1);case"ArrowUp":return R(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return nt(L),J(a.currentEmojis[a.activeSearchItem].id)}}function le(L){let{target:R}=L,N=R.closest(".nav-button");if(!N)return;let ae=parseInt(N.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(Q=>Q.id===ae)}function me(L){let{target:R,key:N}=L,ae=Q=>{Q&&(nt(L),Q.focus())};switch(N){case"ArrowLeft":return ae(R.previousElementSibling);case"ArrowRight":return ae(R.nextElementSibling);case"Home":return ae(R.parentElement.firstElementChild);case"End":return ae(R.parentElement.lastElementChild)}}async function ke(L){let R=await a.database.getEmojiByUnicodeOrName(L),N=[...a.currentEmojis,...a.currentFavorites].find(Q=>Q.id===L),ae=N.unicode&&k(N,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount(L),{emoji:R,skinTone:a.currentSkinTone,...ae&&{unicode:ae},...N.name&&{name:N.name}}}async function J(L){let R=ke(L);y("emoji-click-sync",R),y("emoji-click",await R)}function he(L){let{target:R}=L;if(!R.classList.contains("emoji"))return;nt(L);let N=R.id.substring(4);J(N)}function be(L){a.currentSkinTone=L,a.skinTonePickerExpanded=!1,l("skintone-button"),y("skin-tone-change",{skinTone:L}),a.database.setPreferredSkinTone(L)}function ge(L){let{target:{id:R}}=L,N=R&&R.match(/^skintone-(\d)/);if(!N)return;nt(L);let ae=parseInt(N[1],10);be(ae)}function z(L){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(nt(L),Yt(()=>l("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function Se(L){if(!a.skinTonePickerExpanded)return;let R=async N=>{nt(L),a.activeSkinTone=N};switch(L.key){case"ArrowUp":return R(kn(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return R(kn(!1,a.activeSkinTone,a.skinTones));case"Home":return R(0);case"End":return R(a.skinTones.length-1);case"Enter":return nt(L),be(a.activeSkinTone);case"Escape":return nt(L),a.skinTonePickerExpanded=!1,l("skintone-button")}}function X(L){if(a.skinTonePickerExpanded&&L.key===" ")return nt(L),be(a.activeSkinTone)}async function je(L){let{relatedTarget:R}=L;(!R||R.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function Pe(L){a.rawSearchText=L.target.value}return{$set(L){Xt(a,L)},$destroy(){o.abort()}}}var zi="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Di="en",Ui={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Fi=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Ia=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Wi=`:host{--emoji-font-family:${Ca}}`,Lt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=Fi+Wi,this.shadowRoot.appendChild(n),this._ctx={locale:Di,dataSource:zi,skinToneEmoji:oi,customCategorySorting:ri,customEmoji:null,i18n:Ui,emojiVersion:null,...e};for(let o of Ia)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){La(this),this._cmp||(this._cmp=Ni(this.shadowRoot,this._ctx))}disconnectedCallback(){La(this),Zt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new At({locale:e,dataSource:n}))}_dbFlush(){Zt(()=>this._dbCreate())}},_a={};for(let t of Ia)_a[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(Lt.prototype,_a);function La(t){t instanceof Lt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",Lt);var Aa={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Ba="omnichannel-floating-context-menu";function bt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function De(){document.getElementById(Ba)?.remove()}function Ha(t,e,n){De();let o=document.createElement("div");o.id=Ba,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,c=t,l=e;c+i.width>a-12&&(c=Math.max(12,a-i.width-12)),l+i.height>s-12&&(l=Math.max(12,s-i.height-12)),o.style.left=`${c}px`,o.style.top=`${l}px`,o.style.visibility="visible",o.addEventListener("click",f=>f.stopPropagation()),o.addEventListener("contextmenu",f=>f.preventDefault());let p=()=>{De(),document.removeEventListener("click",p),document.removeEventListener("scroll",p,!0),document.removeEventListener("keydown",y)},y=f=>{f.key==="Escape"&&p()};return setTimeout(()=>{document.addEventListener("click",p),document.addEventListener("scroll",p,!0),document.addEventListener("keydown",y)},0),o}function qa(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:c}=n,l=o.conversation_status==="closed",p=Number(o.unread_count||0)>0,y=new Set(Array.isArray(o.tags)?o.tags:[]),f=i.filter(m=>m.scope==="chat"||m.scope==="both"),b=a.length>0?a.map(m=>{let k=String(m.full_name||m.name||"Agente"),I=o.assigned_to_user_id===String(m.id)||o.assigned_to_name===k;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${I?"is-active":""}" data-uid="${bt(m.id)}" data-uname="${bt(k)}">
                <i class="${I?"ri-check-line":"ri-user-line"}"></i>
                <span>${bt(k)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',w=f.length>0?f.map(m=>{let k=y.has(m.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${k?"is-active":""}" data-tag="${bt(m.name)}">
                <span class="omni-ctx-tag-dot" style="background:${bt(m.color||"#3b82f6")};"></span>
                <span style="flex:1;">${bt(m.name)}</span>
                ${k?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',g=Ha(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${l?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${l?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${bt(o.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${b}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${p?"ri-mail-open-line":"ri-mail-unread-line"}"></i>
        <span>${p?"Marcar como le\xEDdo":"Marcar como no le\xEDdo"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="tags" role="menuitem">
          <i class="ri-price-tag-3-line"></i>
          <span>Etiquetar</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-tags" style="display:none;">
          ${w}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);g.querySelectorAll(".js-ctx-open-sub").forEach(m=>{m.addEventListener("click",k=>{k.stopPropagation();let I=m.dataset.sub;g.querySelectorAll(".omni-ctx-submenu").forEach(_=>{let H=_;H.id===`ctx-sub-${I}`?H.style.display=H.style.display==="flex"?"none":"flex":H.style.display="none"})})}),g.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{De();try{let m=l?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:m})}),C(m==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await c()}catch(m){C("Error",m.message,"danger")}}),g.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{De();try{let m=p?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(m,{method:"POST"}),C(p?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await c()}catch(m){C("Error",m.message,"danger")}}),g.querySelectorAll(".js-ctx-assign-agent").forEach(m=>{m.addEventListener("click",async()=>{let k=m.dataset.uid||"",I=m.dataset.uname||"";De();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:k,user_name:I})}),C(I?`Asignado a ${I}`:"Asignaci\xF3n removida",o.contact_name,"success"),await c()}catch(_){C("Error asignando chat",_.message,"danger")}})}),g.querySelectorAll(".js-ctx-toggle-tag").forEach(m=>{m.addEventListener("click",async()=>{let k=m.dataset.tag||"";if(k){y.has(k)?y.delete(k):y.add(k),De();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(y)})}),C("Etiquetas actualizadas",o.contact_name,"success"),await c()}catch(I){C("Error actualizando etiquetas",I.message,"danger")}}})}),g.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(De(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),C("Conversaci\xF3n eliminada",o.contact_name,"success"),await c()}catch(m){C("Error eliminando chat",m.message,"danger")}})}function Pa(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:c,onForward:l,onOpenNotesWithDraft:p}=n,y=Number(o.pinned_message_id||0)===Number(i.id),b=Ha(t,e,`
      <div class="omni-ctx-emoji-bar" role="group" aria-label="Reacciones r\xE1pidas">
        ${["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F525}","\u{1F64F}"].map(w=>`<button type="button" class="omni-ctx-emoji-btn js-ctx-msg-react" data-emoji="${w}" title="Reaccionar ${w}">${w}</button>`).join("")}
      </div>
      <div class="omni-ctx-sep"></div>
      <button type="button" class="omni-ctx-item" id="ctx-msg-reply" role="menuitem">
        <i class="ri-reply-line"></i><span>Responder</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-copy" role="menuitem">
        <i class="ri-file-copy-line"></i><span>Copiar</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-forward" role="menuitem">
        <i class="ri-share-forward-line"></i><span>Reenviar</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-pin" role="menuitem">
        <i class="${y?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${y?"Desfijar":"Fijar"}</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-select" role="menuitem">
        <i class="ri-checkbox-line"></i><span>Seleccionar</span>
      </button>
      <div class="omni-ctx-sep"></div>
      <button type="button" class="omni-ctx-item" id="ctx-msg-reminder" role="menuitem">
        <i class="ri-notification-3-line"></i><span>Recordatorio</span>
      </button>
      <button type="button" class="omni-ctx-item" id="ctx-msg-add-note" role="menuitem">
        <i class="ri-sticky-note-line"></i><span>A\xF1adir notas</span>
      </button>
    `);b.querySelectorAll(".js-ctx-msg-react").forEach(w=>{w.addEventListener("click",async()=>{let g=w.dataset.emoji||"";if(De(),!!g)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:g})}),await s()}catch(m){C("Error al reaccionar",m.message,"danger")}})}),b.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{De(),c(i)}),b.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{De();let w=String(i.body||"").trim();if(!w){C("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(w),C("Copiado","Texto copiado al portapapeles.","success")}catch{C("No se pudo copiar",w,"info")}}),b.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{De(),l(i)}),b.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{De();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:y?null:i.id,body:y?"":i.body||"[Archivo adjunto]"})}),C(y?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(w){C("Error fijando mensaje",w.message,"danger")}}),b.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{De();let w=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(w){w.classList.toggle("is-selected-msg");let g=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;C(g>0?`${g} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),b.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{De();let w=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!w||!w.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${w.trim()}`})}),C("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),p("")}catch(g){C("Error guardando recordatorio",g.message,"danger")}}),b.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{De();let w=String(i.body||"").trim();p(w?`Ref. mensaje: "${w.slice(0,120)}"
`:"")})}var Oa={open:{label:"ABIERTO",color:"#3b82f6",glow:"rgba(59, 130, 246, 0.38)",bg:"rgba(59, 130, 246, 0.16)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",glow:"rgba(245, 158, 11, 0.36)",bg:"rgba(245, 158, 11, 0.16)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",glow:"rgba(139, 92, 246, 0.38)",bg:"rgba(139, 92, 246, 0.16)",step:2},resolved:{label:"RESUELTO",color:"#10b981",glow:"rgba(16, 185, 129, 0.36)",bg:"rgba(16, 185, 129, 0.16)",step:3},closed:{label:"CERRADO",color:"#64748b",glow:"rgba(100, 116, 139, 0.3)",bg:"rgba(100, 116, 139, 0.16)",step:3}},Ra={low:{label:"Baja",color:"#64748b",bg:"rgba(100,116,139,0.12)"},normal:{label:"Normal",color:"#2563eb",bg:"rgba(37,99,235,0.12)"},high:{label:"Alta",color:"#d97706",bg:"rgba(245,158,11,0.14)"},urgent:{label:"Urgente",color:"#dc2626",bg:"rgba(239,68,68,0.14)"}};function Ht(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function Na(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let c of i){let l=s?`${s} ${c}`:c;if(t.measureText(l).width>n&&s){if(a.push(s),s=c,a.length>=o-1)break}else s=l}if(s){let c=s;if(a.length===o-1)for(;t.measureText(c+"\u2026").width>n&&c.length>4;)c=c.slice(0,-1);a.push(c)}return a.slice(0,o)}function en(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=720,i.height=1280;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),c=Oa[s]||Oa.open,l=String(t.priority||"normal").toLowerCase(),p=Ra[l]||Ra.normal,y=t.code||`TKT-${String(t.id).padStart(4,"0")}`,f=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),b=a.createLinearGradient(0,0,720,1280);b.addColorStop(0,"#07090f"),b.addColorStop(.5,"#0f1320"),b.addColorStop(1,"#090b12"),a.fillStyle=b,a.fillRect(0,0,720,1280);let w=a.createRadialGradient(720*.5,140,20,720*.5,140,420);w.addColorStop(0,c.glow),w.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=w,a.fillRect(0,0,720,620),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.62)",a.font='700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),720/2,74),a.fillStyle="#ffffff",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Actualizaci\xF3n de Ticket",720/2,114),a.textAlign="left";let g=44,m=152,k=632,I=1028;a.save(),a.shadowColor="rgba(0, 0, 0, 0.55)",a.shadowBlur=44,a.shadowOffsetY=18,Ht(a,g,m,k,I,36),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Ht(a,g,m,k,I,36),a.clip();let _=310,H=a.createLinearGradient(g,m,g+k,m+_);H.addColorStop(0,"#0f172a"),H.addColorStop(1,"#182235"),a.fillStyle=H,a.fillRect(g,m,k,_),a.fillStyle=c.color,a.fillRect(g,m,k,8),a.font='700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let P=a.measureText(c.label).width+44,r=720/2-P/2,j=m+42;Ht(a,r,j,P,40,20),a.fillStyle=c.bg,a.fill(),a.strokeStyle=c.color,a.lineWidth=1.8,a.stroke(),a.beginPath(),a.arc(r+18,j+20,5,0,Math.PI*2),a.fillStyle=c.color,a.fill(),a.fillStyle="#ffffff",a.fillText(c.label,r+30,j+25),a.textAlign="center",a.fillStyle="#ffffff",a.font='800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${y}`,720/2,m+154),a.fillStyle="rgba(255,255,255,0.58)",a.font='500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(f,720/2,m+188);let M=["Recibido","En atenci\xF3n","Resuelto"],V=m+244,S=g+64,D=g+k-64,U=(D-S)/2;a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=4,a.beginPath(),a.moveTo(S,V),a.lineTo(D,V),a.stroke();let ne=S+U*Math.min(2,Math.max(0,c.step-1));a.strokeStyle=c.color,a.lineWidth=4.5,a.beginPath(),a.moveTo(S,V),a.lineTo(ne,V),a.stroke(),M.forEach((J,he)=>{let be=S+U*he,ge=he+1<=c.step;a.beginPath(),a.arc(be,V,ge?10:7,0,Math.PI*2),a.fillStyle=ge?c.color:"#334155",a.fill(),ge&&(a.strokeStyle="#ffffff",a.lineWidth=2.5,a.stroke()),a.fillStyle=ge?"#ffffff":"rgba(255,255,255,0.48)",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=he===0?"left":he===2?"right":"center",a.fillText(J,be,V+30)}),a.textAlign="left";let pe=m+_+2;a.setLineDash([10,8]),a.strokeStyle="#e2e8f0",a.lineWidth=2.5,a.beginPath(),a.moveTo(g+26,pe),a.lineTo(g+k-26,pe),a.stroke(),a.setLineDash([]);let ie=g+34,ue=k-68,A=pe+42;a.fillStyle="#64748b",a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",ie,A),A+=32,a.fillStyle="#0f172a",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Na(a,t.subject||"Soporte T\xE9cnico",ue,2).forEach(J=>{a.fillText(J,ie,A),A+=36}),t.description&&(A+=4,a.fillStyle="#475569",a.font='400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Na(a,t.description,ue,3).forEach(he=>{a.fillText(he,ie,A),A+=24})),A+=20;let le=(J,he,be,ge,z,Se,X="#0f172a")=>{Ht(a,J,he,be,ge,18),a.fillStyle="#f8fafc",a.fill(),a.strokeStyle="#e2e8f0",a.lineWidth=1.2,a.stroke(),a.fillStyle="#64748b",a.font='700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(z.toUpperCase(),J+18,he+28),a.fillStyle=X,a.font='700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(Se||"\u2014").slice(0,26),J+18,he+58)},me=(ue-14)/2;le(ie,A,ue,80,"Cliente",t.customerName||"Cliente"),A+=94,le(ie,A,me,80,"Categor\xEDa",t.category||"Soporte"),le(ie+me+14,A,me,80,"Prioridad",p.label,p.color),A+=94,le(ie,A,ue,80,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar");let ke=m+I-54;return Ht(a,ie,ke-12,ue,44,14),a.fillStyle="#f1f5f9",a.fill(),a.textAlign="center",a.fillStyle="#475569",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas ayuda adicional",720/2,ke+15),a.textAlign="left",a.restore(),a.fillStyle="#0d111c",a.beginPath(),a.arc(g,pe,18,0,Math.PI*2),a.arc(g+k,pe,18,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.45)",a.font='500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`Ticket verificado \xB7 ${e}`,720/2,1236),a.textAlign="left",i.toDataURL("image/jpeg",.88)}function ft(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function de(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Vi(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function Da(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,draftNote:s=""}=t,c=new Set(Array.isArray(e.tags)?e.tags:[]),l=i.filter(g=>g.scope==="chat"||g.scope==="both"),p=n?Vi(n):0,y=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',f=`
    <div class="crm-rp-section">
      <div class="crm-rp-hero-card">
        <div class="crm-rp-hero-cover" aria-hidden="true"></div>
        <div class="crm-rp-hero-body">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <button
            type="button"
            id="btn-crm-rp-upload-avatar"
            class="crm-rp-avatar crm-rp-avatar-btn crm-rp-hero-avatar"
            style="background:${de(e.avatar_color||"#2563eb")};"
            title="Cambiar foto del contacto"
            aria-label="Cambiar foto del contacto"
          >
            ${e.avatar_url?`<img src="${de(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${de((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
            <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
          </button>
          <strong class="crm-rp-name">${de(n?.fullName||e.contact_name)}</strong>
          <div class="crm-rp-sub">
            <span>${de(n?.phone||e.contact_handle||"--")}</span>
          </div>
          <div class="crm-rp-hero-badges">
            ${y}
            ${n?.customerCode?`<span class="crm-rp-code-pill">${de(n.customerCode)}</span>`:""}
          </div>
          <div class="crm-rp-hero-loc">
            <i class="ri-map-pin-2-line"></i>
            <span>${de(n?.address||"Sin direcci\xF3n registrada")}</span>
          </div>
          <div class="crm-rp-hero-cta">
            ${n?`<button type="button" class="btn btn-secondary btn-sm crm-rp-primary-cta" id="btn-drawer-open-customer-360" data-customer-id="${n.id}">
                     <i class="ri-external-link-line"></i> Abrir Ficha 360\xB0
                   </button>`:`<button type="button" class="btn btn-primary btn-sm crm-rp-primary-cta" id="btn-chat-register-customer">
                     <i class="ri-user-add-line"></i> Registrar como cliente
                   </button>`}
          </div>
        </div>
      </div>

      <!-- Informaci\xF3n general (formato limpio clave-valor estilo editorial) -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span>Informaci\xF3n</span>
        </div>
        <div class="crm-rp-kv-list">
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Servicio</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-months">${n?`${p} ${p===1?"mes":"meses"}`:"\u2014"}</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Tickets</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-tickets">\u2026</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Plan asignado</span>
            <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${de(n?.serviceName||n?.planName||"Sin plan")}">
              ${de(n?.serviceName||n?.planName||"Sin plan")}${n?.servicePrice?` \xB7 ${za(n.servicePrice)}`:""}
            </strong>
          </div>
          ${e.assigned_to_name?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Agente</span>
                   <strong class="crm-rp-kv-val">${de(e.assigned_to_name)}</strong>
                 </div>`:""}
          ${n?.identification?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">DNI / RUC</span>
                   <strong class="crm-rp-kv-val">${de(n.identification)}</strong>
                 </div>`:""}
          ${n?.email?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Correo</span>
                   <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${de(n.email)}">${de(n.email)}</strong>
                 </div>`:""}
        </div>
      </div>

      <!-- Diagn\xF3stico FTTH en vivo (SmartOLT) \u2014 visible autom\xE1ticamente cuando SmartOLT est\xE1 activo -->
      <div class="crm-rp-block" id="crm-rp-smartolt-block" style="display:none;">
        <div class="crm-rp-block-head">
          <span>Diagn\xF3stico FTTH</span>
          <button type="button" id="btn-crm-smartolt-refresh" class="crm-rp-note-del" title="Actualizar se\xF1al en vivo" style="font-size:0.85rem;">
            <i class="ri-refresh-line"></i>
          </button>
        </div>
        <div id="crm-rp-smartolt-body" class="crm-rp-smartolt-card">
          <div class="crm-rp-empty">Consultando ONU en SmartOLT\u2026</div>
        </div>
      </div>

      <!-- Historial de Recibos Mensuales -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span>Recibos mensuales</span>
          <span class="crm-rp-count-pill" id="crm-rp-invoices-count">\u2026</span>
        </div>
        <div id="crm-rp-invoices-list" class="crm-rp-list">
          <div class="crm-rp-empty">Cargando recibos\u2026</div>
        </div>
      </div>
    </div>
  `,b=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-ticket-2-line"></i> Tickets de soporte</span>
          <div style="display:inline-flex;align-items:center;gap:6px;">
            <span class="crm-rp-count-pill" id="crm-rp-tickets-count">\u2026</span>
            <button type="button" id="btn-crm-toggle-new-ticket" class="btn btn-primary btn-sm" style="padding:3px 9px;font-size:0.72rem;border-radius:999px;">
              <i class="ri-add-line"></i> Nuevo
            </button>
          </div>
        </div>

        <!-- Formulario moderno para crear ticket y enviar tarjeta visual por WhatsApp -->
        <form id="crm-rp-new-ticket-form" class="crm-rp-ticket-form" style="display:none;">
          <input type="text" id="crm-tkt-subject" class="form-control" placeholder="Asunto (ej. Sin se\xF1al de internet / Router rojo)" required />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <select id="crm-tkt-category" class="form-control">
              <option value="Sin internet">Sin internet</option>
              <option value="Lentitud / Cortes">Lentitud / Cortes</option>
              <option value="Instalaci\xF3n">Instalaci\xF3n</option>
              <option value="Cambio de equipo">Cambio de equipo</option>
              <option value="Facturaci\xF3n">Facturaci\xF3n</option>
              <option value="Soporte T\xE9cnico">Soporte T\xE9cnico</option>
            </select>
            <select id="crm-tkt-priority" class="form-control">
              <option value="normal">Prioridad Normal</option>
              <option value="high">Prioridad Alta</option>
              <option value="urgent">Urgente</option>
              <option value="low">Baja</option>
            </select>
          </div>
          <div class="crm-tech-picker" id="crm-tech-picker">
            <input type="hidden" id="crm-tkt-tech" value="" />
            <div id="crm-tech-selected-chip" class="crm-tech-selected-chip" style="display:none;"></div>
            <div class="crm-tech-search-wrap" id="crm-tech-search-wrap">
              <i class="ri-user-search-line crm-tech-search-ico" aria-hidden="true"></i>
              <input
                type="search"
                id="crm-tkt-tech-search"
                class="form-control crm-tech-search-input"
                placeholder="Buscar t\xE9cnico o usuario del sistema\u2026"
                autocomplete="off"
              />
            </div>
            <div id="crm-tech-dropdown" class="crm-tech-dropdown" style="display:none;" role="listbox"></div>
          </div>
          <textarea id="crm-tkt-desc" rows="2" class="form-control" placeholder="Detalle o diagn\xF3stico breve (opcional)\u2026"></textarea>
          <label style="display:flex;align-items:center;gap:6px;font-size:0.74rem;color:var(--ui-text-2);cursor:pointer;">
            <input type="checkbox" id="crm-tkt-notify" checked />
            <span>Enviar tarjeta visual del ticket al cliente</span>
          </label>
          <div style="display:flex;gap:6px;">
            <button type="submit" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;">
              <i class="ri-ticket-2-line"></i> Crear ticket
            </button>
            <button type="button" id="btn-crm-cancel-new-ticket" class="btn btn-secondary btn-sm">Cancelar</button>
          </div>
        </form>

        <div id="crm-rp-tickets-list" class="crm-rp-list">
          <div class="crm-rp-empty">Cargando tickets de soporte\u2026</div>
        </div>
      </div>
    </div>
  `,w=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${c.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${l.length>0?l.map(g=>{let m=c.has(g.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${m?"is-active":""}"
                        data-tag="${de(g.name)}"
                        style="--tag-c:${de(g.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${de(g.name)}</span>
                        ${m?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
                      </button>
                    `}).join(""):'<div class="crm-rp-empty">No hay etiquetas creadas. Cr\xE9alas en Opciones &rarr; Etiquetas.</div>'}
        </div>
      </div>

      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-sticky-note-line"></i> Notas y recordatorios</span>
          <span class="crm-rp-count-pill">${a.length}</span>
        </div>
        <form id="crm-rp-note-form" class="crm-rp-note-form">
          <textarea
            id="crm-rp-note-input"
            rows="3"
            class="form-control"
            placeholder="Escribe una nota interna o recordatorio para este chat\u2026"
          >${de(s)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(g=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${de(g.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${de(g.author_name||"Agente")} \xB7 ${g.created_at?new Date(g.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${g.id}" title="Eliminar nota">
                      <i class="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </div>
              `).join(""):'<div class="crm-rp-empty">A\xFAn no hay notas registradas en este chat.</div>'}
        </div>
      </div>
    </div>
  `;return`
    <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
    <aside class="chat-side-drawer open crm-right-panel" id="crm-right-panel" aria-label="Panel CRM del cliente">
      <div class="chat-side-drawer-handle"></div>
      <div class="crm-rp-header">
        <div class="crm-rp-title">
          <span>Perfil del cliente</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="crm-rp-search-btn" onclick="document.getElementById('btn-toggle-chat-search')?.click(); if(window.innerWidth<=1100) document.getElementById('btn-close-side-drawer')?.click();" title="Buscar mensajes en este chat" aria-label="Buscar en el chat">
            <i class="ri-search-line"></i>
            <span>Buscar</span>
          </button>
          <button type="button" class="btn-icon-ghost" id="btn-close-side-drawer" title="Cerrar panel CRM" aria-label="Cerrar panel CRM">
            <i class="ri-close-line"></i>
          </button>
        </div>
      </div>

      <div class="crm-rp-tabs" role="tablist">
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="profile"?"active":""}" data-tab="profile" role="tab" aria-selected="${o==="profile"}">
          Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="tickets"?"active":""}" data-tab="tickets" role="tab" aria-selected="${o==="tickets"}">
          Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="notes"?"active":""}" data-tab="notes" role="tab" aria-selected="${o==="notes"}">
          Notas
        </button>
      </div>

      <div class="chat-side-drawer-body crm-rp-body">
        ${o==="profile"?f:o==="tickets"?b:w}
      </div>
    </aside>
  `}function Ua(t){let{conv:e,customer:n,users:o=[],apiFetch:i,refreshInbox:a,onSwitchTab:s,onClose:c}=t,l=document.getElementById("crm-right-panel");if(!l)return;l.querySelector("#btn-close-side-drawer")?.addEventListener("click",c);let p=l.querySelector("#crm-rp-avatar-input");l.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{p?.click()}),p?.addEventListener("change",async()=>{let S=p.files?.[0];if(p.value="",!!S)try{let D=URL.createObjectURL(S),U=await new Promise((pe,ie)=>{let ue=new Image;ue.onload=()=>{try{let v=document.createElement("canvas");v.width=512,v.height=512;let le=v.getContext("2d");if(!le)return ie(new Error("Canvas no disponible"));let me=Math.min(ue.width,ue.height),ke=(ue.width-me)/2,J=(ue.height-me)/2;le.drawImage(ue,ke,J,me,me,0,0,512,512),URL.revokeObjectURL(D),pe(v.toDataURL("image/jpeg",.86))}catch(A){URL.revokeObjectURL(D),ie(A)}},ue.onerror=()=>{URL.revokeObjectURL(D),ie(new Error("No se pudo leer la imagen"))},ue.src=D}),ne=await i(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:U})});ne?.avatar_url&&(e.avatar_url=ne.avatar_url,C("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(D){C("Error subiendo foto",D.message,"danger")}});let y=!1,f=async S=>{if(!y){y=!0;try{let D=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),U=en(S,D);if(!U)return;let ne=S.code||`TKT-${String(S.id).padStart(4,"0")}`,pe=ft(S.status),ie=`\u{1F3AB} Ticket #${ne} \u2014 Estado: ${pe}${S.assignedTechnician?` \xB7 T\xE9cnico: ${S.assignedTechnician}`:""}`;await i(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:ie,media_type:"image",media_url:U,media_filename:`${ne.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(S.id),ticket_code:ne,ticket_subject:String(S.subject||""),ticket_category:String(S.category||"Soporte T\xE9cnico"),ticket_priority:String(S.priority||"normal"),ticket_status:String(S.status||"open"),ticket_technician:String(S.assignedTechnician||""),ticket_customer:String(S.customerName||e.contact_name||""),ticket_description:String(S.description||"")}})})}finally{y=!1}}},b=l.querySelector("#crm-rp-new-ticket-form"),w=l.querySelector("#crm-tkt-tech"),g=l.querySelector("#crm-tkt-tech-search"),m=l.querySelector("#crm-tech-search-wrap"),k=l.querySelector("#crm-tech-dropdown"),I=l.querySelector("#crm-tech-selected-chip"),_=o.map(S=>({id:String(S.id||""),name:String(S.full_name||S.name||S.username||"Usuario").trim(),role:String(S.role_name||S.roleName||S.role||"Usuario").trim(),email:String(S.email||S.username||"").trim(),avatarUrl:String(S.avatarUrl||S.avatar_url||"").trim()})),H=!1,P=async()=>{if(!H){H=!0;try{let S=await i("/api/users"),D=Array.isArray(S?.data)?S.data:Array.isArray(S?.users)?S.users:[];D.length>0&&(_=D.filter(U=>U.active!==!1&&U.status!=="inactive").map(U=>({id:String(U.id||""),name:String(U.name||U.full_name||U.fullName||U.username||"Usuario").trim(),role:String(U.roleName||U.role_name||U.role||"Usuario").trim(),email:String(U.email||U.username||"").trim(),avatarUrl:String(U.avatarUrl||U.avatar_url||"").trim()})))}catch{}}},r=()=>{w&&(w.value=""),I&&(I.style.display="none",I.innerHTML=""),m&&(m.style.display="flex"),g&&(g.value="")},j=S=>{if(w&&(w.value=S.name),k&&(k.style.display="none"),m&&(m.style.display="none"),I){let D=S.name.split(/\s+/).map(U=>U[0]||"").join("").slice(0,2).toUpperCase()||"US";I.innerHTML=`
        <span class="crm-tech-mini-av">${S.avatarUrl?`<img src="${de(S.avatarUrl)}" alt="" />`:de(D)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${de(S.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${de(S.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,I.style.display="flex",I.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{r(),g?.focus()})}},M=S=>{if(!k)return;let D=S.trim().toLowerCase(),U=_.filter(ne=>!D||ne.name.toLowerCase().includes(D)||ne.role.toLowerCase().includes(D)||ne.email.toLowerCase().includes(D));U.length===0?k.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${de(S)}"</div>`:(k.innerHTML=U.slice(0,12).map((ne,pe)=>{let ie=ne.name.split(/\s+/).map(ue=>ue[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${pe}" role="option">
              <span class="crm-tech-mini-av">${ne.avatarUrl?`<img src="${de(ne.avatarUrl)}" alt="" />`:de(ie)}</span>
              <span class="crm-tech-opt-info">
                <strong>${de(ne.name)}</strong>
                <small>${de(ne.role)}${ne.email?` \xB7 ${de(ne.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),k.querySelectorAll(".js-crm-tech-opt").forEach(ne=>{ne.addEventListener("mousedown",pe=>{pe.preventDefault();let ie=Number(ne.dataset.idx),ue=U[ie];ue&&j(ue)})})),k.style.display="flex"};g?.addEventListener("focus",async()=>{await P(),M(g.value)}),g?.addEventListener("input",()=>{M(g.value)}),g?.addEventListener("blur",()=>{setTimeout(()=>{k&&(k.style.display="none")},160)}),l.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!b)return;let S=b.style.display==="none";b.style.display=S?"flex":"none",S&&(P(),l.querySelector("#crm-tkt-subject")?.focus())}),l.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{b&&(b.reset(),r(),b.style.display="none")}),b?.addEventListener("submit",async S=>{S.preventDefault();let D=String(l.querySelector("#crm-tkt-subject")?.value||"").trim();if(!D)return;let U=String(l.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),ne=String(l.querySelector("#crm-tkt-priority")?.value||"normal"),pe=String(l.querySelector("#crm-tkt-tech")?.value||"").trim(),ie=String(l.querySelector("#crm-tkt-desc")?.value||"").trim(),ue=!!l.querySelector("#crm-tkt-notify")?.checked;try{let A=await i("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:U,priority:ne,subject:D,description:ie,status:"open",assignedTechnician:pe})});b.reset(),r(),b.style.display="none",ue&&A?.ticket?(await f({id:A.ticket.id,subject:A.ticket.subject,category:A.ticket.category,priority:A.ticket.priority,status:A.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:A.ticket.assigned_technician,updatedAt:A.ticket.created_at}),C("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):C("Ticket creado",`#TKT-${String(A?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(A){C("Error creando ticket",A.message,"danger")}}),l.querySelectorAll(".js-crm-rp-tab").forEach(S=>{S.addEventListener("click",()=>{let D=S.dataset.tab||"profile";s(D)})}),l.querySelectorAll(".js-crm-rp-toggle-tag").forEach(S=>{S.addEventListener("click",async()=>{let D=S.dataset.tag||"";if(!D)return;let U=new Set(Array.isArray(e.tags)?e.tags:[]);U.has(D)?U.delete(D):U.add(D);try{await i(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(U)})}),await a()}catch(ne){C("Error actualizando etiquetas",ne.message,"danger")}})}),l.querySelector("#crm-rp-note-form")?.addEventListener("submit",async S=>{S.preventDefault();let D=l.querySelector("#crm-rp-note-input"),U=String(D?.value||"").trim();if(U)try{await i(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:U})}),D&&(D.value=""),C("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(ne){C("Error guardando nota",ne.message,"danger")}}),l.querySelectorAll(".js-crm-rp-del-note").forEach(S=>{S.addEventListener("click",async()=>{let D=Number(S.dataset.noteId);if(D)try{await i(`/api/inbox/notes/${D}`,{method:"DELETE"}),await a()}catch(U){C("Error eliminando nota",U.message,"danger")}})}),(async()=>{let S=document.getElementById("crm-rp-invoices-list"),D=document.getElementById("crm-rp-invoices-count"),U=document.getElementById("crm-rp-tickets-list"),ne=document.getElementById("crm-rp-tickets-count"),pe=document.getElementById("crm-rp-kpi-tickets"),ie=document.getElementById("crm-rp-smartolt-block"),ue=document.getElementById("crm-rp-smartolt-body"),A=async(v="",le=!1)=>{if(!(!ie||!ue))try{let me=new URLSearchParams;v?me.set("serial",v):n?.equipmentSerial&&me.set("serial",String(n.equipmentSerial)),n?.customerCode&&me.set("customerCode",String(n.customerCode)),(n?.fullName||e.contact_name)&&me.set("name",String(n?.fullName||e.contact_name)),le&&me.set("force","1");let ke=await i(`/api/smartolt/onu/lookup?${me.toString()}`);if(!ke?.enabled){ie.style.display="none";return}ie.style.display="flex";let J=ke.onu;if(!J){ue.innerHTML=`
            <div style="font-size:0.75rem;color:var(--ui-text-3);">No se encontr\xF3 ONU vinculada autom\xE1ticamente.</div>
            <div style="display:flex;gap:5px;">
              <input type="text" id="crm-smartolt-sn-input" class="form-control" placeholder="Buscar por SN o External ID\u2026" style="flex:1;font-size:0.75rem;padding:5px 8px;" value="${de(v)}" />
              <button type="button" id="btn-crm-smartolt-sn-go" class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem;">Buscar</button>
            </div>
          `,ue.querySelector("#btn-crm-smartolt-sn-go")?.addEventListener("click",()=>{let N=ue.querySelector("#crm-smartolt-sn-input")?.value?.trim()||"";N&&A(N,!0)});return}let he=String(J.status||"").toLowerCase(),be=he.includes("online")?"is-ok":he.includes("power")?"is-warn":"is-danger",ge=J.signalQuality==="optimal"?"is-ok":J.signalQuality==="warning"?"is-warn":J.signalQuality==="critical"?"is-danger":"is-muted",z=String(J.adminStatus||"").toLowerCase()==="disabled",Se=parseFloat(String(J.rxPower||"").replace(/[^\d.-]/g,"")),X=Number.isFinite(Se)?Math.max(8,Math.min(100,Math.round((Se+32)/16*100))):J.signalQuality==="optimal"?90:J.signalQuality==="warning"?55:25,je=20,Pe=Math.max(1,Math.round(X/100*je)),L=J.signalQuality==="optimal"?"is-ok":J.signalQuality==="warning"?"is-warn":"is-danger",R=Array.from({length:je},(N,ae)=>`<span class="crm-signal-bar ${ae<Pe?`is-filled ${L}`:""}"></span>`).join("");ue.innerHTML=`
          <div class="crm-smartolt-head">
            <strong class="crm-smartolt-olt">${de(J.oltName||"OLT")} \xB7 ${de(J.board)}/${de(J.port)}:${de(J.onuId)}</strong>
            <span class="crm-rp-badge ${be}">${de(J.status)}</span>
          </div>
          <div class="crm-signal-meter-block">
            <div class="crm-signal-meter-head">
              <span class="crm-rp-kv-label">Se\xF1al \xD3ptica Rx</span>
              <span class="crm-signal-meter-val ${ge}">${de(J.rxPower)} \xB7 ${de(J.signalLabel)}</span>
            </div>
            <div class="crm-signal-bars" role="img" aria-label="Calidad de se\xF1al \xF3ptica ${X}%">
              ${R}
            </div>
          </div>
          <div class="crm-rp-kv-row" style="padding:2px 0;">
            <span class="crm-rp-kv-label">Serial ONU</span>
            <strong class="crm-rp-kv-val" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;">${de(J.sn||J.externalId)}</strong>
          </div>
          <div style="display:flex;gap:6px;margin-top:2px;">
            <button type="button" class="btn btn-secondary btn-sm js-smartolt-act" data-act="reboot" style="flex:1;justify-content:center;font-size:0.74rem;padding:6px 8px;">
              <i class="ri-restart-line"></i> Reiniciar
            </button>
            <button type="button" class="btn btn-secondary btn-sm js-smartolt-act" data-act="${z?"enable":"disable"}" style="flex:1;justify-content:center;font-size:0.74rem;padding:6px 8px;color:${z?"#059669":"#dc2626"};">
              <i class="${z?"ri-wifi-line":"ri-wifi-off-line"}"></i> ${z?"Reconectar":"Suspender"}
            </button>
          </div>
        `,ue.querySelectorAll(".js-smartolt-act").forEach(N=>{N.addEventListener("click",async()=>{let ae=N.dataset.act;if(!(ae==="disable"&&!window.confirm(`\xBFSuspender la ONU ${J.sn||J.externalId} en SmartOLT?`)))try{let Q=await i(`/api/smartolt/onu/${encodeURIComponent(J.externalId)}/${ae}`,{method:"POST"});C("SmartOLT",Q?.message||"Comando enviado.","success"),setTimeout(()=>{A(J.sn||J.externalId,!0)},1200)}catch(Q){C("Error SmartOLT",Q.message,"danger")}})})}catch{}};if(document.getElementById("btn-crm-smartolt-refresh")?.addEventListener("click",()=>{A("",!0)}),A(),S)if(!n?.id)S.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',D&&(D.textContent="0");else try{let v=await i(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),le=Array.isArray(v?.data)?v.data:[];D&&(D.textContent=String(le.length)),le.length===0?S.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':S.innerHTML=le.slice(0,12).map(me=>{let ke=String(me.status||"pending").toLowerCase(),J=ke==="paid"?"is-ok":ke==="overdue"?"is-danger":"is-warn",he=ke==="paid"?"Pagado":ke==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${de(me.period||me.invoiceNumber||`Recibo #${me.id}`)}</strong>
                      <div class="crm-rp-row-sub">${de(me.invoiceNumber||"")}${me.dueDate?` \xB7 Vence ${de(String(me.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${za(me.amount??me.total??0)}</div>
                      <span class="crm-rp-badge ${J}">${he}</span>
                    </div>
                  </div>
                `}).join("")}catch{S.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[v,le]=await Promise.all([i("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?i(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),ke=(Array.isArray(v?.tickets)?v.tickets:[]).filter(z=>Number(z.conversation_id)===Number(e.id)||n?.id&&Number(z.customer_id)===Number(n.id)),J=Array.isArray(le?.data)?le.data:[],he=n?.id?J.filter(z=>Number(z.customerId)===Number(n.id)||n.fullName&&String(z.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],be=[...ke.map(z=>({rawId:Number(z.id),isSupportTicket:!0,code:`TKT-${String(z.id).padStart(4,"0")}`,subject:z.subject||z.category||"Ticket de soporte",category:z.category||"Soporte T\xE9cnico",detail:z.description||"",status:String(z.status||"open"),priority:String(z.priority||"normal"),technician:String(z.assigned_technician||""),date:z.updated_at||z.created_at||""})),...he.map(z=>({rawId:Number(z.id),isSupportTicket:!1,code:z.orderCode||`ORD-${z.id}`,subject:z.title||z.type||"Orden t\xE9cnica",category:z.type||"Operaciones",detail:z.notes||z.address||"",status:String(z.status||"pending"),priority:String(z.priority||"normal"),technician:String(z.assignedTechnician||""),date:z.createdAt||""}))],ge=be.filter(z=>!["closed","resolved","completed","cancelled","rejected"].includes(z.status.toLowerCase())).length;pe&&(pe.textContent=be.length>0?`${be.length} (${ge} ab.)`:"0"),ne&&(ne.textContent=String(be.length)),U&&(be.length===0?U.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(U.innerHTML=be.map((z,Se)=>{let X=z.status.toLowerCase(),Pe=["closed","resolved","completed"].includes(X)?"is-ok":X==="urgent"||z.priority==="high"||z.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${de(z.code)} \xB7 ${de(z.subject)}</strong>
                    <span class="crm-rp-badge ${Pe}">${de(ft(z.status))}</span>
                  </div>
                  ${z.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${de(z.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${z.technician?`T\xE9cnico: <strong>${de(z.technician)}</strong> \xB7 `:""}${z.date?new Date(z.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${z.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${Se}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${X==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${X==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${X==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${X==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${X==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${Se}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),U.querySelectorAll(".js-crm-tkt-status").forEach(z=>{z.addEventListener("change",async()=>{let Se=Number(z.dataset.tktIdx),X=be[Se],je=z.value;if(!(!X||!X.isSupportTicket))try{await i(`/api/bot/tickets/${X.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:je})}),X.status=je,await f({id:X.rawId,code:X.code,subject:X.subject,category:X.category,priority:X.priority,status:je,customerName:n?.fullName||e.contact_name,assignedTechnician:X.technician,updatedAt:new Date().toISOString()}),C(`Ticket ${X.code} actualizado`,`Estado: ${ft(je)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(Pe){C("Error actualizando ticket",Pe.message,"danger")}})}),U.querySelectorAll(".js-crm-tkt-send-card").forEach(z=>{z.addEventListener("click",async()=>{let Se=Number(z.dataset.tktIdx),X=be[Se];if(X)try{await f({id:X.rawId,code:X.code,subject:X.subject,category:X.category,priority:X.priority,status:X.status,customerName:n?.fullName||e.contact_name,assignedTechnician:X.technician,updatedAt:new Date().toISOString()}),C("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${X.code} al chat.`,"success"),await a()}catch(je){C("Error enviando tarjeta",je.message,"danger")}})})))}catch{pe&&(pe.textContent="0"),U&&(U.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var rt=new Map,wt=[],Cn=0;async function Qa(t=!1){let e=Date.now();if(!t&&wt.length>0&&e-Cn<3e4)return wt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return wt=n,Cn=e,wt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(wt=i.data,Cn=e)}catch{}return wt}function tn(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function nn(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:wt;if(!n||n.length===0)return Qa(!1).catch(()=>{}),null;let o=[tn(t.contact_phone),tn(t.external_contact_id),tn(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let c=tn(s.phone);return c&&o.includes(c)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}function jn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),c=document.getElementById("chat-composer-input"),l=document.getElementById("btn-toggle-emoji-picker"),p=document.getElementById("btn-attach-media-file"),y=document.getElementById("btn-open-quick-replies-inline"),f=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let b=e||!i;c&&(c.disabled=b,c.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),l&&l.setAttribute("aria-disabled",b?"true":"false"),p&&p.setAttribute("aria-disabled",b?"true":"false"),y&&y.setAttribute("aria-disabled",b?"true":"false"),f&&(f.disabled=b)}function q(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function ht(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${x("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${x("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${x("refresh",11)}<span>Reintentar</span>
      </button>
    `:n==="sent"?`
      <span class="msg-checks check-sent" title="Enviado">
        <svg width="15" height="15" viewBox="0 0 16 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8.5L6.5 12L13 3.5"/>
        </svg>
      </span>
    `:n==="delivered"?`
      <span class="msg-checks check-delivered" title="Entregado">
        <svg width="18" height="15" viewBox="0 0 20 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 8.5L5.5 12L12 3.5"/>
          <path d="M7 8.5L10.5 12L17 3.5"/>
        </svg>
      </span>
    `:`
    <span class="msg-checks check-read" title="Visto / Le\xEDdo">
      <svg width="18" height="15" viewBox="0 0 20 15" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 8.5L5.5 12L12 3.5"/>
        <path d="M7 8.5L10.5 12L17 3.5"/>
      </svg>
    </span>
  `}function Hn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${x("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${x("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function Et(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Gi(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function qt(t,e,n="",o=""){let i=Gi(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function an(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function Fa(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function Pn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Pt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Ji(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function Ki(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Xa(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,c=t.detail||a;return{pct:o,detail:c,title:s}}function Qi(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=Xa(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Nt=new Map;function Ya(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function In(t){return t?q(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function _n(t){let e=Ya(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Nt.get(n);if(a){let s=a.title||o,c=a.description||"",l=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${l?`<div class="wa-link-preview-img-box"><img src="${l}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${q(s)}</strong>
          ${c?`<p class="wa-link-preview-desc">${q(c)}</p>`:""}
          <span class="wa-link-preview-domain">${x("link",11)} ${q(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${q(o)}</strong>
        <span class="wa-link-preview-domain">${x("link",11)} ${q(o)}</span>
      </div>
    </a>
  `}async function Xi(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Nt.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(p=>p.json()),o&&!o.error&&Nt.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",c=o.image||"",l=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${c?`<div class="wa-link-preview-img-box"><img src="${c}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${l}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${l}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${q(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${q(s)}</p>`:""}
          <span class="wa-link-preview-domain">${x("link",11)} ${q(o.domain||i)}</span>
        </div>
      `}catch{}})}function Wa(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Yi(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${q(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${q(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${q(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${x("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${x("play",16)}
        </button>
        <div class="wa-audio-content">
          <div class="wa-audio-track-wrapper js-wa-audio-track">
            <div class="wa-audio-waveform-bars">
              ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(i=>`<span class="wa-wave-bar" style="height:${i}%;"></span>`).join("")}
            </div>
            <div class="wa-audio-scrubber-track">
              <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
            </div>
          </div>
          <div class="wa-audio-meta-row">
            <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad de reproducci\xF3n (1x, 1.5x, 2x)">1x</button>
              <span class="wa-audio-mic-indicator" title="Nota de voz">${x("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${q(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${x("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${q(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${q(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${x("download",15)}
        </a>
      </div>
    </div>
  `}function Za(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(r=>r&&r.platform==="whatsapp"),s=a[0]||null,c=a[1]||null,l=t.channelFilter==="all"?"whatsapp":t.channelFilter,p=r=>{if(!r)return"";let j=i.find(S=>S.id===r);if(!j)return"";let M=String(j.display_name||j.name||"").trim(),V=String(j.phone_number||"").trim();return M||(V?`\xB7\xB7\xB7${V.slice(-4)}`:r.slice(0,8))},_chConvs=t.conversations.filter(r=>{if(l==="whatsapp"){if(r.channel!=="whatsapp"||c&&(r.octuvia_account_id||"")===c.id||t.accountFilter&&(r.octuvia_account_id||"")!==t.accountFilter)return!1}else if(l==="whatsapp2"){if(r.channel!=="whatsapp"||!c||(r.octuvia_account_id||"")!==c.id)return!1}else if(r.channel!==l)return!1;return!0}),_stCounts={active:_chConvs.filter(r=>!(r.status==="archived"||r.status==="closed"||r.is_archived)).length,unread:_chConvs.filter(r=>!(r.status==="archived"||r.status==="closed"||r.is_archived)&&Number(r.unread_count||0)>0).length,unassigned:_chConvs.filter(r=>!(r.status==="archived"||r.status==="closed"||r.is_archived)&&!r.assigned_agent_id&&!r.assigned_to).length,archived:_chConvs.filter(r=>r.status==="archived"||r.status==="closed"||r.is_archived).length},_stF=t.statusFilter||"active",y=_chConvs.filter(r=>{let _isA=r.status==="archived"||r.status==="closed"||!!r.is_archived;if(_stF==="archived"){if(!_isA)return!1}else{if(_isA)return!1;if(_stF==="unread"&&Number(r.unread_count||0)<=0)return!1;if(_stF==="unassigned"&&(r.assigned_agent_id||r.assigned_to))return!1}if(t.tagFilter&&t.tagFilter!=="all"){let j=Et(r.tags_json),M=r.tag&&r.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!j.some(V=>V.toLowerCase()===t.tagFilter.toLowerCase())&&!M)return!1}if(t.searchQuery.trim()){let j=t.searchQuery.toLowerCase(),M=Et(r.tags_json).join(" ").toLowerCase();return r.contact_name.toLowerCase().includes(j)||r.contact_handle.toLowerCase().includes(j)||r.last_message_text.toLowerCase().includes(j)||M.includes(j)}return!0}),f=t.selectedConversationId!==null&&y.find(r=>r.id===t.selectedConversationId)||null,b=f?t.messages.filter(r=>r.conversation_id===f.id):[],w=f?t.notes.filter(r=>r.conversation_id===f.id):[],g=f?Et(f.tags_json):[],m=f?.assigned_user_id&&t.users.find(r=>r.id===f.assigned_user_id)||null,k=y.map(r=>{let j=f?.id===r.id,M=dn(r.contact_name,"WA"),V=Et(r.tags_json),S=V.slice(0,2),D=Math.max(0,V.length-2),U=r.assigned_user_id?t.users.find(pe=>pe.id===r.assigned_user_id):null,ne=a.length>1&&r.channel==="whatsapp"&&r.octuvia_account_id?p(r.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${j?"active":""} js-select-conv" data-conv-id="${r.id}">
          <div class="conv-avatar" style="background:${r.avatar_color};">
            ${r.avatar_url?`<img src="${q(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${M||"WA"}</span>`}
            <span class="conv-channel-badge ch-${r.channel}" title="${Ki(r.channel)}">
              ${Qe(r.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${r.contact_name}</span>
                ${ne?`<span class="conv-line-badge" title="L\xEDnea: ${q(ne)}">${q(ne)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${r.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${r.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${S.length>0?S.map(pe=>qt(pe,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${r.contact_handle}</span>`}
                ${D>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${D}</span>`:""}
                ${U?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${U.full_name}">\u2022 ${U.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${r.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${r.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),I=(r,j)=>{let M=r.sender_type==="contact",V=r.sender_type==="chatbot"||r.sender_type==="bot",S=j===b.length-1,D=r.media_type==="audio",U=r.media_type==="sticker"||!!r.media_url?.includes("sticker"),ne=r.media_type==="image"&&!U,pe=r.media_type==="video",ie=!!(r.reply_to_body||r.reply_to_media_url),ue=r.reply_to_media_type==="image"||!!r.reply_to_media_url,A=ie?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${r.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${q(r.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${ue?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${x("image",12)} Foto</span> `:""}
                ${q(r.reply_to_body||(ue?"Foto":""))}
              </div>
            </div>
            ${r.reply_to_media_url&&ue?`
              <div class="chat-quoted-thumb-box">
                <img src="${r.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",le=r.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",ke=!!r.is_forwarded?`<div class="chat-msg-forwarded-label">${x("cornerUpRight",11)} <span>Reenviado</span></div>`:"",J=Array.isArray(r.reactions_json)?r.reactions_json:[],be=`
        ${J.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(J.reduce((Q,oe)=>(Q[oe.emoji]=(Q[oe.emoji]||0)+1,Q),{})).map(([Q,oe])=>`<span class="msg-reaction-chip">${q(Q)}${oe>1?`<small>${oe}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${r.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${x("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${r.id}"
            data-sender="${q(r.sender_name)}"
            data-body="${q(r.body||(r.media_type==="image"?"Foto":r.media_type?`[${r.media_type}]`:""))}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            title="Responder"
          >
            ${x("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${r.id}"
            data-sender="${q(r.sender_name)}"
            data-body="${q(r.body||"")}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            data-media-filename="${q(r.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${x("cornerUpRight",13)}
          </button>
        </div>
      `;if(D){let Q=r.media_url||"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-audio-msg-row ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${Q}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${S?"latest-target":""} ${M?"incoming":"outgoing"}" data-audio-src="${Q}">
              ${ke}
              ${A}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${x("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(oe=>`<span class="wa-wave-bar" style="height:${oe}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${x("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${r.time_label}</span>
                      ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${M?"":ht(r.delivery_status,r.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${be}
            </div>
          </div>
        `}if(U){let Q=r.media_url||"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-sticker-msg-row ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${Q}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${S?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ke}
              ${A}
              <div class="wa-sticker-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Q}" data-media-title="Sticker de ${q(r.sender_name)}">
                ${Q?`<img src="${Q}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Hn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${M?"":ht(r.delivery_status,r.id)}
                </span>
              </div>
              ${be}
            </div>
          </div>
        `}let ge=r.metadata_json&&r.metadata_json.widget_type==="ticket"?r.metadata_json:null;if(ge){let Q=String(ge.ticket_id||""),oe=String(ge.ticket_code||`TKT-${Q.padStart(4,"0")}`),fe=String(ge.ticket_status||"open").toLowerCase(),Oe=String(ge.ticket_subject||"Soporte T\xE9cnico"),Xe=String(ge.ticket_category||"Soporte T\xE9cnico"),Ve=String(ge.ticket_priority||"normal").toLowerCase(),Ze=String(ge.ticket_technician||""),O=String(ge.ticket_customer||f.contact_name||""),F=String(ge.ticket_description||""),W=fe==="resolved"||fe==="closed"?3:fe==="in_progress"||fe==="on_the_way"?2:1,B=fe==="resolved"?"#10b981":fe==="in_progress"?"#f59e0b":fe==="on_the_way"?"#8b5cf6":fe==="closed"?"#64748b":"#3b82f6",G=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} ${G} ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="${q(r.body||oe)}" data-media-type="image" data-media-url="${q(r.media_url||"")}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="inchat-ticket-widget" data-ticket-id="${q(Q)}" data-ticket-code="${q(oe)}" data-ticket-category="${q(Xe)}" data-ticket-customer="${q(O)}" data-ticket-desc="${q(F)}" style="--tkt-accent:${B};">
              <div class="inchat-tkt-head">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                  <span class="inchat-tkt-ico"><i class="ri-ticket-2-line"></i></span>
                  <div style="min-width:0;">
                    <div class="inchat-tkt-code">#${q(oe)}</div>
                    <div class="inchat-tkt-cat">${q(Xe)}</div>
                  </div>
                </div>
                <span class="inchat-tkt-status-pill">${q(ft(fe))}</span>
              </div>

              <div class="inchat-tkt-progress" aria-label="Progreso del ticket">
                <span class="inchat-tkt-step ${W>=1?"done":""}">Recibido</span>
                <span class="inchat-tkt-line ${W>=2?"done":""}"></span>
                <span class="inchat-tkt-step ${W>=2?"done":""}">En atenci\xF3n</span>
                <span class="inchat-tkt-line ${W>=3?"done":""}"></span>
                <span class="inchat-tkt-step ${W>=3?"done":""}">Resuelto</span>
              </div>

              <div class="inchat-tkt-body">
                <div class="inchat-tkt-subject">${q(Oe)}</div>
                <div class="inchat-tkt-meta">
                  <span><i class="ri-user-settings-line"></i> ${q(Ze||"Sin t\xE9cnico")}</span>
                  <span><i class="ri-flag-line"></i> ${q(Ve)}</span>
                </div>

                <!-- Controles editables en vivo dentro del chat -->
                <div class="inchat-tkt-controls">
                  <select class="form-control js-inchat-tkt-status" title="Cambiar estado y notificar al cliente">
                    <option value="open" ${fe==="open"?"selected":""}>Abierto</option>
                    <option value="in_progress" ${fe==="in_progress"?"selected":""}>En proceso</option>
                    <option value="on_the_way" ${fe==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                    <option value="resolved" ${fe==="resolved"?"selected":""}>Resuelto</option>
                    <option value="closed" ${fe==="closed"?"selected":""}>Cerrado</option>
                  </select>
                  <button type="button" class="inchat-tkt-btn js-inchat-tkt-edit-toggle" title="Editar ticket dentro del chat">
                    <i class="ri-edit-line"></i> Editar
                  </button>
                  ${r.media_url?`<button type="button" class="inchat-tkt-btn js-open-media-lightbox" data-media-type="image" data-media-url="${q(r.media_url)}" data-media-title="Tarjeta Reels #${q(oe)}" title="Ver tarjeta Reels enviada al cliente">
                           <i class="ri-smartphone-line"></i> Reels
                         </button>`:""}
                </div>

                <!-- Formulario inline de edici\xF3n dentro de la burbuja -->
                <div class="inchat-tkt-edit-box" style="display:none;">
                  <input type="text" class="form-control js-inchat-edit-subject" value="${q(Oe)}" placeholder="Asunto del ticket" />
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input type="text" class="form-control js-inchat-edit-tech" value="${q(Ze)}" placeholder="T\xE9cnico asignado" />
                    <select class="form-control js-inchat-edit-priority">
                      <option value="low" ${Ve==="low"?"selected":""}>Baja</option>
                      <option value="normal" ${Ve==="normal"?"selected":""}>Normal</option>
                      <option value="high" ${Ve==="high"?"selected":""}>Alta</option>
                      <option value="urgent" ${Ve==="urgent"?"selected":""}>Urgente</option>
                    </select>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm js-inchat-tkt-save" style="width:100%;justify-content:center;">
                    <i class="ri-send-plane-2-line"></i> Guardar y enviar tarjeta actualizada
                  </button>
                </div>
              </div>

              <div class="inchat-tkt-foot">
                <span>Ticket enviado como tarjeta Reels 9:16</span>
                <span class="inchat-tkt-time">${r.time_label} ${M?"":ht(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}let z=r.metadata_json?.location,Se=!z&&typeof r.body=="string"?r.body.match(/Ubicaci[oó]n:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i):null,X=z&&z.latitude!==void 0&&z.longitude!==void 0?{lat:Number(z.latitude),lng:Number(z.longitude),name:String(z.name||"Ubicaci\xF3n compartida"),address:String(z.address||"")}:Se?{lat:Number(Se[1]),lng:Number(Se[2]),name:"Ubicaci\xF3n compartida",address:""}:null;if(X&&Number.isFinite(X.lat)&&Number.isFinite(X.lng)){let Q=X.lat.toFixed(5),oe=X.lng.toFixed(5),fe=16,Oe=Math.pow(2,fe),Xe=Math.floor((X.lng+180)/360*Oe),Ve=X.lat*Math.PI/180,Ze=Math.floor((1-Math.log(Math.tan(Ve)+1/Math.cos(Ve))/Math.PI)/2*Oe),O=`https://basemaps.cartocdn.com/rastertiles/voyager/${fe}/${Xe}/${Ze}@2x.png`,F=`https://www.google.com/maps?q=${Q},${oe}`,W=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} ${W} ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="${q(`\u{1F4CD} ${X.name}: ${Q}, ${oe}`)}" data-media-type="none" data-media-url="" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="ios-location-card">
              <a href="${F}" target="_blank" rel="noopener noreferrer" class="ios-loc-map-wrap" title="Abrir ubicaci\xF3n en Google Maps">
                <img class="ios-loc-tile-img" src="${O}" alt="Mapa de ubicaci\xF3n" loading="lazy" referrerpolicy="no-referrer" />
                <span class="ios-loc-glass-badge"><i class="ri-map-pin-2-fill"></i> Mapa</span>
                <span class="ios-loc-center-pin" aria-hidden="true"><i class="ri-map-pin-2-fill"></i></span>
              </a>
              <div class="ios-loc-body">
                <div class="ios-loc-title">${q(X.name)}</div>
                ${X.address?`<div class="ios-loc-addr">${q(X.address)}</div>`:""}
                <div class="ios-loc-coords">${Q}, ${oe}</div>
                <div class="ios-loc-actions">
                  <a href="${F}" target="_blank" rel="noopener noreferrer" class="ios-loc-btn is-primary">
                    <i class="ri-navigation-line"></i> Abrir en Maps
                  </a>
                  <button type="button" class="ios-loc-btn js-copy-loc-coords" data-coords="${Q}, ${oe}">
                    <i class="ri-file-copy-line"></i> Copiar
                  </button>
                </div>
              </div>
              <div class="ios-loc-foot">
                <span>${Wa(r.delivery_via)}</span>
                <span class="ios-loc-time">${r.time_label} ${M?"":ht(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}if(ne){let Q=r.media_url||"",oe=r.body&&!r.body.startsWith("[Foto")&&r.body!=="[Foto enviada]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-image-msg-row ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="${q(oe||"Foto")}" data-media-type="image" data-media-url="${Q}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${S?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ke}
              ${A}
              <div class="wa-image-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Q}" data-media-title="${q(r.media_filename||"Foto de WhatsApp")}">
                ${Q?`<img src="${Q}" alt="${q(r.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Hn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${M?"":ht(r.delivery_status,r.id)}
                </div>
              </div>
              ${oe?`<div class="wa-image-caption-text">${In(oe)}</div>`:""}
              ${oe?_n(oe):""}
              ${be}
            </div>
          </div>
        `}if(pe){let Q=r.media_url||"",oe=r.body&&!r.body.startsWith("[Video")&&r.body!=="[Video enviado]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-video-msg-row ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="${q(oe||"Video")}" data-media-type="video" data-media-url="${Q}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${S?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ke}
              ${A}
              <div class="wa-video-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${Q}" data-media-title="${q(r.media_filename||"Video de WhatsApp")}">
                <video src="${Q}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${x("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${M?"":ht(r.delivery_status,r.id)}
                </div>
              </div>
              ${oe?`<div class="wa-video-caption-text">${In(oe)}</div>`:""}
              ${oe?_n(oe):""}
              ${be}
            </div>
          </div>
        `}let je=r.body&&r.body!=="[Audio enviado]"?r.body:"",Pe=je?_n(je):"",L=j>0?b[j-1]:null,R=!!L&&L.sender_type===r.sender_type&&L.sender_name===r.sender_name,N=!M&&!V&&r.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(r.sender_name||"")?"T\xFA":r.sender_name,ae=r.id===t.lastSentMessageId?"is-just-sent":"";return`
        <div class="chat-msg-row ${M?"incoming":"outgoing"} ${V?"is-chatbot":""} ${R?"is-grouped":""} ${ae} ${le}" data-id="${r.id}" data-sender="${q(r.sender_name)}" data-body="${q(je)}" data-media-type="${r.media_type||"none"}" data-media-url="${r.media_url||""}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
          <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${S?"latest-target":""}">
            ${ke}
            ${!R||V||r.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${V?x("bot",12):r.sender_type==="broadcast"?x("megaphone",12):""}
                      <span>${q(N)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Wa(r.delivery_via)}</span>
                  </div>`:""}
            ${A}
            ${Yi(r)}
            ${r.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':je?`<div class="chat-msg-text">${In(je)}</div>`:""}
            ${r.is_deleted?"":Pe}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${r.time_label}</span>
              ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${M?"":ht(r.delivery_status,r.id)}
            </div>
            ${be}
          </div>
        </div>
      `},_="",H=b.map((r,j)=>{let M="",V=r.created_at?new Date(r.created_at):null;if(V&&!Number.isNaN(V.getTime())){let S=ta(V);S!==_&&(_=S,M=`<div class="chat-date-separator" role="separator"><span>${ea(V)}</span></div>`)}return M+I(r,j)}).join("");return`
    <div class="inbox-workspace-100vh">
      ${typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner")?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${x("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${x("close",13)}</button>
          </div>
        </div>
      `:""}

      ${Qi(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"whatsapp",label:s?`WhatsApp 1 \xB7 ${p(s.id)}`:"WhatsApp 1",badge:"1"},{id:"whatsapp2",label:c?`WhatsApp 2 \xB7 ${p(c.id)}`:"WhatsApp 2 (Sin vincular)",badge:"2"},{id:"facebook",label:"Messenger",badge:""},{id:"instagram",label:"Instagram",badge:""},{id:"tiktok",label:"TikTok",badge:""}].map(r=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${l===r.id?"active":""} js-filter-channel"
                    data-channel="${r.id}"
                    title="${q(r.label)}"
                    aria-label="${q(r.label)}"
                  >
                    <span class="channel-icon-wrap">
                      ${Qe(r.id,17)}
                      ${r.badge?`<span class="channel-slot-badge">${r.badge}</span>`:""}
                    </span>
                  </button>
                `).join("")}
            </div>

            <!-- Pestañas de Estado: Activos | Sin leer | Sin asignar | Archivados -->
            <div class="inbox-status-tabs" role="tablist" aria-label="Filtrar por estado de conversación">
              ${[{id:"active",label:"Activos",cnt:_stCounts.active},{id:"unread",label:"Sin leer",cnt:_stCounts.unread},{id:"unassigned",label:"Sin asignar",cnt:_stCounts.unassigned},{id:"archived",label:"Archivados",cnt:_stCounts.archived}].map(st=>`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${_stF===st.id?"true":"false"}"
                  class="inbox-status-tab ${_stF===st.id?"active":""}"
                  onclick="window.TurboOmnichannel?.setStatusFilter?.('${st.id}')"
                >
                  <span>${st.label}</span>
                  ${st.cnt>0?`<span class="inbox-status-cnt">${st.cnt}</span>`:""}
                </button>
              `).join("")}
            </div>

            ${a.length>2&&l==="whatsapp"?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(r=>{let j=p(r.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===r.id?"active":""} js-filter-account" data-account-id="${q(r.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${q(j)}</span>
                        </button>`}).join("")}
                  </div>`:""}

            <!-- Etiquetas en UNA sola l\xEDnea scrollable + Bot\xF3n redondo para desplegar buscador -->
            <div class="inbox-tags-search-row">
              <div class="inbox-tags-single-line" role="tablist" aria-label="Filtrar por etiquetas">
                <button
                  type="button"
                  class="tag-pill-minimal interactive ${!t.tagFilter||t.tagFilter==="all"?"active-filter":""} js-filter-tag"
                  data-tag=""
                  style="--tag-color:var(--widget-accent);"
                >
                  <span>Todas (${t.conversations.length})</span>
                </button>
                ${t.tags.map(r=>qt(r.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===r.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${r.name}" role="button" tabindex="0"`)).join("")}
              </div>

              <button
                type="button"
                id="btn-toggle-inbox-search"
                class="inbox-round-search-btn ${t.searchOpen||t.searchQuery?"is-open":""}"
                title="${t.searchOpen||t.searchQuery?"Cerrar buscador":"Buscar chats"}"
                aria-label="${t.searchOpen||t.searchQuery?"Cerrar buscador":"Buscar chats"}"
                aria-expanded="${t.searchOpen||t.searchQuery?"true":"false"}"
              >
                <i class="${t.searchOpen||t.searchQuery?"ri-close-line":"ri-search-line"}"></i>
              </button>
            </div>

            <!-- Buscador desplegable con animaci\xF3n -->
            <div id="inbox-search-collapse" class="inbox-search-collapse ${t.searchOpen||t.searchQuery?"is-open":""}">
              <div class="inbox-search-collapse-inner">
                <div class="inbox-search-field-wrap">
                  <i class="ri-search-line inbox-search-field-ico" aria-hidden="true"></i>
                  <input
                    type="search"
                    id="inbox-search-input"
                    class="form-control inbox-search-input"
                    placeholder="Buscar contacto, n\xFAmero, mensaje o etiqueta..."
                    value="${q(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${k||(l==="facebook"?o.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${Qe("facebook",22)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${o.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${x("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${Qe("facebook",22)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:l==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${Qe("instagram",22)}</span>
                      <strong>${o.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${o.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${o.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${x("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${x("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:l==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${Qe("tiktok",22)}</span>
                      <strong>${o.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${o.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${o.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${x("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:l==="whatsapp2"?c?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Qe("whatsapp2",22)}</span>
                      <strong>WhatsApp 2 activo</strong>
                      <p>Cuenta vinculada: ${q(p(c.id)||c.phone_number||"L\xEDnea 2")}. Los mensajes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${x("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${x("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${Qe("whatsapp2",22)}</span>
                        <strong>WhatsApp 2 sin vincular</strong>
                        <p>Agrega una segunda cuenta o l\xEDnea de WhatsApp en Conexiones para gestionar dos n\xFAmeros independientes.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Configurar WhatsApp 2</span>
                        </button>
                      </div>
                    `:l==="whatsapp"?o.wa_qr_status!=="connected"&&!s?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${Qe("whatsapp",22)}</span>
                        <strong>WhatsApp 1 no vinculado</strong>
                        <p>Escanea el c\xF3digo QR o vincula tu l\xEDnea en Conexiones para activar WhatsApp.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Qe("whatsapp",22)}</span>
                      <strong>WhatsApp 1 activo</strong>
                      <p>N\xFAmero vinculado: ${q(o.wa_qr_phone||(s?p(s.id):"WhatsApp"))}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${x("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${x("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${x("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${x("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${x("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${f?`
            <!-- Cuerpo dividido: Columna principal de Chat (Cabecera + Mensajes + Compositor) + Panel CRM Derecho -->
            <div class="chat-body-split">
              <div class="chat-main-column" id="chat-main-column">
                <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.6rem;min-width:0;flex:1;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${x("arrowLeft",18)}
                </button>
                <div class="chat-contact-identity-trigger" onclick="document.getElementById('btn-toggle-side-drawer-customer')?.click()" title="Ver perfil y buscar en el chat" style="display:flex;align-items:center;gap:0.6rem;min-width:0;cursor:pointer;padding:3px 8px 3px 3px;border-radius:9999px;transition:background-color 140ms ease;">
                  <div class="conv-avatar" style="background:${f.avatar_color};width:38px;height:38px;font-size:0.84rem;flex-shrink:0;">
                    ${f.avatar_url?`<img src="${q(f.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${dn(f.contact_name,"WA")}</span>`}
                    <span class="conv-channel-badge ch-${f.channel}">
                      ${x(Ji(f.channel),10)}
                    </span>
                  </div>
                  <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:nowrap;">
                      <strong style="font-size:0.93rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f.contact_name}</strong>
                      <span class="chat-contact-handle-desktop" style="font-size:0.74rem;color:var(--text-muted);white-space:nowrap;">${f.contact_handle}</span>
                      ${m?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                              <span class="tag-dot"></span>
                              <span>${m.full_name.split(" ")[0]}</span>
                            </span>`:""}
                    </div>
                    <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.12rem;">
                      ${g.length>0?g.map(r=>qt(r,t.tags)).join(""):'<span style="font-size:0.7rem;color:var(--text-muted);">Toca para ver perfil y buscar</span>'}
                    </div>
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-circle-btn ${(rt.get(f.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${f.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${rt.get(f.id)||"bot"}"
                  title="${(rt.get(f.id)||"bot")==="bot"?"Bot activo — clic para cambiar a Humano":"Modo Humano — clic para activar Bot"}"
                  aria-label="Activar o desactivar Bot"
                >
                  ${x("bot",18)}
                  <span class="chat-bot-status-dot" aria-hidden="true"></span>
                  <span style="display:none;" id="conv-bot-mode-label">${rt.get(f.id)==="human"?"Humano":rt.get(f.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  id="btn-toggle-chat-search"
                  style="display:none !important;"
                  aria-hidden="true"
                ></button>
                <button
                  type="button"
                  class="chat-header-action-btn chat-crm-circle-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Notas y Buscar)"
                  aria-label="Panel CRM del cliente"
                >
                  ${x("user",17)}
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let r=nn(f);if(!r)return"";let j=r.status==="suspended",M=Number(r.balance||0),V=S=>typeof window.formatCurrency=="function"?window.formatCurrency(S):`S/ ${Number(S||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${j?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${j?"#ef4444":"#10b981"};">
                      ${j?"Suspendido":r.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${q(r.customerCode||"CLI")}</strong>
                    <span>\xB7 ${q(r.serviceName||r.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${M>0?"#f59e0b":"var(--text-muted)"};font-weight:${M>0?"700":"500"};">\xB7 Saldo: ${V(M)}</span>
                    ${r.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${q(r.napCode)}</span>`:""}
                    ${r.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${q(r.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${r.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${f.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${f.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${q(f.pinned_message_body||"Mensaje fijado")}</span>
                <button type="button" class="btn-icon-ghost" id="btn-unpin-conv-msg" title="Desfijar mensaje" style="width:26px;height:26px;">
                  <i class="ri-close-line"></i>
                </button>
              </div>
            `:""}

            <!-- Dropzone Overlay para Arrastrar y Soltar Archivos (Fotos, Videos, Audios, Docs) -->
                <div class="chat-dropzone-overlay" id="chat-dropzone-overlay" style="display:none;">
                  <div class="chat-dropzone-inner">
                    ${x("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${x("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${q(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${x("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${x("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${x("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${b.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${x("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${H}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${x("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${x("plus",11)}
                        <span>Gestionar / Crear</span>
                      </button>
                    </div>
                    <div class="slash-command-list" id="slash-command-list"></div>
                  </div>

                  ${t.replyingTo?`
                    <div class="chat-reply-preview-bar">
                      ${t.replyingTo.media_url&&(t.replyingTo.media_type==="image"||!t.replyingTo.media_type||t.replyingTo.media_type==="none")?`
                        <div class="chat-reply-preview-thumb">
                          <img src="${t.replyingTo.media_url}" alt="Foto citada" />
                        </div>
                      `:""}
                      <div class="chat-reply-preview-content">
                        <div class="chat-reply-preview-sender">
                          ${x("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${q(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${x("image",12)} Foto:</span> `:""}${q(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${x("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${x(Pn(t.pendingAttachment.media_type),12)}
                          <span>${Pt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${x("close",13)}
                        <span>Quitar</span>
                      </button>
                    </div>
                  `:""}

                  <!-- Barra Flotante de Vista Previa Open Graph en el Compositor (Estilo WhatsApp) -->
                  <div id="composer-link-preview-box" class="composer-link-preview-box" style="display:none;"></div>

                  <!-- Popover Selector de Emojis (emoji-picker-element) y Stickers -->
                  <div id="chat-emoji-picker-popover" class="chat-emoji-picker-popover" style="display:none;" role="dialog" aria-label="Selector de emojis y stickers">
                    <input type="file" id="chat-sticker-file-input" accept="image/webp,image/png,image/jpeg,image/gif" style="display:none;" />
                    <div class="chat-emoji-tabs" role="tablist">
                      <button type="button" class="chat-emoji-tab active" data-emoji-cat="emojis" role="tab" aria-selected="true">
                        <i class="ri-emotion-happy-line"></i> Emojis
                      </button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="stickers" role="tab" aria-selected="false">
                        <i class="ri-sticker-line"></i> Stickers
                      </button>
                    </div>
                    <div id="chat-emoji-lib-host" class="chat-emoji-lib-host"></div>
                    <div class="chat-sticker-panel" id="chat-sticker-panel" style="display:none;"></div>
                  </div>

                  <!-- Submen\xFA flotante de adjuntos y herramientas (Galer\xEDa, C\xE1mara, Ubicaci\xF3n, Documentos, Respuestas r\xE1pidas) -->
                  <div id="chat-attach-submenu" class="chat-attach-submenu" style="display:none;" role="menu" aria-label="Opciones de adjunto y mensajes r\xE1pidos">
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-gallery" role="menuitem">
                      <span class="chat-sub-ico is-gallery"><i class="ri-image-2-line"></i></span>
                      <span class="chat-sub-txt"><strong>Galer\xEDa</strong><small>Fotos y videos</small></span>
                    </button>
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-camera" role="menuitem">
                      <span class="chat-sub-ico is-camera"><i class="ri-camera-line"></i></span>
                      <span class="chat-sub-txt"><strong>C\xE1mara</strong><small>Tomar foto ahora</small></span>
                    </button>
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-location" role="menuitem">
                      <span class="chat-sub-ico is-location"><i class="ri-map-pin-2-line"></i></span>
                      <span class="chat-sub-txt"><strong>Ubicaci\xF3n</strong><small>GPS o coordenadas</small></span>
                    </button>
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-document" role="menuitem">
                      <span class="chat-sub-ico is-doc"><i class="ri-file-text-line"></i></span>
                      <span class="chat-sub-txt"><strong>Documentos</strong><small>PDF, Word, Excel, ZIP</small></span>
                    </button>
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-quick-replies" role="menuitem">
                      <span class="chat-sub-ico is-qr"><i class="ri-flashlight-line"></i></span>
                      <span class="chat-sub-txt"><strong>Respuestas r\xE1pidas</strong><small>Atajos guardados (/)</small></span>
                    </button>
                    <button type="button" class="chat-attach-submenu-item" id="btn-sub-octuvia-rich" role="menuitem">
                      <span class="chat-sub-ico is-rich"><i class="ri-sparkling-2-line"></i></span>
                      <span class="chat-sub-txt"><strong>Plantillas y Botones</strong><small>Interactivos Octuvia</small></span>
                    </button>
                  </div>

                  ${(()=>{let j=(f?rt.get(f.id)||"bot":"human")==="bot",M=!n||j?"disabled":"",V=!n||j?'aria-disabled="true"':'aria-disabled="false"',S=j?"Bot activo \u2014 cambia a Humano para escribir...":"Escribe tu mensaje aqu\xED...";return`
                  <!-- Aviso de bloqueo cuando el Bot IA est\xE1 activo -->
                  <div id="chat-bot-lock-banner" class="chat-bot-lock-banner" style="display:${j?"flex":"none"};" role="status">
                    <div class="chat-bot-lock-left">
                      <span class="chat-bot-lock-ico" aria-hidden="true"><i class="ri-robot-2-line"></i></span>
                      <div class="chat-bot-lock-copy">
                        <strong><i class="ri-lock-2-line"></i> Bot IA activo en este chat</strong>
                        <span>El asistente est\xE1 respondiendo autom\xE1ticamente. Toma el control para escribir.</span>
                      </div>
                    </div>
                    <button type="button" id="btn-bot-banner-takeover" class="chat-bot-takeover-btn">
                      <i class="ri-user-voice-line"></i>
                      <span>Cambiar a Humano</span>
                    </button>
                  </div>

                  <form id="chat-composer-form" class="chat-composer-form ${j?"is-bot-locked":""}" style="${j?"display:none;":""}">
                    <input type="file" id="chat-direct-file-input" accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip" style="display:none;" />
                    <input type="file" id="chat-gallery-file-input" accept="image/*,video/*" style="display:none;" />
                    <input type="file" id="chat-camera-file-input" accept="image/*" capture="environment" style="display:none;" />
                    <input type="file" id="chat-document-file-input" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt,.zip,.rar,application/pdf" style="display:none;" />

                    <!-- Compositor estructurado tipo tarjeta editorial (textarea arriba + barra de herramientas abajo) -->
                    <div class="chat-composer-pill chat-composer-card">
                      <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                        Escribir mensaje para ${f.contact_name}
                      </label>
                      <textarea
                        id="chat-composer-input"
                        class="chat-composer-textarea"
                        rows="1"
                        enterkeyhint="send"
                        placeholder="${S}"
                        ${M}
                      ></textarea>

                      <div class="chat-composer-toolbar">
                        <div class="chat-composer-tools-left">
                          <button
                            type="button"
                            class="chat-pill-icon-btn chat-pill-attach-trigger"
                            id="btn-attach-media-file"
                            title="Galer\xEDa, C\xE1mara, Ubicaci\xF3n, Documentos y Respuestas r\xE1pidas"
                            aria-label="Abrir men\xFA de adjuntos"
                            aria-expanded="false"
                            aria-controls="chat-attach-submenu"
                            ${V}
                          >
                            <i class="ri-add-line"></i>
                          </button>

                          <button
                            type="button"
                            class="chat-pill-icon-btn"
                            id="btn-toggle-emoji-picker"
                            title="Emojis y stickers"
                            aria-label="Emojis y stickers"
                            aria-expanded="false"
                            aria-controls="chat-emoji-picker-popover"
                            ${V}
                          >
                            <i class="ri-emotion-happy-line"></i>
                          </button>

                          <button
                            type="button"
                            class="chat-composer-qr-pill chat-pill-qr-desktop"
                            id="btn-open-quick-replies-inline"
                            title="Respuestas r\xE1pidas (/)"
                            aria-label="Respuestas r\xE1pidas"
                            ${V}
                          >
                            <i class="ri-flashlight-fill"></i>
                            <span>Respuestas</span>
                          </button>
                        </div>

                        <div class="chat-composer-tools-right">
                          <span class="chat-composer-hint" aria-hidden="true">Enter para enviar</span>
                          <button
                            type="submit"
                            class="chat-action-btn ${t.pendingAttachment?"is-send":"is-mic"}"
                            id="btn-chat-action"
                            title="${t.pendingAttachment?"Enviar mensaje":"Grabar nota de voz"}"
                            ${M}
                          >
                            <span class="chat-action-icon-send" style="display:${t.pendingAttachment?"inline-flex":"none"};">
                              <span class="chat-send-label">Enviar</span>
                              <i class="ri-arrow-up-line"></i>
                            </span>
                            <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                              ${x("mic",17)}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let r=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||r&&!t.crmPanelClosedByUser))return"";let M=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),V=nn(f),S=t.notes.filter(D=>D.conversation_id===f.id);return Da({conv:f,customer:V,activeTab:M,tags:t.tags,notes:S,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${Qe(l,24)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${l==="facebook"?"Facebook Messenger":l==="instagram"?"Instagram Direct":l==="tiktok"?"TikTok Business":l==="whatsapp2"?c?`WhatsApp 2 \xB7 ${q(p(c.id))}`:"WhatsApp \xB7 Cuenta 2":s?`WhatsApp 1 \xB7 ${q(p(s.id))}`:"WhatsApp 1"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${l==="facebook"?`Atiende mensajes directos y comentarios de ${o.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:l==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":l==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":l==="whatsapp2"?c?"Elige una conversaci\xF3n de la izquierda o inicia un chat desde tu segunda l\xEDnea de WhatsApp.":"Vincula una segunda cuenta de WhatsApp en Conexiones para atender dos n\xFAmeros en paralelo.":"Elige un chat de la izquierda o inicia uno nuevo para responder en tiempo real."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${x("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${l==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${x("refresh",14)}<span>Sincronizar</span></button>`:l==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${x("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-wa">${x("refresh",14)}<span>Sincronizar</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${x("lock",12)}
                  <span>Conexi\xF3n cifrada y trazabilidad oficial por canal</span>
                </p>
              </div>
            `}
        </section>
      </div>

      <!-- Bot\xF3n Flotante para M\xF3vil (FAB de Opciones de Bandeja) -->
      <!-- Bot\xF3n flotante m\xF3vil eliminado para interfaz limpia -->

      <!-- Bottom Sheet de Opciones para M\xF3vil -->
      <div class="inbox-mobile-sheet-overlay" id="inbox-mobile-sheet-overlay" style="display:none;">
        <div class="inbox-mobile-sheet">
          <div class="inbox-mobile-sheet-handle"></div>
          <div class="inbox-mobile-sheet-title">
            <strong style="font-size:0.95rem;">Opciones de Bandeja</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-close-mobile-sheet" style="padding:0.2rem 0.45rem;">
              ${x("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${x("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${x("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${x("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${x("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${x("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${x("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${x("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${x("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function ot(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let c=i?.media_url||"",l=i?.media_filename||"",p=i?.media_mimetype||"";(()=>{let f=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${x("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${x("close",16)}
          </button>
        </div>

        <!-- Formulario para Crear o Editar Respuesta R\xE1pida -->
        <form id="quick-reply-crud-form" style="padding:1rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.15rem;display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:0.88rem;">
              ${i?`Editando comando /${i.shortcut}`:"Nueva Respuesta Autom\xE1tica (/)"}
            </strong>
            ${i?'<button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit-qr">Cancelar edici\xF3n</button>':""}
          </div>

          <div class="config-grid-3">
            <div class="form-group">
              <label class="form-label" for="qr-shortcut">Comando (sin /) *</label>
              <input type="text" id="qr-shortcut" class="form-control" placeholder="ej. catalogo" value="${i?.shortcut||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-title">T\xEDtulo descriptivo *</label>
              <input type="text" id="qr-title" class="form-control" placeholder="ej. Cat\xE1logo PDF 2026" value="${i?.title||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-media-type">Tipo de Adjunto a Enviar</label>
              <select id="qr-media-type" class="form-select">
                <option value="none" ${f==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${f==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${f==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${f==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${f==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${f==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${Pt(f)} (se enviar\xE1 por WhatsApp)</label>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;">
              <input
                type="file"
                id="qr-media-file"
                class="form-control"
                style="flex:1;padding:0.38rem;font-size:0.8rem;"
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip"
              />
              <span id="qr-media-status-badge" class="tag-pill-minimal" style="--tag-color:#10b981;">
                <span class="tag-dot"></span>
                <span>${l?`Archivo: ${l}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${i?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${x("save",14)}
              <span>${i?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(m=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${m.shortcut}</span>
                    <strong style="font-size:0.85rem;">${m.title}</strong>
                    ${m.media_type&&m.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${x(Pn(m.media_type),11)}
                            <span>${Pt(m.media_type)}: ${m.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${m.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${m.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${x("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${m.id}">
                    ${x("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${m.id}" data-shortcut="${m.shortcut}">
                    ${x("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(m=>{m.addEventListener("click",()=>{let k=Number(m.getAttribute("data-id")),I=e.quickReplies.find(_=>_.id===k);I&&a&&(a(I),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let b=s.querySelector("#qr-media-type"),w=s.querySelector("#qr-media-upload-row");b?.addEventListener("change",()=>{w&&(w.style.display=b.value==="none"?"none":"flex")});let g=s.querySelector("#qr-media-file");g?.addEventListener("change",async()=>{let m=g.files?.[0];if(!m)return;c=await an(m),l=m.name,p=m.type||"application/octet-stream";let k=s.querySelector("#qr-media-status-badge");k&&(k.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${l}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async m=>{m.preventDefault();let k=s.querySelector("#qr-shortcut").value.trim(),I=s.querySelector("#qr-title").value.trim(),_=s.querySelector("#qr-body").value.trim(),H=s.querySelector("#qr-media-type").value;if(H!=="none"&&!c){C("Suba un archivo multimedia",`Seleccione un archivo de ${Pt(H)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let P={shortcut:k,title:I,body:_,media_type:H,media_url:H==="none"?"":c,media_filename:H==="none"?"":l,media_mimetype:H==="none"?"":p};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(P)}),C("Respuesta actualizada",`El comando /${k} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(P)}),C("Respuesta creada",`El comando /${k} ya est\xE1 disponible con /.`,"success")),await o(),ot({sub:e,apiFetch:n,refreshInbox:o})}catch(P){C("Error guardando respuesta",P.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(m=>{m.addEventListener("click",()=>{let k=Number(m.getAttribute("data-id")),I=e.quickReplies.find(_=>_.id===k);I&&ot({sub:e,apiFetch:n,refreshInbox:o,editingItem:I})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(m=>{m.addEventListener("click",async()=>{let k=Number(m.getAttribute("data-id")),I=m.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${k}`,{method:"DELETE"}),C("Respuesta eliminada",`Se elimin\xF3 /${I}.`,"info"),await o(),ot({sub:e,apiFetch:n,refreshInbox:o})}catch(_){C("Error al eliminar",_.message,"danger")}})})})(),s.open||s.showModal()}function Ot(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${x("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${x("close",16)}
        </button>
      </div>

      <form id="tag-crud-form" style="padding:0.95rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.1rem;display:flex;flex-wrap:wrap;align-items:flex-end;gap:0.75rem;">
        <div class="form-group" style="flex:1;min-width:180px;">
          <label class="form-label" for="tag-crud-name">Nombre de la Etiqueta *</label>
          <input type="text" id="tag-crud-name" class="form-control" placeholder="Ej. Cliente Mayorista" value="${i?.name||""}" required />
        </div>
        <div class="form-group" style="width:130px;">
          <label class="form-label" for="tag-crud-color">Color del Punto</label>
          <div class="color-picker-row" style="padding:0.25rem 0.5rem;">
            <input type="color" id="tag-crud-color" value="${i?.color||"#10b981"}" style="width:28px;height:28px;" />
            <input type="text" id="tag-crud-color-txt" value="${i?.color||"#10b981"}" readonly style="font-size:0.78rem;" />
          </div>
        </div>
        <div class="form-group" style="width:140px;">
          <label class="form-label" for="tag-crud-scope">\xC1mbito</label>
          <select id="tag-crud-scope" class="form-select">
            <option value="both" ${i?.scope==="both"?"selected":""}>Chats y Usuarios</option>
            <option value="chat" ${i?.scope==="chat"?"selected":""}>Solo Chats</option>
            <option value="user" ${i?.scope==="user"?"selected":""}>Solo Usuarios</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="height:38px;">
          ${x("save",14)}
          <span>${i?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(l=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${qt(l.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${l.scope==="chat"?"Chats":l.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${l.id}">
                  ${x("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${l.id}" data-name="${l.name}">
                  ${x("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),c=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{c&&(c.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async l=>{l.preventDefault();let p=a.querySelector("#tag-crud-name").value.trim(),y=s?.value||"#6366f1",f=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:p,color:y,scope:f})}),C("Etiqueta actualizada",`Se actualiz\xF3 "${p}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:p,color:y,scope:f})}),C("Etiqueta creada",`La etiqueta "${p}" est\xE1 lista para usarse.`,"success")),await o(),Ot({sub:e,apiFetch:n,refreshInbox:o})}catch(b){C("Error guardando etiqueta",b.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(l=>{l.addEventListener("click",()=>{let p=Number(l.getAttribute("data-id")),y=e.tags.find(f=>f.id===p);y&&Ot({sub:e,apiFetch:n,refreshInbox:o,editingTag:y})})}),a.querySelectorAll(".js-delete-tag-item").forEach(l=>{l.addEventListener("click",async()=>{let p=Number(l.getAttribute("data-id"));try{await n(`/api/inbox/tags/${p}`,{method:"DELETE"}),await o(),Ot({sub:e,apiFetch:n,refreshInbox:o})}catch(y){C("Error al eliminar etiqueta",y.message,"danger")}})}),a.open||a.showModal()}function eo(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Vn(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${x("tiktok",18)}
              </span>
              <div>
                <h4 style="font-size:1rem;">TikTok Business</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">Bandeja de Entrada y TikTok Leads</span>
              </div>
            </div>
            <span class="micro-perm-pill ${t.tt_connected?"on":"off"}">
              <span class="status-dot"></span>
              <span>${t.tt_connected?"Conectado":"Sin activar"}</span>
            </span>
          </div>

          <div class="config-grid-3" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="conn-tt-handle">Cuenta Oficial de TikTok</label>
              <input type="text" id="conn-tt-handle" class="form-control" placeholder="@tunegocio" value="${t.tt_account_handle||""}" ${n} />
            </div>

            <div class="form-group">
              <label class="form-label" for="conn-tt-key">TikTok App / Client Key</label>
              <input type="text" id="conn-tt-key" class="form-control" placeholder="Client Key" value="${t.tt_client_key||""}" ${n} />
            </div>

            <div class="form-group">
              <label class="form-label" for="conn-tt-token">Token de Acceso TikTok Business</label>
              <input type="password" id="conn-tt-token" class="form-control" placeholder="Access Token de TikTok" value="${t.tt_access_token||""}" ${n} />
            </div>
          </div>

          <label style="display:flex;align-items:center;gap:0.55rem;font-size:0.82rem;font-weight:600;cursor:pointer;">
            <input type="checkbox" id="conn-tt-leads" switch ${t.tt_sync_leads?"checked":""} ${n} />
            <span>Recibir mensajes directos y formularios de TikTok Ads</span>
          </label>
        </div>

        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="btn ${t.tt_connected?"btn-secondary":"btn-primary"} btn-sm js-verify-tt-conn" ${n}>
            ${x("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${x("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${x("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Zi(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var on=null,sn=null,Rt=null;function rn(){on!==null&&(window.clearInterval(on),on=null),sn!==null&&(window.clearInterval(sn),sn=null),Rt!==null&&(Rt.close(),Rt=null)}var Ye=new Map,Mt=0;function to(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,o=e.createOscillator(),i=e.createGain();o.type="sine",o.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),o.connect(i),i.connect(e.destination),o.start(n),o.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function es(t,e){if(to(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function ts(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${q(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${x("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${x("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${x("maximize",17)}
          </button>
        </div>
      </div>
    `:n=`
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${q(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${q(t.mediaTitle||"Archivo Adjunto")}</strong>
        <span class="lightbox-filetype">${t.mediaType.toUpperCase()}</span>
      </div>
      <div class="lightbox-actions-box">
        ${t.mediaType==="image"?`
          <button type="button" class="lightbox-btn" id="lightbox-zoom-in" title="Acercar (+)">
            ${x("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${x("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${q(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${x("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${x("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),c=e.querySelector(".js-theater-scrub"),l=e.querySelector(".js-theater-time"),p=e.querySelector(".js-theater-speed"),y=e.querySelector(".js-theater-mute"),f=e.querySelector(".js-theater-fullscreen");if(i){let b=H=>{if(isNaN(H)||!isFinite(H))return"0:00";let P=Math.floor(H/60),r=Math.floor(H%60);return`${P}:${r<10?"0":""}${r}`},w=()=>{if(l&&(l.textContent=`${b(i.currentTime)} / ${b(i.duration||0)}`),s&&i.duration){let H=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${H}%`}};i.addEventListener("timeupdate",w),i.addEventListener("loadedmetadata",w);let g=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=x("pause",18))):(i.pause(),a&&(a.innerHTML=x("play",18)))};if(a?.addEventListener("click",g),i.addEventListener("click",g),i.addEventListener("ended",()=>{a&&(a.innerHTML=x("play",18))}),c){let H=P=>{let r=c.getBoundingClientRect(),M=Math.max(0,Math.min(r.width,P.clientX-r.left))/r.width;i.duration&&(i.currentTime=M*i.duration,w())};c.addEventListener("click",H)}let m=[1,1.25,1.5,2],k=0;p?.addEventListener("click",()=>{k=(k+1)%m.length;let H=m[k];i.playbackRate=H,p&&(p.textContent=`${H}x`)}),y?.addEventListener("click",()=>{i.muted=!i.muted,y&&(y.innerHTML=i.muted?x("volumeX",17):x("volume2",17))}),f?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let I=H=>{H.key===" "||H.code==="Space"?(H.preventDefault(),g()):H.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):H.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):H.key==="m"||H.key==="M"?(i.muted=!i.muted,y&&(y.innerHTML=i.muted?x("volumeX",17):x("volume2",17))):(H.key==="f"||H.key==="F")&&f?.click()};window.addEventListener("keydown",I),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",I)})}}}function ns(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,c=0,l=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");l&&(o.addEventListener("touchstart",p=>{p.touches.length===1&&(i=p.touches[0].clientX,a=p.touches[0].clientY,s=!1,c=0,l.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",p=>{if(p.touches.length!==1)return;let y=p.touches[0].clientX-i,f=p.touches[0].clientY-a;if(!s&&Math.abs(y)>10&&Math.abs(y)>Math.abs(f)*1.2&&(s=!0),s){let b=Math.sign(y)*Math.min(80,Math.pow(Math.abs(y),.85)*2.2);c=y,l.style.transform=`translateX(${b}px)`,o.classList.toggle("swipe-active",Math.abs(b)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(l.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",l.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(c)>55)){let p=Number(o.getAttribute("data-id")||0),y=o.getAttribute("data-sender")||"Mensaje",f=o.getAttribute("data-body")||"",b=o.getAttribute("data-media-type")||"none",w=o.getAttribute("data-media-url")||"";p&&(navigator.vibrate&&navigator.vibrate(35),e({id:p,sender:y,body:f,media_type:b,media_url:w}))}},{passive:!0}))})}function An(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:c,refreshInbox:l}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let p=new Set,y="",f=document.createElement("div");f.id="crm-forward-modal-overlay",f.className="system-confirm-overlay";let b="";o==="image"&&i?b=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${x("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${q(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${x("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${x("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${q(n||"Video")}</span>
      </div>
    `:o==="audio"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${x("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${x("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${q(a||"Archivo adjunto")}</span>
      </div>
    `:b=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${q(n)}
      </div>
    `,f.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${x("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${x("close",15)}
        </button>
      </div>

      <div class="forward-modal-preview">
        ${b}
      </div>

      <div class="forward-modal-search-box">
        <div style="position:relative;">
          <input
            type="text"
            id="forward-search-input"
            class="form-input"
            placeholder="Buscar chat o contacto..."
            style="width:100%;padding-left:2rem;height:38px;font-size:0.85rem;"
          />
          <span style="position:absolute;left:0.65rem;top:50%;transform:translateY(-50%);color:var(--text-muted);pointer-events:none;">
            ${x("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${x("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(f);let w=f.querySelector("#forward-contacts-container"),g=f.querySelector("#forward-search-input"),m=f.querySelector("#btn-confirm-forward"),k=f.querySelector("#forward-confirm-text"),I=f.querySelector("#forward-selected-count"),_=()=>{let r=y.toLowerCase().trim(),j=s.conversations.filter(M=>r?M.contact_name.toLowerCase().includes(r)||M.contact_handle.toLowerCase().includes(r):!0);if(j.length===0){w.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}w.innerHTML=j.map(M=>{let V=p.has(M.id),S=M.contact_name?M.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${V?"is-selected":""}" data-conv-id="${M.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${V?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${S}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${q(M.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${q(M.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${M.channel}
            </span>
          </div>
        `}).join(""),w.querySelectorAll(".forward-contact-item").forEach(M=>{M.addEventListener("click",()=>{let V=Number(M.getAttribute("data-conv-id"));V&&(p.has(V)?p.delete(V):p.add(V),H(),_())})})},H=()=>{let r=p.size;I.textContent=`${r} chat${r===1?"":"s"} seleccionado${r===1?"":"s"}`,r===0?(m.disabled=!0,k.textContent="Reenviar"):r===1?(m.disabled=!1,k.textContent="Reenviar a 1 chat"):(m.disabled=!1,k.textContent=`Reenviar a ${r} chats`)};g?.addEventListener("input",()=>{y=g.value,_()});let P=()=>f.remove();f.querySelector("#btn-close-forward-modal")?.addEventListener("click",P),f.querySelector("#btn-cancel-forward")?.addEventListener("click",P),f.addEventListener("click",r=>{r.target===f&&P()}),m.addEventListener("click",async()=>{if(p.size!==0){m.disabled=!0,m.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await c(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(p)})}),C("Mensaje reenviado",`El mensaje fue reenviado a ${p.size} chat(s) con \xE9xito.`,"success"),P(),await l()}catch(r){C("Error al reenviar",r.message||"No se pudo reenviar el mensaje","danger"),m.disabled=!1,H()}}}),_(),setTimeout(()=>g?.focus(),80)}function as(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(y=>y&&y.platform==="whatsapp"):[],a=e.channelFilter==="whatsapp2"&&i[1]?.id?i[1].id:e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${x("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(y=>{let f=y.display_name||y.name||y.phone_number||y.id,b=y.phone_number&&y.phone_number!==f?` (${y.phone_number})`:"";return`<option value="${q(y.id)}" ${y.id===a?"selected":""}>${q(f+b)}</option>`}).join("")}
                </select>
              </div>`:""}
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="new-contact-name" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Nombre del Contacto o Cliente *</label>
          <input type="text" id="new-contact-name" class="form-control" placeholder="Ej. Juan P\xE9rez" required autocomplete="off" />
        </div>

        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="new-contact-phone" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">N\xFAmero de WhatsApp / Tel\xE9fono *</label>
          <input type="tel" id="new-contact-phone" class="form-control" placeholder="Ej. +51 987 654 321" required autocomplete="off" />
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem;">Escriba el n\xFAmero con c\xF3digo de pa\xEDs (ej. +51 para Per\xFA o +54 para Argentina).</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.6rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-new-contact">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-new-contact">
            ${x("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let c=y=>{y.key==="Escape"&&(y.stopPropagation(),l())};window.addEventListener("keydown",c);let l=()=>{window.removeEventListener("keydown",c),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",l),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",l),s.addEventListener("click",y=>{y.target===s&&l()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async y=>{y.preventDefault();let f=s.querySelector("#new-contact-name"),b=s.querySelector("#new-contact-phone"),w=s.querySelector("#btn-submit-new-contact"),g=f.value.trim(),m=b.value.trim(),k=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!g||!m))try{w.disabled=!0,w.textContent="Iniciando chat...";let I=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:g,contact_handle:m,channel:"whatsapp",...k?{octuvia_account_id:k}:{}})});l(),e.selectedConversationId=I.id,await o(),C("Chat Abierto",`Conversaci\xF3n lista con ${g}.`,"success")}catch(I){w.disabled=!1,w.textContent="Comenzar Chat",C("Error al iniciar chat",I.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var te=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function Ct(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function no(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=te.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(te.currentMessageId){let l=document.querySelector(`.chat-msg-row[data-id="${te.currentMessageId}"] .wa-audio-bubble`);if(l){let p=l.querySelector(".js-wa-audio-toggle"),y=l.querySelector(".js-wa-audio-fill"),f=l.querySelector(".js-wa-audio-time"),b=l.querySelector(".js-wa-audio-speed");p&&(p.innerHTML=o?x("pause",16):x("play",16)),y&&(y.style.width=`${s}%`),f&&(f.textContent=o||a>0?Ct(a):Ct(i)),b&&(b.textContent=`${te.playbackRate}x`),o?l.classList.add("playing"):l.classList.remove("playing")}}let c=document.getElementById("nexus-floating-audio-bar");if(c){let p=window.__nexusCurrentSubState?.selectedConversationId!==te.conversationId,y=te.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${te.currentMessageId}"]`):!1;if(!!te.currentSrc&&(p||!y)){c.style.display="flex";let b=c.querySelector(".js-floating-audio-toggle"),w=c.querySelector(".js-floating-audio-sender"),g=c.querySelector(".js-floating-audio-fill"),m=c.querySelector(".js-floating-audio-time"),k=c.querySelector(".js-floating-audio-speed");b&&(b.innerHTML=o?x("pause",18):x("play",18)),w&&(w.innerHTML=`${x("mic",13)} <span>${q(te.senderName||"Nota de voz")}</span>`),g&&(g.style.width=`${s}%`),m&&(m.textContent=`${Ct(a)} / ${Ct(i)}`),k&&(k.textContent=`${te.playbackRate}x`)}else c.style.display="none"}},e=te.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),te.currentSrc=null,te.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function os(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,no();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${x("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${x("mic",13)} <span>Nota de voz</span>
        </div>
        <div class="nexus-floating-audio-track js-floating-audio-track">
          <div class="nexus-floating-audio-fill js-floating-audio-fill"></div>
        </div>
        <div class="nexus-floating-audio-meta">
          <span class="js-floating-audio-time">0:00 / 0:00</span>
          <button type="button" class="nexus-floating-audio-speed js-floating-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
        </div>
      </div>
      <button type="button" class="nexus-floating-audio-close js-floating-audio-close" title="Cerrar reproductor">
        ${x("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=te.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));te.audio.duration&&(te.audio.currentTime=s*te.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),te.playbackRate===1?te.playbackRate=1.5:te.playbackRate===1.5?te.playbackRate=2:te.playbackRate=1,te.audio.playbackRate=te.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${te.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),te.audio.pause(),te.currentSrc=null,te.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;te.conversationId&&o&&i&&o.selectedConversationId!==te.conversationId&&(o.selectedConversationId=te.conversationId,i())}))}function is(t=document,e){no(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",c=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",l=o.querySelector(".js-wa-audio-toggle"),p=o.querySelector(".js-wa-audio-fill"),y=o.querySelector(".js-wa-audio-track"),f=o.querySelector(".js-wa-audio-time"),b=o.querySelector(".js-wa-audio-speed");if(!(!l||!c)){if(te.currentMessageId===a&&te.currentSrc===c){let w=te.audio,g=!w.paused&&!w.ended;l.innerHTML=g?x("pause",16):x("play",16),g&&o.classList.add("playing");let m=w.duration||0,k=w.currentTime||0,I=m>0?k/m*100:0;p&&(p.style.width=`${I}%`),f&&(f.textContent=g||k>0?Ct(k):Ct(m)),b&&(b.textContent=`${te.playbackRate}x`)}l.addEventListener("click",w=>{w.stopPropagation();let g=te.audio;te.currentSrc===c?g.paused?g.play().catch(()=>{}):g.pause():(g.pause(),te.currentSrc=c,te.currentMessageId=a,te.conversationId=e?.selectedConversationId||null,te.senderName=s,g.src=c,g.playbackRate=te.playbackRate,g.play().catch(()=>{}))}),y?.addEventListener("click",w=>{w.stopPropagation();let g=te.audio;te.currentSrc!==c&&(g.pause(),te.currentSrc=c,te.currentMessageId=a,te.conversationId=e?.selectedConversationId||null,te.senderName=s,g.src=c,g.playbackRate=te.playbackRate);let m=y.getBoundingClientRect(),k=w.clientX-m.left,I=Math.max(0,Math.min(1,k/m.width));g.duration&&(g.currentTime=I*g.duration),g.paused&&g.play().catch(()=>{})}),b?.addEventListener("click",w=>{w.stopPropagation(),te.playbackRate===1?te.playbackRate=1.5:te.playbackRate===1.5?te.playbackRate=2:te.playbackRate=1,te.audio.playbackRate=te.playbackRate,b.textContent=`${te.playbackRate}x`})}})}function ss(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${x("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${x("close",15)}
        </button>
      </div>

      <form id="form-edit-message" style="display:flex;flex-direction:column;gap:0.95rem;">
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="edit-message-text" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Contenido del Mensaje</label>
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${q(n)}</textarea>
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);">Al guardar, el mensaje mostrar\xE1 el distintivo "(editado)" junto a la hora.</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-edit">
            ${x("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let c=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",c),a.querySelector("#btn-cancel-edit")?.addEventListener("click",c),a.addEventListener("click",p=>{p.target===a&&c()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async p=>{p.preventDefault();let y=s.value.trim();if(!y)return;let f=a.querySelector("#btn-submit-edit");f.disabled=!0,f.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:y})}),c(),await i(),C("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(b){f.disabled=!1,f.textContent="Guardar Cambios",C("Error al editar",b.message||"No se pudo editar el mensaje","danger")}})}function rs(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${q(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function cs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),c=s?JSON.parse(s)?.token:"";c&&a.setRequestHeader("Authorization",`Bearer ${c}`);let l=localStorage.getItem("turbonetwork_active_tenant")||"";l&&a.setRequestHeader("x-tenant-id",l)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var Je=null,Va=!1,Ga=new WeakMap,Bn=!1,xt="",vt=null,ct=0,Ja=null;function ls(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function ao(){document.getElementById("wa-conn-banner")?.remove()}function ds(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${x("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${x("close",14)}</button>
  `}function Ka(t){if(!t)return;if(t==="connected"){vt!==null&&(window.clearTimeout(vt),vt=null);let o=Bn&&xt!==""&&xt!=="connected";Bn=!0,xt=t,ao(),o&&C("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=xt==="connected"||Bn;if(xt=t,!e)return;ds(t),vt!==null&&window.clearTimeout(vt);let n=t==="awaiting_scan"||t==="disconnected";vt=window.setTimeout(()=>{if(vt=null,xt!=="connected"){ls();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function qn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(ct=0);let o=n>=260||ct>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=ct>0?String(ct):"",i.style.display=ct>0?"inline-flex":"none")}function us(){Va||(Va=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&Je){t.stopPropagation();let c=n.getAttribute("data-id");if(!c)return;n.disabled=!0;try{await Je.apiFetch(`/api/inbox/messages/${c}/retry`,{method:"POST"}),await Je.refreshInbox()}catch(l){n.disabled=!1,C("No se pudo reintentar",l.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let c=o.closest(".wa-media-failed"),l=c?Ga.get(c):void 0;if(c&&l){let p=`r=${Date.now()}`;c.innerHTML=l.replace(/(src=")([^"]+)(")/g,(y,f,b,w)=>`${f}${b}${b.includes("?")?"&":"?"}${p}${w}`),c.classList.remove("wa-media-failed"),c.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&Je){t.stopPropagation(),Je.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){ao();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),l=c?.getAttribute("data-for");c?.remove();let p=i.getAttribute("data-id")||"";if(l===p)return;let y=document.createElement("div");y.id="msg-reaction-popover",y.className="msg-reaction-popover",y.setAttribute("data-for",p),y.setAttribute("role","menu"),y.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(w=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${w}" aria-label="Reaccionar con ${w}">${w}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${x("close",13)}</button>`,document.body.appendChild(y);let f=i.getBoundingClientRect(),b=y.offsetWidth||260;y.style.top=`${Math.max(8,f.top-48)}px`,y.style.left=`${Math.min(window.innerWidth-b-8,Math.max(8,f.left-b/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&Je){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),l=c?.getAttribute("data-for"),p=a.getAttribute("data-emoji")||"";if(c?.remove(),!l)return;try{await Je.apiFetch(`/api/inbox/messages/${l}/reaction`,{method:"POST",body:JSON.stringify({emoji:p})}),await Je.refreshInbox()}catch(y){C("No se pudo reaccionar",y.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&Je){t.stopPropagation();let c=document.getElementById("chat-messages-scroller"),l=c?.scrollHeight??0,p=c?.scrollTop??0;s.disabled=!0,Je.sub.messageLimit=(Je.sub.messageLimit||250)+250;try{await Je.refreshInbox();let y=document.getElementById("chat-messages-scroller");y&&(y.scrollTop=y.scrollHeight-l+p)}catch(y){C("No se pudieron cargar mensajes anteriores",y.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let c=document.getElementById("chat-messages-scroller");c&&c.scrollTo({top:c.scrollHeight,behavior:"smooth"}),ct=0,qn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Ga.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Hn(!0))},!0))}function oo(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(Je={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},us(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let d=String(e.connections.wa_qr_status);d!==xt&&Ka(d)}Ja!==e.selectedConversationId&&(ct=0,Ja=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",qn,{passive:!0}),window.setTimeout(qn,60);let c=[],l=-1,p=document.getElementById("chat-search-input"),y=document.getElementById("chat-search-count"),f=d=>{c.forEach(h=>h.classList.remove("chat-search-current"));let u=c[l];u&&(u.classList.add("chat-search-current"),d&&u.scrollIntoView({block:"center",behavior:"smooth"})),y&&(y.textContent=c.length>0?`${l+1} de ${c.length}`:p?.value.trim()?"Sin resultados":"")},b=d=>{document.querySelectorAll(".chat-search-hit").forEach(h=>h.classList.remove("chat-search-hit","chat-search-current")),c=[];let u=(e.messageSearch?.query||"").trim().toLowerCase();u&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(h=>{(h.textContent||"").toLowerCase().includes(u)&&(h.classList.add("chat-search-hit"),c.push(h))}),l=c.length>0?c.length-1:-1,f(d)},w=d=>{c.length!==0&&(l=(l+d+c.length)%c.length,f(!0))},g=document.getElementById("btn-toggle-conv-bot-mode");if(g){let d=Number(g.dataset.convId||0),u=d>0?rt.get(d):void 0;jn(u||"bot"),d>0&&n(`/api/bot/conversations/${d}/state`).then(h=>{let T=h?.state?.mode||"bot";rt.set(d,T),jn(T)}).catch(()=>{}),g.addEventListener("click",async()=>{if(!d)return;let T=(g.dataset.mode||"bot")==="bot"?"human":"bot";try{let $=(await n(`/api/bot/conversations/${d}/mode`,{method:"PUT",body:JSON.stringify({mode:T})}))?.state?.mode||T;rt.set(d,$),jn($),C($==="human"?"Atenci\xF3n Humana":"Bot Activo",$==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(E){C("Error",E.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Wn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Wt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Wt()}),Xn(),Yn(()=>{e.mobileView="list",a()}),Zn(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let d=e.conversations.find(h=>h.id===e.selectedConversationId);if(!d)return;let u=d.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${d.id}/status`,{method:"PATCH",body:JSON.stringify({status:u})}),d.conversation_status=u,C(u==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(h){C("Error",h.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let d=e.conversations.find(u=>u.id===e.selectedConversationId);d&&Ft(d,async()=>{await o()})});let m=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let d=e.conversations.find(h=>h.id===e.selectedConversationId);if(!d?.octuvia_conversation_id)return;let u=Date.now();u-m<8e3||(m=u,n(`/api/inbox/conversations/${d.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let d=!e.messageSearch?.open;e.messageSearch={open:d,query:d&&e.messageSearch?.query||""},a(),d&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>w(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>w(-1));let k=null;p?.addEventListener("input",()=>{e.messageSearch={open:!0,query:p.value},k!==null&&window.clearTimeout(k),k=window.setTimeout(()=>b(!0),180)}),p?.addEventListener("keydown",d=>{d.key==="Enter"?(d.preventDefault(),w(d.shiftKey?-1:1)):d.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&b(!1),rn(),Zi(),os({sub:e,rerender:a}),is(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ye.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(d=>{d.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let I=d=>{let u=document.getElementById("chat-composer-input"),h=document.getElementById("slash-command-popover");if(h&&(h.style.display="none"),d.media_type&&d.media_type!=="none"&&d.media_url){e.pendingAttachment={media_type:d.media_type,media_url:d.media_url,media_filename:d.media_filename||`${d.shortcut}`,media_mimetype:d.media_mimetype||"application/octet-stream"},a();let T=document.getElementById("chat-composer-input");T&&(T.value=d.body,T.focus())}else u&&(u.value=d.body,u.focus())},_=0,H=!1,P=null,r=async(d=!1)=>{if(H)return;if(!document.querySelector(".inbox-workspace-100vh")){rn();return}H=!0;let u=document.activeElement,h=u&&(u.id==="inbox-search-input"||u.id==="chat-composer-input"||u.id==="new-conv-note-input");try{let T=!1;try{let ce=await n("/api/inbox/sync-status"),ee=!!e.waSync?.active;if(e.waSync=ce,ce.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Be,detail:Ne,title:et}=Xa(ce),Ge=document.getElementById("wa-sync-title"),qe=document.getElementById("wa-sync-detail"),Ke=document.getElementById("wa-sync-bar-fill");Ge&&(Ge.textContent=et),qe&&(qe.textContent=Ne),Ke&&(Ke.style.width=`${Be}%`)}if(!d&&Date.now()-_<2e3)return}else if(ee){T=!0;let xe=document.getElementById("wa-sync-banner");xe&&xe.remove()}}catch{}_=Date.now();let E=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",$=await n(E);if(Mt===0)Mt=$.messages.reduce((ce,ee)=>Math.max(ce,ee.id),0);else{let ce=$.messages.filter(ee=>ee.id>Mt&&ee.sender_type==="contact");if(ce.length>0){let ee=ce[ce.length-1];Mt=$.messages.reduce((xe,Be)=>Math.max(xe,Be.id),0),es(ee.sender_name,ee.body),C(`Mensaje de ${ee.sender_name}`,ee.body||"Nuevo archivo o nota de voz recibido.","info")}else Mt=Math.max(Mt,$.messages.reduce((ee,xe)=>Math.max(ee,xe.id),0))}let se=$.messages.length!==e.messages.length,ye=($.messages[$.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),ve=$.messages.some(ce=>{let ee=e.messages.find(xe=>xe.id===ce.id);return ee&&(ee.delivery_status!==ce.delivery_status||JSON.stringify(ee.reactions_json||[])!==JSON.stringify(ce.reactions_json||[]))}),Le=$.conversations.some(ce=>{let ee=e.conversations.find(xe=>xe.id===ce.id);return ee&&ee.unread_count!==ce.unread_count});if(se||ye||ve||Le||T||$.conversations.length!==e.conversations.length){let ce=document.activeElement?.id==="chat-composer-input",ee=document.getElementById("chat-composer-input")?.value||"",xe=document.getElementById("chat-composer-input")?.selectionStart??ee.length,Be=document.getElementById("chat-composer-input")?.selectionEnd??ee.length,et=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Ge=document.getElementById("chat-messages-scroller"),qe=Ge?.scrollTop??0,Ke=Ge?Ge.scrollHeight-Ge.scrollTop-Ge.clientHeight<90:!0,tt=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",He=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",dt=document.activeElement?.id==="chat-search-input",st=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ke&&e.selectedConversationId){let Ae=new Set(e.messages.map(pt=>pt.id));ct+=$.messages.filter(pt=>!Ae.has(pt.id)&&pt.sender_type==="contact").length}e.conversations=$.conversations,e.messages=$.messages,e.selectedConversationId&&Ye.set(e.selectedConversationId,$.messages),e.connections=$.connections,e.quickReplies=$.quickReplies||e.quickReplies,e.tags=$.tags||e.tags,e.notes=$.notes||e.notes,a();let kt=document.querySelector(".inbox-conversations-list");kt&&et>0&&(kt.scrollTop=et);let It=document.getElementById("chat-messages-scroller");if(It&&(Ke?It.scrollTop=It.scrollHeight:It.scrollTop=qe),tt){let Ae=document.getElementById("inbox-pc-dropdown-menu");Ae&&(Ae.style.display="flex")}if(dt){let Ae=document.getElementById("chat-search-input");if(Ae){Ae.focus();try{Ae.setSelectionRange(Ae.value.length,Ae.value.length)}catch{}}}if(He){let Ae=document.getElementById("chat-emoji-picker-popover"),pt=document.getElementById("btn-toggle-emoji-picker");if(Ae){Ae.style.display="flex",pt&&pt.setAttribute("aria-expanded","true");let Dn=Ae.querySelector(`.chat-emoji-tab[data-emoji-cat="${st}"]`);Dn&&st!=="freq"&&Dn.click()}}let ut=document.getElementById("chat-composer-input");if(ut&&(ee&&(ut.value=ee),ce||h)){ut.focus();try{ut.setSelectionRange(xe,Be)}catch{}}}}catch{}finally{H=!1}};if(typeof EventSource<"u")try{Rt=new EventSource("/api/inbox/events"),Rt.addEventListener("inbox",d=>{try{let u=d.data?JSON.parse(d.data):null;if(u?.type==="connection_status"){Ka(String(u.status||""));let h=document.getElementById("inbox-wa-live-pill"),T=document.getElementById("inbox-wa-live-label");if(h&&T){let E=u.status==="connected"?"#10b981":"#f59e0b";h.style.setProperty("--tag-color",E),T.textContent=u.status==="connected"?"WhatsApp en vivo":u.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}P!==null&&window.clearTimeout(P),P=window.setTimeout(()=>{r(!0)},25)})}catch{}sn=window.setInterval(()=>{document.hidden||r(!1)},1200);let j=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",d=>{d.stopPropagation(),j&&(j.style.display=j.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{j&&(j.style.display="none")});let M=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{M&&(M.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{M&&(M.style.display="none")}),M?.addEventListener("click",d=>{d.target===M&&(M.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(d=>{d.addEventListener("click",async()=>{j&&(j.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),C(u.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",u.message||`${u.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,u.synced?"success":"info")}catch(u){C("Error al sincronizar WhatsApp",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(d=>{d.addEventListener("click",async()=>{j&&(j.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),C(u.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",u.message||(u.synced?`Se sincronizaron ${u.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),u.synced?"success":"info")}catch(u){C("Error al sincronizar Instagram",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(d=>{d.addEventListener("click",async()=>{j&&(j.style.display="none"),M&&(M.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),C("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(u){C("Error al sincronizar redes",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(d=>{d.addEventListener("click",async()=>{j&&(j.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),C("Facebook Sincronizado",`Se descargaron ${u.syncedConversations} chats y ${u.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(u){C("Error al sincronizar Facebook",u.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(d=>{d.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(d=>{d.addEventListener("click",()=>{j&&(j.style.display="none"),M&&(M.style.display="none"),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:I})})}),document.querySelectorAll(".js-opt-tags").forEach(d=>{d.addEventListener("click",()=>{j&&(j.style.display="none"),M&&(M.style.display="none"),Ot({sub:e,apiFetch:n,refreshInbox:o})})});let V=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Dt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let u=document.getElementById("global-form-dialog");if(!u)return;u.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${x("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${x("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${x("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let h=()=>u.close();u.querySelector("#close-broadcast-modal")?.addEventListener("click",h),u.querySelector("#cancel-broadcast-modal")?.addEventListener("click",h),u.querySelector("#broadcast-modal-form")?.addEventListener("submit",async T=>{T.preventDefault();let E=u.querySelector("#broadcast-message-text").value.trim();try{let $=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:E})});h(),await o(),C("Difusi\xF3n enviada",`Mensaje masivo enviado a ${$.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch($){C("Error en difusi\xF3n masiva",$.message,"danger")}}),u.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(d=>{d.addEventListener("click",async()=>{j&&(j.style.display="none"),M&&(M.style.display="none"),await V()})}),document.querySelectorAll(".js-filter-channel").forEach(d=>{d.addEventListener("click",()=>{let u=d.getAttribute("data-channel")||"whatsapp";e.channelFilter=u,u!=="whatsapp"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(d=>{d.addEventListener("click",()=>{e.accountFilter=d.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(d=>{d.addEventListener("click",()=>{let u=d.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===u?"":u,a()})});let S=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let u=document.getElementById("inbox-search-collapse"),h=document.getElementById("btn-toggle-inbox-search");u&&h?(u.classList.add("is-open"),h.classList.add("is-open"),h.setAttribute("aria-expanded","true"),h.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),S?.addEventListener("input",()=>{e.searchQuery=S.value,a();let d=document.getElementById("inbox-search-input");d&&(d.focus(),d.setSelectionRange(d.value.length,d.value.length))}),document.querySelectorAll(".js-select-conv").forEach(d=>{d.addEventListener("click",()=>{let u=Number(d.getAttribute("data-conv-id"));if(e.selectedConversationId===u)return;e.selectedConversationId=u,e.messageLimit=250,e.messageSearch={open:!1,query:""};let h=e.conversations.find(T=>T.id===u);h&&(h.unread_count=0),Ye.has(u)?(e.messages=Ye.get(u),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${u}/messages?limit=250`).then(T=>{let E=Ye.get(u)?.length??-1;Ye.set(u,T),e.selectedConversationId===u&&(T.length!==E||e.messages.length!==T.length)&&(e.messages=T,a())}).catch(()=>{}),n(`/api/inbox/conversations/${u}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Qa(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()});let D=e.conversations.find(d=>d.id===e.selectedConversationId)||e.conversations[0];D&&Ua({conv:D,customer:nn(D),users:e.users,apiFetch:n,refreshInbox:o,onSwitchTab:d=>{e.crmRightTab=d,e.sideDrawerTab=d==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",d=>{if(d.target?.closest("#btn-unpin-conv-msg"))return;let u=d.currentTarget.dataset.msgId;if(!u)return;let h=document.querySelector(`.chat-msg-row[data-id="${u}"]`);h&&(h.scrollIntoView({behavior:"smooth",block:"center"}),h.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>h.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async d=>{if(d.stopPropagation(),!!D)try{await n(`/api/inbox/conversations/${D.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let U=window;U.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let d=document.getElementById("chat-emoji-picker-popover");if(d&&d.style.display==="flex")return;let u=document.getElementById("chat-attach-submenu");u&&u.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},U.__turboEscCloseChatBound||(U.__turboEscCloseChatBound=!0,document.addEventListener("keydown",d=>{d.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||U.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-copy-loc-coords").forEach(d=>{d.addEventListener("click",async u=>{u.stopPropagation();let h=d.dataset.coords||"";if(h)try{await navigator.clipboard.writeText(h),C("Coordenadas copiadas",h,"success")}catch{C("Coordenadas",h,"info")}})});let ne=!1;document.querySelectorAll(".inchat-ticket-widget").forEach(d=>{let u=d,h=Number(u.dataset.ticketId||0),T=u.dataset.ticketCode||`TKT-${String(h).padStart(4,"0")}`,E=u.dataset.ticketCategory||"Soporte T\xE9cnico",$=u.dataset.ticketCustomer||D?.contact_name||"",se=u.dataset.ticketDesc||"",ye=u.querySelector(".inchat-tkt-edit-box");u.querySelector(".js-inchat-tkt-edit-toggle")?.addEventListener("click",ce=>{ce.stopPropagation(),ye&&(ye.style.display=ye.style.display==="none"?"flex":"none")});let ve=async ce=>{if(!(!h||!D||ne)){ne=!0;try{await n(`/api/bot/tickets/${h}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(ce)});let ee=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),xe=en({id:h,code:T,subject:ce.subject,category:E,priority:ce.priority,status:ce.status,customerName:$,assignedTechnician:ce.assignedTechnician,description:se,updatedAt:new Date().toISOString()},ee),Be=ft(ce.status),Ne=`\u{1F3AB} Ticket #${T} \u2014 Estado: ${Be}${ce.assignedTechnician?` \xB7 T\xE9cnico: ${ce.assignedTechnician}`:""}`;await n(`/api/inbox/conversations/${D.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:Ne,media_type:"image",media_url:xe,media_filename:`${T.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(h),ticket_code:T,ticket_subject:ce.subject,ticket_category:E,ticket_priority:ce.priority,ticket_status:ce.status,ticket_technician:ce.assignedTechnician,ticket_customer:$,ticket_description:se}})}),C(`Ticket #${T} actualizado`,`Estado: ${Be} \u2014 Tarjeta Reels enviada al cliente.`,"success"),await o()}catch(ee){C("Error actualizando ticket",ee.message,"danger")}finally{ne=!1}}},Le=u.querySelector(".js-inchat-tkt-status");Le?.addEventListener("change",()=>{let ce=u.querySelector(".js-inchat-edit-subject")?.value?.trim()||u.querySelector(".inchat-tkt-subject")?.textContent?.trim()||"Soporte T\xE9cnico",ee=u.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",xe=u.querySelector(".js-inchat-edit-priority")?.value||"normal";ve({status:Le.value,subject:ce,assignedTechnician:ee,priority:xe})}),u.querySelector(".js-inchat-tkt-save")?.addEventListener("click",()=>{let ce=u.querySelector(".js-inchat-edit-subject")?.value?.trim()||"Soporte T\xE9cnico",ee=u.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",xe=u.querySelector(".js-inchat-edit-priority")?.value||"normal",Be=Le?.value||"open";ve({status:Be,subject:ce,assignedTechnician:ee,priority:xe})})}),document.querySelectorAll(".js-select-conv").forEach(d=>{d.addEventListener("contextmenu",u=>{let h=u;h.preventDefault(),h.stopPropagation();let T=Number(d.getAttribute("data-conv-id")),E=e.conversations.find($=>$.id===T);E&&qa(h.clientX,h.clientY,{conv:E,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(d=>{d.addEventListener("contextmenu",u=>{let h=u;if(h.preventDefault(),h.stopPropagation(),!D)return;let T=Number(d.getAttribute("data-id")),E=e.messages.find($=>$.id===T);E&&Pa(h.clientX,h.clientY,{conv:D,msg:E,apiFetch:n,refreshInbox:o,onReply:$=>{e.replyingTo={id:$.id,sender:$.sender_name||($.sender_type==="contact"?D.contact_name:"Agente"),body:$.body||"",media_url:$.media_url,media_type:$.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:$=>{An({messageId:$.id,sender:$.sender_name||"Mensaje",body:$.body||"",mediaType:$.media_type||"none",mediaUrl:$.media_url||"",mediaFilename:$.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:$=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=$,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let pe=d=>{d&&d.addEventListener("click",()=>{let u=Number(d.dataset.customerId||0);u&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(u)})};pe(document.getElementById("btn-chat-open-customer-360")),pe(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let d=e.conversations.find(u=>u.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:d?.contact_name||"",phone:d?.contact_phone||d?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Ot({sub:e,apiFetch:n,refreshInbox:o})});let ie=e.conversations.find(d=>d.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(d=>{d.addEventListener("click",async()=>{if(!ie)return;let u=d.getAttribute("data-tag-name")||"";if(!u)return;let h=Et(ie.tags_json),E=h.some($=>$.toLowerCase()===u.toLowerCase())?h.filter($=>$.toLowerCase()!==u.toLowerCase()):[...h,u];try{await n(`/api/inbox/conversations/${ie.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E,assigned_user_id:ie.assigned_user_id})}),await o()}catch($){C("Error actualizando etiquetas",$.message,"danger")}})});let ue=document.getElementById("conv-assigned-user-select");ue?.addEventListener("change",async()=>{if(!ie)return;let d=ue.value?Number(ue.value):null;try{await n(`/api/inbox/conversations/${ie.id}/tags`,{method:"PUT",body:JSON.stringify({tags:Et(ie.tags_json),assigned_user_id:d})}),await o(),C("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(u){C("Error asignando usuario",u.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(d=>{d.addEventListener("click",()=>{let u=Number(d.getAttribute("data-user-id")),h=e.users.find(se=>se.id===u);if(!h)return;let T=document.getElementById("global-form-dialog");if(!T)return;let E=Et(h.tags_json),$=()=>{T.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${h.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${x("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(se=>{let ye=E.some(ve=>ve.toLowerCase()===se.name.toLowerCase());return qt(se.name,e.tags,`interactive ${ye?"active-filter":""} js-pick-user-tag`,`data-tag-name="${se.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${x("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,T.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>T.close()),T.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>T.close()),T.querySelectorAll(".js-pick-user-tag").forEach(se=>{se.addEventListener("click",()=>{let ye=se.getAttribute("data-tag-name")||"";E=E.some(Le=>Le.toLowerCase()===ye.toLowerCase())?E.filter(Le=>Le.toLowerCase()!==ye.toLowerCase()):[...E,ye],$()})}),T.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${h.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E})}),T.close(),await o(),C("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${h.full_name}.`,"success")}catch(se){C("Error guardando etiquetas",se.message,"danger")}})};$(),T.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async d=>{if(d.preventDefault(),!ie)return;let u=document.getElementById("new-conv-note-input");if(!(!u||!u.value.trim()))try{await n(`/api/inbox/conversations/${ie.id}/notes`,{method:"POST",body:JSON.stringify({content:u.value.trim()})}),u.value="",await o(),C("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(h){C("Error guardando nota",h.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(d=>{d.addEventListener("click",async()=>{let u=Number(d.getAttribute("data-note-id")),h=e.notes.find(E=>E.id===u);if(!h)return;let T=document.getElementById("global-form-dialog");T&&(T.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${h.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,T.querySelector("#cancel-edit-note")?.addEventListener("click",()=>T.close()),T.querySelector("#edit-note-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let $=T.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${h.id}`,{method:"PUT",body:JSON.stringify({content:$})}),T.close(),await o()}),T.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(d=>{d.addEventListener("click",async()=>{let u=Number(d.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${u}`,{method:"DELETE"}),await o()}catch(h){C("Error eliminando nota",h.message,"danger")}})});let A=document.getElementById("chat-composer-input"),v=document.getElementById("chat-composer-form"),le=document.getElementById("slash-command-popover"),me=document.getElementById("slash-command-list"),ke=document.getElementById("chat-direct-file-input"),J=document.getElementById("chat-emoji-picker-popover"),he=document.getElementById("chat-emoji-lib-host"),be=document.getElementById("chat-sticker-panel"),ge=document.getElementById("chat-sticker-file-input"),z=document.getElementById("btn-toggle-emoji-picker"),Se=document.getElementById("chat-attach-submenu"),X=document.getElementById("btn-attach-media-file"),je=document.getElementById("chat-gallery-file-input"),Pe=document.getElementById("chat-camera-file-input"),L=document.getElementById("chat-document-file-input"),R=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(C("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,N=()=>{Se&&Se.style.display!=="none"&&(Se.style.display="none",X?.setAttribute("aria-expanded","false"),X?.classList.remove("is-open"))},ae=()=>{J&&J.style.display!=="none"&&(J.style.display="none",z?.setAttribute("aria-expanded","false"))},Q=d=>{let u=document.getElementById("chat-composer-input");if(!u||!d)return;if(u.disabled){R();return}let h=u.selectionStart??u.value.length,T=u.selectionEnd??u.value.length;u.value=u.value.slice(0,h)+d+u.value.slice(T);let E=h+d.length;u.focus();try{u.setSelectionRange(E,E)}catch{}u.dispatchEvent(new Event("input",{bubbles:!0}))},oe=()=>{if(!he)return;let d=document.documentElement.classList.contains("dark"),u=he.querySelector("emoji-picker");u||(u=document.createElement("emoji-picker"),u.i18n=Aa,u.locale="es",u.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",u.addEventListener("emoji-click",h=>{let T=h?.detail?.unicode||"";T&&Q(T)}),he.innerHTML="",he.appendChild(u)),u.classList.toggle("dark",d),u.classList.toggle("light",!d)},fe={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Oe=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Xe=(d,u,h)=>{let T=document.createElement("canvas");T.width=512,T.height=512;let E=T.getContext("2d");return E?(E.clearRect(0,0,512,512),E.save(),E.beginPath(),E.roundRect(36,36,440,440,96),E.fillStyle=h,E.fill(),E.lineWidth=18,E.strokeStyle="#ffffff",E.stroke(),E.restore(),E.textAlign="center",E.textBaseline="middle",E.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',E.fillText(d,256,215),E.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',E.fillStyle="#ffffff",E.fillText(u,256,395),T.toDataURL("image/webp",.92)):""},Ve=d=>new Promise((u,h)=>{if(d.type==="image/webp"&&d.size<=512*1024){let $=new FileReader;$.onload=()=>u(String($.result||"")),$.onerror=()=>h(new Error("No se pudo leer el archivo WebP.")),$.readAsDataURL(d);return}let T=URL.createObjectURL(d),E=new Image;E.onload=()=>{try{let $=document.createElement("canvas");$.width=512,$.height=512;let se=$.getContext("2d");if(!se){URL.revokeObjectURL(T),h(new Error("Canvas no disponible."));return}se.clearRect(0,0,512,512);let ye=Math.min(480/E.width,480/E.height),ve=Math.round(E.width*ye),Le=Math.round(E.height*ye),ce=Math.round((512-ve)/2),ee=Math.round((512-Le)/2);se.drawImage(E,ce,ee,ve,Le);let xe=$.toDataURL("image/webp",.92);URL.revokeObjectURL(T),u(xe)}catch($){URL.revokeObjectURL(T),h($)}},E.onerror=()=>{URL.revokeObjectURL(T),h(new Error("Imagen no v\xE1lida para sticker."))},E.src=T}),Ze=async(d,u="sticker.webp")=>{let h=e.conversations.find(ve=>ve.id===e.selectedConversationId);if(!h||!d)return;J&&(J.style.display="none",z?.setAttribute("aria-expanded","false"));let T=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",ye=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ve=await n(`/api/inbox/conversations/${h.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:d,media_filename:u,media_mimetype:"image/webp",reply_to_id:T,reply_to_sender:E,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:ye})});if(ve?.message?.id&&(e.lastSentMessageId=ve.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&Le.scrollIntoView({behavior:"smooth",block:"end"})}}catch(ve){C("Error al enviar sticker",ve.message,"danger")}},O=null,F=async()=>{if(!be)return;if(he&&(he.style.display="none"),be.style.display="flex",!O)try{O=(await n("/api/inbox/stickers")).stickers||[]}catch{O=[]}let d=O.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${O.map(h=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${q(h.media_url)}" data-sticker-name="${q(h.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${q(h.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",u=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Oe.map(h=>{let T=Xe(h.emoji,h.label,h.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${T}" data-sticker-name="sticker_${h.id}.webp" title="Enviar sticker ${q(h.label)}">
              <img src="${T}" alt="${q(h.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;be.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${x("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${d}
        ${u}
      </div>
    `,be.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",h=>{h.stopPropagation(),ge?.click()}),be.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(h=>{h.addEventListener("click",T=>{T.stopPropagation();let E=h.getAttribute("data-sticker-url")||"",$=h.getAttribute("data-sticker-name")||"sticker.webp";Ze(E,$)})})},W=d=>{if(d==="stickers"){he&&(he.style.display="none"),F();return}be&&(be.style.display="none"),he&&(he.style.display="block",oe())};if(ge&&ge.addEventListener("change",async()=>{let d=ge.files?.[0];if(ge.value="",!!d)try{let u=await Ve(d);O=null,await Ze(u,`sticker_${Date.now()}.webp`)}catch(u){C("Error al crear sticker",u.message,"danger")}}),J&&z){z.addEventListener("click",u=>{if(u.stopPropagation(),R())return;if(N(),J.style.display==="flex")ae();else{J.style.display="flex",z.setAttribute("aria-expanded","true");let T=J.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";W(T)}}),J.addEventListener("click",u=>{u.stopPropagation()}),J.querySelectorAll(".chat-emoji-tab").forEach(u=>{u.addEventListener("click",h=>{h.stopPropagation();let T=u.getAttribute("data-emoji-cat")||"emojis";J.querySelectorAll(".chat-emoji-tab").forEach(E=>{E.classList.remove("active"),E.setAttribute("aria-selected","false")}),u.classList.add("active"),u.setAttribute("aria-selected","true"),W(T)})});let d=window;d.__turboEmojiDocListenersBound||(d.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let u=document.getElementById("chat-emoji-picker-popover"),h=document.getElementById("btn-toggle-emoji-picker");u&&u.style.display==="flex"&&(u.style.display="none",h?.setAttribute("aria-expanded","false"));let T=document.getElementById("chat-attach-submenu"),E=document.getElementById("btn-attach-media-file");T&&T.style.display!=="none"&&(T.style.display="none",E?.setAttribute("aria-expanded","false"),E?.classList.remove("is-open"))}),document.addEventListener("keydown",u=>{if(u.key==="Escape"){let h=document.getElementById("chat-emoji-picker-popover"),T=document.getElementById("btn-toggle-emoji-picker");h&&h.style.display==="flex"&&(h.style.display="none",T?.setAttribute("aria-expanded","false"),T?.focus());let E=document.getElementById("chat-attach-submenu"),$=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",$?.setAttribute("aria-expanded","false"),$?.classList.remove("is-open"),$?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",d=>{d.stopPropagation(),!R()&&(ae(),N(),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:I}))}),X?.addEventListener("click",d=>{if(d.stopPropagation(),R())return;if(ae(),!Se){ke?.click();return}Se.style.display==="grid"||Se.style.display==="flex"?N():(Se.style.display="grid",X.setAttribute("aria-expanded","true"),X.classList.add("is-open"))}),Se?.addEventListener("click",d=>{d.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{N(),je?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{N(),Pe?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{N(),L?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{N(),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:I})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{N();let d=e.conversations.find(u=>u.id===e.selectedConversationId);d&&Ft(d,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{N();let d=e.conversations.find(h=>h.id===e.selectedConversationId);if(!d)return;let u=()=>{Ft(d,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){u();return}C("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async h=>{let T=Number(h.coords.latitude.toFixed(6)),E=Number(h.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${d.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${T}, ${E}`,location:{latitude:T,longitude:E,name:"Mi ubicaci\xF3n actual"}})}),C("Ubicaci\xF3n enviada",`${T}, ${E}`,"success"),await o()}catch($){C("Error enviando ubicaci\xF3n",$.message,"danger")}},()=>{u()},{enableHighAccuracy:!0,timeout:8e3})});let B=async d=>{if(d){if(d.type.startsWith("image/")){let u=e.conversations.find(h=>h.id===e.selectedConversationId);ln({imageFile:d,onSend:async h=>{if(!u)return;let T=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",ye=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ve=await n(`/api/inbox/conversations/${u.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:h.caption||"",sender:"agent",media_type:"image",media_url:h.dataUrl,media_filename:h.filename,media_mimetype:"image/jpeg",reply_to_id:T,reply_to_sender:E,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:ye})});if(ve?.message?.id&&(e.lastSentMessageId=ve.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&(Le.scrollIntoView({behavior:"smooth",block:"end"}),Le.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Le.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ve?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ve){C("Error enviando imagen",ve.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let u=await an(d);e.pendingAttachment={media_type:Fa(d.type),media_url:u,media_filename:d.name,media_mimetype:d.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(u){C("Error adjuntando archivo",u.message,"danger")}}};[ke,je,Pe,L].forEach(d=>{d?.addEventListener("change",async()=>{let u=d.files?.[0];d.value="",await B(u)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:I})});let G=0,K=()=>{if(!A||!le||!me)return;let u=A.value.trim();if(!u.startsWith("/")){le.style.display="none";return}let h=u.slice(1).trim().toLowerCase(),T=e.quickReplies.filter(E=>E.shortcut.toLowerCase().includes(h)||E.title.toLowerCase().includes(h)||E.body.toLowerCase().includes(h));if(T.length===0){me.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${h}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${x("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,me.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:I})}),le.style.display="flex";return}G=0,me.innerHTML=T.map((E,$)=>`
        <button type="button" class="slash-command-item ${$===0?"active":""} js-pick-slash-qr" data-qr-id="${E.id}" data-index="${$}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${E.shortcut}</span>
              <strong style="font-size:0.82rem;">${E.title}</strong>
              ${E.media_type&&E.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${x(Pn(E.media_type),10)}
                      <span>${Pt(E.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${E.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),le.style.display="flex",me.querySelectorAll(".js-pick-slash-qr").forEach(E=>{E.addEventListener("click",$=>{$.stopPropagation();let se=Number(E.getAttribute("data-qr-id")),ye=e.quickReplies.find(ve=>ve.id===se);ye&&I(ye)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",d=>{if(d.stopPropagation(),!!A){if(le&&le.style.display==="flex"){le.style.display="none";return}A.value.trim().startsWith("/")||(A.value="/"),A.focus(),K()}});let Y=()=>{let d=document.getElementById("btn-chat-action"),u=d?.querySelector(".chat-action-icon-send"),h=d?.querySelector(".chat-action-icon-mic"),T=!!A?.value.trim(),E=!!e.pendingAttachment;d&&u&&h&&(T||E?(d.classList.remove("is-mic"),d.classList.add("is-send"),d.title="Enviar mensaje",u.style.display="inline-flex",h.style.display="none"):(d.classList.remove("is-send"),d.classList.add("is-mic"),d.title="Grabar nota de voz",u.style.display="none",h.style.display="inline-flex"))},re=null,_e=[],we=!1,$e=null,Me=0,Ue=async()=>{let d=document.getElementById("btn-chat-action");if(d){if(we){re&&re.state!=="inactive"&&re.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){C("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let u=await navigator.mediaDevices.getUserMedia({audio:!0});re=new MediaRecorder(u),_e=[],Me=0,we=!0,d.classList.add("is-recording"),d.title="Detener y enviar nota de voz";let h=document.createElement("div");h.id="live-recording-indicator",h.className="live-voice-recording-bar",h.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${x("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(h),$e=window.setInterval(()=>{Me++;let E=Math.floor(Me/60),$=Me%60,se=document.getElementById("recording-timer-text");se&&(se.textContent=`${E}:${$<10?"0":""}${$}`)},1e3),h.querySelector("#btn-cancel-recording")?.addEventListener("click",E=>{E.stopPropagation(),Fe(!0),u.getTracks().forEach($=>$.stop())}),re.ondataavailable=E=>{E.data.size>0&&_e.push(E.data)},re.onstop=async()=>{if(u.getTracks().forEach(E=>E.stop()),Fe(!1),_e.length>0){let E=new Blob(_e,{type:"audio/ogg; codecs=opus"}),$=new FileReader;$.onload=async()=>{let se=String($.result);e.pendingAttachment={media_type:"audio",media_url:se,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},$.readAsDataURL(E)}},re.start()}catch{we=!1,d.classList.remove("is-recording"),C("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},Fe=d=>{we=!1,$e!==null&&(window.clearInterval($e),$e=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),d&&(_e=[])},Te=document.getElementById("composer-link-preview-box"),ze="",We="",Re=null,lt=(d,u,h)=>{if(!Te)return;let T=d.title||u,E=d.description||"",$=d.image||"",se=d.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(u)}&sz=128`;Te.style.display="block",Te.innerHTML=`
      <div class="composer-link-preview-bar">
        ${$?`
          <div class="composer-link-preview-thumb-box">
            <img src="${$}" alt="" class="composer-link-preview-thumb" onerror="this.src='${se}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${se}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${x("externalLink",11)} ${q(d.domain||u)}</span>
          </div>
          <strong class="composer-link-preview-title">${q(T)}</strong>
          ${E?`<p class="composer-link-preview-desc">${q(E)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${x("close",14)}
        </button>
      </div>
    `,Te.querySelector(".js-dismiss-link-preview")?.addEventListener("click",ye=>{ye.stopPropagation(),We=h,ze="",Te.style.display="none",Te.innerHTML="",A?.focus()})},it=()=>{if(!Te||!A)return;let d=A.value||"",u=Ya(d);if(u.length===0){ze="",Te.style.display="none",Te.innerHTML="";return}let h=u[0];if(h===We){Te.style.display="none";return}if(h===ze&&Te.innerHTML){Te.style.display="block";return}ze=h;let T=h;try{T=new URL(h).hostname.replace(/^www\./,"")}catch{}let E=Nt.get(h);if(E){lt(E,T,h);return}Te.style.display="block",Te.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${x("externalLink",11)} ${q(T)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${x("close",14)}
        </button>
      </div>
    `,Te.querySelector(".js-dismiss-link-preview")?.addEventListener("click",$=>{$.stopPropagation(),We=h,ze="",Te.style.display="none",Te.innerHTML="",A?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(h)}`).then($=>$.json()).then($=>{ze===h&&$&&!$.error&&(Nt.set(h,$),lt($,T,h))}).catch(()=>{})};A?.addEventListener("input",()=>{K(),Y(),A&&(A.style.height="auto",A.style.height=`${Math.min(A.scrollHeight,120)}px`),clearTimeout(Re),Re=setTimeout(it,320)}),A?.value.trim()&&it(),document.addEventListener("click",d=>{if(!le||le.style.display==="none")return;let u=d.target;!le.contains(u)&&u.id!=="btn-trigger-slash-menu"&&u!==A&&(le.style.display="none")}),A?.addEventListener("keydown",d=>{if(le&&le.style.display!=="none"){let u=Array.from(me?.querySelectorAll(".slash-command-item")||[]);if(d.key==="Escape"){le.style.display="none";return}if(d.key==="ArrowDown"){d.preventDefault(),u.length>0&&(u[G]?.classList.remove("active"),G=(G+1)%u.length,u[G]?.classList.add("active"),u[G]?.scrollIntoView({block:"nearest"}));return}if(d.key==="ArrowUp"){d.preventDefault(),u.length>0&&(u[G]?.classList.remove("active"),G=(G-1+u.length)%u.length,u[G]?.classList.add("active"),u[G]?.scrollIntoView({block:"nearest"}));return}if(d.key==="Tab"||d.key==="Enter"&&!d.shiftKey){d.preventDefault();let h=u[G]||u[0];if(h){let T=Number(h.getAttribute("data-qr-id")),E=e.quickReplies.find($=>$.id===T);if(E){I(E);return}}}}if(d.key==="Enter"&&!d.shiftKey){if(d.preventDefault(),d.isComposing||d.keyCode===229)return;v?.requestSubmit()}});let po=async d=>{let u=d.clipboardData?.items;if(!(!u||u.length===0)){for(let h=0;h<u.length;h++){let T=u[h];if(T.type.indexOf("image")!==-1||T.kind==="file"&&T.type.startsWith("image/")){let E=T.getAsFile();if(E){d.preventDefault();try{let $=await an(E);e.pendingAttachment={media_type:"image",media_url:$,media_filename:E.name||`captura_${Date.now()}.png`,media_mimetype:E.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),C("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch($){C("Error al procesar imagen pegada",$.message,"danger")}return}}}setTimeout(it,80)}};A?.addEventListener("paste",po),v?.addEventListener("submit",async d=>{if(d.preventDefault(),!ie)return;if(ze="",We="",Te&&(Te.style.display="none",Te.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!A?.value.trim()){Ue();return}let T=A?.value.trim()||"",E=e.pendingAttachment;if(!T&&!E){A?.focus();return}A&&(A.value="",A.style.height="auto",A.focus()),e.pendingAttachment=null,le&&(le.style.display="none"),Y();let $=e.replyingTo?.id||null,se=e.replyingTo?.sender||"",ye=e.replyingTo?.body||"",ve=e.replyingTo?.media_url||"",Le=e.replyingTo?.media_type||"none";e.replyingTo=null;let ce=new Date,ee=String(ce.getHours()).padStart(2,"0"),xe=String(ce.getMinutes()).padStart(2,"0"),Be=-Date.now(),Ne=ie.id,et={id:Be,conversation_id:Ne,sender_type:"agent",sender_name:"Agente",body:T||(E?`[${E.media_type}]`:""),delivery_via:ie.octuvia_conversation_id?"octuvia":"meta",time_label:`${ee}:${xe}`,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",delivery_status:"queued",created_at:ce.toISOString(),reply_to_id:$,reply_to_sender:se,reply_to_body:ye,reply_to_media_url:ve,reply_to_media_type:Le};e.messages=[...e.messages,et],Ye.set(Ne,e.messages),ie.last_message_text=T||E?.media_filename||"Archivo adjunto",ie.last_message_time=`${ee}:${xe}`,e.lastSentMessageId=Be,a(),document.querySelector(`.chat-msg-row[data-id="${Be}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let qe=`/api/inbox/conversations/${Ne}/messages`,Ke={body:T,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",reply_to_id:$,reply_to_sender:se,reply_to_body:ye,reply_to_media_url:ve,reply_to_media_type:Le},tt=!!(E&&E.media_url.length>7e5),He=tt?rs(E?.media_filename||"archivo"):null,dt;try{dt=tt?await cs(qe,Ke,st=>He?.update(st)):await n(qe,{method:"POST",body:JSON.stringify(Ke)})}finally{He?.done()}if(dt?.message?.id){let st=dt.message;e.lastSentMessageId=st.id;let kt=Ye.get(Ne)||e.messages,ut=kt.some(Ae=>Ae.id===st.id)?kt.filter(Ae=>Ae.id!==Be):kt.map(Ae=>Ae.id===Be?st:Ae);Ye.set(Ne,ut),e.selectedConversationId===Ne&&(e.messages=ut,a())}else o()}catch(qe){let tt=(Ye.get(Ne)||e.messages).map(He=>He.id===Be?{...He,delivery_status:"failed"}:He);Ye.set(Ne,tt),e.selectedConversationId===Ne&&(e.messages=tt,a()),C("Error al enviar mensaje",qe.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(d=>{d.addEventListener("click",u=>{u.stopPropagation();let h=Number(d.getAttribute("data-id")),T=d.getAttribute("data-sender")||"Contacto",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",se=d.getAttribute("data-media-url")||"";if(!h)return;e.replyingTo={id:h,sender:T,body:E,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(d=>{d.addEventListener("dblclick",u=>{u.stopPropagation();let h=Number(d.getAttribute("data-id")),T=d.getAttribute("data-sender")||"Contacto",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",se=d.getAttribute("data-media-url")||"";if(!h)return;e.replyingTo={id:h,sender:T,body:E,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(d=>{d.addEventListener("click",u=>{u.stopPropagation();let h=d.getAttribute("data-target-id");if(!h)return;let T=document.querySelector(`.chat-msg-row[data-id="${h}"]`);T?(T.scrollIntoView({behavior:"smooth",block:"center"}),T.classList.remove("chat-msg-highlight-pulse"),T.offsetWidth,T.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{T.classList.remove("chat-msg-highlight-pulse")},2600)):C("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(d=>{d.addEventListener("click",u=>{u.stopPropagation();let h=Number(d.getAttribute("data-id")),T=d.getAttribute("data-sender")||"",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",se=d.getAttribute("data-media-url")||"",ye=d.getAttribute("data-media-filename")||"";h&&An({messageId:h,sender:T,body:E,mediaType:$,mediaUrl:se,mediaFilename:ye,sub:e,apiFetch:n,refreshInbox:o})})});let Nn=document.getElementById("chat-messages-scroller");Nn&&Nn.addEventListener("contextmenu",d=>{let h=d.target?.closest(".chat-msg-row");if(!h)return;d.preventDefault(),d.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(He=>He.remove());let T=Number(h.getAttribute("data-id")),E=h.getAttribute("data-sender")||"",$=h.getAttribute("data-body")||"",se=h.getAttribute("data-media-type")||"none",ye=h.getAttribute("data-media-url")||"",ve=h.getAttribute("data-media-filename")||"",Le=h.getAttribute("data-is-incoming")==="true",ce=h.getAttribute("data-is-deleted")==="true";if(!T||ce)return;let ee=document.createElement("div");ee.className="chat-msg-context-menu";let xe=!Le&&!ce&&(se==="none"||!!$);ee.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${x("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${x("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${x("forward",14)}
          <span>Reenviar</span>
        </button>
        ${xe?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${x("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${x("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(ee);let Be=195,Ne=xe?210:170,et=d.clientX,Ge=d.clientY;et+Be>window.innerWidth&&(et=window.innerWidth-Be-12),Ge+Ne>window.innerHeight&&(Ge=window.innerHeight-Ne-12),ee.style.left=`${Math.max(10,et)}px`,ee.style.top=`${Math.max(10,Ge)}px`;let qe=()=>{ee.remove(),document.removeEventListener("click",Ke),document.removeEventListener("keydown",tt)},Ke=He=>{ee.contains(He.target)||qe()},tt=He=>{He.key==="Escape"&&qe()};setTimeout(()=>{document.addEventListener("click",Ke),document.addEventListener("keydown",tt)},10),ee.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{qe();let He=$||ye;if(He)try{await navigator.clipboard.writeText(He),C("Copiado","Contenido copiado al portapapeles.","info")}catch{C("Error","No se pudo copiar al portapapeles.","danger")}}),ee.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{qe(),e.replyingTo={id:T,sender:E,body:$,media_type:se,media_url:ye},a(),document.getElementById("chat-composer-input")?.focus()}),ee.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{qe(),An({messageId:T,sender:E,body:$,mediaType:se,mediaUrl:ye,mediaFilename:ve,sub:e,apiFetch:n,refreshInbox:o})}),ee.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{qe(),ss({messageId:T,currentBody:$,sub:e,apiFetch:n,refreshInbox:o})}),ee.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(qe(),await Dt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${T}`,{method:"DELETE"}),C("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(dt){C("Error al eliminar",dt.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",d=>{d.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let jt=document.getElementById("chat-main-column"),zt=document.getElementById("chat-dropzone-overlay");if(jt&&zt){let d=0;jt.addEventListener("dragenter",u=>{u.preventDefault(),u.stopPropagation(),d++,zt.style.display="flex"}),jt.addEventListener("dragover",u=>{u.preventDefault(),u.stopPropagation()}),jt.addEventListener("dragleave",u=>{u.preventDefault(),u.stopPropagation(),d--,d<=0&&(d=0,zt.style.display="none")}),jt.addEventListener("drop",async u=>{u.preventDefault(),u.stopPropagation(),d=0,zt.style.display="none";let h=u.dataTransfer?.files;if(!h||h.length===0)return;let T=h[0];if(T.type.startsWith("image/")){let E=e.conversations.find($=>$.id===e.selectedConversationId);ln({imageFile:T,onSend:async $=>{if(!E)return;let se=e.replyingTo?.id||null,ye=e.replyingTo?.sender||"",ve=e.replyingTo?.body||"",Le=e.replyingTo?.media_url||"",ce=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ee=await n(`/api/inbox/conversations/${E.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:$.caption||"",sender:"agent",media_type:"image",media_url:$.dataUrl,media_filename:$.filename,media_mimetype:"image/jpeg",reply_to_id:se,reply_to_sender:ye,reply_to_body:ve,reply_to_media_url:Le,reply_to_media_type:ce})});if(ee?.message?.id&&(e.lastSentMessageId=ee.message.id),await o(),e.lastSentMessageId){let xe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);xe&&(xe.scrollIntoView({behavior:"smooth",block:"end"}),xe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{xe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ee?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ee){C("Error enviando imagen",ee.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let E=await an(T);e.pendingAttachment={media_type:Fa(T.type),media_url:E,media_filename:T.name,media_mimetype:T.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(E){C("Error adjuntando archivo",E.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",V),document.querySelectorAll(".js-open-media-lightbox").forEach(d=>{d.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation();let h=d.getAttribute("data-media-type")||"image",T=d.getAttribute("data-media-url")||"",E=d.getAttribute("data-media-title")||"Archivo adjunto";T&&ts({mediaType:h,mediaUrl:T,mediaTitle:E})})});let zn=document.getElementById("chat-messages-scroller");zn&&ns(zn,d=>{e.replyingTo=d,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(C("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),to()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let d=document.getElementById("inbox-notification-banner");d&&(d.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(d=>{d.addEventListener("click",()=>{j&&(j.style.display="none"),M&&(M.style.display="none"),as({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),Xi().catch(()=>{})}function io(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(Gn({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{C("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),rn(),i.wa_active_mode==="qr"&&(on=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){rn();return}try{let s=(await n("/api/connections")).connections,c=e.connections?.wa_qr_status,l=e.connections?.wa_qr_session_code;if(c!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,C("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==c||s.wa_qr_session_code!==l){e.connections=s;let p=document.getElementById("wa-real-qr-img");p&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?p.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let c=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=c.connections,C(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(c){C("Error cambiando modalidad",c.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let c=document.getElementById("conn-wa-qr-phone")?.value,l=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:c})});e.connections=l.connections,C("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(c){C("Error generando QR",c.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Dt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,C("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){C("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),C("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-fb-token")?.value?.trim(),l=document.getElementById("conn-fb-page-id")?.value?.trim(),p=document.getElementById("conn-fb-page-name")?.value?.trim();try{let y=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:c,page_id:l,page_name:p})});e.connections=y.connections,C("Facebook Conectado y Verificado",`P\xE1gina "${y.pageName}" vinculada exitosamente. Se sincronizaron ${y.syncedConversations} chats y ${y.syncedMessages} mensajes.`,"success"),o()}catch(y){C("Error al verificar Facebook",y.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,C("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-ig-username")?.value?.trim(),l=document.getElementById("conn-ig-id")?.value?.trim(),p=document.getElementById("conn-ig-token")?.value?.trim();try{let y=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:c,account_id:l,token:p})});e.connections=y.connections,C("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(y){C("Error al verificar Instagram",y.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,C("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-tt-handle")?.value?.trim(),l=document.getElementById("conn-tt-key")?.value?.trim(),p=document.getElementById("conn-tt-token")?.value?.trim();try{let y=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:c,client_key:l,token:p})});e.connections=y.connections,C("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(y){C("Error al verificar TikTok",y.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,C("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=l=>document.getElementById(l)?.value?.trim(),s=l=>document.getElementById(l)?.checked,c={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let l=await n("/api/connections",{method:"PUT",body:JSON.stringify(c)});e.connections=l.connections,C("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(l){C("Error guardando conexiones",l.message,"danger")}}))}var Ie={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"whatsapp",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function ps(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function cn(t,e={}){let n=ps(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),c={};try{c=s?JSON.parse(s):{}}catch{c={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(c.error||c.message||`Error HTTP ${a.status}`);return c}async function ro(){let t=Ie.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Ie.messageLimit||250}`:"/api/inbox",n=await cn(e);Ie.conversations=n.conversations||[],Ie.messages=n.messages||[],Ie.connections=n.connections||null,Ie.quickReplies=n.quickReplies||[],Ie.tags=n.tags||[],Ie.notes=n.notes||[],Ie.users=n.users||[],!Ie.selectedConversationId&&Ie.conversations.length>0&&window.innerWidth>768&&(Ie.selectedConversationId=Ie.conversations[0].id)}function ms(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Ie.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function co(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Ie.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var so=null;function Rn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;co(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&so===Ie.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Za(Ie,s,!0),ms(),oo({sub:Ie,apiFetch:cn,refreshInbox:async()=>{await ro(),Rn()},goToConnectionsTab:()=>{let p=window;typeof p.switchTab=="function"&&p.switchTab("settings"),typeof p.switchConfigSubTab=="function"&&p.switchConfigSubTab("connections"),setTimeout(()=>{uo()},60)},rerender:()=>Rn()});let c=document.getElementById("chat-messages-scroller");if(c)if(!n||i){c.scrollTop=c.scrollHeight;let y=Date.now()+4e3,f=!0,b=()=>{f&&Date.now()<y&&(c.scrollTop=c.scrollHeight)};c.addEventListener("load",b,!0),c.addEventListener("loadedmetadata",b,!0);let w=()=>{f=!1};c.addEventListener("wheel",w,{passive:!0,once:!0}),c.addEventListener("touchmove",w,{passive:!0,once:!0})}else c.scrollTop=o;let l=document.querySelector(".inbox-conversations-list");l&&a>0&&(l.scrollTop=a),so=Ie.selectedConversationId}function lo(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=eo(Ie.connections,!0),io({sub:Ie,apiFetch:cn,rerender:()=>lo()}))}var On=!1;async function gs(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){On||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!On)&&(await ro(),On=!0),Rn()}catch(n){e.innerHTML=`
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:320px;padding:24px;text-align:center;">
        <div class="pro-card" style="max-width:420px;width:100%;padding:24px;border-radius:16px;display:flex;flex-direction:column;align-items:center;gap:12px;">
          <p style="color:#ef4444;font-weight:600;font-size:15px;margin:0;">No se pudo cargar la bandeja de mensajes</p>
          <p style="color:var(--text-muted,#cbd5e1);font-size:12px;margin:0;line-height:1.5;">${n.message}</p>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:4px;">
            <button type="button" class="btn btn-primary" onclick="window.TurboOmnichannel?.mountInbox(true)">Reintentar</button>
            <button type="button" class="btn btn-secondary" onclick="window.location.reload()">Recargar</button>
            <button type="button" class="btn btn-secondary" onclick="window.switchTab?.('dashboard')">Ir al Dashboard</button>
          </div>
        </div>
      </div>
    `}}}async function uo(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Ie.connections){let n=await cn("/api/connections");Ie.connections=n.connections}lo()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?co(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:gs,mountConnections:uo,getState:()=>Ie,setStatusFilter:(st)=>{Ie.statusFilter=st||"active";Rn()}};})();
