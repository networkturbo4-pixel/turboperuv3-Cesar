"use strict";(()=>{function C(){try{let e=localStorage.getItem("turbonetwork_session");if(e){let i=JSON.parse(e);if(i&&i.token)return String(i.token)}}catch{}return""}function j(){let e=window;return(typeof e.activeTenantId=="string"&&e.activeTenantId.trim()?e.activeTenantId.trim():"")||localStorage.getItem("turbonetwork_active_tenant")||"turbonetwork"}async function v(e,i={}){let n=C(),a=j(),o={"Content-Type":"application/json",...i.headers||{}};n&&(o.Authorization=`Bearer ${n}`),a&&(o["x-tenant-id"]=a);let l=await fetch(e,{...i,headers:o}),d=await l.text(),m={};try{m=d?JSON.parse(d):{}}catch{m={raw:d}}if(!l.ok)throw new Error(m?.error||m?.message||`Error HTTP ${l.status}`);return m}var t={accounts:[],folders:[],messages:[],totalMessages:0,selectedAccountId:null,selectedFolderRole:"inbox",searchQuery:"",onlyUnread:!1,selectedMessageId:null,detail:null,showRemoteImages:!1,loadingList:!1,loadingDetail:!1,syncing:!1,drawerOpen:!1,composerOpen:!1,accountsModalOpen:!1,editingAccountId:null,composerAttachments:[],replyToMessageId:null,editingAvatarDataUrl:"",clearAccountAvatar:!1},M=null,N=null,O="";function s(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function x(e,i="info"){let n=window.showToast;typeof n=="function"?n(e,i):console.log(`[Mail ${i}]`,e)}function V(e){if(!e)return"";let i=new Date(e);if(isNaN(i.getTime()))return"";let n=new Date;return i.getFullYear()===n.getFullYear()&&i.getMonth()===n.getMonth()&&i.getDate()===n.getDate()?i.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString([],{day:"2-digit",month:"short"})}function F(e){return e?e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`:"0 B"}function K(e,i){let n=(e||i||"?").trim(),a=n.split(/\s+/);return a.length>=2?(a[0][0]+a[1][0]).toUpperCase():n.slice(0,2).toUpperCase()}function W(e){if(!e)return"";if(e.startsWith("/api/mail/")){let i=C(),n=j(),a=e.includes("?")?"&":"?";return`${e}${i?`${a}token=${encodeURIComponent(i)}`:""}${n?`&tenantId=${encodeURIComponent(n)}`:""}`}return e}function _(e,i,n,a,o="w-8 h-8 text-[11px]"){let l=W(n);return`
    <div class="${o} relative rounded-full shrink-0 overflow-hidden flex items-center justify-center font-bold text-white"
      style="background:${s(a||"#3b82f6")}">
      <span>${s(K(e,i))}</span>
      ${l?`<img src="${s(l)}" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover" onerror="this.remove()" />`:""}
    </div>
  `}function P(e){return t.folders.filter(i=>i.role===e&&(!t.selectedAccountId||i.account_id===t.selectedAccountId)).reduce((i,n)=>i+Number(n.unread_count||0),0)}function Y(){let e=t.folders.filter(n=>n.role==="inbox").reduce((n,a)=>n+Number(a.unread_count||0),0),i=document.getElementById("nav-mail-badge");i&&(e>0?(i.textContent=e>99?"99+":String(e),i.className="sidebar-text ml-auto px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-bold bg-blue-600 text-white"):(i.textContent=String(t.accounts.length||0),i.className="sidebar-text ml-auto px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-semibold bg-slate-200/60 dark:bg-white/5 text-slate-500 dark:text-slate-400"))}async function k(){let[e,i]=await Promise.all([v("/api/mail/accounts"),v("/api/mail/folders")]);t.accounts=e.accounts||[],t.folders=i.folders||[],Y()}async function I(){t.loadingList=!0,g();try{let e=new URLSearchParams;t.selectedAccountId&&e.set("accountId",String(t.selectedAccountId)),t.selectedFolderRole==="starred"?e.set("starred","1"):e.set("folder",t.selectedFolderRole),t.onlyUnread&&e.set("unread","1"),t.searchQuery.trim()&&e.set("q",t.searchQuery.trim()),e.set("limit","50");let i=await v(`/api/mail/messages?${e.toString()}`);t.messages=i.items||[],t.totalMessages=i.total||0}catch(e){x(e?.message||"Error cargando correos","error")}finally{t.loadingList=!1,g()}}async function X(e){t.selectedMessageId=e,t.loadingDetail=!0,t.showRemoteImages=!1,g();try{let i=await v(`/api/mail/messages/${e}`);if(t.detail=i,!i.message.is_read){await v(`/api/mail/messages/${e}`,{method:"PATCH",body:JSON.stringify({isRead:!0})}).catch(()=>{});let n=t.messages.find(a=>a.id===e);n&&(n.is_read=!0),i.message.is_read=!0,k().then(()=>g()).catch(()=>{})}}catch(i){x(i?.message||"No se pudo abrir el correo","error")}finally{t.loadingDetail=!1,g()}}async function Z(e,i,n){n?.stopPropagation();try{await v(`/api/mail/messages/${e}`,{method:"PATCH",body:JSON.stringify({isStarred:!i})});let a=t.messages.find(o=>o.id===e);a&&(a.is_starred=!i),t.detail?.message.id===e&&(t.detail.message.is_starred=!i),g()}catch(a){x(a?.message||"Error actualizando destacado","error")}}async function z(e,i){try{await v(`/api/mail/messages/${e}`,{method:"PATCH",body:JSON.stringify({moveToRole:i})}),x(i==="spam"?"Movido a Spam":i==="trash"?"Movido a Papelera":"Movido a Recibidos","success"),t.selectedMessageId===e&&(t.selectedMessageId=null,t.detail=null),await Promise.all([k(),I()])}catch(n){x(n?.message||"No se pudo mover el correo","error")}}async function ee(e,i=!1){try{await v(`/api/mail/messages/${e}${i?"?permanent=1":""}`,{method:"DELETE"}),x(i?"Correo eliminado definitivamente":"Correo enviado a la papelera","success"),t.selectedMessageId===e&&(t.selectedMessageId=null,t.detail=null),await Promise.all([k(),I()])}catch(n){x(n?.message||"Error eliminando correo","error")}}async function te(){if(!(t.syncing||t.accounts.length===0)){t.syncing=!0,g();try{let e=t.selectedAccountId?t.accounts.filter(n=>n.id===t.selectedAccountId):t.accounts,i=0;for(let n of e){let a=await v(`/api/mail/accounts/${n.id}/sync`,{method:"POST",body:"{}"});i+=Number(a.syncedMessages||0)}await Promise.all([k(),I()]),x(i>0?`${i} correo(s) sincronizados`:"Bandeja actualizada","success")}catch(e){x(e?.message||"Error al sincronizar","error")}finally{t.syncing=!1,g()}}}function ae(e){let i=Number(e?.syncedMessages||0);if(i<=0)return;try{let l=localStorage.getItem("turbonetwork_session");if(l&&e?.ownerUserId){let d=JSON.parse(l),m=Number(d?.id||d?.sub||0);if(m>0&&Number(e.ownerUserId)!==m)return}}catch{}let n=i===1?"Nuevo correo recibido":`${i} nuevos correos`,a=e?.latestMessage?`${e.latestMessage.from} \u2014 ${e.latestMessage.subject}`:"Tienes nuevos mensajes en tu bandeja de entrada.",o=window;if(typeof o.showSystemNotification=="function"?o.showSystemNotification({title:n,message:a,type:"info",onClick:()=>{typeof o.switchTab=="function"&&o.switchTab("mail")}}):x(`${n}: ${a}`,"info"),typeof Notification<"u"&&Notification.permission==="granted"&&document.hidden)try{new Notification(n,{body:a})}catch{}}function U(){N&&(N.close(),N=null);let e=C(),i=j();if(!e)return;let n=`/api/mail/events?token=${encodeURIComponent(e)}${i?`&tenantId=${encodeURIComponent(i)}`:""}`;try{N=new EventSource(n),N.addEventListener("mail",a=>{let o=null;try{o=a?.data?JSON.parse(a.data):null}catch{}o&&Number(o.syncedMessages||0)>0&&ae(o),k().then(()=>{if(M)return I()}).catch(()=>{})})}catch{}}function ie(){U(),k().catch(()=>{})}function A(e){if(t.accounts.length===0){x("Primero conecta una cuenta de correo.","info"),t.accountsModalOpen=!0,t.editingAccountId=null,g();return}t.composerOpen=!0,t.composerAttachments=[],t.replyToMessageId=e?.replyToMessageId||null,g(),setTimeout(()=>{let i=document.getElementById("mail-comp-account"),n=document.getElementById("mail-comp-to"),a=document.getElementById("mail-comp-cc"),o=document.getElementById("mail-comp-subject"),l=document.getElementById("mail-comp-editor"),d=e?.accountId||t.selectedAccountId||t.accounts[0]?.id;i&&d&&(i.value=String(d)),n&&(n.value=e?.to||""),a&&(a.value=e?.cc||""),o&&(o.value=e?.subject||"");let m=t.accounts.find(p=>p.id===Number(d)),u=e?.htmlBody||"";m&&m.signatureHtml&&(e?.isReply?m.signatureDefaultReply:m.signatureDefaultNew)&&(u=`${u?u+"<br>":"<p><br></p>"}<div class="tn-mail-signature-preview" style="border-top:1px solid #e2e8f0;padding-top:8px;margin-top:12px;">${m.signatureHtml}</div>`),l&&(l.innerHTML=u),(e?.to?l:n)?.focus()},30)}function le(){let e=P("inbox"),i=P("drafts"),n=P("spam"),a=t.drawerOpen||t.onlyUnread||t.selectedFolderRole==="drafts"||t.selectedFolderRole==="spam"||t.accounts.length>1,o=[{role:"inbox",label:"Recibidos",count:e},{role:"sent",label:"Enviados"},{role:"starred",label:"Destacados"},{role:"trash",label:"Papelera"}];return`
    <div class="mail-list-pane">
      <div class="px-4 pt-3.5 pb-3 mail-pane-header space-y-3">
        <!-- Fila 1: T\xEDtulo + Acciones r\xE1pidas -->
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-baseline gap-2 min-w-0">
            <h2 class="text-[19px] font-semibold tracking-[-0.02em] mail-title truncate">Correos</h2>
            <span class="text-xs tabular-nums mail-text-muted">${t.totalMessages}</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="mail-btn-sync" title="Sincronizar correos" aria-label="Sincronizar correos"
              class="mail-icon-btn w-8 h-8 ${t.syncing?"animate-spin":""}"
              style="${t.syncing?"color:var(--m-primary)":""}">
              <i class="ri-refresh-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-filter-toggle" title="Filtros y carpetas extra" aria-label="Filtros y carpetas extra"
              class="mail-icon-btn w-8 h-8 ${a&&t.drawerOpen?"active":""}">
              <i class="ri-equalizer-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-manage-accounts" title="Cuentas y firmas" aria-label="Configurar cuentas de correo"
              class="mail-icon-btn w-8 h-8">
              <i class="ri-settings-3-line text-[15px]" aria-hidden="true"></i>
            </button>
            <button type="button" id="mail-btn-compose"
              class="mail-btn-primary h-8 px-3 ml-1 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5">
              <i class="ri-edit-line text-[13.5px]" aria-hidden="true"></i>
              <span>Redactar</span>
            </button>
          </div>
        </div>

        <!-- Fila 2: Segmented Control limpio -->
        <div class="mail-segmented" role="tablist" aria-label="Carpetas principales">
          ${o.map(l=>{let d=t.selectedFolderRole===l.role;return`
                <button type="button" role="tab" aria-selected="${d?"true":"false"}" data-mail-folder="${l.role}"
                  class="mail-seg-btn ${d?"active":""}">
                  <span class="truncate">${l.label}</span>
                  ${l.count&&l.count>0?`<span class="mail-seg-badge">${l.count}</span>`:""}
                </button>
              `}).join("")}
        </div>

        <!-- Fila 3: Buscador minimalista -->
        <div class="relative">
          <i class="ri-search-line text-[14px] mail-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true"></i>
          <input type="search" id="mail-search-input" value="${s(t.searchQuery)}" placeholder="Buscar por remitente, asunto o texto..."
            class="mail-input w-full h-8 pl-8 pr-3 rounded-[9px] text-xs" />
        </div>

        <!-- Fila 4 (contextual): Selector de cuenta + filtros r\xE1pidos -->
        ${a?`<div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                 ${t.accounts.length>0?`<select id="mail-account-select" aria-label="Filtrar por cuenta"
                          class="mail-input h-[26px] px-2 rounded-full text-[11.5px] font-medium max-w-[165px] truncate">
                          <option value="all" ${t.selectedAccountId===null?"selected":""}>Todas las cuentas</option>
                          ${t.accounts.map(l=>`<option value="${l.id}" ${t.selectedAccountId===l.id?"selected":""}>${s(l.displayName||l.email)}${Number(l.unreadCount||0)>0?` (${l.unreadCount})`:""}</option>`).join("")}
                        </select>`:""}
                 <button type="button" id="mail-btn-unread-filter"
                   class="mail-filter-pill ${t.onlyUnread?"active":""}">
                   <i class="ri-mail-unread-line text-[12px]" aria-hidden="true"></i>
                   <span>No le\xEDdos</span>
                 </button>
                 <button type="button" data-mail-folder="drafts"
                   class="mail-filter-pill ${t.selectedFolderRole==="drafts"?"active":""}">
                   <span>Borradores</span>
                   ${i>0?`<span class="tabular-nums opacity-80">(${i})</span>`:""}
                 </button>
                 <button type="button" data-mail-folder="spam"
                   class="mail-filter-pill ${t.selectedFolderRole==="spam"?"active":""}">
                   <span>Spam</span>
                   ${n>0?`<span class="tabular-nums opacity-80">(${n})</span>`:""}
                 </button>
               </div>`:""}
      </div>

      <div class="flex-1 overflow-y-auto">
        ${t.accounts.length===0?`<div class="p-8 text-center flex flex-col items-center justify-center h-full min-h-[260px]">
                 <div class="w-11 h-11 rounded-xl mail-btn-subtle flex items-center justify-center mb-3.5 mail-text-muted">
                   <i class="ri-mail-line text-xl" aria-hidden="true"></i>
                 </div>
                 <p class="text-[14px] font-semibold mail-title">Sin cuentas conectadas</p>
                 <p class="text-xs mail-text-muted mt-1 max-w-[240px] leading-relaxed">Conecta tu buz\xF3n corporativo o Gmail para recibir y responder correos aqu\xED</p>
                 <button type="button" id="mail-empty-connect" class="mail-btn-primary mt-4 h-9 px-4 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5">
                   <i class="ri-add-line text-sm" aria-hidden="true"></i>
                   <span>Conectar cuenta</span>
                 </button>
               </div>`:t.loadingList&&t.messages.length===0?`<div class="p-8 text-center text-xs mail-text-muted flex items-center justify-center gap-2">
                   <i class="ri-loader-4-line animate-spin text-sm" aria-hidden="true"></i>
                   <span>Cargando correos...</span>
                 </div>`:t.messages.length===0?`<div class="p-8 text-center flex flex-col items-center justify-center h-full min-h-[220px]">
                     <i class="ri-inbox-2-line text-2xl mail-text-muted mb-2 opacity-60" aria-hidden="true"></i>
                     <p class="text-xs mail-text-muted">No hay correos en esta carpeta</p>
                   </div>`:t.messages.map(l=>{let d=t.selectedMessageId===l.id,m=l.from_name||l.from_email||"(desconocido)";return`
                        <div data-mail-open="${l.id}"
                          class="mail-msg-row group px-4 py-3.5 cursor-pointer flex gap-3 items-start ${d?"active":""}">
                          <div class="mail-avatar-wrap mt-0.5">
                            ${_(l.from_name,l.from_email,l.sender_avatar_url,l.account_color,"w-9 h-9 text-[11.5px]")}
                            ${l.is_read?"":'<span class="mail-unread-dot" aria-label="No le\xEDdo"></span>'}
                          </div>
                          <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[13.5px] truncate ${l.is_read?"font-medium mail-title opacity-90":"font-semibold mail-title"}">${s(m)}</span>
                              <span class="text-[11px] tabular-nums mail-text-muted shrink-0">${V(l.date)}</span>
                            </div>

                            <div class="flex items-center justify-between gap-2 mt-0.5">
                              <p class="text-[12.5px] truncate ${l.is_read?"font-normal mail-text-sec":"font-semibold mail-title"}">${s(l.subject)}</p>
                              ${l.is_read?"":'<span class="mail-new-pill shrink-0">Nuevo</span>'}
                            </div>

                            <div class="flex items-center justify-between gap-2 mt-1">
                              <p class="text-[12px] mail-text-muted truncate">${s(l.snippet||"Sin vista previa")}</p>
                              <div class="flex items-center gap-1.5 shrink-0">
                                ${l.has_attachments?'<span class="mail-text-muted" title="Tiene adjuntos"><i class="ri-attachment-2 text-[13px]" aria-hidden="true"></i></span>':""}
                                <button type="button" data-mail-star="${l.id}" data-starred="${l.is_starred?"1":"0"}" aria-label="Destacar"
                                  class="${l.is_starred?"text-amber-500 opacity-100":"mail-text-muted opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-amber-500"} transition-all">
                                  <i class="${l.is_starred?"ri-star-fill":"ri-star-line"} text-[13.5px]" aria-hidden="true"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      `}).join("")}
      </div>
    </div>
  `}function ne(){if(!t.selectedMessageId)return t.accounts.length===0?`
        <div class="mail-reader-pane items-center justify-center p-8">
          <div class="mail-empty-card w-full max-w-[440px] p-7 text-left space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-[10px] mail-btn-subtle flex items-center justify-center shrink-0" style="color:var(--m-primary)">
                <i class="ri-mail-send-line text-lg" aria-hidden="true"></i>
              </div>
              <div>
                <h3 class="text-[15px] font-semibold tracking-[-0.01em] mail-title">Bandeja de correo corporativo</h3>
                <p class="text-xs mail-text-muted mt-0.5">Centraliza tus buzones IMAP/SMTP en un solo espacio</p>
              </div>
            </div>

            <div class="space-y-3 pt-1 border-t mail-divider">
              <div class="flex items-start gap-2.5 pt-2">
                <i class="ri-flashlight-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Sincronizaci\xF3n en tiempo real</span>
                  <span class="mail-text-muted"> \u2014 compatible con Gmail, Outlook y servidores corporativos</span>
                </div>
              </div>
              <div class="flex items-start gap-2.5">
                <i class="ri-quill-pen-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Respuesta r\xE1pida y plantillas</span>
                  <span class="mail-text-muted"> \u2014 responde directo desde el lector o con formato completo</span>
                </div>
              </div>
              <div class="flex items-start gap-2.5">
                <i class="ri-shield-keyhole-line text-sm mt-0.5 shrink-0 mail-text-muted" aria-hidden="true"></i>
                <div class="text-xs leading-relaxed">
                  <span class="font-medium mail-title">Aislamiento por empresa</span>
                  <span class="mail-text-muted"> \u2014 credenciales cifradas y verificaci\xF3n SPF/DMARC integrada</span>
                </div>
              </div>
            </div>

            <div class="pt-1">
              <button type="button" id="mail-reader-connect" class="mail-btn-primary h-9 px-4 rounded-[9px] text-xs font-semibold inline-flex items-center gap-2">
                <i class="ri-add-line text-sm" aria-hidden="true"></i>
                <span>Conectar primera cuenta</span>
              </button>
            </div>
          </div>
        </div>
      `:`
      <div class="mail-reader-pane items-center justify-center text-center p-8">
        <div class="max-w-xs space-y-2.5">
          <div class="w-12 h-12 mx-auto rounded-2xl mail-btn-subtle flex items-center justify-center mail-text-muted mb-3">
            <i class="ri-mail-open-line text-2xl" aria-hidden="true"></i>
          </div>
          <p class="text-[15px] font-semibold mail-title">Selecciona un correo</p>
          <p class="text-xs mail-text-muted leading-relaxed">Haz clic en cualquier mensaje de la lista para leerlo y responder directamente desde aqu\xED.</p>
        </div>
      </div>
    `;if(t.loadingDetail||!t.detail)return`
      <div class="mail-reader-pane items-center justify-center text-xs mail-text-muted gap-2">
        <i class="ri-loader-4-line animate-spin text-base" aria-hidden="true"></i>
        <span>Cargando mensaje...</span>
      </div>
    `;let e=t.detail.message,i=t.detail.attachments||[],n=e.body_html_sanitized||`<pre class="whitespace-pre-wrap font-sans">${s(e.body_text)}</pre>`;t.showRemoteImages&&(n=n.replace(/data-blocked-src=(["'])([^"']+)\1\s+src=(["'])[^"']+\3/gi,'src="$2"'));let a=(e.to_list||[]).map(l=>l.name?`${l.name} <${l.address}>`:l.address).join(", "),o=e.from_name||e.from_email;return`
    <div class="mail-reader-pane">
      <!-- Barra superior minimalista de acciones con iconos -->
      <div class="mail-reader-toolbar">
        <button type="button" id="mail-mobile-back" class="md:hidden mail-icon-btn w-8 h-8 mr-1" title="Volver a la lista" aria-label="Volver">
          <i class="ri-arrow-left-line text-[17px]" aria-hidden="true"></i>
        </button>

        <button type="button" id="mail-btn-reply" class="mail-icon-btn w-8 h-8" title="Responder (editor completo)" aria-label="Responder">
          <i class="ri-reply-line text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-reply-all" class="mail-icon-btn w-8 h-8" title="Responder a todos" aria-label="Responder a todos">
          <i class="ri-reply-all-line text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-forward" class="mail-icon-btn w-8 h-8" title="Reenviar" aria-label="Reenviar">
          <i class="ri-share-forward-line text-[16px]" aria-hidden="true"></i>
        </button>

        <span class="mail-toolbar-sep" aria-hidden="true"></span>

        <button type="button" data-mail-star="${e.id}" data-starred="${e.is_starred?"1":"0"}"
          class="mail-icon-btn w-8 h-8 ${e.is_starred?"text-amber-500":""}"
          title="${e.is_starred?"Quitar de destacados":"Destacar"}" aria-label="Destacar">
          <i class="${e.is_starred?"ri-star-fill":"ri-star-line"} text-[16px]" aria-hidden="true"></i>
        </button>
        <button type="button" id="mail-btn-toggle-unread" class="mail-icon-btn w-8 h-8" title="Marcar como no le\xEDdo" aria-label="Marcar como no le\xEDdo">
          <i class="ri-mail-unread-line text-[16px]" aria-hidden="true"></i>
        </button>
        ${e.folder_role!=="spam"?`<button type="button" id="mail-btn-spam" class="mail-icon-btn warn w-8 h-8" title="Mover a Spam" aria-label="Mover a Spam">
                 <i class="ri-spam-2-line text-[16px]" aria-hidden="true"></i>
               </button>`:`<button type="button" id="mail-btn-not-spam" class="mail-icon-btn w-8 h-8 text-emerald-600 dark:text-emerald-400" title="No es spam (mover a Recibidos)" aria-label="No es spam">
                 <i class="ri-inbox-unarchive-line text-[16px]" aria-hidden="true"></i>
               </button>`}
        <button type="button" id="mail-btn-delete" class="mail-icon-btn danger w-8 h-8"
          title="${e.folder_role==="trash"?"Eliminar definitivamente":"Mover a papelera"}"
          aria-label="${e.folder_role==="trash"?"Eliminar definitivamente":"Mover a papelera"}">
          <i class="ri-delete-bin-line text-[16px]" aria-hidden="true"></i>
        </button>

        <div class="ml-auto flex items-center gap-2 text-[11.5px] mail-text-muted min-w-0">
          <span class="hidden sm:inline truncate max-w-[200px]" title="${s(e.account_email)}">${s(e.account_email)}</span>
        </div>
      </div>

      <!-- Contenido principal del correo -->
      <div class="flex-1 overflow-y-auto px-5 py-5 md:px-7 md:py-6 space-y-5">
        <!-- Remitente y fecha -->
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${_(e.from_name,e.from_email,e.sender_avatar_url,e.account_color,"w-10 h-10 text-xs")}
            <div class="min-w-0">
              <div class="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13.5px]">
                <span class="font-semibold mail-title">${s(e.from_name||e.from_email)}</span>
                ${e.from_name?`<span class="text-xs mail-text-muted">\xB7 ${s(e.from_email)}</span>`:""}
              </div>
              <div class="text-xs mail-text-muted mt-0.5 truncate">Para: ${s(a||e.account_email)}</div>
            </div>
          </div>
          <div class="text-right shrink-0 text-xs tabular-nums mail-text-muted">
            ${new Date(e.date).toLocaleString()}
          </div>
        </div>

        <!-- Asunto editorial -->
        <h2 class="text-[20px] leading-snug font-semibold tracking-[-0.02em] mail-title">${s(e.subject)}</h2>

        ${e.has_remote_images&&!t.showRemoteImages?`<div class="px-3.5 py-2.5 rounded-[10px] bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-3 text-xs text-amber-700 dark:text-amber-300">
                 <span class="inline-flex items-center gap-2">
                   <i class="ri-image-line text-sm shrink-0" aria-hidden="true"></i>
                   <span>Se bloquearon im\xE1genes externas por privacidad</span>
                 </span>
                 <button type="button" id="mail-btn-show-images" class="h-7 px-2.5 rounded-lg bg-amber-600 text-white font-medium shrink-0">Mostrar im\xE1genes</button>
               </div>`:""}

        <div class="mail-html-body">${n}</div>

        ${i.length>0?`<div class="space-y-2 pt-1">
                 <div class="text-xs font-medium mail-text-muted">Adjuntos (${i.length})</div>
                 <div class="flex flex-wrap gap-2">
                   ${i.map(l=>`
                     <a href="/api/mail/messages/${e.id}/attachments/${l.id}?token=${encodeURIComponent(C())}"
                       target="_blank"
                       class="mail-btn-subtle flex items-center gap-2 px-3 py-2 rounded-[10px] text-xs">
                       <i class="ri-attachment-2 text-sm shrink-0 mail-text-muted" aria-hidden="true"></i>
                       <span class="font-medium truncate max-w-[190px] mail-title">${s(l.filename)}</span>
                       <span class="tabular-nums mail-text-muted">${F(l.size_bytes)}</span>
                     </a>
                   `).join("")}
                 </div>
               </div>`:""}
      </div>

      <!-- Respuesta r\xE1pida inline (1 clic sin salir del correo) -->
      <div class="mail-quick-reply">
        <div class="mail-quick-reply-box">
          <textarea id="mail-quick-reply-text" rows="2"
            placeholder="Responder r\xE1pido a ${s(o)}... (Ctrl+Enter para enviar)"
            class="mail-quick-reply-textarea"></textarea>
          <div class="px-2.5 pb-2 pt-1 flex items-center justify-between gap-2">
            <button type="button" id="mail-quick-reply-expand"
              class="mail-icon-btn h-7 px-2 text-[11.5px] font-medium gap-1.5" title="Abrir editor completo con formato y adjuntos">
              <i class="ri-fullscreen-line text-[13px]" aria-hidden="true"></i>
              <span>Editor completo</span>
            </button>
            <button type="button" id="mail-quick-reply-send"
              class="mail-btn-primary h-7 px-3 rounded-[8px] text-[11.5px] font-semibold inline-flex items-center gap-1.5">
              <i class="ri-send-plane-2-line text-[13px]" aria-hidden="true"></i>
              <span>Enviar respuesta</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function q(){return t.composerAttachments.map((e,i)=>`
    <span class="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[11px] flex items-center gap-1.5">
      ${s(e.filename)} (${F(e.size)})
      <button type="button" data-rm-att="${i}" class="font-bold hover:text-rose-500">\xD7</button>
    </span>
  `).join("")}function se(){return t.composerOpen?`
    <dialog id="mail-composer-dialog" class="mail-native-dialog" aria-labelledby="mail-comp-title">
      <div class="w-full h-full rounded-2xl sm:rounded-2xl mail-modal-card flex flex-col max-h-[92dvh] overflow-hidden">
        <div class="px-4 py-3 mail-pane-header flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" style="background:var(--m-primary)"></span>
            <h3 id="mail-comp-title" class="text-sm font-semibold mail-title">Nuevo correo</h3>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" id="mail-comp-expand" title="Ampliar / Reducir" aria-label="Ampliar" class="mail-toolbar-btn mail-text-muted"><i class="ri-fullscreen-line text-sm" aria-hidden="true"></i></button>
            <button type="button" id="mail-comp-close" aria-label="Cerrar" class="mail-toolbar-btn mail-text-muted"><i class="ri-close-line text-base" aria-hidden="true"></i></button>
          </div>
        </div>

        <div class="p-4 space-y-2.5 overflow-y-auto flex-1">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label for="mail-comp-account" class="text-[11px] font-semibold mail-text-muted">De (Cuenta)</label>
              <select id="mail-comp-account" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs">
                ${t.accounts.map(e=>`<option value="${e.id}">${s(e.displayName||e.email)} (${s(e.email)})</option>`).join("")}
              </select>
            </div>
            <div>
              <div class="flex items-center justify-between">
                <label for="mail-comp-to" class="text-[11px] font-semibold mail-text-muted">Para</label>
                <button type="button" id="mail-comp-toggle-cc" class="text-[10.5px] font-semibold text-blue-500 hover:underline">CC / CCO</button>
              </div>
              <input id="mail-comp-to" type="text" autofocus placeholder="destinatario@dominio.com" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
          </div>

          <div id="mail-comp-cc-row" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label for="mail-comp-cc" class="text-[11px] font-semibold mail-text-muted">CC</label>
              <input id="mail-comp-cc" type="text" placeholder="cc1@dominio.com, cc2@..." class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
            <div>
              <label for="mail-comp-bcc" class="text-[11px] font-semibold mail-text-muted">CCO (Oculto)</label>
              <input id="mail-comp-bcc" type="text" placeholder="cco@dominio.com" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div class="sm:col-span-2">
              <label for="mail-comp-subject" class="text-[11px] font-semibold mail-text-muted">Asunto</label>
              <input id="mail-comp-subject" type="text" placeholder="Asunto del correo" class="mail-input w-full mt-0.5 px-3 py-1.5 rounded-xl text-xs" />
            </div>
            <div>
              <label for="mail-comp-template" class="text-[11px] font-semibold mail-text-muted">Plantilla r\xE1pida</label>
              <select id="mail-comp-template" class="mail-input w-full mt-0.5 px-2.5 py-1.5 rounded-xl text-xs">
                <option value="">Insertar plantilla...</option>
                <option value="saludo">Saludo corporativo</option>
                <option value="soporte">Seguimiento t\xE9cnico</option>
                <option value="cobranza">Recordatorio de pago</option>
              </select>
            </div>
          </div>

          <div class="rounded-xl border mail-divider overflow-hidden">
            <div class="px-2 py-1.5 bg-slate-50 dark:bg-white/[0.04] border-b mail-divider flex flex-wrap items-center gap-1">
              <select id="mail-comp-block" title="Formato de bloque" class="mail-input px-1.5 py-1 rounded text-[11px]">
                <option value="P">P\xE1rrafo</option>
                <option value="H2">T\xEDtulo</option>
                <option value="H3">Subt\xEDtulo</option>
                <option value="BLOCKQUOTE">Cita</option>
              </select>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="bold" title="Negrita" class="mail-toolbar-btn font-bold">B</button>
              <button type="button" data-cmd="italic" title="Cursiva" class="mail-toolbar-btn italic">I</button>
              <button type="button" data-cmd="underline" title="Subrayado" class="mail-toolbar-btn underline">U</button>
              <button type="button" data-cmd="strikeThrough" title="Tachado" class="mail-toolbar-btn line-through">S</button>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <label title="Color de texto" class="mail-toolbar-btn cursor-pointer flex items-center gap-1">
                <span class="text-[11px] font-bold">A</span>
                <input type="color" id="mail-comp-forecolor" value="#1e293b" class="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer">
              </label>
              <label title="Resaltado" class="mail-toolbar-btn cursor-pointer flex items-center gap-1">
                <span class="text-[11px] px-1 rounded bg-amber-300 text-slate-900">ab</span>
                <input type="color" id="mail-comp-hilite" value="#fef08a" class="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer">
              </label>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="justifyLeft" title="Alinear izquierda" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h10M4 18h14"/></svg>
              </button>
              <button type="button" data-cmd="justifyCenter" title="Centrar" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M7 12h10M5 18h14"/></svg>
              </button>
              <button type="button" data-cmd="justifyRight" title="Alinear derecha" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M10 12h10M6 18h14"/></svg>
              </button>
              <span class="w-px h-4 bg-slate-300 dark:bg-white/15 mx-0.5"></span>
              <button type="button" data-cmd="insertUnorderedList" title="Lista con vi\xF1etas" class="mail-toolbar-btn">\u2022 Lista</button>
              <button type="button" data-cmd="insertOrderedList" title="Lista numerada" class="mail-toolbar-btn">1. Lista</button>
              <button type="button" data-cmd="insertHorizontalRule" title="L\xEDnea separadora" class="mail-toolbar-btn">\u2014</button>
              <button type="button" id="mail-comp-link" title="Insertar enlace" class="mail-toolbar-btn">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
              </button>
              <button type="button" data-cmd="removeFormat" title="Limpiar formato" class="mail-toolbar-btn">Limpiar</button>
            </div>
            <div id="mail-comp-editor" contenteditable="true" data-placeholder="Escribe tu mensaje aqu\xED o arrastra archivos" class="mail-editor-area"></div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <label class="cursor-pointer h-8 px-3 rounded-[9px] mail-btn-subtle text-xs font-medium inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 mail-text-muted" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>
              <span>Adjuntar archivos</span>
              <input type="file" id="mail-comp-files" multiple class="hidden" />
            </label>
            <div id="mail-comp-att-chips" class="flex flex-wrap items-center gap-1.5">
              ${q()}
            </div>
          </div>
        </div>

        <div class="px-4 py-3 border-t mail-divider flex items-center justify-between gap-2">
          <span class="text-[11px] mail-text-muted hidden sm:inline">Esc para cerrar</span>
          <div class="flex items-center gap-2 ml-auto">
            <button type="button" id="mail-comp-cancel" class="px-3.5 py-2 rounded-xl text-xs font-medium mail-btn-subtle">Cancelar</button>
            <button type="button" id="mail-comp-send" class="mail-btn-primary px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">Enviar correo</button>
          </div>
        </div>
      </div>
    </dialog>
  `:""}function oe(e){let i=s(e.name||"Tu Nombre"),n=s(e.role||""),a=s(e.company||""),o=s(e.phone||""),l=s(e.website||""),d=s(e.address||""),m=/^#[0-9a-f]{3,8}$/i.test(e.accent)?e.accent:"#2563eb",u=e.website?/^https?:\/\//i.test(e.website)?e.website:`https://${e.website}`:"",p=e.includeAvatar&&e.avatarUrl?`<td style="padding-right:14px;vertical-align:top;"><img src="${s(e.avatarUrl)}" alt="${i}" width="54" height="54" style="width:54px;height:54px;border-radius:10px;object-fit:cover;display:block;" /></td>`:"",$=[];o&&$.push(`<span style="color:#475569;">Tel: ${o}</span>`),l&&$.push(`<a href="${s(u)}" target="_blank" style="color:${m};text-decoration:none;font-weight:600;">${l}</a>`),d&&$.push(`<span style="color:#64748b;">${d}</span>`);let y=$.join(' <span style="color:#cbd5e1;">\xB7</span> ');return e.style==="minimal"?`<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;">
  <tr>
    ${p}
    <td style="vertical-align:top;">
      <div style="font-size:14px;font-weight:700;color:#111827;">${i}</div>
      ${n||a?`<div style="font-size:12px;color:#475569;margin-top:1px;">${n}${n&&a?" \u2014 ":""}<strong style="color:${m};">${a}</strong></div>`:""}
      ${y?`<div style="font-size:11.5px;margin-top:6px;padding-top:6px;border-top:1px solid #e2e8f0;">${y}</div>`:""}
    </td>
  </tr>
</table>`:e.style==="card"?`<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
  <tr>
    <td style="padding:12px 16px;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          ${p}
          <td style="vertical-align:top;">
            <div style="font-size:14px;font-weight:700;color:#0f172a;">${i}</div>
            ${n||a?`<div style="font-size:12px;color:${m};font-weight:600;">${n}${n&&a?" \xB7 ":""}${a}</div>`:""}
            ${y?`<div style="font-size:11.5px;margin-top:6px;">${y}</div>`:""}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`:e.style==="compact"?`<div style="font-family:'Space Grotesk',Arial,sans-serif;font-size:12.5px;line-height:1.5;color:#111827;">
  <strong style="color:#0f172a;">${i}</strong>${n?` <span style="color:#64748b;">| ${n}</span>`:""}${a?` <span style="color:${m};font-weight:600;">\xB7 ${a}</span>`:""}
  ${y?`<div style="font-size:11.5px;margin-top:2px;">${y}</div>`:""}
</div>`:`<table cellpadding="0" cellspacing="0" border="0" style="font-family:'Space Grotesk',Arial,sans-serif;font-size:13px;line-height:1.5;color:#111827;">
  <tr>
    ${p}
    <td style="border-left:3px solid ${m};padding-left:12px;vertical-align:top;">
      <div style="font-size:14.5px;font-weight:700;color:#0f172a;">${i}</div>
      ${n||a?`<div style="font-size:12px;color:#475569;margin-top:1px;">${n}${n&&a?" \xB7 ":""}<span style="color:${m};font-weight:600;">${a}</span></div>`:""}
      ${y?`<div style="font-size:11.5px;margin-top:6px;">${y}</div>`:""}
    </td>
  </tr>
</table>`}function re(){if(!t.accountsModalOpen)return"";let e=t.editingAccountId&&t.accounts.find(i=>i.id===t.editingAccountId)||null;return`
    <div class="fixed inset-0 z-[270] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-4">
      <div class="mail-accounts-modal-box">
        <!-- Header -->
        <div class="px-5 py-4 border-b mail-divider flex items-center justify-between gap-3 shrink-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0" style="background:var(--m-primary-tint);color:var(--m-primary)">
              <i class="ri-mail-settings-line text-[18px]" aria-hidden="true"></i>
            </div>
            <div class="min-w-0">
              <h3 class="text-[15px] font-semibold tracking-[-0.01em] mail-title truncate">Mis cuentas de correo</h3>
              <p class="text-xs mail-text-muted mt-0.5 truncate">Se vinculan autom\xE1ticamente a tu usuario y a la empresa activa</p>
            </div>
          </div>
          <button type="button" id="mail-acc-close" aria-label="Cerrar" class="mail-icon-btn w-8 h-8 shrink-0">
            <i class="ri-close-line text-[18px]" aria-hidden="true"></i>
          </button>
        </div>

        <!-- Body -->
        <div class="p-5 overflow-y-auto flex-1 space-y-5">
          ${t.accounts.length>0?`<div class="space-y-2.5">
                   <div class="flex items-center justify-between">
                     <span class="text-xs font-semibold mail-text-sec">Cuentas conectadas</span>
                     <button type="button" id="mail-acc-new" class="text-xs font-semibold mail-accent-link inline-flex items-center gap-1">
                       <i class="ri-add-line text-sm" aria-hidden="true"></i>
                       <span>Conectar otra cuenta</span>
                     </button>
                   </div>
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                     ${t.accounts.map(i=>`
                       <div class="p-3 rounded-xl border mail-divider flex items-center justify-between gap-2" style="background:var(--m-surface-subtle)">
                         <div class="min-w-0">
                           <div class="flex items-center gap-2">
                             <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${s(i.color)}"></span>
                             <span class="text-xs font-semibold mail-title truncate">${s(i.displayName||i.email)}</span>
                           </div>
                           <div class="text-[11px] mail-text-muted truncate mt-0.5">${s(i.email)}</div>
                         </div>
                         <div class="flex items-center gap-1 shrink-0">
                           <button type="button" data-acc-edit="${i.id}" class="mail-btn-subtle h-7 px-2.5 rounded-lg text-[11px] font-medium">Editar</button>
                           <button type="button" data-acc-del="${i.id}" class="mail-icon-btn danger w-7 h-7" title="Eliminar cuenta" aria-label="Eliminar cuenta">
                             <i class="ri-delete-bin-line text-sm" aria-hidden="true"></i>
                           </button>
                         </div>
                       </div>
                     `).join("")}
                   </div>
                 </div>`:""}

          <form id="mail-acc-form" class="space-y-4 ${t.accounts.length>0?"pt-4 border-t mail-divider":""}">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-semibold mail-title">
                ${e?`Editando cuenta: ${s(e.email)}`:"Conectar nueva cuenta (IMAP / SMTP)"}
              </span>
              <span class="text-[11px] mail-text-muted">Detecci\xF3n autom\xE1tica de servidor</span>
            </div>
            <div id="mail-acc-hint" class="hidden px-3 py-2 rounded-lg text-xs" style="background:var(--m-primary-tint);color:var(--m-primary)"></div>

            <!-- Identidad del buz\xF3n -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label for="mail-f-email" class="block text-[11.5px] font-medium mail-text-sec mb-1">Correo electr\xF3nico *</label>
                <input id="mail-f-email" type="email" required value="${s(e?.email||"")}" ${e?"readonly":""}
                  placeholder="soporte@tuempresa.com" class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-name" class="block text-[11.5px] font-medium mail-text-sec mb-1">Nombre visible</label>
                <input id="mail-f-name" type="text" value="${s(e?.displayName||"")}" placeholder="Soporte TurboNetwork"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-color" class="block text-[11.5px] font-medium mail-text-sec mb-1">Color identificador</label>
                <input id="mail-f-color" type="color" value="${s(e?.color||"#2563eb")}"
                  class="mail-input w-full h-9 p-1 rounded-[9px] cursor-pointer" />
              </div>
            </div>

            <!-- Credenciales -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="mail-f-user" class="block text-[11.5px] font-medium mail-text-sec mb-1">Usuario IMAP / SMTP</label>
                <input id="mail-f-user" type="text" value="${s(e?.username||"")}" placeholder="soporte@tuempresa.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-pass" class="block text-[11.5px] font-medium mail-text-sec mb-1">Contrase\xF1a ${e?"(dejar vac\xEDo para mantener)":"/ App Password *"}</label>
                <input id="mail-f-pass" type="password" ${e?"":"required"} placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
            </div>

            <!-- Servidores -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="col-span-2 sm:col-span-1">
                <label for="mail-f-imap-host" class="block text-[11.5px] font-medium mail-text-sec mb-1">Servidor IMAP *</label>
                <input id="mail-f-imap-host" type="text" required value="${s(e?.imapHost||"")}" placeholder="imap.gmail.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-imap-port" class="block text-[11.5px] font-medium mail-text-sec mb-1">Puerto IMAP</label>
                <input id="mail-f-imap-port" type="number" required value="${e?.imapPort||993}"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs tabular-nums" />
              </div>
              <div class="col-span-2 sm:col-span-1">
                <label for="mail-f-smtp-host" class="block text-[11.5px] font-medium mail-text-sec mb-1">Servidor SMTP *</label>
                <input id="mail-f-smtp-host" type="text" required value="${s(e?.smtpHost||"")}" placeholder="smtp.gmail.com"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs" />
              </div>
              <div>
                <label for="mail-f-smtp-port" class="block text-[11.5px] font-medium mail-text-sec mb-1">Puerto SMTP</label>
                <input id="mail-f-smtp-port" type="number" required value="${e?.smtpPort||465}"
                  class="mail-input w-full h-9 px-3 rounded-[9px] text-xs tabular-nums" />
              </div>
            </div>

            <div class="flex flex-wrap gap-5 text-xs mail-text-sec">
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input id="mail-f-imap-ssl" type="checkbox" class="rounded" ${e?e.imapSecure?"checked":"":"checked"} />
                <span>IMAP SSL/TLS</span>
              </label>
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input id="mail-f-smtp-ssl" type="checkbox" class="rounded" ${e?e.smtpSecure?"checked":"":"checked"} />
                <span>SMTP SSL/TLS (465)</span>
              </label>
            </div>

            <!-- Foto de perfil -->
            <div class="space-y-2 pt-3 border-t mail-divider">
              <label class="block text-[11.5px] font-medium mail-text-sec">Foto de perfil del buz\xF3n (opcional)</label>
              <div class="flex flex-wrap items-center gap-3">
                <div id="mail-f-avatar-preview">
                  ${_(e?.displayName,e?.email,t.clearAccountAvatar?"":t.editingAvatarDataUrl||e?.avatarUrl,e?.color||"#2563eb","w-10 h-10 text-xs")}
                </div>
                <label class="cursor-pointer h-8 px-3 rounded-[9px] mail-btn-subtle text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-image-add-line text-sm" aria-hidden="true"></i>
                  <span>Subir foto</span>
                  <input type="file" id="mail-f-avatar-file" accept="image/png,image/jpeg,image/webp,image/gif" class="hidden" />
                </label>
                ${e?.avatarUrl||t.editingAvatarDataUrl?'<button type="button" id="mail-f-avatar-clear" class="h-8 px-3 rounded-[9px] text-xs font-medium text-rose-500 hover:bg-rose-500/10 transition-colors">Quitar foto</button>':""}
              </div>
            </div>

            <!-- Constructor Visual de Firma + HTML -->
            <div class="space-y-3 pt-3 border-t mail-divider">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="block text-[12px] font-semibold mail-title">Constructor de firma de correo</span>
                  <span class="text-[11px] mail-text-muted">Dise\xF1a tu firma profesional y se adjuntar\xE1 autom\xE1ticamente a tus correos</span>
                </div>
                <div class="inline-flex rounded-lg p-0.5 border mail-divider" style="background:var(--m-surface-subtle)">
                  <button type="button" id="mail-sig-tab-builder" class="h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary">Constructor visual</button>
                  <button type="button" id="mail-sig-tab-html" class="h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec">C\xF3digo HTML</button>
                </div>
              </div>

              <!-- Panel Constructor Visual -->
              <div id="mail-sig-builder-panel" class="space-y-3 p-3.5 rounded-xl border mail-divider" style="background:var(--m-surface-subtle)">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Estilo de firma</label>
                    <select id="mail-sb-style" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs">
                      <option value="corporate">Corporativa (barra lateral)</option>
                      <option value="minimal">Minimalista</option>
                      <option value="card">Tarjeta moderna</option>
                      <option value="compact">Compacta (1 l\xEDnea)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Nombre en firma</label>
                    <input id="mail-sb-name" type="text" value="${s(e?.displayName||"")}" placeholder="Ej: C\xE9sar Mendoza" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Cargo / \xC1rea</label>
                    <input id="mail-sb-role" type="text" placeholder="Ej: Gerente de Operaciones" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Empresa</label>
                    <input id="mail-sb-company" type="text" placeholder="Ej: TurboNetwork Per\xFA S.A.C." class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Tel\xE9fono / WhatsApp</label>
                    <input id="mail-sb-phone" type="text" placeholder="Ej: +51 987 654 321" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Sitio web</label>
                    <input id="mail-sb-website" type="text" placeholder="Ej: turbonetwork.pe" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                  <div class="sm:col-span-2">
                    <label class="block text-[11px] font-medium mail-text-sec mb-1">Direcci\xF3n / Sede (opcional)</label>
                    <input id="mail-sb-address" type="text" placeholder="Ej: Av. Principal 450, Lima" class="mail-input w-full h-8 px-2.5 rounded-lg text-xs" />
                  </div>
                  <div class="flex items-center justify-between gap-2">
                    <label class="inline-flex items-center gap-1.5 text-[11px] mail-text-sec cursor-pointer">
                      <input id="mail-sb-avatar" type="checkbox" class="rounded" ${e?.avatarUrl?"checked":""} />
                      <span>Usar foto</span>
                    </label>
                    <button type="button" id="mail-sb-apply" class="mail-btn-subtle h-8 px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1">
                      <i class="ri-magic-line text-xs" aria-hidden="true"></i>
                      <span>Generar firma</span>
                    </button>
                  </div>
                </div>

                <!-- Vista previa en vivo -->
                <div class="space-y-1">
                  <span class="block text-[10.5px] font-medium mail-text-muted">Vista previa en el correo</span>
                  <div id="mail-sb-preview" class="p-3.5 rounded-lg bg-white text-slate-900 border border-slate-200 overflow-x-auto min-h-[60px]">
                    ${e?.signatureHtml||'<span style="color:#94a3b8;font-size:12px;">Completa tus datos arriba para previsualizar tu firma...</span>'}
                  </div>
                </div>
              </div>

              <!-- Panel C\xF3digo HTML -->
              <div id="mail-sig-html-panel" class="hidden space-y-1.5">
                <label for="mail-f-sig" class="block text-[11.5px] font-medium mail-text-sec">C\xF3digo HTML de la firma</label>
                <textarea id="mail-f-sig" rows="4" placeholder="<p><strong>Equipo Soporte</strong><br>TurboNetwork ISP</p>"
                  class="mail-input w-full px-3 py-2 rounded-[9px] text-xs font-mono">${s(e?.signatureHtml||"")}</textarea>
              </div>

              <div class="flex flex-wrap gap-5 text-xs mail-text-sec">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input id="mail-f-sig-new" type="checkbox" class="rounded" ${e?e.signatureDefaultNew?"checked":"":"checked"} />
                  <span>Incluir firma en correos nuevos</span>
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input id="mail-f-sig-reply" type="checkbox" class="rounded" ${e?e.signatureDefaultReply?"checked":"":"checked"} />
                  <span>Incluir firma en respuestas</span>
                </label>
              </div>
            </div>

            <div id="mail-acc-dns-box" class="hidden p-3 rounded-[10px] border mail-divider text-xs space-y-1" style="background:var(--m-surface-subtle)"></div>

            <!-- Footer de acciones -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t mail-divider">
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="mail-acc-test" class="mail-btn-subtle h-9 px-3.5 rounded-[9px] text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-plug-line text-sm" aria-hidden="true"></i>
                  <span>Probar conexi\xF3n</span>
                </button>
                <button type="button" id="mail-acc-dns-check" class="mail-btn-subtle h-9 px-3.5 rounded-[9px] text-xs font-medium inline-flex items-center gap-1.5">
                  <i class="ri-shield-check-line text-sm" aria-hidden="true"></i>
                  <span>Verificar SPF / DMARC</span>
                </button>
              </div>
              <button type="submit" class="mail-btn-primary h-9 px-5 rounded-[9px] text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
                <i class="ri-check-line text-sm" aria-hidden="true"></i>
                <span>${e?"Guardar cambios":"Conectar y Guardar"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `}function ce(){if(!M)return;M.querySelectorAll("[data-mail-folder]").forEach(a=>{a.onclick=()=>{t.selectedFolderRole=a.dataset.mailFolder||"inbox",t.selectedMessageId=null,t.detail=null,t.drawerOpen=!1,I()}}),M.querySelectorAll("[data-mail-account]").forEach(a=>{a.onclick=()=>{let o=a.dataset.mailAccount;t.selectedAccountId=o==="all"?null:Number(o),t.selectedMessageId=null,t.detail=null,t.drawerOpen=!1,I()}}),M.querySelectorAll("[data-mail-open]").forEach(a=>{a.onclick=()=>X(Number(a.dataset.mailOpen))}),M.querySelectorAll("[data-mail-star]").forEach(a=>{a.onclick=o=>Z(Number(a.dataset.mailStar),a.dataset.starred==="1",o)});let e=(a,o)=>{let l=document.getElementById(a);l&&(l.onclick=o)};e("mail-btn-compose",()=>A()),e("mail-btn-filter-toggle",()=>{t.drawerOpen=!t.drawerOpen,g()}),e("mail-mobile-back",()=>{t.selectedMessageId=null,t.detail=null,g()}),e("mail-btn-sync",()=>te()),e("mail-btn-unread-filter",()=>{t.onlyUnread=!t.onlyUnread,I()}),e("mail-btn-manage-accounts",()=>{t.accountsModalOpen=!0,t.editingAccountId=null,g()}),e("mail-empty-connect",()=>{t.accountsModalOpen=!0,t.editingAccountId=null,g()}),e("mail-reader-connect",()=>{t.accountsModalOpen=!0,t.editingAccountId=null,g()});let i=document.getElementById("mail-account-select");i&&(i.onchange=()=>{t.selectedAccountId=i.value==="all"?null:Number(i.value),t.selectedMessageId=null,t.detail=null,I()});let n=document.getElementById("mail-search-input");if(n&&(n.onkeydown=a=>{a.key==="Enter"&&(t.searchQuery=n.value,I())},n.onsearch=()=>{n.value!==t.searchQuery&&(t.searchQuery=n.value,I())}),t.detail){let a=t.detail.message;e("mail-btn-show-images",()=>{t.showRemoteImages=!0,g()}),e("mail-btn-toggle-unread",async()=>{await v(`/api/mail/messages/${a.id}`,{method:"PATCH",body:JSON.stringify({isRead:!1})});let u=t.messages.find(p=>p.id===a.id);u&&(u.is_read=!1),a.is_read=!1,await k(),g()}),e("mail-btn-spam",()=>z(a.id,"spam")),e("mail-btn-not-spam",()=>z(a.id,"inbox")),e("mail-btn-delete",()=>ee(a.id,a.folder_role==="trash"));let o=`<br><br><blockquote style="border-left:2px solid #cbd5e1;padding-left:10px;color:#64748b;">El ${new Date(a.date).toLocaleString()}, ${s(a.from_name||a.from_email)} escribi\xF3:<br>${a.body_html_sanitized||s(a.body_text)}</blockquote>`;e("mail-btn-reply",()=>A({accountId:a.account_id,to:a.reply_to||a.from_email,subject:a.subject.toLowerCase().startsWith("re:")?a.subject:`Re: ${a.subject}`,htmlBody:o,replyToMessageId:a.id,isReply:!0})),e("mail-btn-reply-all",()=>{let u=[...a.to_list||[],...a.cc_list||[]].map(p=>p.address).filter(p=>p&&p.toLowerCase()!==a.account_email.toLowerCase()&&p.toLowerCase()!==a.from_email.toLowerCase());A({accountId:a.account_id,to:a.from_email,cc:u.join(", "),subject:a.subject.toLowerCase().startsWith("re:")?a.subject:`Re: ${a.subject}`,htmlBody:o,replyToMessageId:a.id,isReply:!0})}),e("mail-btn-forward",()=>A({accountId:a.account_id,subject:a.subject.toLowerCase().startsWith("fwd:")?a.subject:`Fwd: ${a.subject}`,htmlBody:o,isReply:!0}));let l=document.getElementById("mail-quick-reply-text"),d=document.getElementById("mail-quick-reply-send"),m=async()=>{let u=(l?.value||"").trim();if(!u){l?.focus();return}d&&(d.disabled=!0,d.style.opacity="0.65");try{let p=`<p>${s(u).replace(/\n/g,"<br>")}</p>${o}`;await v("/api/mail/send",{method:"POST",body:JSON.stringify({accountId:a.account_id,to:a.reply_to||a.from_email,subject:a.subject.toLowerCase().startsWith("re:")?a.subject:`Re: ${a.subject}`,html:p,replyToMessageId:a.id,includeSignature:!0})}),l&&(l.value=""),x("Respuesta enviada correctamente","success"),await I()}catch(p){x(p?.message||"No se pudo enviar la respuesta","error")}finally{d&&(d.disabled=!1,d.style.opacity="1")}};d&&(d.onclick=m),l&&(l.onkeydown=u=>{(u.ctrlKey||u.metaKey)&&u.key==="Enter"&&(u.preventDefault(),m())}),e("mail-quick-reply-expand",()=>{let u=(l?.value||"").trim(),p=u?`<p>${s(u).replace(/\n/g,"<br>")}</p>${o}`:o;A({accountId:a.account_id,to:a.reply_to||a.from_email,subject:a.subject.toLowerCase().startsWith("re:")?a.subject:`Re: ${a.subject}`,htmlBody:p,replyToMessageId:a.id,isReply:!0})})}if(t.composerOpen){let a=document.getElementById("mail-composer-dialog");if(a&&!a.open){try{a.showModal()}catch{}a.addEventListener("close",()=>{t.composerOpen&&(t.composerOpen=!1,g())})}let o=()=>{t.composerOpen=!1,a?.open&&a.close(),g()};e("mail-comp-close",o),e("mail-comp-cancel",o),e("mail-comp-expand",()=>{a?.classList.toggle("mail-composer-expanded")}),e("mail-comp-toggle-cc",()=>{document.getElementById("mail-comp-cc-row")?.classList.toggle("hidden")}),M.querySelectorAll("[data-cmd]").forEach(b=>{b.onclick=()=>{document.execCommand(b.dataset.cmd||"",!1),document.getElementById("mail-comp-editor")?.focus()}});let l=document.getElementById("mail-comp-block");l&&(l.onchange=()=>{document.execCommand("formatBlock",!1,`<${l.value}>`),document.getElementById("mail-comp-editor")?.focus()});let d=document.getElementById("mail-comp-forecolor");d&&(d.onchange=()=>document.execCommand("foreColor",!1,d.value));let m=document.getElementById("mail-comp-hilite");m&&(m.onchange=()=>document.execCommand("hiliteColor",!1,m.value));let u=document.getElementById("mail-comp-template");u&&(u.onchange=()=>{let b=document.getElementById("mail-comp-editor"),h=document.getElementById("mail-comp-subject");if(!b)return;let c={saludo:{subject:"Comunicaci\xF3n importante - TurboNetwork",body:"<p>Estimado(a) cliente,</p><p>Esperamos que se encuentre muy bien. Nos comunicamos con usted para brindarle la siguiente informaci\xF3n:</p><p><br></p>"},soporte:{subject:"Actualizaci\xF3n de soporte t\xE9cnico",body:"<p>Hola,</p><p>Hemos revisado su reporte t\xE9cnico y nuestro equipo ya se encuentra trabajando en su solicitud. Le mantendremos informado por este medio.</p>"},cobranza:{subject:"Recordatorio de estado de cuenta",body:"<p>Estimado(a) cliente,</p><p>Le recordamos amablemente que su recibo del servicio de internet se encuentra pr\xF3ximo a vencer. Puede realizar el pago y enviarnos su comprobante respondiendo a este correo.</p>"}}[u.value];c&&(h&&!h.value.trim()&&(h.value=c.subject),b.innerHTML=c.body+b.innerHTML,u.value="")}),e("mail-comp-link",()=>{let b=prompt("URL del enlace (https://...):");b&&document.execCommand("createLink",!1,b)});let p=()=>{let b=document.getElementById("mail-comp-att-chips");b&&(b.innerHTML=q(),b.querySelectorAll("[data-rm-att]").forEach(h=>{h.onclick=()=>{t.composerAttachments.splice(Number(h.dataset.rmAtt),1),p()}}))},$=async b=>{for(let h of b){let r=await new Promise((c,f)=>{let w=new FileReader;w.onload=()=>{let E=String(w.result||"");c(E.includes(",")?E.split(",")[1]:E)},w.onerror=()=>f(w.error),w.readAsDataURL(h)});t.composerAttachments.push({filename:h.name,contentBase64:r,contentType:h.type||"application/octet-stream",size:h.size})}p()},y=document.getElementById("mail-comp-files");y&&(y.onchange=async()=>{await $(Array.from(y.files||[])),y.value=""});let T=document.getElementById("mail-comp-editor");T&&(T.ondragover=b=>{b.preventDefault()},T.ondrop=async b=>{b.dataTransfer?.files?.length&&(b.preventDefault(),await $(Array.from(b.dataTransfer.files)))}),p(),e("mail-comp-send",async()=>{let b=Number(document.getElementById("mail-comp-account").value),h=document.getElementById("mail-comp-to").value,r=document.getElementById("mail-comp-cc")?.value||"",c=document.getElementById("mail-comp-bcc")?.value||"",f=document.getElementById("mail-comp-subject").value,w=document.getElementById("mail-comp-editor").innerHTML;try{await v("/api/mail/send",{method:"POST",body:JSON.stringify({accountId:b,to:h,cc:r,bcc:c,subject:f,html:w,replyToMessageId:t.replyToMessageId||void 0,includeSignature:!1,attachments:t.composerAttachments})}),t.composerOpen=!1,a?.open&&a.close(),x("Correo enviado correctamente","success"),await I()}catch(E){x(E?.message||"No se pudo enviar el correo","error")}})}if(t.accountsModalOpen){e("mail-acc-close",()=>{t.accountsModalOpen=!1,t.editingAvatarDataUrl="",t.clearAccountAvatar=!1,g()}),e("mail-acc-new",()=>{t.editingAccountId=null,t.editingAvatarDataUrl="",t.clearAccountAvatar=!1,g()}),M.querySelectorAll("[data-acc-edit]").forEach(r=>{r.onclick=()=>{t.editingAccountId=Number(r.dataset.accEdit),t.editingAvatarDataUrl="",t.clearAccountAvatar=!1,g()}}),M.querySelectorAll("[data-acc-del]").forEach(r=>{r.onclick=async()=>{confirm("\xBFEliminar esta cuenta y sus correos sincronizados en este tenant?")&&(await v(`/api/mail/accounts/${r.dataset.accDel}`,{method:"DELETE"}),t.editingAccountId===Number(r.dataset.accDel)&&(t.editingAccountId=null),await k(),await I(),x("Cuenta eliminada","success"))}});let a=document.getElementById("mail-f-email");a&&!t.editingAccountId&&(a.onblur=async()=>{let r=a.value.trim();if(r.includes("@"))try{let c=await v(`/api/mail/accounts/autodetect?email=${encodeURIComponent(r)}`),f=document.getElementById("mail-f-user"),w=document.getElementById("mail-f-imap-host"),E=document.getElementById("mail-f-imap-port"),L=document.getElementById("mail-f-imap-ssl"),S=document.getElementById("mail-f-smtp-host"),B=document.getElementById("mail-f-smtp-port"),R=document.getElementById("mail-f-smtp-ssl"),H=document.getElementById("mail-acc-hint");f&&!f.value&&(f.value=r),w&&(w.value=c.imapHost||""),E&&(E.value=String(c.imapPort||993)),L&&(L.checked=!!c.imapSecure),S&&(S.value=c.smtpHost||""),B&&(B.value=String(c.smtpPort||465)),R&&(R.checked=!!c.smtpSecure),H&&c.hint&&(H.textContent=c.hint,H.classList.remove("hidden"))}catch{}});let o=()=>({email:document.getElementById("mail-f-email").value.trim(),displayName:document.getElementById("mail-f-name").value.trim(),color:document.getElementById("mail-f-color").value,username:document.getElementById("mail-f-user").value.trim(),password:document.getElementById("mail-f-pass").value,imapHost:document.getElementById("mail-f-imap-host").value.trim(),imapPort:Number(document.getElementById("mail-f-imap-port").value),imapSecure:document.getElementById("mail-f-imap-ssl").checked,smtpHost:document.getElementById("mail-f-smtp-host").value.trim(),smtpPort:Number(document.getElementById("mail-f-smtp-port").value),smtpSecure:document.getElementById("mail-f-smtp-ssl").checked,signatureHtml:document.getElementById("mail-f-sig").value,signatureDefaultNew:document.getElementById("mail-f-sig-new").checked,signatureDefaultReply:document.getElementById("mail-f-sig-reply").checked,avatarDataUrl:t.editingAvatarDataUrl||void 0,clearAvatar:t.clearAccountAvatar||void 0}),l=document.getElementById("mail-f-avatar-file");l&&(l.onchange=()=>{let r=l.files?.[0];if(!r)return;if(r.size>2*1024*1024){x("La imagen debe pesar menos de 2 MB","error");return}let c=new FileReader;c.onload=()=>{t.editingAvatarDataUrl=String(c.result||""),t.clearAccountAvatar=!1;let f=document.getElementById("mail-f-avatar-preview");f&&(f.innerHTML=_(document.getElementById("mail-f-name")?.value,document.getElementById("mail-f-email")?.value,t.editingAvatarDataUrl,document.getElementById("mail-f-color")?.value||"#3b82f6","w-11 h-11 text-sm"))},c.readAsDataURL(r)}),e("mail-f-avatar-clear",()=>{t.editingAvatarDataUrl="",t.clearAccountAvatar=!0;let r=document.getElementById("mail-f-avatar-preview");r&&(r.innerHTML=_(document.getElementById("mail-f-name")?.value,document.getElementById("mail-f-email")?.value,"",document.getElementById("mail-f-color")?.value||"#3b82f6","w-11 h-11 text-sm"))});let d=document.getElementById("mail-sig-tab-builder"),m=document.getElementById("mail-sig-tab-html"),u=document.getElementById("mail-sig-builder-panel"),p=document.getElementById("mail-sig-html-panel"),$=document.getElementById("mail-f-sig"),y=document.getElementById("mail-sb-preview"),T=r=>{u&&u.classList.toggle("hidden",r!=="builder"),p&&p.classList.toggle("hidden",r!=="html"),d&&(d.className=r==="builder"?"h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary":"h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec"),m&&(m.className=r==="html"?"h-7 px-2.5 rounded-md text-[11px] font-semibold mail-btn-primary":"h-7 px-2.5 rounded-md text-[11px] font-medium mail-text-sec")};d&&(d.onclick=()=>T("builder")),m&&(m.onclick=()=>T("html"));let b=(r=!1)=>{let c=document.getElementById("mail-sb-style")?.value||"corporate",f=document.getElementById("mail-sb-name")?.value.trim()||"",w=document.getElementById("mail-sb-role")?.value.trim()||"",E=document.getElementById("mail-sb-company")?.value.trim()||"",L=document.getElementById("mail-sb-phone")?.value.trim()||"",S=document.getElementById("mail-sb-website")?.value.trim()||"",B=document.getElementById("mail-sb-address")?.value.trim()||"",R=!!document.getElementById("mail-sb-avatar")?.checked,H=document.getElementById("mail-f-color")?.value||getComputedStyle(document.documentElement).getPropertyValue("--brand-primary").trim()||"#2563eb",G=t.editingAccountId?t.accounts.find(Q=>Q.id===t.editingAccountId):null,J=t.clearAccountAvatar?"":t.editingAvatarDataUrl||G?.avatarUrl||"";if(!f&&!w&&!E&&!L&&!S&&!B)return;let D=oe({style:c,name:f,role:w,company:E,phone:L,website:S,address:B,accent:H,avatarUrl:J,includeAvatar:R});$&&($.value=D),y&&(y.innerHTML=D),r&&x("Firma generada y aplicada","success")};["mail-sb-style","mail-sb-name","mail-sb-role","mail-sb-company","mail-sb-phone","mail-sb-website","mail-sb-address","mail-sb-avatar","mail-f-color"].forEach(r=>{let c=document.getElementById(r);c&&(c.addEventListener("input",()=>b(!1)),c.addEventListener("change",()=>b(!1)))}),$&&$.addEventListener("input",()=>{y&&(y.innerHTML=$.value||'<span style="color:#94a3b8;font-size:12px;">Sin firma</span>')}),e("mail-sb-apply",()=>b(!0)),e("mail-acc-dns-check",async()=>{let r=document.getElementById("mail-f-email")?.value.trim();if(!r||!r.includes("@")){x("Ingresa un correo v\xE1lido para verificar DNS","info");return}let c=document.getElementById("mail-acc-dns-box");c&&(c.classList.remove("hidden"),c.innerHTML=`<span class="mail-text-muted">Consultando SPF, DKIM y DMARC de ${s(r.split("@")[1])}...</span>`);try{let f=await v(`/api/mail/deliverability?email=${encodeURIComponent(r)}`);c&&(c.innerHTML=`
            <div class="font-bold mail-title">Diagn\xF3stico DNS (${s(f.domain)})</div>
            <div class="flex flex-wrap gap-2">
              <span class="${f.spf.ok?"text-emerald-500":"text-rose-500"}">SPF: ${f.spf.ok?"OK":"Falta"}</span>
              <span class="${f.dkim.ok?"text-emerald-500":"text-amber-500"}">DKIM: ${f.dkim.ok?"OK":"No detectado"}</span>
              <span class="${f.dmarc.ok?"text-emerald-500":"text-amber-500"}">DMARC: ${s(f.dmarc.policy)}</span>
            </div>
            ${(f.recommendations||[]).map(w=>`<div class="text-amber-500">\u2022 ${s(w)}</div>`).join("")}
          `)}catch(f){c&&(c.innerHTML=`<span class="text-rose-500">${s(f?.message||"Error consultando DNS")}</span>`)}}),e("mail-acc-test",async()=>{try{x("Probando conexi\xF3n IMAP/SMTP...","info");let r=await v("/api/mail/accounts/test",{method:"POST",body:JSON.stringify(o())});r.imapOk&&r.smtpOk?x(`Conexi\xF3n exitosa (${r.foldersCount} carpetas encontradas)`,"success"):x(r.error||"Fall\xF3 la prueba de conexi\xF3n","error")}catch(r){x(r?.message||"Error probando conexi\xF3n","error")}});let h=document.getElementById("mail-acc-form");h&&(h.onsubmit=async r=>{r.preventDefault();let c=o();try{t.editingAccountId?(await v(`/api/mail/accounts/${t.editingAccountId}`,{method:"PUT",body:JSON.stringify(c)}),x("Cuenta y firma actualizadas","success")):(await v("/api/mail/accounts",{method:"POST",body:JSON.stringify(c)}),x("Cuenta conectada correctamente. Sincronizando...","success")),t.accountsModalOpen=!1,await k(),await I()}catch(f){x(f?.message||"No se pudo guardar la cuenta","error")}})}}function de(){return`
    <div class="mail-unconfigured-stage">
      <div class="max-w-sm w-full text-center space-y-4">
        <div class="w-12 h-12 mx-auto rounded-2xl flex items-center justify-center" style="background:var(--m-primary-tint);color:var(--m-primary)">
          <i class="ri-mail-settings-line text-2xl" aria-hidden="true"></i>
        </div>
        <div class="space-y-1.5">
          <h2 class="text-[18px] font-semibold tracking-[-0.02em] mail-title">Sin correo configurado</h2>
          <p class="text-xs mail-text-muted leading-relaxed">
            Conecta tu cuenta corporativa o Gmail para empezar a recibir, leer y responder correos desde esta empresa.
          </p>
        </div>
        <div class="pt-1">
          <button type="button" id="mail-empty-connect"
            class="mail-btn-primary h-10 px-5 rounded-[10px] text-xs font-semibold inline-flex items-center gap-2 shadow-sm">
            <i class="ri-mail-add-line text-[15px]" aria-hidden="true"></i>
            <span>Configurar correo</span>
          </button>
        </div>
      </div>
    </div>
  `}function g(){if(!M)return;let e=["mail-shell",t.drawerOpen?"mail-drawer-open":"",t.selectedMessageId?"mail-mobile-reading":""].filter(Boolean).join(" ");M.innerHTML=`
    ${t.accounts.length===0?de():`<div class="${e}">
             ${le()}
             ${ne()}
           </div>`}
    ${se()}
    ${re()}
  `,ce()}async function me(e=!1){if(M=document.getElementById("mail-inbox-root"),!M)return;let i=j();e||i!==O?(O=i,t.selectedAccountId=null,t.selectedMessageId=null,t.detail=null,await k(),await I(),U()):g()}window.TurboMail={mount:me,openComposer:A,startRealtimeNotifications:ie};})();
