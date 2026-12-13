"use strict";(()=>{function j(t,e,n="info"){let i=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",o=window;if(typeof o.showToast=="function"){o.showToast(`${t}: ${e}`,i);return}console.log(`[Toast ${i}] ${t}: ${e}`)}function Kt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let i=document.createElement("dialog");i.id="omnichannel-confirm-dialog",i.className="crm-modal-surface",i.setAttribute("data-style","modern-clean"),i.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let o=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";i.innerHTML=`
      <div style="padding:20px 22px;">
        <h3 style="margin:0 0 8px 0;font-size:16px;font-weight:700;">${t.title}</h3>
        <p style="margin:0 0 18px 0;font-size:13px;line-height:1.5;opacity:0.85;">${t.message}</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="omni-confirm-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.cancelText||"Cancelar"}
          </button>
          <button type="button" id="omni-confirm-ok" style="padding:8px 16px;border-radius:10px;border:none;background:${o};color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.confirmText||"Confirmar"}
          </button>
        </div>
      </div>
    `,document.body.appendChild(i);let a=s=>{try{i.close()}catch{}i.remove(),e(s)};i.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>a(!1)),i.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>a(!0)),i.addEventListener("cancel",s=>{s.preventDefault(),a(!1)}),typeof i.showModal=="function"?i.showModal():a(window.confirm(`${t.title}

${t.message}`))})}var ia={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function k(t,e=16,n=""){let i=ia[t]||ia.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${i}</svg>`}var oa={all:"fa-regular fa-comments",whatsapp:"fa-brands fa-whatsapp",whatsapp2:"fa-brands fa-whatsapp",facebook:"fa-brands fa-facebook-messenger",instagram:"fa-brands fa-instagram",tiktok:"fa-brands fa-tiktok"};function Ze(t,e=18,n=""){return`<i class="${oa[t]||oa.whatsapp} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function ji(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let o=1;o<e.points.length-1;o++){let a=e.points[o],s=e.points[o+1],c=(a.x+s.x)/2,u=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,c,u)}let n=e.points[e.points.length-1],i=e.points[e.points.length-2];t.quadraticCurveTo(i.x,i.y,n.x,n.y),t.stroke(),t.restore()}function Qt(t,e,n,i,o,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,i,o,Math.min(a,Math.min(Math.abs(i),Math.abs(o))/2));return}let s=Math.min(Math.abs(i),Math.abs(o)),c=Math.min(a,s/2);t.beginPath(),t.moveTo(e+c,n),t.lineTo(e+i-c,n),t.quadraticCurveTo(e+i,n,e+i,n+c),t.lineTo(e+i,n+o-c),t.quadraticCurveTo(e+i,n+o,e+i-c,n+o),t.lineTo(e+c,n+o),t.quadraticCurveTo(e,n+o,e,n+o-c),t.lineTo(e,n+c),t.quadraticCurveTo(e,n,e+c,n),t.closePath()}function vn(t){let{imageFile:e,onSend:n,onCancel:i}=t,o=document.createElement("div");o.className="wa-photo-editor-overlay",document.body.appendChild(o);let a=new FileReader;a.onload=()=>{let c=new Image;c.onload=()=>{s(c)},c.src=String(a.result)},a.readAsDataURL(e);function s(c){let u=0,d="#10b981",g=7,f="none",h=[],v=[],b=[],m=null,T=!1,B=!1,H=null,C=0,_=0,r=0,M=0,w=0,R=0,D=36,I=0,U=null,J=0,Q=0,ae=0,be=0;o.innerHTML=`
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((P,W)=>`
                    <button type="button" class="wa-color-swatch ${W===0?"active":""}" style="background-color:${P};" data-color="${P}"></button>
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
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(P=>`
                <button type="button" class="wa-emoji-item" data-emoji="${P}">${P}</button>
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
    `;let A=o.querySelector("#wa-photo-canvas"),x=A.getContext("2d"),ce=o.querySelector("#wa-editor-viewport"),Te=o.querySelector("#wa-stickers-popover"),ge=o.querySelector("#wa-caption-input"),me=o.querySelector("#wa-btn-delete-selected"),N=o.querySelector("#wa-input-modal"),xe=o.querySelector("#wa-input-modal-title"),pe=o.querySelector("#wa-input-modal-text"),_e=o.querySelector("#wa-input-modal-cancel"),V=o.querySelector("#wa-input-modal-confirm"),we=null;function ue(P,W){return new Promise(z=>{xe.textContent=P,pe.value=W,N.style.display="flex",pe.focus(),pe.select(),we=z})}let qe=P=>{N.style.display="none",we&&(we(P),we=null)};_e.addEventListener("click",()=>qe(null)),V.addEventListener("click",()=>qe(pe.value.trim()||null)),pe.addEventListener("keydown",P=>{P.key==="Enter"?(P.preventDefault(),qe(pe.value.trim()||null)):P.key==="Escape"&&qe(null)});function L(){b.push({objects:JSON.parse(JSON.stringify(h)),strokes:JSON.parse(JSON.stringify(v))}),b.length>25&&b.shift()}function F(){let P=u===90||u===270,W=P?c.naturalHeight:c.naturalWidth,z=P?c.naturalWidth:c.naturalHeight,q=Math.min(ce.clientWidth-20,960),K=Math.min(ce.clientHeight-20,680),X=Math.min(q/W,K/z,1);A.width=W,A.height=z,A.style.width=`${Math.round(W*X)}px`,A.style.height=`${Math.round(z*X)}px`,G()}function G(){x.clearRect(0,0,A.width,A.height),x.save(),x.translate(A.width/2,A.height/2),x.rotate(u*Math.PI/180);let P=u===90||u===270,W=P?A.height:A.width,z=P?A.width:A.height;x.drawImage(c,-W/2,-z/2,W,z),x.restore();for(let q of v)ji(x,q);for(let q of h){x.save(),x.translate(q.x+q.width/2,q.y+q.height/2),x.rotate(q.rotation);let K=q.width/2,X=q.height/2;if(q.type==="rect")x.lineWidth=q.strokeWidth||6,x.strokeStyle=q.color,x.strokeRect(-K,-X,q.width,q.height);else if(q.type==="circle")x.beginPath(),x.lineWidth=q.strokeWidth||6,x.strokeStyle=q.color,x.ellipse(0,0,Math.abs(K),Math.abs(X),0,0,Math.PI*2),x.stroke();else if(q.type==="arrow"){let Z=q.strokeWidth||7;x.beginPath(),x.lineWidth=Z,x.strokeStyle=q.color,x.fillStyle=q.color,x.moveTo(-K,0),x.lineTo(K-Z*2.5,0),x.stroke(),x.beginPath(),x.moveTo(K,0),x.lineTo(K-Z*3.5,-Z*2),x.lineTo(K-Z*3.5,Z*2),x.closePath(),x.fill()}else if(q.type==="text")x.font=`bold ${q.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,x.fillStyle=q.color,x.textAlign="center",x.textBaseline="middle",x.shadowColor="rgba(0,0,0,0.85)",x.shadowBlur=Math.round((q.fontSize||36)*.2),x.fillText(q.text||"",0,0);else if(q.type==="emoji")x.font=`${q.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(q.text||"\u2B50",0,0);else if(q.type==="location"){let Z=q.width,re=q.height,Ce=re/2,ye=re/50;x.save(),x.shadowColor="rgba(0, 0, 0, 0.28)",x.shadowBlur=Math.round(14*ye),x.shadowOffsetX=0,x.shadowOffsetY=Math.round(4*ye);let Ie=q.cardStyle==="dark";Ie?x.fillStyle="rgba(15, 23, 42, 0.9)":x.fillStyle="#ffffff",Qt(x,-K,-X,Z,re,Ce),x.fill(),x.restore(),x.strokeStyle=Ie?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",x.lineWidth=Ie?1.5:1,Qt(x,-K,-X,Z,re,Ce),x.stroke();let Ae=ye,He=-K+20*Ae+6*Ae,De=-2*Ae;x.save(),x.translate(He,De),x.scale(Ae,Ae),x.beginPath(),x.ellipse(0,11,4.5,2,0,0,Math.PI*2),x.fillStyle="rgba(0, 0, 0, 0.22)",x.fill(),x.beginPath(),x.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),x.lineTo(0,9.5),x.closePath(),x.fillStyle=q.color&&q.color!=="#ffffff"&&q.color!=="#000000"?q.color:"#ef4444",x.fill(),x.beginPath(),x.arc(0,-3,3,0,Math.PI*2),x.fillStyle="#ffffff",x.fill(),x.restore();let Je=He+17*Ae;x.font=`bold ${q.fontSize||Math.round(20*Ae)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,x.textAlign="left",x.textBaseline="middle",x.fillStyle=Ie?"#ffffff":"#0f172a",x.fillText(q.text||"Lima, Per\xFA",Je,0)}else if(q.type==="clock"){let Z=q.width,re=q.height,Ce=re/2,ye=re/50;x.save(),x.shadowColor="rgba(0, 0, 0, 0.32)",x.shadowBlur=Math.round(14*ye),x.shadowOffsetX=0,x.shadowOffsetY=Math.round(4*ye);let Ie=q.cardStyle!=="white";Ie?x.fillStyle="rgba(15, 23, 42, 0.9)":x.fillStyle="#ffffff",Qt(x,-K,-X,Z,re,Ce),x.fill(),x.restore(),x.strokeStyle=Ie?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",x.lineWidth=Ie?1.5:1,Qt(x,-K,-X,Z,re,Ce),x.stroke();let Ae=-K+20*ye+6*ye,He=0,De=9.8*ye;x.beginPath(),x.arc(Ae,He,De,0,Math.PI*2),x.fillStyle=Ie?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",x.fill(),x.strokeStyle=q.color&&q.color!=="#ffffff"&&q.color!=="#000000"?q.color:Ie?"#38bdf8":"#2563eb",x.lineWidth=2*ye,x.stroke(),x.beginPath(),x.arc(Ae,He,1.8*ye,0,Math.PI*2),x.fillStyle=Ie?"#38bdf8":"#2563eb",x.fill();let Je=(q.text||"12:00").split(":"),Xe=parseInt(Je[0],10)||12,Ge=parseInt(Je[1],10)||0,Fe=(Xe%12+Ge/60)*(Math.PI/6)-Math.PI/2,dt=Ge*(Math.PI/30)-Math.PI/2;x.beginPath(),x.moveTo(Ae,He),x.lineTo(Ae+Math.cos(Fe)*(De*.54),He+Math.sin(Fe)*(De*.54)),x.strokeStyle=Ie?"#ffffff":"#0f172a",x.lineWidth=2.2*ye,x.lineCap="round",x.stroke(),x.beginPath(),x.moveTo(Ae,He),x.lineTo(Ae+Math.cos(dt)*(De*.78),He+Math.sin(dt)*(De*.78)),x.strokeStyle=Ie?"#38bdf8":"#2563eb",x.lineWidth=1.6*ye,x.lineCap="round",x.stroke();let je=Ae+17*ye;x.font=`bold ${q.fontSize||Math.round(24*ye)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,x.textAlign="left",x.textBaseline="middle",x.fillStyle=Ie?"#ffffff":"#0f172a",x.fillText(q.text||"12:00",je,0)}if(m===q.id){let Z=le(),re=10*Z,Ce=Math.max(8*Z,8),ye=26*Z;x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*Z,2),x.setLineDash([6*Z,6*Z]),x.strokeRect(-K-re,-X-re,q.width+re*2,q.height+re*2),x.setLineDash([]);let Ie=[{x:-K-re,y:-X-re},{x:K+re,y:-X-re},{x:-K-re,y:X+re},{x:K+re,y:X+re}];for(let Ae of Ie)x.beginPath(),x.arc(Ae.x,Ae.y,Ce,0,Math.PI*2),x.fillStyle="#10b981",x.fill(),x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*Z,2),x.stroke();x.beginPath(),x.moveTo(0,-X-re),x.lineTo(0,-X-re-ye),x.strokeStyle="#3b82f6",x.lineWidth=Math.max(2*Z,2),x.stroke(),x.beginPath(),x.arc(0,-X-re-ye,Ce,0,Math.PI*2),x.fillStyle="#3b82f6",x.fill(),x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*Z,2),x.stroke()}x.restore()}me&&(me.style.display=m?"inline-flex":"none")}function le(){let P=A.getBoundingClientRect();return P.width?A.width/P.width:1}function ee(P){let W=A.getBoundingClientRect(),z="touches"in P&&P.touches.length>0?P.touches[0].clientX:P.clientX,q="touches"in P&&P.touches.length>0?P.touches[0].clientY:P.clientY,K=A.width/W.width,X=A.height/W.height;return{x:(z-W.left)*K,y:(q-W.top)*X}}function oe(P,W){let z=le(),q=Math.max(30*z,30),K=26*z;for(let X=h.length-1;X>=0;X--){let Z=h[X],re=Z.x+Z.width/2,Ce=Z.y+Z.height/2,ye=P-re,Ie=W-Ce,Ae=Math.cos(-Z.rotation),He=Math.sin(-Z.rotation),De=ye*Ae-Ie*He,Je=ye*He+Ie*Ae,Xe=Z.width/2,Ge=Z.height/2,Fe=10*z;if(m===Z.id){if(Math.hypot(De,Je-(-Ge-Fe-K))<=q)return{hitObject:Z,handle:"rotate"};let dt=[{x:-Xe-Fe,y:-Ge-Fe},{x:Xe+Fe,y:-Ge-Fe},{x:-Xe-Fe,y:Ge+Fe},{x:Xe+Fe,y:Ge+Fe}];for(let je of dt)if(Math.hypot(De-je.x,Je-je.y)<=q)return{hitObject:Z,handle:"scale"}}if(Math.abs(De)<=Xe+Fe+15*z&&Math.abs(Je)<=Ge+Fe+15*z)return{hitObject:Z,handle:null}}return{hitObject:null,handle:null}}let he=P=>{let{x:W,y:z}=ee(P);if(J=W,Q=z,ae=W,be=z,f==="pencil"){L();let X=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720));U={color:d,width:Math.round(g*X),points:[{x:W,y:z}]},v.push(U),G(),P.cancelable&&P.preventDefault();return}let{hitObject:q,handle:K}=oe(W,z);q?(m=q.id,C=W,_=z,r=q.x,M=q.y,w=q.width,R=q.height,D=q.fontSize||36,I=q.rotation||0,K==="scale"||K==="rotate"?(B=!0,H=K):T=!0,G(),P.cancelable&&P.preventDefault()):(m=null,G())},Re=P=>{let{x:W,y:z}=ee(P);if(ae=W,be=z,f==="pencil"&&U){let q=U.points[U.points.length-1];(!q||Math.hypot(W-q.x,z-q.y)>=2)&&(U.points.push({x:W,y:z}),G()),P.cancelable&&P.preventDefault();return}if(T&&m){let q=h.find(K=>K.id===m);q&&(q.x=r+(W-C),q.y=M+(z-_),G()),P.cancelable&&P.preventDefault();return}if(B&&m&&H){let q=h.find(K=>K.id===m);if(q){let K=r+w/2,X=M+R/2;if(H==="scale"){let Z=Math.hypot(W-K,z-X),re=Math.max(20,Math.hypot(C-K,_-X)),Ce=Z/re,ye=Math.max(28,Math.round(w*Ce)),Ie=Math.max(28,Math.round(R*Ce));q.x=K-ye/2,q.y=X-Ie/2,q.width=ye,q.height=Ie,D&&(q.fontSize=Math.max(14,Math.round(D*Ce)))}else if(H==="rotate"){let Z=Math.atan2(z-X,W-K),re=Math.atan2(_-X,C-K);q.rotation=I+(Z-re)}G()}P.cancelable&&P.preventDefault()}},Ve=()=>{let P=Math.hypot(J-ae,Q-be);if(m&&!B&&!U&&P<8){let W=h.find(z=>z.id===m);W&&(W.type==="location"||W.type==="clock")&&(L(),W.cardStyle=W.cardStyle==="white"?"dark":"white",G())}f==="pencil"&&U&&(U=null),(T||B)&&L(),T=!1,B=!1,H=null};A.addEventListener("mousedown",he),window.addEventListener("mousemove",Re),window.addEventListener("mouseup",Ve),A.addEventListener("touchstart",he,{passive:!1}),window.addEventListener("touchmove",Re,{passive:!1}),window.addEventListener("touchend",Ve,{passive:!1}),o.querySelectorAll(".wa-color-swatch").forEach(P=>{P.addEventListener("click",()=>{if(o.querySelectorAll(".wa-color-swatch").forEach(W=>W.classList.remove("active")),P.classList.add("active"),d=P.getAttribute("data-color")||"#10b981",m){let W=h.find(z=>z.id===m);W&&(L(),W.color=d,G())}})}),o.querySelectorAll(".wa-stroke-btn").forEach(P=>{P.addEventListener("click",()=>{if(o.querySelectorAll(".wa-stroke-btn").forEach(W=>W.classList.remove("active")),P.classList.add("active"),g=Number(P.getAttribute("data-width"))||7,m){let W=h.find(z=>z.id===m);if(W){L();let z=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720));W.strokeWidth=Math.round(g*z),G()}}})}),me.addEventListener("click",()=>{if(m){L();let P=h.findIndex(W=>W.id===m);P!==-1&&h.splice(P,1),m=null,G()}}),window.addEventListener("keydown",P=>{if((P.key==="Delete"||P.key==="Backspace")&&m){let W=document.activeElement;if(W===ge||W===pe)return;L();let z=h.findIndex(q=>q.id===m);z!==-1&&h.splice(z,1),m=null,G()}}),o.querySelectorAll(".wa-tool-pill[data-tool]").forEach(P=>{P.addEventListener("click",async()=>{let W=P.getAttribute("data-tool");if(W==="emoji"){Te.style.display=Te.style.display==="none"?"block":"none";return}if(Te.style.display="none",W==="pencil"){f=f==="pencil"?"none":"pencil",o.querySelectorAll(".wa-tool-pill").forEach(X=>X.classList.remove("active")),f==="pencil"&&P.classList.add("active");return}f="none",o.querySelectorAll(".wa-tool-pill").forEach(X=>X.classList.remove("active"));let z=Math.max(1,Math.max(A.width,A.height)/750),q=A.width/2,K=A.height/2;if(W==="arrow"){L();let X=Math.round(180*z),Z=Math.round(50*z),re={id:`arrow_${Date.now()}`,type:"arrow",x:q-X/2,y:K-Z/2,width:X,height:Z,rotation:0,color:d,strokeWidth:Math.round(g*z)};h.push(re),m=re.id,G()}else if(W==="rect"){L();let X=Math.round(180*z),Z={id:`rect_${Date.now()}`,type:"rect",x:q-X/2,y:K-X/2,width:X,height:X,rotation:0,color:d,strokeWidth:Math.round(g*z)};h.push(Z),m=Z.id,G()}else if(W==="circle"){L();let X=Math.round(180*z),Z={id:`circle_${Date.now()}`,type:"circle",x:q-X/2,y:K-X/2,width:X,height:X,rotation:0,color:d,strokeWidth:Math.round(g*z)};h.push(Z),m=Z.id,G()}else if(W==="text"){let X=await ue("Escriba el texto para la foto:","Texto corporativo");if(X){L();let Z=Math.round(38*z),re=Math.round(Math.max(200,X.length*24)*z),Ce=Math.round(60*z),ye={id:`text_${Date.now()}`,type:"text",text:X,x:q-re/2,y:K-Ce/2,width:re,height:Ce,rotation:0,color:d,fontSize:Z};h.push(ye),m=ye.id,G()}}})}),o.querySelectorAll(".wa-emoji-item").forEach(P=>{P.addEventListener("click",()=>{let W=P.getAttribute("data-emoji")||"\u2B50";Te.style.display="none",L();let z=Math.max(1,Math.max(A.width,A.height)/750),q=Math.round(100*z),K={id:`emoji_${Date.now()}`,type:"emoji",text:W,x:A.width/2-q/2,y:A.height/2-q/2,width:q,height:q,rotation:0,color:d,fontSize:Math.round(64*z)};h.push(K),m=K.id,G()})}),o.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let P=await ue("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";L();let W=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720)),z=Math.round(18*W);x.font=`bold ${z}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let q=x.measureText(P),K=Math.round(q.width+68*W),X=Math.round(48*W),Z={id:`loc_${Date.now()}`,type:"location",text:P,x:A.width/2-K/2,y:A.height/2-X/2,width:K,height:X,rotation:0,color:d==="#ffffff"?"#ef4444":d,fontSize:z,cardStyle:"white"};h.push(Z),m=Z.id,G()}),o.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let P=new Date,W=`${String(P.getHours()).padStart(2,"0")}:${String(P.getMinutes()).padStart(2,"0")}`;L();let z=Math.max(1,Math.sqrt(Math.max(A.width,A.height)/720)),q=Math.round(22*z);x.font=`bold ${q}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let K=x.measureText(W),X=Math.round(K.width+68*z),Z=Math.round(48*z),re={id:`clock_${Date.now()}`,type:"clock",text:W,x:A.width/2-X/2,y:A.height/2-Z/2,width:X,height:Z,rotation:0,color:d==="#ffffff"?"#38bdf8":d,fontSize:q,cardStyle:"dark"};h.push(re),m=re.id,G()}),o.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{u=(u+90)%360,F()}),o.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(b.length>0){let P=b.pop();h.length=0,h.push(...P.objects),v.length=0,v.push(...P.strokes),m=null,G()}}),o.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Le(),i&&i()});let Ee=()=>{m=null,G();let P=1440,W=A;if(A.width>P||A.height>P){let Z=Math.min(P/A.width,P/A.height),re=document.createElement("canvas");re.width=Math.max(1,Math.round(A.width*Z)),re.height=Math.max(1,Math.round(A.height*Z));let Ce=re.getContext("2d");Ce&&(Ce.imageSmoothingEnabled=!0,Ce.imageSmoothingQuality="high",Ce.drawImage(A,0,0,re.width,re.height),W=re)}let z=W.toDataURL("image/webp",.8),q="webp";z.startsWith("data:image/webp")||(z=W.toDataURL("image/jpeg",.8),q="jpg");let K=ge.value.trim(),X=e.name.replace(/\.[^/.]+$/,"")+`-opt.${q}`;Le(),n({dataUrl:z,filename:X,caption:K})};o.querySelector("#wa-btn-send")?.addEventListener("click",Ee),ge.addEventListener("keydown",P=>{P.key==="Enter"&&(P.preventDefault(),Ee())});function Le(){A.removeEventListener("mousedown",he),window.removeEventListener("mousemove",Re),window.removeEventListener("mouseup",Ve),A.removeEventListener("touchstart",he),window.removeEventListener("touchmove",Re),window.removeEventListener("touchend",Ve),o.remove()}F(),window.addEventListener("resize",F,{once:!0}),ge.focus()}}function Me(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var _i=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function sa(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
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
  `,document.body.appendChild(n);let i=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",i),n.addEventListener("click",_=>{_.target===n&&i()});let o="config",a=null,s=!1,c=0,u=[],d=[],g="",f=null,h=()=>{n.querySelectorAll(".bot-tab-btn").forEach(_=>{_.classList.toggle("active",_.dataset.tab===o)})},v=async()=>{let _=await t("/api/bot/settings");a=_.settings,s=!!_.aiConfigured,c=Number(_.tokensUsedToday||0);let r=n.querySelector("#bot-studio-subtitle");r&&(r.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${c.toLocaleString()}`);let M=n.querySelector("#bot-studio-badges");M&&(M.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},b=async()=>{a||await v();let _=a,r=_.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},M=n.querySelector("#bot-studio-body");M.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${_.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${_.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${Me(_.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(_.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(_.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(_.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(w=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${w}" ${(_.channels||[]).includes(w)?"checked":""} /> ${w.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Me(_.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${_i.map(w=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${w.id}" ${(r.days||[]).includes(w.id)?"checked":""} /> ${w.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${Me(r.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${Me(r.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${Me(r.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Me(_.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Me((_.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,M.querySelector("#bot-config-form")?.addEventListener("submit",async w=>{w.preventDefault();let R=Array.from(M.querySelectorAll('input[name="bot-channels"]:checked')).map(Q=>Q.value),D=Array.from(M.querySelectorAll('input[name="bot-days"]:checked')).map(Q=>Number(Q.value)),I={enabled:M.querySelector("#bot-enabled").checked,aiEnabled:M.querySelector("#bot-ai-enabled").checked,botName:M.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(M.querySelector("#bot-pause-min").value||30),debounceMs:Number(M.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(M.querySelector("#bot-rate-limit").value||20),channels:R,personaPrompt:M.querySelector("#bot-persona").value,outOfHoursMessage:M.querySelector("#bot-ooh-msg").value,handoffKeywords:M.querySelector("#bot-handoff-kw").value.split(",").map(Q=>Q.trim()).filter(Boolean),businessHours:{days:D,start:M.querySelector("#bot-bh-start").value||"08:00",end:M.querySelector("#bot-bh-end").value||"20:00",timezone:M.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:r.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(I)})).settings;let J=M.querySelector("#bot-config-msg");J&&(J.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},m=async()=>{u=(await t("/api/bot/kb/articles")).articles||[];let r=n.querySelector("#bot-studio-body");r.innerHTML=`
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
          ${u.map(M=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Me(M.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Me(M.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${M.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Me(M.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,r.querySelector("#kb-new-form")?.addEventListener("submit",async M=>{M.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:r.querySelector("#kb-new-title").value,category:r.querySelector("#kb-new-category").value,content:r.querySelector("#kb-new-content").value,keywords:r.querySelector("#kb-new-keywords").value})}),await m()}),r.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let M=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${M.articles} art\xEDculos, ${M.chunks} fragmentos.`)}),r.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let M=r.querySelector("#kb-search-input").value.trim();if(!M)return;let w=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:M})}),R=r.querySelector("#kb-search-results");R.style.display="block",R.innerHTML=(w.hits||[]).length?w.hits.map(D=>`<div style="margin-bottom:0.4rem;"><strong>${Me(D.title)}</strong> (${D.score}): ${Me(D.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),r.querySelectorAll(".btn-kb-del").forEach(M=>{M.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${M.dataset.id}`,{method:"DELETE"}),await m()})})},T=async()=>{let[_,r]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),M=_.claims||[],w=r.tickets||[],R=n.querySelector("#bot-studio-body");R.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${M.length})</h4>
          ${M.length===0?`<div class="bot-empty-state">${k("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${M.map(D=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${D.id} \xB7 ${Me(D.customer_name)}</strong> (${Me(String(D.method||"").toUpperCase())}) \u2014 <strong>${Number(D.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Me(D.operation_code||"-")} \xB7 Estado: <strong>${Me(D.status)}</strong></div>
                      </div>
                      ${D.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${D.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${D.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Me(D.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${w.length})</h4>
          ${w.length===0?`<div class="bot-empty-state">${k("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${w.map(D=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${D.id} \xB7 ${Me(D.subject)}</strong> (${Me(D.customer_name)})
                        <div class="bot-studio-subtitle">${Me(D.category)} \xB7 Estado: <strong>${Me(D.status)}</strong></div>
                      </div>
                      ${D.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${D.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,R.querySelectorAll(".btn-claim-act").forEach(D=>{D.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${D.dataset.id}`,{method:"PUT",body:JSON.stringify({status:D.dataset.status})}),await T()})}),R.querySelectorAll(".btn-ticket-resolve").forEach(D=>{D.addEventListener("click",async()=>{await t(`/api/bot/tickets/${D.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await T()})})},B=()=>{let _=n.querySelector("#bot-studio-body");_.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${d.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':d.map(r=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${r.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Me(r.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,_.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{d=[],g="",f=null,B()}),_.querySelector("#sim-form")?.addEventListener("submit",async r=>{r.preventDefault();let M=_.querySelector("#sim-input"),w=_.querySelector("#sim-phone").value.trim(),R=M.value.trim();if(!R)return;M.value="";let D=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:R,phone:w,customerId:f,pendingFlow:g,history:d})});d.push({senderType:"contact",body:R});let I=D.decision||{},U=I.handoff?`[Traspaso a humano: ${I.reason||""}]`:I.text||"(sin respuesta)";d.push({senderType:"bot",body:U}),g=D.nextPendingFlow||"",f=D.nextCustomerId??f,B();let J=n.querySelector("#sim-trace");J&&(J.textContent=`Ruta: ${I.path} \xB7 Intenci\xF3n: ${I.intent} \xB7 Herramientas: ${(I.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${I.tokens||0} \xB7 Latencia: ${D.latencyMs}ms`)})},H=async()=>{let r=(await t("/api/bot/runs?limit=30")).runs||[],M=n.querySelector("#bot-studio-body");M.innerHTML=r.length?`<div style="display:grid;gap:0.5rem;">${r.map(w=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${w.conversation_id??"-"} \xB7 ${Me(w.path)} (${Me(w.intent)})</strong>
                <span class="bot-studio-subtitle">${w.tokens||0} tok \xB7 ${w.latency_ms||0}ms</span>
              </div>
              ${w.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Me(w.reply_text.slice(0,180))}</div>`:""}
              ${w.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Me(w.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${k("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},C=async _=>{o=_,h(),_==="config"?await b():_==="kb"?await m():_==="ops"?await T():_==="sim"?B():await H()};n.querySelectorAll(".bot-tab-btn").forEach(_=>{_.addEventListener("click",()=>{C(_.dataset.tab)})}),await v(),await C("config")}function te(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function Se(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",i={"Content-Type":"application/json",...e.headers};n&&!i.Authorization&&(i.Authorization=`Bearer ${n}`);let o=await fetch(t,{credentials:"include",...e,headers:i}),a=await o.json().catch(()=>({}));if(!o.ok)throw new Error(a?.error||a?.message||`HTTP ${o.status}`);return a}function ra(t,e){let n=e?"":"disabled",i=!!t.octuvia_enabled,o=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(b,m)=>{let T=a.filter(H=>H.platform===b),B=[`<option value="">\u2014 Seleccionar cuenta ${b} \u2014</option>`,...T.map(H=>`<option value="${te(H.id)}" ${H.id===m?"selected":""}>${te(H.display_name||H.name||H.phone_number||H.username||H.id)} (${te(H.status||"active")})</option>`)];return m&&!T.some(H=>H.id===m)&&B.push(`<option value="${te(m)}" selected>${te(m)}</option>`),B.join("")},c=t.octuvia_whatsapp_account_id||"",u=t.octuvia_facebook_account_id||"",d=t.octuvia_instagram_account_id||"",g=a.filter(b=>b.platform==="whatsapp"),f=a.find(b=>b.id===u),h=a.find(b=>b.id===d),v=g.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${g.map(b=>{let m=b.id===c,T=b.display_name||b.name||b.phone_number||b.id,B=b.phone_number&&b.phone_number!==T?b.phone_number:"",H=b.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${m?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${H?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${te(T)}</span>
                    ${m?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${te(B||b.id)}${b.quality_rating?` \xB7 ${te(b.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${te(b.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${te(b.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <span class="micro-perm-pill ${i?"on":"off"}">
            <span class="status-dot"></span>
            <span>${i?"Octuvia Activo":"Inactivo"}</span>
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-open-octuvia-hub">
            <span>Abrir Hub Octuvia</span>
          </button>
        </div>
      </div>

      <div style="margin-bottom:0.95rem;padding:0.75rem 0.9rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.88rem;font-weight:600;cursor:pointer;margin:0;">
          <input type="checkbox" id="octuvia-enabled-toggle" switch ${i?"checked":""} ${n} />
          <span>Activar Octuvia como motor principal de mensajer\xEDa omnicanal</span>
        </label>
        <span style="font-size:0.76rem;color:var(--text-muted);">Cuentas sincronizadas: <strong>${a.length}</strong></span>
      </div>

      <div class="config-grid-3" style="gap:0.85rem;">
        <div class="form-group">
          <label class="form-label" for="octuvia-api-key">Secret API Key (Bearer octuvia_live_\u2026) *</label>
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${te(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${te(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${te(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${te(o)}</code>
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
            <span class="micro-perm-pill ${c||g.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${g.length>1?`${g.length} l\xEDneas`:c||g.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${v}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",c)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${te(c)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${te(f?.display_name||f?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${u?"on":"off"}">
              <span class="status-dot"></span>
              <span>${u?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${s("facebook",u)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${te(u)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${te(h?.username||h?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${d?"on":"off"}">
              <span class="status-dot"></span>
              <span>${d?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${s("instagram",d)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${te(d)}" ${n} />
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
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${te(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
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
  `}function ca(t){let e=document.getElementById("octuvia-status-feedback"),n=(b,m="info")=>{e&&(e.textContent=b,e.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(b,m)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let b=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(b),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${b}`,"info")}});let i=(b,m)=>{let T=document.getElementById(b),B=document.getElementById(m);T?.addEventListener("change",()=>{B&&T.value&&(B.value=T.value)})};i("octuvia-wa-account","octuvia-wa-account-manual"),i("octuvia-fb-account","octuvia-fb-account-manual"),i("octuvia-ig-account","octuvia-ig-account-manual");let o=(b,m)=>document.getElementById(m)?.value?.trim()||document.getElementById(b)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let b={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:o("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:o("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:o("octuvia-ig-account","octuvia-ig-account-manual")};await Se("/api/octuvia/config",{method:"PUT",body:JSON.stringify(b)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(b){n(`Error guardando Octuvia: ${b.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let b=await Se("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${b.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(b){n(`Error de conexi\xF3n: ${b.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let b=await Se("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${b.accounts?.length||0} cuentas, ${b.syncedConversations||0} conversaciones, ${b.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(b){n(`Error al sincronizar: ${b.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let b=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let m=await Se("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:b,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${m.id||"ok"}) en ${b}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(b){n(`Error registrando webhook: ${b.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let m=(await Se("/api/octuvia/webhook-endpoints"))?.data||[],T=m.find(B=>String(B.url||"").includes(window.location.host))||m[0];if(!T?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await Se(`/api/octuvia/webhook-endpoints/${encodeURIComponent(T.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${T.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(b){n(`Error probando webhook: ${b.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(b=>{b.addEventListener("click",async()=>{let m=b.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${m}...`);let T=m==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,B=await Se("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:m,...T?{onboarding:T}:{}})});B?.url?(window.open(B.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${m} (${B.id||""}).`,"success")):n(`Connect link creado (${B.id||"ok"}).`,"success")}catch(T){n(`Error creando connect link: ${T.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(b=>{b.addEventListener("click",async()=>{let m=b.dataset.channel||"",T=m==="facebook"?o("octuvia-fb-account","octuvia-fb-account-manual"):m==="instagram"?o("octuvia-ig-account","octuvia-ig-account-manual"):o("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${m||"Octuvia"}...`);let B=await Se("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...T?{accountId:T}:{}})});n(`Sincronizado (${m}): ${B.syncedConversations||0} conversaciones, ${B.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(B){n(`Error sincronizando ${m}: ${B.message}`,"error")}})});let a=async b=>{if(!b){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await Se(`/api/octuvia/accounts/${encodeURIComponent(b)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(m){n(`Error al reconectar: ${m.message}`,"error")}},s=async b=>{if(!b){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let m=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),T=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),B=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(m||T)&&await Se(`/api/octuvia/accounts/${encodeURIComponent(b)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...m?{about:m}:{},...T?{description:T}:{}})}),B&&await Se(`/api/octuvia/accounts/${encodeURIComponent(b)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:B})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(H){n(`Error actualizando perfil WA: ${H.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let b=window.prompt("WhatsApp Business Account ID (waba_id):");if(!b)return;let m=window.prompt("Phone Number ID (phone_number_id):");if(!m)return;let T=window.prompt("System User Access Token (access_token):");if(!T)return;let B=window.prompt("Meta App Secret (app_secret):");if(!B)return;let H=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await Se("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:b,phone_number_id:m,access_token:T,app_secret:B,name:H})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(C){n(`Error conectando credenciales: ${C.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(o("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(o("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(b=>{b.addEventListener("click",()=>{a(b.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(b=>{b.addEventListener("click",()=>{s(b.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Yt()});let c=document.getElementById("vps-storage-feedback"),u=(b,m="info")=>{c&&(c.textContent=b,c.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(b,m)},d=async()=>{if(document.getElementById("vps-media-storage-card"))try{let b=await Se("/api/media/storage/stats"),m=b?.stats,T=b?.settings;if(m){let B=document.getElementById("vps-storage-summary-pill");B&&(B.innerHTML=`<span class="status-dot"></span><span>${m.totalFiles} archivos \xB7 ${m.totalMB} MB en VPS</span>`);let H=R=>R?`${R.count} (${R.mb} MB)`:"0 (0 MB)",C=document.getElementById("vps-stat-image"),_=document.getElementById("vps-stat-video"),r=document.getElementById("vps-stat-audio"),M=document.getElementById("vps-stat-document"),w=document.getElementById("vps-stat-other");if(C&&(C.textContent=H(m.byType?.image)),_&&(_.textContent=H(m.byType?.video)),r&&(r.textContent=H(m.byType?.audio)),M&&(M.textContent=H(m.byType?.document)),w){let R=m.byType?.sticker||{count:0,mb:0},D=m.byType?.other||{count:0,mb:0};w.textContent=`${R.count+D.count} (${Number((R.mb+D.mb).toFixed(2))} MB)`}}if(T){let B=document.getElementById("vps-media-enabled"),H=document.getElementById("vps-media-compress"),C=document.getElementById("vps-media-public-url"),_=document.getElementById("vps-auto-cleanup-enabled"),r=document.getElementById("vps-auto-cleanup-days");B&&(B.checked=T.vpsStorageEnabled!==!1),H&&(H.checked=T.compressEnabled!==!1),C&&(C.value=T.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),_&&(_.checked=!!T.autoCleanupEnabled),r&&T.autoCleanupDays&&(r.value=String(T.autoCleanupDays));let M=new Set(T.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(w=>{let R=w;R.checked=M.has(R.value)})}}catch{let b=document.getElementById("vps-storage-summary-pill");b&&(b.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};d(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{u("Guardando ajustes de almacenamiento VPS...");let b=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(T=>{let B=T;B.checked&&b.push(B.value)});let m={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:b};await Se("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(m)}),u("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await d()}catch(b){u(`Error guardando ajustes VPS: ${b.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let b=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),m=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(B=>{let H=B;H.checked&&m.push(H.value)}),m.length===0){u("Selecciona al menos un tipo de archivo para limpiar.","error");return}let T=b===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${b} d\xEDas`;if(window.confirm(`\xBFEliminar ${T} (${m.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{u("Eliminando archivos antiguos del VPS...");let B=await Se("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:b,types:m})});u(`Limpieza completada: ${B.deletedFiles||0} archivo(s) eliminado(s), ${B.freedMB||0} MB liberados.`,"success"),await d()}catch(B){u(`Error en limpieza manual: ${B.message}`,"error")}});let g=document.getElementById("smartolt-feedback"),f=(b,m="info")=>{g&&(g.textContent=b,g.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(b,m)},h=b=>{let m=document.getElementById("smartolt-olts-list");if(m){if(!Array.isArray(b)||b.length===0){m.style.display="none";return}m.style.display="flex",m.innerHTML=b.map(T=>`
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid var(--widget-border);background:var(--surface-subtle,rgba(148,163,184,0.08));font-size:0.76rem;font-weight:600;">
          <span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>
          <span>${te(T.name)}</span>
          ${T.ip?`<span style="font-weight:400;color:var(--text-muted);">${te(T.ip)}</span>`:""}
          ${T.env_temp?`<span style="color:#f59e0b;">${te(T.env_temp)}</span>`:""}
        </span>
      `).join("")}},v=async()=>{if(document.getElementById("smartolt-config-card"))try{let m=(await Se("/api/smartolt/config"))?.config;if(!m)return;let T=document.getElementById("smartolt-enabled-toggle"),B=document.getElementById("smartolt-subdomain"),H=document.getElementById("smartolt-api-key"),C=document.getElementById("smartolt-status-pill");if(T&&(T.checked=!!m.enabled),B&&(B.value=m.subdomain||""),H&&m.apiKeyMasked&&(H.placeholder=m.apiKeyMasked),C){let _=!!(m.enabled&&m.subdomain&&m.hasApiKey);C.className=`micro-perm-pill ${_?"on":"off"}`,C.innerHTML=`<span class="status-dot"></span><span>${_?"SmartOLT Activo":"Sin configurar"}</span>`}m.enabled&&m.subdomain&&m.hasApiKey&&Se("/api/smartolt/olts").then(_=>h(_?.olts||[])).catch(()=>{})}catch{}};v(),document.getElementById("btn-smartolt-save")?.addEventListener("click",async()=>{try{f("Guardando configuraci\xF3n de SmartOLT...");let b={enabled:document.getElementById("smartolt-enabled-toggle")?.checked,subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""};await Se("/api/smartolt/config",{method:"PUT",body:JSON.stringify(b)}),f("Configuraci\xF3n de SmartOLT guardada correctamente.","success"),await v()}catch(b){f(`Error guardando SmartOLT: ${b.message}`,"error")}}),document.getElementById("btn-smartolt-test")?.addEventListener("click",async()=>{try{f("Probando conexi\xF3n con SmartOLT API...");let b=await Se("/api/smartolt/test",{method:"POST",body:JSON.stringify({subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""})});h(b?.olts||[]),f(`Conexi\xF3n exitosa: ${b.count||0} OLT(s) detectada(s) en SmartOLT.`,"success")}catch(b){f(`Error de conexi\xF3n SmartOLT: ${b.message}`,"error")}})}function Xt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",i=document.createElement("div");i.id="octuvia-rich-modal",i.className="apple-modal-overlay",i.innerHTML=`
    <div class="apple-modal-card" role="dialog" aria-modal="true" aria-label="Mensaje Avanzado">
      <div class="apple-modal-header">
        <div class="apple-modal-head-left">
          <span class="apple-modal-ico"><i class="ri-sparkling-2-line"></i></span>
          <div>
            <h3 class="apple-modal-title">Mensaje Avanzado</h3>
            <p class="apple-modal-sub">${te(t.contact_name)} \xB7 ${te(t.contact_handle)} \xB7 <strong>${te(t.channel.toUpperCase())}</strong></p>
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
  `,document.body.appendChild(i),i.querySelector("#btn-oct-loc-gps")?.addEventListener("click",()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(c=>{let u=i.querySelector("#oct-loc-lat"),d=i.querySelector("#oct-loc-lng");u&&(u.value=c.coords.latitude.toFixed(6)),d&&(d.value=c.coords.longitude.toFixed(6))})});let o="interactive",a=()=>i.remove();i.querySelector("#oct-rich-close")?.addEventListener("click",a),i.querySelector("#oct-rich-cancel")?.addEventListener("click",a),i.addEventListener("click",c=>{c.target===i&&a()});let s=async()=>{let c=i.querySelector("#oct-tpl-select");if(c)try{let u=await Se("/api/octuvia/config"),d=t.octuvia_account_id||u?.config?.whatsappAccountId||"";if(!d){c.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let f=(await Se(`/api/octuvia/accounts/${encodeURIComponent(d)}/templates`))?.data||[];if(!f.length){c.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}c.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+f.map(h=>`<option value="${te(h.id)}" data-name="${te(h.name)}" data-lang="${te(h.language)}">${te(h.name)} (${te(h.language)} \xB7 ${te(h.status||"")})</option>`).join("")}catch{c.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};i.querySelector("#oct-tpl-reload")?.addEventListener("click",s),i.querySelectorAll(".js-oct-rich-tab").forEach(c=>{c.addEventListener("click",()=>{o=c.dataset.tab||"interactive",i.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.classList.toggle("is-active",u===c)}),["interactive","template","location","contacts"].forEach(u=>{let d=i.querySelector(`#oct-rich-pane-${u}`);d&&(d.style.display=u===o?"block":"none")}),o==="template"&&s()})}),i.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let c=i.querySelector("#oct-rich-error");c.textContent="";try{let u={};if(o==="interactive"){let d=i.querySelector("#oct-int-type").value,g=i.querySelector("#oct-int-body").value.trim(),h=i.querySelector("#oct-int-items").value.split(`
`).map(v=>v.trim()).filter(Boolean).map((v,b)=>{let[m,T]=v.split("|").map(B=>B.trim());return{title:m||`Opci\xF3n ${b+1}`,val:T||`OPT_${b+1}`}});if(u.message_type="interactive",u.body=g,d==="quick_replies")u.interactive={type:"quick_replies",body:g||"Elige una opci\xF3n:",quick_replies:h.map(v=>({title:v.title.slice(0,20),payload:v.val}))};else if(d==="button_template")u.interactive={type:"button_template",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(v=>/^https?:\/\//i.test(v.val)?{type:"web_url",title:v.title.slice(0,20),url:v.val}:{type:"postback",title:v.title.slice(0,20),payload:v.val})};else if(d==="generic_template")u.interactive={type:"generic_template",cards:h.slice(0,10).map(v=>({title:v.title,subtitle:g||void 0,buttons:[/^https?:\/\//i.test(v.val)?{type:"web_url",title:"Abrir",url:v.val}:{type:"postback",title:"Seleccionar",payload:v.val}]}))};else if(d==="cta_url"){let v=h[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};u.interactive={type:"cta_url",body:g||"Visita el enlace:",display_text:v.title,url:v.val}}else d==="list"?u.interactive={type:"list",body:g||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:h.slice(0,10).map(v=>({id:v.val,title:v.title.slice(0,24)}))}]}:u.interactive={type:"buttons",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(v=>({id:v.val,title:v.title.slice(0,20)}))}}else if(o==="template"){let d=i.querySelector("#oct-tpl-select").value,g=i.querySelector("#oct-tpl-name").value.trim(),f=i.querySelector("#oct-tpl-lang").value.trim()||"es",h=i.querySelector("#oct-tpl-params").value.split(`
`).map(v=>v.trim()).filter(Boolean);if(!d&&!g){c.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}u.message_type="template",u.template=d?{id:d,body_parameters:h}:{name:g,language:f,body_parameters:h}}else if(o==="location"){let d=Number(i.querySelector("#oct-loc-lat").value),g=Number(i.querySelector("#oct-loc-lng").value);if(!Number.isFinite(d)||!Number.isFinite(g)){c.textContent="Ingresa latitud y longitud v\xE1lidas.";return}u.message_type="location",u.location={latitude:d,longitude:g,name:i.querySelector("#oct-loc-name").value.trim()||void 0,address:i.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(o==="contacts"){let d=i.querySelector("#oct-ctc-name").value.trim(),g=i.querySelector("#oct-ctc-phone").value.trim();if(!d||!g){c.textContent="Nombre y tel\xE9fono son obligatorios.";return}let f=i.querySelector("#oct-ctc-email").value.trim(),h=i.querySelector("#oct-ctc-org").value.trim();u.message_type="contacts",u.contacts=[{name:{formatted_name:d,first_name:d.split(" ")[0]},phones:[{phone:g,type:"WORK"}],...f?{emails:[{email:f,type:"WORK"}]}:{},...h?{org:{company:h}}:{}}]}await Se(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(u)}),a(),await e()}catch(u){c.textContent=u.message||"Error al enviar mensaje"}})}function Yt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",i=>{i.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async i=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(i==="comments"){let a=(await Se("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${te(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${te(s.platform||"")} \xB7 ${te(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${te(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${te(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${te(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${te(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${te(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${te(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,u=s.dataset.act;try{if(u==="reply"||u==="private"){let d=window.prompt(u==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!d)return;await Se(`/api/octuvia/comments/${encodeURIComponent(c)}/${u==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:d})})}else u==="delete"?await Se(`/api/octuvia/comments/${encodeURIComponent(c)}`,{method:"DELETE"}):await Se(`/api/octuvia/comments/${encodeURIComponent(c)}/${u}`,{method:"POST"});n("comments")}catch(d){window.alert(d.message)}})})}else if(i==="mentions"){let a=(await Se("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${te(s.author?.username||s.author?.name||s.id)}</strong> (${te(s.platform||"")})
                  <p style="margin:0.35rem 0;">${te(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${te(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,u=window.prompt("Respuesta a la menci\xF3n:");u&&await Se(`/api/octuvia/mentions/${encodeURIComponent(c)}/replies`,{method:"POST",body:JSON.stringify({text:u})}).catch(d=>window.alert(d.message))})})}else if(i==="leads"){let a=(await Se("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${te(s.id)}</strong> \xB7 Form: ${te(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${te(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(i==="conversions"){let a=(await Se("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${te(s.event_name||s.id)}</strong> \u2014 Estado: ${te(s.status||"")} \xB7 Valor: ${te(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(i==="events"){let a=(await Se("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${te(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${te(s.platform||"")} \xB7 ${te(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(i==="diagnostics"){let a=(await Se("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${te(s.method||"")} ${te(s.path||"")}</strong> \xB7 HTTP ${te(s.status_code||s.status||"")} \xB7 <code>${te(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(o){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${te(o.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.classList.toggle("btn-primary",o===i),o.classList.toggle("btn-secondary",o!==i)}),n(i.dataset.tab||"comments")})}),n("comments")}function la(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function da(t,e=.992){return t/1e3*e/(1-e)}function ua(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function pa(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let i=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},o=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",i),document.addEventListener("keydown",o)}function ma(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,i=0,o=0,a=0,s=0,c=0,u=!1,d=!1,g=(h=!0)=>{e.style.transition=h?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",h=>{if(window.innerWidth>960||h.touches.length!==1)return;let v=h.touches[0];v.clientX>34||(n=!0,u=!1,d=!1,i=v.clientX,o=v.clientY,a=i,s=performance.now(),c=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",h=>{if(!n||h.touches.length!==1)return;let v=h.touches[0],b=v.clientX-i,m=v.clientY-o;if(!u){if(Math.abs(m)>Math.abs(b)&&Math.abs(m)>10){n=!1,g(!1);return}if(b>10&&Math.abs(b)>Math.abs(m)*1.2)u=!0,e.classList.add("is-edge-dragging");else return}let T=performance.now(),B=Math.max(1,T-s);c=(v.clientX-a)/B*1e3,a=v.clientX,s=T;let H=Math.max(0,b),C=Math.max(280,e.clientWidth||window.innerWidth),_=H>C*.85?C*.85+la(H-C*.85,C):H;!d&&_>C*.28&&(d=!0,ua()),e.style.transform=`translate3d(${_}px, 0, 0)`},{passive:!0});let f=()=>{if(!n)return;if(n=!1,!u){g(!1);return}let h=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-i)+da(c,.99)>h*.34||c>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${h}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{g(!1),t()},210)):g(!0)};e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,g(!0)},{passive:!0})}function ga(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,i=0,o=0,a=0,s=0;e.addEventListener("touchstart",u=>{if(u.touches.length!==1)return;let d=e.getBoundingClientRect(),g=u.touches[0];g.clientY-d.top>72||(n=!0,i=g.clientY,o=i,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",u=>{if(!n||u.touches.length!==1)return;let d=u.touches[0],g=d.clientY-i,f=performance.now(),h=Math.max(1,f-a);s=(d.clientY-o)/h*1e3,o=d.clientY,a=f;let v=Math.max(240,e.clientHeight||400),b=g<0?la(g,v,.25):g;e.style.transform=`translate3d(0, ${b}px, 0)`},{passive:!0});let c=()=>{if(!n)return;n=!1,o-i+da(s,.99)>110||s>540?(ua(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",c,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function wn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let i=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(i&&i.length>=2)return(i[0][0]+i[1][0]).toUpperCase();if(i&&i.length===1)return i[0].slice(0,2).toUpperCase();let o=n.replace(/\D/g,"");return o.length>=2?o.slice(-2):e}function ba(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),o=Math.round((n(e)-n(t))/864e5);if(o===0)return"Hoy";if(o===1)return"Ayer";if(o>1&&o<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ya(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Zt(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function xn(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var Ai=1,Bi=1,yt="emoji",Mt="keyvalue",Tn="favorites",Hi="tokens",wa="tokens",qi="unicode",xa="count",Oi="group",Pi="order",Ea="group-order",En="eTag",nn="url",fa="skinTone",Ct="readonly",$n="readwrite",ka="skinUnicodes",Ri="skinUnicodes",Ni="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",zi="en";function Di(t,e){let n=new Set,i=[];for(let o of t){let a=e(o);n.has(a)||(n.add(a),i.push(o))}return i}function ha(t){return Di(t,e=>e.unicode)}function Ui(t){function e(n,i,o){let a=i?t.createObjectStore(n,{keyPath:i}):t.createObjectStore(n);if(o)for(let[s,[c,u]]of Object.entries(o))a.createIndex(s,c,{multiEntry:u});return a}e(Mt),e(yt,qi,{[wa]:[Hi,!0],[Ea]:[[Oi,Pi]],[ka]:[Ri,!0]}),e(Tn,void 0,{[xa]:[""]})}var kn={},tn={},an={};function Sa(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function Fi(t){let e=await new Promise((n,i)=>{let o=indexedDB.open(t,Ai);kn[t]=o,o.onupgradeneeded=a=>{a.oldVersion<Bi&&Ui(o.result)},Sa(n,i,o)});return e.onclose=()=>Ln(t),e}function Wi(t){return tn[t]||(tn[t]=Fi(t)),tn[t]}function it(t,e,n,i){return new Promise((o,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),c=typeof e=="string"?s.objectStore(e):e.map(d=>s.objectStore(d)),u;i(c,s,d=>{u=d}),s.oncomplete=()=>o(u),s.onerror=()=>a(s.error)})}function Ln(t){let e=kn[t],n=e&&e.result;if(n){n.close();let i=an[t];if(i)for(let o of i)o()}delete kn[t],delete tn[t],delete an[t]}function Vi(t){return new Promise((e,n)=>{Ln(t);let i=indexedDB.deleteDatabase(t);Sa(e,n,i)})}function Gi(t,e){let n=an[t];n||(n=an[t]=[]),n.push(e)}var Ji=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function Lt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Ji.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Ki=2;function Ta(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Ki)}function Qi(t){return t.map(({annotation:n,emoticon:i,group:o,order:a,shortcodes:s,skins:c,tags:u,emoji:d,version:g})=>{let f=[...new Set(Ta([...(s||[]).map(Lt).flat(),...(u||[]).map(Lt).flat(),...Lt(n),i]))].sort(),h={annotation:n,group:o,order:a,tags:u,tokens:f,unicode:d,version:g};if(i&&(h.emoticon=i),s&&(h.shortcodes=s),c){h.skinTones=[],h.skinUnicodes=[],h.skinVersions=[];for(let{tone:v,emoji:b,version:m}of c)h.skinTones.push(v),h.skinUnicodes.push(b),h.skinVersions.push(m)}return h})}function $a(t,e,n,i){t[e](n).onsuccess=o=>i&&i(o.target.result)}function bt(t,e,n){$a(t,"get",e,n)}function La(t,e,n){$a(t,"getAll",e,n)}function Mn(t){t.commit&&t.commit()}function Xi(t,e){let n=t[0];for(let i=1;i<t.length;i++){let o=t[i];e(n)>e(o)&&(n=o)}return n}function Ma(t,e){let n=Xi(t,o=>o.length),i=[];for(let o of n)t.some(a=>a.findIndex(s=>e(s)===e(o))===-1)||i.push(o);return i}async function Yi(t){return!await Cn(t,Mt,nn)}async function Zi(t,e,n){let[i,o]=await Promise.all([En,nn].map(a=>Cn(t,Mt,a)));return i===n&&o===e}async function eo(t,e){return it(t,yt,Ct,(i,o,a)=>{let s,c=()=>{i.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=u=>{let d=u.target.result;for(let g of d)if(s=g.unicode,e(g))return a(g);if(d.length<50)return a();c()}};c()})}async function Ca(t,e,n,i){{let o=Qi(e);await it(t,[yt,Mt],$n,([a,s],c)=>{let u,d,g=0;function f(){++g===2&&h()}function h(){if(!(u===i&&d===n)){a.clear();for(let v of o)a.put(v);s.put(i,En),s.put(n,nn),Mn(c)}}bt(s,En,v=>{u=v,f()}),bt(s,nn,v=>{d=v,f()})})}}async function to(t,e){return it(t,yt,Ct,(n,i,o)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);La(n.index(Ea),a,o)})}async function Ia(t,e){let n=Ta(Lt(e));return n.length?it(t,yt,Ct,(i,o,a)=>{let s=[],c=()=>{s.length===n.length&&u()},u=()=>{let d=Ma(s,g=>g.unicode);a(d.sort((g,f)=>g.order<f.order?-1:1))};for(let d=0;d<n.length;d++){let g=n[d],f=d===n.length-1?IDBKeyRange.bound(g,g+"\uFFFF",!1,!0):IDBKeyRange.only(g);La(i.index(wa),f,h=>{s.push(h),c()})}}):[]}async function no(t,e){let n=await Ia(t,e);return n.length?n.filter(i=>(i.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await eo(t,o=>(o.shortcodes||[]).includes(e.toLowerCase()))||null}async function ao(t,e){return it(t,yt,Ct,(n,i,o)=>bt(n,e,a=>{if(a)return o(a);bt(n.index(ka),e,s=>o(s||null))}))}function Cn(t,e,n){return it(t,e,Ct,(i,o,a)=>bt(i,n,a))}function io(t,e,n,i){return it(t,e,$n,(o,a)=>{o.put(i,n),Mn(a)})}function oo(t,e){return it(t,Tn,$n,(n,i)=>bt(n,e,o=>{n.put((o||0)+1,e),Mn(i)}))}function so(t,e,n){return n===0?[]:it(t,[Tn,yt],Ct,([i,o],a,s)=>{let c=[];i.index(xa).openCursor(void 0,"prev").onsuccess=u=>{let d=u.target.result;if(!d)return s(c);function g(v){if(c.push(v),c.length===n)return s(c);d.continue()}let f=d.primaryKey,h=e.byName(f);if(h)return g(h);bt(o,f,v=>{if(v)return g(v);d.continue()})}})}var en="";function ro(t,e){let n=new Map;for(let o of t){let a=e(o);for(let s of a){let c=n;for(let d=0;d<s.length;d++){let g=s.charAt(d),f=c.get(g);f||(f=new Map,c.set(g,f)),c=f}let u=c.get(en);u||(u=[],c.set(en,u)),u.push(o)}}return(o,a)=>{let s=n;for(let d=0;d<o.length;d++){let g=o.charAt(d),f=s.get(g);if(f)s=f;else return[]}if(a)return s.get(en)||[];let c=[],u=[s];for(;u.length;){let g=[...u.shift().entries()].sort((f,h)=>f[0]<h[0]?-1:1);for(let[f,h]of g)f===en?c.push(...h):u.push(h)}return c}}var co=["name","url"];function lo(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||co.some(i=>!(i in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function va(t){lo(t);let e=(h,v)=>h.name.toLowerCase()<v.name.toLowerCase()?-1:1,n=t.sort(e),o=ro(t,h=>{let v=new Set;if(h.shortcodes)for(let b of h.shortcodes)for(let m of Lt(b))v.add(m);return v}),a=h=>o(h,!0),s=h=>o(h,!1),c=h=>{let v=Lt(h),b=v.map((m,T)=>(T<v.length-1?a:s)(m));return Ma(b,m=>m.name).sort(e)},u=new Map,d=new Map;for(let h of t){d.set(h.name.toLowerCase(),h);for(let v of h.shortcodes||[])u.set(v.toLowerCase(),h)}return{all:n,search:c,byShortcode:h=>u.get(h.toLowerCase()),byName:h=>d.get(h.toLowerCase())}}var uo=typeof wrappedJSObject<"u";function Ot(t){if(!t)return t;if(uo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function ja(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var po=["annotation","emoji","group","order","version"];function mo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||po.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function _a(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function go(t){let e=await fetch(t,{method:"HEAD"});_a(e,t);let n=e.headers.get("etag");return ja(n),n}async function Sn(t){let e=await fetch(t);_a(e,t);let n=e.headers.get("etag");ja(n);let i=await e.json();return mo(i),[n,i]}function bo(t){for(var e="",n=new Uint8Array(t),i=n.byteLength,o=-1;++o<i;)e+=String.fromCharCode(n[o]);return e}function yo(t){for(var e=t.length,n=new ArrayBuffer(e),i=new Uint8Array(n),o=-1;++o<e;)i[o]=t.charCodeAt(o);return n}async function Aa(t){let e=JSON.stringify(t),n=yo(e),i=await crypto.subtle.digest("SHA-1",n),o=bo(i);return btoa(o)}async function fo(t,e){let n,i=await go(e);if(!i){let o=await Sn(e);i=o[0],n=o[1],i||(i=await Aa(n))}await Zi(t,e,i)||(n||(n=(await Sn(e))[1]),await Ca(t,n,e,i))}async function ho(t,e){let[n,i]=await Sn(e);n||(n=await Aa(i)),await Ca(t,i,e,n)}async function vo(t,e){try{await fo(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var Pt=class{constructor({dataSource:e=Ni,locale:n=zi,customEmoji:i=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=va(i),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await Wi(this._dbName);Gi(this._dbName,this._clear);let n=this.dataSource;await Yi(e)?await ho(e,n):this._lazyUpdate=vo(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return xn(e),await this.ready(),ha(await to(this._db,e)).map(Ot)}async getEmojiBySearchQuery(e){Zt(e),await this.ready();let n=this._custom.search(e),i=ha(await Ia(this._db,e)).map(Ot);return[...n,...i]}async getEmojiByShortcode(e){Zt(e),await this.ready();let n=this._custom.byShortcode(e);return n||Ot(await no(this._db,e))}async getEmojiByUnicodeOrName(e){Zt(e),await this.ready();let n=this._custom.byName(e);return n||Ot(await ao(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await Cn(this._db,Mt,fa)||0}async setPreferredSkinTone(e){return xn(e),await this.ready(),io(this._db,Mt,fa,e)}async incrementFavoriteEmojiCount(e){return Zt(e),await this.ready(),oo(this._db,e)}async getTopFavoriteEmoji(e){return xn(e),await this.ready(),(await so(this._db,this._custom,e)).map(Ot)}set customEmoji(e){this._custom=va(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await Ln(this._dbName)}async delete(){await this._shutdown(),await Vi(this._dbName)}};var On=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),In=On.slice(1),wo=2,Ba=6,Ua=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function Ha(t){return t.unicode.includes("\u200D")}var xo={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},Eo=1e3,ko="\u{1F590}\uFE0F",So=8,To=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Fa='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',$o=(t,e)=>t<e?-1:t>e?1:0,qa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let i=n.getContext("2d",{willReadFrequently:!0});return i.textBaseline="top",i.font=`100px ${Fa}`,i.fillStyle=e,i.scale(.01,.01),i.fillText(t,0,0),i.getImageData(0,0,1,1).data},Lo=(t,e)=>{let n=[...t].join(","),i=[...e].join(",");return n===i&&!n.startsWith("0,0,0,")};function Mo(t){let e=qa(t,"#000"),n=qa(t,"#fff");return e&&n&&Lo(e,n)}function Co(){let t=Object.entries(xo);try{for(let[e,n]of t)if(Mo(e))return n}catch{}return t[0][1]}var jn,_n=()=>(jn||(jn=new Promise(t=>Ua(()=>t(Co())))),jn),Pn=new Map,Io="\uFE0F",jo="\uD83C",_o="\u200D",Ao=127995,Bo=57339;function Ho(t,e){if(e===0)return t;let n=t.indexOf(_o);return n!==-1?t.substring(0,n)+String.fromCodePoint(Ao+e-1)+t.substring(n):(t.endsWith(Io)&&(t=t.substring(0,t.length-1)),t+jo+String.fromCodePoint(Bo+e-1))}function at(t){t.preventDefault(),t.stopPropagation()}function An(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Wa(t,e){let n=new Set,i=[];for(let o of t){let a=e(o);n.has(a)||(n.add(a),i.push(o))}return i}function qo(t,e){let n=i=>{let o={};for(let a of i)typeof a.tone=="number"&&a.version<=e&&(o[a.tone]=a.unicode);return o};return t.map(({unicode:i,skins:o,shortcodes:a,url:s,name:c,category:u,annotation:d})=>({unicode:i,name:c,shortcodes:a,url:s,category:u,annotation:d,id:i||c,skins:o&&n(o)}))}var sn=requestAnimationFrame,Oo=typeof ResizeObserver=="function";function Po(t,e,n){let i;Oo?(i=new ResizeObserver(n),i.observe(t)):sn(n),e.addEventListener("abort",()=>{i&&i.disconnect()})}function Oa(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var Ro="\u{1F600}",Bn,ft;function Pa(t,e,n){let i=Oa(e);if(!i){if(!ft){ft=n.cloneNode(!0);let o=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ft.style.setProperty(a,o.getPropertyValue(a),"important")}try{return document.body.appendChild(ft),ft.firstChild.nodeValue=t,Oa(ft)}finally{ft.remove()}}return i}function No(t,e,n){let i=!0;for(let o of t){let a=n(o);if(!a)continue;typeof Bn>"u"&&(Bn=Pa(Ro,e,e));let c=Pa(o.unicode,a,e)/1.8<Bn;Pn.set(o.unicode,c),c||(i=!1)}return i}function zo(t){return Wa(t,e=>e)}function Do(t){t&&(t.scrollTop=0)}function Rt(t,e,n){let i=t.get(e);return i||(i=n(),t.set(e,i)),i}function Ra(t){return""+t}function Uo(t){let e=document.createElement("template");return e.innerHTML=t,e}var Fo=new WeakMap,Wo=new WeakMap,Vo=Symbol("un-keyed"),Go="replaceChildren"in Element.prototype;function Jo(t,e){Go?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Ko(t,e){let n=t.firstChild,i=0;for(;n;){if(e[i]!==n)return!0;n=n.nextSibling,i++}return i!==e.length}function Qo(t,e){let{targetNode:n}=e,{targetParentNode:i}=e,o=!1;i?o=Ko(i,t):(o=!0,e.targetNode=void 0,e.targetParentNode=i=n.parentNode),o&&Jo(i,t)}function Xo(t,e){for(let n of e){let{targetNode:i,currentExpression:o,binding:{expressionIndex:a,attributeName:s,attributeValuePre:c,attributeValuePost:u}}=n,d=t[a];if(o!==d)if(n.currentExpression=d,s)if(d===null)i.removeAttribute(s);else{let g=c+Ra(d)+u;i.setAttribute(s,g)}else{let g;Array.isArray(d)?Qo(d,n):d instanceof Element?(g=d,i.replaceWith(g)):i.nodeValue=Ra(d),g&&(n.targetNode=g)}}}function Yo(t){let e="",n=!1,i=!1,o=-1,a=new Map,s=[],c=0;for(let d=0,g=t.length;d<g;d++){let f=t[d];if(e+=f.slice(c),d===g-1)break;for(let H=0;H<f.length;H++)switch(f.charAt(H)){case"<":{f.charAt(H+1)==="/"?s.pop():(n=!0,s.push(++o));break}case">":{n=!1,i=!1;break}case"=":{i=!0;break}}let h=s[s.length-1],v=Rt(a,h,()=>[]),b,m,T;if(i){let H=/(\S+)="?([^"=]*)$/.exec(f);b=H[1],m=H[2];let C=/^([^">]*)("?)/.exec(t[d+1]);T=C[1],e=e.slice(0,-1*H[0].length),c=C[0].length}else c=0;let B={attributeName:b,attributeValuePre:m,attributeValuePost:T,expressionIndex:d};v.push(B),!n&&!i&&(e+=" ")}return{template:Uo(e),elementsToBindings:a}}function Na(t,e,n){for(let i=0;i<t.length;i++){let o=t[i],a=o.attributeName?e:e.firstChild,s={binding:o,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Zo(t,e){let n=[],i;if(e.size===1&&(i=e.get(0)))Na(i,t,n);else{let o=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let c=e.get(++s);c&&Na(c,a,n)}while(a=o.nextNode())}return n}function es(t){let{template:e,elementsToBindings:n}=Rt(Fo,t,()=>Yo(t)),i=e.cloneNode(!0).content.firstElementChild,o=Zo(i,n);return function(s){return Xo(s,o),i}}function ts(t){let e=Rt(Wo,t,()=>new Map),n=Vo;function i(a,...s){let c=Rt(e,a,()=>new Map);return Rt(c,n,()=>es(a))(s)}function o(a,s,c){return a.map((u,d)=>{let g=n;n=c(u);try{return s(u,d)}finally{n=g}})}return{map:o,html:i}}function ns(t,e,n,i,o,a,s,c,u){let{labelWithSkin:d,titleForEmoji:g,unicodeWithSkin:f}=n,{html:h,map:v}=ts(e);function b(H,C,_){return v(H,(r,M)=>h`<button role="${C?"option":"menuitem"}" aria-selected="${C?M===e.activeSearchItem:null}" aria-label="${d(r,e.currentSkinTone)}" title="${g(r)}" class="${"emoji"+(C&&M===e.activeSearchItem?" active":"")+(r.unicode?"":" custom-emoji")}" id="${`${_}-${r.id}`}" style="${r.unicode?null:`--custom-emoji-background: url(${JSON.stringify(r.url)})`}">${r.unicode?f(r,e.currentSkinTone):""}</button>`,r=>`${_}-${r.id}`)}let T=h`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${v(e.skinTones,(H,C)=>h`<div id="skintone-${C}" class="emoji ${C===e.activeSkinTone?"active":""}" aria-selected="${C===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[C]}" aria-label="${e.i18n.skinTones[C]}">${H}</div>`,H=>H)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${v(e.groups,H=>h`<button role="tab" class="nav-button" aria-controls="tab-${H.id}" aria-label="${e.i18n.categories[H.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===H.id}" title="${e.i18n.categories[H.name]}" data-group-id="${H.id}"><div class="nav-emoji emoji">${H.emoji}</div></button>`,H=>H.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${v(e.currentEmojisWithCategories,(H,C)=>h`<div><div id="menu-label-${C}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:H.category?H.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${C!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(H.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${C}" id="${e.searchMode?"search-results":null}">${b(H.emojis,e.searchMode,"emo")}</div></div>`,H=>H.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${b(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,B=(H,C)=>{for(let _ of t.querySelectorAll(`[${H}]`))C(_,_.getAttribute(H))};if(u){t.appendChild(T);for(let H of["click","focusout","input","keydown","keyup"])B(`data-on-${H}`,(C,_)=>{C.addEventListener(H,i[_])});B("data-ref",(H,C)=>{a[C]=H}),s.addEventListener("abort",()=>{t.removeChild(T)})}B("data-action",(H,C)=>{let _=c.get(C);_||c.set(C,_=new WeakSet),_.has(H)||(_.add(H),o[C](H))})}var rn=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function as(t){let e=!1,n,i=new Map,o=new Set,a,s=()=>{if(e)return;let d=[...o];o.clear();try{for(let g of d)g()}finally{a=!1,o.size&&(a=!0,rn(s))}},c=new Proxy({},{get(d,g){if(n){let f=i.get(g);f||(f=new Set,i.set(g,f)),f.add(n)}return d[g]},set(d,g,f){if(d[g]!==f){d[g]=f;let h=i.get(g);if(h){for(let v of h)o.add(v);a||(a=!0,rn(s))}}return!0}}),u=d=>{let g=()=>{let f=n;n=g;try{return d()}finally{n=f}};return g()};return t.addEventListener("abort",()=>{e=!0}),{state:c,createEffect:u}}function Hn(t,e,n){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(!n(t[i],e[i]))return!1;return!0}var za=new WeakMap;function is(t,e,n){{let i=t.closest(".tabpanel"),o=za.get(i);o||(o=new IntersectionObserver(n,{root:i,rootMargin:"50% 0px 50% 0px",threshold:0}),za.set(i,o),e.addEventListener("abort",()=>{o.disconnect()})),o.observe(t)}}var qn=[],{assign:on}=Object;function os(t,e){let n={},i=new AbortController,o=i.signal,{state:a,createEffect:s}=as(o),c=new Map;on(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),on(a,e),on(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:So,isRtl:!1,currentGroupIndex:0,groups:In,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let u=L=>{t.getElementById(L).focus()},d=L=>t.getElementById(`emo-${L.id}`),g=(L,F)=>{n.rootElement.dispatchEvent(new CustomEvent(L,{detail:F,bubbles:!0,composed:!0}))},f=(L,F)=>L.id===F.id,h=(L,F)=>{let{category:G,emojis:le}=L,{category:ee,emojis:oe}=F;return G!==ee?!1:Hn(le,oe,f)},v=L=>{Hn(a.currentEmojis,L,f)||(a.currentEmojis=L)},b=L=>{a.searchMode!==L&&(a.searchMode=L)},m=L=>{Hn(a.currentEmojisWithCategories,L,h)||(a.currentEmojisWithCategories=L)},T=(L,F)=>F&&L.skins&&L.skins[F]||L.unicode,C={labelWithSkin:(L,F)=>zo([L.name||T(L,F),L.annotation,...L.shortcodes||qn].filter(Boolean)).join(", "),titleForEmoji:L=>L.annotation||(L.shortcodes||qn).join(", "),unicodeWithSkin:T},_={onClickSkinToneButton:_e,onEmojiClick:N,onNavClick:ce,onNavKeydown:Te,onSearchKeydown:x,onSkinToneOptionsClick:pe,onSkinToneOptionsFocusOut:ue,onSkinToneOptionsKeydown:V,onSkinToneOptionsKeyup:we,onSearchInput:qe},r={calculateEmojiGridStyle:R,updateOnIntersection:D},M=!0;s(()=>{ns(t,a,C,_,r,n,o,c,M),M=!1}),a.emojiVersion||_n().then(L=>{L||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function L(){let F=!1,G=setTimeout(()=>{F=!0,a.message=a.i18n.loadingMessage},Eo);try{await a.database.ready(),a.databaseLoaded=!0}catch(le){console.error(le),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(G),F&&(F=!1,a.message="")}}a.database&&L()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${Ba};`}),s(()=>{a.customEmoji&&a.database&&w()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==On&&(a.groups=On):a.groups!==In&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=In)}),s(()=>{async function L(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}L()}),s(()=>{a.skinTones=Array(Ba).fill().map((L,F)=>Ho(a.skinToneEmoji,F))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function L(){let{database:F}=a,G=(await Promise.all(To.map(le=>F.getEmojiByUnicodeOrName(le)))).filter(Boolean);a.defaultFavoriteEmojis=G}a.databaseLoaded&&L()});function w(){let{customEmoji:L,database:F}=a,G=L||qn;F.customEmoji!==G&&(F.customEmoji=G)}s(()=>{async function L(){w();let{database:F,defaultFavoriteEmojis:G,numColumns:le}=a,ee=await F.getTopFavoriteEmoji(le),oe=await ae(Wa([...ee,...G],he=>he.unicode||he.name).slice(0,le));a.currentFavorites=oe}a.databaseLoaded&&a.defaultFavoriteEmojis&&L()});function R(L){Po(L,o,()=>{{let F=getComputedStyle(n.rootElement),G=parseInt(F.getPropertyValue("--num-columns"),10),le=F.getPropertyValue("direction")==="rtl";a.numColumns=G,a.isRtl=le}})}function D(L){is(L,o,F=>{for(let{target:G,isIntersecting:le}of F)G.classList.toggle("onscreen",le)})}s(()=>{async function L(){let{searchText:F,currentGroup:G,databaseLoaded:le,customEmoji:ee}=a;if(!le)a.currentEmojis=[],a.searchMode=!1;else if(F.length>=wo){let oe=await A(F);a.searchText===F&&(v(oe),b(!0))}else{let{id:oe}=G;if(oe!==-1||ee&&ee.length){let he=await be(oe);a.currentGroup.id===oe&&(v(he),b(!1))}}}L()});let I=()=>{sn(()=>Do(n.tabpanelElement))};s(()=>{let{currentEmojis:L,emojiVersion:F}=a,G=L.filter(le=>le.unicode).filter(le=>Ha(le)&&!Pn.has(le.unicode));if(!F&&G.length)v(L),sn(()=>U(G));else{let le=F?L:L.filter(J);v(le),I()}});function U(L){No(L,n.baselineEmoji,d)?I():a.currentEmojis=[...a.currentEmojis]}function J(L){return!L.unicode||!Ha(L)||Pn.get(L.unicode)}async function Q(L){let F=a.emojiVersion||await _n();return L.filter(({version:G})=>!G||G<=F)}async function ae(L){return qo(L,a.emojiVersion||await _n())}async function be(L){let F=L===-1?a.customEmoji:await a.database.getEmojiByGroup(L);return ae(await Q(F))}async function A(L){return ae(await Q(await a.database.getEmojiBySearchQuery(L)))}s(()=>{}),s(()=>{function L(){let{searchMode:G,currentEmojis:le}=a;if(G)return[{category:"",emojis:le}];let ee=new Map;for(let oe of le){let he=oe.category||"",Re=ee.get(he);Re||(Re=[],ee.set(he,Re)),Re.push(oe)}return[...ee.entries()].map(([oe,he])=>({category:oe,emojis:he})).sort((oe,he)=>a.customCategorySorting(oe.category,he.category))}let F=L();m(F)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:L}=a;Ua(()=>{a.searchText=(L||"").trim(),a.activeSearchItem=-1})});function x(L){if(!a.searchMode||!a.currentEmojis.length)return;let F=G=>{at(L),a.activeSearchItem=An(G,a.activeSearchItem,a.currentEmojis)};switch(L.key){case"ArrowDown":return F(!1);case"ArrowUp":return F(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return at(L),me(a.currentEmojis[a.activeSearchItem].id)}}function ce(L){let{target:F}=L,G=F.closest(".nav-button");if(!G)return;let le=parseInt(G.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(ee=>ee.id===le)}function Te(L){let{target:F,key:G}=L,le=ee=>{ee&&(at(L),ee.focus())};switch(G){case"ArrowLeft":return le(F.previousElementSibling);case"ArrowRight":return le(F.nextElementSibling);case"Home":return le(F.parentElement.firstElementChild);case"End":return le(F.parentElement.lastElementChild)}}async function ge(L){let F=await a.database.getEmojiByUnicodeOrName(L),G=[...a.currentEmojis,...a.currentFavorites].find(ee=>ee.id===L),le=G.unicode&&T(G,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount(L),{emoji:F,skinTone:a.currentSkinTone,...le&&{unicode:le},...G.name&&{name:G.name}}}async function me(L){let F=ge(L);g("emoji-click-sync",F),g("emoji-click",await F)}function N(L){let{target:F}=L;if(!F.classList.contains("emoji"))return;at(L);let G=F.id.substring(4);me(G)}function xe(L){a.currentSkinTone=L,a.skinTonePickerExpanded=!1,u("skintone-button"),g("skin-tone-change",{skinTone:L}),a.database.setPreferredSkinTone(L)}function pe(L){let{target:{id:F}}=L,G=F&&F.match(/^skintone-(\d)/);if(!G)return;at(L);let le=parseInt(G[1],10);xe(le)}function _e(L){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(at(L),sn(()=>u("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function V(L){if(!a.skinTonePickerExpanded)return;let F=async G=>{at(L),a.activeSkinTone=G};switch(L.key){case"ArrowUp":return F(An(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return F(An(!1,a.activeSkinTone,a.skinTones));case"Home":return F(0);case"End":return F(a.skinTones.length-1);case"Enter":return at(L),xe(a.activeSkinTone);case"Escape":return at(L),a.skinTonePickerExpanded=!1,u("skintone-button")}}function we(L){if(a.skinTonePickerExpanded&&L.key===" ")return at(L),xe(a.activeSkinTone)}async function ue(L){let{relatedTarget:F}=L;(!F||F.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function qe(L){a.rawSearchText=L.target.value}return{$set(L){on(a,L)},$destroy(){i.abort()}}}var ss="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",rs="en",cs={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},ls=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Va=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],ds=`:host{--emoji-font-family:${Fa}}`,It=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=ls+ds,this.shadowRoot.appendChild(n),this._ctx={locale:rs,dataSource:ss,skinToneEmoji:ko,customCategorySorting:$o,customEmoji:null,i18n:cs,emojiVersion:null,...e};for(let i of Va)i!=="database"&&Object.prototype.hasOwnProperty.call(this,i)&&(this._ctx[i]=this[i],delete this[i]);this._dbFlush()}connectedCallback(){Da(this),this._cmp||(this._cmp=os(this.shadowRoot,this._ctx))}disconnectedCallback(){Da(this),rn(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,i){this._set(e.replace(/-([a-z])/g,(o,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(i):i)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:i}=this._ctx;(!i||i.locale!==e||i.dataSource!==n)&&this._set("database",new Pt({locale:e,dataSource:n}))}_dbFlush(){rn(()=>this._dbCreate())}},Ga={};for(let t of Va)Ga[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(It.prototype,Ga);function Da(t){t instanceof It||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",It);var Ja={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Ka="omnichannel-floating-context-menu";function ht(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function We(){document.getElementById(Ka)?.remove()}function Qa(t,e,n){We();let i=document.createElement("div");i.id=Ka,i.className="omni-ctx-menu",i.setAttribute("role","menu"),i.innerHTML=n,i.style.visibility="hidden",i.style.left=`${t}px`,i.style.top=`${e}px`,document.body.appendChild(i);let o=i.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,c=t,u=e;c+o.width>a-12&&(c=Math.max(12,a-o.width-12)),u+o.height>s-12&&(u=Math.max(12,s-o.height-12)),i.style.left=`${c}px`,i.style.top=`${u}px`,i.style.visibility="visible",i.addEventListener("click",f=>f.stopPropagation()),i.addEventListener("contextmenu",f=>f.preventDefault());let d=()=>{We(),document.removeEventListener("click",d),document.removeEventListener("scroll",d,!0),document.removeEventListener("keydown",g)},g=f=>{f.key==="Escape"&&d()};return setTimeout(()=>{document.addEventListener("click",d),document.addEventListener("scroll",d,!0),document.addEventListener("keydown",g)},0),i}function Xa(t,e,n){let{conv:i,tags:o,users:a,apiFetch:s,refreshInbox:c}=n,u=i.conversation_status==="closed",d=Number(i.unread_count||0)>0,g=new Set(Array.isArray(i.tags)?i.tags:[]),f=o.filter(m=>m.scope==="chat"||m.scope==="both"),h=a.length>0?a.map(m=>{let T=String(m.full_name||m.name||"Agente"),B=i.assigned_to_user_id===String(m.id)||i.assigned_to_name===T;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${B?"is-active":""}" data-uid="${ht(m.id)}" data-uname="${ht(T)}">
                <i class="${B?"ri-check-line":"ri-user-line"}"></i>
                <span>${ht(T)}</span>
              </button>
            `}).join("")+(i.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',v=f.length>0?f.map(m=>{let T=g.has(m.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${T?"is-active":""}" data-tag="${ht(m.name)}">
                <span class="omni-ctx-tag-dot" style="background:${ht(m.color||"#3b82f6")};"></span>
                <span style="flex:1;">${ht(m.name)}</span>
                ${T?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',b=Qa(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${u?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${u?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${i.assigned_to_name?` (${ht(i.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${h}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${d?"ri-mail-open-line":"ri-mail-unread-line"}"></i>
        <span>${d?"Marcar como le\xEDdo":"Marcar como no le\xEDdo"}</span>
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
    `);b.querySelectorAll(".js-ctx-open-sub").forEach(m=>{m.addEventListener("click",T=>{T.stopPropagation();let B=m.dataset.sub;b.querySelectorAll(".omni-ctx-submenu").forEach(H=>{let C=H;C.id===`ctx-sub-${B}`?C.style.display=C.style.display==="flex"?"none":"flex":C.style.display="none"})})}),b.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{We();try{let m=u?"open":"closed";await s(`/api/inbox/conversations/${i.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:m})}),j(m==="closed"?"Chat archivado":"Chat desarchivado",i.contact_name,"success"),await c()}catch(m){j("Error",m.message,"danger")}}),b.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{We();try{let m=d?`/api/inbox/conversations/${i.id}/read`:`/api/inbox/conversations/${i.id}/unread`;await s(m,{method:"POST"}),j(d?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",i.contact_name,"info"),await c()}catch(m){j("Error",m.message,"danger")}}),b.querySelectorAll(".js-ctx-assign-agent").forEach(m=>{m.addEventListener("click",async()=>{let T=m.dataset.uid||"",B=m.dataset.uname||"";We();try{await s(`/api/inbox/conversations/${i.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:T,user_name:B})}),j(B?`Asignado a ${B}`:"Asignaci\xF3n removida",i.contact_name,"success"),await c()}catch(H){j("Error asignando chat",H.message,"danger")}})}),b.querySelectorAll(".js-ctx-toggle-tag").forEach(m=>{m.addEventListener("click",async()=>{let T=m.dataset.tag||"";if(T){g.has(T)?g.delete(T):g.add(T),We();try{await s(`/api/inbox/conversations/${i.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(g)})}),j("Etiquetas actualizadas",i.contact_name,"success"),await c()}catch(B){j("Error actualizando etiquetas",B.message,"danger")}}})}),b.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(We(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${i.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${i.id}`,{method:"DELETE"}),j("Conversaci\xF3n eliminada",i.contact_name,"success"),await c()}catch(m){j("Error eliminando chat",m.message,"danger")}})}function Ya(t,e,n){let{conv:i,msg:o,apiFetch:a,refreshInbox:s,onReply:c,onForward:u,onOpenNotesWithDraft:d}=n,g=Number(i.pinned_message_id||0)===Number(o.id),h=Qa(t,e,`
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
    `);h.querySelectorAll(".js-ctx-msg-react").forEach(v=>{v.addEventListener("click",async()=>{let b=v.dataset.emoji||"";if(We(),!!b)try{await a(`/api/inbox/messages/${o.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:b})}),await s()}catch(m){j("Error al reaccionar",m.message,"danger")}})}),h.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{We(),c(o)}),h.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{We();let v=String(o.body||"").trim();if(!v){j("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(v),j("Copiado","Texto copiado al portapapeles.","success")}catch{j("No se pudo copiar",v,"info")}}),h.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{We(),u(o)}),h.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{We();try{await a(`/api/inbox/conversations/${i.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:g?null:o.id,body:g?"":o.body||"[Archivo adjunto]"})}),j(g?"Mensaje desfijado":"Mensaje fijado en el chat",(o.body||"").slice(0,60),"success"),await s()}catch(v){j("Error fijando mensaje",v.message,"danger")}}),h.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{We();let v=document.querySelector(`.chat-msg-row[data-id="${o.id}"]`);if(v){v.classList.toggle("is-selected-msg");let b=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;j(b>0?`${b} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),h.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{We();let v=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(o.body||"").slice(0,80)}"`);if(!(!v||!v.trim()))try{await a(`/api/inbox/conversations/${i.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${v.trim()}`})}),j("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),d("")}catch(b){j("Error guardando recordatorio",b.message,"danger")}}),h.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{We();let v=String(o.body||"").trim();d(v?`Ref. mensaje: "${v.slice(0,120)}"
`:"")})}var Za={open:{label:"ABIERTO",color:"#3b82f6",glow:"rgba(59, 130, 246, 0.38)",bg:"rgba(59, 130, 246, 0.16)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",glow:"rgba(245, 158, 11, 0.36)",bg:"rgba(245, 158, 11, 0.16)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",glow:"rgba(139, 92, 246, 0.38)",bg:"rgba(139, 92, 246, 0.16)",step:2},resolved:{label:"RESUELTO",color:"#10b981",glow:"rgba(16, 185, 129, 0.36)",bg:"rgba(16, 185, 129, 0.16)",step:3},closed:{label:"CERRADO",color:"#64748b",glow:"rgba(100, 116, 139, 0.3)",bg:"rgba(100, 116, 139, 0.16)",step:3}},ei={low:{label:"Baja",color:"#64748b",bg:"rgba(100,116,139,0.12)"},normal:{label:"Normal",color:"#2563eb",bg:"rgba(37,99,235,0.12)"},high:{label:"Alta",color:"#d97706",bg:"rgba(245,158,11,0.14)"},urgent:{label:"Urgente",color:"#dc2626",bg:"rgba(239,68,68,0.14)"}};function Nt(t,e,n,i,o,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+i-a,n),t.quadraticCurveTo(e+i,n,e+i,n+a),t.lineTo(e+i,n+o-a),t.quadraticCurveTo(e+i,n+o,e+i-a,n+o),t.lineTo(e+a,n+o),t.quadraticCurveTo(e,n+o,e,n+o-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function ti(t,e,n,i){let o=String(e||"").trim().split(/\s+/),a=[],s="";for(let c of o){let u=s?`${s} ${c}`:c;if(t.measureText(u).width>n&&s){if(a.push(s),s=c,a.length>=i-1)break}else s=u}if(s){let c=s;if(a.length===i-1)for(;t.measureText(c+"\u2026").width>n&&c.length>4;)c=c.slice(0,-1);a.push(c)}return a.slice(0,i)}function cn(t,e="Soporte T\xE9cnico"){let o=document.createElement("canvas");o.width=720,o.height=1280;let a=o.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),c=Za[s]||Za.open,u=String(t.priority||"normal").toLowerCase(),d=ei[u]||ei.normal,g=t.code||`TKT-${String(t.id).padStart(4,"0")}`,f=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),h=a.createLinearGradient(0,0,720,1280);h.addColorStop(0,"#07090f"),h.addColorStop(.5,"#0f1320"),h.addColorStop(1,"#090b12"),a.fillStyle=h,a.fillRect(0,0,720,1280);let v=a.createRadialGradient(720*.5,140,20,720*.5,140,420);v.addColorStop(0,c.glow),v.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=v,a.fillRect(0,0,720,620),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.62)",a.font='700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),720/2,74),a.fillStyle="#ffffff",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Actualizaci\xF3n de Ticket",720/2,114),a.textAlign="left";let b=44,m=152,T=632,B=1028;a.save(),a.shadowColor="rgba(0, 0, 0, 0.55)",a.shadowBlur=44,a.shadowOffsetY=18,Nt(a,b,m,T,B,36),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Nt(a,b,m,T,B,36),a.clip();let H=310,C=a.createLinearGradient(b,m,b+T,m+H);C.addColorStop(0,"#0f172a"),C.addColorStop(1,"#182235"),a.fillStyle=C,a.fillRect(b,m,T,H),a.fillStyle=c.color,a.fillRect(b,m,T,8),a.font='700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let _=a.measureText(c.label).width+44,r=720/2-_/2,M=m+42;Nt(a,r,M,_,40,20),a.fillStyle=c.bg,a.fill(),a.strokeStyle=c.color,a.lineWidth=1.8,a.stroke(),a.beginPath(),a.arc(r+18,M+20,5,0,Math.PI*2),a.fillStyle=c.color,a.fill(),a.fillStyle="#ffffff",a.fillText(c.label,r+30,M+25),a.textAlign="center",a.fillStyle="#ffffff",a.font='800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${g}`,720/2,m+154),a.fillStyle="rgba(255,255,255,0.58)",a.font='500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(f,720/2,m+188);let w=["Recibido","En atenci\xF3n","Resuelto"],R=m+244,D=b+64,I=b+T-64,U=(I-D)/2;a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=4,a.beginPath(),a.moveTo(D,R),a.lineTo(I,R),a.stroke();let J=D+U*Math.min(2,Math.max(0,c.step-1));a.strokeStyle=c.color,a.lineWidth=4.5,a.beginPath(),a.moveTo(D,R),a.lineTo(J,R),a.stroke(),w.forEach((me,N)=>{let xe=D+U*N,pe=N+1<=c.step;a.beginPath(),a.arc(xe,R,pe?10:7,0,Math.PI*2),a.fillStyle=pe?c.color:"#334155",a.fill(),pe&&(a.strokeStyle="#ffffff",a.lineWidth=2.5,a.stroke()),a.fillStyle=pe?"#ffffff":"rgba(255,255,255,0.48)",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=N===0?"left":N===2?"right":"center",a.fillText(me,xe,R+30)}),a.textAlign="left";let Q=m+H+2;a.setLineDash([10,8]),a.strokeStyle="#e2e8f0",a.lineWidth=2.5,a.beginPath(),a.moveTo(b+26,Q),a.lineTo(b+T-26,Q),a.stroke(),a.setLineDash([]);let ae=b+34,be=T-68,A=Q+42;a.fillStyle="#64748b",a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",ae,A),A+=32,a.fillStyle="#0f172a",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',ti(a,t.subject||"Soporte T\xE9cnico",be,2).forEach(me=>{a.fillText(me,ae,A),A+=36}),t.description&&(A+=4,a.fillStyle="#475569",a.font='400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',ti(a,t.description,be,3).forEach(N=>{a.fillText(N,ae,A),A+=24})),A+=20;let ce=(me,N,xe,pe,_e,V,we="#0f172a")=>{Nt(a,me,N,xe,pe,18),a.fillStyle="#f8fafc",a.fill(),a.strokeStyle="#e2e8f0",a.lineWidth=1.2,a.stroke(),a.fillStyle="#64748b",a.font='700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(_e.toUpperCase(),me+18,N+28),a.fillStyle=we,a.font='700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(V||"\u2014").slice(0,26),me+18,N+58)},Te=(be-14)/2;ce(ae,A,be,80,"Cliente",t.customerName||"Cliente"),A+=94,ce(ae,A,Te,80,"Categor\xEDa",t.category||"Soporte"),ce(ae+Te+14,A,Te,80,"Prioridad",d.label,d.color),A+=94,ce(ae,A,be,80,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar");let ge=m+B-54;return Nt(a,ae,ge-12,be,44,14),a.fillStyle="#f1f5f9",a.fill(),a.textAlign="center",a.fillStyle="#475569",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas ayuda adicional",720/2,ge+15),a.textAlign="left",a.restore(),a.fillStyle="#0d111c",a.beginPath(),a.arc(b,Q,18,0,Math.PI*2),a.arc(b+T,Q,18,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.45)",a.font='500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`Ticket verificado \xB7 ${e}`,720/2,1236),a.textAlign="left",o.toDataURL("image/jpeg",.88)}function vt(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function Y(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ni(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function us(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let i=new Date,o=(i.getFullYear()-n.getFullYear())*12+(i.getMonth()-n.getMonth());return Math.max(1,o)}function Rn(t){let{conv:e,customer:n,activeTab:i,tags:o,notes:a,messages:s=[],oltBadgeHtml:c="",oltStatusKey:u=null,draftNote:d=""}=t,g=new Set(Array.isArray(e.tags)?e.tags:[]),f=o.filter(w=>w.scope==="chat"||w.scope==="both"),h=n?us(n):0,v=s.filter(w=>(w.media_type==="image"||w.media_type==="video")&&!!w.media_url).slice().reverse(),b=s.filter(w=>w.media_type==="document"&&!!w.media_url).slice().reverse(),m=v.length+b.length,T=(w,R=0)=>{let D=w.media_type==="video",I=w.media_filename||(D?"Video del chat":"Imagen del chat");return`
      <button
        type="button"
        class="m3-crm-media-tile js-crm-open-media"
        data-media-type="${D?"video":"image"}"
        data-media-url="${Y(w.media_url)}"
        data-media-title="${Y(I)}"
        title="${Y(I)}"
      >
        ${D?`<video src="${Y(w.media_url)}#t=0.1" muted playsinline preload="metadata"></video>
               <span class="m3-crm-media-play" aria-hidden="true"><i class="ri-play-fill"></i></span>`:`<img src="${Y(w.media_url)}" alt="${Y(I)}" loading="lazy" />`}
        ${R>0?`<span class="m3-crm-media-more">+${R}</span>`:""}
      </button>
    `},B=w=>{let R=w.media_filename||"Documento adjunto",D=R.includes(".")&&R.split(".").pop()?.toUpperCase()||"DOC",I=D==="PDF"||String(w.media_mimetype||"").includes("pdf"),U=["XLS","XLSX","CSV"].includes(D),J=I?"is-pdf":U?"is-sheet":"is-doc",Q=I?"ri-file-pdf-2-line":U?"ri-file-excel-2-line":"ri-file-text-line";return`
      <button
        type="button"
        class="m3-crm-doc-row js-crm-open-media"
        data-media-type="document"
        data-media-url="${Y(w.media_url)}"
        data-media-title="${Y(R)}"
      >
        <span class="m3-crm-doc-ico ${J}"><i class="${Q}"></i></span>
        <span class="m3-crm-doc-info">
          <strong class="m3-crm-doc-name">${Y(R)}</strong>
          <span class="m3-crm-doc-meta">${Y(D)} \xB7 ${Y(w.time_label||"")}</span>
        </span>
        <i class="ri-external-link-line m3-crm-doc-arrow"></i>
      </button>
    `},H=`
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
                Documentos (${b.length})
              </button>
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-visual">
              ${v.length===0?'<div class="crm-rp-empty">No hay im\xE1genes ni videos compartidos.</div>':`<div class="m3-crm-media-grid" id="crm-rp-media-grid">
                      ${v.slice(0,6).map((w,R)=>T(w,R===5&&v.length>6?v.length-6:0)).join("")}
                    </div>
                    ${v.length>6?`<div class="m3-crm-media-grid is-hidden" id="crm-rp-media-grid-extra" style="display:none;margin-top:6px;">
                            ${v.slice(6).map(w=>T(w)).join("")}
                          </div>
                          <button type="button" id="btn-crm-media-expand" class="m3-crm-media-expand-btn">
                            Ver todos (${v.length})
                          </button>`:""}`}
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-docs" style="display:none;">
              ${b.length===0?'<div class="crm-rp-empty">No hay documentos compartidos.</div>':`<div class="m3-crm-doc-list">
                      ${b.map(w=>B(w)).join("")}
                    </div>`}
            </div>
          `}
    </div>
  `,C=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',_=`
    <div class="crm-rp-section">
      <div class="crm-rp-hero-card m3-crm-hero-horizontal">
        <div class="crm-rp-hero-body">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <div class="m3-crm-hero-row">
            <button
              type="button"
              id="btn-crm-rp-upload-avatar"
              class="crm-rp-avatar crm-rp-avatar-btn crm-rp-hero-avatar ${u?`is-olt-${u}`:""}"
              style="background:${Y(e.avatar_color||"#2563eb")};"
              title="Cambiar foto del contacto"
              aria-label="Cambiar foto del contacto"
            >
              ${e.avatar_url?`<img src="${Y(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${Y((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
              <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
              ${c}
            </button>
            <div class="m3-crm-hero-info">
              <strong class="crm-rp-name">${Y(n?.fullName||e.contact_name)}</strong>
              <div class="crm-rp-sub">
                <span>${Y(n?.phone||e.contact_handle||"--")}</span>
              </div>
              <div class="crm-rp-hero-badges">
                ${C}
                ${n?.customerCode?`<span class="crm-rp-code-pill">${Y(n.customerCode)}</span>`:""}
              </div>
              <div class="crm-rp-hero-loc">
                <i class="ri-map-pin-2-line"></i>
                <span>${Y(n?.address||"Sin direcci\xF3n registrada")}</span>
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
            <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${Y(n?.serviceName||n?.planName||"Sin plan")}">
              ${Y(n?.serviceName||n?.planName||"Sin plan")}${n?.servicePrice?` \xB7 ${ni(n.servicePrice)}`:""}
            </strong>
          </div>
          ${e.assigned_to_name?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Agente</span>
                   <strong class="crm-rp-kv-val">${Y(e.assigned_to_name)}</strong>
                 </div>`:""}
          ${n?.identification?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">DNI / RUC</span>
                   <strong class="crm-rp-kv-val">${Y(n.identification)}</strong>
                 </div>`:""}
          ${n?.email?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Correo</span>
                   <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${Y(n.email)}">${Y(n.email)}</strong>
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
      ${H}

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
  `,M=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${g.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${f.length>0?f.map(w=>{let R=g.has(w.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${R?"is-active":""}"
                        data-tag="${Y(w.name)}"
                        style="--tag-c:${Y(w.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${Y(w.name)}</span>
                        ${R?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${Y(d)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(w=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${Y(w.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${Y(w.author_name||"Agente")} \xB7 ${w.created_at?new Date(w.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${w.id}" title="Eliminar nota">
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
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${i==="profile"?"active":""}" data-tab="profile" role="tab" aria-selected="${i==="profile"}">
          Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${i==="tickets"?"active":""}" data-tab="tickets" role="tab" aria-selected="${i==="tickets"}">
          Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${i==="notes"?"active":""}" data-tab="notes" role="tab" aria-selected="${i==="notes"}">
          Notas
        </button>
      </div>

      <div class="chat-side-drawer-body crm-rp-body">
        ${i==="profile"?_:i==="tickets"?r:M}
      </div>
    </aside>
  `}function ai(t){let{conv:e,customer:n,users:i=[],apiFetch:o,refreshInbox:a,onSwitchTab:s,onOpenMedia:c,onClose:u}=t,d=document.getElementById("crm-right-panel");if(!d)return;d.querySelector("#btn-close-side-drawer")?.addEventListener("click",u),d.querySelectorAll(".js-crm-media-subtab").forEach(I=>{I.addEventListener("click",()=>{let U=I.dataset.subtab||"media";d.querySelectorAll(".js-crm-media-subtab").forEach(ae=>ae.classList.toggle("active",ae===I));let J=d.querySelector("#crm-rp-media-pane-visual"),Q=d.querySelector("#crm-rp-media-pane-docs");J&&(J.style.display=U==="media"?"block":"none"),Q&&(Q.style.display=U==="docs"?"block":"none")})}),d.querySelector("#btn-crm-media-expand")?.addEventListener("click",I=>{let U=d.querySelector("#crm-rp-media-grid-extra"),J=I.currentTarget;if(!U)return;let Q=U.style.display==="none";U.style.display=Q?"grid":"none",J.textContent=Q?"Mostrar menos":"Ver todos"}),d.querySelectorAll(".js-crm-open-media").forEach(I=>{I.addEventListener("click",()=>{let U=I,J=U.dataset.mediaType||"image",Q=U.dataset.mediaUrl||"",ae=U.dataset.mediaTitle||"Archivo adjunto";Q&&(c?c({mediaType:J,mediaUrl:Q,mediaTitle:ae}):window.open(Q,"_blank","noopener"))})});let g=d.querySelector("#crm-rp-avatar-input");d.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{g?.click()}),g?.addEventListener("change",async()=>{let I=g.files?.[0];if(g.value="",!!I)try{let U=URL.createObjectURL(I),J=await new Promise((ae,be)=>{let A=new Image;A.onload=()=>{try{let ce=document.createElement("canvas");ce.width=512,ce.height=512;let Te=ce.getContext("2d");if(!Te)return be(new Error("Canvas no disponible"));let ge=Math.min(A.width,A.height),me=(A.width-ge)/2,N=(A.height-ge)/2;Te.drawImage(A,me,N,ge,ge,0,0,512,512),URL.revokeObjectURL(U),ae(ce.toDataURL("image/jpeg",.86))}catch(x){URL.revokeObjectURL(U),be(x)}},A.onerror=()=>{URL.revokeObjectURL(U),be(new Error("No se pudo leer la imagen"))},A.src=U}),Q=await o(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:J})});Q?.avatar_url&&(e.avatar_url=Q.avatar_url,j("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(U){j("Error subiendo foto",U.message,"danger")}});let f=!1,h=async I=>{if(!f){f=!0;try{let U=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),J=cn(I,U);if(!J)return;let Q=I.code||`TKT-${String(I.id).padStart(4,"0")}`,ae=vt(I.status),be=`\u{1F3AB} Ticket #${Q} \u2014 Estado: ${ae}${I.assignedTechnician?` \xB7 T\xE9cnico: ${I.assignedTechnician}`:""}`;await o(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:be,media_type:"image",media_url:J,media_filename:`${Q.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(I.id),ticket_code:Q,ticket_subject:String(I.subject||""),ticket_category:String(I.category||"Soporte T\xE9cnico"),ticket_priority:String(I.priority||"normal"),ticket_status:String(I.status||"open"),ticket_technician:String(I.assignedTechnician||""),ticket_customer:String(I.customerName||e.contact_name||""),ticket_description:String(I.description||"")}})})}finally{f=!1}}},v=d.querySelector("#crm-rp-new-ticket-form"),b=d.querySelector("#crm-tkt-tech"),m=d.querySelector("#crm-tkt-tech-search"),T=d.querySelector("#crm-tech-search-wrap"),B=d.querySelector("#crm-tech-dropdown"),H=d.querySelector("#crm-tech-selected-chip"),C=i.map(I=>({id:String(I.id||""),name:String(I.full_name||I.name||I.username||"Usuario").trim(),role:String(I.role_name||I.roleName||I.role||"Usuario").trim(),email:String(I.email||I.username||"").trim(),avatarUrl:String(I.avatarUrl||I.avatar_url||"").trim()})),_=!1,r=async()=>{if(!_){_=!0;try{let I=await o("/api/users"),U=Array.isArray(I?.data)?I.data:Array.isArray(I?.users)?I.users:[];U.length>0&&(C=U.filter(J=>J.active!==!1&&J.status!=="inactive").map(J=>({id:String(J.id||""),name:String(J.name||J.full_name||J.fullName||J.username||"Usuario").trim(),role:String(J.roleName||J.role_name||J.role||"Usuario").trim(),email:String(J.email||J.username||"").trim(),avatarUrl:String(J.avatarUrl||J.avatar_url||"").trim()})))}catch{}}},M=()=>{b&&(b.value=""),H&&(H.style.display="none",H.innerHTML=""),T&&(T.style.display="flex"),m&&(m.value="")},w=I=>{if(b&&(b.value=I.name),B&&(B.style.display="none"),T&&(T.style.display="none"),H){let U=I.name.split(/\s+/).map(J=>J[0]||"").join("").slice(0,2).toUpperCase()||"US";H.innerHTML=`
        <span class="crm-tech-mini-av">${I.avatarUrl?`<img src="${Y(I.avatarUrl)}" alt="" />`:Y(U)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${Y(I.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${Y(I.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,H.style.display="flex",H.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{M(),m?.focus()})}},R=I=>{if(!B)return;let U=I.trim().toLowerCase(),J=C.filter(Q=>!U||Q.name.toLowerCase().includes(U)||Q.role.toLowerCase().includes(U)||Q.email.toLowerCase().includes(U));J.length===0?B.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${Y(I)}"</div>`:(B.innerHTML=J.slice(0,12).map((Q,ae)=>{let be=Q.name.split(/\s+/).map(A=>A[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${ae}" role="option">
              <span class="crm-tech-mini-av">${Q.avatarUrl?`<img src="${Y(Q.avatarUrl)}" alt="" />`:Y(be)}</span>
              <span class="crm-tech-opt-info">
                <strong>${Y(Q.name)}</strong>
                <small>${Y(Q.role)}${Q.email?` \xB7 ${Y(Q.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),B.querySelectorAll(".js-crm-tech-opt").forEach(Q=>{Q.addEventListener("mousedown",ae=>{ae.preventDefault();let be=Number(Q.dataset.idx),A=J[be];A&&w(A)})})),B.style.display="flex"};m?.addEventListener("focus",async()=>{await r(),R(m.value)}),m?.addEventListener("input",()=>{R(m.value)}),m?.addEventListener("blur",()=>{setTimeout(()=>{B&&(B.style.display="none")},160)}),d.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!v)return;let I=v.style.display==="none";v.style.display=I?"flex":"none",I&&(r(),d.querySelector("#crm-tkt-subject")?.focus())}),d.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{v&&(v.reset(),M(),v.style.display="none")}),v?.addEventListener("submit",async I=>{I.preventDefault();let U=String(d.querySelector("#crm-tkt-subject")?.value||"").trim();if(!U)return;let J=String(d.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),Q=String(d.querySelector("#crm-tkt-priority")?.value||"normal"),ae=String(d.querySelector("#crm-tkt-tech")?.value||"").trim(),be=String(d.querySelector("#crm-tkt-desc")?.value||"").trim(),A=!!d.querySelector("#crm-tkt-notify")?.checked;try{let x=await o("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:J,priority:Q,subject:U,description:be,status:"open",assignedTechnician:ae})});v.reset(),M(),v.style.display="none",A&&x?.ticket?(await h({id:x.ticket.id,subject:x.ticket.subject,category:x.ticket.category,priority:x.ticket.priority,status:x.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:x.ticket.assigned_technician,updatedAt:x.ticket.created_at}),j("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):j("Ticket creado",`#TKT-${String(x?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(x){j("Error creando ticket",x.message,"danger")}}),d.querySelectorAll(".js-crm-rp-tab").forEach(I=>{I.addEventListener("click",()=>{let U=I.dataset.tab||"profile";s(U)})}),d.querySelectorAll(".js-crm-rp-toggle-tag").forEach(I=>{I.addEventListener("click",async()=>{let U=I.dataset.tag||"";if(!U)return;let J=new Set(Array.isArray(e.tags)?e.tags:[]);J.has(U)?J.delete(U):J.add(U);try{await o(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(J)})}),await a()}catch(Q){j("Error actualizando etiquetas",Q.message,"danger")}})}),d.querySelector("#crm-rp-note-form")?.addEventListener("submit",async I=>{I.preventDefault();let U=d.querySelector("#crm-rp-note-input"),J=String(U?.value||"").trim();if(J)try{await o(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:J})}),U&&(U.value=""),j("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(Q){j("Error guardando nota",Q.message,"danger")}}),d.querySelectorAll(".js-crm-rp-del-note").forEach(I=>{I.addEventListener("click",async()=>{let U=Number(I.dataset.noteId);if(U)try{await o(`/api/inbox/notes/${U}`,{method:"DELETE"}),await a()}catch(J){j("Error eliminando nota",J.message,"danger")}})}),(async()=>{let I=document.getElementById("crm-rp-invoices-list"),U=document.getElementById("crm-rp-invoices-count"),J=document.getElementById("crm-rp-tickets-list"),Q=document.getElementById("crm-rp-tickets-count"),ae=document.getElementById("crm-rp-kpi-tickets"),be=document.getElementById("crm-rp-smartolt-block"),A=document.getElementById("crm-rp-smartolt-body"),x=async(ce="",Te=!1)=>{if(!(!be||!A))try{let ge=new URLSearchParams;ce?ge.set("serial",ce):n?.equipmentSerial&&ge.set("serial",String(n.equipmentSerial)),n?.customerCode&&ge.set("customerCode",String(n.customerCode)),(n?.fullName||e.contact_name)&&ge.set("name",String(n?.fullName||e.contact_name)),Te&&ge.set("force","1");let me=await o(`/api/smartolt/onu/lookup?${ge.toString()}`);if(!me?.enabled){be.style.display="none";return}be.style.display="flex";let N=me.onu;if(!N){A.innerHTML=`
            <div style="font-size:0.75rem;color:var(--ui-text-3);">No se encontr\xF3 ONU vinculada autom\xE1ticamente.</div>
            <div style="display:flex;gap:5px;">
              <input type="text" id="crm-smartolt-sn-input" class="form-control" placeholder="Buscar por SN o External ID\u2026" style="flex:1;font-size:0.75rem;padding:5px 8px;" value="${Y(ce)}" />
              <button type="button" id="btn-crm-smartolt-sn-go" class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem;">Buscar</button>
            </div>
          `,A.querySelector("#btn-crm-smartolt-sn-go")?.addEventListener("click",()=>{let Ee=A.querySelector("#crm-smartolt-sn-input")?.value?.trim()||"";Ee&&x(Ee,!0)});return}let xe=String(N.status||"").toLowerCase(),pe=xe.includes("online")?"is-ok":xe.includes("power")?"is-warn":"is-danger",_e=N.signalQuality==="optimal"?"is-ok":N.signalQuality==="warning"?"is-warn":N.signalQuality==="critical"?"is-danger":"is-muted",V=String(N.adminStatus||"").toLowerCase()==="disabled",we=xe.includes("los"),ue=xe.includes("power"),qe=xe.includes("online"),L=V?"Servicio suspendido administrativamente en OLT":we?"Sin se\xF1al \xF3ptica (LOS) \u2014 Posible corte o desconexi\xF3n de fibra":ue?"Falla de energ\xEDa (Power Fail) \u2014 Router/ONU apagado o sin luz":qe&&N.signalQuality==="critical"?"Online con atenuaci\xF3n cr\xEDtica \u2014 Revisar conector/empalme":qe?"Enlace \xF3ptico operativo":`Estado actual: ${N.status}`,F=!!(n?.id&&(N.sn||N.externalId)&&String(n.equipmentSerial||"").trim().toLowerCase()!==String(N.sn||N.externalId).trim().toLowerCase()),G=parseFloat(String(N.rxPower||"").replace(/[^\d.-]/g,"")),le=Number.isFinite(G)?Math.max(8,Math.min(100,Math.round((G+32)/16*100))):N.signalQuality==="optimal"?90:N.signalQuality==="warning"?55:25,ee=20,oe=Math.max(1,Math.round(le/100*ee)),he=N.signalQuality==="optimal"?"is-ok":N.signalQuality==="warning"?"is-warn":"is-danger",Re=Array.from({length:ee},(Ee,Le)=>`<span class="crm-signal-bar ${Le<oe?`is-filled ${he}`:""}"></span>`).join("");A.innerHTML=`
          <div class="crm-smartolt-head">
            <strong class="crm-smartolt-olt">${Y(N.oltName||"OLT")} \xB7 ${Y(N.board)}/${Y(N.port)}:${Y(N.onuId)}</strong>
            <span class="crm-rp-badge ${pe}">${Y(N.status)}</span>
          </div>
          <div style="font-size:0.71rem;color:var(--ui-text-2);background:var(--ui-bg-2,rgba(128,128,128,0.08));padding:5px 8px;border-radius:8px;">
            ${Y(L)}
          </div>
          <div class="crm-signal-meter-block">
            <div class="crm-signal-meter-head">
              <span class="crm-rp-kv-label">Se\xF1al Rx / Tx</span>
              <span class="crm-signal-meter-val ${_e}">${Y(N.rxPower)} / ${Y(N.txPower)} \xB7 ${Y(N.signalLabel)}</span>
            </div>
            <div class="crm-signal-bars" role="img" aria-label="Calidad de se\xF1al \xF3ptica ${le}%">
              ${Re}
            </div>
          </div>
          <div class="crm-rp-kv-row" style="padding:2px 0;">
            <span class="crm-rp-kv-label">Serial ONU</span>
            <strong class="crm-rp-kv-val" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;">${Y(N.sn||N.externalId)}</strong>
          </div>
          ${N.downloadProfile&&N.downloadProfile!=="\u2014"?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Perfil OLT</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.73rem;">\u2193 ${Y(N.downloadProfile)} \xB7 \u2191 ${Y(N.uploadProfile)}</strong>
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
                <strong id="crm-smartolt-dl-val" class="m3-olt-speed-num">${Y(N.downloadSpeed||N.downloadProfile||"\u2014")}</strong>
              </div>
              <div class="m3-olt-speed-pill is-ul">
                <span class="m3-olt-speed-lbl">\u2191 Subida</span>
                <strong id="crm-smartolt-ul-val" class="m3-olt-speed-num">${Y(N.uploadSpeed||N.uploadProfile||"\u2014")}</strong>
              </div>
            </div>
            <div id="crm-smartolt-traffic-graph-wrap" class="m3-olt-graph-wrap" style="display:none;">
              <img id="crm-smartolt-traffic-graph" alt="Tr\xE1fico en tiempo real ONU" />
            </div>
          </div>
          ${N.uptime||N.distance?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Uptime / Dist.</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.72rem;">${Y([N.uptime,N.distance].filter(Boolean).join(" \xB7 "))}</strong>
                </div>`:""}
          ${F?`<button type="button" id="btn-crm-smartolt-link" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:5px 8px;color:#b45309;margin-top:2px;">
                  <i class="ri-link"></i> Vincular SN a ficha del cliente
                </button>`:""}
          <div class="m3-olt-actions-row">
            <button type="button" class="m3-olt-act-pill is-reboot js-smartolt-act" data-act="reboot" title="Reiniciar ONU remotamente">
              <i class="ri-restart-line"></i><span>Reiniciar</span>
            </button>
            <button type="button" class="m3-olt-act-pill ${V?"is-enable":"is-suspend"} js-smartolt-act" data-act="${V?"enable":"disable"}" title="${V?"Reactivar servicio en OLT":"Suspender servicio en OLT"}">
              <i class="${V?"ri-wifi-line":"ri-wifi-off-line"}"></i><span>${V?"Activar":"Suspender"}</span>
            </button>
            <button type="button" class="m3-olt-act-pill is-deauth js-smartolt-act" data-act="delete" title="Desautorizar ONU de la OLT">
              <i class="ri-delete-bin-6-line"></i><span>Desautorizar</span>
            </button>
          </div>
          <button type="button" id="btn-crm-smartolt-draft" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:6px 8px;margin-top:4px;border-radius:9999px;">
            <i class="ri-chat-forward-line"></i> Insertar diagn\xF3stico en el chat
          </button>
        `;let Ve=async()=>{if(!N.externalId)return;let Ee=A.querySelector("#crm-smartolt-dl-val"),Le=A.querySelector("#crm-smartolt-ul-val"),P=A.querySelector("#crm-smartolt-traffic-graph-wrap"),W=A.querySelector("#crm-smartolt-traffic-graph");try{let z=await o(`/api/smartolt/onu/${encodeURIComponent(N.externalId)}/advanced`),q=z?.traffic?.download||z?.rxRate||z?.downloadRate||z?.speedProfiles?.download||N.downloadProfile,K=z?.traffic?.upload||z?.txRate||z?.uploadRate||z?.speedProfiles?.upload||N.uploadProfile;Ee&&q&&(Ee.textContent=String(q)),Le&&K&&(Le.textContent=String(K))}catch{}if(P&&W)try{let z=await o(`/api/smartolt/onu/${encodeURIComponent(N.externalId)}/graph/traffic`),q=z?.dataUrl||z?.image||"";q&&(W.src=q,P.style.display="block")}catch{}};A.querySelector("#btn-crm-smartolt-speed-refresh")?.addEventListener("click",()=>{Ve()}),Ve(),A.querySelector("#btn-crm-smartolt-link")?.addEventListener("click",async()=>{if(n?.id)try{let Ee=await o(`/api/smartolt/customer/${encodeURIComponent(String(n.id))}/link-onu`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({serial:N.sn||N.externalId})});n.equipmentSerial=N.sn||N.externalId,j("SmartOLT",Ee?.message||"ONU vinculada al cliente.","success"),x(N.sn||N.externalId,!1)}catch(Ee){j("Error SmartOLT",Ee.message,"danger")}}),A.querySelector("#btn-crm-smartolt-draft")?.addEventListener("click",()=>{let Ee=n?.fullName||e.contact_name||"Estimado cliente",Le="";V?Le=`Hola ${Ee}, revisamos su l\xEDnea de fibra \xF3ptica y figura suspendida administrativamente. Perm\xEDtame verificar su estado de cuenta para reactivarla cuanto antes.`:ue?Le=`Hola ${Ee}, acabamos de revisar su equipo en nuestra central y nos indica *falta de energ\xEDa el\xE9ctrica (Power Fail)*. Por favor verifique que su router/ONU est\xE9 conectado a la corriente y encendido.`:we?Le=`Hola ${Ee}, revisamos su conexi\xF3n en nuestra central y detectamos *p\xE9rdida de se\xF1al \xF3ptica (LOS)*. Por favor verifique que el cable delgado de fibra \xF3ptica no est\xE9 desconectado o doblado; si todo se ve bien, coordinaremos una visita t\xE9cnica.`:N.signalQuality==="critical"?Le=`Hola ${Ee}, su equipo est\xE1 conectado pero registra *se\xF1al \xF3ptica d\xE9bil (${N.rxPower})*. Vamos a coordinar una revisi\xF3n t\xE9cnica para optimizar la potencia de su fibra.`:Le=`Hola ${Ee}, acabamos de verificar su conexi\xF3n en nuestra central OLT: su equipo est\xE1 *Online* con se\xF1al \xF3ptica *${N.signalLabel}* (${N.rxPower}). Si nota lentitud, podemos reiniciar su equipo de forma remota ahora mismo.`;let P=document.getElementById("chat-composer-input");P?(P.value=Le,P.dispatchEvent(new Event("input",{bubbles:!0})),P.focus(),j("Diagn\xF3stico listo","Mensaje insertado en el cuadro de texto para enviar.","success")):(navigator.clipboard?.writeText(Le).catch(()=>{}),j("Diagn\xF3stico copiado","Texto copiado al portapapeles.","info"))}),A.querySelectorAll(".js-smartolt-act").forEach(Ee=>{Ee.addEventListener("click",async()=>{let Le=Ee.dataset.act;if(Le==="disable"&&!window.confirm(`\xBFSuspender la ONU ${N.sn||N.externalId} en SmartOLT?`)||Le==="delete"&&!window.confirm(`\u26A0\uFE0F \xBFDesautorizar (eliminar) la ONU ${N.sn||N.externalId} de la OLT? Esta acci\xF3n desconectar\xE1 al cliente.`))return;let P=Ee,W=P.innerHTML;P.disabled=!0,P.innerHTML='<i class="ri-loader-4-line ri-spin"></i>';try{let z=await o(`/api/smartolt/onu/${encodeURIComponent(N.externalId)}/${Le}`,{method:"POST"});j("SmartOLT",z?.message||"Comando ejecutado correctamente.","success"),setTimeout(()=>{x(N.sn||N.externalId,!0)},1200)}catch(z){j("Error SmartOLT",z.message,"danger")}finally{P.disabled=!1,P.innerHTML=W}})})}catch{}};if(document.getElementById("btn-crm-smartolt-refresh")?.addEventListener("click",()=>{x("",!0)}),x(),I)if(!n?.id)I.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',U&&(U.textContent="0");else try{let ce=await o(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),Te=Array.isArray(ce?.data)?ce.data:[];U&&(U.textContent=String(Te.length)),Te.length===0?I.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':I.innerHTML=Te.slice(0,12).map(ge=>{let me=String(ge.status||"pending").toLowerCase(),N=me==="paid"?"is-ok":me==="overdue"?"is-danger":"is-warn",xe=me==="paid"?"Pagado":me==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${Y(ge.period||ge.invoiceNumber||`Recibo #${ge.id}`)}</strong>
                      <div class="crm-rp-row-sub">${Y(ge.invoiceNumber||"")}${ge.dueDate?` \xB7 Vence ${Y(String(ge.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${ni(ge.amount??ge.total??0)}</div>
                      <span class="crm-rp-badge ${N}">${xe}</span>
                    </div>
                  </div>
                `}).join("")}catch{I.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[ce,Te]=await Promise.all([o("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?o(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),me=(Array.isArray(ce?.tickets)?ce.tickets:[]).filter(V=>Number(V.conversation_id)===Number(e.id)||n?.id&&Number(V.customer_id)===Number(n.id)),N=Array.isArray(Te?.data)?Te.data:[],xe=n?.id?N.filter(V=>Number(V.customerId)===Number(n.id)||n.fullName&&String(V.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],pe=[...me.map(V=>({rawId:Number(V.id),isSupportTicket:!0,code:`TKT-${String(V.id).padStart(4,"0")}`,subject:V.subject||V.category||"Ticket de soporte",category:V.category||"Soporte T\xE9cnico",detail:V.description||"",status:String(V.status||"open"),priority:String(V.priority||"normal"),technician:String(V.assigned_technician||""),date:V.updated_at||V.created_at||""})),...xe.map(V=>({rawId:Number(V.id),isSupportTicket:!1,code:V.orderCode||`ORD-${V.id}`,subject:V.title||V.type||"Orden t\xE9cnica",category:V.type||"Operaciones",detail:V.notes||V.address||"",status:String(V.status||"pending"),priority:String(V.priority||"normal"),technician:String(V.assignedTechnician||""),date:V.createdAt||""}))],_e=pe.filter(V=>!["closed","resolved","completed","cancelled","rejected"].includes(V.status.toLowerCase())).length;ae&&(ae.textContent=pe.length>0?`${pe.length} (${_e} ab.)`:"0"),Q&&(Q.textContent=String(pe.length)),J&&(pe.length===0?J.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(J.innerHTML=pe.map((V,we)=>{let ue=V.status.toLowerCase(),L=["closed","resolved","completed"].includes(ue)?"is-ok":ue==="urgent"||V.priority==="high"||V.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${Y(V.code)} \xB7 ${Y(V.subject)}</strong>
                    <span class="crm-rp-badge ${L}">${Y(vt(V.status))}</span>
                  </div>
                  ${V.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${Y(V.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${V.technician?`T\xE9cnico: <strong>${Y(V.technician)}</strong> \xB7 `:""}${V.date?new Date(V.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${V.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${we}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${ue==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${ue==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${ue==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${ue==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${ue==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${we}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),J.querySelectorAll(".js-crm-tkt-status").forEach(V=>{V.addEventListener("change",async()=>{let we=Number(V.dataset.tktIdx),ue=pe[we],qe=V.value;if(!(!ue||!ue.isSupportTicket))try{await o(`/api/bot/tickets/${ue.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:qe})}),ue.status=qe,await h({id:ue.rawId,code:ue.code,subject:ue.subject,category:ue.category,priority:ue.priority,status:qe,customerName:n?.fullName||e.contact_name,assignedTechnician:ue.technician,updatedAt:new Date().toISOString()}),j(`Ticket ${ue.code} actualizado`,`Estado: ${vt(qe)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(L){j("Error actualizando ticket",L.message,"danger")}})}),J.querySelectorAll(".js-crm-tkt-send-card").forEach(V=>{V.addEventListener("click",async()=>{let we=Number(V.dataset.tktIdx),ue=pe[we];if(ue)try{await h({id:ue.rawId,code:ue.code,subject:ue.subject,category:ue.category,priority:ue.priority,status:ue.status,customerName:n?.fullName||e.contact_name,assignedTechnician:ue.technician,updatedAt:new Date().toISOString()}),j("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${ue.code} al chat.`,"success"),await a()}catch(qe){j("Error enviando tarjeta",qe.message,"danger")}})})))}catch{ae&&(ae.textContent="0"),J&&(J.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var rt=new Map,Et=[],Nn=0;async function ui(t=!1){let e=Date.now();if(!t&&Et.length>0&&e-Nn<3e4)return Et;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return Et=n,Nn=e,Et;try{let o=await(await fetch("/api/customers")).json();o?.success&&Array.isArray(o.data)&&(Et=o.data,Nn=e)}catch{}return Et}function ln(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Bt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:Et;if(!n||n.length===0)return ui(!1).catch(()=>{}),null;let i=[ln(t.contact_phone),ln(t.external_contact_id),ln(t.contact_name)].filter(Boolean);if(i.length>0){let a=n.find(s=>{let c=ln(s.phone);return c&&i.includes(c)});if(a)return a}let o=String(t.contact_name||"").trim().toLowerCase();if(o.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===o);if(a)return a}return null}var _t=[],dn=0,zn=null;function ps(t){let e=Date.now();if(dn>0&&e-dn<6e4||zn)return;let n=localStorage.getItem("turbonetwork_active_tenant")||"turbonetwork";zn=fetch("/api/smartolt/onus",{credentials:"include",headers:{"x-tenant-id":n}}).then(i=>i.ok?i.json():null).then(i=>{let o=Array.isArray(i?.onus)?i.onus:Array.isArray(i?.data)?i.data:[];_t=o,dn=Date.now(),o.length>0&&t&&t()}).catch(()=>{dn=Date.now()}).finally(()=>{zn=null})}function pi(t){if(!t)return null;if(_t.length>0){let n=Bt(t),i=String(n?.equipmentSerial||"").trim().toLowerCase(),o=String(n?.customerCode||"").trim().toLowerCase(),a=String(n?.fullName||t.contact_name||"").trim().toLowerCase();if(i){let s=_t.find(c=>String(c.sn||"").trim().toLowerCase()===i||String(c.externalId||"").trim().toLowerCase()===i);if(s)return s}if(o){let s=_t.find(c=>String(c.externalId||"").trim().toLowerCase()===o||String(c.name||"").trim().toLowerCase().includes(o));if(s)return s}if(a.length>=5){let s=_t.find(c=>{let u=String(c.name||"").trim().toLowerCase();return u&&(u===a||u.includes(a)||a.includes(u))});if(s)return s}}let e=String(t.contact_handle||"").replace(/\D/g,"");return e==="51900000101"?{status:"Online",signalQuality:"critical",rxPower:"-29.4 dBm",sn:"DEMO-CRIT-01"}:e==="51900000102"?{status:"Power fail",signalQuality:"warning",rxPower:"\u2014",sn:"DEMO-PWR-02"}:e==="51900000103"?{status:"LOS",signalQuality:"critical",rxPower:"\u2014",sn:"DEMO-LOS-03"}:e==="51900000104"?{status:"Online",signalQuality:"optimal",rxPower:"-18.6 dBm",sn:"DEMO-OK-04"}:null}function Tt(t){let e=pi(t);if(!e)return null;let n=String(e.status||"").toLowerCase(),i=parseFloat(String(e.rxPower||"").replace(/[^\d.-]/g,"")),o=n.includes("power")||n.includes("dying"),a=n.includes("los")||n.includes("wire")||n.includes("offline")&&!o,s=!a&&!o&&(e.signalQuality==="critical"||Number.isFinite(i)&&i<=-27.5);return a?"los":o?"power":s?"critical":"ok"}var mi="tn_inbox_status_chips_v1",gi="tn_inbox_filters_collapsed_v1";function bi(){try{return localStorage.getItem(gi)==="1"}catch{return!1}}function ms(t){try{localStorage.setItem(gi,t?"1":"0")}catch{}}var Gn=[{id:"olt-ok",label:"Online",icon:"ri-checkbox-circle-fill",color:"#10b981",kind:"olt",matchValue:"ok"},{id:"olt-los",label:"Fibra rota",icon:"ri-link-unlink-m",color:"#ef4444",kind:"olt",matchValue:"los"},{id:"olt-power",label:"Energ\xEDa",icon:"ri-flashlight-fill",color:"#f59e0b",kind:"olt",matchValue:"power"},{id:"olt-critical",label:"Cr\xEDtica",icon:"ri-prohibited-line",color:"#f43f5e",kind:"olt",matchValue:"critical"}],gs=["ri-checkbox-circle-fill","ri-link-unlink-m","ri-flashlight-fill","ri-prohibited-line","ri-star-fill","ri-user-follow-fill","ri-customer-service-2-fill","ri-money-dollar-circle-fill","ri-tools-fill","ri-alarm-warning-fill","ri-shield-check-fill","ri-bookmark-fill"];function kt(){try{let t=localStorage.getItem(mi);if(!t)return Gn.map(n=>({...n}));let e=JSON.parse(t);if(Array.isArray(e)&&e.length>0)return e.filter(n=>n&&typeof n.id=="string"&&typeof n.label=="string")}catch{}return Gn.map(t=>({...t}))}function zt(t){try{localStorage.setItem(mi,JSON.stringify(t))}catch{}}function Dt(t){let{sub:e,apiFetch:n,refreshInbox:i,rerender:o,editingId:a}=t,s=document.getElementById("global-form-dialog");s||(s=document.createElement("dialog"),s.id="global-form-dialog",s.className="m3-global-form-dialog",s.addEventListener("click",b=>{b.target===s&&s?.close()}),document.body.appendChild(s));let c=kt(),u=a?c.find(b=>b.id===a):void 0,d=u?.icon||"ri-bookmark-fill",g=u?.color||"#2563eb",f=u?.kind||"tag",h=u?.kind==="olt"?u.matchValue:"ok",v=()=>{let b=kt();s.innerHTML=`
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
              <input type="text" id="m3-st-label" class="m3-st-input" placeholder="Ej. Pendiente pago, VIP..." value="${O(u?.label||"")}" required maxlength="28" />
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
                ${gs.map(C=>`
                  <button type="button" class="m3-status-icon-opt ${C===d?"is-selected":""}" data-icon="${C}" title="${C}">
                    <i class="${C}"></i>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="m3-status-form-actions">
            ${u?'<button type="button" class="m3-status-btn-ghost" id="btn-cancel-edit-status">Cancelar edici\xF3n</button>':'<button type="button" class="m3-status-btn-ghost" id="btn-reset-default-statuses"><i class="ri-refresh-line"></i> Restaurar OLT</button>'}
            <button type="submit" class="m3-status-btn-primary">
              <i class="${u?"ri-save-3-line":"ri-add-line"}"></i>
              <span>${u?"Guardar cambios":"Crear estado"}</span>
            </button>
          </div>
        </form>

        <div class="m3-status-list">
          ${b.map((C,_)=>`
            <div class="m3-status-list-item">
              <div class="m3-status-item-preview" style="--chip-color:${C.color};">
                <i class="${C.icon}"></i>
                <span>${O(C.label)}</span>
                <small>${C.kind==="olt"?"OLT":"Etiqueta"}</small>
              </div>
              <div class="m3-status-item-actions">
                <button type="button" class="m3-st-act-btn js-st-up" data-idx="${_}" ${_===0?"disabled":""} title="Subir">
                  <i class="ri-arrow-up-s-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn js-st-down" data-idx="${_}" ${_===b.length-1?"disabled":""} title="Bajar">
                  <i class="ri-arrow-down-s-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn js-st-edit" data-id="${C.id}" title="Editar">
                  <i class="ri-pencil-line"></i>
                </button>
                <button type="button" class="m3-st-act-btn is-danger js-st-del" data-id="${C.id}" title="Eliminar">
                  <i class="ri-delete-bin-6-line"></i>
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `,s.querySelector("#close-status-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-status")?.addEventListener("click",()=>{Dt({sub:e,apiFetch:n,refreshInbox:i,rerender:o})}),s.querySelector("#btn-reset-default-statuses")?.addEventListener("click",()=>{zt(Gn.map(C=>({...C}))),e.tagFilter="",o(),Dt({sub:e,apiFetch:n,refreshInbox:i,rerender:o}),j("Estados restaurados","Se restauraron los 4 estados OLT predeterminados.","info")});let m=s.querySelector("#m3-st-kind"),T=s.querySelector("#m3-st-olt-wrap");m?.addEventListener("change",()=>{f=m.value==="olt"?"olt":"tag",T&&(T.style.display=f==="olt"?"flex":"none")});let B=s.querySelector("#m3-st-color"),H=s.querySelector("#m3-st-color-hex");B?.addEventListener("input",()=>{g=B.value,H&&(H.textContent=g.toUpperCase())}),s.querySelectorAll(".m3-status-icon-opt").forEach(C=>{C.addEventListener("click",()=>{d=C.getAttribute("data-icon")||"ri-bookmark-fill",s.querySelectorAll(".m3-status-icon-opt").forEach(_=>_.classList.remove("is-selected")),C.classList.add("is-selected")})}),s.querySelector("#m3-status-crud-form")?.addEventListener("submit",async C=>{C.preventDefault();let _=(s.querySelector("#m3-st-label")?.value||"").trim(),r=s.querySelector("#m3-st-color")?.value||"#2563eb",M=s.querySelector("#m3-st-kind")?.value==="olt"?"olt":"tag",w=s.querySelector("#m3-st-olt-key")?.value||"ok";if(!_)return;let R=kt(),D=M==="olt"?w:_;if(u){let I=R.findIndex(U=>U.id===u.id);I>=0&&(R[I]={...R[I],label:_,color:r,icon:d,kind:M,matchValue:D})}else R.push({id:`st-${Date.now()}`,label:_,color:r,icon:d,kind:M,matchValue:D});if(zt(R),M==="tag"&&!e.tags.some(I=>I.name.toLowerCase()===_.toLowerCase()))try{await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:_,color:r,scope:"both"})}),await i()}catch{}o(),Dt({sub:e,apiFetch:n,refreshInbox:i,rerender:o}),j(u?"Estado actualizado":"Estado creado",`"${_}" ya est\xE1 disponible en tu bandeja.`,"success")}),s.querySelectorAll(".js-st-up").forEach(C=>{C.addEventListener("click",()=>{let _=Number(C.getAttribute("data-idx")),r=kt();_>0&&_<r.length&&([r[_-1],r[_]]=[r[_],r[_-1]],zt(r),o(),v())})}),s.querySelectorAll(".js-st-down").forEach(C=>{C.addEventListener("click",()=>{let _=Number(C.getAttribute("data-idx")),r=kt();_>=0&&_<r.length-1&&([r[_+1],r[_]]=[r[_],r[_+1]],zt(r),o(),v())})}),s.querySelectorAll(".js-st-edit").forEach(C=>{C.addEventListener("click",()=>{let _=C.getAttribute("data-id")||"";Dt({sub:e,apiFetch:n,refreshInbox:i,rerender:o,editingId:_})})}),s.querySelectorAll(".js-st-del").forEach(C=>{C.addEventListener("click",()=>{let _=C.getAttribute("data-id")||"",r=kt().filter(M=>M.id!==_);zt(r),e.tagFilter="",o(),v(),j("Estado eliminado","Se quit\xF3 el estado de la bandeja.","info")})})};v(),s.open||s.showModal()}function un(t,e="avatar"){let n=pi(t),i=Tt(t);if(!n||!i)return"";let o=e==="avatar"?"m3-olt-avatar-badge":"m3-olt-dot";return i==="los"?`<span class="${o} is-los" title="OLT: Fibra rota / LOS (${O(n.sn||n.status)})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12h4l2-3 1 6"/>
        <path d="M14 9l2 6 2-3h3"/>
        <path d="M10 5l4 14"/>
      </svg>
    </span>`:i==="power"?`<span class="${o} is-power" title="OLT: Falta de energ\xEDa / Power Fail (${O(n.sn||n.status)})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>
      </svg>
    </span>`:i==="critical"?`<span class="${o} is-critical" title="OLT: Se\xF1al cr\xEDtica (${O(n.rxPower||"Baja")})">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8"/>
        <path d="M6.34 6.34l11.32 11.32"/>
      </svg>
    </span>`:`<span class="${o} is-ok" title="OLT: Online OK (${O(n.rxPower||"\xD3ptima")})">
    <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7"/>
    </svg>
  </span>`}function Dn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),i=document.getElementById("conv-bot-mode-label"),o=n?n.dataset.canCreate!=="0":!0;n&&i&&(n.dataset.mode=t,n.classList.toggle("active",e),i.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),c=document.getElementById("chat-composer-input"),u=document.getElementById("btn-toggle-emoji-picker"),d=document.getElementById("btn-attach-media-file"),g=document.getElementById("btn-open-quick-replies-inline"),f=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let h=e||!o;c&&(c.disabled=h,c.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),u&&u.setAttribute("aria-disabled",h?"true":"false"),d&&d.setAttribute("aria-disabled",h?"true":"false"),g&&g.setAttribute("aria-disabled",h?"true":"false"),f&&(f.disabled=h)}function O(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function wt(t,e){let n=t||"read";return n==="queued"?`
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
  `}function Jn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${k("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${k("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function ct(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function bs(t,e){return e.find(i=>i.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function bn(t,e,n="",i=""){let o=bs(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${o};" ${i}><span class="tag-dot"></span><span>${t}</span></span>`}function pn(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),i.readAsDataURL(t)})}function ii(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function Qn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Ut(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function yi(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,i=typeof t.pct=="number"&&t.pct>0?t.pct:n,o="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(o="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(o="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(o="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(o="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||o,c=t.detail||a;return{pct:i,detail:c,title:s}}function ys(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:i}=yi(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${i}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Vt=new Map;function fi(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(i=>i.startsWith("http")?i:`https://${i}`)}function Un(t){return t?O(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function Fn(t){let e=fi(t);if(e.length===0)return"";let n=e[0],i=n;try{i=new URL(n).hostname.replace(/^www\./,"")}catch{}let o=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`,a=Vt.get(n);if(a){let s=a.title||i,c=a.description||"",u=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${o}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${o}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${O(s)}</strong>
          ${c?`<p class="wa-link-preview-desc">${O(c)}</p>`:""}
          <span class="wa-link-preview-domain">${k("link",11)} ${O(a.domain||i)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${O(i)}</strong>
        <span class="wa-link-preview-domain">${k("link",11)} ${O(i)}</span>
      </div>
    </a>
  `}async function fs(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let i=Vt.get(n);if(i||(i=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(d=>d.json()),i&&!i.error&&Vt.set(n,i)),!i||i.error)return;let o=i.domain||"";try{o||(o=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=i.title||o,s=i.description||"",c=i.image||"",u=i.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`;e.innerHTML=`
        ${c?`<div class="wa-link-preview-img-box"><img src="${c}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${u}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${u}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${O(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${O(s)}</p>`:""}
          <span class="wa-link-preview-domain">${k("link",11)} ${O(i.domain||o)}</span>
        </div>
      `}catch{}})}function oi(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function hs(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let i=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${O(i)}" style="cursor:pointer;">
        <img src="${n}" alt="${O(i)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${O(i)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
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
              ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(o=>`<span class="wa-wave-bar" style="height:${o}%;"></span>`).join("")}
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
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${O(i)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${k("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${O(i)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${O(i)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${k("download",15)}
        </a>
      </div>
    </div>
  `}function hi(t,e,n){let i=t.connections||{},o=Array.isArray(i.octuvia_accounts_json)?i.octuvia_accounts_json:[],a=o.filter(r=>r&&r.platform==="whatsapp"),s=a[0]||null,c=a[1]||null,u=t.channelFilter==="all"?"whatsapp":t.channelFilter,d=r=>{if(!r)return"";let M=o.find(D=>D.id===r);if(!M)return"";let w=String(M.display_name||M.name||"").trim(),R=String(M.phone_number||"").trim();return w||(R?`\xB7\xB7\xB7${R.slice(-4)}`:r.slice(0,8))},g=t.conversations.filter(r=>{if(u==="whatsapp"){if(r.channel!=="whatsapp"||c&&(r.octuvia_account_id||"")===c.id||t.accountFilter&&(r.octuvia_account_id||"")!==t.accountFilter)return!1}else if(u==="whatsapp2"){if(r.channel!=="whatsapp"||!c||(r.octuvia_account_id||"")!==c.id)return!1}else if(r.channel!==u)return!1;if(t.tagFilter&&t.tagFilter!=="all")if(t.tagFilter.startsWith("__olt:")){let M=t.tagFilter.slice(6);if(Tt(r)!==M)return!1}else{let M=ct(r.tags_json),w=r.tag&&r.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!M.some(R=>R.toLowerCase()===t.tagFilter.toLowerCase())&&!w)return!1}if(t.searchQuery.trim()){let M=t.searchQuery.toLowerCase(),w=ct(r.tags_json).join(" ").toLowerCase();return r.contact_name.toLowerCase().includes(M)||r.contact_handle.toLowerCase().includes(M)||r.last_message_text.toLowerCase().includes(M)||w.includes(M)}return!0}),f=t.selectedConversationId!==null&&g.find(r=>r.id===t.selectedConversationId)||null,h=f?t.messages.filter(r=>r.conversation_id===f.id):[],v=f?t.notes.filter(r=>r.conversation_id===f.id):[],b=f?ct(f.tags_json):[],m=f?.assigned_user_id&&t.users.find(r=>r.id===f.assigned_user_id)||null,T=g.map(r=>{let M=f?.id===r.id,w=wn(r.contact_name,"WA"),R=Tt(r),D=un(r),I=ct(r.tags_json),U=I.slice(0,2),J=Math.max(0,I.length-2),Q=r.assigned_user_id?t.users.find(be=>be.id===r.assigned_user_id):null,ae=a.length>1&&r.channel==="whatsapp"&&r.octuvia_account_id?d(r.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${M?"active":""} js-select-conv" data-conv-id="${r.id}">
          <div class="conv-avatar ${R?`is-olt-${R}`:""}" style="background:${r.avatar_color};">
            ${r.avatar_url?`<img src="${O(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${w||"WA"}</span>`}
            ${D}
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${r.contact_name}</span>
                ${ae?`<span class="conv-line-badge" title="L\xEDnea: ${O(ae)}">${O(ae)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${r.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${r.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${U.length>0?U.map(be=>bn(be,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${r.contact_handle}</span>`}
                ${J>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${J}</span>`:""}
                ${Q?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${Q.full_name}">\u2022 ${Q.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${r.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${r.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),B=(r,M)=>{let w=r.sender_type==="contact",R=r.sender_type==="chatbot"||r.sender_type==="bot",D=M===h.length-1,I=r.media_type==="audio",U=r.media_type==="sticker"||!!r.media_url?.includes("sticker"),J=r.media_type==="image"&&!U,Q=r.media_type==="video",ae=!!(r.reply_to_body||r.reply_to_media_url),be=r.reply_to_media_type==="image"||!!r.reply_to_media_url,A=ae?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${r.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${O(r.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${be?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${k("image",12)} Foto</span> `:""}
                ${O(r.reply_to_body||(be?"Foto":""))}
              </div>
            </div>
            ${r.reply_to_media_url&&be?`
              <div class="chat-quoted-thumb-box">
                <img src="${r.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",ce=r.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",ge=!!r.is_forwarded?`<div class="chat-msg-forwarded-label">${k("cornerUpRight",11)} <span>Reenviado</span></div>`:"",me=Array.isArray(r.reactions_json)?r.reactions_json:[],xe=`
        ${me.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(me.reduce((ee,oe)=>(ee[oe.emoji]=(ee[oe.emoji]||0)+1,ee),{})).map(([ee,oe])=>`<span class="msg-reaction-chip">${O(ee)}${oe>1?`<small>${oe}</small>`:""}</span>`).join("")}</div>`:""}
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
            data-sender="${O(r.sender_name)}"
            data-body="${O(r.body||(r.media_type==="image"?"Foto":r.media_type?`[${r.media_type}]`:""))}"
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
            data-sender="${O(r.sender_name)}"
            data-body="${O(r.body||"")}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            data-media-filename="${O(r.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${k("cornerUpRight",13)}
          </button>
        </div>
      `;if(I){let ee=r.media_url||"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-audio-msg-row ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${D?"latest-target":""} ${w?"incoming":"outgoing"}" data-audio-src="${ee}">
              ${ge}
              ${A}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${k("play",16)}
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
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${k("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${r.time_label}</span>
                      ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${w?"":wt(r.delivery_status,r.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${xe}
            </div>
          </div>
        `}if(U){let ee=r.media_url||"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-sticker-msg-row ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${D?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${ge}
              ${A}
              <div class="wa-sticker-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="Sticker de ${O(r.sender_name)}">
                ${ee?`<img src="${ee}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Jn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":wt(r.delivery_status,r.id)}
                </span>
              </div>
              ${xe}
            </div>
          </div>
        `}let pe=r.metadata_json&&r.metadata_json.widget_type==="ticket"?r.metadata_json:null;if(pe){let ee=String(pe.ticket_id||""),oe=String(pe.ticket_code||`TKT-${ee.padStart(4,"0")}`),he=String(pe.ticket_status||"open").toLowerCase(),Re=String(pe.ticket_subject||"Soporte T\xE9cnico"),Ve=String(pe.ticket_category||"Soporte T\xE9cnico"),Ee=String(pe.ticket_priority||"normal").toLowerCase(),Le=String(pe.ticket_technician||""),P=String(pe.ticket_customer||f.contact_name||""),W=String(pe.ticket_description||""),z=he==="resolved"||he==="closed"?3:he==="in_progress"||he==="on_the_way"?2:1,q=he==="resolved"?"#10b981":he==="in_progress"?"#f59e0b":he==="on_the_way"?"#8b5cf6":he==="closed"?"#64748b":"#3b82f6",K=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} ${K} ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(r.body||oe)}" data-media-type="image" data-media-url="${O(r.media_url||"")}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="inchat-ticket-widget" data-ticket-id="${O(ee)}" data-ticket-code="${O(oe)}" data-ticket-category="${O(Ve)}" data-ticket-customer="${O(P)}" data-ticket-desc="${O(W)}" style="--tkt-accent:${q};">
              <div class="inchat-tkt-head">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                  <span class="inchat-tkt-ico"><i class="ri-ticket-2-line"></i></span>
                  <div style="min-width:0;">
                    <div class="inchat-tkt-code">#${O(oe)}</div>
                    <div class="inchat-tkt-cat">${O(Ve)}</div>
                  </div>
                </div>
                <span class="inchat-tkt-status-pill">${O(vt(he))}</span>
              </div>

              <div class="inchat-tkt-progress" aria-label="Progreso del ticket">
                <span class="inchat-tkt-step ${z>=1?"done":""}">Recibido</span>
                <span class="inchat-tkt-line ${z>=2?"done":""}"></span>
                <span class="inchat-tkt-step ${z>=2?"done":""}">En atenci\xF3n</span>
                <span class="inchat-tkt-line ${z>=3?"done":""}"></span>
                <span class="inchat-tkt-step ${z>=3?"done":""}">Resuelto</span>
              </div>

              <div class="inchat-tkt-body">
                <div class="inchat-tkt-subject">${O(Re)}</div>
                <div class="inchat-tkt-meta">
                  <span><i class="ri-user-settings-line"></i> ${O(Le||"Sin t\xE9cnico")}</span>
                  <span><i class="ri-flag-line"></i> ${O(Ee)}</span>
                </div>

                <!-- Controles editables en vivo dentro del chat -->
                <div class="inchat-tkt-controls">
                  <select class="form-control js-inchat-tkt-status" title="Cambiar estado y notificar al cliente">
                    <option value="open" ${he==="open"?"selected":""}>Abierto</option>
                    <option value="in_progress" ${he==="in_progress"?"selected":""}>En proceso</option>
                    <option value="on_the_way" ${he==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                    <option value="resolved" ${he==="resolved"?"selected":""}>Resuelto</option>
                    <option value="closed" ${he==="closed"?"selected":""}>Cerrado</option>
                  </select>
                  <button type="button" class="inchat-tkt-btn js-inchat-tkt-edit-toggle" title="Editar ticket dentro del chat">
                    <i class="ri-edit-line"></i> Editar
                  </button>
                  ${r.media_url?`<button type="button" class="inchat-tkt-btn js-open-media-lightbox" data-media-type="image" data-media-url="${O(r.media_url)}" data-media-title="Tarjeta Reels #${O(oe)}" title="Ver tarjeta Reels enviada al cliente">
                           <i class="ri-smartphone-line"></i> Reels
                         </button>`:""}
                </div>

                <!-- Formulario inline de edici\xF3n dentro de la burbuja -->
                <div class="inchat-tkt-edit-box" style="display:none;">
                  <input type="text" class="form-control js-inchat-edit-subject" value="${O(Re)}" placeholder="Asunto del ticket" />
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input type="text" class="form-control js-inchat-edit-tech" value="${O(Le)}" placeholder="T\xE9cnico asignado" />
                    <select class="form-control js-inchat-edit-priority">
                      <option value="low" ${Ee==="low"?"selected":""}>Baja</option>
                      <option value="normal" ${Ee==="normal"?"selected":""}>Normal</option>
                      <option value="high" ${Ee==="high"?"selected":""}>Alta</option>
                      <option value="urgent" ${Ee==="urgent"?"selected":""}>Urgente</option>
                    </select>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm js-inchat-tkt-save" style="width:100%;justify-content:center;">
                    <i class="ri-send-plane-2-line"></i> Guardar y enviar tarjeta actualizada
                  </button>
                </div>
              </div>

              <div class="inchat-tkt-foot">
                <span>Ticket enviado como tarjeta Reels 9:16</span>
                <span class="inchat-tkt-time">${r.time_label} ${w?"":wt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}let _e=r.metadata_json?.location,V=!_e&&typeof r.body=="string"?r.body.match(/Ubicaci[oó]n:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i):null,we=_e&&_e.latitude!==void 0&&_e.longitude!==void 0?{lat:Number(_e.latitude),lng:Number(_e.longitude),name:String(_e.name||"Ubicaci\xF3n compartida"),address:String(_e.address||"")}:V?{lat:Number(V[1]),lng:Number(V[2]),name:"Ubicaci\xF3n compartida",address:""}:null;if(we&&Number.isFinite(we.lat)&&Number.isFinite(we.lng)){let ee=we.lat.toFixed(5),oe=we.lng.toFixed(5),he=16,Re=Math.pow(2,he),Ve=Math.floor((we.lng+180)/360*Re),Ee=we.lat*Math.PI/180,Le=Math.floor((1-Math.log(Math.tan(Ee)+1/Math.cos(Ee))/Math.PI)/2*Re),P=`https://basemaps.cartocdn.com/rastertiles/voyager/${he}/${Ve}/${Le}@2x.png`,W=`https://www.google.com/maps?q=${ee},${oe}`,z=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} ${z} ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(`\u{1F4CD} ${we.name}: ${ee}, ${oe}`)}" data-media-type="none" data-media-url="" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="ios-location-card">
              <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-map-wrap" title="Abrir ubicaci\xF3n en Google Maps">
                <img class="ios-loc-tile-img" src="${P}" alt="Mapa de ubicaci\xF3n" loading="lazy" referrerpolicy="no-referrer" />
                <span class="ios-loc-glass-badge"><i class="ri-map-pin-2-fill"></i> Mapa</span>
                <span class="ios-loc-center-pin" aria-hidden="true"><i class="ri-map-pin-2-fill"></i></span>
              </a>
              <div class="ios-loc-body">
                <div class="ios-loc-title">${O(we.name)}</div>
                ${we.address?`<div class="ios-loc-addr">${O(we.address)}</div>`:""}
                <div class="ios-loc-coords">${ee}, ${oe}</div>
                <div class="ios-loc-actions">
                  <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-btn is-primary">
                    <i class="ri-navigation-line"></i> Abrir en Maps
                  </a>
                  <button type="button" class="ios-loc-btn js-copy-loc-coords" data-coords="${ee}, ${oe}">
                    <i class="ri-file-copy-line"></i> Copiar
                  </button>
                </div>
              </div>
              <div class="ios-loc-foot">
                <span>${oi(r.delivery_via)}</span>
                <span class="ios-loc-time">${r.time_label} ${w?"":wt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}if(J){let ee=r.media_url||"",oe=r.body&&!r.body.startsWith("[Foto")&&r.body!=="[Foto enviada]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-image-msg-row ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(oe||"Foto")}" data-media-type="image" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${D?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${ge}
              ${A}
              <div class="wa-image-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="${O(r.media_filename||"Foto de WhatsApp")}">
                ${ee?`<img src="${ee}" alt="${O(r.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Jn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":wt(r.delivery_status,r.id)}
                </div>
              </div>
              ${oe?`<div class="wa-image-caption-text">${Un(oe)}</div>`:""}
              ${oe?Fn(oe):""}
              ${xe}
            </div>
          </div>
        `}if(Q){let ee=r.media_url||"",oe=r.body&&!r.body.startsWith("[Video")&&r.body!=="[Video enviado]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-video-msg-row ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(oe||"Video")}" data-media-type="video" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${D?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${ge}
              ${A}
              <div class="wa-video-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${ee}" data-media-title="${O(r.media_filename||"Video de WhatsApp")}">
                <video src="${ee}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${k("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":wt(r.delivery_status,r.id)}
                </div>
              </div>
              ${oe?`<div class="wa-video-caption-text">${Un(oe)}</div>`:""}
              ${oe?Fn(oe):""}
              ${xe}
            </div>
          </div>
        `}let ue=r.body&&r.body!=="[Audio enviado]"?r.body:"",qe=ue?Fn(ue):"",L=M>0?h[M-1]:null,F=!!L&&L.sender_type===r.sender_type&&L.sender_name===r.sender_name,G=!w&&!R&&r.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(r.sender_name||"")?"T\xFA":r.sender_name,le=r.id===t.lastSentMessageId?"is-just-sent":"";return`
        <div class="chat-msg-row ${w?"incoming":"outgoing"} ${R?"is-chatbot":""} ${F?"is-grouped":""} ${le} ${ce}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(ue)}" data-media-type="${r.media_type||"none"}" data-media-url="${r.media_url||""}" data-is-incoming="${w}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
          <div class="chat-swipe-indicator-reply">${k("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${D?"latest-target":""}">
            ${ge}
            ${!F||R||r.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${R?k("bot",12):r.sender_type==="broadcast"?k("megaphone",12):""}
                      <span>${O(G)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${oi(r.delivery_via)}</span>
                  </div>`:""}
            ${A}
            ${hs(r)}
            ${r.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ue?`<div class="chat-msg-text">${Un(ue)}</div>`:""}
            ${r.is_deleted?"":qe}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${r.time_label}</span>
              ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${w?"":wt(r.delivery_status,r.id)}
            </div>
            ${xe}
          </div>
        </div>
      `},H="",C=h.map((r,M)=>{let w="",R=r.created_at?new Date(r.created_at):null;if(R&&!Number.isNaN(R.getTime())){let D=ya(R);D!==H&&(H=D,w=`<div class="chat-date-separator" role="separator"><span>${ba(R)}</span></div>`)}return w+B(r,M)}).join("");return`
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

      ${ys(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"whatsapp",label:s?`WhatsApp 1 \xB7 ${d(s.id)}`:"WhatsApp 1",badge:"1"},{id:"whatsapp2",label:c?`WhatsApp 2 \xB7 ${d(c.id)}`:"WhatsApp 2 (Sin vincular)",badge:"2"},{id:"facebook",label:"Messenger",badge:""},{id:"instagram",label:"Instagram",badge:""},{id:"tiktok",label:"TikTok",badge:""}].map(r=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${u===r.id?"active":""} js-filter-channel"
                    data-channel="${r.id}"
                    title="${O(r.label)}"
                    aria-label="${O(r.label)}"
                  >
                    <span class="channel-icon-wrap">
                      ${Ze(r.id,17)}
                      ${r.badge?`<span class="channel-slot-badge">${r.badge}</span>`:""}
                    </span>
                  </button>
                `).join("")}
            </div>

            ${a.length>2&&u==="whatsapp"?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(r=>{let M=d(r.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===r.id?"active":""} js-filter-account" data-account-id="${O(r.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${O(M)}</span>
                        </button>`}).join("")}
                  </div>`:""}

            ${(()=>{let r=bi(),M=kt();return`
            <!-- Bloque colapsable M3: Estados + Buscar + Bot\xF3n Estados -->
            <div id="m3-inbox-filters-collapsible" class="m3-inbox-filters-collapsible ${r?"is-collapsed":""}">
              <div class="m3-inbox-filters-collapsible-inner">
                <div class="m3-olt-filter-strip" role="group" aria-label="Filtrar por estado">
                  ${M.map(w=>{let R=w.kind==="olt"?t.conversations.filter(U=>Tt(U)===w.matchValue).length:t.conversations.filter(U=>ct(U.tags_json).some(J=>J.toLowerCase()===w.matchValue.toLowerCase())||U.tag&&U.tag.toLowerCase()===w.matchValue.toLowerCase()).length,D=w.kind==="olt"?`__olt:${w.matchValue}`:w.matchValue,I=t.tagFilter.toLowerCase()===D.toLowerCase();return`
                        <button
                          type="button"
                          class="m3-olt-chip ${w.kind==="olt"?`is-${w.matchValue}`:"is-custom"} ${I?"active-filter":""} js-filter-tag"
                          data-tag="${I?"":O(D)}"
                          style="--chip-color:${w.color};"
                          title="Filtrar chats: ${O(w.label)} (${R})"
                        >
                          <i class="${w.icon}" aria-hidden="true"></i>
                          <span class="m3-olt-chip-label">${O(w.label)}</span>
                          <span class="m3-olt-chip-count">${R}</span>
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
                    value="${O(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${T||(u==="facebook"?i.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${Ze("facebook",22)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${i.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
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
                    `:u==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${Ze("instagram",22)}</span>
                      <strong>${i.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${i.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${i.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${k("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${k("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:u==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${Ze("tiktok",22)}</span>
                      <strong>${i.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${i.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${i.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${k("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:u==="whatsapp2"?c?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Ze("whatsapp2",22)}</span>
                      <strong>WhatsApp 2 activo</strong>
                      <p>Cuenta vinculada: ${O(d(c.id)||c.phone_number||"L\xEDnea 2")}. Los mensajes se mostrar\xE1n aqu\xED en vivo.</p>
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
                    `:u==="whatsapp"?i.wa_qr_status!=="connected"&&!s?`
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
                      <p>N\xFAmero vinculado: ${O(i.wa_qr_phone||(s?d(s.id):"WhatsApp"))}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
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
                <div class="conv-avatar ${(()=>{let r=Tt(f);return r?`is-olt-${r}`:""})()}" style="background:${f.avatar_color};width:38px;height:38px;font-size:0.82rem;">
                  ${f.avatar_url?`<img src="${O(f.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${wn(f.contact_name,"WA")}</span>`}
                  ${un(f,"avatar")}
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
                    ${b.length>0?b.map(r=>bn(r,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(rt.get(f.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${f.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${rt.get(f.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${k("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${rt.get(f.id)==="human"?"Humano":rt.get(f.id)==="paused"?"Pausado":"Bot"}</span>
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
                  <span class="chat-btn-label-desktop">${(()=>{let r=Bt(f);return r?`Cliente (${r.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let r=Bt(f);if(!r)return"";let M=r.status==="suspended",w=Number(r.balance||0),R=D=>typeof window.formatCurrency=="function"?window.formatCurrency(D):`S/ ${Number(D||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${M?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${M?"#ef4444":"#10b981"};">
                      ${M?"Suspendido":r.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${O(r.customerCode||"CLI")}</strong>
                    <span>\xB7 ${O(r.serviceName||r.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${w>0?"#f59e0b":"var(--text-muted)"};font-weight:${w>0?"700":"500"};">\xB7 Saldo: ${R(w)}</span>
                    ${r.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${O(r.napCode)}</span>`:""}
                    ${r.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${O(r.assignedIp)}</span>`:""}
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
                    <span class="chat-pinned-banner-text">${O(f.pinned_message_body||"Mensaje fijado")}</span>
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
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${O(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${k("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${k("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${k("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${h.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${k("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${C}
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
                          <span>Respondiendo a <strong>${O(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${k("image",12)} Foto:</span> `:""}${O(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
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
                          <span>${Ut(t.pendingAttachment.media_type)} listo</span>
                        </span>
                        <strong class="m3-media-filename">${O(t.pendingAttachment.media_filename)}</strong>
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

                  ${(()=>{let M=(f?rt.get(f.id)||"bot":"human")==="bot",w=!n||M?"disabled":"",R=!n||M?'aria-disabled="true"':'aria-disabled="false"',D=M?"Bot activo \u2014 cambia a Humano para escribir...":"Escribe tu mensaje aqu\xED...";return`
                  <!-- Aviso de bloqueo cuando el Bot IA est\xE1 activo -->
                  <div id="chat-bot-lock-banner" class="chat-bot-lock-banner" style="display:${M?"flex":"none"};" role="status">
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

                  <form id="chat-composer-form" class="chat-composer-form ${M?"is-bot-locked":""}" style="${M?"display:none;":""}">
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
                        placeholder="${D}"
                        ${w}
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
                            ${R}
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
                            ${R}
                          >
                            <i class="ri-emotion-happy-line"></i>
                          </button>

                          <button
                            type="button"
                            class="chat-composer-qr-pill chat-pill-qr-desktop"
                            id="btn-open-quick-replies-inline"
                            title="Respuestas r\xE1pidas (/)"
                            aria-label="Respuestas r\xE1pidas"
                            ${R}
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
                            ${w}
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

              ${(()=>{let r=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||r&&!t.crmPanelClosedByUser))return"";let w=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),R=Bt(f),D=t.notes.filter(I=>I.conversation_id===f.id);return Rn({conv:f,customer:R,activeTab:w,tags:t.tags,notes:D,messages:h,oltBadgeHtml:un(f,"avatar"),oltStatusKey:Tt(f),draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${Ze(u,24)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${u==="facebook"?"Facebook Messenger":u==="instagram"?"Instagram Direct":u==="tiktok"?"TikTok Business":u==="whatsapp2"?c?`WhatsApp 2 \xB7 ${O(d(c.id))}`:"WhatsApp \xB7 Cuenta 2":s?`WhatsApp 1 \xB7 ${O(d(s.id))}`:"WhatsApp 1"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${u==="facebook"?`Atiende mensajes directos y comentarios de ${i.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:u==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":u==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":u==="whatsapp2"?c?"Elige una conversaci\xF3n de la izquierda o inicia un chat desde tu segunda l\xEDnea de WhatsApp.":"Vincula una segunda cuenta de WhatsApp en Conexiones para atender dos n\xFAmeros en paralelo.":"Elige un chat de la izquierda o inicia uno nuevo para responder en tiempo real."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${k("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${u==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${k("refresh",14)}<span>Sincronizar</span></button>`:u==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${k("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-wa">${k("refresh",14)}<span>Sincronizar</span></button>`}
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
  `}function ot(t){let{sub:e,apiFetch:n,refreshInbox:i,editingItem:o,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let c=o?.media_url||"",u=o?.media_filename||"",d=o?.media_mimetype||"";(()=>{let f=s.querySelector("#qr-media-type")?.value||o?.media_type||"none";s.innerHTML=`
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
              ${o?`Editando comando /${o.shortcut}`:"Nueva Respuesta Autom\xE1tica (/)"}
            </strong>
            ${o?'<button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit-qr">Cancelar edici\xF3n</button>':""}
          </div>

          <div class="config-grid-3">
            <div class="form-group">
              <label class="form-label" for="qr-shortcut">Comando (sin /) *</label>
              <input type="text" id="qr-shortcut" class="form-control" placeholder="ej. catalogo" value="${o?.shortcut||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-title">T\xEDtulo descriptivo *</label>
              <input type="text" id="qr-title" class="form-control" placeholder="ej. Cat\xE1logo PDF 2026" value="${o?.title||""}" required />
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
            <label class="form-label" for="qr-media-file">Subir archivo de ${Ut(f)} (se enviar\xE1 por WhatsApp)</label>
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
                <span>${u?`Archivo: ${u}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${o?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${k("save",14)}
              <span>${o?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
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
                            <span>${Ut(m.media_type)}: ${m.media_filename||"Adjunto"}</span>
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
    `,s.querySelectorAll(".js-modal-use-qr").forEach(m=>{m.addEventListener("click",()=>{let T=Number(m.getAttribute("data-id")),B=e.quickReplies.find(H=>H.id===T);B&&a&&(a(B),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:a})});let h=s.querySelector("#qr-media-type"),v=s.querySelector("#qr-media-upload-row");h?.addEventListener("change",()=>{v&&(v.style.display=h.value==="none"?"none":"flex")});let b=s.querySelector("#qr-media-file");b?.addEventListener("change",async()=>{let m=b.files?.[0];if(!m)return;c=await pn(m),u=m.name,d=m.type||"application/octet-stream";let T=s.querySelector("#qr-media-status-badge");T&&(T.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${u}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async m=>{m.preventDefault();let T=s.querySelector("#qr-shortcut").value.trim(),B=s.querySelector("#qr-title").value.trim(),H=s.querySelector("#qr-body").value.trim(),C=s.querySelector("#qr-media-type").value;if(C!=="none"&&!c){j("Suba un archivo multimedia",`Seleccione un archivo de ${Ut(C)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let _={shortcut:T,title:B,body:H,media_type:C,media_url:C==="none"?"":c,media_filename:C==="none"?"":u,media_mimetype:C==="none"?"":d};o?(await n(`/api/inbox/quick-replies/${o.id}`,{method:"PUT",body:JSON.stringify(_)}),j("Respuesta actualizada",`El comando /${T} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(_)}),j("Respuesta creada",`El comando /${T} ya est\xE1 disponible con /.`,"success")),await i(),ot({sub:e,apiFetch:n,refreshInbox:i})}catch(_){j("Error guardando respuesta",_.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(m=>{m.addEventListener("click",()=>{let T=Number(m.getAttribute("data-id")),B=e.quickReplies.find(H=>H.id===T);B&&ot({sub:e,apiFetch:n,refreshInbox:i,editingItem:B})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(m=>{m.addEventListener("click",async()=>{let T=Number(m.getAttribute("data-id")),B=m.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${T}`,{method:"DELETE"}),j("Respuesta eliminada",`Se elimin\xF3 /${B}.`,"info"),await i(),ot({sub:e,apiFetch:n,refreshInbox:i})}catch(H){j("Error al eliminar",H.message,"danger")}})})})(),s.open||s.showModal()}function Ft(t){let{sub:e,apiFetch:n,refreshInbox:i,editingTag:o}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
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
          <input type="text" id="tag-crud-name" class="form-control" placeholder="Ej. Cliente Mayorista" value="${o?.name||""}" required />
        </div>
        <div class="form-group" style="width:130px;">
          <label class="form-label" for="tag-crud-color">Color del Punto</label>
          <div class="color-picker-row" style="padding:0.25rem 0.5rem;">
            <input type="color" id="tag-crud-color" value="${o?.color||"#10b981"}" style="width:28px;height:28px;" />
            <input type="text" id="tag-crud-color-txt" value="${o?.color||"#10b981"}" readonly style="font-size:0.78rem;" />
          </div>
        </div>
        <div class="form-group" style="width:140px;">
          <label class="form-label" for="tag-crud-scope">\xC1mbito</label>
          <select id="tag-crud-scope" class="form-select">
            <option value="both" ${o?.scope==="both"?"selected":""}>Chats y Usuarios</option>
            <option value="chat" ${o?.scope==="chat"?"selected":""}>Solo Chats</option>
            <option value="user" ${o?.scope==="user"?"selected":""}>Solo Usuarios</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="height:38px;">
          ${k("save",14)}
          <span>${o?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(u=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${bn(u.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${u.scope==="chat"?"Chats":u.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${u.id}">
                  ${k("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${u.id}" data-name="${u.name}">
                  ${k("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),c=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{c&&(c.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async u=>{u.preventDefault();let d=a.querySelector("#tag-crud-name").value.trim(),g=s?.value||"#6366f1",f=a.querySelector("#tag-crud-scope").value;try{o?(await n(`/api/inbox/tags/${o.id}`,{method:"PUT",body:JSON.stringify({name:d,color:g,scope:f})}),j("Etiqueta actualizada",`Se actualiz\xF3 "${d}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:d,color:g,scope:f})}),j("Etiqueta creada",`La etiqueta "${d}" est\xE1 lista para usarse.`,"success")),await i(),Ft({sub:e,apiFetch:n,refreshInbox:i})}catch(h){j("Error guardando etiqueta",h.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(u=>{u.addEventListener("click",()=>{let d=Number(u.getAttribute("data-id")),g=e.tags.find(f=>f.id===d);g&&Ft({sub:e,apiFetch:n,refreshInbox:i,editingTag:g})})}),a.querySelectorAll(".js-delete-tag-item").forEach(u=>{u.addEventListener("click",async()=>{let d=Number(u.getAttribute("data-id"));try{await n(`/api/inbox/tags/${d}`,{method:"DELETE"}),await i(),Ft({sub:e,apiFetch:n,refreshInbox:i})}catch(g){j("Error al eliminar etiqueta",g.message,"danger")}})}),a.open||a.showModal()}function vi(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${ra(t,e)}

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
  `}function vs(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var mn=null,gn=null,Wt=null;function yn(){mn!==null&&(window.clearInterval(mn),mn=null),gn!==null&&(window.clearInterval(gn),gn=null),Wt!==null&&(Wt.close(),Wt=null)}var et=new Map,jt=0;function wi(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,i=e.createOscillator(),o=e.createGain();i.type="sine",i.frequency.setValueAtTime(880,n),o.gain.setValueAtTime(.2,n),o.gain.exponentialRampToValueAtTime(.001,n+.14),i.connect(o),o.connect(e.destination),i.start(n),i.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function ws(t,e){if(wi(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function si(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${O(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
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
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${O(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${O(t.mediaTitle||"Archivo Adjunto")}</strong>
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
        <a href="${t.mediaUrl}" download="${O(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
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
  `,document.body.appendChild(e);let i=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",i),e.addEventListener("click",o=>{(o.target===e||o.target.classList.contains("lightbox-content-body"))&&i()}),t.mediaType==="image"){let o=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{o=Math.min(3,o+.3),a&&(a.style.transform=`scale(${o})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{o=Math.max(.4,o-.3),a&&(a.style.transform=`scale(${o})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{o=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let o=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),c=e.querySelector(".js-theater-scrub"),u=e.querySelector(".js-theater-time"),d=e.querySelector(".js-theater-speed"),g=e.querySelector(".js-theater-mute"),f=e.querySelector(".js-theater-fullscreen");if(o){let h=C=>{if(isNaN(C)||!isFinite(C))return"0:00";let _=Math.floor(C/60),r=Math.floor(C%60);return`${_}:${r<10?"0":""}${r}`},v=()=>{if(u&&(u.textContent=`${h(o.currentTime)} / ${h(o.duration||0)}`),s&&o.duration){let C=Math.min(100,o.currentTime/o.duration*100);s.style.width=`${C}%`}};o.addEventListener("timeupdate",v),o.addEventListener("loadedmetadata",v);let b=()=>{o.paused?(o.play().catch(()=>{}),a&&(a.innerHTML=k("pause",18))):(o.pause(),a&&(a.innerHTML=k("play",18)))};if(a?.addEventListener("click",b),o.addEventListener("click",b),o.addEventListener("ended",()=>{a&&(a.innerHTML=k("play",18))}),c){let C=_=>{let r=c.getBoundingClientRect(),w=Math.max(0,Math.min(r.width,_.clientX-r.left))/r.width;o.duration&&(o.currentTime=w*o.duration,v())};c.addEventListener("click",C)}let m=[1,1.25,1.5,2],T=0;d?.addEventListener("click",()=>{T=(T+1)%m.length;let C=m[T];o.playbackRate=C,d&&(d.textContent=`${C}x`)}),g?.addEventListener("click",()=>{o.muted=!o.muted,g&&(g.innerHTML=o.muted?k("volumeX",17):k("volume2",17))}),f?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let B=C=>{C.key===" "||C.code==="Space"?(C.preventDefault(),b()):C.key==="ArrowRight"?o.currentTime=Math.min(o.duration||0,o.currentTime+5):C.key==="ArrowLeft"?o.currentTime=Math.max(0,o.currentTime-5):C.key==="m"||C.key==="M"?(o.muted=!o.muted,g&&(g.innerHTML=o.muted?k("volumeX",17):k("volume2",17))):(C.key==="f"||C.key==="F")&&f?.click()};window.addEventListener("keydown",B),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",B)})}}}function xs(t,e){t.querySelectorAll(".chat-msg-row").forEach(i=>{let o=0,a=0,s=!1,c=0,u=i.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");u&&(i.addEventListener("touchstart",d=>{d.touches.length===1&&(o=d.touches[0].clientX,a=d.touches[0].clientY,s=!1,c=0,u.style.transition="none")},{passive:!0}),i.addEventListener("touchmove",d=>{if(d.touches.length!==1)return;let g=d.touches[0].clientX-o,f=d.touches[0].clientY-a;if(!s&&Math.abs(g)>10&&Math.abs(g)>Math.abs(f)*1.2&&(s=!0),s){let h=Math.sign(g)*Math.min(80,Math.pow(Math.abs(g),.85)*2.2);c=g,u.style.transform=`translateX(${h}px)`,i.classList.toggle("swipe-active",Math.abs(h)>35)}},{passive:!0}),i.addEventListener("touchend",()=>{if(s&&(u.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",u.style.transform="translateX(0)",i.classList.remove("swipe-active"),Math.abs(c)>55)){let d=Number(i.getAttribute("data-id")||0),g=i.getAttribute("data-sender")||"Mensaje",f=i.getAttribute("data-body")||"",h=i.getAttribute("data-media-type")||"none",v=i.getAttribute("data-media-url")||"";d&&(navigator.vibrate&&navigator.vibrate(35),e({id:d,sender:g,body:f,media_type:h,media_url:v}))}},{passive:!0}))})}function Wn(t){let{messageId:e,body:n,mediaType:i,mediaUrl:o,mediaFilename:a,sub:s,apiFetch:c,refreshInbox:u}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let d=new Set,g="",f=document.createElement("div");f.id="crm-forward-modal-overlay",f.className="system-confirm-overlay";let h="";i==="image"&&o?h=`
      <img src="${o}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${k("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(n||"Foto de WhatsApp")}</span>
      </div>
    `:i==="video"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${k("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${k("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(n||"Video")}</span>
      </div>
    `:i==="audio"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${k("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:i==="document"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${k("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(a||"Archivo adjunto")}</span>
      </div>
    `:h=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${O(n)}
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
  `,document.body.appendChild(f);let v=f.querySelector("#forward-contacts-container"),b=f.querySelector("#forward-search-input"),m=f.querySelector("#btn-confirm-forward"),T=f.querySelector("#forward-confirm-text"),B=f.querySelector("#forward-selected-count"),H=()=>{let r=g.toLowerCase().trim(),M=s.conversations.filter(w=>r?w.contact_name.toLowerCase().includes(r)||w.contact_handle.toLowerCase().includes(r):!0);if(M.length===0){v.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}v.innerHTML=M.map(w=>{let R=d.has(w.id),D=w.contact_name?w.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${R?"is-selected":""}" data-conv-id="${w.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${R?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${D}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${O(w.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${O(w.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${w.channel}
            </span>
          </div>
        `}).join(""),v.querySelectorAll(".forward-contact-item").forEach(w=>{w.addEventListener("click",()=>{let R=Number(w.getAttribute("data-conv-id"));R&&(d.has(R)?d.delete(R):d.add(R),C(),H())})})},C=()=>{let r=d.size;B.textContent=`${r} chat${r===1?"":"s"} seleccionado${r===1?"":"s"}`,r===0?(m.disabled=!0,T.textContent="Reenviar"):r===1?(m.disabled=!1,T.textContent="Reenviar a 1 chat"):(m.disabled=!1,T.textContent=`Reenviar a ${r} chats`)};b?.addEventListener("input",()=>{g=b.value,H()});let _=()=>f.remove();f.querySelector("#btn-close-forward-modal")?.addEventListener("click",_),f.querySelector("#btn-cancel-forward")?.addEventListener("click",_),f.addEventListener("click",r=>{r.target===f&&_()}),m.addEventListener("click",async()=>{if(d.size!==0){m.disabled=!0,m.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await c(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(d)})}),j("Mensaje reenviado",`El mensaje fue reenviado a ${d.size} chat(s) con \xE9xito.`,"success"),_(),await u()}catch(r){j("Error al reenviar",r.message||"No se pudo reenviar el mensaje","danger"),m.disabled=!1,C()}}}),H(),setTimeout(()=>b?.focus(),80)}function Es(t){let{sub:e,apiFetch:n,refreshInbox:i}=t;document.getElementById("inbox-new-contact-modal")?.remove();let o=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(g=>g&&g.platform==="whatsapp"):[],a=e.channelFilter==="whatsapp2"&&o[1]?.id?o[1].id:e.accountFilter||e.connections?.octuvia_whatsapp_account_id||o[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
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
        ${o.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${o.map(g=>{let f=g.display_name||g.name||g.phone_number||g.id,h=g.phone_number&&g.phone_number!==f?` (${g.phone_number})`:"";return`<option value="${O(g.id)}" ${g.id===a?"selected":""}>${O(f+h)}</option>`}).join("")}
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
  `,document.body.appendChild(s);let c=g=>{g.key==="Escape"&&(g.stopPropagation(),u())};window.addEventListener("keydown",c);let u=()=>{window.removeEventListener("keydown",c),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",u),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",u),s.addEventListener("click",g=>{g.target===s&&u()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async g=>{g.preventDefault();let f=s.querySelector("#new-contact-name"),h=s.querySelector("#new-contact-phone"),v=s.querySelector("#btn-submit-new-contact"),b=f.value.trim(),m=h.value.trim(),T=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!b||!m))try{v.disabled=!0,v.textContent="Iniciando chat...";let B=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:b,contact_handle:m,channel:"whatsapp",...T?{octuvia_account_id:T}:{}})});u(),e.selectedConversationId=B.id,await i(),j("Chat Abierto",`Conversaci\xF3n lista con ${b}.`,"success")}catch(B){v.disabled=!1,v.textContent="Comenzar Chat",j("Error al iniciar chat",B.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var ie=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function At(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function xi(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=ie.audio,i=!n.paused&&!n.ended,o=n.duration||0,a=n.currentTime||0,s=o>0?a/o*100:0;if(ie.currentMessageId){let u=document.querySelector(`.chat-msg-row[data-id="${ie.currentMessageId}"] .wa-audio-bubble`);if(u){let d=u.querySelector(".js-wa-audio-toggle"),g=u.querySelector(".js-wa-audio-fill"),f=u.querySelector(".js-wa-audio-time"),h=u.querySelector(".js-wa-audio-speed");d&&(d.innerHTML=i?k("pause",16):k("play",16)),g&&(g.style.width=`${s}%`),f&&(f.textContent=i||a>0?At(a):At(o)),h&&(h.textContent=`${ie.playbackRate}x`),i?u.classList.add("playing"):u.classList.remove("playing")}}let c=document.getElementById("nexus-floating-audio-bar");if(c){let d=window.__nexusCurrentSubState?.selectedConversationId!==ie.conversationId,g=ie.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${ie.currentMessageId}"]`):!1;if(!!ie.currentSrc&&(d||!g)){c.style.display="flex";let h=c.querySelector(".js-floating-audio-toggle"),v=c.querySelector(".js-floating-audio-sender"),b=c.querySelector(".js-floating-audio-fill"),m=c.querySelector(".js-floating-audio-time"),T=c.querySelector(".js-floating-audio-speed");h&&(h.innerHTML=i?k("pause",18):k("play",18)),v&&(v.innerHTML=`${k("mic",13)} <span>${O(ie.senderName||"Nota de voz")}</span>`),b&&(b.style.width=`${s}%`),m&&(m.textContent=`${At(a)} / ${At(o)}`),T&&(T.textContent=`${ie.playbackRate}x`)}else c.style.display="none"}},e=ie.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),ie.currentSrc=null,ie.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function ks(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,xi();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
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
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let i=ie.audio;i.paused?i.play().catch(()=>{}):i.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let i=e?.querySelector(".js-floating-audio-track");if(!i)return;let o=i.getBoundingClientRect(),a=n.clientX-o.left,s=Math.max(0,Math.min(1,a/o.width));ie.audio.duration&&(ie.audio.currentTime=s*ie.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),ie.playbackRate===1?ie.playbackRate=1.5:ie.playbackRate===1.5?ie.playbackRate=2:ie.playbackRate=1,ie.audio.playbackRate=ie.playbackRate;let i=e?.querySelector(".js-floating-audio-speed");i&&(i.textContent=`${ie.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),ie.audio.pause(),ie.currentSrc=null,ie.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let i=window.__nexusCurrentSubState,o=window.__nexusCurrentRerender;ie.conversationId&&i&&o&&i.selectedConversationId!==ie.conversationId&&(i.selectedConversationId=ie.conversationId,o())}))}function Ss(t=document,e){xi(),t.querySelectorAll(".wa-audio-bubble").forEach(i=>{let o=i.closest(".chat-msg-row"),a=o?Number(o.getAttribute("data-id")):0,s=o?.getAttribute("data-sender")||"Nota de voz",c=i.getAttribute("data-audio-src")||o?.getAttribute("data-media-url")||"",u=i.querySelector(".js-wa-audio-toggle"),d=i.querySelector(".js-wa-audio-fill"),g=i.querySelector(".js-wa-audio-track"),f=i.querySelector(".js-wa-audio-time"),h=i.querySelector(".js-wa-audio-speed");if(!(!u||!c)){if(ie.currentMessageId===a&&ie.currentSrc===c){let v=ie.audio,b=!v.paused&&!v.ended;u.innerHTML=b?k("pause",16):k("play",16),b&&i.classList.add("playing");let m=v.duration||0,T=v.currentTime||0,B=m>0?T/m*100:0;d&&(d.style.width=`${B}%`),f&&(f.textContent=b||T>0?At(T):At(m)),h&&(h.textContent=`${ie.playbackRate}x`)}u.addEventListener("click",v=>{v.stopPropagation();let b=ie.audio;ie.currentSrc===c?b.paused?b.play().catch(()=>{}):b.pause():(b.pause(),ie.currentSrc=c,ie.currentMessageId=a,ie.conversationId=e?.selectedConversationId||null,ie.senderName=s,b.src=c,b.playbackRate=ie.playbackRate,b.play().catch(()=>{}))}),g?.addEventListener("click",v=>{v.stopPropagation();let b=ie.audio;ie.currentSrc!==c&&(b.pause(),ie.currentSrc=c,ie.currentMessageId=a,ie.conversationId=e?.selectedConversationId||null,ie.senderName=s,b.src=c,b.playbackRate=ie.playbackRate);let m=g.getBoundingClientRect(),T=v.clientX-m.left,B=Math.max(0,Math.min(1,T/m.width));b.duration&&(b.currentTime=B*b.duration),b.paused&&b.play().catch(()=>{})}),h?.addEventListener("click",v=>{v.stopPropagation(),ie.playbackRate===1?ie.playbackRate=1.5:ie.playbackRate===1.5?ie.playbackRate=2:ie.playbackRate=1,ie.audio.playbackRate=ie.playbackRate,h.textContent=`${ie.playbackRate}x`})}})}function Ts(t){let{messageId:e,currentBody:n,apiFetch:i,refreshInbox:o}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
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
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${O(n)}</textarea>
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
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let c=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",c),a.querySelector("#btn-cancel-edit")?.addEventListener("click",c),a.addEventListener("click",d=>{d.target===a&&c()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async d=>{d.preventDefault();let g=s.value.trim();if(!g)return;let f=a.querySelector("#btn-submit-edit");f.disabled=!0,f.textContent="Guardando...";try{await i(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:g})}),c(),await o(),j("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(h){f.disabled=!1,f.textContent="Guardar Cambios",j("Error al editar",h.message||"No se pudo editar el mensaje","danger")}})}function $s(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${O(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let i=Math.max(0,Math.min(100,Math.round(n))),o=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");o&&(o.style.width=`${i}%`),a&&(a.textContent=`${i}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function Ls(t,e,n){return new Promise((i,o)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),c=s?JSON.parse(s)?.token:"";c&&a.setRequestHeader("Authorization",`Bearer ${c}`);let u=localStorage.getItem("turbonetwork_active_tenant")||"";u&&a.setRequestHeader("x-tenant-id",u)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?i(s):o(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>o(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var Qe=null,ri=!1,ci=new WeakMap,Vn=!1,St="",xt=null,lt=0,li=null;function Ms(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.value=660,i.gain.setValueAtTime(1e-4,e.currentTime),i.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(i),i.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function Ei(){document.getElementById("wa-conn-banner")?.remove()}function Cs(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${k("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${k("close",14)}</button>
  `}function di(t){if(!t)return;if(t==="connected"){xt!==null&&(window.clearTimeout(xt),xt=null);let i=Vn&&St!==""&&St!=="connected";Vn=!0,St=t,Ei(),i&&j("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=St==="connected"||Vn;if(St=t,!e)return;Cs(t),xt!==null&&window.clearTimeout(xt);let n=t==="awaiting_scan"||t==="disconnected";xt=window.setTimeout(()=>{if(xt=null,St!=="connected"){Ms();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Kn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(lt=0);let i=n>=260||lt>0;t.style.display=i?"inline-flex":"none";let o=t.querySelector(".chat-jump-bottom-count");o&&(o.textContent=lt>0?String(lt):"",o.style.display=lt>0?"inline-flex":"none")}function Is(){ri||(ri=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&Qe){t.stopPropagation();let c=n.getAttribute("data-id");if(!c)return;n.disabled=!0;try{await Qe.apiFetch(`/api/inbox/messages/${c}/retry`,{method:"POST"}),await Qe.refreshInbox()}catch(u){n.disabled=!1,j("No se pudo reintentar",u.message,"danger")}return}let i=e.closest(".js-retry-media");if(i){t.stopPropagation();let c=i.closest(".wa-media-failed"),u=c?ci.get(c):void 0;if(c&&u){let d=`r=${Date.now()}`;c.innerHTML=u.replace(/(src=")([^"]+)(")/g,(g,f,h,v)=>`${f}${h}${h.includes("?")?"&":"?"}${d}${v}`),c.classList.remove("wa-media-failed"),c.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&Qe){t.stopPropagation(),Qe.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){Ei();return}let o=e.closest(".js-react-msg");if(o){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),u=c?.getAttribute("data-for");c?.remove();let d=o.getAttribute("data-id")||"";if(u===d)return;let g=document.createElement("div");g.id="msg-reaction-popover",g.className="msg-reaction-popover",g.setAttribute("data-for",d),g.setAttribute("role","menu"),g.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(v=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${v}" aria-label="Reaccionar con ${v}">${v}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${k("close",13)}</button>`,document.body.appendChild(g);let f=o.getBoundingClientRect(),h=g.offsetWidth||260;g.style.top=`${Math.max(8,f.top-48)}px`,g.style.left=`${Math.min(window.innerWidth-h-8,Math.max(8,f.left-h/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&Qe){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),u=c?.getAttribute("data-for"),d=a.getAttribute("data-emoji")||"";if(c?.remove(),!u)return;try{await Qe.apiFetch(`/api/inbox/messages/${u}/reaction`,{method:"POST",body:JSON.stringify({emoji:d})}),await Qe.refreshInbox()}catch(g){j("No se pudo reaccionar",g.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&Qe){t.stopPropagation();let c=document.getElementById("chat-messages-scroller"),u=c?.scrollHeight??0,d=c?.scrollTop??0;s.disabled=!0,Qe.sub.messageLimit=(Qe.sub.messageLimit||250)+250;try{await Qe.refreshInbox();let g=document.getElementById("chat-messages-scroller");g&&(g.scrollTop=g.scrollHeight-u+d)}catch(g){j("No se pudieron cargar mensajes anteriores",g.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let c=document.getElementById("chat-messages-scroller");c&&c.scrollTo({top:c.scrollHeight,behavior:"smooth"}),lt=0,Kn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(ci.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Jn(!0))},!0))}function ki(t){let{sub:e,apiFetch:n,refreshInbox:i,goToConnectionsTab:o,rerender:a}=t;if(Qe={sub:e,apiFetch:n,refreshInbox:i,goToConnectionsTab:o},Is(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let l=String(e.connections.wa_qr_status);l!==St&&di(l)}li!==e.selectedConversationId&&(lt=0,li=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Kn,{passive:!0}),window.setTimeout(Kn,60);let c=[],u=-1,d=document.getElementById("chat-search-input"),g=document.getElementById("chat-search-count"),f=l=>{c.forEach(y=>y.classList.remove("chat-search-current"));let p=c[u];p&&(p.classList.add("chat-search-current"),l&&p.scrollIntoView({block:"center",behavior:"smooth"})),g&&(g.textContent=c.length>0?`${u+1} de ${c.length}`:d?.value.trim()?"Sin resultados":"")},h=l=>{document.querySelectorAll(".chat-search-hit").forEach(y=>y.classList.remove("chat-search-hit","chat-search-current")),c=[];let p=(e.messageSearch?.query||"").trim().toLowerCase();p&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(y=>{(y.textContent||"").toLowerCase().includes(p)&&(y.classList.add("chat-search-hit"),c.push(y))}),u=c.length>0?c.length-1:-1,f(l)},v=l=>{c.length!==0&&(u=(u+l+c.length)%c.length,f(!0))},b=document.getElementById("btn-toggle-conv-bot-mode");if(b){let l=Number(b.dataset.convId||0),p=l>0?rt.get(l):void 0;Dn(p||"bot"),l>0&&n(`/api/bot/conversations/${l}/state`).then(y=>{let S=y?.state?.mode||"bot";rt.set(l,S),Dn(S)}).catch(()=>{}),b.addEventListener("click",async()=>{if(!l)return;let S=(b.dataset.mode||"bot")==="bot"?"human":"bot";try{let $=(await n(`/api/bot/conversations/${l}/mode`,{method:"PUT",body:JSON.stringify({mode:S})}))?.state?.mode||S;rt.set(l,$),Dn($),j($==="human"?"Atenci\xF3n Humana":"Bot Activo",$==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(E){j("Error",E.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{sa(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Yt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Yt()}),pa(),ma(()=>{e.mobileView="list",a()}),ga(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let l=e.conversations.find(y=>y.id===e.selectedConversationId);if(!l)return;let p=l.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${l.id}/status`,{method:"PATCH",body:JSON.stringify({status:p})}),l.conversation_status=p,j(p==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(y){j("Error",y.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let l=e.conversations.find(p=>p.id===e.selectedConversationId);l&&Xt(l,async()=>{await i()})});let m=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let l=e.conversations.find(y=>y.id===e.selectedConversationId);if(!l?.octuvia_conversation_id)return;let p=Date.now();p-m<8e3||(m=p,n(`/api/inbox/conversations/${l.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let l=!e.messageSearch?.open;e.messageSearch={open:l,query:l&&e.messageSearch?.query||""},a(),l&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>v(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>v(-1));let T=null;d?.addEventListener("input",()=>{e.messageSearch={open:!0,query:d.value},T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>h(!0),180)}),d?.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),v(l.shiftKey?-1:1)):l.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&h(!1),yn(),vs(),ks({sub:e,rerender:a}),Ss(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&et.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(l=>{l.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let B=l=>{let p=document.getElementById("chat-composer-input"),y=document.getElementById("slash-command-popover");if(y&&(y.style.display="none"),l.media_type&&l.media_type!=="none"&&l.media_url){e.pendingAttachment={media_type:l.media_type,media_url:l.media_url,media_filename:l.media_filename||`${l.shortcut}`,media_mimetype:l.media_mimetype||"application/octet-stream"},a();let S=document.getElementById("chat-composer-input");S&&(S.value=l.body,S.focus())}else p&&(p.value=l.body,p.focus())},H=0,C=!1,_=null,r=async(l=!1)=>{if(C)return;if(!document.querySelector(".inbox-workspace-100vh")){yn();return}C=!0;let p=document.activeElement,y=p&&(p.id==="inbox-search-input"||p.id==="chat-composer-input"||p.id==="new-conv-note-input");try{let S=!1;try{let de=await n("/api/inbox/sync-status"),ne=!!e.waSync?.active;if(e.waSync=de,de.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Pe,detail:Ue,title:tt}=yi(de),Ke=document.getElementById("wa-sync-title"),ze=document.getElementById("wa-sync-detail"),Ye=document.getElementById("wa-sync-bar-fill");Ke&&(Ke.textContent=tt),ze&&(ze.textContent=Ue),Ye&&(Ye.style.width=`${Pe}%`)}if(!l&&Date.now()-H<2e3)return}else if(ne){S=!0;let ke=document.getElementById("wa-sync-banner");ke&&ke.remove()}}catch{}H=Date.now();let E=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",$=await n(E);if(jt===0)jt=$.messages.reduce((de,ne)=>Math.max(de,ne.id),0);else{let de=$.messages.filter(ne=>ne.id>jt&&ne.sender_type==="contact");if(de.length>0){let ne=de[de.length-1];jt=$.messages.reduce((ke,Pe)=>Math.max(ke,Pe.id),0),ws(ne.sender_name,ne.body),j(`Mensaje de ${ne.sender_name}`,ne.body||"Nuevo archivo o nota de voz recibido.","info")}else jt=Math.max(jt,$.messages.reduce((ne,ke)=>Math.max(ne,ke.id),0))}let se=$.messages.length!==e.messages.length,fe=($.messages[$.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),ve=$.messages.some(de=>{let ne=e.messages.find(ke=>ke.id===de.id);return ne&&(ne.delivery_status!==de.delivery_status||JSON.stringify(ne.reactions_json||[])!==JSON.stringify(de.reactions_json||[]))}),$e=$.conversations.some(de=>{let ne=e.conversations.find(ke=>ke.id===de.id);return ne&&ne.unread_count!==de.unread_count});if(se||fe||ve||$e||S||$.conversations.length!==e.conversations.length){let de=document.activeElement?.id==="chat-composer-input",ne=document.getElementById("chat-composer-input")?.value||"",ke=document.getElementById("chat-composer-input")?.selectionStart??ne.length,Pe=document.getElementById("chat-composer-input")?.selectionEnd??ne.length,tt=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Ke=document.getElementById("chat-messages-scroller"),ze=Ke?.scrollTop??0,Ye=Ke?Ke.scrollHeight-Ke.scrollTop-Ke.clientHeight<90:!0,nt=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Ne=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",pt=document.activeElement?.id==="chat-search-input",st=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ye&&e.selectedConversationId){let Oe=new Set(e.messages.map(gt=>gt.id));lt+=$.messages.filter(gt=>!Oe.has(gt.id)&&gt.sender_type==="contact").length}e.conversations=$.conversations,e.messages=$.messages,e.selectedConversationId&&et.set(e.selectedConversationId,$.messages),e.connections=$.connections,e.quickReplies=$.quickReplies||e.quickReplies,e.tags=$.tags||e.tags,e.notes=$.notes||e.notes,a();let $t=document.querySelector(".inbox-conversations-list");$t&&tt>0&&($t.scrollTop=tt);let qt=document.getElementById("chat-messages-scroller");if(qt&&(Ye?qt.scrollTop=qt.scrollHeight:qt.scrollTop=ze),nt){let Oe=document.getElementById("inbox-pc-dropdown-menu");Oe&&(Oe.style.display="flex")}if(pt){let Oe=document.getElementById("chat-search-input");if(Oe){Oe.focus();try{Oe.setSelectionRange(Oe.value.length,Oe.value.length)}catch{}}}if(Ne){let Oe=document.getElementById("chat-emoji-picker-popover"),gt=document.getElementById("btn-toggle-emoji-picker");if(Oe){Oe.style.display="flex",gt&&gt.setAttribute("aria-expanded","true");let aa=Oe.querySelector(`.chat-emoji-tab[data-emoji-cat="${st}"]`);aa&&st!=="freq"&&aa.click()}}let mt=document.getElementById("chat-composer-input");if(mt&&(ne&&(mt.value=ne),de||y)){mt.focus();try{mt.setSelectionRange(ke,Pe)}catch{}}}}catch{}finally{C=!1}};if(typeof EventSource<"u")try{Wt=new EventSource("/api/inbox/events"),Wt.addEventListener("inbox",l=>{try{let p=l.data?JSON.parse(l.data):null;if(p?.type==="connection_status"){di(String(p.status||""));let y=document.getElementById("inbox-wa-live-pill"),S=document.getElementById("inbox-wa-live-label");if(y&&S){let E=p.status==="connected"?"#10b981":"#f59e0b";y.style.setProperty("--tag-color",E),S.textContent=p.status==="connected"?"WhatsApp en vivo":p.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>{r(!0)},25)})}catch{}gn=window.setInterval(()=>{document.hidden||r(!1)},1200);let M=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",l=>{l.stopPropagation(),M&&(M.style.display=M.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{M&&(M.style.display="none")});let w=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{w&&(w.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{w&&(w.style.display="none")}),w?.addEventListener("click",l=>{l.target===w&&(w.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(l=>{l.addEventListener("click",async()=>{M&&(M.style.display="none"),w&&(w.style.display="none");try{let p=await n("/api/inbox/sync-whatsapp",{method:"POST"});await i(),j(p.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",p.message||`${p.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,p.synced?"success":"info")}catch(p){j("Error al sincronizar WhatsApp",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(l=>{l.addEventListener("click",async()=>{M&&(M.style.display="none"),w&&(w.style.display="none");try{let p=await n("/api/inbox/sync-instagram",{method:"POST"});await i(),j(p.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",p.message||(p.synced?`Se sincronizaron ${p.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),p.synced?"success":"info")}catch(p){j("Error al sincronizar Instagram",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(l=>{l.addEventListener("click",async()=>{M&&(M.style.display="none"),w&&(w.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await i(),j("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(p){j("Error al sincronizar redes",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(l=>{l.addEventListener("click",async()=>{M&&(M.style.display="none"),w&&(w.style.display="none");try{let p=await n("/api/inbox/sync-facebook",{method:"POST"});await i(),j("Facebook Sincronizado",`Se descargaron ${p.syncedConversations} chats y ${p.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(p){j("Error al sincronizar Facebook",p.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(l=>{l.addEventListener("click",()=>{o()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(l=>{l.addEventListener("click",()=>{M&&(M.style.display="none"),w&&(w.style.display="none"),ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:B})})}),document.querySelectorAll(".js-opt-tags").forEach(l=>{l.addEventListener("click",()=>{M&&(M.style.display="none"),w&&(w.style.display="none"),Ft({sub:e,apiFetch:n,refreshInbox:i})})});let R=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Kt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&o();return}let p=document.getElementById("global-form-dialog");if(!p)return;p.innerHTML=`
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
    `;let y=()=>p.close();p.querySelector("#close-broadcast-modal")?.addEventListener("click",y),p.querySelector("#cancel-broadcast-modal")?.addEventListener("click",y),p.querySelector("#broadcast-modal-form")?.addEventListener("submit",async S=>{S.preventDefault();let E=p.querySelector("#broadcast-message-text").value.trim();try{let $=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:E})});y(),await i(),j("Difusi\xF3n enviada",`Mensaje masivo enviado a ${$.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch($){j("Error en difusi\xF3n masiva",$.message,"danger")}}),p.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(l=>{l.addEventListener("click",async()=>{M&&(M.style.display="none"),w&&(w.style.display="none"),await R()})}),document.querySelectorAll(".js-filter-channel").forEach(l=>{l.addEventListener("click",()=>{let p=l.getAttribute("data-channel")||"whatsapp";e.channelFilter=p,p!=="whatsapp"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(l=>{l.addEventListener("click",()=>{e.accountFilter=l.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(l=>{l.addEventListener("click",()=>{let p=l.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===p?"":p,a()})}),document.getElementById("btn-open-status-manager")?.addEventListener("click",()=>{Dt({sub:e,apiFetch:n,refreshInbox:i,rerender:a})}),document.getElementById("btn-toggle-inbox-filters-panel")?.addEventListener("click",()=>{let l=!bi();ms(l);let p=document.getElementById("m3-inbox-filters-collapsible"),y=document.getElementById("btn-toggle-inbox-filters-panel");p&&y&&(p.classList.toggle("is-collapsed",l),y.classList.toggle("is-collapsed",l),y.setAttribute("aria-expanded",l?"false":"true"),y.setAttribute("title",l?"Mostrar estados y buscador":"Ocultar estados y buscador")),l&&e.searchOpen&&(e.searchOpen=!1,document.getElementById("inbox-search-collapse")?.classList.remove("is-open"))});let D=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let p=document.getElementById("inbox-search-collapse"),y=document.getElementById("btn-toggle-inbox-search");p&&y?(p.classList.add("is-open"),y.classList.add("is-open"),y.setAttribute("aria-expanded","true"),y.innerHTML='<i class="ri-close-line"></i><span>Cerrar</span>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),D?.addEventListener("input",()=>{e.searchQuery=D.value,a();let l=document.getElementById("inbox-search-input");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("click",()=>{let p=Number(l.getAttribute("data-conv-id"));if(e.selectedConversationId===p)return;e.selectedConversationId=p,e.messageLimit=250,e.messageSearch={open:!1,query:""};let y=e.conversations.find(S=>S.id===p);y&&(y.unread_count=0),et.has(p)?(e.messages=et.get(p),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${p}/messages?limit=250`).then(S=>{let E=et.get(p)?.length??-1;et.set(p,S),e.selectedConversationId===p&&(S.length!==E||e.messages.length!==S.length)&&(e.messages=S,a())}).catch(()=>{}),n(`/api/inbox/conversations/${p}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,ui(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()}),ps(()=>{_t.length>0&&a()});let I=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];if(I){let l=()=>{let p=e.messages.filter(y=>y.conversation_id===I.id);ai({conv:I,customer:Bt(I),users:e.users,apiFetch:n,refreshInbox:i,onOpenMedia:y=>{si({mediaType:y.mediaType,mediaUrl:y.mediaUrl,mediaTitle:y.mediaTitle})},onSwitchTab:y=>{e.crmRightTab=y,e.sideDrawerTab=y==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1;let S=document.getElementById("crm-right-panel");if(S){let E=Bt(I),$=Array.isArray(e.notes)?e.notes.filter($e=>$e.conversation_id===I.id):[],se=Rn({conv:I,customer:E,activeTab:y,tags:e.tags,notes:$,messages:p,oltBadgeHtml:un(I,"avatar"),oltStatusKey:Tt(I),draftNote:e.crmNoteDraft||""}),fe=document.createElement("template");fe.innerHTML=se.trim();let ve=fe.content.querySelector("#crm-right-panel");if(ve){ve.classList.add("is-ajax-swap"),S.replaceWith(ve),l();return}}a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}})};l()}document.getElementById("chat-pinned-banner")?.addEventListener("click",l=>{if(l.target?.closest("#btn-unpin-conv-msg"))return;let p=l.currentTarget.dataset.msgId;if(!p)return;let y=document.querySelector(`.chat-msg-row[data-id="${p}"]`);y&&(y.scrollIntoView({behavior:"smooth",block:"center"}),y.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>y.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async l=>{if(l.stopPropagation(),!!I)try{await n(`/api/inbox/conversations/${I.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await i()}catch{}});let U=window;U.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let l=document.getElementById("chat-emoji-picker-popover");if(l&&l.style.display==="flex")return;let p=document.getElementById("chat-attach-submenu");p&&p.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},U.__turboEscCloseChatBound||(U.__turboEscCloseChatBound=!0,document.addEventListener("keydown",l=>{l.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||U.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-copy-loc-coords").forEach(l=>{l.addEventListener("click",async p=>{p.stopPropagation();let y=l.dataset.coords||"";if(y)try{await navigator.clipboard.writeText(y),j("Coordenadas copiadas",y,"success")}catch{j("Coordenadas",y,"info")}})});let J=!1;document.querySelectorAll(".inchat-ticket-widget").forEach(l=>{let p=l,y=Number(p.dataset.ticketId||0),S=p.dataset.ticketCode||`TKT-${String(y).padStart(4,"0")}`,E=p.dataset.ticketCategory||"Soporte T\xE9cnico",$=p.dataset.ticketCustomer||I?.contact_name||"",se=p.dataset.ticketDesc||"",fe=p.querySelector(".inchat-tkt-edit-box");p.querySelector(".js-inchat-tkt-edit-toggle")?.addEventListener("click",de=>{de.stopPropagation(),fe&&(fe.style.display=fe.style.display==="none"?"flex":"none")});let ve=async de=>{if(!(!y||!I||J)){J=!0;try{await n(`/api/bot/tickets/${y}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(de)});let ne=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),ke=cn({id:y,code:S,subject:de.subject,category:E,priority:de.priority,status:de.status,customerName:$,assignedTechnician:de.assignedTechnician,description:se,updatedAt:new Date().toISOString()},ne),Pe=vt(de.status),Ue=`\u{1F3AB} Ticket #${S} \u2014 Estado: ${Pe}${de.assignedTechnician?` \xB7 T\xE9cnico: ${de.assignedTechnician}`:""}`;await n(`/api/inbox/conversations/${I.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:Ue,media_type:"image",media_url:ke,media_filename:`${S.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(y),ticket_code:S,ticket_subject:de.subject,ticket_category:E,ticket_priority:de.priority,ticket_status:de.status,ticket_technician:de.assignedTechnician,ticket_customer:$,ticket_description:se}})}),j(`Ticket #${S} actualizado`,`Estado: ${Pe} \u2014 Tarjeta Reels enviada al cliente.`,"success"),await i()}catch(ne){j("Error actualizando ticket",ne.message,"danger")}finally{J=!1}}},$e=p.querySelector(".js-inchat-tkt-status");$e?.addEventListener("change",()=>{let de=p.querySelector(".js-inchat-edit-subject")?.value?.trim()||p.querySelector(".inchat-tkt-subject")?.textContent?.trim()||"Soporte T\xE9cnico",ne=p.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",ke=p.querySelector(".js-inchat-edit-priority")?.value||"normal";ve({status:$e.value,subject:de,assignedTechnician:ne,priority:ke})}),p.querySelector(".js-inchat-tkt-save")?.addEventListener("click",()=>{let de=p.querySelector(".js-inchat-edit-subject")?.value?.trim()||"Soporte T\xE9cnico",ne=p.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",ke=p.querySelector(".js-inchat-edit-priority")?.value||"normal",Pe=$e?.value||"open";ve({status:Pe,subject:de,assignedTechnician:ne,priority:ke})})}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("contextmenu",p=>{let y=p;y.preventDefault(),y.stopPropagation();let S=Number(l.getAttribute("data-conv-id")),E=e.conversations.find($=>$.id===S);E&&Xa(y.clientX,y.clientY,{conv:E,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:i})})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("contextmenu",p=>{let y=p;if(y.preventDefault(),y.stopPropagation(),!I)return;let S=Number(l.getAttribute("data-id")),E=e.messages.find($=>$.id===S);E&&Ya(y.clientX,y.clientY,{conv:I,msg:E,apiFetch:n,refreshInbox:i,onReply:$=>{e.replyingTo={id:$.id,sender:$.sender_name||($.sender_type==="contact"?I.contact_name:"Agente"),body:$.body||"",media_url:$.media_url,media_type:$.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:$=>{Wn({messageId:$.id,sender:$.sender_name||"Mensaje",body:$.body||"",mediaType:$.media_type||"none",mediaUrl:$.media_url||"",mediaFilename:$.media_filename||"",sub:e,apiFetch:n,refreshInbox:i})},onOpenNotesWithDraft:$=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=$,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let Q=l=>{l&&l.addEventListener("click",()=>{let p=Number(l.dataset.customerId||0);p&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(p)})};Q(document.getElementById("btn-chat-open-customer-360")),Q(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let l=e.conversations.find(p=>p.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:l?.contact_name||"",phone:l?.contact_phone||l?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Ft({sub:e,apiFetch:n,refreshInbox:i})});let ae=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(l=>{l.addEventListener("click",async()=>{if(!ae)return;let p=l.getAttribute("data-tag-name")||"";if(!p)return;let y=ct(ae.tags_json),E=y.some($=>$.toLowerCase()===p.toLowerCase())?y.filter($=>$.toLowerCase()!==p.toLowerCase()):[...y,p];try{await n(`/api/inbox/conversations/${ae.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E,assigned_user_id:ae.assigned_user_id})}),await i()}catch($){j("Error actualizando etiquetas",$.message,"danger")}})});let be=document.getElementById("conv-assigned-user-select");be?.addEventListener("change",async()=>{if(!ae)return;let l=be.value?Number(be.value):null;try{await n(`/api/inbox/conversations/${ae.id}/tags`,{method:"PUT",body:JSON.stringify({tags:ct(ae.tags_json),assigned_user_id:l})}),await i(),j("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(p){j("Error asignando usuario",p.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(l=>{l.addEventListener("click",()=>{let p=Number(l.getAttribute("data-user-id")),y=e.users.find(se=>se.id===p);if(!y)return;let S=document.getElementById("global-form-dialog");if(!S)return;let E=ct(y.tags_json),$=()=>{S.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${y.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${k("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(se=>{let fe=E.some(ve=>ve.toLowerCase()===se.name.toLowerCase());return bn(se.name,e.tags,`interactive ${fe?"active-filter":""} js-pick-user-tag`,`data-tag-name="${se.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${k("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,S.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>S.close()),S.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>S.close()),S.querySelectorAll(".js-pick-user-tag").forEach(se=>{se.addEventListener("click",()=>{let fe=se.getAttribute("data-tag-name")||"";E=E.some($e=>$e.toLowerCase()===fe.toLowerCase())?E.filter($e=>$e.toLowerCase()!==fe.toLowerCase()):[...E,fe],$()})}),S.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${y.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E})}),S.close(),await i(),j("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${y.full_name}.`,"success")}catch(se){j("Error guardando etiquetas",se.message,"danger")}})};$(),S.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async l=>{if(l.preventDefault(),!ae)return;let p=document.getElementById("new-conv-note-input");if(!(!p||!p.value.trim()))try{await n(`/api/inbox/conversations/${ae.id}/notes`,{method:"POST",body:JSON.stringify({content:p.value.trim()})}),p.value="",await i(),j("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(y){j("Error guardando nota",y.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let p=Number(l.getAttribute("data-note-id")),y=e.notes.find(E=>E.id===p);if(!y)return;let S=document.getElementById("global-form-dialog");S&&(S.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${y.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,S.querySelector("#cancel-edit-note")?.addEventListener("click",()=>S.close()),S.querySelector("#edit-note-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let $=S.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${y.id}`,{method:"PUT",body:JSON.stringify({content:$})}),S.close(),await i()}),S.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let p=Number(l.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${p}`,{method:"DELETE"}),await i()}catch(y){j("Error eliminando nota",y.message,"danger")}})});let A=document.getElementById("chat-composer-input"),x=document.getElementById("chat-composer-form"),ce=document.getElementById("slash-command-popover"),Te=document.getElementById("slash-command-list"),ge=document.getElementById("chat-direct-file-input"),me=document.getElementById("chat-emoji-picker-popover"),N=document.getElementById("chat-emoji-lib-host"),xe=document.getElementById("chat-sticker-panel"),pe=document.getElementById("chat-sticker-file-input"),_e=document.getElementById("btn-toggle-emoji-picker"),V=document.getElementById("chat-attach-submenu"),we=document.getElementById("btn-attach-media-file"),ue=document.getElementById("chat-gallery-file-input"),qe=document.getElementById("chat-camera-file-input"),L=document.getElementById("chat-document-file-input"),F=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(j("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,G=()=>{V&&V.style.display!=="none"&&(V.style.display="none",we?.setAttribute("aria-expanded","false"),we?.classList.remove("is-open"))},le=()=>{me&&me.style.display!=="none"&&(me.style.display="none",_e?.setAttribute("aria-expanded","false"))},ee=l=>{let p=document.getElementById("chat-composer-input");if(!p||!l)return;if(p.disabled){F();return}let y=p.selectionStart??p.value.length,S=p.selectionEnd??p.value.length;p.value=p.value.slice(0,y)+l+p.value.slice(S);let E=y+l.length;p.focus();try{p.setSelectionRange(E,E)}catch{}p.dispatchEvent(new Event("input",{bubbles:!0}))},oe=()=>{if(!N)return;let l=document.documentElement.classList.contains("dark"),p=N.querySelector("emoji-picker");p||(p=document.createElement("emoji-picker"),p.i18n=Ja,p.locale="es",p.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",p.addEventListener("emoji-click",y=>{let S=y?.detail?.unicode||"";S&&ee(S)}),N.innerHTML="",N.appendChild(p)),p.classList.toggle("dark",l),p.classList.toggle("light",!l)},he={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Re=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Ve=(l,p,y)=>{let S=document.createElement("canvas");S.width=512,S.height=512;let E=S.getContext("2d");return E?(E.clearRect(0,0,512,512),E.save(),E.beginPath(),E.roundRect(36,36,440,440,96),E.fillStyle=y,E.fill(),E.lineWidth=18,E.strokeStyle="#ffffff",E.stroke(),E.restore(),E.textAlign="center",E.textBaseline="middle",E.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',E.fillText(l,256,215),E.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',E.fillStyle="#ffffff",E.fillText(p,256,395),S.toDataURL("image/webp",.92)):""},Ee=l=>new Promise((p,y)=>{if(l.type==="image/webp"&&l.size<=512*1024){let $=new FileReader;$.onload=()=>p(String($.result||"")),$.onerror=()=>y(new Error("No se pudo leer el archivo WebP.")),$.readAsDataURL(l);return}let S=URL.createObjectURL(l),E=new Image;E.onload=()=>{try{let $=document.createElement("canvas");$.width=512,$.height=512;let se=$.getContext("2d");if(!se){URL.revokeObjectURL(S),y(new Error("Canvas no disponible."));return}se.clearRect(0,0,512,512);let fe=Math.min(480/E.width,480/E.height),ve=Math.round(E.width*fe),$e=Math.round(E.height*fe),de=Math.round((512-ve)/2),ne=Math.round((512-$e)/2);se.drawImage(E,de,ne,ve,$e);let ke=$.toDataURL("image/webp",.92);URL.revokeObjectURL(S),p(ke)}catch($){URL.revokeObjectURL(S),y($)}},E.onerror=()=>{URL.revokeObjectURL(S),y(new Error("Imagen no v\xE1lida para sticker."))},E.src=S}),Le=async(l,p="sticker.webp")=>{let y=e.conversations.find(ve=>ve.id===e.selectedConversationId);if(!y||!l)return;me&&(me.style.display="none",_e?.setAttribute("aria-expanded","false"));let S=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",fe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ve=await n(`/api/inbox/conversations/${y.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:l,media_filename:p,media_mimetype:"image/webp",reply_to_id:S,reply_to_sender:E,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:fe})});if(ve?.message?.id&&(e.lastSentMessageId=ve.message.id),await i(),e.lastSentMessageId){let $e=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);$e&&$e.scrollIntoView({behavior:"smooth",block:"end"})}}catch(ve){j("Error al enviar sticker",ve.message,"danger")}},P=null,W=async()=>{if(!xe)return;if(N&&(N.style.display="none"),xe.style.display="flex",!P)try{P=(await n("/api/inbox/stickers")).stickers||[]}catch{P=[]}let l=P.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${P.map(y=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${O(y.media_url)}" data-sticker-name="${O(y.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${O(y.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",p=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Re.map(y=>{let S=Ve(y.emoji,y.label,y.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${S}" data-sticker-name="sticker_${y.id}.webp" title="Enviar sticker ${O(y.label)}">
              <img src="${S}" alt="${O(y.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;xe.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${k("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${l}
        ${p}
      </div>
    `,xe.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",y=>{y.stopPropagation(),pe?.click()}),xe.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(y=>{y.addEventListener("click",S=>{S.stopPropagation();let E=y.getAttribute("data-sticker-url")||"",$=y.getAttribute("data-sticker-name")||"sticker.webp";Le(E,$)})})},z=l=>{if(l==="stickers"){N&&(N.style.display="none"),W();return}xe&&(xe.style.display="none"),N&&(N.style.display="block",oe())};if(pe&&pe.addEventListener("change",async()=>{let l=pe.files?.[0];if(pe.value="",!!l)try{let p=await Ee(l);P=null,await Le(p,`sticker_${Date.now()}.webp`)}catch(p){j("Error al crear sticker",p.message,"danger")}}),me&&_e){_e.addEventListener("click",p=>{if(p.stopPropagation(),F())return;if(G(),me.style.display==="flex")le();else{me.style.display="flex",_e.setAttribute("aria-expanded","true");let S=me.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";z(S)}}),me.addEventListener("click",p=>{p.stopPropagation()}),me.querySelectorAll(".chat-emoji-tab").forEach(p=>{p.addEventListener("click",y=>{y.stopPropagation();let S=p.getAttribute("data-emoji-cat")||"emojis";me.querySelectorAll(".chat-emoji-tab").forEach(E=>{E.classList.remove("active"),E.setAttribute("aria-selected","false")}),p.classList.add("active"),p.setAttribute("aria-selected","true"),z(S)})});let l=window;l.__turboEmojiDocListenersBound||(l.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let p=document.getElementById("chat-emoji-picker-popover"),y=document.getElementById("btn-toggle-emoji-picker");p&&p.style.display==="flex"&&(p.style.display="none",y?.setAttribute("aria-expanded","false"));let S=document.getElementById("chat-attach-submenu"),E=document.getElementById("btn-attach-media-file");S&&S.style.display!=="none"&&(S.style.display="none",E?.setAttribute("aria-expanded","false"),E?.classList.remove("is-open"))}),document.addEventListener("keydown",p=>{if(p.key==="Escape"){let y=document.getElementById("chat-emoji-picker-popover"),S=document.getElementById("btn-toggle-emoji-picker");y&&y.style.display==="flex"&&(y.style.display="none",S?.setAttribute("aria-expanded","false"),S?.focus());let E=document.getElementById("chat-attach-submenu"),$=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",$?.setAttribute("aria-expanded","false"),$?.classList.remove("is-open"),$?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",l=>{l.stopPropagation(),!F()&&(le(),G(),ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:B}))}),we?.addEventListener("click",l=>{if(l.stopPropagation(),F())return;if(le(),!V){ge?.click();return}V.style.display==="grid"||V.style.display==="flex"?G():(V.style.display="grid",we.setAttribute("aria-expanded","true"),we.classList.add("is-open"))}),V?.addEventListener("click",l=>{l.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{G(),ue?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{G(),qe?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{G(),L?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{G(),ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:B})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{G();let l=e.conversations.find(p=>p.id===e.selectedConversationId);l&&Xt(l,async()=>{await i()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{G();let l=e.conversations.find(y=>y.id===e.selectedConversationId);if(!l)return;let p=()=>{Xt(l,async()=>{await i()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){p();return}j("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async y=>{let S=Number(y.coords.latitude.toFixed(6)),E=Number(y.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${l.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${S}, ${E}`,location:{latitude:S,longitude:E,name:"Mi ubicaci\xF3n actual"}})}),j("Ubicaci\xF3n enviada",`${S}, ${E}`,"success"),await i()}catch($){j("Error enviando ubicaci\xF3n",$.message,"danger")}},()=>{p()},{enableHighAccuracy:!0,timeout:8e3})});let q=async l=>{if(l){if(l.type.startsWith("image/")){let p=e.conversations.find(y=>y.id===e.selectedConversationId);vn({imageFile:l,onSend:async y=>{if(!p)return;let S=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",fe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ve=await n(`/api/inbox/conversations/${p.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:y.caption||"",sender:"agent",media_type:"image",media_url:y.dataUrl,media_filename:y.filename,media_mimetype:"image/jpeg",reply_to_id:S,reply_to_sender:E,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:fe})});if(ve?.message?.id&&(e.lastSentMessageId=ve.message.id),await i(),e.lastSentMessageId){let $e=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);$e&&($e.scrollIntoView({behavior:"smooth",block:"end"}),$e.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{$e.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ve?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ve){j("Error enviando imagen",ve.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let p=await pn(l);e.pendingAttachment={media_type:ii(l.type),media_url:p,media_filename:l.name,media_mimetype:l.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(p){j("Error adjuntando archivo",p.message,"danger")}}};[ge,ue,qe,L].forEach(l=>{l?.addEventListener("change",async()=>{let p=l.files?.[0];l.value="",await q(p)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{let l=document.getElementById("m3-pending-audio-el");if(l)try{l.pause()}catch{}e.pendingAttachment=null,a()});let K=document.getElementById("m3-pending-audio-el"),X=document.getElementById("btn-m3-audio-toggle"),Z=document.getElementById("m3-audio-seek-bar"),re=document.getElementById("m3-audio-progress-fill"),Ce=document.getElementById("m3-audio-time");if(K&&X){let l=y=>{if(!Number.isFinite(y)||y<0)return"0:00";let S=Math.floor(y/60),E=Math.floor(y%60);return`${S}:${E<10?"0":""}${E}`},p=()=>{let y=Number.isFinite(K.duration)&&K.duration>0?K.duration:0,S=K.currentTime||0,E=y>0?Math.min(100,S/y*100):0;re&&(re.style.width=`${E}%`),Ce&&(Ce.textContent=K.paused&&S===0?l(y):l(S));let $=X.querySelector("i");$&&($.className=K.paused?"ri-play-fill":"ri-pause-fill")};K.addEventListener("loadedmetadata",p),K.addEventListener("timeupdate",p),K.addEventListener("ended",()=>{K.currentTime=0,p()}),X.addEventListener("click",()=>{K.paused?K.play().then(p).catch(()=>{}):(K.pause(),p())}),Z?.addEventListener("click",y=>{let S=Z.getBoundingClientRect(),E=K.duration;if(!Number.isFinite(E)||E<=0||S.width<=0)return;let $=Math.max(0,Math.min(1,(y.clientX-S.left)/S.width));K.currentTime=$*E,p()})}document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:B})});let ye=0,Ie=()=>{if(!A||!ce||!Te)return;let p=A.value.trim();if(!p.startsWith("/")){ce.style.display="none";return}let y=p.slice(1).trim().toLowerCase(),S=e.quickReplies.filter(E=>E.shortcut.toLowerCase().includes(y)||E.title.toLowerCase().includes(y)||E.body.toLowerCase().includes(y));if(S.length===0){Te.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${y}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${k("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,Te.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:i,onSelect:B})}),ce.style.display="flex";return}ye=0,Te.innerHTML=S.map((E,$)=>`
        <button type="button" class="slash-command-item ${$===0?"active":""} js-pick-slash-qr" data-qr-id="${E.id}" data-index="${$}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${E.shortcut}</span>
              <strong style="font-size:0.82rem;">${E.title}</strong>
              ${E.media_type&&E.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${k(Qn(E.media_type),10)}
                      <span>${Ut(E.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${E.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),ce.style.display="flex",Te.querySelectorAll(".js-pick-slash-qr").forEach(E=>{E.addEventListener("click",$=>{$.stopPropagation();let se=Number(E.getAttribute("data-qr-id")),fe=e.quickReplies.find(ve=>ve.id===se);fe&&B(fe)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",l=>{if(l.stopPropagation(),!!A){if(ce&&ce.style.display==="flex"){ce.style.display="none";return}A.value.trim().startsWith("/")||(A.value="/"),A.focus(),Ie()}});let Ae=()=>{let l=document.getElementById("btn-chat-action"),p=l?.querySelector(".chat-action-icon-send"),y=l?.querySelector(".chat-action-icon-mic"),S=!!A?.value.trim(),E=!!e.pendingAttachment;l&&p&&y&&(S||E?(l.classList.remove("is-mic"),l.classList.add("is-send"),l.title="Enviar mensaje",p.style.display="inline-flex",y.style.display="none"):(l.classList.remove("is-send"),l.classList.add("is-mic"),l.title="Grabar nota de voz",p.style.display="none",y.style.display="inline-flex"))},He=null,De=[],Je=!1,Xe=null,Ge=0,Fe=async()=>{let l=document.getElementById("btn-chat-action");if(l){if(Je){He&&He.state!=="inactive"&&He.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){j("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let p=await navigator.mediaDevices.getUserMedia({audio:!0});He=new MediaRecorder(p),De=[],Ge=0,Je=!0,l.classList.add("is-recording"),l.title="Detener y enviar nota de voz";let y=document.createElement("div");y.id="live-recording-indicator",y.className="live-voice-recording-bar m3-voice-recording-bar",y.innerHTML=`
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
      `,document.querySelector(".chat-composer-area")?.prepend(y),Xe=window.setInterval(()=>{Ge++;let E=Math.floor(Ge/60),$=Ge%60,se=document.getElementById("recording-timer-text");se&&(se.textContent=`${E}:${$<10?"0":""}${$}`)},1e3),y.querySelector("#btn-cancel-recording")?.addEventListener("click",E=>{E.stopPropagation(),dt(!0),p.getTracks().forEach($=>$.stop())}),y.querySelector("#btn-stop-recording")?.addEventListener("click",E=>{E.stopPropagation(),He&&He.state!=="inactive"&&He.stop()}),He.ondataavailable=E=>{E.data.size>0&&De.push(E.data)},He.onstop=async()=>{if(p.getTracks().forEach(E=>E.stop()),dt(!1),De.length>0){let E=new Blob(De,{type:"audio/ogg; codecs=opus"}),$=new FileReader;$.onload=async()=>{let se=String($.result);e.pendingAttachment={media_type:"audio",media_url:se,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},$.readAsDataURL(E)}},He.start()}catch{Je=!1,l.classList.remove("is-recording"),j("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},dt=l=>{Je=!1,Xe!==null&&(window.clearInterval(Xe),Xe=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),l&&(De=[])},je=document.getElementById("composer-link-preview-box"),ut="",Gt="",Zn=null,ea=(l,p,y)=>{if(!je)return;let S=l.title||p,E=l.description||"",$=l.image||"",se=l.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(p)}&sz=128`;je.style.display="block",je.innerHTML=`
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
            <span class="composer-link-preview-badge">${k("externalLink",11)} ${O(l.domain||p)}</span>
          </div>
          <strong class="composer-link-preview-title">${O(S)}</strong>
          ${E?`<p class="composer-link-preview-desc">${O(E)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${k("close",14)}
        </button>
      </div>
    `,je.querySelector(".js-dismiss-link-preview")?.addEventListener("click",fe=>{fe.stopPropagation(),Gt=y,ut="",je.style.display="none",je.innerHTML="",A?.focus()})},hn=()=>{if(!je||!A)return;let l=A.value||"",p=fi(l);if(p.length===0){ut="",je.style.display="none",je.innerHTML="";return}let y=p[0];if(y===Gt){je.style.display="none";return}if(y===ut&&je.innerHTML){je.style.display="block";return}ut=y;let S=y;try{S=new URL(y).hostname.replace(/^www\./,"")}catch{}let E=Vt.get(y);if(E){ea(E,S,y);return}je.style.display="block",je.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${k("externalLink",11)} ${O(S)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${k("close",14)}
        </button>
      </div>
    `,je.querySelector(".js-dismiss-link-preview")?.addEventListener("click",$=>{$.stopPropagation(),Gt=y,ut="",je.style.display="none",je.innerHTML="",A?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(y)}`).then($=>$.json()).then($=>{ut===y&&$&&!$.error&&(Vt.set(y,$),ea($,S,y))}).catch(()=>{})};A?.addEventListener("input",()=>{Ie(),Ae(),A&&(A.style.height="auto",A.style.height=`${Math.min(A.scrollHeight,120)}px`),clearTimeout(Zn),Zn=setTimeout(hn,320)}),A?.value.trim()&&hn(),document.addEventListener("click",l=>{if(!ce||ce.style.display==="none")return;let p=l.target;!ce.contains(p)&&p.id!=="btn-trigger-slash-menu"&&p!==A&&(ce.style.display="none")}),A?.addEventListener("keydown",l=>{if(ce&&ce.style.display!=="none"){let p=Array.from(Te?.querySelectorAll(".slash-command-item")||[]);if(l.key==="Escape"){ce.style.display="none";return}if(l.key==="ArrowDown"){l.preventDefault(),p.length>0&&(p[ye]?.classList.remove("active"),ye=(ye+1)%p.length,p[ye]?.classList.add("active"),p[ye]?.scrollIntoView({block:"nearest"}));return}if(l.key==="ArrowUp"){l.preventDefault(),p.length>0&&(p[ye]?.classList.remove("active"),ye=(ye-1+p.length)%p.length,p[ye]?.classList.add("active"),p[ye]?.scrollIntoView({block:"nearest"}));return}if(l.key==="Tab"||l.key==="Enter"&&!l.shiftKey){l.preventDefault();let y=p[ye]||p[0];if(y){let S=Number(y.getAttribute("data-qr-id")),E=e.quickReplies.find($=>$.id===S);if(E){B(E);return}}}}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),l.isComposing||l.keyCode===229)return;x?.requestSubmit()}});let Ii=async l=>{let p=l.clipboardData?.items;if(!(!p||p.length===0)){for(let y=0;y<p.length;y++){let S=p[y];if(S.type.indexOf("image")!==-1||S.kind==="file"&&S.type.startsWith("image/")){let E=S.getAsFile();if(E){l.preventDefault();try{let $=await pn(E);e.pendingAttachment={media_type:"image",media_url:$,media_filename:E.name||`captura_${Date.now()}.png`,media_mimetype:E.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),j("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch($){j("Error al procesar imagen pegada",$.message,"danger")}return}}}setTimeout(hn,80)}};A?.addEventListener("paste",Ii),x?.addEventListener("submit",async l=>{if(l.preventDefault(),!ae)return;if(ut="",Gt="",je&&(je.style.display="none",je.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!A?.value.trim()){Fe();return}let S=A?.value.trim()||"",E=e.pendingAttachment;if(!S&&!E){A?.focus();return}A&&(A.value="",A.style.height="auto",A.focus()),e.pendingAttachment=null,ce&&(ce.style.display="none"),Ae();let $=e.replyingTo?.id||null,se=e.replyingTo?.sender||"",fe=e.replyingTo?.body||"",ve=e.replyingTo?.media_url||"",$e=e.replyingTo?.media_type||"none";e.replyingTo=null;let de=new Date,ne=String(de.getHours()).padStart(2,"0"),ke=String(de.getMinutes()).padStart(2,"0"),Pe=-Date.now(),Ue=ae.id,tt={id:Pe,conversation_id:Ue,sender_type:"agent",sender_name:"Agente",body:S||(E?`[${E.media_type}]`:""),delivery_via:ae.octuvia_conversation_id?"octuvia":"meta",time_label:`${ne}:${ke}`,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",delivery_status:"queued",created_at:de.toISOString(),reply_to_id:$,reply_to_sender:se,reply_to_body:fe,reply_to_media_url:ve,reply_to_media_type:$e};e.messages=[...e.messages,tt],et.set(Ue,e.messages),ae.last_message_text=S||E?.media_filename||"Archivo adjunto",ae.last_message_time=`${ne}:${ke}`,e.lastSentMessageId=Pe,a(),document.querySelector(`.chat-msg-row[data-id="${Pe}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let ze=`/api/inbox/conversations/${Ue}/messages`,Ye={body:S,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",reply_to_id:$,reply_to_sender:se,reply_to_body:fe,reply_to_media_url:ve,reply_to_media_type:$e},nt=!!(E&&E.media_url.length>7e5),Ne=nt?$s(E?.media_filename||"archivo"):null,pt;try{pt=nt?await Ls(ze,Ye,st=>Ne?.update(st)):await n(ze,{method:"POST",body:JSON.stringify(Ye)})}finally{Ne?.done()}if(pt?.message?.id){let st=pt.message;e.lastSentMessageId=st.id;let $t=et.get(Ue)||e.messages,mt=$t.some(Oe=>Oe.id===st.id)?$t.filter(Oe=>Oe.id!==Pe):$t.map(Oe=>Oe.id===Pe?st:Oe);et.set(Ue,mt),e.selectedConversationId===Ue&&(e.messages=mt,a())}else i()}catch(ze){let nt=(et.get(Ue)||e.messages).map(Ne=>Ne.id===Pe?{...Ne,delivery_status:"failed"}:Ne);et.set(Ue,nt),e.selectedConversationId===Ue&&(e.messages=nt,a()),j("Error al enviar mensaje",ze.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let y=Number(l.getAttribute("data-id")),S=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"";if(!y)return;e.replyingTo={id:y,sender:S,body:E,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("dblclick",p=>{p.stopPropagation();let y=Number(l.getAttribute("data-id")),S=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"";if(!y)return;e.replyingTo={id:y,sender:S,body:E,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let y=l.getAttribute("data-target-id");if(!y)return;let S=document.querySelector(`.chat-msg-row[data-id="${y}"]`);S?(S.scrollIntoView({behavior:"smooth",block:"center"}),S.classList.remove("chat-msg-highlight-pulse"),S.offsetWidth,S.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{S.classList.remove("chat-msg-highlight-pulse")},2600)):j("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let y=Number(l.getAttribute("data-id")),S=l.getAttribute("data-sender")||"",E=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"",fe=l.getAttribute("data-media-filename")||"";y&&Wn({messageId:y,sender:S,body:E,mediaType:$,mediaUrl:se,mediaFilename:fe,sub:e,apiFetch:n,refreshInbox:i})})});let ta=document.getElementById("chat-messages-scroller");ta&&ta.addEventListener("contextmenu",l=>{let y=l.target?.closest(".chat-msg-row");if(!y)return;l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Ne=>Ne.remove());let S=Number(y.getAttribute("data-id")),E=y.getAttribute("data-sender")||"",$=y.getAttribute("data-body")||"",se=y.getAttribute("data-media-type")||"none",fe=y.getAttribute("data-media-url")||"",ve=y.getAttribute("data-media-filename")||"",$e=y.getAttribute("data-is-incoming")==="true",de=y.getAttribute("data-is-deleted")==="true";if(!S||de)return;let ne=document.createElement("div");ne.className="chat-msg-context-menu";let ke=!$e&&!de&&(se==="none"||!!$);ne.innerHTML=`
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
        ${ke?`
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
      `,document.body.appendChild(ne);let Pe=195,Ue=ke?210:170,tt=l.clientX,Ke=l.clientY;tt+Pe>window.innerWidth&&(tt=window.innerWidth-Pe-12),Ke+Ue>window.innerHeight&&(Ke=window.innerHeight-Ue-12),ne.style.left=`${Math.max(10,tt)}px`,ne.style.top=`${Math.max(10,Ke)}px`;let ze=()=>{ne.remove(),document.removeEventListener("click",Ye),document.removeEventListener("keydown",nt)},Ye=Ne=>{ne.contains(Ne.target)||ze()},nt=Ne=>{Ne.key==="Escape"&&ze()};setTimeout(()=>{document.addEventListener("click",Ye),document.addEventListener("keydown",nt)},10),ne.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{ze();let Ne=$||fe;if(Ne)try{await navigator.clipboard.writeText(Ne),j("Copiado","Contenido copiado al portapapeles.","info")}catch{j("Error","No se pudo copiar al portapapeles.","danger")}}),ne.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{ze(),e.replyingTo={id:S,sender:E,body:$,media_type:se,media_url:fe},a(),document.getElementById("chat-composer-input")?.focus()}),ne.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{ze(),Wn({messageId:S,sender:E,body:$,mediaType:se,mediaUrl:fe,mediaFilename:ve,sub:e,apiFetch:n,refreshInbox:i})}),ne.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{ze(),Ts({messageId:S,currentBody:$,sub:e,apiFetch:n,refreshInbox:i})}),ne.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(ze(),await Kt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${S}`,{method:"DELETE"}),j("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await i()}catch(pt){j("Error al eliminar",pt.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",l=>{l.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let Ht=document.getElementById("chat-main-column"),Jt=document.getElementById("chat-dropzone-overlay");if(Ht&&Jt){let l=0;Ht.addEventListener("dragenter",p=>{p.preventDefault(),p.stopPropagation(),l++,Jt.style.display="flex"}),Ht.addEventListener("dragover",p=>{p.preventDefault(),p.stopPropagation()}),Ht.addEventListener("dragleave",p=>{p.preventDefault(),p.stopPropagation(),l--,l<=0&&(l=0,Jt.style.display="none")}),Ht.addEventListener("drop",async p=>{p.preventDefault(),p.stopPropagation(),l=0,Jt.style.display="none";let y=p.dataTransfer?.files;if(!y||y.length===0)return;let S=y[0];if(S.type.startsWith("image/")){let E=e.conversations.find($=>$.id===e.selectedConversationId);vn({imageFile:S,onSend:async $=>{if(!E)return;let se=e.replyingTo?.id||null,fe=e.replyingTo?.sender||"",ve=e.replyingTo?.body||"",$e=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ne=await n(`/api/inbox/conversations/${E.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:$.caption||"",sender:"agent",media_type:"image",media_url:$.dataUrl,media_filename:$.filename,media_mimetype:"image/jpeg",reply_to_id:se,reply_to_sender:fe,reply_to_body:ve,reply_to_media_url:$e,reply_to_media_type:de})});if(ne?.message?.id&&(e.lastSentMessageId=ne.message.id),await i(),e.lastSentMessageId){let ke=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ke&&(ke.scrollIntoView({behavior:"smooth",block:"end"}),ke.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ke.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ne?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ne){j("Error enviando imagen",ne.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let E=await pn(S);e.pendingAttachment={media_type:ii(S.type),media_url:E,media_filename:S.name,media_mimetype:S.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(E){j("Error adjuntando archivo",E.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",R),document.querySelectorAll(".js-open-media-lightbox").forEach(l=>{l.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation();let y=l.getAttribute("data-media-type")||"image",S=l.getAttribute("data-media-url")||"",E=l.getAttribute("data-media-title")||"Archivo adjunto";S&&si({mediaType:y,mediaUrl:S,mediaTitle:E})})});let na=document.getElementById("chat-messages-scroller");na&&xs(na,l=>{e.replyingTo=l,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(j("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),wi()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let l=document.getElementById("inbox-notification-banner");l&&(l.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(l=>{l.addEventListener("click",()=>{M&&(M.style.display="none"),w&&(w.style.display="none"),Es({sub:e,apiFetch:n,refreshInbox:i,rerender:a})})}),fs().catch(()=>{})}function Si(t){let{sub:e,apiFetch:n,rerender:i}=t,o=e.connections||{};o&&(ca({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,i()},notify:(a,s)=>{j("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),yn(),o.wa_active_mode==="qr"&&(mn=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){yn();return}try{let s=(await n("/api/connections")).connections,c=e.connections?.wa_qr_status,u=e.connections?.wa_qr_session_code;if(c!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,j("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),i();return}if(s.wa_qr_status!==c||s.wa_qr_session_code!==u){e.connections=s;let d=document.getElementById("wa-real-qr-img");d&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?d.src=s.wa_qr_session_code:i()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||o.wa_active_mode===s))try{let c=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=c.connections,j(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),i()}catch(c){j("Error cambiando modalidad",c.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let c=document.getElementById("conn-wa-qr-phone")?.value,u=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:c})});e.connections=u.connections,j("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),i()}catch(c){j("Error generando QR",c.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Kt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,j("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),i()}catch(s){j("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),j("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-fb-token")?.value?.trim(),u=document.getElementById("conn-fb-page-id")?.value?.trim(),d=document.getElementById("conn-fb-page-name")?.value?.trim();try{let g=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:c,page_id:u,page_name:d})});e.connections=g.connections,j("Facebook Conectado y Verificado",`P\xE1gina "${g.pageName}" vinculada exitosamente. Se sincronizaron ${g.syncedConversations} chats y ${g.syncedMessages} mensajes.`,"success"),i()}catch(g){j("Error al verificar Facebook",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,j("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),i()}catch(a){j("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-ig-username")?.value?.trim(),u=document.getElementById("conn-ig-id")?.value?.trim(),d=document.getElementById("conn-ig-token")?.value?.trim();try{let g=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:c,account_id:u,token:d})});e.connections=g.connections,j("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),i()}catch(g){j("Error al verificar Instagram",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,j("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),i()}catch(a){j("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-tt-handle")?.value?.trim(),u=document.getElementById("conn-tt-key")?.value?.trim(),d=document.getElementById("conn-tt-token")?.value?.trim();try{let g=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:c,client_key:u,token:d})});e.connections=g.connections,j("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),i()}catch(g){j("Error al verificar TikTok",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,j("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),i()}catch(a){j("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=u=>document.getElementById(u)?.value?.trim(),s=u=>document.getElementById(u)?.checked,c={octuvia_enabled:s("octuvia-enabled-toggle")??o.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??o.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??o.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??o.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||o.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||o.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||o.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??o.tt_account_handle,tt_client_key:a("conn-tt-key")??o.tt_client_key,tt_access_token:a("conn-tt-token")??o.tt_access_token,tt_sync_leads:s("conn-tt-leads")??o.tt_sync_leads};try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify(c)});e.connections=u.connections,j("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),i()}catch(u){j("Error guardando conexiones",u.message,"danger")}}))}var Be={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"whatsapp",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function js(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function fn(t,e={}){let n=js(),i=localStorage.getItem("turbonetwork_active_tenant")||"",o={"Content-Type":"application/json",...e.headers||{}};n&&(o.Authorization=`Bearer ${n}`),i&&(o["x-tenant-id"]=i);let a=await fetch(t,{...e,headers:o,credentials:"include"}),s=await a.text(),c={};try{c=s?JSON.parse(s):{}}catch{c={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(c.error||c.message||`Error HTTP ${a.status}`);return c}async function $i(){let t=Be.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Be.messageLimit||250}`:"/api/inbox",n=await fn(e);Be.conversations=n.conversations||[],Be.messages=n.messages||[],Be.connections=n.connections||null,Be.quickReplies=n.quickReplies||[],Be.tags=n.tags||[],Be.notes=n.notes||[],Be.users=n.users||[],!Be.selectedConversationId&&Be.conversations.length>0&&window.innerWidth>768&&(Be.selectedConversationId=Be.conversations[0].id)}function _s(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Be.conversations.reduce((n,i)=>n+Number(i.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function Li(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Be.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var Ti=null;function Yn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;Li(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&Ti===Be.selectedConversationId,i=e?.scrollTop??0,o=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=hi(Be,s,!0),_s(),ki({sub:Be,apiFetch:fn,refreshInbox:async()=>{await $i(),Yn()},goToConnectionsTab:()=>{let d=window;typeof d.switchTab=="function"&&d.switchTab("settings"),typeof d.switchConfigSubTab=="function"&&d.switchConfigSubTab("connections"),setTimeout(()=>{Ci()},60)},rerender:()=>Yn()});let c=document.getElementById("chat-messages-scroller");if(c)if(!n||o){c.scrollTop=c.scrollHeight;let g=Date.now()+4e3,f=!0,h=()=>{f&&Date.now()<g&&(c.scrollTop=c.scrollHeight)};c.addEventListener("load",h,!0),c.addEventListener("loadedmetadata",h,!0);let v=()=>{f=!1};c.addEventListener("wheel",v,{passive:!0,once:!0}),c.addEventListener("touchmove",v,{passive:!0,once:!0})}else c.scrollTop=i;let u=document.querySelector(".inbox-conversations-list");u&&a>0&&(u.scrollTop=a),Ti=Be.selectedConversationId}function Mi(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=vi(Be.connections,!0),Si({sub:Be,apiFetch:fn,rerender:()=>Mi()}))}var Xn=!1;async function As(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Xn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Xn)&&(await $i(),Xn=!0),Yn()}catch(n){e.innerHTML=`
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
    `}}}async function Ci(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Be.connections){let n=await fn("/api/connections");Be.connections=n.connections}Mi()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?Li(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:As,mountConnections:Ci,getState:()=>Be};})();
