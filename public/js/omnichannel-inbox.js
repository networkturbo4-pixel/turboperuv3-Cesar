"use strict";(()=>{function S(t,e,n="info"){let i=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",s=window;if(typeof s.showToast=="function"){s.showToast(`${t}: ${e}`,i);return}console.log(`[Toast ${i}] ${t}: ${e}`)}function lt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let i=document.createElement("dialog");i.id="omnichannel-confirm-dialog",i.className="crm-modal-surface",i.setAttribute("data-style","modern-clean"),i.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let s=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";i.innerHTML=`
      <div style="padding:20px 22px;">
        <h3 style="margin:0 0 8px 0;font-size:16px;font-weight:700;">${t.title}</h3>
        <p style="margin:0 0 18px 0;font-size:13px;line-height:1.5;opacity:0.85;">${t.message}</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="omni-confirm-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.cancelText||"Cancelar"}
          </button>
          <button type="button" id="omni-confirm-ok" style="padding:8px 16px;border-radius:10px;border:none;background:${s};color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.confirmText||"Confirmar"}
          </button>
        </div>
      </div>
    `,document.body.appendChild(i);let a=l=>{try{i.close()}catch{}i.remove(),e(l)};i.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>a(!1)),i.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>a(!0)),i.addEventListener("cancel",l=>{l.preventDefault(),a(!1)}),typeof i.showModal=="function"?i.showModal():a(window.confirm(`${t.title}

${t.message}`))})}var Bt={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function d(t,e=16,n=""){let i=Bt[t]||Bt.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${i}</svg>`}var Pt={all:"ri-message-3-fill",whatsapp:"ri-whatsapp-fill",facebook:"ri-facebook-circle-fill",instagram:"ri-instagram-fill",tiktok:"ri-tiktok-fill"};function zt(t,e=18,n=""){return`<i class="${Pt[t]||Pt.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function gn(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let s=1;s<e.points.length-1;s++){let a=e.points[s],l=e.points[s+1],u=(a.x+l.x)/2,p=(a.y+l.y)/2;t.quadraticCurveTo(a.x,a.y,u,p)}let n=e.points[e.points.length-1],i=e.points[e.points.length-2];t.quadraticCurveTo(i.x,i.y,n.x,n.y),t.stroke(),t.restore()}function ct(t,e,n,i,s,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,i,s,Math.min(a,Math.min(Math.abs(i),Math.abs(s))/2));return}let l=Math.min(Math.abs(i),Math.abs(s)),u=Math.min(a,l/2);t.beginPath(),t.moveTo(e+u,n),t.lineTo(e+i-u,n),t.quadraticCurveTo(e+i,n,e+i,n+u),t.lineTo(e+i,n+s-u),t.quadraticCurveTo(e+i,n+s,e+i-u,n+s),t.lineTo(e+u,n+s),t.quadraticCurveTo(e,n+s,e,n+s-u),t.lineTo(e,n+u),t.quadraticCurveTo(e,n,e+u,n),t.closePath()}function ht(t){let{imageFile:e,onSend:n,onCancel:i}=t,s=document.createElement("div");s.className="wa-photo-editor-overlay",document.body.appendChild(s);let a=new FileReader;a.onload=()=>{let u=new Image;u.onload=()=>{l(u)},u.src=String(a.result)},a.readAsDataURL(e);function l(u){let p=0,y="#10b981",h=7,T="none",E=[],$=[],B=[],o=null,I=!1,k=!1,J=null,z=0,A=0,q=0,M=0,j=0,ee=0,W=36,pe=0,oe=null,me=0,X=0,xe=0,le=0;s.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${d("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${d("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${d("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${d("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((w,L)=>`
                    <button type="button" class="wa-color-swatch ${L===0?"active":""}" style="background-color:${w};" data-color="${w}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${d("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${d("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${d("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${d("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${d("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${d("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${d("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${d("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(w=>`
                <button type="button" class="wa-emoji-item" data-emoji="${w}">${w}</button>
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
              ${d("smile",18)}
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
            ${d("send",19)}
          </button>
        </footer>
      </div>
    `;let D=s.querySelector("#wa-photo-canvas"),g=D.getContext("2d"),ge=s.querySelector("#wa-editor-viewport"),he=s.querySelector("#wa-stickers-popover"),G=s.querySelector("#wa-caption-input"),te=s.querySelector("#wa-btn-delete-selected"),Pe=s.querySelector("#wa-input-modal"),at=s.querySelector("#wa-input-modal-title"),Le=s.querySelector("#wa-input-modal-text"),bt=s.querySelector("#wa-input-modal-cancel"),vt=s.querySelector("#wa-input-modal-confirm"),ze=null;function Ce(w,L){return new Promise(_=>{at.textContent=w,Le.value=L,Pe.style.display="flex",Le.focus(),Le.select(),ze=_})}let Ve=w=>{Pe.style.display="none",ze&&(ze(w),ze=null)};bt.addEventListener("click",()=>Ve(null)),vt.addEventListener("click",()=>Ve(Le.value.trim()||null)),Le.addEventListener("keydown",w=>{w.key==="Enter"?(w.preventDefault(),Ve(Le.value.trim()||null)):w.key==="Escape"&&Ve(null)});function ye(){B.push({objects:JSON.parse(JSON.stringify(E)),strokes:JSON.parse(JSON.stringify($))}),B.length>25&&B.shift()}function be(){let w=p===90||p===270,L=w?u.naturalHeight:u.naturalWidth,_=w?u.naturalWidth:u.naturalHeight,x=Math.min(ge.clientWidth-20,960),N=Math.min(ge.clientHeight-20,680),P=Math.min(x/L,N/_,1);D.width=L,D.height=_,D.style.width=`${Math.round(L*P)}px`,D.style.height=`${Math.round(_*P)}px`,se()}function se(){g.clearRect(0,0,D.width,D.height),g.save(),g.translate(D.width/2,D.height/2),g.rotate(p*Math.PI/180);let w=p===90||p===270,L=w?D.height:D.width,_=w?D.width:D.height;g.drawImage(u,-L/2,-_/2,L,_),g.restore();for(let x of $)gn(g,x);for(let x of E){g.save(),g.translate(x.x+x.width/2,x.y+x.height/2),g.rotate(x.rotation);let N=x.width/2,P=x.height/2;if(x.type==="rect")g.lineWidth=x.strokeWidth||6,g.strokeStyle=x.color,g.strokeRect(-N,-P,x.width,x.height);else if(x.type==="circle")g.beginPath(),g.lineWidth=x.strokeWidth||6,g.strokeStyle=x.color,g.ellipse(0,0,Math.abs(N),Math.abs(P),0,0,Math.PI*2),g.stroke();else if(x.type==="arrow"){let R=x.strokeWidth||7;g.beginPath(),g.lineWidth=R,g.strokeStyle=x.color,g.fillStyle=x.color,g.moveTo(-N,0),g.lineTo(N-R*2.5,0),g.stroke(),g.beginPath(),g.moveTo(N,0),g.lineTo(N-R*3.5,-R*2),g.lineTo(N-R*3.5,R*2),g.closePath(),g.fill()}else if(x.type==="text")g.font=`bold ${x.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,g.fillStyle=x.color,g.textAlign="center",g.textBaseline="middle",g.shadowColor="rgba(0,0,0,0.85)",g.shadowBlur=Math.round((x.fontSize||36)*.2),g.fillText(x.text||"",0,0);else if(x.type==="emoji")g.font=`${x.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,g.textAlign="center",g.textBaseline="middle",g.fillText(x.text||"\u2B50",0,0);else if(x.type==="location"){let R=x.width,V=x.height,ce=V/2,Y=V/50;g.save(),g.shadowColor="rgba(0, 0, 0, 0.28)",g.shadowBlur=Math.round(14*Y),g.shadowOffsetX=0,g.shadowOffsetY=Math.round(4*Y);let ie=x.cardStyle==="dark";ie?g.fillStyle="rgba(15, 23, 42, 0.9)":g.fillStyle="#ffffff",ct(g,-N,-P,R,V,ce),g.fill(),g.restore(),g.strokeStyle=ie?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",g.lineWidth=ie?1.5:1,ct(g,-N,-P,R,V,ce),g.stroke();let r=Y,c=-N+20*r+6*r,m=-2*r;g.save(),g.translate(c,m),g.scale(r,r),g.beginPath(),g.ellipse(0,11,4.5,2,0,0,Math.PI*2),g.fillStyle="rgba(0, 0, 0, 0.22)",g.fill(),g.beginPath(),g.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),g.lineTo(0,9.5),g.closePath(),g.fillStyle=x.color&&x.color!=="#ffffff"&&x.color!=="#000000"?x.color:"#ef4444",g.fill(),g.beginPath(),g.arc(0,-3,3,0,Math.PI*2),g.fillStyle="#ffffff",g.fill(),g.restore();let v=c+17*r;g.font=`bold ${x.fontSize||Math.round(20*r)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,g.textAlign="left",g.textBaseline="middle",g.fillStyle=ie?"#ffffff":"#0f172a",g.fillText(x.text||"Lima, Per\xFA",v,0)}else if(x.type==="clock"){let R=x.width,V=x.height,ce=V/2,Y=V/50;g.save(),g.shadowColor="rgba(0, 0, 0, 0.32)",g.shadowBlur=Math.round(14*Y),g.shadowOffsetX=0,g.shadowOffsetY=Math.round(4*Y);let ie=x.cardStyle!=="white";ie?g.fillStyle="rgba(15, 23, 42, 0.9)":g.fillStyle="#ffffff",ct(g,-N,-P,R,V,ce),g.fill(),g.restore(),g.strokeStyle=ie?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",g.lineWidth=ie?1.5:1,ct(g,-N,-P,R,V,ce),g.stroke();let r=-N+20*Y+6*Y,c=0,m=9.8*Y;g.beginPath(),g.arc(r,c,m,0,Math.PI*2),g.fillStyle=ie?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",g.fill(),g.strokeStyle=x.color&&x.color!=="#ffffff"&&x.color!=="#000000"?x.color:ie?"#38bdf8":"#2563eb",g.lineWidth=2*Y,g.stroke(),g.beginPath(),g.arc(r,c,1.8*Y,0,Math.PI*2),g.fillStyle=ie?"#38bdf8":"#2563eb",g.fill();let v=(x.text||"12:00").split(":"),b=parseInt(v[0],10)||12,f=parseInt(v[1],10)||0,H=(b%12+f/60)*(Math.PI/6)-Math.PI/2,Q=f*(Math.PI/30)-Math.PI/2;g.beginPath(),g.moveTo(r,c),g.lineTo(r+Math.cos(H)*(m*.54),c+Math.sin(H)*(m*.54)),g.strokeStyle=ie?"#ffffff":"#0f172a",g.lineWidth=2.2*Y,g.lineCap="round",g.stroke(),g.beginPath(),g.moveTo(r,c),g.lineTo(r+Math.cos(Q)*(m*.78),c+Math.sin(Q)*(m*.78)),g.strokeStyle=ie?"#38bdf8":"#2563eb",g.lineWidth=1.6*Y,g.lineCap="round",g.stroke();let K=r+17*Y;g.font=`bold ${x.fontSize||Math.round(24*Y)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,g.textAlign="left",g.textBaseline="middle",g.fillStyle=ie?"#ffffff":"#0f172a",g.fillText(x.text||"12:00",K,0)}if(o===x.id){let R=Xe(),V=10*R,ce=Math.max(8*R,8),Y=26*R;g.strokeStyle="#ffffff",g.lineWidth=Math.max(2*R,2),g.setLineDash([6*R,6*R]),g.strokeRect(-N-V,-P-V,x.width+V*2,x.height+V*2),g.setLineDash([]);let ie=[{x:-N-V,y:-P-V},{x:N+V,y:-P-V},{x:-N-V,y:P+V},{x:N+V,y:P+V}];for(let r of ie)g.beginPath(),g.arc(r.x,r.y,ce,0,Math.PI*2),g.fillStyle="#10b981",g.fill(),g.strokeStyle="#ffffff",g.lineWidth=Math.max(2*R,2),g.stroke();g.beginPath(),g.moveTo(0,-P-V),g.lineTo(0,-P-V-Y),g.strokeStyle="#3b82f6",g.lineWidth=Math.max(2*R,2),g.stroke(),g.beginPath(),g.arc(0,-P-V-Y,ce,0,Math.PI*2),g.fillStyle="#3b82f6",g.fill(),g.strokeStyle="#ffffff",g.lineWidth=Math.max(2*R,2),g.stroke()}g.restore()}te&&(te.style.display=o?"inline-flex":"none")}function Xe(){let w=D.getBoundingClientRect();return w.width?D.width/w.width:1}function Se(w){let L=D.getBoundingClientRect(),_="touches"in w&&w.touches.length>0?w.touches[0].clientX:w.clientX,x="touches"in w&&w.touches.length>0?w.touches[0].clientY:w.clientY,N=D.width/L.width,P=D.height/L.height;return{x:(_-L.left)*N,y:(x-L.top)*P}}function Re(w,L){let _=Xe(),x=Math.max(30*_,30),N=26*_;for(let P=E.length-1;P>=0;P--){let R=E[P],V=R.x+R.width/2,ce=R.y+R.height/2,Y=w-V,ie=L-ce,r=Math.cos(-R.rotation),c=Math.sin(-R.rotation),m=Y*r-ie*c,v=Y*c+ie*r,b=R.width/2,f=R.height/2,H=10*_;if(o===R.id){if(Math.hypot(m,v-(-f-H-N))<=x)return{hitObject:R,handle:"rotate"};let Q=[{x:-b-H,y:-f-H},{x:b+H,y:-f-H},{x:-b-H,y:f+H},{x:b+H,y:f+H}];for(let K of Q)if(Math.hypot(m-K.x,v-K.y)<=x)return{hitObject:R,handle:"scale"}}if(Math.abs(m)<=b+H+15*_&&Math.abs(v)<=f+H+15*_)return{hitObject:R,handle:null}}return{hitObject:null,handle:null}}let Ie=w=>{let{x:L,y:_}=Se(w);if(me=L,X=_,xe=L,le=_,T==="pencil"){ye();let P=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720));oe={color:y,width:Math.round(h*P),points:[{x:L,y:_}]},$.push(oe),se(),w.cancelable&&w.preventDefault();return}let{hitObject:x,handle:N}=Re(L,_);x?(o=x.id,z=L,A=_,q=x.x,M=x.y,j=x.width,ee=x.height,W=x.fontSize||36,pe=x.rotation||0,N==="scale"||N==="rotate"?(k=!0,J=N):I=!0,se(),w.cancelable&&w.preventDefault()):(o=null,se())},je=w=>{let{x:L,y:_}=Se(w);if(xe=L,le=_,T==="pencil"&&oe){let x=oe.points[oe.points.length-1];(!x||Math.hypot(L-x.x,_-x.y)>=2)&&(oe.points.push({x:L,y:_}),se()),w.cancelable&&w.preventDefault();return}if(I&&o){let x=E.find(N=>N.id===o);x&&(x.x=q+(L-z),x.y=M+(_-A),se()),w.cancelable&&w.preventDefault();return}if(k&&o&&J){let x=E.find(N=>N.id===o);if(x){let N=q+j/2,P=M+ee/2;if(J==="scale"){let R=Math.hypot(L-N,_-P),V=Math.max(20,Math.hypot(z-N,A-P)),ce=R/V,Y=Math.max(28,Math.round(j*ce)),ie=Math.max(28,Math.round(ee*ce));x.x=N-Y/2,x.y=P-ie/2,x.width=Y,x.height=ie,W&&(x.fontSize=Math.max(14,Math.round(W*ce)))}else if(J==="rotate"){let R=Math.atan2(_-P,L-N),V=Math.atan2(A-P,z-N);x.rotation=pe+(R-V)}se()}w.cancelable&&w.preventDefault()}},_e=()=>{let w=Math.hypot(me-xe,X-le);if(o&&!k&&!oe&&w<8){let L=E.find(_=>_.id===o);L&&(L.type==="location"||L.type==="clock")&&(ye(),L.cardStyle=L.cardStyle==="white"?"dark":"white",se())}T==="pencil"&&oe&&(oe=null),(I||k)&&ye(),I=!1,k=!1,J=null};D.addEventListener("mousedown",Ie),window.addEventListener("mousemove",je),window.addEventListener("mouseup",_e),D.addEventListener("touchstart",Ie,{passive:!1}),window.addEventListener("touchmove",je,{passive:!1}),window.addEventListener("touchend",_e,{passive:!1}),s.querySelectorAll(".wa-color-swatch").forEach(w=>{w.addEventListener("click",()=>{if(s.querySelectorAll(".wa-color-swatch").forEach(L=>L.classList.remove("active")),w.classList.add("active"),y=w.getAttribute("data-color")||"#10b981",o){let L=E.find(_=>_.id===o);L&&(ye(),L.color=y,se())}})}),s.querySelectorAll(".wa-stroke-btn").forEach(w=>{w.addEventListener("click",()=>{if(s.querySelectorAll(".wa-stroke-btn").forEach(L=>L.classList.remove("active")),w.classList.add("active"),h=Number(w.getAttribute("data-width"))||7,o){let L=E.find(_=>_.id===o);if(L){ye();let _=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720));L.strokeWidth=Math.round(h*_),se()}}})}),te.addEventListener("click",()=>{if(o){ye();let w=E.findIndex(L=>L.id===o);w!==-1&&E.splice(w,1),o=null,se()}}),window.addEventListener("keydown",w=>{if((w.key==="Delete"||w.key==="Backspace")&&o){let L=document.activeElement;if(L===G||L===Le)return;ye();let _=E.findIndex(x=>x.id===o);_!==-1&&E.splice(_,1),o=null,se()}}),s.querySelectorAll(".wa-tool-pill[data-tool]").forEach(w=>{w.addEventListener("click",async()=>{let L=w.getAttribute("data-tool");if(L==="emoji"){he.style.display=he.style.display==="none"?"block":"none";return}if(he.style.display="none",L==="pencil"){T=T==="pencil"?"none":"pencil",s.querySelectorAll(".wa-tool-pill").forEach(P=>P.classList.remove("active")),T==="pencil"&&w.classList.add("active");return}T="none",s.querySelectorAll(".wa-tool-pill").forEach(P=>P.classList.remove("active"));let _=Math.max(1,Math.max(D.width,D.height)/750),x=D.width/2,N=D.height/2;if(L==="arrow"){ye();let P=Math.round(180*_),R=Math.round(50*_),V={id:`arrow_${Date.now()}`,type:"arrow",x:x-P/2,y:N-R/2,width:P,height:R,rotation:0,color:y,strokeWidth:Math.round(h*_)};E.push(V),o=V.id,se()}else if(L==="rect"){ye();let P=Math.round(180*_),R={id:`rect_${Date.now()}`,type:"rect",x:x-P/2,y:N-P/2,width:P,height:P,rotation:0,color:y,strokeWidth:Math.round(h*_)};E.push(R),o=R.id,se()}else if(L==="circle"){ye();let P=Math.round(180*_),R={id:`circle_${Date.now()}`,type:"circle",x:x-P/2,y:N-P/2,width:P,height:P,rotation:0,color:y,strokeWidth:Math.round(h*_)};E.push(R),o=R.id,se()}else if(L==="text"){let P=await Ce("Escriba el texto para la foto:","Texto corporativo");if(P){ye();let R=Math.round(38*_),V=Math.round(Math.max(200,P.length*24)*_),ce=Math.round(60*_),Y={id:`text_${Date.now()}`,type:"text",text:P,x:x-V/2,y:N-ce/2,width:V,height:ce,rotation:0,color:y,fontSize:R};E.push(Y),o=Y.id,se()}}})}),s.querySelectorAll(".wa-emoji-item").forEach(w=>{w.addEventListener("click",()=>{let L=w.getAttribute("data-emoji")||"\u2B50";he.style.display="none",ye();let _=Math.max(1,Math.max(D.width,D.height)/750),x=Math.round(100*_),N={id:`emoji_${Date.now()}`,type:"emoji",text:L,x:D.width/2-x/2,y:D.height/2-x/2,width:x,height:x,rotation:0,color:y,fontSize:Math.round(64*_)};E.push(N),o=N.id,se()})}),s.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let w=await Ce("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";ye();let L=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720)),_=Math.round(18*L);g.font=`bold ${_}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let x=g.measureText(w),N=Math.round(x.width+68*L),P=Math.round(48*L),R={id:`loc_${Date.now()}`,type:"location",text:w,x:D.width/2-N/2,y:D.height/2-P/2,width:N,height:P,rotation:0,color:y==="#ffffff"?"#ef4444":y,fontSize:_,cardStyle:"white"};E.push(R),o=R.id,se()}),s.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let w=new Date,L=`${String(w.getHours()).padStart(2,"0")}:${String(w.getMinutes()).padStart(2,"0")}`;ye();let _=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720)),x=Math.round(22*_);g.font=`bold ${x}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let N=g.measureText(L),P=Math.round(N.width+68*_),R=Math.round(48*_),V={id:`clock_${Date.now()}`,type:"clock",text:L,x:D.width/2-P/2,y:D.height/2-R/2,width:P,height:R,rotation:0,color:y==="#ffffff"?"#38bdf8":y,fontSize:x,cardStyle:"dark"};E.push(V),o=V.id,se()}),s.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{p=(p+90)%360,be()}),s.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(B.length>0){let w=B.pop();E.length=0,E.push(...w.objects),$.length=0,$.push(...w.strokes),o=null,se()}}),s.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Ke(),i&&i()});let ot=()=>{o=null,se();let w=D.toDataURL("image/jpeg",.9),L=G.value.trim(),_=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Ke(),n({dataUrl:w,filename:_,caption:L})};s.querySelector("#wa-btn-send")?.addEventListener("click",ot),G.addEventListener("keydown",w=>{w.key==="Enter"&&(w.preventDefault(),ot())});function Ke(){D.removeEventListener("mousedown",Ie),window.removeEventListener("mousemove",je),window.removeEventListener("mouseup",_e),D.removeEventListener("touchstart",Ie),window.removeEventListener("touchmove",je),window.removeEventListener("touchend",_e),s.remove()}be(),window.addEventListener("resize",be,{once:!0}),G.focus()}}function ae(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var yn=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Rt(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${d("bot",20)}</span>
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
  `,document.body.appendChild(n);let i=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",i),n.addEventListener("click",A=>{A.target===n&&i()});let s="config",a=null,l=!1,u=0,p=[],y=[],h="",T=null,E=()=>{n.querySelectorAll(".bot-tab-btn").forEach(A=>{A.classList.toggle("active",A.dataset.tab===s)})},$=async()=>{let A=await t("/api/bot/settings");a=A.settings,l=!!A.aiConfigured,u=Number(A.tokensUsedToday||0);let q=n.querySelector("#bot-studio-subtitle");q&&(q.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${u.toLocaleString()}`);let M=n.querySelector("#bot-studio-badges");M&&(M.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${l?"is-ok":""}">${l?"Gemini IA":"Reglas / KB"}</span>
      `)},B=async()=>{a||await $();let A=a,q=A.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},M=n.querySelector("#bot-studio-body");M.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${A.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${A.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${ae(A.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(A.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(A.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(A.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(j=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${j}" ${(A.channels||[]).includes(j)?"checked":""} /> ${j.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${ae(A.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${yn.map(j=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${j.id}" ${(q.days||[]).includes(j.id)?"checked":""} /> ${j.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${ae(q.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${ae(q.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${ae(q.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${ae(A.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${ae((A.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,M.querySelector("#bot-config-form")?.addEventListener("submit",async j=>{j.preventDefault();let ee=Array.from(M.querySelectorAll('input[name="bot-channels"]:checked')).map(X=>X.value),W=Array.from(M.querySelectorAll('input[name="bot-days"]:checked')).map(X=>Number(X.value)),pe={enabled:M.querySelector("#bot-enabled").checked,aiEnabled:M.querySelector("#bot-ai-enabled").checked,botName:M.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(M.querySelector("#bot-pause-min").value||30),debounceMs:Number(M.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(M.querySelector("#bot-rate-limit").value||20),channels:ee,personaPrompt:M.querySelector("#bot-persona").value,outOfHoursMessage:M.querySelector("#bot-ooh-msg").value,handoffKeywords:M.querySelector("#bot-handoff-kw").value.split(",").map(X=>X.trim()).filter(Boolean),businessHours:{days:W,start:M.querySelector("#bot-bh-start").value||"08:00",end:M.querySelector("#bot-bh-end").value||"20:00",timezone:M.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:q.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(pe)})).settings;let me=M.querySelector("#bot-config-msg");me&&(me.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},o=async()=>{p=(await t("/api/bot/kb/articles")).articles||[];let q=n.querySelector("#bot-studio-body");q.innerHTML=`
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
          ${p.map(M=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${ae(M.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${ae(M.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${M.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${ae(M.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,q.querySelector("#kb-new-form")?.addEventListener("submit",async M=>{M.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:q.querySelector("#kb-new-title").value,category:q.querySelector("#kb-new-category").value,content:q.querySelector("#kb-new-content").value,keywords:q.querySelector("#kb-new-keywords").value})}),await o()}),q.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let M=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${M.articles} art\xEDculos, ${M.chunks} fragmentos.`)}),q.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let M=q.querySelector("#kb-search-input").value.trim();if(!M)return;let j=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:M})}),ee=q.querySelector("#kb-search-results");ee.style.display="block",ee.innerHTML=(j.hits||[]).length?j.hits.map(W=>`<div style="margin-bottom:0.4rem;"><strong>${ae(W.title)}</strong> (${W.score}): ${ae(W.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),q.querySelectorAll(".btn-kb-del").forEach(M=>{M.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${M.dataset.id}`,{method:"DELETE"}),await o()})})},I=async()=>{let[A,q]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),M=A.claims||[],j=q.tickets||[],ee=n.querySelector("#bot-studio-body");ee.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${M.length})</h4>
          ${M.length===0?`<div class="bot-empty-state">${d("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${M.map(W=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${W.id} \xB7 ${ae(W.customer_name)}</strong> (${ae(String(W.method||"").toUpperCase())}) \u2014 <strong>${Number(W.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${ae(W.operation_code||"-")} \xB7 Estado: <strong>${ae(W.status)}</strong></div>
                      </div>
                      ${W.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${W.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${W.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${ae(W.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${j.length})</h4>
          ${j.length===0?`<div class="bot-empty-state">${d("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${j.map(W=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${W.id} \xB7 ${ae(W.subject)}</strong> (${ae(W.customer_name)})
                        <div class="bot-studio-subtitle">${ae(W.category)} \xB7 Estado: <strong>${ae(W.status)}</strong></div>
                      </div>
                      ${W.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${W.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,ee.querySelectorAll(".btn-claim-act").forEach(W=>{W.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${W.dataset.id}`,{method:"PUT",body:JSON.stringify({status:W.dataset.status})}),await I()})}),ee.querySelectorAll(".btn-ticket-resolve").forEach(W=>{W.addEventListener("click",async()=>{await t(`/api/bot/tickets/${W.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await I()})})},k=()=>{let A=n.querySelector("#bot-studio-body");A.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${y.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':y.map(q=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${q.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${ae(q.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,A.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{y=[],h="",T=null,k()}),A.querySelector("#sim-form")?.addEventListener("submit",async q=>{q.preventDefault();let M=A.querySelector("#sim-input"),j=A.querySelector("#sim-phone").value.trim(),ee=M.value.trim();if(!ee)return;M.value="";let W=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:ee,phone:j,customerId:T,pendingFlow:h,history:y})});y.push({senderType:"contact",body:ee});let pe=W.decision||{},oe=pe.handoff?`[Traspaso a humano: ${pe.reason||""}]`:pe.text||"(sin respuesta)";y.push({senderType:"bot",body:oe}),h=W.nextPendingFlow||"",T=W.nextCustomerId??T,k();let me=n.querySelector("#sim-trace");me&&(me.textContent=`Ruta: ${pe.path} \xB7 Intenci\xF3n: ${pe.intent} \xB7 Herramientas: ${(pe.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${pe.tokens||0} \xB7 Latencia: ${W.latencyMs}ms`)})},J=async()=>{let q=(await t("/api/bot/runs?limit=30")).runs||[],M=n.querySelector("#bot-studio-body");M.innerHTML=q.length?`<div style="display:grid;gap:0.5rem;">${q.map(j=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${j.conversation_id??"-"} \xB7 ${ae(j.path)} (${ae(j.intent)})</strong>
                <span class="bot-studio-subtitle">${j.tokens||0} tok \xB7 ${j.latency_ms||0}ms</span>
              </div>
              ${j.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${ae(j.reply_text.slice(0,180))}</div>`:""}
              ${j.error?`<div style="color:#ef4444;margin-top:0.25rem;">${ae(j.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${d("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},z=async A=>{s=A,E(),A==="config"?await B():A==="kb"?await o():A==="ops"?await I():A==="sim"?k():await J()};n.querySelectorAll(".bot-tab-btn").forEach(A=>{A.addEventListener("click",()=>{z(A.dataset.tab)})}),await $(),await z("config")}function U(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function de(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",i={"Content-Type":"application/json",...e.headers};n&&!i.Authorization&&(i.Authorization=`Bearer ${n}`);let s=await fetch(t,{credentials:"include",...e,headers:i}),a=await s.json().catch(()=>({}));if(!s.ok)throw new Error(a?.error||a?.message||`HTTP ${s.status}`);return a}function Ot(t,e){let n=e?"":"disabled",i=!!t.octuvia_enabled,s=`${window.location.origin}/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],l=($,B)=>{let o=a.filter(k=>k.platform===$),I=[`<option value="">\u2014 Seleccionar cuenta ${$} \u2014</option>`,...o.map(k=>`<option value="${U(k.id)}" ${k.id===B?"selected":""}>${U(k.display_name||k.name||k.phone_number||k.username||k.id)} (${U(k.status||"active")})</option>`)];return B&&!o.some(k=>k.id===B)&&I.push(`<option value="${U(B)}" selected>${U(B)}</option>`),I.join("")},u=t.octuvia_whatsapp_account_id||"",p=t.octuvia_facebook_account_id||"",y=t.octuvia_instagram_account_id||"",h=a.find($=>$.id===u),T=a.find($=>$.id===p),E=a.find($=>$.id===y);return`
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
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${U(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${U(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${U(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${U(s)}</code>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-copy-webhook">Copiar URL</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-octuvia-register-webhook" ${n}>Registrar Webhook Autom\xE1tico</button>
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
      <!-- WHATSAPP OCTUVIA -->
      <div class="crm-widget" style="border-top:3px solid #10b981;display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#10b981;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;">WA</span>
              <div>
                <h4 style="font-size:1rem;margin:0;">WhatsApp (Octuvia)</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${U(h?.phone_number||h?.display_name||"Cloud API y Coexistencia")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${u?"on":"off"}">
              <span class="status-dot"></span>
              <span>${u?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">Cuenta WhatsApp (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${l("whatsapp",u)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${U(u)}" ${n} />
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-onboarding">Modalidad de conexi\xF3n WhatsApp</label>
            <select id="octuvia-wa-onboarding" class="form-control" ${n}>
              <option value="cloud_api">Cloud API (Solo API)</option>
              <option value="business_app">Business App (Coexistencia con m\xF3vil)</option>
            </select>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button type="button" class="btn btn-primary btn-sm js-octuvia-connect-link" data-platform="whatsapp" ${n}>
            + Conectar WhatsApp (Connect Link)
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
              <span style="width:36px;height:36px;border-radius:10px;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;">FB</span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Facebook Messenger (Octuvia)</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${U(T?.display_name||T?.name||"Mensajes, Comentarios y Leads")}</span>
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
              ${l("facebook",p)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${U(p)}" ${n} />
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
              <span style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;">IG</span>
              <div>
                <h4 style="font-size:1rem;margin:0;">Instagram DM (Octuvia)</h4>
                <span style="font-size:0.73rem;color:var(--text-muted);">${U(E?.username||E?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${y?"on":"off"}">
              <span class="status-dot"></span>
              <span>${y?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${l("instagram",y)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${U(y)}" ${n} />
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
  `}function Nt(t){let e=document.getElementById("octuvia-status-feedback"),n=(a,l="info")=>{e&&(e.textContent=a,e.style.color=l==="error"?"#ef4444":l==="success"?"#10b981":"var(--text-muted)"),t.notify?.(a,l)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let a=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(a),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${a}`,"info")}});let i=(a,l)=>{let u=document.getElementById(a),p=document.getElementById(l);u?.addEventListener("change",()=>{p&&u.value&&(p.value=u.value)})};i("octuvia-wa-account","octuvia-wa-account-manual"),i("octuvia-fb-account","octuvia-fb-account-manual"),i("octuvia-ig-account","octuvia-ig-account-manual");let s=(a,l)=>document.getElementById(l)?.value?.trim()||document.getElementById(a)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let a={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:s("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:s("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:s("octuvia-ig-account","octuvia-ig-account-manual")};await de("/api/octuvia/config",{method:"PUT",body:JSON.stringify(a)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(a){n(`Error guardando Octuvia: ${a.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let a=await de("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${a.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(a){n(`Error de conexi\xF3n: ${a.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let a=await de("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${a.accounts?.length||0} cuentas, ${a.syncedConversations||0} conversaciones, ${a.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(a){n(`Error al sincronizar: ${a.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let a=`${window.location.origin}/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let l=await de("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:a,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${l.id||"ok"}). El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(a){n(`Error registrando webhook: ${a.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(a=>{a.addEventListener("click",async()=>{let l=a.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${l}...`);let u=l==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,p=await de("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:l,...u?{onboarding:u}:{}})});p?.url?(window.open(p.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${l} (${p.id||""}).`,"success")):n(`Connect link creado (${p.id||"ok"}).`,"success")}catch(u){n(`Error creando connect link: ${u.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(a=>{a.addEventListener("click",async()=>{let l=a.dataset.channel||"",u=l==="facebook"?s("octuvia-fb-account","octuvia-fb-account-manual"):l==="instagram"?s("octuvia-ig-account","octuvia-ig-account-manual"):s("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${l||"Octuvia"}...`);let p=await de("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...u?{accountId:u}:{}})});n(`Sincronizado (${l}): ${p.syncedConversations||0} conversaciones, ${p.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(p){n(`Error sincronizando ${l}: ${p.message}`,"error")}})}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",async()=>{let a=s("octuvia-wa-account","octuvia-wa-account-manual");if(!a){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await de(`/api/octuvia/accounts/${encodeURIComponent(a)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(l){n(`Error al reconectar: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let a=window.prompt("WhatsApp Business Account ID (waba_id):");if(!a)return;let l=window.prompt("Phone Number ID (phone_number_id):");if(!l)return;let u=window.prompt("System User Access Token (access_token):");if(!u)return;let p=window.prompt("Meta App Secret (app_secret):");if(!p)return;let y=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await de("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:a,phone_number_id:l,access_token:u,app_secret:p,name:y})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(h){n(`Error conectando credenciales: ${h.message}`,"error")}}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",async()=>{let a=s("octuvia-wa-account","octuvia-wa-account-manual");if(!a){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let l=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),u=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),p=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(l||u)&&await de(`/api/octuvia/accounts/${encodeURIComponent(a)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...l?{about:l}:{},...u?{description:u}:{}})}),p&&await de(`/api/octuvia/accounts/${encodeURIComponent(a)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:p})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(y){n(`Error actualizando perfil WA: ${y.message}`,"error")}}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{wt()})}function Dt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",i=document.createElement("div");i.id="octuvia-rich-modal",i.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",i.innerHTML=`
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:1.25rem;box-shadow:0 24px 60px rgba(0,0,0,0.3);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;font-size:1.05rem;">Mensaje Avanzado Octuvia (${U(t.channel.toUpperCase())})</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Destinatario: ${U(t.contact_name)} (${U(t.contact_handle)})</p>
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
  `,document.body.appendChild(i);let s="interactive",a=()=>i.remove();i.querySelector("#oct-rich-close")?.addEventListener("click",a),i.querySelector("#oct-rich-cancel")?.addEventListener("click",a),i.addEventListener("click",u=>{u.target===i&&a()});let l=async()=>{let u=i.querySelector("#oct-tpl-select");if(u)try{let p=await de("/api/octuvia/config"),y=t.octuvia_account_id||p?.config?.whatsappAccountId||"";if(!y){u.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let T=(await de(`/api/octuvia/accounts/${encodeURIComponent(y)}/templates`))?.data||[];if(!T.length){u.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}u.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+T.map(E=>`<option value="${U(E.id)}" data-name="${U(E.name)}" data-lang="${U(E.language)}">${U(E.name)} (${U(E.language)} \xB7 ${U(E.status||"")})</option>`).join("")}catch{u.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};i.querySelector("#oct-tpl-reload")?.addEventListener("click",l),i.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.addEventListener("click",()=>{s=u.dataset.tab||"interactive",i.querySelectorAll(".js-oct-rich-tab").forEach(p=>{p.classList.toggle("btn-primary",p===u),p.classList.toggle("btn-secondary",p!==u)}),["interactive","template","location","contacts"].forEach(p=>{let y=i.querySelector(`#oct-rich-pane-${p}`);y&&(y.style.display=p===s?"block":"none")}),s==="template"&&l()})}),i.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let u=i.querySelector("#oct-rich-error");u.textContent="";try{let p={};if(s==="interactive"){let y=i.querySelector("#oct-int-type").value,h=i.querySelector("#oct-int-body").value.trim(),E=i.querySelector("#oct-int-items").value.split(`
`).map($=>$.trim()).filter(Boolean).map(($,B)=>{let[o,I]=$.split("|").map(k=>k.trim());return{title:o||`Opci\xF3n ${B+1}`,val:I||`OPT_${B+1}`}});if(p.message_type="interactive",p.body=h,y==="quick_replies")p.interactive={type:"quick_replies",body:h||"Elige una opci\xF3n:",quick_replies:E.map($=>({title:$.title.slice(0,20),payload:$.val}))};else if(y==="button_template")p.interactive={type:"button_template",body:h||"Elige una opci\xF3n:",buttons:E.slice(0,3).map($=>/^https?:\/\//i.test($.val)?{type:"web_url",title:$.title.slice(0,20),url:$.val}:{type:"postback",title:$.title.slice(0,20),payload:$.val})};else if(y==="generic_template")p.interactive={type:"generic_template",cards:E.slice(0,10).map($=>({title:$.title,subtitle:h||void 0,buttons:[/^https?:\/\//i.test($.val)?{type:"web_url",title:"Abrir",url:$.val}:{type:"postback",title:"Seleccionar",payload:$.val}]}))};else if(y==="cta_url"){let $=E[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};p.interactive={type:"cta_url",body:h||"Visita el enlace:",display_text:$.title,url:$.val}}else y==="list"?p.interactive={type:"list",body:h||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:E.slice(0,10).map($=>({id:$.val,title:$.title.slice(0,24)}))}]}:p.interactive={type:"buttons",body:h||"Elige una opci\xF3n:",buttons:E.slice(0,3).map($=>({id:$.val,title:$.title.slice(0,20)}))}}else if(s==="template"){let y=i.querySelector("#oct-tpl-select").value,h=i.querySelector("#oct-tpl-name").value.trim(),T=i.querySelector("#oct-tpl-lang").value.trim()||"es",E=i.querySelector("#oct-tpl-params").value.split(`
`).map($=>$.trim()).filter(Boolean);if(!y&&!h){u.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}p.message_type="template",p.template=y?{id:y,body_parameters:E}:{name:h,language:T,body_parameters:E}}else if(s==="location"){let y=Number(i.querySelector("#oct-loc-lat").value),h=Number(i.querySelector("#oct-loc-lng").value);if(!Number.isFinite(y)||!Number.isFinite(h)){u.textContent="Ingresa latitud y longitud v\xE1lidas.";return}p.message_type="location",p.location={latitude:y,longitude:h,name:i.querySelector("#oct-loc-name").value.trim()||void 0,address:i.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(s==="contacts"){let y=i.querySelector("#oct-ctc-name").value.trim(),h=i.querySelector("#oct-ctc-phone").value.trim();if(!y||!h){u.textContent="Nombre y tel\xE9fono son obligatorios.";return}let T=i.querySelector("#oct-ctc-email").value.trim(),E=i.querySelector("#oct-ctc-org").value.trim();p.message_type="contacts",p.contacts=[{name:{formatted_name:y,first_name:y.split(" ")[0]},phones:[{phone:h,type:"WORK"}],...T?{emails:[{email:T,type:"WORK"}]}:{},...E?{org:{company:E}}:{}}]}await de(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(p)}),a(),await e()}catch(p){u.textContent=p.message||"Error al enviar mensaje"}})}function wt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",i=>{i.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async i=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(i==="comments"){let a=(await de("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(l=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${U(l.author?.name||l.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${U(l.platform||"")} \xB7 ${U(l.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${U(l.text||l.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(l.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(l.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(l.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(l.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${U(l.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(l=>{l.addEventListener("click",async()=>{let u=l.dataset.id,p=l.dataset.act;try{if(p==="reply"||p==="private"){let y=window.prompt(p==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!y)return;await de(`/api/octuvia/comments/${encodeURIComponent(u)}/${p==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:y})})}else p==="delete"?await de(`/api/octuvia/comments/${encodeURIComponent(u)}`,{method:"DELETE"}):await de(`/api/octuvia/comments/${encodeURIComponent(u)}/${p}`,{method:"POST"});n("comments")}catch(y){window.alert(y.message)}})})}else if(i==="mentions"){let a=(await de("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(l=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${U(l.author?.username||l.author?.name||l.id)}</strong> (${U(l.platform||"")})
                  <p style="margin:0.35rem 0;">${U(l.text||l.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${U(l.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(l=>{l.addEventListener("click",async()=>{let u=l.dataset.id,p=window.prompt("Respuesta a la menci\xF3n:");p&&await de(`/api/octuvia/mentions/${encodeURIComponent(u)}/replies`,{method:"POST",body:JSON.stringify({text:p})}).catch(y=>window.alert(y.message))})})}else if(i==="leads"){let a=(await de("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(l=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${U(l.id)}</strong> \xB7 Form: ${U(l.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${U(JSON.stringify(l.field_data||l.fields||l,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(i==="conversions"){let a=(await de("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(l=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${U(l.event_name||l.id)}</strong> \u2014 Estado: ${U(l.status||"")} \xB7 Valor: ${U(l.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(i==="events"){let a=(await de("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(l=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${U(l.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${U(l.platform||"")} \xB7 ${U(l.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(i==="diagnostics"){let a=(await de("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(l=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${U(l.method||"")} ${U(l.path||"")}</strong> \xB7 HTTP ${U(l.status_code||l.status||"")} \xB7 <code>${U(l.id||l.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(s){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${U(s.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(s=>{s.classList.toggle("btn-primary",s===i),s.classList.toggle("btn-secondary",s!==i)}),n(i.dataset.tab||"comments")})}),n("comments")}function xt(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let i=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(i&&i.length>=2)return(i[0][0]+i[1][0]).toUpperCase();if(i&&i.length===1)return i[0].slice(0,2).toUpperCase();let s=n.replace(/\D/g,"");return s.length>=2?s.slice(-2):e}function Ut(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),s=Math.round((n(e)-n(t))/864e5);if(s===0)return"Hoy";if(s===1)return"Ayer";if(s>1&&s<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function Ft(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}var qe=new Map,De=[],Et=0;async function Yt(t=!1){let e=Date.now();if(!t&&De.length>0&&e-Et<3e4)return De;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return De=n,Et=e,De;try{let s=await(await fetch("/api/customers")).json();s?.success&&Array.isArray(s.data)&&(De=s.data,Et=e)}catch{}return De}function dt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function kt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:De;if(!n||n.length===0)return Yt(!1).catch(()=>{}),null;let i=[dt(t.contact_phone),dt(t.external_contact_id),dt(t.contact_name)].filter(Boolean);if(i.length>0){let a=n.find(l=>{let u=dt(l.phone);return u&&i.includes(u)});if(a)return a}let s=String(t.contact_name||"").trim().toLowerCase();if(s.length>=5){let a=n.find(l=>String(l.fullName||"").trim().toLowerCase()===s);if(a)return a}return null}function $t(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),i=document.getElementById("conv-bot-mode-label"),s=n?n.dataset.canCreate!=="0":!0;n&&i&&(n.dataset.mode=t,n.classList.toggle("active",e),i.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),l=document.getElementById("chat-composer-input"),u=document.getElementById("btn-toggle-emoji-picker"),p=document.getElementById("btn-attach-media-file"),y=document.getElementById("btn-chat-action");a&&a.classList.toggle("is-bot-locked",e);let h=e||!s;l&&(l.disabled=h,l.placeholder=e?"Bot activo en este chat \u2014 cambie a Humano para escribir...":"Mensaje..."),u&&(u.disabled=h),p&&(p.disabled=h),y&&(y.disabled=h)}function C(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function Ye(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${d("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${d("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${d("refresh",11)}<span>Reintentar</span>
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
  `}function Lt(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${d("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${d("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function He(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function bn(t,e){return e.find(i=>i.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function Fe(t,e,n="",i=""){let s=bn(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${s};" ${i}><span class="tag-dot"></span><span>${t}</span></span>`}function ut(t){return new Promise((e,n)=>{let i=new FileReader;i.onload=()=>e(String(i.result)),i.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),i.readAsDataURL(t)})}function Wt(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function It(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Ze(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Vt(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function vn(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Zt(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,i=typeof t.pct=="number"&&t.pct>0?t.pct:n,s="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(s="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(s="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(s="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(s="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let l=t.title||s,u=t.detail||a;return{pct:i,detail:u,title:l}}function fn(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:i}=Zt(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${i}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var nt=new Map;function en(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(i=>i.startsWith("http")?i:`https://${i}`)}function Tt(t){return t?C(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function St(t){let e=en(t);if(e.length===0)return"";let n=e[0],i=n;try{i=new URL(n).hostname.replace(/^www\./,"")}catch{}let s=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`,a=nt.get(n);if(a){let l=a.title||i,u=a.description||"",p=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${p?`<div class="wa-link-preview-img-box"><img src="${p}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${s}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${s}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${C(l)}</strong>
          ${u?`<p class="wa-link-preview-desc">${C(u)}</p>`:""}
          <span class="wa-link-preview-domain">${d("link",11)} ${C(a.domain||i)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${C(i)}</strong>
        <span class="wa-link-preview-domain">${d("link",11)} ${C(i)}</span>
      </div>
    </a>
  `}async function hn(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let i=nt.get(n);if(i||(i=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(y=>y.json()),i&&!i.error&&nt.set(n,i)),!i||i.error)return;let s=i.domain||"";try{s||(s=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=i.title||s,l=i.description||"",u=i.image||"",p=i.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(s)}&sz=128`;e.innerHTML=`
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${p}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${p}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${C(a)}</strong>
          ${l?`<p class="wa-link-preview-desc">${C(l)}</p>`:""}
          <span class="wa-link-preview-domain">${d("link",11)} ${C(i.domain||s)}</span>
        </div>
      `}catch{}})}function wn(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function xn(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let i=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${C(i)}" style="cursor:pointer;">
        <img src="${n}" alt="${C(i)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${C(i)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${d("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${d("play",16)}
        </button>
        <div class="wa-audio-content">
          <div class="wa-audio-track-wrapper js-wa-audio-track">
            <div class="wa-audio-waveform-bars">
              ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(s=>`<span class="wa-wave-bar" style="height:${s}%;"></span>`).join("")}
            </div>
            <div class="wa-audio-scrubber-track">
              <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
            </div>
          </div>
          <div class="wa-audio-meta-row">
            <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad de reproducci\xF3n (1x, 1.5x, 2x)">1x</button>
              <span class="wa-audio-mic-indicator" title="Nota de voz">${d("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${C(i)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${d("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${C(i)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${C(i)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${d("download",15)}
        </a>
      </div>
    </div>
  `}function tn(t,e,n){let i=t.connections||{},s=t.conversations.filter(o=>{if(t.channelFilter!=="all"&&o.channel!==t.channelFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let I=He(o.tags_json),k=o.tag&&o.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!I.some(J=>J.toLowerCase()===t.tagFilter.toLowerCase())&&!k)return!1}if(t.searchQuery.trim()){let I=t.searchQuery.toLowerCase(),k=He(o.tags_json).join(" ").toLowerCase();return o.contact_name.toLowerCase().includes(I)||o.contact_handle.toLowerCase().includes(I)||o.last_message_text.toLowerCase().includes(I)||k.includes(I)}return!0}),a=t.selectedConversationId!==null&&s.find(o=>o.id===t.selectedConversationId)||null,l=a?t.messages.filter(o=>o.conversation_id===a.id):[],u=a?t.notes.filter(o=>o.conversation_id===a.id):[],p=a?He(a.tags_json):[],y=a?.assigned_user_id&&t.users.find(o=>o.id===a.assigned_user_id)||null,h=s.map(o=>{let I=a?.id===o.id,k=xt(o.contact_name,"WA"),J=He(o.tags_json),z=J.slice(0,2),A=Math.max(0,J.length-2),q=o.assigned_user_id?t.users.find(M=>M.id===o.assigned_user_id):null;return`
        <button type="button" class="conv-item ${I?"active":""} js-select-conv" data-conv-id="${o.id}">
          <div class="conv-avatar" style="background:${o.avatar_color};">
            <span>${k||"WA"}</span>
            <span class="conv-channel-badge ch-${o.channel}" title="${vn(o.channel)}">
              ${d(Vt(o.channel),11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${o.contact_name}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${o.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${o.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${z.length>0?z.map(M=>Fe(M,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${o.contact_handle}</span>`}
                ${A>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${A}</span>`:""}
                ${q?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${q.full_name}">\u2022 ${q.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${o.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${o.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),T=(o,I)=>{let k=o.sender_type==="contact",J=o.sender_type==="chatbot"||o.sender_type==="bot",z=I===l.length-1,A=o.media_type==="audio",q=o.media_type==="sticker"||!!o.media_url?.includes("sticker"),M=o.media_type==="image"&&!q,j=o.media_type==="video",ee=!!(o.reply_to_body||o.reply_to_media_url),W=o.reply_to_media_type==="image"||!!o.reply_to_media_url,pe=ee?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${o.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${C(o.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${W?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${d("image",12)} Foto</span> `:""}
                ${C(o.reply_to_body||(W?"Foto":""))}
              </div>
            </div>
            ${o.reply_to_media_url&&W?`
              <div class="chat-quoted-thumb-box">
                <img src="${o.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",me=o.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",xe=!!o.is_forwarded?`<div class="chat-msg-forwarded-label">${d("cornerUpRight",11)} <span>Reenviado</span></div>`:"",le=Array.isArray(o.reactions_json)?o.reactions_json:[],g=`
        ${le.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(le.reduce((G,te)=>(G[te.emoji]=(G[te.emoji]||0)+1,G),{})).map(([G,te])=>`<span class="msg-reaction-chip">${C(G)}${te>1?`<small>${te}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${o.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${d("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${o.id}"
            data-sender="${C(o.sender_name)}"
            data-body="${C(o.body||(o.media_type==="image"?"Foto":o.media_type?`[${o.media_type}]`:""))}"
            data-media-type="${o.media_type||"none"}"
            data-media-url="${o.media_url||""}"
            title="Responder"
          >
            ${d("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${o.id}"
            data-sender="${C(o.sender_name)}"
            data-body="${C(o.body||"")}"
            data-media-type="${o.media_type||"none"}"
            data-media-url="${o.media_url||""}"
            data-media-filename="${C(o.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${d("cornerUpRight",13)}
          </button>
        </div>
      `;if(A){let G=o.media_url||"";return`
          <div class="chat-msg-row ${k?"incoming":"outgoing"} chat-audio-msg-row ${me}" data-id="${o.id}" data-sender="${C(o.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${G}" data-is-incoming="${k}" data-is-deleted="${!!o.is_deleted}" data-is-edited="${!!o.is_edited}">
            <div class="chat-swipe-indicator-reply">${d("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${z?"latest-target":""} ${k?"incoming":"outgoing"}" data-audio-src="${G}">
              ${xe}
              ${pe}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${d("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(te=>`<span class="wa-wave-bar" style="height:${te}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${d("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${o.time_label}</span>
                      ${o.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${k?"":Ye(o.delivery_status,o.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${g}
            </div>
          </div>
        `}if(q){let G=o.media_url||"";return`
          <div class="chat-msg-row ${k?"incoming":"outgoing"} chat-sticker-msg-row ${me}" data-id="${o.id}" data-sender="${C(o.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${G}" data-is-incoming="${k}" data-is-deleted="${!!o.is_deleted}" data-is-edited="${!!o.is_edited}">
            <div class="chat-swipe-indicator-reply">${d("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${z?"latest-target":""} ${k?"incoming":"outgoing"}">
              ${xe}
              ${pe}
              <div class="wa-sticker-media-wrapper ${G?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${G}" data-media-title="Sticker de ${C(o.sender_name)}">
                ${G?`<img src="${G}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Lt(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${o.time_label}</span>
                  ${o.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${k?"":Ye(o.delivery_status,o.id)}
                </span>
              </div>
              ${g}
            </div>
          </div>
        `}if(M){let G=o.media_url||"",te=o.body&&!o.body.startsWith("[Foto")&&o.body!=="[Foto enviada]"&&o.body!=="null"?o.body:"";return`
          <div class="chat-msg-row ${k?"incoming":"outgoing"} chat-image-msg-row ${me}" data-id="${o.id}" data-sender="${C(o.sender_name)}" data-body="${C(te||"Foto")}" data-media-type="image" data-media-url="${G}" data-is-incoming="${k}" data-is-deleted="${!!o.is_deleted}" data-is-edited="${!!o.is_edited}">
            <div class="chat-swipe-indicator-reply">${d("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${z?"latest-target":""} ${k?"incoming":"outgoing"}">
              ${xe}
              ${pe}
              <div class="wa-image-media-wrapper ${G?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${G}" data-media-title="${C(o.media_filename||"Foto de WhatsApp")}">
                ${G?`<img src="${G}" alt="${C(o.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Lt(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${o.time_label}</span>
                  ${o.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${k?"":Ye(o.delivery_status,o.id)}
                </div>
              </div>
              ${te?`<div class="wa-image-caption-text">${Tt(te)}</div>`:""}
              ${te?St(te):""}
              ${g}
            </div>
          </div>
        `}if(j){let G=o.media_url||"",te=o.body&&!o.body.startsWith("[Video")&&o.body!=="[Video enviado]"&&o.body!=="null"?o.body:"";return`
          <div class="chat-msg-row ${k?"incoming":"outgoing"} chat-video-msg-row ${me}" data-id="${o.id}" data-sender="${C(o.sender_name)}" data-body="${C(te||"Video")}" data-media-type="video" data-media-url="${G}" data-is-incoming="${k}" data-is-deleted="${!!o.is_deleted}" data-is-edited="${!!o.is_edited}">
            <div class="chat-swipe-indicator-reply">${d("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${z?"latest-target":""} ${k?"incoming":"outgoing"}">
              ${xe}
              ${pe}
              <div class="wa-video-media-wrapper ${G?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${G}" data-media-title="${C(o.media_filename||"Video de WhatsApp")}">
                <video src="${G}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${d("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${o.time_label}</span>
                  ${o.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${k?"":Ye(o.delivery_status,o.id)}
                </div>
              </div>
              ${te?`<div class="wa-video-caption-text">${Tt(te)}</div>`:""}
              ${te?St(te):""}
              ${g}
            </div>
          </div>
        `}let ge=o.body&&o.body!=="[Audio enviado]"?o.body:"",he=ge?St(ge):"";return`
        <div class="chat-msg-row ${k?"incoming":"outgoing"} ${J?"is-chatbot":""} ${me}" data-id="${o.id}" data-sender="${C(o.sender_name)}" data-body="${C(ge)}" data-media-type="${o.media_type||"none"}" data-media-url="${o.media_url||""}" data-is-incoming="${k}" data-is-deleted="${!!o.is_deleted}" data-is-edited="${!!o.is_edited}">
          <div class="chat-swipe-indicator-reply">${d("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${z?"latest-target":""}">
            ${xe}
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:0.25rem;font-size:0.7rem;opacity:0.82;">
              <strong style="display:inline-flex;align-items:center;gap:0.3rem;">
                ${J?d("bot",12):o.sender_type==="broadcast"?d("megaphone",12):""}
                <span>${o.sender_name}</span>
              </strong>
              <span>${wn(o.delivery_via)}</span>
            </div>
            ${pe}
            ${xn(o)}
            ${o.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">\u{1F6AB} Este mensaje fue eliminado</div>':ge?`<div style="white-space:pre-wrap;word-break:break-word;">${Tt(ge)}</div>`:""}
            ${o.is_deleted?"":he}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${o.time_label}</span>
              ${o.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${k?"":Ye(o.delivery_status,o.id)}
            </div>
            ${g}
          </div>
        </div>
      `},E="",$=l.map((o,I)=>{let k="",J=o.created_at?new Date(o.created_at):null;if(J&&!Number.isNaN(J.getTime())){let z=Ft(J);z!==E&&(E=z,k=`<div class="chat-date-separator" role="separator"><span>${Ut(J)}</span></div>`)}return k+T(o,I)}).join(""),B=typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner");return`
    <div class="inbox-workspace-100vh">
      <header class="inbox-compact-header">
        <div class="inbox-header-title-box" style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
          <h1 style="font-size:1.2rem;font-weight:700;margin:0;color:var(--text-primary);">Bandeja de mensajes</h1>
          ${i.wa_active_mode==="qr"?`<span id="inbox-wa-live-pill" class="tag-pill-minimal" style="--tag-color:${i.wa_qr_status==="connected"?"#10b981":"#f59e0b"};">
                  <span class="tag-dot" id="inbox-wa-live-dot"></span>
                  <span id="inbox-wa-live-label">${i.wa_qr_status==="connected"?"WhatsApp en vivo":i.wa_qr_status==="reconnecting"?"Reconectando...":"QR pendiente"}</span>
                </span>`:""}
        </div>

        <!-- Men\xFA Desplegable para PC con las Opciones de Bandeja -->
        <div class="inbox-pc-dropdown-wrapper">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-inbox-pc-menu" style="gap:0.45rem;">
            ${d("sliders",14)}
            <span>Opciones</span>
            ${d("chevronDown",11)}
          </button>
          <div class="inbox-pc-dropdown-menu" id="inbox-pc-dropdown-menu" style="display:none;">
            <button type="button" class="inbox-dropdown-item js-opt-new-contact">
              ${d("plus",14)}
              <span>A\xF1adir contacto / Iniciar chat</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-all">
              ${d("refresh",14)}
              <span>Sincronizar Todas las Redes</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-wa">
              ${d("whatsapp",14)}
              <span>Sincronizar WhatsApp</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-ig">
              ${d("instagram",14)}
              <span>Sincronizar Instagram Direct</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-fb">
              ${d("facebook",14)}
              <span>Sincronizar Facebook</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-quick-replies">
              ${d("zap",14)}
              <span>Respuestas R\xE1pidas (/)</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-tags">
              ${d("tag",14)}
              <span>Etiquetas</span>
            </button>
            <div class="inbox-dropdown-divider"></div>
            <button type="button" class="inbox-dropdown-item js-opt-broadcast" style="color:var(--btn-bg);">
              ${d("megaphone",14)}
              <strong>Mensaje Masivo</strong>
            </button>
          </div>
        </div>
      </header>

      ${B?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${d("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${d("close",13)}</button>
          </div>
        </div>
      `:""}

      ${fn(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <input
              type="search"
              id="inbox-search-input"
              class="form-control"
              placeholder="Buscar contacto, n\xFAmero, mensaje o etiqueta..."
              value="${t.searchQuery}"
              style="padding:0.42rem 0.68rem;font-size:0.82rem;"
            />
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(o=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===o.id?"active":""} js-filter-channel"
                    data-channel="${o.id}"
                    title="${o.label}"
                    aria-label="${o.label}"
                  >
                    ${zt(o.id,18)}
                  </button>
                `).join("")}
            </div>

            <!-- Filtro r\xE1pido por Etiquetas Minimalistas -->
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:0.3rem;overflow:visible;padding-bottom:0.15rem;">
              <button
                type="button"
                class="tag-pill-minimal interactive ${!t.tagFilter||t.tagFilter==="all"?"active-filter":""} js-filter-tag"
                data-tag=""
                style="--tag-color:var(--widget-accent);"
              >
                <span>Todas (${t.conversations.length})</span>
              </button>
              ${t.tags.map(o=>Fe(o.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===o.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${o.name}" role="button" tabindex="0"`)).join("")}
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${h||(t.channelFilter==="facebook"?i.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${d("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${i.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${d("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${d("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${d("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${d("instagram",30)}</span>
                      <strong>${i.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${i.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${i.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${d("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${d("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${d("tiktok",30)}</span>
                      <strong>${i.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${i.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${i.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${d("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?i.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${d("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${d("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${d("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${i.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${d("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${d("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${d("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${d("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${d("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${a?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${d("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${a.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  <span>${xt(a.contact_name,"WA")}</span>
                  <span class="conv-channel-badge ch-${a.channel}">
                    ${d(Vt(a.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${a.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${a.contact_handle})</span>
                    ${y?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${y.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${p.length>0?p.map(o=>Fe(o,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn ${(qe.get(a.id)||"bot")==="bot"?"active":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${a.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${qe.get(a.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  ${d("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${qe.get(a.id)==="human"?"Humano":qe.get(a.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn"
                  id="btn-open-bot-studio"
                  title="Configurar Bot y Base de Conocimientos"
                >
                  ${d("sparkles",15)}
                  <span class="chat-btn-label-desktop">Bot & KB</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn"
                  id="btn-open-octuvia-hub-header"
                  title="Hub Octuvia: Comentarios, Menciones, Leads, Conversiones y Diagn\xF3stico"
                >
                  <span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:4px;background:#6D28D9;color:#fff;font-size:10px;font-weight:800;">O</span>
                  <span class="chat-btn-label-desktop">Octuvia</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${a.conversation_status==="closed"?"active":""}"
                  id="btn-toggle-conv-status"
                  data-status="${a.conversation_status==="closed"?"closed":"open"}"
                  title="${a.conversation_status==="closed"?"Reabrir conversaci\xF3n":"Cerrar conversaci\xF3n"}"
                >
                  ${d(a.conversation_status==="closed"?"refresh":"checkCircle",15)}
                  <span class="chat-btn-label-desktop">${a.conversation_status==="closed"?"Reabrir":"Cerrar"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${d("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab==="tags"?"active":""}"
                  id="btn-toggle-side-drawer-tags"
                  title="Etiquetas (${p.length})"
                  aria-label="Etiquetas de la conversaci\xF3n"
                >
                  ${d("tag",15)}
                  <span class="chat-btn-label-desktop">Etiquetas (${p.length})</span>
                  ${p.length>0?`<span class="chat-btn-badge-mobile">${p.length}</span>`:""}
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab==="customer"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Informaci\xF3n del Cliente"
                  aria-label="Informaci\xF3n del cliente"
                >
                  ${d("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let o=kt(a);return o?`Cliente (${o.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab==="notes"?"active":""}"
                  id="btn-toggle-side-drawer-notes"
                  title="Notas Aparte (${u.length})"
                  aria-label="Notas internas del cliente"
                >
                  ${d("stickyNote",15)}
                  <span class="chat-btn-label-desktop">Notas Aparte (${u.length})</span>
                  ${u.length>0?`<span class="chat-btn-badge-mobile">${u.length}</span>`:""}
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let o=kt(a);if(!o)return"";let I=o.status==="suspended",k=Number(o.balance||0),J=z=>typeof window.formatCurrency=="function"?window.formatCurrency(z):`S/ ${Number(z||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${I?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${I?"#ef4444":"#10b981"};">
                      ${I?"Suspendido":o.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${C(o.customerCode||"CLI")}</strong>
                    <span>\xB7 ${C(o.serviceName||o.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${k>0?"#f59e0b":"var(--text-muted)"};font-weight:${k>0?"700":"500"};">\xB7 Saldo: ${J(k)}</span>
                    ${o.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${C(o.napCode)}</span>`:""}
                    ${o.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${C(o.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${o.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Cuerpo dividido: Mensajes + Drawer Lateral (Notas Aparte / Etiquetas / Cliente) -->
            <div class="chat-body-split">
              <div class="chat-main-column" id="chat-main-column">
                <!-- Dropzone Overlay para Arrastrar y Soltar Archivos (Fotos, Videos, Audios, Docs) -->
                <div class="chat-dropzone-overlay" id="chat-dropzone-overlay" style="display:none;">
                  <div class="chat-dropzone-inner">
                    ${d("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${d("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${C(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${d("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${d("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${d("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${l.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${d("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${$}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${d("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${d("plus",11)}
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
                          ${d("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${C(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${d("image",12)} Foto:</span> `:""}${C(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${d("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${d(It(t.pendingAttachment.media_type),12)}
                          <span>${Ze(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${d("close",13)}
                        <span>Quitar</span>
                      </button>
                    </div>
                  `:""}

                  <!-- Barra Flotante de Vista Previa Open Graph en el Compositor (Estilo WhatsApp) -->
                  <div id="composer-link-preview-box" class="composer-link-preview-box" style="display:none;"></div>

                  <!-- Popover Selector de Emoticones / Emojis y Stickers -->
                  <div id="chat-emoji-picker-popover" class="chat-emoji-picker-popover" style="display:none;" role="dialog" aria-label="Selector de emoticones y stickers">
                    <input type="file" id="chat-sticker-file-input" accept="image/webp,image/png,image/jpeg,image/gif" style="display:none;" />
                    <div class="chat-emoji-tabs" role="tablist">
                      <button type="button" class="chat-emoji-tab active" data-emoji-cat="freq" role="tab" aria-selected="true">Frecuentes</button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="faces" role="tab" aria-selected="false">Caras</button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="hands" role="tab" aria-selected="false">Gestos</button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="work" role="tab" aria-selected="false">Trabajo</button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="symbols" role="tab" aria-selected="false">S\xEDmbolos</button>
                      <button type="button" class="chat-emoji-tab" data-emoji-cat="stickers" role="tab" aria-selected="false">Stickers</button>
                    </div>
                    <div class="chat-emoji-grid" id="chat-emoji-grid"></div>
                    <div class="chat-sticker-panel" id="chat-sticker-panel" style="display:none;"></div>
                  </div>

                  ${(()=>{let I=(a?qe.get(a.id)||"bot":"human")==="bot",k=!n||I?"disabled":"",J=I?"Bot activo en este chat \u2014 cambie a Humano para escribir...":"Mensaje...";return`
                  <form id="chat-composer-form" class="chat-composer-form ${I?"is-bot-locked":""}">
                    <input
                      type="file"
                      id="chat-direct-file-input"
                      accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip"
                      style="display:none;"
                    />
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      id="btn-toggle-emoji-picker"
                      title="Insertar emotic\xF3n"
                      aria-label="Insertar emotic\xF3n"
                      aria-expanded="false"
                      aria-controls="chat-emoji-picker-popover"
                      style="height:42px;width:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0;"
                      ${k}
                    >
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                        <line x1="9" y1="9" x2="9.01" y2="9"></line>
                        <line x1="15" y1="9" x2="15.01" y2="9"></line>
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      id="btn-attach-media-file"
                      title="Adjuntar Foto, Video, Audio o Documento para enviar"
                      style="height:42px;width:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0;"
                      ${k}
                    >
                      ${d("paperclip",18)}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      id="btn-open-octuvia-rich"
                      title="Octuvia: Enviar Plantilla, Botones Interactivos, Ubicaci\xF3n o Contacto"
                      style="height:42px;width:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0;color:#6D28D9;font-weight:800;"
                      ${k}
                    >
                      \u26A1
                    </button>

                    <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                      Escribir mensaje para ${a.contact_name}
                    </label>
                    <textarea
                      id="chat-composer-input"
                      class="chat-composer-textarea"
                      rows="1"
                      placeholder="${J}"
                      ${k}
                    ></textarea>

                    <!-- Bot\xF3n de Acci\xF3n estilo WhatsApp: Micr\xF3fono cuando est\xE1 vac\xEDo / Enviar con \xEDcono cuando tiene texto -->
                    <button
                      type="submit"
                      class="chat-action-btn ${t.pendingAttachment?"is-send":"is-mic"}"
                      id="btn-chat-action"
                      title="${t.pendingAttachment?"Enviar mensaje":"Grabar nota de voz"}"
                      ${k}
                    >
                      <span class="chat-action-icon-send" style="display:${t.pendingAttachment?"inline-flex":"none"};">
                        ${d("send",17)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${d("mic",18)}
                      </span>
                    </button>
                  </form>`})()}
                </div>
              </div>

              ${t.sideDrawerTab==="notes"?`
                <!-- BACKDROP T\xC1CTIL M\xD3VIL Y PANEL BOTTOM SHEET: NOTAS APARTE -->
                <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
                <aside class="chat-side-drawer open" aria-label="Notas internas de la conversaci\xF3n">
                  <div class="chat-side-drawer-handle"></div>
                  <div class="chat-side-drawer-header">
                    <strong style="font-size:0.88rem;display:inline-flex;align-items:center;gap:0.4rem;">
                      ${d("stickyNote",15)}
                      <span>Notas Aparte del Cliente</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${d("close",13)}
                    </button>
                  </div>
                  <div class="chat-side-drawer-body">
                    <form id="form-add-conv-note" style="display:flex;flex-direction:column;gap:0.45rem;">
                      <textarea
                        id="new-conv-note-input"
                        class="form-control"
                        rows="3"
                        placeholder="Escriba una nota interna privada sobre este cliente o acuerdo..."
                        style="font-size:0.8rem;"
                        required
                      ></textarea>
                      <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-end;">
                        ${d("plus",13)}
                        <span>Guardar Nota</span>
                      </button>
                    </form>

                    <div style="display:flex;flex-direction:column;gap:0.6rem;margin-top:0.25rem;">
                      ${u.length>0?u.map(o=>`
                              <div class="note-card-item">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;font-size:0.69rem;color:var(--text-muted);">
                                  <strong>${o.author_name}</strong>
                                  <div style="display:inline-flex;align-items:center;gap:0.25rem;">
                                    <button type="button" class="btn btn-secondary btn-sm js-edit-conv-note" data-note-id="${o.id}" style="padding:0.1rem 0.3rem;" title="Editar nota">
                                      ${d("edit",11)}
                                    </button>
                                    <button type="button" class="btn btn-danger btn-sm js-delete-conv-note" data-note-id="${o.id}" style="padding:0.1rem 0.3rem;" title="Eliminar nota">
                                      ${d("trash",11)}
                                    </button>
                                  </div>
                                </div>
                                <div style="font-size:0.8rem;color:var(--text-primary);white-space:pre-wrap;line-height:1.4;">${o.content}</div>
                              </div>
                            `).join(""):'<p style="font-size:0.78rem;color:var(--text-muted);text-align:center;padding:1rem 0;">A\xFAn no hay notas internas para este chat.</p>'}
                    </div>
                  </div>
                </aside>
              `:t.sideDrawerTab==="tags"?`
                <!-- BACKDROP T\xC1CTIL M\xD3VIL Y PANEL BOTTOM SHEET: ETIQUETAS Y ASIGNACI\xD3N -->
                <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
                <aside class="chat-side-drawer open" aria-label="Etiquetas del chat y usuario">
                  <div class="chat-side-drawer-handle"></div>
                  <div class="chat-side-drawer-header">
                    <strong style="font-size:0.88rem;display:inline-flex;align-items:center;gap:0.4rem;">
                      ${d("tag",15)}
                      <span>Etiquetas y Asignaci\xF3n</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${d("close",13)}
                    </button>
                  </div>
                  <div class="chat-side-drawer-body">
                    <div>
                      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.45rem;">
                        <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);">
                          Etiquetas de este Chat
                        </span>
                        <button type="button" class="btn btn-secondary btn-sm" id="btn-drawer-open-tag-crud" style="padding:0.15rem 0.45rem;font-size:0.7rem;">
                          ${d("plus",11)}
                          <span>Crear / Editar</span>
                        </button>
                      </div>
                      <p style="font-size:0.74rem;color:var(--text-muted);margin-bottom:0.55rem;">
                        Toque una etiqueta para asignarla o quitarla de <strong>${a.contact_name}</strong>:
                      </p>
                      <div style="display:flex;flex-wrap:wrap;gap:0.38rem;">
                        ${t.tags.map(o=>{let I=p.some(k=>k.toLowerCase()===o.name.toLowerCase());return Fe(o.name,t.tags,`interactive ${I?"active-filter":""} js-toggle-conv-tag`,`data-tag-name="${o.name}" role="button" tabindex="0"`)}).join("")}
                      </div>
                    </div>

                    <div style="padding-top:0.75rem;border-top:1px dashed var(--widget-border);">
                      <label class="form-label" for="conv-assigned-user-select" style="font-size:0.74rem;text-transform:uppercase;color:var(--text-muted);">
                        Usuario / Agente Responsable del Chat
                      </label>
                      <select id="conv-assigned-user-select" class="form-select" style="margin-top:0.35rem;font-size:0.8rem;padding:0.4rem 0.6rem;">
                        <option value="">\u2014 Sin agente asignado \u2014</option>
                        ${t.users.map(o=>`<option value="${o.id}" ${a.assigned_user_id===o.id?"selected":""}>${o.full_name} (${o.role_name||"Agente"})</option>`).join("")}
                      </select>
                    </div>

                    <div style="padding-top:0.75rem;border-top:1px dashed var(--widget-border);">
                      <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);display:block;margin-bottom:0.45rem;">
                        Etiquetas por Usuario del Equipo
                      </span>
                      <div style="display:flex;flex-direction:column;gap:0.65rem;">
                        ${t.users.map(o=>{let I=He(o.tags_json);return`
                              <div style="padding:0.55rem 0.65rem;border-radius:0.65rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.35rem;">
                                  <strong style="font-size:0.78rem;">${o.full_name}</strong>
                                  <button type="button" class="btn btn-secondary btn-sm js-manage-user-tags" data-user-id="${o.id}" style="padding:0.1rem 0.4rem;font-size:0.68rem;">
                                    ${d("tag",10)}
                                    <span>Asignar</span>
                                  </button>
                                </div>
                                <div style="display:flex;flex-wrap:wrap;gap:0.25rem;">
                                  ${I.length>0?I.map(k=>Fe(k,t.tags)).join(""):'<span style="font-size:0.7rem;color:var(--text-muted);">Sin etiquetas</span>'}
                                </div>
                              </div>
                            `}).join("")}
                      </div>
                    </div>
                  </div>
                </aside>
              `:t.sideDrawerTab==="customer"?(()=>{let o=kt(a),I=k=>typeof window.formatCurrency=="function"?window.formatCurrency(k):`S/ ${Number(k||0).toFixed(2)}`;return`
                <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
                <aside class="chat-side-drawer open" aria-label="Informaci\xF3n del cliente registrado">
                  <div class="chat-side-drawer-handle"></div>
                  <div class="chat-side-drawer-header">
                    <strong style="font-size:0.88rem;display:inline-flex;align-items:center;gap:0.4rem;">
                      ${d("user",15)}
                      <span>Ficha del Cliente</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${d("close",13)}
                    </button>
                  </div>
                  <div class="chat-side-drawer-body" style="gap:0.75rem;">
                    ${o?`
                      <div style="padding:0.75rem;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-secondary);display:flex;flex-direction:column;gap:0.35rem;">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
                          <strong style="font-size:0.9rem;">${C(o.fullName)}</strong>
                          <span style="font-size:0.68rem;font-weight:700;padding:0.12rem 0.45rem;border-radius:999px;background:${o.status==="suspended"?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${o.status==="suspended"?"#ef4444":"#10b981"};">
                            ${o.status==="suspended"?"Suspendido":o.status==="pending_installation"?"Pendiente":"Activo"}
                          </span>
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-muted);font-variant-numeric:tabular-nums;">
                          ${C(o.customerCode||"CLI")} \xB7 DNI/RUC: ${C(o.identification||"--")}
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-muted);">
                          Tel: ${C(o.phone||"--")}${o.email?`<br>Correo: ${C(o.email)}`:""}
                        </div>
                      </div>

                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                        <div style="padding:0.6rem;border-radius:10px;border:1px solid var(--border-color);">
                          <div style="font-size:0.68rem;color:var(--text-muted);">Saldo pendiente</div>
                          <div style="font-size:0.88rem;font-weight:700;font-variant-numeric:tabular-nums;color:${Number(o.balance||0)>0?"#f59e0b":"var(--text-primary)"};">${I(o.balance||0)}</div>
                        </div>
                        <div style="padding:0.6rem;border-radius:10px;border:1px solid var(--border-color);">
                          <div style="font-size:0.68rem;color:var(--text-muted);">Plan contratado</div>
                          <div style="font-size:0.8rem;font-weight:700;">${C(o.serviceName||o.planName||"Est\xE1ndar")}</div>
                        </div>
                      </div>

                      <div style="padding:0.75rem;border-radius:10px;border:1px solid var(--border-color);font-size:0.75rem;display:flex;flex-direction:column;gap:0.4rem;">
                        <div><span style="color:var(--text-muted);">Velocidad:</span> <strong>${C(o.serviceSpeed||"--")}</strong></div>
                        <div><span style="color:var(--text-muted);">Tarifa mensual:</span> <strong>${o.servicePrice?I(o.servicePrice):"--"}</strong></div>
                        <div><span style="color:var(--text-muted);">D\xEDa de corte:</span> <strong>D\xEDa ${o.billingDay||1}</strong> \xB7 <span style="text-transform:capitalize;">${C(o.invoiceType||"Boleta")}</span></div>
                        <div><span style="color:var(--text-muted);">IP asignada:</span> <strong style="font-variant-numeric:tabular-nums;">${C(o.assignedIp||"Din\xE1mica")}</strong></div>
                        <div><span style="color:var(--text-muted);">Caja NAP / Puerto:</span> <strong>${C(o.napCode||"Sin asignar")}</strong></div>
                        ${o.equipmentSerial?`<div><span style="color:var(--text-muted);">Equipo ONT/Router:</span> <strong>${C(o.equipmentSerial)}</strong></div>`:""}
                        <div><span style="color:var(--text-muted);">Direcci\xF3n:</span> <span>${C(o.address||"--")}</span></div>
                        ${o.notes?`<div><span style="color:var(--text-muted);">Notas t\xE9cnicas:</span> <span>${C(o.notes)}</span></div>`:""}
                      </div>

                      <div style="display:flex;flex-direction:column;gap:0.45rem;">
                        <button type="button" class="btn btn-primary btn-sm" id="btn-drawer-open-customer-360" data-customer-id="${o.id}" style="width:100%;justify-content:center;">
                          Abrir Ficha 360\xB0 Completa
                        </button>
                      </div>
                    `:`
                      <div style="padding:1.25rem 0.75rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
                        <div style="font-size:0.84rem;font-weight:600;">Contacto no registrado en Clientes</div>
                        <p style="font-size:0.74rem;color:var(--text-muted);line-height:1.45;margin:0;">
                          Registra a este contacto para vincular su plan de internet, saldo, mapa FTTH y \xF3rdenes t\xE9cnicas directamente en el chat.
                        </p>
                        <button type="button" class="btn btn-primary btn-sm" id="btn-chat-register-customer" style="margin-top:0.25rem;">
                          Registrar como cliente
                        </button>
                      </div>
                    `}
                  </div>
                </aside>
              `})():""}
            </div>
          `:`
              <div class="inbox-welcome-screen">
                <div class="inbox-welcome-illustration">
                  <div class="inbox-welcome-icon-circle">
                    ${t.channelFilter==="facebook"?d("facebook",44):t.channelFilter==="instagram"?d("instagram",44):t.channelFilter==="tiktok"?d("tiktok",44):d("messageSquare",44)}
                  </div>
                  <div class="inbox-welcome-badge">
                    ${d("check",14)}
                  </div>
                </div>

                <h2 class="inbox-welcome-title">
                  ${t.channelFilter==="facebook"?"Bandeja de Facebook Messenger":t.channelFilter==="instagram"?"Bandeja de Instagram Direct":t.channelFilter==="tiktok"?"Bandeja de TikTok Business":t.channelFilter==="whatsapp"?"Bandeja de WhatsApp":"Empieza tu chat ahora"}
                </h2>
                <p class="inbox-welcome-subtitle">
                  ${t.channelFilter==="facebook"?`Atiende los mensajes y comentarios de ${i.fb_page_name||"tu Fan Page comercial"} en tiempo real.`:t.channelFilter==="instagram"?"Gestiona mensajes directos, menciones y respuestas de historias de Instagram.":t.channelFilter==="tiktok"?"Gestiona prospectos de TikTok Ads y mensajes directos comerciales.":"Env\xEDa y recibe mensajes omnicanal sin mantener tu tel\xE9fono conectado. Selecciona una conversaci\xF3n de la lista o inicia una nueva."}
                </p>

                <div class="inbox-welcome-actions">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${d("plus",15)}
                    <span>A\xF1adir contacto / Iniciar chat</span>
                  </button>
                  ${t.channelFilter==="instagram"?`
                    <button type="button" class="btn btn-secondary js-opt-sync-ig">
                      ${d("instagram",15)}
                      <span>Sincronizar Instagram</span>
                    </button>
                    `:t.channelFilter==="facebook"?`
                    <button type="button" class="btn btn-secondary js-opt-sync-fb">
                      ${d("facebook",15)}
                      <span>Sincronizar Facebook</span>
                    </button>
                    `:t.channelFilter==="whatsapp"?`
                    <button type="button" class="btn btn-secondary js-opt-sync-wa">
                      ${d("whatsapp",15)}
                      <span>Sincronizar WhatsApp</span>
                    </button>
                    `:`
                    <button type="button" class="btn btn-secondary js-opt-sync-all">
                      ${d("refresh",15)}
                      <span>Sincronizar Todas las Redes</span>
                    </button>
                    `}
                  <button type="button" class="btn btn-secondary js-opt-broadcast">
                    ${d("megaphone",15)}
                    <span>Enviar Mensaje Masivo</span>
                  </button>
                </div>

                <div class="inbox-welcome-security-note">
                  ${d("lock",13)}
                  <span>Tus mensajes personales y de clientes est\xE1n protegidos con cifrado y trazabilidad oficial.</span>
                </div>
              </div>
            `}
        </section>
      </div>

      <!-- Bot\xF3n Flotante para M\xF3vil (FAB de Opciones de Bandeja) -->
      <button type="button" class="inbox-mobile-fab" id="btn-inbox-mobile-fab" aria-label="Opciones de Bandeja" title="Opciones de Bandeja">
        ${d("sliders",22)}
      </button>

      <!-- Bottom Sheet de Opciones para M\xF3vil -->
      <div class="inbox-mobile-sheet-overlay" id="inbox-mobile-sheet-overlay" style="display:none;">
        <div class="inbox-mobile-sheet">
          <div class="inbox-mobile-sheet-handle"></div>
          <div class="inbox-mobile-sheet-title">
            <strong style="font-size:0.95rem;">Opciones de Bandeja</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-close-mobile-sheet" style="padding:0.2rem 0.45rem;">
              ${d("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${d("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${d("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${d("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${d("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${d("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${d("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${d("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${d("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function We(t){let{sub:e,apiFetch:n,refreshInbox:i,editingItem:s,onSelect:a}=t,l=document.getElementById("global-form-dialog");if(!l)return;let u=s?.media_url||"",p=s?.media_filename||"",y=s?.media_mimetype||"";(()=>{let T=l.querySelector("#qr-media-type")?.value||s?.media_type||"none";l.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${d("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${d("close",16)}
          </button>
        </div>

        <!-- Formulario para Crear o Editar Respuesta R\xE1pida -->
        <form id="quick-reply-crud-form" style="padding:1rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.15rem;display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:0.88rem;">
              ${s?`Editando comando /${s.shortcut}`:"Nueva Respuesta Autom\xE1tica (/)"}
            </strong>
            ${s?'<button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit-qr">Cancelar edici\xF3n</button>':""}
          </div>

          <div class="config-grid-3">
            <div class="form-group">
              <label class="form-label" for="qr-shortcut">Comando (sin /) *</label>
              <input type="text" id="qr-shortcut" class="form-control" placeholder="ej. catalogo" value="${s?.shortcut||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-title">T\xEDtulo descriptivo *</label>
              <input type="text" id="qr-title" class="form-control" placeholder="ej. Cat\xE1logo PDF 2026" value="${s?.title||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-media-type">Tipo de Adjunto a Enviar</label>
              <select id="qr-media-type" class="form-select">
                <option value="none" ${T==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${T==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${T==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${T==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${T==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${T==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${Ze(T)} (se enviar\xE1 por WhatsApp)</label>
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
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${s?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${d("save",14)}
              <span>${s?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(o=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${o.shortcut}</span>
                    <strong style="font-size:0.85rem;">${o.title}</strong>
                    ${o.media_type&&o.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${d(It(o.media_type),11)}
                            <span>${Ze(o.media_type)}: ${o.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${o.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${o.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${d("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${o.id}">
                    ${d("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${o.id}" data-shortcut="${o.shortcut}">
                    ${d("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,l.querySelectorAll(".js-modal-use-qr").forEach(o=>{o.addEventListener("click",()=>{let I=Number(o.getAttribute("data-id")),k=e.quickReplies.find(J=>J.id===I);k&&a&&(a(k),l.close())})}),l.querySelector("#close-qr-manager")?.addEventListener("click",()=>l.close()),l.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{We({sub:e,apiFetch:n,refreshInbox:i,onSelect:a})});let E=l.querySelector("#qr-media-type"),$=l.querySelector("#qr-media-upload-row");E?.addEventListener("change",()=>{$&&($.style.display=E.value==="none"?"none":"flex")});let B=l.querySelector("#qr-media-file");B?.addEventListener("change",async()=>{let o=B.files?.[0];if(!o)return;u=await ut(o),p=o.name,y=o.type||"application/octet-stream";let I=l.querySelector("#qr-media-status-badge");I&&(I.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${p}</span>`)}),l.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async o=>{o.preventDefault();let I=l.querySelector("#qr-shortcut").value.trim(),k=l.querySelector("#qr-title").value.trim(),J=l.querySelector("#qr-body").value.trim(),z=l.querySelector("#qr-media-type").value;if(z!=="none"&&!u){S("Suba un archivo multimedia",`Seleccione un archivo de ${Ze(z)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let A={shortcut:I,title:k,body:J,media_type:z,media_url:z==="none"?"":u,media_filename:z==="none"?"":p,media_mimetype:z==="none"?"":y};s?(await n(`/api/inbox/quick-replies/${s.id}`,{method:"PUT",body:JSON.stringify(A)}),S("Respuesta actualizada",`El comando /${I} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(A)}),S("Respuesta creada",`El comando /${I} ya est\xE1 disponible con /.`,"success")),await i(),We({sub:e,apiFetch:n,refreshInbox:i})}catch(A){S("Error guardando respuesta",A.message,"danger")}}),l.querySelectorAll(".js-modal-edit-qr").forEach(o=>{o.addEventListener("click",()=>{let I=Number(o.getAttribute("data-id")),k=e.quickReplies.find(J=>J.id===I);k&&We({sub:e,apiFetch:n,refreshInbox:i,editingItem:k})})}),l.querySelectorAll(".js-modal-delete-qr").forEach(o=>{o.addEventListener("click",async()=>{let I=Number(o.getAttribute("data-id")),k=o.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${I}`,{method:"DELETE"}),S("Respuesta eliminada",`Se elimin\xF3 /${k}.`,"info"),await i(),We({sub:e,apiFetch:n,refreshInbox:i})}catch(J){S("Error al eliminar",J.message,"danger")}})})})(),l.open||l.showModal()}function et(t){let{sub:e,apiFetch:n,refreshInbox:i,editingTag:s}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${d("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${d("close",16)}
        </button>
      </div>

      <form id="tag-crud-form" style="padding:0.95rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.1rem;display:flex;flex-wrap:wrap;align-items:flex-end;gap:0.75rem;">
        <div class="form-group" style="flex:1;min-width:180px;">
          <label class="form-label" for="tag-crud-name">Nombre de la Etiqueta *</label>
          <input type="text" id="tag-crud-name" class="form-control" placeholder="Ej. Cliente Mayorista" value="${s?.name||""}" required />
        </div>
        <div class="form-group" style="width:130px;">
          <label class="form-label" for="tag-crud-color">Color del Punto</label>
          <div class="color-picker-row" style="padding:0.25rem 0.5rem;">
            <input type="color" id="tag-crud-color" value="${s?.color||"#10b981"}" style="width:28px;height:28px;" />
            <input type="text" id="tag-crud-color-txt" value="${s?.color||"#10b981"}" readonly style="font-size:0.78rem;" />
          </div>
        </div>
        <div class="form-group" style="width:140px;">
          <label class="form-label" for="tag-crud-scope">\xC1mbito</label>
          <select id="tag-crud-scope" class="form-select">
            <option value="both" ${s?.scope==="both"?"selected":""}>Chats y Usuarios</option>
            <option value="chat" ${s?.scope==="chat"?"selected":""}>Solo Chats</option>
            <option value="user" ${s?.scope==="user"?"selected":""}>Solo Usuarios</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="height:38px;">
          ${d("save",14)}
          <span>${s?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(p=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${Fe(p.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${p.scope==="chat"?"Chats":p.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${p.id}">
                  ${d("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${p.id}" data-name="${p.name}">
                  ${d("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let l=a.querySelector("#tag-crud-color"),u=a.querySelector("#tag-crud-color-txt");l?.addEventListener("input",()=>{u&&(u.value=l.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async p=>{p.preventDefault();let y=a.querySelector("#tag-crud-name").value.trim(),h=l?.value||"#6366f1",T=a.querySelector("#tag-crud-scope").value;try{s?(await n(`/api/inbox/tags/${s.id}`,{method:"PUT",body:JSON.stringify({name:y,color:h,scope:T})}),S("Etiqueta actualizada",`Se actualiz\xF3 "${y}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:y,color:h,scope:T})}),S("Etiqueta creada",`La etiqueta "${y}" est\xE1 lista para usarse.`,"success")),await i(),et({sub:e,apiFetch:n,refreshInbox:i})}catch(E){S("Error guardando etiqueta",E.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(p=>{p.addEventListener("click",()=>{let y=Number(p.getAttribute("data-id")),h=e.tags.find(T=>T.id===y);h&&et({sub:e,apiFetch:n,refreshInbox:i,editingTag:h})})}),a.querySelectorAll(".js-delete-tag-item").forEach(p=>{p.addEventListener("click",async()=>{let y=Number(p.getAttribute("data-id"));try{await n(`/api/inbox/tags/${y}`,{method:"DELETE"}),await i(),et({sub:e,apiFetch:n,refreshInbox:i})}catch(h){S("Error al eliminar etiqueta",h.message,"danger")}})}),a.open||a.showModal()}function nn(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Ot(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${d("tiktok",18)}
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
            ${d("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${d("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${d("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function En(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var pt=null,mt=null,tt=null;function gt(){pt!==null&&(window.clearInterval(pt),pt=null),mt!==null&&(window.clearInterval(mt),mt=null),tt!==null&&(tt.close(),tt=null)}var Je=new Map,Ge=0;function an(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(880,n),s.gain.setValueAtTime(.2,n),s.gain.exponentialRampToValueAtTime(.001,n+.14),i.connect(s),s.connect(e.destination),i.start(n),i.stop(n+.14);let a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.setValueAtTime(1174.66,n+.1),l.gain.setValueAtTime(.25,n+.1),l.gain.exponentialRampToValueAtTime(.001,n+.35),a.connect(l),l.connect(e.destination),a.start(n+.1),a.stop(n+.35)}catch{}}function kn(t,e){if(an(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function $n(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${C(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${d("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${d("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${d("maximize",17)}
          </button>
        </div>
      </div>
    `:n=`
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${C(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${C(t.mediaTitle||"Archivo Adjunto")}</strong>
        <span class="lightbox-filetype">${t.mediaType.toUpperCase()}</span>
      </div>
      <div class="lightbox-actions-box">
        ${t.mediaType==="image"?`
          <button type="button" class="lightbox-btn" id="lightbox-zoom-in" title="Acercar (+)">
            ${d("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${d("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${C(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${d("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${d("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let i=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",i),e.addEventListener("click",s=>{(s.target===e||s.target.classList.contains("lightbox-content-body"))&&i()}),t.mediaType==="image"){let s=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{s=Math.min(3,s+.3),a&&(a.style.transform=`scale(${s})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{s=Math.max(.4,s-.3),a&&(a.style.transform=`scale(${s})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{s=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let s=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),l=e.querySelector(".js-theater-progress-fill"),u=e.querySelector(".js-theater-scrub"),p=e.querySelector(".js-theater-time"),y=e.querySelector(".js-theater-speed"),h=e.querySelector(".js-theater-mute"),T=e.querySelector(".js-theater-fullscreen");if(s){let E=z=>{if(isNaN(z)||!isFinite(z))return"0:00";let A=Math.floor(z/60),q=Math.floor(z%60);return`${A}:${q<10?"0":""}${q}`},$=()=>{if(p&&(p.textContent=`${E(s.currentTime)} / ${E(s.duration||0)}`),l&&s.duration){let z=Math.min(100,s.currentTime/s.duration*100);l.style.width=`${z}%`}};s.addEventListener("timeupdate",$),s.addEventListener("loadedmetadata",$);let B=()=>{s.paused?(s.play().catch(()=>{}),a&&(a.innerHTML=d("pause",18))):(s.pause(),a&&(a.innerHTML=d("play",18)))};if(a?.addEventListener("click",B),s.addEventListener("click",B),s.addEventListener("ended",()=>{a&&(a.innerHTML=d("play",18))}),u){let z=A=>{let q=u.getBoundingClientRect(),j=Math.max(0,Math.min(q.width,A.clientX-q.left))/q.width;s.duration&&(s.currentTime=j*s.duration,$())};u.addEventListener("click",z)}let o=[1,1.25,1.5,2],I=0;y?.addEventListener("click",()=>{I=(I+1)%o.length;let z=o[I];s.playbackRate=z,y&&(y.textContent=`${z}x`)}),h?.addEventListener("click",()=>{s.muted=!s.muted,h&&(h.innerHTML=s.muted?d("volumeX",17):d("volume2",17))}),T?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let k=z=>{z.key===" "||z.code==="Space"?(z.preventDefault(),B()):z.key==="ArrowRight"?s.currentTime=Math.min(s.duration||0,s.currentTime+5):z.key==="ArrowLeft"?s.currentTime=Math.max(0,s.currentTime-5):z.key==="m"||z.key==="M"?(s.muted=!s.muted,h&&(h.innerHTML=s.muted?d("volumeX",17):d("volume2",17))):(z.key==="f"||z.key==="F")&&T?.click()};window.addEventListener("keydown",k),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",k)})}}}function Tn(t,e){t.querySelectorAll(".chat-msg-row").forEach(i=>{let s=0,a=0,l=!1,u=0,p=i.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");p&&(i.addEventListener("touchstart",y=>{y.touches.length===1&&(s=y.touches[0].clientX,a=y.touches[0].clientY,l=!1,u=0,p.style.transition="none")},{passive:!0}),i.addEventListener("touchmove",y=>{if(y.touches.length!==1)return;let h=y.touches[0].clientX-s,T=y.touches[0].clientY-a;if(!l&&Math.abs(h)>10&&Math.abs(h)>Math.abs(T)*1.2&&(l=!0),l){let E=Math.sign(h)*Math.min(80,Math.pow(Math.abs(h),.85)*2.2);u=h,p.style.transform=`translateX(${E}px)`,i.classList.toggle("swipe-active",Math.abs(E)>35)}},{passive:!0}),i.addEventListener("touchend",()=>{if(l&&(p.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",p.style.transform="translateX(0)",i.classList.remove("swipe-active"),Math.abs(u)>55)){let y=Number(i.getAttribute("data-id")||0),h=i.getAttribute("data-sender")||"Mensaje",T=i.getAttribute("data-body")||"",E=i.getAttribute("data-media-type")||"none",$=i.getAttribute("data-media-url")||"";y&&(navigator.vibrate&&navigator.vibrate(35),e({id:y,sender:h,body:T,media_type:E,media_url:$}))}},{passive:!0}))})}function Jt(t){let{messageId:e,body:n,mediaType:i,mediaUrl:s,mediaFilename:a,sub:l,apiFetch:u,refreshInbox:p}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let y=new Set,h="",T=document.createElement("div");T.id="crm-forward-modal-overlay",T.className="system-confirm-overlay";let E="";i==="image"&&s?E=`
      <img src="${s}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${d("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${C(n||"Foto de WhatsApp")}</span>
      </div>
    `:i==="video"?E=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${d("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${d("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${C(n||"Video")}</span>
      </div>
    `:i==="audio"?E=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${d("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:i==="document"?E=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${d("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${C(a||"Archivo adjunto")}</span>
      </div>
    `:E=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${C(n)}
      </div>
    `,T.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${d("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${d("close",15)}
        </button>
      </div>

      <div class="forward-modal-preview">
        ${E}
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
            ${d("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${d("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(T);let $=T.querySelector("#forward-contacts-container"),B=T.querySelector("#forward-search-input"),o=T.querySelector("#btn-confirm-forward"),I=T.querySelector("#forward-confirm-text"),k=T.querySelector("#forward-selected-count"),J=()=>{let q=h.toLowerCase().trim(),M=l.conversations.filter(j=>q?j.contact_name.toLowerCase().includes(q)||j.contact_handle.toLowerCase().includes(q):!0);if(M.length===0){$.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}$.innerHTML=M.map(j=>{let ee=y.has(j.id),W=j.contact_name?j.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${ee?"is-selected":""}" data-conv-id="${j.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${ee?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${W}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${C(j.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${C(j.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${j.channel}
            </span>
          </div>
        `}).join(""),$.querySelectorAll(".forward-contact-item").forEach(j=>{j.addEventListener("click",()=>{let ee=Number(j.getAttribute("data-conv-id"));ee&&(y.has(ee)?y.delete(ee):y.add(ee),z(),J())})})},z=()=>{let q=y.size;k.textContent=`${q} chat${q===1?"":"s"} seleccionado${q===1?"":"s"}`,q===0?(o.disabled=!0,I.textContent="Reenviar"):q===1?(o.disabled=!1,I.textContent="Reenviar a 1 chat"):(o.disabled=!1,I.textContent=`Reenviar a ${q} chats`)};B?.addEventListener("input",()=>{h=B.value,J()});let A=()=>T.remove();T.querySelector("#btn-close-forward-modal")?.addEventListener("click",A),T.querySelector("#btn-cancel-forward")?.addEventListener("click",A),T.addEventListener("click",q=>{q.target===T&&A()}),o.addEventListener("click",async()=>{if(y.size!==0){o.disabled=!0,o.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await u(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(y)})}),S("Mensaje reenviado",`El mensaje fue reenviado a ${y.size} chat(s) con \xE9xito.`,"success"),A(),await p()}catch(q){S("Error al reenviar",q.message||"No se pudo reenviar el mensaje","danger"),o.disabled=!1,z()}}}),J(),setTimeout(()=>B?.focus(),80)}function Sn(t){let{sub:e,apiFetch:n,refreshInbox:i}=t;document.getElementById("inbox-new-contact-modal")?.remove();let s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${d("messageSquare",20)}</span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${d("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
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
            ${d("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let a=p=>{p.key==="Escape"&&(p.stopPropagation(),l())};window.addEventListener("keydown",a);let l=()=>{window.removeEventListener("keydown",a),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",l),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",l),s.addEventListener("click",p=>{p.target===s&&l()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async p=>{p.preventDefault();let y=s.querySelector("#new-contact-name"),h=s.querySelector("#new-contact-phone"),T=s.querySelector("#btn-submit-new-contact"),E=y.value.trim(),$=h.value.trim();if(!(!E||!$))try{T.disabled=!0,T.textContent="Iniciando chat...";let B=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:E,contact_handle:$,channel:"whatsapp"})});l(),e.selectedConversationId=B.id,await i(),S("Chat Abierto",`Conversaci\xF3n lista con ${E}.`,"success")}catch(B){T.disabled=!1,T.textContent="Comenzar Chat",S("Error al iniciar chat",B.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var O=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function Qe(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function on(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=O.audio,i=!n.paused&&!n.ended,s=n.duration||0,a=n.currentTime||0,l=s>0?a/s*100:0;if(O.currentMessageId){let p=document.querySelector(`.chat-msg-row[data-id="${O.currentMessageId}"] .wa-audio-bubble`);if(p){let y=p.querySelector(".js-wa-audio-toggle"),h=p.querySelector(".js-wa-audio-fill"),T=p.querySelector(".js-wa-audio-time"),E=p.querySelector(".js-wa-audio-speed");y&&(y.innerHTML=i?d("pause",16):d("play",16)),h&&(h.style.width=`${l}%`),T&&(T.textContent=i||a>0?Qe(a):Qe(s)),E&&(E.textContent=`${O.playbackRate}x`),i?p.classList.add("playing"):p.classList.remove("playing")}}let u=document.getElementById("nexus-floating-audio-bar");if(u){let y=window.__nexusCurrentSubState?.selectedConversationId!==O.conversationId,h=O.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${O.currentMessageId}"]`):!1;if(!!O.currentSrc&&(y||!h)){u.style.display="flex";let E=u.querySelector(".js-floating-audio-toggle"),$=u.querySelector(".js-floating-audio-sender"),B=u.querySelector(".js-floating-audio-fill"),o=u.querySelector(".js-floating-audio-time"),I=u.querySelector(".js-floating-audio-speed");E&&(E.innerHTML=i?d("pause",18):d("play",18)),$&&($.innerHTML=`${d("mic",13)} <span>${C(O.senderName||"Nota de voz")}</span>`),B&&(B.style.width=`${l}%`),o&&(o.textContent=`${Qe(a)} / ${Qe(s)}`),I&&(I.textContent=`${O.playbackRate}x`)}else u.style.display="none"}},e=O.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),O.currentSrc=null,O.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function Mn(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,on();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${d("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${d("mic",13)} <span>Nota de voz</span>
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
        ${d("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let i=O.audio;i.paused?i.play().catch(()=>{}):i.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let i=e?.querySelector(".js-floating-audio-track");if(!i)return;let s=i.getBoundingClientRect(),a=n.clientX-s.left,l=Math.max(0,Math.min(1,a/s.width));O.audio.duration&&(O.audio.currentTime=l*O.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),O.playbackRate===1?O.playbackRate=1.5:O.playbackRate===1.5?O.playbackRate=2:O.playbackRate=1,O.audio.playbackRate=O.playbackRate;let i=e?.querySelector(".js-floating-audio-speed");i&&(i.textContent=`${O.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),O.audio.pause(),O.currentSrc=null,O.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let i=window.__nexusCurrentSubState,s=window.__nexusCurrentRerender;O.conversationId&&i&&s&&i.selectedConversationId!==O.conversationId&&(i.selectedConversationId=O.conversationId,s())}))}function Ln(t=document,e){on(),t.querySelectorAll(".wa-audio-bubble").forEach(i=>{let s=i.closest(".chat-msg-row"),a=s?Number(s.getAttribute("data-id")):0,l=s?.getAttribute("data-sender")||"Nota de voz",u=i.getAttribute("data-audio-src")||s?.getAttribute("data-media-url")||"",p=i.querySelector(".js-wa-audio-toggle"),y=i.querySelector(".js-wa-audio-fill"),h=i.querySelector(".js-wa-audio-track"),T=i.querySelector(".js-wa-audio-time"),E=i.querySelector(".js-wa-audio-speed");if(!(!p||!u)){if(O.currentMessageId===a&&O.currentSrc===u){let $=O.audio,B=!$.paused&&!$.ended;p.innerHTML=B?d("pause",16):d("play",16),B&&i.classList.add("playing");let o=$.duration||0,I=$.currentTime||0,k=o>0?I/o*100:0;y&&(y.style.width=`${k}%`),T&&(T.textContent=B||I>0?Qe(I):Qe(o)),E&&(E.textContent=`${O.playbackRate}x`)}p.addEventListener("click",$=>{$.stopPropagation();let B=O.audio;O.currentSrc===u?B.paused?B.play().catch(()=>{}):B.pause():(B.pause(),O.currentSrc=u,O.currentMessageId=a,O.conversationId=e?.selectedConversationId||null,O.senderName=l,B.src=u,B.playbackRate=O.playbackRate,B.play().catch(()=>{}))}),h?.addEventListener("click",$=>{$.stopPropagation();let B=O.audio;O.currentSrc!==u&&(B.pause(),O.currentSrc=u,O.currentMessageId=a,O.conversationId=e?.selectedConversationId||null,O.senderName=l,B.src=u,B.playbackRate=O.playbackRate);let o=h.getBoundingClientRect(),I=$.clientX-o.left,k=Math.max(0,Math.min(1,I/o.width));B.duration&&(B.currentTime=k*B.duration),B.paused&&B.play().catch(()=>{})}),E?.addEventListener("click",$=>{$.stopPropagation(),O.playbackRate===1?O.playbackRate=1.5:O.playbackRate===1.5?O.playbackRate=2:O.playbackRate=1,O.audio.playbackRate=O.playbackRate,E.textContent=`${O.playbackRate}x`})}})}function Cn(t){let{messageId:e,currentBody:n,apiFetch:i,refreshInbox:s}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${d("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${d("close",15)}
        </button>
      </div>

      <form id="form-edit-message" style="display:flex;flex-direction:column;gap:0.95rem;">
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="edit-message-text" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Contenido del Mensaje</label>
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${C(n)}</textarea>
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);">Al guardar, el mensaje mostrar\xE1 el distintivo "(editado)" junto a la hora.</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-edit">
            ${d("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);let l=a.querySelector("#edit-message-text");setTimeout(()=>{l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))},60);let u=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",u),a.querySelector("#btn-cancel-edit")?.addEventListener("click",u),a.addEventListener("click",y=>{y.target===a&&u()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async y=>{y.preventDefault();let h=l.value.trim();if(!h)return;let T=a.querySelector("#btn-submit-edit");T.disabled=!0,T.textContent="Guardando...";try{await i(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:h})}),u(),await s(),S("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(E){T.disabled=!1,T.textContent="Guardar Cambios",S("Error al editar",E.message||"No se pudo editar el mensaje","danger")}})}function In(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${C(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let i=Math.max(0,Math.min(100,Math.round(n))),s=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");s&&(s.style.width=`${i}%`),a&&(a.textContent=`${i}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function jn(t,e,n){return new Promise((i,s)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let l=localStorage.getItem("turbonetwork_session"),u=l?JSON.parse(l)?.token:"";u&&a.setRequestHeader("Authorization",`Bearer ${u}`);let p=localStorage.getItem("turbonetwork_active_tenant")||"";p&&a.setRequestHeader("x-tenant-id",p)}catch{}a.upload.onprogress=l=>{l.lengthComputable&&n(l.loaded/l.total*100)},a.onload=()=>{let l={};try{l=a.responseText?JSON.parse(a.responseText):{}}catch{l={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?i(l):s(new Error(l.error||l.message||`Error HTTP ${a.status}`))},a.onerror=()=>s(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var we=null,Gt=!1,Qt=new WeakMap,Mt=!1,Ue="",Ne=null,Be=0,Xt=null;function _n(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.value=660,i.gain.setValueAtTime(1e-4,e.currentTime),i.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(i),i.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function sn(){document.getElementById("wa-conn-banner")?.remove()}function An(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${d("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${d("close",14)}</button>
  `}function Kt(t){if(!t)return;if(t==="connected"){Ne!==null&&(window.clearTimeout(Ne),Ne=null);let i=Mt&&Ue!==""&&Ue!=="connected";Mt=!0,Ue=t,sn(),i&&S("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=Ue==="connected"||Mt;if(Ue=t,!e)return;An(t),Ne!==null&&window.clearTimeout(Ne);let n=t==="awaiting_scan"||t==="disconnected";Ne=window.setTimeout(()=>{if(Ne=null,Ue!=="connected"){_n();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Ct(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(Be=0);let i=n>=260||Be>0;t.style.display=i?"inline-flex":"none";let s=t.querySelector(".chat-jump-bottom-count");s&&(s.textContent=Be>0?String(Be):"",s.style.display=Be>0?"inline-flex":"none")}function qn(){Gt||(Gt=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&we){t.stopPropagation();let u=n.getAttribute("data-id");if(!u)return;n.disabled=!0;try{await we.apiFetch(`/api/inbox/messages/${u}/retry`,{method:"POST"}),await we.refreshInbox()}catch(p){n.disabled=!1,S("No se pudo reintentar",p.message,"danger")}return}let i=e.closest(".js-retry-media");if(i){t.stopPropagation();let u=i.closest(".wa-media-failed"),p=u?Qt.get(u):void 0;if(u&&p){let y=`r=${Date.now()}`;u.innerHTML=p.replace(/(src=")([^"]+)(")/g,(h,T,E,$)=>`${T}${E}${E.includes("?")?"&":"?"}${y}${$}`),u.classList.remove("wa-media-failed"),u.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&we){t.stopPropagation(),we.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){sn();return}let s=e.closest(".js-react-msg");if(s){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),p=u?.getAttribute("data-for");u?.remove();let y=s.getAttribute("data-id")||"";if(p===y)return;let h=document.createElement("div");h.id="msg-reaction-popover",h.className="msg-reaction-popover",h.setAttribute("data-for",y),h.setAttribute("role","menu"),h.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map($=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${$}" aria-label="Reaccionar con ${$}">${$}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${d("close",13)}</button>`,document.body.appendChild(h);let T=s.getBoundingClientRect(),E=h.offsetWidth||260;h.style.top=`${Math.max(8,T.top-48)}px`,h.style.left=`${Math.min(window.innerWidth-E-8,Math.max(8,T.left-E/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&we){t.stopPropagation();let u=document.getElementById("msg-reaction-popover"),p=u?.getAttribute("data-for"),y=a.getAttribute("data-emoji")||"";if(u?.remove(),!p)return;try{await we.apiFetch(`/api/inbox/messages/${p}/reaction`,{method:"POST",body:JSON.stringify({emoji:y})}),await we.refreshInbox()}catch(h){S("No se pudo reaccionar",h.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let l=e.closest(".js-load-older");if(l&&we){t.stopPropagation();let u=document.getElementById("chat-messages-scroller"),p=u?.scrollHeight??0,y=u?.scrollTop??0;l.disabled=!0,we.sub.messageLimit=(we.sub.messageLimit||250)+250;try{await we.refreshInbox();let h=document.getElementById("chat-messages-scroller");h&&(h.scrollTop=h.scrollHeight-p+y)}catch(h){S("No se pudieron cargar mensajes anteriores",h.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let u=document.getElementById("chat-messages-scroller");u&&u.scrollTo({top:u.scrollHeight,behavior:"smooth"}),Be=0,Ct()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Qt.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Lt(!0))},!0))}function rn(t){let{sub:e,apiFetch:n,refreshInbox:i,goToConnectionsTab:s,rerender:a}=t;if(we={sub:e,apiFetch:n,refreshInbox:i,goToConnectionsTab:s},qn(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let r=String(e.connections.wa_qr_status);r!==Ue&&Kt(r)}Xt!==e.selectedConversationId&&(Be=0,Xt=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Ct,{passive:!0}),window.setTimeout(Ct,60);let u=[],p=-1,y=document.getElementById("chat-search-input"),h=document.getElementById("chat-search-count"),T=r=>{u.forEach(m=>m.classList.remove("chat-search-current"));let c=u[p];c&&(c.classList.add("chat-search-current"),r&&c.scrollIntoView({block:"center",behavior:"smooth"})),h&&(h.textContent=u.length>0?`${p+1} de ${u.length}`:y?.value.trim()?"Sin resultados":"")},E=r=>{document.querySelectorAll(".chat-search-hit").forEach(m=>m.classList.remove("chat-search-hit","chat-search-current")),u=[];let c=(e.messageSearch?.query||"").trim().toLowerCase();c&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(m=>{(m.textContent||"").toLowerCase().includes(c)&&(m.classList.add("chat-search-hit"),u.push(m))}),p=u.length>0?u.length-1:-1,T(r)},$=r=>{u.length!==0&&(p=(p+r+u.length)%u.length,T(!0))},B=document.getElementById("btn-toggle-conv-bot-mode");if(B){let r=Number(B.dataset.convId||0),c=r>0?qe.get(r):void 0;$t(c||"bot"),r>0&&n(`/api/bot/conversations/${r}/state`).then(m=>{let v=m?.state?.mode||"bot";qe.set(r,v),$t(v)}).catch(()=>{}),B.addEventListener("click",async()=>{if(!r)return;let v=(B.dataset.mode||"bot")==="bot"?"human":"bot";try{let f=(await n(`/api/bot/conversations/${r}/mode`,{method:"PUT",body:JSON.stringify({mode:v})}))?.state?.mode||v;qe.set(r,f),$t(f),S(f==="human"?"Atenci\xF3n Humana":"Bot Activo",f==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(b){S("Error",b.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Rt(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{wt()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let r=e.conversations.find(m=>m.id===e.activeConversationId);if(!r)return;let c=r.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${r.id}/status`,{method:"PATCH",body:JSON.stringify({status:c})}),r.conversation_status=c,S(c==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(m){S("Error",m.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let r=e.conversations.find(c=>c.id===e.activeConversationId);r&&Dt(r,async()=>{await i()})});let o=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let r=e.conversations.find(m=>m.id===e.activeConversationId);if(!r?.octuvia_conversation_id)return;let c=Date.now();c-o<8e3||(o=c,n(`/api/inbox/conversations/${r.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let r=!e.messageSearch?.open;e.messageSearch={open:r,query:r&&e.messageSearch?.query||""},a(),r&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>$(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>$(-1));let I=null;y?.addEventListener("input",()=>{e.messageSearch={open:!0,query:y.value},I!==null&&window.clearTimeout(I),I=window.setTimeout(()=>E(!0),180)}),y?.addEventListener("keydown",r=>{r.key==="Enter"?(r.preventDefault(),$(r.shiftKey?-1:1)):r.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&E(!1),gt(),En(),Mn({sub:e,rerender:a}),Ln(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Je.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(r=>{r.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let k=r=>{let c=document.getElementById("chat-composer-input"),m=document.getElementById("slash-command-popover");if(m&&(m.style.display="none"),r.media_type&&r.media_type!=="none"&&r.media_url){e.pendingAttachment={media_type:r.media_type,media_url:r.media_url,media_filename:r.media_filename||`${r.shortcut}`,media_mimetype:r.media_mimetype||"application/octet-stream"},a();let v=document.getElementById("chat-composer-input");v&&(v.value=r.body,v.focus())}else c&&(c.value=r.body,c.focus())},J=0,z=!1,A=null,q=async(r=!1)=>{if(z)return;if(!document.querySelector(".inbox-workspace-100vh")){gt();return}z=!0;let c=document.activeElement,m=c&&(c.id==="inbox-search-input"||c.id==="chat-composer-input"||c.id==="new-conv-note-input");try{let v=!1;try{let Z=await n("/api/inbox/sync-status"),F=!!e.waSync?.active;if(e.waSync=Z,Z.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Te,detail:Me,title:ve}=Zt(Z),Ee=document.getElementById("wa-sync-title"),ke=document.getElementById("wa-sync-detail"),Ae=document.getElementById("wa-sync-bar-fill");Ee&&(Ee.textContent=ve),ke&&(ke.textContent=Me),Ae&&(Ae.style.width=`${Te}%`)}if(!r&&Date.now()-J<2e3)return}else if(F){v=!0;let ne=document.getElementById("wa-sync-banner");ne&&ne.remove()}}catch{}J=Date.now();let b=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",f=await n(b);if(Ge===0)Ge=f.messages.reduce((Z,F)=>Math.max(Z,F.id),0);else{let Z=f.messages.filter(F=>F.id>Ge&&F.sender_type==="contact");if(Z.length>0){let F=Z[Z.length-1];Ge=f.messages.reduce((ne,Te)=>Math.max(ne,Te.id),0),kn(F.sender_name,F.body),S(`Mensaje de ${F.sender_name}`,F.body||"Nuevo archivo o nota de voz recibido.","info")}else Ge=Math.max(Ge,f.messages.reduce((F,ne)=>Math.max(F,ne.id),0))}let H=f.messages.length!==e.messages.length,Q=(f.messages[f.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),K=f.messages.some(Z=>{let F=e.messages.find(ne=>ne.id===Z.id);return F&&(F.delivery_status!==Z.delivery_status||JSON.stringify(F.reactions_json||[])!==JSON.stringify(Z.reactions_json||[]))}),ue=f.conversations.some(Z=>{let F=e.conversations.find(ne=>ne.id===Z.id);return F&&F.unread_count!==Z.unread_count});if(H||Q||K||ue||v||f.conversations.length!==e.conversations.length){let Z=document.activeElement?.id==="chat-composer-input",F=document.getElementById("chat-composer-input")?.value||"",ne=document.getElementById("chat-composer-input")?.selectionStart??F.length,Te=document.getElementById("chat-composer-input")?.selectionEnd??F.length,ve=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Ee=document.getElementById("chat-messages-scroller"),ke=Ee?.scrollTop??0,Ae=Ee?Ee.scrollHeight-Ee.scrollTop-Ee.clientHeight<90:!0,it=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",$e=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",ft=document.activeElement?.id==="chat-search-input",At=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ae&&e.selectedConversationId){let fe=new Set(e.messages.map(Oe=>Oe.id));Be+=f.messages.filter(Oe=>!fe.has(Oe.id)&&Oe.sender_type==="contact").length}e.conversations=f.conversations,e.messages=f.messages,e.selectedConversationId&&Je.set(e.selectedConversationId,f.messages),e.connections=f.connections,e.quickReplies=f.quickReplies||e.quickReplies,e.tags=f.tags||e.tags,e.notes=f.notes||e.notes,a();let qt=document.querySelector(".inbox-conversations-list");qt&&ve>0&&(qt.scrollTop=ve);let st=document.getElementById("chat-messages-scroller");if(st&&(Ae?st.scrollTop=st.scrollHeight:st.scrollTop=ke),it){let fe=document.getElementById("inbox-pc-dropdown-menu");fe&&(fe.style.display="flex")}if(ft){let fe=document.getElementById("chat-search-input");if(fe){fe.focus();try{fe.setSelectionRange(fe.value.length,fe.value.length)}catch{}}}if($e){let fe=document.getElementById("chat-emoji-picker-popover"),Oe=document.getElementById("btn-toggle-emoji-picker");if(fe){fe.style.display="flex",Oe&&Oe.setAttribute("aria-expanded","true");let Ht=fe.querySelector(`.chat-emoji-tab[data-emoji-cat="${At}"]`);Ht&&At!=="freq"&&Ht.click()}}let rt=document.getElementById("chat-composer-input");if(rt&&(F&&(rt.value=F),Z||m)){rt.focus();try{rt.setSelectionRange(ne,Te)}catch{}}}}catch{}finally{z=!1}};if(typeof EventSource<"u")try{tt=new EventSource("/api/inbox/events"),tt.addEventListener("inbox",r=>{try{let c=r.data?JSON.parse(r.data):null;if(c?.type==="connection_status"){Kt(String(c.status||""));let m=document.getElementById("inbox-wa-live-pill"),v=document.getElementById("inbox-wa-live-label");if(m&&v){let b=c.status==="connected"?"#10b981":"#f59e0b";m.style.setProperty("--tag-color",b),v.textContent=c.status==="connected"?"WhatsApp en vivo":c.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}A!==null&&window.clearTimeout(A),A=window.setTimeout(()=>{q(!0)},120)})}catch{}mt=window.setInterval(()=>{q(!1)},2500);let M=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",r=>{r.stopPropagation(),M&&(M.style.display=M.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{M&&(M.style.display="none")});let j=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{j&&(j.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{j&&(j.style.display="none")}),j?.addEventListener("click",r=>{r.target===j&&(j.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(r=>{r.addEventListener("click",async()=>{M&&(M.style.display="none"),j&&(j.style.display="none");try{let c=await n("/api/inbox/sync-whatsapp",{method:"POST"});await i(),S(c.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",c.message||`${c.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,c.synced?"success":"info")}catch(c){S("Error al sincronizar WhatsApp",c.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(r=>{r.addEventListener("click",async()=>{M&&(M.style.display="none"),j&&(j.style.display="none");try{let c=await n("/api/inbox/sync-instagram",{method:"POST"});await i(),S(c.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",c.message||(c.synced?`Se sincronizaron ${c.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),c.synced?"success":"info")}catch(c){S("Error al sincronizar Instagram",c.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(r=>{r.addEventListener("click",async()=>{M&&(M.style.display="none"),j&&(j.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await i(),S("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(c){S("Error al sincronizar redes",c.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(r=>{r.addEventListener("click",async()=>{M&&(M.style.display="none"),j&&(j.style.display="none");try{let c=await n("/api/inbox/sync-facebook",{method:"POST"});await i(),S("Facebook Sincronizado",`Se descargaron ${c.syncedConversations} chats y ${c.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(c){S("Error al sincronizar Facebook",c.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(r=>{r.addEventListener("click",()=>{s()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(r=>{r.addEventListener("click",()=>{M&&(M.style.display="none"),j&&(j.style.display="none"),We({sub:e,apiFetch:n,refreshInbox:i,onSelect:k})})}),document.querySelectorAll(".js-opt-tags").forEach(r=>{r.addEventListener("click",()=>{M&&(M.style.display="none"),j&&(j.style.display="none"),et({sub:e,apiFetch:n,refreshInbox:i})})});let ee=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await lt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&s();return}let c=document.getElementById("global-form-dialog");if(!c)return;c.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${d("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${d("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${d("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let m=()=>c.close();c.querySelector("#close-broadcast-modal")?.addEventListener("click",m),c.querySelector("#cancel-broadcast-modal")?.addEventListener("click",m),c.querySelector("#broadcast-modal-form")?.addEventListener("submit",async v=>{v.preventDefault();let b=c.querySelector("#broadcast-message-text").value.trim();try{let f=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:b})});m(),await i(),S("Difusi\xF3n enviada",`Mensaje masivo enviado a ${f.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(f){S("Error en difusi\xF3n masiva",f.message,"danger")}}),c.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(r=>{r.addEventListener("click",async()=>{M&&(M.style.display="none"),j&&(j.style.display="none"),await ee()})}),document.querySelectorAll(".js-filter-channel").forEach(r=>{r.addEventListener("click",()=>{e.channelFilter=r.getAttribute("data-channel")||"all",a()})}),document.querySelectorAll(".js-filter-tag").forEach(r=>{r.addEventListener("click",()=>{let c=r.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===c?"":c,a()})});let W=document.getElementById("inbox-search-input");W?.addEventListener("input",()=>{e.searchQuery=W.value,a();let r=document.getElementById("inbox-search-input");r&&(r.focus(),r.setSelectionRange(r.value.length,r.value.length))}),document.querySelectorAll(".js-select-conv").forEach(r=>{r.addEventListener("click",()=>{let c=Number(r.getAttribute("data-conv-id"));if(e.selectedConversationId===c)return;e.selectedConversationId=c,e.messageLimit=250,e.messageSearch={open:!1,query:""};let m=e.conversations.find(v=>v.id===c);m&&(m.unread_count=0),Je.has(c)?(e.messages=Je.get(c),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${c}/messages?limit=250`).then(v=>{let b=Je.get(c)?.length??-1;Je.set(c,v),e.selectedConversationId===c&&(v.length!==b||e.messages.length!==v.length)&&(e.messages=v,a())}).catch(()=>{}),n(`/api/inbox/conversations/${c}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="notes"?"none":"notes",a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="tags"?"none":"tags",a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="customer"?"none":"customer",Yt(!0).then(()=>a())}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",a()});let pe=r=>{r&&r.addEventListener("click",()=>{let c=Number(r.dataset.customerId||0);c&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(c)})};pe(document.getElementById("btn-chat-open-customer-360")),pe(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let r=e.conversations.find(c=>c.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:r?.contact_name||"",phone:r?.contact_phone||r?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:i})});let oe=e.conversations.find(r=>r.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(r=>{r.addEventListener("click",async()=>{if(!oe)return;let c=r.getAttribute("data-tag-name")||"";if(!c)return;let m=He(oe.tags_json),b=m.some(f=>f.toLowerCase()===c.toLowerCase())?m.filter(f=>f.toLowerCase()!==c.toLowerCase()):[...m,c];try{await n(`/api/inbox/conversations/${oe.id}/tags`,{method:"PUT",body:JSON.stringify({tags:b,assigned_user_id:oe.assigned_user_id})}),await i()}catch(f){S("Error actualizando etiquetas",f.message,"danger")}})});let me=document.getElementById("conv-assigned-user-select");me?.addEventListener("change",async()=>{if(!oe)return;let r=me.value?Number(me.value):null;try{await n(`/api/inbox/conversations/${oe.id}/tags`,{method:"PUT",body:JSON.stringify({tags:He(oe.tags_json),assigned_user_id:r})}),await i(),S("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(c){S("Error asignando usuario",c.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(r=>{r.addEventListener("click",()=>{let c=Number(r.getAttribute("data-user-id")),m=e.users.find(H=>H.id===c);if(!m)return;let v=document.getElementById("global-form-dialog");if(!v)return;let b=He(m.tags_json),f=()=>{v.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${m.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${d("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(H=>{let Q=b.some(K=>K.toLowerCase()===H.name.toLowerCase());return Fe(H.name,e.tags,`interactive ${Q?"active-filter":""} js-pick-user-tag`,`data-tag-name="${H.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${d("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,v.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>v.close()),v.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>v.close()),v.querySelectorAll(".js-pick-user-tag").forEach(H=>{H.addEventListener("click",()=>{let Q=H.getAttribute("data-tag-name")||"";b=b.some(ue=>ue.toLowerCase()===Q.toLowerCase())?b.filter(ue=>ue.toLowerCase()!==Q.toLowerCase()):[...b,Q],f()})}),v.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${m.id}/tags`,{method:"PUT",body:JSON.stringify({tags:b})}),v.close(),await i(),S("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${m.full_name}.`,"success")}catch(H){S("Error guardando etiquetas",H.message,"danger")}})};f(),v.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async r=>{if(r.preventDefault(),!oe)return;let c=document.getElementById("new-conv-note-input");if(!(!c||!c.value.trim()))try{await n(`/api/inbox/conversations/${oe.id}/notes`,{method:"POST",body:JSON.stringify({content:c.value.trim()})}),c.value="",await i(),S("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(m){S("Error guardando nota",m.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(r=>{r.addEventListener("click",async()=>{let c=Number(r.getAttribute("data-note-id")),m=e.notes.find(b=>b.id===c);if(!m)return;let v=document.getElementById("global-form-dialog");v&&(v.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${m.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,v.querySelector("#cancel-edit-note")?.addEventListener("click",()=>v.close()),v.querySelector("#edit-note-modal-form")?.addEventListener("submit",async b=>{b.preventDefault();let f=v.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${m.id}`,{method:"PUT",body:JSON.stringify({content:f})}),v.close(),await i()}),v.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(r=>{r.addEventListener("click",async()=>{let c=Number(r.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${c}`,{method:"DELETE"}),await i()}catch(m){S("Error eliminando nota",m.message,"danger")}})});let X=document.getElementById("chat-composer-input"),xe=document.getElementById("chat-composer-form"),le=document.getElementById("slash-command-popover"),D=document.getElementById("slash-command-list"),g=document.getElementById("chat-direct-file-input"),ge=document.getElementById("chat-emoji-picker-popover"),he=document.getElementById("chat-emoji-grid"),G=document.getElementById("chat-sticker-panel"),te=document.getElementById("chat-sticker-file-input"),Pe=document.getElementById("btn-toggle-emoji-picker"),at={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Le=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],bt=(r,c,m)=>{let v=document.createElement("canvas");v.width=512,v.height=512;let b=v.getContext("2d");return b?(b.clearRect(0,0,512,512),b.save(),b.beginPath(),b.roundRect(36,36,440,440,96),b.fillStyle=m,b.fill(),b.lineWidth=18,b.strokeStyle="#ffffff",b.stroke(),b.restore(),b.textAlign="center",b.textBaseline="middle",b.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',b.fillText(r,256,215),b.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',b.fillStyle="#ffffff",b.fillText(c,256,395),v.toDataURL("image/webp",.92)):""},vt=r=>new Promise((c,m)=>{if(r.type==="image/webp"&&r.size<=512*1024){let f=new FileReader;f.onload=()=>c(String(f.result||"")),f.onerror=()=>m(new Error("No se pudo leer el archivo WebP.")),f.readAsDataURL(r);return}let v=URL.createObjectURL(r),b=new Image;b.onload=()=>{try{let f=document.createElement("canvas");f.width=512,f.height=512;let H=f.getContext("2d");if(!H){URL.revokeObjectURL(v),m(new Error("Canvas no disponible."));return}H.clearRect(0,0,512,512);let Q=Math.min(480/b.width,480/b.height),K=Math.round(b.width*Q),ue=Math.round(b.height*Q),Z=Math.round((512-K)/2),F=Math.round((512-ue)/2);H.drawImage(b,Z,F,K,ue);let ne=f.toDataURL("image/webp",.92);URL.revokeObjectURL(v),c(ne)}catch(f){URL.revokeObjectURL(v),m(f)}},b.onerror=()=>{URL.revokeObjectURL(v),m(new Error("Imagen no v\xE1lida para sticker."))},b.src=v}),ze=async(r,c="sticker.webp")=>{let m=e.conversations.find(K=>K.id===e.selectedConversationId);if(!m||!r)return;ge&&(ge.style.display="none",Pe?.setAttribute("aria-expanded","false"));let v=e.replyingTo?.id||null,b=e.replyingTo?.sender||"",f=e.replyingTo?.body||"",H=e.replyingTo?.media_url||"",Q=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let K=await n(`/api/inbox/conversations/${m.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:r,media_filename:c,media_mimetype:"image/webp",reply_to_id:v,reply_to_sender:b,reply_to_body:f,reply_to_media_url:H,reply_to_media_type:Q})});if(K?.message?.id&&(e.lastSentMessageId=K.message.id),await i(),e.lastSentMessageId){let ue=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ue&&ue.scrollIntoView({behavior:"smooth",block:"end"})}}catch(K){S("Error al enviar sticker",K.message,"danger")}},Ce=null,Ve=async()=>{if(!he||!G)return;if(he.style.display="none",G.style.display="flex",!Ce)try{Ce=(await n("/api/inbox/stickers")).stickers||[]}catch{Ce=[]}let r=Ce.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Ce.map(m=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${C(m.media_url)}" data-sticker-name="${C(m.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${C(m.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",c=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Le.map(m=>{let v=bt(m.emoji,m.label,m.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${v}" data-sticker-name="sticker_${m.id}.webp" title="Enviar sticker ${C(m.label)}">
              <img src="${v}" alt="${C(m.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;G.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${d("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${r}
        ${c}
      </div>
    `,G.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",m=>{m.stopPropagation(),te?.click()}),G.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(m=>{m.addEventListener("click",v=>{v.stopPropagation();let b=m.getAttribute("data-sticker-url")||"",f=m.getAttribute("data-sticker-name")||"sticker.webp";ze(b,f)})})},ye=r=>{if(r==="stickers"){Ve();return}if(!he)return;G&&(G.style.display="none"),he.style.display="grid";let c=at[r]||at.freq;he.innerHTML=c.map(m=>`<button type="button" class="chat-emoji-item" data-emoji="${m}">${m}</button>`).join(""),he.querySelectorAll(".chat-emoji-item").forEach(m=>{m.addEventListener("click",v=>{v.stopPropagation();let b=m.getAttribute("data-emoji")||"",f=document.getElementById("chat-composer-input");if(!f||!b)return;let H=f.selectionStart??f.value.length,Q=f.selectionEnd??f.value.length;f.value=f.value.slice(0,H)+b+f.value.slice(Q);let K=H+b.length;f.focus();try{f.setSelectionRange(K,K)}catch{}f.dispatchEvent(new Event("input",{bubbles:!0}))})})};if(te&&te.addEventListener("change",async()=>{let r=te.files?.[0];if(te.value="",!!r)try{let c=await vt(r);Ce=null,await ze(c,`sticker_${Date.now()}.webp`)}catch(c){S("Error al crear sticker",c.message,"danger")}}),ge&&Pe){ye("freq"),Pe.addEventListener("click",c=>{c.stopPropagation();let m=ge.style.display==="flex";ge.style.display=m?"none":"flex",Pe.setAttribute("aria-expanded",m?"false":"true")}),ge.addEventListener("click",c=>{c.stopPropagation()}),ge.querySelectorAll(".chat-emoji-tab").forEach(c=>{c.addEventListener("click",m=>{m.stopPropagation();let v=c.getAttribute("data-emoji-cat")||"freq";ge.querySelectorAll(".chat-emoji-tab").forEach(b=>{b.classList.remove("active"),b.setAttribute("aria-selected","false")}),c.classList.add("active"),c.setAttribute("aria-selected","true"),ye(v)})});let r=window;r.__turboEmojiDocListenersBound||(r.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let c=document.getElementById("chat-emoji-picker-popover"),m=document.getElementById("btn-toggle-emoji-picker");c&&c.style.display==="flex"&&(c.style.display="none",m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",c=>{if(c.key==="Escape"){let m=document.getElementById("chat-emoji-picker-popover"),v=document.getElementById("btn-toggle-emoji-picker");m&&m.style.display==="flex"&&(m.style.display="none",v?.setAttribute("aria-expanded","false"),v?.focus())}}))}document.getElementById("btn-attach-media-file")?.addEventListener("click",()=>{g?.click()}),g?.addEventListener("change",async()=>{let r=g.files?.[0];if(r){if(r.type.startsWith("image/")){let c=e.conversations.find(m=>m.id===e.selectedConversationId);ht({imageFile:r,onSend:async m=>{if(!c)return;let v=e.replyingTo?.id||null,b=e.replyingTo?.sender||"",f=e.replyingTo?.body||"",H=e.replyingTo?.media_url||"",Q=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let K=await n(`/api/inbox/conversations/${c.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:m.caption||"",sender:"agent",media_type:"image",media_url:m.dataUrl,media_filename:m.filename,media_mimetype:"image/jpeg",reply_to_id:v,reply_to_sender:b,reply_to_body:f,reply_to_media_url:H,reply_to_media_type:Q})});if(K?.message?.id&&(e.lastSentMessageId=K.message.id),await i(),e.lastSentMessageId){let ue=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ue&&(ue.scrollIntoView({behavior:"smooth",block:"end"}),ue.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ue.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===K?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(K){S("Error enviando imagen",K.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}}),g.value="";return}try{let c=await ut(r);e.pendingAttachment={media_type:Wt(r.type),media_url:c,media_filename:r.name,media_mimetype:r.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(c){S("Error adjuntando archivo",c.message,"danger")}}}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{We({sub:e,apiFetch:n,refreshInbox:i,onSelect:k})});let be=0,se=()=>{if(!X||!le||!D)return;let c=X.value.trim();if(!c.startsWith("/")){le.style.display="none";return}let m=c.slice(1).trim().toLowerCase(),v=e.quickReplies.filter(b=>b.shortcut.toLowerCase().includes(m)||b.title.toLowerCase().includes(m)||b.body.toLowerCase().includes(m));if(v.length===0){D.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${m}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${d("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,D.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{We({sub:e,apiFetch:n,refreshInbox:i,onSelect:k})}),le.style.display="flex";return}be=0,D.innerHTML=v.map((b,f)=>`
        <button type="button" class="slash-command-item ${f===0?"active":""} js-pick-slash-qr" data-qr-id="${b.id}" data-index="${f}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${b.shortcut}</span>
              <strong style="font-size:0.82rem;">${b.title}</strong>
              ${b.media_type&&b.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${d(It(b.media_type),10)}
                      <span>${Ze(b.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${b.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),le.style.display="flex",D.querySelectorAll(".js-pick-slash-qr").forEach(b=>{b.addEventListener("click",f=>{f.stopPropagation();let H=Number(b.getAttribute("data-qr-id")),Q=e.quickReplies.find(K=>K.id===H);Q&&k(Q)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",r=>{if(r.stopPropagation(),!!X){if(le&&le.style.display==="flex"){le.style.display="none";return}X.value.trim().startsWith("/")||(X.value="/"),X.focus(),se()}});let Xe=()=>{let r=document.getElementById("btn-chat-action"),c=r?.querySelector(".chat-action-icon-send"),m=r?.querySelector(".chat-action-icon-mic"),v=!!X?.value.trim(),b=!!e.pendingAttachment;r&&c&&m&&(v||b?(r.classList.remove("is-mic"),r.classList.add("is-send"),r.title="Enviar mensaje",c.style.display="inline-flex",m.style.display="none"):(r.classList.remove("is-send"),r.classList.add("is-mic"),r.title="Grabar nota de voz",c.style.display="none",m.style.display="inline-flex"))},Se=null,Re=[],Ie=!1,je=null,_e=0,ot=async()=>{let r=document.getElementById("btn-chat-action");if(r){if(Ie){Se&&Se.state!=="inactive"&&Se.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){S("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let c=await navigator.mediaDevices.getUserMedia({audio:!0});Se=new MediaRecorder(c),Re=[],_e=0,Ie=!0,r.classList.add("is-recording"),r.title="Detener y enviar nota de voz";let m=document.createElement("div");m.id="live-recording-indicator",m.className="live-voice-recording-bar",m.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${d("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(m),je=window.setInterval(()=>{_e++;let b=Math.floor(_e/60),f=_e%60,H=document.getElementById("recording-timer-text");H&&(H.textContent=`${b}:${f<10?"0":""}${f}`)},1e3),m.querySelector("#btn-cancel-recording")?.addEventListener("click",b=>{b.stopPropagation(),Ke(!0),c.getTracks().forEach(f=>f.stop())}),Se.ondataavailable=b=>{b.data.size>0&&Re.push(b.data)},Se.onstop=async()=>{if(c.getTracks().forEach(b=>b.stop()),Ke(!1),Re.length>0){let b=new Blob(Re,{type:"audio/ogg; codecs=opus"}),f=new FileReader;f.onload=async()=>{let H=String(f.result);e.pendingAttachment={media_type:"audio",media_url:H,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},f.readAsDataURL(b)}},Se.start()}catch{Ie=!1,r.classList.remove("is-recording"),S("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},Ke=r=>{Ie=!1,je!==null&&(window.clearInterval(je),je=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),r&&(Re=[])},w=document.getElementById("composer-link-preview-box"),L="",_="",x=null,N=(r,c,m)=>{if(!w)return;let v=r.title||c,b=r.description||"",f=r.image||"",H=r.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(c)}&sz=128`;w.style.display="block",w.innerHTML=`
      <div class="composer-link-preview-bar">
        ${f?`
          <div class="composer-link-preview-thumb-box">
            <img src="${f}" alt="" class="composer-link-preview-thumb" onerror="this.src='${H}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${H}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${d("externalLink",11)} ${C(r.domain||c)}</span>
          </div>
          <strong class="composer-link-preview-title">${C(v)}</strong>
          ${b?`<p class="composer-link-preview-desc">${C(b)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${d("close",14)}
        </button>
      </div>
    `,w.querySelector(".js-dismiss-link-preview")?.addEventListener("click",Q=>{Q.stopPropagation(),_=m,L="",w.style.display="none",w.innerHTML="",X?.focus()})},P=()=>{if(!w||!X)return;let r=X.value||"",c=en(r);if(c.length===0){L="",w.style.display="none",w.innerHTML="";return}let m=c[0];if(m===_){w.style.display="none";return}if(m===L&&w.innerHTML){w.style.display="block";return}L=m;let v=m;try{v=new URL(m).hostname.replace(/^www\./,"")}catch{}let b=nt.get(m);if(b){N(b,v,m);return}w.style.display="block",w.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${d("externalLink",11)} ${C(v)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${d("close",14)}
        </button>
      </div>
    `,w.querySelector(".js-dismiss-link-preview")?.addEventListener("click",f=>{f.stopPropagation(),_=m,L="",w.style.display="none",w.innerHTML="",X?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(m)}`).then(f=>f.json()).then(f=>{L===m&&f&&!f.error&&(nt.set(m,f),N(f,v,m))}).catch(()=>{})};X?.addEventListener("input",()=>{se(),Xe(),X&&(X.style.height="auto",X.style.height=`${Math.min(X.scrollHeight,120)}px`),clearTimeout(x),x=setTimeout(P,320)}),X?.value.trim()&&P(),document.addEventListener("click",r=>{if(!le||le.style.display==="none")return;let c=r.target;!le.contains(c)&&c.id!=="btn-trigger-slash-menu"&&c!==X&&(le.style.display="none")}),X?.addEventListener("keydown",r=>{if(le&&le.style.display!=="none"){let c=Array.from(D?.querySelectorAll(".slash-command-item")||[]);if(r.key==="Escape"){le.style.display="none";return}if(r.key==="ArrowDown"){r.preventDefault(),c.length>0&&(c[be]?.classList.remove("active"),be=(be+1)%c.length,c[be]?.classList.add("active"),c[be]?.scrollIntoView({block:"nearest"}));return}if(r.key==="ArrowUp"){r.preventDefault(),c.length>0&&(c[be]?.classList.remove("active"),be=(be-1+c.length)%c.length,c[be]?.classList.add("active"),c[be]?.scrollIntoView({block:"nearest"}));return}if(r.key==="Tab"||r.key==="Enter"&&!r.shiftKey){r.preventDefault();let m=c[be]||c[0];if(m){let v=Number(m.getAttribute("data-qr-id")),b=e.quickReplies.find(f=>f.id===v);if(b){k(b);return}}}}if(r.key==="Enter"&&!r.shiftKey){if(r.preventDefault(),r.isComposing||r.keyCode===229)return;xe?.requestSubmit()}});let R=async r=>{let c=r.clipboardData?.items;if(!(!c||c.length===0)){for(let m=0;m<c.length;m++){let v=c[m];if(v.type.indexOf("image")!==-1||v.kind==="file"&&v.type.startsWith("image/")){let b=v.getAsFile();if(b){r.preventDefault();try{let f=await ut(b);e.pendingAttachment={media_type:"image",media_url:f,media_filename:b.name||`captura_${Date.now()}.png`,media_mimetype:b.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),S("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(f){S("Error al procesar imagen pegada",f.message,"danger")}return}}}setTimeout(P,80)}};X?.addEventListener("paste",R),xe?.addEventListener("submit",async r=>{if(r.preventDefault(),!oe)return;if(L="",_="",w&&(w.style.display="none",w.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!X?.value.trim()){ot();return}let v=X?.value.trim()||"",b=e.pendingAttachment;if(!v&&!b){X?.focus();return}X&&(X.value="",X.style.height="auto",X.focus()),e.pendingAttachment=null,le&&(le.style.display="none"),Xe();let f=e.replyingTo?.id||null,H=e.replyingTo?.sender||"",Q=e.replyingTo?.body||"",K=e.replyingTo?.media_url||"",ue=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let Z=`/api/inbox/conversations/${oe.id}/messages`,F={body:v,media_type:b?.media_type||"none",media_url:b?.media_url||"",media_filename:b?.media_filename||"",media_mimetype:b?.media_mimetype||"",reply_to_id:f,reply_to_sender:H,reply_to_body:Q,reply_to_media_url:K,reply_to_media_type:ue},ne=!!(b&&b.media_url.length>7e5),Te=ne?In(b?.media_filename||"archivo"):null,Me;try{Me=ne?await jn(Z,F,ve=>Te?.update(ve)):await n(Z,{method:"POST",body:JSON.stringify(F)})}finally{Te?.done()}if(Me?.message?.id&&(e.lastSentMessageId=Me.message.id),await i(),e.lastSentMessageId){let ve=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ve&&(ve.scrollIntoView({behavior:"smooth",block:"end"}),ve.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ve.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===Me?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(Z){S("Error al enviar mensaje",Z.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(r=>{r.addEventListener("click",c=>{c.stopPropagation();let m=Number(r.getAttribute("data-id")),v=r.getAttribute("data-sender")||"Contacto",b=r.getAttribute("data-body")||"",f=r.getAttribute("data-media-type")||"none",H=r.getAttribute("data-media-url")||"";if(!m)return;e.replyingTo={id:m,sender:v,body:b,media_type:f,media_url:H},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(r=>{r.addEventListener("dblclick",c=>{c.stopPropagation();let m=Number(r.getAttribute("data-id")),v=r.getAttribute("data-sender")||"Contacto",b=r.getAttribute("data-body")||"",f=r.getAttribute("data-media-type")||"none",H=r.getAttribute("data-media-url")||"";if(!m)return;e.replyingTo={id:m,sender:v,body:b,media_type:f,media_url:H},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(r=>{r.addEventListener("click",c=>{c.stopPropagation();let m=r.getAttribute("data-target-id");if(!m)return;let v=document.querySelector(`.chat-msg-row[data-id="${m}"]`);v?(v.scrollIntoView({behavior:"smooth",block:"center"}),v.classList.remove("chat-msg-highlight-pulse"),v.offsetWidth,v.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{v.classList.remove("chat-msg-highlight-pulse")},2600)):S("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(r=>{r.addEventListener("click",c=>{c.stopPropagation();let m=Number(r.getAttribute("data-id")),v=r.getAttribute("data-sender")||"",b=r.getAttribute("data-body")||"",f=r.getAttribute("data-media-type")||"none",H=r.getAttribute("data-media-url")||"",Q=r.getAttribute("data-media-filename")||"";m&&Jt({messageId:m,sender:v,body:b,mediaType:f,mediaUrl:H,mediaFilename:Q,sub:e,apiFetch:n,refreshInbox:i})})});let V=document.getElementById("chat-messages-scroller");V&&V.addEventListener("contextmenu",r=>{let m=r.target?.closest(".chat-msg-row");if(!m)return;r.preventDefault(),r.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach($e=>$e.remove());let v=Number(m.getAttribute("data-id")),b=m.getAttribute("data-sender")||"",f=m.getAttribute("data-body")||"",H=m.getAttribute("data-media-type")||"none",Q=m.getAttribute("data-media-url")||"",K=m.getAttribute("data-media-filename")||"",ue=m.getAttribute("data-is-incoming")==="true",Z=m.getAttribute("data-is-deleted")==="true";if(!v||Z)return;let F=document.createElement("div");F.className="chat-msg-context-menu";let ne=!ue&&!Z&&(H==="none"||!!f);F.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${d("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${d("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${d("forward",14)}
          <span>Reenviar</span>
        </button>
        ${ne?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${d("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${d("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(F);let Te=195,Me=ne?210:170,ve=r.clientX,Ee=r.clientY;ve+Te>window.innerWidth&&(ve=window.innerWidth-Te-12),Ee+Me>window.innerHeight&&(Ee=window.innerHeight-Me-12),F.style.left=`${Math.max(10,ve)}px`,F.style.top=`${Math.max(10,Ee)}px`;let ke=()=>{F.remove(),document.removeEventListener("click",Ae),document.removeEventListener("keydown",it)},Ae=$e=>{F.contains($e.target)||ke()},it=$e=>{$e.key==="Escape"&&ke()};setTimeout(()=>{document.addEventListener("click",Ae),document.addEventListener("keydown",it)},10),F.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{ke();let $e=f||Q;if($e)try{await navigator.clipboard.writeText($e),S("Copiado","Contenido copiado al portapapeles.","info")}catch{S("Error","No se pudo copiar al portapapeles.","danger")}}),F.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{ke(),e.replyingTo={id:v,sender:b,body:f,media_type:H,media_url:Q},a(),document.getElementById("chat-composer-input")?.focus()}),F.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{ke(),Jt({messageId:v,sender:b,body:f,mediaType:H,mediaUrl:Q,mediaFilename:K,sub:e,apiFetch:n,refreshInbox:i})}),F.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{ke(),Cn({messageId:v,currentBody:f,sub:e,apiFetch:n,refreshInbox:i})}),F.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(ke(),await lt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${v}`,{method:"DELETE"}),S("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await i()}catch(ft){S("Error al eliminar",ft.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",r=>{r.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let ce=document.getElementById("chat-main-column"),Y=document.getElementById("chat-dropzone-overlay");if(ce&&Y){let r=0;ce.addEventListener("dragenter",c=>{c.preventDefault(),c.stopPropagation(),r++,Y.style.display="flex"}),ce.addEventListener("dragover",c=>{c.preventDefault(),c.stopPropagation()}),ce.addEventListener("dragleave",c=>{c.preventDefault(),c.stopPropagation(),r--,r<=0&&(r=0,Y.style.display="none")}),ce.addEventListener("drop",async c=>{c.preventDefault(),c.stopPropagation(),r=0,Y.style.display="none";let m=c.dataTransfer?.files;if(!m||m.length===0)return;let v=m[0];if(v.type.startsWith("image/")){let b=e.conversations.find(f=>f.id===e.selectedConversationId);ht({imageFile:v,onSend:async f=>{if(!b)return;let H=e.replyingTo?.id||null,Q=e.replyingTo?.sender||"",K=e.replyingTo?.body||"",ue=e.replyingTo?.media_url||"",Z=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let F=await n(`/api/inbox/conversations/${b.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:H,reply_to_sender:Q,reply_to_body:K,reply_to_media_url:ue,reply_to_media_type:Z})});if(F?.message?.id&&(e.lastSentMessageId=F.message.id),await i(),e.lastSentMessageId){let ne=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ne&&(ne.scrollIntoView({behavior:"smooth",block:"end"}),ne.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ne.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===F?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(F){S("Error enviando imagen",F.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let b=await ut(v);e.pendingAttachment={media_type:Wt(v.type),media_url:b,media_filename:v.name,media_mimetype:v.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(b){S("Error adjuntando archivo",b.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",ee),document.querySelectorAll(".js-open-media-lightbox").forEach(r=>{r.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation();let m=r.getAttribute("data-media-type")||"image",v=r.getAttribute("data-media-url")||"",b=r.getAttribute("data-media-title")||"Archivo adjunto";v&&$n({mediaType:m,mediaUrl:v,mediaTitle:b})})});let ie=document.getElementById("chat-messages-scroller");ie&&Tn(ie,r=>{e.replyingTo=r,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(S("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),an()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let r=document.getElementById("inbox-notification-banner");r&&(r.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(r=>{r.addEventListener("click",()=>{M&&(M.style.display="none"),j&&(j.style.display="none"),Sn({sub:e,apiFetch:n,refreshInbox:i,rerender:a})})}),hn().catch(()=>{})}function ln(t){let{sub:e,apiFetch:n,rerender:i}=t,s=e.connections||{};s&&(Nt({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,i()},notify:(a,l)=>{S("Octuvia API",a,l==="error"?"danger":l==="success"?"success":"info")}}),gt(),s.wa_active_mode==="qr"&&(pt=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){gt();return}try{let l=(await n("/api/connections")).connections,u=e.connections?.wa_qr_status,p=e.connections?.wa_qr_session_code;if(u!=="connected"&&l.wa_qr_status==="connected"){e.connections=l,S("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${l.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),i();return}if(l.wa_qr_status!==u||l.wa_qr_session_code!==p){e.connections=l;let y=document.getElementById("wa-real-qr-img");y&&l.wa_qr_status==="awaiting_scan"&&l.wa_qr_session_code?.startsWith("data:image/")?y.src=l.wa_qr_session_code:i()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let l=a.getAttribute("data-mode");if(!(!l||s.wa_active_mode===l))try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:l})});e.connections=u.connections,S(l==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",l==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),i()}catch(u){S("Error cambiando modalidad",u.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let l=a.currentTarget;l.disabled=!0;try{let u=document.getElementById("conn-wa-qr-phone")?.value,p=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:u})});e.connections=p.connections,S("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),i()}catch(u){S("Error generando QR",u.message,"danger"),l.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await lt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let l=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=l.connections,S("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),i()}catch(l){S("Error al desconectar",l.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let l=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(l).catch(()=>{}),S("Webhook Copiado",`URL copiada al portapapeles: ${l}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let l=a.currentTarget;l.disabled=!0;let u=document.getElementById("conn-fb-token")?.value?.trim(),p=document.getElementById("conn-fb-page-id")?.value?.trim(),y=document.getElementById("conn-fb-page-name")?.value?.trim();try{let h=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:u,page_id:p,page_name:y})});e.connections=h.connections,S("Facebook Conectado y Verificado",`P\xE1gina "${h.pageName}" vinculada exitosamente. Se sincronizaron ${h.syncedConversations} chats y ${h.syncedMessages} mensajes.`,"success"),i()}catch(h){S("Error al verificar Facebook",h.message,"danger"),l.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,S("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),i()}catch(a){S("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let l=a.currentTarget;l.disabled=!0;let u=document.getElementById("conn-ig-username")?.value?.trim(),p=document.getElementById("conn-ig-id")?.value?.trim(),y=document.getElementById("conn-ig-token")?.value?.trim();try{let h=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:u,account_id:p,token:y})});e.connections=h.connections,S("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),i()}catch(h){S("Error al verificar Instagram",h.message,"danger"),l.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,S("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),i()}catch(a){S("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let l=a.currentTarget;l.disabled=!0;let u=document.getElementById("conn-tt-handle")?.value?.trim(),p=document.getElementById("conn-tt-key")?.value?.trim(),y=document.getElementById("conn-tt-token")?.value?.trim();try{let h=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:u,client_key:p,token:y})});e.connections=h.connections,S("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),i()}catch(h){S("Error al verificar TikTok",h.message,"danger"),l.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,S("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),i()}catch(a){S("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=p=>document.getElementById(p)?.value?.trim(),l=p=>document.getElementById(p)?.checked,u={octuvia_enabled:l("octuvia-enabled-toggle")??s.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??s.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??s.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??s.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||s.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||s.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||s.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??s.tt_account_handle,tt_client_key:a("conn-tt-key")??s.tt_client_key,tt_access_token:a("conn-tt-token")??s.tt_access_token,tt_sync_leads:l("conn-tt-leads")??s.tt_sync_leads};try{let p=await n("/api/connections",{method:"PUT",body:JSON.stringify(u)});e.connections=p.connections,S("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),i()}catch(p){S("Error guardando conexiones",p.message,"danger")}}))}var re={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function Hn(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function yt(t,e={}){let n=Hn(),i=localStorage.getItem("turbonetwork_active_tenant")||"",s={"Content-Type":"application/json",...e.headers||{}};n&&(s.Authorization=`Bearer ${n}`),i&&(s["x-tenant-id"]=i);let a=await fetch(t,{...e,headers:s,credentials:"include"}),l=await a.text(),u={};try{u=l?JSON.parse(l):{}}catch{u={error:l||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(u.error||u.message||`Error HTTP ${a.status}`);return u}async function dn(){let t=re.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${re.messageLimit||250}`:"/api/inbox",n=await yt(e);re.conversations=n.conversations||[],re.messages=n.messages||[],re.connections=n.connections||null,re.quickReplies=n.quickReplies||[],re.tags=n.tags||[],re.notes=n.notes||[],re.users=n.users||[],!re.selectedConversationId&&re.conversations.length>0&&window.innerWidth>768&&(re.selectedConversationId=re.conversations[0].id)}function Bn(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=re.conversations.reduce((n,i)=>n+Number(i.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function un(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&re.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var cn=null;function _t(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;un(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&cn===re.selectedConversationId,i=e?.scrollTop??0,s=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,l=window.systemCurrencyCode||"PEN";t.innerHTML=tn(re,l,!0),Bn(),rn({sub:re,apiFetch:yt,refreshInbox:async()=>{await dn(),_t()},goToConnectionsTab:()=>{let y=window;typeof y.switchTab=="function"&&y.switchTab("settings"),typeof y.switchConfigSubTab=="function"&&y.switchConfigSubTab("connections"),setTimeout(()=>{mn()},60)},rerender:()=>_t()});let u=document.getElementById("chat-messages-scroller");if(u)if(!n||s){u.scrollTop=u.scrollHeight;let h=Date.now()+4e3,T=!0,E=()=>{T&&Date.now()<h&&(u.scrollTop=u.scrollHeight)};u.addEventListener("load",E,!0),u.addEventListener("loadedmetadata",E,!0);let $=()=>{T=!1};u.addEventListener("wheel",$,{passive:!0,once:!0}),u.addEventListener("touchmove",$,{passive:!0,once:!0})}else u.scrollTop=i;let p=document.querySelector(".inbox-conversations-list");p&&a>0&&(p.scrollTop=a),cn=re.selectedConversationId}function pn(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=nn(re.connections,!0),ln({sub:re,apiFetch:yt,rerender:()=>pn()}))}var jt=!1;async function Pn(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){jt||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!jt)&&(await dn(),jt=!0),_t()}catch(n){e.innerHTML=`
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
    `}}}async function mn(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!re.connections){let n=await yt("/api/connections");re.connections=n.connections}pn()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?un(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:Pn,mountConnections:mn,getState:()=>re};})();
