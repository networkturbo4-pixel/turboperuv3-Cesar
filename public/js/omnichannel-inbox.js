"use strict";(()=>{function C(t,e,n="info"){let o=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,o);return}console.log(`[Toast ${o}] ${t}: ${e}`)}function Xt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let o=document.createElement("dialog");o.id="omnichannel-confirm-dialog",o.className="crm-modal-surface",o.setAttribute("data-style","modern-clean"),o.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";o.innerHTML=`
      <div style="padding:20px 22px;">
        <h3 style="margin:0 0 8px 0;font-size:16px;font-weight:700;">${t.title}</h3>
        <p style="margin:0 0 18px 0;font-size:13px;line-height:1.5;opacity:0.85;">${t.message}</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="omni-confirm-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.cancelText||"Cancelar"}
          </button>
          <button type="button" id="omni-confirm-ok" style="padding:8px 16px;border-radius:10px;border:none;background:${i};color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.confirmText||"Confirmar"}
          </button>
        </div>
      </div>
    `,document.body.appendChild(o);let a=s=>{try{o.close()}catch{}o.remove(),e(s)};o.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>a(!1)),o.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>a(!0)),o.addEventListener("cancel",s=>{s.preventDefault(),a(!1)}),typeof o.showModal=="function"?o.showModal():a(window.confirm(`${t.title}

