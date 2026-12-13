"use strict";(()=>{function C(t,e,n="info"){let o=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,o);return}console.log(`[Toast ${o}] ${t}: ${e}`)}function Ft(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let o=document.createElement("dialog");o.id="omnichannel-confirm-dialog",o.className="crm-modal-surface",o.setAttribute("data-style","modern-clean"),o.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";o.innerHTML=`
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

${t.message}`))})}var Gn={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function x(t,e=16,n=""){let o=Gn[t]||Gn.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var Jn={all:"fa-regular fa-comments",whatsapp:"fa-brands fa-whatsapp",whatsapp2:"fa-brands fa-whatsapp",facebook:"fa-brands fa-facebook-messenger",instagram:"fa-brands fa-instagram",tiktok:"fa-brands fa-tiktok"};function Ye(t,e=18,n=""){return`<i class="${Jn[t]||Jn.whatsapp} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function ho(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],c=(a.x+s.x)/2,p=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,c,p)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function Wt(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),c=Math.min(a,s/2);t.beginPath(),t.moveTo(e+c,n),t.lineTo(e+o-c,n),t.quadraticCurveTo(e+o,n,e+o,n+c),t.lineTo(e+o,n+i-c),t.quadraticCurveTo(e+o,n+i,e+o-c,n+i),t.lineTo(e+c,n+i),t.quadraticCurveTo(e,n+i,e,n+i-c),t.lineTo(e,n+c),t.quadraticCurveTo(e,n,e+c,n),t.closePath()}function un(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let c=new Image;c.onload=()=>{s(c)},c.src=String(a.result)},a.readAsDataURL(e);function s(c){let p=0,d="#10b981",g=7,b="none",h=[],w=[],y=[],m=null,T=!1,j=!1,I=null,q=0,P=0,r=0,L=0,M=0,U=0,F=36,A=0,D=null,J=0,Q=0,ae=0,he=0;i.innerHTML=`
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((H,W)=>`
                    <button type="button" class="wa-color-swatch ${W===0?"active":""}" style="background-color:${H};" data-color="${H}"></button>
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
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(H=>`
                <button type="button" class="wa-emoji-item" data-emoji="${H}">${H}</button>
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
    `;let _=i.querySelector("#wa-photo-canvas"),v=_.getContext("2d"),re=i.querySelector("#wa-editor-viewport"),Se=i.querySelector("#wa-stickers-popover"),ge=i.querySelector("#wa-caption-input"),me=i.querySelector("#wa-btn-delete-selected"),R=i.querySelector("#wa-input-modal"),we=i.querySelector("#wa-input-modal-title"),pe=i.querySelector("#wa-input-modal-text"),_e=i.querySelector("#wa-input-modal-cancel"),V=i.querySelector("#wa-input-modal-confirm"),ve=null;function ue(H,W){return new Promise(N=>{we.textContent=H,pe.value=W,R.style.display="flex",pe.focus(),pe.select(),ve=N})}let He=H=>{R.style.display="none",ve&&(ve(H),ve=null)};_e.addEventListener("click",()=>He(null)),V.addEventListener("click",()=>He(pe.value.trim()||null)),pe.addEventListener("keydown",H=>{H.key==="Enter"?(H.preventDefault(),He(pe.value.trim()||null)):H.key==="Escape"&&He(null)});function S(){y.push({objects:JSON.parse(JSON.stringify(h)),strokes:JSON.parse(JSON.stringify(w))}),y.length>25&&y.shift()}function z(){let H=p===90||p===270,W=H?c.naturalHeight:c.naturalWidth,N=H?c.naturalWidth:c.naturalHeight,B=Math.min(re.clientWidth-20,960),K=Math.min(re.clientHeight-20,680),Y=Math.min(B/W,K/N,1);_.width=W,_.height=N,_.style.width=`${Math.round(W*Y)}px`,_.style.height=`${Math.round(N*Y)}px`,G()}function G(){v.clearRect(0,0,_.width,_.height),v.save(),v.translate(_.width/2,_.height/2),v.rotate(p*Math.PI/180);let H=p===90||p===270,W=H?_.height:_.width,N=H?_.width:_.height;v.drawImage(c,-W/2,-N/2,W,N),v.restore();for(let B of w)ho(v,B);for(let B of h){v.save(),v.translate(B.x+B.width/2,B.y+B.height/2),v.rotate(B.rotation);let K=B.width/2,Y=B.height/2;if(B.type==="rect")v.lineWidth=B.strokeWidth||6,v.strokeStyle=B.color,v.strokeRect(-K,-Y,B.width,B.height);else if(B.type==="circle")v.beginPath(),v.lineWidth=B.strokeWidth||6,v.strokeStyle=B.color,v.ellipse(0,0,Math.abs(K),Math.abs(Y),0,0,Math.PI*2),v.stroke();else if(B.type==="arrow"){let ee=B.strokeWidth||7;v.beginPath(),v.lineWidth=ee,v.strokeStyle=B.color,v.fillStyle=B.color,v.moveTo(-K,0),v.lineTo(K-ee*2.5,0),v.stroke(),v.beginPath(),v.moveTo(K,0),v.lineTo(K-ee*3.5,-ee*2),v.lineTo(K-ee*3.5,ee*2),v.closePath(),v.fill()}else if(B.type==="text")v.font=`bold ${B.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.fillStyle=B.color,v.textAlign="center",v.textBaseline="middle",v.shadowColor="rgba(0,0,0,0.85)",v.shadowBlur=Math.round((B.fontSize||36)*.2),v.fillText(B.text||"",0,0);else if(B.type==="emoji")v.font=`${B.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,v.textAlign="center",v.textBaseline="middle",v.fillText(B.text||"\u2B50",0,0);else if(B.type==="location"){let ee=B.width,le=B.height,Be=le/2,ke=le/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.28)",v.shadowBlur=Math.round(14*ke),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*ke);let Ce=B.cardStyle==="dark";Ce?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",Wt(v,-K,-Y,ee,le,Be),v.fill(),v.restore(),v.strokeStyle=Ce?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=Ce?1.5:1,Wt(v,-K,-Y,ee,le,Be),v.stroke();let je=ke,Ve=-K+20*je+6*je,Ge=-2*je;v.save(),v.translate(Ve,Ge),v.scale(je,je),v.beginPath(),v.ellipse(0,11,4.5,2,0,0,Math.PI*2),v.fillStyle="rgba(0, 0, 0, 0.22)",v.fill(),v.beginPath(),v.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),v.lineTo(0,9.5),v.closePath(),v.fillStyle=B.color&&B.color!=="#ffffff"&&B.color!=="#000000"?B.color:"#ef4444",v.fill(),v.beginPath(),v.arc(0,-3,3,0,Math.PI*2),v.fillStyle="#ffffff",v.fill(),v.restore();let $e=Ve+17*je;v.font=`bold ${B.fontSize||Math.round(20*je)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=Ce?"#ffffff":"#0f172a",v.fillText(B.text||"Lima, Per\xFA",$e,0)}else if(B.type==="clock"){let ee=B.width,le=B.height,Be=le/2,ke=le/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.32)",v.shadowBlur=Math.round(14*ke),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*ke);let Ce=B.cardStyle!=="white";Ce?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",Wt(v,-K,-Y,ee,le,Be),v.fill(),v.restore(),v.strokeStyle=Ce?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=Ce?1.5:1,Wt(v,-K,-Y,ee,le,Be),v.stroke();let je=-K+20*ke+6*ke,Ve=0,Ge=9.8*ke;v.beginPath(),v.arc(je,Ve,Ge,0,Math.PI*2),v.fillStyle=Ce?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",v.fill(),v.strokeStyle=B.color&&B.color!=="#ffffff"&&B.color!=="#000000"?B.color:Ce?"#38bdf8":"#2563eb",v.lineWidth=2*ke,v.stroke(),v.beginPath(),v.arc(je,Ve,1.8*ke,0,Math.PI*2),v.fillStyle=Ce?"#38bdf8":"#2563eb",v.fill();let $e=(B.text||"12:00").split(":"),Ue=parseInt($e[0],10)||12,Je=parseInt($e[1],10)||0,ze=(Ue%12+Je/60)*(Math.PI/6)-Math.PI/2,lt=Je*(Math.PI/30)-Math.PI/2;v.beginPath(),v.moveTo(je,Ve),v.lineTo(je+Math.cos(ze)*(Ge*.54),Ve+Math.sin(ze)*(Ge*.54)),v.strokeStyle=Ce?"#ffffff":"#0f172a",v.lineWidth=2.2*ke,v.lineCap="round",v.stroke(),v.beginPath(),v.moveTo(je,Ve),v.lineTo(je+Math.cos(lt)*(Ge*.78),Ve+Math.sin(lt)*(Ge*.78)),v.strokeStyle=Ce?"#38bdf8":"#2563eb",v.lineWidth=1.6*ke,v.lineCap="round",v.stroke();let it=je+17*ke;v.font=`bold ${B.fontSize||Math.round(24*ke)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=Ce?"#ffffff":"#0f172a",v.fillText(B.text||"12:00",it,0)}if(m===B.id){let ee=ce(),le=10*ee,Be=Math.max(8*ee,8),ke=26*ee;v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*ee,2),v.setLineDash([6*ee,6*ee]),v.strokeRect(-K-le,-Y-le,B.width+le*2,B.height+le*2),v.setLineDash([]);let Ce=[{x:-K-le,y:-Y-le},{x:K+le,y:-Y-le},{x:-K-le,y:Y+le},{x:K+le,y:Y+le}];for(let je of Ce)v.beginPath(),v.arc(je.x,je.y,Be,0,Math.PI*2),v.fillStyle="#10b981",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*ee,2),v.stroke();v.beginPath(),v.moveTo(0,-Y-le),v.lineTo(0,-Y-le-ke),v.strokeStyle="#3b82f6",v.lineWidth=Math.max(2*ee,2),v.stroke(),v.beginPath(),v.arc(0,-Y-le-ke,Be,0,Math.PI*2),v.fillStyle="#3b82f6",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*ee,2),v.stroke()}v.restore()}me&&(me.style.display=m?"inline-flex":"none")}function ce(){let H=_.getBoundingClientRect();return H.width?_.width/H.width:1}function Z(H){let W=_.getBoundingClientRect(),N="touches"in H&&H.touches.length>0?H.touches[0].clientX:H.clientX,B="touches"in H&&H.touches.length>0?H.touches[0].clientY:H.clientY,K=_.width/W.width,Y=_.height/W.height;return{x:(N-W.left)*K,y:(B-W.top)*Y}}function ie(H,W){let N=ce(),B=Math.max(30*N,30),K=26*N;for(let Y=h.length-1;Y>=0;Y--){let ee=h[Y],le=ee.x+ee.width/2,Be=ee.y+ee.height/2,ke=H-le,Ce=W-Be,je=Math.cos(-ee.rotation),Ve=Math.sin(-ee.rotation),Ge=ke*je-Ce*Ve,$e=ke*Ve+Ce*je,Ue=ee.width/2,Je=ee.height/2,ze=10*N;if(m===ee.id){if(Math.hypot(Ge,$e-(-Je-ze-K))<=B)return{hitObject:ee,handle:"rotate"};let lt=[{x:-Ue-ze,y:-Je-ze},{x:Ue+ze,y:-Je-ze},{x:-Ue-ze,y:Je+ze},{x:Ue+ze,y:Je+ze}];for(let it of lt)if(Math.hypot(Ge-it.x,$e-it.y)<=B)return{hitObject:ee,handle:"scale"}}if(Math.abs(Ge)<=Ue+ze+15*N&&Math.abs($e)<=Je+ze+15*N)return{hitObject:ee,handle:null}}return{hitObject:null,handle:null}}let be=H=>{let{x:W,y:N}=Z(H);if(J=W,Q=N,ae=W,he=N,b==="pencil"){S();let Y=Math.max(1,Math.sqrt(Math.max(_.width,_.height)/720));D={color:d,width:Math.round(g*Y),points:[{x:W,y:N}]},w.push(D),G(),H.cancelable&&H.preventDefault();return}let{hitObject:B,handle:K}=ie(W,N);B?(m=B.id,q=W,P=N,r=B.x,L=B.y,M=B.width,U=B.height,F=B.fontSize||36,A=B.rotation||0,K==="scale"||K==="rotate"?(j=!0,I=K):T=!0,G(),H.cancelable&&H.preventDefault()):(m=null,G())},Pe=H=>{let{x:W,y:N}=Z(H);if(ae=W,he=N,b==="pencil"&&D){let B=D.points[D.points.length-1];(!B||Math.hypot(W-B.x,N-B.y)>=2)&&(D.points.push({x:W,y:N}),G()),H.cancelable&&H.preventDefault();return}if(T&&m){let B=h.find(K=>K.id===m);B&&(B.x=r+(W-q),B.y=L+(N-P),G()),H.cancelable&&H.preventDefault();return}if(j&&m&&I){let B=h.find(K=>K.id===m);if(B){let K=r+M/2,Y=L+U/2;if(I==="scale"){let ee=Math.hypot(W-K,N-Y),le=Math.max(20,Math.hypot(q-K,P-Y)),Be=ee/le,ke=Math.max(28,Math.round(M*Be)),Ce=Math.max(28,Math.round(U*Be));B.x=K-ke/2,B.y=Y-Ce/2,B.width=ke,B.height=Ce,F&&(B.fontSize=Math.max(14,Math.round(F*Be)))}else if(I==="rotate"){let ee=Math.atan2(N-Y,W-K),le=Math.atan2(P-Y,q-K);B.rotation=A+(ee-le)}G()}H.cancelable&&H.preventDefault()}},We=()=>{let H=Math.hypot(J-ae,Q-he);if(m&&!j&&!D&&H<8){let W=h.find(N=>N.id===m);W&&(W.type==="location"||W.type==="clock")&&(S(),W.cardStyle=W.cardStyle==="white"?"dark":"white",G())}b==="pencil"&&D&&(D=null),(T||j)&&S(),T=!1,j=!1,I=null};_.addEventListener("mousedown",be),window.addEventListener("mousemove",Pe),window.addEventListener("mouseup",We),_.addEventListener("touchstart",be,{passive:!1}),window.addEventListener("touchmove",Pe,{passive:!1}),window.addEventListener("touchend",We,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(H=>{H.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(W=>W.classList.remove("active")),H.classList.add("active"),d=H.getAttribute("data-color")||"#10b981",m){let W=h.find(N=>N.id===m);W&&(S(),W.color=d,G())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(H=>{H.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(W=>W.classList.remove("active")),H.classList.add("active"),g=Number(H.getAttribute("data-width"))||7,m){let W=h.find(N=>N.id===m);if(W){S();let N=Math.max(1,Math.sqrt(Math.max(_.width,_.height)/720));W.strokeWidth=Math.round(g*N),G()}}})}),me.addEventListener("click",()=>{if(m){S();let H=h.findIndex(W=>W.id===m);H!==-1&&h.splice(H,1),m=null,G()}}),window.addEventListener("keydown",H=>{if((H.key==="Delete"||H.key==="Backspace")&&m){let W=document.activeElement;if(W===ge||W===pe)return;S();let N=h.findIndex(B=>B.id===m);N!==-1&&h.splice(N,1),m=null,G()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(H=>{H.addEventListener("click",async()=>{let W=H.getAttribute("data-tool");if(W==="emoji"){Se.style.display=Se.style.display==="none"?"block":"none";return}if(Se.style.display="none",W==="pencil"){b=b==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(Y=>Y.classList.remove("active")),b==="pencil"&&H.classList.add("active");return}b="none",i.querySelectorAll(".wa-tool-pill").forEach(Y=>Y.classList.remove("active"));let N=Math.max(1,Math.max(_.width,_.height)/750),B=_.width/2,K=_.height/2;if(W==="arrow"){S();let Y=Math.round(180*N),ee=Math.round(50*N),le={id:`arrow_${Date.now()}`,type:"arrow",x:B-Y/2,y:K-ee/2,width:Y,height:ee,rotation:0,color:d,strokeWidth:Math.round(g*N)};h.push(le),m=le.id,G()}else if(W==="rect"){S();let Y=Math.round(180*N),ee={id:`rect_${Date.now()}`,type:"rect",x:B-Y/2,y:K-Y/2,width:Y,height:Y,rotation:0,color:d,strokeWidth:Math.round(g*N)};h.push(ee),m=ee.id,G()}else if(W==="circle"){S();let Y=Math.round(180*N),ee={id:`circle_${Date.now()}`,type:"circle",x:B-Y/2,y:K-Y/2,width:Y,height:Y,rotation:0,color:d,strokeWidth:Math.round(g*N)};h.push(ee),m=ee.id,G()}else if(W==="text"){let Y=await ue("Escriba el texto para la foto:","Texto corporativo");if(Y){S();let ee=Math.round(38*N),le=Math.round(Math.max(200,Y.length*24)*N),Be=Math.round(60*N),ke={id:`text_${Date.now()}`,type:"text",text:Y,x:B-le/2,y:K-Be/2,width:le,height:Be,rotation:0,color:d,fontSize:ee};h.push(ke),m=ke.id,G()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(H=>{H.addEventListener("click",()=>{let W=H.getAttribute("data-emoji")||"\u2B50";Se.style.display="none",S();let N=Math.max(1,Math.max(_.width,_.height)/750),B=Math.round(100*N),K={id:`emoji_${Date.now()}`,type:"emoji",text:W,x:_.width/2-B/2,y:_.height/2-B/2,width:B,height:B,rotation:0,color:d,fontSize:Math.round(64*N)};h.push(K),m=K.id,G()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let H=await ue("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";S();let W=Math.max(1,Math.sqrt(Math.max(_.width,_.height)/720)),N=Math.round(18*W);v.font=`bold ${N}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let B=v.measureText(H),K=Math.round(B.width+68*W),Y=Math.round(48*W),ee={id:`loc_${Date.now()}`,type:"location",text:H,x:_.width/2-K/2,y:_.height/2-Y/2,width:K,height:Y,rotation:0,color:d==="#ffffff"?"#ef4444":d,fontSize:N,cardStyle:"white"};h.push(ee),m=ee.id,G()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let H=new Date,W=`${String(H.getHours()).padStart(2,"0")}:${String(H.getMinutes()).padStart(2,"0")}`;S();let N=Math.max(1,Math.sqrt(Math.max(_.width,_.height)/720)),B=Math.round(22*N);v.font=`bold ${B}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let K=v.measureText(W),Y=Math.round(K.width+68*N),ee=Math.round(48*N),le={id:`clock_${Date.now()}`,type:"clock",text:W,x:_.width/2-Y/2,y:_.height/2-ee/2,width:Y,height:ee,rotation:0,color:d==="#ffffff"?"#38bdf8":d,fontSize:B,cardStyle:"dark"};h.push(le),m=le.id,G()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{p=(p+90)%360,z()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(y.length>0){let H=y.pop();h.length=0,h.push(...H.objects),w.length=0,w.push(...H.strokes),m=null,G()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Me(),o&&o()});let xe=()=>{m=null,G();let H=_.toDataURL("image/jpeg",.9),W=ge.value.trim(),N=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Me(),n({dataUrl:H,filename:N,caption:W})};i.querySelector("#wa-btn-send")?.addEventListener("click",xe),ge.addEventListener("keydown",H=>{H.key==="Enter"&&(H.preventDefault(),xe())});function Me(){_.removeEventListener("mousedown",be),window.removeEventListener("mousemove",Pe),window.removeEventListener("mouseup",We),_.removeEventListener("touchstart",be),window.removeEventListener("touchmove",Pe),window.removeEventListener("touchend",We),i.remove()}z(),window.addEventListener("resize",z,{once:!0}),ge.focus()}}function Ie(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var vo=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Kn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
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
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",P=>{P.target===n&&o()});let i="config",a=null,s=!1,c=0,p=[],d=[],g="",b=null,h=()=>{n.querySelectorAll(".bot-tab-btn").forEach(P=>{P.classList.toggle("active",P.dataset.tab===i)})},w=async()=>{let P=await t("/api/bot/settings");a=P.settings,s=!!P.aiConfigured,c=Number(P.tokensUsedToday||0);let r=n.querySelector("#bot-studio-subtitle");r&&(r.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${c.toLocaleString()}`);let L=n.querySelector("#bot-studio-badges");L&&(L.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},y=async()=>{a||await w();let P=a,r=P.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},L=n.querySelector("#bot-studio-body");L.innerHTML=`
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
            <input type="text" id="bot-name" value="${Ie(P.botName)}" style="padding:0.5rem 0.65rem;" />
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
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Ie(P.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${vo.map(M=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${M.id}" ${(r.days||[]).includes(M.id)?"checked":""} /> ${M.label}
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
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Ie(P.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Ie((P.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,L.querySelector("#bot-config-form")?.addEventListener("submit",async M=>{M.preventDefault();let U=Array.from(L.querySelectorAll('input[name="bot-channels"]:checked')).map(Q=>Q.value),F=Array.from(L.querySelectorAll('input[name="bot-days"]:checked')).map(Q=>Number(Q.value)),A={enabled:L.querySelector("#bot-enabled").checked,aiEnabled:L.querySelector("#bot-ai-enabled").checked,botName:L.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(L.querySelector("#bot-pause-min").value||30),debounceMs:Number(L.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(L.querySelector("#bot-rate-limit").value||20),channels:U,personaPrompt:L.querySelector("#bot-persona").value,outOfHoursMessage:L.querySelector("#bot-ooh-msg").value,handoffKeywords:L.querySelector("#bot-handoff-kw").value.split(",").map(Q=>Q.trim()).filter(Boolean),businessHours:{days:F,start:L.querySelector("#bot-bh-start").value||"08:00",end:L.querySelector("#bot-bh-end").value||"20:00",timezone:L.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:r.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(A)})).settings;let J=L.querySelector("#bot-config-msg");J&&(J.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},m=async()=>{p=(await t("/api/bot/kb/articles")).articles||[];let r=n.querySelector("#bot-studio-body");r.innerHTML=`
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
          ${p.map(L=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Ie(L.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Ie(L.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${L.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Ie(L.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,r.querySelector("#kb-new-form")?.addEventListener("submit",async L=>{L.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:r.querySelector("#kb-new-title").value,category:r.querySelector("#kb-new-category").value,content:r.querySelector("#kb-new-content").value,keywords:r.querySelector("#kb-new-keywords").value})}),await m()}),r.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let L=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${L.articles} art\xEDculos, ${L.chunks} fragmentos.`)}),r.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let L=r.querySelector("#kb-search-input").value.trim();if(!L)return;let M=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:L})}),U=r.querySelector("#kb-search-results");U.style.display="block",U.innerHTML=(M.hits||[]).length?M.hits.map(F=>`<div style="margin-bottom:0.4rem;"><strong>${Ie(F.title)}</strong> (${F.score}): ${Ie(F.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),r.querySelectorAll(".btn-kb-del").forEach(L=>{L.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${L.dataset.id}`,{method:"DELETE"}),await m()})})},T=async()=>{let[P,r]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),L=P.claims||[],M=r.tickets||[],U=n.querySelector("#bot-studio-body");U.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${L.length})</h4>
          ${L.length===0?`<div class="bot-empty-state">${x("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${L.map(F=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${F.id} \xB7 ${Ie(F.customer_name)}</strong> (${Ie(String(F.method||"").toUpperCase())}) \u2014 <strong>${Number(F.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Ie(F.operation_code||"-")} \xB7 Estado: <strong>${Ie(F.status)}</strong></div>
                      </div>
                      ${F.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${F.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${F.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Ie(F.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${M.length})</h4>
          ${M.length===0?`<div class="bot-empty-state">${x("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${M.map(F=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${F.id} \xB7 ${Ie(F.subject)}</strong> (${Ie(F.customer_name)})
                        <div class="bot-studio-subtitle">${Ie(F.category)} \xB7 Estado: <strong>${Ie(F.status)}</strong></div>
                      </div>
                      ${F.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${F.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,U.querySelectorAll(".btn-claim-act").forEach(F=>{F.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${F.dataset.id}`,{method:"PUT",body:JSON.stringify({status:F.dataset.status})}),await T()})}),U.querySelectorAll(".btn-ticket-resolve").forEach(F=>{F.addEventListener("click",async()=>{await t(`/api/bot/tickets/${F.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await T()})})},j=()=>{let P=n.querySelector("#bot-studio-body");P.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${d.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':d.map(r=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${r.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Ie(r.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,P.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{d=[],g="",b=null,j()}),P.querySelector("#sim-form")?.addEventListener("submit",async r=>{r.preventDefault();let L=P.querySelector("#sim-input"),M=P.querySelector("#sim-phone").value.trim(),U=L.value.trim();if(!U)return;L.value="";let F=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:U,phone:M,customerId:b,pendingFlow:g,history:d})});d.push({senderType:"contact",body:U});let A=F.decision||{},D=A.handoff?`[Traspaso a humano: ${A.reason||""}]`:A.text||"(sin respuesta)";d.push({senderType:"bot",body:D}),g=F.nextPendingFlow||"",b=F.nextCustomerId??b,j();let J=n.querySelector("#sim-trace");J&&(J.textContent=`Ruta: ${A.path} \xB7 Intenci\xF3n: ${A.intent} \xB7 Herramientas: ${(A.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${A.tokens||0} \xB7 Latencia: ${F.latencyMs}ms`)})},I=async()=>{let r=(await t("/api/bot/runs?limit=30")).runs||[],L=n.querySelector("#bot-studio-body");L.innerHTML=r.length?`<div style="display:grid;gap:0.5rem;">${r.map(M=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${M.conversation_id??"-"} \xB7 ${Ie(M.path)} (${Ie(M.intent)})</strong>
                <span class="bot-studio-subtitle">${M.tokens||0} tok \xB7 ${M.latency_ms||0}ms</span>
              </div>
              ${M.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Ie(M.reply_text.slice(0,180))}</div>`:""}
              ${M.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Ie(M.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${x("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},q=async P=>{i=P,h(),P==="config"?await y():P==="kb"?await m():P==="ops"?await T():P==="sim"?j():await I()};n.querySelectorAll(".bot-tab-btn").forEach(P=>{P.addEventListener("click",()=>{q(P.dataset.tab)})}),await w(),await q("config")}function te(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function Te(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function Qn(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(y,m)=>{let T=a.filter(I=>I.platform===y),j=[`<option value="">\u2014 Seleccionar cuenta ${y} \u2014</option>`,...T.map(I=>`<option value="${te(I.id)}" ${I.id===m?"selected":""}>${te(I.display_name||I.name||I.phone_number||I.username||I.id)} (${te(I.status||"active")})</option>`)];return m&&!T.some(I=>I.id===m)&&j.push(`<option value="${te(m)}" selected>${te(m)}</option>`),j.join("")},c=t.octuvia_whatsapp_account_id||"",p=t.octuvia_facebook_account_id||"",d=t.octuvia_instagram_account_id||"",g=a.filter(y=>y.platform==="whatsapp"),b=a.find(y=>y.id===p),h=a.find(y=>y.id===d),w=g.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${g.map(y=>{let m=y.id===c,T=y.display_name||y.name||y.phone_number||y.id,j=y.phone_number&&y.phone_number!==T?y.phone_number:"",I=y.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${m?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${I?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${te(T)}</span>
                    ${m?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${te(j||y.id)}${y.quality_rating?` \xB7 ${te(y.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${te(y.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${te(y.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${te(i)}</code>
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

          ${w}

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
                <span style="font-size:0.73rem;color:var(--text-muted);">${te(b?.display_name||b?.name||"Mensajes, Comentarios y Leads")}</span>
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
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${te(p)}" ${n} />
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
  `}function Xn(t){let e=document.getElementById("octuvia-status-feedback"),n=(y,m="info")=>{e&&(e.textContent=y,e.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let y=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(y),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${y}`,"info")}});let o=(y,m)=>{let T=document.getElementById(y),j=document.getElementById(m);T?.addEventListener("change",()=>{j&&T.value&&(j.value=T.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(y,m)=>document.getElementById(m)?.value?.trim()||document.getElementById(y)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let y={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await Te("/api/octuvia/config",{method:"PUT",body:JSON.stringify(y)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(y){n(`Error guardando Octuvia: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let y=await Te("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${y.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(y){n(`Error de conexi\xF3n: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let y=await Te("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${y.accounts?.length||0} cuentas, ${y.syncedConversations||0} conversaciones, ${y.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(y){n(`Error al sincronizar: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let y=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let m=await Te("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:y,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${m.id||"ok"}) en ${y}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(y){n(`Error registrando webhook: ${y.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let m=(await Te("/api/octuvia/webhook-endpoints"))?.data||[],T=m.find(j=>String(j.url||"").includes(window.location.host))||m[0];if(!T?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await Te(`/api/octuvia/webhook-endpoints/${encodeURIComponent(T.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${T.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(y){n(`Error probando webhook: ${y.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(y=>{y.addEventListener("click",async()=>{let m=y.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${m}...`);let T=m==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,j=await Te("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:m,...T?{onboarding:T}:{}})});j?.url?(window.open(j.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${m} (${j.id||""}).`,"success")):n(`Connect link creado (${j.id||"ok"}).`,"success")}catch(T){n(`Error creando connect link: ${T.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(y=>{y.addEventListener("click",async()=>{let m=y.dataset.channel||"",T=m==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):m==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${m||"Octuvia"}...`);let j=await Te("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...T?{accountId:T}:{}})});n(`Sincronizado (${m}): ${j.syncedConversations||0} conversaciones, ${j.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(j){n(`Error sincronizando ${m}: ${j.message}`,"error")}})});let a=async y=>{if(!y){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await Te(`/api/octuvia/accounts/${encodeURIComponent(y)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(m){n(`Error al reconectar: ${m.message}`,"error")}},s=async y=>{if(!y){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let m=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),T=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),j=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(m||T)&&await Te(`/api/octuvia/accounts/${encodeURIComponent(y)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...m?{about:m}:{},...T?{description:T}:{}})}),j&&await Te(`/api/octuvia/accounts/${encodeURIComponent(y)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:j})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(I){n(`Error actualizando perfil WA: ${I.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let y=window.prompt("WhatsApp Business Account ID (waba_id):");if(!y)return;let m=window.prompt("Phone Number ID (phone_number_id):");if(!m)return;let T=window.prompt("System User Access Token (access_token):");if(!T)return;let j=window.prompt("Meta App Secret (app_secret):");if(!j)return;let I=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await Te("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:y,phone_number_id:m,access_token:T,app_secret:j,name:I})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(q){n(`Error conectando credenciales: ${q.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(y=>{y.addEventListener("click",()=>{a(y.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(y=>{y.addEventListener("click",()=>{s(y.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Gt()});let c=document.getElementById("vps-storage-feedback"),p=(y,m="info")=>{c&&(c.textContent=y,c.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)},d=async()=>{if(document.getElementById("vps-media-storage-card"))try{let y=await Te("/api/media/storage/stats"),m=y?.stats,T=y?.settings;if(m){let j=document.getElementById("vps-storage-summary-pill");j&&(j.innerHTML=`<span class="status-dot"></span><span>${m.totalFiles} archivos \xB7 ${m.totalMB} MB en VPS</span>`);let I=U=>U?`${U.count} (${U.mb} MB)`:"0 (0 MB)",q=document.getElementById("vps-stat-image"),P=document.getElementById("vps-stat-video"),r=document.getElementById("vps-stat-audio"),L=document.getElementById("vps-stat-document"),M=document.getElementById("vps-stat-other");if(q&&(q.textContent=I(m.byType?.image)),P&&(P.textContent=I(m.byType?.video)),r&&(r.textContent=I(m.byType?.audio)),L&&(L.textContent=I(m.byType?.document)),M){let U=m.byType?.sticker||{count:0,mb:0},F=m.byType?.other||{count:0,mb:0};M.textContent=`${U.count+F.count} (${Number((U.mb+F.mb).toFixed(2))} MB)`}}if(T){let j=document.getElementById("vps-media-enabled"),I=document.getElementById("vps-media-compress"),q=document.getElementById("vps-media-public-url"),P=document.getElementById("vps-auto-cleanup-enabled"),r=document.getElementById("vps-auto-cleanup-days");j&&(j.checked=T.vpsStorageEnabled!==!1),I&&(I.checked=T.compressEnabled!==!1),q&&(q.value=T.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),P&&(P.checked=!!T.autoCleanupEnabled),r&&T.autoCleanupDays&&(r.value=String(T.autoCleanupDays));let L=new Set(T.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(M=>{let U=M;U.checked=L.has(U.value)})}}catch{let y=document.getElementById("vps-storage-summary-pill");y&&(y.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};d(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{p("Guardando ajustes de almacenamiento VPS...");let y=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(T=>{let j=T;j.checked&&y.push(j.value)});let m={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:y};await Te("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(m)}),p("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await d()}catch(y){p(`Error guardando ajustes VPS: ${y.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let y=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),m=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(j=>{let I=j;I.checked&&m.push(I.value)}),m.length===0){p("Selecciona al menos un tipo de archivo para limpiar.","error");return}let T=y===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${y} d\xEDas`;if(window.confirm(`\xBFEliminar ${T} (${m.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{p("Eliminando archivos antiguos del VPS...");let j=await Te("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:y,types:m})});p(`Limpieza completada: ${j.deletedFiles||0} archivo(s) eliminado(s), ${j.freedMB||0} MB liberados.`,"success"),await d()}catch(j){p(`Error en limpieza manual: ${j.message}`,"error")}});let g=document.getElementById("smartolt-feedback"),b=(y,m="info")=>{g&&(g.textContent=y,g.style.color=m==="error"?"#ef4444":m==="success"?"#10b981":"var(--text-muted)"),t.notify?.(y,m)},h=y=>{let m=document.getElementById("smartolt-olts-list");if(m){if(!Array.isArray(y)||y.length===0){m.style.display="none";return}m.style.display="flex",m.innerHTML=y.map(T=>`
        <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;border:1px solid var(--widget-border);background:var(--surface-subtle,rgba(148,163,184,0.08));font-size:0.76rem;font-weight:600;">
          <span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>
          <span>${te(T.name)}</span>
          ${T.ip?`<span style="font-weight:400;color:var(--text-muted);">${te(T.ip)}</span>`:""}
          ${T.env_temp?`<span style="color:#f59e0b;">${te(T.env_temp)}</span>`:""}
        </span>
      `).join("")}},w=async()=>{if(document.getElementById("smartolt-config-card"))try{let m=(await Te("/api/smartolt/config"))?.config;if(!m)return;let T=document.getElementById("smartolt-enabled-toggle"),j=document.getElementById("smartolt-subdomain"),I=document.getElementById("smartolt-api-key"),q=document.getElementById("smartolt-status-pill");if(T&&(T.checked=!!m.enabled),j&&(j.value=m.subdomain||""),I&&m.apiKeyMasked&&(I.placeholder=m.apiKeyMasked),q){let P=!!(m.enabled&&m.subdomain&&m.hasApiKey);q.className=`micro-perm-pill ${P?"on":"off"}`,q.innerHTML=`<span class="status-dot"></span><span>${P?"SmartOLT Activo":"Sin configurar"}</span>`}m.enabled&&m.subdomain&&m.hasApiKey&&Te("/api/smartolt/olts").then(P=>h(P?.olts||[])).catch(()=>{})}catch{}};w(),document.getElementById("btn-smartolt-save")?.addEventListener("click",async()=>{try{b("Guardando configuraci\xF3n de SmartOLT...");let y={enabled:document.getElementById("smartolt-enabled-toggle")?.checked,subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""};await Te("/api/smartolt/config",{method:"PUT",body:JSON.stringify(y)}),b("Configuraci\xF3n de SmartOLT guardada correctamente.","success"),await w()}catch(y){b(`Error guardando SmartOLT: ${y.message}`,"error")}}),document.getElementById("btn-smartolt-test")?.addEventListener("click",async()=>{try{b("Probando conexi\xF3n con SmartOLT API...");let y=await Te("/api/smartolt/test",{method:"POST",body:JSON.stringify({subdomain:document.getElementById("smartolt-subdomain")?.value?.trim()||"",apiKey:document.getElementById("smartolt-api-key")?.value?.trim()||""})});h(y?.olts||[]),b(`Conexi\xF3n exitosa: ${y.count||0} OLT(s) detectada(s) en SmartOLT.`,"success")}catch(y){b(`Error de conexi\xF3n SmartOLT: ${y.message}`,"error")}})}function Vt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.className="apple-modal-overlay",o.innerHTML=`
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
  `,document.body.appendChild(o),o.querySelector("#btn-oct-loc-gps")?.addEventListener("click",()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(c=>{let p=o.querySelector("#oct-loc-lat"),d=o.querySelector("#oct-loc-lng");p&&(p.value=c.coords.latitude.toFixed(6)),d&&(d.value=c.coords.longitude.toFixed(6))})});let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",c=>{c.target===o&&a()});let s=async()=>{let c=o.querySelector("#oct-tpl-select");if(c)try{let p=await Te("/api/octuvia/config"),d=t.octuvia_account_id||p?.config?.whatsappAccountId||"";if(!d){c.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let b=(await Te(`/api/octuvia/accounts/${encodeURIComponent(d)}/templates`))?.data||[];if(!b.length){c.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}c.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+b.map(h=>`<option value="${te(h.id)}" data-name="${te(h.name)}" data-lang="${te(h.language)}">${te(h.name)} (${te(h.language)} \xB7 ${te(h.status||"")})</option>`).join("")}catch{c.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(c=>{c.addEventListener("click",()=>{i=c.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(p=>{p.classList.toggle("is-active",p===c)}),["interactive","template","location","contacts"].forEach(p=>{let d=o.querySelector(`#oct-rich-pane-${p}`);d&&(d.style.display=p===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let c=o.querySelector("#oct-rich-error");c.textContent="";try{let p={};if(i==="interactive"){let d=o.querySelector("#oct-int-type").value,g=o.querySelector("#oct-int-body").value.trim(),h=o.querySelector("#oct-int-items").value.split(`
`).map(w=>w.trim()).filter(Boolean).map((w,y)=>{let[m,T]=w.split("|").map(j=>j.trim());return{title:m||`Opci\xF3n ${y+1}`,val:T||`OPT_${y+1}`}});if(p.message_type="interactive",p.body=g,d==="quick_replies")p.interactive={type:"quick_replies",body:g||"Elige una opci\xF3n:",quick_replies:h.map(w=>({title:w.title.slice(0,20),payload:w.val}))};else if(d==="button_template")p.interactive={type:"button_template",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(w=>/^https?:\/\//i.test(w.val)?{type:"web_url",title:w.title.slice(0,20),url:w.val}:{type:"postback",title:w.title.slice(0,20),payload:w.val})};else if(d==="generic_template")p.interactive={type:"generic_template",cards:h.slice(0,10).map(w=>({title:w.title,subtitle:g||void 0,buttons:[/^https?:\/\//i.test(w.val)?{type:"web_url",title:"Abrir",url:w.val}:{type:"postback",title:"Seleccionar",payload:w.val}]}))};else if(d==="cta_url"){let w=h[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};p.interactive={type:"cta_url",body:g||"Visita el enlace:",display_text:w.title,url:w.val}}else d==="list"?p.interactive={type:"list",body:g||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:h.slice(0,10).map(w=>({id:w.val,title:w.title.slice(0,24)}))}]}:p.interactive={type:"buttons",body:g||"Elige una opci\xF3n:",buttons:h.slice(0,3).map(w=>({id:w.val,title:w.title.slice(0,20)}))}}else if(i==="template"){let d=o.querySelector("#oct-tpl-select").value,g=o.querySelector("#oct-tpl-name").value.trim(),b=o.querySelector("#oct-tpl-lang").value.trim()||"es",h=o.querySelector("#oct-tpl-params").value.split(`
`).map(w=>w.trim()).filter(Boolean);if(!d&&!g){c.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}p.message_type="template",p.template=d?{id:d,body_parameters:h}:{name:g,language:b,body_parameters:h}}else if(i==="location"){let d=Number(o.querySelector("#oct-loc-lat").value),g=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(d)||!Number.isFinite(g)){c.textContent="Ingresa latitud y longitud v\xE1lidas.";return}p.message_type="location",p.location={latitude:d,longitude:g,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let d=o.querySelector("#oct-ctc-name").value.trim(),g=o.querySelector("#oct-ctc-phone").value.trim();if(!d||!g){c.textContent="Nombre y tel\xE9fono son obligatorios.";return}let b=o.querySelector("#oct-ctc-email").value.trim(),h=o.querySelector("#oct-ctc-org").value.trim();p.message_type="contacts",p.contacts=[{name:{formatted_name:d,first_name:d.split(" ")[0]},phones:[{phone:g,type:"WORK"}],...b?{emails:[{email:b,type:"WORK"}]}:{},...h?{org:{company:h}}:{}}]}await Te(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(p)}),a(),await e()}catch(p){c.textContent=p.message||"Error al enviar mensaje"}})}function Gt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async o=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(o==="comments"){let a=(await Te("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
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
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,p=s.dataset.act;try{if(p==="reply"||p==="private"){let d=window.prompt(p==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!d)return;await Te(`/api/octuvia/comments/${encodeURIComponent(c)}/${p==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:d})})}else p==="delete"?await Te(`/api/octuvia/comments/${encodeURIComponent(c)}`,{method:"DELETE"}):await Te(`/api/octuvia/comments/${encodeURIComponent(c)}/${p}`,{method:"POST"});n("comments")}catch(d){window.alert(d.message)}})})}else if(o==="mentions"){let a=(await Te("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${te(s.author?.username||s.author?.name||s.id)}</strong> (${te(s.platform||"")})
                  <p style="margin:0.35rem 0;">${te(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${te(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let c=s.dataset.id,p=window.prompt("Respuesta a la menci\xF3n:");p&&await Te(`/api/octuvia/mentions/${encodeURIComponent(c)}/replies`,{method:"POST",body:JSON.stringify({text:p})}).catch(d=>window.alert(d.message))})})}else if(o==="leads"){let a=(await Te("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${te(s.id)}</strong> \xB7 Form: ${te(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${te(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await Te("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${te(s.event_name||s.id)}</strong> \u2014 Estado: ${te(s.status||"")} \xB7 Valor: ${te(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await Te("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${te(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${te(s.platform||"")} \xB7 ${te(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await Te("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${te(s.method||"")} ${te(s.path||"")}</strong> \xB7 HTTP ${te(s.status_code||s.status||"")} \xB7 <code>${te(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${te(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function Yn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Zn(t,e=.992){return t/1e3*e/(1-e)}function ea(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function ta(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function na(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,c=0,p=!1,d=!1,g=(h=!0)=>{e.style.transition=h?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",h=>{if(window.innerWidth>960||h.touches.length!==1)return;let w=h.touches[0];w.clientX>34||(n=!0,p=!1,d=!1,o=w.clientX,i=w.clientY,a=o,s=performance.now(),c=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",h=>{if(!n||h.touches.length!==1)return;let w=h.touches[0],y=w.clientX-o,m=w.clientY-i;if(!p){if(Math.abs(m)>Math.abs(y)&&Math.abs(m)>10){n=!1,g(!1);return}if(y>10&&Math.abs(y)>Math.abs(m)*1.2)p=!0,e.classList.add("is-edge-dragging");else return}let T=performance.now(),j=Math.max(1,T-s);c=(w.clientX-a)/j*1e3,a=w.clientX,s=T;let I=Math.max(0,y),q=Math.max(280,e.clientWidth||window.innerWidth),P=I>q*.85?q*.85+Yn(I-q*.85,q):I;!d&&P>q*.28&&(d=!0,ea()),e.style.transform=`translate3d(${P}px, 0, 0)`},{passive:!0});let b=()=>{if(!n)return;if(n=!1,!p){g(!1);return}let h=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+Zn(c,.99)>h*.34||c>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${h}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{g(!1),t()},210)):g(!0)};e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,g(!0)},{passive:!0})}function aa(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",p=>{if(p.touches.length!==1)return;let d=e.getBoundingClientRect(),g=p.touches[0];g.clientY-d.top>72||(n=!0,o=g.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",p=>{if(!n||p.touches.length!==1)return;let d=p.touches[0],g=d.clientY-o,b=performance.now(),h=Math.max(1,b-a);s=(d.clientY-i)/h*1e3,i=d.clientY,a=b;let w=Math.max(240,e.clientHeight||400),y=g<0?Yn(g,w,.25):g;e.style.transform=`translate3d(0, ${y}px, 0)`},{passive:!0});let c=()=>{if(!n)return;n=!1,i-o+Zn(s,.99)>110||s>540?(ea(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",c,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function pn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function oa(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ia(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Jt(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function mn(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var wo=1,xo=1,gt="emoji",St="keyvalue",fn="favorites",ko="tokens",la="tokens",Eo="unicode",da="count",To="group",So="order",ua="group-order",gn="eTag",Xt="url",sa="skinTone",$t="readonly",hn="readwrite",pa="skinUnicodes",$o="skinUnicodes",Lo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Mo="en";function Co(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function ra(t){return Co(t,e=>e.unicode)}function jo(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[c,p]]of Object.entries(i))a.createIndex(s,c,{multiEntry:p});return a}e(St),e(gt,Eo,{[la]:[ko,!0],[ua]:[[To,So]],[pa]:[$o,!0]}),e(fn,void 0,{[da]:[""]})}var yn={},Qt={},Yt={};function ma(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function Io(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,wo);yn[t]=i,i.onupgradeneeded=a=>{a.oldVersion<xo&&jo(i.result)},ma(n,o,i)});return e.onclose=()=>vn(t),e}function _o(t){return Qt[t]||(Qt[t]=Io(t)),Qt[t]}function at(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),c=typeof e=="string"?s.objectStore(e):e.map(d=>s.objectStore(d)),p;o(c,s,d=>{p=d}),s.oncomplete=()=>i(p),s.onerror=()=>a(s.error)})}function vn(t){let e=yn[t],n=e&&e.result;if(n){n.close();let o=Yt[t];if(o)for(let i of o)i()}delete yn[t],delete Qt[t],delete Yt[t]}function Ao(t){return new Promise((e,n)=>{vn(t);let o=indexedDB.deleteDatabase(t);ma(e,n,o)})}function Bo(t,e){let n=Yt[t];n||(n=Yt[t]=[]),n.push(e)}var Ho=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function Tt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Ho.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var qo=2;function ga(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=qo)}function Oo(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:c,tags:p,emoji:d,version:g})=>{let b=[...new Set(ga([...(s||[]).map(Tt).flat(),...(p||[]).map(Tt).flat(),...Tt(n),o]))].sort(),h={annotation:n,group:i,order:a,tags:p,tokens:b,unicode:d,version:g};if(o&&(h.emoticon=o),s&&(h.shortcodes=s),c){h.skinTones=[],h.skinUnicodes=[],h.skinVersions=[];for(let{tone:w,emoji:y,version:m}of c)h.skinTones.push(w),h.skinUnicodes.push(y),h.skinVersions.push(m)}return h})}function ya(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function mt(t,e,n){ya(t,"get",e,n)}function ba(t,e,n){ya(t,"getAll",e,n)}function wn(t){t.commit&&t.commit()}function Po(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function fa(t,e){let n=Po(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function Ro(t){return!await xn(t,St,Xt)}async function No(t,e,n){let[o,i]=await Promise.all([gn,Xt].map(a=>xn(t,St,a)));return o===n&&i===e}async function zo(t,e){return at(t,gt,$t,(o,i,a)=>{let s,c=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=p=>{let d=p.target.result;for(let g of d)if(s=g.unicode,e(g))return a(g);if(d.length<50)return a();c()}};c()})}async function ha(t,e,n,o){{let i=Oo(e);await at(t,[gt,St],hn,([a,s],c)=>{let p,d,g=0;function b(){++g===2&&h()}function h(){if(!(p===o&&d===n)){a.clear();for(let w of i)a.put(w);s.put(o,gn),s.put(n,Xt),wn(c)}}mt(s,gn,w=>{p=w,b()}),mt(s,Xt,w=>{d=w,b()})})}}async function Do(t,e){return at(t,gt,$t,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);ba(n.index(ua),a,i)})}async function va(t,e){let n=ga(Tt(e));return n.length?at(t,gt,$t,(o,i,a)=>{let s=[],c=()=>{s.length===n.length&&p()},p=()=>{let d=fa(s,g=>g.unicode);a(d.sort((g,b)=>g.order<b.order?-1:1))};for(let d=0;d<n.length;d++){let g=n[d],b=d===n.length-1?IDBKeyRange.bound(g,g+"\uFFFF",!1,!0):IDBKeyRange.only(g);ba(o.index(la),b,h=>{s.push(h),c()})}}):[]}async function Uo(t,e){let n=await va(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await zo(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function Fo(t,e){return at(t,gt,$t,(n,o,i)=>mt(n,e,a=>{if(a)return i(a);mt(n.index(pa),e,s=>i(s||null))}))}function xn(t,e,n){return at(t,e,$t,(o,i,a)=>mt(o,n,a))}function Wo(t,e,n,o){return at(t,e,hn,(i,a)=>{i.put(o,n),wn(a)})}function Vo(t,e){return at(t,fn,hn,(n,o)=>mt(n,e,i=>{n.put((i||0)+1,e),wn(o)}))}function Go(t,e,n){return n===0?[]:at(t,[fn,gt],$t,([o,i],a,s)=>{let c=[];o.index(da).openCursor(void 0,"prev").onsuccess=p=>{let d=p.target.result;if(!d)return s(c);function g(w){if(c.push(w),c.length===n)return s(c);d.continue()}let b=d.primaryKey,h=e.byName(b);if(h)return g(h);mt(i,b,w=>{if(w)return g(w);d.continue()})}})}var Kt="";function Jo(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let c=n;for(let d=0;d<s.length;d++){let g=s.charAt(d),b=c.get(g);b||(b=new Map,c.set(g,b)),c=b}let p=c.get(Kt);p||(p=[],c.set(Kt,p)),p.push(i)}}return(i,a)=>{let s=n;for(let d=0;d<i.length;d++){let g=i.charAt(d),b=s.get(g);if(b)s=b;else return[]}if(a)return s.get(Kt)||[];let c=[],p=[s];for(;p.length;){let g=[...p.shift().entries()].sort((b,h)=>b[0]<h[0]?-1:1);for(let[b,h]of g)b===Kt?c.push(...h):p.push(h)}return c}}var Ko=["name","url"];function Qo(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||Ko.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function ca(t){Qo(t);let e=(h,w)=>h.name.toLowerCase()<w.name.toLowerCase()?-1:1,n=t.sort(e),i=Jo(t,h=>{let w=new Set;if(h.shortcodes)for(let y of h.shortcodes)for(let m of Tt(y))w.add(m);return w}),a=h=>i(h,!0),s=h=>i(h,!1),c=h=>{let w=Tt(h),y=w.map((m,T)=>(T<w.length-1?a:s)(m));return fa(y,m=>m.name).sort(e)},p=new Map,d=new Map;for(let h of t){d.set(h.name.toLowerCase(),h);for(let w of h.shortcodes||[])p.set(w.toLowerCase(),h)}return{all:n,search:c,byShortcode:h=>p.get(h.toLowerCase()),byName:h=>d.get(h.toLowerCase())}}var Xo=typeof wrappedJSObject<"u";function Bt(t){if(!t)return t;if(Xo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function wa(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Yo=["annotation","emoji","group","order","version"];function Zo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Yo.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function xa(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function ei(t){let e=await fetch(t,{method:"HEAD"});xa(e,t);let n=e.headers.get("etag");return wa(n),n}async function bn(t){let e=await fetch(t);xa(e,t);let n=e.headers.get("etag");wa(n);let o=await e.json();return Zo(o),[n,o]}function ti(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function ni(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function ka(t){let e=JSON.stringify(t),n=ni(e),o=await crypto.subtle.digest("SHA-1",n),i=ti(o);return btoa(i)}async function ai(t,e){let n,o=await ei(e);if(!o){let i=await bn(e);o=i[0],n=i[1],o||(o=await ka(n))}await No(t,e,o)||(n||(n=(await bn(e))[1]),await ha(t,n,e,o))}async function oi(t,e){let[n,o]=await bn(e);n||(n=await ka(o)),await ha(t,o,e,n)}async function ii(t,e){try{await ai(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var Ht=class{constructor({dataSource:e=Lo,locale:n=Mo,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=ca(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await _o(this._dbName);Bo(this._dbName,this._clear);let n=this.dataSource;await Ro(e)?await oi(e,n):this._lazyUpdate=ii(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return mn(e),await this.ready(),ra(await Do(this._db,e)).map(Bt)}async getEmojiBySearchQuery(e){Jt(e),await this.ready();let n=this._custom.search(e),o=ra(await va(this._db,e)).map(Bt);return[...n,...o]}async getEmojiByShortcode(e){Jt(e),await this.ready();let n=this._custom.byShortcode(e);return n||Bt(await Uo(this._db,e))}async getEmojiByUnicodeOrName(e){Jt(e),await this.ready();let n=this._custom.byName(e);return n||Bt(await Fo(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await xn(this._db,St,sa)||0}async setPreferredSkinTone(e){return mn(e),await this.ready(),Wo(this._db,St,sa,e)}async incrementFavoriteEmojiCount(e){return Jt(e),await this.ready(),Vo(this._db,e)}async getTopFavoriteEmoji(e){return mn(e),await this.ready(),(await Go(this._db,this._custom,e)).map(Bt)}set customEmoji(e){this._custom=ca(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await vn(this._dbName)}async delete(){await this._shutdown(),await Ao(this._dbName)}};var Cn=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),kn=Cn.slice(1),si=2,Ea=6,_a=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function Ta(t){return t.unicode.includes("\u200D")}var ri={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},ci=1e3,li="\u{1F590}\uFE0F",di=8,ui=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Aa='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',pi=(t,e)=>t<e?-1:t>e?1:0,Sa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Aa}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},mi=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function gi(t){let e=Sa(t,"#000"),n=Sa(t,"#fff");return e&&n&&mi(e,n)}function yi(){let t=Object.entries(ri);try{for(let[e,n]of t)if(gi(e))return n}catch{}return t[0][1]}var En,Tn=()=>(En||(En=new Promise(t=>_a(()=>t(yi())))),En),jn=new Map,bi="\uFE0F",fi="\uD83C",hi="\u200D",vi=127995,wi=57339;function xi(t,e){if(e===0)return t;let n=t.indexOf(hi);return n!==-1?t.substring(0,n)+String.fromCodePoint(vi+e-1)+t.substring(n):(t.endsWith(bi)&&(t=t.substring(0,t.length-1)),t+fi+String.fromCodePoint(wi+e-1))}function nt(t){t.preventDefault(),t.stopPropagation()}function Sn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Ba(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function ki(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:c,category:p,annotation:d})=>({unicode:o,name:c,shortcodes:a,url:s,category:p,annotation:d,id:o||c,skins:i&&n(i)}))}var en=requestAnimationFrame,Ei=typeof ResizeObserver=="function";function Ti(t,e,n){let o;Ei?(o=new ResizeObserver(n),o.observe(t)):en(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function $a(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var Si="\u{1F600}",$n,yt;function La(t,e,n){let o=$a(e);if(!o){if(!yt){yt=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])yt.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(yt),yt.firstChild.nodeValue=t,$a(yt)}finally{yt.remove()}}return o}function $i(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof $n>"u"&&($n=La(Si,e,e));let c=La(i.unicode,a,e)/1.8<$n;jn.set(i.unicode,c),c||(o=!1)}return o}function Li(t){return Ba(t,e=>e)}function Mi(t){t&&(t.scrollTop=0)}function qt(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function Ma(t){return""+t}function Ci(t){let e=document.createElement("template");return e.innerHTML=t,e}var ji=new WeakMap,Ii=new WeakMap,_i=Symbol("un-keyed"),Ai="replaceChildren"in Element.prototype;function Bi(t,e){Ai?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Hi(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function qi(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=Hi(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&Bi(o,t)}function Oi(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:c,attributeValuePost:p}}=n,d=t[a];if(i!==d)if(n.currentExpression=d,s)if(d===null)o.removeAttribute(s);else{let g=c+Ma(d)+p;o.setAttribute(s,g)}else{let g;Array.isArray(d)?qi(d,n):d instanceof Element?(g=d,o.replaceWith(g)):o.nodeValue=Ma(d),g&&(n.targetNode=g)}}}function Pi(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],c=0;for(let d=0,g=t.length;d<g;d++){let b=t[d];if(e+=b.slice(c),d===g-1)break;for(let I=0;I<b.length;I++)switch(b.charAt(I)){case"<":{b.charAt(I+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let h=s[s.length-1],w=qt(a,h,()=>[]),y,m,T;if(o){let I=/(\S+)="?([^"=]*)$/.exec(b);y=I[1],m=I[2];let q=/^([^">]*)("?)/.exec(t[d+1]);T=q[1],e=e.slice(0,-1*I[0].length),c=q[0].length}else c=0;let j={attributeName:y,attributeValuePre:m,attributeValuePost:T,expressionIndex:d};w.push(j),!n&&!o&&(e+=" ")}return{template:Ci(e),elementsToBindings:a}}function Ca(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Ri(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Ca(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let c=e.get(++s);c&&Ca(c,a,n)}while(a=i.nextNode())}return n}function Ni(t){let{template:e,elementsToBindings:n}=qt(ji,t,()=>Pi(t)),o=e.cloneNode(!0).content.firstElementChild,i=Ri(o,n);return function(s){return Oi(s,i),o}}function zi(t){let e=qt(Ii,t,()=>new Map),n=_i;function o(a,...s){let c=qt(e,a,()=>new Map);return qt(c,n,()=>Ni(a))(s)}function i(a,s,c){return a.map((p,d)=>{let g=n;n=c(p);try{return s(p,d)}finally{n=g}})}return{map:i,html:o}}function Di(t,e,n,o,i,a,s,c,p){let{labelWithSkin:d,titleForEmoji:g,unicodeWithSkin:b}=n,{html:h,map:w}=zi(e);function y(I,q,P){return w(I,(r,L)=>h`<button role="${q?"option":"menuitem"}" aria-selected="${q?L===e.activeSearchItem:null}" aria-label="${d(r,e.currentSkinTone)}" title="${g(r)}" class="${"emoji"+(q&&L===e.activeSearchItem?" active":"")+(r.unicode?"":" custom-emoji")}" id="${`${P}-${r.id}`}" style="${r.unicode?null:`--custom-emoji-background: url(${JSON.stringify(r.url)})`}">${r.unicode?b(r,e.currentSkinTone):""}</button>`,r=>`${P}-${r.id}`)}let T=h`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${w(e.skinTones,(I,q)=>h`<div id="skintone-${q}" class="emoji ${q===e.activeSkinTone?"active":""}" aria-selected="${q===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[q]}" aria-label="${e.i18n.skinTones[q]}">${I}</div>`,I=>I)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${w(e.groups,I=>h`<button role="tab" class="nav-button" aria-controls="tab-${I.id}" aria-label="${e.i18n.categories[I.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===I.id}" title="${e.i18n.categories[I.name]}" data-group-id="${I.id}"><div class="nav-emoji emoji">${I.emoji}</div></button>`,I=>I.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${w(e.currentEmojisWithCategories,(I,q)=>h`<div><div id="menu-label-${q}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:I.category?I.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${q!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(I.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${q}" id="${e.searchMode?"search-results":null}">${y(I.emojis,e.searchMode,"emo")}</div></div>`,I=>I.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${y(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,j=(I,q)=>{for(let P of t.querySelectorAll(`[${I}]`))q(P,P.getAttribute(I))};if(p){t.appendChild(T);for(let I of["click","focusout","input","keydown","keyup"])j(`data-on-${I}`,(q,P)=>{q.addEventListener(I,o[P])});j("data-ref",(I,q)=>{a[q]=I}),s.addEventListener("abort",()=>{t.removeChild(T)})}j("data-action",(I,q)=>{let P=c.get(q);P||c.set(q,P=new WeakSet),P.has(I)||(P.add(I),i[q](I))})}var tn=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Ui(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let d=[...i];i.clear();try{for(let g of d)g()}finally{a=!1,i.size&&(a=!0,tn(s))}},c=new Proxy({},{get(d,g){if(n){let b=o.get(g);b||(b=new Set,o.set(g,b)),b.add(n)}return d[g]},set(d,g,b){if(d[g]!==b){d[g]=b;let h=o.get(g);if(h){for(let w of h)i.add(w);a||(a=!0,tn(s))}}return!0}}),p=d=>{let g=()=>{let b=n;n=g;try{return d()}finally{n=b}};return g()};return t.addEventListener("abort",()=>{e=!0}),{state:c,createEffect:p}}function Ln(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var ja=new WeakMap;function Fi(t,e,n){{let o=t.closest(".tabpanel"),i=ja.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),ja.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var Mn=[],{assign:Zt}=Object;function Wi(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=Ui(i),c=new Map;Zt(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Zt(a,e),Zt(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:di,isRtl:!1,currentGroupIndex:0,groups:kn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let p=S=>{t.getElementById(S).focus()},d=S=>t.getElementById(`emo-${S.id}`),g=(S,z)=>{n.rootElement.dispatchEvent(new CustomEvent(S,{detail:z,bubbles:!0,composed:!0}))},b=(S,z)=>S.id===z.id,h=(S,z)=>{let{category:G,emojis:ce}=S,{category:Z,emojis:ie}=z;return G!==Z?!1:Ln(ce,ie,b)},w=S=>{Ln(a.currentEmojis,S,b)||(a.currentEmojis=S)},y=S=>{a.searchMode!==S&&(a.searchMode=S)},m=S=>{Ln(a.currentEmojisWithCategories,S,h)||(a.currentEmojisWithCategories=S)},T=(S,z)=>z&&S.skins&&S.skins[z]||S.unicode,q={labelWithSkin:(S,z)=>Li([S.name||T(S,z),S.annotation,...S.shortcodes||Mn].filter(Boolean)).join(", "),titleForEmoji:S=>S.annotation||(S.shortcodes||Mn).join(", "),unicodeWithSkin:T},P={onClickSkinToneButton:_e,onEmojiClick:R,onNavClick:re,onNavKeydown:Se,onSearchKeydown:v,onSkinToneOptionsClick:pe,onSkinToneOptionsFocusOut:ue,onSkinToneOptionsKeydown:V,onSkinToneOptionsKeyup:ve,onSearchInput:He},r={calculateEmojiGridStyle:U,updateOnIntersection:F},L=!0;s(()=>{Di(t,a,q,P,r,n,i,c,L),L=!1}),a.emojiVersion||Tn().then(S=>{S||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function S(){let z=!1,G=setTimeout(()=>{z=!0,a.message=a.i18n.loadingMessage},ci);try{await a.database.ready(),a.databaseLoaded=!0}catch(ce){console.error(ce),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(G),z&&(z=!1,a.message="")}}a.database&&S()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${Ea};`}),s(()=>{a.customEmoji&&a.database&&M()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Cn&&(a.groups=Cn):a.groups!==kn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=kn)}),s(()=>{async function S(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}S()}),s(()=>{a.skinTones=Array(Ea).fill().map((S,z)=>xi(a.skinToneEmoji,z))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function S(){let{database:z}=a,G=(await Promise.all(ui.map(ce=>z.getEmojiByUnicodeOrName(ce)))).filter(Boolean);a.defaultFavoriteEmojis=G}a.databaseLoaded&&S()});function M(){let{customEmoji:S,database:z}=a,G=S||Mn;z.customEmoji!==G&&(z.customEmoji=G)}s(()=>{async function S(){M();let{database:z,defaultFavoriteEmojis:G,numColumns:ce}=a,Z=await z.getTopFavoriteEmoji(ce),ie=await ae(Ba([...Z,...G],be=>be.unicode||be.name).slice(0,ce));a.currentFavorites=ie}a.databaseLoaded&&a.defaultFavoriteEmojis&&S()});function U(S){Ti(S,i,()=>{{let z=getComputedStyle(n.rootElement),G=parseInt(z.getPropertyValue("--num-columns"),10),ce=z.getPropertyValue("direction")==="rtl";a.numColumns=G,a.isRtl=ce}})}function F(S){Fi(S,i,z=>{for(let{target:G,isIntersecting:ce}of z)G.classList.toggle("onscreen",ce)})}s(()=>{async function S(){let{searchText:z,currentGroup:G,databaseLoaded:ce,customEmoji:Z}=a;if(!ce)a.currentEmojis=[],a.searchMode=!1;else if(z.length>=si){let ie=await _(z);a.searchText===z&&(w(ie),y(!0))}else{let{id:ie}=G;if(ie!==-1||Z&&Z.length){let be=await he(ie);a.currentGroup.id===ie&&(w(be),y(!1))}}}S()});let A=()=>{en(()=>Mi(n.tabpanelElement))};s(()=>{let{currentEmojis:S,emojiVersion:z}=a,G=S.filter(ce=>ce.unicode).filter(ce=>Ta(ce)&&!jn.has(ce.unicode));if(!z&&G.length)w(S),en(()=>D(G));else{let ce=z?S:S.filter(J);w(ce),A()}});function D(S){$i(S,n.baselineEmoji,d)?A():a.currentEmojis=[...a.currentEmojis]}function J(S){return!S.unicode||!Ta(S)||jn.get(S.unicode)}async function Q(S){let z=a.emojiVersion||await Tn();return S.filter(({version:G})=>!G||G<=z)}async function ae(S){return ki(S,a.emojiVersion||await Tn())}async function he(S){let z=S===-1?a.customEmoji:await a.database.getEmojiByGroup(S);return ae(await Q(z))}async function _(S){return ae(await Q(await a.database.getEmojiBySearchQuery(S)))}s(()=>{}),s(()=>{function S(){let{searchMode:G,currentEmojis:ce}=a;if(G)return[{category:"",emojis:ce}];let Z=new Map;for(let ie of ce){let be=ie.category||"",Pe=Z.get(be);Pe||(Pe=[],Z.set(be,Pe)),Pe.push(ie)}return[...Z.entries()].map(([ie,be])=>({category:ie,emojis:be})).sort((ie,be)=>a.customCategorySorting(ie.category,be.category))}let z=S();m(z)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:S}=a;_a(()=>{a.searchText=(S||"").trim(),a.activeSearchItem=-1})});function v(S){if(!a.searchMode||!a.currentEmojis.length)return;let z=G=>{nt(S),a.activeSearchItem=Sn(G,a.activeSearchItem,a.currentEmojis)};switch(S.key){case"ArrowDown":return z(!1);case"ArrowUp":return z(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return nt(S),me(a.currentEmojis[a.activeSearchItem].id)}}function re(S){let{target:z}=S,G=z.closest(".nav-button");if(!G)return;let ce=parseInt(G.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(Z=>Z.id===ce)}function Se(S){let{target:z,key:G}=S,ce=Z=>{Z&&(nt(S),Z.focus())};switch(G){case"ArrowLeft":return ce(z.previousElementSibling);case"ArrowRight":return ce(z.nextElementSibling);case"Home":return ce(z.parentElement.firstElementChild);case"End":return ce(z.parentElement.lastElementChild)}}async function ge(S){let z=await a.database.getEmojiByUnicodeOrName(S),G=[...a.currentEmojis,...a.currentFavorites].find(Z=>Z.id===S),ce=G.unicode&&T(G,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount(S),{emoji:z,skinTone:a.currentSkinTone,...ce&&{unicode:ce},...G.name&&{name:G.name}}}async function me(S){let z=ge(S);g("emoji-click-sync",z),g("emoji-click",await z)}function R(S){let{target:z}=S;if(!z.classList.contains("emoji"))return;nt(S);let G=z.id.substring(4);me(G)}function we(S){a.currentSkinTone=S,a.skinTonePickerExpanded=!1,p("skintone-button"),g("skin-tone-change",{skinTone:S}),a.database.setPreferredSkinTone(S)}function pe(S){let{target:{id:z}}=S,G=z&&z.match(/^skintone-(\d)/);if(!G)return;nt(S);let ce=parseInt(G[1],10);we(ce)}function _e(S){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(nt(S),en(()=>p("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function V(S){if(!a.skinTonePickerExpanded)return;let z=async G=>{nt(S),a.activeSkinTone=G};switch(S.key){case"ArrowUp":return z(Sn(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return z(Sn(!1,a.activeSkinTone,a.skinTones));case"Home":return z(0);case"End":return z(a.skinTones.length-1);case"Enter":return nt(S),we(a.activeSkinTone);case"Escape":return nt(S),a.skinTonePickerExpanded=!1,p("skintone-button")}}function ve(S){if(a.skinTonePickerExpanded&&S.key===" ")return nt(S),we(a.activeSkinTone)}async function ue(S){let{relatedTarget:z}=S;(!z||z.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function He(S){a.rawSearchText=S.target.value}return{$set(S){Zt(a,S)},$destroy(){o.abort()}}}var Vi="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Gi="en",Ji={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Ki=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Ha=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Qi=`:host{--emoji-font-family:${Aa}}`,Lt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=Ki+Qi,this.shadowRoot.appendChild(n),this._ctx={locale:Gi,dataSource:Vi,skinToneEmoji:li,customCategorySorting:pi,customEmoji:null,i18n:Ji,emojiVersion:null,...e};for(let o of Ha)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){Ia(this),this._cmp||(this._cmp=Wi(this.shadowRoot,this._ctx))}disconnectedCallback(){Ia(this),tn(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new Ht({locale:e,dataSource:n}))}_dbFlush(){tn(()=>this._dbCreate())}},qa={};for(let t of Ha)qa[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(Lt.prototype,qa);function Ia(t){t instanceof Lt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",Lt);var Oa={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Pa="omnichannel-floating-context-menu";function bt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fe(){document.getElementById(Pa)?.remove()}function Ra(t,e,n){Fe();let o=document.createElement("div");o.id=Pa,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,c=t,p=e;c+i.width>a-12&&(c=Math.max(12,a-i.width-12)),p+i.height>s-12&&(p=Math.max(12,s-i.height-12)),o.style.left=`${c}px`,o.style.top=`${p}px`,o.style.visibility="visible",o.addEventListener("click",b=>b.stopPropagation()),o.addEventListener("contextmenu",b=>b.preventDefault());let d=()=>{Fe(),document.removeEventListener("click",d),document.removeEventListener("scroll",d,!0),document.removeEventListener("keydown",g)},g=b=>{b.key==="Escape"&&d()};return setTimeout(()=>{document.addEventListener("click",d),document.addEventListener("scroll",d,!0),document.addEventListener("keydown",g)},0),o}function Na(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:c}=n,p=o.conversation_status==="closed",d=Number(o.unread_count||0)>0,g=new Set(Array.isArray(o.tags)?o.tags:[]),b=i.filter(m=>m.scope==="chat"||m.scope==="both"),h=a.length>0?a.map(m=>{let T=String(m.full_name||m.name||"Agente"),j=o.assigned_to_user_id===String(m.id)||o.assigned_to_name===T;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${j?"is-active":""}" data-uid="${bt(m.id)}" data-uname="${bt(T)}">
                <i class="${j?"ri-check-line":"ri-user-line"}"></i>
                <span>${bt(T)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',w=b.length>0?b.map(m=>{let T=g.has(m.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${T?"is-active":""}" data-tag="${bt(m.name)}">
                <span class="omni-ctx-tag-dot" style="background:${bt(m.color||"#3b82f6")};"></span>
                <span style="flex:1;">${bt(m.name)}</span>
                ${T?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',y=Ra(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${p?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${p?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${bt(o.assigned_to_name)})`:""}</span>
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
          ${w}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);y.querySelectorAll(".js-ctx-open-sub").forEach(m=>{m.addEventListener("click",T=>{T.stopPropagation();let j=m.dataset.sub;y.querySelectorAll(".omni-ctx-submenu").forEach(I=>{let q=I;q.id===`ctx-sub-${j}`?q.style.display=q.style.display==="flex"?"none":"flex":q.style.display="none"})})}),y.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{Fe();try{let m=p?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:m})}),C(m==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await c()}catch(m){C("Error",m.message,"danger")}}),y.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{Fe();try{let m=d?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(m,{method:"POST"}),C(d?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await c()}catch(m){C("Error",m.message,"danger")}}),y.querySelectorAll(".js-ctx-assign-agent").forEach(m=>{m.addEventListener("click",async()=>{let T=m.dataset.uid||"",j=m.dataset.uname||"";Fe();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:T,user_name:j})}),C(j?`Asignado a ${j}`:"Asignaci\xF3n removida",o.contact_name,"success"),await c()}catch(I){C("Error asignando chat",I.message,"danger")}})}),y.querySelectorAll(".js-ctx-toggle-tag").forEach(m=>{m.addEventListener("click",async()=>{let T=m.dataset.tag||"";if(T){g.has(T)?g.delete(T):g.add(T),Fe();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(g)})}),C("Etiquetas actualizadas",o.contact_name,"success"),await c()}catch(j){C("Error actualizando etiquetas",j.message,"danger")}}})}),y.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(Fe(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),C("Conversaci\xF3n eliminada",o.contact_name,"success"),await c()}catch(m){C("Error eliminando chat",m.message,"danger")}})}function za(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:c,onForward:p,onOpenNotesWithDraft:d}=n,g=Number(o.pinned_message_id||0)===Number(i.id),h=Ra(t,e,`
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
    `);h.querySelectorAll(".js-ctx-msg-react").forEach(w=>{w.addEventListener("click",async()=>{let y=w.dataset.emoji||"";if(Fe(),!!y)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:y})}),await s()}catch(m){C("Error al reaccionar",m.message,"danger")}})}),h.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{Fe(),c(i)}),h.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{Fe();let w=String(i.body||"").trim();if(!w){C("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(w),C("Copiado","Texto copiado al portapapeles.","success")}catch{C("No se pudo copiar",w,"info")}}),h.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{Fe(),p(i)}),h.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{Fe();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:g?null:i.id,body:g?"":i.body||"[Archivo adjunto]"})}),C(g?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(w){C("Error fijando mensaje",w.message,"danger")}}),h.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{Fe();let w=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(w){w.classList.toggle("is-selected-msg");let y=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;C(y>0?`${y} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),h.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{Fe();let w=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!w||!w.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${w.trim()}`})}),C("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),d("")}catch(y){C("Error guardando recordatorio",y.message,"danger")}}),h.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{Fe();let w=String(i.body||"").trim();d(w?`Ref. mensaje: "${w.slice(0,120)}"
`:"")})}var Da={open:{label:"ABIERTO",color:"#3b82f6",glow:"rgba(59, 130, 246, 0.38)",bg:"rgba(59, 130, 246, 0.16)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",glow:"rgba(245, 158, 11, 0.36)",bg:"rgba(245, 158, 11, 0.16)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",glow:"rgba(139, 92, 246, 0.38)",bg:"rgba(139, 92, 246, 0.16)",step:2},resolved:{label:"RESUELTO",color:"#10b981",glow:"rgba(16, 185, 129, 0.36)",bg:"rgba(16, 185, 129, 0.16)",step:3},closed:{label:"CERRADO",color:"#64748b",glow:"rgba(100, 116, 139, 0.3)",bg:"rgba(100, 116, 139, 0.16)",step:3}},Ua={low:{label:"Baja",color:"#64748b",bg:"rgba(100,116,139,0.12)"},normal:{label:"Normal",color:"#2563eb",bg:"rgba(37,99,235,0.12)"},high:{label:"Alta",color:"#d97706",bg:"rgba(245,158,11,0.14)"},urgent:{label:"Urgente",color:"#dc2626",bg:"rgba(239,68,68,0.14)"}};function Ot(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function Fa(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let c of i){let p=s?`${s} ${c}`:c;if(t.measureText(p).width>n&&s){if(a.push(s),s=c,a.length>=o-1)break}else s=p}if(s){let c=s;if(a.length===o-1)for(;t.measureText(c+"\u2026").width>n&&c.length>4;)c=c.slice(0,-1);a.push(c)}return a.slice(0,o)}function nn(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=720,i.height=1280;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),c=Da[s]||Da.open,p=String(t.priority||"normal").toLowerCase(),d=Ua[p]||Ua.normal,g=t.code||`TKT-${String(t.id).padStart(4,"0")}`,b=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),h=a.createLinearGradient(0,0,720,1280);h.addColorStop(0,"#07090f"),h.addColorStop(.5,"#0f1320"),h.addColorStop(1,"#090b12"),a.fillStyle=h,a.fillRect(0,0,720,1280);let w=a.createRadialGradient(720*.5,140,20,720*.5,140,420);w.addColorStop(0,c.glow),w.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=w,a.fillRect(0,0,720,620),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.62)",a.font='700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),720/2,74),a.fillStyle="#ffffff",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Actualizaci\xF3n de Ticket",720/2,114),a.textAlign="left";let y=44,m=152,T=632,j=1028;a.save(),a.shadowColor="rgba(0, 0, 0, 0.55)",a.shadowBlur=44,a.shadowOffsetY=18,Ot(a,y,m,T,j,36),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Ot(a,y,m,T,j,36),a.clip();let I=310,q=a.createLinearGradient(y,m,y+T,m+I);q.addColorStop(0,"#0f172a"),q.addColorStop(1,"#182235"),a.fillStyle=q,a.fillRect(y,m,T,I),a.fillStyle=c.color,a.fillRect(y,m,T,8),a.font='700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let P=a.measureText(c.label).width+44,r=720/2-P/2,L=m+42;Ot(a,r,L,P,40,20),a.fillStyle=c.bg,a.fill(),a.strokeStyle=c.color,a.lineWidth=1.8,a.stroke(),a.beginPath(),a.arc(r+18,L+20,5,0,Math.PI*2),a.fillStyle=c.color,a.fill(),a.fillStyle="#ffffff",a.fillText(c.label,r+30,L+25),a.textAlign="center",a.fillStyle="#ffffff",a.font='800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${g}`,720/2,m+154),a.fillStyle="rgba(255,255,255,0.58)",a.font='500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(b,720/2,m+188);let M=["Recibido","En atenci\xF3n","Resuelto"],U=m+244,F=y+64,A=y+T-64,D=(A-F)/2;a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=4,a.beginPath(),a.moveTo(F,U),a.lineTo(A,U),a.stroke();let J=F+D*Math.min(2,Math.max(0,c.step-1));a.strokeStyle=c.color,a.lineWidth=4.5,a.beginPath(),a.moveTo(F,U),a.lineTo(J,U),a.stroke(),M.forEach((me,R)=>{let we=F+D*R,pe=R+1<=c.step;a.beginPath(),a.arc(we,U,pe?10:7,0,Math.PI*2),a.fillStyle=pe?c.color:"#334155",a.fill(),pe&&(a.strokeStyle="#ffffff",a.lineWidth=2.5,a.stroke()),a.fillStyle=pe?"#ffffff":"rgba(255,255,255,0.48)",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=R===0?"left":R===2?"right":"center",a.fillText(me,we,U+30)}),a.textAlign="left";let Q=m+I+2;a.setLineDash([10,8]),a.strokeStyle="#e2e8f0",a.lineWidth=2.5,a.beginPath(),a.moveTo(y+26,Q),a.lineTo(y+T-26,Q),a.stroke(),a.setLineDash([]);let ae=y+34,he=T-68,_=Q+42;a.fillStyle="#64748b",a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",ae,_),_+=32,a.fillStyle="#0f172a",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Fa(a,t.subject||"Soporte T\xE9cnico",he,2).forEach(me=>{a.fillText(me,ae,_),_+=36}),t.description&&(_+=4,a.fillStyle="#475569",a.font='400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Fa(a,t.description,he,3).forEach(R=>{a.fillText(R,ae,_),_+=24})),_+=20;let re=(me,R,we,pe,_e,V,ve="#0f172a")=>{Ot(a,me,R,we,pe,18),a.fillStyle="#f8fafc",a.fill(),a.strokeStyle="#e2e8f0",a.lineWidth=1.2,a.stroke(),a.fillStyle="#64748b",a.font='700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(_e.toUpperCase(),me+18,R+28),a.fillStyle=ve,a.font='700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(V||"\u2014").slice(0,26),me+18,R+58)},Se=(he-14)/2;re(ae,_,he,80,"Cliente",t.customerName||"Cliente"),_+=94,re(ae,_,Se,80,"Categor\xEDa",t.category||"Soporte"),re(ae+Se+14,_,Se,80,"Prioridad",d.label,d.color),_+=94,re(ae,_,he,80,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar");let ge=m+j-54;return Ot(a,ae,ge-12,he,44,14),a.fillStyle="#f1f5f9",a.fill(),a.textAlign="center",a.fillStyle="#475569",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas ayuda adicional",720/2,ge+15),a.textAlign="left",a.restore(),a.fillStyle="#0d111c",a.beginPath(),a.arc(y,Q,18,0,Math.PI*2),a.arc(y+T,Q,18,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.45)",a.font='500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`Ticket verificado \xB7 ${e}`,720/2,1236),a.textAlign="left",i.toDataURL("image/jpeg",.88)}function ft(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function X(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Wa(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Xi(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function In(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,messages:s=[],draftNote:c=""}=t,p=new Set(Array.isArray(e.tags)?e.tags:[]),d=i.filter(r=>r.scope==="chat"||r.scope==="both"),g=n?Xi(n):0,b=s.filter(r=>(r.media_type==="image"||r.media_type==="video")&&!!r.media_url).slice().reverse(),h=s.filter(r=>r.media_type==="document"&&!!r.media_url).slice().reverse(),w=b.length+h.length,y=(r,L=0)=>{let M=r.media_type==="video",U=r.media_filename||(M?"Video del chat":"Imagen del chat");return`
      <button
        type="button"
        class="m3-crm-media-tile js-crm-open-media"
        data-media-type="${M?"video":"image"}"
        data-media-url="${X(r.media_url)}"
        data-media-title="${X(U)}"
        title="${X(U)}"
      >
        ${M?`<video src="${X(r.media_url)}#t=0.1" muted playsinline preload="metadata"></video>
               <span class="m3-crm-media-play" aria-hidden="true"><i class="ri-play-fill"></i></span>`:`<img src="${X(r.media_url)}" alt="${X(U)}" loading="lazy" />`}
        ${L>0?`<span class="m3-crm-media-more">+${L}</span>`:""}
      </button>
    `},m=r=>{let L=r.media_filename||"Documento adjunto",M=L.includes(".")&&L.split(".").pop()?.toUpperCase()||"DOC",U=M==="PDF"||String(r.media_mimetype||"").includes("pdf"),F=["XLS","XLSX","CSV"].includes(M),A=U?"is-pdf":F?"is-sheet":"is-doc",D=U?"ri-file-pdf-2-line":F?"ri-file-excel-2-line":"ri-file-text-line";return`
      <button
        type="button"
        class="m3-crm-doc-row js-crm-open-media"
        data-media-type="document"
        data-media-url="${X(r.media_url)}"
        data-media-title="${X(L)}"
      >
        <span class="m3-crm-doc-ico ${A}"><i class="${D}"></i></span>
        <span class="m3-crm-doc-info">
          <strong class="m3-crm-doc-name">${X(L)}</strong>
          <span class="m3-crm-doc-meta">${X(M)} \xB7 ${X(r.time_label||"")}</span>
        </span>
        <i class="ri-external-link-line m3-crm-doc-arrow"></i>
      </button>
    `},T=`
    <div class="crm-rp-block" id="crm-rp-media-block">
      <div class="crm-rp-block-head">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          <i class="ri-gallery-line"></i>
          <span>Multimedia y archivos</span>
        </span>
        <span class="crm-rp-count-pill">${w}</span>
      </div>

      ${w===0?'<div class="crm-rp-empty">Sin im\xE1genes, videos ni documentos en este chat.</div>':`
            <div class="m3-crm-media-subtabs" role="tablist">
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab active" data-subtab="media">
                Fotos y videos (${b.length})
              </button>
              <button type="button" class="m3-crm-media-subtab js-crm-media-subtab" data-subtab="docs">
                Documentos (${h.length})
              </button>
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-visual">
              ${b.length===0?'<div class="crm-rp-empty">No hay im\xE1genes ni videos compartidos.</div>':`<div class="m3-crm-media-grid" id="crm-rp-media-grid">
                      ${b.slice(0,6).map((r,L)=>y(r,L===5&&b.length>6?b.length-6:0)).join("")}
                    </div>
                    ${b.length>6?`<div class="m3-crm-media-grid is-hidden" id="crm-rp-media-grid-extra" style="display:none;margin-top:6px;">
                            ${b.slice(6).map(r=>y(r)).join("")}
                          </div>
                          <button type="button" id="btn-crm-media-expand" class="m3-crm-media-expand-btn">
                            Ver todos (${b.length})
                          </button>`:""}`}
            </div>

            <div class="m3-crm-media-pane" id="crm-rp-media-pane-docs" style="display:none;">
              ${h.length===0?'<div class="crm-rp-empty">No hay documentos compartidos.</div>':`<div class="m3-crm-doc-list">
                      ${h.map(r=>m(r)).join("")}
                    </div>`}
            </div>
          `}
    </div>
  `,j=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',I=`
    <div class="crm-rp-section">
      <div class="crm-rp-hero-card">
        <div class="crm-rp-hero-cover" aria-hidden="true"></div>
        <div class="crm-rp-hero-body">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <button
            type="button"
            id="btn-crm-rp-upload-avatar"
            class="crm-rp-avatar crm-rp-avatar-btn crm-rp-hero-avatar"
            style="background:${X(e.avatar_color||"#2563eb")};"
            title="Cambiar foto del contacto"
            aria-label="Cambiar foto del contacto"
          >
            ${e.avatar_url?`<img src="${X(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${X((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
            <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
          </button>
          <strong class="crm-rp-name">${X(n?.fullName||e.contact_name)}</strong>
          <div class="crm-rp-sub">
            <span>${X(n?.phone||e.contact_handle||"--")}</span>
          </div>
          <div class="crm-rp-hero-badges">
            ${j}
            ${n?.customerCode?`<span class="crm-rp-code-pill">${X(n.customerCode)}</span>`:""}
          </div>
          <div class="crm-rp-hero-loc">
            <i class="ri-map-pin-2-line"></i>
            <span>${X(n?.address||"Sin direcci\xF3n registrada")}</span>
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
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-months">${n?`${g} ${g===1?"mes":"meses"}`:"\u2014"}</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Tickets</span>
            <strong class="crm-rp-kv-val" id="crm-rp-kpi-tickets">\u2026</strong>
          </div>
          <div class="crm-rp-kv-row">
            <span class="crm-rp-kv-label">Plan asignado</span>
            <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${X(n?.serviceName||n?.planName||"Sin plan")}">
              ${X(n?.serviceName||n?.planName||"Sin plan")}${n?.servicePrice?` \xB7 ${Wa(n.servicePrice)}`:""}
            </strong>
          </div>
          ${e.assigned_to_name?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Agente</span>
                   <strong class="crm-rp-kv-val">${X(e.assigned_to_name)}</strong>
                 </div>`:""}
          ${n?.identification?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">DNI / RUC</span>
                   <strong class="crm-rp-kv-val">${X(n.identification)}</strong>
                 </div>`:""}
          ${n?.email?`<div class="crm-rp-kv-row">
                   <span class="crm-rp-kv-label">Correo</span>
                   <strong class="crm-rp-kv-val crm-rp-kv-truncate" title="${X(n.email)}">${X(n.email)}</strong>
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
      ${T}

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
  `,q=`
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
  `,P=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${p.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${d.length>0?d.map(r=>{let L=p.has(r.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${L?"is-active":""}"
                        data-tag="${X(r.name)}"
                        style="--tag-c:${X(r.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${X(r.name)}</span>
                        ${L?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${X(c)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(r=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${X(r.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${X(r.author_name||"Agente")} \xB7 ${r.created_at?new Date(r.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${r.id}" title="Eliminar nota">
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
        ${o==="profile"?I:o==="tickets"?q:P}
      </div>
    </aside>
  `}function Va(t){let{conv:e,customer:n,users:o=[],apiFetch:i,refreshInbox:a,onSwitchTab:s,onOpenMedia:c,onClose:p}=t,d=document.getElementById("crm-right-panel");if(!d)return;d.querySelector("#btn-close-side-drawer")?.addEventListener("click",p),d.querySelectorAll(".js-crm-media-subtab").forEach(A=>{A.addEventListener("click",()=>{let D=A.dataset.subtab||"media";d.querySelectorAll(".js-crm-media-subtab").forEach(ae=>ae.classList.toggle("active",ae===A));let J=d.querySelector("#crm-rp-media-pane-visual"),Q=d.querySelector("#crm-rp-media-pane-docs");J&&(J.style.display=D==="media"?"block":"none"),Q&&(Q.style.display=D==="docs"?"block":"none")})}),d.querySelector("#btn-crm-media-expand")?.addEventListener("click",A=>{let D=d.querySelector("#crm-rp-media-grid-extra"),J=A.currentTarget;if(!D)return;let Q=D.style.display==="none";D.style.display=Q?"grid":"none",J.textContent=Q?"Mostrar menos":"Ver todos"}),d.querySelectorAll(".js-crm-open-media").forEach(A=>{A.addEventListener("click",()=>{let D=A,J=D.dataset.mediaType||"image",Q=D.dataset.mediaUrl||"",ae=D.dataset.mediaTitle||"Archivo adjunto";Q&&(c?c({mediaType:J,mediaUrl:Q,mediaTitle:ae}):window.open(Q,"_blank","noopener"))})});let g=d.querySelector("#crm-rp-avatar-input");d.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{g?.click()}),g?.addEventListener("change",async()=>{let A=g.files?.[0];if(g.value="",!!A)try{let D=URL.createObjectURL(A),J=await new Promise((ae,he)=>{let _=new Image;_.onload=()=>{try{let re=document.createElement("canvas");re.width=512,re.height=512;let Se=re.getContext("2d");if(!Se)return he(new Error("Canvas no disponible"));let ge=Math.min(_.width,_.height),me=(_.width-ge)/2,R=(_.height-ge)/2;Se.drawImage(_,me,R,ge,ge,0,0,512,512),URL.revokeObjectURL(D),ae(re.toDataURL("image/jpeg",.86))}catch(v){URL.revokeObjectURL(D),he(v)}},_.onerror=()=>{URL.revokeObjectURL(D),he(new Error("No se pudo leer la imagen"))},_.src=D}),Q=await i(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:J})});Q?.avatar_url&&(e.avatar_url=Q.avatar_url,C("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(D){C("Error subiendo foto",D.message,"danger")}});let b=!1,h=async A=>{if(!b){b=!0;try{let D=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),J=nn(A,D);if(!J)return;let Q=A.code||`TKT-${String(A.id).padStart(4,"0")}`,ae=ft(A.status),he=`\u{1F3AB} Ticket #${Q} \u2014 Estado: ${ae}${A.assignedTechnician?` \xB7 T\xE9cnico: ${A.assignedTechnician}`:""}`;await i(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:he,media_type:"image",media_url:J,media_filename:`${Q.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(A.id),ticket_code:Q,ticket_subject:String(A.subject||""),ticket_category:String(A.category||"Soporte T\xE9cnico"),ticket_priority:String(A.priority||"normal"),ticket_status:String(A.status||"open"),ticket_technician:String(A.assignedTechnician||""),ticket_customer:String(A.customerName||e.contact_name||""),ticket_description:String(A.description||"")}})})}finally{b=!1}}},w=d.querySelector("#crm-rp-new-ticket-form"),y=d.querySelector("#crm-tkt-tech"),m=d.querySelector("#crm-tkt-tech-search"),T=d.querySelector("#crm-tech-search-wrap"),j=d.querySelector("#crm-tech-dropdown"),I=d.querySelector("#crm-tech-selected-chip"),q=o.map(A=>({id:String(A.id||""),name:String(A.full_name||A.name||A.username||"Usuario").trim(),role:String(A.role_name||A.roleName||A.role||"Usuario").trim(),email:String(A.email||A.username||"").trim(),avatarUrl:String(A.avatarUrl||A.avatar_url||"").trim()})),P=!1,r=async()=>{if(!P){P=!0;try{let A=await i("/api/users"),D=Array.isArray(A?.data)?A.data:Array.isArray(A?.users)?A.users:[];D.length>0&&(q=D.filter(J=>J.active!==!1&&J.status!=="inactive").map(J=>({id:String(J.id||""),name:String(J.name||J.full_name||J.fullName||J.username||"Usuario").trim(),role:String(J.roleName||J.role_name||J.role||"Usuario").trim(),email:String(J.email||J.username||"").trim(),avatarUrl:String(J.avatarUrl||J.avatar_url||"").trim()})))}catch{}}},L=()=>{y&&(y.value=""),I&&(I.style.display="none",I.innerHTML=""),T&&(T.style.display="flex"),m&&(m.value="")},M=A=>{if(y&&(y.value=A.name),j&&(j.style.display="none"),T&&(T.style.display="none"),I){let D=A.name.split(/\s+/).map(J=>J[0]||"").join("").slice(0,2).toUpperCase()||"US";I.innerHTML=`
        <span class="crm-tech-mini-av">${A.avatarUrl?`<img src="${X(A.avatarUrl)}" alt="" />`:X(D)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${X(A.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${X(A.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,I.style.display="flex",I.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{L(),m?.focus()})}},U=A=>{if(!j)return;let D=A.trim().toLowerCase(),J=q.filter(Q=>!D||Q.name.toLowerCase().includes(D)||Q.role.toLowerCase().includes(D)||Q.email.toLowerCase().includes(D));J.length===0?j.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${X(A)}"</div>`:(j.innerHTML=J.slice(0,12).map((Q,ae)=>{let he=Q.name.split(/\s+/).map(_=>_[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${ae}" role="option">
              <span class="crm-tech-mini-av">${Q.avatarUrl?`<img src="${X(Q.avatarUrl)}" alt="" />`:X(he)}</span>
              <span class="crm-tech-opt-info">
                <strong>${X(Q.name)}</strong>
                <small>${X(Q.role)}${Q.email?` \xB7 ${X(Q.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),j.querySelectorAll(".js-crm-tech-opt").forEach(Q=>{Q.addEventListener("mousedown",ae=>{ae.preventDefault();let he=Number(Q.dataset.idx),_=J[he];_&&M(_)})})),j.style.display="flex"};m?.addEventListener("focus",async()=>{await r(),U(m.value)}),m?.addEventListener("input",()=>{U(m.value)}),m?.addEventListener("blur",()=>{setTimeout(()=>{j&&(j.style.display="none")},160)}),d.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!w)return;let A=w.style.display==="none";w.style.display=A?"flex":"none",A&&(r(),d.querySelector("#crm-tkt-subject")?.focus())}),d.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{w&&(w.reset(),L(),w.style.display="none")}),w?.addEventListener("submit",async A=>{A.preventDefault();let D=String(d.querySelector("#crm-tkt-subject")?.value||"").trim();if(!D)return;let J=String(d.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),Q=String(d.querySelector("#crm-tkt-priority")?.value||"normal"),ae=String(d.querySelector("#crm-tkt-tech")?.value||"").trim(),he=String(d.querySelector("#crm-tkt-desc")?.value||"").trim(),_=!!d.querySelector("#crm-tkt-notify")?.checked;try{let v=await i("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:J,priority:Q,subject:D,description:he,status:"open",assignedTechnician:ae})});w.reset(),L(),w.style.display="none",_&&v?.ticket?(await h({id:v.ticket.id,subject:v.ticket.subject,category:v.ticket.category,priority:v.ticket.priority,status:v.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:v.ticket.assigned_technician,updatedAt:v.ticket.created_at}),C("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):C("Ticket creado",`#TKT-${String(v?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(v){C("Error creando ticket",v.message,"danger")}}),d.querySelectorAll(".js-crm-rp-tab").forEach(A=>{A.addEventListener("click",()=>{let D=A.dataset.tab||"profile";s(D)})}),d.querySelectorAll(".js-crm-rp-toggle-tag").forEach(A=>{A.addEventListener("click",async()=>{let D=A.dataset.tag||"";if(!D)return;let J=new Set(Array.isArray(e.tags)?e.tags:[]);J.has(D)?J.delete(D):J.add(D);try{await i(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(J)})}),await a()}catch(Q){C("Error actualizando etiquetas",Q.message,"danger")}})}),d.querySelector("#crm-rp-note-form")?.addEventListener("submit",async A=>{A.preventDefault();let D=d.querySelector("#crm-rp-note-input"),J=String(D?.value||"").trim();if(J)try{await i(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:J})}),D&&(D.value=""),C("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(Q){C("Error guardando nota",Q.message,"danger")}}),d.querySelectorAll(".js-crm-rp-del-note").forEach(A=>{A.addEventListener("click",async()=>{let D=Number(A.dataset.noteId);if(D)try{await i(`/api/inbox/notes/${D}`,{method:"DELETE"}),await a()}catch(J){C("Error eliminando nota",J.message,"danger")}})}),(async()=>{let A=document.getElementById("crm-rp-invoices-list"),D=document.getElementById("crm-rp-invoices-count"),J=document.getElementById("crm-rp-tickets-list"),Q=document.getElementById("crm-rp-tickets-count"),ae=document.getElementById("crm-rp-kpi-tickets"),he=document.getElementById("crm-rp-smartolt-block"),_=document.getElementById("crm-rp-smartolt-body"),v=async(re="",Se=!1)=>{if(!(!he||!_))try{let ge=new URLSearchParams;re?ge.set("serial",re):n?.equipmentSerial&&ge.set("serial",String(n.equipmentSerial)),n?.customerCode&&ge.set("customerCode",String(n.customerCode)),(n?.fullName||e.contact_name)&&ge.set("name",String(n?.fullName||e.contact_name)),Se&&ge.set("force","1");let me=await i(`/api/smartolt/onu/lookup?${ge.toString()}`);if(!me?.enabled){he.style.display="none";return}he.style.display="flex";let R=me.onu;if(!R){_.innerHTML=`
            <div style="font-size:0.75rem;color:var(--ui-text-3);">No se encontr\xF3 ONU vinculada autom\xE1ticamente.</div>
            <div style="display:flex;gap:5px;">
              <input type="text" id="crm-smartolt-sn-input" class="form-control" placeholder="Buscar por SN o External ID\u2026" style="flex:1;font-size:0.75rem;padding:5px 8px;" value="${X(re)}" />
              <button type="button" id="btn-crm-smartolt-sn-go" class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem;">Buscar</button>
            </div>
          `,_.querySelector("#btn-crm-smartolt-sn-go")?.addEventListener("click",()=>{let xe=_.querySelector("#crm-smartolt-sn-input")?.value?.trim()||"";xe&&v(xe,!0)});return}let we=String(R.status||"").toLowerCase(),pe=we.includes("online")?"is-ok":we.includes("power")?"is-warn":"is-danger",_e=R.signalQuality==="optimal"?"is-ok":R.signalQuality==="warning"?"is-warn":R.signalQuality==="critical"?"is-danger":"is-muted",V=String(R.adminStatus||"").toLowerCase()==="disabled",ve=we.includes("los"),ue=we.includes("power"),He=we.includes("online"),S=V?"Servicio suspendido administrativamente en OLT":ve?"Sin se\xF1al \xF3ptica (LOS) \u2014 Posible corte o desconexi\xF3n de fibra":ue?"Falla de energ\xEDa (Power Fail) \u2014 Router/ONU apagado o sin luz":He&&R.signalQuality==="critical"?"Online con atenuaci\xF3n cr\xEDtica \u2014 Revisar conector/empalme":He?"Enlace \xF3ptico operativo":`Estado actual: ${R.status}`,z=!!(n?.id&&(R.sn||R.externalId)&&String(n.equipmentSerial||"").trim().toLowerCase()!==String(R.sn||R.externalId).trim().toLowerCase()),G=parseFloat(String(R.rxPower||"").replace(/[^\d.-]/g,"")),ce=Number.isFinite(G)?Math.max(8,Math.min(100,Math.round((G+32)/16*100))):R.signalQuality==="optimal"?90:R.signalQuality==="warning"?55:25,Z=20,ie=Math.max(1,Math.round(ce/100*Z)),be=R.signalQuality==="optimal"?"is-ok":R.signalQuality==="warning"?"is-warn":"is-danger",Pe=Array.from({length:Z},(xe,Me)=>`<span class="crm-signal-bar ${Me<ie?`is-filled ${be}`:""}"></span>`).join("");_.innerHTML=`
          <div class="crm-smartolt-head">
            <strong class="crm-smartolt-olt">${X(R.oltName||"OLT")} \xB7 ${X(R.board)}/${X(R.port)}:${X(R.onuId)}</strong>
            <span class="crm-rp-badge ${pe}">${X(R.status)}</span>
          </div>
          <div style="font-size:0.71rem;color:var(--ui-text-2);background:var(--ui-bg-2,rgba(128,128,128,0.08));padding:5px 8px;border-radius:8px;">
            ${X(S)}
          </div>
          <div class="crm-signal-meter-block">
            <div class="crm-signal-meter-head">
              <span class="crm-rp-kv-label">Se\xF1al Rx / Tx</span>
              <span class="crm-signal-meter-val ${_e}">${X(R.rxPower)} / ${X(R.txPower)} \xB7 ${X(R.signalLabel)}</span>
            </div>
            <div class="crm-signal-bars" role="img" aria-label="Calidad de se\xF1al \xF3ptica ${ce}%">
              ${Pe}
            </div>
          </div>
          <div class="crm-rp-kv-row" style="padding:2px 0;">
            <span class="crm-rp-kv-label">Serial ONU</span>
            <strong class="crm-rp-kv-val" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;">${X(R.sn||R.externalId)}</strong>
          </div>
          ${R.downloadProfile&&R.downloadProfile!=="\u2014"?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Perfil OLT</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.73rem;">\u2193 ${X(R.downloadProfile)} \xB7 \u2191 ${X(R.uploadProfile)}</strong>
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
                <strong id="crm-smartolt-dl-val" class="m3-olt-speed-num">${X(R.downloadSpeed||R.downloadProfile||"\u2014")}</strong>
              </div>
              <div class="m3-olt-speed-pill is-ul">
                <span class="m3-olt-speed-lbl">\u2191 Subida</span>
                <strong id="crm-smartolt-ul-val" class="m3-olt-speed-num">${X(R.uploadSpeed||R.uploadProfile||"\u2014")}</strong>
              </div>
            </div>
            <div id="crm-smartolt-traffic-graph-wrap" class="m3-olt-graph-wrap" style="display:none;">
              <img id="crm-smartolt-traffic-graph" alt="Tr\xE1fico en tiempo real ONU" />
            </div>
          </div>
          ${R.uptime||R.distance?`<div class="crm-rp-kv-row" style="padding:2px 0;">
                  <span class="crm-rp-kv-label">Uptime / Dist.</span>
                  <strong class="crm-rp-kv-val" style="font-size:0.72rem;">${X([R.uptime,R.distance].filter(Boolean).join(" \xB7 "))}</strong>
                </div>`:""}
          ${z?`<button type="button" id="btn-crm-smartolt-link" class="btn btn-secondary btn-sm" style="width:100%;justify-content:center;font-size:0.72rem;padding:5px 8px;color:#b45309;margin-top:2px;">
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
        `;let We=async()=>{if(!R.externalId)return;let xe=_.querySelector("#crm-smartolt-dl-val"),Me=_.querySelector("#crm-smartolt-ul-val"),H=_.querySelector("#crm-smartolt-traffic-graph-wrap"),W=_.querySelector("#crm-smartolt-traffic-graph");try{let N=await i(`/api/smartolt/onu/${encodeURIComponent(R.externalId)}/advanced`),B=N?.traffic?.download||N?.rxRate||N?.downloadRate||N?.speedProfiles?.download||R.downloadProfile,K=N?.traffic?.upload||N?.txRate||N?.uploadRate||N?.speedProfiles?.upload||R.uploadProfile;xe&&B&&(xe.textContent=String(B)),Me&&K&&(Me.textContent=String(K))}catch{}if(H&&W)try{let N=await i(`/api/smartolt/onu/${encodeURIComponent(R.externalId)}/graph/traffic`),B=N?.dataUrl||N?.image||"";B&&(W.src=B,H.style.display="block")}catch{}};_.querySelector("#btn-crm-smartolt-speed-refresh")?.addEventListener("click",()=>{We()}),We(),_.querySelector("#btn-crm-smartolt-link")?.addEventListener("click",async()=>{if(n?.id)try{let xe=await i(`/api/smartolt/customer/${encodeURIComponent(String(n.id))}/link-onu`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({serial:R.sn||R.externalId})});n.equipmentSerial=R.sn||R.externalId,C("SmartOLT",xe?.message||"ONU vinculada al cliente.","success"),v(R.sn||R.externalId,!1)}catch(xe){C("Error SmartOLT",xe.message,"danger")}}),_.querySelector("#btn-crm-smartolt-draft")?.addEventListener("click",()=>{let xe=n?.fullName||e.contact_name||"Estimado cliente",Me="";V?Me=`Hola ${xe}, revisamos su l\xEDnea de fibra \xF3ptica y figura suspendida administrativamente. Perm\xEDtame verificar su estado de cuenta para reactivarla cuanto antes.`:ue?Me=`Hola ${xe}, acabamos de revisar su equipo en nuestra central y nos indica *falta de energ\xEDa el\xE9ctrica (Power Fail)*. Por favor verifique que su router/ONU est\xE9 conectado a la corriente y encendido.`:ve?Me=`Hola ${xe}, revisamos su conexi\xF3n en nuestra central y detectamos *p\xE9rdida de se\xF1al \xF3ptica (LOS)*. Por favor verifique que el cable delgado de fibra \xF3ptica no est\xE9 desconectado o doblado; si todo se ve bien, coordinaremos una visita t\xE9cnica.`:R.signalQuality==="critical"?Me=`Hola ${xe}, su equipo est\xE1 conectado pero registra *se\xF1al \xF3ptica d\xE9bil (${R.rxPower})*. Vamos a coordinar una revisi\xF3n t\xE9cnica para optimizar la potencia de su fibra.`:Me=`Hola ${xe}, acabamos de verificar su conexi\xF3n en nuestra central OLT: su equipo est\xE1 *Online* con se\xF1al \xF3ptica *${R.signalLabel}* (${R.rxPower}). Si nota lentitud, podemos reiniciar su equipo de forma remota ahora mismo.`;let H=document.getElementById("chat-composer-input");H?(H.value=Me,H.dispatchEvent(new Event("input",{bubbles:!0})),H.focus(),C("Diagn\xF3stico listo","Mensaje insertado en el cuadro de texto para enviar.","success")):(navigator.clipboard?.writeText(Me).catch(()=>{}),C("Diagn\xF3stico copiado","Texto copiado al portapapeles.","info"))}),_.querySelectorAll(".js-smartolt-act").forEach(xe=>{xe.addEventListener("click",async()=>{let Me=xe.dataset.act;if(Me==="disable"&&!window.confirm(`\xBFSuspender la ONU ${R.sn||R.externalId} en SmartOLT?`)||Me==="delete"&&!window.confirm(`\u26A0\uFE0F \xBFDesautorizar (eliminar) la ONU ${R.sn||R.externalId} de la OLT? Esta acci\xF3n desconectar\xE1 al cliente.`))return;let H=xe,W=H.innerHTML;H.disabled=!0,H.innerHTML='<i class="ri-loader-4-line ri-spin"></i>';try{let N=await i(`/api/smartolt/onu/${encodeURIComponent(R.externalId)}/${Me}`,{method:"POST"});C("SmartOLT",N?.message||"Comando ejecutado correctamente.","success"),setTimeout(()=>{v(R.sn||R.externalId,!0)},1200)}catch(N){C("Error SmartOLT",N.message,"danger")}finally{H.disabled=!1,H.innerHTML=W}})})}catch{}};if(document.getElementById("btn-crm-smartolt-refresh")?.addEventListener("click",()=>{v("",!0)}),v(),A)if(!n?.id)A.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',D&&(D.textContent="0");else try{let re=await i(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),Se=Array.isArray(re?.data)?re.data:[];D&&(D.textContent=String(Se.length)),Se.length===0?A.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':A.innerHTML=Se.slice(0,12).map(ge=>{let me=String(ge.status||"pending").toLowerCase(),R=me==="paid"?"is-ok":me==="overdue"?"is-danger":"is-warn",we=me==="paid"?"Pagado":me==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${X(ge.period||ge.invoiceNumber||`Recibo #${ge.id}`)}</strong>
                      <div class="crm-rp-row-sub">${X(ge.invoiceNumber||"")}${ge.dueDate?` \xB7 Vence ${X(String(ge.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${Wa(ge.amount??ge.total??0)}</div>
                      <span class="crm-rp-badge ${R}">${we}</span>
                    </div>
                  </div>
                `}).join("")}catch{A.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[re,Se]=await Promise.all([i("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?i(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),me=(Array.isArray(re?.tickets)?re.tickets:[]).filter(V=>Number(V.conversation_id)===Number(e.id)||n?.id&&Number(V.customer_id)===Number(n.id)),R=Array.isArray(Se?.data)?Se.data:[],we=n?.id?R.filter(V=>Number(V.customerId)===Number(n.id)||n.fullName&&String(V.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],pe=[...me.map(V=>({rawId:Number(V.id),isSupportTicket:!0,code:`TKT-${String(V.id).padStart(4,"0")}`,subject:V.subject||V.category||"Ticket de soporte",category:V.category||"Soporte T\xE9cnico",detail:V.description||"",status:String(V.status||"open"),priority:String(V.priority||"normal"),technician:String(V.assigned_technician||""),date:V.updated_at||V.created_at||""})),...we.map(V=>({rawId:Number(V.id),isSupportTicket:!1,code:V.orderCode||`ORD-${V.id}`,subject:V.title||V.type||"Orden t\xE9cnica",category:V.type||"Operaciones",detail:V.notes||V.address||"",status:String(V.status||"pending"),priority:String(V.priority||"normal"),technician:String(V.assignedTechnician||""),date:V.createdAt||""}))],_e=pe.filter(V=>!["closed","resolved","completed","cancelled","rejected"].includes(V.status.toLowerCase())).length;ae&&(ae.textContent=pe.length>0?`${pe.length} (${_e} ab.)`:"0"),Q&&(Q.textContent=String(pe.length)),J&&(pe.length===0?J.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(J.innerHTML=pe.map((V,ve)=>{let ue=V.status.toLowerCase(),S=["closed","resolved","completed"].includes(ue)?"is-ok":ue==="urgent"||V.priority==="high"||V.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${X(V.code)} \xB7 ${X(V.subject)}</strong>
                    <span class="crm-rp-badge ${S}">${X(ft(V.status))}</span>
                  </div>
                  ${V.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${X(V.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${V.technician?`T\xE9cnico: <strong>${X(V.technician)}</strong> \xB7 `:""}${V.date?new Date(V.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${V.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${ve}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${ue==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${ue==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${ue==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${ue==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${ue==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${ve}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),J.querySelectorAll(".js-crm-tkt-status").forEach(V=>{V.addEventListener("change",async()=>{let ve=Number(V.dataset.tktIdx),ue=pe[ve],He=V.value;if(!(!ue||!ue.isSupportTicket))try{await i(`/api/bot/tickets/${ue.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:He})}),ue.status=He,await h({id:ue.rawId,code:ue.code,subject:ue.subject,category:ue.category,priority:ue.priority,status:He,customerName:n?.fullName||e.contact_name,assignedTechnician:ue.technician,updatedAt:new Date().toISOString()}),C(`Ticket ${ue.code} actualizado`,`Estado: ${ft(He)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(S){C("Error actualizando ticket",S.message,"danger")}})}),J.querySelectorAll(".js-crm-tkt-send-card").forEach(V=>{V.addEventListener("click",async()=>{let ve=Number(V.dataset.tktIdx),ue=pe[ve];if(ue)try{await h({id:ue.rawId,code:ue.code,subject:ue.subject,category:ue.category,priority:ue.priority,status:ue.status,customerName:n?.fullName||e.contact_name,assignedTechnician:ue.technician,updatedAt:new Date().toISOString()}),C("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${ue.code} al chat.`,"success"),await a()}catch(He){C("Error enviando tarjeta",He.message,"danger")}})})))}catch{ae&&(ae.textContent="0"),J&&(J.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var rt=new Map,wt=[],_n=0;async function to(t=!1){let e=Date.now();if(!t&&wt.length>0&&e-_n<3e4)return wt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return wt=n,_n=e,wt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(wt=i.data,_n=e)}catch{}return wt}function an(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function It(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:wt;if(!n||n.length===0)return to(!1).catch(()=>{}),null;let o=[an(t.contact_phone),an(t.external_contact_id),an(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let c=an(s.phone);return c&&o.includes(c)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}var Ct=[],on=0,An=null;function Yi(t){let e=Date.now();if(on>0&&e-on<6e4||An)return;let n=localStorage.getItem("turbonetwork_active_tenant")||"turbonetwork";An=fetch("/api/smartolt/onus",{credentials:"include",headers:{"x-tenant-id":n}}).then(o=>o.ok?o.json():null).then(o=>{let i=Array.isArray(o?.onus)?o.onus:Array.isArray(o?.data)?o.data:[];Ct=i,on=Date.now(),i.length>0&&t&&t()}).catch(()=>{on=Date.now()}).finally(()=>{An=null})}function Zi(t){if(!t)return null;if(Ct.length>0){let n=It(t),o=String(n?.equipmentSerial||"").trim().toLowerCase(),i=String(n?.customerCode||"").trim().toLowerCase(),a=String(n?.fullName||t.contact_name||"").trim().toLowerCase();if(o){let s=Ct.find(c=>String(c.sn||"").trim().toLowerCase()===o||String(c.externalId||"").trim().toLowerCase()===o);if(s)return s}if(i){let s=Ct.find(c=>String(c.externalId||"").trim().toLowerCase()===i||String(c.name||"").trim().toLowerCase().includes(i));if(s)return s}if(a.length>=5){let s=Ct.find(c=>{let p=String(c.name||"").trim().toLowerCase();return p&&(p===a||p.includes(a)||a.includes(p))});if(s)return s}}let e=String(t.contact_handle||"").replace(/\D/g,"");return e==="51900000101"?{status:"Online",signalQuality:"critical",rxPower:"-29.4 dBm",sn:"DEMO-CRIT-01"}:e==="51900000102"?{status:"Power fail",signalQuality:"warning",rxPower:"\u2014",sn:"DEMO-PWR-02"}:e==="51900000103"?{status:"LOS",signalQuality:"critical",rxPower:"\u2014",sn:"DEMO-LOS-03"}:e==="51900000104"?{status:"Online",signalQuality:"optimal",rxPower:"-18.6 dBm",sn:"DEMO-OK-04"}:null}function Ga(t){let e=Zi(t);if(!e)return"";let n=String(e.status||"").toLowerCase(),o=parseFloat(String(e.rxPower||"").replace(/[^\d.-]/g,"")),i=n.includes("power")||n.includes("dying"),a=n.includes("los")||n.includes("wire")||n.includes("offline")&&!i,s=!a&&!i&&(e.signalQuality==="critical"||Number.isFinite(o)&&o<=-27.5);return a?`<span class="m3-olt-dot is-los" title="OLT: Fibra rota / LOS (${O(e.sn||e.status)})">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12h4l2-3 1 6"/>
        <path d="M14 9l2 6 2-3h3"/>
        <path d="M10 5l4 14"/>
      </svg>
    </span>`:i?`<span class="m3-olt-dot is-power" title="OLT: Falta de energ\xEDa / Power Fail (${O(e.sn||e.status)})">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>
      </svg>
    </span>`:s?`<span class="m3-olt-dot is-critical" title="OLT: Se\xF1al cr\xEDtica (${O(e.rxPower||"Baja")})">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8"/>
        <path d="M6.34 6.34l11.32 11.32"/>
      </svg>
    </span>`:`<span class="m3-olt-dot is-ok" title="OLT: Online OK (${O(e.rxPower||"\xD3ptima")})">
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7"/>
    </svg>
  </span>`}function Bn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),c=document.getElementById("chat-composer-input"),p=document.getElementById("btn-toggle-emoji-picker"),d=document.getElementById("btn-attach-media-file"),g=document.getElementById("btn-open-quick-replies-inline"),b=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let h=e||!i;c&&(c.disabled=h,c.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),p&&p.setAttribute("aria-disabled",h?"true":"false"),d&&d.setAttribute("aria-disabled",h?"true":"false"),g&&g.setAttribute("aria-disabled",h?"true":"false"),b&&(b.disabled=h)}function O(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function ht(t,e){let n=t||"read";return n==="queued"?`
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
  `}function Rn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${x("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${x("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function kt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function es(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function Pt(t,e,n="",o=""){let i=es(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function sn(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function Ja(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function zn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Rt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function ts(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function ns(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function no(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,c=t.detail||a;return{pct:o,detail:c,title:s}}function as(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=no(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Dt=new Map;function ao(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function Hn(t){return t?O(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function qn(t){let e=ao(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Dt.get(n);if(a){let s=a.title||o,c=a.description||"",p=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${p?`<div class="wa-link-preview-img-box"><img src="${p}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${O(s)}</strong>
          ${c?`<p class="wa-link-preview-desc">${O(c)}</p>`:""}
          <span class="wa-link-preview-domain">${x("link",11)} ${O(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${O(o)}</strong>
        <span class="wa-link-preview-domain">${x("link",11)} ${O(o)}</span>
      </div>
    </a>
  `}async function os(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Dt.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(d=>d.json()),o&&!o.error&&Dt.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",c=o.image||"",p=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${c?`<div class="wa-link-preview-img-box"><img src="${c}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${p}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${p}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${O(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${O(s)}</p>`:""}
          <span class="wa-link-preview-domain">${x("link",11)} ${O(o.domain||i)}</span>
        </div>
      `}catch{}})}function Ka(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function is(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${O(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${O(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${O(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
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
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${O(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${x("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${O(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${O(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${x("download",15)}
        </a>
      </div>
    </div>
  `}function oo(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(r=>r&&r.platform==="whatsapp"),s=a[0]||null,c=a[1]||null,p=t.channelFilter==="all"?"whatsapp":t.channelFilter,d=r=>{if(!r)return"";let L=i.find(F=>F.id===r);if(!L)return"";let M=String(L.display_name||L.name||"").trim(),U=String(L.phone_number||"").trim();return M||(U?`\xB7\xB7\xB7${U.slice(-4)}`:r.slice(0,8))},g=t.conversations.filter(r=>{if(p==="whatsapp"){if(r.channel!=="whatsapp"||c&&(r.octuvia_account_id||"")===c.id||t.accountFilter&&(r.octuvia_account_id||"")!==t.accountFilter)return!1}else if(p==="whatsapp2"){if(r.channel!=="whatsapp"||!c||(r.octuvia_account_id||"")!==c.id)return!1}else if(r.channel!==p)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let L=kt(r.tags_json),M=r.tag&&r.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!L.some(U=>U.toLowerCase()===t.tagFilter.toLowerCase())&&!M)return!1}if(t.searchQuery.trim()){let L=t.searchQuery.toLowerCase(),M=kt(r.tags_json).join(" ").toLowerCase();return r.contact_name.toLowerCase().includes(L)||r.contact_handle.toLowerCase().includes(L)||r.last_message_text.toLowerCase().includes(L)||M.includes(L)}return!0}),b=t.selectedConversationId!==null&&g.find(r=>r.id===t.selectedConversationId)||null,h=b?t.messages.filter(r=>r.conversation_id===b.id):[],w=b?t.notes.filter(r=>r.conversation_id===b.id):[],y=b?kt(b.tags_json):[],m=b?.assigned_user_id&&t.users.find(r=>r.id===b.assigned_user_id)||null,T=g.map(r=>{let L=b?.id===r.id,M=pn(r.contact_name,"WA"),U=Ga(r),F=kt(r.tags_json),A=F.slice(0,2),D=Math.max(0,F.length-2),J=r.assigned_user_id?t.users.find(ae=>ae.id===r.assigned_user_id):null,Q=a.length>1&&r.channel==="whatsapp"&&r.octuvia_account_id?d(r.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${L?"active":""} js-select-conv" data-conv-id="${r.id}">
          <div class="conv-avatar" style="background:${r.avatar_color};">
            ${r.avatar_url?`<img src="${O(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${M||"WA"}</span>`}
            <span class="conv-channel-badge ch-${r.channel}" title="${ns(r.channel)}">
              ${Ye(r.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${r.contact_name}</span>
                ${U}
                ${Q?`<span class="conv-line-badge" title="L\xEDnea: ${O(Q)}">${O(Q)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${r.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${r.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${A.length>0?A.map(ae=>Pt(ae,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${r.contact_handle}</span>`}
                ${D>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${D}</span>`:""}
                ${J?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${J.full_name}">\u2022 ${J.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${r.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${r.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),j=(r,L)=>{let M=r.sender_type==="contact",U=r.sender_type==="chatbot"||r.sender_type==="bot",F=L===h.length-1,A=r.media_type==="audio",D=r.media_type==="sticker"||!!r.media_url?.includes("sticker"),J=r.media_type==="image"&&!D,Q=r.media_type==="video",ae=!!(r.reply_to_body||r.reply_to_media_url),he=r.reply_to_media_type==="image"||!!r.reply_to_media_url,_=ae?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${r.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${O(r.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${he?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${x("image",12)} Foto</span> `:""}
                ${O(r.reply_to_body||(he?"Foto":""))}
              </div>
            </div>
            ${r.reply_to_media_url&&he?`
              <div class="chat-quoted-thumb-box">
                <img src="${r.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",re=r.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",ge=!!r.is_forwarded?`<div class="chat-msg-forwarded-label">${x("cornerUpRight",11)} <span>Reenviado</span></div>`:"",me=Array.isArray(r.reactions_json)?r.reactions_json:[],we=`
        ${me.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(me.reduce((Z,ie)=>(Z[ie.emoji]=(Z[ie.emoji]||0)+1,Z),{})).map(([Z,ie])=>`<span class="msg-reaction-chip">${O(Z)}${ie>1?`<small>${ie}</small>`:""}</span>`).join("")}</div>`:""}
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
            data-sender="${O(r.sender_name)}"
            data-body="${O(r.body||(r.media_type==="image"?"Foto":r.media_type?`[${r.media_type}]`:""))}"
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
            data-sender="${O(r.sender_name)}"
            data-body="${O(r.body||"")}"
            data-media-type="${r.media_type||"none"}"
            data-media-url="${r.media_url||""}"
            data-media-filename="${O(r.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${x("cornerUpRight",13)}
          </button>
        </div>
      `;if(A){let Z=r.media_url||"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-audio-msg-row ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${Z}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${F?"latest-target":""} ${M?"incoming":"outgoing"}" data-audio-src="${Z}">
              ${ge}
              ${_}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${x("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(ie=>`<span class="wa-wave-bar" style="height:${ie}%;"></span>`).join("")}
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
              ${we}
            </div>
          </div>
        `}if(D){let Z=r.media_url||"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-sticker-msg-row ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${Z}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${F?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ge}
              ${_}
              <div class="wa-sticker-media-wrapper ${Z?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Z}" data-media-title="Sticker de ${O(r.sender_name)}">
                ${Z?`<img src="${Z}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Rn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${M?"":ht(r.delivery_status,r.id)}
                </span>
              </div>
              ${we}
            </div>
          </div>
        `}let pe=r.metadata_json&&r.metadata_json.widget_type==="ticket"?r.metadata_json:null;if(pe){let Z=String(pe.ticket_id||""),ie=String(pe.ticket_code||`TKT-${Z.padStart(4,"0")}`),be=String(pe.ticket_status||"open").toLowerCase(),Pe=String(pe.ticket_subject||"Soporte T\xE9cnico"),We=String(pe.ticket_category||"Soporte T\xE9cnico"),xe=String(pe.ticket_priority||"normal").toLowerCase(),Me=String(pe.ticket_technician||""),H=String(pe.ticket_customer||b.contact_name||""),W=String(pe.ticket_description||""),N=be==="resolved"||be==="closed"?3:be==="in_progress"||be==="on_the_way"?2:1,B=be==="resolved"?"#10b981":be==="in_progress"?"#f59e0b":be==="on_the_way"?"#8b5cf6":be==="closed"?"#64748b":"#3b82f6",K=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} ${K} ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(r.body||ie)}" data-media-type="image" data-media-url="${O(r.media_url||"")}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="inchat-ticket-widget" data-ticket-id="${O(Z)}" data-ticket-code="${O(ie)}" data-ticket-category="${O(We)}" data-ticket-customer="${O(H)}" data-ticket-desc="${O(W)}" style="--tkt-accent:${B};">
              <div class="inchat-tkt-head">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                  <span class="inchat-tkt-ico"><i class="ri-ticket-2-line"></i></span>
                  <div style="min-width:0;">
                    <div class="inchat-tkt-code">#${O(ie)}</div>
                    <div class="inchat-tkt-cat">${O(We)}</div>
                  </div>
                </div>
                <span class="inchat-tkt-status-pill">${O(ft(be))}</span>
              </div>

              <div class="inchat-tkt-progress" aria-label="Progreso del ticket">
                <span class="inchat-tkt-step ${N>=1?"done":""}">Recibido</span>
                <span class="inchat-tkt-line ${N>=2?"done":""}"></span>
                <span class="inchat-tkt-step ${N>=2?"done":""}">En atenci\xF3n</span>
                <span class="inchat-tkt-line ${N>=3?"done":""}"></span>
                <span class="inchat-tkt-step ${N>=3?"done":""}">Resuelto</span>
              </div>

              <div class="inchat-tkt-body">
                <div class="inchat-tkt-subject">${O(Pe)}</div>
                <div class="inchat-tkt-meta">
                  <span><i class="ri-user-settings-line"></i> ${O(Me||"Sin t\xE9cnico")}</span>
                  <span><i class="ri-flag-line"></i> ${O(xe)}</span>
                </div>

                <!-- Controles editables en vivo dentro del chat -->
                <div class="inchat-tkt-controls">
                  <select class="form-control js-inchat-tkt-status" title="Cambiar estado y notificar al cliente">
                    <option value="open" ${be==="open"?"selected":""}>Abierto</option>
                    <option value="in_progress" ${be==="in_progress"?"selected":""}>En proceso</option>
                    <option value="on_the_way" ${be==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                    <option value="resolved" ${be==="resolved"?"selected":""}>Resuelto</option>
                    <option value="closed" ${be==="closed"?"selected":""}>Cerrado</option>
                  </select>
                  <button type="button" class="inchat-tkt-btn js-inchat-tkt-edit-toggle" title="Editar ticket dentro del chat">
                    <i class="ri-edit-line"></i> Editar
                  </button>
                  ${r.media_url?`<button type="button" class="inchat-tkt-btn js-open-media-lightbox" data-media-type="image" data-media-url="${O(r.media_url)}" data-media-title="Tarjeta Reels #${O(ie)}" title="Ver tarjeta Reels enviada al cliente">
                           <i class="ri-smartphone-line"></i> Reels
                         </button>`:""}
                </div>

                <!-- Formulario inline de edici\xF3n dentro de la burbuja -->
                <div class="inchat-tkt-edit-box" style="display:none;">
                  <input type="text" class="form-control js-inchat-edit-subject" value="${O(Pe)}" placeholder="Asunto del ticket" />
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input type="text" class="form-control js-inchat-edit-tech" value="${O(Me)}" placeholder="T\xE9cnico asignado" />
                    <select class="form-control js-inchat-edit-priority">
                      <option value="low" ${xe==="low"?"selected":""}>Baja</option>
                      <option value="normal" ${xe==="normal"?"selected":""}>Normal</option>
                      <option value="high" ${xe==="high"?"selected":""}>Alta</option>
                      <option value="urgent" ${xe==="urgent"?"selected":""}>Urgente</option>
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
        `}let _e=r.metadata_json?.location,V=!_e&&typeof r.body=="string"?r.body.match(/Ubicaci[oó]n:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i):null,ve=_e&&_e.latitude!==void 0&&_e.longitude!==void 0?{lat:Number(_e.latitude),lng:Number(_e.longitude),name:String(_e.name||"Ubicaci\xF3n compartida"),address:String(_e.address||"")}:V?{lat:Number(V[1]),lng:Number(V[2]),name:"Ubicaci\xF3n compartida",address:""}:null;if(ve&&Number.isFinite(ve.lat)&&Number.isFinite(ve.lng)){let Z=ve.lat.toFixed(5),ie=ve.lng.toFixed(5),be=16,Pe=Math.pow(2,be),We=Math.floor((ve.lng+180)/360*Pe),xe=ve.lat*Math.PI/180,Me=Math.floor((1-Math.log(Math.tan(xe)+1/Math.cos(xe))/Math.PI)/2*Pe),H=`https://basemaps.cartocdn.com/rastertiles/voyager/${be}/${We}/${Me}@2x.png`,W=`https://www.google.com/maps?q=${Z},${ie}`,N=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} ${N} ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(`\u{1F4CD} ${ve.name}: ${Z}, ${ie}`)}" data-media-type="none" data-media-url="" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="ios-location-card">
              <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-map-wrap" title="Abrir ubicaci\xF3n en Google Maps">
                <img class="ios-loc-tile-img" src="${H}" alt="Mapa de ubicaci\xF3n" loading="lazy" referrerpolicy="no-referrer" />
                <span class="ios-loc-glass-badge"><i class="ri-map-pin-2-fill"></i> Mapa</span>
                <span class="ios-loc-center-pin" aria-hidden="true"><i class="ri-map-pin-2-fill"></i></span>
              </a>
              <div class="ios-loc-body">
                <div class="ios-loc-title">${O(ve.name)}</div>
                ${ve.address?`<div class="ios-loc-addr">${O(ve.address)}</div>`:""}
                <div class="ios-loc-coords">${Z}, ${ie}</div>
                <div class="ios-loc-actions">
                  <a href="${W}" target="_blank" rel="noopener noreferrer" class="ios-loc-btn is-primary">
                    <i class="ri-navigation-line"></i> Abrir en Maps
                  </a>
                  <button type="button" class="ios-loc-btn js-copy-loc-coords" data-coords="${Z}, ${ie}">
                    <i class="ri-file-copy-line"></i> Copiar
                  </button>
                </div>
              </div>
              <div class="ios-loc-foot">
                <span>${Ka(r.delivery_via)}</span>
                <span class="ios-loc-time">${r.time_label} ${M?"":ht(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}if(J){let Z=r.media_url||"",ie=r.body&&!r.body.startsWith("[Foto")&&r.body!=="[Foto enviada]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-image-msg-row ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(ie||"Foto")}" data-media-type="image" data-media-url="${Z}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${F?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ge}
              ${_}
              <div class="wa-image-media-wrapper ${Z?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${Z}" data-media-title="${O(r.media_filename||"Foto de WhatsApp")}">
                ${Z?`<img src="${Z}" alt="${O(r.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Rn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${M?"":ht(r.delivery_status,r.id)}
                </div>
              </div>
              ${ie?`<div class="wa-image-caption-text">${Hn(ie)}</div>`:""}
              ${ie?qn(ie):""}
              ${we}
            </div>
          </div>
        `}if(Q){let Z=r.media_url||"",ie=r.body&&!r.body.startsWith("[Video")&&r.body!=="[Video enviado]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${M?"incoming":"outgoing"} chat-video-msg-row ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(ie||"Video")}" data-media-type="video" data-media-url="${Z}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${F?"latest-target":""} ${M?"incoming":"outgoing"}">
              ${ge}
              ${_}
              <div class="wa-video-media-wrapper ${Z?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${Z}" data-media-title="${O(r.media_filename||"Video de WhatsApp")}">
                <video src="${Z}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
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
              ${ie?`<div class="wa-video-caption-text">${Hn(ie)}</div>`:""}
              ${ie?qn(ie):""}
              ${we}
            </div>
          </div>
        `}let ue=r.body&&r.body!=="[Audio enviado]"?r.body:"",He=ue?qn(ue):"",S=L>0?h[L-1]:null,z=!!S&&S.sender_type===r.sender_type&&S.sender_name===r.sender_name,G=!M&&!U&&r.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(r.sender_name||"")?"T\xFA":r.sender_name,ce=r.id===t.lastSentMessageId?"is-just-sent":"";return`
        <div class="chat-msg-row ${M?"incoming":"outgoing"} ${U?"is-chatbot":""} ${z?"is-grouped":""} ${ce} ${re}" data-id="${r.id}" data-sender="${O(r.sender_name)}" data-body="${O(ue)}" data-media-type="${r.media_type||"none"}" data-media-url="${r.media_url||""}" data-is-incoming="${M}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
          <div class="chat-swipe-indicator-reply">${x("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${F?"latest-target":""}">
            ${ge}
            ${!z||U||r.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${U?x("bot",12):r.sender_type==="broadcast"?x("megaphone",12):""}
                      <span>${O(G)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Ka(r.delivery_via)}</span>
                  </div>`:""}
            ${_}
            ${is(r)}
            ${r.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ue?`<div class="chat-msg-text">${Hn(ue)}</div>`:""}
            ${r.is_deleted?"":He}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${r.time_label}</span>
              ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${M?"":ht(r.delivery_status,r.id)}
            </div>
            ${we}
          </div>
        </div>
      `},I="",q=h.map((r,L)=>{let M="",U=r.created_at?new Date(r.created_at):null;if(U&&!Number.isNaN(U.getTime())){let F=ia(U);F!==I&&(I=F,M=`<div class="chat-date-separator" role="separator"><span>${oa(U)}</span></div>`)}return M+j(r,L)}).join("");return`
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

      ${as(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"whatsapp",label:s?`WhatsApp 1 \xB7 ${d(s.id)}`:"WhatsApp 1",badge:"1"},{id:"whatsapp2",label:c?`WhatsApp 2 \xB7 ${d(c.id)}`:"WhatsApp 2 (Sin vincular)",badge:"2"},{id:"facebook",label:"Messenger",badge:""},{id:"instagram",label:"Instagram",badge:""},{id:"tiktok",label:"TikTok",badge:""}].map(r=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${p===r.id?"active":""} js-filter-channel"
                    data-channel="${r.id}"
                    title="${O(r.label)}"
                    aria-label="${O(r.label)}"
                  >
                    <span class="channel-icon-wrap">
                      ${Ye(r.id,17)}
                      ${r.badge?`<span class="channel-slot-badge">${r.badge}</span>`:""}
                    </span>
                  </button>
                `).join("")}
            </div>

            ${a.length>2&&p==="whatsapp"?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(r=>{let L=d(r.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===r.id?"active":""} js-filter-account" data-account-id="${O(r.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${O(L)}</span>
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
                ${t.tags.map(r=>Pt(r.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===r.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${r.name}" role="button" tabindex="0"`)).join("")}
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
                    value="${O(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${T||(p==="facebook"?o.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${Ye("facebook",22)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${o.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${x("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${Ye("facebook",22)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:p==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${Ye("instagram",22)}</span>
                      <strong>${o.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${o.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${o.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${x("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${x("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:p==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${Ye("tiktok",22)}</span>
                      <strong>${o.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${o.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${o.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${x("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:p==="whatsapp2"?c?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Ye("whatsapp2",22)}</span>
                      <strong>WhatsApp 2 activo</strong>
                      <p>Cuenta vinculada: ${O(d(c.id)||c.phone_number||"L\xEDnea 2")}. Los mensajes se mostrar\xE1n aqu\xED en vivo.</p>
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
                        <span class="empty-icon-circle wa">${Ye("whatsapp2",22)}</span>
                        <strong>WhatsApp 2 sin vincular</strong>
                        <p>Agrega una segunda cuenta o l\xEDnea de WhatsApp en Conexiones para gestionar dos n\xFAmeros independientes.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Configurar WhatsApp 2</span>
                        </button>
                      </div>
                    `:p==="whatsapp"?o.wa_qr_status!=="connected"&&!s?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${Ye("whatsapp",22)}</span>
                        <strong>WhatsApp 1 no vinculado</strong>
                        <p>Escanea el c\xF3digo QR o vincula tu l\xEDnea en Conexiones para activar WhatsApp.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${x("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${Ye("whatsapp",22)}</span>
                      <strong>WhatsApp 1 activo</strong>
                      <p>N\xFAmero vinculado: ${O(o.wa_qr_phone||(s?d(s.id):"WhatsApp"))}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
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
          ${b?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${x("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${b.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  ${b.avatar_url?`<img src="${O(b.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${pn(b.contact_name,"WA")}</span>`}
                  <span class="conv-channel-badge ch-${b.channel}">
                    ${x(ts(b.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${b.contact_name}</strong>
                    ${Ga(b)}
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${b.contact_handle})</span>
                    ${m?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${m.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${y.length>0?y.map(r=>Pt(r,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(rt.get(b.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${b.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${rt.get(b.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${x("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${rt.get(b.id)==="human"?"Humano":rt.get(b.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${x("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Etiquetas y Notas)"
                  aria-label="Panel CRM del cliente"
                >
                  ${x("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let r=It(b);return r?`Cliente (${r.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let r=It(b);if(!r)return"";let L=r.status==="suspended",M=Number(r.balance||0),U=F=>typeof window.formatCurrency=="function"?window.formatCurrency(F):`S/ ${Number(F||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${L?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${L?"#ef4444":"#10b981"};">
                      ${L?"Suspendido":r.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${O(r.customerCode||"CLI")}</strong>
                    <span>\xB7 ${O(r.serviceName||r.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${M>0?"#f59e0b":"var(--text-muted)"};font-weight:${M>0?"700":"500"};">\xB7 Saldo: ${U(M)}</span>
                    ${r.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${O(r.napCode)}</span>`:""}
                    ${r.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${O(r.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${r.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${b.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${b.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${O(b.pinned_message_body||"Mensaje fijado")}</span>
                <button type="button" class="btn-icon-ghost" id="btn-unpin-conv-msg" title="Desfijar mensaje" style="width:26px;height:26px;">
                  <i class="ri-close-line"></i>
                </button>
              </div>
            `:""}

            <!-- Cuerpo dividido: Mensajes + Panel CRM Derecho (Perfil/Recibos \xB7 Tickets \xB7 Etiquetas y Notas) -->
            <div class="chat-body-split">
              <div class="chat-main-column" id="chat-main-column">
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
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${O(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${x("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${x("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${x("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${h.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${x("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${q}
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
                          <span>Respondiendo a <strong>${O(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${x("image",12)} Foto:</span> `:""}${O(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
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
                          ${x(zn(t.pendingAttachment.media_type),12)}
                          <span>${Rt(t.pendingAttachment.media_type)} listo para enviar</span>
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

                  ${(()=>{let L=(b?rt.get(b.id)||"bot":"human")==="bot",M=!n||L?"disabled":"",U=!n||L?'aria-disabled="true"':'aria-disabled="false"',F=L?"Bot activo \u2014 cambia a Humano para escribir...":"Escribe tu mensaje aqu\xED...";return`
                  <!-- Aviso de bloqueo cuando el Bot IA est\xE1 activo -->
                  <div id="chat-bot-lock-banner" class="chat-bot-lock-banner" style="display:${L?"flex":"none"};" role="status">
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

                  <form id="chat-composer-form" class="chat-composer-form ${L?"is-bot-locked":""}" style="${L?"display:none;":""}">
                    <input type="file" id="chat-direct-file-input" accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip" style="display:none;" />
                    <input type="file" id="chat-gallery-file-input" accept="image/*,video/*" style="display:none;" />
                    <input type="file" id="chat-camera-file-input" accept="image/*" capture="environment" style="display:none;" />
                    <input type="file" id="chat-document-file-input" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt,.zip,.rar,application/pdf" style="display:none;" />

                    <!-- Compositor estructurado tipo tarjeta editorial (textarea arriba + barra de herramientas abajo) -->
                    <div class="chat-composer-pill chat-composer-card">
                      <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                        Escribir mensaje para ${b.contact_name}
                      </label>
                      <textarea
                        id="chat-composer-input"
                        class="chat-composer-textarea"
                        rows="1"
                        enterkeyhint="send"
                        placeholder="${F}"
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
                            ${U}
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
                            ${U}
                          >
                            <i class="ri-emotion-happy-line"></i>
                          </button>

                          <button
                            type="button"
                            class="chat-composer-qr-pill chat-pill-qr-desktop"
                            id="btn-open-quick-replies-inline"
                            title="Respuestas r\xE1pidas (/)"
                            aria-label="Respuestas r\xE1pidas"
                            ${U}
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

              ${(()=>{let r=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||r&&!t.crmPanelClosedByUser))return"";let M=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),U=It(b),F=t.notes.filter(A=>A.conversation_id===b.id);return In({conv:b,customer:U,activeTab:M,tags:t.tags,notes:F,messages:h,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${Ye(p,24)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${p==="facebook"?"Facebook Messenger":p==="instagram"?"Instagram Direct":p==="tiktok"?"TikTok Business":p==="whatsapp2"?c?`WhatsApp 2 \xB7 ${O(d(c.id))}`:"WhatsApp \xB7 Cuenta 2":s?`WhatsApp 1 \xB7 ${O(d(s.id))}`:"WhatsApp 1"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${p==="facebook"?`Atiende mensajes directos y comentarios de ${o.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:p==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":p==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":p==="whatsapp2"?c?"Elige una conversaci\xF3n de la izquierda o inicia un chat desde tu segunda l\xEDnea de WhatsApp.":"Vincula una segunda cuenta de WhatsApp en Conexiones para atender dos n\xFAmeros en paralelo.":"Elige un chat de la izquierda o inicia uno nuevo para responder en tiempo real."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${x("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${p==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${x("refresh",14)}<span>Sincronizar</span></button>`:p==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${x("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-wa">${x("refresh",14)}<span>Sincronizar</span></button>`}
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
  `}function ot(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let c=i?.media_url||"",p=i?.media_filename||"",d=i?.media_mimetype||"";(()=>{let b=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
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
                <option value="none" ${b==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${b==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${b==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${b==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${b==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${b==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${Rt(b)} (se enviar\xE1 por WhatsApp)</label>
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
                            ${x(zn(m.media_type),11)}
                            <span>${Rt(m.media_type)}: ${m.media_filename||"Adjunto"}</span>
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
    `,s.querySelectorAll(".js-modal-use-qr").forEach(m=>{m.addEventListener("click",()=>{let T=Number(m.getAttribute("data-id")),j=e.quickReplies.find(I=>I.id===T);j&&a&&(a(j),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let h=s.querySelector("#qr-media-type"),w=s.querySelector("#qr-media-upload-row");h?.addEventListener("change",()=>{w&&(w.style.display=h.value==="none"?"none":"flex")});let y=s.querySelector("#qr-media-file");y?.addEventListener("change",async()=>{let m=y.files?.[0];if(!m)return;c=await sn(m),p=m.name,d=m.type||"application/octet-stream";let T=s.querySelector("#qr-media-status-badge");T&&(T.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${p}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async m=>{m.preventDefault();let T=s.querySelector("#qr-shortcut").value.trim(),j=s.querySelector("#qr-title").value.trim(),I=s.querySelector("#qr-body").value.trim(),q=s.querySelector("#qr-media-type").value;if(q!=="none"&&!c){C("Suba un archivo multimedia",`Seleccione un archivo de ${Rt(q)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let P={shortcut:T,title:j,body:I,media_type:q,media_url:q==="none"?"":c,media_filename:q==="none"?"":p,media_mimetype:q==="none"?"":d};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(P)}),C("Respuesta actualizada",`El comando /${T} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(P)}),C("Respuesta creada",`El comando /${T} ya est\xE1 disponible con /.`,"success")),await o(),ot({sub:e,apiFetch:n,refreshInbox:o})}catch(P){C("Error guardando respuesta",P.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(m=>{m.addEventListener("click",()=>{let T=Number(m.getAttribute("data-id")),j=e.quickReplies.find(I=>I.id===T);j&&ot({sub:e,apiFetch:n,refreshInbox:o,editingItem:j})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(m=>{m.addEventListener("click",async()=>{let T=Number(m.getAttribute("data-id")),j=m.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${T}`,{method:"DELETE"}),C("Respuesta eliminada",`Se elimin\xF3 /${j}.`,"info"),await o(),ot({sub:e,apiFetch:n,refreshInbox:o})}catch(I){C("Error al eliminar",I.message,"danger")}})})})(),s.open||s.showModal()}function Nt(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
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
        ${e.tags.map(p=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${Pt(p.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${p.scope==="chat"?"Chats":p.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${p.id}">
                  ${x("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${p.id}" data-name="${p.name}">
                  ${x("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),c=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{c&&(c.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async p=>{p.preventDefault();let d=a.querySelector("#tag-crud-name").value.trim(),g=s?.value||"#6366f1",b=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:d,color:g,scope:b})}),C("Etiqueta actualizada",`Se actualiz\xF3 "${d}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:d,color:g,scope:b})}),C("Etiqueta creada",`La etiqueta "${d}" est\xE1 lista para usarse.`,"success")),await o(),Nt({sub:e,apiFetch:n,refreshInbox:o})}catch(h){C("Error guardando etiqueta",h.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(p=>{p.addEventListener("click",()=>{let d=Number(p.getAttribute("data-id")),g=e.tags.find(b=>b.id===d);g&&Nt({sub:e,apiFetch:n,refreshInbox:o,editingTag:g})})}),a.querySelectorAll(".js-delete-tag-item").forEach(p=>{p.addEventListener("click",async()=>{let d=Number(p.getAttribute("data-id"));try{await n(`/api/inbox/tags/${d}`,{method:"DELETE"}),await o(),Nt({sub:e,apiFetch:n,refreshInbox:o})}catch(g){C("Error al eliminar etiqueta",g.message,"danger")}})}),a.open||a.showModal()}function io(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Qn(t,e)}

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
  `}function ss(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var rn=null,cn=null,zt=null;function ln(){rn!==null&&(window.clearInterval(rn),rn=null),cn!==null&&(window.clearInterval(cn),cn=null),zt!==null&&(zt.close(),zt=null)}var Ze=new Map,Mt=0;function so(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,o=e.createOscillator(),i=e.createGain();o.type="sine",o.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),o.connect(i),i.connect(e.destination),o.start(n),o.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function rs(t,e){if(so(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function Qa(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${O(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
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
            ${x("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${x("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${O(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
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
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),c=e.querySelector(".js-theater-scrub"),p=e.querySelector(".js-theater-time"),d=e.querySelector(".js-theater-speed"),g=e.querySelector(".js-theater-mute"),b=e.querySelector(".js-theater-fullscreen");if(i){let h=q=>{if(isNaN(q)||!isFinite(q))return"0:00";let P=Math.floor(q/60),r=Math.floor(q%60);return`${P}:${r<10?"0":""}${r}`},w=()=>{if(p&&(p.textContent=`${h(i.currentTime)} / ${h(i.duration||0)}`),s&&i.duration){let q=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${q}%`}};i.addEventListener("timeupdate",w),i.addEventListener("loadedmetadata",w);let y=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=x("pause",18))):(i.pause(),a&&(a.innerHTML=x("play",18)))};if(a?.addEventListener("click",y),i.addEventListener("click",y),i.addEventListener("ended",()=>{a&&(a.innerHTML=x("play",18))}),c){let q=P=>{let r=c.getBoundingClientRect(),M=Math.max(0,Math.min(r.width,P.clientX-r.left))/r.width;i.duration&&(i.currentTime=M*i.duration,w())};c.addEventListener("click",q)}let m=[1,1.25,1.5,2],T=0;d?.addEventListener("click",()=>{T=(T+1)%m.length;let q=m[T];i.playbackRate=q,d&&(d.textContent=`${q}x`)}),g?.addEventListener("click",()=>{i.muted=!i.muted,g&&(g.innerHTML=i.muted?x("volumeX",17):x("volume2",17))}),b?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let j=q=>{q.key===" "||q.code==="Space"?(q.preventDefault(),y()):q.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):q.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):q.key==="m"||q.key==="M"?(i.muted=!i.muted,g&&(g.innerHTML=i.muted?x("volumeX",17):x("volume2",17))):(q.key==="f"||q.key==="F")&&b?.click()};window.addEventListener("keydown",j),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",j)})}}}function cs(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,c=0,p=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");p&&(o.addEventListener("touchstart",d=>{d.touches.length===1&&(i=d.touches[0].clientX,a=d.touches[0].clientY,s=!1,c=0,p.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",d=>{if(d.touches.length!==1)return;let g=d.touches[0].clientX-i,b=d.touches[0].clientY-a;if(!s&&Math.abs(g)>10&&Math.abs(g)>Math.abs(b)*1.2&&(s=!0),s){let h=Math.sign(g)*Math.min(80,Math.pow(Math.abs(g),.85)*2.2);c=g,p.style.transform=`translateX(${h}px)`,o.classList.toggle("swipe-active",Math.abs(h)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(p.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",p.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(c)>55)){let d=Number(o.getAttribute("data-id")||0),g=o.getAttribute("data-sender")||"Mensaje",b=o.getAttribute("data-body")||"",h=o.getAttribute("data-media-type")||"none",w=o.getAttribute("data-media-url")||"";d&&(navigator.vibrate&&navigator.vibrate(35),e({id:d,sender:g,body:b,media_type:h,media_url:w}))}},{passive:!0}))})}function On(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:c,refreshInbox:p}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let d=new Set,g="",b=document.createElement("div");b.id="crm-forward-modal-overlay",b.className="system-confirm-overlay";let h="";o==="image"&&i?h=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${x("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${x("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${x("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(n||"Video")}</span>
      </div>
    `:o==="audio"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${x("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?h=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${x("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${O(a||"Archivo adjunto")}</span>
      </div>
    `:h=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${O(n)}
      </div>
    `,b.innerHTML=`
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
  `,document.body.appendChild(b);let w=b.querySelector("#forward-contacts-container"),y=b.querySelector("#forward-search-input"),m=b.querySelector("#btn-confirm-forward"),T=b.querySelector("#forward-confirm-text"),j=b.querySelector("#forward-selected-count"),I=()=>{let r=g.toLowerCase().trim(),L=s.conversations.filter(M=>r?M.contact_name.toLowerCase().includes(r)||M.contact_handle.toLowerCase().includes(r):!0);if(L.length===0){w.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}w.innerHTML=L.map(M=>{let U=d.has(M.id),F=M.contact_name?M.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${U?"is-selected":""}" data-conv-id="${M.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${U?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${F}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${O(M.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${O(M.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${M.channel}
            </span>
          </div>
        `}).join(""),w.querySelectorAll(".forward-contact-item").forEach(M=>{M.addEventListener("click",()=>{let U=Number(M.getAttribute("data-conv-id"));U&&(d.has(U)?d.delete(U):d.add(U),q(),I())})})},q=()=>{let r=d.size;j.textContent=`${r} chat${r===1?"":"s"} seleccionado${r===1?"":"s"}`,r===0?(m.disabled=!0,T.textContent="Reenviar"):r===1?(m.disabled=!1,T.textContent="Reenviar a 1 chat"):(m.disabled=!1,T.textContent=`Reenviar a ${r} chats`)};y?.addEventListener("input",()=>{g=y.value,I()});let P=()=>b.remove();b.querySelector("#btn-close-forward-modal")?.addEventListener("click",P),b.querySelector("#btn-cancel-forward")?.addEventListener("click",P),b.addEventListener("click",r=>{r.target===b&&P()}),m.addEventListener("click",async()=>{if(d.size!==0){m.disabled=!0,m.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await c(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(d)})}),C("Mensaje reenviado",`El mensaje fue reenviado a ${d.size} chat(s) con \xE9xito.`,"success"),P(),await p()}catch(r){C("Error al reenviar",r.message||"No se pudo reenviar el mensaje","danger"),m.disabled=!1,q()}}}),I(),setTimeout(()=>y?.focus(),80)}function ls(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(g=>g&&g.platform==="whatsapp"):[],a=e.channelFilter==="whatsapp2"&&i[1]?.id?i[1].id:e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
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
                  ${i.map(g=>{let b=g.display_name||g.name||g.phone_number||g.id,h=g.phone_number&&g.phone_number!==b?` (${g.phone_number})`:"";return`<option value="${O(g.id)}" ${g.id===a?"selected":""}>${O(b+h)}</option>`}).join("")}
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
  `,document.body.appendChild(s);let c=g=>{g.key==="Escape"&&(g.stopPropagation(),p())};window.addEventListener("keydown",c);let p=()=>{window.removeEventListener("keydown",c),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",p),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",p),s.addEventListener("click",g=>{g.target===s&&p()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async g=>{g.preventDefault();let b=s.querySelector("#new-contact-name"),h=s.querySelector("#new-contact-phone"),w=s.querySelector("#btn-submit-new-contact"),y=b.value.trim(),m=h.value.trim(),T=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!y||!m))try{w.disabled=!0,w.textContent="Iniciando chat...";let j=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:y,contact_handle:m,channel:"whatsapp",...T?{octuvia_account_id:T}:{}})});p(),e.selectedConversationId=j.id,await o(),C("Chat Abierto",`Conversaci\xF3n lista con ${y}.`,"success")}catch(j){w.disabled=!1,w.textContent="Comenzar Chat",C("Error al iniciar chat",j.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var oe=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function jt(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function ro(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=oe.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(oe.currentMessageId){let p=document.querySelector(`.chat-msg-row[data-id="${oe.currentMessageId}"] .wa-audio-bubble`);if(p){let d=p.querySelector(".js-wa-audio-toggle"),g=p.querySelector(".js-wa-audio-fill"),b=p.querySelector(".js-wa-audio-time"),h=p.querySelector(".js-wa-audio-speed");d&&(d.innerHTML=o?x("pause",16):x("play",16)),g&&(g.style.width=`${s}%`),b&&(b.textContent=o||a>0?jt(a):jt(i)),h&&(h.textContent=`${oe.playbackRate}x`),o?p.classList.add("playing"):p.classList.remove("playing")}}let c=document.getElementById("nexus-floating-audio-bar");if(c){let d=window.__nexusCurrentSubState?.selectedConversationId!==oe.conversationId,g=oe.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${oe.currentMessageId}"]`):!1;if(!!oe.currentSrc&&(d||!g)){c.style.display="flex";let h=c.querySelector(".js-floating-audio-toggle"),w=c.querySelector(".js-floating-audio-sender"),y=c.querySelector(".js-floating-audio-fill"),m=c.querySelector(".js-floating-audio-time"),T=c.querySelector(".js-floating-audio-speed");h&&(h.innerHTML=o?x("pause",18):x("play",18)),w&&(w.innerHTML=`${x("mic",13)} <span>${O(oe.senderName||"Nota de voz")}</span>`),y&&(y.style.width=`${s}%`),m&&(m.textContent=`${jt(a)} / ${jt(i)}`),T&&(T.textContent=`${oe.playbackRate}x`)}else c.style.display="none"}},e=oe.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),oe.currentSrc=null,oe.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function ds(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,ro();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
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
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=oe.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));oe.audio.duration&&(oe.audio.currentTime=s*oe.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),oe.playbackRate===1?oe.playbackRate=1.5:oe.playbackRate===1.5?oe.playbackRate=2:oe.playbackRate=1,oe.audio.playbackRate=oe.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${oe.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),oe.audio.pause(),oe.currentSrc=null,oe.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;oe.conversationId&&o&&i&&o.selectedConversationId!==oe.conversationId&&(o.selectedConversationId=oe.conversationId,i())}))}function us(t=document,e){ro(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",c=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",p=o.querySelector(".js-wa-audio-toggle"),d=o.querySelector(".js-wa-audio-fill"),g=o.querySelector(".js-wa-audio-track"),b=o.querySelector(".js-wa-audio-time"),h=o.querySelector(".js-wa-audio-speed");if(!(!p||!c)){if(oe.currentMessageId===a&&oe.currentSrc===c){let w=oe.audio,y=!w.paused&&!w.ended;p.innerHTML=y?x("pause",16):x("play",16),y&&o.classList.add("playing");let m=w.duration||0,T=w.currentTime||0,j=m>0?T/m*100:0;d&&(d.style.width=`${j}%`),b&&(b.textContent=y||T>0?jt(T):jt(m)),h&&(h.textContent=`${oe.playbackRate}x`)}p.addEventListener("click",w=>{w.stopPropagation();let y=oe.audio;oe.currentSrc===c?y.paused?y.play().catch(()=>{}):y.pause():(y.pause(),oe.currentSrc=c,oe.currentMessageId=a,oe.conversationId=e?.selectedConversationId||null,oe.senderName=s,y.src=c,y.playbackRate=oe.playbackRate,y.play().catch(()=>{}))}),g?.addEventListener("click",w=>{w.stopPropagation();let y=oe.audio;oe.currentSrc!==c&&(y.pause(),oe.currentSrc=c,oe.currentMessageId=a,oe.conversationId=e?.selectedConversationId||null,oe.senderName=s,y.src=c,y.playbackRate=oe.playbackRate);let m=g.getBoundingClientRect(),T=w.clientX-m.left,j=Math.max(0,Math.min(1,T/m.width));y.duration&&(y.currentTime=j*y.duration),y.paused&&y.play().catch(()=>{})}),h?.addEventListener("click",w=>{w.stopPropagation(),oe.playbackRate===1?oe.playbackRate=1.5:oe.playbackRate===1.5?oe.playbackRate=2:oe.playbackRate=1,oe.audio.playbackRate=oe.playbackRate,h.textContent=`${oe.playbackRate}x`})}})}function ps(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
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
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${O(n)}</textarea>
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
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let c=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",c),a.querySelector("#btn-cancel-edit")?.addEventListener("click",c),a.addEventListener("click",d=>{d.target===a&&c()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async d=>{d.preventDefault();let g=s.value.trim();if(!g)return;let b=a.querySelector("#btn-submit-edit");b.disabled=!0,b.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:g})}),c(),await i(),C("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(h){b.disabled=!1,b.textContent="Guardar Cambios",C("Error al editar",h.message||"No se pudo editar el mensaje","danger")}})}function ms(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${O(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function gs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),c=s?JSON.parse(s)?.token:"";c&&a.setRequestHeader("Authorization",`Bearer ${c}`);let p=localStorage.getItem("turbonetwork_active_tenant")||"";p&&a.setRequestHeader("x-tenant-id",p)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var Qe=null,Xa=!1,Ya=new WeakMap,Pn=!1,xt="",vt=null,ct=0,Za=null;function ys(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function co(){document.getElementById("wa-conn-banner")?.remove()}function bs(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${x("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${x("close",14)}</button>
  `}function eo(t){if(!t)return;if(t==="connected"){vt!==null&&(window.clearTimeout(vt),vt=null);let o=Pn&&xt!==""&&xt!=="connected";Pn=!0,xt=t,co(),o&&C("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=xt==="connected"||Pn;if(xt=t,!e)return;bs(t),vt!==null&&window.clearTimeout(vt);let n=t==="awaiting_scan"||t==="disconnected";vt=window.setTimeout(()=>{if(vt=null,xt!=="connected"){ys();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Nn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(ct=0);let o=n>=260||ct>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=ct>0?String(ct):"",i.style.display=ct>0?"inline-flex":"none")}function fs(){Xa||(Xa=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&Qe){t.stopPropagation();let c=n.getAttribute("data-id");if(!c)return;n.disabled=!0;try{await Qe.apiFetch(`/api/inbox/messages/${c}/retry`,{method:"POST"}),await Qe.refreshInbox()}catch(p){n.disabled=!1,C("No se pudo reintentar",p.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let c=o.closest(".wa-media-failed"),p=c?Ya.get(c):void 0;if(c&&p){let d=`r=${Date.now()}`;c.innerHTML=p.replace(/(src=")([^"]+)(")/g,(g,b,h,w)=>`${b}${h}${h.includes("?")?"&":"?"}${d}${w}`),c.classList.remove("wa-media-failed"),c.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&Qe){t.stopPropagation(),Qe.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){co();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),p=c?.getAttribute("data-for");c?.remove();let d=i.getAttribute("data-id")||"";if(p===d)return;let g=document.createElement("div");g.id="msg-reaction-popover",g.className="msg-reaction-popover",g.setAttribute("data-for",d),g.setAttribute("role","menu"),g.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(w=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${w}" aria-label="Reaccionar con ${w}">${w}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${x("close",13)}</button>`,document.body.appendChild(g);let b=i.getBoundingClientRect(),h=g.offsetWidth||260;g.style.top=`${Math.max(8,b.top-48)}px`,g.style.left=`${Math.min(window.innerWidth-h-8,Math.max(8,b.left-h/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&Qe){t.stopPropagation();let c=document.getElementById("msg-reaction-popover"),p=c?.getAttribute("data-for"),d=a.getAttribute("data-emoji")||"";if(c?.remove(),!p)return;try{await Qe.apiFetch(`/api/inbox/messages/${p}/reaction`,{method:"POST",body:JSON.stringify({emoji:d})}),await Qe.refreshInbox()}catch(g){C("No se pudo reaccionar",g.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&Qe){t.stopPropagation();let c=document.getElementById("chat-messages-scroller"),p=c?.scrollHeight??0,d=c?.scrollTop??0;s.disabled=!0,Qe.sub.messageLimit=(Qe.sub.messageLimit||250)+250;try{await Qe.refreshInbox();let g=document.getElementById("chat-messages-scroller");g&&(g.scrollTop=g.scrollHeight-p+d)}catch(g){C("No se pudieron cargar mensajes anteriores",g.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let c=document.getElementById("chat-messages-scroller");c&&c.scrollTo({top:c.scrollHeight,behavior:"smooth"}),ct=0,Nn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Ya.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Rn(!0))},!0))}function lo(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(Qe={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},fs(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let l=String(e.connections.wa_qr_status);l!==xt&&eo(l)}Za!==e.selectedConversationId&&(ct=0,Za=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Nn,{passive:!0}),window.setTimeout(Nn,60);let c=[],p=-1,d=document.getElementById("chat-search-input"),g=document.getElementById("chat-search-count"),b=l=>{c.forEach(f=>f.classList.remove("chat-search-current"));let u=c[p];u&&(u.classList.add("chat-search-current"),l&&u.scrollIntoView({block:"center",behavior:"smooth"})),g&&(g.textContent=c.length>0?`${p+1} de ${c.length}`:d?.value.trim()?"Sin resultados":"")},h=l=>{document.querySelectorAll(".chat-search-hit").forEach(f=>f.classList.remove("chat-search-hit","chat-search-current")),c=[];let u=(e.messageSearch?.query||"").trim().toLowerCase();u&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(f=>{(f.textContent||"").toLowerCase().includes(u)&&(f.classList.add("chat-search-hit"),c.push(f))}),p=c.length>0?c.length-1:-1,b(l)},w=l=>{c.length!==0&&(p=(p+l+c.length)%c.length,b(!0))},y=document.getElementById("btn-toggle-conv-bot-mode");if(y){let l=Number(y.dataset.convId||0),u=l>0?rt.get(l):void 0;Bn(u||"bot"),l>0&&n(`/api/bot/conversations/${l}/state`).then(f=>{let E=f?.state?.mode||"bot";rt.set(l,E),Bn(E)}).catch(()=>{}),y.addEventListener("click",async()=>{if(!l)return;let E=(y.dataset.mode||"bot")==="bot"?"human":"bot";try{let $=(await n(`/api/bot/conversations/${l}/mode`,{method:"PUT",body:JSON.stringify({mode:E})}))?.state?.mode||E;rt.set(l,$),Bn($),C($==="human"?"Atenci\xF3n Humana":"Bot Activo",$==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(k){C("Error",k.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Kn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Gt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Gt()}),ta(),na(()=>{e.mobileView="list",a()}),aa(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let u=l.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${l.id}/status`,{method:"PATCH",body:JSON.stringify({status:u})}),l.conversation_status=u,C(u==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(f){C("Error",f.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let l=e.conversations.find(u=>u.id===e.selectedConversationId);l&&Vt(l,async()=>{await o()})});let m=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l?.octuvia_conversation_id)return;let u=Date.now();u-m<8e3||(m=u,n(`/api/inbox/conversations/${l.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let l=!e.messageSearch?.open;e.messageSearch={open:l,query:l&&e.messageSearch?.query||""},a(),l&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>w(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>w(-1));let T=null;d?.addEventListener("input",()=>{e.messageSearch={open:!0,query:d.value},T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>h(!0),180)}),d?.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),w(l.shiftKey?-1:1)):l.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&h(!1),ln(),ss(),ds({sub:e,rerender:a}),us(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ze.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(l=>{l.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let j=l=>{let u=document.getElementById("chat-composer-input"),f=document.getElementById("slash-command-popover");if(f&&(f.style.display="none"),l.media_type&&l.media_type!=="none"&&l.media_url){e.pendingAttachment={media_type:l.media_type,media_url:l.media_url,media_filename:l.media_filename||`${l.shortcut}`,media_mimetype:l.media_mimetype||"application/octet-stream"},a();let E=document.getElementById("chat-composer-input");E&&(E.value=l.body,E.focus())}else u&&(u.value=l.body,u.focus())},I=0,q=!1,P=null,r=async(l=!1)=>{if(q)return;if(!document.querySelector(".inbox-workspace-100vh")){ln();return}q=!0;let u=document.activeElement,f=u&&(u.id==="inbox-search-input"||u.id==="chat-composer-input"||u.id==="new-conv-note-input");try{let E=!1;try{let de=await n("/api/inbox/sync-status"),ne=!!e.waSync?.active;if(e.waSync=de,de.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Oe,detail:De,title:et}=no(de),Ke=document.getElementById("wa-sync-title"),Ne=document.getElementById("wa-sync-detail"),Xe=document.getElementById("wa-sync-bar-fill");Ke&&(Ke.textContent=et),Ne&&(Ne.textContent=De),Xe&&(Xe.style.width=`${Oe}%`)}if(!l&&Date.now()-I<2e3)return}else if(ne){E=!0;let Ee=document.getElementById("wa-sync-banner");Ee&&Ee.remove()}}catch{}I=Date.now();let k=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",$=await n(k);if(Mt===0)Mt=$.messages.reduce((de,ne)=>Math.max(de,ne.id),0);else{let de=$.messages.filter(ne=>ne.id>Mt&&ne.sender_type==="contact");if(de.length>0){let ne=de[de.length-1];Mt=$.messages.reduce((Ee,Oe)=>Math.max(Ee,Oe.id),0),rs(ne.sender_name,ne.body),C(`Mensaje de ${ne.sender_name}`,ne.body||"Nuevo archivo o nota de voz recibido.","info")}else Mt=Math.max(Mt,$.messages.reduce((ne,Ee)=>Math.max(ne,Ee.id),0))}let se=$.messages.length!==e.messages.length,ye=($.messages[$.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),fe=$.messages.some(de=>{let ne=e.messages.find(Ee=>Ee.id===de.id);return ne&&(ne.delivery_status!==de.delivery_status||JSON.stringify(ne.reactions_json||[])!==JSON.stringify(de.reactions_json||[]))}),Le=$.conversations.some(de=>{let ne=e.conversations.find(Ee=>Ee.id===de.id);return ne&&ne.unread_count!==de.unread_count});if(se||ye||fe||Le||E||$.conversations.length!==e.conversations.length){let de=document.activeElement?.id==="chat-composer-input",ne=document.getElementById("chat-composer-input")?.value||"",Ee=document.getElementById("chat-composer-input")?.selectionStart??ne.length,Oe=document.getElementById("chat-composer-input")?.selectionEnd??ne.length,et=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Ke=document.getElementById("chat-messages-scroller"),Ne=Ke?.scrollTop??0,Xe=Ke?Ke.scrollHeight-Ke.scrollTop-Ke.clientHeight<90:!0,tt=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Re=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",dt=document.activeElement?.id==="chat-search-input",st=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Xe&&e.selectedConversationId){let qe=new Set(e.messages.map(pt=>pt.id));ct+=$.messages.filter(pt=>!qe.has(pt.id)&&pt.sender_type==="contact").length}e.conversations=$.conversations,e.messages=$.messages,e.selectedConversationId&&Ze.set(e.selectedConversationId,$.messages),e.connections=$.connections,e.quickReplies=$.quickReplies||e.quickReplies,e.tags=$.tags||e.tags,e.notes=$.notes||e.notes,a();let Et=document.querySelector(".inbox-conversations-list");Et&&et>0&&(Et.scrollTop=et);let At=document.getElementById("chat-messages-scroller");if(At&&(Xe?At.scrollTop=At.scrollHeight:At.scrollTop=Ne),tt){let qe=document.getElementById("inbox-pc-dropdown-menu");qe&&(qe.style.display="flex")}if(dt){let qe=document.getElementById("chat-search-input");if(qe){qe.focus();try{qe.setSelectionRange(qe.value.length,qe.value.length)}catch{}}}if(Re){let qe=document.getElementById("chat-emoji-picker-popover"),pt=document.getElementById("btn-toggle-emoji-picker");if(qe){qe.style.display="flex",pt&&pt.setAttribute("aria-expanded","true");let Vn=qe.querySelector(`.chat-emoji-tab[data-emoji-cat="${st}"]`);Vn&&st!=="freq"&&Vn.click()}}let ut=document.getElementById("chat-composer-input");if(ut&&(ne&&(ut.value=ne),de||f)){ut.focus();try{ut.setSelectionRange(Ee,Oe)}catch{}}}}catch{}finally{q=!1}};if(typeof EventSource<"u")try{zt=new EventSource("/api/inbox/events"),zt.addEventListener("inbox",l=>{try{let u=l.data?JSON.parse(l.data):null;if(u?.type==="connection_status"){eo(String(u.status||""));let f=document.getElementById("inbox-wa-live-pill"),E=document.getElementById("inbox-wa-live-label");if(f&&E){let k=u.status==="connected"?"#10b981":"#f59e0b";f.style.setProperty("--tag-color",k),E.textContent=u.status==="connected"?"WhatsApp en vivo":u.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}P!==null&&window.clearTimeout(P),P=window.setTimeout(()=>{r(!0)},25)})}catch{}cn=window.setInterval(()=>{document.hidden||r(!1)},1200);let L=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",l=>{l.stopPropagation(),L&&(L.style.display=L.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{L&&(L.style.display="none")});let M=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{M&&(M.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{M&&(M.style.display="none")}),M?.addEventListener("click",l=>{l.target===M&&(M.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(l=>{l.addEventListener("click",async()=>{L&&(L.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),C(u.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",u.message||`${u.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,u.synced?"success":"info")}catch(u){C("Error al sincronizar WhatsApp",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(l=>{l.addEventListener("click",async()=>{L&&(L.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),C(u.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",u.message||(u.synced?`Se sincronizaron ${u.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),u.synced?"success":"info")}catch(u){C("Error al sincronizar Instagram",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(l=>{l.addEventListener("click",async()=>{L&&(L.style.display="none"),M&&(M.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),C("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(u){C("Error al sincronizar redes",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(l=>{l.addEventListener("click",async()=>{L&&(L.style.display="none"),M&&(M.style.display="none");try{let u=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),C("Facebook Sincronizado",`Se descargaron ${u.syncedConversations} chats y ${u.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(u){C("Error al sincronizar Facebook",u.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(l=>{l.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(l=>{l.addEventListener("click",()=>{L&&(L.style.display="none"),M&&(M.style.display="none"),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:j})})}),document.querySelectorAll(".js-opt-tags").forEach(l=>{l.addEventListener("click",()=>{L&&(L.style.display="none"),M&&(M.style.display="none"),Nt({sub:e,apiFetch:n,refreshInbox:o})})});let U=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Ft({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let u=document.getElementById("global-form-dialog");if(!u)return;u.innerHTML=`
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
    `;let f=()=>u.close();u.querySelector("#close-broadcast-modal")?.addEventListener("click",f),u.querySelector("#cancel-broadcast-modal")?.addEventListener("click",f),u.querySelector("#broadcast-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let k=u.querySelector("#broadcast-message-text").value.trim();try{let $=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:k})});f(),await o(),C("Difusi\xF3n enviada",`Mensaje masivo enviado a ${$.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch($){C("Error en difusi\xF3n masiva",$.message,"danger")}}),u.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(l=>{l.addEventListener("click",async()=>{L&&(L.style.display="none"),M&&(M.style.display="none"),await U()})}),document.querySelectorAll(".js-filter-channel").forEach(l=>{l.addEventListener("click",()=>{let u=l.getAttribute("data-channel")||"whatsapp";e.channelFilter=u,u!=="whatsapp"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(l=>{l.addEventListener("click",()=>{e.accountFilter=l.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(l=>{l.addEventListener("click",()=>{let u=l.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===u?"":u,a()})});let F=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let u=document.getElementById("inbox-search-collapse"),f=document.getElementById("btn-toggle-inbox-search");u&&f?(u.classList.add("is-open"),f.classList.add("is-open"),f.setAttribute("aria-expanded","true"),f.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),F?.addEventListener("input",()=>{e.searchQuery=F.value,a();let l=document.getElementById("inbox-search-input");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("click",()=>{let u=Number(l.getAttribute("data-conv-id"));if(e.selectedConversationId===u)return;e.selectedConversationId=u,e.messageLimit=250,e.messageSearch={open:!1,query:""};let f=e.conversations.find(E=>E.id===u);f&&(f.unread_count=0),Ze.has(u)?(e.messages=Ze.get(u),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${u}/messages?limit=250`).then(E=>{let k=Ze.get(u)?.length??-1;Ze.set(u,E),e.selectedConversationId===u&&(E.length!==k||e.messages.length!==E.length)&&(e.messages=E,a())}).catch(()=>{}),n(`/api/inbox/conversations/${u}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,to(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()}),Yi(()=>{Ct.length>0&&a()});let A=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];if(A){let l=()=>{let u=e.messages.filter(f=>f.conversation_id===A.id);Va({conv:A,customer:It(A),users:e.users,apiFetch:n,refreshInbox:o,onOpenMedia:f=>{Qa({mediaType:f.mediaType,mediaUrl:f.mediaUrl,mediaTitle:f.mediaTitle})},onSwitchTab:f=>{e.crmRightTab=f,e.sideDrawerTab=f==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1;let E=document.getElementById("crm-right-panel");if(E){let k=It(A),$=Array.isArray(e.notes)?e.notes.filter(Le=>Le.conversation_id===A.id):[],se=In({conv:A,customer:k,activeTab:f,tags:e.tags,notes:$,messages:u,draftNote:e.crmNoteDraft||""}),ye=document.createElement("template");ye.innerHTML=se.trim();let fe=ye.content.querySelector("#crm-right-panel");if(fe){fe.classList.add("is-ajax-swap"),E.replaceWith(fe),l();return}}a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}})};l()}document.getElementById("chat-pinned-banner")?.addEventListener("click",l=>{if(l.target?.closest("#btn-unpin-conv-msg"))return;let u=l.currentTarget.dataset.msgId;if(!u)return;let f=document.querySelector(`.chat-msg-row[data-id="${u}"]`);f&&(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>f.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async l=>{if(l.stopPropagation(),!!A)try{await n(`/api/inbox/conversations/${A.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let D=window;D.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let l=document.getElementById("chat-emoji-picker-popover");if(l&&l.style.display==="flex")return;let u=document.getElementById("chat-attach-submenu");u&&u.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},D.__turboEscCloseChatBound||(D.__turboEscCloseChatBound=!0,document.addEventListener("keydown",l=>{l.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||D.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-copy-loc-coords").forEach(l=>{l.addEventListener("click",async u=>{u.stopPropagation();let f=l.dataset.coords||"";if(f)try{await navigator.clipboard.writeText(f),C("Coordenadas copiadas",f,"success")}catch{C("Coordenadas",f,"info")}})});let J=!1;document.querySelectorAll(".inchat-ticket-widget").forEach(l=>{let u=l,f=Number(u.dataset.ticketId||0),E=u.dataset.ticketCode||`TKT-${String(f).padStart(4,"0")}`,k=u.dataset.ticketCategory||"Soporte T\xE9cnico",$=u.dataset.ticketCustomer||A?.contact_name||"",se=u.dataset.ticketDesc||"",ye=u.querySelector(".inchat-tkt-edit-box");u.querySelector(".js-inchat-tkt-edit-toggle")?.addEventListener("click",de=>{de.stopPropagation(),ye&&(ye.style.display=ye.style.display==="none"?"flex":"none")});let fe=async de=>{if(!(!f||!A||J)){J=!0;try{await n(`/api/bot/tickets/${f}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(de)});let ne=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),Ee=nn({id:f,code:E,subject:de.subject,category:k,priority:de.priority,status:de.status,customerName:$,assignedTechnician:de.assignedTechnician,description:se,updatedAt:new Date().toISOString()},ne),Oe=ft(de.status),De=`\u{1F3AB} Ticket #${E} \u2014 Estado: ${Oe}${de.assignedTechnician?` \xB7 T\xE9cnico: ${de.assignedTechnician}`:""}`;await n(`/api/inbox/conversations/${A.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:De,media_type:"image",media_url:Ee,media_filename:`${E.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(f),ticket_code:E,ticket_subject:de.subject,ticket_category:k,ticket_priority:de.priority,ticket_status:de.status,ticket_technician:de.assignedTechnician,ticket_customer:$,ticket_description:se}})}),C(`Ticket #${E} actualizado`,`Estado: ${Oe} \u2014 Tarjeta Reels enviada al cliente.`,"success"),await o()}catch(ne){C("Error actualizando ticket",ne.message,"danger")}finally{J=!1}}},Le=u.querySelector(".js-inchat-tkt-status");Le?.addEventListener("change",()=>{let de=u.querySelector(".js-inchat-edit-subject")?.value?.trim()||u.querySelector(".inchat-tkt-subject")?.textContent?.trim()||"Soporte T\xE9cnico",ne=u.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",Ee=u.querySelector(".js-inchat-edit-priority")?.value||"normal";fe({status:Le.value,subject:de,assignedTechnician:ne,priority:Ee})}),u.querySelector(".js-inchat-tkt-save")?.addEventListener("click",()=>{let de=u.querySelector(".js-inchat-edit-subject")?.value?.trim()||"Soporte T\xE9cnico",ne=u.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",Ee=u.querySelector(".js-inchat-edit-priority")?.value||"normal",Oe=Le?.value||"open";fe({status:Oe,subject:de,assignedTechnician:ne,priority:Ee})})}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("contextmenu",u=>{let f=u;f.preventDefault(),f.stopPropagation();let E=Number(l.getAttribute("data-conv-id")),k=e.conversations.find($=>$.id===E);k&&Na(f.clientX,f.clientY,{conv:k,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("contextmenu",u=>{let f=u;if(f.preventDefault(),f.stopPropagation(),!A)return;let E=Number(l.getAttribute("data-id")),k=e.messages.find($=>$.id===E);k&&za(f.clientX,f.clientY,{conv:A,msg:k,apiFetch:n,refreshInbox:o,onReply:$=>{e.replyingTo={id:$.id,sender:$.sender_name||($.sender_type==="contact"?A.contact_name:"Agente"),body:$.body||"",media_url:$.media_url,media_type:$.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:$=>{On({messageId:$.id,sender:$.sender_name||"Mensaje",body:$.body||"",mediaType:$.media_type||"none",mediaUrl:$.media_url||"",mediaFilename:$.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:$=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=$,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let Q=l=>{l&&l.addEventListener("click",()=>{let u=Number(l.dataset.customerId||0);u&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(u)})};Q(document.getElementById("btn-chat-open-customer-360")),Q(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let l=e.conversations.find(u=>u.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:l?.contact_name||"",phone:l?.contact_phone||l?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Nt({sub:e,apiFetch:n,refreshInbox:o})});let ae=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(l=>{l.addEventListener("click",async()=>{if(!ae)return;let u=l.getAttribute("data-tag-name")||"";if(!u)return;let f=kt(ae.tags_json),k=f.some($=>$.toLowerCase()===u.toLowerCase())?f.filter($=>$.toLowerCase()!==u.toLowerCase()):[...f,u];try{await n(`/api/inbox/conversations/${ae.id}/tags`,{method:"PUT",body:JSON.stringify({tags:k,assigned_user_id:ae.assigned_user_id})}),await o()}catch($){C("Error actualizando etiquetas",$.message,"danger")}})});let he=document.getElementById("conv-assigned-user-select");he?.addEventListener("change",async()=>{if(!ae)return;let l=he.value?Number(he.value):null;try{await n(`/api/inbox/conversations/${ae.id}/tags`,{method:"PUT",body:JSON.stringify({tags:kt(ae.tags_json),assigned_user_id:l})}),await o(),C("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(u){C("Error asignando usuario",u.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(l=>{l.addEventListener("click",()=>{let u=Number(l.getAttribute("data-user-id")),f=e.users.find(se=>se.id===u);if(!f)return;let E=document.getElementById("global-form-dialog");if(!E)return;let k=kt(f.tags_json),$=()=>{E.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${f.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${x("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(se=>{let ye=k.some(fe=>fe.toLowerCase()===se.name.toLowerCase());return Pt(se.name,e.tags,`interactive ${ye?"active-filter":""} js-pick-user-tag`,`data-tag-name="${se.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${x("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,E.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelectorAll(".js-pick-user-tag").forEach(se=>{se.addEventListener("click",()=>{let ye=se.getAttribute("data-tag-name")||"";k=k.some(Le=>Le.toLowerCase()===ye.toLowerCase())?k.filter(Le=>Le.toLowerCase()!==ye.toLowerCase()):[...k,ye],$()})}),E.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${f.id}/tags`,{method:"PUT",body:JSON.stringify({tags:k})}),E.close(),await o(),C("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${f.full_name}.`,"success")}catch(se){C("Error guardando etiquetas",se.message,"danger")}})};$(),E.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async l=>{if(l.preventDefault(),!ae)return;let u=document.getElementById("new-conv-note-input");if(!(!u||!u.value.trim()))try{await n(`/api/inbox/conversations/${ae.id}/notes`,{method:"POST",body:JSON.stringify({content:u.value.trim()})}),u.value="",await o(),C("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(f){C("Error guardando nota",f.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let u=Number(l.getAttribute("data-note-id")),f=e.notes.find(k=>k.id===u);if(!f)return;let E=document.getElementById("global-form-dialog");E&&(E.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${f.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,E.querySelector("#cancel-edit-note")?.addEventListener("click",()=>E.close()),E.querySelector("#edit-note-modal-form")?.addEventListener("submit",async k=>{k.preventDefault();let $=E.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${f.id}`,{method:"PUT",body:JSON.stringify({content:$})}),E.close(),await o()}),E.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let u=Number(l.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${u}`,{method:"DELETE"}),await o()}catch(f){C("Error eliminando nota",f.message,"danger")}})});let _=document.getElementById("chat-composer-input"),v=document.getElementById("chat-composer-form"),re=document.getElementById("slash-command-popover"),Se=document.getElementById("slash-command-list"),ge=document.getElementById("chat-direct-file-input"),me=document.getElementById("chat-emoji-picker-popover"),R=document.getElementById("chat-emoji-lib-host"),we=document.getElementById("chat-sticker-panel"),pe=document.getElementById("chat-sticker-file-input"),_e=document.getElementById("btn-toggle-emoji-picker"),V=document.getElementById("chat-attach-submenu"),ve=document.getElementById("btn-attach-media-file"),ue=document.getElementById("chat-gallery-file-input"),He=document.getElementById("chat-camera-file-input"),S=document.getElementById("chat-document-file-input"),z=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(C("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,G=()=>{V&&V.style.display!=="none"&&(V.style.display="none",ve?.setAttribute("aria-expanded","false"),ve?.classList.remove("is-open"))},ce=()=>{me&&me.style.display!=="none"&&(me.style.display="none",_e?.setAttribute("aria-expanded","false"))},Z=l=>{let u=document.getElementById("chat-composer-input");if(!u||!l)return;if(u.disabled){z();return}let f=u.selectionStart??u.value.length,E=u.selectionEnd??u.value.length;u.value=u.value.slice(0,f)+l+u.value.slice(E);let k=f+l.length;u.focus();try{u.setSelectionRange(k,k)}catch{}u.dispatchEvent(new Event("input",{bubbles:!0}))},ie=()=>{if(!R)return;let l=document.documentElement.classList.contains("dark"),u=R.querySelector("emoji-picker");u||(u=document.createElement("emoji-picker"),u.i18n=Oa,u.locale="es",u.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",u.addEventListener("emoji-click",f=>{let E=f?.detail?.unicode||"";E&&Z(E)}),R.innerHTML="",R.appendChild(u)),u.classList.toggle("dark",l),u.classList.toggle("light",!l)},be={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Pe=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],We=(l,u,f)=>{let E=document.createElement("canvas");E.width=512,E.height=512;let k=E.getContext("2d");return k?(k.clearRect(0,0,512,512),k.save(),k.beginPath(),k.roundRect(36,36,440,440,96),k.fillStyle=f,k.fill(),k.lineWidth=18,k.strokeStyle="#ffffff",k.stroke(),k.restore(),k.textAlign="center",k.textBaseline="middle",k.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',k.fillText(l,256,215),k.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',k.fillStyle="#ffffff",k.fillText(u,256,395),E.toDataURL("image/webp",.92)):""},xe=l=>new Promise((u,f)=>{if(l.type==="image/webp"&&l.size<=512*1024){let $=new FileReader;$.onload=()=>u(String($.result||"")),$.onerror=()=>f(new Error("No se pudo leer el archivo WebP.")),$.readAsDataURL(l);return}let E=URL.createObjectURL(l),k=new Image;k.onload=()=>{try{let $=document.createElement("canvas");$.width=512,$.height=512;let se=$.getContext("2d");if(!se){URL.revokeObjectURL(E),f(new Error("Canvas no disponible."));return}se.clearRect(0,0,512,512);let ye=Math.min(480/k.width,480/k.height),fe=Math.round(k.width*ye),Le=Math.round(k.height*ye),de=Math.round((512-fe)/2),ne=Math.round((512-Le)/2);se.drawImage(k,de,ne,fe,Le);let Ee=$.toDataURL("image/webp",.92);URL.revokeObjectURL(E),u(Ee)}catch($){URL.revokeObjectURL(E),f($)}},k.onerror=()=>{URL.revokeObjectURL(E),f(new Error("Imagen no v\xE1lida para sticker."))},k.src=E}),Me=async(l,u="sticker.webp")=>{let f=e.conversations.find(fe=>fe.id===e.selectedConversationId);if(!f||!l)return;me&&(me.style.display="none",_e?.setAttribute("aria-expanded","false"));let E=e.replyingTo?.id||null,k=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",ye=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let fe=await n(`/api/inbox/conversations/${f.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:l,media_filename:u,media_mimetype:"image/webp",reply_to_id:E,reply_to_sender:k,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:ye})});if(fe?.message?.id&&(e.lastSentMessageId=fe.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&Le.scrollIntoView({behavior:"smooth",block:"end"})}}catch(fe){C("Error al enviar sticker",fe.message,"danger")}},H=null,W=async()=>{if(!we)return;if(R&&(R.style.display="none"),we.style.display="flex",!H)try{H=(await n("/api/inbox/stickers")).stickers||[]}catch{H=[]}let l=H.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${H.map(f=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${O(f.media_url)}" data-sticker-name="${O(f.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${O(f.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",u=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Pe.map(f=>{let E=We(f.emoji,f.label,f.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${E}" data-sticker-name="sticker_${f.id}.webp" title="Enviar sticker ${O(f.label)}">
              <img src="${E}" alt="${O(f.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;we.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${x("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${l}
        ${u}
      </div>
    `,we.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",f=>{f.stopPropagation(),pe?.click()}),we.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(f=>{f.addEventListener("click",E=>{E.stopPropagation();let k=f.getAttribute("data-sticker-url")||"",$=f.getAttribute("data-sticker-name")||"sticker.webp";Me(k,$)})})},N=l=>{if(l==="stickers"){R&&(R.style.display="none"),W();return}we&&(we.style.display="none"),R&&(R.style.display="block",ie())};if(pe&&pe.addEventListener("change",async()=>{let l=pe.files?.[0];if(pe.value="",!!l)try{let u=await xe(l);H=null,await Me(u,`sticker_${Date.now()}.webp`)}catch(u){C("Error al crear sticker",u.message,"danger")}}),me&&_e){_e.addEventListener("click",u=>{if(u.stopPropagation(),z())return;if(G(),me.style.display==="flex")ce();else{me.style.display="flex",_e.setAttribute("aria-expanded","true");let E=me.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";N(E)}}),me.addEventListener("click",u=>{u.stopPropagation()}),me.querySelectorAll(".chat-emoji-tab").forEach(u=>{u.addEventListener("click",f=>{f.stopPropagation();let E=u.getAttribute("data-emoji-cat")||"emojis";me.querySelectorAll(".chat-emoji-tab").forEach(k=>{k.classList.remove("active"),k.setAttribute("aria-selected","false")}),u.classList.add("active"),u.setAttribute("aria-selected","true"),N(E)})});let l=window;l.__turboEmojiDocListenersBound||(l.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let u=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");u&&u.style.display==="flex"&&(u.style.display="none",f?.setAttribute("aria-expanded","false"));let E=document.getElementById("chat-attach-submenu"),k=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",k?.setAttribute("aria-expanded","false"),k?.classList.remove("is-open"))}),document.addEventListener("keydown",u=>{if(u.key==="Escape"){let f=document.getElementById("chat-emoji-picker-popover"),E=document.getElementById("btn-toggle-emoji-picker");f&&f.style.display==="flex"&&(f.style.display="none",E?.setAttribute("aria-expanded","false"),E?.focus());let k=document.getElementById("chat-attach-submenu"),$=document.getElementById("btn-attach-media-file");k&&k.style.display!=="none"&&(k.style.display="none",$?.setAttribute("aria-expanded","false"),$?.classList.remove("is-open"),$?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",l=>{l.stopPropagation(),!z()&&(ce(),G(),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:j}))}),ve?.addEventListener("click",l=>{if(l.stopPropagation(),z())return;if(ce(),!V){ge?.click();return}V.style.display==="grid"||V.style.display==="flex"?G():(V.style.display="grid",ve.setAttribute("aria-expanded","true"),ve.classList.add("is-open"))}),V?.addEventListener("click",l=>{l.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{G(),ue?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{G(),He?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{G(),S?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{G(),ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:j})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{G();let l=e.conversations.find(u=>u.id===e.selectedConversationId);l&&Vt(l,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{G();let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let u=()=>{Vt(l,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){u();return}C("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async f=>{let E=Number(f.coords.latitude.toFixed(6)),k=Number(f.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${l.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${E}, ${k}`,location:{latitude:E,longitude:k,name:"Mi ubicaci\xF3n actual"}})}),C("Ubicaci\xF3n enviada",`${E}, ${k}`,"success"),await o()}catch($){C("Error enviando ubicaci\xF3n",$.message,"danger")}},()=>{u()},{enableHighAccuracy:!0,timeout:8e3})});let B=async l=>{if(l){if(l.type.startsWith("image/")){let u=e.conversations.find(f=>f.id===e.selectedConversationId);un({imageFile:l,onSend:async f=>{if(!u)return;let E=e.replyingTo?.id||null,k=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",ye=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let fe=await n(`/api/inbox/conversations/${u.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:E,reply_to_sender:k,reply_to_body:$,reply_to_media_url:se,reply_to_media_type:ye})});if(fe?.message?.id&&(e.lastSentMessageId=fe.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&(Le.scrollIntoView({behavior:"smooth",block:"end"}),Le.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Le.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===fe?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(fe){C("Error enviando imagen",fe.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let u=await sn(l);e.pendingAttachment={media_type:Ja(l.type),media_url:u,media_filename:l.name,media_mimetype:l.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(u){C("Error adjuntando archivo",u.message,"danger")}}};[ge,ue,He,S].forEach(l=>{l?.addEventListener("change",async()=>{let u=l.files?.[0];l.value="",await B(u)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:j})});let K=0,Y=()=>{if(!_||!re||!Se)return;let u=_.value.trim();if(!u.startsWith("/")){re.style.display="none";return}let f=u.slice(1).trim().toLowerCase(),E=e.quickReplies.filter(k=>k.shortcut.toLowerCase().includes(f)||k.title.toLowerCase().includes(f)||k.body.toLowerCase().includes(f));if(E.length===0){Se.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${f}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${x("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,Se.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{ot({sub:e,apiFetch:n,refreshInbox:o,onSelect:j})}),re.style.display="flex";return}K=0,Se.innerHTML=E.map((k,$)=>`
        <button type="button" class="slash-command-item ${$===0?"active":""} js-pick-slash-qr" data-qr-id="${k.id}" data-index="${$}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${k.shortcut}</span>
              <strong style="font-size:0.82rem;">${k.title}</strong>
              ${k.media_type&&k.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${x(zn(k.media_type),10)}
                      <span>${Rt(k.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${k.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),re.style.display="flex",Se.querySelectorAll(".js-pick-slash-qr").forEach(k=>{k.addEventListener("click",$=>{$.stopPropagation();let se=Number(k.getAttribute("data-qr-id")),ye=e.quickReplies.find(fe=>fe.id===se);ye&&j(ye)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",l=>{if(l.stopPropagation(),!!_){if(re&&re.style.display==="flex"){re.style.display="none";return}_.value.trim().startsWith("/")||(_.value="/"),_.focus(),Y()}});let ee=()=>{let l=document.getElementById("btn-chat-action"),u=l?.querySelector(".chat-action-icon-send"),f=l?.querySelector(".chat-action-icon-mic"),E=!!_?.value.trim(),k=!!e.pendingAttachment;l&&u&&f&&(E||k?(l.classList.remove("is-mic"),l.classList.add("is-send"),l.title="Enviar mensaje",u.style.display="inline-flex",f.style.display="none"):(l.classList.remove("is-send"),l.classList.add("is-mic"),l.title="Grabar nota de voz",u.style.display="none",f.style.display="inline-flex"))},le=null,Be=[],ke=!1,Ce=null,je=0,Ve=async()=>{let l=document.getElementById("btn-chat-action");if(l){if(ke){le&&le.state!=="inactive"&&le.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){C("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let u=await navigator.mediaDevices.getUserMedia({audio:!0});le=new MediaRecorder(u),Be=[],je=0,ke=!0,l.classList.add("is-recording"),l.title="Detener y enviar nota de voz";let f=document.createElement("div");f.id="live-recording-indicator",f.className="live-voice-recording-bar",f.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${x("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(f),Ce=window.setInterval(()=>{je++;let k=Math.floor(je/60),$=je%60,se=document.getElementById("recording-timer-text");se&&(se.textContent=`${k}:${$<10?"0":""}${$}`)},1e3),f.querySelector("#btn-cancel-recording")?.addEventListener("click",k=>{k.stopPropagation(),Ge(!0),u.getTracks().forEach($=>$.stop())}),le.ondataavailable=k=>{k.data.size>0&&Be.push(k.data)},le.onstop=async()=>{if(u.getTracks().forEach(k=>k.stop()),Ge(!1),Be.length>0){let k=new Blob(Be,{type:"audio/ogg; codecs=opus"}),$=new FileReader;$.onload=async()=>{let se=String($.result);e.pendingAttachment={media_type:"audio",media_url:se,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},$.readAsDataURL(k)}},le.start()}catch{ke=!1,l.classList.remove("is-recording"),C("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},Ge=l=>{ke=!1,Ce!==null&&(window.clearInterval(Ce),Ce=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),l&&(Be=[])},$e=document.getElementById("composer-link-preview-box"),Ue="",Je="",ze=null,lt=(l,u,f)=>{if(!$e)return;let E=l.title||u,k=l.description||"",$=l.image||"",se=l.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(u)}&sz=128`;$e.style.display="block",$e.innerHTML=`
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
            <span class="composer-link-preview-badge">${x("externalLink",11)} ${O(l.domain||u)}</span>
          </div>
          <strong class="composer-link-preview-title">${O(E)}</strong>
          ${k?`<p class="composer-link-preview-desc">${O(k)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${x("close",14)}
        </button>
      </div>
    `,$e.querySelector(".js-dismiss-link-preview")?.addEventListener("click",ye=>{ye.stopPropagation(),Je=f,Ue="",$e.style.display="none",$e.innerHTML="",_?.focus()})},it=()=>{if(!$e||!_)return;let l=_.value||"",u=ao(l);if(u.length===0){Ue="",$e.style.display="none",$e.innerHTML="";return}let f=u[0];if(f===Je){$e.style.display="none";return}if(f===Ue&&$e.innerHTML){$e.style.display="block";return}Ue=f;let E=f;try{E=new URL(f).hostname.replace(/^www\./,"")}catch{}let k=Dt.get(f);if(k){lt(k,E,f);return}$e.style.display="block",$e.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${x("externalLink",11)} ${O(E)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${x("close",14)}
        </button>
      </div>
    `,$e.querySelector(".js-dismiss-link-preview")?.addEventListener("click",$=>{$.stopPropagation(),Je=f,Ue="",$e.style.display="none",$e.innerHTML="",_?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(f)}`).then($=>$.json()).then($=>{Ue===f&&$&&!$.error&&(Dt.set(f,$),lt($,E,f))}).catch(()=>{})};_?.addEventListener("input",()=>{Y(),ee(),_&&(_.style.height="auto",_.style.height=`${Math.min(_.scrollHeight,120)}px`),clearTimeout(ze),ze=setTimeout(it,320)}),_?.value.trim()&&it(),document.addEventListener("click",l=>{if(!re||re.style.display==="none")return;let u=l.target;!re.contains(u)&&u.id!=="btn-trigger-slash-menu"&&u!==_&&(re.style.display="none")}),_?.addEventListener("keydown",l=>{if(re&&re.style.display!=="none"){let u=Array.from(Se?.querySelectorAll(".slash-command-item")||[]);if(l.key==="Escape"){re.style.display="none";return}if(l.key==="ArrowDown"){l.preventDefault(),u.length>0&&(u[K]?.classList.remove("active"),K=(K+1)%u.length,u[K]?.classList.add("active"),u[K]?.scrollIntoView({block:"nearest"}));return}if(l.key==="ArrowUp"){l.preventDefault(),u.length>0&&(u[K]?.classList.remove("active"),K=(K-1+u.length)%u.length,u[K]?.classList.add("active"),u[K]?.scrollIntoView({block:"nearest"}));return}if(l.key==="Tab"||l.key==="Enter"&&!l.shiftKey){l.preventDefault();let f=u[K]||u[0];if(f){let E=Number(f.getAttribute("data-qr-id")),k=e.quickReplies.find($=>$.id===E);if(k){j(k);return}}}}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),l.isComposing||l.keyCode===229)return;v?.requestSubmit()}});let fo=async l=>{let u=l.clipboardData?.items;if(!(!u||u.length===0)){for(let f=0;f<u.length;f++){let E=u[f];if(E.type.indexOf("image")!==-1||E.kind==="file"&&E.type.startsWith("image/")){let k=E.getAsFile();if(k){l.preventDefault();try{let $=await sn(k);e.pendingAttachment={media_type:"image",media_url:$,media_filename:k.name||`captura_${Date.now()}.png`,media_mimetype:k.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),C("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch($){C("Error al procesar imagen pegada",$.message,"danger")}return}}}setTimeout(it,80)}};_?.addEventListener("paste",fo),v?.addEventListener("submit",async l=>{if(l.preventDefault(),!ae)return;if(Ue="",Je="",$e&&($e.style.display="none",$e.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!_?.value.trim()){Ve();return}let E=_?.value.trim()||"",k=e.pendingAttachment;if(!E&&!k){_?.focus();return}_&&(_.value="",_.style.height="auto",_.focus()),e.pendingAttachment=null,re&&(re.style.display="none"),ee();let $=e.replyingTo?.id||null,se=e.replyingTo?.sender||"",ye=e.replyingTo?.body||"",fe=e.replyingTo?.media_url||"",Le=e.replyingTo?.media_type||"none";e.replyingTo=null;let de=new Date,ne=String(de.getHours()).padStart(2,"0"),Ee=String(de.getMinutes()).padStart(2,"0"),Oe=-Date.now(),De=ae.id,et={id:Oe,conversation_id:De,sender_type:"agent",sender_name:"Agente",body:E||(k?`[${k.media_type}]`:""),delivery_via:ae.octuvia_conversation_id?"octuvia":"meta",time_label:`${ne}:${Ee}`,media_type:k?.media_type||"none",media_url:k?.media_url||"",media_filename:k?.media_filename||"",media_mimetype:k?.media_mimetype||"",delivery_status:"queued",created_at:de.toISOString(),reply_to_id:$,reply_to_sender:se,reply_to_body:ye,reply_to_media_url:fe,reply_to_media_type:Le};e.messages=[...e.messages,et],Ze.set(De,e.messages),ae.last_message_text=E||k?.media_filename||"Archivo adjunto",ae.last_message_time=`${ne}:${Ee}`,e.lastSentMessageId=Oe,a(),document.querySelector(`.chat-msg-row[data-id="${Oe}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let Ne=`/api/inbox/conversations/${De}/messages`,Xe={body:E,media_type:k?.media_type||"none",media_url:k?.media_url||"",media_filename:k?.media_filename||"",media_mimetype:k?.media_mimetype||"",reply_to_id:$,reply_to_sender:se,reply_to_body:ye,reply_to_media_url:fe,reply_to_media_type:Le},tt=!!(k&&k.media_url.length>7e5),Re=tt?ms(k?.media_filename||"archivo"):null,dt;try{dt=tt?await gs(Ne,Xe,st=>Re?.update(st)):await n(Ne,{method:"POST",body:JSON.stringify(Xe)})}finally{Re?.done()}if(dt?.message?.id){let st=dt.message;e.lastSentMessageId=st.id;let Et=Ze.get(De)||e.messages,ut=Et.some(qe=>qe.id===st.id)?Et.filter(qe=>qe.id!==Oe):Et.map(qe=>qe.id===Oe?st:qe);Ze.set(De,ut),e.selectedConversationId===De&&(e.messages=ut,a())}else o()}catch(Ne){let tt=(Ze.get(De)||e.messages).map(Re=>Re.id===Oe?{...Re,delivery_status:"failed"}:Re);Ze.set(De,tt),e.selectedConversationId===De&&(e.messages=tt,a()),C("Error al enviar mensaje",Ne.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"Contacto",k=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:E,body:k,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("dblclick",u=>{u.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"Contacto",k=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:E,body:k,media_type:$,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();let f=l.getAttribute("data-target-id");if(!f)return;let E=document.querySelector(`.chat-msg-row[data-id="${f}"]`);E?(E.scrollIntoView({behavior:"smooth",block:"center"}),E.classList.remove("chat-msg-highlight-pulse"),E.offsetWidth,E.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{E.classList.remove("chat-msg-highlight-pulse")},2600)):C("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"",k=l.getAttribute("data-body")||"",$=l.getAttribute("data-media-type")||"none",se=l.getAttribute("data-media-url")||"",ye=l.getAttribute("data-media-filename")||"";f&&On({messageId:f,sender:E,body:k,mediaType:$,mediaUrl:se,mediaFilename:ye,sub:e,apiFetch:n,refreshInbox:o})})});let Fn=document.getElementById("chat-messages-scroller");Fn&&Fn.addEventListener("contextmenu",l=>{let f=l.target?.closest(".chat-msg-row");if(!f)return;l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Re=>Re.remove());let E=Number(f.getAttribute("data-id")),k=f.getAttribute("data-sender")||"",$=f.getAttribute("data-body")||"",se=f.getAttribute("data-media-type")||"none",ye=f.getAttribute("data-media-url")||"",fe=f.getAttribute("data-media-filename")||"",Le=f.getAttribute("data-is-incoming")==="true",de=f.getAttribute("data-is-deleted")==="true";if(!E||de)return;let ne=document.createElement("div");ne.className="chat-msg-context-menu";let Ee=!Le&&!de&&(se==="none"||!!$);ne.innerHTML=`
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
        ${Ee?`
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
      `,document.body.appendChild(ne);let Oe=195,De=Ee?210:170,et=l.clientX,Ke=l.clientY;et+Oe>window.innerWidth&&(et=window.innerWidth-Oe-12),Ke+De>window.innerHeight&&(Ke=window.innerHeight-De-12),ne.style.left=`${Math.max(10,et)}px`,ne.style.top=`${Math.max(10,Ke)}px`;let Ne=()=>{ne.remove(),document.removeEventListener("click",Xe),document.removeEventListener("keydown",tt)},Xe=Re=>{ne.contains(Re.target)||Ne()},tt=Re=>{Re.key==="Escape"&&Ne()};setTimeout(()=>{document.addEventListener("click",Xe),document.addEventListener("keydown",tt)},10),ne.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Ne();let Re=$||ye;if(Re)try{await navigator.clipboard.writeText(Re),C("Copiado","Contenido copiado al portapapeles.","info")}catch{C("Error","No se pudo copiar al portapapeles.","danger")}}),ne.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Ne(),e.replyingTo={id:E,sender:k,body:$,media_type:se,media_url:ye},a(),document.getElementById("chat-composer-input")?.focus()}),ne.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Ne(),On({messageId:E,sender:k,body:$,mediaType:se,mediaUrl:ye,mediaFilename:fe,sub:e,apiFetch:n,refreshInbox:o})}),ne.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Ne(),ps({messageId:E,currentBody:$,sub:e,apiFetch:n,refreshInbox:o})}),ne.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Ne(),await Ft({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${E}`,{method:"DELETE"}),C("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(dt){C("Error al eliminar",dt.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",l=>{l.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let _t=document.getElementById("chat-main-column"),Ut=document.getElementById("chat-dropzone-overlay");if(_t&&Ut){let l=0;_t.addEventListener("dragenter",u=>{u.preventDefault(),u.stopPropagation(),l++,Ut.style.display="flex"}),_t.addEventListener("dragover",u=>{u.preventDefault(),u.stopPropagation()}),_t.addEventListener("dragleave",u=>{u.preventDefault(),u.stopPropagation(),l--,l<=0&&(l=0,Ut.style.display="none")}),_t.addEventListener("drop",async u=>{u.preventDefault(),u.stopPropagation(),l=0,Ut.style.display="none";let f=u.dataTransfer?.files;if(!f||f.length===0)return;let E=f[0];if(E.type.startsWith("image/")){let k=e.conversations.find($=>$.id===e.selectedConversationId);un({imageFile:E,onSend:async $=>{if(!k)return;let se=e.replyingTo?.id||null,ye=e.replyingTo?.sender||"",fe=e.replyingTo?.body||"",Le=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ne=await n(`/api/inbox/conversations/${k.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:$.caption||"",sender:"agent",media_type:"image",media_url:$.dataUrl,media_filename:$.filename,media_mimetype:"image/jpeg",reply_to_id:se,reply_to_sender:ye,reply_to_body:fe,reply_to_media_url:Le,reply_to_media_type:de})});if(ne?.message?.id&&(e.lastSentMessageId=ne.message.id),await o(),e.lastSentMessageId){let Ee=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Ee&&(Ee.scrollIntoView({behavior:"smooth",block:"end"}),Ee.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Ee.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ne?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ne){C("Error enviando imagen",ne.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let k=await sn(E);e.pendingAttachment={media_type:Ja(E.type),media_url:k,media_filename:E.name,media_mimetype:E.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(k){C("Error adjuntando archivo",k.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",U),document.querySelectorAll(".js-open-media-lightbox").forEach(l=>{l.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation();let f=l.getAttribute("data-media-type")||"image",E=l.getAttribute("data-media-url")||"",k=l.getAttribute("data-media-title")||"Archivo adjunto";E&&Qa({mediaType:f,mediaUrl:E,mediaTitle:k})})});let Wn=document.getElementById("chat-messages-scroller");Wn&&cs(Wn,l=>{e.replyingTo=l,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(C("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),so()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let l=document.getElementById("inbox-notification-banner");l&&(l.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(l=>{l.addEventListener("click",()=>{L&&(L.style.display="none"),M&&(M.style.display="none"),ls({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),os().catch(()=>{})}function uo(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(Xn({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{C("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),ln(),i.wa_active_mode==="qr"&&(rn=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){ln();return}try{let s=(await n("/api/connections")).connections,c=e.connections?.wa_qr_status,p=e.connections?.wa_qr_session_code;if(c!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,C("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==c||s.wa_qr_session_code!==p){e.connections=s;let d=document.getElementById("wa-real-qr-img");d&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?d.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let c=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=c.connections,C(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(c){C("Error cambiando modalidad",c.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let c=document.getElementById("conn-wa-qr-phone")?.value,p=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:c})});e.connections=p.connections,C("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(c){C("Error generando QR",c.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Ft({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,C("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){C("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),C("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-fb-token")?.value?.trim(),p=document.getElementById("conn-fb-page-id")?.value?.trim(),d=document.getElementById("conn-fb-page-name")?.value?.trim();try{let g=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:c,page_id:p,page_name:d})});e.connections=g.connections,C("Facebook Conectado y Verificado",`P\xE1gina "${g.pageName}" vinculada exitosamente. Se sincronizaron ${g.syncedConversations} chats y ${g.syncedMessages} mensajes.`,"success"),o()}catch(g){C("Error al verificar Facebook",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,C("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-ig-username")?.value?.trim(),p=document.getElementById("conn-ig-id")?.value?.trim(),d=document.getElementById("conn-ig-token")?.value?.trim();try{let g=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:c,account_id:p,token:d})});e.connections=g.connections,C("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(g){C("Error al verificar Instagram",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,C("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let c=document.getElementById("conn-tt-handle")?.value?.trim(),p=document.getElementById("conn-tt-key")?.value?.trim(),d=document.getElementById("conn-tt-token")?.value?.trim();try{let g=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:c,client_key:p,token:d})});e.connections=g.connections,C("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(g){C("Error al verificar TikTok",g.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,C("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=p=>document.getElementById(p)?.value?.trim(),s=p=>document.getElementById(p)?.checked,c={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let p=await n("/api/connections",{method:"PUT",body:JSON.stringify(c)});e.connections=p.connections,C("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(p){C("Error guardando conexiones",p.message,"danger")}}))}var Ae={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"whatsapp",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function hs(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function dn(t,e={}){let n=hs(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),c={};try{c=s?JSON.parse(s):{}}catch{c={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(c.error||c.message||`Error HTTP ${a.status}`);return c}async function mo(){let t=Ae.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Ae.messageLimit||250}`:"/api/inbox",n=await dn(e);Ae.conversations=n.conversations||[],Ae.messages=n.messages||[],Ae.connections=n.connections||null,Ae.quickReplies=n.quickReplies||[],Ae.tags=n.tags||[],Ae.notes=n.notes||[],Ae.users=n.users||[],!Ae.selectedConversationId&&Ae.conversations.length>0&&window.innerWidth>768&&(Ae.selectedConversationId=Ae.conversations[0].id)}function vs(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Ae.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function go(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Ae.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var po=null;function Un(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;go(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&po===Ae.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=oo(Ae,s,!0),vs(),lo({sub:Ae,apiFetch:dn,refreshInbox:async()=>{await mo(),Un()},goToConnectionsTab:()=>{let d=window;typeof d.switchTab=="function"&&d.switchTab("settings"),typeof d.switchConfigSubTab=="function"&&d.switchConfigSubTab("connections"),setTimeout(()=>{bo()},60)},rerender:()=>Un()});let c=document.getElementById("chat-messages-scroller");if(c)if(!n||i){c.scrollTop=c.scrollHeight;let g=Date.now()+4e3,b=!0,h=()=>{b&&Date.now()<g&&(c.scrollTop=c.scrollHeight)};c.addEventListener("load",h,!0),c.addEventListener("loadedmetadata",h,!0);let w=()=>{b=!1};c.addEventListener("wheel",w,{passive:!0,once:!0}),c.addEventListener("touchmove",w,{passive:!0,once:!0})}else c.scrollTop=o;let p=document.querySelector(".inbox-conversations-list");p&&a>0&&(p.scrollTop=a),po=Ae.selectedConversationId}function yo(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=io(Ae.connections,!0),uo({sub:Ae,apiFetch:dn,rerender:()=>yo()}))}var Dn=!1;async function ws(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Dn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Dn)&&(await mo(),Dn=!0),Un()}catch(n){e.innerHTML=`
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
    `}}}async function bo(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Ae.connections){let n=await dn("/api/connections");Ae.connections=n.connections}yo()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?go(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:ws,mountConnections:bo,getState:()=>Ae};})();
