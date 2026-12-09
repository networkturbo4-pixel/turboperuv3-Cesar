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

${t.message}`))})}var Dn={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function w(t,e=16,n=""){let o=Dn[t]||Dn.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}var Fn={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function sn(t,e=18,n=""){return`<i class="${Fn[t]||Fn.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function lo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let a=e.points[i],s=e.points[i+1],r=(a.x+s.x)/2,u=(a.y+s.y)/2;t.quadraticCurveTo(a.x,a.y,r,u)}let n=e.points[e.points.length-1],o=e.points[e.points.length-2];t.quadraticCurveTo(o.x,o.y,n.x,n.y),t.stroke(),t.restore()}function zt(t,e,n,o,i,a){if(typeof t.roundRect=="function"){t.roundRect(e,n,o,i,Math.min(a,Math.min(Math.abs(o),Math.abs(i))/2));return}let s=Math.min(Math.abs(o),Math.abs(i)),r=Math.min(a,s/2);t.beginPath(),t.moveTo(e+r,n),t.lineTo(e+o-r,n),t.quadraticCurveTo(e+o,n,e+o,n+r),t.lineTo(e+o,n+i-r),t.quadraticCurveTo(e+o,n+i,e+o-r,n+i),t.lineTo(e+r,n+i),t.quadraticCurveTo(e,n+i,e,n+i-r),t.lineTo(e,n+r),t.quadraticCurveTo(e,n,e+r,n),t.closePath()}function rn(t){let{imageFile:e,onSend:n,onCancel:o}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let a=new FileReader;a.onload=()=>{let r=new Image;r.onload=()=>{s(r)},r.src=String(a.result)},a.readAsDataURL(e);function s(r){let u=0,g="#10b981",l=7,b="none",p=[],y=[],v=[],h=null,A=!1,H=!1,c=null,k=0,T=0,_=0,C=0,B=0,X=0,I=36,te=0,V=null,pe=0,Z=0,Be=0,ne=0;i.innerHTML=`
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((q,O)=>`
                    <button type="button" class="wa-color-swatch ${O===0?"active":""}" style="background-color:${q};" data-color="${q}"></button>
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
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(q=>`
                <button type="button" class="wa-emoji-item" data-emoji="${q}">${q}</button>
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
    `;let G=i.querySelector("#wa-photo-canvas"),x=G.getContext("2d"),_e=i.querySelector("#wa-editor-viewport"),De=i.querySelector("#wa-stickers-popover"),re=i.querySelector("#wa-caption-input"),ge=i.querySelector("#wa-btn-delete-selected"),Se=i.querySelector("#wa-input-modal"),fe=i.querySelector("#wa-input-modal-title"),we=i.querySelector("#wa-input-modal-text"),$e=i.querySelector("#wa-input-modal-cancel"),ae=i.querySelector("#wa-input-modal-confirm"),le=null;function it(q,O){return new Promise(N=>{fe.textContent=q,we.value=O,Se.style.display="flex",we.focus(),we.select(),le=N})}let Ye=q=>{Se.style.display="none",le&&(le(q),le=null)};$e.addEventListener("click",()=>Ye(null)),ae.addEventListener("click",()=>Ye(we.value.trim()||null)),we.addEventListener("keydown",q=>{q.key==="Enter"?(q.preventDefault(),Ye(we.value.trim()||null)):q.key==="Escape"&&Ye(null)});function L(){v.push({objects:JSON.parse(JSON.stringify(p)),strokes:JSON.parse(JSON.stringify(y))}),v.length>25&&v.shift()}function P(){let q=u===90||u===270,O=q?r.naturalHeight:r.naturalWidth,N=q?r.naturalWidth:r.naturalHeight,j=Math.min(_e.clientWidth-20,960),J=Math.min(_e.clientHeight-20,680),F=Math.min(j/O,J/N,1);G.width=O,G.height=N,G.style.width=`${Math.round(O*F)}px`,G.style.height=`${Math.round(N*F)}px`,z()}function z(){x.clearRect(0,0,G.width,G.height),x.save(),x.translate(G.width/2,G.height/2),x.rotate(u*Math.PI/180);let q=u===90||u===270,O=q?G.height:G.width,N=q?G.width:G.height;x.drawImage(r,-O/2,-N/2,O,N),x.restore();for(let j of y)lo(x,j);for(let j of p){x.save(),x.translate(j.x+j.width/2,j.y+j.height/2),x.rotate(j.rotation);let J=j.width/2,F=j.height/2;if(j.type==="rect")x.lineWidth=j.strokeWidth||6,x.strokeStyle=j.color,x.strokeRect(-J,-F,j.width,j.height);else if(j.type==="circle")x.beginPath(),x.lineWidth=j.strokeWidth||6,x.strokeStyle=j.color,x.ellipse(0,0,Math.abs(J),Math.abs(F),0,0,Math.PI*2),x.stroke();else if(j.type==="arrow"){let D=j.strokeWidth||7;x.beginPath(),x.lineWidth=D,x.strokeStyle=j.color,x.fillStyle=j.color,x.moveTo(-J,0),x.lineTo(J-D*2.5,0),x.stroke(),x.beginPath(),x.moveTo(J,0),x.lineTo(J-D*3.5,-D*2),x.lineTo(J-D*3.5,D*2),x.closePath(),x.fill()}else if(j.type==="text")x.font=`bold ${j.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,x.fillStyle=j.color,x.textAlign="center",x.textBaseline="middle",x.shadowColor="rgba(0,0,0,0.85)",x.shadowBlur=Math.round((j.fontSize||36)*.2),x.fillText(j.text||"",0,0);else if(j.type==="emoji")x.font=`${j.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(j.text||"\u2B50",0,0);else if(j.type==="location"){let D=j.width,Y=j.height,Te=Y/2,oe=Y/50;x.save(),x.shadowColor="rgba(0, 0, 0, 0.28)",x.shadowBlur=Math.round(14*oe),x.shadowOffsetX=0,x.shadowOffsetY=Math.round(4*oe);let me=j.cardStyle==="dark";me?x.fillStyle="rgba(15, 23, 42, 0.9)":x.fillStyle="#ffffff",zt(x,-J,-F,D,Y,Te),x.fill(),x.restore(),x.strokeStyle=me?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",x.lineWidth=me?1.5:1,zt(x,-J,-F,D,Y,Te),x.stroke();let xe=oe,qe=-J+20*xe+6*xe,ie=-2*xe;x.save(),x.translate(qe,ie),x.scale(xe,xe),x.beginPath(),x.ellipse(0,11,4.5,2,0,0,Math.PI*2),x.fillStyle="rgba(0, 0, 0, 0.22)",x.fill(),x.beginPath(),x.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),x.lineTo(0,9.5),x.closePath(),x.fillStyle=j.color&&j.color!=="#ffffff"&&j.color!=="#000000"?j.color:"#ef4444",x.fill(),x.beginPath(),x.arc(0,-3,3,0,Math.PI*2),x.fillStyle="#ffffff",x.fill(),x.restore();let He=qe+17*xe;x.font=`bold ${j.fontSize||Math.round(20*xe)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,x.textAlign="left",x.textBaseline="middle",x.fillStyle=me?"#ffffff":"#0f172a",x.fillText(j.text||"Lima, Per\xFA",He,0)}else if(j.type==="clock"){let D=j.width,Y=j.height,Te=Y/2,oe=Y/50;x.save(),x.shadowColor="rgba(0, 0, 0, 0.32)",x.shadowBlur=Math.round(14*oe),x.shadowOffsetX=0,x.shadowOffsetY=Math.round(4*oe);let me=j.cardStyle!=="white";me?x.fillStyle="rgba(15, 23, 42, 0.9)":x.fillStyle="#ffffff",zt(x,-J,-F,D,Y,Te),x.fill(),x.restore(),x.strokeStyle=me?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",x.lineWidth=me?1.5:1,zt(x,-J,-F,D,Y,Te),x.stroke();let xe=-J+20*oe+6*oe,qe=0,ie=9.8*oe;x.beginPath(),x.arc(xe,qe,ie,0,Math.PI*2),x.fillStyle=me?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",x.fill(),x.strokeStyle=j.color&&j.color!=="#ffffff"&&j.color!=="#000000"?j.color:me?"#38bdf8":"#2563eb",x.lineWidth=2*oe,x.stroke(),x.beginPath(),x.arc(xe,qe,1.8*oe,0,Math.PI*2),x.fillStyle=me?"#38bdf8":"#2563eb",x.fill();let He=(j.text||"12:00").split(":"),Fe=parseInt(He[0],10)||12,Ue=parseInt(He[1],10)||0,Ae=(Fe%12+Ue/60)*(Math.PI/6)-Math.PI/2,tt=Ue*(Math.PI/30)-Math.PI/2;x.beginPath(),x.moveTo(xe,qe),x.lineTo(xe+Math.cos(Ae)*(ie*.54),qe+Math.sin(Ae)*(ie*.54)),x.strokeStyle=me?"#ffffff":"#0f172a",x.lineWidth=2.2*oe,x.lineCap="round",x.stroke(),x.beginPath(),x.moveTo(xe,qe),x.lineTo(xe+Math.cos(tt)*(ie*.78),qe+Math.sin(tt)*(ie*.78)),x.strokeStyle=me?"#38bdf8":"#2563eb",x.lineWidth=1.6*oe,x.lineCap="round",x.stroke();let ht=xe+17*oe;x.font=`bold ${j.fontSize||Math.round(24*oe)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,x.textAlign="left",x.textBaseline="middle",x.fillStyle=me?"#ffffff":"#0f172a",x.fillText(j.text||"12:00",ht,0)}if(h===j.id){let D=ee(),Y=10*D,Te=Math.max(8*D,8),oe=26*D;x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*D,2),x.setLineDash([6*D,6*D]),x.strokeRect(-J-Y,-F-Y,j.width+Y*2,j.height+Y*2),x.setLineDash([]);let me=[{x:-J-Y,y:-F-Y},{x:J+Y,y:-F-Y},{x:-J-Y,y:F+Y},{x:J+Y,y:F+Y}];for(let xe of me)x.beginPath(),x.arc(xe.x,xe.y,Te,0,Math.PI*2),x.fillStyle="#10b981",x.fill(),x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*D,2),x.stroke();x.beginPath(),x.moveTo(0,-F-Y),x.lineTo(0,-F-Y-oe),x.strokeStyle="#3b82f6",x.lineWidth=Math.max(2*D,2),x.stroke(),x.beginPath(),x.arc(0,-F-Y-oe,Te,0,Math.PI*2),x.fillStyle="#3b82f6",x.fill(),x.strokeStyle="#ffffff",x.lineWidth=Math.max(2*D,2),x.stroke()}x.restore()}ge&&(ge.style.display=h?"inline-flex":"none")}function ee(){let q=G.getBoundingClientRect();return q.width?G.width/q.width:1}function ke(q){let O=G.getBoundingClientRect(),N="touches"in q&&q.touches.length>0?q.touches[0].clientX:q.clientX,j="touches"in q&&q.touches.length>0?q.touches[0].clientY:q.clientY,J=G.width/O.width,F=G.height/O.height;return{x:(N-O.left)*J,y:(j-O.top)*F}}function Me(q,O){let N=ee(),j=Math.max(30*N,30),J=26*N;for(let F=p.length-1;F>=0;F--){let D=p[F],Y=D.x+D.width/2,Te=D.y+D.height/2,oe=q-Y,me=O-Te,xe=Math.cos(-D.rotation),qe=Math.sin(-D.rotation),ie=oe*xe-me*qe,He=oe*qe+me*xe,Fe=D.width/2,Ue=D.height/2,Ae=10*N;if(h===D.id){if(Math.hypot(ie,He-(-Ue-Ae-J))<=j)return{hitObject:D,handle:"rotate"};let tt=[{x:-Fe-Ae,y:-Ue-Ae},{x:Fe+Ae,y:-Ue-Ae},{x:-Fe-Ae,y:Ue+Ae},{x:Fe+Ae,y:Ue+Ae}];for(let ht of tt)if(Math.hypot(ie-ht.x,He-ht.y)<=j)return{hitObject:D,handle:"scale"}}if(Math.abs(ie)<=Fe+Ae+15*N&&Math.abs(He)<=Ue+Ae+15*N)return{hitObject:D,handle:null}}return{hitObject:null,handle:null}}let je=q=>{let{x:O,y:N}=ke(q);if(pe=O,Z=N,Be=O,ne=N,b==="pencil"){L();let F=Math.max(1,Math.sqrt(Math.max(G.width,G.height)/720));V={color:g,width:Math.round(l*F),points:[{x:O,y:N}]},y.push(V),z(),q.cancelable&&q.preventDefault();return}let{hitObject:j,handle:J}=Me(O,N);j?(h=j.id,k=O,T=N,_=j.x,C=j.y,B=j.width,X=j.height,I=j.fontSize||36,te=j.rotation||0,J==="scale"||J==="rotate"?(H=!0,c=J):A=!0,z(),q.cancelable&&q.preventDefault()):(h=null,z())},Ve=q=>{let{x:O,y:N}=ke(q);if(Be=O,ne=N,b==="pencil"&&V){let j=V.points[V.points.length-1];(!j||Math.hypot(O-j.x,N-j.y)>=2)&&(V.points.push({x:O,y:N}),z()),q.cancelable&&q.preventDefault();return}if(A&&h){let j=p.find(J=>J.id===h);j&&(j.x=_+(O-k),j.y=C+(N-T),z()),q.cancelable&&q.preventDefault();return}if(H&&h&&c){let j=p.find(J=>J.id===h);if(j){let J=_+B/2,F=C+X/2;if(c==="scale"){let D=Math.hypot(O-J,N-F),Y=Math.max(20,Math.hypot(k-J,T-F)),Te=D/Y,oe=Math.max(28,Math.round(B*Te)),me=Math.max(28,Math.round(X*Te));j.x=J-oe/2,j.y=F-me/2,j.width=oe,j.height=me,I&&(j.fontSize=Math.max(14,Math.round(I*Te)))}else if(c==="rotate"){let D=Math.atan2(N-F,O-J),Y=Math.atan2(T-F,k-J);j.rotation=te+(D-Y)}z()}q.cancelable&&q.preventDefault()}},ft=()=>{let q=Math.hypot(pe-Be,Z-ne);if(h&&!H&&!V&&q<8){let O=p.find(N=>N.id===h);O&&(O.type==="location"||O.type==="clock")&&(L(),O.cardStyle=O.cardStyle==="white"?"dark":"white",z())}b==="pencil"&&V&&(V=null),(A||H)&&L(),A=!1,H=!1,c=null};G.addEventListener("mousedown",je),window.addEventListener("mousemove",Ve),window.addEventListener("mouseup",ft),G.addEventListener("touchstart",je,{passive:!1}),window.addEventListener("touchmove",Ve,{passive:!1}),window.addEventListener("touchend",ft,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(q=>{q.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(O=>O.classList.remove("active")),q.classList.add("active"),g=q.getAttribute("data-color")||"#10b981",h){let O=p.find(N=>N.id===h);O&&(L(),O.color=g,z())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(q=>{q.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(O=>O.classList.remove("active")),q.classList.add("active"),l=Number(q.getAttribute("data-width"))||7,h){let O=p.find(N=>N.id===h);if(O){L();let N=Math.max(1,Math.sqrt(Math.max(G.width,G.height)/720));O.strokeWidth=Math.round(l*N),z()}}})}),ge.addEventListener("click",()=>{if(h){L();let q=p.findIndex(O=>O.id===h);q!==-1&&p.splice(q,1),h=null,z()}}),window.addEventListener("keydown",q=>{if((q.key==="Delete"||q.key==="Backspace")&&h){let O=document.activeElement;if(O===re||O===we)return;L();let N=p.findIndex(j=>j.id===h);N!==-1&&p.splice(N,1),h=null,z()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(q=>{q.addEventListener("click",async()=>{let O=q.getAttribute("data-tool");if(O==="emoji"){De.style.display=De.style.display==="none"?"block":"none";return}if(De.style.display="none",O==="pencil"){b=b==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(F=>F.classList.remove("active")),b==="pencil"&&q.classList.add("active");return}b="none",i.querySelectorAll(".wa-tool-pill").forEach(F=>F.classList.remove("active"));let N=Math.max(1,Math.max(G.width,G.height)/750),j=G.width/2,J=G.height/2;if(O==="arrow"){L();let F=Math.round(180*N),D=Math.round(50*N),Y={id:`arrow_${Date.now()}`,type:"arrow",x:j-F/2,y:J-D/2,width:F,height:D,rotation:0,color:g,strokeWidth:Math.round(l*N)};p.push(Y),h=Y.id,z()}else if(O==="rect"){L();let F=Math.round(180*N),D={id:`rect_${Date.now()}`,type:"rect",x:j-F/2,y:J-F/2,width:F,height:F,rotation:0,color:g,strokeWidth:Math.round(l*N)};p.push(D),h=D.id,z()}else if(O==="circle"){L();let F=Math.round(180*N),D={id:`circle_${Date.now()}`,type:"circle",x:j-F/2,y:J-F/2,width:F,height:F,rotation:0,color:g,strokeWidth:Math.round(l*N)};p.push(D),h=D.id,z()}else if(O==="text"){let F=await it("Escriba el texto para la foto:","Texto corporativo");if(F){L();let D=Math.round(38*N),Y=Math.round(Math.max(200,F.length*24)*N),Te=Math.round(60*N),oe={id:`text_${Date.now()}`,type:"text",text:F,x:j-Y/2,y:J-Te/2,width:Y,height:Te,rotation:0,color:g,fontSize:D};p.push(oe),h=oe.id,z()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(q=>{q.addEventListener("click",()=>{let O=q.getAttribute("data-emoji")||"\u2B50";De.style.display="none",L();let N=Math.max(1,Math.max(G.width,G.height)/750),j=Math.round(100*N),J={id:`emoji_${Date.now()}`,type:"emoji",text:O,x:G.width/2-j/2,y:G.height/2-j/2,width:j,height:j,rotation:0,color:g,fontSize:Math.round(64*N)};p.push(J),h=J.id,z()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let q=await it("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";L();let O=Math.max(1,Math.sqrt(Math.max(G.width,G.height)/720)),N=Math.round(18*O);x.font=`bold ${N}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let j=x.measureText(q),J=Math.round(j.width+68*O),F=Math.round(48*O),D={id:`loc_${Date.now()}`,type:"location",text:q,x:G.width/2-J/2,y:G.height/2-F/2,width:J,height:F,rotation:0,color:g==="#ffffff"?"#ef4444":g,fontSize:N,cardStyle:"white"};p.push(D),h=D.id,z()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let q=new Date,O=`${String(q.getHours()).padStart(2,"0")}:${String(q.getMinutes()).padStart(2,"0")}`;L();let N=Math.max(1,Math.sqrt(Math.max(G.width,G.height)/720)),j=Math.round(22*N);x.font=`bold ${j}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let J=x.measureText(O),F=Math.round(J.width+68*N),D=Math.round(48*N),Y={id:`clock_${Date.now()}`,type:"clock",text:O,x:G.width/2-F/2,y:G.height/2-D/2,width:F,height:D,rotation:0,color:g==="#ffffff"?"#38bdf8":g,fontSize:j,cardStyle:"dark"};p.push(Y),h=Y.id,z()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{u=(u+90)%360,P()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(v.length>0){let q=v.pop();p.length=0,p.push(...q.objects),y.length=0,y.push(...q.strokes),h=null,z()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Qe(),o&&o()});let $t=()=>{h=null,z();let q=G.toDataURL("image/jpeg",.9),O=re.value.trim(),N=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Qe(),n({dataUrl:q,filename:N,caption:O})};i.querySelector("#wa-btn-send")?.addEventListener("click",$t),re.addEventListener("keydown",q=>{q.key==="Enter"&&(q.preventDefault(),$t())});function Qe(){G.removeEventListener("mousedown",je),window.removeEventListener("mousemove",Ve),window.removeEventListener("mouseup",ft),G.removeEventListener("touchstart",je),window.removeEventListener("touchmove",Ve),window.removeEventListener("touchend",ft),i.remove()}P(),window.addEventListener("resize",P,{once:!0}),re.focus()}}function be(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var uo=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Un(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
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
  `,document.body.appendChild(n);let o=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",o),n.addEventListener("click",T=>{T.target===n&&o()});let i="config",a=null,s=!1,r=0,u=[],g=[],l="",b=null,p=()=>{n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.classList.toggle("active",T.dataset.tab===i)})},y=async()=>{let T=await t("/api/bot/settings");a=T.settings,s=!!T.aiConfigured,r=Number(T.tokensUsedToday||0);let _=n.querySelector("#bot-studio-subtitle");_&&(_.textContent=`Tenant: ${a.tenantId} \xB7 Tokens hoy: ${r.toLocaleString()}`);let C=n.querySelector("#bot-studio-badges");C&&(C.innerHTML=`
        <span class="bot-studio-badge ${a.enabled?"is-ok":""}">${a.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},v=async()=>{a||await y();let T=a,_=T.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},C=n.querySelector("#bot-studio-body");C.innerHTML=`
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
            <input type="text" id="bot-name" value="${be(T.botName)}" style="padding:0.5rem 0.65rem;" />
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
            ${["whatsapp","facebook","instagram"].map(B=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${B}" ${(T.channels||[]).includes(B)?"checked":""} /> ${B.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${be(T.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${uo.map(B=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${B.id}" ${(_.days||[]).includes(B.id)?"checked":""} /> ${B.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${be(_.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${be(_.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${be(_.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${be(T.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${be((T.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,C.querySelector("#bot-config-form")?.addEventListener("submit",async B=>{B.preventDefault();let X=Array.from(C.querySelectorAll('input[name="bot-channels"]:checked')).map(Z=>Z.value),I=Array.from(C.querySelectorAll('input[name="bot-days"]:checked')).map(Z=>Number(Z.value)),te={enabled:C.querySelector("#bot-enabled").checked,aiEnabled:C.querySelector("#bot-ai-enabled").checked,botName:C.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(C.querySelector("#bot-pause-min").value||30),debounceMs:Number(C.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(C.querySelector("#bot-rate-limit").value||20),channels:X,personaPrompt:C.querySelector("#bot-persona").value,outOfHoursMessage:C.querySelector("#bot-ooh-msg").value,handoffKeywords:C.querySelector("#bot-handoff-kw").value.split(",").map(Z=>Z.trim()).filter(Boolean),businessHours:{days:I,start:C.querySelector("#bot-bh-start").value||"08:00",end:C.querySelector("#bot-bh-end").value||"20:00",timezone:C.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:_.holidays||[]}};a=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(te)})).settings;let pe=C.querySelector("#bot-config-msg");pe&&(pe.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},h=async()=>{u=(await t("/api/bot/kb/articles")).articles||[];let _=n.querySelector("#bot-studio-body");_.innerHTML=`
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
          ${u.map(C=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${be(C.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${be(C.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${C.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${be(C.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,_.querySelector("#kb-new-form")?.addEventListener("submit",async C=>{C.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:_.querySelector("#kb-new-title").value,category:_.querySelector("#kb-new-category").value,content:_.querySelector("#kb-new-content").value,keywords:_.querySelector("#kb-new-keywords").value})}),await h()}),_.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let C=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${C.articles} art\xEDculos, ${C.chunks} fragmentos.`)}),_.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let C=_.querySelector("#kb-search-input").value.trim();if(!C)return;let B=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:C})}),X=_.querySelector("#kb-search-results");X.style.display="block",X.innerHTML=(B.hits||[]).length?B.hits.map(I=>`<div style="margin-bottom:0.4rem;"><strong>${be(I.title)}</strong> (${I.score}): ${be(I.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),_.querySelectorAll(".btn-kb-del").forEach(C=>{C.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${C.dataset.id}`,{method:"DELETE"}),await h()})})},A=async()=>{let[T,_]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),C=T.claims||[],B=_.tickets||[],X=n.querySelector("#bot-studio-body");X.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${C.length})</h4>
          ${C.length===0?`<div class="bot-empty-state">${w("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${C.map(I=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${I.id} \xB7 ${be(I.customer_name)}</strong> (${be(String(I.method||"").toUpperCase())}) \u2014 <strong>${Number(I.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${be(I.operation_code||"-")} \xB7 Estado: <strong>${be(I.status)}</strong></div>
                      </div>
                      ${I.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${I.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${I.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${be(I.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${B.length})</h4>
          ${B.length===0?`<div class="bot-empty-state">${w("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${B.map(I=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${I.id} \xB7 ${be(I.subject)}</strong> (${be(I.customer_name)})
                        <div class="bot-studio-subtitle">${be(I.category)} \xB7 Estado: <strong>${be(I.status)}</strong></div>
                      </div>
                      ${I.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${I.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,X.querySelectorAll(".btn-claim-act").forEach(I=>{I.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${I.dataset.id}`,{method:"PUT",body:JSON.stringify({status:I.dataset.status})}),await A()})}),X.querySelectorAll(".btn-ticket-resolve").forEach(I=>{I.addEventListener("click",async()=>{await t(`/api/bot/tickets/${I.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await A()})})},H=()=>{let T=n.querySelector("#bot-studio-body");T.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${g.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':g.map(_=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${_.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${be(_.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,T.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{g=[],l="",b=null,H()}),T.querySelector("#sim-form")?.addEventListener("submit",async _=>{_.preventDefault();let C=T.querySelector("#sim-input"),B=T.querySelector("#sim-phone").value.trim(),X=C.value.trim();if(!X)return;C.value="";let I=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:X,phone:B,customerId:b,pendingFlow:l,history:g})});g.push({senderType:"contact",body:X});let te=I.decision||{},V=te.handoff?`[Traspaso a humano: ${te.reason||""}]`:te.text||"(sin respuesta)";g.push({senderType:"bot",body:V}),l=I.nextPendingFlow||"",b=I.nextCustomerId??b,H();let pe=n.querySelector("#sim-trace");pe&&(pe.textContent=`Ruta: ${te.path} \xB7 Intenci\xF3n: ${te.intent} \xB7 Herramientas: ${(te.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${te.tokens||0} \xB7 Latencia: ${I.latencyMs}ms`)})},c=async()=>{let _=(await t("/api/bot/runs?limit=30")).runs||[],C=n.querySelector("#bot-studio-body");C.innerHTML=_.length?`<div style="display:grid;gap:0.5rem;">${_.map(B=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${B.conversation_id??"-"} \xB7 ${be(B.path)} (${be(B.intent)})</strong>
                <span class="bot-studio-subtitle">${B.tokens||0} tok \xB7 ${B.latency_ms||0}ms</span>
              </div>
              ${B.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${be(B.reply_text.slice(0,180))}</div>`:""}
              ${B.error?`<div style="color:#ef4444;margin-top:0.25rem;">${be(B.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${w("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},k=async T=>{i=T,p(),T==="config"?await v():T==="kb"?await h():T==="ops"?await A():T==="sim"?H():await c()};n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.addEventListener("click",()=>{k(T.dataset.tab)})}),await y(),await k("config")}function W(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function ue(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",o={"Content-Type":"application/json",...e.headers};n&&!o.Authorization&&(o.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:o}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error(a?.error||a?.message||`HTTP ${i.status}`);return a}function Wn(t,e){let n=e?"":"disabled",o=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,a=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(v,h)=>{let A=a.filter(c=>c.platform===v),H=[`<option value="">\u2014 Seleccionar cuenta ${v} \u2014</option>`,...A.map(c=>`<option value="${W(c.id)}" ${c.id===h?"selected":""}>${W(c.display_name||c.name||c.phone_number||c.username||c.id)} (${W(c.status||"active")})</option>`)];return h&&!A.some(c=>c.id===h)&&H.push(`<option value="${W(h)}" selected>${W(h)}</option>`),H.join("")},r=t.octuvia_whatsapp_account_id||"",u=t.octuvia_facebook_account_id||"",g=t.octuvia_instagram_account_id||"",l=a.filter(v=>v.platform==="whatsapp"),b=a.find(v=>v.id===u),p=a.find(v=>v.id===g),y=l.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${l.map(v=>{let h=v.id===r,A=v.display_name||v.name||v.phone_number||v.id,H=v.phone_number&&v.phone_number!==A?v.phone_number:"",c=v.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${h?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${c?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${W(A)}</span>
                    ${h?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${W(H||v.id)}${v.quality_rating?` \xB7 ${W(v.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${W(v.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${W(v.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${W(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${W(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${W(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${W(i)}</code>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${l.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${r||l.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${l.length>1?`${l.length} l\xEDneas`:r||l.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${y}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",r)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${W(r)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${W(b?.display_name||b?.name||"Mensajes, Comentarios y Leads")}</span>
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
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${W(u)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${W(p?.username||p?.display_name||"DMs, Historias y Menciones")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${g?"on":"off"}">
              <span class="status-dot"></span>
              <span>${g?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account">Cuenta Instagram (acc_\u2026)</label>
            <select id="octuvia-ig-account" class="form-control" ${n}>
              ${s("instagram",g)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${W(g)}" ${n} />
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
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${W(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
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
  `}function Vn(t){let e=document.getElementById("octuvia-status-feedback"),n=(l,b="info")=>{e&&(e.textContent=l,e.style.color=b==="error"?"#ef4444":b==="success"?"#10b981":"var(--text-muted)"),t.notify?.(l,b)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let l=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(l),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${l}`,"info")}});let o=(l,b)=>{let p=document.getElementById(l),y=document.getElementById(b);p?.addEventListener("change",()=>{y&&p.value&&(y.value=p.value)})};o("octuvia-wa-account","octuvia-wa-account-manual"),o("octuvia-fb-account","octuvia-fb-account-manual"),o("octuvia-ig-account","octuvia-ig-account-manual");let i=(l,b)=>document.getElementById(b)?.value?.trim()||document.getElementById(l)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let l={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await ue("/api/octuvia/config",{method:"PUT",body:JSON.stringify(l)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(l){n(`Error guardando Octuvia: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let l=await ue("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${l.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(l){n(`Error de conexi\xF3n: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let l=await ue("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${l.accounts?.length||0} cuentas, ${l.syncedConversations||0} conversaciones, ${l.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(l){n(`Error al sincronizar: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let l=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let b=await ue("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:l,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${b.id||"ok"}) en ${l}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(l){n(`Error registrando webhook: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let b=(await ue("/api/octuvia/webhook-endpoints"))?.data||[],p=b.find(y=>String(y.url||"").includes(window.location.host))||b[0];if(!p?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await ue(`/api/octuvia/webhook-endpoints/${encodeURIComponent(p.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${p.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(l){n(`Error probando webhook: ${l.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(l=>{l.addEventListener("click",async()=>{let b=l.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${b}...`);let p=b==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,y=await ue("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:b,...p?{onboarding:p}:{}})});y?.url?(window.open(y.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${b} (${y.id||""}).`,"success")):n(`Connect link creado (${y.id||"ok"}).`,"success")}catch(p){n(`Error creando connect link: ${p.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(l=>{l.addEventListener("click",async()=>{let b=l.dataset.channel||"",p=b==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):b==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${b||"Octuvia"}...`);let y=await ue("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...p?{accountId:p}:{}})});n(`Sincronizado (${b}): ${y.syncedConversations||0} conversaciones, ${y.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(y){n(`Error sincronizando ${b}: ${y.message}`,"error")}})});let a=async l=>{if(!l){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await ue(`/api/octuvia/accounts/${encodeURIComponent(l)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(b){n(`Error al reconectar: ${b.message}`,"error")}},s=async l=>{if(!l){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let b=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),p=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),y=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(b||p)&&await ue(`/api/octuvia/accounts/${encodeURIComponent(l)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...b?{about:b}:{},...p?{description:p}:{}})}),y&&await ue(`/api/octuvia/accounts/${encodeURIComponent(l)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:y})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(v){n(`Error actualizando perfil WA: ${v.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let l=window.prompt("WhatsApp Business Account ID (waba_id):");if(!l)return;let b=window.prompt("Phone Number ID (phone_number_id):");if(!b)return;let p=window.prompt("System User Access Token (access_token):");if(!p)return;let y=window.prompt("Meta App Secret (app_secret):");if(!y)return;let v=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await ue("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:l,phone_number_id:b,access_token:p,app_secret:y,name:v})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(h){n(`Error conectando credenciales: ${h.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{a(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(l=>{l.addEventListener("click",()=>{a(l.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(l=>{l.addEventListener("click",()=>{s(l.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Dt()});let r=document.getElementById("vps-storage-feedback"),u=(l,b="info")=>{r&&(r.textContent=l,r.style.color=b==="error"?"#ef4444":b==="success"?"#10b981":"var(--text-muted)"),t.notify?.(l,b)},g=async()=>{if(document.getElementById("vps-media-storage-card"))try{let l=await ue("/api/media/storage/stats"),b=l?.stats,p=l?.settings;if(b){let y=document.getElementById("vps-storage-summary-pill");y&&(y.innerHTML=`<span class="status-dot"></span><span>${b.totalFiles} archivos \xB7 ${b.totalMB} MB en VPS</span>`);let v=T=>T?`${T.count} (${T.mb} MB)`:"0 (0 MB)",h=document.getElementById("vps-stat-image"),A=document.getElementById("vps-stat-video"),H=document.getElementById("vps-stat-audio"),c=document.getElementById("vps-stat-document"),k=document.getElementById("vps-stat-other");if(h&&(h.textContent=v(b.byType?.image)),A&&(A.textContent=v(b.byType?.video)),H&&(H.textContent=v(b.byType?.audio)),c&&(c.textContent=v(b.byType?.document)),k){let T=b.byType?.sticker||{count:0,mb:0},_=b.byType?.other||{count:0,mb:0};k.textContent=`${T.count+_.count} (${Number((T.mb+_.mb).toFixed(2))} MB)`}}if(p){let y=document.getElementById("vps-media-enabled"),v=document.getElementById("vps-media-compress"),h=document.getElementById("vps-media-public-url"),A=document.getElementById("vps-auto-cleanup-enabled"),H=document.getElementById("vps-auto-cleanup-days");y&&(y.checked=p.vpsStorageEnabled!==!1),v&&(v.checked=p.compressEnabled!==!1),h&&(h.value=p.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),A&&(A.checked=!!p.autoCleanupEnabled),H&&p.autoCleanupDays&&(H.value=String(p.autoCleanupDays));let c=new Set(p.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(k=>{let T=k;T.checked=c.has(T.value)})}}catch{let l=document.getElementById("vps-storage-summary-pill");l&&(l.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};g(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{u("Guardando ajustes de almacenamiento VPS...");let l=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(p=>{let y=p;y.checked&&l.push(y.value)});let b={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:l};await ue("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(b)}),u("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await g()}catch(l){u(`Error guardando ajustes VPS: ${l.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let l=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),b=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(y=>{let v=y;v.checked&&b.push(v.value)}),b.length===0){u("Selecciona al menos un tipo de archivo para limpiar.","error");return}let p=l===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${l} d\xEDas`;if(window.confirm(`\xBFEliminar ${p} (${b.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{u("Eliminando archivos antiguos del VPS...");let y=await ue("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:l,types:b})});u(`Limpieza completada: ${y.deletedFiles||0} archivo(s) eliminado(s), ${y.freedMB||0} MB liberados.`,"success"),await g()}catch(y){u(`Error en limpieza manual: ${y.message}`,"error")}})}function Nt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",o=document.createElement("div");o.id="octuvia-rich-modal",o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",o.innerHTML=`
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:1.25rem;box-shadow:0 24px 60px rgba(0,0,0,0.3);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;font-size:1.05rem;">Mensaje Avanzado Octuvia (${W(t.channel.toUpperCase())})</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Destinatario: ${W(t.contact_name)} (${W(t.contact_handle)})</p>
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
  `,document.body.appendChild(o);let i="interactive",a=()=>o.remove();o.querySelector("#oct-rich-close")?.addEventListener("click",a),o.querySelector("#oct-rich-cancel")?.addEventListener("click",a),o.addEventListener("click",r=>{r.target===o&&a()});let s=async()=>{let r=o.querySelector("#oct-tpl-select");if(r)try{let u=await ue("/api/octuvia/config"),g=t.octuvia_account_id||u?.config?.whatsappAccountId||"";if(!g){r.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let b=(await ue(`/api/octuvia/accounts/${encodeURIComponent(g)}/templates`))?.data||[];if(!b.length){r.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}r.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+b.map(p=>`<option value="${W(p.id)}" data-name="${W(p.name)}" data-lang="${W(p.language)}">${W(p.name)} (${W(p.language)} \xB7 ${W(p.status||"")})</option>`).join("")}catch{r.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};o.querySelector("#oct-tpl-reload")?.addEventListener("click",s),o.querySelectorAll(".js-oct-rich-tab").forEach(r=>{r.addEventListener("click",()=>{i=r.dataset.tab||"interactive",o.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.classList.toggle("btn-primary",u===r),u.classList.toggle("btn-secondary",u!==r)}),["interactive","template","location","contacts"].forEach(u=>{let g=o.querySelector(`#oct-rich-pane-${u}`);g&&(g.style.display=u===i?"block":"none")}),i==="template"&&s()})}),o.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let r=o.querySelector("#oct-rich-error");r.textContent="";try{let u={};if(i==="interactive"){let g=o.querySelector("#oct-int-type").value,l=o.querySelector("#oct-int-body").value.trim(),p=o.querySelector("#oct-int-items").value.split(`
`).map(y=>y.trim()).filter(Boolean).map((y,v)=>{let[h,A]=y.split("|").map(H=>H.trim());return{title:h||`Opci\xF3n ${v+1}`,val:A||`OPT_${v+1}`}});if(u.message_type="interactive",u.body=l,g==="quick_replies")u.interactive={type:"quick_replies",body:l||"Elige una opci\xF3n:",quick_replies:p.map(y=>({title:y.title.slice(0,20),payload:y.val}))};else if(g==="button_template")u.interactive={type:"button_template",body:l||"Elige una opci\xF3n:",buttons:p.slice(0,3).map(y=>/^https?:\/\//i.test(y.val)?{type:"web_url",title:y.title.slice(0,20),url:y.val}:{type:"postback",title:y.title.slice(0,20),payload:y.val})};else if(g==="generic_template")u.interactive={type:"generic_template",cards:p.slice(0,10).map(y=>({title:y.title,subtitle:l||void 0,buttons:[/^https?:\/\//i.test(y.val)?{type:"web_url",title:"Abrir",url:y.val}:{type:"postback",title:"Seleccionar",payload:y.val}]}))};else if(g==="cta_url"){let y=p[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};u.interactive={type:"cta_url",body:l||"Visita el enlace:",display_text:y.title,url:y.val}}else g==="list"?u.interactive={type:"list",body:l||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:p.slice(0,10).map(y=>({id:y.val,title:y.title.slice(0,24)}))}]}:u.interactive={type:"buttons",body:l||"Elige una opci\xF3n:",buttons:p.slice(0,3).map(y=>({id:y.val,title:y.title.slice(0,20)}))}}else if(i==="template"){let g=o.querySelector("#oct-tpl-select").value,l=o.querySelector("#oct-tpl-name").value.trim(),b=o.querySelector("#oct-tpl-lang").value.trim()||"es",p=o.querySelector("#oct-tpl-params").value.split(`
`).map(y=>y.trim()).filter(Boolean);if(!g&&!l){r.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}u.message_type="template",u.template=g?{id:g,body_parameters:p}:{name:l,language:b,body_parameters:p}}else if(i==="location"){let g=Number(o.querySelector("#oct-loc-lat").value),l=Number(o.querySelector("#oct-loc-lng").value);if(!Number.isFinite(g)||!Number.isFinite(l)){r.textContent="Ingresa latitud y longitud v\xE1lidas.";return}u.message_type="location",u.location={latitude:g,longitude:l,name:o.querySelector("#oct-loc-name").value.trim()||void 0,address:o.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let g=o.querySelector("#oct-ctc-name").value.trim(),l=o.querySelector("#oct-ctc-phone").value.trim();if(!g||!l){r.textContent="Nombre y tel\xE9fono son obligatorios.";return}let b=o.querySelector("#oct-ctc-email").value.trim(),p=o.querySelector("#oct-ctc-org").value.trim();u.message_type="contacts",u.contacts=[{name:{formatted_name:g,first_name:g.split(" ")[0]},phones:[{phone:l,type:"WORK"}],...b?{emails:[{email:b,type:"WORK"}]}:{},...p?{org:{company:p}}:{}}]}await ue(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(u)}),a(),await e()}catch(u){r.textContent=u.message||"Error al enviar mensaje"}})}function Dt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async o=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(o==="comments"){let a=(await ue("/api/octuvia/comments?limit=25"))?.data||[];if(!a.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=a.map(s=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${W(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${W(s.platform||"")} \xB7 ${W(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${W(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${W(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${W(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${W(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${W(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${W(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let r=s.dataset.id,u=s.dataset.act;try{if(u==="reply"||u==="private"){let g=window.prompt(u==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!g)return;await ue(`/api/octuvia/comments/${encodeURIComponent(r)}/${u==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:g})})}else u==="delete"?await ue(`/api/octuvia/comments/${encodeURIComponent(r)}`,{method:"DELETE"}):await ue(`/api/octuvia/comments/${encodeURIComponent(r)}/${u}`,{method:"POST"});n("comments")}catch(g){window.alert(g.message)}})})}else if(o==="mentions"){let a=(await ue("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${W(s.author?.username||s.author?.name||s.id)}</strong> (${W(s.platform||"")})
                  <p style="margin:0.35rem 0;">${W(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${W(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let r=s.dataset.id,u=window.prompt("Respuesta a la menci\xF3n:");u&&await ue(`/api/octuvia/mentions/${encodeURIComponent(r)}/replies`,{method:"POST",body:JSON.stringify({text:u})}).catch(g=>window.alert(g.message))})})}else if(o==="leads"){let a=(await ue("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${W(s.id)}</strong> \xB7 Form: ${W(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${W(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(o==="conversions"){let a=(await ue("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${W(s.event_name||s.id)}</strong> \u2014 Estado: ${W(s.status||"")} \xB7 Valor: ${W(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(o==="events"){let a=(await ue("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${W(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${W(s.platform||"")} \xB7 ${W(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(o==="diagnostics"){let a=(await ue("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=a.length?a.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${W(s.method||"")} ${W(s.path||"")}</strong> \xB7 HTTP ${W(s.status_code||s.status||"")} \xB7 <code>${W(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${W(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(o=>{o.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===o),i.classList.toggle("btn-secondary",i!==o)}),n(o.dataset.tab||"comments")})}),n("comments")}function Gn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Jn(t,e=.992){return t/1e3*e/(1-e)}function Kn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Xn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",a=>{a.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let o=a=>{e.classList.contains("is-open")&&!e.contains(a.target)&&a.target!==t&&!t.contains(a.target)&&n()},i=a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",o),document.addEventListener("keydown",i)}function Yn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0,r=0,u=!1,g=!1,l=(p=!0)=>{e.style.transition=p?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",p=>{if(window.innerWidth>960||p.touches.length!==1)return;let y=p.touches[0];y.clientX>34||(n=!0,u=!1,g=!1,o=y.clientX,i=y.clientY,a=o,s=performance.now(),r=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",p=>{if(!n||p.touches.length!==1)return;let y=p.touches[0],v=y.clientX-o,h=y.clientY-i;if(!u){if(Math.abs(h)>Math.abs(v)&&Math.abs(h)>10){n=!1,l(!1);return}if(v>10&&Math.abs(v)>Math.abs(h)*1.2)u=!0,e.classList.add("is-edge-dragging");else return}let A=performance.now(),H=Math.max(1,A-s);r=(y.clientX-a)/H*1e3,a=y.clientX,s=A;let c=Math.max(0,v),k=Math.max(280,e.clientWidth||window.innerWidth),T=c>k*.85?k*.85+Gn(c-k*.85,k):c;!g&&T>k*.28&&(g=!0,Kn()),e.style.transform=`translate3d(${T}px, 0, 0)`},{passive:!0});let b=()=>{if(!n)return;if(n=!1,!u){l(!1);return}let p=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,a-o)+Jn(r,.99)>p*.34||r>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${p}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{l(!1),t()},210)):l(!0)};e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,l(!0)},{passive:!0})}function Qn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,o=0,i=0,a=0,s=0;e.addEventListener("touchstart",u=>{if(u.touches.length!==1)return;let g=e.getBoundingClientRect(),l=u.touches[0];l.clientY-g.top>72||(n=!0,o=l.clientY,i=o,a=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",u=>{if(!n||u.touches.length!==1)return;let g=u.touches[0],l=g.clientY-o,b=performance.now(),p=Math.max(1,b-a);s=(g.clientY-i)/p*1e3,i=g.clientY,a=b;let y=Math.max(240,e.clientHeight||400),v=l<0?Gn(l,y,.25):l;e.style.transform=`translate3d(0, ${v}px, 0)`},{passive:!0});let r=()=>{if(!n)return;n=!1,i-o+Jn(s,.99)>110||s>540?(Kn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",r,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function cn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let o=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(o&&o.length>=2)return(o[0][0]+o[1][0]).toUpperCase();if(o&&o.length===1)return o[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function Zn(t,e=new Date){let n=a=>new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let a=t.toLocaleDateString("es-PE",{weekday:"long"});return a.charAt(0).toUpperCase()+a.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function ea(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Ft(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function ln(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var po=1,mo=1,dt="emoji",xt="keyvalue",mn="favorites",go="tokens",oa="tokens",yo="unicode",ia="count",bo="group",fo="order",sa="group-order",dn="eTag",Vt="url",ta="skinTone",Et="readonly",gn="readwrite",ra="skinUnicodes",ho="skinUnicodes",vo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",wo="en";function xo(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function na(t){return xo(t,e=>e.unicode)}function Eo(t){function e(n,o,i){let a=o?t.createObjectStore(n,{keyPath:o}):t.createObjectStore(n);if(i)for(let[s,[r,u]]of Object.entries(i))a.createIndex(s,r,{multiEntry:u});return a}e(xt),e(dt,yo,{[oa]:[go,!0],[sa]:[[bo,fo]],[ra]:[ho,!0]}),e(mn,void 0,{[ia]:[""]})}var un={},Wt={},Gt={};function ca(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function ko(t){let e=await new Promise((n,o)=>{let i=indexedDB.open(t,po);un[t]=i,i.onupgradeneeded=a=>{a.oldVersion<mo&&Eo(i.result)},ca(n,o,i)});return e.onclose=()=>yn(t),e}function To(t){return Wt[t]||(Wt[t]=ko(t)),Wt[t]}function Ze(t,e,n,o){return new Promise((i,a)=>{let s=t.transaction(e,n,{durability:"relaxed"}),r=typeof e=="string"?s.objectStore(e):e.map(g=>s.objectStore(g)),u;o(r,s,g=>{u=g}),s.oncomplete=()=>i(u),s.onerror=()=>a(s.error)})}function yn(t){let e=un[t],n=e&&e.result;if(n){n.close();let o=Gt[t];if(o)for(let i of o)i()}delete un[t],delete Wt[t],delete Gt[t]}function So(t){return new Promise((e,n)=>{yn(t);let o=indexedDB.deleteDatabase(t);ca(e,n,o)})}function $o(t,e){let n=Gt[t];n||(n=Gt[t]=[]),n.push(e)}var Lo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function wt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Lo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Mo=2;function la(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Mo)}function Co(t){return t.map(({annotation:n,emoticon:o,group:i,order:a,shortcodes:s,skins:r,tags:u,emoji:g,version:l})=>{let b=[...new Set(la([...(s||[]).map(wt).flat(),...(u||[]).map(wt).flat(),...wt(n),o]))].sort(),p={annotation:n,group:i,order:a,tags:u,tokens:b,unicode:g,version:l};if(o&&(p.emoticon=o),s&&(p.shortcodes=s),r){p.skinTones=[],p.skinUnicodes=[],p.skinVersions=[];for(let{tone:y,emoji:v,version:h}of r)p.skinTones.push(y),p.skinUnicodes.push(v),p.skinVersions.push(h)}return p})}function da(t,e,n,o){t[e](n).onsuccess=i=>o&&o(i.target.result)}function lt(t,e,n){da(t,"get",e,n)}function ua(t,e,n){da(t,"getAll",e,n)}function bn(t){t.commit&&t.commit()}function jo(t,e){let n=t[0];for(let o=1;o<t.length;o++){let i=t[o];e(n)>e(i)&&(n=i)}return n}function pa(t,e){let n=jo(t,i=>i.length),o=[];for(let i of n)t.some(a=>a.findIndex(s=>e(s)===e(i))===-1)||o.push(i);return o}async function Io(t){return!await fn(t,xt,Vt)}async function _o(t,e,n){let[o,i]=await Promise.all([dn,Vt].map(a=>fn(t,xt,a)));return o===n&&i===e}async function Ao(t,e){return Ze(t,dt,Et,(o,i,a)=>{let s,r=()=>{o.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=u=>{let g=u.target.result;for(let l of g)if(s=l.unicode,e(l))return a(l);if(g.length<50)return a();r()}};r()})}async function ma(t,e,n,o){{let i=Co(e);await Ze(t,[dt,xt],gn,([a,s],r)=>{let u,g,l=0;function b(){++l===2&&p()}function p(){if(!(u===o&&g===n)){a.clear();for(let y of i)a.put(y);s.put(o,dn),s.put(n,Vt),bn(r)}}lt(s,dn,y=>{u=y,b()}),lt(s,Vt,y=>{g=y,b()})})}}async function Bo(t,e){return Ze(t,dt,Et,(n,o,i)=>{let a=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);ua(n.index(sa),a,i)})}async function ga(t,e){let n=la(wt(e));return n.length?Ze(t,dt,Et,(o,i,a)=>{let s=[],r=()=>{s.length===n.length&&u()},u=()=>{let g=pa(s,l=>l.unicode);a(g.sort((l,b)=>l.order<b.order?-1:1))};for(let g=0;g<n.length;g++){let l=n[g],b=g===n.length-1?IDBKeyRange.bound(l,l+"\uFFFF",!1,!0):IDBKeyRange.only(l);ua(o.index(oa),b,p=>{s.push(p),r()})}}):[]}async function Ho(t,e){let n=await ga(t,e);return n.length?n.filter(o=>(o.shortcodes||[]).map(a=>a.toLowerCase()).includes(e.toLowerCase()))[0]||null:await Ao(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function qo(t,e){return Ze(t,dt,Et,(n,o,i)=>lt(n,e,a=>{if(a)return i(a);lt(n.index(ra),e,s=>i(s||null))}))}function fn(t,e,n){return Ze(t,e,Et,(o,i,a)=>lt(o,n,a))}function Po(t,e,n,o){return Ze(t,e,gn,(i,a)=>{i.put(o,n),bn(a)})}function Ro(t,e){return Ze(t,mn,gn,(n,o)=>lt(n,e,i=>{n.put((i||0)+1,e),bn(o)}))}function Oo(t,e,n){return n===0?[]:Ze(t,[mn,dt],Et,([o,i],a,s)=>{let r=[];o.index(ia).openCursor(void 0,"prev").onsuccess=u=>{let g=u.target.result;if(!g)return s(r);function l(y){if(r.push(y),r.length===n)return s(r);g.continue()}let b=g.primaryKey,p=e.byName(b);if(p)return l(p);lt(i,b,y=>{if(y)return l(y);g.continue()})}})}var Ut="";function zo(t,e){let n=new Map;for(let i of t){let a=e(i);for(let s of a){let r=n;for(let g=0;g<s.length;g++){let l=s.charAt(g),b=r.get(l);b||(b=new Map,r.set(l,b)),r=b}let u=r.get(Ut);u||(u=[],r.set(Ut,u)),u.push(i)}}return(i,a)=>{let s=n;for(let g=0;g<i.length;g++){let l=i.charAt(g),b=s.get(l);if(b)s=b;else return[]}if(a)return s.get(Ut)||[];let r=[],u=[s];for(;u.length;){let l=[...u.shift().entries()].sort((b,p)=>b[0]<p[0]?-1:1);for(let[b,p]of l)b===Ut?r.push(...p):u.push(p)}return r}}var No=["name","url"];function Do(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||No.some(o=>!(o in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function aa(t){Do(t);let e=(p,y)=>p.name.toLowerCase()<y.name.toLowerCase()?-1:1,n=t.sort(e),i=zo(t,p=>{let y=new Set;if(p.shortcodes)for(let v of p.shortcodes)for(let h of wt(v))y.add(h);return y}),a=p=>i(p,!0),s=p=>i(p,!1),r=p=>{let y=wt(p),v=y.map((h,A)=>(A<y.length-1?a:s)(h));return pa(v,h=>h.name).sort(e)},u=new Map,g=new Map;for(let p of t){g.set(p.name.toLowerCase(),p);for(let y of p.shortcodes||[])u.set(y.toLowerCase(),p)}return{all:n,search:r,byShortcode:p=>u.get(p.toLowerCase()),byName:p=>g.get(p.toLowerCase())}}var Fo=typeof wrappedJSObject<"u";function Ct(t){if(!t)return t;if(Fo&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function ya(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Uo=["annotation","emoji","group","order","version"];function Wo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Uo.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function ba(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function Vo(t){let e=await fetch(t,{method:"HEAD"});ba(e,t);let n=e.headers.get("etag");return ya(n),n}async function pn(t){let e=await fetch(t);ba(e,t);let n=e.headers.get("etag");ya(n);let o=await e.json();return Wo(o),[n,o]}function Go(t){for(var e="",n=new Uint8Array(t),o=n.byteLength,i=-1;++i<o;)e+=String.fromCharCode(n[i]);return e}function Jo(t){for(var e=t.length,n=new ArrayBuffer(e),o=new Uint8Array(n),i=-1;++i<e;)o[i]=t.charCodeAt(i);return n}async function fa(t){let e=JSON.stringify(t),n=Jo(e),o=await crypto.subtle.digest("SHA-1",n),i=Go(o);return btoa(i)}async function Ko(t,e){let n,o=await Vo(e);if(!o){let i=await pn(e);o=i[0],n=i[1],o||(o=await fa(n))}await _o(t,e,o)||(n||(n=(await pn(e))[1]),await ma(t,n,e,o))}async function Xo(t,e){let[n,o]=await pn(e);n||(n=await fa(o)),await ma(t,o,e,n)}async function Yo(t,e){try{await Ko(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var jt=class{constructor({dataSource:e=vo,locale:n=wo,customEmoji:o=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=aa(o),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await To(this._dbName);$o(this._dbName,this._clear);let n=this.dataSource;await Io(e)?await Xo(e,n):this._lazyUpdate=Yo(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return ln(e),await this.ready(),na(await Bo(this._db,e)).map(Ct)}async getEmojiBySearchQuery(e){Ft(e),await this.ready();let n=this._custom.search(e),o=na(await ga(this._db,e)).map(Ct);return[...n,...o]}async getEmojiByShortcode(e){Ft(e),await this.ready();let n=this._custom.byShortcode(e);return n||Ct(await Ho(this._db,e))}async getEmojiByUnicodeOrName(e){Ft(e),await this.ready();let n=this._custom.byName(e);return n||Ct(await qo(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await fn(this._db,xt,ta)||0}async setPreferredSkinTone(e){return ln(e),await this.ready(),Po(this._db,xt,ta,e)}async incrementFavoriteEmojiCount(e){return Ft(e),await this.ready(),Ro(this._db,e)}async getTopFavoriteEmoji(e){return ln(e),await this.ready(),(await Oo(this._db,this._custom,e)).map(Ct)}set customEmoji(e){this._custom=aa(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await yn(this._dbName)}async delete(){await this._shutdown(),await So(this._dbName)}};var Sn=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),hn=Sn.slice(1),Qo=2,ha=6,La=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function va(t){return t.unicode.includes("\u200D")}var Zo={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},ei=1e3,ti="\u{1F590}\uFE0F",ni=8,ai=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Ma='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',oi=(t,e)=>t<e?-1:t>e?1:0,wa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});return o.textBaseline="top",o.font=`100px ${Ma}`,o.fillStyle=e,o.scale(.01,.01),o.fillText(t,0,0),o.getImageData(0,0,1,1).data},ii=(t,e)=>{let n=[...t].join(","),o=[...e].join(",");return n===o&&!n.startsWith("0,0,0,")};function si(t){let e=wa(t,"#000"),n=wa(t,"#fff");return e&&n&&ii(e,n)}function ri(){let t=Object.entries(Zo);try{for(let[e,n]of t)if(si(e))return n}catch{}return t[0][1]}var vn,wn=()=>(vn||(vn=new Promise(t=>La(()=>t(ri())))),vn),$n=new Map,ci="\uFE0F",li="\uD83C",di="\u200D",ui=127995,pi=57339;function mi(t,e){if(e===0)return t;let n=t.indexOf(di);return n!==-1?t.substring(0,n)+String.fromCodePoint(ui+e-1)+t.substring(n):(t.endsWith(ci)&&(t=t.substring(0,t.length-1)),t+li+String.fromCodePoint(pi+e-1))}function Xe(t){t.preventDefault(),t.stopPropagation()}function xn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Ca(t,e){let n=new Set,o=[];for(let i of t){let a=e(i);n.has(a)||(n.add(a),o.push(i))}return o}function gi(t,e){let n=o=>{let i={};for(let a of o)typeof a.tone=="number"&&a.version<=e&&(i[a.tone]=a.unicode);return i};return t.map(({unicode:o,skins:i,shortcodes:a,url:s,name:r,category:u,annotation:g})=>({unicode:o,name:r,shortcodes:a,url:s,category:u,annotation:g,id:o||r,skins:i&&n(i)}))}var Kt=requestAnimationFrame,yi=typeof ResizeObserver=="function";function bi(t,e,n){let o;yi?(o=new ResizeObserver(n),o.observe(t)):Kt(n),e.addEventListener("abort",()=>{o&&o.disconnect()})}function xa(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var fi="\u{1F600}",En,ut;function Ea(t,e,n){let o=xa(e);if(!o){if(!ut){ut=n.cloneNode(!0);let i=getComputedStyle(n);for(let a of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ut.style.setProperty(a,i.getPropertyValue(a),"important")}try{return document.body.appendChild(ut),ut.firstChild.nodeValue=t,xa(ut)}finally{ut.remove()}}return o}function hi(t,e,n){let o=!0;for(let i of t){let a=n(i);if(!a)continue;typeof En>"u"&&(En=Ea(fi,e,e));let r=Ea(i.unicode,a,e)/1.8<En;$n.set(i.unicode,r),r||(o=!1)}return o}function vi(t){return Ca(t,e=>e)}function wi(t){t&&(t.scrollTop=0)}function It(t,e,n){let o=t.get(e);return o||(o=n(),t.set(e,o)),o}function ka(t){return""+t}function xi(t){let e=document.createElement("template");return e.innerHTML=t,e}var Ei=new WeakMap,ki=new WeakMap,Ti=Symbol("un-keyed"),Si="replaceChildren"in Element.prototype;function $i(t,e){Si?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Li(t,e){let n=t.firstChild,o=0;for(;n;){if(e[o]!==n)return!0;n=n.nextSibling,o++}return o!==e.length}function Mi(t,e){let{targetNode:n}=e,{targetParentNode:o}=e,i=!1;o?i=Li(o,t):(i=!0,e.targetNode=void 0,e.targetParentNode=o=n.parentNode),i&&$i(o,t)}function Ci(t,e){for(let n of e){let{targetNode:o,currentExpression:i,binding:{expressionIndex:a,attributeName:s,attributeValuePre:r,attributeValuePost:u}}=n,g=t[a];if(i!==g)if(n.currentExpression=g,s)if(g===null)o.removeAttribute(s);else{let l=r+ka(g)+u;o.setAttribute(s,l)}else{let l;Array.isArray(g)?Mi(g,n):g instanceof Element?(l=g,o.replaceWith(l)):o.nodeValue=ka(g),l&&(n.targetNode=l)}}}function ji(t){let e="",n=!1,o=!1,i=-1,a=new Map,s=[],r=0;for(let g=0,l=t.length;g<l;g++){let b=t[g];if(e+=b.slice(r),g===l-1)break;for(let c=0;c<b.length;c++)switch(b.charAt(c)){case"<":{b.charAt(c+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,o=!1;break}case"=":{o=!0;break}}let p=s[s.length-1],y=It(a,p,()=>[]),v,h,A;if(o){let c=/(\S+)="?([^"=]*)$/.exec(b);v=c[1],h=c[2];let k=/^([^">]*)("?)/.exec(t[g+1]);A=k[1],e=e.slice(0,-1*c[0].length),r=k[0].length}else r=0;let H={attributeName:v,attributeValuePre:h,attributeValuePost:A,expressionIndex:g};y.push(H),!n&&!o&&(e+=" ")}return{template:xi(e),elementsToBindings:a}}function Ta(t,e,n){for(let o=0;o<t.length;o++){let i=t[o],a=i.attributeName?e:e.firstChild,s={binding:i,targetNode:a,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Ii(t,e){let n=[],o;if(e.size===1&&(o=e.get(0)))Ta(o,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),a=t,s=-1;do{let r=e.get(++s);r&&Ta(r,a,n)}while(a=i.nextNode())}return n}function _i(t){let{template:e,elementsToBindings:n}=It(Ei,t,()=>ji(t)),o=e.cloneNode(!0).content.firstElementChild,i=Ii(o,n);return function(s){return Ci(s,i),o}}function Ai(t){let e=It(ki,t,()=>new Map),n=Ti;function o(a,...s){let r=It(e,a,()=>new Map);return It(r,n,()=>_i(a))(s)}function i(a,s,r){return a.map((u,g)=>{let l=n;n=r(u);try{return s(u,g)}finally{n=l}})}return{map:i,html:o}}function Bi(t,e,n,o,i,a,s,r,u){let{labelWithSkin:g,titleForEmoji:l,unicodeWithSkin:b}=n,{html:p,map:y}=Ai(e);function v(c,k,T){return y(c,(_,C)=>p`<button role="${k?"option":"menuitem"}" aria-selected="${k?C===e.activeSearchItem:null}" aria-label="${g(_,e.currentSkinTone)}" title="${l(_)}" class="${"emoji"+(k&&C===e.activeSearchItem?" active":"")+(_.unicode?"":" custom-emoji")}" id="${`${T}-${_.id}`}" style="${_.unicode?null:`--custom-emoji-background: url(${JSON.stringify(_.url)})`}">${_.unicode?b(_,e.currentSkinTone):""}</button>`,_=>`${T}-${_.id}`)}let A=p`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${y(e.skinTones,(c,k)=>p`<div id="skintone-${k}" class="emoji ${k===e.activeSkinTone?"active":""}" aria-selected="${k===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[k]}" aria-label="${e.i18n.skinTones[k]}">${c}</div>`,c=>c)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${y(e.groups,c=>p`<button role="tab" class="nav-button" aria-controls="tab-${c.id}" aria-label="${e.i18n.categories[c.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===c.id}" title="${e.i18n.categories[c.name]}" data-group-id="${c.id}"><div class="nav-emoji emoji">${c.emoji}</div></button>`,c=>c.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${y(e.currentEmojisWithCategories,(c,k)=>p`<div><div id="menu-label-${k}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:c.category?c.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${k!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(c.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${k}" id="${e.searchMode?"search-results":null}">${v(c.emojis,e.searchMode,"emo")}</div></div>`,c=>c.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${v(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,H=(c,k)=>{for(let T of t.querySelectorAll(`[${c}]`))k(T,T.getAttribute(c))};if(u){t.appendChild(A);for(let c of["click","focusout","input","keydown","keyup"])H(`data-on-${c}`,(k,T)=>{k.addEventListener(c,o[T])});H("data-ref",(c,k)=>{a[k]=c}),s.addEventListener("abort",()=>{t.removeChild(A)})}H("data-action",(c,k)=>{let T=r.get(k);T||r.set(k,T=new WeakSet),T.has(c)||(T.add(c),i[k](c))})}var Xt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Hi(t){let e=!1,n,o=new Map,i=new Set,a,s=()=>{if(e)return;let g=[...i];i.clear();try{for(let l of g)l()}finally{a=!1,i.size&&(a=!0,Xt(s))}},r=new Proxy({},{get(g,l){if(n){let b=o.get(l);b||(b=new Set,o.set(l,b)),b.add(n)}return g[l]},set(g,l,b){if(g[l]!==b){g[l]=b;let p=o.get(l);if(p){for(let y of p)i.add(y);a||(a=!0,Xt(s))}}return!0}}),u=g=>{let l=()=>{let b=n;n=l;try{return g()}finally{n=b}};return l()};return t.addEventListener("abort",()=>{e=!0}),{state:r,createEffect:u}}function kn(t,e,n){if(t.length!==e.length)return!1;for(let o=0;o<t.length;o++)if(!n(t[o],e[o]))return!1;return!0}var Sa=new WeakMap;function qi(t,e,n){{let o=t.closest(".tabpanel"),i=Sa.get(o);i||(i=new IntersectionObserver(n,{root:o,rootMargin:"50% 0px 50% 0px",threshold:0}),Sa.set(o,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var Tn=[],{assign:Jt}=Object;function Pi(t,e){let n={},o=new AbortController,i=o.signal,{state:a,createEffect:s}=Hi(i),r=new Map;Jt(a,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Jt(a,e),Jt(a,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:ni,isRtl:!1,currentGroupIndex:0,groups:hn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{a.currentGroup!==a.groups[a.currentGroupIndex]&&(a.currentGroup=a.groups[a.currentGroupIndex])});let u=L=>{t.getElementById(L).focus()},g=L=>t.getElementById(`emo-${L.id}`),l=(L,P)=>{n.rootElement.dispatchEvent(new CustomEvent(L,{detail:P,bubbles:!0,composed:!0}))},b=(L,P)=>L.id===P.id,p=(L,P)=>{let{category:z,emojis:ee}=L,{category:ke,emojis:Me}=P;return z!==ke?!1:kn(ee,Me,b)},y=L=>{kn(a.currentEmojis,L,b)||(a.currentEmojis=L)},v=L=>{a.searchMode!==L&&(a.searchMode=L)},h=L=>{kn(a.currentEmojisWithCategories,L,p)||(a.currentEmojisWithCategories=L)},A=(L,P)=>P&&L.skins&&L.skins[P]||L.unicode,k={labelWithSkin:(L,P)=>vi([L.name||A(L,P),L.annotation,...L.shortcodes||Tn].filter(Boolean)).join(", "),titleForEmoji:L=>L.annotation||(L.shortcodes||Tn).join(", "),unicodeWithSkin:A},T={onClickSkinToneButton:$e,onEmojiClick:Se,onNavClick:_e,onNavKeydown:De,onSearchKeydown:x,onSkinToneOptionsClick:we,onSkinToneOptionsFocusOut:it,onSkinToneOptionsKeydown:ae,onSkinToneOptionsKeyup:le,onSearchInput:Ye},_={calculateEmojiGridStyle:X,updateOnIntersection:I},C=!0;s(()=>{Bi(t,a,k,T,_,n,i,r,C),C=!1}),a.emojiVersion||wn().then(L=>{L||(a.message=a.i18n.emojiUnsupportedMessage)}),s(()=>{async function L(){let P=!1,z=setTimeout(()=>{P=!0,a.message=a.i18n.loadingMessage},ei);try{await a.database.ready(),a.databaseLoaded=!0}catch(ee){console.error(ee),a.message=a.i18n.networkErrorMessage}finally{clearTimeout(z),P&&(P=!1,a.message="")}}a.database&&L()}),s(()=>{a.pickerStyle=`
      --num-groups: ${a.groups.length}; 
      --indicator-opacity: ${a.searchMode?0:1}; 
      --num-skintones: ${ha};`}),s(()=>{a.customEmoji&&a.database&&B()}),s(()=>{a.customEmoji&&a.customEmoji.length?a.groups!==Sn&&(a.groups=Sn):a.groups!==hn&&(a.currentGroupIndex&&a.currentGroupIndex--,a.groups=hn)}),s(()=>{async function L(){a.databaseLoaded&&(a.currentSkinTone=await a.database.getPreferredSkinTone())}L()}),s(()=>{a.skinTones=Array(ha).fill().map((L,P)=>mi(a.skinToneEmoji,P))}),s(()=>{a.skinToneButtonText=a.skinTones[a.currentSkinTone]}),s(()=>{a.skinToneButtonLabel=a.i18n.skinToneLabel.replace("{skinTone}",a.i18n.skinTones[a.currentSkinTone])}),s(()=>{async function L(){let{database:P}=a,z=(await Promise.all(ai.map(ee=>P.getEmojiByUnicodeOrName(ee)))).filter(Boolean);a.defaultFavoriteEmojis=z}a.databaseLoaded&&L()});function B(){let{customEmoji:L,database:P}=a,z=L||Tn;P.customEmoji!==z&&(P.customEmoji=z)}s(()=>{async function L(){B();let{database:P,defaultFavoriteEmojis:z,numColumns:ee}=a,ke=await P.getTopFavoriteEmoji(ee),Me=await Be(Ca([...ke,...z],je=>je.unicode||je.name).slice(0,ee));a.currentFavorites=Me}a.databaseLoaded&&a.defaultFavoriteEmojis&&L()});function X(L){bi(L,i,()=>{{let P=getComputedStyle(n.rootElement),z=parseInt(P.getPropertyValue("--num-columns"),10),ee=P.getPropertyValue("direction")==="rtl";a.numColumns=z,a.isRtl=ee}})}function I(L){qi(L,i,P=>{for(let{target:z,isIntersecting:ee}of P)z.classList.toggle("onscreen",ee)})}s(()=>{async function L(){let{searchText:P,currentGroup:z,databaseLoaded:ee,customEmoji:ke}=a;if(!ee)a.currentEmojis=[],a.searchMode=!1;else if(P.length>=Qo){let Me=await G(P);a.searchText===P&&(y(Me),v(!0))}else{let{id:Me}=z;if(Me!==-1||ke&&ke.length){let je=await ne(Me);a.currentGroup.id===Me&&(y(je),v(!1))}}}L()});let te=()=>{Kt(()=>wi(n.tabpanelElement))};s(()=>{let{currentEmojis:L,emojiVersion:P}=a,z=L.filter(ee=>ee.unicode).filter(ee=>va(ee)&&!$n.has(ee.unicode));if(!P&&z.length)y(L),Kt(()=>V(z));else{let ee=P?L:L.filter(pe);y(ee),te()}});function V(L){hi(L,n.baselineEmoji,g)?te():a.currentEmojis=[...a.currentEmojis]}function pe(L){return!L.unicode||!va(L)||$n.get(L.unicode)}async function Z(L){let P=a.emojiVersion||await wn();return L.filter(({version:z})=>!z||z<=P)}async function Be(L){return gi(L,a.emojiVersion||await wn())}async function ne(L){let P=L===-1?a.customEmoji:await a.database.getEmojiByGroup(L);return Be(await Z(P))}async function G(L){return Be(await Z(await a.database.getEmojiBySearchQuery(L)))}s(()=>{}),s(()=>{function L(){let{searchMode:z,currentEmojis:ee}=a;if(z)return[{category:"",emojis:ee}];let ke=new Map;for(let Me of ee){let je=Me.category||"",Ve=ke.get(je);Ve||(Ve=[],ke.set(je,Ve)),Ve.push(Me)}return[...ke.entries()].map(([Me,je])=>({category:Me,emojis:je})).sort((Me,je)=>a.customCategorySorting(Me.category,je.category))}let P=L();h(P)}),s(()=>{a.activeSearchItemId=a.activeSearchItem!==-1&&a.currentEmojis[a.activeSearchItem].id}),s(()=>{let{rawSearchText:L}=a;La(()=>{a.searchText=(L||"").trim(),a.activeSearchItem=-1})});function x(L){if(!a.searchMode||!a.currentEmojis.length)return;let P=z=>{Xe(L),a.activeSearchItem=xn(z,a.activeSearchItem,a.currentEmojis)};switch(L.key){case"ArrowDown":return P(!1);case"ArrowUp":return P(!0);case"Enter":if(a.activeSearchItem===-1)a.activeSearchItem=0;else return Xe(L),ge(a.currentEmojis[a.activeSearchItem].id)}}function _e(L){let{target:P}=L,z=P.closest(".nav-button");if(!z)return;let ee=parseInt(z.dataset.groupId,10);n.searchElement.value="",a.rawSearchText="",a.searchText="",a.activeSearchItem=-1,a.currentGroupIndex=a.groups.findIndex(ke=>ke.id===ee)}function De(L){let{target:P,key:z}=L,ee=ke=>{ke&&(Xe(L),ke.focus())};switch(z){case"ArrowLeft":return ee(P.previousElementSibling);case"ArrowRight":return ee(P.nextElementSibling);case"Home":return ee(P.parentElement.firstElementChild);case"End":return ee(P.parentElement.lastElementChild)}}async function re(L){let P=await a.database.getEmojiByUnicodeOrName(L),z=[...a.currentEmojis,...a.currentFavorites].find(ke=>ke.id===L),ee=z.unicode&&A(z,a.currentSkinTone);return await a.database.incrementFavoriteEmojiCount(L),{emoji:P,skinTone:a.currentSkinTone,...ee&&{unicode:ee},...z.name&&{name:z.name}}}async function ge(L){let P=re(L);l("emoji-click-sync",P),l("emoji-click",await P)}function Se(L){let{target:P}=L;if(!P.classList.contains("emoji"))return;Xe(L);let z=P.id.substring(4);ge(z)}function fe(L){a.currentSkinTone=L,a.skinTonePickerExpanded=!1,u("skintone-button"),l("skin-tone-change",{skinTone:L}),a.database.setPreferredSkinTone(L)}function we(L){let{target:{id:P}}=L,z=P&&P.match(/^skintone-(\d)/);if(!z)return;Xe(L);let ee=parseInt(z[1],10);fe(ee)}function $e(L){a.skinTonePickerExpanded=!a.skinTonePickerExpanded,a.activeSkinTone=a.currentSkinTone,a.skinTonePickerExpanded&&(Xe(L),Kt(()=>u("skintone-list")))}s(()=>{a.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{a.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):a.skinTonePickerExpandedAfterAnimation=!1});function ae(L){if(!a.skinTonePickerExpanded)return;let P=async z=>{Xe(L),a.activeSkinTone=z};switch(L.key){case"ArrowUp":return P(xn(!0,a.activeSkinTone,a.skinTones));case"ArrowDown":return P(xn(!1,a.activeSkinTone,a.skinTones));case"Home":return P(0);case"End":return P(a.skinTones.length-1);case"Enter":return Xe(L),fe(a.activeSkinTone);case"Escape":return Xe(L),a.skinTonePickerExpanded=!1,u("skintone-button")}}function le(L){if(a.skinTonePickerExpanded&&L.key===" ")return Xe(L),fe(a.activeSkinTone)}async function it(L){let{relatedTarget:P}=L;(!P||P.id!=="skintone-list")&&(a.skinTonePickerExpanded=!1)}function Ye(L){a.rawSearchText=L.target.value}return{$set(L){Jt(a,L)},$destroy(){o.abort()}}}var Ri="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Oi="en",zi={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},Ni=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',ja=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Di=`:host{--emoji-font-family:${Ma}}`,kt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=Ni+Di,this.shadowRoot.appendChild(n),this._ctx={locale:Oi,dataSource:Ri,skinToneEmoji:ti,customCategorySorting:oi,customEmoji:null,i18n:zi,emojiVersion:null,...e};for(let o of ja)o!=="database"&&Object.prototype.hasOwnProperty.call(this,o)&&(this._ctx[o]=this[o],delete this[o]);this._dbFlush()}connectedCallback(){$a(this),this._cmp||(this._cmp=Pi(this.shadowRoot,this._ctx))}disconnectedCallback(){$a(this),Xt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,o){this._set(e.replace(/-([a-z])/g,(i,a)=>a.toUpperCase()),e==="emoji-version"?parseFloat(o):o)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:o}=this._ctx;(!o||o.locale!==e||o.dataSource!==n)&&this._set("database",new jt({locale:e,dataSource:n}))}_dbFlush(){Xt(()=>this._dbCreate())}},Ia={};for(let t of ja)Ia[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(kt.prototype,Ia);function $a(t){t instanceof kt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",kt);var _a={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Aa="omnichannel-floating-context-menu";function pt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Oe(){document.getElementById(Aa)?.remove()}function Ba(t,e,n){Oe();let o=document.createElement("div");o.id=Aa,o.className="omni-ctx-menu",o.setAttribute("role","menu"),o.innerHTML=n,o.style.visibility="hidden",o.style.left=`${t}px`,o.style.top=`${e}px`,document.body.appendChild(o);let i=o.getBoundingClientRect(),a=window.innerWidth,s=window.innerHeight,r=t,u=e;r+i.width>a-12&&(r=Math.max(12,a-i.width-12)),u+i.height>s-12&&(u=Math.max(12,s-i.height-12)),o.style.left=`${r}px`,o.style.top=`${u}px`,o.style.visibility="visible",o.addEventListener("click",b=>b.stopPropagation()),o.addEventListener("contextmenu",b=>b.preventDefault());let g=()=>{Oe(),document.removeEventListener("click",g),document.removeEventListener("scroll",g,!0),document.removeEventListener("keydown",l)},l=b=>{b.key==="Escape"&&g()};return setTimeout(()=>{document.addEventListener("click",g),document.addEventListener("scroll",g,!0),document.addEventListener("keydown",l)},0),o}function Ha(t,e,n){let{conv:o,tags:i,users:a,apiFetch:s,refreshInbox:r}=n,u=o.conversation_status==="closed",g=Number(o.unread_count||0)>0,l=new Set(Array.isArray(o.tags)?o.tags:[]),b=i.filter(h=>h.scope==="chat"||h.scope==="both"),p=a.length>0?a.map(h=>{let A=String(h.full_name||h.name||"Agente"),H=o.assigned_to_user_id===String(h.id)||o.assigned_to_name===A;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${H?"is-active":""}" data-uid="${pt(h.id)}" data-uname="${pt(A)}">
                <i class="${H?"ri-check-line":"ri-user-line"}"></i>
                <span>${pt(A)}</span>
              </button>
            `}).join("")+(o.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',y=b.length>0?b.map(h=>{let A=l.has(h.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${A?"is-active":""}" data-tag="${pt(h.name)}">
                <span class="omni-ctx-tag-dot" style="background:${pt(h.color||"#3b82f6")};"></span>
                <span style="flex:1;">${pt(h.name)}</span>
                ${A?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',v=Ba(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${u?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${u?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${o.assigned_to_name?` (${pt(o.assigned_to_name)})`:""}</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-assign" style="display:none;">
          ${p}
        </div>
      </div>

      <button type="button" class="omni-ctx-item" id="ctx-chat-unread" role="menuitem">
        <i class="${g?"ri-mail-open-line":"ri-mail-unread-line"}"></i>
        <span>${g?"Marcar como le\xEDdo":"Marcar como no le\xEDdo"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="tags" role="menuitem">
          <i class="ri-price-tag-3-line"></i>
          <span>Etiquetar</span>
          <i class="ri-arrow-right-s-line omni-ctx-chevron"></i>
        </button>
        <div class="omni-ctx-submenu" id="ctx-sub-tags" style="display:none;">
          ${y}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);v.querySelectorAll(".js-ctx-open-sub").forEach(h=>{h.addEventListener("click",A=>{A.stopPropagation();let H=h.dataset.sub;v.querySelectorAll(".omni-ctx-submenu").forEach(c=>{let k=c;k.id===`ctx-sub-${H}`?k.style.display=k.style.display==="flex"?"none":"flex":k.style.display="none"})})}),v.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{Oe();try{let h=u?"open":"closed";await s(`/api/inbox/conversations/${o.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:h})}),M(h==="closed"?"Chat archivado":"Chat desarchivado",o.contact_name,"success"),await r()}catch(h){M("Error",h.message,"danger")}}),v.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{Oe();try{let h=g?`/api/inbox/conversations/${o.id}/read`:`/api/inbox/conversations/${o.id}/unread`;await s(h,{method:"POST"}),M(g?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",o.contact_name,"info"),await r()}catch(h){M("Error",h.message,"danger")}}),v.querySelectorAll(".js-ctx-assign-agent").forEach(h=>{h.addEventListener("click",async()=>{let A=h.dataset.uid||"",H=h.dataset.uname||"";Oe();try{await s(`/api/inbox/conversations/${o.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:A,user_name:H})}),M(H?`Asignado a ${H}`:"Asignaci\xF3n removida",o.contact_name,"success"),await r()}catch(c){M("Error asignando chat",c.message,"danger")}})}),v.querySelectorAll(".js-ctx-toggle-tag").forEach(h=>{h.addEventListener("click",async()=>{let A=h.dataset.tag||"";if(A){l.has(A)?l.delete(A):l.add(A),Oe();try{await s(`/api/inbox/conversations/${o.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(l)})}),M("Etiquetas actualizadas",o.contact_name,"success"),await r()}catch(H){M("Error actualizando etiquetas",H.message,"danger")}}})}),v.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(Oe(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${o.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${o.id}`,{method:"DELETE"}),M("Conversaci\xF3n eliminada",o.contact_name,"success"),await r()}catch(h){M("Error eliminando chat",h.message,"danger")}})}function qa(t,e,n){let{conv:o,msg:i,apiFetch:a,refreshInbox:s,onReply:r,onForward:u,onOpenNotesWithDraft:g}=n,l=Number(o.pinned_message_id||0)===Number(i.id),p=Ba(t,e,`
      <div class="omni-ctx-emoji-bar" role="group" aria-label="Reacciones r\xE1pidas">
        ${["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F525}","\u{1F64F}"].map(y=>`<button type="button" class="omni-ctx-emoji-btn js-ctx-msg-react" data-emoji="${y}" title="Reaccionar ${y}">${y}</button>`).join("")}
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
        <i class="${l?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${l?"Desfijar":"Fijar"}</span>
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
    `);p.querySelectorAll(".js-ctx-msg-react").forEach(y=>{y.addEventListener("click",async()=>{let v=y.dataset.emoji||"";if(Oe(),!!v)try{await a(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:v})}),await s()}catch(h){M("Error al reaccionar",h.message,"danger")}})}),p.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{Oe(),r(i)}),p.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{Oe();let y=String(i.body||"").trim();if(!y){M("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(y),M("Copiado","Texto copiado al portapapeles.","success")}catch{M("No se pudo copiar",y,"info")}}),p.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{Oe(),u(i)}),p.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{Oe();try{await a(`/api/inbox/conversations/${o.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:l?null:i.id,body:l?"":i.body||"[Archivo adjunto]"})}),M(l?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(y){M("Error fijando mensaje",y.message,"danger")}}),p.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{Oe();let y=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(y){y.classList.toggle("is-selected-msg");let v=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;M(v>0?`${v} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),p.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{Oe();let y=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!y||!y.trim()))try{await a(`/api/inbox/conversations/${o.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${y.trim()}`})}),M("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),g("")}catch(v){M("Error guardando recordatorio",v.message,"danger")}}),p.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{Oe();let y=String(i.body||"").trim();g(y?`Ref. mensaje: "${y.slice(0,120)}"
`:"")})}var Pa={open:{label:"ABIERTO",color:"#3b82f6",bg:"rgba(59,130,246,0.18)",step:1},in_progress:{label:"EN PROCESO",color:"#f59e0b",bg:"rgba(245,158,11,0.18)",step:2},on_the_way:{label:"T\xC9CNICO EN CAMINO",color:"#8b5cf6",bg:"rgba(139,92,246,0.18)",step:2},resolved:{label:"RESUELTO",color:"#10b981",bg:"rgba(16,185,129,0.18)",step:3},closed:{label:"CERRADO",color:"#64748b",bg:"rgba(100,116,139,0.18)",step:3}},Ra={low:{label:"Baja",color:"#64748b"},normal:{label:"Normal",color:"#2563eb"},high:{label:"Alta",color:"#f59e0b"},urgent:{label:"Urgente",color:"#ef4444"}};function Ln(t,e,n,o,i,a){t.beginPath(),t.moveTo(e+a,n),t.lineTo(e+o-a,n),t.quadraticCurveTo(e+o,n,e+o,n+a),t.lineTo(e+o,n+i-a),t.quadraticCurveTo(e+o,n+i,e+o-a,n+i),t.lineTo(e+a,n+i),t.quadraticCurveTo(e,n+i,e,n+i-a),t.lineTo(e,n+a),t.quadraticCurveTo(e,n,e+a,n),t.closePath()}function Fi(t,e,n,o){let i=String(e||"").trim().split(/\s+/),a=[],s="";for(let r of i){let u=s?`${s} ${r}`:r;if(t.measureText(u).width>n&&s){if(a.push(s),s=r,a.length>=o-1)break}else s=u}if(s){let r=s;if(a.length===o-1&&i.length>0)for(;t.measureText(r+"\u2026").width>n&&r.length>4;)r=r.slice(0,-1);a.push(r)}return a.slice(0,o)}function Oa(t,e="Soporte T\xE9cnico"){let i=document.createElement("canvas");i.width=840,i.height=480;let a=i.getContext("2d");if(!a)return"";let s=String(t.status||"open").toLowerCase(),r=Pa[s]||Pa.open,u=String(t.priority||"normal").toLowerCase(),g=Ra[u]||Ra.normal,l=t.code||`TKT-${String(t.id).padStart(4,"0")}`,b=new Date(t.updatedAt||Date.now()).toLocaleString("es-PE",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});a.fillStyle="#f1f5f9",a.fillRect(0,0,840,480);let p=28,y=24,v=784,h=432;a.save(),a.shadowColor="rgba(15, 23, 42, 0.14)",a.shadowBlur=24,a.shadowOffsetY=8,Ln(a,p,y,v,h,26),a.fillStyle="#ffffff",a.fill(),a.restore(),a.save(),Ln(a,p,y,v,h,26),a.clip();let A=154,H=a.createLinearGradient(p,y,p+v,y+A);H.addColorStop(0,"#0f172a"),H.addColorStop(1,"#1e293b"),a.fillStyle=H,a.fillRect(p,y,v,A),a.fillStyle=r.color,a.fillRect(p,y,v,6),a.fillStyle="rgba(255,255,255,0.68)",a.font='600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(e.toUpperCase(),p+32,y+42),a.fillStyle="#ffffff",a.font='700 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(`#${l}`,p+32,y+84),a.font='700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';let k=a.measureText(r.label).width+34,T=34,_=p+v-k-30,C=y+34;Ln(a,_,C,k,T,17),a.fillStyle=r.bg,a.fill(),a.strokeStyle=r.color,a.lineWidth=1.5,a.stroke(),a.beginPath(),a.arc(_+14,C+T/2,4,0,Math.PI*2),a.fillStyle=r.color,a.fill(),a.fillStyle="#ffffff",a.fillText(r.label,_+24,C+21);let B=["Recibido","En atenci\xF3n","Resuelto"],X=y+118,I=p+42,te=p+v-42,V=(te-I)/2;a.strokeStyle="rgba(255,255,255,0.18)",a.lineWidth=3,a.beginPath(),a.moveTo(I,X),a.lineTo(te,X),a.stroke();let pe=I+V*Math.min(2,Math.max(0,r.step-1));a.strokeStyle=r.color,a.lineWidth=3.5,a.beginPath(),a.moveTo(I,X),a.lineTo(pe,X),a.stroke(),B.forEach((Se,fe)=>{let we=I+V*fe,$e=fe+1<=r.step;a.beginPath(),a.arc(we,X,$e?7:5,0,Math.PI*2),a.fillStyle=$e?r.color:"#475569",a.fill(),$e&&(a.strokeStyle="#ffffff",a.lineWidth=2,a.stroke()),a.fillStyle=$e?"#ffffff":"rgba(255,255,255,0.5)",a.font='600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.textAlign=fe===0?"left":fe===2?"right":"center",a.fillText(Se,we,X+22)}),a.textAlign="left";let Z=y+A+2;a.setLineDash([7,6]),a.strokeStyle="#e2e8f0",a.lineWidth=2,a.beginPath(),a.moveTo(p+18,Z),a.lineTo(p+v-18,Z),a.stroke(),a.setLineDash([]);let Be=Z+34;a.fillStyle="#64748b",a.font='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("ASUNTO / SOLICITUD",p+32,Be),a.fillStyle="#0f172a",a.font='700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',Fi(a,t.subject||"Atenci\xF3n de soporte",v-64,2).forEach((Se,fe)=>{a.fillText(Se,p+32,Be+28+fe*28)});let G=Be+96,x=p+32,_e=p+290,De=p+540,re=(Se,fe,we,$e,ae="#0f172a")=>{a.fillStyle="#64748b",a.font='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(we.toUpperCase(),Se,fe),a.fillStyle=ae,a.font='600 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText(String($e||"\u2014").slice(0,26),Se,fe+22)};re(x,G,"Cliente",t.customerName||"Cliente"),re(_e,G,"Categor\xEDa",t.category||"Soporte T\xE9cnico"),re(De,G,"Prioridad",g.label,g.color);let ge=G+58;return re(x,ge,"T\xE9cnico asignado",t.assignedTechnician||"Por asignar"),re(_e,ge,"Actualizado",b),a.fillStyle="#94a3b8",a.font='500 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',a.fillText("Responde a este chat si necesitas agregar informaci\xF3n adicional.",p+32,y+h-22),a.restore(),a.fillStyle="#f1f5f9",a.beginPath(),a.arc(p,Z,13,0,Math.PI*2),a.arc(p+v,Z,13,0,Math.PI*2),a.fill(),i.toDataURL("image/jpeg",.88)}function Yt(t){let e=String(t||"open").toLowerCase();return{open:"Abierto",in_progress:"En proceso",on_the_way:"T\xE9cnico en camino",resolved:"Resuelto",closed:"Cerrado"}[e]||t}function he(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Ui(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let o=new Date,i=(o.getFullYear()-n.getFullYear())*12+(o.getMonth()-n.getMonth());return Math.max(1,i)}function Na(t){let{conv:e,customer:n,activeTab:o,tags:i,notes:a,draftNote:s=""}=t,r=new Set(Array.isArray(e.tags)?e.tags:[]),u=i.filter(v=>v.scope==="chat"||v.scope==="both"),g=n?Ui(n):0,l=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',b=`
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <input type="file" id="crm-rp-avatar-input" accept="image/*" style="display:none;" />
          <button
            type="button"
            id="btn-crm-rp-upload-avatar"
            class="crm-rp-avatar crm-rp-avatar-btn"
            style="background:${he(e.avatar_color||"#2563eb")};"
            title="Cambiar foto del contacto"
            aria-label="Cambiar foto del contacto"
          >
            ${e.avatar_url?`<img src="${he(e.avatar_url)}" alt="" class="crm-rp-avatar-img" />`:`<span>${he((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}</span>`}
            <span class="crm-rp-avatar-cam" aria-hidden="true"><i class="ri-camera-line"></i></span>
          </button>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${he(n?.fullName||e.contact_name)}</strong>
              ${l}
            </div>
            <div class="crm-rp-sub">
              <i class="ri-phone-line"></i> ${he(n?.phone||e.contact_handle||"--")}
            </div>
          </div>
        </div>

        <div class="crm-rp-meta-list">
          <div class="crm-rp-meta-row">
            <i class="ri-map-pin-2-line"></i>
            <span>${he(n?.address||"Sin direcci\xF3n registrada")}</span>
          </div>
          ${n?.identification?`<div class="crm-rp-meta-row"><i class="ri-id-card-line"></i><span>DNI/RUC: <strong>${he(n.identification)}</strong> \xB7 ${he(n.customerCode||"")}</span></div>`:""}
          ${n?.email?`<div class="crm-rp-meta-row"><i class="ri-mail-line"></i><span>${he(n.email)}</span></div>`:""}
          ${e.assigned_to_name?`<div class="crm-rp-meta-row"><i class="ri-user-star-line"></i><span>Agente: <strong>${he(e.assigned_to_name)}</strong></span></div>`:""}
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
          <strong class="crm-rp-kpi-val" id="crm-rp-kpi-months">${n?`${g} ${g===1?"mes":"meses"}`:"\u2014"}</strong>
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
              ${he(n?.serviceName||n?.planName||"Sin plan")}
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
  `,p=`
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
          <input type="text" id="crm-tkt-tech" class="form-control" placeholder="T\xE9cnico asignado (opcional)" />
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
  `,y=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${r.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${u.length>0?u.map(v=>{let h=r.has(v.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${h?"is-active":""}"
                        data-tag="${he(v.name)}"
                        style="--tag-c:${he(v.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${he(v.name)}</span>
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
          >${he(s)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${a.length>0?a.map(v=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${he(v.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${he(v.author_name||"Agente")} \xB7 ${v.created_at?new Date(v.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${v.id}" title="Eliminar nota">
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
        ${o==="profile"?b:o==="tickets"?p:y}
      </div>
    </aside>
  `}function Da(t){let{conv:e,customer:n,apiFetch:o,refreshInbox:i,onSwitchTab:a,onClose:s}=t,r=document.getElementById("crm-right-panel");if(!r)return;r.querySelector("#btn-close-side-drawer")?.addEventListener("click",s);let u=r.querySelector("#crm-rp-avatar-input");r.querySelector("#btn-crm-rp-upload-avatar")?.addEventListener("click",()=>{u?.click()}),u?.addEventListener("change",async()=>{let p=u.files?.[0];if(u.value="",!!p)try{let y=URL.createObjectURL(p),v=await new Promise((A,H)=>{let c=new Image;c.onload=()=>{try{let T=document.createElement("canvas");T.width=512,T.height=512;let _=T.getContext("2d");if(!_)return H(new Error("Canvas no disponible"));let C=Math.min(c.width,c.height),B=(c.width-C)/2,X=(c.height-C)/2;_.drawImage(c,B,X,C,C,0,0,512,512),URL.revokeObjectURL(y),A(T.toDataURL("image/jpeg",.86))}catch(k){URL.revokeObjectURL(y),H(k)}},c.onerror=()=>{URL.revokeObjectURL(y),H(new Error("No se pudo leer la imagen"))},c.src=y}),h=await o(`/api/inbox/conversations/${e.id}/avatar`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data_url:v})});h?.avatar_url&&(e.avatar_url=h.avatar_url,M("Foto actualizada","Guardada y optimizada en tu VPS.","success"),await i())}catch(y){M("Error subiendo foto",y.message,"danger")}});let g=async p=>{let y=String(window.__turboSystemSettings?.commercial_name||"Soporte T\xE9cnico"),v=Oa(p,y);if(!v)return;let h=p.code||`TKT-${String(p.id).padStart(4,"0")}`,A=Yt(p.status),H=`\u{1F3AB} Ticket #${h} \u2014 Estado: ${A}${p.assignedTechnician?` \xB7 T\xE9cnico: ${p.assignedTechnician}`:""}`;await o(`/api/inbox/conversations/${e.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:H,media_type:"image",media_url:v,media_filename:`${h.toLowerCase()}.jpg`,media_mimetype:"image/jpeg"})})},l=r.querySelector("#crm-rp-new-ticket-form");r.querySelector("#btn-crm-toggle-new-ticket")?.addEventListener("click",()=>{if(!l)return;let p=l.style.display==="none";l.style.display=p?"flex":"none",p&&r.querySelector("#crm-tkt-subject")?.focus()}),r.querySelector("#btn-crm-cancel-new-ticket")?.addEventListener("click",()=>{l&&(l.style.display="none")}),l?.addEventListener("submit",async p=>{p.preventDefault();let y=String(r.querySelector("#crm-tkt-subject")?.value||"").trim();if(!y)return;let v=String(r.querySelector("#crm-tkt-category")?.value||"Soporte T\xE9cnico"),h=String(r.querySelector("#crm-tkt-priority")?.value||"normal"),A=String(r.querySelector("#crm-tkt-tech")?.value||"").trim(),H=String(r.querySelector("#crm-tkt-desc")?.value||"").trim(),c=!!r.querySelector("#crm-tkt-notify")?.checked;try{let k=await o("/api/bot/tickets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:e.id,customerId:n?.id||null,customerName:n?.fullName||e.contact_name,category:v,priority:h,subject:y,description:H,status:"open",assignedTechnician:A})});l.reset(),l.style.display="none",c&&k?.ticket?(await g({id:k.ticket.id,subject:k.ticket.subject,category:k.ticket.category,priority:k.ticket.priority,status:k.ticket.status,customerName:n?.fullName||e.contact_name,assignedTechnician:k.ticket.assigned_technician,updatedAt:k.ticket.created_at}),M("Ticket creado y enviado","Se envi\xF3 la tarjeta visual del ticket al chat.","success")):M("Ticket creado",`#TKT-${String(k?.ticket?.id||"").padStart(4,"0")}`,"success"),await i()}catch(k){M("Error creando ticket",k.message,"danger")}}),r.querySelectorAll(".js-crm-rp-tab").forEach(p=>{p.addEventListener("click",()=>{let y=p.dataset.tab||"profile";a(y)})}),r.querySelectorAll(".js-crm-rp-toggle-tag").forEach(p=>{p.addEventListener("click",async()=>{let y=p.dataset.tag||"";if(!y)return;let v=new Set(Array.isArray(e.tags)?e.tags:[]);v.has(y)?v.delete(y):v.add(y);try{await o(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(v)})}),await i()}catch(h){M("Error actualizando etiquetas",h.message,"danger")}})}),r.querySelector("#crm-rp-note-form")?.addEventListener("submit",async p=>{p.preventDefault();let y=r.querySelector("#crm-rp-note-input"),v=String(y?.value||"").trim();if(v)try{await o(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:v})}),y&&(y.value=""),M("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await i()}catch(h){M("Error guardando nota",h.message,"danger")}}),r.querySelectorAll(".js-crm-rp-del-note").forEach(p=>{p.addEventListener("click",async()=>{let y=Number(p.dataset.noteId);if(y)try{await o(`/api/inbox/notes/${y}`,{method:"DELETE"}),await i()}catch(v){M("Error eliminando nota",v.message,"danger")}})}),(async()=>{let p=document.getElementById("crm-rp-invoices-list"),y=document.getElementById("crm-rp-invoices-count"),v=document.getElementById("crm-rp-tickets-list"),h=document.getElementById("crm-rp-tickets-count"),A=document.getElementById("crm-rp-kpi-tickets");if(p)if(!n?.id)p.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',y&&(y.textContent="0");else try{let H=await o(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),c=Array.isArray(H?.data)?H.data:[];y&&(y.textContent=String(c.length)),c.length===0?p.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':p.innerHTML=c.slice(0,12).map(k=>{let T=String(k.status||"pending").toLowerCase(),_=T==="paid"?"is-ok":T==="overdue"?"is-danger":"is-warn",C=T==="paid"?"Pagado":T==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${he(k.period||k.invoiceNumber||`Recibo #${k.id}`)}</strong>
                      <div class="crm-rp-row-sub">${he(k.invoiceNumber||"")}${k.dueDate?` \xB7 Vence ${he(String(k.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${za(k.amount??k.total??0)}</div>
                      <span class="crm-rp-badge ${_}">${C}</span>
                    </div>
                  </div>
                `}).join("")}catch{p.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[H,c]=await Promise.all([o("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?o(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),T=(Array.isArray(H?.tickets)?H.tickets:[]).filter(I=>Number(I.conversation_id)===Number(e.id)||n?.id&&Number(I.customer_id)===Number(n.id)),_=Array.isArray(c?.data)?c.data:[],C=n?.id?_.filter(I=>Number(I.customerId)===Number(n.id)||n.fullName&&String(I.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],B=[...T.map(I=>({rawId:Number(I.id),isSupportTicket:!0,code:`TKT-${String(I.id).padStart(4,"0")}`,subject:I.subject||I.category||"Ticket de soporte",category:I.category||"Soporte T\xE9cnico",detail:I.description||"",status:String(I.status||"open"),priority:String(I.priority||"normal"),technician:String(I.assigned_technician||""),date:I.updated_at||I.created_at||""})),...C.map(I=>({rawId:Number(I.id),isSupportTicket:!1,code:I.orderCode||`ORD-${I.id}`,subject:I.title||I.type||"Orden t\xE9cnica",category:I.type||"Operaciones",detail:I.notes||I.address||"",status:String(I.status||"pending"),priority:String(I.priority||"normal"),technician:String(I.assignedTechnician||""),date:I.createdAt||""}))],X=B.filter(I=>!["closed","resolved","completed","cancelled","rejected"].includes(I.status.toLowerCase())).length;A&&(A.textContent=B.length>0?`${B.length} (${X} ab.)`:"0"),h&&(h.textContent=String(B.length)),v&&(B.length===0?v.innerHTML='<div class="crm-rp-empty">No hay tickets registrados. Pulsa \xAB+ Nuevo\xBB para crear uno y enviar su tarjeta visual.</div>':(v.innerHTML=B.map((I,te)=>{let V=I.status.toLowerCase(),Z=["closed","resolved","completed"].includes(V)?"is-ok":V==="urgent"||I.priority==="high"||I.priority==="urgent"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${he(I.code)} \xB7 ${he(I.subject)}</strong>
                    <span class="crm-rp-badge ${Z}">${he(Yt(I.status))}</span>
                  </div>
                  ${I.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${he(I.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">
                    ${I.technician?`T\xE9cnico: <strong>${he(I.technician)}</strong> \xB7 `:""}${I.date?new Date(I.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                    ${I.isSupportTicket?`<select class="form-control js-crm-tkt-status" data-tkt-idx="${te}" style="flex:1;padding:4px 8px;font-size:0.74rem;height:30px;">
                            <option value="open" ${V==="open"?"selected":""}>Abierto</option>
                            <option value="in_progress" ${V==="in_progress"?"selected":""}>En proceso</option>
                            <option value="on_the_way" ${V==="on_the_way"?"selected":""}>T\xE9cnico en camino</option>
                            <option value="resolved" ${V==="resolved"?"selected":""}>Resuelto</option>
                            <option value="closed" ${V==="closed"?"selected":""}>Cerrado</option>
                          </select>`:""}
                    <button type="button" class="btn btn-secondary btn-sm js-crm-tkt-send-card" data-tkt-idx="${te}" style="padding:4px 9px;font-size:0.72rem;height:30px;white-space:nowrap;" title="Enviar tarjeta visual del ticket por WhatsApp">
                      <i class="ri-image-2-line"></i> Tarjeta
                    </button>
                  </div>
                </div>
              `}).join(""),v.querySelectorAll(".js-crm-tkt-status").forEach(I=>{I.addEventListener("change",async()=>{let te=Number(I.dataset.tktIdx),V=B[te],pe=I.value;if(!(!V||!V.isSupportTicket))try{await o(`/api/bot/tickets/${V.rawId}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:pe})}),V.status=pe,await g({id:V.rawId,code:V.code,subject:V.subject,category:V.category,priority:V.priority,status:pe,customerName:n?.fullName||e.contact_name,assignedTechnician:V.technician,updatedAt:new Date().toISOString()}),M(`Ticket ${V.code} actualizado`,`Estado: ${Yt(pe)} \u2014 Tarjeta enviada al cliente.`,"success"),await i()}catch(Z){M("Error actualizando ticket",Z.message,"danger")}})}),v.querySelectorAll(".js-crm-tkt-send-card").forEach(I=>{I.addEventListener("click",async()=>{let te=Number(I.dataset.tktIdx),V=B[te];if(V)try{await g({id:V.rawId,code:V.code,subject:V.subject,category:V.category,priority:V.priority,status:V.status,customerName:n?.fullName||e.contact_name,assignedTechnician:V.technician,updatedAt:new Date().toISOString()}),M("Tarjeta enviada",`Se envi\xF3 la imagen del ticket ${V.code} al chat.`,"success"),await i()}catch(pe){M("Error enviando tarjeta",pe.message,"danger")}})})))}catch{A&&(A.textContent="0"),v&&(v.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var at=new Map,gt=[],Mn=0;async function Ja(t=!1){let e=Date.now();if(!t&&gt.length>0&&e-Mn<3e4)return gt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return gt=n,Mn=e,gt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(gt=i.data,Mn=e)}catch{}return gt}function Qt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Zt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:gt;if(!n||n.length===0)return Ja(!1).catch(()=>{}),null;let o=[Qt(t.contact_phone),Qt(t.external_contact_id),Qt(t.contact_name)].filter(Boolean);if(o.length>0){let a=n.find(s=>{let r=Qt(s.phone);return r&&o.includes(r)});if(a)return a}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let a=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(a)return a}return null}function Cn(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),o=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&o&&(n.dataset.mode=t,n.classList.toggle("active",e),o.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let a=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),r=document.getElementById("chat-composer-input"),u=document.getElementById("btn-toggle-emoji-picker"),g=document.getElementById("btn-attach-media-file"),l=document.getElementById("btn-open-quick-replies-inline"),b=document.getElementById("btn-chat-action");a&&(a.classList.toggle("is-bot-locked",e),a.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let p=e||!i;r&&(r.disabled=p,r.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),u&&u.setAttribute("aria-disabled",p?"true":"false"),g&&g.setAttribute("aria-disabled",p?"true":"false"),l&&l.setAttribute("aria-disabled",p?"true":"false"),b&&(b.disabled=p)}function R(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function _t(t,e){let n=t||"read";return n==="queued"?`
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
  `}function bt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Wi(t,e){return e.find(o=>o.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function At(t,e,n="",o=""){let i=Wi(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${o}><span class="tag-dot"></span><span>${t}</span></span>`}function en(t){return new Promise((e,n)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),o.readAsDataURL(t)})}function Fa(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function qn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Bt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Vi(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function Gi(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Ka(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,o=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",a="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",a=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",a="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",a="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",a="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,r=t.detail||a;return{pct:o,detail:r,title:s}}function Ji(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:o}=Ka(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${o}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Pt=new Map;function Xa(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(o=>o.startsWith("http")?o:`https://${o}`)}function jn(t){return t?R(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function In(t){let e=Xa(t);if(e.length===0)return"";let n=e[0],o=n;try{o=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o)}&sz=128`,a=Pt.get(n);if(a){let s=a.title||o,r=a.description||"",u=a.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${R(s)}</strong>
          ${r?`<p class="wa-link-preview-desc">${R(r)}</p>`:""}
          <span class="wa-link-preview-domain">${w("link",11)} ${R(a.domain||o)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${R(o)}</strong>
        <span class="wa-link-preview-domain">${w("link",11)} ${R(o)}</span>
      </div>
    </a>
  `}async function Ki(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let o=Pt.get(n);if(o||(o=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(g=>g.json()),o&&!o.error&&Pt.set(n,o)),!o||o.error)return;let i=o.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let a=o.title||i,s=o.description||"",r=o.image||"",u=o.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${r?`<div class="wa-link-preview-img-box"><img src="${r}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${u}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${u}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${R(a)}</strong>
          ${s?`<p class="wa-link-preview-desc">${R(s)}</p>`:""}
          <span class="wa-link-preview-domain">${w("link",11)} ${R(o.domain||i)}</span>
        </div>
      `}catch{}})}function Xi(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Yi(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let o=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${R(o)}" style="cursor:pointer;">
        <img src="${n}" alt="${R(o)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${R(o)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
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
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${R(o)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${w("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${R(o)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${R(o)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${w("download",15)}
        </a>
      </div>
    </div>
  `}function Ya(t,e,n){let o=t.connections||{},i=Array.isArray(o.octuvia_accounts_json)?o.octuvia_accounts_json:[],a=i.filter(c=>c&&c.platform==="whatsapp"),s=c=>{if(!c)return"";let k=i.find(C=>C.id===c);if(!k)return"";let T=String(k.display_name||k.name||"").trim(),_=String(k.phone_number||"").trim();return T||(_?`\xB7\xB7\xB7${_.slice(-4)}`:c.slice(0,8))},r=t.conversations.filter(c=>{if(t.channelFilter!=="all"&&c.channel!==t.channelFilter||t.accountFilter&&(c.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let k=bt(c.tags_json),T=c.tag&&c.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!k.some(_=>_.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let k=t.searchQuery.toLowerCase(),T=bt(c.tags_json).join(" ").toLowerCase();return c.contact_name.toLowerCase().includes(k)||c.contact_handle.toLowerCase().includes(k)||c.last_message_text.toLowerCase().includes(k)||T.includes(k)}return!0}),u=t.selectedConversationId!==null&&r.find(c=>c.id===t.selectedConversationId)||null,g=u?t.messages.filter(c=>c.conversation_id===u.id):[],l=u?t.notes.filter(c=>c.conversation_id===u.id):[],b=u?bt(u.tags_json):[],p=u?.assigned_user_id&&t.users.find(c=>c.id===u.assigned_user_id)||null,y=r.map(c=>{let k=u?.id===c.id,T=cn(c.contact_name,"WA"),_=bt(c.tags_json),C=_.slice(0,2),B=Math.max(0,_.length-2),X=c.assigned_user_id?t.users.find(te=>te.id===c.assigned_user_id):null,I=a.length>1&&c.channel==="whatsapp"&&c.octuvia_account_id?s(c.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${k?"active":""} js-select-conv" data-conv-id="${c.id}">
          <div class="conv-avatar" style="background:${c.avatar_color};">
            ${c.avatar_url?`<img src="${R(c.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${T||"WA"}</span>`}
            <span class="conv-channel-badge ch-${c.channel}" title="${Gi(c.channel)}">
              ${sn(c.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${c.contact_name}</span>
                ${I?`<span class="conv-line-badge" title="L\xEDnea: ${R(I)}">${R(I)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${c.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${c.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${C.length>0?C.map(te=>At(te,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${c.contact_handle}</span>`}
                ${B>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${B}</span>`:""}
                ${X?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${X.full_name}">\u2022 ${X.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${c.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${c.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),v=(c,k)=>{let T=c.sender_type==="contact",_=c.sender_type==="chatbot"||c.sender_type==="bot",C=k===g.length-1,B=c.media_type==="audio",X=c.media_type==="sticker"||!!c.media_url?.includes("sticker"),I=c.media_type==="image"&&!X,te=c.media_type==="video",V=!!(c.reply_to_body||c.reply_to_media_url),pe=c.reply_to_media_type==="image"||!!c.reply_to_media_url,Z=V?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${c.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${R(c.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${pe?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${w("image",12)} Foto</span> `:""}
                ${R(c.reply_to_body||(pe?"Foto":""))}
              </div>
            </div>
            ${c.reply_to_media_url&&pe?`
              <div class="chat-quoted-thumb-box">
                <img src="${c.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",ne=c.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",x=!!c.is_forwarded?`<div class="chat-msg-forwarded-label">${w("cornerUpRight",11)} <span>Reenviado</span></div>`:"",_e=Array.isArray(c.reactions_json)?c.reactions_json:[],re=`
        ${_e.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(_e.reduce((ae,le)=>(ae[le.emoji]=(ae[le.emoji]||0)+1,ae),{})).map(([ae,le])=>`<span class="msg-reaction-chip">${R(ae)}${le>1?`<small>${le}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${c.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${w("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${c.id}"
            data-sender="${R(c.sender_name)}"
            data-body="${R(c.body||(c.media_type==="image"?"Foto":c.media_type?`[${c.media_type}]`:""))}"
            data-media-type="${c.media_type||"none"}"
            data-media-url="${c.media_url||""}"
            title="Responder"
          >
            ${w("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${c.id}"
            data-sender="${R(c.sender_name)}"
            data-body="${R(c.body||"")}"
            data-media-type="${c.media_type||"none"}"
            data-media-url="${c.media_url||""}"
            data-media-filename="${R(c.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${w("cornerUpRight",13)}
          </button>
        </div>
      `;if(B){let ae=c.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${ne}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${ae}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${C?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${ae}">
              ${x}
              ${Z}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${w("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(le=>`<span class="wa-wave-bar" style="height:${le}%;"></span>`).join("")}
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
                      <span class="wa-audio-time-stamp">${c.time_label}</span>
                      ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":_t(c.delivery_status,c.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${re}
            </div>
          </div>
        `}if(X){let ae=c.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${ne}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${ae}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${C?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${x}
              ${Z}
              <div class="wa-sticker-media-wrapper ${ae?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ae}" data-media-title="Sticker de ${R(c.sender_name)}">
                ${ae?`<img src="${ae}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Bn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(c.delivery_status,c.id)}
                </span>
              </div>
              ${re}
            </div>
          </div>
        `}if(I){let ae=c.media_url||"",le=c.body&&!c.body.startsWith("[Foto")&&c.body!=="[Foto enviada]"&&c.body!=="null"?c.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${ne}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(le||"Foto")}" data-media-type="image" data-media-url="${ae}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${C?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${x}
              ${Z}
              <div class="wa-image-media-wrapper ${ae?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ae}" data-media-title="${R(c.media_filename||"Foto de WhatsApp")}">
                ${ae?`<img src="${ae}" alt="${R(c.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Bn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(c.delivery_status,c.id)}
                </div>
              </div>
              ${le?`<div class="wa-image-caption-text">${jn(le)}</div>`:""}
              ${le?In(le):""}
              ${re}
            </div>
          </div>
        `}if(te){let ae=c.media_url||"",le=c.body&&!c.body.startsWith("[Video")&&c.body!=="[Video enviado]"&&c.body!=="null"?c.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${ne}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(le||"Video")}" data-media-type="video" data-media-url="${ae}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${C?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${x}
              ${Z}
              <div class="wa-video-media-wrapper ${ae?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${ae}" data-media-title="${R(c.media_filename||"Video de WhatsApp")}">
                <video src="${ae}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${w("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(c.delivery_status,c.id)}
                </div>
              </div>
              ${le?`<div class="wa-video-caption-text">${jn(le)}</div>`:""}
              ${le?In(le):""}
              ${re}
            </div>
          </div>
        `}let ge=c.body&&c.body!=="[Audio enviado]"?c.body:"",Se=ge?In(ge):"",fe=k>0?g[k-1]:null,we=!!fe&&fe.sender_type===c.sender_type&&fe.sender_name===c.sender_name,$e=!T&&!_&&c.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(c.sender_name||"")?"T\xFA":c.sender_name;return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${_?"is-chatbot":""} ${we?"is-grouped":""} ${ne}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(ge)}" data-media-type="${c.media_type||"none"}" data-media-url="${c.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
          <div class="chat-swipe-indicator-reply">${w("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${C?"latest-target":""}">
            ${x}
            ${!we||_||c.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${_?w("bot",12):c.sender_type==="broadcast"?w("megaphone",12):""}
                      <span>${R($e)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Xi(c.delivery_via)}</span>
                  </div>`:""}
            ${Z}
            ${Yi(c)}
            ${c.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ge?`<div class="chat-msg-text">${jn(ge)}</div>`:""}
            ${c.is_deleted?"":Se}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${c.time_label}</span>
              ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":_t(c.delivery_status,c.id)}
            </div>
            ${re}
          </div>
        </div>
      `},h="",A=g.map((c,k)=>{let T="",_=c.created_at?new Date(c.created_at):null;if(_&&!Number.isNaN(_.getTime())){let C=ea(_);C!==h&&(h=C,T=`<div class="chat-date-separator" role="separator"><span>${Zn(_)}</span></div>`)}return T+v(c,k)}).join("");return`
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
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(c=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===c.id?"active":""} js-filter-channel"
                    data-channel="${c.id}"
                    title="${c.label}"
                    aria-label="${c.label}"
                  >
                    ${sn(c.id,18)}
                  </button>
                `).join("")}
            </div>

            ${a.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${a.length})
                    </button>
                    ${a.map(c=>{let k=s(c.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===c.id?"active":""} js-filter-account" data-account-id="${R(c.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${R(k)}</span>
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
                ${t.tags.map(c=>At(c.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===c.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${c.name}" role="button" tabindex="0"`)).join("")}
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
                    value="${R(t.searchQuery)}"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${y||(t.channelFilter==="facebook"?o.fb_connected?`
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
          ${u?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${w("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${u.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  ${u.avatar_url?`<img src="${R(u.avatar_url)}" alt="" class="chat-avatar-img" />`:`<span>${cn(u.contact_name,"WA")}</span>`}
                  <span class="conv-channel-badge ch-${u.channel}">
                    ${w(Vi(u.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${u.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${u.contact_handle})</span>
                    ${p?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${p.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${b.length>0?b.map(c=>At(c,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(at.get(u.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${u.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${at.get(u.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${w("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${at.get(u.id)==="human"?"Humano":at.get(u.id)==="paused"?"Pausado":"Bot"}</span>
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
                  <span class="chat-btn-label-desktop">${(()=>{let c=Zt(u);return c?`Cliente (${c.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let c=Zt(u);if(!c)return"";let k=c.status==="suspended",T=Number(c.balance||0),_=C=>typeof window.formatCurrency=="function"?window.formatCurrency(C):`S/ ${Number(C||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${k?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${k?"#ef4444":"#10b981"};">
                      ${k?"Suspendido":c.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${R(c.customerCode||"CLI")}</strong>
                    <span>\xB7 ${R(c.serviceName||c.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${T>0?"#f59e0b":"var(--text-muted)"};font-weight:${T>0?"700":"500"};">\xB7 Saldo: ${_(T)}</span>
                    ${c.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${R(c.napCode)}</span>`:""}
                    ${c.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${R(c.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${c.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${u.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${u.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${R(u.pinned_message_body||"Mensaje fijado")}</span>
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
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${R(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${w("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${w("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${w("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${g.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${w("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${A}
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
                          <span>Respondiendo a <strong>${R(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${w("image",12)} Foto:</span> `:""}${R(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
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

                  ${(()=>{let k=(u?at.get(u.id)||"bot":"human")==="bot",T=!n||k?"disabled":"",_=!n||k?'aria-disabled="true"':'aria-disabled="false"',C=k?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje...";return`
                  <!-- Aviso de bloqueo cuando el Bot IA est\xE1 activo -->
                  <div id="chat-bot-lock-banner" class="chat-bot-lock-banner" style="display:${k?"flex":"none"};" role="status">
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

                  <form id="chat-composer-form" class="chat-composer-form ${k?"is-bot-locked":""}" style="${k?"display:none;":""}">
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
                        ${_}
                      >
                        <i class="ri-emotion-happy-line"></i>
                      </button>

                      <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                        Escribir mensaje para ${u.contact_name}
                      </label>
                      <textarea
                        id="chat-composer-input"
                        class="chat-composer-textarea"
                        rows="1"
                        enterkeyhint="send"
                        placeholder="${C}"
                        ${T}
                      ></textarea>

                      <button
                        type="button"
                        class="chat-pill-icon-btn chat-pill-qr-desktop"
                        id="btn-open-quick-replies-inline"
                        title="Respuestas r\xE1pidas"
                        aria-label="Respuestas r\xE1pidas"
                        ${_}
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
                        ${_}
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

              ${(()=>{let c=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||c&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),_=Zt(u),C=t.notes.filter(B=>B.conversation_id===u.id);return Na({conv:u,customer:_,activeTab:T,tags:t.tags,notes:C,draftNote:t.crmNoteDraft||""})})()}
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
  `}function et(t){let{sub:e,apiFetch:n,refreshInbox:o,editingItem:i,onSelect:a}=t,s=document.getElementById("global-form-dialog");if(!s)return;let r=i?.media_url||"",u=i?.media_filename||"",g=i?.media_mimetype||"";(()=>{let b=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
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
                <option value="none" ${b==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${b==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${b==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${b==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${b==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${b==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${Bt(b)} (se enviar\xE1 por WhatsApp)</label>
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
          ${e.quickReplies.map(h=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${h.shortcut}</span>
                    <strong style="font-size:0.85rem;">${h.title}</strong>
                    ${h.media_type&&h.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${w(qn(h.media_type),11)}
                            <span>${Bt(h.media_type)}: ${h.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${h.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${a?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${h.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${w("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${h.id}">
                    ${w("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${h.id}" data-shortcut="${h.shortcut}">
                    ${w("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(h=>{h.addEventListener("click",()=>{let A=Number(h.getAttribute("data-id")),H=e.quickReplies.find(c=>c.id===A);H&&a&&(a(H),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:a})});let p=s.querySelector("#qr-media-type"),y=s.querySelector("#qr-media-upload-row");p?.addEventListener("change",()=>{y&&(y.style.display=p.value==="none"?"none":"flex")});let v=s.querySelector("#qr-media-file");v?.addEventListener("change",async()=>{let h=v.files?.[0];if(!h)return;r=await en(h),u=h.name,g=h.type||"application/octet-stream";let A=s.querySelector("#qr-media-status-badge");A&&(A.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${u}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async h=>{h.preventDefault();let A=s.querySelector("#qr-shortcut").value.trim(),H=s.querySelector("#qr-title").value.trim(),c=s.querySelector("#qr-body").value.trim(),k=s.querySelector("#qr-media-type").value;if(k!=="none"&&!r){M("Suba un archivo multimedia",`Seleccione un archivo de ${Bt(k)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let T={shortcut:A,title:H,body:c,media_type:k,media_url:k==="none"?"":r,media_filename:k==="none"?"":u,media_mimetype:k==="none"?"":g};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(T)}),M("Respuesta actualizada",`El comando /${A} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(T)}),M("Respuesta creada",`El comando /${A} ya est\xE1 disponible con /.`,"success")),await o(),et({sub:e,apiFetch:n,refreshInbox:o})}catch(T){M("Error guardando respuesta",T.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(h=>{h.addEventListener("click",()=>{let A=Number(h.getAttribute("data-id")),H=e.quickReplies.find(c=>c.id===A);H&&et({sub:e,apiFetch:n,refreshInbox:o,editingItem:H})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(h=>{h.addEventListener("click",async()=>{let A=Number(h.getAttribute("data-id")),H=h.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${A}`,{method:"DELETE"}),M("Respuesta eliminada",`Se elimin\xF3 /${H}.`,"info"),await o(),et({sub:e,apiFetch:n,refreshInbox:o})}catch(c){M("Error al eliminar",c.message,"danger")}})})})(),s.open||s.showModal()}function Ht(t){let{sub:e,apiFetch:n,refreshInbox:o,editingTag:i}=t,a=document.getElementById("global-form-dialog");if(!a)return;a.innerHTML=`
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
        ${e.tags.map(u=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${At(u.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${u.scope==="chat"?"Chats":u.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${u.id}">
                  ${w("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${u.id}" data-name="${u.name}">
                  ${w("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,a.querySelector("#close-tags-manager")?.addEventListener("click",()=>a.close());let s=a.querySelector("#tag-crud-color"),r=a.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{r&&(r.value=s.value)}),a.querySelector("#tag-crud-form")?.addEventListener("submit",async u=>{u.preventDefault();let g=a.querySelector("#tag-crud-name").value.trim(),l=s?.value||"#6366f1",b=a.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:g,color:l,scope:b})}),M("Etiqueta actualizada",`Se actualiz\xF3 "${g}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:g,color:l,scope:b})}),M("Etiqueta creada",`La etiqueta "${g}" est\xE1 lista para usarse.`,"success")),await o(),Ht({sub:e,apiFetch:n,refreshInbox:o})}catch(p){M("Error guardando etiqueta",p.message,"danger")}}),a.querySelectorAll(".js-edit-tag-item").forEach(u=>{u.addEventListener("click",()=>{let g=Number(u.getAttribute("data-id")),l=e.tags.find(b=>b.id===g);l&&Ht({sub:e,apiFetch:n,refreshInbox:o,editingTag:l})})}),a.querySelectorAll(".js-delete-tag-item").forEach(u=>{u.addEventListener("click",async()=>{let g=Number(u.getAttribute("data-id"));try{await n(`/api/inbox/tags/${g}`,{method:"DELETE"}),await o(),Ht({sub:e,apiFetch:n,refreshInbox:o})}catch(l){M("Error al eliminar etiqueta",l.message,"danger")}})}),a.open||a.showModal()}function Qa(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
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
      <img src="${t.mediaUrl}" alt="${R(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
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
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${R(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${R(t.mediaTitle||"Archivo Adjunto")}</strong>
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
        <a href="${t.mediaUrl}" download="${R(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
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
  `,document.body.appendChild(e);let o=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",o),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&o()}),t.mediaType==="image"){let i=1,a=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),a&&(a.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,a&&(a.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),a=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),r=e.querySelector(".js-theater-scrub"),u=e.querySelector(".js-theater-time"),g=e.querySelector(".js-theater-speed"),l=e.querySelector(".js-theater-mute"),b=e.querySelector(".js-theater-fullscreen");if(i){let p=k=>{if(isNaN(k)||!isFinite(k))return"0:00";let T=Math.floor(k/60),_=Math.floor(k%60);return`${T}:${_<10?"0":""}${_}`},y=()=>{if(u&&(u.textContent=`${p(i.currentTime)} / ${p(i.duration||0)}`),s&&i.duration){let k=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${k}%`}};i.addEventListener("timeupdate",y),i.addEventListener("loadedmetadata",y);let v=()=>{i.paused?(i.play().catch(()=>{}),a&&(a.innerHTML=w("pause",18))):(i.pause(),a&&(a.innerHTML=w("play",18)))};if(a?.addEventListener("click",v),i.addEventListener("click",v),i.addEventListener("ended",()=>{a&&(a.innerHTML=w("play",18))}),r){let k=T=>{let _=r.getBoundingClientRect(),B=Math.max(0,Math.min(_.width,T.clientX-_.left))/_.width;i.duration&&(i.currentTime=B*i.duration,y())};r.addEventListener("click",k)}let h=[1,1.25,1.5,2],A=0;g?.addEventListener("click",()=>{A=(A+1)%h.length;let k=h[A];i.playbackRate=k,g&&(g.textContent=`${k}x`)}),l?.addEventListener("click",()=>{i.muted=!i.muted,l&&(l.innerHTML=i.muted?w("volumeX",17):w("volume2",17))}),b?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let H=k=>{k.key===" "||k.code==="Space"?(k.preventDefault(),v()):k.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):k.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):k.key==="m"||k.key==="M"?(i.muted=!i.muted,l&&(l.innerHTML=i.muted?w("volumeX",17):w("volume2",17))):(k.key==="f"||k.key==="F")&&b?.click()};window.addEventListener("keydown",H),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",H)})}}}function ts(t,e){t.querySelectorAll(".chat-msg-row").forEach(o=>{let i=0,a=0,s=!1,r=0,u=o.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");u&&(o.addEventListener("touchstart",g=>{g.touches.length===1&&(i=g.touches[0].clientX,a=g.touches[0].clientY,s=!1,r=0,u.style.transition="none")},{passive:!0}),o.addEventListener("touchmove",g=>{if(g.touches.length!==1)return;let l=g.touches[0].clientX-i,b=g.touches[0].clientY-a;if(!s&&Math.abs(l)>10&&Math.abs(l)>Math.abs(b)*1.2&&(s=!0),s){let p=Math.sign(l)*Math.min(80,Math.pow(Math.abs(l),.85)*2.2);r=l,u.style.transform=`translateX(${p}px)`,o.classList.toggle("swipe-active",Math.abs(p)>35)}},{passive:!0}),o.addEventListener("touchend",()=>{if(s&&(u.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",u.style.transform="translateX(0)",o.classList.remove("swipe-active"),Math.abs(r)>55)){let g=Number(o.getAttribute("data-id")||0),l=o.getAttribute("data-sender")||"Mensaje",b=o.getAttribute("data-body")||"",p=o.getAttribute("data-media-type")||"none",y=o.getAttribute("data-media-url")||"";g&&(navigator.vibrate&&navigator.vibrate(35),e({id:g,sender:l,body:b,media_type:p,media_url:y}))}},{passive:!0}))})}function _n(t){let{messageId:e,body:n,mediaType:o,mediaUrl:i,mediaFilename:a,sub:s,apiFetch:r,refreshInbox:u}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let g=new Set,l="",b=document.createElement("div");b.id="crm-forward-modal-overlay",b.className="system-confirm-overlay";let p="";o==="image"&&i?p=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${w("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(n||"Foto de WhatsApp")}</span>
      </div>
    `:o==="video"?p=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${w("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${w("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(n||"Video")}</span>
      </div>
    `:o==="audio"?p=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${w("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:o==="document"?p=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${w("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(a||"Archivo adjunto")}</span>
      </div>
    `:p=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${R(n)}
      </div>
    `,b.innerHTML=`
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
        ${p}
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
  `,document.body.appendChild(b);let y=b.querySelector("#forward-contacts-container"),v=b.querySelector("#forward-search-input"),h=b.querySelector("#btn-confirm-forward"),A=b.querySelector("#forward-confirm-text"),H=b.querySelector("#forward-selected-count"),c=()=>{let _=l.toLowerCase().trim(),C=s.conversations.filter(B=>_?B.contact_name.toLowerCase().includes(_)||B.contact_handle.toLowerCase().includes(_):!0);if(C.length===0){y.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}y.innerHTML=C.map(B=>{let X=g.has(B.id),I=B.contact_name?B.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${X?"is-selected":""}" data-conv-id="${B.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${X?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${I}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${R(B.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${R(B.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${B.channel}
            </span>
          </div>
        `}).join(""),y.querySelectorAll(".forward-contact-item").forEach(B=>{B.addEventListener("click",()=>{let X=Number(B.getAttribute("data-conv-id"));X&&(g.has(X)?g.delete(X):g.add(X),k(),c())})})},k=()=>{let _=g.size;H.textContent=`${_} chat${_===1?"":"s"} seleccionado${_===1?"":"s"}`,_===0?(h.disabled=!0,A.textContent="Reenviar"):_===1?(h.disabled=!1,A.textContent="Reenviar a 1 chat"):(h.disabled=!1,A.textContent=`Reenviar a ${_} chats`)};v?.addEventListener("input",()=>{l=v.value,c()});let T=()=>b.remove();b.querySelector("#btn-close-forward-modal")?.addEventListener("click",T),b.querySelector("#btn-cancel-forward")?.addEventListener("click",T),b.addEventListener("click",_=>{_.target===b&&T()}),h.addEventListener("click",async()=>{if(g.size!==0){h.disabled=!0,h.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await r(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(g)})}),M("Mensaje reenviado",`El mensaje fue reenviado a ${g.size} chat(s) con \xE9xito.`,"success"),T(),await u()}catch(_){M("Error al reenviar",_.message||"No se pudo reenviar el mensaje","danger"),h.disabled=!1,k()}}}),c(),setTimeout(()=>v?.focus(),80)}function ns(t){let{sub:e,apiFetch:n,refreshInbox:o}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(l=>l&&l.platform==="whatsapp"):[],a=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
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
                  ${i.map(l=>{let b=l.display_name||l.name||l.phone_number||l.id,p=l.phone_number&&l.phone_number!==b?` (${l.phone_number})`:"";return`<option value="${R(l.id)}" ${l.id===a?"selected":""}>${R(b+p)}</option>`}).join("")}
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
  `,document.body.appendChild(s);let r=l=>{l.key==="Escape"&&(l.stopPropagation(),u())};window.addEventListener("keydown",r);let u=()=>{window.removeEventListener("keydown",r),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",u),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",u),s.addEventListener("click",l=>{l.target===s&&u()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async l=>{l.preventDefault();let b=s.querySelector("#new-contact-name"),p=s.querySelector("#new-contact-phone"),y=s.querySelector("#btn-submit-new-contact"),v=b.value.trim(),h=p.value.trim(),A=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!v||!h))try{y.disabled=!0,y.textContent="Iniciando chat...";let H=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:v,contact_handle:h,channel:"whatsapp",...A?{octuvia_account_id:A}:{}})});u(),e.selectedConversationId=H.id,await o(),M("Chat Abierto",`Conversaci\xF3n lista con ${v}.`,"success")}catch(H){y.disabled=!1,y.textContent="Comenzar Chat",M("Error al iniciar chat",H.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var U=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function St(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function eo(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=U.audio,o=!n.paused&&!n.ended,i=n.duration||0,a=n.currentTime||0,s=i>0?a/i*100:0;if(U.currentMessageId){let u=document.querySelector(`.chat-msg-row[data-id="${U.currentMessageId}"] .wa-audio-bubble`);if(u){let g=u.querySelector(".js-wa-audio-toggle"),l=u.querySelector(".js-wa-audio-fill"),b=u.querySelector(".js-wa-audio-time"),p=u.querySelector(".js-wa-audio-speed");g&&(g.innerHTML=o?w("pause",16):w("play",16)),l&&(l.style.width=`${s}%`),b&&(b.textContent=o||a>0?St(a):St(i)),p&&(p.textContent=`${U.playbackRate}x`),o?u.classList.add("playing"):u.classList.remove("playing")}}let r=document.getElementById("nexus-floating-audio-bar");if(r){let g=window.__nexusCurrentSubState?.selectedConversationId!==U.conversationId,l=U.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${U.currentMessageId}"]`):!1;if(!!U.currentSrc&&(g||!l)){r.style.display="flex";let p=r.querySelector(".js-floating-audio-toggle"),y=r.querySelector(".js-floating-audio-sender"),v=r.querySelector(".js-floating-audio-fill"),h=r.querySelector(".js-floating-audio-time"),A=r.querySelector(".js-floating-audio-speed");p&&(p.innerHTML=o?w("pause",18):w("play",18)),y&&(y.innerHTML=`${w("mic",13)} <span>${R(U.senderName||"Nota de voz")}</span>`),v&&(v.style.width=`${s}%`),h&&(h.textContent=`${St(a)} / ${St(i)}`),A&&(A.textContent=`${U.playbackRate}x`)}else r.style.display="none"}},e=U.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),U.currentSrc=null,U.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function as(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,eo();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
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
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let o=U.audio;o.paused?o.play().catch(()=>{}):o.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let o=e?.querySelector(".js-floating-audio-track");if(!o)return;let i=o.getBoundingClientRect(),a=n.clientX-i.left,s=Math.max(0,Math.min(1,a/i.width));U.audio.duration&&(U.audio.currentTime=s*U.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),U.playbackRate===1?U.playbackRate=1.5:U.playbackRate===1.5?U.playbackRate=2:U.playbackRate=1,U.audio.playbackRate=U.playbackRate;let o=e?.querySelector(".js-floating-audio-speed");o&&(o.textContent=`${U.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),U.audio.pause(),U.currentSrc=null,U.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let o=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;U.conversationId&&o&&i&&o.selectedConversationId!==U.conversationId&&(o.selectedConversationId=U.conversationId,i())}))}function os(t=document,e){eo(),t.querySelectorAll(".wa-audio-bubble").forEach(o=>{let i=o.closest(".chat-msg-row"),a=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",r=o.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",u=o.querySelector(".js-wa-audio-toggle"),g=o.querySelector(".js-wa-audio-fill"),l=o.querySelector(".js-wa-audio-track"),b=o.querySelector(".js-wa-audio-time"),p=o.querySelector(".js-wa-audio-speed");if(!(!u||!r)){if(U.currentMessageId===a&&U.currentSrc===r){let y=U.audio,v=!y.paused&&!y.ended;u.innerHTML=v?w("pause",16):w("play",16),v&&o.classList.add("playing");let h=y.duration||0,A=y.currentTime||0,H=h>0?A/h*100:0;g&&(g.style.width=`${H}%`),b&&(b.textContent=v||A>0?St(A):St(h)),p&&(p.textContent=`${U.playbackRate}x`)}u.addEventListener("click",y=>{y.stopPropagation();let v=U.audio;U.currentSrc===r?v.paused?v.play().catch(()=>{}):v.pause():(v.pause(),U.currentSrc=r,U.currentMessageId=a,U.conversationId=e?.selectedConversationId||null,U.senderName=s,v.src=r,v.playbackRate=U.playbackRate,v.play().catch(()=>{}))}),l?.addEventListener("click",y=>{y.stopPropagation();let v=U.audio;U.currentSrc!==r&&(v.pause(),U.currentSrc=r,U.currentMessageId=a,U.conversationId=e?.selectedConversationId||null,U.senderName=s,v.src=r,v.playbackRate=U.playbackRate);let h=l.getBoundingClientRect(),A=y.clientX-h.left,H=Math.max(0,Math.min(1,A/h.width));v.duration&&(v.currentTime=H*v.duration),v.paused&&v.play().catch(()=>{})}),p?.addEventListener("click",y=>{y.stopPropagation(),U.playbackRate===1?U.playbackRate=1.5:U.playbackRate===1.5?U.playbackRate=2:U.playbackRate=1,U.audio.playbackRate=U.playbackRate,p.textContent=`${U.playbackRate}x`})}})}function is(t){let{messageId:e,currentBody:n,apiFetch:o,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let a=document.createElement("div");a.id="inbox-edit-msg-modal",a.className="system-confirm-overlay",a.innerHTML=`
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
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${R(n)}</textarea>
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
  `,document.body.appendChild(a);let s=a.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let r=()=>a.remove();a.querySelector("#btn-close-edit-modal")?.addEventListener("click",r),a.querySelector("#btn-cancel-edit")?.addEventListener("click",r),a.addEventListener("click",g=>{g.target===a&&r()}),a.querySelector("#form-edit-message")?.addEventListener("submit",async g=>{g.preventDefault();let l=s.value.trim();if(!l)return;let b=a.querySelector("#btn-submit-edit");b.disabled=!0,b.textContent="Guardando...";try{await o(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:l})}),r(),await i(),M("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(p){b.disabled=!1,b.textContent="Guardar Cambios",M("Error al editar",p.message||"No se pudo editar el mensaje","danger")}})}function ss(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${R(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let o=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),a=document.getElementById("upload-progress-pct");i&&(i.style.width=`${o}%`),a&&(a.textContent=`${o}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function rs(t,e,n){return new Promise((o,i)=>{let a=new XMLHttpRequest;a.open("POST",t),a.withCredentials=!0,a.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),r=s?JSON.parse(s)?.token:"";r&&a.setRequestHeader("Authorization",`Bearer ${r}`);let u=localStorage.getItem("turbonetwork_active_tenant")||"";u&&a.setRequestHeader("x-tenant-id",u)}catch{}a.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},a.onload=()=>{let s={};try{s=a.responseText?JSON.parse(a.responseText):{}}catch{s={error:a.responseText||"Error de respuesta del servidor"}}a.status>=200&&a.status<300?o(s):i(new Error(s.error||s.message||`Error HTTP ${a.status}`))},a.onerror=()=>i(new Error("Error de red al subir el archivo.")),a.send(JSON.stringify(e))})}var Ne=null,Ua=!1,Wa=new WeakMap,An=!1,yt="",mt=null,ot=0,Va=null;function cs(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),o=e.createGain();n.type="sine",n.frequency.value=660,o.gain.setValueAtTime(1e-4,e.currentTime),o.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),o.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(o),o.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function to(){document.getElementById("wa-conn-banner")?.remove()}function ls(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${w("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${w("close",14)}</button>
  `}function Ga(t){if(!t)return;if(t==="connected"){mt!==null&&(window.clearTimeout(mt),mt=null);let o=An&&yt!==""&&yt!=="connected";An=!0,yt=t,to(),o&&M("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=yt==="connected"||An;if(yt=t,!e)return;ls(t),mt!==null&&window.clearTimeout(mt);let n=t==="awaiting_scan"||t==="disconnected";mt=window.setTimeout(()=>{if(mt=null,yt!=="connected"){cs();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function Hn(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(ot=0);let o=n>=260||ot>0;t.style.display=o?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=ot>0?String(ot):"",i.style.display=ot>0?"inline-flex":"none")}function ds(){Ua||(Ua=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&Ne){t.stopPropagation();let r=n.getAttribute("data-id");if(!r)return;n.disabled=!0;try{await Ne.apiFetch(`/api/inbox/messages/${r}/retry`,{method:"POST"}),await Ne.refreshInbox()}catch(u){n.disabled=!1,M("No se pudo reintentar",u.message,"danger")}return}let o=e.closest(".js-retry-media");if(o){t.stopPropagation();let r=o.closest(".wa-media-failed"),u=r?Wa.get(r):void 0;if(r&&u){let g=`r=${Date.now()}`;r.innerHTML=u.replace(/(src=")([^"]+)(")/g,(l,b,p,y)=>`${b}${p}${p.includes("?")?"&":"?"}${g}${y}`),r.classList.remove("wa-media-failed"),r.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&Ne){t.stopPropagation(),Ne.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){to();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let r=document.getElementById("msg-reaction-popover"),u=r?.getAttribute("data-for");r?.remove();let g=i.getAttribute("data-id")||"";if(u===g)return;let l=document.createElement("div");l.id="msg-reaction-popover",l.className="msg-reaction-popover",l.setAttribute("data-for",g),l.setAttribute("role","menu"),l.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(y=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${y}" aria-label="Reaccionar con ${y}">${y}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${w("close",13)}</button>`,document.body.appendChild(l);let b=i.getBoundingClientRect(),p=l.offsetWidth||260;l.style.top=`${Math.max(8,b.top-48)}px`,l.style.left=`${Math.min(window.innerWidth-p-8,Math.max(8,b.left-p/2))}px`;return}let a=e.closest(".js-pick-reaction");if(a&&Ne){t.stopPropagation();let r=document.getElementById("msg-reaction-popover"),u=r?.getAttribute("data-for"),g=a.getAttribute("data-emoji")||"";if(r?.remove(),!u)return;try{await Ne.apiFetch(`/api/inbox/messages/${u}/reaction`,{method:"POST",body:JSON.stringify({emoji:g})}),await Ne.refreshInbox()}catch(l){M("No se pudo reaccionar",l.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&Ne){t.stopPropagation();let r=document.getElementById("chat-messages-scroller"),u=r?.scrollHeight??0,g=r?.scrollTop??0;s.disabled=!0,Ne.sub.messageLimit=(Ne.sub.messageLimit||250)+250;try{await Ne.refreshInbox();let l=document.getElementById("chat-messages-scroller");l&&(l.scrollTop=l.scrollHeight-u+g)}catch(l){M("No se pudieron cargar mensajes anteriores",l.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let r=document.getElementById("chat-messages-scroller");r&&r.scrollTo({top:r.scrollHeight,behavior:"smooth"}),ot=0,Hn()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Wa.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Bn(!0))},!0))}function no(t){let{sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i,rerender:a}=t;if(Ne={sub:e,apiFetch:n,refreshInbox:o,goToConnectionsTab:i},ds(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let d=String(e.connections.wa_qr_status);d!==yt&&Ga(d)}Va!==e.selectedConversationId&&(ot=0,Va=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",Hn,{passive:!0}),window.setTimeout(Hn,60);let r=[],u=-1,g=document.getElementById("chat-search-input"),l=document.getElementById("chat-search-count"),b=d=>{r.forEach(f=>f.classList.remove("chat-search-current"));let m=r[u];m&&(m.classList.add("chat-search-current"),d&&m.scrollIntoView({block:"center",behavior:"smooth"})),l&&(l.textContent=r.length>0?`${u+1} de ${r.length}`:g?.value.trim()?"Sin resultados":"")},p=d=>{document.querySelectorAll(".chat-search-hit").forEach(f=>f.classList.remove("chat-search-hit","chat-search-current")),r=[];let m=(e.messageSearch?.query||"").trim().toLowerCase();m&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(f=>{(f.textContent||"").toLowerCase().includes(m)&&(f.classList.add("chat-search-hit"),r.push(f))}),u=r.length>0?r.length-1:-1,b(d)},y=d=>{r.length!==0&&(u=(u+d+r.length)%r.length,b(!0))},v=document.getElementById("btn-toggle-conv-bot-mode");if(v){let d=Number(v.dataset.convId||0),m=d>0?at.get(d):void 0;Cn(m||"bot"),d>0&&n(`/api/bot/conversations/${d}/state`).then(f=>{let S=f?.state?.mode||"bot";at.set(d,S),Cn(S)}).catch(()=>{}),v.addEventListener("click",async()=>{if(!d)return;let S=(v.dataset.mode||"bot")==="bot"?"human":"bot";try{let $=(await n(`/api/bot/conversations/${d}/mode`,{method:"PUT",body:JSON.stringify({mode:S})}))?.state?.mode||S;at.set(d,$),Cn($),M($==="human"?"Atenci\xF3n Humana":"Bot Activo",$==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(E){M("Error",E.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Un(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Dt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Dt()}),Xn(),Yn(()=>{e.mobileView="list",a()}),Qn(()=>{e.sideDrawerTab=null,a()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let d=e.conversations.find(f=>f.id===e.selectedConversationId);if(!d)return;let m=d.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${d.id}/status`,{method:"PATCH",body:JSON.stringify({status:m})}),d.conversation_status=m,M(m==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),a()}catch(f){M("Error",f.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let d=e.conversations.find(m=>m.id===e.selectedConversationId);d&&Nt(d,async()=>{await o()})});let h=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let d=e.conversations.find(f=>f.id===e.selectedConversationId);if(!d?.octuvia_conversation_id)return;let m=Date.now();m-h<8e3||(h=m,n(`/api/inbox/conversations/${d.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let d=!e.messageSearch?.open;e.messageSearch={open:d,query:d&&e.messageSearch?.query||""},a(),d&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},a()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>y(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>y(-1));let A=null;g?.addEventListener("input",()=>{e.messageSearch={open:!0,query:g.value},A!==null&&window.clearTimeout(A),A=window.setTimeout(()=>p(!0),180)}),g?.addEventListener("keydown",d=>{d.key==="Enter"?(d.preventDefault(),y(d.shiftKey?-1:1)):d.key==="Escape"&&(e.messageSearch={open:!1,query:""},a())}),e.messageSearch?.open&&e.messageSearch.query&&p(!1),an(),Qi(),as({sub:e,rerender:a}),os(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ge.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(d=>{d.addEventListener("click",()=>{e.selectedConversationId=null,a()})});let H=d=>{let m=document.getElementById("chat-composer-input"),f=document.getElementById("slash-command-popover");if(f&&(f.style.display="none"),d.media_type&&d.media_type!=="none"&&d.media_url){e.pendingAttachment={media_type:d.media_type,media_url:d.media_url,media_filename:d.media_filename||`${d.shortcut}`,media_mimetype:d.media_mimetype||"application/octet-stream"},a();let S=document.getElementById("chat-composer-input");S&&(S.value=d.body,S.focus())}else m&&(m.value=d.body,m.focus())},c=0,k=!1,T=null,_=async(d=!1)=>{if(k)return;if(!document.querySelector(".inbox-workspace-100vh")){an();return}k=!0;let m=document.activeElement,f=m&&(m.id==="inbox-search-input"||m.id==="chat-composer-input"||m.id==="new-conv-note-input");try{let S=!1;try{let de=await n("/api/inbox/sync-status"),K=!!e.waSync?.active;if(e.waSync=de,de.active){if(!document.getElementById("wa-sync-banner"))a();else{let{pct:Pe,detail:Re,title:Je}=Ka(de),ze=document.getElementById("wa-sync-title"),Ie=document.getElementById("wa-sync-detail"),We=document.getElementById("wa-sync-bar-fill");ze&&(ze.textContent=Je),Ie&&(Ie.textContent=Re),We&&(We.style.width=`${Pe}%`)}if(!d&&Date.now()-c<2e3)return}else if(K){S=!0;let ye=document.getElementById("wa-sync-banner");ye&&ye.remove()}}catch{}c=Date.now();let E=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",$=await n(E);if(Tt===0)Tt=$.messages.reduce((de,K)=>Math.max(de,K.id),0);else{let de=$.messages.filter(K=>K.id>Tt&&K.sender_type==="contact");if(de.length>0){let K=de[de.length-1];Tt=$.messages.reduce((ye,Pe)=>Math.max(ye,Pe.id),0),Zi(K.sender_name,K.body),M(`Mensaje de ${K.sender_name}`,K.body||"Nuevo archivo o nota de voz recibido.","info")}else Tt=Math.max(Tt,$.messages.reduce((K,ye)=>Math.max(K,ye.id),0))}let Q=$.messages.length!==e.messages.length,se=($.messages[$.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),ce=$.messages.some(de=>{let K=e.messages.find(ye=>ye.id===de.id);return K&&(K.delivery_status!==de.delivery_status||JSON.stringify(K.reactions_json||[])!==JSON.stringify(de.reactions_json||[]))}),Ee=$.conversations.some(de=>{let K=e.conversations.find(ye=>ye.id===de.id);return K&&K.unread_count!==de.unread_count});if(Q||se||ce||Ee||S||$.conversations.length!==e.conversations.length){let de=document.activeElement?.id==="chat-composer-input",K=document.getElementById("chat-composer-input")?.value||"",ye=document.getElementById("chat-composer-input")?.selectionStart??K.length,Pe=document.getElementById("chat-composer-input")?.selectionEnd??K.length,Je=document.querySelector(".inbox-conversations-list")?.scrollTop??0,ze=document.getElementById("chat-messages-scroller"),Ie=ze?.scrollTop??0,We=ze?ze.scrollHeight-ze.scrollTop-ze.clientHeight<90:!0,Ke=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Ce=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",st=document.activeElement?.id==="chat-search-input",nt=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!We&&e.selectedConversationId){let Le=new Set(e.messages.map(ct=>ct.id));ot+=$.messages.filter(ct=>!Le.has(ct.id)&&ct.sender_type==="contact").length}e.conversations=$.conversations,e.messages=$.messages,e.selectedConversationId&&Ge.set(e.selectedConversationId,$.messages),e.connections=$.connections,e.quickReplies=$.quickReplies||e.quickReplies,e.tags=$.tags||e.tags,e.notes=$.notes||e.notes,a();let vt=document.querySelector(".inbox-conversations-list");vt&&Je>0&&(vt.scrollTop=Je);let Mt=document.getElementById("chat-messages-scroller");if(Mt&&(We?Mt.scrollTop=Mt.scrollHeight:Mt.scrollTop=Ie),Ke){let Le=document.getElementById("inbox-pc-dropdown-menu");Le&&(Le.style.display="flex")}if(st){let Le=document.getElementById("chat-search-input");if(Le){Le.focus();try{Le.setSelectionRange(Le.value.length,Le.value.length)}catch{}}}if(Ce){let Le=document.getElementById("chat-emoji-picker-popover"),ct=document.getElementById("btn-toggle-emoji-picker");if(Le){Le.style.display="flex",ct&&ct.setAttribute("aria-expanded","true");let Nn=Le.querySelector(`.chat-emoji-tab[data-emoji-cat="${nt}"]`);Nn&&nt!=="freq"&&Nn.click()}}let rt=document.getElementById("chat-composer-input");if(rt&&(K&&(rt.value=K),de||f)){rt.focus();try{rt.setSelectionRange(ye,Pe)}catch{}}}}catch{}finally{k=!1}};if(typeof EventSource<"u")try{qt=new EventSource("/api/inbox/events"),qt.addEventListener("inbox",d=>{try{let m=d.data?JSON.parse(d.data):null;if(m?.type==="connection_status"){Ga(String(m.status||""));let f=document.getElementById("inbox-wa-live-pill"),S=document.getElementById("inbox-wa-live-label");if(f&&S){let E=m.status==="connected"?"#10b981":"#f59e0b";f.style.setProperty("--tag-color",E),S.textContent=m.status==="connected"?"WhatsApp en vivo":m.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{_(!0)},25)})}catch{}nn=window.setInterval(()=>{document.hidden||_(!1)},1200);let C=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",d=>{d.stopPropagation(),C&&(C.style.display=C.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{C&&(C.style.display="none")});let B=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{B&&(B.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{B&&(B.style.display="none")}),B?.addEventListener("click",d=>{d.target===B&&(B.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(d=>{d.addEventListener("click",async()=>{C&&(C.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-whatsapp",{method:"POST"});await o(),M(m.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",m.message||`${m.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,m.synced?"success":"info")}catch(m){M("Error al sincronizar WhatsApp",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(d=>{d.addEventListener("click",async()=>{C&&(C.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-instagram",{method:"POST"});await o(),M(m.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",m.message||(m.synced?`Se sincronizaron ${m.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),m.synced?"success":"info")}catch(m){M("Error al sincronizar Instagram",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(d=>{d.addEventListener("click",async()=>{C&&(C.style.display="none"),B&&(B.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await o(),M("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(m){M("Error al sincronizar redes",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(d=>{d.addEventListener("click",async()=>{C&&(C.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-facebook",{method:"POST"});await o(),M("Facebook Sincronizado",`Se descargaron ${m.syncedConversations} chats y ${m.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(m){M("Error al sincronizar Facebook",m.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(d=>{d.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(d=>{d.addEventListener("click",()=>{C&&(C.style.display="none"),B&&(B.style.display="none"),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:H})})}),document.querySelectorAll(".js-opt-tags").forEach(d=>{d.addEventListener("click",()=>{C&&(C.style.display="none"),B&&(B.style.display="none"),Ht({sub:e,apiFetch:n,refreshInbox:o})})});let X=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Ot({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let m=document.getElementById("global-form-dialog");if(!m)return;m.innerHTML=`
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
    `;let f=()=>m.close();m.querySelector("#close-broadcast-modal")?.addEventListener("click",f),m.querySelector("#cancel-broadcast-modal")?.addEventListener("click",f),m.querySelector("#broadcast-modal-form")?.addEventListener("submit",async S=>{S.preventDefault();let E=m.querySelector("#broadcast-message-text").value.trim();try{let $=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:E})});f(),await o(),M("Difusi\xF3n enviada",`Mensaje masivo enviado a ${$.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch($){M("Error en difusi\xF3n masiva",$.message,"danger")}}),m.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(d=>{d.addEventListener("click",async()=>{C&&(C.style.display="none"),B&&(B.style.display="none"),await X()})}),document.querySelectorAll(".js-filter-channel").forEach(d=>{d.addEventListener("click",()=>{let m=d.getAttribute("data-channel")||"all";e.channelFilter=m,m!=="whatsapp"&&m!=="all"&&(e.accountFilter=""),a()})}),document.querySelectorAll(".js-filter-account").forEach(d=>{d.addEventListener("click",()=>{e.accountFilter=d.getAttribute("data-account-id")||"",a()})}),document.querySelectorAll(".js-filter-tag").forEach(d=>{d.addEventListener("click",()=>{let m=d.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===m?"":m,a()})});let I=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),a();else{e.searchOpen=!0;let m=document.getElementById("inbox-search-collapse"),f=document.getElementById("btn-toggle-inbox-search");m&&f?(m.classList.add("is-open"),f.classList.add("is-open"),f.setAttribute("aria-expanded","true"),f.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(a(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),I?.addEventListener("input",()=>{e.searchQuery=I.value,a();let d=document.getElementById("inbox-search-input");d&&(d.focus(),d.setSelectionRange(d.value.length,d.value.length))}),document.querySelectorAll(".js-select-conv").forEach(d=>{d.addEventListener("click",()=>{let m=Number(d.getAttribute("data-conv-id"));if(e.selectedConversationId===m)return;e.selectedConversationId=m,e.messageLimit=250,e.messageSearch={open:!1,query:""};let f=e.conversations.find(S=>S.id===m);f&&(f.unread_count=0),Ge.has(m)?(e.messages=Ge.get(m),a()):(e.messages=[],a()),n(`/api/inbox/conversations/${m}/messages?limit=250`).then(S=>{let E=Ge.get(m)?.length??-1;Ge.set(m,S),e.selectedConversationId===m&&(S.length!==E||e.messages.length!==S.length)&&(e.messages=S,a())}).catch(()=>{}),n(`/api/inbox/conversations/${m}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,a()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Ja(!0).then(()=>a()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,a()});let te=e.conversations.find(d=>d.id===e.selectedConversationId)||e.conversations[0];te&&Da({conv:te,customer:Zt(te),apiFetch:n,refreshInbox:o,onSwitchTab:d=>{e.crmRightTab=d,e.sideDrawerTab=d==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,a()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,a()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",d=>{if(d.target?.closest("#btn-unpin-conv-msg"))return;let m=d.currentTarget.dataset.msgId;if(!m)return;let f=document.querySelector(`.chat-msg-row[data-id="${m}"]`);f&&(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>f.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async d=>{if(d.stopPropagation(),!!te)try{await n(`/api/inbox/conversations/${te.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await o()}catch{}});let V=window;V.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let d=document.getElementById("chat-emoji-picker-popover");if(d&&d.style.display==="flex")return;let m=document.getElementById("chat-attach-submenu");m&&m.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),a())},V.__turboEscCloseChatBound||(V.__turboEscCloseChatBound=!0,document.addEventListener("keydown",d=>{d.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||V.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-select-conv").forEach(d=>{d.addEventListener("contextmenu",m=>{let f=m;f.preventDefault(),f.stopPropagation();let S=Number(d.getAttribute("data-conv-id")),E=e.conversations.find($=>$.id===S);E&&Ha(f.clientX,f.clientY,{conv:E,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:o})})}),document.querySelectorAll(".chat-msg-row").forEach(d=>{d.addEventListener("contextmenu",m=>{let f=m;if(f.preventDefault(),f.stopPropagation(),!te)return;let S=Number(d.getAttribute("data-id")),E=e.messages.find($=>$.id===S);E&&qa(f.clientX,f.clientY,{conv:te,msg:E,apiFetch:n,refreshInbox:o,onReply:$=>{e.replyingTo={id:$.id,sender:$.sender_name||($.sender_type==="contact"?te.contact_name:"Agente"),body:$.body||"",media_url:$.media_url,media_type:$.media_type},a(),document.getElementById("chat-composer-input")?.focus()},onForward:$=>{_n({messageId:$.id,sender:$.sender_name||"Mensaje",body:$.body||"",mediaType:$.media_type||"none",mediaUrl:$.media_url||"",mediaFilename:$.media_filename||"",sub:e,apiFetch:n,refreshInbox:o})},onOpenNotesWithDraft:$=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=$,e.crmPanelClosedByUser=!1,a(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let pe=d=>{d&&d.addEventListener("click",()=>{let m=Number(d.dataset.customerId||0);m&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(m)})};pe(document.getElementById("btn-chat-open-customer-360")),pe(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let d=e.conversations.find(m=>m.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:d?.contact_name||"",phone:d?.contact_phone||d?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",a()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Ht({sub:e,apiFetch:n,refreshInbox:o})});let Z=e.conversations.find(d=>d.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(d=>{d.addEventListener("click",async()=>{if(!Z)return;let m=d.getAttribute("data-tag-name")||"";if(!m)return;let f=bt(Z.tags_json),E=f.some($=>$.toLowerCase()===m.toLowerCase())?f.filter($=>$.toLowerCase()!==m.toLowerCase()):[...f,m];try{await n(`/api/inbox/conversations/${Z.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E,assigned_user_id:Z.assigned_user_id})}),await o()}catch($){M("Error actualizando etiquetas",$.message,"danger")}})});let Be=document.getElementById("conv-assigned-user-select");Be?.addEventListener("change",async()=>{if(!Z)return;let d=Be.value?Number(Be.value):null;try{await n(`/api/inbox/conversations/${Z.id}/tags`,{method:"PUT",body:JSON.stringify({tags:bt(Z.tags_json),assigned_user_id:d})}),await o(),M("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(m){M("Error asignando usuario",m.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(d=>{d.addEventListener("click",()=>{let m=Number(d.getAttribute("data-user-id")),f=e.users.find(Q=>Q.id===m);if(!f)return;let S=document.getElementById("global-form-dialog");if(!S)return;let E=bt(f.tags_json),$=()=>{S.innerHTML=`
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
              ${e.tags.map(Q=>{let se=E.some(ce=>ce.toLowerCase()===Q.name.toLowerCase());return At(Q.name,e.tags,`interactive ${se?"active-filter":""} js-pick-user-tag`,`data-tag-name="${Q.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${w("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,S.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>S.close()),S.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>S.close()),S.querySelectorAll(".js-pick-user-tag").forEach(Q=>{Q.addEventListener("click",()=>{let se=Q.getAttribute("data-tag-name")||"";E=E.some(Ee=>Ee.toLowerCase()===se.toLowerCase())?E.filter(Ee=>Ee.toLowerCase()!==se.toLowerCase()):[...E,se],$()})}),S.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${f.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E})}),S.close(),await o(),M("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${f.full_name}.`,"success")}catch(Q){M("Error guardando etiquetas",Q.message,"danger")}})};$(),S.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async d=>{if(d.preventDefault(),!Z)return;let m=document.getElementById("new-conv-note-input");if(!(!m||!m.value.trim()))try{await n(`/api/inbox/conversations/${Z.id}/notes`,{method:"POST",body:JSON.stringify({content:m.value.trim()})}),m.value="",await o(),M("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(f){M("Error guardando nota",f.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(d=>{d.addEventListener("click",async()=>{let m=Number(d.getAttribute("data-note-id")),f=e.notes.find(E=>E.id===m);if(!f)return;let S=document.getElementById("global-form-dialog");S&&(S.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${f.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,S.querySelector("#cancel-edit-note")?.addEventListener("click",()=>S.close()),S.querySelector("#edit-note-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let $=S.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${f.id}`,{method:"PUT",body:JSON.stringify({content:$})}),S.close(),await o()}),S.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(d=>{d.addEventListener("click",async()=>{let m=Number(d.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${m}`,{method:"DELETE"}),await o()}catch(f){M("Error eliminando nota",f.message,"danger")}})});let ne=document.getElementById("chat-composer-input"),G=document.getElementById("chat-composer-form"),x=document.getElementById("slash-command-popover"),_e=document.getElementById("slash-command-list"),De=document.getElementById("chat-direct-file-input"),re=document.getElementById("chat-emoji-picker-popover"),ge=document.getElementById("chat-emoji-lib-host"),Se=document.getElementById("chat-sticker-panel"),fe=document.getElementById("chat-sticker-file-input"),we=document.getElementById("btn-toggle-emoji-picker"),$e=document.getElementById("chat-attach-submenu"),ae=document.getElementById("btn-attach-media-file"),le=document.getElementById("chat-gallery-file-input"),it=document.getElementById("chat-camera-file-input"),Ye=document.getElementById("chat-document-file-input"),L=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(M("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,P=()=>{$e&&$e.style.display!=="none"&&($e.style.display="none",ae?.setAttribute("aria-expanded","false"),ae?.classList.remove("is-open"))},z=()=>{re&&re.style.display!=="none"&&(re.style.display="none",we?.setAttribute("aria-expanded","false"))},ee=d=>{let m=document.getElementById("chat-composer-input");if(!m||!d)return;if(m.disabled){L();return}let f=m.selectionStart??m.value.length,S=m.selectionEnd??m.value.length;m.value=m.value.slice(0,f)+d+m.value.slice(S);let E=f+d.length;m.focus();try{m.setSelectionRange(E,E)}catch{}m.dispatchEvent(new Event("input",{bubbles:!0}))},ke=()=>{if(!ge)return;let d=document.documentElement.classList.contains("dark"),m=ge.querySelector("emoji-picker");m||(m=document.createElement("emoji-picker"),m.i18n=_a,m.locale="es",m.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",m.addEventListener("emoji-click",f=>{let S=f?.detail?.unicode||"";S&&ee(S)}),ge.innerHTML="",ge.appendChild(m)),m.classList.toggle("dark",d),m.classList.toggle("light",!d)},Me={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},je=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Ve=(d,m,f)=>{let S=document.createElement("canvas");S.width=512,S.height=512;let E=S.getContext("2d");return E?(E.clearRect(0,0,512,512),E.save(),E.beginPath(),E.roundRect(36,36,440,440,96),E.fillStyle=f,E.fill(),E.lineWidth=18,E.strokeStyle="#ffffff",E.stroke(),E.restore(),E.textAlign="center",E.textBaseline="middle",E.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',E.fillText(d,256,215),E.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',E.fillStyle="#ffffff",E.fillText(m,256,395),S.toDataURL("image/webp",.92)):""},ft=d=>new Promise((m,f)=>{if(d.type==="image/webp"&&d.size<=512*1024){let $=new FileReader;$.onload=()=>m(String($.result||"")),$.onerror=()=>f(new Error("No se pudo leer el archivo WebP.")),$.readAsDataURL(d);return}let S=URL.createObjectURL(d),E=new Image;E.onload=()=>{try{let $=document.createElement("canvas");$.width=512,$.height=512;let Q=$.getContext("2d");if(!Q){URL.revokeObjectURL(S),f(new Error("Canvas no disponible."));return}Q.clearRect(0,0,512,512);let se=Math.min(480/E.width,480/E.height),ce=Math.round(E.width*se),Ee=Math.round(E.height*se),de=Math.round((512-ce)/2),K=Math.round((512-Ee)/2);Q.drawImage(E,de,K,ce,Ee);let ye=$.toDataURL("image/webp",.92);URL.revokeObjectURL(S),m(ye)}catch($){URL.revokeObjectURL(S),f($)}},E.onerror=()=>{URL.revokeObjectURL(S),f(new Error("Imagen no v\xE1lida para sticker."))},E.src=S}),$t=async(d,m="sticker.webp")=>{let f=e.conversations.find(ce=>ce.id===e.selectedConversationId);if(!f||!d)return;re&&(re.style.display="none",we?.setAttribute("aria-expanded","false"));let S=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",Q=e.replyingTo?.media_url||"",se=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ce=await n(`/api/inbox/conversations/${f.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:d,media_filename:m,media_mimetype:"image/webp",reply_to_id:S,reply_to_sender:E,reply_to_body:$,reply_to_media_url:Q,reply_to_media_type:se})});if(ce?.message?.id&&(e.lastSentMessageId=ce.message.id),await o(),e.lastSentMessageId){let Ee=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Ee&&Ee.scrollIntoView({behavior:"smooth",block:"end"})}}catch(ce){M("Error al enviar sticker",ce.message,"danger")}},Qe=null,q=async()=>{if(!Se)return;if(ge&&(ge.style.display="none"),Se.style.display="flex",!Qe)try{Qe=(await n("/api/inbox/stickers")).stickers||[]}catch{Qe=[]}let d=Qe.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Qe.map(f=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${R(f.media_url)}" data-sticker-name="${R(f.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${R(f.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",m=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${je.map(f=>{let S=Ve(f.emoji,f.label,f.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${S}" data-sticker-name="sticker_${f.id}.webp" title="Enviar sticker ${R(f.label)}">
              <img src="${S}" alt="${R(f.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;Se.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${w("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${d}
        ${m}
      </div>
    `,Se.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",f=>{f.stopPropagation(),fe?.click()}),Se.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(f=>{f.addEventListener("click",S=>{S.stopPropagation();let E=f.getAttribute("data-sticker-url")||"",$=f.getAttribute("data-sticker-name")||"sticker.webp";$t(E,$)})})},O=d=>{if(d==="stickers"){ge&&(ge.style.display="none"),q();return}Se&&(Se.style.display="none"),ge&&(ge.style.display="block",ke())};if(fe&&fe.addEventListener("change",async()=>{let d=fe.files?.[0];if(fe.value="",!!d)try{let m=await ft(d);Qe=null,await $t(m,`sticker_${Date.now()}.webp`)}catch(m){M("Error al crear sticker",m.message,"danger")}}),re&&we){we.addEventListener("click",m=>{if(m.stopPropagation(),L())return;if(P(),re.style.display==="flex")z();else{re.style.display="flex",we.setAttribute("aria-expanded","true");let S=re.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";O(S)}}),re.addEventListener("click",m=>{m.stopPropagation()}),re.querySelectorAll(".chat-emoji-tab").forEach(m=>{m.addEventListener("click",f=>{f.stopPropagation();let S=m.getAttribute("data-emoji-cat")||"emojis";re.querySelectorAll(".chat-emoji-tab").forEach(E=>{E.classList.remove("active"),E.setAttribute("aria-selected","false")}),m.classList.add("active"),m.setAttribute("aria-selected","true"),O(S)})});let d=window;d.__turboEmojiDocListenersBound||(d.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let m=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");m&&m.style.display==="flex"&&(m.style.display="none",f?.setAttribute("aria-expanded","false"));let S=document.getElementById("chat-attach-submenu"),E=document.getElementById("btn-attach-media-file");S&&S.style.display!=="none"&&(S.style.display="none",E?.setAttribute("aria-expanded","false"),E?.classList.remove("is-open"))}),document.addEventListener("keydown",m=>{if(m.key==="Escape"){let f=document.getElementById("chat-emoji-picker-popover"),S=document.getElementById("btn-toggle-emoji-picker");f&&f.style.display==="flex"&&(f.style.display="none",S?.setAttribute("aria-expanded","false"),S?.focus());let E=document.getElementById("chat-attach-submenu"),$=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",$?.setAttribute("aria-expanded","false"),$?.classList.remove("is-open"),$?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",d=>{d.stopPropagation(),!L()&&(z(),P(),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:H}))}),ae?.addEventListener("click",d=>{if(d.stopPropagation(),L())return;if(z(),!$e){De?.click();return}$e.style.display==="grid"||$e.style.display==="flex"?P():($e.style.display="grid",ae.setAttribute("aria-expanded","true"),ae.classList.add("is-open"))}),$e?.addEventListener("click",d=>{d.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{P(),le?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{P(),it?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{P(),Ye?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{P(),et({sub:e,apiFetch:n,refreshInbox:o,onSelect:H})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{P();let d=e.conversations.find(m=>m.id===e.selectedConversationId);d&&Nt(d,async()=>{await o()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{P();let d=e.conversations.find(f=>f.id===e.selectedConversationId);if(!d)return;let m=()=>{Nt(d,async()=>{await o()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){m();return}M("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async f=>{let S=Number(f.coords.latitude.toFixed(6)),E=Number(f.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${d.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${S}, ${E}`,location:{latitude:S,longitude:E,name:"Mi ubicaci\xF3n actual"}})}),M("Ubicaci\xF3n enviada",`${S}, ${E}`,"success"),await o()}catch($){M("Error enviando ubicaci\xF3n",$.message,"danger")}},()=>{m()},{enableHighAccuracy:!0,timeout:8e3})});let N=async d=>{if(d){if(d.type.startsWith("image/")){let m=e.conversations.find(f=>f.id===e.selectedConversationId);rn({imageFile:d,onSend:async f=>{if(!m)return;let S=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",$=e.replyingTo?.body||"",Q=e.replyingTo?.media_url||"",se=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let ce=await n(`/api/inbox/conversations/${m.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:S,reply_to_sender:E,reply_to_body:$,reply_to_media_url:Q,reply_to_media_type:se})});if(ce?.message?.id&&(e.lastSentMessageId=ce.message.id),await o(),e.lastSentMessageId){let Ee=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);Ee&&(Ee.scrollIntoView({behavior:"smooth",block:"end"}),Ee.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{Ee.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===ce?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(ce){M("Error enviando imagen",ce.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let m=await en(d);e.pendingAttachment={media_type:Fa(d.type),media_url:m,media_filename:d.name,media_mimetype:d.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(m){M("Error adjuntando archivo",m.message,"danger")}}};[De,le,it,Ye].forEach(d=>{d?.addEventListener("change",async()=>{let m=d.files?.[0];d.value="",await N(m)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,a()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:H})});let j=0,J=()=>{if(!ne||!x||!_e)return;let m=ne.value.trim();if(!m.startsWith("/")){x.style.display="none";return}let f=m.slice(1).trim().toLowerCase(),S=e.quickReplies.filter(E=>E.shortcut.toLowerCase().includes(f)||E.title.toLowerCase().includes(f)||E.body.toLowerCase().includes(f));if(S.length===0){_e.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${f}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${w("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,_e.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:o,onSelect:H})}),x.style.display="flex";return}j=0,_e.innerHTML=S.map((E,$)=>`
        <button type="button" class="slash-command-item ${$===0?"active":""} js-pick-slash-qr" data-qr-id="${E.id}" data-index="${$}">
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
      `).join(""),x.style.display="flex",_e.querySelectorAll(".js-pick-slash-qr").forEach(E=>{E.addEventListener("click",$=>{$.stopPropagation();let Q=Number(E.getAttribute("data-qr-id")),se=e.quickReplies.find(ce=>ce.id===Q);se&&H(se)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",d=>{if(d.stopPropagation(),!!ne){if(x&&x.style.display==="flex"){x.style.display="none";return}ne.value.trim().startsWith("/")||(ne.value="/"),ne.focus(),J()}});let F=()=>{let d=document.getElementById("btn-chat-action"),m=d?.querySelector(".chat-action-icon-send"),f=d?.querySelector(".chat-action-icon-mic"),S=!!ne?.value.trim(),E=!!e.pendingAttachment;d&&m&&f&&(S||E?(d.classList.remove("is-mic"),d.classList.add("is-send"),d.title="Enviar mensaje",m.style.display="inline-flex",f.style.display="none"):(d.classList.remove("is-send"),d.classList.add("is-mic"),d.title="Grabar nota de voz",m.style.display="none",f.style.display="inline-flex"))},D=null,Y=[],Te=!1,oe=null,me=0,xe=async()=>{let d=document.getElementById("btn-chat-action");if(d){if(Te){D&&D.state!=="inactive"&&D.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){M("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let m=await navigator.mediaDevices.getUserMedia({audio:!0});D=new MediaRecorder(m),Y=[],me=0,Te=!0,d.classList.add("is-recording"),d.title="Detener y enviar nota de voz";let f=document.createElement("div");f.id="live-recording-indicator",f.className="live-voice-recording-bar",f.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${w("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(f),oe=window.setInterval(()=>{me++;let E=Math.floor(me/60),$=me%60,Q=document.getElementById("recording-timer-text");Q&&(Q.textContent=`${E}:${$<10?"0":""}${$}`)},1e3),f.querySelector("#btn-cancel-recording")?.addEventListener("click",E=>{E.stopPropagation(),qe(!0),m.getTracks().forEach($=>$.stop())}),D.ondataavailable=E=>{E.data.size>0&&Y.push(E.data)},D.onstop=async()=>{if(m.getTracks().forEach(E=>E.stop()),qe(!1),Y.length>0){let E=new Blob(Y,{type:"audio/ogg; codecs=opus"}),$=new FileReader;$.onload=async()=>{let Q=String($.result);e.pendingAttachment={media_type:"audio",media_url:Q,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},a()},$.readAsDataURL(E)}},D.start()}catch{Te=!1,d.classList.remove("is-recording"),M("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},qe=d=>{Te=!1,oe!==null&&(window.clearInterval(oe),oe=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),d&&(Y=[])},ie=document.getElementById("composer-link-preview-box"),He="",Fe="",Ue=null,Ae=(d,m,f)=>{if(!ie)return;let S=d.title||m,E=d.description||"",$=d.image||"",Q=d.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(m)}&sz=128`;ie.style.display="block",ie.innerHTML=`
      <div class="composer-link-preview-bar">
        ${$?`
          <div class="composer-link-preview-thumb-box">
            <img src="${$}" alt="" class="composer-link-preview-thumb" onerror="this.src='${Q}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${Q}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${w("externalLink",11)} ${R(d.domain||m)}</span>
          </div>
          <strong class="composer-link-preview-title">${R(S)}</strong>
          ${E?`<p class="composer-link-preview-desc">${R(E)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${w("close",14)}
        </button>
      </div>
    `,ie.querySelector(".js-dismiss-link-preview")?.addEventListener("click",se=>{se.stopPropagation(),Fe=f,He="",ie.style.display="none",ie.innerHTML="",ne?.focus()})},tt=()=>{if(!ie||!ne)return;let d=ne.value||"",m=Xa(d);if(m.length===0){He="",ie.style.display="none",ie.innerHTML="";return}let f=m[0];if(f===Fe){ie.style.display="none";return}if(f===He&&ie.innerHTML){ie.style.display="block";return}He=f;let S=f;try{S=new URL(f).hostname.replace(/^www\./,"")}catch{}let E=Pt.get(f);if(E){Ae(E,S,f);return}ie.style.display="block",ie.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${w("externalLink",11)} ${R(S)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${w("close",14)}
        </button>
      </div>
    `,ie.querySelector(".js-dismiss-link-preview")?.addEventListener("click",$=>{$.stopPropagation(),Fe=f,He="",ie.style.display="none",ie.innerHTML="",ne?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(f)}`).then($=>$.json()).then($=>{He===f&&$&&!$.error&&(Pt.set(f,$),Ae($,S,f))}).catch(()=>{})};ne?.addEventListener("input",()=>{J(),F(),ne&&(ne.style.height="auto",ne.style.height=`${Math.min(ne.scrollHeight,120)}px`),clearTimeout(Ue),Ue=setTimeout(tt,320)}),ne?.value.trim()&&tt(),document.addEventListener("click",d=>{if(!x||x.style.display==="none")return;let m=d.target;!x.contains(m)&&m.id!=="btn-trigger-slash-menu"&&m!==ne&&(x.style.display="none")}),ne?.addEventListener("keydown",d=>{if(x&&x.style.display!=="none"){let m=Array.from(_e?.querySelectorAll(".slash-command-item")||[]);if(d.key==="Escape"){x.style.display="none";return}if(d.key==="ArrowDown"){d.preventDefault(),m.length>0&&(m[j]?.classList.remove("active"),j=(j+1)%m.length,m[j]?.classList.add("active"),m[j]?.scrollIntoView({block:"nearest"}));return}if(d.key==="ArrowUp"){d.preventDefault(),m.length>0&&(m[j]?.classList.remove("active"),j=(j-1+m.length)%m.length,m[j]?.classList.add("active"),m[j]?.scrollIntoView({block:"nearest"}));return}if(d.key==="Tab"||d.key==="Enter"&&!d.shiftKey){d.preventDefault();let f=m[j]||m[0];if(f){let S=Number(f.getAttribute("data-qr-id")),E=e.quickReplies.find($=>$.id===S);if(E){H(E);return}}}}if(d.key==="Enter"&&!d.shiftKey){if(d.preventDefault(),d.isComposing||d.keyCode===229)return;G?.requestSubmit()}});let ht=async d=>{let m=d.clipboardData?.items;if(!(!m||m.length===0)){for(let f=0;f<m.length;f++){let S=m[f];if(S.type.indexOf("image")!==-1||S.kind==="file"&&S.type.startsWith("image/")){let E=S.getAsFile();if(E){d.preventDefault();try{let $=await en(E);e.pendingAttachment={media_type:"image",media_url:$,media_filename:E.name||`captura_${Date.now()}.png`,media_mimetype:E.type||"image/png"},a(),document.getElementById("chat-composer-input")?.focus(),M("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch($){M("Error al procesar imagen pegada",$.message,"danger")}return}}}setTimeout(tt,80)}};ne?.addEventListener("paste",ht),G?.addEventListener("submit",async d=>{if(d.preventDefault(),!Z)return;if(He="",Fe="",ie&&(ie.style.display="none",ie.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!ne?.value.trim()){xe();return}let S=ne?.value.trim()||"",E=e.pendingAttachment;if(!S&&!E){ne?.focus();return}ne&&(ne.value="",ne.style.height="auto",ne.focus()),e.pendingAttachment=null,x&&(x.style.display="none"),F();let $=e.replyingTo?.id||null,Q=e.replyingTo?.sender||"",se=e.replyingTo?.body||"",ce=e.replyingTo?.media_url||"",Ee=e.replyingTo?.media_type||"none";e.replyingTo=null;let de=new Date,K=String(de.getHours()).padStart(2,"0"),ye=String(de.getMinutes()).padStart(2,"0"),Pe=-Date.now(),Re=Z.id,Je={id:Pe,conversation_id:Re,sender_type:"agent",sender_name:"Agente",body:S||(E?`[${E.media_type}]`:""),delivery_via:Z.octuvia_conversation_id?"octuvia":"meta",time_label:`${K}:${ye}`,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",delivery_status:"queued",created_at:de.toISOString(),reply_to_id:$,reply_to_sender:Q,reply_to_body:se,reply_to_media_url:ce,reply_to_media_type:Ee};e.messages=[...e.messages,Je],Ge.set(Re,e.messages),Z.last_message_text=S||E?.media_filename||"Archivo adjunto",Z.last_message_time=`${K}:${ye}`,e.lastSentMessageId=Pe,a(),document.querySelector(`.chat-msg-row[data-id="${Pe}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let Ie=`/api/inbox/conversations/${Re}/messages`,We={body:S,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",reply_to_id:$,reply_to_sender:Q,reply_to_body:se,reply_to_media_url:ce,reply_to_media_type:Ee},Ke=!!(E&&E.media_url.length>7e5),Ce=Ke?ss(E?.media_filename||"archivo"):null,st;try{st=Ke?await rs(Ie,We,nt=>Ce?.update(nt)):await n(Ie,{method:"POST",body:JSON.stringify(We)})}finally{Ce?.done()}if(st?.message?.id){let nt=st.message;e.lastSentMessageId=nt.id;let vt=Ge.get(Re)||e.messages,rt=vt.some(Le=>Le.id===nt.id)?vt.filter(Le=>Le.id!==Pe):vt.map(Le=>Le.id===Pe?nt:Le);Ge.set(Re,rt),e.selectedConversationId===Re&&(e.messages=rt,a())}else o()}catch(Ie){let Ke=(Ge.get(Re)||e.messages).map(Ce=>Ce.id===Pe?{...Ce,delivery_status:"failed"}:Ce);Ge.set(Re,Ke),e.selectedConversationId===Re&&(e.messages=Ke,a()),M("Error al enviar mensaje",Ie.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(d=>{d.addEventListener("click",m=>{m.stopPropagation();let f=Number(d.getAttribute("data-id")),S=d.getAttribute("data-sender")||"Contacto",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",Q=d.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:S,body:E,media_type:$,media_url:Q},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(d=>{d.addEventListener("dblclick",m=>{m.stopPropagation();let f=Number(d.getAttribute("data-id")),S=d.getAttribute("data-sender")||"Contacto",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",Q=d.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:S,body:E,media_type:$,media_url:Q},a(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(d=>{d.addEventListener("click",m=>{m.stopPropagation();let f=d.getAttribute("data-target-id");if(!f)return;let S=document.querySelector(`.chat-msg-row[data-id="${f}"]`);S?(S.scrollIntoView({behavior:"smooth",block:"center"}),S.classList.remove("chat-msg-highlight-pulse"),S.offsetWidth,S.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{S.classList.remove("chat-msg-highlight-pulse")},2600)):M("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(d=>{d.addEventListener("click",m=>{m.stopPropagation();let f=Number(d.getAttribute("data-id")),S=d.getAttribute("data-sender")||"",E=d.getAttribute("data-body")||"",$=d.getAttribute("data-media-type")||"none",Q=d.getAttribute("data-media-url")||"",se=d.getAttribute("data-media-filename")||"";f&&_n({messageId:f,sender:S,body:E,mediaType:$,mediaUrl:Q,mediaFilename:se,sub:e,apiFetch:n,refreshInbox:o})})});let On=document.getElementById("chat-messages-scroller");On&&On.addEventListener("contextmenu",d=>{let f=d.target?.closest(".chat-msg-row");if(!f)return;d.preventDefault(),d.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Ce=>Ce.remove());let S=Number(f.getAttribute("data-id")),E=f.getAttribute("data-sender")||"",$=f.getAttribute("data-body")||"",Q=f.getAttribute("data-media-type")||"none",se=f.getAttribute("data-media-url")||"",ce=f.getAttribute("data-media-filename")||"",Ee=f.getAttribute("data-is-incoming")==="true",de=f.getAttribute("data-is-deleted")==="true";if(!S||de)return;let K=document.createElement("div");K.className="chat-msg-context-menu";let ye=!Ee&&!de&&(Q==="none"||!!$);K.innerHTML=`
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
        ${ye?`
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
      `,document.body.appendChild(K);let Pe=195,Re=ye?210:170,Je=d.clientX,ze=d.clientY;Je+Pe>window.innerWidth&&(Je=window.innerWidth-Pe-12),ze+Re>window.innerHeight&&(ze=window.innerHeight-Re-12),K.style.left=`${Math.max(10,Je)}px`,K.style.top=`${Math.max(10,ze)}px`;let Ie=()=>{K.remove(),document.removeEventListener("click",We),document.removeEventListener("keydown",Ke)},We=Ce=>{K.contains(Ce.target)||Ie()},Ke=Ce=>{Ce.key==="Escape"&&Ie()};setTimeout(()=>{document.addEventListener("click",We),document.addEventListener("keydown",Ke)},10),K.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Ie();let Ce=$||se;if(Ce)try{await navigator.clipboard.writeText(Ce),M("Copiado","Contenido copiado al portapapeles.","info")}catch{M("Error","No se pudo copiar al portapapeles.","danger")}}),K.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Ie(),e.replyingTo={id:S,sender:E,body:$,media_type:Q,media_url:se},a(),document.getElementById("chat-composer-input")?.focus()}),K.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Ie(),_n({messageId:S,sender:E,body:$,mediaType:Q,mediaUrl:se,mediaFilename:ce,sub:e,apiFetch:n,refreshInbox:o})}),K.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Ie(),is({messageId:S,currentBody:$,sub:e,apiFetch:n,refreshInbox:o})}),K.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Ie(),await Ot({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${S}`,{method:"DELETE"}),M("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await o()}catch(st){M("Error al eliminar",st.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",d=>{d.stopPropagation(),e.replyingTo=null,a(),document.getElementById("chat-composer-input")?.focus()});let Lt=document.getElementById("chat-main-column"),Rt=document.getElementById("chat-dropzone-overlay");if(Lt&&Rt){let d=0;Lt.addEventListener("dragenter",m=>{m.preventDefault(),m.stopPropagation(),d++,Rt.style.display="flex"}),Lt.addEventListener("dragover",m=>{m.preventDefault(),m.stopPropagation()}),Lt.addEventListener("dragleave",m=>{m.preventDefault(),m.stopPropagation(),d--,d<=0&&(d=0,Rt.style.display="none")}),Lt.addEventListener("drop",async m=>{m.preventDefault(),m.stopPropagation(),d=0,Rt.style.display="none";let f=m.dataTransfer?.files;if(!f||f.length===0)return;let S=f[0];if(S.type.startsWith("image/")){let E=e.conversations.find($=>$.id===e.selectedConversationId);rn({imageFile:S,onSend:async $=>{if(!E)return;let Q=e.replyingTo?.id||null,se=e.replyingTo?.sender||"",ce=e.replyingTo?.body||"",Ee=e.replyingTo?.media_url||"",de=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let K=await n(`/api/inbox/conversations/${E.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:$.caption||"",sender:"agent",media_type:"image",media_url:$.dataUrl,media_filename:$.filename,media_mimetype:"image/jpeg",reply_to_id:Q,reply_to_sender:se,reply_to_body:ce,reply_to_media_url:Ee,reply_to_media_type:de})});if(K?.message?.id&&(e.lastSentMessageId=K.message.id),await o(),e.lastSentMessageId){let ye=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ye&&(ye.scrollIntoView({behavior:"smooth",block:"end"}),ye.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ye.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===K?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(K){M("Error enviando imagen",K.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let E=await en(S);e.pendingAttachment={media_type:Fa(S.type),media_url:E,media_filename:S.name,media_mimetype:S.type||"application/octet-stream"},a(),document.getElementById("chat-composer-input")?.focus()}catch(E){M("Error adjuntando archivo",E.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",X),document.querySelectorAll(".js-open-media-lightbox").forEach(d=>{d.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation();let f=d.getAttribute("data-media-type")||"image",S=d.getAttribute("data-media-url")||"",E=d.getAttribute("data-media-title")||"Archivo adjunto";S&&es({mediaType:f,mediaUrl:S,mediaTitle:E})})});let zn=document.getElementById("chat-messages-scroller");zn&&ts(zn,d=>{e.replyingTo=d,a(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(M("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),Za()),a()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let d=document.getElementById("inbox-notification-banner");d&&(d.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(d=>{d.addEventListener("click",()=>{C&&(C.style.display="none"),B&&(B.style.display="none"),ns({sub:e,apiFetch:n,refreshInbox:o,rerender:a})})}),Ki().catch(()=>{})}function ao(t){let{sub:e,apiFetch:n,rerender:o}=t,i=e.connections||{};i&&(Vn({onReloadConnections:async()=>{let a=await n("/api/connections");e.connections=a.connections,o()},notify:(a,s)=>{M("Octuvia API",a,s==="error"?"danger":s==="success"?"success":"info")}}),an(),i.wa_active_mode==="qr"&&(tn=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){an();return}try{let s=(await n("/api/connections")).connections,r=e.connections?.wa_qr_status,u=e.connections?.wa_qr_session_code;if(r!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,M("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),o();return}if(s.wa_qr_status!==r||s.wa_qr_session_code!==u){e.connections=s;let g=document.getElementById("wa-real-qr-img");g&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?g.src=s.wa_qr_session_code:o()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(a=>{a.addEventListener("click",async()=>{let s=a.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let r=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=r.connections,M(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),o()}catch(r){M("Error cambiando modalidad",r.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;try{let r=document.getElementById("conn-wa-qr-phone")?.value,u=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:r})});e.connections=u.connections,M("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),o()}catch(r){M("Error generando QR",r.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Ot({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,M("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),o()}catch(s){M("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",a=>{let s=a.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),M("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let r=document.getElementById("conn-fb-token")?.value?.trim(),u=document.getElementById("conn-fb-page-id")?.value?.trim(),g=document.getElementById("conn-fb-page-name")?.value?.trim();try{let l=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:r,page_id:u,page_name:g})});e.connections=l.connections,M("Facebook Conectado y Verificado",`P\xE1gina "${l.pageName}" vinculada exitosamente. Se sincronizaron ${l.syncedConversations} chats y ${l.syncedMessages} mensajes.`,"success"),o()}catch(l){M("Error al verificar Facebook",l.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=a.connections,M("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let r=document.getElementById("conn-ig-username")?.value?.trim(),u=document.getElementById("conn-ig-id")?.value?.trim(),g=document.getElementById("conn-ig-token")?.value?.trim();try{let l=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:r,account_id:u,token:g})});e.connections=l.connections,M("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),o()}catch(l){M("Error al verificar Instagram",l.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=a.connections,M("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async a=>{let s=a.currentTarget;s.disabled=!0;let r=document.getElementById("conn-tt-handle")?.value?.trim(),u=document.getElementById("conn-tt-key")?.value?.trim(),g=document.getElementById("conn-tt-token")?.value?.trim();try{let l=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:r,client_key:u,token:g})});e.connections=l.connections,M("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),o()}catch(l){M("Error al verificar TikTok",l.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let a=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=a.connections,M("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),o()}catch(a){M("Error al desconectar",a.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let a=u=>document.getElementById(u)?.value?.trim(),s=u=>document.getElementById(u)?.checked,r={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:a("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:a("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:a("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:a("octuvia-wa-account-manual")||a("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:a("octuvia-fb-account-manual")||a("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:a("octuvia-ig-account-manual")||a("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:a("conn-tt-handle")??i.tt_account_handle,tt_client_key:a("conn-tt-key")??i.tt_client_key,tt_access_token:a("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify(r)});e.connections=u.connections,M("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),o()}catch(u){M("Error guardando conexiones",u.message,"danger")}}))}var ve={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function us(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function on(t,e={}){let n=us(),o=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),o&&(i["x-tenant-id"]=o);let a=await fetch(t,{...e,headers:i,credentials:"include"}),s=await a.text(),r={};try{r=s?JSON.parse(s):{}}catch{r={error:s||"Error de respuesta del servidor"}}if(!a.ok)throw new Error(r.error||r.message||`Error HTTP ${a.status}`);return r}async function io(){let t=ve.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${ve.messageLimit||250}`:"/api/inbox",n=await on(e);ve.conversations=n.conversations||[],ve.messages=n.messages||[],ve.connections=n.connections||null,ve.quickReplies=n.quickReplies||[],ve.tags=n.tags||[],ve.notes=n.notes||[],ve.users=n.users||[],!ve.selectedConversationId&&ve.conversations.length>0&&window.innerWidth>768&&(ve.selectedConversationId=ve.conversations[0].id)}function ps(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=ve.conversations.reduce((n,o)=>n+Number(o.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function so(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&ve.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var oo=null;function Rn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;so(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&oo===ve.selectedConversationId,o=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,a=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Ya(ve,s,!0),ps(),no({sub:ve,apiFetch:on,refreshInbox:async()=>{await io(),Rn()},goToConnectionsTab:()=>{let g=window;typeof g.switchTab=="function"&&g.switchTab("settings"),typeof g.switchConfigSubTab=="function"&&g.switchConfigSubTab("connections"),setTimeout(()=>{co()},60)},rerender:()=>Rn()});let r=document.getElementById("chat-messages-scroller");if(r)if(!n||i){r.scrollTop=r.scrollHeight;let l=Date.now()+4e3,b=!0,p=()=>{b&&Date.now()<l&&(r.scrollTop=r.scrollHeight)};r.addEventListener("load",p,!0),r.addEventListener("loadedmetadata",p,!0);let y=()=>{b=!1};r.addEventListener("wheel",y,{passive:!0,once:!0}),r.addEventListener("touchmove",y,{passive:!0,once:!0})}else r.scrollTop=o;let u=document.querySelector(".inbox-conversations-list");u&&a>0&&(u.scrollTop=a),oo=ve.selectedConversationId}function ro(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=Qa(ve.connections,!0),ao({sub:ve,apiFetch:on,rerender:()=>ro()}))}var Pn=!1;async function ms(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Pn||(e.innerHTML=`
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
    `}}}async function co(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!ve.connections){let n=await on("/api/connections");ve.connections=n.connections}ro()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?so(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:ms,mountConnections:co,getState:()=>ve};})();
