"use strict";(()=>{function C(t,e,n="info"){let o=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,o);return}console.log(`[Toast ${o}] ${t}: ${e}`)}function zt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let o=document.createElement("dialog");o.id="omnichannel-confirm-dialog",o.className="crm-modal-surface",o.setAttribute("data-style","modern-clean"),o.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";o.innerHTML=`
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

${t.message}`))})}var Un={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function v(t,e=16,n=""){let o=Un[t]||Un.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var Fn={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function cn(t,e=18,n=""){return`<i class="${Fn[t]||Fn.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function mo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],u=(a.x+s.x)/2,c=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,u,c)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function Dt(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),u=Math.min(a,s/2);t.beginPath(),t.moveTo(e+u,n),t.lineTo(e+o-u,n),t.quadraticCurveTo(e+o,n,e+o,n+u),t.lineTo(e+o,n+i-u),t.quadraticCurveTo(e+o,n+i,e+o-u,n+i),t.lineTo(e+u,n+i),t.quadraticCurveTo(e,n+i,e,n+i-u),t.lineTo(e,n+u),t.quadraticCurveTo(e,n,e+u,n),t.closePath()}function ln(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let u=new Image;u.onload=()=>{s(u)},u.src=String(a.result)},a.readAsDataURL(e);function s(u){let c=0,m="#10b981",d=7,y="none",g=[],b=[],x=[],h=null,I=!1,z=!1,r=null,L=0,T=0,A=0,B=0,N=0,se=0,M=36,D=0,F=null,ee=0,ce=0,te=0,ie=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${v("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${v("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${v("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${v("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((R,U)=>`
                    <button type="button" class="wa-color-swatch ${U===0?"active":""}" style="background-color:${R};" data-color="${R}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${v("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${v("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${v("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${v("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${v("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${v("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${v("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${v("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(R=>`
                <button type="button" class="wa-emoji-item" data-emoji="${R}">${R}</button>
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
              ${v("smile",18)}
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
            ${v("send",19)}
          </button>
        </footer>
      </div>
    `;let j=i.querySelector("#wa-photo-canvas"),w=j.getContext("2d"),le=i.querySelector("#wa-editor-viewport"),ve=i.querySelector("#wa-stickers-popover"),ye=i.querySelector("#wa-caption-input"),re=i.querySelector("#wa-btn-delete-selected"),O=i.querySelector("#wa-input-modal"),be=i.querySelector("#wa-input-modal-title"),W=i.querySelector("#wa-input-modal-text"),$e=i.querySelector("#wa-input-modal-cancel"),_e=i.querySelector("#wa-input-modal-confirm"),Be=null;function Xe(R,U){return new Promise(V=>{be.textContent=R,W.value=U,O.style.display="flex",W.focus(),W.select(),Be=V})}let Ge=R=>{O.style.display="none",Be&&(Be(R),Be=null)};$e.addEventListener("click",()=>Ge(null)),_e.addEventListener("click",()=>Ge(W.value.trim()||null)),W.addEventListener("keydown",R=>{R.key==="Enter"?(R.preventDefault(),Ge(W.value.trim()||null)):R.key==="Escape"&&Ge(null)});function $(){x.push({objects:JSON.parse(JSON.stringify(g)),strokes:JSON.parse(JSON.stringify(b))}),x.length>25&&x.shift()}function _(){let R=c===90||c===270,U=R?u.naturalHeight:u.naturalWidth,V=R?u.naturalWidth:u.naturalHeight,q=Math.min(le.clientWidth-20,960),G=Math.min(le.clientHeight-20,680),K=Math.min(q/U,G/V,1);j.width=U,j.height=V,j.style.width=`${Math.round(U*K)}px`,j.style.height=`${Math.round(V*K)}px`,H()}function H(){w.clearRect(0,0,j.width,j.height),w.save(),w.translate(j.width/2,j.height/2),w.rotate(c*Math.PI/180);let R=c===90||c===270,U=R?j.height:j.width,V=R?j.width:j.height;w.drawImage(u,-U/2,-V/2,U,V),w.restore();for(let q of b)mo(w,q);for(let q of g){w.save(),w.translate(q.x+q.width/2,q.y+q.height/2),w.rotate(q.rotation);let G=q.width/2,K=q.height/2;if(q.type==="rect")w.lineWidth=q.strokeWidth||6,w.strokeStyle=q.color,w.strokeRect(-G,-K,q.width,q.height);else if(q.type==="circle")w.beginPath(),w.lineWidth=q.strokeWidth||6,w.strokeStyle=q.color,w.ellipse(0,0,Math.abs(G),Math.abs(K),0,0,Math.PI*2),w.stroke();else if(q.type==="arrow"){let X=q.strokeWidth||7;w.beginPath(),w.lineWidth=X,w.strokeStyle=q.color,w.fillStyle=q.color,w.moveTo(-G,0),w.lineTo(G-X*2.5,0),w.stroke(),w.beginPath(),w.moveTo(G,0),w.lineTo(G-X*3.5,-X*2),w.lineTo(G-X*3.5,X*2),w.closePath(),w.fill()}else if(q.type==="text")w.font=`bold ${q.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.fillStyle=q.color,w.textAlign="center",w.textBaseline="middle",w.shadowColor="rgba(0,0,0,0.85)",w.shadowBlur=Math.round((q.fontSize||36)*.2),w.fillText(q.text||"",0,0);else if(q.type==="emoji")w.font=`${q.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(q.text||"\u2B50",0,0);else if(q.type==="location"){let X=q.width,ae=q.height,Ce=ae/2,me=ae/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.28)",w.shadowBlur=Math.round(14*me),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*me);let we=q.cardStyle==="dark";we?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Dt(w,-G,-K,X,ae,Ce),w.fill(),w.restore(),w.strokeStyle=we?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=we?1.5:1,Dt(w,-G,-K,X,ae,Ce),w.stroke();let Te=me,ze=-G+20*Te+6*Te,De=-2*Te;w.save(),w.translate(ze,De),w.scale(Te,Te),w.beginPath(),w.ellipse(0,11,4.5,2,0,0,Math.PI*2),w.fillStyle="rgba(0, 0, 0, 0.22)",w.fill(),w.beginPath(),w.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),w.lineTo(0,9.5),w.closePath(),w.fillStyle=q.color&&q.color!=="#ffffff"&&q.color!=="#000000"?q.color:"#ef4444",w.fill(),w.beginPath(),w.arc(0,-3,3,0,Math.PI*2),w.fillStyle="#ffffff",w.fill(),w.restore();let fe=ze+17*Te;w.font=`bold ${q.fontSize||Math.round(20*Te)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=we?"#ffffff":"#0f172a",w.fillText(q.text||"Lima, Per\xFA",fe,0)}else if(q.type==="clock"){let X=q.width,ae=q.height,Ce=ae/2,me=ae/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.32)",w.shadowBlur=Math.round(14*me),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*me);let we=q.cardStyle!=="white";we?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Dt(w,-G,-K,X,ae,Ce),w.fill(),w.restore(),w.strokeStyle=we?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=we?1.5:1,Dt(w,-G,-K,X,ae,Ce),w.stroke();let Te=-G+20*me+6*me,ze=0,De=9.8*me;w.beginPath(),w.arc(Te,ze,De,0,Math.PI*2),w.fillStyle=we?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",w.fill(),w.strokeStyle=q.color&&q.color!=="#ffffff"&&q.color!=="#000000"?q.color:we?"#38bdf8":"#2563eb",w.lineWidth=2*me,w.stroke(),w.beginPath(),w.arc(Te,ze,1.8*me,0,Math.PI*2),w.fillStyle=we?"#38bdf8":"#2563eb",w.fill();let fe=(q.text||"12:00").split(":"),Oe=parseInt(fe[0],10)||12,Ue=parseInt(fe[1],10)||0,qe=(Oe%12+Ue/60)*(Math.PI/6)-Math.PI/2,rt=Ue*(Math.PI/30)-Math.PI/2;w.beginPath(),w.moveTo(Te,ze),w.lineTo(Te+Math.cos(qe)*(De*.54),ze+Math.sin(qe)*(De*.54)),w.strokeStyle=we?"#ffffff":"#0f172a",w.lineWidth=2.2*me,w.lineCap="round",w.stroke(),w.beginPath(),w.moveTo(Te,ze),w.lineTo(Te+Math.cos(rt)*(De*.78),ze+Math.sin(rt)*(De*.78)),w.strokeStyle=we?"#38bdf8":"#2563eb",w.lineWidth=1.6*me,w.lineCap="round",w.stroke();let at=Te+17*me;w.font=`bold ${q.fontSize||Math.round(24*me)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=we?"#ffffff":"#0f172a",w.fillText(q.text||"12:00",at,0)}if(h===q.id){let X=J(),ae=10*X,Ce=Math.max(8*X,8),me=26*X;w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*X,2),w.setLineDash([6*X,6*X]),w.strokeRect(-G-ae,-K-ae,q.width+ae*2,q.height+ae*2),w.setLineDash([]);let we=[{x:-G-ae,y:-K-ae},{x:G+ae,y:-K-ae},{x:-G-ae,y:K+ae},{x:G+ae,y:K+ae}];for(let Te of we)w.beginPath(),w.arc(Te.x,Te.y,Ce,0,Math.PI*2),w.fillStyle="#10b981",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*X,2),w.stroke();w.beginPath(),w.moveTo(0,-K-ae),w.lineTo(0,-K-ae-me),w.strokeStyle="#3b82f6",w.lineWidth=Math.max(2*X,2),w.stroke(),w.beginPath(),w.arc(0,-K-ae-me,Ce,0,Math.PI*2),w.fillStyle="#3b82f6",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*X,2),w.stroke()}w.restore()}re&&(re.style.display=h?"inline-flex":"none")}function J(){let R=j.getBoundingClientRect();return R.width?j.width/R.width:1}function ke(R){let U=j.getBoundingClientRect(),V="touches"in R&&R.touches.length>0?R.touches[0].clientX:R.clientX,q="touches"in R&&R.touches.length>0?R.touches[0].clientY:R.clientY,G=j.width/U.width,K=j.height/U.height;return{x:(V-U.left)*G,y:(q-U.top)*K}}function Le(R,U){let V=J(),q=Math.max(30*V,30),G=26*V;for(let K=g.length-1;K>=0;K--){let X=g[K],ae=X.x+X.width/2,Ce=X.y+X.height/2,me=R-ae,we=U-Ce,Te=Math.cos(-X.rotation),ze=Math.sin(-X.rotation),De=me*Te-we*ze,fe=me*ze+we*Te,Oe=X.width/2,Ue=X.height/2,qe=10*V;if(h===X.id){if(Math.hypot(De,fe-(-Ue-qe-G))<=q)return{hitObject:X,handle:"rotate"};let rt=[{x:-Oe-qe,y:-Ue-qe},{x:Oe+qe,y:-Ue-qe},{x:-Oe-qe,y:Ue+qe},{x:Oe+qe,y:Ue+qe}];for(let at of rt)if(Math.hypot(De-at.x,fe-at.y)<=q)return{hitObject:X,handle:"scale"}}if(Math.abs(De)<=Oe+qe+15*V&&Math.abs(fe)<=Ue+qe+15*V)return{hitObject:X,handle:null}}return{hitObject:null,handle:null}}let Ee=R=>{let{x:U,y:V}=ke(R);if(ee=U,ce=V,te=U,ie=V,y==="pencil"){$();let K=Math.max(1,Math.sqrt(Math.max(j.width,j.height)/720));F={color:m,width:Math.round(d*K),points:[{x:U,y:V}]},b.push(F),H(),R.cancelable&&R.preventDefault();return}let{hitObject:q,handle:G}=Le(U,V);q?(h=q.id,L=U,T=V,A=q.x,B=q.y,N=q.width,se=q.height,M=q.fontSize||36,D=q.rotation||0,G==="scale"||G==="rotate"?(z=!0,r=G):I=!0,H(),R.cancelable&&R.preventDefault()):(h=null,H())},Re=R=>{let{x:U,y:V}=ke(R);if(te=U,ie=V,y==="pencil"&&F){let q=F.points[F.points.length-1];(!q||Math.hypot(U-q.x,V-q.y)>=2)&&(F.points.push({x:U,y:V}),H()),R.cancelable&&R.preventDefault();return}if(I&&h){let q=g.find(G=>G.id===h);q&&(q.x=A+(U-L),q.y=B+(V-T),H()),R.cancelable&&R.preventDefault();return}if(z&&h&&r){let q=g.find(G=>G.id===h);if(q){let G=A+N/2,K=B+se/2;if(r==="scale"){let X=Math.hypot(U-G,V-K),ae=Math.max(20,Math.hypot(L-G,T-K)),Ce=X/ae,me=Math.max(28,Math.round(N*Ce)),we=Math.max(28,Math.round(se*Ce));q.x=G-me/2,q.y=K-we/2,q.width=me,q.height=we,M&&(q.fontSize=Math.max(14,Math.round(M*Ce)))}else if(r==="rotate"){let X=Math.atan2(V-K,U-G),ae=Math.atan2(T-K,L-G);q.rotation=D+(X-ae)}H()}R.cancelable&&R.preventDefault()}},nt=()=>{let R=Math.hypot(ee-te,ce-ie);if(h&&!z&&!F&&R<8){let U=g.find(V=>V.id===h);U&&(U.type==="location"||U.type==="clock")&&($(),U.cardStyle=U.cardStyle==="white"?"dark":"white",H())}y==="pencil"&&F&&(F=null),(I||z)&&$(),I=!1,z=!1,r=null};j.addEventListener("mousedown",Ee),window.addEventListener("mousemove",Re),window.addEventListener("mouseup",nt),j.addEventListener("touchstart",Ee,{passive:!1}),window.addEventListener("touchmove",Re,{passive:!1}),window.addEventListener("touchend",nt,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(R=>{R.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(U=>U.classList.remove("active")),R.classList.add("active"),m=R.getAttribute("data-color")||"#10b981",h){let U=g.find(V=>V.id===h);U&&($(),U.color=m,H())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(R=>{R.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(U=>U.classList.remove("active")),R.classList.add("active"),d=Number(R.getAttribute("data-width"))||7,h){let U=g.find(V=>V.id===h);if(U){$();let V=Math.max(1,Math.sqrt(Math.max(j.width,j.height)/720));U.strokeWidth=Math.round(d*V),H()}}})}),re.addEventListener("click",()=>{if(h){$();let R=g.findIndex(U=>U.id===h);R!==-1&&g.splice(R,1),h=null,H()}}),window.addEventListener("keydown",R=>{if((R.key==="Delete"||R.key==="Backspace")&&h){let U=document.activeElement;if(U===ye||U===W)return;$();let V=g.findIndex(q=>q.id===h);V!==-1&&g.splice(V,1),h=null,H()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(R=>{R.addEventListener("click",async()=>{let U=R.getAttribute("data-tool");if(U==="emoji"){ve.style.display=ve.style.display==="none"?"block":"none";return}if(ve.style.display="none",U==="pencil"){y=y==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(K=>K.classList.remove("active")),y==="pencil"&&R.classList.add("active");return}y="none",i.querySelectorAll(".wa-tool-pill").forEach(K=>K.classList.remove("active"));let V=Math.max(1,Math.max(j.width,j.height)/750),q=j.width/2,G=j.height/2;if(U==="arrow"){$();let K=Math.round(180*V),X=Math.round(50*V),ae={id:`arrow_${Date.now()}`,type:"arrow",x:q-K/2,y:G-X/2,width:K,height:X,rotation:0,color:m,strokeWidth:Math.round(d*V)};g.push(ae),h=ae.id,H()}else if(U==="rect"){$();let K=Math.round(180*V),X={id:`rect_${Date.now()}`,type:"rect",x:q-K/2,y:G-K/2,width:K,height:K,rotation:0,color:m,strokeWidth:Math.round(d*V)};g.push(X),h=X.id,H()}else if(U==="circle"){$();let K=Math.round(180*V),X={id:`circle_${Date.now()}`,type:"circle",x:q-K/2,y:G-K/2,width:K,height:K,rotation:0,color:m,strokeWidth:Math.round(d*V)};g.push(X),h=X.id,H()}else if(U==="text"){let K=await Xe("Escriba el texto para la foto:","Texto corporativo");if(K){$();let X=Math.round(38*V),ae=Math.round(Math.max(200,K.length*24)*V),Ce=Math.round(60*V),me={id:`text_${Date.now()}`,type:"text",text:K,x:q-ae/2,y:G-Ce/2,width:ae,height:Ce,rotation:0,color:m,fontSize:X};g.push(me),h=me.id,H()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(R=>{R.addEventListener("click",()=>{let U=R.getAttribute("data-emoji")||"\u2B50";ve.style.display="none",$();let V=Math.max(1,Math.max(j.width,j.height)/750),q=Math.round(100*V),G={id:`emoji_${Date.now()}`,type:"emoji",text:U,x:j.width/2-q/2,y:j.height/2-q/2,width:q,height:q,rotation:0,color:m,fontSize:Math.round(64*V)};g.push(G),h=G.id,H()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let R=await Xe("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";$();let U=Math.max(1,Math.sqrt(Math.max(j.width,j.height)/720)),V=Math.round(18*U);w.font=`bold ${V}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let q=w.measureText(R),G=Math.round(q.width+68*U),K=Math.round(48*U),X={id:`loc_${Date.now()}`,type:"location",text:R,x:j.width/2-G/2,y:j.height/2-K/2,width:G,height:K,rotation:0,color:m==="#ffffff"?"#ef4444":m,fontSize:V,cardStyle:"white"};g.push(X),h=X.id,H()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let R=new Date,U=`${String(R.getHours()).padStart(2,"0")}:${String(R.getMinutes()).padStart(2,"0")}`;$();let V=Math.max(1,Math.sqrt(Math.max(j.width,j.height)/720)),q=Math.round(22*V);w.font=`bold ${q}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let G=w.measureText(U),K=Math.round(G.width+68*V),X=Math.round(48*V),ae={id:`clock_${Date.now()}`,type:"clock",text:U,x:j.width/2-K/2,y:j.height/2-X/2,width:K,height:X,rotation:0,color:m==="#ffffff"?"#38bdf8":m,fontSize:q,cardStyle:"dark"};g.push(ae),h=ae.id,H()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{c=(c+90)%360,_()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(x.length>0){let R=x.pop();g.length=0,g.push(...R.objects),b.length=0,b.push(...R.strokes),h=null,H()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Je(),o&&o()});let xt=()=>{h=null,H();let R=j.toDataURL("image/jpeg",.9),U=ye.value.trim(),V=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Je(),n({dataUrl:R,filename:V,caption:U})};i.querySelector("#wa-btn-send")?.addEventListener("click",xt),ye.addEventListener("keydown",R=>{R.key==="Enter"&&(R.preventDefault(),xt())});function Je(){j.removeEventListener("mousedown",Ee),window.removeEventListener("mousemove",Re),window.removeEventListener("mouseup",nt),j.removeEventListener("touchstart",Ee),window.removeEventListener("touchmove",Re),window.removeEventListener("touchend",nt),i.remove()}_(),window.addEventListener("resize",_,{once:!0}),ye.focus()}}function Se(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var go=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Wn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${v("bot",20)}</span>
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
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",T=>{T.target===n&&o()});let i="config",a=null,s=!1,u=0,c=[],m=[],d="",y=null,g=()=>{n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.classList.toggle("active",T.dataset.tab===i)})},b=async()=>{let T=await t("/api/bot/settings");a=T.settings,s=!!T.aiConfigured,u=Number(T.tokensUsedToday||0);let A=n.querySelector("#bot-studio-subtitle");A&&(A.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${u.toLocaleString()}`);let B=n.querySelector("#bot-studio-badges");B&&(B.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},x=async()=>{a||await b();let T=a,A=T.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},B=n.querySelector("#bot-studio-body");B.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${T.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${T.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${Se(T.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(T.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(T.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(T.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(N=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${N}" ${(T.channels||[]).includes(N)?"checked":""} /> ${N.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Se(T.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${go.map(N=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${N.id}" ${(A.days||[]).includes(N.id)?"checked":""} /> ${N.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${Se(A.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${Se(A.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${Se(A.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Se(T.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Se((T.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,B.querySelector("#bot-config-form")?.addEventListener("submit",async N=>{N.preventDefault();let se=Array.from(B.querySelectorAll('input[name="bot-channels"]:checked')).map(ce=>ce.value),M=Array.from(B.querySelectorAll('input[name="bot-days"]:checked')).map(ce=>Number(ce.value)),D={enabled:B.querySelector("#bot-enabled").checked,aiEnabled:B.querySelector("#bot-ai-enabled").checked,botName:B.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(B.querySelector("#bot-pause-min").value||30),debounceMs:Number(B.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(B.querySelector("#bot-rate-limit").value||20),channels:se,personaPrompt:B.querySelector("#bot-persona").value,outOfHoursMessage:B.querySelector("#bot-ooh-msg").value,handoffKeywords:B.querySelector("#bot-handoff-kw").value.split(",").map(ce=>ce.trim()).filter(Boolean),businessHours:{days:M,start:B.querySelector("#bot-bh-start").value||"08:00",end:B.querySelector("#bot-bh-end").value||"20:00",timezone:B.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:A.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(D)})).settings;let ee=B.querySelector("#bot-config-msg");ee&&(ee.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},h=async()=>{c=(await t("/api/bot/kb/articles")).articles||[];let A=n.querySelector("#bot-studio-body");A.innerHTML=`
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
          ${c.map(B=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Se(B.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Se(B.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${B.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Se(B.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,A.querySelector("#kb-new-form")?.addEventListener("submit",async B=>{B.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:A.querySelector("#kb-new-title").value,category:A.querySelector("#kb-new-category").value,content:A.querySelector("#kb-new-content").value,keywords:A.querySelector("#kb-new-keywords").value})}),await h()}),A.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let B=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${B.articles} art\xEDculos, ${B.chunks} fragmentos.`)}),A.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let B=A.querySelector("#kb-search-input").value.trim();if(!B)return;let N=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:B})}),se=A.querySelector("#kb-search-results");se.style.display="block",se.innerHTML=(N.hits||[]).length?N.hits.map(M=>`<div style="margin-bottom:0.4rem;"><strong>${Se(M.title)}</strong> (${M.score}): ${Se(M.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),A.querySelectorAll(".btn-kb-del").forEach(B=>{B.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${B.dataset.id}`,{method:"DELETE"}),await h()})})},I=async()=>{let[T,A]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),B=T.claims||[],N=A.tickets||[],se=n.querySelector("#bot-studio-body");se.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${B.length})</h4>
          ${B.length===0?`<div class="bot-empty-state">${v("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${B.map(M=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${M.id} \xB7 ${Se(M.customer_name)}</strong> (${Se(String(M.method||"").toUpperCase())}) \u2014 <strong>${Number(M.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Se(M.operation_code||"-")} \xB7 Estado: <strong>${Se(M.status)}</strong></div>
                      </div>
                      ${M.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${M.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${M.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Se(M.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${N.length})</h4>
          ${N.length===0?`<div class="bot-empty-state">${v("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${N.map(M=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${M.id} \xB7 ${Se(M.subject)}</strong> (${Se(M.customer_name)})
                        <div class="bot-studio-subtitle">${Se(M.category)} \xB7 Estado: <strong>${Se(M.status)}</strong></div>
                      </div>
                      ${M.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${M.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,se.querySelectorAll(".btn-claim-act").forEach(M=>{M.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${M.dataset.id}`,{method:"PUT",body:JSON.stringify({status:M.dataset.status})}),await I()})}),se.querySelectorAll(".btn-ticket-resolve").forEach(M=>{M.addEventListener("click",async()=>{await t(`/api/bot/tickets/${M.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await I()})})},z=()=>{let T=n.querySelector("#bot-studio-body");T.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${m.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':m.map(A=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${A.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Se(A.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,T.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{m=[],d="",y=null,z()}),T.querySelector("#sim-form")?.addEventListener("submit",async A=>{A.preventDefault();let B=T.querySelector("#sim-input"),N=T.querySelector("#sim-phone").value.trim(),se=B.value.trim();if(!se)return;B.value="";let M=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:se,phone:N,customerId:y,pendingFlow:d,history:m})});m.push({senderType:"contact",body:se});let D=M.decision||{},F=D.handoff?`[Traspaso a humano: ${D.reason||""}]`:D.text||"(sin respuesta)";m.push({senderType:"bot",body:F}),d=M.nextPendingFlow||"",y=M.nextCustomerId??y,z();let ee=n.querySelector("#sim-trace");ee&&(ee.textContent=`Ruta: ${D.path} \xB7 Intenci\xF3n: ${D.intent} \xB7 Herramientas: ${(D.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${D.tokens||0} \xB7 Latencia: ${M.latencyMs}ms`)})},r=async()=>{let A=(await t("/api/bot/runs?limit=30")).runs||[],B=n.querySelector("#bot-studio-body");B.innerHTML=A.length?`<div style="display:grid;gap:0.5rem;">${A.map(N=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${N.conversation_id??"-"} \xB7 ${Se(N.path)} (${Se(N.intent)})</strong>
                <span class="bot-studio-subtitle">${N.tokens||0} tok \xB7 ${N.latency_ms||0}ms</span>
              </div>
              ${N.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Se(N.reply_text.slice(0,180))}</div>`:""}
              ${N.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Se(N.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${v("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},L=async T=>{i=T,g(),T==="config"?await x():T==="kb"?await h():T==="ops"?await I():T==="sim"?z():await r()};n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.addEventListener("click",()=>{L(T.dataset.tab)})}),await b(),await L("config")}function Z(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function he(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function Vn(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(x,h)=>{let I=a.filter(r=>r.platform===x),z=[`<option value="">\u2014 Seleccionar cuenta ${x} \u2014</option>`,...I.map(r=>`<option value="${Z(r.id)}" ${r.id===h?"selected":""}>${Z(r.display_name||r.name||r.phone_number||r.username||r.id)} (${Z(r.status||"active")})</option>`)];return h&&!I.some(r=>r.id===h)&&z.push(`<option value="${Z(h)}" selected>${Z(h)}</option>`),z.join("")},u=t.octuvia_whatsapp_account_id||"",c=t.octuvia_facebook_account_id||"",m=t.octuvia_instagram_account_id||"",d=a.filter(x=>x.platform==="whatsapp"),y=a.find(x=>x.id===c),g=a.find(x=>x.id===m),b=d.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${d.map(x=>{let h=x.id===u,I=x.display_name||x.name||x.phone_number||x.id,z=x.phone_number&&x.phone_number!==I?x.phone_number:"",r=x.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${h?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${r?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Z(I)}</span>
                    ${h?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${Z(z||x.id)}${x.quality_rating?` \xB7 ${Z(x.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${Z(x.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${Z(x.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${d.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${u||d.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${d.length>1?`${d.length} l\xEDneas`:u||d.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${b}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",u)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(u)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${Z(y?.display_name||y?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${c?"on":"off"}">
              <span class="status-dot"></span>
              <span>${c?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${s("facebook",c)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(c)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${Z(g?.username||g?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${m?"on":"off"}">
              <span class="status-dot"></span>
              <span>${m?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${s("instagram",m)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${Z(m)}" ${n} />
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
  `}function Gn(t){let e=document.getElementById("octuvia-status-feedback"),n=(d,y="info")=>{e&&(e.textContent=d,e.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(d,y)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let d=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(d),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${d}`,"info")}});let o=(d,y)=>{let g=document.getElementById(d),b=document.getElementById(y);g?.addEventListener("change",()=>{b&&g.value&&(b.value=g.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(d,y)=>document.getElementById(y)?.value?.trim()||document.getElementById(d)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let d={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await he("/api/octuvia/config",{method:"PUT",body:JSON.stringify(d)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(d){n(`Error guardando Octuvia: ${d.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let d=await he("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${d.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(d){n(`Error de conexi\xF3n: ${d.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let d=await he("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${d.accounts?.length||0} cuentas, ${d.syncedConversations||0} conversaciones, ${d.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(d){n(`Error al sincronizar: ${d.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let d=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let y=await he("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:d,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${y.id||"ok"}) en ${d}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(d){n(`Error registrando webhook: ${d.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let y=(await he("/api/octuvia/webhook-endpoints"))?.data||[],g=y.find(b=>String(b.url||"").includes(window.location.host))||y[0];if(!g?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await he(`/api/octuvia/webhook-endpoints/${encodeURIComponent(g.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${g.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(d){n(`Error probando webhook: ${d.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(d=>{d.addEventListener("click",async()=>{let y=d.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${y}...`);let g=y==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,b=await he("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:y,...g?{onboarding:g}:{}})});b?.url?(window.open(b.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${y} (${b.id||""}).`,"success")):n(`Connect link creado (${b.id||"ok"}).`,"success")}catch(g){n(`Error creando connect link: ${g.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(d=>{d.addEventListener("click",async()=>{let y=d.dataset.channel||"",g=y==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):y==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${y||"Octuvia"}...`);let b=await he("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...g?{accountId:g}:{}})});n(`Sincronizado (${y}): ${b.syncedConversations||0} conversaciones, ${b.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(b){n(`Error sincronizando ${y}: ${b.message}`,"error")}})});let a=async d=>{if(!d){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await he(`/api/octuvia/accounts/${encodeURIComponent(d)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(y){n(`Error al reconectar: ${y.message}`,"error")}},s=async d=>{if(!d){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let y=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),g=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),b=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(y||g)&&await he(`/api/octuvia/accounts/${encodeURIComponent(d)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...y?{about:y}:{},...g?{description:g}:{}})}),b&&await he(`/api/octuvia/accounts/${encodeURIComponent(d)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:b})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(x){n(`Error actualizando perfil WA: ${x.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let d=window.prompt("WhatsApp Business Account ID (waba_id):");if(!d)return;let y=window.prompt("Phone Number ID (phone_number_id):");if(!y)return;let g=window.prompt("System User Access Token (access_token):");if(!g)return;let b=window.prompt("Meta App Secret (app_secret):");if(!b)return;let x=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await he("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:d,phone_number_id:y,access_token:g,app_secret:b,name:x})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(h){n(`Error conectando credenciales: ${h.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(d=>{d.addEventListener("click",()=>{a(d.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(d=>{d.addEventListener("click",()=>{s(d.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Ft()});let u=document.getElementById("vps-storage-feedback"),c=(d,y="info")=>{u&&(u.textContent=d,u.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(d,y)},m=async()=>{if(document.getElementById("vps-media-storage-card"))try{let d=await he("/api/media/storage/stats"),y=d?.stats,g=d?.settings;if(y){let b=document.getElementById("vps-storage-summary-pill");b&&(b.innerHTML=`<span class="status-dot"></span><span>${y.totalFiles} archivos \xB7 ${y.totalMB} MB en VPS</span>`);let x=T=>T?`${T.count} (${T.mb} MB)`:"0 (0 MB)",h=document.getElementById("vps-stat-image"),I=document.getElementById("vps-stat-video"),z=document.getElementById("vps-stat-audio"),r=document.getElementById("vps-stat-document"),L=document.getElementById("vps-stat-other");if(h&&(h.textContent=x(y.byType?.image)),I&&(I.textContent=x(y.byType?.video)),z&&(z.textContent=x(y.byType?.audio)),r&&(r.textContent=x(y.byType?.document)),L){let T=y.byType?.sticker||{count:0,mb:0},A=y.byType?.other||{count:0,mb:0};L.textContent=`${T.count+A.count} (${Number((T.mb+A.mb).toFixed(2))} MB)`}}if(g){let b=document.getElementById("vps-media-enabled"),x=document.getElementById("vps-media-compress"),h=document.getElementById("vps-media-public-url"),I=document.getElementById("vps-auto-cleanup-enabled"),z=document.getElementById("vps-auto-cleanup-days");b&&(b.checked=g.vpsStorageEnabled!==!1),x&&(x.checked=g.compressEnabled!==!1),h&&(h.value=g.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),I&&(I.checked=!!g.autoCleanupEnabled),z&&g.autoCleanupDays&&(z.value=String(g.autoCleanupDays));let r=new Set(g.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(L=>{let T=L;T.checked=r.has(T.value)})}}catch{let d=document.getElementById("vps-storage-summary-pill");d&&(d.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};m(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{c("Guardando ajustes de almacenamiento VPS...");let d=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(g=>{let b=g;b.checked&&d.push(b.value)});let y={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:d};await he("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(y)}),c("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await m()}catch(d){c(`Error guardando ajustes VPS: ${d.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let d=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),y=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(b=>{let x=b;x.checked&&y.push(x.value)}),y.length===0){c("Selecciona al menos un tipo de archivo para limpiar.","error");return}let g=d===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${d} d\xEDas`;if(window.confirm(`\xBFEliminar ${g} (${y.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{c("Eliminando archivos antiguos del VPS...");let b=await he("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:d,types:y})});c(`Limpieza completada: ${b.deletedFiles||0} archivo(s) eliminado(s), ${b.freedMB||0} MB liberados.`,"success"),await m()}catch(b){c(`Error en limpieza manual: ${b.message}`,"error")}})}function Ut(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.className="apple-modal-overlay",o.innerHTML=`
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
  `,document.body.appendChild(o),o.querySelector("#btn-oct-loc-gps")?.addEventListener("click",()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition(u=>{let c=o.querySelector("#oct-loc-lat"),m=o.querySelector("#oct-loc-lng");c&&(c.value=u.coords.latitude.toFixed(6)),m&&(m.value=u.coords.longitude.toFixed(6))})});let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",u=>{u.target===o&&a()});let s=async()=>{let u=o.querySelector("#oct-tpl-select");if(u)try{let c=await he("/api/octuvia/config"),m=t.octuvia_account_id||c?.config?.whatsappAccountId||"";if(!m){u.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let y=(await he(`/api/octuvia/accounts/${encodeURIComponent(m)}/templates`))?.data||[];if(!y.length){u.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}u.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+y.map(g=>`<option value="${Z(g.id)}" data-name="${Z(g.name)}" data-lang="${Z(g.language)}">${Z(g.name)} (${Z(g.language)} \xB7 ${Z(g.status||"")})</option>`).join("")}catch{u.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.addEventListener("click",()=>{i=u.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(c=>{c.classList.toggle("is-active",c===u)}),["interactive","template","location","contacts"].forEach(c=>{let m=o.querySelector(`#oct-rich-pane-${c}`);m&&(m.style.display=c===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let u=o.querySelector("#oct-rich-error");u.textContent="";try{let c={};if(i==="interactive"){let m=o.querySelector("#oct-int-type").value,d=o.querySelector("#oct-int-body").value.trim(),g=o.querySelector("#oct-int-items").value.split(`
`).map(b=>b.trim()).filter(Boolean).map((b,x)=>{let[h,I]=b.split("|").map(z=>z.trim());return{title:h||`Opci\xF3n ${x+1}`,val:I||`OPT_${x+1}`}});if(c.message_type="interactive",c.body=d,m==="quick_replies")c.interactive={type:"quick_replies",body:d||"Elige una opci\xF3n:",quick_replies:g.map(b=>({title:b.title.slice(0,20),payload:b.val}))};else if(m==="button_template")c.interactive={type:"button_template",body:d||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>/^https?:\/\//i.test(b.val)?{type:"web_url",title:b.title.slice(0,20),url:b.val}:{type:"postback",title:b.title.slice(0,20),payload:b.val})};else if(m==="generic_template")c.interactive={type:"generic_template",cards:g.slice(0,10).map(b=>({title:b.title,subtitle:d||void 0,buttons:[/^https?:\/\//i.test(b.val)?{type:"web_url",title:"Abrir",url:b.val}:{type:"postback",title:"Seleccionar",payload:b.val}]}))};else if(m==="cta_url"){let b=g[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};c.interactive={type:"cta_url",body:d||"Visita el enlace:",display_text:b.title,url:b.val}}else m==="list"?c.interactive={type:"list",body:d||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:g.slice(0,10).map(b=>({id:b.val,title:b.title.slice(0,24)}))}]}:c.interactive={type:"buttons",body:d||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>({id:b.val,title:b.title.slice(0,20)}))}}else if(i==="template"){let m=o.querySelector("#oct-tpl-select").value,d=o.querySelector("#oct-tpl-name").value.trim(),y=o.querySelector("#oct-tpl-lang").value.trim()||"es",g=o.querySelector("#oct-tpl-params").value.split(`
`).map(b=>b.trim()).filter(Boolean);if(!m&&!d){u.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}c.message_type="template",c.template=m?{id:m,body_parameters:g}:{name:d,language:y,body_parameters:g}}else if(i==="location"){let m=Number(o.querySelector("#oct-loc-lat").value),d=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(m)||!Number.isFinite(d)){u.textContent="Ingresa latitud y longitud v\xE1lidas.";return}c.message_type="location",c.location={latitude:m,longitude:d,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let m=o.querySelector("#oct-ctc-name").value.trim(),d=o.querySelector("#oct-ctc-phone").value.trim();if(!m||!d){u.textContent="Nombre y tel\xE9fono son obligatorios.";return}let y=o.querySelector("#oct-ctc-email").value.trim(),g=o.querySelector("#oct-ctc-org").value.trim();c.message_type="contacts",c.contacts=[{name:{formatted_name:m,first_name:m.split(" ")[0]},phones:[{phone:d,type:"WORK"}],...y?{emails:[{email:y,type:"WORK"}]}:{},...g?{org:{company:g}}:{}}]}await he(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(c)}),a(),await e()}catch(c){u.textContent=c.message||"Error al enviar mensaje"}})}function Ft(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async o=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(o==="comments"){let a=(await he("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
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
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let u=s.dataset.id,c=s.dataset.act;try{if(c==="reply"||c==="private"){let m=window.prompt(c==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!m)return;await he(`/api/octuvia/comments/${encodeURIComponent(u)}/${c==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:m})})}else c==="delete"?await he(`/api/octuvia/comments/${encodeURIComponent(u)}`,{method:"DELETE"}):await he(`/api/octuvia/comments/${encodeURIComponent(u)}/${c}`,{method:"POST"});n("comments")}catch(m){window.alert(m.message)}})})}else if(o==="mentions"){let a=(await he("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Z(s.author?.username||s.author?.name||s.id)}</strong> (${Z(s.platform||"")})
                  <p style="margin:0.35rem 0;">${Z(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${Z(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let u=s.dataset.id,c=window.prompt("Respuesta a la menci\xF3n:");c&&await he(`/api/octuvia/mentions/${encodeURIComponent(u)}/replies`,{method:"POST",body:JSON.stringify({text:c})}).catch(m=>window.alert(m.message))})})}else if(o==="leads"){let a=(await he("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${Z(s.id)}</strong> \xB7 Form: ${Z(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${Z(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await he("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Z(s.event_name||s.id)}</strong> \u2014 Estado: ${Z(s.status||"")} \xB7 Valor: ${Z(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await he("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${Z(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${Z(s.platform||"")} \xB7 ${Z(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await he("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${Z(s.method||"")} ${Z(s.path||"")}</strong> \xB7 HTTP ${Z(s.status_code||s.status||"")} \xB7 <code>${Z(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${Z(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function Jn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Kn(t,e=.992){return t/1e3*e/(1-e)}function Xn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Yn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function Qn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,u=0,c=!1,m=!1,d=(g=!0)=>{e.style.transition=g?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",g=>{if(window.innerWidth>960||g.touches.length!==1)return;let b=g.touches[0];b.clientX>34||(n=!0,c=!1,m=!1,o=b.clientX,i=b.clientY,a=o,s=performance.now(),u=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",g=>{if(!n||g.touches.length!==1)return;let b=g.touches[0],x=b.clientX-o,h=b.clientY-i;if(!c){if(Math.abs(h)>Math.abs(x)&&Math.abs(h)>10){n=!1,d(!1);return}if(x>10&&Math.abs(x)>Math.abs(h)*1.2)c=!0,e.classList.add("is-edge-dragging");else return}let I=performance.now(),z=Math.max(1,I-s);u=(b.clientX-a)/z*1e3,a=b.clientX,s=I;let r=Math.max(0,x),L=Math.max(280,e.clientWidth||window.innerWidth),T=r>L*.85?L*.85+Jn(r-L*.85,L):r;!m&&T>L*.28&&(m=!0,Xn()),e.style.transform=`translate3d(${T}px, 0, 0)`},{passive:!0});let y=()=>{if(!n)return;if(n=!1,!c){d(!1);return}let g=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+Kn(u,.99)>g*.34||u>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${g}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{d(!1),t()},210)):d(!0)};e.addEventListener("touchend",y,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,d(!0)},{passive:!0})}function Zn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",c=>{if(c.touches.length!==1)return;let m=e.getBoundingClientRect(),d=c.touches[0];d.clientY-m.top>72||(n=!0,o=d.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",c=>{if(!n||c.touches.length!==1)return;let m=c.touches[0],d=m.clientY-o,y=performance.now(),g=Math.max(1,y-a);s=(m.clientY-i)/g*1e3,i=m.clientY,a=y;let b=Math.max(240,e.clientHeight||400),x=d<0?Jn(d,b,.25):d;e.style.transform=`translate3d(0, ${x}px, 0)`},{passive:!0});let u=()=>{if(!n)return;n=!1,i-o+Kn(s,.99)>110||s>540?(Xn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",u,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function dn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function ea(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ta(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Wt(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function un(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var yo=1,bo=1,pt="emoji",Tt="keyvalue",yn="favorites",fo="tokens",ia="tokens",ho="unicode",sa="count",vo="group",wo="order",ra="group-order",pn="eTag",Jt="url",na="skinTone",St="readonly",bn="readwrite",ca="skinUnicodes",xo="skinUnicodes",ko="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Eo="en";function To(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function aa(t){return To(t,e=>e.unicode)}function So(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[u,c]]of Object.entries(i))a.createIndex(s,u,{multiEntry:c});return a}e(Tt),e(pt,ho,{[ia]:[fo,!0],[ra]:[[vo,wo]],[ca]:[xo,!0]}),e(yn,void 0,{[sa]:[""]})}var mn={},Gt={},Kt={};function la(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function $o(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,yo);mn[t]=i,i.onupgradeneeded=a=>{a.oldVersion<bo&&So(i.result)},la(n,o,i)});return e.onclose=()=>fn(t),e}function Lo(t){return Gt[t]||(Gt[t]=$o(t)),Gt[t]}function et(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),u=typeof e=="string"?s.objectStore(e):e.map(m=>s.objectStore(m)),c;o(u,s,m=>{c=m}),s.oncomplete=()=>i(c),s.onerror=()=>a(s.error)})}function fn(t){let e=mn[t],n=e&&e.result;if(n){n.close();let o=Kt[t];if(o)for(let i of o)i()}delete mn[t],delete Gt[t],delete Kt[t]}function Mo(t){return new Promise((e,n)=>{fn(t);let o=indexedDB.deleteDatabase(t);la(e,n,o)})}function Co(t,e){let n=Kt[t];n||(n=Kt[t]=[]),n.push(e)}var jo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function Et(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||jo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var _o=2;function da(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=_o)}function Io(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:u,tags:c,emoji:m,version:d})=>{let y=[...new Set(da([...(s||[]).map(Et).flat(),...(c||[]).map(Et).flat(),...Et(n),o]))].sort(),g={annotation:n,group:i,order:a,tags:c,tokens:y,unicode:m,version:d};if(o&&(g.emoticon=o),s&&(g.shortcodes=s),u){g.skinTones=[],g.skinUnicodes=[],g.skinVersions=[];for(let{tone:b,emoji:x,version:h}of u)g.skinTones.push(b),g.skinUnicodes.push(x),g.skinVersions.push(h)}return g})}function ua(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function ut(t,e,n){ua(t,"get",e,n)}function pa(t,e,n){ua(t,"getAll",e,n)}function hn(t){t.commit&&t.commit()}function Ao(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function ma(t,e){let n=Ao(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function Bo(t){return!await vn(t,Tt,Jt)}async function Ho(t,e,n){let[o,i]=await Promise.all([pn,Jt].map(a=>vn(t,Tt,a)));return o===n&&i===e}async function qo(t,e){return et(t,pt,St,(o,i,a)=>{let s,u=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=c=>{let m=c.target.result;for(let d of m)if(s=d.unicode,e(d))return a(d);if(m.length<50)return a();u()}};u()})}async function ga(t,e,n,o){{let i=Io(e);await et(t,[pt,Tt],bn,([a,s],u)=>{let c,m,d=0;function y(){++d===2&&g()}function g(){if(!(c===o&&m===n)){a.clear();for(let b of i)a.put(b);s.put(o,pn),s.put(n,Jt),hn(u)}}ut(s,pn,b=>{c=b,y()}),ut(s,Jt,b=>{m=b,y()})})}}async function Po(t,e){return et(t,pt,St,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);pa(n.index(ra),a,i)})}async function ya(t,e){let n=da(Et(e));return n.length?et(t,pt,St,(o,i,a)=>{let s=[],u=()=>{s.length===n.length&&c()},c=()=>{let m=ma(s,d=>d.unicode);a(m.sort((d,y)=>d.order<y.order?-1:1))};for(let m=0;m<n.length;m++){let d=n[m],y=m===n.length-1?IDBKeyRange.bound(d,d+"\uFFFF",!1,!0):IDBKeyRange.only(d);pa(o.index(ia),y,g=>{s.push(g),u()})}}):[]}async function Ro(t,e){let n=await ya(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await qo(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function Oo(t,e){return et(t,pt,St,(n,o,i)=>ut(n,e,a=>{if(a)return i(a);ut(n.index(ca),e,s=>i(s||null))}))}function vn(t,e,n){return et(t,e,St,(o,i,a)=>ut(o,n,a))}function No(t,e,n,o){return et(t,e,bn,(i,a)=>{i.put(o,n),hn(a)})}function zo(t,e){return et(t,yn,bn,(n,o)=>ut(n,e,i=>{n.put((i||0)+1,e),hn(o)}))}function Do(t,e,n){return n===0?[]:et(t,[yn,pt],St,([o,i],a,s)=>{let u=[];o.index(sa).openCursor(void 0,"prev").onsuccess=c=>{let m=c.target.result;if(!m)return s(u);function d(b){if(u.push(b),u.length===n)return s(u);m.continue()}let y=m.primaryKey,g=e.byName(y);if(g)return d(g);ut(i,y,b=>{if(b)return d(b);m.continue()})}})}var Vt="";function Uo(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let u=n;for(let m=0;m<s.length;m++){let d=s.charAt(m),y=u.get(d);y||(y=new Map,u.set(d,y)),u=y}let c=u.get(Vt);c||(c=[],u.set(Vt,c)),c.push(i)}}return(i,a)=>{let s=n;for(let m=0;m<i.length;m++){let d=i.charAt(m),y=s.get(d);if(y)s=y;else return[]}if(a)return s.get(Vt)||[];let u=[],c=[s];for(;c.length;){let d=[...c.shift().entries()].sort((y,g)=>y[0]<g[0]?-1:1);for(let[y,g]of d)y===Vt?u.push(...g):c.push(g)}return u}}var Fo=["name","url"];function Wo(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||Fo.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function oa(t){Wo(t);let e=(g,b)=>g.name.toLowerCase()<b.name.toLowerCase()?-1:1,n=t.sort(e),i=Uo(t,g=>{let b=new Set;if(g.shortcodes)for(let x of g.shortcodes)for(let h of Et(x))b.add(h);return b}),a=g=>i(g,!0),s=g=>i(g,!1),u=g=>{let b=Et(g),x=b.map((h,I)=>(I<b.length-1?a:s)(h));return ma(x,h=>h.name).sort(e)},c=new Map,m=new Map;for(let g of t){m.set(g.name.toLowerCase(),g);for(let b of g.shortcodes||[])c.set(b.toLowerCase(),g)}return{all:n,search:u,byShortcode:g=>c.get(g.toLowerCase()),byName:g=>m.get(g.toLowerCase())}}var Vo=typeof wrappedJSObject<"u";function _t(t){if(!t)return t;if(Vo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function ba(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Go=["annotation","emoji","group","order","version"];function Jo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Go.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function fa(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function Ko(t){let e=await fetch(t,{method:"HEAD"});fa(e,t);let n=e.headers.get("etag");return ba(n),n}async function gn(t){let e=await fetch(t);fa(e,t);let n=e.headers.get("etag");ba(n);let o=await e.json();return Jo(o),[n,o]}function Xo(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function Yo(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function ha(t){let e=JSON.stringify(t),n=Yo(e),o=await crypto.subtle.digest("SHA-1",n),i=Xo(o);return btoa(i)}async function Qo(t,e){let n,o=await Ko(e);if(!o){let i=await gn(e);o=i[0],n=i[1],o||(o=await ha(n))}await Ho(t,e,o)||(n||(n=(await gn(e))[1]),await ga(t,n,e,o))}async function Zo(t,e){let[n,o]=await gn(e);n||(n=await ha(o)),await ga(t,o,e,n)}async function ei(t,e){try{await Qo(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var It=class{constructor({dataSource:e=ko,locale:n=Eo,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=oa(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await Lo(this._dbName);Co(this._dbName,this._clear);let n=this.dataSource;await Bo(e)?await Zo(e,n):this._lazyUpdate=ei(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return un(e),await this.ready(),aa(await Po(this._db,e)).map(_t)}async getEmojiBySearchQuery(e){Wt(e),await this.ready();let n=this._custom.search(e),o=aa(await ya(this._db,e)).map(_t);return[...n,...o]}async getEmojiByShortcode(e){Wt(e),await this.ready();let n=this._custom.byShortcode(e);return n||_t(await Ro(this._db,e))}async getEmojiByUnicodeOrName(e){Wt(e),await this.ready();let n=this._custom.byName(e);return n||_t(await Oo(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await vn(this._db,Tt,na)||0}async setPreferredSkinTone(e){return un(e),await this.ready(),No(this._db,Tt,na,e)}async incrementFavoriteEmojiCount(e){return Wt(e),await this.ready(),zo(this._db,e)}async getTopFavoriteEmoji(e){return un(e),await this.ready(),(await Do(this._db,this._custom,e)).map(_t)}set customEmoji(e){this._custom=oa(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await fn(this._dbName)}async delete(){await this._shutdown(),await Mo(this._dbName)}};var Ln=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),wn=Ln.slice(1),ti=2,va=6,Ma=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function wa(t){return t.unicode.includes("\u200D")}var ni={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},ai=1e3,oi="\u{1F590}\uFE0F",ii=8,si=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Ca='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',ri=(t,e)=>t<e?-1:t>e?1:0,xa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Ca}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},ci=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function li(t){let e=xa(t,"#000"),n=xa(t,"#fff");return e&&n&&ci(e,n)}function di(){let t=Object.entries(ni);try{for(let[e,n]of t)if(li(e))return n}catch{}return t[0][1]}var xn,kn=()=>(xn||(xn=new Promise(t=>Ma(()=>t(di())))),xn),Mn=new Map,ui="\uFE0F",pi="\uD83C",mi="\u200D",gi=127995,yi=57339;function bi(t,e){if(e===0)return t;let n=t.indexOf(mi);return n!==-1?t.substring(0,n)+String.fromCodePoint(gi+e-1)+t.substring(n):(t.endsWith(ui)&&(t=t.substring(0,t.length-1)),t+pi+String.fromCodePoint(yi+e-1))}function Ze(t){t.preventDefault(),t.stopPropagation()}function En(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function ja(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function fi(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:u,category:c,annotation:m})=>({unicode:o,name:u,shortcodes:a,url:s,category:c,annotation:m,id:o||u,skins:i&&n(i)}))}var Yt=requestAnimationFrame,hi=typeof ResizeObserver=="function";function vi(t,e,n){let o;hi?(o=new ResizeObserver(n),o.observe(t)):Yt(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function ka(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var wi="\u{1F600}",Tn,mt;function Ea(t,e,n){let o=ka(e);if(!o){if(!mt){mt=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])mt.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(mt),mt.firstChild.nodeValue=t,ka(mt)}finally{mt.remove()}}return o}function xi(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof Tn>"u"&&(Tn=Ea(wi,e,e));let u=Ea(i.unicode,a,e)/1.8<Tn;Mn.set(i.unicode,u),u||(o=!1)}return o}function ki(t){return ja(t,e=>e)}function Ei(t){t&&(t.scrollTop=0)}function At(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function Ta(t){return""+t}function Ti(t){let e=document.createElement("template");return e.innerHTML=t,e}var Si=new WeakMap,$i=new WeakMap,Li=Symbol("un-keyed"),Mi="replaceChildren"in Element.prototype;function Ci(t,e){Mi?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function ji(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function _i(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=ji(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&Ci(o,t)}function Ii(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:u,attributeValuePost:c}}=n,m=t[a];if(i!==m)if(n.currentExpression=m,s)if(m===null)o.removeAttribute(s);else{let d=u+Ta(m)+c;o.setAttribute(s,d)}else{let d;Array.isArray(m)?_i(m,n):m instanceof Element?(d=m,o.replaceWith(d)):o.nodeValue=Ta(m),d&&(n.targetNode=d)}}}function Ai(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],u=0;for(let m=0,d=t.length;m<d;m++){let y=t[m];if(e+=y.slice(u),m===d-1)break;for(let r=0;r<y.length;r++)switch(y.charAt(r)){case"<":{y.charAt(r+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let g=s[s.length-1],b=At(a,g,()=>[]),x,h,I;if(o){let r=/(\S+)="?([^"=]*)$/.exec(y);x=r[1],h=r[2];let L=/^([^">]*)("?)/.exec(t[m+1]);I=L[1],e=e.slice(0,-1*r[0].length),u=L[0].length}else u=0;let z={attributeName:x,attributeValuePre:h,attributeValuePost:I,expressionIndex:m};b.push(z),!n&&!o&&(e+=" ")}return{template:Ti(e),elementsToBindings:a}}function Sa(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Bi(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Sa(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let u=e.get(++s);u&&Sa(u,a,n)}while(a=i.nextNode())}return n}function Hi(t){let{template:e,elementsToBindings:n}=At(Si,t,()=>Ai(t)),o=e.cloneNode(!0).content.firstElementChild,i=Bi(o,n);return function(s){return Ii(s,i),o}}function qi(t){let e=At($i,t,()=>new Map),n=Li;function o(a,...s){let u=At(e,a,()=>new Map);return At(u,n,()=>Hi(a))(s)}function i(a,s,u){return a.map((c,m)=>{let d=n;n=u(c);try{return s(c,m)}finally{n=d}})}return{map:i,html:o}}function Pi(t,e,n,o,i,a,s,u,c){let{labelWithSkin:m,titleForEmoji:d,unicodeWithSkin:y}=n,{html:g,map:b}=qi(e);function x(r,L,T){return b(r,(A,B)=>g`<button role="${L?"option":"menuitem"}" aria-selected="${L?B===e.activeSearchItem:null}" aria-label="${m(A,e.currentSkinTone)}" title="${d(A)}" class="${"emoji"+(L&&B===e.activeSearchItem?" active":"")+(A.unicode?"":" custom-emoji")}" id="${`${T}-${A.id}`}" style="${A.unicode?null:`--custom-emoji-background: url(${JSON.stringify(A.url)})`}">${A.unicode?y(A,e.currentSkinTone):""}</button>`,A=>`${T}-${A.id}`)}let I=g`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${b(e.skinTones,(r,L)=>g`<div id="skintone-${L}" class="emoji ${L===e.activeSkinTone?"active":""}" aria-selected="${L===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[L]}" aria-label="${e.i18n.skinTones[L]}">${r}</div>`,r=>r)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${b(e.groups,r=>g`<button role="tab" class="nav-button" aria-controls="tab-${r.id}" aria-label="${e.i18n.categories[r.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===r.id}" title="${e.i18n.categories[r.name]}" data-group-id="${r.id}"><div class="nav-emoji emoji">${r.emoji}</div></button>`,r=>r.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${b(e.currentEmojisWithCategories,(r,L)=>g`<div><div id="menu-label-${L}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:r.category?r.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${L!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(r.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${L}" id="${e.searchMode?"search-results":null}">${x(r.emojis,e.searchMode,"emo")}</div></div>`,r=>r.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${x(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,z=(r,L)=>{for(let T of t.querySelectorAll(`[${r}]`))L(T,T.getAttribute(r))};if(c){t.appendChild(I);for(let r of["click","focusout","input","keydown","keyup"])z(`data-on-${r}`,(L,T)=>{L.addEventListener(r,o[T])});z("data-ref",(r,L)=>{a[L]=r}),s.addEventListener("abort",()=>{t.removeChild(I)})}z("data-action",(r,L)=>{let T=u.get(L);T||u.set(L,T=new WeakSet),T.has(r)||(T.add(r),i[L](r))})}var Qt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Ri(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let m=[...i];i.clear();try{for(let d of m)d()}finally{a=!1,i.size&&(a=!0,Qt(s))}},u=new Proxy({},{get(m,d){if(n){let y=o.get(d);y||(y=new Set,o.set(d,y)),y.add(n)}return m[d]},set(m,d,y){if(m[d]!==y){m[d]=y;let g=o.get(d);if(g){for(let b of g)i.add(b);a||(a=!0,Qt(s))}}return!0}}),c=m=>{let d=()=>{let y=n;n=d;try{return m()}finally{n=y}};return d()};return t.addEventListener("abort",()=>{e=!0}),{state:u,createEffect:c}}function Sn(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var $a=new WeakMap;function Oi(t,e,n){{let o=t.closest(".tabpanel"),i=$a.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),$a.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var $n=[],{assign:Xt}=Object;function Ni(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=Ri(i),u=new Map;Xt(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Xt(a,e),Xt(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:ii,isRtl:!1,currentGroupIndex:0,groups:wn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let c=$=>{t.getElementById($).focus()},m=$=>t.getElementById(`emo-${$.id}`),d=($,_)=>{n.rootElement.dispatchEvent(new CustomEvent($,{detail:_,bubbles:!0,composed:!0}))},y=($,_)=>$.id===_.id,g=($,_)=>{let{category:H,emojis:J}=$,{category:ke,emojis:Le}=_;return H!==ke?!1:Sn(J,Le,y)},b=$=>{Sn(a.currentEmojis,$,y)||(a.currentEmojis=$)},x=$=>{a.searchMode!==$&&(a.searchMode=$)},h=$=>{Sn(a.currentEmojisWithCategories,$,g)||(a.currentEmojisWithCategories=$)},I=($,_)=>_&&$.skins&&$.skins[_]||$.unicode,L={labelWithSkin:($,_)=>ki([$.name||I($,_),$.annotation,...$.shortcodes||$n].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||$n).join(", "),unicodeWithSkin:I},T={onClickSkinToneButton:$e,onEmojiClick:O,onNavClick:le,onNavKeydown:ve,onSearchKeydown:w,onSkinToneOptionsClick:W,onSkinToneOptionsFocusOut:Xe,onSkinToneOptionsKeydown:_e,onSkinToneOptionsKeyup:Be,onSearchInput:Ge},A={calculateEmojiGridStyle:se,updateOnIntersection:M},B=!0;s(()=>{Pi(t,a,L,T,A,n,i,u,B),B=!1}),a.emojiVersion||kn().then($=>{$||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function $(){let _=!1,H=setTimeout(()=>{_=!0,a.message=a.i18n.loadingMessage},ai);try{await a.database.ready(),a.databaseLoaded=!0}catch(J){console.error(J),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(H),_&&(_=!1,a.message="")}}a.database&&$()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${va};`}),s(()=>{a.customEmoji&&a.database&&N()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Ln&&(a.groups=Ln):a.groups!==wn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=wn)}),s(()=>{async function $(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}$()}),s(()=>{a.skinTones=Array(va).fill().map(($,_)=>bi(a.skinToneEmoji,_))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function $(){let{database:_}=a,H=(await Promise.all(si.map(J=>_.getEmojiByUnicodeOrName(J)))).filter(Boolean);a.defaultFavoriteEmojis=H}a.databaseLoaded&&$()});function N(){let{customEmoji:$,database:_}=a,H=$||$n;_.customEmoji!==H&&(_.customEmoji=H)}s(()=>{async function $(){N();let{database:_,defaultFavoriteEmojis:H,numColumns:J}=a,ke=await _.getTopFavoriteEmoji(J),Le=await te(ja([...ke,...H],Ee=>Ee.unicode||Ee.name).slice(0,J));a.currentFavorites=Le}a.databaseLoaded&&a.defaultFavoriteEmojis&&$()});function se($){vi($,i,()=>{{let _=getComputedStyle(n.rootElement),H=parseInt(_.getPropertyValue("--num-columns"),10),J=_.getPropertyValue("direction")==="rtl";a.numColumns=H,a.isRtl=J}})}function M($){Oi($,i,_=>{for(let{target:H,isIntersecting:J}of _)H.classList.toggle("onscreen",J)})}s(()=>{async function $(){let{searchText:_,currentGroup:H,databaseLoaded:J,customEmoji:ke}=a;if(!J)a.currentEmojis=[],a.searchMode=!1;else if(_.length>=ti){let Le=await j(_);a.searchText===_&&(b(Le),x(!0))}else{let{id:Le}=H;if(Le!==-1||ke&&ke.length){let Ee=await ie(Le);a.currentGroup.id===Le&&(b(Ee),x(!1))}}}$()});let D=()=>{Yt(()=>Ei(n.tabpanelElement))};s(()=>{let{currentEmojis:$,emojiVersion:_}=a,H=$.filter(J=>J.unicode).filter(J=>wa(J)&&!Mn.has(J.unicode));if(!_&&H.length)b($),Yt(()=>F(H));else{let J=_?$:$.filter(ee);b(J),D()}});function F($){xi($,n.baselineEmoji,m)?D():a.currentEmojis=[...a.currentEmojis]}function ee($){return!$.unicode||!wa($)||Mn.get($.unicode)}async function ce($){let _=a.emojiVersion||await kn();return $.filter(({version:H})=>!H||H<=_)}async function te($){return fi($,a.emojiVersion||await kn())}async function ie($){let _=$===-1?a.customEmoji:await a.database.getEmojiByGroup($);return te(await ce(_))}async function j($){return te(await ce(await a.database.getEmojiBySearchQuery($)))}s(()=>{}),s(()=>{function $(){let{searchMode:H,currentEmojis:J}=a;if(H)return[{category:"",emojis:J}];let ke=new Map;for(let Le of J){let Ee=Le.category||"",Re=ke.get(Ee);Re||(Re=[],ke.set(Ee,Re)),Re.push(Le)}return[...ke.entries()].map(([Le,Ee])=>({category:Le,emojis:Ee})).sort((Le,Ee)=>a.customCategorySorting(Le.category,Ee.category))}let _=$();h(_)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:$}=a;Ma(()=>{a.searchText=($||"").trim(),a.activeSearchItem=-1})});function w($){if(!a.searchMode||!a.currentEmojis.length)return;let _=H=>{Ze($),a.activeSearchItem=En(H,a.activeSearchItem,a.currentEmojis)};switch($.key){case"ArrowDown":return _(!1);case"ArrowUp":return _(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return Ze($),re(a.currentEmojis[a.activeSearchItem].id)}}function le($){let{target:_}=$,H=_.closest(".nav-button");if(!H)return;let J=parseInt(H.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(ke=>ke.id===J)}function ve($){let{target:_,key:H}=$,J=ke=>{ke&&(Ze($),ke.focus())};switch(H){case"ArrowLeft":return J(_.previousElementSibling);case"ArrowRight":return J(_.nextElementSibling);case"Home":return J(_.parentElement.firstElementChild);case"End":return J(_.parentElement.lastElementChild)}}async function ye($){let _=await a.database.getEmojiByUnicodeOrName($),H=[...a.currentEmojis,...a.currentFavorites].find(ke=>ke.id===$),J=H.unicode&&I(H,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount($),{emoji:_,skinTone:a.currentSkinTone,...J&&{unicode:J},...H.name&&{name:H.name}}}async function re($){let _=ye($);d("emoji-click-sync",_),d("emoji-click",await _)}function O($){let{target:_}=$;if(!_.classList.contains("emoji"))return;Ze($);let H=_.id.substring(4);re(H)}function be($){a.currentSkinTone=$,a.skinTonePickerExpanded=!1,c("skintone-button"),d("skin-tone-change",{skinTone:$}),a.database.setPreferredSkinTone($)}function W($){let{target:{id:_}}=$,H=_&&_.match(/^skintone-(\d)/);if(!H)return;Ze($);let J=parseInt(H[1],10);be(J)}function $e($){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(Ze($),Yt(()=>c("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function _e($){if(!a.skinTonePickerExpanded)return;let _=async H=>{Ze($),a.activeSkinTone=H};switch($.key){case"ArrowUp":return _(En(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return _(En(!1,a.activeSkinTone,a.skinTones));case"Home":return _(0);case"End":return _(a.skinTones.length-1);case"Enter":return Ze($),be(a.activeSkinTone);case"Escape":return Ze($),a.skinTonePickerExpanded=!1,c("skintone-button")}}function Be($){if(a.skinTonePickerExpanded&&$.key===" ")return Ze($),be(a.activeSkinTone)}async function Xe($){let{relatedTarget:_}=$;(!_||_.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function Ge($){a.rawSearchText=$.target.value}return{$set($){Xt(a,$)},$destroy(){o.abort()}}}var zi="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Di="en",Ui={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Fi=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',_a=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Wi=`:host{--emoji-font-family:${Ca}}`,$t=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=Fi+Wi,this.shadowRoot.appendChild(n),this._ctx={locale:Di,dataSource:zi,skinToneEmoji:oi,customCategorySorting:ri,customEmoji:null,i18n:Ui,emojiVersion:null,...e};for(let o of _a)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){La(this),this._cmp||(this._cmp=Ni(this.shadowRoot,this._ctx))}disconnectedCallback(){La(this),Qt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new It({locale:e,dataSource:n}))}_dbFlush(){Qt(()=>this._dbCreate())}},Ia={};for(let t of _a)Ia[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties($t.prototype,Ia);function La(t){t instanceof $t||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",$t);var Aa={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Ba="omnichannel-floating-context-menu";function gt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ne(){document.getElementById(Ba)?.remove()}function Ha(t,e,n){Ne();let o=document.createElement("div");o.id=Ba,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,u=t,c=e;u+i.width>a-12&&(u=Math.max(12,a-i.width-12)),c+i.height>s-12&&(c=Math.max(12,s-i.height-12)),o.style.left=`${u}px`,o.style.top=`${c}px`,o.style.visibility="visible",o.addEventListener("click",y=>y.stopPropagation()),o.addEventListener("contextmenu",y=>y.preventDefault());let m=()=>{Ne(),document.removeEventListener("click",m),document.removeEventListener("scroll",m,!0),document.removeEventListener("keydown",d)},d=y=>{y.key==="Escape"&&m()};return setTimeout(()=>{document.addEventListener("click",m),document.addEventListener("scroll",m,!0),document.addEventListener("keydown",d)},0),o}function qa(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:u}=n,c=o.conversation_status==="closed",m=Number(o.unread_count||0)>0,d=new Set(Array.isArray(o.tags)?o.tags:[]),y=i.filter(h=>h.scope==="chat"||h.scope==="both"),g=a.length>0?a.map(h=>{let I=String(h.full_name||h.name||"Agente"),z=o.assigned_to_user_id===String(h.id)||o.assigned_to_name===I;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${z?"is-active":""}" data-uid="${gt(h.id)}" data-uname="${gt(I)}">
                <i class="${z?"ri-check-line":"ri-user-line"}"></i>
                <span>${gt(I)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',b=y.length>0?y.map(h=>{let I=d.has(h.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${I?"is-active":""}" data-tag="${gt(h.name)}">
                <span class="omni-ctx-tag-dot" style="background:${gt(h.color||"#3b82f6")};"></span>
                <span style="flex:1;">${gt(h.name)}</span>
                ${I?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',x=Ha(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${c?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${c?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${gt(o.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${g}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${m?"ri-mail-open-line":"ri-mail-unread-line"}"></i>
        <span>${m?"Marcar como le\xEDdo":"Marcar como no le\xEDdo"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="tags" role="menuitem">
          <i class="ri-price-tag-3-line"></i>
          <span>Etiquetar</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-tags" style="display:none;">
          ${b}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);x.querySelectorAll(".js-ctx-open-sub").forEach(h=>{h.addEventListener("click",I=>{I.stopPropagation();let z=h.dataset.sub;x.querySelectorAll(".omni-ctx-submenu").forEach(r=>{let L=r;L.id===`ctx-sub-${z}`?L.style.display=L.style.display==="flex"?"none":"flex":L.style.display="none"})})}),x.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{Ne();try{let h=c?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:h})}),C(h==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await u()}catch(h){C("Error",h.message,"danger")}}),x.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{Ne();try{let h=m?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(h,{method:"POST"}),C(m?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await u()}catch(h){C("Error",h.message,"danger")}}),x.querySelectorAll(".js-ctx-assign-agent").forEach(h=>{h.addEventListener("click",async()=>{let I=h.dataset.uid||"",z=h.dataset.uname||"";Ne();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:I,user_name:z})}),C(z?`Asignado a ${z}`:"Asignaci\xF3n removida",o.contact_name,"success"),await u()}catch(r){C("Error asignando chat",r.message,"danger")}})}),x.querySelectorAll(".js-ctx-toggle-tag").forEach(h=>{h.addEventListener("click",async()=>{let I=h.dataset.tag||"";if(I){d.has(I)?d.delete(I):d.add(I),Ne();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(d)})}),C("Etiquetas actualizadas",o.contact_name,"success"),await u()}catch(z){C("Error actualizando etiquetas",z.message,"danger")}}})}),x.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(Ne(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),C("Conversaci\xF3n eliminada",o.contact_name,"success"),await u()}catch(h){C("Error eliminando chat",h.message,"danger")}})}function Pa(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:u,onForward:c,onOpenNotesWithDraft:m}=n,d=Number(o.pinned_message_id||0)===Number(i.id),g=Ha(t,e,`
      <div class="omni-ctx-emoji-bar" role="group" aria-label="Reacciones r\xE1pidas">
        ${["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F525}","\u{1F64F}"].map(b=>`<button type="button" class="omni-ctx-emoji-btn js-ctx-msg-react" data-emoji="${b}" title="Reaccionar ${b}">${b}</button>`).join("")}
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
        <i class="${d?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${d?"Desfijar":"Fijar"}</span>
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
    `);g.querySelectorAll(".js-ctx-msg-react").forEach(b=>{b.addEventListener("click",async()=>{let x=b.dataset.emoji||"";if(Ne(),!!x)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:x})}),await s()}catch(h){C("Error al reaccionar",h.message,"danger")}})}),g.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{Ne(),u(i)}),g.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{Ne();let b=String(i.body||"").trim();if(!b){C("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(b),C("Copiado","Texto copiado al portapapeles.","success")}catch{C("No se pudo copiar",b,"info")}}),g.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{Ne(),c(i)}),g.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{Ne();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:d?null:i.id,body:d?"":i.body||"[Archivo adjunto]"})}),C(d?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(b){C("Error fijando mensaje",b.message,"danger")}}),g.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{Ne();let b=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(b){b.classList.toggle("is-selected-msg");let x=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;C(x>0?`${x} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),g.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{Ne();let b=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!b||!b.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${b.trim()}`})}),C("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),m("")}catch(x){C("Error guardando recordatorio",x.message,"danger")}}),g.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{Ne();let b=String(i.body||"").trim();m(b?`Ref. mensaje: "${b.slice(0,120)}"
`:"")})}var Ra={open:{label:"ABIERTO",color:"#3b82f6",glow:"rgba(59, 130, 246, 0.38)",bg:"rgba(59, 130, 246, 0.16)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",glow:"rgba(245, 158, 11, 0.36)",bg:"rgba(245, 158, 11, 0.16)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",glow:"rgba(139, 92, 246, 0.38)",bg:"rgba(139, 92, 246, 0.16)",step:2},resolved:{label:"RESUELTO",color:"#10b981",glow:"rgba(16, 185, 129, 0.36)",bg:"rgba(16, 185, 129, 0.16)",step:3},closed:{label:"CERRADO",color:"#64748b",glow:"rgba(100, 116, 139, 0.3)",bg:"rgba(100, 116, 139, 0.16)",step:3}},Oa={low:{label:"Baja",color:"#64748b",bg:"rgba(100,116,139,0.12)"},normal:{label:"Normal",color:"#2563eb",bg:"rgba(37,99,235,0.12)"},high:{label:"Alta",color:"#d97706",bg:"rgba(245,158,11,0.14)"},urgent:{label:"Urgente",color:"#dc2626",bg:"rgba(239,68,68,0.14)"}};function Bt(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function Na(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let u of i){let c=s?`${s} ${u}`:u;if(t.measureText(c).width>n&&s){if(a.push(s),s=u,a.length>=o-1)break}else s=c}if(s){let u=s;if(a.length===o-1)for(;t.measureText(u+"\u2026").width>n&&u.length>4;)u=u.slice(0,-1);a.push(u)}return a.slice(0,o)}function Zt(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=720,i.height=1280;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),u=Ra[s]||Ra.open,c=String(t.priority||"normal").toLowerCase(),m=Oa[c]||Oa.normal,d=t.code||`TKT-${String(t.id).padStart(4,"0")}`,y=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}),g=a.createLinearGradient(0,0,720,1280);g.addColorStop(0,"#07090f"),g.addColorStop(.5,"#0f1320"),g.addColorStop(1,"#090b12"),a.fillStyle=g,a.fillRect(0,0,720,1280);let b=a.createRadialGradient(720*.5,140,20,720*.5,140,420);b.addColorStop(0,u.glow),b.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=b,a.fillRect(0,0,720,620),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.62)",a.font='700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),720/2,74),a.fillStyle="#ffffff",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Actualizaci\xF3n de Ticket",720/2,114),a.textAlign="left";let x=44,h=152,I=632,z=1028;a.save(),a.shadowColor="rgba(0, 0, 0, 0.55)",a.shadowBlur=44,a.shadowOffsetY=18,Bt(a,x,h,I,z,36),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Bt(a,x,h,I,z,36),a.clip();let r=310,L=a.createLinearGradient(x,h,x+I,h+r);L.addColorStop(0,"#0f172a"),L.addColorStop(1,"#182235"),a.fillStyle=L,a.fillRect(x,h,I,r),a.fillStyle=u.color,a.fillRect(x,h,I,8),a.font='700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let T=a.measureText(u.label).width+44,A=720/2-T/2,B=h+42;Bt(a,A,B,T,40,20),a.fillStyle=u.bg,a.fill(),a.strokeStyle=u.color,a.lineWidth=1.8,a.stroke(),a.beginPath(),a.arc(A+18,B+20,5,0,Math.PI*2),a.fillStyle=u.color,a.fill(),a.fillStyle="#ffffff",a.fillText(u.label,A+30,B+25),a.textAlign="center",a.fillStyle="#ffffff",a.font='800 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${d}`,720/2,h+154),a.fillStyle="rgba(255,255,255,0.58)",a.font='500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(y,720/2,h+188);let N=["Recibido","En atenci\xF3n","Resuelto"],se=h+244,M=x+64,D=x+I-64,F=(D-M)/2;a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=4,a.beginPath(),a.moveTo(M,se),a.lineTo(D,se),a.stroke();let ee=M+F*Math.min(2,Math.max(0,u.step-1));a.strokeStyle=u.color,a.lineWidth=4.5,a.beginPath(),a.moveTo(M,se),a.lineTo(ee,se),a.stroke(),N.forEach((re,O)=>{let be=M+F*O,W=O+1<=u.step;a.beginPath(),a.arc(be,se,W?10:7,0,Math.PI*2),a.fillStyle=W?u.color:"#334155",a.fill(),W&&(a.strokeStyle="#ffffff",a.lineWidth=2.5,a.stroke()),a.fillStyle=W?"#ffffff":"rgba(255,255,255,0.48)",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=O===0?"left":O===2?"right":"center",a.fillText(re,be,se+30)}),a.textAlign="left";let ce=h+r+2;a.setLineDash([10,8]),a.strokeStyle="#e2e8f0",a.lineWidth=2.5,a.beginPath(),a.moveTo(x+26,ce),a.lineTo(x+I-26,ce),a.stroke(),a.setLineDash([]);let te=x+34,ie=I-68,j=ce+42;a.fillStyle="#64748b",a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",te,j),j+=32,a.fillStyle="#0f172a",a.font='700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Na(a,t.subject||"Soporte T\xE9cnico",ie,2).forEach(re=>{a.fillText(re,te,j),j+=36}),t.description&&(j+=4,a.fillStyle="#475569",a.font='400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Na(a,t.description,ie,3).forEach(O=>{a.fillText(O,te,j),j+=24})),j+=20;let le=(re,O,be,W,$e,_e,Be="#0f172a")=>{Bt(a,re,O,be,W,18),a.fillStyle="#f8fafc",a.fill(),a.strokeStyle="#e2e8f0",a.lineWidth=1.2,a.stroke(),a.fillStyle="#64748b",a.font='700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText($e.toUpperCase(),re+18,O+28),a.fillStyle=Be,a.font='700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(_e||"\u2014").slice(0,26),re+18,O+58)},ve=(ie-14)/2;le(te,j,ie,80,"Cliente",t.customerName||"Cliente"),j+=94,le(te,j,ve,80,"Categor\xEDa",t.category||"Soporte"),le(te+ve+14,j,ve,80,"Prioridad",m.label,m.color),j+=94,le(te,j,ie,80,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar");let ye=h+z-54;return Bt(a,te,ye-12,ie,44,14),a.fillStyle="#f1f5f9",a.fill(),a.textAlign="center",a.fillStyle="#475569",a.font='600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas ayuda adicional",720/2,ye+15),a.textAlign="left",a.restore(),a.fillStyle="#0d111c",a.beginPath(),a.arc(x,ce,18,0,Math.PI*2),a.arc(x+I,ce,18,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="rgba(255,255,255,0.45)",a.font='500 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`Ticket verificado \xB7 ${e}`,720/2,1236),a.textAlign="left",i.toDataURL("image/jpeg",.88)}function yt(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function ue(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Vi(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function Da(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,draftNote:s=""}=t,u=new Set(Array.isArray(e.tags)?e.tags:[]),c=i.filter(x=>x.scope==="chat"||x.scope==="both"),m=n?Vi(n):0,d=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',y=`
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <button
            type="button"
            id="btn-crm-rp-upload-avatar"
            class="crm-rp-avatar crm-rp-avatar-btn"
            style="background:${ue(e.avatar_color||"#2563eb")};"
            title="Cambiar foto del contacto"
            aria-label="Cambiar foto del contacto"
          >
            ${e.avatar_url?`<img src="${ue(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${ue((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
            <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
          </button>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${ue(n?.fullName||e.contact_name)}</strong>
              ${d}
            </div>
            <div class="crm-rp-sub">
              <i class="ri-phone-line"></i> ${ue(n?.phone||e.contact_handle||"--")}
            </div>
          </div>
        </div>

        <div class="crm-rp-meta-list">
          <div class="crm-rp-meta-row">
            <i class="ri-map-pin-2-line"></i>
            <span>${ue(n?.address||"Sin direcci\xF3n registrada")}</span>
          </div>
          ${n?.identification?`<div class="crm-rp-meta-row"><i class="ri-id-card-line"></i><span>DNI/RUC: <strong>${ue(n.identification)}</strong> \xB7 ${ue(n.customerCode||"")}</span></div>`:""}
          ${n?.email?`<div class="crm-rp-meta-row"><i class="ri-mail-line"></i><span>${ue(n.email)}</span></div>`:""}
          ${e.assigned_to_name?`<div class="crm-rp-meta-row"><i class="ri-user-star-line"></i><span>Agente: <strong>${ue(e.assigned_to_name)}</strong></span></div>`:""}
        </div>

        ${n?`<button type="button" class="btn btn-secondary btn-sm" id="btn-drawer-open-customer-360" data-customer-id="${n.id}" style="width:100%;justify-content:center;margin-top:4px;">
                 <i class="ri-external-link-line"></i> Abrir Ficha 360\xB0
               </button>`:`<button type="button" class="btn btn-primary btn-sm" id="btn-chat-register-customer" style="width:100%;justify-content:center;margin-top:4px;">
                 <i class="ri-user-add-line"></i> Registrar como cliente
               </button>`}
      </div>

      <!-- 3 Cards KPI: Meses de servicio, Tickets de soporte, Plan asignado -->
      <div class="crm-rp-kpi-grid">
        <div class="crm-rp-kpi-card">
          <span class="crm-rp-kpi-ico is-months"><i class="ri-calendar-check-line"></i></span>
          <span class="crm-rp-kpi-label">Servicio</span>
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-months">${n?`${m} ${m===1?"mes":"meses"}`:"\u2014"}</strong>
        </div>
        <div class="crm-rp-kpi-card">
          <span class="crm-rp-kpi-ico is-tickets"><i class="ri-customer-service-2-line"></i></span>
          <span class="crm-rp-kpi-label">Tickets</span>
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-tickets">\u2026</strong>
        </div>
        <div class="crm-rp-kpi-card is-wide">
          <span class="crm-rp-kpi-ico is-plan"><i class="ri-wifi-line"></i></span>
          <div style="min-width:0;flex:1;">
            <span class="crm-rp-kpi-label">Plan asignado</span>
            <strong class="crm-rp-kpi-val" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${ue(n?.serviceName||n?.planName||"Sin plan")}
            </strong>
          </div>
          ${n?.servicePrice?`<span class="crm-rp-plan-price">${za(n.servicePrice)}/mes</span>`:""}
        </div>
      </div>

      <!-- Historial de Recibos Mensuales -->
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-receipt-line"></i> Recibos mensuales</span>
          <span class="crm-rp-count-pill" id="crm-rp-invoices-count">\u2026</span>
        </div>
        <div id="crm-rp-invoices-list" class="crm-rp-list">
          <div class="crm-rp-empty">Cargando recibos\u2026</div>
        </div>
      </div>
    </div>
  `,g=`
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
  `,b=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${u.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${c.length>0?c.map(x=>{let h=u.has(x.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${h?"is-active":""}"
                        data-tag="${ue(x.name)}"
                        style="--tag-c:${ue(x.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${ue(x.name)}</span>
                        ${h?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${ue(s)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(x=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${ue(x.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${ue(x.author_name||"Agente")} \xB7 ${x.created_at?new Date(x.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${x.id}" title="Eliminar nota">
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
          <i class="ri-user-3-line"></i>
          <span>Panel CRM</span>
        </div>
        <button type="button" class="btn-icon-ghost" id="btn-close-side-drawer" title="Cerrar panel CRM" aria-label="Cerrar panel CRM">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="crm-rp-tabs" role="tablist">
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="profile"?"active":""}" data-tab="profile" role="tab" aria-selected="${o==="profile"}">
          <i class="ri-receipt-line"></i> Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="tickets"?"active":""}" data-tab="tickets" role="tab" aria-selected="${o==="tickets"}">
          <i class="ri-ticket-2-line"></i> Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${o==="notes"?"active":""}" data-tab="notes" role="tab" aria-selected="${o==="notes"}">
          <i class="ri-price-tag-3-line"></i> Notas
        </button>
      </div>

      <div class="chat-side-drawer-body crm-rp-body">
        ${o==="profile"?y:o==="tickets"?g:b}
      </div>
    </aside>
  `}function Ua(t){let{conv:e,customer:n,users:o=[],apiFetch:i,refreshInbox:a,onSwitchTab:s,onClose:u}=t,c=document.getElementById("crm-right-panel");if(!c)return;c.querySelector("#btn-close-side-drawer")?.addEventListener("click",u);let m=c.querySelector("#crm-rp-avatar-input");c.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{m?.click()}),m?.addEventListener("change",async()=>{let M=m.files?.[0];if(m.value="",!!M)try{let D=URL.createObjectURL(M),F=await new Promise((ce,te)=>{let ie=new Image;ie.onload=()=>{try{let w=document.createElement("canvas");w.width=512,w.height=512;let le=w.getContext("2d");if(!le)return te(new Error("Canvas no disponible"));let ve=Math.min(ie.width,ie.height),ye=(ie.width-ve)/2,re=(ie.height-ve)/2;le.drawImage(ie,ye,re,ve,ve,0,0,512,512),URL.revokeObjectURL(D),ce(w.toDataURL("image/jpeg",.86))}catch(j){URL.revokeObjectURL(D),te(j)}},ie.onerror=()=>{URL.revokeObjectURL(D),te(new Error("No se pudo leer la imagen"))},ie.src=D}),ee=await i(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:F})});ee?.avatar_url&&(e.avatar_url=ee.avatar_url,C("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(D){C("Error subiendo foto",D.message,"danger")}});let d=!1,y=async M=>{if(!d){d=!0;try{let D=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),F=Zt(M,D);if(!F)return;let ee=M.code||`TKT-${String(M.id).padStart(4,"0")}`,ce=yt(M.status),te=`\u{1F3AB} Ticket #${ee} \u2014 Estado: ${ce}${M.assignedTechnician?` \xB7 T\xE9cnico: ${M.assignedTechnician}`:""}`;await i(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:te,media_type:"image",media_url:F,media_filename:`${ee.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(M.id),ticket_code:ee,ticket_subject:String(M.subject||""),ticket_category:String(M.category||"Soporte T\xE9cnico"),ticket_priority:String(M.priority||"normal"),ticket_status:String(M.status||"open"),ticket_technician:String(M.assignedTechnician||""),ticket_customer:String(M.customerName||e.contact_name||""),ticket_description:String(M.description||"")}})})}finally{d=!1}}},g=c.querySelector("#crm-rp-new-ticket-form"),b=c.querySelector("#crm-tkt-tech"),x=c.querySelector("#crm-tkt-tech-search"),h=c.querySelector("#crm-tech-search-wrap"),I=c.querySelector("#crm-tech-dropdown"),z=c.querySelector("#crm-tech-selected-chip"),r=o.map(M=>({id:String(M.id||""),name:String(M.full_name||M.name||M.username||"Usuario").trim(),role:String(M.role_name||M.roleName||M.role||"Usuario").trim(),email:String(M.email||M.username||"").trim(),avatarUrl:String(M.avatarUrl||M.avatar_url||"").trim()})),L=!1,T=async()=>{if(!L){L=!0;try{let M=await i("/api/users"),D=Array.isArray(M?.data)?M.data:Array.isArray(M?.users)?M.users:[];D.length>0&&(r=D.filter(F=>F.active!==!1&&F.status!=="inactive").map(F=>({id:String(F.id||""),name:String(F.name||F.full_name||F.fullName||F.username||"Usuario").trim(),role:String(F.roleName||F.role_name||F.role||"Usuario").trim(),email:String(F.email||F.username||"").trim(),avatarUrl:String(F.avatarUrl||F.avatar_url||"").trim()})))}catch{}}},A=()=>{b&&(b.value=""),z&&(z.style.display="none",z.innerHTML=""),h&&(h.style.display="flex"),x&&(x.value="")},B=M=>{if(b&&(b.value=M.name),I&&(I.style.display="none"),h&&(h.style.display="none"),z){let D=M.name.split(/\s+/).map(F=>F[0]||"").join("").slice(0,2).toUpperCase()||"US";z.innerHTML=`
        <span class="crm-tech-mini-av">${M.avatarUrl?`<img src="${ue(M.avatarUrl)}" alt="" />`:ue(D)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ue(M.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${ue(M.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,z.style.display="flex",z.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{A(),x?.focus()})}},N=M=>{if(!I)return;let D=M.trim().toLowerCase(),F=r.filter(ee=>!D||ee.name.toLowerCase().includes(D)||ee.role.toLowerCase().includes(D)||ee.email.toLowerCase().includes(D));F.length===0?I.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${ue(M)}"</div>`:(I.innerHTML=F.slice(0,12).map((ee,ce)=>{let te=ee.name.split(/\s+/).map(ie=>ie[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${ce}" role="option">
              <span class="crm-tech-mini-av">${ee.avatarUrl?`<img src="${ue(ee.avatarUrl)}" alt="" />`:ue(te)}</span>
              <span class="crm-tech-opt-info">
                <strong>${ue(ee.name)}</strong>
                <small>${ue(ee.role)}${ee.email?` \xB7 ${ue(ee.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),I.querySelectorAll(".js-crm-tech-opt").forEach(ee=>{ee.addEventListener("mousedown",ce=>{ce.preventDefault();let te=Number(ee.dataset.idx),ie=F[te];ie&&B(ie)})})),I.style.display="flex"};x?.addEventListener("focus",async()=>{await T(),N(x.value)}),x?.addEventListener("input",()=>{N(x.value)}),x?.addEventListener("blur",()=>{setTimeout(()=>{I&&(I.style.display="none")},160)}),c.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!g)return;let M=g.style.display==="none";g.style.display=M?"flex":"none",M&&(T(),c.querySelector("#crm-tkt-subject")?.focus())}),c.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{g&&(g.reset(),A(),g.style.display="none")}),g?.addEventListener("submit",async M=>{M.preventDefault();let D=String(c.querySelector("#crm-tkt-subject")?.value||"").trim();if(!D)return;let F=String(c.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),ee=String(c.querySelector("#crm-tkt-priority")?.value||"normal"),ce=String(c.querySelector("#crm-tkt-tech")?.value||"").trim(),te=String(c.querySelector("#crm-tkt-desc")?.value||"").trim(),ie=!!c.querySelector("#crm-tkt-notify")?.checked;try{let j=await i("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:F,priority:ee,subject:D,description:te,status:"open",assignedTechnician:ce})});g.reset(),A(),g.style.display="none",ie&&j?.ticket?(await y({id:j.ticket.id,subject:j.ticket.subject,category:j.ticket.category,priority:j.ticket.priority,status:j.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:j.ticket.assigned_technician,updatedAt:j.ticket.created_at}),C("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):C("Ticket creado",`#TKT-${String(j?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(j){C("Error creando ticket",j.message,"danger")}}),c.querySelectorAll(".js-crm-rp-tab").forEach(M=>{M.addEventListener("click",()=>{let D=M.dataset.tab||"profile";s(D)})}),c.querySelectorAll(".js-crm-rp-toggle-tag").forEach(M=>{M.addEventListener("click",async()=>{let D=M.dataset.tag||"";if(!D)return;let F=new Set(Array.isArray(e.tags)?e.tags:[]);F.has(D)?F.delete(D):F.add(D);try{await i(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(F)})}),await a()}catch(ee){C("Error actualizando etiquetas",ee.message,"danger")}})}),c.querySelector("#crm-rp-note-form")?.addEventListener("submit",async M=>{M.preventDefault();let D=c.querySelector("#crm-rp-note-input"),F=String(D?.value||"").trim();if(F)try{await i(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:F})}),D&&(D.value=""),C("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(ee){C("Error guardando nota",ee.message,"danger")}}),c.querySelectorAll(".js-crm-rp-del-note").forEach(M=>{M.addEventListener("click",async()=>{let D=Number(M.dataset.noteId);if(D)try{await i(`/api/inbox/notes/${D}`,{method:"DELETE"}),await a()}catch(F){C("Error eliminando nota",F.message,"danger")}})}),(async()=>{let M=document.getElementById("crm-rp-invoices-list"),D=document.getElementById("crm-rp-invoices-count"),F=document.getElementById("crm-rp-tickets-list"),ee=document.getElementById("crm-rp-tickets-count"),ce=document.getElementById("crm-rp-kpi-tickets");if(M)if(!n?.id)M.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',D&&(D.textContent="0");else try{let te=await i(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),ie=Array.isArray(te?.data)?te.data:[];D&&(D.textContent=String(ie.length)),ie.length===0?M.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':M.innerHTML=ie.slice(0,12).map(j=>{let w=String(j.status||"pending").toLowerCase(),le=w==="paid"?"is-ok":w==="overdue"?"is-danger":"is-warn",ve=w==="paid"?"Pagado":w==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${ue(j.period||j.invoiceNumber||`Recibo #${j.id}`)}</strong>
                      <div class="crm-rp-row-sub">${ue(j.invoiceNumber||"")}${j.dueDate?` \xB7 Vence ${ue(String(j.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${za(j.amount??j.total??0)}</div>
                      <span class="crm-rp-badge ${le}">${ve}</span>
                    </div>
                  </div>
                `}).join("")}catch{M.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[te,ie]=await Promise.all([i("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?i(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),w=(Array.isArray(te?.tickets)?te.tickets:[]).filter(O=>Number(O.conversation_id)===Number(e.id)||n?.id&&Number(O.customer_id)===Number(n.id)),le=Array.isArray(ie?.data)?ie.data:[],ve=n?.id?le.filter(O=>Number(O.customerId)===Number(n.id)||n.fullName&&String(O.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],ye=[...w.map(O=>({rawId:Number(O.id),isSupportTicket:!0,code:`TKT-${String(O.id).padStart(4,"0")}`,subject:O.subject||O.category||"Ticket de soporte",category:O.category||"Soporte T\xE9cnico",detail:O.description||"",status:String(O.status||"open"),priority:String(O.priority||"normal"),technician:String(O.assigned_technician||""),date:O.updated_at||O.created_at||""})),...ve.map(O=>({rawId:Number(O.id),isSupportTicket:!1,code:O.orderCode||`ORD-${O.id}`,subject:O.title||O.type||"Orden t\xE9cnica",category:O.type||"Operaciones",detail:O.notes||O.address||"",status:String(O.status||"pending"),priority:String(O.priority||"normal"),technician:String(O.assignedTechnician||""),date:O.createdAt||""}))],re=ye.filter(O=>!["closed","resolved","completed","cancelled","rejected"].includes(O.status.toLowerCase())).length;ce&&(ce.textContent=ye.length>0?`${ye.length} (${re} ab.)`:"0"),ee&&(ee.textContent=String(ye.length)),F&&(ye.length===0?F.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(F.innerHTML=ye.map((O,be)=>{let W=O.status.toLowerCase(),_e=["closed","resolved","completed"].includes(W)?"is-ok":W==="urgent"||O.priority==="high"||O.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${ue(O.code)} \xB7 ${ue(O.subject)}</strong>
                    <span class="crm-rp-badge ${_e}">${ue(yt(O.status))}</span>
                  </div>
                  ${O.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${ue(O.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${O.technician?`T\xE9cnico: <strong>${ue(O.technician)}</strong> \xB7 `:""}${O.date?new Date(O.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${O.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${be}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${W==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${W==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${W==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${W==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${W==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${be}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),F.querySelectorAll(".js-crm-tkt-status").forEach(O=>{O.addEventListener("change",async()=>{let be=Number(O.dataset.tktIdx),W=ye[be],$e=O.value;if(!(!W||!W.isSupportTicket))try{await i(`/api/bot/tickets/${W.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:$e})}),W.status=$e,await y({id:W.rawId,code:W.code,subject:W.subject,category:W.category,priority:W.priority,status:$e,customerName:n?.fullName||e.contact_name,assignedTechnician:W.technician,updatedAt:new Date().toISOString()}),C(`Ticket ${W.code} actualizado`,`Estado: ${yt($e)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(_e){C("Error actualizando ticket",_e.message,"danger")}})}),F.querySelectorAll(".js-crm-tkt-send-card").forEach(O=>{O.addEventListener("click",async()=>{let be=Number(O.dataset.tktIdx),W=ye[be];if(W)try{await y({id:W.rawId,code:W.code,subject:W.subject,category:W.category,priority:W.priority,status:W.status,customerName:n?.fullName||e.contact_name,assignedTechnician:W.technician,updatedAt:new Date().toISOString()}),C("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${W.code} al chat.`,"success"),await a()}catch($e){C("Error enviando tarjeta",$e.message,"danger")}})})))}catch{ce&&(ce.textContent="0"),F&&(F.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var it=new Map,ht=[],Cn=0;async function Xa(t=!1){let e=Date.now();if(!t&&ht.length>0&&e-Cn<3e4)return ht;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return ht=n,Cn=e,ht;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(ht=i.data,Cn=e)}catch{}return ht}function en(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function tn(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:ht;if(!n||n.length===0)return Xa(!1).catch(()=>{}),null;let o=[en(t.contact_phone),en(t.external_contact_id),en(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let u=en(s.phone);return u&&o.includes(u)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}function jn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),u=document.getElementById("chat-composer-input"),c=document.getElementById("btn-toggle-emoji-picker"),m=document.getElementById("btn-attach-media-file"),d=document.getElementById("btn-open-quick-replies-inline"),y=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let g=e||!i;u&&(u.disabled=g,u.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),c&&c.setAttribute("aria-disabled",g?"true":"false"),m&&m.setAttribute("aria-disabled",g?"true":"false"),d&&d.setAttribute("aria-disabled",g?"true":"false"),y&&(y.disabled=g)}function P(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function bt(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${v("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${v("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${v("refresh",11)}<span>Reintentar</span>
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
      <span class="wa-media-failed-icon" aria-hidden="true">${v("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${v("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function wt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Gi(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function Ht(t,e,n="",o=""){let i=Gi(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function nn(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function Fa(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function Pn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function qt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Ji(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function Ki(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Ya(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,u=t.detail||a;return{pct:o,detail:u,title:s}}function Xi(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=Ya(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Ot=new Map;function Qa(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function _n(t){return t?P(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function In(t){let e=Qa(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Ot.get(n);if(a){let s=a.title||o,u=a.description||"",c=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${c?`<div class="wa-link-preview-img-box"><img src="${c}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(s)}</strong>
          ${u?`<p class="wa-link-preview-desc">${P(u)}</p>`:""}
          <span class="wa-link-preview-domain">${v("link",11)} ${P(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${P(o)}</strong>
        <span class="wa-link-preview-domain">${v("link",11)} ${P(o)}</span>
      </div>
    </a>
  `}async function Yi(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Ot.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(m=>m.json()),o&&!o.error&&Ot.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",u=o.image||"",c=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${c}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${c}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${P(s)}</p>`:""}
          <span class="wa-link-preview-domain">${v("link",11)} ${P(o.domain||i)}</span>
        </div>
      `}catch{}})}function Wa(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Qi(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${P(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${v("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${v("play",16)}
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
              <span class="wa-audio-mic-indicator" title="Nota de voz">${v("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${P(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${v("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${P(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${P(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${v("download",15)}
        </a>
      </div>
    </div>
  `}function Za(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(r=>r&&r.platform==="whatsapp"),s=r=>{if(!r)return"";let L=i.find(B=>B.id===r);if(!L)return"";let T=String(L.display_name||L.name||"").trim(),A=String(L.phone_number||"").trim();return T||(A?`\xB7\xB7\xB7${A.slice(-4)}`:r.slice(0,8))},u=t.conversations.filter(r=>{if(t.channelFilter!=="all"&&r.channel!==t.channelFilter||t.accountFilter&&(r.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let L=wt(r.tags_json),T=r.tag&&r.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!L.some(A=>A.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let L=t.searchQuery.toLowerCase(),T=wt(r.tags_json).join(" ").toLowerCase();return r.contact_name.toLowerCase().includes(L)||r.contact_handle.toLowerCase().includes(L)||r.last_message_text.toLowerCase().includes(L)||T.includes(L)}return!0}),c=t.selectedConversationId!==null&&u.find(r=>r.id===t.selectedConversationId)||null,m=c?t.messages.filter(r=>r.conversation_id===c.id):[],d=c?t.notes.filter(r=>r.conversation_id===c.id):[],y=c?wt(c.tags_json):[],g=c?.assigned_user_id&&t.users.find(r=>r.id===c.assigned_user_id)||null,b=u.map(r=>{let L=c?.id===r.id,T=dn(r.contact_name,"WA"),A=wt(r.tags_json),B=A.slice(0,2),N=Math.max(0,A.length-2),se=r.assigned_user_id?t.users.find(D=>D.id===r.assigned_user_id):null,M=a.length>1&&r.channel==="whatsapp"&&r.octuvia_account_id?s(r.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${L?"active":""} js-select-conv" data-conv-id="${r.id}">
          <div class="conv-avatar" style="background:${r.avatar_color};">
            ${r.avatar_url?`<img src="${P(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${T||"WA"}</span>`}
            <span class="conv-channel-badge ch-${r.channel}" title="${Ki(r.channel)}">
              ${cn(r.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${r.contact_name}</span>
                ${M?`<span class="conv-line-badge" title="L\xEDnea: ${P(M)}">${P(M)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${r.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${r.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${B.length>0?B.map(D=>Ht(D,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${r.contact_handle}</span>`}
                ${N>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${N}</span>`:""}
                ${se?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${se.full_name}">\u2022 ${se.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${r.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${r.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),x=(r,L)=>{let T=r.sender_type==="contact",A=r.sender_type==="chatbot"||r.sender_type==="bot",B=L===m.length-1,N=r.media_type==="audio",se=r.media_type==="sticker"||!!r.media_url?.includes("sticker"),M=r.media_type==="image"&&!se,D=r.media_type==="video",F=!!(r.reply_to_body||r.reply_to_media_url),ee=r.reply_to_media_type==="image"||!!r.reply_to_media_url,ce=F?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${r.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${P(r.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${ee?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${v("image",12)} Foto</span> `:""}
                ${P(r.reply_to_body||(ee?"Foto":""))}
              </div>
            </div>
            ${r.reply_to_media_url&&ee?`
              <div class="chat-quoted-thumb-box">
                <img src="${r.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",ie=r.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",w=!!r.is_forwarded?`<div class="chat-msg-forwarded-label">${v("cornerUpRight",11)} <span>Reenviado</span></div>`:"",le=Array.isArray(r.reactions_json)?r.reactions_json:[],ye=`
        ${le.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(le.reduce((_,H)=>(_[H.emoji]=(_[H.emoji]||0)+1,_),{})).map(([_,H])=>`<span class="msg-reaction-chip">${P(_)}${H>1?`<small>${H}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${r.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${v("smile",13)}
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
            ${v("cornerUpLeft",13)}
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
            ${v("cornerUpRight",13)}
          </button>
        </div>
      `;if(N){let _=r.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${_}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${v("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${B?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${_}">
              ${w}
              ${ce}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${v("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(H=>`<span class="wa-wave-bar" style="height:${H}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${v("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${r.time_label}</span>
                      ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":bt(r.delivery_status,r.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${ye}
            </div>
          </div>
        `}if(se){let _=r.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${_}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${v("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${B?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ce}
              <div class="wa-sticker-media-wrapper ${_?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${_}" data-media-title="Sticker de ${P(r.sender_name)}">
                ${_?`<img src="${_}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Hn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":bt(r.delivery_status,r.id)}
                </span>
              </div>
              ${ye}
            </div>
          </div>
        `}let re=r.metadata_json&&r.metadata_json.widget_type==="ticket"?r.metadata_json:null;if(re){let _=String(re.ticket_id||""),H=String(re.ticket_code||`TKT-${_.padStart(4,"0")}`),J=String(re.ticket_status||"open").toLowerCase(),ke=String(re.ticket_subject||"Soporte T\xE9cnico"),Le=String(re.ticket_category||"Soporte T\xE9cnico"),Ee=String(re.ticket_priority||"normal").toLowerCase(),Re=String(re.ticket_technician||""),nt=String(re.ticket_customer||c.contact_name||""),xt=String(re.ticket_description||""),Je=J==="resolved"||J==="closed"?3:J==="in_progress"||J==="on_the_way"?2:1,R=J==="resolved"?"#10b981":J==="in_progress"?"#f59e0b":J==="on_the_way"?"#8b5cf6":J==="closed"?"#64748b":"#3b82f6",U=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} ${U} ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(r.body||H)}" data-media-type="image" data-media-url="${P(r.media_url||"")}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="inchat-ticket-widget" data-ticket-id="${P(_)}" data-ticket-code="${P(H)}" data-ticket-category="${P(Le)}" data-ticket-customer="${P(nt)}" data-ticket-desc="${P(xt)}" style="--tkt-accent:${R};">
              <div class="inchat-tkt-head">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;">
                  <span class="inchat-tkt-ico"><i class="ri-ticket-2-line"></i></span>
                  <div style="min-width:0;">
                    <div class="inchat-tkt-code">#${P(H)}</div>
                    <div class="inchat-tkt-cat">${P(Le)}</div>
                  </div>
                </div>
                <span class="inchat-tkt-status-pill">${P(yt(J))}</span>
              </div>

              <div class="inchat-tkt-progress" aria-label="Progreso del ticket">
                <span class="inchat-tkt-step ${Je>=1?"done":""}">Recibido</span>
                <span class="inchat-tkt-line ${Je>=2?"done":""}"></span>
                <span class="inchat-tkt-step ${Je>=2?"done":""}">En atenci\xF3n</span>
                <span class="inchat-tkt-line ${Je>=3?"done":""}"></span>
                <span class="inchat-tkt-step ${Je>=3?"done":""}">Resuelto</span>
              </div>

              <div class="inchat-tkt-body">
                <div class="inchat-tkt-subject">${P(ke)}</div>
                <div class="inchat-tkt-meta">
                  <span><i class="ri-user-settings-line"></i> ${P(Re||"Sin t\xE9cnico")}</span>
                  <span><i class="ri-flag-line"></i> ${P(Ee)}</span>
                </div>

                <!-- Controles editables en vivo dentro del chat -->
                <div class="inchat-tkt-controls">
                  <select class="form-control js-inchat-tkt-status" title="Cambiar estado y notificar al cliente">
                    <option value="open" ${J==="open"?"selected":""}>Abierto</option>
                    <option value="in_progress" ${J==="in_progress"?"selected":""}>En proceso</option>
                    <option value="on_the_way" ${J==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                    <option value="resolved" ${J==="resolved"?"selected":""}>Resuelto</option>
                    <option value="closed" ${J==="closed"?"selected":""}>Cerrado</option>
                  </select>
                  <button type="button" class="inchat-tkt-btn js-inchat-tkt-edit-toggle" title="Editar ticket dentro del chat">
                    <i class="ri-edit-line"></i> Editar
                  </button>
                  ${r.media_url?`<button type="button" class="inchat-tkt-btn js-open-media-lightbox" data-media-type="image" data-media-url="${P(r.media_url)}" data-media-title="Tarjeta Reels #${P(H)}" title="Ver tarjeta Reels enviada al cliente">
                           <i class="ri-smartphone-line"></i> Reels
                         </button>`:""}
                </div>

                <!-- Formulario inline de edici\xF3n dentro de la burbuja -->
                <div class="inchat-tkt-edit-box" style="display:none;">
                  <input type="text" class="form-control js-inchat-edit-subject" value="${P(ke)}" placeholder="Asunto del ticket" />
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input type="text" class="form-control js-inchat-edit-tech" value="${P(Re)}" placeholder="T\xE9cnico asignado" />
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
                <span class="inchat-tkt-time">${r.time_label} ${T?"":bt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}let O=r.metadata_json?.location,be=!O&&typeof r.body=="string"?r.body.match(/Ubicaci[oó]n:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i):null,W=O&&O.latitude!==void 0&&O.longitude!==void 0?{lat:Number(O.latitude),lng:Number(O.longitude),name:String(O.name||"Ubicaci\xF3n compartida"),address:String(O.address||"")}:be?{lat:Number(be[1]),lng:Number(be[2]),name:"Ubicaci\xF3n compartida",address:""}:null;if(W&&Number.isFinite(W.lat)&&Number.isFinite(W.lng)){let _=W.lat.toFixed(5),H=W.lng.toFixed(5),J=.0045,Le=`https://www.openstreetmap.org/export/embed.html?bbox=${`${(W.lng-J).toFixed(5)},${(W.lat-J).toFixed(5)},${(W.lng+J).toFixed(5)},${(W.lat+J).toFixed(5)}`}&layer=mapnik&marker=${_},${H}`,Ee=`https://www.google.com/maps?q=${_},${H}`,Re=r.id===t.lastSentMessageId?"is-just-sent":"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} ${Re} ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(`\u{1F4CD} ${W.name}: ${_}, ${H}`)}" data-media-type="none" data-media-url="" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="ios-location-card">
              <a href="${Ee}" target="_blank" rel="noopener noreferrer" class="ios-loc-map-wrap" title="Abrir ubicaci\xF3n en Google Maps">
                <iframe class="ios-loc-iframe" src="${Le}" loading="lazy" referrerpolicy="no-referrer" tabindex="-1" aria-hidden="true"></iframe>
                <span class="ios-loc-glass-badge"><i class="ri-map-pin-2-fill"></i> Mapa</span>
                <span class="ios-loc-pin-pulse" aria-hidden="true"></span>
              </a>
              <div class="ios-loc-body">
                <div class="ios-loc-title">${P(W.name)}</div>
                ${W.address?`<div class="ios-loc-addr">${P(W.address)}</div>`:""}
                <div class="ios-loc-coords">${_}, ${H}</div>
                <div class="ios-loc-actions">
                  <a href="${Ee}" target="_blank" rel="noopener noreferrer" class="ios-loc-btn is-primary">
                    <i class="ri-navigation-line"></i> Abrir en Maps
                  </a>
                  <button type="button" class="ios-loc-btn js-copy-loc-coords" data-coords="${_}, ${H}">
                    <i class="ri-file-copy-line"></i> Copiar
                  </button>
                </div>
              </div>
              <div class="ios-loc-foot">
                <span>${Wa(r.delivery_via)}</span>
                <span class="ios-loc-time">${r.time_label} ${T?"":bt(r.delivery_status,r.id)}</span>
              </div>
            </div>
          </div>
        `}if(M){let _=r.media_url||"",H=r.body&&!r.body.startsWith("[Foto")&&r.body!=="[Foto enviada]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(H||"Foto")}" data-media-type="image" data-media-url="${_}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${v("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${B?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ce}
              <div class="wa-image-media-wrapper ${_?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${_}" data-media-title="${P(r.media_filename||"Foto de WhatsApp")}">
                ${_?`<img src="${_}" alt="${P(r.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Hn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":bt(r.delivery_status,r.id)}
                </div>
              </div>
              ${H?`<div class="wa-image-caption-text">${_n(H)}</div>`:""}
              ${H?In(H):""}
              ${ye}
            </div>
          </div>
        `}if(D){let _=r.media_url||"",H=r.body&&!r.body.startsWith("[Video")&&r.body!=="[Video enviado]"&&r.body!=="null"?r.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P(H||"Video")}" data-media-type="video" data-media-url="${_}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
            <div class="chat-swipe-indicator-reply">${v("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${B?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ce}
              <div class="wa-video-media-wrapper ${_?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${_}" data-media-title="${P(r.media_filename||"Video de WhatsApp")}">
                <video src="${_}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${v("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${r.time_label}</span>
                  ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":bt(r.delivery_status,r.id)}
                </div>
              </div>
              ${H?`<div class="wa-video-caption-text">${_n(H)}</div>`:""}
              ${H?In(H):""}
              ${ye}
            </div>
          </div>
        `}let $e=r.body&&r.body!=="[Audio enviado]"?r.body:"",_e=$e?In($e):"",Be=L>0?m[L-1]:null,Xe=!!Be&&Be.sender_type===r.sender_type&&Be.sender_name===r.sender_name,Ge=!T&&!A&&r.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(r.sender_name||"")?"T\xFA":r.sender_name,$=r.id===t.lastSentMessageId?"is-just-sent":"";return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${A?"is-chatbot":""} ${Xe?"is-grouped":""} ${$} ${ie}" data-id="${r.id}" data-sender="${P(r.sender_name)}" data-body="${P($e)}" data-media-type="${r.media_type||"none"}" data-media-url="${r.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!r.is_deleted}" data-is-edited="${!!r.is_edited}">
          <div class="chat-swipe-indicator-reply">${v("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${B?"latest-target":""}">
            ${w}
            ${!Xe||A||r.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${A?v("bot",12):r.sender_type==="broadcast"?v("megaphone",12):""}
                      <span>${P(Ge)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Wa(r.delivery_via)}</span>
                  </div>`:""}
            ${ce}
            ${Qi(r)}
            ${r.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':$e?`<div class="chat-msg-text">${_n($e)}</div>`:""}
            ${r.is_deleted?"":_e}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${r.time_label}</span>
              ${r.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":bt(r.delivery_status,r.id)}
            </div>
            ${ye}
          </div>
        </div>
      `},h="",I=m.map((r,L)=>{let T="",A=r.created_at?new Date(r.created_at):null;if(A&&!Number.isNaN(A.getTime())){let B=ta(A);B!==h&&(h=B,T=`<div class="chat-date-separator" role="separator"><span>${ea(A)}</span></div>`)}return T+x(r,L)}).join("");return`
    <div class="inbox-workspace-100vh">
      ${typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner")?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${v("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${v("close",13)}</button>
          </div>
        </div>
      `:""}

      ${Xi(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(r=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===r.id?"active":""} js-filter-channel"
                    data-channel="${r.id}"
                    title="${r.label}"
                    aria-label="${r.label}"
                  >
                    ${cn(r.id,18)}
                  </button>
                `).join("")}
            </div>

            ${a.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(r=>{let L=s(r.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===r.id?"active":""} js-filter-account" data-account-id="${P(r.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${P(L)}</span>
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
                ${t.tags.map(r=>Ht(r.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===r.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${r.name}" role="button" tabindex="0"`)).join("")}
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
                    value="${P(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${b||(t.channelFilter==="facebook"?o.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${v("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${o.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${v("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${v("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${v("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${v("instagram",30)}</span>
                      <strong>${o.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${o.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${o.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${v("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${v("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${v("tiktok",30)}</span>
                      <strong>${o.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${o.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${o.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${v("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?o.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${v("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${v("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${v("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${o.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${v("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${v("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${v("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${v("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${v("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${c?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${v("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${c.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  ${c.avatar_url?`<img src="${P(c.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${dn(c.contact_name,"WA")}</span>`}
                  <span class="conv-channel-badge ch-${c.channel}">
                    ${v(Ji(c.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${c.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${c.contact_handle})</span>
                    ${g?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${g.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${y.length>0?y.map(r=>Ht(r,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(it.get(c.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${c.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${it.get(c.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${v("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${it.get(c.id)==="human"?"Humano":it.get(c.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${v("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Etiquetas y Notas)"
                  aria-label="Panel CRM del cliente"
                >
                  ${v("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let r=tn(c);return r?`Cliente (${r.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let r=tn(c);if(!r)return"";let L=r.status==="suspended",T=Number(r.balance||0),A=B=>typeof window.formatCurrency=="function"?window.formatCurrency(B):`S/ ${Number(B||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${L?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${L?"#ef4444":"#10b981"};">
                      ${L?"Suspendido":r.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${P(r.customerCode||"CLI")}</strong>
                    <span>\xB7 ${P(r.serviceName||r.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${T>0?"#f59e0b":"var(--text-muted)"};font-weight:${T>0?"700":"500"};">\xB7 Saldo: ${A(T)}</span>
                    ${r.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${P(r.napCode)}</span>`:""}
                    ${r.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${P(r.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${r.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${c.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${c.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${P(c.pinned_message_body||"Mensaje fijado")}</span>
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
                    ${v("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${v("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${P(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${v("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${v("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${v("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${m.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${v("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${I}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${v("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${v("plus",11)}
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
                          ${v("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${P(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${v("image",12)} Foto:</span> `:""}${P(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${v("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${v(Pn(t.pendingAttachment.media_type),12)}
                          <span>${qt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${v("close",13)}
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

                  ${(()=>{let L=(c?it.get(c.id)||"bot":"human")==="bot",T=!n||L?"disabled":"",A=!n||L?'aria-disabled="true"':'aria-disabled="false"',B=L?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje...";return`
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

                    <!-- Pill principal (~90% ancho en m\xF3vil): Emoji + Campo de mensaje + Icono Submen\xFA a la derecha -->
                    <div class="chat-composer-pill">
                      <button
                        type="button"
                        class="chat-pill-icon-btn"
                        id="btn-toggle-emoji-picker"
                        title="Emojis y stickers"
                        aria-label="Emojis y stickers"
                        aria-expanded="false"
                        aria-controls="chat-emoji-picker-popover"
                        ${A}
                      >
                        <i class="ri-emotion-happy-line"></i>
                      </button>

                      <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                        Escribir mensaje para ${c.contact_name}
                      </label>
                      <textarea
                        id="chat-composer-input"
                        class="chat-composer-textarea"
                        rows="1"
                        enterkeyhint="send"
                        placeholder="${B}"
                        ${T}
                      ></textarea>

                      <button
                        type="button"
                        class="chat-pill-icon-btn chat-pill-qr-desktop"
                        id="btn-open-quick-replies-inline"
                        title="Respuestas r\xE1pidas"
                        aria-label="Respuestas r\xE1pidas"
                        ${A}
                      >
                        <i class="ri-flashlight-line"></i>
                      </button>

                      <button
                        type="button"
                        class="chat-pill-icon-btn chat-pill-attach-trigger"
                        id="btn-attach-media-file"
                        title="Galer\xEDa, C\xE1mara, Ubicaci\xF3n, Documentos y Respuestas r\xE1pidas"
                        aria-label="Abrir men\xFA de adjuntos"
                        aria-expanded="false"
                        aria-controls="chat-attach-submenu"
                        ${A}
                      >
                        <i class="ri-add-circle-line"></i>
                      </button>
                    </div>

                    <!-- Bot\xF3n de Acci\xF3n (~10% restante): Micr\xF3fono / Enviar -->
                    <button
                      type="submit"
                      class="chat-action-btn ${t.pendingAttachment?"is-send":"is-mic"}"
                      id="btn-chat-action"
                      title="${t.pendingAttachment?"Enviar mensaje":"Grabar nota de voz"}"
                      ${T}
                    >
                      <span class="chat-action-icon-send" style="display:${t.pendingAttachment?"inline-flex":"none"};">
                        ${v("send",18)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${v("mic",19)}
                      </span>
                    </button>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let r=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||r&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),A=tn(c),B=t.notes.filter(N=>N.conversation_id===c.id);return Da({conv:c,customer:A,activeTab:T,tags:t.tags,notes:B,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${t.channelFilter==="facebook"?v("facebook",26):t.channelFilter==="instagram"?v("instagram",26):t.channelFilter==="tiktok"?v("tiktok",26):t.channelFilter==="whatsapp"?v("whatsapp",26):v("messageSquare",26)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${t.channelFilter==="facebook"?"Facebook Messenger":t.channelFilter==="instagram"?"Instagram Direct":t.channelFilter==="tiktok"?"TikTok Business":t.channelFilter==="whatsapp"?"WhatsApp":"Selecciona una conversaci\xF3n"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${t.channelFilter==="facebook"?`Atiende mensajes directos y comentarios de ${o.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:t.channelFilter==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":t.channelFilter==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":"Elige un chat de la izquierda o inicia uno nuevo para responder en WhatsApp, Messenger e Instagram."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${v("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${t.channelFilter==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${v("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${v("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="whatsapp"?`<button type="button" class="btn btn-secondary js-opt-sync-wa">${v("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-all">${v("refresh",14)}<span>Sincronizar canales</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${v("lock",12)}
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
              ${v("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${v("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${v("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${v("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${v("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${v("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${v("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${v("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${v("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function tt(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let u=i?.media_url||"",c=i?.media_filename||"",m=i?.media_mimetype||"";(()=>{let y=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${v("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${v("close",16)}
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
                <option value="none" ${y==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${y==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${y==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${y==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${y==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${y==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${qt(y)} (se enviar\xE1 por WhatsApp)</label>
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
                <span>${c?`Archivo: ${c}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${i?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${v("save",14)}
              <span>${i?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(h=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${h.shortcut}</span>
                    <strong style="font-size:0.85rem;">${h.title}</strong>
                    ${h.media_type&&h.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${v(Pn(h.media_type),11)}
                            <span>${qt(h.media_type)}: ${h.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${h.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${h.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${v("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${h.id}">
                    ${v("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${h.id}" data-shortcut="${h.shortcut}">
                    ${v("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(h=>{h.addEventListener("click",()=>{let I=Number(h.getAttribute("data-id")),z=e.quickReplies.find(r=>r.id===I);z&&a&&(a(z),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let g=s.querySelector("#qr-media-type"),b=s.querySelector("#qr-media-upload-row");g?.addEventListener("change",()=>{b&&(b.style.display=g.value==="none"?"none":"flex")});let x=s.querySelector("#qr-media-file");x?.addEventListener("change",async()=>{let h=x.files?.[0];if(!h)return;u=await nn(h),c=h.name,m=h.type||"application/octet-stream";let I=s.querySelector("#qr-media-status-badge");I&&(I.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${c}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async h=>{h.preventDefault();let I=s.querySelector("#qr-shortcut").value.trim(),z=s.querySelector("#qr-title").value.trim(),r=s.querySelector("#qr-body").value.trim(),L=s.querySelector("#qr-media-type").value;if(L!=="none"&&!u){C("Suba un archivo multimedia",`Seleccione un archivo de ${qt(L)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let T={shortcut:I,title:z,body:r,media_type:L,media_url:L==="none"?"":u,media_filename:L==="none"?"":c,media_mimetype:L==="none"?"":m};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(T)}),C("Respuesta actualizada",`El comando /${I} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(T)}),C("Respuesta creada",`El comando /${I} ya est\xE1 disponible con /.`,"success")),await o(),tt({sub:e,apiFetch:n,refreshInbox:o})}catch(T){C("Error guardando respuesta",T.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(h=>{h.addEventListener("click",()=>{let I=Number(h.getAttribute("data-id")),z=e.quickReplies.find(r=>r.id===I);z&&tt({sub:e,apiFetch:n,refreshInbox:o,editingItem:z})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(h=>{h.addEventListener("click",async()=>{let I=Number(h.getAttribute("data-id")),z=h.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${I}`,{method:"DELETE"}),C("Respuesta eliminada",`Se elimin\xF3 /${z}.`,"info"),await o(),tt({sub:e,apiFetch:n,refreshInbox:o})}catch(r){C("Error al eliminar",r.message,"danger")}})})})(),s.open||s.showModal()}function Pt(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${v("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${v("close",16)}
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
          ${v("save",14)}
          <span>${i?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(c=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${Ht(c.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${c.scope==="chat"?"Chats":c.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${c.id}">
                  ${v("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${c.id}" data-name="${c.name}">
                  ${v("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),u=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{u&&(u.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async c=>{c.preventDefault();let m=a.querySelector("#tag-crud-name").value.trim(),d=s?.value||"#6366f1",y=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:m,color:d,scope:y})}),C("Etiqueta actualizada",`Se actualiz\xF3 "${m}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:m,color:d,scope:y})}),C("Etiqueta creada",`La etiqueta "${m}" est\xE1 lista para usarse.`,"success")),await o(),Pt({sub:e,apiFetch:n,refreshInbox:o})}catch(g){C("Error guardando etiqueta",g.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(c=>{c.addEventListener("click",()=>{let m=Number(c.getAttribute("data-id")),d=e.tags.find(y=>y.id===m);d&&Pt({sub:e,apiFetch:n,refreshInbox:o,editingTag:d})})}),a.querySelectorAll(".js-delete-tag-item").forEach(c=>{c.addEventListener("click",async()=>{let m=Number(c.getAttribute("data-id"));try{await n(`/api/inbox/tags/${m}`,{method:"DELETE"}),await o(),Pt({sub:e,apiFetch:n,refreshInbox:o})}catch(d){C("Error al eliminar etiqueta",d.message,"danger")}})}),a.open||a.showModal()}function eo(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Vn(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${v("tiktok",18)}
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
            ${v("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${v("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${v("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Zi(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var an=null,on=null,Rt=null;function sn(){an!==null&&(window.clearInterval(an),an=null),on!==null&&(window.clearInterval(on),on=null),Rt!==null&&(Rt.close(),Rt=null)}var Ke=new Map,Lt=0;function to(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,o=e.createOscillator(),i=e.createGain();o.type="sine",o.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),o.connect(i),i.connect(e.destination),o.start(n),o.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function es(t,e){if(to(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function ts(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${P(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${v("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${v("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${v("maximize",17)}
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
            ${v("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${v("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${P(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${v("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${v("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),u=e.querySelector(".js-theater-scrub"),c=e.querySelector(".js-theater-time"),m=e.querySelector(".js-theater-speed"),d=e.querySelector(".js-theater-mute"),y=e.querySelector(".js-theater-fullscreen");if(i){let g=L=>{if(isNaN(L)||!isFinite(L))return"0:00";let T=Math.floor(L/60),A=Math.floor(L%60);return`${T}:${A<10?"0":""}${A}`},b=()=>{if(c&&(c.textContent=`${g(i.currentTime)} / ${g(i.duration||0)}`),s&&i.duration){let L=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${L}%`}};i.addEventListener("timeupdate",b),i.addEventListener("loadedmetadata",b);let x=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=v("pause",18))):(i.pause(),a&&(a.innerHTML=v("play",18)))};if(a?.addEventListener("click",x),i.addEventListener("click",x),i.addEventListener("ended",()=>{a&&(a.innerHTML=v("play",18))}),u){let L=T=>{let A=u.getBoundingClientRect(),N=Math.max(0,Math.min(A.width,T.clientX-A.left))/A.width;i.duration&&(i.currentTime=N*i.duration,b())};u.addEventListener("click",L)}let h=[1,1.25,1.5,2],I=0;m?.addEventListener("click",()=>{I=(I+1)%h.length;let L=h[I];i.playbackRate=L,m&&(m.textContent=`${L}x`)}),d?.addEventListener("click",()=>{i.muted=!i.muted,d&&(d.innerHTML=i.muted?v("volumeX",17):v("volume2",17))}),y?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let z=L=>{L.key===" "||L.code==="Space"?(L.preventDefault(),x()):L.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):L.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):L.key==="m"||L.key==="M"?(i.muted=!i.muted,d&&(d.innerHTML=i.muted?v("volumeX",17):v("volume2",17))):(L.key==="f"||L.key==="F")&&y?.click()};window.addEventListener("keydown",z),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",z)})}}}function ns(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,u=0,c=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");c&&(o.addEventListener("touchstart",m=>{m.touches.length===1&&(i=m.touches[0].clientX,a=m.touches[0].clientY,s=!1,u=0,c.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",m=>{if(m.touches.length!==1)return;let d=m.touches[0].clientX-i,y=m.touches[0].clientY-a;if(!s&&Math.abs(d)>10&&Math.abs(d)>Math.abs(y)*1.2&&(s=!0),s){let g=Math.sign(d)*Math.min(80,Math.pow(Math.abs(d),.85)*2.2);u=d,c.style.transform=`translateX(${g}px)`,o.classList.toggle("swipe-active",Math.abs(g)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(c.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",c.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(u)>55)){let m=Number(o.getAttribute("data-id")||0),d=o.getAttribute("data-sender")||"Mensaje",y=o.getAttribute("data-body")||"",g=o.getAttribute("data-media-type")||"none",b=o.getAttribute("data-media-url")||"";m&&(navigator.vibrate&&navigator.vibrate(35),e({id:m,sender:d,body:y,media_type:g,media_url:b}))}},{passive:!0}))})}function An(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:u,refreshInbox:c}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let m=new Set,d="",y=document.createElement("div");y.id="crm-forward-modal-overlay",y.className="system-confirm-overlay";let g="";o==="image"&&i?g=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${v("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${v("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${v("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Video")}</span>
      </div>
    `:o==="audio"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${v("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${v("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(a||"Archivo adjunto")}</span>
      </div>
    `:g=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${P(n)}
      </div>
    `,y.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${v("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${v("close",15)}
        </button>
      </div>

      <div class="forward-modal-preview">
        ${g}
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
            ${v("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${v("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(y);let b=y.querySelector("#forward-contacts-container"),x=y.querySelector("#forward-search-input"),h=y.querySelector("#btn-confirm-forward"),I=y.querySelector("#forward-confirm-text"),z=y.querySelector("#forward-selected-count"),r=()=>{let A=d.toLowerCase().trim(),B=s.conversations.filter(N=>A?N.contact_name.toLowerCase().includes(A)||N.contact_handle.toLowerCase().includes(A):!0);if(B.length===0){b.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}b.innerHTML=B.map(N=>{let se=m.has(N.id),M=N.contact_name?N.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${se?"is-selected":""}" data-conv-id="${N.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${se?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${M}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${P(N.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${P(N.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${N.channel}
            </span>
          </div>
        `}).join(""),b.querySelectorAll(".forward-contact-item").forEach(N=>{N.addEventListener("click",()=>{let se=Number(N.getAttribute("data-conv-id"));se&&(m.has(se)?m.delete(se):m.add(se),L(),r())})})},L=()=>{let A=m.size;z.textContent=`${A} chat${A===1?"":"s"} seleccionado${A===1?"":"s"}`,A===0?(h.disabled=!0,I.textContent="Reenviar"):A===1?(h.disabled=!1,I.textContent="Reenviar a 1 chat"):(h.disabled=!1,I.textContent=`Reenviar a ${A} chats`)};x?.addEventListener("input",()=>{d=x.value,r()});let T=()=>y.remove();y.querySelector("#btn-close-forward-modal")?.addEventListener("click",T),y.querySelector("#btn-cancel-forward")?.addEventListener("click",T),y.addEventListener("click",A=>{A.target===y&&T()}),h.addEventListener("click",async()=>{if(m.size!==0){h.disabled=!0,h.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await u(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(m)})}),C("Mensaje reenviado",`El mensaje fue reenviado a ${m.size} chat(s) con \xE9xito.`,"success"),T(),await c()}catch(A){C("Error al reenviar",A.message||"No se pudo reenviar el mensaje","danger"),h.disabled=!1,L()}}}),r(),setTimeout(()=>x?.focus(),80)}function as(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(d=>d&&d.platform==="whatsapp"):[],a=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${v("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(d=>{let y=d.display_name||d.name||d.phone_number||d.id,g=d.phone_number&&d.phone_number!==y?` (${d.phone_number})`:"";return`<option value="${P(d.id)}" ${d.id===a?"selected":""}>${P(y+g)}</option>`}).join("")}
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
            ${v("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let u=d=>{d.key==="Escape"&&(d.stopPropagation(),c())};window.addEventListener("keydown",u);let c=()=>{window.removeEventListener("keydown",u),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",c),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",c),s.addEventListener("click",d=>{d.target===s&&c()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async d=>{d.preventDefault();let y=s.querySelector("#new-contact-name"),g=s.querySelector("#new-contact-phone"),b=s.querySelector("#btn-submit-new-contact"),x=y.value.trim(),h=g.value.trim(),I=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!x||!h))try{b.disabled=!0,b.textContent="Iniciando chat...";let z=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:x,contact_handle:h,channel:"whatsapp",...I?{octuvia_account_id:I}:{}})});c(),e.selectedConversationId=z.id,await o(),C("Chat Abierto",`Conversaci\xF3n lista con ${x}.`,"success")}catch(z){b.disabled=!1,b.textContent="Comenzar Chat",C("Error al iniciar chat",z.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var Q=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function Mt(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function no(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=Q.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(Q.currentMessageId){let c=document.querySelector(`.chat-msg-row[data-id="${Q.currentMessageId}"] .wa-audio-bubble`);if(c){let m=c.querySelector(".js-wa-audio-toggle"),d=c.querySelector(".js-wa-audio-fill"),y=c.querySelector(".js-wa-audio-time"),g=c.querySelector(".js-wa-audio-speed");m&&(m.innerHTML=o?v("pause",16):v("play",16)),d&&(d.style.width=`${s}%`),y&&(y.textContent=o||a>0?Mt(a):Mt(i)),g&&(g.textContent=`${Q.playbackRate}x`),o?c.classList.add("playing"):c.classList.remove("playing")}}let u=document.getElementById("nexus-floating-audio-bar");if(u){let m=window.__nexusCurrentSubState?.selectedConversationId!==Q.conversationId,d=Q.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${Q.currentMessageId}"]`):!1;if(!!Q.currentSrc&&(m||!d)){u.style.display="flex";let g=u.querySelector(".js-floating-audio-toggle"),b=u.querySelector(".js-floating-audio-sender"),x=u.querySelector(".js-floating-audio-fill"),h=u.querySelector(".js-floating-audio-time"),I=u.querySelector(".js-floating-audio-speed");g&&(g.innerHTML=o?v("pause",18):v("play",18)),b&&(b.innerHTML=`${v("mic",13)} <span>${P(Q.senderName||"Nota de voz")}</span>`),x&&(x.style.width=`${s}%`),h&&(h.textContent=`${Mt(a)} / ${Mt(i)}`),I&&(I.textContent=`${Q.playbackRate}x`)}else u.style.display="none"}},e=Q.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),Q.currentSrc=null,Q.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function os(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,no();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${v("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${v("mic",13)} <span>Nota de voz</span>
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
        ${v("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=Q.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));Q.audio.duration&&(Q.audio.currentTime=s*Q.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),Q.playbackRate===1?Q.playbackRate=1.5:Q.playbackRate===1.5?Q.playbackRate=2:Q.playbackRate=1,Q.audio.playbackRate=Q.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${Q.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),Q.audio.pause(),Q.currentSrc=null,Q.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;Q.conversationId&&o&&i&&o.selectedConversationId!==Q.conversationId&&(o.selectedConversationId=Q.conversationId,i())}))}function is(t=document,e){no(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",u=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",c=o.querySelector(".js-wa-audio-toggle"),m=o.querySelector(".js-wa-audio-fill"),d=o.querySelector(".js-wa-audio-track"),y=o.querySelector(".js-wa-audio-time"),g=o.querySelector(".js-wa-audio-speed");if(!(!c||!u)){if(Q.currentMessageId===a&&Q.currentSrc===u){let b=Q.audio,x=!b.paused&&!b.ended;c.innerHTML=x?v("pause",16):v("play",16),x&&o.classList.add("playing");let h=b.duration||0,I=b.currentTime||0,z=h>0?I/h*100:0;m&&(m.style.width=`${z}%`),y&&(y.textContent=x||I>0?Mt(I):Mt(h)),g&&(g.textContent=`${Q.playbackRate}x`)}c.addEventListener("click",b=>{b.stopPropagation();let x=Q.audio;Q.currentSrc===u?x.paused?x.play().catch(()=>{}):x.pause():(x.pause(),Q.currentSrc=u,Q.currentMessageId=a,Q.conversationId=e?.selectedConversationId||null,Q.senderName=s,x.src=u,x.playbackRate=Q.playbackRate,x.play().catch(()=>{}))}),d?.addEventListener("click",b=>{b.stopPropagation();let x=Q.audio;Q.currentSrc!==u&&(x.pause(),Q.currentSrc=u,Q.currentMessageId=a,Q.conversationId=e?.selectedConversationId||null,Q.senderName=s,x.src=u,x.playbackRate=Q.playbackRate);let h=d.getBoundingClientRect(),I=b.clientX-h.left,z=Math.max(0,Math.min(1,I/h.width));x.duration&&(x.currentTime=z*x.duration),x.paused&&x.play().catch(()=>{})}),g?.addEventListener("click",b=>{b.stopPropagation(),Q.playbackRate===1?Q.playbackRate=1.5:Q.playbackRate===1.5?Q.playbackRate=2:Q.playbackRate=1,Q.audio.playbackRate=Q.playbackRate,g.textContent=`${Q.playbackRate}x`})}})}function ss(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${v("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${v("close",15)}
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
            ${v("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let u=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",u),a.querySelector("#btn-cancel-edit")?.addEventListener("click",u),a.addEventListener("click",m=>{m.target===a&&u()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async m=>{m.preventDefault();let d=s.value.trim();if(!d)return;let y=a.querySelector("#btn-submit-edit");y.disabled=!0,y.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:d})}),u(),await i(),C("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(g){y.disabled=!1,y.textContent="Guardar Cambios",C("Error al editar",g.message||"No se pudo editar el mensaje","danger")}})}function rs(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${P(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function cs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),u=s?JSON.parse(s)?.token:"";u&&a.setRequestHeader("Authorization",`Bearer ${u}`);let c=localStorage.getItem("turbonetwork_active_tenant")||"";c&&a.setRequestHeader("x-tenant-id",c)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var We=null,Va=!1,Ga=new WeakMap,Bn=!1,vt="",ft=null,st=0,Ja=null;function ls(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function ao(){document.getElementById("wa-conn-banner")?.remove()}function ds(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${v("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${v("close",14)}</button>
  `}function Ka(t){if(!t)return;if(t==="connected"){ft!==null&&(window.clearTimeout(ft),ft=null);let o=Bn&&vt!==""&&vt!=="connected";Bn=!0,vt=t,ao(),o&&C("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=vt==="connected"||Bn;if(vt=t,!e)return;ds(t),ft!==null&&window.clearTimeout(ft);let n=t==="awaiting_scan"||t==="disconnected";ft=window.setTimeout(()=>{if(ft=null,vt!=="connected"){ls();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function qn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(st=0);let o=n>=260||st>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=st>0?String(st):"",i.style.display=st>0?"inline-flex":"none")}function us(){Va||(Va=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&We){t.stopPropagation();let u=n.getAttribute("data-id");if(!u)return;n.disabled=!0;try{await We.apiFetch(`/api/inbox/messages/${u}/retry`,{method:"POST"}),await We.refreshInbox()}catch(c){n.disabled=!1,C("No se pudo reintentar",c.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let u=o.closest(".wa-media-failed"),c=u?Ga.get(u):void 0;if(u&&c){let m=`r=${Date.now()}`;u.innerHTML=c.replace(/(src=")([^"]+)(")/g,(d,y,g,b)=>`${y}${g}${g.includes("?")?"&":"?"}${m}${b}`),u.classList.remove("wa-media-failed"),u.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&We){t.stopPropagation(),We.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){ao();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),c=u?.getAttribute("data-for");u?.remove();let m=i.getAttribute("data-id")||"";if(c===m)return;let d=document.createElement("div");d.id="msg-reaction-popover",d.className="msg-reaction-popover",d.setAttribute("data-for",m),d.setAttribute("role","menu"),d.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(b=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${b}" aria-label="Reaccionar con ${b}">${b}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${v("close",13)}</button>`,document.body.appendChild(d);let y=i.getBoundingClientRect(),g=d.offsetWidth||260;d.style.top=`${Math.max(8,y.top-48)}px`,d.style.left=`${Math.min(window.innerWidth-g-8,Math.max(8,y.left-g/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&We){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),c=u?.getAttribute("data-for"),m=a.getAttribute("data-emoji")||"";if(u?.remove(),!c)return;try{await We.apiFetch(`/api/inbox/messages/${c}/reaction`,{method:"POST",body:JSON.stringify({emoji:m})}),await We.refreshInbox()}catch(d){C("No se pudo reaccionar",d.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&We){t.stopPropagation();let u=document.getElementById("chat-messages-scroller"),c=u?.scrollHeight??0,m=u?.scrollTop??0;s.disabled=!0,We.sub.messageLimit=(We.sub.messageLimit||250)+250;try{await We.refreshInbox();let d=document.getElementById("chat-messages-scroller");d&&(d.scrollTop=d.scrollHeight-c+m)}catch(d){C("No se pudieron cargar mensajes anteriores",d.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let u=document.getElementById("chat-messages-scroller");u&&u.scrollTo({top:u.scrollHeight,behavior:"smooth"}),st=0,qn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Ga.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Hn(!0))},!0))}function oo(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(We={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},us(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let l=String(e.connections.wa_qr_status);l!==vt&&Ka(l)}Ja!==e.selectedConversationId&&(st=0,Ja=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",qn,{passive:!0}),window.setTimeout(qn,60);let u=[],c=-1,m=document.getElementById("chat-search-input"),d=document.getElementById("chat-search-count"),y=l=>{u.forEach(f=>f.classList.remove("chat-search-current"));let p=u[c];p&&(p.classList.add("chat-search-current"),l&&p.scrollIntoView({block:"center",behavior:"smooth"})),d&&(d.textContent=u.length>0?`${c+1} de ${u.length}`:m?.value.trim()?"Sin resultados":"")},g=l=>{document.querySelectorAll(".chat-search-hit").forEach(f=>f.classList.remove("chat-search-hit","chat-search-current")),u=[];let p=(e.messageSearch?.query||"").trim().toLowerCase();p&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(f=>{(f.textContent||"").toLowerCase().includes(p)&&(f.classList.add("chat-search-hit"),u.push(f))}),c=u.length>0?u.length-1:-1,y(l)},b=l=>{u.length!==0&&(c=(c+l+u.length)%u.length,y(!0))},x=document.getElementById("btn-toggle-conv-bot-mode");if(x){let l=Number(x.dataset.convId||0),p=l>0?it.get(l):void 0;jn(p||"bot"),l>0&&n(`/api/bot/conversations/${l}/state`).then(f=>{let E=f?.state?.mode||"bot";it.set(l,E),jn(E)}).catch(()=>{}),x.addEventListener("click",async()=>{if(!l)return;let E=(x.dataset.mode||"bot")==="bot"?"human":"bot";try{let S=(await n(`/api/bot/conversations/${l}/mode`,{method:"PUT",body:JSON.stringify({mode:E})}))?.state?.mode||E;it.set(l,S),jn(S),C(S==="human"?"Atenci\xF3n Humana":"Bot Activo",S==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(k){C("Error",k.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Wn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Ft()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Ft()}),Yn(),Qn(()=>{e.mobileView="list",a()}),Zn(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let p=l.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${l.id}/status`,{method:"PATCH",body:JSON.stringify({status:p})}),l.conversation_status=p,C(p==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(f){C("Error",f.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let l=e.conversations.find(p=>p.id===e.selectedConversationId);l&&Ut(l,async()=>{await o()})});let h=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l?.octuvia_conversation_id)return;let p=Date.now();p-h<8e3||(h=p,n(`/api/inbox/conversations/${l.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let l=!e.messageSearch?.open;e.messageSearch={open:l,query:l&&e.messageSearch?.query||""},a(),l&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>b(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>b(-1));let I=null;m?.addEventListener("input",()=>{e.messageSearch={open:!0,query:m.value},I!==null&&window.clearTimeout(I),I=window.setTimeout(()=>g(!0),180)}),m?.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),b(l.shiftKey?-1:1)):l.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&g(!1),sn(),Zi(),os({sub:e,rerender:a}),is(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ke.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(l=>{l.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let z=l=>{let p=document.getElementById("chat-composer-input"),f=document.getElementById("slash-command-popover");if(f&&(f.style.display="none"),l.media_type&&l.media_type!=="none"&&l.media_url){e.pendingAttachment={media_type:l.media_type,media_url:l.media_url,media_filename:l.media_filename||`${l.shortcut}`,media_mimetype:l.media_mimetype||"application/octet-stream"},a();let E=document.getElementById("chat-composer-input");E&&(E.value=l.body,E.focus())}else p&&(p.value=l.body,p.focus())},r=0,L=!1,T=null,A=async(l=!1)=>{if(L)return;if(!document.querySelector(".inbox-workspace-100vh")){sn();return}L=!0;let p=document.activeElement,f=p&&(p.id==="inbox-search-input"||p.id==="chat-composer-input"||p.id==="new-conv-note-input");try{let E=!1;try{let oe=await n("/api/inbox/sync-status"),Y=!!e.waSync?.active;if(e.waSync=oe,oe.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Ie,detail:Pe,title:Ye}=Ya(oe),Fe=document.getElementById("wa-sync-title"),He=document.getElementById("wa-sync-detail"),Ve=document.getElementById("wa-sync-bar-fill");Fe&&(Fe.textContent=Ye),He&&(He.textContent=Pe),Ve&&(Ve.style.width=`${Ie}%`)}if(!l&&Date.now()-r<2e3)return}else if(Y){E=!0;let ge=document.getElementById("wa-sync-banner");ge&&ge.remove()}}catch{}r=Date.now();let k=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",S=await n(k);if(Lt===0)Lt=S.messages.reduce((oe,Y)=>Math.max(oe,Y.id),0);else{let oe=S.messages.filter(Y=>Y.id>Lt&&Y.sender_type==="contact");if(oe.length>0){let Y=oe[oe.length-1];Lt=S.messages.reduce((ge,Ie)=>Math.max(ge,Ie.id),0),es(Y.sender_name,Y.body),C(`Mensaje de ${Y.sender_name}`,Y.body||"Nuevo archivo o nota de voz recibido.","info")}else Lt=Math.max(Lt,S.messages.reduce((Y,ge)=>Math.max(Y,ge.id),0))}let ne=S.messages.length!==e.messages.length,de=(S.messages[S.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),pe=S.messages.some(oe=>{let Y=e.messages.find(ge=>ge.id===oe.id);return Y&&(Y.delivery_status!==oe.delivery_status||JSON.stringify(Y.reactions_json||[])!==JSON.stringify(oe.reactions_json||[]))}),xe=S.conversations.some(oe=>{let Y=e.conversations.find(ge=>ge.id===oe.id);return Y&&Y.unread_count!==oe.unread_count});if(ne||de||pe||xe||E||S.conversations.length!==e.conversations.length){let oe=document.activeElement?.id==="chat-composer-input",Y=document.getElementById("chat-composer-input")?.value||"",ge=document.getElementById("chat-composer-input")?.selectionStart??Y.length,Ie=document.getElementById("chat-composer-input")?.selectionEnd??Y.length,Ye=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Fe=document.getElementById("chat-messages-scroller"),He=Fe?.scrollTop??0,Ve=Fe?Fe.scrollHeight-Fe.scrollTop-Fe.clientHeight<90:!0,Qe=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Ae=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",ct=document.activeElement?.id==="chat-search-input",ot=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ve&&e.selectedConversationId){let je=new Set(e.messages.map(dt=>dt.id));st+=S.messages.filter(dt=>!je.has(dt.id)&&dt.sender_type==="contact").length}e.conversations=S.conversations,e.messages=S.messages,e.selectedConversationId&&Ke.set(e.selectedConversationId,S.messages),e.connections=S.connections,e.quickReplies=S.quickReplies||e.quickReplies,e.tags=S.tags||e.tags,e.notes=S.notes||e.notes,a();let kt=document.querySelector(".inbox-conversations-list");kt&&Ye>0&&(kt.scrollTop=Ye);let jt=document.getElementById("chat-messages-scroller");if(jt&&(Ve?jt.scrollTop=jt.scrollHeight:jt.scrollTop=He),Qe){let je=document.getElementById("inbox-pc-dropdown-menu");je&&(je.style.display="flex")}if(ct){let je=document.getElementById("chat-search-input");if(je){je.focus();try{je.setSelectionRange(je.value.length,je.value.length)}catch{}}}if(Ae){let je=document.getElementById("chat-emoji-picker-popover"),dt=document.getElementById("btn-toggle-emoji-picker");if(je){je.style.display="flex",dt&&dt.setAttribute("aria-expanded","true");let Dn=je.querySelector(`.chat-emoji-tab[data-emoji-cat="${ot}"]`);Dn&&ot!=="freq"&&Dn.click()}}let lt=document.getElementById("chat-composer-input");if(lt&&(Y&&(lt.value=Y),oe||f)){lt.focus();try{lt.setSelectionRange(ge,Ie)}catch{}}}}catch{}finally{L=!1}};if(typeof EventSource<"u")try{Rt=new EventSource("/api/inbox/events"),Rt.addEventListener("inbox",l=>{try{let p=l.data?JSON.parse(l.data):null;if(p?.type==="connection_status"){Ka(String(p.status||""));let f=document.getElementById("inbox-wa-live-pill"),E=document.getElementById("inbox-wa-live-label");if(f&&E){let k=p.status==="connected"?"#10b981":"#f59e0b";f.style.setProperty("--tag-color",k),E.textContent=p.status==="connected"?"WhatsApp en vivo":p.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{A(!0)},25)})}catch{}on=window.setInterval(()=>{document.hidden||A(!1)},1200);let B=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",l=>{l.stopPropagation(),B&&(B.style.display=B.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{B&&(B.style.display="none")});let N=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{N&&(N.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{N&&(N.style.display="none")}),N?.addEventListener("click",l=>{l.target===N&&(N.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(l=>{l.addEventListener("click",async()=>{B&&(B.style.display="none"),N&&(N.style.display="none");try{let p=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),C(p.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",p.message||`${p.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,p.synced?"success":"info")}catch(p){C("Error al sincronizar WhatsApp",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(l=>{l.addEventListener("click",async()=>{B&&(B.style.display="none"),N&&(N.style.display="none");try{let p=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),C(p.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",p.message||(p.synced?`Se sincronizaron ${p.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),p.synced?"success":"info")}catch(p){C("Error al sincronizar Instagram",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(l=>{l.addEventListener("click",async()=>{B&&(B.style.display="none"),N&&(N.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),C("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(p){C("Error al sincronizar redes",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(l=>{l.addEventListener("click",async()=>{B&&(B.style.display="none"),N&&(N.style.display="none");try{let p=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),C("Facebook Sincronizado",`Se descargaron ${p.syncedConversations} chats y ${p.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(p){C("Error al sincronizar Facebook",p.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(l=>{l.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(l=>{l.addEventListener("click",()=>{B&&(B.style.display="none"),N&&(N.style.display="none"),tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:z})})}),document.querySelectorAll(".js-opt-tags").forEach(l=>{l.addEventListener("click",()=>{B&&(B.style.display="none"),N&&(N.style.display="none"),Pt({sub:e,apiFetch:n,refreshInbox:o})})});let se=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await zt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let p=document.getElementById("global-form-dialog");if(!p)return;p.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${v("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${v("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${v("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let f=()=>p.close();p.querySelector("#close-broadcast-modal")?.addEventListener("click",f),p.querySelector("#cancel-broadcast-modal")?.addEventListener("click",f),p.querySelector("#broadcast-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let k=p.querySelector("#broadcast-message-text").value.trim();try{let S=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:k})});f(),await o(),C("Difusi\xF3n enviada",`Mensaje masivo enviado a ${S.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(S){C("Error en difusi\xF3n masiva",S.message,"danger")}}),p.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(l=>{l.addEventListener("click",async()=>{B&&(B.style.display="none"),N&&(N.style.display="none"),await se()})}),document.querySelectorAll(".js-filter-channel").forEach(l=>{l.addEventListener("click",()=>{let p=l.getAttribute("data-channel")||"all";e.channelFilter=p,p!=="whatsapp"&&p!=="all"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(l=>{l.addEventListener("click",()=>{e.accountFilter=l.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(l=>{l.addEventListener("click",()=>{let p=l.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===p?"":p,a()})});let M=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let p=document.getElementById("inbox-search-collapse"),f=document.getElementById("btn-toggle-inbox-search");p&&f?(p.classList.add("is-open"),f.classList.add("is-open"),f.setAttribute("aria-expanded","true"),f.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),M?.addEventListener("input",()=>{e.searchQuery=M.value,a();let l=document.getElementById("inbox-search-input");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("click",()=>{let p=Number(l.getAttribute("data-conv-id"));if(e.selectedConversationId===p)return;e.selectedConversationId=p,e.messageLimit=250,e.messageSearch={open:!1,query:""};let f=e.conversations.find(E=>E.id===p);f&&(f.unread_count=0),Ke.has(p)?(e.messages=Ke.get(p),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${p}/messages?limit=250`).then(E=>{let k=Ke.get(p)?.length??-1;Ke.set(p,E),e.selectedConversationId===p&&(E.length!==k||e.messages.length!==E.length)&&(e.messages=E,a())}).catch(()=>{}),n(`/api/inbox/conversations/${p}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Xa(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()});let D=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];D&&Ua({conv:D,customer:tn(D),users:e.users,apiFetch:n,refreshInbox:o,onSwitchTab:l=>{e.crmRightTab=l,e.sideDrawerTab=l==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",l=>{if(l.target?.closest("#btn-unpin-conv-msg"))return;let p=l.currentTarget.dataset.msgId;if(!p)return;let f=document.querySelector(`.chat-msg-row[data-id="${p}"]`);f&&(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>f.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async l=>{if(l.stopPropagation(),!!D)try{await n(`/api/inbox/conversations/${D.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let F=window;F.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let l=document.getElementById("chat-emoji-picker-popover");if(l&&l.style.display==="flex")return;let p=document.getElementById("chat-attach-submenu");p&&p.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},F.__turboEscCloseChatBound||(F.__turboEscCloseChatBound=!0,document.addEventListener("keydown",l=>{l.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||F.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-copy-loc-coords").forEach(l=>{l.addEventListener("click",async p=>{p.stopPropagation();let f=l.dataset.coords||"";if(f)try{await navigator.clipboard.writeText(f),C("Coordenadas copiadas",f,"success")}catch{C("Coordenadas",f,"info")}})});let ee=!1;document.querySelectorAll(".inchat-ticket-widget").forEach(l=>{let p=l,f=Number(p.dataset.ticketId||0),E=p.dataset.ticketCode||`TKT-${String(f).padStart(4,"0")}`,k=p.dataset.ticketCategory||"Soporte T\xE9cnico",S=p.dataset.ticketCustomer||D?.contact_name||"",ne=p.dataset.ticketDesc||"",de=p.querySelector(".inchat-tkt-edit-box");p.querySelector(".js-inchat-tkt-edit-toggle")?.addEventListener("click",oe=>{oe.stopPropagation(),de&&(de.style.display=de.style.display==="none"?"flex":"none")});let pe=async oe=>{if(!(!f||!D||ee)){ee=!0;try{await n(`/api/bot/tickets/${f}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe)});let Y=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),ge=Zt({id:f,code:E,subject:oe.subject,category:k,priority:oe.priority,status:oe.status,customerName:S,assignedTechnician:oe.assignedTechnician,description:ne,updatedAt:new Date().toISOString()},Y),Ie=yt(oe.status),Pe=`\u{1F3AB} Ticket #${E} \u2014 Estado: ${Ie}${oe.assignedTechnician?` \xB7 T\xE9cnico: ${oe.assignedTechnician}`:""}`;await n(`/api/inbox/conversations/${D.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:Pe,media_type:"image",media_url:ge,media_filename:`${E.toLowerCase()}.jpg`,media_mimetype:"image/jpeg",metadata:{widget_type:"ticket",ticket_id:String(f),ticket_code:E,ticket_subject:oe.subject,ticket_category:k,ticket_priority:oe.priority,ticket_status:oe.status,ticket_technician:oe.assignedTechnician,ticket_customer:S,ticket_description:ne}})}),C(`Ticket #${E} actualizado`,`Estado: ${Ie} \u2014 Tarjeta Reels enviada al cliente.`,"success"),await o()}catch(Y){C("Error actualizando ticket",Y.message,"danger")}finally{ee=!1}}},xe=p.querySelector(".js-inchat-tkt-status");xe?.addEventListener("change",()=>{let oe=p.querySelector(".js-inchat-edit-subject")?.value?.trim()||p.querySelector(".inchat-tkt-subject")?.textContent?.trim()||"Soporte T\xE9cnico",Y=p.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",ge=p.querySelector(".js-inchat-edit-priority")?.value||"normal";pe({status:xe.value,subject:oe,assignedTechnician:Y,priority:ge})}),p.querySelector(".js-inchat-tkt-save")?.addEventListener("click",()=>{let oe=p.querySelector(".js-inchat-edit-subject")?.value?.trim()||"Soporte T\xE9cnico",Y=p.querySelector(".js-inchat-edit-tech")?.value?.trim()||"",ge=p.querySelector(".js-inchat-edit-priority")?.value||"normal",Ie=xe?.value||"open";pe({status:Ie,subject:oe,assignedTechnician:Y,priority:ge})})}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("contextmenu",p=>{let f=p;f.preventDefault(),f.stopPropagation();let E=Number(l.getAttribute("data-conv-id")),k=e.conversations.find(S=>S.id===E);k&&qa(f.clientX,f.clientY,{conv:k,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("contextmenu",p=>{let f=p;if(f.preventDefault(),f.stopPropagation(),!D)return;let E=Number(l.getAttribute("data-id")),k=e.messages.find(S=>S.id===E);k&&Pa(f.clientX,f.clientY,{conv:D,msg:k,apiFetch:n,refreshInbox:o,onReply:S=>{e.replyingTo={id:S.id,sender:S.sender_name||(S.sender_type==="contact"?D.contact_name:"Agente"),body:S.body||"",media_url:S.media_url,media_type:S.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:S=>{An({messageId:S.id,sender:S.sender_name||"Mensaje",body:S.body||"",mediaType:S.media_type||"none",mediaUrl:S.media_url||"",mediaFilename:S.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:S=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=S,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let ce=l=>{l&&l.addEventListener("click",()=>{let p=Number(l.dataset.customerId||0);p&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(p)})};ce(document.getElementById("btn-chat-open-customer-360")),ce(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let l=e.conversations.find(p=>p.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:l?.contact_name||"",phone:l?.contact_phone||l?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Pt({sub:e,apiFetch:n,refreshInbox:o})});let te=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(l=>{l.addEventListener("click",async()=>{if(!te)return;let p=l.getAttribute("data-tag-name")||"";if(!p)return;let f=wt(te.tags_json),k=f.some(S=>S.toLowerCase()===p.toLowerCase())?f.filter(S=>S.toLowerCase()!==p.toLowerCase()):[...f,p];try{await n(`/api/inbox/conversations/${te.id}/tags`,{method:"PUT",body:JSON.stringify({tags:k,assigned_user_id:te.assigned_user_id})}),await o()}catch(S){C("Error actualizando etiquetas",S.message,"danger")}})});let ie=document.getElementById("conv-assigned-user-select");ie?.addEventListener("change",async()=>{if(!te)return;let l=ie.value?Number(ie.value):null;try{await n(`/api/inbox/conversations/${te.id}/tags`,{method:"PUT",body:JSON.stringify({tags:wt(te.tags_json),assigned_user_id:l})}),await o(),C("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(p){C("Error asignando usuario",p.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(l=>{l.addEventListener("click",()=>{let p=Number(l.getAttribute("data-user-id")),f=e.users.find(ne=>ne.id===p);if(!f)return;let E=document.getElementById("global-form-dialog");if(!E)return;let k=wt(f.tags_json),S=()=>{E.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${f.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${v("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(ne=>{let de=k.some(pe=>pe.toLowerCase()===ne.name.toLowerCase());return Ht(ne.name,e.tags,`interactive ${de?"active-filter":""} js-pick-user-tag`,`data-tag-name="${ne.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${v("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,E.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>E.close()),E.querySelectorAll(".js-pick-user-tag").forEach(ne=>{ne.addEventListener("click",()=>{let de=ne.getAttribute("data-tag-name")||"";k=k.some(xe=>xe.toLowerCase()===de.toLowerCase())?k.filter(xe=>xe.toLowerCase()!==de.toLowerCase()):[...k,de],S()})}),E.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${f.id}/tags`,{method:"PUT",body:JSON.stringify({tags:k})}),E.close(),await o(),C("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${f.full_name}.`,"success")}catch(ne){C("Error guardando etiquetas",ne.message,"danger")}})};S(),E.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async l=>{if(l.preventDefault(),!te)return;let p=document.getElementById("new-conv-note-input");if(!(!p||!p.value.trim()))try{await n(`/api/inbox/conversations/${te.id}/notes`,{method:"POST",body:JSON.stringify({content:p.value.trim()})}),p.value="",await o(),C("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(f){C("Error guardando nota",f.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let p=Number(l.getAttribute("data-note-id")),f=e.notes.find(k=>k.id===p);if(!f)return;let E=document.getElementById("global-form-dialog");E&&(E.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${f.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,E.querySelector("#cancel-edit-note")?.addEventListener("click",()=>E.close()),E.querySelector("#edit-note-modal-form")?.addEventListener("submit",async k=>{k.preventDefault();let S=E.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${f.id}`,{method:"PUT",body:JSON.stringify({content:S})}),E.close(),await o()}),E.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let p=Number(l.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${p}`,{method:"DELETE"}),await o()}catch(f){C("Error eliminando nota",f.message,"danger")}})});let j=document.getElementById("chat-composer-input"),w=document.getElementById("chat-composer-form"),le=document.getElementById("slash-command-popover"),ve=document.getElementById("slash-command-list"),ye=document.getElementById("chat-direct-file-input"),re=document.getElementById("chat-emoji-picker-popover"),O=document.getElementById("chat-emoji-lib-host"),be=document.getElementById("chat-sticker-panel"),W=document.getElementById("chat-sticker-file-input"),$e=document.getElementById("btn-toggle-emoji-picker"),_e=document.getElementById("chat-attach-submenu"),Be=document.getElementById("btn-attach-media-file"),Xe=document.getElementById("chat-gallery-file-input"),Ge=document.getElementById("chat-camera-file-input"),$=document.getElementById("chat-document-file-input"),_=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(C("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,H=()=>{_e&&_e.style.display!=="none"&&(_e.style.display="none",Be?.setAttribute("aria-expanded","false"),Be?.classList.remove("is-open"))},J=()=>{re&&re.style.display!=="none"&&(re.style.display="none",$e?.setAttribute("aria-expanded","false"))},ke=l=>{let p=document.getElementById("chat-composer-input");if(!p||!l)return;if(p.disabled){_();return}let f=p.selectionStart??p.value.length,E=p.selectionEnd??p.value.length;p.value=p.value.slice(0,f)+l+p.value.slice(E);let k=f+l.length;p.focus();try{p.setSelectionRange(k,k)}catch{}p.dispatchEvent(new Event("input",{bubbles:!0}))},Le=()=>{if(!O)return;let l=document.documentElement.classList.contains("dark"),p=O.querySelector("emoji-picker");p||(p=document.createElement("emoji-picker"),p.i18n=Aa,p.locale="es",p.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",p.addEventListener("emoji-click",f=>{let E=f?.detail?.unicode||"";E&&ke(E)}),O.innerHTML="",O.appendChild(p)),p.classList.toggle("dark",l),p.classList.toggle("light",!l)},Ee={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Re=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],nt=(l,p,f)=>{let E=document.createElement("canvas");E.width=512,E.height=512;let k=E.getContext("2d");return k?(k.clearRect(0,0,512,512),k.save(),k.beginPath(),k.roundRect(36,36,440,440,96),k.fillStyle=f,k.fill(),k.lineWidth=18,k.strokeStyle="#ffffff",k.stroke(),k.restore(),k.textAlign="center",k.textBaseline="middle",k.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',k.fillText(l,256,215),k.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',k.fillStyle="#ffffff",k.fillText(p,256,395),E.toDataURL("image/webp",.92)):""},xt=l=>new Promise((p,f)=>{if(l.type==="image/webp"&&l.size<=512*1024){let S=new FileReader;S.onload=()=>p(String(S.result||"")),S.onerror=()=>f(new Error("No se pudo leer el archivo WebP.")),S.readAsDataURL(l);return}let E=URL.createObjectURL(l),k=new Image;k.onload=()=>{try{let S=document.createElement("canvas");S.width=512,S.height=512;let ne=S.getContext("2d");if(!ne){URL.revokeObjectURL(E),f(new Error("Canvas no disponible."));return}ne.clearRect(0,0,512,512);let de=Math.min(480/k.width,480/k.height),pe=Math.round(k.width*de),xe=Math.round(k.height*de),oe=Math.round((512-pe)/2),Y=Math.round((512-xe)/2);ne.drawImage(k,oe,Y,pe,xe);let ge=S.toDataURL("image/webp",.92);URL.revokeObjectURL(E),p(ge)}catch(S){URL.revokeObjectURL(E),f(S)}},k.onerror=()=>{URL.revokeObjectURL(E),f(new Error("Imagen no v\xE1lida para sticker."))},k.src=E}),Je=async(l,p="sticker.webp")=>{let f=e.conversations.find(pe=>pe.id===e.selectedConversationId);if(!f||!l)return;re&&(re.style.display="none",$e?.setAttribute("aria-expanded","false"));let E=e.replyingTo?.id||null,k=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",ne=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let pe=await n(`/api/inbox/conversations/${f.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:l,media_filename:p,media_mimetype:"image/webp",reply_to_id:E,reply_to_sender:k,reply_to_body:S,reply_to_media_url:ne,reply_to_media_type:de})});if(pe?.message?.id&&(e.lastSentMessageId=pe.message.id),await o(),e.lastSentMessageId){let xe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);xe&&xe.scrollIntoView({behavior:"smooth",block:"end"})}}catch(pe){C("Error al enviar sticker",pe.message,"danger")}},R=null,U=async()=>{if(!be)return;if(O&&(O.style.display="none"),be.style.display="flex",!R)try{R=(await n("/api/inbox/stickers")).stickers||[]}catch{R=[]}let l=R.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${R.map(f=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${P(f.media_url)}" data-sticker-name="${P(f.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${P(f.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",p=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Re.map(f=>{let E=nt(f.emoji,f.label,f.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${E}" data-sticker-name="sticker_${f.id}.webp" title="Enviar sticker ${P(f.label)}">
              <img src="${E}" alt="${P(f.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;be.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${v("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${l}
        ${p}
      </div>
    `,be.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",f=>{f.stopPropagation(),W?.click()}),be.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(f=>{f.addEventListener("click",E=>{E.stopPropagation();let k=f.getAttribute("data-sticker-url")||"",S=f.getAttribute("data-sticker-name")||"sticker.webp";Je(k,S)})})},V=l=>{if(l==="stickers"){O&&(O.style.display="none"),U();return}be&&(be.style.display="none"),O&&(O.style.display="block",Le())};if(W&&W.addEventListener("change",async()=>{let l=W.files?.[0];if(W.value="",!!l)try{let p=await xt(l);R=null,await Je(p,`sticker_${Date.now()}.webp`)}catch(p){C("Error al crear sticker",p.message,"danger")}}),re&&$e){$e.addEventListener("click",p=>{if(p.stopPropagation(),_())return;if(H(),re.style.display==="flex")J();else{re.style.display="flex",$e.setAttribute("aria-expanded","true");let E=re.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";V(E)}}),re.addEventListener("click",p=>{p.stopPropagation()}),re.querySelectorAll(".chat-emoji-tab").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();let E=p.getAttribute("data-emoji-cat")||"emojis";re.querySelectorAll(".chat-emoji-tab").forEach(k=>{k.classList.remove("active"),k.setAttribute("aria-selected","false")}),p.classList.add("active"),p.setAttribute("aria-selected","true"),V(E)})});let l=window;l.__turboEmojiDocListenersBound||(l.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let p=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");p&&p.style.display==="flex"&&(p.style.display="none",f?.setAttribute("aria-expanded","false"));let E=document.getElementById("chat-attach-submenu"),k=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",k?.setAttribute("aria-expanded","false"),k?.classList.remove("is-open"))}),document.addEventListener("keydown",p=>{if(p.key==="Escape"){let f=document.getElementById("chat-emoji-picker-popover"),E=document.getElementById("btn-toggle-emoji-picker");f&&f.style.display==="flex"&&(f.style.display="none",E?.setAttribute("aria-expanded","false"),E?.focus());let k=document.getElementById("chat-attach-submenu"),S=document.getElementById("btn-attach-media-file");k&&k.style.display!=="none"&&(k.style.display="none",S?.setAttribute("aria-expanded","false"),S?.classList.remove("is-open"),S?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",l=>{l.stopPropagation(),!_()&&(J(),H(),tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:z}))}),Be?.addEventListener("click",l=>{if(l.stopPropagation(),_())return;if(J(),!_e){ye?.click();return}_e.style.display==="grid"||_e.style.display==="flex"?H():(_e.style.display="grid",Be.setAttribute("aria-expanded","true"),Be.classList.add("is-open"))}),_e?.addEventListener("click",l=>{l.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{H(),Xe?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{H(),Ge?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{H(),$?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{H(),tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:z})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{H();let l=e.conversations.find(p=>p.id===e.selectedConversationId);l&&Ut(l,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{H();let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let p=()=>{Ut(l,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){p();return}C("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async f=>{let E=Number(f.coords.latitude.toFixed(6)),k=Number(f.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${l.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${E}, ${k}`,location:{latitude:E,longitude:k,name:"Mi ubicaci\xF3n actual"}})}),C("Ubicaci\xF3n enviada",`${E}, ${k}`,"success"),await o()}catch(S){C("Error enviando ubicaci\xF3n",S.message,"danger")}},()=>{p()},{enableHighAccuracy:!0,timeout:8e3})});let q=async l=>{if(l){if(l.type.startsWith("image/")){let p=e.conversations.find(f=>f.id===e.selectedConversationId);ln({imageFile:l,onSend:async f=>{if(!p)return;let E=e.replyingTo?.id||null,k=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",ne=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let pe=await n(`/api/inbox/conversations/${p.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:E,reply_to_sender:k,reply_to_body:S,reply_to_media_url:ne,reply_to_media_type:de})});if(pe?.message?.id&&(e.lastSentMessageId=pe.message.id),await o(),e.lastSentMessageId){let xe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);xe&&(xe.scrollIntoView({behavior:"smooth",block:"end"}),xe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{xe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===pe?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(pe){C("Error enviando imagen",pe.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let p=await nn(l);e.pendingAttachment={media_type:Fa(l.type),media_url:p,media_filename:l.name,media_mimetype:l.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(p){C("Error adjuntando archivo",p.message,"danger")}}};[ye,Xe,Ge,$].forEach(l=>{l?.addEventListener("change",async()=>{let p=l.files?.[0];l.value="",await q(p)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:z})});let G=0,K=()=>{if(!j||!le||!ve)return;let p=j.value.trim();if(!p.startsWith("/")){le.style.display="none";return}let f=p.slice(1).trim().toLowerCase(),E=e.quickReplies.filter(k=>k.shortcut.toLowerCase().includes(f)||k.title.toLowerCase().includes(f)||k.body.toLowerCase().includes(f));if(E.length===0){ve.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${f}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${v("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,ve.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{tt({sub:e,apiFetch:n,refreshInbox:o,onSelect:z})}),le.style.display="flex";return}G=0,ve.innerHTML=E.map((k,S)=>`
        <button type="button" class="slash-command-item ${S===0?"active":""} js-pick-slash-qr" data-qr-id="${k.id}" data-index="${S}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${k.shortcut}</span>
              <strong style="font-size:0.82rem;">${k.title}</strong>
              ${k.media_type&&k.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${v(Pn(k.media_type),10)}
                      <span>${qt(k.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${k.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),le.style.display="flex",ve.querySelectorAll(".js-pick-slash-qr").forEach(k=>{k.addEventListener("click",S=>{S.stopPropagation();let ne=Number(k.getAttribute("data-qr-id")),de=e.quickReplies.find(pe=>pe.id===ne);de&&z(de)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",l=>{if(l.stopPropagation(),!!j){if(le&&le.style.display==="flex"){le.style.display="none";return}j.value.trim().startsWith("/")||(j.value="/"),j.focus(),K()}});let X=()=>{let l=document.getElementById("btn-chat-action"),p=l?.querySelector(".chat-action-icon-send"),f=l?.querySelector(".chat-action-icon-mic"),E=!!j?.value.trim(),k=!!e.pendingAttachment;l&&p&&f&&(E||k?(l.classList.remove("is-mic"),l.classList.add("is-send"),l.title="Enviar mensaje",p.style.display="inline-flex",f.style.display="none"):(l.classList.remove("is-send"),l.classList.add("is-mic"),l.title="Grabar nota de voz",p.style.display="none",f.style.display="inline-flex"))},ae=null,Ce=[],me=!1,we=null,Te=0,ze=async()=>{let l=document.getElementById("btn-chat-action");if(l){if(me){ae&&ae.state!=="inactive"&&ae.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){C("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let p=await navigator.mediaDevices.getUserMedia({audio:!0});ae=new MediaRecorder(p),Ce=[],Te=0,me=!0,l.classList.add("is-recording"),l.title="Detener y enviar nota de voz";let f=document.createElement("div");f.id="live-recording-indicator",f.className="live-voice-recording-bar",f.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${v("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(f),we=window.setInterval(()=>{Te++;let k=Math.floor(Te/60),S=Te%60,ne=document.getElementById("recording-timer-text");ne&&(ne.textContent=`${k}:${S<10?"0":""}${S}`)},1e3),f.querySelector("#btn-cancel-recording")?.addEventListener("click",k=>{k.stopPropagation(),De(!0),p.getTracks().forEach(S=>S.stop())}),ae.ondataavailable=k=>{k.data.size>0&&Ce.push(k.data)},ae.onstop=async()=>{if(p.getTracks().forEach(k=>k.stop()),De(!1),Ce.length>0){let k=new Blob(Ce,{type:"audio/ogg; codecs=opus"}),S=new FileReader;S.onload=async()=>{let ne=String(S.result);e.pendingAttachment={media_type:"audio",media_url:ne,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},S.readAsDataURL(k)}},ae.start()}catch{me=!1,l.classList.remove("is-recording"),C("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},De=l=>{me=!1,we!==null&&(window.clearInterval(we),we=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),l&&(Ce=[])},fe=document.getElementById("composer-link-preview-box"),Oe="",Ue="",qe=null,rt=(l,p,f)=>{if(!fe)return;let E=l.title||p,k=l.description||"",S=l.image||"",ne=l.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(p)}&sz=128`;fe.style.display="block",fe.innerHTML=`
      <div class="composer-link-preview-bar">
        ${S?`
          <div class="composer-link-preview-thumb-box">
            <img src="${S}" alt="" class="composer-link-preview-thumb" onerror="this.src='${ne}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${ne}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${v("externalLink",11)} ${P(l.domain||p)}</span>
          </div>
          <strong class="composer-link-preview-title">${P(E)}</strong>
          ${k?`<p class="composer-link-preview-desc">${P(k)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${v("close",14)}
        </button>
      </div>
    `,fe.querySelector(".js-dismiss-link-preview")?.addEventListener("click",de=>{de.stopPropagation(),Ue=f,Oe="",fe.style.display="none",fe.innerHTML="",j?.focus()})},at=()=>{if(!fe||!j)return;let l=j.value||"",p=Qa(l);if(p.length===0){Oe="",fe.style.display="none",fe.innerHTML="";return}let f=p[0];if(f===Ue){fe.style.display="none";return}if(f===Oe&&fe.innerHTML){fe.style.display="block";return}Oe=f;let E=f;try{E=new URL(f).hostname.replace(/^www\./,"")}catch{}let k=Ot.get(f);if(k){rt(k,E,f);return}fe.style.display="block",fe.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${v("externalLink",11)} ${P(E)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${v("close",14)}
        </button>
      </div>
    `,fe.querySelector(".js-dismiss-link-preview")?.addEventListener("click",S=>{S.stopPropagation(),Ue=f,Oe="",fe.style.display="none",fe.innerHTML="",j?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(f)}`).then(S=>S.json()).then(S=>{Oe===f&&S&&!S.error&&(Ot.set(f,S),rt(S,E,f))}).catch(()=>{})};j?.addEventListener("input",()=>{K(),X(),j&&(j.style.height="auto",j.style.height=`${Math.min(j.scrollHeight,120)}px`),clearTimeout(qe),qe=setTimeout(at,320)}),j?.value.trim()&&at(),document.addEventListener("click",l=>{if(!le||le.style.display==="none")return;let p=l.target;!le.contains(p)&&p.id!=="btn-trigger-slash-menu"&&p!==j&&(le.style.display="none")}),j?.addEventListener("keydown",l=>{if(le&&le.style.display!=="none"){let p=Array.from(ve?.querySelectorAll(".slash-command-item")||[]);if(l.key==="Escape"){le.style.display="none";return}if(l.key==="ArrowDown"){l.preventDefault(),p.length>0&&(p[G]?.classList.remove("active"),G=(G+1)%p.length,p[G]?.classList.add("active"),p[G]?.scrollIntoView({block:"nearest"}));return}if(l.key==="ArrowUp"){l.preventDefault(),p.length>0&&(p[G]?.classList.remove("active"),G=(G-1+p.length)%p.length,p[G]?.classList.add("active"),p[G]?.scrollIntoView({block:"nearest"}));return}if(l.key==="Tab"||l.key==="Enter"&&!l.shiftKey){l.preventDefault();let f=p[G]||p[0];if(f){let E=Number(f.getAttribute("data-qr-id")),k=e.quickReplies.find(S=>S.id===E);if(k){z(k);return}}}}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),l.isComposing||l.keyCode===229)return;w?.requestSubmit()}});let po=async l=>{let p=l.clipboardData?.items;if(!(!p||p.length===0)){for(let f=0;f<p.length;f++){let E=p[f];if(E.type.indexOf("image")!==-1||E.kind==="file"&&E.type.startsWith("image/")){let k=E.getAsFile();if(k){l.preventDefault();try{let S=await nn(k);e.pendingAttachment={media_type:"image",media_url:S,media_filename:k.name||`captura_${Date.now()}.png`,media_mimetype:k.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),C("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(S){C("Error al procesar imagen pegada",S.message,"danger")}return}}}setTimeout(at,80)}};j?.addEventListener("paste",po),w?.addEventListener("submit",async l=>{if(l.preventDefault(),!te)return;if(Oe="",Ue="",fe&&(fe.style.display="none",fe.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!j?.value.trim()){ze();return}let E=j?.value.trim()||"",k=e.pendingAttachment;if(!E&&!k){j?.focus();return}j&&(j.value="",j.style.height="auto",j.focus()),e.pendingAttachment=null,le&&(le.style.display="none"),X();let S=e.replyingTo?.id||null,ne=e.replyingTo?.sender||"",de=e.replyingTo?.body||"",pe=e.replyingTo?.media_url||"",xe=e.replyingTo?.media_type||"none";e.replyingTo=null;let oe=new Date,Y=String(oe.getHours()).padStart(2,"0"),ge=String(oe.getMinutes()).padStart(2,"0"),Ie=-Date.now(),Pe=te.id,Ye={id:Ie,conversation_id:Pe,sender_type:"agent",sender_name:"Agente",body:E||(k?`[${k.media_type}]`:""),delivery_via:te.octuvia_conversation_id?"octuvia":"meta",time_label:`${Y}:${ge}`,media_type:k?.media_type||"none",media_url:k?.media_url||"",media_filename:k?.media_filename||"",media_mimetype:k?.media_mimetype||"",delivery_status:"queued",created_at:oe.toISOString(),reply_to_id:S,reply_to_sender:ne,reply_to_body:de,reply_to_media_url:pe,reply_to_media_type:xe};e.messages=[...e.messages,Ye],Ke.set(Pe,e.messages),te.last_message_text=E||k?.media_filename||"Archivo adjunto",te.last_message_time=`${Y}:${ge}`,e.lastSentMessageId=Ie,a(),document.querySelector(`.chat-msg-row[data-id="${Ie}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let He=`/api/inbox/conversations/${Pe}/messages`,Ve={body:E,media_type:k?.media_type||"none",media_url:k?.media_url||"",media_filename:k?.media_filename||"",media_mimetype:k?.media_mimetype||"",reply_to_id:S,reply_to_sender:ne,reply_to_body:de,reply_to_media_url:pe,reply_to_media_type:xe},Qe=!!(k&&k.media_url.length>7e5),Ae=Qe?rs(k?.media_filename||"archivo"):null,ct;try{ct=Qe?await cs(He,Ve,ot=>Ae?.update(ot)):await n(He,{method:"POST",body:JSON.stringify(Ve)})}finally{Ae?.done()}if(ct?.message?.id){let ot=ct.message;e.lastSentMessageId=ot.id;let kt=Ke.get(Pe)||e.messages,lt=kt.some(je=>je.id===ot.id)?kt.filter(je=>je.id!==Ie):kt.map(je=>je.id===Ie?ot:je);Ke.set(Pe,lt),e.selectedConversationId===Pe&&(e.messages=lt,a())}else o()}catch(He){let Qe=(Ke.get(Pe)||e.messages).map(Ae=>Ae.id===Ie?{...Ae,delivery_status:"failed"}:Ae);Ke.set(Pe,Qe),e.selectedConversationId===Pe&&(e.messages=Qe,a()),C("Error al enviar mensaje",He.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"Contacto",k=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ne=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:E,body:k,media_type:S,media_url:ne},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("dblclick",p=>{p.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"Contacto",k=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ne=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:E,body:k,media_type:S,media_url:ne},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let f=l.getAttribute("data-target-id");if(!f)return;let E=document.querySelector(`.chat-msg-row[data-id="${f}"]`);E?(E.scrollIntoView({behavior:"smooth",block:"center"}),E.classList.remove("chat-msg-highlight-pulse"),E.offsetWidth,E.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{E.classList.remove("chat-msg-highlight-pulse")},2600)):C("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();let f=Number(l.getAttribute("data-id")),E=l.getAttribute("data-sender")||"",k=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ne=l.getAttribute("data-media-url")||"",de=l.getAttribute("data-media-filename")||"";f&&An({messageId:f,sender:E,body:k,mediaType:S,mediaUrl:ne,mediaFilename:de,sub:e,apiFetch:n,refreshInbox:o})})});let Nn=document.getElementById("chat-messages-scroller");Nn&&Nn.addEventListener("contextmenu",l=>{let f=l.target?.closest(".chat-msg-row");if(!f)return;l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Ae=>Ae.remove());let E=Number(f.getAttribute("data-id")),k=f.getAttribute("data-sender")||"",S=f.getAttribute("data-body")||"",ne=f.getAttribute("data-media-type")||"none",de=f.getAttribute("data-media-url")||"",pe=f.getAttribute("data-media-filename")||"",xe=f.getAttribute("data-is-incoming")==="true",oe=f.getAttribute("data-is-deleted")==="true";if(!E||oe)return;let Y=document.createElement("div");Y.className="chat-msg-context-menu";let ge=!xe&&!oe&&(ne==="none"||!!S);Y.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${v("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${v("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${v("forward",14)}
          <span>Reenviar</span>
        </button>
        ${ge?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${v("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${v("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(Y);let Ie=195,Pe=ge?210:170,Ye=l.clientX,Fe=l.clientY;Ye+Ie>window.innerWidth&&(Ye=window.innerWidth-Ie-12),Fe+Pe>window.innerHeight&&(Fe=window.innerHeight-Pe-12),Y.style.left=`${Math.max(10,Ye)}px`,Y.style.top=`${Math.max(10,Fe)}px`;let He=()=>{Y.remove(),document.removeEventListener("click",Ve),document.removeEventListener("keydown",Qe)},Ve=Ae=>{Y.contains(Ae.target)||He()},Qe=Ae=>{Ae.key==="Escape"&&He()};setTimeout(()=>{document.addEventListener("click",Ve),document.addEventListener("keydown",Qe)},10),Y.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{He();let Ae=S||de;if(Ae)try{await navigator.clipboard.writeText(Ae),C("Copiado","Contenido copiado al portapapeles.","info")}catch{C("Error","No se pudo copiar al portapapeles.","danger")}}),Y.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{He(),e.replyingTo={id:E,sender:k,body:S,media_type:ne,media_url:de},a(),document.getElementById("chat-composer-input")?.focus()}),Y.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{He(),An({messageId:E,sender:k,body:S,mediaType:ne,mediaUrl:de,mediaFilename:pe,sub:e,apiFetch:n,refreshInbox:o})}),Y.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{He(),ss({messageId:E,currentBody:S,sub:e,apiFetch:n,refreshInbox:o})}),Y.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(He(),await zt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${E}`,{method:"DELETE"}),C("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(ct){C("Error al eliminar",ct.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",l=>{l.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let Ct=document.getElementById("chat-main-column"),Nt=document.getElementById("chat-dropzone-overlay");if(Ct&&Nt){let l=0;Ct.addEventListener("dragenter",p=>{p.preventDefault(),p.stopPropagation(),l++,Nt.style.display="flex"}),Ct.addEventListener("dragover",p=>{p.preventDefault(),p.stopPropagation()}),Ct.addEventListener("dragleave",p=>{p.preventDefault(),p.stopPropagation(),l--,l<=0&&(l=0,Nt.style.display="none")}),Ct.addEventListener("drop",async p=>{p.preventDefault(),p.stopPropagation(),l=0,Nt.style.display="none";let f=p.dataTransfer?.files;if(!f||f.length===0)return;let E=f[0];if(E.type.startsWith("image/")){let k=e.conversations.find(S=>S.id===e.selectedConversationId);ln({imageFile:E,onSend:async S=>{if(!k)return;let ne=e.replyingTo?.id||null,de=e.replyingTo?.sender||"",pe=e.replyingTo?.body||"",xe=e.replyingTo?.media_url||"",oe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let Y=await n(`/api/inbox/conversations/${k.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:S.caption||"",sender:"agent",media_type:"image",media_url:S.dataUrl,media_filename:S.filename,media_mimetype:"image/jpeg",reply_to_id:ne,reply_to_sender:de,reply_to_body:pe,reply_to_media_url:xe,reply_to_media_type:oe})});if(Y?.message?.id&&(e.lastSentMessageId=Y.message.id),await o(),e.lastSentMessageId){let ge=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ge&&(ge.scrollIntoView({behavior:"smooth",block:"end"}),ge.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ge.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===Y?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(Y){C("Error enviando imagen",Y.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let k=await nn(E);e.pendingAttachment={media_type:Fa(E.type),media_url:k,media_filename:E.name,media_mimetype:E.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(k){C("Error adjuntando archivo",k.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",se),document.querySelectorAll(".js-open-media-lightbox").forEach(l=>{l.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation();let f=l.getAttribute("data-media-type")||"image",E=l.getAttribute("data-media-url")||"",k=l.getAttribute("data-media-title")||"Archivo adjunto";E&&ts({mediaType:f,mediaUrl:E,mediaTitle:k})})});let zn=document.getElementById("chat-messages-scroller");zn&&ns(zn,l=>{e.replyingTo=l,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(C("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),to()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let l=document.getElementById("inbox-notification-banner");l&&(l.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(l=>{l.addEventListener("click",()=>{B&&(B.style.display="none"),N&&(N.style.display="none"),as({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),Yi().catch(()=>{})}function io(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(Gn({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{C("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),sn(),i.wa_active_mode==="qr"&&(an=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){sn();return}try{let s=(await n("/api/connections")).connections,u=e.connections?.wa_qr_status,c=e.connections?.wa_qr_session_code;if(u!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,C("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==u||s.wa_qr_session_code!==c){e.connections=s;let m=document.getElementById("wa-real-qr-img");m&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?m.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=u.connections,C(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(u){C("Error cambiando modalidad",u.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let u=document.getElementById("conn-wa-qr-phone")?.value,c=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:u})});e.connections=c.connections,C("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(u){C("Error generando QR",u.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await zt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,C("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){C("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),C("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-fb-token")?.value?.trim(),c=document.getElementById("conn-fb-page-id")?.value?.trim(),m=document.getElementById("conn-fb-page-name")?.value?.trim();try{let d=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:u,page_id:c,page_name:m})});e.connections=d.connections,C("Facebook Conectado y Verificado",`P\xE1gina "${d.pageName}" vinculada exitosamente. Se sincronizaron ${d.syncedConversations} chats y ${d.syncedMessages} mensajes.`,"success"),o()}catch(d){C("Error al verificar Facebook",d.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,C("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-ig-username")?.value?.trim(),c=document.getElementById("conn-ig-id")?.value?.trim(),m=document.getElementById("conn-ig-token")?.value?.trim();try{let d=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:u,account_id:c,token:m})});e.connections=d.connections,C("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(d){C("Error al verificar Instagram",d.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,C("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-tt-handle")?.value?.trim(),c=document.getElementById("conn-tt-key")?.value?.trim(),m=document.getElementById("conn-tt-token")?.value?.trim();try{let d=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:u,client_key:c,token:m})});e.connections=d.connections,C("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(d){C("Error al verificar TikTok",d.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,C("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){C("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=c=>document.getElementById(c)?.value?.trim(),s=c=>document.getElementById(c)?.checked,u={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let c=await n("/api/connections",{method:"PUT",body:JSON.stringify(u)});e.connections=c.connections,C("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(c){C("Error guardando conexiones",c.message,"danger")}}))}var Me={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function ps(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function rn(t,e={}){let n=ps(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),u={};try{u=s?JSON.parse(s):{}}catch{u={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(u.error||u.message||`Error HTTP ${a.status}`);return u}async function ro(){let t=Me.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Me.messageLimit||250}`:"/api/inbox",n=await rn(e);Me.conversations=n.conversations||[],Me.messages=n.messages||[],Me.connections=n.connections||null,Me.quickReplies=n.quickReplies||[],Me.tags=n.tags||[],Me.notes=n.notes||[],Me.users=n.users||[],!Me.selectedConversationId&&Me.conversations.length>0&&window.innerWidth>768&&(Me.selectedConversationId=Me.conversations[0].id)}function ms(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Me.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function co(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Me.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var so=null;function On(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;co(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&so===Me.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Za(Me,s,!0),ms(),oo({sub:Me,apiFetch:rn,refreshInbox:async()=>{await ro(),On()},goToConnectionsTab:()=>{let m=window;typeof m.switchTab=="function"&&m.switchTab("settings"),typeof m.switchConfigSubTab=="function"&&m.switchConfigSubTab("connections"),setTimeout(()=>{uo()},60)},rerender:()=>On()});let u=document.getElementById("chat-messages-scroller");if(u)if(!n||i){u.scrollTop=u.scrollHeight;let d=Date.now()+4e3,y=!0,g=()=>{y&&Date.now()<d&&(u.scrollTop=u.scrollHeight)};u.addEventListener("load",g,!0),u.addEventListener("loadedmetadata",g,!0);let b=()=>{y=!1};u.addEventListener("wheel",b,{passive:!0,once:!0}),u.addEventListener("touchmove",b,{passive:!0,once:!0})}else u.scrollTop=o;let c=document.querySelector(".inbox-conversations-list");c&&a>0&&(c.scrollTop=a),so=Me.selectedConversationId}function lo(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=eo(Me.connections,!0),io({sub:Me,apiFetch:rn,rerender:()=>lo()}))}var Rn=!1;async function gs(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Rn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Rn)&&(await ro(),Rn=!0),On()}catch(n){e.innerHTML=`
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
    `}}}async function uo(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Me.connections){let n=await rn("/api/connections");Me.connections=n.connections}lo()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?co(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:gs,mountConnections:uo,getState:()=>Me};})();
