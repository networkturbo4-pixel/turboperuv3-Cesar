"use strict";(()=>{function j(t,e,n="info"){let a=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,a);return}console.log(`[Toast ${a}] ${t}: ${e}`)}function Ot(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let a=document.createElement("dialog");a.id="omnichannel-confirm-dialog",a.className="crm-modal-surface",a.setAttribute("data-style","modern-clean"),a.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";a.innerHTML=`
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
    `,document.body.appendChild(a);let o=s=>{try{a.close()}catch{}a.remove(),e(s)};a.querySelector("#omni-confirm-cancel")?.addEventListener("click",()=>o(!1)),a.querySelector("#omni-confirm-ok")?.addEventListener("click",()=>o(!0)),a.addEventListener("cancel",s=>{s.preventDefault(),o(!1)}),typeof a.showModal=="function"?a.showModal():o(window.confirm(`${t.title}

${t.message}`))})}var zn={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function h(t,e=16,n=""){let a=zn[t]||zn.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${a}</svg>`}var Nn={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function on(t,e=18,n=""){return`<i class="${Nn[t]||Nn.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function oo(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let o=e.points[i],s=e.points[i+1],d=(o.x+s.x)/2,u=(o.y+s.y)/2;t.quadraticCurveTo(o.x,o.y,d,u)}let n=e.points[e.points.length-1],a=e.points[e.points.length-2];t.quadraticCurveTo(a.x,a.y,n.x,n.y),t.stroke(),t.restore()}function zt(t,e,n,a,i,o){if(typeof t.roundRect=="function"){t.roundRect(e,n,a,i,Math.min(o,Math.min(Math.abs(a),Math.abs(i))/2));return}let s=Math.min(Math.abs(a),Math.abs(i)),d=Math.min(o,s/2);t.beginPath(),t.moveTo(e+d,n),t.lineTo(e+a-d,n),t.quadraticCurveTo(e+a,n,e+a,n+d),t.lineTo(e+a,n+i-d),t.quadraticCurveTo(e+a,n+i,e+a-d,n+i),t.lineTo(e+d,n+i),t.quadraticCurveTo(e,n+i,e,n+i-d),t.lineTo(e,n+d),t.quadraticCurveTo(e,n,e+d,n),t.closePath()}function sn(t){let{imageFile:e,onSend:n,onCancel:a}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let o=new FileReader;o.onload=()=>{let d=new Image;d.onload=()=>{s(d)},d.src=String(o.result)},o.readAsDataURL(e);function s(d){let u=0,m="#10b981",r=7,y="none",g=[],b=[],E=[],w=null,I=!1,q=!1,l=null,M=0,T=0,_=0,$=0,B=0,Z=0,W=36,ie=0,xe=null,Me=0,te=0,Ne=0,Y=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${h("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${h("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${h("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${h("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((A,R)=>`
                    <button type="button" class="wa-color-swatch ${R===0?"active":""}" style="background-color:${A};" data-color="${A}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${h("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${h("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${h("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${h("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${h("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${h("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${h("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${h("clock",16)}
              <span class="wa-tool-name">Reloj</span>
            </button>
          </div>
        </header>

        <!-- Submen\xFA Popover de Emojis / Stickers -->
        <div class="wa-stickers-popover" id="wa-stickers-popover" style="display:none;">
          <div class="wa-stickers-grid">
            ${["\u{1F525}","\u2B50","\u2764\uFE0F","\u2705","\u{1F4CD}","\u{1F552}","\u{1F3AF}","\u{1F680}","\u{1F4AF}","\u{1F44D}","\u{1F4BC}","\u{1F4E6}","\u26A0\uFE0F","\u{1F4A1}","\u{1F389}","\u{1F44F}","\u{1F91D}","\u26A1","\u{1F31F}","\u{1F4CC}"].map(A=>`
                <button type="button" class="wa-emoji-item" data-emoji="${A}">${A}</button>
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
              ${h("smile",18)}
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
            ${h("send",19)}
          </button>
        </footer>
      </div>
    `;let J=i.querySelector("#wa-photo-canvas"),v=J.getContext("2d"),qe=i.querySelector("#wa-editor-viewport"),Ge=i.querySelector("#wa-stickers-popover"),pe=i.querySelector("#wa-caption-input"),ye=i.querySelector("#wa-btn-delete-selected"),Pe=i.querySelector("#wa-input-modal"),Ie=i.querySelector("#wa-input-modal-title"),$e=i.querySelector("#wa-input-modal-text"),Re=i.querySelector("#wa-input-modal-cancel"),ee=i.querySelector("#wa-input-modal-confirm"),re=null;function it(A,R){return new Promise(z=>{Ie.textContent=A,$e.value=R,Pe.style.display="flex",$e.focus(),$e.select(),re=z})}let Qe=A=>{Pe.style.display="none",re&&(re(A),re=null)};Re.addEventListener("click",()=>Qe(null)),ee.addEventListener("click",()=>Qe($e.value.trim()||null)),$e.addEventListener("keydown",A=>{A.key==="Enter"?(A.preventDefault(),Qe($e.value.trim()||null)):A.key==="Escape"&&Qe(null)});function L(){E.push({objects:JSON.parse(JSON.stringify(g)),strokes:JSON.parse(JSON.stringify(b))}),E.length>25&&E.shift()}function H(){let A=u===90||u===270,R=A?d.naturalHeight:d.naturalWidth,z=A?d.naturalWidth:d.naturalHeight,C=Math.min(qe.clientWidth-20,960),V=Math.min(qe.clientHeight-20,680),D=Math.min(C/R,V/z,1);J.width=R,J.height=z,J.style.width=`${Math.round(R*D)}px`,J.style.height=`${Math.round(z*D)}px`,O()}function O(){v.clearRect(0,0,J.width,J.height),v.save(),v.translate(J.width/2,J.height/2),v.rotate(u*Math.PI/180);let A=u===90||u===270,R=A?J.height:J.width,z=A?J.width:J.height;v.drawImage(d,-R/2,-z/2,R,z),v.restore();for(let C of b)oo(v,C);for(let C of g){v.save(),v.translate(C.x+C.width/2,C.y+C.height/2),v.rotate(C.rotation);let V=C.width/2,D=C.height/2;if(C.type==="rect")v.lineWidth=C.strokeWidth||6,v.strokeStyle=C.color,v.strokeRect(-V,-D,C.width,C.height);else if(C.type==="circle")v.beginPath(),v.lineWidth=C.strokeWidth||6,v.strokeStyle=C.color,v.ellipse(0,0,Math.abs(V),Math.abs(D),0,0,Math.PI*2),v.stroke();else if(C.type==="arrow"){let N=C.strokeWidth||7;v.beginPath(),v.lineWidth=N,v.strokeStyle=C.color,v.fillStyle=C.color,v.moveTo(-V,0),v.lineTo(V-N*2.5,0),v.stroke(),v.beginPath(),v.moveTo(V,0),v.lineTo(V-N*3.5,-N*2),v.lineTo(V-N*3.5,N*2),v.closePath(),v.fill()}else if(C.type==="text")v.font=`bold ${C.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.fillStyle=C.color,v.textAlign="center",v.textBaseline="middle",v.shadowColor="rgba(0,0,0,0.85)",v.shadowBlur=Math.round((C.fontSize||36)*.2),v.fillText(C.text||"",0,0);else if(C.type==="emoji")v.font=`${C.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,v.textAlign="center",v.textBaseline="middle",v.fillText(C.text||"\u2B50",0,0);else if(C.type==="location"){let N=C.width,K=C.height,we=K/2,ne=K/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.28)",v.shadowBlur=Math.round(14*ne),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*ne);let de=C.cardStyle==="dark";de?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",zt(v,-V,-D,N,K,we),v.fill(),v.restore(),v.strokeStyle=de?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=de?1.5:1,zt(v,-V,-D,N,K,we),v.stroke();let be=ne,_e=-V+20*be+6*be,ae=-2*be;v.save(),v.translate(_e,ae),v.scale(be,be),v.beginPath(),v.ellipse(0,11,4.5,2,0,0,Math.PI*2),v.fillStyle="rgba(0, 0, 0, 0.22)",v.fill(),v.beginPath(),v.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),v.lineTo(0,9.5),v.closePath(),v.fillStyle=C.color&&C.color!=="#ffffff"&&C.color!=="#000000"?C.color:"#ef4444",v.fill(),v.beginPath(),v.arc(0,-3,3,0,Math.PI*2),v.fillStyle="#ffffff",v.fill(),v.restore();let je=_e+17*be;v.font=`bold ${C.fontSize||Math.round(20*be)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=de?"#ffffff":"#0f172a",v.fillText(C.text||"Lima, Per\xFA",je,0)}else if(C.type==="clock"){let N=C.width,K=C.height,we=K/2,ne=K/50;v.save(),v.shadowColor="rgba(0, 0, 0, 0.32)",v.shadowBlur=Math.round(14*ne),v.shadowOffsetX=0,v.shadowOffsetY=Math.round(4*ne);let de=C.cardStyle!=="white";de?v.fillStyle="rgba(15, 23, 42, 0.9)":v.fillStyle="#ffffff",zt(v,-V,-D,N,K,we),v.fill(),v.restore(),v.strokeStyle=de?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",v.lineWidth=de?1.5:1,zt(v,-V,-D,N,K,we),v.stroke();let be=-V+20*ne+6*ne,_e=0,ae=9.8*ne;v.beginPath(),v.arc(be,_e,ae,0,Math.PI*2),v.fillStyle=de?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",v.fill(),v.strokeStyle=C.color&&C.color!=="#ffffff"&&C.color!=="#000000"?C.color:de?"#38bdf8":"#2563eb",v.lineWidth=2*ne,v.stroke(),v.beginPath(),v.arc(be,_e,1.8*ne,0,Math.PI*2),v.fillStyle=de?"#38bdf8":"#2563eb",v.fill();let je=(C.text||"12:00").split(":"),De=parseInt(je[0],10)||12,Fe=parseInt(je[1],10)||0,Ce=(De%12+Fe/60)*(Math.PI/6)-Math.PI/2,tt=Fe*(Math.PI/30)-Math.PI/2;v.beginPath(),v.moveTo(be,_e),v.lineTo(be+Math.cos(Ce)*(ae*.54),_e+Math.sin(Ce)*(ae*.54)),v.strokeStyle=de?"#ffffff":"#0f172a",v.lineWidth=2.2*ne,v.lineCap="round",v.stroke(),v.beginPath(),v.moveTo(be,_e),v.lineTo(be+Math.cos(tt)*(ae*.78),_e+Math.sin(tt)*(ae*.78)),v.strokeStyle=de?"#38bdf8":"#2563eb",v.lineWidth=1.6*ne,v.lineCap="round",v.stroke();let ht=be+17*ne;v.font=`bold ${C.fontSize||Math.round(24*ne)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,v.textAlign="left",v.textBaseline="middle",v.fillStyle=de?"#ffffff":"#0f172a",v.fillText(C.text||"12:00",ht,0)}if(w===C.id){let N=Q(),K=10*N,we=Math.max(8*N,8),ne=26*N;v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*N,2),v.setLineDash([6*N,6*N]),v.strokeRect(-V-K,-D-K,C.width+K*2,C.height+K*2),v.setLineDash([]);let de=[{x:-V-K,y:-D-K},{x:V+K,y:-D-K},{x:-V-K,y:D+K},{x:V+K,y:D+K}];for(let be of de)v.beginPath(),v.arc(be.x,be.y,we,0,Math.PI*2),v.fillStyle="#10b981",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*N,2),v.stroke();v.beginPath(),v.moveTo(0,-D-K),v.lineTo(0,-D-K-ne),v.strokeStyle="#3b82f6",v.lineWidth=Math.max(2*N,2),v.stroke(),v.beginPath(),v.arc(0,-D-K-ne,we,0,Math.PI*2),v.fillStyle="#3b82f6",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(2*N,2),v.stroke()}v.restore()}ye&&(ye.style.display=w?"inline-flex":"none")}function Q(){let A=J.getBoundingClientRect();return A.width?J.width/A.width:1}function ve(A){let R=J.getBoundingClientRect(),z="touches"in A&&A.touches.length>0?A.touches[0].clientX:A.clientX,C="touches"in A&&A.touches.length>0?A.touches[0].clientY:A.clientY,V=J.width/R.width,D=J.height/R.height;return{x:(z-R.left)*V,y:(C-R.top)*D}}function ke(A,R){let z=Q(),C=Math.max(30*z,30),V=26*z;for(let D=g.length-1;D>=0;D--){let N=g[D],K=N.x+N.width/2,we=N.y+N.height/2,ne=A-K,de=R-we,be=Math.cos(-N.rotation),_e=Math.sin(-N.rotation),ae=ne*be-de*_e,je=ne*_e+de*be,De=N.width/2,Fe=N.height/2,Ce=10*z;if(w===N.id){if(Math.hypot(ae,je-(-Fe-Ce-V))<=C)return{hitObject:N,handle:"rotate"};let tt=[{x:-De-Ce,y:-Fe-Ce},{x:De+Ce,y:-Fe-Ce},{x:-De-Ce,y:Fe+Ce},{x:De+Ce,y:Fe+Ce}];for(let ht of tt)if(Math.hypot(ae-ht.x,je-ht.y)<=C)return{hitObject:N,handle:"scale"}}if(Math.abs(ae)<=De+Ce+15*z&&Math.abs(je)<=Fe+Ce+15*z)return{hitObject:N,handle:null}}return{hitObject:null,handle:null}}let Se=A=>{let{x:R,y:z}=ve(A);if(Me=R,te=z,Ne=R,Y=z,y==="pencil"){L();let D=Math.max(1,Math.sqrt(Math.max(J.width,J.height)/720));xe={color:m,width:Math.round(r*D),points:[{x:R,y:z}]},b.push(xe),O(),A.cancelable&&A.preventDefault();return}let{hitObject:C,handle:V}=ke(R,z);C?(w=C.id,M=R,T=z,_=C.x,$=C.y,B=C.width,Z=C.height,W=C.fontSize||36,ie=C.rotation||0,V==="scale"||V==="rotate"?(q=!0,l=V):I=!0,O(),A.cancelable&&A.preventDefault()):(w=null,O())},We=A=>{let{x:R,y:z}=ve(A);if(Ne=R,Y=z,y==="pencil"&&xe){let C=xe.points[xe.points.length-1];(!C||Math.hypot(R-C.x,z-C.y)>=2)&&(xe.points.push({x:R,y:z}),O()),A.cancelable&&A.preventDefault();return}if(I&&w){let C=g.find(V=>V.id===w);C&&(C.x=_+(R-M),C.y=$+(z-T),O()),A.cancelable&&A.preventDefault();return}if(q&&w&&l){let C=g.find(V=>V.id===w);if(C){let V=_+B/2,D=$+Z/2;if(l==="scale"){let N=Math.hypot(R-V,z-D),K=Math.max(20,Math.hypot(M-V,T-D)),we=N/K,ne=Math.max(28,Math.round(B*we)),de=Math.max(28,Math.round(Z*we));C.x=V-ne/2,C.y=D-de/2,C.width=ne,C.height=de,W&&(C.fontSize=Math.max(14,Math.round(W*we)))}else if(l==="rotate"){let N=Math.atan2(z-D,R-V),K=Math.atan2(T-D,M-V);C.rotation=ie+(N-K)}O()}A.cancelable&&A.preventDefault()}},ft=()=>{let A=Math.hypot(Me-Ne,te-Y);if(w&&!q&&!xe&&A<8){let R=g.find(z=>z.id===w);R&&(R.type==="location"||R.type==="clock")&&(L(),R.cardStyle=R.cardStyle==="white"?"dark":"white",O())}y==="pencil"&&xe&&(xe=null),(I||q)&&L(),I=!1,q=!1,l=null};J.addEventListener("mousedown",Se),window.addEventListener("mousemove",We),window.addEventListener("mouseup",ft),J.addEventListener("touchstart",Se,{passive:!1}),window.addEventListener("touchmove",We,{passive:!1}),window.addEventListener("touchend",ft,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(A=>{A.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(R=>R.classList.remove("active")),A.classList.add("active"),m=A.getAttribute("data-color")||"#10b981",w){let R=g.find(z=>z.id===w);R&&(L(),R.color=m,O())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(A=>{A.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(R=>R.classList.remove("active")),A.classList.add("active"),r=Number(A.getAttribute("data-width"))||7,w){let R=g.find(z=>z.id===w);if(R){L();let z=Math.max(1,Math.sqrt(Math.max(J.width,J.height)/720));R.strokeWidth=Math.round(r*z),O()}}})}),ye.addEventListener("click",()=>{if(w){L();let A=g.findIndex(R=>R.id===w);A!==-1&&g.splice(A,1),w=null,O()}}),window.addEventListener("keydown",A=>{if((A.key==="Delete"||A.key==="Backspace")&&w){let R=document.activeElement;if(R===pe||R===$e)return;L();let z=g.findIndex(C=>C.id===w);z!==-1&&g.splice(z,1),w=null,O()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(A=>{A.addEventListener("click",async()=>{let R=A.getAttribute("data-tool");if(R==="emoji"){Ge.style.display=Ge.style.display==="none"?"block":"none";return}if(Ge.style.display="none",R==="pencil"){y=y==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(D=>D.classList.remove("active")),y==="pencil"&&A.classList.add("active");return}y="none",i.querySelectorAll(".wa-tool-pill").forEach(D=>D.classList.remove("active"));let z=Math.max(1,Math.max(J.width,J.height)/750),C=J.width/2,V=J.height/2;if(R==="arrow"){L();let D=Math.round(180*z),N=Math.round(50*z),K={id:`arrow_${Date.now()}`,type:"arrow",x:C-D/2,y:V-N/2,width:D,height:N,rotation:0,color:m,strokeWidth:Math.round(r*z)};g.push(K),w=K.id,O()}else if(R==="rect"){L();let D=Math.round(180*z),N={id:`rect_${Date.now()}`,type:"rect",x:C-D/2,y:V-D/2,width:D,height:D,rotation:0,color:m,strokeWidth:Math.round(r*z)};g.push(N),w=N.id,O()}else if(R==="circle"){L();let D=Math.round(180*z),N={id:`circle_${Date.now()}`,type:"circle",x:C-D/2,y:V-D/2,width:D,height:D,rotation:0,color:m,strokeWidth:Math.round(r*z)};g.push(N),w=N.id,O()}else if(R==="text"){let D=await it("Escriba el texto para la foto:","Texto corporativo");if(D){L();let N=Math.round(38*z),K=Math.round(Math.max(200,D.length*24)*z),we=Math.round(60*z),ne={id:`text_${Date.now()}`,type:"text",text:D,x:C-K/2,y:V-we/2,width:K,height:we,rotation:0,color:m,fontSize:N};g.push(ne),w=ne.id,O()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(A=>{A.addEventListener("click",()=>{let R=A.getAttribute("data-emoji")||"\u2B50";Ge.style.display="none",L();let z=Math.max(1,Math.max(J.width,J.height)/750),C=Math.round(100*z),V={id:`emoji_${Date.now()}`,type:"emoji",text:R,x:J.width/2-C/2,y:J.height/2-C/2,width:C,height:C,rotation:0,color:m,fontSize:Math.round(64*z)};g.push(V),w=V.id,O()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let A=await it("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";L();let R=Math.max(1,Math.sqrt(Math.max(J.width,J.height)/720)),z=Math.round(18*R);v.font=`bold ${z}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let C=v.measureText(A),V=Math.round(C.width+68*R),D=Math.round(48*R),N={id:`loc_${Date.now()}`,type:"location",text:A,x:J.width/2-V/2,y:J.height/2-D/2,width:V,height:D,rotation:0,color:m==="#ffffff"?"#ef4444":m,fontSize:z,cardStyle:"white"};g.push(N),w=N.id,O()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let A=new Date,R=`${String(A.getHours()).padStart(2,"0")}:${String(A.getMinutes()).padStart(2,"0")}`;L();let z=Math.max(1,Math.sqrt(Math.max(J.width,J.height)/720)),C=Math.round(22*z);v.font=`bold ${C}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let V=v.measureText(R),D=Math.round(V.width+68*z),N=Math.round(48*z),K={id:`clock_${Date.now()}`,type:"clock",text:R,x:J.width/2-D/2,y:J.height/2-N/2,width:D,height:N,rotation:0,color:m==="#ffffff"?"#38bdf8":m,fontSize:C,cardStyle:"dark"};g.push(K),w=K.id,O()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{u=(u+90)%360,H()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(E.length>0){let A=E.pop();g.length=0,g.push(...A.objects),b.length=0,b.push(...A.strokes),w=null,O()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{Ye(),a&&a()});let St=()=>{w=null,O();let A=J.toDataURL("image/jpeg",.9),R=pe.value.trim(),z=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";Ye(),n({dataUrl:A,filename:z,caption:R})};i.querySelector("#wa-btn-send")?.addEventListener("click",St),pe.addEventListener("keydown",A=>{A.key==="Enter"&&(A.preventDefault(),St())});function Ye(){J.removeEventListener("mousedown",Se),window.removeEventListener("mousemove",We),window.removeEventListener("mouseup",ft),J.removeEventListener("touchstart",Se),window.removeEventListener("touchmove",We),window.removeEventListener("touchend",ft),i.remove()}H(),window.addEventListener("resize",H,{once:!0}),pe.focus()}}function me(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var io=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Dn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${h("bot",20)}</span>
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
  `,document.body.appendChild(n);let a=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",a),n.addEventListener("click",T=>{T.target===n&&a()});let i="config",o=null,s=!1,d=0,u=[],m=[],r="",y=null,g=()=>{n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.classList.toggle("active",T.dataset.tab===i)})},b=async()=>{let T=await t("/api/bot/settings");o=T.settings,s=!!T.aiConfigured,d=Number(T.tokensUsedToday||0);let _=n.querySelector("#bot-studio-subtitle");_&&(_.textContent=`Tenant: ${o.tenantId} \xB7 Tokens hoy: ${d.toLocaleString()}`);let $=n.querySelector("#bot-studio-badges");$&&($.innerHTML=`
        <span class="bot-studio-badge ${o.enabled?"is-ok":""}">${o.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},E=async()=>{o||await b();let T=o,_=T.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},$=n.querySelector("#bot-studio-body");$.innerHTML=`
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
            <input type="text" id="bot-name" value="${me(T.botName)}" style="padding:0.5rem 0.65rem;" />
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
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${me(T.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${io.map(B=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${B.id}" ${(_.days||[]).includes(B.id)?"checked":""} /> ${B.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${me(_.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${me(_.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${me(_.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${me(T.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${me((T.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,$.querySelector("#bot-config-form")?.addEventListener("submit",async B=>{B.preventDefault();let Z=Array.from($.querySelectorAll('input[name="bot-channels"]:checked')).map(te=>te.value),W=Array.from($.querySelectorAll('input[name="bot-days"]:checked')).map(te=>Number(te.value)),ie={enabled:$.querySelector("#bot-enabled").checked,aiEnabled:$.querySelector("#bot-ai-enabled").checked,botName:$.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number($.querySelector("#bot-pause-min").value||30),debounceMs:Number($.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number($.querySelector("#bot-rate-limit").value||20),channels:Z,personaPrompt:$.querySelector("#bot-persona").value,outOfHoursMessage:$.querySelector("#bot-ooh-msg").value,handoffKeywords:$.querySelector("#bot-handoff-kw").value.split(",").map(te=>te.trim()).filter(Boolean),businessHours:{days:W,start:$.querySelector("#bot-bh-start").value||"08:00",end:$.querySelector("#bot-bh-end").value||"20:00",timezone:$.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:_.holidays||[]}};o=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(ie)})).settings;let Me=$.querySelector("#bot-config-msg");Me&&(Me.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},w=async()=>{u=(await t("/api/bot/kb/articles")).articles||[];let _=n.querySelector("#bot-studio-body");_.innerHTML=`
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
          ${u.map($=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${me($.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${me($.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${$.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${me($.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,_.querySelector("#kb-new-form")?.addEventListener("submit",async $=>{$.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:_.querySelector("#kb-new-title").value,category:_.querySelector("#kb-new-category").value,content:_.querySelector("#kb-new-content").value,keywords:_.querySelector("#kb-new-keywords").value})}),await w()}),_.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let $=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${$.articles} art\xEDculos, ${$.chunks} fragmentos.`)}),_.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let $=_.querySelector("#kb-search-input").value.trim();if(!$)return;let B=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:$})}),Z=_.querySelector("#kb-search-results");Z.style.display="block",Z.innerHTML=(B.hits||[]).length?B.hits.map(W=>`<div style="margin-bottom:0.4rem;"><strong>${me(W.title)}</strong> (${W.score}): ${me(W.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),_.querySelectorAll(".btn-kb-del").forEach($=>{$.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${$.dataset.id}`,{method:"DELETE"}),await w()})})},I=async()=>{let[T,_]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),$=T.claims||[],B=_.tickets||[],Z=n.querySelector("#bot-studio-body");Z.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${$.length})</h4>
          ${$.length===0?`<div class="bot-empty-state">${h("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${$.map(W=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${W.id} \xB7 ${me(W.customer_name)}</strong> (${me(String(W.method||"").toUpperCase())}) \u2014 <strong>${Number(W.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${me(W.operation_code||"-")} \xB7 Estado: <strong>${me(W.status)}</strong></div>
                      </div>
                      ${W.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${W.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${W.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${me(W.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${B.length})</h4>
          ${B.length===0?`<div class="bot-empty-state">${h("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${B.map(W=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${W.id} \xB7 ${me(W.subject)}</strong> (${me(W.customer_name)})
                        <div class="bot-studio-subtitle">${me(W.category)} \xB7 Estado: <strong>${me(W.status)}</strong></div>
                      </div>
                      ${W.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${W.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,Z.querySelectorAll(".btn-claim-act").forEach(W=>{W.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${W.dataset.id}`,{method:"PUT",body:JSON.stringify({status:W.dataset.status})}),await I()})}),Z.querySelectorAll(".btn-ticket-resolve").forEach(W=>{W.addEventListener("click",async()=>{await t(`/api/bot/tickets/${W.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await I()})})},q=()=>{let T=n.querySelector("#bot-studio-body");T.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${m.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':m.map(_=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${_.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${me(_.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,T.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{m=[],r="",y=null,q()}),T.querySelector("#sim-form")?.addEventListener("submit",async _=>{_.preventDefault();let $=T.querySelector("#sim-input"),B=T.querySelector("#sim-phone").value.trim(),Z=$.value.trim();if(!Z)return;$.value="";let W=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:Z,phone:B,customerId:y,pendingFlow:r,history:m})});m.push({senderType:"contact",body:Z});let ie=W.decision||{},xe=ie.handoff?`[Traspaso a humano: ${ie.reason||""}]`:ie.text||"(sin respuesta)";m.push({senderType:"bot",body:xe}),r=W.nextPendingFlow||"",y=W.nextCustomerId??y,q();let Me=n.querySelector("#sim-trace");Me&&(Me.textContent=`Ruta: ${ie.path} \xB7 Intenci\xF3n: ${ie.intent} \xB7 Herramientas: ${(ie.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${ie.tokens||0} \xB7 Latencia: ${W.latencyMs}ms`)})},l=async()=>{let _=(await t("/api/bot/runs?limit=30")).runs||[],$=n.querySelector("#bot-studio-body");$.innerHTML=_.length?`<div style="display:grid;gap:0.5rem;">${_.map(B=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${B.conversation_id??"-"} \xB7 ${me(B.path)} (${me(B.intent)})</strong>
                <span class="bot-studio-subtitle">${B.tokens||0} tok \xB7 ${B.latency_ms||0}ms</span>
              </div>
              ${B.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${me(B.reply_text.slice(0,180))}</div>`:""}
              ${B.error?`<div style="color:#ef4444;margin-top:0.25rem;">${me(B.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${h("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},M=async T=>{i=T,g(),T==="config"?await E():T==="kb"?await w():T==="ops"?await I():T==="sim"?q():await l()};n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.addEventListener("click",()=>{M(T.dataset.tab)})}),await b(),await M("config")}function U(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function le(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",a={"Content-Type":"application/json",...e.headers};n&&!a.Authorization&&(a.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:a}),o=await i.json().catch(()=>({}));if(!i.ok)throw new Error(o?.error||o?.message||`HTTP ${i.status}`);return o}function Fn(t,e){let n=e?"":"disabled",a=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,o=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(E,w)=>{let I=o.filter(l=>l.platform===E),q=[`<option value="">\u2014 Seleccionar cuenta ${E} \u2014</option>`,...I.map(l=>`<option value="${U(l.id)}" ${l.id===w?"selected":""}>${U(l.display_name||l.name||l.phone_number||l.username||l.id)} (${U(l.status||"active")})</option>`)];return w&&!I.some(l=>l.id===w)&&q.push(`<option value="${U(w)}" selected>${U(w)}</option>`),q.join("")},d=t.octuvia_whatsapp_account_id||"",u=t.octuvia_facebook_account_id||"",m=t.octuvia_instagram_account_id||"",r=o.filter(E=>E.platform==="whatsapp"),y=o.find(E=>E.id===u),g=o.find(E=>E.id===m),b=r.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${r.map(E=>{let w=E.id===d,I=E.display_name||E.name||E.phone_number||E.id,q=E.phone_number&&E.phone_number!==I?E.phone_number:"",l=E.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${w?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${l?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${U(I)}</span>
                    ${w?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${U(q||E.id)}${E.quality_rating?` \xB7 ${U(E.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${U(E.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${U(E.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
          <code id="octuvia-webhook-url-text" style="margin-left:0.4rem;padding:0.15rem 0.5rem;border-radius:6px;background:rgba(109,40,217,0.12);color:#6D28D9;">${U(i)}</code>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${r.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${d||r.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${r.length>1?`${r.length} l\xEDneas`:d||r.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${b}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",d)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${U(d)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${U(y?.display_name||y?.name||"Mensajes, Comentarios y Leads")}</span>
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
            <input type="text" id="octuvia-fb-account-manual" class="form-control" placeholder="acc_01J..." value="${U(u)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${U(g?.username||g?.display_name||"DMs, Historias y Menciones")}</span>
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
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${U(m)}" ${n} />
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
            <input type="text" id="vps-media-public-url" class="form-control" placeholder="https://sistemaloa.cloud" value="${U(window.location.origin.startsWith("https://")?window.location.origin:"")}" ${n} />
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
  `}function Un(t){let e=document.getElementById("octuvia-status-feedback"),n=(r,y="info")=>{e&&(e.textContent=r,e.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(r,y)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let r=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(r),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${r}`,"info")}});let a=(r,y)=>{let g=document.getElementById(r),b=document.getElementById(y);g?.addEventListener("change",()=>{b&&g.value&&(b.value=g.value)})};a("octuvia-wa-account","octuvia-wa-account-manual"),a("octuvia-fb-account","octuvia-fb-account-manual"),a("octuvia-ig-account","octuvia-ig-account-manual");let i=(r,y)=>document.getElementById(y)?.value?.trim()||document.getElementById(r)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let r={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await le("/api/octuvia/config",{method:"PUT",body:JSON.stringify(r)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(r){n(`Error guardando Octuvia: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let r=await le("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${r.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(r){n(`Error de conexi\xF3n: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let r=await le("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${r.accounts?.length||0} cuentas, ${r.syncedConversations||0} conversaciones, ${r.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(r){n(`Error al sincronizar: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let r=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let y=await le("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:r,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${y.id||"ok"}) en ${r}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(r){n(`Error registrando webhook: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let y=(await le("/api/octuvia/webhook-endpoints"))?.data||[],g=y.find(b=>String(b.url||"").includes(window.location.host))||y[0];if(!g?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await le(`/api/octuvia/webhook-endpoints/${encodeURIComponent(g.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${g.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(r){n(`Error probando webhook: ${r.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(r=>{r.addEventListener("click",async()=>{let y=r.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${y}...`);let g=y==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,b=await le("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:y,...g?{onboarding:g}:{}})});b?.url?(window.open(b.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${y} (${b.id||""}).`,"success")):n(`Connect link creado (${b.id||"ok"}).`,"success")}catch(g){n(`Error creando connect link: ${g.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(r=>{r.addEventListener("click",async()=>{let y=r.dataset.channel||"",g=y==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):y==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${y||"Octuvia"}...`);let b=await le("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...g?{accountId:g}:{}})});n(`Sincronizado (${y}): ${b.syncedConversations||0} conversaciones, ${b.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(b){n(`Error sincronizando ${y}: ${b.message}`,"error")}})});let o=async r=>{if(!r){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await le(`/api/octuvia/accounts/${encodeURIComponent(r)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(y){n(`Error al reconectar: ${y.message}`,"error")}},s=async r=>{if(!r){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let y=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),g=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),b=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(y||g)&&await le(`/api/octuvia/accounts/${encodeURIComponent(r)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...y?{about:y}:{},...g?{description:g}:{}})}),b&&await le(`/api/octuvia/accounts/${encodeURIComponent(r)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:b})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(E){n(`Error actualizando perfil WA: ${E.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let r=window.prompt("WhatsApp Business Account ID (waba_id):");if(!r)return;let y=window.prompt("Phone Number ID (phone_number_id):");if(!y)return;let g=window.prompt("System User Access Token (access_token):");if(!g)return;let b=window.prompt("Meta App Secret (app_secret):");if(!b)return;let E=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await le("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:r,phone_number_id:y,access_token:g,app_secret:b,name:E})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(w){n(`Error conectando credenciales: ${w.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{o(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(r=>{r.addEventListener("click",()=>{o(r.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(r=>{r.addEventListener("click",()=>{s(r.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Dt()});let d=document.getElementById("vps-storage-feedback"),u=(r,y="info")=>{d&&(d.textContent=r,d.style.color=y==="error"?"#ef4444":y==="success"?"#10b981":"var(--text-muted)"),t.notify?.(r,y)},m=async()=>{if(document.getElementById("vps-media-storage-card"))try{let r=await le("/api/media/storage/stats"),y=r?.stats,g=r?.settings;if(y){let b=document.getElementById("vps-storage-summary-pill");b&&(b.innerHTML=`<span class="status-dot"></span><span>${y.totalFiles} archivos \xB7 ${y.totalMB} MB en VPS</span>`);let E=T=>T?`${T.count} (${T.mb} MB)`:"0 (0 MB)",w=document.getElementById("vps-stat-image"),I=document.getElementById("vps-stat-video"),q=document.getElementById("vps-stat-audio"),l=document.getElementById("vps-stat-document"),M=document.getElementById("vps-stat-other");if(w&&(w.textContent=E(y.byType?.image)),I&&(I.textContent=E(y.byType?.video)),q&&(q.textContent=E(y.byType?.audio)),l&&(l.textContent=E(y.byType?.document)),M){let T=y.byType?.sticker||{count:0,mb:0},_=y.byType?.other||{count:0,mb:0};M.textContent=`${T.count+_.count} (${Number((T.mb+_.mb).toFixed(2))} MB)`}}if(g){let b=document.getElementById("vps-media-enabled"),E=document.getElementById("vps-media-compress"),w=document.getElementById("vps-media-public-url"),I=document.getElementById("vps-auto-cleanup-enabled"),q=document.getElementById("vps-auto-cleanup-days");b&&(b.checked=g.vpsStorageEnabled!==!1),E&&(E.checked=g.compressEnabled!==!1),w&&(w.value=g.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),I&&(I.checked=!!g.autoCleanupEnabled),q&&g.autoCleanupDays&&(q.value=String(g.autoCleanupDays));let l=new Set(g.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(M=>{let T=M;T.checked=l.has(T.value)})}}catch{let r=document.getElementById("vps-storage-summary-pill");r&&(r.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};m(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{u("Guardando ajustes de almacenamiento VPS...");let r=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(g=>{let b=g;b.checked&&r.push(b.value)});let y={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:r};await le("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(y)}),u("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await m()}catch(r){u(`Error guardando ajustes VPS: ${r.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let r=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),y=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(b=>{let E=b;E.checked&&y.push(E.value)}),y.length===0){u("Selecciona al menos un tipo de archivo para limpiar.","error");return}let g=r===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${r} d\xEDas`;if(window.confirm(`\xBFEliminar ${g} (${y.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{u("Eliminando archivos antiguos del VPS...");let b=await le("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:r,types:y})});u(`Limpieza completada: ${b.deletedFiles||0} archivo(s) eliminado(s), ${b.freedMB||0} MB liberados.`,"success"),await m()}catch(b){u(`Error en limpieza manual: ${b.message}`,"error")}})}function Nt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",a=document.createElement("div");a.id="octuvia-rich-modal",a.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",a.innerHTML=`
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
  `,document.body.appendChild(a);let i="interactive",o=()=>a.remove();a.querySelector("#oct-rich-close")?.addEventListener("click",o),a.querySelector("#oct-rich-cancel")?.addEventListener("click",o),a.addEventListener("click",d=>{d.target===a&&o()});let s=async()=>{let d=a.querySelector("#oct-tpl-select");if(d)try{let u=await le("/api/octuvia/config"),m=t.octuvia_account_id||u?.config?.whatsappAccountId||"";if(!m){d.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let y=(await le(`/api/octuvia/accounts/${encodeURIComponent(m)}/templates`))?.data||[];if(!y.length){d.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}d.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+y.map(g=>`<option value="${U(g.id)}" data-name="${U(g.name)}" data-lang="${U(g.language)}">${U(g.name)} (${U(g.language)} \xB7 ${U(g.status||"")})</option>`).join("")}catch{d.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};a.querySelector("#oct-tpl-reload")?.addEventListener("click",s),a.querySelectorAll(".js-oct-rich-tab").forEach(d=>{d.addEventListener("click",()=>{i=d.dataset.tab||"interactive",a.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.classList.toggle("btn-primary",u===d),u.classList.toggle("btn-secondary",u!==d)}),["interactive","template","location","contacts"].forEach(u=>{let m=a.querySelector(`#oct-rich-pane-${u}`);m&&(m.style.display=u===i?"block":"none")}),i==="template"&&s()})}),a.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let d=a.querySelector("#oct-rich-error");d.textContent="";try{let u={};if(i==="interactive"){let m=a.querySelector("#oct-int-type").value,r=a.querySelector("#oct-int-body").value.trim(),g=a.querySelector("#oct-int-items").value.split(`
`).map(b=>b.trim()).filter(Boolean).map((b,E)=>{let[w,I]=b.split("|").map(q=>q.trim());return{title:w||`Opci\xF3n ${E+1}`,val:I||`OPT_${E+1}`}});if(u.message_type="interactive",u.body=r,m==="quick_replies")u.interactive={type:"quick_replies",body:r||"Elige una opci\xF3n:",quick_replies:g.map(b=>({title:b.title.slice(0,20),payload:b.val}))};else if(m==="button_template")u.interactive={type:"button_template",body:r||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>/^https?:\/\//i.test(b.val)?{type:"web_url",title:b.title.slice(0,20),url:b.val}:{type:"postback",title:b.title.slice(0,20),payload:b.val})};else if(m==="generic_template")u.interactive={type:"generic_template",cards:g.slice(0,10).map(b=>({title:b.title,subtitle:r||void 0,buttons:[/^https?:\/\//i.test(b.val)?{type:"web_url",title:"Abrir",url:b.val}:{type:"postback",title:"Seleccionar",payload:b.val}]}))};else if(m==="cta_url"){let b=g[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};u.interactive={type:"cta_url",body:r||"Visita el enlace:",display_text:b.title,url:b.val}}else m==="list"?u.interactive={type:"list",body:r||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:g.slice(0,10).map(b=>({id:b.val,title:b.title.slice(0,24)}))}]}:u.interactive={type:"buttons",body:r||"Elige una opci\xF3n:",buttons:g.slice(0,3).map(b=>({id:b.val,title:b.title.slice(0,20)}))}}else if(i==="template"){let m=a.querySelector("#oct-tpl-select").value,r=a.querySelector("#oct-tpl-name").value.trim(),y=a.querySelector("#oct-tpl-lang").value.trim()||"es",g=a.querySelector("#oct-tpl-params").value.split(`
`).map(b=>b.trim()).filter(Boolean);if(!m&&!r){d.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}u.message_type="template",u.template=m?{id:m,body_parameters:g}:{name:r,language:y,body_parameters:g}}else if(i==="location"){let m=Number(a.querySelector("#oct-loc-lat").value),r=Number(a.querySelector("#oct-loc-lng").value);if(!Number.isFinite(m)||!Number.isFinite(r)){d.textContent="Ingresa latitud y longitud v\xE1lidas.";return}u.message_type="location",u.location={latitude:m,longitude:r,name:a.querySelector("#oct-loc-name").value.trim()||void 0,address:a.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let m=a.querySelector("#oct-ctc-name").value.trim(),r=a.querySelector("#oct-ctc-phone").value.trim();if(!m||!r){d.textContent="Nombre y tel\xE9fono son obligatorios.";return}let y=a.querySelector("#oct-ctc-email").value.trim(),g=a.querySelector("#oct-ctc-org").value.trim();u.message_type="contacts",u.contacts=[{name:{formatted_name:m,first_name:m.split(" ")[0]},phones:[{phone:r,type:"WORK"}],...y?{emails:[{email:y,type:"WORK"}]}:{},...g?{org:{company:g}}:{}}]}await le(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(u)}),o(),await e()}catch(u){d.textContent=u.message||"Error al enviar mensaje"}})}function Dt(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",a=>{a.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async a=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(a==="comments"){let o=(await le("/api/octuvia/comments?limit=25"))?.data||[];if(!o.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=o.map(s=>`
            <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>${U(s.author?.name||s.from?.name||"Usuario")}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);">${U(s.platform||"")} \xB7 ${U(s.status||"")}</span>
              </div>
              <p style="margin:0.35rem 0;">${U(s.text||s.message||"")}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(s.id)}" data-act="reply">Responder p\xFAblico</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(s.id)}" data-act="private">Responder DM</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(s.id)}" data-act="like">Me gusta</button>
                <button type="button" class="btn btn-secondary btn-sm js-cmt-action" data-id="${U(s.id)}" data-act="hide">Ocultar</button>
                <button type="button" class="btn btn-danger btn-sm js-cmt-action" data-id="${U(s.id)}" data-act="delete">Borrar</button>
              </div>
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let d=s.dataset.id,u=s.dataset.act;try{if(u==="reply"||u==="private"){let m=window.prompt(u==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!m)return;await le(`/api/octuvia/comments/${encodeURIComponent(d)}/${u==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:m})})}else u==="delete"?await le(`/api/octuvia/comments/${encodeURIComponent(d)}`,{method:"DELETE"}):await le(`/api/octuvia/comments/${encodeURIComponent(d)}/${u}`,{method:"POST"});n("comments")}catch(m){window.alert(m.message)}})})}else if(a==="mentions"){let o=(await le("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${U(s.author?.username||s.author?.name||s.id)}</strong> (${U(s.platform||"")})
                  <p style="margin:0.35rem 0;">${U(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${U(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let d=s.dataset.id,u=window.prompt("Respuesta a la menci\xF3n:");u&&await le(`/api/octuvia/mentions/${encodeURIComponent(d)}/replies`,{method:"POST",body:JSON.stringify({text:u})}).catch(m=>window.alert(m.message))})})}else if(a==="leads"){let o=(await le("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${U(s.id)}</strong> \xB7 Form: ${U(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${U(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(a==="conversions"){let o=(await le("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${U(s.event_name||s.id)}</strong> \u2014 Estado: ${U(s.status||"")} \xB7 Valor: ${U(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(a==="events"){let o=(await le("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${U(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${U(s.platform||"")} \xB7 ${U(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(a==="diagnostics"){let o=(await le("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${U(s.method||"")} ${U(s.path||"")}</strong> \xB7 HTTP ${U(s.status_code||s.status||"")} \xB7 <code>${U(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${U(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(a=>{a.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===a),i.classList.toggle("btn-secondary",i!==a)}),n(a.dataset.tab||"comments")})}),n("comments")}function Wn(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Vn(t,e=.992){return t/1e3*e/(1-e)}function Gn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Jn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",o=>{o.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let a=o=>{e.classList.contains("is-open")&&!e.contains(o.target)&&o.target!==t&&!t.contains(o.target)&&n()},i=o=>{o.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",a),document.addEventListener("keydown",i)}function Kn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,a=0,i=0,o=0,s=0,d=0,u=!1,m=!1,r=(g=!0)=>{e.style.transition=g?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",g=>{if(window.innerWidth>960||g.touches.length!==1)return;let b=g.touches[0];b.clientX>34||(n=!0,u=!1,m=!1,a=b.clientX,i=b.clientY,o=a,s=performance.now(),d=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",g=>{if(!n||g.touches.length!==1)return;let b=g.touches[0],E=b.clientX-a,w=b.clientY-i;if(!u){if(Math.abs(w)>Math.abs(E)&&Math.abs(w)>10){n=!1,r(!1);return}if(E>10&&Math.abs(E)>Math.abs(w)*1.2)u=!0,e.classList.add("is-edge-dragging");else return}let I=performance.now(),q=Math.max(1,I-s);d=(b.clientX-o)/q*1e3,o=b.clientX,s=I;let l=Math.max(0,E),M=Math.max(280,e.clientWidth||window.innerWidth),T=l>M*.85?M*.85+Wn(l-M*.85,M):l;!m&&T>M*.28&&(m=!0,Gn()),e.style.transform=`translate3d(${T}px, 0, 0)`},{passive:!0});let y=()=>{if(!n)return;if(n=!1,!u){r(!1);return}let g=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,o-a)+Vn(d,.99)>g*.34||d>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${g}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{r(!1),t()},210)):r(!0)};e.addEventListener("touchend",y,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,r(!0)},{passive:!0})}function Xn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,a=0,i=0,o=0,s=0;e.addEventListener("touchstart",u=>{if(u.touches.length!==1)return;let m=e.getBoundingClientRect(),r=u.touches[0];r.clientY-m.top>72||(n=!0,a=r.clientY,i=a,o=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",u=>{if(!n||u.touches.length!==1)return;let m=u.touches[0],r=m.clientY-a,y=performance.now(),g=Math.max(1,y-o);s=(m.clientY-i)/g*1e3,i=m.clientY,o=y;let b=Math.max(240,e.clientHeight||400),E=r<0?Wn(r,b,.25):r;e.style.transform=`translate3d(0, ${E}px, 0)`},{passive:!0});let d=()=>{if(!n)return;n=!1,i-a+Vn(s,.99)>110||s>540?(Gn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",d,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function rn(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let a=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(a&&a.length>=2)return(a[0][0]+a[1][0]).toUpperCase();if(a&&a.length===1)return a[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function Qn(t,e=new Date){let n=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let o=t.toLocaleDateString("es-PE",{weekday:"long"});return o.charAt(0).toUpperCase()+o.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function Yn(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function Ft(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function cn(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var so=1,ro=1,dt="emoji",xt="keyvalue",mn="favorites",co="tokens",na="tokens",lo="unicode",aa="count",uo="group",mo="order",oa="group-order",ln="eTag",Vt="url",Zn="skinTone",Et="readonly",pn="readwrite",ia="skinUnicodes",po="skinUnicodes",go="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",yo="en";function bo(t,e){let n=new Set,a=[];for(let i of t){let o=e(i);n.has(o)||(n.add(o),a.push(i))}return a}function ea(t){return bo(t,e=>e.unicode)}function fo(t){function e(n,a,i){let o=a?t.createObjectStore(n,{keyPath:a}):t.createObjectStore(n);if(i)for(let[s,[d,u]]of Object.entries(i))o.createIndex(s,d,{multiEntry:u});return o}e(xt),e(dt,lo,{[na]:[co,!0],[oa]:[[uo,mo]],[ia]:[po,!0]}),e(mn,void 0,{[aa]:[""]})}var dn={},Wt={},Gt={};function sa(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function ho(t){let e=await new Promise((n,a)=>{let i=indexedDB.open(t,so);dn[t]=i,i.onupgradeneeded=o=>{o.oldVersion<ro&&fo(i.result)},sa(n,a,i)});return e.onclose=()=>gn(t),e}function vo(t){return Wt[t]||(Wt[t]=ho(t)),Wt[t]}function Ze(t,e,n,a){return new Promise((i,o)=>{let s=t.transaction(e,n,{durability:"relaxed"}),d=typeof e=="string"?s.objectStore(e):e.map(m=>s.objectStore(m)),u;a(d,s,m=>{u=m}),s.oncomplete=()=>i(u),s.onerror=()=>o(s.error)})}function gn(t){let e=dn[t],n=e&&e.result;if(n){n.close();let a=Gt[t];if(a)for(let i of a)i()}delete dn[t],delete Wt[t],delete Gt[t]}function wo(t){return new Promise((e,n)=>{gn(t);let a=indexedDB.deleteDatabase(t);sa(e,n,a)})}function xo(t,e){let n=Gt[t];n||(n=Gt[t]=[]),n.push(e)}var Eo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function wt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||Eo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var ko=2;function ra(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=ko)}function To(t){return t.map(({annotation:n,emoticon:a,group:i,order:o,shortcodes:s,skins:d,tags:u,emoji:m,version:r})=>{let y=[...new Set(ra([...(s||[]).map(wt).flat(),...(u||[]).map(wt).flat(),...wt(n),a]))].sort(),g={annotation:n,group:i,order:o,tags:u,tokens:y,unicode:m,version:r};if(a&&(g.emoticon=a),s&&(g.shortcodes=s),d){g.skinTones=[],g.skinUnicodes=[],g.skinVersions=[];for(let{tone:b,emoji:E,version:w}of d)g.skinTones.push(b),g.skinUnicodes.push(E),g.skinVersions.push(w)}return g})}function ca(t,e,n,a){t[e](n).onsuccess=i=>a&&a(i.target.result)}function lt(t,e,n){ca(t,"get",e,n)}function la(t,e,n){ca(t,"getAll",e,n)}function yn(t){t.commit&&t.commit()}function $o(t,e){let n=t[0];for(let a=1;a<t.length;a++){let i=t[a];e(n)>e(i)&&(n=i)}return n}function da(t,e){let n=$o(t,i=>i.length),a=[];for(let i of n)t.some(o=>o.findIndex(s=>e(s)===e(i))===-1)||a.push(i);return a}async function So(t){return!await bn(t,xt,Vt)}async function Lo(t,e,n){let[a,i]=await Promise.all([ln,Vt].map(o=>bn(t,xt,o)));return a===n&&i===e}async function Mo(t,e){return Ze(t,dt,Et,(a,i,o)=>{let s,d=()=>{a.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=u=>{let m=u.target.result;for(let r of m)if(s=r.unicode,e(r))return o(r);if(m.length<50)return o();d()}};d()})}async function ua(t,e,n,a){{let i=To(e);await Ze(t,[dt,xt],pn,([o,s],d)=>{let u,m,r=0;function y(){++r===2&&g()}function g(){if(!(u===a&&m===n)){o.clear();for(let b of i)o.put(b);s.put(a,ln),s.put(n,Vt),yn(d)}}lt(s,ln,b=>{u=b,y()}),lt(s,Vt,b=>{m=b,y()})})}}async function Co(t,e){return Ze(t,dt,Et,(n,a,i)=>{let o=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);la(n.index(oa),o,i)})}async function ma(t,e){let n=ra(wt(e));return n.length?Ze(t,dt,Et,(a,i,o)=>{let s=[],d=()=>{s.length===n.length&&u()},u=()=>{let m=da(s,r=>r.unicode);o(m.sort((r,y)=>r.order<y.order?-1:1))};for(let m=0;m<n.length;m++){let r=n[m],y=m===n.length-1?IDBKeyRange.bound(r,r+"\uFFFF",!1,!0):IDBKeyRange.only(r);la(a.index(na),y,g=>{s.push(g),d()})}}):[]}async function jo(t,e){let n=await ma(t,e);return n.length?n.filter(a=>(a.shortcodes||[]).map(o=>o.toLowerCase()).includes(e.toLowerCase()))[0]||null:await Mo(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function Io(t,e){return Ze(t,dt,Et,(n,a,i)=>lt(n,e,o=>{if(o)return i(o);lt(n.index(ia),e,s=>i(s||null))}))}function bn(t,e,n){return Ze(t,e,Et,(a,i,o)=>lt(a,n,o))}function _o(t,e,n,a){return Ze(t,e,pn,(i,o)=>{i.put(a,n),yn(o)})}function Ao(t,e){return Ze(t,mn,pn,(n,a)=>lt(n,e,i=>{n.put((i||0)+1,e),yn(a)}))}function Bo(t,e,n){return n===0?[]:Ze(t,[mn,dt],Et,([a,i],o,s)=>{let d=[];a.index(aa).openCursor(void 0,"prev").onsuccess=u=>{let m=u.target.result;if(!m)return s(d);function r(b){if(d.push(b),d.length===n)return s(d);m.continue()}let y=m.primaryKey,g=e.byName(y);if(g)return r(g);lt(i,y,b=>{if(b)return r(b);m.continue()})}})}var Ut="";function Ho(t,e){let n=new Map;for(let i of t){let o=e(i);for(let s of o){let d=n;for(let m=0;m<s.length;m++){let r=s.charAt(m),y=d.get(r);y||(y=new Map,d.set(r,y)),d=y}let u=d.get(Ut);u||(u=[],d.set(Ut,u)),u.push(i)}}return(i,o)=>{let s=n;for(let m=0;m<i.length;m++){let r=i.charAt(m),y=s.get(r);if(y)s=y;else return[]}if(o)return s.get(Ut)||[];let d=[],u=[s];for(;u.length;){let r=[...u.shift().entries()].sort((y,g)=>y[0]<g[0]?-1:1);for(let[y,g]of r)y===Ut?d.push(...g):u.push(g)}return d}}var qo=["name","url"];function Po(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||qo.some(a=>!(a in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function ta(t){Po(t);let e=(g,b)=>g.name.toLowerCase()<b.name.toLowerCase()?-1:1,n=t.sort(e),i=Ho(t,g=>{let b=new Set;if(g.shortcodes)for(let E of g.shortcodes)for(let w of wt(E))b.add(w);return b}),o=g=>i(g,!0),s=g=>i(g,!1),d=g=>{let b=wt(g),E=b.map((w,I)=>(I<b.length-1?o:s)(w));return da(E,w=>w.name).sort(e)},u=new Map,m=new Map;for(let g of t){m.set(g.name.toLowerCase(),g);for(let b of g.shortcodes||[])u.set(b.toLowerCase(),g)}return{all:n,search:d,byShortcode:g=>u.get(g.toLowerCase()),byName:g=>m.get(g.toLowerCase())}}var Ro=typeof wrappedJSObject<"u";function Ct(t){if(!t)return t;if(Ro&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function pa(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Oo=["annotation","emoji","group","order","version"];function zo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Oo.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function ga(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function No(t){let e=await fetch(t,{method:"HEAD"});ga(e,t);let n=e.headers.get("etag");return pa(n),n}async function un(t){let e=await fetch(t);ga(e,t);let n=e.headers.get("etag");pa(n);let a=await e.json();return zo(a),[n,a]}function Do(t){for(var e="",n=new Uint8Array(t),a=n.byteLength,i=-1;++i<a;)e+=String.fromCharCode(n[i]);return e}function Fo(t){for(var e=t.length,n=new ArrayBuffer(e),a=new Uint8Array(n),i=-1;++i<e;)a[i]=t.charCodeAt(i);return n}async function ya(t){let e=JSON.stringify(t),n=Fo(e),a=await crypto.subtle.digest("SHA-1",n),i=Do(a);return btoa(i)}async function Uo(t,e){let n,a=await No(e);if(!a){let i=await un(e);a=i[0],n=i[1],a||(a=await ya(n))}await Lo(t,e,a)||(n||(n=(await un(e))[1]),await ua(t,n,e,a))}async function Wo(t,e){let[n,a]=await un(e);n||(n=await ya(a)),await ua(t,a,e,n)}async function Vo(t,e){try{await Uo(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var jt=class{constructor({dataSource:e=go,locale:n=yo,customEmoji:a=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=ta(a),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await vo(this._dbName);xo(this._dbName,this._clear);let n=this.dataSource;await So(e)?await Wo(e,n):this._lazyUpdate=Vo(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return cn(e),await this.ready(),ea(await Co(this._db,e)).map(Ct)}async getEmojiBySearchQuery(e){Ft(e),await this.ready();let n=this._custom.search(e),a=ea(await ma(this._db,e)).map(Ct);return[...n,...a]}async getEmojiByShortcode(e){Ft(e),await this.ready();let n=this._custom.byShortcode(e);return n||Ct(await jo(this._db,e))}async getEmojiByUnicodeOrName(e){Ft(e),await this.ready();let n=this._custom.byName(e);return n||Ct(await Io(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await bn(this._db,xt,Zn)||0}async setPreferredSkinTone(e){return cn(e),await this.ready(),_o(this._db,xt,Zn,e)}async incrementFavoriteEmojiCount(e){return Ft(e),await this.ready(),Ao(this._db,e)}async getTopFavoriteEmoji(e){return cn(e),await this.ready(),(await Bo(this._db,this._custom,e)).map(Ct)}set customEmoji(e){this._custom=ta(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await gn(this._dbName)}async delete(){await this._shutdown(),await wo(this._dbName)}};var Tn=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),fn=Tn.slice(1),Go=2,ba=6,$a=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function fa(t){return t.unicode.includes("\u200D")}var Jo={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},Ko=1e3,Xo="\u{1F590}\uFE0F",Qo=8,Yo=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],Sa='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Zo=(t,e)=>t<e?-1:t>e?1:0,ha=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let a=n.getContext("2d",{willReadFrequently:!0});return a.textBaseline="top",a.font=`100px ${Sa}`,a.fillStyle=e,a.scale(.01,.01),a.fillText(t,0,0),a.getImageData(0,0,1,1).data},ei=(t,e)=>{let n=[...t].join(","),a=[...e].join(",");return n===a&&!n.startsWith("0,0,0,")};function ti(t){let e=ha(t,"#000"),n=ha(t,"#fff");return e&&n&&ei(e,n)}function ni(){let t=Object.entries(Jo);try{for(let[e,n]of t)if(ti(e))return n}catch{}return t[0][1]}var hn,vn=()=>(hn||(hn=new Promise(t=>$a(()=>t(ni())))),hn),$n=new Map,ai="\uFE0F",oi="\uD83C",ii="\u200D",si=127995,ri=57339;function ci(t,e){if(e===0)return t;let n=t.indexOf(ii);return n!==-1?t.substring(0,n)+String.fromCodePoint(si+e-1)+t.substring(n):(t.endsWith(ai)&&(t=t.substring(0,t.length-1)),t+oi+String.fromCodePoint(ri+e-1))}function Xe(t){t.preventDefault(),t.stopPropagation()}function wn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function La(t,e){let n=new Set,a=[];for(let i of t){let o=e(i);n.has(o)||(n.add(o),a.push(i))}return a}function li(t,e){let n=a=>{let i={};for(let o of a)typeof o.tone=="number"&&o.version<=e&&(i[o.tone]=o.unicode);return i};return t.map(({unicode:a,skins:i,shortcodes:o,url:s,name:d,category:u,annotation:m})=>({unicode:a,name:d,shortcodes:o,url:s,category:u,annotation:m,id:a||d,skins:i&&n(i)}))}var Kt=requestAnimationFrame,di=typeof ResizeObserver=="function";function ui(t,e,n){let a;di?(a=new ResizeObserver(n),a.observe(t)):Kt(n),e.addEventListener("abort",()=>{a&&a.disconnect()})}function va(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var mi="\u{1F600}",xn,ut;function wa(t,e,n){let a=va(e);if(!a){if(!ut){ut=n.cloneNode(!0);let i=getComputedStyle(n);for(let o of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])ut.style.setProperty(o,i.getPropertyValue(o),"important")}try{return document.body.appendChild(ut),ut.firstChild.nodeValue=t,va(ut)}finally{ut.remove()}}return a}function pi(t,e,n){let a=!0;for(let i of t){let o=n(i);if(!o)continue;typeof xn>"u"&&(xn=wa(mi,e,e));let d=wa(i.unicode,o,e)/1.8<xn;$n.set(i.unicode,d),d||(a=!1)}return a}function gi(t){return La(t,e=>e)}function yi(t){t&&(t.scrollTop=0)}function It(t,e,n){let a=t.get(e);return a||(a=n(),t.set(e,a)),a}function xa(t){return""+t}function bi(t){let e=document.createElement("template");return e.innerHTML=t,e}var fi=new WeakMap,hi=new WeakMap,vi=Symbol("un-keyed"),wi="replaceChildren"in Element.prototype;function xi(t,e){wi?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function Ei(t,e){let n=t.firstChild,a=0;for(;n;){if(e[a]!==n)return!0;n=n.nextSibling,a++}return a!==e.length}function ki(t,e){let{targetNode:n}=e,{targetParentNode:a}=e,i=!1;a?i=Ei(a,t):(i=!0,e.targetNode=void 0,e.targetParentNode=a=n.parentNode),i&&xi(a,t)}function Ti(t,e){for(let n of e){let{targetNode:a,currentExpression:i,binding:{expressionIndex:o,attributeName:s,attributeValuePre:d,attributeValuePost:u}}=n,m=t[o];if(i!==m)if(n.currentExpression=m,s)if(m===null)a.removeAttribute(s);else{let r=d+xa(m)+u;a.setAttribute(s,r)}else{let r;Array.isArray(m)?ki(m,n):m instanceof Element?(r=m,a.replaceWith(r)):a.nodeValue=xa(m),r&&(n.targetNode=r)}}}function $i(t){let e="",n=!1,a=!1,i=-1,o=new Map,s=[],d=0;for(let m=0,r=t.length;m<r;m++){let y=t[m];if(e+=y.slice(d),m===r-1)break;for(let l=0;l<y.length;l++)switch(y.charAt(l)){case"<":{y.charAt(l+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,a=!1;break}case"=":{a=!0;break}}let g=s[s.length-1],b=It(o,g,()=>[]),E,w,I;if(a){let l=/(\S+)="?([^"=]*)$/.exec(y);E=l[1],w=l[2];let M=/^([^">]*)("?)/.exec(t[m+1]);I=M[1],e=e.slice(0,-1*l[0].length),d=M[0].length}else d=0;let q={attributeName:E,attributeValuePre:w,attributeValuePost:I,expressionIndex:m};b.push(q),!n&&!a&&(e+=" ")}return{template:bi(e),elementsToBindings:o}}function Ea(t,e,n){for(let a=0;a<t.length;a++){let i=t[a],o=i.attributeName?e:e.firstChild,s={binding:i,targetNode:o,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function Si(t,e){let n=[],a;if(e.size===1&&(a=e.get(0)))Ea(a,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),o=t,s=-1;do{let d=e.get(++s);d&&Ea(d,o,n)}while(o=i.nextNode())}return n}function Li(t){let{template:e,elementsToBindings:n}=It(fi,t,()=>$i(t)),a=e.cloneNode(!0).content.firstElementChild,i=Si(a,n);return function(s){return Ti(s,i),a}}function Mi(t){let e=It(hi,t,()=>new Map),n=vi;function a(o,...s){let d=It(e,o,()=>new Map);return It(d,n,()=>Li(o))(s)}function i(o,s,d){return o.map((u,m)=>{let r=n;n=d(u);try{return s(u,m)}finally{n=r}})}return{map:i,html:a}}function Ci(t,e,n,a,i,o,s,d,u){let{labelWithSkin:m,titleForEmoji:r,unicodeWithSkin:y}=n,{html:g,map:b}=Mi(e);function E(l,M,T){return b(l,(_,$)=>g`<button role="${M?"option":"menuitem"}" aria-selected="${M?$===e.activeSearchItem:null}" aria-label="${m(_,e.currentSkinTone)}" title="${r(_)}" class="${"emoji"+(M&&$===e.activeSearchItem?" active":"")+(_.unicode?"":" custom-emoji")}" id="${`${T}-${_.id}`}" style="${_.unicode?null:`--custom-emoji-background: url(${JSON.stringify(_.url)})`}">${_.unicode?y(_,e.currentSkinTone):""}</button>`,_=>`${T}-${_.id}`)}let I=g`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${b(e.skinTones,(l,M)=>g`<div id="skintone-${M}" class="emoji ${M===e.activeSkinTone?"active":""}" aria-selected="${M===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[M]}" aria-label="${e.i18n.skinTones[M]}">${l}</div>`,l=>l)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${b(e.groups,l=>g`<button role="tab" class="nav-button" aria-controls="tab-${l.id}" aria-label="${e.i18n.categories[l.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===l.id}" title="${e.i18n.categories[l.name]}" data-group-id="${l.id}"><div class="nav-emoji emoji">${l.emoji}</div></button>`,l=>l.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${b(e.currentEmojisWithCategories,(l,M)=>g`<div><div id="menu-label-${M}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:l.category?l.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${M!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(l.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${M}" id="${e.searchMode?"search-results":null}">${E(l.emojis,e.searchMode,"emo")}</div></div>`,l=>l.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${E(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,q=(l,M)=>{for(let T of t.querySelectorAll(`[${l}]`))M(T,T.getAttribute(l))};if(u){t.appendChild(I);for(let l of["click","focusout","input","keydown","keyup"])q(`data-on-${l}`,(M,T)=>{M.addEventListener(l,a[T])});q("data-ref",(l,M)=>{o[M]=l}),s.addEventListener("abort",()=>{t.removeChild(I)})}q("data-action",(l,M)=>{let T=d.get(M);T||d.set(M,T=new WeakSet),T.has(l)||(T.add(l),i[M](l))})}var Xt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function ji(t){let e=!1,n,a=new Map,i=new Set,o,s=()=>{if(e)return;let m=[...i];i.clear();try{for(let r of m)r()}finally{o=!1,i.size&&(o=!0,Xt(s))}},d=new Proxy({},{get(m,r){if(n){let y=a.get(r);y||(y=new Set,a.set(r,y)),y.add(n)}return m[r]},set(m,r,y){if(m[r]!==y){m[r]=y;let g=a.get(r);if(g){for(let b of g)i.add(b);o||(o=!0,Xt(s))}}return!0}}),u=m=>{let r=()=>{let y=n;n=r;try{return m()}finally{n=y}};return r()};return t.addEventListener("abort",()=>{e=!0}),{state:d,createEffect:u}}function En(t,e,n){if(t.length!==e.length)return!1;for(let a=0;a<t.length;a++)if(!n(t[a],e[a]))return!1;return!0}var ka=new WeakMap;function Ii(t,e,n){{let a=t.closest(".tabpanel"),i=ka.get(a);i||(i=new IntersectionObserver(n,{root:a,rootMargin:"50% 0px 50% 0px",threshold:0}),ka.set(a,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var kn=[],{assign:Jt}=Object;function _i(t,e){let n={},a=new AbortController,i=a.signal,{state:o,createEffect:s}=ji(i),d=new Map;Jt(o,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Jt(o,e),Jt(o,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Qo,isRtl:!1,currentGroupIndex:0,groups:fn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{o.currentGroup!==o.groups[o.currentGroupIndex]&&(o.currentGroup=o.groups[o.currentGroupIndex])});let u=L=>{t.getElementById(L).focus()},m=L=>t.getElementById(`emo-${L.id}`),r=(L,H)=>{n.rootElement.dispatchEvent(new CustomEvent(L,{detail:H,bubbles:!0,composed:!0}))},y=(L,H)=>L.id===H.id,g=(L,H)=>{let{category:O,emojis:Q}=L,{category:ve,emojis:ke}=H;return O!==ve?!1:En(Q,ke,y)},b=L=>{En(o.currentEmojis,L,y)||(o.currentEmojis=L)},E=L=>{o.searchMode!==L&&(o.searchMode=L)},w=L=>{En(o.currentEmojisWithCategories,L,g)||(o.currentEmojisWithCategories=L)},I=(L,H)=>H&&L.skins&&L.skins[H]||L.unicode,M={labelWithSkin:(L,H)=>gi([L.name||I(L,H),L.annotation,...L.shortcodes||kn].filter(Boolean)).join(", "),titleForEmoji:L=>L.annotation||(L.shortcodes||kn).join(", "),unicodeWithSkin:I},T={onClickSkinToneButton:Re,onEmojiClick:Pe,onNavClick:qe,onNavKeydown:Ge,onSearchKeydown:v,onSkinToneOptionsClick:$e,onSkinToneOptionsFocusOut:it,onSkinToneOptionsKeydown:ee,onSkinToneOptionsKeyup:re,onSearchInput:Qe},_={calculateEmojiGridStyle:Z,updateOnIntersection:W},$=!0;s(()=>{Ci(t,o,M,T,_,n,i,d,$),$=!1}),o.emojiVersion||vn().then(L=>{L||(o.message=o.i18n.emojiUnsupportedMessage)}),s(()=>{async function L(){let H=!1,O=setTimeout(()=>{H=!0,o.message=o.i18n.loadingMessage},Ko);try{await o.database.ready(),o.databaseLoaded=!0}catch(Q){console.error(Q),o.message=o.i18n.networkErrorMessage}finally{clearTimeout(O),H&&(H=!1,o.message="")}}o.database&&L()}),s(()=>{o.pickerStyle=`
      --num-groups: ${o.groups.length}; 
      --indicator-opacity: ${o.searchMode?0:1}; 
      --num-skintones: ${ba};`}),s(()=>{o.customEmoji&&o.database&&B()}),s(()=>{o.customEmoji&&o.customEmoji.length?o.groups!==Tn&&(o.groups=Tn):o.groups!==fn&&(o.currentGroupIndex&&o.currentGroupIndex--,o.groups=fn)}),s(()=>{async function L(){o.databaseLoaded&&(o.currentSkinTone=await o.database.getPreferredSkinTone())}L()}),s(()=>{o.skinTones=Array(ba).fill().map((L,H)=>ci(o.skinToneEmoji,H))}),s(()=>{o.skinToneButtonText=o.skinTones[o.currentSkinTone]}),s(()=>{o.skinToneButtonLabel=o.i18n.skinToneLabel.replace("{skinTone}",o.i18n.skinTones[o.currentSkinTone])}),s(()=>{async function L(){let{database:H}=o,O=(await Promise.all(Yo.map(Q=>H.getEmojiByUnicodeOrName(Q)))).filter(Boolean);o.defaultFavoriteEmojis=O}o.databaseLoaded&&L()});function B(){let{customEmoji:L,database:H}=o,O=L||kn;H.customEmoji!==O&&(H.customEmoji=O)}s(()=>{async function L(){B();let{database:H,defaultFavoriteEmojis:O,numColumns:Q}=o,ve=await H.getTopFavoriteEmoji(Q),ke=await Ne(La([...ve,...O],Se=>Se.unicode||Se.name).slice(0,Q));o.currentFavorites=ke}o.databaseLoaded&&o.defaultFavoriteEmojis&&L()});function Z(L){ui(L,i,()=>{{let H=getComputedStyle(n.rootElement),O=parseInt(H.getPropertyValue("--num-columns"),10),Q=H.getPropertyValue("direction")==="rtl";o.numColumns=O,o.isRtl=Q}})}function W(L){Ii(L,i,H=>{for(let{target:O,isIntersecting:Q}of H)O.classList.toggle("onscreen",Q)})}s(()=>{async function L(){let{searchText:H,currentGroup:O,databaseLoaded:Q,customEmoji:ve}=o;if(!Q)o.currentEmojis=[],o.searchMode=!1;else if(H.length>=Go){let ke=await J(H);o.searchText===H&&(b(ke),E(!0))}else{let{id:ke}=O;if(ke!==-1||ve&&ve.length){let Se=await Y(ke);o.currentGroup.id===ke&&(b(Se),E(!1))}}}L()});let ie=()=>{Kt(()=>yi(n.tabpanelElement))};s(()=>{let{currentEmojis:L,emojiVersion:H}=o,O=L.filter(Q=>Q.unicode).filter(Q=>fa(Q)&&!$n.has(Q.unicode));if(!H&&O.length)b(L),Kt(()=>xe(O));else{let Q=H?L:L.filter(Me);b(Q),ie()}});function xe(L){pi(L,n.baselineEmoji,m)?ie():o.currentEmojis=[...o.currentEmojis]}function Me(L){return!L.unicode||!fa(L)||$n.get(L.unicode)}async function te(L){let H=o.emojiVersion||await vn();return L.filter(({version:O})=>!O||O<=H)}async function Ne(L){return li(L,o.emojiVersion||await vn())}async function Y(L){let H=L===-1?o.customEmoji:await o.database.getEmojiByGroup(L);return Ne(await te(H))}async function J(L){return Ne(await te(await o.database.getEmojiBySearchQuery(L)))}s(()=>{}),s(()=>{function L(){let{searchMode:O,currentEmojis:Q}=o;if(O)return[{category:"",emojis:Q}];let ve=new Map;for(let ke of Q){let Se=ke.category||"",We=ve.get(Se);We||(We=[],ve.set(Se,We)),We.push(ke)}return[...ve.entries()].map(([ke,Se])=>({category:ke,emojis:Se})).sort((ke,Se)=>o.customCategorySorting(ke.category,Se.category))}let H=L();w(H)}),s(()=>{o.activeSearchItemId=o.activeSearchItem!==-1&&o.currentEmojis[o.activeSearchItem].id}),s(()=>{let{rawSearchText:L}=o;$a(()=>{o.searchText=(L||"").trim(),o.activeSearchItem=-1})});function v(L){if(!o.searchMode||!o.currentEmojis.length)return;let H=O=>{Xe(L),o.activeSearchItem=wn(O,o.activeSearchItem,o.currentEmojis)};switch(L.key){case"ArrowDown":return H(!1);case"ArrowUp":return H(!0);case"Enter":if(o.activeSearchItem===-1)o.activeSearchItem=0;else return Xe(L),ye(o.currentEmojis[o.activeSearchItem].id)}}function qe(L){let{target:H}=L,O=H.closest(".nav-button");if(!O)return;let Q=parseInt(O.dataset.groupId,10);n.searchElement.value="",o.rawSearchText="",o.searchText="",o.activeSearchItem=-1,o.currentGroupIndex=o.groups.findIndex(ve=>ve.id===Q)}function Ge(L){let{target:H,key:O}=L,Q=ve=>{ve&&(Xe(L),ve.focus())};switch(O){case"ArrowLeft":return Q(H.previousElementSibling);case"ArrowRight":return Q(H.nextElementSibling);case"Home":return Q(H.parentElement.firstElementChild);case"End":return Q(H.parentElement.lastElementChild)}}async function pe(L){let H=await o.database.getEmojiByUnicodeOrName(L),O=[...o.currentEmojis,...o.currentFavorites].find(ve=>ve.id===L),Q=O.unicode&&I(O,o.currentSkinTone);return await o.database.incrementFavoriteEmojiCount(L),{emoji:H,skinTone:o.currentSkinTone,...Q&&{unicode:Q},...O.name&&{name:O.name}}}async function ye(L){let H=pe(L);r("emoji-click-sync",H),r("emoji-click",await H)}function Pe(L){let{target:H}=L;if(!H.classList.contains("emoji"))return;Xe(L);let O=H.id.substring(4);ye(O)}function Ie(L){o.currentSkinTone=L,o.skinTonePickerExpanded=!1,u("skintone-button"),r("skin-tone-change",{skinTone:L}),o.database.setPreferredSkinTone(L)}function $e(L){let{target:{id:H}}=L,O=H&&H.match(/^skintone-(\d)/);if(!O)return;Xe(L);let Q=parseInt(O[1],10);Ie(Q)}function Re(L){o.skinTonePickerExpanded=!o.skinTonePickerExpanded,o.activeSkinTone=o.currentSkinTone,o.skinTonePickerExpanded&&(Xe(L),Kt(()=>u("skintone-list")))}s(()=>{o.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{o.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):o.skinTonePickerExpandedAfterAnimation=!1});function ee(L){if(!o.skinTonePickerExpanded)return;let H=async O=>{Xe(L),o.activeSkinTone=O};switch(L.key){case"ArrowUp":return H(wn(!0,o.activeSkinTone,o.skinTones));case"ArrowDown":return H(wn(!1,o.activeSkinTone,o.skinTones));case"Home":return H(0);case"End":return H(o.skinTones.length-1);case"Enter":return Xe(L),Ie(o.activeSkinTone);case"Escape":return Xe(L),o.skinTonePickerExpanded=!1,u("skintone-button")}}function re(L){if(o.skinTonePickerExpanded&&L.key===" ")return Xe(L),Ie(o.activeSkinTone)}async function it(L){let{relatedTarget:H}=L;(!H||H.id!=="skintone-list")&&(o.skinTonePickerExpanded=!1)}function Qe(L){o.rawSearchText=L.target.value}return{$set(L){Jt(o,L)},$destroy(){a.abort()}}}var Ai="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Bi="en",Hi={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},qi=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',Ma=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Pi=`:host{--emoji-font-family:${Sa}}`,kt=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=qi+Pi,this.shadowRoot.appendChild(n),this._ctx={locale:Bi,dataSource:Ai,skinToneEmoji:Xo,customCategorySorting:Zo,customEmoji:null,i18n:Hi,emojiVersion:null,...e};for(let a of Ma)a!=="database"&&Object.prototype.hasOwnProperty.call(this,a)&&(this._ctx[a]=this[a],delete this[a]);this._dbFlush()}connectedCallback(){Ta(this),this._cmp||(this._cmp=_i(this.shadowRoot,this._ctx))}disconnectedCallback(){Ta(this),Xt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,a){this._set(e.replace(/-([a-z])/g,(i,o)=>o.toUpperCase()),e==="emoji-version"?parseFloat(a):a)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:a}=this._ctx;(!a||a.locale!==e||a.dataSource!==n)&&this._set("database",new jt({locale:e,dataSource:n}))}_dbFlush(){Xt(()=>this._dbCreate())}},Ca={};for(let t of Ma)Ca[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(kt.prototype,Ca);function Ta(t){t instanceof kt||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",kt);var ja={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var Ia="omnichannel-floating-context-menu";function mt(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function He(){document.getElementById(Ia)?.remove()}function _a(t,e,n){He();let a=document.createElement("div");a.id=Ia,a.className="omni-ctx-menu",a.setAttribute("role","menu"),a.innerHTML=n,a.style.visibility="hidden",a.style.left=`${t}px`,a.style.top=`${e}px`,document.body.appendChild(a);let i=a.getBoundingClientRect(),o=window.innerWidth,s=window.innerHeight,d=t,u=e;d+i.width>o-12&&(d=Math.max(12,o-i.width-12)),u+i.height>s-12&&(u=Math.max(12,s-i.height-12)),a.style.left=`${d}px`,a.style.top=`${u}px`,a.style.visibility="visible",a.addEventListener("click",y=>y.stopPropagation()),a.addEventListener("contextmenu",y=>y.preventDefault());let m=()=>{He(),document.removeEventListener("click",m),document.removeEventListener("scroll",m,!0),document.removeEventListener("keydown",r)},r=y=>{y.key==="Escape"&&m()};return setTimeout(()=>{document.addEventListener("click",m),document.addEventListener("scroll",m,!0),document.addEventListener("keydown",r)},0),a}function Aa(t,e,n){let{conv:a,tags:i,users:o,apiFetch:s,refreshInbox:d}=n,u=a.conversation_status==="closed",m=Number(a.unread_count||0)>0,r=new Set(Array.isArray(a.tags)?a.tags:[]),y=i.filter(w=>w.scope==="chat"||w.scope==="both"),g=o.length>0?o.map(w=>{let I=String(w.full_name||w.name||"Agente"),q=a.assigned_to_user_id===String(w.id)||a.assigned_to_name===I;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${q?"is-active":""}" data-uid="${mt(w.id)}" data-uname="${mt(I)}">
                <i class="${q?"ri-check-line":"ri-user-line"}"></i>
                <span>${mt(I)}</span>
              </button>
            `}).join("")+(a.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',b=y.length>0?y.map(w=>{let I=r.has(w.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${I?"is-active":""}" data-tag="${mt(w.name)}">
                <span class="omni-ctx-tag-dot" style="background:${mt(w.color||"#3b82f6")};"></span>
                <span style="flex:1;">${mt(w.name)}</span>
                ${I?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',E=_a(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${u?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${u?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${a.assigned_to_name?` (${mt(a.assigned_to_name)})`:""}</span>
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
    `);E.querySelectorAll(".js-ctx-open-sub").forEach(w=>{w.addEventListener("click",I=>{I.stopPropagation();let q=w.dataset.sub;E.querySelectorAll(".omni-ctx-submenu").forEach(l=>{let M=l;M.id===`ctx-sub-${q}`?M.style.display=M.style.display==="flex"?"none":"flex":M.style.display="none"})})}),E.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{He();try{let w=u?"open":"closed";await s(`/api/inbox/conversations/${a.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:w})}),j(w==="closed"?"Chat archivado":"Chat desarchivado",a.contact_name,"success"),await d()}catch(w){j("Error",w.message,"danger")}}),E.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{He();try{let w=m?`/api/inbox/conversations/${a.id}/read`:`/api/inbox/conversations/${a.id}/unread`;await s(w,{method:"POST"}),j(m?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",a.contact_name,"info"),await d()}catch(w){j("Error",w.message,"danger")}}),E.querySelectorAll(".js-ctx-assign-agent").forEach(w=>{w.addEventListener("click",async()=>{let I=w.dataset.uid||"",q=w.dataset.uname||"";He();try{await s(`/api/inbox/conversations/${a.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:I,user_name:q})}),j(q?`Asignado a ${q}`:"Asignaci\xF3n removida",a.contact_name,"success"),await d()}catch(l){j("Error asignando chat",l.message,"danger")}})}),E.querySelectorAll(".js-ctx-toggle-tag").forEach(w=>{w.addEventListener("click",async()=>{let I=w.dataset.tag||"";if(I){r.has(I)?r.delete(I):r.add(I),He();try{await s(`/api/inbox/conversations/${a.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(r)})}),j("Etiquetas actualizadas",a.contact_name,"success"),await d()}catch(q){j("Error actualizando etiquetas",q.message,"danger")}}})}),E.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(He(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${a.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${a.id}`,{method:"DELETE"}),j("Conversaci\xF3n eliminada",a.contact_name,"success"),await d()}catch(w){j("Error eliminando chat",w.message,"danger")}})}function Ba(t,e,n){let{conv:a,msg:i,apiFetch:o,refreshInbox:s,onReply:d,onForward:u,onOpenNotesWithDraft:m}=n,r=Number(a.pinned_message_id||0)===Number(i.id),g=_a(t,e,`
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
        <i class="${r?"ri-unpin-line":"ri-pushpin-line"}"></i>
        <span>${r?"Desfijar":"Fijar"}</span>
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
    `);g.querySelectorAll(".js-ctx-msg-react").forEach(b=>{b.addEventListener("click",async()=>{let E=b.dataset.emoji||"";if(He(),!!E)try{await o(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:E})}),await s()}catch(w){j("Error al reaccionar",w.message,"danger")}})}),g.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{He(),d(i)}),g.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{He();let b=String(i.body||"").trim();if(!b){j("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(b),j("Copiado","Texto copiado al portapapeles.","success")}catch{j("No se pudo copiar",b,"info")}}),g.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{He(),u(i)}),g.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{He();try{await o(`/api/inbox/conversations/${a.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:r?null:i.id,body:r?"":i.body||"[Archivo adjunto]"})}),j(r?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(b){j("Error fijando mensaje",b.message,"danger")}}),g.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{He();let b=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(b){b.classList.toggle("is-selected-msg");let E=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;j(E>0?`${E} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),g.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{He();let b=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!b||!b.trim()))try{await o(`/api/inbox/conversations/${a.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${b.trim()}`})}),j("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),m("")}catch(E){j("Error guardando recordatorio",E.message,"danger")}}),g.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{He();let b=String(i.body||"").trim();m(b?`Ref. mensaje: "${b.slice(0,120)}"
`:"")})}function he(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ha(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Ri(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let a=new Date,i=(a.getFullYear()-n.getFullYear())*12+(a.getMonth()-n.getMonth());return Math.max(1,i)}function qa(t){let{conv:e,customer:n,activeTab:a,tags:i,notes:o,draftNote:s=""}=t,d=new Set(Array.isArray(e.tags)?e.tags:[]),u=i.filter(E=>E.scope==="chat"||E.scope==="both"),m=n?Ri(n):0,r=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',y=`
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <div class="crm-rp-avatar" style="background:${he(e.avatar_color||"#2563eb")};">
            ${he((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}
          </div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${he(n?.fullName||e.contact_name)}</strong>
              ${r}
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
              ${he(n?.serviceName||n?.planName||"Sin plan")}
            </strong>
          </div>
          ${n?.servicePrice?`<span class="crm-rp-plan-price">${Ha(n.servicePrice)}/mes</span>`:""}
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
          <span><i class="ri-ticket-2-line"></i> Historial de Tickets</span>
          <span class="crm-rp-count-pill" id="crm-rp-tickets-count">\u2026</span>
        </div>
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
          <span class="crm-rp-count-pill">${d.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${u.length>0?u.map(E=>{let w=d.has(E.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${w?"is-active":""}"
                        data-tag="${he(E.name)}"
                        style="--tag-c:${he(E.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${he(E.name)}</span>
                        ${w?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
                      </button>
                    `}).join(""):'<div class="crm-rp-empty">No hay etiquetas creadas. Cr\xE9alas en Opciones &rarr; Etiquetas.</div>'}
        </div>
      </div>

      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-sticky-note-line"></i> Notas y recordatorios</span>
          <span class="crm-rp-count-pill">${o.length}</span>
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
          ${o.length>0?o.map(E=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${he(E.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${he(E.author_name||"Agente")} \xB7 ${E.created_at?new Date(E.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
                    <button type="button" class="crm-rp-note-del js-crm-rp-del-note" data-note-id="${E.id}" title="Eliminar nota">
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
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${a==="profile"?"active":""}" data-tab="profile" role="tab" aria-selected="${a==="profile"}">
          <i class="ri-receipt-line"></i> Perfil
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${a==="tickets"?"active":""}" data-tab="tickets" role="tab" aria-selected="${a==="tickets"}">
          <i class="ri-ticket-2-line"></i> Tickets
        </button>
        <button type="button" class="crm-rp-tab js-crm-rp-tab ${a==="notes"?"active":""}" data-tab="notes" role="tab" aria-selected="${a==="notes"}">
          <i class="ri-price-tag-3-line"></i> Notas
        </button>
      </div>

      <div class="chat-side-drawer-body crm-rp-body">
        ${a==="profile"?y:a==="tickets"?g:b}
      </div>
    </aside>
  `}function Pa(t){let{conv:e,customer:n,apiFetch:a,refreshInbox:i,onSwitchTab:o,onClose:s}=t,d=document.getElementById("crm-right-panel");if(!d)return;d.querySelector("#btn-close-side-drawer")?.addEventListener("click",s),d.querySelectorAll(".js-crm-rp-tab").forEach(m=>{m.addEventListener("click",()=>{let r=m.dataset.tab||"profile";o(r)})}),d.querySelectorAll(".js-crm-rp-toggle-tag").forEach(m=>{m.addEventListener("click",async()=>{let r=m.dataset.tag||"";if(!r)return;let y=new Set(Array.isArray(e.tags)?e.tags:[]);y.has(r)?y.delete(r):y.add(r);try{await a(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(y)})}),await i()}catch(g){j("Error actualizando etiquetas",g.message,"danger")}})}),d.querySelector("#crm-rp-note-form")?.addEventListener("submit",async m=>{m.preventDefault();let r=d.querySelector("#crm-rp-note-input"),y=String(r?.value||"").trim();if(y)try{await a(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:y})}),r&&(r.value=""),j("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await i()}catch(g){j("Error guardando nota",g.message,"danger")}}),d.querySelectorAll(".js-crm-rp-del-note").forEach(m=>{m.addEventListener("click",async()=>{let r=Number(m.dataset.noteId);if(r)try{await a(`/api/inbox/notes/${r}`,{method:"DELETE"}),await i()}catch(y){j("Error eliminando nota",y.message,"danger")}})}),(async()=>{let m=document.getElementById("crm-rp-invoices-list"),r=document.getElementById("crm-rp-invoices-count"),y=document.getElementById("crm-rp-tickets-list"),g=document.getElementById("crm-rp-tickets-count"),b=document.getElementById("crm-rp-kpi-tickets");if(m)if(!n?.id)m.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',r&&(r.textContent="0");else try{let E=await a(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),w=Array.isArray(E?.data)?E.data:[];r&&(r.textContent=String(w.length)),w.length===0?m.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':m.innerHTML=w.slice(0,12).map(I=>{let q=String(I.status||"pending").toLowerCase(),l=q==="paid"?"is-ok":q==="overdue"?"is-danger":"is-warn",M=q==="paid"?"Pagado":q==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${he(I.period||I.invoiceNumber||`Recibo #${I.id}`)}</strong>
                      <div class="crm-rp-row-sub">${he(I.invoiceNumber||"")}${I.dueDate?` \xB7 Vence ${he(String(I.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${Ha(I.amount??I.total??0)}</div>
                      <span class="crm-rp-badge ${l}">${M}</span>
                    </div>
                  </div>
                `}).join("")}catch{m.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[E,w]=await Promise.all([a("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?a(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),q=(Array.isArray(E?.tickets)?E.tickets:[]).filter($=>Number($.conversation_id)===Number(e.id)||n?.id&&Number($.customer_id)===Number(n.id)),l=Array.isArray(w?.data)?w.data:[],M=n?.id?l.filter($=>Number($.customerId)===Number(n.id)||n.fullName&&String($.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],T=[...q.map($=>({code:`TKT-${$.id}`,subject:$.subject||$.category||"Ticket de soporte",detail:$.description||"",status:String($.status||"open"),priority:String($.priority||"normal"),date:$.created_at||""})),...M.map($=>({code:$.orderCode||`ORD-${$.id}`,subject:$.title||$.type||"Orden t\xE9cnica",detail:$.notes||$.address||"",status:String($.status||"pending"),priority:String($.priority||"normal"),date:$.createdAt||""}))],_=T.filter($=>!["closed","resolved","completed","cancelled","rejected"].includes($.status.toLowerCase())).length;b&&(b.textContent=T.length>0?`${T.length} (${_} ab.)`:"0"),g&&(g.textContent=String(T.length)),y&&(T.length===0?y.innerHTML='<div class="crm-rp-empty">No hay tickets de soporte registrados para este cliente.</div>':y.innerHTML=T.map($=>{let B=$.status.toLowerCase(),W=["closed","resolved","completed"].includes(B)?"is-ok":B==="urgent"||$.priority==="high"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:4px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${he($.code)} \xB7 ${he($.subject)}</strong>
                    <span class="crm-rp-badge ${W}">${he($.status)}</span>
                  </div>
                  ${$.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${he($.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">${$.date?new Date($.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}</div>
                </div>
              `}).join(""))}catch{b&&(b.textContent="0"),y&&(y.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var at=new Map,gt=[],Sn=0;async function Fa(t=!1){let e=Date.now();if(!t&&gt.length>0&&e-Sn<3e4)return gt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return gt=n,Sn=e,gt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(gt=i.data,Sn=e)}catch{}return gt}function Qt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Yt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:gt;if(!n||n.length===0)return Fa(!1).catch(()=>{}),null;let a=[Qt(t.contact_phone),Qt(t.external_contact_id),Qt(t.contact_name)].filter(Boolean);if(a.length>0){let o=n.find(s=>{let d=Qt(s.phone);return d&&a.includes(d)});if(o)return o}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let o=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(o)return o}return null}function Ln(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),a=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&a&&(n.dataset.mode=t,n.classList.toggle("active",e),a.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let o=document.getElementById("chat-composer-form"),s=document.getElementById("chat-bot-lock-banner"),d=document.getElementById("chat-composer-input"),u=document.getElementById("btn-toggle-emoji-picker"),m=document.getElementById("btn-attach-media-file"),r=document.getElementById("btn-open-quick-replies-inline"),y=document.getElementById("btn-chat-action");o&&(o.classList.toggle("is-bot-locked",e),o.style.display=e?"none":""),s&&(s.style.display=e?"flex":"none");let g=e||!i;d&&(d.disabled=g,d.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),u&&u.setAttribute("aria-disabled",g?"true":"false"),m&&m.setAttribute("aria-disabled",g?"true":"false"),r&&r.setAttribute("aria-disabled",g?"true":"false"),y&&(y.disabled=g)}function P(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function _t(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${h("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${h("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${h("refresh",11)}<span>Reintentar</span>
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
  `}function _n(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${h("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${h("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function bt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Oi(t,e){return e.find(a=>a.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function At(t,e,n="",a=""){let i=Oi(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${a}><span class="tag-dot"></span><span>${t}</span></span>`}function Zt(t){return new Promise((e,n)=>{let a=new FileReader;a.onload=()=>e(String(a.result)),a.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),a.readAsDataURL(t)})}function Ra(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function Bn(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Bt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function zi(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function Ni(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Ua(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,a=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",o="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",o=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",o="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",o="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",o="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,d=t.detail||o;return{pct:a,detail:d,title:s}}function Di(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:a}=Ua(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${a}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var Pt=new Map;function Wa(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(a=>a.startsWith("http")?a:`https://${a}`)}function Mn(t){return t?P(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function Cn(t){let e=Wa(t);if(e.length===0)return"";let n=e[0],a=n;try{a=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(a)}&sz=128`,o=Pt.get(n);if(o){let s=o.title||a,d=o.description||"",u=o.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(s)}</strong>
          ${d?`<p class="wa-link-preview-desc">${P(d)}</p>`:""}
          <span class="wa-link-preview-domain">${h("link",11)} ${P(o.domain||a)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${P(a)}</strong>
        <span class="wa-link-preview-domain">${h("link",11)} ${P(a)}</span>
      </div>
    </a>
  `}async function Fi(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let a=Pt.get(n);if(a||(a=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(m=>m.json()),a&&!a.error&&Pt.set(n,a)),!a||a.error)return;let i=a.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let o=a.title||i,s=a.description||"",d=a.image||"",u=a.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${d?`<div class="wa-link-preview-img-box"><img src="${d}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${u}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${u}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${P(o)}</strong>
          ${s?`<p class="wa-link-preview-desc">${P(s)}</p>`:""}
          <span class="wa-link-preview-domain">${h("link",11)} ${P(a.domain||i)}</span>
        </div>
      `}catch{}})}function Ui(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Wi(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let a=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${P(a)}" style="cursor:pointer;">
        <img src="${n}" alt="${P(a)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${P(a)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${h("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${h("play",16)}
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
              <span class="wa-audio-mic-indicator" title="Nota de voz">${h("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${P(a)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${h("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${P(a)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${P(a)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${h("download",15)}
        </a>
      </div>
    </div>
  `}function Va(t,e,n){let a=t.connections||{},i=Array.isArray(a.octuvia_accounts_json)?a.octuvia_accounts_json:[],o=i.filter(l=>l&&l.platform==="whatsapp"),s=l=>{if(!l)return"";let M=i.find($=>$.id===l);if(!M)return"";let T=String(M.display_name||M.name||"").trim(),_=String(M.phone_number||"").trim();return T||(_?`\xB7\xB7\xB7${_.slice(-4)}`:l.slice(0,8))},d=t.conversations.filter(l=>{if(t.channelFilter!=="all"&&l.channel!==t.channelFilter||t.accountFilter&&(l.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let M=bt(l.tags_json),T=l.tag&&l.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!M.some(_=>_.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let M=t.searchQuery.toLowerCase(),T=bt(l.tags_json).join(" ").toLowerCase();return l.contact_name.toLowerCase().includes(M)||l.contact_handle.toLowerCase().includes(M)||l.last_message_text.toLowerCase().includes(M)||T.includes(M)}return!0}),u=t.selectedConversationId!==null&&d.find(l=>l.id===t.selectedConversationId)||null,m=u?t.messages.filter(l=>l.conversation_id===u.id):[],r=u?t.notes.filter(l=>l.conversation_id===u.id):[],y=u?bt(u.tags_json):[],g=u?.assigned_user_id&&t.users.find(l=>l.id===u.assigned_user_id)||null,b=d.map(l=>{let M=u?.id===l.id,T=rn(l.contact_name,"WA"),_=bt(l.tags_json),$=_.slice(0,2),B=Math.max(0,_.length-2),Z=l.assigned_user_id?t.users.find(ie=>ie.id===l.assigned_user_id):null,W=o.length>1&&l.channel==="whatsapp"&&l.octuvia_account_id?s(l.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${M?"active":""} js-select-conv" data-conv-id="${l.id}">
          <div class="conv-avatar" style="background:${l.avatar_color};">
            <span>${T||"WA"}</span>
            <span class="conv-channel-badge ch-${l.channel}" title="${Ni(l.channel)}">
              ${on(l.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${l.contact_name}</span>
                ${W?`<span class="conv-line-badge" title="L\xEDnea: ${P(W)}">${P(W)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${l.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${l.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${$.length>0?$.map(ie=>At(ie,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${l.contact_handle}</span>`}
                ${B>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${B}</span>`:""}
                ${Z?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${Z.full_name}">\u2022 ${Z.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${l.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${l.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),E=(l,M)=>{let T=l.sender_type==="contact",_=l.sender_type==="chatbot"||l.sender_type==="bot",$=M===m.length-1,B=l.media_type==="audio",Z=l.media_type==="sticker"||!!l.media_url?.includes("sticker"),W=l.media_type==="image"&&!Z,ie=l.media_type==="video",xe=!!(l.reply_to_body||l.reply_to_media_url),Me=l.reply_to_media_type==="image"||!!l.reply_to_media_url,te=xe?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${l.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${P(l.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${Me?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${h("image",12)} Foto</span> `:""}
                ${P(l.reply_to_body||(Me?"Foto":""))}
              </div>
            </div>
            ${l.reply_to_media_url&&Me?`
              <div class="chat-quoted-thumb-box">
                <img src="${l.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",Y=l.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",v=!!l.is_forwarded?`<div class="chat-msg-forwarded-label">${h("cornerUpRight",11)} <span>Reenviado</span></div>`:"",qe=Array.isArray(l.reactions_json)?l.reactions_json:[],pe=`
        ${qe.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(qe.reduce((ee,re)=>(ee[re.emoji]=(ee[re.emoji]||0)+1,ee),{})).map(([ee,re])=>`<span class="msg-reaction-chip">${P(ee)}${re>1?`<small>${re}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${l.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${h("smile",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-reply-msg"
            data-id="${l.id}"
            data-sender="${P(l.sender_name)}"
            data-body="${P(l.body||(l.media_type==="image"?"Foto":l.media_type?`[${l.media_type}]`:""))}"
            data-media-type="${l.media_type||"none"}"
            data-media-url="${l.media_url||""}"
            title="Responder"
          >
            ${h("cornerUpLeft",13)}
          </button>
          <button
            type="button"
            class="chat-msg-action-btn js-forward-msg"
            data-id="${l.id}"
            data-sender="${P(l.sender_name)}"
            data-body="${P(l.body||"")}"
            data-media-type="${l.media_type||"none"}"
            data-media-url="${l.media_url||""}"
            data-media-filename="${P(l.media_filename||"")}"
            title="Reenviar mensaje"
          >
            ${h("cornerUpRight",13)}
          </button>
        </div>
      `;if(B){let ee=l.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${Y}" data-id="${l.id}" data-sender="${P(l.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${ee}" data-is-incoming="${T}" data-is-deleted="${!!l.is_deleted}" data-is-edited="${!!l.is_edited}">
            <div class="chat-swipe-indicator-reply">${h("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${$?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${ee}">
              ${v}
              ${te}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${h("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(re=>`<span class="wa-wave-bar" style="height:${re}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${h("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${l.time_label}</span>
                      ${l.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":_t(l.delivery_status,l.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${pe}
            </div>
          </div>
        `}if(Z){let ee=l.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${Y}" data-id="${l.id}" data-sender="${P(l.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${ee}" data-is-incoming="${T}" data-is-deleted="${!!l.is_deleted}" data-is-edited="${!!l.is_edited}">
            <div class="chat-swipe-indicator-reply">${h("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${$?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${v}
              ${te}
              <div class="wa-sticker-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="Sticker de ${P(l.sender_name)}">
                ${ee?`<img src="${ee}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:_n(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${l.time_label}</span>
                  ${l.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(l.delivery_status,l.id)}
                </span>
              </div>
              ${pe}
            </div>
          </div>
        `}if(W){let ee=l.media_url||"",re=l.body&&!l.body.startsWith("[Foto")&&l.body!=="[Foto enviada]"&&l.body!=="null"?l.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${Y}" data-id="${l.id}" data-sender="${P(l.sender_name)}" data-body="${P(re||"Foto")}" data-media-type="image" data-media-url="${ee}" data-is-incoming="${T}" data-is-deleted="${!!l.is_deleted}" data-is-edited="${!!l.is_edited}">
            <div class="chat-swipe-indicator-reply">${h("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${$?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${v}
              ${te}
              <div class="wa-image-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${ee}" data-media-title="${P(l.media_filename||"Foto de WhatsApp")}">
                ${ee?`<img src="${ee}" alt="${P(l.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:_n(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${l.time_label}</span>
                  ${l.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(l.delivery_status,l.id)}
                </div>
              </div>
              ${re?`<div class="wa-image-caption-text">${Mn(re)}</div>`:""}
              ${re?Cn(re):""}
              ${pe}
            </div>
          </div>
        `}if(ie){let ee=l.media_url||"",re=l.body&&!l.body.startsWith("[Video")&&l.body!=="[Video enviado]"&&l.body!=="null"?l.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${Y}" data-id="${l.id}" data-sender="${P(l.sender_name)}" data-body="${P(re||"Video")}" data-media-type="video" data-media-url="${ee}" data-is-incoming="${T}" data-is-deleted="${!!l.is_deleted}" data-is-edited="${!!l.is_edited}">
            <div class="chat-swipe-indicator-reply">${h("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${$?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${v}
              ${te}
              <div class="wa-video-media-wrapper ${ee?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${ee}" data-media-title="${P(l.media_filename||"Video de WhatsApp")}">
                <video src="${ee}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${h("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${l.time_label}</span>
                  ${l.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":_t(l.delivery_status,l.id)}
                </div>
              </div>
              ${re?`<div class="wa-video-caption-text">${Mn(re)}</div>`:""}
              ${re?Cn(re):""}
              ${pe}
            </div>
          </div>
        `}let ye=l.body&&l.body!=="[Audio enviado]"?l.body:"",Pe=ye?Cn(ye):"",Ie=M>0?m[M-1]:null,$e=!!Ie&&Ie.sender_type===l.sender_type&&Ie.sender_name===l.sender_name,Re=!T&&!_&&l.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(l.sender_name||"")?"T\xFA":l.sender_name;return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${_?"is-chatbot":""} ${$e?"is-grouped":""} ${Y}" data-id="${l.id}" data-sender="${P(l.sender_name)}" data-body="${P(ye)}" data-media-type="${l.media_type||"none"}" data-media-url="${l.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!l.is_deleted}" data-is-edited="${!!l.is_edited}">
          <div class="chat-swipe-indicator-reply">${h("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${$?"latest-target":""}">
            ${v}
            ${!$e||_||l.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${_?h("bot",12):l.sender_type==="broadcast"?h("megaphone",12):""}
                      <span>${P(Re)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Ui(l.delivery_via)}</span>
                  </div>`:""}
            ${te}
            ${Wi(l)}
            ${l.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ye?`<div class="chat-msg-text">${Mn(ye)}</div>`:""}
            ${l.is_deleted?"":Pe}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${l.time_label}</span>
              ${l.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":_t(l.delivery_status,l.id)}
            </div>
            ${pe}
          </div>
        </div>
      `},w="",I=m.map((l,M)=>{let T="",_=l.created_at?new Date(l.created_at):null;if(_&&!Number.isNaN(_.getTime())){let $=Yn(_);$!==w&&(w=$,T=`<div class="chat-date-separator" role="separator"><span>${Qn(_)}</span></div>`)}return T+E(l,M)}).join("");return`
    <div class="inbox-workspace-100vh">
      ${typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner")?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${h("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${h("close",13)}</button>
          </div>
        </div>
      `:""}

      ${Di(t.waSync)}

      <!-- Contenedor tipo WhatsApp Web compacto a 100dvh -->
      <div class="omnichannel-shell">
        <!-- Columna Izquierda: Lista de Conversaciones, Filtros de Red y Filtro Minimalista de Etiquetas -->
        <aside class="inbox-sidebar">
          <div class="inbox-filter-bar">
            <div class="channel-pills-row" role="tablist" aria-label="Filtrar por canal de mensajer\xEDa">
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(l=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===l.id?"active":""} js-filter-channel"
                    data-channel="${l.id}"
                    title="${l.label}"
                    aria-label="${l.label}"
                  >
                    ${on(l.id,18)}
                  </button>
                `).join("")}
            </div>

            ${o.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${o.length})
                    </button>
                    ${o.map(l=>{let M=s(l.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===l.id?"active":""} js-filter-account" data-account-id="${P(l.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${P(M)}</span>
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
                ${t.tags.map(l=>At(l.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===l.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${l.name}" role="button" tabindex="0"`)).join("")}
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
            ${b||(t.channelFilter==="facebook"?a.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${h("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${a.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${h("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${h("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${h("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${h("instagram",30)}</span>
                      <strong>${a.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${a.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${a.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${h("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${h("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${h("tiktok",30)}</span>
                      <strong>${a.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${a.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${a.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${h("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?a.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${h("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${h("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${h("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${a.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${h("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${h("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${h("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${h("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${h("refresh",14)} <span>Sincronizar</span>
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
                  ${h("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${u.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  <span>${rn(u.contact_name,"WA")}</span>
                  <span class="conv-channel-badge ch-${u.channel}">
                    ${h(zi(u.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${u.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${u.contact_handle})</span>
                    ${g?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${g.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${y.length>0?y.map(l=>At(l,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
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
                  ${h("bot",15)}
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
                  ${h("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab!=="none"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Panel CRM (Cliente, Recibos, Tickets, Etiquetas y Notas)"
                  aria-label="Panel CRM del cliente"
                >
                  ${h("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let l=Yt(u);return l?`Cliente (${l.customerCode||"REG"})`:"Cliente"})()}</span>
                </button>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let l=Yt(u);if(!l)return"";let M=l.status==="suspended",T=Number(l.balance||0),_=$=>typeof window.formatCurrency=="function"?window.formatCurrency($):`S/ ${Number($||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${M?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${M?"#ef4444":"#10b981"};">
                      ${M?"Suspendido":l.status==="pending_installation"?"Pendiente":"Cliente Activo"}
                    </span>
                    <strong>${P(l.customerCode||"CLI")}</strong>
                    <span>\xB7 ${P(l.serviceName||l.planName||"Plan est\xE1ndar")}</span>
                    <span style="font-variant-numeric:tabular-nums;color:${T>0?"#f59e0b":"var(--text-muted)"};font-weight:${T>0?"700":"500"};">\xB7 Saldo: ${_(T)}</span>
                    ${l.napCode?`<span style="color:var(--text-muted);">\xB7 NAP: ${P(l.napCode)}</span>`:""}
                    ${l.assignedIp?`<span style="color:var(--text-muted);font-variant-numeric:tabular-nums;">\xB7 IP: ${P(l.assignedIp)}</span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-chat-banner-info" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ver info completa</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-chat-open-customer-360" data-customer-id="${l.id}" style="padding:0.18rem 0.55rem;font-size:0.7rem;">Ficha 360\xB0</button>
                  </div>
                </div>
              `})()}

            <!-- Banner de mensaje fijado si existe -->
            ${u.pinned_message_id?`
              <div class="chat-pinned-banner" id="chat-pinned-banner" data-msg-id="${u.pinned_message_id}">
                <i class="ri-pushpin-2-fill" style="color:var(--ui-accent);flex-shrink:0;"></i>
                <span class="chat-pinned-banner-text">${P(u.pinned_message_body||"Mensaje fijado")}</span>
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
                    ${h("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${h("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${P(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${h("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${h("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${h("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${m.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${h("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${I}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${h("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${h("plus",11)}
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
                          ${h("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${P(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${h("image",12)} Foto:</span> `:""}${P(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${h("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${h(Bn(t.pendingAttachment.media_type),12)}
                          <span>${Bt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${h("close",13)}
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

                  ${(()=>{let M=(u?at.get(u.id)||"bot":"human")==="bot",T=!n||M?"disabled":"",_=!n||M?'aria-disabled="true"':'aria-disabled="false"',$=M?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje...";return`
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
                        placeholder="${$}"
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
                        ${h("send",18)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${h("mic",19)}
                      </span>
                    </button>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let l=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||l&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),_=Yt(u),$=t.notes.filter(B=>B.conversation_id===u.id);return qa({conv:u,customer:_,activeTab:T,tags:t.tags,notes:$,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${t.channelFilter==="facebook"?h("facebook",26):t.channelFilter==="instagram"?h("instagram",26):t.channelFilter==="tiktok"?h("tiktok",26):t.channelFilter==="whatsapp"?h("whatsapp",26):h("messageSquare",26)}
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
                    ${h("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${t.channelFilter==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${h("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${h("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="whatsapp"?`<button type="button" class="btn btn-secondary js-opt-sync-wa">${h("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-all">${h("refresh",14)}<span>Sincronizar canales</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${h("lock",12)}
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
              ${h("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${h("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${h("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${h("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${h("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${h("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${h("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${h("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${h("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function et(t){let{sub:e,apiFetch:n,refreshInbox:a,editingItem:i,onSelect:o}=t,s=document.getElementById("global-form-dialog");if(!s)return;let d=i?.media_url||"",u=i?.media_filename||"",m=i?.media_mimetype||"";(()=>{let y=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${h("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${h("close",16)}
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
              ${h("save",14)}
              <span>${i?"Actualizar Respuesta (/)":"Guardar Nueva Respuesta (/)"}</span>
            </button>
          </div>
        </form>

        <!-- Lista de Respuestas R\xE1pidas Existentes -->
        <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:260px;overflow-y:auto;">
          ${e.quickReplies.map(w=>`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem 0.85rem;border-radius:0.75rem;background:var(--page-bg);border:1px solid var(--widget-border);">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="slash-shortcut-code">/${w.shortcut}</span>
                    <strong style="font-size:0.85rem;">${w.title}</strong>
                    ${w.media_type&&w.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                            ${h(Bn(w.media_type),11)}
                            <span>${Bt(w.media_type)}: ${w.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${w.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${o?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${w.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${h("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${w.id}">
                    ${h("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${w.id}" data-shortcut="${w.shortcut}">
                    ${h("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(w=>{w.addEventListener("click",()=>{let I=Number(w.getAttribute("data-id")),q=e.quickReplies.find(l=>l.id===I);q&&o&&(o(q),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:a,onSelect:o})});let g=s.querySelector("#qr-media-type"),b=s.querySelector("#qr-media-upload-row");g?.addEventListener("change",()=>{b&&(b.style.display=g.value==="none"?"none":"flex")});let E=s.querySelector("#qr-media-file");E?.addEventListener("change",async()=>{let w=E.files?.[0];if(!w)return;d=await Zt(w),u=w.name,m=w.type||"application/octet-stream";let I=s.querySelector("#qr-media-status-badge");I&&(I.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${u}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async w=>{w.preventDefault();let I=s.querySelector("#qr-shortcut").value.trim(),q=s.querySelector("#qr-title").value.trim(),l=s.querySelector("#qr-body").value.trim(),M=s.querySelector("#qr-media-type").value;if(M!=="none"&&!d){j("Suba un archivo multimedia",`Seleccione un archivo de ${Bt(M)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let T={shortcut:I,title:q,body:l,media_type:M,media_url:M==="none"?"":d,media_filename:M==="none"?"":u,media_mimetype:M==="none"?"":m};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(T)}),j("Respuesta actualizada",`El comando /${I} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(T)}),j("Respuesta creada",`El comando /${I} ya est\xE1 disponible con /.`,"success")),await a(),et({sub:e,apiFetch:n,refreshInbox:a})}catch(T){j("Error guardando respuesta",T.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(w=>{w.addEventListener("click",()=>{let I=Number(w.getAttribute("data-id")),q=e.quickReplies.find(l=>l.id===I);q&&et({sub:e,apiFetch:n,refreshInbox:a,editingItem:q})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(w=>{w.addEventListener("click",async()=>{let I=Number(w.getAttribute("data-id")),q=w.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${I}`,{method:"DELETE"}),j("Respuesta eliminada",`Se elimin\xF3 /${q}.`,"info"),await a(),et({sub:e,apiFetch:n,refreshInbox:a})}catch(l){j("Error al eliminar",l.message,"danger")}})})})(),s.open||s.showModal()}function Ht(t){let{sub:e,apiFetch:n,refreshInbox:a,editingTag:i}=t,o=document.getElementById("global-form-dialog");if(!o)return;o.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${h("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${h("close",16)}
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
          ${h("save",14)}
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
                  ${h("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${u.id}" data-name="${u.name}">
                  ${h("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,o.querySelector("#close-tags-manager")?.addEventListener("click",()=>o.close());let s=o.querySelector("#tag-crud-color"),d=o.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{d&&(d.value=s.value)}),o.querySelector("#tag-crud-form")?.addEventListener("submit",async u=>{u.preventDefault();let m=o.querySelector("#tag-crud-name").value.trim(),r=s?.value||"#6366f1",y=o.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:m,color:r,scope:y})}),j("Etiqueta actualizada",`Se actualiz\xF3 "${m}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:m,color:r,scope:y})}),j("Etiqueta creada",`La etiqueta "${m}" est\xE1 lista para usarse.`,"success")),await a(),Ht({sub:e,apiFetch:n,refreshInbox:a})}catch(g){j("Error guardando etiqueta",g.message,"danger")}}),o.querySelectorAll(".js-edit-tag-item").forEach(u=>{u.addEventListener("click",()=>{let m=Number(u.getAttribute("data-id")),r=e.tags.find(y=>y.id===m);r&&Ht({sub:e,apiFetch:n,refreshInbox:a,editingTag:r})})}),o.querySelectorAll(".js-delete-tag-item").forEach(u=>{u.addEventListener("click",async()=>{let m=Number(u.getAttribute("data-id"));try{await n(`/api/inbox/tags/${m}`,{method:"DELETE"}),await a(),Ht({sub:e,apiFetch:n,refreshInbox:a})}catch(r){j("Error al eliminar etiqueta",r.message,"danger")}})}),o.open||o.showModal()}function Ga(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Fn(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${h("tiktok",18)}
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
            ${h("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${h("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${h("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Vi(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var en=null,tn=null,qt=null;function nn(){en!==null&&(window.clearInterval(en),en=null),tn!==null&&(window.clearInterval(tn),tn=null),qt!==null&&(qt.close(),qt=null)}var Ve=new Map,Tt=0;function Ja(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,a=e.createOscillator(),i=e.createGain();a.type="sine",a.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),a.connect(i),i.connect(e.destination),a.start(n),a.stop(n+.14);let o=e.createOscillator(),s=e.createGain();o.type="sine",o.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),o.connect(s),s.connect(e.destination),o.start(n+.1),o.stop(n+.35)}catch{}}function Gi(t,e){if(Ja(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function Ji(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${P(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${h("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${h("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${h("maximize",17)}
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
            ${h("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${h("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${P(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${h("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${h("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let a=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",a),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&a()}),t.mediaType==="image"){let i=1,o=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),o&&(o.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),o&&(o.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,o&&(o.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),o=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),d=e.querySelector(".js-theater-scrub"),u=e.querySelector(".js-theater-time"),m=e.querySelector(".js-theater-speed"),r=e.querySelector(".js-theater-mute"),y=e.querySelector(".js-theater-fullscreen");if(i){let g=M=>{if(isNaN(M)||!isFinite(M))return"0:00";let T=Math.floor(M/60),_=Math.floor(M%60);return`${T}:${_<10?"0":""}${_}`},b=()=>{if(u&&(u.textContent=`${g(i.currentTime)} / ${g(i.duration||0)}`),s&&i.duration){let M=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${M}%`}};i.addEventListener("timeupdate",b),i.addEventListener("loadedmetadata",b);let E=()=>{i.paused?(i.play().catch(()=>{}),o&&(o.innerHTML=h("pause",18))):(i.pause(),o&&(o.innerHTML=h("play",18)))};if(o?.addEventListener("click",E),i.addEventListener("click",E),i.addEventListener("ended",()=>{o&&(o.innerHTML=h("play",18))}),d){let M=T=>{let _=d.getBoundingClientRect(),B=Math.max(0,Math.min(_.width,T.clientX-_.left))/_.width;i.duration&&(i.currentTime=B*i.duration,b())};d.addEventListener("click",M)}let w=[1,1.25,1.5,2],I=0;m?.addEventListener("click",()=>{I=(I+1)%w.length;let M=w[I];i.playbackRate=M,m&&(m.textContent=`${M}x`)}),r?.addEventListener("click",()=>{i.muted=!i.muted,r&&(r.innerHTML=i.muted?h("volumeX",17):h("volume2",17))}),y?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let q=M=>{M.key===" "||M.code==="Space"?(M.preventDefault(),E()):M.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):M.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):M.key==="m"||M.key==="M"?(i.muted=!i.muted,r&&(r.innerHTML=i.muted?h("volumeX",17):h("volume2",17))):(M.key==="f"||M.key==="F")&&y?.click()};window.addEventListener("keydown",q),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",q)})}}}function Ki(t,e){t.querySelectorAll(".chat-msg-row").forEach(a=>{let i=0,o=0,s=!1,d=0,u=a.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");u&&(a.addEventListener("touchstart",m=>{m.touches.length===1&&(i=m.touches[0].clientX,o=m.touches[0].clientY,s=!1,d=0,u.style.transition="none")},{passive:!0}),a.addEventListener("touchmove",m=>{if(m.touches.length!==1)return;let r=m.touches[0].clientX-i,y=m.touches[0].clientY-o;if(!s&&Math.abs(r)>10&&Math.abs(r)>Math.abs(y)*1.2&&(s=!0),s){let g=Math.sign(r)*Math.min(80,Math.pow(Math.abs(r),.85)*2.2);d=r,u.style.transform=`translateX(${g}px)`,a.classList.toggle("swipe-active",Math.abs(g)>35)}},{passive:!0}),a.addEventListener("touchend",()=>{if(s&&(u.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",u.style.transform="translateX(0)",a.classList.remove("swipe-active"),Math.abs(d)>55)){let m=Number(a.getAttribute("data-id")||0),r=a.getAttribute("data-sender")||"Mensaje",y=a.getAttribute("data-body")||"",g=a.getAttribute("data-media-type")||"none",b=a.getAttribute("data-media-url")||"";m&&(navigator.vibrate&&navigator.vibrate(35),e({id:m,sender:r,body:y,media_type:g,media_url:b}))}},{passive:!0}))})}function jn(t){let{messageId:e,body:n,mediaType:a,mediaUrl:i,mediaFilename:o,sub:s,apiFetch:d,refreshInbox:u}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let m=new Set,r="",y=document.createElement("div");y.id="crm-forward-modal-overlay",y.className="system-confirm-overlay";let g="";a==="image"&&i?g=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${h("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Foto de WhatsApp")}</span>
      </div>
    `:a==="video"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${h("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${h("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(n||"Video")}</span>
      </div>
    `:a==="audio"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${h("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:a==="document"?g=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${h("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${P(o||"Archivo adjunto")}</span>
      </div>
    `:g=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${P(n)}
      </div>
    `,y.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${h("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${h("close",15)}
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
            ${h("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${h("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(y);let b=y.querySelector("#forward-contacts-container"),E=y.querySelector("#forward-search-input"),w=y.querySelector("#btn-confirm-forward"),I=y.querySelector("#forward-confirm-text"),q=y.querySelector("#forward-selected-count"),l=()=>{let _=r.toLowerCase().trim(),$=s.conversations.filter(B=>_?B.contact_name.toLowerCase().includes(_)||B.contact_handle.toLowerCase().includes(_):!0);if($.length===0){b.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}b.innerHTML=$.map(B=>{let Z=m.has(B.id),W=B.contact_name?B.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${Z?"is-selected":""}" data-conv-id="${B.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${Z?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${W}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:0.85rem;color:var(--text-primary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${P(B.contact_name)}
              </strong>
              <span style="font-size:0.72rem;color:var(--text-muted);display:block;">
                ${P(B.contact_handle)}
              </span>
            </div>
            <span class="tag-pill-minimal" style="font-size:0.68rem;text-transform:capitalize;">
              ${B.channel}
            </span>
          </div>
        `}).join(""),b.querySelectorAll(".forward-contact-item").forEach(B=>{B.addEventListener("click",()=>{let Z=Number(B.getAttribute("data-conv-id"));Z&&(m.has(Z)?m.delete(Z):m.add(Z),M(),l())})})},M=()=>{let _=m.size;q.textContent=`${_} chat${_===1?"":"s"} seleccionado${_===1?"":"s"}`,_===0?(w.disabled=!0,I.textContent="Reenviar"):_===1?(w.disabled=!1,I.textContent="Reenviar a 1 chat"):(w.disabled=!1,I.textContent=`Reenviar a ${_} chats`)};E?.addEventListener("input",()=>{r=E.value,l()});let T=()=>y.remove();y.querySelector("#btn-close-forward-modal")?.addEventListener("click",T),y.querySelector("#btn-cancel-forward")?.addEventListener("click",T),y.addEventListener("click",_=>{_.target===y&&T()}),w.addEventListener("click",async()=>{if(m.size!==0){w.disabled=!0,w.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await d(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(m)})}),j("Mensaje reenviado",`El mensaje fue reenviado a ${m.size} chat(s) con \xE9xito.`,"success"),T(),await u()}catch(_){j("Error al reenviar",_.message||"No se pudo reenviar el mensaje","danger"),w.disabled=!1,M()}}}),l(),setTimeout(()=>E?.focus(),80)}function Xi(t){let{sub:e,apiFetch:n,refreshInbox:a}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(r=>r&&r.platform==="whatsapp"):[],o=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${h("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(r=>{let y=r.display_name||r.name||r.phone_number||r.id,g=r.phone_number&&r.phone_number!==y?` (${r.phone_number})`:"";return`<option value="${P(r.id)}" ${r.id===o?"selected":""}>${P(y+g)}</option>`}).join("")}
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
            ${h("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let d=r=>{r.key==="Escape"&&(r.stopPropagation(),u())};window.addEventListener("keydown",d);let u=()=>{window.removeEventListener("keydown",d),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",u),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",u),s.addEventListener("click",r=>{r.target===s&&u()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async r=>{r.preventDefault();let y=s.querySelector("#new-contact-name"),g=s.querySelector("#new-contact-phone"),b=s.querySelector("#btn-submit-new-contact"),E=y.value.trim(),w=g.value.trim(),I=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!E||!w))try{b.disabled=!0,b.textContent="Iniciando chat...";let q=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:E,contact_handle:w,channel:"whatsapp",...I?{octuvia_account_id:I}:{}})});u(),e.selectedConversationId=q.id,await a(),j("Chat Abierto",`Conversaci\xF3n lista con ${E}.`,"success")}catch(q){b.disabled=!1,b.textContent="Comenzar Chat",j("Error al iniciar chat",q.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var F=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function $t(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function Ka(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=F.audio,a=!n.paused&&!n.ended,i=n.duration||0,o=n.currentTime||0,s=i>0?o/i*100:0;if(F.currentMessageId){let u=document.querySelector(`.chat-msg-row[data-id="${F.currentMessageId}"] .wa-audio-bubble`);if(u){let m=u.querySelector(".js-wa-audio-toggle"),r=u.querySelector(".js-wa-audio-fill"),y=u.querySelector(".js-wa-audio-time"),g=u.querySelector(".js-wa-audio-speed");m&&(m.innerHTML=a?h("pause",16):h("play",16)),r&&(r.style.width=`${s}%`),y&&(y.textContent=a||o>0?$t(o):$t(i)),g&&(g.textContent=`${F.playbackRate}x`),a?u.classList.add("playing"):u.classList.remove("playing")}}let d=document.getElementById("nexus-floating-audio-bar");if(d){let m=window.__nexusCurrentSubState?.selectedConversationId!==F.conversationId,r=F.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${F.currentMessageId}"]`):!1;if(!!F.currentSrc&&(m||!r)){d.style.display="flex";let g=d.querySelector(".js-floating-audio-toggle"),b=d.querySelector(".js-floating-audio-sender"),E=d.querySelector(".js-floating-audio-fill"),w=d.querySelector(".js-floating-audio-time"),I=d.querySelector(".js-floating-audio-speed");g&&(g.innerHTML=a?h("pause",18):h("play",18)),b&&(b.innerHTML=`${h("mic",13)} <span>${P(F.senderName||"Nota de voz")}</span>`),E&&(E.style.width=`${s}%`),w&&(w.textContent=`${$t(o)} / ${$t(i)}`),I&&(I.textContent=`${F.playbackRate}x`)}else d.style.display="none"}},e=F.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),F.currentSrc=null,F.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function Qi(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,Ka();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${h("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${h("mic",13)} <span>Nota de voz</span>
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
        ${h("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let a=F.audio;a.paused?a.play().catch(()=>{}):a.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let a=e?.querySelector(".js-floating-audio-track");if(!a)return;let i=a.getBoundingClientRect(),o=n.clientX-i.left,s=Math.max(0,Math.min(1,o/i.width));F.audio.duration&&(F.audio.currentTime=s*F.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),F.playbackRate===1?F.playbackRate=1.5:F.playbackRate===1.5?F.playbackRate=2:F.playbackRate=1,F.audio.playbackRate=F.playbackRate;let a=e?.querySelector(".js-floating-audio-speed");a&&(a.textContent=`${F.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),F.audio.pause(),F.currentSrc=null,F.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let a=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;F.conversationId&&a&&i&&a.selectedConversationId!==F.conversationId&&(a.selectedConversationId=F.conversationId,i())}))}function Yi(t=document,e){Ka(),t.querySelectorAll(".wa-audio-bubble").forEach(a=>{let i=a.closest(".chat-msg-row"),o=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",d=a.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",u=a.querySelector(".js-wa-audio-toggle"),m=a.querySelector(".js-wa-audio-fill"),r=a.querySelector(".js-wa-audio-track"),y=a.querySelector(".js-wa-audio-time"),g=a.querySelector(".js-wa-audio-speed");if(!(!u||!d)){if(F.currentMessageId===o&&F.currentSrc===d){let b=F.audio,E=!b.paused&&!b.ended;u.innerHTML=E?h("pause",16):h("play",16),E&&a.classList.add("playing");let w=b.duration||0,I=b.currentTime||0,q=w>0?I/w*100:0;m&&(m.style.width=`${q}%`),y&&(y.textContent=E||I>0?$t(I):$t(w)),g&&(g.textContent=`${F.playbackRate}x`)}u.addEventListener("click",b=>{b.stopPropagation();let E=F.audio;F.currentSrc===d?E.paused?E.play().catch(()=>{}):E.pause():(E.pause(),F.currentSrc=d,F.currentMessageId=o,F.conversationId=e?.selectedConversationId||null,F.senderName=s,E.src=d,E.playbackRate=F.playbackRate,E.play().catch(()=>{}))}),r?.addEventListener("click",b=>{b.stopPropagation();let E=F.audio;F.currentSrc!==d&&(E.pause(),F.currentSrc=d,F.currentMessageId=o,F.conversationId=e?.selectedConversationId||null,F.senderName=s,E.src=d,E.playbackRate=F.playbackRate);let w=r.getBoundingClientRect(),I=b.clientX-w.left,q=Math.max(0,Math.min(1,I/w.width));E.duration&&(E.currentTime=q*E.duration),E.paused&&E.play().catch(()=>{})}),g?.addEventListener("click",b=>{b.stopPropagation(),F.playbackRate===1?F.playbackRate=1.5:F.playbackRate===1.5?F.playbackRate=2:F.playbackRate=1,F.audio.playbackRate=F.playbackRate,g.textContent=`${F.playbackRate}x`})}})}function Zi(t){let{messageId:e,currentBody:n,apiFetch:a,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let o=document.createElement("div");o.id="inbox-edit-msg-modal",o.className="system-confirm-overlay",o.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${h("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${h("close",15)}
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
            ${h("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(o);let s=o.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let d=()=>o.remove();o.querySelector("#btn-close-edit-modal")?.addEventListener("click",d),o.querySelector("#btn-cancel-edit")?.addEventListener("click",d),o.addEventListener("click",m=>{m.target===o&&d()}),o.querySelector("#form-edit-message")?.addEventListener("submit",async m=>{m.preventDefault();let r=s.value.trim();if(!r)return;let y=o.querySelector("#btn-submit-edit");y.disabled=!0,y.textContent="Guardando...";try{await a(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:r})}),d(),await i(),j("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(g){y.disabled=!1,y.textContent="Guardar Cambios",j("Error al editar",g.message||"No se pudo editar el mensaje","danger")}})}function es(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${P(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let a=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),o=document.getElementById("upload-progress-pct");i&&(i.style.width=`${a}%`),o&&(o.textContent=`${a}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function ts(t,e,n){return new Promise((a,i)=>{let o=new XMLHttpRequest;o.open("POST",t),o.withCredentials=!0,o.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),d=s?JSON.parse(s)?.token:"";d&&o.setRequestHeader("Authorization",`Bearer ${d}`);let u=localStorage.getItem("turbonetwork_active_tenant")||"";u&&o.setRequestHeader("x-tenant-id",u)}catch{}o.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},o.onload=()=>{let s={};try{s=o.responseText?JSON.parse(o.responseText):{}}catch{s={error:o.responseText||"Error de respuesta del servidor"}}o.status>=200&&o.status<300?a(s):i(new Error(s.error||s.message||`Error HTTP ${o.status}`))},o.onerror=()=>i(new Error("Error de red al subir el archivo.")),o.send(JSON.stringify(e))})}var ze=null,Oa=!1,za=new WeakMap,In=!1,yt="",pt=null,ot=0,Na=null;function ns(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.value=660,a.gain.setValueAtTime(1e-4,e.currentTime),a.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),a.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(a),a.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function Xa(){document.getElementById("wa-conn-banner")?.remove()}function as(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${h("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${h("close",14)}</button>
  `}function Da(t){if(!t)return;if(t==="connected"){pt!==null&&(window.clearTimeout(pt),pt=null);let a=In&&yt!==""&&yt!=="connected";In=!0,yt=t,Xa(),a&&j("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=yt==="connected"||In;if(yt=t,!e)return;as(t),pt!==null&&window.clearTimeout(pt);let n=t==="awaiting_scan"||t==="disconnected";pt=window.setTimeout(()=>{if(pt=null,yt!=="connected"){ns();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function An(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(ot=0);let a=n>=260||ot>0;t.style.display=a?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=ot>0?String(ot):"",i.style.display=ot>0?"inline-flex":"none")}function os(){Oa||(Oa=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&ze){t.stopPropagation();let d=n.getAttribute("data-id");if(!d)return;n.disabled=!0;try{await ze.apiFetch(`/api/inbox/messages/${d}/retry`,{method:"POST"}),await ze.refreshInbox()}catch(u){n.disabled=!1,j("No se pudo reintentar",u.message,"danger")}return}let a=e.closest(".js-retry-media");if(a){t.stopPropagation();let d=a.closest(".wa-media-failed"),u=d?za.get(d):void 0;if(d&&u){let m=`r=${Date.now()}`;d.innerHTML=u.replace(/(src=")([^"]+)(")/g,(r,y,g,b)=>`${y}${g}${g.includes("?")?"&":"?"}${m}${b}`),d.classList.remove("wa-media-failed"),d.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&ze){t.stopPropagation(),ze.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){Xa();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let d=document.getElementById("msg-reaction-popover"),u=d?.getAttribute("data-for");d?.remove();let m=i.getAttribute("data-id")||"";if(u===m)return;let r=document.createElement("div");r.id="msg-reaction-popover",r.className="msg-reaction-popover",r.setAttribute("data-for",m),r.setAttribute("role","menu"),r.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(b=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${b}" aria-label="Reaccionar con ${b}">${b}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${h("close",13)}</button>`,document.body.appendChild(r);let y=i.getBoundingClientRect(),g=r.offsetWidth||260;r.style.top=`${Math.max(8,y.top-48)}px`,r.style.left=`${Math.min(window.innerWidth-g-8,Math.max(8,y.left-g/2))}px`;return}let o=e.closest(".js-pick-reaction");if(o&&ze){t.stopPropagation();let d=document.getElementById("msg-reaction-popover"),u=d?.getAttribute("data-for"),m=o.getAttribute("data-emoji")||"";if(d?.remove(),!u)return;try{await ze.apiFetch(`/api/inbox/messages/${u}/reaction`,{method:"POST",body:JSON.stringify({emoji:m})}),await ze.refreshInbox()}catch(r){j("No se pudo reaccionar",r.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&ze){t.stopPropagation();let d=document.getElementById("chat-messages-scroller"),u=d?.scrollHeight??0,m=d?.scrollTop??0;s.disabled=!0,ze.sub.messageLimit=(ze.sub.messageLimit||250)+250;try{await ze.refreshInbox();let r=document.getElementById("chat-messages-scroller");r&&(r.scrollTop=r.scrollHeight-u+m)}catch(r){j("No se pudieron cargar mensajes anteriores",r.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let d=document.getElementById("chat-messages-scroller");d&&d.scrollTo({top:d.scrollHeight,behavior:"smooth"}),ot=0,An()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(za.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=_n(!0))},!0))}function Qa(t){let{sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:i,rerender:o}=t;if(ze={sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:i},os(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let c=String(e.connections.wa_qr_status);c!==yt&&Da(c)}Na!==e.selectedConversationId&&(ot=0,Na=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",An,{passive:!0}),window.setTimeout(An,60);let d=[],u=-1,m=document.getElementById("chat-search-input"),r=document.getElementById("chat-search-count"),y=c=>{d.forEach(f=>f.classList.remove("chat-search-current"));let p=d[u];p&&(p.classList.add("chat-search-current"),c&&p.scrollIntoView({block:"center",behavior:"smooth"})),r&&(r.textContent=d.length>0?`${u+1} de ${d.length}`:m?.value.trim()?"Sin resultados":"")},g=c=>{document.querySelectorAll(".chat-search-hit").forEach(f=>f.classList.remove("chat-search-hit","chat-search-current")),d=[];let p=(e.messageSearch?.query||"").trim().toLowerCase();p&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(f=>{(f.textContent||"").toLowerCase().includes(p)&&(f.classList.add("chat-search-hit"),d.push(f))}),u=d.length>0?d.length-1:-1,y(c)},b=c=>{d.length!==0&&(u=(u+c+d.length)%d.length,y(!0))},E=document.getElementById("btn-toggle-conv-bot-mode");if(E){let c=Number(E.dataset.convId||0),p=c>0?at.get(c):void 0;Ln(p||"bot"),c>0&&n(`/api/bot/conversations/${c}/state`).then(f=>{let k=f?.state?.mode||"bot";at.set(c,k),Ln(k)}).catch(()=>{}),E.addEventListener("click",async()=>{if(!c)return;let k=(E.dataset.mode||"bot")==="bot"?"human":"bot";try{let S=(await n(`/api/bot/conversations/${c}/mode`,{method:"PUT",body:JSON.stringify({mode:k})}))?.state?.mode||k;at.set(c,S),Ln(S),j(S==="human"?"Atenci\xF3n Humana":"Bot Activo",S==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(x){j("Error",x.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Dn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Dt()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Dt()}),Jn(),Kn(()=>{e.mobileView="list",o()}),Xn(()=>{e.sideDrawerTab=null,o()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let c=e.conversations.find(f=>f.id===e.selectedConversationId);if(!c)return;let p=c.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${c.id}/status`,{method:"PATCH",body:JSON.stringify({status:p})}),c.conversation_status=p,j(p==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),o()}catch(f){j("Error",f.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let c=e.conversations.find(p=>p.id===e.selectedConversationId);c&&Nt(c,async()=>{await a()})});let w=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let c=e.conversations.find(f=>f.id===e.selectedConversationId);if(!c?.octuvia_conversation_id)return;let p=Date.now();p-w<8e3||(w=p,n(`/api/inbox/conversations/${c.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let c=!e.messageSearch?.open;e.messageSearch={open:c,query:c&&e.messageSearch?.query||""},o(),c&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},o()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>b(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>b(-1));let I=null;m?.addEventListener("input",()=>{e.messageSearch={open:!0,query:m.value},I!==null&&window.clearTimeout(I),I=window.setTimeout(()=>g(!0),180)}),m?.addEventListener("keydown",c=>{c.key==="Enter"?(c.preventDefault(),b(c.shiftKey?-1:1)):c.key==="Escape"&&(e.messageSearch={open:!1,query:""},o())}),e.messageSearch?.open&&e.messageSearch.query&&g(!1),nn(),Vi(),Qi({sub:e,rerender:o}),Yi(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&Ve.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(c=>{c.addEventListener("click",()=>{e.selectedConversationId=null,o()})});let q=c=>{let p=document.getElementById("chat-composer-input"),f=document.getElementById("slash-command-popover");if(f&&(f.style.display="none"),c.media_type&&c.media_type!=="none"&&c.media_url){e.pendingAttachment={media_type:c.media_type,media_url:c.media_url,media_filename:c.media_filename||`${c.shortcut}`,media_mimetype:c.media_mimetype||"application/octet-stream"},o();let k=document.getElementById("chat-composer-input");k&&(k.value=c.body,k.focus())}else p&&(p.value=c.body,p.focus())},l=0,M=!1,T=null,_=async(c=!1)=>{if(M)return;if(!document.querySelector(".inbox-workspace-100vh")){nn();return}M=!0;let p=document.activeElement,f=p&&(p.id==="inbox-search-input"||p.id==="chat-composer-input"||p.id==="new-conv-note-input");try{let k=!1;try{let ce=await n("/api/inbox/sync-status"),G=!!e.waSync?.active;if(e.waSync=ce,ce.active){if(!document.getElementById("wa-sync-banner"))o();else{let{pct:Ae,detail:Be,title:Je}=Ua(ce),Oe=document.getElementById("wa-sync-title"),Le=document.getElementById("wa-sync-detail"),Ue=document.getElementById("wa-sync-bar-fill");Oe&&(Oe.textContent=Je),Le&&(Le.textContent=Be),Ue&&(Ue.style.width=`${Ae}%`)}if(!c&&Date.now()-l<2e3)return}else if(G){k=!0;let ue=document.getElementById("wa-sync-banner");ue&&ue.remove()}}catch{}l=Date.now();let x=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",S=await n(x);if(Tt===0)Tt=S.messages.reduce((ce,G)=>Math.max(ce,G.id),0);else{let ce=S.messages.filter(G=>G.id>Tt&&G.sender_type==="contact");if(ce.length>0){let G=ce[ce.length-1];Tt=S.messages.reduce((ue,Ae)=>Math.max(ue,Ae.id),0),Gi(G.sender_name,G.body),j(`Mensaje de ${G.sender_name}`,G.body||"Nuevo archivo o nota de voz recibido.","info")}else Tt=Math.max(Tt,S.messages.reduce((G,ue)=>Math.max(G,ue.id),0))}let X=S.messages.length!==e.messages.length,oe=(S.messages[S.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),se=S.messages.some(ce=>{let G=e.messages.find(ue=>ue.id===ce.id);return G&&(G.delivery_status!==ce.delivery_status||JSON.stringify(G.reactions_json||[])!==JSON.stringify(ce.reactions_json||[]))}),fe=S.conversations.some(ce=>{let G=e.conversations.find(ue=>ue.id===ce.id);return G&&G.unread_count!==ce.unread_count});if(X||oe||se||fe||k||S.conversations.length!==e.conversations.length){let ce=document.activeElement?.id==="chat-composer-input",G=document.getElementById("chat-composer-input")?.value||"",ue=document.getElementById("chat-composer-input")?.selectionStart??G.length,Ae=document.getElementById("chat-composer-input")?.selectionEnd??G.length,Je=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Oe=document.getElementById("chat-messages-scroller"),Le=Oe?.scrollTop??0,Ue=Oe?Oe.scrollHeight-Oe.scrollTop-Oe.clientHeight<90:!0,Ke=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",Te=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",st=document.activeElement?.id==="chat-search-input",nt=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Ue&&e.selectedConversationId){let Ee=new Set(e.messages.map(ct=>ct.id));ot+=S.messages.filter(ct=>!Ee.has(ct.id)&&ct.sender_type==="contact").length}e.conversations=S.conversations,e.messages=S.messages,e.selectedConversationId&&Ve.set(e.selectedConversationId,S.messages),e.connections=S.connections,e.quickReplies=S.quickReplies||e.quickReplies,e.tags=S.tags||e.tags,e.notes=S.notes||e.notes,o();let vt=document.querySelector(".inbox-conversations-list");vt&&Je>0&&(vt.scrollTop=Je);let Mt=document.getElementById("chat-messages-scroller");if(Mt&&(Ue?Mt.scrollTop=Mt.scrollHeight:Mt.scrollTop=Le),Ke){let Ee=document.getElementById("inbox-pc-dropdown-menu");Ee&&(Ee.style.display="flex")}if(st){let Ee=document.getElementById("chat-search-input");if(Ee){Ee.focus();try{Ee.setSelectionRange(Ee.value.length,Ee.value.length)}catch{}}}if(Te){let Ee=document.getElementById("chat-emoji-picker-popover"),ct=document.getElementById("btn-toggle-emoji-picker");if(Ee){Ee.style.display="flex",ct&&ct.setAttribute("aria-expanded","true");let On=Ee.querySelector(`.chat-emoji-tab[data-emoji-cat="${nt}"]`);On&&nt!=="freq"&&On.click()}}let rt=document.getElementById("chat-composer-input");if(rt&&(G&&(rt.value=G),ce||f)){rt.focus();try{rt.setSelectionRange(ue,Ae)}catch{}}}}catch{}finally{M=!1}};if(typeof EventSource<"u")try{qt=new EventSource("/api/inbox/events"),qt.addEventListener("inbox",c=>{try{let p=c.data?JSON.parse(c.data):null;if(p?.type==="connection_status"){Da(String(p.status||""));let f=document.getElementById("inbox-wa-live-pill"),k=document.getElementById("inbox-wa-live-label");if(f&&k){let x=p.status==="connected"?"#10b981":"#f59e0b";f.style.setProperty("--tag-color",x),k.textContent=p.status==="connected"?"WhatsApp en vivo":p.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{_(!0)},25)})}catch{}tn=window.setInterval(()=>{document.hidden||_(!1)},1200);let $=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",c=>{c.stopPropagation(),$&&($.style.display=$.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{$&&($.style.display="none")});let B=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{B&&(B.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{B&&(B.style.display="none")}),B?.addEventListener("click",c=>{c.target===B&&(B.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(c=>{c.addEventListener("click",async()=>{$&&($.style.display="none"),B&&(B.style.display="none");try{let p=await n("/api/inbox/sync-whatsapp",{method:"POST"});await a(),j(p.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",p.message||`${p.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,p.synced?"success":"info")}catch(p){j("Error al sincronizar WhatsApp",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(c=>{c.addEventListener("click",async()=>{$&&($.style.display="none"),B&&(B.style.display="none");try{let p=await n("/api/inbox/sync-instagram",{method:"POST"});await a(),j(p.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",p.message||(p.synced?`Se sincronizaron ${p.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),p.synced?"success":"info")}catch(p){j("Error al sincronizar Instagram",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(c=>{c.addEventListener("click",async()=>{$&&($.style.display="none"),B&&(B.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await a(),j("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(p){j("Error al sincronizar redes",p.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(c=>{c.addEventListener("click",async()=>{$&&($.style.display="none"),B&&(B.style.display="none");try{let p=await n("/api/inbox/sync-facebook",{method:"POST"});await a(),j("Facebook Sincronizado",`Se descargaron ${p.syncedConversations} chats y ${p.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(p){j("Error al sincronizar Facebook",p.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(c=>{c.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(c=>{c.addEventListener("click",()=>{$&&($.style.display="none"),B&&(B.style.display="none"),et({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})})}),document.querySelectorAll(".js-opt-tags").forEach(c=>{c.addEventListener("click",()=>{$&&($.style.display="none"),B&&(B.style.display="none"),Ht({sub:e,apiFetch:n,refreshInbox:a})})});let Z=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Ot({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let p=document.getElementById("global-form-dialog");if(!p)return;p.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${h("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${h("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${h("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let f=()=>p.close();p.querySelector("#close-broadcast-modal")?.addEventListener("click",f),p.querySelector("#cancel-broadcast-modal")?.addEventListener("click",f),p.querySelector("#broadcast-modal-form")?.addEventListener("submit",async k=>{k.preventDefault();let x=p.querySelector("#broadcast-message-text").value.trim();try{let S=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:x})});f(),await a(),j("Difusi\xF3n enviada",`Mensaje masivo enviado a ${S.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(S){j("Error en difusi\xF3n masiva",S.message,"danger")}}),p.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(c=>{c.addEventListener("click",async()=>{$&&($.style.display="none"),B&&(B.style.display="none"),await Z()})}),document.querySelectorAll(".js-filter-channel").forEach(c=>{c.addEventListener("click",()=>{let p=c.getAttribute("data-channel")||"all";e.channelFilter=p,p!=="whatsapp"&&p!=="all"&&(e.accountFilter=""),o()})}),document.querySelectorAll(".js-filter-account").forEach(c=>{c.addEventListener("click",()=>{e.accountFilter=c.getAttribute("data-account-id")||"",o()})}),document.querySelectorAll(".js-filter-tag").forEach(c=>{c.addEventListener("click",()=>{let p=c.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===p?"":p,o()})});let W=document.getElementById("inbox-search-input");document.getElementById("btn-toggle-inbox-search")?.addEventListener("click",()=>{if(!!(e.searchOpen||e.searchQuery))e.searchOpen=!1,e.searchQuery&&(e.searchQuery=""),o();else{e.searchOpen=!0;let p=document.getElementById("inbox-search-collapse"),f=document.getElementById("btn-toggle-inbox-search");p&&f?(p.classList.add("is-open"),f.classList.add("is-open"),f.setAttribute("aria-expanded","true"),f.innerHTML='<i class="ri-close-line"></i>',setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},160)):(o(),setTimeout(()=>{document.getElementById("inbox-search-input")?.focus()},120))}}),W?.addEventListener("input",()=>{e.searchQuery=W.value,o();let c=document.getElementById("inbox-search-input");c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))}),document.querySelectorAll(".js-select-conv").forEach(c=>{c.addEventListener("click",()=>{let p=Number(c.getAttribute("data-conv-id"));if(e.selectedConversationId===p)return;e.selectedConversationId=p,e.messageLimit=250,e.messageSearch={open:!1,query:""};let f=e.conversations.find(k=>k.id===p);f&&(f.unread_count=0),Ve.has(p)?(e.messages=Ve.get(p),o()):(e.messages=[],o()),n(`/api/inbox/conversations/${p}/messages?limit=250`).then(k=>{let x=Ve.get(p)?.length??-1;Ve.set(p,k),e.selectedConversationId===p&&(k.length!==x||e.messages.length!==k.length)&&(e.messages=k,o())}).catch(()=>{}),n(`/api/inbox/conversations/${p}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,o()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,o()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,o()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Fa(!0).then(()=>o()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,o()});let ie=e.conversations.find(c=>c.id===e.selectedConversationId)||e.conversations[0];ie&&Pa({conv:ie,customer:Yt(ie),apiFetch:n,refreshInbox:a,onSwitchTab:c=>{e.crmRightTab=c,e.sideDrawerTab=c==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,o()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,o()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",c=>{if(c.target?.closest("#btn-unpin-conv-msg"))return;let p=c.currentTarget.dataset.msgId;if(!p)return;let f=document.querySelector(`.chat-msg-row[data-id="${p}"]`);f&&(f.scrollIntoView({behavior:"smooth",block:"center"}),f.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>f.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async c=>{if(c.stopPropagation(),!!ie)try{await n(`/api/inbox/conversations/${ie.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await a()}catch{}});let xe=window;xe.__turboCloseActiveChat=()=>{if(e.selectedConversationId===null||document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]"))return;let c=document.getElementById("chat-emoji-picker-popover");if(c&&c.style.display==="flex")return;let p=document.getElementById("chat-attach-submenu");p&&p.style.display!=="none"||(e.selectedConversationId=null,e.sideDrawerTab="none",e.replyingTo=null,document.body.classList.remove("mobile-chat-open"),o())},xe.__turboEscCloseChatBound||(xe.__turboEscCloseChatBound=!0,document.addEventListener("keydown",c=>{c.key!=="Escape"||!document.getElementById("omnichannel-inbox-root")||(document.getElementById("omnichannel-floating-context-menu")||document.getElementById("crm-forward-modal-overlay")||document.getElementById("octuvia-rich-modal")||document.getElementById("octuvia-hub-modal")||document.querySelector("dialog[open]")||document.getElementById("chat-emoji-picker-popover")?.style.display==="flex"||document.getElementById("chat-attach-submenu")&&document.getElementById("chat-attach-submenu").style.display!=="none")||xe.__turboCloseActiveChat?.()})),document.querySelectorAll(".js-select-conv").forEach(c=>{c.addEventListener("contextmenu",p=>{let f=p;f.preventDefault(),f.stopPropagation();let k=Number(c.getAttribute("data-conv-id")),x=e.conversations.find(S=>S.id===k);x&&Aa(f.clientX,f.clientY,{conv:x,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:a})})}),document.querySelectorAll(".chat-msg-row").forEach(c=>{c.addEventListener("contextmenu",p=>{let f=p;if(f.preventDefault(),f.stopPropagation(),!ie)return;let k=Number(c.getAttribute("data-id")),x=e.messages.find(S=>S.id===k);x&&Ba(f.clientX,f.clientY,{conv:ie,msg:x,apiFetch:n,refreshInbox:a,onReply:S=>{e.replyingTo={id:S.id,sender:S.sender_name||(S.sender_type==="contact"?ie.contact_name:"Agente"),body:S.body||"",media_url:S.media_url,media_type:S.media_type},o(),document.getElementById("chat-composer-input")?.focus()},onForward:S=>{jn({messageId:S.id,sender:S.sender_name||"Mensaje",body:S.body||"",mediaType:S.media_type||"none",mediaUrl:S.media_url||"",mediaFilename:S.media_filename||"",sub:e,apiFetch:n,refreshInbox:a})},onOpenNotesWithDraft:S=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=S,e.crmPanelClosedByUser=!1,o(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let Me=c=>{c&&c.addEventListener("click",()=>{let p=Number(c.dataset.customerId||0);p&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(p)})};Me(document.getElementById("btn-chat-open-customer-360")),Me(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let c=e.conversations.find(p=>p.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:c?.contact_name||"",phone:c?.contact_phone||c?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Ht({sub:e,apiFetch:n,refreshInbox:a})});let te=e.conversations.find(c=>c.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(c=>{c.addEventListener("click",async()=>{if(!te)return;let p=c.getAttribute("data-tag-name")||"";if(!p)return;let f=bt(te.tags_json),x=f.some(S=>S.toLowerCase()===p.toLowerCase())?f.filter(S=>S.toLowerCase()!==p.toLowerCase()):[...f,p];try{await n(`/api/inbox/conversations/${te.id}/tags`,{method:"PUT",body:JSON.stringify({tags:x,assigned_user_id:te.assigned_user_id})}),await a()}catch(S){j("Error actualizando etiquetas",S.message,"danger")}})});let Ne=document.getElementById("conv-assigned-user-select");Ne?.addEventListener("change",async()=>{if(!te)return;let c=Ne.value?Number(Ne.value):null;try{await n(`/api/inbox/conversations/${te.id}/tags`,{method:"PUT",body:JSON.stringify({tags:bt(te.tags_json),assigned_user_id:c})}),await a(),j("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(p){j("Error asignando usuario",p.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(c=>{c.addEventListener("click",()=>{let p=Number(c.getAttribute("data-user-id")),f=e.users.find(X=>X.id===p);if(!f)return;let k=document.getElementById("global-form-dialog");if(!k)return;let x=bt(f.tags_json),S=()=>{k.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${f.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${h("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(X=>{let oe=x.some(se=>se.toLowerCase()===X.name.toLowerCase());return At(X.name,e.tags,`interactive ${oe?"active-filter":""} js-pick-user-tag`,`data-tag-name="${X.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${h("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,k.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelectorAll(".js-pick-user-tag").forEach(X=>{X.addEventListener("click",()=>{let oe=X.getAttribute("data-tag-name")||"";x=x.some(fe=>fe.toLowerCase()===oe.toLowerCase())?x.filter(fe=>fe.toLowerCase()!==oe.toLowerCase()):[...x,oe],S()})}),k.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${f.id}/tags`,{method:"PUT",body:JSON.stringify({tags:x})}),k.close(),await a(),j("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${f.full_name}.`,"success")}catch(X){j("Error guardando etiquetas",X.message,"danger")}})};S(),k.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async c=>{if(c.preventDefault(),!te)return;let p=document.getElementById("new-conv-note-input");if(!(!p||!p.value.trim()))try{await n(`/api/inbox/conversations/${te.id}/notes`,{method:"POST",body:JSON.stringify({content:p.value.trim()})}),p.value="",await a(),j("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(f){j("Error guardando nota",f.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(c=>{c.addEventListener("click",async()=>{let p=Number(c.getAttribute("data-note-id")),f=e.notes.find(x=>x.id===p);if(!f)return;let k=document.getElementById("global-form-dialog");k&&(k.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${f.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,k.querySelector("#cancel-edit-note")?.addEventListener("click",()=>k.close()),k.querySelector("#edit-note-modal-form")?.addEventListener("submit",async x=>{x.preventDefault();let S=k.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${f.id}`,{method:"PUT",body:JSON.stringify({content:S})}),k.close(),await a()}),k.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(c=>{c.addEventListener("click",async()=>{let p=Number(c.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${p}`,{method:"DELETE"}),await a()}catch(f){j("Error eliminando nota",f.message,"danger")}})});let Y=document.getElementById("chat-composer-input"),J=document.getElementById("chat-composer-form"),v=document.getElementById("slash-command-popover"),qe=document.getElementById("slash-command-list"),Ge=document.getElementById("chat-direct-file-input"),pe=document.getElementById("chat-emoji-picker-popover"),ye=document.getElementById("chat-emoji-lib-host"),Pe=document.getElementById("chat-sticker-panel"),Ie=document.getElementById("chat-sticker-file-input"),$e=document.getElementById("btn-toggle-emoji-picker"),Re=document.getElementById("chat-attach-submenu"),ee=document.getElementById("btn-attach-media-file"),re=document.getElementById("chat-gallery-file-input"),it=document.getElementById("chat-camera-file-input"),Qe=document.getElementById("chat-document-file-input"),L=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(j("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,H=()=>{Re&&Re.style.display!=="none"&&(Re.style.display="none",ee?.setAttribute("aria-expanded","false"),ee?.classList.remove("is-open"))},O=()=>{pe&&pe.style.display!=="none"&&(pe.style.display="none",$e?.setAttribute("aria-expanded","false"))},Q=c=>{let p=document.getElementById("chat-composer-input");if(!p||!c)return;if(p.disabled){L();return}let f=p.selectionStart??p.value.length,k=p.selectionEnd??p.value.length;p.value=p.value.slice(0,f)+c+p.value.slice(k);let x=f+c.length;p.focus();try{p.setSelectionRange(x,x)}catch{}p.dispatchEvent(new Event("input",{bubbles:!0}))},ve=()=>{if(!ye)return;let c=document.documentElement.classList.contains("dark"),p=ye.querySelector("emoji-picker");p||(p=document.createElement("emoji-picker"),p.i18n=ja,p.locale="es",p.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",p.addEventListener("emoji-click",f=>{let k=f?.detail?.unicode||"";k&&Q(k)}),ye.innerHTML="",ye.appendChild(p)),p.classList.toggle("dark",c),p.classList.toggle("light",!c)},ke={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Se=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],We=(c,p,f)=>{let k=document.createElement("canvas");k.width=512,k.height=512;let x=k.getContext("2d");return x?(x.clearRect(0,0,512,512),x.save(),x.beginPath(),x.roundRect(36,36,440,440,96),x.fillStyle=f,x.fill(),x.lineWidth=18,x.strokeStyle="#ffffff",x.stroke(),x.restore(),x.textAlign="center",x.textBaseline="middle",x.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',x.fillText(c,256,215),x.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',x.fillStyle="#ffffff",x.fillText(p,256,395),k.toDataURL("image/webp",.92)):""},ft=c=>new Promise((p,f)=>{if(c.type==="image/webp"&&c.size<=512*1024){let S=new FileReader;S.onload=()=>p(String(S.result||"")),S.onerror=()=>f(new Error("No se pudo leer el archivo WebP.")),S.readAsDataURL(c);return}let k=URL.createObjectURL(c),x=new Image;x.onload=()=>{try{let S=document.createElement("canvas");S.width=512,S.height=512;let X=S.getContext("2d");if(!X){URL.revokeObjectURL(k),f(new Error("Canvas no disponible."));return}X.clearRect(0,0,512,512);let oe=Math.min(480/x.width,480/x.height),se=Math.round(x.width*oe),fe=Math.round(x.height*oe),ce=Math.round((512-se)/2),G=Math.round((512-fe)/2);X.drawImage(x,ce,G,se,fe);let ue=S.toDataURL("image/webp",.92);URL.revokeObjectURL(k),p(ue)}catch(S){URL.revokeObjectURL(k),f(S)}},x.onerror=()=>{URL.revokeObjectURL(k),f(new Error("Imagen no v\xE1lida para sticker."))},x.src=k}),St=async(c,p="sticker.webp")=>{let f=e.conversations.find(se=>se.id===e.selectedConversationId);if(!f||!c)return;pe&&(pe.style.display="none",$e?.setAttribute("aria-expanded","false"));let k=e.replyingTo?.id||null,x=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",X=e.replyingTo?.media_url||"",oe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let se=await n(`/api/inbox/conversations/${f.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:c,media_filename:p,media_mimetype:"image/webp",reply_to_id:k,reply_to_sender:x,reply_to_body:S,reply_to_media_url:X,reply_to_media_type:oe})});if(se?.message?.id&&(e.lastSentMessageId=se.message.id),await a(),e.lastSentMessageId){let fe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);fe&&fe.scrollIntoView({behavior:"smooth",block:"end"})}}catch(se){j("Error al enviar sticker",se.message,"danger")}},Ye=null,A=async()=>{if(!Pe)return;if(ye&&(ye.style.display="none"),Pe.style.display="flex",!Ye)try{Ye=(await n("/api/inbox/stickers")).stickers||[]}catch{Ye=[]}let c=Ye.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Ye.map(f=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${P(f.media_url)}" data-sticker-name="${P(f.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${P(f.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",p=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Se.map(f=>{let k=We(f.emoji,f.label,f.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${k}" data-sticker-name="sticker_${f.id}.webp" title="Enviar sticker ${P(f.label)}">
              <img src="${k}" alt="${P(f.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;Pe.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${h("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${c}
        ${p}
      </div>
    `,Pe.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",f=>{f.stopPropagation(),Ie?.click()}),Pe.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(f=>{f.addEventListener("click",k=>{k.stopPropagation();let x=f.getAttribute("data-sticker-url")||"",S=f.getAttribute("data-sticker-name")||"sticker.webp";St(x,S)})})},R=c=>{if(c==="stickers"){ye&&(ye.style.display="none"),A();return}Pe&&(Pe.style.display="none"),ye&&(ye.style.display="block",ve())};if(Ie&&Ie.addEventListener("change",async()=>{let c=Ie.files?.[0];if(Ie.value="",!!c)try{let p=await ft(c);Ye=null,await St(p,`sticker_${Date.now()}.webp`)}catch(p){j("Error al crear sticker",p.message,"danger")}}),pe&&$e){$e.addEventListener("click",p=>{if(p.stopPropagation(),L())return;if(H(),pe.style.display==="flex")O();else{pe.style.display="flex",$e.setAttribute("aria-expanded","true");let k=pe.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";R(k)}}),pe.addEventListener("click",p=>{p.stopPropagation()}),pe.querySelectorAll(".chat-emoji-tab").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();let k=p.getAttribute("data-emoji-cat")||"emojis";pe.querySelectorAll(".chat-emoji-tab").forEach(x=>{x.classList.remove("active"),x.setAttribute("aria-selected","false")}),p.classList.add("active"),p.setAttribute("aria-selected","true"),R(k)})});let c=window;c.__turboEmojiDocListenersBound||(c.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let p=document.getElementById("chat-emoji-picker-popover"),f=document.getElementById("btn-toggle-emoji-picker");p&&p.style.display==="flex"&&(p.style.display="none",f?.setAttribute("aria-expanded","false"));let k=document.getElementById("chat-attach-submenu"),x=document.getElementById("btn-attach-media-file");k&&k.style.display!=="none"&&(k.style.display="none",x?.setAttribute("aria-expanded","false"),x?.classList.remove("is-open"))}),document.addEventListener("keydown",p=>{if(p.key==="Escape"){let f=document.getElementById("chat-emoji-picker-popover"),k=document.getElementById("btn-toggle-emoji-picker");f&&f.style.display==="flex"&&(f.style.display="none",k?.setAttribute("aria-expanded","false"),k?.focus());let x=document.getElementById("chat-attach-submenu"),S=document.getElementById("btn-attach-media-file");x&&x.style.display!=="none"&&(x.style.display="none",S?.setAttribute("aria-expanded","false"),S?.classList.remove("is-open"),S?.focus())}}))}document.getElementById("btn-bot-banner-takeover")?.addEventListener("click",()=>{document.getElementById("btn-toggle-conv-bot-mode")?.click()}),document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",c=>{c.stopPropagation(),!L()&&(O(),H(),et({sub:e,apiFetch:n,refreshInbox:a,onSelect:q}))}),ee?.addEventListener("click",c=>{if(c.stopPropagation(),L())return;if(O(),!Re){Ge?.click();return}Re.style.display==="grid"||Re.style.display==="flex"?H():(Re.style.display="grid",ee.setAttribute("aria-expanded","true"),ee.classList.add("is-open"))}),Re?.addEventListener("click",c=>{c.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{H(),re?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{H(),it?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{H(),Qe?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{H(),et({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{H();let c=e.conversations.find(p=>p.id===e.selectedConversationId);c&&Nt(c,async()=>{await a()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{H();let c=e.conversations.find(f=>f.id===e.selectedConversationId);if(!c)return;let p=()=>{Nt(c,async()=>{await a()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){p();return}j("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async f=>{let k=Number(f.coords.latitude.toFixed(6)),x=Number(f.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${c.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${k}, ${x}`,location:{latitude:k,longitude:x,name:"Mi ubicaci\xF3n actual"}})}),j("Ubicaci\xF3n enviada",`${k}, ${x}`,"success"),await a()}catch(S){j("Error enviando ubicaci\xF3n",S.message,"danger")}},()=>{p()},{enableHighAccuracy:!0,timeout:8e3})});let z=async c=>{if(c){if(c.type.startsWith("image/")){let p=e.conversations.find(f=>f.id===e.selectedConversationId);sn({imageFile:c,onSend:async f=>{if(!p)return;let k=e.replyingTo?.id||null,x=e.replyingTo?.sender||"",S=e.replyingTo?.body||"",X=e.replyingTo?.media_url||"",oe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let se=await n(`/api/inbox/conversations/${p.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:f.caption||"",sender:"agent",media_type:"image",media_url:f.dataUrl,media_filename:f.filename,media_mimetype:"image/jpeg",reply_to_id:k,reply_to_sender:x,reply_to_body:S,reply_to_media_url:X,reply_to_media_type:oe})});if(se?.message?.id&&(e.lastSentMessageId=se.message.id),await a(),e.lastSentMessageId){let fe=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);fe&&(fe.scrollIntoView({behavior:"smooth",block:"end"}),fe.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{fe.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===se?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(se){j("Error enviando imagen",se.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let p=await Zt(c);e.pendingAttachment={media_type:Ra(c.type),media_url:p,media_filename:c.name,media_mimetype:c.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(p){j("Error adjuntando archivo",p.message,"danger")}}};[Ge,re,it,Qe].forEach(c=>{c?.addEventListener("change",async()=>{let p=c.files?.[0];c.value="",await z(p)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,o()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})});let C=0,V=()=>{if(!Y||!v||!qe)return;let p=Y.value.trim();if(!p.startsWith("/")){v.style.display="none";return}let f=p.slice(1).trim().toLowerCase(),k=e.quickReplies.filter(x=>x.shortcut.toLowerCase().includes(f)||x.title.toLowerCase().includes(f)||x.body.toLowerCase().includes(f));if(k.length===0){qe.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${f}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${h("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,qe.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{et({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})}),v.style.display="flex";return}C=0,qe.innerHTML=k.map((x,S)=>`
        <button type="button" class="slash-command-item ${S===0?"active":""} js-pick-slash-qr" data-qr-id="${x.id}" data-index="${S}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${x.shortcut}</span>
              <strong style="font-size:0.82rem;">${x.title}</strong>
              ${x.media_type&&x.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${h(Bn(x.media_type),10)}
                      <span>${Bt(x.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${x.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),v.style.display="flex",qe.querySelectorAll(".js-pick-slash-qr").forEach(x=>{x.addEventListener("click",S=>{S.stopPropagation();let X=Number(x.getAttribute("data-qr-id")),oe=e.quickReplies.find(se=>se.id===X);oe&&q(oe)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",c=>{if(c.stopPropagation(),!!Y){if(v&&v.style.display==="flex"){v.style.display="none";return}Y.value.trim().startsWith("/")||(Y.value="/"),Y.focus(),V()}});let D=()=>{let c=document.getElementById("btn-chat-action"),p=c?.querySelector(".chat-action-icon-send"),f=c?.querySelector(".chat-action-icon-mic"),k=!!Y?.value.trim(),x=!!e.pendingAttachment;c&&p&&f&&(k||x?(c.classList.remove("is-mic"),c.classList.add("is-send"),c.title="Enviar mensaje",p.style.display="inline-flex",f.style.display="none"):(c.classList.remove("is-send"),c.classList.add("is-mic"),c.title="Grabar nota de voz",p.style.display="none",f.style.display="inline-flex"))},N=null,K=[],we=!1,ne=null,de=0,be=async()=>{let c=document.getElementById("btn-chat-action");if(c){if(we){N&&N.state!=="inactive"&&N.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){j("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let p=await navigator.mediaDevices.getUserMedia({audio:!0});N=new MediaRecorder(p),K=[],de=0,we=!0,c.classList.add("is-recording"),c.title="Detener y enviar nota de voz";let f=document.createElement("div");f.id="live-recording-indicator",f.className="live-voice-recording-bar",f.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${h("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(f),ne=window.setInterval(()=>{de++;let x=Math.floor(de/60),S=de%60,X=document.getElementById("recording-timer-text");X&&(X.textContent=`${x}:${S<10?"0":""}${S}`)},1e3),f.querySelector("#btn-cancel-recording")?.addEventListener("click",x=>{x.stopPropagation(),_e(!0),p.getTracks().forEach(S=>S.stop())}),N.ondataavailable=x=>{x.data.size>0&&K.push(x.data)},N.onstop=async()=>{if(p.getTracks().forEach(x=>x.stop()),_e(!1),K.length>0){let x=new Blob(K,{type:"audio/ogg; codecs=opus"}),S=new FileReader;S.onload=async()=>{let X=String(S.result);e.pendingAttachment={media_type:"audio",media_url:X,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},o()},S.readAsDataURL(x)}},N.start()}catch{we=!1,c.classList.remove("is-recording"),j("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},_e=c=>{we=!1,ne!==null&&(window.clearInterval(ne),ne=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),c&&(K=[])},ae=document.getElementById("composer-link-preview-box"),je="",De="",Fe=null,Ce=(c,p,f)=>{if(!ae)return;let k=c.title||p,x=c.description||"",S=c.image||"",X=c.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(p)}&sz=128`;ae.style.display="block",ae.innerHTML=`
      <div class="composer-link-preview-bar">
        ${S?`
          <div class="composer-link-preview-thumb-box">
            <img src="${S}" alt="" class="composer-link-preview-thumb" onerror="this.src='${X}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${X}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${h("externalLink",11)} ${P(c.domain||p)}</span>
          </div>
          <strong class="composer-link-preview-title">${P(k)}</strong>
          ${x?`<p class="composer-link-preview-desc">${P(x)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${h("close",14)}
        </button>
      </div>
    `,ae.querySelector(".js-dismiss-link-preview")?.addEventListener("click",oe=>{oe.stopPropagation(),De=f,je="",ae.style.display="none",ae.innerHTML="",Y?.focus()})},tt=()=>{if(!ae||!Y)return;let c=Y.value||"",p=Wa(c);if(p.length===0){je="",ae.style.display="none",ae.innerHTML="";return}let f=p[0];if(f===De){ae.style.display="none";return}if(f===je&&ae.innerHTML){ae.style.display="block";return}je=f;let k=f;try{k=new URL(f).hostname.replace(/^www\./,"")}catch{}let x=Pt.get(f);if(x){Ce(x,k,f);return}ae.style.display="block",ae.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${h("externalLink",11)} ${P(k)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${h("close",14)}
        </button>
      </div>
    `,ae.querySelector(".js-dismiss-link-preview")?.addEventListener("click",S=>{S.stopPropagation(),De=f,je="",ae.style.display="none",ae.innerHTML="",Y?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(f)}`).then(S=>S.json()).then(S=>{je===f&&S&&!S.error&&(Pt.set(f,S),Ce(S,k,f))}).catch(()=>{})};Y?.addEventListener("input",()=>{V(),D(),Y&&(Y.style.height="auto",Y.style.height=`${Math.min(Y.scrollHeight,120)}px`),clearTimeout(Fe),Fe=setTimeout(tt,320)}),Y?.value.trim()&&tt(),document.addEventListener("click",c=>{if(!v||v.style.display==="none")return;let p=c.target;!v.contains(p)&&p.id!=="btn-trigger-slash-menu"&&p!==Y&&(v.style.display="none")}),Y?.addEventListener("keydown",c=>{if(v&&v.style.display!=="none"){let p=Array.from(qe?.querySelectorAll(".slash-command-item")||[]);if(c.key==="Escape"){v.style.display="none";return}if(c.key==="ArrowDown"){c.preventDefault(),p.length>0&&(p[C]?.classList.remove("active"),C=(C+1)%p.length,p[C]?.classList.add("active"),p[C]?.scrollIntoView({block:"nearest"}));return}if(c.key==="ArrowUp"){c.preventDefault(),p.length>0&&(p[C]?.classList.remove("active"),C=(C-1+p.length)%p.length,p[C]?.classList.add("active"),p[C]?.scrollIntoView({block:"nearest"}));return}if(c.key==="Tab"||c.key==="Enter"&&!c.shiftKey){c.preventDefault();let f=p[C]||p[0];if(f){let k=Number(f.getAttribute("data-qr-id")),x=e.quickReplies.find(S=>S.id===k);if(x){q(x);return}}}}if(c.key==="Enter"&&!c.shiftKey){if(c.preventDefault(),c.isComposing||c.keyCode===229)return;J?.requestSubmit()}});let ht=async c=>{let p=c.clipboardData?.items;if(!(!p||p.length===0)){for(let f=0;f<p.length;f++){let k=p[f];if(k.type.indexOf("image")!==-1||k.kind==="file"&&k.type.startsWith("image/")){let x=k.getAsFile();if(x){c.preventDefault();try{let S=await Zt(x);e.pendingAttachment={media_type:"image",media_url:S,media_filename:x.name||`captura_${Date.now()}.png`,media_mimetype:x.type||"image/png"},o(),document.getElementById("chat-composer-input")?.focus(),j("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(S){j("Error al procesar imagen pegada",S.message,"danger")}return}}}setTimeout(tt,80)}};Y?.addEventListener("paste",ht),J?.addEventListener("submit",async c=>{if(c.preventDefault(),!te)return;if(je="",De="",ae&&(ae.style.display="none",ae.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!Y?.value.trim()){be();return}let k=Y?.value.trim()||"",x=e.pendingAttachment;if(!k&&!x){Y?.focus();return}Y&&(Y.value="",Y.style.height="auto",Y.focus()),e.pendingAttachment=null,v&&(v.style.display="none"),D();let S=e.replyingTo?.id||null,X=e.replyingTo?.sender||"",oe=e.replyingTo?.body||"",se=e.replyingTo?.media_url||"",fe=e.replyingTo?.media_type||"none";e.replyingTo=null;let ce=new Date,G=String(ce.getHours()).padStart(2,"0"),ue=String(ce.getMinutes()).padStart(2,"0"),Ae=-Date.now(),Be=te.id,Je={id:Ae,conversation_id:Be,sender_type:"agent",sender_name:"Agente",body:k||(x?`[${x.media_type}]`:""),delivery_via:te.octuvia_conversation_id?"octuvia":"meta",time_label:`${G}:${ue}`,media_type:x?.media_type||"none",media_url:x?.media_url||"",media_filename:x?.media_filename||"",media_mimetype:x?.media_mimetype||"",delivery_status:"queued",created_at:ce.toISOString(),reply_to_id:S,reply_to_sender:X,reply_to_body:oe,reply_to_media_url:se,reply_to_media_type:fe};e.messages=[...e.messages,Je],Ve.set(Be,e.messages),te.last_message_text=k||x?.media_filename||"Archivo adjunto",te.last_message_time=`${G}:${ue}`,e.lastSentMessageId=Ae,o(),document.querySelector(`.chat-msg-row[data-id="${Ae}"]`)?.scrollIntoView({behavior:"auto",block:"end"}),document.getElementById("chat-composer-input")?.focus();try{let Le=`/api/inbox/conversations/${Be}/messages`,Ue={body:k,media_type:x?.media_type||"none",media_url:x?.media_url||"",media_filename:x?.media_filename||"",media_mimetype:x?.media_mimetype||"",reply_to_id:S,reply_to_sender:X,reply_to_body:oe,reply_to_media_url:se,reply_to_media_type:fe},Ke=!!(x&&x.media_url.length>7e5),Te=Ke?es(x?.media_filename||"archivo"):null,st;try{st=Ke?await ts(Le,Ue,nt=>Te?.update(nt)):await n(Le,{method:"POST",body:JSON.stringify(Ue)})}finally{Te?.done()}if(st?.message?.id){let nt=st.message;e.lastSentMessageId=nt.id;let vt=Ve.get(Be)||e.messages,rt=vt.some(Ee=>Ee.id===nt.id)?vt.filter(Ee=>Ee.id!==Ae):vt.map(Ee=>Ee.id===Ae?nt:Ee);Ve.set(Be,rt),e.selectedConversationId===Be&&(e.messages=rt,o())}else a()}catch(Le){let Ke=(Ve.get(Be)||e.messages).map(Te=>Te.id===Ae?{...Te,delivery_status:"failed"}:Te);Ve.set(Be,Ke),e.selectedConversationId===Be&&(e.messages=Ke,o()),j("Error al enviar mensaje",Le.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(c=>{c.addEventListener("click",p=>{p.stopPropagation();let f=Number(c.getAttribute("data-id")),k=c.getAttribute("data-sender")||"Contacto",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",X=c.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:k,body:x,media_type:S,media_url:X},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(c=>{c.addEventListener("dblclick",p=>{p.stopPropagation();let f=Number(c.getAttribute("data-id")),k=c.getAttribute("data-sender")||"Contacto",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",X=c.getAttribute("data-media-url")||"";if(!f)return;e.replyingTo={id:f,sender:k,body:x,media_type:S,media_url:X},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(c=>{c.addEventListener("click",p=>{p.stopPropagation();let f=c.getAttribute("data-target-id");if(!f)return;let k=document.querySelector(`.chat-msg-row[data-id="${f}"]`);k?(k.scrollIntoView({behavior:"smooth",block:"center"}),k.classList.remove("chat-msg-highlight-pulse"),k.offsetWidth,k.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{k.classList.remove("chat-msg-highlight-pulse")},2600)):j("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(c=>{c.addEventListener("click",p=>{p.stopPropagation();let f=Number(c.getAttribute("data-id")),k=c.getAttribute("data-sender")||"",x=c.getAttribute("data-body")||"",S=c.getAttribute("data-media-type")||"none",X=c.getAttribute("data-media-url")||"",oe=c.getAttribute("data-media-filename")||"";f&&jn({messageId:f,sender:k,body:x,mediaType:S,mediaUrl:X,mediaFilename:oe,sub:e,apiFetch:n,refreshInbox:a})})});let Pn=document.getElementById("chat-messages-scroller");Pn&&Pn.addEventListener("contextmenu",c=>{let f=c.target?.closest(".chat-msg-row");if(!f)return;c.preventDefault(),c.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(Te=>Te.remove());let k=Number(f.getAttribute("data-id")),x=f.getAttribute("data-sender")||"",S=f.getAttribute("data-body")||"",X=f.getAttribute("data-media-type")||"none",oe=f.getAttribute("data-media-url")||"",se=f.getAttribute("data-media-filename")||"",fe=f.getAttribute("data-is-incoming")==="true",ce=f.getAttribute("data-is-deleted")==="true";if(!k||ce)return;let G=document.createElement("div");G.className="chat-msg-context-menu";let ue=!fe&&!ce&&(X==="none"||!!S);G.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${h("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${h("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${h("forward",14)}
          <span>Reenviar</span>
        </button>
        ${ue?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${h("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${h("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(G);let Ae=195,Be=ue?210:170,Je=c.clientX,Oe=c.clientY;Je+Ae>window.innerWidth&&(Je=window.innerWidth-Ae-12),Oe+Be>window.innerHeight&&(Oe=window.innerHeight-Be-12),G.style.left=`${Math.max(10,Je)}px`,G.style.top=`${Math.max(10,Oe)}px`;let Le=()=>{G.remove(),document.removeEventListener("click",Ue),document.removeEventListener("keydown",Ke)},Ue=Te=>{G.contains(Te.target)||Le()},Ke=Te=>{Te.key==="Escape"&&Le()};setTimeout(()=>{document.addEventListener("click",Ue),document.addEventListener("keydown",Ke)},10),G.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Le();let Te=S||oe;if(Te)try{await navigator.clipboard.writeText(Te),j("Copiado","Contenido copiado al portapapeles.","info")}catch{j("Error","No se pudo copiar al portapapeles.","danger")}}),G.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Le(),e.replyingTo={id:k,sender:x,body:S,media_type:X,media_url:oe},o(),document.getElementById("chat-composer-input")?.focus()}),G.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Le(),jn({messageId:k,sender:x,body:S,mediaType:X,mediaUrl:oe,mediaFilename:se,sub:e,apiFetch:n,refreshInbox:a})}),G.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Le(),Zi({messageId:k,currentBody:S,sub:e,apiFetch:n,refreshInbox:a})}),G.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Le(),await Ot({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${k}`,{method:"DELETE"}),j("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await a()}catch(st){j("Error al eliminar",st.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",c=>{c.stopPropagation(),e.replyingTo=null,o(),document.getElementById("chat-composer-input")?.focus()});let Lt=document.getElementById("chat-main-column"),Rt=document.getElementById("chat-dropzone-overlay");if(Lt&&Rt){let c=0;Lt.addEventListener("dragenter",p=>{p.preventDefault(),p.stopPropagation(),c++,Rt.style.display="flex"}),Lt.addEventListener("dragover",p=>{p.preventDefault(),p.stopPropagation()}),Lt.addEventListener("dragleave",p=>{p.preventDefault(),p.stopPropagation(),c--,c<=0&&(c=0,Rt.style.display="none")}),Lt.addEventListener("drop",async p=>{p.preventDefault(),p.stopPropagation(),c=0,Rt.style.display="none";let f=p.dataTransfer?.files;if(!f||f.length===0)return;let k=f[0];if(k.type.startsWith("image/")){let x=e.conversations.find(S=>S.id===e.selectedConversationId);sn({imageFile:k,onSend:async S=>{if(!x)return;let X=e.replyingTo?.id||null,oe=e.replyingTo?.sender||"",se=e.replyingTo?.body||"",fe=e.replyingTo?.media_url||"",ce=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let G=await n(`/api/inbox/conversations/${x.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:S.caption||"",sender:"agent",media_type:"image",media_url:S.dataUrl,media_filename:S.filename,media_mimetype:"image/jpeg",reply_to_id:X,reply_to_sender:oe,reply_to_body:se,reply_to_media_url:fe,reply_to_media_type:ce})});if(G?.message?.id&&(e.lastSentMessageId=G.message.id),await a(),e.lastSentMessageId){let ue=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);ue&&(ue.scrollIntoView({behavior:"smooth",block:"end"}),ue.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{ue.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===G?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(G){j("Error enviando imagen",G.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let x=await Zt(k);e.pendingAttachment={media_type:Ra(k.type),media_url:x,media_filename:k.name,media_mimetype:k.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(x){j("Error adjuntando archivo",x.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",Z),document.querySelectorAll(".js-open-media-lightbox").forEach(c=>{c.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation();let f=c.getAttribute("data-media-type")||"image",k=c.getAttribute("data-media-url")||"",x=c.getAttribute("data-media-title")||"Archivo adjunto";k&&Ji({mediaType:f,mediaUrl:k,mediaTitle:x})})});let Rn=document.getElementById("chat-messages-scroller");Rn&&Ki(Rn,c=>{e.replyingTo=c,o(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(j("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),Ja()),o()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let c=document.getElementById("inbox-notification-banner");c&&(c.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(c=>{c.addEventListener("click",()=>{$&&($.style.display="none"),B&&(B.style.display="none"),Xi({sub:e,apiFetch:n,refreshInbox:a,rerender:o})})}),Fi().catch(()=>{})}function Ya(t){let{sub:e,apiFetch:n,rerender:a}=t,i=e.connections||{};i&&(Un({onReloadConnections:async()=>{let o=await n("/api/connections");e.connections=o.connections,a()},notify:(o,s)=>{j("Octuvia API",o,s==="error"?"danger":s==="success"?"success":"info")}}),nn(),i.wa_active_mode==="qr"&&(en=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){nn();return}try{let s=(await n("/api/connections")).connections,d=e.connections?.wa_qr_status,u=e.connections?.wa_qr_session_code;if(d!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,j("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),a();return}if(s.wa_qr_status!==d||s.wa_qr_session_code!==u){e.connections=s;let m=document.getElementById("wa-real-qr-img");m&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?m.src=s.wa_qr_session_code:a()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(o=>{o.addEventListener("click",async()=>{let s=o.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let d=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=d.connections,j(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),a()}catch(d){j("Error cambiando modalidad",d.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;try{let d=document.getElementById("conn-wa-qr-phone")?.value,u=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:d})});e.connections=u.connections,j("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),a()}catch(d){j("Error generando QR",d.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Ot({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,j("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),a()}catch(s){j("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",o=>{let s=o.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),j("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-fb-token")?.value?.trim(),u=document.getElementById("conn-fb-page-id")?.value?.trim(),m=document.getElementById("conn-fb-page-name")?.value?.trim();try{let r=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:d,page_id:u,page_name:m})});e.connections=r.connections,j("Facebook Conectado y Verificado",`P\xE1gina "${r.pageName}" vinculada exitosamente. Se sincronizaron ${r.syncedConversations} chats y ${r.syncedMessages} mensajes.`,"success"),a()}catch(r){j("Error al verificar Facebook",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=o.connections,j("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),a()}catch(o){j("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-ig-username")?.value?.trim(),u=document.getElementById("conn-ig-id")?.value?.trim(),m=document.getElementById("conn-ig-token")?.value?.trim();try{let r=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:d,account_id:u,token:m})});e.connections=r.connections,j("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),a()}catch(r){j("Error al verificar Instagram",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=o.connections,j("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),a()}catch(o){j("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-tt-handle")?.value?.trim(),u=document.getElementById("conn-tt-key")?.value?.trim(),m=document.getElementById("conn-tt-token")?.value?.trim();try{let r=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:d,client_key:u,token:m})});e.connections=r.connections,j("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),a()}catch(r){j("Error al verificar TikTok",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=o.connections,j("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),a()}catch(o){j("Error al desconectar",o.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let o=u=>document.getElementById(u)?.value?.trim(),s=u=>document.getElementById(u)?.checked,d={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:o("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:o("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:o("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:o("octuvia-wa-account-manual")||o("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:o("octuvia-fb-account-manual")||o("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:o("octuvia-ig-account-manual")||o("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:o("conn-tt-handle")??i.tt_account_handle,tt_client_key:o("conn-tt-key")??i.tt_client_key,tt_access_token:o("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify(d)});e.connections=u.connections,j("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),a()}catch(u){j("Error guardando conexiones",u.message,"danger")}}))}var ge={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function is(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function an(t,e={}){let n=is(),a=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),a&&(i["x-tenant-id"]=a);let o=await fetch(t,{...e,headers:i,credentials:"include"}),s=await o.text(),d={};try{d=s?JSON.parse(s):{}}catch{d={error:s||"Error de respuesta del servidor"}}if(!o.ok)throw new Error(d.error||d.message||`Error HTTP ${o.status}`);return d}async function eo(){let t=ge.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${ge.messageLimit||250}`:"/api/inbox",n=await an(e);ge.conversations=n.conversations||[],ge.messages=n.messages||[],ge.connections=n.connections||null,ge.quickReplies=n.quickReplies||[],ge.tags=n.tags||[],ge.notes=n.notes||[],ge.users=n.users||[],!ge.selectedConversationId&&ge.conversations.length>0&&window.innerWidth>768&&(ge.selectedConversationId=ge.conversations[0].id)}function ss(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=ge.conversations.reduce((n,a)=>n+Number(a.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function to(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&ge.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var Za=null;function qn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;to(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&Za===ge.selectedConversationId,a=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,o=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Va(ge,s,!0),ss(),Qa({sub:ge,apiFetch:an,refreshInbox:async()=>{await eo(),qn()},goToConnectionsTab:()=>{let m=window;typeof m.switchTab=="function"&&m.switchTab("settings"),typeof m.switchConfigSubTab=="function"&&m.switchConfigSubTab("connections"),setTimeout(()=>{ao()},60)},rerender:()=>qn()});let d=document.getElementById("chat-messages-scroller");if(d)if(!n||i){d.scrollTop=d.scrollHeight;let r=Date.now()+4e3,y=!0,g=()=>{y&&Date.now()<r&&(d.scrollTop=d.scrollHeight)};d.addEventListener("load",g,!0),d.addEventListener("loadedmetadata",g,!0);let b=()=>{y=!1};d.addEventListener("wheel",b,{passive:!0,once:!0}),d.addEventListener("touchmove",b,{passive:!0,once:!0})}else d.scrollTop=a;let u=document.querySelector(".inbox-conversations-list");u&&o>0&&(u.scrollTop=o),Za=ge.selectedConversationId}function no(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=Ga(ge.connections,!0),Ya({sub:ge,apiFetch:an,rerender:()=>no()}))}var Hn=!1;async function rs(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){Hn||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!Hn)&&(await eo(),Hn=!0),qn()}catch(n){e.innerHTML=`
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
    `}}}async function ao(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!ge.connections){let n=await an("/api/connections");ge.connections=n.connections}no()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?to(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:rs,mountConnections:ao,getState:()=>ge};})();
