"use strict";(()=>{function _(t,e,n="info"){let a=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",r=window;if(typeof r.showToast=="function"){r.showToast(`${t}: ${e}`,a);return}console.log(`[Toast ${a}] ${t}: ${e}`)}function dt(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let a=document.createElement("dialog");a.id="omnichannel-confirm-dialog",a.className="crm-modal-surface",a.setAttribute("data-style","modern-clean"),a.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let r=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";a.innerHTML=`
      <div style="padding:20px 22px;">
        <h3 style="margin:0 0 8px 0;font-size:16px;font-weight:700;">${t.title}</h3>
        <p style="margin:0 0 18px 0;font-size:13px;line-height:1.5;opacity:0.85;">${t.message}</p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" id="omni-confirm-cancel" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.cancelText||"Cancelar"}
          </button>
          <button type="button" id="omni-confirm-ok" style="padding:8px 16px;border-radius:10px;border:none;background:${r};color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;">
            ${t.confirmText||"Confirmar"}
          </button>
        </div>
      </div>
    `,document.body.appendChild(a);let o=c=>{try{a.close()}catch{}a.remove(),e(c)};a.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>o(!1)),a.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>o(!0)),a.addEventListener("cancel",c=>{c.preventDefault(),o(!1)}),typeof a.showModal=="function"?a.showModal():o(window.confirm(`${t.title}

${t.message}`))})}var zt={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function p(t,e=16,n=""){let a=zt[t]||zt.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${a}</svg>`}var Pt={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function wt(t,e=18,n=""){return`<i class="${Pt[t]||Pt.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function hn(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let r=1;r<e.points.length-1;r++){let o=e.points[r],c=e.points[r+1],l=(o.x+c.x)/2,d=(o.y+c.y)/2;t.quadraticCurveTo(o.x,o.y,l,d)}let n=e.points[e.points.length-1],a=e.points[e.points.length-2];t.quadraticCurveTo(a.x,a.y,n.x,n.y),t.stroke(),t.restore()}function ut(t,e,n,a,r,o){if(typeof t.roundRect=="function"){t.roundRect(e,n,a,r,Math.min(o,Math.min(Math.abs(a),Math.abs(r))/2));return}let c=Math.min(Math.abs(a),Math.abs(r)),l=Math.min(o,c/2);t.beginPath(),t.moveTo(e+l,n),t.lineTo(e+a-l,n),t.quadraticCurveTo(e+a,n,e+a,n+l),t.lineTo(e+a,n+r-l),t.quadraticCurveTo(e+a,n+r,e+a-l,n+r),t.lineTo(e+l,n+r),t.quadraticCurveTo(e,n+r,e,n+r-l),t.lineTo(e,n+l),t.quadraticCurveTo(e,n,e+l,n),t.closePath()}function xt(t){let{imageFile:e,onSend:n,onCancel:a}=t,r=document.createElement("div");r.className="wa-photo-editor-overlay",document.body.appendChild(r);let o=new FileReader;o.onload=()=>{let l=new Image;l.onload=()=>{c(l)},l.src=String(o.result)},o.readAsDataURL(e);function c(l){let d=0,g="#10b981",y=7,T="none",x=[],S=[],M=[],E=null,P=!1,V=!1,i=null,C=0,w=0,j=0,L=0,A=0,Y=0,F=36,pe=0,ne=null,ye=0,G=0,Oe=0,ae=0;r.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${p("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${p("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${p("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${p("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((k,q)=>`
                    <button type="button" class="wa-color-swatch ${q===0?"active":""}" style="background-color:${k};" data-color="${k}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${p("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${p("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${p("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${p("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${p("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${p("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${p("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${p("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(k=>`
                <button type="button" class="wa-emoji-item" data-emoji="${k}">${k}</button>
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
              ${p("smile",18)}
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
            ${p("send",19)}
          </button>
        </footer>
      </div>
    `;let U=r.querySelector("#wa-photo-canvas"),b=U.getContext("2d"),he=r.querySelector("#wa-editor-viewport"),Ee=r.querySelector("#wa-stickers-popover"),me=r.querySelector("#wa-caption-input"),ve=r.querySelector("#wa-btn-delete-selected"),_e=r.querySelector("#wa-input-modal"),He=r.querySelector("#wa-input-modal-title"),ke=r.querySelector("#wa-input-modal-text"),Ke=r.querySelector("#wa-input-modal-cancel"),ee=r.querySelector("#wa-input-modal-confirm"),te=null;function Ie(k,q){return new Promise(H=>{He.textContent=k,ke.value=q,_e.style.display="flex",ke.focus(),ke.select(),te=H})}let Ge=k=>{_e.style.display="none",te&&(te(k),te=null)};Ke.addEventListener("click",()=>Ge(null)),ee.addEventListener("click",()=>Ge(ke.value.trim()||null)),ke.addEventListener("keydown",k=>{k.key==="Enter"?(k.preventDefault(),Ge(ke.value.trim()||null)):k.key==="Escape"&&Ge(null)});function ge(){M.push({objects:JSON.parse(JSON.stringify(x)),strokes:JSON.parse(JSON.stringify(S))}),M.length>25&&M.shift()}function be(){let k=d===90||d===270,q=k?l.naturalHeight:l.naturalWidth,H=k?l.naturalWidth:l.naturalHeight,$=Math.min(he.clientWidth-20,960),D=Math.min(he.clientHeight-20,680),z=Math.min($/q,D/H,1);U.width=q,U.height=H,U.style.width=`${Math.round(q*z)}px`,U.style.height=`${Math.round(H*z)}px`,le()}function le(){b.clearRect(0,0,U.width,U.height),b.save(),b.translate(U.width/2,U.height/2),b.rotate(d*Math.PI/180);let k=d===90||d===270,q=k?U.height:U.width,H=k?U.width:U.height;b.drawImage(l,-q/2,-H/2,q,H),b.restore();for(let $ of S)hn(b,$);for(let $ of x){b.save(),b.translate($.x+$.width/2,$.y+$.height/2),b.rotate($.rotation);let D=$.width/2,z=$.height/2;if($.type==="rect")b.lineWidth=$.strokeWidth||6,b.strokeStyle=$.color,b.strokeRect(-D,-z,$.width,$.height);else if($.type==="circle")b.beginPath(),b.lineWidth=$.strokeWidth||6,b.strokeStyle=$.color,b.ellipse(0,0,Math.abs(D),Math.abs(z),0,0,Math.PI*2),b.stroke();else if($.type==="arrow"){let R=$.strokeWidth||7;b.beginPath(),b.lineWidth=R,b.strokeStyle=$.color,b.fillStyle=$.color,b.moveTo(-D,0),b.lineTo(D-R*2.5,0),b.stroke(),b.beginPath(),b.moveTo(D,0),b.lineTo(D-R*3.5,-R*2),b.lineTo(D-R*3.5,R*2),b.closePath(),b.fill()}else if($.type==="text")b.font=`bold ${$.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,b.fillStyle=$.color,b.textAlign="center",b.textBaseline="middle",b.shadowColor="rgba(0,0,0,0.85)",b.shadowBlur=Math.round(($.fontSize||36)*.2),b.fillText($.text||"",0,0);else if($.type==="emoji")b.font=`${$.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,b.textAlign="center",b.textBaseline="middle",b.fillText($.text||"\u2B50",0,0);else if($.type==="location"){let R=$.width,J=$.height,de=J/2,K=J/50;b.save(),b.shadowColor="rgba(0, 0, 0, 0.28)",b.shadowBlur=Math.round(14*K),b.shadowOffsetX=0,b.shadowOffsetY=Math.round(4*K);let se=$.cardStyle==="dark";se?b.fillStyle="rgba(15, 23, 42, 0.9)":b.fillStyle="#ffffff",ut(b,-D,-z,R,J,de),b.fill(),b.restore(),b.strokeStyle=se?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",b.lineWidth=se?1.5:1,ut(b,-D,-z,R,J,de),b.stroke();let s=K,u=-D+20*s+6*s,m=-2*s;b.save(),b.translate(u,m),b.scale(s,s),b.beginPath(),b.ellipse(0,11,4.5,2,0,0,Math.PI*2),b.fillStyle="rgba(0, 0, 0, 0.22)",b.fill(),b.beginPath(),b.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),b.lineTo(0,9.5),b.closePath(),b.fillStyle=$.color&&$.color!=="#ffffff"&&$.color!=="#000000"?$.color:"#ef4444",b.fill(),b.beginPath(),b.arc(0,-3,3,0,Math.PI*2),b.fillStyle="#ffffff",b.fill(),b.restore();let f=u+17*s;b.font=`bold ${$.fontSize||Math.round(20*s)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,b.textAlign="left",b.textBaseline="middle",b.fillStyle=se?"#ffffff":"#0f172a",b.fillText($.text||"Lima, Per\xFA",f,0)}else if($.type==="clock"){let R=$.width,J=$.height,de=J/2,K=J/50;b.save(),b.shadowColor="rgba(0, 0, 0, 0.32)",b.shadowBlur=Math.round(14*K),b.shadowOffsetX=0,b.shadowOffsetY=Math.round(4*K);let se=$.cardStyle!=="white";se?b.fillStyle="rgba(15, 23, 42, 0.9)":b.fillStyle="#ffffff",ut(b,-D,-z,R,J,de),b.fill(),b.restore(),b.strokeStyle=se?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",b.lineWidth=se?1.5:1,ut(b,-D,-z,R,J,de),b.stroke();let s=-D+20*K+6*K,u=0,m=9.8*K;b.beginPath(),b.arc(s,u,m,0,Math.PI*2),b.fillStyle=se?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",b.fill(),b.strokeStyle=$.color&&$.color!=="#ffffff"&&$.color!=="#000000"?$.color:se?"#38bdf8":"#2563eb",b.lineWidth=2*K,b.stroke(),b.beginPath(),b.arc(s,u,1.8*K,0,Math.PI*2),b.fillStyle=se?"#38bdf8":"#2563eb",b.fill();let f=($.text||"12:00").split(":"),v=parseInt(f[0],10)||12,h=parseInt(f[1],10)||0,B=(v%12+h/60)*(Math.PI/6)-Math.PI/2,Q=h*(Math.PI/30)-Math.PI/2;b.beginPath(),b.moveTo(s,u),b.lineTo(s+Math.cos(B)*(m*.54),u+Math.sin(B)*(m*.54)),b.strokeStyle=se?"#ffffff":"#0f172a",b.lineWidth=2.2*K,b.lineCap="round",b.stroke(),b.beginPath(),b.moveTo(s,u),b.lineTo(s+Math.cos(Q)*(m*.78),u+Math.sin(Q)*(m*.78)),b.strokeStyle=se?"#38bdf8":"#2563eb",b.lineWidth=1.6*K,b.lineCap="round",b.stroke();let X=s+17*K;b.font=`bold ${$.fontSize||Math.round(24*K)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,b.textAlign="left",b.textBaseline="middle",b.fillStyle=se?"#ffffff":"#0f172a",b.fillText($.text||"12:00",X,0)}if(E===$.id){let R=Ze(),J=10*R,de=Math.max(8*R,8),K=26*R;b.strokeStyle="#ffffff",b.lineWidth=Math.max(2*R,2),b.setLineDash([6*R,6*R]),b.strokeRect(-D-J,-z-J,$.width+J*2,$.height+J*2),b.setLineDash([]);let se=[{x:-D-J,y:-z-J},{x:D+J,y:-z-J},{x:-D-J,y:z+J},{x:D+J,y:z+J}];for(let s of se)b.beginPath(),b.arc(s.x,s.y,de,0,Math.PI*2),b.fillStyle="#10b981",b.fill(),b.strokeStyle="#ffffff",b.lineWidth=Math.max(2*R,2),b.stroke();b.beginPath(),b.moveTo(0,-z-J),b.lineTo(0,-z-J-K),b.strokeStyle="#3b82f6",b.lineWidth=Math.max(2*R,2),b.stroke(),b.beginPath(),b.arc(0,-z-J-K,de,0,Math.PI*2),b.fillStyle="#3b82f6",b.fill(),b.strokeStyle="#ffffff",b.lineWidth=Math.max(2*R,2),b.stroke()}b.restore()}ve&&(ve.style.display=E?"inline-flex":"none")}function Ze(){let k=U.getBoundingClientRect();return k.width?U.width/k.width:1}function Me(k){let q=U.getBoundingClientRect(),H="touches"in k&&k.touches.length>0?k.touches[0].clientX:k.clientX,$="touches"in k&&k.touches.length>0?k.touches[0].clientY:k.clientY,D=U.width/q.width,z=U.height/q.height;return{x:(H-q.left)*D,y:($-q.top)*z}}function Ne(k,q){let H=Ze(),$=Math.max(30*H,30),D=26*H;for(let z=x.length-1;z>=0;z--){let R=x[z],J=R.x+R.width/2,de=R.y+R.height/2,K=k-J,se=q-de,s=Math.cos(-R.rotation),u=Math.sin(-R.rotation),m=K*s-se*u,f=K*u+se*s,v=R.width/2,h=R.height/2,B=10*H;if(E===R.id){if(Math.hypot(m,f-(-h-B-D))<=$)return{hitObject:R,handle:"rotate"};let Q=[{x:-v-B,y:-h-B},{x:v+B,y:-h-B},{x:-v-B,y:h+B},{x:v+B,y:h+B}];for(let X of Q)if(Math.hypot(m-X.x,f-X.y)<=$)return{hitObject:R,handle:"scale"}}if(Math.abs(m)<=v+B+15*H&&Math.abs(f)<=h+B+15*H)return{hitObject:R,handle:null}}return{hitObject:null,handle:null}}let je=k=>{let{x:q,y:H}=Me(k);if(ye=q,G=H,Oe=q,ae=H,T==="pencil"){ge();let z=Math.max(1,Math.sqrt(Math.max(U.width,U.height)/720));ne={color:g,width:Math.round(y*z),points:[{x:q,y:H}]},S.push(ne),le(),k.cancelable&&k.preventDefault();return}let{hitObject:$,handle:D}=Ne(q,H);$?(E=$.id,C=q,w=H,j=$.x,L=$.y,A=$.width,Y=$.height,F=$.fontSize||36,pe=$.rotation||0,D==="scale"||D==="rotate"?(V=!0,i=D):P=!0,le(),k.cancelable&&k.preventDefault()):(E=null,le())},Ae=k=>{let{x:q,y:H}=Me(k);if(Oe=q,ae=H,T==="pencil"&&ne){let $=ne.points[ne.points.length-1];(!$||Math.hypot(q-$.x,H-$.y)>=2)&&(ne.points.push({x:q,y:H}),le()),k.cancelable&&k.preventDefault();return}if(P&&E){let $=x.find(D=>D.id===E);$&&($.x=j+(q-C),$.y=L+(H-w),le()),k.cancelable&&k.preventDefault();return}if(V&&E&&i){let $=x.find(D=>D.id===E);if($){let D=j+A/2,z=L+Y/2;if(i==="scale"){let R=Math.hypot(q-D,H-z),J=Math.max(20,Math.hypot(C-D,w-z)),de=R/J,K=Math.max(28,Math.round(A*de)),se=Math.max(28,Math.round(Y*de));$.x=D-K/2,$.y=z-se/2,$.width=K,$.height=se,F&&($.fontSize=Math.max(14,Math.round(F*de)))}else if(i==="rotate"){let R=Math.atan2(H-z,q-D),J=Math.atan2(w-z,C-D);$.rotation=pe+(R-J)}le()}k.cancelable&&k.preventDefault()}},qe=()=>{let k=Math.hypot(ye-Oe,G-ae);if(E&&!V&&!ne&&k<8){let q=x.find(H=>H.id===E);q&&(q.type==="location"||q.type==="clock")&&(ge(),q.cardStyle=q.cardStyle==="white"?"dark":"white",le())}T==="pencil"&&ne&&(ne=null),(P||V)&&ge(),P=!1,V=!1,i=null};U.addEventListener("mousedown",je),window.addEventListener("mousemove",Ae),window.addEventListener("mouseup",qe),U.addEventListener("touchstart",je,{passive:!1}),window.addEventListener("touchmove",Ae,{passive:!1}),window.addEventListener("touchend",qe,{passive:!1}),r.querySelectorAll(".wa-color-swatch").forEach(k=>{k.addEventListener("click",()=>{if(r.querySelectorAll(".wa-color-swatch").forEach(q=>q.classList.remove("active")),k.classList.add("active"),g=k.getAttribute("data-color")||"#10b981",E){let q=x.find(H=>H.id===E);q&&(ge(),q.color=g,le())}})}),r.querySelectorAll(".wa-stroke-btn").forEach(k=>{k.addEventListener("click",()=>{if(r.querySelectorAll(".wa-stroke-btn").forEach(q=>q.classList.remove("active")),k.classList.add("active"),y=Number(k.getAttribute("data-width"))||7,E){let q=x.find(H=>H.id===E);if(q){ge();let H=Math.max(1,Math.sqrt(Math.max(U.width,U.height)/720));q.strokeWidth=Math.round(y*H),le()}}})}),ve.addEventListener("click",()=>{if(E){ge();let k=x.findIndex(q=>q.id===E);k!==-1&&x.splice(k,1),E=null,le()}}),window.addEventListener("keydown",k=>{if((k.key==="Delete"||k.key==="Backspace")&&E){let q=document.activeElement;if(q===me||q===ke)return;ge();let H=x.findIndex($=>$.id===E);H!==-1&&x.splice(H,1),E=null,le()}}),r.querySelectorAll(".wa-tool-pill[data-tool]").forEach(k=>{k.addEventListener("click",async()=>{let q=k.getAttribute("data-tool");if(q==="emoji"){Ee.style.display=Ee.style.display==="none"?"block":"none";return}if(Ee.style.display="none",q==="pencil"){T=T==="pencil"?"none":"pencil",r.querySelectorAll(".wa-tool-pill").forEach(z=>z.classList.remove("active")),T==="pencil"&&k.classList.add("active");return}T="none",r.querySelectorAll(".wa-tool-pill").forEach(z=>z.classList.remove("active"));let H=Math.max(1,Math.max(U.width,U.height)/750),$=U.width/2,D=U.height/2;if(q==="arrow"){ge();let z=Math.round(180*H),R=Math.round(50*H),J={id:`arrow_${Date.now()}`,type:"arrow",x:$-z/2,y:D-R/2,width:z,height:R,rotation:0,color:g,strokeWidth:Math.round(y*H)};x.push(J),E=J.id,le()}else if(q==="rect"){ge();let z=Math.round(180*H),R={id:`rect_${Date.now()}`,type:"rect",x:$-z/2,y:D-z/2,width:z,height:z,rotation:0,color:g,strokeWidth:Math.round(y*H)};x.push(R),E=R.id,le()}else if(q==="circle"){ge();let z=Math.round(180*H),R={id:`circle_${Date.now()}`,type:"circle",x:$-z/2,y:D-z/2,width:z,height:z,rotation:0,color:g,strokeWidth:Math.round(y*H)};x.push(R),E=R.id,le()}else if(q==="text"){let z=await Ie("Escriba el texto para la foto:","Texto corporativo");if(z){ge();let R=Math.round(38*H),J=Math.round(Math.max(200,z.length*24)*H),de=Math.round(60*H),K={id:`text_${Date.now()}`,type:"text",text:z,x:$-J/2,y:D-de/2,width:J,height:de,rotation:0,color:g,fontSize:R};x.push(K),E=K.id,le()}}})}),r.querySelectorAll(".wa-emoji-item").forEach(k=>{k.addEventListener("click",()=>{let q=k.getAttribute("data-emoji")||"\u2B50";Ee.style.display="none",ge();let H=Math.max(1,Math.max(U.width,U.height)/750),$=Math.round(100*H),D={id:`emoji_${Date.now()}`,type:"emoji",text:q,x:U.width/2-$/2,y:U.height/2-$/2,width:$,height:$,rotation:0,color:g,fontSize:Math.round(64*H)};x.push(D),E=D.id,le()})}),r.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let k=await Ie("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";ge();let q=Math.max(1,Math.sqrt(Math.max(U.width,U.height)/720)),H=Math.round(18*q);b.font=`bold ${H}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let $=b.measureText(k),D=Math.round($.width+68*q),z=Math.round(48*q),R={id:`loc_${Date.now()}`,type:"location",text:k,x:U.width/2-D/2,y:U.height/2-z/2,width:D,height:z,rotation:0,color:g==="#ffffff"?"#ef4444":g,fontSize:H,cardStyle:"white"};x.push(R),E=R.id,le()}),r.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let k=new Date,q=`${String(k.getHours()).padStart(2,"0")}:${String(k.getMinutes()).padStart(2,"0")}`;ge();let H=Math.max(1,Math.sqrt(Math.max(U.width,U.height)/720)),$=Math.round(22*H);b.font=`bold ${$}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let D=b.measureText(q),z=Math.round(D.width+68*H),R=Math.round(48*H),J={id:`clock_${Date.now()}`,type:"clock",text:q,x:U.width/2-z/2,y:U.height/2-R/2,width:z,height:R,rotation:0,color:g==="#ffffff"?"#38bdf8":g,fontSize:$,cardStyle:"dark"};x.push(J),E=J.id,le()}),r.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{d=(d+90)%360,be()}),r.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(M.length>0){let k=M.pop();x.length=0,x.push(...k.objects),S.length=0,S.push(...k.strokes),E=null,le()}}),r.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{et(),a&&a()});let st=()=>{E=null,le();let k=U.toDataURL("image/jpeg",.9),q=me.value.trim(),H=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";et(),n({dataUrl:k,filename:H,caption:q})};r.querySelector("#wa-btn-send")?.addEventListener("click",st),me.addEventListener("keydown",k=>{k.key==="Enter"&&(k.preventDefault(),st())});function et(){U.removeEventListener("mousedown",je),window.removeEventListener("mousemove",Ae),window.removeEventListener("mouseup",qe),U.removeEventListener("touchstart",je),window.removeEventListener("touchmove",Ae),window.removeEventListener("touchend",qe),r.remove()}be(),window.addEventListener("resize",be,{once:!0}),me.focus()}}function ie(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var wn=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Rt(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${p("bot",20)}</span>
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
  `,document.body.appendChild(n);let a=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",a),n.addEventListener("click",w=>{w.target===n&&a()});let r="config",o=null,c=!1,l=0,d=[],g=[],y="",T=null,x=()=>{n.querySelectorAll(".bot-tab-btn").forEach(w=>{w.classList.toggle("active",w.dataset.tab===r)})},S=async()=>{let w=await t("/api/bot/settings");o=w.settings,c=!!w.aiConfigured,l=Number(w.tokensUsedToday||0);let j=n.querySelector("#bot-studio-subtitle");j&&(j.textContent=`Tenant: ${o.tenantId} \xB7 Tokens hoy: ${l.toLocaleString()}`);let L=n.querySelector("#bot-studio-badges");L&&(L.innerHTML=`
        <span class="bot-studio-badge ${o.enabled?"is-ok":""}">${o.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${c?"is-ok":""}">${c?"Gemini IA":"Reglas / KB"}</span>
      `)},M=async()=>{o||await S();let w=o,j=w.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},L=n.querySelector("#bot-studio-body");L.innerHTML=`
      <form id="bot-config-form" style="display:grid;gap:1rem;">
        <div class="bot-studio-card" style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
          <label class="bot-switch" style="font-weight:700;">
            <input type="checkbox" id="bot-enabled" ${w.enabled?"checked":""} />
            <span>Activar Bot Autom\xE1tico para mensajes entrantes</span>
          </label>
          <label class="bot-switch" style="font-size:0.86rem;font-weight:600;">
            <input type="checkbox" id="bot-ai-enabled" ${w.aiEnabled?"checked":""} />
            <span>Usar IA (Gemini) cuando no aplique una regla fija</span>
          </label>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Nombre del Bot
            <input type="text" id="bot-name" value="${ie(w.botName)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Pausa tras respuesta de agente (min)
            <input type="number" id="bot-pause-min" min="1" max="1440" value="${Number(w.humanPauseMinutes||30)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Agrupar mensajes / Debounce (ms)
            <input type="number" id="bot-debounce" min="0" max="15000" step="500" value="${Number(w.debounceMs??4e3)}" style="padding:0.5rem 0.65rem;" />
          </label>
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            M\xE1x. respuestas / hora por chat
            <input type="number" id="bot-rate-limit" min="1" max="200" value="${Number(w.maxRepliesPerHour||20)}" style="padding:0.5rem 0.65rem;" />
          </label>
        </div>

        <div style="display:grid;gap:0.4rem;font-size:0.84rem;font-weight:600;">
          Canales activos
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${["whatsapp","facebook","instagram"].map(A=>`<label class="bot-day-chip">
                  <input type="checkbox" name="bot-channels" value="${A}" ${(w.channels||[]).includes(A)?"checked":""} /> ${A.toUpperCase()}
                </label>`).join("")}
          </div>
        </div>

        <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
          Personalidad e instrucciones del Bot
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${ie(w.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${wn.map(A=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${A.id}" ${(j.days||[]).includes(A.id)?"checked":""} /> ${A.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${ie(j.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${ie(j.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${ie(j.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${ie(w.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${ie((w.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,L.querySelector("#bot-config-form")?.addEventListener("submit",async A=>{A.preventDefault();let Y=Array.from(L.querySelectorAll('input[name="bot-channels"]:checked')).map(G=>G.value),F=Array.from(L.querySelectorAll('input[name="bot-days"]:checked')).map(G=>Number(G.value)),pe={enabled:L.querySelector("#bot-enabled").checked,aiEnabled:L.querySelector("#bot-ai-enabled").checked,botName:L.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(L.querySelector("#bot-pause-min").value||30),debounceMs:Number(L.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(L.querySelector("#bot-rate-limit").value||20),channels:Y,personaPrompt:L.querySelector("#bot-persona").value,outOfHoursMessage:L.querySelector("#bot-ooh-msg").value,handoffKeywords:L.querySelector("#bot-handoff-kw").value.split(",").map(G=>G.trim()).filter(Boolean),businessHours:{days:F,start:L.querySelector("#bot-bh-start").value||"08:00",end:L.querySelector("#bot-bh-end").value||"20:00",timezone:L.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:j.holidays||[]}};o=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(pe)})).settings;let ye=L.querySelector("#bot-config-msg");ye&&(ye.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},E=async()=>{d=(await t("/api/bot/kb/articles")).articles||[];let j=n.querySelector("#bot-studio-body");j.innerHTML=`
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
          ${d.map(L=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${ie(L.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${ie(L.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${L.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${ie(L.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,j.querySelector("#kb-new-form")?.addEventListener("submit",async L=>{L.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:j.querySelector("#kb-new-title").value,category:j.querySelector("#kb-new-category").value,content:j.querySelector("#kb-new-content").value,keywords:j.querySelector("#kb-new-keywords").value})}),await E()}),j.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let L=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${L.articles} art\xEDculos, ${L.chunks} fragmentos.`)}),j.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let L=j.querySelector("#kb-search-input").value.trim();if(!L)return;let A=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:L})}),Y=j.querySelector("#kb-search-results");Y.style.display="block",Y.innerHTML=(A.hits||[]).length?A.hits.map(F=>`<div style="margin-bottom:0.4rem;"><strong>${ie(F.title)}</strong> (${F.score}): ${ie(F.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),j.querySelectorAll(".btn-kb-del").forEach(L=>{L.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${L.dataset.id}`,{method:"DELETE"}),await E()})})},P=async()=>{let[w,j]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),L=w.claims||[],A=j.tickets||[],Y=n.querySelector("#bot-studio-body");Y.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${L.length})</h4>
          ${L.length===0?`<div class="bot-empty-state">${p("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${L.map(F=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${F.id} \xB7 ${ie(F.customer_name)}</strong> (${ie(String(F.method||"").toUpperCase())}) \u2014 <strong>${Number(F.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${ie(F.operation_code||"-")} \xB7 Estado: <strong>${ie(F.status)}</strong></div>
                      </div>
                      ${F.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${F.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${F.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${ie(F.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${A.length})</h4>
          ${A.length===0?`<div class="bot-empty-state">${p("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${A.map(F=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${F.id} \xB7 ${ie(F.subject)}</strong> (${ie(F.customer_name)})
                        <div class="bot-studio-subtitle">${ie(F.category)} \xB7 Estado: <strong>${ie(F.status)}</strong></div>
                      </div>
                      ${F.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${F.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,Y.querySelectorAll(".btn-claim-act").forEach(F=>{F.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${F.dataset.id}`,{method:"PUT",body:JSON.stringify({status:F.dataset.status})}),await P()})}),Y.querySelectorAll(".btn-ticket-resolve").forEach(F=>{F.addEventListener("click",async()=>{await t(`/api/bot/tickets/${F.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await P()})})},V=()=>{let w=n.querySelector("#bot-studio-body");w.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${g.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':g.map(j=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${j.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${ie(j.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,w.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{g=[],y="",T=null,V()}),w.querySelector("#sim-form")?.addEventListener("submit",async j=>{j.preventDefault();let L=w.querySelector("#sim-input"),A=w.querySelector("#sim-phone").value.trim(),Y=L.value.trim();if(!Y)return;L.value="";let F=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:Y,phone:A,customerId:T,pendingFlow:y,history:g})});g.push({senderType:"contact",body:Y});let pe=F.decision||{},ne=pe.handoff?`[Traspaso a humano: ${pe.reason||""}]`:pe.text||"(sin respuesta)";g.push({senderType:"bot",body:ne}),y=F.nextPendingFlow||"",T=F.nextCustomerId??T,V();let ye=n.querySelector("#sim-trace");ye&&(ye.textContent=`Ruta: ${pe.path} \xB7 Intenci\xF3n: ${pe.intent} \xB7 Herramientas: ${(pe.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${pe.tokens||0} \xB7 Latencia: ${F.latencyMs}ms`)})},i=async()=>{let j=(await t("/api/bot/runs?limit=30")).runs||[],L=n.querySelector("#bot-studio-body");L.innerHTML=j.length?`<div style="display:grid;gap:0.5rem;">${j.map(A=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${A.conversation_id??"-"} \xB7 ${ie(A.path)} (${ie(A.intent)})</strong>
                <span class="bot-studio-subtitle">${A.tokens||0} tok \xB7 ${A.latency_ms||0}ms</span>
              </div>
              ${A.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${ie(A.reply_text.slice(0,180))}</div>`:""}
              ${A.error?`<div style="color:#ef4444;margin-top:0.25rem;">${ie(A.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${p("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},C=async w=>{r=w,x(),w==="config"?await M():w==="kb"?await E():w==="ops"?await P():w==="sim"?V():await i()};n.querySelectorAll(".bot-tab-btn").forEach(w=>{w.addEventListener("click",()=>{C(w.dataset.tab)})}),await S(),await C("config")}function N(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function re(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",a={"Content-Type":"application/json",...e.headers};n&&!a.Authorization&&(a.Authorization=`Bearer ${n}`);let r=await fetch(t,{credentials:"include",...e,headers:a}),o=await r.json().catch(()=>({}));if(!r.ok)throw new Error(o?.error||o?.message||`HTTP ${r.status}`);return o}function Ot(t,e){let n=e?"":"disabled",a=!!t.octuvia_enabled,r=`${window.location.origin}/api/webhooks/octuvia`,o=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],c=(M,E)=>{let P=o.filter(i=>i.platform===M),V=[`<option value="">\u2014 Seleccionar cuenta ${M} \u2014</option>`,...P.map(i=>`<option value="${N(i.id)}" ${i.id===E?"selected":""}>${N(i.display_name||i.name||i.phone_number||i.username||i.id)} (${N(i.status||"active")})</option>`)];return E&&!P.some(i=>i.id===E)&&V.push(`<option value="${N(E)}" selected>${N(E)}</option>`),V.join("")},l=t.octuvia_whatsapp_account_id||"",d=t.octuvia_facebook_account_id||"",g=t.octuvia_instagram_account_id||"",y=o.filter(M=>M.platform==="whatsapp"),T=o.find(M=>M.id===d),x=o.find(M=>M.id===g),S=y.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${y.map(M=>{let E=M.id===l,P=M.display_name||M.name||M.phone_number||M.id,V=M.phone_number&&M.phone_number!==P?M.phone_number:"",i=M.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${E?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${i?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${N(P)}</span>
                    ${E?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${N(V||M.id)}${M.quality_rating?` \xB7 ${N(M.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${N(M.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${N(M.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <span class="micro-perm-pill ${a?"on":"off"}">
            <span class="status-dot"></span>
            <span>${a?"Octuvia Activo":"Inactivo"}</span>
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-open-octuvia-hub">
            <span>Abrir Hub Octuvia</span>
          </button>
        </div>
      </div>

      <div style="margin-bottom:0.95rem;padding:0.75rem 0.9rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <label style="display:flex;align-items:center;gap:0.6rem;font-size:0.88rem;font-weight:600;cursor:pointer;margin:0;">
          <input type="checkbox" id="octuvia-enabled-toggle" switch ${a?"checked":""} ${n} />
          <span>Activar Octuvia como motor principal de mensajer\xEDa omnicanal</span>
        </label>
        <span style="font-size:0.76rem;color:var(--text-muted);">Cuentas sincronizadas: <strong>${o.length}</strong></span>
      </div>

      <div class="config-grid-3" style="gap:0.85rem;">
        <div class="form-group">
          <label class="form-label" for="octuvia-api-key">Secret API Key (Bearer octuvia_live_\u2026) *</label>
          <input type="password" id="octuvia-api-key" class="form-control" placeholder="octuvia_live_..." value="${N(t.octuvia_api_key||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-webhook-secret">Webhook Signing Secret (whsec_\u2026)</label>
          <input type="password" id="octuvia-webhook-secret" class="form-control" placeholder="whsec_..." value="${N(t.octuvia_webhook_secret||"")}" ${n} />
        </div>
        <div class="form-group">
          <label class="form-label" for="octuvia-base-url">API Base URL</label>
          <input type="url" id="octuvia-base-url" class="form-control" value="${N(t.octuvia_base_url||"https://api.octuvia.com/v1")}" ${n} />
        </div>
      </div>

      <div style="margin-top:0.9rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="font-size:0.8rem;">
          <strong>URL de Webhook Octuvia:</strong>
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${N(r)}</code>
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
            <span class="micro-perm-pill ${l||y.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${y.length>1?`${y.length} l\xEDneas`:l||y.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${S}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${c("whatsapp",l)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${N(l)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${N(T?.display_name||T?.name||"Mensajes, Comentarios y Leads")}</span>
              </div>
            </div>
            <span class="micro-perm-pill ${d?"on":"off"}">
              <span class="status-dot"></span>
              <span>${d?"Configurado":"Sin asignar"}</span>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account">P\xE1gina Messenger (acc_\u2026)</label>
            <select id="octuvia-fb-account" class="form-control" ${n}>
              ${c("facebook",d)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-fb-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${N(d)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${N(x?.username||x?.display_name||"DMs, Historias y Menciones")}</span>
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
              ${c("instagram",g)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-ig-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${N(g)}" ${n} />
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
  `}function Nt(t){let e=document.getElementById("octuvia-status-feedback"),n=(l,d="info")=>{e&&(e.textContent=l,e.style.color=d==="error"?"#ef4444":d==="success"?"#10b981":"var(--text-muted)"),t.notify?.(l,d)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let l=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(l),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${l}`,"info")}});let a=(l,d)=>{let g=document.getElementById(l),y=document.getElementById(d);g?.addEventListener("change",()=>{y&&g.value&&(y.value=g.value)})};a("octuvia-wa-account","octuvia-wa-account-manual"),a("octuvia-fb-account","octuvia-fb-account-manual"),a("octuvia-ig-account","octuvia-ig-account-manual");let r=(l,d)=>document.getElementById(d)?.value?.trim()||document.getElementById(l)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let l={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:r("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:r("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:r("octuvia-ig-account","octuvia-ig-account-manual")};await re("/api/octuvia/config",{method:"PUT",body:JSON.stringify(l)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(l){n(`Error guardando Octuvia: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let l=await re("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${l.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(l){n(`Error de conexi\xF3n: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let l=await re("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${l.accounts?.length||0} cuentas, ${l.syncedConversations||0} conversaciones, ${l.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(l){n(`Error al sincronizar: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let l=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let d=await re("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:l,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${d.id||"ok"}) en ${l}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(l){n(`Error registrando webhook: ${l.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let d=(await re("/api/octuvia/webhook-endpoints"))?.data||[],g=d.find(y=>String(y.url||"").includes(window.location.host))||d[0];if(!g?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await re(`/api/octuvia/webhook-endpoints/${encodeURIComponent(g.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${g.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(l){n(`Error probando webhook: ${l.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(l=>{l.addEventListener("click",async()=>{let d=l.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${d}...`);let g=d==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,y=await re("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:d,...g?{onboarding:g}:{}})});y?.url?(window.open(y.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${d} (${y.id||""}).`,"success")):n(`Connect link creado (${y.id||"ok"}).`,"success")}catch(g){n(`Error creando connect link: ${g.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(l=>{l.addEventListener("click",async()=>{let d=l.dataset.channel||"",g=d==="facebook"?r("octuvia-fb-account","octuvia-fb-account-manual"):d==="instagram"?r("octuvia-ig-account","octuvia-ig-account-manual"):r("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${d||"Octuvia"}...`);let y=await re("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...g?{accountId:g}:{}})});n(`Sincronizado (${d}): ${y.syncedConversations||0} conversaciones, ${y.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(y){n(`Error sincronizando ${d}: ${y.message}`,"error")}})});let o=async l=>{if(!l){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await re(`/api/octuvia/accounts/${encodeURIComponent(l)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(d){n(`Error al reconectar: ${d.message}`,"error")}},c=async l=>{if(!l){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let d=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),g=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),y=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(d||g)&&await re(`/api/octuvia/accounts/${encodeURIComponent(l)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...d?{about:d}:{},...g?{description:g}:{}})}),y&&await re(`/api/octuvia/accounts/${encodeURIComponent(l)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:y})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(T){n(`Error actualizando perfil WA: ${T.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let l=window.prompt("WhatsApp Business Account ID (waba_id):");if(!l)return;let d=window.prompt("Phone Number ID (phone_number_id):");if(!d)return;let g=window.prompt("System User Access Token (access_token):");if(!g)return;let y=window.prompt("Meta App Secret (app_secret):");if(!y)return;let T=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await re("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:l,phone_number_id:d,access_token:g,app_secret:y,name:T})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(x){n(`Error conectando credenciales: ${x.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{o(r("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{c(r("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(l=>{l.addEventListener("click",()=>{o(l.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(l=>{l.addEventListener("click",()=>{c(l.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{pt()})}function Dt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",a=document.createElement("div");a.id="octuvia-rich-modal",a.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",a.innerHTML=`
    <div style="background:var(--widget-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--widget-border,#e2e8f0);border-radius:1rem;max-width:640px;width:100%;max-height:90vh;overflow:auto;padding:1.25rem;box-shadow:0 24px 60px rgba(0,0,0,0.3);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 style="margin:0;font-size:1.05rem;">Mensaje Avanzado Octuvia (${N(t.channel.toUpperCase())})</h3>
          <p style="margin:0.15rem 0 0;font-size:0.78rem;color:var(--text-muted);">Destinatario: ${N(t.contact_name)} (${N(t.contact_handle)})</p>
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
  `,document.body.appendChild(a);let r="interactive",o=()=>a.remove();a.querySelector("#oct-rich-close")?.addEventListener("click",o),a.querySelector("#oct-rich-cancel")?.addEventListener("click",o),a.addEventListener("click",l=>{l.target===a&&o()});let c=async()=>{let l=a.querySelector("#oct-tpl-select");if(l)try{let d=await re("/api/octuvia/config"),g=t.octuvia_account_id||d?.config?.whatsappAccountId||"";if(!g){l.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let T=(await re(`/api/octuvia/accounts/${encodeURIComponent(g)}/templates`))?.data||[];if(!T.length){l.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}l.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+T.map(x=>`<option value="${N(x.id)}" data-name="${N(x.name)}" data-lang="${N(x.language)}">${N(x.name)} (${N(x.language)} \xB7 ${N(x.status||"")})</option>`).join("")}catch{l.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};a.querySelector("#oct-tpl-reload")?.addEventListener("click",c),a.querySelectorAll(".js-oct-rich-tab").forEach(l=>{l.addEventListener("click",()=>{r=l.dataset.tab||"interactive",a.querySelectorAll(".js-oct-rich-tab").forEach(d=>{d.classList.toggle("btn-primary",d===l),d.classList.toggle("btn-secondary",d!==l)}),["interactive","template","location","contacts"].forEach(d=>{let g=a.querySelector(`#oct-rich-pane-${d}`);g&&(g.style.display=d===r?"block":"none")}),r==="template"&&c()})}),a.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let l=a.querySelector("#oct-rich-error");l.textContent="";try{let d={};if(r==="interactive"){let g=a.querySelector("#oct-int-type").value,y=a.querySelector("#oct-int-body").value.trim(),x=a.querySelector("#oct-int-items").value.split(`
`).map(S=>S.trim()).filter(Boolean).map((S,M)=>{let[E,P]=S.split("|").map(V=>V.trim());return{title:E||`Opci\xF3n ${M+1}`,val:P||`OPT_${M+1}`}});if(d.message_type="interactive",d.body=y,g==="quick_replies")d.interactive={type:"quick_replies",body:y||"Elige una opci\xF3n:",quick_replies:x.map(S=>({title:S.title.slice(0,20),payload:S.val}))};else if(g==="button_template")d.interactive={type:"button_template",body:y||"Elige una opci\xF3n:",buttons:x.slice(0,3).map(S=>/^https?:\/\//i.test(S.val)?{type:"web_url",title:S.title.slice(0,20),url:S.val}:{type:"postback",title:S.title.slice(0,20),payload:S.val})};else if(g==="generic_template")d.interactive={type:"generic_template",cards:x.slice(0,10).map(S=>({title:S.title,subtitle:y||void 0,buttons:[/^https?:\/\//i.test(S.val)?{type:"web_url",title:"Abrir",url:S.val}:{type:"postback",title:"Seleccionar",payload:S.val}]}))};else if(g==="cta_url"){let S=x[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};d.interactive={type:"cta_url",body:y||"Visita el enlace:",display_text:S.title,url:S.val}}else g==="list"?d.interactive={type:"list",body:y||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:x.slice(0,10).map(S=>({id:S.val,title:S.title.slice(0,24)}))}]}:d.interactive={type:"buttons",body:y||"Elige una opci\xF3n:",buttons:x.slice(0,3).map(S=>({id:S.val,title:S.title.slice(0,20)}))}}else if(r==="template"){let g=a.querySelector("#oct-tpl-select").value,y=a.querySelector("#oct-tpl-name").value.trim(),T=a.querySelector("#oct-tpl-lang").value.trim()||"es",x=a.querySelector("#oct-tpl-params").value.split(`
`).map(S=>S.trim()).filter(Boolean);if(!g&&!y){l.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}d.message_type="template",d.template=g?{id:g,body_parameters:x}:{name:y,language:T,body_parameters:x}}else if(r==="location"){let g=Number(a.querySelector("#oct-loc-lat").value),y=Number(a.querySelector("#oct-loc-lng").value);if(!Number.isFinite(g)||!Number.isFinite(y)){l.textContent="Ingresa latitud y longitud v\xE1lidas.";return}d.message_type="location",d.location={latitude:g,longitude:y,name:a.querySelector("#oct-loc-name").value.trim()||void 0,address:a.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(r==="contacts"){let g=a.querySelector("#oct-ctc-name").value.trim(),y=a.querySelector("#oct-ctc-phone").value.trim();if(!g||!y){l.textContent="Nombre y tel\xE9fono son obligatorios.";return}let T=a.querySelector("#oct-ctc-email").value.trim(),x=a.querySelector("#oct-ctc-org").value.trim();d.message_type="contacts",d.contacts=[{name:{formatted_name:g,first_name:g.split(" ")[0]},phones:[{phone:y,type:"WORK"}],...T?{emails:[{email:T,type:"WORK"}]}:{},...x?{org:{company:x}}:{}}]}await re(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(d)}),o(),await e()}catch(d){l.textContent=d.message||"Error al enviar mensaje"}})}function pt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",a=>{a.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async a=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(a==="comments"){let o=(await re("/api/octuvia/comments?limit=25"))?.data||[];if(!o.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=o.map(c=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${N(c.author?.name||c.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${N(c.platform||"")} \xB7 ${N(c.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${N(c.text||c.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${N(c.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${N(c.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${N(c.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${N(c.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${N(c.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(c=>{c.addEventListener("click",async()=>{let l=c.dataset.id,d=c.dataset.act;try{if(d==="reply"||d==="private"){let g=window.prompt(d==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!g)return;await re(`/api/octuvia/comments/${encodeURIComponent(l)}/${d==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:g})})}else d==="delete"?await re(`/api/octuvia/comments/${encodeURIComponent(l)}`,{method:"DELETE"}):await re(`/api/octuvia/comments/${encodeURIComponent(l)}/${d}`,{method:"POST"});n("comments")}catch(g){window.alert(g.message)}})})}else if(a==="mentions"){let o=(await re("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(c=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${N(c.author?.username||c.author?.name||c.id)}</strong> (${N(c.platform||"")})
                  <p style="margin:0.35rem 0;">${N(c.text||c.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${N(c.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(c=>{c.addEventListener("click",async()=>{let l=c.dataset.id,d=window.prompt("Respuesta a la menci\xF3n:");d&&await re(`/api/octuvia/mentions/${encodeURIComponent(l)}/replies`,{method:"POST",body:JSON.stringify({text:d})}).catch(g=>window.alert(g.message))})})}else if(a==="leads"){let o=(await re("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=o.length?o.map(c=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${N(c.id)}</strong> \xB7 Form: ${N(c.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${N(JSON.stringify(c.field_data||c.fields||c,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(a==="conversions"){let o=(await re("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(c=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${N(c.event_name||c.id)}</strong> \u2014 Estado: ${N(c.status||"")} \xB7 Valor: ${N(c.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(a==="events"){let o=(await re("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=o.length?o.map(c=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${N(c.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${N(c.platform||"")} \xB7 ${N(c.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(a==="diagnostics"){let o=(await re("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=o.length?o.map(c=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${N(c.method||"")} ${N(c.path||"")}</strong> \xB7 HTTP ${N(c.status_code||c.status||"")} \xB7 <code>${N(c.id||c.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(r){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${N(r.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(a=>{a.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(r=>{r.classList.toggle("btn-primary",r===a),r.classList.toggle("btn-secondary",r!==a)}),n(a.dataset.tab||"comments")})}),n("comments")}function Ft(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Ut(t,e=.992){return t/1e3*e/(1-e)}function Wt(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Vt(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",o=>{o.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let a=o=>{e.classList.contains("is-open")&&!e.contains(o.target)&&o.target!==t&&!t.contains(o.target)&&n()},r=o=>{o.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",a),document.addEventListener("keydown",r)}function Jt(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,a=0,r=0,o=0,c=0,l=0,d=!1,g=!1,y=(x=!0)=>{e.style.transition=x?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",x=>{if(window.innerWidth>960||x.touches.length!==1)return;let S=x.touches[0];S.clientX>34||(n=!0,d=!1,g=!1,a=S.clientX,r=S.clientY,o=a,c=performance.now(),l=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",x=>{if(!n||x.touches.length!==1)return;let S=x.touches[0],M=S.clientX-a,E=S.clientY-r;if(!d){if(Math.abs(E)>Math.abs(M)&&Math.abs(E)>10){n=!1,y(!1);return}if(M>10&&Math.abs(M)>Math.abs(E)*1.2)d=!0,e.classList.add("is-edge-dragging");else return}let P=performance.now(),V=Math.max(1,P-c);l=(S.clientX-o)/V*1e3,o=S.clientX,c=P;let i=Math.max(0,M),C=Math.max(280,e.clientWidth||window.innerWidth),w=i>C*.85?C*.85+Ft(i-C*.85,C):i;!g&&w>C*.28&&(g=!0,Wt()),e.style.transform=`translate3d(${w}px, 0, 0)`},{passive:!0});let T=()=>{if(!n)return;if(n=!1,!d){y(!1);return}let x=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,o-a)+Ut(l,.99)>x*.34||l>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${x}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{y(!1),t()},210)):y(!0)};e.addEventListener("touchend",T,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,y(!0)},{passive:!0})}function Gt(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,a=0,r=0,o=0,c=0;e.addEventListener("touchstart",d=>{if(d.touches.length!==1)return;let g=e.getBoundingClientRect(),y=d.touches[0];y.clientY-g.top>72||(n=!0,a=y.clientY,r=a,o=performance.now(),c=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",d=>{if(!n||d.touches.length!==1)return;let g=d.touches[0],y=g.clientY-a,T=performance.now(),x=Math.max(1,T-o);c=(g.clientY-r)/x*1e3,r=g.clientY,o=T;let S=Math.max(240,e.clientHeight||400),M=y<0?Ft(y,S,.25):y;e.style.transform=`translate3d(0, ${M}px, 0)`},{passive:!0});let l=()=>{if(!n)return;n=!1,r-a+Ut(c,.99)>110||c>540?(Wt(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",l,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function Et(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let a=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(a&&a.length>=2)return(a[0][0]+a[1][0]).toUpperCase();if(a&&a.length===1)return a[0].slice(0,2).toUpperCase();let r=n.replace(/\D/g,"");return r.length>=2?r.slice(-2):e}function Qt(t,e=new Date){let n=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),r=Math.round((n(e)-n(t))/864e5);if(r===0)return"Hoy";if(r===1)return"Ayer";if(r>1&&r<7){let o=t.toLocaleDateString("es-PE",{weekday:"long"});return o.charAt(0).toUpperCase()+o.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function Xt(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}var ze=new Map,Ue=[],kt=0;async function an(t=!1){let e=Date.now();if(!t&&Ue.length>0&&e-kt<3e4)return Ue;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return Ue=n,kt=e,Ue;try{let r=await(await fetch("/api/customers")).json();r?.success&&Array.isArray(r.data)&&(Ue=r.data,kt=e)}catch{}return Ue}function mt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function $t(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:Ue;if(!n||n.length===0)return an(!1).catch(()=>{}),null;let a=[mt(t.contact_phone),mt(t.external_contact_id),mt(t.contact_name)].filter(Boolean);if(a.length>0){let o=n.find(c=>{let l=mt(c.phone);return l&&a.includes(l)});if(o)return o}let r=String(t.contact_name||"").trim().toLowerCase();if(r.length>=5){let o=n.find(c=>String(c.fullName||"").trim().toLowerCase()===r);if(o)return o}return null}function Tt(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),a=document.getElementById("conv-bot-mode-label"),r=n?n.dataset.canCreate!=="0":!0;n&&a&&(n.dataset.mode=t,n.classList.toggle("active",e),a.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let o=document.getElementById("chat-composer-form"),c=document.getElementById("chat-composer-input"),l=document.getElementById("btn-toggle-emoji-picker"),d=document.getElementById("btn-attach-media-file"),g=document.getElementById("btn-chat-action");o&&o.classList.toggle("is-bot-locked",e);let y=e||!r;c&&(c.disabled=y,c.placeholder=e?"Bot activo en este chat \u2014 cambie a Humano para escribir...":"Mensaje..."),l&&(l.disabled=y),d&&(d.disabled=y),g&&(g.disabled=y)}function I(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function tt(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${p("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${p("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${p("refresh",11)}<span>Reintentar</span>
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
  `}function Ct(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${p("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${p("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function Pe(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function xn(t,e){return e.find(a=>a.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function Ve(t,e,n="",a=""){let r=xn(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${r};" ${a}><span class="tag-dot"></span><span>${t}</span></span>`}function gt(t){return new Promise((e,n)=>{let a=new FileReader;a.onload=()=>e(String(a.result)),a.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),a.readAsDataURL(t)})}function Yt(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function It(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function nt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function En(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function kn(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function on(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,a=typeof t.pct=="number"&&t.pct>0?t.pct:n,r="Sincronizando mensajes",o="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(r="Sincronizando chats de WhatsApp",o=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(r="Sincronizando Instagram Direct",o="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(r="Sincronizando Facebook Messenger",o="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(r="Sincronizando todas las redes",o="Descargando mensajes de WhatsApp, Instagram y Facebook...");let c=t.title||r,l=t.detail||o;return{pct:a,detail:l,title:c}}function $n(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:a}=on(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${a}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var it=new Map;function sn(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(a=>a.startsWith("http")?a:`https://${a}`)}function St(t){return t?I(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function Lt(t){let e=sn(t);if(e.length===0)return"";let n=e[0],a=n;try{a=new URL(n).hostname.replace(/^www\./,"")}catch{}let r=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(a)}&sz=128`,o=it.get(n);if(o){let c=o.title||a,l=o.description||"",d=o.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${d?`<div class="wa-link-preview-img-box"><img src="${d}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${r}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${r}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${I(c)}</strong>
          ${l?`<p class="wa-link-preview-desc">${I(l)}</p>`:""}
          <span class="wa-link-preview-domain">${p("link",11)} ${I(o.domain||a)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${I(a)}</strong>
        <span class="wa-link-preview-domain">${p("link",11)} ${I(a)}</span>
      </div>
    </a>
  `}async function Tn(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let a=it.get(n);if(a||(a=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(g=>g.json()),a&&!a.error&&it.set(n,a)),!a||a.error)return;let r=a.domain||"";try{r||(r=new URL(n).hostname.replace(/^www\./,""))}catch{}let o=a.title||r,c=a.description||"",l=a.image||"",d=a.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(r)}&sz=128`;e.innerHTML=`
        ${l?`<div class="wa-link-preview-img-box"><img src="${l}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${d}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${d}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${I(o)}</strong>
          ${c?`<p class="wa-link-preview-desc">${I(c)}</p>`:""}
          <span class="wa-link-preview-domain">${p("link",11)} ${I(a.domain||r)}</span>
        </div>
      `}catch{}})}function Sn(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Ln(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let a=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${I(a)}" style="cursor:pointer;">
        <img src="${n}" alt="${I(a)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${I(a)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${p("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${p("play",16)}
        </button>
        <div class="wa-audio-content">
          <div class="wa-audio-track-wrapper js-wa-audio-track">
            <div class="wa-audio-waveform-bars">
              ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(r=>`<span class="wa-wave-bar" style="height:${r}%;"></span>`).join("")}
            </div>
            <div class="wa-audio-scrubber-track">
              <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
            </div>
          </div>
          <div class="wa-audio-meta-row">
            <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad de reproducci\xF3n (1x, 1.5x, 2x)">1x</button>
              <span class="wa-audio-mic-indicator" title="Nota de voz">${p("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${I(a)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${p("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${I(a)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${I(a)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${p("download",15)}
        </a>
      </div>
    </div>
  `}function rn(t,e,n){let a=t.connections||{},r=Array.isArray(a.octuvia_accounts_json)?a.octuvia_accounts_json:[],o=r.filter(i=>i&&i.platform==="whatsapp"),c=i=>{if(!i)return"";let C=r.find(L=>L.id===i);if(!C)return"";let w=String(C.display_name||C.name||"").trim(),j=String(C.phone_number||"").trim();return w||(j?`\xB7\xB7\xB7${j.slice(-4)}`:i.slice(0,8))},l=t.conversations.filter(i=>{if(t.channelFilter!=="all"&&i.channel!==t.channelFilter||t.accountFilter&&(i.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let C=Pe(i.tags_json),w=i.tag&&i.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!C.some(j=>j.toLowerCase()===t.tagFilter.toLowerCase())&&!w)return!1}if(t.searchQuery.trim()){let C=t.searchQuery.toLowerCase(),w=Pe(i.tags_json).join(" ").toLowerCase();return i.contact_name.toLowerCase().includes(C)||i.contact_handle.toLowerCase().includes(C)||i.last_message_text.toLowerCase().includes(C)||w.includes(C)}return!0}),d=t.selectedConversationId!==null&&l.find(i=>i.id===t.selectedConversationId)||null,g=d?t.messages.filter(i=>i.conversation_id===d.id):[],y=d?t.notes.filter(i=>i.conversation_id===d.id):[],T=d?Pe(d.tags_json):[],x=d?.assigned_user_id&&t.users.find(i=>i.id===d.assigned_user_id)||null,S=l.map(i=>{let C=d?.id===i.id,w=Et(i.contact_name,"WA"),j=Pe(i.tags_json),L=j.slice(0,2),A=Math.max(0,j.length-2),Y=i.assigned_user_id?t.users.find(pe=>pe.id===i.assigned_user_id):null,F=o.length>1&&i.channel==="whatsapp"&&i.octuvia_account_id?c(i.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${C?"active":""} js-select-conv" data-conv-id="${i.id}">
          <div class="conv-avatar" style="background:${i.avatar_color};">
            <span>${w||"WA"}</span>
            <span class="conv-channel-badge ch-${i.channel}" title="${kn(i.channel)}">
              ${wt(i.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${i.contact_name}</span>
                ${F?`<span class="conv-line-badge" title="L\xEDnea: ${I(F)}">${I(F)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${i.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${i.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${L.length>0?L.map(pe=>Ve(pe,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${i.contact_handle}</span>`}
                ${A>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${A}</span>`:""}
                ${Y?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${Y.full_name}">\u2022 ${Y.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${i.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${i.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),M=(i,C)=>{let w=i.sender_type==="contact",j=i.sender_type==="chatbot"||i.sender_type==="bot",L=C===g.length-1,A=i.media_type==="audio",Y=i.media_type==="sticker"||!!i.media_url?.includes("sticker"),F=i.media_type==="image"&&!Y,pe=i.media_type==="video",ne=!!(i.reply_to_body||i.reply_to_media_url),ye=i.reply_to_media_type==="image"||!!i.reply_to_media_url,G=ne?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${i.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${I(i.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${ye?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${p("image",12)} Foto</span> `:""}
                ${I(i.reply_to_body||(ye?"Foto":""))}
              </div>
            </div>
            ${i.reply_to_media_url&&ye?`
              <div class="chat-quoted-thumb-box">
                <img src="${i.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",ae=i.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",b=!!i.is_forwarded?`<div class="chat-msg-forwarded-label">${p("cornerUpRight",11)} <span>Reenviado</span></div>`:"",he=Array.isArray(i.reactions_json)?i.reactions_json:[],me=`
        ${he.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(he.reduce((ee,te)=>(ee[te.emoji]=(ee[te.emoji]||0)+1,ee),{})).map(([ee,te])=>`<span class="msg-reaction-chip">${I(ee)}${te>1?`<small>${te}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${i.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${p("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${i.id}"
            data-sender="${I(i.sender_name)}"
            data-body="${I(i.body||(i.media_type==="image"?"Foto":i.media_type?`[${i.media_type}]`:""))}"
            data-media-type="${i.media_type||"none"}"
            data-media-url="${i.media_url||""}"
            title="Responder"
          >
            ${p("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${i.id}"
            data-sender="${I(i.sender_name)}"
            data-body="${I(i.body||"")}"
            data-media-type="${i.media_type||"none"}"
            data-media-url="${i.media_url||""}"
            data-media-filename="${I(i.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${p("cornerUpRight",13)}
          </button>
        </div>
      `;if(A){let ee=i.media_url||"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-audio-msg-row ${ae}" data-id="${i.id}" data-sender="${I(i.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!i.is_deleted}" data-is-edited="${!!i.is_edited}">
            <div class="chat-swipe-indicator-reply">${p("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${L?"latest-target":""} ${w?"incoming":"outgoing"}" data-audio-src="${ee}">
              ${b}
              ${G}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${p("play",16)}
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
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${p("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${i.time_label}</span>
                      ${i.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${w?"":tt(i.delivery_status,i.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${me}
            </div>
          </div>
        `}if(Y){let ee=i.media_url||"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-sticker-msg-row ${ae}" data-id="${i.id}" data-sender="${I(i.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!i.is_deleted}" data-is-edited="${!!i.is_edited}">
            <div class="chat-swipe-indicator-reply">${p("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${L?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${b}
              ${G}
              <div class="wa-sticker-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="Sticker de ${I(i.sender_name)}">
                ${ee?`<img src="${ee}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:Ct(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${i.time_label}</span>
                  ${i.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":tt(i.delivery_status,i.id)}
                </span>
              </div>
              ${me}
            </div>
          </div>
        `}if(F){let ee=i.media_url||"",te=i.body&&!i.body.startsWith("[Foto")&&i.body!=="[Foto enviada]"&&i.body!=="null"?i.body:"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-image-msg-row ${ae}" data-id="${i.id}" data-sender="${I(i.sender_name)}" data-body="${I(te||"Foto")}" data-media-type="image" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!i.is_deleted}" data-is-edited="${!!i.is_edited}">
            <div class="chat-swipe-indicator-reply">${p("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${L?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${b}
              ${G}
              <div class="wa-image-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="${I(i.media_filename||"Foto de WhatsApp")}">
                ${ee?`<img src="${ee}" alt="${I(i.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:Ct(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${i.time_label}</span>
                  ${i.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":tt(i.delivery_status,i.id)}
                </div>
              </div>
              ${te?`<div class="wa-image-caption-text">${St(te)}</div>`:""}
              ${te?Lt(te):""}
              ${me}
            </div>
          </div>
        `}if(pe){let ee=i.media_url||"",te=i.body&&!i.body.startsWith("[Video")&&i.body!=="[Video enviado]"&&i.body!=="null"?i.body:"";return`
          <div class="chat-msg-row ${w?"incoming":"outgoing"} chat-video-msg-row ${ae}" data-id="${i.id}" data-sender="${I(i.sender_name)}" data-body="${I(te||"Video")}" data-media-type="video" data-media-url="${ee}" data-is-incoming="${w}" data-is-deleted="${!!i.is_deleted}" data-is-edited="${!!i.is_edited}">
            <div class="chat-swipe-indicator-reply">${p("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${L?"latest-target":""} ${w?"incoming":"outgoing"}">
              ${b}
              ${G}
              <div class="wa-video-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${ee}" data-media-title="${I(i.media_filename||"Video de WhatsApp")}">
                <video src="${ee}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${p("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${i.time_label}</span>
                  ${i.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${w?"":tt(i.delivery_status,i.id)}
                </div>
              </div>
              ${te?`<div class="wa-video-caption-text">${St(te)}</div>`:""}
              ${te?Lt(te):""}
              ${me}
            </div>
          </div>
        `}let ve=i.body&&i.body!=="[Audio enviado]"?i.body:"",_e=ve?Lt(ve):"",He=C>0?g[C-1]:null,ke=!!He&&He.sender_type===i.sender_type&&He.sender_name===i.sender_name,Ke=!w&&!j&&i.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(i.sender_name||"")?"T\xFA":i.sender_name;return`
        <div class="chat-msg-row ${w?"incoming":"outgoing"} ${j?"is-chatbot":""} ${ke?"is-grouped":""} ${ae}" data-id="${i.id}" data-sender="${I(i.sender_name)}" data-body="${I(ve)}" data-media-type="${i.media_type||"none"}" data-media-url="${i.media_url||""}" data-is-incoming="${w}" data-is-deleted="${!!i.is_deleted}" data-is-edited="${!!i.is_edited}">
          <div class="chat-swipe-indicator-reply">${p("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${L?"latest-target":""}">
            ${b}
            ${!ke||j||i.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${j?p("bot",12):i.sender_type==="broadcast"?p("megaphone",12):""}
                      <span>${I(Ke)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Sn(i.delivery_via)}</span>
                  </div>`:""}
            ${G}
            ${Ln(i)}
            ${i.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ve?`<div class="chat-msg-text">${St(ve)}</div>`:""}
            ${i.is_deleted?"":_e}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${i.time_label}</span>
              ${i.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${w?"":tt(i.delivery_status,i.id)}
            </div>
            ${me}
          </div>
        </div>
      `},E="",P=g.map((i,C)=>{let w="",j=i.created_at?new Date(i.created_at):null;if(j&&!Number.isNaN(j.getTime())){let L=Xt(j);L!==E&&(E=L,w=`<div class="chat-date-separator" role="separator"><span>${Qt(j)}</span></div>`)}return w+M(i,C)}).join(""),V=typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner");return`
    <div class="inbox-workspace-100vh">
      <header class="inbox-compact-header">
        <div class="inbox-header-title-box" style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
          ${a.octuvia_enabled?`<span class="tag-pill-minimal" style="--tag-color:#10b981;">
                  <span class="tag-dot" style="background:#10b981;"></span>
                  <span>Octuvia activo</span>
                </span>`:a.wa_active_mode==="qr"?`<span id="inbox-wa-live-pill" class="tag-pill-minimal" style="--tag-color:${a.wa_qr_status==="connected"?"#10b981":"#f59e0b"};">
                  <span class="tag-dot" id="inbox-wa-live-dot"></span>
                  <span id="inbox-wa-live-label">${a.wa_qr_status==="connected"?"WhatsApp en vivo":a.wa_qr_status==="reconnecting"?"Reconectando...":"QR pendiente"}</span>
                </span>`:""}
        </div>

        <!-- Men\xFA Desplegable para PC con las Opciones de Bandeja -->
        <div class="inbox-pc-dropdown-wrapper">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-inbox-pc-menu" style="gap:0.45rem;">
            ${p("sliders",14)}
            <span>Opciones</span>
            ${p("chevronDown",11)}
          </button>
          <div class="inbox-pc-dropdown-menu" id="inbox-pc-dropdown-menu" style="display:none;">
            <button type="button" class="inbox-dropdown-item js-opt-new-contact">
              ${p("plus",14)}
              <span>A\xF1adir contacto / Iniciar chat</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-all">
              ${p("refresh",14)}
              <span>Sincronizar Todas las Redes</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-wa">
              ${p("whatsapp",14)}
              <span>Sincronizar WhatsApp</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-ig">
              ${p("instagram",14)}
              <span>Sincronizar Instagram Direct</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-fb">
              ${p("facebook",14)}
              <span>Sincronizar Facebook</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-quick-replies">
              ${p("zap",14)}
              <span>Respuestas R\xE1pidas (/)</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-tags">
              ${p("tag",14)}
              <span>Etiquetas</span>
            </button>
            <div class="inbox-dropdown-divider"></div>
            <button type="button" class="inbox-dropdown-item js-opt-broadcast" style="color:var(--btn-bg);">
              ${p("megaphone",14)}
              <strong>Mensaje Masivo</strong>
            </button>
          </div>
        </div>
      </header>

      ${V?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${p("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${p("close",13)}</button>
          </div>
        </div>
      `:""}

      ${$n(t.waSync)}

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
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(i=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===i.id?"active":""} js-filter-channel"
                    data-channel="${i.id}"
                    title="${i.label}"
                    aria-label="${i.label}"
                  >
                    ${wt(i.id,18)}
                  </button>
                `).join("")}
            </div>

            ${o.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${o.length})
                    </button>
                    ${o.map(i=>{let C=c(i.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===i.id?"active":""} js-filter-account" data-account-id="${I(i.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${I(C)}</span>
                        </button>`}).join("")}
                  </div>`:""}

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
              ${t.tags.map(i=>Ve(i.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===i.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${i.name}" role="button" tabindex="0"`)).join("")}
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${S||(t.channelFilter==="facebook"?a.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${p("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${a.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${p("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${p("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${p("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${p("instagram",30)}</span>
                      <strong>${a.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${a.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${a.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${p("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${p("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${p("tiktok",30)}</span>
                      <strong>${a.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${a.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${a.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${p("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?a.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${p("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${p("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${p("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${a.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${p("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${p("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${p("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${p("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${p("refresh",14)} <span>Sincronizar</span>
                      </button>
                    </div>
                  </div>
                `)}
          </div>
        </aside>

        <!-- Columna Derecha: Hilo de Mensajes, Compositor con Comandos / y Panel Lateral de Notas y Etiquetas -->
        <section class="chat-pane">
          ${d?`
            <div class="chat-contact-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <button type="button" class="chat-mobile-back-btn js-chat-back-to-list" title="Regresar a la lista de chats">
                  ${p("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${d.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  <span>${Et(d.contact_name,"WA")}</span>
                  <span class="conv-channel-badge ch-${d.channel}">
                    ${p(En(d.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${d.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${d.contact_handle})</span>
                    ${x?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${x.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${T.length>0?T.map(i=>Ve(i,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(ze.get(d.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${d.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${ze.get(d.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${p("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${ze.get(d.id)==="human"?"Humano":ze.get(d.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${p("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab==="customer"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Informaci\xF3n del Cliente"
                  aria-label="Informaci\xF3n del cliente"
                >
                  ${p("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let i=$t(d);return i?`Cliente (${i.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
                <div class="chat-header-more-wrap">
                  <button
                    type="button"
                    class="chat-header-action-btn"
                    id="btn-chat-header-more"
                    title="M\xE1s herramientas de conversaci\xF3n"
                    aria-label="M\xE1s herramientas"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="1.5"></circle>
                      <circle cx="19" cy="12" r="1.5"></circle>
                      <circle cx="5" cy="12" r="1.5"></circle>
                    </svg>
                  </button>
                  <div class="chat-header-more-popover" id="chat-header-more-popover" role="menu">
                    <button type="button" class="chat-more-item ${t.sideDrawerTab==="tags"?"active":""}" id="btn-toggle-side-drawer-tags" role="menuitem">
                      ${p("tag",15)}
                      <span>Etiquetas</span>
                      <span class="chat-more-meta">${T.length}</span>
                    </button>
                    <button type="button" class="chat-more-item ${t.sideDrawerTab==="notes"?"active":""}" id="btn-toggle-side-drawer-notes" role="menuitem">
                      ${p("stickyNote",15)}
                      <span>Notas aparte</span>
                      <span class="chat-more-meta">${y.length}</span>
                    </button>
                    <div class="chat-more-divider"></div>
                    <button type="button" class="chat-more-item" id="btn-open-bot-studio" role="menuitem">
                      ${p("sparkles",15)}
                      <span>Bot y base de conocimiento</span>
                    </button>
                    <button type="button" class="chat-more-item" id="btn-open-octuvia-hub-header" role="menuitem">
                      ${p("globe",15)}
                      <span>Hub Octuvia (comentarios, leads)</span>
                    </button>
                    <div class="chat-more-divider"></div>
                    <button
                      type="button"
                      class="chat-more-item ${d.conversation_status==="closed"?"active":""}"
                      id="btn-toggle-conv-status"
                      data-status="${d.conversation_status==="closed"?"closed":"open"}"
                      role="menuitem"
                    >
                      ${p(d.conversation_status==="closed"?"refresh":"checkCircle",15)}
                      <span>${d.conversation_status==="closed"?"Reabrir conversaci\xF3n":"Cerrar conversaci\xF3n"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let i=$t(d);if(!i)return"";let C=i.status==="suspended",w=Number(i.balance||0),j=L=>typeof window.formatCurrency=="function"?window.formatCurrency(L):`S/ ${Number(L||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${C?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${C?"#ef4444":"#10b981"};">
                      ${C?"Suspendido":i.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${I(i.customerCode||"CLI")}</strong>
                    <span>\xB7 ${I(i.serviceName||i.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${w>0?"#f59e0b":"var(--text-muted)"};font-weight:${w>0?"700":"500"};">\xB7 Saldo: ${j(w)}</span>
                    ${i.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${I(i.napCode)}</span>`:""}
                    ${i.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${I(i.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${i.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Cuerpo dividido: Mensajes + Drawer Lateral (Notas Aparte / Etiquetas / Cliente) -->
            <div class="chat-body-split">
              <div class="chat-main-column" id="chat-main-column">
                <!-- Dropzone Overlay para Arrastrar y Soltar Archivos (Fotos, Videos, Audios, Docs) -->
                <div class="chat-dropzone-overlay" id="chat-dropzone-overlay" style="display:none;">
                  <div class="chat-dropzone-inner">
                    ${p("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${p("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${I(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${p("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${p("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${p("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${g.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${p("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${P}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${p("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${p("plus",11)}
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
                          ${p("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${I(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${p("image",12)} Foto:</span> `:""}${I(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${p("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${p(It(t.pendingAttachment.media_type),12)}
                          <span>${nt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${p("close",13)}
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

                  ${(()=>{let C=(d?ze.get(d.id)||"bot":"human")==="bot",w=!n||C?"disabled":"",j=C?"Bot activo en este chat \u2014 cambie a Humano para escribir...":"Mensaje...";return`
                  <form id="chat-composer-form" class="chat-composer-form ${C?"is-bot-locked":""}">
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
                      ${w}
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
                      ${w}
                    >
                      ${p("paperclip",18)}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm chat-composer-icon-btn"
                      id="btn-open-octuvia-rich"
                      title="Mensaje avanzado Octuvia: Plantilla, Botones Interactivos, Ubicaci\xF3n o Contacto"
                      aria-label="Mensaje avanzado Octuvia"
                      ${w}
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                      </svg>
                    </button>

                    <label for="chat-composer-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
                      Escribir mensaje para ${d.contact_name}
                    </label>
                    <textarea
                      id="chat-composer-input"
                      class="chat-composer-textarea"
                      rows="1"
                      enterkeyhint="send"
                      placeholder="${j}"
                      ${w}
                    ></textarea>

                    <!-- Bot\xF3n de Acci\xF3n estilo WhatsApp: Micr\xF3fono cuando est\xE1 vac\xEDo / Enviar con \xEDcono cuando tiene texto -->
                    <button
                      type="submit"
                      class="chat-action-btn ${t.pendingAttachment?"is-send":"is-mic"}"
                      id="btn-chat-action"
                      title="${t.pendingAttachment?"Enviar mensaje":"Grabar nota de voz"}"
                      ${w}
                    >
                      <span class="chat-action-icon-send" style="display:${t.pendingAttachment?"inline-flex":"none"};">
                        ${p("send",17)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${p("mic",18)}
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
                      ${p("stickyNote",15)}
                      <span>Notas Aparte del Cliente</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${p("close",13)}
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
                        ${p("plus",13)}
                        <span>Guardar Nota</span>
                      </button>
                    </form>

                    <div style="display:flex;flex-direction:column;gap:0.6rem;margin-top:0.25rem;">
                      ${y.length>0?y.map(i=>`
                              <div class="note-card-item">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;font-size:0.69rem;color:var(--text-muted);">
                                  <strong>${i.author_name}</strong>
                                  <div style="display:inline-flex;align-items:center;gap:0.25rem;">
                                    <button type="button" class="btn btn-secondary btn-sm js-edit-conv-note" data-note-id="${i.id}" style="padding:0.1rem 0.3rem;" title="Editar nota">
                                      ${p("edit",11)}
                                    </button>
                                    <button type="button" class="btn btn-danger btn-sm js-delete-conv-note" data-note-id="${i.id}" style="padding:0.1rem 0.3rem;" title="Eliminar nota">
                                      ${p("trash",11)}
                                    </button>
                                  </div>
                                </div>
                                <div style="font-size:0.8rem;color:var(--text-primary);white-space:pre-wrap;line-height:1.4;">${i.content}</div>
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
                      ${p("tag",15)}
                      <span>Etiquetas y Asignaci\xF3n</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${p("close",13)}
                    </button>
                  </div>
                  <div class="chat-side-drawer-body">
                    <div>
                      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.45rem;">
                        <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);">
                          Etiquetas de este Chat
                        </span>
                        <button type="button" class="btn btn-secondary btn-sm" id="btn-drawer-open-tag-crud" style="padding:0.15rem 0.45rem;font-size:0.7rem;">
                          ${p("plus",11)}
                          <span>Crear / Editar</span>
                        </button>
                      </div>
                      <p style="font-size:0.74rem;color:var(--text-muted);margin-bottom:0.55rem;">
                        Toque una etiqueta para asignarla o quitarla de <strong>${d.contact_name}</strong>:
                      </p>
                      <div style="display:flex;flex-wrap:wrap;gap:0.38rem;">
                        ${t.tags.map(i=>{let C=T.some(w=>w.toLowerCase()===i.name.toLowerCase());return Ve(i.name,t.tags,`interactive ${C?"active-filter":""} js-toggle-conv-tag`,`data-tag-name="${i.name}" role="button" tabindex="0"`)}).join("")}
                      </div>
                    </div>

                    <div style="padding-top:0.75rem;border-top:1px dashed var(--widget-border);">
                      <label class="form-label" for="conv-assigned-user-select" style="font-size:0.74rem;text-transform:uppercase;color:var(--text-muted);">
                        Usuario / Agente Responsable del Chat
                      </label>
                      <select id="conv-assigned-user-select" class="form-select" style="margin-top:0.35rem;font-size:0.8rem;padding:0.4rem 0.6rem;">
                        <option value="">\u2014 Sin agente asignado \u2014</option>
                        ${t.users.map(i=>`<option value="${i.id}" ${d.assigned_user_id===i.id?"selected":""}>${i.full_name} (${i.role_name||"Agente"})</option>`).join("")}
                      </select>
                    </div>

                    <div style="padding-top:0.75rem;border-top:1px dashed var(--widget-border);">
                      <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);display:block;margin-bottom:0.45rem;">
                        Etiquetas por Usuario del Equipo
                      </span>
                      <div style="display:flex;flex-direction:column;gap:0.65rem;">
                        ${t.users.map(i=>{let C=Pe(i.tags_json);return`
                              <div style="padding:0.55rem 0.65rem;border-radius:0.65rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.35rem;">
                                  <strong style="font-size:0.78rem;">${i.full_name}</strong>
                                  <button type="button" class="btn btn-secondary btn-sm js-manage-user-tags" data-user-id="${i.id}" style="padding:0.1rem 0.4rem;font-size:0.68rem;">
                                    ${p("tag",10)}
                                    <span>Asignar</span>
                                  </button>
                                </div>
                                <div style="display:flex;flex-wrap:wrap;gap:0.25rem;">
                                  ${C.length>0?C.map(w=>Ve(w,t.tags)).join(""):'<span style="font-size:0.7rem;color:var(--text-muted);">Sin etiquetas</span>'}
                                </div>
                              </div>
                            `}).join("")}
                      </div>
                    </div>
                  </div>
                </aside>
              `:t.sideDrawerTab==="customer"?(()=>{let i=$t(d),C=w=>typeof window.formatCurrency=="function"?window.formatCurrency(w):`S/ ${Number(w||0).toFixed(2)}`;return`
                <div class="chat-side-drawer-backdrop" id="chat-side-drawer-backdrop" title="Tocar para cerrar"></div>
                <aside class="chat-side-drawer open" aria-label="Informaci\xF3n del cliente registrado">
                  <div class="chat-side-drawer-handle"></div>
                  <div class="chat-side-drawer-header">
                    <strong style="font-size:0.88rem;display:inline-flex;align-items:center;gap:0.4rem;">
                      ${p("user",15)}
                      <span>Ficha del Cliente</span>
                    </strong>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-close-side-drawer" style="padding:0.25rem 0.5rem;" title="Cerrar">
                      ${p("close",13)}
                    </button>
                  </div>
                  <div class="chat-side-drawer-body" style="gap:0.75rem;">
                    ${i?`
                      <div style="padding:0.75rem;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-secondary);display:flex;flex-direction:column;gap:0.35rem;">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
                          <strong style="font-size:0.9rem;">${I(i.fullName)}</strong>
                          <span style="font-size:0.68rem;font-weight:700;padding:0.12rem 0.45rem;border-radius:999px;background:${i.status==="suspended"?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${i.status==="suspended"?"#ef4444":"#10b981"};">
                            ${i.status==="suspended"?"Suspendido":i.status==="pending_installation"?"Pendiente":"Activo"}
                          </span>
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-muted);font-variant-numeric:tabular-nums;">
                          ${I(i.customerCode||"CLI")} \xB7 DNI/RUC: ${I(i.identification||"--")}
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-muted);">
                          Tel: ${I(i.phone||"--")}${i.email?`<br>Correo: ${I(i.email)}`:""}
                        </div>
                      </div>

                      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                        <div style="padding:0.6rem;border-radius:10px;border:1px solid var(--border-color);">
                          <div style="font-size:0.68rem;color:var(--text-muted);">Saldo pendiente</div>
                          <div style="font-size:0.88rem;font-weight:700;font-variant-numeric:tabular-nums;color:${Number(i.balance||0)>0?"#f59e0b":"var(--text-primary)"};">${C(i.balance||0)}</div>
                        </div>
                        <div style="padding:0.6rem;border-radius:10px;border:1px solid var(--border-color);">
                          <div style="font-size:0.68rem;color:var(--text-muted);">Plan contratado</div>
                          <div style="font-size:0.8rem;font-weight:700;">${I(i.serviceName||i.planName||"Est\xE1ndar")}</div>
                        </div>
                      </div>

                      <div style="padding:0.75rem;border-radius:10px;border:1px solid var(--border-color);font-size:0.75rem;display:flex;flex-direction:column;gap:0.4rem;">
                        <div><span style="color:var(--text-muted);">Velocidad:</span> <strong>${I(i.serviceSpeed||"--")}</strong></div>
                        <div><span style="color:var(--text-muted);">Tarifa mensual:</span> <strong>${i.servicePrice?C(i.servicePrice):"--"}</strong></div>
                        <div><span style="color:var(--text-muted);">D\xEDa de corte:</span> <strong>D\xEDa ${i.billingDay||1}</strong> \xB7 <span style="text-transform:capitalize;">${I(i.invoiceType||"Boleta")}</span></div>
                        <div><span style="color:var(--text-muted);">IP asignada:</span> <strong style="font-variant-numeric:tabular-nums;">${I(i.assignedIp||"Din\xE1mica")}</strong></div>
                        <div><span style="color:var(--text-muted);">Caja NAP / Puerto:</span> <strong>${I(i.napCode||"Sin asignar")}</strong></div>
                        ${i.equipmentSerial?`<div><span style="color:var(--text-muted);">Equipo ONT/Router:</span> <strong>${I(i.equipmentSerial)}</strong></div>`:""}
                        <div><span style="color:var(--text-muted);">Direcci\xF3n:</span> <span>${I(i.address||"--")}</span></div>
                        ${i.notes?`<div><span style="color:var(--text-muted);">Notas t\xE9cnicas:</span> <span>${I(i.notes)}</span></div>`:""}
                      </div>

                      <div style="display:flex;flex-direction:column;gap:0.45rem;">
                        <button type="button" class="btn btn-primary btn-sm" id="btn-drawer-open-customer-360" data-customer-id="${i.id}" style="width:100%;justify-content:center;">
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
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${t.channelFilter==="facebook"?p("facebook",26):t.channelFilter==="instagram"?p("instagram",26):t.channelFilter==="tiktok"?p("tiktok",26):t.channelFilter==="whatsapp"?p("whatsapp",26):p("messageSquare",26)}
                  <span class="welcome-v2-live-dot" aria-hidden="true"></span>
                </div>

                <h2 class="welcome-v2-title">
                  ${t.channelFilter==="facebook"?"Facebook Messenger":t.channelFilter==="instagram"?"Instagram Direct":t.channelFilter==="tiktok"?"TikTok Business":t.channelFilter==="whatsapp"?"WhatsApp":"Selecciona una conversaci\xF3n"}
                </h2>
                <p class="welcome-v2-subtitle">
                  ${t.channelFilter==="facebook"?`Atiende mensajes directos y comentarios de ${a.fb_page_name||"tu p\xE1gina"} desde un solo lugar.`:t.channelFilter==="instagram"?"Responde DMs, menciones en historias y comentarios en tiempo real.":t.channelFilter==="tiktok"?"Gestiona mensajes directos y leads comerciales de TikTok.":"Elige un chat de la izquierda o inicia uno nuevo para responder en WhatsApp, Messenger e Instagram."}
                </p>

                <div class="welcome-v2-primary-row">
                  <button type="button" class="btn btn-primary js-opt-new-contact" id="btn-welcome-new-chat">
                    ${p("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${t.channelFilter==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${p("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${p("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="whatsapp"?`<button type="button" class="btn btn-secondary js-opt-sync-wa">${p("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-all">${p("refresh",14)}<span>Sincronizar canales</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${p("lock",12)}
                  <span>Conexi\xF3n cifrada y trazabilidad oficial por canal</span>
                </p>
              </div>
            `}
        </section>
      </div>

      <!-- Bot\xF3n Flotante para M\xF3vil (FAB de Opciones de Bandeja) -->
      <button type="button" class="inbox-mobile-fab" id="btn-inbox-mobile-fab" aria-label="Opciones de Bandeja" title="Opciones de Bandeja">
        ${p("sliders",22)}
      </button>

      <!-- Bottom Sheet de Opciones para M\xF3vil -->
      <div class="inbox-mobile-sheet-overlay" id="inbox-mobile-sheet-overlay" style="display:none;">
        <div class="inbox-mobile-sheet">
          <div class="inbox-mobile-sheet-handle"></div>
          <div class="inbox-mobile-sheet-title">
            <strong style="font-size:0.95rem;">Opciones de Bandeja</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-close-mobile-sheet" style="padding:0.2rem 0.45rem;">
              ${p("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${p("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${p("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${p("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${p("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${p("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${p("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${p("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${p("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function Je(t){let{sub:e,apiFetch:n,refreshInbox:a,editingItem:r,onSelect:o}=t,c=document.getElementById("global-form-dialog");if(!c)return;let l=r?.media_url||"",d=r?.media_filename||"",g=r?.media_mimetype||"";(()=>{let T=c.querySelector("#qr-media-type")?.value||r?.media_type||"none";c.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${p("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${p("close",16)}
          </button>
        </div>

        <!-- Formulario para Crear o Editar Respuesta R\xE1pida -->
        <form id="quick-reply-crud-form" style="padding:1rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.15rem;display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:0.88rem;">
              ${r?`Editando comando /${r.shortcut}`:"Nueva Respuesta Autom\xE1tica (/)"}
            </strong>
            ${r?'<button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit-qr">Cancelar edici\xF3n</button>':""}
          </div>

          <div class="config-grid-3">
            <div class="form-group">
              <label class="form-label" for="qr-shortcut">Comando (sin /) *</label>
              <input type="text" id="qr-shortcut" class="form-control" placeholder="ej. catalogo" value="${r?.shortcut||""}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-title">T\xEDtulo descriptivo *</label>
              <input type="text" id="qr-title" class="form-control" placeholder="ej. Cat\xE1logo PDF 2026" value="${r?.title||""}" required />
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
            <label class="form-label" for="qr-media-file">Subir archivo de ${nt(T)} (se enviar\xE1 por WhatsApp)</label>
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
                <span>${d?`Archivo: ${d}`:"Ning\xFAn archivo cargado a\xFAn"}</span>
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qr-body">Texto del Mensaje / Pie de archivo *</label>
            <textarea id="qr-body" class="form-control" rows="2" placeholder="Escriba el texto que acompa\xF1ar\xE1 a esta respuesta r\xE1pida..." required>${r?.body||""}</textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary btn-sm">
              ${p("save",14)}
              <span>${r?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(E=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${E.shortcut}</span>
                    <strong style="font-size:0.85rem;">${E.title}</strong>
                    ${E.media_type&&E.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${p(It(E.media_type),11)}
                            <span>${nt(E.media_type)}: ${E.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${E.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${o?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${E.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${p("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${E.id}">
                    ${p("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${E.id}" data-shortcut="${E.shortcut}">
                    ${p("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,c.querySelectorAll(".js-modal-use-qr").forEach(E=>{E.addEventListener("click",()=>{let P=Number(E.getAttribute("data-id")),V=e.quickReplies.find(i=>i.id===P);V&&o&&(o(V),c.close())})}),c.querySelector("#close-qr-manager")?.addEventListener("click",()=>c.close()),c.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{Je({sub:e,apiFetch:n,refreshInbox:a,onSelect:o})});let x=c.querySelector("#qr-media-type"),S=c.querySelector("#qr-media-upload-row");x?.addEventListener("change",()=>{S&&(S.style.display=x.value==="none"?"none":"flex")});let M=c.querySelector("#qr-media-file");M?.addEventListener("change",async()=>{let E=M.files?.[0];if(!E)return;l=await gt(E),d=E.name,g=E.type||"application/octet-stream";let P=c.querySelector("#qr-media-status-badge");P&&(P.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${d}</span>`)}),c.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async E=>{E.preventDefault();let P=c.querySelector("#qr-shortcut").value.trim(),V=c.querySelector("#qr-title").value.trim(),i=c.querySelector("#qr-body").value.trim(),C=c.querySelector("#qr-media-type").value;if(C!=="none"&&!l){_("Suba un archivo multimedia",`Seleccione un archivo de ${nt(C)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let w={shortcut:P,title:V,body:i,media_type:C,media_url:C==="none"?"":l,media_filename:C==="none"?"":d,media_mimetype:C==="none"?"":g};r?(await n(`/api/inbox/quick-replies/${r.id}`,{method:"PUT",body:JSON.stringify(w)}),_("Respuesta actualizada",`El comando /${P} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(w)}),_("Respuesta creada",`El comando /${P} ya est\xE1 disponible con /.`,"success")),await a(),Je({sub:e,apiFetch:n,refreshInbox:a})}catch(w){_("Error guardando respuesta",w.message,"danger")}}),c.querySelectorAll(".js-modal-edit-qr").forEach(E=>{E.addEventListener("click",()=>{let P=Number(E.getAttribute("data-id")),V=e.quickReplies.find(i=>i.id===P);V&&Je({sub:e,apiFetch:n,refreshInbox:a,editingItem:V})})}),c.querySelectorAll(".js-modal-delete-qr").forEach(E=>{E.addEventListener("click",async()=>{let P=Number(E.getAttribute("data-id")),V=E.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${P}`,{method:"DELETE"}),_("Respuesta eliminada",`Se elimin\xF3 /${V}.`,"info"),await a(),Je({sub:e,apiFetch:n,refreshInbox:a})}catch(i){_("Error al eliminar",i.message,"danger")}})})})(),c.open||c.showModal()}function at(t){let{sub:e,apiFetch:n,refreshInbox:a,editingTag:r}=t,o=document.getElementById("global-form-dialog");if(!o)return;o.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${p("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${p("close",16)}
        </button>
      </div>

      <form id="tag-crud-form" style="padding:0.95rem;border-radius:0.85rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1.1rem;display:flex;flex-wrap:wrap;align-items:flex-end;gap:0.75rem;">
        <div class="form-group" style="flex:1;min-width:180px;">
          <label class="form-label" for="tag-crud-name">Nombre de la Etiqueta *</label>
          <input type="text" id="tag-crud-name" class="form-control" placeholder="Ej. Cliente Mayorista" value="${r?.name||""}" required />
        </div>
        <div class="form-group" style="width:130px;">
          <label class="form-label" for="tag-crud-color">Color del Punto</label>
          <div class="color-picker-row" style="padding:0.25rem 0.5rem;">
            <input type="color" id="tag-crud-color" value="${r?.color||"#10b981"}" style="width:28px;height:28px;" />
            <input type="text" id="tag-crud-color-txt" value="${r?.color||"#10b981"}" readonly style="font-size:0.78rem;" />
          </div>
        </div>
        <div class="form-group" style="width:140px;">
          <label class="form-label" for="tag-crud-scope">\xC1mbito</label>
          <select id="tag-crud-scope" class="form-select">
            <option value="both" ${r?.scope==="both"?"selected":""}>Chats y Usuarios</option>
            <option value="chat" ${r?.scope==="chat"?"selected":""}>Solo Chats</option>
            <option value="user" ${r?.scope==="user"?"selected":""}>Solo Usuarios</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="height:38px;">
          ${p("save",14)}
          <span>${r?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(d=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${Ve(d.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${d.scope==="chat"?"Chats":d.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${d.id}">
                  ${p("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${d.id}" data-name="${d.name}">
                  ${p("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,o.querySelector("#close-tags-manager")?.addEventListener("click",()=>o.close());let c=o.querySelector("#tag-crud-color"),l=o.querySelector("#tag-crud-color-txt");c?.addEventListener("input",()=>{l&&(l.value=c.value)}),o.querySelector("#tag-crud-form")?.addEventListener("submit",async d=>{d.preventDefault();let g=o.querySelector("#tag-crud-name").value.trim(),y=c?.value||"#6366f1",T=o.querySelector("#tag-crud-scope").value;try{r?(await n(`/api/inbox/tags/${r.id}`,{method:"PUT",body:JSON.stringify({name:g,color:y,scope:T})}),_("Etiqueta actualizada",`Se actualiz\xF3 "${g}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:g,color:y,scope:T})}),_("Etiqueta creada",`La etiqueta "${g}" est\xE1 lista para usarse.`,"success")),await a(),at({sub:e,apiFetch:n,refreshInbox:a})}catch(x){_("Error guardando etiqueta",x.message,"danger")}}),o.querySelectorAll(".js-edit-tag-item").forEach(d=>{d.addEventListener("click",()=>{let g=Number(d.getAttribute("data-id")),y=e.tags.find(T=>T.id===g);y&&at({sub:e,apiFetch:n,refreshInbox:a,editingTag:y})})}),o.querySelectorAll(".js-delete-tag-item").forEach(d=>{d.addEventListener("click",async()=>{let g=Number(d.getAttribute("data-id"));try{await n(`/api/inbox/tags/${g}`,{method:"DELETE"}),await a(),at({sub:e,apiFetch:n,refreshInbox:a})}catch(y){_("Error al eliminar etiqueta",y.message,"danger")}})}),o.open||o.showModal()}function ln(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Ot(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${p("tiktok",18)}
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
            ${p("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${p("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${p("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Mn(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var yt=null,bt=null,ot=null;function vt(){yt!==null&&(window.clearInterval(yt),yt=null),bt!==null&&(window.clearInterval(bt),bt=null),ot!==null&&(ot.close(),ot=null)}var Qe=new Map,Xe=0;function cn(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(880,n),r.gain.setValueAtTime(.2,n),r.gain.exponentialRampToValueAtTime(.001,n+.14),a.connect(r),r.connect(e.destination),a.start(n),a.stop(n+.14);let o=e.createOscillator(),c=e.createGain();o.type="sine",o.frequency.setValueAtTime(1174.66,n+.1),c.gain.setValueAtTime(.25,n+.1),c.gain.exponentialRampToValueAtTime(.001,n+.35),o.connect(c),c.connect(e.destination),o.start(n+.1),o.stop(n+.35)}catch{}}function Cn(t,e){if(cn(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function _n(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${I(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${p("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${p("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${p("maximize",17)}
          </button>
        </div>
      </div>
    `:n=`
      <iframe src="${t.mediaUrl}" class="lightbox-main-iframe" title="${I(t.mediaTitle)}"></iframe>
    `,e.innerHTML=`
    <header class="lightbox-header">
      <div class="lightbox-title-box">
        <strong class="lightbox-filename">${I(t.mediaTitle||"Archivo Adjunto")}</strong>
        <span class="lightbox-filetype">${t.mediaType.toUpperCase()}</span>
      </div>
      <div class="lightbox-actions-box">
        ${t.mediaType==="image"?`
          <button type="button" class="lightbox-btn" id="lightbox-zoom-in" title="Acercar (+)">
            ${p("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${p("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${I(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${p("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${p("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let a=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",a),e.addEventListener("click",r=>{(r.target===e||r.target.classList.contains("lightbox-content-body"))&&a()}),t.mediaType==="image"){let r=1,o=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{r=Math.min(3,r+.3),o&&(o.style.transform=`scale(${r})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{r=Math.max(.4,r-.3),o&&(o.style.transform=`scale(${r})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{r=1,o&&(o.style.transform="scale(1)")})}if(t.mediaType==="video"){let r=e.querySelector(".js-theater-video"),o=e.querySelector(".js-theater-play-pause"),c=e.querySelector(".js-theater-progress-fill"),l=e.querySelector(".js-theater-scrub"),d=e.querySelector(".js-theater-time"),g=e.querySelector(".js-theater-speed"),y=e.querySelector(".js-theater-mute"),T=e.querySelector(".js-theater-fullscreen");if(r){let x=C=>{if(isNaN(C)||!isFinite(C))return"0:00";let w=Math.floor(C/60),j=Math.floor(C%60);return`${w}:${j<10?"0":""}${j}`},S=()=>{if(d&&(d.textContent=`${x(r.currentTime)} / ${x(r.duration||0)}`),c&&r.duration){let C=Math.min(100,r.currentTime/r.duration*100);c.style.width=`${C}%`}};r.addEventListener("timeupdate",S),r.addEventListener("loadedmetadata",S);let M=()=>{r.paused?(r.play().catch(()=>{}),o&&(o.innerHTML=p("pause",18))):(r.pause(),o&&(o.innerHTML=p("play",18)))};if(o?.addEventListener("click",M),r.addEventListener("click",M),r.addEventListener("ended",()=>{o&&(o.innerHTML=p("play",18))}),l){let C=w=>{let j=l.getBoundingClientRect(),A=Math.max(0,Math.min(j.width,w.clientX-j.left))/j.width;r.duration&&(r.currentTime=A*r.duration,S())};l.addEventListener("click",C)}let E=[1,1.25,1.5,2],P=0;g?.addEventListener("click",()=>{P=(P+1)%E.length;let C=E[P];r.playbackRate=C,g&&(g.textContent=`${C}x`)}),y?.addEventListener("click",()=>{r.muted=!r.muted,y&&(y.innerHTML=r.muted?p("volumeX",17):p("volume2",17))}),T?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let V=C=>{C.key===" "||C.code==="Space"?(C.preventDefault(),M()):C.key==="ArrowRight"?r.currentTime=Math.min(r.duration||0,r.currentTime+5):C.key==="ArrowLeft"?r.currentTime=Math.max(0,r.currentTime-5):C.key==="m"||C.key==="M"?(r.muted=!r.muted,y&&(y.innerHTML=r.muted?p("volumeX",17):p("volume2",17))):(C.key==="f"||C.key==="F")&&T?.click()};window.addEventListener("keydown",V),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",V)})}}}function In(t,e){t.querySelectorAll(".chat-msg-row").forEach(a=>{let r=0,o=0,c=!1,l=0,d=a.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");d&&(a.addEventListener("touchstart",g=>{g.touches.length===1&&(r=g.touches[0].clientX,o=g.touches[0].clientY,c=!1,l=0,d.style.transition="none")},{passive:!0}),a.addEventListener("touchmove",g=>{if(g.touches.length!==1)return;let y=g.touches[0].clientX-r,T=g.touches[0].clientY-o;if(!c&&Math.abs(y)>10&&Math.abs(y)>Math.abs(T)*1.2&&(c=!0),c){let x=Math.sign(y)*Math.min(80,Math.pow(Math.abs(y),.85)*2.2);l=y,d.style.transform=`translateX(${x}px)`,a.classList.toggle("swipe-active",Math.abs(x)>35)}},{passive:!0}),a.addEventListener("touchend",()=>{if(c&&(d.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",d.style.transform="translateX(0)",a.classList.remove("swipe-active"),Math.abs(l)>55)){let g=Number(a.getAttribute("data-id")||0),y=a.getAttribute("data-sender")||"Mensaje",T=a.getAttribute("data-body")||"",x=a.getAttribute("data-media-type")||"none",S=a.getAttribute("data-media-url")||"";g&&(navigator.vibrate&&navigator.vibrate(35),e({id:g,sender:y,body:T,media_type:x,media_url:S}))}},{passive:!0}))})}function Kt(t){let{messageId:e,body:n,mediaType:a,mediaUrl:r,mediaFilename:o,sub:c,apiFetch:l,refreshInbox:d}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let g=new Set,y="",T=document.createElement("div");T.id="crm-forward-modal-overlay",T.className="system-confirm-overlay";let x="";a==="image"&&r?x=`
      <img src="${r}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${p("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${I(n||"Foto de WhatsApp")}</span>
      </div>
    `:a==="video"?x=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${p("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${p("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${I(n||"Video")}</span>
      </div>
    `:a==="audio"?x=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${p("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:a==="document"?x=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${p("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${I(o||"Archivo adjunto")}</span>
      </div>
    `:x=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${I(n)}
      </div>
    `,T.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${p("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${p("close",15)}
        </button>
      </div>

      <div class="forward-modal-preview">
        ${x}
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
            ${p("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${p("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(T);let S=T.querySelector("#forward-contacts-container"),M=T.querySelector("#forward-search-input"),E=T.querySelector("#btn-confirm-forward"),P=T.querySelector("#forward-confirm-text"),V=T.querySelector("#forward-selected-count"),i=()=>{let j=y.toLowerCase().trim(),L=c.conversations.filter(A=>j?A.contact_name.toLowerCase().includes(j)||A.contact_handle.toLowerCase().includes(j):!0);if(L.length===0){S.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}S.innerHTML=L.map(A=>{let Y=g.has(A.id),F=A.contact_name?A.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${Y?"is-selected":""}" data-conv-id="${A.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${Y?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${F}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${I(A.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${I(A.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${A.channel}
            </span>
          </div>
        `}).join(""),S.querySelectorAll(".forward-contact-item").forEach(A=>{A.addEventListener("click",()=>{let Y=Number(A.getAttribute("data-conv-id"));Y&&(g.has(Y)?g.delete(Y):g.add(Y),C(),i())})})},C=()=>{let j=g.size;V.textContent=`${j} chat${j===1?"":"s"} seleccionado${j===1?"":"s"}`,j===0?(E.disabled=!0,P.textContent="Reenviar"):j===1?(E.disabled=!1,P.textContent="Reenviar a 1 chat"):(E.disabled=!1,P.textContent=`Reenviar a ${j} chats`)};M?.addEventListener("input",()=>{y=M.value,i()});let w=()=>T.remove();T.querySelector("#btn-close-forward-modal")?.addEventListener("click",w),T.querySelector("#btn-cancel-forward")?.addEventListener("click",w),T.addEventListener("click",j=>{j.target===T&&w()}),E.addEventListener("click",async()=>{if(g.size!==0){E.disabled=!0,E.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await l(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(g)})}),_("Mensaje reenviado",`El mensaje fue reenviado a ${g.size} chat(s) con \xE9xito.`,"success"),w(),await d()}catch(j){_("Error al reenviar",j.message||"No se pudo reenviar el mensaje","danger"),E.disabled=!1,C()}}}),i(),setTimeout(()=>M?.focus(),80)}function jn(t){let{sub:e,apiFetch:n,refreshInbox:a}=t;document.getElementById("inbox-new-contact-modal")?.remove();let r=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(y=>y&&y.platform==="whatsapp"):[],o=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||r[0]?.id||"",c=document.createElement("div");c.id="inbox-new-contact-modal",c.className="system-confirm-overlay",c.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${p("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${r.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${r.map(y=>{let T=y.display_name||y.name||y.phone_number||y.id,x=y.phone_number&&y.phone_number!==T?` (${y.phone_number})`:"";return`<option value="${I(y.id)}" ${y.id===o?"selected":""}>${I(T+x)}</option>`}).join("")}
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
            ${p("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(c);let l=y=>{y.key==="Escape"&&(y.stopPropagation(),d())};window.addEventListener("keydown",l);let d=()=>{window.removeEventListener("keydown",l),c.remove()};c.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",d),c.querySelector("#btn-cancel-new-contact")?.addEventListener("click",d),c.addEventListener("click",y=>{y.target===c&&d()}),c.querySelector("#form-new-contact")?.addEventListener("submit",async y=>{y.preventDefault();let T=c.querySelector("#new-contact-name"),x=c.querySelector("#new-contact-phone"),S=c.querySelector("#btn-submit-new-contact"),M=T.value.trim(),E=x.value.trim(),P=c.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!M||!E))try{S.disabled=!0,S.textContent="Iniciando chat...";let V=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:M,contact_handle:E,channel:"whatsapp",...P?{octuvia_account_id:P}:{}})});d(),e.selectedConversationId=V.id,await a(),_("Chat Abierto",`Conversaci\xF3n lista con ${M}.`,"success")}catch(V){S.disabled=!1,S.textContent="Comenzar Chat",_("Error al iniciar chat",V.message,"danger")}}),setTimeout(()=>{c.querySelector("#new-contact-name")?.focus()},50)}var O=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function Ye(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function dn(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=O.audio,a=!n.paused&&!n.ended,r=n.duration||0,o=n.currentTime||0,c=r>0?o/r*100:0;if(O.currentMessageId){let d=document.querySelector(`.chat-msg-row[data-id="${O.currentMessageId}"] .wa-audio-bubble`);if(d){let g=d.querySelector(".js-wa-audio-toggle"),y=d.querySelector(".js-wa-audio-fill"),T=d.querySelector(".js-wa-audio-time"),x=d.querySelector(".js-wa-audio-speed");g&&(g.innerHTML=a?p("pause",16):p("play",16)),y&&(y.style.width=`${c}%`),T&&(T.textContent=a||o>0?Ye(o):Ye(r)),x&&(x.textContent=`${O.playbackRate}x`),a?d.classList.add("playing"):d.classList.remove("playing")}}let l=document.getElementById("nexus-floating-audio-bar");if(l){let g=window.__nexusCurrentSubState?.selectedConversationId!==O.conversationId,y=O.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${O.currentMessageId}"]`):!1;if(!!O.currentSrc&&(g||!y)){l.style.display="flex";let x=l.querySelector(".js-floating-audio-toggle"),S=l.querySelector(".js-floating-audio-sender"),M=l.querySelector(".js-floating-audio-fill"),E=l.querySelector(".js-floating-audio-time"),P=l.querySelector(".js-floating-audio-speed");x&&(x.innerHTML=a?p("pause",18):p("play",18)),S&&(S.innerHTML=`${p("mic",13)} <span>${I(O.senderName||"Nota de voz")}</span>`),M&&(M.style.width=`${c}%`),E&&(E.textContent=`${Ye(o)} / ${Ye(r)}`),P&&(P.textContent=`${O.playbackRate}x`)}else l.style.display="none"}},e=O.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),O.currentSrc=null,O.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function An(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,dn();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${p("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${p("mic",13)} <span>Nota de voz</span>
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
        ${p("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let a=O.audio;a.paused?a.play().catch(()=>{}):a.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let a=e?.querySelector(".js-floating-audio-track");if(!a)return;let r=a.getBoundingClientRect(),o=n.clientX-r.left,c=Math.max(0,Math.min(1,o/r.width));O.audio.duration&&(O.audio.currentTime=c*O.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),O.playbackRate===1?O.playbackRate=1.5:O.playbackRate===1.5?O.playbackRate=2:O.playbackRate=1,O.audio.playbackRate=O.playbackRate;let a=e?.querySelector(".js-floating-audio-speed");a&&(a.textContent=`${O.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),O.audio.pause(),O.currentSrc=null,O.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let a=window.__nexusCurrentSubState,r=window.__nexusCurrentRerender;O.conversationId&&a&&r&&a.selectedConversationId!==O.conversationId&&(a.selectedConversationId=O.conversationId,r())}))}function qn(t=document,e){dn(),t.querySelectorAll(".wa-audio-bubble").forEach(a=>{let r=a.closest(".chat-msg-row"),o=r?Number(r.getAttribute("data-id")):0,c=r?.getAttribute("data-sender")||"Nota de voz",l=a.getAttribute("data-audio-src")||r?.getAttribute("data-media-url")||"",d=a.querySelector(".js-wa-audio-toggle"),g=a.querySelector(".js-wa-audio-fill"),y=a.querySelector(".js-wa-audio-track"),T=a.querySelector(".js-wa-audio-time"),x=a.querySelector(".js-wa-audio-speed");if(!(!d||!l)){if(O.currentMessageId===o&&O.currentSrc===l){let S=O.audio,M=!S.paused&&!S.ended;d.innerHTML=M?p("pause",16):p("play",16),M&&a.classList.add("playing");let E=S.duration||0,P=S.currentTime||0,V=E>0?P/E*100:0;g&&(g.style.width=`${V}%`),T&&(T.textContent=M||P>0?Ye(P):Ye(E)),x&&(x.textContent=`${O.playbackRate}x`)}d.addEventListener("click",S=>{S.stopPropagation();let M=O.audio;O.currentSrc===l?M.paused?M.play().catch(()=>{}):M.pause():(M.pause(),O.currentSrc=l,O.currentMessageId=o,O.conversationId=e?.selectedConversationId||null,O.senderName=c,M.src=l,M.playbackRate=O.playbackRate,M.play().catch(()=>{}))}),y?.addEventListener("click",S=>{S.stopPropagation();let M=O.audio;O.currentSrc!==l&&(M.pause(),O.currentSrc=l,O.currentMessageId=o,O.conversationId=e?.selectedConversationId||null,O.senderName=c,M.src=l,M.playbackRate=O.playbackRate);let E=y.getBoundingClientRect(),P=S.clientX-E.left,V=Math.max(0,Math.min(1,P/E.width));M.duration&&(M.currentTime=V*M.duration),M.paused&&M.play().catch(()=>{})}),x?.addEventListener("click",S=>{S.stopPropagation(),O.playbackRate===1?O.playbackRate=1.5:O.playbackRate===1.5?O.playbackRate=2:O.playbackRate=1,O.audio.playbackRate=O.playbackRate,x.textContent=`${O.playbackRate}x`})}})}function Hn(t){let{messageId:e,currentBody:n,apiFetch:a,refreshInbox:r}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let o=document.createElement("div");o.id="inbox-edit-msg-modal",o.className="system-confirm-overlay",o.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${p("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${p("close",15)}
        </button>
      </div>

      <form id="form-edit-message" style="display:flex;flex-direction:column;gap:0.95rem;">
        <div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
          <label class="form-label" for="edit-message-text" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Contenido del Mensaje</label>
          <textarea id="edit-message-text" class="form-control" rows="4" style="resize:vertical;font-size:0.92rem;line-height:1.45;" required>${I(n)}</textarea>
          <span class="form-hint" style="font-size:0.75rem;color:var(--text-muted);">Al guardar, el mensaje mostrar\xE1 el distintivo "(editado)" junto a la hora.</span>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-edit">Cancelar</button>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-submit-edit">
            ${p("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(o);let c=o.querySelector("#edit-message-text");setTimeout(()=>{c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))},60);let l=()=>o.remove();o.querySelector("#btn-close-edit-modal")?.addEventListener("click",l),o.querySelector("#btn-cancel-edit")?.addEventListener("click",l),o.addEventListener("click",g=>{g.target===o&&l()}),o.querySelector("#form-edit-message")?.addEventListener("submit",async g=>{g.preventDefault();let y=c.value.trim();if(!y)return;let T=o.querySelector("#btn-submit-edit");T.disabled=!0,T.textContent="Guardando...";try{await a(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:y})}),l(),await r(),_("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(x){T.disabled=!1,T.textContent="Guardar Cambios",_("Error al editar",x.message||"No se pudo editar el mensaje","danger")}})}function Bn(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${I(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let a=Math.max(0,Math.min(100,Math.round(n))),r=document.getElementById("upload-progress-fill"),o=document.getElementById("upload-progress-pct");r&&(r.style.width=`${a}%`),o&&(o.textContent=`${a}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function zn(t,e,n){return new Promise((a,r)=>{let o=new XMLHttpRequest;o.open("POST",t),o.withCredentials=!0,o.setRequestHeader("Content-Type","application/json");try{let c=localStorage.getItem("turbonetwork_session"),l=c?JSON.parse(c)?.token:"";l&&o.setRequestHeader("Authorization",`Bearer ${l}`);let d=localStorage.getItem("turbonetwork_active_tenant")||"";d&&o.setRequestHeader("x-tenant-id",d)}catch{}o.upload.onprogress=c=>{c.lengthComputable&&n(c.loaded/c.total*100)},o.onload=()=>{let c={};try{c=o.responseText?JSON.parse(o.responseText):{}}catch{c={error:o.responseText||"Error de respuesta del servidor"}}o.status>=200&&o.status<300?a(c):r(new Error(c.error||c.message||`Error HTTP ${o.status}`))},o.onerror=()=>r(new Error("Error de red al subir el archivo.")),o.send(JSON.stringify(e))})}var xe=null,Zt=!1,en=new WeakMap,Mt=!1,We="",Fe=null,Re=0,tn=null;function Pn(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.value=660,a.gain.setValueAtTime(1e-4,e.currentTime),a.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),a.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(a),a.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function un(){document.getElementById("wa-conn-banner")?.remove()}function Rn(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${p("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${p("close",14)}</button>
  `}function nn(t){if(!t)return;if(t==="connected"){Fe!==null&&(window.clearTimeout(Fe),Fe=null);let a=Mt&&We!==""&&We!=="connected";Mt=!0,We=t,un(),a&&_("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=We==="connected"||Mt;if(We=t,!e)return;Rn(t),Fe!==null&&window.clearTimeout(Fe);let n=t==="awaiting_scan"||t==="disconnected";Fe=window.setTimeout(()=>{if(Fe=null,We!=="connected"){Pn();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function _t(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(Re=0);let a=n>=260||Re>0;t.style.display=a?"inline-flex":"none";let r=t.querySelector(".chat-jump-bottom-count");r&&(r.textContent=Re>0?String(Re):"",r.style.display=Re>0?"inline-flex":"none")}function On(){Zt||(Zt=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&xe){t.stopPropagation();let l=n.getAttribute("data-id");if(!l)return;n.disabled=!0;try{await xe.apiFetch(`/api/inbox/messages/${l}/retry`,{method:"POST"}),await xe.refreshInbox()}catch(d){n.disabled=!1,_("No se pudo reintentar",d.message,"danger")}return}let a=e.closest(".js-retry-media");if(a){t.stopPropagation();let l=a.closest(".wa-media-failed"),d=l?en.get(l):void 0;if(l&&d){let g=`r=${Date.now()}`;l.innerHTML=d.replace(/(src=")([^"]+)(")/g,(y,T,x,S)=>`${T}${x}${x.includes("?")?"&":"?"}${g}${S}`),l.classList.remove("wa-media-failed"),l.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&xe){t.stopPropagation(),xe.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){un();return}let r=e.closest(".js-react-msg");if(r){t.stopPropagation();let l=document.getElementById("msg-reaction-popover"),d=l?.getAttribute("data-for");l?.remove();let g=r.getAttribute("data-id")||"";if(d===g)return;let y=document.createElement("div");y.id="msg-reaction-popover",y.className="msg-reaction-popover",y.setAttribute("data-for",g),y.setAttribute("role","menu"),y.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(S=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${S}" aria-label="Reaccionar con ${S}">${S}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${p("close",13)}</button>`,document.body.appendChild(y);let T=r.getBoundingClientRect(),x=y.offsetWidth||260;y.style.top=`${Math.max(8,T.top-48)}px`,y.style.left=`${Math.min(window.innerWidth-x-8,Math.max(8,T.left-x/2))}px`;return}let o=e.closest(".js-pick-reaction");if(o&&xe){t.stopPropagation();let l=document.getElementById("msg-reaction-popover"),d=l?.getAttribute("data-for"),g=o.getAttribute("data-emoji")||"";if(l?.remove(),!d)return;try{await xe.apiFetch(`/api/inbox/messages/${d}/reaction`,{method:"POST",body:JSON.stringify({emoji:g})}),await xe.refreshInbox()}catch(y){_("No se pudo reaccionar",y.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let c=e.closest(".js-load-older");if(c&&xe){t.stopPropagation();let l=document.getElementById("chat-messages-scroller"),d=l?.scrollHeight??0,g=l?.scrollTop??0;c.disabled=!0,xe.sub.messageLimit=(xe.sub.messageLimit||250)+250;try{await xe.refreshInbox();let y=document.getElementById("chat-messages-scroller");y&&(y.scrollTop=y.scrollHeight-d+g)}catch(y){_("No se pudieron cargar mensajes anteriores",y.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let l=document.getElementById("chat-messages-scroller");l&&l.scrollTo({top:l.scrollHeight,behavior:"smooth"}),Re=0,_t()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(en.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=Ct(!0))},!0))}function pn(t){let{sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:r,rerender:o}=t;if(xe={sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:r},On(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let s=String(e.connections.wa_qr_status);s!==We&&nn(s)}tn!==e.selectedConversationId&&(Re=0,tn=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",_t,{passive:!0}),window.setTimeout(_t,60);let l=[],d=-1,g=document.getElementById("chat-search-input"),y=document.getElementById("chat-search-count"),T=s=>{l.forEach(m=>m.classList.remove("chat-search-current"));let u=l[d];u&&(u.classList.add("chat-search-current"),s&&u.scrollIntoView({block:"center",behavior:"smooth"})),y&&(y.textContent=l.length>0?`${d+1} de ${l.length}`:g?.value.trim()?"Sin resultados":"")},x=s=>{document.querySelectorAll(".chat-search-hit").forEach(m=>m.classList.remove("chat-search-hit","chat-search-current")),l=[];let u=(e.messageSearch?.query||"").trim().toLowerCase();u&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(m=>{(m.textContent||"").toLowerCase().includes(u)&&(m.classList.add("chat-search-hit"),l.push(m))}),d=l.length>0?l.length-1:-1,T(s)},S=s=>{l.length!==0&&(d=(d+s+l.length)%l.length,T(!0))},M=document.getElementById("btn-toggle-conv-bot-mode");if(M){let s=Number(M.dataset.convId||0),u=s>0?ze.get(s):void 0;Tt(u||"bot"),s>0&&n(`/api/bot/conversations/${s}/state`).then(m=>{let f=m?.state?.mode||"bot";ze.set(s,f),Tt(f)}).catch(()=>{}),M.addEventListener("click",async()=>{if(!s)return;let f=(M.dataset.mode||"bot")==="bot"?"human":"bot";try{let h=(await n(`/api/bot/conversations/${s}/mode`,{method:"PUT",body:JSON.stringify({mode:f})}))?.state?.mode||f;ze.set(s,h),Tt(h),_(h==="human"?"Atenci\xF3n Humana":"Bot Activo",h==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(v){_("Error",v.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Rt(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{pt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{pt()}),Vt(),Jt(()=>{e.mobileView="list",o()}),Gt(()=>{e.sideDrawerTab=null,o()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let s=e.conversations.find(m=>m.id===e.activeConversationId);if(!s)return;let u=s.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${s.id}/status`,{method:"PATCH",body:JSON.stringify({status:u})}),s.conversation_status=u,_(u==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),o()}catch(m){_("Error",m.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let s=e.conversations.find(u=>u.id===e.activeConversationId);s&&Dt(s,async()=>{await a()})});let E=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let s=e.conversations.find(m=>m.id===e.activeConversationId);if(!s?.octuvia_conversation_id)return;let u=Date.now();u-E<8e3||(E=u,n(`/api/inbox/conversations/${s.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let s=!e.messageSearch?.open;e.messageSearch={open:s,query:s&&e.messageSearch?.query||""},o(),s&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},o()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>S(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>S(-1));let P=null;g?.addEventListener("input",()=>{e.messageSearch={open:!0,query:g.value},P!==null&&window.clearTimeout(P),P=window.setTimeout(()=>x(!0),180)}),g?.addEventListener("keydown",s=>{s.key==="Enter"?(s.preventDefault(),S(s.shiftKey?-1:1)):s.key==="Escape"&&(e.messageSearch={open:!1,query:""},o())}),e.messageSearch?.open&&e.messageSearch.query&&x(!1),vt(),Mn(),An({sub:e,rerender:o}),qn(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Qe.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(s=>{s.addEventListener("click",()=>{e.selectedConversationId=null,o()})});let V=s=>{let u=document.getElementById("chat-composer-input"),m=document.getElementById("slash-command-popover");if(m&&(m.style.display="none"),s.media_type&&s.media_type!=="none"&&s.media_url){e.pendingAttachment={media_type:s.media_type,media_url:s.media_url,media_filename:s.media_filename||`${s.shortcut}`,media_mimetype:s.media_mimetype||"application/octet-stream"},o();let f=document.getElementById("chat-composer-input");f&&(f.value=s.body,f.focus())}else u&&(u.value=s.body,u.focus())},i=0,C=!1,w=null,j=async(s=!1)=>{if(C)return;if(!document.querySelector(".inbox-workspace-100vh")){vt();return}C=!0;let u=document.activeElement,m=u&&(u.id==="inbox-search-input"||u.id==="chat-composer-input"||u.id==="new-conv-note-input");try{let f=!1;try{let Z=await n("/api/inbox/sync-status"),W=!!e.waSync?.active;if(e.waSync=Z,Z.active){if(!document.getElementById("wa-sync-banner"))o();else{let{pct:Le,detail:Ce,title:fe}=on(Z),$e=document.getElementById("wa-sync-title"),Te=document.getElementById("wa-sync-detail"),Be=document.getElementById("wa-sync-bar-fill");$e&&($e.textContent=fe),Te&&(Te.textContent=Ce),Be&&(Be.style.width=`${Le}%`)}if(!s&&Date.now()-i<2e3)return}else if(W){f=!0;let oe=document.getElementById("wa-sync-banner");oe&&oe.remove()}}catch{}i=Date.now();let v=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",h=await n(v);if(Xe===0)Xe=h.messages.reduce((Z,W)=>Math.max(Z,W.id),0);else{let Z=h.messages.filter(W=>W.id>Xe&&W.sender_type==="contact");if(Z.length>0){let W=Z[Z.length-1];Xe=h.messages.reduce((oe,Le)=>Math.max(oe,Le.id),0),Cn(W.sender_name,W.body),_(`Mensaje de ${W.sender_name}`,W.body||"Nuevo archivo o nota de voz recibido.","info")}else Xe=Math.max(Xe,h.messages.reduce((W,oe)=>Math.max(W,oe.id),0))}let B=h.messages.length!==e.messages.length,Q=(h.messages[h.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),X=h.messages.some(Z=>{let W=e.messages.find(oe=>oe.id===Z.id);return W&&(W.delivery_status!==Z.delivery_status||JSON.stringify(W.reactions_json||[])!==JSON.stringify(Z.reactions_json||[]))}),ue=h.conversations.some(Z=>{let W=e.conversations.find(oe=>oe.id===Z.id);return W&&W.unread_count!==Z.unread_count});if(B||Q||X||ue||f||h.conversations.length!==e.conversations.length){let Z=document.activeElement?.id==="chat-composer-input",W=document.getElementById("chat-composer-input")?.value||"",oe=document.getElementById("chat-composer-input")?.selectionStart??W.length,Le=document.getElementById("chat-composer-input")?.selectionEnd??W.length,fe=document.querySelector(".inbox-conversations-list")?.scrollTop??0,$e=document.getElementById("chat-messages-scroller"),Te=$e?.scrollTop??0,Be=$e?$e.scrollHeight-$e.scrollTop-$e.clientHeight<90:!0,rt=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Se=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",ht=document.activeElement?.id==="chat-search-input",qt=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Be&&e.selectedConversationId){let we=new Set(e.messages.map(De=>De.id));Re+=h.messages.filter(De=>!we.has(De.id)&&De.sender_type==="contact").length}e.conversations=h.conversations,e.messages=h.messages,e.selectedConversationId&&Qe.set(e.selectedConversationId,h.messages),e.connections=h.connections,e.quickReplies=h.quickReplies||e.quickReplies,e.tags=h.tags||e.tags,e.notes=h.notes||e.notes,o();let Ht=document.querySelector(".inbox-conversations-list");Ht&&fe>0&&(Ht.scrollTop=fe);let lt=document.getElementById("chat-messages-scroller");if(lt&&(Be?lt.scrollTop=lt.scrollHeight:lt.scrollTop=Te),rt){let we=document.getElementById("inbox-pc-dropdown-menu");we&&(we.style.display="flex")}if(ht){let we=document.getElementById("chat-search-input");if(we){we.focus();try{we.setSelectionRange(we.value.length,we.value.length)}catch{}}}if(Se){let we=document.getElementById("chat-emoji-picker-popover"),De=document.getElementById("btn-toggle-emoji-picker");if(we){we.style.display="flex",De&&De.setAttribute("aria-expanded","true");let Bt=we.querySelector(`.chat-emoji-tab[data-emoji-cat="${qt}"]`);Bt&&qt!=="freq"&&Bt.click()}}let ct=document.getElementById("chat-composer-input");if(ct&&(W&&(ct.value=W),Z||m)){ct.focus();try{ct.setSelectionRange(oe,Le)}catch{}}}}catch{}finally{C=!1}};if(typeof EventSource<"u")try{ot=new EventSource("/api/inbox/events"),ot.addEventListener("inbox",s=>{try{let u=s.data?JSON.parse(s.data):null;if(u?.type==="connection_status"){nn(String(u.status||""));let m=document.getElementById("inbox-wa-live-pill"),f=document.getElementById("inbox-wa-live-label");if(m&&f){let v=u.status==="connected"?"#10b981":"#f59e0b";m.style.setProperty("--tag-color",v),f.textContent=u.status==="connected"?"WhatsApp en vivo":u.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}w!==null&&window.clearTimeout(w),w=window.setTimeout(()=>{j(!0)},120)})}catch{}bt=window.setInterval(()=>{j(!1)},2500);let L=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",s=>{s.stopPropagation(),L&&(L.style.display=L.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{L&&(L.style.display="none")});let A=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{A&&(A.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{A&&(A.style.display="none")}),A?.addEventListener("click",s=>{s.target===A&&(A.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(s=>{s.addEventListener("click",async()=>{L&&(L.style.display="none"),A&&(A.style.display="none");try{let u=await n("/api/inbox/sync-whatsapp",{method:"POST"});await a(),_(u.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",u.message||`${u.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,u.synced?"success":"info")}catch(u){_("Error al sincronizar WhatsApp",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(s=>{s.addEventListener("click",async()=>{L&&(L.style.display="none"),A&&(A.style.display="none");try{let u=await n("/api/inbox/sync-instagram",{method:"POST"});await a(),_(u.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",u.message||(u.synced?`Se sincronizaron ${u.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),u.synced?"success":"info")}catch(u){_("Error al sincronizar Instagram",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(s=>{s.addEventListener("click",async()=>{L&&(L.style.display="none"),A&&(A.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await a(),_("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(u){_("Error al sincronizar redes",u.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(s=>{s.addEventListener("click",async()=>{L&&(L.style.display="none"),A&&(A.style.display="none");try{let u=await n("/api/inbox/sync-facebook",{method:"POST"});await a(),_("Facebook Sincronizado",`Se descargaron ${u.syncedConversations} chats y ${u.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(u){_("Error al sincronizar Facebook",u.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(s=>{s.addEventListener("click",()=>{r()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(s=>{s.addEventListener("click",()=>{L&&(L.style.display="none"),A&&(A.style.display="none"),Je({sub:e,apiFetch:n,refreshInbox:a,onSelect:V})})}),document.querySelectorAll(".js-opt-tags").forEach(s=>{s.addEventListener("click",()=>{L&&(L.style.display="none"),A&&(A.style.display="none"),at({sub:e,apiFetch:n,refreshInbox:a})})});let Y=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await dt({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&r();return}let u=document.getElementById("global-form-dialog");if(!u)return;u.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${p("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${p("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${p("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let m=()=>u.close();u.querySelector("#close-broadcast-modal")?.addEventListener("click",m),u.querySelector("#cancel-broadcast-modal")?.addEventListener("click",m),u.querySelector("#broadcast-modal-form")?.addEventListener("submit",async f=>{f.preventDefault();let v=u.querySelector("#broadcast-message-text").value.trim();try{let h=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:v})});m(),await a(),_("Difusi\xF3n enviada",`Mensaje masivo enviado a ${h.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(h){_("Error en difusi\xF3n masiva",h.message,"danger")}}),u.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(s=>{s.addEventListener("click",async()=>{L&&(L.style.display="none"),A&&(A.style.display="none"),await Y()})}),document.querySelectorAll(".js-filter-channel").forEach(s=>{s.addEventListener("click",()=>{let u=s.getAttribute("data-channel")||"all";e.channelFilter=u,u!=="whatsapp"&&u!=="all"&&(e.accountFilter=""),o()})}),document.querySelectorAll(".js-filter-account").forEach(s=>{s.addEventListener("click",()=>{e.accountFilter=s.getAttribute("data-account-id")||"",o()})}),document.querySelectorAll(".js-filter-tag").forEach(s=>{s.addEventListener("click",()=>{let u=s.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===u?"":u,o()})});let F=document.getElementById("inbox-search-input");F?.addEventListener("input",()=>{e.searchQuery=F.value,o();let s=document.getElementById("inbox-search-input");s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))}),document.querySelectorAll(".js-select-conv").forEach(s=>{s.addEventListener("click",()=>{let u=Number(s.getAttribute("data-conv-id"));if(e.selectedConversationId===u)return;e.selectedConversationId=u,e.messageLimit=250,e.messageSearch={open:!1,query:""};let m=e.conversations.find(f=>f.id===u);m&&(m.unread_count=0),Qe.has(u)?(e.messages=Qe.get(u),o()):(e.messages=[],o()),n(`/api/inbox/conversations/${u}/messages?limit=250`).then(f=>{let v=Qe.get(u)?.length??-1;Qe.set(u,f),e.selectedConversationId===u&&(f.length!==v||e.messages.length!==f.length)&&(e.messages=f,o())}).catch(()=>{}),n(`/api/inbox/conversations/${u}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="notes"?"none":"notes",o()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="tags"?"none":"tags",o()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{e.sideDrawerTab=e.sideDrawerTab==="customer"?"none":"customer",an(!0).then(()=>o())}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",o()});let pe=s=>{s&&s.addEventListener("click",()=>{let u=Number(s.dataset.customerId||0);u&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(u)})};pe(document.getElementById("btn-chat-open-customer-360")),pe(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let s=e.conversations.find(u=>u.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:s?.contact_name||"",phone:s?.contact_phone||s?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{at({sub:e,apiFetch:n,refreshInbox:a})});let ne=e.conversations.find(s=>s.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(s=>{s.addEventListener("click",async()=>{if(!ne)return;let u=s.getAttribute("data-tag-name")||"";if(!u)return;let m=Pe(ne.tags_json),v=m.some(h=>h.toLowerCase()===u.toLowerCase())?m.filter(h=>h.toLowerCase()!==u.toLowerCase()):[...m,u];try{await n(`/api/inbox/conversations/${ne.id}/tags`,{method:"PUT",body:JSON.stringify({tags:v,assigned_user_id:ne.assigned_user_id})}),await a()}catch(h){_("Error actualizando etiquetas",h.message,"danger")}})});let ye=document.getElementById("conv-assigned-user-select");ye?.addEventListener("change",async()=>{if(!ne)return;let s=ye.value?Number(ye.value):null;try{await n(`/api/inbox/conversations/${ne.id}/tags`,{method:"PUT",body:JSON.stringify({tags:Pe(ne.tags_json),assigned_user_id:s})}),await a(),_("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(u){_("Error asignando usuario",u.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(s=>{s.addEventListener("click",()=>{let u=Number(s.getAttribute("data-user-id")),m=e.users.find(B=>B.id===u);if(!m)return;let f=document.getElementById("global-form-dialog");if(!f)return;let v=Pe(m.tags_json),h=()=>{f.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${m.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${p("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(B=>{let Q=v.some(X=>X.toLowerCase()===B.name.toLowerCase());return Ve(B.name,e.tags,`interactive ${Q?"active-filter":""} js-pick-user-tag`,`data-tag-name="${B.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${p("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,f.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>f.close()),f.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>f.close()),f.querySelectorAll(".js-pick-user-tag").forEach(B=>{B.addEventListener("click",()=>{let Q=B.getAttribute("data-tag-name")||"";v=v.some(ue=>ue.toLowerCase()===Q.toLowerCase())?v.filter(ue=>ue.toLowerCase()!==Q.toLowerCase()):[...v,Q],h()})}),f.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${m.id}/tags`,{method:"PUT",body:JSON.stringify({tags:v})}),f.close(),await a(),_("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${m.full_name}.`,"success")}catch(B){_("Error guardando etiquetas",B.message,"danger")}})};h(),f.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async s=>{if(s.preventDefault(),!ne)return;let u=document.getElementById("new-conv-note-input");if(!(!u||!u.value.trim()))try{await n(`/api/inbox/conversations/${ne.id}/notes`,{method:"POST",body:JSON.stringify({content:u.value.trim()})}),u.value="",await a(),_("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(m){_("Error guardando nota",m.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(s=>{s.addEventListener("click",async()=>{let u=Number(s.getAttribute("data-note-id")),m=e.notes.find(v=>v.id===u);if(!m)return;let f=document.getElementById("global-form-dialog");f&&(f.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${m.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,f.querySelector("#cancel-edit-note")?.addEventListener("click",()=>f.close()),f.querySelector("#edit-note-modal-form")?.addEventListener("submit",async v=>{v.preventDefault();let h=f.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${m.id}`,{method:"PUT",body:JSON.stringify({content:h})}),f.close(),await a()}),f.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(s=>{s.addEventListener("click",async()=>{let u=Number(s.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${u}`,{method:"DELETE"}),await a()}catch(m){_("Error eliminando nota",m.message,"danger")}})});let G=document.getElementById("chat-composer-input"),Oe=document.getElementById("chat-composer-form"),ae=document.getElementById("slash-command-popover"),U=document.getElementById("slash-command-list"),b=document.getElementById("chat-direct-file-input"),he=document.getElementById("chat-emoji-picker-popover"),Ee=document.getElementById("chat-emoji-grid"),me=document.getElementById("chat-sticker-panel"),ve=document.getElementById("chat-sticker-file-input"),_e=document.getElementById("btn-toggle-emoji-picker"),He={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},ke=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Ke=(s,u,m)=>{let f=document.createElement("canvas");f.width=512,f.height=512;let v=f.getContext("2d");return v?(v.clearRect(0,0,512,512),v.save(),v.beginPath(),v.roundRect(36,36,440,440,96),v.fillStyle=m,v.fill(),v.lineWidth=18,v.strokeStyle="#ffffff",v.stroke(),v.restore(),v.textAlign="center",v.textBaseline="middle",v.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',v.fillText(s,256,215),v.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',v.fillStyle="#ffffff",v.fillText(u,256,395),f.toDataURL("image/webp",.92)):""},ee=s=>new Promise((u,m)=>{if(s.type==="image/webp"&&s.size<=512*1024){let h=new FileReader;h.onload=()=>u(String(h.result||"")),h.onerror=()=>m(new Error("No se pudo leer el archivo WebP.")),h.readAsDataURL(s);return}let f=URL.createObjectURL(s),v=new Image;v.onload=()=>{try{let h=document.createElement("canvas");h.width=512,h.height=512;let B=h.getContext("2d");if(!B){URL.revokeObjectURL(f),m(new Error("Canvas no disponible."));return}B.clearRect(0,0,512,512);let Q=Math.min(480/v.width,480/v.height),X=Math.round(v.width*Q),ue=Math.round(v.height*Q),Z=Math.round((512-X)/2),W=Math.round((512-ue)/2);B.drawImage(v,Z,W,X,ue);let oe=h.toDataURL("image/webp",.92);URL.revokeObjectURL(f),u(oe)}catch(h){URL.revokeObjectURL(f),m(h)}},v.onerror=()=>{URL.revokeObjectURL(f),m(new Error("Imagen no v\xE1lida para sticker."))},v.src=f}),te=async(s,u="sticker.webp")=>{let m=e.conversations.find(X=>X.id===e.selectedConversationId);if(!m||!s)return;he&&(he.style.display="none",_e?.setAttribute("aria-expanded","false"));let f=e.replyingTo?.id||null,v=e.replyingTo?.sender||"",h=e.replyingTo?.body||"",B=e.replyingTo?.media_url||"",Q=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let X=await n(`/api/inbox/conversations/${m.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:s,media_filename:u,media_mimetype:"image/webp",reply_to_id:f,reply_to_sender:v,reply_to_body:h,reply_to_media_url:B,reply_to_media_type:Q})});if(X?.message?.id&&(e.lastSentMessageId=X.message.id),await a(),e.lastSentMessageId){let ue=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ue&&ue.scrollIntoView({behavior:"smooth",block:"end"})}}catch(X){_("Error al enviar sticker",X.message,"danger")}},Ie=null,Ge=async()=>{if(!Ee||!me)return;if(Ee.style.display="none",me.style.display="flex",!Ie)try{Ie=(await n("/api/inbox/stickers")).stickers||[]}catch{Ie=[]}let s=Ie.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Ie.map(m=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${I(m.media_url)}" data-sticker-name="${I(m.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${I(m.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",u=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${ke.map(m=>{let f=Ke(m.emoji,m.label,m.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${f}" data-sticker-name="sticker_${m.id}.webp" title="Enviar sticker ${I(m.label)}">
              <img src="${f}" alt="${I(m.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;me.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${p("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${s}
        ${u}
      </div>
    `,me.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",m=>{m.stopPropagation(),ve?.click()}),me.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(m=>{m.addEventListener("click",f=>{f.stopPropagation();let v=m.getAttribute("data-sticker-url")||"",h=m.getAttribute("data-sticker-name")||"sticker.webp";te(v,h)})})},ge=s=>{if(s==="stickers"){Ge();return}if(!Ee)return;me&&(me.style.display="none"),Ee.style.display="grid";let u=He[s]||He.freq;Ee.innerHTML=u.map(m=>`<button type="button" class="chat-emoji-item" data-emoji="${m}">${m}</button>`).join(""),Ee.querySelectorAll(".chat-emoji-item").forEach(m=>{m.addEventListener("click",f=>{f.stopPropagation();let v=m.getAttribute("data-emoji")||"",h=document.getElementById("chat-composer-input");if(!h||!v)return;let B=h.selectionStart??h.value.length,Q=h.selectionEnd??h.value.length;h.value=h.value.slice(0,B)+v+h.value.slice(Q);let X=B+v.length;h.focus();try{h.setSelectionRange(X,X)}catch{}h.dispatchEvent(new Event("input",{bubbles:!0}))})})};if(ve&&ve.addEventListener("change",async()=>{let s=ve.files?.[0];if(ve.value="",!!s)try{let u=await ee(s);Ie=null,await te(u,`sticker_${Date.now()}.webp`)}catch(u){_("Error al crear sticker",u.message,"danger")}}),he&&_e){ge("freq"),_e.addEventListener("click",u=>{u.stopPropagation();let m=he.style.display==="flex";he.style.display=m?"none":"flex",_e.setAttribute("aria-expanded",m?"false":"true")}),he.addEventListener("click",u=>{u.stopPropagation()}),he.querySelectorAll(".chat-emoji-tab").forEach(u=>{u.addEventListener("click",m=>{m.stopPropagation();let f=u.getAttribute("data-emoji-cat")||"freq";he.querySelectorAll(".chat-emoji-tab").forEach(v=>{v.classList.remove("active"),v.setAttribute("aria-selected","false")}),u.classList.add("active"),u.setAttribute("aria-selected","true"),ge(f)})});let s=window;s.__turboEmojiDocListenersBound||(s.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let u=document.getElementById("chat-emoji-picker-popover"),m=document.getElementById("btn-toggle-emoji-picker");u&&u.style.display==="flex"&&(u.style.display="none",m?.setAttribute("aria-expanded","false"))}),document.addEventListener("keydown",u=>{if(u.key==="Escape"){let m=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");m&&m.style.display==="flex"&&(m.style.display="none",f?.setAttribute("aria-expanded","false"),f?.focus())}}))}document.getElementById("btn-attach-media-file")?.addEventListener("click",()=>{b?.click()}),b?.addEventListener("change",async()=>{let s=b.files?.[0];if(s){if(s.type.startsWith("image/")){let u=e.conversations.find(m=>m.id===e.selectedConversationId);xt({imageFile:s,onSend:async m=>{if(!u)return;let f=e.replyingTo?.id||null,v=e.replyingTo?.sender||"",h=e.replyingTo?.body||"",B=e.replyingTo?.media_url||"",Q=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let X=await n(`/api/inbox/conversations/${u.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:m.caption||"",sender:"agent",media_type:"image",media_url:m.dataUrl,media_filename:m.filename,media_mimetype:"image/jpeg",reply_to_id:f,reply_to_sender:v,reply_to_body:h,reply_to_media_url:B,reply_to_media_type:Q})});if(X?.message?.id&&(e.lastSentMessageId=X.message.id),await a(),e.lastSentMessageId){let ue=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ue&&(ue.scrollIntoView({behavior:"smooth",block:"end"}),ue.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ue.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===X?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(X){_("Error enviando imagen",X.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}}),b.value="";return}try{let u=await gt(s);e.pendingAttachment={media_type:Yt(s.type),media_url:u,media_filename:s.name,media_mimetype:s.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(u){_("Error adjuntando archivo",u.message,"danger")}}}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,o()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{Je({sub:e,apiFetch:n,refreshInbox:a,onSelect:V})});let be=0,le=()=>{if(!G||!ae||!U)return;let u=G.value.trim();if(!u.startsWith("/")){ae.style.display="none";return}let m=u.slice(1).trim().toLowerCase(),f=e.quickReplies.filter(v=>v.shortcut.toLowerCase().includes(m)||v.title.toLowerCase().includes(m)||v.body.toLowerCase().includes(m));if(f.length===0){U.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${m}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${p("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,U.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{Je({sub:e,apiFetch:n,refreshInbox:a,onSelect:V})}),ae.style.display="flex";return}be=0,U.innerHTML=f.map((v,h)=>`
        <button type="button" class="slash-command-item ${h===0?"active":""} js-pick-slash-qr" data-qr-id="${v.id}" data-index="${h}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${v.shortcut}</span>
              <strong style="font-size:0.82rem;">${v.title}</strong>
              ${v.media_type&&v.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${p(It(v.media_type),10)}
                      <span>${nt(v.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${v.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),ae.style.display="flex",U.querySelectorAll(".js-pick-slash-qr").forEach(v=>{v.addEventListener("click",h=>{h.stopPropagation();let B=Number(v.getAttribute("data-qr-id")),Q=e.quickReplies.find(X=>X.id===B);Q&&V(Q)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",s=>{if(s.stopPropagation(),!!G){if(ae&&ae.style.display==="flex"){ae.style.display="none";return}G.value.trim().startsWith("/")||(G.value="/"),G.focus(),le()}});let Ze=()=>{let s=document.getElementById("btn-chat-action"),u=s?.querySelector(".chat-action-icon-send"),m=s?.querySelector(".chat-action-icon-mic"),f=!!G?.value.trim(),v=!!e.pendingAttachment;s&&u&&m&&(f||v?(s.classList.remove("is-mic"),s.classList.add("is-send"),s.title="Enviar mensaje",u.style.display="inline-flex",m.style.display="none"):(s.classList.remove("is-send"),s.classList.add("is-mic"),s.title="Grabar nota de voz",u.style.display="none",m.style.display="inline-flex"))},Me=null,Ne=[],je=!1,Ae=null,qe=0,st=async()=>{let s=document.getElementById("btn-chat-action");if(s){if(je){Me&&Me.state!=="inactive"&&Me.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){_("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let u=await navigator.mediaDevices.getUserMedia({audio:!0});Me=new MediaRecorder(u),Ne=[],qe=0,je=!0,s.classList.add("is-recording"),s.title="Detener y enviar nota de voz";let m=document.createElement("div");m.id="live-recording-indicator",m.className="live-voice-recording-bar",m.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${p("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(m),Ae=window.setInterval(()=>{qe++;let v=Math.floor(qe/60),h=qe%60,B=document.getElementById("recording-timer-text");B&&(B.textContent=`${v}:${h<10?"0":""}${h}`)},1e3),m.querySelector("#btn-cancel-recording")?.addEventListener("click",v=>{v.stopPropagation(),et(!0),u.getTracks().forEach(h=>h.stop())}),Me.ondataavailable=v=>{v.data.size>0&&Ne.push(v.data)},Me.onstop=async()=>{if(u.getTracks().forEach(v=>v.stop()),et(!1),Ne.length>0){let v=new Blob(Ne,{type:"audio/ogg; codecs=opus"}),h=new FileReader;h.onload=async()=>{let B=String(h.result);e.pendingAttachment={media_type:"audio",media_url:B,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},o()},h.readAsDataURL(v)}},Me.start()}catch{je=!1,s.classList.remove("is-recording"),_("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},et=s=>{je=!1,Ae!==null&&(window.clearInterval(Ae),Ae=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),s&&(Ne=[])},k=document.getElementById("composer-link-preview-box"),q="",H="",$=null,D=(s,u,m)=>{if(!k)return;let f=s.title||u,v=s.description||"",h=s.image||"",B=s.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(u)}&sz=128`;k.style.display="block",k.innerHTML=`
      <div class="composer-link-preview-bar">
        ${h?`
          <div class="composer-link-preview-thumb-box">
            <img src="${h}" alt="" class="composer-link-preview-thumb" onerror="this.src='${B}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${B}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${p("externalLink",11)} ${I(s.domain||u)}</span>
          </div>
          <strong class="composer-link-preview-title">${I(f)}</strong>
          ${v?`<p class="composer-link-preview-desc">${I(v)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${p("close",14)}
        </button>
      </div>
    `,k.querySelector(".js-dismiss-link-preview")?.addEventListener("click",Q=>{Q.stopPropagation(),H=m,q="",k.style.display="none",k.innerHTML="",G?.focus()})},z=()=>{if(!k||!G)return;let s=G.value||"",u=sn(s);if(u.length===0){q="",k.style.display="none",k.innerHTML="";return}let m=u[0];if(m===H){k.style.display="none";return}if(m===q&&k.innerHTML){k.style.display="block";return}q=m;let f=m;try{f=new URL(m).hostname.replace(/^www\./,"")}catch{}let v=it.get(m);if(v){D(v,f,m);return}k.style.display="block",k.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${p("externalLink",11)} ${I(f)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${p("close",14)}
        </button>
      </div>
    `,k.querySelector(".js-dismiss-link-preview")?.addEventListener("click",h=>{h.stopPropagation(),H=m,q="",k.style.display="none",k.innerHTML="",G?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(m)}`).then(h=>h.json()).then(h=>{q===m&&h&&!h.error&&(it.set(m,h),D(h,f,m))}).catch(()=>{})};G?.addEventListener("input",()=>{le(),Ze(),G&&(G.style.height="auto",G.style.height=`${Math.min(G.scrollHeight,120)}px`),clearTimeout($),$=setTimeout(z,320)}),G?.value.trim()&&z(),document.addEventListener("click",s=>{if(!ae||ae.style.display==="none")return;let u=s.target;!ae.contains(u)&&u.id!=="btn-trigger-slash-menu"&&u!==G&&(ae.style.display="none")}),G?.addEventListener("keydown",s=>{if(ae&&ae.style.display!=="none"){let u=Array.from(U?.querySelectorAll(".slash-command-item")||[]);if(s.key==="Escape"){ae.style.display="none";return}if(s.key==="ArrowDown"){s.preventDefault(),u.length>0&&(u[be]?.classList.remove("active"),be=(be+1)%u.length,u[be]?.classList.add("active"),u[be]?.scrollIntoView({block:"nearest"}));return}if(s.key==="ArrowUp"){s.preventDefault(),u.length>0&&(u[be]?.classList.remove("active"),be=(be-1+u.length)%u.length,u[be]?.classList.add("active"),u[be]?.scrollIntoView({block:"nearest"}));return}if(s.key==="Tab"||s.key==="Enter"&&!s.shiftKey){s.preventDefault();let m=u[be]||u[0];if(m){let f=Number(m.getAttribute("data-qr-id")),v=e.quickReplies.find(h=>h.id===f);if(v){V(v);return}}}}if(s.key==="Enter"&&!s.shiftKey){if(s.preventDefault(),s.isComposing||s.keyCode===229)return;Oe?.requestSubmit()}});let R=async s=>{let u=s.clipboardData?.items;if(!(!u||u.length===0)){for(let m=0;m<u.length;m++){let f=u[m];if(f.type.indexOf("image")!==-1||f.kind==="file"&&f.type.startsWith("image/")){let v=f.getAsFile();if(v){s.preventDefault();try{let h=await gt(v);e.pendingAttachment={media_type:"image",media_url:h,media_filename:v.name||`captura_${Date.now()}.png`,media_mimetype:v.type||"image/png"},o(),document.getElementById("chat-composer-input")?.focus(),_("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(h){_("Error al procesar imagen pegada",h.message,"danger")}return}}}setTimeout(z,80)}};G?.addEventListener("paste",R),Oe?.addEventListener("submit",async s=>{if(s.preventDefault(),!ne)return;if(q="",H="",k&&(k.style.display="none",k.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!G?.value.trim()){st();return}let f=G?.value.trim()||"",v=e.pendingAttachment;if(!f&&!v){G?.focus();return}G&&(G.value="",G.style.height="auto",G.focus()),e.pendingAttachment=null,ae&&(ae.style.display="none"),Ze();let h=e.replyingTo?.id||null,B=e.replyingTo?.sender||"",Q=e.replyingTo?.body||"",X=e.replyingTo?.media_url||"",ue=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let Z=`/api/inbox/conversations/${ne.id}/messages`,W={body:f,media_type:v?.media_type||"none",media_url:v?.media_url||"",media_filename:v?.media_filename||"",media_mimetype:v?.media_mimetype||"",reply_to_id:h,reply_to_sender:B,reply_to_body:Q,reply_to_media_url:X,reply_to_media_type:ue},oe=!!(v&&v.media_url.length>7e5),Le=oe?Bn(v?.media_filename||"archivo"):null,Ce;try{Ce=oe?await zn(Z,W,fe=>Le?.update(fe)):await n(Z,{method:"POST",body:JSON.stringify(W)})}finally{Le?.done()}if(Ce?.message?.id&&(e.lastSentMessageId=Ce.message.id),await a(),e.lastSentMessageId){let fe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);fe&&(fe.scrollIntoView({behavior:"smooth",block:"end"}),fe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{fe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===Ce?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(Z){_("Error al enviar mensaje",Z.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(s=>{s.addEventListener("click",u=>{u.stopPropagation();let m=Number(s.getAttribute("data-id")),f=s.getAttribute("data-sender")||"Contacto",v=s.getAttribute("data-body")||"",h=s.getAttribute("data-media-type")||"none",B=s.getAttribute("data-media-url")||"";if(!m)return;e.replyingTo={id:m,sender:f,body:v,media_type:h,media_url:B},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(s=>{s.addEventListener("dblclick",u=>{u.stopPropagation();let m=Number(s.getAttribute("data-id")),f=s.getAttribute("data-sender")||"Contacto",v=s.getAttribute("data-body")||"",h=s.getAttribute("data-media-type")||"none",B=s.getAttribute("data-media-url")||"";if(!m)return;e.replyingTo={id:m,sender:f,body:v,media_type:h,media_url:B},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(s=>{s.addEventListener("click",u=>{u.stopPropagation();let m=s.getAttribute("data-target-id");if(!m)return;let f=document.querySelector(`.chat-msg-row[data-id="${m}"]`);f?(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.remove("chat-msg-highlight-pulse"),f.offsetWidth,f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{f.classList.remove("chat-msg-highlight-pulse")},2600)):_("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(s=>{s.addEventListener("click",u=>{u.stopPropagation();let m=Number(s.getAttribute("data-id")),f=s.getAttribute("data-sender")||"",v=s.getAttribute("data-body")||"",h=s.getAttribute("data-media-type")||"none",B=s.getAttribute("data-media-url")||"",Q=s.getAttribute("data-media-filename")||"";m&&Kt({messageId:m,sender:f,body:v,mediaType:h,mediaUrl:B,mediaFilename:Q,sub:e,apiFetch:n,refreshInbox:a})})});let J=document.getElementById("chat-messages-scroller");J&&J.addEventListener("contextmenu",s=>{let m=s.target?.closest(".chat-msg-row");if(!m)return;s.preventDefault(),s.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Se=>Se.remove());let f=Number(m.getAttribute("data-id")),v=m.getAttribute("data-sender")||"",h=m.getAttribute("data-body")||"",B=m.getAttribute("data-media-type")||"none",Q=m.getAttribute("data-media-url")||"",X=m.getAttribute("data-media-filename")||"",ue=m.getAttribute("data-is-incoming")==="true",Z=m.getAttribute("data-is-deleted")==="true";if(!f||Z)return;let W=document.createElement("div");W.className="chat-msg-context-menu";let oe=!ue&&!Z&&(B==="none"||!!h);W.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${p("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${p("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${p("forward",14)}
          <span>Reenviar</span>
        </button>
        ${oe?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${p("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${p("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(W);let Le=195,Ce=oe?210:170,fe=s.clientX,$e=s.clientY;fe+Le>window.innerWidth&&(fe=window.innerWidth-Le-12),$e+Ce>window.innerHeight&&($e=window.innerHeight-Ce-12),W.style.left=`${Math.max(10,fe)}px`,W.style.top=`${Math.max(10,$e)}px`;let Te=()=>{W.remove(),document.removeEventListener("click",Be),document.removeEventListener("keydown",rt)},Be=Se=>{W.contains(Se.target)||Te()},rt=Se=>{Se.key==="Escape"&&Te()};setTimeout(()=>{document.addEventListener("click",Be),document.addEventListener("keydown",rt)},10),W.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Te();let Se=h||Q;if(Se)try{await navigator.clipboard.writeText(Se),_("Copiado","Contenido copiado al portapapeles.","info")}catch{_("Error","No se pudo copiar al portapapeles.","danger")}}),W.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Te(),e.replyingTo={id:f,sender:v,body:h,media_type:B,media_url:Q},o(),document.getElementById("chat-composer-input")?.focus()}),W.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Te(),Kt({messageId:f,sender:v,body:h,mediaType:B,mediaUrl:Q,mediaFilename:X,sub:e,apiFetch:n,refreshInbox:a})}),W.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Te(),Hn({messageId:f,currentBody:h,sub:e,apiFetch:n,refreshInbox:a})}),W.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Te(),await dt({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${f}`,{method:"DELETE"}),_("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await a()}catch(ht){_("Error al eliminar",ht.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",s=>{s.stopPropagation(),e.replyingTo=null,o(),document.getElementById("chat-composer-input")?.focus()});let de=document.getElementById("chat-main-column"),K=document.getElementById("chat-dropzone-overlay");if(de&&K){let s=0;de.addEventListener("dragenter",u=>{u.preventDefault(),u.stopPropagation(),s++,K.style.display="flex"}),de.addEventListener("dragover",u=>{u.preventDefault(),u.stopPropagation()}),de.addEventListener("dragleave",u=>{u.preventDefault(),u.stopPropagation(),s--,s<=0&&(s=0,K.style.display="none")}),de.addEventListener("drop",async u=>{u.preventDefault(),u.stopPropagation(),s=0,K.style.display="none";let m=u.dataTransfer?.files;if(!m||m.length===0)return;let f=m[0];if(f.type.startsWith("image/")){let v=e.conversations.find(h=>h.id===e.selectedConversationId);xt({imageFile:f,onSend:async h=>{if(!v)return;let B=e.replyingTo?.id||null,Q=e.replyingTo?.sender||"",X=e.replyingTo?.body||"",ue=e.replyingTo?.media_url||"",Z=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let W=await n(`/api/inbox/conversations/${v.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:h.caption||"",sender:"agent",media_type:"image",media_url:h.dataUrl,media_filename:h.filename,media_mimetype:"image/jpeg",reply_to_id:B,reply_to_sender:Q,reply_to_body:X,reply_to_media_url:ue,reply_to_media_type:Z})});if(W?.message?.id&&(e.lastSentMessageId=W.message.id),await a(),e.lastSentMessageId){let oe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);oe&&(oe.scrollIntoView({behavior:"smooth",block:"end"}),oe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{oe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===W?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(W){_("Error enviando imagen",W.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let v=await gt(f);e.pendingAttachment={media_type:Yt(f.type),media_url:v,media_filename:f.name,media_mimetype:f.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(v){_("Error adjuntando archivo",v.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",Y),document.querySelectorAll(".js-open-media-lightbox").forEach(s=>{s.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation();let m=s.getAttribute("data-media-type")||"image",f=s.getAttribute("data-media-url")||"",v=s.getAttribute("data-media-title")||"Archivo adjunto";f&&_n({mediaType:m,mediaUrl:f,mediaTitle:v})})});let se=document.getElementById("chat-messages-scroller");se&&In(se,s=>{e.replyingTo=s,o(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(_("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),cn()),o()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let s=document.getElementById("inbox-notification-banner");s&&(s.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(s=>{s.addEventListener("click",()=>{L&&(L.style.display="none"),A&&(A.style.display="none"),jn({sub:e,apiFetch:n,refreshInbox:a,rerender:o})})}),Tn().catch(()=>{})}function mn(t){let{sub:e,apiFetch:n,rerender:a}=t,r=e.connections||{};r&&(Nt({onReloadConnections:async()=>{let o=await n("/api/connections");e.connections=o.connections,a()},notify:(o,c)=>{_("Octuvia API",o,c==="error"?"danger":c==="success"?"success":"info")}}),vt(),r.wa_active_mode==="qr"&&(yt=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){vt();return}try{let c=(await n("/api/connections")).connections,l=e.connections?.wa_qr_status,d=e.connections?.wa_qr_session_code;if(l!=="connected"&&c.wa_qr_status==="connected"){e.connections=c,_("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${c.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),a();return}if(c.wa_qr_status!==l||c.wa_qr_session_code!==d){e.connections=c;let g=document.getElementById("wa-real-qr-img");g&&c.wa_qr_status==="awaiting_scan"&&c.wa_qr_session_code?.startsWith("data:image/")?g.src=c.wa_qr_session_code:a()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(o=>{o.addEventListener("click",async()=>{let c=o.getAttribute("data-mode");if(!(!c||r.wa_active_mode===c))try{let l=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:c})});e.connections=l.connections,_(c==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",c==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),a()}catch(l){_("Error cambiando modalidad",l.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async o=>{let c=o.currentTarget;c.disabled=!0;try{let l=document.getElementById("conn-wa-qr-phone")?.value,d=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:l})});e.connections=d.connections,_("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),a()}catch(l){_("Error generando QR",l.message,"danger"),c.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await dt({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let c=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=c.connections,_("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),a()}catch(c){_("Error al desconectar",c.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",o=>{let c=o.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(c).catch(()=>{}),_("Webhook Copiado",`URL copiada al portapapeles: ${c}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async o=>{let c=o.currentTarget;c.disabled=!0;let l=document.getElementById("conn-fb-token")?.value?.trim(),d=document.getElementById("conn-fb-page-id")?.value?.trim(),g=document.getElementById("conn-fb-page-name")?.value?.trim();try{let y=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:l,page_id:d,page_name:g})});e.connections=y.connections,_("Facebook Conectado y Verificado",`P\xE1gina "${y.pageName}" vinculada exitosamente. Se sincronizaron ${y.syncedConversations} chats y ${y.syncedMessages} mensajes.`,"success"),a()}catch(y){_("Error al verificar Facebook",y.message,"danger"),c.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=o.connections,_("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),a()}catch(o){_("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async o=>{let c=o.currentTarget;c.disabled=!0;let l=document.getElementById("conn-ig-username")?.value?.trim(),d=document.getElementById("conn-ig-id")?.value?.trim(),g=document.getElementById("conn-ig-token")?.value?.trim();try{let y=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:l,account_id:d,token:g})});e.connections=y.connections,_("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),a()}catch(y){_("Error al verificar Instagram",y.message,"danger"),c.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=o.connections,_("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),a()}catch(o){_("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async o=>{let c=o.currentTarget;c.disabled=!0;let l=document.getElementById("conn-tt-handle")?.value?.trim(),d=document.getElementById("conn-tt-key")?.value?.trim(),g=document.getElementById("conn-tt-token")?.value?.trim();try{let y=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:l,client_key:d,token:g})});e.connections=y.connections,_("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),a()}catch(y){_("Error al verificar TikTok",y.message,"danger"),c.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=o.connections,_("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),a()}catch(o){_("Error al desconectar",o.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let o=d=>document.getElementById(d)?.value?.trim(),c=d=>document.getElementById(d)?.checked,l={octuvia_enabled:c("octuvia-enabled-toggle")??r.octuvia_enabled,octuvia_api_key:o("octuvia-api-key")??r.octuvia_api_key,octuvia_base_url:o("octuvia-base-url")??r.octuvia_base_url,octuvia_webhook_secret:o("octuvia-webhook-secret")??r.octuvia_webhook_secret,octuvia_whatsapp_account_id:o("octuvia-wa-account-manual")||o("octuvia-wa-account")||r.octuvia_whatsapp_account_id,octuvia_facebook_account_id:o("octuvia-fb-account-manual")||o("octuvia-fb-account")||r.octuvia_facebook_account_id,octuvia_instagram_account_id:o("octuvia-ig-account-manual")||o("octuvia-ig-account")||r.octuvia_instagram_account_id,tt_account_handle:o("conn-tt-handle")??r.tt_account_handle,tt_client_key:o("conn-tt-key")??r.tt_client_key,tt_access_token:o("conn-tt-token")??r.tt_access_token,tt_sync_leads:c("conn-tt-leads")??r.tt_sync_leads};try{let d=await n("/api/connections",{method:"PUT",body:JSON.stringify(l)});e.connections=d.connections,_("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),a()}catch(d){_("Error guardando conexiones",d.message,"danger")}}))}var ce={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function Nn(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function ft(t,e={}){let n=Nn(),a=localStorage.getItem("turbonetwork_active_tenant")||"",r={"Content-Type":"application/json",...e.headers||{}};n&&(r.Authorization=`Bearer ${n}`),a&&(r["x-tenant-id"]=a);let o=await fetch(t,{...e,headers:r,credentials:"include"}),c=await o.text(),l={};try{l=c?JSON.parse(c):{}}catch{l={error:c||"Error de respuesta del servidor"}}if(!o.ok)throw new Error(l.error||l.message||`Error HTTP ${o.status}`);return l}async function yn(){let t=ce.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${ce.messageLimit||250}`:"/api/inbox",n=await ft(e);ce.conversations=n.conversations||[],ce.messages=n.messages||[],ce.connections=n.connections||null,ce.quickReplies=n.quickReplies||[],ce.tags=n.tags||[],ce.notes=n.notes||[],ce.users=n.users||[],!ce.selectedConversationId&&ce.conversations.length>0&&window.innerWidth>768&&(ce.selectedConversationId=ce.conversations[0].id)}function Dn(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=ce.conversations.reduce((n,a)=>n+Number(a.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function bn(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&ce.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var gn=null;function At(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;bn(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&gn===ce.selectedConversationId,a=e?.scrollTop??0,r=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,o=document.querySelector(".inbox-conversations-list")?.scrollTop??0,c=window.systemCurrencyCode||"PEN";t.innerHTML=rn(ce,c,!0),Dn(),pn({sub:ce,apiFetch:ft,refreshInbox:async()=>{await yn(),At()},goToConnectionsTab:()=>{let g=window;typeof g.switchTab=="function"&&g.switchTab("settings"),typeof g.switchConfigSubTab=="function"&&g.switchConfigSubTab("connections"),setTimeout(()=>{fn()},60)},rerender:()=>At()});let l=document.getElementById("chat-messages-scroller");if(l)if(!n||r){l.scrollTop=l.scrollHeight;let y=Date.now()+4e3,T=!0,x=()=>{T&&Date.now()<y&&(l.scrollTop=l.scrollHeight)};l.addEventListener("load",x,!0),l.addEventListener("loadedmetadata",x,!0);let S=()=>{T=!1};l.addEventListener("wheel",S,{passive:!0,once:!0}),l.addEventListener("touchmove",S,{passive:!0,once:!0})}else l.scrollTop=a;let d=document.querySelector(".inbox-conversations-list");d&&o>0&&(d.scrollTop=o),gn=ce.selectedConversationId}function vn(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=ln(ce.connections,!0),mn({sub:ce,apiFetch:ft,rerender:()=>vn()}))}var jt=!1;async function Fn(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){jt||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!jt)&&(await yn(),jt=!0),At()}catch(n){e.innerHTML=`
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
    `}}}async function fn(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!ce.connections){let n=await ft("/api/connections");ce.connections=n.connections}vn()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?bn(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:Fn,mountConnections:fn,getState:()=>ce};})();
