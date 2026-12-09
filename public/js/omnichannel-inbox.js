"use strict";(()=>{function C(t,e,n="info"){let a=n==="danger"?"error":n==="warning"?"warning":n==="success"?"success":"info",i=window;if(typeof i.showToast=="function"){i.showToast(`${t}: ${e}`,a);return}console.log(`[Toast ${a}] ${t}: ${e}`)}function Ht(t){return new Promise(e=>{let n=document.getElementById("omnichannel-confirm-dialog");n&&n.remove();let a=document.createElement("dialog");a.id="omnichannel-confirm-dialog",a.className="crm-modal-surface",a.setAttribute("data-style","modern-clean"),a.style.cssText="padding:0;border:none;border-radius:18px;max-width:420px;width:92%;box-shadow:0 24px 60px rgba(0,0,0,0.45);background:var(--widget-bg,#ffffff);color:var(--text-primary,#0f172a);";let i=t.variant==="danger"?"#ef4444":t.variant==="warning"?"#f59e0b":"#4f46e5";a.innerHTML=`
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

${t.message}`))})}var On={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',smartphone:'<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',type:'<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',sparkles:'<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',menu:'<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',check:'<polyline points="20 6 9 17 4 12"/>',messageSquare:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 1.8 1.7 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1.7.3 1.4.5 2.1.6.3 0 .5.3.5.6v2c0 .3-.2.6-.6.6C10.9 15.5 8.5 13.1 8.5 7.1c0-.4.3-.6.6-.6h2c.3 0 .6.2.6.5.1.7.3 1.4.6 2.1.1.2.1.5-.1.7L9.5 9.5z"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',tiktok:'<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',qrCode:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M7 7h.01M17 7h.01M7 17h.01"/>',bot:'<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',stickyNote:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',slash:'<line x1="16" y1="3" x2="8" y2="21"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',play:'<polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/>',pause:'<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>',square:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>',circle:'<circle cx="12" cy="12" r="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',undo:'<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',rotateCw:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',cornerUpLeft:'<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',cornerUpRight:'<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',forward:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',uploadCloud:'<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'};function f(t,e=16,n=""){let a=On[t]||On.info;return`<svg class="crm-svg-icon ${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${a}</svg>`}var zn={all:"ri-chat-3-line",whatsapp:"ri-whatsapp-line",facebook:"ri-messenger-line",instagram:"ri-instagram-line",tiktok:"ri-tiktok-line"};function nn(t,e=18,n=""){return`<i class="${zn[t]||zn.all} crm-brand-filled-icon ${n}" style="font-size:${e}px;line-height:1;font-weight:400;display:inline-flex;align-items:center;justify-content:center;" aria-hidden="true"></i>`}function ao(t,e){if(!e.points||e.points.length===0)return;if(t.save(),t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0,t.globalAlpha=1,t.globalCompositeOperation="source-over",t.strokeStyle=e.color,t.lineWidth=e.width,t.lineCap="round",t.lineJoin="round",t.fillStyle="transparent",e.points.length===1){t.beginPath(),t.arc(e.points[0].x,e.points[0].y,Math.max(.5,e.width/2),0,Math.PI*2),t.fillStyle=e.color,t.fill(),t.restore();return}if(t.beginPath(),e.points.length===2){t.moveTo(e.points[0].x,e.points[0].y),t.lineTo(e.points[1].x,e.points[1].y),t.stroke(),t.restore();return}t.moveTo(e.points[0].x,e.points[0].y);for(let i=1;i<e.points.length-1;i++){let o=e.points[i],s=e.points[i+1],d=(o.x+s.x)/2,u=(o.y+s.y)/2;t.quadraticCurveTo(o.x,o.y,d,u)}let n=e.points[e.points.length-1],a=e.points[e.points.length-2];t.quadraticCurveTo(a.x,a.y,n.x,n.y),t.stroke(),t.restore()}function Pt(t,e,n,a,i,o){if(typeof t.roundRect=="function"){t.roundRect(e,n,a,i,Math.min(o,Math.min(Math.abs(a),Math.abs(i))/2));return}let s=Math.min(Math.abs(a),Math.abs(i)),d=Math.min(o,s/2);t.beginPath(),t.moveTo(e+d,n),t.lineTo(e+a-d,n),t.quadraticCurveTo(e+a,n,e+a,n+d),t.lineTo(e+a,n+i-d),t.quadraticCurveTo(e+a,n+i,e+a-d,n+i),t.lineTo(e+d,n+i),t.quadraticCurveTo(e,n+i,e,n+i-d),t.lineTo(e,n+d),t.quadraticCurveTo(e,n,e+d,n),t.closePath()}function an(t){let{imageFile:e,onSend:n,onCancel:a}=t,i=document.createElement("div");i.className="wa-photo-editor-overlay",document.body.appendChild(i);let o=new FileReader;o.onload=()=>{let d=new Image;d.onload=()=>{s(d)},d.src=String(o.result)},o.readAsDataURL(e);function s(d){let u=0,p="#10b981",r=7,g="none",b=[],y=[],x=[],v=null,I=!1,q=!1,c=null,M=0,T=0,_=0,S=0,B=0,Q=0,V=36,ie=0,$e=null,le=0,ve=0,Z=0,_e=0;i.innerHTML=`
      <div class="wa-photo-editor-container">
        <!-- Barra Superior WhatsApp Tools (Dise\xF1o Responsivo en 2 filas compactas) -->
        <header class="wa-editor-topbar">
          <div class="wa-editor-topbar-row1">
            <div class="wa-editor-actions-left">
              <button type="button" class="wa-editor-btn" id="wa-btn-cancel" title="Cancelar">
                ${f("close",18)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-rotate" title="Girar 90\xB0">
                ${f("rotateCw",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-undo" title="Deshacer acci\xF3n">
                ${f("undo",16)}
              </button>
              <button type="button" class="wa-editor-btn" id="wa-btn-delete-selected" title="Eliminar elemento seleccionado" style="color:#ef4444;display:none;">
                ${f("trash",16)}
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
                ${["#10b981","#3b82f6","#ef4444","#f59e0b","#8b5cf6","#ffffff","#000000"].map((A,O)=>`
                    <button type="button" class="wa-color-swatch ${O===0?"active":""}" style="background-color:${A};" data-color="${A}"></button>
                  `).join("")}
              </div>
            </div>
          </div>

          <!-- Selector de Herramientas Desplazable Horizontalmente para M\xF3vil y PC -->
          <div class="wa-editor-tools-scroller">
            <button type="button" class="wa-tool-pill" data-tool="pencil" title="Dibujar trazo libre">
              ${f("edit",16)}
              <span class="wa-tool-name">L\xE1piz</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="arrow" title="Insertar Flecha">
              ${f("arrowRight",16)}
              <span class="wa-tool-name">Flecha</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="rect" title="Insertar Rect\xE1ngulo / Cuadrado">
              ${f("square",16)}
              <span class="wa-tool-name">Cuadrado</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="circle" title="Insertar C\xEDrculo">
              ${f("circle",16)}
              <span class="wa-tool-name">C\xEDrculo</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="text" title="Escribir Texto">
              ${f("type",16)}
              <span class="wa-tool-name">Texto</span>
            </button>
            <button type="button" class="wa-tool-pill" data-tool="emoji" title="Stickers y Emoticones">
              ${f("smile",16)}
              <span class="wa-tool-name">Sticker</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-location" title="A\xF1adir Sticker de Ubicaci\xF3n">
              ${f("mapPin",16)}
              <span class="wa-tool-name">Ubicaci\xF3n</span>
            </button>
            <button type="button" class="wa-tool-pill" id="wa-tool-clock" title="A\xF1adir Sticker de Hora / Reloj">
              ${f("clock",16)}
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
              ${f("smile",18)}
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
            ${f("send",19)}
          </button>
        </footer>
      </div>
    `;let D=i.querySelector("#wa-photo-canvas"),w=D.getContext("2d"),We=i.querySelector("#wa-editor-viewport"),Ee=i.querySelector("#wa-stickers-popover"),be=i.querySelector("#wa-caption-input"),ke=i.querySelector("#wa-btn-delete-selected"),He=i.querySelector("#wa-input-modal"),Ce=i.querySelector("#wa-input-modal-title"),we=i.querySelector("#wa-input-modal-text"),Ne=i.querySelector("#wa-input-modal-cancel"),te=i.querySelector("#wa-input-modal-confirm"),se=null;function tt(A,O){return new Promise(P=>{Ce.textContent=A,we.value=O,He.style.display="flex",we.focus(),we.select(),se=P})}let De=A=>{He.style.display="none",se&&(se(A),se=null)};Ne.addEventListener("click",()=>De(null)),te.addEventListener("click",()=>De(we.value.trim()||null)),we.addEventListener("keydown",A=>{A.key==="Enter"?(A.preventDefault(),De(we.value.trim()||null)):A.key==="Escape"&&De(null)});function $(){x.push({objects:JSON.parse(JSON.stringify(b)),strokes:JSON.parse(JSON.stringify(y))}),x.length>25&&x.shift()}function H(){let A=u===90||u===270,O=A?d.naturalHeight:d.naturalWidth,P=A?d.naturalWidth:d.naturalHeight,j=Math.min(We.clientWidth-20,960),G=Math.min(We.clientHeight-20,680),N=Math.min(j/O,G/P,1);D.width=O,D.height=P,D.style.width=`${Math.round(O*N)}px`,D.style.height=`${Math.round(P*N)}px`,z()}function z(){w.clearRect(0,0,D.width,D.height),w.save(),w.translate(D.width/2,D.height/2),w.rotate(u*Math.PI/180);let A=u===90||u===270,O=A?D.height:D.width,P=A?D.width:D.height;w.drawImage(d,-O/2,-P/2,O,P),w.restore();for(let j of y)ao(w,j);for(let j of b){w.save(),w.translate(j.x+j.width/2,j.y+j.height/2),w.rotate(j.rotation);let G=j.width/2,N=j.height/2;if(j.type==="rect")w.lineWidth=j.strokeWidth||6,w.strokeStyle=j.color,w.strokeRect(-G,-N,j.width,j.height);else if(j.type==="circle")w.beginPath(),w.lineWidth=j.strokeWidth||6,w.strokeStyle=j.color,w.ellipse(0,0,Math.abs(G),Math.abs(N),0,0,Math.PI*2),w.stroke();else if(j.type==="arrow"){let F=j.strokeWidth||7;w.beginPath(),w.lineWidth=F,w.strokeStyle=j.color,w.fillStyle=j.color,w.moveTo(-G,0),w.lineTo(G-F*2.5,0),w.stroke(),w.beginPath(),w.moveTo(G,0),w.lineTo(G-F*3.5,-F*2),w.lineTo(G-F*3.5,F*2),w.closePath(),w.fill()}else if(j.type==="text")w.font=`bold ${j.fontSize||36}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.fillStyle=j.color,w.textAlign="center",w.textBaseline="middle",w.shadowColor="rgba(0,0,0,0.85)",w.shadowBlur=Math.round((j.fontSize||36)*.2),w.fillText(j.text||"",0,0);else if(j.type==="emoji")w.font=`${j.fontSize||64}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(j.text||"\u2B50",0,0);else if(j.type==="location"){let F=j.width,K=j.height,fe=K/2,ne=K/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.28)",w.shadowBlur=Math.round(14*ne),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*ne);let pe=j.cardStyle==="dark";pe?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Pt(w,-G,-N,F,K,fe),w.fill(),w.restore(),w.strokeStyle=pe?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=pe?1.5:1,Pt(w,-G,-N,F,K,fe),w.stroke();let me=ne,ee=-G+20*me+6*me,Se=-2*me;w.save(),w.translate(ee,Se),w.scale(me,me),w.beginPath(),w.ellipse(0,11,4.5,2,0,0,Math.PI*2),w.fillStyle="rgba(0, 0, 0, 0.22)",w.fill(),w.beginPath(),w.arc(0,-3,7.8,Math.PI*.8,Math.PI*.2,!0),w.lineTo(0,9.5),w.closePath(),w.fillStyle=j.color&&j.color!=="#ffffff"&&j.color!=="#000000"?j.color:"#ef4444",w.fill(),w.beginPath(),w.arc(0,-3,3,0,Math.PI*2),w.fillStyle="#ffffff",w.fill(),w.restore();let Be=ee+17*me;w.font=`bold ${j.fontSize||Math.round(20*me)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=pe?"#ffffff":"#0f172a",w.fillText(j.text||"Lima, Per\xFA",Be,0)}else if(j.type==="clock"){let F=j.width,K=j.height,fe=K/2,ne=K/50;w.save(),w.shadowColor="rgba(0, 0, 0, 0.32)",w.shadowBlur=Math.round(14*ne),w.shadowOffsetX=0,w.shadowOffsetY=Math.round(4*ne);let pe=j.cardStyle!=="white";pe?w.fillStyle="rgba(15, 23, 42, 0.9)":w.fillStyle="#ffffff",Pt(w,-G,-N,F,K,fe),w.fill(),w.restore(),w.strokeStyle=pe?"rgba(255, 255, 255, 0.22)":"rgba(0, 0, 0, 0.08)",w.lineWidth=pe?1.5:1,Pt(w,-G,-N,F,K,fe),w.stroke();let me=-G+20*ne+6*ne,ee=0,Se=9.8*ne;w.beginPath(),w.arc(me,ee,Se,0,Math.PI*2),w.fillStyle=pe?"rgba(56, 189, 248, 0.25)":"rgba(37, 99, 235, 0.12)",w.fill(),w.strokeStyle=j.color&&j.color!=="#ffffff"&&j.color!=="#000000"?j.color:pe?"#38bdf8":"#2563eb",w.lineWidth=2*ne,w.stroke(),w.beginPath(),w.arc(me,ee,1.8*ne,0,Math.PI*2),w.fillStyle=pe?"#38bdf8":"#2563eb",w.fill();let Be=(j.text||"12:00").split(":"),Ve=parseInt(Be[0],10)||12,Pe=parseInt(Be[1],10)||0,Me=(Ve%12+Pe/60)*(Math.PI/6)-Math.PI/2,mt=Pe*(Math.PI/30)-Math.PI/2;w.beginPath(),w.moveTo(me,ee),w.lineTo(me+Math.cos(Me)*(Se*.54),ee+Math.sin(Me)*(Se*.54)),w.strokeStyle=pe?"#ffffff":"#0f172a",w.lineWidth=2.2*ne,w.lineCap="round",w.stroke(),w.beginPath(),w.moveTo(me,ee),w.lineTo(me+Math.cos(mt)*(Se*.78),ee+Math.sin(mt)*(Se*.78)),w.strokeStyle=pe?"#38bdf8":"#2563eb",w.lineWidth=1.6*ne,w.lineCap="round",w.stroke();let at=me+17*ne;w.font=`bold ${j.fontSize||Math.round(24*ne)}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`,w.textAlign="left",w.textBaseline="middle",w.fillStyle=pe?"#ffffff":"#0f172a",w.fillText(j.text||"12:00",at,0)}if(v===j.id){let F=Y(),K=10*F,fe=Math.max(8*F,8),ne=26*F;w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*F,2),w.setLineDash([6*F,6*F]),w.strokeRect(-G-K,-N-K,j.width+K*2,j.height+K*2),w.setLineDash([]);let pe=[{x:-G-K,y:-N-K},{x:G+K,y:-N-K},{x:-G-K,y:N+K},{x:G+K,y:N+K}];for(let me of pe)w.beginPath(),w.arc(me.x,me.y,fe,0,Math.PI*2),w.fillStyle="#10b981",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*F,2),w.stroke();w.beginPath(),w.moveTo(0,-N-K),w.lineTo(0,-N-K-ne),w.strokeStyle="#3b82f6",w.lineWidth=Math.max(2*F,2),w.stroke(),w.beginPath(),w.arc(0,-N-K-ne,fe,0,Math.PI*2),w.fillStyle="#3b82f6",w.fill(),w.strokeStyle="#ffffff",w.lineWidth=Math.max(2*F,2),w.stroke()}w.restore()}ke&&(ke.style.display=v?"inline-flex":"none")}function Y(){let A=D.getBoundingClientRect();return A.width?D.width/A.width:1}function xe(A){let O=D.getBoundingClientRect(),P="touches"in A&&A.touches.length>0?A.touches[0].clientX:A.clientX,j="touches"in A&&A.touches.length>0?A.touches[0].clientY:A.clientY,G=D.width/O.width,N=D.height/O.height;return{x:(P-O.left)*G,y:(j-O.top)*N}}function Te(A,O){let P=Y(),j=Math.max(30*P,30),G=26*P;for(let N=b.length-1;N>=0;N--){let F=b[N],K=F.x+F.width/2,fe=F.y+F.height/2,ne=A-K,pe=O-fe,me=Math.cos(-F.rotation),ee=Math.sin(-F.rotation),Se=ne*me-pe*ee,Be=ne*ee+pe*me,Ve=F.width/2,Pe=F.height/2,Me=10*P;if(v===F.id){if(Math.hypot(Se,Be-(-Pe-Me-G))<=j)return{hitObject:F,handle:"rotate"};let mt=[{x:-Ve-Me,y:-Pe-Me},{x:Ve+Me,y:-Pe-Me},{x:-Ve-Me,y:Pe+Me},{x:Ve+Me,y:Pe+Me}];for(let at of mt)if(Math.hypot(Se-at.x,Be-at.y)<=j)return{hitObject:F,handle:"scale"}}if(Math.abs(Se)<=Ve+Me+15*P&&Math.abs(Be)<=Pe+Me+15*P)return{hitObject:F,handle:null}}return{hitObject:null,handle:null}}let Le=A=>{let{x:O,y:P}=xe(A);if(le=O,ve=P,Z=O,_e=P,g==="pencil"){$();let N=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720));$e={color:p,width:Math.round(r*N),points:[{x:O,y:P}]},y.push($e),z(),A.cancelable&&A.preventDefault();return}let{hitObject:j,handle:G}=Te(O,P);j?(v=j.id,M=O,T=P,_=j.x,S=j.y,B=j.width,Q=j.height,V=j.fontSize||36,ie=j.rotation||0,G==="scale"||G==="rotate"?(q=!0,c=G):I=!0,z(),A.cancelable&&A.preventDefault()):(v=null,z())},Fe=A=>{let{x:O,y:P}=xe(A);if(Z=O,_e=P,g==="pencil"&&$e){let j=$e.points[$e.points.length-1];(!j||Math.hypot(O-j.x,P-j.y)>=2)&&($e.points.push({x:O,y:P}),z()),A.cancelable&&A.preventDefault();return}if(I&&v){let j=b.find(G=>G.id===v);j&&(j.x=_+(O-M),j.y=S+(P-T),z()),A.cancelable&&A.preventDefault();return}if(q&&v&&c){let j=b.find(G=>G.id===v);if(j){let G=_+B/2,N=S+Q/2;if(c==="scale"){let F=Math.hypot(O-G,P-N),K=Math.max(20,Math.hypot(M-G,T-N)),fe=F/K,ne=Math.max(28,Math.round(B*fe)),pe=Math.max(28,Math.round(Q*fe));j.x=G-ne/2,j.y=N-pe/2,j.width=ne,j.height=pe,V&&(j.fontSize=Math.max(14,Math.round(V*fe)))}else if(c==="rotate"){let F=Math.atan2(P-N,O-G),K=Math.atan2(T-N,M-G);j.rotation=ie+(F-K)}z()}A.cancelable&&A.preventDefault()}},nt=()=>{let A=Math.hypot(le-Z,ve-_e);if(v&&!q&&!$e&&A<8){let O=b.find(P=>P.id===v);O&&(O.type==="location"||O.type==="clock")&&($(),O.cardStyle=O.cardStyle==="white"?"dark":"white",z())}g==="pencil"&&$e&&($e=null),(I||q)&&$(),I=!1,q=!1,c=null};D.addEventListener("mousedown",Le),window.addEventListener("mousemove",Fe),window.addEventListener("mouseup",nt),D.addEventListener("touchstart",Le,{passive:!1}),window.addEventListener("touchmove",Fe,{passive:!1}),window.addEventListener("touchend",nt,{passive:!1}),i.querySelectorAll(".wa-color-swatch").forEach(A=>{A.addEventListener("click",()=>{if(i.querySelectorAll(".wa-color-swatch").forEach(O=>O.classList.remove("active")),A.classList.add("active"),p=A.getAttribute("data-color")||"#10b981",v){let O=b.find(P=>P.id===v);O&&($(),O.color=p,z())}})}),i.querySelectorAll(".wa-stroke-btn").forEach(A=>{A.addEventListener("click",()=>{if(i.querySelectorAll(".wa-stroke-btn").forEach(O=>O.classList.remove("active")),A.classList.add("active"),r=Number(A.getAttribute("data-width"))||7,v){let O=b.find(P=>P.id===v);if(O){$();let P=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720));O.strokeWidth=Math.round(r*P),z()}}})}),ke.addEventListener("click",()=>{if(v){$();let A=b.findIndex(O=>O.id===v);A!==-1&&b.splice(A,1),v=null,z()}}),window.addEventListener("keydown",A=>{if((A.key==="Delete"||A.key==="Backspace")&&v){let O=document.activeElement;if(O===be||O===we)return;$();let P=b.findIndex(j=>j.id===v);P!==-1&&b.splice(P,1),v=null,z()}}),i.querySelectorAll(".wa-tool-pill[data-tool]").forEach(A=>{A.addEventListener("click",async()=>{let O=A.getAttribute("data-tool");if(O==="emoji"){Ee.style.display=Ee.style.display==="none"?"block":"none";return}if(Ee.style.display="none",O==="pencil"){g=g==="pencil"?"none":"pencil",i.querySelectorAll(".wa-tool-pill").forEach(N=>N.classList.remove("active")),g==="pencil"&&A.classList.add("active");return}g="none",i.querySelectorAll(".wa-tool-pill").forEach(N=>N.classList.remove("active"));let P=Math.max(1,Math.max(D.width,D.height)/750),j=D.width/2,G=D.height/2;if(O==="arrow"){$();let N=Math.round(180*P),F=Math.round(50*P),K={id:`arrow_${Date.now()}`,type:"arrow",x:j-N/2,y:G-F/2,width:N,height:F,rotation:0,color:p,strokeWidth:Math.round(r*P)};b.push(K),v=K.id,z()}else if(O==="rect"){$();let N=Math.round(180*P),F={id:`rect_${Date.now()}`,type:"rect",x:j-N/2,y:G-N/2,width:N,height:N,rotation:0,color:p,strokeWidth:Math.round(r*P)};b.push(F),v=F.id,z()}else if(O==="circle"){$();let N=Math.round(180*P),F={id:`circle_${Date.now()}`,type:"circle",x:j-N/2,y:G-N/2,width:N,height:N,rotation:0,color:p,strokeWidth:Math.round(r*P)};b.push(F),v=F.id,z()}else if(O==="text"){let N=await tt("Escriba el texto para la foto:","Texto corporativo");if(N){$();let F=Math.round(38*P),K=Math.round(Math.max(200,N.length*24)*P),fe=Math.round(60*P),ne={id:`text_${Date.now()}`,type:"text",text:N,x:j-K/2,y:G-fe/2,width:K,height:fe,rotation:0,color:p,fontSize:F};b.push(ne),v=ne.id,z()}}})}),i.querySelectorAll(".wa-emoji-item").forEach(A=>{A.addEventListener("click",()=>{let O=A.getAttribute("data-emoji")||"\u2B50";Ee.style.display="none",$();let P=Math.max(1,Math.max(D.width,D.height)/750),j=Math.round(100*P),G={id:`emoji_${Date.now()}`,type:"emoji",text:O,x:D.width/2-j/2,y:D.height/2-j/2,width:j,height:j,rotation:0,color:p,fontSize:Math.round(64*P)};b.push(G),v=G.id,z()})}),i.querySelector("#wa-tool-location")?.addEventListener("click",async()=>{let A=await tt("Nombre de la ubicaci\xF3n para la foto:","Lima, Per\xFA")||"Ubicaci\xF3n Actual";$();let O=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720)),P=Math.round(18*O);w.font=`bold ${P}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;let j=w.measureText(A),G=Math.round(j.width+68*O),N=Math.round(48*O),F={id:`loc_${Date.now()}`,type:"location",text:A,x:D.width/2-G/2,y:D.height/2-N/2,width:G,height:N,rotation:0,color:p==="#ffffff"?"#ef4444":p,fontSize:P,cardStyle:"white"};b.push(F),v=F.id,z()}),i.querySelector("#wa-tool-clock")?.addEventListener("click",()=>{let A=new Date,O=`${String(A.getHours()).padStart(2,"0")}:${String(A.getMinutes()).padStart(2,"0")}`;$();let P=Math.max(1,Math.sqrt(Math.max(D.width,D.height)/720)),j=Math.round(22*P);w.font=`bold ${j}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace`;let G=w.measureText(O),N=Math.round(G.width+68*P),F=Math.round(48*P),K={id:`clock_${Date.now()}`,type:"clock",text:O,x:D.width/2-N/2,y:D.height/2-F/2,width:N,height:F,rotation:0,color:p==="#ffffff"?"#38bdf8":p,fontSize:j,cardStyle:"dark"};b.push(K),v=K.id,z()}),i.querySelector("#wa-btn-rotate")?.addEventListener("click",()=>{u=(u+90)%360,H()}),i.querySelector("#wa-btn-undo")?.addEventListener("click",()=>{if(x.length>0){let A=x.pop();b.length=0,b.push(...A.objects),y.length=0,y.push(...A.strokes),v=null,z()}}),i.querySelector("#wa-btn-cancel")?.addEventListener("click",()=>{It(),a&&a()});let Ke=()=>{v=null,z();let A=D.toDataURL("image/jpeg",.9),O=be.value.trim(),P=e.name.replace(/\.[^/.]+$/,"")+"-editada.jpg";It(),n({dataUrl:A,filename:P,caption:O})};i.querySelector("#wa-btn-send")?.addEventListener("click",Ke),be.addEventListener("keydown",A=>{A.key==="Enter"&&(A.preventDefault(),Ke())});function It(){D.removeEventListener("mousedown",Le),window.removeEventListener("mousemove",Fe),window.removeEventListener("mouseup",nt),D.removeEventListener("touchstart",Le),window.removeEventListener("touchmove",Fe),window.removeEventListener("touchend",nt),i.remove()}H(),window.addEventListener("resize",H,{once:!0}),be.focus()}}function ue(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var oo=[{id:1,label:"Lun"},{id:2,label:"Mar"},{id:3,label:"Mi\xE9"},{id:4,label:"Jue"},{id:5,label:"Vie"},{id:6,label:"S\xE1b"},{id:0,label:"Dom"}];async function Nn(t){let e=document.getElementById("bot-studio-backdrop");e&&e.remove();let n=document.createElement("div");n.id="bot-studio-backdrop",n.className="bot-studio-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Automatizaci\xF3n y Bot de Mensajes"),n.innerHTML=`
    <div class="bot-studio-dialog">
      <div class="bot-studio-header">
        <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;flex:1 1 220px;">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);box-shadow:0 6px 16px rgba(79,70,229,0.28);">${f("bot",20)}</span>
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
  `,document.body.appendChild(n);let a=()=>n.remove();n.querySelector("#btn-close-bot-studio")?.addEventListener("click",a),n.addEventListener("click",T=>{T.target===n&&a()});let i="config",o=null,s=!1,d=0,u=[],p=[],r="",g=null,b=()=>{n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.classList.toggle("active",T.dataset.tab===i)})},y=async()=>{let T=await t("/api/bot/settings");o=T.settings,s=!!T.aiConfigured,d=Number(T.tokensUsedToday||0);let _=n.querySelector("#bot-studio-subtitle");_&&(_.textContent=`Tenant: ${o.tenantId} \xB7 Tokens hoy: ${d.toLocaleString()}`);let S=n.querySelector("#bot-studio-badges");S&&(S.innerHTML=`
        <span class="bot-studio-badge ${o.enabled?"is-ok":""}">${o.enabled?"\u25CF Bot Activo":"\u25CB Bot Pausado"}</span>
        <span class="bot-studio-badge ${s?"is-ok":""}">${s?"Gemini IA":"Reglas / KB"}</span>
      `)},x=async()=>{o||await y();let T=o,_=T.businessHours||{timezone:"America/Lima",days:[1,2,3,4,5,6],start:"08:00",end:"20:00",holidays:[]},S=n.querySelector("#bot-studio-body");S.innerHTML=`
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
            <input type="text" id="bot-name" value="${ue(T.botName)}" style="padding:0.5rem 0.65rem;" />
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
          <textarea id="bot-persona" rows="3" style="padding:0.55rem 0.7rem;resize:vertical;">${ue(T.personaPrompt)}</textarea>
        </label>

        <div class="bot-studio-card" style="display:grid;gap:0.75rem;">
          <div style="font-weight:700;font-size:0.9rem;">Horario de Atenci\xF3n Humana</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${oo.map(B=>`<label class="bot-day-chip">
                <input type="checkbox" name="bot-days" value="${B.id}" ${(_.days||[]).includes(B.id)?"checked":""} /> ${B.label}
              </label>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;">
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora inicio
              <input type="time" id="bot-bh-start" value="${ue(_.start)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Hora fin
              <input type="time" id="bot-bh-end" value="${ue(_.end)}" style="padding:0.45rem 0.6rem;" />
            </label>
            <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
              Zona horaria
              <input type="text" id="bot-bh-tz" value="${ue(_.timezone)}" style="padding:0.45rem 0.6rem;" />
            </label>
          </div>
          <label style="display:grid;gap:0.25rem;font-size:0.82rem;font-weight:600;">
            Mensaje fuera de horario
            <textarea id="bot-ooh-msg" rows="2" style="padding:0.5rem 0.65rem;">${ue(T.outOfHoursMessage)}</textarea>
          </label>
        </div>

        <div class="bot-studio-grid-submit">
          <label style="display:grid;gap:0.35rem;font-size:0.84rem;font-weight:600;">
            Palabras de traspaso a humano (separadas por coma)
            <input type="text" id="bot-handoff-kw" value="${ue((T.handoffKeywords||[]).join(", "))}" style="padding:0.5rem 0.65rem;" />
          </label>
          <button type="submit" class="bot-studio-btn-primary">Guardar Configuraci\xF3n</button>
        </div>
        <div id="bot-config-msg" style="font-size:0.82rem;"></div>
      </form>
    `,S.querySelector("#bot-config-form")?.addEventListener("submit",async B=>{B.preventDefault();let Q=Array.from(S.querySelectorAll('input[name="bot-channels"]:checked')).map(ve=>ve.value),V=Array.from(S.querySelectorAll('input[name="bot-days"]:checked')).map(ve=>Number(ve.value)),ie={enabled:S.querySelector("#bot-enabled").checked,aiEnabled:S.querySelector("#bot-ai-enabled").checked,botName:S.querySelector("#bot-name").value.trim()||"Turbo",humanPauseMinutes:Number(S.querySelector("#bot-pause-min").value||30),debounceMs:Number(S.querySelector("#bot-debounce").value||4e3),maxRepliesPerHour:Number(S.querySelector("#bot-rate-limit").value||20),channels:Q,personaPrompt:S.querySelector("#bot-persona").value,outOfHoursMessage:S.querySelector("#bot-ooh-msg").value,handoffKeywords:S.querySelector("#bot-handoff-kw").value.split(",").map(ve=>ve.trim()).filter(Boolean),businessHours:{days:V,start:S.querySelector("#bot-bh-start").value||"08:00",end:S.querySelector("#bot-bh-end").value||"20:00",timezone:S.querySelector("#bot-bh-tz").value.trim()||"America/Lima",holidays:_.holidays||[]}};o=(await t("/api/bot/settings",{method:"PUT",body:JSON.stringify(ie)})).settings;let le=S.querySelector("#bot-config-msg");le&&(le.innerHTML='<span style="color:#10b981;font-weight:600;">Configuraci\xF3n guardada correctamente.</span>')})},v=async()=>{u=(await t("/api/bot/kb/articles")).articles||[];let _=n.querySelector("#bot-studio-body");_.innerHTML=`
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
          ${u.map(S=>`<div class="bot-studio-card" style="display:grid;gap:0.35rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <div><strong>${ue(S.title)}</strong> <span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(99,102,241,0.18);color:var(--widget-accent,#6366f1);">${ue(S.category)}</span></div>
                  <button type="button" class="btn-kb-del" data-id="${S.id}" style="padding:0.25rem 0.6rem;border-radius:6px;border:1px solid #ef4444;color:#ef4444;background:transparent;cursor:pointer;font-size:0.76rem;">Eliminar</button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);white-space:pre-wrap;">${ue(S.content)}</div>
              </div>`).join("")}
        </div>
      </div>
    `,_.querySelector("#kb-new-form")?.addEventListener("submit",async S=>{S.preventDefault(),await t("/api/bot/kb/articles",{method:"POST",body:JSON.stringify({title:_.querySelector("#kb-new-title").value,category:_.querySelector("#kb-new-category").value,content:_.querySelector("#kb-new-content").value,keywords:_.querySelector("#kb-new-keywords").value})}),await v()}),_.querySelector("#btn-kb-reindex")?.addEventListener("click",async()=>{let S=await t("/api/bot/kb/reindex",{method:"POST",body:"{}"});alert(`Reindexaci\xF3n completa: ${S.articles} art\xEDculos, ${S.chunks} fragmentos.`)}),_.querySelector("#btn-kb-search")?.addEventListener("click",async()=>{let S=_.querySelector("#kb-search-input").value.trim();if(!S)return;let B=await t("/api/bot/kb/search",{method:"POST",body:JSON.stringify({query:S})}),Q=_.querySelector("#kb-search-results");Q.style.display="block",Q.innerHTML=(B.hits||[]).length?B.hits.map(V=>`<div style="margin-bottom:0.4rem;"><strong>${ue(V.title)}</strong> (${V.score}): ${ue(V.chunkText.slice(0,180))}...</div>`).join(""):"Sin coincidencias relevantes."}),_.querySelectorAll(".btn-kb-del").forEach(S=>{S.addEventListener("click",async()=>{await t(`/api/bot/kb/articles/${S.dataset.id}`,{method:"DELETE"}),await v()})})},I=async()=>{let[T,_]=await Promise.all([t("/api/bot/payment-claims"),t("/api/bot/tickets")]),S=T.claims||[],B=_.tickets||[],Q=n.querySelector("#bot-studio-body");Q.innerHTML=`
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;align-items:start;">
        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Comprobantes de Pago Recibidos (${S.length})</h4>
          ${S.length===0?`<div class="bot-empty-state">${f("receipt",28)}<strong>Sin comprobantes</strong><span style="font-size:0.82rem;">Cuando un cliente env\xEDe una captura de Yape, Plin o transferencia, aparecer\xE1 aqu\xED para validaci\xF3n.</span></div>`:`<div style="display:grid;gap:0.55rem;">${S.map(V=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${V.id} \xB7 ${ue(V.customer_name)}</strong> (${ue(String(V.method||"").toUpperCase())}) \u2014 <strong>${Number(V.amount||0).toFixed(2)}</strong>
                        <div class="bot-studio-subtitle">Op: ${ue(V.operation_code||"-")} \xB7 Estado: <strong>${ue(V.status)}</strong></div>
                      </div>
                      ${V.status==="pending_validation"?`<div style="display:flex;gap:0.45rem;">
                              <button type="button" class="btn-claim-act bot-studio-btn-primary" data-id="${V.id}" data-status="approved" style="padding:0.35rem 0.7rem;font-size:0.78rem;background:#10b981;">Aprobar</button>
                              <button type="button" class="btn-claim-act bot-studio-btn-secondary" data-id="${V.id}" data-status="rejected" style="padding:0.35rem 0.7rem;font-size:0.78rem;color:#ef4444;border-color:#ef4444;">Rechazar</button>
                            </div>`:`<span class="bot-studio-subtitle">Revisado por ${ue(V.reviewed_by||"-")}</span>`}
                    </div>`).join("")}</div>`}
        </div>

        <div>
          <h4 style="margin:0 0 0.65rem 0;font-size:0.95rem;">Tickets de Soporte Creados por el Bot (${B.length})</h4>
          ${B.length===0?`<div class="bot-empty-state">${f("wrench",28)}<strong>Sin tickets pendientes</strong><span style="font-size:0.82rem;">Los reportes t\xE9cnicos generados autom\xE1ticamente desde el chat aparecer\xE1n aqu\xED.</span></div>`:`<div style="display:grid;gap:0.55rem;">${B.map(V=>`<div class="bot-studio-card" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                      <div>
                        <strong>#${V.id} \xB7 ${ue(V.subject)}</strong> (${ue(V.customer_name)})
                        <div class="bot-studio-subtitle">${ue(V.category)} \xB7 Estado: <strong>${ue(V.status)}</strong></div>
                      </div>
                      ${V.status!=="resolved"?`<button type="button" class="btn-ticket-resolve bot-studio-btn-secondary" data-id="${V.id}" style="padding:0.35rem 0.7rem;font-size:0.78rem;">Marcar resuelto</button>`:'<span style="color:#10b981;font-size:0.78rem;font-weight:600;">Resuelto</span>'}
                    </div>`).join("")}</div>`}
        </div>
      </div>
    `,Q.querySelectorAll(".btn-claim-act").forEach(V=>{V.addEventListener("click",async()=>{await t(`/api/bot/payment-claims/${V.dataset.id}`,{method:"PUT",body:JSON.stringify({status:V.dataset.status})}),await I()})}),Q.querySelectorAll(".btn-ticket-resolve").forEach(V=>{V.addEventListener("click",async()=>{await t(`/api/bot/tickets/${V.dataset.id}`,{method:"PUT",body:JSON.stringify({status:"resolved"})}),await I()})})},q=()=>{let T=n.querySelector("#bot-studio-body");T.innerHTML=`
      <div style="display:grid;gap:0.85rem;">
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input type="text" id="sim-phone" placeholder="Tel\xE9fono opcional (ej. +51987654321)" style="flex:1;min-width:200px;padding:0.45rem 0.65rem;" />
          <button type="button" id="btn-sim-reset" class="bot-studio-btn-secondary">Reiniciar chat</button>
        </div>
        <div id="sim-chat-log" class="bot-studio-card" style="min-height:220px;max-height:320px;overflow-y:auto;display:grid;gap:0.55rem;align-content:start;">
          ${p.length===0?'<div class="bot-studio-subtitle">Escriba un mensaje abajo (ej. "hola", "cu\xE1nto debo", "planes", "asesor") para probar la l\xF3gica sin enviar nada real.</div>':p.map(_=>`<div style="padding:0.55rem 0.8rem;border-radius:8px;max-width:85%;${_.senderType==="contact"?"justify-self:end;background:var(--btn-bg,#4f46e5);color:var(--btn-text,#fff);":"justify-self:start;background:var(--widget-bg);border:1px solid var(--widget-border);color:var(--text-primary);"}white-space:pre-wrap;font-size:0.85rem;">${ue(_.body)}</div>`).join("")}
        </div>
        <form id="sim-form" style="display:flex;gap:0.5rem;">
          <input type="text" id="sim-input" placeholder="Escriba como si fuera un cliente..." required style="flex:1;padding:0.55rem 0.75rem;" />
          <button type="submit" class="bot-studio-btn-primary">Simular</button>
        </form>
        <div id="sim-trace" class="bot-studio-subtitle"></div>
      </div>
    `,T.querySelector("#btn-sim-reset")?.addEventListener("click",()=>{p=[],r="",g=null,q()}),T.querySelector("#sim-form")?.addEventListener("submit",async _=>{_.preventDefault();let S=T.querySelector("#sim-input"),B=T.querySelector("#sim-phone").value.trim(),Q=S.value.trim();if(!Q)return;S.value="";let V=await t("/api/bot/simulate",{method:"POST",body:JSON.stringify({text:Q,phone:B,customerId:g,pendingFlow:r,history:p})});p.push({senderType:"contact",body:Q});let ie=V.decision||{},$e=ie.handoff?`[Traspaso a humano: ${ie.reason||""}]`:ie.text||"(sin respuesta)";p.push({senderType:"bot",body:$e}),r=V.nextPendingFlow||"",g=V.nextCustomerId??g,q();let le=n.querySelector("#sim-trace");le&&(le.textContent=`Ruta: ${ie.path} \xB7 Intenci\xF3n: ${ie.intent} \xB7 Herramientas: ${(ie.toolsUsed||[]).join(", ")||"ninguna"} \xB7 Tokens: ${ie.tokens||0} \xB7 Latencia: ${V.latencyMs}ms`)})},c=async()=>{let _=(await t("/api/bot/runs?limit=30")).runs||[],S=n.querySelector("#bot-studio-body");S.innerHTML=_.length?`<div style="display:grid;gap:0.5rem;">${_.map(B=>`<div class="bot-studio-card" style="font-size:0.8rem;">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Chat #${B.conversation_id??"-"} \xB7 ${ue(B.path)} (${ue(B.intent)})</strong>
                <span class="bot-studio-subtitle">${B.tokens||0} tok \xB7 ${B.latency_ms||0}ms</span>
              </div>
              ${B.reply_text?`<div style="color:var(--text-secondary);margin-top:0.25rem;">${ue(B.reply_text.slice(0,180))}</div>`:""}
              ${B.error?`<div style="color:#ef4444;margin-top:0.25rem;">${ue(B.error)}</div>`:""}
            </div>`).join("")}</div>`:`<div class="bot-empty-state">${f("bot",28)}<strong>Sin ejecuciones registradas</strong><span style="font-size:0.82rem;">Aqu\xED ver\xE1 el historial de decisiones, herramientas usadas, tokens y latencia de cada respuesta autom\xE1tica.</span></div>`},M=async T=>{i=T,b(),T==="config"?await x():T==="kb"?await v():T==="ops"?await I():T==="sim"?q():await c()};n.querySelectorAll(".bot-tab-btn").forEach(T=>{T.addEventListener("click",()=>{M(T.dataset.tab)})}),await y(),await M("config")}function W(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function ce(t,e={}){let n=localStorage.getItem("tn_token")||localStorage.getItem("token")||sessionStorage.getItem("tn_token")||"",a={"Content-Type":"application/json",...e.headers};n&&!a.Authorization&&(a.Authorization=`Bearer ${n}`);let i=await fetch(t,{credentials:"include",...e,headers:a}),o=await i.json().catch(()=>({}));if(!i.ok)throw new Error(o?.error||o?.message||`HTTP ${i.status}`);return o}function Dn(t,e){let n=e?"":"disabled",a=!!t.octuvia_enabled,i=`${window.location.origin}/api/webhooks/octuvia`,o=Array.isArray(t.octuvia_accounts_json)?t.octuvia_accounts_json:[],s=(x,v)=>{let I=o.filter(c=>c.platform===x),q=[`<option value="">\u2014 Seleccionar cuenta ${x} \u2014</option>`,...I.map(c=>`<option value="${W(c.id)}" ${c.id===v?"selected":""}>${W(c.display_name||c.name||c.phone_number||c.username||c.id)} (${W(c.status||"active")})</option>`)];return v&&!I.some(c=>c.id===v)&&q.push(`<option value="${W(v)}" selected>${W(v)}</option>`),q.join("")},d=t.octuvia_whatsapp_account_id||"",u=t.octuvia_facebook_account_id||"",p=t.octuvia_instagram_account_id||"",r=o.filter(x=>x.platform==="whatsapp"),g=o.find(x=>x.id===u),b=o.find(x=>x.id===p),y=r.length?`<div style="display:flex;flex-direction:column;gap:0.45rem;max-height:190px;overflow-y:auto;">
        ${r.map(x=>{let v=x.id===d,I=x.display_name||x.name||x.phone_number||x.id,q=x.phone_number&&x.phone_number!==I?x.phone_number:"",c=x.status==="active";return`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:10px;background:var(--surface-subtle);border:1px solid ${v?"var(--ui-accent,#2563eb)":"var(--widget-border)"};">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem;font-weight:600;display:flex;align-items:center;gap:0.4rem;color:var(--text-primary);">
                    <span style="width:7px;height:7px;border-radius:999px;background:${c?"#10b981":"#f59e0b"};flex-shrink:0;"></span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${W(I)}</span>
                    ${v?'<span style="font-size:0.65rem;padding:1px 6px;border-radius:999px;background:var(--ui-accent-soft,rgba(37,99,235,0.12));color:var(--ui-accent,#2563eb);">Principal</span>':""}
                  </div>
                  <div style="font-size:0.71rem;color:var(--text-muted);">${W(q||x.id)}${x.quality_rating?` \xB7 ${W(x.quality_rating)}`:""}</div>
                </div>
                <div style="display:flex;gap:0.25rem;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-profile" data-acc-id="${W(x.id)}" title="Editar perfil y zona horaria" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>Perfil</button>
                  <button type="button" class="btn btn-secondary btn-sm js-oct-wa-line-reconnect" data-acc-id="${W(x.id)}" title="Reconectar n\xFAmero" style="padding:0.25rem 0.45rem;font-size:0.72rem;" ${n}>\u21BB</button>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${r.length} l\xEDnea(s) conectada(s)</span>
              </div>
            </div>
            <span class="micro-perm-pill ${d||r.length>0?"on":"off"}">
              <span class="status-dot"></span>
              <span>${r.length>1?`${r.length} l\xEDneas`:d||r.length===1?"Activo":"Sin asignar"}</span>
            </span>
          </div>

          ${y}

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account">L\xEDnea principal por defecto (acc_\u2026)</label>
            <select id="octuvia-wa-account" class="form-control" ${n}>
              ${s("whatsapp",d)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="octuvia-wa-account-manual">O pegar Account ID manual</label>
            <input type="text" id="octuvia-wa-account-manual" class="form-control" placeholder="acc_01J..." value="${W(d)}" ${n} />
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${W(g?.display_name||g?.name||"Mensajes, Comentarios y Leads")}</span>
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
                <span style="font-size:0.73rem;color:var(--text-muted);">${W(b?.username||b?.display_name||"DMs, Historias y Menciones")}</span>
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
            <input type="text" id="octuvia-ig-account-manual" class="form-control" placeholder="acc_01J..." value="${W(p)}" ${n} />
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
  `}function Fn(t){let e=document.getElementById("octuvia-status-feedback"),n=(r,g="info")=>{e&&(e.textContent=r,e.style.color=g==="error"?"#ef4444":g==="success"?"#10b981":"var(--text-muted)"),t.notify?.(r,g)};document.getElementById("btn-octuvia-copy-webhook")?.addEventListener("click",async()=>{let r=document.getElementById("octuvia-webhook-url-text")?.textContent?.trim()||"";try{await navigator.clipboard.writeText(r),n("URL de Webhook copiada al portapapeles.","success")}catch{n(`URL de Webhook: ${r}`,"info")}});let a=(r,g)=>{let b=document.getElementById(r),y=document.getElementById(g);b?.addEventListener("change",()=>{y&&b.value&&(y.value=b.value)})};a("octuvia-wa-account","octuvia-wa-account-manual"),a("octuvia-fb-account","octuvia-fb-account-manual"),a("octuvia-ig-account","octuvia-ig-account-manual");let i=(r,g)=>document.getElementById(g)?.value?.trim()||document.getElementById(r)?.value?.trim()||"";document.getElementById("btn-octuvia-save")?.addEventListener("click",async()=>{try{n("Guardando configuraci\xF3n de Octuvia...");let r={enabled:document.getElementById("octuvia-enabled-toggle")?.checked,baseUrl:document.getElementById("octuvia-base-url")?.value?.trim(),apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),webhookSecret:document.getElementById("octuvia-webhook-secret")?.value?.trim(),whatsappAccountId:i("octuvia-wa-account","octuvia-wa-account-manual"),facebookAccountId:i("octuvia-fb-account","octuvia-fb-account-manual"),instagramAccountId:i("octuvia-ig-account","octuvia-ig-account-manual")};await ce("/api/octuvia/config",{method:"PUT",body:JSON.stringify(r)}),n("Configuraci\xF3n de Octuvia guardada y cuentas sincronizadas.","success"),await t.onReloadConnections()}catch(r){n(`Error guardando Octuvia: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-test")?.addEventListener("click",async()=>{try{n("Probando conexi\xF3n con Octuvia API...");let r=await ce("/api/octuvia/test-connection",{method:"POST",body:JSON.stringify({apiKey:document.getElementById("octuvia-api-key")?.value?.trim(),baseUrl:document.getElementById("octuvia-base-url")?.value?.trim()})});n(`Conexi\xF3n exitosa: ${r.count||0} cuenta(s) encontrada(s) en Octuvia.`,"success")}catch(r){n(`Error de conexi\xF3n: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-sync")?.addEventListener("click",async()=>{try{n("Sincronizando cuentas y conversaciones desde Octuvia...");let r=await ce("/api/octuvia/sync",{method:"POST",body:JSON.stringify({})});n(`Sincronizaci\xF3n completa: ${r.accounts?.length||0} cuentas, ${r.syncedConversations||0} conversaciones, ${r.syncedMessages||0} mensajes nuevos.`,"success"),await t.onReloadConnections()}catch(r){n(`Error al sincronizar: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-register-webhook")?.addEventListener("click",async()=>{try{let r=`${window.location.origin}/api/webhooks/octuvia`;n("Registrando endpoint de Webhook en Octuvia...");let g=await ce("/api/octuvia/webhook-endpoints",{method:"POST",body:JSON.stringify({url:r,events:["*"],description:"TurboNetwork Omnichannel Webhook"})});n(`Webhook registrado (${g.id||"ok"}) en ${r}. El signing_secret se guard\xF3 autom\xE1ticamente.`,"success"),await t.onReloadConnections()}catch(r){n(`Error registrando webhook: ${r.message}`,"error")}}),document.getElementById("btn-octuvia-test-webhook")?.addEventListener("click",async()=>{try{n("Buscando endpoint registrado en Octuvia para enviar evento de prueba...");let g=(await ce("/api/octuvia/webhook-endpoints"))?.data||[],b=g.find(y=>String(y.url||"").includes(window.location.host))||g[0];if(!b?.id){n('No hay ning\xFAn Webhook registrado en Octuvia. Pulsa "Registrar Webhook Autom\xE1tico" primero.',"error");return}await ce(`/api/octuvia/webhook-endpoints/${encodeURIComponent(b.id)}/test`,{method:"POST",body:JSON.stringify({type:"webhook.test"})}),n(`Evento de prueba enviado a ${b.url}. Revisa "Abrir Hub Octuvia \u2192 Webhooks & Eventos".`,"success")}catch(r){n(`Error probando webhook: ${r.message}`,"error")}}),document.querySelectorAll(".js-octuvia-connect-link").forEach(r=>{r.addEventListener("click",async()=>{let g=r.dataset.platform||"whatsapp";try{n(`Generando enlace de conexi\xF3n para ${g}...`);let b=g==="whatsapp"?document.getElementById("octuvia-wa-onboarding")?.value||"cloud_api":void 0,y=await ce("/api/octuvia/connect-links",{method:"POST",body:JSON.stringify({platform:g,...b?{onboarding:b}:{}})});y?.url?(window.open(y.url,"_blank","noopener,noreferrer"),n(`Enlace de conexi\xF3n abierto para ${g} (${y.id||""}).`,"success")):n(`Connect link creado (${y.id||"ok"}).`,"success")}catch(b){n(`Error creando connect link: ${b.message}`,"error")}})}),document.querySelectorAll(".js-octuvia-sync-channel").forEach(r=>{r.addEventListener("click",async()=>{let g=r.dataset.channel||"",b=g==="facebook"?i("octuvia-fb-account","octuvia-fb-account-manual"):g==="instagram"?i("octuvia-ig-account","octuvia-ig-account-manual"):i("octuvia-wa-account","octuvia-wa-account-manual");try{n(`Sincronizando conversaciones de ${g||"Octuvia"}...`);let y=await ce("/api/octuvia/sync",{method:"POST",body:JSON.stringify({...b?{accountId:b}:{}})});n(`Sincronizado (${g}): ${y.syncedConversations||0} conversaciones, ${y.syncedMessages||0} mensajes.`,"success"),await t.onReloadConnections()}catch(y){n(`Error sincronizando ${g}: ${y.message}`,"error")}})});let o=async r=>{if(!r){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}try{n("Reconectando n\xFAmero de WhatsApp en Octuvia..."),await ce(`/api/octuvia/accounts/${encodeURIComponent(r)}/reconnect`,{method:"POST"}),n("Solicitud de reconexi\xF3n enviada correctamente.","success")}catch(g){n(`Error al reconectar: ${g.message}`,"error")}},s=async r=>{if(!r){n("Selecciona o ingresa el Account ID de WhatsApp primero.","error");return}let g=window.prompt('Texto "Info / About" del perfil WhatsApp (deja vac\xEDo para omitir):'),b=window.prompt("Descripci\xF3n del negocio (deja vac\xEDo para omitir):"),y=window.prompt("Zona horaria (ej. America/Lima \u2014 deja vac\xEDo para omitir):");try{(g||b)&&await ce(`/api/octuvia/accounts/${encodeURIComponent(r)}/whatsapp/profile`,{method:"POST",body:JSON.stringify({...g?{about:g}:{},...b?{description:b}:{}})}),y&&await ce(`/api/octuvia/accounts/${encodeURIComponent(r)}/whatsapp/timezone`,{method:"POST",body:JSON.stringify({timezone_id:y})}),n("Perfil/Zona horaria de WhatsApp actualizado en Octuvia.","success")}catch(x){n(`Error actualizando perfil WA: ${x.message}`,"error")}};document.getElementById("btn-octuvia-wa-credentials")?.addEventListener("click",async()=>{let r=window.prompt("WhatsApp Business Account ID (waba_id):");if(!r)return;let g=window.prompt("Phone Number ID (phone_number_id):");if(!g)return;let b=window.prompt("System User Access Token (access_token):");if(!b)return;let y=window.prompt("Meta App Secret (app_secret):");if(!y)return;let x=window.prompt("Nombre interno del n\xFAmero (opcional, ej. Ventas):")||void 0;try{n("Conectando WhatsApp con credenciales Cloud API en Octuvia..."),await ce("/api/octuvia/accounts/whatsapp/credentials",{method:"POST",body:JSON.stringify({waba_id:r,phone_number_id:g,access_token:b,app_secret:y,name:x})}),n("N\xFAmero WhatsApp conectado exitosamente v\xEDa Octuvia.","success"),await t.onReloadConnections()}catch(v){n(`Error conectando credenciales: ${v.message}`,"error")}}),document.getElementById("btn-octuvia-wa-reconnect")?.addEventListener("click",()=>{o(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.getElementById("btn-octuvia-wa-profile")?.addEventListener("click",()=>{s(i("octuvia-wa-account","octuvia-wa-account-manual"))}),document.querySelectorAll(".js-oct-wa-line-reconnect").forEach(r=>{r.addEventListener("click",()=>{o(r.dataset.accId||"")})}),document.querySelectorAll(".js-oct-wa-line-profile").forEach(r=>{r.addEventListener("click",()=>{s(r.dataset.accId||"")})}),document.getElementById("btn-open-octuvia-hub")?.addEventListener("click",()=>{Ot()});let d=document.getElementById("vps-storage-feedback"),u=(r,g="info")=>{d&&(d.textContent=r,d.style.color=g==="error"?"#ef4444":g==="success"?"#10b981":"var(--text-muted)"),t.notify?.(r,g)},p=async()=>{if(document.getElementById("vps-media-storage-card"))try{let r=await ce("/api/media/storage/stats"),g=r?.stats,b=r?.settings;if(g){let y=document.getElementById("vps-storage-summary-pill");y&&(y.innerHTML=`<span class="status-dot"></span><span>${g.totalFiles} archivos \xB7 ${g.totalMB} MB en VPS</span>`);let x=T=>T?`${T.count} (${T.mb} MB)`:"0 (0 MB)",v=document.getElementById("vps-stat-image"),I=document.getElementById("vps-stat-video"),q=document.getElementById("vps-stat-audio"),c=document.getElementById("vps-stat-document"),M=document.getElementById("vps-stat-other");if(v&&(v.textContent=x(g.byType?.image)),I&&(I.textContent=x(g.byType?.video)),q&&(q.textContent=x(g.byType?.audio)),c&&(c.textContent=x(g.byType?.document)),M){let T=g.byType?.sticker||{count:0,mb:0},_=g.byType?.other||{count:0,mb:0};M.textContent=`${T.count+_.count} (${Number((T.mb+_.mb).toFixed(2))} MB)`}}if(b){let y=document.getElementById("vps-media-enabled"),x=document.getElementById("vps-media-compress"),v=document.getElementById("vps-media-public-url"),I=document.getElementById("vps-auto-cleanup-enabled"),q=document.getElementById("vps-auto-cleanup-days");y&&(y.checked=b.vpsStorageEnabled!==!1),x&&(x.checked=b.compressEnabled!==!1),v&&(v.value=b.publicBaseUrl||(window.location.origin.startsWith("https://")?window.location.origin:"")),I&&(I.checked=!!b.autoCleanupEnabled),q&&b.autoCleanupDays&&(q.value=String(b.autoCleanupDays));let c=new Set(b.autoCleanupTypes||["image","video","audio","document","sticker"]);document.querySelectorAll(".js-vps-cleanup-type").forEach(M=>{let T=M;T.checked=c.has(T.value)})}}catch{let r=document.getElementById("vps-storage-summary-pill");r&&(r.innerHTML='<span class="status-dot"></span><span>Sin datos</span>')}};p(),document.getElementById("btn-vps-save-storage")?.addEventListener("click",async()=>{try{u("Guardando ajustes de almacenamiento VPS...");let r=[];document.querySelectorAll(".js-vps-cleanup-type").forEach(b=>{let y=b;y.checked&&r.push(y.value)});let g={vpsStorageEnabled:document.getElementById("vps-media-enabled")?.checked,compressEnabled:document.getElementById("vps-media-compress")?.checked,publicBaseUrl:document.getElementById("vps-media-public-url")?.value?.trim()||"",autoCleanupEnabled:document.getElementById("vps-auto-cleanup-enabled")?.checked,autoCleanupDays:Number(document.getElementById("vps-auto-cleanup-days")?.value||30),autoCleanupTypes:r};await ce("/api/media/storage/settings",{method:"PUT",body:JSON.stringify(g)}),u("Ajustes de almacenamiento VPS y limpieza guardados.","success"),await p()}catch(r){u(`Error guardando ajustes VPS: ${r.message}`,"error")}}),document.getElementById("btn-vps-manual-cleanup")?.addEventListener("click",async()=>{let r=Number(document.getElementById("vps-manual-cleanup-days")?.value??30),g=[];if(document.querySelectorAll(".js-vps-cleanup-type").forEach(y=>{let x=y;x.checked&&g.push(x.value)}),g.length===0){u("Selecciona al menos un tipo de archivo para limpiar.","error");return}let b=r===0?"TODOS los archivos multimedia del VPS":`los archivos con m\xE1s de ${r} d\xEDas`;if(window.confirm(`\xBFEliminar ${b} (${g.join(", ")})? Esta acci\xF3n libera espacio en tu VPS y no se puede deshacer.`))try{u("Eliminando archivos antiguos del VPS...");let y=await ce("/api/media/storage/cleanup",{method:"POST",body:JSON.stringify({olderThanDays:r,types:g})});u(`Limpieza completada: ${y.deletedFiles||0} archivo(s) eliminado(s), ${y.freedMB||0} MB liberados.`,"success"),await p()}catch(y){u(`Error en limpieza manual: ${y.message}`,"error")}})}function Rt(t,e){document.getElementById("octuvia-rich-modal")?.remove();let n=t.channel==="whatsapp",a=document.createElement("div");a.id="octuvia-rich-modal",a.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",a.innerHTML=`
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
  `,document.body.appendChild(a);let i="interactive",o=()=>a.remove();a.querySelector("#oct-rich-close")?.addEventListener("click",o),a.querySelector("#oct-rich-cancel")?.addEventListener("click",o),a.addEventListener("click",d=>{d.target===a&&o()});let s=async()=>{let d=a.querySelector("#oct-tpl-select");if(d)try{let u=await ce("/api/octuvia/config"),p=t.octuvia_account_id||u?.config?.whatsappAccountId||"";if(!p){d.innerHTML='<option value="">Configura cuenta WhatsApp en Octuvia</option>';return}let g=(await ce(`/api/octuvia/accounts/${encodeURIComponent(p)}/templates`))?.data||[];if(!g.length){d.innerHTML='<option value="">Sin plantillas aprobadas</option>';return}d.innerHTML='<option value="">\u2014 Selecciona una plantilla \u2014</option>'+g.map(b=>`<option value="${W(b.id)}" data-name="${W(b.name)}" data-lang="${W(b.language)}">${W(b.name)} (${W(b.language)} \xB7 ${W(b.status||"")})</option>`).join("")}catch{d.innerHTML='<option value="">No se pudieron cargar plantillas</option>'}};a.querySelector("#oct-tpl-reload")?.addEventListener("click",s),a.querySelectorAll(".js-oct-rich-tab").forEach(d=>{d.addEventListener("click",()=>{i=d.dataset.tab||"interactive",a.querySelectorAll(".js-oct-rich-tab").forEach(u=>{u.classList.toggle("btn-primary",u===d),u.classList.toggle("btn-secondary",u!==d)}),["interactive","template","location","contacts"].forEach(u=>{let p=a.querySelector(`#oct-rich-pane-${u}`);p&&(p.style.display=u===i?"block":"none")}),i==="template"&&s()})}),a.querySelector("#oct-rich-send")?.addEventListener("click",async()=>{let d=a.querySelector("#oct-rich-error");d.textContent="";try{let u={};if(i==="interactive"){let p=a.querySelector("#oct-int-type").value,r=a.querySelector("#oct-int-body").value.trim(),b=a.querySelector("#oct-int-items").value.split(`
`).map(y=>y.trim()).filter(Boolean).map((y,x)=>{let[v,I]=y.split("|").map(q=>q.trim());return{title:v||`Opci\xF3n ${x+1}`,val:I||`OPT_${x+1}`}});if(u.message_type="interactive",u.body=r,p==="quick_replies")u.interactive={type:"quick_replies",body:r||"Elige una opci\xF3n:",quick_replies:b.map(y=>({title:y.title.slice(0,20),payload:y.val}))};else if(p==="button_template")u.interactive={type:"button_template",body:r||"Elige una opci\xF3n:",buttons:b.slice(0,3).map(y=>/^https?:\/\//i.test(y.val)?{type:"web_url",title:y.title.slice(0,20),url:y.val}:{type:"postback",title:y.title.slice(0,20),payload:y.val})};else if(p==="generic_template")u.interactive={type:"generic_template",cards:b.slice(0,10).map(y=>({title:y.title,subtitle:r||void 0,buttons:[/^https?:\/\//i.test(y.val)?{type:"web_url",title:"Abrir",url:y.val}:{type:"postback",title:"Seleccionar",payload:y.val}]}))};else if(p==="cta_url"){let y=b[0]||{title:"Abrir enlace",val:"https://www.octuvia.com"};u.interactive={type:"cta_url",body:r||"Visita el enlace:",display_text:y.title,url:y.val}}else p==="list"?u.interactive={type:"list",body:r||"Selecciona una opci\xF3n:",button_text:"Ver opciones",sections:[{title:"Opciones",rows:b.slice(0,10).map(y=>({id:y.val,title:y.title.slice(0,24)}))}]}:u.interactive={type:"buttons",body:r||"Elige una opci\xF3n:",buttons:b.slice(0,3).map(y=>({id:y.val,title:y.title.slice(0,20)}))}}else if(i==="template"){let p=a.querySelector("#oct-tpl-select").value,r=a.querySelector("#oct-tpl-name").value.trim(),g=a.querySelector("#oct-tpl-lang").value.trim()||"es",b=a.querySelector("#oct-tpl-params").value.split(`
`).map(y=>y.trim()).filter(Boolean);if(!p&&!r){d.textContent="Selecciona una plantilla o ingresa el nombre manual.";return}u.message_type="template",u.template=p?{id:p,body_parameters:b}:{name:r,language:g,body_parameters:b}}else if(i==="location"){let p=Number(a.querySelector("#oct-loc-lat").value),r=Number(a.querySelector("#oct-loc-lng").value);if(!Number.isFinite(p)||!Number.isFinite(r)){d.textContent="Ingresa latitud y longitud v\xE1lidas.";return}u.message_type="location",u.location={latitude:p,longitude:r,name:a.querySelector("#oct-loc-name").value.trim()||void 0,address:a.querySelector("#oct-loc-addr").value.trim()||void 0}}else if(i==="contacts"){let p=a.querySelector("#oct-ctc-name").value.trim(),r=a.querySelector("#oct-ctc-phone").value.trim();if(!p||!r){d.textContent="Nombre y tel\xE9fono son obligatorios.";return}let g=a.querySelector("#oct-ctc-email").value.trim(),b=a.querySelector("#oct-ctc-org").value.trim();u.message_type="contacts",u.contacts=[{name:{formatted_name:p,first_name:p.split(" ")[0]},phones:[{phone:r,type:"WORK"}],...g?{emails:[{email:g,type:"WORK"}]}:{},...b?{org:{company:b}}:{}}]}await ce(`/api/inbox/conversations/${t.id}/messages`,{method:"POST",body:JSON.stringify(u)}),o(),await e()}catch(u){d.textContent=u.message||"Error al enviar mensaje"}})}function Ot(){document.getElementById("octuvia-hub-modal")?.remove();let t=document.createElement("div");t.id="octuvia-hub-modal",t.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem;",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#oct-hub-close")?.addEventListener("click",()=>t.remove()),t.addEventListener("click",a=>{a.target===t&&t.remove()});let e=t.querySelector("#oct-hub-content"),n=async a=>{e.innerHTML='<div style="color:var(--text-muted);">Cargando datos desde Octuvia...</div>';try{if(a==="comments"){let o=(await ce("/api/octuvia/comments?limit=25"))?.data||[];if(!o.length){e.innerHTML='<p style="color:var(--text-muted);">No hay comentarios registrados a\xFAn.</p>';return}e.innerHTML=o.map(s=>`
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
            </div>`).join(""),e.querySelectorAll(".js-cmt-action").forEach(s=>{s.addEventListener("click",async()=>{let d=s.dataset.id,u=s.dataset.act;try{if(u==="reply"||u==="private"){let p=window.prompt(u==="reply"?"Respuesta p\xFAblica:":"Mensaje directo privado:");if(!p)return;await ce(`/api/octuvia/comments/${encodeURIComponent(d)}/${u==="reply"?"replies":"private-reply"}`,{method:"POST",body:JSON.stringify({text:p})})}else u==="delete"?await ce(`/api/octuvia/comments/${encodeURIComponent(d)}`,{method:"DELETE"}):await ce(`/api/octuvia/comments/${encodeURIComponent(d)}/${u}`,{method:"POST"});n("comments")}catch(p){window.alert(p.message)}})})}else if(a==="mentions"){let o=(await ce("/api/octuvia/mentions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${W(s.author?.username||s.author?.name||s.id)}</strong> (${W(s.platform||"")})
                  <p style="margin:0.35rem 0;">${W(s.text||s.caption||"")}</p>
                  <button type="button" class="btn btn-secondary btn-sm js-mention-reply" data-id="${W(s.id)}">Responder menci\xF3n</button>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay menciones registradas a\xFAn.</p>',e.querySelectorAll(".js-mention-reply").forEach(s=>{s.addEventListener("click",async()=>{let d=s.dataset.id,u=window.prompt("Respuesta a la menci\xF3n:");u&&await ce(`/api/octuvia/mentions/${encodeURIComponent(d)}/replies`,{method:"POST",body:JSON.stringify({text:u})}).catch(p=>window.alert(p.message))})})}else if(a==="leads"){let o=(await ce("/api/octuvia/leads?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>Lead ${W(s.id)}</strong> \xB7 Form: ${W(s.form_id||"")}
                  <pre style="margin:0.4rem 0 0;font-size:0.75rem;white-space:pre-wrap;">${W(JSON.stringify(s.field_data||s.fields||s,null,2))}</pre>
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay leads registrados a\xFAn.</p>'}else if(a==="conversions"){let o=(await ce("/api/octuvia/conversions?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.75rem;border:1px solid var(--widget-border);border-radius:0.65rem;margin-bottom:0.65rem;">
                  <strong>${W(s.event_name||s.id)}</strong> \u2014 Estado: ${W(s.status||"")} \xB7 Valor: ${W(s.value??"-")}
                </div>`).join(""):'<p style="color:var(--text-muted);">No hay conversiones enviadas a\xFAn.</p>'}else if(a==="events"){let o=(await ce("/api/octuvia/local-events?limit=40"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${W(s.event_type)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${W(s.platform||"")} \xB7 ${W(s.event_id)}</span>
                  </div>
                </div>`).join(""):'<p style="color:var(--text-muted);">A\xFAn no se han recibido webhooks de Octuvia en este servidor.</p>'}else if(a==="diagnostics"){let o=(await ce("/api/octuvia/diagnostics/requests?limit=25"))?.data||[];e.innerHTML=o.length?o.map(s=>`
                <div style="padding:0.6rem 0.75rem;border:1px solid var(--widget-border);border-radius:0.55rem;margin-bottom:0.5rem;">
                  <strong>${W(s.method||"")} ${W(s.path||"")}</strong> \xB7 HTTP ${W(s.status_code||s.status||"")} \xB7 <code>${W(s.id||s.request_id||"")}</code>
                </div>`).join(""):'<p style="color:var(--text-muted);">Sin peticiones recientes en diagn\xF3stico.</p>'}}catch(i){e.innerHTML=`<div style="color:#ef4444;">Error consultando Octuvia: ${W(i.message)}</div>`}};t.querySelectorAll(".js-oct-hub-tab").forEach(a=>{a.addEventListener("click",()=>{t.querySelectorAll(".js-oct-hub-tab").forEach(i=>{i.classList.toggle("btn-primary",i===a),i.classList.toggle("btn-secondary",i!==a)}),n(a.dataset.tab||"comments")})}),n("comments")}function Un(t,e,n=.55){return t*e*n/(e+n*Math.abs(t))}function Wn(t,e=.992){return t/1e3*e/(1-e)}function Vn(){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(10)}catch{}}function Gn(){let t=document.getElementById("btn-chat-header-more"),e=document.getElementById("chat-header-more-popover");if(!t||!e)return;let n=()=>{e.classList.remove("is-open"),t.setAttribute("aria-expanded","false")};t.addEventListener("click",o=>{o.stopPropagation(),!e.classList.contains("is-open")?(e.classList.add("is-open"),t.setAttribute("aria-expanded","true")):n()}),e.addEventListener("click",()=>{n()});let a=o=>{e.classList.contains("is-open")&&!e.contains(o.target)&&o.target!==t&&!t.contains(o.target)&&n()},i=o=>{o.key==="Escape"&&e.classList.contains("is-open")&&n()};document.addEventListener("click",a),document.addEventListener("keydown",i)}function Jn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-main-area, .inbox-chat-pane");if(!e||e.dataset.edgeSwipeBound==="1")return;e.dataset.edgeSwipeBound="1";let n=!1,a=0,i=0,o=0,s=0,d=0,u=!1,p=!1,r=(b=!0)=>{e.style.transition=b?"transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 260ms ease":"none",e.style.transform="",e.style.opacity="",e.classList.remove("is-edge-dragging")};e.addEventListener("touchstart",b=>{if(window.innerWidth>960||b.touches.length!==1)return;let y=b.touches[0];y.clientX>34||(n=!0,u=!1,p=!1,a=y.clientX,i=y.clientY,o=a,s=performance.now(),d=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",b=>{if(!n||b.touches.length!==1)return;let y=b.touches[0],x=y.clientX-a,v=y.clientY-i;if(!u){if(Math.abs(v)>Math.abs(x)&&Math.abs(v)>10){n=!1,r(!1);return}if(x>10&&Math.abs(x)>Math.abs(v)*1.2)u=!0,e.classList.add("is-edge-dragging");else return}let I=performance.now(),q=Math.max(1,I-s);d=(y.clientX-o)/q*1e3,o=y.clientX,s=I;let c=Math.max(0,x),M=Math.max(280,e.clientWidth||window.innerWidth),T=c>M*.85?M*.85+Un(c-M*.85,M):c;!p&&T>M*.28&&(p=!0,Vn()),e.style.transform=`translate3d(${T}px, 0, 0)`},{passive:!0});let g=()=>{if(!n)return;if(n=!1,!u){r(!1);return}let b=Math.max(280,e.clientWidth||window.innerWidth);Math.max(0,o-a)+Wn(d,.99)>b*.34||d>520?(e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease",e.style.transform=`translate3d(${b}px, 0, 0)`,e.style.opacity="0.6",window.setTimeout(()=>{r(!1),t()},210)):r(!0)};e.addEventListener("touchend",g,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,r(!0)},{passive:!0})}function Kn(t){if(typeof window>"u"||window.innerWidth>960)return;let e=document.querySelector(".chat-side-drawer, .inbox-side-drawer");if(!e||e.dataset.sheetSwipeBound==="1")return;e.dataset.sheetSwipeBound="1";let n=!1,a=0,i=0,o=0,s=0;e.addEventListener("touchstart",u=>{if(u.touches.length!==1)return;let p=e.getBoundingClientRect(),r=u.touches[0];r.clientY-p.top>72||(n=!0,a=r.clientY,i=a,o=performance.now(),s=0,e.style.transition="none")},{passive:!0}),e.addEventListener("touchmove",u=>{if(!n||u.touches.length!==1)return;let p=u.touches[0],r=p.clientY-a,g=performance.now(),b=Math.max(1,g-o);s=(p.clientY-i)/b*1e3,i=p.clientY,o=g;let y=Math.max(240,e.clientHeight||400),x=r<0?Un(r,y,.25):r;e.style.transform=`translate3d(0, ${x}px, 0)`},{passive:!0});let d=()=>{if(!n)return;n=!1,i-a+Wn(s,.99)>110||s>540?(Vn(),e.style.transition="transform 220ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 100%, 0)",window.setTimeout(()=>{e.style.transition="",e.style.transform="",t()},210)):(e.style.transition="transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform="translate3d(0, 0, 0)")};e.addEventListener("touchend",d,{passive:!0}),e.addEventListener("touchcancel",()=>{n=!1,e.style.transition="transform 240ms cubic-bezier(0.32, 0.72, 0, 1)",e.style.transform=""},{passive:!0})}function on(t,e="WA"){let n=String(t||"").trim();if(!n)return e;let a=n.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g);if(a&&a.length>=2)return(a[0][0]+a[1][0]).toUpperCase();if(a&&a.length===1)return a[0].slice(0,2).toUpperCase();let i=n.replace(/\D/g,"");return i.length>=2?i.slice(-2):e}function Xn(t,e=new Date){let n=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime(),i=Math.round((n(e)-n(t))/864e5);if(i===0)return"Hoy";if(i===1)return"Ayer";if(i>1&&i<7){let o=t.toLocaleDateString("es-PE",{weekday:"long"});return o.charAt(0).toUpperCase()+o.slice(1)}return t.toLocaleDateString("es-PE",{day:"2-digit",month:"long",year:"numeric"})}function Yn(t){return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}function zt(t){if(typeof t!="string"||!t)throw new Error("expected a non-empty string, got: "+t)}function sn(t){if(typeof t!="number")throw new Error("expected a number, got: "+t)}var io=1,so=1,st="emoji",bt="keyvalue",dn="favorites",ro="tokens",ta="tokens",co="unicode",na="count",lo="group",uo="order",aa="group-order",rn="eTag",Ft="url",Qn="skinTone",yt="readonly",un="readwrite",oa="skinUnicodes",po="skinUnicodes",mo="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",go="en";function bo(t,e){let n=new Set,a=[];for(let i of t){let o=e(i);n.has(o)||(n.add(o),a.push(i))}return a}function Zn(t){return bo(t,e=>e.unicode)}function yo(t){function e(n,a,i){let o=a?t.createObjectStore(n,{keyPath:a}):t.createObjectStore(n);if(i)for(let[s,[d,u]]of Object.entries(i))o.createIndex(s,d,{multiEntry:u});return o}e(bt),e(st,co,{[ta]:[ro,!0],[aa]:[[lo,uo]],[oa]:[po,!0]}),e(dn,void 0,{[na]:[""]})}var cn={},Dt={},Ut={};function ia(t,e,n){n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IDB blocked")),n.onsuccess=()=>t(n.result)}async function fo(t){let e=await new Promise((n,a)=>{let i=indexedDB.open(t,io);cn[t]=i,i.onupgradeneeded=o=>{o.oldVersion<so&&yo(i.result)},ia(n,a,i)});return e.onclose=()=>pn(t),e}function ho(t){return Dt[t]||(Dt[t]=fo(t)),Dt[t]}function Xe(t,e,n,a){return new Promise((i,o)=>{let s=t.transaction(e,n,{durability:"relaxed"}),d=typeof e=="string"?s.objectStore(e):e.map(p=>s.objectStore(p)),u;a(d,s,p=>{u=p}),s.oncomplete=()=>i(u),s.onerror=()=>o(s.error)})}function pn(t){let e=cn[t],n=e&&e.result;if(n){n.close();let a=Ut[t];if(a)for(let i of a)i()}delete cn[t],delete Dt[t],delete Ut[t]}function vo(t){return new Promise((e,n)=>{pn(t);let a=indexedDB.deleteDatabase(t);ia(e,n,a)})}function wo(t,e){let n=Ut[t];n||(n=Ut[t]=[]),n.push(e)}var xo=new Set([":D","XD",":'D","O:)",":X",":P",";P","XP",":L",":Z",":j","8D","XO","8)",":B",":O",":S",":'o","Dx","X(","D:",":C",">0)",":3","</3","<3","\\M/",":E","8#"]);function gt(t){return t.split(/[\s_]+/).map(e=>!e.match(/\w/)||xo.has(e)?e.toLowerCase():e.replace(/[)(:,]/g,"").replace(/’/g,"'").toLowerCase()).filter(Boolean)}var Eo=2;function sa(t){return t.filter(Boolean).map(e=>e.toLowerCase()).filter(e=>e.length>=Eo)}function ko(t){return t.map(({annotation:n,emoticon:a,group:i,order:o,shortcodes:s,skins:d,tags:u,emoji:p,version:r})=>{let g=[...new Set(sa([...(s||[]).map(gt).flat(),...(u||[]).map(gt).flat(),...gt(n),a]))].sort(),b={annotation:n,group:i,order:o,tags:u,tokens:g,unicode:p,version:r};if(a&&(b.emoticon=a),s&&(b.shortcodes=s),d){b.skinTones=[],b.skinUnicodes=[],b.skinVersions=[];for(let{tone:y,emoji:x,version:v}of d)b.skinTones.push(y),b.skinUnicodes.push(x),b.skinVersions.push(v)}return b})}function ra(t,e,n,a){t[e](n).onsuccess=i=>a&&a(i.target.result)}function it(t,e,n){ra(t,"get",e,n)}function ca(t,e,n){ra(t,"getAll",e,n)}function mn(t){t.commit&&t.commit()}function To(t,e){let n=t[0];for(let a=1;a<t.length;a++){let i=t[a];e(n)>e(i)&&(n=i)}return n}function la(t,e){let n=To(t,i=>i.length),a=[];for(let i of n)t.some(o=>o.findIndex(s=>e(s)===e(i))===-1)||a.push(i);return a}async function $o(t){return!await gn(t,bt,Ft)}async function So(t,e,n){let[a,i]=await Promise.all([rn,Ft].map(o=>gn(t,bt,o)));return a===n&&i===e}async function Lo(t,e){return Xe(t,st,yt,(a,i,o)=>{let s,d=()=>{a.getAll(s&&IDBKeyRange.lowerBound(s,!0),50).onsuccess=u=>{let p=u.target.result;for(let r of p)if(s=r.unicode,e(r))return o(r);if(p.length<50)return o();d()}};d()})}async function da(t,e,n,a){{let i=ko(e);await Xe(t,[st,bt],un,([o,s],d)=>{let u,p,r=0;function g(){++r===2&&b()}function b(){if(!(u===a&&p===n)){o.clear();for(let y of i)o.put(y);s.put(a,rn),s.put(n,Ft),mn(d)}}it(s,rn,y=>{u=y,g()}),it(s,Ft,y=>{p=y,g()})})}}async function Mo(t,e){return Xe(t,st,yt,(n,a,i)=>{let o=IDBKeyRange.bound([e,0],[e+1,0],!1,!0);ca(n.index(aa),o,i)})}async function ua(t,e){let n=sa(gt(e));return n.length?Xe(t,st,yt,(a,i,o)=>{let s=[],d=()=>{s.length===n.length&&u()},u=()=>{let p=la(s,r=>r.unicode);o(p.sort((r,g)=>r.order<g.order?-1:1))};for(let p=0;p<n.length;p++){let r=n[p],g=p===n.length-1?IDBKeyRange.bound(r,r+"\uFFFF",!1,!0):IDBKeyRange.only(r);ca(a.index(ta),g,b=>{s.push(b),d()})}}):[]}async function Co(t,e){let n=await ua(t,e);return n.length?n.filter(a=>(a.shortcodes||[]).map(o=>o.toLowerCase()).includes(e.toLowerCase()))[0]||null:await Lo(t,i=>(i.shortcodes||[]).includes(e.toLowerCase()))||null}async function jo(t,e){return Xe(t,st,yt,(n,a,i)=>it(n,e,o=>{if(o)return i(o);it(n.index(oa),e,s=>i(s||null))}))}function gn(t,e,n){return Xe(t,e,yt,(a,i,o)=>it(a,n,o))}function Io(t,e,n,a){return Xe(t,e,un,(i,o)=>{i.put(a,n),mn(o)})}function _o(t,e){return Xe(t,dn,un,(n,a)=>it(n,e,i=>{n.put((i||0)+1,e),mn(a)}))}function Ao(t,e,n){return n===0?[]:Xe(t,[dn,st],yt,([a,i],o,s)=>{let d=[];a.index(na).openCursor(void 0,"prev").onsuccess=u=>{let p=u.target.result;if(!p)return s(d);function r(y){if(d.push(y),d.length===n)return s(d);p.continue()}let g=p.primaryKey,b=e.byName(g);if(b)return r(b);it(i,g,y=>{if(y)return r(y);p.continue()})}})}var Nt="";function Bo(t,e){let n=new Map;for(let i of t){let o=e(i);for(let s of o){let d=n;for(let p=0;p<s.length;p++){let r=s.charAt(p),g=d.get(r);g||(g=new Map,d.set(r,g)),d=g}let u=d.get(Nt);u||(u=[],d.set(Nt,u)),u.push(i)}}return(i,o)=>{let s=n;for(let p=0;p<i.length;p++){let r=i.charAt(p),g=s.get(r);if(g)s=g;else return[]}if(o)return s.get(Nt)||[];let d=[],u=[s];for(;u.length;){let r=[...u.shift().entries()].sort((g,b)=>g[0]<b[0]?-1:1);for(let[g,b]of r)g===Nt?d.push(...b):u.push(b)}return d}}var qo=["name","url"];function Ho(t){let e=t&&Array.isArray(t),n=e&&t.length&&(!t[0]||qo.some(a=>!(a in t[0])));if(!e||n)throw new Error("Custom emojis are in the wrong format")}function ea(t){Ho(t);let e=(b,y)=>b.name.toLowerCase()<y.name.toLowerCase()?-1:1,n=t.sort(e),i=Bo(t,b=>{let y=new Set;if(b.shortcodes)for(let x of b.shortcodes)for(let v of gt(x))y.add(v);return y}),o=b=>i(b,!0),s=b=>i(b,!1),d=b=>{let y=gt(b),x=y.map((v,I)=>(I<y.length-1?o:s)(v));return la(x,v=>v.name).sort(e)},u=new Map,p=new Map;for(let b of t){p.set(b.name.toLowerCase(),b);for(let y of b.shortcodes||[])u.set(y.toLowerCase(),b)}return{all:n,search:d,byShortcode:b=>u.get(b.toLowerCase()),byName:b=>p.get(b.toLowerCase())}}var Po=typeof wrappedJSObject<"u";function Et(t){if(!t)return t;if(Po&&(t=structuredClone(t)),delete t.tokens,t.skinTones){let e=t.skinTones.length;t.skins=Array(e);for(let n=0;n<e;n++)t.skins[n]={tone:t.skinTones[n],unicode:t.skinUnicodes[n],version:t.skinVersions[n]};delete t.skinTones,delete t.skinUnicodes,delete t.skinVersions}return t}function pa(t){t||console.warn("emoji-picker-element is more efficient if the dataSource server exposes an ETag header.")}var Ro=["annotation","emoji","group","order","version"];function Oo(t){if(!t||!Array.isArray(t)||!t[0]||typeof t[0]!="object"||Ro.some(e=>!(e in t[0])))throw new Error("Emoji data is in the wrong format")}function ma(t,e){if(Math.floor(t.status/100)!==2)throw new Error("Failed to fetch: "+e+":  "+t.status)}async function zo(t){let e=await fetch(t,{method:"HEAD"});ma(e,t);let n=e.headers.get("etag");return pa(n),n}async function ln(t){let e=await fetch(t);ma(e,t);let n=e.headers.get("etag");pa(n);let a=await e.json();return Oo(a),[n,a]}function No(t){for(var e="",n=new Uint8Array(t),a=n.byteLength,i=-1;++i<a;)e+=String.fromCharCode(n[i]);return e}function Do(t){for(var e=t.length,n=new ArrayBuffer(e),a=new Uint8Array(n),i=-1;++i<e;)a[i]=t.charCodeAt(i);return n}async function ga(t){let e=JSON.stringify(t),n=Do(e),a=await crypto.subtle.digest("SHA-1",n),i=No(a);return btoa(i)}async function Fo(t,e){let n,a=await zo(e);if(!a){let i=await ln(e);a=i[0],n=i[1],a||(a=await ga(n))}await So(t,e,a)||(n||(n=(await ln(e))[1]),await da(t,n,e,a))}async function Uo(t,e){let[n,a]=await ln(e);n||(n=await ga(a)),await da(t,a,e,n)}async function Wo(t,e){try{await Fo(t,e)}catch(n){if(n.name!=="InvalidStateError")throw n}}var kt=class{constructor({dataSource:e=mo,locale:n=go,customEmoji:a=[]}={}){this.dataSource=e,this.locale=n,this._dbName=`emoji-picker-element-${this.locale}`,this._db=void 0,this._lazyUpdate=void 0,this._custom=ea(a),this._clear=this._clear.bind(this),this._ready=this._init()}async _init(){let e=this._db=await ho(this._dbName);wo(this._dbName,this._clear);let n=this.dataSource;await $o(e)?await Uo(e,n):this._lazyUpdate=Wo(e,n)}async ready(){let e=async()=>(this._ready||(this._ready=this._init()),this._ready);await e(),this._db||await e()}async getEmojiByGroup(e){return sn(e),await this.ready(),Zn(await Mo(this._db,e)).map(Et)}async getEmojiBySearchQuery(e){zt(e),await this.ready();let n=this._custom.search(e),a=Zn(await ua(this._db,e)).map(Et);return[...n,...a]}async getEmojiByShortcode(e){zt(e),await this.ready();let n=this._custom.byShortcode(e);return n||Et(await Co(this._db,e))}async getEmojiByUnicodeOrName(e){zt(e),await this.ready();let n=this._custom.byName(e);return n||Et(await jo(this._db,e))}async getPreferredSkinTone(){return await this.ready(),await gn(this._db,bt,Qn)||0}async setPreferredSkinTone(e){return sn(e),await this.ready(),Io(this._db,bt,Qn,e)}async incrementFavoriteEmojiCount(e){return zt(e),await this.ready(),_o(this._db,e)}async getTopFavoriteEmoji(e){return sn(e),await this.ready(),(await Ao(this._db,this._custom,e)).map(Et)}set customEmoji(e){this._custom=ea(e)}get customEmoji(){return this._custom.all}async _shutdown(){await this.ready();try{await this._lazyUpdate}catch{}}_clear(){this._db=this._ready=this._lazyUpdate=void 0}async close(){await this._shutdown(),await pn(this._dbName)}async delete(){await this._shutdown(),await vo(this._dbName)}};var En=[[-1,"\u2728","custom"],[0,"\u{1F600}","smileys-emotion"],[1,"\u{1F44B}","people-body"],[3,"\u{1F431}","animals-nature"],[4,"\u{1F34E}","food-drink"],[5,"\u{1F3E0}\uFE0F","travel-places"],[6,"\u26BD","activities"],[7,"\u{1F4DD}","objects"],[8,"\u26D4\uFE0F","symbols"],[9,"\u{1F3C1}","flags"]].map(([t,e,n])=>({id:t,emoji:e,name:n})),bn=En.slice(1),Vo=2,ba=6,Ta=typeof requestIdleCallback=="function"?requestIdleCallback:setTimeout;function ya(t){return t.unicode.includes("\u200D")}var Go={"\u{1FAEB}":18,"\u{1FAEA}":17,"\u{1FAE9}":16,"\u{1FAE8}":15.1,"\u{1FAE0}":14,"\u{1F972}":13.1,"\u{1F97B}":12.1,"\u{1F970}":11,"\u{1F929}":5,"\u{1F471}\u200D\u2640\uFE0F":4,"\u{1F923}":3,"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F":2,"\u{1F600}":1,"\u{1F610}\uFE0F":.7,"\u{1F603}":.6},Jo=1e3,Ko="\u{1F590}\uFE0F",Xo=8,Yo=["\u{1F60A}","\u{1F612}","\u2764\uFE0F","\u{1F44D}","\u{1F60D}","\u{1F602}","\u{1F62D}","\u263A\uFE0F","\u{1F614}","\u{1F629}","\u{1F60F}","\u{1F495}","\u{1F64C}","\u{1F618}"],$a='"Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji","EmojiOne Color","Android Emoji",sans-serif',Qo=(t,e)=>t<e?-1:t>e?1:0,fa=(t,e)=>{let n=document.createElement("canvas");n.width=n.height=1;let a=n.getContext("2d",{willReadFrequently:!0});return a.textBaseline="top",a.font=`100px ${$a}`,a.fillStyle=e,a.scale(.01,.01),a.fillText(t,0,0),a.getImageData(0,0,1,1).data},Zo=(t,e)=>{let n=[...t].join(","),a=[...e].join(",");return n===a&&!n.startsWith("0,0,0,")};function ei(t){let e=fa(t,"#000"),n=fa(t,"#fff");return e&&n&&Zo(e,n)}function ti(){let t=Object.entries(Go);try{for(let[e,n]of t)if(ei(e))return n}catch{}return t[0][1]}var yn,fn=()=>(yn||(yn=new Promise(t=>Ta(()=>t(ti())))),yn),kn=new Map,ni="\uFE0F",ai="\uD83C",oi="\u200D",ii=127995,si=57339;function ri(t,e){if(e===0)return t;let n=t.indexOf(oi);return n!==-1?t.substring(0,n)+String.fromCodePoint(ii+e-1)+t.substring(n):(t.endsWith(ni)&&(t=t.substring(0,t.length-1)),t+ai+String.fromCodePoint(si+e-1))}function Je(t){t.preventDefault(),t.stopPropagation()}function hn(t,e,n){return e+=t?-1:1,e<0?e=n.length-1:e>=n.length&&(e=0),e}function Sa(t,e){let n=new Set,a=[];for(let i of t){let o=e(i);n.has(o)||(n.add(o),a.push(i))}return a}function ci(t,e){let n=a=>{let i={};for(let o of a)typeof o.tone=="number"&&o.version<=e&&(i[o.tone]=o.unicode);return i};return t.map(({unicode:a,skins:i,shortcodes:o,url:s,name:d,category:u,annotation:p})=>({unicode:a,name:d,shortcodes:o,url:s,category:u,annotation:p,id:a||d,skins:i&&n(i)}))}var Vt=requestAnimationFrame,li=typeof ResizeObserver=="function";function di(t,e,n){let a;li?(a=new ResizeObserver(n),a.observe(t)):Vt(n),e.addEventListener("abort",()=>{a&&a.disconnect()})}function ha(t){{let e=document.createRange();return e.selectNode(t.firstChild),e.getBoundingClientRect().width}}var ui="\u{1F600}",vn,rt;function va(t,e,n){let a=ha(e);if(!a){if(!rt){rt=n.cloneNode(!0);let i=getComputedStyle(n);for(let o of["font-family","line-height","width","height","font-size","display","align-items","justify-content"])rt.style.setProperty(o,i.getPropertyValue(o),"important")}try{return document.body.appendChild(rt),rt.firstChild.nodeValue=t,ha(rt)}finally{rt.remove()}}return a}function pi(t,e,n){let a=!0;for(let i of t){let o=n(i);if(!o)continue;typeof vn>"u"&&(vn=va(ui,e,e));let d=va(i.unicode,o,e)/1.8<vn;kn.set(i.unicode,d),d||(a=!1)}return a}function mi(t){return Sa(t,e=>e)}function gi(t){t&&(t.scrollTop=0)}function Tt(t,e,n){let a=t.get(e);return a||(a=n(),t.set(e,a)),a}function wa(t){return""+t}function bi(t){let e=document.createElement("template");return e.innerHTML=t,e}var yi=new WeakMap,fi=new WeakMap,hi=Symbol("un-keyed"),vi="replaceChildren"in Element.prototype;function wi(t,e){vi?t.replaceChildren(...e):(t.innerHTML="",t.append(...e))}function xi(t,e){let n=t.firstChild,a=0;for(;n;){if(e[a]!==n)return!0;n=n.nextSibling,a++}return a!==e.length}function Ei(t,e){let{targetNode:n}=e,{targetParentNode:a}=e,i=!1;a?i=xi(a,t):(i=!0,e.targetNode=void 0,e.targetParentNode=a=n.parentNode),i&&wi(a,t)}function ki(t,e){for(let n of e){let{targetNode:a,currentExpression:i,binding:{expressionIndex:o,attributeName:s,attributeValuePre:d,attributeValuePost:u}}=n,p=t[o];if(i!==p)if(n.currentExpression=p,s)if(p===null)a.removeAttribute(s);else{let r=d+wa(p)+u;a.setAttribute(s,r)}else{let r;Array.isArray(p)?Ei(p,n):p instanceof Element?(r=p,a.replaceWith(r)):a.nodeValue=wa(p),r&&(n.targetNode=r)}}}function Ti(t){let e="",n=!1,a=!1,i=-1,o=new Map,s=[],d=0;for(let p=0,r=t.length;p<r;p++){let g=t[p];if(e+=g.slice(d),p===r-1)break;for(let c=0;c<g.length;c++)switch(g.charAt(c)){case"<":{g.charAt(c+1)==="/"?s.pop():(n=!0,s.push(++i));break}case">":{n=!1,a=!1;break}case"=":{a=!0;break}}let b=s[s.length-1],y=Tt(o,b,()=>[]),x,v,I;if(a){let c=/(\S+)="?([^"=]*)$/.exec(g);x=c[1],v=c[2];let M=/^([^">]*)("?)/.exec(t[p+1]);I=M[1],e=e.slice(0,-1*c[0].length),d=M[0].length}else d=0;let q={attributeName:x,attributeValuePre:v,attributeValuePost:I,expressionIndex:p};y.push(q),!n&&!a&&(e+=" ")}return{template:bi(e),elementsToBindings:o}}function xa(t,e,n){for(let a=0;a<t.length;a++){let i=t[a],o=i.attributeName?e:e.firstChild,s={binding:i,targetNode:o,targetParentNode:void 0,currentExpression:void 0};n.push(s)}}function $i(t,e){let n=[],a;if(e.size===1&&(a=e.get(0)))xa(a,t,n);else{let i=document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),o=t,s=-1;do{let d=e.get(++s);d&&xa(d,o,n)}while(o=i.nextNode())}return n}function Si(t){let{template:e,elementsToBindings:n}=Tt(yi,t,()=>Ti(t)),a=e.cloneNode(!0).content.firstElementChild,i=$i(a,n);return function(s){return ki(s,i),a}}function Li(t){let e=Tt(fi,t,()=>new Map),n=hi;function a(o,...s){let d=Tt(e,o,()=>new Map);return Tt(d,n,()=>Si(o))(s)}function i(o,s,d){return o.map((u,p)=>{let r=n;n=d(u);try{return s(u,p)}finally{n=r}})}return{map:i,html:a}}function Mi(t,e,n,a,i,o,s,d,u){let{labelWithSkin:p,titleForEmoji:r,unicodeWithSkin:g}=n,{html:b,map:y}=Li(e);function x(c,M,T){return y(c,(_,S)=>b`<button role="${M?"option":"menuitem"}" aria-selected="${M?S===e.activeSearchItem:null}" aria-label="${p(_,e.currentSkinTone)}" title="${r(_)}" class="${"emoji"+(M&&S===e.activeSearchItem?" active":"")+(_.unicode?"":" custom-emoji")}" id="${`${T}-${_.id}`}" style="${_.unicode?null:`--custom-emoji-background: url(${JSON.stringify(_.url)})`}">${_.unicode?g(_,e.currentSkinTone):""}</button>`,_=>`${T}-${_.id}`)}let I=b`<section data-ref="rootElement" class="picker" aria-label="${e.i18n.regionLabel}" style="${e.pickerStyle||""}"><div class="pad-top"></div><div class="search-row"><div class="search-wrapper"><input id="search" class="search" type="search" role="combobox" enterkeyhint="search" placeholder="${e.i18n.searchLabel}" autocapitalize="none" autocomplete="off" spellcheck="true" aria-expanded="${!!(e.searchMode&&e.currentEmojis.length)}" aria-controls="search-results" aria-describedby="search-description" aria-autocomplete="list" aria-activedescendant="${e.activeSearchItemId?`emo-${e.activeSearchItemId}`:null}" data-ref="searchElement" data-on-input="onSearchInput" data-on-keydown="onSearchKeydown"><label class="sr-only" for="search">${e.i18n.searchLabel}</label> <span id="search-description" class="sr-only">${e.i18n.searchDescription}</span></div><div class="skintone-button-wrapper ${e.skinTonePickerExpandedAfterAnimation?"expanded":""}"><button id="skintone-button" class="emoji ${e.skinTonePickerExpanded?"hide-focus":""}" aria-label="${e.skinToneButtonLabel}" title="${e.skinToneButtonLabel}" aria-describedby="skintone-description" aria-haspopup="listbox" aria-expanded="${e.skinTonePickerExpanded}" aria-controls="skintone-list" data-on-click="onClickSkinToneButton">${e.skinToneButtonText||""}</button></div><span id="skintone-description" class="sr-only">${e.i18n.skinToneDescription}</span><div data-ref="skinToneDropdown" id="skintone-list" class="skintone-list hide-focus ${e.skinTonePickerExpanded?"":"hidden no-animate"}" style="transform:translateY(${e.skinTonePickerExpanded?0:"calc(-1 * var(--num-skintones) * var(--total-emoji-size))"})" role="listbox" aria-label="${e.i18n.skinTonesLabel}" aria-activedescendant="skintone-${e.activeSkinTone}" aria-hidden="${!e.skinTonePickerExpanded}" tabIndex="-1" data-on-focusout="onSkinToneOptionsFocusOut" data-on-click="onSkinToneOptionsClick" data-on-keydown="onSkinToneOptionsKeydown" data-on-keyup="onSkinToneOptionsKeyup">${y(e.skinTones,(c,M)=>b`<div id="skintone-${M}" class="emoji ${M===e.activeSkinTone?"active":""}" aria-selected="${M===e.activeSkinTone}" role="option" title="${e.i18n.skinTones[M]}" aria-label="${e.i18n.skinTones[M]}">${c}</div>`,c=>c)}</div></div><div class="nav" role="tablist" style="grid-template-columns:repeat(${e.groups.length},1fr)" aria-label="${e.i18n.categoriesLabel}" data-on-keydown="onNavKeydown" data-on-click="onNavClick">${y(e.groups,c=>b`<button role="tab" class="nav-button" aria-controls="tab-${c.id}" aria-label="${e.i18n.categories[c.name]}" aria-selected="${!e.searchMode&&e.currentGroup.id===c.id}" title="${e.i18n.categories[c.name]}" data-group-id="${c.id}"><div class="nav-emoji emoji">${c.emoji}</div></button>`,c=>c.id)}</div><div class="indicator-wrapper"><div class="indicator" style="transform:translateX(${(e.isRtl?-1:1)*e.currentGroupIndex*100}%)"></div></div><div class="message ${e.message?"":"gone"}" role="alert" aria-live="polite">${e.message||""}</div><div data-ref="tabpanelElement" class="tabpanel ${!e.databaseLoaded||e.message?"gone":""}" role="${e.searchMode?"region":"tabpanel"}" aria-label="${e.searchMode?e.i18n.searchResultsLabel:e.i18n.categories[e.currentGroup.name]}" id="${e.searchMode?null:`tab-${e.currentGroup.id}`}" tabIndex="0" data-on-click="onEmojiClick"><div data-action="calculateEmojiGridStyle">${y(e.currentEmojisWithCategories,(c,M)=>b`<div><div id="menu-label-${M}" class="category ${e.currentEmojisWithCategories.length===1&&e.currentEmojisWithCategories[0].category===""?"gone":""}" aria-hidden="true">${e.searchMode?e.i18n.searchResultsLabel:c.category?c.category:e.currentEmojisWithCategories.length>1?e.i18n.categories.custom:e.i18n.categories[e.currentGroup.name]}</div><div class="emoji-menu ${M!==0&&!e.searchMode&&e.currentGroup.id===-1?"visibility-auto":""}" style="${`--num-rows: ${Math.ceil(c.emojis.length/e.numColumns)}`}" data-action="updateOnIntersection" role="${e.searchMode?"listbox":"menu"}" aria-labelledby="menu-label-${M}" id="${e.searchMode?"search-results":null}">${x(c.emojis,e.searchMode,"emo")}</div></div>`,c=>c.category)}</div></div><div class="favorites onscreen emoji-menu ${e.message?"gone":""}" role="menu" aria-label="${e.i18n.favoritesLabel}" data-on-click="onEmojiClick">${x(e.currentFavorites,!1,"fav")}</div><button data-ref="baselineEmoji" aria-hidden="true" tabindex="-1" class="abs-pos hidden emoji baseline-emoji">😀</button></section>`,q=(c,M)=>{for(let T of t.querySelectorAll(`[${c}]`))M(T,T.getAttribute(c))};if(u){t.appendChild(I);for(let c of["click","focusout","input","keydown","keyup"])q(`data-on-${c}`,(M,T)=>{M.addEventListener(c,a[T])});q("data-ref",(c,M)=>{o[M]=c}),s.addEventListener("abort",()=>{t.removeChild(I)})}q("data-action",(c,M)=>{let T=d.get(M);T||d.set(M,T=new WeakSet),T.has(c)||(T.add(c),i[M](c))})}var Gt=typeof queueMicrotask=="function"?queueMicrotask:t=>Promise.resolve().then(t);function Ci(t){let e=!1,n,a=new Map,i=new Set,o,s=()=>{if(e)return;let p=[...i];i.clear();try{for(let r of p)r()}finally{o=!1,i.size&&(o=!0,Gt(s))}},d=new Proxy({},{get(p,r){if(n){let g=a.get(r);g||(g=new Set,a.set(r,g)),g.add(n)}return p[r]},set(p,r,g){if(p[r]!==g){p[r]=g;let b=a.get(r);if(b){for(let y of b)i.add(y);o||(o=!0,Gt(s))}}return!0}}),u=p=>{let r=()=>{let g=n;n=r;try{return p()}finally{n=g}};return r()};return t.addEventListener("abort",()=>{e=!0}),{state:d,createEffect:u}}function wn(t,e,n){if(t.length!==e.length)return!1;for(let a=0;a<t.length;a++)if(!n(t[a],e[a]))return!1;return!0}var Ea=new WeakMap;function ji(t,e,n){{let a=t.closest(".tabpanel"),i=Ea.get(a);i||(i=new IntersectionObserver(n,{root:a,rootMargin:"50% 0px 50% 0px",threshold:0}),Ea.set(a,i),e.addEventListener("abort",()=>{i.disconnect()})),i.observe(t)}}var xn=[],{assign:Wt}=Object;function Ii(t,e){let n={},a=new AbortController,i=a.signal,{state:o,createEffect:s}=Ci(i),d=new Map;Wt(o,{skinToneEmoji:void 0,i18n:void 0,database:void 0,customEmoji:void 0,customCategorySorting:void 0,emojiVersion:void 0}),Wt(o,e),Wt(o,{initialLoad:!0,currentEmojis:[],currentEmojisWithCategories:[],rawSearchText:"",searchText:"",searchMode:!1,activeSearchItem:-1,message:void 0,skinTonePickerExpanded:!1,skinTonePickerExpandedAfterAnimation:!1,currentSkinTone:0,activeSkinTone:0,skinToneButtonText:void 0,pickerStyle:void 0,skinToneButtonLabel:"",skinTones:[],currentFavorites:[],defaultFavoriteEmojis:void 0,numColumns:Xo,isRtl:!1,currentGroupIndex:0,groups:bn,databaseLoaded:!1,activeSearchItemId:void 0}),s(()=>{o.currentGroup!==o.groups[o.currentGroupIndex]&&(o.currentGroup=o.groups[o.currentGroupIndex])});let u=$=>{t.getElementById($).focus()},p=$=>t.getElementById(`emo-${$.id}`),r=($,H)=>{n.rootElement.dispatchEvent(new CustomEvent($,{detail:H,bubbles:!0,composed:!0}))},g=($,H)=>$.id===H.id,b=($,H)=>{let{category:z,emojis:Y}=$,{category:xe,emojis:Te}=H;return z!==xe?!1:wn(Y,Te,g)},y=$=>{wn(o.currentEmojis,$,g)||(o.currentEmojis=$)},x=$=>{o.searchMode!==$&&(o.searchMode=$)},v=$=>{wn(o.currentEmojisWithCategories,$,b)||(o.currentEmojisWithCategories=$)},I=($,H)=>H&&$.skins&&$.skins[H]||$.unicode,M={labelWithSkin:($,H)=>mi([$.name||I($,H),$.annotation,...$.shortcodes||xn].filter(Boolean)).join(", "),titleForEmoji:$=>$.annotation||($.shortcodes||xn).join(", "),unicodeWithSkin:I},T={onClickSkinToneButton:Ne,onEmojiClick:He,onNavClick:We,onNavKeydown:Ee,onSearchKeydown:w,onSkinToneOptionsClick:we,onSkinToneOptionsFocusOut:tt,onSkinToneOptionsKeydown:te,onSkinToneOptionsKeyup:se,onSearchInput:De},_={calculateEmojiGridStyle:Q,updateOnIntersection:V},S=!0;s(()=>{Mi(t,o,M,T,_,n,i,d,S),S=!1}),o.emojiVersion||fn().then($=>{$||(o.message=o.i18n.emojiUnsupportedMessage)}),s(()=>{async function $(){let H=!1,z=setTimeout(()=>{H=!0,o.message=o.i18n.loadingMessage},Jo);try{await o.database.ready(),o.databaseLoaded=!0}catch(Y){console.error(Y),o.message=o.i18n.networkErrorMessage}finally{clearTimeout(z),H&&(H=!1,o.message="")}}o.database&&$()}),s(()=>{o.pickerStyle=`
      --num-groups: ${o.groups.length}; 
      --indicator-opacity: ${o.searchMode?0:1}; 
      --num-skintones: ${ba};`}),s(()=>{o.customEmoji&&o.database&&B()}),s(()=>{o.customEmoji&&o.customEmoji.length?o.groups!==En&&(o.groups=En):o.groups!==bn&&(o.currentGroupIndex&&o.currentGroupIndex--,o.groups=bn)}),s(()=>{async function $(){o.databaseLoaded&&(o.currentSkinTone=await o.database.getPreferredSkinTone())}$()}),s(()=>{o.skinTones=Array(ba).fill().map(($,H)=>ri(o.skinToneEmoji,H))}),s(()=>{o.skinToneButtonText=o.skinTones[o.currentSkinTone]}),s(()=>{o.skinToneButtonLabel=o.i18n.skinToneLabel.replace("{skinTone}",o.i18n.skinTones[o.currentSkinTone])}),s(()=>{async function $(){let{database:H}=o,z=(await Promise.all(Yo.map(Y=>H.getEmojiByUnicodeOrName(Y)))).filter(Boolean);o.defaultFavoriteEmojis=z}o.databaseLoaded&&$()});function B(){let{customEmoji:$,database:H}=o,z=$||xn;H.customEmoji!==z&&(H.customEmoji=z)}s(()=>{async function $(){B();let{database:H,defaultFavoriteEmojis:z,numColumns:Y}=o,xe=await H.getTopFavoriteEmoji(Y),Te=await Z(Sa([...xe,...z],Le=>Le.unicode||Le.name).slice(0,Y));o.currentFavorites=Te}o.databaseLoaded&&o.defaultFavoriteEmojis&&$()});function Q($){di($,i,()=>{{let H=getComputedStyle(n.rootElement),z=parseInt(H.getPropertyValue("--num-columns"),10),Y=H.getPropertyValue("direction")==="rtl";o.numColumns=z,o.isRtl=Y}})}function V($){ji($,i,H=>{for(let{target:z,isIntersecting:Y}of H)z.classList.toggle("onscreen",Y)})}s(()=>{async function $(){let{searchText:H,currentGroup:z,databaseLoaded:Y,customEmoji:xe}=o;if(!Y)o.currentEmojis=[],o.searchMode=!1;else if(H.length>=Vo){let Te=await D(H);o.searchText===H&&(y(Te),x(!0))}else{let{id:Te}=z;if(Te!==-1||xe&&xe.length){let Le=await _e(Te);o.currentGroup.id===Te&&(y(Le),x(!1))}}}$()});let ie=()=>{Vt(()=>gi(n.tabpanelElement))};s(()=>{let{currentEmojis:$,emojiVersion:H}=o,z=$.filter(Y=>Y.unicode).filter(Y=>ya(Y)&&!kn.has(Y.unicode));if(!H&&z.length)y($),Vt(()=>$e(z));else{let Y=H?$:$.filter(le);y(Y),ie()}});function $e($){pi($,n.baselineEmoji,p)?ie():o.currentEmojis=[...o.currentEmojis]}function le($){return!$.unicode||!ya($)||kn.get($.unicode)}async function ve($){let H=o.emojiVersion||await fn();return $.filter(({version:z})=>!z||z<=H)}async function Z($){return ci($,o.emojiVersion||await fn())}async function _e($){let H=$===-1?o.customEmoji:await o.database.getEmojiByGroup($);return Z(await ve(H))}async function D($){return Z(await ve(await o.database.getEmojiBySearchQuery($)))}s(()=>{}),s(()=>{function $(){let{searchMode:z,currentEmojis:Y}=o;if(z)return[{category:"",emojis:Y}];let xe=new Map;for(let Te of Y){let Le=Te.category||"",Fe=xe.get(Le);Fe||(Fe=[],xe.set(Le,Fe)),Fe.push(Te)}return[...xe.entries()].map(([Te,Le])=>({category:Te,emojis:Le})).sort((Te,Le)=>o.customCategorySorting(Te.category,Le.category))}let H=$();v(H)}),s(()=>{o.activeSearchItemId=o.activeSearchItem!==-1&&o.currentEmojis[o.activeSearchItem].id}),s(()=>{let{rawSearchText:$}=o;Ta(()=>{o.searchText=($||"").trim(),o.activeSearchItem=-1})});function w($){if(!o.searchMode||!o.currentEmojis.length)return;let H=z=>{Je($),o.activeSearchItem=hn(z,o.activeSearchItem,o.currentEmojis)};switch($.key){case"ArrowDown":return H(!1);case"ArrowUp":return H(!0);case"Enter":if(o.activeSearchItem===-1)o.activeSearchItem=0;else return Je($),ke(o.currentEmojis[o.activeSearchItem].id)}}function We($){let{target:H}=$,z=H.closest(".nav-button");if(!z)return;let Y=parseInt(z.dataset.groupId,10);n.searchElement.value="",o.rawSearchText="",o.searchText="",o.activeSearchItem=-1,o.currentGroupIndex=o.groups.findIndex(xe=>xe.id===Y)}function Ee($){let{target:H,key:z}=$,Y=xe=>{xe&&(Je($),xe.focus())};switch(z){case"ArrowLeft":return Y(H.previousElementSibling);case"ArrowRight":return Y(H.nextElementSibling);case"Home":return Y(H.parentElement.firstElementChild);case"End":return Y(H.parentElement.lastElementChild)}}async function be($){let H=await o.database.getEmojiByUnicodeOrName($),z=[...o.currentEmojis,...o.currentFavorites].find(xe=>xe.id===$),Y=z.unicode&&I(z,o.currentSkinTone);return await o.database.incrementFavoriteEmojiCount($),{emoji:H,skinTone:o.currentSkinTone,...Y&&{unicode:Y},...z.name&&{name:z.name}}}async function ke($){let H=be($);r("emoji-click-sync",H),r("emoji-click",await H)}function He($){let{target:H}=$;if(!H.classList.contains("emoji"))return;Je($);let z=H.id.substring(4);ke(z)}function Ce($){o.currentSkinTone=$,o.skinTonePickerExpanded=!1,u("skintone-button"),r("skin-tone-change",{skinTone:$}),o.database.setPreferredSkinTone($)}function we($){let{target:{id:H}}=$,z=H&&H.match(/^skintone-(\d)/);if(!z)return;Je($);let Y=parseInt(z[1],10);Ce(Y)}function Ne($){o.skinTonePickerExpanded=!o.skinTonePickerExpanded,o.activeSkinTone=o.currentSkinTone,o.skinTonePickerExpanded&&(Je($),Vt(()=>u("skintone-list")))}s(()=>{o.skinTonePickerExpanded?n.skinToneDropdown.addEventListener("transitionend",()=>{o.skinTonePickerExpandedAfterAnimation=!0},{once:!0}):o.skinTonePickerExpandedAfterAnimation=!1});function te($){if(!o.skinTonePickerExpanded)return;let H=async z=>{Je($),o.activeSkinTone=z};switch($.key){case"ArrowUp":return H(hn(!0,o.activeSkinTone,o.skinTones));case"ArrowDown":return H(hn(!1,o.activeSkinTone,o.skinTones));case"Home":return H(0);case"End":return H(o.skinTones.length-1);case"Enter":return Je($),Ce(o.activeSkinTone);case"Escape":return Je($),o.skinTonePickerExpanded=!1,u("skintone-button")}}function se($){if(o.skinTonePickerExpanded&&$.key===" ")return Je($),Ce(o.activeSkinTone)}async function tt($){let{relatedTarget:H}=$;(!H||H.id!=="skintone-list")&&(o.skinTonePickerExpanded=!1)}function De($){o.rawSearchText=$.target.value}return{$set($){Wt(o,$)},$destroy(){a.abort()}}}var _i="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/en/emojibase/data.json",Ai="en",Bi={categoriesLabel:"Categories",emojiUnsupportedMessage:"Your browser does not support color emoji.",favoritesLabel:"Favorites",loadingMessage:"Loading\u2026",networkErrorMessage:"Could not load emoji.",regionLabel:"Emoji picker",searchDescription:"When search results are available, press up or down to select and enter to choose.",searchLabel:"Search",searchResultsLabel:"Search results",skinToneDescription:"When expanded, press up or down to select and enter to choose.",skinToneLabel:"Choose a skin tone (currently {skinTone})",skinTonesLabel:"Skin tones",skinTones:["Default","Light","Medium-Light","Medium","Medium-Dark","Dark"],categories:{custom:"Custom","smileys-emotion":"Smileys and emoticons","people-body":"People and body","animals-nature":"Animals and nature","food-drink":"Food and drink","travel-places":"Travel and places",activities:"Activities",objects:"Objects",symbols:"Symbols",flags:"Flags"}},qi=':host{--emoji-size:1.375rem;--emoji-padding:0.5rem;--category-emoji-size:var(--emoji-size);--category-emoji-padding:var(--emoji-padding);--indicator-height:3px;--input-border-radius:0.5rem;--input-border-size:1px;--input-font-size:1rem;--input-line-height:1.5;--input-padding:0.25rem;--num-columns:8;--outline-size:2px;--border-size:1px;--border-radius:0;--skintone-border-radius:1rem;--category-font-size:1rem;display:flex;width:min-content;height:400px}:host,:host(.light){color-scheme:light;--background:#fff;--border-color:#e0e0e0;--indicator-color:#385ac1;--input-border-color:#999;--input-font-color:#111;--input-placeholder-color:#999;--outline-color:#999;--category-font-color:#111;--button-active-background:#e6e6e6;--button-hover-background:#d9d9d9}:host(.dark){color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}@media (prefers-color-scheme:dark){:host{color-scheme:dark;--background:#222;--border-color:#444;--indicator-color:#5373ec;--input-border-color:#ccc;--input-font-color:#efefef;--input-placeholder-color:#ccc;--outline-color:#fff;--category-font-color:#efefef;--button-active-background:#555555;--button-hover-background:#484848}}:host([hidden]){display:none}button{margin:0;padding:0;border:0;background:0 0;box-shadow:none;-webkit-tap-highlight-color:transparent}button::-moz-focus-inner{border:0}input{padding:0;margin:0;line-height:1.15;font-family:inherit}input[type=search]{-webkit-appearance:none}:focus{outline:var(--outline-color) solid var(--outline-size);outline-offset:calc(-1*var(--outline-size))}:host([data-js-focus-visible]) :focus:not([data-focus-visible-added]){outline:0}:focus:not(:focus-visible){outline:0}.hide-focus{outline:0}*{box-sizing:border-box}.picker{contain:content;display:flex;flex-direction:column;background:var(--background);border:var(--border-size) solid var(--border-color);border-radius:var(--border-radius);width:100%;height:100%;overflow:hidden;--total-emoji-size:calc(var(--emoji-size) + (2 * var(--emoji-padding)));--total-category-emoji-size:calc(var(--category-emoji-size) + (2 * var(--category-emoji-padding)))}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.hidden{opacity:0;pointer-events:none}.abs-pos{position:absolute;left:0;top:0}.gone{display:none!important}.skintone-button-wrapper,.skintone-list{background:var(--background);z-index:3}.skintone-button-wrapper.expanded{z-index:1}.skintone-list{position:absolute;inset-inline-end:0;top:0;z-index:2;overflow:visible;border-bottom:var(--border-size) solid var(--border-color);border-radius:0 0 var(--skintone-border-radius) var(--skintone-border-radius);will-change:transform;transition:transform .2s ease-in-out;transform-origin:center 0}@media (prefers-reduced-motion:reduce){.skintone-list{transition-duration:.001s}}@supports not (inset-inline-end:0){.skintone-list{right:0}}.skintone-list.no-animate{transition:none}.tabpanel{overflow-y:auto;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch;will-change:transform;min-height:0;flex:1;contain:content}.emoji-menu{display:grid;grid-template-columns:repeat(var(--num-columns),var(--total-emoji-size));justify-content:space-around;align-items:flex-start;width:100%}.emoji-menu.visibility-auto{content-visibility:auto;contain-intrinsic-size:calc(var(--num-columns)*var(--total-emoji-size)) calc(var(--num-rows)*var(--total-emoji-size))}.category{padding:var(--emoji-padding);font-size:var(--category-font-size);color:var(--category-font-color)}.emoji,button.emoji{font-size:var(--emoji-size);display:flex;align-items:center;justify-content:center;border-radius:100%;height:var(--total-emoji-size);width:var(--total-emoji-size);line-height:1;overflow:hidden;font-family:var(--emoji-font-family);cursor:pointer}@media (hover:hover) and (pointer:fine){.emoji:hover,button.emoji:hover{background:var(--button-hover-background)}}.emoji.active,.emoji:active,button.emoji.active,button.emoji:active{background:var(--button-active-background)}.onscreen .custom-emoji::after{content:"";width:var(--emoji-size);height:var(--emoji-size);background-repeat:no-repeat;background-position:center center;background-size:contain;background-image:var(--custom-emoji-background)}.nav,.nav-button{align-items:center}.nav{display:grid;justify-content:space-between;contain:content}.nav-button{display:flex;justify-content:center}.nav-emoji{font-size:var(--category-emoji-size);width:var(--total-category-emoji-size);height:var(--total-category-emoji-size)}.indicator-wrapper{display:flex;border-bottom:1px solid var(--border-color)}.indicator{width:calc(100%/var(--num-groups));height:var(--indicator-height);opacity:var(--indicator-opacity);background-color:var(--indicator-color);will-change:transform,opacity;transition:opacity .1s linear,transform .25s ease-in-out}@media (prefers-reduced-motion:reduce){.indicator{will-change:opacity;transition:opacity .1s linear}}.pad-top,input.search{background:var(--background);width:100%}.pad-top{height:var(--emoji-padding);z-index:3}.search-row{display:flex;align-items:center;position:relative;padding-inline-start:var(--emoji-padding);padding-bottom:var(--emoji-padding)}.search-wrapper{flex:1;min-width:0}input.search{padding:var(--input-padding);border-radius:var(--input-border-radius);border:var(--input-border-size) solid var(--input-border-color);color:var(--input-font-color);font-size:var(--input-font-size);line-height:var(--input-line-height)}input.search::placeholder{color:var(--input-placeholder-color)}.favorites{overflow-y:auto;scrollbar-gutter:stable;display:flex;flex-direction:row;border-top:var(--border-size) solid var(--border-color);contain:content}.message{padding:var(--emoji-padding)}',La=["customEmoji","customCategorySorting","database","dataSource","i18n","locale","skinToneEmoji","emojiVersion"],Hi=`:host{--emoji-font-family:${$a}}`,ft=class extends HTMLElement{constructor(e){super(),this.attachShadow({mode:"open"});let n=document.createElement("style");n.textContent=qi+Hi,this.shadowRoot.appendChild(n),this._ctx={locale:Ai,dataSource:_i,skinToneEmoji:Ko,customCategorySorting:Qo,customEmoji:null,i18n:Bi,emojiVersion:null,...e};for(let a of La)a!=="database"&&Object.prototype.hasOwnProperty.call(this,a)&&(this._ctx[a]=this[a],delete this[a]);this._dbFlush()}connectedCallback(){ka(this),this._cmp||(this._cmp=Ii(this.shadowRoot,this._ctx))}disconnectedCallback(){ka(this),Gt(()=>{if(!this.isConnected&&this._cmp){this._cmp.$destroy(),this._cmp=void 0;let{database:e}=this._ctx;e.close().catch(n=>console.error(n))}})}static get observedAttributes(){return["locale","data-source","skin-tone-emoji","emoji-version"]}attributeChangedCallback(e,n,a){this._set(e.replace(/-([a-z])/g,(i,o)=>o.toUpperCase()),e==="emoji-version"?parseFloat(a):a)}_set(e,n){this._ctx[e]=n,this._cmp&&this._cmp.$set({[e]:n}),["locale","dataSource"].includes(e)&&this._dbFlush()}_dbCreate(){let{locale:e,dataSource:n,database:a}=this._ctx;(!a||a.locale!==e||a.dataSource!==n)&&this._set("database",new kt({locale:e,dataSource:n}))}_dbFlush(){Gt(()=>this._dbCreate())}},Ma={};for(let t of La)Ma[t]={get(){return t==="database"&&this._dbCreate(),this._ctx[t]},set(e){if(t==="database")throw new Error("database is read-only");this._set(t,e)}};Object.defineProperties(ft.prototype,Ma);function ka(t){t instanceof ft||Object.setPrototypeOf(t,customElements.get(t.tagName.toLowerCase()).prototype)}customElements.get("emoji-picker")||customElements.define("emoji-picker",ft);var Ca={categoriesLabel:"Categor\xEDas",emojiUnsupportedMessage:"El navegador no admite emojis de color.",favoritesLabel:"Favoritos",loadingMessage:"Cargando\u2026",networkErrorMessage:"No se pudo cargar el emoji.",regionLabel:"Selector de emojis",searchDescription:"Cuando est\xE9n disponibles los resultados, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",searchLabel:"Buscar",searchResultsLabel:"Resultados de b\xFAsqueda",skinToneDescription:"Cuando se abran las opciones, pulsa la tecla hacia arriba o hacia abajo para seleccionar y la tecla intro para elegir.",skinToneLabel:"Elige un tono de piel ({skinTone} es el actual)",skinTonesLabel:"Tonos de piel",skinTones:["Predeterminado","Claro","Claro medio","Medio","Oscuro medio","Oscuro"],categories:{custom:"Personalizado","smileys-emotion":"Emojis y emoticones","people-body":"Personas y partes del cuerpo","animals-nature":"Animales y naturaleza","food-drink":"Comida y bebida","travel-places":"Viajes y lugares",activities:"Actividades",objects:"Objetos",symbols:"S\xEDmbolos",flags:"Banderas"}};var ja="omnichannel-floating-context-menu";function ct(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ie(){document.getElementById(ja)?.remove()}function Ia(t,e,n){Ie();let a=document.createElement("div");a.id=ja,a.className="omni-ctx-menu",a.setAttribute("role","menu"),a.innerHTML=n,a.style.visibility="hidden",a.style.left=`${t}px`,a.style.top=`${e}px`,document.body.appendChild(a);let i=a.getBoundingClientRect(),o=window.innerWidth,s=window.innerHeight,d=t,u=e;d+i.width>o-12&&(d=Math.max(12,o-i.width-12)),u+i.height>s-12&&(u=Math.max(12,s-i.height-12)),a.style.left=`${d}px`,a.style.top=`${u}px`,a.style.visibility="visible",a.addEventListener("click",g=>g.stopPropagation()),a.addEventListener("contextmenu",g=>g.preventDefault());let p=()=>{Ie(),document.removeEventListener("click",p),document.removeEventListener("scroll",p,!0),document.removeEventListener("keydown",r)},r=g=>{g.key==="Escape"&&p()};return setTimeout(()=>{document.addEventListener("click",p),document.addEventListener("scroll",p,!0),document.addEventListener("keydown",r)},0),a}function _a(t,e,n){let{conv:a,tags:i,users:o,apiFetch:s,refreshInbox:d}=n,u=a.conversation_status==="closed",p=Number(a.unread_count||0)>0,r=new Set(Array.isArray(a.tags)?a.tags:[]),g=i.filter(v=>v.scope==="chat"||v.scope==="both"),b=o.length>0?o.map(v=>{let I=String(v.full_name||v.name||"Agente"),q=a.assigned_to_user_id===String(v.id)||a.assigned_to_name===I;return`
              <button type="button" class="omni-ctx-subitem js-ctx-assign-agent ${q?"is-active":""}" data-uid="${ct(v.id)}" data-uname="${ct(I)}">
                <i class="${q?"ri-check-line":"ri-user-line"}"></i>
                <span>${ct(I)}</span>
              </button>
            `}).join("")+(a.assigned_to_name?`<button type="button" class="omni-ctx-subitem js-ctx-assign-agent" data-uid="" data-uname="">
               <i class="ri-user-unfollow-line"></i><span>Quitar asignaci\xF3n</span>
             </button>`:""):'<div class="omni-ctx-empty">No hay agentes disponibles</div>',y=g.length>0?g.map(v=>{let I=r.has(v.name);return`
              <button type="button" class="omni-ctx-subitem js-ctx-toggle-tag ${I?"is-active":""}" data-tag="${ct(v.name)}">
                <span class="omni-ctx-tag-dot" style="background:${ct(v.color||"#3b82f6")};"></span>
                <span style="flex:1;">${ct(v.name)}</span>
                ${I?'<i class="ri-check-line" style="color:var(--ui-accent);"></i>':""}
              </button>
            `}).join(""):'<div class="omni-ctx-empty">Sin etiquetas creadas</div>',x=Ia(t,e,`
      <button type="button" class="omni-ctx-item" id="ctx-chat-archive" role="menuitem">
        <i class="${u?"ri-inbox-unarchive-line":"ri-archive-line"}"></i>
        <span>${u?"Desarchivar":"Archivar"}</span>
      </button>

      <div class="omni-ctx-has-sub">
        <button type="button" class="omni-ctx-item js-ctx-open-sub" data-sub="assign" role="menuitem">
          <i class="ri-user-add-line"></i>
          <span>Asignar${a.assigned_to_name?` (${ct(a.assigned_to_name)})`:""}</span>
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
          ${y}
        </div>
      </div>

      <div class="omni-ctx-sep"></div>

      <button type="button" class="omni-ctx-item is-danger" id="ctx-chat-delete" role="menuitem">
        <i class="ri-delete-bin-6-line"></i>
        <span>Eliminar</span>
      </button>
    `);x.querySelectorAll(".js-ctx-open-sub").forEach(v=>{v.addEventListener("click",I=>{I.stopPropagation();let q=v.dataset.sub;x.querySelectorAll(".omni-ctx-submenu").forEach(c=>{let M=c;M.id===`ctx-sub-${q}`?M.style.display=M.style.display==="flex"?"none":"flex":M.style.display="none"})})}),x.querySelector("#ctx-chat-archive")?.addEventListener("click",async()=>{Ie();try{let v=u?"open":"closed";await s(`/api/inbox/conversations/${a.id}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:v})}),C(v==="closed"?"Chat archivado":"Chat desarchivado",a.contact_name,"success"),await d()}catch(v){C("Error",v.message,"danger")}}),x.querySelector("#ctx-chat-unread")?.addEventListener("click",async()=>{Ie();try{let v=p?`/api/inbox/conversations/${a.id}/read`:`/api/inbox/conversations/${a.id}/unread`;await s(v,{method:"POST"}),C(p?"Marcado como le\xEDdo":"Marcado como no le\xEDdo",a.contact_name,"info"),await d()}catch(v){C("Error",v.message,"danger")}}),x.querySelectorAll(".js-ctx-assign-agent").forEach(v=>{v.addEventListener("click",async()=>{let I=v.dataset.uid||"",q=v.dataset.uname||"";Ie();try{await s(`/api/inbox/conversations/${a.id}/assign`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:I,user_name:q})}),C(q?`Asignado a ${q}`:"Asignaci\xF3n removida",a.contact_name,"success"),await d()}catch(c){C("Error asignando chat",c.message,"danger")}})}),x.querySelectorAll(".js-ctx-toggle-tag").forEach(v=>{v.addEventListener("click",async()=>{let I=v.dataset.tag||"";if(I){r.has(I)?r.delete(I):r.add(I),Ie();try{await s(`/api/inbox/conversations/${a.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(r)})}),C("Etiquetas actualizadas",a.contact_name,"success"),await d()}catch(q){C("Error actualizando etiquetas",q.message,"danger")}}})}),x.querySelector("#ctx-chat-delete")?.addEventListener("click",async()=>{if(Ie(),!!window.confirm(`\xBFEliminar definitivamente el chat de "${a.contact_name}" y todos sus mensajes?`))try{await s(`/api/inbox/conversations/${a.id}`,{method:"DELETE"}),C("Conversaci\xF3n eliminada",a.contact_name,"success"),await d()}catch(v){C("Error eliminando chat",v.message,"danger")}})}function Aa(t,e,n){let{conv:a,msg:i,apiFetch:o,refreshInbox:s,onReply:d,onForward:u,onOpenNotesWithDraft:p}=n,r=Number(a.pinned_message_id||0)===Number(i.id),b=Ia(t,e,`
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
    `);b.querySelectorAll(".js-ctx-msg-react").forEach(y=>{y.addEventListener("click",async()=>{let x=y.dataset.emoji||"";if(Ie(),!!x)try{await o(`/api/inbox/messages/${i.id}/reaction`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({emoji:x})}),await s()}catch(v){C("Error al reaccionar",v.message,"danger")}})}),b.querySelector("#ctx-msg-reply")?.addEventListener("click",()=>{Ie(),d(i)}),b.querySelector("#ctx-msg-copy")?.addEventListener("click",async()=>{Ie();let y=String(i.body||"").trim();if(!y){C("Sin texto","Este mensaje no contiene texto para copiar.","info");return}try{await navigator.clipboard.writeText(y),C("Copiado","Texto copiado al portapapeles.","success")}catch{C("No se pudo copiar",y,"info")}}),b.querySelector("#ctx-msg-forward")?.addEventListener("click",()=>{Ie(),u(i)}),b.querySelector("#ctx-msg-pin")?.addEventListener("click",async()=>{Ie();try{await o(`/api/inbox/conversations/${a.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:r?null:i.id,body:r?"":i.body||"[Archivo adjunto]"})}),C(r?"Mensaje desfijado":"Mensaje fijado en el chat",(i.body||"").slice(0,60),"success"),await s()}catch(y){C("Error fijando mensaje",y.message,"danger")}}),b.querySelector("#ctx-msg-select")?.addEventListener("click",()=>{Ie();let y=document.querySelector(`.chat-msg-row[data-id="${i.id}"]`);if(y){y.classList.toggle("is-selected-msg");let x=document.querySelectorAll(".chat-msg-row.is-selected-msg").length;C(x>0?`${x} mensaje(s) seleccionado(s)`:"Selecci\xF3n limpiada","Haz click derecho para copiar o responder.","info")}}),b.querySelector("#ctx-msg-reminder")?.addEventListener("click",async()=>{Ie();let y=window.prompt('Recordatorio (ej. "Llamar hoy 5pm" o fecha/hora):',`Seguimiento: "${String(i.body||"").slice(0,80)}"`);if(!(!y||!y.trim()))try{await o(`/api/inbox/conversations/${a.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:`\u{1F514} Recordatorio: ${y.trim()}`})}),C("Recordatorio guardado","Disponible en la pesta\xF1a Notas del panel CRM.","success"),await s(),p("")}catch(x){C("Error guardando recordatorio",x.message,"danger")}}),b.querySelector("#ctx-msg-add-note")?.addEventListener("click",()=>{Ie();let y=String(i.body||"").trim();p(y?`Ref. mensaje: "${y.slice(0,120)}"
`:"")})}function ye(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ba(t){return typeof window.formatCurrency=="function"?window.formatCurrency(t):`S/ ${Number(t||0).toFixed(2)}`}function Pi(t){let e=t?.installationDate||t?.installedAt||t?.createdAt||t?.created_at||t?.registeredAt;if(!e)return 0;let n=new Date(e);if(Number.isNaN(n.getTime()))return 0;let a=new Date,i=(a.getFullYear()-n.getFullYear())*12+(a.getMonth()-n.getMonth());return Math.max(1,i)}function qa(t){let{conv:e,customer:n,activeTab:a,tags:i,notes:o,draftNote:s=""}=t,d=new Set(Array.isArray(e.tags)?e.tags:[]),u=i.filter(x=>x.scope==="chat"||x.scope==="both"),p=n?Pi(n):0,r=n?n.status==="suspended"?'<span class="crm-rp-badge is-danger">Suspendido</span>':n.status==="pending_installation"?'<span class="crm-rp-badge is-warn">Pendiente</span>':'<span class="crm-rp-badge is-ok">Activo</span>':'<span class="crm-rp-badge is-muted">Sin registrar</span>',g=`
    <div class="crm-rp-section">
      <div class="crm-rp-identity-card">
        <div class="crm-rp-identity-top">
          <div class="crm-rp-avatar" style="background:${ye(e.avatar_color||"#2563eb")};">
            ${ye((n?.fullName||e.contact_name||"?").slice(0,2).toUpperCase())}
          </div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong class="crm-rp-name">${ye(n?.fullName||e.contact_name)}</strong>
              ${r}
            </div>
            <div class="crm-rp-sub">
              <i class="ri-phone-line"></i> ${ye(n?.phone||e.contact_handle||"--")}
            </div>
          </div>
        </div>

        <div class="crm-rp-meta-list">
          <div class="crm-rp-meta-row">
            <i class="ri-map-pin-2-line"></i>
            <span>${ye(n?.address||"Sin direcci\xF3n registrada")}</span>
          </div>
          ${n?.identification?`<div class="crm-rp-meta-row"><i class="ri-id-card-line"></i><span>DNI/RUC: <strong>${ye(n.identification)}</strong> \xB7 ${ye(n.customerCode||"")}</span></div>`:""}
          ${n?.email?`<div class="crm-rp-meta-row"><i class="ri-mail-line"></i><span>${ye(n.email)}</span></div>`:""}
          ${e.assigned_to_name?`<div class="crm-rp-meta-row"><i class="ri-user-star-line"></i><span>Agente: <strong>${ye(e.assigned_to_name)}</strong></span></div>`:""}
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
              ${ye(n?.serviceName||n?.planName||"Sin plan")}
            </strong>
          </div>
          ${n?.servicePrice?`<span class="crm-rp-plan-price">${Ba(n.servicePrice)}/mes</span>`:""}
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
  `,b=`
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
  `,y=`
    <div class="crm-rp-section">
      <div class="crm-rp-block">
        <div class="crm-rp-block-head">
          <span><i class="ri-price-tag-3-line"></i> Etiquetas del chat</span>
          <span class="crm-rp-count-pill">${d.size}</span>
        </div>
        <div class="crm-rp-tags-wrap">
          ${u.length>0?u.map(x=>{let v=d.has(x.name);return`
                      <button
                        type="button"
                        class="crm-rp-tag-chip js-crm-rp-toggle-tag ${v?"is-active":""}"
                        data-tag="${ye(x.name)}"
                        style="--tag-c:${ye(x.color||"#3b82f6")};"
                      >
                        <span class="crm-rp-tag-dot"></span>
                        <span>${ye(x.name)}</span>
                        ${v?'<i class="ri-check-line"></i>':'<i class="ri-add-line"></i>'}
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
          >${ye(s)}</textarea>
          <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
            <i class="ri-add-line"></i> Guardar nota
          </button>
        </form>

        <div class="crm-rp-list" style="margin-top:8px;">
          ${o.length>0?o.map(x=>`
                <div class="crm-rp-note-card">
                  <div class="crm-rp-note-text">${ye(x.content)}</div>
                  <div class="crm-rp-note-foot">
                    <span>${ye(x.author_name||"Agente")} \xB7 ${x.created_at?new Date(x.created_at).toLocaleDateString("es-PE",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}</span>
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
        ${a==="profile"?g:a==="tickets"?b:y}
      </div>
    </aside>
  `}function Ha(t){let{conv:e,customer:n,apiFetch:a,refreshInbox:i,onSwitchTab:o,onClose:s}=t,d=document.getElementById("crm-right-panel");if(!d)return;d.querySelector("#btn-close-side-drawer")?.addEventListener("click",s),d.querySelectorAll(".js-crm-rp-tab").forEach(p=>{p.addEventListener("click",()=>{let r=p.dataset.tab||"profile";o(r)})}),d.querySelectorAll(".js-crm-rp-toggle-tag").forEach(p=>{p.addEventListener("click",async()=>{let r=p.dataset.tag||"";if(!r)return;let g=new Set(Array.isArray(e.tags)?e.tags:[]);g.has(r)?g.delete(r):g.add(r);try{await a(`/api/inbox/conversations/${e.id}/tags`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({tags:Array.from(g)})}),await i()}catch(b){C("Error actualizando etiquetas",b.message,"danger")}})}),d.querySelector("#crm-rp-note-form")?.addEventListener("submit",async p=>{p.preventDefault();let r=d.querySelector("#crm-rp-note-input"),g=String(r?.value||"").trim();if(g)try{await a(`/api/inbox/conversations/${e.id}/notes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:g})}),r&&(r.value=""),C("Nota guardada","Se a\xF1adi\xF3 al historial del chat.","success"),await i()}catch(b){C("Error guardando nota",b.message,"danger")}}),d.querySelectorAll(".js-crm-rp-del-note").forEach(p=>{p.addEventListener("click",async()=>{let r=Number(p.dataset.noteId);if(r)try{await a(`/api/inbox/notes/${r}`,{method:"DELETE"}),await i()}catch(g){C("Error eliminando nota",g.message,"danger")}})}),(async()=>{let p=document.getElementById("crm-rp-invoices-list"),r=document.getElementById("crm-rp-invoices-count"),g=document.getElementById("crm-rp-tickets-list"),b=document.getElementById("crm-rp-tickets-count"),y=document.getElementById("crm-rp-kpi-tickets");if(p)if(!n?.id)p.innerHTML='<div class="crm-rp-empty">Registra al cliente para ver su historial de recibos.</div>',r&&(r.textContent="0");else try{let x=await a(`/api/invoices?customerId=${encodeURIComponent(String(n.id))}`),v=Array.isArray(x?.data)?x.data:[];r&&(r.textContent=String(v.length)),v.length===0?p.innerHTML='<div class="crm-rp-empty">Sin recibos mensuales registrados.</div>':p.innerHTML=v.slice(0,12).map(I=>{let q=String(I.status||"pending").toLowerCase(),c=q==="paid"?"is-ok":q==="overdue"?"is-danger":"is-warn",M=q==="paid"?"Pagado":q==="overdue"?"Vencido":"Pendiente";return`
                  <div class="crm-rp-row-card">
                    <div style="min-width:0;flex:1;">
                      <strong class="crm-rp-row-title">${ye(I.period||I.invoiceNumber||`Recibo #${I.id}`)}</strong>
                      <div class="crm-rp-row-sub">${ye(I.invoiceNumber||"")}${I.dueDate?` \xB7 Vence ${ye(String(I.dueDate).slice(0,10))}`:""}</div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div class="crm-rp-row-amount">${Ba(I.amount??I.total??0)}</div>
                      <span class="crm-rp-badge ${c}">${M}</span>
                    </div>
                  </div>
                `}).join("")}catch{p.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los recibos.</div>'}try{let[x,v]=await Promise.all([a("/api/bot/tickets").catch(()=>({tickets:[]})),n?.id?a(`/api/operations/orders?search=${encodeURIComponent(n.fullName||"")}`).catch(()=>({data:[]})):Promise.resolve({data:[]})]),q=(Array.isArray(x?.tickets)?x.tickets:[]).filter(S=>Number(S.conversation_id)===Number(e.id)||n?.id&&Number(S.customer_id)===Number(n.id)),c=Array.isArray(v?.data)?v.data:[],M=n?.id?c.filter(S=>Number(S.customerId)===Number(n.id)||n.fullName&&String(S.customerName||"").toLowerCase()===String(n.fullName).toLowerCase()):[],T=[...q.map(S=>({code:`TKT-${S.id}`,subject:S.subject||S.category||"Ticket de soporte",detail:S.description||"",status:String(S.status||"open"),priority:String(S.priority||"normal"),date:S.created_at||""})),...M.map(S=>({code:S.orderCode||`ORD-${S.id}`,subject:S.title||S.type||"Orden t\xE9cnica",detail:S.notes||S.address||"",status:String(S.status||"pending"),priority:String(S.priority||"normal"),date:S.createdAt||""}))],_=T.filter(S=>!["closed","resolved","completed","cancelled","rejected"].includes(S.status.toLowerCase())).length;y&&(y.textContent=T.length>0?`${T.length} (${_} ab.)`:"0"),b&&(b.textContent=String(T.length)),g&&(T.length===0?g.innerHTML='<div class="crm-rp-empty">No hay tickets de soporte registrados para este cliente.</div>':g.innerHTML=T.map(S=>{let B=S.status.toLowerCase(),V=["closed","resolved","completed"].includes(B)?"is-ok":B==="urgent"||S.priority==="high"?"is-danger":"is-warn";return`
                <div class="crm-rp-row-card" style="flex-direction:column;align-items:stretch;gap:4px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <strong class="crm-rp-row-title">${ye(S.code)} \xB7 ${ye(S.subject)}</strong>
                    <span class="crm-rp-badge ${V}">${ye(S.status)}</span>
                  </div>
                  ${S.detail?`<div class="crm-rp-row-sub" style="white-space:normal;">${ye(S.detail.slice(0,120))}</div>`:""}
                  <div class="crm-rp-row-sub">${S.date?new Date(S.date).toLocaleDateString("es-PE",{day:"2-digit",month:"short",year:"numeric"}):""}</div>
                </div>
              `}).join(""))}catch{y&&(y.textContent="0"),g&&(g.innerHTML='<div class="crm-rp-empty">No se pudieron cargar los tickets.</div>')}})()}var Ze=new Map,dt=[],Tn=0;async function Da(t=!1){let e=Date.now();if(!t&&dt.length>0&&e-Tn<3e4)return dt;let n=window.currentCustomers;if(!t&&Array.isArray(n)&&n.length>0)return dt=n,Tn=e,dt;try{let i=await(await fetch("/api/customers")).json();i?.success&&Array.isArray(i.data)&&(dt=i.data,Tn=e)}catch{}return dt}function Jt(t){let e=String(t||"").replace(/\D/g,"");return e.length<7?"":e.slice(-9)}function Kt(t){if(!t)return null;let e=window.currentCustomers,n=Array.isArray(e)&&e.length>0?e:dt;if(!n||n.length===0)return Da(!1).catch(()=>{}),null;let a=[Jt(t.contact_phone),Jt(t.external_contact_id),Jt(t.contact_name)].filter(Boolean);if(a.length>0){let o=n.find(s=>{let d=Jt(s.phone);return d&&a.includes(d)});if(o)return o}let i=String(t.contact_name||"").trim().toLowerCase();if(i.length>=5){let o=n.find(s=>String(s.fullName||"").trim().toLowerCase()===i);if(o)return o}return null}function $n(t){let e=t==="bot",n=document.getElementById("btn-toggle-conv-bot-mode"),a=document.getElementById("conv-bot-mode-label"),i=n?n.dataset.canCreate!=="0":!0;n&&a&&(n.dataset.mode=t,n.classList.toggle("active",e),a.textContent=t==="human"?"Humano":t==="paused"?"Pausado":"Bot");let o=document.getElementById("chat-composer-form"),s=document.getElementById("chat-composer-input"),d=document.getElementById("btn-toggle-emoji-picker"),u=document.getElementById("btn-attach-media-file"),p=document.getElementById("btn-open-quick-replies-inline"),r=document.getElementById("btn-chat-action");o&&o.classList.toggle("is-bot-locked",e);let g=e||!i;s&&(s.disabled=g,s.placeholder=e?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje..."),d&&d.setAttribute("aria-disabled",g?"true":"false"),u&&u.setAttribute("aria-disabled",g?"true":"false"),p&&p.setAttribute("aria-disabled",g?"true":"false"),r&&(r.disabled=g)}function R(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function $t(t,e){let n=t||"read";return n==="queued"?`
      <span class="msg-checks check-queued" title="Enviando\u2026 se reintentar\xE1 autom\xE1ticamente al reconectar" role="img" aria-label="Enviando">
        ${f("clock",13)}
      </span>
    `:n==="failed"?`
      <span class="msg-checks check-failed" role="img" aria-label="No se pudo enviar" title="No se pudo enviar a WhatsApp">
        ${f("alertTriangle",13)}
      </span>
      <button type="button" class="msg-retry-btn js-retry-send" data-id="${e??""}" aria-label="Reintentar env\xEDo">
        ${f("refresh",11)}<span>Reintentar</span>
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
  `}function jn(t){return`
    <div class="wa-media-failed-box" role="group" aria-label="Multimedia no disponible">
      <span class="wa-media-failed-icon" aria-hidden="true">${f("image",20)}</span>
      <span class="wa-media-failed-text">No se pudo descargar</span>
      ${t?`<button type="button" class="wa-media-retry-btn js-retry-media">${f("refresh",12)}<span>Reintentar</span></button>`:""}
    </div>
  `}function pt(t){if(!t)return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(n=>String(n).trim()).filter(Boolean):[]}catch{return[]}}function Ri(t,e){return e.find(a=>a.name.toLowerCase()===t.toLowerCase())?.color||"#6366f1"}function St(t,e,n="",a=""){let i=Ri(t,e);return`<span class="tag-pill-minimal ${n}" style="--tag-color:${i};" ${a}><span class="tag-dot"></span><span>${t}</span></span>`}function Xt(t){return new Promise((e,n)=>{let a=new FileReader;a.onload=()=>e(String(a.result)),a.onerror=()=>n(new Error("No se pudo leer el archivo seleccionado")),a.readAsDataURL(t)})}function Pa(t){let e=(t||"").toLowerCase();return e.startsWith("image/")?"image":e.startsWith("video/")?"video":e.startsWith("audio/")?"audio":"document"}function _n(t){switch(t){case"image":return"image";case"video":return"video";case"audio":return"music";case"document":return"fileText";default:return"messageSquare"}}function Lt(t){switch(t){case"image":return"Foto";case"video":return"Video";case"audio":return"Audio";case"document":return"Documento";default:return"Texto"}}function Oi(t){switch(t){case"whatsapp":return"whatsapp";case"facebook":return"facebook";case"instagram":return"instagram";case"tiktok":return"tiktok"}}function zi(t){switch(t){case"whatsapp":return"WhatsApp";case"facebook":return"Facebook";case"instagram":return"Instagram";case"tiktok":return"TikTok"}}function Fa(t){let e=t.totalMessages||0,n=e>0?Math.min(99,Math.round(t.processedMessages/e*100)):25,a=typeof t.pct=="number"&&t.pct>0?t.pct:n,i="Sincronizando mensajes",o="Descargando conversaciones y mensajes en tiempo real...";t.channel==="whatsapp"?(i="Sincronizando chats de WhatsApp",o=e>0?`${t.processedMessages.toLocaleString("es-PE")} de ${e.toLocaleString("es-PE")} mensajes \xB7 ${t.chats.toLocaleString("es-PE")} chats`:"Conectando con WhatsApp y recibiendo chats..."):t.channel==="instagram"?(i="Sincronizando Instagram Direct",o="Descargando conversaciones y respuestas de Instagram..."):t.channel==="facebook"?(i="Sincronizando Facebook Messenger",o="Descargando conversaciones de la Fan Page comercial..."):t.channel==="all"&&(i="Sincronizando todas las redes",o="Descargando mensajes de WhatsApp, Instagram y Facebook...");let s=t.title||i,d=t.detail||o;return{pct:a,detail:d,title:s}}function Ni(t){if(!t||!t.active)return"";let{pct:e,detail:n,title:a}=Fa(t);return`
    <div class="wa-sync-banner" id="wa-sync-banner" role="status" aria-live="polite">
      <span class="wa-sync-spinner" aria-hidden="true"></span>
      <div class="wa-sync-text">
        <strong id="wa-sync-title">${a}</strong>
        <span id="wa-sync-detail">${n}</span>
      </div>
      <div class="wa-sync-bar"><i id="wa-sync-bar-fill" style="width:${e}%"></i></div>
    </div>
  `}var jt=new Map;function Ua(t){if(!t)return[];let e=/(https?:\/\/[^\s<>"']+)|(www\.[^\s<>"']+)/gi;return(t.match(e)||[]).map(a=>a.startsWith("http")?a:`https://${a}`)}function Sn(t){return t?R(t).replace(/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=>`<a href="${n.startsWith("http")?n:`https://${n}`}" target="_blank" rel="noopener noreferrer" class="chat-inline-link" onclick="event.stopPropagation();">${n}</a>`):""}function Ln(t){let e=Ua(t);if(e.length===0)return"";let n=e[0],a=n;try{a=new URL(n).hostname.replace(/^www\./,"")}catch{}let i=`https://www.google.com/s2/favicons?domain=${encodeURIComponent(a)}&sz=128`,o=jt.get(n);if(o){let s=o.title||a,d=o.description||"",u=o.image||"";return`
      <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card" onclick="event.stopPropagation();">
        ${u?`<div class="wa-link-preview-img-box"><img src="${u}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${i}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${i}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${R(s)}</strong>
          ${d?`<p class="wa-link-preview-desc">${R(d)}</p>`:""}
          <span class="wa-link-preview-domain">${f("link",11)} ${R(o.domain||a)}</span>
        </div>
      </a>
    `}return`
    <a href="${n}" target="_blank" rel="noopener noreferrer" class="wa-link-preview-card js-link-preview-target" data-url="${n}" onclick="event.stopPropagation();">
      <div class="wa-link-preview-info">
        <strong class="wa-link-preview-title">${R(a)}</strong>
        <span class="wa-link-preview-domain">${f("link",11)} ${R(a)}</span>
      </div>
    </a>
  `}async function Di(){document.querySelectorAll(".js-link-preview-target:not([data-hydrated])").forEach(async e=>{e.setAttribute("data-hydrated","true");let n=e.getAttribute("data-url");if(n)try{let a=jt.get(n);if(a||(a=await fetch(`/api/link-preview?url=${encodeURIComponent(n)}`).then(p=>p.json()),a&&!a.error&&jt.set(n,a)),!a||a.error)return;let i=a.domain||"";try{i||(i=new URL(n).hostname.replace(/^www\./,""))}catch{}let o=a.title||i,s=a.description||"",d=a.image||"",u=a.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(i)}&sz=128`;e.innerHTML=`
        ${d?`<div class="wa-link-preview-img-box"><img src="${d}" alt="" class="wa-link-preview-img" loading="lazy" onerror="this.src='${u}'; this.className='wa-link-preview-fallback-favicon';" /></div>`:`<div class="wa-link-preview-img-box" style="background:rgba(0,0,0,0.04);display:flex;align-items:center;justify-content:center;height:60px;"><img src="${u}" alt="" class="wa-link-preview-fallback-favicon" style="width:32px;height:32px;" /></div>`}
        <div class="wa-link-preview-info">
          <strong class="wa-link-preview-title">${R(o)}</strong>
          ${s?`<p class="wa-link-preview-desc">${R(s)}</p>`:""}
          <span class="wa-link-preview-domain">${f("link",11)} ${R(a.domain||i)}</span>
        </div>
      `}catch{}})}function Fi(t){switch(t){case"wa-qr":return"WhatsApp";case"wa-api":return"WhatsApp API";case"wa-chatbot":return"Chatbot IA";case"wa-broadcast":return"Masivo API";case"tiktok":return"TikTok";case"octuvia":return"Octuvia API";default:return"Meta Inbox"}}function Ui(t){let e=t.media_type||"none",n=t.media_url||"";if(e==="none"||!n)return"";let a=t.media_filename||"archivo_adjunto";return e==="image"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="image" data-media-url="${n}" data-media-title="${R(a)}" style="cursor:pointer;">
        <img src="${n}" alt="${R(a)}" loading="lazy" />
      </div>
    `:e==="video"?`
      <div class="chat-media-attachment js-open-media-lightbox" data-media-type="video" data-media-url="${n}" data-media-title="${R(a)}" style="cursor:pointer;position:relative;border-radius:10px;overflow:hidden;background:#000;">
        <video src="${n}" preload="metadata" style="max-height:240px;width:100%;object-fit:cover;pointer-events:none;"></video>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.65);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.4);">
            ${f("play",20)}
          </span>
        </div>
      </div>
    `:e==="audio"?`
      <div class="chat-media-attachment wa-audio-bubble" data-audio-src="${n}">
        <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
          ${f("play",16)}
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
              <span class="wa-audio-mic-indicator" title="Nota de voz">${f("mic",12)}</span>
            </div>
          </div>
        </div>
        <audio class="wa-audio-native-tag" src="${n}" preload="metadata"></audio>
      </div>
    `:`
    <div class="chat-media-attachment">
      <div class="chat-media-doc-card js-open-media-lightbox" data-media-type="document" data-media-url="${n}" data-media-title="${R(a)}" style="cursor:pointer;display:flex;align-items:center;gap:0.6rem;">
        ${f("fileText",20)}
        <div style="overflow:hidden;flex:1;">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${R(a)}</strong>
          <span style="font-size:0.7rem;opacity:0.8;">Clic para visualizar o descargar</span>
        </div>
        <a href="${n}" download="${R(a)}" title="Descargar documento" style="color:inherit;padding:0.25rem;display:inline-flex;" onclick="event.stopPropagation();">
          ${f("download",15)}
        </a>
      </div>
    </div>
  `}function Wa(t,e,n){let a=t.connections||{},i=Array.isArray(a.octuvia_accounts_json)?a.octuvia_accounts_json:[],o=i.filter(c=>c&&c.platform==="whatsapp"),s=c=>{if(!c)return"";let M=i.find(S=>S.id===c);if(!M)return"";let T=String(M.display_name||M.name||"").trim(),_=String(M.phone_number||"").trim();return T||(_?`\xB7\xB7\xB7${_.slice(-4)}`:c.slice(0,8))},d=t.conversations.filter(c=>{if(t.channelFilter!=="all"&&c.channel!==t.channelFilter||t.accountFilter&&(c.octuvia_account_id||"")!==t.accountFilter)return!1;if(t.tagFilter&&t.tagFilter!=="all"){let M=pt(c.tags_json),T=c.tag&&c.tag.toLowerCase()===t.tagFilter.toLowerCase();if(!M.some(_=>_.toLowerCase()===t.tagFilter.toLowerCase())&&!T)return!1}if(t.searchQuery.trim()){let M=t.searchQuery.toLowerCase(),T=pt(c.tags_json).join(" ").toLowerCase();return c.contact_name.toLowerCase().includes(M)||c.contact_handle.toLowerCase().includes(M)||c.last_message_text.toLowerCase().includes(M)||T.includes(M)}return!0}),u=t.selectedConversationId!==null&&d.find(c=>c.id===t.selectedConversationId)||null,p=u?t.messages.filter(c=>c.conversation_id===u.id):[],r=u?t.notes.filter(c=>c.conversation_id===u.id):[],g=u?pt(u.tags_json):[],b=u?.assigned_user_id&&t.users.find(c=>c.id===u.assigned_user_id)||null,y=d.map(c=>{let M=u?.id===c.id,T=on(c.contact_name,"WA"),_=pt(c.tags_json),S=_.slice(0,2),B=Math.max(0,_.length-2),Q=c.assigned_user_id?t.users.find(ie=>ie.id===c.assigned_user_id):null,V=o.length>1&&c.channel==="whatsapp"&&c.octuvia_account_id?s(c.octuvia_account_id):"";return`
        <button type="button" class="conv-item ${M?"active":""} js-select-conv" data-conv-id="${c.id}">
          <div class="conv-avatar" style="background:${c.avatar_color};">
            <span>${T||"WA"}</span>
            <span class="conv-channel-badge ch-${c.channel}" title="${zi(c.channel)}">
              ${nn(c.channel,11)}
            </span>
          </div>
          <div style="flex:1;overflow:hidden;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:inline-flex;align-items:center;gap:0.35rem;">
                <span>${c.contact_name}</span>
                ${V?`<span class="conv-line-badge" title="L\xEDnea: ${R(V)}">${R(V)}</span>`:""}
              </strong>
              <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">${c.last_message_time}</span>
            </div>
            <p style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.12rem;">
              ${c.last_message_text}
            </p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;margin-top:0.32rem;">
              <div class="conv-tags-inline">
                ${S.length>0?S.map(ie=>St(ie,t.tags)).join(""):`<span style="font-size:0.67rem;color:var(--text-muted);">${c.contact_handle}</span>`}
                ${B>0?`<span class="tag-pill-minimal" style="--tag-color:var(--text-muted);">+${B}</span>`:""}
                ${Q?`<span style="font-size:0.65rem;color:var(--text-muted);" title="Asignado a ${Q.full_name}">\u2022 ${Q.full_name.split(" ")[0]}</span>`:""}
              </div>
              ${c.unread_count>0?`<span style="background:var(--btn-bg);color:var(--btn-text);font-size:0.66rem;font-weight:700;padding:0.06rem 0.42rem;border-radius:99px;flex:none;">
                      ${c.unread_count}
                    </span>`:""}
            </div>
          </div>
        </button>
      `}).join(""),x=(c,M)=>{let T=c.sender_type==="contact",_=c.sender_type==="chatbot"||c.sender_type==="bot",S=M===p.length-1,B=c.media_type==="audio",Q=c.media_type==="sticker"||!!c.media_url?.includes("sticker"),V=c.media_type==="image"&&!Q,ie=c.media_type==="video",$e=!!(c.reply_to_body||c.reply_to_media_url),le=c.reply_to_media_type==="image"||!!c.reply_to_media_url,ve=$e?`
          <div class="chat-quoted-box js-jump-to-reply" data-target-id="${c.reply_to_id||""}" title="Clic para ir al mensaje citado">
            <div class="chat-quoted-inner">
              <div class="chat-quoted-sender">${R(c.reply_to_sender||"Mensaje")}</div>
              <div class="chat-quoted-body">
                ${le?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${f("image",12)} Foto</span> `:""}
                ${R(c.reply_to_body||(le?"Foto":""))}
              </div>
            </div>
            ${c.reply_to_media_url&&le?`
              <div class="chat-quoted-thumb-box">
                <img src="${c.reply_to_media_url}" class="chat-quoted-thumb" alt="" />
              </div>
            `:""}
          </div>
        `:"",_e=c.id===t.lastSentMessageId?"chat-msg-highlight-pulse":"",w=!!c.is_forwarded?`<div class="chat-msg-forwarded-label">${f("cornerUpRight",11)} <span>Reenviado</span></div>`:"",We=Array.isArray(c.reactions_json)?c.reactions_json:[],be=`
        ${We.length>0?`<div class="msg-reactions" aria-label="Reacciones">${Object.entries(We.reduce((te,se)=>(te[se.emoji]=(te[se.emoji]||0)+1,te),{})).map(([te,se])=>`<span class="msg-reaction-chip">${R(te)}${se>1?`<small>${se}</small>`:""}</span>`).join("")}</div>`:""}
        <div class="chat-msg-actions-group">
          <button
            type="button"
            class="chat-msg-action-btn js-react-msg"
            data-id="${c.id}"
            title="Reaccionar"
            aria-label="Reaccionar con emoji"
          >
            ${f("smile",13)}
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
            ${f("cornerUpLeft",13)}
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
            ${f("cornerUpRight",13)}
          </button>
        </div>
      `;if(B){let te=c.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-audio-msg-row ${_e}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="[Nota de voz]" data-media-type="audio" data-media-url="${te}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${f("cornerUpLeft",16)}</div>
            <div class="wa-standalone-audio-card wa-audio-bubble ${S?"latest-target":""} ${T?"incoming":"outgoing"}" data-audio-src="${te}">
              ${w}
              ${ve}
              <div class="wa-standalone-audio-main">
                <button type="button" class="wa-audio-play-btn js-wa-audio-toggle" aria-label="Reproducir nota de voz">
                  ${f("play",16)}
                </button>
                <div class="wa-audio-content">
                  <div class="wa-audio-track-wrapper js-wa-audio-track">
                    <div class="wa-audio-waveform-bars">
                      ${[40,65,30,85,55,95,45,75,60,90,35,70,80,50,65,85,45,95,70,40].map(se=>`<span class="wa-wave-bar" style="height:${se}%;"></span>`).join("")}
                    </div>
                    <div class="wa-audio-scrubber-track">
                      <div class="wa-audio-scrubber-fill js-wa-audio-fill" style="width: 0%;"></div>
                    </div>
                  </div>
                  <div class="wa-audio-meta-row">
                    <span class="wa-audio-time-label js-wa-audio-time">0:00</span>
                    <div class="wa-audio-sub-meta">
                      <button type="button" class="wa-audio-speed-btn js-wa-audio-speed" title="Velocidad (1x, 1.5x, 2x)">1x</button>
                      <span class="wa-audio-mic-indicator" title="Nota de voz">${f("mic",12)}</span>
                      <span class="wa-audio-time-stamp">${c.time_label}</span>
                      ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                      ${T?"":$t(c.delivery_status,c.id)}
                    </div>
                  </div>
                </div>
              </div>
              ${be}
            </div>
          </div>
        `}if(Q){let te=c.media_url||"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-sticker-msg-row ${_e}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="[Sticker]" data-media-type="sticker" data-media-url="${te}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${f("cornerUpLeft",16)}</div>
            <div class="wa-standalone-sticker-card ${S?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ve}
              <div class="wa-sticker-media-wrapper ${te?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${te}" data-media-title="Sticker de ${R(c.sender_name)}">
                ${te?`<img src="${te}" class="wa-sticker-img" alt="Sticker" loading="lazy" />`:jn(!1)}
              </div>
              <div class="wa-sticker-meta-row">
                <span class="wa-sticker-time-badge">
                  <span>${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":$t(c.delivery_status,c.id)}
                </span>
              </div>
              ${be}
            </div>
          </div>
        `}if(V){let te=c.media_url||"",se=c.body&&!c.body.startsWith("[Foto")&&c.body!=="[Foto enviada]"&&c.body!=="null"?c.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-image-msg-row ${_e}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(se||"Foto")}" data-media-type="image" data-media-url="${te}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${f("cornerUpLeft",16)}</div>
            <div class="wa-standalone-image-card ${S?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ve}
              <div class="wa-image-media-wrapper ${te?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="image" data-media-url="${te}" data-media-title="${R(c.media_filename||"Foto de WhatsApp")}">
                ${te?`<img src="${te}" alt="${R(c.media_filename||"Foto")}" class="wa-standalone-image-el" loading="lazy" />`:jn(!1)}
                <div class="wa-image-gradient-overlay">
                  <span class="wa-image-time-stamp">${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":$t(c.delivery_status,c.id)}
                </div>
              </div>
              ${se?`<div class="wa-image-caption-text">${Sn(se)}</div>`:""}
              ${se?Ln(se):""}
              ${be}
            </div>
          </div>
        `}if(ie){let te=c.media_url||"",se=c.body&&!c.body.startsWith("[Video")&&c.body!=="[Video enviado]"&&c.body!=="null"?c.body:"";return`
          <div class="chat-msg-row ${T?"incoming":"outgoing"} chat-video-msg-row ${_e}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(se||"Video")}" data-media-type="video" data-media-url="${te}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
            <div class="chat-swipe-indicator-reply">${f("cornerUpLeft",16)}</div>
            <div class="wa-standalone-video-card ${S?"latest-target":""} ${T?"incoming":"outgoing"}">
              ${w}
              ${ve}
              <div class="wa-video-media-wrapper ${te?"js-open-media-lightbox":"wa-media-failed"}" data-media-type="video" data-media-url="${te}" data-media-title="${R(c.media_filename||"Video de WhatsApp")}">
                <video src="${te}" preload="metadata" playsinline class="wa-standalone-video-el" style="max-height:260px;width:100%;object-fit:cover;border-radius:10px;background:#000;display:block;"></video>
                <div class="wa-video-play-overlay">
                  <span class="wa-video-center-btn" title="Reproducir en Visor Moderno">
                    ${f("play",26)}
                  </span>
                </div>
                <div class="wa-video-gradient-overlay">
                  <span class="wa-video-time-stamp">${c.time_label}</span>
                  ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
                  ${T?"":$t(c.delivery_status,c.id)}
                </div>
              </div>
              ${se?`<div class="wa-video-caption-text">${Sn(se)}</div>`:""}
              ${se?Ln(se):""}
              ${be}
            </div>
          </div>
        `}let ke=c.body&&c.body!=="[Audio enviado]"?c.body:"",He=ke?Ln(ke):"",Ce=M>0?p[M-1]:null,we=!!Ce&&Ce.sender_type===c.sender_type&&Ce.sender_name===c.sender_name,Ne=!T&&!_&&c.sender_type!=="broadcast"&&/whatsapp web|servidor interno/i.test(c.sender_name||"")?"T\xFA":c.sender_name;return`
        <div class="chat-msg-row ${T?"incoming":"outgoing"} ${_?"is-chatbot":""} ${we?"is-grouped":""} ${_e}" data-id="${c.id}" data-sender="${R(c.sender_name)}" data-body="${R(ke)}" data-media-type="${c.media_type||"none"}" data-media-url="${c.media_url||""}" data-is-incoming="${T}" data-is-deleted="${!!c.is_deleted}" data-is-edited="${!!c.is_edited}">
          <div class="chat-swipe-indicator-reply">${f("cornerUpLeft",16)}</div>
          <div class="chat-msg-bubble ${S?"latest-target":""}">
            ${w}
            ${!we||_||c.sender_type==="broadcast"?`<div class="chat-msg-meta-top">
                    <strong class="chat-msg-sender-name">
                      ${_?f("bot",12):c.sender_type==="broadcast"?f("megaphone",12):""}
                      <span>${R(Ne)}</span>
                    </strong>
                    <span class="chat-msg-via-label">${Fi(c.delivery_via)}</span>
                  </div>`:""}
            ${ve}
            ${Ui(c)}
            ${c.is_deleted?'<div style="font-style:italic;opacity:0.72;display:flex;align-items:center;gap:0.35rem;">Este mensaje fue eliminado</div>':ke?`<div class="chat-msg-text">${Sn(ke)}</div>`:""}
            ${c.is_deleted?"":He}
            <div class="chat-msg-footer-row">
              <span class="chat-msg-time">${c.time_label}</span>
              ${c.is_edited?'<span class="chat-msg-edited-badge">editado</span>':""}
              ${T?"":$t(c.delivery_status,c.id)}
            </div>
            ${be}
          </div>
        </div>
      `},v="",I=p.map((c,M)=>{let T="",_=c.created_at?new Date(c.created_at):null;if(_&&!Number.isNaN(_.getTime())){let S=Yn(_);S!==v&&(v=S,T=`<div class="chat-date-separator" role="separator"><span>${Xn(_)}</span></div>`)}return T+x(c,M)}).join(""),q=typeof Notification<"u"&&Notification.permission==="default"&&!sessionStorage.getItem("nexus_dismiss_notif_banner");return`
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
            ${f("sliders",14)}
            <span>Opciones</span>
            ${f("chevronDown",11)}
          </button>
          <div class="inbox-pc-dropdown-menu" id="inbox-pc-dropdown-menu" style="display:none;">
            <button type="button" class="inbox-dropdown-item js-opt-new-contact">
              ${f("plus",14)}
              <span>A\xF1adir contacto / Iniciar chat</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-all">
              ${f("refresh",14)}
              <span>Sincronizar Todas las Redes</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-wa">
              ${f("whatsapp",14)}
              <span>Sincronizar WhatsApp</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-ig">
              ${f("instagram",14)}
              <span>Sincronizar Instagram Direct</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-sync-fb">
              ${f("facebook",14)}
              <span>Sincronizar Facebook</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-quick-replies">
              ${f("zap",14)}
              <span>Respuestas R\xE1pidas (/)</span>
            </button>
            <button type="button" class="inbox-dropdown-item js-opt-tags">
              ${f("tag",14)}
              <span>Etiquetas</span>
            </button>
            <div class="inbox-dropdown-divider"></div>
            <button type="button" class="inbox-dropdown-item js-opt-broadcast" style="color:var(--btn-bg);">
              ${f("megaphone",14)}
              <strong>Mensaje Masivo</strong>
            </button>
          </div>
        </div>
      </header>

      ${q?`
        <div class="inbox-notification-permission-banner" id="inbox-notification-banner">
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="inbox-notif-bell-icon">${f("bell",16)}</span>
            <div style="font-size:0.8rem;line-height:1.3;">
              <strong>Activa las notificaciones en tiempo real</strong>
              <span style="opacity:0.85;display:block;">Recibe alertas sonoras y emergentes en tu navegador o celular APK cuando lleguen nuevos mensajes.</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-request-notif-permission">Activar</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dismiss-notif-banner" title="Ocultar">${f("close",13)}</button>
          </div>
        </div>
      `:""}

      ${Ni(t.waSync)}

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
              ${[{id:"all",label:"Todos los canales"},{id:"whatsapp",label:"WhatsApp"},{id:"facebook",label:"Facebook Messenger"},{id:"instagram",label:"Instagram DM"},{id:"tiktok",label:"TikTok Direct"}].map(c=>`
                  <button
                    type="button"
                    class="channel-filter-pill ${t.channelFilter===c.id?"active":""} js-filter-channel"
                    data-channel="${c.id}"
                    title="${c.label}"
                    aria-label="${c.label}"
                  >
                    ${nn(c.id,18)}
                  </button>
                `).join("")}
            </div>

            ${o.length>1&&(t.channelFilter==="whatsapp"||t.channelFilter==="all")?`<div class="wa-lines-subfilter-row" role="tablist" aria-label="Filtrar por l\xEDnea de WhatsApp">
                    <button type="button" class="wa-line-chip ${t.accountFilter?"":"active"} js-filter-account" data-account-id="">
                      Todas (${o.length})
                    </button>
                    ${o.map(c=>{let M=s(c.id);return`<button type="button" class="wa-line-chip ${t.accountFilter===c.id?"active":""} js-filter-account" data-account-id="${R(c.id)}">
                          <span class="wa-line-chip-dot"></span>
                          <span>${R(M)}</span>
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
              ${t.tags.map(c=>St(c.name,t.tags,`interactive ${t.tagFilter.toLowerCase()===c.name.toLowerCase()?"active-filter":""} js-filter-tag`,`data-tag="${c.name}" role="button" tabindex="0"`)).join("")}
            </div>
          </div>

          <div class="inbox-conversations-list">
            ${y||(t.channelFilter==="facebook"?a.fb_connected?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle fb">${f("facebook",30)}</span>
                      <strong>Sin chats descargados</strong>
                      <p>P\xE1gina "${a.fb_page_name||"Facebook"}" vinculada. Haz clic en sincronizar para descargar las conversaciones activas.</p>
                      <button type="button" class="btn btn-primary btn-sm js-opt-sync-fb" style="margin-top:0.35rem;">
                        ${f("refresh",14)} <span>Sincronizar Facebook</span>
                      </button>
                    </div>
                  `:`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle fb">${f("facebook",30)}</span>
                        <strong>Facebook no conectado</strong>
                        <p>Para recibir y responder mensajes de tu Fan Page comercial, con\xE9ctala en la pesta\xF1a de Conexiones.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${f("settings",14)} <span>Configurar Facebook</span>
                        </button>
                      </div>
                    `:t.channelFilter==="instagram"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle ig">${f("instagram",30)}</span>
                      <strong>${a.ig_connected?"Sin mensajes de Instagram":"Instagram sin activar"}</strong>
                      <p>${a.ig_connected?"No hay mensajes directos nuevos registrados a\xFAn.":"Conecta tu cuenta profesional de Instagram en Configuraci\xF3n para atender DMs e historias."}</p>
                      ${a.ig_connected?`<button type="button" class="btn btn-primary btn-sm js-opt-sync-ig" style="margin-top:0.35rem;">
                              ${f("refresh",14)} <span>Sincronizar Instagram</span>
                            </button>`:`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${f("settings",14)} <span>Configurar Instagram</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="tiktok"?`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle tt">${f("tiktok",30)}</span>
                      <strong>${a.tt_connected?"Sin mensajes de TikTok":"TikTok Business sin activar"}</strong>
                      <p>${a.tt_connected?"No hay mensajes o leads nuevos registrados a\xFAn.":"Conecta tu perfil comercial de TikTok en Configuraci\xF3n para atender mensajes y leads."}</p>
                      ${a.tt_connected?"":`<button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                              ${f("settings",14)} <span>Configurar TikTok</span>
                            </button>`}
                    </div>
                  `:t.channelFilter==="whatsapp"?a.wa_qr_status!=="connected"?`
                      <div class="inbox-empty-channel-box">
                        <span class="empty-icon-circle wa">${f("whatsapp",30)}</span>
                        <strong>WhatsApp no vinculado</strong>
                        <p>Escanea el c\xF3digo QR en Conexiones para vincular tu WhatsApp Normal o Business.</p>
                        <button type="button" class="btn btn-primary btn-sm js-goto-connections" style="margin-top:0.35rem;">
                          ${f("settings",14)} <span>Vincular WhatsApp</span>
                        </button>
                      </div>
                    `:`
                    <div class="inbox-empty-channel-box">
                      <span class="empty-icon-circle wa">${f("whatsapp",30)}</span>
                      <strong>WhatsApp Vinculado y Activo</strong>
                      <p>N\xFAmero vinculado: ${a.wa_qr_phone||"WhatsApp"}. Los mensajes entrantes o salientes se mostrar\xE1n aqu\xED en vivo.</p>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
                        <button type="button" class="btn btn-secondary btn-sm js-opt-sync-wa">
                          ${f("refresh",14)} <span>Sincronizar</span>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                          ${f("plus",14)} <span>Iniciar Chat</span>
                        </button>
                      </div>
                    </div>
                  `:`
                  <div class="inbox-empty-sidebar" style="padding:2.5rem 1.25rem;text-align:center;color:var(--text-muted);font-size:0.84rem;display:flex;flex-direction:column;align-items:center;gap:0.75rem;">
                    <span style="opacity:0.55;color:var(--widget-accent);">${f("messageSquare",34)}</span>
                    <strong style="color:var(--text-primary);font-size:0.95rem;">Bandeja vac\xEDa</strong>
                    <span style="line-height:1.45;max-width:240px;">No hay conversaciones activas en este filtro.</span>
                    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.35rem;">
                      <button type="button" class="btn btn-primary btn-sm js-opt-new-contact">
                        ${f("plus",14)} <span>Iniciar Chat</span>
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm js-opt-sync-all">
                        ${f("refresh",14)} <span>Sincronizar</span>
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
                  ${f("arrowLeft",18)}
                </button>
                <div class="conv-avatar" style="background:${u.avatar_color};width:36px;height:36px;font-size:0.82rem;">
                  <span>${on(u.contact_name,"WA")}</span>
                  <span class="conv-channel-badge ch-${u.channel}">
                    ${f(Oi(u.channel),10)}
                  </span>
                </div>
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <strong style="font-size:0.92rem;">${u.contact_name}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">(${u.contact_handle})</span>
                    ${b?`<span class="tag-pill-minimal" style="--tag-color:#10b981;" title="Agente responsable asignado">
                            <span class="tag-dot"></span>
                            <span>Agente: ${b.full_name.split(" ")[0]}</span>
                          </span>`:""}
                  </div>
                  <div style="display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">
                    ${g.length>0?g.map(c=>St(c,t.tags)).join(""):'<span style="font-size:0.71rem;color:var(--text-muted);">Sin etiquetas asignadas</span>'}
                  </div>
                </div>
              </div>

              <div class="chat-contact-actions">
                <button
                  type="button"
                  class="chat-header-action-btn chat-bot-pill ${(Ze.get(u.id)||"bot")==="bot"?"is-bot-on":""}"
                  id="btn-toggle-conv-bot-mode"
                  data-conv-id="${u.id}"
                  data-can-create="${n?"1":"0"}"
                  data-mode="${Ze.get(u.id)||"bot"}"
                  title="Cambiar modo Bot / Humano en esta conversaci\xF3n"
                >
                  <span class="chat-mode-dot" aria-hidden="true"></span>
                  ${f("bot",15)}
                  <span class="chat-btn-label-desktop" id="conv-bot-mode-label">${Ze.get(u.id)==="human"?"Humano":Ze.get(u.id)==="paused"?"Pausado":"Bot"}</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.messageSearch?.open?"active":""}"
                  id="btn-toggle-chat-search"
                  title="Buscar en la conversaci\xF3n"
                  aria-label="Buscar en la conversaci\xF3n"
                  aria-expanded="${t.messageSearch?.open?"true":"false"}"
                >
                  ${f("search",15)}
                  <span class="chat-btn-label-desktop">Buscar</span>
                </button>
                <button
                  type="button"
                  class="chat-header-action-btn ${t.sideDrawerTab==="customer"?"active":""}"
                  id="btn-toggle-side-drawer-customer"
                  title="Informaci\xF3n del Cliente"
                  aria-label="Informaci\xF3n del cliente"
                >
                  ${f("user",15)}
                  <span class="chat-btn-label-desktop">${(()=>{let c=Kt(u);return c?`Cliente (${c.customerCode||"REG"})`:"Cliente"})()}</span>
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
                      ${f("tag",15)}
                      <span>Etiquetas</span>
                      <span class="chat-more-meta">${g.length}</span>
                    </button>
                    <button type="button" class="chat-more-item ${t.sideDrawerTab==="notes"?"active":""}" id="btn-toggle-side-drawer-notes" role="menuitem">
                      ${f("stickyNote",15)}
                      <span>Notas aparte</span>
                      <span class="chat-more-meta">${r.length}</span>
                    </button>
                    <div class="chat-more-divider"></div>
                    <button type="button" class="chat-more-item" id="btn-open-bot-studio" role="menuitem">
                      ${f("sparkles",15)}
                      <span>Bot y base de conocimiento</span>
                    </button>
                    <button type="button" class="chat-more-item" id="btn-open-octuvia-hub-header" role="menuitem">
                      ${f("globe",15)}
                      <span>Hub Octuvia (comentarios, leads)</span>
                    </button>
                    <div class="chat-more-divider"></div>
                    <button
                      type="button"
                      class="chat-more-item ${u.conversation_status==="closed"?"active":""}"
                      id="btn-toggle-conv-status"
                      data-status="${u.conversation_status==="closed"?"closed":"open"}"
                      role="menuitem"
                    >
                      ${f(u.conversation_status==="closed"?"refresh":"checkCircle",15)}
                      <span>${u.conversation_status==="closed"?"Reabrir conversaci\xF3n":"Cerrar conversaci\xF3n"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Banner resumen de Cliente Registrado (si coincide por tel\xE9fono/correo) -->
            ${(()=>{let c=Kt(u);if(!c)return"";let M=c.status==="suspended",T=Number(c.balance||0),_=S=>typeof window.formatCurrency=="function"?window.formatCurrency(S):`S/ ${Number(S||0).toFixed(2)}`;return`
                <div style="padding:0.45rem 0.9rem;border-bottom:1px solid var(--border-color);background:var(--bg-secondary);display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;font-size:0.74rem;">
                  <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;min-width:0;">
                    <span style="padding:0.12rem 0.45rem;border-radius:999px;font-weight:700;font-size:0.68rem;background:${M?"rgba(239,68,68,0.14)":"rgba(16,185,129,0.14)"};color:${M?"#ef4444":"#10b981"};">
                      ${M?"Suspendido":c.status==="pending_installation"?"Pendiente":"Cliente Activo"}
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
                    ${f("uploadCloud",42)}
                    <h4>Suelte aqu\xED sus archivos</h4>
                    <p>Arrastre im\xE1genes, notas de audio, videos o documentos para enviar a este chat</p>
                  </div>
                </div>

                ${t.messageSearch?.open?`<div class="chat-search-bar" role="search">
                        <label for="chat-search-input" class="visually-hidden-label">Buscar en la conversaci\xF3n</label>
                        ${f("search",14)}
                        <input type="search" id="chat-search-input" class="chat-search-input" placeholder="Buscar en los mensajes cargados\u2026" value="${R(t.messageSearch.query||"")}" autocomplete="off" />
                        <span class="chat-search-count" id="chat-search-count" aria-live="polite"></span>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-prev" aria-label="Resultado anterior">${f("chevronUp",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-next" aria-label="Resultado siguiente">${f("chevronDown",15)}</button>
                        <button type="button" class="chat-search-nav" id="btn-chat-search-close" aria-label="Cerrar b\xFAsqueda">${f("close",15)}</button>
                      </div>`:""}
                <div class="chat-messages-scroller" id="chat-messages-scroller">
                  ${p.length>=(t.messageLimit||250)?`<div class="chat-load-older-row"><button type="button" class="chat-load-older-btn js-load-older">${f("clock",13)}<span>Cargar mensajes anteriores</span></button></div>`:""}
                  ${I}
                </div>

                <!-- Contenedor del Compositor y Popover Flotante Slash (/) -->
                <div class="chat-composer-area">
                  <button type="button" class="chat-jump-bottom" id="chat-jump-bottom" style="display:none;" aria-label="Ir al \xFAltimo mensaje">
                    ${f("chevronDown",16)}
                    <span class="chat-jump-bottom-count" style="display:none;"></span>
                  </button>
                  <!-- Men\xFA flotante de Respuestas R\xE1pidas al escribir / -->
                  <div class="slash-command-popover" id="slash-command-popover" style="display:none;">
                    <div class="slash-command-header">
                      <span><strong>Respuestas Autom\xE1ticas / R\xE1pidas</strong> \u2014 Clic o Enter para usar</span>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-popover-manage-qr" style="padding:0.15rem 0.5rem;font-size:0.7rem;">
                        ${f("plus",11)}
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
                          ${f("cornerUpLeft",13)}
                          <span>Respondiendo a <strong>${R(t.replyingTo.sender)}</strong></span>
                        </div>
                        <div class="chat-reply-preview-text">
                          ${t.replyingTo.media_type==="image"||t.replyingTo.media_url&&!t.replyingTo.body?`<span style="display:inline-flex;align-items:center;gap:0.25rem;font-weight:600;">${f("image",12)} Foto:</span> `:""}${R(t.replyingTo.body||(t.replyingTo.media_type==="image"?"Foto":""))}
                        </div>
                      </div>
                      <button type="button" class="chat-reply-cancel-btn js-cancel-reply" title="Cancelar respuesta">
                        ${f("close",15)}
                      </button>
                    </div>
                  `:""}

                  ${t.pendingAttachment?`
                    <div class="composer-media-preview-bar">
                      ${t.pendingAttachment.media_type==="audio"?`<audio class="composer-attach-audio" controls preload="metadata" src="${t.pendingAttachment.media_url}"></audio>`:t.pendingAttachment.media_type==="video"?`<video class="composer-attach-thumb" muted playsinline preload="metadata" src="${t.pendingAttachment.media_url}"></video>`:t.pendingAttachment.media_type==="image"||t.pendingAttachment.media_type==="sticker"?`<img class="composer-attach-thumb" alt="" src="${t.pendingAttachment.media_url}" />`:""}
                      <div style="display:flex;align-items:center;gap:0.5rem;overflow:hidden;">
                        <span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                          ${f(_n(t.pendingAttachment.media_type),12)}
                          <span>${Lt(t.pendingAttachment.media_type)} listo para enviar</span>
                        </span>
                        <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                          ${t.pendingAttachment.media_filename}
                        </strong>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-pending-media" style="padding:0.15rem 0.45rem;">
                        ${f("close",13)}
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

                  ${(()=>{let M=(u?Ze.get(u.id)||"bot":"human")==="bot",T=!n||M?"disabled":"",_=!n||M?'aria-disabled="true"':'aria-disabled="false"',S=M?"Bot activo \u2014 cambia a Humano para escribir...":"Mensaje...";return`
                  <form id="chat-composer-form" class="chat-composer-form ${M?"is-bot-locked":""}">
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
                        placeholder="${S}"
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
                        ${f("send",18)}
                      </span>
                      <span class="chat-action-icon-mic" style="display:${t.pendingAttachment?"none":"inline-flex"};">
                        ${f("mic",19)}
                      </span>
                    </button>
                  </form>`})()}
                </div>
              </div>

              ${(()=>{let c=typeof window<"u"&&window.innerWidth>1100;if(!(t.sideDrawerTab!=="none"||c&&!t.crmPanelClosedByUser))return"";let T=t.crmRightTab||(t.sideDrawerTab==="notes"||t.sideDrawerTab==="tags"?"notes":"profile"),_=Kt(u),S=t.notes.filter(B=>B.conversation_id===u.id);return qa({conv:u,customer:_,activeTab:T,tags:t.tags,notes:S,draftNote:t.crmNoteDraft||""})})()}
            </div>
          `:`
              <div class="inbox-welcome-screen inbox-welcome-v2">
                <div class="welcome-v2-emblem">
                  ${t.channelFilter==="facebook"?f("facebook",26):t.channelFilter==="instagram"?f("instagram",26):t.channelFilter==="tiktok"?f("tiktok",26):t.channelFilter==="whatsapp"?f("whatsapp",26):f("messageSquare",26)}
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
                    ${f("plus",15)}
                    <span>Nuevo mensaje</span>
                  </button>
                  ${t.channelFilter==="instagram"?`<button type="button" class="btn btn-secondary js-opt-sync-ig">${f("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="facebook"?`<button type="button" class="btn btn-secondary js-opt-sync-fb">${f("refresh",14)}<span>Sincronizar</span></button>`:t.channelFilter==="whatsapp"?`<button type="button" class="btn btn-secondary js-opt-sync-wa">${f("refresh",14)}<span>Sincronizar</span></button>`:`<button type="button" class="btn btn-secondary js-opt-sync-all">${f("refresh",14)}<span>Sincronizar canales</span></button>`}
                </div>

                <p class="welcome-v2-footnote">
                  ${f("lock",12)}
                  <span>Conexi\xF3n cifrada y trazabilidad oficial por canal</span>
                </p>
              </div>
            `}
        </section>
      </div>

      <!-- Bot\xF3n Flotante para M\xF3vil (FAB de Opciones de Bandeja) -->
      <button type="button" class="inbox-mobile-fab" id="btn-inbox-mobile-fab" aria-label="Opciones de Bandeja" title="Opciones de Bandeja">
        ${f("sliders",22)}
      </button>

      <!-- Bottom Sheet de Opciones para M\xF3vil -->
      <div class="inbox-mobile-sheet-overlay" id="inbox-mobile-sheet-overlay" style="display:none;">
        <div class="inbox-mobile-sheet">
          <div class="inbox-mobile-sheet-handle"></div>
          <div class="inbox-mobile-sheet-title">
            <strong style="font-size:0.95rem;">Opciones de Bandeja</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-close-mobile-sheet" style="padding:0.2rem 0.45rem;">
              ${f("close",14)}
            </button>
          </div>
          <div class="inbox-mobile-sheet-items">
            <button type="button" class="inbox-sheet-btn js-opt-new-contact">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${f("plus",18)}</span>
              <div style="text-align:left;">
                <strong>A\xF1adir contacto / Iniciar chat</strong>
                <p>Comenzar conversaci\xF3n con un nuevo n\xFAmero o cliente</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-all">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${f("refresh",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Todas las Redes</strong>
                <p>Descargar chats de WhatsApp, Instagram y Facebook</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-wa">
              <span class="inbox-sheet-icon" style="background:rgba(59,130,246,0.15);color:#3b82f6;">${f("whatsapp",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar WhatsApp</strong>
                <p>Descargar \xFAltimos chats de WhatsApp Normal y Business</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-ig">
              <span class="inbox-sheet-icon" style="background:rgba(225,48,108,0.15);color:#e1306c;">${f("instagram",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Instagram Direct</strong>
                <p>Descargar DMs de tu cuenta comercial @romaagenciape</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-sync-fb">
              <span class="inbox-sheet-icon" style="background:rgba(37,99,235,0.15);color:#2563eb;">${f("facebook",18)}</span>
              <div style="text-align:left;">
                <strong>Sincronizar Facebook</strong>
                <p>Descargar chats de tu Fan Page comercial</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-quick-replies">
              <span class="inbox-sheet-icon" style="background:rgba(245,158,11,0.15);color:#f59e0b;">${f("zap",18)}</span>
              <div style="text-align:left;">
                <strong>Respuestas R\xE1pidas (/)</strong>
                <p>Crear, editar o usar plantillas con multimedia</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-tags">
              <span class="inbox-sheet-icon" style="background:rgba(16,185,129,0.15);color:#10b981;">${f("tag",18)}</span>
              <div style="text-align:left;">
                <strong>Gestor de Etiquetas</strong>
                <p>Organizar chats de clientes y agentes</p>
              </div>
            </button>
            <button type="button" class="inbox-sheet-btn js-opt-broadcast">
              <span class="inbox-sheet-icon" style="background:rgba(99,102,241,0.15);color:#6366f1;">${f("megaphone",18)}</span>
              <div style="text-align:left;">
                <strong>Mensaje Masivo</strong>
                <p>Difusi\xF3n a listas de contactos y etiquetas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function Ye(t){let{sub:e,apiFetch:n,refreshInbox:a,editingItem:i,onSelect:o}=t,s=document.getElementById("global-form-dialog");if(!s)return;let d=i?.media_url||"",u=i?.media_filename||"",p=i?.media_mimetype||"";(()=>{let g=s.querySelector("#qr-media-type")?.value||i?.media_type||"none";s.innerHTML=`
      <div class="crm-form-modal-surface" style="max-width:740px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
              ${f("zap",18)}
              <span>Respuestas Autom\xE1ticas / R\xE1pidas con Comando <code>/</code></span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Cree respuestas con texto, audio, video, documento o foto. Al escribir <code>/</code> en el chat podr\xE1 enviarlas directo al WhatsApp del cliente.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-qr-manager">
            ${f("close",16)}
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
                <option value="none" ${g==="none"?"selected":""}>Solo Texto</option>
                <option value="image" ${g==="image"?"selected":""}>Foto / Imagen</option>
                <option value="video" ${g==="video"?"selected":""}>Video (MP4)</option>
                <option value="audio" ${g==="audio"?"selected":""}>Audio / Nota de Voz</option>
                <option value="document" ${g==="document"?"selected":""}>Documento (PDF / Office)</option>
              </select>
            </div>
          </div>

          <div class="form-group" id="qr-media-upload-row" style="display:${g==="none"?"none":"flex"};flex-direction:column;gap:0.45rem;">
            <label class="form-label" for="qr-media-file">Subir archivo de ${Lt(g)} (se enviar\xE1 por WhatsApp)</label>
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
              ${f("save",14)}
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
                            ${f(_n(v.media_type),11)}
                            <span>${Lt(v.media_type)}: ${v.media_filename||"Adjunto"}</span>
                          </span>`:""}
                  </div>
                  <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${v.body}
                  </p>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex:none;">
                  ${o?`
                    <button type="button" class="btn btn-primary btn-sm js-modal-use-qr" data-id="${v.id}" style="padding:0.25rem 0.65rem;" title="Insertar esta respuesta en el chat activo">
                      ${f("send",12)}
                      <span>Usar</span>
                    </button>
                  `:""}
                  <button type="button" class="btn btn-secondary btn-sm js-modal-edit-qr" data-id="${v.id}">
                    ${f("edit",13)}
                  </button>
                  <button type="button" class="btn btn-danger btn-sm js-modal-delete-qr" data-id="${v.id}" data-shortcut="${v.shortcut}">
                    ${f("trash",13)}
                  </button>
                </div>
              </div>
            `).join("")}
        </div>
      </div>
    `,s.querySelectorAll(".js-modal-use-qr").forEach(v=>{v.addEventListener("click",()=>{let I=Number(v.getAttribute("data-id")),q=e.quickReplies.find(c=>c.id===I);q&&o&&(o(q),s.close())})}),s.querySelector("#close-qr-manager")?.addEventListener("click",()=>s.close()),s.querySelector("#btn-cancel-edit-qr")?.addEventListener("click",()=>{Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:o})});let b=s.querySelector("#qr-media-type"),y=s.querySelector("#qr-media-upload-row");b?.addEventListener("change",()=>{y&&(y.style.display=b.value==="none"?"none":"flex")});let x=s.querySelector("#qr-media-file");x?.addEventListener("change",async()=>{let v=x.files?.[0];if(!v)return;d=await Xt(v),u=v.name,p=v.type||"application/octet-stream";let I=s.querySelector("#qr-media-status-badge");I&&(I.innerHTML=`<span class="tag-dot"></span><span>Cargado: ${u}</span>`)}),s.querySelector("#quick-reply-crud-form")?.addEventListener("submit",async v=>{v.preventDefault();let I=s.querySelector("#qr-shortcut").value.trim(),q=s.querySelector("#qr-title").value.trim(),c=s.querySelector("#qr-body").value.trim(),M=s.querySelector("#qr-media-type").value;if(M!=="none"&&!d){C("Suba un archivo multimedia",`Seleccione un archivo de ${Lt(M)} o cambie el tipo a "Solo Texto".`,"warning");return}try{let T={shortcut:I,title:q,body:c,media_type:M,media_url:M==="none"?"":d,media_filename:M==="none"?"":u,media_mimetype:M==="none"?"":p};i?(await n(`/api/inbox/quick-replies/${i.id}`,{method:"PUT",body:JSON.stringify(T)}),C("Respuesta actualizada",`El comando /${I} fue actualizado.`,"success")):(await n("/api/inbox/quick-replies",{method:"POST",body:JSON.stringify(T)}),C("Respuesta creada",`El comando /${I} ya est\xE1 disponible con /.`,"success")),await a(),Ye({sub:e,apiFetch:n,refreshInbox:a})}catch(T){C("Error guardando respuesta",T.message,"danger")}}),s.querySelectorAll(".js-modal-edit-qr").forEach(v=>{v.addEventListener("click",()=>{let I=Number(v.getAttribute("data-id")),q=e.quickReplies.find(c=>c.id===I);q&&Ye({sub:e,apiFetch:n,refreshInbox:a,editingItem:q})})}),s.querySelectorAll(".js-modal-delete-qr").forEach(v=>{v.addEventListener("click",async()=>{let I=Number(v.getAttribute("data-id")),q=v.getAttribute("data-shortcut")||"";try{await n(`/api/inbox/quick-replies/${I}`,{method:"DELETE"}),C("Respuesta eliminada",`Se elimin\xF3 /${q}.`,"info"),await a(),Ye({sub:e,apiFetch:n,refreshInbox:a})}catch(c){C("Error al eliminar",c.message,"danger")}})})})(),s.open||s.showModal()}function Mt(t){let{sub:e,apiFetch:n,refreshInbox:a,editingTag:i}=t,o=document.getElementById("global-form-dialog");if(!o)return;o.innerHTML=`
    <div class="crm-form-modal-surface" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <h3 id="form-dialog-title" style="font-size:1.15rem;display:flex;align-items:center;gap:0.5rem;">
            ${f("tag",18)}
            <span>Gestor de Etiquetas Modernas Minimalistas</span>
          </h3>
          <p style="font-size:0.8rem;color:var(--text-muted);">
            Dise\xF1adas con borde sutil y punto de color para no saturar visualmente los chats ni las tablas de usuarios.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="close-tags-manager">
          ${f("close",16)}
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
          ${f("save",14)}
          <span>${i?"Actualizar":"Crear Etiqueta"}</span>
        </button>
      </form>

      <div style="display:flex;flex-direction:column;gap:0.45rem;max-height:280px;overflow-y:auto;">
        ${e.tags.map(u=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.7rem;background:var(--page-bg);border:1px solid var(--widget-border);">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                ${St(u.name,e.tags)}
                <span style="font-size:0.72rem;color:var(--text-muted);">
                  ${u.scope==="chat"?"Chats":u.scope==="user"?"Usuarios":"Chats y Usuarios"}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;">
                <button type="button" class="btn btn-secondary btn-sm js-edit-tag-item" data-id="${u.id}">
                  ${f("edit",12)}
                </button>
                <button type="button" class="btn btn-danger btn-sm js-delete-tag-item" data-id="${u.id}" data-name="${u.name}">
                  ${f("trash",12)}
                </button>
              </div>
            </div>
          `).join("")}
      </div>
    </div>
  `,o.querySelector("#close-tags-manager")?.addEventListener("click",()=>o.close());let s=o.querySelector("#tag-crud-color"),d=o.querySelector("#tag-crud-color-txt");s?.addEventListener("input",()=>{d&&(d.value=s.value)}),o.querySelector("#tag-crud-form")?.addEventListener("submit",async u=>{u.preventDefault();let p=o.querySelector("#tag-crud-name").value.trim(),r=s?.value||"#6366f1",g=o.querySelector("#tag-crud-scope").value;try{i?(await n(`/api/inbox/tags/${i.id}`,{method:"PUT",body:JSON.stringify({name:p,color:r,scope:g})}),C("Etiqueta actualizada",`Se actualiz\xF3 "${p}".`,"success")):(await n("/api/inbox/tags",{method:"POST",body:JSON.stringify({name:p,color:r,scope:g})}),C("Etiqueta creada",`La etiqueta "${p}" est\xE1 lista para usarse.`,"success")),await a(),Mt({sub:e,apiFetch:n,refreshInbox:a})}catch(b){C("Error guardando etiqueta",b.message,"danger")}}),o.querySelectorAll(".js-edit-tag-item").forEach(u=>{u.addEventListener("click",()=>{let p=Number(u.getAttribute("data-id")),r=e.tags.find(g=>g.id===p);r&&Mt({sub:e,apiFetch:n,refreshInbox:a,editingTag:r})})}),o.querySelectorAll(".js-delete-tag-item").forEach(u=>{u.addEventListener("click",async()=>{let p=Number(u.getAttribute("data-id"));try{await n(`/api/inbox/tags/${p}`,{method:"DELETE"}),await a(),Mt({sub:e,apiFetch:n,refreshInbox:a})}catch(r){C("Error al eliminar etiqueta",r.message,"danger")}})}),o.open||o.showModal()}function Va(t,e){if(!t)return'<div class="crm-widget">Cargando configuraci\xF3n de conexiones...</div>';let n=e?"":"disabled";return`
    <div style="display:flex;flex-direction:column;gap:1.5rem;">
      <!-- OCTUVIA API OMNICANAL (WHATSAPP, MESSENGER E INSTAGRAM DM) -->
      ${Dn(t,e)}

      <!-- TIKTOK BUSINESS MESSAGING (OPCIONAL) -->
      <div class="crm-widget" style="border-top:3px solid #14b8a6;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span style="width:36px;height:36px;border-radius:10px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--widget-border);">
                ${f("tiktok",18)}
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
            ${f("tiktok",14)}
            <span>${t.tt_connected?"Reconectar / Verificar TikTok":"Conectar TikTok Business"}</span>
          </button>
          ${t.tt_connected?`<button type="button" class="btn btn-outline-danger btn-sm js-disconnect-tt-conn" title="Desconectar TikTok" ${n}>
                  ${f("close",14)}
                </button>`:""}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn btn-primary crm-mobile-btn-full" id="btn-save-all-connections" ${n}>
          ${f("save",16)}
          <span>Guardar Configuraci\xF3n de Conexiones Omnicanal</span>
        </button>
      </div>
    </div>
  `}function Wi(){if(CSS.supports("scroll-initial-target","nearest")){let t=document.getElementById("chat-messages-scroller");t&&(t.scrollTop=t.scrollHeight)}else{let t=document.querySelector(".chat-msg-bubble.latest-target");t&&t.scrollIntoView({behavior:"instant",block:"end"})}}var Yt=null,Qt=null,Ct=null;function Zt(){Yt!==null&&(window.clearInterval(Yt),Yt=null),Qt!==null&&(window.clearInterval(Qt),Qt=null),Ct!==null&&(Ct.close(),Ct=null)}var ht=new Map,vt=0;function Ga(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.currentTime,a=e.createOscillator(),i=e.createGain();a.type="sine",a.frequency.setValueAtTime(880,n),i.gain.setValueAtTime(.2,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),a.connect(i),i.connect(e.destination),a.start(n),a.stop(n+.14);let o=e.createOscillator(),s=e.createGain();o.type="sine",o.frequency.setValueAtTime(1174.66,n+.1),s.gain.setValueAtTime(.25,n+.1),s.gain.exponentialRampToValueAtTime(.001,n+.35),o.connect(s),s.connect(e.destination),o.start(n+.1),o.stop(n+.35)}catch{}}function Vi(t,e){if(Ga(),typeof Notification<"u"&&Notification.permission==="granted")try{new Notification(`Mensaje de ${t}`,{body:e||"Archivo multimedia o nota de voz recibida.",icon:"/favicon.ico",badge:"/favicon.ico",tag:"crm-whatsapp-msg"})}catch{}}function Gi(t){document.getElementById("chat-media-viewer-modal")?.remove();let e=document.createElement("div");e.id="chat-media-viewer-modal",e.className="chat-media-lightbox-overlay";let n="";t.mediaType==="image"?n=`
      <img src="${t.mediaUrl}" alt="${R(t.mediaTitle)}" id="lightbox-main-img" class="lightbox-main-img" />
    `:t.mediaType==="video"?n=`
      <div class="modern-video-theater-wrapper">
        <video src="${t.mediaUrl}" autoplay playsinline class="lightbox-main-video js-theater-video" id="theater-video-element"></video>
        <div class="theater-video-controls" id="theater-video-controls">
          <button type="button" class="theater-ctrl-btn js-theater-play-pause" title="Play / Pausa (Espacio)">
            ${f("pause",18)}
          </button>
          <div class="theater-progress-wrapper js-theater-scrub" title="Avanzar / Retroceder">
            <div class="theater-progress-bar">
              <div class="theater-progress-fill js-theater-progress-fill" style="width: 0%;"></div>
            </div>
          </div>
          <span class="theater-time-display js-theater-time">0:00 / 0:00</span>
          <button type="button" class="theater-speed-btn js-theater-speed" title="Velocidad (1x, 1.25x, 1.5x, 2x)">1x</button>
          <button type="button" class="theater-ctrl-btn js-theater-mute" title="Silenciar / Activar sonido (M)">
            ${f("volume2",17)}
          </button>
          <button type="button" class="theater-ctrl-btn js-theater-fullscreen" title="Pantalla Completa (F)">
            ${f("maximize",17)}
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
            ${f("plus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-out" title="Alejar (-)">
            ${f("minus",16)}
          </button>
          <button type="button" class="lightbox-btn" id="lightbox-zoom-reset" title="Restablecer (100%)">
            1x
          </button>
        `:""}
        <a href="${t.mediaUrl}" download="${R(t.mediaTitle||"archivo")}" class="lightbox-btn" title="Descargar archivo" target="_blank" rel="noopener">
          ${f("download",16)}
        </a>
        <button type="button" class="lightbox-btn lightbox-btn-close" id="lightbox-btn-close" title="Cerrar visor (Esc)">
          ${f("close",18)}
        </button>
      </div>
    </header>
    <div class="lightbox-content-body">
      ${n}
    </div>
  `,document.body.appendChild(e);let a=()=>e.remove();if(e.querySelector("#lightbox-btn-close")?.addEventListener("click",a),e.addEventListener("click",i=>{(i.target===e||i.target.classList.contains("lightbox-content-body"))&&a()}),t.mediaType==="image"){let i=1,o=e.querySelector("#lightbox-main-img");e.querySelector("#lightbox-zoom-in")?.addEventListener("click",()=>{i=Math.min(3,i+.3),o&&(o.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-out")?.addEventListener("click",()=>{i=Math.max(.4,i-.3),o&&(o.style.transform=`scale(${i})`)}),e.querySelector("#lightbox-zoom-reset")?.addEventListener("click",()=>{i=1,o&&(o.style.transform="scale(1)")})}if(t.mediaType==="video"){let i=e.querySelector(".js-theater-video"),o=e.querySelector(".js-theater-play-pause"),s=e.querySelector(".js-theater-progress-fill"),d=e.querySelector(".js-theater-scrub"),u=e.querySelector(".js-theater-time"),p=e.querySelector(".js-theater-speed"),r=e.querySelector(".js-theater-mute"),g=e.querySelector(".js-theater-fullscreen");if(i){let b=M=>{if(isNaN(M)||!isFinite(M))return"0:00";let T=Math.floor(M/60),_=Math.floor(M%60);return`${T}:${_<10?"0":""}${_}`},y=()=>{if(u&&(u.textContent=`${b(i.currentTime)} / ${b(i.duration||0)}`),s&&i.duration){let M=Math.min(100,i.currentTime/i.duration*100);s.style.width=`${M}%`}};i.addEventListener("timeupdate",y),i.addEventListener("loadedmetadata",y);let x=()=>{i.paused?(i.play().catch(()=>{}),o&&(o.innerHTML=f("pause",18))):(i.pause(),o&&(o.innerHTML=f("play",18)))};if(o?.addEventListener("click",x),i.addEventListener("click",x),i.addEventListener("ended",()=>{o&&(o.innerHTML=f("play",18))}),d){let M=T=>{let _=d.getBoundingClientRect(),B=Math.max(0,Math.min(_.width,T.clientX-_.left))/_.width;i.duration&&(i.currentTime=B*i.duration,y())};d.addEventListener("click",M)}let v=[1,1.25,1.5,2],I=0;p?.addEventListener("click",()=>{I=(I+1)%v.length;let M=v[I];i.playbackRate=M,p&&(p.textContent=`${M}x`)}),r?.addEventListener("click",()=>{i.muted=!i.muted,r&&(r.innerHTML=i.muted?f("volumeX",17):f("volume2",17))}),g?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):e.querySelector(".modern-video-theater-wrapper")?.requestFullscreen().catch(()=>{})});let q=M=>{M.key===" "||M.code==="Space"?(M.preventDefault(),x()):M.key==="ArrowRight"?i.currentTime=Math.min(i.duration||0,i.currentTime+5):M.key==="ArrowLeft"?i.currentTime=Math.max(0,i.currentTime-5):M.key==="m"||M.key==="M"?(i.muted=!i.muted,r&&(r.innerHTML=i.muted?f("volumeX",17):f("volume2",17))):(M.key==="f"||M.key==="F")&&g?.click()};window.addEventListener("keydown",q),e.querySelector("#lightbox-btn-close")?.addEventListener("click",()=>{window.removeEventListener("keydown",q)})}}}function Ji(t,e){t.querySelectorAll(".chat-msg-row").forEach(a=>{let i=0,o=0,s=!1,d=0,u=a.querySelector(".chat-msg-bubble, .wa-standalone-audio-card, .wa-standalone-image-card, .wa-standalone-video-card");u&&(a.addEventListener("touchstart",p=>{p.touches.length===1&&(i=p.touches[0].clientX,o=p.touches[0].clientY,s=!1,d=0,u.style.transition="none")},{passive:!0}),a.addEventListener("touchmove",p=>{if(p.touches.length!==1)return;let r=p.touches[0].clientX-i,g=p.touches[0].clientY-o;if(!s&&Math.abs(r)>10&&Math.abs(r)>Math.abs(g)*1.2&&(s=!0),s){let b=Math.sign(r)*Math.min(80,Math.pow(Math.abs(r),.85)*2.2);d=r,u.style.transform=`translateX(${b}px)`,a.classList.toggle("swipe-active",Math.abs(b)>35)}},{passive:!0}),a.addEventListener("touchend",()=>{if(s&&(u.style.transition="transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)",u.style.transform="translateX(0)",a.classList.remove("swipe-active"),Math.abs(d)>55)){let p=Number(a.getAttribute("data-id")||0),r=a.getAttribute("data-sender")||"Mensaje",g=a.getAttribute("data-body")||"",b=a.getAttribute("data-media-type")||"none",y=a.getAttribute("data-media-url")||"";p&&(navigator.vibrate&&navigator.vibrate(35),e({id:p,sender:r,body:g,media_type:b,media_url:y}))}},{passive:!0}))})}function Mn(t){let{messageId:e,body:n,mediaType:a,mediaUrl:i,mediaFilename:o,sub:s,apiFetch:d,refreshInbox:u}=t;document.getElementById("crm-forward-modal-overlay")?.remove();let p=new Set,r="",g=document.createElement("div");g.id="crm-forward-modal-overlay",g.className="system-confirm-overlay";let b="";a==="image"&&i?b=`
      <img src="${i}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;flex-shrink:0;box-shadow:0 1px 4px rgba(0,0,0,0.15);" alt="" />
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${f("image",12)} Foto</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(n||"Foto de WhatsApp")}</span>
      </div>
    `:a==="video"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">
        ${f("play",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:flex;align-items:center;gap:0.3rem;color:var(--widget-accent);">${f("video",12)} Video</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(n||"Video")}</span>
      </div>
    `:a==="audio"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(16,185,129,0.15);color:#10b981;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${f("mic",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#10b981;">Nota de voz</strong>
        <span style="opacity:0.85;">Audio de WhatsApp</span>
      </div>
    `:a==="document"?b=`
      <div style="width:42px;height:42px;border-radius:6px;background:rgba(59,130,246,0.15);color:#3b82f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${f("fileText",18)}
      </div>
      <div style="flex:1;min-width:0;font-size:0.8rem;color:var(--text-primary);">
        <strong style="display:block;color:#3b82f6;">Documento</strong>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;opacity:0.85;">${R(o||"Archivo adjunto")}</span>
      </div>
    `:b=`
      <div style="flex:1;min-width:0;font-size:0.82rem;color:var(--text-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;">
        ${R(n)}
      </div>
    `,g.innerHTML=`
    <div class="forward-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.85rem 1rem;border-bottom:1px solid var(--widget-border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:var(--widget-accent);display:inline-flex;">${f("cornerUpRight",18)}</span>
          <h3 style="margin:0;font-size:1.05rem;font-weight:700;color:var(--text-primary);">Reenviar mensaje</h3>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-forward-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${f("close",15)}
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
            ${f("search",14)}
          </span>
        </div>
      </div>

      <div class="forward-modal-list" id="forward-contacts-container"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;border-top:1px solid var(--widget-border);background:var(--widget-bg);">
        <span id="forward-selected-count" style="font-size:0.78rem;color:var(--text-muted);">0 chats seleccionados</span>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-forward">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-forward" disabled style="display:inline-flex;align-items:center;gap:0.4rem;">
            ${f("cornerUpRight",14)}
            <span id="forward-confirm-text">Reenviar</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(g);let y=g.querySelector("#forward-contacts-container"),x=g.querySelector("#forward-search-input"),v=g.querySelector("#btn-confirm-forward"),I=g.querySelector("#forward-confirm-text"),q=g.querySelector("#forward-selected-count"),c=()=>{let _=r.toLowerCase().trim(),S=s.conversations.filter(B=>_?B.contact_name.toLowerCase().includes(_)||B.contact_handle.toLowerCase().includes(_):!0);if(S.length===0){y.innerHTML=`
        <div style="padding:2rem 1rem;text-align:center;color:var(--text-muted);font-size:0.85rem;">
          No se encontraron contactos para reenviar.
        </div>
      `;return}y.innerHTML=S.map(B=>{let Q=p.has(B.id),V=B.contact_name?B.contact_name.slice(0,2).toUpperCase():"WA";return`
          <div class="forward-contact-item ${Q?"is-selected":""}" data-conv-id="${B.id}">
            <input type="checkbox" class="forward-contact-checkbox" ${Q?"checked":""} tabindex="-1" />
            <div class="avatar-circle-sm" style="width:34px;height:34px;font-size:0.75rem;flex-shrink:0;">
              ${V}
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
        `}).join(""),y.querySelectorAll(".forward-contact-item").forEach(B=>{B.addEventListener("click",()=>{let Q=Number(B.getAttribute("data-conv-id"));Q&&(p.has(Q)?p.delete(Q):p.add(Q),M(),c())})})},M=()=>{let _=p.size;q.textContent=`${_} chat${_===1?"":"s"} seleccionado${_===1?"":"s"}`,_===0?(v.disabled=!0,I.textContent="Reenviar"):_===1?(v.disabled=!1,I.textContent="Reenviar a 1 chat"):(v.disabled=!1,I.textContent=`Reenviar a ${_} chats`)};x?.addEventListener("input",()=>{r=x.value,c()});let T=()=>g.remove();g.querySelector("#btn-close-forward-modal")?.addEventListener("click",T),g.querySelector("#btn-cancel-forward")?.addEventListener("click",T),g.addEventListener("click",_=>{_.target===g&&T()}),v.addEventListener("click",async()=>{if(p.size!==0){v.disabled=!0,v.innerHTML='<div class="wa-media-loading-spinner" style="width:14px;height:14px;border-width:2px;"></div> <span>Reenviando...</span>';try{await d(`/api/inbox/messages/${e}/forward`,{method:"POST",body:JSON.stringify({target_conversation_ids:Array.from(p)})}),C("Mensaje reenviado",`El mensaje fue reenviado a ${p.size} chat(s) con \xE9xito.`,"success"),T(),await u()}catch(_){C("Error al reenviar",_.message||"No se pudo reenviar el mensaje","danger"),v.disabled=!1,M()}}}),c(),setTimeout(()=>x?.focus(),80)}function Ki(t){let{sub:e,apiFetch:n,refreshInbox:a}=t;document.getElementById("inbox-new-contact-modal")?.remove();let i=Array.isArray(e.connections?.octuvia_accounts_json)?e.connections.octuvia_accounts_json.filter(r=>r&&r.platform==="whatsapp"):[],o=e.accountFilter||e.connections?.octuvia_whatsapp_account_id||i[0]?.id||"",s=document.createElement("div");s.id="inbox-new-contact-modal",s.className="system-confirm-overlay",s.innerHTML=`
    <div class="system-confirm-card" style="max-width:440px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;font-size:20px;"><i class="ri-whatsapp-line"></i></span>
          <span>Iniciar Nueva Conversaci\xF3n</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-new-contact-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${f("close",15)}
        </button>
      </div>

      <form id="form-new-contact" style="display:flex;flex-direction:column;gap:0.95rem;">
        ${i.length>0?`<div class="form-group" style="display:flex;flex-direction:column;gap:0.35rem;">
                <label class="form-label" for="new-contact-wa-account" style="font-weight:600;font-size:0.86rem;color:var(--text-primary);">Enviar desde (L\xEDnea WhatsApp)</label>
                <select id="new-contact-wa-account" class="form-control">
                  ${i.map(r=>{let g=r.display_name||r.name||r.phone_number||r.id,b=r.phone_number&&r.phone_number!==g?` (${r.phone_number})`:"";return`<option value="${R(r.id)}" ${r.id===o?"selected":""}>${R(g+b)}</option>`}).join("")}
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
            ${f("send",14)}
            <span>Comenzar Chat</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(s);let d=r=>{r.key==="Escape"&&(r.stopPropagation(),u())};window.addEventListener("keydown",d);let u=()=>{window.removeEventListener("keydown",d),s.remove()};s.querySelector("#btn-close-new-contact-modal")?.addEventListener("click",u),s.querySelector("#btn-cancel-new-contact")?.addEventListener("click",u),s.addEventListener("click",r=>{r.target===s&&u()}),s.querySelector("#form-new-contact")?.addEventListener("submit",async r=>{r.preventDefault();let g=s.querySelector("#new-contact-name"),b=s.querySelector("#new-contact-phone"),y=s.querySelector("#btn-submit-new-contact"),x=g.value.trim(),v=b.value.trim(),I=s.querySelector("#new-contact-wa-account")?.value?.trim()||"";if(!(!x||!v))try{y.disabled=!0,y.textContent="Iniciando chat...";let q=await n("/api/inbox/conversations",{method:"POST",body:JSON.stringify({contact_name:x,contact_handle:v,channel:"whatsapp",...I?{octuvia_account_id:I}:{}})});u(),e.selectedConversationId=q.id,await a(),C("Chat Abierto",`Conversaci\xF3n lista con ${x}.`,"success")}catch(q){y.disabled=!1,y.textContent="Comenzar Chat",C("Error al iniciar chat",q.message,"danger")}}),setTimeout(()=>{s.querySelector("#new-contact-name")?.focus()},50)}var U=window.__nexusGlobalAudio=window.__nexusGlobalAudio||{audio:new Audio,currentSrc:null,currentMessageId:null,conversationId:null,senderName:"",playbackRate:1};function wt(t){if(isNaN(t)||!isFinite(t))return"0:00";let e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n<10?"0":""}${n}`}function Ja(){if(window.__nexusGlobalAudioInitialized)return;window.__nexusGlobalAudioInitialized=!0;let t=()=>{let n=U.audio,a=!n.paused&&!n.ended,i=n.duration||0,o=n.currentTime||0,s=i>0?o/i*100:0;if(U.currentMessageId){let u=document.querySelector(`.chat-msg-row[data-id="${U.currentMessageId}"] .wa-audio-bubble`);if(u){let p=u.querySelector(".js-wa-audio-toggle"),r=u.querySelector(".js-wa-audio-fill"),g=u.querySelector(".js-wa-audio-time"),b=u.querySelector(".js-wa-audio-speed");p&&(p.innerHTML=a?f("pause",16):f("play",16)),r&&(r.style.width=`${s}%`),g&&(g.textContent=a||o>0?wt(o):wt(i)),b&&(b.textContent=`${U.playbackRate}x`),a?u.classList.add("playing"):u.classList.remove("playing")}}let d=document.getElementById("nexus-floating-audio-bar");if(d){let p=window.__nexusCurrentSubState?.selectedConversationId!==U.conversationId,r=U.currentMessageId?!!document.querySelector(`.chat-msg-row[data-id="${U.currentMessageId}"]`):!1;if(!!U.currentSrc&&(p||!r)){d.style.display="flex";let b=d.querySelector(".js-floating-audio-toggle"),y=d.querySelector(".js-floating-audio-sender"),x=d.querySelector(".js-floating-audio-fill"),v=d.querySelector(".js-floating-audio-time"),I=d.querySelector(".js-floating-audio-speed");b&&(b.innerHTML=a?f("pause",18):f("play",18)),y&&(y.innerHTML=`${f("mic",13)} <span>${R(U.senderName||"Nota de voz")}</span>`),x&&(x.style.width=`${s}%`),v&&(v.textContent=`${wt(o)} / ${wt(i)}`),I&&(I.textContent=`${U.playbackRate}x`)}else d.style.display="none"}},e=U.audio;e.addEventListener("timeupdate",t),e.addEventListener("play",t),e.addEventListener("pause",t),e.addEventListener("ended",()=>{t();let n=document.getElementById("nexus-floating-audio-bar");n&&(n.style.display="none"),U.currentSrc=null,U.currentMessageId=null}),e.addEventListener("loadedmetadata",t)}function Xi(t){window.__nexusCurrentSubState=t.sub,window.__nexusCurrentRerender=t.rerender,Ja();let e=document.getElementById("nexus-floating-audio-bar");e||(e=document.createElement("div"),e.id="nexus-floating-audio-bar",e.className="nexus-floating-audio-bar",e.style.display="none",e.innerHTML=`
      <button type="button" class="nexus-floating-audio-play-btn js-floating-audio-toggle" title="Reproducir / Pausar">
        ${f("play",18)}
      </button>
      <div class="nexus-floating-audio-info">
        <div class="nexus-floating-audio-sender js-floating-audio-sender" style="cursor:pointer;" title="Haga clic para ir a esta conversaci\xF3n">
          ${f("mic",13)} <span>Nota de voz</span>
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
        ${f("close",16)}
      </button>
    `,document.body.appendChild(e),e.querySelector(".js-floating-audio-toggle")?.addEventListener("click",n=>{n.stopPropagation();let a=U.audio;a.paused?a.play().catch(()=>{}):a.pause()}),e.querySelector(".js-floating-audio-track")?.addEventListener("click",n=>{n.stopPropagation();let a=e?.querySelector(".js-floating-audio-track");if(!a)return;let i=a.getBoundingClientRect(),o=n.clientX-i.left,s=Math.max(0,Math.min(1,o/i.width));U.audio.duration&&(U.audio.currentTime=s*U.audio.duration)}),e.querySelector(".js-floating-audio-speed")?.addEventListener("click",n=>{n.stopPropagation(),U.playbackRate===1?U.playbackRate=1.5:U.playbackRate===1.5?U.playbackRate=2:U.playbackRate=1,U.audio.playbackRate=U.playbackRate;let a=e?.querySelector(".js-floating-audio-speed");a&&(a.textContent=`${U.playbackRate}x`)}),e.querySelector(".js-floating-audio-close")?.addEventListener("click",n=>{n.stopPropagation(),U.audio.pause(),U.currentSrc=null,U.currentMessageId=null,e&&(e.style.display="none")}),e.querySelector(".js-floating-audio-sender")?.addEventListener("click",n=>{n.stopPropagation();let a=window.__nexusCurrentSubState,i=window.__nexusCurrentRerender;U.conversationId&&a&&i&&a.selectedConversationId!==U.conversationId&&(a.selectedConversationId=U.conversationId,i())}))}function Yi(t=document,e){Ja(),t.querySelectorAll(".wa-audio-bubble").forEach(a=>{let i=a.closest(".chat-msg-row"),o=i?Number(i.getAttribute("data-id")):0,s=i?.getAttribute("data-sender")||"Nota de voz",d=a.getAttribute("data-audio-src")||i?.getAttribute("data-media-url")||"",u=a.querySelector(".js-wa-audio-toggle"),p=a.querySelector(".js-wa-audio-fill"),r=a.querySelector(".js-wa-audio-track"),g=a.querySelector(".js-wa-audio-time"),b=a.querySelector(".js-wa-audio-speed");if(!(!u||!d)){if(U.currentMessageId===o&&U.currentSrc===d){let y=U.audio,x=!y.paused&&!y.ended;u.innerHTML=x?f("pause",16):f("play",16),x&&a.classList.add("playing");let v=y.duration||0,I=y.currentTime||0,q=v>0?I/v*100:0;p&&(p.style.width=`${q}%`),g&&(g.textContent=x||I>0?wt(I):wt(v)),b&&(b.textContent=`${U.playbackRate}x`)}u.addEventListener("click",y=>{y.stopPropagation();let x=U.audio;U.currentSrc===d?x.paused?x.play().catch(()=>{}):x.pause():(x.pause(),U.currentSrc=d,U.currentMessageId=o,U.conversationId=e?.selectedConversationId||null,U.senderName=s,x.src=d,x.playbackRate=U.playbackRate,x.play().catch(()=>{}))}),r?.addEventListener("click",y=>{y.stopPropagation();let x=U.audio;U.currentSrc!==d&&(x.pause(),U.currentSrc=d,U.currentMessageId=o,U.conversationId=e?.selectedConversationId||null,U.senderName=s,x.src=d,x.playbackRate=U.playbackRate);let v=r.getBoundingClientRect(),I=y.clientX-v.left,q=Math.max(0,Math.min(1,I/v.width));x.duration&&(x.currentTime=q*x.duration),x.paused&&x.play().catch(()=>{})}),b?.addEventListener("click",y=>{y.stopPropagation(),U.playbackRate===1?U.playbackRate=1.5:U.playbackRate===1.5?U.playbackRate=2:U.playbackRate=1,U.audio.playbackRate=U.playbackRate,b.textContent=`${U.playbackRate}x`})}})}function Qi(t){let{messageId:e,currentBody:n,apiFetch:a,refreshInbox:i}=t;document.getElementById("inbox-edit-msg-modal")?.remove();let o=document.createElement("div");o.id="inbox-edit-msg-modal",o.className="system-confirm-overlay",o.innerHTML=`
    <div class="system-confirm-card" style="max-width:480px;text-align:left;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:700;display:flex;align-items:center;gap:0.5rem;color:var(--text-primary);">
          <span style="color:#10b981;display:inline-flex;">${f("edit",18)}</span>
          <span>Editar Mensaje</span>
        </h3>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-close-edit-modal" style="padding:0.25rem 0.5rem;" title="Cerrar">
          ${f("close",15)}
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
            ${f("check",14)}
            <span>Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(o);let s=o.querySelector("#edit-message-text");setTimeout(()=>{s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))},60);let d=()=>o.remove();o.querySelector("#btn-close-edit-modal")?.addEventListener("click",d),o.querySelector("#btn-cancel-edit")?.addEventListener("click",d),o.addEventListener("click",p=>{p.target===o&&d()}),o.querySelector("#form-edit-message")?.addEventListener("submit",async p=>{p.preventDefault();let r=s.value.trim();if(!r)return;let g=o.querySelector("#btn-submit-edit");g.disabled=!0,g.textContent="Guardando...";try{await a(`/api/inbox/messages/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:r})}),d(),await i(),C("Mensaje editado","El mensaje fue actualizado correctamente.","success")}catch(b){g.disabled=!1,g.textContent="Guardar Cambios",C("Error al editar",b.message||"No se pudo editar el mensaje","danger")}})}function Zi(t){document.getElementById("upload-progress-toast")?.remove();let e=document.createElement("div");return e.id="upload-progress-toast",e.className="upload-progress-toast",e.setAttribute("role","status"),e.innerHTML=`
    <div class="upload-progress-title"><span>Enviando ${R(t)}</span><strong id="upload-progress-pct">0%</strong></div>
    <div class="upload-progress-track"><div class="upload-progress-fill" id="upload-progress-fill" style="width:0%"></div></div>
  `,document.body.appendChild(e),{update:n=>{let a=Math.max(0,Math.min(100,Math.round(n))),i=document.getElementById("upload-progress-fill"),o=document.getElementById("upload-progress-pct");i&&(i.style.width=`${a}%`),o&&(o.textContent=`${a}%`)},done:()=>window.setTimeout(()=>e.remove(),250)}}function es(t,e,n){return new Promise((a,i)=>{let o=new XMLHttpRequest;o.open("POST",t),o.withCredentials=!0,o.setRequestHeader("Content-Type","application/json");try{let s=localStorage.getItem("turbonetwork_session"),d=s?JSON.parse(s)?.token:"";d&&o.setRequestHeader("Authorization",`Bearer ${d}`);let u=localStorage.getItem("turbonetwork_active_tenant")||"";u&&o.setRequestHeader("x-tenant-id",u)}catch{}o.upload.onprogress=s=>{s.lengthComputable&&n(s.loaded/s.total*100)},o.onload=()=>{let s={};try{s=o.responseText?JSON.parse(o.responseText):{}}catch{s={error:o.responseText||"Error de respuesta del servidor"}}o.status>=200&&o.status<300?a(s):i(new Error(s.error||s.message||`Error HTTP ${o.status}`))},o.onerror=()=>i(new Error("Error de red al subir el archivo.")),o.send(JSON.stringify(e))})}var qe=null,Ra=!1,Oa=new WeakMap,Cn=!1,ut="",lt=null,et=0,za=null;function ts(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.value=660,a.gain.setValueAtTime(1e-4,e.currentTime),a.gain.exponentialRampToValueAtTime(.18,e.currentTime+.02),a.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.45),n.connect(a),a.connect(e.destination),n.start(),n.stop(e.currentTime+.5),n.onended=()=>{e.close()}}catch{}}function Ka(){document.getElementById("wa-conn-banner")?.remove()}function ns(t){let e=document.getElementById("wa-conn-banner");e||(e=document.createElement("div"),e.id="wa-conn-banner",e.className="wa-conn-banner",e.setAttribute("role","alert"),document.body.appendChild(e));let n=t==="awaiting_scan"||t==="disconnected";e.classList.toggle("is-danger",n),e.innerHTML=`
    <span class="wa-conn-banner-icon" aria-hidden="true">${f("alertTriangle",18)}</span>
    <div class="wa-conn-banner-text">
      <strong>${n?"WhatsApp desconectado":"Reconectando WhatsApp\u2026"}</strong>
      <span>${n?"Vuelve a escanear el c\xF3digo QR para seguir recibiendo y enviando mensajes.":"Los mensajes que env\xEDes quedar\xE1n en cola y saldr\xE1n al reconectar."}</span>
    </div>
    ${n?'<button type="button" class="wa-conn-banner-btn js-wa-banner-connect">Escanear QR</button>':""}
    <button type="button" class="wa-conn-banner-close js-wa-banner-close" aria-label="Cerrar aviso">${f("close",14)}</button>
  `}function Na(t){if(!t)return;if(t==="connected"){lt!==null&&(window.clearTimeout(lt),lt=null);let a=Cn&&ut!==""&&ut!=="connected";Cn=!0,ut=t,Ka(),a&&C("WhatsApp reconectado","La conexi\xF3n se restableci\xF3. Los mensajes en cola se est\xE1n enviando.","success");return}let e=ut==="connected"||Cn;if(ut=t,!e)return;ns(t),lt!==null&&window.clearTimeout(lt);let n=t==="awaiting_scan"||t==="disconnected";lt=window.setTimeout(()=>{if(lt=null,ut!=="connected"){ts();try{typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden&&new Notification("WhatsApp desconectado",{body:n?"Escanea el QR de nuevo para no perder mensajes de clientes.":"No se pudo reconectar. Revisa la conexi\xF3n del servidor.",icon:"/icons/icon-192.png",tag:"wa-disconnected"})}catch{}}},n?1500:8e3)}function In(){let t=document.getElementById("chat-jump-bottom"),e=document.getElementById("chat-messages-scroller");if(!t||!e)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight;n<160&&(et=0);let a=n>=260||et>0;t.style.display=a?"inline-flex":"none";let i=t.querySelector(".chat-jump-bottom-count");i&&(i.textContent=et>0?String(et):"",i.style.display=et>0?"inline-flex":"none")}function as(){Ra||(Ra=!0,document.addEventListener("click",async t=>{let e=t.target;if(!e)return;let n=e.closest(".js-retry-send");if(n&&qe){t.stopPropagation();let d=n.getAttribute("data-id");if(!d)return;n.disabled=!0;try{await qe.apiFetch(`/api/inbox/messages/${d}/retry`,{method:"POST"}),await qe.refreshInbox()}catch(u){n.disabled=!1,C("No se pudo reintentar",u.message,"danger")}return}let a=e.closest(".js-retry-media");if(a){t.stopPropagation();let d=a.closest(".wa-media-failed"),u=d?Oa.get(d):void 0;if(d&&u){let p=`r=${Date.now()}`;d.innerHTML=u.replace(/(src=")([^"]+)(")/g,(r,g,b,y)=>`${g}${b}${b.includes("?")?"&":"?"}${p}${y}`),d.classList.remove("wa-media-failed"),d.classList.add("js-open-media-lightbox")}return}if(e.closest(".js-wa-banner-connect")&&qe){t.stopPropagation(),qe.goToConnectionsTab();return}if(e.closest(".js-wa-banner-close")){Ka();return}let i=e.closest(".js-react-msg");if(i){t.stopPropagation();let d=document.getElementById("msg-reaction-popover"),u=d?.getAttribute("data-for");d?.remove();let p=i.getAttribute("data-id")||"";if(u===p)return;let r=document.createElement("div");r.id="msg-reaction-popover",r.className="msg-reaction-popover",r.setAttribute("data-for",p),r.setAttribute("role","menu"),r.innerHTML=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F622}","\u{1F64F}"].map(y=>`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="${y}" aria-label="Reaccionar con ${y}">${y}</button>`).join("")+`<button type="button" class="msg-reaction-pick js-pick-reaction" role="menuitem" data-emoji="" aria-label="Quitar reacci\xF3n">${f("close",13)}</button>`,document.body.appendChild(r);let g=i.getBoundingClientRect(),b=r.offsetWidth||260;r.style.top=`${Math.max(8,g.top-48)}px`,r.style.left=`${Math.min(window.innerWidth-b-8,Math.max(8,g.left-b/2))}px`;return}let o=e.closest(".js-pick-reaction");if(o&&qe){t.stopPropagation();let d=document.getElementById("msg-reaction-popover"),u=d?.getAttribute("data-for"),p=o.getAttribute("data-emoji")||"";if(d?.remove(),!u)return;try{await qe.apiFetch(`/api/inbox/messages/${u}/reaction`,{method:"POST",body:JSON.stringify({emoji:p})}),await qe.refreshInbox()}catch(r){C("No se pudo reaccionar",r.message,"danger")}return}document.getElementById("msg-reaction-popover")?.remove();let s=e.closest(".js-load-older");if(s&&qe){t.stopPropagation();let d=document.getElementById("chat-messages-scroller"),u=d?.scrollHeight??0,p=d?.scrollTop??0;s.disabled=!0,qe.sub.messageLimit=(qe.sub.messageLimit||250)+250;try{await qe.refreshInbox();let r=document.getElementById("chat-messages-scroller");r&&(r.scrollTop=r.scrollHeight-u+p)}catch(r){C("No se pudieron cargar mensajes anteriores",r.message,"danger")}return}if(e.closest("#chat-jump-bottom")){let d=document.getElementById("chat-messages-scroller");d&&d.scrollTo({top:d.scrollHeight,behavior:"smooth"}),et=0,In()}}),document.addEventListener("error",t=>{let e=t.target;if(!e||!(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)||!/wa-sticker-img|wa-standalone-image-el|wa-standalone-video-el/.test(e.className))return;let n=e.closest(".wa-sticker-media-wrapper, .wa-image-media-wrapper, .wa-video-media-wrapper");!n||n.classList.contains("wa-media-failed")||(Oa.set(n,n.innerHTML),n.classList.remove("js-open-media-lightbox"),n.classList.add("wa-media-failed"),n.innerHTML=jn(!0))},!0))}function Xa(t){let{sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:i,rerender:o}=t;if(qe={sub:e,apiFetch:n,refreshInbox:a,goToConnectionsTab:i},as(),e.connections?.wa_active_mode==="qr"&&e.connections?.wa_qr_status){let l=String(e.connections.wa_qr_status);l!==ut&&Na(l)}za!==e.selectedConversationId&&(et=0,za=e.selectedConversationId),document.getElementById("chat-messages-scroller")?.addEventListener("scroll",In,{passive:!0}),window.setTimeout(In,60);let d=[],u=-1,p=document.getElementById("chat-search-input"),r=document.getElementById("chat-search-count"),g=l=>{d.forEach(h=>h.classList.remove("chat-search-current"));let m=d[u];m&&(m.classList.add("chat-search-current"),l&&m.scrollIntoView({block:"center",behavior:"smooth"})),r&&(r.textContent=d.length>0?`${u+1} de ${d.length}`:p?.value.trim()?"Sin resultados":"")},b=l=>{document.querySelectorAll(".chat-search-hit").forEach(h=>h.classList.remove("chat-search-hit","chat-search-current")),d=[];let m=(e.messageSearch?.query||"").trim().toLowerCase();m&&document.querySelectorAll("#chat-messages-scroller .chat-msg-row").forEach(h=>{(h.textContent||"").toLowerCase().includes(m)&&(h.classList.add("chat-search-hit"),d.push(h))}),u=d.length>0?d.length-1:-1,g(l)},y=l=>{d.length!==0&&(u=(u+l+d.length)%d.length,g(!0))},x=document.getElementById("btn-toggle-conv-bot-mode");if(x){let l=Number(x.dataset.convId||0),m=l>0?Ze.get(l):void 0;$n(m||"bot"),l>0&&n(`/api/bot/conversations/${l}/state`).then(h=>{let k=h?.state?.mode||"bot";Ze.set(l,k),$n(k)}).catch(()=>{}),x.addEventListener("click",async()=>{if(!l)return;let k=(x.dataset.mode||"bot")==="bot"?"human":"bot";try{let L=(await n(`/api/bot/conversations/${l}/mode`,{method:"PUT",body:JSON.stringify({mode:k})}))?.state?.mode||k;Ze.set(l,L),$n(L),C(L==="human"?"Atenci\xF3n Humana":"Bot Activo",L==="human"?"Bot desactivado en este chat. Ya puede escribir manualmente.":"Bot activado en este chat. La casilla de mensajes qued\xF3 bloqueada.","success")}catch(E){C("Error",E.message,"danger")}})}document.getElementById("btn-open-bot-studio")?.addEventListener("click",()=>{Nn(n)}),document.getElementById("btn-open-octuvia-hub-header")?.addEventListener("click",()=>{Ot()}),document.getElementById("btn-welcome-octuvia-hub")?.addEventListener("click",()=>{Ot()}),Gn(),Jn(()=>{e.mobileView="list",o()}),Kn(()=>{e.sideDrawerTab=null,o()}),document.getElementById("btn-toggle-conv-status")?.addEventListener("click",async()=>{let l=e.conversations.find(h=>h.id===e.selectedConversationId);if(!l)return;let m=l.conversation_status==="closed"?"open":"closed";try{await n(`/api/inbox/conversations/${l.id}/status`,{method:"PATCH",body:JSON.stringify({status:m})}),l.conversation_status=m,C(m==="closed"?"Conversaci\xF3n cerrada":"Conversaci\xF3n reabierta","Estado sincronizado correctamente.","success"),o()}catch(h){C("Error",h.message,"danger")}}),document.getElementById("btn-open-octuvia-rich")?.addEventListener("click",()=>{let l=e.conversations.find(m=>m.id===e.selectedConversationId);l&&Rt(l,async()=>{await a()})});let v=0;document.getElementById("chat-composer-input")?.addEventListener("input",()=>{let l=e.conversations.find(h=>h.id===e.selectedConversationId);if(!l?.octuvia_conversation_id)return;let m=Date.now();m-v<8e3||(v=m,n(`/api/inbox/conversations/${l.id}/typing`,{method:"POST",body:JSON.stringify({action:"typing_on"})}).catch(()=>{}))}),document.getElementById("btn-toggle-chat-search")?.addEventListener("click",()=>{let l=!e.messageSearch?.open;e.messageSearch={open:l,query:l&&e.messageSearch?.query||""},o(),l&&document.getElementById("chat-search-input")?.focus()}),document.getElementById("btn-chat-search-close")?.addEventListener("click",()=>{e.messageSearch={open:!1,query:""},o()}),document.getElementById("btn-chat-search-next")?.addEventListener("click",()=>y(1)),document.getElementById("btn-chat-search-prev")?.addEventListener("click",()=>y(-1));let I=null;p?.addEventListener("input",()=>{e.messageSearch={open:!0,query:p.value},I!==null&&window.clearTimeout(I),I=window.setTimeout(()=>b(!0),180)}),p?.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),y(l.shiftKey?-1:1)):l.key==="Escape"&&(e.messageSearch={open:!1,query:""},o())}),e.messageSearch?.open&&e.messageSearch.query&&b(!1),Zt(),Wi(),Xi({sub:e,rerender:o}),Yi(document,e),e.selectedConversationId&&e.messages&&e.messages.length>0&&ht.set(e.selectedConversationId,e.messages),document.querySelectorAll(".js-chat-back-to-list").forEach(l=>{l.addEventListener("click",()=>{e.selectedConversationId=null,o()})});let q=l=>{let m=document.getElementById("chat-composer-input"),h=document.getElementById("slash-command-popover");if(h&&(h.style.display="none"),l.media_type&&l.media_type!=="none"&&l.media_url){e.pendingAttachment={media_type:l.media_type,media_url:l.media_url,media_filename:l.media_filename||`${l.shortcut}`,media_mimetype:l.media_mimetype||"application/octet-stream"},o();let k=document.getElementById("chat-composer-input");k&&(k.value=l.body,k.focus())}else m&&(m.value=l.body,m.focus())},c=0,M=!1,T=null,_=async(l=!1)=>{if(M)return;if(!document.querySelector(".inbox-workspace-100vh")){Zt();return}M=!0;let m=document.activeElement,h=m&&(m.id==="inbox-search-input"||m.id==="chat-composer-input"||m.id==="new-conv-note-input");try{let k=!1;try{let oe=await n("/api/inbox/sync-status"),J=!!e.waSync?.active;if(e.waSync=oe,oe.active){if(!document.getElementById("wa-sync-banner"))o();else{let{pct:Ue,detail:Ge,title:je}=Fa(oe),Re=document.getElementById("wa-sync-title"),Oe=document.getElementById("wa-sync-detail"),Qe=document.getElementById("wa-sync-bar-fill");Re&&(Re.textContent=je),Oe&&(Oe.textContent=Ge),Qe&&(Qe.style.width=`${Ue}%`)}if(!l&&Date.now()-c<2e3)return}else if(J){k=!0;let de=document.getElementById("wa-sync-banner");de&&de.remove()}}catch{}c=Date.now();let E=e.selectedConversationId?`/api/inbox?active_conv_id=${e.selectedConversationId}&msg_limit=${e.messageLimit||250}`:"/api/inbox",L=await n(E);if(vt===0)vt=L.messages.reduce((oe,J)=>Math.max(oe,J.id),0);else{let oe=L.messages.filter(J=>J.id>vt&&J.sender_type==="contact");if(oe.length>0){let J=oe[oe.length-1];vt=L.messages.reduce((de,Ue)=>Math.max(de,Ue.id),0),Vi(J.sender_name,J.body),C(`Mensaje de ${J.sender_name}`,J.body||"Nuevo archivo o nota de voz recibido.","info")}else vt=Math.max(vt,L.messages.reduce((J,de)=>Math.max(J,de.id),0))}let X=L.messages.length!==e.messages.length,ae=(L.messages[L.messages.length-1]?.id??0)!==(e.messages[e.messages.length-1]?.id??0),re=L.messages.some(oe=>{let J=e.messages.find(de=>de.id===oe.id);return J&&(J.delivery_status!==oe.delivery_status||JSON.stringify(J.reactions_json||[])!==JSON.stringify(oe.reactions_json||[]))}),he=L.conversations.some(oe=>{let J=e.conversations.find(de=>de.id===oe.id);return J&&J.unread_count!==oe.unread_count});if(X||ae||re||he||k||L.conversations.length!==e.conversations.length){let oe=document.activeElement?.id==="chat-composer-input",J=document.getElementById("chat-composer-input")?.value||"",de=document.getElementById("chat-composer-input")?.selectionStart??J.length,Ue=document.getElementById("chat-composer-input")?.selectionEnd??J.length,je=document.querySelector(".inbox-conversations-list")?.scrollTop??0,Re=document.getElementById("chat-messages-scroller"),Oe=Re?.scrollTop??0,Qe=Re?Re.scrollHeight-Re.scrollTop-Re.clientHeight<90:!0,At=document.getElementById("inbox-pc-dropdown-menu")?.style.display==="flex",ze=document.getElementById("chat-emoji-picker-popover")?.style.display==="flex",tn=document.activeElement?.id==="chat-search-input",Hn=document.querySelector("#chat-emoji-picker-popover .chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"freq";if(!Qe&&e.selectedConversationId){let Ae=new Set(e.messages.map(ot=>ot.id));et+=L.messages.filter(ot=>!Ae.has(ot.id)&&ot.sender_type==="contact").length}e.conversations=L.conversations,e.messages=L.messages,e.selectedConversationId&&ht.set(e.selectedConversationId,L.messages),e.connections=L.connections,e.quickReplies=L.quickReplies||e.quickReplies,e.tags=L.tags||e.tags,e.notes=L.notes||e.notes,o();let Pn=document.querySelector(".inbox-conversations-list");Pn&&je>0&&(Pn.scrollTop=je);let Bt=document.getElementById("chat-messages-scroller");if(Bt&&(Qe?Bt.scrollTop=Bt.scrollHeight:Bt.scrollTop=Oe),At){let Ae=document.getElementById("inbox-pc-dropdown-menu");Ae&&(Ae.style.display="flex")}if(tn){let Ae=document.getElementById("chat-search-input");if(Ae){Ae.focus();try{Ae.setSelectionRange(Ae.value.length,Ae.value.length)}catch{}}}if(ze){let Ae=document.getElementById("chat-emoji-picker-popover"),ot=document.getElementById("btn-toggle-emoji-picker");if(Ae){Ae.style.display="flex",ot&&ot.setAttribute("aria-expanded","true");let Rn=Ae.querySelector(`.chat-emoji-tab[data-emoji-cat="${Hn}"]`);Rn&&Hn!=="freq"&&Rn.click()}}let qt=document.getElementById("chat-composer-input");if(qt&&(J&&(qt.value=J),oe||h)){qt.focus();try{qt.setSelectionRange(de,Ue)}catch{}}}}catch{}finally{M=!1}};if(typeof EventSource<"u")try{Ct=new EventSource("/api/inbox/events"),Ct.addEventListener("inbox",l=>{try{let m=l.data?JSON.parse(l.data):null;if(m?.type==="connection_status"){Na(String(m.status||""));let h=document.getElementById("inbox-wa-live-pill"),k=document.getElementById("inbox-wa-live-label");if(h&&k){let E=m.status==="connected"?"#10b981":"#f59e0b";h.style.setProperty("--tag-color",E),k.textContent=m.status==="connected"?"WhatsApp en vivo":m.status==="reconnecting"?"Reconectando...":"QR pendiente"}}}catch{}T!==null&&window.clearTimeout(T),T=window.setTimeout(()=>{_(!0)},120)})}catch{}Qt=window.setInterval(()=>{_(!1)},2500);let S=document.getElementById("inbox-pc-dropdown-menu");document.getElementById("btn-inbox-pc-menu")?.addEventListener("click",l=>{l.stopPropagation(),S&&(S.style.display=S.style.display==="flex"?"none":"flex")}),document.addEventListener("click",()=>{S&&(S.style.display="none")});let B=document.getElementById("inbox-mobile-sheet-overlay");document.getElementById("btn-inbox-mobile-fab")?.addEventListener("click",()=>{B&&(B.style.display="flex")}),document.getElementById("btn-close-mobile-sheet")?.addEventListener("click",()=>{B&&(B.style.display="none")}),B?.addEventListener("click",l=>{l.target===B&&(B.style.display="none")}),document.querySelectorAll(".js-opt-sync-wa").forEach(l=>{l.addEventListener("click",async()=>{S&&(S.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-whatsapp",{method:"POST"});await a(),C(m.synced?"Chats Sincronizados":"Estado de Sincronizaci\xF3n",m.message||`${m.totalConversations??0} conversaci\xF3n(es) de WhatsApp en bandeja.`,m.synced?"success":"info")}catch(m){C("Error al sincronizar WhatsApp",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-ig").forEach(l=>{l.addEventListener("click",async()=>{S&&(S.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-instagram",{method:"POST"});await a(),C(m.synced?"Instagram Sincronizado":"Aviso de Instagram Direct",m.message||(m.synced?`Se sincronizaron ${m.syncedConversations} chats de Instagram.`:"No se recibieron mensajes."),m.synced?"success":"info")}catch(m){C("Error al sincronizar Instagram",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-all").forEach(l=>{l.addEventListener("click",async()=>{S&&(S.style.display="none"),B&&(B.style.display="none");try{await n("/api/inbox/sync-all",{method:"POST"}),await a(),C("Redes Sincronizadas","Se sincronizaron todas las redes conectadas (WhatsApp, Instagram, Facebook).","success")}catch(m){C("Error al sincronizar redes",m.message,"danger")}})}),document.querySelectorAll(".js-opt-sync-fb").forEach(l=>{l.addEventListener("click",async()=>{S&&(S.style.display="none"),B&&(B.style.display="none");try{let m=await n("/api/inbox/sync-facebook",{method:"POST"});await a(),C("Facebook Sincronizado",`Se descargaron ${m.syncedConversations} chats y ${m.syncedMessages} mensajes de tu p\xE1gina de Facebook.`,"success")}catch(m){C("Error al sincronizar Facebook",m.message,"danger")}})}),document.querySelectorAll(".js-goto-connections").forEach(l=>{l.addEventListener("click",()=>{i()})}),document.querySelectorAll(".js-opt-quick-replies").forEach(l=>{l.addEventListener("click",()=>{S&&(S.style.display="none"),B&&(B.style.display="none"),Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})})}),document.querySelectorAll(".js-opt-tags").forEach(l=>{l.addEventListener("click",()=>{S&&(S.style.display="none"),B&&(B.style.display="none"),Mt({sub:e,apiFetch:n,refreshInbox:a})})});let Q=async()=>{if((e.connections||{})?.wa_active_mode!=="api"){await Ht({title:"Mensajes Masivos requiere WhatsApp Cloud API",description:'Actualmente WhatsApp est\xE1 configurado en modo "Servidor QR Interno". \xBFDesea ir a la pesta\xF1a Conexiones para activar el modo WhatsApp Cloud API oficial?',confirmLabel:"Ir a Conexiones",cancelLabel:"Cancelar"})&&i();return}let m=document.getElementById("global-form-dialog");if(!m)return;m.innerHTML=`
      <form id="broadcast-modal-form" class="crm-form-modal-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <h3 id="form-dialog-title" style="font-size:1.18rem;display:flex;align-items:center;gap:0.5rem;">
              ${f("megaphone",18)}
              <span>Campa\xF1a de Mensajes Masivos (WhatsApp Cloud API)</span>
            </h3>
            <p style="font-size:0.8rem;color:var(--text-muted);">
              Se enviar\xE1 simult\xE1neamente a todos los contactos de WhatsApp mediante su conexi\xF3n oficial Cloud API.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="close-broadcast-modal">
            ${f("close",16)}
          </button>
        </div>

        <div class="form-group" style="margin-bottom:1.25rem;">
          <label class="form-label" for="broadcast-message-text">Contenido de la Plantilla / Mensaje Masivo *</label>
          <textarea id="broadcast-message-text" class="form-control" rows="4" required>Hola, le saludamos desde nuestro canal oficial. Tenemos una promoci\xF3n corporativa especial disponible esta semana para su empresa.</textarea>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn-secondary" id="cancel-broadcast-modal">Cancelar</button>
          <button type="submit" class="btn btn-primary">
            ${f("send",15)}
            <span>Disparar Env\xEDo Masivo Ahora</span>
          </button>
        </div>
      </form>
    `;let h=()=>m.close();m.querySelector("#close-broadcast-modal")?.addEventListener("click",h),m.querySelector("#cancel-broadcast-modal")?.addEventListener("click",h),m.querySelector("#broadcast-modal-form")?.addEventListener("submit",async k=>{k.preventDefault();let E=m.querySelector("#broadcast-message-text").value.trim();try{let L=await n("/api/inbox/whatsapp-broadcast",{method:"POST",body:JSON.stringify({messageText:E})});h(),await a(),C("Difusi\xF3n enviada",`Mensaje masivo enviado a ${L.sentCount} contactos por WhatsApp Cloud API.`,"success")}catch(L){C("Error en difusi\xF3n masiva",L.message,"danger")}}),m.showModal()};document.querySelectorAll(".js-opt-broadcast").forEach(l=>{l.addEventListener("click",async()=>{S&&(S.style.display="none"),B&&(B.style.display="none"),await Q()})}),document.querySelectorAll(".js-filter-channel").forEach(l=>{l.addEventListener("click",()=>{let m=l.getAttribute("data-channel")||"all";e.channelFilter=m,m!=="whatsapp"&&m!=="all"&&(e.accountFilter=""),o()})}),document.querySelectorAll(".js-filter-account").forEach(l=>{l.addEventListener("click",()=>{e.accountFilter=l.getAttribute("data-account-id")||"",o()})}),document.querySelectorAll(".js-filter-tag").forEach(l=>{l.addEventListener("click",()=>{let m=l.getAttribute("data-tag")||"";e.tagFilter=e.tagFilter===m?"":m,o()})});let V=document.getElementById("inbox-search-input");V?.addEventListener("input",()=>{e.searchQuery=V.value,o();let l=document.getElementById("inbox-search-input");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("click",()=>{let m=Number(l.getAttribute("data-conv-id"));if(e.selectedConversationId===m)return;e.selectedConversationId=m,e.messageLimit=250,e.messageSearch={open:!1,query:""};let h=e.conversations.find(k=>k.id===m);h&&(h.unread_count=0),ht.has(m)?(e.messages=ht.get(m),o()):(e.messages=[],o()),n(`/api/inbox/conversations/${m}/messages?limit=250`).then(k=>{let E=ht.get(m)?.length??-1;ht.set(m,k),e.selectedConversationId===m&&(k.length!==E||e.messages.length!==k.length)&&(e.messages=k,o())}).catch(()=>{}),n(`/api/inbox/conversations/${m}/read`,{method:"POST"}).catch(()=>{})})}),document.getElementById("btn-toggle-side-drawer-notes")?.addEventListener("click",()=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,o()}),document.getElementById("btn-toggle-side-drawer-tags")?.addEventListener("click",()=>{e.sideDrawerTab="tags",e.crmRightTab="notes",e.crmPanelClosedByUser=!1,o()}),document.getElementById("btn-toggle-side-drawer-customer")?.addEventListener("click",()=>{(e.sideDrawerTab!=="none"||window.innerWidth>1100&&!e.crmPanelClosedByUser)&&(e.crmRightTab||"profile")==="profile"?(e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,o()):(e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,Da(!0).then(()=>o()))}),document.getElementById("btn-chat-banner-info")?.addEventListener("click",()=>{e.sideDrawerTab="customer",e.crmRightTab="profile",e.crmPanelClosedByUser=!1,o()});let ie=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];ie&&Ha({conv:ie,customer:Kt(ie),apiFetch:n,refreshInbox:a,onSwitchTab:l=>{e.crmRightTab=l,e.sideDrawerTab=l==="notes"?"notes":"customer",e.crmPanelClosedByUser=!1,o()},onClose:()=>{e.sideDrawerTab="none",e.crmPanelClosedByUser=!0,o()}}),document.getElementById("chat-pinned-banner")?.addEventListener("click",l=>{if(l.target?.closest("#btn-unpin-conv-msg"))return;let m=l.currentTarget.dataset.msgId;if(!m)return;let h=document.querySelector(`.chat-msg-row[data-id="${m}"]`);h&&(h.scrollIntoView({behavior:"smooth",block:"center"}),h.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>h.classList.remove("chat-msg-highlight-pulse"),2200))}),document.getElementById("btn-unpin-conv-msg")?.addEventListener("click",async l=>{if(l.stopPropagation(),!!ie)try{await n(`/api/inbox/conversations/${ie.id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:null,body:""})}),await a()}catch{}}),document.querySelectorAll(".js-select-conv").forEach(l=>{l.addEventListener("contextmenu",m=>{let h=m;h.preventDefault(),h.stopPropagation();let k=Number(l.getAttribute("data-conv-id")),E=e.conversations.find(L=>L.id===k);E&&_a(h.clientX,h.clientY,{conv:E,tags:e.tags,users:e.users,apiFetch:n,refreshInbox:a})})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("contextmenu",m=>{let h=m;if(h.preventDefault(),h.stopPropagation(),!ie)return;let k=Number(l.getAttribute("data-id")),E=e.messages.find(L=>L.id===k);E&&Aa(h.clientX,h.clientY,{conv:ie,msg:E,apiFetch:n,refreshInbox:a,onReply:L=>{e.replyingTo={id:L.id,sender:L.sender_name||(L.sender_type==="contact"?ie.contact_name:"Agente"),body:L.body||"",media_url:L.media_url,media_type:L.media_type},o(),document.getElementById("chat-composer-input")?.focus()},onForward:L=>{Mn({messageId:L.id,sender:L.sender_name||"Mensaje",body:L.body||"",media_type:L.media_type,media_url:L.media_url,media_filename:L.media_filename,conversations:e.conversations,apiFetch:n,refreshInbox:a})},onOpenNotesWithDraft:L=>{e.sideDrawerTab="notes",e.crmRightTab="notes",e.crmNoteDraft=L,e.crmPanelClosedByUser=!1,o(),setTimeout(()=>{document.getElementById("crm-rp-note-input")?.focus()},40)}})})});let $e=l=>{l&&l.addEventListener("click",()=>{let m=Number(l.dataset.customerId||0);m&&typeof window.openCustomer360Drawer=="function"&&window.openCustomer360Drawer(m)})};$e(document.getElementById("btn-chat-open-customer-360")),$e(document.getElementById("btn-drawer-open-customer-360")),document.getElementById("btn-chat-register-customer")?.addEventListener("click",()=>{let l=e.conversations.find(m=>m.id===e.selectedConversationId);typeof window.openCreateCustomerModalWithPrefill=="function"&&window.openCreateCustomerModalWithPrefill({fullName:l?.contact_name||"",phone:l?.contact_phone||l?.external_contact_id||""})}),document.getElementById("btn-close-side-drawer")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("chat-side-drawer-backdrop")?.addEventListener("click",()=>{e.sideDrawerTab="none",o()}),document.getElementById("btn-drawer-open-tag-crud")?.addEventListener("click",()=>{Mt({sub:e,apiFetch:n,refreshInbox:a})});let le=e.conversations.find(l=>l.id===e.selectedConversationId)||e.conversations[0];document.querySelectorAll(".js-toggle-conv-tag").forEach(l=>{l.addEventListener("click",async()=>{if(!le)return;let m=l.getAttribute("data-tag-name")||"";if(!m)return;let h=pt(le.tags_json),E=h.some(L=>L.toLowerCase()===m.toLowerCase())?h.filter(L=>L.toLowerCase()!==m.toLowerCase()):[...h,m];try{await n(`/api/inbox/conversations/${le.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E,assigned_user_id:le.assigned_user_id})}),await a()}catch(L){C("Error actualizando etiquetas",L.message,"danger")}})});let ve=document.getElementById("conv-assigned-user-select");ve?.addEventListener("change",async()=>{if(!le)return;let l=ve.value?Number(ve.value):null;try{await n(`/api/inbox/conversations/${le.id}/tags`,{method:"PUT",body:JSON.stringify({tags:pt(le.tags_json),assigned_user_id:l})}),await a(),C("Responsable actualizado","Se actualiz\xF3 la asignaci\xF3n del chat.","success")}catch(m){C("Error asignando usuario",m.message,"danger")}}),document.querySelectorAll(".js-manage-user-tags").forEach(l=>{l.addEventListener("click",()=>{let m=Number(l.getAttribute("data-user-id")),h=e.users.find(X=>X.id===m);if(!h)return;let k=document.getElementById("global-form-dialog");if(!k)return;let E=pt(h.tags_json),L=()=>{k.innerHTML=`
          <div class="crm-form-modal-surface" style="max-width:480px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
              <div>
                <h3 style="font-size:1.05rem;">Etiquetas de ${h.full_name}</h3>
                <p style="font-size:0.78rem;color:var(--text-muted);">Toque las etiquetas para asignarlas o quitarlas de este usuario.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="close-user-tags-modal">
                ${f("close",15)}
              </button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;padding:0.85rem;border-radius:0.75rem;background:var(--surface-subtle);border:1px solid var(--widget-border);margin-bottom:1rem;">
              ${e.tags.map(X=>{let ae=E.some(re=>re.toLowerCase()===X.name.toLowerCase());return St(X.name,e.tags,`interactive ${ae?"active-filter":""} js-pick-user-tag`,`data-tag-name="${X.name}"`)}).join("")}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancel-user-tags-modal">Cerrar</button>
              <button type="button" class="btn btn-primary btn-sm" id="save-user-tags-modal">
                ${f("save",14)}
                <span>Guardar Etiquetas de Usuario</span>
              </button>
            </div>
          </div>
        `,k.querySelector("#close-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelector("#cancel-user-tags-modal")?.addEventListener("click",()=>k.close()),k.querySelectorAll(".js-pick-user-tag").forEach(X=>{X.addEventListener("click",()=>{let ae=X.getAttribute("data-tag-name")||"";E=E.some(he=>he.toLowerCase()===ae.toLowerCase())?E.filter(he=>he.toLowerCase()!==ae.toLowerCase()):[...E,ae],L()})}),k.querySelector("#save-user-tags-modal")?.addEventListener("click",async()=>{try{await n(`/api/users/${h.id}/tags`,{method:"PUT",body:JSON.stringify({tags:E})}),k.close(),await a(),C("Etiquetas de Usuario Guardadas",`Se actualizaron las etiquetas de ${h.full_name}.`,"success")}catch(X){C("Error guardando etiquetas",X.message,"danger")}})};L(),k.showModal()})}),document.getElementById("form-add-conv-note")?.addEventListener("submit",async l=>{if(l.preventDefault(),!le)return;let m=document.getElementById("new-conv-note-input");if(!(!m||!m.value.trim()))try{await n(`/api/inbox/conversations/${le.id}/notes`,{method:"POST",body:JSON.stringify({content:m.value.trim()})}),m.value="",await a(),C("Nota guardada","La nota interna fue a\xF1adida a este cliente.","success")}catch(h){C("Error guardando nota",h.message,"danger")}}),document.querySelectorAll(".js-edit-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let m=Number(l.getAttribute("data-note-id")),h=e.notes.find(E=>E.id===m);if(!h)return;let k=document.getElementById("global-form-dialog");k&&(k.innerHTML=`
        <form id="edit-note-modal-form" class="crm-form-modal-surface" style="max-width:460px;">
          <h3 style="font-size:1.05rem;margin-bottom:0.75rem;">Editar Nota Interna</h3>
          <textarea id="edit-note-textarea" class="form-control" rows="4" required>${h.content}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="cancel-edit-note">Cancelar</button>
            <button type="submit" class="btn btn-primary btn-sm">Guardar Cambios</button>
          </div>
        </form>
      `,k.querySelector("#cancel-edit-note")?.addEventListener("click",()=>k.close()),k.querySelector("#edit-note-modal-form")?.addEventListener("submit",async E=>{E.preventDefault();let L=k.querySelector("#edit-note-textarea").value.trim();await n(`/api/inbox/notes/${h.id}`,{method:"PUT",body:JSON.stringify({content:L})}),k.close(),await a()}),k.showModal())})}),document.querySelectorAll(".js-delete-conv-note").forEach(l=>{l.addEventListener("click",async()=>{let m=Number(l.getAttribute("data-note-id"));try{await n(`/api/inbox/notes/${m}`,{method:"DELETE"}),await a()}catch(h){C("Error eliminando nota",h.message,"danger")}})});let Z=document.getElementById("chat-composer-input"),_e=document.getElementById("chat-composer-form"),D=document.getElementById("slash-command-popover"),w=document.getElementById("slash-command-list"),We=document.getElementById("chat-direct-file-input"),Ee=document.getElementById("chat-emoji-picker-popover"),be=document.getElementById("chat-emoji-lib-host"),ke=document.getElementById("chat-sticker-panel"),He=document.getElementById("chat-sticker-file-input"),Ce=document.getElementById("btn-toggle-emoji-picker"),we=document.getElementById("chat-attach-submenu"),Ne=document.getElementById("btn-attach-media-file"),te=document.getElementById("chat-gallery-file-input"),se=document.getElementById("chat-camera-file-input"),tt=document.getElementById("chat-document-file-input"),De=()=>document.getElementById("chat-composer-form")?.classList.contains("is-bot-locked")?(C("Bot activo en este chat",'Cambia el interruptor verde de arriba a "Humano" para escribir, adjuntar o usar respuestas r\xE1pidas.',"info"),!0):!1,$=()=>{we&&we.style.display!=="none"&&(we.style.display="none",Ne?.setAttribute("aria-expanded","false"),Ne?.classList.remove("is-open"))},H=()=>{Ee&&Ee.style.display!=="none"&&(Ee.style.display="none",Ce?.setAttribute("aria-expanded","false"))},z=l=>{let m=document.getElementById("chat-composer-input");if(!m||!l)return;if(m.disabled){De();return}let h=m.selectionStart??m.value.length,k=m.selectionEnd??m.value.length;m.value=m.value.slice(0,h)+l+m.value.slice(k);let E=h+l.length;m.focus();try{m.setSelectionRange(E,E)}catch{}m.dispatchEvent(new Event("input",{bubbles:!0}))},Y=()=>{if(!be)return;let l=document.documentElement.classList.contains("dark"),m=be.querySelector("emoji-picker");m||(m=document.createElement("emoji-picker"),m.i18n=Ca,m.locale="es",m.dataSource="https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/es/cldr/data.json",m.addEventListener("emoji-click",h=>{let k=h?.detail?.unicode||"";k&&z(k)}),be.innerHTML="",be.appendChild(m)),m.classList.toggle("dark",l),m.classList.toggle("light",!l)},xe={freq:["\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u2764\uFE0F","\u{1F525}","\u2705","\u{1F44B}","\u{1F389}","\u{1F4AF}","\u{1F44C}","\u{1F91D}","\u{1F64C}","\u{1F609}","\u{1F60D}","\u{1F914}","\u{1F605}","\u{1F680}","\u26A1","\u{1F4CC}","\u{1F4DE}","\u{1F4E1}","\u{1F527}","\u{1F4C4}"],faces:["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F609}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F928}","\u{1F9D0}","\u{1F913}","\u{1F60E}","\u{1F973}","\u{1F60F}","\u{1F612}","\u{1F61E}","\u{1F614}","\u{1F61F}","\u{1F615}","\u{1F641}","\u{1F623}","\u{1F616}","\u{1F62B}","\u{1F629}","\u{1F97A}","\u{1F622}","\u{1F62D}","\u{1F624}","\u{1F620}","\u{1F621}","\u{1F92F}","\u{1F633}","\u{1F631}","\u{1F917}","\u{1F914}","\u{1F92B}","\u{1F636}","\u{1F610}","\u{1F644}","\u{1F634}"],hands:["\u{1F44B}","\u{1F91A}","\u{1F590}\uFE0F","\u270B","\u{1F44C}","\u{1F90C}","\u{1F90F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}","\u{1F919}","\u{1F448}","\u{1F449}","\u{1F446}","\u{1F447}","\u261D\uFE0F","\u{1F44D}","\u{1F44E}","\u270A","\u{1F44A}","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u{1F4AA}"],work:["\u{1F4E1}","\u{1F310}","\u{1F4BB}","\u{1F4F1}","\u260E\uFE0F","\u{1F527}","\u{1F6E0}\uFE0F","\u{1F4E6}","\u{1F4CB}","\u{1F4C4}","\u{1F4CD}","\u{1F3E0}","\u{1F3E2}","\u{1F697}","\u26A1","\u{1F50C}","\u{1F50B}","\u{1F4A1}","\u{1F514}","\u23F0","\u{1F4C5}","\u{1F4B0}","\u{1F4B3}","\u{1F9FE}","\u{1F4C8}","\u{1F4CA}","\u{1F512}","\u{1F511}"],symbols:["\u2705","\u274C","\u26A0\uFE0F","\u2757","\u2753","\u{1F4AC}","\u{1F4AD}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F4AF}","\u{1F525}","\u2728","\u2B50","\u{1F31F}","\u{1F3AF}","\u{1F3C6}","\u{1F389}","\u{1F38A}","\u27A1\uFE0F","\u2B05\uFE0F","\u2B06\uFE0F","\u2B07\uFE0F","\u{1F504}"]},Te=[{id:"ok",emoji:"\u{1F44D}",label:"\xA1Listo!",accent:"#2563eb"},{id:"thanks",emoji:"\u{1F64F}",label:"Gracias",accent:"#10b981"},{id:"hello",emoji:"\u{1F44B}",label:"\xA1Hola!",accent:"#0ea5e9"},{id:"tech",emoji:"\u{1F527}",label:"En camino",accent:"#f59e0b"},{id:"approved",emoji:"\u2705",label:"Aprobado",accent:"#16a34a"},{id:"online",emoji:"\u{1F4E1}",label:"Conectado",accent:"#6366f1"},{id:"great",emoji:"\u2764\uFE0F",label:"Genial",accent:"#e11d48"},{id:"party",emoji:"\u{1F389}",label:"\xA1\xC9xito!",accent:"#9333ea"}],Le=(l,m,h)=>{let k=document.createElement("canvas");k.width=512,k.height=512;let E=k.getContext("2d");return E?(E.clearRect(0,0,512,512),E.save(),E.beginPath(),E.roundRect(36,36,440,440,96),E.fillStyle=h,E.fill(),E.lineWidth=18,E.strokeStyle="#ffffff",E.stroke(),E.restore(),E.textAlign="center",E.textBaseline="middle",E.font='210px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',E.fillText(l,256,215),E.font='bold 64px "Plus Jakarta Sans", system-ui, sans-serif',E.fillStyle="#ffffff",E.fillText(m,256,395),k.toDataURL("image/webp",.92)):""},Fe=l=>new Promise((m,h)=>{if(l.type==="image/webp"&&l.size<=512*1024){let L=new FileReader;L.onload=()=>m(String(L.result||"")),L.onerror=()=>h(new Error("No se pudo leer el archivo WebP.")),L.readAsDataURL(l);return}let k=URL.createObjectURL(l),E=new Image;E.onload=()=>{try{let L=document.createElement("canvas");L.width=512,L.height=512;let X=L.getContext("2d");if(!X){URL.revokeObjectURL(k),h(new Error("Canvas no disponible."));return}X.clearRect(0,0,512,512);let ae=Math.min(480/E.width,480/E.height),re=Math.round(E.width*ae),he=Math.round(E.height*ae),oe=Math.round((512-re)/2),J=Math.round((512-he)/2);X.drawImage(E,oe,J,re,he);let de=L.toDataURL("image/webp",.92);URL.revokeObjectURL(k),m(de)}catch(L){URL.revokeObjectURL(k),h(L)}},E.onerror=()=>{URL.revokeObjectURL(k),h(new Error("Imagen no v\xE1lida para sticker."))},E.src=k}),nt=async(l,m="sticker.webp")=>{let h=e.conversations.find(re=>re.id===e.selectedConversationId);if(!h||!l)return;Ee&&(Ee.style.display="none",Ce?.setAttribute("aria-expanded","false"));let k=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",L=e.replyingTo?.body||"",X=e.replyingTo?.media_url||"",ae=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let re=await n(`/api/inbox/conversations/${h.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:"",sender:"agent",media_type:"sticker",media_url:l,media_filename:m,media_mimetype:"image/webp",reply_to_id:k,reply_to_sender:E,reply_to_body:L,reply_to_media_url:X,reply_to_media_type:ae})});if(re?.message?.id&&(e.lastSentMessageId=re.message.id),await a(),e.lastSentMessageId){let he=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);he&&he.scrollIntoView({behavior:"smooth",block:"end"})}}catch(re){C("Error al enviar sticker",re.message,"danger")}},Ke=null,It=async()=>{if(!ke)return;if(be&&(be.style.display="none"),ke.style.display="flex",!Ke)try{Ke=(await n("/api/inbox/stickers")).stickers||[]}catch{Ke=[]}let l=Ke.length>0?`
          <div class="chat-sticker-section-title">Stickers recientes de WhatsApp</div>
          <div class="chat-sticker-grid">
            ${Ke.map(h=>`
                  <button type="button" class="chat-sticker-item js-send-existing-sticker" data-sticker-url="${R(h.media_url)}" data-sticker-name="${R(h.media_filename||"sticker.webp")}" title="Enviar sticker">
                    <img src="${R(h.media_url)}" alt="Sticker" class="chat-sticker-thumb" loading="lazy" />
                  </button>
                `).join("")}
          </div>
        `:"",m=`
      <div class="chat-sticker-section-title">Stickers r\xE1pidos</div>
      <div class="chat-sticker-grid">
        ${Te.map(h=>{let k=Le(h.emoji,h.label,h.accent);return`
            <button type="button" class="chat-sticker-item js-send-quick-sticker" data-sticker-url="${k}" data-sticker-name="sticker_${h.id}.webp" title="Enviar sticker ${R(h.label)}">
              <img src="${k}" alt="${R(h.label)}" class="chat-sticker-thumb" />
            </button>
          `}).join("")}
      </div>
    `;ke.innerHTML=`
      <div class="chat-sticker-toolbar">
        <button type="button" class="chat-sticker-upload-btn" id="btn-upload-custom-sticker">
          ${f("plus",14)}
          <span>Crear sticker desde imagen</span>
        </button>
      </div>
      <div class="chat-sticker-scroll">
        ${l}
        ${m}
      </div>
    `,ke.querySelector("#btn-upload-custom-sticker")?.addEventListener("click",h=>{h.stopPropagation(),He?.click()}),ke.querySelectorAll(".js-send-existing-sticker, .js-send-quick-sticker").forEach(h=>{h.addEventListener("click",k=>{k.stopPropagation();let E=h.getAttribute("data-sticker-url")||"",L=h.getAttribute("data-sticker-name")||"sticker.webp";nt(E,L)})})},A=l=>{if(l==="stickers"){be&&(be.style.display="none"),It();return}ke&&(ke.style.display="none"),be&&(be.style.display="block",Y())};if(He&&He.addEventListener("change",async()=>{let l=He.files?.[0];if(He.value="",!!l)try{let m=await Fe(l);Ke=null,await nt(m,`sticker_${Date.now()}.webp`)}catch(m){C("Error al crear sticker",m.message,"danger")}}),Ee&&Ce){Ce.addEventListener("click",m=>{if(m.stopPropagation(),De())return;if($(),Ee.style.display==="flex")H();else{Ee.style.display="flex",Ce.setAttribute("aria-expanded","true");let k=Ee.querySelector(".chat-emoji-tab.active")?.getAttribute("data-emoji-cat")||"emojis";A(k)}}),Ee.addEventListener("click",m=>{m.stopPropagation()}),Ee.querySelectorAll(".chat-emoji-tab").forEach(m=>{m.addEventListener("click",h=>{h.stopPropagation();let k=m.getAttribute("data-emoji-cat")||"emojis";Ee.querySelectorAll(".chat-emoji-tab").forEach(E=>{E.classList.remove("active"),E.setAttribute("aria-selected","false")}),m.classList.add("active"),m.setAttribute("aria-selected","true"),A(k)})});let l=window;l.__turboEmojiDocListenersBound||(l.__turboEmojiDocListenersBound=!0,document.addEventListener("click",()=>{let m=document.getElementById("chat-emoji-picker-popover"),h=document.getElementById("btn-toggle-emoji-picker");m&&m.style.display==="flex"&&(m.style.display="none",h?.setAttribute("aria-expanded","false"));let k=document.getElementById("chat-attach-submenu"),E=document.getElementById("btn-attach-media-file");k&&k.style.display!=="none"&&(k.style.display="none",E?.setAttribute("aria-expanded","false"),E?.classList.remove("is-open"))}),document.addEventListener("keydown",m=>{if(m.key==="Escape"){let h=document.getElementById("chat-emoji-picker-popover"),k=document.getElementById("btn-toggle-emoji-picker");h&&h.style.display==="flex"&&(h.style.display="none",k?.setAttribute("aria-expanded","false"),k?.focus());let E=document.getElementById("chat-attach-submenu"),L=document.getElementById("btn-attach-media-file");E&&E.style.display!=="none"&&(E.style.display="none",L?.setAttribute("aria-expanded","false"),L?.classList.remove("is-open"),L?.focus())}}))}document.getElementById("btn-open-quick-replies-inline")?.addEventListener("click",l=>{l.stopPropagation(),!De()&&(H(),$(),Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:q}))}),Ne?.addEventListener("click",l=>{if(l.stopPropagation(),De())return;if(H(),!we){We?.click();return}we.style.display==="grid"||we.style.display==="flex"?$():(we.style.display="grid",Ne.setAttribute("aria-expanded","true"),Ne.classList.add("is-open"))}),we?.addEventListener("click",l=>{l.stopPropagation()}),document.getElementById("btn-sub-gallery")?.addEventListener("click",()=>{$(),te?.click()}),document.getElementById("btn-sub-camera")?.addEventListener("click",()=>{$(),se?.click()}),document.getElementById("btn-sub-document")?.addEventListener("click",()=>{$(),tt?.click()}),document.getElementById("btn-sub-quick-replies")?.addEventListener("click",()=>{$(),Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})}),document.getElementById("btn-sub-octuvia-rich")?.addEventListener("click",()=>{$();let l=e.conversations.find(m=>m.id===e.selectedConversationId);l&&Rt(l,async()=>{await a()})}),document.getElementById("btn-sub-location")?.addEventListener("click",()=>{$();let l=e.conversations.find(h=>h.id===e.selectedConversationId);if(!l)return;let m=()=>{Rt(l,async()=>{await a()}),setTimeout(()=>{document.querySelector('#octuvia-rich-modal [data-rich-tab="location"]')?.click()},40)};if(!navigator.geolocation){m();return}C("Obteniendo ubicaci\xF3n GPS\u2026","Permite el acceso a tu ubicaci\xF3n para enviarla.","info"),navigator.geolocation.getCurrentPosition(async h=>{let k=Number(h.coords.latitude.toFixed(6)),E=Number(h.coords.longitude.toFixed(6));try{await n(`/api/inbox/conversations/${l.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_type:"location",body:`\u{1F4CD} Ubicaci\xF3n: ${k}, ${E}`,location:{latitude:k,longitude:E,name:"Mi ubicaci\xF3n actual"}})}),C("Ubicaci\xF3n enviada",`${k}, ${E}`,"success"),await a()}catch(L){C("Error enviando ubicaci\xF3n",L.message,"danger")}},()=>{m()},{enableHighAccuracy:!0,timeout:8e3})});let O=async l=>{if(l){if(l.type.startsWith("image/")){let m=e.conversations.find(h=>h.id===e.selectedConversationId);an({imageFile:l,onSend:async h=>{if(!m)return;let k=e.replyingTo?.id||null,E=e.replyingTo?.sender||"",L=e.replyingTo?.body||"",X=e.replyingTo?.media_url||"",ae=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let re=await n(`/api/inbox/conversations/${m.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:h.caption||"",sender:"agent",media_type:"image",media_url:h.dataUrl,media_filename:h.filename,media_mimetype:"image/jpeg",reply_to_id:k,reply_to_sender:E,reply_to_body:L,reply_to_media_url:X,reply_to_media_type:ae})});if(re?.message?.id&&(e.lastSentMessageId=re.message.id),await a(),e.lastSentMessageId){let he=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);he&&(he.scrollIntoView({behavior:"smooth",block:"end"}),he.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{he.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===re?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(re){C("Error enviando imagen",re.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let m=await Xt(l);e.pendingAttachment={media_type:Pa(l.type),media_url:m,media_filename:l.name,media_mimetype:l.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(m){C("Error adjuntando archivo",m.message,"danger")}}};[We,te,se,tt].forEach(l=>{l?.addEventListener("change",async()=>{let m=l.files?.[0];l.value="",await O(m)})}),document.getElementById("btn-clear-pending-media")?.addEventListener("click",()=>{e.pendingAttachment=null,o()}),document.getElementById("btn-popover-manage-qr")?.addEventListener("click",()=>{Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})});let P=0,j=()=>{if(!Z||!D||!w)return;let m=Z.value.trim();if(!m.startsWith("/")){D.style.display="none";return}let h=m.slice(1).trim().toLowerCase(),k=e.quickReplies.filter(E=>E.shortcut.toLowerCase().includes(h)||E.title.toLowerCase().includes(h)||E.body.toLowerCase().includes(h));if(k.length===0){w.innerHTML=`
        <div style="padding:0.85rem 1rem;font-size:0.8rem;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span>No hay respuestas autom\xE1ticas con "<strong>/${h}</strong>".</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-quick-create-qr" style="padding:0.2rem 0.5rem;font-size:0.72rem;">
            ${f("plus",11)}
            <span>Crear nueva</span>
          </button>
        </div>
      `,w.querySelector("#btn-quick-create-qr")?.addEventListener("click",()=>{Ye({sub:e,apiFetch:n,refreshInbox:a,onSelect:q})}),D.style.display="flex";return}P=0,w.innerHTML=k.map((E,L)=>`
        <button type="button" class="slash-command-item ${L===0?"active":""} js-pick-slash-qr" data-qr-id="${E.id}" data-index="${L}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <span class="slash-shortcut-code">/${E.shortcut}</span>
              <strong style="font-size:0.82rem;">${E.title}</strong>
              ${E.media_type&&E.media_type!=="none"?`<span class="tag-pill-minimal" style="--tag-color:var(--widget-accent);">
                      ${f(_n(E.media_type),10)}
                      <span>${Lt(E.media_type)}</span>
                    </span>`:""}
            </div>
            <div style="font-size:0.75rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">
              ${E.body}
            </div>
          </div>
          <span style="font-size:0.7rem;color:var(--text-muted);flex:none;">Usar \u21B5</span>
        </button>
      `).join(""),D.style.display="flex",w.querySelectorAll(".js-pick-slash-qr").forEach(E=>{E.addEventListener("click",L=>{L.stopPropagation();let X=Number(E.getAttribute("data-qr-id")),ae=e.quickReplies.find(re=>re.id===X);ae&&q(ae)})})};document.getElementById("btn-trigger-slash-menu")?.addEventListener("click",l=>{if(l.stopPropagation(),!!Z){if(D&&D.style.display==="flex"){D.style.display="none";return}Z.value.trim().startsWith("/")||(Z.value="/"),Z.focus(),j()}});let G=()=>{let l=document.getElementById("btn-chat-action"),m=l?.querySelector(".chat-action-icon-send"),h=l?.querySelector(".chat-action-icon-mic"),k=!!Z?.value.trim(),E=!!e.pendingAttachment;l&&m&&h&&(k||E?(l.classList.remove("is-mic"),l.classList.add("is-send"),l.title="Enviar mensaje",m.style.display="inline-flex",h.style.display="none"):(l.classList.remove("is-send"),l.classList.add("is-mic"),l.title="Grabar nota de voz",m.style.display="none",h.style.display="inline-flex"))},N=null,F=[],K=!1,fe=null,ne=0,pe=async()=>{let l=document.getElementById("btn-chat-action");if(l){if(K){N&&N.state!=="inactive"&&N.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){C("Audio no soportado","Su navegador no soporta grabaci\xF3n directa de audio.","info");return}try{let m=await navigator.mediaDevices.getUserMedia({audio:!0});N=new MediaRecorder(m),F=[],ne=0,K=!0,l.classList.add("is-recording"),l.title="Detener y enviar nota de voz";let h=document.createElement("div");h.id="live-recording-indicator",h.className="live-voice-recording-bar",h.innerHTML=`
        <div style="display:flex;align-items:center;gap:0.6rem;color:#ef4444;font-size:0.85rem;font-weight:600;">
          <span class="recording-pulse-dot"></span>
          <span>Grabando nota de voz... <strong id="recording-timer-text">0:00</strong></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-recording" style="padding:0.2rem 0.5rem;font-size:0.75rem;">
          ${f("close",12)}
          <span>Cancelar</span>
        </button>
      `,document.querySelector(".chat-composer-area")?.prepend(h),fe=window.setInterval(()=>{ne++;let E=Math.floor(ne/60),L=ne%60,X=document.getElementById("recording-timer-text");X&&(X.textContent=`${E}:${L<10?"0":""}${L}`)},1e3),h.querySelector("#btn-cancel-recording")?.addEventListener("click",E=>{E.stopPropagation(),me(!0),m.getTracks().forEach(L=>L.stop())}),N.ondataavailable=E=>{E.data.size>0&&F.push(E.data)},N.onstop=async()=>{if(m.getTracks().forEach(E=>E.stop()),me(!1),F.length>0){let E=new Blob(F,{type:"audio/ogg; codecs=opus"}),L=new FileReader;L.onload=async()=>{let X=String(L.result);e.pendingAttachment={media_type:"audio",media_url:X,media_filename:`nota_voz_${Date.now()}.ogg`,media_mimetype:"audio/ogg"},o()},L.readAsDataURL(E)}},N.start()}catch{K=!1,l.classList.remove("is-recording"),C("Permiso de Micr\xF3fono","Se requiere acceso al micr\xF3fono para grabar notas de voz.","info")}}},me=l=>{K=!1,fe!==null&&(window.clearInterval(fe),fe=null),document.getElementById("live-recording-indicator")?.remove(),document.getElementById("btn-chat-action")?.classList.remove("is-recording"),l&&(F=[])},ee=document.getElementById("composer-link-preview-box"),Se="",Be="",Ve=null,Pe=(l,m,h)=>{if(!ee)return;let k=l.title||m,E=l.description||"",L=l.image||"",X=l.favicon||`https://www.google.com/s2/favicons?domain=${encodeURIComponent(m)}&sz=128`;ee.style.display="block",ee.innerHTML=`
      <div class="composer-link-preview-bar">
        ${L?`
          <div class="composer-link-preview-thumb-box">
            <img src="${L}" alt="" class="composer-link-preview-thumb" onerror="this.src='${X}'; this.style.objectFit='contain'; this.style.padding='8px';" />
          </div>
        `:`
          <div class="composer-link-preview-favicon-box">
            <img src="${X}" alt="" class="composer-link-preview-favicon" />
          </div>
        `}
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${f("externalLink",11)} ${R(l.domain||m)}</span>
          </div>
          <strong class="composer-link-preview-title">${R(k)}</strong>
          ${E?`<p class="composer-link-preview-desc">${R(E)}</p>`:""}
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${f("close",14)}
        </button>
      </div>
    `,ee.querySelector(".js-dismiss-link-preview")?.addEventListener("click",ae=>{ae.stopPropagation(),Be=h,Se="",ee.style.display="none",ee.innerHTML="",Z?.focus()})},Me=()=>{if(!ee||!Z)return;let l=Z.value||"",m=Ua(l);if(m.length===0){Se="",ee.style.display="none",ee.innerHTML="";return}let h=m[0];if(h===Be){ee.style.display="none";return}if(h===Se&&ee.innerHTML){ee.style.display="block";return}Se=h;let k=h;try{k=new URL(h).hostname.replace(/^www\./,"")}catch{}let E=jt.get(h);if(E){Pe(E,k,h);return}ee.style.display="block",ee.innerHTML=`
      <div class="composer-link-preview-bar is-loading">
        <div class="composer-link-preview-spinner-box">
          <div class="wa-media-loading-spinner" style="width:18px;height:18px;border-width:2px;"></div>
        </div>
        <div class="composer-link-preview-content">
          <div class="composer-link-preview-header">
            <span class="composer-link-preview-badge">${f("externalLink",11)} ${R(k)}</span>
          </div>
          <div class="composer-link-preview-loading-text">Obteniendo informaci\xF3n del enlace...</div>
        </div>
        <button type="button" class="composer-link-preview-close js-dismiss-link-preview" title="Quitar vista previa">
          ${f("close",14)}
        </button>
      </div>
    `,ee.querySelector(".js-dismiss-link-preview")?.addEventListener("click",L=>{L.stopPropagation(),Be=h,Se="",ee.style.display="none",ee.innerHTML="",Z?.focus()}),fetch(`/api/link-preview?url=${encodeURIComponent(h)}`).then(L=>L.json()).then(L=>{Se===h&&L&&!L.error&&(jt.set(h,L),Pe(L,k,h))}).catch(()=>{})};Z?.addEventListener("input",()=>{j(),G(),Z&&(Z.style.height="auto",Z.style.height=`${Math.min(Z.scrollHeight,120)}px`),clearTimeout(Ve),Ve=setTimeout(Me,320)}),Z?.value.trim()&&Me(),document.addEventListener("click",l=>{if(!D||D.style.display==="none")return;let m=l.target;!D.contains(m)&&m.id!=="btn-trigger-slash-menu"&&m!==Z&&(D.style.display="none")}),Z?.addEventListener("keydown",l=>{if(D&&D.style.display!=="none"){let m=Array.from(w?.querySelectorAll(".slash-command-item")||[]);if(l.key==="Escape"){D.style.display="none";return}if(l.key==="ArrowDown"){l.preventDefault(),m.length>0&&(m[P]?.classList.remove("active"),P=(P+1)%m.length,m[P]?.classList.add("active"),m[P]?.scrollIntoView({block:"nearest"}));return}if(l.key==="ArrowUp"){l.preventDefault(),m.length>0&&(m[P]?.classList.remove("active"),P=(P-1+m.length)%m.length,m[P]?.classList.add("active"),m[P]?.scrollIntoView({block:"nearest"}));return}if(l.key==="Tab"||l.key==="Enter"&&!l.shiftKey){l.preventDefault();let h=m[P]||m[0];if(h){let k=Number(h.getAttribute("data-qr-id")),E=e.quickReplies.find(L=>L.id===k);if(E){q(E);return}}}}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),l.isComposing||l.keyCode===229)return;_e?.requestSubmit()}});let mt=async l=>{let m=l.clipboardData?.items;if(!(!m||m.length===0)){for(let h=0;h<m.length;h++){let k=m[h];if(k.type.indexOf("image")!==-1||k.kind==="file"&&k.type.startsWith("image/")){let E=k.getAsFile();if(E){l.preventDefault();try{let L=await Xt(E);e.pendingAttachment={media_type:"image",media_url:L,media_filename:E.name||`captura_${Date.now()}.png`,media_mimetype:E.type||"image/png"},o(),document.getElementById("chat-composer-input")?.focus(),C("Imagen pegada (Ctrl + V)","Captura adjuntada lista para enviar.","info")}catch(L){C("Error al procesar imagen pegada",L.message,"danger")}return}}}setTimeout(Me,80)}};Z?.addEventListener("paste",mt),_e?.addEventListener("submit",async l=>{if(l.preventDefault(),!le)return;if(Se="",Be="",ee&&(ee.style.display="none",ee.innerHTML=""),document.getElementById("btn-chat-action")?.classList.contains("is-mic")&&!e.pendingAttachment&&!Z?.value.trim()){pe();return}let k=Z?.value.trim()||"",E=e.pendingAttachment;if(!k&&!E){Z?.focus();return}Z&&(Z.value="",Z.style.height="auto",Z.focus()),e.pendingAttachment=null,D&&(D.style.display="none"),G();let L=e.replyingTo?.id||null,X=e.replyingTo?.sender||"",ae=e.replyingTo?.body||"",re=e.replyingTo?.media_url||"",he=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let oe=`/api/inbox/conversations/${le.id}/messages`,J={body:k,media_type:E?.media_type||"none",media_url:E?.media_url||"",media_filename:E?.media_filename||"",media_mimetype:E?.media_mimetype||"",reply_to_id:L,reply_to_sender:X,reply_to_body:ae,reply_to_media_url:re,reply_to_media_type:he},de=!!(E&&E.media_url.length>7e5),Ue=de?Zi(E?.media_filename||"archivo"):null,Ge;try{Ge=de?await es(oe,J,je=>Ue?.update(je)):await n(oe,{method:"POST",body:JSON.stringify(J)})}finally{Ue?.done()}if(Ge?.message?.id&&(e.lastSentMessageId=Ge.message.id),await a(),e.lastSentMessageId){let je=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);je&&(je.scrollIntoView({behavior:"smooth",block:"end"}),je.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{je.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===Ge?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(oe){C("Error al enviar mensaje",oe.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}),document.querySelectorAll(".js-reply-msg").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let h=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",L=l.getAttribute("data-media-type")||"none",X=l.getAttribute("data-media-url")||"";if(!h)return;e.replyingTo={id:h,sender:k,body:E,media_type:L,media_url:X},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".chat-msg-row").forEach(l=>{l.addEventListener("dblclick",m=>{m.stopPropagation();let h=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"Contacto",E=l.getAttribute("data-body")||"",L=l.getAttribute("data-media-type")||"none",X=l.getAttribute("data-media-url")||"";if(!h)return;e.replyingTo={id:h,sender:k,body:E,media_type:L,media_url:X},o(),document.getElementById("chat-composer-input")?.focus()})}),document.querySelectorAll(".js-jump-to-reply").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let h=l.getAttribute("data-target-id");if(!h)return;let k=document.querySelector(`.chat-msg-row[data-id="${h}"]`);k?(k.scrollIntoView({behavior:"smooth",block:"center"}),k.classList.remove("chat-msg-highlight-pulse"),k.offsetWidth,k.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{k.classList.remove("chat-msg-highlight-pulse")},2600)):C("Mensaje citado","El mensaje original se encuentra en el historial anterior.","info")})}),document.querySelectorAll(".js-forward-msg").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();let h=Number(l.getAttribute("data-id")),k=l.getAttribute("data-sender")||"",E=l.getAttribute("data-body")||"",L=l.getAttribute("data-media-type")||"none",X=l.getAttribute("data-media-url")||"",ae=l.getAttribute("data-media-filename")||"";h&&Mn({messageId:h,sender:k,body:E,mediaType:L,mediaUrl:X,mediaFilename:ae,sub:e,apiFetch:n,refreshInbox:a})})});let at=document.getElementById("chat-messages-scroller");at&&at.addEventListener("contextmenu",l=>{let h=l.target?.closest(".chat-msg-row");if(!h)return;l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".chat-msg-context-menu").forEach(ze=>ze.remove());let k=Number(h.getAttribute("data-id")),E=h.getAttribute("data-sender")||"",L=h.getAttribute("data-body")||"",X=h.getAttribute("data-media-type")||"none",ae=h.getAttribute("data-media-url")||"",re=h.getAttribute("data-media-filename")||"",he=h.getAttribute("data-is-incoming")==="true",oe=h.getAttribute("data-is-deleted")==="true";if(!k||oe)return;let J=document.createElement("div");J.className="chat-msg-context-menu";let de=!he&&!oe&&(X==="none"||!!L);J.innerHTML=`
        <button type="button" class="chat-context-menu-item js-ctx-copy">
          ${f("copy",14)}
          <span>Copiar mensaje</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-reply">
          ${f("cornerUpLeft",14)}
          <span>Responder</span>
        </button>
        <button type="button" class="chat-context-menu-item js-ctx-forward">
          ${f("forward",14)}
          <span>Reenviar</span>
        </button>
        ${de?`
          <button type="button" class="chat-context-menu-item js-ctx-edit">
            ${f("edit",14)}
            <span>Editar mensaje</span>
          </button>
        `:""}
        <div class="chat-context-menu-divider"></div>
        <button type="button" class="chat-context-menu-item danger js-ctx-delete">
          ${f("trash",14)}
          <span>Eliminar mensaje</span>
        </button>
      `,document.body.appendChild(J);let Ue=195,Ge=de?210:170,je=l.clientX,Re=l.clientY;je+Ue>window.innerWidth&&(je=window.innerWidth-Ue-12),Re+Ge>window.innerHeight&&(Re=window.innerHeight-Ge-12),J.style.left=`${Math.max(10,je)}px`,J.style.top=`${Math.max(10,Re)}px`;let Oe=()=>{J.remove(),document.removeEventListener("click",Qe),document.removeEventListener("keydown",At)},Qe=ze=>{J.contains(ze.target)||Oe()},At=ze=>{ze.key==="Escape"&&Oe()};setTimeout(()=>{document.addEventListener("click",Qe),document.addEventListener("keydown",At)},10),J.querySelector(".js-ctx-copy")?.addEventListener("click",async()=>{Oe();let ze=L||ae;if(ze)try{await navigator.clipboard.writeText(ze),C("Copiado","Contenido copiado al portapapeles.","info")}catch{C("Error","No se pudo copiar al portapapeles.","danger")}}),J.querySelector(".js-ctx-reply")?.addEventListener("click",()=>{Oe(),e.replyingTo={id:k,sender:E,body:L,media_type:X,media_url:ae},o(),document.getElementById("chat-composer-input")?.focus()}),J.querySelector(".js-ctx-forward")?.addEventListener("click",()=>{Oe(),Mn({messageId:k,sender:E,body:L,mediaType:X,mediaUrl:ae,mediaFilename:re,sub:e,apiFetch:n,refreshInbox:a})}),J.querySelector(".js-ctx-edit")?.addEventListener("click",()=>{Oe(),Qi({messageId:k,currentBody:L,sub:e,apiFetch:n,refreshInbox:a})}),J.querySelector(".js-ctx-delete")?.addEventListener("click",async()=>{if(Oe(),await Ht({title:"\xBFEliminar este mensaje?",description:"El mensaje se marcar\xE1 como eliminado para todos los participantes.",confirmLabel:"Eliminar Mensaje",cancelLabel:"Cancelar",danger:!0}))try{await n(`/api/inbox/messages/${k}`,{method:"DELETE"}),C("Mensaje eliminado","El mensaje ha sido eliminado correctamente.","info"),await a()}catch(tn){C("Error al eliminar",tn.message||"No se pudo eliminar el mensaje.","danger")}})}),document.querySelector(".js-cancel-reply")?.addEventListener("click",l=>{l.stopPropagation(),e.replyingTo=null,o(),document.getElementById("chat-composer-input")?.focus()});let xt=document.getElementById("chat-main-column"),_t=document.getElementById("chat-dropzone-overlay");if(xt&&_t){let l=0;xt.addEventListener("dragenter",m=>{m.preventDefault(),m.stopPropagation(),l++,_t.style.display="flex"}),xt.addEventListener("dragover",m=>{m.preventDefault(),m.stopPropagation()}),xt.addEventListener("dragleave",m=>{m.preventDefault(),m.stopPropagation(),l--,l<=0&&(l=0,_t.style.display="none")}),xt.addEventListener("drop",async m=>{m.preventDefault(),m.stopPropagation(),l=0,_t.style.display="none";let h=m.dataTransfer?.files;if(!h||h.length===0)return;let k=h[0];if(k.type.startsWith("image/")){let E=e.conversations.find(L=>L.id===e.selectedConversationId);an({imageFile:k,onSend:async L=>{if(!E)return;let X=e.replyingTo?.id||null,ae=e.replyingTo?.sender||"",re=e.replyingTo?.body||"",he=e.replyingTo?.media_url||"",oe=e.replyingTo?.media_type||"none";e.replyingTo=null;try{let J=await n(`/api/inbox/conversations/${E.id}/messages`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:L.caption||"",sender:"agent",media_type:"image",media_url:L.dataUrl,media_filename:L.filename,media_mimetype:"image/jpeg",reply_to_id:X,reply_to_sender:ae,reply_to_body:re,reply_to_media_url:he,reply_to_media_type:oe})});if(J?.message?.id&&(e.lastSentMessageId=J.message.id),await a(),e.lastSentMessageId){let de=document.querySelector(`.chat-msg-row[data-id="${e.lastSentMessageId}"]`);de&&(de.scrollIntoView({behavior:"smooth",block:"end"}),de.classList.add("chat-msg-highlight-pulse"),setTimeout(()=>{de.classList.remove("chat-msg-highlight-pulse"),e.lastSentMessageId===J?.message?.id&&(e.lastSentMessageId=null)},2600))}}catch(J){C("Error enviando imagen",J.message,"danger")}finally{document.getElementById("chat-composer-input")?.focus()}}});return}try{let E=await Xt(k);e.pendingAttachment={media_type:Pa(k.type),media_url:E,media_filename:k.name,media_mimetype:k.type||"application/octet-stream"},o(),document.getElementById("chat-composer-input")?.focus()}catch(E){C("Error adjuntando archivo",E.message,"danger")}})}document.getElementById("btn-open-broadcast-modal")?.addEventListener("click",Q),document.querySelectorAll(".js-open-media-lightbox").forEach(l=>{l.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation();let h=l.getAttribute("data-media-type")||"image",k=l.getAttribute("data-media-url")||"",E=l.getAttribute("data-media-title")||"Archivo adjunto";k&&Gi({mediaType:h,mediaUrl:k,mediaTitle:E})})});let qn=document.getElementById("chat-messages-scroller");qn&&Ji(qn,l=>{e.replyingTo=l,o(),document.getElementById("chat-composer-input")?.focus()}),document.getElementById("btn-request-notif-permission")?.addEventListener("click",async()=>{if(typeof Notification<"u")try{await Notification.requestPermission()==="granted"&&(C("Notificaciones activadas","Recibir\xE1s alertas en tiempo real de nuevos mensajes.","success"),Ga()),o()}catch{}}),document.getElementById("btn-dismiss-notif-banner")?.addEventListener("click",()=>{sessionStorage.setItem("nexus_dismiss_notif_banner","1");let l=document.getElementById("inbox-notification-banner");l&&(l.style.display="none")}),document.querySelectorAll(".js-opt-new-contact").forEach(l=>{l.addEventListener("click",()=>{S&&(S.style.display="none"),B&&(B.style.display="none"),Ki({sub:e,apiFetch:n,refreshInbox:a,rerender:o})})}),Di().catch(()=>{})}function Ya(t){let{sub:e,apiFetch:n,rerender:a}=t,i=e.connections||{};i&&(Fn({onReloadConnections:async()=>{let o=await n("/api/connections");e.connections=o.connections,a()},notify:(o,s)=>{C("Octuvia API",o,s==="error"?"danger":s==="success"?"success":"info")}}),Zt(),i.wa_active_mode==="qr"&&(Yt=window.setInterval(async()=>{if(!document.getElementById("wa-qr-live-panel")){Zt();return}try{let s=(await n("/api/connections")).connections,d=e.connections?.wa_qr_status,u=e.connections?.wa_qr_session_code;if(d!=="connected"&&s.wa_qr_status==="connected"){e.connections=s,C("\xA1WhatsApp Vinculado en Tiempo Real!",`Su dispositivo ${s.wa_qr_phone} se ha sincronizado exitosamente con el Servidor QR Interno.`,"success"),a();return}if(s.wa_qr_status!==d||s.wa_qr_session_code!==u){e.connections=s;let p=document.getElementById("wa-real-qr-img");p&&s.wa_qr_status==="awaiting_scan"&&s.wa_qr_session_code?.startsWith("data:image/")?p.src=s.wa_qr_session_code:a()}}catch{}},2200)),document.querySelectorAll(".js-select-wa-mode").forEach(o=>{o.addEventListener("click",async()=>{let s=o.getAttribute("data-mode");if(!(!s||i.wa_active_mode===s))try{let d=await n("/api/connections",{method:"PUT",body:JSON.stringify({wa_active_mode:s})});e.connections=d.connections,C(s==="qr"?"Modo Servidor QR Activado":"Modo WhatsApp Cloud API Activado",s==="qr"?"WhatsApp operar\xE1 mediante c\xF3digo QR interno (compatible con WhatsApp Normal y Business).":"WhatsApp operar\xE1 mediante Cloud API oficial con soporte de Mensajes Masivos y Chatbot.","info"),a()}catch(d){C("Error cambiando modalidad",d.message,"danger")}})}),document.getElementById("btn-wa-qr-generate")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;try{let d=document.getElementById("conn-wa-qr-phone")?.value,u=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"generate_qr",phone:d})});e.connections=u.connections,C("Nuevo C\xF3digo QR Oficial Generado","Abra WhatsApp o WhatsApp Business -> Dispositivos vinculados -> Vincular un dispositivo y escanee el c\xF3digo.","info"),a()}catch(d){C("Error generando QR",d.message,"danger"),s.disabled=!1}}),document.getElementById("btn-wa-qr-disconnect")?.addEventListener("click",async()=>{if(await Ht({title:"\xBFDesvincular sesi\xF3n QR de WhatsApp?",description:"El servidor interno dejar\xE1 de recibir mensajes hasta que vuelva a escanear un c\xF3digo QR.",confirmLabel:"S\xED, desvincular QR",danger:!0}))try{let s=await n("/api/connections/whatsapp-qr/action",{method:"POST",body:JSON.stringify({action:"disconnect"})});e.connections=s.connections,C("Sesi\xF3n QR cerrada","El dispositivo fue desvinculado.","warning"),a()}catch(s){C("Error al desconectar",s.message,"danger")}}),document.getElementById("btn-copy-webhook")?.addEventListener("click",o=>{let s=o.currentTarget.getAttribute("data-url")||"";navigator.clipboard?.writeText(s).catch(()=>{}),C("Webhook Copiado",`URL copiada al portapapeles: ${s}`,"info")}),document.querySelector(".js-verify-fb-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-fb-token")?.value?.trim(),u=document.getElementById("conn-fb-page-id")?.value?.trim(),p=document.getElementById("conn-fb-page-name")?.value?.trim();try{let r=await n("/api/connections/facebook/verify",{method:"POST",body:JSON.stringify({token:d,page_id:u,page_name:p})});e.connections=r.connections,C("Facebook Conectado y Verificado",`P\xE1gina "${r.pageName}" vinculada exitosamente. Se sincronizaron ${r.syncedConversations} chats y ${r.syncedMessages} mensajes.`,"success"),a()}catch(r){C("Error al verificar Facebook",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-fb-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/facebook/disconnect",{method:"POST"});e.connections=o.connections,C("Facebook Desconectado","La Fan Page fue desvinculada de la bandeja.","info"),a()}catch(o){C("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-ig-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-ig-username")?.value?.trim(),u=document.getElementById("conn-ig-id")?.value?.trim(),p=document.getElementById("conn-ig-token")?.value?.trim();try{let r=await n("/api/connections/instagram/verify",{method:"POST",body:JSON.stringify({username:d,account_id:u,token:p})});e.connections=r.connections,C("Instagram Conectado","Cuenta profesional de Instagram vinculada con \xE9xito.","success"),a()}catch(r){C("Error al verificar Instagram",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-ig-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/instagram/disconnect",{method:"POST"});e.connections=o.connections,C("Instagram Desconectado","La cuenta de Instagram fue desvinculada.","info"),a()}catch(o){C("Error al desconectar",o.message,"danger")}}),document.querySelector(".js-verify-tt-conn")?.addEventListener("click",async o=>{let s=o.currentTarget;s.disabled=!0;let d=document.getElementById("conn-tt-handle")?.value?.trim(),u=document.getElementById("conn-tt-key")?.value?.trim(),p=document.getElementById("conn-tt-token")?.value?.trim();try{let r=await n("/api/connections/tiktok/verify",{method:"POST",body:JSON.stringify({handle:d,client_key:u,token:p})});e.connections=r.connections,C("TikTok Conectado","Perfil comercial de TikTok vinculado con \xE9xito.","success"),a()}catch(r){C("Error al verificar TikTok",r.message,"danger"),s.disabled=!1}}),document.querySelector(".js-disconnect-tt-conn")?.addEventListener("click",async()=>{try{let o=await n("/api/connections/tiktok/disconnect",{method:"POST"});e.connections=o.connections,C("TikTok Desconectado","El perfil comercial de TikTok fue desvinculado.","info"),a()}catch(o){C("Error al desconectar",o.message,"danger")}}),document.getElementById("btn-save-all-connections")?.addEventListener("click",async()=>{let o=u=>document.getElementById(u)?.value?.trim(),s=u=>document.getElementById(u)?.checked,d={octuvia_enabled:s("octuvia-enabled-toggle")??i.octuvia_enabled,octuvia_api_key:o("octuvia-api-key")??i.octuvia_api_key,octuvia_base_url:o("octuvia-base-url")??i.octuvia_base_url,octuvia_webhook_secret:o("octuvia-webhook-secret")??i.octuvia_webhook_secret,octuvia_whatsapp_account_id:o("octuvia-wa-account-manual")||o("octuvia-wa-account")||i.octuvia_whatsapp_account_id,octuvia_facebook_account_id:o("octuvia-fb-account-manual")||o("octuvia-fb-account")||i.octuvia_facebook_account_id,octuvia_instagram_account_id:o("octuvia-ig-account-manual")||o("octuvia-ig-account")||i.octuvia_instagram_account_id,tt_account_handle:o("conn-tt-handle")??i.tt_account_handle,tt_client_key:o("conn-tt-key")??i.tt_client_key,tt_access_token:o("conn-tt-token")??i.tt_access_token,tt_sync_leads:s("conn-tt-leads")??i.tt_sync_leads};try{let u=await n("/api/connections",{method:"PUT",body:JSON.stringify(d)});e.connections=u.connections,C("Conexiones Omnicanal Guardadas","La configuraci\xF3n de Octuvia (WhatsApp, Messenger, Instagram) y TikTok se ha actualizado.","success"),a()}catch(u){C("Error guardando conexiones",u.message,"danger")}}))}var ge={connections:null,conversations:[],messages:[],quickReplies:[],tags:[],notes:[],users:[],selectedConversationId:null,channelFilter:"all",tagFilter:"",searchQuery:"",sideDrawerTab:"none",pendingAttachment:null,replyingTo:null,lastSentMessageId:null};function os(){try{let t=localStorage.getItem("turbonetwork_session");if(t){let e=JSON.parse(t);if(e&&e.token)return String(e.token)}}catch{}return""}async function en(t,e={}){let n=os(),a=localStorage.getItem("turbonetwork_active_tenant")||"",i={"Content-Type":"application/json",...e.headers||{}};n&&(i.Authorization=`Bearer ${n}`),a&&(i["x-tenant-id"]=a);let o=await fetch(t,{...e,headers:i,credentials:"include"}),s=await o.text(),d={};try{d=s?JSON.parse(s):{}}catch{d={error:s||"Error de respuesta del servidor"}}if(!o.ok)throw new Error(d.error||d.message||`Error HTTP ${o.status}`);return d}async function Za(){let t=ge.selectedConversationId,e=t?`/api/inbox?active_conv_id=${t}&msg_limit=${ge.messageLimit||250}`:"/api/inbox",n=await en(e);ge.conversations=n.conversations||[],ge.messages=n.messages||[],ge.connections=n.connections||null,ge.quickReplies=n.quickReplies||[],ge.tags=n.tags||[],ge.notes=n.notes||[],ge.users=n.users||[],!ge.selectedConversationId&&ge.conversations.length>0&&window.innerWidth>768&&(ge.selectedConversationId=ge.conversations[0].id)}function is(){let t=document.getElementById("nav-messages-badge");if(!t)return;let e=ge.conversations.reduce((n,a)=>n+Number(a.unread_count||0),0);e>0?(t.textContent=String(e),t.classList.remove("hidden")):(t.textContent="0",t.classList.add("hidden"))}function eo(t){t.classList.add("app-shell");let n=window.innerWidth<=768&&ge.selectedConversationId!==null;t.classList.toggle("mobile-in-chat",n),document.body.classList.toggle("mobile-chat-open",n)}var Qa=null;function Bn(){let t=document.getElementById("omnichannel-inbox-root");if(!t)return;eo(t);let e=document.getElementById("chat-messages-scroller"),n=!!e&&Qa===ge.selectedConversationId,a=e?.scrollTop??0,i=e?e.scrollHeight-e.scrollTop-e.clientHeight<120:!0,o=document.querySelector(".inbox-conversations-list")?.scrollTop??0,s=window.systemCurrencyCode||"PEN";t.innerHTML=Wa(ge,s,!0),is(),Xa({sub:ge,apiFetch:en,refreshInbox:async()=>{await Za(),Bn()},goToConnectionsTab:()=>{let p=window;typeof p.switchTab=="function"&&p.switchTab("settings"),typeof p.switchConfigSubTab=="function"&&p.switchConfigSubTab("connections"),setTimeout(()=>{no()},60)},rerender:()=>Bn()});let d=document.getElementById("chat-messages-scroller");if(d)if(!n||i){d.scrollTop=d.scrollHeight;let r=Date.now()+4e3,g=!0,b=()=>{g&&Date.now()<r&&(d.scrollTop=d.scrollHeight)};d.addEventListener("load",b,!0),d.addEventListener("loadedmetadata",b,!0);let y=()=>{g=!1};d.addEventListener("wheel",y,{passive:!0,once:!0}),d.addEventListener("touchmove",y,{passive:!0,once:!0})}else d.scrollTop=a;let u=document.querySelector(".inbox-conversations-list");u&&o>0&&(u.scrollTop=o),Qa=ge.selectedConversationId}function to(){let t=document.getElementById("omnichannel-connections-root");t&&(t.innerHTML=Va(ge.connections,!0),Ya({sub:ge,apiFetch:en,rerender:()=>to()}))}var An=!1;async function ss(t=!0){let e=document.getElementById("omnichannel-inbox-root");if(e){An||(e.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--text-muted,#94a3b8);font-size:13px;gap:10px;">
        <span>Cargando bandeja omnicanal...</span>
      </div>
    `);try{(t||!An)&&(await Za(),An=!0),Bn()}catch(n){e.innerHTML=`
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
    `}}}async function no(t=!0){let e=document.getElementById("omnichannel-connections-root");if(e)try{if(t||!ge.connections){let n=await en("/api/connections");ge.connections=n.connections}to()}catch(n){e.innerHTML=`
      <div class="pro-card" style="padding:18px;border-radius:14px;border:1px solid rgba(239,68,68,0.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="color:#ef4444;font-size:13px;">Error cargando conexiones omnicanal: ${n.message}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.TurboOmnichannel?.mountConnections(true)">Reintentar</button>
      </div>
    `}}window.addEventListener("resize",()=>{let t=document.getElementById("omnichannel-inbox-root");t&&!document.getElementById("tab-messages")?.classList.contains("hidden")?eo(t):document.body.classList.remove("mobile-chat-open")});window.TurboOmnichannel={mountInbox:ss,mountConnections:no,getState:()=>ge};})();
