"use strict";(()=>{function M(t,e,n="info"){let o=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,o);return}console.log(`[Toast ${o}] ${t}: ${e}`)}function Ot(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let o=document.createElement("dialog");o.id="omnichannel-confirm-dialog",o.className="crm-modal-surface",o.setAttribute("data-style","modern-clean"),o.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";o.innerHTML=`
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

${t.message}`))})}var Dn={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function w(t,e=16,n=""){let o=Dn[t]||Dn.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var Un={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function sn(t,e=18,n=""){return`<i class="${Un[t]||Un.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function lo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],u=(a.x+s.x)/2,r=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,u,r)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function zt(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),u=Math.min(a,s/2);t.beginPath(),t.moveTo(e+u,n),t.lineTo(e+o-u,n),t.quadraticCurveTo(e+o,n,e+o,n+u),t.lineTo(e+o,n+i-u),t.quadraticCurveTo(e+o,n+i,e+o-u,n+i),t.lineTo(e+u,n+i),t.quadraticCurveTo(e,n+i,e,n+i-u),t.lineTo(e,n+u),t.quadraticCurveTo(e,n,e+u,n),t.closePath()}function rn(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let u=new Image;u.onload=()=>{s(u)},u.src=String(a.result)},a.readAsDataURL(e);function s(u){let r=0,p="#10b981",c=7,y="none",g=[],b=[],x=[],v=null,_=!1,R=!1,d=null,L=0,T=0,I=0,j=0,q=0,A=0,B=36,O=0,Z=null,le=0,X=0,ie=0,F=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${w("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${w("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${w("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${w("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((H,D)=>`
                    <button type="button" class="wa-color-swatch ${D===0?"active":""}" style="background-color:${H};" data-color="${H}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${w("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${w("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${w("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${w("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${w("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${w("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${w("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${w("clock",16)}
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
              ${w("smile",18)}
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
            ${w("send",19)}
          </button>
        </footer>
      </div>
    `;let W=i.querySelector("#wa-photo-canvas"),h=W.getContext("2d"),we=i.querySelector("#wa-editor-viewport"),Se=i.querySelector("#wa-stickers-popover"),re=i.querySelector("#wa-caption-input"),z=i.querySelector("#wa-btn-delete-selected"),fe=i.querySelector("#wa-input-modal"),Q=i.querySelector("#wa-input-modal-title"),me=i.querySelector("#wa-input-modal-text"),ke=i.querySelector("#wa-input-modal-cancel"),se=i.querySelector("#wa-input-modal-confirm"),ye=null;function it(H,D){return new Promise(V=>{Q.textContent=H,me.value=D,fe.style.display="flex",me.focus(),me.select(),ye=V})}let Ye=H=>{fe.style.display="none",ye&&(ye(H),ye=null)};ke.addEventListener("click",()=>Ye(null)),se.addEventListener("click",()=>Ye(me.value.trim()||null)),me.addEventListener("keydown",H=>{H.key==="Enter"?(H.preventDefault(),Ye(me.value.trim()||null)):H.key==="Escape"&&Ye(null)});function $(){x.push({objects:JSON.parse(JSON.stringify(g)),strokes:JSON.parse(JSON.stringify(b))}),x.length>25&&x.shift()}function P(){let H=r===90||r===270,D=H?u.naturalHeight:u.naturalWidth,V=H?u.naturalWidth:u.naturalHeight,C=Math.min(we.clientWidth-20,960),ee=Math.min(we.clientHeight-20,680),J=Math.min(C/D,ee/V,1);W.width=D,W.height=V,W.style.width=`${Math.round(D*J)}px`,W.style.height=`${Math.round(V*J)}px`,U()}function U(){h.clearRect(0,0,W.width,W.height),h.save(),h.translate(W.width/2,W.height/2),h.rotate(r*Math.PI/180);let H=r===90||r===270,D=H?W.height:W.width,V=H?W.width:W.height;h.drawImage(u,-D/2,-V/2,D,V),h.restore();for(let C of b)lo(h,C);for(let C of g){h.save(),h.translate(C.x+C.width/2,C.y+C.height/2),h.rotate(C.rotation);let ee=C.width/2,J=C.height/2;if(C.type==="rect")h.lineWidth=C.strokeWidth||6,h.strokeStyle=C.color,h.strokeRect(-ee,-J,C.width,C.height);else if(C.type==="circle")h.beginPath(),h.lineWidth=C.strokeWidth||6,h.strokeStyle=C.color,h.ellipse(0,0,Math.abs(ee),Math.abs(J),0,0,Math.PI*2),h.stroke();else if(C.type==="arrow"){let G=C.strokeWidth||7;h.beginPath(),h.lineWidth=G,h.strokeStyle=C.color,h.fillStyle=C.color,h.moveTo(-ee,0),h.lineTo(ee-G*2.5,0),h.stroke(),h.beginPath(),h.moveTo(ee,0),h.lineTo(ee-G*3.5,-G*2),h.lineTo(ee-G*3.5,G*2),h.closePath(),h.fill()}else if(C.type==="text")h.font=`bold ${C.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,h.fillStyle=C.color,h.textAlign="center",h.textBaseline="middle",h.shadowColor="rgba(0,0,0,0.85)",h.shadowBlur=Math.round((C.fontSize||36)*.2),h.fillText(C.text||"",0,0);else if(C.type==="emoji")h.font=`${C.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(C.text||"\u2B50",0,0);else if(C.type==="location"){let G=C.width,ne=C.height,Ce=ne/2,de=ne/50;h.save(),h.shadowColor="rgba(0, 0, 0, 0.28)",h.shadowBlur=Math.round(14*de),h.shadowOffsetX=0,h.shadowOffsetY=Math.round(4*de);let ve=C.cardStyle==="dark";ve?h.fillStyle="rgba(15, 23, 42, 0.9)":h.fillStyle="#ffffff",zt(h,-ee,-J,G,ne,Ce),h.fill(),h.restore(),h.strokeStyle=ve?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",h.lineWidth=ve?1.5:1,zt(h,-ee,-J,G,ne,Ce),h.stroke();let $e=de,Pe=-ee+20*$e+6*$e,ue=-2*$e;h.save(),h.translate(Pe,ue),h.scale($e,$e),h.beginPath(),h.ellipse(0,11,4.5,2,0,0,Math.PI*2),h.fillStyle="rgba(0, 0, 0, 0.22)",h.fill(),h.beginPath(),h.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),h.lineTo(0,9.5),h.closePath(),h.fillStyle=C.color&&C.color!=="#ffffff"&&C.color!=="#000000"?C.color:"#ef4444",h.fill(),h.beginPath(),h.arc(0,-3,3,0,Math.PI*2),h.fillStyle="#ffffff",h.fill(),h.restore();let qe=Pe+17*$e;h.font=`bold ${C.fontSize||Math.round(20*$e)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,h.textAlign="left",h.textBaseline="middle",h.fillStyle=ve?"#ffffff":"#0f172a",h.fillText(C.text||"Lima, Per\xFA",qe,0)}else if(C.type==="clock"){let G=C.width,ne=C.height,Ce=ne/2,de=ne/50;h.save(),h.shadowColor="rgba(0, 0, 0, 0.32)",h.shadowBlur=Math.round(14*de),h.shadowOffsetX=0,h.shadowOffsetY=Math.round(4*de);let ve=C.cardStyle!=="white";ve?h.fillStyle="rgba(15, 23, 42, 0.9)":h.fillStyle="#ffffff",zt(h,-ee,-J,G,ne,Ce),h.fill(),h.restore(),h.strokeStyle=ve?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",h.lineWidth=ve?1.5:1,zt(h,-ee,-J,G,ne,Ce),h.stroke();let $e=-ee+20*de+6*de,Pe=0,ue=9.8*de;h.beginPath(),h.arc($e,Pe,ue,0,Math.PI*2),h.fillStyle=ve?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",h.fill(),h.strokeStyle=C.color&&C.color!=="#ffffff"&&C.color!=="#000000"?C.color:ve?"#38bdf8":"#2563eb",h.lineWidth=2*de,h.stroke(),h.beginPath(),h.arc($e,Pe,1.8*de,0,Math.PI*2),h.fillStyle=ve?"#38bdf8":"#2563eb",h.fill();let qe=(C.text||"12:00").split(":"),Ue=parseInt(qe[0],10)||12,Fe=parseInt(qe[1],10)||0,He=(Ue%12+Fe/60)*(Math.PI/6)-Math.PI/2,tt=Fe*(Math.PI/30)-Math.PI/2;h.beginPath(),h.moveTo($e,Pe),h.lineTo($e+Math.cos(He)*(ue*.54),Pe+Math.sin(He)*(ue*.54)),h.strokeStyle=ve?"#ffffff":"#0f172a",h.lineWidth=2.2*de,h.lineCap="round",h.stroke(),h.beginPath(),h.moveTo($e,Pe),h.lineTo($e+Math.cos(tt)*(ue*.78),Pe+Math.sin(tt)*(ue*.78)),h.strokeStyle=ve?"#38bdf8":"#2563eb",h.lineWidth=1.6*de,h.lineCap="round",h.stroke();let ht=$e+17*de;h.font=`bold ${C.fontSize||Math.round(24*de)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,h.textAlign="left",h.textBaseline="middle",h.fillStyle=ve?"#ffffff":"#0f172a",h.fillText(C.text||"12:00",ht,0)}if(v===C.id){let G=oe(),ne=10*G,Ce=Math.max(8*G,8),de=26*G;h.strokeStyle="#ffffff",h.lineWidth=Math.max(2*G,2),h.setLineDash([6*G,6*G]),h.strokeRect(-ee-ne,-J-ne,C.width+ne*2,C.height+ne*2),h.setLineDash([]);let ve=[{x:-ee-ne,y:-J-ne},{x:ee+ne,y:-J-ne},{x:-ee-ne,y:J+ne},{x:ee+ne,y:J+ne}];for(let $e of ve)h.beginPath(),h.arc($e.x,$e.y,Ce,0,Math.PI*2),h.fillStyle="#10b981",h.fill(),h.strokeStyle="#ffffff",h.lineWidth=Math.max(2*G,2),h.stroke();h.beginPath(),h.moveTo(0,-J-ne),h.lineTo(0,-J-ne-de),h.strokeStyle="#3b82f6",h.lineWidth=Math.max(2*G,2),h.stroke(),h.beginPath(),h.arc(0,-J-ne-de,Ce,0,Math.PI*2),h.fillStyle="#3b82f6",h.fill(),h.strokeStyle="#ffffff",h.lineWidth=Math.max(2*G,2),h.stroke()}h.restore()}z&&(z.style.display=v?"inline-flex":"none")}function oe(){let H=W.getBoundingClientRect();return H.width?W.width/H.width:1}function Me(H){let D=W.getBoundingClientRect(),V="touches"in H&&H.touches.length>0?H.touches[0].clientX:H.clientX,C="touches"in H&&H.touches.length>0?H.touches[0].clientY:H.clientY,ee=W.width/D.width,J=W.height/D.height;return{x:(V-D.left)*ee,y:(C-D.top)*J}}function Ie(H,D){let V=oe(),C=Math.max(30*V,30),ee=26*V;for(let J=g.length-1;J>=0;J--){let G=g[J],ne=G.x+G.width/2,Ce=G.y+G.height/2,de=H-ne,ve=D-Ce,$e=Math.cos(-G.rotation),Pe=Math.sin(-G.rotation),ue=de*$e-ve*Pe,qe=de*Pe+ve*$e,Ue=G.width/2,Fe=G.height/2,He=10*V;if(v===G.id){if(Math.hypot(ue,qe-(-Fe-He-ee))<=C)return{hitObject:G,handle:"rotate"};let tt=[{x:-Ue-He,y:-Fe-He},{x:Ue+He,y:-Fe-He},{x:-Ue-He,y:Fe+He},{x:Ue+He,y:Fe+He}];for(let ht of tt)if(Math.hypot(ue-ht.x,qe-ht.y)<=C)return{hitObject:G,handle:"scale"}}if(Math.abs(ue)<=Ue+He+15*V&&Math.abs(qe)<=Fe+He+15*V)return{hitObject:G,handle:null}}return{hitObject:null,handle:null}}let Ae=H=>{let{x:D,y:V}=Me(H);if(le=D,X=V,ie=D,F=V,y==="pencil"){$();let J=Math.max(1,Math.sqrt(Math.max(W.width,W.height)/720));Z={color:p,width:Math.round(c*J),points:[{x:D,y:V}]},b.push(Z),U(),H.cancelable&&H.preventDefault();return}let{hitObject:C,handle:ee}=Ie(D,V);C?(v=C.id,L=D,T=V,I=C.x,j=C.y,q=C.width,A=C.height,B=C.fontSize||36,O=C.rotation||0,ee==="scale"||ee==="rotate"?(R=!0,d=ee):_=!0,U(),H.cancelable&&H.preventDefault()):(v=null,U())},Ve=H=>{let{x:D,y:V}=Me(H);if(ie=D,F=V,y==="pencil"&&Z){let C=Z.points[Z.points.length-1];(!C||Math.hypot(D-C.x,V-C.y)>=2)&&(Z.points.push({x:D,y:V}),U()),H.cancelable&&H.preventDefault();return}if(_&&v){let C=g.find(ee=>ee.id===v);C&&(C.x=I+(D-L),C.y=j+(V-T),U()),H.cancelable&&H.preventDefault();return}if(R&&v&&d){let C=g.find(ee=>ee.id===v);if(C){let ee=I+q/2,J=j+A/2;if(d==="scale"){let G=Math.hypot(D-ee,V-J),ne=Math.max(20,Math.hypot(L-ee,T-J)),Ce=G/ne,de=Math.max(28,Math.round(q*Ce)),ve=Math.max(28,Math.round(A*Ce));C.x=ee-de/2,C.y=J-ve/2,C.width=de,C.height=ve,B&&(C.fontSize=Math.max(14,Math.round(B*Ce)))}else if(d==="rotate"){let G=Math.atan2(V-J,D-ee),ne=Math.atan2(T-J,L-ee);C.rotation=O+(G-ne)}U()}H.cancelable&&H.preventDefault()}},ft=()=>{let H=Math.hypot(le-ie,X-F);if(v&&!R&&!Z&&H<8){let D=g.find(V=>V.id===v);D&&(D.type==="location"||D.type==="clock")&&($(),D.cardStyle=D.cardStyle==="white"?"dark":"white",U())}y==="pencil"&&Z&&(Z=null),(_||R)&&$(),_=!1,R=!1,d=null};W.addEventListener("mousedown",Ae),window.addEventListener("mousemove",Ve),window.addEventListener("mouseup",ft),W.addEventListener("touchstart",Ae,{passive:!1}),window.addEventListener("touchmove",Ve,{passive:!1}),window.addEventListener("touchend",ft,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(H=>{H.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(D=>D.classList.remove("active")),H.classList.add("active"),p=H.getAttribute("data-color")||"#10b981",v){let D=g.find(V=>V.id===v);D&&($(),D.color=p,U())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(H=>{H.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(D=>D.classList.remove("active")),H.classList.add("active"),c=Number(H.getAttribute("data-width"))||7,v){let D=g.find(V=>V.id===v);if(D){$();let V=Math.max(1,Math.sqrt(Math.max(W.width,W.height)/720));D.strokeWidth=Math.round(c*V),U()}}})}),z.addEventListener("click",()=>{if(v){$();let H=g.findIndex(D=>D.id===v);H!==-1&&g.splice(H,1),v=null,U()}}),window.addEventListener("keydown",H=>{if((H.key==="Delete"||H.key==="Backspace")&&v){let D=document.activeElement;if(D===re||D===me)return;$();let V=g.findIndex(C=>C.id===v);V!==-1&&g.splice(V,1),v=null,U()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(H=>{H.addEventListener("click",async()=>{let D=H.getAttribute("data-tool");if(D==="emoji"){Se.style.display=Se.style.display==="none"?"block":"none";return}if(Se.style.display="none",D==="pencil"){y=y==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(J=>J.classList.remove("active")),y==="pencil"&&H.classList.add("active");return}y="none",i.querySelectorAll(".wa-tool-pill").forEach(J=>J.classList.remove("active"));let V=Math.max(1,Math.max(W.width,W.height)/750),C=W.width/2,ee=W.height/2;if(D==="arrow"){$();let J=Math.round(180*V),G=Math.round(50*V),ne={id:`arrow_${Date.now()}`,type:"arrow",x:C-J/2,y:ee-G/2,width:J,height:G,rotation:0,color:p,strokeWidth:Math.round(c*V)};g.push(ne),v=ne.id,U()}else if(D==="rect"){$();let J=Math.round(180*V),G={id:`rect_${Date.now()}`,type:"rect",x:C-J/2,y:ee-J/2,width:J,height:J,rotation:0,color:p,strokeWidth:Math.round(c*V)};g.push(G),v=G.id,U()}else if(D==="circle"){$();let J=Math.round(180*V),G={id:`circle_${Date.now()}`,type:"circle",x:C-J/2,y:ee-J/2,width:J,height:J,rotation:0,color:p,strokeWidth:Math.round(c*V)};g.push(G),v=G.id,U()}else if(D==="text"){let J=await it("Escriba el texto para la foto:","Texto corporativo");if(J){$();let G=Math.round(38*V),ne=Math.round(Math.max(200,J.length*24)*V),Ce=Math.round(60*V),de={id:`text_${Date.now()}`,type:"text",text:J,x:C-ne/2,y:ee-Ce/2,width:ne,height:Ce,rotation:0,color:p,fontSize:G};g.push(de),v=de.id,U()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(H=>{H.addEventListener("click",()=>{let D=H.getAttribute("data-emoji")||"\u2B50";Se.style.display="none",$();let V=Math.max(1,Math.max(W.width,W.height)/750),C=Math.round(100*V),ee={id:`emoji_${Date.now()}`,type:"emoji",text:D,x:W.width/2-C/2,y:W.height/2-C/2,width:C,height:C,rotation:0,color:p,fontSize:Math.round(64*V)};g.push(ee),v=ee.id,U()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let H=await it("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";$();let D=Math.max(1,Math.sqrt(Math.max(W.width,W.height)/720)),V=Math.round(18*D);h.font=`bold ${V}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let C=h.measureText(H),ee=Math.round(C.width+68*D),J=Math.round(48*D),G={id:`loc_${Date.now()}`,type:"location",text:H,x:W.width/2-ee/2,y:W.height/2-J/2,width:ee,height:J,rotation:0,color:p==="#ffffff"?"#ef4444":p,fontSize:V,cardStyle:"white"};g.push(G),v=G.id,U()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let H=new Date,D=`${String(H.getHours()).padStart(2,"0")}:${String(H.getMinutes()).padStart(2,"0")}`;$();let V=Math.max(1,Math.sqrt(Math.max(W.width,W.height)/720)),C=Math.round(22*V);h.font=`bold ${C}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let ee=h.measureText(D),J=Math.round(ee.width+68*V),G=Math.round(48*V),ne={id:`clock_${Date.now()}`,type:"clock",text:D,x:W.width/2-J/2,y:W.height/2-G/2,width:J,height:G,rotation:0,color:p==="#ffffff"?"#38bdf8":p,fontSize:C,cardStyle:"dark"};g.push(ne),v=ne.id,U()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{r=(r+90)%360,P()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(x.length>0){let H=x.pop();g.length=0,g.push(...H.objects),b.length=0,b.push(...H.strokes),v=null,U()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Qe(),o&&o()});let $t=()=>{v=null,U();let H=W.toDataURL("image/jpeg",.9),D=re.value.trim(),V=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Qe(),n({dataUrl:H,filename:V,caption:D})};i.querySelector("#wa-btn-send")?.addEventListener("click",$t),re.addEventListener("keydown",H=>{H.key==="Enter"&&(H.preventDefault(),$t())});function Qe(){W.removeEventListener("mousedown",Ae),window.removeEventListener("mousemove",Ve),window.removeEventListener("mouseup",ft),W.removeEventListener("touchstart",Ae),window.removeEventListener("touchmove",Ve),window.removeEventListener("touchend",ft),i.remove()}P(),window.addEventListener("resize",P,{once:!0}),re.focus()}}function Ee(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var uo=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Fn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${w("bot",20)}</span>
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
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",T=>{T.target===n&&o()});let i="config",a=null,s=!1,u=0,r=[],p=[],c="",y=null,g=()=>{n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.classList.toggle("active",T.dataset.tab===i)})},b=async()=>{let T=await t("/api/bot/settings");a=T.settings,s=!!T.aiConfigured,u=Number(T.tokensUsedToday||0);let I=n.querySelector("#bot-studio-subtitle");I&&(I.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${u.toLocaleString()}`);let j=n.querySelector("#bot-studio-badges");j&&(j.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},x=async()=>{a||await b();let T=a,I=T.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},j=n.querySelector("#bot-studio-body");j.innerHTML=`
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
            <input type="text" id="bot-name" value="${Ee(T.botName)}" style="padding:0.5rem 0.65rem;" />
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
            ${["whatsapp","facebook","instagram"].map(q=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${q}" ${(T.channels||[]).includes(q)?"checked":""} /> ${q.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${Ee(T.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${uo.map(q=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${q.id}" ${(I.days||[]).includes(q.id)?"checked":""} /> ${q.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${Ee(I.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${Ee(I.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${Ee(I.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${Ee(T.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${Ee((T.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,j.querySelector("#bot-config-form")?.addEventListener("submit",async q=>{q.preventDefault();let A=Array.from(j.querySelectorAll('input[name="bot-channels"]:checked')).map(X=>X.value),B=Array.from(j.querySelectorAll('input[name="bot-days"]:checked')).map(X=>Number(X.value)),O={enabled:j.querySelector("#bot-enabled").checked,aiEnabled:j.querySelector("#bot-ai-enabled").checked,botName:j.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(j.querySelector("#bot-pause-min").value||30),debounceMs:Number(j.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(j.querySelector("#bot-rate-limit").value||20),channels:A,personaPrompt:j.querySelector("#bot-persona").value,outOfHoursMessage:j.querySelector("#bot-ooh-msg").value,handoffKeywords:j.querySelector("#bot-handoff-kw").value.split(",").map(X=>X.trim()).filter(Boolean),businessHours:{days:B,start:j.querySelector("#bot-bh-start").value||"08:00",end:j.querySelector("#bot-bh-end").value||"20:00",timezone:j.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:I.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(O)})).settings;let le=j.querySelector("#bot-config-msg");le&&(le.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},v=async()=>{r=(await t("/api/bot/kb/articles")).articles||[];let I=n.querySelector("#bot-studio-body");I.innerHTML=`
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
          ${r.map(j=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${Ee(j.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${Ee(j.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${j.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${Ee(j.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,I.querySelector("#kb-new-form")?.addEventListener("submit",async j=>{j.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:I.querySelector("#kb-new-title").value,category:I.querySelector("#kb-new-category").value,content:I.querySelector("#kb-new-content").value,keywords:I.querySelector("#kb-new-keywords").value})}),await v()}),I.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let j=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${j.articles} art\xEDculos, ${j.chunks} fragmentos.`)}),I.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let j=I.querySelector("#kb-search-input").value.trim();if(!j)return;let q=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:j})}),A=I.querySelector("#kb-search-results");A.style.display="block",A.innerHTML=(q.hits||[]).length?q.hits.map(B=>`<div style="margin-bottom:0.4rem;"><strong>${Ee(B.title)}</strong> (${B.score}): ${Ee(B.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),I.querySelectorAll(".btn-kb-del").forEach(j=>{j.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${j.dataset.id}`,{method:"DELETE"}),await v()})})},_=async()=>{let[T,I]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),j=T.claims||[],q=I.tickets||[],A=n.querySelector("#bot-studio-body");A.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${j.length})</h4>
          ${j.length===0?`<div class="bot-empty-state">${w("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${j.map(B=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${B.id} \xB7 ${Ee(B.customer_name)}</strong> (${Ee(String(B.method||"").toUpperCase())}) \u2014 <strong>${Number(B.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${Ee(B.operation_code||"-")} \xB7 Estado: <strong>${Ee(B.status)}</strong></div>
                      </div>
                      ${B.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${B.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${B.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${Ee(B.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${q.length})</h4>
          ${q.length===0?`<div class="bot-empty-state">${w("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${q.map(B=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${B.id} \xB7 ${Ee(B.subject)}</strong> (${Ee(B.customer_name)})
                        <div class="bot-studio-subtitle">${Ee(B.category)} \xB7 Estado: <strong>${Ee(B.status)}</strong></div>
                      </div>
                      ${B.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${B.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,A.querySelectorAll(".btn-claim-act").forEach(B=>{B.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${B.dataset.id}`,{method:"PUT",body:JSON.stringify({status:B.dataset.status})}),await _()})}),A.querySelectorAll(".btn-ticket-resolve").forEach(B=>{B.addEventListener("click",async()=>{await t(`/api/bot/tickets/${B.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await _()})})},R=()=>{let T=n.querySelector("#bot-studio-body");T.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${p.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':p.map(I=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${I.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${Ee(I.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,T.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{p=[],c="",y=null,R()}),T.querySelector("#sim-form")?.addEventListener("submit",async I=>{I.preventDefault();let j=T.querySelector("#sim-input"),q=T.querySelector("#sim-phone").value.trim(),A=j.value.trim();if(!A)return;j.value="";let B=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:A,phone:q,customerId:y,pendingFlow:c,history:p})});p.push({senderType:"contact",body:A});let O=B.decision||{},Z=O.handoff?`[Traspaso a humano: ${O.reason||""}]`:O.text||"(sin respuesta)";p.push({senderType:"bot",body:Z}),c=B.nextPendingFlow||"",y=B.nextCustomerId??y,R();let le=n.querySelector("#sim-trace");le&&(le.textContent=`Ruta: ${O.path} \xB7 Intenci\xF3n: ${O.intent} \xB7 Herramientas: ${(O.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${O.tokens||0} \xB7 Latencia: ${B.latencyMs}ms`)})},d=async()=>{let I=(await t("/api/bot/runs?limit=30")).runs||[],j=n.querySelector("#bot-studio-body");j.innerHTML=I.length?`<div style="display:grid;gap:0.5rem;">${I.map(q=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${q.conversation_id??"-"} \xB7 ${Ee(q.path)} (${Ee(q.intent)})</strong>
                <span class="bot-studio-subtitle">${q.tokens||0} tok \xB7 ${q.latency_ms||0}ms</span>
              </div>
              ${q.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${Ee(q.reply_text.slice(0,180))}</div>`:""}
              ${q.error?`<div style="color:#ef4444;margin-top:0.25rem;">${Ee(q.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${w("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},L=async T=>{i=T,g(),T==="config"?await x():T==="kb"?await v():T==="ops"?await _():T==="sim"?R():await d()};n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.addEventListener("click",()=>{L(T.dataset.tab)})}),await b(),await L("config")}function Y(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function he(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function Wn(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(x,v)=>{let _=a.filter(d=>d.platform===x),R=[`<option value="">\u2014 Seleccionar cuenta ${x} \u2014</option>`,..._.map(d=>`<option value="${Y(d.id)}" ${d.id===v?"selected":""}>${Y(d.display_name||d.name||d.phone_number||d.username||d.id)} (${Y(d.status||"active")})</option>`)];return v&&!_.some(d=>d.id===v)&&R.push(`<option value="${Y(v)}" selected>${Y(v)}</option>`),R.join("")},u=t.octuvia_whatsapp_account_id||"",r=t.octuvia_facebook_account_id||"",p=t.octuvia_instagram_account_id||"",c=a.filter(x=>x.platform==="whatsapp"),y=a.find(x=>x.id===r),g=a.find(x=>x.id===p),b=c.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${c.map(x=>{let v=x.id===u,_=x.display_name||x.name||x.phone_number||x.id,R=x.phone_number&&x.phone_number!==_?x.phone_number:"",d=x.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${v?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${d?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Y(_)}</span>
                    ${v?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${Y(R||x.id)}${x.quality_rating?` \xB7 ${Y(x.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${Y(x.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${Y(x.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${Y(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${Y(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${Y(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${Y(i)}</code>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${c.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${u||c.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${c.length>1?`${c.length} l\xEDneas`:u||c.length===1?"Activo":"Sin asignar"}</span>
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
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${Y(u)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${Y(y?.display_name||y?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${r?"on":"off"}">
              <span class="status-dot"></span>
              <span>${r?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${s("facebook",r)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${Y(r)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${Y(g?.username||g?.display_name||"DMs, Historias y Menciones")}</span>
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
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${Y(p)}" ${n} />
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
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${Y(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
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
  `}function Vn(t){let e=document.getElementById("octuvia-status-feedback"),n=(c,y="info")=>{e&&(e.textContent=c,e.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(c,y)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let c=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(c),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${c}`,"info")}});let o=(c,y)=>{let g=document.getElementById(c),b=document.getElementById(y);g?.addEventListener("change",()=>{b&&g.value&&(b.value=g.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(c,y)=>document.getElementById(y)?.value?.trim()||document.getElementById(c)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let c={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await he("/api/octuvia/config",{method:"PUT",body:JSON.stringify(c)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(c){n(`Error guardando Octuvia: ${c.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let c=await he("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${c.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(c){n(`Error de conexi\xF3n: ${c.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let c=await he("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${c.accounts?.length||0} cuentas, ${c.syncedConversations||0} conversaciones, ${c.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(c){n(`Error al sincronizar: ${c.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let c=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let y=await he("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:c,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${y.id||"ok"}) en ${c}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(c){n(`Error registrando webhook: ${c.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let y=(await he("/api/octuvia/webhook-endpoints"))?.data||[],g=y.find(b=>String(b.url||"").includes(window.location.host))||y[0];if(!g?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await he(`/api/octuvia/webhook-endpoints/${encodeURIComponent(g.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${g.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(c){n(`Error probando webhook: ${c.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(c=>{c.addEventListener("click",async()=>{let y=c.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${y}...`);let g=y==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,b=await he("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:y,...g?{onboarding:g}:{}})});b?.url?(window.open(b.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${y} (${b.id||""}).`,"success")):n(`Connect link creado (${b.id||"ok"}).`,"success")}catch(g){n(`Error creando connect link: ${g.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(c=>{c.addEventListener("click",async()=>{let y=c.dataset.channel||"",g=y==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):y==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${y||"Octuvia"}...`);let b=await he("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...g?{accountId:g}:{}})});n(`Sincronizado (${y}): ${b.syncedConversations||0} conversaciones, ${b.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(b){n(`Error sincronizando ${y}: ${b.message}`,"error")}})});let a=async c=>{if(!c){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await he(`/api/octuvia/accounts/${encodeURIComponent(c)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(y){n(`Error al reconectar: ${y.message}`,"error")}},s=async c=>{if(!c){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let y=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),g=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),b=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(y||g)&&await he(`/api/octuvia/accounts/${encodeURIComponent(c)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...y?{about:y}:{},...g?{description:g}:{}})}),b&&await he(`/api/octuvia/accounts/${encodeURIComponent(c)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:b})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(x){n(`Error actualizando perfil WA: ${x.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let c=window.prompt("WhatsApp Business Account ID (waba_id):");if(!c)return;let y=window.prompt("Phone Number ID (phone_number_id):");if(!y)return;let g=window.prompt("System User Access Token (access_token):");if(!g)return;let b=window.prompt("Meta App Secret (app_secret):");if(!b)return;let x=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await he("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:c,phone_number_id:y,access_token:g,app_secret:b,name:x})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(v){n(`Error conectando credenciales: ${v.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(c=>{c.addEventListener("click",()=>{a(c.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(c=>{c.addEventListener("click",()=>{s(c.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Dt()});let u=document.getElementById("vps-storage-feedback"),r=(c,y="info")=>{u&&(u.textContent=c,u.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(c,y)},p=async()=>{if(document.getElementById("vps-media-storage-card"))try{let c=await he("/api/media/storage/stats"),y=c?.stats,g=c?.settings;if(y){let b=document.getElementById("vps-storage-summary-pill");b&&(b.innerHTML=`<span class="status-dot"></span><span>${y.totalFiles} archivos \xB7 ${y.totalMB} MB en VPS</span>`);let x=T=>T?`${T.count} (${T.mb} MB)`:"0 (0 MB)",v=document.getElementById("vps-stat-image"),_=document.getElementById("vps-stat-video"),R=document.getElementById("vps-stat-audio"),d=document.getElementById("vps-stat-document"),L=document.getElementById("vps-stat-other");if(v&&(v.textContent=x(y.byType?.image)),_&&(_.textContent=x(y.byType?.video)),R&&(R.textContent=x(y.byType?.audio)),d&&(d.textContent=x(y.byType?.document)),L){let T=y.byType?.sticker||{count:0,mb:0},I=y.byType?.other||{count:0,mb:0};L.textContent=`${T.count+I.count} (${Number((T.mb+I.mb).toFixed(2))} MB)`}}if(g){let b=document.getElementById("vps-media-enabled"),x=document.getElementById("vps-media-compress"),v=document.getElementById("vps-media-public-url"),_=document.getElementById("vps-auto-cleanup-enabled"),R=document.getElementById("vps-auto-cleanup-days");b&&(b.checked=g.vpsStorageEnabled!==!1),x&&(x.checked=g.compressEnabled!==!1),v&&(v.value=g.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),_&&(_.checked=!!g.autoCleanupEnabled),R&&g.autoCleanupDays&&(R.value=String(g.autoCleanupDays));let d=new Set(g.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(L=>{let T=L;T.checked=d.has(T.value)})}}catch{let c=document.getElementById("vps-storage-summary-pill");c&&(c.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};p(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{r("Guardando ajustes de almacenamiento VPS...");let c=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(g=>{let b=g;b.checked&&c.push(b.value)});let y={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:c};await he("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(y)}),r("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await p()}catch(c){r(`Error guardando ajustes VPS: ${c.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let c=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),y=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(b=>{let x=b;x.checked&&y.push(x.value)}),y.length===0){r("Selecciona al menos un tipo de archivo para limpiar.","error");return}let g=c===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${c} d\xEDas`;if(window.confirm(`\xBFEliminar ${g} (${y.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{r("Eliminando archivos antiguos del VPS...");let b=await he("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:c,types:y})});r(`Limpieza completada: ${b.deletedFiles||0} archivo(s) eliminado(s), ${b.freedMB||0} MB liberados.`,"success"),await p()}catch(b){r(`Error en limpieza manual: ${b.message}`,"error")}})}function Nt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",o.innerHTML=`
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:1.25rem;box-shadow:0 24px 60px rgba(0,0,0,0.3);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;font-size:1.05rem;">Mensaje Avanzado Octuvia (${Y(t.channel.toUpperCase())})</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Destinatario: ${Y(t.contact_name)} (${Y(t.contact_handle)})</p>
        </div>
        <button type="button" id="oct-rich-close" class="btn btn-secondary btn-sm">\u2715</button>
      </div>

      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:1rem;">
        <button type="button" class="btn btn-primary btn-sm js-oct-rich-tab" data-tab="interactive">Botones / Interactivo</button>
        ${n?'<button type="button" class="btn btn-secondary btn-sm js-oct-rich-tab" data-tab="template">Plantilla WhatsApp</button>':""}
        ${n?'<button type="button" class="btn btn-secondary btn-sm js-oct-rich-tab" data-tab="location">Ubicaci\xF3n</button>':""}
        ${n?'<button type="button" class="btn btn-secondary btn-sm js-oct-rich-tab" data-tab="contacts">Contacto (vCard)</button>':""}
      </div>

      <!-- TAB INTERACTIVO -->
      <div id="oct-rich-pane-interactive">
        <div class="form-group" style="margin-bottom:0.75rem;">
          <label class="form-label">Tipo de interactivo</label>
          <select id="oct-int-type" class="form-control">
            ${n?`<option value="buttons">Botones de respuesta r\xE1pida (1\u20133 botones)</option>
                   <option value="cta_url">Bot\xF3n con enlace (CTA URL)</option>
                   <option value="list">Men\xFA de lista desplegable</option>`:`<option value="quick_replies">Respuestas r\xE1pidas (Quick Replies)</option>
                   <option value="button_template">Plantilla con botones (Postback / URL)</option>
                   <option value="generic_template">Carrusel de tarjetas (Generic Template)</option>`}
          </select>
        </div>
        <div class="form-group" style="margin-bottom:0.75rem;">
          <label class="form-label">Texto del mensaje</label>
          <textarea id="oct-int-body" class="form-control" rows="2" placeholder="Ej. \xBFC\xF3mo podemos ayudarte hoy?"></textarea>
        </div>
        <div class="form-group" style="margin-bottom:0.75rem;">
          <label class="form-label">Opciones / Botones (una por l\xEDnea: <code>T\xEDtulo|ID_o_URL</code>)</label>
          <textarea id="oct-int-items" class="form-control" rows="3" placeholder="Soporte t\xE9cnico|SOPORTE&#10;Pagar recibo|PAGAR&#10;Hablar con asesor|ASESOR"></textarea>
        </div>
      </div>

      <!-- TAB PLANTILLA WA -->
      <div id="oct-rich-pane-template" style="display:none;">
        <div class="form-group" style="margin-bottom:0.75rem;">
          <label class="form-label">Plantilla aprobada (o escribe nombre + idioma)</label>
          <div style="display:flex;gap:0.5rem;">
            <select id="oct-tpl-select" class="form-control"><option value="">Cargando plantillas...</option></select>
            <button type="button" id="oct-tpl-reload" class="btn btn-secondary btn-sm">\u21BB</button>
          </div>
        </div>
        <div class="config-grid-2" style="gap:0.65rem;margin-bottom:0.75rem;">
          <div class="form-group">
            <label class="form-label">Nombre manual (opcional)</label>
            <input type="text" id="oct-tpl-name" class="form-control" placeholder="ej. recordatorio_pago" />
          </div>
          <div class="form-group">
            <label class="form-label">Idioma</label>
            <input type="text" id="oct-tpl-lang" class="form-control" value="es" />
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0.75rem;">
          <label class="form-label">Par\xE1metros del cuerpo ({{1}}, {{2}}\u2026 uno por l\xEDnea)</label>
          <textarea id="oct-tpl-params" class="form-control" rows="3" placeholder="Juan P\xE9rez&#10;S/ 89.90"></textarea>
        </div>
      </div>

      <!-- TAB UBICACI\xD3N -->
      <div id="oct-rich-pane-location" style="display:none;">
        <div class="config-grid-2" style="gap:0.65rem;">
          <div class="form-group">
            <label class="form-label">Latitud</label>
            <input type="number" step="any" id="oct-loc-lat" class="form-control" placeholder="-12.046374" />
          </div>
          <div class="form-group">
            <label class="form-label">Longitud</label>
            <input type="number" step="any" id="oct-loc-lng" class="form-control" placeholder="-77.042793" />
          </div>
          <div class="form-group">
            <label class="form-label">Nombre del lugar</label>
            <input type="text" id="oct-loc-name" class="form-control" placeholder="Oficina Principal" />
          </div>
          <div class="form-group">
            <label class="form-label">Direcci\xF3n</label>
            <input type="text" id="oct-loc-addr" class="form-control" placeholder="Av. Principal 123, Lima" />
          </div>
        </div>
      </div>

      <!-- TAB CONTACTO -->
      <div id="oct-rich-pane-contacts" style="display:none;">
        <div class="config-grid-2" style="gap:0.65rem;">
          <div class="form-group">
            <label class="form-label">Nombre completo</label>
            <input type="text" id="oct-ctc-name" class="form-control" placeholder="Soporte TurboNetwork" />
          </div>
          <div class="form-group">
            <label class="form-label">Tel\xE9fono (E.164)</label>
            <input type="tel" id="oct-ctc-phone" class="form-control" placeholder="+51987654321" />
          </div>
          <div class="form-group">
            <label class="form-label">Correo (opcional)</label>
            <input type="email" id="oct-ctc-email" class="form-control" placeholder="soporte@empresa.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Empresa (opcional)</label>
            <input type="text" id="oct-ctc-org" class="form-control" placeholder="TurboNetwork" />
          </div>
        </div>
      </div>

      <div id="oct-rich-error" style="color:#ef4444;font-size:0.8rem;margin:0.5rem 0;"></div>

      <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:1rem;">
        <button type="button" id="oct-rich-cancel" class="btn btn-secondary btn-sm">Cancelar</button>
        <button type="button" id="oct-rich-send" class="btn btn-primary btn-sm">Enviar Mensaje</button>
      </div>
    </div>
  `,document.body.appendChild(o);let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",u=>{u.target===o&&a()});let s=async()=>{let u=o.querySelector("#oct-tpl-select");if(u)try{let r=await he("/api/octuvia/config"),p=t.octuvia_account_id||r?.config?.whatsappAccountId||"";if(!p){u.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let y=(await he(`/api/octuvia/accounts/${encodeURIComponent(p)}/templates`))?.data||[];if(!y.length){u.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}u.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+y.map(g=>`<option value="${Y(g.id)}" data-name="${Y(g.name)}" data-lang="${Y(g.language)}">${Y(g.name)} (${Y(g.language)} \xB7 ${Y(g.status||"")})</option>`).join("")}catch{u.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.addEventListener("click",()=>{i=u.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(r=>{r.classList.toggle("btn-primary",r===u),r.classList.toggle("btn-secondary",r!==u)}),["interactive","template","location","contacts"].forEach(r=>{let p=o.querySelector(`#oct-rich-pane-${r}`);p&&(p.style.display=r===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let u=o.querySelector("#oct-rich-error");u.textContent="";try{let r={};if(i==="interactive"){let p=o.querySelector("#oct-int-type").value,c=o.querySelector("#oct-int-body").value.trim(),g=o.querySelector("#oct-int-items").value.split(`
`).map(b=>b.trim()).filter(Boolean).map((b,x)=>{let[v,_]=b.split("|").map(R=>R.trim());return{title:v||`Opci\xF3n ${x+1}`,val:_||`OPT_${x+1}`}});if(r.message_type="interactive",r.body=c,p==="quick_replies")r.interactive={type:"quick_replies",body:c||"Elige una opci\xF3n:",quick_replies:g.map(b=>({title:b.title.slice(0,20),payload:b.val}))};else if(p==="button_template")r.interactive={type:"button_template",body:c||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>/^https?:\/\//i.test(b.val)?{type:"web_url",title:b.title.slice(0,20),url:b.val}:{type:"postback",title:b.title.slice(0,20),payload:b.val})};else if(p==="generic_template")r.interactive={type:"generic_template",cards:g.slice(0,10).map(b=>({title:b.title,subtitle:c||void 0,buttons:[/^https?:\/\//i.test(b.val)?{type:"web_url",title:"Abrir",url:b.val}:{type:"postback",title:"Seleccionar",payload:b.val}]}))};else if(p==="cta_url"){let b=g[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};r.interactive={type:"cta_url",body:c||"Visita el enlace:",display_text:b.title,url:b.val}}else p==="list"?r.interactive={type:"list",body:c||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:g.slice(0,10).map(b=>({id:b.val,title:b.title.slice(0,24)}))}]}:r.interactive={type:"buttons",body:c||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>({id:b.val,title:b.title.slice(0,20)}))}}else if(i==="template"){let p=o.querySelector("#oct-tpl-select").value,c=o.querySelector("#oct-tpl-name").value.trim(),y=o.querySelector("#oct-tpl-lang").value.trim()||"es",g=o.querySelector("#oct-tpl-params").value.split(`
`).map(b=>b.trim()).filter(Boolean);if(!p&&!c){u.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}r.message_type="template",r.template=p?{id:p,body_parameters:g}:{name:c,language:y,body_parameters:g}}else if(i==="location"){let p=Number(o.querySelector("#oct-loc-lat").value),c=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(p)||!Number.isFinite(c)){u.textContent="Ingresa latitud y longitud v\xE1lidas.";return}r.message_type="location",r.location={latitude:p,longitude:c,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let p=o.querySelector("#oct-ctc-name").value.trim(),c=o.querySelector("#oct-ctc-phone").value.trim();if(!p||!c){u.textContent="Nombre y tel\xE9fono son obligatorios.";return}let y=o.querySelector("#oct-ctc-email").value.trim(),g=o.querySelector("#oct-ctc-org").value.trim();r.message_type="contacts",r.contacts=[{name:{formatted_name:p,first_name:p.split(" ")[0]},phones:[{phone:c,type:"WORK"}],...y?{emails:[{email:y,type:"WORK"}]}:{},...g?{org:{company:g}}:{}}]}await he(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(r)}),a(),await e()}catch(r){u.textContent=r.message||"Error al enviar mensaje"}})}function Dt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
                <strong>${Y(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${Y(s.platform||"")} \xB7 ${Y(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${Y(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Y(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Y(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Y(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${Y(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${Y(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let u=s.dataset.id,r=s.dataset.act;try{if(r==="reply"||r==="private"){let p=window.prompt(r==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!p)return;await he(`/api/octuvia/comments/${encodeURIComponent(u)}/${r==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:p})})}else r==="delete"?await he(`/api/octuvia/comments/${encodeURIComponent(u)}`,{method:"DELETE"}):await he(`/api/octuvia/comments/${encodeURIComponent(u)}/${r}`,{method:"POST"});n("comments")}catch(p){window.alert(p.message)}})})}else if(o==="mentions"){let a=(await he("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Y(s.author?.username||s.author?.name||s.id)}</strong> (${Y(s.platform||"")})
                  <p style="margin:0.35rem 0;">${Y(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${Y(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let u=s.dataset.id,r=window.prompt("Respuesta a la menci\xF3n:");r&&await he(`/api/octuvia/mentions/${encodeURIComponent(u)}/replies`,{method:"POST",body:JSON.stringify({text:r})}).catch(p=>window.alert(p.message))})})}else if(o==="leads"){let a=(await he("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${Y(s.id)}</strong> \xB7 Form: ${Y(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${Y(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await he("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${Y(s.event_name||s.id)}</strong> \u2014 Estado: ${Y(s.status||"")} \xB7 Valor: ${Y(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await he("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${Y(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${Y(s.platform||"")} \xB7 ${Y(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await he("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${Y(s.method||"")} ${Y(s.path||"")}</strong> \xB7 HTTP ${Y(s.status_code||s.status||"")} \xB7 <code>${Y(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${Y(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function Gn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Jn(t,e=.992){return t/1e3*e/(1-e)}function Kn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Xn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function Yn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,u=0,r=!1,p=!1,c=(g=!0)=>{e.style.transition=g?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",g=>{if(window.innerWidth>960||g.touches.length!==1)return;let b=g.touches[0];b.clientX>34||(n=!0,r=!1,p=!1,o=b.clientX,i=b.clientY,a=o,s=performance.now(),u=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",g=>{if(!n||g.touches.length!==1)return;let b=g.touches[0],x=b.clientX-o,v=b.clientY-i;if(!r){if(Math.abs(v)>Math.abs(x)&&Math.abs(v)>10){n=!1,c(!1);return}if(x>10&&Math.abs(x)>Math.abs(v)*1.2)r=!0,e.classList.add("is-edge-dragging");else return}let _=performance.now(),R=Math.max(1,_-s);u=(b.clientX-a)/R*1e3,a=b.clientX,s=_;let d=Math.max(0,x),L=Math.max(280,e.clientWidth||window.innerWidth),T=d>L*.85?L*.85+Gn(d-L*.85,L):d;!p&&T>L*.28&&(p=!0,Kn()),e.style.transform=`translate3d(${T}px, 0, 0)`},{passive:!0});let y=()=>{if(!n)return;if(n=!1,!r){c(!1);return}let g=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+Jn(u,.99)>g*.34||u>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${g}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{c(!1),t()},210)):c(!0)};e.addEventListener("touchend",y,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,c(!0)},{passive:!0})}function Qn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",r=>{if(r.touches.length!==1)return;let p=e.getBoundingClientRect(),c=r.touches[0];c.clientY-p.top>72||(n=!0,o=c.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",r=>{if(!n||r.touches.length!==1)return;let p=r.touches[0],c=p.clientY-o,y=performance.now(),g=Math.max(1,y-a);s=(p.clientY-i)/g*1e3,i=p.clientY,a=y;let b=Math.max(240,e.clientHeight||400),x=c<0?Gn(c,b,.25):c;e.style.transform=`translate3d(0, ${x}px, 0)`},{passive:!0});let u=()=>{if(!n)return;n=!1,i-o+Jn(s,.99)>110||s>540?(Kn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",u,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function cn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function Zn(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ea(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Ut(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function ln(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var po=1,mo=1,dt="emoji",xt="keyvalue",mn="favorites",go="tokens",oa="tokens",yo="unicode",ia="count",bo="group",fo="order",sa="group-order",dn="eTag",Vt="url",ta="skinTone",Et="readonly",gn="readwrite",ra="skinUnicodes",ho="skinUnicodes",vo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",wo="en";function xo(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function na(t){return xo(t,e=>e.unicode)}function Eo(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[u,r]]of Object.entries(i))a.createIndex(s,u,{multiEntry:r});return a}e(xt),e(dt,yo,{[oa]:[go,!0],[sa]:[[bo,fo]],[ra]:[ho,!0]}),e(mn,void 0,{[ia]:[""]})}var un={},Wt={},Gt={};function ca(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function ko(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,po);un[t]=i,i.onupgradeneeded=a=>{a.oldVersion<mo&&Eo(i.result)},ca(n,o,i)});return e.onclose=()=>yn(t),e}function To(t){return Wt[t]||(Wt[t]=ko(t)),Wt[t]}function Ze(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),u=typeof e=="string"?s.objectStore(e):e.map(p=>s.objectStore(p)),r;o(u,s,p=>{r=p}),s.oncomplete=()=>i(r),s.onerror=()=>a(s.error)})}function yn(t){let e=un[t],n=e&&e.result;if(n){n.close();let o=Gt[t];if(o)for(let i of o)i()}delete un[t],delete Wt[t],delete Gt[t]}function So(t){return new Promise((e,n)=>{yn(t);let o=indexedDB.deleteDatabase(t);ca(e,n,o)})}function $o(t,e){let n=Gt[t];n||(n=Gt[t]=[]),n.push(e)}var Lo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function wt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Lo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Mo=2;function la(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Mo)}function Co(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:u,tags:r,emoji:p,version:c})=>{let y=[...new Set(la([...(s||[]).map(wt).flat(),...(r||[]).map(wt).flat(),...wt(n),o]))].sort(),g={annotation:n,group:i,order:a,tags:r,tokens:y,unicode:p,version:c};if(o&&(g.emoticon=o),s&&(g.shortcodes=s),u){g.skinTones=[],g.skinUnicodes=[],g.skinVersions=[];for(let{tone:b,emoji:x,version:v}of u)g.skinTones.push(b),g.skinUnicodes.push(x),g.skinVersions.push(v)}return g})}function da(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function lt(t,e,n){da(t,"get",e,n)}function ua(t,e,n){da(t,"getAll",e,n)}function bn(t){t.commit&&t.commit()}function jo(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function pa(t,e){let n=jo(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function Io(t){return!await fn(t,xt,Vt)}async function _o(t,e,n){let[o,i]=await Promise.all([dn,Vt].map(a=>fn(t,xt,a)));return o===n&&i===e}async function Ao(t,e){return Ze(t,dt,Et,(o,i,a)=>{let s,u=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=r=>{let p=r.target.result;for(let c of p)if(s=c.unicode,e(c))return a(c);if(p.length<50)return a();u()}};u()})}async function ma(t,e,n,o){{let i=Co(e);await Ze(t,[dt,xt],gn,([a,s],u)=>{let r,p,c=0;function y(){++c===2&&g()}function g(){if(!(r===o&&p===n)){a.clear();for(let b of i)a.put(b);s.put(o,dn),s.put(n,Vt),bn(u)}}lt(s,dn,b=>{r=b,y()}),lt(s,Vt,b=>{p=b,y()})})}}async function Bo(t,e){return Ze(t,dt,Et,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);ua(n.index(sa),a,i)})}async function ga(t,e){let n=la(wt(e));return n.length?Ze(t,dt,Et,(o,i,a)=>{let s=[],u=()=>{s.length===n.length&&r()},r=()=>{let p=pa(s,c=>c.unicode);a(p.sort((c,y)=>c.order<y.order?-1:1))};for(let p=0;p<n.length;p++){let c=n[p],y=p===n.length-1?IDBKeyRange.bound(c,c+"\uFFFF",!1,!0):IDBKeyRange.only(c);ua(o.index(oa),y,g=>{s.push(g),u()})}}):[]}async function Ho(t,e){let n=await ga(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await Ao(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function qo(t,e){return Ze(t,dt,Et,(n,o,i)=>lt(n,e,a=>{if(a)return i(a);lt(n.index(ra),e,s=>i(s||null))}))}function fn(t,e,n){return Ze(t,e,Et,(o,i,a)=>lt(o,n,a))}function Po(t,e,n,o){return Ze(t,e,gn,(i,a)=>{i.put(o,n),bn(a)})}function Ro(t,e){return Ze(t,mn,gn,(n,o)=>lt(n,e,i=>{n.put((i||0)+1,e),bn(o)}))}function Oo(t,e,n){return n===0?[]:Ze(t,[mn,dt],Et,([o,i],a,s)=>{let u=[];o.index(ia).openCursor(void 0,"prev").onsuccess=r=>{let p=r.target.result;if(!p)return s(u);function c(b){if(u.push(b),u.length===n)return s(u);p.continue()}let y=p.primaryKey,g=e.byName(y);if(g)return c(g);lt(i,y,b=>{if(b)return c(b);p.continue()})}})}var Ft="";function zo(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let u=n;for(let p=0;p<s.length;p++){let c=s.charAt(p),y=u.get(c);y||(y=new Map,u.set(c,y)),u=y}let r=u.get(Ft);r||(r=[],u.set(Ft,r)),r.push(i)}}return(i,a)=>{let s=n;for(let p=0;p<i.length;p++){let c=i.charAt(p),y=s.get(c);if(y)s=y;else return[]}if(a)return s.get(Ft)||[];let u=[],r=[s];for(;r.length;){let c=[...r.shift().entries()].sort((y,g)=>y[0]<g[0]?-1:1);for(let[y,g]of c)y===Ft?u.push(...g):r.push(g)}return u}}var No=["name","url"];function Do(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||No.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function aa(t){Do(t);let e=(g,b)=>g.name.toLowerCase()<b.name.toLowerCase()?-1:1,n=t.sort(e),i=zo(t,g=>{let b=new Set;if(g.shortcodes)for(let x of g.shortcodes)for(let v of wt(x))b.add(v);return b}),a=g=>i(g,!0),s=g=>i(g,!1),u=g=>{let b=wt(g),x=b.map((v,_)=>(_<b.length-1?a:s)(v));return pa(x,v=>v.name).sort(e)},r=new Map,p=new Map;for(let g of t){p.set(g.name.toLowerCase(),g);for(let b of g.shortcodes||[])r.set(b.toLowerCase(),g)}return{all:n,search:u,byShortcode:g=>r.get(g.toLowerCase()),byName:g=>p.get(g.toLowerCase())}}var Uo=typeof wrappedJSObject<"u";function Ct(t){if(!t)return t;if(Uo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function ya(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Fo=["annotation","emoji","group","order","version"];function Wo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Fo.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function ba(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function Vo(t){let e=await fetch(t,{method:"HEAD"});ba(e,t);let n=e.headers.get("etag");return ya(n),n}async function pn(t){let e=await fetch(t);ba(e,t);let n=e.headers.get("etag");ya(n);let o=await e.json();return Wo(o),[n,o]}function Go(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function Jo(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function fa(t){let e=JSON.stringify(t),n=Jo(e),o=await crypto.subtle.digest("SHA-1",n),i=Go(o);return btoa(i)}async function Ko(t,e){let n,o=await Vo(e);if(!o){let i=await pn(e);o=i[0],n=i[1],o||(o=await fa(n))}await _o(t,e,o)||(n||(n=(await pn(e))[1]),await ma(t,n,e,o))}async function Xo(t,e){let[n,o]=await pn(e);n||(n=await fa(o)),await ma(t,o,e,n)}async function Yo(t,e){try{await Ko(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var jt=class{constructor({dataSource:e=vo,locale:n=wo,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=aa(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await To(this._dbName);$o(this._dbName,this._clear);let n=this.dataSource;await Io(e)?await Xo(e,n):this._lazyUpdate=Yo(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return ln(e),await this.ready(),na(await Bo(this._db,e)).map(Ct)}async getEmojiBySearchQuery(e){Ut(e),await this.ready();let n=this._custom.search(e),o=na(await ga(this._db,e)).map(Ct);return[...n,...o]}async getEmojiByShortcode(e){Ut(e),await this.ready();let n=this._custom.byShortcode(e);return n||Ct(await Ho(this._db,e))}async getEmojiByUnicodeOrName(e){Ut(e),await this.ready();let n=this._custom.byName(e);return n||Ct(await qo(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await fn(this._db,xt,ta)||0}async setPreferredSkinTone(e){return ln(e),await this.ready(),Po(this._db,xt,ta,e)}async incrementFavoriteEmojiCount(e){return Ut(e),await this.ready(),Ro(this._db,e)}async getTopFavoriteEmoji(e){return ln(e),await this.ready(),(await Oo(this._db,this._custom,e)).map(Ct)}set customEmoji(e){this._custom=aa(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await yn(this._dbName)}async delete(){await this._shutdown(),await So(this._dbName)}};var Sn=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),hn=Sn.slice(1),Qo=2,ha=6,La=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function va(t){return t.unicode.includes("\u200D")}var Zo={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},ei=1e3,ti="\u{1F590}\uFE0F",ni=8,ai=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Ma='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',oi=(t,e)=>t<e?-1:t>e?1:0,wa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Ma}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},ii=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function si(t){let e=wa(t,"#000"),n=wa(t,"#fff");return e&&n&&ii(e,n)}function ri(){let t=Object.entries(Zo);try{for(let[e,n]of t)if(si(e))return n}catch{}return t[0][1]}var vn,wn=()=>(vn||(vn=new Promise(t=>La(()=>t(ri())))),vn),$n=new Map,ci="\uFE0F",li="\uD83C",di="\u200D",ui=127995,pi=57339;function mi(t,e){if(e===0)return t;let n=t.indexOf(di);return n!==-1?t.substring(0,n)+String.fromCodePoint(ui+e-1)+t.substring(n):(t.endsWith(ci)&&(t=t.substring(0,t.length-1)),t+li+String.fromCodePoint(pi+e-1))}function Xe(t){t.preventDefault(),t.stopPropagation()}function xn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Ca(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function gi(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:u,category:r,annotation:p})=>({unicode:o,name:u,shortcodes:a,url:s,category:r,annotation:p,id:o||u,skins:i&&n(i)}))}var Kt=requestAnimationFrame,yi=typeof ResizeObserver=="function";function bi(t,e,n){let o;yi?(o=new ResizeObserver(n),o.observe(t)):Kt(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function xa(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var fi="\u{1F600}",En,ut;function Ea(t,e,n){let o=xa(e);if(!o){if(!ut){ut=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ut.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(ut),ut.firstChild.nodeValue=t,xa(ut)}finally{ut.remove()}}return o}function hi(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof En>"u"&&(En=Ea(fi,e,e));let u=Ea(i.unicode,a,e)/1.8<En;$n.set(i.unicode,u),u||(o=!1)}return o}function vi(t){return Ca(t,e=>e)}function wi(t){t&&(t.scrollTop=0)}function It(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function ka(t){return""+t}function xi(t){let e=document.createElement("template");return e.innerHTML=t,e}var Ei=new WeakMap,ki=new WeakMap,Ti=Symbol("un-keyed"),Si="replaceChildren"in Element.prototype;function $i(t,e){Si?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Li(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function Mi(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=Li(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&$i(o,t)}function Ci(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:u,attributeValuePost:r}}=n,p=t[a];if(i!==p)if(n.currentExpression=p,s)if(p===null)o.removeAttribute(s);else{let c=u+ka(p)+r;o.setAttribute(s,c)}else{let c;Array.isArray(p)?Mi(p,n):p instanceof Element?(c=p,o.replaceWith(c)):o.nodeValue=ka(p),c&&(n.targetNode=c)}}}function ji(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],u=0;for(let p=0,c=t.length;p<c;p++){let y=t[p];if(e+=y.slice(u),p===c-1)break;for(let d=0;d<y.length;d++)switch(y.charAt(d)){case"<":{y.charAt(d+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let g=s[s.length-1],b=It(a,g,()=>[]),x,v,_;if(o){let d=/(\S+)="?([^"=]*)$/.exec(y);x=d[1],v=d[2];let L=/^([^">]*)("?)/.exec(t[p+1]);_=L[1],e=e.slice(0,-1*d[0].length),u=L[0].length}else u=0;let R={attributeName:x,attributeValuePre:v,attributeValuePost:_,expressionIndex:p};b.push(R),!n&&!o&&(e+=" ")}return{template:xi(e),elementsToBindings:a}}function Ta(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Ii(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Ta(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let u=e.get(++s);u&&Ta(u,a,n)}while(a=i.nextNode())}return n}function _i(t){let{template:e,elementsToBindings:n}=It(Ei,t,()=>ji(t)),o=e.cloneNode(!0).content.firstElementChild,i=Ii(o,n);return function(s){return Ci(s,i),o}}function Ai(t){let e=It(ki,t,()=>new Map),n=Ti;function o(a,...s){let u=It(e,a,()=>new Map);return It(u,n,()=>_i(a))(s)}function i(a,s,u){return a.map((r,p)=>{let c=n;n=u(r);try{return s(r,p)}finally{n=c}})}return{map:i,html:o}}function Bi(t,e,n,o,i,a,s,u,r){let{labelWithSkin:p,titleForEmoji:c,unicodeWithSkin:y}=n,{html:g,map:b}=Ai(e);function x(d,L,T){return b(d,(I,j)=>g`<button role="${L?"option":"menuitem"}" aria-selected="${L?j===e.activeSearchItem:null}" aria-label="${p(I,e.currentSkinTone)}" title="${c(I)}" class="${"emoji"+(L&&j===e.activeSearchItem?" active":"")+(I.unicode?"":" custom-emoji")}" id="${`${T}-${I.id}`}" style="${I.unicode?null:`--custom-emoji-background: url(${JSON.stringify(I.url)})`}">${I.unicode?y(I,e.currentSkinTone):""}</button>`,I=>`${T}-${I.id}`)}let _=g`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${b(e.skinTones,(d,L)=>g`<div id="skintone-${L}" class="emoji ${L===e.activeSkinTone?"active":""}" aria-selected="${L===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[L]}" aria-label="${e.i18n.skinTones[L]}">${d}</div>`,d=>d)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${b(e.groups,d=>g`<button role="tab" class="nav-button" aria-controls="tab-${d.id}" aria-label="${e.i18n.categories[d.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===d.id}" title="${e.i18n.categories[d.name]}" data-group-id="${d.id}"><div class="nav-emoji emoji">${d.emoji}</div></button>`,d=>d.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${b(e.currentEmojisWithCategories,(d,L)=>g`<div><div id="menu-label-${L}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:d.category?d.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${L!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(d.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${L}" id="${e.searchMode?"search-results":null}">${x(d.emojis,e.searchMode,"emo")}</div></div>`,d=>d.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${x(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,R=(d,L)=>{for(let T of t.querySelectorAll(`[${d}]`))L(T,T.getAttribute(d))};if(r){t.appendChild(_);for(let d of["click","focusout","input","keydown","keyup"])R(`data-on-${d}`,(L,T)=>{L.addEventListener(d,o[T])});R("data-ref",(d,L)=>{a[L]=d}),s.addEventListener("abort",()=>{t.removeChild(_)})}R("data-action",(d,L)=>{let T=u.get(L);T||u.set(L,T=new WeakSet),T.has(d)||(T.add(d),i[L](d))})}var Xt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Hi(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let p=[...i];i.clear();try{for(let c of p)c()}finally{a=!1,i.size&&(a=!0,Xt(s))}},u=new Proxy({},{get(p,c){if(n){let y=o.get(c);y||(y=new Set,o.set(c,y)),y.add(n)}return p[c]},set(p,c,y){if(p[c]!==y){p[c]=y;let g=o.get(c);if(g){for(let b of g)i.add(b);a||(a=!0,Xt(s))}}return!0}}),r=p=>{let c=()=>{let y=n;n=c;try{return p()}finally{n=y}};return c()};return t.addEventListener("abort",()=>{e=!0}),{state:u,createEffect:r}}function kn(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var Sa=new WeakMap;function qi(t,e,n){{let o=t.closest(".tabpanel"),i=Sa.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),Sa.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var Tn=[],{assign:Jt}=Object;function Pi(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=Hi(i),u=new Map;Jt(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Jt(a,e),Jt(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:ni,isRtl:!1,currentGroupIndex:0,groups:hn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let r=$=>{t.getElementById($).focus()},p=$=>t.getElementById(`emo-${$.id}`),c=($,P)=>{n.rootElement.dispatchEvent(new CustomEvent($,{detail:P,bubbles:!0,composed:!0}))},y=($,P)=>$.id===P.id,g=($,P)=>{let{category:U,emojis:oe}=$,{category:Me,emojis:Ie}=P;return U!==Me?!1:kn(oe,Ie,y)},b=$=>{kn(a.currentEmojis,$,y)||(a.currentEmojis=$)},x=$=>{a.searchMode!==$&&(a.searchMode=$)},v=$=>{kn(a.currentEmojisWithCategories,$,g)||(a.currentEmojisWithCategories=$)},_=($,P)=>P&&$.skins&&$.skins[P]||$.unicode,L={labelWithSkin:($,P)=>vi([$.name||_($,P),$.annotation,...$.shortcodes||Tn].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||Tn).join(", "),unicodeWithSkin:_},T={onClickSkinToneButton:ke,onEmojiClick:fe,onNavClick:we,onNavKeydown:Se,onSearchKeydown:h,onSkinToneOptionsClick:me,onSkinToneOptionsFocusOut:it,onSkinToneOptionsKeydown:se,onSkinToneOptionsKeyup:ye,onSearchInput:Ye},I={calculateEmojiGridStyle:A,updateOnIntersection:B},j=!0;s(()=>{Bi(t,a,L,T,I,n,i,u,j),j=!1}),a.emojiVersion||wn().then($=>{$||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function $(){let P=!1,U=setTimeout(()=>{P=!0,a.message=a.i18n.loadingMessage},ei);try{await a.database.ready(),a.databaseLoaded=!0}catch(oe){console.error(oe),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(U),P&&(P=!1,a.message="")}}a.database&&$()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${ha};`}),s(()=>{a.customEmoji&&a.database&&q()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Sn&&(a.groups=Sn):a.groups!==hn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=hn)}),s(()=>{async function $(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}$()}),s(()=>{a.skinTones=Array(ha).fill().map(($,P)=>mi(a.skinToneEmoji,P))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function $(){let{database:P}=a,U=(await Promise.all(ai.map(oe=>P.getEmojiByUnicodeOrName(oe)))).filter(Boolean);a.defaultFavoriteEmojis=U}a.databaseLoaded&&$()});function q(){let{customEmoji:$,database:P}=a,U=$||Tn;P.customEmoji!==U&&(P.customEmoji=U)}s(()=>{async function $(){q();let{database:P,defaultFavoriteEmojis:U,numColumns:oe}=a,Me=await P.getTopFavoriteEmoji(oe),Ie=await ie(Ca([...Me,...U],Ae=>Ae.unicode||Ae.name).slice(0,oe));a.currentFavorites=Ie}a.databaseLoaded&&a.defaultFavoriteEmojis&&$()});function A($){bi($,i,()=>{{let P=getComputedStyle(n.rootElement),U=parseInt(P.getPropertyValue("--num-columns"),10),oe=P.getPropertyValue("direction")==="rtl";a.numColumns=U,a.isRtl=oe}})}function B($){qi($,i,P=>{for(let{target:U,isIntersecting:oe}of P)U.classList.toggle("onscreen",oe)})}s(()=>{async function $(){let{searchText:P,currentGroup:U,databaseLoaded:oe,customEmoji:Me}=a;if(!oe)a.currentEmojis=[],a.searchMode=!1;else if(P.length>=Qo){let Ie=await W(P);a.searchText===P&&(b(Ie),x(!0))}else{let{id:Ie}=U;if(Ie!==-1||Me&&Me.length){let Ae=await F(Ie);a.currentGroup.id===Ie&&(b(Ae),x(!1))}}}$()});let O=()=>{Kt(()=>wi(n.tabpanelElement))};s(()=>{let{currentEmojis:$,emojiVersion:P}=a,U=$.filter(oe=>oe.unicode).filter(oe=>va(oe)&&!$n.has(oe.unicode));if(!P&&U.length)b($),Kt(()=>Z(U));else{let oe=P?$:$.filter(le);b(oe),O()}});function Z($){hi($,n.baselineEmoji,p)?O():a.currentEmojis=[...a.currentEmojis]}function le($){return!$.unicode||!va($)||$n.get($.unicode)}async function X($){let P=a.emojiVersion||await wn();return $.filter(({version:U})=>!U||U<=P)}async function ie($){return gi($,a.emojiVersion||await wn())}async function F($){let P=$===-1?a.customEmoji:await a.database.getEmojiByGroup($);return ie(await X(P))}async function W($){return ie(await X(await a.database.getEmojiBySearchQuery($)))}s(()=>{}),s(()=>{function $(){let{searchMode:U,currentEmojis:oe}=a;if(U)return[{category:"",emojis:oe}];let Me=new Map;for(let Ie of oe){let Ae=Ie.category||"",Ve=Me.get(Ae);Ve||(Ve=[],Me.set(Ae,Ve)),Ve.push(Ie)}return[...Me.entries()].map(([Ie,Ae])=>({category:Ie,emojis:Ae})).sort((Ie,Ae)=>a.customCategorySorting(Ie.category,Ae.category))}let P=$();v(P)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:$}=a;La(()=>{a.searchText=($||"").trim(),a.activeSearchItem=-1})});function h($){if(!a.searchMode||!a.currentEmojis.length)return;let P=U=>{Xe($),a.activeSearchItem=xn(U,a.activeSearchItem,a.currentEmojis)};switch($.key){case"ArrowDown":return P(!1);case"ArrowUp":return P(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return Xe($),z(a.currentEmojis[a.activeSearchItem].id)}}function we($){let{target:P}=$,U=P.closest(".nav-button");if(!U)return;let oe=parseInt(U.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(Me=>Me.id===oe)}function Se($){let{target:P,key:U}=$,oe=Me=>{Me&&(Xe($),Me.focus())};switch(U){case"ArrowLeft":return oe(P.previousElementSibling);case"ArrowRight":return oe(P.nextElementSibling);case"Home":return oe(P.parentElement.firstElementChild);case"End":return oe(P.parentElement.lastElementChild)}}async function re($){let P=await a.database.getEmojiByUnicodeOrName($),U=[...a.currentEmojis,...a.currentFavorites].find(Me=>Me.id===$),oe=U.unicode&&_(U,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount($),{emoji:P,skinTone:a.currentSkinTone,...oe&&{unicode:oe},...U.name&&{name:U.name}}}async function z($){let P=re($);c("emoji-click-sync",P),c("emoji-click",await P)}function fe($){let{target:P}=$;if(!P.classList.contains("emoji"))return;Xe($);let U=P.id.substring(4);z(U)}function Q($){a.currentSkinTone=$,a.skinTonePickerExpanded=!1,r("skintone-button"),c("skin-tone-change",{skinTone:$}),a.database.setPreferredSkinTone($)}function me($){let{target:{id:P}}=$,U=P&&P.match(/^skintone-(\d)/);if(!U)return;Xe($);let oe=parseInt(U[1],10);Q(oe)}function ke($){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(Xe($),Kt(()=>r("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function se($){if(!a.skinTonePickerExpanded)return;let P=async U=>{Xe($),a.activeSkinTone=U};switch($.key){case"ArrowUp":return P(xn(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return P(xn(!1,a.activeSkinTone,a.skinTones));case"Home":return P(0);case"End":return P(a.skinTones.length-1);case"Enter":return Xe($),Q(a.activeSkinTone);case"Escape":return Xe($),a.skinTonePickerExpanded=!1,r("skintone-button")}}function ye($){if(a.skinTonePickerExpanded&&$.key===" ")return Xe($),Q(a.activeSkinTone)}async function it($){let{relatedTarget:P}=$;(!P||P.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function Ye($){a.rawSearchText=$.target.value}return{$set($){Jt(a,$)},$destroy(){o.abort()}}}var Ri="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Oi="en",zi={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Ni=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',ja=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Di=`:host{--emoji-font-family:${Ma}}`,kt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=Ni+Di,this.shadowRoot.appendChild(n),this._ctx={locale:Oi,dataSource:Ri,skinToneEmoji:ti,customCategorySorting:oi,customEmoji:null,i18n:zi,emojiVersion:null,...e};for(let o of ja)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){$a(this),this._cmp||(this._cmp=Pi(this.shadowRoot,this._ctx))}disconnectedCallback(){$a(this),Xt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new jt({locale:e,dataSource:n}))}_dbFlush(){Xt(()=>this._dbCreate())}},Ia={};for(let t of ja)Ia[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(kt.prototype,Ia);function $a(t){t instanceof kt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",kt);var _a={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Aa="omnichannel-floating-context-menu";function pt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ze(){document.getElementById(Aa)?.remove()}function Ba(t,e,n){ze();let o=document.createElement("div");o.id=Aa,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,u=t,r=e;u+i.width>a-12&&(u=Math.max(12,a-i.width-12)),r+i.height>s-12&&(r=Math.max(12,s-i.height-12)),o.style.left=`${u}px`,o.style.top=`${r}px`,o.style.visibility="visible",o.addEventListener("click",y=>y.stopPropagation()),o.addEventListener("contextmenu",y=>y.preventDefault());let p=()=>{ze(),document.removeEventListener("click",p),document.removeEventListener("scroll",p,!0),document.removeEventListener("keydown",c)},c=y=>{y.key==="Escape"&&p()};return setTimeout(()=>{document.addEventListener("click",p),document.addEventListener("scroll",p,!0),document.addEventListener("keydown",c)},0),o}function Ha(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:u}=n,r=o.conversation_status==="closed",p=Number(o.unread_count||0)>0,c=new Set(Array.isArray(o.tags)?o.tags:[]),y=i.filter(v=>v.scope==="chat"||v.scope==="both"),g=a.length>0?a.map(v=>{let _=String(v.full_name||v.name||"Agente"),R=o.assigned_to_user_id===String(v.id)||o.assigned_to_name===_;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${R?"is-active":""}" data-uid="${pt(v.id)}" data-uname="${pt(_)}">
                <i class="${R?"ri-check-line":"ri-user-line"}"></i>
                <span>${pt(_)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',b=y.length>0?y.map(v=>{let _=c.has(v.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${_?"is-active":""}" data-tag="${pt(v.name)}">
                <span class="omni-ctx-tag-dot" style="background:${pt(v.color||"#3b82f6")};"></span>
                <span style="flex:1;">${pt(v.name)}</span>
                ${_?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',x=Ba(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${r?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${r?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${pt(o.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${g}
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
          ${b}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);x.querySelectorAll(".js-ctx-open-sub").forEach(v=>{v.addEventListener("click",_=>{_.stopPropagation();let R=v.dataset.sub;x.querySelectorAll(".omni-ctx-submenu").forEach(d=>{let L=d;L.id===`ctx-sub-${R}`?L.style.display=L.style.display==="flex"?"none":"flex":L.style.display="none"})})}),x.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{ze();try{let v=r?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:v})}),M(v==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await u()}catch(v){M("Error",v.message,"danger")}}),x.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{ze();try{let v=p?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(v,{method:"POST"}),M(p?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await u()}catch(v){M("Error",v.message,"danger")}}),x.querySelectorAll(".js-ctx-assign-agent").forEach(v=>{v.addEventListener("click",async()=>{let _=v.dataset.uid||"",R=v.dataset.uname||"";ze();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:_,user_name:R})}),M(R?`Asignado a ${R}`:"Asignaci\xF3n removida",o.contact_name,"success"),await u()}catch(d){M("Error asignando chat",d.message,"danger")}})}),x.querySelectorAll(".js-ctx-toggle-tag").forEach(v=>{v.addEventListener("click",async()=>{let _=v.dataset.tag||"";if(_){c.has(_)?c.delete(_):c.add(_),ze();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(c)})}),M("Etiquetas actualizadas",o.contact_name,"success"),await u()}catch(R){M("Error actualizando etiquetas",R.message,"danger")}}})}),x.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(ze(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),M("Conversaci\xF3n eliminada",o.contact_name,"success"),await u()}catch(v){M("Error eliminando chat",v.message,"danger")}})}function qa(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:u,onForward:r,onOpenNotesWithDraft:p}=n,c=Number(o.pinned_message_id||0)===Number(i.id),g=Ba(t,e,`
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
        <i class="${c?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${c?"Desfijar":"Fijar"}</span>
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
    `);g.querySelectorAll(".js-ctx-msg-react").forEach(b=>{b.addEventListener("click",async()=>{let x=b.dataset.emoji||"";if(ze(),!!x)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:x})}),await s()}catch(v){M("Error al reaccionar",v.message,"danger")}})}),g.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{ze(),u(i)}),g.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{ze();let b=String(i.body||"").trim();if(!b){M("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(b),M("Copiado","Texto copiado al portapapeles.","success")}catch{M("No se pudo copiar",b,"info")}}),g.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{ze(),r(i)}),g.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{ze();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:c?null:i.id,body:c?"":i.body||"[Archivo adjunto]"})}),M(c?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(b){M("Error fijando mensaje",b.message,"danger")}}),g.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{ze();let b=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(b){b.classList.toggle("is-selected-msg");let x=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;M(x>0?`${x} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),g.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{ze();let b=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!b||!b.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${b.trim()}`})}),M("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),p("")}catch(x){M("Error guardando recordatorio",x.message,"danger")}}),g.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{ze();let b=String(i.body||"").trim();p(b?`Ref. mensaje: "${b.slice(0,120)}"
`:"")})}var Pa={open:{label:"ABIERTO",color:"#3b82f6",bg:"rgba(59,130,246,0.18)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",bg:"rgba(245,158,11,0.18)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",bg:"rgba(139,92,246,0.18)",step:2},resolved:{label:"RESUELTO",color:"#10b981",bg:"rgba(16,185,129,0.18)",step:3},closed:{label:"CERRADO",color:"#64748b",bg:"rgba(100,116,139,0.18)",step:3}},Ra={low:{label:"Baja",color:"#64748b"},normal:{label:"Normal",color:"#2563eb"},high:{label:"Alta",color:"#f59e0b"},urgent:{label:"Urgente",color:"#ef4444"}};function Ln(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function Ui(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let u of i){let r=s?`${s} ${u}`:u;if(t.measureText(r).width>n&&s){if(a.push(s),s=u,a.length>=o-1)break}else s=r}if(s){let u=s;if(a.length===o-1&&i.length>0)for(;t.measureText(u+"\u2026").width>n&&u.length>4;)u=u.slice(0,-1);a.push(u)}return a.slice(0,o)}function Oa(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=840,i.height=480;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),u=Pa[s]||Pa.open,r=String(t.priority||"normal").toLowerCase(),p=Ra[r]||Ra.normal,c=t.code||`TKT-${String(t.id).padStart(4,"0")}`,y=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});a.fillStyle="#f1f5f9",a.fillRect(0,0,840,480);let g=28,b=24,x=784,v=432;a.save(),a.shadowColor="rgba(15, 23, 42, 0.14)",a.shadowBlur=24,a.shadowOffsetY=8,Ln(a,g,b,x,v,26),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Ln(a,g,b,x,v,26),a.clip();let _=154,R=a.createLinearGradient(g,b,g+x,b+_);R.addColorStop(0,"#0f172a"),R.addColorStop(1,"#1e293b"),a.fillStyle=R,a.fillRect(g,b,x,_),a.fillStyle=u.color,a.fillRect(g,b,x,6),a.fillStyle="rgba(255,255,255,0.68)",a.font='600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),g+32,b+42),a.fillStyle="#ffffff",a.font='700 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${c}`,g+32,b+84),a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let L=a.measureText(u.label).width+34,T=34,I=g+x-L-30,j=b+34;Ln(a,I,j,L,T,17),a.fillStyle=u.bg,a.fill(),a.strokeStyle=u.color,a.lineWidth=1.5,a.stroke(),a.beginPath(),a.arc(I+14,j+T/2,4,0,Math.PI*2),a.fillStyle=u.color,a.fill(),a.fillStyle="#ffffff",a.fillText(u.label,I+24,j+21);let q=["Recibido","En atenci\xF3n","Resuelto"],A=b+118,B=g+42,O=g+x-42,Z=(O-B)/2;a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=3,a.beginPath(),a.moveTo(B,A),a.lineTo(O,A),a.stroke();let le=B+Z*Math.min(2,Math.max(0,u.step-1));a.strokeStyle=u.color,a.lineWidth=3.5,a.beginPath(),a.moveTo(B,A),a.lineTo(le,A),a.stroke(),q.forEach((fe,Q)=>{let me=B+Z*Q,ke=Q+1<=u.step;a.beginPath(),a.arc(me,A,ke?7:5,0,Math.PI*2),a.fillStyle=ke?u.color:"#475569",a.fill(),ke&&(a.strokeStyle="#ffffff",a.lineWidth=2,a.stroke()),a.fillStyle=ke?"#ffffff":"rgba(255,255,255,0.5)",a.font='600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=Q===0?"left":Q===2?"right":"center",a.fillText(fe,me,A+22)}),a.textAlign="left";let X=b+_+2;a.setLineDash([7,6]),a.strokeStyle="#e2e8f0",a.lineWidth=2,a.beginPath(),a.moveTo(g+18,X),a.lineTo(g+x-18,X),a.stroke(),a.setLineDash([]);let ie=X+34;a.fillStyle="#64748b",a.font='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",g+32,ie),a.fillStyle="#0f172a",a.font='700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Ui(a,t.subject||"Atenci\xF3n de soporte",x-64,2).forEach((fe,Q)=>{a.fillText(fe,g+32,ie+28+Q*28)});let W=ie+96,h=g+32,we=g+290,Se=g+540,re=(fe,Q,me,ke,se="#0f172a")=>{a.fillStyle="#64748b",a.font='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(me.toUpperCase(),fe,Q),a.fillStyle=se,a.font='600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String(ke||"\u2014").slice(0,26),fe,Q+22)};re(h,W,"Cliente",t.customerName||"Cliente"),re(we,W,"Categor\xEDa",t.category||"Soporte T\xE9cnico"),re(Se,W,"Prioridad",p.label,p.color);let z=W+58;return re(h,z,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar"),re(we,z,"Actualizado",y),a.fillStyle="#94a3b8",a.font='500 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas agregar informaci\xF3n adicional.",g+32,b+v-22),a.restore(),a.fillStyle="#f1f5f9",a.beginPath(),a.arc(g,X,13,0,Math.PI*2),a.arc(g+x,X,13,0,Math.PI*2),a.fill(),i.toDataURL("image/jpeg",.88)}function Yt(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function ce(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Fi(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function Na(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,draftNote:s=""}=t,u=new Set(Array.isArray(e.tags)?e.tags:[]),r=i.filter(x=>x.scope==="chat"||x.scope==="both"),p=n?Fi(n):0,c=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',y=`
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <button
            type="button"
            id="btn-crm-rp-upload-avatar"
            class="crm-rp-avatar crm-rp-avatar-btn"
            style="background:${ce(e.avatar_color||"#2563eb")};"
            title="Cambiar foto del contacto"
            aria-label="Cambiar foto del contacto"
          >
            ${e.avatar_url?`<img src="${ce(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${ce((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
            <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
          </button>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${ce(n?.fullName||e.contact_name)}</strong>
              ${c}
            </div>
            <div class="crm-rp-sub">
              <i class="ri-phone-line"></i> ${ce(n?.phone||e.contact_handle||"--")}
            </div>
          </div>
        </div>

        <div class="crm-rp-meta-list">
          <div class="crm-rp-meta-row">
            <i class="ri-map-pin-2-line"></i>
            <span>${ce(n?.address||"Sin direcci\xF3n registrada")}</span>
          </div>
          ${n?.identification?`<div class="crm-rp-meta-row"><i class="ri-id-card-line"></i><span>DNI/RUC: <strong>${ce(n.identification)}</strong> \xB7 ${ce(n.customerCode||"")}</span></div>`:""}
          ${n?.email?`<div class="crm-rp-meta-row"><i class="ri-mail-line"></i><span>${ce(n.email)}</span></div>`:""}
          ${e.assigned_to_name?`<div class="crm-rp-meta-row"><i class="ri-user-star-line"></i><span>Agente: <strong>${ce(e.assigned_to_name)}</strong></span></div>`:""}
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
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-months">${n?`${p} ${p===1?"mes":"meses"}`:"\u2014"}</strong>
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
              ${ce(n?.serviceName||n?.planName||"Sin plan")}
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
          ${r.length>0?r.map(x=>{let v=u.has(x.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${v?"is-active":""}"
                        data-tag="${ce(x.name)}"
                        style="--tag-c:${ce(x.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${ce(x.name)}</span>
                        ${v?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${ce(s)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(x=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${ce(x.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${ce(x.author_name||"Agente")} \xB7 ${x.created_at?new Date(x.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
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
  `}function Da(t){let{conv:e,customer:n,users:o=[],apiFetch:i,refreshInbox:a,onSwitchTab:s,onClose:u}=t,r=document.getElementById("crm-right-panel");if(!r)return;r.querySelector("#btn-close-side-drawer")?.addEventListener("click",u);let p=r.querySelector("#crm-rp-avatar-input");r.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{p?.click()}),p?.addEventListener("change",async()=>{let A=p.files?.[0];if(p.value="",!!A)try{let B=URL.createObjectURL(A),O=await new Promise((le,X)=>{let ie=new Image;ie.onload=()=>{try{let W=document.createElement("canvas");W.width=512,W.height=512;let h=W.getContext("2d");if(!h)return X(new Error("Canvas no disponible"));let we=Math.min(ie.width,ie.height),Se=(ie.width-we)/2,re=(ie.height-we)/2;h.drawImage(ie,Se,re,we,we,0,0,512,512),URL.revokeObjectURL(B),le(W.toDataURL("image/jpeg",.86))}catch(F){URL.revokeObjectURL(B),X(F)}},ie.onerror=()=>{URL.revokeObjectURL(B),X(new Error("No se pudo leer la imagen"))},ie.src=B}),Z=await i(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:O})});Z?.avatar_url&&(e.avatar_url=Z.avatar_url,M("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await a())}catch(B){M("Error subiendo foto",B.message,"danger")}});let c=async A=>{let B=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),O=Oa(A,B);if(!O)return;let Z=A.code||`TKT-${String(A.id).padStart(4,"0")}`,le=Yt(A.status),X=`\u{1F3AB} Ticket #${Z} \u2014 Estado: ${le}${A.assignedTechnician?` \xB7 T\xE9cnico: ${A.assignedTechnician}`:""}`;await i(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:X,media_type:"image",media_url:O,media_filename:`${Z.toLowerCase()}.jpg`,media_mimetype:"image/jpeg"})})},y=r.querySelector("#crm-rp-new-ticket-form"),g=r.querySelector("#crm-tkt-tech"),b=r.querySelector("#crm-tkt-tech-search"),x=r.querySelector("#crm-tech-search-wrap"),v=r.querySelector("#crm-tech-dropdown"),_=r.querySelector("#crm-tech-selected-chip"),R=o.map(A=>({id:String(A.id||""),name:String(A.full_name||A.name||A.username||"Usuario").trim(),role:String(A.role_name||A.roleName||A.role||"Usuario").trim(),email:String(A.email||A.username||"").trim(),avatarUrl:String(A.avatarUrl||A.avatar_url||"").trim()})),d=!1,L=async()=>{if(!d){d=!0;try{let A=await i("/api/users"),B=Array.isArray(A?.data)?A.data:Array.isArray(A?.users)?A.users:[];B.length>0&&(R=B.filter(O=>O.active!==!1&&O.status!=="inactive").map(O=>({id:String(O.id||""),name:String(O.name||O.full_name||O.fullName||O.username||"Usuario").trim(),role:String(O.roleName||O.role_name||O.role||"Usuario").trim(),email:String(O.email||O.username||"").trim(),avatarUrl:String(O.avatarUrl||O.avatar_url||"").trim()})))}catch{}}},T=()=>{g&&(g.value=""),_&&(_.style.display="none",_.innerHTML=""),x&&(x.style.display="flex"),b&&(b.value="")},I=A=>{if(g&&(g.value=A.name),v&&(v.style.display="none"),x&&(x.style.display="none"),_){let B=A.name.split(/\s+/).map(O=>O[0]||"").join("").slice(0,2).toUpperCase()||"US";_.innerHTML=`
        <span class="crm-tech-mini-av">${A.avatarUrl?`<img src="${ce(A.avatarUrl)}" alt="" />`:ce(B)}</span>
        <div style="min-width:0;flex:1;">
          <strong style="display:block;font-size:0.78rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ce(A.name)}</strong>
          <span style="display:block;font-size:0.68rem;color:var(--ui-text-3);">${ce(A.role)}</span>
        </div>
        <button type="button" id="btn-crm-tech-clear" class="crm-tech-clear-btn" title="Quitar t\xE9cnico">
          <i class="ri-close-line"></i>
        </button>
      `,_.style.display="flex",_.querySelector("#btn-crm-tech-clear")?.addEventListener("click",()=>{T(),b?.focus()})}},j=A=>{if(!v)return;let B=A.trim().toLowerCase(),O=R.filter(Z=>!B||Z.name.toLowerCase().includes(B)||Z.role.toLowerCase().includes(B)||Z.email.toLowerCase().includes(B));O.length===0?v.innerHTML=`<div class="crm-tech-empty">No se encontraron usuarios para "${ce(A)}"</div>`:(v.innerHTML=O.slice(0,12).map((Z,le)=>{let X=Z.name.split(/\s+/).map(ie=>ie[0]||"").join("").slice(0,2).toUpperCase()||"US";return`
            <button type="button" class="crm-tech-opt js-crm-tech-opt" data-idx="${le}" role="option">
              <span class="crm-tech-mini-av">${Z.avatarUrl?`<img src="${ce(Z.avatarUrl)}" alt="" />`:ce(X)}</span>
              <span class="crm-tech-opt-info">
                <strong>${ce(Z.name)}</strong>
                <small>${ce(Z.role)}${Z.email?` \xB7 ${ce(Z.email)}`:""}</small>
              </span>
            </button>
          `}).join(""),v.querySelectorAll(".js-crm-tech-opt").forEach(Z=>{Z.addEventListener("mousedown",le=>{le.preventDefault();let X=Number(Z.dataset.idx),ie=O[X];ie&&I(ie)})})),v.style.display="flex"};b?.addEventListener("focus",async()=>{await L(),j(b.value)}),b?.addEventListener("input",()=>{j(b.value)}),b?.addEventListener("blur",()=>{setTimeout(()=>{v&&(v.style.display="none")},160)}),r.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!y)return;let A=y.style.display==="none";y.style.display=A?"flex":"none",A&&(L(),r.querySelector("#crm-tkt-subject")?.focus())}),r.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{y&&(y.reset(),T(),y.style.display="none")}),y?.addEventListener("submit",async A=>{A.preventDefault();let B=String(r.querySelector("#crm-tkt-subject")?.value||"").trim();if(!B)return;let O=String(r.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),Z=String(r.querySelector("#crm-tkt-priority")?.value||"normal"),le=String(r.querySelector("#crm-tkt-tech")?.value||"").trim(),X=String(r.querySelector("#crm-tkt-desc")?.value||"").trim(),ie=!!r.querySelector("#crm-tkt-notify")?.checked;try{let F=await i("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:O,priority:Z,subject:B,description:X,status:"open",assignedTechnician:le})});y.reset(),T(),y.style.display="none",ie&&F?.ticket?(await c({id:F.ticket.id,subject:F.ticket.subject,category:F.ticket.category,priority:F.ticket.priority,status:F.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:F.ticket.assigned_technician,updatedAt:F.ticket.created_at}),M("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):M("Ticket creado",`#TKT-${String(F?.ticket?.id||"").padStart(4,"0")}`,"success"),await a()}catch(F){M("Error creando ticket",F.message,"danger")}}),r.querySelectorAll(".js-crm-rp-tab").forEach(A=>{A.addEventListener("click",()=>{let B=A.dataset.tab||"profile";s(B)})}),r.querySelectorAll(".js-crm-rp-toggle-tag").forEach(A=>{A.addEventListener("click",async()=>{let B=A.dataset.tag||"";if(!B)return;let O=new Set(Array.isArray(e.tags)?e.tags:[]);O.has(B)?O.delete(B):O.add(B);try{await i(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(O)})}),await a()}catch(Z){M("Error actualizando etiquetas",Z.message,"danger")}})}),r.querySelector("#crm-rp-note-form")?.addEventListener("submit",async A=>{A.preventDefault();let B=r.querySelector("#crm-rp-note-input"),O=String(B?.value||"").trim();if(O)try{await i(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:O})}),B&&(B.value=""),M("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await a()}catch(Z){M("Error guardando nota",Z.message,"danger")}}),r.querySelectorAll(".js-crm-rp-del-note").forEach(A=>{A.addEventListener("click",async()=>{let B=Number(A.dataset.noteId);if(B)try{await i(`/api/inbox/notes/${B}`,{method:"DELETE"}),await a()}catch(O){M("Error eliminando nota",O.message,"danger")}})}),(async()=>{let A=document.getElementById("crm-rp-invoices-list"),B=document.getElementById("crm-rp-invoices-count"),O=document.getElementById("crm-rp-tickets-list"),Z=document.getElementById("crm-rp-tickets-count"),le=document.getElementById("crm-rp-kpi-tickets");if(A)if(!n?.id)A.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',B&&(B.textContent="0");else try{let X=await i(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),ie=Array.isArray(X?.data)?X.data:[];B&&(B.textContent=String(ie.length)),ie.length===0?A.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':A.innerHTML=ie.slice(0,12).map(F=>{let W=String(F.status||"pending").toLowerCase(),h=W==="paid"?"is-ok":W==="overdue"?"is-danger":"is-warn",we=W==="paid"?"Pagado":W==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${ce(F.period||F.invoiceNumber||`Recibo #${F.id}`)}</strong>
                      <div class="crm-rp-row-sub">${ce(F.invoiceNumber||"")}${F.dueDate?` \xB7 Vence ${ce(String(F.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${za(F.amount??F.total??0)}</div>
                      <span class="crm-rp-badge ${h}">${we}</span>
                    </div>
                  </div>
                `}).join("")}catch{A.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[X,ie]=await Promise.all([i("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?i(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),W=(Array.isArray(X?.tickets)?X.tickets:[]).filter(z=>Number(z.conversation_id)===Number(e.id)||n?.id&&Number(z.customer_id)===Number(n.id)),h=Array.isArray(ie?.data)?ie.data:[],we=n?.id?h.filter(z=>Number(z.customerId)===Number(n.id)||n.fullName&&String(z.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],Se=[...W.map(z=>({rawId:Number(z.id),isSupportTicket:!0,code:`TKT-${String(z.id).padStart(4,"0")}`,subject:z.subject||z.category||"Ticket de soporte",category:z.category||"Soporte T\xE9cnico",detail:z.description||"",status:String(z.status||"open"),priority:String(z.priority||"normal"),technician:String(z.assigned_technician||""),date:z.updated_at||z.created_at||""})),...we.map(z=>({rawId:Number(z.id),isSupportTicket:!1,code:z.orderCode||`ORD-${z.id}`,subject:z.title||z.type||"Orden t\xE9cnica",category:z.type||"Operaciones",detail:z.notes||z.address||"",status:String(z.status||"pending"),priority:String(z.priority||"normal"),technician:String(z.assignedTechnician||""),date:z.createdAt||""}))],re=Se.filter(z=>!["closed","resolved","completed","cancelled","rejected"].includes(z.status.toLowerCase())).length;le&&(le.textContent=Se.length>0?`${Se.length} (${re} ab.)`:"0"),Z&&(Z.textContent=String(Se.length)),O&&(Se.length===0?O.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(O.innerHTML=Se.map((z,fe)=>{let Q=z.status.toLowerCase(),ke=["closed","resolved","completed"].includes(Q)?"is-ok":Q==="urgent"||z.priority==="high"||z.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${ce(z.code)} \xB7 ${ce(z.subject)}</strong>
                    <span class="crm-rp-badge ${ke}">${ce(Yt(z.status))}</span>
                  </div>
                  ${z.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${ce(z.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${z.technician?`T\xE9cnico: <strong>${ce(z.technician)}</strong> \xB7 `:""}${z.date?new Date(z.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${z.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${fe}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${Q==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${Q==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${Q==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${Q==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${Q==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${fe}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),O.querySelectorAll(".js-crm-tkt-status").forEach(z=>{z.addEventListener("change",async()=>{let fe=Number(z.dataset.tktIdx),Q=Se[fe],me=z.value;if(!(!Q||!Q.isSupportTicket))try{await i(`/api/bot/tickets/${Q.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:me})}),Q.status=me,await c({id:Q.rawId,code:Q.code,subject:Q.subject,category:Q.category,priority:Q.priority,status:me,customerName:n?.fullName||e.contact_name,assignedTechnician:Q.technician,updatedAt:new Date().toISOString()}),M(`Ticket ${Q.code} actualizado`,`Estado: ${Yt(me)} \u2014 Tarjeta enviada al cliente.`,"success"),await a()}catch(ke){M("Error actualizando ticket",ke.message,"danger")}})}),O.querySelectorAll(".js-crm-tkt-send-card").forEach(z=>{z.addEventListener("click",async()=>{let fe=Number(z.dataset.tktIdx),Q=Se[fe];if(Q)try{await c({id:Q.rawId,code:Q.code,subject:Q.subject,category:Q.category,priority:Q.priority,status:Q.status,customerName:n?.fullName||e.contact_name,assignedTechnician:Q.technician,updatedAt:new Date().toISOString()}),M("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${Q.code} al chat.`,"success"),await a()}catch(me){M("Error enviando tarjeta",me.message,"danger")}})})))}catch{le&&(le.textContent="0"),O&&(O.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var at=new Map,gt=[],Mn=0;async function Ja(t=!1){let e=Date.now();if(!t&&gt.length>0&&e-Mn<3e4)return gt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return gt=n,Mn=e,gt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(gt=i.data,Mn=e)}catch{}return gt}function Qt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Zt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:gt;if(!n||n.length===0)return Ja(!1).catch(()=>{}),null;let o=[Qt(t.contact_phone),Qt(t.external_contact_id),Qt(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let u=Qt(s.phone);return u&&o.includes(u)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}function Cn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),u=document.getElementById("chat-composer-input"),r=document.getElementById("btn-toggle-emoji-picker"),p=document.getElementById("btn-attach-media-file"),c=document.getElementById("btn-open-quick-replies-inline"),y=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let g=e||!i;u&&(u.disabled=g,u.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),r&&r.setAttribute("aria-disabled",g?"true":"false"),p&&p.setAttribute("aria-disabled",g?"true":"false"),c&&c.setAttribute("aria-disabled",g?"true":"false"),y&&(y.disabled=g)}function N(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function _t(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${w("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${w("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${w("refresh",11)}<span>Reintentar</span>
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
  `}function Bn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${w("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${w("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function bt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Wi(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function At(t,e,n="",o=""){let i=Wi(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function en(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function Ua(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function qn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Bt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Vi(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function Gi(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Ka(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,u=t.detail||a;return{pct:o,detail:u,title:s}}function Ji(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=Ka(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Pt=new Map;function Xa(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function jn(t){return t?N(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function In(t){let e=Xa(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Pt.get(n);if(a){let s=a.title||o,u=a.description||"",r=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${r?`<div class="wa-link-preview-img-box"><img src="${r}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${N(s)}</strong>
          ${u?`<p class="wa-link-preview-desc">${N(u)}</p>`:""}
          <span class="wa-link-preview-domain">${w("link",11)} ${N(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${N(o)}</strong>
        <span class="wa-link-preview-domain">${w("link",11)} ${N(o)}</span>
      </div>
    </a>
  `}async function Ki(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Pt.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(p=>p.json()),o&&!o.error&&Pt.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",u=o.image||"",r=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${r}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${r}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${N(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${N(s)}</p>`:""}
          <span class="wa-link-preview-domain">${w("link",11)} ${N(o.domain||i)}</span>
        </div>
      `}catch{}})}function Xi(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Yi(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${N(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${N(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${N(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${w("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${w("play",16)}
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
              <span class="wa-audio-mic-indicator" title="Nota de voz">${w("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${N(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${w("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${N(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${N(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${w("download",15)}
        </a>
      </div>
    </div>
  `}function Ya(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(d=>d&&d.platform==="whatsapp"),s=d=>{if(!d)return"";let L=i.find(j=>j.id===d);if(!L)return"";let T=String(L.display_name||L.name||"").trim(),I=String(L.phone_number||"").trim();return T||(I?`\xB7\xB7\xB7${I.slice(-4)}`:d.slice(0,8))},u=t.conversations.filter(d=>{if(t.channelFilter!=="all"&&d.channel!==t.channelFilter||t.accountFilter&&(d.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let L=bt(d.tags_json),T=d.tag&&d.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!L.some(I=>I.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let L=t.searchQuery.toLowerCase(),T=bt(d.tags_json).join(" ").toLowerCase();return d.contact_name.toLowerCase().includes(L)||d.contact_handle.toLowerCase().includes(L)||d.last_message_text.toLowerCase().includes(L)||T.includes(L)}return!0}),r=t.selectedConversationId!==null&&u.find(d=>d.id===t.selectedConversationId)||null,p=r?t.messages.filter(d=>d.conversation_id===r.id):[],c=r?t.notes.filter(d=>d.conversation_id===r.id):[],y=r?bt(r.tags_json):[],g=r?.assigned_user_id&&t.users.find(d=>d.id===r.assigned_user_id)||null,b=u.map(d=>{let L=r?.id===d.id,T=cn(d.contact_name,"WA"),I=bt(d.tags_json),j=I.slice(0,2),q=Math.max(0,I.length-2),A=d.assigned_user_id?t.users.find(O=>O.id===d.assigned_user_id):null,B=a.length>1&&d.channel==="whatsapp"&&d.octuvia_account_id?s(d.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${L?"active":""} js-select-conv" data-conv-id="${d.id}">
          <div class="conv-avatar" style="background:${d.avatar_color};">
            ${d.avatar_url?`<img src="${N(d.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${T||"WA"}</span>`}
            <span class="conv-channel-badge ch-${d.channel}" title="${Gi(d.channel)}">
              ${sn(d.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${d.contact_name}</span>
                ${B?`<span class="conv-line-badge" title="L\xEDnea: ${N(B)}">${N(B)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${d.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${d.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${j.length>0?j.map(O=>At(O,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${d.contact_handle}</span>`}
                ${q>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${q}</span>`:""}
                ${A?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${A.full_name}">\u2022 ${A.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${d.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${d.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),x=(d,L)=>{let T=d.sender_type==="contact",I=d.sender_type==="chatbot"||d.sender_type==="bot",j=L===p.length-1,q=d.media_type==="audio",A=d.media_type==="sticker"||!!d.media_url?.includes("sticker"),B=d.media_type==="image"&&!A,O=d.media_type==="video",Z=!!(d.reply_to_body||d.reply_to_media_url),le=d.reply_to_media_type==="image"||!!d.reply_to_media_url,X=Z?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${d.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${N(d.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${le?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${w("image",12)} Foto</span> `:""}
                ${N(d.reply_to_body||(le?"Foto":""))}
              </div>
            </div>
            ${d.reply_to_media_url&&le?`
              <div class="chat-quoted-thumb-box">
                <img src="${d.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",F=d.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",h=!!d.is_forwarded?`<div class="chat-msg-forwarded-label">${w("cornerUpRight",11)} <span>Reenviado</span></div>`:"",we=Array.isArray(d.reactions_json)?d.reactions_json:[],re=`
        ${we.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(we.reduce((se,ye)=>(se[ye.emoji]=(se[ye.emoji]||0)+1,se),{})).map(([se,ye])=>`<span class="msg-reaction-chip">${N(se)}${ye>1?`<small>${ye}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${d.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${w("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${d.id}"
            data-sender="${N(d.sender_name)}"
            data-body="${N(d.body||(d.media_type==="image"?"Foto":d.media_type?`[${d.media_type}]`:""))}"
            data-media-type="${d.media_type||"none"}"
            data-media-url="${d.media_url||""}"
            title="Responder"
          >
            ${w("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${d.id}"
            data-sender="${N(d.sender_name)}"
            data-body="${N(d.body||"")}"
            data-media-type="${d.media_type||"none"}"
            data-media-url="${d.media_url||""}"
            data-media-filename="${N(d.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${w("cornerUpRight",13)}
          </button>
        </div>
      `;if(q){let se=d.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${F}" data-id="${d.id}" data-sender="${N(d.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${se}" data-is-incoming="${T}" data-is-deleted="${!!d.is_deleted}" data-is-edited="${!!d.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${j?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${se}">
              ${h}
              ${X}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${w("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(ye=>`<span class="wa-wave-bar" style="height:${ye}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${w("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${d.time_label}</span>
                      ${d.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":_t(d.delivery_status,d.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${re}
            </div>
          </div>
        `}if(A){let se=d.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${F}" data-id="${d.id}" data-sender="${N(d.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${se}" data-is-incoming="${T}" data-is-deleted="${!!d.is_deleted}" data-is-edited="${!!d.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${j?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${h}
              ${X}
              <div class="wa-sticker-media-wrapper ${se?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${se}" data-media-title="Sticker de ${N(d.sender_name)}">
                ${se?`<img src="${se}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Bn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${d.time_label}</span>
                  ${d.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(d.delivery_status,d.id)}
                </span>
              </div>
              ${re}
            </div>
          </div>
        `}if(B){let se=d.media_url||"",ye=d.body&&!d.body.startsWith("[Foto")&&d.body!=="[Foto enviada]"&&d.body!=="null"?d.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${F}" data-id="${d.id}" data-sender="${N(d.sender_name)}" data-body="${N(ye||"Foto")}" data-media-type="image" data-media-url="${se}" data-is-incoming="${T}" data-is-deleted="${!!d.is_deleted}" data-is-edited="${!!d.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${j?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${h}
              ${X}
              <div class="wa-image-media-wrapper ${se?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${se}" data-media-title="${N(d.media_filename||"Foto de WhatsApp")}">
                ${se?`<img src="${se}" alt="${N(d.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Bn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${d.time_label}</span>
                  ${d.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(d.delivery_status,d.id)}
                </div>
              </div>
              ${ye?`<div class="wa-image-caption-text">${jn(ye)}</div>`:""}
              ${ye?In(ye):""}
              ${re}
            </div>
          </div>
        `}if(O){let se=d.media_url||"",ye=d.body&&!d.body.startsWith("[Video")&&d.body!=="[Video enviado]"&&d.body!=="null"?d.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${F}" data-id="${d.id}" data-sender="${N(d.sender_name)}" data-body="${N(ye||"Video")}" data-media-type="video" data-media-url="${se}" data-is-incoming="${T}" data-is-deleted="${!!d.is_deleted}" data-is-edited="${!!d.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${j?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${h}
              ${X}
              <div class="wa-video-media-wrapper ${se?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${se}" data-media-title="${N(d.media_filename||"Video de WhatsApp")}">
                <video src="${se}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${w("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${d.time_label}</span>
                  ${d.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(d.delivery_status,d.id)}
                </div>
              </div>
              ${ye?`<div class="wa-video-caption-text">${jn(ye)}</div>`:""}
              ${ye?In(ye):""}
              ${re}
            </div>
          </div>
        `}let z=d.body&&d.body!=="[Audio enviado]"?d.body:"",fe=z?In(z):"",Q=L>0?p[L-1]:null,me=!!Q&&Q.sender_type===d.sender_type&&Q.sender_name===d.sender_name,ke=!T&&!I&&d.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(d.sender_name||"")?"T\xFA":d.sender_name;return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${I?"is-chatbot":""} ${me?"is-grouped":""} ${F}" data-id="${d.id}" data-sender="${N(d.sender_name)}" data-body="${N(z)}" data-media-type="${d.media_type||"none"}" data-media-url="${d.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!d.is_deleted}" data-is-edited="${!!d.is_edited}">
          <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${j?"latest-target":""}">
            ${h}
            ${!me||I||d.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${I?w("bot",12):d.sender_type==="broadcast"?w("megaphone",12):""}
                      <span>${N(ke)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Xi(d.delivery_via)}</span>
                  </div>`:""}
            ${X}
            ${Yi(d)}
            ${d.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':z?`<div class="chat-msg-text">${jn(z)}</div>`:""}
            ${d.is_deleted?"":fe}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${d.time_label}</span>
              ${d.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":_t(d.delivery_status,d.id)}
            </div>
            ${re}
          </div>
        </div>
      `},v="",_=p.map((d,L)=>{let T="",I=d.created_at?new Date(d.created_at):null;if(I&&!Number.isNaN(I.getTime())){let j=ea(I);j!==v&&(v=j,T=`<div class="chat-date-separator" role="separator"><span>${Zn(I)}</span></div>`)}return T+x(d,L)}).join("");return`
    <div class="inbox-workspace-100vh">
      ${typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner")?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${w("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${w("close",13)}</button>
          </div>
        </div>
      `:""}

      ${Ji(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(d=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===d.id?"active":""} js-filter-channel"
                    data-channel="${d.id}"
                    title="${d.label}"
                    aria-label="${d.label}"
                  >
                    ${sn(d.id,18)}
                  </button>
                `).join("")}
            </div>

            ${a.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(d=>{let L=s(d.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===d.id?"active":""} js-filter-account" data-account-id="${N(d.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${N(L)}</span>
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
                ${t.tags.map(d=>At(d.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===d.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${d.name}" role="button" tabindex="0"`)).join("")}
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
                    value="${N(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${b||(t.channelFilter==="facebook"?o.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${w("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${o.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${w("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${w("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${w("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${w("instagram",30)}</span>
                      <strong>${o.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${o.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${o.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${w("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${w("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${w("tiktok",30)}</span>
                      <strong>${o.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${o.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${o.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${w("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?o.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${w("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${w("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${w("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${o.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${w("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${w("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${w("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${w("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${w("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${r?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${w("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${r.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  ${r.avatar_url?`<img src="${N(r.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${cn(r.contact_name,"WA")}</span>`}
                  <span class="conv-channel-badge ch-${r.channel}">
                    ${w(Vi(r.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${r.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${r.contact_handle})</span>
                    ${g?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${g.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${y.length>0?y.map(d=>At(d,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(at.get(r.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${r.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${at.get(r.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${w("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${at.get(r.id)==="human"?"Humano":at.get(r.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${w("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Etiquetas y Notas)"
                  aria-label="Panel CRM del cliente"
                >
                  ${w("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let d=Zt(r);return d?`Cliente (${d.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let d=Zt(r);if(!d)return"";let L=d.status==="suspended",T=Number(d.balance||0),I=j=>typeof window.formatCurrency=="function"?window.formatCurrency(j):`S/ ${Number(j||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${L?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${L?"#ef4444":"#10b981"};">
                      ${L?"Suspendido":d.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${N(d.customerCode||"CLI")}</strong>
                    <span>\xB7 ${N(d.serviceName||d.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${T>0?"#f59e0b":"var(--text-muted)"};font-weight:${T>0?"700":"500"};">\xB7 Saldo: ${I(T)}</span>
                    ${d.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${N(d.napCode)}</span>`:""}
                    ${d.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${N(d.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${d.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${r.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${r.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${N(r.pinned_message_body||"Mensaje fijado")}</span>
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
                    ${w("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${w("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${N(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${w("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${w("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${w("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${p.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${w("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${_}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${w("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${w("plus",11)}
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
                          ${w("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${N(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${w("image",12)} Foto:</span> `:""}${N(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${w("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${w(qn(t.pendingAttachment.media_type),12)}
                          <span>${Bt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${w("close",13)}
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

                  ${(()=>{let L=(r?at.get(r.id)||"bot":"human")==="bot",T=!n||L?"disabled":"",I=!n||L?'aria-disabled="true"':'aria-disabled="false"',j=L?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje...";return`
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
                        ${I}
                      >
                        <i class="ri-emotion-happy-line"></i>
                      </button>

                      <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                        Escribir mensaje para ${r.contact_name}
                      </label>
                      <textarea
                        id="chat-composer-input"
                        class="chat-composer-textarea"
                        rows="1"
                        enterkeyhint="send"
                        placeholder="${j}"
                        ${T}
                      ></textarea>

                      <button
                        type="button"
                        class="chat-pill-icon-btn chat-pill-qr-desktop"
                        id="btn-open-quick-replies-inline"
                        title="Respuestas r\xE1pidas"
                        aria-label="Respuestas r\xE1pidas"
                        ${I}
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
                        ${I}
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
                        ${w("send",18)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${w("mic",19)}
                      </span>
                    </button>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let d=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||d&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),I=Zt(r),j=t.notes.filter(q=>q.conversation_id===r.id);return Na({conv:r,customer:I,activeTab:T,tags:t.tags,notes:j,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${t.channelFilter==="facebook"?w("facebook",26):t.channelFilter==="instagram"?w("instagram",26):t.channelFilter==="tiktok"?w("tiktok",26):t.channelFilter==="whatsapp"?w("whatsapp",26):w("messageSquare",26)}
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
                    ${w("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${t.channelFilter==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${w("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${w("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="whatsapp"?`<button type="button" class="btn btn-secondary js-opt-sync-wa">${w("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-all">${w("refresh",14)}<span>Sincronizar canales</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${w("lock",12)}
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
              ${w("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${w("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${w("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${w("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${w("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${w("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${w("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${w("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${w("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function et(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let u=i?.media_url||"",r=i?.media_filename||"",p=i?.media_mimetype||"";(()=>{let y=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${w("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${w("close",16)}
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
            <label class="form-label" for="qr-media-file">Subir archivo de ${Bt(y)} (se enviar\xE1 por WhatsApp)</label>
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
                <span>${r?`Archivo: ${r}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${i?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${w("save",14)}
              <span>${i?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(v=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${v.shortcut}</span>
                    <strong style="font-size:0.85rem;">${v.title}</strong>
                    ${v.media_type&&v.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${w(qn(v.media_type),11)}
                            <span>${Bt(v.media_type)}: ${v.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${v.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${v.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${w("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${v.id}">
                    ${w("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${v.id}" data-shortcut="${v.shortcut}">
                    ${w("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(v=>{v.addEventListener("click",()=>{let _=Number(v.getAttribute("data-id")),R=e.quickReplies.find(d=>d.id===_);R&&a&&(a(R),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let g=s.querySelector("#qr-media-type"),b=s.querySelector("#qr-media-upload-row");g?.addEventListener("change",()=>{b&&(b.style.display=g.value==="none"?"none":"flex")});let x=s.querySelector("#qr-media-file");x?.addEventListener("change",async()=>{let v=x.files?.[0];if(!v)return;u=await en(v),r=v.name,p=v.type||"application/octet-stream";let _=s.querySelector("#qr-media-status-badge");_&&(_.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${r}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async v=>{v.preventDefault();let _=s.querySelector("#qr-shortcut").value.trim(),R=s.querySelector("#qr-title").value.trim(),d=s.querySelector("#qr-body").value.trim(),L=s.querySelector("#qr-media-type").value;if(L!=="none"&&!u){M("Suba un archivo multimedia",`Seleccione un archivo de ${Bt(L)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let T={shortcut:_,title:R,body:d,media_type:L,media_url:L==="none"?"":u,media_filename:L==="none"?"":r,media_mimetype:L==="none"?"":p};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(T)}),M("Respuesta actualizada",`El comando /${_} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(T)}),M("Respuesta creada",`El comando /${_} ya est\xE1 disponible con /.`,"success")),await o(),et({sub:e,apiFetch:n,refreshInbox:o})}catch(T){M("Error guardando respuesta",T.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(v=>{v.addEventListener("click",()=>{let _=Number(v.getAttribute("data-id")),R=e.quickReplies.find(d=>d.id===_);R&&et({sub:e,apiFetch:n,refreshInbox:o,editingItem:R})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(v=>{v.addEventListener("click",async()=>{let _=Number(v.getAttribute("data-id")),R=v.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${_}`,{method:"DELETE"}),M("Respuesta eliminada",`Se elimin\xF3 /${R}.`,"info"),await o(),et({sub:e,apiFetch:n,refreshInbox:o})}catch(d){M("Error al eliminar",d.message,"danger")}})})})(),s.open||s.showModal()}function Ht(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${w("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${w("close",16)}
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
          ${w("save",14)}
          <span>${i?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(r=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${At(r.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${r.scope==="chat"?"Chats":r.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${r.id}">
                  ${w("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${r.id}" data-name="${r.name}">
                  ${w("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),u=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{u&&(u.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async r=>{r.preventDefault();let p=a.querySelector("#tag-crud-name").value.trim(),c=s?.value||"#6366f1",y=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:p,color:c,scope:y})}),M("Etiqueta actualizada",`Se actualiz\xF3 "${p}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:p,color:c,scope:y})}),M("Etiqueta creada",`La etiqueta "${p}" est\xE1 lista para usarse.`,"success")),await o(),Ht({sub:e,apiFetch:n,refreshInbox:o})}catch(g){M("Error guardando etiqueta",g.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(r=>{r.addEventListener("click",()=>{let p=Number(r.getAttribute("data-id")),c=e.tags.find(y=>y.id===p);c&&Ht({sub:e,apiFetch:n,refreshInbox:o,editingTag:c})})}),a.querySelectorAll(".js-delete-tag-item").forEach(r=>{r.addEventListener("click",async()=>{let p=Number(r.getAttribute("data-id"));try{await n(`/api/inbox/tags/${p}`,{method:"DELETE"}),await o(),Ht({sub:e,apiFetch:n,refreshInbox:o})}catch(c){M("Error al eliminar etiqueta",c.message,"danger")}})}),a.open||a.showModal()}function Qa(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Wn(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${w("tiktok",18)}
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
            ${w("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${w("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${w("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Qi(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var tn=null,nn=null,qt=null;function an(){tn!==null&&(window.clearInterval(tn),tn=null),nn!==null&&(window.clearInterval(nn),nn=null),qt!==null&&(qt.close(),qt=null)}var Ge=new Map,Tt=0;function Za(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,o=e.createOscillator(),i=e.createGain();o.type="sine",o.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),o.connect(i),i.connect(e.destination),o.start(n),o.stop(n+.14);let a=e.createOscillator(),s=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(s),s.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function Zi(t,e){if(Za(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function es(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${N(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${w("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${w("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${w("maximize",17)}
          </button>
        </div>
      </div>
    `:n=`
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${N(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${N(t.mediaTitle||"Archivo Adjunto")}</strong>
        <span class="lightbox-filetype">${t.mediaType.toUpperCase()}</span>
      </div>
      <div class="lightbox-actions-box">
        ${t.mediaType==="image"?`
          <button type="button" class="lightbox-btn" id="lightbox-zoom-in" title="Acercar (+)">
            ${w("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${w("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${N(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${w("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${w("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),u=e.querySelector(".js-theater-scrub"),r=e.querySelector(".js-theater-time"),p=e.querySelector(".js-theater-speed"),c=e.querySelector(".js-theater-mute"),y=e.querySelector(".js-theater-fullscreen");if(i){let g=L=>{if(isNaN(L)||!isFinite(L))return"0:00";let T=Math.floor(L/60),I=Math.floor(L%60);return`${T}:${I<10?"0":""}${I}`},b=()=>{if(r&&(r.textContent=`${g(i.currentTime)} / ${g(i.duration||0)}`),s&&i.duration){let L=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${L}%`}};i.addEventListener("timeupdate",b),i.addEventListener("loadedmetadata",b);let x=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=w("pause",18))):(i.pause(),a&&(a.innerHTML=w("play",18)))};if(a?.addEventListener("click",x),i.addEventListener("click",x),i.addEventListener("ended",()=>{a&&(a.innerHTML=w("play",18))}),u){let L=T=>{let I=u.getBoundingClientRect(),q=Math.max(0,Math.min(I.width,T.clientX-I.left))/I.width;i.duration&&(i.currentTime=q*i.duration,b())};u.addEventListener("click",L)}let v=[1,1.25,1.5,2],_=0;p?.addEventListener("click",()=>{_=(_+1)%v.length;let L=v[_];i.playbackRate=L,p&&(p.textContent=`${L}x`)}),c?.addEventListener("click",()=>{i.muted=!i.muted,c&&(c.innerHTML=i.muted?w("volumeX",17):w("volume2",17))}),y?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let R=L=>{L.key===" "||L.code==="Space"?(L.preventDefault(),x()):L.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):L.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):L.key==="m"||L.key==="M"?(i.muted=!i.muted,c&&(c.innerHTML=i.muted?w("volumeX",17):w("volume2",17))):(L.key==="f"||L.key==="F")&&y?.click()};window.addEventListener("keydown",R),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",R)})}}}function ts(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,u=0,r=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");r&&(o.addEventListener("touchstart",p=>{p.touches.length===1&&(i=p.touches[0].clientX,a=p.touches[0].clientY,s=!1,u=0,r.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",p=>{if(p.touches.length!==1)return;let c=p.touches[0].clientX-i,y=p.touches[0].clientY-a;if(!s&&Math.abs(c)>10&&Math.abs(c)>Math.abs(y)*1.2&&(s=!0),s){let g=Math.sign(c)*Math.min(80,Math.pow(Math.abs(c),.85)*2.2);u=c,r.style.transform=`translateX(${g}px)`,o.classList.toggle("swipe-active",Math.abs(g)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(r.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",r.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(u)>55)){let p=Number(o.getAttribute("data-id")||0),c=o.getAttribute("data-sender")||"Mensaje",y=o.getAttribute("data-body")||"",g=o.getAttribute("data-media-type")||"none",b=o.getAttribute("data-media-url")||"";p&&(navigator.vibrate&&navigator.vibrate(35),e({id:p,sender:c,body:y,media_type:g,media_url:b}))}},{passive:!0}))})}function _n(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:u,refreshInbox:r}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let p=new Set,c="",y=document.createElement("div");y.id="crm-forward-modal-overlay",y.className="system-confirm-overlay";let g="";o==="image"&&i?g=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${w("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${N(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${w("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${w("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${N(n||"Video")}</span>
      </div>
    `:o==="audio"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${w("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${w("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${N(a||"Archivo adjunto")}</span>
      </div>
    `:g=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${N(n)}
      </div>
    `,y.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${w("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${w("close",15)}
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
            ${w("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${w("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(y);let b=y.querySelector("#forward-contacts-container"),x=y.querySelector("#forward-search-input"),v=y.querySelector("#btn-confirm-forward"),_=y.querySelector("#forward-confirm-text"),R=y.querySelector("#forward-selected-count"),d=()=>{let I=c.toLowerCase().trim(),j=s.conversations.filter(q=>I?q.contact_name.toLowerCase().includes(I)||q.contact_handle.toLowerCase().includes(I):!0);if(j.length===0){b.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}b.innerHTML=j.map(q=>{let A=p.has(q.id),B=q.contact_name?q.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${A?"is-selected":""}" data-conv-id="${q.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${A?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${B}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${N(q.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${N(q.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${q.channel}
            </span>
          </div>
        `}).join(""),b.querySelectorAll(".forward-contact-item").forEach(q=>{q.addEventListener("click",()=>{let A=Number(q.getAttribute("data-conv-id"));A&&(p.has(A)?p.delete(A):p.add(A),L(),d())})})},L=()=>{let I=p.size;R.textContent=`${I} chat${I===1?"":"s"} seleccionado${I===1?"":"s"}`,I===0?(v.disabled=!0,_.textContent="Reenviar"):I===1?(v.disabled=!1,_.textContent="Reenviar a 1 chat"):(v.disabled=!1,_.textContent=`Reenviar a ${I} chats`)};x?.addEventListener("input",()=>{c=x.value,d()});let T=()=>y.remove();y.querySelector("#btn-close-forward-modal")?.addEventListener("click",T),y.querySelector("#btn-cancel-forward")?.addEventListener("click",T),y.addEventListener("click",I=>{I.target===y&&T()}),v.addEventListener("click",async()=>{if(p.size!==0){v.disabled=!0,v.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await u(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(p)})}),M("Mensaje reenviado",`El mensaje fue reenviado a ${p.size} chat(s) con \xE9xito.`,"success"),T(),await r()}catch(I){M("Error al reenviar",I.message||"No se pudo reenviar el mensaje","danger"),v.disabled=!1,L()}}}),d(),setTimeout(()=>x?.focus(),80)}function ns(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(c=>c&&c.platform==="whatsapp"):[],a=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${w("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(c=>{let y=c.display_name||c.name||c.phone_number||c.id,g=c.phone_number&&c.phone_number!==y?` (${c.phone_number})`:"";return`<option value="${N(c.id)}" ${c.id===a?"selected":""}>${N(y+g)}</option>`}).join("")}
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
            ${w("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let u=c=>{c.key==="Escape"&&(c.stopPropagation(),r())};window.addEventListener("keydown",u);let r=()=>{window.removeEventListener("keydown",u),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",r),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",r),s.addEventListener("click",c=>{c.target===s&&r()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async c=>{c.preventDefault();let y=s.querySelector("#new-contact-name"),g=s.querySelector("#new-contact-phone"),b=s.querySelector("#btn-submit-new-contact"),x=y.value.trim(),v=g.value.trim(),_=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!x||!v))try{b.disabled=!0,b.textContent="Iniciando chat...";let R=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:x,contact_handle:v,channel:"whatsapp",..._?{octuvia_account_id:_}:{}})});r(),e.selectedConversationId=R.id,await o(),M("Chat Abierto",`Conversaci\xF3n lista con ${x}.`,"success")}catch(R){b.disabled=!1,b.textContent="Comenzar Chat",M("Error al iniciar chat",R.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var K=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function St(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function eo(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=K.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(K.currentMessageId){let r=document.querySelector(`.chat-msg-row[data-id="${K.currentMessageId}"] .wa-audio-bubble`);if(r){let p=r.querySelector(".js-wa-audio-toggle"),c=r.querySelector(".js-wa-audio-fill"),y=r.querySelector(".js-wa-audio-time"),g=r.querySelector(".js-wa-audio-speed");p&&(p.innerHTML=o?w("pause",16):w("play",16)),c&&(c.style.width=`${s}%`),y&&(y.textContent=o||a>0?St(a):St(i)),g&&(g.textContent=`${K.playbackRate}x`),o?r.classList.add("playing"):r.classList.remove("playing")}}let u=document.getElementById("nexus-floating-audio-bar");if(u){let p=window.__nexusCurrentSubState?.selectedConversationId!==K.conversationId,c=K.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${K.currentMessageId}"]`):!1;if(!!K.currentSrc&&(p||!c)){u.style.display="flex";let g=u.querySelector(".js-floating-audio-toggle"),b=u.querySelector(".js-floating-audio-sender"),x=u.querySelector(".js-floating-audio-fill"),v=u.querySelector(".js-floating-audio-time"),_=u.querySelector(".js-floating-audio-speed");g&&(g.innerHTML=o?w("pause",18):w("play",18)),b&&(b.innerHTML=`${w("mic",13)} <span>${N(K.senderName||"Nota de voz")}</span>`),x&&(x.style.width=`${s}%`),v&&(v.textContent=`${St(a)} / ${St(i)}`),_&&(_.textContent=`${K.playbackRate}x`)}else u.style.display="none"}},e=K.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),K.currentSrc=null,K.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function as(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,eo();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${w("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${w("mic",13)} <span>Nota de voz</span>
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
        ${w("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=K.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));K.audio.duration&&(K.audio.currentTime=s*K.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),K.playbackRate===1?K.playbackRate=1.5:K.playbackRate===1.5?K.playbackRate=2:K.playbackRate=1,K.audio.playbackRate=K.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${K.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),K.audio.pause(),K.currentSrc=null,K.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;K.conversationId&&o&&i&&o.selectedConversationId!==K.conversationId&&(o.selectedConversationId=K.conversationId,i())}))}function os(t=document,e){eo(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",u=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",r=o.querySelector(".js-wa-audio-toggle"),p=o.querySelector(".js-wa-audio-fill"),c=o.querySelector(".js-wa-audio-track"),y=o.querySelector(".js-wa-audio-time"),g=o.querySelector(".js-wa-audio-speed");if(!(!r||!u)){if(K.currentMessageId===a&&K.currentSrc===u){let b=K.audio,x=!b.paused&&!b.ended;r.innerHTML=x?w("pause",16):w("play",16),x&&o.classList.add("playing");let v=b.duration||0,_=b.currentTime||0,R=v>0?_/v*100:0;p&&(p.style.width=`${R}%`),y&&(y.textContent=x||_>0?St(_):St(v)),g&&(g.textContent=`${K.playbackRate}x`)}r.addEventListener("click",b=>{b.stopPropagation();let x=K.audio;K.currentSrc===u?x.paused?x.play().catch(()=>{}):x.pause():(x.pause(),K.currentSrc=u,K.currentMessageId=a,K.conversationId=e?.selectedConversationId||null,K.senderName=s,x.src=u,x.playbackRate=K.playbackRate,x.play().catch(()=>{}))}),c?.addEventListener("click",b=>{b.stopPropagation();let x=K.audio;K.currentSrc!==u&&(x.pause(),K.currentSrc=u,K.currentMessageId=a,K.conversationId=e?.selectedConversationId||null,K.senderName=s,x.src=u,x.playbackRate=K.playbackRate);let v=c.getBoundingClientRect(),_=b.clientX-v.left,R=Math.max(0,Math.min(1,_/v.width));x.duration&&(x.currentTime=R*x.duration),x.paused&&x.play().catch(()=>{})}),g?.addEventListener("click",b=>{b.stopPropagation(),K.playbackRate===1?K.playbackRate=1.5:K.playbackRate===1.5?K.playbackRate=2:K.playbackRate=1,K.audio.playbackRate=K.playbackRate,g.textContent=`${K.playbackRate}x`})}})}function is(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${w("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${w("close",15)}
        </button>
      </div>

      <form id="form-edit-message" style="display:flex;flex-direction:column;gap:0.95rem;">
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="edit-message-text" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Contenido del Mensaje</label>
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${N(n)}</textarea>
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);">Al guardar, el mensaje mostrar\xE1 el distintivo "(editado)" junto a la hora.</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-edit">
            ${w("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let u=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",u),a.querySelector("#btn-cancel-edit")?.addEventListener("click",u),a.addEventListener("click",p=>{p.target===a&&u()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async p=>{p.preventDefault();let c=s.value.trim();if(!c)return;let y=a.querySelector("#btn-submit-edit");y.disabled=!0,y.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:c})}),u(),await i(),M("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(g){y.disabled=!1,y.textContent="Guardar Cambios",M("Error al editar",g.message||"No se pudo editar el mensaje","danger")}})}function ss(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${N(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function rs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),u=s?JSON.parse(s)?.token:"";u&&a.setRequestHeader("Authorization",`Bearer ${u}`);let r=localStorage.getItem("turbonetwork_active_tenant")||"";r&&a.setRequestHeader("x-tenant-id",r)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var De=null,Fa=!1,Wa=new WeakMap,An=!1,yt="",mt=null,ot=0,Va=null;function cs(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function to(){document.getElementById("wa-conn-banner")?.remove()}function ls(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${w("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${w("close",14)}</button>
  `}function Ga(t){if(!t)return;if(t==="connected"){mt!==null&&(window.clearTimeout(mt),mt=null);let o=An&&yt!==""&&yt!=="connected";An=!0,yt=t,to(),o&&M("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=yt==="connected"||An;if(yt=t,!e)return;ls(t),mt!==null&&window.clearTimeout(mt);let n=t==="awaiting_scan"||t==="disconnected";mt=window.setTimeout(()=>{if(mt=null,yt!=="connected"){cs();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Hn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(ot=0);let o=n>=260||ot>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=ot>0?String(ot):"",i.style.display=ot>0?"inline-flex":"none")}function ds(){Fa||(Fa=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&De){t.stopPropagation();let u=n.getAttribute("data-id");if(!u)return;n.disabled=!0;try{await De.apiFetch(`/api/inbox/messages/${u}/retry`,{method:"POST"}),await De.refreshInbox()}catch(r){n.disabled=!1,M("No se pudo reintentar",r.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let u=o.closest(".wa-media-failed"),r=u?Wa.get(u):void 0;if(u&&r){let p=`r=${Date.now()}`;u.innerHTML=r.replace(/(src=")([^"]+)(")/g,(c,y,g,b)=>`${y}${g}${g.includes("?")?"&":"?"}${p}${b}`),u.classList.remove("wa-media-failed"),u.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&De){t.stopPropagation(),De.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){to();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),r=u?.getAttribute("data-for");u?.remove();let p=i.getAttribute("data-id")||"";if(r===p)return;let c=document.createElement("div");c.id="msg-reaction-popover",c.className="msg-reaction-popover",c.setAttribute("data-for",p),c.setAttribute("role","menu"),c.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(b=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${b}" aria-label="Reaccionar con ${b}">${b}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${w("close",13)}</button>`,document.body.appendChild(c);let y=i.getBoundingClientRect(),g=c.offsetWidth||260;c.style.top=`${Math.max(8,y.top-48)}px`,c.style.left=`${Math.min(window.innerWidth-g-8,Math.max(8,y.left-g/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&De){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),r=u?.getAttribute("data-for"),p=a.getAttribute("data-emoji")||"";if(u?.remove(),!r)return;try{await De.apiFetch(`/api/inbox/messages/${r}/reaction`,{method:"POST",body:JSON.stringify({emoji:p})}),await De.refreshInbox()}catch(c){M("No se pudo reaccionar",c.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&De){t.stopPropagation();let u=document.getElementById("chat-messages-scroller"),r=u?.scrollHeight??0,p=u?.scrollTop??0;s.disabled=!0,De.sub.messageLimit=(De.sub.messageLimit||250)+250;try{await De.refreshInbox();let c=document.getElementById("chat-messages-scroller");c&&(c.scrollTop=c.scrollHeight-r+p)}catch(c){M("No se pudieron cargar mensajes anteriores",c.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let u=document.getElementById("chat-messages-scroller");u&&u.scrollTo({top:u.scrollHeight,behavior:"smooth"}),ot=0,Hn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Wa.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Bn(!0))},!0))}function no(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(De={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},ds(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let l=String(e.connections.wa_qr_status);l!==yt&&Ga(l)}Va!==e.selectedConversationId&&(ot=0,Va=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Hn,{passive:!0}),window.setTimeout(Hn,60);let u=[],r=-1,p=document.getElementById("chat-search-input"),c=document.getElementById("chat-search-count"),y=l=>{u.forEach(f=>f.classList.remove("chat-search-current"));let m=u[r];m&&(m.classList.add("chat-search-current"),l&&m.scrollIntoView({block:"center",behavior:"smooth"})),c&&(c.textContent=u.length>0?`${r+1} de ${u.length}`:p?.value.trim()?"Sin resultados":"")},g=l=>{document.querySelectorAll(".chat-search-hit").forEach(f=>f.classList.remove("chat-search-hit","chat-search-current")),u=[];let m=(e.messageSearch?.query||"").trim().toLowerCase();m&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(f=>{(f.textContent||"").toLowerCase().includes(m)&&(f.classList.add("chat-search-hit"),u.push(f))}),r=u.length>0?u.length-1:-1,y(l)},b=l=>{u.length!==0&&(r=(r+l+u.length)%u.length,y(!0))},x=document.getElementById("btn-toggle-conv-bot-mode");if(x){let l=Number(x.dataset.convId||0),m=l>0?at.get(l):void 0;Cn(m||"bot"),l>0&&n(`/api/bot/conversations/${l}/state`).then(f=>{let k=f?.state?.mode||"bot";at.set(l,k),Cn(k)}).catch(()=>{}),x.addEventListener("click",async()=>{if(!l)return;let k=(x.dataset.mode||"bot")==="bot"?"human":"bot";try{let S=(await n(`/api/bot/conversations/${l}/mode`,{method:"PUT",body:JSON.stringify({mode:k})}))?.state?.mode||k;at.set(l,S),Cn(S),M(S==="human"?"Atenci\xF3n Humana":"Bot Activo",S==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(E){M("Error",E.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Fn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Dt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Dt()}),Xn(),Yn(()=>{e.mobileView="list",a()}),Qn(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let m=l.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${l.id}/status`,{method:"PATCH",body:JSON.stringify({status:m})}),l.conversation_status=m,M(m==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(f){M("Error",f.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let l=e.conversations.find(m=>m.id===e.selectedConversationId);l&&Nt(l,async()=>{await o()})});let v=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l?.octuvia_conversation_id)return;let m=Date.now();m-v<8e3||(v=m,n(`/api/inbox/conversations/${l.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let l=!e.messageSearch?.open;e.messageSearch={open:l,query:l&&e.messageSearch?.query||""},a(),l&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>b(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>b(-1));let _=null;p?.addEventListener("input",()=>{e.messageSearch={open:!0,query:p.value},_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>g(!0),180)}),p?.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),b(l.shiftKey?-1:1)):l.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&g(!1),an(),Qi(),as({sub:e,rerender:a}),os(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ge.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(l=>{l.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let R=l=>{let m=document.getElementById("chat-composer-input"),f=document.getElementById("slash-command-popover");if(f&&(f.style.display="none"),l.media_type&&l.media_type!=="none"&&l.media_url){e.pendingAttachment={media_type:l.media_type,media_url:l.media_url,media_filename:l.media_filename||`${l.shortcut}`,media_mimetype:l.media_mimetype||"application/octet-stream"},a();let k=document.getElementById("chat-composer-input");k&&(k.value=l.body,k.focus())}else m&&(m.value=l.body,m.focus())},d=0,L=!1,T=null,I=async(l=!1)=>{if(L)return;if(!document.querySelector(".inbox-workspace-100vh")){an();return}L=!0;let m=document.activeElement,f=m&&(m.id==="inbox-search-input"||m.id==="chat-composer-input"||m.id==="new-conv-note-input");try{let k=!1;try{let be=await n("/api/inbox/sync-status"),te=!!e.waSync?.active;if(e.waSync=be,be.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Re,detail:Oe,title:Je}=Ka(be),Ne=document.getElementById("wa-sync-title"),Be=document.getElementById("wa-sync-detail"),We=document.getElementById("wa-sync-bar-fill");Ne&&(Ne.textContent=Je),Be&&(Be.textContent=Oe),We&&(We.style.width=`${Re}%`)}if(!l&&Date.now()-d<2e3)return}else if(te){k=!0;let xe=document.getElementById("wa-sync-banner");xe&&xe.remove()}}catch{}d=Date.now();let E=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",S=await n(E);if(Tt===0)Tt=S.messages.reduce((be,te)=>Math.max(be,te.id),0);else{let be=S.messages.filter(te=>te.id>Tt&&te.sender_type==="contact");if(be.length>0){let te=be[be.length-1];Tt=S.messages.reduce((xe,Re)=>Math.max(xe,Re.id),0),Zi(te.sender_name,te.body),M(`Mensaje de ${te.sender_name}`,te.body||"Nuevo archivo o nota de voz recibido.","info")}else Tt=Math.max(Tt,S.messages.reduce((te,xe)=>Math.max(te,xe.id),0))}let ae=S.messages.length!==e.messages.length,pe=(S.messages[S.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),ge=S.messages.some(be=>{let te=e.messages.find(xe=>xe.id===be.id);return te&&(te.delivery_status!==be.delivery_status||JSON.stringify(te.reactions_json||[])!==JSON.stringify(be.reactions_json||[]))}),Le=S.conversations.some(be=>{let te=e.conversations.find(xe=>xe.id===be.id);return te&&te.unread_count!==be.unread_count});if(ae||pe||ge||Le||k||S.conversations.length!==e.conversations.length){let be=document.activeElement?.id==="chat-composer-input",te=document.getElementById("chat-composer-input")?.value||"",xe=document.getElementById("chat-composer-input")?.selectionStart??te.length,Re=document.getElementById("chat-composer-input")?.selectionEnd??te.length,Je=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Ne=document.getElementById("chat-messages-scroller"),Be=Ne?.scrollTop??0,We=Ne?Ne.scrollHeight-Ne.scrollTop-Ne.clientHeight<90:!0,Ke=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",_e=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",st=document.activeElement?.id==="chat-search-input",nt=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!We&&e.selectedConversationId){let je=new Set(e.messages.map(ct=>ct.id));ot+=S.messages.filter(ct=>!je.has(ct.id)&&ct.sender_type==="contact").length}e.conversations=S.conversations,e.messages=S.messages,e.selectedConversationId&&Ge.set(e.selectedConversationId,S.messages),e.connections=S.connections,e.quickReplies=S.quickReplies||e.quickReplies,e.tags=S.tags||e.tags,e.notes=S.notes||e.notes,a();let vt=document.querySelector(".inbox-conversations-list");vt&&Je>0&&(vt.scrollTop=Je);let Mt=document.getElementById("chat-messages-scroller");if(Mt&&(We?Mt.scrollTop=Mt.scrollHeight:Mt.scrollTop=Be),Ke){let je=document.getElementById("inbox-pc-dropdown-menu");je&&(je.style.display="flex")}if(st){let je=document.getElementById("chat-search-input");if(je){je.focus();try{je.setSelectionRange(je.value.length,je.value.length)}catch{}}}if(_e){let je=document.getElementById("chat-emoji-picker-popover"),ct=document.getElementById("btn-toggle-emoji-picker");if(je){je.style.display="flex",ct&&ct.setAttribute("aria-expanded","true");let Nn=je.querySelector(`.chat-emoji-tab[data-emoji-cat="${nt}"]`);Nn&&nt!=="freq"&&Nn.click()}}let rt=document.getElementById("chat-composer-input");if(rt&&(te&&(rt.value=te),be||f)){rt.focus();try{rt.setSelectionRange(xe,Re)}catch{}}}}catch{}finally{L=!1}};if(typeof EventSource<"u")try{qt=new EventSource("/api/inbox/events"),qt.addEventListener("inbox",l=>{try{let m=l.data?JSON.parse(l.data):null;if(m?.type==="connection_status"){Ga(String(m.status||""));let f=document.getElementById("inbox-wa-live-pill"),k=document.getElementById("inbox-wa-live-label");if(f&&k){let E=m.status==="connected"?"#10b981":"#f59e0b";f.style.setProperty("--tag-color",E),k.textContent=m.status==="connected"?"WhatsApp en vivo":m.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{I(!0)},25)})}catch{}nn=window.setInterval(()=>{document.hidden||I(!1)},1200);let j=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",l=>{l.stopPropagation(),j&&(j.style.display=j.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{j&&(j.style.display="none")});let q=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{q&&(q.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{q&&(q.style.display="none")}),q?.addEventListener("click",l=>{l.target===q&&(q.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(l=>{l.addEventListener("click",async()=>{j&&(j.style.display="none"),q&&(q.style.display="none");try{let m=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),M(m.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",m.message||`${m.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,m.synced?"success":"info")}catch(m){M("Error al sincronizar WhatsApp",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(l=>{l.addEventListener("click",async()=>{j&&(j.style.display="none"),q&&(q.style.display="none");try{let m=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),M(m.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",m.message||(m.synced?`Se sincronizaron ${m.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),m.synced?"success":"info")}catch(m){M("Error al sincronizar Instagram",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(l=>{l.addEventListener("click",async()=>{j&&(j.style.display="none"),q&&(q.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),M("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(m){M("Error al sincronizar redes",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(l=>{l.addEventListener("click",async()=>{j&&(j.style.display="none"),q&&(q.style.display="none");try{let m=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),M("Facebook Sincronizado",`Se descargaron ${m.syncedConversations} chats y ${m.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(m){M("Error al sincronizar Facebook",m.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(l=>{l.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(l=>{l.addEventListener("click",()=>{j&&(j.style.display="none"),q&&(q.style.display="none"),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:R})})}),document.querySelectorAll(".js-opt-tags").forEach(l=>{l.addEventListener("click",()=>{j&&(j.style.display="none"),q&&(q.style.display="none"),Ht({sub:e,apiFetch:n,refreshInbox:o})})});let A=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Ot({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let m=document.getElementById("global-form-dialog");if(!m)return;m.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${w("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${w("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${w("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let f=()=>m.close();m.querySelector("#close-broadcast-modal")?.addEventListener("click",f),m.querySelector("#cancel-broadcast-modal")?.addEventListener("click",f),m.querySelector("#broadcast-modal-form")?.addEventListener("submit",async k=>{k.preventDefault();let E=m.querySelector("#broadcast-message-text").value.trim();try{let S=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:E})});f(),await o(),M("Difusi\xF3n enviada",`Mensaje masivo enviado a ${S.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(S){M("Error en difusi\xF3n masiva",S.message,"danger")}}),m.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(l=>{l.addEventListener("click",async()=>{j&&(j.style.display="none"),q&&(q.style.display="none"),await A()})}),document.querySelectorAll(".js-filter-channel").forEach(l=>{l.addEventListener("click",()=>{let m=l.getAttribute("data-channel")||"all";e.channelFilter=m,m!=="whatsapp"&&m!=="all"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(l=>{l.addEventListener("click",()=>{e.accountFilter=l.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(l=>{l.addEventListener("click",()=>{let m=l.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===m?"":m,a()})});let B=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let m=document.getElementById("inbox-search-collapse"),f=document.getElementById("btn-toggle-inbox-search");m&&f?(m.classList.add("is-open"),f.classList.add("is-open"),f.setAttribute("aria-expanded","true"),f.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),B?.addEventListener("input",()=>{e.searchQuery=B.value,a();let l=document.getElementById("inbox-search-input");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("click",()=>{let m=Number(l.getAttribute("data-conv-id"));if(e.selectedConversationId===m)return;e.selectedConversationId=m,e.messageLimit=250,e.messageSearch={open:!1,query:""};let f=e.conversations.find(k=>k.id===m);f&&(f.unread_count=0),Ge.has(m)?(e.messages=Ge.get(m),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${m}/messages?limit=250`).then(k=>{let E=Ge.get(m)?.length??-1;Ge.set(m,k),e.selectedConversationId===m&&(k.length!==E||e.messages.length!==k.length)&&(e.messages=k,a())}).catch(()=>{}),n(`/api/inbox/conversations/${m}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Ja(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()});let O=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];O&&Da({conv:O,customer:Zt(O),users:e.users,apiFetch:n,refreshInbox:o,onSwitchTab:l=>{e.crmRightTab=l,e.sideDrawerTab=l==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",l=>{if(l.target?.closest("#btn-unpin-conv-msg"))return;let m=l.currentTarget.dataset.msgId;if(!m)return;let f=document.querySelector(`.chat-msg-row[data-id="${m}"]`);f&&(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>f.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async l=>{if(l.stopPropagation(),!!O)try{await n(`/api/inbox/conversations/${O.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let Z=window;Z.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let l=document.getElementById("chat-emoji-picker-popover");if(l&&l.style.display==="flex")return;let m=document.getElementById("chat-attach-submenu");m&&m.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},Z.__turboEscCloseChatBound||(Z.__turboEscCloseChatBound=!0,document.addEventListener("keydown",l=>{l.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||Z.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("contextmenu",m=>{let f=m;f.preventDefault(),f.stopPropagation();let k=Number(l.getAttribute("data-conv-id")),E=e.conversations.find(S=>S.id===k);E&&Ha(f.clientX,f.clientY,{conv:E,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("contextmenu",m=>{let f=m;if(f.preventDefault(),f.stopPropagation(),!O)return;let k=Number(l.getAttribute("data-id")),E=e.messages.find(S=>S.id===k);E&&qa(f.clientX,f.clientY,{conv:O,msg:E,apiFetch:n,refreshInbox:o,onReply:S=>{e.replyingTo={id:S.id,sender:S.sender_name||(S.sender_type==="contact"?O.contact_name:"Agente"),body:S.body||"",media_url:S.media_url,media_type:S.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:S=>{_n({messageId:S.id,sender:S.sender_name||"Mensaje",body:S.body||"",mediaType:S.media_type||"none",mediaUrl:S.media_url||"",mediaFilename:S.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:S=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=S,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let le=l=>{l&&l.addEventListener("click",()=>{let m=Number(l.dataset.customerId||0);m&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(m)})};le(document.getElementById("btn-chat-open-customer-360")),le(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let l=e.conversations.find(m=>m.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:l?.contact_name||"",phone:l?.contact_phone||l?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Ht({sub:e,apiFetch:n,refreshInbox:o})});let X=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(l=>{l.addEventListener("click",async()=>{if(!X)return;let m=l.getAttribute("data-tag-name")||"";if(!m)return;let f=bt(X.tags_json),E=f.some(S=>S.toLowerCase()===m.toLowerCase())?f.filter(S=>S.toLowerCase()!==m.toLowerCase()):[...f,m];try{await n(`/api/inbox/conversations/${X.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E,assigned_user_id:X.assigned_user_id})}),await o()}catch(S){M("Error actualizando etiquetas",S.message,"danger")}})});let ie=document.getElementById("conv-assigned-user-select");ie?.addEventListener("change",async()=>{if(!X)return;let l=ie.value?Number(ie.value):null;try{await n(`/api/inbox/conversations/${X.id}/tags`,{method:"PUT",body:JSON.stringify({tags:bt(X.tags_json),assigned_user_id:l})}),await o(),M("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(m){M("Error asignando usuario",m.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(l=>{l.addEventListener("click",()=>{let m=Number(l.getAttribute("data-user-id")),f=e.users.find(ae=>ae.id===m);if(!f)return;let k=document.getElementById("global-form-dialog");if(!k)return;let E=bt(f.tags_json),S=()=>{k.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${f.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${w("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(ae=>{let pe=E.some(ge=>ge.toLowerCase()===ae.name.toLowerCase());return At(ae.name,e.tags,`interactive ${pe?"active-filter":""} js-pick-user-tag`,`data-tag-name="${ae.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${w("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,k.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelectorAll(".js-pick-user-tag").forEach(ae=>{ae.addEventListener("click",()=>{let pe=ae.getAttribute("data-tag-name")||"";E=E.some(Le=>Le.toLowerCase()===pe.toLowerCase())?E.filter(Le=>Le.toLowerCase()!==pe.toLowerCase()):[...E,pe],S()})}),k.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${f.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E})}),k.close(),await o(),M("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${f.full_name}.`,"success")}catch(ae){M("Error guardando etiquetas",ae.message,"danger")}})};S(),k.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async l=>{if(l.preventDefault(),!X)return;let m=document.getElementById("new-conv-note-input");if(!(!m||!m.value.trim()))try{await n(`/api/inbox/conversations/${X.id}/notes`,{method:"POST",body:JSON.stringify({content:m.value.trim()})}),m.value="",await o(),M("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(f){M("Error guardando nota",f.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let m=Number(l.getAttribute("data-note-id")),f=e.notes.find(E=>E.id===m);if(!f)return;let k=document.getElementById("global-form-dialog");k&&(k.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${f.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,k.querySelector("#cancel-edit-note")?.addEventListener("click",()=>k.close()),k.querySelector("#edit-note-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let S=k.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${f.id}`,{method:"PUT",body:JSON.stringify({content:S})}),k.close(),await o()}),k.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let m=Number(l.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${m}`,{method:"DELETE"}),await o()}catch(f){M("Error eliminando nota",f.message,"danger")}})});let F=document.getElementById("chat-composer-input"),W=document.getElementById("chat-composer-form"),h=document.getElementById("slash-command-popover"),we=document.getElementById("slash-command-list"),Se=document.getElementById("chat-direct-file-input"),re=document.getElementById("chat-emoji-picker-popover"),z=document.getElementById("chat-emoji-lib-host"),fe=document.getElementById("chat-sticker-panel"),Q=document.getElementById("chat-sticker-file-input"),me=document.getElementById("btn-toggle-emoji-picker"),ke=document.getElementById("chat-attach-submenu"),se=document.getElementById("btn-attach-media-file"),ye=document.getElementById("chat-gallery-file-input"),it=document.getElementById("chat-camera-file-input"),Ye=document.getElementById("chat-document-file-input"),$=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(M("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,P=()=>{ke&&ke.style.display!=="none"&&(ke.style.display="none",se?.setAttribute("aria-expanded","false"),se?.classList.remove("is-open"))},U=()=>{re&&re.style.display!=="none"&&(re.style.display="none",me?.setAttribute("aria-expanded","false"))},oe=l=>{let m=document.getElementById("chat-composer-input");if(!m||!l)return;if(m.disabled){$();return}let f=m.selectionStart??m.value.length,k=m.selectionEnd??m.value.length;m.value=m.value.slice(0,f)+l+m.value.slice(k);let E=f+l.length;m.focus();try{m.setSelectionRange(E,E)}catch{}m.dispatchEvent(new Event("input",{bubbles:!0}))},Me=()=>{if(!z)return;let l=document.documentElement.classList.contains("dark"),m=z.querySelector("emoji-picker");m||(m=document.createElement("emoji-picker"),m.i18n=_a,m.locale="es",m.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",m.addEventListener("emoji-click",f=>{let k=f?.detail?.unicode||"";k&&oe(k)}),z.innerHTML="",z.appendChild(m)),m.classList.toggle("dark",l),m.classList.toggle("light",!l)},Ie={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Ae=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Ve=(l,m,f)=>{let k=document.createElement("canvas");k.width=512,k.height=512;let E=k.getContext("2d");return E?(E.clearRect(0,0,512,512),E.save(),E.beginPath(),E.roundRect(36,36,440,440,96),E.fillStyle=f,E.fill(),E.lineWidth=18,E.strokeStyle="#ffffff",E.stroke(),E.restore(),E.textAlign="center",E.textBaseline="middle",E.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',E.fillText(l,256,215),E.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',E.fillStyle="#ffffff",E.fillText(m,256,395),k.toDataURL("image/webp",.92)):""},ft=l=>new Promise((m,f)=>{if(l.type==="image/webp"&&l.size<=512*1024){let S=new FileReader;S.onload=()=>m(String(S.result||"")),S.onerror=()=>f(new Error("No se pudo leer el archivo WebP.")),S.readAsDataURL(l);return}let k=URL.createObjectURL(l),E=new Image;E.onload=()=>{try{let S=document.createElement("canvas");S.width=512,S.height=512;let ae=S.getContext("2d");if(!ae){URL.revokeObjectURL(k),f(new Error("Canvas no disponible."));return}ae.clearRect(0,0,512,512);let pe=Math.min(480/E.width,480/E.height),ge=Math.round(E.width*pe),Le=Math.round(E.height*pe),be=Math.round((512-ge)/2),te=Math.round((512-Le)/2);ae.drawImage(E,be,te,ge,Le);let xe=S.toDataURL("image/webp",.92);URL.revokeObjectURL(k),m(xe)}catch(S){URL.revokeObjectURL(k),f(S)}},E.onerror=()=>{URL.revokeObjectURL(k),f(new Error("Imagen no v\xE1lida para sticker."))},E.src=k}),$t=async(l,m="sticker.webp")=>{let f=e.conversations.find(ge=>ge.id===e.selectedConversationId);if(!f||!l)return;re&&(re.style.display="none",me?.setAttribute("aria-expanded","false"));let k=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",ae=e.replyingTo?.media_url||"",pe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ge=await n(`/api/inbox/conversations/${f.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:l,media_filename:m,media_mimetype:"image/webp",reply_to_id:k,reply_to_sender:E,reply_to_body:S,reply_to_media_url:ae,reply_to_media_type:pe})});if(ge?.message?.id&&(e.lastSentMessageId=ge.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&Le.scrollIntoView({behavior:"smooth",block:"end"})}}catch(ge){M("Error al enviar sticker",ge.message,"danger")}},Qe=null,H=async()=>{if(!fe)return;if(z&&(z.style.display="none"),fe.style.display="flex",!Qe)try{Qe=(await n("/api/inbox/stickers")).stickers||[]}catch{Qe=[]}let l=Qe.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Qe.map(f=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${N(f.media_url)}" data-sticker-name="${N(f.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${N(f.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",m=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Ae.map(f=>{let k=Ve(f.emoji,f.label,f.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${k}" data-sticker-name="sticker_${f.id}.webp" title="Enviar sticker ${N(f.label)}">
              <img src="${k}" alt="${N(f.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;fe.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${w("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${l}
        ${m}
      </div>
    `,fe.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",f=>{f.stopPropagation(),Q?.click()}),fe.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(f=>{f.addEventListener("click",k=>{k.stopPropagation();let E=f.getAttribute("data-sticker-url")||"",S=f.getAttribute("data-sticker-name")||"sticker.webp";$t(E,S)})})},D=l=>{if(l==="stickers"){z&&(z.style.display="none"),H();return}fe&&(fe.style.display="none"),z&&(z.style.display="block",Me())};if(Q&&Q.addEventListener("change",async()=>{let l=Q.files?.[0];if(Q.value="",!!l)try{let m=await ft(l);Qe=null,await $t(m,`sticker_${Date.now()}.webp`)}catch(m){M("Error al crear sticker",m.message,"danger")}}),re&&me){me.addEventListener("click",m=>{if(m.stopPropagation(),$())return;if(P(),re.style.display==="flex")U();else{re.style.display="flex",me.setAttribute("aria-expanded","true");let k=re.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";D(k)}}),re.addEventListener("click",m=>{m.stopPropagation()}),re.querySelectorAll(".chat-emoji-tab").forEach(m=>{m.addEventListener("click",f=>{f.stopPropagation();let k=m.getAttribute("data-emoji-cat")||"emojis";re.querySelectorAll(".chat-emoji-tab").forEach(E=>{E.classList.remove("active"),E.setAttribute("aria-selected","false")}),m.classList.add("active"),m.setAttribute("aria-selected","true"),D(k)})});let l=window;l.__turboEmojiDocListenersBound||(l.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let m=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");m&&m.style.display==="flex"&&(m.style.display="none",f?.setAttribute("aria-expanded","false"));let k=document.getElementById("chat-attach-submenu"),E=document.getElementById("btn-attach-media-file");k&&k.style.display!=="none"&&(k.style.display="none",E?.setAttribute("aria-expanded","false"),E?.classList.remove("is-open"))}),document.addEventListener("keydown",m=>{if(m.key==="Escape"){let f=document.getElementById("chat-emoji-picker-popover"),k=document.getElementById("btn-toggle-emoji-picker");f&&f.style.display==="flex"&&(f.style.display="none",k?.setAttribute("aria-expanded","false"),k?.focus());let E=document.getElementById("chat-attach-submenu"),S=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",S?.setAttribute("aria-expanded","false"),S?.classList.remove("is-open"),S?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",l=>{l.stopPropagation(),!$()&&(U(),P(),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:R}))}),se?.addEventListener("click",l=>{if(l.stopPropagation(),$())return;if(U(),!ke){Se?.click();return}ke.style.display==="grid"||ke.style.display==="flex"?P():(ke.style.display="grid",se.setAttribute("aria-expanded","true"),se.classList.add("is-open"))}),ke?.addEventListener("click",l=>{l.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{P(),ye?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{P(),it?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{P(),Ye?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{P(),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:R})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{P();let l=e.conversations.find(m=>m.id===e.selectedConversationId);l&&Nt(l,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{P();let l=e.conversations.find(f=>f.id===e.selectedConversationId);if(!l)return;let m=()=>{Nt(l,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){m();return}M("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async f=>{let k=Number(f.coords.latitude.toFixed(6)),E=Number(f.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${l.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${k}, ${E}`,location:{latitude:k,longitude:E,name:"Mi ubicaci\xF3n actual"}})}),M("Ubicaci\xF3n enviada",`${k}, ${E}`,"success"),await o()}catch(S){M("Error enviando ubicaci\xF3n",S.message,"danger")}},()=>{m()},{enableHighAccuracy:!0,timeout:8e3})});let V=async l=>{if(l){if(l.type.startsWith("image/")){let m=e.conversations.find(f=>f.id===e.selectedConversationId);rn({imageFile:l,onSend:async f=>{if(!m)return;let k=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",ae=e.replyingTo?.media_url||"",pe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ge=await n(`/api/inbox/conversations/${m.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:k,reply_to_sender:E,reply_to_body:S,reply_to_media_url:ae,reply_to_media_type:pe})});if(ge?.message?.id&&(e.lastSentMessageId=ge.message.id),await o(),e.lastSentMessageId){let Le=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Le&&(Le.scrollIntoView({behavior:"smooth",block:"end"}),Le.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Le.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ge?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ge){M("Error enviando imagen",ge.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let m=await en(l);e.pendingAttachment={media_type:Ua(l.type),media_url:m,media_filename:l.name,media_mimetype:l.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(m){M("Error adjuntando archivo",m.message,"danger")}}};[Se,ye,it,Ye].forEach(l=>{l?.addEventListener("change",async()=>{let m=l.files?.[0];l.value="",await V(m)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:R})});let C=0,ee=()=>{if(!F||!h||!we)return;let m=F.value.trim();if(!m.startsWith("/")){h.style.display="none";return}let f=m.slice(1).trim().toLowerCase(),k=e.quickReplies.filter(E=>E.shortcut.toLowerCase().includes(f)||E.title.toLowerCase().includes(f)||E.body.toLowerCase().includes(f));if(k.length===0){we.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${f}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${w("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,we.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:R})}),h.style.display="flex";return}C=0,we.innerHTML=k.map((E,S)=>`
        <button type="button" class="slash-command-item ${S===0?"active":""} js-pick-slash-qr" data-qr-id="${E.id}" data-index="${S}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${E.shortcut}</span>
              <strong style="font-size:0.82rem;">${E.title}</strong>
              ${E.media_type&&E.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${w(qn(E.media_type),10)}
                      <span>${Bt(E.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${E.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),h.style.display="flex",we.querySelectorAll(".js-pick-slash-qr").forEach(E=>{E.addEventListener("click",S=>{S.stopPropagation();let ae=Number(E.getAttribute("data-qr-id")),pe=e.quickReplies.find(ge=>ge.id===ae);pe&&R(pe)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",l=>{if(l.stopPropagation(),!!F){if(h&&h.style.display==="flex"){h.style.display="none";return}F.value.trim().startsWith("/")||(F.value="/"),F.focus(),ee()}});let J=()=>{let l=document.getElementById("btn-chat-action"),m=l?.querySelector(".chat-action-icon-send"),f=l?.querySelector(".chat-action-icon-mic"),k=!!F?.value.trim(),E=!!e.pendingAttachment;l&&m&&f&&(k||E?(l.classList.remove("is-mic"),l.classList.add("is-send"),l.title="Enviar mensaje",m.style.display="inline-flex",f.style.display="none"):(l.classList.remove("is-send"),l.classList.add("is-mic"),l.title="Grabar nota de voz",m.style.display="none",f.style.display="inline-flex"))},G=null,ne=[],Ce=!1,de=null,ve=0,$e=async()=>{let l=document.getElementById("btn-chat-action");if(l){if(Ce){G&&G.state!=="inactive"&&G.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){M("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let m=await navigator.mediaDevices.getUserMedia({audio:!0});G=new MediaRecorder(m),ne=[],ve=0,Ce=!0,l.classList.add("is-recording"),l.title="Detener y enviar nota de voz";let f=document.createElement("div");f.id="live-recording-indicator",f.className="live-voice-recording-bar",f.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${w("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(f),de=window.setInterval(()=>{ve++;let E=Math.floor(ve/60),S=ve%60,ae=document.getElementById("recording-timer-text");ae&&(ae.textContent=`${E}:${S<10?"0":""}${S}`)},1e3),f.querySelector("#btn-cancel-recording")?.addEventListener("click",E=>{E.stopPropagation(),Pe(!0),m.getTracks().forEach(S=>S.stop())}),G.ondataavailable=E=>{E.data.size>0&&ne.push(E.data)},G.onstop=async()=>{if(m.getTracks().forEach(E=>E.stop()),Pe(!1),ne.length>0){let E=new Blob(ne,{type:"audio/ogg; codecs=opus"}),S=new FileReader;S.onload=async()=>{let ae=String(S.result);e.pendingAttachment={media_type:"audio",media_url:ae,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},S.readAsDataURL(E)}},G.start()}catch{Ce=!1,l.classList.remove("is-recording"),M("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},Pe=l=>{Ce=!1,de!==null&&(window.clearInterval(de),de=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),l&&(ne=[])},ue=document.getElementById("composer-link-preview-box"),qe="",Ue="",Fe=null,He=(l,m,f)=>{if(!ue)return;let k=l.title||m,E=l.description||"",S=l.image||"",ae=l.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(m)}&sz=128`;ue.style.display="block",ue.innerHTML=`
      <div class="composer-link-preview-bar">
        ${S?`
          <div class="composer-link-preview-thumb-box">
            <img src="${S}" alt="" class="composer-link-preview-thumb" onerror="this.src='${ae}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${ae}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${w("externalLink",11)} ${N(l.domain||m)}</span>
          </div>
          <strong class="composer-link-preview-title">${N(k)}</strong>
          ${E?`<p class="composer-link-preview-desc">${N(E)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${w("close",14)}
        </button>
      </div>
    `,ue.querySelector(".js-dismiss-link-preview")?.addEventListener("click",pe=>{pe.stopPropagation(),Ue=f,qe="",ue.style.display="none",ue.innerHTML="",F?.focus()})},tt=()=>{if(!ue||!F)return;let l=F.value||"",m=Xa(l);if(m.length===0){qe="",ue.style.display="none",ue.innerHTML="";return}let f=m[0];if(f===Ue){ue.style.display="none";return}if(f===qe&&ue.innerHTML){ue.style.display="block";return}qe=f;let k=f;try{k=new URL(f).hostname.replace(/^www\./,"")}catch{}let E=Pt.get(f);if(E){He(E,k,f);return}ue.style.display="block",ue.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${w("externalLink",11)} ${N(k)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${w("close",14)}
        </button>
      </div>
    `,ue.querySelector(".js-dismiss-link-preview")?.addEventListener("click",S=>{S.stopPropagation(),Ue=f,qe="",ue.style.display="none",ue.innerHTML="",F?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(f)}`).then(S=>S.json()).then(S=>{qe===f&&S&&!S.error&&(Pt.set(f,S),He(S,k,f))}).catch(()=>{})};F?.addEventListener("input",()=>{ee(),J(),F&&(F.style.height="auto",F.style.height=`${Math.min(F.scrollHeight,120)}px`),clearTimeout(Fe),Fe=setTimeout(tt,320)}),F?.value.trim()&&tt(),document.addEventListener("click",l=>{if(!h||h.style.display==="none")return;let m=l.target;!h.contains(m)&&m.id!=="btn-trigger-slash-menu"&&m!==F&&(h.style.display="none")}),F?.addEventListener("keydown",l=>{if(h&&h.style.display!=="none"){let m=Array.from(we?.querySelectorAll(".slash-command-item")||[]);if(l.key==="Escape"){h.style.display="none";return}if(l.key==="ArrowDown"){l.preventDefault(),m.length>0&&(m[C]?.classList.remove("active"),C=(C+1)%m.length,m[C]?.classList.add("active"),m[C]?.scrollIntoView({block:"nearest"}));return}if(l.key==="ArrowUp"){l.preventDefault(),m.length>0&&(m[C]?.classList.remove("active"),C=(C-1+m.length)%m.length,m[C]?.classList.add("active"),m[C]?.scrollIntoView({block:"nearest"}));return}if(l.key==="Tab"||l.key==="Enter"&&!l.shiftKey){l.preventDefault();let f=m[C]||m[0];if(f){let k=Number(f.getAttribute("data-qr-id")),E=e.quickReplies.find(S=>S.id===k);if(E){R(E);return}}}}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),l.isComposing||l.keyCode===229)return;W?.requestSubmit()}});let ht=async l=>{let m=l.clipboardData?.items;if(!(!m||m.length===0)){for(let f=0;f<m.length;f++){let k=m[f];if(k.type.indexOf("image")!==-1||k.kind==="file"&&k.type.startsWith("image/")){let E=k.getAsFile();if(E){l.preventDefault();try{let S=await en(E);e.pendingAttachment={media_type:"image",media_url:S,media_filename:E.name||`captura_${Date.now()}.png`,media_mimetype:E.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),M("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(S){M("Error al procesar imagen pegada",S.message,"danger")}return}}}setTimeout(tt,80)}};F?.addEventListener("paste",ht),W?.addEventListener("submit",async l=>{if(l.preventDefault(),!X)return;if(qe="",Ue="",ue&&(ue.style.display="none",ue.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!F?.value.trim()){$e();return}let k=F?.value.trim()||"",E=e.pendingAttachment;if(!k&&!E){F?.focus();return}F&&(F.value="",F.style.height="auto",F.focus()),e.pendingAttachment=null,h&&(h.style.display="none"),J();let S=e.replyingTo?.id||null,ae=e.replyingTo?.sender||"",pe=e.replyingTo?.body||"",ge=e.replyingTo?.media_url||"",Le=e.replyingTo?.media_type||"none";e.replyingTo=null;let be=new Date,te=String(be.getHours()).padStart(2,"0"),xe=String(be.getMinutes()).padStart(2,"0"),Re=-Date.now(),Oe=X.id,Je={id:Re,conversation_id:Oe,sender_type:"agent",sender_name:"Agente",body:k||(E?`[${E.media_type}]`:""),delivery_via:X.octuvia_conversation_id?"octuvia":"meta",time_label:`${te}:${xe}`,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",delivery_status:"queued",created_at:be.toISOString(),reply_to_id:S,reply_to_sender:ae,reply_to_body:pe,reply_to_media_url:ge,reply_to_media_type:Le};e.messages=[...e.messages,Je],Ge.set(Oe,e.messages),X.last_message_text=k||E?.media_filename||"Archivo adjunto",X.last_message_time=`${te}:${xe}`,e.lastSentMessageId=Re,a(),document.querySelector(`.chat-msg-row[data-id="${Re}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let Be=`/api/inbox/conversations/${Oe}/messages`,We={body:k,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",reply_to_id:S,reply_to_sender:ae,reply_to_body:pe,reply_to_media_url:ge,reply_to_media_type:Le},Ke=!!(E&&E.media_url.length>7e5),_e=Ke?ss(E?.media_filename||"archivo"):null,st;try{st=Ke?await rs(Be,We,nt=>_e?.update(nt)):await n(Be,{method:"POST",body:JSON.stringify(We)})}finally{_e?.done()}if(st?.message?.id){let nt=st.message;e.lastSentMessageId=nt.id;let vt=Ge.get(Oe)||e.messages,rt=vt.some(je=>je.id===nt.id)?vt.filter(je=>je.id!==Re):vt.map(je=>je.id===Re?nt:je);Ge.set(Oe,rt),e.selectedConversationId===Oe&&(e.messages=rt,a())}else o()}catch(Be){let Ke=(Ge.get(Oe)||e.messages).map(_e=>_e.id===Re?{..._e,delivery_status:"failed"}:_e);Ge.set(Oe,Ke),e.selectedConversationId===Oe&&(e.messages=Ke,a()),M("Error al enviar mensaje",Be.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let f=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ae=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:k,body:E,media_type:S,media_url:ae},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("dblclick",m=>{m.stopPropagation();let f=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ae=l.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:k,body:E,media_type:S,media_url:ae},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let f=l.getAttribute("data-target-id");if(!f)return;let k=document.querySelector(`.chat-msg-row[data-id="${f}"]`);k?(k.scrollIntoView({behavior:"smooth",block:"center"}),k.classList.remove("chat-msg-highlight-pulse"),k.offsetWidth,k.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{k.classList.remove("chat-msg-highlight-pulse")},2600)):M("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let f=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"",E=l.getAttribute("data-body")||"",S=l.getAttribute("data-media-type")||"none",ae=l.getAttribute("data-media-url")||"",pe=l.getAttribute("data-media-filename")||"";f&&_n({messageId:f,sender:k,body:E,mediaType:S,mediaUrl:ae,mediaFilename:pe,sub:e,apiFetch:n,refreshInbox:o})})});let On=document.getElementById("chat-messages-scroller");On&&On.addEventListener("contextmenu",l=>{let f=l.target?.closest(".chat-msg-row");if(!f)return;l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(_e=>_e.remove());let k=Number(f.getAttribute("data-id")),E=f.getAttribute("data-sender")||"",S=f.getAttribute("data-body")||"",ae=f.getAttribute("data-media-type")||"none",pe=f.getAttribute("data-media-url")||"",ge=f.getAttribute("data-media-filename")||"",Le=f.getAttribute("data-is-incoming")==="true",be=f.getAttribute("data-is-deleted")==="true";if(!k||be)return;let te=document.createElement("div");te.className="chat-msg-context-menu";let xe=!Le&&!be&&(ae==="none"||!!S);te.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${w("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${w("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${w("forward",14)}
          <span>Reenviar</span>
        </button>
        ${xe?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${w("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${w("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(te);let Re=195,Oe=xe?210:170,Je=l.clientX,Ne=l.clientY;Je+Re>window.innerWidth&&(Je=window.innerWidth-Re-12),Ne+Oe>window.innerHeight&&(Ne=window.innerHeight-Oe-12),te.style.left=`${Math.max(10,Je)}px`,te.style.top=`${Math.max(10,Ne)}px`;let Be=()=>{te.remove(),document.removeEventListener("click",We),document.removeEventListener("keydown",Ke)},We=_e=>{te.contains(_e.target)||Be()},Ke=_e=>{_e.key==="Escape"&&Be()};setTimeout(()=>{document.addEventListener("click",We),document.addEventListener("keydown",Ke)},10),te.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Be();let _e=S||pe;if(_e)try{await navigator.clipboard.writeText(_e),M("Copiado","Contenido copiado al portapapeles.","info")}catch{M("Error","No se pudo copiar al portapapeles.","danger")}}),te.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Be(),e.replyingTo={id:k,sender:E,body:S,media_type:ae,media_url:pe},a(),document.getElementById("chat-composer-input")?.focus()}),te.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Be(),_n({messageId:k,sender:E,body:S,mediaType:ae,mediaUrl:pe,mediaFilename:ge,sub:e,apiFetch:n,refreshInbox:o})}),te.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Be(),is({messageId:k,currentBody:S,sub:e,apiFetch:n,refreshInbox:o})}),te.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Be(),await Ot({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${k}`,{method:"DELETE"}),M("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(st){M("Error al eliminar",st.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",l=>{l.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let Lt=document.getElementById("chat-main-column"),Rt=document.getElementById("chat-dropzone-overlay");if(Lt&&Rt){let l=0;Lt.addEventListener("dragenter",m=>{m.preventDefault(),m.stopPropagation(),l++,Rt.style.display="flex"}),Lt.addEventListener("dragover",m=>{m.preventDefault(),m.stopPropagation()}),Lt.addEventListener("dragleave",m=>{m.preventDefault(),m.stopPropagation(),l--,l<=0&&(l=0,Rt.style.display="none")}),Lt.addEventListener("drop",async m=>{m.preventDefault(),m.stopPropagation(),l=0,Rt.style.display="none";let f=m.dataTransfer?.files;if(!f||f.length===0)return;let k=f[0];if(k.type.startsWith("image/")){let E=e.conversations.find(S=>S.id===e.selectedConversationId);rn({imageFile:k,onSend:async S=>{if(!E)return;let ae=e.replyingTo?.id||null,pe=e.replyingTo?.sender||"",ge=e.replyingTo?.body||"",Le=e.replyingTo?.media_url||"",be=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let te=await n(`/api/inbox/conversations/${E.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:S.caption||"",sender:"agent",media_type:"image",media_url:S.dataUrl,media_filename:S.filename,media_mimetype:"image/jpeg",reply_to_id:ae,reply_to_sender:pe,reply_to_body:ge,reply_to_media_url:Le,reply_to_media_type:be})});if(te?.message?.id&&(e.lastSentMessageId=te.message.id),await o(),e.lastSentMessageId){let xe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);xe&&(xe.scrollIntoView({behavior:"smooth",block:"end"}),xe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{xe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===te?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(te){M("Error enviando imagen",te.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let E=await en(k);e.pendingAttachment={media_type:Ua(k.type),media_url:E,media_filename:k.name,media_mimetype:k.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(E){M("Error adjuntando archivo",E.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",A),document.querySelectorAll(".js-open-media-lightbox").forEach(l=>{l.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation();let f=l.getAttribute("data-media-type")||"image",k=l.getAttribute("data-media-url")||"",E=l.getAttribute("data-media-title")||"Archivo adjunto";k&&es({mediaType:f,mediaUrl:k,mediaTitle:E})})});let zn=document.getElementById("chat-messages-scroller");zn&&ts(zn,l=>{e.replyingTo=l,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(M("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),Za()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let l=document.getElementById("inbox-notification-banner");l&&(l.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(l=>{l.addEventListener("click",()=>{j&&(j.style.display="none"),q&&(q.style.display="none"),ns({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),Ki().catch(()=>{})}function ao(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(Vn({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{M("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),an(),i.wa_active_mode==="qr"&&(tn=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){an();return}try{let s=(await n("/api/connections")).connections,u=e.connections?.wa_qr_status,r=e.connections?.wa_qr_session_code;if(u!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,M("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==u||s.wa_qr_session_code!==r){e.connections=s;let p=document.getElementById("wa-real-qr-img");p&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?p.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=u.connections,M(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(u){M("Error cambiando modalidad",u.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let u=document.getElementById("conn-wa-qr-phone")?.value,r=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:u})});e.connections=r.connections,M("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(u){M("Error generando QR",u.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Ot({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,M("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){M("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),M("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-fb-token")?.value?.trim(),r=document.getElementById("conn-fb-page-id")?.value?.trim(),p=document.getElementById("conn-fb-page-name")?.value?.trim();try{let c=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:u,page_id:r,page_name:p})});e.connections=c.connections,M("Facebook Conectado y Verificado",`P\xE1gina "${c.pageName}" vinculada exitosamente. Se sincronizaron ${c.syncedConversations} chats y ${c.syncedMessages} mensajes.`,"success"),o()}catch(c){M("Error al verificar Facebook",c.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,M("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-ig-username")?.value?.trim(),r=document.getElementById("conn-ig-id")?.value?.trim(),p=document.getElementById("conn-ig-token")?.value?.trim();try{let c=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:u,account_id:r,token:p})});e.connections=c.connections,M("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(c){M("Error al verificar Instagram",c.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,M("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let u=document.getElementById("conn-tt-handle")?.value?.trim(),r=document.getElementById("conn-tt-key")?.value?.trim(),p=document.getElementById("conn-tt-token")?.value?.trim();try{let c=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:u,client_key:r,token:p})});e.connections=c.connections,M("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(c){M("Error al verificar TikTok",c.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,M("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=r=>document.getElementById(r)?.value?.trim(),s=r=>document.getElementById(r)?.checked,u={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let r=await n("/api/connections",{method:"PUT",body:JSON.stringify(u)});e.connections=r.connections,M("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(r){M("Error guardando conexiones",r.message,"danger")}}))}var Te={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function us(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function on(t,e={}){let n=us(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),u={};try{u=s?JSON.parse(s):{}}catch{u={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(u.error||u.message||`Error HTTP ${a.status}`);return u}async function io(){let t=Te.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${Te.messageLimit||250}`:"/api/inbox",n=await on(e);Te.conversations=n.conversations||[],Te.messages=n.messages||[],Te.connections=n.connections||null,Te.quickReplies=n.quickReplies||[],Te.tags=n.tags||[],Te.notes=n.notes||[],Te.users=n.users||[],!Te.selectedConversationId&&Te.conversations.length>0&&window.innerWidth>768&&(Te.selectedConversationId=Te.conversations[0].id)}function ps(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=Te.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function so(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&Te.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var oo=null;function Rn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;so(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&oo===Te.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Ya(Te,s,!0),ps(),no({sub:Te,apiFetch:on,refreshInbox:async()=>{await io(),Rn()},goToConnectionsTab:()=>{let p=window;typeof p.switchTab=="function"&&p.switchTab("settings"),typeof p.switchConfigSubTab=="function"&&p.switchConfigSubTab("connections"),setTimeout(()=>{co()},60)},rerender:()=>Rn()});let u=document.getElementById("chat-messages-scroller");if(u)if(!n||i){u.scrollTop=u.scrollHeight;let c=Date.now()+4e3,y=!0,g=()=>{y&&Date.now()<c&&(u.scrollTop=u.scrollHeight)};u.addEventListener("load",g,!0),u.addEventListener("loadedmetadata",g,!0);let b=()=>{y=!1};u.addEventListener("wheel",b,{passive:!0,once:!0}),u.addEventListener("touchmove",b,{passive:!0,once:!0})}else u.scrollTop=o;let r=document.querySelector(".inbox-conversations-list");r&&a>0&&(r.scrollTop=a),oo=Te.selectedConversationId}function ro(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=Qa(Te.connections,!0),ao({sub:Te,apiFetch:on,rerender:()=>ro()}))}var Pn=!1;async function ms(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Pn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Pn)&&(await io(),Pn=!0),Rn()}catch(n){e.innerHTML=`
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
    `}}}async function co(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!Te.connections){let n=await on("/api/connections");Te.connections=n.connections}ro()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?so(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:ms,mountConnections:co,getState:()=>Te};})();