${t.message}`))})}var sa={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function k(t,e=16,n=""){let o=sa[t]||sa.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var ra={all:"fa-regular fa-comments",whatsapp:"fa-brands fa-whatsapp",whatsapp2:"fa-brands fa-whatsapp",facebook:"fa-brands fa-facebook-messenger",instagram:"fa-brands fa-instagram",tiktok:"fa-brands fa-tiktok"};function Ze(t,e=18,n=""){return`<i class="${ra[t]||ra.whatsapp} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function Bo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],l=(a.x+s.x)/2,p=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,l,p)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function Qt(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),l=Math.min(a,s/2);t.beginPath(),t.moveTo(e+l,n),t.lineTo(e+o-l,n),t.quadraticCurveTo(e+o,n,e+o,n+l),t.lineTo(e+o,n+i-l),t.quadraticCurveTo(e+o,n+i,e+o-l,n+i),t.lineTo(e+l,n+i),t.quadraticCurveTo(e,n+i,e,n+i-l),t.lineTo(e,n+l),t.quadraticCurveTo(e,n,e+l,n),t.closePath()}function wn(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let l=new Image;l.onload=()=>{s(l)},l.src=String(a.result)},a.readAsDataURL(e);function s(l){let p=0,u="#10b981",g=7,f="none",h=[],v=[],y=[],m=null,$=!1,_=!1,j=null,L=0,I=0,r=0,A=0,T=0,q=0,R=36,B=0,U=null,D=0,X=0,ye=0,be=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${k("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${k("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${k("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${k("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((N,W)=>`
                    <button type="button" class="wa-color-swatch ${W===0?"active":""}" style="background-color:${N};" data-color="${N}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${k("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${k("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${k("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${k("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${k("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${k("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${k("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${k("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(N=>`
                <button type="button" class="wa-emoji-item" data-emoji="${N}">${N}</button>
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
              ${k("smile",18)}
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
            ${k("send",19)}
          </button>
        </footer>
      </div>
    `;let H=i.querySelector("#wa-photo-canvas"),w=H.getContext("2d"),ae=i.querySelector("#wa-editor-viewport"),Le=i.querySelector("#wa-stickers-popover"),se=i.querySelector("#wa-caption-input"),we=i.querySelector("#wa-btn-delete-selected"),F=i.querySelector("#wa-input-modal"),fe=i.querySelector("#wa-input-modal-title"),pe=i.querySelector("#wa-input-modal-text"),Me=i.querySelector("#wa-input-modal-cancel"),G=i.querySelector("#wa-input-modal-confirm"),xe=null;function le(N,W){return new Promise(z=>{fe.textContent=N,pe.value=W,F.style.display="flex",pe.focus(),pe.select(),xe=z})}let je=N=>{F.style.display="none",xe&&(xe(N),xe=null)};Me.addEventListener("click",()=>je(null)),G.addEventListener("click",()=>je(pe.value.trim()||null)),pe.addEventListener("keydown",N=>{N.key==="Enter"?(N.preventDefault(),je(pe.value.trim()||null)):N.key==="Escape"&&je(null)});function M(){y.push({objects:JSON.parse(JSON.stringify(h)),strokes:JSON.parse(JSON.stringify(v))}),y.length>25&&y.shift()}function V(){let N=p===90||p===270,W=N?l.naturalHeight:l.naturalWidth,z=N?l.naturalWidth:l.naturalHeight,O=Math.min(ae.clientWidth-20,960),ne=Math.min(ae.clientHeight-20,680),te=Math.min(O/W,ne/z,1);H.width=W,H.height=z,H.style.width=`${Math.round(W*te)}px`,H.style.height=`${Math.round(z*te)}px`,K()}function K(){w.clearRect(0,0,H.width,H.height),w.save(),w.translate(H.width/2,H.height/2),w.rotate(p*Math.PI/180);let N=p===90||p===270,W=N?H.height:H.width,z=N?H.width:H.height;w.drawImage(l,-W/2,-z/2,W,z),w.restore();for(let O of v)Bo(w,O);for(let O of h){w.save(),w.translate(O.x+O.width/2,O.y+O.height/2),w.rotate(O.rotation);let ne=O.width/2,te=O.height/2;if(O.type==="rect")w.lineWidth=O.strokeWidth||6,w.strokeStyle=O.color,w.strokeRect(-ne,-te,O.width,O.height);else if(O.type==="circle")w.beginPath(),w.lineWidth=O.strokeWidth||6,w.strokeStyle=O.color,w.ellipse(0,0,Math.abs(ne),Math.abs(te),0,0,Math.PI*2),w.stroke();else if(O.type==="arrow"){let J=O.strokeWidth||7;w.beginPath(),w.lineWidth=J,w.strokeStyle=O.color,w.fillStyle=O.color,w.moveTo(-ne,0),w.lineTo(ne-J*2.5,0),w.stroke(),w.beginPath(),w.moveTo(ne,0),w.lineTo(ne-J*3.5,-J*2),w.lineTo(ne-J*3.5,J*2),w.closePath(),w.fill()}else if(O.type==="text")w.font=`bold ${O.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.fillStyle=O.color,w.textAlign="center",w.textBaseline="middle",w.shadowColor="rgba(0,0,0,0.85)",w.shadowBlur=Math.round((O.fontSize||36)*.2),w.fillText(O.text||"",0,0);else if(O.type==="emoji")w.font=`${O.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(O.text||"\u2B50",0,0);else if(O.type==="location"){let J=O.width,ue=O.height,_e=ue/2,$e=ue/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.28)",w.shadowBlur=Math.round(14*$e),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*$e);let Ae=O.cardStyle==="dark";Ae?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Qt(w,-ne,-te,J,ue,_e),w.fill(),w.restore(),w.strokeStyle=Ae?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=Ae?1.5:1,Qt(w,-ne,-te,J,ue,_e),w.stroke();let Te=$e,Fe=-ne+20*Te+6*Te,Ve=-2*Te;w.save(),w.translate(Fe,Ve),w.scale(Te,Te),w.beginPath(),w.ellipse(0,11,4.5,2,0,0,Math.PI*2),w.fillStyle="rgba(0, 0, 0, 0.22)",w.fill(),w.beginPath(),w.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),w.lineTo(0,9.5),w.closePath(),w.fillStyle=O.color&&O.color!=="#ffffff"&&O.color!=="#000000"?O.color:"#ef4444",w.fill(),w.beginPath(),w.arc(0,-3,3,0,Math.PI*2),w.fillStyle="#ffffff",w.fill(),w.restore();let Re=Fe+17*Te;w.font=`bold ${O.fontSize||Math.round(20*Te)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=Ae?"#ffffff":"#0f172a",w.fillText(O.text||"Lima, Per\xFA",Re,0)}else if(O.type==="clock"){let J=O.width,ue=O.height,_e=ue/2,$e=ue/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.32)",w.shadowBlur=Math.round(14*$e),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*$e);let Ae=O.cardStyle!=="white";Ae?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Qt(w,-ne,-te,J,ue,_e),w.fill(),w.restore(),w.strokeStyle=Ae?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=Ae?1.5:1,Qt(w,-ne,-te,J,ue,_e),w.stroke();let Te=-ne+20*$e+6*$e,Fe=0,Ve=9.8*$e;w.beginPath(),w.arc(Te,Fe,Ve,0,Math.PI*2),w.fillStyle=Ae?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",w.fill(),w.strokeStyle=O.color&&O.color!=="#ffffff"&&O.color!=="#000000"?O.color:Ae?"#38bdf8":"#2563eb",w.lineWidth=2*$e,w.stroke(),w.beginPath(),w.arc(Te,Fe,1.8*$e,0,Math.PI*2),w.fillStyle=Ae?"#38bdf8":"#2563eb",w.fill();let Re=(O.text||"12:00").split(":"),Ke=parseInt(Re[0],10)||12,Ge=parseInt(Re[1],10)||0,Ne=(Ke%12+Ge/60)*(Math.PI/6)-Math.PI/2,ot=Ge*(Math.PI/30)-Math.PI/2;w.beginPath(),w.moveTo(Te,Fe),w.lineTo(Te+Math.cos(Ne)*(Ve*.54),Fe+Math.sin(Ne)*(Ve*.54)),w.strokeStyle=Ae?"#ffffff":"#0f172a",w.lineWidth=2.2*$e,w.lineCap="round",w.stroke(),w.beginPath(),w.moveTo(Te,Fe),w.lineTo(Te+Math.cos(ot)*(Ve*.78),Fe+Math.sin(ot)*(Ve*.78)),w.strokeStyle=Ae?"#38bdf8":"#2563eb",w.lineWidth=1.6*$e,w.lineCap="round",w.stroke();let $t=Te+17*$e;w.font=`bold ${O.fontSize||Math.round(24*$e)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=Ae?"#ffffff":"#0f172a",w.fillText(O.text||"12:00",$t,0)}if(m===O.id){let J=me(),ue=10*J,_e=Math.max(8*J,8),$e=26*J;w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*J,2),w.setLineDash([6*J,6*J]),w.strokeRect(-ne-ue,-te-ue,O.width+ue*2,O.height+ue*2),w.setLineDash([]);let Ae=[{x:-ne-ue,y:-te-ue},{x:ne+ue,y:-te-ue},{x:-ne-ue,y:te+ue},{x:ne+ue,y:te+ue}];for(let Te of Ae)w.beginPath(),w.arc(Te.x,Te.y,_e,0,Math.PI*2),w.fillStyle="#10b981",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*J,2),w.stroke();w.beginPath(),w.moveTo(0,-te-ue),w.lineTo(0,-te-ue-$e),w.strokeStyle="#3b82f6",w.lineWidth=Math.max(2*J,2),w.stroke(),w.beginPath(),w.arc(0,-te-ue-$e,_e,0,Math.PI*2),w.fillStyle="#3b82f6",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*J,2),w.stroke()}w.restore()}we&&(we.style.display=m?"inline-flex":"none")}function me(){let N=H.getBoundingClientRect();return N.width?H.width/N.width:1}function Q(N){let W=H.getBoundingClientRect(),z="touches"in N&&N.touches.length>0?N.touches[0].clientX:N.clientX,O="touches"in N&&N.touches.length>0?N.touches[0].clientY:N.clientY,ne=H.width/W.width,te=H.height/W.height;return{x:(z-W.left)*ne,y:(O-W.top)*te}}function ce(N,W){let z=me(),O=Math.max(30*z,30),ne=26*z;for(let te=h.length-1;te>=0;te--){let J=h[te],ue=J.x+J.width/2,_e=J.y+J.height/2,$e=N-ue,Ae=W-_e,Te=Math.cos(-J.rotation),Fe=Math.sin(-J.rotation),Ve=$e*Te-Ae*Fe,Re=$e*Fe+Ae*Te,Ke=J.width/2,Ge=J.height/2,Ne=10*z;if(m===J.id){if(Math.hypot(Ve,Re-(-Ge-Ne-ne))<=O)return{hitObject:J,handle:"rotate"};let ot=[{x:-Ke-Ne,y:-Ge-Ne},{x:Ke+Ne,y:-Ge-Ne},{x:-Ke-Ne,y:Ge+Ne},{x:Ke+Ne,y:Ge+Ne}];for(let $t of ot)if(Math.hypot(Ve-$t.x,Re-$t.y)<=O)return{hitObject:J,handle:"scale"}}if(Math.abs(Ve)<=Ke+Ne+15*z&&Math.abs(Re)<=Ge+Ne+15*z)return{hitObject:J,handle:null}}return{hitObject:null,handle:null}}let ve=N=>{let{x:W,y:z}=Q(N);if(D=W,X=z,ye=W,be=z,f==="pencil"){M();let te=Math.max(1,Math.sqrt(Math.max(H.width,H.height)/720));U={color:u,width:Math.round(g*te),points:[{x:W,y:z}]},v.push(U),K(),N.cancelable&&N.preventDefault();return}let{hitObject:O,handle:ne}=ce(W,z);O?(m=O.id,L=W,I=z,r=O.x,A=O.y,T=O.width,q=O.height,R=O.fontSize||36,B=O.rotation||0,ne==="scale"||ne==="rotate"?(_=!0,j=ne):$=!0,K(),N.cancelable&&N.preventDefault()):(m=null,K())},Pe=N=>{let{x:W,y:z}=Q(N);if(ye=W,be=z,f==="pencil"&&U){let O=U.points[U.points.length-1];(!O||Math.hypot(W-O.x,z-O.y)>=2)&&(U.points.push({x:W,y:z}),K()),N.cancelable&&N.preventDefault();return}if($&&m){let O=h.find(ne=>ne.id===m);O&&(O.x=r+(W-L),O.y=A+(z-I),K()),N.cancelable&&N.preventDefault();return}if(_&&m&&j){let O=h.find(ne=>ne.id===m);if(O){let ne=r+T/2,te=A+q/2;if(j==="scale"){let J=Math.hypot(W-ne,z-te),ue=Math.max(20,Math.hypot(L-ne,I-te)),_e=J/ue,$e=Math.max(28,Math.round(T*_e)),Ae=Math.max(28,Math.round(q*_e));O.x=ne-$e/2,O.y=te-Ae/2,O.width=$e,O.height=Ae,R&&(O.fontSize=Math.max(14,Math.round(R*_e)))}else if(j==="rotate"){let J=Math.atan2(z-te,W-ne),ue=Math.atan2(I-te,L-ne);O.rotation=B+(J-ue)}K()}N.cancelable&&N.preventDefault()}},Je=()=>{let N=Math.hypot(D-ye,X-be);if(m&&!_&&!U&&N<8){let W=h.find(z=>z.id===m);W&&(W.type==="location"||W.type==="clock")&&(M(),W.cardStyle=W.cardStyle==="white"?"dark":"white",K())}f==="pencil"&&U&&(U=null),($||_)&&M(),$=!1,_=!1,j=null};H.addEventListener("mousedown",ve),window.addEventListener("mousemove",Pe),window.addEventListener("mouseup",Je),H.addEventListener("touchstart",ve,{passive:!1}),window.addEventListener("touchmove",Pe,{passive:!1}),window.addEventListener("touchend",Je,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(N=>{N.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(W=>W.classList.remove("active")),N.classList.add("active"),u=N.getAttribute("data-color")||"#10b981",m){let W=h.find(z=>z.id===m);W&&(M(),W.color=u,K())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(N=>{N.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(W=>W.classList.remove("active")),N.classList.add("active"),g=Number(N.getAttribute("data-width"))||7,m){let W=h.find(z=>z.id===m);if(W){M();let z=Math.max(1,Math.sqrt(Math.max(H.width,H.height)/720));W.strokeWidth=Math.round(g*z),K()}}})}),we.addEventListener("click",()=>{if(m){M();let N=h.findIndex(W=>W.id===m);N!==-1&&h.splice(N,1),m=null,K()}}),window.addEventListener("keydown",N=>{if((N.key==="Delete"||N.key==="Backspace")&&m){let W=document.activeElement;if(W===se||W===pe)return;M();let z=h.findIndex(O=>O.id===m);z!==-1&&h.splice(z,1),m=null,K()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(N=>{N.addEventListener("click",async()=>{let W=N.getAttribute("data-tool");if(W==="emoji"){Le.style.display=Le.style.display==="none"?"block":"none";return}if(Le.style.display="none",W==="pencil"){f=f==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(te=>te.classList.remove("active")),f==="pencil"&&N.classList.add("active");return}f="none",i.querySelectorAll(".wa-tool-pill").forEach(te=>te.classList.remove("active"));let z=Math.max(1,Math.max(H.width,H.height)/750),O=H.width/2,ne=H.height/2;if(W==="arrow"){M();let te=Math.round(180*z),J=Math.round(50*z),ue={id:`arrow_${Date.now()}`,type:"arrow",x:O-te/2,y:ne-J/2,width:te,height:J,rotation:0,color:u,strokeWidth:Math.round(g*z)};h.push(ue),m=ue.id,K()}else if(W==="rect"){M();let te=Math.round(180*z),J={id:`rect_${Date.now()}`,type:"rect",x:O-te/2,y:ne-te/2,width:te,height:te,rotation:0,color:u,strokeWidth:Math.round(g*z)};h.push(J),m=J.id,K()}else if(W==="circle"){M();let te=Math.round(180*z),J={id:`circle_${Date.now()}`,type:"circle",x:O-te/2,y:ne-te/2,width:te,height:te,rotation:0,color:u,strokeWidth:Math.round(g*z)};h.push(J),m=J.id,K()}else if(W==="text"){let te=await le("Escriba el texto para la foto:","Texto corporativo");if(te){M();let J=Math.round(38*z),ue=Math.round(Math.max(200,te.length*24)*z),_e=Math.round(60*z),$e={id:`text_${Date.now()}`,type:"text",text:te,x:O-ue/2,y:ne-_e/2,width:ue,height:_e,rotation:0,color:u,fontSize:J};h.push($e),m=$e.id,K()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(N=>{N.addEventListener("click",()=>{let W=N.getAttribute("data-emoji")||"\u2B50";Le.style.display="none",M();let z=Math.max(1,Math.max(H.width,H.height)/750),O=Math.round(100*z),ne={id:`emoji_${Date.now()}`,type:"emoji",text:W,x:H.width/2-O/2,y:H.height/2-O/2,width:O,height:O,rotation:0,color:u,fontSize:Math.round(64*z)};h.push(ne),m=ne.id,K()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let N=await le("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";M();let W=Math.max(1,Math.sqrt(Math.max(H.width,H.height)/720)),z=Math.round(18*W);w.font=`bold ${z}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let O=w.measureText(N),ne=Math.round(O.width+68*W),te=Math.round(48*W),J={id:`loc_${Date.now()}`,type:"location",text:N,x:H.width/2-ne/2,y:H.height/2-te/2,width:ne,height:te,rotation:0,color:u==="#ffffff"?"#ef4444":u,fontSize:z,cardStyle:"white"};h.push(J),m=J.id,K()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let N=new Date,W=`${String(N.getHours()).padStart(2,"0")}:${String(N.getMinutes()).padStart(2,"0")}`;M();let z=Math.max(1,Math.sqrt(Math.max(H.width,H.height)/720)),O=Math.round(22*z);w.font=`bold ${O}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let ne=w.measureText(W),te=Math.round(ne.width+68*z),J=Math.round(48*z),ue={id:`clock_${Date.now()}`,type:"clock",text:W,x:H.width/2-te/2,y:H.height/2-J/2,width:te,height:J,rotation:0,color:u==="#ffffff"?"#38bdf8":u,fontSize:O,cardStyle:"dark"};h.push(ue),m=ue.id,K()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{p=(p+90)%360,V()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(y.length>0){let N=y.pop();h.length=0,h.push(...N.objects),v.length=0,v.push(...N.strokes),m=null,K()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Ce(),o&&o()});let ke=()=>{m=null,K();let N=1440,W=H;if(H.width>N||H.height>N){let J=Math.min(N/H.width,N/H.height),ue=document.createElement("canvas");ue.width=Math.max(1,Math.round(H.width*J)),ue.height=Math.max(1,Math.round(H.height*J));let _e=ue.getContext("2d");_e&&(_e.imageSmoothingEnabled=!0,_e.imageSmoothingQuality="high",_e.drawImage(H,0,0,ue.width,ue.height),W=ue)}let z=W.toDataURL("image/webp",.8),O="webp";z.startsWith("data:image/webp")||(z=W.toDataURL("image/jpeg",.8),O="jpg");let ne=se.value.trim(),te=e.name.replace(/\.[^/.]+$/,"")+`-opt.${O}`;Ce(),n({dataUrl:z,filename:te,caption:ne})};i.querySelector("#wa-btn-send")?.addEventListener("click",ke),se.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),ke())});function Ce(){H.removeEventListener("mousedown",ve),window.removeEventListener("mousemove",Pe),window.removeEventListener("mouseup",Je),H.removeEventListener("touchstart",ve),window.removeEventListener("touchmove",Pe),window.removeEventListener("touchend",Je),i.remove()}V(),window.addEventListener("resize",V,{once:!0}),se.focus()}}function Ie(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Ho=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function ca(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${k("bot",20)}</span>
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
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",I=>{I.target===n&&o()});let i="config",a=null,s=!1,l=0,p=[],u=[],g="",f=null,h=()=>{n.querySelectorAll(".bot-tab-btn").forEach(I=>{I.classList.toggle("active",I.dataset.tab===i)})},v=async()=>{let I=await t("/api/bot/settings");a=I.settings,s=!!I.aiConfigured,l=Number(I.tokensUsedToday||0);let r=n.querySelector("#bot-studio-subtitle");r&&(r.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${l.toLocaleString()}`);let A=n.querySelector("#bot-studio-badges");A&&(A.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},y=async()=>{a||await v();let I=a,r=I.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},A=n.querySelector("#bot-studio-body");A.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${I.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${I.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${Ie(I.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(I.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(I.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(I.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(T=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${T}" ${(I.channels||[]).includes(T)?"checked":""} /> ${T.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Ie(I.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${Ho.map(T=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${T.id}" ${(r.days||[]).includes(T.id)?"checked":""} /> ${T.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${Ie(r.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${Ie(r.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${Ie(r.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Ie(I.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Ie((I.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,A.querySelector("#bot-config-form")?.addEventListener("submit",async T=>{T.preventDefault();let q=Array.from(A.querySelectorAll('input[name="bot-channels"]:checked')).map(X=>X.value),R=Array.from(A.querySelectorAll('input[name="bot-days"]:checked')).map(X=>Number(X.value)),B={enabled:A.querySelector("#bot-enabled").checked,aiEnabled:A.querySelector("#bot-ai-enabled").checked,botName:A.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(A.querySelector("#bot-pause-min").value||30),debounceMs:Number(A.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(A.querySelector("#bot-rate-limit").value||20),channels:q,personaPrompt:A.querySelector("#bot-persona").value,outOfHoursMessage:A.querySelector("#bot-ooh-msg").value,handoffKeywords:A.querySelector("#bot-handoff-kw").value.split(",").map(X=>X.trim()).filter(Boolean),businessHours:{days:R,start:A.querySelector("#bot-bh-start").value||"08:00",end:A.querySelector("#bot-bh-end").value||"20:00",timezone:A.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:r.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(B)})).settings;let D=A.querySelector("#bot-config-msg");D&&(D.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},m=async()=>{p=(await t("/api/bot/kb/articles")).articles||[];let r=n.querySelector("#bot-studio-body");r.innerHTML=`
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
          ${p.map(A=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Ie(A.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Ie(A.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${A.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Ie(A.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,r.querySelector("#kb-new-form")?.addEventListener("submit",async A=>{A.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:r.querySelector("#kb-new-title").value,category:r.querySelector("#kb-new-category").value,content:r.querySelector("#kb-new-content").value,keywords:r.querySelector("#kb-new-keywords").value})}),await m()}),r.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let A=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${A.articles} art\xEDculos, ${A.chunks} fragmentos.`)}),r.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let A=r.querySelector("#kb-search-input").value.trim();if(!A)return;let T=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:A})}),q=r.querySelector("#kb-search-results");q.style.display="block",q.innerHTML=(T.hits||[]).length?T.hits.map(R=>`<div style="margin-bottom:0.4rem;"><strong>${Ie(R.title)}</strong> (${R.score}): ${Ie(R.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),r.querySelectorAll(".btn-kb-del").forEach(A=>{A.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${A.dataset.id}`,{method:"DELETE"}),await m()})})},$=async()=>{let[I,r]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),A=I.claims||[],T=r.tickets||[],q=n.querySelector("#bot-studio-body");q.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${A.length})</h4>
          ${A.length===0?`<div class="bot-empty-state">${k("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${A.map(R=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${R.id} \xB7 ${Ie(R.customer_name)}</strong> (${Ie(String(R.method||"").toUpperCase())}) \u2014 <strong>${Number(R.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Ie(R.operation_code||"-")} \xB7 Estado: <strong>${Ie(R.status)}</strong></div>
                      </div>
                      ${R.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${R.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${R.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Ie(R.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${T.length})</h4>
          ${T.length===0?`<div class="bot-empty-state">${k("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${T.map(R=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${R.id} \xB7 ${Ie(R.subject)}</strong> (${Ie(R.customer_name)})
                        <div class="bot-studio-subtitle">${Ie(R.category)} \xB7 Estado: <strong>${Ie(R.status)}</strong></div>
                      </div>
                      ${R.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${R.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,q.querySelectorAll(".btn-claim-act").forEach(R=>{R.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${R.dataset.id}`,{method:"PUT",body:JSON.stringify({status:R.dataset.status})}),await $()})}),q.querySelectorAll(".btn-ticket-resolve").forEach(R=>{R.addEventListener("click",async()=>{await t(`/api/bot/tickets/${R.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await $()})})},_=()=>{let I=n.querySelector("#bot-studio-body");I.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${u.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':u.map(r=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${r.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Ie(r.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,I.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{u=[],g="",f=null,_()}),I.querySelector("#sim-form")?.addEventListener("submit",async r=>{r.preventDefault();let A=I.querySelector("#sim-input"),T=I.querySelector("#sim-phone").value.trim(),q=A.value.trim();if(!q)return;A.value="";let R=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:q,phone:T,customerId:f,pendingFlow:g,history:u})});u.push({senderType:"contact",body:q});let B=R.decision||{},U=B.handoff?`[Traspaso a humano: ${B.reason||""}]`:B.text||"(sin respuesta)";u.push({senderType:"bot",body:U}),g=R.nextPendingFlow||"",f=R.nextCustomerId??f,_();let D=n.querySelector("#sim-trace");D&&(D.textContent=`Ruta: ${B.path} \xB7 Intenci\xF3n: ${B.intent} \xB7 Herramientas: ${(B.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${B.tokens||0} \xB7 Latencia: ${R.latencyMs}ms`)})},j=async()=>{let r=(await t("/api/bot/runs?limit=30")).runs||[],A=n.querySelector("#bot-studio-body");A.innerHTML=r.length?`<div style="display:grid;gap:0.5rem;">${r.map(T=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${T.conversation_id??"-"} \xB7 ${Ie(T.path)} (${Ie(T.intent)})</strong>
                <span class="bot-studio-subtitle">${T.tokens||0} tok \xB7 ${T.latency_ms||0}ms</span>
              </div>
              ${T.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Ie(T.reply_text.slice(0,180))}</div>`:""}
              ${T.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Ie(T.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${k("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},L=async I=>{i=I,h(),I==="config"?await y():I==="kb"?await m():I==="ops"?await $():I==="sim"?_():await j()};n.querySelectorAll(".bot-tab-btn").forEach(I=>{I.addEventListener("click",()=>{L(I.dataset.tab)})}),await v(),await L("config")}function oe(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function Se(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function la(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(y,m)=>{let $=a.filter(j=>j.platform===y),_=[`<option value="">\u2014 Seleccionar cuenta ${y} \u2014</option>`,...$.map(j=>`<option value="${oe(j.id)}" ${j.id===m?"selected":""}>${oe(j.display_name||j.name||j.phone_number||j.username||j.id)} (${oe(j.status||"active")})</option>`)];return m&&!$.some(j=>j.id===m)&&_.push(`<option value="${oe(m)}" selected>${oe(m)}</option>`),_.join("")},l=t.octuvia_whatsapp_account_id||"",p=t.octuvia_facebook_account_id||"",u=t.octuvia_instagram_account_id||"",g=a.filter(y=>y.platform==="whatsapp"),f=a.find(y=>y.id===p),h=a.find(y=>y.id===u),v=g.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${g.map(y=>{let m=y.id===l,$=y.display_name||y.name||y.phone_number||y.id,_=y.phone_number&&y.phone_number!==$?y.phone_number:"",j=y.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${m?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${j?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${oe($)}</span>
                    ${m?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${oe(_||y.id)}${y.quality_rating?` \xB7 ${oe(y.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${oe(y.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${oe(y.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${oe(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${oe(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${oe(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${oe(i)}</code>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${g.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${l||g.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${g.length>1?`${g.length} l\xEDneas`:l||g.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${v}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",l)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${oe(l)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${oe(f?.display_name||f?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${p?"on":"off"}">
              <span class="status-dot"></span>
              <span>${p?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${s("facebook",p)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${oe(p)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${oe(h?.username||h?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${u?"on":"off"}">
              <span class="status-dot"></span>
              <span>${u?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${s("instagram",u)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${oe(u)}" ${n} />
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
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${oe(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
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
  `}function da(t){let e=document.getElementById("octuvia-status-feedback"),n=(y,m="info")=>{e&&(e.textContent=y,e.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let y=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(y),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${y}`,"info")}});let o=(y,m)=>{let $=document.getElementById(y),_=document.getElementById(m);$?.addEventListener("change",()=>{_&&$.value&&(_.value=$.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(y,m)=>document.getElementById(m)?.value?.trim()||document.getElementById(y)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let y={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await Se("/api/octuvia/config",{method:"PUT",body:JSON.stringify(y)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(y){n(`Error guardando Octuvia: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let y=await Se("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${y.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(y){n(`Error de conexi\xF3n: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let y=await Se("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${y.accounts?.length||0} cuentas, ${y.syncedConversations||0} conversaciones, ${y.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(y){n(`Error al sincronizar: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let y=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let m=await Se("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:y,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${m.id||"ok"}) en ${y}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(y){n(`Error registrando webhook: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let m=(await Se("/api/octuvia/webhook-endpoints"))?.data||[],$=m.find(_=>String(_.url||"").includes(window.location.host))||m[0];if(!$?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await Se(`/api/octuvia/webhook-endpoints/${encodeURIComponent($.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${$.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(y){n(`Error probando webhook: ${y.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(y=>{y.addEventListener("click",async()=>{let m=y.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${m}...`);let $=m==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,_=await Se("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:m,...$?{onboarding:$}:{}})});_?.url?(window.open(_.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${m} (${_.id||""}).`,"success")):n(`Connect link creado (${_.id||"ok"}).`,"success")}catch($){n(`Error creando connect link: ${$.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(y=>{y.addEventListener("click",async()=>{let m=y.dataset.channel||"",$=m==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):m==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${m||"Octuvia"}...`);let _=await Se("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...$?{accountId:$}:{}})});n(`Sincronizado (${m}): ${_.syncedConversations||0} conversaciones, ${_.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(_){n(`Error sincronizando ${m}: ${_.message}`,"error")}})});let a=async y=>{if(!y){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await Se(`/api/octuvia/accounts/${encodeURIComponent(y)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(m){n(`Error al reconectar: ${m.message}`,"error")}},s=async y=>{if(!y){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let m=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),$=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),_=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(m||$)&&await Se(`/api/octuvia/accounts/${encodeURIComponent(y)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...m?{about:m}:{},...$?{description:$}:{}})}),_&&await Se(`/api/octuvia/accounts/${encodeURIComponent(y)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:_})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(j){n(`Error actualizando perfil WA: ${j.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let y=window.prompt("WhatsApp Business Account ID (waba_id):");if(!y)return;let m=window.prompt("Phone Number ID (phone_number_id):");if(!m)return;let $=window.prompt("System User Access Token (access_token):");if(!$)return;let _=window.prompt("Meta App Secret (app_secret):");if(!_)return;let j=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await Se("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:y,phone_number_id:m,access_token:$,app_secret:_,name:j})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(L){n(`Error conectando credenciales: ${L.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(y=>{y.addEventListener("click",()=>{a(y.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(y=>{y.addEventListener("click",()=>{s(y.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Zt()});let l=document.getElementById("vps-storage-feedback"),p=(y,m="info")=>{l&&(l.textContent=y,l.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)},u=async()=>{if(document.getElementById("vps-media-storage-card"))try{let y=await Se("/api/media/storage/stats"),m=y?.stats,$=y?.settings;if(m){let _=document.getElementById("vps-storage-summary-pill");_&&(_.innerHTML=`<span class="status-dot"></span><span>${m.totalFiles} archivos \xB7 ${m.totalMB} MB en VPS</span>`);let j=q=>q?`${q.count} (${q.mb} MB)`:"0 (0 MB)",L=document.getElementById("vps-stat-image"),I=document.getElementById("vps-stat-video"),r=document.getElementById("vps-stat-audio"),A=document.getElementById("vps-stat-document"),T=document.getElementById("vps-stat-other");if(L&&(L.textContent=j(m.byType?.image)),I&&(I.textContent=j(m.byType?.video)),r&&(r.textContent=j(m.byType?.audio)),A&&(A.textContent=j(m.byType?.document)),T){let q=m.byType?.sticker||{count:0,mb:0},R=m.byType?.other||{count:0,mb:0};T.textContent=`${q.count+R.count} (${Number((q.mb+R.mb).toFixed(2))} MB)`}}if($){let _=document.getElementById("vps-media-enabled"),j=document.getElementById("vps-media-compress"),L=document.getElementById("vps-media-public-url"),I=document.getElementById("vps-auto-cleanup-enabled"),r=document.getElementById("vps-auto-cleanup-days");_&&(_.checked=$.vpsStorageEnabled!==!1),j&&(j.checked=$.compressEnabled!==!1),L&&(L.value=$.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),I&&(I.checked=!!$.autoCleanupEnabled),r&&$.autoCleanupDays&&(r.value=String($.autoCleanupDays));let A=new Set($.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(T=>{let q=T;q.checked=A.has(q.value)})}}catch{let y=document.getElementById("vps-storage-summary-pill");y&&(y.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};u(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{p("Guardando ajustes de almacenamiento VPS...");let y=[];document.querySelectorAll(".js-vps-cleanup-type").forEach($=>{let _=$;_.checked&&y.push(_.value)});let m={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:y};await Se("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(m)}),p("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await u()}catch(y){p(`Error guardando ajustes VPS: ${y.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let y=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),m=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(_=>{let j=_;j.checked&&m.push(j.value)}),m.length===0){p("Selecciona al menos un tipo de archivo para limpiar.","error");return}let $=y===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${y} d\xEDas`;if(window.confirm(`\xBFEliminar ${$} (${m.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{p("Eliminando archivos antiguos del VPS...");let _=await Se("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:y,types:m})});p(`Limpieza completada: ${_.deletedFiles||0} archivo(s) eliminado(s), ${_.freedMB||0} MB liberados.`,"success"),await u()}catch(_){p(`Error en limpieza manual: ${_.message}`,"error")}});let g=document.getElementById("smartolt-feedback"),f=(y,m="info")=>{g&&(g.textContent=y,g.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)},h=y=>{let m=document.getElementById("smartolt-olts-list");if(m){if(!Array.isArray(y)||y.length===0){m.style.display="none";return}m.style.display="flex",m.innerHTML=y.map($=>`
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid var(--widget-border);background:var(--surface-subtle,rgba(148,163,184,0.08));font-size:0.76rem;font-weight:600;">
          <span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>
          <span>${oe($.name)}</span>
          ${$.ip?`<span style="font-weight:400;color:var(--text-muted);">${oe($.ip)}</span>`:""}
          ${$.env_temp?`<span style="color:#f59e0b;">${oe($.env_temp)}</span>`:""}
        </span>
      `).join("")}},v=async()=>{if(document.getElementById("smartolt-config-card"))try{let m=(await Se("/api/smartolt/config"))?.config;if(!m)return;let $=document.getElementById("smartolt-enabled-toggle"),_=document.getElementById("smartolt-subdomain"),j=document.getElementById("smartolt-api-key"),L=document.getElementById("smartolt-status-pill");if($&&($.checked=!!m.enabled),_&&(_.value=m.subdomain||""),j&&m.apiKeyMasked&&(j.placeholder=m.apiKeyMasked),L){let I=!!(m.enabled&&m.subdomain&&m.hasApiKey);L.className=`micro-perm-pill ${I?"on":"off"}`,L.innerHTML=`<span class="status-dot"></span><span>${I?"SmartOLT Activo":"Sin configurar"}</span>`}m.enabled&&m.subdomain&&m.hasApiKey&&Se("/api/smartolt/olts").then(I=>h(I?.olts||[])).catch(()=>{})}catch{}};v(),document.getElementById("btn-smartolt-save")?.addEventListener("click",async()=>{try{f("Guardando configuraci\xF3n de SmartOLT...");let y={enabled:document.getElementById("smartolt-enabled-toggle")?.checked,subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""};await Se("/api/smartolt/config",{method:"PUT",body:JSON.stringify(y)}),f("Configuraci\xF3n de SmartOLT guardada correctamente.","success"),await v()}catch(y){f(`Error guardando SmartOLT: ${y.message}`,"error")}}),document.getElementById("btn-smartolt-test")?.addEventListener("click",async()=>{try{f("Probando conexi\xF3n con SmartOLT API...");let y=await Se("/api/smartolt/test",{method:"POST",body:JSON.stringify({subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""})});h(y?.olts||[]),f(`Conexi\xF3n exitosa: ${y.count||0} OLT(s) detectada(s) en SmartOLT.`,"success")}catch(y){f(`Error de conexi\xF3n SmartOLT: ${y.message}`,"error")}})}function Yt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.className="apple-modal-overlay",o.innerHTML=`
    <div class="apple-modal-card" role="dialog" aria-modal="true" aria-label="Mensaje Avanzado">
      <div class="apple-modal-header">
        <div class="apple-modal-head-left">
          <span class="apple-modal-ico"><i class="ri-sparkling-2-line"></i></span>
          <div>
            <h3 class="apple-modal-title">Mensaje Avanzado</h3>
            <p class="apple-modal-sub">${oe(t.contact_name)} \xB7 ${oe(t.contact_handle)} \xB7 <strong>${oe(t.channel.toUpperCase())}</strong></p>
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
  `,document.body.appendChild(o),o.querySelector("#btn-oct-loc-gps")?.addEventListener("click",()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(l=>{let p=o.querySelector("#oct-loc-lat"),u=o.querySelector("#oct-loc-lng");p&&(p.value=l.coords.latitude.toFixed(6)),u&&(u.value=l.coords.longitude.toFixed(6))})});let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",l=>{l.target===o&&a()});let s=async()=>{let l=o.querySelector("#oct-tpl-select");if(l)try{let p=await Se("/api/octuvia/config"),u=t.octuvia_account_id||p?.config?.whatsappAccountId||"";if(!u){l.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let f=(await Se(`/api/octuvia/accounts/${encodeURIComponent(u)}/templates`))?.data||[];if(!f.length){l.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}l.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+f.map(h=>`<option value="${oe(h.id)}" data-name="${oe(h.name)}" data-lang="${oe(h.language)}">${oe(h.name)} (${oe(h.language)} \xB7 ${oe(h.status||"")})</option>`).join("")}catch{l.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(l=>{l.addEventListener("click",()=>{i=l.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(p=>{p.classList.toggle("is-active",p===l)}),["interactive","template","location","contacts"].forEach(p=>{let u=o.querySelector(`#oct-rich-pane-${p}`);u&&(u.style.display=p===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let l=o.querySelector("#oct-rich-error");l.textContent="";try{let p={};if(i==="interactive"){let u=o.querySelector("#oct-int-type").value,g=o.querySelector("#oct-int-body").value.trim(),h=o.querySelector("#oct-int-items").value.split(`
`).map(v=>v.trim()).filter(Boolean).map((v,y)=>{let[m,$]=v.split("|").map(_=>_.trim());return{title:m||`Opci\xF3n ${y+1}`,val:$||`OPT_${y+1}`}});if(p.message_type="interactive",p.body=g,u==="quick_replies")p.interactive={type:"quick_replies",body:g||"Elige una opci\xF3n:",quick_replies:h.map(v=>({title:v.title.slice(0,20),payload:v.val}))};else if(u==="button_template")p.interactive={type:"button_template",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(v=>/^https?:\/\//i.test(v.val)?{type:"web_url",title:v.title.slice(0,20),url:v.val}:{type:"postback",title:v.title.slice(0,20),payload:v.val})};else if(u==="generic_template")p.interactive={type:"generic_template",cards:h.slice(0,10).map(v=>({title:v.title,subtitle:g||void 0,buttons:[/^https?:\/\//i.test(v.val)?{type:"web_url",title:"Abrir",url:v.val}:{type:"postback",title:"Seleccionar",payload:v.val}]}))};else if(u==="cta_url"){let v=h[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};p.interactive={type:"cta_url",body:g||"Visita el enlace:",display_text:v.title,url:v.val}}else u==="list"?p.interactive={type:"list",body:g||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:h.slice(0,10).map(v=>({id:v.val,title:v.title.slice(0,24)}))}]}:p.interactive={type:"buttons",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(v=>({id:v.val,title:v.title.slice(0,20)}))}}else if(i==="template"){let u=o.querySelector("#oct-tpl-select").value,g=o.querySelector("#oct-tpl-name").value.trim(),f=o.querySelector("#oct-tpl-lang").value.trim()||"es",h=o.querySelector("#oct-tpl-params").value.split(`
`).map(v=>v.trim()).filter(Boolean);if(!u&&!g){l.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}p.message_type="template",p.template=u?{id:u,body_parameters:h}:{name:g,language:f,body_parameters:h}}else if(i==="location"){let u=Number(o.querySelector("#oct-loc-lat").value),g=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(u)||!Number.isFinite(g)){l.textContent="Ingresa latitud y longitud v\xE1lidas.";return}p.message_type="location",p.location={latitude:u,longitude:g,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let u=o.querySelector("#oct-ctc-name").value.trim(),g=o.querySelector("#oct-ctc-phone").value.trim();if(!u||!g){l.textContent="Nombre y tel\xE9fono son obligatorios.";return}let f=o.querySelector("#oct-ctc-email").value.trim(),h=o.querySelector("#oct-ctc-org").value.trim();p.message_type="contacts",p.contacts=[{name:{formatted_name:u,first_name:u.split(" ")[0]},phones:[{phone:g,type:"WORK"}],...f?{emails:[{email:f,type:"WORK"}]}:{},...h?{org:{company:h}}:{}}]}await Se(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(p)}),a(),await e()}catch(p){l.textContent=p.message||"Error al enviar mensaje"}})}function Zt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async o=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(o==="comments"){let a=(await Se("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${oe(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${oe(s.platform||"")} \xB7 ${oe(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${oe(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${oe(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${oe(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${oe(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${oe(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${oe(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let l=s.dataset.id,p=s.dataset.act;try{if(p==="reply"||p==="private"){let u=window.prompt(p==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!u)return;await Se(`/api/octuvia/comments/${encodeURIComponent(l)}/${p==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:u})})}else p==="delete"?await Se(`/api/octuvia/comments/${encodeURIComponent(l)}`,{method:"DELETE"}):await Se(`/api/octuvia/comments/${encodeURIComponent(l)}/${p}`,{method:"POST"});n("comments")}catch(u){window.alert(u.message)}})})}else if(o==="mentions"){let a=(await Se("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${oe(s.author?.username||s.author?.name||s.id)}</strong> (${oe(s.platform||"")})
                  <p style="margin:0.35rem 0;">${oe(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${oe(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let l=s.dataset.id,p=window.prompt("Respuesta a la menci\xF3n:");p&&await Se(`/api/octuvia/mentions/${encodeURIComponent(l)}/replies`,{method:"POST",body:JSON.stringify({text:p})}).catch(u=>window.alert(u.message))})})}else if(o==="leads"){let a=(await Se("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${oe(s.id)}</strong> \xB7 Form: ${oe(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${oe(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await Se("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${oe(s.event_name||s.id)}</strong> \u2014 Estado: ${oe(s.status||"")} \xB7 Valor: ${oe(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await Se("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${oe(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${oe(s.platform||"")} \xB7 ${oe(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await Se("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${oe(s.method||"")} ${oe(s.path||"")}</strong> \xB7 HTTP ${oe(s.status_code||s.status||"")} \xB7 <code>${oe(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${oe(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function ua(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function pa(t,e=.992){return t/1e3*e/(1-e)}function ma(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function ga(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function ya(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,l=0,p=!1,u=!1,g=(h=!0)=>{e.style.transition=h?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",h=>{if(window.innerWidth>960||h.touches.length!==1)return;let v=h.touches[0];v.clientX>34||(n=!0,p=!1,u=!1,o=v.clientX,i=v.clientY,a=o,s=performance.now(),l=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",h=>{if(!n||h.touches.length!==1)return;let v=h.touches[0],y=v.clientX-o,m=v.clientY-i;if(!p){if(Math.abs(m)>Math.abs(y)&&Math.abs(m)>10){n=!1,g(!1);return}if(y>10&&Math.abs(y)>Math.abs(m)*1.2)p=!0,e.classList.add("is-edge-dragging");else return}let $=performance.now(),_=Math.max(1,$-s);l=(v.clientX-a)/_*1e3,a=v.clientX,s=$;let j=Math.max(0,y),L=Math.max(280,e.clientWidth||window.innerWidth),I=j>L*.85?L*.85+ua(j-L*.85,L):j;!u&&I>L*.28&&(u=!0,ma()),e.style.transform=`translate3d(${I}px, 0, 0)`},{passive:!0});let f=()=>{if(!n)return;if(n=!1,!p){g(!1);return}let h=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+pa(l,.99)>h*.34||l>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${h}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{g(!1),t()},210)):g(!0)};e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,g(!0)},{passive:!0})}function ba(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",p=>{if(p.touches.length!==1)return;let u=e.getBoundingClientRect(),g=p.touches[0];g.clientY-u.top>72||(n=!0,o=g.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",p=>{if(!n||p.touches.length!==1)return;let u=p.touches[0],g=u.clientY-o,f=performance.now(),h=Math.max(1,f-a);s=(u.clientY-i)/h*1e3,i=u.clientY,a=f;let v=Math.max(240,e.clientHeight||400),y=g<0?ua(g,v,.25):g;e.style.transform=`translate3d(0, ${y}px, 0)`},{passive:!0});let l=()=>{if(!n)return;n=!1,i-o+pa(s,.99)>110||s>540?(ma(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",l,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function xn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function fa(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ha(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function en(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function En(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var qo=1,Oo=1,bt="emoji",Ct="keyvalue",$n="favorites",Po="tokens",Ea="tokens",Ro="unicode",ka="count",No="group",zo="order",Ta="group-order",kn="eTag",an="url",va="skinTone",It="readonly",Ln="readwrite",Sa="skinUnicodes",Do="skinUnicodes",Uo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Fo="en";function Wo(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function wa(t){return Wo(t,e=>e.unicode)}function Vo(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[l,p]]of Object.entries(i))a.createIndex(s,l,{multiEntry:p});return a}e(Ct),e(bt,Ro,{[Ea]:[Po,!0],[Ta]:[[No,zo]],[Sa]:[Do,!0]}),e($n,void 0,{[ka]:[""]})}var Tn={},nn={},on={};function $a(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function Go(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,qo);Tn[t]=i,i.onupgradeneeded=a=>{a.oldVersion<Oo&&Vo(i.result)},$a(n,o,i)});return e.onclose=()=>Mn(t),e}function Jo(t){return nn[t]||(nn[t]=Go(t)),nn[t]}function it(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),l=typeof e=="string"?s.objectStore(e):e.map(u=>s.objectStore(u)),p;o(l,s,u=>{p=u}),s.oncomplete=()=>i(p),s.onerror=()=>a(s.error)})}function Mn(t){let e=Tn[t],n=e&&e.result;if(n){n.close();let o=on[t];if(o)for(let i of o)i()}delete Tn[t],delete nn[t],delete on[t]}function Ko(t){return new Promise((e,n)=>{Mn(t);let o=indexedDB.deleteDatabase(t);$a(e,n,o)})}function Xo(t,e){let n=on[t];n||(n=on[t]=[]),n.push(e)}var Qo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function Mt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Qo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Yo=2;function La(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Yo)}function Zo(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:l,tags:p,emoji:u,version:g})=>{let f=[...new Set(La([...(s||[]).map(Mt).flat(),...(p||[]).map(Mt).flat(),...Mt(n),o]))].sort(),h={annotation:n,group:i,order:a,tags:p,tokens:f,unicode:u,version:g};if(o&&(h.emoticon=o),s&&(h.shortcodes=s),l){h.skinTones=[],h.skinUnicodes=[],h.skinVersions=[];for(let{tone:v,emoji:y,version:m}of l)h.skinTones.push(v),h.skinUnicodes.push(y),h.skinVersions.push(m)}return h})}function Ma(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function yt(t,e,n){Ma(t,"get",e,n)}function Ca(t,e,n){Ma(t,"getAll",e,n)}function Cn(t){t.commit&&t.commit()}function ei(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function Ia(t,e){let n=ei(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function ti(t){return!await In(t,Ct,an)}async function ni(t,e,n){let[o,i]=await Promise.all([kn,an].map(a=>In(t,Ct,a)));return o===n&&i===e}async function ai(t,e){return it(t,bt,It,(o,i,a)=>{let s,l=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=p=>{let u=p.target.result;for(let g of u)if(s=g.unicode,e(g))return a(g);if(u.length<50)return a();l()}};l()})}async function ja(t,e,n,o){{let i=Zo(e);await it(t,[bt,Ct],Ln,([a,s],l)=>{let p,u,g=0;function f(){++g===2&&h()}function h(){if(!(p===o&&u===n)){a.clear();for(let v of i)a.put(v);s.put(o,kn),s.put(n,an),Cn(l)}}yt(s,kn,v=>{p=v,f()}),yt(s,an,v=>{u=v,f()})})}}async function oi(t,e){return it(t,bt,It,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);Ca(n.index(Ta),a,i)})}async function _a(t,e){let n=La(Mt(e));return n.length?it(t,bt,It,(o,i,a)=>{let s=[],l=()=>{s.length===n.length&&p()},p=()=>{let u=Ia(s,g=>g.unicode);a(u.sort((g,f)=>g.order<f.order?-1:1))};for(let u=0;u<n.length;u++){let g=n[u],f=u===n.length-1?IDBKeyRange.bound(g,g+"\uFFFF",!1,!0):IDBKeyRange.only(g);Ca(o.index(Ea),f,h=>{s.push(h),l()})}}):[]}async function ii(t,e){let n=await _a(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await ai(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function si(t,e){return it(t,bt,It,(n,o,i)=>yt(n,e,a=>{if(a)return i(a);yt(n.index(Sa),e,s=>i(s||null))}))}function In(t,e,n){return it(t,e,It,(o,i,a)=>yt(o,n,a))}function ri(t,e,n,o){return it(t,e,Ln,(i,a)=>{i.put(o,n),Cn(a)})}function ci(t,e){return it(t,$n,Ln,(n,o)=>yt(n,e,i=>{n.put((i||0)+1,e),Cn(o)}))}function li(t,e,n){return n===0?[]:it(t,[$n,bt],It,([o,i],a,s)=>{let l=[];o.index(ka).openCursor(void 0,"prev").onsuccess=p=>{let u=p.target.result;if(!u)return s(l);function g(v){if(l.push(v),l.length===n)return s(l);u.continue()}let f=u.primaryKey,h=e.byName(f);if(h)return g(h);yt(i,f,v=>{if(v)return g(v);u.continue()})}})}var tn="";function di(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let l=n;for(let u=0;u<s.length;u++){let g=s.charAt(u),f=l.get(g);f||(f=new Map,l.set(g,f)),l=f}let p=l.get(tn);p||(p=[],l.set(tn,p)),p.push(i)}}return(i,a)=>{let s=n;for(let u=0;u<i.length;u++){let g=i.charAt(u),f=s.get(g);if(f)s=f;else return[]}if(a)return s.get(tn)||[];let l=[],p=[s];for(;p.length;){let g=[...p.shift().entries()].sort((f,h)=>f[0]<h[0]?-1:1);for(let[f,h]of g)f===tn?l.push(...h):p.push(h)}return l}}var ui=["name","url"];function pi(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||ui.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function xa(t){pi(t);let e=(h,v)=>h.name.toLowerCase()<v.name.toLowerCase()?-1:1,n=t.sort(e),i=di(t,h=>{let v=new Set;if(h.shortcodes)for(let y of h.shortcodes)for(let m of Mt(y))v.add(m);return v}),a=h=>i(h,!0),s=h=>i(h,!1),l=h=>{let v=Mt(h),y=v.map((m,$)=>($<v.length-1?a:s)(m));return Ia(y,m=>m.name).sort(e)},p=new Map,u=new Map;for(let h of t){u.set(h.name.toLowerCase(),h);for(let v of h.shortcodes||[])p.set(v.toLowerCase(),h)}return{all:n,search:l,byShortcode:h=>p.get(h.toLowerCase()),byName:h=>u.get(h.toLowerCase())}}var mi=typeof wrappedJSObject<"u";function Pt(t){if(!t)return t;if(mi&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function Aa(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var gi=["annotation","emoji","group","order","version"];function yi(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||gi.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function Ba(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function bi(t){let e=await fetch(t,{method:"HEAD"});Ba(e,t);let n=e.headers.get("etag");return Aa(n),n}async function Sn(t){let e=await fetch(t);Ba(e,t);let n=e.headers.get("etag");Aa(n);let o=await e.json();return yi(o),[n,o]}function fi(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function hi(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function Ha(t){let e=JSON.stringify(t),n=hi(e),o=await crypto.subtle.digest("SHA-1",n),i=fi(o);return btoa(i)}async function vi(t,e){let n,o=await bi(e);if(!o){let i=await Sn(e);o=i[0],n=i[1],o||(o=await Ha(n))}await ni(t,e,o)||(n||(n=(await Sn(e))[1]),await ja(t,n,e,o))}async function wi(t,e){let[n,o]=await Sn(e);n||(n=await Ha(o)),await ja(t,o,e,n)}async function xi(t,e){try{await vi(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var Rt=class{constructor({dataSource:e=Uo,locale:n=Fo,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=xa(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await Jo(this._dbName);Xo(this._dbName,this._clear);let n=this.dataSource;await ti(e)?await wi(e,n):this._lazyUpdate=xi(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return En(e),await this.ready(),wa(await oi(this._db,e)).map(Pt)}async getEmojiBySearchQuery(e){en(e),await this.ready();let n=this._custom.search(e),o=wa(await _a(this._db,e)).map(Pt);return[...n,...o]}async getEmojiByShortcode(e){en(e),await this.ready();let n=this._custom.byShortcode(e);return n||Pt(await ii(this._db,e))}async getEmojiByUnicodeOrName(e){en(e),await this.ready();let n=this._custom.byName(e);return n||Pt(await si(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await In(this._db,Ct,va)||0}async setPreferredSkinTone(e){return En(e),await this.ready(),ri(this._db,Ct,va,e)}async incrementFavoriteEmojiCount(e){return en(e),await this.ready(),ci(this._db,e)}async getTopFavoriteEmoji(e){return En(e),await this.ready(),(await li(this._db,this._custom,e)).map(Pt)}set customEmoji(e){this._custom=xa(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await Mn(this._dbName)}async delete(){await this._shutdown(),await Ko(this._dbName)}};var Pn=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),jn=Pn.slice(1),Ei=2,qa=6,Wa=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function Oa(t){return t.unicode.includes("\u200D")}var ki={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},Ti=1e3,Si="\u{1F590}\uFE0F",$i=8,Li=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Va='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Mi=(t,e)=>t<e?-1:t>e?1:0,Pa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Va}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},Ci=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function Ii(t){let e=Pa(t,"#000"),n=Pa(t,"#fff");return e&&n&&Ci(e,n)}function ji(){let t=Object.entries(ki);try{for(let[e,n]of t)if(Ii(e))return n}catch{}return t[0][1]}var _n,An=()=>(_n||(_n=new Promise(t=>Wa(()=>t(ji())))),_n),Rn=new Map,_i="\uFE0F",Ai="\uD83C",Bi="\u200D",Hi=127995,qi=57339;function Oi(t,e){if(e===0)return t;let n=t.indexOf(Bi);return n!==-1?t.substring(0,n)+String.fromCodePoint(Hi+e-1)+t.substring(n):(t.endsWith(_i)&&(t=t.substring(0,t.length-1)),t+Ai+String.fromCodePoint(qi+e-1))}function at(t){t.preventDefault(),t.stopPropagation()}function Bn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Ga(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function Pi(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:l,category:p,annotation:u})=>({unicode:o,name:l,shortcodes:a,url:s,category:p,annotation:u,id:o||l,skins:i&&n(i)}))}var rn=requestAnimationFrame,Ri=typeof ResizeObserver=="function";function Ni(t,e,n){let o;Ri?(o=new ResizeObserver(n),o.observe(t)):rn(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function Ra(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var zi="\u{1F600}",Hn,ft;function Na(t,e,n){let o=Ra(e);if(!o){if(!ft){ft=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ft.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(ft),ft.firstChild.nodeValue=t,Ra(ft)}finally{ft.remove()}}return o}function Di(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof Hn>"u"&&(Hn=Na(zi,e,e));let l=Na(i.unicode,a,e)/1.8<Hn;Rn.set(i.unicode,l),l||(o=!1)}return o}function Ui(t){return Ga(t,e=>e)}function Fi(t){t&&(t.scrollTop=0)}function Nt(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function za(t){return""+t}function Wi(t){let e=document.createElement("template");return e.innerHTML=t,e}var Vi=new WeakMap,Gi=new WeakMap,Ji=Symbol("un-keyed"),Ki="replaceChildren"in Element.prototype;function Xi(t,e){Ki?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Qi(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function Yi(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=Qi(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&Xi(o,t)}function Zi(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:l,attributeValuePost:p}}=n,u=t[a];if(i!==u)if(n.currentExpression=u,s)if(u===null)o.removeAttribute(s);else{let g=l+za(u)+p;o.setAttribute(s,g)}else{let g;Array.isArray(u)?Yi(u,n):u instanceof Element?(g=u,o.replaceWith(g)):o.nodeValue=za(u),g&&(n.targetNode=g)}}}function es(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],l=0;for(let u=0,g=t.length;u<g;u++){let f=t[u];if(e+=f.slice(l),u===g-1)break;for(let j=0;j<f.length;j++)switch(f.charAt(j)){case"<":{f.charAt(j+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let h=s[s.length-1],v=Nt(a,h,()=>[]),y,m,$;if(o){let j=/(\S+)="?([^"=]*)$/.exec(f);y=j[1],m=j[2];let L=/^([^">]*)("?)/.exec(t[u+1]);$=L[1],e=e.slice(0,-1*j[0].length),l=L[0].length}else l=0;let _={attributeName:y,attributeValuePre:m,attributeValuePost:$,expressionIndex:u};v.push(_),!n&&!o&&(e+=" ")}return{template:Wi(e),elementsToBindings:a}}function Da(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function ts(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Da(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let l=e.get(++s);l&&Da(l,a,n)}while(a=i.nextNode())}return n}function ns(t){let{template:e,elementsToBindings:n}=Nt(Vi,t,()=>es(t)),o=e.cloneNode(!0).content.firstElementChild,i=ts(o,n);return function(s){return Zi(s,i),o}}function as(t){let e=Nt(Gi,t,()=>new Map),n=Ji;function o(a,...s){let l=Nt(e,a,()=>new Map);return Nt(l,n,()=>ns(a))(s)}function i(a,s,l){return a.map((p,u)=>{let g=n;n=l(p);try{return s(p,u)}finally{n=g}})}return{map:i,html:o}}function os(t,e,n,o,i,a,s,l,p){let{labelWithSkin:u,titleForEmoji:g,unicodeWithSkin:f}=n,{html:h,map:v}=as(e);function y(j,L,I){return v(j,(r,A)=>h`<button role="${L?"option":"menuitem"}" aria-selected="${L?A===e.activeSearchItem:null}" aria-label="${u(r,e.currentSkinTone)}" title="${g(r)}" class="${"emoji"+(L&&A===e.activeSearchItem?" active":"")+(r.unicode?"":" custom-emoji")}" id="${`${I}-${r.id}`}" style="${r.unicode?null:`--custom-emoji-background: url(${JSON.stringify(r.url)})`}">${r.unicode?f(r,e.currentSkinTone):""}</button>`,r=>`${I}-${r.id}`)}let $=h`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${v(e.skinTones,(j,L)=>h`<div id="skintone-${L}" class="emoji ${L===e.activeSkinTone?"active":""}" aria-selected="${L===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[L]}" aria-label="${e.i18n.skinTones[L]}">${j}</div>`,j=>j)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${v(e.groups,j=>h`<button role="tab" class="nav-button" aria-controls="tab-${j.id}" aria-label="${e.i18n.categories[j.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===j.id}" title="${e.i18n.categories[j.name]}" data-group-id="${j.id}"><div class="nav-emoji emoji">${j.emoji}</div></button>`,j=>j.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${v(e.currentEmojisWithCategories,(j,L)=>h`<div><div id="menu-label-${L}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:j.category?j.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${L!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(j.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${L}" id="${e.searchMode?"search-results":null}">${y(j.emojis,e.searchMode,"emo")}</div></div>`,j=>j.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${y(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,_=(j,L)=>{for(let I of t.querySelectorAll(`[${j}]`))L(I,I.getAttribute(j))};if(p){t.appendChild($);for(let j of["click","focusout","input","keydown","keyup"])_(`data-on-${j}`,(L,I)=>{L.addEventListener(j,o[I])});_("data-ref",(j,L)=>{a[L]=j}),s.addEventListener("abort",()=>{t.removeChild($)})}_("data-action",(j,L)=>{let I=l.get(L);I||l.set(L,I=new WeakSet),I.has(j)||(I.add(j),i[L](j))})}var cn=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function is(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let u=[...i];i.clear();try{for(let g of u)g()}finally{a=!1,i.size&&(a=!0,cn(s))}},l=new Proxy({},{get(u,g){if(n){let f=o.get(g);f||(f=new Set,o.set(g,f)),f.add(n)}return u[g]},set(u,g,f){if(u[g]!==f){u[g]=f;let h=o.get(g);if(h){for(let v of h)i.add(v);a||(a=!0,cn(s))}}return!0}}),p=u=>{let g=()=>{let f=n;n=g;try{return u()}finally{n=f}};return g()};return t.addEventListener("abort",()=>{e=!0}),{state:l,createEffect:p}}function qn(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var Ua=new WeakMap;function ss(t,e,n){{let o=t.closest(".tabpanel"),i=Ua.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),Ua.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var On=[],{assign:sn}=Object;function rs(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=is(i),l=new Map;sn(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),sn(a,e),sn(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:$i,isRtl:!1,currentGroupIndex:0,groups:jn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let p=M=>{t.getElementById(M).focus()},u=M=>t.getElementById(`emo-${M.id}`),g=(M,V)=>{n.rootElement.dispatchEvent(new CustomEvent(M,{detail:V,bubbles:!0,composed:!0}))},f=(M,V)=>M.id===V.id,h=(M,V)=>{let{category:K,emojis:me}=M,{category:Q,emojis:ce}=V;return K!==Q?!1:qn(me,ce,f)},v=M=>{qn(a.currentEmojis,M,f)||(a.currentEmojis=M)},y=M=>{a.searchMode!==M&&(a.searchMode=M)},m=M=>{qn(a.currentEmojisWithCategories,M,h)||(a.currentEmojisWithCategories=M)},$=(M,V)=>V&&M.skins&&M.skins[V]||M.unicode,L={labelWithSkin:(M,V)=>Ui([M.name||$(M,V),M.annotation,...M.shortcodes||On].filter(Boolean)).join(", "),titleForEmoji:M=>M.annotation||(M.shortcodes||On).join(", "),unicodeWithSkin:$},I={onClickSkinToneButton:Me,onEmojiClick:F,onNavClick:ae,onNavKeydown:Le,onSearchKeydown:w,onSkinToneOptionsClick:pe,onSkinToneOptionsFocusOut:le,onSkinToneOptionsKeydown:G,onSkinToneOptionsKeyup:xe,onSearchInput:je},r={calculateEmojiGridStyle:q,updateOnIntersection:R},A=!0;s(()=>{os(t,a,L,I,r,n,i,l,A),A=!1}),a.emojiVersion||An().then(M=>{M||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function M(){let V=!1,K=setTimeout(()=>{V=!0,a.message=a.i18n.loadingMessage},Ti);try{await a.database.ready(),a.databaseLoaded=!0}catch(me){console.error(me),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(K),V&&(V=!1,a.message="")}}a.database&&M()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${qa};`}),s(()=>{a.customEmoji&&a.database&&T()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Pn&&(a.groups=Pn):a.groups!==jn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=jn)}),s(()=>{async function M(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}M()}),s(()=>{a.skinTones=Array(qa).fill().map((M,V)=>Oi(a.skinToneEmoji,V))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function M(){let{database:V}=a,K=(await Promise.all(Li.map(me=>V.getEmojiByUnicodeOrName(me)))).filter(Boolean);a.defaultFavoriteEmojis=K}a.databaseLoaded&&M()});function T(){let{customEmoji:M,database:V}=a,K=M||On;V.customEmoji!==K&&(V.customEmoji=K)}s(()=>{async function M(){T();let{database:V,defaultFavoriteEmojis:K,numColumns:me}=a,Q=await V.getTopFavoriteEmoji(me),ce=await ye(Ga([...Q,...K],ve=>ve.unicode||ve.name).slice(0,me));a.currentFavorites=ce}a.databaseLoaded&&a.defaultFavoriteEmojis&&M()});function q(M){Ni(M,i,()=>{{let V=getComputedStyle(n.rootElement),K=parseInt(V.getPropertyValue("--num-columns"),10),me=V.getPropertyValue("direction")==="rtl";a.numColumns=K,a.isRtl=me}})}function R(M){ss(M,i,V=>{for(let{target:K,isIntersecting:me}of V)K.classList.toggle("onscreen",me)})}s(()=>{async function M(){let{searchText:V,currentGroup:K,databaseLoaded:me,customEmoji:Q}=a;if(!me)a.currentEmojis=[],a.searchMode=!1;else if(V.length>=Ei){let ce=await H(V);a.searchText===V&&(v(ce),y(!0))}else{let{id:ce}=K;if(ce!==-1||Q&&Q.length){let ve=await be(ce);a.currentGroup.id===ce&&(v(ve),y(!1))}}}M()});let B=()=>{rn(()=>Fi(n.tabpanelElement))};s(()=>{let{currentEmojis:M,emojiVersion:V}=a,K=M.filter(me=>me.unicode).filter(me=>Oa(me)&&!Rn.has(me.unicode));if(!V&&K.length)v(M),rn(()=>U(K));else{let me=V?M:M.filter(D);v(me),B()}});function U(M){Di(M,n.baselineEmoji,u)?B():a.currentEmojis=[...a.currentEmojis]}function D(M){return!M.unicode||!Oa(M)||Rn.get(M.unicode)}async function X(M){let V=a.emojiVersion||await An();return M.filter(({version:K})=>!K||K<=V)}async function ye(M){return Pi(M,a.emojiVersion||await An())}async function be(M){let V=M===-1?a.customEmoji:await a.database.getEmojiByGroup(M);return ye(await X(V))}async function H(M){return ye(await X(await a.database.getEmojiBySearchQuery(M)))}s(()=>{}),s(()=>{function M(){let{searchMode:K,currentEmojis:me}=a;if(K)return[{category:"",emojis:me}];let Q=new Map;for(let ce of me){let ve=ce.category||"",Pe=Q.get(ve);Pe||(Pe=[],Q.set(ve,Pe)),Pe.push(ce)}return[...Q.entries()].map(([ce,ve])=>({category:ce,emojis:ve})).sort((ce,ve)=>a.customCategorySorting(ce.category,ve.category))}let V=M();m(V)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:M}=a;Wa(()=>{a.searchText=(M||"").trim(),a.activeSearchItem=-1})});function w(M){if(!a.searchMode||!a.currentEmojis.length)return;let V=K=>{at(M),a.activeSearchItem=Bn(K,a.activeSearchItem,a.currentEmojis)};switch(M.key){case"ArrowDown":return V(!1);case"ArrowUp":return V(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return at(M),we(a.currentEmojis[a.activeSearchItem].id)}}function ae(M){let{target:V}=M,K=V.closest(".nav-button");if(!K)return;let me=parseInt(K.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(Q=>Q.id===me)}function Le(M){let{target:V,key:K}=M,me=Q=>{Q&&(at(M),Q.focus())};switch(K){case"ArrowLeft":return me(V.previousElementSibling);case"ArrowRight":return me(V.nextElementSibling);case"Home":return me(V.parentElement.firstElementChild);case"End":return me(V.parentElement.lastElementChild)}}async function se(M){let V=await a.database.getEmojiByUnicodeOrName(M),K=[...a.currentEmojis,...a.currentFavorites].find(Q=>Q.id===M),me=K.unicode&&$(K,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount(M),{emoji:V,skinTone:a.currentSkinTone,...me&&{unicode:me},...K.name&&{name:K.name}}}async function we(M){let V=se(M);g("emoji-click-sync",V),g("emoji-click",await V)}function F(M){let{target:V}=M;if(!V.classList.contains("emoji"))return;at(M);let K=V.id.substring(4);we(K)}function fe(M){a.currentSkinTone=M,a.skinTonePickerExpanded=!1,p("skintone-button"),g("skin-tone-change",{skinTone:M}),a.database.setPreferredSkinTone(M)}function pe(M){let{target:{id:V}}=M,K=V&&V.match(/^skintone-(\d)/);if(!K)return;at(M);let me=parseInt(K[1],10);fe(me)}function Me(M){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(at(M),rn(()=>p("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function G(M){if(!a.skinTonePickerExpanded)return;let V=async K=>{at(M),a.activeSkinTone=K};switch(M.key){case"ArrowUp":return V(Bn(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return V(Bn(!1,a.activeSkinTone,a.skinTones));case"Home":return V(0);case"End":return V(a.skinTones.length-1);case"Enter":return at(M),fe(a.activeSkinTone);case"Escape":return at(M),a.skinTonePickerExpanded=!1,p("skintone-button")}}function xe(M){if(a.skinTonePickerExpanded&&M.key===" ")return at(M),fe(a.activeSkinTone)}async function le(M){let{relatedTarget:V}=M;(!V||V.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function je(M){a.rawSearchText=M.target.value}return{$set(M){sn(a,M)},$destroy(){o.abort()}}}var cs="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",ls="en",ds={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},us=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Ja=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],ps=`:host{--emoji-font-family:${Va}}`,jt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=us+ps,this.shadowRoot.appendChild(n),this._ctx={locale:ls,dataSource:cs,skinToneEmoji:Si,customCategorySorting:Mi,customEmoji:null,i18n:ds,emojiVersion:null,...e};for(let o of Ja)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){Fa(this),this._cmp||(this._cmp=rs(this.shadowRoot,this._ctx))}disconnectedCallback(){Fa(this),cn(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new Rt({locale:e,dataSource:n}))}_dbFlush(){cn(()=>this._dbCreate())}},Ka={};for(let t of Ja)Ka[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(jt.prototype,Ka);function Fa(t){t instanceof jt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",jt);var Xa={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Qa="omnichannel-floating-context-menu";function ht(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function We(){document.getElementById(Qa)?.remove()}function Ya(t,e,n){We();let o=document.createElement("div");o.id=Qa,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,l=t,p=e;l+i.width>a-12&&(l=Math.max(12,a-i.width-12)),p+i.height>s-12&&(p=Math.max(12,s-i.height-12)),o.style.left=`${l}px`,o.style.top=`${p}px`,o.style.visibility="visible",o.addEventListener("click",f=>f.stopPropagation()),o.addEventListener("contextmenu",f=>f.preventDefault());let u=()=>{We(),document.removeEventListener("click",u),document.removeEventListener("scroll",u,!0),document.removeEventListener("keydown",g)},g=f=>{f.key==="Escape"&&u()};return setTimeout(()=>{document.addEventListener("click",u),document.addEventListener("scroll",u,!0),document.addEventListener("keydown",g)},0),o}function Za(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:l}=n,p=o.conversation_status==="closed",u=Number(o.unread_count||0)>0,g=new Set(Array.isArray(o.tags)?o.tags:[]),f=i.filter(m=>m.scope==="chat"||m.scope==="both"),h=a.length>0?a.map(m=>{let $=String(m.full_name||m.name||"Agente"),_=o.assigned_to_user_id===String(m.id)||o.assigned_to_name===$;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${_?"is-active":""}" data-uid="${ht(m.id)}" data-uname="${ht($)}">
                <i class="${_?"ri-check-line":"ri-user-line"}"></i>
                <span>${ht($)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',v=f.length>0?f.map(m=>{let $=g.has(m.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${$?"is-active":""}" data-tag="${ht(m.name)}">
                <span class="omni-ctx-tag-dot" style="background:${ht(m.color||"#3b82f6")};"></span>
                <span style="flex:1;">${ht(m.name)}</span>
                ${$?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',y=Ya(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${p?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${p?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${ht(o.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${h}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${u?"ri-mail-open-line":"ri-mail-unread-line"}"></i>
        <span>${u?"Marcar como le\xEDdo":"Marcar como no le\xEDdo"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="tags" role="menuitem">
          <i class="ri-price-tag-3-line"></i>
          <span>Etiquetar</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-tags" style="display:none;">
          ${v}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);y.querySelectorAll(".js-ctx-open-sub").forEach(m=>{m.addEventListener("click",$=>{$.stopPropagation();let _=m.dataset.sub;y.querySelectorAll(".omni-ctx-submenu").forEach(j=>{let L=j;L.id===`ctx-sub-${_}`?L.style.display=L.style.display==="flex"?"none":"flex":L.style.display="none"})})}),y.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{We();try{let m=p?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:m})}),C(m==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await l()}catch(m){C("Error",m.message,"danger")}}),y.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{We();try{let m=u?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(m,{method:"POST"}),C(u?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await l()}catch(m){C("Error",m.message,"danger")}}),y.querySelectorAll(".js-ctx-assign-agent").forEach(m=>{m.addEventListener("click",async()=>{let $=m.dataset.uid||"",_=m.dataset.uname||"";We();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:$,user_name:_})}),C(_?`Asignado a ${_}`:"Asignaci\xF3n removida",o.contact_name,"success"),await l()}catch(j){C("Error asignando chat",j.message,"danger")}})}),y.querySelectorAll(".js-ctx-toggle-tag").forEach(m=>{m.addEventListener("click",async()=>{let $=m.dataset.tag||"";if($){g.has($)?g.delete($):g.add($),We();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(g)})}),C("Etiquetas actualizadas",o.contact_name,"success"),await l()}catch(_){C("Error actualizando etiquetas",_.message,"danger")}}})}),y.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(We(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),C("Conversaci\xF3n eliminada",o.contact_name,"success"),await l()}catch(m){C("Error eliminando chat",m.message,"danger")}})}function eo(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:l,onForward:p,onOpenNotesWithDraft:u}=n,g=Number(o.pinned_message_id||0)===Number(i.id),h=Ya(t,e,`
      <div class="omni-ctx-emoji-bar" role="group" aria-label="Reacciones r\xE1pidas">
        ${["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F525}","\u{1F64F}"].map(v=>`<button type="button" class="omni-ctx-emoji-btn js-ctx-msg-react" data-emoji="${v}" title="Reaccionar ${v}">${v}</button>`).join("")}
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
        <i class="${g?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${g?"Desfijar":"Fijar"}</span>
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
    `);h.querySelectorAll(".js-ctx-msg-react").forEach(v=>{v.addEventListener("click",async()=>{let y=v.dataset.emoji||"";if(We(),!!y)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:y})}),await s()}catch(m){C("Error al reaccionar",m.message,"danger")}})}),h.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{We(),l(i)}),h.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{We();let v=String(i.body||"").trim();if(!v){C("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(v),C("Copiado","Texto copiado al portapapeles.","success")}catch{C("No se pudo copiar",v,"info")}}),h.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{We(),p(i)}),h.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{We();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:g?null:i.id,body:g?"":i.body||"[Archivo adjunto]"})}),C(g?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(v){C("Error fijando mensaje",v.message,"danger")}}),h.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{We();let v=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(v){v.classList.toggle("is-selected-msg");let y=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;C(y>0?`${y} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),h.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{We();let v=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!v||!v.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${v.trim()}`})}),C("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),u("")}catch(y){C("Error guardando recordatorio",y.message,"danger")}}),h.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{We();let v=String(i.body||"").trim();u(v?`Ref. mensaje: "${v.slice(0,120)}"
`:"")})}var to={open:{label:"ABIERTO",color:"#3b82f6",glow:"rgba(59, 130, 246, 0.38)",bg:"rgba(59, 130, 246, 0.16)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",glow:"rgba(245, 158, 11, 0.36)",bg:"rgba(245, 158, 11, 0.16)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",glow:"rgba(139, 92, 246, 0.38)",bg:"rgba(139, 92, 246, 0.16)",step:2},resolved:{label:"RESUELTO",color:"#10b981",glow:"rgba(16, 185, 129, 0.36)",bg:"rgba(16, 185, 129, 0.16)",step:3},closed:{label:"CERRADO",color:"#64748b",glow:"rgba(100, 116, 139, 0.3)",bg:"rgba(100, 116, 139, 0.16)",step:3}},no={low:{label:"Baja",color:"#64748b",bg:"rgba(100,116,139,0.12)"},normal:{label:"Normal",color:"#2563eb",bg:"rgba(37,99,235,0.12)"},high:{label:"Alta",color:"#d97706",bg:"rgba(245,158,11,0.14)"},urgent:{label:"Urgente",color:"#dc2626",bg:"rgba(239,68,68,0.14)"}};function zt(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function ao(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let l of i){let p=s?`${s} ${l}`:l;if(t.measureText(p).width>n&&s){if(a.push(s),s=l,a.length>=o-1)break}else s=p}if(s){let l=s;if(a.length===o-1)for(;t.measureText(l+"\u2026").width>n&&l.length>4;)l=l.slice(0,-1);a.push(l)}return a.slice(0,o)}function ln(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=720,i.height=1280;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),l=to[s]||to.open,p=String(t.priority||"normal").toLowerCase(),u=no[p]||no.normal,g=t.code||`TKT-${String(t.id).padStart(4,"0")}`,f=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),h=a.createLinearGradient(0,0,720,1280);h.addColorStop(0,"#07090f"),h.addColorStop(.5,"#0f1320"),h.addColorStop(1,"#090b12"),a.fillStyle=h,a.fillRect(0,0,720,1280);let v=a.createRadialGradient(720*.5,140,20,720*.5,140,420);v.addColorStop(0,l.glow),v.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=v,a.fillRect(0,0,720,620),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.62)",a.font='700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),720/2,74),a.fillStyle="#ffffff",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Actualizaci\xF3n de Ticket",720/2,114),a.textAlign="left";let y=44,m=152,$=632,_=1028;a.save(),a.shadowColor="rgba(0, 0, 0, 0.55)",a.shadowBlur=44,a.shadowOffsetY=18,zt(a,y,m,$,_,36),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),zt(a,y,m,$,_,36),a.clip();let j=310,L=a.createLinearGradient(y,m,y+$,m+j);L.addColorStop(0,"#0f172a"),L.addColorStop(1,"#182235"),a.fillStyle=L,a.fillRect(y,m,$,j),a.fillStyle=l.color,a.fillRect(y,m,$,8),a.font='700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let I=a.measureText(l.label).width+44,r=720/2-I/2,A=m+42;zt(a,r,A,I,40,20),a.fillStyle=l.bg,a.fill(),a.strokeStyle=l.color,a.lineWidth=1.8,a.stroke(),a.beginPath(),a.arc(r+18,A+20,5,0,Math.PI*2),a.fillStyle=l.color,a.fill(),a.fillStyle="#ffffff",a.fillText(l.label,r+30,A+25),a.textAlign="center",a.fillStyle="#ffffff",a.font='800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${g}`,720/2,m+154),a.fillStyle="rgba(255,255,255,0.58)",a.font='500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(f,720/2,m+188);let T=["Recibido","En atenci\xF3n","Resuelto"],q=m+244,R=y+64,B=y+$-64,U=(B-R)/2;a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=4,a.beginPath(),a.moveTo(R,q),a.lineTo(B,q),a.stroke();let D=R+U*Math.min(2,Math.max(0,l.step-1));a.strokeStyle=l.color,a.lineWidth=4.5,a.beginPath(),a.moveTo(R,q),a.lineTo(D,q),a.stroke(),T.forEach((we,F)=>{let fe=R+U*F,pe=F+1<=l.step;a.beginPath(),a.arc(fe,q,pe?10:7,0,Math.PI*2),a.fillStyle=pe?l.color:"#334155",a.fill(),pe&&(a.strokeStyle="#ffffff",a.lineWidth=2.5,a.stroke()),a.fillStyle=pe?"#ffffff":"rgba(255,255,255,0.48)",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=F===0?"left":F===2?"right":"center",a.fillText(we,fe,q+30)}),a.textAlign="left";let X=m+j+2;a.setLineDash([10,8]),a.strokeStyle="#e2e8f0",a.lineWidth=2.5,a.beginPath(),a.moveTo(y+26,X),a.lineTo(y+$-26,X),a.stroke(),a.setLineDash([]);let ye=y+34,be=$-68,H=X+42;a.fillStyle="#64748b",a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",ye,H),H+=32,a.fillStyle="#0f172a",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',ao(a,t.subject||"Soporte T\xE9cnico",be,2).forEach(we=>{a.fillText(we,ye,H),H+=36}),t.description&&(H+=4,a.fillStyle="#475569",a.font='400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',ao(a,t.description,be,3).forEach(F=>{a.fillText(F,ye,H),H+=24})),H+=20;let ae=(we,F,fe,pe,Me,G,xe="#0f172a")=>{zt(a,we,F,fe,pe,18),a.fillStyle="#f8fafc",a.fill(),a.strokeStyle="#e2e8f0",a.lineWidth=1.2,a.stroke(),a.fillStyle="#64748b",a.font='700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(Me.toUpperCase(),we+18,F+28),a.fillStyle=xe,a.font='700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(G||"\u2014").slice(0,26),we+18,F+58)},Le=(be-14)/2;ae(ye,H,be,80,"Cliente",t.customerName||"Cliente"),H+=94,ae(ye,H,Le,80,"Categor\xEDa",t.category||"Soporte"),ae(ye+Le+14,H,Le,80,"Prioridad",u.label,u.color),H+=94,ae(ye,H,be,80,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar");let se=m+_-54;return zt(a,ye,se-12,be,44,14),a.fillStyle="#f1f5f9",a.fill(),a.textAlign="center",a.fillStyle="#475569",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas ayuda adicional",720/2,se+15),a.textAlign="left",a.restore(),a.fillStyle="#0d111c",a.beginPath(),a.arc(y,X,18,0,Math.PI*2),a.arc(y+$,X,18,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.45)",a.font='500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`Ticket verificado \xB7 ${e}`,720/2,1236),a.textAlign="left",i.toDataURL("image/jpeg",.88)}function vt(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function Z(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function oo(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function ms(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function Nn(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,messages:s=[],oltBadgeHtml:l="",oltStatusKey:p=null,draftNote:u=""}=t,g=new Set(Array.isArray(e.tags)?e.tags:[]),f=i.filter(T=>T.scope==="chat"||T.scope==="both"),h=n?ms(n):0,v=s.filter(T=>(T.media_type==="image"||T.media_type==="video")&&!!T.media_url).slice().reverse(),y=s.filter(T=>T.media_type==="document"&&!!T.media_url).slice().reverse(),m=v.length+y.length,$=(T,q=0)=>{let R=T.media_type==="video",B=T.media_filename||(R?"Video del chat":"Imagen del chat");return`
      <button
        type="button"
        class="m3-crm-media-tile js-crm-open-media"
        data-media-type="${R?"video":"image"}"
        data-media-url="${Z(T.media_url)}"
        data-media-title="${Z(B)}"
        title="${Z(B)}"
      >
        ${R?`<video src="${Z(T.media_url)}#t=0.1" muted playsinline preload="metadata"></video>
               <span class="m3-crm-media-play" aria-hidden="true"><i class="ri-play-fill"></i></span>`:`<img src="${Z(T.media_url)}" alt="${Z(B)}" loading="lazy" />`}
        ${q>0?`<span class="m3-crm-media-more">+${q}</span>`:""}
      </button>
    `},_=T=>{let q=T.media_filename||"Documento adjunto",R=q.includes(".")&&q.split(".").pop()?.toUpperCase()||"DOC",B=R==="PDF"||String(T.media_mimetype||"").includes("pdf"),U=["XLS","XLSX","CSV"].includes(R),D=B?"is-pdf":U?"is-sheet":"is-doc",X=B?"ri-file-pdf-2-line":U?"ri-file-excel-2-line":"ri-file-text-line";return`
      <button
        type="button"
        class="m3-crm-doc-row js-crm-open-media"
        data-media-type="document"
        data-media-url="${Z(T.media_url)}"
        data-media-title="${Z(q)}"
      >
        <span class="m3-crm-doc-ico ${D}"><i class="${X}"></i></span>
        <span class="m3-crm-doc-info">
          <strong class="m3-crm-doc-name">${Z(q)}</strong>
          <span class="m3-crm-doc-meta">${Z(R)} \xB7 ${Z(T.time_label||"")}</span>
        </span>
        <i class="ri-external-link-line m3-crm-doc-arrow"></i>
      </button>
    `},j=`
    <div class="crm-rp-block" id="crm-rp-media-block">
      <div class="crm-rp-block-head">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          <i class="ri-gallery-line"></i>
          <span>Multimedia y archivos</span>
        </span>
        <span class="crm-rp-count-pill">${m}</span>
      </div>

      ${m===0?'<div class="crm-rp-empty">Sin im\xE1genes, videos ni documentos en este chat.</div>':`
            <div class="m3-crm-media-subtabs" role="tablist">
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab active" data-subtab="media">
                Fotos y videos (${v.length})
              </button>
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab" data-subtab="docs">
                Documentos (${y.length})
              </button>
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-visual">
              ${v.length===0?'<div class="crm-rp-empty">No hay im\xE1genes ni videos compartidos.</div>':`<div class="m3-crm-media-grid" id="crm-rp-media-grid">
                      ${v.slice(0,6).map((T,q)=>$(T,q===5&&v.length>6?v.length-6:0)).join("")}
                    </div>
                    ${v.length>6?`<div class="m3-crm-media-grid is-hidden" id="crm-rp-media-grid-extra" style="display:none;margin-top:6px;">
                            ${v.slice(6).map(T=>$(T)).join("")}
                          </div>
                          <button type="button" id="btn-crm-media-expand" class="m3-crm-media-expand-btn">
                            Ver todos (${v.length})
                          </button>`:""}`}
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-docs" style="display:none;">
              ${y.length===0?'<div class="crm-rp-empty">No hay documentos compartidos.</div>':`<div class="m3-crm-doc-list">
                      ${y.map(T=>_(T)).join("")}
                    </div>`}
            </div>
          `}
    </div>
  `,L=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',I=`
    <div class="crm-rp-section">
      <div class="crm-rp-hero-card m3-crm-hero-horizontal">
        <div class="crm-rp-hero-body">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <div class="m3-crm-hero-row">
            <button
              type="button"
              id="btn-crm-rp-upload-avatar"
              class="crm-rp-avatar crm-rp-avatar-btn crm-rp-hero-avatar ${p?`is-olt-${p}`:""}"
              style="background:${Z(e.avatar_color||"#2563eb")};"
              title="Cambiar foto del contacto"
              aria-label="Cambiar foto del contacto"
            >
              ${e.avatar_url?`<img src="${Z(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${Z((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
              <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
              ${l}
            </button>
            <div class="m3-crm-hero-info">
              <strong class="crm-rp-name">${Z(n?.fullName||e.contact_name)}</strong>
              <div class="crm-rp-sub">
                <span>${Z(n?.phone||e.contact_handle||"--")}</span>
              </div>
              <div class="crm-rp-hero-badges">
                ${L}
                ${n?.customerCode?`<span class="crm-rp-code-pill">${Z(n.customerCode)}</span>`:""}
              </div>
              <div class="crm-rp-hero-loc">
                <i class="ri-map-pin-2-line"></i>
                <span>${Z(n?.address||"Sin direcci\xF3n registrada")}</span>
              </div>
            </div>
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
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-months">${n?`${h} ${h===1?"mes":"meses"}`:"\u2014"}</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Tickets</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-tickets">\u2026</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Plan asignado</span>
            <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${Z(n?.serviceName||n?.planName||"Sin plan")}">
              ${Z(n?.serviceName||n?.planName||"Sin plan")}${n?.servicePrice?` \xB7 ${oo(n.servicePrice)}`:""}
            </strong>
          </div>
          ${e.assigned_to_name?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Agente</span>
                   <strong class="crm-rp-kv-val">${Z(e.assigned_to_name)}</strong>
                 </div>`:""}
          ${n?.identification?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">DNI / RUC</span>
                   <strong class="crm-rp-kv-val">${Z(n.identification)}</strong>
                 </div>`:""}
          ${n?.email?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Correo</span>
                   <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${Z(n.email)}">${Z(n.email)}</strong>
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

      <!-- Galer\xEDa Multimedia (Im\xE1genes, Videos y Documentos con Visor) -->
      ${j}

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
  `,r=`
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
  `,A=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${g.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${f.length>0?f.map(T=>{let q=g.has(T.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${q?"is-active":""}"
                        data-tag="${Z(T.name)}"
                        style="--tag-c:${Z(T.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${Z(T.name)}</span>
                        ${q?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${Z(u)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(T=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${Z(T.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${Z(T.author_name||"Agente")} \xB7 ${T.created_at?new Date(T.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${T.id}" title="Eliminar nota">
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
        <button type="button" class="btn-icon-ghost" id="btn-close-side-drawer" title="Cerrar panel CRM" aria-label="Cerrar panel CRM">
          <i class="ri-close-line"></i>
        </button>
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
        ${o==="profile"?I:o==="tickets"?r:A}
      </div>
    </aside>
  `}function io(t){let{conv:e,customer:n,users:o=[],apiFetch:i,refreshInbox:a,onSwitchTab:s,onOpenMedia:l,onClose:p}=t,u=document.getElementById("crm-right-panel");if(!u)return;u.querySelector("#btn-close-side-drawer")?.addEventListener("click",p),u.querySelectorAll(".js-crm-media-subtab").forEach(B=>{B.addEventListener("click",()=>{let U=B.dataset.subtab||"media";u.querySelectorAll(".js-crm-media-subtab").forEach(ye=>ye.classList.toggle("active",ye===B));let D=u.querySelector("#crm-rp-media-pane-visual"),X=u.querySelector("#crm-rp-media-pane-docs");D&&(D.style.display=U==="media"?"block":"none"),X&&(X.style.display=U==="docs"?"block":"none")})}),u.querySelector("#btn-crm-media-expand")?.addEventListener("click",B=>{let U=u.querySelector("#crm-rp-media-grid-extra"),D=B.currentTarget;if(!U)return;let X=U.style.display==="none";U.style.display=X?"grid":"none",D.textContent=X?"Mostrar menos":"Ver todos"}),u.querySelectorAll(".js-crm-open-media").forEach(B=>{B.addEventListener("click",()=>{let U=B,D=U.dataset.mediaType||"image",X=U.dataset.mediaUrl||"",ye=U.dataset.mediaTitle||"Archivo adjunto";X&&(l?l({mediaType:D,mediaUrl:X,mediaTitle:ye}):window.open(X,"_blank","noopener"))})});let g=u.querySelector("#crm-rp-avatar-input");u.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{g?.click()}),g?.addEventListener("change",async()=>{let B=g.files?.[0];if(g.value="",!!B)try{let U=URL.createObjectURL(B),D=await new Promise((ye,be)=>{let H=new Image;H.onload=()=>{try{let ae=document.createElement("canvas");ae.width=512,ae.height=512;let Le=ae.getContext("2d");if(!Le)return be(new Error("Canvas no disponible"));let se=Math.min(H.width,H.height),we=(H.width-se)/2,F=(H.height-se)/2;Le.drawImage(H,we,F,se,se,0,0,512,512),URL.revokeObjectURL(U),ye(ae.toDataURL("image/jpeg",.86))}catch(w){URL.revokeObjectURL(U),be(w)}},H.onerror=()=>{URL.revokeObjectURL(U),be(new Error("No se pudo leer la imagen"))},H.src=U}),X=await i(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:D})});X?.avatar_url&&(e.avatar_url=X.avatar_url,C("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(U){C("Error subiendo foto",U.message,"danger")}});let f=!1,h=async B=>{if(!f){f=!0;try{let U=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),D=ln(B,U);if(!D)return;let X=B.code||`TKT-${String(B.id).padStart(4,"0")}`,ye=vt(B.status),be=`\u{1F3AB} Ticket #${X} \u2014 Estado: ${ye}${B.assignedTechnician?` \xB7 T\xE9cnico: ${B.assignedTechnician}`:""}`;await i(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:be,media_type:"image",media_url:D,media_filename:`${X.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(B.id),ticket_code:X,ticket_subject:String(B.subject||""),ticket_category:String(B.category||"Soporte T\xE9cnico"),ticket_priority:String(B.priority||"normal"),ticket_status:String(B.status||"open"),ticket_technician:String(B.assignedTechnician||""),ticket_customer:String(B.customerName||e.contact_name||""),ticket_description:String(B.description||"")}})})}finally{f=!1}}},v=u.querySelector("#crm-rp-new-ticket-form"),y=u.querySelector("#crm-tkt-tech"),m=u.querySelector("#crm-tkt-tech-search"),$=u.querySelector("#crm-tech-search-wrap"),_=u.querySelector("#crm-tech-dropdown"),j=u.querySelector("#crm-tech-selected-chip"),L=o.map(B=>({id:String(B.id||""),name:String(B.full_name||B.name||B.username||"Usuario").trim(),role:String(B.role_name||B.roleName||B.role||"Usuario").trim(),email:String(B.email||B.username||"").trim(),avatarUrl:String(B.avatarUrl||B.avatar_url||"").trim()})),I=!1,r=async()=>{if(!I){I=!0;try{let B=await i("/api/users"),U=Array.isArray(B?.data)?B.data:Array.isArray(B?.users)?B.users:[];U.length>0&&(L=U.filter(D=>D.active!==!1&&D.status!=="inactive").map(D=>({id:String(D.id||""),name:String(D.name||D.full_name||D.fullName||D.username||"Usuario").trim(),role:String(D.roleName||D.role_name||D.role||"Usuario").trim(),email:String(D.email||D.username||"").trim(),avatarUrl:String(D.avatarUrl||D.avatar_url||"").trim()})))}catch{}}},A=()=>{y&&(y.value=""),j&&(j.style.display="none",j.innerHTML=""),$&&($.style.display="flex"),m&&(m.value="")},T=B=>{if(y&&(y.value=B.name),_&&(_.style.display="none"),$&&($.style.display="none"),j){let U=B.name.split(/\s+/).map(D=>D[0]||"").join("").slice(0,2).toUpperCase()||"US";j.innerHTML=`
        <span class="crm-tech-mini-av">${B.avatarUrl?`<img src="${Z(B.avatarUrl)}" alt="" />`:Z(U)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${Z(B.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${Z(B.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,j.style.display="flex",j.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{A(),m?.focus()})}},q=B=>{if(!_)return;let U=B.trim().toLowerCase(),D=L.filter(X=>!U||X.name.toLowerCase().includes(U)||X.role.toLowerCase().includes(U)||X.email.toLowerCase().includes(U));D.length===0?_.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${Z(B)}"</div>`:(_.innerHTML=D.slice(0,12).map((X,ye)=>{let be=X.name.split(/\s+/).map(H=>H[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${ye}" role="option">
              <span class="crm-tech-mini-av">${X.avatarUrl?`<img src="${Z(X.avatarUrl)}" alt="" />`:Z(be)}</span>
              <span class="crm-tech-opt-info">
                <strong>${Z(X.name)}</strong>
                <small>${Z(X.role)}${X.email?` \xB7 ${Z(X.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),_.querySelectorAll(".js-crm-tech-opt").forEach(X=>{X.addEventListener("mousedown",ye=>{ye.preventDefault();let be=Number(X.dataset.idx),H=D[be];H&&T(H)})})),_.style.display="flex"};m?.addEventListener("focus",async()=>{await r(),q(m.value)}),m?.addEventListener("input",()=>{q(m.value)}),m?.addEventListener("blur",()=>{setTimeout(()=>{_&&(_.style.display="none")},160)}),u.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!v)return;let B=v.style.display==="none";v.style.display=B?"flex":"none",B&&(r(),u.querySelector("#crm-tkt-subject")?.focus())}),u.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{v&&(v.reset(),A(),v.style.display="none")}),v?.addEventListener("submit",async B=>{B.preventDefault();let U=String(u.querySelector("#crm-tkt-subject")?.value||"").trim();if(!U)return;let D=String(u.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),X=String(u.querySelector("#crm-tkt-priority")?.value||"normal"),ye=String(u.querySelector("#crm-tkt-tech")?.value||"").trim(),be=String(u.querySelector("#crm-tkt-desc")?.value||"").trim(),H=!!u.querySelector("#crm-tkt-notify")?.checked;try{let w=await i("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:D,priority:X,subject:U,description:be,status:"open",assignedTechnician:ye})});v.reset(),A(),v.style.display="none",H&&w?.ticket?(await h({id:w.ticket.id,subject:w.ticket.subject,category:w.ticket.category,priority:w.ticket.priority,status:w.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:w.ticket.assigned_technician,updatedAt:w.ticket.created_at}),C("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):C("Ticket creado",`#TKT-${String(w?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(w){C("Error creando ticket",w.message,"danger")}}),u.querySelectorAll(".js-crm-rp-tab").forEach(B=>{B.addEventListener("click",()=>{let U=B.dataset.tab||"profile";s(U)})}),u.querySelectorAll(".js-crm-rp-toggle-tag").forEach(B=>{B.addEventListener("click",async()=>{let U=B.dataset.tag||"";if(!U)return;let D=new Set(Array.isArray(e.tags)?e.tags:[]);D.has(U)?D.delete(U):D.add(U);try{await i(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(D)})}),await a()}catch(X){C("Error actualizando etiquetas",X.message,"danger")}})}),u.querySelector("#crm-rp-note-form")?.addEventListener("submit",async B=>{B.preventDefault();let U=u.querySelector("#crm-rp-note-input"),D=String(U?.value||"").trim();if(D)try{await i(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:D})}),U&&(U.value=""),C("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(X){C("Error guardando nota",X.message,"danger")}}),u.querySelectorAll(".js-crm-rp-del-note").forEach(B=>{B.addEventListener("click",async()=>{let U=Number(B.dataset.noteId);if(U)try{await i(`/api/inbox/notes/${U}`,{method:"DELETE"}),await a()}catch(D){C("Error eliminando nota",D.message,"danger")}})}),(async()=>{let B=document.getElementById("crm-rp-invoices-list"),U=document.getElementById("crm-rp-invoices-count"),D=document.getElementById("crm-rp-tickets-list"),X=document.getElementById("crm-rp-tickets-count"),ye=document.getElementById("crm-rp-kpi-tickets"),be=document.getElementById("crm-rp-smartolt-block"),H=document.getElementById("crm-rp-smartolt-body"),w=async(ae="",Le=!1)=>{if(!(!be||!H))try{let se=new URLSearchParams;ae?se.set("serial",ae):n?.equipmentSerial&&se.set("serial",String(n.equipmentSerial)),n?.customerCode&&se.set("customerCode",String(n.customerCode)),(n?.fullName||e.contact_name)&&se.set("name",String(n?.fullName||e.contact_name)),Le&&se.set("force","1");let we=await i(`/api/smartolt/onu/lookup?${se.toString()}`);if(!we?.enabled){be.style.display="none";return}be.style.display="flex";let F=we.onu;if(!F){H.innerHTML=`
            <div style="font-size:0.75rem;color:var(--ui-text-3);">No se encontr\xF3 ONU vinculada autom\xE1ticamente.</div>
            <div style="display:flex;gap:5px;">
              <input type="text" id="crm-smartolt-sn-input" class="form-control" placeholder="Buscar por SN o External ID\u2026" style="flex:1;font-size:0.75rem;padding:5px 8px;" value="${Z(ae)}" />
              <button type="button" id="btn-crm-smartolt-sn-go" class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem;">Buscar</button>
            </div>
          `,H.querySelector("#btn-crm-smartolt-sn-go")?.addEventListener("click",()=>{let ke=H.querySelector("#crm-smartolt-sn-input")?.value?.trim()||"";ke&&w(ke,!0)});return}let fe=String(F.status||"").toLowerCase(),pe=fe.includes("online")?"is-ok":fe.includes("power")?"is-warn":"is-danger",Me=F.signalQuality==="optimal"?"is-ok":F.signalQuality==="warning"?"is-warn":F.signalQuality==="critical"?"is-danger":"is-muted",G=String(F.adminStatus||"").toLowerCase()==="disabled",xe=fe.includes("los"),le=fe.includes("power"),je=fe.includes("online"),M=G?"Servicio suspendido administrativamente en OLT":xe?"Sin se\xF1al \xF3ptica (LOS) \u2014 Posible corte o desconexi\xF3n de fibra":le?"Falla de energ\xEDa (Power Fail) \u2014 Router/ONU apagado o sin luz":je&&F.signalQuality==="critical"?"Online con atenuaci\xF3n cr\xEDtica \u2014 Revisar conector/empalme":je?"Enlace \xF3ptico operativo":`Estado actual: ${F.status}`,V=!!(n?.id&&(F.sn||F.externalId)&&String(n.equipmentSerial||"").trim().toLowerCase()!==String(F.sn||F.externalId).trim().toLowerCase()),K=parseFloat(String(F.rxPower||"").replace(/[^\d.-]/g,"")),me=Number.isFinite(K)?Math.max(8,Math.min(100,Math.round((K+32)/16*100))):F.signalQuality==="optimal"?90:F.signalQuality==="warning"?55:25,Q=20,ce=Math.max(1,Math.round(me/100*Q)),ve=F.signalQuality==="optimal"?"is-ok":F.signalQuality==="warning"?"is-warn":"is-danger",Pe=Array.from({length:Q},(ke,Ce)=>`<span class="crm-signal-bar ${Ce<ce?`is-filled ${ve}`:""}"></span>`).join("");H.innerHTML=`
          <div class="crm-smartolt-head">
            <strong class="crm-smartolt-olt">${Z(F.oltName||"OLT")} \xB7 ${Z(F.board)}/${Z(F.port)}:${Z(F.onuId)}</strong>
            <span class="crm-rp-badge ${pe}">${Z(F.status)}</span>
          </div>
          <div style="font-size:0.71rem;color:var(--ui-text-2);background:var(--ui-bg-2,rgba(128,128,128,0.08));padding:5px 8px;border-radius:8px;">
            ${Z(M)}
          </div>
          <div class="crm-signal-meter-block">
            <div class="crm-signal-meter-head">
              <span class="crm-rp-kv-label">Se\xF1al Rx / Tx</span>
              <span class="crm-signal-meter-val ${Me}">${Z(F.rxPower)} / ${Z(F.txPower)} \xB7 ${Z(F.signalLabel)}</span>
            </div>
            <div class="crm-signal-bars" role="img" aria-label="Calidad de se\xF1al \xF3ptica ${me}%">
              ${Pe}
            </div>
          </div>
          <div class="crm-rp-kv-row" style="padding:2px 0;">
            <span class="crm-rp-kv-label">Serial ONU</span>
            <strong class="crm-rp-kv-val" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;">${Z(F.sn||F.externalId)}</strong>
          </div>
          ${F.downloadProfile&&F.downloadProfile!=="\u2014"?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Perfil OLT</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.73rem;">\u2193 ${Z(F.downloadProfile)} \xB7 \u2191 ${Z(F.uploadProfile)}</strong>
                </div>`:""}
          <div class="m3-olt-speed-box" id="crm-smartolt-speed-box">
            <div class="m3-olt-speed-head">
              <span class="crm-rp-kv-label" style="display:inline-flex;align-items:center;gap:5px;">
                <span class="m3-live-pulse"></span>
                <span>Velocidad en tiempo real</span>
              </span>
              <button type="button" id="btn-crm-smartolt-speed-refresh" class="m3-olt-mini-btn" title="Actualizar tr\xE1fico en vivo">
                <i class="ri-pulse-line"></i> Live
              </button>
            </div>
            <div class="m3-olt-speed-grid">
              <div class="m3-olt-speed-pill is-dl">
                <span class="m3-olt-speed-lbl">\u2193 Descarga</span>
                <strong id="crm-smartolt-dl-val" class="m3-olt-speed-num">${Z(F.downloadSpeed||F.downloadProfile||"\u2014")}</strong>
              </div>
              <div class="m3-olt-speed-pill is-ul">
                <span class="m3-olt-speed-lbl">\u2191 Subida</span>
                <strong id="crm-smartolt-ul-val" class="m3-olt-speed-num">${Z(F.uploadSpeed||F.uploadProfile||"\u2014")}</strong>
              </div>
            </div>
            <div id="crm-smartolt-traffic-graph-wrap" class="m3-olt-graph-wrap" style="display:none;">
              <img id="crm-smartolt-traffic-graph" alt="Tr\xE1fico en tiempo real ONU" />
            </div>
          </div>
          ${F.uptime||F.distance?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Uptime / Dist.</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.72rem;">${Z([F.uptime,F.distance].filter(Boolean).join(" \xB7 "))}</strong>
                </div>`:""}
          ${V?`<button type="button" id="btn-crm-smartolt-link" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:5px 8px;color:#b45309;margin-top:2px;">
                  <i class="ri-link"></i> Vincular SN a ficha del cliente
                </button>`:""}
          <div class="m3-olt-actions-row">
            <button type="button" class="m3-olt-act-pill is-reboot js-smartolt-act" data-act="reboot" title="Reiniciar ONU remotamente">
              <i class="ri-restart-line"></i><span>Reiniciar</span>
            </button>
            <button type="button" class="m3-olt-act-pill ${G?"is-enable":"is-suspend"} js-smartolt-act" data-act="${G?"enable":"disable"}" title="${G?"Reactivar servicio en OLT":"Suspender servicio en OLT"}">
              <i class="${G?"ri-wifi-line":"ri-wifi-off-line"}"></i><span>${G?"Activar":"Suspender"}</span>
            </button>
            <button type="button" class="m3-olt-act-pill is-deauth js-smartolt-act" data-act="delete" title="Desautorizar ONU de la OLT">
              <i class="ri-delete-bin-6-line"></i><span>Desautorizar</span>
            </button>
          </div>
          <button type="button" id="btn-crm-smartolt-draft" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:6px 8px;margin-top:4px;border-radius:9999px;">
            <i class="ri-chat-forward-line"></i> Insertar diagn\xF3stico en el chat
          </button>
        `;let Je=async()=>{if(!F.externalId)return;let ke=H.querySelector("#crm-smartolt-dl-val"),Ce=H.querySelector("#crm-smartolt-ul-val"),N=H.querySelector("#crm-smartolt-traffic-graph-wrap"),W=H.querySelector("#crm-smartolt-traffic-graph");try{let z=await i(`/api/smartolt/onu/${encodeURIComponent(F.externalId)}/advanced`),O=z?.traffic?.download||z?.rxRate||z?.downloadRate||z?.speedProfiles?.download||F.downloadProfile,ne=z?.traffic?.upload||z?.txRate||z?.uploadRate||z?.speedProfiles?.upload||F.uploadProfile;ke&&O&&(ke.textContent=String(O)),Ce&&ne&&(Ce.textContent=String(ne))}catch{}if(N&&W)try{let z=await i(`/api/smartolt/onu/${encodeURIComponent(F.externalId)}/graph/traffic`),O=z?.dataUrl||z?.image||"";O&&(W.src=O,N.style.display="block")}catch{}};H.querySelector("#btn-crm-smartolt-speed-refresh")?.addEventListener("click",()=>{Je()}),Je(),H.querySelector("#btn-crm-smartolt-link")?.addEventListener("click",async()=>{if(n?.id)try{let ke=await i(`/api/smartolt/customer/${encodeURIComponent(String(n.id))}/link-onu`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({serial:F.sn||F.externalId})});n.equipmentSerial=F.sn||F.externalId,C("SmartOLT",ke?.message||"ONU vinculada al cliente.","success"),w(F.sn||F.externalId,!1)}catch(ke){C("Error SmartOLT",ke.message,"danger")}}),H.querySelector("#btn-crm-smartolt-draft")?.addEventListener("click",()=>{let ke=n?.fullName||e.contact_name||"Estimado cliente",Ce="";G?Ce=`Hola ${ke}, revisamos su l\xEDnea de fibra \xF3ptica y figura suspendida administrativamente. Perm\xEDtame verificar su estado de cuenta para reactivarla cuanto antes.`:le?Ce=`Hola ${ke}, acabamos de revisar su equipo en nuestra central y nos indica *falta de energ\xEDa el\xE9ctrica (Power Fail)*. Por favor verifique que su router/ONU est\xE9 conectado a la corriente y encendido.`:xe?Ce=`Hola ${ke}, revisamos su conexi\xF3n en nuestra central y detectamos *p\xE9rdida de se\xF1al \xF3ptica (LOS)*. Por favor verifique que el cable delgado de fibra \xF3ptica no est\xE9 desconectado o doblado; si todo se ve bien, coordinaremos una visita t\xE9cnica.`:F.signalQuality==="critical"?Ce=`Hola ${ke}, su equipo est\xE1 conectado pero registra *se\xF1al \xF3ptica d\xE9bil (${F.rxPower})*. Vamos a coordinar una revisi\xF3n t\xE9cnica para optimizar la potencia de su fibra.`:Ce=`Hola ${ke}, acabamos de verificar su conexi\xF3n en nuestra central OLT: su equipo est\xE1 *Online* con se\xF1al \xF3ptica *${F.signalLabel}* (${F.rxPower}). Si nota lentitud, podemos reiniciar su equipo de forma remota ahora mismo.`;let N=document.getElementById("chat-composer-input");N?(N.value=Ce,N.dispatchEvent(new Event("input",{bubbles:!0})),N.focus(),C("Diagn\xF3stico listo","Mensaje insertado en el cuadro de texto para enviar.","success")):(navigator.clipboard?.writeText(Ce).catch(()=>{}),C("Diagn\xF3stico copiado","Texto copiado al portapapeles.","info"))}),H.querySelectorAll(".js-smartolt-act").forEach(ke=>{ke.addEventListener("click",async()=>{let Ce=ke.dataset.act;if(Ce==="disable"&&!window.confirm(`\xBFSuspender la ONU ${F.sn||F.externalId} en SmartOLT?`)||Ce==="delete"&&!window.confirm(`\u26A0\uFE0F \xBFDesautorizar (eliminar) la ONU ${F.sn||F.externalId} de la OLT? Esta acci\xF3n desconectar\xE1 al cliente.`))return;let N=ke,W=N.innerHTML;N.disabled=!0,N.innerHTML='<i class="ri-loader-4-line ri-spin"></i>';try{let z=await i(`/api/smartolt/onu/${encodeURIComponent(F.externalId)}/${Ce}`,{method:"POST"});C("SmartOLT",z?.message||"Comando ejecutado correctamente.","success"),setTimeout(()=>{w(F.sn||F.externalId,!0)},1200)}catch(z){C("Error SmartOLT",z.message,"danger")}finally{N.disabled=!1,N.innerHTML=W}})})}catch{}};if(document.getElementById("btn-crm-smartolt-refresh")?.addEventListener("click",()=>{w("",!0)}),w(),B)if(!n?.id)B.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',U&&(U.textContent="0");else try{let ae=await i(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),Le=Array.isArray(ae?.data)?ae.data:[];U&&(U.textContent=String(Le.length)),Le.length===0?B.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':B.innerHTML=Le.slice(0,12).map(se=>{let we=String(se.status||"pending").toLowerCase(),F=we==="paid"?"is-ok":we==="overdue"?"is-danger":"is-warn",fe=we==="paid"?"Pagado":we==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${Z(se.period||se.invoiceNumber||`Recibo #${se.id}`)}</strong>
                      <div class="crm-rp-row-sub">${Z(se.invoiceNumber||"")}${se.dueDate?` \xB7 Vence ${Z(String(se.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${oo(se.amount??se.total??0)}</div>
                      <span class="crm-rp-badge ${F}">${fe}</span>
                    </div>
                  </div>
                `}).join("")}catch{B.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[ae,Le]=await Promise.all([i("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?i(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),we=(Array.isArray(ae?.tickets)?ae.tickets:[]).filter(G=>Number(G.conversation_id)===Number(e.id)||n?.id&&Number(G.customer_id)===Number(n.id)),F=Array.isArray(Le?.data)?Le.data:[],fe=n?.id?F.filter(G=>Number(G.customerId)===Number(n.id)||n.fullName&&String(G.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],pe=[...we.map(G=>({rawId:Number(G.id),isSupportTicket:!0,code:`TKT-${String(G.id).padStart(4,"0")}`,subject:G.subject||G.category||"Ticket de soporte",category:G.category||"Soporte T\xE9cnico",detail:G.description||"",status:String(G.status||"open"),priority:String(G.priority||"normal"),technician:String(G.assigned_technician||""),date:G.updated_at||G.created_at||""})),...fe.map(G=>({rawId:Number(G.id),isSupportTicket:!1,code:G.orderCode||`ORD-${G.id}`,subject:G.title||G.type||"Orden t\xE9cnica",category:G.type||"Operaciones",detail:G.notes||G.address||"",status:String(G.status||"pending"),priority:String(G.priority||"normal"),technician:String(G.assignedTechnician||""),date:G.createdAt||""}))],Me=pe.filter(G=>!["closed","resolved","completed","cancelled","rejected"].includes(G.status.toLowerCase())).length;ye&&(ye.textContent=pe.length>0?`${pe.length} (${Me} ab.)`:"0"),X&&(X.textContent=String(pe.length)),D&&(pe.length===0?D.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(D.innerHTML=pe.map((G,xe)=>{let le=G.status.toLowerCase(),M=["closed","resolved","completed"].includes(le)?"is-ok":le==="urgent"||G.priority==="high"||G.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${Z(G.code)} \xB7 ${Z(G.subject)}</strong>
                    <span class="crm-rp-badge ${M}">${Z(vt(G.status))}</span>
                  </div>
                  ${G.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${Z(G.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${G.technician?`T\xE9cnico: <strong>${Z(G.technician)}</strong> \xB7 `:""}${G.date?new Date(G.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${G.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${xe}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${le==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${le==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${le==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${le==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${le==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${xe}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),D.querySelectorAll(".js-crm-tkt-status").forEach(G=>{G.addEventListener("change",async()=>{let xe=Number(G.dataset.tktIdx),le=pe[xe],je=G.value;if(!(!le||!le.isSupportTicket))try{await i(`/api/bot/tickets/${le.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:je})}),le.status=je,await h({id:le.rawId,code:le.code,subject:le.subject,category:le.category,priority:le.priority,status:je,customerName:n?.fullName||e.contact_name,assignedTechnician:le.technician,updatedAt:new Date().toISOString()}),C(`Ticket ${le.code} actualizado`,`Estado: ${vt(je)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(M){C("Error actualizando ticket",M.message,"danger")}})}),D.querySelectorAll(".js-crm-tkt-send-card").forEach(G=>{G.addEventListener("click",async()=>{let xe=Number(G.dataset.tktIdx),le=pe[xe];if(le)try{await h({id:le.rawId,code:le.code,subject:le.subject,category:le.category,priority:le.priority,status:le.status,customerName:n?.fullName||e.contact_name,assignedTechnician:le.technician,updatedAt:new Date().toISOString()}),C("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${le.code} al chat.`,"success"),await a()}catch(je){C("Error enviando tarjeta",je.message,"danger")}})})))}catch{ye&&(ye.textContent="0"),D&&(D.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var ct=new Map,Et=[],zn=0;async function go(t=!1){let e=Date.now();if(!t&&Et.length>0&&e-zn<3e4)return Et;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return Et=n,zn=e,Et;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(Et=i.data,zn=e)}catch{}return Et}function dn(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Ht(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:Et;if(!n||n.length===0)return go(!1).catch(()=>{}),null;let o=[dn(t.contact_phone),dn(t.external_contact_id),dn(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let l=dn(s.phone);return l&&o.includes(l)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}var At=[],un=0,Dn=null;function gs(t){let e=Date.now();if(un>0&&e-un<6e4||Dn)return;let n=localStorage.getItem("turbonetwork_active_tenant")||"turbonetwork";Dn=fetch("/api/smartolt/onus",{credentials:"include",headers:{"x-tenant-id":n}}).then(o=>o.ok?o.json():null).then(o=>{let i=Array.isArray(o?.onus)?o.onus:Array.isArray(o?.data)?o.data:[];At=i,un=Date.now(),i.length>0&&t&&t()}).catch(()=>{un=Date.now()}).finally(()=>{Dn=null})}function yo(t){if(!t)return null;if(At.length>0){let n=Ht(t),o=String(n?.equipmentSerial||"").trim().toLowerCase(),i=String(n?.customerCode||"").trim().toLowerCase(),a=String(n?.fullName||t.contact_name||"").trim().toLowerCase();if(o){let s=At.find(l=>String(l.sn||"").trim().toLowerCase()===o||String(l.externalId||"").trim().toLowerCase()===o);if(s)return s}if(i){let s=At.find(l=>String(l.externalId||"").trim().toLowerCase()===i||String(l.name||"").trim().toLowerCase().includes(i));if(s)return s}if(a.length>=5){let s=At.find(l=>{let p=String(l.name||"").trim().toLowerCase();return p&&(p===a||p.includes(a)||a.includes(p))});if(s)return s}}let e=String(t.contact_handle||"").replace(/\D/g,"");return e==="51900000101"?{status:"Online",signalQuality:"critical",rxPower:"-29.4 dBm",sn:"DEMO-CRIT-01"}:e==="51900000102"?{status:"Power fail",signalQuality:"warning",rxPower:"\u2014",sn:"DEMO-PWR-02"}:e==="51900000103"?{status:"LOS",signalQuality:"critical",rxPower:"\u2014",sn:"DEMO-LOS-03"}:e==="51900000104"?{status:"Online",signalQuality:"optimal",rxPower:"-18.6 dBm",sn:"DEMO-OK-04"}:null}function St(t){let e=yo(t);if(!e)return null;let n=String(e.status||"").toLowerCase(),o=parseFloat(String(e.rxPower||"").replace(/[^\d.-]/g,"")),i=n.includes("power")||n.includes("dying"),a=n.includes("los")||n.includes("wire")||n.includes("offline")&&!i,s=!a&&!i&&(e.signalQuality==="critical"||Number.isFinite(o)&&o<=-27.5);return a?"los":i?"power":s?"critical":"ok"}var bo="tn_inbox_status_chips_v1",fo="tn_inbox_filters_collapsed_v1";function ho(){try{return localStorage.getItem(fo)==="1"}catch{return!1}}function ys(t){try{localStorage.setItem(fo,t?"1":"0")}catch{}}var Jn=[{id:"olt-ok",label:"Online",icon:"ri-checkbox-circle-fill",color:"#10b981",kind:"olt",matchValue:"ok"},{id:"olt-los",label:"Fibra rota",icon:"ri-link-unlink-m",color:"#ef4444",kind:"olt",matchValue:"los"},{id:"olt-power",label:"Energ\xEDa",icon:"ri-flashlight-fill",color:"#f59e0b",kind:"olt",matchValue:"power"},{id:"olt-critical",label:"Cr\xEDtica",icon:"ri-prohibited-line",color:"#f43f5e",kind:"olt",matchValue:"critical"}],bs=["ri-checkbox-circle-fill","ri-link-unlink-m","ri-flashlight-fill","ri-prohibited-line","ri-star-fill","ri-user-follow-fill","ri-customer-service-2-fill","ri-money-dollar-circle-fill","ri-tools-fill","ri-alarm-warning-fill","ri-shield-check-fill","ri-bookmark-fill"];function kt(){try{let t=localStorage.getItem(bo);if(!t)return Jn.map(n=>({...n}));let e=JSON.parse(t);if(Array.isArray(e)&&e.length>0)return e.filter(n=>n&&typeof n.id=="string"&&typeof n.label=="string")}catch{}return Jn.map(t=>({...t}))}function Dt(t){try{localStorage.setItem(bo,JSON.stringify(t))}catch{}}function Ut(t){let{sub:e,apiFetch:n,refreshInbox:o,rerender:i,editingId:a}=t,s=document.getElementById("global-form-dialog");s||(s=document.createElement("dialog"),s.id="global-form-dialog",s.className="m3-global-form-dialog",s.addEventListener("click",y=>{y.target===s&&s?.close()}),document.body.appendChild(s));let l=kt(),p=a?l.find(y=>y.id===a):void 0,u=p?.icon||"ri-bookmark-fill",g=p?.color||"#2563eb",f=p?.kind||"tag",h=p?.kind==="olt"?p.matchValue:"ok",v=()=>{let y=kt();s.innerHTML=`
      <div class="crm-form-modal-surface m3-status-modal">
        <div class="m3-status-modal-head">
          <div class="m3-status-modal-title-wrap">
            <span class="m3-status-modal-ico"><i class="ri-equalizer-line"></i></span>
            <div>
              <h3>Organizar estados</h3>
              <p>Crea, edita, ordena o elimina los estados visibles en tu bandeja.</p>
            </div>
          </div>
          <button type="button" class="m3-status-close-btn" id="close-status-manager" aria-label="Cerrar">
            <i class="ri-close-line"></i>
          </button>
        </div>

        <form id="m3-status-crud-form" class="m3-status-form-card">
          <div class="m3-status-fields-grid">
            <div class="m3-st-field">
              <label class="m3-st-label" for="m3-st-label">Nombre del estado *</label>
              <input type="text" id="m3-st-label" class="m3-st-input" placeholder="Ej. Pendiente pago, VIP..." value="${P(p?.label||"")}" required maxlength="28" />
            </div>
            <div class="m3-st-field">
              <label class="m3-st-label" for="m3-st-kind">Tipo de filtro</label>
              <select id="m3-st-kind" class="m3-st-select">
                <option value="tag" ${f==="tag"?"selected":""}>Etiqueta de chat</option>
                <option value="olt" ${f==="olt"?"selected":""}>Estado OLT</option>
              </select>
            </div>
            <div class="m3-st-field" id="m3-st-olt-wrap" style="display:${f==="olt"?"flex":"none"};">
              <label class="m3-st-label" for="m3-st-olt-key">Evento OLT</label>
              <select id="m3-st-olt-key" class="m3-st-select">
                <option value="ok" ${h==="ok"?"selected":""}>Online OK</option>
                <option value="los" ${h==="los"?"selected":""}>Fibra rota (LOS)</option>
                <option value="power" ${h==="power"?"selected":""}>Sin energ\xEDa</option>
                <option value="critical" ${h==="critical"?"selected":""}>Se\xF1al cr\xEDtica</option>
              </select>
            </div>
          </div>

          <div class="m3-status-picker-row">
            <div class="m3-st-color-box">
              <label class="m3-st-label" for="m3-st-color">Color</label>
              <label class="m3-st-color-pill" for="m3-st-color">
                <input type="color" id="m3-st-color" value="${g}" class="m3-status-color-input" />
                <span id="m3-st-color-hex">${g.toUpperCase()}</span>
              </label>
            </div>
            <div class="m3-st-icons-box">
              <span class="m3-st-label">\xCDcono</span>
              <div class="m3-status-icon-grid" id="m3-status-icon-grid" role="radiogroup" aria-label="Elegir icono">
                ${bs.map(L=>`
                  <button type="button" class="m3-status-icon-opt ${L===u?"is-selected":""}" data-icon="${L}" title="${L}">
                    <i class="${L}"></i>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="m3-status-form-actions">
            ${p?'<button type="button" class="m3-status-btn-ghost" id="btn-cancel-edit-status">Cancelar edici\xF3n</button>':'<button type="button" class="m3-status-btn-ghost" id="btn-reset-default-statuses"><i class="ri-refresh-line"></i> Restaurar OLT</button>'}
            <button type="submit" class="m3-status-btn-primary">
              <i class="${p?"ri-save-3-line":"ri-add-line"}"></i>
              <span>${p?"Guardar cambios":"Crear estado"}</span>
            </button>
          </div>
        </form>

        <div class="m3-status-list">
          ${y.map((L,I)=>`
            <div class="m3-status-list-item">
              <div class="m3-status-item-preview" style="--chip-color:${L.color};">
                <i class="${L.icon}"></i>
                <span>${P(L.label)}</span>
                <small>${L.kind==="olt"?"OLT":"Etiqueta"}</small>
              </div>
              <div class="m3-status-item-actions">
                <button type="button" class="m3-st-act-btn js-st-up" data-idx="${I}" ${I===0?"disabled":""} title="Subir">
                  <i class="ri-arrow-up-s-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn js-st-down" data-idx="${I}" ${I===y.length-1?"disabled":""} title="Bajar">
                  <i class="ri-arrow-down-s-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn js-st-edit" data-id="${L.id}" title="Editar">
                  <i class="ri-pencil-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn is-danger js-st-del" data-id="${L.id}" title="Eliminar">
                  <i class="ri-delete-bin-6-line"></i>
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `,s.querySelector("#close-status-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-status")?.addEventListener("click",()=>{Ut({sub:e,apiFetch:n,refreshInbox:o,rerender:i})}),s.querySelector("#btn-reset-default-statuses")?.addEventListener("click",()=>{Dt(Jn.map(L=>({...L}))),e.tagFilter="",i(),Ut({sub:e,apiFetch:n,refreshInbox:o,rerender:i}),C("Estados restaurados","Se restauraron los 4 estados OLT predeterminados.","info")});let m=s.querySelector("#m3-st-kind"),$=s.querySelector("#m3-st-olt-wrap");m?.addEventListener("change",()=>{f=m.value==="olt"?"olt":"tag",$&&($.style.display=f==="olt"?"flex":"none")});let _=s.querySelector("#m3-st-color"),j=s.querySelector("#m3-st-color-hex");_?.addEventListener("input",()=>{g=_.value,j&&(j.textContent=g.toUpperCase())}),s.querySelectorAll(".m3-status-icon-opt").forEach(L=>{L.addEventListener("click",()=>{u=L.getAttribute("data-icon")||"ri-bookmark-fill",s.querySelectorAll(".m3-status-icon-opt").forEach(I=>I.classList.remove("is-selected")),L.classList.add("is-selected")})}),s.querySelector("#m3-status-crud-form")?.addEventListener("submit",async L=>{L.preventDefault();let I=(s.querySelector("#m3-st-label")?.value||"").trim(),r=s.querySelector("#m3-st-color")?.value||"#2563eb",A=s.querySelector("#m3-st-kind")?.value==="olt"?"olt":"tag",T=s.querySelector("#m3-st-olt-key")?.value||"ok";if(!I)return;let q=kt(),R=A==="olt"?T:I;if(p){let B=q.findIndex(U=>U.id===p.id);B>=0&&(q[B]={...q[B],label:I,color:r,icon:u,kind:A,matchValue:R})}else q.push({id:`st-${Date.now()}`,label:I,color:r,icon:u,kind:A,matchValue:R});if(Dt(q),A==="tag"&&!e.tags.some(B=>B.name.toLowerCase()===I.toLowerCase()))try{await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:I,color:r,scope:"both"})}),await o()}catch{}i(),Ut({sub:e,apiFetch:n,refreshInbox:o,rerender:i}),C(p?"Estado actualizado":"Estado creado",`"${I}" ya est\xE1 disponible en tu bandeja.`,"success")}),s.querySelectorAll(".js-st-up").forEach(L=>{L.addEventListener("click",()=>{let I=Number(L.getAttribute("data-idx")),r=kt();I>0&&I<r.length&&([r[I-1],r[I]]=[r[I],r[I-1]],Dt(r),i(),v())})}),s.querySelectorAll(".js-st-down").forEach(L=>{L.addEventListener("click",()=>{let I=Number(L.getAttribute("data-idx")),r=kt();I>=0&&I<r.length-1&&([r[I+1],r[I]]=[r[I],r[I+1]],Dt(r),i(),v())})}),s.querySelectorAll(".js-st-edit").forEach(L=>{L.addEventListener("click",()=>{let I=L.getAttribute("data-id")||"";Ut({sub:e,apiFetch:n,refreshInbox:o,rerender:i,editingId:I})})}),s.querySelectorAll(".js-st-del").forEach(L=>{L.addEventListener("click",()=>{let I=L.getAttribute("data-id")||"",r=kt().filter(A=>A.id!==I);Dt(r),e.tagFilter="",i(),v(),C("Estado eliminado","Se quit\xF3 el estado de la bandeja.","info")})})};v(),s.open||s.showModal()}function pn(t,e="avatar"){let n=yo(t),o=St(t);if(!n||!o)return"";let i=e==="avatar"?"m3-olt-avatar-badge":"m3-olt-dot";return o==="los"?`<span class="${i} is-los" title="OLT: Fibra rota / LOS (${P(n.sn||n.status)})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12h4l2-3 1 6"/>
        <path d="M14 9l2 6 2-3h3"/>
        <path d="M10 5l4 14"/>
      </svg>
    </span>`:o==="power"?`<span class="${i} is-power" title="OLT: Falta de energ\xEDa / Power Fail (${P(n.sn||n.status)})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>
      </svg>
    </span>`:o==="critical"?`<span class="${i} is-critical" title="OLT: Se\xF1al cr\xEDtica (${P(n.rxPower||"Baja")})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8"/>
        <path d="M6.34 6.34l11.32 11.32"/>
      </svg>
    </span>`:`<span class="${i} is-ok" title="OLT: Online OK (${P(n.rxPower||"\xD3ptima")})">
    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7"/>
    </svg>
  </span>`}function Un(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),l=document.getElementById("chat-composer-input"),p=document.getElementById("btn-toggle-emoji-picker"),u=document.getElementById("btn-attach-media-file"),g=document.getElementById("btn-open-quick-replies-inline"),f=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let h=e||!i;l&&(l.disabled=h,l.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),p&&p.setAttribute("aria-disabled",h?"true":"false"),u&&u.setAttribute("aria-disabled",h?"true":"false"),g&&g.setAttribute("aria-disabled",h?"true":"false"),f&&(f.disabled=h)}function P(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function wt(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${k("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${k("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${k("refresh",11)}<span>Reintentar</span>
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
  `}function Kn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${k("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${k("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function lt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function fs(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function bn(t,e,n="",o=""){let i=fs(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function mn(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function so(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function Qn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Ft(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function vo(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,l=t.detail||a;return{pct:o,detail:l,title:s}}function hs(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=vo(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Gt=new Map;function wo(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function Fn(t){return t?P(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function Wn(t){let e=wo(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Gt.get(n);if(a){let s=a.title||o,l=a.description||"",p=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${p?`<div class="wa-link-preview-img-box"><img src="${p}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(s)}</strong>
          ${l?`<p class="wa-link-preview-desc">${P(l)}</p>`:""}
          <span class="wa-link-preview-domain">${k("link",11)} ${P(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${P(o)}</strong>
        <span class="wa-link-preview-domain">${k("link",11)} ${P(o)}</span>
      </div>
    </a>
  `}async function vs(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Gt.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(u=>u.json()),o&&!o.error&&Gt.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",l=o.image||"",p=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${l?`<div class="wa-link-preview-img-box"><img src="${l}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${p}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${p}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${P(s)}</p>`:""}
          <span class="wa-link-preview-domain">${k("link",11)} ${P(o.domain||i)}</span>
        </div>
      `}catch{}})}function ro(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function ws(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${P(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${k("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${k("play",16)}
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
              <span class="wa-audio-mic-indicator" title="Nota de voz">${k("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${k("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${P(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${P(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${k("download",15)}
        </a>
      </div>
    </div>
  `}function xo(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(r=>r&&r.platform==="whatsapp"),s=a[0]||null,l=a[1]||null,p=t.channelFilter==="all"?"whatsapp":t.channelFilter,u=r=>{if(!r)return"";let A=i.find(R=>R.id===r);if(!A)return"";let T=String(A.display_name||A.name||"").trim(),q=String(A.phone_number||"").trim();return T||(q?`\xB7\xB7\xB7${q.slice(-4)}`:r.slice(0,8))},g=t.conversations.filter(r=>{if(p==="whatsapp"){if(r.channel!=="whatsapp"||l&&(r.octuvia_account_id||"")===l.id||t.accountFilter&&(r.octuvia_account_id||"")!==t.accountFilter)return!1}else if(p==="whatsapp2"){if(r.channel!=="whatsapp"||!l||(r.octuvia_account_id||"")!==l.id)return!1}else if(r.channel!==p)return!1;if(t.tagFilter&&t.tagFilter!=="all")if(t.tagFilter.startsWith("__olt:")){let A=t.tagFilter.slice(6);if(St(r)!==A)return!1}else{let A=lt(r.tags_json),T=r.tag&&r.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!A.some(q=>q.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let A=t.searchQuery.toLowerCase(),T=lt(r.tags_json).join(" ").toLowerCase();return r.contact_name.toLowerCase().includes(A)||r.contact_handle.toLowerCase().includes(A)||r.last_message_text.toLowerCase().includes(A)||T.includes(A)}return!0}),f=t.selectedConversationId!==null&&g.find(r=>r.id===t.selectedConversationId)||null,h=f?t.messages.filter(r=>r.conversation_id===f.id):[],v=f?t.notes.filter(r=>r.conversation_id===f.id):[],y=f?lt(f.tags_json):[],m=f?.assigned_user_id&&t.users.find(r=>r.id===f.assigned_user_id)||null,$=g.map(r=>{let A=f?.id===r.id,T=xn(r.contact_name,"WA"),q=St(r),R=pn(r),B=lt(r.tags_json),U=B.slice(0,2),D=Math.max(0,B.length-2),X=r.assigned_user_id?t.users.find(be=>be.id===r.assigned_user_id):null,ye=a.length>1&&r.channel==="whatsapp"&&r.octuvia_account_id?u(r.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${A?"active":""} js-select-conv" data-conv-id="${r.id}">
          <div class="conv-avatar ${q?`is-olt-${q}`:""}" style="background:${r.avatar_color};">
            ${r.avatar_url?`<img src="${P(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${T||"WA"}</span>`}
            ${R}
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${r.contact_name}</span>
                ${ye?`<span class="conv-line-badge" title="L\xEDnea: ${P(ye)}">${P(ye)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${r.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${r.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${U.length>0?U.map(be=>bn(be,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${r.contact_handle}</span>`}
                ${D>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${D}</span>`:""}
                ${X?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${X.full_name}">\u2022 ${X.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${r.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${r.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),_=(r,A)=>{let T=r.sender_type==="contact",q=r.sender_type==="chatbot"||r.sender_type==="bot",R=A===h.length-1,B=r.media_type==="audio",U=r.media_type==="sticker"||!!r.media_url?.includes("sticker"),D=r.media_type==="image"&&!U,X=r.media_type==="video",ye=!!(r.reply_to_body||r.reply_to_media_url),be=r.reply_to_media_type==="image"||!!r.reply_to_media_url,H=ye?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${r.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${P(r.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${be?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${k("image",12)} Foto</span> `:""}
                ${P(r.reply_to_body||(be?"Foto":""))}
              </div>
            </div>
            ${r.reply_to_media_url&&be?`
              <div class="chat-quoted-thumb-box">
                <img src="${r.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",ae=r.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",se=!!r.is_forwarded?`<div class="chat-msg-forwarded-label">${k("cornerUpRight",11)} <span>Reenviado</span></div>`:"",we=Array.isArray(r.reactions_json)?r.reactions_json:[],fe=`
        ${we.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(we.reduce((Q,ce)=>(Q[ce.emoji]=(Q[ce.emoji]||0)+1,Q),{})).map(([Q,ce])=>`<span class="msg-reaction-chip">${P(Q)}${ce>1?`<small>${ce}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${r.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${k("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${r.id}"
            data-sender="${P(r.sender_name)}"
            data-body="${P(r.body||(r.media_type==="image"?"Foto":r.media_type?`[${r.media_type}]`:""))}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            title="Responder"
          >
            ${k("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${r.id}"
            data-sender="${P(r.sender_name)}"
            data-body="${P(r.body||"")}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            data-media-filename="${P(r.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${k("cornerUpRight",13)}
          </button>
        </div>
      `;if(B){let Q=r.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${Q}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${R?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${Q}">
              ${se}
              ${H}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${k("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(ce=>`<span class="wa-wave-bar" style="height:${ce}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${k("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${r.time_label}</span>
                      ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":wt(r.delivery_status,r.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${fe}
            </div>
          </div>
        `}if(U){let Q=r.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${Q}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${R?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${se}
              ${H}
              <div class="wa-sticker-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Q}" data-media-title="Sticker de ${P(r.sender_name)}">
                ${Q?`<img src="${Q}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Kn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":wt(r.delivery_status,r.id)}
                </span>
              </div>
              ${fe}
            </div>
          </div>
        `}let pe=r.metadata_json&&r.metadata_json.widget_type==="ticket"?r.metadata_json:null;if(pe){let Q=String(pe.ticket_id||""),ce=String(pe.ticket_code||`TKT-${Q.padStart(4,"0")}`),ve=String(pe.ticket_status||"open").toLowerCase(),Pe=String(pe.ticket_subject||"Soporte T\xE9cnico"),Je=String(pe.ticket_category||"Soporte T\xE9cnico"),ke=String(pe.ticket_priority||"normal").toLowerCase(),Ce=String(pe.ticket_technician||""),N=String(pe.ticket_customer||f.contact_name||""),W=String(pe.ticket_description||""),z=ve==="resolved"||ve==="closed"?3:ve==="in_progress"||ve==="on_the_way"?2:1,O=ve==="resolved"?"#10b981":ve==="in_progress"?"#f59e0b":ve==="on_the_way"?"#8b5cf6":ve==="closed"?"#64748b":"#3b82f6",ne=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} ${ne} ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(r.body||ce)}" data-media-type="image" data-media-url="${P(r.media_url||"")}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="inchat-ticket-widget" data-ticket-id="${P(Q)}" data-ticket-code="${P(ce)}" data-ticket-category="${P(Je)}" data-ticket-customer="${P(N)}" data-ticket-desc="${P(W)}" style="--tkt-accent:${O};">
              <div class="inchat-tkt-head">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                  <span class="inchat-tkt-ico"><i class="ri-ticket-2-line"></i></span>
                  <div style="min-width:0;">
                    <div class="inchat-tkt-code">#${P(ce)}</div>
                    <div class="inchat-tkt-cat">${P(Je)}</div>
                  </div>
                </div>
                <span class="inchat-tkt-status-pill">${P(vt(ve))}</span>
              </div>

              <div class="inchat-tkt-progress" aria-label="Progreso del ticket">
                <span class="inchat-tkt-step ${z>=1?"done":""}">Recibido</span>
                <span class="inchat-tkt-line ${z>=2?"done":""}"></span>
                <span class="inchat-tkt-step ${z>=2?"done":""}">En atenci\xF3n</span>
                <span class="inchat-tkt-line ${z>=3?"done":""}"></span>
                <span class="inchat-tkt-step ${z>=3?"done":""}">Resuelto</span>
              </div>

              <div class="inchat-tkt-body">
                <div class="inchat-tkt-subject">${P(Pe)}</div>
                <div class="inchat-tkt-meta">
                  <span><i class="ri-user-settings-line"></i> ${P(Ce||"Sin t\xE9cnico")}</span>
                  <span><i class="ri-flag-line"></i> ${P(ke)}</span>
                </div>

                <!-- Controles editables en vivo dentro del chat -->
                <div class="inchat-tkt-controls">
                  <select class="form-control js-inchat-tkt-status" title="Cambiar estado y notificar al cliente">
                    <option value="open" ${ve==="open"?"selected":""}>Abierto</option>
                    <option value="in_progress" ${ve==="in_progress"?"selected":""}>En proceso</option>
                    <option value="on_the_way" ${ve==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                    <option value="resolved" ${ve==="resolved"?"selected":""}>Resuelto</option>
                    <option value="closed" ${ve==="closed"?"selected":""}>Cerrado</option>
                  </select>
                  <button type="button" class="inchat-tkt-btn js-inchat-tkt-edit-toggle" title="Editar ticket dentro del chat">
                    <i class="ri-edit-line"></i> Editar
                  </button>
                  ${r.media_url?`<button type="button" class="inchat-tkt-btn js-open-media-lightbox" data-media-type="image" data-media-url="${P(r.media_url)}" data-media-title="Tarjeta Reels #${P(ce)}" title="Ver tarjeta Reels enviada al cliente">
                           <i class="ri-smartphone-line"></i> Reels
                         </button>`:""}
                </div>

                <!-- Formulario inline de edici\xF3n dentro de la burbuja -->
                <div class="inchat-tkt-edit-box" style="display:none;">
                  <input type="text" class="form-control js-inchat-edit-subject" value="${P(Pe)}" placeholder="Asunto del ticket" />
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input type="text" class="form-control js-inchat-edit-tech" value="${P(Ce)}" placeholder="T\xE9cnico asignado" />
                    <select class="form-control js-inchat-edit-priority">
                      <option value="low" ${ke==="low"?"selected":""}>Baja</option>
                      <option value="normal" ${ke==="normal"?"selected":""}>Normal</option>
                      <option value="high" ${ke==="high"?"selected":""}>Alta</option>
                      <option value="urgent" ${ke==="urgent"?"selected":""}>Urgente</option>
                    </select>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm js-inchat-tkt-save" style="width:100%;justify-content:center;">
                    <i class="ri-send-plane-2-line"></i> Guardar y enviar tarjeta actualizada
                  </button>
                </div>
              </div>

              <div class="inchat-tkt-foot">
                <span>Ticket enviado como tarjeta Reels 9:16</span>
                <span class="inchat-tkt-time">${r.time_label} ${T?"":wt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}let Me=r.metadata_json?.location,G=!Me&&typeof r.body=="string"?r.body.match(/Ubicaci[oó]n:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i):null,xe=Me&&Me.latitude!==void 0&&Me.longitude!==void 0?{lat:Number(Me.latitude),lng:Number(Me.longitude),name:String(Me.name||"Ubicaci\xF3n compartida"),address:String(Me.address||"")}:G?{lat:Number(G[1]),lng:Number(G[2]),name:"Ubicaci\xF3n compartida",address:""}:null;if(xe&&Number.isFinite(xe.lat)&&Number.isFinite(xe.lng)){let Q=xe.lat.toFixed(5),ce=xe.lng.toFixed(5),ve=16,Pe=Math.pow(2,ve),Je=Math.floor((xe.lng+180)/360*Pe),ke=xe.lat*Math.PI/180,Ce=Math.floor((1-Math.log(Math.tan(ke)+1/Math.cos(ke))/Math.PI)/2*Pe),N=`https://basemaps.cartocdn.com/rastertiles/voyager/${ve}/${Je}/${Ce}@2x.png`,W=`https://www.google.com/maps?q=${Q},${ce}`,z=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} ${z} ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(`\u{1F4CD} ${xe.name}: ${Q}, ${ce}`)}" data-media-type="none" data-media-url="" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="ios-location-card">
              <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-map-wrap" title="Abrir ubicaci\xF3n en Google Maps">
                <img class="ios-loc-tile-img" src="${N}" alt="Mapa de ubicaci\xF3n" loading="lazy" referrerpolicy="no-referrer" />
                <span class="ios-loc-glass-badge"><i class="ri-map-pin-2-fill"></i> Mapa</span>
                <span class="ios-loc-center-pin" aria-hidden="true"><i class="ri-map-pin-2-fill"></i></span>
              </a>
              <div class="ios-loc-body">
                <div class="ios-loc-title">${P(xe.name)}</div>
                ${xe.address?`<div class="ios-loc-addr">${P(xe.address)}</div>`:""}
                <div class="ios-loc-coords">${Q}, ${ce}</div>
                <div class="ios-loc-actions">
                  <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-btn is-primary">
                    <i class="ri-navigation-line"></i> Abrir en Maps
                  </a>
                  <button type="button" class="ios-loc-btn js-copy-loc-coords" data-coords="${Q}, ${ce}">
                    <i class="ri-file-copy-line"></i> Copiar
                  </button>
                </div>
              </div>
              <div class="ios-loc-foot">
                <span>${ro(r.delivery_via)}</span>
                <span class="ios-loc-time">${r.time_label} ${T?"":wt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}if(D){let Q=r.media_url||"",ce=r.body&&!r.body.startsWith("[Foto")&&r.body!=="[Foto enviada]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(ce||"Foto")}" data-media-type="image" data-media-url="${Q}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${R?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${se}
              ${H}
              <div class="wa-image-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Q}" data-media-title="${P(r.media_filename||"Foto de WhatsApp")}">
                ${Q?`<img src="${Q}" alt="${P(r.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Kn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":wt(r.delivery_status,r.id)}
                </div>
              </div>
              ${ce?`<div class="wa-image-caption-text">${Fn(ce)}</div>`:""}
              ${ce?Wn(ce):""}
              ${fe}
            </div>
          </div>
        `}if(X){let Q=r.media_url||"",ce=r.body&&!r.body.startsWith("[Video")&&r.body!=="[Video enviado]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(ce||"Video")}" data-media-type="video" data-media-url="${Q}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${R?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${se}
              ${H}
              <div class="wa-video-media-wrapper ${Q?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${Q}" data-media-title="${P(r.media_filename||"Video de WhatsApp")}">
                <video src="${Q}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${k("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":wt(r.delivery_status,r.id)}
                </div>
              </div>
              ${ce?`<div class="wa-video-caption-text">${Fn(ce)}</div>`:""}
              ${ce?Wn(ce):""}
              ${fe}
            </div>
          </div>
        `}let le=r.body&&r.body!=="[Audio enviado]"?r.body:"",je=le?Wn(le):"",M=A>0?h[A-1]:null,V=!!M&&M.sender_type===r.sender_type&&M.sender_name===r.sender_name,K=!T&&!q&&r.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(r.sender_name||"")?"T\xFA":r.sender_name,me=r.id===t.lastSentMessageId?"is-just-sent":"";return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${q?"is-chatbot":""} ${V?"is-grouped":""} ${me} ${ae}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(le)}" data-media-type="${r.media_type||"none"}" data-media-url="${r.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
          <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${R?"latest-target":""}">
            ${se}
            ${!V||q||r.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${q?k("bot",12):r.sender_type==="broadcast"?k("megaphone",12):""}
                      <span>${P(K)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${ro(r.delivery_via)}</span>
                  </div>`:""}
            ${H}
            ${ws(r)}
            ${r.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':le?`<div class="chat-msg-text">${Fn(le)}</div>`:""}
            ${r.is_deleted?"":je}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${r.time_label}</span>
              ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":wt(r.delivery_status,r.id)}
            </div>
            ${fe}
          </div>
        </div>
      `},j="",L=h.map((r,A)=>{let T="",q=r.created_at?new Date(r.created_at):null;if(q&&!Number.isNaN(q.getTime())){let R=ha(q);R!==j&&(j=R,T=`<div class="chat-date-separator" role="separator"><span>${fa(q)}</span></div>`)}return T+_(r,A)}).join("");return`
    <div class="inbox-workspace-100vh">
      ${typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner")?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${k("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${k("close",13)}</button>
          </div>
        </div>
      `:""}

      ${hs(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"whatsapp",label:s?`WhatsApp 1 \xB7 ${u(s.id)}`:"WhatsApp 1",badge:"1"},{id:"whatsapp2",label:l?`WhatsApp 2 \xB7 ${u(l.id)}`:"WhatsApp 2 (Sin vincular)",badge:"2"},{id:"facebook",label:"Messenger",badge:""},{id:"instagram",label:"Instagram",badge:""},{id:"tiktok",label:"TikTok",badge:""}].map(r=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${p===r.id?"active":""} js-filter-channel"
                    data-channel="${r.id}"
                    title="${P(r.label)}"
                    aria-label="${P(r.label)}"
                  >
                    <span class="channel-icon-wrap">
                      ${Ze(r.id,17)}
                      ${r.badge?`<span class="channel-slot-badge">${r.badge}</span>`:""}
                    </span>
                  </button>
                `).join("")}
            </div>

            ${a.length>2&&p==="whatsapp"?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(r=>{let A=u(r.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===r.id?"active":""} js-filter-account" data-account-id="${P(r.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${P(A)}</span>
                        </button>`}).join("")}
                  </div>`:""}

            ${(()=>{let r=ho(),A=kt();return`
            <!-- Bloque colapsable M3: Estados + Buscar + Bot\xF3n Estados -->
            <div id="m3-inbox-filters-collapsible" class="m3-inbox-filters-collapsible ${r?"is-collapsed":""}">
              <div class="m3-inbox-filters-collapsible-inner">
                <div class="m3-olt-filter-strip" role="group" aria-label="Filtrar por estado">
                  ${A.map(T=>{let q=T.kind==="olt"?t.conversations.filter(U=>St(U)===T.matchValue).length:t.conversations.filter(U=>lt(U.tags_json).some(D=>D.toLowerCase()===T.matchValue.toLowerCase())||U.tag&&U.tag.toLowerCase()===T.matchValue.toLowerCase()).length,R=T.kind==="olt"?`__olt:${T.matchValue}`:T.matchValue,B=t.tagFilter.toLowerCase()===R.toLowerCase();return`
                        <button
                          type="button"
                          class="m3-olt-chip ${T.kind==="olt"?`is-${T.matchValue}`:"is-custom"} ${B?"active-filter":""} js-filter-tag"
                          data-tag="${B?"":P(R)}"
                          style="--chip-color:${T.color};"
                          title="Filtrar chats: ${P(T.label)} (${q})"
                        >
                          <i class="${T.icon}" aria-hidden="true"></i>
                          <span class="m3-olt-chip-label">${P(T.label)}</span>
                          <span class="m3-olt-chip-count">${q}</span>
                        </button>
                      `}).join("")}
                </div>

                <!-- Barra compacta M3: Buscar + Limpiar filtro activo + Bot\xF3n Organizar Estados -->
                <div class="m3-status-footer-bar">
                  <button
                    type="button"
                    id="btn-toggle-inbox-search"
                    class="m3-status-tool-btn ${t.searchOpen||t.searchQuery?"is-open":""}"
                    title="${t.searchOpen||t.searchQuery?"Cerrar buscador":"Buscar chats"}"
                    aria-expanded="${t.searchOpen||t.searchQuery?"true":"false"}"
                  >
                    <i class="${t.searchOpen||t.searchQuery?"ri-close-line":"ri-search-line"}"></i>
                    <span>${t.searchOpen||t.searchQuery?"Cerrar":"Buscar"}</span>
                  </button>

                  <div style="display:flex;align-items:center;gap:6px;">
                    ${t.tagFilter&&t.tagFilter!=="all"?`<button type="button" class="m3-status-tool-btn is-clear js-filter-tag" data-tag="" title="Mostrar todos los chats">
                            <i class="ri-filter-off-line"></i>
                            <span>Todos (${t.conversations.length})</span>
                          </button>`:""}
                    <button
                      type="button"
                      id="btn-open-status-manager"
                      class="m3-status-tool-btn is-primary"
                      title="Organizar, crear, editar o eliminar estados"
                    >
                      <i class="ri-equalizer-line"></i>
                      <span>Estados</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bot\xF3n central M3 para ocultar / mostrar estados y buscador -->
            <div class="m3-filters-toggle-wrap">
              <button
                type="button"
                id="btn-toggle-inbox-filters-panel"
                class="m3-filters-toggle-btn ${r?"is-collapsed":""}"
                aria-expanded="${r?"false":"true"}"
                title="${r?"Mostrar estados y buscador":"Ocultar estados y buscador"}"
              >
                <span class="m3-filters-toggle-bar"></span>
                <span class="m3-filters-toggle-lbl">${r?"Estados y buscador":""}</span>
                <i class="ri-arrow-up-s-line"></i>
              </button>
            </div>`})()}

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
                    value="${P(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${$||(p==="facebook"?o.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${Ze("facebook",22)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${o.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${k("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${Ze("facebook",22)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${k("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:p==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${Ze("instagram",22)}</span>
                      <strong>${o.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${o.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${o.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${k("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${k("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:p==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${Ze("tiktok",22)}</span>
                      <strong>${o.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${o.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${o.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${k("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:p==="whatsapp2"?l?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Ze("whatsapp2",22)}</span>
                      <strong>WhatsApp 2 activo</strong>
                      <p>Cuenta vinculada: ${P(u(l.id)||l.phone_number||"L\xEDnea 2")}. Los mensajes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${k("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${k("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${Ze("whatsapp2",22)}</span>
                        <strong>WhatsApp 2 sin vincular</strong>
                        <p>Agrega una segunda cuenta o l\xEDnea de WhatsApp en Conexiones para gestionar dos n\xFAmeros independientes.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${k("settings",14)} <span>Configurar WhatsApp 2</span>
                        </button>
                      </div>
                    `:p==="whatsapp"?o.wa_qr_status!=="connected"&&!s?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${Ze("whatsapp",22)}</span>
                        <strong>WhatsApp 1 no vinculado</strong>
                        <p>Escanea el c\xF3digo QR o vincula tu l\xEDnea en Conexiones para activar WhatsApp.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${k("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Ze("whatsapp",22)}</span>
                      <strong>WhatsApp 1 activo</strong>
                      <p>N\xFAmero vinculado: ${P(o.wa_qr_phone||(s?u(s.id):"WhatsApp"))}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${k("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${k("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${k("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${k("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${k("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${f?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${k("arrowLeft",18)}
                </button>
                <div class="conv-avatar ${(()=>{let r=St(f);return r?`is-olt-${r}`:""})()}" style="background:${f.avatar_color};width:38px;height:38px;font-size:0.82rem;">
                  ${f.avatar_url?`<img src="${P(f.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${xn(f.contact_name,"WA")}</span>`}
                  ${pn(f,"avatar")}
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${f.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${f.contact_handle})</span>
                    ${m?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${m.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${y.length>0?y.map(r=>bn(r,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(ct.get(f.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${f.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${ct.get(f.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${k("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${ct.get(f.id)==="human"?"Humano":ct.get(f.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${k("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Etiquetas y Notas)"
                  aria-label="Panel CRM del cliente"
                >
                  ${k("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let r=Ht(f);return r?`Cliente (${r.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let r=Ht(f);if(!r)return"";let A=r.status==="suspended",T=Number(r.balance||0),q=R=>typeof window.formatCurrency=="function"?window.formatCurrency(R):`S/ ${Number(R||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${A?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${A?"#ef4444":"#10b981"};">
                      ${A?"Suspendido":r.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${P(r.customerCode||"CLI")}</strong>
                    <span>\xB7 ${P(r.serviceName||r.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${T>0?"#f59e0b":"var(--text-muted)"};font-weight:${T>0?"700":"500"};">\xB7 Saldo: ${q(T)}</span>
                    ${r.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${P(r.napCode)}</span>`:""}
                    ${r.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${P(r.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${r.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Cuerpo dividido: Mensajes + Panel CRM Derecho (Perfil/Recibos \xB7 Tickets \xB7 Etiquetas y Notas) -->
            <div class="chat-body-split">
              <div class="chat-main-column" id="chat-main-column">
                <!-- Banner de mensaje fijado (solo en la columna central del chat) -->
                ${f.pinned_message_id?`
                  <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${f.pinned_message_id}">
                    <i class="ri-pushpin-2-fill" style="color:var(--brand-primary, var(--ui-accent));flex-shrink:0;"></i>
                    <span class="chat-pinned-banner-text">${P(f.pinned_message_body||"Mensaje fijado")}</span>
                    <button type="button" class="btn-icon-ghost" id="btn-unpin-conv-msg" title="Desfijar mensaje" style="width:26px;height:26px;">
                      <i class="ri-close-line"></i>
                    </button>
                  </div>
                `:""}

                <!-- Dropzone Overlay para Arrastrar y Soltar Archivos (Fotos, Videos, Audios, Docs) -->
                <div class="chat-dropzone-overlay" id="chat-dropzone-overlay" style="display:none;">
                  <div class="chat-dropzone-inner">
                    ${k("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${k("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${P(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${k("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${k("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${k("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${h.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${k("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${L}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${k("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante M3 de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span class="slash-header-title">
                        <i class="ri-flashlight-fill"></i>
                        <strong>Respuestas r\xE1pidas</strong>
                      </span>
                      <button type="button" class="m3-slash-manage-btn" id="btn-popover-manage-qr">
                        <i class="ri-settings-3-line"></i>
                        <span>Gestionar</span>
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
                          ${k("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${P(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${k("image",12)} Foto:</span> `:""}${P(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${k("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?t.pendingAttachment.media_type==="audio"?`
                    <div class="composer-media-preview-bar m3-audio-preview-card">
                      <audio id="m3-pending-audio-el" preload="metadata" src="${t.pendingAttachment.media_url}" style="display:none;"></audio>
                      <button type="button" class="m3-audio-play-btn" id="btn-m3-audio-toggle" title="Reproducir nota de voz" aria-label="Reproducir nota de voz">
                        <i class="ri-play-fill"></i>
                      </button>
                      <div class="m3-audio-track-col">
                        <div class="m3-audio-track-head">
                          <span class="m3-audio-badge-lbl"><i class="ri-mic-fill"></i> Nota de voz lista</span>
                          <span class="m3-audio-duration" id="m3-audio-time">0:00</span>
                        </div>
                        <div class="m3-audio-seek-bar" id="m3-audio-seek-bar" role="slider" aria-label="Progreso del audio" tabindex="0">
                          <div class="m3-audio-progress-fill" id="m3-audio-progress-fill"></div>
                        </div>
                      </div>
                      <button type="button" class="m3-audio-discard-btn" id="btn-clear-pending-media" title="Eliminar nota de voz" aria-label="Eliminar nota de voz">
                        <i class="ri-delete-bin-6-line"></i>
                      </button>
                    </div>
                  `:`
                    <div class="composer-media-preview-bar m3-media-preview-card">
                      ${t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:'<span class="m3-media-doc-ico"><i class="ri-file-text-line"></i></span>'}
                      <div class="m3-media-meta-col">
                        <span class="m3-media-type-chip">
                          ${k(Qn(t.pendingAttachment.media_type),12)}
                          <span>${Ft(t.pendingAttachment.media_type)} listo</span>
                        </span>
                        <strong class="m3-media-filename">${P(t.pendingAttachment.media_filename)}</strong>
                      </div>
                      <button type="button" class="m3-audio-discard-btn" id="btn-clear-pending-media" title="Quitar adjunto" aria-label="Quitar adjunto">
                        <i class="ri-close-line"></i>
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

                  ${(()=>{let A=(f?ct.get(f.id)||"bot":"human")==="bot",T=!n||A?"disabled":"",q=!n||A?'aria-disabled="true"':'aria-disabled="false"',R=A?"Bot activo \u2014 cambia a Humano para escribir...":"Escribe tu mensaje aqu\xED...";return`
                  <!-- Aviso de bloqueo cuando el Bot IA est\xE1 activo -->
                  <div id="chat-bot-lock-banner" class="chat-bot-lock-banner" style="display:${A?"flex":"none"};" role="status">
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

                  <form id="chat-composer-form" class="chat-composer-form ${A?"is-bot-locked":""}" style="${A?"display:none;":""}">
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
                        placeholder="${R}"
                        ${T}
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
                            ${q}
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
                            ${q}
                          >
                            <i class="ri-emotion-happy-line"></i>
                          </button>

                          <button
                            type="button"
                            class="chat-composer-qr-pill chat-pill-qr-desktop"
                            id="btn-open-quick-replies-inline"
                            title="Respuestas r\xE1pidas (/)"
                            aria-label="Respuestas r\xE1pidas"
                            ${q}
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
                            ${T}
                          >
                            <span class="chat-action-icon-send" style="display:${t.pendingAttachment?"inline-flex":"none"};">
                              <span class="chat-send-label">Enviar</span>
                              <i class="ri-arrow-up-line"></i>
                            </span>
                            <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                              ${k("mic",17)}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let r=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||r&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),q=Ht(f),R=t.notes.filter(B=>B.conversation_id===f.id);return Nn({conv:f,customer:q,activeTab:T,tags:t.tags,notes:R,messages:h,oltBadgeHtml:pn(f,"avatar"),oltStatusKey:St(f),draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${Ze(p,24)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${p==="facebook"?"Facebook Messenger":p==="instagram"?"Instagram Direct":p==="tiktok"?"TikTok Business":p==="whatsapp2"?l?`WhatsApp 2 \xB7 ${P(u(l.id))}`:"WhatsApp \xB7 Cuenta 2":s?`WhatsApp 1 \xB7 ${P(u(s.id))}`:"WhatsApp 1"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${p==="facebook"?`Atiende mensajes directos y comentarios de ${o.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:p==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":p==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":p==="whatsapp2"?l?"Elige una conversaci\xF3n de la izquierda o inicia un chat desde tu segunda l\xEDnea de WhatsApp.":"Vincula una segunda cuenta de WhatsApp en Conexiones para atender dos n\xFAmeros en paralelo.":"Elige un chat de la izquierda o inicia uno nuevo para responder en tiempo real."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${k("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${p==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${k("refresh",14)}<span>Sincronizar</span></button>`:p==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${k("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-wa">${k("refresh",14)}<span>Sincronizar</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${k("lock",12)}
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
              ${k("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${k("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${k("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${k("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${k("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${k("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${k("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${k("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${k("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function st(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let l=i?.media_url||"",p=i?.media_filename||"",u=i?.media_mimetype||"";(()=>{let f=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${k("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${k("close",16)}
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
            <label class="form-label" for="qr-media-file">Subir archivo de ${Ft(f)} (se enviar\xE1 por WhatsApp)</label>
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
                <span>${p?`Archivo: ${p}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${i?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${k("save",14)}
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
                            ${k(Qn(m.media_type),11)}
                            <span>${Ft(m.media_type)}: ${m.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${m.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${m.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${k("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${m.id}">
                    ${k("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${m.id}" data-shortcut="${m.shortcut}">
                    ${k("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(m=>{m.addEventListener("click",()=>{let $=Number(m.getAttribute("data-id")),_=e.quickReplies.find(j=>j.id===$);_&&a&&(a(_),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{st({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let h=s.querySelector("#qr-media-type"),v=s.querySelector("#qr-media-upload-row");h?.addEventListener("change",()=>{v&&(v.style.display=h.value==="none"?"none":"flex")});let y=s.querySelector("#qr-media-file");y?.addEventListener("change",async()=>{let m=y.files?.[0];if(!m)return;l=await mn(m),p=m.name,u=m.type||"application/octet-stream";let $=s.querySelector("#qr-media-status-badge");$&&($.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${p}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async m=>{m.preventDefault();let $=s.querySelector("#qr-shortcut").value.trim(),_=s.querySelector("#qr-title").value.trim(),j=s.querySelector("#qr-body").value.trim(),L=s.querySelector("#qr-media-type").value;if(L!=="none"&&!l){C("Suba un archivo multimedia",`Seleccione un archivo de ${Ft(L)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let I={shortcut:$,title:_,body:j,media_type:L,media_url:L==="none"?"":l,media_filename:L==="none"?"":p,media_mimetype:L==="none"?"":u};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(I)}),C("Respuesta actualizada",`El comando /${$} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(I)}),C("Respuesta creada",`El comando /${$} ya est\xE1 disponible con /.`,"success")),await o(),st({sub:e,apiFetch:n,refreshInbox:o})}catch(I){C("Error guardando respuesta",I.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(m=>{m.addEventListener("click",()=>{let $=Number(m.getAttribute("data-id")),_=e.quickReplies.find(j=>j.id===$);_&&st({sub:e,apiFetch:n,refreshInbox:o,editingItem:_})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(m=>{m.addEventListener("click",async()=>{let $=Number(m.getAttribute("data-id")),_=m.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${$}`,{method:"DELETE"}),C("Respuesta eliminada",`Se elimin\xF3 /${_}.`,"info"),await o(),st({sub:e,apiFetch:n,refreshInbox:o})}catch(j){C("Error al eliminar",j.message,"danger")}})})})(),s.open||s.showModal()}function Wt(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${k("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${k("close",16)}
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
          ${k("save",14)}
          <span>${i?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(p=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${bn(p.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${p.scope==="chat"?"Chats":p.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${p.id}">
                  ${k("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${p.id}" data-name="${p.name}">
                  ${k("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),l=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{l&&(l.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async p=>{p.preventDefault();let u=a.querySelector("#tag-crud-name").value.trim(),g=s?.value||"#6366f1",f=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:u,color:g,scope:f})}),C("Etiqueta actualizada",`Se actualiz\xF3 "${u}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:u,color:g,scope:f})}),C("Etiqueta creada",`La etiqueta "${u}" est\xE1 lista para usarse.`,"success")),await o(),Wt({sub:e,apiFetch:n,refreshInbox:o})}catch(h){C("Error guardando etiqueta",h.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(p=>{p.addEventListener("click",()=>{let u=Number(p.getAttribute("data-id")),g=e.tags.find(f=>f.id===u);g&&Wt({sub:e,apiFetch:n,refreshInbox:o,editingTag:g})})}),a.querySelectorAll(".js-delete-tag-item").forEach(p=>{p.addEventListener("click",async()=>{let u=Number(p.getAttribute("data-id"));try{await n(`/api/inbox/tags/${u}`,{method:"DELETE"}),await o(),Wt({sub:e,apiFetch:n,refreshInbox:o})}catch(g){C("Error al eliminar etiqueta",g.message,"danger")}})}),a.open||a.showModal()}function Eo(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${la(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${k("tiktok",18)}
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
            ${k("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${k("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${k("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function xs(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var gn=null,yn=null,Vt=null;function fn(){gn!==null&&(window.clearInterval(gn),gn=null),yn!==null&&(window.clearInterval(yn),yn=null),Vt!==null&&(Vt.close(),Vt=null)}var et=new Map,_t=0;function ko(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,o=e.createOscillator(),i=e.createGain();o.type="sine",o.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),o.connect(i),i.connect(e.destination),o.start(n),o.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function Es(t,e){if(ko(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function co(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${P(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${k("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${k("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${k("maximize",17)}
          </button>
        </div>
      </div>
    `:n=`
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${P(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${P(t.mediaTitle||"Archivo Adjunto")}</strong>
        <span class="lightbox-filetype">${t.mediaType.toUpperCase()}</span>
      </div>
      <div class="lightbox-actions-box">
        ${t.mediaType==="image"?`
          <button type="button" class="lightbox-btn" id="lightbox-zoom-in" title="Acercar (+)">
            ${k("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${k("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${P(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${k("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${k("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),l=e.querySelector(".js-theater-scrub"),p=e.querySelector(".js-theater-time"),u=e.querySelector(".js-theater-speed"),g=e.querySelector(".js-theater-mute"),f=e.querySelector(".js-theater-fullscreen");if(i){let h=L=>{if(isNaN(L)||!isFinite(L))return"0:00";let I=Math.floor(L/60),r=Math.floor(L%60);return`${I}:${r<10?"0":""}${r}`},v=()=>{if(p&&(p.textContent=`${h(i.currentTime)} / ${h(i.duration||0)}`),s&&i.duration){let L=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${L}%`}};i.addEventListener("timeupdate",v),i.addEventListener("loadedmetadata",v);let y=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=k("pause",18))):(i.pause(),a&&(a.innerHTML=k("play",18)))};if(a?.addEventListener("click",y),i.addEventListener("click",y),i.addEventListener("ended",()=>{a&&(a.innerHTML=k("play",18))}),l){let L=I=>{let r=l.getBoundingClientRect(),T=Math.max(0,Math.min(r.width,I.clientX-r.left))/r.width;i.duration&&(i.currentTime=T*i.duration,v())};l.addEventListener("click",L)}let m=[1,1.25,1.5,2],$=0;u?.addEventListener("click",()=>{$=($+1)%m.length;let L=m[$];i.playbackRate=L,u&&(u.textContent=`${L}x`)}),g?.addEventListener("click",()=>{i.muted=!i.muted,g&&(g.innerHTML=i.muted?k("volumeX",17):k("volume2",17))}),f?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let _=L=>{L.key===" "||L.code==="Space"?(L.preventDefault(),y()):L.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):L.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):L.key==="m"||L.key==="M"?(i.muted=!i.muted,g&&(g.innerHTML=i.muted?k("volumeX",17):k("volume2",17))):(L.key==="f"||L.key==="F")&&f?.click()};window.addEventListener("keydown",_),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",_)})}}}function ks(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,l=0,p=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");p&&(o.addEventListener("touchstart",u=>{u.touches.length===1&&(i=u.touches[0].clientX,a=u.touches[0].clientY,s=!1,l=0,p.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",u=>{if(u.touches.length!==1)return;let g=u.touches[0].clientX-i,f=u.touches[0].clientY-a;if(!s&&Math.abs(g)>10&&Math.abs(g)>Math.abs(f)*1.2&&(s=!0),s){let h=Math.sign(g)*Math.min(80,Math.pow(Math.abs(g),.85)*2.2);l=g,p.style.transform=`translateX(${h}px)`,o.classList.toggle("swipe-active",Math.abs(h)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(p.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",p.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(l)>55)){let u=Number(o.getAttribute("data-id")||0),g=o.getAttribute("data-sender")||"Mensaje",f=o.getAttribute("data-body")||"",h=o.getAttribute("data-media-type")||"none",v=o.getAttribute("data-media-url")||"";u&&(navigator.vibrate&&navigator.vibrate(35),e({id:u,sender:g,body:f,media_type:h,media_url:v}))}},{passive:!0}))})}function Vn(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:l,refreshInbox:p}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let u=new Set,g="",f=document.createElement("div");f.id="crm-forward-modal-overlay",f.className="system-confirm-overlay";let h="";o==="image"&&i?h=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${k("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${k("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${k("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Video")}</span>
      </div>
    `:o==="audio"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${k("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${k("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(a||"Archivo adjunto")}</span>
      </div>
    `:h=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${P(n)}
      </div>
    `,f.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${k("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${k("close",15)}
        </button>
      </div>

      <div class="forward-modal-preview">
        ${h}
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
            ${k("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${k("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(f);let v=f.querySelector("#forward-contacts-container"),y=f.querySelector("#forward-search-input"),m=f.querySelector("#btn-confirm-forward"),$=f.querySelector("#forward-confirm-text"),_=f.querySelector("#forward-selected-count"),j=()=>{let r=g.toLowerCase().trim(),A=s.conversations.filter(T=>r?T.contact_name.toLowerCase().includes(r)||T.contact_handle.toLowerCase().includes(r):!0);if(A.length===0){v.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}v.innerHTML=A.map(T=>{let q=u.has(T.id),R=T.contact_name?T.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${q?"is-selected":""}" data-conv-id="${T.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${q?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${R}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${P(T.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${P(T.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${T.channel}
            </span>
          </div>
        `}).join(""),v.querySelectorAll(".forward-contact-item").forEach(T=>{T.addEventListener("click",()=>{let q=Number(T.getAttribute("data-conv-id"));q&&(u.has(q)?u.delete(q):u.add(q),L(),j())})})},L=()=>{let r=u.size;_.textContent=`${r} chat${r===1?"":"s"} seleccionado${r===1?"":"s"}`,r===0?(m.disabled=!0,$.textContent="Reenviar"):r===1?(m.disabled=!1,$.textContent="Reenviar a 1 chat"):(m.disabled=!1,$.textContent=`Reenviar a ${r} chats`)};y?.addEventListener("input",()=>{g=y.value,j()});let I=()=>f.remove();f.querySelector("#btn-close-forward-modal")?.addEventListener("click",I),f.querySelector("#btn-cancel-forward")?.addEventListener("click",I),f.addEventListener("click",r=>{r.target===f&&I()}),m.addEventListener("click",async()=>{if(u.size!==0){m.disabled=!0,m.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await l(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(u)})}),C("Mensaje reenviado",`El mensaje fue reenviado a ${u.size} chat(s) con \xE9xito.`,"success"),I(),await p()}catch(r){C("Error al reenviar",r.message||"No se pudo reenviar el mensaje","danger"),m.disabled=!1,L()}}}),j(),setTimeout(()=>y?.focus(),80)}function Ts(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(g=>g&&g.platform==="whatsapp"):[],a=e.channelFilter==="whatsapp2"&&i[1]?.id?i[1].id:e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${k("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(g=>{let f=g.display_name||g.name||g.phone_number||g.id,h=g.phone_number&&g.phone_number!==f?` (${g.phone_number})`:"";return`<option value="${P(g.id)}" ${g.id===a?"selected":""}>${P(f+h)}</option>`}).join("")}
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
            ${k("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let l=g=>{g.key==="Escape"&&(g.stopPropagation(),p())};window.addEventListener("keydown",l);let p=()=>{window.removeEventListener("keydown",l),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",p),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",p),s.addEventListener("click",g=>{g.target===s&&p()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async g=>{g.preventDefault();let f=s.querySelector("#new-contact-name"),h=s.querySelector("#new-contact-phone"),v=s.querySelector("#btn-submit-new-contact"),y=f.value.trim(),m=h.value.trim(),$=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!y||!m))try{v.disabled=!0,v.textContent="Iniciando chat...";let _=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:y,contact_handle:m,channel:"whatsapp",...$?{octuvia_account_id:$}:{}})});p(),e.selectedConversationId=_.id,await o(),C("Chat Abierto",`Conversaci\xF3n lista con ${y}.`,"success")}catch(_){v.disabled=!1,v.textContent="Comenzar Chat",C("Error al iniciar chat",_.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var ie=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function Bt(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function To(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=ie.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(ie.currentMessageId){let p=document.querySelector(`.chat-msg-row[data-id="${ie.currentMessageId}"] .wa-audio-bubble`);if(p){let u=p.querySelector(".js-wa-audio-toggle"),g=p.querySelector(".js-wa-audio-fill"),f=p.querySelector(".js-wa-audio-time"),h=p.querySelector(".js-wa-audio-speed");u&&(u.innerHTML=o?k("pause",16):k("play",16)),g&&(g.style.width=`${s}%`),f&&(f.textContent=o||a>0?Bt(a):Bt(i)),h&&(h.textContent=`${ie.playbackRate}x`),o?p.classList.add("playing"):p.classList.remove("playing")}}let l=document.getElementById("nexus-floating-audio-bar");if(l){let u=window.__nexusCurrentSubState?.selectedConversationId!==ie.conversationId,g=ie.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${ie.currentMessageId}"]`):!1;if(!!ie.currentSrc&&(u||!g)){l.style.display="flex";let h=l.querySelector(".js-floating-audio-toggle"),v=l.querySelector(".js-floating-audio-sender"),y=l.querySelector(".js-floating-audio-fill"),m=l.querySelector(".js-floating-audio-time"),$=l.querySelector(".js-floating-audio-speed");h&&(h.innerHTML=o?k("pause",18):k("play",18)),v&&(v.innerHTML=`${k("mic",13)} <span>${P(ie.senderName||"Nota de voz")}</span>`),y&&(y.style.width=`${s}%`),m&&(m.textContent=`${Bt(a)} / ${Bt(i)}`),$&&($.textContent=`${ie.playbackRate}x`)}else l.style.display="none"}},e=ie.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),ie.currentSrc=null,ie.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function Ss(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,To();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${k("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${k("mic",13)} <span>Nota de voz</span>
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
        ${k("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=ie.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));ie.audio.duration&&(ie.audio.currentTime=s*ie.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),ie.playbackRate===1?ie.playbackRate=1.5:ie.playbackRate===1.5?ie.playbackRate=2:ie.playbackRate=1,ie.audio.playbackRate=ie.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${ie.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),ie.audio.pause(),ie.currentSrc=null,ie.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;ie.conversationId&&o&&i&&o.selectedConversationId!==ie.conversationId&&(o.selectedConversationId=ie.conversationId,i())}))}function $s(t=document,e){To(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",l=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",p=o.querySelector(".js-wa-audio-toggle"),u=o.querySelector(".js-wa-audio-fill"),g=o.querySelector(".js-wa-audio-track"),f=o.querySelector(".js-wa-audio-time"),h=o.querySelector(".js-wa-audio-speed");if(!(!p||!l)){if(ie.currentMessageId===a&&ie.currentSrc===l){let v=ie.audio,y=!v.paused&&!v.ended;p.innerHTML=y?k("pause",16):k("play",16),y&&o.classList.add("playing");let m=v.duration||0,$=v.currentTime||0,_=m>0?$/m*100:0;u&&(u.style.width=`${_}%`),f&&(f.textContent=y||$>0?Bt($):Bt(m)),h&&(h.textContent=`${ie.playbackRate}x`)}p.addEventListener("click",v=>{v.stopPropagation();let y=ie.audio;ie.currentSrc===l?y.paused?y.play().catch(()=>{}):y.pause():(y.pause(),ie.currentSrc=l,ie.currentMessageId=a,ie.conversationId=e?.selectedConversationId||null,ie.senderName=s,y.src=l,y.playbackRate=ie.playbackRate,y.play().catch(()=>{}))}),g?.addEventListener("click",v=>{v.stopPropagation();let y=ie.audio;ie.currentSrc!==l&&(y.pause(),ie.currentSrc=l,ie.currentMessageId=a,ie.conversationId=e?.selectedConversationId||null,ie.senderName=s,y.src=l,y.playbackRate=ie.playbackRate);let m=g.getBoundingClientRect(),$=v.clientX-m.left,_=Math.max(0,Math.min(1,$/m.width));y.duration&&(y.currentTime=_*y.duration),y.paused&&y.play().catch(()=>{})}),h?.addEventListener("click",v=>{v.stopPropagation(),ie.playbackRate===1?ie.playbackRate=1.5:ie.playbackRate===1.5?ie.playbackRate=2:ie.playbackRate=1,ie.audio.playbackRate=ie.playbackRate,h.textContent=`${ie.playbackRate}x`})}})}function Ls(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${k("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${k("close",15)}
        </button>
      </div>

      <form id="form-edit-message" style="display:flex;flex-direction:column;gap:0.95rem;">
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="edit-message-text" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Contenido del Mensaje</label>
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${P(n)}</textarea>
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);">Al guardar, el mensaje mostrar\xE1 el distintivo "(editado)" junto a la hora.</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-edit">
            ${k("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let l=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",l),a.querySelector("#btn-cancel-edit")?.addEventListener("click",l),a.addEventListener("click",u=>{u.target===a&&l()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async u=>{u.preventDefault();let g=s.value.trim();if(!g)return;let f=a.querySelector("#btn-submit-edit");f.disabled=!0,f.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:g})}),l(),await i(),C("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(h){f.disabled=!1,f.textContent="Guardar Cambios",C("Error al editar",h.message||"No se pudo editar el mensaje","danger")}})}function Ms(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${P(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function Cs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),l=s?JSON.parse(s)?.token:"";l&&a.setRequestHeader("Authorization",`Bearer ${l}`);let p=localStorage.getItem("turbonetwork_active_tenant")||"";p&&a.setRequestHeader("x-tenant-id",p)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var Qe=null,lo=!1,uo=new WeakMap,Gn=!1,Tt="",xt=null,dt=0,po=null;function Is(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function So(){document.getElementById("wa-conn-banner")?.remove()}function js(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${k("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${k("close",14)}</button>
  `}function mo(t){if(!t)return;if(t==="connected"){xt!==null&&(window.clearTimeout(xt),xt=null);let o=Gn&&Tt!==""&&Tt!=="connected";Gn=!0,Tt=t,So(),o&&C("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=Tt==="connected"||Gn;if(Tt=t,!e)return;js(t),xt!==null&&window.clearTimeout(xt);let n=t==="awaiting_scan"||t==="disconnected";xt=window.setTimeout(()=>{if(xt=null,Tt!=="connected"){Is();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Xn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(dt=0);let o=n>=260||dt>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=dt>0?String(dt):"",i.style.display=dt>0?"inline-flex":"none")}function _s(){lo||(lo=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&Qe){t.stopPropagation();let l=n.getAttribute("data-id");if(!l)return;n.disabled=!0;try{await Qe.apiFetch(`/api/inbox/messages/${l}/retry`,{method:"POST"}),await Qe.refreshInbox()}catch(p){n.disabled=!1,C("No se pudo reintentar",p.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let l=o.closest(".wa-media-failed"),p=l?uo.get(l):void 0;if(l&&p){let u=`r=${Date.now()}`;l.innerHTML=p.replace(/(src=")([^"]+)(")/g,(g,f,h,v)=>`${f}${h}${h.includes("?")?"&":"?"}${u}${v}`),l.classList.remove("wa-media-failed"),l.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&Qe){t.stopPropagation(),Qe.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){So();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let l=document.getElementById("msg-reaction-popover"),p=l?.getAttribute("data-for");l?.remove();let u=i.getAttribute("data-id")||"";if(p===u)return;let g=document.createElement("div");g.id="msg-reaction-popover",g.className="msg-reaction-popover",g.setAttribute("data-for",u),g.setAttribute("role","menu"),g.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(v=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${v}" aria-label="Reaccionar con ${v}">${v}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${k("close",13)}</button>`,document.body.appendChild(g);let f=i.getBoundingClientRect(),h=g.offsetWidth||260;g.style.top=`${Math.max(8,f.top-48)}px`,g.style.left=`${Math.min(window.innerWidth-h-8,Math.max(8,f.left-h/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&Qe){t.stopPropagation();let l=document.getElementById("msg-reaction-popover"),p=l?.getAttribute("data-for"),u=a.getAttribute("data-emoji")||"";if(l?.remove(),!p)return;try{await Qe.apiFetch(`/api/inbox/messages/${p}/reaction`,{method:"POST",body:JSON.stringify({emoji:u})}),await Qe.refreshInbox()}catch(g){C("No se pudo reaccionar",g.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&Qe){t.stopPropagation();let l=document.getElementById("chat-messages-scroller"),p=l?.scrollHeight??0,u=l?.scrollTop??0;s.disabled=!0,Qe.sub.messageLimit=(Qe.sub.messageLimit||250)+250;try{await Qe.refreshInbox();let g=document.getElementById("chat-messages-scroller");g&&(g.scrollTop=g.scrollHeight-p+u)}catch(g){C("No se pudieron cargar mensajes anteriores",g.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let l=document.getElementById("chat-messages-scroller");l&&l.scrollTo({top:l.scrollHeight,behavior:"smooth"}),dt=0,Xn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(uo.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Kn(!0))},!0))}function $o(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(Qe={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},_s(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let c=String(e.connections.wa_qr_status);c!==Tt&&mo(c)}po!==e.selectedConversationId&&(dt=0,po=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Xn,{passive:!0}),window.setTimeout(Xn,60);let l=[],p=-1,u=document.getElementById("chat-search-input"),g=document.getElementById("chat-search-count"),f=c=>{l.forEach(b=>b.classList.remove("chat-search-current"));let d=l[p];d&&(d.classList.add("chat-search-current"),c&&d.scrollIntoView({block:"center",behavior:"smooth"})),g&&(g.textContent=l.length>0?`${p+1} de ${l.length}`:u?.value.trim()?"Sin resultados":"")},h=c=>{document.querySelectorAll(".chat-search-hit").forEach(b=>b.classList.remove("chat-search-hit","chat-search-current")),l=[];let d=(e.messageSearch?.query||"").trim().toLowerCase();d&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(b=>{(b.textContent||"").toLowerCase().includes(d)&&(b.classList.add("chat-search-hit"),l.push(b))}),p=l.length>0?l.length-1:-1,f(c)},v=c=>{l.length!==0&&(p=(p+c+l.length)%l.length,f(!0))},y=document.getElementById("btn-toggle-conv-bot-mode");if(y){let c=Number(y.dataset.convId||0),d=c>0?ct.get(c):void 0;Un(d||"bot"),c>0&&n(`/api/bot/conversations/${c}/state`).then(b=>{let E=b?.state?.mode||"bot";ct.set(c,E),Un(E)}).catch(()=>{}),y.addEventListener("click",async()=>{if(!c)return;let E=(y.dataset.mode||"bot")==="bot"?"human":"bot";try{let S=(await n(`/api/bot/conversations/${c}/mode`,{method:"PUT",body:JSON.stringify({mode:E})}))?.state?.mode||E;ct.set(c,S),Un(S),C(S==="human"?"Atenci\xF3n Humana":"Bot Activo",S==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(x){C("Error",x.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{ca(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Zt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Zt()}),ga(),ya(()=>{e.mobileView="list",a()}),ba(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let c=e.conversations.find(b=>b.id===e.selectedConversationId);if(!c)return;let d=c.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${c.id}/status`,{method:"PATCH",body:JSON.stringify({status:d})}),c.conversation_status=d,C(d==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(b){C("Error",b.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let c=e.conversations.find(d=>d.id===e.selectedConversationId);c&&Yt(c,async()=>{await o()})});let m=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let c=e.conversations.find(b=>b.id===e.selectedConversationId);if(!c?.octuvia_conversation_id)return;let d=Date.now();d-m<8e3||(m=d,n(`/api/inbox/conversations/${c.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let c=!e.messageSearch?.open;e.messageSearch={open:c,query:c&&e.messageSearch?.query||""},a(),c&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>v(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>v(-1));let $=null;u?.addEventListener("input",()=>{e.messageSearch={open:!0,query:u.value},$!==null&&window.clearTimeout($),$=window.setTimeout(()=>h(!0),180)}),u?.addEventListener("keydown",c=>{c.key==="Enter"?(c.preventDefault(),v(c.shiftKey?-1:1)):c.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&h(!1),fn(),xs(),Ss({sub:e,rerender:a}),$s(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&et.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(c=>{c.addEventListener("click",()=>{e.selectedConversationId=null,e.sideDrawerTab="none",a()})});let _=()=>typeof window<"u"&&window.innerWidth<=1024;if(_()){let c=e.sideDrawerTab!=="none"?"crm":e.selectedConversationId!==null?"chat":null,d=window.history.state?.tnOmniLayer||null;if(c&&c!==d)try{window.history.pushState({...window.history.state||{},tnOmniLayer:c},"")}catch{}}let j=()=>{let c=document.querySelector("dialog[open]");if(c)return c.close(),!0;let d=document.querySelector(".chat-media-lightbox-overlay");if(d){let S=d.querySelector('.lightbox-close-btn, #btn-close-lightbox, button[aria-label*="Cerrar"]');return S?S.click():d.remove(),!0}let b=document.querySelector(".wa-photo-editor-overlay");if(b){let S=b.querySelector("#wa-editor-close, .wa-editor-btn");return S?S.click():b.remove(),!0}if(document.body.classList.contains("mobile-header-shade-open"))return document.body.classList.remove("mobile-header-shade-open"),!0;let E=["#chat-attach-submenu","#chat-emoji-picker-popover","#slash-command-popover"].map(S=>document.querySelector(S)).find(S=>S&&S.style.display!=="none"&&getComputedStyle(S).display!=="none");if(E)return E.style.display="none",!0;let x=document.getElementById("crm-right-panel");return _()&&(e.sideDrawerTab!=="none"||x?.classList.contains("open"))?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a(),!0):_()&&e.selectedConversationId!==null?(e.selectedConversationId=null,a(),!0):!1};if(window.__tnOmniBackHandler=j,!window.__tnOmniBackGesturesBound){window.__tnOmniBackGesturesBound=!0,window.addEventListener("popstate",()=>{let Y=document.getElementById("tab-messages");if(!Y||Y.classList.contains("hidden"))return;let de=window.__tnOmniBackHandler;de&&de()});let c=0,d=0,b=0,E=null,x=!1;document.addEventListener("touchstart",Y=>{if(window.innerWidth>1024)return;let de=document.getElementById("tab-messages");if(!de||de.classList.contains("hidden")||!Y.touches||Y.touches.length!==1)return;let ge=Y.touches[0],he=Y.target;if(!he||!he.closest("#omnichannel-inbox-root"))return;let re=he.closest("#crm-right-panel"),ee=he.closest(".chat-pane");(re||ee&&ge.clientX<=56)&&(c=ge.clientX,d=ge.clientY,b=Date.now(),E=re||ee,x=!0)},{passive:!0}),document.addEventListener("touchmove",Y=>{if(!x||!E||!Y.touches||Y.touches.length!==1)return;let de=Y.touches[0],ge=de.clientX-c,he=de.clientY-d;if(ge>14&&Math.abs(ge)>Math.abs(he)*1.3){let re=Math.min(ge*.45,96);E.style.transition="none",E.style.transform=`translateX(${re}px)`}},{passive:!0});let S=Y=>{if(!x)return;let de=E;x=!1,E=null,de&&(de.style.transition="",de.style.transform="");let ge=Y.changedTouches?.[0];if(!ge)return;let he=ge.clientX-c,re=ge.clientY-d,ee=Date.now()-b;if(he>=68&&Math.abs(he)>Math.abs(re)*1.45&&ee<700){let Ee=window.__tnOmniBackHandler;Ee&&Ee()}};document.addEventListener("touchend",S,{passive:!0}),document.addEventListener("touchcancel",S,{passive:!0})}let L=c=>{let d=document.getElementById("chat-composer-input"),b=document.getElementById("slash-command-popover");if(b&&(b.style.display="none"),c.media_type&&c.media_type!=="none"&&c.media_url){e.pendingAttachment={media_type:c.media_type,media_url:c.media_url,media_filename:c.media_filename||`${c.shortcut}`,media_mimetype:c.media_mimetype||"application/octet-stream"},a();let E=document.getElementById("chat-composer-input");E&&(E.value=c.body,E.focus())}else d&&(d.value=c.body,d.focus())},I=0,r=!1,A=null,T=async(c=!1)=>{if(r)return;if(!document.querySelector(".inbox-workspace-100vh")){fn();return}r=!0;let d=document.activeElement,b=d&&(d.id==="inbox-search-input"||d.id==="chat-composer-input"||d.id==="new-conv-note-input");try{let E=!1;try{let re=await n("/api/inbox/sync-status"),ee=!!e.waSync?.active;if(e.waSync=re,re.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Oe,detail:Ue,title:tt}=vo(re),Xe=document.getElementById("wa-sync-title"),De=document.getElementById("wa-sync-detail"),Ye=document.getElementById("wa-sync-bar-fill");Xe&&(Xe.textContent=tt),De&&(De.textContent=Ue),Ye&&(Ye.style.width=`${Oe}%`)}if(!c&&Date.now()-I<2e3)return}else if(ee){E=!0;let Ee=document.getElementById("wa-sync-banner");Ee&&Ee.remove()}}catch{}I=Date.now();let x=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",S=await n(x);if(_t===0)_t=S.messages.reduce((re,ee)=>Math.max(re,ee.id),0);else{let re=S.messages.filter(ee=>ee.id>_t&&ee.sender_type==="contact");if(re.length>0){let ee=re[re.length-1];_t=S.messages.reduce((Ee,Oe)=>Math.max(Ee,Oe.id),0),Es(ee.sender_name,ee.body),C(`Mensaje de ${ee.sender_name}`,ee.body||"Nuevo archivo o nota de voz recibido.","info")}else _t=Math.max(_t,S.messages.reduce((ee,Ee)=>Math.max(ee,Ee.id),0))}let Y=S.messages.length!==e.messages.length,de=(S.messages[S.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),ge=S.messages.some(re=>{let ee=e.messages.find(Ee=>Ee.id===re.id);return ee&&(ee.delivery_status!==re.delivery_status||JSON.stringify(ee.reactions_json||[])!==JSON.stringify(re.reactions_json||[]))}),he=S.conversations.some(re=>{let ee=e.conversations.find(Ee=>Ee.id===re.id);return ee&&ee.unread_count!==re.unread_count});if(Y||de||ge||he||E||S.conversations.length!==e.conversations.length){let re=document.activeElement?.id==="chat-composer-input",ee=document.getElementById("chat-composer-input")?.value||"",Ee=document.getElementById("chat-composer-input")?.selectionStart??ee.length,Oe=document.getElementById("chat-composer-input")?.selectionEnd??ee.length,tt=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Xe=document.getElementById("chat-messages-scroller"),De=Xe?.scrollTop??0,Ye=Xe?Xe.scrollHeight-Xe.scrollTop-Xe.clientHeight<90:!0,nt=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",ze=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",pt=document.activeElement?.id==="chat-search-input",rt=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ye&&e.selectedConversationId){let He=new Set(e.messages.map(gt=>gt.id));dt+=S.messages.filter(gt=>!He.has(gt.id)&&gt.sender_type==="contact").length}e.conversations=S.conversations,e.messages=S.messages,e.selectedConversationId&&et.set(e.selectedConversationId,S.messages),e.connections=S.connections,e.quickReplies=S.quickReplies||e.quickReplies,e.tags=S.tags||e.tags,e.notes=S.notes||e.notes,a();let Lt=document.querySelector(".inbox-conversations-list");Lt&&tt>0&&(Lt.scrollTop=tt);let Ot=document.getElementById("chat-messages-scroller");if(Ot&&(Ye?Ot.scrollTop=Ot.scrollHeight:Ot.scrollTop=De),nt){let He=document.getElementById("inbox-pc-dropdown-menu");He&&(He.style.display="flex")}if(pt){let He=document.getElementById("chat-search-input");if(He){He.focus();try{He.setSelectionRange(He.value.length,He.value.length)}catch{}}}if(ze){let He=document.getElementById("chat-emoji-picker-popover"),gt=document.getElementById("btn-toggle-emoji-picker");if(He){He.style.display="flex",gt&&gt.setAttribute("aria-expanded","true");let ia=He.querySelector(`.chat-emoji-tab[data-emoji-cat="${rt}"]`);ia&&rt!=="freq"&&ia.click()}}let mt=document.getElementById("chat-composer-input");if(mt&&(ee&&(mt.value=ee),re||b)){mt.focus();try{mt.setSelectionRange(Ee,Oe)}catch{}}}}catch{}finally{r=!1}};if(typeof EventSource<"u")try{Vt=new EventSource("/api/inbox/events"),Vt.addEventListener("inbox",c=>{try{let d=c.data?JSON.parse(c.data):null;if(d?.type==="connection_status"){mo(String(d.status||""));let b=document.getElementById("inbox-wa-live-pill"),E=document.getElementById("inbox-wa-live-label");if(b&&E){let x=d.status==="connected"?"#10b981":"#f59e0b";b.style.setProperty("--tag-color",x),E.textContent=d.status==="connected"?"WhatsApp en vivo":d.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}A!==null&&window.clearTimeout(A),A=window.setTimeout(()=>{T(!0)},25)})}catch{}yn=window.setInterval(()=>{document.hidden||T(!1)},1200);let q=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",c=>{c.stopPropagation(),q&&(q.style.display=q.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{q&&(q.style.display="none")});let R=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{R&&(R.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{R&&(R.style.display="none")}),R?.addEventListener("click",c=>{c.target===R&&(R.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(c=>{c.addEventListener("click",async()=>{q&&(q.style.display="none"),R&&(R.style.display="none");try{let d=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),C(d.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",d.message||`${d.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,d.synced?"success":"info")}catch(d){C("Error al sincronizar WhatsApp",d.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(c=>{c.addEventListener("click",async()=>{q&&(q.style.display="none"),R&&(R.style.display="none");try{let d=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),C(d.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",d.message||(d.synced?`Se sincronizaron ${d.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),d.synced?"success":"info")}catch(d){C("Error al sincronizar Instagram",d.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(c=>{c.addEventListener("click",async()=>{q&&(q.style.display="none"),R&&(R.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),C("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(d){C("Error al sincronizar redes",d.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(c=>{c.addEventListener("click",async()=>{q&&(q.style.display="none"),R&&(R.style.display="none");try{let d=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),C("Facebook Sincronizado",`Se descargaron ${d.syncedConversations} chats y ${d.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(d){C("Error al sincronizar Facebook",d.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(c=>{c.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(c=>{c.addEventListener("click",()=>{q&&(q.style.display="none"),R&&(R.style.display="none"),st({sub:e,apiFetch:n,refreshInbox:o,onSelect:L})})}),document.querySelectorAll(".js-opt-tags").forEach(c=>{c.addEventListener("click",()=>{q&&(q.style.display="none"),R&&(R.style.display="none"),Wt({sub:e,apiFetch:n,refreshInbox:o})})});let B=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Xt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let d=document.getElementById("global-form-dialog");if(!d)return;d.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${k("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${k("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${k("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let b=()=>d.close();d.querySelector("#close-broadcast-modal")?.addEventListener("click",b),d.querySelector("#cancel-broadcast-modal")?.addEventListener("click",b),d.querySelector("#broadcast-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let x=d.querySelector("#broadcast-message-text").value.trim();try{let S=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:x})});b(),await o(),C("Difusi\xF3n enviada",`Mensaje masivo enviado a ${S.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(S){C("Error en difusi\xF3n masiva",S.message,"danger")}}),d.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(c=>{c.addEventListener("click",async()=>{q&&(q.style.display="none"),R&&(R.style.display="none"),await B()})}),document.querySelectorAll(".js-filter-channel").forEach(c=>{c.addEventListener("click",()=>{let d=c.getAttribute("data-channel")||"whatsapp";e.channelFilter=d,d!=="whatsapp"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(c=>{c.addEventListener("click",()=>{e.accountFilter=c.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(c=>{c.addEventListener("click",()=>{let d=c.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===d?"":d,a()})}),document.getElementById("btn-open-status-manager")?.addEventListener("click",()=>{Ut({sub:e,apiFetch:n,refreshInbox:o,rerender:a})}),document.getElementById("btn-toggle-inbox-filters-panel")?.addEventListener("click",()=>{let c=!ho();ys(c);let d=document.getElementById("m3-inbox-filters-collapsible"),b=document.getElementById("btn-toggle-inbox-filters-panel");if(d&&b){d.classList.toggle("is-collapsed",c),b.classList.toggle("is-collapsed",c),b.setAttribute("aria-expanded",c?"false":"true"),b.setAttribute("title",c?"Mostrar estados y buscador":"Ocultar estados y buscador");let E=b.querySelector(".m3-filters-toggle-lbl");E&&(E.textContent=c?"Estados y buscador":"")}c&&e.searchOpen&&(e.searchOpen=!1,document.getElementById("inbox-search-collapse")?.classList.remove("is-open"))});let U=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let d=document.getElementById("inbox-search-collapse"),b=document.getElementById("btn-toggle-inbox-search");d&&b?(d.classList.add("is-open"),b.classList.add("is-open"),b.setAttribute("aria-expanded","true"),b.innerHTML='<i class="ri-close-line"></i><span>Cerrar</span>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),U?.addEventListener("input",()=>{e.searchQuery=U.value,a();let c=document.getElementById("inbox-search-input");c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))}),document.querySelectorAll(".js-select-conv").forEach(c=>{c.addEventListener("click",()=>{let d=Number(c.getAttribute("data-conv-id"));if(e.selectedConversationId===d)return;e.selectedConversationId=d,e.messageLimit=250,e.messageSearch={open:!1,query:""};let b=e.conversations.find(E=>E.id===d);b&&(b.unread_count=0),et.has(d)?(e.messages=et.get(d),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${d}/messages?limit=250`).then(E=>{let x=et.get(d)?.length??-1;et.set(d,E),e.selectedConversationId===d&&(E.length!==x||e.messages.length!==E.length)&&(e.messages=E,a())}).catch(()=>{}),n(`/api/inbox/conversations/${d}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,go(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()}),gs(()=>{At.length>0&&a()});let D=e.conversations.find(c=>c.id===e.selectedConversationId)||e.conversations[0];if(D){let c=()=>{let d=e.messages.filter(b=>b.conversation_id===D.id);io({conv:D,customer:Ht(D),users:e.users,apiFetch:n,refreshInbox:o,onOpenMedia:b=>{co({mediaType:b.mediaType,mediaUrl:b.mediaUrl,mediaTitle:b.mediaTitle})},onSwitchTab:b=>{e.crmRightTab=b,e.sideDrawerTab=b==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1;let E=document.getElementById("crm-right-panel");if(E){let x=Ht(D),S=Array.isArray(e.notes)?e.notes.filter(he=>he.conversation_id===D.id):[],Y=Nn({conv:D,customer:x,activeTab:b,tags:e.tags,notes:S,messages:d,oltBadgeHtml:pn(D,"avatar"),oltStatusKey:St(D),draftNote:e.crmNoteDraft||""}),de=document.createElement("template");de.innerHTML=Y.trim();let ge=de.content.querySelector("#crm-right-panel");if(ge){ge.classList.add("is-ajax-swap"),E.replaceWith(ge),c();return}}a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}})};c()}document.getElementById("chat-pinned-banner")?.addEventListener("click",c=>{if(c.target?.closest("#btn-unpin-conv-msg"))return;let d=c.currentTarget.dataset.msgId;if(!d)return;let b=document.querySelector(`.chat-msg-row[data-id="${d}"]`);b&&(b.scrollIntoView({behavior:"smooth",block:"center"}),b.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>b.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async c=>{if(c.stopPropagation(),!!D)try{await n(`/api/inbox/conversations/${D.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let X=window;X.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let c=document.getElementById("chat-emoji-picker-popover");if(c&&c.style.display==="flex")return;let d=document.getElementById("chat-attach-submenu");d&&d.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},X.__turboEscCloseChatBound||(X.__turboEscCloseChatBound=!0,document.addEventListener("keydown",c=>{c.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||X.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-copy-loc-coords").forEach(c=>{c.addEventListener("click",async d=>{d.stopPropagation();let b=c.dataset.coords||"";if(b)try{await navigator.clipboard.writeText(b),C("Coordenadas copiadas",b,"success")}catch{C("Coordenadas",b,"info")}})});let ye=!1;document.querySelectorAll(".inchat-ticket-widget").forEach(c=>{let d=c,b=Number(d.dataset.ticketId||0),E=d.dataset.ticketCode||`TKT-${String(b).padStart(4,"0")}`,x=d.dataset.ticketCategory||"Soporte T\xE9cnico",S=d.dataset.ticketCustomer||D?.contact_name||"",Y=d.dataset.ticketDesc||"",de=d.querySelector(".inchat-tkt-edit-box");d.querySelector(".js-inchat-tkt-edit-toggle")?.addEventListener("click",re=>{re.stopPropagation(),de&&(de.style.display=de.style.display==="none"?"flex":"none")});let ge=async re=>{if(!(!b||!D||ye)){ye=!0;try{await n(`/api/bot/tickets/${b}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(re)});let ee=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),Ee=ln({id:b,code:E,subject:re.subject,category:x,priority:re.priority,status:re.status,customerName:S,assignedTechnician:re.assignedTechnician,description:Y,updatedAt:new Date().toISOString()},ee),Oe=vt(re.status),Ue=`\u{1F3AB} Ticket #${E} \u2014 Estado: ${Oe}${re.assignedTechnician?` \xB7 T\xE9cnico: ${re.assignedTechnician}`:""}`;await n(`/api/inbox/conversations/${D.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:Ue,media_type:"image",media_url:Ee,media_filename:`${E.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(b),ticket_code:E,ticket_subject:re.subject,ticket_category:x,ticket_priority:re.priority,ticket_status:re.status,ticket_technician:re.assignedTechnician,ticket_customer:S,ticket_description:Y}})}),C(`Ticket #${E} actualizado`,`Estado: ${Oe} \u2014 Tarjeta Reels enviada al cliente.`,"success"),await o()}catch(ee){C("Error actualizando ticket",ee.message,"danger")}finally{ye=!1}}},he=d.querySelector(".js-inchat-tkt-status");he?.addEventListener("change",()=>{let re=d.querySelector(".js-inchat-edit-subject")?.value?.trim()||d.querySelector(".inchat-tkt-subject")?.textContent?.trim()||"Soporte T\xE9cnico",ee=d.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",Ee=d.querySelector(".js-inchat-edit-priority")?.value||"normal";ge({status:he.value,subject:re,assignedTechnician:ee,priority:Ee})}),d.querySelector(".js-inchat-tkt-save")?.addEventListener("click",()=>{let re=d.querySelector(".js-inchat-edit-subject")?.value?.trim()||"Soporte T\xE9cnico",ee=d.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",Ee=d.querySelector(".js-inchat-edit-priority")?.value||"normal",Oe=he?.value||"open";ge({status:Oe,subject:re,assignedTechnician:ee,priority:Ee})})}),document.querySelectorAll(".js-select-conv").forEach(c=>{c.addEventListener("contextmenu",d=>{let b=d;b.preventDefault(),b.stopPropagation();let E=Number(c.getAttribute("data-conv-id")),x=e.conversations.find(S=>S.id===E);x&&Za(b.clientX,b.clientY,{conv:x,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(c=>{c.addEventListener("contextmenu",d=>{let b=d;if(b.preventDefault(),b.stopPropagation(),!D)return;let E=Number(c.getAttribute("data-id")),x=e.messages.find(S=>S.id===E);x&&eo(b.clientX,b.clientY,{conv:D,msg:x,apiFetch:n,refreshInbox:o,onReply:S=>{e.replyingTo={id:S.id,sender:S.sender_name||(S.sender_type==="contact"?D.contact_name:"Agente"),body:S.body||"",media_url:S.media_url,media_type:S.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:S=>{Vn({messageId:S.id,sender:S.sender_name||"Mensaje",body:S.body||"",mediaType:S.media_type||"none",mediaUrl:S.media_url||"",mediaFilename:S.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:S=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=S,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let be=c=>{c&&c.addEventListener("click",()=>{let d=Number(c.dataset.customerId||0);d&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(d)})};be(document.getElementById("btn-chat-open-customer-360")),be(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let c=e.conversations.find(d=>d.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:c?.contact_name||"",phone:c?.contact_phone||c?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Wt({sub:e,apiFetch:n,refreshInbox:o})});let H=e.conversations.find(c=>c.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(c=>{c.addEventListener("click",async()=>{if(!H)return;let d=c.getAttribute("data-tag-name")||"";if(!d)return;let b=lt(H.tags_json),x=b.some(S=>S.toLowerCase()===d.toLowerCase())?b.filter(S=>S.toLowerCase()!==d.toLowerCase()):[...b,d];try{await n(`/api/inbox/conversations/${H.id}/tags`,{method:"PUT",body:JSON.stringify({tags:x,assigned_user_id:H.assigned_user_id})}),await o()}catch(S){C("Error actualizando etiquetas",S.message,"danger")}})});let w=document.getElementById("conv-assigned-user-select");w?.addEventListener("change",async()=>{if(!H)return;let c=w.value?Number(w.value):null;try{await n(`/api/inbox/conversations/${H.id}/tags`,{method:"PUT",body:JSON.stringify({tags:lt(H.tags_json),assigned_user_id:c})}),await o(),C("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(d){C("Error asignando usuario",d.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(c=>{c.addEventListener("click",()=>{let d=Number(c.getAttribute("data-user-id")),b=e.users.find(Y=>Y.id===d);if(!b)return;let E=document.getElementById("global-form-dialog");if(!E)return;let x=lt(b.tags_json),S=()=>{E.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${b.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${k("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(Y=>{let de=x.some(ge=>ge.toLowerCase()===Y.name.toLowerCase());return bn(Y.name,e.tags,`interactive ${de?"active-filter":""} js-pick-user-tag`,`data-tag-name="${Y.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${k("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,E.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelectorAll(".js-pick-user-tag").forEach(Y=>{Y.addEventListener("click",()=>{let de=Y.getAttribute("data-tag-name")||"";x=x.some(he=>he.toLowerCase()===de.toLowerCase())?x.filter(he=>he.toLowerCase()!==de.toLowerCase()):[...x,de],S()})}),E.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${b.id}/tags`,{method:"PUT",body:JSON.stringify({tags:x})}),E.close(),await o(),C("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${b.full_name}.`,"success")}catch(Y){C("Error guardando etiquetas",Y.message,"danger")}})};S(),E.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async c=>{if(c.preventDefault(),!H)return;let d=document.getElementById("new-conv-note-input");if(!(!d||!d.value.trim()))try{await n(`/api/inbox/conversations/${H.id}/notes`,{method:"POST",body:JSON.stringify({content:d.value.trim()})}),d.value="",await o(),C("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(b){C("Error guardando nota",b.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(c=>{c.addEventListener("click",async()=>{let d=Number(c.getAttribute("data-note-id")),b=e.notes.find(x=>x.id===d);if(!b)return;let E=document.getElementById("global-form-dialog");E&&(E.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${b.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,E.querySelector("#cancel-edit-note")?.addEventListener("click",()=>E.close()),E.querySelector("#edit-note-modal-form")?.addEventListener("submit",async x=>{x.preventDefault();let S=E.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${b.id}`,{method:"PUT",body:JSON.stringify({content:S})}),E.close(),await o()}),E.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(c=>{c.addEventListener("click",async()=>{let d=Number(c.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${d}`,{method:"DELETE"}),await o()}catch(b){C("Error eliminando nota",b.message,"danger")}})});let ae=document.getElementById("chat-composer-input"),Le=document.getElementById("chat-composer-form"),se=document.getElementById("slash-command-popover"),we=document.getElementById("slash-command-list"),F=document.getElementById("chat-direct-file-input"),fe=document.getElementById("chat-emoji-picker-popover"),pe=document.getElementById("chat-emoji-lib-host"),Me=document.getElementById("chat-sticker-panel"),G=document.getElementById("chat-sticker-file-input"),xe=document.getElementById("btn-toggle-emoji-picker"),le=document.getElementById("chat-attach-submenu"),je=document.getElementById("btn-attach-media-file"),M=document.getElementById("chat-gallery-file-input"),V=document.getElementById("chat-camera-file-input"),K=document.getElementById("chat-document-file-input"),me=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(C("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,Q=()=>{le&&le.style.display!=="none"&&(le.style.display="none",je?.setAttribute("aria-expanded","false"),je?.classList.remove("is-open"))},ce=()=>{fe&&fe.style.display!=="none"&&(fe.style.display="none",xe?.setAttribute("aria-expanded","false"))},ve=c=>{let d=document.getElementById("chat-composer-input");if(!d||!c)return;if(d.disabled){me();return}let b=d.selectionStart??d.value.length,E=d.selectionEnd??d.value.length;d.value=d.value.slice(0,b)+c+d.value.slice(E);let x=b+c.length;d.focus();try{d.setSelectionRange(x,x)}catch{}d.dispatchEvent(new Event("input",{bubbles:!0}))},Pe=()=>{if(!pe)return;let c=document.documentElement.classList.contains("dark"),d=pe.querySelector("emoji-picker");d||(d=document.createElement("emoji-picker"),d.i18n=Xa,d.locale="es",d.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",d.addEventListener("emoji-click",b=>{let E=b?.detail?.unicode||"";E&&ve(E)}),pe.innerHTML="",pe.appendChild(d)),d.classList.toggle("dark",c),d.classList.toggle("light",!c)},Je={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},ke=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Ce=(c,d,b)=>{let E=document.createElement("canvas");E.width=512,E.height=512;let x=E.getContext("2d");return x?(x.clearRect(0,0,512,512),x.save(),x.beginPath(),x.roundRect(36,36,440,440,96),x.fillStyle=b,x.fill(),x.lineWidth=18,x.strokeStyle="#ffffff",x.stroke(),x.restore(),x.textAlign="center",x.textBaseline="middle",x.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',x.fillText(c,256,215),x.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',x.fillStyle="#ffffff",x.fillText(d,256,395),E.toDataURL("image/webp",.92)):""},N=c=>new Promise((d,b)=>{if(c.type==="image/webp"&&c.size<=512*1024){let S=new FileReader;S.onload=()=>d(String(S.result||"")),S.onerror=()=>b(new Error("No se pudo leer el archivo WebP.")),S.readAsDataURL(c);return}let E=URL.createObjectURL(c),x=new Image;x.onload=()=>{try{let S=document.createElement("canvas");S.width=512,S.height=512;let Y=S.getContext("2d");if(!Y){URL.revokeObjectURL(E),b(new Error("Canvas no disponible."));return}Y.clearRect(0,0,512,512);let de=Math.min(480/x.width,480/x.height),ge=Math.round(x.width*de),he=Math.round(x.height*de),re=Math.round((512-ge)/2),ee=Math.round((512-he)/2);Y.drawImage(x,re,ee,ge,he);let Ee=S.toDataURL("image/webp",.92);URL.revokeObjectURL(E),d(Ee)}catch(S){URL.revokeObjectURL(E),b(S)}},x.onerror=()=>{URL.revokeObjectURL(E),b(new Error("Imagen no v\xE1lida para sticker."))},x.src=E}),W=async(c,d="sticker.webp")=>{let b=e.conversations.find(ge=>ge.id===e.selectedConversationId);if(!b||!c)return;fe&&(fe.style.display="none",xe?.setAttribute("aria-expanded","false"));let E=e.replyingTo?.id||null,x=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",Y=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ge=await n(`/api/inbox/conversations/${b.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:c,media_filename:d,media_mimetype:"image/webp",reply_to_id:E,reply_to_sender:x,reply_to_body:S,reply_to_media_url:Y,reply_to_media_type:de})});if(ge?.message?.id&&(e.lastSentMessageId=ge.message.id),await o(),e.lastSentMessageId){let he=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);he&&he.scrollIntoView({behavior:"smooth",block:"end"})}}catch(ge){C("Error al enviar sticker",ge.message,"danger")}},z=null,O=async()=>{if(!Me)return;if(pe&&(pe.style.display="none"),Me.style.display="flex",!z)try{z=(await n("/api/inbox/stickers")).stickers||[]}catch{z=[]}let c=z.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${z.map(b=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${P(b.media_url)}" data-sticker-name="${P(b.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${P(b.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",d=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${ke.map(b=>{let E=Ce(b.emoji,b.label,b.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${E}" data-sticker-name="sticker_${b.id}.webp" title="Enviar sticker ${P(b.label)}">
              <img src="${E}" alt="${P(b.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;Me.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${k("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${c}
        ${d}
      </div>
    `,Me.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",b=>{b.stopPropagation(),G?.click()}),Me.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(b=>{b.addEventListener("click",E=>{E.stopPropagation();let x=b.getAttribute("data-sticker-url")||"",S=b.getAttribute("data-sticker-name")||"sticker.webp";W(x,S)})})},ne=c=>{if(c==="stickers"){pe&&(pe.style.display="none"),O();return}Me&&(Me.style.display="none"),pe&&(pe.style.display="block",Pe())};if(G&&G.addEventListener("change",async()=>{let c=G.files?.[0];if(G.value="",!!c)try{let d=await N(c);z=null,await W(d,`sticker_${Date.now()}.webp`)}catch(d){C("Error al crear sticker",d.message,"danger")}}),fe&&xe){xe.addEventListener("click",d=>{if(d.stopPropagation(),me())return;if(Q(),fe.style.display==="flex")ce();else{fe.style.display="flex",xe.setAttribute("aria-expanded","true");let E=fe.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";ne(E)}}),fe.addEventListener("click",d=>{d.stopPropagation()}),fe.querySelectorAll(".chat-emoji-tab").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();let E=d.getAttribute("data-emoji-cat")||"emojis";fe.querySelectorAll(".chat-emoji-tab").forEach(x=>{x.classList.remove("active"),x.setAttribute("aria-selected","false")}),d.classList.add("active"),d.setAttribute("aria-selected","true"),ne(E)})});let c=window;c.__turboEmojiDocListenersBound||(c.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let d=document.getElementById("chat-emoji-picker-popover"),b=document.getElementById("btn-toggle-emoji-picker");d&&d.style.display==="flex"&&(d.style.display="none",b?.setAttribute("aria-expanded","false"));let E=document.getElementById("chat-attach-submenu"),x=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",x?.setAttribute("aria-expanded","false"),x?.classList.remove("is-open"))}),document.addEventListener("keydown",d=>{if(d.key==="Escape"){let b=document.getElementById("chat-emoji-picker-popover"),E=document.getElementById("btn-toggle-emoji-picker");b&&b.style.display==="flex"&&(b.style.display="none",E?.setAttribute("aria-expanded","false"),E?.focus());let x=document.getElementById("chat-attach-submenu"),S=document.getElementById("btn-attach-media-file");x&&x.style.display!=="none"&&(x.style.display="none",S?.setAttribute("aria-expanded","false"),S?.classList.remove("is-open"),S?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",c=>{c.stopPropagation(),!me()&&(ce(),Q(),st({sub:e,apiFetch:n,refreshInbox:o,onSelect:L}))}),je?.addEventListener("click",c=>{if(c.stopPropagation(),me())return;if(ce(),!le){F?.click();return}le.style.display==="grid"||le.style.display==="flex"?Q():(le.style.display="grid",je.setAttribute("aria-expanded","true"),je.classList.add("is-open"))}),le?.addEventListener("click",c=>{c.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{Q(),M?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{Q(),V?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{Q(),K?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{Q(),st({sub:e,apiFetch:n,refreshInbox:o,onSelect:L})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{Q();let c=e.conversations.find(d=>d.id===e.selectedConversationId);c&&Yt(c,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{Q();let c=e.conversations.find(b=>b.id===e.selectedConversationId);if(!c)return;let d=()=>{Yt(c,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){d();return}C("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async b=>{let E=Number(b.coords.latitude.toFixed(6)),x=Number(b.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${c.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${E}, ${x}`,location:{latitude:E,longitude:x,name:"Mi ubicaci\xF3n actual"}})}),C("Ubicaci\xF3n enviada",`${E}, ${x}`,"success"),await o()}catch(S){C("Error enviando ubicaci\xF3n",S.message,"danger")}},()=>{d()},{enableHighAccuracy:!0,timeout:8e3})});let te=async c=>{if(c){if(c.type.startsWith("image/")){let d=e.conversations.find(b=>b.id===e.selectedConversationId);wn({imageFile:c,onSend:async b=>{if(!d)return;let E=e.replyingTo?.id||null,x=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",Y=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ge=await n(`/api/inbox/conversations/${d.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:b.caption||"",sender:"agent",media_type:"image",media_url:b.dataUrl,media_filename:b.filename,media_mimetype:"image/jpeg",reply_to_id:E,reply_to_sender:x,reply_to_body:S,reply_to_media_url:Y,reply_to_media_type:de})});if(ge?.message?.id&&(e.lastSentMessageId=ge.message.id),await o(),e.lastSentMessageId){let he=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);he&&(he.scrollIntoView({behavior:"smooth",block:"end"}),he.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{he.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ge?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ge){C("Error enviando imagen",ge.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let d=await mn(c);e.pendingAttachment={media_type:so(c.type),media_url:d,media_filename:c.name,media_mimetype:c.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(d){C("Error adjuntando archivo",d.message,"danger")}}};[F,M,V,K].forEach(c=>{c?.addEventListener("change",async()=>{let d=c.files?.[0];c.value="",await te(d)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{let c=document.getElementById("m3-pending-audio-el");if(c)try{c.pause()}catch{}e.pendingAttachment=null,a()});let J=document.getElementById("m3-pending-audio-el"),ue=document.getElementById("btn-m3-audio-toggle"),_e=document.getElementById("m3-audio-seek-bar"),$e=document.getElementById("m3-audio-progress-fill"),Ae=document.getElementById("m3-audio-time");if(J&&ue){let c=b=>{if(!Number.isFinite(b)||b<0)return"0:00";let E=Math.floor(b/60),x=Math.floor(b%60);return`${E}:${x<10?"0":""}${x}`},d=()=>{let b=Number.isFinite(J.duration)&&J.duration>0?J.duration:0,E=J.currentTime||0,x=b>0?Math.min(100,E/b*100):0;$e&&($e.style.width=`${x}%`),Ae&&(Ae.textContent=J.paused&&E===0?c(b):c(E));let S=ue.querySelector("i");S&&(S.className=J.paused?"ri-play-fill":"ri-pause-fill")};J.addEventListener("loadedmetadata",d),J.addEventListener("timeupdate",d),J.addEventListener("ended",()=>{J.currentTime=0,d()}),ue.addEventListener("click",()=>{J.paused?J.play().then(d).catch(()=>{}):(J.pause(),d())}),_e?.addEventListener("click",b=>{let E=_e.getBoundingClientRect(),x=J.duration;if(!Number.isFinite(x)||x<=0||E.width<=0)return;let S=Math.max(0,Math.min(1,(b.clientX-E.left)/E.width));J.currentTime=S*x,d()})}document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{st({sub:e,apiFetch:n,refreshInbox:o,onSelect:L})});let Te=0,Fe=()=>{if(!ae||!se||!we)return;let d=ae.value.trim();if(!d.startsWith("/")){se.style.display="none";return}let b=d.slice(1).trim().toLowerCase(),E=e.quickReplies.filter(x=>x.shortcut.toLowerCase().includes(b)||x.title.toLowerCase().includes(b)||x.body.toLowerCase().includes(b));if(E.length===0){we.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${b}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${k("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,we.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{st({sub:e,apiFetch:n,refreshInbox:o,onSelect:L})}),se.style.display="flex";return}Te=0,we.innerHTML=E.map((x,S)=>`
        <button type="button" class="slash-command-item ${S===0?"active":""} js-pick-slash-qr" data-qr-id="${x.id}" data-index="${S}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${x.shortcut}</span>
              <strong style="font-size:0.82rem;">${x.title}</strong>
              ${x.media_type&&x.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${k(Qn(x.media_type),10)}
                      <span>${Ft(x.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${x.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),se.style.display="flex",we.querySelectorAll(".js-pick-slash-qr").forEach(x=>{x.addEventListener("click",S=>{S.stopPropagation();let Y=Number(x.getAttribute("data-qr-id")),de=e.quickReplies.find(ge=>ge.id===Y);de&&L(de)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",c=>{if(c.stopPropagation(),!!ae){if(se&&se.style.display==="flex"){se.style.display="none";return}ae.value.trim().startsWith("/")||(ae.value="/"),ae.focus(),Fe()}});let Ve=()=>{let c=document.getElementById("btn-chat-action"),d=c?.querySelector(".chat-action-icon-send"),b=c?.querySelector(".chat-action-icon-mic"),E=!!ae?.value.trim(),x=!!e.pendingAttachment;c&&d&&b&&(E||x?(c.classList.remove("is-mic"),c.classList.add("is-send"),c.title="Enviar mensaje",d.style.display="inline-flex",b.style.display="none"):(c.classList.remove("is-send"),c.classList.add("is-mic"),c.title="Grabar nota de voz",d.style.display="none",b.style.display="inline-flex"))},Re=null,Ke=[],Ge=!1,Ne=null,ot=0,$t=async()=>{let c=document.getElementById("btn-chat-action");if(c){if(Ge){Re&&Re.state!=="inactive"&&Re.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){C("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});Re=new MediaRecorder(d),Ke=[],ot=0,Ge=!0,c.classList.add("is-recording"),c.title="Detener y enviar nota de voz";let b=document.createElement("div");b.id="live-recording-indicator",b.className="live-voice-recording-bar m3-voice-recording-bar",b.innerHTML=`
        <div class="m3-rec-left">
          <span class="recording-pulse-dot"></span>
          <strong class="m3-rec-timer" id="recording-timer-text">0:00</strong>
          <div class="m3-rec-waveform" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <div class="m3-rec-actions">
          <button type="button" class="m3-rec-cancel-btn" id="btn-cancel-recording" title="Descartar grabaci\xF3n" aria-label="Descartar grabaci\xF3n">
            <i class="ri-delete-bin-6-line"></i>
          </button>
          <button type="button" class="m3-rec-stop-btn" id="btn-stop-recording" title="Detener y preparar audio">
            <i class="ri-stop-circle-fill"></i>
            <span>Listo</span>
          </button>
        </div>
      `,document.querySelector(".chat-composer-area")?.prepend(b),Ne=window.setInterval(()=>{ot++;let x=Math.floor(ot/60),S=ot%60,Y=document.getElementById("recording-timer-text");Y&&(Y.textContent=`${x}:${S<10?"0":""}${S}`)},1e3),b.querySelector("#btn-cancel-recording")?.addEventListener("click",x=>{x.stopPropagation(),ea(!0),d.getTracks().forEach(S=>S.stop())}),b.querySelector("#btn-stop-recording")?.addEventListener("click",x=>{x.stopPropagation(),Re&&Re.state!=="inactive"&&Re.stop()}),Re.ondataavailable=x=>{x.data.size>0&&Ke.push(x.data)},Re.onstop=async()=>{if(d.getTracks().forEach(x=>x.stop()),ea(!1),Ke.length>0){let x=new Blob(Ke,{type:"audio/ogg; codecs=opus"}),S=new FileReader;S.onload=async()=>{let Y=String(S.result);e.pendingAttachment={media_type:"audio",media_url:Y,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},S.readAsDataURL(x)}},Re.start()}catch{Ge=!1,c.classList.remove("is-recording"),C("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},ea=c=>{Ge=!1,Ne!==null&&(window.clearInterval(Ne),Ne=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),c&&(Ke=[])},qe=document.getElementById("composer-link-preview-box"),ut="",Jt="",ta=null,na=(c,d,b)=>{if(!qe)return;let E=c.title||d,x=c.description||"",S=c.image||"",Y=c.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=128`;qe.style.display="block",qe.innerHTML=`
      <div class="composer-link-preview-bar">
        ${S?`
          <div class="composer-link-preview-thumb-box">
            <img src="${S}" alt="" class="composer-link-preview-thumb" onerror="this.src='${Y}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${Y}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${k("externalLink",11)} ${P(c.domain||d)}</span>
          </div>
          <strong class="composer-link-preview-title">${P(E)}</strong>
          ${x?`<p class="composer-link-preview-desc">${P(x)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${k("close",14)}
        </button>
      </div>
    `,qe.querySelector(".js-dismiss-link-preview")?.addEventListener("click",de=>{de.stopPropagation(),Jt=b,ut="",qe.style.display="none",qe.innerHTML="",ae?.focus()})},vn=()=>{if(!qe||!ae)return;let c=ae.value||"",d=wo(c);if(d.length===0){ut="",qe.style.display="none",qe.innerHTML="";return}let b=d[0];if(b===Jt){qe.style.display="none";return}if(b===ut&&qe.innerHTML){qe.style.display="block";return}ut=b;let E=b;try{E=new URL(b).hostname.replace(/^www\./,"")}catch{}let x=Gt.get(b);if(x){na(x,E,b);return}qe.style.display="block",qe.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${k("externalLink",11)} ${P(E)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${k("close",14)}
        </button>
      </div>
    `,qe.querySelector(".js-dismiss-link-preview")?.addEventListener("click",S=>{S.stopPropagation(),Jt=b,ut="",qe.style.display="none",qe.innerHTML="",ae?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(b)}`).then(S=>S.json()).then(S=>{ut===b&&S&&!S.error&&(Gt.set(b,S),na(S,E,b))}).catch(()=>{})};ae?.addEventListener("input",()=>{Fe(),Ve(),ae&&(ae.style.height="auto",ae.style.height=`${Math.min(ae.scrollHeight,120)}px`),clearTimeout(ta),ta=setTimeout(vn,320)}),ae?.value.trim()&&vn(),document.addEventListener("click",c=>{if(!se||se.style.display==="none")return;let d=c.target;!se.contains(d)&&d.id!=="btn-trigger-slash-menu"&&d!==ae&&(se.style.display="none")}),ae?.addEventListener("keydown",c=>{if(se&&se.style.display!=="none"){let d=Array.from(we?.querySelectorAll(".slash-command-item")||[]);if(c.key==="Escape"){se.style.display="none";return}if(c.key==="ArrowDown"){c.preventDefault(),d.length>0&&(d[Te]?.classList.remove("active"),Te=(Te+1)%d.length,d[Te]?.classList.add("active"),d[Te]?.scrollIntoView({block:"nearest"}));return}if(c.key==="ArrowUp"){c.preventDefault(),d.length>0&&(d[Te]?.classList.remove("active"),Te=(Te-1+d.length)%d.length,d[Te]?.classList.add("active"),d[Te]?.scrollIntoView({block:"nearest"}));return}if(c.key==="Tab"||c.key==="Enter"&&!c.shiftKey){c.preventDefault();let b=d[Te]||d[0];if(b){let E=Number(b.getAttribute("data-qr-id")),x=e.quickReplies.find(S=>S.id===E);if(x){L(x);return}}}}if(c.key==="Enter"&&!c.shiftKey){if(c.preventDefault(),c.isComposing||c.keyCode===229)return;Le?.requestSubmit()}});let Ao=async c=>{let d=c.clipboardData?.items;if(!(!d||d.length===0)){for(let b=0;b<d.length;b++){let E=d[b];if(E.type.indexOf("image")!==-1||E.kind==="file"&&E.type.startsWith("image/")){let x=E.getAsFile();if(x){c.preventDefault();try{let S=await mn(x);e.pendingAttachment={media_type:"image",media_url:S,media_filename:x.name||`captura_${Date.now()}.png`,media_mimetype:x.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),C("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(S){C("Error al procesar imagen pegada",S.message,"danger")}return}}}setTimeout(vn,80)}};ae?.addEventListener("paste",Ao),Le?.addEventListener("submit",async c=>{if(c.preventDefault(),!H)return;if(ut="",Jt="",qe&&(qe.style.display="none",qe.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!ae?.value.trim()){$t();return}let E=ae?.value.trim()||"",x=e.pendingAttachment;if(!E&&!x){ae?.focus();return}ae&&(ae.value="",ae.style.height="auto",ae.focus()),e.pendingAttachment=null,se&&(se.style.display="none"),Ve();let S=e.replyingTo?.id||null,Y=e.replyingTo?.sender||"",de=e.replyingTo?.body||"",ge=e.replyingTo?.media_url||"",he=e.replyingTo?.media_type||"none";e.replyingTo=null;let re=new Date,ee=String(re.getHours()).padStart(2,"0"),Ee=String(re.getMinutes()).padStart(2,"0"),Oe=-Date.now(),Ue=H.id,tt={id:Oe,conversation_id:Ue,sender_type:"agent",sender_name:"Agente",body:E||(x?`[${x.media_type}]`:""),delivery_via:H.octuvia_conversation_id?"octuvia":"meta",time_label:`${ee}:${Ee}`,media_type:x?.media_type||"none",media_url:x?.media_url||"",media_filename:x?.media_filename||"",media_mimetype:x?.media_mimetype||"",delivery_status:"queued",created_at:re.toISOString(),reply_to_id:S,reply_to_sender:Y,reply_to_body:de,reply_to_media_url:ge,reply_to_media_type:he};e.messages=[...e.messages,tt],et.set(Ue,e.messages),H.last_message_text=E||x?.media_filename||"Archivo adjunto",H.last_message_time=`${ee}:${Ee}`,e.lastSentMessageId=Oe,a(),document.querySelector(`.chat-msg-row[data-id="${Oe}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let De=`/api/inbox/conversations/${Ue}/messages`,Ye={body:E,media_type:x?.media_type||"none",media_url:x?.media_url||"",media_filename:x?.media_filename||"",media_mimetype:x?.media_mimetype||"",reply_to_id:S,reply_to_sender:Y,reply_to_body:de,reply_to_media_url:ge,reply_to_media_type:he},nt=!!(x&&x.media_url.length>7e5),ze=nt?Ms(x?.media_filename||"archivo"):null,pt;try{pt=nt?await Cs(De,Ye,rt=>ze?.update(rt)):await n(De,{method:"POST",body:JSON.stringify(Ye)})}finally{ze?.done()}if(pt?.message?.id){let rt=pt.message;e.lastSentMessageId=rt.id;let Lt=et.get(Ue)||e.messages,mt=Lt.some(He=>He.id===rt.id)?Lt.filter(He=>He.id!==Oe):Lt.map(He=>He.id===Oe?rt:He);et.set(Ue,mt),e.selectedConversationId===Ue&&(e.messages=mt,a())}else o()}catch(De){let nt=(et.get(Ue)||e.messages).map(ze=>ze.id===Oe?{...ze,delivery_status:"failed"}:ze);et.set(Ue,nt),e.selectedConversationId===Ue&&(e.messages=nt,a()),C("Error al enviar mensaje",De.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(c=>{c.addEventListener("click",d=>{d.stopPropagation();let b=Number(c.getAttribute("data-id")),E=c.getAttribute("data-sender")||"Contacto",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",Y=c.getAttribute("data-media-url")||"";if(!b)return;e.replyingTo={id:b,sender:E,body:x,media_type:S,media_url:Y},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(c=>{c.addEventListener("dblclick",d=>{d.stopPropagation();let b=Number(c.getAttribute("data-id")),E=c.getAttribute("data-sender")||"Contacto",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",Y=c.getAttribute("data-media-url")||"";if(!b)return;e.replyingTo={id:b,sender:E,body:x,media_type:S,media_url:Y},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(c=>{c.addEventListener("click",d=>{d.stopPropagation();let b=c.getAttribute("data-target-id");if(!b)return;let E=document.querySelector(`.chat-msg-row[data-id="${b}"]`);E?(E.scrollIntoView({behavior:"smooth",block:"center"}),E.classList.remove("chat-msg-highlight-pulse"),E.offsetWidth,E.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{E.classList.remove("chat-msg-highlight-pulse")},2600)):C("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(c=>{c.addEventListener("click",d=>{d.stopPropagation();let b=Number(c.getAttribute("data-id")),E=c.getAttribute("data-sender")||"",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",Y=c.getAttribute("data-media-url")||"",de=c.getAttribute("data-media-filename")||"";b&&Vn({messageId:b,sender:E,body:x,mediaType:S,mediaUrl:Y,mediaFilename:de,sub:e,apiFetch:n,refreshInbox:o})})});let aa=document.getElementById("chat-messages-scroller");aa&&aa.addEventListener("contextmenu",c=>{let b=c.target?.closest(".chat-msg-row");if(!b)return;c.preventDefault(),c.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(ze=>ze.remove());let E=Number(b.getAttribute("data-id")),x=b.getAttribute("data-sender")||"",S=b.getAttribute("data-body")||"",Y=b.getAttribute("data-media-type")||"none",de=b.getAttribute("data-media-url")||"",ge=b.getAttribute("data-media-filename")||"",he=b.getAttribute("data-is-incoming")==="true",re=b.getAttribute("data-is-deleted")==="true";if(!E||re)return;let ee=document.createElement("div");ee.className="chat-msg-context-menu";let Ee=!he&&!re&&(Y==="none"||!!S);ee.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${k("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${k("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${k("forward",14)}
          <span>Reenviar</span>
        </button>
        ${Ee?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${k("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${k("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(ee);let Oe=195,Ue=Ee?210:170,tt=c.clientX,Xe=c.clientY;tt+Oe>window.innerWidth&&(tt=window.innerWidth-Oe-12),Xe+Ue>window.innerHeight&&(Xe=window.innerHeight-Ue-12),ee.style.left=`${Math.max(10,tt)}px`,ee.style.top=`${Math.max(10,Xe)}px`;let De=()=>{ee.remove(),document.removeEventListener("click",Ye),document.removeEventListener("keydown",nt)},Ye=ze=>{ee.contains(ze.target)||De()},nt=ze=>{ze.key==="Escape"&&De()};setTimeout(()=>{document.addEventListener("click",Ye),document.addEventListener("keydown",nt)},10),ee.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{De();let ze=S||de;if(ze)try{await navigator.clipboard.writeText(ze),C("Copiado","Contenido copiado al portapapeles.","info")}catch{C("Error","No se pudo copiar al portapapeles.","danger")}}),ee.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{De(),e.replyingTo={id:E,sender:x,body:S,media_type:Y,media_url:de},a(),document.getElementById("chat-composer-input")?.focus()}),ee.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{De(),Vn({messageId:E,sender:x,body:S,mediaType:Y,mediaUrl:de,mediaFilename:ge,sub:e,apiFetch:n,refreshInbox:o})}),ee.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{De(),Ls({messageId:E,currentBody:S,sub:e,apiFetch:n,refreshInbox:o})}),ee.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(De(),await Xt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${E}`,{method:"DELETE"}),C("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(pt){C("Error al eliminar",pt.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",c=>{c.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let qt=document.getElementById("chat-main-column"),Kt=document.getElementById("chat-dropzone-overlay");if(qt&&Kt){let c=0;qt.addEventListener("dragenter",d=>{d.preventDefault(),d.stopPropagation(),c++,Kt.style.display="flex"}),qt.addEventListener("dragover",d=>{d.preventDefault(),d.stopPropagation()}),qt.addEventListener("dragleave",d=>{d.preventDefault(),d.stopPropagation(),c--,c<=0&&(c=0,Kt.style.display="none")}),qt.addEventListener("drop",async d=>{d.preventDefault(),d.stopPropagation(),c=0,Kt.style.display="none";let b=d.dataTransfer?.files;if(!b||b.length===0)return;let E=b[0];if(E.type.startsWith("image/")){let x=e.conversations.find(S=>S.id===e.selectedConversationId);wn({imageFile:E,onSend:async S=>{if(!x)return;let Y=e.replyingTo?.id||null,de=e.replyingTo?.sender||"",ge=e.replyingTo?.body||"",he=e.replyingTo?.media_url||"",re=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ee=await n(`/api/inbox/conversations/${x.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:S.caption||"",sender:"agent",media_type:"image",media_url:S.dataUrl,media_filename:S.filename,media_mimetype:"image/jpeg",reply_to_id:Y,reply_to_sender:de,reply_to_body:ge,reply_to_media_url:he,reply_to_media_type:re})});if(ee?.message?.id&&(e.lastSentMessageId=ee.message.id),await o(),e.lastSentMessageId){let Ee=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Ee&&(Ee.scrollIntoView({behavior:"smooth",block:"end"}),Ee.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Ee.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ee?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ee){C("Error enviando imagen",ee.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let x=await mn(E);e.pendingAttachment={media_type:so(E.type),media_url:x,media_filename:E.name,media_mimetype:E.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(x){C("Error adjuntando archivo",x.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",B),document.querySelectorAll(".js-open-media-lightbox").forEach(c=>{c.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let b=c.getAttribute("data-media-type")||"image",E=c.getAttribute("data-media-url")||"",x=c.getAttribute("data-media-title")||"Archivo adjunto";E&&co({mediaType:b,mediaUrl:E,mediaTitle:x})})});let oa=document.getElementById("chat-messages-scroller");oa&&ks(oa,c=>{e.replyingTo=c,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(C("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),ko()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let c=document.getElementById("inbox-notification-banner");c&&(c.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(c=>{c.addEventListener("click",()=>{q&&(q.style.display="none"),R&&(R.style.display="none"),Ts({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),vs().catch(()=>{})}function Lo(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(da({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{C("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),fn(),i.wa_active_mode==="qr"&&(gn=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){fn();return}try{let s=(await n("/api/connections")).connections,l=e.connections?.wa_qr_status,p=e.connections?.wa_qr_session_code;if(l!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,C("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==l||s.wa_qr_session_code!==p){e.connections=s;let u=document.getElementById("wa-real-qr-img");u&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?u.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let l=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=l.connections,C(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(l){C("Error cambiando modalidad",l.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let l=document.getElementById("conn-wa-qr-phone")?.value,p=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:l})});e.connections=p.connections,C("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(l){C("Error generando QR",l.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Xt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,C("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){C("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),C("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let l=document.getElementById("conn-fb-token")?.value?.trim(),p=document.getElementById("conn-fb-page-id")?.value?.trim(),u=document.getElementById("conn-fb-page-name")?.value?.trim();try{let g=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:l,page_id:p,page_name:u})});e.connections=g.connections,C("Facebook Conectado y Verificado",`P\xE1gina "${g.pageName}" vinculada exitosamente. Se sincronizaron ${g.syncedConversations} chats y ${g.syncedMessages} mensajes.`,"success"),o()}catch(g){C("Error al verificar Facebook",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,C("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let l=document.getElementById("conn-ig-username")?.value?.trim(),p=document.getElementById("conn-ig-id")?.value?.trim(),u=document.getElementById("conn-ig-token")?.value?.trim();try{let g=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:l,account_id:p,token:u})});e.connections=g.connections,C("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(g){C("Error al verificar Instagram",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,C("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let l=document.getElementById("conn-tt-handle")?.value?.trim(),p=document.getElementById("conn-tt-key")?.value?.trim(),u=document.getElementById("conn-tt-token")?.value?.trim();try{let g=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:l,client_key:p,token:u})});e.connections=g.connections,C("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(g){C("Error al verificar TikTok",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,C("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=p=>document.getElementById(p)?.value?.trim(),s=p=>document.getElementById(p)?.checked,l={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let p=await n("/api/connections",{method:"PUT",body:JSON.stringify(l)});e.connections=p.connections,C("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(p){C("Error guardando conexiones",p.message,"danger")}}))}var Be={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"whatsapp",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function As(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function hn(t,e={}){let n=As(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),l={};try{l=s?JSON.parse(s):{}}catch{l={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(l.error||l.message||`Error HTTP ${a.status}`);return l}async function Co(){let t=Be.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Be.messageLimit||250}`:"/api/inbox",n=await hn(e);Be.conversations=n.conversations||[],Be.messages=n.messages||[],Be.connections=n.connections||null,Be.quickReplies=n.quickReplies||[],Be.tags=n.tags||[],Be.notes=n.notes||[],Be.users=n.users||[],!Be.selectedConversationId&&Be.conversations.length>0&&window.innerWidth>768&&(Be.selectedConversationId=Be.conversations[0].id)}function Bs(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Be.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function Io(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Be.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var Mo=null;function Zn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;Io(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&Mo===Be.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=xo(Be,s,!0),Bs(),$o({sub:Be,apiFetch:hn,refreshInbox:async()=>{await Co(),Zn()},goToConnectionsTab:()=>{let u=window;typeof u.switchTab=="function"&&u.switchTab("settings"),typeof u.switchConfigSubTab=="function"&&u.switchConfigSubTab("connections"),setTimeout(()=>{_o()},60)},rerender:()=>Zn()});let l=document.getElementById("chat-messages-scroller");if(l)if(!n||i){l.scrollTop=l.scrollHeight;let g=Date.now()+4e3,f=!0,h=()=>{f&&Date.now()<g&&(l.scrollTop=l.scrollHeight)};l.addEventListener("load",h,!0),l.addEventListener("loadedmetadata",h,!0);let v=()=>{f=!1};l.addEventListener("wheel",v,{passive:!0,once:!0}),l.addEventListener("touchmove",v,{passive:!0,once:!0})}else l.scrollTop=o;let p=document.querySelector(".inbox-conversations-list");p&&a>0&&(p.scrollTop=a),Mo=Be.selectedConversationId}function jo(){let t=document.getElementById("omnichannel-connections-root");if(!t)return;t.innerHTML=Eo(Be.connections,!0),Lo({sub:Be,apiFetch:hn,rerender:()=>jo()});let e=document.getElementById("api-operations-cards-root");if(e){e.innerHTML="";let n=t.querySelector("#smartolt-config-card"),o=t.querySelector("#vps-media-storage-card");n&&(n.style.marginTop="0",e.appendChild(n)),o&&(o.style.marginTop="0",e.appendChild(o))}}var Yn=!1;async function Hs(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Yn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Yn)&&(await Co(),Yn=!0),Zn()}catch(n){e.innerHTML=`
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
    `}}}async function _o(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Be.connections){let n=await hn("/api/connections");Be.connections=n.connections}jo()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?Io(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:Hs,mountConnections:_o,getState:()=>Be};})();
