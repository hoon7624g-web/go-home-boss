// p-r1.js
window.__D23.rest[64]=()=>{
;(()=>{const e=`prime/art/`;const t=`prime/r1/`;const n=new URLSearchParams(location.search);const r=n.get(`dev`)===`1`;const i=[`시발`,`씨발`,`병신`,`개새끼`,`운영자`,`관리자`,`어드민`];const a=`<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;const o=()=>window.SAVE?.now?SAVE.now():Date.now();const s=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const c=e=>{try{window.SND?.fx?.(e)}catch{}};const l=()=>{const e=document.body.offsetHeight||844;return e<=720?`r1-sm`:e>=880?`r1-lg`:``};const u=e=>{if(!e||!e.isConnected)return;const t=document.body.offsetHeight||844;e.classList.toggle(`r1-sm`,t<=720);e.classList.toggle(`r1-lg`,t>=880)};let d=0,f=-9999,p=-999,m=-999;const h=(e=280)=>{d=performance.now()+e};addEventListener(`click`,e=>{if(!e.isTrusted)return;const t=performance.now();if(t<d&&t-f<280&&Math.hypot(e.clientX-p,e.clientY-m)<24){e.stopImmediatePropagation();e.preventDefault();return}f=t;p=e.clientX;m=e.clientY},true);const g=()=>{if(document.querySelector(`.full`))return;try{if(typeof ui===`function`)ui()}catch{}try{if(typeof gear===`function`)gear()}catch{}try{if(window.S?.auto&&!S.busy&&typeof tap===`function`)setTimeout(tap,300)}catch{}};const _=[];addEventListener(`resize`,()=>_.forEach(e=>u(e.el)));addEventListener(`keydown`,e=>{if(e.key!==`Escape`||!_.length)return;const t=_[_.length-1];if(t.closeable!==false)t.close()});function v({cls:e=``,kind:t=``,label:n=`창`,closeable:r=true,onClose:i=null}={}){document.querySelectorAll(`.r1-toast`).forEach(e=>e.remove());const a=document.createElement(`div`);a.className=`full pr r1-full ${l()} ${e}`.trim();a.setAttribute(`role`,`dialog`);a.setAttribute(`aria-modal`,`true`);a.setAttribute(`aria-label`,n);if(t)a.dataset.lgKind=t;document.body.append(a);h(320);const o={el:a,kind:t,closeable:r,close(e=false){if(!a.isConnected)return;const t=_.indexOf(o);if(t>=0)_.splice(t,1);if(!e)c(`tap`);a.remove();h(320);i?.();g()}};_.push(o);return o}const ee=[{next:`사원까지`,sub:`매일 월급`,img:e+`p/paybag.webp`,tag:`월급`,tape:`white`},{next:`대리까지`,sub:`부서 선택`,img:e+`p/badge-obj.webp`,tag:`부서`,tape:`white`},{next:`팀장까지`,get sub(){return window.TMD?.teamSub23?TMD.teamSub23():`팀원 둘`},img:e+`p/face-m.webp`,tag:`팀원`,tape:`mint`},{next:`본부장까지`,sub:`새 자리`,img:e+`p/todo.webp`,tag:`자리`,tape:`mint`},{next:`사장까지`,sub:`새 권한`,img:e+`p/stamp-obj.webp`,tag:`권한`,tape:`orange`},{next:`부회장까지`,sub:`큰 보상`,img:e+`p/gem.webp`,tag:`다이아`,tape:`orange`},{next:`회장까지`,sub:`황금 사원증`,img:e+`p/gem.webp`,tag:`회장`,tape:`orange`},{next:`최고 직급 달성!`,sub:`전 직급 수료`,img:e+`p/gem.webp`,tag:`명예`,tape:`orange`}];function y(e){try{if(window.RK?.[e]?.[0])return RK[e][0]}catch{}return[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`][e]||`수습`}function b(){if(window.PLAIN?.promo){const e=PLAIN.promo();return{pct:e.barPct,text:e.end?`MAX`:e.rdy||e.termRdy?`승진!`:e.short}}const e=window.S?.r|0;if(e>=7)return{pct:1,text:`MAX`};let t=null;try{t=window.CAR?.conds?.()}catch{}if(Array.isArray(t)&&t.length){const e=t.every(e=>e.ok);if(e)return{pct:1,text:`승진!`};const n=t.reduce((e,t)=>e+Math.max(0,Math.min(1,(t.have||0)/Math.max(1,t.need||1))),0)/t.length;const r=t.find(e=>!e.ok);const i=r?.k===`place`?`${r.need}주차 보스 (${r.have}/${r.need})`:window.GROW2?.live&&r?`${r.label} ${r.have}/${r.need}`:r?.k===`lv`?`${r.need}레벨 (${r.have}/${r.need})`:`${Math.round(n*100)}%`;return{pct:Math.min(.95,n),text:i}}let n=100;try{if(typeof need===`function`)n=Math.max(1,need())}catch{}const r=Math.max(0,Math.min(1,(window.S?.xp||0)/n));return{pct:r,text:r>=1?`승진!`:`${Math.round(r*100)}%`}}function x(){try{return localStorage.getItem(`office-grow-vib`)!==`0`}catch{return true}}function C(){const e=!x();try{localStorage.setItem(`office-grow-vib`,e?`1`:`0`)}catch{}if(e)navigator.vibrate?.(25);return e}const w=window.KIT=window.KIT||{};let T=null;const E=[];let D=null,O=-9e9,k=0;const A=()=>{const e=document.querySelectorAll(`.full`);for(let t=0;t<e.length;t++){const n=e[t].getBoundingClientRect();if(n.width>1&&n.height>1)return true}return false};const j=(n,r=`mint`,i={})=>{if(T){clearTimeout(T);T=null}document.querySelectorAll(`.r1-toast,.toast,.sv-toast,.lg-toast,.so-tt,.rm-to,.ln-ts`).forEach(e=>e.remove());const a=r===`warn`||r===`bad`||r===`coral`?`coral`:r===`orange`||r===`info`?`orange`:`mint`;const o=i.icon||(a===`coral`?t+`i-warn.svg`:a===`orange`?e+`p/stamp-obj.webp`:e+`p/badge-obj.webp`);const s=document.createElement(`div`);s.className=`pr r1-toast toast ${a} ${i.cls||``}`.trim();s.setAttribute(`role`,`status`);if(i.overModal)s.dataset.overModal=`1`;s.dataset.msg=String(n??``);const c=String(n??``).replace(/<(?!br\s*\/?>|\/?span\b|\/?b\b)[^>]+>/gi,``);s.innerHTML=`<img src="${o}" alt=""><span>${c}</span>`;document.body.append(s);O=performance.now();const l=i.ms||(a===`coral`?3e3:2100);T=setTimeout(()=>{if(s.isConnected)s.remove();T=null;M()},l);return s};const M=()=>{if(T&&!document.querySelector(`.r1-toast`)){clearTimeout(T);T=null}if(!E.length||A()||T)return;const e=E.shift();if(e)j(e.msg,e.kind,e.opts)};const N=()=>{if(D||!document.body)return;D=new MutationObserver(()=>{if(A()){const e=document.querySelectorAll(`.r1-toast:not([data-over-modal="1"])`);if(e.length){e.forEach(e=>e.remove());if(T){clearTimeout(T);T=null}}}else if(E.length){setTimeout(M,120)}});D.observe(document.body,{childList:true})};w.toast=(e,t=`mint`,n={})=>{N();if(!n.overModal&&A()){const r=String(e??``);if(E.length<4&&E[E.length-1]?.msg!==r){E.push({msg:r,kind:t,opts:n})}return null}if(window.FIX10?.on&&!n.overModal&&T&&performance.now()-O<1200){const r=String(e??``);if(document.querySelector(`.r1-toast`)?.dataset.msg!==r&&E.length<4&&E[E.length-1]?.msg!==r)E.push({msg:r,kind:t,opts:n});clearTimeout(k);k=setTimeout(()=>{if(E.length&&!A()){if(T){clearTimeout(T);T=null}M()}},1200-(performance.now()-O));return null}return j(e,t,n)};w.toastQueue=()=>E.slice();w.ask=(t,n)=>{const r=typeof t===`string`?{title:t}:t||{};const i=Math.max(1,Number(r.n)||1);let a=1;const o=v({cls:`r1-kit k-ask ${r.cls||``}`,label:r.title||`확인`,onClose:()=>r.onNo?.()});const l=()=>{const t=o.el;const u=a>1?`${a}번째 확인이에요`:r.title||`진행할까요?`;const d=`${a>1&&r.title?`<b>${r.title}</b><br>`:``}${r.text||``}${r.warn?`<br><span style="color:#a82422">${r.warn}</span>`:``}`;const f=r.no||r.keepLabel||`그만두기`;const p=a<i?`계속`:r.yes||r.goLabel||`하기`;const m=r.danger===false?`orange`:`coral`;const h=r.cells?``:`<img class="r1-clip-hero" src="${r.hero||e+`p/hero-c2.webp`}" alt="">`;t.innerHTML=`
        <div class="l-cover"></div>
        <div class="r1-stage">
          <div class="r1-kit-center">
            <section class="l-win l-paper r1-kit-win" role="alertdialog" aria-label="${s(u)}">
              <button type="button" class="r1-kit-x x" data-x="1" aria-label="닫기"></button>
              ${h}
              <h2 class="r1-sheet-t">${u}</h2>
              ${r.cells?`<div class="r1-ask-cells k-ask-c">${r.cells}</div>`:``}
              ${d?`<p class="r1-sheet-p">${d}</p>`:``}
              <div class="r1-kit-acts">
                <button type="button" class="l-btn big mint" data-n="1" ${r.noData||``}>${f}</button>
                <button type="button" class="l-btn mid ${m}" data-y="1" ${r.yesData||``}>${p}</button>
              </div>
            </section>
          </div>
        </div>
      `;t.querySelector(`.l-cover`).onclick=()=>o.close();t.querySelector(`[data-x="1"]`).onclick=()=>o.close();t.querySelector(`[data-n="1"]`).onclick=()=>o.close();t.querySelector(`[data-y="1"]`).onclick=()=>{if(a++<i){c(`sell`);return l()}o.close(true);n?.()}};l();return o};w.tell=(t,n)=>{const r=typeof t===`string`?{title:t}:t||{};const i=v({cls:`r1-kit ${r.cls||``}`,label:r.title||`안내`,onClose:n});i.el.innerHTML=`
      <div class="l-cover"></div>
      <div class="r1-stage">
        <div class="r1-kit-center">
          <section class="l-note r1-kit-note" role="dialog" aria-label="${s(r.title||`안내`)}">
            <img src="${r.icon||e+`p/stamp-obj.webp`}" alt="">
            <h2 class="r1-sheet-t">${r.title||`알려 드려요`}</h2>
            ${r.text?`<p class="r1-sheet-p">${r.text}</p>`:``}
            <div class="r1-kit-acts">
              <button type="button" class="l-btn big mint" data-x="1">${r.okLabel||`좋아요!`}</button>
            </div>
          </section>
        </div>
      </div>
    `;i.el.querySelector(`.l-cover`).onclick=()=>i.close();i.el.querySelector(`[data-x="1"]`).onclick=()=>i.close();return i};const P=[{label:`출근`,rows:[[e+`p/stamp-obj.webp`,`매일 출근 도장을 찍고 보상을 챙겨요`],[e+`p/paybag.webp`,`상자를 열어 새 장비를 만나요`],[e+`p/todo.webp`,`오늘 할 일을 비우면 승진에 가까워져요`]]},{label:`승진`,rows:[[e+`p/hero-win.webp`,`전투력을 올리면 다음 직급으로 승진해요`],[e+`p/face-m.webp`,`팀장이 되면 함께 싸울 팀원이 열려요`],[e+`p/gem.webp`,`회장까지 올라가면 황금 사원증을 받아요`]]},{label:`저장`,rows:[[e+`p/badge-obj.webp`,`시험판 기록은 이 브라우저에만 남아요`],[t+`i-save.svg`,`중요한 순간마다 저절로 기록이 남아요`],[t+`i-help.svg`,`브라우저 기록을 지우면 게임 기록도 지워져요`]]}];w.help=(e,t,n,r)=>{const i=window.PLAIN?.helpTabs?PLAIN.helpTabs(P):P;if(window.SHEETA?.help)return SHEETA.help(e,t,n,r,i);const a=typeof e===`object`&&e!==null&&!Array.isArray(e);const o=a?e.title||`사내 안내서`:e||`도움말`;const l=a?e.tabs||i:null;const u=!a&&Array.isArray(t)?t:null;let d=0;const f=v({cls:`r1-kit k-pop`,label:o,onClose:()=>{if(w.top===p)w.top=null}});const p={el:f.el,close:e=>f.close(e)};w.top=p;const m=()=>{const e=f.el;const t=l?`<div class="l-wtabs" role="tablist">${l.map((e,t)=>`<button type="button" class="l-wtab ${t===d?`on`:``}" data-r1-ht="${t}">${s(e.label)}</button>`).join(``)}</div>`:``;const i=l?`<div class="r1-help-list k-pb">${l[d].rows.map(([e,t])=>`<div class="r1-help-row"><img src="${e}" alt=""><b>${t}</b></div>`).join(``)}</div>`:`<div class="r1-help-list k-pb k-qa">${(u||[]).map(([e,t])=>`<div class="r1-qa-item"><h4>${e}</h4><p>${t}</p></div>`).join(``)}</div>`;e.innerHTML=`
        <div class="l-cover"></div>
        <div class="r1-stage">
          <div class="r1-kit-center">
            ${t}
            <section class="${l?`l-paper`:`l-win l-paper`} r1-kit-win ${l?`r1-tabs`:``}" aria-label="${s(o)}">
              <button type="button" class="r1-kit-x k-x x" data-x="1" aria-label="닫기"></button>
              <h2 class="r1-sheet-t">${s(o)}</h2>
              ${i}
              ${n?`<div class="r1-kit-acts k-foot2">${n}</div>`:``}
              <div class="r1-kit-acts">
                <button type="button" class="l-btn big orange" data-r1-ok="1">알겠어요</button>
              </div>
            </section>
          </div>
        </div>
      `;e.querySelector(`.l-cover`).onclick=()=>f.close();e.querySelector(`[data-x="1"]`).onclick=()=>f.close();e.querySelector(`[data-r1-ok="1"]`).onclick=()=>f.close();e.querySelectorAll(`[data-r1-ht]`).forEach(e=>{e.onclick=()=>{c(`tap`);d=+e.dataset.r1Ht;m()}});r?.(e,p)};m();return p};w.rename=(e={})=>{const t=e.rank||y(window.S?.r|0);const n=e.rankCls||((window.S?.r|0)>=4?`orange`:(window.S?.r|0)>=2?`mint`:`white`);let r=String(e.value||``);let a=``;const o=e.maxLen||12;const c=v({cls:`r1-kit lg-dim`,kind:`rename`,label:`이름 바꾸기`});const l=()=>{const u=c.el;u.innerHTML=`
        <div class="l-cover"></div>
        <div class="r1-stage lg-sheet">
          <div class="r1-kit-center">
            <section class="l-win l-paper r1-kit-win" aria-label="사원증 이름 고치기">
              <button type="button" class="r1-kit-x x" data-x="1" data-rn="x" aria-label="닫기"></button>
              <h2 class="r1-sheet-t">사원증 이름 고치기</h2>
              <div class="r1-tag-prev">
                <span class="l-tape ${n}">${s(t)}</span>
                <b data-r1-prev="1">${s(r.trim()||`신입사원`)}</b>
              </div>
              <input class="r1-inp lg-inp" type="text" maxlength="${o}" value="${s(r)}" aria-label="새 이름" placeholder="2~12글자 이름">
              ${a?`<p class="r1-err-msg">${s(a)}</p>`:``}
              <div class="r1-kit-acts">
                <button type="button" class="l-btn big mint" data-rn="ok">이름 새기기</button>
                <button type="button" class="l-btn txt" data-r1-cancel="1">그냥 두기</button>
              </div>
            </section>
          </div>
        </div>
      `;const d=u.querySelector(`.r1-inp`);const f=u.querySelector(`[data-r1-prev]`);d.oninput=()=>{r=d.value;if(f)f.textContent=r.trim()||`신입사원`};u.querySelector(`.l-cover`).onclick=()=>c.close();u.querySelector(`[data-x="1"]`).onclick=()=>c.close();u.querySelector(`[data-r1-cancel="1"]`).onclick=()=>c.close();u.querySelector(`[data-rn="ok"]`).onclick=async()=>{const t=d.value.trim();if(t.length<2||t.length>o){a=`이름은 2~${o}글자로 적어 주세요.`;return l()}if(!/^[가-힣a-zA-Z0-9 _-]+$/.test(t)){a=`한글, 영문, 숫자만 쓸 수 있어요.`;return l()}if(i.some(e=>t.includes(e))){a=`사용할 수 없는 말이 들어 있어요.`;return l()}const n=await e.onSave?.(t);if(n&&n.ok===false){a=n.error||`바꾸지 못했어요.`;return l()}c.close(true)}};l();return c};w.logout=(t={})=>{const n=v({cls:`r1-kit lg-dim`,kind:`logout`,label:`로그아웃`});n.el.innerHTML=`
      <div class="l-cover"></div>
      <div class="r1-stage lg-sheet">
        <div class="r1-kit-center">
          <section class="l-win l-paper r1-kit-win" aria-label="로그아웃">
            <button type="button" class="r1-kit-x x" data-x="1" data-lo="x" aria-label="닫기"></button>
            <img class="r1-clip-hero" src="${e}p/hero.webp" alt="">
            <h2 class="r1-sheet-t">잠깐 퇴근할까요?</h2>
            <p class="r1-sheet-p">지금은 이 브라우저에만 기록이 남아요. 기록을 비우지 않으면 이어 해요.</p>
            <div class="r1-kit-acts">
              <button type="button" class="l-btn big orange" data-lo="keep">로그아웃</button>
              <button type="button" class="l-btn txt r1-bad" data-lo="clear">이 기기 기록도 비우고 나가기</button>
            </div>
          </section>
        </div>
      </div>
    `;n.el.querySelector(`.l-cover`).onclick=()=>n.close();n.el.querySelector(`[data-x="1"]`).onclick=()=>n.close();n.el.querySelector(`[data-lo="keep"]`).onclick=async()=>{await t.onKeep?.();n.close(true)};n.el.querySelector(`[data-lo="clear"]`).onclick=async()=>{await t.onClear?.();n.close(true)};return n};let F=null;let I=null;let L=null;let R=false;let z=false;function B(){if(I){I.close(true);I=null}}function V(){B();if(F){F.close(true);F=null}}function H(e){L=e;V();z=false;F=v({cls:`lg-dim`,kind:`settings`,label:`내 사원증`,onClose:()=>{F=null;R=false}});U();return F}function U(){if(!F||!F.el.isConnected||!L)return;const n=L;n.updateStatus?.();const i=n.st;const l=i.user;const u=CLOUD.detectInApp();const d=n.isOnline();const f=typeof SND!==`undefined`?!!SND.on:true;const p=x();const m=Math.max(0,Math.min(7,window.S?.r|0));const h=!!l&&m>=7;const g=!l?`guest`:h?`gold`:`mint`;const _=!l?t+`lanyard-guest.svg`:h?t+`lanyard-gold.svg`:t+`lanyard-mint.svg`;const v=!l||h?`r1-rays-orange`:`r1-rays-mint`;const T=h?`cut/b/ranks-hi/4.webp`:l?e+`p/hero-win.webp`:e+`p/hero-c2.webp`;const E=!l?`coral`:h?`gold`:`mint`;const D=!l?`손님`:h?`회장`:`정식`;const O=ee[m];const k=b();const A=i.world?.name||`1호관 본사`;const j=`${i.world?.serverDay||1}일째`;const M=y(m);const N=l?l.name:S.social?.name&&S.social.name!==`나`?S.social.name:S.ward?.nick||`김신입`;const I=n.fmtNum(n.safePower());const B=l?.code||`G8Q-52G`;let H=``;if(i.corrupt){H=`<button type="button" class="r1-alert-chip" data-lg="open-corrupt">서류 점검이 필요해요<span>복구</span></button>`}else if(i.conflict){H=`<button type="button" class="r1-alert-chip info" data-lg="open-conflict">두 기록 중 하나를 골라요<span>고르기</span></button>`}else if(l&&!d){H=`<button type="button" class="r1-alert-chip info" data-lg="open-offline">연결이 잠깐 끊겼어요<span>안내</span></button>`}let Q=``;if(!l&&window.HONEST&&!HONEST.login){Q=`<p class="hn-note">${HONEST.NOTE}<small>구글로 이어 하기는 정식판에서 열려요</small></p>`}else if(!l){if(u){Q=`<button type="button" class="l-btn big orange" data-lg="open-inapp"><img src="${t}i-ext.svg" alt="">바깥 브라우저로 열기</button>`}else{Q=`<button type="button" class="r1-gbtn lg-gbtn" data-lg="google-start">${a}<span>구글로 이어 하기</span></button>`}}else{Q=`<button type="button" class="l-btn big mint" data-lg="sync-now"><img src="${t}i-save.svg" alt="">${z?`저장 끝!`:d?`지금 저장`:`다시 연결`}</button>`}const $=r?`
      <div class="r1-devbar">
        <button type="button" data-lg="toggle-lab">${R?`닫기`:`시험 도구`}</button>
      </div>`:``;const te=r&&R?`
      <div class="r1-devpop">
        <div style="font:700 13px/1.3 LB,sans-serif;color:#ffd94d">시험 도구 (&dev=1 전용)</div>
        <div class="r1-devgrid">
          <button type="button" data-lg="lab-net">${d?`인터넷 끊기`:`인터넷 잇기`}</button>
          <button type="button" data-lg="lab-inapp">${u?`일반 브라우저`:`카카오톡 흉내`}</button>
          <button type="button" data-lg="lab-conflict">두 기록 충돌</button>
          <button type="button" data-lg="lab-corrupt">깨진 저장</button>
          <button type="button" data-lg="lab-day" style="grid-column:1/-1">서버 일차 (${i.world?.serverDay||1}일째 → 다음)</button>
        </div>
      </div>`:``;F.el.innerHTML=`
      <div class="l-cover ${v}"></div>
      <div class="r1-stage lg-sheet ux1-badge-stage">
        <header class="one-head has-x ux1-head">
          <h1>내 사원증 · 설정</h1>
          <button type="button" class="one-x r1-x x" data-x="1" data-lg="close" aria-label="닫기"></button>
        </header>
        ${$}

        <div class="r1-id-wrap">
          <img class="r1-lanyard" src="${_}" alt="">
          <section class="r1-id-card ${g}" aria-label="내 사원증">
            <div class="r1-topband">
              <span class="r1-loc">${s(A)}</span>
              <span class="r1-day">${s(j)}</span>
            </div>

            <div class="r1-id-main">
              <div class="r1-photo">
                <img class="r1-hero-img ${h?`chair`:``}" src="${T}" alt="">
                <span class="r1-stamp ${E}">${D}</span>
              </div>
              <div class="r1-info">
                <div class="r1-rankrow">
                  <span class="l-tape ${O.tape}">${s(M)}</span>
                  <span class="r1-lv">${S.lv||1}레벨</span>
                </div>
                <div class="r1-namerow">
                  <b class="r1-name ${N.length>5?`long`:``}">${s(N)}</b>
                  <button type="button" class="r1-edit" data-lg="rename" aria-label="이름 바꾸기">
                    <img src="${t}i-edit.svg" alt="">
                  </button>
                </div>
                <div class="r1-pow">
                  <img src="${e}i-power.svg" alt="전투력">
                  <b class="${I.length>5?`long`:``}">${s(I)}</b>
                </div>
              </div>
            </div>

            <div class="r1-hr"></div>
            <div class="r1-next">
              <div class="r1-next-l">
                <div class="r1-next-hd">
                  <b>${s(O.next)}</b>
                  <span>${s(O.sub)}</span>
                </div>
                <div class="l-bar ${h?`orange`:`mint`}" style="--v:${k.pct}">
                  <b>${s(k.text)}</b>
                </div>
              </div>
              <div class="r1-next-r">
                <img src="${O.img}" alt="">
                <u>${s(O.tag)}</u>
              </div>
            </div>

            <div class="r1-id-foot">
              ${l?`
                <img class="r1-bar-img" src="${t}barcode.svg" alt="">
                <span class="r1-code">${s(B)}</span>
              `:`
                <div class="r1-upg">
                  <span class="l-tape white r1-mini">수습 사원증</span>
                  <img class="r1-arr" src="${e}i-next.svg" alt="">
                  <span class="l-tape mint r1-mini">정식 사원증</span>
                </div>
                <span class="r1-upg-tx">${window.HONEST&&!HONEST.login?`정식 사원증은 정식판에서 나와요`:`다른 폰에서도 그대로 이어 해요`}</span>
              `}
            </div>
          </section>
        </div>

        ${H}
        ${te}

        <div class="r1-id-cta">
          ${Q}
          ${window.TRYALL?.card?.()||``}
          ${window.UX1?UX1.settingsHtml({R1:t,vibOn:p}):`
          <div class="r1-tools">
            <button type="button" class="r1-tool ${f?`r1-on`:``}" data-lg="sound">
              <img src="${t}i-sound-${f?`on`:`off`}.svg" alt="">
              <span>소리</span>
            </button>
            <button type="button" class="r1-tool ${p?`r1-yel`:``}" data-lg="vib">
              <img src="${t}i-vib-${p?`on`:`off`}.svg" alt="">
              <span>진동</span>
            </button>
            ${window.PVOICE?.tool?.()||``}
            <button type="button" class="r1-tool" data-lg="help">
              <img src="${t}i-help.svg" alt="">
              <span>도움말</span>
            </button>
          </div>`}
        </div>

        <div class="r1-links">
          <button type="button" class="l-btn txt" data-lg="move">기록 옮기기</button>
          <button type="button" class="l-btn txt" data-lg="intro">사내 극장</button>
          ${l?`
            <button type="button" class="l-btn txt" data-lg="logout">로그아웃</button>
            <button type="button" class="l-btn txt r1-danger" data-lg="delete">계정 지우기</button>
          `:`
            <button type="button" class="l-btn txt" data-lg="terms">약관</button>
            <button type="button" class="l-btn txt" data-lg="privacy">개인정보</button>
          `}
        </div>

        ${window.UX1?UX1.dangerHtml():`<button type="button" class="l-btn sm coral" data-lg="reset-local">처음부터</button>`}
      </div>
    `;if(window.UX1)UX1.bindSettings(F.el,U,e=>w.toast(e,`orange`));F.el.querySelectorAll(`[data-lg]`).forEach(e=>{e.onclick=async()=>{const t=e.dataset.lg;if(t===`close`)return V();if(t===`google-start`)return W(n);if(t===`open-inapp`)return G(n,CLOUD.detectInApp()||`카카오톡`);if(t===`open-conflict`)return K(n);if(t===`open-corrupt`)return q(n);if(t===`open-offline`)return J(n);if(t===`sync-now`){const e=await n.syncNow();if(e?.ok){z=true;U()}else if(e?.code===`OFFLINE`)J(n);return}if(t===`rename`)return Y(n);if(t===`logout`)return X(n);if(t===`delete`)return Z(n);if(t===`sound`){try{SND?.toggle?.()}catch{}try{const e=document.getElementById(`snd`);if(e)e.textContent=SND.on?`소리 켬`:`소리 끔`}catch{}U();w.toast(SND?.on?`소리를 켰어요`:`소리를 껐어요`,`orange`);return}if(t===`vib`){const e=C();U();w.toast(e?`진동을 켰어요`:`진동을 껐어요`,`orange`);return}if(t===`intro`){c(`tap`);window.FILM20?.showHall();return}if(t===`help`){c(`tap`);w.help({title:`사내 안내서`,tabs:P});return}if(t===`move`)return window.SAFE?.openMove?.();if(t===`terms`){c(`tap`);w.tell({title:`이용약관`,text:`지금은 시험판이에요. 돈이 나가는 것은 없고, 정식판을 낼 때 기록이 처음으로 돌아갈 수 있어요. 기록은 설정의 기록 옮기기에서 파일로 남겨 둘 수 있어요.`});return}if(t===`privacy`){c(`tap`);w.tell({title:`개인정보 안내`,text:`시험판은 아무것도 밖으로 보내지 않아요. 기록은 이 브라우저 안에만 있고, 브라우저 기록을 지우면 함께 지워져요.`});return}if(t===`reset-local`){if(window.SAVE?.openReset){V();SAVE.openReset();return}w.ask({title:`처음부터 다시 할까요?`,text:`지금 ${M} ${S.lv||1}레벨 기록이 비워지고 첫날부터 다시 시작해요.`,keepLabel:`계속 하기`,goLabel:`처음부터 시작`},()=>{n.Local.wipeAllLocal();n.updateStatus();V();w.toast(`첫날부터 다시 시작해요`,`orange`)});return}if(t===`toggle-lab`){R=!R;U();return}if(t===`lab-net`){CLOUD.mock.setOnline(!n.isOnline());U();return}if(t===`lab-inapp`){CLOUD.mock.setInApp(CLOUD.detectInApp()?null:`카카오톡`);U();return}if(t===`lab-conflict`){const e=n.makeMockCloudBundle({r:Math.min(7,(S.r||0)+2),lv:(S.lv||1)+14,stage:(S.stage||1)+8,ml:Math.max(8,(WORK.step()||1)+4),taps:(S.taps||0)+75,gem:(S.gem||0)+1800});CLOUD.mock.seedCloud(e,{rev:(i.meta.lastSyncedRev||1)+3,savedAt:o()-48e4,device:`집 태블릿`});if(!i.user)await n.completeGoogleSignIn({instant:true});else await n.syncNow({instant:true});return}if(t===`lab-corrupt`){CLOUD.mock.seedCloud(`{깨진_JSON_데이터`,{rev:(i.meta.lastSyncedRev||1)+1,device:`다른 기기`});if(!i.user)await n.completeGoogleSignIn({instant:true});else await n.syncNow({instant:true});return}if(t===`lab-day`){const e=[1,7,14,30];const t=i.world?.serverDay||1;const r=e.find(e=>e>t)||1;CLOUD.mock.setWorld({serverDay:r});await n.refreshWorld();U();w.toast(`서버 ${r}일째로 바꿨어요`,`orange`)}}})}function W(n){L=n;const r=CLOUD.detectInApp();if(r)return G(n,r);B();let i=true;const o=(S.social?.name&&S.social.name!==`나`?S.social.name:S.ward?.nick)||`신입사원`;I=v({cls:`r1-sub lg-dim`,kind:`consent`,label:`정식 사원증 발급`,onClose:()=>{I=null}});const s=()=>{if(!I||!I.el.isConnected)return;I.el.innerHTML=`
        <div class="l-cover r1-rays-mint"></div>
        <div class="r1-stage lg-sheet">
          <button type="button" class="r1-x x" data-x="1" data-c="x" aria-label="닫기"></button>

          <div class="r1-hero">
            <img class="r1-who" src="${e}p/hero-win.webp" alt="">
            <div class="l-plate mint"><span class="l-t1 l-duo" data-t="정식 사원증">정식 사원증</span></div>
          </div>

          <section class="r1-sheet l-paper r1-tilt" aria-label="정식 사원증 안내">
            <div class="r1-gg-swap">
              <div class="r1-gg-mini">
                <span class="l-tape white">지금</span>
                <img src="${e}p/hero-c2.webp" alt="">
                <span class="r1-subtx">이 폰에만 남음</span>
              </div>
              <img class="r1-gg-arr" src="${e}i-next.svg" alt="">
              <div class="r1-gg-mini r1-pro">
                <span class="l-tape mint">바뀐 뒤</span>
                <img src="${e}p/hero-win.webp" alt="">
                <span class="r1-subtx">어디서나 이어 함</span>
              </div>
            </div>

            <button type="button" class="r1-gg-chk ${i?`r1-on`:``}" data-c="age" role="checkbox" aria-checked="${i}">
              <img src="${t}i-chk-${i?`on`:`off`}.svg" alt="">
              <b>만 14세 이상이에요</b>
            </button>
          </section>

          <div class="r1-foot">
            ${i?``:`<span class="r1-gg-hint">위에 체크하고 눌러 주세요</span>`}
            <button type="button" class="r1-gbtn lg-acct-pick ${i?``:`r1-gbtn-off`}" data-c="pick">
              ${a}<span>구글로 이어 하기</span>
            </button>
            <div class="r1-links" style="margin-top:0">
              <button type="button" class="l-btn txt" data-c="terms">약관</button>
              <button type="button" class="l-btn txt" data-c="privacy">개인정보</button>
              <button type="button" class="l-btn txt" data-c="later">다음에</button>
            </div>
          </div>
        </div>
      `;I.el.querySelector(`[data-c="x"]`).onclick=()=>B();I.el.querySelector(`[data-c="later"]`).onclick=()=>B();I.el.querySelector(`[data-c="age"]`).onclick=()=>{c(`tap`);i=!i;s()};I.el.querySelector(`[data-c="terms"]`).onclick=()=>w.tell({title:`이용약관`,text:`${window.GAMENAME?.full||`부장님, 퇴근하세요! : 직장인 키우기`}는 별도 이메일 저장 없이 구글 고유 번호만 연결해 기록을 지켜요.`});I.el.querySelector(`[data-c="privacy"]`).onclick=()=>w.tell({title:`개인정보 안내`,text:`이메일·실명·사진은 받지 않아요. 언제든 내 사원증에서 계정을 지울 수 있어요.`});I.el.querySelector(`[data-c="pick"]`).onclick=async()=>{if(!i){w.toast(`먼저 만 14세 이상에 체크해 주세요`,`orange`,{overModal:true});return}B();await n.completeGoogleSignIn({name:o});U()}};s()}function G(n,r=`카카오톡`){L=n;B();const i=navigator.userAgent||``;const a=/Android/i.test(i);const o=r===`카카오톡`;const c=location.href.startsWith(`http`)?location.href:`https://example.game/play`;I=v({cls:`r1-sub lg-dim`,kind:`inapp`,label:`외부 브라우저 안내`,onClose:()=>{I=null}});I.el.innerHTML=`
      <div class="l-cover r1-rays-orange"></div>
      <div class="r1-stage lg-sheet">
        <button type="button" class="r1-x x" data-x="1" data-ia="x" aria-label="닫기"></button>

        <div class="r1-midstack">
          <div class="r1-del-hero r1-door-h">
            <img src="${e}p/hero-c2.webp" alt="">
            <span class="r1-del-stamp">잠깐!</span>
          </div>

          <section class="r1-obj r1-door" aria-label="외부 브라우저 안내">
            <div class="r1-obj-title">바깥 브라우저로 열어요</div>
            <p class="r1-sheet-p">${s(r)} 안에서는 구글 로그인이 막혀 있어요</p>
            <ol class="r1-steps">
              <li><i>1</i><span>화면 구석 <b>⋮</b> 또는 <b>공유</b>를 눌러요</span></li>
              <li><i>2</i><span><b>다른 브라우저로 열기</b>를 골라요</span></li>
              <li><i>3</i><span>크롬·사파리에서 바로 이어 해요</span></li>
            </ol>
          </section>

          <div class="r1-foot">
            <button type="button" class="l-btn big orange" data-ia="ext">
              <img src="${t}i-ext.svg" alt="">외부 브라우저로 열기
            </button>
            <button type="button" class="l-btn mid white" data-ia="copy">
              <img src="${t}i-copy.svg" alt="">주소 복사하기
            </button>
            <button type="button" class="l-btn txt" data-ia="back">돌아가기</button>
          </div>
        </div>
      </div>
    `;I.el.querySelector(`[data-ia="x"]`).onclick=()=>B();I.el.querySelector(`[data-ia="back"]`).onclick=()=>B();I.el.querySelector(`[data-ia="ext"]`).onclick=()=>{if(!location.href.startsWith(`http`)){w.toast(`외부 브라우저로 여는 주소를 준비했어요`,`orange`);return}if(o)location.href=`kakaotalk://web/openExternal?url=`+encodeURIComponent(location.href);else if(a)location.href=`intent://`+location.href.replace(/^https?:\/\//,``)+`#Intent;scheme=https;package=com.android.chrome;end`;else w.toast(`사파리에서 열기를 눌러 주세요`,`orange`)};I.el.querySelector(`[data-ia="copy"]`).onclick=async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(c)}catch{}w.toast(`주소를 복사했어요!`,`mint`,{icon:t+`i-copy.svg`})}}function K(t){L=t;const n=t.st.conflict;if(!n)return;B();const r={"fresh-local":`이전 기록 발견!`,"guest-vs-cloud":`어느 사원증으로?`,"diverged":`기록이 둘로 나뉨`,"local-ahead":`이 기기가 더 높아요`};const i=r[n.kind]||`어느 사원증으로?`;let a=n.rec||`cloud`;const o=(t.st.world?.name||`1호관`).split(` `)[0];const l=`${t.st.world?.serverDay||1}일째`;I=v({cls:`r1-sub lg-dim`,kind:`conflict`,label:`두 기록 고르기`,onClose:()=>{I=null}});const u=(n,r,i,c)=>{const u=a===n;const d=c?e+`p/hero-win.webp`:n===`cloud`?e+`p/hero-s.webp`:e+`p/hero-c2.webp`;const f=i.r>=4?`orange`:i.r>=2?`mint`:`white`;const p=i.nick||(n===`cloud`?t.st.user?.name||`사원`:`이 기기`);return`
        <button type="button" class="r1-cf-card ${n===`cloud`?`r1-cloud`:`r1-local`} ${u?`r1-pick`:``}" data-pick="${n}" aria-pressed="${u}">
          <div class="r1-cf-top">
            <b>${s(r)}</b>
            ${c?`<span class="l-tape orange">더 새 기록</span>`:``}
          </div>
          <div class="r1-cf-ph"><img src="${d}" alt=""></div>
          <div class="r1-cf-body">
            <div class="r1-cf-row1">
              <span class="l-tape ${f}" style="height:24px;padding:0 10px 2px;font-family:LB;font-size:13px">${s(i.rankName)}</span>
              <b>${s(p)}</b>
              <span class="r1-cf-lv">${i.lv}레벨</span>
            </div>
            <div class="r1-cf-nums">
              <span class="r1-cf-num"><img src="${e}i-power.svg" alt="전투력">${s(t.fmtNum(i.power))}</span>
              <span class="r1-cf-tag">${s(o)} · ${s(l)}</span>
            </div>
            <span class="r1-cf-time">${s(t.fmtTime(i.savedAt))}</span>
          </div>
          <span class="r1-cf-stamp">선택</span>
        </button>
      `};const d=async e=>{const n=await t.resolveConflict(e);if(n?.ok){B();U()}};const f=r=>{if(!I||!I.el.isConnected)return;const i=r===`cloud`?n.cloud.sum:n.local.sum;const a=r===`cloud`?n.local.sum:n.cloud.sum;const o=r===`cloud`?`구글 사원증`:`이 기기 사원증`;I.el.innerHTML=`
        <div class="l-cover r1-rays-orange"></div>
        <div class="r1-stage lg-sheet">
          <div class="r1-kit-center">
            <section class="l-win l-paper r1-kit-win" aria-label="덮어쓰기 확인">
              <button type="button" class="r1-kit-x x" data-x="1" data-back="1" aria-label="돌아가기"></button>
              <img class="r1-clip-hero" src="${e}p/hero-c2.webp" alt="">
              <h2 class="r1-sheet-t">더 높은 기록이 사라져요</h2>
              <div class="r1-del-badge">
                <b>${s(a.rankName)} ${a.lv}레벨</b>
                <span>전투력 ${s(t.fmtNum(a.power))}</span>
              </div>
              <p class="r1-sheet-p"><b>${o}</b>(전투력 ${s(t.fmtNum(i.power))})으로 덮어쓸까요?</p>
              <div class="r1-kit-acts">
                <button type="button" class="l-btn big mint" data-r1-back="1">다시 고르기</button>
                <button type="button" class="l-btn mid coral" data-go="${r}">덮어쓰고 이어 하기</button>
              </div>
            </section>
          </div>
        </div>
      `;I.el.querySelector(`[data-back="1"]`).onclick=p;I.el.querySelector(`[data-r1-back="1"]`).onclick=p;I.el.querySelector(`[data-go]`).onclick=()=>d(r)};const p=()=>{if(!I||!I.el.isConnected)return;I.el.innerHTML=`
        <div class="l-cover r1-rays-orange"></div>
        <div class="r1-stage lg-sheet">
          <button type="button" class="r1-x x" data-x="1" aria-label="나중에 고르기"></button>

          <div class="r1-hero">
            <img class="r1-who" src="${e}p/hero-s.webp" alt="">
            <div class="l-plate orange"><span class="l-t1 l-duo" data-t="${s(i)}">${s(i)}</span></div>
          </div>

          <div class="r1-cf-list">
            ${u(`cloud`,n.cloud.sum.device?`구글 사원증 (${n.cloud.sum.device})`:`구글 사원증`,n.cloud.sum,n.rec===`cloud`)}
            ${u(`local`,`이 기기 사원증`,n.local.sum,n.rec===`local`)}
          </div>

          <div class="r1-foot">
            <button type="button" class="l-btn big ${a===`cloud`?`mint`:`orange`}" data-r1-apply="1">
              이 사원증으로 이어 하기
            </button>
          </div>
        </div>
      `;I.el.querySelector(`[data-x="1"]`).onclick=()=>{B();U()};I.el.querySelectorAll(`[data-pick]`).forEach(e=>{e.onclick=()=>{c(`tap`);a=e.dataset.pick;p()}});I.el.querySelector(`[data-r1-apply="1"]`).onclick=()=>{const e=t.progressScore(n.local.sum);const r=t.progressScore(n.cloud.sum);const i=a===`local`&&r>e||a===`cloud`&&e>r;if(i)return f(a);d(a)}};p()}function q(n){L=n;const r=n.st.corrupt;if(!r)return;B();const i=r.where===`cloud`;const a=!!r.future;const c=r.where===`local`&&!!r.cloudRaw;const l=y(window.S?.r|0);const u=n.fmtNum(n.safePower());const d=a?{rays:`r1-rays-mint`,plateCls:`mint`,plate:`새 판이 나왔어요!`,who:e+`p/hero-win.webp`,safeCls:``,safeImg:e+`p/stamp-obj.webp`,safeTitle:`더 새로운 기록이 있어요`,safeSub:`지금 화면을 새로고침하면 바로 열려요`,desc:`최신 판으로 갈아입어야 내 기록이 안전하게 지켜져요.`,ctaCls:`orange`,ctaIcon:t+`i-retry.svg`,cta:`지금 새로고침`,act:`reload`,sub:`그냥 두기`,subAct:`keep`}:i?{rays:`r1-rays-orange`,plateCls:`coral`,plate:`서류가 구겨졌어요`,who:e+`p/hero-c2.webp`,safeCls:``,safeImg:e+`p/badge-obj.webp`,safeTitle:`이 기기 기록은 멀쩡해요!`,safeSub:`${l} ${S.lv||1}레벨 · 전투력 ${u}`,desc:`체험 백업 서류가 잠시 꼬였어요. 지금 브라우저 기록으로 다시 저장해요.`,ctaCls:`mint`,ctaIcon:t+`i-save.svg`,cta:`내 기록 다시 올리기`,act:`upload`,sub:`따로 두고 계속`,subAct:`keep`}:c?{rays:`r1-rays-orange`,plateCls:`orange`,plate:`기기 서류가 다쳤어요`,who:e+`p/hero-c2.webp`,safeCls:``,safeImg:e+`p/hero-win.webp`,safeTitle:`백업 기록이 남아 있어요!`,safeSub:`이 브라우저 백업으로 되살려요`,desc:`직전 기록이 깨졌지만 이 브라우저 백업이 남아 있어요.`,ctaCls:`mint`,ctaIcon:t+`i-retry.svg`,cta:`구글 기록 되살리기`,act:`pull`,sub:`지금 상태로 계속`,subAct:`keep`}:{rays:`r1-rays-orange`,plateCls:`orange`,plate:`서류를 못 읽었어요`,who:e+`p/hero-c2.webp`,safeCls:`r1-warn`,safeImg:e+`p/todo.webp`,safeTitle:`깨진 기록은 따로 보관했어요`,safeSub:`지금 상태 그대로 이어서 놀 수 있어요`,desc:`읽지 못한 서류는 안전하게 빼 두었어요.`,ctaCls:`orange`,ctaIcon:t+`i-retry.svg`,cta:`확인하고 계속하기`,act:`keep`,sub:``,subAct:``};I=v({cls:`r1-sub lg-dim`,kind:`corrupt`,label:`저장 복구`,onClose:()=>{I=null}});I.el.innerHTML=`
      <div class="l-cover ${d.rays}"></div>
      <div class="r1-stage lg-sheet">
        <button type="button" class="r1-x x" data-x="1" data-cr="x" aria-label="닫기"></button>

        <div class="r1-hero">
          <div class="r1-err-art">
            <img class="r1-copier" src="${t}copier-jam.svg" alt="">
            <img class="r1-who" src="${d.who}" alt="">
          </div>
          <div class="l-plate ${d.plateCls}"><span class="l-t1 l-duo" data-t="${d.plate}">${d.plate}</span></div>
        </div>

        <section class="r1-sheet l-paper r1-tilt" aria-label="복구 안내">
          <div class="r1-err-safe ${d.safeCls}">
            <img src="${d.safeImg}" alt="">
            <div class="r1-err-tx">
              <b>${d.safeTitle}</b>
              <span>${s(d.safeSub)}</span>
            </div>
          </div>
          <p class="r1-sheet-p">${d.desc}</p>
        </section>

        <div class="r1-foot">
          <button type="button" class="l-btn big ${d.ctaCls}" data-cr="${d.act}">
            <img src="${d.ctaIcon}" alt="">${d.cta}
          </button>
          ${d.sub?`<button type="button" class="l-btn txt" data-cr="${d.subAct}">${d.sub}</button>`:``}
        </div>
      </div>
    `;I.el.querySelector(`[data-cr="x"]`).onclick=()=>B();I.el.querySelector(`[data-cr="reload"]`)?.addEventListener(`click`,()=>location.reload());I.el.querySelector(`[data-cr="keep"]`)?.addEventListener(`click`,()=>{if(r.raw)n.Local.quarantine(`cloud-corrupt:`+r.reason,r.raw);n.st.corrupt=null;n.updateStatus();B();w.toast(`깨진 서류는 따로 보관했어요`,`orange`);U()});I.el.querySelector(`[data-cr="upload"]`)?.addEventListener(`click`,async()=>{if(r.raw)n.Local.quarantine(`cloud-corrupt-replaced:`+r.reason,r.raw);n.st.corrupt=null;const e=await n.syncNow({force:true});if(e?.ok){B();U()}});I.el.querySelector(`[data-cr="pull"]`)?.addEventListener(`click`,()=>{const e=n.Local.applyRaw(r.cloudRaw);if(e?.ok){n.st.meta.lastSyncedRev=r.cloudRev||n.st.meta.lastSyncedRev;n.st.meta.lastSyncedAt=r.cloudSavedAt||o();n.st.meta.pendingSync=false;n.st.corrupt=null;n.writeMeta(n.st.meta);n.updateStatus();B();w.toast(`구글 기록으로 되살렸어요!`,`mint`);U()}})}function J(n){L=n;B();I=v({cls:`r1-sub lg-dim`,kind:`offline`,label:`연결 끊김 안내`,onClose:()=>{I=null}});I.el.innerHTML=`
      <div class="l-cover r1-rays-mint"></div>
      <div class="r1-stage lg-sheet">
        <button type="button" class="r1-x x" data-x="1" aria-label="닫기"></button>

        <div class="r1-hero">
          <div class="r1-err-art">
            <img class="r1-copier" src="${t}copier-jam.svg" alt="">
            <img class="r1-who" src="${e}p/hero.webp" alt="">
          </div>
          <div class="l-plate orange"><span class="l-t1 l-duo" data-t="연결이 잠깐 끊김">연결이 잠깐 끊김</span></div>
        </div>

        <section class="r1-sheet l-paper r1-tilt" aria-label="오프라인 안내">
          <div class="r1-err-safe r1-warn">
            <img src="${e}p/todo.webp" alt="">
            <div class="r1-err-tx">
              <b>혼자서도 계속 놀 수 있어요</b>
              <span>지금은 이 브라우저에 바로 저장돼요</span>
            </div>
          </div>
          <p class="r1-sheet-p">지금 쌓은 승진과 장비는 이 폰에 고스란히 남아요.</p>
        </section>

        <div class="r1-foot">
          <button type="button" class="l-btn big orange" data-r1-retry="1">
            <img src="${t}i-retry.svg" alt="">다시 연결해 보기
          </button>
          <button type="button" class="l-btn txt" data-r1-stay="1">이대로 계속 놀기</button>
        </div>
      </div>
    `;I.el.querySelector(`[data-x="1"]`).onclick=()=>B();I.el.querySelector(`[data-r1-stay="1"]`).onclick=()=>B();I.el.querySelector(`[data-r1-retry="1"]`).onclick=async()=>{const e=await n.syncNow();if(e?.ok){B();U()}}}function Y(e){L=e;B();const t=e.st.user;const n=t?t.name:S.social?.name&&S.social.name!==`나`?S.social.name:S.ward?.nick||`김신입`;I=w.rename({value:n,onSave:async n=>{if(t){const t=await CLOUD.updateName(n);if(!t?.ok)return{ok:false,error:t?.error||`바꾸지 못했어요.`};e.st.user=t.user}if(S.social)S.social.name=n;if(S.ward)S.ward.nick=n;I=null;w.toast(WORD2(`이름을 "${n}"(으)로 바꿨어요!`),`mint`);U();if(t)e.queueAutoSync();return{ok:true}}})}function X(e){L=e;if(!e.st.user)return;B();I=w.logout({onKeep:async()=>{await CLOUD.signOut();e.st.user=null;e.st.conflict=null;e.st.corrupt=null;e.st.meta.uid=null;e.st.meta.pendingSync=false;e.writeMeta(e.st.meta);e.updateStatus();I=null;w.toast(`로그아웃했어요. 이 기기 기록은 남아요.`,`orange`);U()},onClear:async()=>{await CLOUD.signOut();e.st.user=null;e.Local.wipeAllLocal();e.updateStatus();I=null;w.toast(`로그아웃하고 기기 기록도 비웠어요.`,`orange`);U()}})}function Z(n,r={}){L=n;if(!n.st.user)return;B();const i=typeof r.waitMs===`number`?r.waitMs:1200;let a=1;let o=null;const l=y(window.S?.r|0);const u=n.st.user.name||`사원`;const d=n.fmtNum(n.safePower());I=v({cls:`r1-sub lg-dim`,kind:`delete`,label:`계정 지우기`,onClose:()=>{if(o){clearTimeout(o);o=null}I=null}});const f=()=>{if(o){clearTimeout(o);o=null}if(!I||!I.el.isConnected)return;const r=a===2&&i>0;I.el.innerHTML=`
        <div class="l-cover r1-rays-orange"></div>
        <div class="r1-stage lg-sheet">
          <button type="button" class="r1-x x" data-x="1" data-dl="x" aria-label="닫기"></button>

          <div class="r1-midstack">
            <div class="r1-del-hero">
              <img src="${e}p/hero-c2.webp" alt="">
              <span class="r1-del-stamp">${a===1?`퇴사`:`최종`}</span>
            </div>

            <section class="r1-obj r1-env" aria-label="계정 지우기">
              <img class="r1-env-seal" src="${t}wax-seal.svg" alt="">
              <h2 class="r1-sheet-t" style="margin-bottom:10px">${a===1?`사원증을 반납할까요?`:`정말 지금 떠나실까요?`}</h2>
              <div class="r1-del-badge" style="margin-bottom:12px">
                <b>${s(l)} ${s(u)}</b>
                <span>${S.lv||1}레벨 · ${s(d)}</span>
              </div>
              ${a===1?`
                <ul class="r1-del-pts">
                  <li><i>1</i><span>이 브라우저의 사원증과 기록이 모두 지워져요</span></li>
                  <li><i>2</i><span>한 번 지우면 되돌릴 수 없어요</span></li>
                </ul>
              `:`
                <p class="r1-sheet-p" style="color:#a82422">지금 누르면 이 기기와 구글 기록이 모두 사라지고 새 사원증으로 돌아가요.</p>
              `}
            </section>

            <div class="r1-foot">
              ${a===1?`
                <button type="button" class="l-btn big mint" data-dl="stay">계속 다니기</button>
                <button type="button" class="l-btn mid coral" data-dl="next">퇴사 계속하기</button>
              `:`
                <button type="button" class="l-btn big coral ${r?`off`:``}" data-dl="yes" ${r?`disabled`:``}>
                  <img src="${t}i-warn.svg" alt="">${r?`잠시 뒤 열려요`:`정말 계정 지우기`}
                </button>
                <button type="button" class="l-btn mid white" data-dl="back">돌아가기</button>
              `}
            </div>
          </div>
        </div>
      `;I.el.querySelector(`[data-dl="x"]`).onclick=()=>B();if(a===1){I.el.querySelector(`[data-dl="stay"]`).onclick=()=>B();I.el.querySelector(`[data-dl="next"]`).onclick=()=>{c(`tap`);a=2;f()}}else{const e=I.el.querySelector(`[data-dl="yes"]`);I.el.querySelector(`[data-dl="back"]`).onclick=()=>{c(`tap`);a=1;f()};e.onclick=async()=>{if(e.disabled)return;window.SAVE?.suspend?.();window.SAVE?.clearCache?.();const t=await n.deleteAccountNow();if(t?.ok){window.SAVE?.clearCache?.();V();const e=()=>{window.SAVE?.resume?.()};if(window.BUS?.once)BUS.once(`tap`,e);else if(window.BUS?.on){const t=()=>{e();BUS.off?.(`tap`,t)};BUS.on(`tap`,t)}}else{window.SAVE?.resume?.()}};if(i>0){o=setTimeout(()=>{if(!e.isConnected)return;e.disabled=false;e.classList.remove(`off`);e.innerHTML=`<img src="${t}i-warn.svg" alt="">정말 계정 지우기`},i)}}};f()}function Q(t={},n={}){const r=typeof t.waitMs===`number`?t.waitMs:1200;let i=1;let a=null;const o=y(window.S?.r|0);const l=`${window.S?.lv||1}레벨`;const u=`${(window.SCENEFIX22?.pulls()??window.S?.taps??0).toLocaleString(`ko-KR`)}번`;const d=v({cls:`sv-dim`,label:`처음부터 다시 확인`,onClose:()=>{if(a){clearTimeout(a);a=null}n.onClosed?.()}});const f=()=>{if(a){clearTimeout(a);a=null}if(!d.el.isConnected)return;const p=i===2&&r>0;d.el.innerHTML=`
        <div class="l-cover"></div>
        <div class="r1-stage">
          <div class="r1-kit-center">
            <section class="l-win l-paper r1-kit-win sv-box" role="alertdialog" aria-label="처음부터 다시">
              <button type="button" class="r1-kit-x sv-x x" data-x="1" aria-label="닫기"></button>
              <img class="r1-clip-hero" src="${e}p/hero-c2.webp" alt="">
              <h2 class="r1-sheet-t">${i===1?`처음부터 다시 할까요?`:`정말 첫날로 돌아갈까요?`}</h2>
              <div class="r1-del-badge">
                <b>${s(o)} ${s(l)}</b>
                <span>뽑기 ${s(u)}</span>
              </div>
              ${i===1&&window.UX1?UX1.eraseListHtml():``}
              <p class="r1-sheet-p">${i===1?`위 기록이 모두 지워지고 첫날로 돌아가요. 직전 저장본은 이 브라우저에 따로 보관돼요.`:`실수로 누르지 않게 잠깐 뒤 단추가 열려요. 취소하면 기록은 그대로 남아요.`}</p>
              ${i===1&&window.SAFE?`<p class="r1-sheet-p sf-keep">다시 열고 싶으면 설정의 <b>기록 옮기기</b>를 누르세요.</p>`:``}
              <div class="r1-kit-acts">
                ${i===1?`
                  <button type="button" class="l-btn big mint" data-act="no">취소</button>
                  <button type="button" class="l-btn mid orange" data-act="next">계속하기</button>
                `:`
                  <button type="button" class="l-btn big coral ${p?`off`:``}" data-act="yes" ${p?`disabled`:``}>
                    ${p?`잠깐만요`:`처음부터 시작`}
                  </button>
                  <button type="button" class="l-btn mid white" data-act="back">취소</button>
                `}
              </div>
            </section>
          </div>
        </div>
      `;d.el.querySelector(`.l-cover`).onclick=()=>d.close();d.el.querySelector(`[data-x="1"]`).onclick=()=>d.close();if(i===1){d.el.querySelector(`[data-act="no"]`).onclick=()=>d.close();d.el.querySelector(`[data-act="next"]`).onclick=()=>{c(`tap`);i=2;f()}}else{const e=d.el.querySelector(`[data-act="yes"]`);d.el.querySelector(`[data-act="back"]`).onclick=()=>{c(`tap`);i=1;f()};e.onclick=()=>{if(e.disabled)return;d.close(true);n.resetGame?.(t)};if(r>0){a=setTimeout(()=>{if(!e.isConnected)return;e.disabled=false;e.classList.remove(`off`);e.textContent=`처음부터 시작`},r)}}};f();return{el:d.el,close:()=>d.close(true),get step(){return i}}}function $(e,n={}){document.querySelectorAll(`.sv-bar`).forEach(e=>e.remove());const r=document.createElement(`div`);r.className=`pr l-note r1-bar sv-bar`;r.setAttribute(`role`,`alert`);r.innerHTML=`
      <div class="r1-bar-hd"><img src="${t}i-warn.svg" alt=""><span>다른 창에서 이어서 진행 중</span></div>
      <p>${n.text||`새 기록을 덮어쓰지 않도록 이 창의 저장을 잠시 멈췄어요.`}</p>
      <div class="r1-bar-row">
        <button type="button" class="l-btn mid mint" data-sv="reload">새 기록 열기</button>
        <button type="button" class="l-btn mid white" data-sv="keep">이 창 계속</button>
      </div>
    `;document.body.append(r);r.querySelector(`[data-sv="reload"]`).onclick=()=>n.onReload?.();r.querySelector(`[data-sv="keep"]`).onclick=()=>{r.remove();n.onKeep?.()};return r}window.R1UI={openBadge:H,refreshBadge:U,openGoogle:W,openInApp:G,openConflict:K,openCorrupt:q,openOffline:J,openRename:Y,openLogout:X,openDelete:Z,openReset:Q,showTabConflict:$,closeSub:B,closeAll:V}})();
};
// p-r7.js
window.__D23.rest[65]=()=>{
;(()=>{"use strict";const e=`prime/art/`;const t=`cut/`;const n=`prime/bg/`;const r=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const i=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const a=()=>window.SAVE?.now?SAVE.now():Date.now();const o=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const s=e=>String(e==null?``:e).replace(/결재\s*펜/g,`서명 펜`).replace(/결재/g,`서명`).replace(/승인/g,`통과`).replace(/반려/g,`되돌림`).replace(/진상/g,`어려운 손님`).replace(/인턴/g,`신입`);const c=e=>s(typeof SLOT!==`undefined`&&SLOT[e]||`장비`);const l=e=>typeof nf===`function`?nf(e):Math.round(e).toLocaleString(`ko-KR`);const u=e=>{const t=Math.round(e||0);if(t>=99995e3)return(t>=1e10?Math.round(t/1e8).toLocaleString(`ko-KR`):+(t/1e8).toFixed(1))+`억`;if(t>=1e6)return Math.round(t/1e4).toLocaleString(`ko-KR`)+`만`;if(t>=1e4)return`${(t/1e4).toFixed(1).replace(/\.0$/,``)}만`;return t.toLocaleString(`ko-KR`)};const d=e=>Math.round(e).toLocaleString(`ko-KR`);let f=0;const p=(e=320)=>{f=Math.max(f,performance.now()+e)};const m=()=>performance.now()>=f;const h=(e,t,n,r=260)=>{e.querySelectorAll(t).forEach(e=>{e.addEventListener(`click`,t=>{if(e.disabled||!m())return;p(r);n(e.dataset,e,t)})})};const g=()=>{const e=document.body.offsetHeight||844;return e<=720?`r7-sm`:e>=880?`r7-lg`:``};function _(){window.ui?.();if(window.S?.auto&&!S.busy&&!document.querySelector(`.full`)){setTimeout(()=>{if(!document.querySelector(`.full`))window.tap?.()},300)}}function v(e,t,n){document.querySelectorAll(`.full.pr.r7-root.${e}`).forEach(e=>e.remove());window.KIT?.top?.close?.(1);const r=document.createElement(`div`);r.className=`full pr r7-root ${e} ${g()}`;r.setAttribute(`role`,`dialog`);r.setAttribute(`aria-label`,t);document.body.appendChild(r);p(320);const i=()=>{if(!r.isConnected){window.removeEventListener(`resize`,i);return}const e=document.body.offsetHeight||844;r.classList.toggle(`r7-sm`,e<=720);r.classList.toggle(`r7-lg`,e>=880)};window.addEventListener(`resize`,i);const a=e=>{if(!r.isConnected)return;p(320);window.removeEventListener(`resize`,i);if(!e)SND.fx(`tap`);r.remove();n?.();_()};return{el:r,close:a}}const y={loaded:false,loading:false,map:Object.create(null),listeners:[]};function b(e){if(e)y.listeners.push(e);if(y.loaded){e?.();return}if(y.loading)return;y.loading=true;const t=()=>{y.loaded=true;y.loading=false;y.listeners.splice(0).forEach(e=>{try{e()}catch{}})};if(typeof fetch!==`function`){t();return}fetch(`${n}bg.json`).then(e=>e.ok?e.json():null).then(e=>{if(e&&Array.isArray(e.places)){e.places.forEach(e=>{if(!e||!e.ready||!e.industry||!e.layers)return;if(!y.map[e.industry]||e.order===1)y.map[e.industry]=e})}t()}).catch(t)}function x(e,t){const r=y.map[e];if(!r||!r.layers)return``;return[`far`,`mid`,`floor`].map(e=>{const i=r.layers[e];if(!i)return``;const a=n+(i.webp||i.svg);const o=i.svg?n+i.svg:``;return`<img class="${t} r7-${e}" src="${a}" ${o&&o!==a?`data-r7-fb="${o}"`:``} alt="">`}).join(``)}function C(e){e.querySelectorAll(`img[data-r7-fb]`).forEach(e=>{e.addEventListener(`error`,()=>{const t=e.getAttribute(`data-r7-fb`);if(t&&e.src!==t){e.removeAttribute(`data-r7-fb`);e.src=t}else e.style.display=`none`})})}function w(e,t){const n=window.GEARVIEW||window.GEAR;if(!n)return false;if(e===`merge`){if(typeof n.openMerge===`function`){n.openMerge();return true}if(typeof n.merge===`function`){n.merge();return true}if(typeof n.open===`function`){n.open(`merge`);return true}}if(e===`prom`){if(typeof n.openPromote===`function`){n.openPromote();return true}if(typeof n.openMerge===`function`){n.openMerge(`up`);return true}if(typeof n.open===`function`){n.open(`promote`);return true}}if(e===`train`){if(typeof n.openTrain===`function`){n.openTrain(t);return true}if(typeof n.train===`function`){n.train(t);return true}if(typeof n.open===`function`){n.open(`train`,t);return true}}if(e===`dis`){if(typeof n.openBag===`function`){n.openBag(`dis`);return true}if(typeof n.openDis===`function`){n.openDis();return true}if(typeof n.open===`function`){n.open(`bag`);return true}}if(e===`swap`){if(typeof n.openSwap===`function`){n.openSwap();return true}}return false}function T(e){if(e===0&&w(`merge`))return true;if(e===1&&w(`prom`))return true;if(e===2&&w(`dis`))return true;if(e===3&&w(`swap`))return true;if(typeof window._r7OldWork===`function`){window._r7OldWork(e);return true}return false}function E(e){if(w(`train`,e))return true;if(typeof window.openEnh===`function`){window.openEnh(e);return true}return false}function D(t,n,a){const o=Math.max(0,Math.min(11,t|0));const s=r[n]||`badge`;const c=i[o]||`F`;const l=`${e}p/${s}-${c}.webp`;if(window.GR?.slot){return GR.slot(o,l,a)}return`<span class="l-slot" data-g="${c}" style="--z:${a.size||54}px"><img src="${l}" alt=""></span>`}function O(e){if(!e)return``;if(e===`new`||e===`!`)return`<em class="l-dot new" aria-label="알림"></em>`;return`<em class="l-dot">${o(e)}</em>`}const k=`<svg class="r7-wk-jump-arrow" viewBox="0 0 28 28" aria-hidden="true">
    <path d="M3 10h12V4l11 10-11 10v-6H3z" fill="#ff9d2b" stroke="#342520" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M5 12h11V8l7 6-7 6v-4H5z" fill="#ffc35a"/>
  </svg>`;function A(){const e=e=>{let t=-1;for(let n=0;n<12;n++){const r=(n+e*5+2)%12;if(S.inv[r][e]>(t<0?0:S.inv[t][e]))t=r}return t};const t=(e,t,n)=>{if(e<0||!S.gear[e])return 0;const r=S.gear[e],i=power();return Math.max(0,Math.round(ST.power({i:e,g:{...r,t,q:n,p:itemP(t,r.l,n)}})-i))};const n=[],r=[];for(let i=NS-1;i>=0;i--){const a=invN(i),o=wornAt(i);if(!a&&o<0)continue;const[s,c]=ofStep(i);const l={n:i,c:a,w:o,t:s,q:c,i:o>=0?o:Math.max(0,e(i))};if(c===maxQ(s)&&s<GN-1){if(canProm(i))r.push({...l,dp:t(o,s+1,1)})}else if(c<maxQ(s)){if(canStar(i))n.push({...l,dp:t(o,s,c+1)})}}const i=e=>window.OPEN?.is?.(e)===false;const a=i(`workshop_merge`),o=i(`gear_training`);if(a){n.length=0;r.length=0}const s=e=>e.find(e=>e.w>=0)||e[0]||null;const c=s(r);const l=s(n);const u=TM.find(`enh`)?.[0]||null;const d=[];if(window.ENH){for(let e=0;e<12;e++)if(!o&&ENH.ready(e))d.push(e)}d.sort((e,t)=>(S.enh[e]||0)-(S.enh[t]||0));const f=d.length?d[0]:S.gear.findIndex(Boolean)>=0?S.gear.findIndex(Boolean):0;let p=0,m=1,h=1;if(window.ENH&&S.gear[f]){m=ENH.plan(f)+1;if(m<=ENH.LAST){const e=S.enh[f];const t=power();S.enh[f]=m;p=Math.max(0,Math.round(power()-t));S.enh[f]=e;h=ENH.odds(f,m)}}let g=0;const _=[0,0,0,0];for(let e=0;e<GN;e++){if(S.policy[e]!==`dis`&&!recDis(e))continue;for(let t=0;t<12;t++){for(let n=1;n<=maxQ(e);n++){const r=S.inv[t][stepOf(e,n)];if(!r)continue;g+=r;D8.dismantle[e][n-1].forEach((e,t)=>{_[t]+=e*r})}}}const v=window.ITEMS?.S;const y=!!window.ITEMS?.has?.(`tape`);const b=v?v.tape:0;const x=window.ITEMS?.skill?ITEMS.skill():0;const C=window.ITEMS?.luck?Math.round(ITEMS.luck()*100):10;const w=v?Object.keys(v.fresh||{}).length:0;const T=S.shop?.trips?.home?.length||0;const E=!!document.querySelector(`#hm-nav [data-t="3"] .l-dot`);const D=S.inv.reduce((e,t)=>e+t.reduce((e,t)=>e+t,0),0);const O=ST.best?ST.best():{list:[]};const k=O.list.length;return{mergeOk:n,promOk:r,bestProm:c,bestMerge:l,enhRun:u,enhReady:d,bestEnhSlot:f,bestEnhDp:p,bestEnhNext:m,bestEnhRate:h,disCnt:g,disYield:_,mergeShut:a,trainShut:o,hasTape:y,tapeVal:b,skillLv:x,luckPct:C,freshN:w,tripHome:T,bookDot:E,stockN:D,wearN:k,wear:O}}function j(){document.querySelectorAll(`.full.k-pg, .full.sh-shop`).forEach(e=>e.remove());let n=null;const{el:a,close:s}=v(`r7-wk`,`작업실`,()=>{if(n)clearInterval(n);window.KIT?.tabOn?.(2)});window.KIT?.tabOn?.(1);function d(){if(!a.isConnected)return;const n=A();const f=a.classList.contains(`r7-sm`);const p=f?50:60,m=f?66:82;const g=e=>`${t}ui/npc-work/${e}.webp`;let _;if(n.bestProm){const e=n.bestProm;_={npc:3,say:`${c(e.i)} 승급`,big:e.dp>0?`+${u(e.dp)}`:`${gname(e.t+1)} 등급`,from:{slot:e.i,grade:e.t,stars:e.q,maxQ:maxQ(e.t)},to:{slot:e.i,grade:e.t+1,stars:1,maxQ:maxQ(e.t+1)},cta:`${gname(e.t+1)} 등급으로 승급`,cls:``,act:`prom`}}else if(n.bestMerge){const e=n.bestMerge;_={npc:1,say:`${c(e.i)} 별 올리기`,big:e.dp>0?`+${u(e.dp)}`:`별 ${e.q+1}`,from:{slot:e.i,grade:e.t,stars:e.q,maxQ:maxQ(e.t)},to:{slot:e.i,grade:e.t,stars:e.q+1,maxQ:maxQ(e.t)},cta:`${n.mergeOk.length}가지 합치기`,cls:``,act:`merge`}}else if(n.wearN){const e=[...n.wear.list].sort((e,t)=>t.g.t-e.g.t||t.g.q-e.g.q)[0],t=S.gear[e.i],r=Math.round(n.wear.p1-n.wear.p0);_={npc:3,say:`더 센 장비가 있어요`,big:r>0?`+${window.PLAIN?PLAIN.fmtPow(r):u(r)}`:`${n.wearN}개`,from:t?{slot:e.i,grade:t.t,stars:t.q,maxQ:maxQ(t.t)}:null,to:{slot:e.i,grade:e.g.t,stars:e.g.q,maxQ:maxQ(e.g.t)},cta:window.PLAIN?PLAIN.EQUIP_LABEL:`한 번에 장착`,cls:`mint`,act:`wear`}}else if(n.enhReady.length&&S.gear[n.bestEnhSlot]){const e=n.bestEnhSlot,t=S.gear[e];_={npc:1,say:`${c(e)} 연수`,big:n.bestEnhDp>0?`+${u(n.bestEnhDp)}`:`+${n.bestEnhNext}`,from:{slot:e,grade:t.t,plus:n.bestEnhNext-1},to:{slot:e,grade:t.t,plus:n.bestEnhNext},cta:`연수 보내기`,cls:`mint`,act:`train`}}else{const e=Math.max(0,S.gear.findIndex(Boolean)),t=S.gear[e]||{t:0,q:1};const r=Math.min(GN-1,t.t+1);_={npc:1,say:n.disCnt>0?`안 쓰는 장비`:r>t.t?`다음 목표`:`열두 칸 모두`,big:n.disCnt>0?`${n.disCnt}개`:r>t.t?`${gname(r)} 등급`:`최고예요`,from:{slot:e,grade:t.t,stars:t.q||1,maxQ:maxQ(t.t)},to:{slot:e,grade:r,stars:1,maxQ:maxQ(r)},cta:n.disCnt>0?`재료로 바꾸기`:`장비 뽑으러 가기`,cls:`mint`,act:n.disCnt>0?`dis`:`draw`}}const v=n.mergeOk.length+n.promOk.length;const y=n.enhRun;const b=D8.mats||[];const x=[{act:n.promOk.length&&!n.mergeOk.length?`prom`:`merge`,cls:`r7-a`,name:`합치기`,stat:n.mergeShut?`아직 잠김`:WORK.step()<4?WORD2(`기계 4단계`):v?`${v}가지`:`둘이 하나로`,lock:n.mergeShut||WORK.step()<4,dot:v,pic:`${e}p/${r[(n.bestProm||n.bestMerge)?.i??1]}-${i[(n.bestProm||n.bestMerge)?.t??1]}.webp`,two:true,pet:`turtle-idle`,fx:.365,fy:.967,side:`r`},{act:`train`,cls:`r7-b`,name:`연수`,stat:n.trainShut?`아직 잠김`:y?hm(TM.left(y)):n.enhReady.length?`+${n.bestEnhNext} 가능`:`+${S.enh[n.bestEnhSlot]||0}`,id:y?y.id:0,v:y?Math.min(1,(TM.pct(y)||0)/100):0,lock:n.trainShut,dot:y?0:n.enhReady.length,pic:`${t}R7/r7-prop-train-diploma/1.webp`,board:`+${y?y.n:n.bestEnhNext}`,pet:`owl-idle`,fx:.573,fy:.967,side:`l`},{act:`stash`,cls:`r7-c`,name:`보관함`,stat:n.wearN?`더 센 것 ${n.wearN}`:n.stockN?`${l(n.stockN)}개`:`비어 있어요`,dot:n.wearN,pic:`${e}p/k-boxes.webp`,pet:`ant-cheer`,fx:.622,fy:.892,side:`r`},{act:`dis`,cls:`r7-d`,name:`분해`,stat:n.disCnt?`${n.disCnt}개`:`재료로 바꿔요`,dot:n.disCnt,pic:`${t}item2/item2-6/5.webp`,pet:`hedgehog-idle`,fx:.492,fy:.967,side:`r`}];let C=0;const w=e=>{if(!e||C>=3)return``;C++;return O(typeof e===`number`?String(Math.min(99,e)):e)};a.innerHTML=`
        <header class="r7-wk-stage">
          <img class="r7-wk-stage-bg" src="${t}ui/scene-flat/work.webp" alt="">
          <h1 class="r7-wk-title">작업실</h1>
          <div class="r7-wk-side" aria-label="출장 가방과 외근 바로가기">
            <button type="button" data-r7-act="bag" aria-label="출장 가방"><img src="${t}R7/r7-icon-suitcase/1.webp" alt=""><span>출장 가방</span>${w(n.freshN?`new`:``)}</button>
            <button type="button" data-r7-act="trip" aria-label="외근"><img src="${t}R7/r7-icon-trip-board/1.webp" alt=""><span>외근</span>${w(n.tripHome)}</button>
          </div>
          <img class="r7-wk-npc" src="${g(_.npc)}" alt="작업실 담당 직원">
          <div class="l-dark r7-wk-talk" aria-live="polite"><b>${o(_.say)}</b><strong>${o(_.big)}</strong></div>
          <div class="r7-wk-jump">
            ${_.from?D(_.from.grade,_.from.slot,{size:p,stars:_.from.stars,maxQ:_.from.maxQ,plus:_.from.plus,tag:false}):`<span class="r7-wk-none" style="width:${p}px;height:${p}px">빈칸</span>`}
            ${k}
            ${D(_.to.grade,_.to.slot,{size:m,stars:_.to.stars,maxQ:_.to.maxQ,plus:_.to.plus,shine:true,tag:false})}
          </div>
          <div class="r7-wk-front"></div>
        </header>

        <button type="button" class="r7-wk-mats" data-r7-act="swap" aria-label="재료 바꾸기">
          ${S.mat.map((e,n)=>`<span><img src="${t}ui/items-2/${n+1}.webp" alt=""><b>${u(e)}</b><small>${o(b[n]||``)}</small></span>`).join(``)}
          <i>바꾸기</i>
        </button>

        <main class="r7-wk-desk">
          <button type="button" class="l-btn ${_.act===`wear`?`mid`:`big`} ${_.cls} r7-wk-hero-cta" data-r7-act="${_.act}">${o(_.cta)}</button>
          <section class="r7-wk-bay" aria-label="작업실 네 자리">
            ${x.map(n=>`
              <button type="button" class="r7-wk-st ${n.cls} ${n.lock?`r7-lock`:``}" data-r7-act="${n.act}">
                <span class="r7-wk-pic">
                  ${n.board?`<u>${o(n.board)}</u>`:``}
                  <img src="${n.pic}" alt="">
                  ${n.two?`<img class="r7-wk-two" src="${n.pic}" alt=""><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#fff" stroke="#342520" stroke-width="2.6" stroke-linejoin="round"/></svg>`:``}
                  ${n.pet?`<img class="r7-wk-pet r7-pet-${n.side}" src="${t}mini/${n.pet}.webp" alt="" style="--fx:${n.fx};--fy:${n.fy}">`:``}
                </span>
                <span class="r7-wk-plank"><b>${n.name}</b><small ${n.id?`data-r7-enh="${n.id}"`:``}>${n.lock?`<img src="${e}i-lock.svg" alt="">`:``}${o(n.stat)}</small></span>
                ${n.id?`<span class="r7-wk-prog"><i style="width:${Math.round(n.v*100)}%"></i></span>`:``}
                ${w(n.dot)}
              </button>`).join(``)}
          </section>
        </main>

        <nav class="l-nav" aria-label="아래 메뉴">
          <button type="button" data-r7-nav="shop"><img src="${e}p/t-shop.webp" alt=""><span>상점</span></button>
          <button type="button" class="on" aria-current="page" data-r7-nav="work"><img src="${e}p/t-work.webp" alt=""><span>작업실</span></button>
          <button type="button" data-r7-nav="home" data-x="1"><img src="${e}p/t-cap.webp" alt=""><span>뽑기</span></button>
          <button type="button" data-r7-nav="book"><img src="${e}p/t-book.webp" alt=""><span>도감</span>${n.bookDot&&C<3?`<em class="l-dot new"></em>`:``}</button>
          <button type="button" data-r7-nav="char"><img src="${e}p/t-me.webp" alt=""><span>캐릭터</span></button>
        </nav>
      `;window.GR?.wire?.(a);h(a,`[data-r7-act]`,e=>{SND.fx(`tap`);const t=e.r7Act;if(t===`merge`){s(1);T(0)}else if(t===`prom`){s(1);T(1)}else if(t===`dis`){s(1);T(2)}else if(t===`swap`){s(1);T(3)}else if(t===`train`){s(1);E(n.bestEnhSlot)}else if(t===`stash`){s(1);window.GEARVIEW?.openBag?.()}else if(t===`wear`){if(window.PLAIN?.equipBest){PLAIN.equipBest({onDone:()=>{d();a.querySelector(`.r7-wk-stage`)?.classList.add(`r7-wk-hop`)}})}else{const e=power();ST.dress();SND.fx(`wear`);d();a.querySelector(`.r7-wk-stage`)?.classList.add(`r7-wk-hop`);const t=Math.round(power()-e);if(t>0&&typeof toast===`function`)toast(`전투력 +${u(t)}`)}}else if(t===`draw`){s(1);if(window.PPC?.goDraw)PPC.goDraw();else if(window.PDAY?.on)PDAY.openTab(1)}else if(t===`bag`){s(1);window.ITEMS?.openBag?.(`fight`)}else if(t===`trip`){s(1);window.openTrip?.()}});h(a,`[data-r7-nav]`,e=>{const t=e.r7Nav;if(t===`work`)return;SND.fx(`tab`);s(1);if(t===`shop`)window.openShop?.();else if(t===`book`)window.openBook?.();else if(t===`char`)window.openChar?.()})}d();n=setInterval(()=>{if(!a.isConnected){clearInterval(n);return}const e=a.querySelector(`[data-r7-enh]`);if(e){const t=TM.list?.find(t=>t.id===+e.dataset.r7Enh);if(t)e.textContent=hm(TM.left(t));else d()}},1e3);return{el:a,re:d,close:s}}const M={a:{name:`공격`,cls:`coral`,svg:`<svg class="r7-bg-pip" viewBox="0 0 16 16"><path d="M8 2l6 11H2z" fill="#f2574c" stroke="#342520" stroke-width="2" stroke-linejoin="round"/></svg>`},g:{name:`버팀`,cls:`mint`,svg:`<svg class="r7-bg-pip" viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="2" fill="#2cc0a2" stroke="#342520" stroke-width="2"/></svg>`},t:{name:`때맞춤`,cls:`orange`,svg:`<svg class="r7-bg-pip" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="#ff9d2b" stroke="#342520" stroke-width="2"/></svg>`},x:{name:`만능`,cls:`white`,svg:`<svg class="r7-bg-pip" viewBox="0 0 16 16"><path d="M8 1.6l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.4l-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#ffd94d" stroke="#342520" stroke-width="1.8" stroke-linejoin="round"/></svg>`}};const N={m5:`${t}ui/items-1/1.webp`,m30:`${t}ui/items-1/2.webp`,m120:`${t}ui/items-1/3.webp`,m480:`${t}ui/items-1/4.webp`};function P(e,t){if(N[t])return`<img src="${N[t]}" alt="">`;const n=e.P[t]?.cut||{tape:`cut/item2/item2-4/4.webp`,piece:`cut/item2/item2-4/5.webp`}[t];if(n)return`<img src="${n}" alt="">`;return e.pic?e.pic(t):``}function F(e,t){if(!t)return`지금 힘으로 보스 도전 가능!`;const n=e.tagsOf(t);if(e.oneOf(n))return`같은 색 셋을 챙기면 1.25배`;if(e.mixOf(n))return`세 색을 고루 챙겨 보호막 10%`;return`다음 보스 맞춤 준비물`}function I(n,r=`fight`,i){n.closeLost();const a=n.drawers();let c=Math.max(0,a.findIndex(([e])=>e===r));const l=e=>{const t=a[e]?.[0]||`fight`;const r=n.D.items.filter(e=>e.drawer===t&&n.opened(e.id)).map(e=>e.id);const i=r.find(e=>n.have(e)>0)||r[0];n.setSel(i?[i,n.lowOf(i)]:null)};l(c);if(i&&n.opened(i))n.setSel([i,n.lowOf(i)]);let u=null;const{el:d,close:f}=v(`r7-bg`,`출장 가방`,()=>{if(u)clearInterval(u);n.setBag(null);for(const e in n.I.fresh)delete n.I.fresh[e];n.resume()});const p={el:d,re:y,close:f};n.setBag(p);function m(t){const r=n.opened(t.id);const i=n.cntOf(t.id);const a=t.tag?M[t.tag]:null;const s=n.getSel();const c=s&&s[0]===t.id;const l=[`r7-bg-cell`,t.tag?`r7-t${t.tag}`:``,c?`r7-sel`:``,r&&i===0?`r7-zero`:``].filter(Boolean).join(` `);return`
        <button type="button" class="${l}" data-r7-pick="${t.id}" aria-label="${o(t.name)} ${r?`${i}개`:`${t.day}일째 열림`}">
          ${a?a.svg:``}
          <span class="r7-bg-pic">${P(n,t.id)}</span>
          ${r?`<u>${i}</u>`:`<img class="r7-bg-lk" src="${e}i-lock.svg" alt=""><span class="r7-bg-day">${t.day}일</span>`}
          ${n.I.fresh[t.id]?`<em class="l-dot new" aria-label="새 준비물"></em>`:``}
        </button>
      `}function g(t){const r=n.D.items.filter(e=>e.drawer===t&&!e.boss&&e.day>n.I.day&&e.day<99).sort((e,t)=>e.day-t.day)[0];if(!r)return``;return`
        <div class="r7-bg-cell r7-zero" aria-label="${o(r.name)} ${r.day}일째 열림">
          <span class="r7-bg-pic">${P(n,r.id)}</span>
          <img class="r7-bg-lk" src="${e}i-lock.svg" alt="">
          <span class="r7-bg-day">${r.day}일</span>
        </div>
      `}function _(e){const t=n.D.items.filter(t=>t.drawer===e);if(e===`fight`){const e=[{id:`paper`,title:`맞춤 서류`,tape:`coral`,note:`보스 약점 채우기`},{id:`tool`,title:`현장 도구`,tape:`mint`,note:`업종 일치 시 1.5배`},{id:`move`,title:`한 수`,tape:`orange`,note:`전투 중 자동 발동`}];return e.map(e=>{const r=t.filter(t=>t.group===e.id&&n.opened(t.id));if(!r.length)return``;return`
            <div class="r7-bg-grp">
              <div class="r7-bg-grp-hd">
                <span class="l-tape ${e.tape}">${e.title} ${r.length}종</span>
                <span class="r7-bg-grp-note">${e.note}</span>
              </div>
              <div class="r7-bg-grid">${r.map(m).join(``)}</div>
            </div>
          `}).join(``)+(()=>{const e=g(`fight`);return e?`<div class="r7-bg-grp"><div class="r7-bg-grp-hd"><span class="l-tape white">다음에 열려요</span></div><div class="r7-bg-grid">${e}</div></div>`:``})()}const r=t.filter(e=>n.opened(e.id));let i=``;if(e===`time`){const e=n.waits();const t=e[n.getWsel()%(e.length||1)];i=`
          <div class="r7-bg-waits">
            <div class="r7-bg-grp-hd"><span class="l-tape orange">지금 기다리는 일</span></div>
            ${n.WK.map(([r,i],a)=>{const c=e.find(e=>e.kind===r);if(c){const r=e.indexOf(c);return`
                  <button type="button" class="r7-bg-wrow ${c===t?`r7-sel`:``}" data-r7-w="${r}">
                    <b>${o(s(n.waitN(c)))}</b>
                    <div class="l-bar orange r7-bg-wbar" style="--v:${(TM.pct(c)||0)/100}"></div>
                    <span data-r7-wtm="${c.id}">${hm(TM.left(c))}</span>
                  </button>
                `}return`
                <button type="button" class="r7-bg-wrow" data-r7-idle="${a}">
                  <b>${o(i)}</b>
                  <span>쉬는 중 · 열기</span>
                </button>
              `}).join(``)}
          </div>
        `}else if(n.has(`week`)){i=`
          <div class="r7-bg-grp-hd" style="margin-top:4px"><span class="l-tape">이 서랍 요일 배달</span></div>
          <div class="r7-bg-cal">
            ${n.WD.map((t,r)=>`
              <div class="${r===n.week()?`r7-today`:``}">
                <b>${t}</b>
                ${n.D.week[r].filter(([t])=>n.P[t].day<=n.I.day&&n.P[t].drawer===e).slice(0,2).map(([e])=>P(n,e)).join(``)}
              </div>
            `).join(``)}
          </div>
        `}return`
        <div class="r7-bg-grp-hd">
          <span class="l-tape">${o(a[c][1])}</span>
          <span class="r7-bg-grp-note">${o(n.DW[e]||``)}</span>
        </div>
        <div class="r7-bg-grid">
          ${r.map(m).join(``)}
          ${g(e)}
        </div>
        ${i}
      `}function y(){if(!d.isConnected)return;const r=a[c]?.[0]||`fight`;const i=n.skill();const u=i>9?1:Math.max(0,Math.min(1,(n.I.craftN-n.XP[i])/(n.XP[i+1]-n.XP[i])));const m=Math.round(n.luck()*100);const g=n.advise({n:S.stage,goal:0});const v=g.s?[`p`,`t`,`m`].map(e=>g.s[e+`n`]?g.s[e]:null):[null,null,null];const b=n.detail();const x=d.querySelector(`.r7-bg-drawer`)?.scrollTop||0;const C=b?.x;const w=C?.tag?M[C.tag]:null;const T=b?n.packs(b.id):[0,0,0];const E=b?.m;const D=b?.l||[];const O=E&&E[2]===`go`;const k=!O?`off`:E[1]===`merge`||E[1]===`up`||E[1]===`pick`?``:`mint`;d.innerHTML=`
        <header class="r7-head r7-bg-lid">
          <span class="r7-bg-handle" aria-hidden="true"></span>
          <button type="button" class="r7-help" data-r7-help="1" aria-label="출장 가방 도움말"><span>?</span></button>
          <button type="button" class="r7-x" data-x="1" aria-label="닫기"></button>
          <div class="r7-banner">
            <span class="r7-banner-strap r7-sl-l" aria-hidden="true"></span>
            <span class="r7-banner-strap r7-sl-r" aria-hidden="true"></span>
            <h1 class="r7-banner-plate">
              <img class="r7-bg-bag-prop" src="${t}R7/r7-icon-suitcase/1.webp" alt="" aria-hidden="true">
              <b class="r7-duo r7-banner-title" data-txt="출장 가방">출장 가방</b>
            </h1>
          </div>

          <div class="r7-bg-top-row">
            <button type="button" class="r7-bg-tape-btn" data-r7-tape="1" aria-label="테이프 ${n.I.tape}개 바꾸기">
              <span class="l-pill r7-bg-tape-pill">
                <img src="${t}item2/item2-4/4.webp" alt="">
                테이프 ${n.I.tape}
              </span>
            </button>
            <div class="r7-bg-skill-wrap">
              <span class="r7-bg-skill-label">손재주 ${i}단 · 덤 ${m}%</span>
              <div class="l-bar orange r7-bg-skill-bar" style="--v:${u}">
                <b>${i}/10</b>
              </div>
            </div>
          </div>

          <button type="button" class="l-note r7-bg-combo" data-r7-pickboss="1" aria-label="다음 보스 맞춤 준비물 고르기">
            <img class="r7-bg-combo-npc" src="${t}ui/npc-work/2.webp" alt="">
            <div class="r7-bg-combo-slots">
              ${v.map(t=>t?`<span class="r7-bg-cslot">${P(n,t)}</span>`:`<span class="r7-bg-cslot r7-empty"><img src="${e}i-plus.svg" alt=""></span>`).join(``)}
            </div>
            <div class="r7-bg-combo-info">
              <strong class="r7-bg-combo-tag">${o(F(n,g.s))}</strong>
              <div class="l-bar mint r7-bg-combo-bar" style="--v:${Math.max(.06,Math.min(1,g.z))}">
                <b>${g.s?`${o(n.pctT(g.a))} → ${o(n.pctT(g.z))}`:`맨손 ${o(n.pctT(g.a))}`}</b>
              </div>
            </div>
          </button>

          <span class="r7-bg-clasp r7-cl-l" aria-hidden="true"></span>
          <span class="r7-bg-clasp r7-cl-r" aria-hidden="true"></span>
        </header>

        <main class="r7-bg-body">
          <div class="l-wtabs r7-bg-tabs" role="tablist" aria-label="가방 서랍">
            ${a.map(([e,t],n)=>`
              <button type="button" role="tab" class="l-wtab ${n===c?`on`:``}" data-r7-dr="${n}" aria-selected="${n===c}">
                ${o(t)}
              </button>
            `).join(``)}
          </div>

          <section class="l-tray r7-bg-drawer" aria-label="준비물 목록">
            ${_(r)}
            <button type="button" class="r7-bg-skip" data-skip="1">시험용: 하루 넘기기</button>
          </section>
        </main>

        <footer class="l-paper r7-bg-foot" aria-label="선택한 준비물 상세">
          ${b?`
            <div class="r7-bg-det-top">
              <div class="r7-bg-det-pic">${P(n,b.id)}</div>
              <div class="r7-bg-det-info">
                <div class="r7-bg-det-hd">
                  <strong class="r7-bg-det-name">${o(C.name)}</strong>
                  ${w?`<span class="l-tape ${w.cls} r7-bg-det-tag">${w.name}</span>`:``}
                </div>
                <p class="r7-bg-det-eff">${o(s(b.t))}</p>
                <p class="r7-bg-det-desc">${o(s(C.desc))}</p>
              </div>
            </div>

            ${C.tiers===3&&n.has(`up`)?`
              <div class="r7-bg-tiers" role="group" aria-label="단계 고르기">
                ${[1,2,3].map(e=>`
                  <button type="button" class="l-btn sm ${b.k===e?`yellow`:``} r7-bg-tier-btn" data-r7-tier="${e}">
                    ${e}단계 · ${T[e-1]}개
                  </button>
                `).join(``)}
              </div>
            `:``}

            <div class="r7-bg-act-row">
              <button type="button" class="l-btn mid ${k} r7-bg-act-main" data-r7-m="${E?E[1]:`none`}" ${!O?`disabled`:``}>
                ${o(s(E?E[0]:``))}
              </button>
              ${D.length===1?`
                <button type="button" class="l-btn sm r7-bg-act-sub" data-r7-m="${D[0][1]}">
                  ${o(s(D[0][0].replace(`분해: 테이프 `,`분해 +`)))}
                </button>
              `:``}
            </div>
            ${D.length>1?`
              <div class="r7-bg-sublinks">
                ${D.map(([e,t])=>`<button type="button" data-r7-m="${t}">${o(s(e))}</button>`).join(``)}
              </div>
            `:``}
          `:``}
        </footer>
      `;const A=d.querySelector(`.r7-bg-drawer`);if(A&&x)A.scrollTop=x;h(d,`[data-x="1"]`,()=>f());h(d,`[data-r7-help]`,()=>{SND.fx(`tap`);n.helpBag()});h(d,`[data-r7-tape]`,()=>{if(!n.has(`tape`)){SND.fx(`no`);toast(`테이프는 4일째부터 쓸 수 있어요.`);return}SND.fx(`tap`);n.openTape(p)});h(d,`[data-r7-pickboss]`,()=>{SND.fx(`tap`);n.openPick({n:S.stage,goal:0},g.s)});h(d,`[data-r7-dr]`,e=>{c=+e.r7Dr;l(c);SND.fx(`tap`);y()},150);h(d,`[data-r7-pick]`,e=>{const t=e.r7Pick;n.setSel([t,n.lowOf(t)]);delete n.I.fresh[t];SND.fx(`sel`);y()},120);h(d,`[data-r7-tier]`,e=>{const t=n.getSel();if(!t)return;n.setSel([t[0],+e.r7Tier]);SND.fx(`sel`);y()},120);h(d,`[data-r7-w]`,e=>{n.setWsel(+e.r7W);SND.fx(`sel`);y()},120);h(d,`[data-r7-idle]`,e=>{SND.fx(`tap`);f(1);n.WK[+e.r7Idle]?.[2]?.()});h(d,`[data-r7-m]`,e=>{n.doIt(e.r7M,p)},280);h(d,`[data-skip]`,()=>{n.skipDay(p)},300)}y();u=setInterval(()=>{if(!d.isConnected){clearInterval(u);return}d.querySelectorAll(`[data-r7-wtm]`).forEach(e=>{const t=TM.list?.find(t=>t.id===+e.dataset.r7Wtm);if(t)e.textContent=hm(TM.left(t))})},1e3);return p}const L={it:{id:`boss_angry_dir`,name:`버럭 호통 부장님`,pic:`${t}mob3/boss4-01/1.webp`,home:`${t}mob3/boss4-01/2.webp`,sayIn:`다들 이리 와! 다시!`,sayHome:`나도 집에 가고 싶었어!`},food:{id:`boss_food_peak`,name:`피크타임 점장님`,pic:`${t}mob3/boss4-01/3.webp`,home:`${t}mob3/boss4-01/4.webp`,sayIn:`12시 10분! 불 올려!`,sayHome:`피크 끝! 다들 밥 먹자!`},hospital:{id:`boss_hosp_chief`,name:`밤샘 당직 과장님`,pic:`${t}mob3/boss4-04/3.webp`,home:`${t}mob3/boss4-04/4.webp`,sayIn:`회진 두 바퀴만 더 돌자!`,sayHome:`믿고 맡길게! 집으로!`},build:{id:`boss_build_exec`,name:`공기 단축 소장님`,pic:`${t}mob3/boss4-05/1.webp`,home:`${t}mob3/boss4-05/2.webp`,sayIn:`다음 주 금요일까지 되지?`,sayHome:`튼튼한 게 최고! 오늘 끝!`},tv:{id:`boss_tv_live`,name:`생방 10초 전 피디`,pic:`${t}mob3/boss4-04/5.webp`,home:`${t}mob3/boss4-04/6.webp`,sayIn:`생방 10초 전! 1번 큐!`,sayHome:`생방 무사고! 다들 퇴근!`},ship:{id:`boss_ship_dawn`,name:`새벽 배송 센터장`,pic:`${t}mob3/boss4-05/3.webp`,home:`${t}mob3/boss4-05/4.webp`,sayIn:`아침 7시 정각 도착 보장!`,sayHome:`조기 도착 끝! 푹 잡니다!`}};const R={it:{id:`promo_r2`,name:`5시 55분 팀장님`,pic:`${t}mob3/boss4-02/3.webp`,home:`${t}mob3/boss4-02/4.webp`,sayIn:`간단한 건데 오늘 중으로만~`,sayHome:`내일 합시다! 같이 퇴근!`},food:{id:`boss_food_menu`,name:`신메뉴 집착 본부장`,pic:`${t}mob3/boss4-04/1.webp`,home:`${t}mob3/boss4-04/2.webp`,sayIn:`민트 김치 버거 한 입만!`,sayHome:`역시 기본이 최고! 퇴근!`},hospital:{id:`promo_r5`,name:`10원 감사실장`,pic:`${t}mob3/boss4-03/3.webp`,home:`${t}mob3/boss4-03/4.webp`,sayIn:`참석 3명인데 왜 4잔이죠?`,sayHome:`10원 찾았다! 완벽 감사!`},build:{id:`promo_r3`,name:`목표 올리는 본부장님`,pic:`${t}mob3/boss4-02/5.webp`,home:`${t}mob3/boss4-02/6.webp`,sayIn:`이번 목표 1.5배로 가죠!`,sayHome:`통과! 본부장으로 모십니다!`},tv:{id:`promo_r4`,name:`회식에 진심 전무님`,pic:`${t}mob3/boss4-03/1.webp`,home:`${t}mob3/boss4-03/2.webp`,sayIn:`2차는 노래방 딱 30분만!`,sayHome:`전원 택시 타! 나도 간다!`},ship:{id:`promo_r6`,name:`까다로운 대주주`,pic:`${t}mob3/boss4-03/5.webp`,home:`${t}mob3/boss4-03/6.webp`,sayIn:`칼퇴하고 회사가 클까요?`,sayHome:`일찍 가도 잘 크네요!`}};const z=(e,t)=>{const n=IND[e.ind]?.[1]||`it`;return Math.floor((t||0)/6)%2===1&&R[n]?R[n]:L[n]};const B={piece:`${t}item2/item2-4/5.webp`,paper:`${t}ui/items-2/1.webp`,clip:`${t}ui/items-2/2.webp`,ink:`${t}ui/items-2/3.webp`};function V(n){const r=n.guestOf(n.I.day);const i=n.guestOf(n.I.day+1);const a=e=>({g:e,kind:r.kind,ind:r.ind});n.I.guest.seen=1;let s=0;const c={};const u=e=>{if(c[e])return c[e];const t=n.advise(a(e));const r=e<2&&u(e+1);if(r?.s&&r.z>t.z)Object.assign(t,{s:r.s,z:n.chance(a(e),r.s)});return c[e]=t};if(n.I.day!==6){for(let e=2;e>=0;e--)if(u(e).z>=.5){s=e;break}}const{el:d,close:f}=v(`r7-vp`,`오늘의 어려운 손님`,()=>{n.paint()});const p=IND[r.ind][1];const m=z(r,n.I.day);const g=z(i,n.I.day+1);const _=n.TOOLI[r.ind];const y=n.P[_]?.name||`업종 도구`;function x(){if(!d.isConnected)return;const c=n.I.guest.tries<1&&n.I.guest.best>=0;const v=n.I.guest.tries<1;const b=u(s);const w=b.s;const T=!!(w?.tn&&_===w.t);const E=w?n.tagsOf(w):[];const D=n.oneOf(E);const O=n.mixOf(E);const k=c?`웃으며 배웅 완료! 최고 보상 수령`:D?`같은 색 셋을 챙겨 1.25배`:O?`세 색을 고루 챙겨 보호막 10%`:T?`${IND[r.ind][0]} 도구 1.5배 적용`:w?`이렇게 챙겨서 맞이해요`:`맨손으로도 이길 만해요`;const A=c?`내일: ${IND[i.ind][0]} · ${g.name}`:T?`${y} 일치로 1.5배 추가`:w?`바꾸기 버튼으로 직접 바꿀 수 있어요`:`원하면 준비물을 더 챙길 수 있어요`;const j=w?[`p`,`t`,`m`].filter(e=>w[e+`n`]).map(e=>{const t=w[e],n=w[e+`n`];const r=e===`t`&&t===_;return{id:t,tag:r?`1.5배`:n>1?`${n}단계`:{p:`서류`,t:`도구`,m:`한 수`}[e],fit:r}}):[];d.innerHTML=`
        <header class="r7-head r7-vp-stage r7-in-c-${p} ${c?`r7-done`:``}">
          <img class="r7-vp-scene" src="${t}R7/r7-scene-reception.webp" alt="" aria-hidden="true">
          <i class="r7-vp-rays" aria-hidden="true"></i>
          <button type="button" class="r7-x" data-x="1" aria-label="닫기"></button>

          <div class="r7-banner">
            <span class="r7-banner-strap r7-sl-l" aria-hidden="true"></span>
            <span class="r7-banner-strap r7-sl-r" aria-hidden="true"></span>
            <h1 class="r7-banner-plate ${c?``:`r7-pl-coral`}">
              <b class="r7-duo r7-banner-title r7-bt-long" data-txt="오늘의 어려운 손님">오늘의 어려운 손님</b>
            </h1>
          </div>

          <div class="r7-vp-boss-wrap">
            <img class="r7-vp-boss-img ${c?`r7-home`:``}" src="${c?m.home:m.pic}" alt="${o(m.name)}">
            ${c?`<div class="r7-vp-seal" aria-label="배웅 완료"><b>배웅 완료</b></div>`:``}
            <div class="r7-vp-boss-meta">
              <div class="r7-vp-speech"><b>${o(c?m.sayHome:m.sayIn)}</b></div>
              <strong class="r7-vp-boss-name l-ol">${o(IND[r.ind][0])} · ${o(m.name)}</strong>
              <div class="r7-vp-boss-tags">
                <span class="l-tape coral">${o(ST.KIND[r.kind].tag)}</span>
                <span class="l-tape mint">${o(y)} 1.5배</span>
              </div>
            </div>
          </div>
        </header>

        <main class="r7-vp-body">
          <div class="l-note r7-vp-next-strip">
            <b>가장 높은 보상 1개 수령</b>
            <span>내일: ${o(IND[i.ind][0])} ${o(g.name)}</span>
          </div>

          <section class="r7-vp-levels" role="radiogroup" aria-label="손님 난이도 고르기">
            ${n.GL.levels.map((e,t)=>{const r=n.gainT(e);const i=n.I.guest.best>=t;const a=u(t).z;const c=i?`받았어요`:n.pctT(a);return`
                <button type="button" class="r7-vp-lv ${s===t?`r7-sel`:``}" data-lv="${t}" aria-checked="${s===t}">
                  <span class="l-tape ${t===2?`coral`:t===1?`orange`:`mint`} r7-vp-lv-tape">${o(e.name)}</span>
                  <div class="r7-vp-lv-rewards">
                    ${r.map(([e,t])=>`<span class="r7-vp-lv-r"><img src="${B[e]}" alt="">${l(t)}</span>`).join(``)}
                  </div>
                  <strong class="r7-vp-lv-odds ${i||a>=.7?`r7-ok`:``}">${o(c)}</strong>
                </button>
              `}).join(``)}
          </section>

          <section class="l-paper r7-vp-kit" aria-label="챙길 준비물 조합">
            <span class="l-tape orange r7-vp-kit-tape">챙길 준비물 3칸</span>
            <div class="r7-vp-kit-row">
              <div class="r7-vp-kit-slots">
                ${j.length?j.map(e=>`
                    <div class="r7-vp-kslot ${e.fit?`r7-fit`:``}">
                      ${P(n,e.id)}
                      <b>${o(e.tag)}</b>
                    </div>
                  `).join(``):`<div class="r7-vp-kslot"><img src="${e}i-plus.svg" alt=""><b>맨손</b></div>`}
              </div>
              <div class="r7-vp-kit-copy">
                <strong>${o(k)}</strong>
                <span>${o(A)}</span>
              </div>
              <button type="button" class="l-btn sm" data-r7-pk="1">바꾸기</button>
            </div>
            <div class="r7-vp-odds-row">
              <strong class="r7-vp-odds-big">${c?`완료!`:b.z>.95?`95%+`:b.z<.05?`5%↓`:`${n.pct(b.z)}%`}</strong>
              <div class="l-bar mint" style="--v:${c?1:Math.max(.06,Math.min(1,b.z))}"><b>${c?`배웅 완료`:o(n.pctT(b.z))}</b></div>
              <span class="r7-vp-odds-diff">맨손 ${o(n.pctT(b.a))}</span>
            </div>
            <div class="r7-vp-kit-tip">
              <b>${o(n.kindName(r.kind))} 약점</b>
              <span>${o(ST.KIND[r.kind].tag)}</span>
            </div>
          </section>

          <footer class="r7-vp-foot">
            <div class="r7-vp-tries-bar" aria-label="오늘 남은 도전 ${n.I.guest.tries}번">
              <span class="r7-vp-tries-label">오늘 남은 도전</span>
              <span class="r7-vp-pip ${n.I.guest.tries>=1?`r7-on`:``}"></span>
              <span class="r7-vp-pip ${n.I.guest.tries>=2?`r7-on`:``}"></span>
            </div>
            <button type="button" class="l-btn big ${v?`off`:``}" data-r7-go="${v?`0`:`1`}" ${v?`disabled`:``}>
              ${v?`내일 또 오신대요`:`맞이하기 · ${n.I.guest.tries}번 남음`}
            </button>
            <p class="r7-vp-foot-note">이겨야만 줄어요 · 지면 준비물은 그대로 돌려받아요</p>
          </footer>
        </main>
      `;C(d);h(d,`[data-x="1"]`,()=>f());h(d,`[data-lv]`,e=>{s=+e.lv;SND.fx(`sel`);x()},120);h(d,`[data-r7-pk]`,()=>{const e=u(s).s;SND.fx(`tap`);f(1);n.L.ctx=a(s);n.openPick(a(s),e)});h(d,`[data-r7-go]`,e=>{if(e.r7Go!==`1`){SND.fx(`no`);return}const t=u(s).s;f(1);n.L.ctx=a(s);n.L.left=0;n.guest.start(s,t)})}x();b(()=>{if(d.isConnected)x()});return{el:d,re:x,close:f}}const H=[{short:`1시간`,img:`${t}ui/items-2/1.webp`,tone:`mint`},{short:`4시간`,img:`${t}ui/items-2/2.webp`,tone:`sky`},{short:`8시간`,img:`${t}ui/items-2/3.webp`,tone:`orange`},{short:`수금`,img:`${t}ui/items-1/5.webp`,tone:`yellow`}];function U(n){let r=null;let i=0;let c=!!window.ITEMS?.S?.lunch;const{el:d,close:f}=v(`r7-tr`,`외근 게시판`,()=>{n.setTripS(null);n.dots()});const p={el:d,re:_,close:f};n.setTripS(p);function m(e,r=1){const i=n.list(e);if(!i.length)return{img:`${t}ui/items-2/1.webp`,name:`재료`,val:`0`,unit:``};const a=i[0];const o=Math.round(a.n*r);const s={paper:`${t}ui/items-2/1.webp`,clip:`${t}ui/items-2/2.webp`,ink:`${t}ui/items-2/3.webp`,foil:`${t}ui/items-2/4.webp`,gold:`${t}ui/items-1/5.webp`};return{img:s[a.i]||(/^data:/.test(a.i)?a.i:`${t}ui/items-2/1.webp`),name:a.t,val:o<1e4?n.cnt(o):l(o),unit:a.u||``}}function g(t,r,i){const a=`<img class="r7-tr-pin" src="${e}i-pin.svg" alt="">`;const c=r[t];if(t>=i){const n=IND.filter(([,e])=>[0,1,2,3,4,5].every(t=>S.codex?.mob?.[`${e}-${t}`]>0)).length;return`
          <div class="r7-tr-sl r7-locked">
            ${a}
            <img class="r7-tr-sl-empty-ic" src="${e}i-lock.svg" alt="잠김">
            <strong class="r7-tr-sl-empty-t">${t+1}번째 자리</strong>
            <span class="r7-tr-sl-empty-s">${window.GOAL2?.on?`사진첩 ${t-1}곳 다 채우기 (${GOAL2.slots()-2}/${t-1})`:`퇴근 명부 ${t-1}업종 완성 (${n}/${t-1})`}</span>
          </div>
        `}if(!c){return`
          <div class="r7-tr-sl r7-empty">
            ${a}
            <img class="r7-tr-sl-empty-ic" src="${e}i-plus.svg" alt="">
            <strong class="r7-tr-sl-empty-t">${t+1}번째 빈자리</strong>
            <span class="r7-tr-sl-empty-s">아래 명함·메모 꽂기</span>
          </div>
        `}const l=!TM.list.includes(c);const u=m(n.gainOf(c),1);const d=n.short(c.who.name);if(l){return`
          <div class="r7-tr-sl r7-done">
            ${a}
            <div class="r7-tr-sl-top">
              <span class="r7-tr-sl-ava"><canvas width="132" height="132" data-r7-dl="${o(c.who.look.join(`|`))}"></canvas></span>
              <div class="r7-tr-sl-who">
                <b>${o(d)} 복귀!</b>
                <small>${o(c.go||`외근`)} · 명함 +1</small>
              </div>
            </div>
            <div class="r7-tr-sl-yield">
              <span class="r7-tr-sl-gain"><img src="${u.img}" alt="">${o(u.name)} ${o(u.val)}</span>
              <button type="button" class="l-btn sm mint r7-tr-sl-get" data-r7-get="${t}">받기</button>
            </div>
          </div>
        `}const f=Math.max(.05,Math.min(1,(TM.pct(c)||0)/100));return`
        <div class="r7-tr-sl">
          ${a}
          <div class="r7-tr-sl-top">
            <span class="r7-tr-sl-ava"><canvas width="132" height="132" data-r7-dl="${o(c.who.look.join(`|`))}"></canvas></span>
            <div class="r7-tr-sl-who">
              <b>${o(d)} · ${o(c.go||`외근`)}</b>
              <small>${o(s(n.waitLine(c)))}</small>
            </div>
          </div>
          <div class="r7-tr-sl-yield">
            <span class="r7-tr-sl-gain"><img src="${u.img}" alt="">${o(u.name)} ${o(u.val)}</span>
          </div>
          <div class="l-bar orange r7-tr-sl-bar" style="--v:${f}"><b data-tm="${c.id}">${hm(TM.left(c))}</b></div>
        </div>
      `}function _(){if(!d.isConnected)return;const l=n.busy();const p=n.mates();const v=n.slots();const y=l.map(e=>e.who.id);const b=p.filter(e=>!y.includes(e.id));const x=l.length>=v;const C=l.filter(e=>!TM.list.includes(e));if(!b.some(e=>e.id===r))r=b[0]?.id||null;const w=p.find(e=>e.id===r)||null;const T=[...b.filter(e=>e.id!==r),...p.filter(e=>y.includes(e.id)&&e.id!==r)].slice(0,3);const E=n.TRIPS[i]||n.TRIPS[0];const D=H[i]||H[0];const O=n.TRIPS.map((e,t)=>({t:e,idx:t,meta:H[t]||H[0]})).filter(e=>e.idx!==i);const k=!window.GOAL2?.on&&!!window.ITEMS?.S?.lunch;const A=!window.GOAL2?.on&&window.ITEMS?.have?ITEMS.have(`lunch`):0;const j=k||c&&A>0;const M=j?1.5:1;const N=m(n.tripGain(E),M);const P=n.clockAt(a()+E.h*36e5);let F,I=``,L=`send`,R;if(x&&C.length>0){F=`돌아온 ${C.length}명 모두 받기`;I=`mint`;L=`getall`;R=`${window.GOAL2?.on?`가져온 것 모두`:`확정 재료 전부`} + 다녀온 동료 명함 ${C.length}장`}else if(!x&&w){F=`${n.short(w.name)} 보내기`;I=``;L=`send`;R=`${E.n} · ${P} 복귀 · 명함 +1${j?` · 도시락 1.5배!`:``}`}else{F=`자리가 다 찼어요`;I=`off`;L=`none`;R=`돌아오면 바로 다시 보낼 수 있어요`}d.innerHTML=`
        <header class="r7-head r7-tr-board">
          <img class="r7-tr-board-bg" src="${t}R7/r7-scene-corkboard.webp" alt="" aria-hidden="true">
          <button type="button" class="r7-x" data-x="1" aria-label="닫기"></button>
          <div class="r7-banner">
            <span class="r7-banner-strap r7-sl-l" aria-hidden="true"></span>
            <span class="r7-banner-strap r7-sl-r" aria-hidden="true"></span>
            <h1 class="r7-banner-plate">
              <b class="r7-duo r7-banner-title" data-txt="외근 게시판">외근 게시판</b>
            </h1>
          </div>

          <div class="r7-tr-hero-row">
            <img class="r7-tr-npc" src="${t}ui/team-s1/1.webp" alt="외근 동료">
            <div class="r7-tr-right-top">
              <div class="r7-tr-mats${window.GOAL2?.on?` bk2-pills`:``}" aria-label="${window.GOAL2?.on?`가진 것`:`보유 재료`}">${window.GOAL2?.on?GOAL2.pills():`
                <span class="l-pill"><img src="${t}ui/items-2/1.webp" alt="">${u(S.mat[0])}</span>
                <span class="l-pill"><img src="${t}ui/items-2/2.webp" alt="">${u(S.mat[1])}</span>
                <span class="l-pill"><img src="${t}ui/items-2/3.webp" alt="">${u(S.mat[2])}</span>
                <span class="l-pill"><img src="${e}p/coin.webp" alt="">${u(S.gold)}</span>`}
              </div>
              <button type="button" class="l-btn sm ${j?`yellow`:``} r7-tr-lunch${window.GOAL2?.on?` bk2-no`:``}" data-r7-lunch="1" aria-pressed="${j}" ${!k&&A<=0?`disabled`:``}>
                <img src="${t}item2/item2-6/3.webp" alt="">
                ${k?`도시락 1.5배 준비됨!`:`도시락 x${A} · ${j?`1.5배 적용!`:`1.5배 켜기`}`}
              </button>
            </div>
          </div>
        </header>

        <main class="r7-tr-body">
          <div class="r7-tr-cork r7-tr-body-cork" aria-hidden="true"></div>
          <section class="r7-tr-slots" aria-label="외근 자리 4곳">
            ${Array.from({length:n.RULE.slotsMax},(e,t)=>g(t,l,v)).join(``)}
          </section>

          <section class="r7-tr-pinboard" aria-label="누가 어디로 코르크 판 명함과 메모">
            <div class="r7-tr-strip">
              <div class="l-paper r7-tr-big-card">
                <img class="r7-tr-pin" src="${e}i-pin.svg" alt="">
                <span class="l-tape r7-tr-strip-tape">누가 · 명함</span>
                ${w?`
                  <div class="r7-tr-card-head">
                    <span class="r7-tr-card-ava"><canvas width="156" height="156" data-r7-dl="${o(w.look.join(`|`))}"></canvas></span>
                    <div class="r7-tr-card-id">
                      <strong>${o(n.short(w.name))}</strong>
                      <small>${o(w.name)}</small>
                    </div>
                  </div>
                  <p class="r7-tr-card-say">${o(s(w.say))}</p>
                `:`
                  <div class="r7-tr-card-empty">
                    <strong>모두 외근 중!</strong>
                    <p>복귀한 동료부터 받아 주세요</p>
                  </div>
                `}
              </div>

              <div class="r7-tr-side-pile" role="group" aria-label="다른 동료 명함 꽂기">
                <div class="r7-tr-pile-hd">◀ 바꾸기</div>
                ${T.map(e=>{const t=y.includes(e.id);return`
                    <button type="button" class="r7-tr-slip ${t?`r7-out`:``}" data-r7-mate="${o(e.id)}" ${t?`disabled`:``} aria-label="${o(n.short(e.name))}${t?` 외근 중`:` 명함 고르기`}">
                      <canvas width="78" height="72" data-r7-dls="${o(e.look.join(`|`))}"></canvas>
                      <span>${o(n.short(e.name))}</span>
                      ${t?`<em>외근</em>`:``}
                    </button>
                  `}).join(``)}
              </div>
            </div>

            <div class="r7-tr-strip">
              <div class="l-note r7-tr-big-memo">
                <img class="r7-tr-pin" src="${e}i-pin.svg" alt="">
                <span class="l-tape orange r7-tr-strip-tape">어디로 · 메모</span>
                <div class="r7-tr-memo-head">
                  <img class="r7-tr-memo-ic" src="${D.img}" alt="">
                  <div class="r7-tr-memo-title">
                    <strong>${o(E.n)}</strong>
                    <small>${E.h}시간 · ${o(P)} 복귀</small>
                  </div>
                </div>
                <div class="r7-tr-memo-yield">
                  <span>${o(N.name)}</span>
                  <b>+${o(N.val)}${o(N.unit)}</b>
                </div>
              </div>

              <div class="r7-tr-side-pile" role="group" aria-label="다른 행선지 메모 꽂기">
                <div class="r7-tr-pile-hd">◀ 바꾸기</div>
                ${O.map(e=>`
                  <button type="button" class="r7-tr-slip r7-tone-${e.meta.tone}" data-r7-dest="${e.idx}" aria-label="${o(e.t.n)} ${e.t.h}시간">
                    <img src="${e.meta.img}" alt="">
                    <span>${o(e.meta.short)}</span>
                  </button>
                `).join(``)}
              </div>
            </div>
          </section>
        </main>

        <footer class="r7-tr-foot">
          <button type="button" class="l-btn big ${I}" data-r7-trcta="${L}" ${I===`off`?`disabled`:``}>
            ${o(F)}
          </button>
          <p class="r7-tr-foot-note">${o(R)}</p>
        </footer>
      `;d.querySelectorAll(`canvas[data-r7-dl]`).forEach(e=>{const[t,r]=e.dataset.r7Dl.split(`|`);n.paint(e,{head:t,body:r,x:34,y:70,H:66,wp:n.BAG})});d.querySelectorAll(`canvas[data-r7-dls]`).forEach(e=>{const[t,r]=e.dataset.r7Dls.split(`|`);n.paint(e,{head:t,body:r,x:19,y:36,H:34,wp:n.BAG})});n.live(d);h(d,`[data-x="1"]`,()=>f());h(d,`[data-r7-lunch]`,()=>{if(k||A<=0)return;c=!c;SND.fx(`sel`);_()},150);h(d,`[data-r7-mate]`,e=>{r=e.r7Mate;SND.fx(`tap`);_()},120);h(d,`[data-r7-dest]`,e=>{i=+e.r7Dest;SND.fx(`tap`);_()},120);h(d,`[data-r7-get]`,(e,t)=>{const r=n.busy()[+e.r7Get];if(r)n.tripGet(r,t);_()},250);h(d,`[data-r7-trcta]`,(e,t)=>{if(e.r7Trcta===`getall`){const e=[...n.SH.trips.home];e.forEach(e=>n.tripGet(e,t));_();return}if(e.r7Trcta!==`send`)return;const a=n.mates().find(e=>e.id===r);const o=n.TRIPS[i];if(!a||!o||n.busy().length>=n.slots())return;if(!window.GOAL2?.on&&c&&!window.ITEMS?.S?.lunch&&window.ITEMS?.have?.(`lunch`)>0){ITEMS.take(`lunch`,1);ITEMS.S.lunch=1;c=false}const l=n.tripGain(o);n.SH.trips.sent++;TM.start({kind:`trip`,name:`${n.short(a.name)} ${o.n}`,min:o.h*60,cuttable:false,mate:a.no,who:a,gain:l.mat||[0,0,0,0],gold:l.gold||0,go:o.n,...window.GOAL2?.on?{pay2:l}:{}});r=null;SND.fx(`wear`);_();toast(`${n.short(a.name)}: ${s(a.say)}`)},360)}_();return p}const W=[{fl:`1F`,route:`공유 라운지 · 서버실`,bonus:`외근 +1 · 다이아 30`,tool:`${t}item2/item2-3/4.webp`},{fl:`2F`,route:`튀김 주방 · 야시장`,bonus:`외근 +1 · 다이아 30`,tool:`${t}item2/item2-3/5.webp`},{fl:`3F`,route:`중앙 로비 · 응급실`,bonus:`피해 +0.4% · 다이아 30`,tool:`${t}item2/item2-3/6.webp`},{fl:`4F`,route:`노을 현장 · 터널`,bonus:`피해 +0.4% · 다이아 30`,tool:`${t}item2/item2-4/1.webp`},{fl:`5F`,route:`음악 무대 · 사극장`,bonus:`피해 +0.4% · 다이아 30`,tool:`${t}item2/item2-4/2.webp`},{fl:`6F`,route:`택배 분류 · 하늘섬`,bonus:`피해 +0.4% · 다이아 30`,tool:`${t}item2/item2-4/3.webp`}];function G(){let n=S.ind|0;const{el:r,close:i}=v(`r7-in`,`현장 고르기`);const a=e=>window.GOAL2?.on?GOAL2.shots(IND.findIndex(t=>t[1]===e)):[0,1,2,3,4,5].filter(t=>(S.codex?.mob?.[`${e}-${t}`]||0)>0).length;const s=e=>[0,1,2,3].filter(t=>(S.codex?.mate?.[e*4+t]||0)>0).length;function c(){if(!r.isConnected)return;const l=IND[n]||IND[0];const u=l[1];const d=W[n]||W[0];const f=n===(S.ind|0);const p=e=>e>=2&&e!==(S.ind|0)&&window.OPEN?.is?.(`industries_3_to_6`)===false;const m=(()=>{const e=window.OPEN?.why?.(`industries_3_to_6`);return window.GOAL2?.on?`${NOCAP.company}주차 마치면`:e?.serverDay?`${e.serverDay}일째 열림`:`15일째 열림`})();const g=p(n);const _=a(u);const v=Math.max(0,6-_);r.innerHTML=`
        <header class="r7-head r7-in-stage r7-in-c-${u}">
          <img class="r7-in-elev-bg" src="${t}R7/r7-scene-elevator.webp" alt="" aria-hidden="true">
          <button type="button" class="r7-x" data-x="1" aria-label="닫기"></button>

          <div class="r7-banner">
            <span class="r7-banner-strap r7-sl-l" aria-hidden="true"></span>
            <span class="r7-banner-strap r7-sl-r" aria-hidden="true"></span>
            <h1 class="r7-banner-plate r7-pl-orange">
              <b class="r7-duo r7-banner-title" data-txt="현장 고르기">현장 고르기</b>
            </h1>
          </div>

          <div class="r7-in-leds" aria-hidden="true">
            ${IND.map((e,t)=>`<span class="r7-in-led ${t===n?`r7-on`:``}">${W[t].fl}</span>`).join(``)}
          </div>

          <div class="r7-in-preview">
            <img class="r7-in-hero" src="${e}p/hero-s.webp" alt="주인공">
            <div class="l-paper r7-in-preview-card">
              <b>${u===`it`?`여섯칸 본사`:`고객사 · ${o(l[0])}`}</b>
              <p>${o(L[u].name)}</p>
              <span class="r7-in-preview-bonus">
                ${window.GOAL2?.on?`사진 여섯 장이면 ${GOAL2.icons(GOAL2.PAY.album)}`:`<img src="${e}p/gem.webp" alt="">
                ${o(d.bonus)}`}
              </span>
            </div>
            <img class="r7-in-boss" src="${L[u].pic}" alt="${o(l[0])} ${o(L[u].name)}">
          </div>
        </header>

        <main class="r7-in-body">
          <section class="r7-in-grid" role="radiogroup" aria-label="여섯칸 본사와 마침을 쓰는 고객사 다섯 곳">
            ${IND.map(([t,r],i)=>{const c=W[i];const l=i===(S.ind|0);const u=a(r);const d=s(i);const f=u>=6;const h=p(i);return`
                <button type="button" class="r7-in-floor r7-in-c-${r} ${i===n?`r7-sel`:``} ${h?`r7-ind-lock`:``}" data-r7-ind="${i}" aria-checked="${i===n}">
                  <div class="r7-in-floor-art" aria-hidden="true">${x(r,`r7-in-bg-l`)}</div>
                  <img class="r7-in-floor-boss" src="${L[r].pic}" alt="">
                  ${i===n?`<img class="r7-in-floor-chk" src="${e}i-check.svg" alt="선택됨">`:``}

                  <div class="r7-in-floor-top">
                    <span class="r7-in-floor-no">${c.fl}</span>
                    ${l?`<span class="r7-in-floor-state">담당 중</span>`:h?`<span class="r7-in-floor-state r7-lk"><img src="${e}i-lock.svg" alt="잠김">${o(m)}</span>`:f?`<span class="r7-in-floor-state r7-done">완성!</span>`:``}
                  </div>

                  <div class="r7-in-floor-mid">
                    <strong class="r7-in-floor-name l-ol">${o(t)}</strong>
                  </div>

                  <div class="r7-in-floor-bot">
                    <img class="r7-in-floor-tool" src="${c.tool}" alt="">
                    <span class="r7-in-floor-stat l-ol">${window.GOAL2?.on?`사진`:`적`} ${u}/6 · 동료 ${d}/4</span>
                  </div>
                </button>
              `}).join(``)}
          </section>
        </main>

        <footer class="r7-in-foot">
          <div class="r7-in-route">
            <b>${o(l[0])} ${window.GOAL2?.on?`사진첩`:`퇴근 명부`} ${_}/6</b>
            <span class="l-tape ${v>0?`coral`:`mint`} r7-in-route-badge">${window.GOAL2?.on?v>0?`${v}장 남음`:`다 채웠어요`:v>0?`${v}명 남음 · 보상!`:`명부 완성!`}</span>
          </div>
          <button type="button" class="l-btn big ${f?`off`:g?`white`:``}" data-r7-goind="${f?`0`:g?`lock`:`1`}" ${f?`disabled`:``}>
            ${f?`지금 맡은 현장`:g?`${o(m)} · 일정표 보기`:u===`it`?`본사에서 일하기`:`${o(l[0])} 현장 맡기`}
          </button>
        </footer>
      `;C(r);h(r,`[data-x="1"]`,()=>i());h(r,`[data-r7-ind]`,e=>{n=+e.r7Ind;SND.fx(`tap`);c()},120);h(r,`[data-r7-goind]`,e=>{if(e.r7Goind===`lock`){SND.fx(`tap`);if(window.OPEN?.openLockSheet)OPEN.openLockSheet(`industries_3_to_6`);else toast(`3F~6F 현장은 `+m);return}if(e.r7Goind!==`1`||p(n))return;const t=IND[n][0];window._r7SetInd?.(n);SND.fx(`wear`);i(1);toast(`담당 현장 · ${t}`)})}c();b(()=>{if(r.isConnected)c()});return{el:r,re:c,close:i}}window.R7={openWork:j,routeWork:T,openBag:I,openGuest:V,openTrip:U,openInd:G};if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{const e=new URLSearchParams(location.search).get(`r7`);if(!e)return;setTimeout(()=>{for(let e=0;e<4;e++){const e=document.querySelector(`.lg-x,.m-x,.x,[data-x],[data-no],[data-a="close"]`);if(e)e.click()}document.querySelectorAll(`.full,.pop,.dim`).forEach(e=>e.remove());if(e===`work`)j();else if(e===`bag`)window.ITEMS?.openBag?.(`fight`);else if(e===`vip`)window.ITEMS?.openGuest?.();else if(e===`trip`)window.openTrip?.();else if(e===`ind`)window.openInd?.()},360)})}})();
};
// p-lead.js
window.__D23.rest[66]=()=>{
;(()=>{const N=`#342520`;const P=4;const F=16;const te=.08;const i=.05;const a=320;const o=(e,t,n)=>Math.max(t,Math.min(n,e));const s=()=>window.SAVE?.now?window.SAVE.now():Date.now();const c=()=>{try{return matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.body.classList.contains(`still`)}catch{return false}};const l=()=>typeof S!==`undefined`?S:window.S;const u=()=>typeof B===`function`?B():window.B?.();const d=e=>!!e&&(typeof alive===`function`?alive(e):!e.dead&&!e.gone);const f=()=>typeof mobs!==`undefined`?mobs:window.mobs||[];const p=()=>typeof near===`function`?near():f().filter(e=>d(e)&&e.in);const m=()=>typeof boss!==`undefined`?boss:window.boss;const h=()=>typeof RK!==`undefined`?RK:window.RK||[];const g=e=>typeof title===`function`?title(e):window.title?.(e)||h()?.[e]?.[0]||`수습`;const _=()=>typeof BUS!==`undefined`?BUS:window.BUS;const v=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL;const y=()=>typeof SND!==`undefined`?SND:window.SND;const b=e=>{if(typeof quake===`function`)quake(e);else window.quake?.(e)};const x=e=>{if(typeof toast===`function`)toast(e);else window.toast?.(e)};const C={0:`선배님`,1:`사원님`,2:`대리님`,3:`팀장님`,4:`본부장님`,5:`사장님`,6:`부회장님`,7:`회장님`};const w={3:[`알겠습니다, 팀장님!`,`바로 처리할게요, 팀장님!`],4:[`알겠습니다, 본부장님!`,`바로 붙겠습니다!`,`전원 집중!`],5:[`알겠습니다, 사장님!`,`즉시 처리하겠습니다!`,`최우선 진행!`],6:[`명령 받들겠습니다, 부회장님!`,`전 부서 집중!`,`바로 움직이겠습니다!`],7:[`뜻대로 하겠습니다, 회장님!`,`회장님 안건 최우선!`,`일괄 처리!`]};const T={it:{ind:0,indName:`사내 스타트업`,member:0,bossSay:`휴... 나머지는 내일 메일로! 먼저 퇴근하겠습니다!`,bossPic:`rooftop/thing23/cut/mob-hd/meeting5.webp`,bossFallback:`cut/s/bosses/3.webp`},food:{ind:1,indName:`프랜차이즈`,member:4,bossSay:`기름 불 껐다! 오늘 장사 끝, 편하게 쉽시다!`,bossPic:`cut/mob/boss2-food-1/2.webp`,bossFallback:`cut/mob/boss-it-food/2.webp`},hospital:{ind:2,indName:`병원`,member:9,bossSay:`가운 걸어 두고 드디어 집으로! 오늘 수고하셨습니다!`,bossPic:`cut/mob/boss2-hospital-1/2.webp`,bossFallback:`cut/mob/boss-hospital-build/1.webp`},build:{ind:3,indName:`건설사`,member:12,bossSay:`안전모 벗고 오늘 작업 끝! 다들 편히 가세요!`,bossPic:`rooftop/thing23/cut/mob/boss2-build-1/1.webp`,bossFallback:`cut/s/bosses/2.webp`},tv:{ind:4,indName:`방송국`,member:16,bossSay:`컷! 오늘 녹화 끝! 이제 진짜 퇴근입니다!`,bossPic:`cut/mob2/boss3-02/1.webp`,bossFallback:`cut/mob/boss-tv-ship/1.webp`},ship:{ind:5,indName:`물류센터`,member:21,bossSay:`마지막 송장 찍었다! 오늘 물량 끝, 퇴근!`,bossPic:`cut/mob/boss2-ship-1/2.webp`,bossFallback:`cut/mob/boss-tv-ship/2.webp`}};const E=[`it`,`food`,`hospital`,`build`,`tv`,`ship`];const D=(()=>{let e=null;const t=()=>{if(document.hidden)return false;const e=y();if(e&&e.on===false)return false;return true};const n=()=>{const e=typeof window.SFX?.vol===`number`?window.SFX.vol:.72;return Math.max(.08,Math.min(1,e))};const r=()=>{if(!t())return null;try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;if(!e)e=new t;if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const i=(e,t,r,i,a,o=`triangle`,s=0)=>{const c=e.currentTime+s;const l=e.createOscillator();const u=e.createGain();l.type=o;l.frequency.setValueAtTime(t,c);if(r!==t)l.frequency.exponentialRampToValueAtTime(Math.max(24,r),c+i);u.gain.setValueAtTime(1e-4,c);u.gain.linearRampToValueAtTime(a*n(),c+Math.min(.012,i*.25));u.gain.exponentialRampToValueAtTime(1e-4,c+i);l.connect(u);u.connect(e.destination);l.start(c);l.stop(c+i+.02)};const a=(e,t,r,i,a,o=1.6,s=0)=>{const c=e.currentTime+s;const l=Math.max(128,Math.floor(e.sampleRate*i));const u=e.createBuffer(1,l,e.sampleRate);const d=u.getChannelData(0);for(let e=0;e<l;e++)d[e]=(Math.random()*2-1)*(1-e/l);const f=e.createBufferSource();f.buffer=u;const p=e.createBiquadFilter();p.type=`bandpass`;p.frequency.setValueAtTime(t,c);if(r!==t)p.frequency.exponentialRampToValueAtTime(Math.max(80,r),c+i);p.Q.value=o;const m=e.createGain();m.gain.setValueAtTime(a*n(),c);m.gain.exponentialRampToValueAtTime(1e-4,c+i);f.connect(p);p.connect(m);m.connect(e.destination);f.start(c)};document.addEventListener(`visibilitychange`,()=>{if(document.hidden&&e&&e.state===`running`){try{e.suspend()}catch{}}});return{mark(e=4){const t=r();if(!t)return;a(t,1500,3800,.095,.26,2,0);i(t,290,145,.065,.34,`triangle`,.045);a(t,3200,1900,.04,.22,1.5,.045);const n=e>=6?1174.7:e>=4?1046.5:880;i(t,n*.75,n,.085,.24,`triangle`,.075);if(e>=5)i(t,196,130.8,.14,.22,`sine`,.05)},salute(e=4,t=0){const n=r();if(!n)return;const a=587.3+t*55+Math.max(0,e-3)*24;i(n,a,a*1.12,.055,.16,`triangle`,0);i(n,a*1.33,a*1.48,.09,.18,`sine`,.05)},done(){const e=r();if(!e)return;i(e,1046.5,1318.5,.07,.22,`triangle`,0);i(e,1567.9,1567.9,.15,.22,`sine`,.06)},cdTap(){const e=r();if(!e)return;i(e,680,480,.04,.14,`triangle`,0)},cardSlide(){const e=r();if(!e)return;a(e,1400,4200,.11,.24,1.7,0);[523.25,659.25,783.99].forEach((t,n)=>i(e,t,t,.2,.16,`sine`,.06+n*.06))},cardStamp(){const e=r();if(!e)return;i(e,210,80,.11,.34,`triangle`,0);a(e,2600,1200,.06,.24,1.4,0);[523.25,659.25,783.99,1046.5].forEach((t,n)=>{i(e,t,t,.26,.22,`triangle`,.05+n*.06)})}}})();function O(){const e=l();const t=window.TEAMS?.state?.()||e&&(e.tm||={});const n=t||e||(window.S||={});if(!n.lead||typeof n.lead!==`object`){n.lead={scouted:{},marks:0,done:0}}n.lead.scouted||={};return n.lead}const k={m:null,rem:0,cd:0,age:0,rank:0,taste:false,who:new Set,mult:0,bubbles:[],pops:[],hintUsed:false,hintT:0,bonusDmg:0,lastTapMs:0};function ee(e=l()?.r??0){return C[e]||`본부장님`}function A(){if(!window.TMFIGHT?.list)return[];return window.TMFIGHT.list().filter(e=>e&&e.tm&&e.c)}function j(e=`end`){if(k.m&&e===`kill`){const e=k.m;k.pops.push({x:o(e.x,64,326),y:o(e.y-(e.h||70)*.72,114,272),txt:`안건 완료!`,col:`#2cc0a2`,a:0,d:.9});O().done=(O().done||0)+1;D.done()}k.m=null;k.rem=0;k.who.clear();k.mult=0}function M(e,t={}){const n=l();const r=u();if(!n||!e||!d(e))return{ok:false,reason:`invalid`};if(r?.demo||r?.down)return{ok:false,reason:`inactive`};const a=n.r||0;if(a<3)return{ok:false,reason:`locked`};const s=A();if(!s.length){if(!t.silent)x(`팀원을 앉히면 긴급 안건을 지시할 수 있어요`);return{ok:false,reason:`no-team`}}if(k.m===e&&k.rem>0&&!t.force){return{ok:false,reason:`already`,left:Math.ceil(k.rem)}}if(k.cd>0&&!t.force){const t=k.rem>0;const n=Math.max(1,Math.ceil(t?k.rem:k.cd));k.pops.push({x:o(e.x,64,326),y:o(e.y-(e.h||70)-18,108,258),txt:t?`안건 진행 ${n}초`:`충전 ${n}초`,col:`#fff4d8`,ink:true,a:0,d:.9});D.cdTap();return{ok:false,reason:t?`active`:`cooldown`,left:n}}const f=a===3;const p=f?s.slice(0,1):s;k.m=e;k.rem=P;k.cd=F;k.age=0;k.rank=a;k.taste=f;k.mult=f?i:te;k.who=new Set(p.map(e=>e.n));k.hintUsed=true;k.bubbles=[];k.pops=[];const m=w[a]||w[4];p.forEach((t,n)=>{t.hop=.28;if(t.g>.6)t.m=e;if(n<2){k.bubbles.push({q:t,txt:m[n]||m[0],delay:n*.16,a:-n*.16,d:1.85,primary:n===0})}window.TEAMS?.flashFace?.(t.n,n===0?`집중!`:``);if(!c()){setTimeout(()=>D.salute(a,n),90+n*115)}});O().marks=(O().marks||0)+1;D.mark(a);if(!c())b(f?.08:.14);try{_()?.emit?.(`lead:mark`,{mob:e,rank:a,taste:f,count:p.length})}catch{}return{ok:true,taste:f,count:p.length,mult:k.mult,dur:P,cd:F}}function e(e,t){if(!k.m||k.rem<=0)return null;if(!d(k.m))return null;if(!t||!t.includes(k.m))return null;if(!e||!k.who.has(e.n))return null;return k.m}function t(e,t,n=0){if(!k.m||k.rem<=0||e!==k.m)return 1;if(t!=null&&!k.who.has(t))return 1;if(n>0)k.bonusDmg+=n*k.mult;return 1+k.mult}function n(e,t,n){if(!t||t.demo)return;k.hintT+=e;if(k.cd>0)k.cd=Math.max(0,k.cd-e);if(t.down){if(k.m)j(`down`);k.bubbles=[]}if(k.m){k.age+=e;k.rem-=e;const t=n||f();if(!d(k.m)||!t.includes(k.m)){const e=P-Math.max(0,k.rem);k.cd=Math.max(8,F-e);j(`kill`)}else if(k.rem<=0){j(`timeout`)}}for(const t of k.bubbles)t.a+=e;k.bubbles=k.bubbles.filter(e=>e.a<e.d);for(const t of k.pops)t.a+=e;k.pops=k.pops.filter(e=>e.a<e.d)}function r(e){if(!k.m||k.rem<=0||!d(k.m))return;const t=k.m;const n=c()?1:o(k.age/.14,0,1);const r=Math.max(30,(t.h||70)*(t.boss?.36:.48));const i=t.y+3;e.save();const a=r*2.15*n;const s=t.x-r*1.08;e.beginPath();e.moveTo(s+6,i-8);e.lineTo(s+a+6,i-8);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.fillStyle=`#ffe645`;e.fill();e.beginPath();e.moveTo(s,i+2);e.lineTo(s+a,i+2);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.fillStyle=`#f5b800`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.lineJoin=`round`;e.beginPath();e.moveTo(s+6,i-8);e.lineTo(s+a+6,i-8);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.stroke();const l=t.boss?28:19;const u=t.y-(t.h||70)*.48;const f=c()?0:Math.sin(k.age*11)*2.2;const p=r*.88+f;e.lineWidth=5;e.strokeStyle=N;e.lineCap=`round`;const m=()=>{e.beginPath();e.moveTo(t.x-p+8,u-l);e.lineTo(t.x-p,u-l);e.lineTo(t.x-p,u+l);e.lineTo(t.x-p+8,u+l);e.moveTo(t.x+p-8,u-l);e.lineTo(t.x+p,u-l);e.lineTo(t.x+p,u+l);e.lineTo(t.x+p-8,u+l);e.stroke()};m();e.lineWidth=2.6;e.strokeStyle=`#ffe645`;m();const h=A().filter(e=>k.who.has(e.n));for(const n of h){const a=n.x+14;const o=n.y+1;const s=t.x-r*.72;const l=i;const u=(a+s)*.5;const d=Math.max(o,l)+12;e.save();e.setLineDash([7,5]);e.lineDashOffset=c()?0:-k.age*46;e.lineWidth=4.2;e.strokeStyle=N;e.beginPath();e.moveTo(a,o);e.quadraticCurveTo(u,d,s,l);e.stroke();e.lineWidth=2.2;e.strokeStyle=`#ff9d2b`;e.stroke();e.restore()}e.restore()}function ne(e,t,n,r,i,a,s){e.save();e.translate(t,n);e.rotate(-.11);e.scale(a,a);const c=s?88:82;const l=38;const u=-c/2;const d=-l/2;e.beginPath();e.moveTo(u,d);e.lineTo(u+c,d);e.lineTo(u+c,d+l-10);e.lineTo(u+c-10,d+l);e.lineTo(u,d+l);e.closePath();e.fillStyle=`#fff176`;e.fill();e.lineWidth=2.2;e.strokeStyle=N;e.lineJoin=`round`;e.stroke();e.fillStyle=s?`#ffd94d`:`#ff9d2b`;e.fillRect(u+2,d+2,c-4,6);e.beginPath();e.moveTo(u+c-10,d+l);e.lineTo(u+c-10,d+l-10);e.lineTo(u+c,d+l-10);e.closePath();e.fillStyle=`#e5be2e`;e.fill();e.stroke();e.beginPath();e.arc(0,d+1,5.2,0,Math.PI*2);e.fillStyle=`#f2574c`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.stroke();e.fillStyle=`#ffffff`;e.beginPath();e.arc(-1.6,d-.5,1.5,0,Math.PI*2);e.fill();e.font=`13.5px DH, LB, sans-serif`;e.textAlign=`center`;e.fillStyle=N;e.fillText(r,0,d+22);const f=c-20;e.fillStyle=N;e.fillRect(u+6,d+l-9,f,5);e.fillStyle=s?`#2cc0a2`:`#f2574c`;e.fillRect(u+7,d+l-8,Math.max(0,(f-2)*o(i,0,1)),3);e.restore()}function re(e,t,n,r,i,a,s){e.save();e.globalAlpha=o(a,0,1);e.font=(s?`13.5px`:`12.5px`)+` DH, LB, sans-serif`;const c=e.measureText(r).width;const l=14;const u=11;const d=c+l+u;const f=s?25:22;const p=Math.min(195,d/2+64);const m=Math.max(195,322-d/2);const h=o(t,p,m);const g=o(n,114,286);const _=h-d/2;const v=g-f/2;e.beginPath();e.roundRect(_,v,d,f,9);e.fillStyle=s?`#fffdf2`:`#ffffff`;e.fill();e.lineWidth=2.2;e.strokeStyle=N;e.stroke();e.fillStyle=s?`#ff9d2b`:`#ffe645`;e.beginPath();e.roundRect(_+3,v+3.5,5,f-7,2);e.fill();const y=o(i,_+14,_+d-14);e.beginPath();e.moveTo(y-5,v+1);e.lineTo(y,v-7);e.lineTo(y+5,v+1);e.closePath();e.fillStyle=s?`#fffdf2`:`#ffffff`;e.fill();e.stroke();e.fillRect(y-4.5,v-.5,9,4);e.fillStyle=N;e.textAlign=`left`;e.fillText(r,_+l,g+4.5);e.restore();return{x0:_,y0:v,w:d,h:f,cy:g}}function ie(e){const t=l();const n=u();if(!t||n?.demo)return;const r=t.r||0;const i=parseFloat(document.documentElement.style.getPropertyValue(`--crop`))||0;const a=(m()?132:112)+i;if(!k.m&&!k.hintUsed&&r>=3&&k.cd<=0&&!n?.down&&A().length>0){const t=p();const n=t[0];if(n&&n.x>80&&n.x<350){const t=c()?0:Math.sin(k.hintT*4.5);const r=o(n.x,100,300);const i=n.y-5;e.save();e.beginPath();e.ellipse(r,n.y-1,27+t*2,7+t*.6,0,0,Math.PI*2);e.lineWidth=5;e.strokeStyle=N;e.stroke();e.lineWidth=2.4;e.strokeStyle=`#ffd94d`;e.stroke();e.font=`700 12px LB, sans-serif`;const a=`콕 눌러요`;const s=e.measureText(a).width+14;e.beginPath();e.roundRect(r-s/2,i-9,s,18,6);e.fillStyle=`#ffd94d`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.stroke();e.fillStyle=N;e.textAlign=`center`;e.fillText(a,r,i+4.2);e.restore()}}if(k.m&&k.rem>0&&d(k.m)){const t=k.m;const n=o(t.x+(t.boss?4:0),108,278);const r=o(t.y-(t.h||70)-(t.boss?20:42),a+20,206);const i=c()?1:k.age<.14?1.55-k.age/.14*.62:k.age<.22?.93+(k.age-.14)/.08*.07:1;if(!c()&&k.age<.22){const t=k.age/.22;e.save();e.globalAlpha=1-t;e.translate(n,r);for(let n=0;n<6;n++){const r=n/6*Math.PI*2+.35;const i=26+t*14;const a=44+t*22;e.strokeStyle=n%2?`#ffe645`:N;e.lineWidth=3;e.lineCap=`round`;e.beginPath();e.moveTo(Math.cos(r)*i,Math.sin(r)*i);e.lineTo(Math.cos(r)*a,Math.sin(r)*a);e.stroke()}e.restore()}let s=false;try{s=!!window.SPEED?.view?.ban||fx.some(e=>e.k===`ban`&&e.a<e.d)}catch{}if(!s)ne(e,n,r,k.taste?`안건 맛보기`:`긴급 안건!`,k.rem/P,i,k.taste)}const s=[];for(const t of k.bubbles){if(t.a<0)continue;const n=t.a<.12?t.a/.12:t.a>t.d-.28?(t.d-t.a)/.28:1;let r=o((t.q.y||295)-(t.primary?18:50),a+14,282);for(const e of s){if(Math.abs(r-e)<30)r=e-31}if(r<a+10)r=(s[s.length-1]||a+14)+31;const i=Math.max(122,(t.q.x||74)+46);const c=re(e,i,r,t.txt,Math.max(76,t.q.x||76),n,t.primary);s.push(c.cy)}for(const t of k.pops){const n=t.a/t.d;const r=n>.72?(1-n)/.28:1;const i=!c()&&n<.16?1.45-n/.16*.45:1;e.save();e.globalAlpha=o(r,0,1);e.translate(t.x,t.y-n*18);e.rotate(t.ink?0:-.1);e.scale(i,i);e.font=(t.ink?`13px`:`16px`)+` BH, LT, DH, sans-serif`;const a=e.measureText(t.txt).width+20;const s=t.ink?24:30;e.beginPath();e.roundRect(-a/2,-s/2,a,s,8);e.fillStyle=t.col;e.fill();e.lineWidth=2.4;e.strokeStyle=N;e.stroke();e.fillStyle=t.ink?N:`#ffffff`;e.textAlign=`center`;if(!t.ink){e.lineWidth=3.5;e.strokeStyle=N;e.lineJoin=`round`;e.strokeText(t.txt,0,5.5)}e.fillText(t.txt,0,t.ink?4.5:5.5);e.restore()}}function I(){const e=document.getElementById(`cv`);if(!e||e.dataset.ldTap)return;e.dataset.ldTap=`1`;e.addEventListener(`pointerdown`,t=>{const n=l();const r=u();if(!n||n.r<3)return;if(r?.demo||r?.down)return;if(document.querySelector(`.full, .pop, .k-pop, .ld-scout`))return;const i=s();if(i-k.lastTapMs<140)return;const a=e.getBoundingClientRect();if(!a.width||!a.height)return;const o=(t.clientX-a.left)/a.width*390;const c=(t.clientY-a.top)/a.height*446-62;const p=f().filter(e=>d(e)&&(e.in||e.x>16&&e.x<384));if(!p.length)return;let m=null;let h=Infinity;for(const e of p){const t=e.h||70;const n=e.x;const r=e.y-t*.62;const i=Math.max(38,t*(e.boss?.54:.5));const a=Math.max(46,t*.72);if(Math.abs(o-n)<=i&&Math.abs(c-r)<=a){const t=Math.hypot(o-n,c-r);if(t<h){h=t;m=e}}}if(!m)return;k.lastTapMs=i;M(m)})}function L(){const e=l();const t=e?.r??0;const n=window.TMD;const r=n?.ranks||[];const i=window.TEAMS?.seats?window.TEAMS.seats():{n:0,field:0,who:[]};const a=window.TEAMS?.state?window.TEAMS.state():{};const o=!!window.TEAMS?.deputy?.();const s=i.n||0;const c=(i.who||[]).slice(0,s);const u=c.filter(e=>e>=0);const d=c.slice(0,Math.min(3,s)).filter(e=>e>=0).length;const f=Math.max(0,u.length-d);const p=t>=3&&(window.TEAMS?.postK?.(`support`)||0)>0&&a.call>=0;const m=u.length+(p?1:0);const _=window.TEAMS?.metN?window.TEAMS.metN():[];const v=_.length;const y=typeof a.arm===`number`&&a.arm>=0?a.arm:-1;let b=null;for(let e=t+1;e<r.length;e++){if((r[e]?.seats||0)>s){b={r:e,name:r[e].name,seats:r[e].seats};break}}let x=``;if(t<3&&!o){x=v>0?`만난 동료 ${v}명 · 팀장부터 2명을 이끌어요`:`팀장이 되면 2명을 이끌어요`}else if(m<s){x=`빈자리 ${s-m}칸 · 팀 화면에서 앉혀 보세요`}else if(b){x=`동료 ${v}명 · ${(e=>e+(/[가-힣]$/.test(e)&&(e.charCodeAt(e.length-1)-44032)%28?`이`:`가`))(String(b.name||``))} 되면 ${b.seats}명`}else if(y>=0&&n?.members?.[y]){x=`오른팔 ${n.members[y].name.split(` `).slice(-1)[0]} 포함 · 동료 ${v}명`}else{x=`현장 ${d}명 · 지원 ${f+(p?1:0)}명 · 동료 ${v}명`}const C={n:m,active:m,seats:s,field:d,support:f+(p?1:0),met:v,arm:y,deputy:o,rank:t,rankName:h()?.[t]?.[0]||r[t]?.name||`수습`,title:g(t),nextRank:b,label:`내가 이끄는 사람`,text:`${m}명`,sub:x,valueOf(){return m},toString(){return`${m}명`}};return C}function R(e,t,n=42,r=14){if(!e||!window.TEAMS?.person)return;const i=e.getContext(`2d`);if(!i)return;const a=2;const o=n;const s=Math.round(n*1.05);if(e.width!==o*a||e.height!==s*a){e.width=o*a;e.height=s*a}i.setTransform(a,0,0,a,0,0);i.clearRect(0,0,o,s);const c=window.TEAMS.person(i,t,{x:o*.5,y:s*1.18,H:s*1.24,p:v()?.IDLE,breath:0});if(!c&&r>0&&e.isConnected){setTimeout(()=>R(e,t,n,r-1),120)}}function z(e={}){const t=window.TMD;if(!t||!window.TEAMS)return[];const n=window.TEAMS.seats();const r=window.TEAMS.state();const i=n.n||0;const a=(n.who||[]).slice(0,i);const o=e.includeEmpty!==false;const s=e.limit||5;const c=[];for(let n=0;n<i&&c.length<s;n++){const i=a[n];if(i==null||i<0){if(o){c.push({n:-1,empty:true,seatIdx:n,field:n<3,arm:false,name:`빈자리`,shortName:`+`,job:``,role:``,grade:-1,gradeName:``,gradeColor:[`#fdfaf5`,`#ae9b8e`],title:``,st:0,render(){}})}continue}const s=t.members[i];if(!s)continue;const l=t.grades[s.grade]||{name:`C`,c:[`#cfe8db`,`#2e9b78`]};const u=r.st?.[i]||0;const d=s.name.split(` `);c.push({n:i,empty:false,seatIdx:n,field:n<3,arm:r.arm===i,name:s.name,shortName:d[d.length-1]||s.name,tag:d[0]||s.name,job:s.job||``,role:s.role||``,grade:s.grade,gradeName:l.name,gradeColor:l.c,title:t.numbers?.titles?.[u]||`사원`,st:u,render(t,n=e.size||42){R(t,i,n)}})}const u=(l()?.r||0)>=3&&(window.TEAMS.postK?.(`support`)||0)>0&&r.call>=0;if(u&&c.length<s&&!c.some(e=>e.n===r.call)){const n=t.members[r.call];if(n){const a=t.grades[n.grade]||{name:`C`,c:[`#cfe8db`,`#2e9b78`]};const o=n.name.split(` `);c.push({n:r.call,empty:false,seatIdx:i,field:false,supportCall:true,arm:r.arm===r.call,name:n.name,shortName:o[o.length-1]||n.name,tag:o[0]||n.name,job:n.job||``,role:n.role||``,grade:n.grade,gradeName:a.name,gradeColor:a.c,title:t.numbers?.titles?.[r.st?.[r.call]||0]||`사원`,st:r.st?.[r.call]||0,render(t,n=e.size||42){R(t,r.call,n)}})}}return c}function ae(e={}){const t=L();const n=e.variant===`badge`;const r=z({limit:n?4:5,includeEmpty:!n});const i=t.n===0?`ld-zero`:t.n>=5?`ld-max`:`ld-has`;const a=e.interactive===false;const o=a?`div`:`button`;const s=a?`data-static="1"`:`type="button" data-ld-open="1"`;let c=``;if(t.seats===0&&!r.length){c=n?`<span class="ld-face ld-face-lock" aria-label="팀장부터 개방"><span>팀장+</span></span>`:`<span class="ld-face ld-face-lock"><span>팀장</span></span><span class="ld-face ld-face-lock"><span>+2명</span></span>`}else{c=r.map(e=>{if(e.empty){return`<span class="ld-face ld-face-empty" aria-label="빈 팀원 자리"><span>+</span></span>`}const t=e.gradeColor[0]||`#fbf7ef`;const n=e.gradeColor[1]||`#62463c`;return`<span class="ld-face" style="--ld-bg:${t};--ld-sh:${t};--ld-bd:${n}" title="${e.name}">`+`${e.arm?`<i class="ld-face-arm" title="오른팔"></i>`:``}`+`<canvas data-ld-n="${e.n}" width="84" height="88"></canvas>`+`<em class="ld-face-nm">${e.shortName}</em></span>`}).join(``);if(t.n>r.filter(e=>!e.empty).length){c+=`<span class="ld-face-more">+${t.n-r.filter(e=>!e.empty).length}</span>`}}const l=t.seats>0?`자리 ${t.n}/${t.seats}`:`팀장부터`;if(n){return`<div class="pr ld-piece ld-badge ${i}" data-ld-piece="badge">`+`<${o} class="ld-card" ${s}>`+`<div class="ld-num-box">`+`<span class="ld-kicker"><i class="ld-kicker-dot"></i>${t.label}</span>`+`<div class="ld-big-line"><b class="ld-big-num">${t.n}</b><span class="ld-big-unit">명</span></div>`+`</div>`+`<div class="ld-faces">${c}</div>`+`</${o}></div>`}return`<div class="pr ld-piece ${i}" data-ld-piece="card">`+`<${o} class="ld-card" ${s}>`+`<div class="ld-card-top">`+`<div class="ld-num-box">`+`<span class="ld-kicker"><i class="ld-kicker-dot"></i>${t.label}</span>`+`<div class="ld-big-line"><b class="ld-big-num">${t.n}</b><span class="ld-big-unit">명</span><span class="ld-cap-tag">${l}</span></div>`+`</div>`+`</div>`+`<div class="ld-faces">${c}</div>`+`<p class="ld-sub">${t.sub}</p>`+`</${o}></div>`}function oe(e,t=42){if(!e)return;e.querySelectorAll(`canvas[data-ld-n]`).forEach(e=>{const n=+e.dataset.ldN;if(n>=0)R(e,n,t)})}function se(e,t={}){if(!e)return null;const n=t.variant===`badge`;const r=t.size||(n?34:42);const i=()=>{if(!e.isConnected)return;e.innerHTML=ae(t);oe(e,r);const n=e.querySelector(`[data-ld-open="1"]`);if(n){n.onclick=e=>{e.stopPropagation();if(typeof t.onClick===`function`)return t.onClick(L(),z());if(window.openTeam){y()?.fx?.(`tap`);window.openTeam(0)}}}};i();const a=[`team:change`,`promote`,`lead:scout`];const o=()=>{if(e.isConnected)i()};if(_()?.on)a.forEach(e=>_().on(e,o));return{update:i,destroy(){e.innerHTML=``}}}let V=null;let H=0;const ce=3e3;const le=2e4;function U(){const e=O();if(!Array.isArray(e.cards))e.cards=[];if(e.cards.some(t=>!t||!T[t.k]||e.scouted[t.k]))e.cards=e.cards.filter(t=>t&&T[t.k]&&!e.scouted[t.k]);return e.cards}const ue=()=>{const e=O();if(e.shown==null)e.shown=Object.keys(e.scouted).length?1:0;return!!e.shown};const de=e=>e<24&&!window.TEAMS?.state?.().base?.[e]&&(l()?.codex?.mate?.[e]||0)>0;function et(e,t,n){const r=T[e];const i=window.MOB_DATA?.bosses||[];const a=window.MOB_HAVE?.bossHome||{};const o=window.MOB_HAVE?.boss||{};const s=t?.mobId||t?.def?.id||t?.bossId||n?.bossId||``;const c=t?.name||n?.name||``;const l=t?.p||n?.pic||``;let u=s?i.find(e=>e.id===s):null;if(!u&&l){const e=String(l).split(`#`)[0];u=i.find(t=>o[t.id]===e||a[t.id]===e||t.pic?.[0]===e||t.picHome?.[0]===e)}if(!u&&c){u=i.find(e=>e.name===c||c.endsWith(e.name))}const d=u&&u.industry&&u.industry!==`common`&&u.industry!==e;if(d){u=i.find(t=>t.industry===e&&t.kind===`사람`)||i.find(t=>t.industry===e)||null}const f=u?.name||!d&&c||`${r.indName} 보스`;const p=u?.id?a[u.id]||``:``;const m=u?.id?o[u.id]||``:``;const h=p||!d&&l||m||r.bossPic;const g=!d&&(t?.say?.home||n?.say)||u?.say?.home||u?.say?.die||r.bossSay;return{bossId:u?.id||``,name:f,pic:h,say:g}}function W(e,t,n){if(O().scouted[e]||U().some(t=>t.k===e))return;const r=et(e,t,null);U().push({k:e,bossId:r.bossId,name:r.name,pic:r.pic,say:r.say,gave:n?1:0,at:s()});X(true)}function tt(){if(c())return``;const e=[`#ff9d2b`,`#2cc0a2`,`#ffd94d`,`#f2574c`,`#ffffff`];let t=``;for(let n=0;n<16;n++){const r=n%2===0;const i=r?3+n*3%11:85+n*3%11;const a=(r?1:-1)*(6+n%4*4)+`px`;const o=n*59+140+`deg`;const s=(n%5*.07).toFixed(2)+`s`;t+=`<i class="ld-cf" style="left:${i}%;background:${e[n%e.length]};--x:${a};--r:${o};--d:${s}"></i>`}return t}function nt(e){if(typeof e===`string`&&T[e])return e;const t=typeof e===`number`?e:l()?.ind??0;return E[t]||`it`}function G(){clearTimeout(H);if(V){V.remove();V=null;X()}}function K(e,t,n=20){const r=e?.getContext(`2d`);if(!r||!window.TEAMS?.person)return;const i=Math.max(2,Math.min(4,(e.clientHeight||210)/210*(window.devicePixelRatio||1)));e.width=Math.ceil(200*i);e.height=Math.ceil(210*i);r.setTransform(e.width/200,0,0,e.height/210,0,0);r.clearRect(0,0,200,210);const a=window.TEAMS.person(r,t,{x:100,y:200,H:186,p:v()?.IDLE,breath:0});if(!a&&n>0&&e.isConnected)setTimeout(()=>K(e,t,n-1),120)}function q(e,t=null,n={}){if(!window.TEAMS||!window.TMD)return null;const r=nt(e);const i=T[r];if(!i)return null;if(!n.force&&O().scouted[r])return null;if(V)G();const c=i.member;const u=window.TMD.members[c];if(!u)return null;const d=U().find(e=>e.k===r);const f=d?!!d.gave:de(c);const p=f?false:!!window.TEAMS.met(c);const m=(window.TMD.grades[u.grade]||{name:`C`}).name;const h=et(r,t,d);const g=h.name;const v=h.pic;const y=`${h.say} 우리 ${i.indName} ${u.name} 명함 받아 가요!`;const b=ee(l()?.r||0);O().shown=1;let x=`offer`;let C=false;let w=0;let E=null;function k(){if(C)return E;C=true;const e=p?2:1;let t=false;if(f){window.TEAMS.sync?.();t=true;try{_()?.emit?.(`team:join`,c)}catch{}}else{t=!!window.TEAMS.give(c,e)}const n=window.TEAMS.state();const a={indKey:r,indName:i.indName,member:c,memberName:u.name,bossName:g,isNew:t,shards:p?e:0,cardNow:n.card?.[c]||0,cardNeed:window.TEAMS.needOf?.(c)||1,canUp:!!window.TEAMS.canUp?.(c),at:s()};O().scouted[r]=a;U();E=a;try{_()?.emit?.(`lead:scout`,a);_()?.emit?.(`team:change`)}catch{}return a}const A=document.createElement(`div`);A.className=`full pr ld-scout`;A.setAttribute(`role`,`dialog`);A.setAttribute(`aria-label`,`우리 팀 오실래요?`);A.dataset.ind=r;A.dataset.stage=`offer`;if(n.auto)A.dataset.auto=`1`;const j=(e,t)=>`<h2 class="l-plate ${t}"><b class="ld-sc-title l-duo" data-t="${e}">${e}</b></h2>`;function M(){A.innerHTML=``+`<i class="ld-sc-cov"></i><i class="l-rays orange ld-sc-rays"></i>`+`<button type="button" class="ld-sc-x" data-x="1" aria-label="나중에 보기"></button>`+`<div class="ld-sc-head">`+`<p class="ld-sc-bubble">${y}</p>`+`<img class="ld-sc-boss" src="${v}" alt="${g}" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src='${i.bossFallback}'">`+j(`우리 팀 오실래요?`,`orange`)+`</div>`+`<div class="ld-sc-stage">`+`<div class="ld-bizcard">`+`<canvas class="ld-biz-face" data-ld-biz="${c}"></canvas>`+WORD2(`<div class="ld-biz-body"><small class="ld-biz-co">${g} 추천 · ${i.indName}</small><b class="ld-biz-rank">${u.name}</b></div>`)+`<span class="ld-biz-note">${p?`명함 조각 2장을 받아요`:WORD2(`추천 팀원 영입 명함`)}</span>`+`</div>`+`</div>`+`<div class="ld-sc-foot">`+`<button type="button" class="l-btn big mint ld-cta" data-ld-act="give">명함 내밀기</button>`+`</div>`;R(A.querySelector(`[data-ld-biz]`),c,74);P()}function N(e){x=`joined`;A.dataset.stage=`joined`;const t=U().length;const n=e.cardNeed>0?o(e.cardNow/e.cardNeed,0,1):1;const r=e.isNew?`잘 부탁드립니다, ${b}!`:`반갑습니다, ${b}!`;const i=e.isNew?(l()?.r||0)>=3?`팀 화면에서 바로 자리에 앉힐 수 있어요`:`팀장이 되면 함께 싸워요`:e.canUp?`명함이 다 모였어요. 팀 화면에서 직함을 올려요`:`다음 직함까지 명함 ${Math.max(0,e.cardNeed-e.cardNow)}장`;A.innerHTML=``+`<i class="ld-sc-cov"></i><i class="l-rays ld-sc-rays"></i>`+`<div class="ld-sc-confetti">${tt()}</div>`+`<button type="button" class="ld-sc-x" data-x="1" aria-label="닫기"></button>`+`<div class="ld-sc-head">`+`<p class="ld-sc-bubble">${r}</p>`+`<canvas class="ld-sc-boss" data-ld-join="${c}" width="400" height="420"></canvas>`+j(e.isNew?`한 팀이 됐어요!`:`명함 조각 +2`,``)+`</div>`+`<div class="ld-sc-stage">`+`<div class="l-paper ld-mate-card">`+`<span class="l-slot ld-mate-grade" data-g="${m}"><b>${m}</b></span>`+`<div class="ld-mate-info">`+`<div class="ld-mate-name">${u.name}</div>`+`<div class="ld-mate-job">${u.job}</div>`+`</div>`+`<span class="ld-mate-badge">${e.isNew?`새 팀원`:`명함 조각 +${e.shards}`}</span>`+(e.isNew?``:`<div class="l-bar mint ld-shard-bar" style="--v:${n.toFixed(3)}"><b>명함 ${e.cardNow}/${e.cardNeed}</b></div>`)+`<p class="ld-mate-tip">${i}</p>`+`</div>`+`</div>`+`<div class="ld-sc-foot">`+(t?`<button type="button" class="l-btn big mint ld-cta" data-ld-act="next">다음 명함</button>`:`<button type="button" class="l-btn big mint ld-cta" data-ld-act="done">좋아요</button>`)+((l()?.r||0)>=3?`<button type="button" class="ld-sublink" data-ld-act="team">팀 화면 보기</button>`:``)+`</div>`;K(A.querySelector(`canvas[data-ld-join]`),c);P()}function P(){const e=(e,t)=>{const n=A.querySelector(e);if(n)n.onclick=e=>{e.stopPropagation();const n=s();if(n-w<a)return;w=n;t()}};e(`[data-x="1"]`,()=>{D.cdTap();if(!C)W(r,{name:g,p:v},f);G()});e(`[data-ld-act="give"]`,()=>{if(x!==`offer`)return;clearTimeout(H);const e=k();D.cardStamp();N(e)});e(`[data-ld-act="done"]`,()=>{D.cdTap();G()});e(`[data-ld-act="next"]`,()=>{G();J()});e(`[data-ld-act="team"]`,()=>{D.cdTap();G();setTimeout(()=>window.openTeam?.(0),50)})}document.body.appendChild(A);V=A;M();D.cardSlide();X();if(n.auto){H=setTimeout(()=>{if(V===A&&x===`offer`){W(r,{name:g,p:v},f);G()}},le);A.addEventListener(`pointerdown`,()=>clearTimeout(H),{once:true})}return A}const J=()=>{const e=U()[0];return e?q(e.k,null):null};let Y=``;function rt(e,t){const n=t.getBoundingClientRect(),r=n.width/(t.offsetWidth||1)||1,i=e.offsetWidth,a=e.offsetHeight;if(!n.width||!i)return;const o=[];for(const e of t.querySelectorAll(`#hm-boss, .hm-act, #hm-week`)){let t=null;for(const n of[e,...e.querySelectorAll(`*`)]){const e=n.getBoundingClientRect();if(e.width&&e.height)t=t?[Math.min(t[0],e.left),Math.min(t[1],e.top),Math.max(t[2],e.right)]:[e.left,e.top,e.right]}if(t)o.push([(t[0]-n.left)/r,(t[1]-n.top)/r,(t[2]-n.left)/r])}const s=t.offsetHeight-(parseFloat(getComputedStyle(t).getPropertyValue(`--gob`))||64)-a;const c=e=>o.reduce((t,n)=>n[0]<e+i+5&&n[2]>e-5?Math.min(t,n[1]-a-5):t,s);let l=8,u=c(8);for(const e of[74,132]){const t=c(e);if(t>u+40){l=e;u=t}}const d=`left:${l}px;top:${Math.round(u)}px;bottom:auto`;if(e.dataset.at!==d){e.dataset.at=d;e.style.cssText=d}}function X(e){const t=document.querySelector(`#hm-root .m-sc`);let n=document.getElementById(`ld-note`);const r=U();const i=l();if(!t||!r.length||V||(i?.r||0)<1||(i?.taps||0)<1){n?.remove();Y=``;return}if(!n||!n.isConnected){n=document.createElement(`button`);n.id=`ld-note`;n.type=`button`;n.className=`ld-note`;n.innerHTML=`<canvas></canvas><b>명함</b><em class="l-dot"></em>`;n.onclick=e=>{e.stopPropagation();if(!document.querySelector(`.full`))J()};t.append(n);Y=``;e=true}rt(n,t);const a=`${r[0].k}|${r.length}`;if(a!==Y){Y=a;const e=window.TMD?.members?.[T[r[0].k].member];n.setAttribute(`aria-label`,`모아 둔 명함 ${r.length}장. ${e?.name||``}`);n.querySelector(`.l-dot`).textContent=r.length;R(n.querySelector(`canvas`),T[r[0].k].member,34)}if(e&&!c())n.animate([{transform:`translateY(26px) scale(.5)`,opacity:0},{transform:`translateY(-5px) scale(1.12)`,opacity:1,offset:.6},{transform:`none`,opacity:1}],{duration:420,easing:`cubic-bezier(.2,1.2,.4,1)`})}const it={cv:1,"skl-cv":1,"hm-root":1};function at(){if(window.FIRST3?.quiet?.())return false;const e=l(),t=u();if(!e||document.hidden||t?.demo||t?.down||e.busy||e.auto||e.week?.on||(e.r||0)<1||(e.taps||0)<1||window.DRAWTAB?.isActive?.()||document.body.classList.contains(`pdr-active`)||document.body.classList.contains(`pday-draw`))return false;const n=m();if(n&&d(n))return false;const r=window.TMFIGHT?.state?.();if(r&&(r.gatherOn||r.meetOn))return false;if(document.querySelector(`.full, .k-pg, .r7-root, .pop, .k-pop, .at-pop, .at-unlock, .sy, .sp-pan, .ps-win, .k-res, .it-card, #lost, .tk-bann, .hit-m`))return false;const i=innerWidth*innerHeight*.2;for(const e of document.body.children){if(it[e.id]||e.classList.contains(`cx-live`)||/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(e.tagName))continue;const t=e.getBoundingClientRect();if(t.width*t.height<i)continue;const n=getComputedStyle(e);if(n.display!==`none`&&n.visibility!==`hidden`&&+n.opacity>.05)return false}return true}let Z=0;function ot(){if(!window.TEAMS?.state||!window.TMD)return;if(!U().length){Z=0;if(Y)X();return}X();if(ue()||V){Z=0;return}const e=performance.now();if(!at()){Z=0;return}if(!Z)Z=e;else if(e-Z>=ce){Z=0;const e=U()[0];q(e.k,null,{auto:1})}}setInterval(ot,500);const Q=_();if(Q?.on){Q.on(`boss`,(e,t)=>{if(u()?.demo||e?.sp||!window.TMD)return;const n=nt(t);W(n,e,de(T[n].member))});Q.on(`boot`,()=>{I()})}if(document.readyState!==`loading`)I();else document.addEventListener(`DOMContentLoaded`,I);const $={mark:M,clear:j,target:()=>k.m&&k.rem>0&&d(k.m)?k.m:null,focusOf:e,bonus:t,step:n,drawUnder:r,drawOver:ie,agendaState:()=>({active:!!(k.m&&k.rem>0&&d(k.m)),mobName:k.m?.name||``,mobBoss:!!k.m?.boss,mobX:k.m?Math.round(k.m.x):0,mobY:k.m?Math.round(k.m.y):0,rem:Number(k.rem.toFixed(3)),cd:Number(k.cd.toFixed(3)),rank:k.rank,taste:k.taste,who:[...k.who],mult:k.mult,dur:P,cooldown:F,bonusDmg:k.bonusDmg,marks:O().marks||0,done:O().done||0}),count:L,faces:z,piece:ae,paint:oe,mount:se,offerCard:q,closeScout:G,cards:()=>U().map(e=>({...e})),openNote:J,scouted:()=>({...O().scouted||{}}),industries:T,honor:ee,sound:D,state:O,resetMetrics:()=>{k.bonusDmg=0}};try{if(typeof LEAD===`function`){Object.assign(LEAD,$);window.LEAD=LEAD}else{window.LEAD=$}}catch{window.LEAD=$}})();
};
// talk-data.js
window.__D23.rest[67]=()=>{
window.TALKD={version:`m2-39`,open:{start:{serverDay:1,selfRank:1,label:`첫날 사내 톡`},dm:{serverDay:3,selfRank:1,label:`팀원 개인 톡`},grp:{serverDay:5,selfRank:3,label:`부서 단톡방`},promo:{serverDay:1,selfRank:1,label:`승진 축하 단톡방`}},daily:{minPerDay:1,maxPerDay:2,dayMs:18e4},reward:{start:{note:10,mood:2},dm:{note:12,bond:1},grp:{note:18,mood:3},promo:{note:25,mood:5}},extra:{guard:{name:`정문 지킴이`,job:`1층 안내`,rk:0,look:{head:`heads-1/1`,body:`build`,tint:`blue`,cap:1}},mentor:{name:`옆자리 사수`,job:`같은 부서`,rk:2,look:{head:`heads-3/2`,body:`suit`,tint:``}},shop:{name:`1층 매점 사장`,job:`사내 매점`,rk:1,look:{head:`heads-5/1`,body:`c1`,tint:``}}},callOf:[`수습님`,`사원님`,`대리님`,`팀장님`,`본부장님`,`사장님`,`부회장님`,`회장님`],rankName:[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`],scripts:[{id:`promo-4`,kind:`promo`,rank:4,room:`전사 부서 단톡방`,roomSub:`참여 18명 · 호칭 자동 변경`,badge:`본부장 발령`,preview:`지운 톡이에요`,who:2,cast:[2,0,4,1,3,7,24,`guard`],open:[{w:`sys`,t:`인사 공고 · {prevRank}에서 본부장으로 승진했습니다. 방 호칭이 "본부장님"으로 바뀝니다.`},{w:2,tm:`10:00`,t:`아까 그 화면 간단한 건데 {prev}이 오늘 중으로 좀 봐주실 수 있나요`,recall:true,recallMs:1100,recallHint:`방금 올린 톡을 급하게 지웠다`},{w:2,tm:`10:00`,t:`어 방금 공고 떴네요`},{w:2,tm:`10:00`,t:`본부장님. 그건 제가 점심 전까지 깔끔하게 끝내 놓겠습니다.`},{w:0,tm:`10:01`,typing:[0,4,3,1],t:`축하드려요 본부장님 ㅋ`},{w:4,tm:`10:01`,t:`아 1등 뺏겼네`},{w:4,tm:`10:01`,t:`본부장님 축하드립니다 오늘 튀김 상태가 평소보다 바삭합니다`},{w:1,tm:`10:02`,photo:`plate4`,cap:`20층 본부장실 명패_최종_진짜최종`,t:`명패 미리 만들어 뒀어요 진짜 1픽셀도 안 밀림`},{w:`guard`,tm:`10:02`,t:`본부장님, 첫날 수습 사원증 달라고 해서 죄송했습니다. 오늘부터 로비 문 미리 열어 두겠습니다.`}],choices:[{label:`다들 고마워요. 오늘 오후 첫 회의 소집합니다`,tone:`mint`,my:`다들 고마워요. 오늘 오후에 첫 회의 한번 소집해 볼게요.`,after:[{w:0,tm:`10:03`,typing:[0,2,3],t:`어 벌써요 ㅋ 노트북 들고 바로 갑니다`},{w:2,tm:`10:03`,t:`간단하게 3분 안에 정리해서 들어가겠습니다 본부장님.`},{w:3,tm:`10:03`,t:`회의실에 아몬드 빼고 초코파이 채워 두었습니다. 첫 회의시니까요.`}]},{label:`방금 지운 톡 다 봤어요. 일단 커피부터 돌릴게요`,tone:`yellow`,my:`방금 지운 톡 다 봤어요 ㅋ 오늘은 제가 커피 돌릴게요.`,after:[{w:2,tm:`10:03`,typing:[2,7,24],t:`아 본부장님 눈이 너무 빠르십니다`},{w:7,tm:`10:03`,t:`본부장님 커피 쏘는 날 인증샷 각 바로 잡는 중`},{w:24,tm:`10:04`,t:`아이스. 벤티. 감사합니다 본부장님.`}]}],reward:{note:25,mood:5}},{id:`promo-1`,kind:`promo`,rank:1,room:`3층 신입 환영방`,roomSub:`참여 4명 · 사원 발령`,badge:`사원 발령`,preview:`사원증 나왔대요 이제 저기요 안 불러도 되네`,who:`mentor`,cast:[`mentor`,`guard`,`shop`],open:[{w:`sys`,t:`인사 공고 · 수습에서 사원으로 승진했습니다. 이제 매일 월급 봉투가 들어옵니다.`},{w:`mentor`,tm:`09:05`,t:`사원증 나왔대요 이제 저기요 안 불러도 되네`},{w:`guard`,tm:`09:06`,typing:[`guard`,`shop`],t:`아, 사원증 있으시네요. 출입문 태그 한 번만 찍어 보실래요.`},{w:`shop`,tm:`09:06`,t:`사원님 축하합니다 믹스커피 하나는 서비스로 올려 뒀어요`}],choices:[{label:`사원증 목에 걸고 출근했습니다`,tone:`mint`,my:`사원증 목에 딱 걸고 왔어요. 문도 한 번에 열리네요.`,after:[{w:`mentor`,tm:`09:07`,t:`첫날엔 다들 밥 먹을 때도 안 빼고 다녀요 ㅋ`},{w:`guard`,tm:`09:07`,t:`줄 꼬이지 않게 조심하세요 사원님.`}]},{label:`첫 월급 봉투가 제일 궁금해요`,tone:`yellow`,my:`사원증도 좋은데 첫 월급 봉투가 제일 두근거리네요.`,after:[{w:`mentor`,tm:`09:07`,t:`봉투 뜯는 소리 녹음해 두세요 첫 달이 제일 크거든요`},{w:`shop`,tm:`09:08`,t:`봉투 뜯고 매점 들르시면 과자 위치 알려 드릴게요`}]}],reward:{note:15,mood:3}},{id:`promo-3`,kind:`promo`,rank:3,room:`12층 우리 팀 단톡방`,roomSub:`참여 6명 · 첫 내 팀 개설`,badge:`팀장 발령`,preview:`대리님 아니 팀장님 방금 방 이름 바꿨어요`,who:0,cast:[0,3,5,11],open:[{w:`sys`,t:`인사 공고 · 대리에서 팀장으로 승진했습니다. 호칭이 "팀장님"으로 바뀝니다.`},{w:5,tm:`09:30`,t:`대리님 여기 골목 고양이 사진 올리려다`,recall:true,recallMs:950,recallHint:`호칭을 틀려서 급히 지웠다`},{w:5,tm:`09:30`,t:`팀장님으로 바뀌셨네요 축하드려요 방 이름도 바꿨어요`},{w:0,tm:`09:31`,typing:[0,3,11],t:`팀장님 이제 옆에서 같이 뛰는 건가요 ㅋ`},{w:11,tm:`09:31`,t:`팀장석 멀티탭 새 걸로 꽂아 뒀습니다. 이제 전원 안 나갑니다.`},{w:3,tm:`09:32`,t:`팀장님 취향 간식 알려 주시면 다음 주부터 반영하겠습니다.`}],choices:[{label:`혼자 일할 때보다 훨씬 든든하네요`,tone:`mint`,my:`다들 반가워요. 혼자 싸울 때보다 훨씬 든든하네요.`,after:[{w:0,tm:`09:32`,t:`막히면 부르세요 일단 껐다 켜 드림`},{w:5,tm:`09:33`,t:`오늘 점심은 제가 지름길로 안내할게요 팀장님`}]},{label:`간식은 아몬드 빼고 아무거나 부탁해요`,tone:`yellow`,my:`고마워요 총무님. 간식은 견과류만 조금 줄여 주시면 좋겠어요.`,after:[{w:3,tm:`09:33`,t:`아몬드 3봉지로 줄이고 과자 2봉지 늘리겠습니다. 팀장님.`},{w:11,tm:`09:33`,t:`팀장님 되시니까 간식표가 바로 바뀌는군요.`}]}],reward:{note:20,mood:4}},{id:`promo-2`,kind:`promo`,rank:2,room:`4층 실무자 단톡방`,roomSub:`참여 9명 · 호칭 자동 변경`,badge:`대리 발령`,preview:`지운 톡이에요`,who:`mentor`,cast:[`mentor`,`shop`,`guard`,0],open:[{w:`sys`,t:`인사 공고 · 사원에서 대리로 승진했습니다. 방 호칭이 "대리님"으로 바뀝니다.`},{w:`mentor`,tm:`09:12`,t:`야 어제 정리한 거래처 표 어느 폴더에 뒀어`,recall:true,recallMs:1050,recallHint:`어제까지 반말하던 사수가 급히 지웠다`},{w:`mentor`,tm:`09:12`,t:`어 방금 인사 공고 떴네요`},{w:`mentor`,tm:`09:12`,t:`대리님. 어제 정리해 주신 표 위치 혹시 공유 부탁드려도 될까요.`},{w:`shop`,tm:`09:13`,typing:[`shop`,`guard`,0],photo:`stamp2`,cap:`4층 대리석 새 도장_잉크보충`,t:`대리님, 주문하신 도장 잉크 들어왔어요. 오늘부터 찍으실 일 많으시겠네요`},{w:`guard`,tm:`09:13`,t:`대리님, 좋은 아침입니다. 이제 출입문 지나실 때 호칭이 달라졌습니다.`},{w:0,tm:`09:14`,t:`와 사수님 말투 0.3초 만에 바뀐 거 다 봤음 ㅋ`}],choices:[{label:`사수님, 그냥 편하게 말씀하셔도 돼요`,tone:`mint`,my:`사수님 갑자기 존댓말 하시니까 어색해요. 편하게 부르셔도 돼요.`,after:[{w:`mentor`,tm:`09:14`,t:`그래도 공고가 떴는데 지켜야죠. 그럼 단둘이 있을 때만 편하게 부를게요 대리님`},{w:0,tm:`09:15`,t:`방금 문장 끝에 대리님 붙인 거 너무 어색함 ㅋ`}]},{label:`도장 잉크부터 받아 올게요. 이제 대리니까요`,tone:`yellow`,my:`매점부터 들러서 도장 잉크 챙겨 올게요. 이제 대리니까요.`,after:[{w:`shop`,tm:`09:14`,t:WORD2(`대리님 몫으로 빨간 인주 새 걸로 빼 뒀어요`)},{w:`mentor`,tm:`09:15`,t:`오늘 점심은 제가 쏘겠습니다 대리님. 아 아직 입에 안 붙네`}]}],reward:{note:18,mood:3}},{id:`promo-5`,kind:`promo`,rank:5,room:`임원 회의 단톡방`,roomSub:`참여 24명 · 전사 발령`,badge:`사장 취임`,preview:`지운 톡이에요`,who:4,cast:[4,28,`shop`,`guard`,38],open:[{w:`sys`,t:`인사 공고 · 본부장에서 사장으로 취임했습니다. 전사 호칭이 "사장님"으로 바뀝니다.`},{w:4,tm:`10:20`,t:`야 오늘 저녁에 닭다리 180도로 튀겨 둘게 편하게 와`,recall:true,recallMs:1050,recallHint:`사장 취임 공고를 늦게 보고 급히 지웠다`},{w:4,tm:`10:20`,t:`사장님, 금일 저녁 만찬용 튀김 온도 175도로 정중히 맞춰 두었습니다.`},{w:28,tm:`10:21`,typing:[28,`shop`,`guard`,38],t:`사장님 축하드립니다. 오늘부터 거래처 대표들이 먼저 악수 청하러 줄 설 겁니다.`},{w:`shop`,tm:`10:21`,t:`사장님, 외상 장부는 오늘부로 접겠습니다. 카드 단말기 광내 두었습니다.`},{w:`guard`,tm:`10:22`,t:`사장님, 1층 엘리베이터 문 잡고 대기 중입니다. 이제 로비에서 뛰지 않으셔도 됩니다.`},{w:38,tm:`10:22`,photo:`card5`,cap:`대표 법인카드_한도개방`,t:`법인카드 개통해 두었습니다. 그래도 비상금은 비상시에만 쓰시죠 사장님.`}],choices:[{label:`첫 일정은 전 직원 튀김 회식으로 하죠`,tone:`mint`,my:`다들 고마워요. 첫 공식 일정은 전 직원 튀김 회식으로 잡죠.`,after:[{w:4,tm:`10:23`,typing:[4,38],t:`지금 바로 기름 새 걸로 갈겠습니다 사장님. 0.1초 오차 없이 튀기겠습니다.`},{w:38,tm:`10:23`,t:`비상금은 안 건드리고 회식 예산으로 깔끔하게 잡아 두겠습니다 사장님.`}]},{label:`매점 외상 장부는 오늘 제가 다 정리할게요`,tone:`yellow`,my:`매점 사장님, 제 카드 첫 사용은 1층 매점 외상 정리로 하겠습니다.`,after:[{w:`shop`,tm:`10:23`,t:`아이고 사장님 카드 첫 손님이 매점이라니 영광입니다`},{w:28,tm:`10:24`,t:`역시 사장님 첫 걸음부터 민심을 딱 잡으시네요.`}]}],reward:{note:30,mood:6}},{id:`promo-6`,kind:`promo`,rank:6,room:`그룹 경영진 단톡방`,roomSub:`참여 31명 · 그룹 발령`,badge:`부회장 취임`,preview:`지운 톡이에요`,who:16,cast:[16,30,36,24,`shop`,`guard`],open:[{w:`sys`,t:`인사 공고 · 사장에서 부회장으로 취임했습니다. 그룹 호칭이 "부회장님"으로 바뀝니다.`},{w:16,tm:`11:00`,t:`사장님 취임식 마이크 테스트 셋 둘 하나 갑니다`,recall:true,recallMs:1e3,recallHint:`호칭이 바뀐 걸 깨닫고 큐사인을 다시 잡았다`},{w:16,tm:`11:00`,t:`부회장님 마이크 테스트 셋, 둘 (손가락) 준비됐습니다.`},{w:30,tm:`11:01`,typing:[30,36,24,`shop`],t:`부회장님 취임 축하드립니다. (*본 축하는 별도 조건 없이 영구 유효합니다)`},{w:36,tm:`11:01`,t:`전 계열사 장부 10원 단위까지 딱 맞춰 놓았습니다. 마음 편히 앉으시죠 부회장님.`},{w:24,tm:`11:02`,t:`축하. 두 글자. 근데 진심입니다 부회장님.`},{w:`shop`,tm:`11:02`,photo:`chair6`,cap:`30층 부회장실_구름의자`,t:`부회장님, 새로 들어온 의자가 구름처럼 푹신하다던데 정말인가요`},{w:`guard`,tm:`11:03`,t:`부회장님, 오후에 비 예보 10퍼센트라 현관에 큰 우산 두 개 세워 두었습니다.`}],choices:[{label:`의자 한 번씩 돌아가며 앉아 보셔도 돼요`,tone:`mint`,my:`진짜 구름 같긴 하네요. 점심시간에 한 번씩 앉아 보러 오세요.`,after:[{w:`shop`,tm:`11:03`,t:`그럼 점심시간에 30층 구경 한 번 가겠습니다 부회장님`},{w:36,tm:`11:04`,t:`의자 수명도 10원 단위까지 제가 계산해 두겠습니다 부회장님.`}]},{label:`별표 주석 없는 축하가 제일 반갑네요`,tone:`yellow`,my:`법무담당님, 오늘만큼은 별표 주석 빼고 축하해 주셔도 돼요.`,after:[{w:30,tm:`11:03`,t:`아, 별표는 직업병입니다. 이번엔 정말 조건 없이 축하드립니다 부회장님.`},{w:24,tm:`11:04`,t:`짧고 좋네요. 부회장님.`}]}],reward:{note:35,mood:8}},{id:`promo-7`,kind:`promo`,rank:7,room:`전사 임직원 축하방`,roomSub:`참여 40명 · 전사 호칭 변경`,badge:`회장 취임`,preview:`지운 톡이에요`,who:`guard`,cast:[`guard`,`shop`,`mentor`,0,39],open:[{w:`sys`,t:`인사 공고 · 부회장에서 회장으로 취임했습니다. 전사 호칭이 "회장님"으로 바뀝니다.`},{w:`guard`,tm:`09:00`,t:`저기요, 1층 자판기 앞 처음 보는 분. 수습 사원증 먼저 보여 주셔야`,recall:true,recallMs:1150,recallHint:`편하게 입고 내려온 회장님을 첫날로 착각했다`},{w:`guard`,tm:`09:00`,t:`앗, 회장님. 편하게 입고 내려오셔서 수습 첫날인 줄 알고 그만 죄송합니다.`},{w:`shop`,tm:`09:01`,typing:[`shop`,`mentor`,0,39],t:`방금 저도 매점 줄 서 계신 분께 줄 서 달라고 했는데 회장님이셨네요. 오늘부터 믹스커피 평생 무료입니다`},{w:`mentor`,tm:`09:01`,t:`회장님. 첫날 복사기 앞에서 종이 걸려 땀 흘리시던 게 엊그제 같은데. 이제 제가 90도로 인사드리네요.`},{w:0,tm:`09:02`,t:`회장님 되셔도 4층 서버 껐다 켤 땐 꼭 말씀드리고 끄겠습니다 ㅋ`},{w:39,tm:`09:02`,photo:`vending7`,cap:`1층 자판기_회장님_전용컵`,t:`첫 월급 봉투 받으시던 날 기억나시죠. 이제 25일마다 전 직원 봉투에 회장님 이름이 찍혀 나갑니다.`}],choices:[{label:`수습 첫날 기억 다 나요. 다들 고마워요`,tone:`mint`,my:`첫날 복사기 앞에서 헤매던 거 아직도 생생해요. 여기까지 같이 와 줘서 고마워요.`,after:[{w:`mentor`,tm:`09:03`,typing:[`mentor`,`guard`],t:`저도 그날 같이 마신 자판기 커피 맛을 아직 기억합니다 회장님.`},{w:`guard`,tm:`09:03`,t:`앞으로는 편하게 입으셔도 걸음걸이만 보고 멀리서 바로 알아보겠습니다 회장님.`}]},{label:`1층 자판기 커피는 저도 줄 서서 뽑을게요`,tone:`yellow`,my:`지킴이님, 매점 사장님 괜찮아요. 자판기 커피는 저도 줄 서서 뽑아야 제맛이죠.`,after:[{w:`shop`,tm:`09:03`,t:`역시 회장님답네요. 대신 회장님 차례엔 얼음 세 알 딱 맞춰 드릴게요`},{w:39,tm:`09:04`,t:`전 직원에게 오늘 오후 커피 한 잔씩 돌리겠다고 공지 올리겠습니다 회장님.`}]}],reward:{note:50,mood:10}},{id:`d1-01`,kind:`start`,who:`mentor`,room:`옆자리 사수`,roomSub:`같은 부서 · 첫날 안내`,badge:`첫날`,preview:`점심은 11시 50분에 일어나야 엘리베이터 한 번에 탑니다`,open:[{w:`mentor`,tm:`09:15`,t:`자리 정리 좀 됐어요? 첫날엔 모니터 각도 맞추다 오전이 다 가더라고요`},{w:`mentor`,tm:`09:15`,t:`복사기 용지 걸리면 왼쪽 문 열고 천천히 빼면 돼요. 세게 당기면 종이 눈보라 날림`},{w:`mentor`,tm:`09:16`,t:`아 그리고 점심은 11시 50분에 일어나야 엘리베이터 한 번에 탑니다`}],choices:[{label:`11시 50분, 바로 메모해 뒀어요`,tone:`mint`,my:`꿀팁 감사해요. 11시 50분 바로 메모해 뒀어요.`,after:[{w:`mentor`,tm:`09:16`,t:`역시 눈치가 빠르시네. 이따 49분에 제가 슬쩍 눈짓할게요`},{w:`mentor`,tm:`09:17`,t:`첫날 점심은 국밥이 국룰입니다`}]},{label:`복사기 종이 눈보라가 제일 무섭네요`,tone:`yellow`,my:`복사기 종이 눈보라는 꼭 피하고 싶네요.`,after:[{w:`mentor`,tm:`09:16`,t:`저도 첫 주에 두 번 겪고 나서 도사 됐어요`},{w:`mentor`,tm:`09:17`,t:`막히면 언제든 옆자리 톡 주세요 바로 출동함`}]}],reward:{note:10,mood:2}},{id:`d1-02`,kind:`start`,who:`guard`,room:`정문 지킴이`,roomSub:`1층 안내 · 출입 안내`,badge:`첫날`,preview:`3분만 일찍 오시면 빈 엘리베이터를 혼자 타실 수 있습니다.`,open:[{w:`guard`,tm:`08:54`,t:`좋은 아침입니다 {call}. 출입문 태그는 지갑째 대셔도 잘 찍힙니다.`},{w:`guard`,tm:`08:54`,t:`8시 55분부터 59분 사이엔 로비 엘리베이터 줄이 회전초밥처럼 돕니다.`},{w:`guard`,tm:`08:55`,t:`3분만 일찍 오시면 빈 엘리베이터를 혼자 타실 수 있습니다.`}],choices:[{label:`내일은 8시 52분 도착으로 도전해 볼게요`,tone:`mint`,my:`내일은 꼭 8시 52분에 로비 통과해 볼게요.`,after:[{w:`guard`,tm:`08:55`,t:`그 시간이면 2호기가 항상 1층에 서 있습니다.`},{w:`guard`,tm:`08:56`,t:`오실 때 문 미리 잡아 두겠습니다 {call}.`}]},{label:`지갑째 찍어도 되는 줄 몰랐네요`,tone:`yellow`,my:`매번 꺼내서 찍어야 하는 줄 알았어요. 감사합니다.`,after:[{w:`guard`,tm:`08:55`,t:`대신 교통카드랑 겹치면 삐 소리가 두 번 납니다.`},{w:`guard`,tm:`08:56`,t:`한 번만 살짝 대 보시면 금방 익히십니다.`}]}],reward:{note:10,mood:2}},{id:`d1-03`,kind:`start`,who:`shop`,room:`1층 매점 사장`,roomSub:`사내 매점 · 단골 안내`,badge:`첫날`,preview:`오후 3시에 소금빵이 나오는데 3시 4분이면 다 나갑니다`,open:[{w:`shop`,tm:`10:10`,t:`어서 오세요 {call}, 1층 매점입니다. 출근 축하해요`},{w:`shop`,tm:`10:10`,t:`오후 3시에 소금빵이 갓 구워져 나오는데 3시 4분이면 다 나갑니다`},{w:`shop`,tm:`10:11`,t:`첫날 기념으로 오늘 3시에 하나 따로 빼 둘까요`}],choices:[{label:`3시 정각에 내려가겠습니다. 감사해요`,tone:`mint`,my:`와 감사해요. 3시 정각에 1층으로 바로 내려갈게요.`,after:[{w:`shop`,tm:`10:11`,t:`좋아요, 종이봉투에 따뜻하게 담아 둘게요`},{w:`shop`,tm:`10:12`,t:`믹스커피 물은 종이컵 눈금 딱 반이 제일 맛있어요`}]},{label:`저는 빵보다 믹스커피 황금비율이 궁금해요`,tone:`yellow`,my:`소금빵도 좋지만 1층 매점 믹스커피 황금비율이 궁금해요.`,after:[{w:`shop`,tm:`10:11`,t:`물 반 컵에 얼음 세 알 넣으면 1층 최고급 라떼 됩니다`},{w:`shop`,tm:`10:12`,t:`오후에 잠 올 때 내려오시면 바로 타 드릴게요`}]}],reward:{note:10,mood:2}},{id:`dm-00-a`,kind:`dm`,who:0,room:`껐다켜는 윤선임`,roomSub:`사내 스타트업 · 서버 담당`,preview:`혹시 방금 4층 불 꺼졌나요`,open:[{w:0,tm:`14:12`,t:`혹시 방금 4층 불 꺼졌나요`},{w:0,tm:`14:12`,t:`서버만 껐다 켠다는 게 멀티탭을 잘못 누름 ㅋ`},{w:0,tm:`14:13`,t:`지금 다시 올렸는데 {call} 모니터 살아 계신가요`}],choices:[{label:`다행히 방금 저장 눌렀어요`,tone:`mint`,my:`딱 3초 전에 저장해 둬서 살았어요.`,after:[{w:0,tm:`14:13`,t:`휴 다행이네 한끗차이 디자이너님 자리에서는 비명 들렸거든요`},{w:0,tm:`14:14`,t:`근데 서버는 진짜 빨라짐 ㅋ`}]},{label:`다음엔 라벨부터 보고 꺼 주세요`,tone:`yellow`,my:`윤선임님 멀티탭에 색 테이프 좀 붙여 두시죠.`,after:[{w:0,tm:`14:14`,t:`안 그래도 콘센트 정비사님이 빨간 테이프 감고 가셨어요`},{w:0,tm:`14:14`,t:`이제 커피 머신은 안 끌게요`}]}],reward:{note:12,bond:1}},{id:`dm-01-a`,kind:`dm`,who:1,room:`한끗차이 디자이너`,roomSub:`사내 스타트업 · 화면 디자인`,preview:`사진을 보냈습니다`,open:[{w:1,tm:`11:04`,photo:`px1`,cap:`캡처_확대_800퍼센트.png`},{w:1,tm:`11:04`,t:`{call} 여기 단추 왼쪽으로 1픽셀만 옮겨도 되죠`},{w:1,tm:`11:05`,t:`(아까부터 저것만 보여서 밥이 안 넘어감)`}],choices:[{label:`확대하니까 진짜 삐뚤어 보이네요. 옮겨요`,tone:`mint`,my:`800퍼센트로 보니까 저도 신경 쓰이네요. 옮기시죠.`,after:[{w:1,tm:`11:05`,t:`역시 {call} 눈썰미가 다르시네`},{w:1,tm:`11:06`,t:`지금 바로 저장부터 누르고 옮길게요 (오늘은 진짜 저장함)`}]},{label:`저장은 먼저 누르고 옮기세요`,tone:`yellow`,my:`옮기셔도 되는데 일단 저장 키부터 두 번 눌러 주세요.`,after:[{w:1,tm:`11:06`,t:`앗 들켰네 방금 파일명 최종_진짜최종_4로 저장했어요`},{w:1,tm:`11:06`,t:`이제 1픽셀만 옮기고 칼퇴하겠습니다`}]}],reward:{note:12,bond:1}},{id:`dm-02-a`,kind:`dm`,who:2,room:`슬쩍기획 하책임`,roomSub:`사내 스타트업 · 서비스 기획`,preview:`잠깐 시간 되시나요`,open:[{w:2,tm:`16:40`,t:`{call} 잠깐 시간 되시나요`},{w:2,tm:`16:40`,t:`진짜 간단한 건데요`},{w:2,tm:`16:40`,t:`화면 하나만 추가하면 되거든요 오늘 말고 내일 아침까지요`}],choices:[{label:`하책임님 "간단"은 보통 사흘 걸리던데요`,tone:`yellow`,my:`하책임님 입에서 간단하다 나오면 보통 야근이던데요.`,after:[{w:2,tm:`16:41`,t:`어 어떻게 아셨죠`},{w:2,tm:`16:41`,t:`이번엔 진짜 반나절짜리예요 절반은 제가 그려 왔습니다`}]},{label:`딱 세 줄로만 정리해서 보내 주세요`,tone:`mint`,my:`세 줄 안으로 정리해 주시면 바로 볼게요.`,after:[{w:2,tm:`16:41`,t:`한줄카피 고문님한테 검수받아서 세 줄로 줄여 올게요`},{w:2,tm:`16:42`,t:`역시 {call}이랑 일하면 속도가 달라요`}]}],reward:{note:12,bond:1}},{id:`dm-03-a`,kind:`dm`,who:3,room:`간식창고 총무님`,roomSub:`사내 스타트업 · 간식과 비품`,preview:`오후 2시 간식 입고 안내드립니다.`,open:[{w:3,tm:`13:58`,t:`오후 2시 간식 입고 안내드립니다.`},{w:3,tm:`13:58`,t:`아몬드 6봉지, 호두 4봉지, 초코파이 1상자입니다.`},{w:3,tm:`13:59`,t:`{call} 몫으로 초코파이 두 개는 맨 뒤칸에 숨겨 두었습니다.`}],choices:[{label:`맨 뒤칸 비밀번호가 따로 있나요`,tone:`mint`,my:`역시 총무님뿐이네요. 맨 뒤칸 잘 찾아가겠습니다.`,after:[{w:3,tm:`13:59`,t:`견과류 통 뒤에 있습니다. 다른 분들껜 비밀입니다.`},{w:3,tm:`14:00`,t:`그래도 아몬드도 두 알은 드십시오. 건강에 좋습니다.`}]},{label:`이번 달 견과류 비중이 너무 높은 거 아닌가요`,tone:`yellow`,my:`총무님 솔직히 아몬드는 조금 남고 있지 않나요.`,after:[{w:3,tm:`14:00`,t:`지난주보다 세 봉지 덜 샀습니다. 양보한 겁니다.`},{w:3,tm:`14:00`,t:`다음 주엔 바삭한 과자 한 상자 더 넣겠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-04-a`,kind:`dm`,who:4,room:`겉바속촉 점장님`,roomSub:`프랜차이즈 · 튀김 주방`,preview:`사진을 보냈습니다`,open:[{w:4,tm:`15:20`,photo:`rain`,cap:`주방 옆 창문`},{w:4,tm:`15:20`,t:`{call} 밖에 비 오죠`},{w:4,tm:`15:21`,t:`3분 동안 기름 소리인 줄 알고 튀김기 켰다 껐어요 3초만 늦어도 눅눅해지는데`}],choices:[{label:`빗소리 들으니까 바삭한 게 당기네요`,tone:`mint`,my:`빗소리랑 튀김 소리가 똑같긴 하죠. 마침 배고팠는데.`,after:[{w:4,tm:`15:21`,t:`지금 막 175도 맞췄습니다`},{w:4,tm:`15:22`,t:`4분 뒤에 사무실로 올릴게요 3초 안에 드셔야 합니다`}]},{label:`귀 대신 타이머를 믿어 보세요`,tone:`yellow`,my:`비 오는 날엔 타이머 소리만 믿으시는 게 안전해요.`,after:[{w:4,tm:`15:22`,t:`맞아요 그래서 방수 타이머 하나 새로 달았어요`},{w:4,tm:`15:22`,t:`0.1초 오차도 안 납니다 {call} 몫은 따로 빼 둘게요`}]}],reward:{note:12,bond:1}},{id:`dm-05-a`,kind:`dm`,who:5,room:`골목박사 배달팀장`,roomSub:`프랜차이즈 · 배달 담당`,preview:`사진을 보냈습니다`,open:[{w:5,tm:`12:18`,photo:`cat`,cap:`3번 골목 입구`},{w:5,tm:`12:18`,t:`{call} 3번 골목 대장님이 길을 막고 계셔서 4분 늦어요`},{w:5,tm:`12:19`,t:`턱 밑을 세 번 긁어 드려야 비켜 주시더라고요`}],choices:[{label:`대장님 사진 한 장만 더 찍어 주세요`,tone:`mint`,my:`천천히 오세요. 기왕 멈춘 김에 한 장만 더요.`,after:[{w:5,tm:`12:19`,t:`지금 하품하는 거 찍었어요 들어가서 보여 드릴게요`},{w:5,tm:`12:20`,t:`아 이제 비켜 주셨네요 바로 출발합니다`}]},{label:`국물 식기 전에 옆 골목으로 돌아오세요`,tone:`yellow`,my:`대장님껜 인사만 하고 옆 골목으로 슬쩍 지나오시죠.`,after:[{w:5,tm:`12:20`,t:`옆 골목엔 얼룩무늬 부대장님이 계셔서 더 오래 걸려요`},{w:5,tm:`12:20`,t:`다행히 지금 비켜 주셨어요 2분 안에 도착합니다`}]}],reward:{note:12,bond:1}},{id:`dm-07-a`,kind:`dm`,who:7,room:`찰칵먼저 홍보담당`,roomSub:`프랜차이즈 · 가게 홍보`,preview:`사진을 보냈습니다`,open:[{w:7,tm:`12:34`,photo:`soup`,cap:`점심 국밥_45도_항공샷`},{w:7,tm:`12:34`,t:`{call} 지금 점심 사진 각도 잡는 중`},{w:7,tm:`12:35`,t:`김이 다 빠졌는데 숟가락 위치가 완벽해서 못 먹겠음`}],choices:[{label:`지금 안 드시면 냉국밥 됩니다`,tone:`yellow`,my:`사진 충분히 잘 나왔어요. 제발 숟가락 좀 드세요.`,after:[{w:7,tm:`12:35`,t:`딱 한 컷만 세로로 찍고 바로 먹겠음`},{w:7,tm:`12:36`,t:`근데 진짜 미지근할 때가 맛 제일 잘 느껴지지 않나요`}]},{label:`파 고명 왼쪽으로 조금만 밀면 완벽각이네요`,tone:`mint`,my:`파만 왼쪽으로 살짝 옮기면 전단지 표지각이네요.`,after:[{w:7,tm:`12:36`,t:`오 {call} 진짜 감각 있으시다 바로 옮김`},{w:7,tm:`12:36`,t:`이번 주 홍보 사진 이걸로 확정각`}]}],reward:{note:12,bond:1}},{id:`dm-10-a`,kind:`dm`,who:10,room:`암호해독 약사님`,roomSub:`병원 · 조제실 담당`,preview:`아까 적어 드린 메모 말인데요`,open:[{w:10,tm:`10:42`,t:`{call}, 아까 적어 드린 메모 말인데요`},{w:10,tm:`10:42`,t:`두 번째 줄이 뭐라고 적은 건지 혹시 읽히시나요`},{w:10,tm:`10:43`,t:`제가 쓰고도 해독이 안 돼서 여쭤봅니다`}],choices:[{label:`"점심 전에 물 많이 마시기" 아닌가요`,tone:`mint`,my:`한참 들여다보니까 물 많이 마시라고 적으신 것 같아요.`,after:[{w:10,tm:`10:43`,t:`아 맞습니다. 물이었습니다. 낚시라고 읽힐 뻔했네요.`},{w:10,tm:`10:44`,t:`{call}은 약국에서도 바로 일하실 수 있겠습니다.`}]},{label:`그냥 타자로 쳐서 보내 주시면 안 될까요`,tone:`yellow`,my:`다음엔 메모지 말고 이렇게 톡으로 보내 주시죠.`,after:[{w:10,tm:`10:44`,t:`톡이 훨씬 잘 읽히긴 하네요. 오타만 안 내면요.`},{w:10,tm:`10:44`,t:`방금도 오타 날 뻔한 걸 세 번 지웠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-11-a`,kind:`dm`,who:11,room:`콘센트먼저 정비사`,roomSub:`병원 · 기기 정비`,preview:`자리 밑 멀티탭 3번 구멍 확인했습니다.`,open:[{w:11,tm:`11:30`,t:`{call} 자리 밑 멀티탭 3번 구멍이 헐거웠습니다.`},{w:11,tm:`11:30`,t:`발 뻗으시면 모니터가 바로 꺼지는 각도였습니다.`},{w:11,tm:`11:31`,t:`개별 스위치 새 걸로 갈아 두었습니다.`}],choices:[{label:`어쩐지 다리만 꼬면 화면이 깜빡이더라고요`,tone:`mint`,my:`그게 제 발 때문이었군요. 감사합니다 정비사님.`,after:[{w:11,tm:`11:31`,t:`열에 아홉은 콘센트 문제입니다. 때리지 마시고 저를 부르십시오.`},{w:11,tm:`11:32`,t:`이제 마음 편히 다리 뻗으셔도 됩니다.`}]},{label:`혹시 윤선임님 자리도 좀 봐 주실래요`,tone:`yellow`,my:`윤선임님 자리 멀티탭이 제일 위험해 보이던데요.`,after:[{w:11,tm:`11:32`,t:`거기는 스위치 위에 플라스틱 덮개까지 씌워 두었습니다.`},{w:11,tm:`11:32`,t:`그래도 어제 한 번 끄시더군요. 대단한 분입니다.`}]}],reward:{note:12,bond:1}},{id:`dm-13-a`,kind:`dm`,who:13,room:`달걀집는 굴착기사`,roomSub:`건설 현장 · 굴착기 운전`,preview:`회의실 의자 하나가 내려앉았습니다.`,open:[{w:13,tm:`15:02`,t:`{call}, 회의실 의자 하나가 또 내려앉았습니다.`},{w:13,tm:`15:02`,t:`진짜 달걀 잡듯이 살살 앉았습니다.`},{w:13,tm:`15:03`,t:`바퀴 다섯 개 중 세 개가 먼저 항복했습니다.`}],choices:[{label:`다치신 데는 없으시죠. 튼튼한 걸로 바꿔 둘게요`,tone:`mint`,my:`의자는 또 사면 되죠. 허리 안 다치셨어요?`,after:[{w:13,tm:`15:03`,t:`저는 멀쩡합니다. 의자가 약했을 뿐입니다.`},{w:13,tm:`15:04`,t:`다음 회의 땐 그냥 튼튼한 나무 스툴 가져가겠습니다.`}]},{label:`살살 앉으신 게 3톤 느낌은 아니시죠`,tone:`yellow`,my:`굴착기 감각으로 살살 앉으신 건 아니죠 ㅋ`,after:[{w:13,tm:`15:04`,t:`정확히 0.3톤 정도로 줄여서 앉았습니다.`},{w:13,tm:`15:04`,t:`간식창고 총무님께 강철 의자 하나 부탁드려야겠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-24-a`,kind:`dm`,who:24,room:`한줄카피 고문님`,roomSub:`본사 마케팅 · 광고 문구`,preview:`길어요.`,open:[{w:24,tm:`11:48`,t:`보고서 봤어요.`},{w:24,tm:`11:48`,t:`길어요.`},{w:24,tm:`11:48`,t:`세 글자로 줄이세요.`}],choices:[{label:`다 됨.`,tone:`mint`,my:`다 됨.`,after:[{w:24,tm:`11:49`,t:`두 글자네요.`},{w:24,tm:`11:49`,t:`합격. 밥 먹죠.`}]},{label:`고문님도 지금 다섯 글자 쓰셨어요.`,tone:`yellow`,my:`방금 고문님도 "세 글자로 줄이세요" 여덟 글자 쓰셨는데요.`,after:[{w:24,tm:`11:49`,t:`반박 불가.`},{w:24,tm:`11:50`,t:`커피 살게요. {call}.`}]}],reward:{note:12,bond:1}},{id:`dm-33-a`,kind:`dm`,who:33,room:`새벽배포 운영담당`,roomSub:`본사 개발 · 서버 운영`,preview:`좋은 저녁입니다 방금 일어났어요`,open:[{w:33,tm:`02:14`,t:`혹시 깨어 계신가요 지금 조용히 패치 올려도 아무도 모르는데`,recall:true,recallMs:1150,recallHint:`새벽 2시에 보냈다 지운 흔적`},{w:33,tm:`09:02`,t:`좋은 저녁입니다 {call} 방금 일어났어요`},{w:33,tm:`09:02`,t:`새벽에 보낸 건 못 보신 걸로 해 주세요`}],choices:[{label:`지금 아침 9시예요. 새벽에 또 일하셨죠`,tone:`yellow`,my:`지금 오전 9시인데요. 어젯밤엔 주무셨어요?`,after:[{w:33,tm:`09:03`,t:`어 해가 떴네요 3시간 잤으니 충분합니다`},{w:33,tm:`09:03`,t:`서버 상태 아주 고요합니다 안심하고 출근하세요`}]},{label:`알림 미리보기에서 다 봤어요 ㅋ`,tone:`mint`,my:`지우시기 전에 잠금 화면에서 다 읽었습니다.`,after:[{w:33,tm:`09:03`,t:`아 잠금 화면 미리보기를 깜빡했네`},{w:33,tm:`09:04`,t:`다음엔 새벽 4시에 조용히 생각만 하겠습니다 {call}`}]}],reward:{note:12,bond:1}},{id:`dm-37-a`,kind:`dm`,who:37,room:`영수증탐정 감사담당`,roomSub:`본사 재무 · 영수증 확인`,preview:`사진을 보냈습니다`,open:[{w:37,tm:`16:05`,photo:`receipt`,cap:`편의점 영수증 15:12`},{w:37,tm:`16:05`,t:`{call}, 어제 15시 12분 아이스 아메리카노 두 잔.`},{w:37,tm:`16:06`,t:`하나는 제 자리 책상에 있던 그 컵 맞죠.`}],choices:[{label:`맞아요. 감사담당님 몫까지 같이 사 왔어요`,tone:`mint`,my:`네, 졸리실 것 같아서 한 잔 슬쩍 올려 두고 왔어요.`,after:[{w:37,tm:`16:06`,t:`역시 맞았군요. 영수증은 거짓말을 안 합니다.`},{w:37,tm:`16:07`,t:`잘 마셨습니다. 내일 오후 3시는 제가 사겠습니다.`}]},{label:`제 개인 영수증은 어디서 보신 건가요`,tone:`yellow`,my:`잠깐, 그 영수증은 제 책상에 있던 건데요.`,after:[{w:37,tm:`16:07`,t:`지나가다 바람에 날려 제 발밑에 떨어진 겁니다.`},{w:37,tm:`16:07`,t:`버리기 전에 버릇처럼 품목부터 확인해 버렸습니다. 죄송합니다.`}]}],reward:{note:12,bond:1}},{id:`grp-01`,kind:`grp`,room:`탕비실 소식방`,roomSub:`참여 9명`,preview:`초코파이 행방 아시는 분 조용히 손 드세요`,who:3,cast:[3,0,4],open:[{w:3,tm:`15:10`,t:`오후 2시에 채운 초코파이 12개가 40분 만에 사라졌습니다.`},{w:3,tm:`15:10`,t:`아몬드는 그대로 6봉지입니다.`},{w:0,tm:`15:11`,typing:[0,4],t:`저는 두 개만 먹음 ㅋ`},{w:4,tm:`15:11`,t:`아몬드 튀겨 드리면 좀 나가려나요 180도에 20초면 고소한데`}],choices:[{label:`튀긴 아몬드는 솔직히 한 번 먹어 보고 싶네요`,tone:`mint`,my:`점장님이 튀겨 주시면 아몬드 6봉지 오늘 다 없어질 것 같은데요.`,after:[{w:4,tm:`15:12`,t:`바로 시범 삼아 반 봉지만 튀겨 보겠습니다`},{w:3,tm:`15:12`,t:`그렇게 다 드셔 주신다면 다음 주에 2봉지 더 사겠습니다.`}]},{label:`남은 10개는 제가 못 본 걸로 하겠습니다`,tone:`yellow`,my:`누가 먹었는지 안 묻겠습니다. 내일 두 상자 시키시죠.`,after:[{w:0,tm:`15:12`,t:`역시 {call} 넓으시다`},{w:3,tm:`15:13`,t:`알겠습니다. 대신 껍질만 휴지통에 넣어 주십시오.`}]}],reward:{note:18,mood:3}},{id:`grp-02`,kind:`grp`,room:`점심 메뉴 눈치방`,roomSub:`참여 11명`,preview:`국밥. 끝.`,who:2,cast:[2,5,24],open:[{w:2,tm:`11:52`,t:`오늘 점심 뭐 드실래요`},{w:2,tm:`11:52`,t:`간단하게 먹을까요`},{w:5,tm:`11:53`,typing:[5,24],t:`앞집 돈가스 줄이 벌써 골목 끝까지 섰더라고요`},{w:24,tm:`11:53`,t:`국밥. 끝.`}],choices:[{label:`고문님 의견에 한 표 던집니다`,tone:`mint`,my:`세 글자 설득력이 세네요. 국밥으로 가죠.`,after:[{w:24,tm:`11:54`,t:`현명해요. {call}.`},{w:2,tm:`11:54`,t:`그럼 55분에 엘리베이터 앞에서 뵙겠습니다`}]},{label:`배달팀장님 아는 숨은 맛집 없나요`,tone:`yellow`,my:`배달팀장님이 아는 줄 안 서는 집으로 가 보시죠.`,after:[{w:5,tm:`11:54`,t:`2번 골목 안쪽에 제육 잘하는 집 있어요 고양이도 있고요`},{w:24,tm:`11:55`,t:`제육. 인정.`}]}],reward:{note:18,mood:3}},{id:`grp-03`,kind:`grp`,room:`사무실 온도 위원회`,roomSub:`참여 8명`,preview:`방금 에어컨 끄신 분 누구신가요`,who:13,cast:[13,0,11],open:[{w:13,tm:`14:35`,t:`방금 에어컨이 멈췄습니다. 저는 22도도 조금 덥습니다.`},{w:0,tm:`14:35`,t:`아 죄송요 리모컨이랑 마우스 헷갈림 ㅋ`},{w:11,tm:`14:36`,typing:[11,13],t:`리모컨 말고 차단기를 보셔야 합니다. 방금 제가 다시 올렸습니다.`}],choices:[{label:`24도로 맞추고 담요 필요한 분께 나눠 드리죠`,tone:`mint`,my:`중간 잡아서 24도로 고정하고, 추운 분께 담요 챙겨 드릴게요.`,after:[{w:13,tm:`14:37`,t:`24도면 충분합니다. 감사합니다 {call}.`},{w:11,tm:`14:37`,t:`리모컨 온도에 투명 테이프 붙여 두겠습니다.`}]},{label:`윤선임님 손에서 리모컨부터 압수합시다`,tone:`yellow`,my:`일단 윤선임님 책상에서 리모컨을 멀리 치워 두죠 ㅋ`,after:[{w:0,tm:`14:37`,t:`인정합니다 제 손에 버튼이 있으면 자꾸 누르게 됨`},{w:13,tm:`14:38`,t:`리모컨은 제가 안전하게 보관하겠습니다. 안 부수겠습니다.`}]}],reward:{note:18,mood:3}},{id:`grp-04`,kind:`grp`,room:`금요일 퇴근 대기방`,roomSub:`참여 14명`,preview:`3분 남았습니다 다들 숨 참으세요`,who:1,cast:[1,33,10],open:[{w:1,tm:`17:57`,t:`3분 남았습니다 지금 아무도 전화 받지 마세요`},{w:1,tm:`17:57`,t:`(방금 가방 다 쌌는데 저장 버튼 한 번 더 누르고 옴)`},{w:33,tm:`17:58`,typing:[33,10],t:`어 다들 퇴근하시나요 저는 이제 출근 느낌인데`},{w:10,tm:`17:58`,t:`다들 한 주 고생 만으셨습니다 -> 많으셨습니다`}],choices:[{label:`6시 땡 치면 다 같이 일어나시죠`,tone:`mint`,my:`2분 남았네요. 6시 정각에 바로 일어나시죠 다들.`,after:[{w:1,tm:`17:59`,t:`마우스 손 뗐습니다 59초에 바로 나감`},{w:10,tm:`17:59`,t:`주말 푹 쉬십시오 {call}. 물 많이 드시고요.`}]},{label:`새벽배포님은 오늘 밤엔 꼭 주무세요`,tone:`yellow`,my:`다들 고생하셨어요. 운영담당님은 오늘 새벽엔 배포 금지입니다.`,after:[{w:33,tm:`17:59`,t:`약속은 못 드리지만 노력해 보겠습니다 {call}`},{w:1,tm:`18:00`,t:`6시 00분입니다 퇴근합니다`}]}],reward:{note:18,mood:3}},{id:`sea-tax-1`,kind:`dm`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:37,room:`영수증탐정 감사담당`,roomSub:`본사 재무 · 12월 연말 정산`,preview:`사진을 보냈습니다`,open:[{w:37,tm:`14:22`,photo:`receipt`,cap:`1년치_커피_합산내역`},{w:37,tm:`14:22`,t:`{call}, 방금 제 연말 정산 자료를 열어 봤습니다.`},{w:37,tm:`14:23`,t:`올해 카페 결제액만 모았더니 중고 경차 한 대 값이 나왔더군요.`},{w:37,tm:`14:23`,t:`남의 영수증만 보다가 제 영수증에 제일 크게 놀랐습니다.`}],choices:[{label:`그 돈이면 작은 커피 머신 한 대는 샀겠는데요`,tone:`mint`,my:`집에 에스프레소 머신을 들였어도 남았을 금액이네요.`,after:[{w:37,tm:`14:24`,t:`계산해 봤더니 3월에 이미 머신 값을 넘겼더군요.`},{w:37,tm:`14:24`,t:`내년엔 텀블러부터 꺼내 보겠습니다. 다짐만 세 번째입니다.`}]},{label:`저는 무서워서 카페 항목은 아직 못 눌렀어요`,tone:`yellow`,my:`저도 카페 합계는 심장 떨려서 아직 못 열어 봤어요.`,after:[{w:37,tm:`14:24`,t:`심호흡 한 번 하고 누르시는 걸 권합니다.`},{w:37,tm:`14:25`,t:`그래도 일 년 동안 안 졸고 버틴 값이라고 생각하기로 했습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-tax-2`,kind:`dm`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:39,room:`이십오일 급여담당`,roomSub:`본사 재무 · 12월 연말 정산`,preview:`연말 정산 서류 마감 내일 오후 5시입니다.`,open:[{w:39,tm:`11:20`,t:`{call}, 연말 정산 서류 마감 내일 오후 5시입니다.`},{w:39,tm:`11:20`,t:`방금 제 옛 서류함 뒤지다 영수증 대신 안 쓴 문화상품권 두 장을 찾았습니다.`},{w:39,tm:`11:21`,t:`13월의 월급보다 서랍 정리가 먼저 보너스를 주네요.`}],choices:[{label:`저도 지금 바로 책상 서랍부터 열어 볼게요`,tone:`mint`,my:`그 말 들으니까 제 서랍 맨 아래칸이 갑자기 궁금해지네요.`,after:[{w:39,tm:`11:21`,t:`의외로 굴러다니는 쿠폰이랑 도장 카드가 꽤 나옵니다.`},{w:39,tm:`11:22`,t:`서류만 내일 5시 전에 올려 주시면 딱 맞습니다 {call}.`}]},{label:`13월의 월급이 올까요, 13월의 청구서가 올까요`,tone:`yellow`,my:`매년 조회 버튼 누를 때가 제일 떨리는 순간이죠.`,after:[{w:39,tm:`11:22`,t:`화면 뜨기 전 3초가 1년 중 제일 긴장됩니다.`},{w:39,tm:`11:22`,t:`반가운 숫자 뜨기를 같이 빌겠습니다 {call}.`}]}],reward:{note:14,bond:1}},{id:`sea-tax-3`,kind:`grp`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:36,cast:[36,0,32],room:`연말 정산 대기실`,roomSub:`참여 12명 · 12월 한정`,preview:`대기 인원 4만 8천 명입니다`,open:[{w:36,tm:`10:05`,t:`간소화 사이트 대기 인원 4만 8천 명입니다. 지금 들어가면 점심 뒤에 열립니다.`},{w:0,tm:`10:06`,t:`저 방금 10명 남았을 때 무의식중에 새로고침 눌러 버림 ㅋ`},{w:32,tm:`10:06`,typing:[32,36],t:`자동 새로고침 만들어 둘까 하다 대기열 맨 뒤로 갈 것 같아서 멈췄습니다.`}],choices:[{label:`차라리 점심 먹고 느긋하게 들어가는 게 낫겠어요`,tone:`mint`,my:`지금 줄 서는 것보다 점심 뒤에 들어가는 게 빠르겠네요.`,after:[{w:36,tm:`10:07`,t:`1시 10분쯤이 제일 한산합니다. 작년 기록으로 확인했습니다.`},{w:0,tm:`10:07`,t:`그럼 그전까지 F5 키에 테이프 붙여 둘게요`}]},{label:`10명 남기고 새로고침이라니 손이 너무 빠르네요`,tone:`yellow`,my:`기다림의 99퍼센트를 한 손가락으로 날리셨네요.`,after:[{w:0,tm:`10:07`,t:`직업 습관이 여기서 발목을 잡네요 다시 5만 번대임`},{w:32,tm:`10:08`,t:WORD2(`잠시 키보드에서 손 떼시는 게 좋겠어요.`)}]}],reward:{note:18,mood:3}},{id:`sea-party-1`,kind:`grp`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:27,cast:[27,3,4],room:`송년회 준비위원회`,roomSub:`참여 10명 · 12월 한정`,preview:`안마기 아니면 대용량 아몬드 상자입니다.`,open:[{w:27,tm:`16:15`,t:`올해 송년회 1등 경품 도착했습니다. 절대 비밀이라 박스만 창고에 넣어 뒀어요`},{w:3,tm:`16:15`,t:`박스 크기가 가로 60에 무게 4킬로그램입니다. 안마기 아니면 대용량 아몬드 상자입니다.`},{w:4,tm:`16:16`,typing:[4,27],t:`아몬드 상자면 제가 현장에서 바로 180도로 튀겨 드릴 수 있습니다`}],choices:[{label:`비밀이라면서 벌써 다 들킨 분위기인데요`,tone:`mint`,my:`가로 60에 4킬로면 이미 후보가 두 개로 좁혀졌는데요.`,after:[{w:27,tm:`16:16`,t:`아닙니다 박스 안에 완충재가 절반이라 무게에 속으신 겁니다`},{w:3,tm:`16:17`,t:`그래도 아몬드 한 봉지는 참가상으로 꼭 넣어 두었습니다.`}]},{label:`꽝만 없으면 저는 뭐든 기대됩니다`,tone:`yellow`,my:`경품담당님 행사니까 꽝은 없을 테고 기대되네요.`,after:[{w:27,tm:`16:17`,t:`당연하죠 제 사전에 꽝은 없습니다 모두 두 손 무겁게 가실 거예요`},{w:4,tm:`16:17`,t:`저는 경품보다 송년회 고기 굽는 타이밍을 책임지겠습니다`}]}],reward:{note:18,mood:3}},{id:`sea-party-2`,kind:`dm`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:16,room:`큐사인 조감독`,roomSub:`방송국 · 12월 송년회`,preview:`건배사 리허설을 혼자 해 봤습니다.`,open:[{w:16,tm:`17:08`,t:`{call}, 어제 송년회 건배사 리허설을 혼자 해 봤습니다.`},{w:16,tm:`17:08`,t:`짧게 끝내려다 습관처럼 셋, 둘 (손가락) 세는 바람에 말 한마디 못 하고 잔만 들었네요.`},{w:16,tm:`17:09`,t:`오히려 다들 짧아서 제일 좋다고 박수 쳐 줄 것 같습니다.`}],choices:[{label:`말 없이 잔만 부딪히는 건배사, 최고인데요`,tone:`mint`,my:`송년회에서 제일 인기 많은 건배사가 제일 짧은 건배사죠.`,after:[{w:16,tm:`17:09`,t:`오 진짜로요. 그럼 올해는 "셋, 둘, 짠" 세 글자로 가겠습니다.`},{w:16,tm:`17:10`,t:`한줄카피 고문님도 합격 주실 길이네요.`}]},{label:`저도 차례 오면 그 방식 써먹어도 될까요`,tone:`yellow`,my:`제 차례 돌아오면 저도 손가락 카운트로 넘어가도 될까요.`,after:[{w:16,tm:`17:10`,t:`손가락 각도만 45도로 맞춰 주시면 완벽합니다.`},{w:16,tm:`17:10`,t:`당일 테이블 건너편에서 제가 몰래 큐사인 보내 드리겠습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-party-3`,kind:`dm`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:7,room:`찰칵먼저 홍보담당`,roomSub:`프랜차이즈 · 12월 송년회`,preview:`단체 사진 14장 고르는 중`,open:[{w:7,tm:`21:14`,t:`{call} 송년회 단체 사진 14장 찍은 거 지금 고르는 중`},{w:7,tm:`21:14`,t:`18명이 한 번에 눈 다 뜬 컷이 단 한 장도 없음`},{w:7,tm:`21:15`,t:`첫 장엔 윤선임님, 둘째 장엔 총무님, 마지막 장엔 타이머 누른 제가 감았음`}],choices:[{label:`다들 웃고 있으면 눈 살짝 감아도 추억이죠`,tone:`mint`,my:`다들 진짜 웃고 있으면 그게 제일 잘 나온 사진이에요.`,after:[{w:7,tm:`21:15`,t:`맞음 오히려 마지막 장이 웃음소리 들리는 느낌이라 그걸로 확정각`},{w:7,tm:`21:16`,t:`인화해서 탕비실 게시판에 딱 붙여 둘게요`}]},{label:`14장 중에 제일 환하게 웃은 컷으로 올려 주세요`,tone:`yellow`,my:`눈 감은 건 아무도 신경 안 써요. 제일 환한 컷으로 가죠.`,after:[{w:7,tm:`21:16`,t:`7번 컷이 조명까지 완벽해서 딱 좋음`},{w:7,tm:`21:16`,t:`잠시 뒤에 단톡방에 원본 올려 드릴게요 {call}`}]}],reward:{note:14,bond:1}},{id:`sea-leave-1`,kind:`dm`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:31,room:`시차적응 해외담당`,roomSub:`본사 사업 · 12월 연차 소진`,preview:`오전 7시 40분에 눈이 번쩍 떠졌네요.`,open:[{w:31,tm:`08:12`,t:`{call}, 남은 연차 쓰려고 오늘 야심 차게 휴가를 냈습니다.`},{w:31,tm:`08:12`,t:`그런데 몸이 출근 시간 시차에 적응해서 오전 7시 40분에 눈이 번쩍 떠졌네요.`},{w:31,tm:`08:13`,t:`침대 위에서 지하철 도착 시간표만 5분 쳐다보다 다시 이불 덮었습니다.`}],choices:[{label:`평일 아침에 다시 이불 덮는 순간이 제일 행복하죠`,tone:`mint`,my:`출근 안 해도 된다는 걸 깨닫고 돌아눕는 맛이 최고죠.`,after:[{w:31,tm:`08:13`,t:`맞습니다. 알람 끄고 이불 속으로 들어가는 맛이 휴가의 8할이더군요.`},{w:31,tm:`08:14`,t:`이제 느긋하게 브런치 먹으러 나가 보겠습니다 {call}.`}]},{label:`휴가 날엔 시계부터 멀리 치워 두셔야 해요`,tone:`yellow`,my:`평일 휴가엔 휴대폰 알람부터 싹 끄고 주무셔야 해요.`,after:[{w:31,tm:`08:14`,t:`지금 바로 탁상시계를 서랍 안에 넣었습니다.`},{w:31,tm:`08:14`,t:`{call}도 남은 연차 꼭 푹 쉬시면서 쓰십시오.`}]}],reward:{note:14,bond:1}},{id:`sea-leave-2`,kind:`grp`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:20,cast:[20,12,35],room:`12월 마지막 주 출근조`,roomSub:`참여 4명 · 12월 한정`,preview:`초코파이 상자가 42센티미터 높이로 그대로 쌓여 있습니다.`,open:[{w:20,tm:`14:40`,t:`오늘 층 전체에 사람 네 명뿐이라 사무실이 축구장처럼 넓네요`},{w:12,tm:`14:40`,t:`방금 탕비실 재 보니까 초코파이 상자가 42센티미터 높이로 그대로 쌓여 있습니다.`},{w:35,tm:`14:41`,typing:[35,20],t:`[참고] 평소엔 40분 만에 동나던 과자가 오늘은 3시간째 제자리에 있습니다.`}],choices:[{label:`연말 출근조만의 소소한 특권이네요`,tone:`mint`,my:`조용한 사무실에 과자까지 넉넉하니 은근히 괜찮네요.`,after:[{w:20,tm:`14:41`,t:`커피 머신도 줄 안 서고 1초 만에 뽑았습니다`},{w:12,tm:`14:42`,t:`오늘 점심엔 우리끼리 제일 넓은 창가 자리 앉으시죠.`}]},{label:`초코파이 두 개는 제 몫으로 챙겨 주세요`,tone:`yellow`,my:`잠시 외근 중인데 초코파이 두 개만 미리 확보해 주세요.`,after:[{w:35,tm:`14:42`,t:`책상 왼쪽 모서리에 메모 붙여서 올려 두었습니다.`},{w:20,tm:`14:42`,t:`무너지지 않게 각 맞춰 쌓아 뒀습니다 {call}`}]}],reward:{note:18,mood:3}},{id:`sea-leave-3`,kind:`dm`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:32,room:`로봇조수 자동화담당`,roomSub:`본사 개발 · 12월 연차 소진`,preview:`저 대신 로봇이 제일 부지런하게 인사하고 다녔습니다.`,open:[{w:32,tm:`15:30`,t:`{call}, 연차 쓰기 전에 부재중 자동 답장을 완벽하게 걸어 두고 쉬었습니다.`},{w:32,tm:`15:30`,t:`그런데 아까 보니 마트 전단지랑 뉴스레터에도 0.2초 만에 정중히 회신을 보냈더군요.`},{w:32,tm:`15:31`,t:`저 대신 로봇이 제일 부지런하게 인사하고 다녔습니다.`}],choices:[{label:`마트 전단지도 예의 바르게 챙겨 줬네요`,tone:`mint`,my:`광고 메일함까지 예절 바르게 관리해 주는 로봇이네요.`,after:[{w:32,tm:`15:31`,t:`심지어 회신 불가 주소에도 꼬박꼬박 답장을 넣었습니다.`},{w:32,tm:`15:32`,t:`내일 출근하면 필터 한 줄만 추가해 두겠습니다.`}]},{label:`그래도 급한 연락은 안 놓쳤으니 절반은 성공이네요`,tone:`yellow`,my:`중요한 메일에 답장만 잘 갔으면 임무 완수죠.`,after:[{w:32,tm:`15:32`,t:`맞습니다. 정작 중요한 연락은 딱 한 통이었고 깔끔하게 안내됐습니다.`},{w:32,tm:`15:32`,t:`남은 하루는 자동화 끄고 조용히 쉬겠습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-new-1`,kind:`dm`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:9,room:`하루2만보 수간호사`,roomSub:`병원 · 12월 새해 목표`,preview:`새해 목표로 매일 만 보 걷기를 적어 두었습니다.`,open:[{w:9,tm:`16:50`,t:`{call}, 새해 목표로 매일 만 보 걷기를 적어 두었습니다.`},{w:9,tm:`16:50`,t:`그런데 방금 기록을 보니 이번 달 평균이 이미 1만 8천 보더군요.`},{w:9,tm:`16:51`,t:`사무실이랑 탕비실, 회의실만 왕복해도 목표를 미리 달성해 버렸습니다.`}],choices:[{label:`이미 목표 초과 달성이라니 제일 부러운 고민이네요`,tone:`mint`,my:`시작하기도 전에 달성한 새해 목표는 처음 보네요.`,after:[{w:9,tm:`16:51`,t:`그래서 목표를 "뛰지 않고 천천히 걷기"로 바꿨습니다.`},{w:9,tm:`16:52`,t:`물 한 잔 마시러 갈 때가 제일 좋은 산책입니다.`}]},{label:`그럼 새해엔 편한 운동화부터 장만하시죠`,tone:`yellow`,my:`매일 2만 보 가까이 걸으시니 신발이 제일 중요하겠어요.`,after:[{w:9,tm:`16:52`,t:`벌써 바닥 푹신한 걸로 한 켤레 주문해 두었습니다.`},{w:9,tm:`16:52`,t:`{call}도 가끔 자리에서 일어나 기지개 한번 켜십시오.`}]}],reward:{note:14,bond:1}},{id:`sea-new-2`,kind:`dm`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:24,room:`한줄카피 고문님`,roomSub:`본사 마케팅 · 12월 새해 목표`,preview:`사진을 보냈습니다`,open:[{w:24,tm:`13:18`,photo:`diary12`,cap:`새해_다이어리_1페이지`},{w:24,tm:`13:18`,t:`새해 다이어리 샀어요.`},{w:24,tm:`13:19`,t:`첫 장에 다섯 글자 적었습니다.`},{w:24,tm:`13:19`,t:`끝.`}],choices:[{label:`다섯 글자가 제일 오래 지킬 수 있는 목표네요`,tone:`mint`,my:`길게 쓰는 것보다 딱 다섯 글자가 제일 잘 지켜지죠.`,after:[{w:24,tm:`13:20`,t:`길면 1월 3일에 잊어버려요.`},{w:24,tm:`13:20`,t:`{call}도 한 줄만 적으세요.`}]},{label:`혹시 두 번째 장은 벌써 백지인가요`,tone:`yellow`,my:`그럼 두 번째 장부터는 일단 비워 두신 건가요.`,after:[{w:24,tm:`13:20`,t:`여백의 미.`},{w:24,tm:`13:21`,t:`1월 2일에 채울 겁니다.`}]}],reward:{note:14,bond:1}},{id:`sea-new-3`,kind:`grp`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:1,cast:[1,2,22],room:`새해 한 줄 다짐방`,roomSub:`참여 15명 · 12월 한정`,preview:`작업 10분마다 저장 버튼 누르기`,open:[{w:1,tm:`17:32`,t:`올해 새해 목표: 작업 10분마다 저장 버튼 누르기 (진짜 함)`},{w:2,tm:`17:32`,t:`저는 "이거 간단한 건데요" 하루에 딱 한 번만 쓰기 도전합니다`},{w:22,tm:`17:33`,typing:[22,1,2],t:`저는 새해 첫날 아침에 휴게소 우동 국물 안 남기기입니다`}],choices:[{label:`하책임님 목표가 제일 난이도 높아 보이는데요`,tone:`mint`,my:`하루 한 번 제한이면 오전 10시에 이미 소진되실 것 같은데요.`,after:[{w:2,tm:`17:33`,t:`방금도 쓸 뻔한 걸 참고 "조금 손이 가는 건데요"로 고쳤습니다`},{w:1,tm:`17:34`,t:`오 벌써 하루 성공 각이네요 (저도 방금 저장함)`}]},{label:`세 분 목표 다 현실적이라 꼭 이뤄질 것 같아요`,tone:`yellow`,my:`거창한 계획보다 이런 다짐이 훨씬 오래가더라고요.`,after:[{w:22,tm:`17:34`,t:`거창한 것보다 따뜻한 우동 한 그릇이 제일 확실하더라고요`},{w:1,tm:`17:34`,t:`다들 1월 말에 중간 점검 한 번 하시죠`}]}],reward:{note:18,mood:3}}]};
};
// p-talk.js
window.__D23.rest[68]=()=>{
;(()=>{const e=window.TALKD;if(!e)return console.error(`talk-data.js가 없어요. p-talk-patch.py를 다시 돌려 주세요`);const t=`prime/art/`;const n=`prime/r6-art/`;const r=new URLSearchParams(location.search);const i=()=>typeof SAVE!==`undefined`&&SAVE?.now?SAVE.now():Date.now();const a=e=>new Promise(t=>setTimeout(t,e));const o=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.body.classList.contains(`still`)||r.has(`still`);const s=(e,t=`tap`)=>{try{SND.fx(e)}catch{try{SND.fx(t)}catch{}}};const c=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const l=e=>{const t=String(e||``).trim().slice(-1),n=t.charCodeAt(0);return n>=44032&&n<=55203?(n-44032)%28:`178`.includes(t)?8:`036`.includes(t)?1:0};const u=(e,t,n)=>{const r=l(e);return e+((t===`으로`?r&&r!==8:r)?t:n)};const d=()=>typeof S!==`undefined`?S:window.S;const f=()=>Math.max(0,Math.min(7,d()?.r??0));const p=()=>{const t=parseInt(r.get(`sd`)||``,10);if(Number.isFinite(t)&&t>0)return t;const n=d();if(n?.serverDay)return n.serverDay;if(r.has(`ptalk`))return 7;const a=window.OPEN?.day?.();if(Number.isFinite(a)&&a>0)return a;const o=n?.tm?.born||i();return Math.max(1,Math.floor((i()-o)/e.daily.dayMs)+1)};const m=t=>{if(r.has(`ptalk`)||window.TRYALL?.on)return true;const n=e.open[t];if(!n)return true;return p()>=n.serverDay&&f()>=n.selfRank};const h=t=>{const n=e.open[t];if(!n)return``;const r=p(),i=f();const a=[];if(r<n.serverDay)a.push((e=>e===1?`내일 열려요`:`${[``,``,`이틀`,`사흘`,`나흘`][e]||`${e}일`} 뒤에 열려요`)(n.serverDay-r));if(i<n.selfRank)a.push(`${e.rankName[n.selfRank]}부터 열려요`);return a.join(` · `)};const g=()=>({day:-1,todayCount:0,day1Done:0,inbox:[],done:{},promos:{}});function _(){const e=d();const t=e&&(e.tm||e)||(window.__ptalkMem||={});if(!t.ptalk||!Array.isArray(t.ptalk.inbox))t.ptalk=g();return t.ptalk}const v={"사내 스타트업":[`IT`,2],"프랜차이즈":[`외식`,4],"병원":[`병원`,3],"건설 현장":[`건설`,1],"방송국":[`방송`,5],"물류센터":[`물류`,0],"본사 마케팅":[`마케팅`,4],"본사 사업":[`사업`,2],"본사 개발":[`개발`,6],"본사 재무":[`재무`,7]};const y=Object.fromEntries(e.scripts.map(e=>[e.id,e]));const b=t=>{if(typeof t===`number`){const e=typeof TMD!==`undefined`&&TMD?.members?.[t]||null;if(e){const[n,r]=v[e.placeName]||[`팀원`,3];return{id:t,name:e.name,short:e.name.split(` `).pop(),job:e.job,dept:n,rk:r,look:e.look}}return{id:t,name:`팀원 ${t}`,short:`팀원${t}`,job:`우리 팀`,dept:`우리팀`,rk:2}}const n=e.extra[t];if(n){const e=t===`guard`?`1층`:t===`mentor`?`사수`:`매점`;return{id:t,name:n.name,short:n.name,job:n.job,dept:e,rk:n.rk,look:n.look}}return{id:t,name:`동료`,short:`동료`,job:``,dept:`동료`,rk:1}};const x=(t,n)=>{const r=n?.rank??f();const i=n?.prevRank??Math.max(0,r-1);const a=e.callOf[r]||`본부장님`;const o=e.callOf[i]||`팀장님`;const s=e.rankName[i]||`팀장`;const c=e.rankName[r]||`본부장`;const l={call:a,prev:o,prevRank:s,rank:c};return String(t||``).replace(/\{(\w+)(?::([^/}]+)\/([^}]+))?\}/g,(e,t,n,r)=>{if(!(t in l))return e;return n?u(l[t],n,r):l[t]})};const ee={px1:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fbf7ef"/>
      <path d="M0 24H220M0 52H220M0 80H220M44 0V106M88 0V106M132 0V106M176 0V106" stroke="#eedbb5" stroke-width="1"/>
      <rect x="47" y="30" width="124" height="44" rx="10" fill="#ff9d2b" stroke="#342520" stroke-width="3"/>
      <rect x="47" y="66" width="124" height="8" rx="4" fill="#d96d10"/>
      <text x="109" y="57" text-anchor="middle" font-family="LB,sans-serif" font-size="16" font-weight="700" fill="#342520">뽑기</text>
      <path d="M44 12V94" stroke="#f2574c" stroke-width="2.5" stroke-dasharray="5 3"/>
      <rect x="10" y="10" width="66" height="20" rx="5" fill="#ffd94d" stroke="#342520" stroke-width="2"/>
      <text x="43" y="24" text-anchor="middle" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">1px 어긋남</text>
    </svg>`,rain:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#bfe5f3"/>
      <rect x="14" y="10" width="118" height="86" rx="6" fill="#f6ecd7" stroke="#342520" stroke-width="3"/>
      <path d="M73 10V96M14 53H132" stroke="#342520" stroke-width="3"/>
      <path d="M32 22L24 38M56 26L48 44M92 20L84 38M114 28L106 46M40 62L32 82M98 64L90 84" stroke="#855f51" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="146" y="34" width="60" height="62" rx="6" fill="#fff4d8" stroke="#342520" stroke-width="3"/>
      <rect x="156" y="46" width="40" height="18" rx="4" fill="#2cc0a2" stroke="#342520" stroke-width="2"/>
      <text x="176" y="59" text-anchor="middle" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">175도</text>
      <circle cx="176" cy="79" r="7" fill="#f2574c" stroke="#342520" stroke-width="2"/>
    </svg>`,cat:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fbf7ef"/>
      <rect x="0" y="68" width="220" height="38" fill="#f6ecd7"/>
      <path d="M0 68H220" stroke="#342520" stroke-width="3"/>
      <ellipse cx="112" cy="76" rx="48" ry="20" fill="#ffc35a" stroke="#342520" stroke-width="3"/>
      <circle cx="76" cy="58" r="19" fill="#ffc35a" stroke="#342520" stroke-width="3"/>
      <path d="M62 45L60 28L74 40ZM82 40L94 28L92 46Z" fill="#ffc35a" stroke="#342520" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 60V69M114 58V67M128 60V69" stroke="#d96d10" stroke-width="3" stroke-linecap="round"/>
      <circle cx="70" cy="57" r="2.5" fill="#342520"/><circle cx="82" cy="57" r="2.5" fill="#342520"/>
      <path d="M73 63Q76 66 79 63" fill="none" stroke="#342520" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M158 76Q178 72 174 58" fill="none" stroke="#342520" stroke-width="4" stroke-linecap="round"/>
    </svg>`,soup:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fff4d8"/>
      <circle cx="110" cy="54" r="38" fill="#62463c" stroke="#342520" stroke-width="3"/>
      <circle cx="110" cy="54" r="30" fill="#f2574c" stroke="#342520" stroke-width="2.5"/>
      <circle cx="98" cy="48" r="6" fill="#fff"/><circle cx="118" cy="58" r="7" fill="#fff"/>
      <rect x="104" y="42" width="10" height="5" rx="2" fill="#2cc0a2" stroke="#342520" stroke-width="1.5"/>
      <rect x="92" y="60" width="11" height="5" rx="2" fill="#2cc0a2" stroke="#342520" stroke-width="1.5"/>
      <path d="M160 24L172 86" stroke="#342520" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="160" cy="24" rx="9" ry="12" fill="#fbf7ef" stroke="#342520" stroke-width="2.5"/>
      <path d="M16 14H36M16 14V34M204 14H184M204 14V34M16 92H36M16 92V72M204 92H184M204 92V72" stroke="#342520" stroke-width="2.5"/>
    </svg>`,receipt:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#f6ecd7"/>
      <path d="M52 8H168V98L158 92L148 98L138 92L128 98L118 92L108 98L98 92L88 98L78 92L68 98L52 92Z" fill="#fff" stroke="#342520" stroke-width="3" stroke-linejoin="round"/>
      <text x="110" y="27" text-anchor="middle" font-family="LB,sans-serif" font-size="12" font-weight="700" fill="#342520">사내 1층 편의점</text>
      <path d="M64 34H156" stroke="#cbbfb7" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="64" y="52" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">아이스 아메리카노</text>
      <text x="156" y="52" text-anchor="end" font-family="LB,sans-serif" font-size="12" font-weight="700" fill="#b92f2c">x2</text>
      <text x="64" y="72" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#796557">시각 15:12</text>
      <circle cx="148" cy="48" r="14" fill="none" stroke="#f2574c" stroke-width="3"/>
    </svg>`,plate4:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fff4d8"/>
      <rect x="0" y="78" width="220" height="28" fill="#f0d7a2"/>
      <path d="M0 78H220" stroke="#342520" stroke-width="3"/>
      <path d="M28 78L42 26H178L192 78Z" fill="#62463c" stroke="#342520" stroke-width="3" stroke-linejoin="round"/>
      <path d="M44 34H176L184 70H36Z" fill="#ffd94d" stroke="#342520" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="110" y="59" text-anchor="middle" font-family="LT,LB,sans-serif" font-size="22" fill="#342520">본 부 장</text>
      <path d="M24 22L32 22M28 18L28 26M190 18L198 18M194 14L194 22" stroke="#f2574c" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,stamp2:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fff4d8"/>
      <rect x="0" y="76" width="220" height="30" fill="#f6ecd7"/>
      <path d="M0 76H220" stroke="#342520" stroke-width="3"/>
      <rect x="26" y="48" width="76" height="30" rx="8" fill="#f2574c" stroke="#342520" stroke-width="3"/>
      <rect x="34" y="54" width="60" height="16" rx="4" fill="#b92f2c"/>
      <path d="M138 22H166L172 44H132Z" fill="#ff9d2b" stroke="#342520" stroke-width="3" stroke-linejoin="round"/>
      <rect x="122" y="44" width="60" height="34" rx="6" fill="#62463c" stroke="#342520" stroke-width="3"/>
      <circle cx="152" cy="61" r="11" fill="#ffd94d" stroke="#342520" stroke-width="2"/>
      <text x="152" y="65" text-anchor="middle" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">대리</text>
    </svg>`,card5:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fbf7ef"/>
      <rect x="34" y="14" width="152" height="78" rx="10" fill="#62463c" stroke="#342520" stroke-width="3"/>
      <rect x="48" y="34" width="28" height="20" rx="4" fill="#ffd94d" stroke="#342520" stroke-width="2"/>
      <path d="M48 68H124M48 78H96" stroke="#74e0c8" stroke-width="3" stroke-linecap="round"/>
      <rect x="132" y="60" width="42" height="20" rx="5" fill="#ff9d2b" stroke="#342520" stroke-width="2"/>
      <text x="153" y="74" text-anchor="middle" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">사장</text>
    </svg>`,chair6:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#bfe5f3"/>
      <rect x="0" y="82" width="220" height="24" fill="#f6ecd7"/>
      <path d="M0 82H220" stroke="#342520" stroke-width="3"/>
      <rect x="74" y="12" width="72" height="52" rx="16" fill="#ff9d2b" stroke="#342520" stroke-width="3"/>
      <rect x="86" y="22" width="48" height="14" rx="7" fill="#ffd94d" stroke="#342520" stroke-width="2"/>
      <rect x="64" y="56" width="92" height="18" rx="8" fill="#d96d10" stroke="#342520" stroke-width="3"/>
      <path d="M110 74V90M88 90H132" stroke="#342520" stroke-width="4" stroke-linecap="round"/>
      <circle cx="88" cy="92" r="5" fill="#62463c" stroke="#342520" stroke-width="2"/>
      <circle cx="132" cy="92" r="5" fill="#62463c" stroke="#342520" stroke-width="2"/>
    </svg>`,vending7:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#fff4d8"/>
      <rect x="0" y="78" width="220" height="28" fill="#f6ecd7"/>
      <path d="M0 78H220" stroke="#342520" stroke-width="3"/>
      <path d="M78 26H142L134 80H86Z" fill="#fff" stroke="#342520" stroke-width="3" stroke-linejoin="round"/>
      <rect x="80" y="42" width="60" height="24" rx="4" fill="#ffd94d" stroke="#342520" stroke-width="2.5"/>
      <text x="110" y="58" text-anchor="middle" font-family="LB,sans-serif" font-size="13" font-weight="700" fill="#342520">회장님</text>
      <path d="M96 18Q100 10 96 6M110 18Q114 10 110 6M124 18Q128 10 124 6" fill="none" stroke="#796557" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,diary12:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
      <rect width="220" height="106" fill="#f6ecd7"/>
      <rect x="26" y="12" width="168" height="82" rx="8" fill="#fff" stroke="#342520" stroke-width="3"/>
      <path d="M110 12V94" stroke="#342520" stroke-width="2.5"/>
      <rect x="38" y="22" width="60" height="16" rx="4" fill="#2cc0a2" stroke="#342520" stroke-width="2"/>
      <text x="68" y="34" text-anchor="middle" font-family="LB,sans-serif" font-size="11" font-weight="700" fill="#342520">새해 1장</text>
      <text x="68" y="64" text-anchor="middle" font-family="LB,sans-serif" font-size="14" font-weight="700" fill="#342520">올해 푹 쉬기</text>
      <path d="M124 34H178M124 50H178M124 66H178" stroke="#eedbb5" stroke-width="2" stroke-linecap="round"/>
    </svg>`};function C(e,t,n=18){if((t===`me`||t===0)&&window.FACE&&e?.isConnected){const t=e.getContext(`2d`),n=e.width/2,r=e.height/2;t.setTransform(2,0,0,2,0,0);t.clearRect(0,0,n,r);if(FACE.drawCrop(t,n,r))return}if(!e||!e.isConnected)return;const r=e.getContext(`2d`);const i=e.width/2,a=e.height/2;r.setTransform(2,0,0,2,0,0);r.clearRect(0,0,i,a);let o=false;try{if(typeof t===`number`&&typeof TEAMS!==`undefined`&&TEAMS?.person&&typeof TMD!==`undefined`&&TMD?.members?.[t]){o=!!TEAMS.person(r,t,{x:i/2,y:a*1.46,H:a*1.5})}else if(typeof DOLL!==`undefined`&&typeof RIG!==`undefined`){const e=b(t);const n=e.look||{head:`heads-1/1`,body:`suit`,tint:``};const s=RIG.head[n.head],c=RIG.body[n.body];if(s&&c){o=!!DOLL.draw(r,{head:n.head,body:n.body,wp:`wd-none`,p:DOLL.IDLE||[0,30,-24,0,0,0,1,8,0],breath:0,x:i/2,y:a*1.38,H:a*1.42});if(o&&n.cap){r.fillStyle=`#7d594c`;r.strokeStyle=`#342520`;r.lineWidth=1.8;r.beginPath();r.moveTo(i*.2,a*.22);r.quadraticCurveTo(i*.5,a*.02,i*.8,a*.22);r.closePath();r.fill();r.stroke();r.fillStyle=`#342520`;r.fillRect(i*.16,a*.21,i*.68,a*.07);r.fillStyle=`#ffd94d`;r.beginPath();r.arc(i*.5,a*.14,2.5,0,Math.PI*2);r.fill()}}}}catch{}if(!o){const o=[`#74e0c8`,`#ffc35a`,`#bfe5f3`,`#ff9184`,`#fff4d8`];const s=typeof t===`number`?t%o.length:String(t).length%o.length;r.fillStyle=o[s];r.strokeStyle=`#342520`;r.lineWidth=2;r.beginPath();r.arc(i/2,a*.48,i*.34,0,Math.PI*2);r.fill();r.stroke();r.fillStyle=`#342520`;r.beginPath();r.arc(i*.4,a*.46,2.2,0,Math.PI*2);r.arc(i*.6,a*.46,2.2,0,Math.PI*2);r.fill();r.beginPath();r.moveTo(i*.43,a*.58);r.lineTo(i*.57,a*.58);r.stroke();if(n>0&&e.isConnected)setTimeout(()=>C(e,t,n-1),160)}}const w=e=>e.querySelectorAll(`canvas[data-tkw]`).forEach(e=>{const t=e.dataset.tkw;C(e,/^\d+$/.test(t)?+t:t)});const T=(e,t=false,n=false)=>`<span class="tk-ava${t?` tk-ava-sm`:``}"><canvas data-tkw="${c(e)}" width="${t?48:76}" height="${t?48:76}"></canvas>${n?`<i class="tk-live"></i>`:``}</span>`;function E(e,t={}){const n=_();const r=y[e];if(!r)return null;const a=n.inbox.find(t=>t.id===e);if(a)return a;const o={id:e,at:i(),read:0,choice:-1,claimed:0,prevRank:t.prevRank??Math.max(0,(r.rank??f())-1),rank:t.rank??r.rank??f()};n.inbox.unshift(o);if(n.inbox.length>28)n.inbox.length=28;F();return o}function D(t=0){const n=_();const a=p();let o=0;if(!n.day1Done&&(f()>=1||r.has(`ptalk`))){const t=e.scripts.filter(e=>e.kind===`start`);for(let e=t.length-1;e>=0;e--){if(!n.inbox.some(n=>n.id===t[e].id)){E(t[e].id);o++}}n.day1Done=1}if(!t&&n.day===a)return o;if(n.day!==a){n.day=a;n.todayCount=0}let s=t||+(a%2||a>24);const c=e.scripts.filter(e=>{if(e.kind===`promo`||e.kind===`start`)return false;if(!m(e.kind))return false;if(n.inbox.some(t=>t.id===e.id))return false;return true});const l=e=>typeof e===`number`&&typeof TEAMS!==`undefined`&&TEAMS?.met?.(e);const u=new Date(i()+324e5),d=u.getUTCMonth(),h=e=>d===11||d===0&&e.seasonTag===`새해`&&u.getUTCDate()<=15;const g=c.filter(e=>e.season&&h(e));if(!t&&g.length)s=1;const v=c.filter(e=>!e.season).sort((e,t)=>(l(t.who)?1:0)-(l(e.who)?1:0));const y=[];if(g.length)y.push(g.shift());while(v.length||g.length){if(v.length)y.push(v.shift());if(g.length)y.push(g.shift())}while(n.todayCount<s&&y.length){const e=y.shift();E(e.id);n.todayCount++;o++}return o}function O(t,n){const r=_();const i=e.scripts.find(e=>e.kind===`promo`&&e.rank===t);if(!i)return null;r.promos[t]=1;const a=E(i.id,{rank:t,prevRank:n??Math.max(0,t-1)});A(a,i);return a}let k=0;function A(t,n,r=90){clearTimeout(k);document.querySelectorAll(`.tk-banner`).forEach(e=>e.remove());const i=()=>t&&!t.read&&_().inbox.includes(t);if(!i())return;const a=()=>document.hidden||document.querySelector(`.full, dialog[open], .sb22-toast, .p22-banner:not(.f22c-bn-inline), .tl22-open-note, .r1-toast, .rl22-toast`);const o=()=>{if(r>0)k=setTimeout(()=>A(t,n,r-1),700)};if(a()){o();return}const c=document.createElement(`button`);c.type=`button`;c.className=`tk-banner`;c.setAttribute(`aria-label`,`${n.room} 새 톡 열기`);c.innerHTML=`<img src="prime/art/talk.svg" alt=""><b>${e.rankName[n.rank]||``} 승진 축하 톡</b><span>열기</span>`;c.addEventListener(`home:defer`,()=>{if(c.isConnected){c.remove();o()}},{once:true});c.onclick=()=>{if(!c.isConnected)return;c.remove();if(!i())return;if(a()){o();return}s(`open`);$(n.id)};document.body.append(c);setTimeout(()=>{if(!c.isConnected)return;c.remove();if(i()&&a())o()},6500)}const j=()=>_().inbox.filter(e=>!e.read).length;function te(t,n){if(t.claimed)return null;t.claimed=1;_().done[n.id]=1;const r=(e=>window.FIX10?.talk?FIX10.talk(e):e)(n.reward||e.reward[n.kind]||{note:12});const i=[];if(r.book)i.push(FIX10.book(r.book));const a=d();if(a?.tm){if(r.note){a.tm.note=(a.tm.note||0)+r.note;i.push(FIXW(`업무 노트 +${r.note}`))}if(r.bond&&typeof n.who===`number`){a.tm.talk||={};a.tm.talk[n.who]=(a.tm.talk[n.who]||0)+r.bond;i.push(FIXW(`친밀도 +${r.bond}`))}if(r.mood){const e=typeof TMD!==`undefined`&&TMD?.mood?.max||100;a.tm.mood=Math.min(e,(a.tm.mood||60)+r.mood);i.push(`팀 분위기 +${r.mood}`)}try{if(typeof TEAMS!==`undefined`)TEAMS.calc?.();if(typeof ui===`function`)ui()}catch{}}else{if(r.note)i.push(FIXW(`업무 노트 +${r.note}`));if(r.bond)i.push(FIXW(`친밀도 +${r.bond}`));if(r.mood)i.push(`팀 분위기 +${r.mood}`)}try{if(typeof SAVE!==`undefined`)SAVE.mark?.()}catch{}F();return i.join(` · `)}const M=`<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="#342520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M5 6H25Q28 6 28 9V20Q28 23 25 23H14L7 28V23H5Q2 23 2 20V9Q2 6 5 6Z" fill="#fff4d8"/><path d="M8.5 13H21.5M8.5 17.5H17" stroke="#138370" stroke-width="2.6"/></g></svg>`;let N=null;function P(){const e=document.getElementById(`news`);if(!e||e.querySelector(`.tk-bar-btn`))return;const t=document.createElement(`button`);t.type=`button`;t.className=`tk-bar-btn`;t.dataset.tkbar=`1`;t.setAttribute(`aria-label`,SOCX(`사내 톡 열기`,`회사 게시판 열기`));t.innerHTML=`${M}<u class="tk-bar-dot" hidden></u>`;t.onclick=e=>{e.stopPropagation();if(document.querySelector(`.full`)||window.S?.busy)return;s(`open`);$(`list`)};const n=e.querySelector(`[data-b=friend]`);if(n)e.insertBefore(t,n);else e.appendChild(t);N=t;F()}function F(){if(!N)return;N.hidden=window.OFFICE_PREVIEW!==true&&f()===0&&!r.has(`ptalk`);const e=N.querySelector(`.tk-bar-dot`);if(e)e.hidden=j()===0}let I=null,L=0,R=0;const z=()=>{L=performance.now()+320};const B=()=>performance.now()<L;function V(){R++;if(!I)return;I.remove();I=null;z();F();if(X)X.refresh();try{window.ui?.()}catch{}if(window.S?.auto&&!S.busy&&!document.querySelector(`.full`))setTimeout(()=>window.tap?.(),300)}function ne(){if(I&&I.isConnected)return I;const e=document.body.offsetHeight||window.innerHeight;const t=e<=720?`tk-sm`:e>=880?`tk-lg`:``;const n=document.createElement(`div`);n.className=`full pr tk ${t}`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-modal`,`true`);n.setAttribute(`aria-label`,SOCX(`사내 톡`,`회사 게시판`));document.body.append(n);I=n;z();return n}let H=`new`;const U=[[`new`,`온 톡`],[`dm`,`팀원`],[`grp`,`단톡방`],[`promo`,`승진 축하`]];const W=e=>({id:e.id,at:i(),read:0,choice:-1,claimed:0,prevRank:Math.max(0,(e.rank??f())-1),rank:e.rank??f()});function G(t){const n=_();const r=n.inbox.map(e=>({entry:e,sc:y[e.id]})).filter(e=>e.sc&&(t===`new`||e.sc.kind===t));if(window.OFFICE_PREVIEW===true){const n=new Set(r.map(e=>e.sc.id));const i=e.scripts.filter(e=>(t===`new`||e.kind===t)&&!n.has(e.id));return[...r,...i.map(e=>({entry:{...W(e),read:1,demo:true},sc:e}))]}if(t!==`promo`)return r;const i=new Set(r.map(e=>e.sc.id));const a=e.scripts.filter(e=>e.kind===`promo`&&!i.has(e.id)).sort((e,t)=>e.rank-t.rank).map(e=>({entry:W(e),sc:e,lock:e.rank>f()||!m(`promo`)}));return[...r,...a]}const K=()=>_().inbox.find(e=>!e.read&&y[e.id]);function re({entry:n,sc:r,lock:i}){const a=b(r.who);const o=r.kind===`promo`;const s=o?e.rankName[r.rank]:r.seasonTag?r.seasonTag:r.kind===`grp`?`단톡`:a.dept;const l=o?r.rank:r.seasonTag?4:a.rk;const d=`<i class="tk-rk tk-r${l}">${c(s)}</i>`;if(i){return`<div class="tk-strip tk-done tk-row-btn tk-row-lock">
        <img class="tk-row-lk" src="${t}i-lock.svg" alt="">
        <div class="tk-row-mid"><div class="tk-row-top">${d}<b>${c(r.room)}</b></div>
        <span class="tk-row-pre">${c(u(e.rankName[r.rank],`이`,`가`))} 되면 축하 톡이 와요</span></div>
      </div>`}const f=!n.read;const p=n.demo?`<span class="tk-ans-tag">체험</span>`:f?`<span class="tk-new-tag">새 톡</span>`:n.claimed?``:`<span class="tk-ans-tag">답장</span>`;return`
      <button type="button" class="tk-strip ${f?o?`tk-coral`:`tk-mint`:`tk-done`} tk-row-btn" data-open="${c(r.id)}">
        ${T(r.who,false,false)}
        <div class="tk-row-mid">
          <div class="tk-row-top">${d}<b>${c(r.room)}</b></div>
          <span class="tk-row-pre">${c(x(r.preview,n))}</span>
        </div>
        ${p}
      </button>`}function q(){const t=_().inbox;const n=new Map;for(const r of e.scripts){if(r.kind!==`dm`||typeof r.who!==`number`)continue;const e=t.some(e=>e.id===r.id);const i=n.get(r.who);if(!i||!i.got&&e)n.set(r.who,{sc:r,got:e})}const r=[...n.values()];const i=r.filter(e=>e.got).length;return`<div class="tk-sec-lbl"><b>말을 튼 팀원 ${i} / ${r.length}</b><span>${window.OFFICE_PREVIEW===true?`눌러서 대화 체험`:i<r.length?i?`내일 또 와요`:`곧 만나요`:`모두 만났어요`}</span></div>
      <div class="l-tray tk-crew">${r.map(({sc:e,got:t})=>window.OFFICE_PREVIEW===true||t?`<button type="button" class="tk-crew-i" data-open="${c(e.id)}" aria-label="${c(b(e.who).name)} 톡 열기">${T(e.who)}<small>${c(b(e.who).short)}</small></button>`:`<span class="tk-crew-i tk-dim">${T(e.who)}<small>아직</small></span>`).join(``)}</div>`}function J(e){const n=G(e);const r=window.OFFICE_PREVIEW!==true&&e!==`new`&&e!==`promo`&&!m(e);const i=window.OFFICE_PREVIEW!==true&&e===`new`&&!n.length&&!m(`dm`);if(r||i){return`<div class="tk-lock-box${e===`grp`?``:` tk-short`}"><img src="${t}p/mate.webp" alt="">
        <b>${e===`grp`?`단톡방은 아직이에요`:`아직 온 톡이 없어요`}</b><p>${c(h(e===`new`?`dm`:e))}</p></div>${e===`grp`?``:q()}`}if(!n.length){return`<div class="tk-lock-box${e===`grp`?``:` tk-short`}"><img src="${t}p/mate.webp" alt="">
        <b>아직 온 톡이 없어요</b><p>하루에 한두 번 팀원이 먼저 말을 걸어요</p></div>${e===`grp`?``:q()}`}return`<div class="tk-inbox-list">${n.map(re).join(``)}</div>
      ${e===`new`||e===`dm`?q():``}`}const ie=`<div class="tk-inbox-note"><img src="${n}ic-note.svg" alt=""><div><b>게임 속 팀원이 먼저 말을 걸어요</b><span>${window.OFFICE_PREVIEW===true?`받은 톡에 답장하면 선물을 받아요. 체험은 언제든 다시 해 보세요.`:`답장하면 덤을 받아요. 안 읽어도 손해 없어요`}</span></div></div>`;function Y(e){if(e)H=e;R++;const n=ne();const r=j(),i=K();n.innerHTML=`
      <div class="l-cover"></div>
      <div class="tk-stage">
        <i class="l-rays mint"></i>
        <button type="button" class="tk-x" data-x="1" data-act="close" aria-label="닫기"></button>
        <div class="l-hero tk-hero">
          <img class="who" src="${t}p/hero-c2.webp" alt="">
          <h1 class="l-plate"><b class="l-t1 l-duo tk-plate-t" data-t="${SOCX(`사내 톡`,`회사 게시판`)}">${SOCX(`사내 톡`,`회사 게시판`)}</b></h1>
        </div>
        <nav class="l-wtabs tk-tabs" aria-label="톡 분류">
          ${U.map(([e,t])=>`<button type="button" class="l-wtab${H===e?` tk-on`:``}" data-tab="${e}">${t}${e===`new`&&r?`<em class="l-dot">${Math.min(9,r)}</em>`:``}</button>`).join(``)}
        </nav>
        <section class="l-paper tk-board" aria-label="대화 목록">
          ${ie}
          <div class="tk-scroll">${J(H)}</div>
        </section>
        <div class="tk-foot">
          ${i?`<button type="button" class="l-btn big mint tk-go" data-open="${c(i.id)}">새 톡 읽기</button>`:`<p class="tk-hint">${_().inbox.length?`온 톡을 다 읽었어요`:`조금만 기다려 주세요`}</p>`}
        </div>
      </div>
    `;w(n);Q(n)}let X=null;const ae={badge:()=>j(),mount(e,t={}){X={refresh(){if(!e.isConnected){X=null;return}if(t.refresh)t.refresh()}};const n=(document.body.offsetHeight||window.innerHeight)<=720?` tk-sm`:``;e.innerHTML=`<div class="pr tk tk-embed${n}">${ie}<div class="tk-scroll">${J(`new`)}</div></div>`;w(e);Q(e)},unmount(){X=null},foot(){const e=K();return e?{label:`새 톡 읽기`,run:()=>{s(`open`);Z(e.id)}}:null}};function oe(){try{window.PSOCIAL?.registerTalkTab?.(ae)}catch{}}async function Z(r,i={}){const l=y[r];if(!l)return Y(`new`);const u=++R;const d=ne();const p=window.OFFICE_PREVIEW===true&&!_().inbox.some(e=>e.id===l.id);const m=p?W(l):E(l.id,{rank:l.rank??f(),prevRank:i.prevRank??(l.rank?Math.max(0,l.rank-1):Math.max(0,f()-1))});m.read=1;F();const h=l.kind===`promo`;const g=h?`${e.rankName[l.rank]} 승진!`:l.kind===`grp`?`부서 단톡방`:SOCX(`사내 톡`,`팀원 톡`);const v=h?`${t}p/hero-win.webp`:`${t}p/hero-c2.webp`;const C=h?`orange`:`mint`;const D=h?` orange`:``;const O=e.callOf[m.prevRank]||`대리님`;const k=e.callOf[m.rank]||`본부장님`;d.innerHTML=`
      <div class="l-cover"></div>
      <div class="tk-stage">
        <i class="l-rays ${C}"></i>
        <button type="button" class="tk-x" data-x="1" data-act="close" aria-label="닫기"></button>
        <div class="l-hero tk-hero">
          <img class="who" src="${v}" alt="">
          <h1 class="l-plate${D}"><b class="l-t1 l-duo tk-plate-t" data-t="${c(g)}">${c(g)}</b></h1>
        </div>
        <section class="l-paper tk-board tk-room" aria-label="${c(l.room)}">
          <div class="tk-room-hd">
            <button type="button" class="l-sk tk-back" data-act="back">목록</button>
            <div class="tk-room-info">
              <b>${c(l.room)}</b>
              <span>${c(l.roomSub)}</span>
            </div>
            ${l.badge?`<span class="l-tape orange tk-room-tag">${c(l.badge)}</span>`:``}
          </div>
          ${h?`
            <div class="l-note tk-promo-bar">
              <img src="${n}ic-flower.svg" alt="">
              <div class="tk-promo-txt">
                <div class="tk-promo-call">
                  <i class="tk-rk tk-r${m.prevRank}">${c(O)}</i>
                  <span class="tk-promo-arrow">→</span>
                  <i class="tk-rk tk-r${m.rank}">${c(k)}</i>
                </div>
                <span>방 호칭이 <em>${c(k)}</em>으로 바뀌었어요</span>
              </div>
            </div>
          `:``}
          <div class="tk-scroll" data-act="skip">
            <div class="tk-list"></div>
          </div>
        </section>
        <div class="tk-foot"></div>
      </div>
    `;Q(d);const A=d.querySelector(`.tk-list`);const j=d.querySelector(`.tk-scroll`);const M=d.querySelector(`.tk-foot`);let N=false;let P=null;j.onclick=()=>{N=true};const I=()=>{if(j.isConnected)j.scrollTop=j.scrollHeight};const L=()=>u===R&&d.isConnected;function z(e){const t=e.slice(0,3).map(e=>b(e).short);const n=e.length>3?` 외 ${e.length-3}명`:``;const r=`${t.join(`, `)}${n}`;const i=document.createElement(`div`);i.className=`tk-strip tk-mint tk-typing`;i.innerHTML=`
        <div class="tk-ty-stack">${e.slice(0,3).map(e=>T(e,true,false)).join(``)}</div>
        <div class="tk-ty-txt"><b>${c(r)}</b> 쓰는 중<span class="tk-ty-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
      `;return i}function V(e,t){if(e.w===`sys`){P=null;const t=document.createElement(`div`);t.className=`tk-sys`;t.textContent=x(e.t,m);A.append(t);I();return t}const n=e.w===`me`;const r=P===e.w;P=e.w;const i=n?null:b(e.w);const a=document.createElement(`div`);a.className=`tk-msg${n?` tk-me-row`:``}${r?` tk-same`:``}`;const o=e.photo&&ee[e.photo]?`
        <div class="tk-photo-card">
          ${ee[e.photo]}
          <div class="tk-photo-cap"><span>${c(e.cap||`사진`)}</span><i>사진</i></div>
        </div>
      `:``;const l=e.t?`<div class="tk-slip${n?` tk-me`:``} tk-bubble">${c(x(e.t,m))}</div>`:``;const u=o&&!e.t?o:o?`<div class="tk-col">${o}${l}</div>`:l;a.innerHTML=`
        ${n?``:r?`<span class="tk-ava-pad"></span>`:T(e.w,false,true)}
        <div class="tk-col">
          ${n||r?``:`<div class="tk-who"><i class="tk-rk tk-r${i.rk}">${c(i.dept)}</i><b>${c(i.name)}</b></div>`}
          <div class="tk-line-wrap">
            ${u}
            ${e.tm?`<small class="tk-tm-in">${c(e.tm)}</small>`:``}
          </div>
        </div>
      `;A.append(a);w(a);I();if(e.recall){const n=a.querySelector(`.tk-bubble`);const r=()=>{if(!n||!n.isConnected)return;n.classList.remove(`tk-recalling`);n.classList.add(`tk-recalled`);n.innerHTML=`<span class="tk-rec-top"><i>X</i>지운 톡이에요</span><span class="tk-rec-sub">${c(e.recallHint||`방금 보낸 톡을 급히 지웠어요`)}</span>`;I()};if(t){r()}else{setTimeout(()=>{if(L()&&n.isConnected)n.classList.add(`tk-recalling`)},Math.max(200,(e.recallMs||950)-260));setTimeout(()=>{if(L()){s(`pop`);r()}},e.recallMs||950)}}return a}const H=!!i.instant||o()||m.choice>=0;const U=i.stage===`typing`;M.innerHTML=`<p class="tk-hint">화면을 누르면 바로 이어져요</p>`;for(let e=0;e<l.open.length;e++){if(!L())return;const t=l.open[e];if(t.typing&&(U||!H&&!N)){const e=z(t.typing);A.append(e);w(e);I();if(U){M.innerHTML=`<p class="tk-hint"><em>${t.typing.length}명</em>이 동시에 축하를 적는 중</p>`;return}const n=680;const r=performance.now();while(performance.now()-r<n&&!N&&L())await a(50);e.remove()}if(!L())return;V(t,H||N);if(!H&&!N){s(`pop`);const e=t.recall?(t.recallMs||950)+220:380;const n=performance.now();while(performance.now()-n<e&&!N&&L())await a(50)}}if(!L())return;if(m.choice>=0&&l.choices[m.choice]){const e=l.choices[m.choice];V({w:`me`,tm:e.after[0]?.tm||`방금`,t:e.my},true);for(const t of e.after)V(t,true);se(d,M,m,l);I();requestAnimationFrame(I);return}const G=(e=>window.FIX10?.talk?FIX10.talk(e):e)(l.reward||e.reward[l.kind]||{note:12});const K=[G.book?`교재 +${G.book}`:``,G.note?FIXW(`업무 노트 +${G.note}`):``,G.bond?FIXW(`친밀도 +${G.bond}`):``,G.mood?`팀 분위기 +${G.mood}`:``].filter(Boolean).join(` · `);M.innerHTML=`
      <p class="tk-hint">${p?`대화 체험 · 실제로 받은 톡에서만 선물을 받아요`:`답장을 고르면 <em>${c(K)}</em>`}</p>
      <div class="tk-choices">
        ${l.choices.map((e,t)=>`
          <button type="button" class="tk-choice ${t===0?`tk-ch-mint`:`tk-ch-yellow`}" data-ci="${t}">
            <i>${t+1}</i>
            <span>${c(x(e.label,m))}</span>
          </button>
        `).join(``)}
      </div>
    `;I();requestAnimationFrame(I);M.querySelectorAll(`[data-ci]`).forEach(e=>{e.onclick=async()=>{if(B()||!L())return;const t=+e.dataset.ci;const n=l.choices[t];if(!n)return;s(`tap`);m.choice=t;M.innerHTML=`<p class="tk-hint">답장을 보냈어요</p>`;V({w:`me`,tm:n.after[0]?.tm||`방금`,t:n.my},true);N=false;for(const e of n.after){if(!L())return;if(e.typing&&!o()&&!N){const t=z(e.typing);A.append(t);w(t);I();const n=performance.now();while(performance.now()-n<520&&!N&&L())await a(50);t.remove()}if(!L())return;V(e,o()||N);if(!o()&&!N){s(`pop`);const e=performance.now();while(performance.now()-e<360&&!N&&L())await a(50)}}if(!L())return;const r=p?`대화 체험 완료`:te(m,l);if(!p)s(`rare`,`wear`);se(d,M,m,l,r);I();requestAnimationFrame(I)}})}function se(t,r,i,a,o){const s=(e=>window.FIX10?.talk?FIX10.talk(e):e)(a.reward||e.reward[a.kind]||{note:12});const l=o||[s.book?`교재 +${s.book}`:``,s.note?FIXW(`업무 노트 +${s.note}`):``,s.bond?FIXW(`친밀도 +${s.bond}`):``,s.mood?`팀 분위기 +${s.mood}`:``].filter(Boolean).join(` · `);const u=_().inbox.find(e=>!e.read&&e.id!==a.id&&y[e.id]);r.innerHTML=`
      <div class="tk-strip tk-mint tk-reward">
        <img src="${n}ic-flower.svg" alt="">
        <div>
          <b>${c(l)}</b>
          <span>대화를 마쳤어요 · 언제든 다시 볼 수 있어요</span>
        </div>
        <button type="button" class="l-btn mid mint tk-reward-ok" data-act="${u?`next`:`back`}" ${u?`data-next="${c(u.id)}"`:``}>${u?`다음 톡`:`목록`}</button>
      </div>
    `;Q(t)}function Q(e){e.querySelectorAll(`[data-act="close"]`).forEach(e=>{e.onclick=()=>{if(B())return;s(`close`);V()}});e.querySelectorAll(`[data-act="back"]`).forEach(e=>{e.onclick=()=>{if(B())return;s(`tap`);X?V():Y()}});e.querySelectorAll(`[data-act="next"]`).forEach(e=>{e.onclick=()=>{if(B())return;s(`open`);Z(e.dataset.next)}});e.querySelectorAll(`[data-tab]`).forEach(e=>{e.onclick=()=>{if(B())return;s(`tab`);Y(e.dataset.tab)}});e.querySelectorAll(`[data-open]`).forEach(e=>{e.onclick=()=>{if(B())return;s(`open`);Z(e.dataset.open)}})}function $(e=`list`,t={}){if(e===`list`||e===`new`||e===`dm`||e===`grp`||e===`promo`){return Y(e===`list`?`new`:e)}const n=/^promo([1-7])$/.exec(String(e));if(n)return Z(`promo-${n[1]}`,t);if(e===`dm0`)return Z(`dm-00-a`,t);return Z(e,t)}function ce(){P();D();oe();const e=r.get(`ptalk`);if(e){setTimeout(()=>{$(e,{stage:r.get(`stage`)||``,instant:r.has(`instant`)||r.has(`still`)})},220)}}if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>setTimeout(ce,80));BUS.on(`day`,()=>{D();F()});BUS.on(`promote`,e=>{const t=Math.max(0,e-1);D();setTimeout(()=>O(e,t),400)});BUS.on(`ui`,()=>{P();F()})}window.PTALK={open:$,close:V,unread:j,triggerPromo:O,deliverDaily:D,state:_,scripts:e.scripts,isOpen:e=>window.OFFICE_PREVIEW===true||m(e),lockMsg:e=>window.OFFICE_PREVIEW===true?``:h(e)}})();
};
// power.js
window.__D23.rest[69]=()=>{
;(()=>{"use strict";const e=`#342520`;const t=`pitch-power-keepsakes-rt1`;const n=()=>window.SAVE?.now?SAVE.now():Date.now();let r=0;const i={1:{r:1,rank:`사원`,title:`월급날`,btn:`첫 월급 받기`,cta:`첫 월급 챙기기`,quickLabel:`월급 도착!`,tone:`mint`,gradeIdx:2,gesture:`drag`,gestureHint:`봉투 위를 꾹 누르거나 옆으로 뜯어 보세요`,holdSec:1.4,holdSub:`아무 곳이나 꾹 눌러도 천천히 뜯어져요`,gulp:`진짜 내 월급...!`,holdTag:`첫 월급 봉투`,holdWords:`찌이이이익... 두툼하다!`,burstTitle:`첫 월급!`,burstSub:`통장을 스치지 않고 들렀다 갑니다`,finTitle:`첫 월급 수령!`,bangLine:`두툼한 첫 월급이 쏟아진다!!`,cheers:`<b>사원님!</b> 첫 월급 축하드려요! 가족방 난리 났대요!`,keepsake:{id:`ks-envelope`,name:`첫 월급 봉투`,place:`내 방 책상 위`,desc:`처음 뜯은 봉투 그대로`},art:`paybag.webp`},2:{r:2,rank:`대리`,title:`내 도장`,btn:`첫 도장 찍어 보기`,cta:`내 도장 쓰기`,quickLabel:`확인 완료!`,tone:`coral`,gradeIdx:4,gesture:`press`,gestureHint:`꾹 눌러서 힘껏 내리찍어 보세요`,holdSec:1.4,holdSub:WORD2(`빨간 인주를 듬뿍 묻히는 중이에요`),gulp:`제 선에서 처리하죠...`,holdTag:`대리 전용 도장`,holdWords:WORD2(`인주 꾹... 자, 갑니다!`),burstTitle:`확인 완료!`,burstSub:`이제 내 선에서 끝낸다!`,finTitle:`첫 도장 완료!`,bangLine:`쾅!! 붉은 첫 도장이 찍혔다!`,cheers:`<b>대리님!</b> 내 도장으로 기다림이 한 번에 끝났어요!`,keepsake:{id:`ks-stamp`,name:`붉은 첫 도장 자국`,place:`내 방 벽 액자`,desc:`선명하게 찍힌 첫 확인`},art:`stamp-obj.webp`},3:{r:3,rank:`팀장`,title:`내 팀`,btn:`첫 팀원 부르기`,cta:`팀과 함께 출동`,quickLabel:`우리 팀 출동!`,tone:`mint`,gradeIdx:5,gesture:`hold`,gestureHint:`문손잡이를 꾹 잡아 팀장실 문을 여세요`,holdSec:1.45,holdSub:`문틈 너머에서 두근두근 발소리가 들려요`,gulp:`드디어 우리 팀...`,holdTag:`12층 팀장실 문`,holdWords:`똑똑... 들어오세요!`,burstTitle:`우리 팀!`,burstSub:`이제 혼자 싸우지 않는다!`,finTitle:`첫 팀원 합류!`,bangLine:`활짝!! 첫 팀원들이 걸어 들어온다!`,cheers:`<b>팀장님!</b> 오늘부터 잘 부탁드립니다!`,keepsake:{id:`ks-photo`,name:`첫 팀 단체 사진`,place:`내 방 선반`,desc:`처음 나란히 선 날`},art:`mate.webp`},4:{r:4,rank:`본부장`,title:`회의 소집`,btn:`회의 소집해 보기`,cta:`회의 시작하기`,quickLabel:`회의 소집!`,tone:`orange`,gradeIdx:6,gesture:`hold`,gestureHint:`꾹 눌러서 전 직원을 소집하세요`,holdSec:1.5,holdSub:`아무 곳이나 꾹 누르면 방송이 나가요`,gulp:`꿀꺽...`,holdTag:`사내 방송`,holdWords:`아, 아. 회의 소집하겠습니다.`,burstTitle:`회의 소집!`,burstSub:`전 층 엘리베이터 만원 출발!`,finTitle:`첫 회의 소집 완료!`,bangLine:WORD2(`땡——!! 전 층 회의 소집!`),cheers:`<b>본부장님!</b> 전원 회의실 도착했습니다!`,keepsake:{id:`ks-bell`,name:`본부장 첫 놋쇠 종`,place:`내 방 책상 위`,desc:`온 건물을 울린 첫 종`},art:`k-bell.webp`},5:{r:5,rank:`사장`,title:`사장님 카드`,btn:`오늘은 제가 쏩니다`,cta:`오늘 한 턱 내기`,quickLabel:`오늘은 제가 쏩니다!`,tone:`gold`,gradeIdx:7,gesture:`drag`,gestureHint:`카드를 꾹 누르거나 옆으로 쓱 긁어 보세요`,holdSec:1.4,holdSub:`단말기에 천천히 긁는 중이에요`,gulp:`한도는... 괜찮겠지?`,holdTag:`사장님 법인 카드`,holdWords:`오늘은... 제가 쏩니다!`,burstTitle:`제가 쏩니다!`,burstSub:`온 사무실 환호 폭발!`,finTitle:`첫 한 턱 완료!`,bangLine:WORD2(`삐빅!! 결제 완료 — 온 사무실 환호!`),cheers:`<b>사장님 최고!!</b> 특선 도시락도 되는 거죠?!`,keepsake:{id:`ks-receipt`,name:`첫 회식 영수증 액자`,place:`내 방 벽면`,desc:`사장님 카드 첫 사용`},art:`coin.webp`},6:{r:6,rank:`부회장`,title:`팀 전원 회의`,btn:`전원 회의 열어 보기`,cta:`전원 회의 열기`,quickLabel:`전원 회의!`,tone:`orange`,gradeIdx:8,gesture:`hold`,gestureHint:`탁자 중앙 단추를 꾹 눌러 전원을 부르세요`,holdSec:1.5,holdSub:`다섯 자리에 차례로 불이 켜져요`,gulp:`다섯 명 전부 모인다...`,holdTag:`88층 대회의실`,holdWords:`안건은 하나. 전원 출동!`,burstTitle:`전원 회의!`,burstSub:`다섯 명이 한 번에 움직인다!`,finTitle:`첫 전원 회의 완료!`,bangLine:`전원 기립!! 다섯 명 동시 출동!`,cheers:`<b>부회장님!</b> 다섯 명 모두 자리했습니다!`,keepsake:{id:`ks-minutes`,name:`전원 서명 회의록`,place:`내 방 서재`,desc:`다섯 명 첫 합동 기록`},art:`boss-tb.webp`},7:{r:7,rank:`회장`,title:`오른팔 임명`,btn:`오른팔 임명하기`,cta:`오른팔과 함께`,quickLabel:`오른팔 임명!`,tone:`gold`,gradeIdx:10,gesture:`drag`,gestureHint:`금빛 명찰을 꾹 눌러 가슴에 달아 주세요`,holdSec:1.5,holdSub:`가장 믿는 동료의 옷깃에 천천히 찰칵`,gulp:`이제 내 옆자리를...`,holdTag:`99층 회장실`,holdWords:`내 옆자리, 맡아 주겠나?`,burstTitle:`오른팔 임명!`,burstSub:`가장 믿는 동료가 한 뼘 더 커진다`,finTitle:`첫 오른팔 임명!`,bangLine:`찰칵!! 금빛 오른팔 명찰 수여!`,cheers:`<b>회장님!</b> 평생 옆에서 든든히 지키겠습니다!`,keepsake:{id:`ks-pin`,name:`금빛 오른팔 명찰 케이스`,place:`내 방 진열장`,desc:`첫 오른팔 임명 기념`},art:`badge-obj.webp`}};const a=()=>typeof S!==`undefined`?S:window.S||null;const o=()=>typeof ST!==`undefined`?ST:window.ST||null;const s=()=>typeof D8!==`undefined`?D8:window.DATA||null;const c=()=>typeof TM!==`undefined`?TM:window.TM||null;const l=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL||null;const u=()=>typeof RIG!==`undefined`?RIG:window.RIG||null;const d=()=>{try{return typeof doll===`function`?doll():null}catch{return null}};const f=()=>{try{return typeof NX===`function`?NX():null}catch{return null}};const p=()=>{try{return typeof bulbMin===`function`?bulbMin():0}catch{return 0}};const m=()=>{try{if(typeof machRun===`function`)machRun()}catch{}};const h=()=>{try{if(typeof ui===`function`)ui()}catch{}};const g=e=>{const t=Math.round(Number(e)||0);try{if(typeof nf===`function`)return nf(t)}catch{}return t.toLocaleString(`ko-KR`)};const _=e=>{const t=Math.max(0,Number(e)||0);if(t<=0)return`0초`;try{if(typeof hm===`function`)return hm(t)}catch{}const n=Math.ceil(t/1e3);if(n<60)return`${n}초`;const r=Math.ceil(t/6e4);const i=Math.floor(r/60),a=r%60;return i?a?`${i}시간 ${a}분`:`${i}시간`:`${a}분`};const v=e=>{const t=Math.max(0,Math.round(Number(e)||0));if(t<=0)return`0분`;try{if(typeof mm===`function`)return mm(t)}catch{}const n=Math.floor(t/60),r=t%60;return n?r?`${n}시간 ${r}분`:`${n}시간`:`${r}분`};const y=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const ee=e=>!!(e&&e.sec1>0&&e.sec0>e.sec1+.05&&e.sec0<600);const te=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`;const b=()=>{if(window.PWR_ART)return{flat:true,base:window.PWR_ART};const e=document.currentScript?.src||[...document.scripts].find(e=>/power\.js(\?|$)/.test(e.src))?.src||``;if(e&&/\/prime\/power\//.test(e)){return{flat:false,p:`../art/p/`,r5:`../R5/art/`,art:`../art/`,bg:`../bg/`}}return{flat:true,base:`power-art/`}};const x=b();function ne(e={}){if(e.artBase){const t=e.artBase;const n=!/\/art\/p\/?$/.test(t);if(n)return{p:e=>t+e,r5:e=>t+e,art:e=>t+e,bg:n=>(e.bgBase||t)+n};return{p:e=>t+e,r5:e=>`../R5/art/`+e,art:e=>`../art/`+e,bg:t=>(e.bgBase||`../bg/`)+t}}const t=(e,t)=>window.FACE&&/^hero/.test(t)&&FACE.of().hasNewArt?FACE.heroAsset(t):e+t;if(x.flat){const n=x.base;return{p:e=>t(n,e),r5:e=>n+e,art:e=>n+e,bg:t=>(e.bgBase||n)+t}}return{p:e=>x.p+e,r5:e=>x.r5+e,art:e=>x.art+e,bg:t=>(e.bgBase||x.bg)+t}}const C={sound:true,vibrate:true,shake:true,reduced:false};const w=()=>C.reduced||typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const T=()=>{if(!C.sound)return false;if(typeof window.SND!==`undefined`&&typeof window.SND.on===`boolean`)return window.SND.on&&window.SND.sfxOn!==false;try{return localStorage.getItem(`pitch-sound`)!==`0`}catch{return true}};const E=()=>{const e=typeof window.SFX?.vol===`number`?window.SFX.vol:1;return Math.max(0,Math.min(1.5,e))};const D=e=>{if(!C.vibrate||w())return;try{navigator.vibrate?.(e)}catch{}};const O=(()=>{let e=null;let t=null;const n=()=>{if(!T()||document.hidden)return null;if(window.SND?.ctx)return window.SND.ctx;try{if(!e)e=new(window.AudioContext||window.webkitAudioContext);if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const r=e=>{if(t&&t.sampleRate===e.sampleRate)return t;const n=e.createBuffer(1,e.sampleRate,e.sampleRate);const r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return t=n};const i=(e,t,n,r,i,a=`sine`,o=0)=>{const s=e.currentTime+o;const c=e.createOscillator();const l=e.createGain();c.type=a;c.frequency.setValueAtTime(Math.max(20,t),s);if(n!==t)c.frequency.exponentialRampToValueAtTime(Math.max(20,n),s+r);const u=Math.max(5e-4,i*E()*.5);l.gain.setValueAtTime(5e-4,s);l.gain.linearRampToValueAtTime(u,s+Math.min(.015,r*.2));l.gain.exponentialRampToValueAtTime(5e-4,s+r);c.connect(l).connect(window.PUNCH_OUT?PUNCH_OUT(e,`sfx`):e.destination);c.start(s);c.stop(s+r+.02)};const a=(e,t,n,i,a,o=1.2,s=0)=>{const c=e.currentTime+s;const l=e.createBufferSource();const u=e.createBiquadFilter();const d=e.createGain();l.buffer=r(e);u.type=`bandpass`;u.Q.value=o;u.frequency.setValueAtTime(t,c);if(n!==t)u.frequency.exponentialRampToValueAtTime(Math.max(60,n),c+i);const f=Math.max(5e-4,a*E()*.45);d.gain.setValueAtTime(5e-4,c);d.gain.linearRampToValueAtTime(f,c+Math.min(.012,i*.25));d.gain.exponentialRampToValueAtTime(5e-4,c+i);l.connect(u).connect(d).connect(window.PUNCH_OUT?PUNCH_OUT(e,`sfx`):e.destination);l.start(c,Math.random()*.4);l.stop(c+i+.02)};const o=(e,t=.25)=>{try{const n=window.SND?.cur;const r=window.SND?.ctx;if(!n?.g?.gain||!r)return;const i=r.currentTime;const a=typeof e===`number`?e:e?.14:1;n.g.gain.cancelScheduledValues(i);n.g.gain.setTargetAtTime(a,i,t)}catch{}};return{duck:o,heartbeat(e=.3){const t=n();if(!t)return;const r=.34+e*.42;const a=1+e*.22;i(t,84*a,42*a,.11,r,`sine`,0);i(t,118*a,52*a,.09,r*.72,`triangle`,.13)},glassRattle(){const e=n();if(!e)return;i(e,1180,920,.05,.22,`triangle`,0);i(e,1520,1200,.05,.18,`sine`,.06);a(e,2400,1400,.06,.22,2.2,0)},glassOpen(){const e=n();if(!e)return;i(e,880,1480,.09,.22,`triangle`,0);i(e,1760,2120,.11,.16,`sine`,.05)},tick(e=0){const t=n();if(!t)return;const r=920+e%5*90;i(t,r,r*.7,.032,.16,`triangle`,0)},bell(e=false){const t=n();if(!t)return;const r=e?.55:1;const o=784;[[1,.55,1.3],[2.01,.32,.95],[2.76,.24,.72],[4.07,.14,.45],[5.43,.08,.28]].forEach(([n,a,s])=>i(t,o*n,o*n*.996,s*(e?.65:1),a*r,`sine`,0));a(t,4800,2200,.05,.35*r,1.4,0)},dingdong(){const e=n();if(!e)return;i(e,1046.5,1046.5,.28,.32,`sine`,0);i(e,784,784,.46,.34,`sine`,.17)},doorBeep(){const e=n();if(!e)return;i(e,880,880,.07,.24,`square`,0);i(e,880,880,.07,.22,`square`,.12)},chairCreak(){const e=n();if(!e)return;i(e,290,440,.12,.34,`sawtooth`,0);i(e,430,235,.16,.3,`triangle`,.11);a(e,720,420,.22,.28,4.5,.02);i(e,110,62,.14,.36,`sine`,.04)},penDrop(){const e=n();if(!e)return;i(e,2450,1480,.026,.34,`triangle`,0);a(e,3600,1800,.022,.28,3,0);i(e,2720,1780,.022,.22,`triangle`,.12);a(e,3200,2100,.018,.18,3.5,.12);i(e,1960,1620,.016,.12,`sine`,.22);i(e,2120,1720,.014,.09,`sine`,.29);i(e,1840,1520,.012,.07,`sine`,.36)},scrape(){const e=n();if(!e)return;a(e,640,1420,.14,.34,2,0);i(e,210,320,.12,.2,`triangle`,0)},slam(){const e=n();if(!e)return;i(e,160,42,.24,.68,`triangle`,0);a(e,1800,280,.18,.52,.7,0)},fanfare(e=false){const t=n();if(!t)return;const r=e?.5:1;[523.25,659.25,783.99,1046.5].forEach((e,n)=>{i(t,e,e,.28,.24*r,`triangle`,n*.065)})},tear(){const e=n();if(!e)return;a(e,2800,4600,.12,.32,1.5,0)},coin(){const e=n();if(!e)return;i(e,1318.5,1318.5,.06,.24,`triangle`,0);i(e,1760,1760,.18,.24,`triangle`,.06)},swipe(){const e=n();if(!e)return;a(e,1600,3800,.12,.28,1.8,0);i(e,1320,1760,.16,.3,`sine`,.1)},knock(){const e=n();if(!e)return;i(e,240,110,.07,.42,`triangle`,0);i(e,260,120,.07,.38,`triangle`,.15)},pin(){const e=n();if(!e)return;i(e,1560,2240,.06,.28,`triangle`,0);i(e,2093,2093,.18,.24,`sine`,.05)},suspend(){try{if(e&&e.state===`running`)e.suspend()}catch{}}}})();const re=()=>{const e=new Date(n());return`${e.getFullYear()}.${String(e.getMonth()+1).padStart(2,`0`)}.${String(e.getDate()).padStart(2,`0`)}`};function k(){if(window.S)return window.S.power?.keepsakes||{};try{return JSON.parse(localStorage.getItem(t)||`{}`)||{}}catch{return{}}}function ie(e){const n=i[e];if(!n)return null;const r=k(),a=window.EXAM24?.ks?.(e)||n.keepsake;const o=r[e]||{rank:e,id:a.id,name:a.name,place:a.place,desc:a.desc,date:re(),count:0};o.count=(o.count||0)+1;r[e]=o;if(window.S){window.S.power||={seen:{},keepsakes:{}};window.S.power.seen[e]=1;window.S.power.keepsakes=r}if(!window.S)try{localStorage.setItem(t,JSON.stringify(r))}catch{}else try{window.SAVE?.save?.()}catch{}try{(typeof BUS!==`undefined`?BUS:null)?.emit?.(`power:keepsake`,o)}catch{}return o}function ae(){const e=l();const t=d();const n=u();const r=!!(e?.draw&&t);if(r&&n?.weapon&&!n.weapon[te]){n.weapon[te]={w:1,h:1,gx:0,gy:0}}const i={};const a={};let o=false;const s={idle:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:168,y:348,H:332,p:e.IDLE,breath:0})},win:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:168,y:348,H:332,p:e.IDLE,breath:.015})},hit:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:158,y:348,H:320,p:e.at?e.at(`slash`,.48):e.IDLE,breath:0})},peek:{w:160,h:180,draw:(t,n)=>e.draw(t,{...n,wp:te,x:80,y:244,H:246,p:e.IDLE,breath:0})}};function c(){if(!r)return false;const e=d()||t;let n=true;let c=false;for(const t of Object.keys(s)){if(a[t])continue;const r=s[t];const o=i[t]||Object.assign(document.createElement(`canvas`),{width:r.w,height:r.h});i[t]=o;const l=o.getContext(`2d`);l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,r.w,r.h);const u=!!r.draw(l,e);if(u){a[t]=true;c=true}else n=false}o=n;return c}function f(e){if(!r||!e)return;c();e.querySelectorAll(`canvas.pwr-me-cv`).forEach(e=>{const t=e.dataset.pose||`idle`;const n=i[t];if(!n||!a[t])return;const r=e.getContext(`2d`);if(!r)return;r.setTransform(1,0,0,1,0,0);r.clearRect(0,0,e.width,e.height);r.drawImage(n,0,0,e.width,e.height);e.dataset.painted=`1`})}return{hasDoll:r,get ready(){return o},ensure:c,paint:f,svg(e,t,n,i,a,o,s){if(!r){return`<image href="${o.p(s)}" x="${t}" y="${n}" width="${i}" height="${a}"/>`}const c=Math.max(64,Math.round(i*2));const l=Math.max(64,Math.round(a*2));return`<foreignObject class="pwr-fo-hero" x="${t}" y="${n}" width="${i}" height="${a}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="pwr-me-cv" data-pose="${e}" width="${c}" height="${l}" style="width:${i}px;height:${a}px"></canvas></foreignObject>`},html(e,t,n,i,a=104,o=126){if(!r){return`<img class="${t}" src="${n.p(i)}" alt="">`}return`<canvas class="pwr-me-cv ${t}" data-pose="${e}" width="${Math.round(a*2)}" height="${Math.round(o*2)}" aria-hidden="true"></canvas>`}}}function A(e,t){const n=t?.rank?.at?.[e]?.film;if(!n)return null;if(ee(n)){const t=n.sec0/n.sec1;return{beforeLbl:n.from||`승진 전`,beforeVal:`${n.sec0.toFixed(1)}초`,afterLbl:n.to||i[e].rank,afterVal:`${n.sec1.toFixed(1)}초`,gain:t>=1.15?`${t.toFixed(1)}배 빠름`:`-${(n.sec0-n.sec1).toFixed(1)}초`}}if(n.pow0>0&&n.pow1>n.pow0){const t=n.pow1/n.pow0;return{beforeLbl:n.from||`승진 전`,beforeVal:g(n.pow0),afterLbl:n.to||i[e].rank,afterVal:g(n.pow1),gain:`×${t.toFixed(t<10?2:0)}`}}return null}function oe(e,t){const r=a();const l=i[e];const u=!!r;const d={rank:e,inGame:u,isPreview:t,compare:null,rewards:[],cheers:l.cheers,bangLine:l.bangLine,handled:false,totalGold:0,goldBefore:0,goldAfter:0,waitRows:[],target:null,hungBulb:false,hitTotal:(o()?.me?.()?.hits?.basic||3)+2,gatherDur:window.TMD?.numbers?.gather?.for||4,mood0:72,mood1:92,armMult:window.TMD?.numbers?.ARM||1.5,film:r?.rank?.at?.[e]?.film||null,actionApplied:false,applyAction(){},summary(){return{rank:e,inGame:u,handled:d.handled,totalGold:d.totalGold,goldBefore:d.goldBefore,goldAfter:d.goldAfter,compare:d.compare?{...d.compare}:null,rewards:d.rewards.map(e=>({...e})),target:d.target?{...d.target}:null,hungBulb:d.hungBulb,hitTotal:d.hitTotal,gatherDur:d.gatherDur}}};if(!u)return d;if(e===1&&window.TEAMS?.payOf){try{TEAMS.roll?.()}catch{}const e=TEAMS.state?.();const n=Math.max(1,Number(e?.day?.env)||1);const i=TEAMS.payOf(n,Math.max(1,r.r||1))||{gold:0,note:0,post:0,days:n};const a=f();const o=s()?.enhance||[];const c=Array.isArray(r.enh)&&r.enh.length?Math.min(...r.enh):0;const l=o[Math.min(c,Math.max(0,o.length-1))]?.gold||120;const u=Math.max(Math.round((i.gold||0)*5),Math.round((a?.gold||0)*4),Math.round(l*5),6e3);const p=Math.round(i.note||0);const m=Math.round(i.post||0);d.totalGold=u;d.goldBefore=Math.round(r.gold||0);d.goldAfter=d.goldBefore+u;d.bangLine=`두툼한 첫 월급 +${g(u)} 골드가 쏟아진다!!`;d.cheers=`<b>사원님!</b> 첫 월급 +${g(u)} 골드 입금 완료! 장비부터 바꿔 볼까요?`;d.rewards=[{kind:`gold`,label:`첫 월급`,val:`+${g(u)} 골드`}];if(p>0)d.rewards.push({kind:`note`,label:FIXW(`업무 노트`),val:`+${g(p)}`});if(m>0)d.rewards.push({kind:`post`,label:`채용 공고`,val:`+${g(m)}장`});d.compare={beforeLbl:`월급 전 골드`,beforeVal:g(d.goldBefore),afterLbl:`첫 월급 뒤`,afterVal:g(d.goldAfter),gain:`+${g(u)} 골드`};d.applyAction=()=>{if(d.actionApplied||t)return;d.actionApplied=true;r.power||={seen:{},keepsakes:{}};if(!r.power.firstPayDone){const e=Math.round(r.gold||0);let t=null;if(window.TEAMS?.salary&&(TEAMS.state?.()?.day?.env||0)>0){t=TEAMS.salary()}const n=Math.round(r.gold||0)-e;const i=u-n;if(i>0)r.gold+=i;if(TEAMS.state?.()?.day)TEAMS.state().day.env=0;r.power.firstPayDone=1;const a=Math.round(r.gold||0)-e;d.goldBefore=e;d.goldAfter=Math.round(r.gold||0);d.totalGold=a;d.compare={beforeLbl:`월급 전 골드`,beforeVal:g(d.goldBefore),afterLbl:`첫 월급 뒤`,afterVal:g(d.goldAfter),gain:`+${g(a)} 골드`};const o=Math.round(t?.note||p||0);const s=Math.round(t?.post||m||0);d.rewards=[{kind:`gold`,label:`첫 월급`,val:`+${g(a)} 골드`}];if(o>0)d.rewards.push({kind:`note`,label:FIXW(`업무 노트`),val:`+${g(o)}`});if(s>0)d.rewards.push({kind:`post`,label:`채용 공고`,val:`+${g(s)}장`});d.cheers=`<b>사원님!</b> 첫 월급 +${g(a)} 골드 입금 완료! 장비부터 바꿔 볼까요?`;r.power.lastFirst={rank:1,goldBefore:d.goldBefore,goldAfter:d.goldAfter,gold:a,note:o,post:s};h();try{window.SAVE?.save?.()}catch{}}d.handled=true};return d}if(e===2&&window.TEAMS?.waits){let e=TEAMS.waits();if(!e.length){const n=f();const i=!!(n&&r.mach&&!r.mach.ready&&(r.mach.lit||0)<n.bulbs);if(i){if(!t){r.mach.paid=Math.max(r.mach.paid||0,(r.mach.lit||0)+1);m();e=TEAMS.waits();d.hungBulb=e.length>0}else{const t=p()||n.minutes/n.bulbs;const i=Math.max(1e3,Math.round(t*6e4));e=[{id:`__preview__`,kind:`mach`,name:WORD2(`기계 ${n.level}단계 전구 ${(r.mach.lit||0)+1}/${n.bulbs}`),_ms:i,_total:i}]}}}const i=c();const a=window.TMD?.numbers?.approve?.first||120;d.waitRows=e.slice(0,3).map(e=>{const t=e._ms!=null?e._ms:i?.left?i.left(e):Math.max(0,(e.end||0)-n());const r=e._total!=null?e._total:e.total||t||6e4;const o=r>0?Math.max(.08,Math.min(1,1-t/r)):.3;const s=String(e.name||`기다림`);const c=s.replace(/\s+\d+\/\d+$/,``);const l=Math.max(0,t-a*6e4);return{id:e.id,kind:e.kind,name:s,shortName:c,beforeMs:t,beforeText:_(t),afterMs:l,afterText:l<=0?`0초`:_(l),pct:o}});const o=d.waitRows[0]||null;d.target=o;if(o){d.compare={beforeLbl:o.shortName,beforeVal:o.beforeText,afterLbl:`첫 도장 뒤`,afterVal:o.afterText,gain:o.afterMs<=0?`즉시 완료`:`-${v(a)}`};d.cheers=o.afterMs<=0?`<b>대리님!</b> ${y(o.name)} (${y(o.beforeText)})이 한 번에 끝났어요!`:`<b>대리님!</b> ${y(o.name)} 기다림을 ${y(v(a))} 줄였어요!`}else{d.compare=null;d.cheers=`<b>대리님!</b> 이제 기다림이 생기면 내 도장으로 바로 끝낼 수 있어요!`}d.applyAction=()=>{if(d.actionApplied||t)return;d.actionApplied=true;if(o&&o.id!==`__preview__`&&window.TEAMS?.stamp){const e=TEAMS.state?.();if(e?.day&&(e.day.stamp||0)<1)e.day.stamp=1;const t=TEAMS.stamp(o.id);const i=c();const a=i?.list?.find(e=>e.id===o.id);const s=a?i.left?i.left(a):Math.max(0,a.end-n()):0;const l=s<=0?`0초`:_(s);const u=Math.max(1,Math.round((o.beforeMs-s)/6e4));o.afterMs=s;o.afterText=l;o.stamped=true;d.compare={beforeLbl:o.shortName,beforeVal:o.beforeText,afterLbl:`첫 도장 뒤`,afterVal:l,gain:s<=0?`즉시 완료`:`-${v(u)}`};d.cheers=s<=0?`<b>대리님!</b> ${y(o.name)} (${y(o.beforeText)})이 한 번에 끝났어요!`:`<b>대리님!</b> ${y(o.name)} 기다림이 ${y(o.beforeText)}에서 ${y(l)}로 줄었어요!`;r.power||={seen:{},keepsakes:{}};r.power.lastFirst={rank:2,id:o.id,name:o.name,beforeMs:o.beforeMs,beforeText:o.beforeText,afterMs:s,afterText:l,stampRes:t,hungBulb:d.hungBulb};h();try{window.SAVE?.save?.()}catch{}}d.handled=true};return d}const ee=A(e,r);if(e===5&&window.TEAMS?.state){const e=Math.max(0,Math.round(TEAMS.state()?.mood??72));const t=window.TMD?.mood?.max||100;d.mood0=e;d.mood1=Math.min(t,e+20)}if(ee){d.compare=ee;return d}if(e===3&&window.TMD?.ranks?.[3]){const e=TMD.ranks[3].seats||2;d.compare={beforeLbl:`혼자 싸울 때`,beforeVal:`1명`,afterLbl:`팀과 함께`,afterVal:`나 + ${e}명`,gain:`팀원 ${e}명`}}else if(e===4){const e=o()?.me?.()?.hits?.basic||0;if(e>0){d.compare={beforeLbl:`평소 타격`,beforeVal:`${e}명`,afterLbl:`회의 소집`,afterVal:`${e+2}명`,gain:`${d.gatherDur}초간 +2명`}}}else if(e===5&&window.TEAMS?.state){d.compare={beforeLbl:`현재 분위기`,beforeVal:`${d.mood0}%`,afterLbl:`회식 뒤`,afterVal:`${d.mood1}%`,gain:`분위기 +${d.mood1-d.mood0}`}}else if(e===6&&window.TMD?.ranks?.[6]){const e=TMD.ranks[5]?.seats||3;const t=TMD.ranks[6].seats||5;const n=TMD.numbers?.meetAll?.stop||1.2;d.compare={beforeLbl:`기존 회의`,beforeVal:`${e}명`,afterLbl:`전원 회의`,afterVal:`${t}명`,gain:`적 ${n}초 정지`}}else if(e===7&&window.TMD?.numbers?.ARM){d.compare={beforeLbl:`동료 공격력`,beforeVal:`1.0배`,afterLbl:`오른팔 임명`,afterVal:`${d.armMult.toFixed(1)}배`,gain:`금빛 명찰`}}return d}const j={rays(e=`#ff9d2b`,t=`#ffd94d`){let n=``;for(let r=0;r<12;r++){const i=r*30*Math.PI/180;const a=(r*30+16)*Math.PI/180;const o=310+Math.cos(i)*310,s=310+Math.sin(i)*310;const c=310+Math.cos(a)*310,l=310+Math.sin(a)*310;n+=`<path d="M310 310L${o.toFixed(1)} ${s.toFixed(1)}L${c.toFixed(1)} ${l.toFixed(1)}Z" fill="${r%2?t:e}" opacity="${r%2?`0.32`:`0.45`}"/>`}return`<svg viewBox="0 0 620 620" width="620" height="620" aria-hidden="true">${n}<circle cx="310" cy="310" r="118" fill="${t}" opacity="0.24"/><circle cx="310" cy="310" r="76" fill="#ffffff" opacity="0.28"/></svg>`},glassDome(t=false){return`<svg viewBox="0 0 190 176" width="190" height="176" aria-hidden="true">
        <path d="M22 152V74C22 36 54 14 95 14C136 14 168 36 168 74V152Z" fill="#bfe5f3" fill-opacity="0.32" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M42 62C46 40 62 28 82 25" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
        <path d="M40 84V74" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
        <rect x="14" y="148" width="162" height="16" rx="6" fill="#855f51" stroke="${e}" stroke-width="3.5"/>
        <rect x="76" y="4" width="38" height="14" rx="5" fill="#855f51" stroke="${e}" stroke-width="3"/>
        ${t?`<path d="M126 30L108 56L122 72L98 102M108 56L84 64" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><path d="M126 30L108 56L122 72L98 102M108 56L84 64" fill="none" stroke="${e}" stroke-width="2" stroke-linecap="round"/>`:``}
      </svg>`},hand(){return`<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
        <path d="M62 84L118 112L106 124L44 96Z" fill="#62463c" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M52 72L72 82L58 106L38 94Z" fill="#ffffff" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M22 40C16 32 24 22 33 28L52 44C58 40 66 44 68 54L64 78C56 88 38 88 30 76L22 40Z" fill="#fbd7b9" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M40 52L52 60M46 46L57 54" stroke="${e}" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`},starburst(t=`#ffd94d`,n=`#fff4d8`,r=`#ff9d2b`){return`<svg viewBox="0 0 320 320" width="310" height="310" style="position:absolute" aria-hidden="true">
        <path d="M160 12L186 96L266 56L222 132L308 160L222 188L266 264L186 224L160 308L134 224L54 264L98 188L12 160L98 132L54 56L134 96Z" fill="${t}" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="160" cy="160" r="102" fill="${n}" stroke="${e}" stroke-width="4"/>
        <circle cx="160" cy="160" r="138" fill="none" stroke="${r}" stroke-width="5" stroke-dasharray="14 10"/>
      </svg>`},miniBub(t,n,r,i=`#ffffff`){const a=Math.max(82,[...r].reduce((e,t)=>e+(/[가-힣]/.test(t)?13:6),0)+26);return`<g transform="translate(${t} ${n})">
        <rect x="${(-a/2).toFixed(1)}" y="-14" width="${a.toFixed(1)}" height="28" rx="10" fill="${i}" stroke="${e}" stroke-width="2.6"/>
        <text x="0" y="5" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">${r}</text>
      </g>`},dustPuff(t,n,r=1,i=true){if(!i)return``;const a=-r;return`<g transform="translate(${(t+a*20).toFixed(1)} ${(n-4).toFixed(1)})">
        <circle cx="${(a*4).toFixed(1)}" cy="-2" r="8" fill="#fffaf0" stroke="${e}" stroke-width="2"/>
        <circle cx="${(a*13).toFixed(1)}" cy="2" r="5.5" fill="#fff4d8" stroke="${e}" stroke-width="2"/>
        <circle cx="${(a*21).toFixed(1)}" cy="4" r="3.5" fill="#ffffff" stroke="${e}" stroke-width="1.8"/>
        <path d="M${(a*10).toFixed(1)} -12H${(a*25).toFixed(1)}M${(a*14).toFixed(1)} -6H${(a*29).toFixed(1)}" stroke="${e}" stroke-width="2.2" stroke-linecap="round"/>
      </g>`},runnerSprite(e,t,n,r,i,a,o,s=0){const c=o>.03;const l=c?Math.abs(Math.sin(o*20+s))*9:0;const u=c?a*(9+Math.sin(o*20+s)*5):0;const d=a<0?-1:1;const f=n-l;return`
        ${this.dustPuff(t,n,a,c)}
        <ellipse cx="${t.toFixed(1)}" cy="${(n+1).toFixed(1)}" rx="${(r*.34).toFixed(1)}" ry="4.5" fill="#342520" opacity="0.22"/>
        <g transform="translate(${t.toFixed(1)} ${f.toFixed(1)}) rotate(${u.toFixed(1)}) scale(${d} 1)">
          <image href="${e}" x="${(-r/2).toFixed(1)}" y="${(-i).toFixed(1)}" width="${r}" height="${i}" preserveAspectRatio="xMidYMax meet"/>
        </g>
      `},keepArt(t,n,r){const a=(e,t,n,r,i)=>`<image href="${e}" x="${t}" y="${n}" width="${r}" height="${i}" preserveAspectRatio="xMidYMax meet"/>`;const o=e=>`<svg viewBox="0 0 130 130" aria-hidden="true">${e}</svg>`;if(t===3)return o(`<g transform="rotate(-4 65 65)"><rect x="6" y="14" width="118" height="104" rx="6" fill="#ffffff" stroke="${e}" stroke-width="4"/>
        <rect x="15" y="23" width="100" height="70" fill="#bfe5f3" stroke="${e}" stroke-width="3"/><path d="M16.5 80H113.5V91.5H16.5Z" fill="#f6ecd7"/>
        ${a(n.p(`mate.webp`),14,40,38,51)}${a(n.r5(`dev.webp`),78,40,38,51)}${r?r.svg(`win`,42,30,48,62,n,`hero-win.webp`):a(n.p(`hero-win.webp`),42,30,48,62)}
        <text x="65" y="110" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">첫 우리 팀</text></g>`);if(t===5)return o(`<rect x="14" y="6" width="102" height="118" rx="7" fill="#c8894c" stroke="${e}" stroke-width="4"/><rect x="24" y="16" width="82" height="98" fill="#fff4d8" stroke="${e}" stroke-width="3"/>
        <path d="M36 22H94V100L88 106L82 100L76 106L70 100L64 106L58 100L52 106L46 100L40 106L36 101Z" fill="#ffffff" stroke="${e}" stroke-width="2.6" stroke-linejoin="round"/>
        <text x="65" y="42" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">첫 회식</text>
        <path d="M43 52H70M78 52H87M43 62H66M78 62H87" stroke="#b2a094" stroke-width="4"/><path d="M42 72H88" stroke="${e}" stroke-width="2.4" stroke-dasharray="4 3"/>
        <rect x="46" y="78" width="38" height="17" rx="4" fill="none" stroke="#f2574c" stroke-width="3"/><text x="65" y="91" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:12px;font-weight:700">제가 쏨</text>`);if(t===6)return o(`<rect x="16" y="12" width="98" height="114" rx="8" fill="#62463c" stroke="${e}" stroke-width="4"/><rect x="25" y="26" width="80" height="92" rx="3" fill="#ffffff" stroke="${e}" stroke-width="2.6"/>
        <rect x="45" y="5" width="40" height="18" rx="6" fill="#ffd94d" stroke="${e}" stroke-width="3.4"/>
        <text x="65" y="46" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">회의록</text>
        ${[0,1,2,3,4].map(e=>`<path d="M34 ${60+e*12}H52" stroke="#cbbfb7" stroke-width="4"/><path d="M60 ${62+e*12}q5 -9 9 -1t9 -2t8 0t8 -3" fill="none" stroke="${[`#138370`,`#62463c`,`#d96d10`,`#b92f2c`,`#1d6fb8`][e]}" stroke-width="3" stroke-linecap="round"/>`).join(``)}`);return`<img src="${n.p(i[t].art)}" alt="">`},prop(t,n,r,i){if(t===1){const t=36+n*148;const r=n*26;const a=i?.totalGold>0?`+${g(i.totalGold)} 골드`:`첫 월급!`;const o=n>.06?Math.min(1,(n-.06)/.24):0;const s=74-n*46;const c=.72+n*.3;const l=Math.min(204,Math.max(122,a.length*14+34));return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
          <ellipse cx="110" cy="192" rx="84" ry="12" fill="#342520" opacity="0.28"/>
          <g transform="translate(0 ${(-r).toFixed(1)})">
            <rect x="48" y="76" width="124" height="54" rx="6" fill="#74e0c8" stroke="${e}" stroke-width="3.5"/>
            <rect x="58" y="84" width="104" height="38" rx="4" fill="#2cc0a2"/>
            <circle cx="110" cy="103" r="13" fill="#fff4d8" stroke="${e}" stroke-width="2.5"/>
            <text x="110" y="109" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">₩</text>
            <circle cx="68" cy="78" r="14" fill="#ffd94d" stroke="${e}" stroke-width="3"/>
            <circle cx="152" cy="76" r="14" fill="#ffd94d" stroke="${e}" stroke-width="3"/>
          </g>
          <rect x="30" y="78" width="160" height="108" rx="10" fill="#e8c388" stroke="${e}" stroke-width="4"/>
          <rect x="30" y="162" width="160" height="24" rx="8" fill="#cfa260"/>
          <rect x="30" y="78" width="160" height="108" rx="10" fill="none" stroke="${e}" stroke-width="4"/>
          <path d="M${t.toFixed(1)} 78H190V98H${t.toFixed(1)}Z" fill="#f5deb3" stroke="${e}" stroke-width="3"/>
          <path d="M${t.toFixed(1)} 98H188" stroke="${e}" stroke-width="3" stroke-dasharray="6 5"/>
          <path d="M32 98L${t.toFixed(1)} 98L${(t-10).toFixed(1)} 64L32 74Z" fill="#f5deb3" stroke="${e}" stroke-width="3" opacity="${n>.04?1:0}"/>
          <rect x="64" y="118" width="92" height="30" rx="6" fill="#fffaf0" stroke="${e}" stroke-width="2.5"/>
          <text x="110" y="138" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">첫 월급</text>
          <circle cx="164" cy="154" r="13" fill="none" stroke="#f2574c" stroke-width="3"/>
          <text x="164" y="158" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:12px;font-weight:700">사원</text>
          ${o>.01?`<g transform="translate(110 ${s.toFixed(1)}) scale(${c.toFixed(3)})" opacity="${o.toFixed(2)}">
            ${n>.45?`<circle cx="${(-l/2-11).toFixed(1)}" cy="4" r="8" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/><circle cx="${(l/2+11).toFixed(1)}" cy="-4" r="8" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>`:``}
            <rect x="${(-l/2).toFixed(1)}" y="-18" width="${l.toFixed(1)}" height="36" rx="12" fill="#ffd94d" stroke="${e}" stroke-width="3.5"/>
            <rect x="${(-l/2+4).toFixed(1)}" y="-14" width="${(l-8).toFixed(1)}" height="8" rx="4" fill="#fff4b8"/>
            <text x="0" y="7" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">${y(a)}</text>
          </g>`:``}
        </svg>`}if(t===2){const t=n*34;const r=1+n*.08;const a=i?.target?`${i.target.shortName} · ${i.target.beforeText}`:`대기 중인 일`;const o=a.length>16?a.slice(0,15)+`…`:a;return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
          <ellipse cx="110" cy="186" rx="86" ry="14" fill="#342520" opacity="0.28"/>
          <rect x="26" y="128" width="168" height="54" rx="8" fill="#fffaf0" stroke="${e}" stroke-width="3.5"/>
          <text x="110" y="151" text-anchor="middle" fill="#816c5e" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${y(o)}</text>
          <rect x="42" y="160" width="136" height="10" rx="5" fill="#f6ecd7" stroke="${e}" stroke-width="2"/>
          <rect x="42" y="160" width="${Math.max(8,(1-n)*136).toFixed(1)}" height="10" rx="5" fill="#f2574c"/>
          <rect x="16" y="96" width="52" height="26" rx="6" fill="#62463c" stroke="${e}" stroke-width="3"/>
          <ellipse cx="42" cy="102" rx="18" ry="7" fill="#f2574c" stroke="${e}" stroke-width="2.5"/>
          <g transform="translate(110 ${(66+t).toFixed(1)}) scale(${r.toFixed(3)})">
            <path d="M-18 -44C-20 -58 20 -58 18 -44L12 -6H-12Z" fill="#d99f62" stroke="${e}" stroke-width="3.8"/>
            <path d="M-8 -44C-8 -50 2 -50 2 -44L0 -14H-6Z" fill="#f3c88b"/>
            <rect x="-36" y="-8" width="72" height="22" rx="6" fill="#c8894c" stroke="${e}" stroke-width="3.8"/>
            <rect x="-32" y="14" width="64" height="12" rx="4" fill="#f2574c" stroke="${e}" stroke-width="3.5"/>
            <text x="0" y="8" text-anchor="middle" fill="#fffaf0" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">대리</text>
          </g>
        </svg>`}if(t===3){const t=8+n*64;return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
          <ellipse cx="110" cy="190" rx="84" ry="12" fill="#342520" opacity="0.28"/>
          <rect x="42" y="20" width="136" height="168" rx="8" fill="#ffd94d" stroke="${e}" stroke-width="4"/>
          <image href="${r.p(`mate.webp`)}" x="84" y="54" width="84" height="114" style="opacity:${(.35+n*.65).toFixed(2)}"/>
          <rect x="42" y="20" width="${Math.max(44,136-t).toFixed(1)}" height="168" rx="6" fill="#fbf7ef" stroke="${e}" stroke-width="4"/>
          <rect x="54" y="42" width="${Math.max(20,108-t).toFixed(1)}" height="56" rx="4" fill="#bfe5f3" stroke="${e}" stroke-width="3"/>
          <rect x="56" y="106" width="${Math.max(26,76-t*.4).toFixed(1)}" height="22" rx="5" fill="#62463c" stroke="${e}" stroke-width="2.5"/>
          <text x="${(56+Math.max(26,76-t*.4)/2).toFixed(1)}" y="121" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">팀장실</text>
          <circle cx="${(42+Math.max(44,136-t)-16).toFixed(1)}" cy="126" r="9" fill="#ff9d2b" stroke="${e}" stroke-width="3"/>
        </svg>`}if(t===4){return this.brassBellMic(n)}if(t===5){const t=16+n*74;const r=Math.ceil(n*4);return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
          <ellipse cx="110" cy="186" rx="86" ry="14" fill="#342520" opacity="0.28"/>
          <rect x="46" y="106" width="128" height="76" rx="12" fill="#fbf7ef" stroke="${e}" stroke-width="4"/>
          <rect x="58" y="118" width="104" height="32" rx="6" fill="${n>.9?`#2cc0a2`:`#62463c`}" stroke="${e}" stroke-width="3"/>
          <text x="110" y="139" text-anchor="middle" fill="#ffffff" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${n>.9?`결제 완료!`:n>.05?`긁는 중...`:`카드 대기`}</text>
          ${[0,1,2,3].map(t=>`<circle cx="${74+t*24}" cy="164" r="6" fill="${t<r?`#2cc0a2`:`#eedbb5`}" stroke="${e}" stroke-width="2.2"/>`).join(``)}
          <g transform="translate(${t.toFixed(1)} 36) rotate(${(-6+n*6).toFixed(1)})">
            <rect x="0" y="0" width="114" height="72" rx="10" fill="#62463c" stroke="${e}" stroke-width="4"/>
            <rect x="0" y="14" width="114" height="12" fill="#2c201b"/>
            <rect x="12" y="34" width="24" height="18" rx="4" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>
            <rect x="46" y="42" width="54" height="7" rx="3" fill="#ff9d2b"/>
            <text x="98" y="63" text-anchor="end" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">사장님 카드</text>
          </g>
        </svg>`}if(t===6){const t=Math.ceil(n*5);const r=[[110,34],[182,82],[156,162],[64,162],[38,82]];return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
          <ellipse cx="110" cy="184" rx="86" ry="14" fill="#342520" opacity="0.26"/>
          ${r.map(([n,r],i)=>`
            <circle cx="${n}" cy="${r}" r="20" fill="${i<t?`#2cc0a2`:`#855f51`}" stroke="${e}" stroke-width="3.5"/>
            <text x="${n}" y="${r+5}" text-anchor="middle" fill="#ffffff" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${i+1}</text>
          `).join(``)}
          <circle cx="110" cy="108" r="56" fill="#c8894c" stroke="${e}" stroke-width="4.5"/>
          <circle cx="110" cy="108" r="44" fill="#d99f62"/>
          <circle cx="110" cy="108" r="26" fill="${n>.1?`#ff9d2b`:`#ffd94d`}" stroke="${e}" stroke-width="3.5"/>
          <text x="110" y="113" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">전원</text>
        </svg>`}const a=148-n*54;const o=54+n*50;return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
        <ellipse cx="96" cy="188" rx="68" ry="12" fill="#342520" opacity="0.28"/>
        <image href="${r.p(`mate.webp`)}" x="26" y="20" width="128" height="168"/>
        <rect x="74" y="106" width="52" height="24" rx="6" fill="#ffd94d" fill-opacity="0.3" stroke="#ff9d2b" stroke-width="3" stroke-dasharray="6 4"/>
        <g transform="translate(${a.toFixed(1)} ${o.toFixed(1)}) rotate(${((1-n)*-14).toFixed(1)})">
          <rect x="-32" y="-15" width="64" height="30" rx="8" fill="#ffd94d" stroke="${e}" stroke-width="3.5"/>
          <rect x="-26" y="-10" width="52" height="7" rx="3" fill="#fff4d8"/>
          <text x="0" y="6" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">오른팔</text>
        </g>
      </svg>`},brassBellMic(t=0){const n=(t*9).toFixed(1);const r=t>.1?`#f2574c`:`#816c5e`;return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
        <ellipse cx="110" cy="186" rx="88" ry="15" fill="#342520" opacity="0.28"/>
        <rect x="30" y="156" width="160" height="26" rx="9" fill="#62463c" stroke="${e}" stroke-width="4"/>
        <rect x="34" y="158" width="152" height="8" rx="4" fill="#855f51"/>
        <path d="M156 156C166 112 162 72 146 52" fill="none" stroke="${e}" stroke-width="11" stroke-linecap="round"/>
        <path d="M156 156C166 112 162 72 146 52" fill="none" stroke="#816c5e" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(142 46) rotate(-24)">
          <rect x="-15" y="-22" width="30" height="40" rx="14" fill="#fbf7ef" stroke="${e}" stroke-width="3.5"/>
          <path d="M-12 -10H12M-13 -2H13M-12 6H12" stroke="${e}" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="0" cy="14" r="4" fill="${r}" stroke="${e}" stroke-width="2"/>
        </g>
        <path d="M40 156C40 100 66 72 106 72C146 72 172 100 172 156Z" fill="#ff9d2b" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M56 146C58 108 76 86 100 84C84 96 76 118 74 146Z" fill="#ffd94d"/>
        <path d="M138 86C156 100 165 124 166 152H144C144 126 140 102 132 88Z" fill="#d96d10"/>
        <path d="M40 156C40 100 66 72 106 72C146 72 172 100 172 156Z" fill="none" stroke="${e}" stroke-width="4"/>
        <g transform="translate(0 ${n})">
          <rect x="98" y="54" width="16" height="22" fill="#855f51" stroke="${e}" stroke-width="3.5"/>
          <rect x="82" y="42" width="48" height="16" rx="8" fill="#ffd94d" stroke="${e}" stroke-width="3.5"/>
          <rect x="88" y="46" width="22" height="5" rx="2.5" fill="#ffffff"/>
        </g>
        <rect x="74" y="162" width="64" height="14" rx="5" fill="${t>.05?`#f2574c`:`#2c201b`}" stroke="${e}" stroke-width="2"/>
        <text x="106" y="173" text-anchor="middle" fill="#ffffff" style="font:700 13px sans-serif">${t>.05?`ON AIR`:`STANDBY`}</text>
      </svg>`},building(t,n,r,i,a){const o=e=>t>=e;const s=556-r*408;const c=r>=.16&&r<.68;const l=r>=.68;const u=e=>e+Math.min(1,n)*26;const d=e=>e-Math.min(1,n)*26;const f=Math.min(20,Math.round(3+r*17));const p=[{y:136,floor:`20F`,room:`본부장실`,on:o(1),band:`#f5e2ba`,wall:`#fff8e8`,fl:`#d9b584`,rug:`#f2574c`,accent:`#ff9d2b`},{y:274,floor:`12F`,room:`업무실 · WC`,on:o(2),band:`#f6ecd7`,wall:`#fbf7ef`,fl:`#cbbfb7`,rug:`#2cc0a2`,accent:`#2cc0a2`},{y:412,floor:`7F`,room:`탕비실 · 카페`,on:o(3),band:`#f5e2ba`,wall:`#fff4d8`,fl:`#e2c696`,rug:`#ff9d2b`,accent:`#ff9d2b`},{y:550,floor:`3F`,room:`휴게실 · 냥방`,on:o(4),band:`#d2ede2`,wall:`#eef9f2`,fl:`#8fd4b2`,rug:`#f2574c`,accent:`#f2574c`}];const m=t=>{const n=t.on?t.band:`#553d34`;const r=t.on?t.wall:`#694b41`;const i=t.on?t.fl:`#48342c`;return`
          <rect x="20" y="${t.y}" width="350" height="132" fill="${r}" stroke="${e}" stroke-width="3"/>
          <rect x="20" y="${t.y}" width="350" height="24" fill="${n}"/>
          <rect x="20" y="${t.y+114}" width="350" height="18" fill="${i}"/>
          <path d="M20 ${t.y+114}H370" stroke="${e}" stroke-width="2.4"/>
          <path d="M78 ${t.y}H102V${t.y+7}A12 10 0 0 1 78 ${t.y+7}Z" fill="${t.on?`#ffd94d`:`#855f51`}" stroke="${e}" stroke-width="2.2"/>
          <path d="M288 ${t.y}H312V${t.y+7}A12 10 0 0 1 288 ${t.y+7}Z" fill="${t.on?`#ffd94d`:`#855f51`}" stroke="${e}" stroke-width="2.2"/>
        `};const h=t=>`
        <g transform="translate(26 ${t.y+6})">
          <rect x="0" y="0" width="118" height="22" rx="6" fill="#ffffff" stroke="${e}" stroke-width="2.2"/>
          <rect x="3" y="3" width="32" height="16" rx="4" fill="${t.on?`#62463c`:`#855f51`}"/>
          <text x="19" y="15" text-anchor="middle" fill="${t.on?`#ffd94d`:`#ffffff`}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${t.floor}</text>
          <text x="41" y="15" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${t.room}</text>
        </g>
      `;const g=[{img:`f1.webp`,x:5,y:23,w:30},{img:`f2.webp`,x:30,y:21,w:30},{img:`f3.webp`,x:55,y:23,w:30},{img:`f4.webp`,x:9,y:48,w:31},{img:`f7.webp`,x:34,y:46,w:31},{img:`dev-face.webp`,x:54,y:49,w:30},...l?[{img:`f6.webp`,x:24,y:66,w:30},{img:`lead-face.webp`,x:50,y:66,w:30}]:[]];return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <clipPath id="pwr-elev-clip">
            <rect x="5" y="21" width="80" height="71" rx="5"/>
          </clipPath>
        </defs>
        <!-- 배경 하늘 + 원경 본사 타워 + 구름 + 잔디 마당 (R5 스타일) -->
        <rect width="390" height="780" fill="#bfe5f3"/>
        <image href="${i.r5(`sky-bg.svg`)}" x="0" y="0" width="390" height="520" preserveAspectRatio="xMidYMin slice" opacity="0.95"/>
        <path d="M12 114h66a11 11 0 0 0-4-20a17 17 0 0 0-32-4a14 14 0 0 0-30 24Z" fill="#ffffff" stroke="${e}" stroke-width="2.4"/>
        <path d="M302 96h72a11 11 0 0 0-4-20a18 18 0 0 0-36-5a14 14 0 0 0-32 25Z" fill="#ffffff" stroke="${e}" stroke-width="2.4"/>

        <!-- 옥상 간판 + 처마 (360x640 상단 배지와 여유 확보) -->
        <path d="M138 128V114M252 128V114" stroke="${e}" stroke-width="6"/>
        <rect x="116" y="84" width="158" height="34" rx="9" fill="#fff4d8" stroke="${e}" stroke-width="3.2"/>
        <rect x="120" y="87" width="150" height="7" rx="3.5" fill="#ffffff"/>
        <text x="195" y="108" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:18px;font-weight:700">우리 회사 본사</text>
        <rect x="12" y="124" width="366" height="10" rx="4" fill="#fbf7ef" stroke="${e}" stroke-width="3.5"/>

        <!-- 건물 외벽 틀 -->
        <rect x="14" y="132" width="362" height="560" rx="8" fill="#342520" stroke="${e}" stroke-width="4.5"/>

        <!-- 4개 층 단면 기본 껍질 -->
        ${p.map(m).join(``)}

        <!-- === 20F 본부장실 (호두나무 책상 + 모니터 + 노을 창문 + 트로피 진열 + 화분 + 놋쇠 종 + 주인공) === -->
        <rect x="262" y="156" width="96" height="44" rx="5" fill="#ffe1b0" stroke="${e}" stroke-width="2.4"/>
        <rect x="264" y="182" width="92" height="16" fill="#ffbe76"/>
        <path d="M310 156V200M262 178H358" stroke="${e}" stroke-width="2"/>
        <rect x="26" y="246" width="114" height="8" rx="4" fill="#f2574c" stroke="${e}" stroke-width="1.8"/>
        <image href="${i.r5(`desk.webp`)}" x="26" y="212" width="66" height="42"/>
        <image href="${i.r5(`mon.webp`)}" x="34" y="190" width="36" height="32"/>
        <image href="${i.r5(`plant1.webp`)}" x="328" y="204" width="38" height="48"/>
        <rect x="252" y="206" width="44" height="24" rx="4" fill="#c98a52" stroke="${e}" stroke-width="2"/>
        <image href="${i.r5(`ic-trophy.webp`)}" x="260" y="208" width="24" height="20"/>
        <!-- 종 울림 파동! (층 배지 아래쪽으로 깔끔하게) -->
        <circle cx="118" cy="216" r="${16+t*7}" fill="none" stroke="#ff9d2b" stroke-width="4" opacity="${Math.max(.22,.9-r*.45)}"/>
        <circle cx="118" cy="216" r="${28+t*10}" fill="none" stroke="#ffd94d" stroke-width="3" opacity="${Math.max(.16,.72-r*.45)}"/>
        <image href="${i.p(`k-bell.webp`)}" x="96" y="194" width="42" height="42"/>
        ${a?a.svg(`idle`,48,178,68,76,i,`hero.webp`):`<image href="${i.p(`hero.webp`)}" x="48" y="178" width="68" height="76"/>`}
        ${this.runnerSprite(i.r5(`m8.webp`),d(314),254,48,66,-1,n,.4)}

        <!-- === 12F 업무실 · WC (화장실 문 + 책장 + 책상 + 듀얼모니터 + 화분 + 손그림 직원 둘 m3, m4) === -->
        <rect x="26" y="316" width="36" height="72" rx="4" fill="#eedbb5" stroke="${e}" stroke-width="2.4"/>
        <text x="44" y="346" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">WC</text>
        <circle cx="54" cy="358" r="3" fill="#ff9d2b" stroke="${e}" stroke-width="1.4"/>
        <image href="${i.r5(`desk.webp`)}" x="68" y="352" width="56" height="36"/>
        <image href="${i.r5(`mon.webp`)}" x="76" y="330" width="34" height="28"/>
        <image href="${i.r5(`bookshelf.svg`)}" x="256" y="312" width="58" height="44"/>
        <image href="${i.r5(`plant2.webp`)}" x="330" y="344" width="34" height="44"/>
        <rect x="256" y="384" width="84" height="7" rx="3.5" fill="#2cc0a2" stroke="${e}" stroke-width="1.8"/>
        ${this.runnerSprite(i.r5(`m3.webp`),u(80),392,48,66,1,n,.9)}
        ${this.runnerSprite(i.r5(`m4.webp`),d(316),392,48,66,-1,n,2.1)}
        ${n>.16?this.miniBub(306,298,`잠깐만요!!`,`#ffffff`):``}

        <!-- === 7F 탕비실 · 카페 (커피머신 + 원두선반 + 택배상자 + 다육이 + 창문 + 손그림 직원 둘 lead, m1) === -->
        <rect x="262" y="438" width="44" height="32" rx="4" fill="#bfe5f3" stroke="${e}" stroke-width="2.2"/>
        <path d="M284 438V470M262 454H306" stroke="${e}" stroke-width="1.8"/>
        <rect x="26" y="492" width="66" height="34" rx="4" fill="#c98a52" stroke="${e}" stroke-width="2.2"/>
        <image href="${i.p(`k-coffee.webp`)}" x="30" y="458" width="38" height="36"/>
        <image href="${i.r5(`ic-coffee.webp`)}" x="64" y="468" width="24" height="24"/>
        <image href="${i.r5(`boxes.webp`)}" x="326" y="472" width="38" height="54"/>
        <image href="${i.r5(`succ.webp`)}" x="256" y="494" width="28" height="32"/>
        <rect x="34" y="522" width="96" height="7" rx="3.5" fill="#ff9d2b" stroke="${e}" stroke-width="1.8"/>
        ${this.runnerSprite(i.r5(`lead.webp`),u(80),530,54,64,1,n,1.5)}
        ${this.runnerSprite(i.r5(`m1.webp`),d(316),530,48,66,-1,n,2.8)}
        ${n>.1?this.miniBub(317,436,`커피째 뛰어!!`,`#fff4d8`):``}

        <!-- === 3F 휴게실 · 고양이 방 (낮잠 쿠션 + 냥이 + 어항 + 화분 + 수면모자 m7 + 오리모자 m2) === -->
        <rect x="260" y="576" width="44" height="32" rx="4" fill="#bfe5f3" stroke="${e}" stroke-width="2.2"/>
        <path d="M282 576V608M260 592H304" stroke="${e}" stroke-width="1.8"/>
        <rect x="30" y="658" width="102" height="8" rx="4" fill="#f2574c" stroke="${e}" stroke-width="1.8"/>
        <image href="${i.p(`k-nap.webp`)}" x="26" y="622" width="46" height="40"/>
        <image href="${i.r5(`cat.webp`)}" x="322" y="622" width="40" height="44"/>
        <image href="${i.r5(`fish.webp`)}" x="258" y="626" width="42" height="38"/>
        <image href="${i.r5(`plant1.webp`)}" x="306" y="592" width="26" height="34"/>
        ${this.runnerSprite(i.r5(`m7.webp`),u(82),668,48,66,1,n,.3)}
        ${this.runnerSprite(i.r5(`m2.webp`),d(312),668,48,66,-1,n,1.9)}
        ${n>.04?this.miniBub(306,574,`어?! 회의?!`,`#ffffff`):``}

        <!-- 층 이름표 최상단(파동/소품 가림 0!) -->
        ${p.map(h).join(``)}

        <!-- === 중앙 유리 승강기 샤프트 (R5 스타일 + 만원 손그림 얼굴 + 문 끼임 개그!) === -->
        <rect x="148" y="136" width="94" height="546" fill="#d9eef7" stroke="${e}" stroke-width="3.5"/>
        <rect x="150" y="136" width="38" height="546" fill="#eef9fd" opacity="0.55"/>
        <path d="M195 136V682" stroke="#816c5e" stroke-width="2" stroke-dasharray="7 6"/>
        <path d="M158 148V676M232 148V676" stroke="#9ec6d8" stroke-width="1.6" stroke-dasharray="2 18"/>

        <!-- 움직이는 승강기 칸 -->
        <g transform="translate(150 ${s.toFixed(1)})">
          <!-- 본체 틀 -->
          <rect x="0" y="0" width="90" height="98" rx="8" fill="#ffd94d" stroke="${e}" stroke-width="3.5"/>
          <!-- 층수 전광판 -->
          <rect x="5" y="4" width="80" height="15" rx="4" fill="${e}"/>
          <text x="45" y="15" text-anchor="middle" fill="${c?`#ff9184`:`#ffd94d`}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${r>.88?`20F 띵동!`:c?`삐- 정원 주의!`:`▲ ${f}F 직행`}</text>
          <!-- 내부 창 배경 -->
          <rect x="5" y="21" width="80" height="71" rx="5" fill="#fff8e8" stroke="${e}" stroke-width="2"/>
          <!-- 꽉 낀 실제 손그림 얼굴들! -->
          <g clip-path="url(#pwr-elev-clip)">
            ${g.map(e=>`<image href="${i.r5(e.img)}" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.w}" preserveAspectRatio="xMidYMid slice"/>`).join(``)}
            <!-- 살짝 반닫히는 유리 문짝 (개그 구간에는 오른쪽에 걸려 덜 닫힘!) -->
            ${c?`
              <rect x="5" y="21" width="22" height="71" fill="#eedbb5" fill-opacity="0.72" stroke="${e}" stroke-width="2.2"/>
              <rect x="65" y="21" width="20" height="71" fill="#eedbb5" fill-opacity="0.72" stroke="${e}" stroke-width="2.2"/>
            `:`
              <path d="M10 26L22 38M10 38L18 46" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            `}
          </g>
          <!-- 승강기 문 끼임 개그: 문이 안 닫혀 m6이 온몸으로 밀어 넣는 순간!! -->
          ${c?`
            <g transform="translate(94 82) rotate(-14)">
              <image href="${i.r5(`m6.webp`)}" x="-24" y="-62" width="50" height="66"/>
            </g>
            <!-- 식은땀 물방울(이모지 금지, 납작 벡터) + 끼임 충격선 -->
            <path d="M74 34L66 28M76 46L66 46M74 58L66 64" stroke="#f2574c" stroke-width="3" stroke-linecap="round"/>
            <path d="M116 24C120 30 120 35 116 35C112 35 112 30 116 24Z" fill="#74e0c8" stroke="${e}" stroke-width="1.8"/>
            <g transform="translate(45 -18)">
              <rect x="-58" y="-14" width="116" height="27" rx="10" fill="#fff4d8" stroke="${e}" stroke-width="2.6"/>
              <text x="0" y="5" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">문 좀! 끼었어요!!</text>
            </g>
          `:``}
        </g>

        <!-- 바닥 마당 잔디 + 우편함 + 정문 계단(하단 자막 말풍선과 겹치는 글자 없음!) -->
        <rect x="0" y="692" width="390" height="88" fill="#74d6a6"/>
        <path d="M0 692H390" stroke="${e}" stroke-width="4"/>
        <rect x="150" y="684" width="90" height="12" rx="3" fill="#fbf7ef" stroke="${e}" stroke-width="2.6"/>
        <rect x="136" y="694" width="118" height="10" rx="3" fill="#f6ecd7" stroke="${e}" stroke-width="2.6"/>
        <image href="${i.r5(`mailbox.svg`)}" x="340" y="656" width="38" height="46"/>
      </svg>`},conference(t,n,r,i){const a=t===`empty`?Math.min(1,n*1.4):1;const o=t!==`empty`;const s=t===`sit`||t===`silence`||t===`start`;const c=t===`silence`;const l=t===`start`;const u=[356,450,544,638];const d=[`m1.webp`,`m3.webp`,`dev.webp`,`m2.webp`];const f=[`m4.webp`,`m5.webp`,`m8.webp`,`lead.webp`];const p=(i,o,c,l,u)=>{const d=a>u*.16;if(!d)return``;const f=Math.min(1,(a-u*.16)/.25);const p=(1-f)*l*78;const m=s?l*12:0;const h=s?-6:0;const g=l<0?1:-1;return`<g transform="translate(${(i+p).toFixed(1)} ${(o+h).toFixed(1)})">
          <!-- 의자 등받이 -->
          <rect x="${l<0?-40:12}" y="-42" width="28" height="62" rx="10" fill="#62463c" stroke="${e}" stroke-width="3.2"/>
          <rect x="${l<0?-34:18}" y="-34" width="16" height="44" rx="6" fill="#855f51"/>
          <!-- 실제 손그림 팀원! -->
          <g transform="rotate(${m}) scale(${g} 1)">
            <image href="${r.r5(c)}" x="-36" y="-58" width="72" height="84" preserveAspectRatio="xMidYMax meet"/>
          </g>
          ${t===`sit`&&n>=.45?`
            <!-- 동시에 고개 돌리는 놀람/집중 말풍선(!) -->
            <g transform="translate(${l<0?30:-30} -60)">
              <circle cx="0" cy="0" r="13" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>
              <text x="0" y="5" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">!!</text>
            </g>
          `:t===`sit`?`
            <path d="M${l<0?22:-22} -54L${l<0?33:-33} -63M${l<0?27:-27} -42L${l<0?38:-38} -44" stroke="#ff9d2b" stroke-width="3.5" stroke-linecap="round"/>
          `:``}
        </g>`};const m=o?248:180;const h=t===`sit`?Math.sin(Math.min(1,n)*Math.PI)*5:0;const g=t===`sit`?Math.sin(n*Math.PI*2)*2.5:0;const _=148+Math.min(1,n)*56;const v=398+Math.sin(Math.min(1,n)*Math.PI*3)*(n<.35?-10:-2);const y=-18+Math.min(1,n)*140;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- 20층 노을 회의실 벽 + 큰 파노라마 창 -->
        <rect width="390" height="780" fill="#fbf6ea"/>
        <rect x="0" y="0" width="390" height="74" fill="#f0e4c9"/>
        <rect x="18" y="68" width="354" height="148" rx="10" fill="#ffe1b0" stroke="${e}" stroke-width="4"/>
        <rect x="20" y="148" width="350" height="66" fill="#ffbe76"/>
        <path d="M32 214V160H64V214M74 214V136H112V214M124 214V168H154V214M236 214V152H272V214M282 214V132H324V214M334 214V168H360V214" fill="#816c5e" stroke="${e}" stroke-width="2.5"/>
        <path d="M136 68V216M254 68V216" stroke="${e}" stroke-width="3.5"/>

        <!-- 바닥 -->
        <rect x="0" y="216" width="390" height="564" fill="#f6ecd7"/>
        <path d="M0 216H390" stroke="${e}" stroke-width="4"/>
        <path d="M0 326H390M0 446H390M0 566H390M0 686H390" stroke="#efdebc" stroke-width="2"/>
        <!-- 양옆 큰 관엽 화분 (R5 손그림) -->
        <image href="${r.r5(`plant1.webp`)}" x="10" y="168" width="54" height="68"/>
        <image href="${r.r5(`plant2.webp`)}" x="326" y="168" width="54" height="68"/>

        <!-- 상석 황금 스포트라이트 + 시작 시 빛줄기 -->
        <ellipse cx="195" cy="242" rx="${o?98:74}" ry="${o?48:34}" fill="#ffd94d" opacity="${l?`0.68`:o?`0.52`:`0.38`}"/>
        ${l?`<path d="M195 104L222 184L296 146L252 216L324 242L252 268L296 334L222 296L195 362L168 296L94 334L138 268L66 242L138 216L94 146L168 184Z" fill="#ffd94d" opacity="0.48" stroke="#ff9d2b" stroke-width="3"/>`:``}

        <!-- 웅장한 상석 가죽 의자 (앉는 순간 삐걱 기울어짐!) -->
        <g transform="translate(195 ${(242+h*.4).toFixed(1)}) rotate(${g.toFixed(1)})">
          <rect x="-46" y="-80" width="92" height="96" rx="18" fill="#62463c" stroke="${e}" stroke-width="4.5"/>
          <rect x="-35" y="-68" width="70" height="68" rx="11" fill="#855f51"/>
          <rect x="-26" y="-62" width="52" height="10" rx="5" fill="#ffd94d" stroke="${e}" stroke-width="2.2"/>
          <rect x="-58" y="-22" width="16" height="44" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
          <rect x="42" y="-22" width="16" height="44" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
        </g>

        <!-- 상석에 크게 앉은 주인공! -->
        <g transform="translate(195 ${(m+h).toFixed(1)})" style="opacity:${o?1:0}">
          ${i?i.svg(l?`win`:`idle`,-74,-124,148,158,r,l?`hero-win.webp`:`hero.webp`):`<image href="${r.p(l?`hero-win.webp`:`hero.webp`)}" x="-74" y="-124" width="148" height="158"/>`}
        </g>

        <!-- 의자 삐걱 만화 효과음 (앉는 순간!) -->
        ${t===`sit`?WORD2(`
          <g transform="translate(292 184) rotate(8)">
            <rect x="-44" y="-20" width="88" height="38" rx="12" fill="#fff4d8" stroke="${e}" stroke-width="3.5"/>
            <text x="0" y="7" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-ft);font-size:22px">삐걱—</text>
          </g>
          <path d="M254 202L272 192M256 218L276 216" stroke="#f2574c" stroke-width="3.5" stroke-linecap="round"/>
        `):``}

        <!-- 호두나무 긴 회의 탁자 -->
        <rect x="92" y="276" width="206" height="428" rx="22" fill="#c8894c" stroke="${e}" stroke-width="5"/>
        <rect x="104" y="288" width="182" height="396" rx="14" fill="#d99f62"/>
        <!-- 본부장 명패 + 놋쇠 종 -->
        <rect x="136" y="294" width="118" height="30" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.2"/>
        <text x="195" y="315" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">본 부 장</text>
        <image href="${r.p(`k-bell.webp`)}" x="252" y="286" width="38" height="38"/>

        <!-- 탁자 위 노트북·서류·커피잔 -->
        ${u.map((t,n)=>`
          <rect x="112" y="${t-16}" width="28" height="34" rx="4" fill="#ffffff" stroke="${e}" stroke-width="2.2"/>
          <path d="M117 ${t-6}H134M117 ${t+3}H131" stroke="#cbbfb7" stroke-width="2.2"/>
          <rect x="250" y="${t-16}" width="28" height="34" rx="4" fill="#ffffff" stroke="${e}" stroke-width="2.2"/>
          <path d="M255 ${t-6}H272M255 ${t+3}H269" stroke="#cbbfb7" stroke-width="2.2"/>
          ${n===0?`<circle cx="154" cy="${t+2}" r="9.5" fill="#ffffff" stroke="${e}" stroke-width="2"/><circle cx="154" cy="${t+2}" r="5.5" fill="#7c4f2b"/>`:``}
          ${n===2?`<circle cx="236" cy="${t}" r="9.5" fill="#ffffff" stroke="${e}" stroke-width="2"/><circle cx="236" cy="${t}" r="5.5" fill="#7c4f2b"/>`:``}
        `).join(``)}

        <!-- 0.6초 정적 속 떨어져 구르는 볼펜! (톡... 데구르르) -->
        ${c?`
          <path d="M142 396Q166 408 196 398" fill="none" stroke="#945d2a" stroke-width="2.6" stroke-dasharray="5 4"/>
          <g transform="translate(${_.toFixed(1)} ${v.toFixed(1)}) rotate(${y.toFixed(1)})">
            <rect x="-24" y="-5" width="44" height="10" rx="4" fill="#62463c" stroke="${e}" stroke-width="2.5"/>
            <path d="M20 -5L30 0L20 5Z" fill="#ffd94d" stroke="${e}" stroke-width="2.2"/>
            <rect x="-18" y="-3" width="16" height="4" rx="2" fill="#f2574c"/>
          </g>
          <g transform="translate(195 452)">
            <rect x="-66" y="-17" width="132" height="34" rx="11" fill="#ffffff" stroke="${e}" stroke-width="3"/>
            <text x="0" y="6" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">톡... 데구르르</text>
          </g>
        `:``}

        <!-- 양옆 8명 실제 손그림 팀원들! -->
        ${u.map((e,t)=>p(62,e,d[t],-1,t)+p(328,e,f[t],1,t)).join(``)}

        <!-- 모두 동시에 상석을 바라보는 짧은 집중선 (탁자 위 서류 안 가림) -->
        ${t===`sit`||l?`<g stroke="#ff9d2b" stroke-width="4" stroke-linecap="round" opacity="0.9">
          <path d="M112 184L134 198M278 184L256 198M104 234L126 238M286 234L264 238"/>
        </g>`:``}
      </svg>`},battleDemo(t,n,r,i){const a=[{img:`boss-sv.webp`,x0:298,y0:472,x1:274,y1:472,w:112},{img:`lockmob.webp`,x0:244,y0:416,x1:230,y1:422,w:86},{img:`pile.webp`,x0:344,y0:426,x1:318,y1:432,w:92},{img:`pile.webp`,x0:244,y0:544,x1:226,y1:536,w:94},{img:`lockmob.webp`,x0:344,y0:548,x1:316,y1:538,w:88}];const o=t===`pull`?Math.min(1,n):1;const s=t===`fly`?Math.min(1,n):0;const c=t===`hit`?Math.min(1,n):0;const l=t===`hit`&&c>.45?Math.sin(c*42)*5:0;const u=window.PWR_BG_MAP?.[4]?r.bg(window.PWR_BG_MAP[4]):r.art(`scene-office.svg`);return WORD2(`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- 실제 게임 사무실 배경 (scene-office.svg) + 바닥 연장 -->
        <rect width="390" height="780" fill="#c3e3ec"/>
        <rect x="0" y="0" width="390" height="204" fill="#f0e4c9"/>
        <image href="${u}" x="0" y="152" width="390" height="517" preserveAspectRatio="xMidYMid slice"/>
        <!-- 바닥 원근선 -->
        <rect x="0" y="666" width="390" height="114" fill="#c3e3ec"/>
        <path d="M0 722H390" stroke="#a3ccd9" stroke-width="2.5"/>
        <g transform="translate(0 84)">

        <!-- 오른쪽 절반 소집 집중 구역 -->
        <ellipse cx="274" cy="518" rx="106" ry="68" fill="#ffd94d" fill-opacity="0.44" stroke="#ff9d2b" stroke-width="5" stroke-dasharray="14 8"/>

        <!-- 소집 파동(의자째 끌려오는 궤적) -->
        ${t===`pull`?`
          <circle cx="102" cy="488" r="${56+o*230}" fill="none" stroke="#ff9d2b" stroke-width="7" opacity="${(1-o*.6).toFixed(2)}"/>
          <circle cx="102" cy="488" r="${28+o*165}" fill="none" stroke="#ffd94d" stroke-width="5" opacity="${(1-o*.6).toFixed(2)}"/>
          <path d="M356 440Q308 446 270 456M364 530Q316 524 274 516" fill="none" stroke="#ff9d2b" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 7"/>
        `:``}

        <!-- 결정타 멈칫 순간: 뒤쪽 거대한 별 폭발! -->
        ${t===`hit`?`
          <g transform="translate(268 476)">
            <path d="M0 -148L36 -54L126 -108L72 -26L154 6L70 38L122 118L34 66L0 148L-36 66L-122 118L-72 38L-154 6L-72 -26L-126 -108L-36 -54Z" fill="#ffd94d" stroke="${e}" stroke-width="5.5" stroke-linejoin="round"/>
            <path d="M0 -104L24 -38L88 -74L50 -16L108 6L50 28L84 82L24 46L0 104L-24 46L-84 82L-50 28L-108 6L-50 -16L-88 -74L-24 -38Z" fill="#ff9d2b" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="56" fill="#ffffff" stroke="${e}" stroke-width="3.5"/>
          </g>
        `:``}

        <!-- 주인공 1.6배 크기! (192x206 — 묵직한 존재감) -->
        <g transform="translate(${t===`hit`?116:92} 508) rotate(${t===`hit`?6:0})">
          <ellipse cx="0" cy="76" rx="64" ry="16" fill="#342520" opacity="0.24"/>
          ${i?i.svg(t===`fly`?`win`:t===`hit`?`hit`:`idle`,-96,-128,192,206,r,t===`fly`?`hero-win.webp`:`hero.webp`):`<image href="${r.p(t===`fly`?`hero-win.webp`:`hero.webp`)}" x="-96" y="-128" width="192" height="206"/>`}
        </g>

        <!-- 오른쪽 절반을 꽉 채운 사무실 적 5명 (의자째 끌려옴 → 멈칫 압축 → 일제히 날아감!) -->
        ${a.map((e,n)=>{let i=e.x0+(e.x1-e.x0)*o;let a=e.y0+(e.y1-e.y0)*o;let c=t===`hit`?n%2?12:-10:0;let u=1,d=1;if(t===`hit`){i+=(n%2?1:-1)*l;u=.92;d=1.06}if(t===`fly`){i+=s*(145+n*28);a-=s*(160+n%3*48)-s*s*110;c=s*(200+n*55)}return`<g transform="translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${c.toFixed(1)}) scale(${u} ${d})">
            <ellipse cx="0" cy="${(e.w*.44).toFixed(1)}" rx="${(e.w*.42).toFixed(1)}" ry="9" fill="#342520" opacity="0.22"/>
            <image href="${r.p(`k-chair.webp`)}" x="${(-e.w*.48).toFixed(1)}" y="${(-e.w*.14).toFixed(1)}" width="${(e.w*.96).toFixed(1)}" height="${(e.w*.96).toFixed(1)}"/>
            <image href="${r.p(e.img)}" x="${(-e.w*.52).toFixed(1)}" y="${(-e.w*.88).toFixed(1)}" width="${(e.w*1.04).toFixed(1)}" height="${(e.w*1.04).toFixed(1)}"/>
          </g>`}).join(``)}

        <!-- 결정타 호선 일격 + 큰 별 파편 (적 5마리가 다 보이도록 날렵하게!) -->
        ${t===`hit`?`
          <path d="M144 374C226 364 304 398 346 470C302 422 230 398 156 402Z" fill="#ffd94d" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M156 488C234 484 308 524 344 586C300 544 232 518 164 516Z" fill="#ff9d2b" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M192 374L204 344L216 374L246 386L216 398L204 428L192 398L162 386Z" fill="#ffffff" stroke="${e}" stroke-width="3.5"/>
          <path d="M338 552L347 530L356 552L378 561L356 570L347 592L338 570L316 561Z" fill="#ffffff" stroke="${e}" stroke-width="3"/>
        `:``}
        </g>
      </svg>`)},officeBg(e,t=88){return`
        <rect width="390" height="780" fill="#c3e3ec"/>
        <rect x="0" y="0" width="390" height="${120+t}" fill="#f0e4c9"/>
        <image href="${e.art(`scene-office.svg`)}" x="0" y="${68+t}" width="390" height="517" preserveAspectRatio="xMidYMid slice"/>
        <rect x="0" y="${582+t}" width="390" height="${198-t}" fill="#c3e3ec"/>
        <path d="M0 ${640+t}H390" stroke="#a3ccd9" stroke-width="2.5"/>
      `},skyRoom(t){return`
        <rect width="390" height="780" fill="#fbf6ea"/>
        <rect width="390" height="150" fill="#f0e4c9"/>
        <rect x="-8" y="150" width="406" height="226" fill="#bfe5f3" stroke="${e}" stroke-width="4"/>
        <path d="M26 226h84a13 13 0 0 0-5-24a20 20 0 0 0-38-6a16 16 0 0 0-41 30Z" fill="#ffffff" stroke="${e}" stroke-width="2.5"/>
        <path d="M276 214h92a13 13 0 0 0-5-24a20 20 0 0 0-40-6a16 16 0 0 0-47 30Z" fill="#ffffff" stroke="${e}" stroke-width="2.5"/>
        <path d="M0 374V338H34V350H62V322H104V346H140V332H176V374ZM214 374V336H246V348H282V318H322V344H352V330H390V374Z" fill="#8fc4da" stroke="${e}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M130 150V376M260 150V376" stroke="${e}" stroke-width="4"/>
        <rect x="0" y="376" width="390" height="404" fill="#f6ecd7"/>
        <path d="M0 376H390" stroke="${e}" stroke-width="4"/>
        <path d="M0 640H390M0 720H390" stroke="#efdebc" stroke-width="2.5"/>
        <rect x="${195-(t.length*8+22)}" y="164" width="${t.length*16+44}" height="38" rx="10" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
        <text x="195" y="189" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:17px;font-weight:700">${t}</text>
      `},rank1Story(t,n,r,i){const a=t>.62?3:t>.3?2:1;const o=r?.totalGold>0?`+${g(r.totalGold)} 골드`:``;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="390" height="780" fill="#fbf7ef"/>
        <rect x="0" y="596" width="390" height="184" fill="#c8894c"/>
        <path d="M0 596H390" stroke="${e}" stroke-width="4"/>
        <g transform="translate(0 56)">
        <rect x="46" y="138" width="298" height="392" rx="28" fill="#62463c" stroke="${e}" stroke-width="5"/>
        <rect x="60" y="166" width="270" height="340" rx="16" fill="#f7efde" stroke="${e}" stroke-width="3"/>
        <rect x="60" y="166" width="270" height="42" rx="14" fill="#2cc0a2" stroke="${e}" stroke-width="3"/>
        <text x="195" y="193" text-anchor="middle" fill="#ffffff" style="font-family:var(--pwr-fb);font-size:17px;font-weight:700">우리 가족 단체방 (4)</text>
        <g transform="translate(76 226)">
          <text x="0" y="12" fill="#816c5e" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">엄마</text>
          <rect x="0" y="18" width="204" height="44" rx="12" fill="#ffffff" stroke="${e}" stroke-width="2.5"/>
          <text x="12" y="45" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">${window.HERO22?.isF?.()?`우리 딸`:`우리 아들`} 정규직 첫 월급!!</text>
        </g>
        ${a>=2?`<g transform="translate(76 304)">
          <text x="0" y="12" fill="#816c5e" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">아빠</text>
          <rect x="0" y="18" width="188" height="44" rx="12" fill="#ffffff" stroke="${e}" stroke-width="2.5"/>
          <text x="12" y="45" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">오늘 저녁은 삼겹살이다!</text>
        </g>`:``}
        ${a>=3?`<g transform="translate(114 388)">
          <rect x="0" y="0" width="200" height="50" rx="12" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>
          <text x="12" y="21" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">어머니... 저도 아직</text>
          <text x="12" y="39" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">통장은 못 봤어요!</text>
        </g>`:``}
        <image href="${n.p(`paybag.webp`)}" x="48" y="544" width="96" height="96"/>
        ${o?`<g transform="translate(96 540)">
          <rect x="-66" y="-16" width="132" height="32" rx="10" fill="#ffd94d" stroke="${e}" stroke-width="3"/>
          <text x="0" y="6" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">${y(o)}</text>
        </g>`:``}
        ${i?i.svg(`win`,196,488,154,172,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="196" y="488" width="154" height="172"/>`}
        </g>
      </svg>`},rank1Battle(t,n,r,i){const a=t>.35;const o=t>.68;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        <g transform="translate(${a?128:96} 486)">
          <ellipse cx="0" cy="64" rx="56" ry="14" fill="#342520" opacity="0.22"/>
          ${i?i.svg(o?`win`:a?`hit`:`idle`,-82,-110,164,176,n,o?`hero-win.webp`:`hero.webp`):`<image href="${n.p(o?`hero-win.webp`:`hero.webp`)}" x="-82" y="-110" width="164" height="176"/>`}
        </g>
        <g transform="translate(${o?346:268} ${o?340:486}) rotate(${o?44:0})">
          <image href="${n.p(`pile.webp`)}" x="-64" y="-88" width="128" height="128"/>
        </g>
        ${a&&!o?`<path d="M154 408C214 386 276 416 296 488C262 444 216 432 162 444Z" fill="#74e0c8" stroke="${e}" stroke-width="4"/>`:``}
        </g>
      </svg>`},rank2Story(t,n,r,i){const a=t>.38;const o=r?.waitRows?.length?r.waitRows:[{name:`기계 전구`,beforeText:`대기 중인 일`,afterMs:0,afterText:`0초`,pct:.35}];const s=o.length===1?[300]:o.length===2?[250,360]:[210,310,410];return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        ${o.map((t,n)=>{const r=n===0;const i=a&&r;const c=i?6:0;const l=i?-3:0;const u=o.length===1?92:68;const d=Math.round(88*(t.pct||.35));const f=t.afterMs<=0?`즉시 완료! 0초`:`단축 완료! ${t.afterText} 남음`;return`<g transform="translate(195 ${s[n]+c}) rotate(${l})">
            <rect x="-152" y="${(-u/2).toFixed(1)}" width="304" height="${u}" rx="14" fill="#ffffff" stroke="${e}" stroke-width="3.5"/>
            <text x="-132" y="-4" fill="${e}" style="font-family:var(--pwr-fb);font-size:17px;font-weight:700">${y(t.name)}</text>
            <text x="-132" y="21" fill="${i?`#138370`:`#f2574c`}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">${y(i?f:t.beforeText)}</text>
            ${i?`<g transform="translate(96 0) rotate(-10)">
              <rect x="-44" y="-22" width="88" height="44" rx="8" fill="#fff4d8" stroke="#f2574c" stroke-width="4"/>
              <text x="0" y="6" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">확인 완료</text>
            </g>`:`<rect x="46" y="-10" width="88" height="20" rx="10" fill="#f6ecd7" stroke="${e}" stroke-width="2.5"/><rect x="46" y="-10" width="${Math.max(12,d)}" height="20" rx="10" fill="#ff9d2b"/>`}
          </g>`}).join(``)}
        <image href="${n.r5(`dev.webp`)}" x="42" y="510" width="102" height="122"/>
        ${i?i.svg(`win`,214,488,144,156,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="214" y="488" width="144" height="156"/>`}
        ${a?this.miniBub(112,496,`대리님 선에서 끝?!`,`#fff4d8`):``}
        </g>
      </svg>`},rank2Battle(e,t,n,r){const i=e>.36;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(t)}
        <g transform="translate(0 88)">
        <g transform="translate(96 496)">
          ${r?r.svg(i?`win`:`idle`,-80,-108,160,174,t,i?`hero-win.webp`:`hero.webp`):`<image href="${t.p(i?`hero-win.webp`:`hero.webp`)}" x="-80" y="-108" width="160" height="174"/>`}
        </g>
        <g transform="translate(274 ${i?520:486}) scale(1 ${i?.58:1})">
          <image href="${t.p(`lockmob.webp`)}" x="-64" y="-82" width="128" height="128"/>
        </g>
        ${i?`<g transform="translate(270 436) rotate(-10)">
          <rect x="-72" y="-34" width="144" height="68" rx="14" fill="#ffffff" stroke="#f2574c" stroke-width="6"/>
          <text x="0" y="10" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-ft);font-size:28px">확인 완료!</text>
        </g>`:`<image href="${t.p(`stamp-obj.webp`)}" x="224" y="280" width="104" height="104"/>`}
        </g>
      </svg>`},rank3Story(t,n,r,i){const a=Math.min(1,t/.55);const o=-30+a*126;const s=420-a*126;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        <rect x="108" y="138" width="174" height="36" rx="10" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
        <text x="195" y="162" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:17px;font-weight:700">12층 · 우리 팀</text>
        <g transform="translate(-29 -73) scale(1.15)">
        <g transform="translate(${o.toFixed(1)} 478)">
          <image href="${n.p(`mate.webp`)}" x="-52" y="-76" width="104" height="122"/>
        </g>
        <g transform="translate(195 490)">
          ${i?i.svg(`win`,-66,-92,132,142,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="-66" y="-92" width="132" height="142"/>`}
        </g>
        <g transform="translate(${s.toFixed(1)} 482)">
          <image href="${n.r5(`dev.webp`)}" x="-52" y="-76" width="104" height="122"/>
        </g>
        </g>
        ${t>.55?this.miniBub(98,368,`잘 부탁해요!`,`#e5fbf5`)+this.miniBub(292,368,`이제 혼자 아니에요!`,`#fff4d8`):``}
        </g>
      </svg>`},rank3Battle(e,t,n,r){const i=e>.35;const a=e>.68;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(t)}
        <g transform="translate(0 88)">
        <image href="${t.p(`mate.webp`)}" x="4" y="392" width="88" height="106"/>
        ${r?r.svg(a?`win`:i?`hit`:`idle`,64,378,132,144,t,`hero.webp`):`<image href="${t.p(`hero.webp`)}" x="64" y="378" width="132" height="144"/>`}
        <image href="${t.r5(`dev.webp`)}" x="20" y="486" width="88" height="106"/>
        ${i&&!a?`
          <image href="${t.p(`k-plane.webp`)}" x="178" y="378" width="46" height="46"/>
          <image href="${t.p(`k-memo.webp`)}" x="190" y="446" width="44" height="44"/>
          <image href="${t.p(`k-coffee.webp`)}" x="182" y="498" width="44" height="44"/>
        `:``}
        <g transform="translate(${a?360:292} ${a?344:476}) rotate(${a?38:0})">
          <image href="${t.p(`boss-sv.webp`)}" x="-66" y="-86" width="132" height="140"/>
        </g>
        </g>
      </svg>`},rank5Story(e,t,n,r){const i=e>.12;const a=Math.min(1,e/.55);return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(t)}
        <g transform="translate(0 88)">
        ${[[76,t.p(`k-coffee.webp`)],[195,t.p(`coin.webp`)],[314,t.p(`k-boxes.webp`)]].map(([e,t],n)=>`
          <image href="${t}" x="${e-28}" y="${(120+a*(150+n*12)).toFixed(1)}" width="56" height="56"/>
        `).join(``)}
        ${[[`m3.webp`,42],[`m2.webp`,100],[`m8.webp`,222],[`m5.webp`,278]].map(([n,r],i)=>`<image href="${t.r5(n)}" x="${r}" y="${(414-Math.abs(Math.sin(e*16+i))*9).toFixed(1)}" width="70" height="90"/>`).join(``)}
        <image href="${t.r5(`m1.webp`)}" x="16" y="460" width="80" height="102"/>
        <image href="${t.r5(`cheer.webp`)}" x="76" y="484" width="84" height="102"/>
        <image href="${t.r5(`m4.webp`)}" x="234" y="484" width="80" height="102"/>
        <image href="${t.r5(`lead.webp`)}" x="294" y="462" width="86" height="102"/>
        ${r?r.svg(`win`,122,410,148,162,t,`hero-win.webp`):`<image href="${t.p(`hero-win.webp`)}" x="122" y="410" width="148" height="162"/>`}
        ${i?this.miniBub(84,384,`사장님 최고!!`,`#fff4d8`)+this.miniBub(300,384,`특선도 되나요?!`,`#e5fbf5`):``}
        </g>
      </svg>`},rank5Battle(t,n,r,i){const a=r?.inGame?r.mood0:72;const o=r?.inGame?r.mood1:100;const s=Math.min(100,Math.round(a+t*(o-a)));return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        <rect x="34" y="182" width="322" height="66" rx="16" fill="#ffffff" stroke="${e}" stroke-width="3.5"/>
        <text x="52" y="208" fill="${e}" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">팀 분위기</text>
        <text x="338" y="208" text-anchor="end" fill="#138370" style="font-family:var(--pwr-fb);font-size:18px;font-weight:700">${s}%</text>
        <rect x="52" y="218" width="286" height="18" rx="9" fill="#fbf7ef" stroke="${e}" stroke-width="2.5"/>
        <rect x="52" y="218" width="${(2.86*s).toFixed(1)}" height="18" rx="9" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>
        <ellipse cx="146" cy="512" rx="112" ry="44" fill="#ffd94d" fill-opacity="0.4" stroke="#ff9d2b" stroke-width="4"/>
        <image href="${n.p(`mate.webp`)}" x="26" y="410" width="96" height="112"/>
        ${i?i.svg(`win`,104,388,136,148,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="104" y="388" width="136" height="148"/>`}
        <g transform="translate(306 476) rotate(${t>.45?36:0})">
          <image href="${n.p(`pile.webp`)}" x="-58" y="-76" width="116" height="116"/>
        </g>
        </g>
      </svg>`},rank6Story(t,n,r,i){const a=t>.25;const o=[[`m1.webp`,16],[`m3.webp`,84],[`dev.webp`,156],[`m4.webp`,228],[`m8.webp`,296]];return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.skyRoom(`88층 대회의실`)}
        ${o.map(([e,r],i)=>{const o=Math.max(0,Math.min(1,(t-i*.035)/.09));const s=424+(1-o)*70-(a?14+(i===2?10:0):0);return o?`<image href="${n.r5(e)}" x="${r}" y="${s.toFixed(1)}" width="82" height="112"/>`:``}).join(``)}
        ${a?`<path d="M54 398L46 378M122 394L118 372M197 380V356M270 394L274 372M340 398L350 378" stroke="#ff9d2b" stroke-width="5" stroke-linecap="round"/>`:``}
        <ellipse cx="195" cy="582" rx="176" ry="66" fill="#c8894c" stroke="${e}" stroke-width="5"/>
        <ellipse cx="195" cy="572" rx="156" ry="50" fill="#d99f62"/>
        ${[70,132,258,320].map((t,n)=>`<rect x="${t-13}" y="${n%3?540:558}" width="26" height="18" rx="4" fill="#ffffff" stroke="${e}" stroke-width="2.4"/>`).join(``)}
        <ellipse cx="195" cy="716" rx="62" ry="13" fill="#342520" opacity="0.22"/>
        ${i?i.svg(a?`win`:`idle`,117,552,156,170,n,a?`hero-win.webp`:`hero.webp`):`<image href="${n.p(a?`hero-win.webp`:`hero.webp`)}" x="117" y="552" width="156" height="170"/>`}
      </svg>`},rank6Battle(e,t,n,r){const i=Math.min(1,e/.42);const a=e>=.42;const o=120+i*290;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(t)}
        <g transform="translate(0 88)">
        ${r?r.svg(`win`,16,384,136,148,t,`hero-win.webp`):`<image href="${t.p(`hero-win.webp`)}" x="16" y="384" width="136" height="148"/>`}
        <image href="${t.r5(`m3.webp`)}" x="100" y="424" width="70" height="90"/>
        <image href="${t.p(`mate.webp`)}" x="4" y="478" width="84" height="100"/>
        <image href="${t.r5(`dev.webp`)}" x="66" y="494" width="78" height="94"/>
        <image href="${t.r5(`m8.webp`)}" x="122" y="484" width="72" height="92"/>
        <image href="${t.p(`boss-sv.webp`)}" x="210" y="422" width="104" height="114"/>
        <image href="${t.p(`lockmob.webp`)}" x="292" y="458" width="82" height="82"/>
        <g transform="translate(262 ${o.toFixed(1)})">
          <image href="${t.p(`boss-tb.webp`)}" x="-96" y="-78" width="192" height="142"/>
        </g>
        ${a?`<ellipse cx="262" cy="502" rx="116" ry="32" fill="none" stroke="#ff9d2b" stroke-width="6"/>`:``}
        </g>
      </svg>`},rank7Story(t,n,r,i){const a=t>=.5;if(!a){return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          ${this.skyRoom(`99층 회장실`)}
          <ellipse cx="246" cy="672" rx="116" ry="30" fill="#ffd94d" fill-opacity="0.5" stroke="#ff9d2b" stroke-width="5" stroke-dasharray="12 9"/>
          ${i?i.svg(`win`,22,522,142,156,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="22" y="522" width="142" height="156"/>`}
          <image href="${n.p(`mate.webp`)}" x="142" y="424" width="212" height="254"/>
          <path d="M148 470L128 456M352 470L372 456M250 418V394" stroke="#ff9d2b" stroke-width="6" stroke-linecap="round"/>
          <g transform="translate(248 596)">
            <rect x="-42" y="-17" width="84" height="34" rx="9" fill="#ffd94d" stroke="${e}" stroke-width="4"/>
            <text x="0" y="7" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:19px;font-weight:700">오른팔</text>
          </g>
        </svg>`}return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        <rect x="106" y="138" width="178" height="36" rx="10" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
        <text x="195" y="162" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">1층 로비 · 첫 출근</text>
        <image href="${n.p(`hero-c2.webp`)}" x="48" y="392" width="118" height="136"/>
        ${i?i.svg(`win`,218,382,130,146,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="218" y="382" width="130" height="146"/>`}
        ${this.miniBub(104,378,`저기요... 회장님?!`,`#ffffff`)}
        ${this.miniBub(246,330,`어서 와요, 나도 첫날엔 여기였어요`,`#fff4d8`)}
        </g>
      </svg>`},rank7Battle(t,n,r,i){const a=t>.52;const o=`×${(r?.armMult||1.5).toFixed(1)}`;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        ${i?i.svg(`win`,16,384,132,144,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="16" y="384" width="132" height="144"/>`}
        <image href="${n.p(`mate.webp`)}" x="112" y="346" width="136" height="164"/>
        <g transform="translate(180 462)"><rect x="-30" y="-12" width="60" height="24" rx="7" fill="#ffd94d" stroke="${e}" stroke-width="3"/><text x="0" y="5" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${o}</text></g>
        <g transform="translate(${a?364:296} ${a?326:464}) rotate(${a?48:0})">
          <image href="${n.p(`boss-sv.webp`)}" x="-60" y="-76" width="120" height="128"/>
        </g>
        </g>
      </svg>`}};let M=null;function se(e,t=18){if(w())return;const n=[`#ff9d2b`,`#ffd94d`,`#2cc0a2`,`#f2574c`,`#ffffff`];let r=``;for(let e=0;e<t;e++){const t=(e*37+11)%94+3;const i=9+e%3*4;const a=11+(e+1)%3*4;const o=(e%2?1:-1)*(18+e*13%52);const s=(e%2?1:-1)*(240+e*33);const c=(1.35+e%5*.22).toFixed(2);const l=(e%7*.06).toFixed(2);r+=`<i class="pwr-bit" style="left:${t}%;width:${i}px;height:${a}px;background:${n[e%n.length]};--dx:${o}px;--rot:${s}deg;--d:${c}s;--dl:${l}s"></i>`}e.innerHTML=r}function ce(e){if(!e)return;const t=document.body?.offsetHeight||0;const n=window.innerHeight||999;const r=t>200?Math.min(t,n):n;e.classList.toggle(`pwr-sm`,r<=720);e.classList.toggle(`pwr-lg`,r>=880)}function N(f,F={}){f=Math.max(1,Math.min(7,Number(f)||4));if(M)return M;if(typeof F.seekSec!==`number`&&!F.immediate&&n()-r<320)return null;const $=i[f];const s=ne(F);const c=typeof F.seekSec===`number`||!!F.preview;const l=ae();const u=oe(f,c);const d=w();const t=Math.max(1,Math.min(5,Number(F.speed)||1));const p=t>1?Math.min(2.4,1+(t-1)*.35):1;const m=n();const h={orange:[`#ff9d2b`,`#ffd94d`],mint:[`#2cc0a2`,`#74e0c8`],coral:[`#f2574c`,`#ffd94d`],gold:[`#ffd94d`,`#ff9d2b`]}[$.tone]||[`#ff9d2b`,`#ffd94d`];const _=document.createElement(`div`);_.className=`pwr-ov full ${d?`pwr-calm`:``}`;_.setAttribute(`role`,`dialog`);_.setAttribute(`aria-modal`,`true`);_.setAttribute(`aria-label`,`${$.rank} ${$.title}`);_.dataset.rank=String(f);_.dataset.beat=`2`;_.innerHTML=`
      <div class="pwr-frame">
        <div class="pwr-cam">
          <div class="pwr-rays-wrap"><div class="pwr-rays-spin">${j.rays(h[0],h[1])}</div></div>
          <div class="pwr-stage"></div>
          <div class="pwr-bits"></div>
        </div>
        <div class="pwr-flash"></div>
        <div class="pwr-banner">
          ${l.html(`win`,`pwr-banner-hero`,s,`hero-win.webp`,104,104)}
          <div class="pwr-plate pwr-tone-${$.tone}">
            <b class="pwr-duo">${$.burstTitle}</b>
            <div><span class="pwr-plate-sub">${$.burstSub}</span></div>
          </div>
        </div>
        <div class="pwr-speech-layer"></div>
        <div class="pwr-hud">
          <div class="pwr-top">
            <span class="pwr-rank-pill"><em>${$.rank}</em> 첫 권한 · ${$.title}</span>
            <button type="button" class="pwr-skip" data-pw-skip="1" data-x="1">건너뛰기</button>
          </div>
          <div class="pwr-bottom"></div>
        </div>
      </div>
    `;document.body.appendChild(_);const v=[];for(const e of[...document.body.children]){if(e===_||e.inert)continue;e.inert=true;v.push(e)}ce(_);l.paint(_);const te=_.querySelector(`.pwr-frame`);const b=_.querySelector(`.pwr-cam`);const x=_.querySelector(`.pwr-stage`);const T=_.querySelector(`.pwr-rays-wrap`);const E=_.querySelector(`.pwr-bits`);const re=_.querySelector(`.pwr-flash`);const k=_.querySelector(`.pwr-banner`);const A=_.querySelector(`.pwr-speech-layer`);const N=_.querySelector(`.pwr-bottom`);const P=_.querySelector(`.pwr-skip`);const a=e=>{let t=null;return{set html(n){if(n===t)return;t=n;e.innerHTML=n;l.paint(e)}}};const I=a(A),L=a(x);let R=false;let z=false;let le=0;let B=0;let V=2;let H=0;let U=false;let W=0;let ue=0;let de=0;let et=1;let tt=0;let G=``;let K=null;O.duck(.14,.25);const nt=()=>{if(d||z||_.classList.contains(`pwr-instant`))return;re.style.opacity=`0.52`;setTimeout(()=>{if(!R)re.style.opacity=`0`},48)};const rt=(e=6,t=220)=>{if(d||!C.shake||z)return;b.animate([{transform:`translate3d(0,0,0) scale(1.06)`},{transform:`translate3d(${-e}px,${e*.7}px,0) scale(1.06)`},{transform:`translate3d(${e*.8}px,${-e*.6}px,0) scale(1.05)`},{transform:`translate3d(${-e*.4}px,${e*.3}px,0) scale(1.03)`},{transform:`translate3d(0,0,0)`}],{duration:t})};let it,at,ot,q,st,J,Y,X,ct;function lt(){V=2;H=0;W=0;U=false;tt=0;_.dataset.beat=`2`;k.classList.remove(`pwr-is-on`,`pwr-banner-compact`);T.classList.remove(`pwr-is-on`);E.innerHTML=``;I.html=``;b.style.transform=`scale(1)`;const e=$.tone===`mint`?`#2cc0a2`:$.tone===`coral`?`#f2574c`:`#ff9d2b`;L.html=`
        <div class="pwr-desk-scene">
          <div class="pwr-spotlight"></div>
          <div class="pwr-pulse-ring" style="border-color:${e}"></div>
          <div class="pwr-desk-top"></div>
          <div class="pwr-nameplate">${$.rank} · ${$.title}</div>
          <div class="pwr-object-wrap">
            <svg class="pwr-ring-svg" viewBox="0 0 244 244" aria-hidden="true">
              <circle cx="122" cy="122" r="108" fill="none" stroke="#342520" stroke-width="14" opacity="0.45"/>
              <circle class="pwr-arc" cx="122" cy="122" r="108" fill="none" stroke="${e}" stroke-width="10" stroke-linecap="round" stroke-dasharray="678.6" stroke-dashoffset="678.6"/>
            </svg>
            <div class="pwr-obj-holder">${j.prop(f,0,s,u)}</div>
            <div class="pwr-dome">${j.glassDome(false)}</div>
            <div class="pwr-hand">${j.hand()}</div>
          </div>
        </div>
      `;N.innerHTML=`
        <div class="pwr-hint-card">
          <div class="pwr-hint-main">${$.gestureHint}</div>
          <div class="pwr-gauge-track"><div class="pwr-gauge-fill ${$.tone===`mint`?`pwr-tone-mint`:``}"></div></div>
          <div class="pwr-hint-sub">${$.holdSub}</div>
        </div>
      `;ct=x.querySelector(`.pwr-obj-holder`);it=x.querySelector(`.pwr-arc`);st=x.querySelector(`.pwr-hand`);J=x.querySelector(`.pwr-dome`);Y=x.querySelector(`.pwr-pulse-ring`);at=N.querySelector(`.pwr-gauge-fill`);I.html=`
        <div class="pwr-hero-peek">
          ${l.html(`peek`,`pwr-peek-cv`,s,`hero-c2.webp`,68,76)}
          <div class="pwr-gulp">${$.gulp}</div>
        </div>
        <div class="pwr-mic-bub" style="opacity:0;transform:translateX(-50%) scale(0.88)">
          <span class="pwr-mic-tag">${$.holdTag}</span>
          <div class="pwr-mic-text"></div>
        </div>
      `;X=A.querySelector(`.pwr-gulp`);q=A.querySelector(`.pwr-mic-bub`);ot=A.querySelector(`.pwr-mic-text`);setTimeout(()=>{if(R||V>3)return;J?.classList.add(`pwr-is-open`);O.glassOpen()},d?10:240)}function Z(){const e=Math.max(0,Math.min(1,W));if(it)it.style.strokeDashoffset=String((678.6*(1-e)).toFixed(1));if(at)at.style.transform=`scaleX(${e.toFixed(4)})`;if(st)st.classList.toggle(`pwr-is-press`,U||e>.04);if(ct)ct.innerHTML=j.prop(f,e,s,u);if(!d){const t=1+e*.13;const n=U&&C.shake&&!z?Math.sin(performance.now()*.07)*e*2.4:0;b.style.transform=`translate3d(${n.toFixed(1)}px,0,0) scale(${t.toFixed(4)})`}if(q&&ot){if(e>.03){q.style.opacity=`1`;q.style.transform=`translateX(-50%) scale(1)`;const t=$.holdWords;const n=Math.max(1,Math.min(t.length,Math.ceil(e*t.length)));if(n!==tt){tt=n;ot.textContent=t.slice(0,n);if(!z){if(f===1)O.tear();else if(f===3&&n%4===1)O.knock();else O.tick(n)}}}else{q.style.opacity=`0`;ot.textContent=``;tt=0}}}function ut(){V=4;H=0;U=false;G=``;_.dataset.beat=`4`;b.style.transform=`scale(1)`;k.classList.remove(`pwr-is-on`,`pwr-banner-compact`);T.classList.remove(`pwr-is-on`);N.innerHTML=``;I.html=``;u.applyAction();O.duck(.14,.08)}function dt(e){if(e<.25){if(G!==`pause`){G=`pause`;I.html=`
            <div class="pwr-mic-bub">
              <span class="pwr-mic-tag">${$.holdTag}</span>
              <div class="pwr-mic-text">${$.holdWords}</div>
            </div>
          `}return true}if(e<1.15){if(G!==`bang`){G=`bang`;nt();rt(9,280);if(!z){if(f===4)O.bell(false);else if(f===1){O.tear();O.coin()}else if(f===2)O.slam();else if(f===5){O.swipe();O.fanfare(true)}else if(f===7){O.pin();O.fanfare(false)}else O.fanfare(false)}D([40,25,65]);T.classList.add(`pwr-is-on`);k.classList.remove(`pwr-banner-compact`);k.classList.add(`pwr-is-on`);l.paint(k);se(E,20);I.html=`
            <div class="pwr-bub pwr-bub-big" style="left:50%;bottom:8%;transform:translateX(-50%)">${y(u.bangLine||$.bangLine)}</div>
          `;L.html=`
            <div class="pwr-cut-wrap" style="background:transparent">
              <div style="position:relative;margin-top:96px;display:grid;place-items:center">
                ${j.starburst(h[1],`#fff4d8`,h[0])}
                <div style="position:relative;z-index:2;transform:scale(1.02)">${j.prop(f,1,s,u)}</div>
              </div>
            </div>
          `}return true}return false}function en(e){if(dt(e))return;if(f===4){if(e<3.15){const t=(e-1.15)/2;const n=Math.min(4,Math.floor(t*6.5)+1);const r=Math.max(0,Math.min(1,(t-.06)/.56));const i=Math.max(0,Math.min(1,(t-.24)/.72));if(G!==`bldg`){G=`bldg`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);E.innerHTML=``;b.style.transform=`scale(1)`;if(!z)O.scrape()}if(i>=.18&&i<.68&&G===`bldg`){G=`bldg-squeeze`;if(!z)O.doorBeep()}if(i>.88&&G!==`bldg-ding`){G=`bldg-ding`;if(!z)O.dingdong();D(30)}L.html=`<div class="pwr-cut-wrap">${j.building(n,r,i,s,l)}</div>`;I.html=i>=.18&&i<.68?`<div class="pwr-bub pwr-tone-orange" style="left:50%;bottom:0;transform:translateX(-50%)">정원 초과 직전! 문이 안 닫힌다!!</div>`:i>=.68?`<div class="pwr-bub pwr-tone-orange" style="left:50%;bottom:0;transform:translateX(-50%)">20층 본부장실 · 만석 직행 도착!</div>`:``;return}if(e<5.55){const t=e-3.15;let n=`empty`,r=t/.62;if(t>=.62&&t<1.25){n=`sit`;r=(t-.62)/.63}else if(t>=1.25&&t<1.85){n=`silence`;r=(t-1.25)/.6}else if(t>=1.85){n=`start`;r=(t-1.85)/.55}if(n===`empty`&&G!==`conf-empty`){G=`conf-empty`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);b.style.transform=`scale(1)`;if(!z)O.scrape()}if(n===`sit`&&G!==`conf-sit`){G=`conf-sit`;if(!z)O.chairCreak();D(28)}if(n===`silence`&&G!==`conf-silence`){G=`conf-silence`;O.duck(.02,.06);if(!z)O.penDrop()}if(n===`start`&&G!==`conf-start`){G=`conf-start`;O.duck(.18,.2);if(!z)O.fanfare(true);D(22)}if(!d){const e=n===`sit`?1.04:n===`silence`?1.03:n===`start`?1.02:1;b.style.transform=`scale(${e})`}L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.conference(n,Math.min(1,Math.max(0,r)),s,l)}</div>`;if(n===`empty`){I.html=`<div class="pwr-bub" style="left:50%;top:1%;transform:translateX(-50%)">의자가 드르륵... 상석 하나가 비어 있다</div>`}else if(n===`sit`){I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;bottom:4%;transform:translateX(-50%)">모두가 동시에 고개를 돌렸다!</div>`}else if(n===`silence`){I.html=`<div class="pwr-bub pwr-bub-silent" style="left:50%;bottom:4%;transform:translateX(-50%)">...정적...</div>`}else{I.html=`
              <div class="pwr-bub pwr-bub-big" style="left:50%;top:0;transform:translateX(-50%)">"시작합시다."</div>
              <div class="pwr-bub pwr-tone-mint" style="left:0;bottom:0"><b>본부장님!</b></div>
              <div class="pwr-bub pwr-tone-mint" style="right:0;bottom:0">전원 도착했습니다!</div>
            `}return}if(e<7.75){const t=(e-5.55)/2.2;let n=`pull`,r=t/.34;if(t>=.34&&t<.7){n=`hit`;r=(t-.34)/.36}else if(t>=.7){n=`fly`;r=(t-.7)/.3}if(n===`pull`&&G!==`bt-pull`){G=`bt-pull`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);b.style.transform=`scale(1)`;if(!z){O.bell(true);O.scrape()}}if(n===`hit`&&G!==`bt-hit`){G=`bt-hit`;nt();rt(10,260);if(!z)O.slam();D([30,35,65])}if(n===`fly`&&G!==`bt-fly`){G=`bt-fly`;if(!z)O.fanfare(false);se(E,16)}L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.battleDemo(n,Math.min(1,Math.max(0,r)),s,l)}</div>`;if(n===`pull`){I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:2%;transform:translateX(-50%)">흩어진 적들이 의자째 끌려온다!</div>`}else if(n===`hit`){I.html=`
              <div class="pwr-impact-wrap">
                <div class="pwr-impact-stamp">${u.hitTotal}명 동시 정리!</div>
                <div class="pwr-impact-sub">${u.gatherDur}초 동안 한꺼번에 집중 타격!</div>
              </div>
            `}else{I.html=`
              <div class="pwr-impact-wrap">
                <div class="pwr-impact-stamp pwr-tone-mint">${u.hitTotal}명 동시 정리!</div>
              </div>
              <div class="pwr-bub pwr-tone-mint" style="left:50%;bottom:4%;transform:translateX(-50%)">모여든 적들이 의자째 날아갔다!</div>
            `}return}Q();return}if(e<3.55){const t=(e-1.15)/2.4;if(G!==`story`){G=`story`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);E.innerHTML=``;if(!z){if(f===1)O.coin();else if(f===2)O.slam();else if(f===3)O.glassOpen();else if(f===5)O.fanfare(true);else if(f===6)O.scrape();else O.pin()}}if(f===1){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank1Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">첫 월급 소식에 가족 단체방 폭발!</div>`}else if(f===2){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank2Story(t,s,u,l)}</div>`;const e=u.target;const n=e?t>.38?e.afterMs<=0?`${y(e.shortName)} 기다림 즉시 완료!`:`${y(e.shortName)} ${y(e.afterText)}로 단축!`:`${y(e.name)} · ${y(e.beforeText)} 남음`:t>.38?`내 도장으로 기다림 바로 끝!`:`기다림이 생기면 내 도장으로!`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${n}</div>`}else if(f===3){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank3Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">${t>.55?`"팀장님! 오늘부터 한 팀입니다!"`:`첫 팀원들이 걸어 들어온다!`}</div>`}else if(f===5){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank5Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${t>.5?`간식이 하늘에서 내려온다!`:`"와아아!! 사장님 최고!!"`}</div>`}else if(f===6){L.html=`<div class="pwr-cut-wrap">${j.rank6Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-bub-big" style="left:50%;top:0;transform:translateX(-50%)">${t>.25?`다섯 명이 한 번에 일어섰다!`:`88층 대회의실 · 전원 착석`}</div>`}else if(f===7){L.html=`<div class="pwr-cut-wrap">${j.rank7Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${t>=.5?`첫날의 나 같은 신입에게 먼저 악수`:`금빛 오른팔 명찰이 반짝!`}</div>`}return}if(e<5.75){const t=(e-3.55)/2.2;if(G!==`battle`){G=`battle`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);if(!z)O.slam();rt(6,200);D(40)}if(t>.65&&G===`battle`){G=`battle-fin`;if(!z)O.fanfare(false);se(E,14)}if(f===1){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank1Battle(t,s,u,l)}</div>`;const e=u.film;const n=ee(e)?`같은 적 ${e.sec0.toFixed(1)}초 → ${e.sec1.toFixed(1)}초!`:e&&e.pow0>0&&e.pow1>e.pow0?`전투력 ${g(e.pow0)} → ${g(e.pow1)}!`:`사원 첫 출근, 가볍게 출발!`;I.html=t>.35?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp pwr-tone-mint">사원 첫 일격!</div></div>`:`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">${n}</div>`}else if(f===2){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank2Battle(t,s,u,l)}</div>`;I.html=t>.36?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">확인 완료!</div></div>`:`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">내 도장으로 바로 찍어 볼까!</div>`}else if(f===3){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank3Battle(t,s,u,l)}</div>`;I.html=t>.35?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp pwr-tone-mint">3인 합동 공격!</div></div>`:`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">팀원들과 합동 공격 시작!</div>`}else if(f===5){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank5Battle(t,s,u,l)}</div>`;I.html=`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">분위기 최고!</div></div>`}else if(f===6){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank6Battle(t,s,u,l)}</div>`;I.html=t>=.42?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">5인 동시 일격!</div></div>`:`<div class="pwr-bub pwr-bub-big" style="left:50%;top:0;transform:translateX(-50%)">하늘에서 대형 회의 탁자가...!</div>`}else if(f===7){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank7Battle(t,s,u,l)}</div>`;I.html=t>.52?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">한 방에 퇴근!</div></div>`:`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">오른팔이 한발 먼저 나선다!</div>`}return}Q()}function Q(){if(V===5)return;V=5;H=0;_.dataset.beat=`5`;u.applyAction();K=ie(f);O.duck(1,.35);if(!z)O.fanfare(false);b.style.transform=`scale(1)`;T.classList.add(`pwr-is-on`);k.classList.add(`pwr-is-on`,`pwr-banner-compact`);k.querySelector(`.pwr-duo`).textContent=$.finTitle||`첫 ${$.title} 완료!`;k.querySelector(`.pwr-plate-sub`).textContent=`${$.rank}의 새 힘을 내 손으로 써 봤어요`;I.html=``;N.innerHTML=``;P.style.display=`none`;P.removeAttribute(`data-x`);L.html=`<div class="pwr-cut-wrap" style="background:transparent"></div>`;const t=window.GR?.badge?window.GR.badge($.gradeIdx,{pill:true}):``;const n=u.rewards?.length?`<div class="pwr-fin-rewards">${u.rewards.map(e=>`<span class="pwr-rw-chip ${e.kind===`gold`?`pwr-rw-gold`:``}"><span>${y(e.label)}</span><b>${y(e.val)}</b></span>`).join(``)}</div>`:``;const r=u.compare;const i=r?`
          <div class="pwr-compare">
            <div class="pwr-cmp-col">
              <small>${y(r.beforeLbl)}</small>
              <b>${y(r.beforeVal)}</b>
            </div>
            <div class="pwr-cmp-arrow">
              <svg width="28" height="18" viewBox="0 0 28 18" aria-hidden="true"><path d="M2 9H24M17 3L25 9L17 15" fill="none" stroke="${e}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="pwr-cmp-gain">${y(r.gain)}</span>
            </div>
            <div class="pwr-cmp-col pwr-cmp-after">
              <small>${y(r.afterLbl)}</small>
              <b>${y(r.afterVal)}</b>
            </div>
          </div>`:``;const a=document.createElement(`div`);a.className=`pwr-fin`;a.innerHTML=`
        <div class="pwr-fin-hero-card">
          <span class="pwr-fin-place">얻은 기념물 · ${K.place}</span>
          <div class="pwr-fin-visual">
            <img class="pwr-fin-char" src="${s.p(`mate.webp`)}" alt="">
            <span class="pwr-fin-obj">${j.keepArt(f,s,l)}</span>
            ${l.html(`win`,`pwr-fin-char`,s,`hero-win.webp`,104,126)}
          </div>
          <strong class="pwr-fin-earned-title">${K.name} ${t}</strong>
          <div class="pwr-fin-earned-sub">${K.date} 처음 해 봄 · ${K.desc}</div>
        </div>
        <div class="pwr-fin-card">
          ${n}
          ${i}
          <div class="pwr-fin-cheers">
            <div class="pwr-fin-faces">
              <img src="${s.r5(`f1.webp`)}" alt="">
              <img src="${s.r5(`lead-face.webp`)}" alt="">
            </div>
            <p>${u.cheers||$.cheers}</p>
          </div>
          <button type="button" class="pwr-cta ${$.tone===`mint`?`pwr-tone-mint`:``}" data-pw-done="1" data-x="1">${$.cta}</button>
        </div>
      `;te.appendChild(a);l.paint(a);a.querySelector(`[data-pw-done]`).addEventListener(`click`,()=>tn(false))}function tn(e){if(R)return;R=true;r=n();cancelAnimationFrame(le);window.removeEventListener(`resize`,nn);document.removeEventListener(`visibilitychange`,on);window.removeEventListener(`pointermove`,rn);window.removeEventListener(`pointerup`,an);window.removeEventListener(`pointercancel`,an);O.duck(1,.25);if(!K)K=ie(f);for(const e of v){if(e&&e.isConnected)e.inert=false}v.length=0;_.remove();if(M===ln)M=null;try{(typeof BUS!==`undefined`?BUS:null)?.emit?.(`power:first`,f,K)}catch{}try{F.onDone?.({rank:f,skipped:!!e,keepsake:K,handled:!!u.handled,live:u.summary()})}catch{}}const nn=()=>ce(_);const o=e=>{if(R||V>3)return;if(e.target.closest(`[data-pw-skip]`))return;U=true;V=3;_.dataset.beat=`3`;ue=e.clientX||0;if(X)X.textContent=`두근두근...!`;O.heartbeat(.45);D(18);if(Y){Y.classList.remove(`pwr-beat`);void Y.offsetWidth;Y.classList.add(`pwr-beat`)}};const rn=e=>{if(!U||V!==3)return;if($.gesture===`drag`){const t=Math.abs((e.clientX||0)-ue);if(t>8){W=Math.max(W,Math.min(1,t/170));Z();if(W>=1)ut()}}};const an=()=>{if(!U||V!==3)return;U=false;if(W>=.94){W=1;Z();ut()}else{V=2;_.dataset.beat=`2`;if(X)X.textContent=`앗, 다시 꾹!`}};te.addEventListener(`pointerdown`,o);window.addEventListener(`resize`,nn);window.addEventListener(`pointermove`,rn);window.addEventListener(`pointerup`,an);window.addEventListener(`pointercancel`,an);P.addEventListener(`click`,e=>{e.stopPropagation();if(!z&&!F.immediate&&n()-m<320)return;if(V<5)Q();else tn(true)});const on=()=>{if(document.hidden){U=false;O.suspend()}else{B=performance.now()}};document.addEventListener(`visibilitychange`,on);function sn(e){if(R||!_.isConnected){if(!R)tn(true);return}le=requestAnimationFrame(sn);if(l.hasDoll&&!l.ready){if(l.ensure())l.paint(_)}if(document.hidden||c){B=e;return}const t=B?Math.min(.05,Math.max(0,(e-B)/1e3)):.016;B=e;if(V===2||V===3){H+=t;const e=.92-W*.62;de+=t;if(de>=e){de=0;O.heartbeat(.25+W*.75);if(U)D(14+Math.round(W*18));if(Y&&!d){Y.classList.remove(`pwr-beat`);void Y.offsetWidth;Y.classList.add(`pwr-beat`)}}if(U){W=Math.min(1,W+t/$.holdSec);Z();if(W>=1)ut()}else if(W>0){W=Math.max(0,W-t*2.6);Z()}}else if(V===4){H+=t*p;et+=t;if(et>=.03){et=0;en(H)}}}lt();const cn=f===4?7.75:5.75;const ln={el:_,skip:()=>{if(!R){if(V<5)Q();else tn(true)}},close:()=>tn(true),seek(e){if(R)return;z=true;_.classList.add(`pwr-instant`);re.style.opacity=`0`;try{if(e<.75){if(V!==2)lt();U=false;W=0;if(e>=.25)J?.classList.add(`pwr-is-open`);else J?.classList.remove(`pwr-is-open`);Z();return}if(e<2.25){if(V>3)lt();J?.classList.add(`pwr-is-open`);V=3;_.dataset.beat=`3`;U=true;W=Math.min(1,(e-.75)/1.5);if(X)X.textContent=`두근두근...!`;Z();return}if(e<2.25+cn){if(V!==4){ut();_.querySelector(`.pwr-fin`)?.remove();P.style.display=``;P.setAttribute(`data-x`,`1`)}H=e-2.25;G=``;en(H);return}Q()}finally{z=false}},get beat(){return V},get holdProg(){return W},get duration(){return 2.25+cn},get live(){return u.summary()}};M=ln;if(typeof F.seekSec===`number`)ln.seek(F.seekSec);B=performance.now();le=requestAnimationFrame(sn);return ln}const P=new WeakMap;function F(e){document.querySelectorAll(`.pwr-cov-tip`).forEach(e=>e.remove());const t=document.createElement(`div`);t.className=`pwr-cov-tip`;t.innerHTML=e;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}function I(t,n,r,a={}){if(!t)return null;n=Math.max(1,Math.min(7,Number(n)||4));const o=i[n];const s=Math.max(0,Math.min(100,Number(r)||0));let c=P.get(t);if(s<=0){if(c&&c.isConnected){c.classList.add(`pwr-cov-open`);O.glassOpen();setTimeout(()=>c.remove(),380)}P.delete(t);t.classList.remove(`pwr-cov-host`);return null}const l=s<=10;t.classList.add(`pwr-cov-host`);if(!c||!c.isConnected){c=document.createElement(`div`);c.className=`pwr-cov`;c.setAttribute(`role`,`button`);c.setAttribute(`tabindex`,`0`);t.appendChild(c);P.set(t,c);c.addEventListener(`click`,e=>{e.stopPropagation();e.preventDefault();const t=Number(c.dataset.rem||s);const r=Number(c.dataset.rank||n);const a=i[r]||o;const l=t<=10;c.classList.remove(`pwr-cov-rattle`);void c.offsetWidth;c.classList.add(`pwr-cov-rattle`);O.glassRattle();D(22);if(l&&typeof c._onBorrow===`function`){F(`유리 덮개에 금이 갔어요! <b>${a.title}</b> 한 번 빌려 써 보기!`);c._onBorrow(r)}else if(l){F(`유리 덮개에 금이 갔어요! <b>${a.rank}</b>까지 ${Math.ceil(t)}% · 미리 써 볼 수 있어요`)}else{F(`<b>${a.rank}</b>이 되면 눌러요 · 실적 <b>${Math.ceil(t)}%</b> 남음`)}})}c._onBorrow=a.onBorrow;c.dataset.rem=String(s);c.dataset.rank=String(n);c.classList.toggle(`pwr-cov-cracked`,l);const u=(t.offsetWidth||99)<84;const d=l?u?`미리쓰기`:`미리 써 보기!`:u?o.rank:`${o.rank} · ${Math.ceil(s)}% 남음`;c.innerHTML=`
      ${l?`<svg class="pwr-cov-crack" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M84 4L66 28L76 42L52 72M66 28L44 34" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M84 4L66 28L76 42L52 72M66 28L44 34" fill="none" stroke="${e}" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`:``}
      <span class="pwr-cov-tag">${d}</span>
    `;return c}function L(e,t={}){e=Math.max(1,Math.min(7,Number(e)||4));const n=i[e];const r=!!t.auto;const a=ne(t);if(!r){if(e===4)O.bell(true);else if(e===1)O.coin();else if(e===2)O.slam();else if(e===5)O.swipe();else if(e===7)O.pin();else O.fanfare(true);D(24)}else{if(e===4)O.bell(true)}const o=document.createElement(`div`);o.className=`pwr-quick ${r?`pwr-quick-auto`:``} ${w()?`pwr-calm`:``}`;o.innerHTML=`
      ${r?``:`<div class="pwr-quick-ring"></div>`}
      <div class="pwr-quick-card">
        <img class="pwr-quick-icon" src="${a.p(n.art)}" alt="">
        <span class="pwr-quick-txt">${n.quickLabel}</span>
      </div>
    `;document.body.appendChild(o);const s=r?460:600;setTimeout(()=>{o.remove();try{t.onDone?.()}catch{}},s);return o}function R(e,t,n){if(!e)return;const r=Math.max(0,Math.min(1,Number(t)||0));const i=e.dataset.pwReady===`1`;e.classList.toggle(`pwr-btn-charging`,!n&&r>.72&&!w());if(n&&!i){e.dataset.pwReady=`1`;e.classList.remove(`pwr-btn-ready`);void e.offsetWidth;e.classList.add(`pwr-btn-ready`);O.glassOpen()}else if(!n&&e.dataset.pwReady!==`0`){e.dataset.pwReady=`0`}}window.PWR={first:N,cover:I,quick:L,charge:R,keepsakes:k,saveKeepsake:ie,setPrefs(e={}){Object.assign(C,e);return{...C}},get prefs(){return{...C}},get active(){return M},specs:i,audio:O}})();
};
// p-evening.js
window.__D23.rest[70]=()=>{
;(()=>{"use strict";const F=`#342520`;const I=`#846e5f`;const L=`#6c4d42`;const z=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`;const i=()=>typeof S!==`undefined`?S:window.S||null;const a=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL||null;const o=()=>typeof RIG!==`undefined`?RIG:window.RIG||null;const s=()=>typeof BUS!==`undefined`?BUS:window.BUS||null;const c=()=>{try{return typeof doll===`function`?doll():null}catch{return null}};const l=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const u=e=>{const t=String(e||``);const n=t.charCodeAt(t.length-1)-44032;return n>=0&&n<11172&&n%28!==0?`${t}과`:`${t}와`};const d=()=>window.SAVE?.now?SAVE.now():Date.now();const f=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const p=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const m={"heads-1/1":[-24,-100,62,-102,22,-66,`#ffdcc0`,0],"heads-1/2":[-16,-100,72,-100,29,-64,`#fedec9`,0],"heads-1/3":[-42,-92,48,-92,6,-57,`#fedec7`,1],"heads-1/4":[-48,-92,42,-92,-3,-58,`#ffe0cb`,0],"heads-2/1":[-26,-103,64,-104,22,-67,`#ffdcc0`,0],"heads-2/2":[-24,-102,65,-103,22,-67,`#ffdbc0`,1],"heads-2/3":[-11,-139,79,-140,38,-103,`#fedec9`,0],"heads-2/4":[-27,-106,64,-108,22,-54,`#f6ceab`,0],"heads-3/1":[-28,-110,64,-111,22,-74,`#ffdcc0`,0],"heads-3/2":[-22,-122,68,-123,26,-86,`#ffdcc0`,0],"heads-3/3":[-27,-106,64,-107,22,-70,`#ffdcc0`,0],"heads-3/4":[-28,-106,64,-107,22,-70,`#ffdcc0`,0],"heads-4/1":[3,-98,92,-98,52,-62,`#fedbbf`,2],"heads-4/2":[-40,-95,48,-96,6,-60,`#ffddc9`,0],"heads-4/3":[-38,-92,51,-92,8,-56,`#fad0ac`,0],"heads-4/4":[-53,-88,36,-88,-8,-54,`#fedfca`,0],"heads-5/1":[-18,-112,68,-114,28,-78,`#fedabd`,0],"heads-5/2":[-26,-108,62,-108,19,-72,`#ffdcc6`,0],"heads-5/3":[-24,-92,64,-92,22,-58,`#ffdbc0`,0],"heads-5/4":[-46,-92,44,-92,-3,-58,`#ffddc7`,0],"heads-6/1":[-24,-100,61,-100,22,-66,`#ffdcc0`,0],"heads-6/2":[-22,-95,65,-96,23,-60,`#ffddc9`,0],"heads-6/3":[-40,-176,49,-176,8,-140,`#ffdcc0`,0],"heads-6/4":[-53,-92,36,-92,-8,-58,`#ffdfca`,0]};const h=[`붕어빵은 꼬리부터 먹기로 합의했다.`,`창밖 노을이 예뻐서 한 정거장 더 갔다. 걸어오는 중이다.`,`캔커피 하나에 1,200원. 내 마음의 평화는 생각보다 싸다.`,`월요일에 보자는 말은 일단 안 들은 걸로 했다.`,`버스 하차 벨을 가장 먼저 눌렀다. 오늘의 첫 승리다.`,`팥 둘, 슈크림 둘. 의견 충돌 없이 만장일치였다.`,`퇴근하자마자 회사 비밀번호가 기억나지 않는다. 건강한 신호다.`,`편의점 앞 의자가 회의실 의자보다 편하다는 결론이 났다.`,`신호등이 초록불로 바뀌었다. 오늘 운을 여기서 다 썼다.`,`가방이 아침보다 가벼운 건 기분 탓이다. 노트북은 그대로다.`,`횡단보도에서 만난 팀원과 눈이 마주쳤고, 둘 다 못 본 척 웃었다.`,`메신저 알림을 껐더니 세상이 이렇게 조용한 줄 몰랐다.`,`집에 가서 뭐 먹을지 정하는 데 회의보다 시간이 덜 걸렸다.`,`오늘의 유일한 마감은 붕어빵 아저씨 퇴근 시간이다.`,`강바람이 차갑다. 그런데 사무실 에어컨보다는 따뜻하다.`,`노을 색이 예쁘다고 찍었는데 전봇대가 가운데 서 있다.`,`캔커피를 주머니에 넣으니 손이 녹았다. 월요일 걱정도 녹았다.`,`버스가 급정거했다. 아무도 쓰러지지 않았다. 직장인의 코어 힘이다.`,`주말에 아무것도 안 할 계획을 아주 치밀하게 세웠다.`,`어깨가 내려간 걸 버스 창문에 비친 모습을 보고 알았다.`,`회장이 되어도 붕어빵 봉투는 두 손으로 받게 된다.`,`골목 고양이에게 인사했다. 부장님보다 대답이 빨랐다.`,`신발 끈이 풀려 있었는데, 급할 일이 없어서 천천히 묶었다.`,`하늘이 살구빛이다. 표지 색으로 쓰면 시끄럽다고 할 뻔했다.`,`지하철 계단을 두 칸씩 오르다 말고 그냥 한 칸씩 걸었다.`,`옆자리 팀원이 월요일 얘기를 꺼내려다 입을 닫았다. 고맙다.`,`비 온 뒤 웅덩이에 비친 구름을 밟지 않으려고 크게 돌아갔다.`,`따뜻한 어묵 국물 한 컵에 이번 주 야근이 조금 용서됐다.`,`이어폰을 꽂았는데 노래를 안 틀었다. 이대로도 괜찮다.`,`금요일 저녁 바람은 평일 바람과 성분이 다른 게 분명하다.`,`엘리베이터에서 내리자마자 걸음 속도가 절반으로 줄었다.`,`팀원에게 붕어빵 한 마리를 건넸다. 보고서보다 반응이 좋았다.`,`편의점 1+1을 집어 들었다. 하나는 월요일의 나에게 뇌물이다.`,`해가 지는 걸 끝까지 본 게 얼마 만인지 세다가 그만뒀다.`,`버스 뒷자리에 앉았다. 오늘은 아무 결정도 내리지 않겠다.`,`가로등이 켜지는 소리가 들린 것 같다. 아마 배고픈 소리일 것이다.`,`내일 알람을 껐다. 손가락이 가장 보람차게 움직인 순간이다.`,`하늘에 뜬 초승달이 쉼표처럼 생겼다. 문장이 잘 끝났다.`,`우리 동네 오르막길이 금요일에는 유난히 평지처럼 느껴진다.`,`아무 일도 안 일어나는 저녁이다. 오늘 중 가장 좋은 소식이다.`];const g={bus:[1,4,17,19,34,3,9,25],cvs:[2,7,16,21,32,11,12,36],bung:[0,5,13,20,31,27,29,39],puddle:[26,22,15,28,38,8],bridge:[14,23,33,35,37,29],snow:[6,18,24,30,8,16],sakura:[10,29,33,38,39,23],firework:[37,39,18,33,11]};const _={bus:{key:`bus`,name:`버스 창가에 기댄 노을`,time:`18:18`},cvs:{key:`cvs`,name:`편의점 앞 의자의 캔커피`,time:`18:32`},bung:{key:`bung`,name:`붕어빵 봉투`,time:`18:45`},puddle:{key:`puddle`,name:`비 그친 골목 웅덩이`,time:`18:26`},bridge:{key:`bridge`,name:`강바람 다리`,time:`18:22`},snow:{key:`snow`,name:`첫눈 오는 퇴근길`,time:`18:40`},sakura:{key:`sakura`,name:`벚꽃 아래`,time:`18:15`},firework:{key:`firework`,name:`옥상 불꽃놀이`,time:`19:05`,rare:true}};const v={store:`cvs`,conv:`cvs`,coffee:`cvs`,bungeoppang:`bung`,fish:`bung`,alley:`puddle`,rain:`puddle`,river:`bridge`,wind:`bridge`,winter:`snow`,cherry:`sakura`,blossom:`sakura`,roof:`firework`,rooftop:`firework`,fireworks:`firework`};const y=[`bus`,`cvs`,`puddle`,`bung`,`bridge`,`snow`,`sakura`];const b=(()=>{let e=null;const t=()=>{if(typeof window.SND!==`undefined`&&typeof window.SND.on===`boolean`)return window.SND.on&&window.SND.sfxOn!==false;try{return localStorage.getItem(`pitch-sound`)!==`0`}catch{return true}};const n=()=>{if(!t()||document.hidden)return null;if(window.SND?.ctx)return window.SND.ctx;try{if(!e)e=new(window.AudioContext||window.webkitAudioContext);if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const r=(e,t,n,r,i=.14)=>{const a=e.currentTime+n;const o=e.createOscillator();const s=e.createOscillator();const c=e.createGain();o.type=`sine`;s.type=`triangle`;o.frequency.setValueAtTime(t,a);s.frequency.setValueAtTime(t*2,a);const l=e.createGain();l.gain.value=.18;c.gain.setValueAtTime(5e-4,a);c.gain.linearRampToValueAtTime(i,a+.03);c.gain.exponentialRampToValueAtTime(5e-4,a+r);o.connect(c);s.connect(l).connect(c);c.connect(window.SND?.sfx||e.destination);o.start(a);s.start(a);o.stop(a+r+.04);s.stop(a+r+.04)};return{clickOff(){const e=n();if(!e)return;r(e,392,0,.14,.08)},doorOpen(){const e=n();if(!e)return;r(e,523.25,0,.45,.11);r(e,659.25,.14,.55,.1)},chime(){if(window.BGM?.playEvening||window.SND?.evening)return;const e=n();if(!e)return;r(e,130.81,0,2.4,.09);r(e,196,.05,2.2,.07);[[523.25,0,.9],[587.33,.42,.85],[659.25,.84,1],[783.99,1.32,1.2],[659.25,1.9,1.8]].forEach(([t,n,i])=>r(e,t,n,i,.11))}}})();function x(e){if(!e)return``;if(window.FACE?.rawHeadKey){const t=FACE.rawHeadKey(e);if(t&&m[t])return t}const t=String(e).split(`@`)[0];return m[t]?t:``}const C=e=>/^face\/b\/h-.+-normal$/.test(e||``);function w(e,t,n,r,i,s){const c=t.replace(/-normal$/,`-${s}`),l=o()?.head;if(!l?.[c])return false;const u=l[t],d=a()?.src?.head?.(c);if(d&&!d.naturalWidth)window.PLIGHT?.releaseImg?.(d,true);if(!u||!d||!(d.naturalWidth||d.width)||d.complete===false)return false;const f=i*.56/274;e.drawImage(d,n-u.nx*f,r-i*.475+13*i/140-(u.cy||u.h)*f,u.w*f,u.h*f);return true}setTimeout(()=>{try{const e=c()?.head;if(C(e))for(const t of[`happy`,`shock`]){const n=e.replace(/-normal$/,`-${t}`);if(o()?.head?.[n])a().src.head(n)}}catch{}},1500);function T(e,t,n,r,i,a=`hero`){if(C(t))return w(e,t,n,r,i,`happy`);const o=x(t);const s=m[o];if(!s)return false;const[c,l,u,d,f,p,h,g]=s;const _=i*.56/274;const v=n;const y=r-i*.475+13*i/140;const b=e=>v+e*_;const T=e=>y+e*_;e.save();e.lineCap=`round`;e.lineJoin=`round`;const E=[{ex:c,ey:l,glass:g===1||g===2},{ex:u,ey:d,glass:g===1}];for(const t of E){const n=t.glass?`#fff0de`:h;const r=(t.glass?17.5:21.5)*_;const i=(t.glass?16.5:19.5)*_;e.fillStyle=n;e.beginPath();e.ellipse(b(t.ex),T(t.ey+7.5),r,i,0,0,Math.PI*2);e.fill()}e.fillStyle=h;e.beginPath();e.ellipse(b(f),T(p+.5),21*_,9.5*_,0,0,Math.PI*2);e.fill();e.fillStyle=`#ff9889`;e.globalAlpha=.52;const D=g===1?30:25;const O=g===1?24:20;e.beginPath();e.ellipse(b(c-O),T(l+D),15.5*_,8*_,0,0,Math.PI*2);e.fill();e.beginPath();e.ellipse(b(u+O),T(d+D),15.5*_,8*_,0,0,Math.PI*2);e.fill();e.globalAlpha=1;e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.6,6.2*_);for(const t of E){const n=(t.glass?11.5:13.5)*_;const r=(t.glass?12.5:14.5)*_;const i=T(t.ey+5.5);e.beginPath();e.moveTo(b(t.ex)-n,i);e.quadraticCurveTo(b(t.ex),i-r,b(t.ex)+n,i);e.stroke()}if(a===`mate`){e.fillStyle=`#e87e6c`;e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.2,4.6*_);e.beginPath();e.moveTo(b(f-12.5),T(p-3.5));e.quadraticCurveTo(b(f),T(p+13.5),b(f+12.5),T(p-3.5));e.closePath();e.fill();e.stroke()}else{e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.4,5.4*_);e.beginPath();e.moveTo(b(f-14),T(p-3.5));e.quadraticCurveTo(b(f),T(p+12),b(f+14),T(p-3.5));e.stroke()}e.restore();return true}function E(e,t,n,r,i){if(C(t))return w(e,t,n,r,i,`shock`);const a=m[x(t)];if(!a)return false;const[o,s,c,l,u,d,f,p]=a;const h=i*.56/274,g=r-i*.475+13*i/140;const _=e=>n+e*h,v=e=>g+e*h;e.save();e.lineCap=`round`;e.strokeStyle=`#1e1918`;for(const[t,n,r]of[[o,s,p>0],[c,l,p===1]]){const i=(r?13:16.5)*h;e.fillStyle=r?`#fff0de`:f;e.beginPath();e.ellipse(_(t),v(n+7.5),(r?17.5:21.5)*h,(r?16.5:19.5)*h,0,0,Math.PI*2);e.fill();e.fillStyle=`#fffdf8`;e.lineWidth=Math.max(2.2,4.4*h);e.beginPath();e.ellipse(_(t),v(n+1),i,i*1.08,0,0,Math.PI*2);e.fill();e.stroke();e.fillStyle=`#1e1918`;e.beginPath();e.arc(_(t+1),v(n+2),5.2*h,0,Math.PI*2);e.fill()}e.fillStyle=f;e.beginPath();e.ellipse(_(u),v(d+.5),21*h,9.5*h,0,0,Math.PI*2);e.fill();e.fillStyle=`#8d3f38`;e.lineWidth=Math.max(2,4*h);e.beginPath();e.ellipse(_(u),v(d+2),7.5*h,9*h,0,0,Math.PI*2);e.fill();e.stroke();e.restore();return true}function D(e,t,n,r,i,a){if(a===`happy`||a===`calm`)return T(e,t,n,r,i,`hero`);if(a===`shock`)return E(e,t,n,r,i);return false}function O(e,t){const n=a();const r=o();const i=c();const s=!!(n?.draw&&i);if(s&&r?.weapon&&!r.weapon[z]){r.weapon[z]={w:1,h:1,gx:0,gy:0}}let l=-1;let u=``;const d=e.team;if(Array.isArray(d)&&d.length){const e=d.find(e=>e!=null&&e>=0);if(typeof e===`number`)l=e;else if(e&&typeof e.n===`number`){l=e.n;u=e.name||``}}else if(typeof d===`number`&&d>=0){l=d}else if(window.TEAMS?.seats){const e=TEAMS.seats().who?.find(e=>e>=0);if(e!=null&&e>=0)l=e;else if(window.TEAMS?.metN){const e=TEAMS.metN()[0];if(e!=null&&e>=0)l=e}}if(l<0&&window.TEAMS?.person&&window.TMD?.members?.length){l=5}if(l>=0&&!u&&window.TMD?.members?.[l])u=String(TMD.members[l].name||``);u=u.trim().split(` `).pop();const f=!!(l>=0&&window.TEAMS?.person);const p=window.FACE?.of?FACE.of(null,t):null;const m=p?.hasNewArt&&typeof p.moodHeads?.happy===`string`&&p.moodHeads.happy.startsWith(`cut/face/`)?p.moodHeads.happy:``;let h=``;if(m&&r?.head){const e=m.replace(/^cut\//,``).replace(/\.(?:png|webp)$/i,``);if(r.head[e])h=e}const g={};const _={};let v=false;function y(){let e=false;let t=true;if(s&&!_.heroTired){const r=c()||i;const a=g.heroTired||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.heroTired=a;const o=a.getContext(`2d`);o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,360,360);const s=!!n.draw(o,{...r,wp:z,back:0,_noMood:true,x:180,y:348,H:330,p:n.IDLE,breath:0});if(s){_.heroTired=true;e=true}else t=false}if(s&&!_.heroHappy){const r=c()||i;const a=g.heroHappy||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.heroHappy=a;const o=a.getContext(`2d`);o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,360,360);const s=h||r.head;const l=!!n.draw(o,{...r,head:s,wp:z,back:0,_noMood:true,x:180,y:348,H:330,p:n.IDLE,breath:0});if(l){if(!h&&!r.skinId){T(o,r.head,180,348,330,`hero`)}_.heroHappy=true;e=true}else{t=false}}if(f&&!_.mateHappy){const r=g.mateHappy||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.mateHappy=r;const i=r.getContext(`2d`);i.setTransform(1,0,0,1,0,0);i.clearRect(0,0,360,360);const a=!!TEAMS.person(i,l,{x:180,y:348,H:320,p:n?.IDLE,_noMood:true});if(a){const t=window.TMD?.members?.[l]?.look?.head;const n=Object.keys(window.TMD?.pics||{}).some(e=>new RegExp(`^team-\\w+:${l}$`).test(e));if(!n&&t){T(i,t,180,348,320,`mate`)}_.mateHappy=true;e=true}else{t=false}}v=t;return e}function b(e){if(!e)return;y();e.querySelectorAll(`canvas.evn-cv`).forEach(e=>{const t=e.dataset.who;if(t.startsWith(`ride-`)){window.RIDEMORE22?.paint(e,{key:h});return}const n=e.dataset.flip===`1`;const r=g[t];if(!r||!_[t])return;const i=e.getContext(`2d`);if(!i)return;i.setTransform(1,0,0,1,0,0);i.clearRect(0,0,e.width,e.height);i.save();if(n){i.translate(e.width,0);i.scale(-1,1)}i.drawImage(r,0,0,e.width,e.height);i.restore();e.dataset.painted=`1`})}const x=window.PWR_ART||`power-art/`;return{hasHero:s,hasMate:f,mateId:l,mateName:u||`동료`,get ready(){return v},ensure:y,paint:b,heroSvg(e,n,r,i,a=false,o=false){if(!s){const a=o?`${x}hero.webp`:window.FACE?.of?FACE.of(null,t).moods.happy:`${x}hero-win.webp`;return`<image href="${a}" x="${e}" y="${n}" width="${r}" height="${i}" preserveAspectRatio="xMidYMax meet"/>`}const c=o?`heroTired`:`heroHappy`,l=window.RIDEMORE22?.svg(e,n,r,i,a,o);if(l)return l;return`<foreignObject class="evn-fo" x="${e}" y="${n}" width="${r}" height="${i}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="evn-cv" data-who="${c}" data-flip="${a?`1`:`0`}" width="${Math.round(r*2)}" height="${Math.round(i*2)}" style="width:${r}px;height:${i}px"></canvas></foreignObject>`},mateSvg(e,t,n,r,i=false){if(!f){return`<image href="${x}dev.webp" x="${e}" y="${t}" width="${n}" height="${r}" preserveAspectRatio="xMidYMax meet"/>`}return`<foreignObject class="evn-fo" x="${e}" y="${t}" width="${n}" height="${r}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="evn-cv" data-who="mateHappy" data-flip="${i?`1`:`0`}" width="${Math.round(n*2)}" height="${Math.round(r*2)}" style="width:${n}px;height:${r}px"></canvas></foreignObject>`}}}function k(e,t,n){const r=(t-e)/n.length;return n.map((t,n)=>`<rect x="-40" y="${(e+n*r).toFixed(1)}" width="470" height="${(r+1).toFixed(1)}" fill="${t}"/>`).join(``)}function A(e,t,n=`warm`){const r=n===`dusk`?[`#6c4e42`,`#486c87`,`#d87b62`,`#ee9f5b`,`#ffd272`,`#ffefc2`]:n===`deep`?[`#61453b`,`#3f617c`,`#cf735d`,`#ea9755`,`#fccb6c`,`#ffebc0`]:n===`winter`?[`#543c33`,`#775549`,`#806a5c`,`#c98e7b`,`#ebb890`,`#f8dfc2`]:n===`spring`?[`#3b6380`,`#998273`,`#e59a86`,`#f7bda0`,`#ffe0b8`,`#fff4d8`]:n===`night`?[`#382822`,`#5d4339`,`#7d594c`,`#bd685a`,`#e49257`,`#fad07a`]:[`#825d50`,`#8e7666`,`#e8896b`,`#f4a862`,`#ffd97a`,`#fff1c4`];return k(e,t,r)}function j(e=64,t=318){return`
      <g transform="translate(${t} ${e})">
        <path d="M8 -16A18 18 0 1 0 18 14A14 14 0 1 1 8 -16Z" fill="#fff4d8" stroke="${I}" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
      <path d="M52 58L55 50L58 58L66 61L58 64L55 72L52 64L44 61Z" fill="#fff4d8"/>
      <circle cx="122" cy="44" r="2.6" fill="#ffe694"/>
      <circle cx="242" cy="52" r="2.4" fill="#fff4d8"/>
      <path d="M192 80L194 75L196 80L201 82L196 84L194 89L192 84L187 82Z" fill="#ffe694"/>
    `}function M(e,t,n=1,r=`#ffe3b3`,i=`#ef9c72`){return`<g transform="translate(${e} ${t}) scale(${n})">
      <path d="M-46 12H48A14 14 0 0 0 44 -14A20 20 0 0 0 8 -22A18 18 0 0 0 -24 -12A14 14 0 0 0 -46 12Z" fill="${r}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-42 12H45A10 10 0 0 0 47 4H-40A10 10 0 0 0 -42 12Z" fill="${i}"/>
    </g>`}function N(e){if(e===`bus`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <rect x="4" y="6" width="28" height="22" rx="6" fill="#46738e" stroke="${F}" stroke-width="2.6"/>
        <rect x="8" y="10" width="20" height="10" rx="3" fill="#ffd97a" stroke="${F}" stroke-width="2"/>
        <circle cx="11" cy="24" r="2.3" fill="#fff4d8" stroke="${F}" stroke-width="1.6"/>
        <circle cx="25" cy="24" r="2.3" fill="#fff4d8" stroke="${F}" stroke-width="1.6"/>
        <rect x="8" y="28" width="5" height="4" rx="1.5" fill="${F}"/>
        <rect x="23" y="28" width="5" height="4" rx="1.5" fill="${F}"/>
      </svg>`}if(e===`cvs`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <path d="M14 9Q13 5 16 3M22 9Q21 5 24 3" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="10" y="12" width="16" height="20" rx="4" fill="#c8894c" stroke="${F}" stroke-width="2.6"/>
        <rect x="10" y="18" width="16" height="8" fill="#fffaf0" stroke="${F}" stroke-width="2"/>
        <ellipse cx="18" cy="12" rx="8" ry="2.6" fill="#f6ecd7" stroke="${F}" stroke-width="2.2"/>
      </svg>`}if(e===`puddle`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <path d="M18 5C10 5 5 11 5 17H31C31 11 26 5 18 5Z" fill="#5b8fb2" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M18 5V28Q18 32 14 32Q11 32 11 29" fill="none" stroke="${F}" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="18" cy="30" rx="11" ry="3.2" fill="#ffd97a" stroke="${F}" stroke-width="1.8"/>
      </svg>`}if(e===`bridge`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <circle cx="18" cy="14" r="6" fill="#ffd94d" stroke="${F}" stroke-width="2.2"/>
        <path d="M3 22H33M7 22Q12.5 13 18 22Q23.5 13 29 22" fill="none" stroke="${F}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M5 27H31M10 31H26" stroke="#397591" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`}if(e===`snow`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#855f51" stroke="${F}" stroke-width="2.4"/>
        <path d="M18 8V28M8 18H28M11 11L25 25M25 11L11 25" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="18" cy="18" r="3" fill="#ffd94d"/>
      </svg>`}if(e===`sakura`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <g transform="translate(18 18)">
          ${[0,72,144,216,288].map(e=>`<path d="M0 0C-5 -6 -5 -13 0 -14C5 -13 5 -6 0 0Z" transform="rotate(${e})" fill="#f8b8c4" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>`).join(``)}
          <circle cx="0" cy="0" r="3.2" fill="#ffd94d" stroke="${F}" stroke-width="1.6"/>
        </g>
      </svg>`}if(e===`firework`){return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <circle cx="18" cy="18" r="14" fill="#5d4339" stroke="${F}" stroke-width="2.4"/>
        ${[0,45,90,135,180,225,270,315].map((e,t)=>`<line x1="0" y1="-5" x2="0" y2="-11" transform="translate(18 18) rotate(${e})" stroke="${t%2?`#ff9d2b`:`#ffd94d`}" stroke-width="2.6" stroke-linecap="round"/>`).join(``)}
        <circle cx="18" cy="18" r="3" fill="#fffaf0"/>
      </svg>`}return`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
      <path d="M5 18C9 9 20 9 25 15L32 10L30 18L32 26L25 21C20 27 9 27 5 18Z" fill="#e59a3c" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="12" cy="16" r="1.8" fill="${F}"/>
      <path d="M17 14V22M21 15V21" stroke="#945d2a" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`}function ee(e){const t=Math.floor(e*5.6);const n=[0,1,2,3,4];return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="evn-far">
        ${A(0,620,`deep`)}
        ${j(82,316)}
        ${M(86,178,.9,`#f3b78b`,`#d97b62`)}
        ${M(326,226,.72,`#f5c493`,`#df8867`)}
      </g>
      <g class="evn-mid">
        <rect x="-8" y="390" width="94" height="360" fill="#62463c" stroke="${L}" stroke-width="2.5"/>
        <rect x="304" y="346" width="96" height="404" fill="#553d34" stroke="${L}" stroke-width="2.5"/>
        <rect x="76" y="162" width="238" height="568" rx="10" fill="#61453b" stroke="${F}" stroke-width="4"/>
        <rect x="76" y="162" width="238" height="30" rx="8" fill="#805c4e" stroke="${F}" stroke-width="3.5"/>
        <rect x="128" y="130" width="134" height="34" rx="8" fill="#fff4d8" stroke="${F}" stroke-width="3"/>
        <text x="195" y="152" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:15px;font-weight:700">금요일 18:00</text>
        ${n.map(e=>{const n=e>=t;const r=216+e*82;return[0,1,2,3].map(e=>{const t=98+e*50;return`<rect x="${t}" y="${r}" width="38" height="52" rx="5" fill="${n?`#ffe694`:`#362721`}" stroke="${F}" stroke-width="2.8"/>
              ${n?`<rect x="${t+4}" y="${r+4}" width="30" height="14" rx="3" fill="#fff8d6"/>`:``}`}).join(``)}).join(``)}
        <rect x="150" y="636" width="90" height="94" rx="6" fill="#ffe694" stroke="${F}" stroke-width="3.5"/>
        <path d="M195 636V730" stroke="${F}" stroke-width="3"/>
      </g>
      <g class="evn-near">
        <rect x="-10" y="726" width="410" height="130" fill="#48342c" stroke="${F}" stroke-width="4"/>
        <path d="M0 762H390" stroke="#745347" stroke-width="3" stroke-dasharray="28 18"/>
      </g>
    </svg>`}function te(e,t){const n=Math.min(1,e*1.25);const r=n*134;const i=e>=.45;const a=i?-4:0;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="evn-far">
        ${A(0,740,`warm`)}
        <circle cx="195" cy="416" r="82" fill="#ffd257"/>
        <circle cx="195" cy="416" r="58" fill="#fff6d1"/>
        ${M(92,224,.92)}
        ${M(296,260,.8)}
      </g>
      <g class="evn-mid">
        <rect x="0" y="576" width="390" height="270" fill="#d9c6a3" stroke="${L}" stroke-width="3"/>
        <path d="M110 576L24 844M280 576L366 844" stroke="#b89f78" stroke-width="3"/>
        ${i?`
          <!-- 문밖 노을 바람과 안도의 한숨 (얼굴이 풀리는 순간!) -->
          <path d="M58 468Q126 452 162 464" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
          <path d="M236 444Q286 432 332 448" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
          <path d="M266 408L270 396L274 408L286 412L274 416L270 428L266 416L254 412Z" fill="#ffd94d" stroke="${F}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M114 424L117 416L120 424L128 427L120 430L117 438L114 430L106 427Z" fill="#fffaf0" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>
        `:``}
        <g transform="translate(0 ${a})">
          <ellipse cx="195" cy="600" rx="54" ry="12" fill="#342520" opacity="0.22"/>
          ${t.heroSvg(97,388,196,220,false,!i)}
        </g>
      </g>
      <g class="evn-near">
        <g transform="translate(${(-r).toFixed(1)} 0)">
          <rect x="-10" y="0" width="205" height="844" fill="#62463c" stroke="${F}" stroke-width="5"/>
          <rect x="18" y="88" width="154" height="580" rx="8" fill="#bfe5f3" fill-opacity="0.34" stroke="${F}" stroke-width="4"/>
          <rect x="150" y="370" width="12" height="96" rx="6" fill="#ffd94d" stroke="${F}" stroke-width="3"/>
        </g>
        <g transform="translate(${r.toFixed(1)} 0)">
          <rect x="195" y="0" width="205" height="844" fill="#62463c" stroke="${F}" stroke-width="5"/>
          <rect x="218" y="88" width="154" height="580" rx="8" fill="#bfe5f3" fill-opacity="0.34" stroke="${F}" stroke-width="4"/>
          <rect x="228" y="370" width="12" height="96" rx="6" fill="#ffd94d" stroke="${F}" stroke-width="3"/>
        </g>
      </g>
    </svg>`}function P(e,t,n){const r=-(e*26);const i=-(e*88);const a=Math.sin(e*Math.PI*3)*4.5;const o=t>=6;const s=t>=3&&t<=5;const c=o?`#60453b`:s?`#6b3a3a`:`#7e5a4d`;const l=o?`#7e5a4d`:s?`#874c4c`:`#766356`;const u=o?`#7c5539`:s?`#c95c48`:`#3d7491`;const d=o?`#593b26`:s?`#9e4132`:`#745347`;const f=o?`99층 귀가차 · 노을길`:s?`M6118 광역 · 집으로`:`602 · 집으로 가는 길`;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <clipPath id="evn-bus-win">
          <rect x="18" y="138" width="354" height="356" rx="18"/>
        </clipPath>
        <clipPath id="evn-bus-seat-clip">
          <rect x="0" y="310" width="390" height="296"/>
        </clipPath>
      </defs>

      <g class="evn-far">
        <rect width="390" height="844" fill="${c}"/>
        <g clip-path="url(#evn-bus-win)">
          ${A(134,412,`warm`)}
          ${j(176,294)}
          <g transform="translate(${(134+r*.4).toFixed(1)} 354)">
            <circle cx="0" cy="0" r="64" fill="#ffe082" opacity="0.55"/>
            <circle cx="0" cy="0" r="44" fill="#ffefad"/>
            <circle cx="0" cy="0" r="30" fill="#fffaf0"/>
          </g>
          <g transform="translate(${r.toFixed(1)} 0)">
            ${M(84,212,.95,`#ffe5b8`,`#ef9a70`)}
            ${M(274,206,.82,`#ffdfb0`,`#e88d67`)}
            ${M(408,232,.72,`#ffe5b8`,`#ef9a70`)}
            <path d="M-30 392Q48 336 132 368Q224 328 310 364Q390 342 460 392V420H-30Z" fill="#917969"/>
            <rect x="234" y="294" width="6" height="60" fill="#7c6759"/>
            <rect x="228" y="308" width="18" height="10" rx="3" fill="#7c6759"/>
            <path d="M237 278V296" stroke="#7c6759" stroke-width="2.5"/>
            <path d="M-20 404V348H18V404M24 404V330H64V404M70 404V358H96V404M272 404V336H312V404M318 404V350H358V404M366 404V332H412V404" fill="#786457" stroke="${I}" stroke-width="1.5"/>
            ${[[32,342],[48,342],[32,360],[280,348],[296,362],[332,364],[376,344]].map(([e,t])=>`<rect x="${e}" y="${t}" width="7" height="9" rx="1" fill="#ffe694" opacity="0.88"/>`).join(``)}
            <rect x="-40" y="402" width="520" height="96" fill="#8c7565"/>
            <rect x="-40" y="402" width="520" height="18" fill="#e89469"/>
            <rect x="-40" y="420" width="520" height="16" fill="#f4b36d"/>
            <rect x="76" y="408" width="116" height="8" rx="4" fill="#ffe8a3"/>
            <rect x="92" y="424" width="84" height="7" rx="3.5" fill="#fff4c4"/>
            <rect x="108" y="440" width="56" height="6" rx="3" fill="#ffd97a"/>
            <rect x="116" y="456" width="38" height="5" rx="2.5" fill="#f4b36d"/>
            <path d="M-40 404H480" stroke="#7b584c" stroke-width="6"/>
            <path d="M18 404Q72 372 126 404M126 404Q180 372 234 404M234 404Q288 372 342 404M342 404Q396 372 450 404" fill="none" stroke="#7b584c" stroke-width="3.2"/>
            ${[32,92,152,212,272,332,392].map(e=>`<circle cx="${e}" cy="396" r="3" fill="#fff4b8"/>`).join(``)}
          </g>
        </g>
      </g>

      <g class="evn-mid">
        <g clip-path="url(#evn-bus-win)">
          <g transform="translate(${i.toFixed(1)} 0)">
            <rect x="-40" y="462" width="600" height="44" fill="#7a574b"/>
            ${[44,178,326,464].map((e,t)=>`
              <rect x="${e-4}" y="428" width="8" height="44" fill="#5e4534" stroke="${L}" stroke-width="2"/>
              <circle cx="${e}" cy="414" r="${26+t%2*5}" fill="#e6a835" stroke="${L}" stroke-width="2.2"/>
              <circle cx="${e-16}" cy="424" r="18" fill="#f5c64c" stroke="${L}" stroke-width="2"/>
              <circle cx="${e+17}" cy="422" r="17" fill="#d48c22" stroke="${L}" stroke-width="2"/>
            `).join(``)}
            ${[112,256,398].map(e=>`
              <path d="M${e} 472V358L${e+18} 352" fill="none" stroke="#715145" stroke-width="4" stroke-linecap="round"/>
              <ellipse cx="${e+20}" cy="354" rx="8" ry="4" fill="#fff4b8" stroke="${L}" stroke-width="1.8"/>
            `).join(``)}
          </g>
          <path d="M52 140L106 140L24 316L18 260Z" fill="#ffffff" opacity="0.22"/>
          <path d="M242 140L270 140L178 334L154 334Z" fill="#ffffff" opacity="0.16"/>
          <rect x="206" y="138" width="12" height="356" fill="${c}" stroke="${F}" stroke-width="3"/>
          <path d="M40 138L164 138L286 494L152 494Z" fill="#ffd97a" opacity="0.16"/>
        </g>

        <rect x="0" y="0" width="390" height="134" fill="${l}"/>
        <rect x="0" y="114" width="390" height="24" fill="${c}"/>
        <path d="M0 114H390M0 138H390" stroke="${F}" stroke-width="3.2"/>
        <rect x="64" y="64" width="262" height="40" rx="10" fill="#2c201b" stroke="${F}" stroke-width="3.2"/>
        <rect x="70" y="70" width="250" height="28" rx="6" fill="#4b362e"/>
        <circle cx="84" cy="84" r="5" fill="#2cc0a2"/>
        <text x="202" y="90" text-anchor="middle" fill="#ffd94d" style="font-family:var(--evn-fb);font-size:15px;font-weight:700">${f}</text>

        <rect x="18" y="138" width="354" height="356" rx="18" fill="none" stroke="${F}" stroke-width="4.5"/>
        <rect x="8" y="490" width="374" height="18" rx="6" fill="#fbf7ef" stroke="${F}" stroke-width="3.5"/>
        <rect x="8" y="502" width="374" height="6" rx="3" fill="#eedbb5"/>

        ${o?`
          <g transform="translate(195 138) rotate(${(a*.8).toFixed(1)})">
            <path d="M0 0V36" stroke="${F}" stroke-width="2.5"/>
            <path d="M0 32L-14 56H14Z" fill="#74e0c8" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>
          </g>
        `:`
          <rect x="-8" y="130" width="406" height="9" fill="#f6ecd7" stroke="${F}" stroke-width="2.8"/>
          ${[62,148,242,326].map((e,t)=>`
            <g transform="translate(${e} 138) rotate(${(a+(t%2?1.5:-1.5)).toFixed(1)})">
              <rect x="-5" y="0" width="10" height="36" rx="3" fill="#fbf7ef" stroke="${F}" stroke-width="2.5"/>
              <path d="M-16 36H16L19 64Q19 72 11 72H-11Q-19 72 -19 64Z" fill="none" stroke="${F}" stroke-width="6" stroke-linejoin="round"/>
              <path d="M-16 36H16L19 64Q19 72 11 72H-11Q-19 72 -19 64Z" fill="none" stroke="#ffd94d" stroke-width="3" stroke-linejoin="round"/>
            </g>
          `).join(``)}
        `}
      </g>

      <g class="evn-near">
        <rect x="0" y="508" width="390" height="336" fill="${c}"/>
        <rect x="0" y="612" width="390" height="232" fill="#553d34"/>
        <path d="M0 612H390" stroke="${F}" stroke-width="4"/>

        <!-- 오른쪽 노란 세로 봉: 의자 뒤(y=600)에서 깔끔하게 끊어 하단 카드와 겹치지 않음 -->
        <rect x="348" y="136" width="16" height="464" fill="#ffd94d" stroke="${F}" stroke-width="3.8"/>
        <rect x="351" y="136" width="5" height="464" fill="#fff4b8"/>
        <rect x="344" y="592" width="24" height="12" rx="4" fill="#78564a" stroke="${F}" stroke-width="3"/>
        ${o?``:`
          <g transform="translate(356 418)">
            <rect x="-18" y="-30" width="36" height="60" rx="10" fill="#e5624e" stroke="${F}" stroke-width="3.5"/>
            <rect x="-11" y="-18" width="22" height="22" rx="6" fill="#fffaf0" stroke="${F}" stroke-width="2.5"/>
            <text x="0" y="-3" text-anchor="middle" fill="#e5624e" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">벨</text>
            <circle cx="0" cy="16" r="5" fill="#ffd94d" stroke="${F}" stroke-width="2"/>
          </g>
        `}

        <!-- 좌석 등받이 둘 -->
        <rect x="34" y="458" width="136" height="178" rx="22" fill="${u}" stroke="${F}" stroke-width="4"/>
        <rect x="44" y="468" width="116" height="34" rx="12" fill="#fffaf0" stroke="${F}" stroke-width="2.6"/>
        <rect x="34" y="596" width="136" height="40" rx="12" fill="${d}"/>
        <rect x="34" y="458" width="136" height="178" rx="22" fill="none" stroke="${F}" stroke-width="4"/>

        <rect x="192" y="458" width="136" height="178" rx="22" fill="${u}" stroke="${F}" stroke-width="4"/>
        <rect x="202" y="468" width="116" height="34" rx="12" fill="#fffaf0" stroke="${F}" stroke-width="2.6"/>
        <rect x="192" y="596" width="136" height="40" rx="12" fill="${d}"/>
        <rect x="192" y="458" width="136" height="178" rx="22" fill="none" stroke="${F}" stroke-width="4"/>

        <!-- 창가에 기대앉은 웃는 주인공 & 팀원 -->
        <g clip-path="url(#evn-bus-seat-clip)">
          <g transform="translate(0 ${(Math.sin(e*Math.PI*4)*1.6).toFixed(1)})">
            <g transform="rotate(-4 102 536)">
              ${n.heroSvg(18,424,166,204,false)}
            </g>
            <g transform="rotate(2 258 536)">
              ${n.mateSvg(176,430,164,198,true)}
            </g>
          </g>
        </g>

        <rect x="24" y="600" width="314" height="44" rx="12" fill="${d}" stroke="${F}" stroke-width="4"/>
        <rect x="30" y="604" width="302" height="11" rx="5" fill="${u}"/>
        <g transform="translate(102 588) rotate(-5)">
          <rect x="-38" y="-24" width="76" height="52" rx="12" fill="#855f51" stroke="${F}" stroke-width="3.5"/>
          <rect x="-32" y="-18" width="64" height="17" rx="6" fill="#816c5e"/>
          <rect x="-12" y="-5" width="24" height="12" rx="4" fill="#ffd94d" stroke="${F}" stroke-width="2.2"/>
          <path d="M-14 -24Q0 -36 14 -24" fill="none" stroke="${F}" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g transform="translate(258 588) rotate(3)">
          <rect x="-34" y="-22" width="54" height="46" rx="10" fill="#e8d6b3" stroke="${F}" stroke-width="3.4"/>
          <path d="M-18 -22Q-7 -35 4 -22" fill="none" stroke="${F}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="12" y="-24" width="24" height="38" rx="5" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
          <rect x="10" y="-28" width="28" height="9" rx="3" fill="#2cc0a2" stroke="${F}" stroke-width="2.6"/>
          <rect x="12" y="-10" width="24" height="12" fill="#e8c388" stroke="${F}" stroke-width="2.2"/>
        </g>
      </g>
    </svg>`}function e(e,t,n){const r=-(e*18);const i=-(e*14);const a=Math.sin(e*Math.PI*3)*3;const o=t>=6;const s=t>=3;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="evn-far">
        ${A(0,340,`dusk`)}
        ${j(76,268)}
        <g transform="translate(${r.toFixed(1)} 0)">
          ${M(92,134,.88,`#f5c094`,`#dc8064`)}
          ${M(278,128,.72,`#f7cba0`,`#e38c6a`)}
        </g>
        <rect x="-6" y="198" width="112" height="160" fill="#6b5a4e" stroke="${I}" stroke-width="2"/>
        <rect x="-6" y="198" width="112" height="10" fill="#5d8c78"/>
        <rect x="26" y="176" width="24" height="22" rx="4" fill="#967d6d" stroke="${I}" stroke-width="1.8"/>
        <rect x="118" y="174" width="144" height="184" fill="#805c4e" stroke="${I}" stroke-width="2"/>
        <rect x="118" y="174" width="144" height="10" fill="#527d6b"/>
        <rect x="278" y="188" width="118" height="170" fill="#705d51" stroke="${I}" stroke-width="2"/>
        <rect x="278" y="188" width="118" height="10" fill="#5d8c78"/>
        ${[[14,224],[54,224],[142,202],[186,202],[224,202],[302,214],[344,214]].map(([e,t],n)=>`
          <rect x="${e}" y="${t}" width="24" height="28" rx="3" fill="${n%3===1?`#62463c`:`#ffe694`}" stroke="${I}" stroke-width="1.6"/>
        `).join(``)}
        <rect x="334" y="76" width="11" height="270" fill="#78564a" stroke="${I}" stroke-width="1.8"/>
        <rect x="318" y="102" width="42" height="7" rx="2" fill="#78564a"/>
        <path d="M-10 132Q160 166 334 106M-10 150Q160 182 334 122M345 106Q372 114 402 108" fill="none" stroke="#6e5b4f" stroke-width="1.8"/>
      </g>

      <g class="evn-mid">
        <rect x="22" y="246" width="346" height="332" fill="#fbf7ef" stroke="${F}" stroke-width="3.8"/>
        <rect x="14" y="236" width="362" height="62" rx="8" fill="#fffaf0" stroke="${F}" stroke-width="3.8"/>
        <rect x="16" y="238" width="358" height="14" rx="4" fill="#2cc0a2"/>
        <rect x="16" y="284" width="358" height="12" rx="4" fill="#ff9d2b"/>
        <path d="M16 252H374M16 284H374" stroke="${F}" stroke-width="2.4"/>
        <rect x="34" y="256" width="44" height="24" rx="6" fill="#62463c" stroke="${F}" stroke-width="2"/>
        <text x="56" y="273" text-anchor="middle" fill="#ffd94d" style="font-family:var(--evn-fb);font-size:14px;font-weight:700">24시</text>
        <text x="196" y="275" text-anchor="middle" fill="${F}" style="font-family:var(--evn-ft);font-size:22px">쉼터 편의점</text>
        <rect x="314" y="258" width="46" height="20" rx="5" fill="#2cc0a2" stroke="${F}" stroke-width="2"/>
        <text x="337" y="272" text-anchor="middle" fill="#ffffff" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">영업중</text>

        <rect x="36" y="310" width="218" height="224" rx="6" fill="#fae6b4" stroke="${F}" stroke-width="3.2"/>
        <rect x="38" y="312" width="214" height="44" fill="#ffe7a8"/>
        <rect x="38" y="492" width="214" height="40" fill="#e3c68a"/>
        ${[376,426,476].map((e,t)=>`
          <rect x="48" y="${e}" width="114" height="7" rx="2" fill="#c8894c" stroke="${L}" stroke-width="1.8"/>
          ${[0,1,2,3].map(n=>`<rect x="${54+n*26}" y="${e-24}" width="20" height="24" rx="3" fill="${[`#f2574c`,`#ffd94d`,`#2cc0a2`,`#ff9d2b`][(n+t)%4]}" stroke="${L}" stroke-width="1.8"/>`).join(``)}
        `).join(``)}
        <rect x="174" y="330" width="68" height="178" rx="5" fill="#f9f2e4" stroke="${L}" stroke-width="2.4"/>
        ${[364,404,444,484].map(e=>`
          <path d="M176 ${e}H240" stroke="${L}" stroke-width="2"/>
          <rect x="182" y="${e-22}" width="12" height="20" rx="2" fill="#ff9d2b" stroke="${L}" stroke-width="1.5"/>
          <rect x="199" y="${e-22}" width="12" height="20" rx="2" fill="#2cc0a2" stroke="${L}" stroke-width="1.5"/>
          <rect x="216" y="${e-22}" width="12" height="20" rx="2" fill="#ffd94d" stroke="${L}" stroke-width="1.5"/>
        `).join(``)}
        <g transform="translate(88 334) rotate(-5)">
          <rect x="-26" y="-14" width="52" height="28" rx="6" fill="#ffd94d" stroke="${F}" stroke-width="2.4"/>
          <text x="0" y="6" text-anchor="middle" fill="#b92f2c" style="font-family:var(--evn-fb);font-size:15px;font-weight:700">1+1</text>
        </g>

        <rect x="266" y="310" width="90" height="264" rx="5" fill="#fff8e0" stroke="${F}" stroke-width="3.2"/>
        <path d="M311 310V574" stroke="${L}" stroke-width="2.6"/>
        <rect x="274" y="424" width="74" height="18" rx="4" fill="#2cc0a2" opacity="0.85"/>
        <text x="311" y="437" text-anchor="middle" fill="#ffffff" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">어서 오세요</text>

        <rect x="-10" y="568" width="410" height="280" fill="#efdebc" stroke="${F}" stroke-width="3.5"/>
        <polygon points="36,568 356,568 390,680 0,680" fill="#f7e8c3" opacity="0.48"/>
        <path d="M0 618H390M0 668H390M0 718H390" stroke="#c5b8b0" stroke-width="2"/>
        <path d="M78 568L52 720M195 568V720M312 568L338 720" stroke="#c5b8b0" stroke-width="2"/>
      </g>

      <g class="evn-near">
        <rect x="40" y="514" width="66" height="94" rx="14" fill="#ffffff" stroke="${F}" stroke-width="3.6"/>
        <rect x="48" y="524" width="50" height="24" rx="8" fill="#fbf7ef" stroke="${F}" stroke-width="2.2"/>
        <rect x="284" y="514" width="66" height="94" rx="14" fill="#ffffff" stroke="${F}" stroke-width="3.6"/>
        <rect x="292" y="524" width="50" height="24" rx="8" fill="#fbf7ef" stroke="${F}" stroke-width="2.2"/>

        <g transform="translate(0 ${(Math.sin(e*Math.PI*2)*1.4).toFixed(1)})">
          ${n.heroSvg(24,424,154,188,false)}
          ${n.mateSvg(212,428,152,184,true)}
        </g>

        <ellipse cx="195" cy="662" rx="92" ry="16" fill="#342520" opacity="0.24"/>
        <path d="M138 594L126 658M252 594L264 658M195 596V656" stroke="${F}" stroke-width="11" stroke-linecap="round"/>
        <path d="M138 594L126 658M252 594L264 658M195 596V656" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>

        <ellipse cx="195" cy="596" rx="96" ry="24" fill="#f6ecd7" stroke="${F}" stroke-width="4"/>
        <ellipse cx="195" cy="588" rx="96" ry="22" fill="#ffffff" stroke="${F}" stroke-width="4"/>
        <ellipse cx="195" cy="590" rx="6" ry="2.2" fill="#f6ecd7" stroke="${F}" stroke-width="1.8"/>

        ${[[152,578,`#c8894c`,`#fff4d8`],[234,576,`#855f51`,`#e5fbf5`]].map(([e,t,n,r],o)=>`
          <g transform="translate(${e} ${t})">
            <ellipse cx="0" cy="14" rx="14" ry="4.5" fill="#342520" opacity="0.2"/>
            <rect x="-12" y="-22" width="24" height="34" rx="5" fill="${n}" stroke="${F}" stroke-width="3"/>
            <rect x="-12" y="-10" width="24" height="12" fill="${r}" stroke="${F}" stroke-width="2.2"/>
            <ellipse cx="0" cy="-22" rx="12" ry="3.8" fill="#f6ecd7" stroke="${F}" stroke-width="2.5"/>
            <circle cx="3" cy="-22" r="2.2" fill="${F}"/>
            <g transform="translate(${(a*(o?-1:1)).toFixed(1)} ${(i*.4).toFixed(1)})">
              <path d="M-4 -30Q-10 -41 -2 -50Q4 -58 -2 -66" fill="none" stroke="${I}" stroke-width="5.2" stroke-linecap="round" opacity="0.45"/>
              <path d="M-4 -30Q-10 -41 -2 -50Q4 -58 -2 -66" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M6 -32Q12 -42 5 -51Q0 -58 6 -65" fill="none" stroke="${I}" stroke-width="4.4" stroke-linecap="round" opacity="0.4"/>
              <path d="M6 -32Q12 -42 5 -51Q0 -58 6 -65" fill="none" stroke="#fffaf0" stroke-width="2.8" stroke-linecap="round"/>
            </g>
          </g>
        `).join(``)}

        ${o?`
          <g transform="translate(193 586)">
            <rect x="-16" y="-16" width="32" height="22" rx="4" fill="#ffd94d" stroke="${F}" stroke-width="2.6"/>
            <text x="0" y="-1" text-anchor="middle" fill="#b92f2c" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">1+1</text>
          </g>
        `:s?`
          <g transform="translate(193 584)">
            <path d="M-15 6L0 -18L15 6Z" fill="#62463c" stroke="${F}" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="-6" y="-4" width="12" height="7" rx="2" fill="#f2574c"/>
          </g>
        `:`
          <g transform="translate(193 584)">
            <path d="M-14 6L0 -16L14 6Z" fill="#62463c" stroke="${F}" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="-6" y="-4" width="12" height="7" rx="2" fill="#ffd94d"/>
          </g>
        `}

        <path d="M52 608L44 662M94 608L98 656M296 608L292 656M338 608L346 662" stroke="${F}" stroke-width="9" stroke-linecap="round"/>
        <path d="M52 608L44 662M94 608L98 656M296 608L292 656M338 608L346 662" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>

        <g transform="translate(342 662)">
          <ellipse cx="0" cy="10" rx="22" ry="6" fill="#342520" opacity="0.22"/>
          <path d="M-16 8Q-18 -10 0 -10Q18 -10 18 8Z" fill="#f4a84e" stroke="${F}" stroke-width="2.8"/>
          <circle cx="-11" cy="-8" r="10.5" fill="#f4a84e" stroke="${F}" stroke-width="2.8"/>
          <path d="M-18 -15L-16 -23L-10 -17M-4 -15L-2 -23L-8 -17" fill="#f4a84e" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-15 -8H-12M-9 -8H-6" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M14 4Q26 2 24 -7" fill="none" stroke="${F}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M14 4Q26 2 24 -7" fill="none" stroke="#f4a84e" stroke-width="3.2" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`}function t(e,t,n){const r=-(e*14);const i=e*22;const a=Math.abs(Math.sin(e*Math.PI*5))*4;const o=Math.sin(e*Math.PI*3)*3;const s=t>=6?`회장님도 3마리 2,000원`:`팥 · 슈크림 · 3마리 2,000원`;const c=(e,t,n=0,r=1)=>`<g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
      <path d="M-16 0C-12 -10 2 -10 8 -3L16 -9L13 0L16 9L8 3C2 10 -12 10 -16 0Z" fill="#e59a3c" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-13 2C-9 8 1 8 7 3L13 7L12 2Z" fill="#c47720"/>
      <circle cx="-9" cy="-2" r="1.6" fill="${F}"/>
      <path d="M-3 -5V5M2 -4V4" stroke="#945d2a" stroke-width="2" stroke-linecap="round"/>
    </g>`;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="evn-far">
        ${A(0,350,`deep`)}
        ${j(74,256)}
        <g transform="translate(${r.toFixed(1)} 0)">
          ${M(102,134,.84,`#f6c394`,`#db7d62`)}
          ${M(308,128,.72,`#f8ce9e`,`#e38a66`)}
        </g>
        <rect x="-6" y="172" width="128" height="240" fill="#855f51" stroke="${I}" stroke-width="2"/>
        <rect x="132" y="152" width="154" height="260" fill="#725246" stroke="${I}" stroke-width="2"/>
        <rect x="292" y="168" width="106" height="244" fill="#6b594d" stroke="${I}" stroke-width="2"/>
        <rect x="92" y="182" width="26" height="58" rx="5" fill="#fff4d8" stroke="${I}" stroke-width="2"/>
        <text x="105" y="206" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:14px;font-weight:700">세</text>
        <text x="105" y="228" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:14px;font-weight:700">탁</text>
        <rect x="302" y="178" width="26" height="58" rx="5" fill="#ffe694" stroke="${I}" stroke-width="2"/>
        <text x="315" y="202" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:14px;font-weight:700">문</text>
        <text x="315" y="224" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:14px;font-weight:700">구</text>
        <circle cx="38" cy="296" r="46" fill="#d9962b" stroke="${I}" stroke-width="2"/>
        <circle cx="72" cy="312" r="32" fill="#eab342" stroke="${I}" stroke-width="2"/>
      </g>

      <g class="evn-mid">
        <rect x="0" y="366" width="390" height="200" fill="#6b5d5a" stroke="${L}" stroke-width="2.5"/>
        <path d="M0 402H390M0 438H390M0 474H390" stroke="#574a48" stroke-width="2"/>
        <rect x="-10" y="556" width="410" height="296" fill="#ae9b8e" stroke="${F}" stroke-width="3.8"/>
        <polygon points="44,556 346,556 382,684 8,684" fill="#f7d894" opacity="0.34"/>
        <path d="M0 606H390M0 662H390" stroke="#9b8474" stroke-width="2"/>

        <rect x="52" y="286" width="8" height="272" fill="#78564a" stroke="${F}" stroke-width="2.8"/>
        <rect x="330" y="286" width="8" height="272" fill="#78564a" stroke="${F}" stroke-width="2.8"/>
        <rect x="60" y="308" width="270" height="160" fill="#f5dca2" stroke="${F}" stroke-width="3"/>
        <rect x="62" y="310" width="266" height="44" fill="#ffd97a"/>

        <g transform="translate(274 414)">
          <circle cx="0" cy="-26" r="19" fill="#fbd7b9" stroke="${F}" stroke-width="3"/>
          <path d="M-20 -32Q0 -50 20 -32Z" fill="#62463c" stroke="${F}" stroke-width="2.8"/>
          <path d="M-7 -24Q-4 -27 -1 -24M5 -24Q8 -27 11 -24" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-4 -16Q2 -12 8 -16" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-24 26V-4Q-24 -12 -14 -12H14Q24 -12 24 -4V26Z" fill="#e5624e" stroke="${F}" stroke-width="3"/>
          <rect x="-16" y="-4" width="32" height="30" rx="4" fill="#fffaf0" stroke="${F}" stroke-width="2.4"/>
        </g>

        ${[0,1,2,3,4,5,6].map(e=>{const t=36+e*45.5;return`<path d="M${t.toFixed(1)} 248H${(t+45.5).toFixed(1)}L${(t+47.5).toFixed(1)} 296Q${(t+23.7).toFixed(1)} 312 ${(t-2).toFixed(1)} 296Z" fill="${e%2?`#fff4d8`:`#e5624e`}" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>`}).join(``)}

        <rect x="78" y="318" width="234" height="58" rx="10" fill="#ffd94d" stroke="${F}" stroke-width="3.5"/>
        <rect x="82" y="322" width="226" height="10" rx="5" fill="#fff4b8"/>
        <text x="195" y="349" text-anchor="middle" fill="${F}" style="font-family:var(--evn-ft);font-size:23px">붕 어 빵</text>
        <text x="195" y="368" text-anchor="middle" fill="#7a3e08" style="font-family:var(--evn-fb);font-size:13px;font-weight:700">${s}</text>

        <path d="M62 304Q88 320 112 310M278 310Q302 320 328 304" fill="none" stroke="${F}" stroke-width="2.4"/>
        ${[68,322].map(e=>`
          <g transform="translate(${e} 336)">
            <circle cx="0" cy="0" r="18" fill="#ffd94d" opacity="0.48"/>
            <rect x="-4" y="-13" width="8" height="6" rx="2" fill="#62463c" stroke="${F}" stroke-width="2"/>
            <circle cx="0" cy="0" r="9" fill="#fff8d6" stroke="${F}" stroke-width="2.5"/>
          </g>
        `).join(``)}

        <rect x="46" y="454" width="298" height="106" rx="8" fill="#c8894c" stroke="${F}" stroke-width="4"/>
        <rect x="46" y="536" width="298" height="24" rx="6" fill="#945d2a"/>
        <path d="M96 454V560M146 454V560M196 454V560M246 454V560M296 454V560" stroke="#945d2a" stroke-width="2.2" opacity="0.55"/>
        <rect x="46" y="454" width="298" height="106" rx="8" fill="none" stroke="${F}" stroke-width="4"/>

        <rect x="74" y="438" width="96" height="18" rx="4" fill="#62463c" stroke="${F}" stroke-width="3"/>
        ${c(100,434,0,.72)}
        ${c(144,434,0,.72)}
        <rect x="184" y="440" width="82" height="16" rx="6" fill="#fffaf0" stroke="${F}" stroke-width="2.8"/>
        ${c(204,434,-12,.92)}
        ${c(232,436,10,.92)}
        ${c(218,422,-4,.95)}
        <g transform="translate(${o.toFixed(1)} 0)">
          <path d="M104 422Q97 408 106 394M140 420Q148 406 138 392M216 408Q208 394 218 380" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
        </g>

        ${[[34,586,18],[94,636,-22],[298,594,34],[344,650,-14],[176,654,12]].map(([e,t,n])=>`
          <path d="M0 0L-8 -10Q0 -15 8 -10Z" transform="translate(${e} ${t}) rotate(${n})" fill="#ffd94d" stroke="${F}" stroke-width="1.8" stroke-linejoin="round"/>
        `).join(``)}
      </g>

      <g class="evn-near">
        <g transform="translate(${i.toFixed(1)} ${(-a).toFixed(1)})">
          <ellipse cx="128" cy="664" rx="52" ry="11" fill="#342520" opacity="0.24"/>
          <ellipse cx="256" cy="664" rx="50" ry="11" fill="#342520" opacity="0.24"/>
          ${n.heroSvg(42,474,172,194,false)}
          ${n.mateSvg(174,480,166,188,true)}

          <g transform="translate(154 606) rotate(-5)">
            ${c(-8,-24,-68,.8)}
            ${c(11,-22,-112,.8)}
            <path d="M-23 -18H23L19 30H-19Z" fill="#e8c388" stroke="${F}" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M-19 12H19L18 30H-18Z" fill="#cfa260"/>
            <path d="M-23 -18H23L19 30H-19Z" fill="none" stroke="${F}" stroke-width="3.5" stroke-linejoin="round"/>
            <rect x="-15" y="-4" width="30" height="15" rx="4" fill="#fffaf0" stroke="${F}" stroke-width="2"/>
            <text x="0" y="7" text-anchor="middle" fill="#b92f2c" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">붕어</text>
            <path d="M18 -34Q24 -42 18 -50" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
          </g>

          <g transform="translate(226 592) rotate(14)">
            ${c(0,0,0,.88)}
          </g>
        </g>

        <rect x="-14" y="616" width="44" height="72" rx="10" fill="#553d34" stroke="${F}" stroke-width="3.5"/>
        <circle cx="14" cy="606" r="24" fill="#32554c" stroke="${F}" stroke-width="3.2"/>
        <circle cx="-4" cy="614" r="18" fill="#25423b" stroke="${F}" stroke-width="3"/>
      </g>
    </svg>`}function n(e,t,n){const r=-(e*14);const i=e*18;const a=Math.abs(Math.sin(e*Math.PI*4))*3.5;const o=e*22%22;const s=t>=6?`#78564a`:t>=3?`#7f5b4e`:`#bfe5f3`;const c=t>=6?`#ffd94d`:`#c8894c`;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <clipPath id="evn-puddle-clip">
          <path d="M62 612C76 584 150 572 224 576C294 580 342 600 330 626C318 652 246 664 166 658C96 652 48 638 62 612Z"/>
        </clipPath>
      </defs>

      <!-- ── 1겹: 비 갠 뒤 살구빛 노을 · 옅은 납작 무지개 · 동네 지붕 ── -->
      <g class="evn-far">
        ${A(0,355,`warm`)}
        <!-- 비 갠 뒤 납작 3색 무지개 띠 (빛 번짐 0) -->
        <path d="M-24 276A220 185 0 0 1 224 114" fill="none" stroke="#f28c76" stroke-width="11" opacity="0.55"/>
        <path d="M-14 282A210 175 0 0 1 226 125" fill="none" stroke="#ffe184" stroke-width="10" opacity="0.55"/>
        <path d="M-4 288A200 165 0 0 1 228 136" fill="none" stroke="#7fd4be" stroke-width="10" opacity="0.52"/>
        ${j(82,314)}
        <g transform="translate(${r.toFixed(1)} 0)">
          ${M(114,152,.92,`#fff5e0`,`#f0a67e`)}
          ${M(286,174,.78,`#ffe9c4`,`#e89872`)}
        </g>
        <!-- 골목 끝 멀리 보이는 주택 지붕 & 전깃줄 -->
        <path d="M98 352V244L142 214L188 244V352Z" fill="#796557" stroke="${I}" stroke-width="2"/>
        <path d="M188 352V234H268V352Z" fill="#855f51" stroke="${I}" stroke-width="2"/>
        <rect x="132" y="264" width="22" height="24" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>
        <rect x="208" y="258" width="20" height="24" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>
        <rect x="236" y="258" width="20" height="24" rx="3" fill="#62463c" stroke="${I}" stroke-width="1.6"/>
        <path d="M-8 196Q195 236 398 188M-8 214Q195 250 398 206" fill="none" stroke="${I}" stroke-width="1.8"/>
      </g>

      <!-- ── 2겹: 비에 젖은 빨간 벽돌 담장 · 정겨운 골목 가로등 · 젖은 아스팔트 ── -->
      <g class="evn-mid">
        <!-- 왼쪽 빨간 벽돌 집 담장 -->
        <polygon points="-10,162 114,258 114,522 -10,584" fill="#9c5b4b" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M0 246L114 316M0 318L114 374M0 392L114 434M0 468L114 494" stroke="#7d4437" stroke-width="2.2"/>
        <!-- 담장 위 화분 2개 + 따뜻한 창문 -->
        <polygon points="24,258 84,292 84,358 24,332" fill="#ffe694" stroke="${F}" stroke-width="3"/>
        <path d="M54 275V345M24 295L84 325" stroke="${F}" stroke-width="2.4"/>
        <!-- 대문 옆 노란 우체통 -->
        <rect x="74" y="422" width="28" height="36" rx="5" fill="#e5624e" stroke="${F}" stroke-width="2.8"/>
        <rect x="79" y="430" width="18" height="5" rx="2" fill="#342520"/>

        <!-- 오른쪽 크림색 주택 담장 & 골목 가게 -->
        <polygon points="400,152 276,256 276,522 400,584" fill="#e5d7be" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <polygon points="276,256 400,152 400,174 276,274" fill="#6e5c50" stroke="${F}" stroke-width="3"/>
        <!-- 골목 세탁소 작은 간판 -->
        <polygon points="292,318 378,284 378,342 292,366" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        <text x="335" y="335" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:15px;font-weight:700">동네 세탁</text>
        <!-- 따뜻한 골목 가로등 -->
        <path d="M276 522V238L244 226" fill="none" stroke="${F}" stroke-width="7" stroke-linecap="round"/>
        <path d="M276 522V238L244 226" fill="none" stroke="#6f5c50" stroke-width="3" stroke-linecap="round"/>
        <circle cx="242" cy="232" r="20" fill="#ffd94d" opacity="0.34"/>
        <ellipse cx="242" cy="232" rx="12" ry="7" fill="#fff8d6" stroke="${F}" stroke-width="2.6"/>

        <!-- 비에 젖어 차분해진 골목 아스팔트 길 -->
        <polygon points="114,516 276,516 410,602 410,854 -20,854 -20,602" fill="#756255" stroke="${F}" stroke-width="3.6"/>
        <polygon points="114,516 276,516 336,574 54,574" fill="#8c7565"/>
        <!-- 길 양옆 빗물 배수로 선 -->
        <path d="M114 516L-10 618M276 516L400 618" stroke="#6d4e43" stroke-width="3"/>

        <!-- 비 갠 뒤 담장 위 빗방울 3개 -->
        <circle cx="28" cy="496" r="4" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
        <circle cx="358" cy="488" r="4" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
      </g>

      <!-- ── 3겹: 노을과 구름이 거꾸로 비친 큰 웅덩이 + 우산 접어 들고 비켜 걷는 주인공·팀원 ── -->
      <g class="evn-near">
        <!-- 웅덩이 안 거꾸로 비친 노을 색 띠 + 흰 구름 + 퍼지는 동심원 물결! -->
        <g clip-path="url(#evn-puddle-clip)">
          <rect x="44" y="570" width="302" height="24" fill="#fff1c4"/>
          <rect x="44" y="594" width="302" height="20" fill="#ffd97a"/>
          <rect x="44" y="614" width="302" height="22" fill="#f4a862"/>
          <rect x="44" y="636" width="302" height="28" fill="#8e7666"/>
          <!-- 거꾸로 비친 구름 -->
          <g transform="translate(${(194+r*.5).toFixed(1)} 616) scale(0.95 -0.78)">
            ${M(0,0,1,`#fffaf0`,`#ffe3b3`)}
          </g>
          <!-- 잔잔히 퍼지는 물결 링 -->
          <ellipse cx="198" cy="618" rx="${(18+o).toFixed(1)}" ry="${(5+o*.28).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="${(1-o/24).toFixed(2)}"/>
          <ellipse cx="268" cy="604" rx="${(10+(o+11)%22*.7).toFixed(1)}" ry="${(3+(o+11)%22*.2).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.72"/>
        </g>
        <!-- 웅덩이 테두리 먹선 + 밝은 물가 선 -->
        <path d="M62 612C76 584 150 572 224 576C294 580 342 600 330 626C318 652 246 664 166 658C96 652 48 638 62 612Z" fill="none" stroke="${F}" stroke-width="3.6"/>
        <path d="M84 598Q142 582 214 584" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round"/>

        <!-- 웅덩이 가장자리를 조심스레 돌아 걷는 웃는 주인공 & 팀원 -->
        <g transform="translate(${i.toFixed(1)} ${(-a).toFixed(1)})">
          <ellipse cx="116" cy="596" rx="46" ry="10" fill="#342520" opacity="0.22"/>
          <ellipse cx="256" cy="592" rx="46" ry="10" fill="#342520" opacity="0.22"/>
          ${n.heroSvg(34,412,166,188,false)}
          ${n.mateSvg(176,410,162,186,true)}

          <!-- 주인공 손의 접은 우산 (물방울 톡) -->
          <g transform="translate(158 538) rotate(22)">
            <path d="M0 -34V34" stroke="${F}" stroke-width="4" stroke-linecap="round"/>
            <path d="M0 -34Q0 -44 10 -44Q18 -44 18 -36" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
            <path d="M0 -34Q0 -44 10 -44Q18 -44 18 -36" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
            <polygon points="-7,-18 7,-18 4,34 -4,34" fill="${s}" stroke="${F}" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="-8" y="2" width="16" height="6" rx="2" fill="#ffd94d" stroke="${F}" stroke-width="2"/>
            <path d="M0 44L4 52A4 4 0 1 1 -4 52Z" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
          </g>
        </g>

        <!-- 전경 오른쪽 담벼락 작은 달팽이 한 마리 (비 갠 뒤 디테일!) -->
        <g transform="translate(342 644)">
          <path d="M-16 8H14Q20 8 18 2Q14 -2 6 2H-12Z" fill="#d9c6a3" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-4" cy="-2" r="10" fill="#c8894c" stroke="${F}" stroke-width="2.4"/>
          <path d="M-4 -2A5 5 0 1 1 -1 2" fill="none" stroke="${F}" stroke-width="2"/>
          <path d="M14 2L19 -6M11 2L14 -7" stroke="${F}" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`}function R(e,t,n){const r=-80+e*440;const i=e*24;const a=Math.abs(Math.sin(e*Math.PI*4))*3.5;const o=Math.sin(e*Math.PI*3)*8;const s=e*70%70;const c=t>=6?`한강 인도교 · 맑음`:`한강 보행교`;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- ── 1겹: 드넓은 한강 노을 하늘 · 저무는 해 · 맞은편 도시와 철교 전철 ── -->
      <g class="evn-far">
        ${A(0,392,`warm`)}
        ${j(82,314)}
        <circle cx="152" cy="340" r="66" fill="#ffe082" opacity="0.52"/>
        <circle cx="152" cy="340" r="46" fill="#ffefad"/>
        <circle cx="152" cy="340" r="32" fill="#fffaf0"/>
        ${M(84,154,.9,`#ffe5b8`,`#ef9a70`)}
        ${M(272,182,.82,`#ffdfb0`,`#e88d67`)}
        <!-- 맞은편 서울 아파트와 남산 실루엣 -->
        <path d="M-10 388Q76 346 154 374Q246 336 334 368L400 356V394H-10Z" fill="#927969"/>
        <path d="M-4 392V346H26V392M32 392V334H68V392M248 392V336H284V392M292 392V348H326V392M334 392V328H372V392" fill="#756154" stroke="${I}" stroke-width="1.5"/>
        <!-- 멀리 보이는 한강 철교 + 천천히 건너가는 4칸 전철! -->
        <path d="M-10 386H400" stroke="#7e5a4d" stroke-width="5"/>
        <path d="M12 386L36 364L60 386L84 364L108 386L132 364L156 386L180 364L204 386L228 364L252 386L276 364L300 386L324 364L348 386L372 364L396 386" fill="none" stroke="#7e5a4d" stroke-width="2.2"/>
        <g transform="translate(${r.toFixed(1)} 372)">
          ${[0,32,64,96].map(e=>`
            <rect x="${e}" y="0" width="28" height="12" rx="3" fill="#fbf7ef" stroke="${L}" stroke-width="1.8"/>
            <rect x="${e}" y="8" width="28" height="3" fill="#2cc0a2"/>
            <rect x="${e+4}" y="3" width="5" height="4" fill="#ffe694"/>
            <rect x="${e+12}" y="3" width="5" height="4" fill="#ffe694"/>
            <rect x="${e+20}" y="3" width="5" height="4" fill="#ffe694"/>
          `).join(``)}
        </g>
      </g>

      <!-- ── 2겹: 금빛 띠 반짝이는 한강 수면 · 강새 두 마리 · 다리 가로등과 보행로 ── -->
      <g class="evn-mid">
        <rect x="-10" y="390" width="410" height="162" fill="#7f6a5c"/>
        <rect x="-10" y="390" width="410" height="26" fill="#e5936a"/>
        <rect x="-10" y="416" width="410" height="22" fill="#f3b26e"/>
        <rect x="-10" y="438" width="410" height="18" fill="#967d6d"/>
        <!-- 해 아래 수면 위 납작 황금빛 반사 줄무늬 -->
        <rect x="${(92+o*.4).toFixed(1)}" y="400" width="124" height="9" rx="4.5" fill="#fff4c4"/>
        <rect x="${(108-o*.35).toFixed(1)}" y="418" width="92" height="8" rx="4" fill="#ffe694"/>
        <rect x="${(118+o*.5).toFixed(1)}" y="436" width="70" height="7" rx="3.5" fill="#ffd97a"/>
        <rect x="${(126-o*.4).toFixed(1)}" y="456" width="52" height="6" rx="3" fill="#f4b36d"/>
        <rect x="${(264+o*.3).toFixed(1)}" y="424" width="48" height="5" rx="2.5" fill="#ffe694" opacity="0.72"/>
        <!-- 노을 위를 스치는 작은 강새 둘 -->
        <path d="M262 276Q270 268 278 276Q286 268 294 276" fill="none" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M294 294Q300 288 306 294Q312 288 318 294" fill="none" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/>

        <!-- 다리 보행로 가로등 둘 -->
        ${[42,344].map(e=>`
          <rect x="${e-5}" y="254" width="10" height="292" fill="#7a584b" stroke="${F}" stroke-width="3"/>
          <circle cx="${e}" cy="246" r="24" fill="#ffd94d" opacity="0.34"/>
          <circle cx="${e}" cy="246" r="13" fill="#fff8d6" stroke="${F}" stroke-width="3"/>
        `).join(``)}

        <!-- 다리 보행자 난간 (민트 회색 철제 난간) -->
        <rect x="-10" y="454" width="410" height="12" fill="#bdaea4" stroke="${F}" stroke-width="3.2"/>
        <rect x="-10" y="492" width="410" height="8" fill="#ac998d" stroke="${F}" stroke-width="2.6"/>
        <rect x="-10" y="524" width="410" height="8" fill="#ac998d" stroke="${F}" stroke-width="2.6"/>
        ${[16,74,132,190,248,306,364].map(e=>`<rect x="${e}" y="464" width="8" height="86" fill="#a18c7e" stroke="${F}" stroke-width="2.6"/>`).join(``)}
        <!-- 작은 다리 안내판 -->
        <rect x="252" y="468" width="96" height="26" rx="6" fill="#fffaf0" stroke="${F}" stroke-width="2.4"/>
        <text x="300" y="486" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">${c}</text>

        <!-- 보행로 데크 바닥 -->
        <rect x="-10" y="548" width="410" height="304" fill="#ccc1b9" stroke="${F}" stroke-width="3.8"/>
        <rect x="-10" y="548" width="410" height="18" fill="#bbaba0"/>
        <path d="M0 606H390" stroke="#fffaf0" stroke-width="3.5" stroke-dasharray="26 18"/>
        <path d="M0 662H390" stroke="#b6a59a" stroke-width="2.2"/>
      </g>

      <!-- ── 3겹: 강바람 맞으며 나란히 걷는 주인공과 팀원 + 시원한 바람선과 은행잎 ── -->
      <g class="evn-near">
        <g transform="translate(${i.toFixed(1)} ${(-a).toFixed(1)})">
          <ellipse cx="122" cy="656" rx="50" ry="11" fill="#342520" opacity="0.22"/>
          <ellipse cx="246" cy="656" rx="48" ry="11" fill="#342520" opacity="0.22"/>
          ${n.heroSvg(38,466,170,194,false)}
          ${n.mateSvg(166,472,164,188,true)}

          <!-- 강바람에 살짝 흩날리는 목도리/넥타이 끝자락 (직급별 색) -->
          <path d="M126 572Q148 564 166 576Q150 586 128 582Z" fill="${t>=6?`#ffd94d`:`#e5624e`}" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>
        </g>

        <!-- 강바람 곡선 3줄 + 날리는 노란 나뭇잎 (납작 선, 블러 0) -->
        <g transform="translate(${(-s).toFixed(1)} 0)">
          <path d="M84 426Q146 410 198 424Q216 428 212 414" fill="none" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M244 488Q302 476 356 490" fill="none" stroke="#fff4d8" stroke-width="3" stroke-linecap="round"/>
          <path d="M18 518Q64 508 104 518" fill="none" stroke="#fff4d8" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M0 0L-8 -10Q0 -15 8 -10Z" transform="translate(174 446) rotate(32)" fill="#ffd94d" stroke="${F}" stroke-width="1.8"/>
          <path d="M0 0L-7 -9Q0 -13 7 -9Z" transform="translate(324 512) rotate(-24)" fill="#ff9d2b" stroke="${F}" stroke-width="1.8"/>
        </g>
      </g>
    </svg>`}function r(e,t,n){const r=e*18;const i=Math.abs(Math.sin(e*Math.PI*4))*3.5;const a=e*92;const o=-(e*10);const s=t>=6?`#fff4d8`:`#e5624e`;const c=t>=6?`#ffd94d`:`#fff4d8`;const l=(e,t,n)=>`<g transform="translate(${e} ${t})">
      <path d="M0 ${-n}V${n}M${-n} 0H${n}M${(-n*.7).toFixed(1)} ${(-n*.7).toFixed(1)}L${(n*.7).toFixed(1)} ${(n*.7).toFixed(1)}M${(n*.7).toFixed(1)} ${(-n*.7).toFixed(1)}L${(-n*.7).toFixed(1)} ${(n*.7).toFixed(1)}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;const u=[[34,108],[98,172],[156,86],[224,146],[292,96],[354,168],[62,268],[192,242],[318,256],[132,312]];const d=[[48,184,7],[174,128,8],[308,206,7],[92,376,8],[268,344,7],[344,438,8],[58,496,7]];return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- ── 1겹: 초겨울 황혼 하늘 · 눈 쌓인 먼 지붕 · 잔눈 ── -->
      <g class="evn-far">
        ${A(0,368,`winter`)}
        ${j(76,306)}
        ${M(102,138,.86,`#f6eddb`,`#bcada3`)}
        ${M(278,152,.72,`#f9f2e4`,`#c4b6ad`)}
        <!-- 먼 동네 지붕들 + 하얀 눈 모자 -->
        <rect x="-8" y="218" width="124" height="170" fill="#6e4f43" stroke="${I}" stroke-width="2"/>
        <path d="M-8 220Q22 208 54 218Q86 208 116 220V232H-8Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        <rect x="128" y="196" width="144" height="192" fill="#5f443a" stroke="${I}" stroke-width="2"/>
        <path d="M128 198Q164 186 200 198Q236 186 272 198V210H128Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        <rect x="282" y="210" width="116" height="178" fill="#765448" stroke="${I}" stroke-width="2"/>
        <path d="M282 212Q314 200 346 212Q374 202 398 212V224H282Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        ${[[18,250],[64,250],[156,230],[204,230],[308,244],[348,244]].map(([e,t])=>`<rect x="${e}" y="${t}" width="24" height="28" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>`).join(``)}
        ${u.map(([t,n])=>`<circle cx="${((t+e*24)%390).toFixed(1)}" cy="${((n+a*.45)%440).toFixed(1)}" r="2.8" fill="#fffaf0" opacity="0.82"/>`).join(``)}
      </g>

      <!-- ── 2겹: 눈 쌓인 동네 빵집 처마 · 따뜻한 가로등 · 작은 눈사람 ── -->
      <g class="evn-mid">
        <!-- 따뜻한 동네 빵집/카페 -->
        <rect x="18" y="294" width="248" height="264" fill="#d9c6a3" stroke="${F}" stroke-width="3.6"/>
        <!-- 처마 지붕 + 소복이 쌓인 흰 눈 -->
        <polygon points="8,294 276,294 264,254 20,254" fill="#c85a46" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M14 256Q54 240 94 254Q138 238 184 254Q228 240 268 256L272 272Q232 280 192 270Q144 282 96 270Q52 282 12 270Z" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        <rect x="64" y="298" width="154" height="36" rx="8" fill="#fff4d8" stroke="${F}" stroke-width="2.8"/>
        <text x="141" y="322" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:16px;font-weight:700">동네 빵집 · 따뜻한 차</text>
        <!-- 따뜻한 노란 쇼윈도 + 식빵/머핀 실루엣 -->
        <rect x="36" y="346" width="142" height="156" rx="8" fill="#ffe694" stroke="${F}" stroke-width="3.2"/>
        <rect x="38" y="348" width="138" height="36" fill="#fff6d1"/>
        <path d="M38 446H176" stroke="${F}" stroke-width="3"/>
        <ellipse cx="74" cy="436" rx="18" ry="12" fill="#d48c32" stroke="${F}" stroke-width="2.4"/>
        <ellipse cx="118" cy="436" rx="16" ry="12" fill="#e5a648" stroke="${F}" stroke-width="2.4"/>
        <ellipse cx="152" cy="438" rx="13" ry="10" fill="#c87728" stroke="${F}" stroke-width="2.4"/>
        <rect x="192" y="346" width="60" height="208" rx="6" fill="#fff4d8" stroke="${F}" stroke-width="3"/>
        <circle cx="240" cy="454" r="4" fill="${F}"/>

        <!-- 오른쪽 가로등 + 납작한 크림빛 원뿔 (블러 0!) -->
        <polygon points="334,264 254,562 406,562" fill="#ffe694" opacity="0.22"/>
        <rect x="328" y="256" width="12" height="304" fill="#62463c" stroke="${F}" stroke-width="3.2"/>
        <path d="M312 256H356L348 232H320Z" fill="#62463c" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M316 234Q334 222 352 234Z" fill="#fffaf0" stroke="${F}" stroke-width="2.4"/>
        <circle cx="334" cy="260" r="12" fill="#fff8d6" stroke="${F}" stroke-width="2.6"/>

        <!-- 눈 소복이 쌓인 인도 바닥 + 지나온 발자국 -->
        <rect x="-10" y="556" width="410" height="296" fill="#f6eddb" stroke="${F}" stroke-width="3.8"/>
        <path d="M-10 556Q88 544 190 558Q292 544 400 556V584Q290 594 190 582Q88 594 -10 584Z" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        ${[[32,650],[54,658],[76,650],[96,658]].map(([e,t])=>`<ellipse cx="${e}" cy="${t}" rx="8" ry="3.8" fill="#cec3bc"/>`).join(``)}

        <!-- 오른쪽 귀퉁이 꼬마 눈사람 (힐링 포인트!) -->
        <g transform="translate(342 546)">
          <circle cx="0" cy="8" r="18" fill="#fffaf0" stroke="${F}" stroke-width="2.8"/>
          <circle cx="0" cy="-14" r="13" fill="#fffaf0" stroke="${F}" stroke-width="2.8"/>
          <circle cx="-4" cy="-16" r="1.8" fill="${F}"/>
          <circle cx="4" cy="-16" r="1.8" fill="${F}"/>
          <polygon points="0,-13 11,-11 0,-9" fill="#ff9d2b" stroke="${F}" stroke-width="1.6"/>
          <rect x="-11" y="-4" width="22" height="5" rx="2" fill="#e5624e" stroke="${F}" stroke-width="1.8"/>
        </g>
      </g>

      <!-- ── 3겹: 목도리 두르고 첫눈 맞으며 걷는 주인공·팀원 + 하얀 입김 + 큰 눈송이 ── -->
      <g class="evn-near">
        <g transform="translate(${r.toFixed(1)} ${(-i).toFixed(1)})">
          <ellipse cx="122" cy="662" rx="50" ry="11" fill="#342520" opacity="0.2"/>
          <ellipse cx="246" cy="662" rx="48" ry="11" fill="#342520" opacity="0.2"/>
          ${n.heroSvg(38,470,170,194,false)}
          ${n.mateSvg(166,476,164,188,true)}

          <!-- 따뜻한 겨울 목도리 (주인공 코랄/크림, 팀원 민트) -->
          <rect x="94" y="576" width="56" height="14" rx="7" fill="${s}" stroke="${F}" stroke-width="2.8"/>
          <rect x="132" y="582" width="14" height="24" rx="5" fill="${s}" stroke="${F}" stroke-width="2.6"/>
          <path d="M104 578V588M120 578V588" stroke="${c}" stroke-width="2.6"/>

          <rect x="218" y="580" width="52" height="13" rx="6.5" fill="#2cc0a2" stroke="${F}" stroke-width="2.8"/>
          <rect x="218" y="586" width="13" height="22" rx="5" fill="#2cc0a2" stroke="${F}" stroke-width="2.6"/>

          <!-- 몽글몽글 하얀 입김 두 개 -->
          <g transform="translate(0 ${o.toFixed(1)})">
            <path d="M158 552A7 7 0 1 1 170 546A6 6 0 1 1 178 554A5 5 0 1 1 164 558Z" fill="#fffaf0" stroke="${I}" stroke-width="1.8" opacity="0.9"/>
            <path d="M210 554A6 6 0 1 0 198 548A5 5 0 1 0 192 556A5 5 0 1 0 206 560Z" fill="#fffaf0" stroke="${I}" stroke-width="1.8" opacity="0.88"/>
          </g>
        </g>

        <!-- 전경 눈송이 결정들 (천천히 대각선 낙하) -->
        ${d.map(([t,n,r],i)=>{const o=(t+e*(26+i%3*10))%390;const s=(n+a*(.85+i%2*.25))%670;return l(o.toFixed(1),s.toFixed(1),r)}).join(``)}
      </g>
    </svg>`}function B(e,t,n){const r=e*22;const i=Math.abs(Math.sin(e*Math.PI*4))*3.5;const a=e*96;const o=(e,t,n,r=`#ffdce2`,i=1)=>`<g transform="translate(${e} ${t}) rotate(${n}) scale(${i})">
      <path d="M0 -8C5 -6 7 2 0 8C-7 2 -5 -6 0 -8L0 -4Z" fill="${r}" stroke="${F}" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`;const s=[[34,194,24,`#ffdce2`,1.1],[116,268,-18,`#f8b8c4`,1],[198,224,42,`#fff0f3`,1.15],[284,248,-32,`#ffdce2`,.95],[348,312,16,`#f8b8c4`,1.1],[72,396,-40,`#fff0f3`,1],[164,368,28,`#ffdce2`,.9],[248,412,-14,`#f8b8c4`,1.05],[326,456,36,`#ffdce2`,1],[48,524,-22,`#f8b8c4`,.95],[296,544,18,`#fff0f3`,1]];return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- ── 1겹: 봄 저녁 복숭아빛 하늘 · 먼 천변 벚꽃 숲과 작은 다리 ── -->
      <g class="evn-far">
        ${A(0,410,`spring`)}
        ${j(84,310)}
        ${M(96,152,.88,`#fff4e6`,`#f2b5a0`)}
        ${M(272,166,.74,`#fff4e6`,`#f2b5a0`)}
        <!-- 먼 벚꽃 언덕 + 둥근 벚꽃 숲 실루엣 -->
        <path d="M-20 402Q84 358 195 376Q304 354 410 392V432H-20Z" fill="#7aa08a"/>
        ${[[24,362,34],[76,352,40],[134,360,32],[254,354,38],[312,348,42],[368,358,34]].map(([e,t,n],r)=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="${r%2?`#f7bec8`:`#ffdce2`}" stroke="${I}" stroke-width="1.8"/>
        `).join(``)}
        <!-- 잔잔한 봄 천변 물길 & 작은 보행 다리 -->
        <rect x="-10" y="406" width="410" height="58" fill="#6f9bb2"/>
        <rect x="-10" y="406" width="410" height="16" fill="#f7c4ad"/>
        <path d="M138 416Q195 390 252 416" fill="none" stroke="#846e5f" stroke-width="5" stroke-linecap="round"/>
        <path d="M148 416V406M172 412V400M195 408V398M218 412V400M242 416V406" stroke="#846e5f" stroke-width="2.4"/>
      </g>

      <!-- ── 2겹: 벚꽃 가로수 두 그루 · 둥근 공원 가로등 · 나무 벤치 · 꽃잎 깔린 산책로 ── -->
      <g class="evn-mid">
        <!-- 왼쪽·오른쪽 벚꽃 나무 기둥 -->
        <path d="M22 578Q36 452 28 296L54 296Q60 444 58 578Z" fill="#63473c" stroke="${F}" stroke-width="3.6"/>
        <path d="M36 376Q108 326 176 286" fill="none" stroke="#63473c" stroke-width="14" stroke-linecap="round"/>
        <path d="M36 376Q108 326 176 286" fill="none" stroke="${F}" stroke-width="3"/>

        <path d="M332 578Q336 446 342 296L368 296Q364 452 374 578Z" fill="#63473c" stroke="${F}" stroke-width="3.6"/>
        <path d="M354 366Q284 316 216 276" fill="none" stroke="#63473c" stroke-width="14" stroke-linecap="round"/>
        <path d="M354 366Q284 316 216 276" fill="none" stroke="${F}" stroke-width="3"/>

        <!-- 풍성한 납작 벚꽃 구름 터널 (상단 여백 확보해 탑 태그와 안 겹침!) -->
        ${[[32,238,62,`#f8b8c4`],[104,214,58,`#ffdce2`],[178,224,52,`#fff0f3`],[254,214,56,`#ffdce2`],[334,232,64,`#f8b8c4`],[66,286,48,`#ffdce2`],[138,272,42,`#f8b8c4`],[246,268,44,`#f8b8c4`],[316,286,50,`#ffdce2`]].map(([e,t,n,r])=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="${L}" stroke-width="2.6"/>
        `).join(``)}
        ${[[94,224,28],[182,216,26],[264,226,28],[326,248,24]].map(([e,t,n])=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="#fff7f9"/>
        `).join(``)}

        <!-- 공원 둥근 가로등 & 나무 벤치 -->
        <rect x="278" y="346" width="9" height="202" fill="#78564a" stroke="${F}" stroke-width="2.8"/>
        <circle cx="282" cy="340" r="22" fill="#ffd94d" opacity="0.32"/>
        <circle cx="282" cy="340" r="13" fill="#fff8d6" stroke="${F}" stroke-width="2.8"/>

        <rect x="78" y="492" width="110" height="14" rx="4" fill="#c8894c" stroke="${F}" stroke-width="2.8"/>
        <rect x="78" y="512" width="110" height="12" rx="4" fill="#b3743b" stroke="${F}" stroke-width="2.8"/>
        <path d="M90 524V552M176 524V552" stroke="${F}" stroke-width="6" stroke-linecap="round"/>

        <!-- 천변 돌바닥 산책로 + 떨어진 연분홍 꽃잎 -->
        <rect x="-10" y="544" width="410" height="308" fill="#dfd5c3" stroke="${F}" stroke-width="3.8"/>
        <path d="M0 598H390M0 652H390" stroke="#c4b8a3" stroke-width="2.2"/>
        ${[[44,578,12],[92,628,-28],[148,566,36],[234,650,-14],[308,588,22],[352,642,-32],[184,668,18]].map(([e,t,n])=>o(e,t,n,`#f8b8c4`,.85)).join(``)}
      </g>

      <!-- ── 3겹: 벚꽃 아래 나란히 걷는 웃는 주인공·팀원 + 흩날리는 꽃잎들 ── -->
      <g class="evn-near">
        <g transform="translate(${r.toFixed(1)} ${(-i).toFixed(1)})">
          <ellipse cx="122" cy="660" rx="50" ry="11" fill="#342520" opacity="0.22"/>
          <ellipse cx="246" cy="660" rx="48" ry="11" fill="#342520" opacity="0.22"/>
          ${n.heroSvg(38,468,170,194,false)}
          ${n.mateSvg(166,474,164,188,true)}
          ${t>=6?`
            <!-- 회장 머리 위에 살포시 내려앉은 벚꽃잎 한 장! -->
            ${o(126,488,-24,`#ffdce2`,1.25)}
          `:``}
        </g>

        <!-- 천천히 대각선으로 흩날리는 벚꽃잎 11장 -->
        ${s.map(([t,n,r,i,s],c)=>{const l=(t+a*(.55+c%3*.18))%390;const u=150+(n-150+a*(.75+c%2*.2))%520;return o(l.toFixed(1),u.toFixed(1),(r+e*45).toFixed(1),i,s)}).join(``)}
      </g>
    </svg>`}function V(e,t,n){const r=Math.sin(e*Math.PI*2)*1.6;const i=(t,n,r,i,a,o)=>{const s=Math.max(.35,Math.min(1.08,.55+Math.sin((e+o)*Math.PI)*.52));const c=r*s;const l=[];for(let e=0;e<12;e++){const r=e*30*Math.PI/180;const o=(t+Math.cos(r)*c*.34).toFixed(1);const s=(n+Math.sin(r)*c*.34).toFixed(1);const u=(t+Math.cos(r)*c).toFixed(1);const d=(n+Math.sin(r)*c).toFixed(1);const f=(t+Math.cos(r)*(c+10)).toFixed(1);const p=(n+Math.sin(r)*(c+10)).toFixed(1);l.push(`<line x1="${o}" y1="${s}" x2="${u}" y2="${d}" stroke="${e%2?a:i}" stroke-width="4.2" stroke-linecap="round"/>`);l.push(`<circle cx="${f}" cy="${p}" r="3.4" fill="${e%2?`#fffaf0`:i}"/>`)}return`<g>
        <circle cx="${t}" cy="${n}" r="${(c*.62).toFixed(1)}" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="6 9"/>
        ${l.join(``)}
        <circle cx="${t}" cy="${n}" r="7" fill="#fffaf0"/>
      </g>`};return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- ── 1겹: 맑은 밤하늘 6단 띠 · 별 · 초승달 · 멀리 반짝이는 서울 야경 ── -->
      <g class="evn-far">
        ${A(0,500,`night`)}
        ${j(84,326)}
        ${[[76,124],[148,92],[238,108],[344,146],[42,224],[286,206]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.4" fill="#fff4d8"/>`).join(``)}

        <!-- 납작한 손그림 불꽃놀이 세 송이 (빛 번짐/그라데이션 0!) -->
        ${i(124,198,62,`#ffd94d`,`#ff9d2b`,0)}
        ${i(274,174,50,`#74e0c8`,`#fff4d8`,.35)}
        ${i(208,284,42,`#f57564`,`#ffd94d`,.65)}

        <!-- 멀리 펼쳐진 도시 야경 스카이라인 -->
        <path d="M-8 492V382H38V492M44 492V346H92V492M98 492V396H142V492M148 492V358H198V492M206 492V334H256V492M264 492V376H316V492M322 492V352H398V492" fill="#533b33" stroke="${I}" stroke-width="1.6"/>
        ${[[56,362],[72,362],[56,382],[164,376],[180,396],[220,352],[236,352],[220,372],[280,394],[340,370],[362,370],[340,392]].map(([e,t],n)=>`
          <rect x="${e}" y="${t}" width="9" height="11" rx="1.5" fill="${n%3===0?`#ffd94d`:`#fff4c4`}" opacity="0.88"/>
        `).join(``)}
      </g>

      <!-- ── 2겹: 옥상 물탱크 실루엣 · 따뜻한 알전구 줄 · 옥상 안전 난간 ── -->
      <g class="evn-mid">
        <!-- 왼쪽 옥상 작은 물탱크 & 계단실 실루엣 -->
        <rect x="-12" y="388" width="66" height="176" fill="#66493e" stroke="${F}" stroke-width="3.4"/>
        <rect x="6" y="348" width="38" height="40" rx="6" fill="#796557" stroke="${F}" stroke-width="3"/>
        <path d="M36 364L126 322M126 322L284 342M284 342L398 310" fill="none" stroke="${F}" stroke-width="2.4"/>
        ${[[68,349],[116,327],[174,330],[234,337],[296,338],[354,322]].map(([e,t])=>`
          <circle cx="${e}" cy="${t+6}" r="11" fill="#ffd94d" opacity="0.32"/>
          <circle cx="${e}" cy="${t+6}" r="5.5" fill="#fff8d6" stroke="${F}" stroke-width="2"/>
        `).join(``)}

        <!-- 옥상 철제 안전 난간 -->
        <rect x="-10" y="458" width="410" height="10" fill="#ac998d" stroke="${F}" stroke-width="3"/>
        <rect x="-10" y="492" width="410" height="8" fill="#988070" stroke="${F}" stroke-width="2.4"/>
        ${[24,96,168,240,312,372].map(e=>`<rect x="${e}" y="466" width="8" height="90" fill="#8b7464" stroke="${F}" stroke-width="2.4"/>`).join(``)}

        <!-- 옥상 방수 초록 바닥 -->
        <rect x="-10" y="554" width="410" height="298" fill="#4f7c6e" stroke="${F}" stroke-width="3.8"/>
        <path d="M0 622H390M0 676H390" stroke="#3f665a" stroke-width="2.4"/>
      </g>

      <!-- ── 3겹: 옥상 난간 앞에 나란히 서서 불꽃놀이를 보는 주인공과 팀원 + 따뜻한 캔음료 ── -->
      <g class="evn-near">
        <g transform="translate(0 ${r.toFixed(1)})">
          <ellipse cx="128" cy="656" rx="50" ry="11" fill="#342520" opacity="0.24"/>
          <ellipse cx="256" cy="656" rx="48" ry="11" fill="#342520" opacity="0.24"/>
          ${n.heroSvg(42,466,172,194,false)}
          ${n.mateSvg(172,472,166,188,true)}
        </g>

        <!-- 앞쪽 낮은 옥상 파라펫 턱(시야를 가리지 않는 양옆 소품대) + 따뜻한 캔음료 2개 -->
        <rect x="292" y="592" width="106" height="62" rx="8" fill="#efdebc" stroke="${F}" stroke-width="3.6"/>
        <rect x="292" y="592" width="106" height="14" rx="5" fill="#fbf7ef" stroke="${F}" stroke-width="3"/>
        <!-- 캔음료 둘 -->
        <rect x="314" y="562" width="18" height="28" rx="4" fill="#2cc0a2" stroke="${F}" stroke-width="2.8"/>
        <rect x="314" y="571" width="18" height="9" fill="#fffaf0" stroke="${F}" stroke-width="2"/>
        <rect x="342" y="564" width="18" height="26" rx="4" fill="#ff9d2b" stroke="${F}" stroke-width="2.8"/>
        <rect x="342" y="573" width="18" height="8" fill="#fff4d8" stroke="${F}" stroke-width="2"/>
        ${t>=6?`
          <rect x="14" y="604" width="58" height="38" rx="6" fill="#ffd94d" stroke="${F}" stroke-width="3"/>
          <text x="43" y="628" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">수고</text>
        `:``}
      </g>
    </svg>`}const H={bus:P,cvs:e,bung:t,puddle:n,bridge:R,snow:r,sakura:B,firework:V};let U=``;function W(e){if(!e)return``;const t=String(e).trim().toLowerCase();if(_[t])return t;if(v[t])return v[t];return``}function G(e){const t=W(e.scene);if(t)return t;const n=Math.max(1,Number(e.week)||1);const r=e.rare!==false;if(r&&n>1&&(n%10===0||e.week==null&&Math.random()<.08)){U=`firework`;return`firework`}let i=y[(n-1)%y.length];if(i===U&&e.week==null){i=y[(y.indexOf(i)+1)%y.length]}U=i;return i}function ne(e,t){if(typeof t.line===`string`&&t.line.trim())return t.line.trim();const n=g[e]||[0];const r=Math.max(1,Number(t.week)||1);const i=n[(r-1)%n.length]??0;return h[i]||h[0]}let K=null;let q=0;function J(e){if(!e)return;const t=document.body?.offsetHeight||0;const n=window.innerHeight||999;const r=t>200?Math.min(t,n):n;e.classList.toggle(`evn-sm`,r<=720)}let Y=null;function X(e={}){const t=!!K;if(K)K.close(true);const n=i();const r=Math.max(1,Number(e.week)||Number(n?.stage)||1);if(!e.from&&!e.immediate&&typeof e.seekSec!==`number`&&Y&&Y.week===r&&d()-Y.at<6e3){Y=null;setTimeout(()=>{try{e.onEnd?.({week:r,skipped:true})}catch{}},0);return null}if(!t&&typeof e.seekSec!==`number`&&!e.immediate&&d()-q<320)return null;const a=e.rank!=null?Math.max(0,Math.min(7,Number(e.rank))):Math.max(0,Math.min(7,Number(n?.r)||0));const o=Math.max(1,Math.min(5,Number(e.speed)||1));const c=typeof e.seekSec===`number`;const m=f()||!!e.reduced;const h=G(e),g=window.RIDEMORE22?RIDEMORE22.street(h):h;const v=_[g]||_.bus;const y=ne(g,e);const x=O(e,a);const C=d();const w=document.createElement(`div`);w.className=`evn-ov full ${m?`evn-calm`:``} ${c?`evn-instant`:``}`;w.setAttribute(`role`,`dialog`);w.setAttribute(`aria-modal`,`true`);w.setAttribute(`aria-label`,`금요일 퇴근길 · ${v.name}`);w.dataset.scene=g;const T=v.rare?`드문 저녁 · ${r}주차 · ${p[a]||`사원`}`:`${r}주차 퇴근길 · ${p[a]||`사원`}`;w.innerHTML=`
      <div class="evn-frame">
        <div class="evn-stage"></div>
        <div class="evn-top">
          <span class="evn-tag"><em>금요일</em> ${v.time} · ${l(v.name)}</span>
          <button type="button" class="evn-skip" data-evn-skip="1" data-x="1">넘기기</button>
        </div>
        <div class="evn-bottom">
          <div class="evn-quote">
            <span class="evn-stamp">${N(g)}</span>
            <div class="evn-qbody">
              <p class="evn-line">${l(y)}</p>
              <div class="evn-meta">
                <span>${l(T)}</span>
                <span>${l(u(x.mateName))} 함께</span>
              </div>
            </div>
          </div>
          <span class="evn-tap-hint">화면을 누르면 바로 마칩니다</span>
        </div>
      </div>
    `;document.body.appendChild(w);J(w);try{s()?.emit?.(`evening:start`,{week:r,rank:a,scene:g,rare:!!v.rare})}catch{}const E=[];for(const e of[...document.body.children]){if(e===w||e.inert)continue;e.inert=true;E.push(e)}const D=w.querySelector(`.evn-frame`);const k=w.querySelector(`.evn-stage`);const A=w.querySelector(`.evn-quote`);const j=w.querySelector(`.evn-tap-hint`);const M=w.querySelector(`[data-evn-skip]`);let F=false;let I=0;let L=0;let R=0;let z=``;let B=-1;let V=``;const U=e=>{if(e===V)return;V=e;k.innerHTML=e;x.paint(k)};function W(e){const t=Math.max(0,Math.min(8,e));j.classList.toggle(`evn-hint-on`,m||t>=1);if(t<1.5){const e=m?1:t/1.5;const n=Math.floor(e*5.6);if(!c&&n>B&&n<=5){B=n;b.clickOff()}A.classList.remove(`evn-show`);U(ee(e));return}if(t<2.3){if(z!==`door`){z=`door`;if(!c)b.doorOpen()}const e=m?1:(t-1.5)/.8;A.classList.remove(`evn-show`);U(te(e,x));return}if(z!==`walk`){z=`walk`;if(!c)b.chime()}const n=m?.5:Math.max(0,Math.min(1,(t-2.3)/5));const r=H[g]||P;U(r(n,a,x));A.classList.toggle(`evn-show`,m||t>=5.3)}function X(t=false){if(F)return;F=true;q=d();if(e.from)Y={week:r,at:q};cancelAnimationFrame(I);window.removeEventListener(`resize`,Z);for(const e of E){if(e&&e.isConnected)e.inert=false}E.length=0;w.remove();if(K===$)K=null;const n={week:r,rank:a,scene:g,line:y,skipped:!!t};try{s()?.emit?.(`evening:end`,n)}catch{}try{e.onEnd?.(n)}catch{}try{e.onDone?.(n)}catch{}}const Z=()=>J(w);window.addEventListener(`resize`,Z);D.addEventListener(`click`,t=>{if(F)return;if(!c&&!e.immediate&&t.isTrusted&&d()-C<320)return;X(true)});M.addEventListener(`click`,t=>{t.stopPropagation();if(F)return;if(!c&&!e.immediate&&t.isTrusted&&d()-C<320)return;X(true)});function Q(e){if(F||!w.isConnected){if(!F)X(true);return}I=requestAnimationFrame(Q);if((x.hasHero||x.hasMate)&&!x.ready){if(x.ensure())x.paint(k)}if(document.hidden||c){L=e;return}const t=L?Math.min(.05,Math.max(0,(e-L)/1e3)):.016;L=e;const n=Math.min(1.5,Math.max(1,o));R+=t*(n>1?1+(n-1)*.35:1);if(R>=8){X(false);return}W(R)}const $={el:w,scene:g,line:y,seek(e){if(F)return;R=Math.max(0,Math.min(8,Number(e)||0));W(R)},close:X};K=$;if(c)W(e.seekSec);else W(m?5.6:0);L=performance.now();I=requestAnimationFrame(Q);return $}const Z={hasHero:false,hasMate:false,mateName:``,heroSvg:()=>``,mateSvg:()=>``,ensure(){},paint(){}};function Q(e,t=.5,n=0){let r=W(e)||`bridge`;if(r===`bus`)r=`bridge`;const i=(H[r]||R)(t,n,Z);const a=i.lastIndexOf(`<g class="evn-near">`);return a>0?`${i.slice(0,a)}</svg>`:i}function $(e,t,n){const r=a(),i=o(),s=c();if(!r?.draw||!s)return false;if(i?.weapon&&!i.weapon[z])i.weapon[z]={w:1,h:1,gx:0,gy:0};const l=!!r.draw(e,{...s,wp:z,back:0,_noMood:true,breath:0,p:n.p||r.IDLE,x:n.x,y:n.y,H:n.H});if(l&&!n.p&&!s.skinId)D(e,s.head,n.x,n.y,n.H,t);return l}window.EVENING={__fallback:false,play:X,backdrop:Q,paintMood:D,hero:$,sceneOf:e=>G({week:e}),lines:h,scenes:_,get active(){return K}}})();
};
// p-draw.js
window.__D23.rest[71]=()=>{
;(()=>{"use strict";if(window.DRAWTAB)return;const g=(e,t=document)=>t.querySelector(e);const U=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const r=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const i=[`서명 펜`,`키보드 방패`,`정장`,`넥타이`,`구두`,`안경`,`손목시계`,`서류가방`,`텀블러`,`이어폰`,`사원증`,`모자`];const a=new URLSearchParams(location.search);const o=`<svg class="pdr-cmp-arr" viewBox="0 0 34 30" aria-hidden="true"><path d="M3 10h14V3l14 12-14 12v-7H3z" fill="#74e0c8" stroke="#342520" stroke-width="3" stroke-linejoin="round"/></svg>`;const s=e=>!window.OPEN?.is||window.OPEN.is(e)!==false;const c=e=>typeof nf===`function`?nf(e):Math.round(e||0).toLocaleString(`ko-KR`);const l=(e,t)=>`prime/art/p/${r[e]}-${n[Math.max(0,Math.min(11,t))]}.webp`;let u=null;let d=null;let f=null;let p=null;let m=0;let h=false;let e=0;let _=``;let v=``;let y=``;let b=``;let x=-1;let C=-1;let w=[],T=0,E=0,D=0,O=``,k=0;let A=null;let j=null;function M(){const e=document.querySelectorAll(`.full:not(.k-pg)`);for(let t=0;t<e.length;t++){const n=e[t];if(n.hidden)continue;const r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`||r.pointerEvents===`none`||parseFloat(r.opacity||`1`)<.05)continue;const i=n.getBoundingClientRect();if(i.width>1&&i.height>1)return true}return false}function N(){if(!d||!d.isConnected)return false;if(u?.hidden)return false;if(d.closest(`[hidden]`))return false;const e=d.getBoundingClientRect();return e.width>10&&e.height>10}function ee(){if(typeof machPic===`function`){const e=machPic();if(e&&e.includes(`machine-`))return e}const e=WORK.step()||1;const t=typeof LOOKS!==`undefined`?LOOKS:[1,5,7,10,14,18,22,26];let n=0;for(let r=0;r<t.length;r++)if(t[r]<=e)n=r;return`cut/item/machine-${n<4?`a`:`b`}/${n%4+1}.webp`}function te(e){if(typeof window.PMAIN?.readSlot===`function`)return PMAIN.readSlot(e);if(typeof window.GEARVIEW?.slot===`function`){const t=window.GEARVIEW.slot(e);if(!t||t.empty||t.open===false||t.grade<0)return null;const r=typeof t.grade===`number`?Math.max(0,Math.min(11,t.grade|0)):Math.max(0,n.indexOf(String(t.grade||`F`).toUpperCase()));const i=S.gear?.[e];return{grade:r,star:t.star||0,plus:t.plus||0,lv:t.lv!=null?t.lv:i?.l??null,img:t.img||l(e,r),up:!!t.up}}const t=S.gear?.[e];if(!t)return null;const r=Math.max(0,Math.min(11,t.t|0));return{grade:r,star:t.q||0,plus:typeof enhOn===`function`?enhOn(e):0,lv:t.l??null,img:l(e,r),up:false}}const P=e=>{const t=window.GEARVIEW?.slot?.(e);return t&&t.open===false?window.TRUTH?TRUTH.slotUnlock(e,`short`):`${t.opensAt||`승진`}${t.opensAt?` 때`:` 뒤`} 열려요`:``};function ne(){const e=WORK.step()||1;const t=typeof ML===`function`?ML():null;const r=typeof NX===`function`?NX():null;if(!r)return{title:WORD2(`기계 ${e}단계`),sub:`가장 높은 단계예요`,max:true};const i=r.level||e+1;const a=window.AUTO?.steps?.find?.(e=>e.lv===i);if(a){if(i===2)return{title:`다음 ${i}단계`,sub:`다음은 자동 뽑기`};if(a.n>1)return{title:`다음 ${i}단계`,sub:`다음은 한 번에 ${a.n}개`}}if(t?.odds&&r.odds&&typeof D8!==`undefined`){for(let e=r.odds.length-1;e>=0;e--){if((t.odds[e]||0)===0&&(r.odds[e]||0)>0){const t=D8.grades[e]?.short||D8.grades[e]?.name||n[e];return{title:`다음 ${i}단계`,sub:`다음은 ${t} 등급 등장`}}}for(let e=r.odds.length-1;e>=0;e--){if((r.odds[e]||0)>(t.odds[e]||0)){const t=D8.grades[e]?.short||D8.grades[e]?.name||n[e];return{title:`다음 ${i}단계`,sub:`다음은 ${t} 확률 상승`}}}}return{title:`다음 ${i}단계`,sub:`다음은 확률 상승`}}function re(){const e=typeof ML===`function`?ML():null;const t=e?.pity;if(t&&t.every>0){const e=typeof D8!==`undefined`&&D8.grades[t.grade]?.short||n[t.grade]||`S`;const r=Math.min(t.every,Math.max(0,S.pityN||0));return{show:true,text:`${Math.max(1,t.every-r)}번 안에 ${e} 이상 확정`,pct:r/t.every,barCls:`mint`,aria:`${e} 이상 확정 ${r}회 진행, ${t.every}회 중`}}const r=typeof NX===`function`?NX():null;if(r&&r.bulbs>0){const e=Math.min(r.bulbs,Math.max(0,S.mach?.lit||0));return{show:true,text:WORD2(`기계 등급업까지 전구 ${Math.max(0,r.bulbs-e)}칸`),pct:e/r.bulbs,barCls:`yellow`,aria:`기계 다음 단계 전구 ${e}칸 켜짐, ${r.bulbs}칸 중`}}return{show:false}}function ie(){if(!d)return;const e=document.body.offsetHeight||window.innerHeight||844;const t=e<=725?`sm`:e>=890?`lg`:`md`;if(t!==_){_=t;d.classList.toggle(`pdr-sm`,t===`sm`);d.classList.toggle(`pdr-lg`,t===`lg`);y=``}const n=g(`#pdr-show`,d);if(n&&N()){const e=document.body.getBoundingClientRect(),t=e.width/document.body.offsetWidth||1,r=n.getBoundingClientRect();document.documentElement.style.setProperty(`--pdr-cy`,Math.round(((r.top+r.bottom)/2-e.top)/t)+`px`);d.style.setProperty(`--pdr-top`,g(`.pdr-top`,d).offsetHeight+`px`)}}function F(){if(M())return;if(window.AUTO?.tap)AUTO.tap(false);else if(typeof tap===`function`)tap()}const ae=e=>[...e].sort((e,t)=>t.t-e.t||t.q-e.q)[0];const I=(e,t)=>typeof itemName===`function`?itemName(e,t):i[e];const L=e=>window.GR?.badge&&e>=6?GR.badge(e,{pill:true}):`<span class="pdr-gr" style="background:${typeof D8!==`undefined`&&D8.grades[e]?.c1||`#b1a094`}">${U(typeof D8!==`undefined`&&D8.grades[e]?.short||n[e])}</span>`;function R(){clearTimeout(E);if(!d)return;d.classList.remove(`pdr-has-res`,`pdr-burst`);const e=g(`#pdr-res`,d);e.hidden=true;e.innerHTML=``;g(`#pdr-rest`,d).innerHTML=``}function oe(e){let t=false;return w.filter(n=>t||n.i!==e.i||n.t!==e.t?true:(t=true,false)).sort((e,t)=>t.t-e.t).slice(0,4).map(e=>`<div class="l-slot" data-g="${n[e.t]||`F`}" style="--z:40px"><img src="${U(l(e.i,e.t))}" alt=""></div>`).join(``)}function z(e,t,n=``){if(!d||!N()||!e)return;clearTimeout(E);clearTimeout(D);d.classList.remove(`pdr-burst`);d.classList.add(`pdr-has-res`);const r=g(`#pdr-res`,d);r.className=`pdr-res ${n} ${e.t>=6?`hi`:``}`;r.innerHTML=`${e.t>=6?`<img class="pdr-boom" src="prime/art/boom.svg" alt="">`:``}<div class="pdr-big">${V(e.i,{t:e.t,q:e.q,l:e.l},se())}</div><p class="pdr-nm">${L(e.t)}<b>${U(I(e.i,e.t))}</b></p>${t?`<span class="l-tape ${n===`wear`?`mint`:``}">${U(t)}</span>`:``}`;r.hidden=false;g(`#pdr-rest`,d).innerHTML=oe(e);window.GR?.observe?.(r);E=setTimeout(R,S.auto?1500:2600)}const se=()=>_===`sm`?96:128;function ce(e){const t=String(e||``),n=t.match(/^(.+?) 받음/);z(ae(w),n?`분해하고 ${n[1]}`:`보관함에 넣었어요`)}function B(e=-1){const t=d&&g(`#pdr-me`,d),n=typeof DOLL!==`undefined`?DOLL:window.DOLL,r=typeof doll===`function`?doll():null;if(!t||!n||!r)return false;const i=270,a=240,o=t.getContext(`2d`);if(t.width!==i*2){t.width=i*2;t.height=a*2}o.setTransform(2,0,0,2,0,0);o.clearRect(0,0,i,a);o.fillStyle=`#34252033`;o.beginPath();o.ellipse(118,230,46,8,0,0,7);o.fill();return!!n.draw(o,{...r,x:118,y:230,H:190,p:e<0?n.IDLE:n.at(`cheer`,e),breath:0})}function le(){const e=typeof doll===`function`?doll():null,t=e?[e.body,e.head,e.wp].join(`|`):``;if(t&&t!==O&&B())O=t}function ue(){const e=performance.now();const t=n=>{const r=(n-e)/900;if(!d)return;if(r>=1){B();return}B(r);requestAnimationFrame(t)};requestAnimationFrame(t)}function de(e,t){const n=g(`#pdr-drawer [data-i="${e}"]`,d),r=document.body.getBoundingClientRect().width/document.body.offsetWidth||1;if(!n||!t)return;const i=t.getBoundingClientRect(),a=n.getBoundingClientRect(),o=d.getBoundingClientRect(),s=document.createElement(`div`);s.className=`pdr-fly`;s.innerHTML=t.innerHTML;s.style.cssText=`left:${(i.left-o.left)/r}px;top:${(i.top-o.top)/r}px;width:${i.width/r}px;height:${i.height/r}px`;d.append(s);const c=(a.left+a.width/2-i.left-i.width/2)/r,l=(a.top+a.height/2-i.top-i.height/2)/r,u=a.width/i.width;s.animate([{transform:`none`},{transform:`translate(${c*.35}px,${l*.1-34}px) scale(${(1+u)/2})`,offset:.4},{transform:`translate(${c}px,${l}px) scale(${u})`}],{duration:340,easing:`cubic-bezier(.45,0,.7,1)`}).finished.catch(()=>{}).then(()=>{s.remove();const t=d&&g(`#pdr-drawer [data-i="${e}"]`,d);if(t){t.classList.remove(`pdr-hot`);void t.offsetWidth;t.classList.add(`pdr-hot`)}ue()})}function V(e,t,i=52){if(!t){return`<div class="l-slot" style="--z:${i}px" role="img" aria-label="빈 칸"><img src="prime/art/p/e-${r[e]}.webp" alt=""></div>`}const a=Math.max(0,Math.min(11,t.t|0));const o=n[a]||`F`;const s=l(e,a);const c=typeof enhOn===`function`?enhOn(e):0;if(a>=6&&window.GR?.slot){return GR.slot(a,s,{size:i-2,tag:false,lv:t.l,plus:c,stars:0,compact:true}).replace(/(<span class="gr-lv">)(?:Lv\.\s*)?(\d+)(?:레벨)?(<\/span>)/,`$1$2$3`)}const u=t.l!=null?`<u>${U(t.l)}</u>`:``;const d=c?`<s>+${U(c)}</s>`:``;return`<div class="l-slot" data-g="${o}" style="--z:${i}px"><img src="${U(s)}" alt="">${u}${d}</div>`}function H(){C=-1;if(d){d.classList.remove(`pdr-has-cmp`);const e=g(`#pdr-cmp-host`,d);if(e){e.innerHTML=``;e.hidden=true}d.querySelectorAll(`.pdr-match`).forEach(e=>e.classList.remove(`pdr-match`))}}function t(e,t,n){if(!d||!N()||!e)return false;const{t:r,q:i=1,i:a,l:s=S.lv,more:l=``,sure:u,first:f}=e;const p=e.g||(window.ST?.born?ST.born(a,r,i,s):{t:r,q:i,l:s});const m=e.old===undefined?S.gear?.[a]:e.old;const h=window.ST?.cmp?ST.cmp(a,ST.wornAs?ST.wornAs(a,p):p):{d:1,rows:[]};if(h.d<=0){const e=r>=6||!!u||!!f||!!(p.locked||p.lock);if(n){const t=S.policy?.[r];if(e&&t===`dis`)S.policy[r]=`keep`;try{n()}finally{if(e&&t===`dis`)S.policy[r]=t}}z({t:r,q:i,i:a,l:s},`보관함에 넣었어요`);return true}const v=g(`#pdr-cmp-host`,d);if(!v)return false;const y=String(l||``).split(/\s*·\s*/).map(e=>e.trim()).filter(Boolean);let b=``,x=``;for(const e of y){if(/^\d+개 중 /.test(e))x=e;else if(!b)b=e;else x=x?`${x} · ${e}`:e}const w=(h.rows||[]).slice(0,_===`sm`?2:3);const T=S.policy?.[r]===`dis`?`분해`:`보관`;const E=m?`교체하기`:`장착하기`;R();v.innerHTML=`
      <section class="pop pdr-cmp" role="dialog" aria-label="방금 나온 장비와 비교">
        <div class="pdr-cmp-top">
          <div class="pdr-cmp-hero">
            <div class="pdr-cmp-hero-l">
              <span>전투력 변화</span>
              ${b||f||u?`<span class="l-tape orange pdr-cmp-tag">${U(b||(f?`처음 만난 장비`:`기계 확정`))}</span>`:``}
            </div>
            <p class="pdr-cmp-delta"><span>전투력</span> +${c(h.d)}</p>
          </div>
          <div class="pdr-cmp-mid">
            <div class="pdr-cmp-duo">
              <div class="pdr-cmp-old">${V(a,m,_===`sm`?46:52)}<small>지금</small></div>
              ${o}
              <div class="pdr-cmp-new"><div class="pdr-big">${V(a,{t:r,q:i,l:s},_===`sm`?60:74)}</div></div>
            </div>
            <div class="pdr-cmp-info">
              <p class="pdr-nm">${L(r)}<b>${U(I(a,r))}</b></p>
              ${h.warn?`<small class="pdr-cmp-warn">${U(h.boss?.name||`보스`)}에게 ${Math.max(1,Math.round(-(h.boss?.pct||0)))}% 약해져요</small>`:x?`<small class="pdr-cmp-note">${U(x)}</small>`:``}
            </div>
          </div>
          ${w.length?`<div class="pdr-cmp-stats">${w.map(e=>`<p class="${e.d>0?`up`:`dn`}"><span>${U(e.name||``)}</span><b>${U(e.val||``)}</b></p>`).join(``)}</div>`:``}
        </div>
        <div class="bt pdr-cmp-acts">
          <button type="button" class="l-btn mid white pdr-btn-sub" data-pdr-sell="1">${U(T)}</button>
          <button type="button" class="l-btn big mint pg-btn-go pdr-btn-wear" data-pdr-wear="1">${U(E)}</button>
        </div>
      </section>
    `;v.hidden=false;d.classList.add(`pdr-has-cmp`);C=a;d.querySelectorAll(`.pdr-match`).forEach(e=>e.classList.remove(`pdr-match`));d.querySelector(`#pdr-drawer [data-i="${a}"]`)?.classList.add(`pdr-match`);window.GR?.observe?.(v);let D=false;const O=e=>{if(D)return;D=true;const r=a;if(e){de(r,g(`.pdr-cmp-new .pdr-big`,v));H();t?.();Z(-1);$()}else{H();n?.();$()}};g(`[data-pdr-wear]`,v).onclick=()=>O(true);g(`[data-pdr-sell]`,v).onclick=()=>O(false);return true}function W(){if(!A&&typeof window.openCompare===`function`){A=window.openCompare;window.openCompare=function(e,t,n){if(N()&&window.DRAWTAB.showCompare(e,t,n))return null;return A.apply(this,arguments)}}if(!j&&typeof window.sold===`function`){j=window.sold;window.sold=function(e,t){if(N()){try{SND.fx(`sell`)}catch{}try{if(typeof gainXp===`function`)gainXp(1)}catch{}ce(t);return}return j.apply(this,arguments)}}}function G(e,t={}){if(!e)return null;W();if(u===e&&d&&d.isConnected){Y();$();return d}K();u=e;d=document.createElement(`div`);d.className=`pr pdr-root`;d.id=`pdr-root`;d.innerHTML=WORD2(`
      <div class="pdr-top">
        <img class="pdr-wall" src="prime/art/scene-office.svg" alt="">
        <header class="pdr-hd">
          <div class="pdr-title-g">
            ${t.closable?`<button type="button" class="l-x x pdr-close" data-x="1" aria-label="닫기"></button>`:``}
            <h1>장비 뽑기</h1>
          </div>
          <div class="pdr-hd-pills">
            <span class="l-pill" id="pdr-gold"><img src="prime/art/i-coin.svg" alt="골드"><b>0</b></span>
            <span class="l-pill" id="pdr-gem"><img src="prime/art/i-gem.svg" alt="다이아"><b>0</b></span>
          </div>
        </header>
        <button type="button" class="l-btn sm yellow draw-lv-btn pdr-lv-btn" id="pdr-lv-btn" data-open-id="machine_wait" aria-label="기계 등급업">
          <img src="prime/art/i-up.svg" alt=""><span><b id="pdr-lv-b">기계 1단계</b><small id="pdr-nx-s">다음은 자동 뽑기</small></span><em class="l-dot new" id="pdr-lv-dot" hidden></em>
        </button>
        <b class="pdr-pow-chip" id="pdr-pow"><img src="prime/art/i-power.svg" alt="전투력"><span id="pdr-pow-v">100</span></b>
        <section class="pdr-show" id="pdr-show" aria-label="방금 나온 장비">
          <div class="pdr-mat" aria-hidden="true"></div>
          <canvas class="pdr-me" id="pdr-me" aria-hidden="true"></canvas>
          <button type="button" class="pdr-mach-btn" id="pdr-mach-btn" aria-label="뽑기 기계 눌러 뽑기"><img class="pdr-mach-img" id="pdr-mach-img" src="cut/item/machine-a/1.webp" alt="뽑기 기계"></button>
          <div class="pdr-res" id="pdr-res" hidden></div>
          <div class="pdr-rest" id="pdr-rest"></div>
        </section>
      </div>

      <section class="pdr-desk" aria-label="장비 12칸 서랍과 뽑기 단추">
        <div class="l-drawer pdr-drawer" id="pdr-drawer"></div>
        <div class="pdr-pity" id="pdr-pity" hidden><span id="pdr-pity-txt"></span><div class="l-bar mint thin" id="pdr-pity-bar" style="--v:0"></div></div>

        <div class="draw-pull pdr-pull">
          <span class="l-pill pdr-cap" id="pdr-cap"><img src="prime/art/i-cap1.svg" alt="캡슐"><b>0</b></span>
          <button type="button" class="l-btn txt odds pdr-odds" id="pdr-odds">확률 보기</button>
          <button type="button" class="l-btn big mint pdr-pull-btn" id="pdr-pull-btn">뽑기</button>
          <button type="button" class="l-btn sm auto pdr-auto-btn" id="pdr-auto" data-open-id="auto_multi_draw" hidden><img src="prime/art/i-auto.svg" alt=""><b>자동</b></button>
          <div class="pdr-auto-lk" id="pdr-auto-lk" hidden><img src="prime/art/i-lock.svg" alt=""><b>자동</b><small>기계 2단계</small></div>
          <img class="pdr-cup" id="pdr-cup" src="prime/art/cup.svg" alt="">
        </div>
      </section>
      <div class="pdr-cmp-host" id="pdr-cmp-host" hidden></div>
    `);e.innerHTML=``;e.append(d);g(`#pdr-lv-btn`,d).onclick=()=>{if(!M()){try{SND.fx(`tap`)}catch{}openMachine(0)}};g(`#pdr-mach-btn`,d).onclick=()=>F();g(`#pdr-pull-btn`,d).onclick=()=>F();g(`#pdr-odds`,d).onclick=()=>{if(!M()){try{SND.fx(`tap`)}catch{}window.ODDS?ODDS.open():openMachine(1)}};if(t.closable){g(`[data-x="1"]`,d).onclick=()=>J()}g(`#pdr-drawer`,d).addEventListener(`click`,e=>{const t=e.target.closest(`.l-slot.lock[data-i]`);if(t&&!M()){try{SND.fx(`tap`)}catch{};toast(window.TRUTH?TRUTH.slotUnlock(+t.dataset.i,`full`):P(+t.dataset.i));return}const n=e.target.closest(`button[data-i], .gr-slot[data-i]`);if(!n||M())return;try{SND.fx(`tap`)}catch{}openGear(+n.dataset.i)});const n=g(`#pdr-auto`,d);n.addEventListener(`pointerdown`,()=>{clearTimeout(m);h=false;m=setTimeout(()=>{h=true;navigator.vibrate?.(12);if(!M())window.AUTO?.openSettings?.()},460)});const r=()=>clearTimeout(m);n.addEventListener(`pointerup`,r);n.addEventListener(`pointercancel`,r);n.addEventListener(`pointerleave`,r);n.addEventListener(`click`,e=>{e.stopPropagation();if(h){h=false;return}if(M())return;if(window.AUTO)AUTO.toggle();else g(`#bA`)?.click();Q()});n.addEventListener(`contextmenu`,e=>{e.preventDefault();if(!M())window.AUTO?.openSettings?.()});window.GR?.wire?.(g(`#pdr-drawer`,d));window.GR?.observe?.(g(`#pdr-drawer`,d));v=``;y=``;b=``;_=``;O=``;x=-1;Y();$();return d}function K(){H();if(p){p();p=null}if(d){d.remove();d=null}u=null;Y()}function q(){if(window.PDAY?.on&&PDAY.openTab){PDAY.openTab(1);if(u&&!u.hidden)return u}if(f&&f.isConnected){$();return f}document.querySelectorAll(`.k-pg:not(.pdr-pg), .r7-root`).forEach(e=>{const t=e.querySelector(`.hd .x, [data-x], .x`);if(t)t.click();else e.remove()});f=document.createElement(`div`);f.className=`pr k-pg pdr-pg`;f.setAttribute(`role`,`region`);f.setAttribute(`aria-label`,`장비 뽑기`);document.body.append(f);G(f,{closable:false});window.PMAIN?.tabOn?.(2);return f}function J(){if(f){const e=f;f=null;K();e.remove()}else if(u){u.hidden=true;Y()}}function Y(){if(f&&document.querySelector(`.k-pg:not(.pdr-pg), .r7-root`)){J();return}if(u&&!u.hidden&&document.querySelector(`.k-pg:not(.pdr-pg):not(.pm-pg):not(.mg-pg):not(.it-ov), .r7-root`)){J();return}const e=N();document.body.classList.toggle(`pdr-active`,e)}function X(){if(!d||!N())return;const e=g(`#pdr-mach-img`,d);if(!e)return;e.classList.remove(`t`);void e.offsetWidth;e.classList.add(`t`)}function et(e,t,n){const r=++k;if(!(t>=0)||n<=t){e.textContent=c(n);return}const i=performance.now(),a=o=>{if(r!==k)return;const s=Math.min(1,(o-i)/520);e.textContent=c(t+(n-t)*(1-(1-s)**3));if(s<1)requestAnimationFrame(a)};requestAnimationFrame(a)}function tt(){if(!d||!window.S)return;const e=c(S.gold||0);const t=c(S.gem||0);const n=typeof power===`function`?power():window.ST?.power?.()||100;const r=c(n);const i=WORK.step()||1;const a=ee();const o=typeof machT===`function`?machT():null;const l=typeof NX===`function`?NX():null;const u=!!(S.mach?.ready||l&&!o&&S.gold>=(typeof bulbGold===`function`?bulbGold():1e18));const f=s(`machine_wait`);const p=S.mach?.ready?`열기!`:o?hm(TM.left(o)):WORD2(`기계 ${i}단계`);const m=re();const h=ne();const _=[e,t,r,i,a,f?1:0,u?1:0,S.mach?.ready?1:0,p,m.show?`${m.text}:${Math.round(m.pct*50)}`:``,h.title,h.sub].join(`|`);if(_===v)return;v=_;g(`#pdr-gold b`,d).textContent=e;g(`#pdr-gem b`,d).textContent=t;const y=g(`#pdr-pow`,d);const b=g(`#pdr-pow-v`,d);if(b.textContent!==r){et(b,x,n);y.classList.toggle(`md`,r.length>=6&&r.length<7);y.classList.toggle(`xs`,r.length>=7);if(x>=0&&n>x){y.classList.remove(`pdr-pow-pop`);void y.offsetWidth;y.classList.add(`pdr-pow-pop`)}x=n}const C=g(`#pdr-mach-img`,d);if(C.getAttribute(`src`)!==a)C.src=a;C.classList.toggle(`pdr-mc-rdy`,!!S.mach?.ready);const w=g(`#pdr-lv-btn`,d);w.hidden=!f;g(`#pdr-lv-b`,w).textContent=p;w.classList.toggle(`pdr-rdy`,u);w.setAttribute(`aria-label`,WORD2(`뽑기 기계 ${i}단계${u?`, 등급업 가능`:``}`));g(`#pdr-lv-dot`,w).hidden=!u;const T=g(`#pdr-pity`,d);T.hidden=!m.show||!f;if(m.show&&f){g(`#pdr-pity-txt`,T).textContent=m.text;const e=g(`#pdr-pity-bar`,T);e.className=`l-bar ${m.barCls} thin`;e.style.setProperty(`--v`,Math.max(0,Math.min(1,m.pct)).toFixed(3));T.setAttribute(`aria-label`,m.aria)}g(`#pdr-nx-s`,d).textContent=h.sub}function Z(e=-1){if(!d||!window.S)return;const t=_===`sm`?60:72;const a=[];for(let e=0;e<12;e++)a.push(te(e));const o=t+`|`+C+`|`+a.map((e,t)=>e?`${e.grade}:${e.lv??``}:${e.plus}:${e.star}:${e.up?1:0}:${e.img}`:P(t)?`x`:`_`).join(`,`);if(o===y&&e<0)return;y=o;const s=g(`#pdr-drawer`,d);if(!s)return;let c=false;s.innerHTML=a.map((a,o)=>{if(!a){const e=P(o);if(e)return`<div class="l-slot lock" data-i="${o}" role="img" aria-label="${U(i[o])}, ${U(e)}"><img src="prime/art/p/e-${r[o]}.webp" alt=""><span class="one-lock-tag s">${U(window.GEARVIEW?.slot?.(o)?.opensAt||`승진`)}</span></div>`;return`<div class="l-slot" data-i="${o}" role="img" aria-label="${U(i[o])} 빈칸"><img src="prime/art/p/e-${r[o]}.webp" alt=""></div>`}const s=n[a.grade]||`F`;const l=typeof D8!==`undefined`&&D8.grades[a.grade]?.name||s;const u=`${l} 등급 ${i[o]}${a.lv!=null?`, `+a.lv+`레벨`:``}${a.plus?`, 연수 +`+a.plus:``}`;const d=C===o?`pdr-match`:``;const f=e===o?`pdr-hot`:``;if(a.grade>=6&&window.GR?.slot){c=true;const e=[f,d,a.up?`pdr-slot-up`:``].filter(Boolean).join(` `);return GR.slot(a.grade,a.img,{size:t-4,tag:false,lv:a.lv,plus:a.plus||0,stars:0,compact:true,cls:e,attr:`data-i="${o}" role="button" tabindex="0"`,label:u}).replace(/(<span class="gr-lv">)(?:Lv\.\s*)?(\d+)(?:레벨)?(<\/span>)/,`$1$2$3`)}const p=[`l-slot`,f,d].filter(Boolean).join(` `);const m=a.lv!=null?`<u>${U(a.lv)}</u>`:``;const h=a.plus?`<s>+${U(a.plus)}</s>`:``;const g=a.up?`<i class="pdr-up-ic" aria-hidden="true"></i>`:``;return`<button type="button" class="${p}" data-g="${s}" data-i="${o}" aria-label="${U(u)}"><img src="${U(a.img)}" alt="">${m}${h}${g}</button>`}).join(``);if(p){p();p=null}if(c&&window.GR?.manageGrid){p=GR.manageGrid(s,{maxActive:2,interval:2e3});GR.observe(s)}}function Q(){if(!d||!window.S)return;const e=WORK.step()||1;const t=window.AUTO?.batch?AUTO.batch(e):typeof multi===`function`?multi():1;const n=Math.max(0,Math.floor(S.cap||0));const r=(window.AUTO?.canAuto?AUTO.canAuto(e):e>=2)&&s(`auto_multi_draw`);const i=!!S.auto&&r;const a=i&&(M()||!!g(`.pop`));const o=window.AUTO?.steps?.find?.(e=>e.auto)?.lv||2;const l=!r&&e<o;const u=[e,t,n,r?1:0,i?1:0,a?1:0,l?1:0].join(`|`);if(u===b)return;b=u;g(`#pdr-cap b`,d).textContent=c(n);const f=g(`#pdr-pull-btn`,d);f.innerHTML=t>1?`뽑기 <img class="x" src="prime/art/i-mul.svg" alt="곱하기">${t}`:`뽑기`;f.classList.toggle(`off`,n<1);f.setAttribute(`aria-label`,t>1?WORD2(`장비 ${t}개 뽑기, 캡슐 ${c(n)}개 남음`):WORD2(`장비 뽑기, 캡슐 ${c(n)}개 남음`));const p=g(`#pdr-auto`,d);const m=g(`#pdr-auto-lk`,d);const h=g(`#pdr-cup`,d);p.hidden=!r;m.hidden=!l;if(l)m.querySelector(`small`).textContent=WORD2(`기계 ${o}단계`);h.hidden=true;if(r){p.classList.toggle(`on-auto`,i&&!a);p.classList.toggle(`paused`,a);p.querySelector(`b`).textContent=i?a?`대기`:`자동`:`자동`;p.setAttribute(`aria-pressed`,i?`true`:`false`)}}function $(){Y();if(!d||!window.S)return;ie();tt();le();Z(-1);Q()}if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{W();if(a.get(`tab`)===`draw`||a.get(`draw`)===`1`){setTimeout(()=>{if(!document.body.classList.contains(`pday-on`))q()},60)}});BUS.on(`tap`,(e,t,n)=>{if(window.FREE?.bulk||window.PDRAWFAST?.pouring||!N())return;const r=performance.now();if(r-T>60){w=[];X();R();d.classList.add(`pdr-burst`);clearTimeout(D);D=setTimeout(()=>d?.classList.remove(`pdr-burst`),2600)}T=r;w.push({t:e,i:t,q:n})});BUS.on(`wear`,(e,t,n)=>{if(N()&&S.auto){z({t,i:e,q:n},`바로 장착했어요`,`wear`);setTimeout(()=>{if(d)Z(e)},0)}});for(const e of[`ui`,`wear`,`tap`,`promote`,`machine`,`bulb`,`day`,`dismantle`,`gift`]){BUS.on(e,()=>{if(!window.FREE?.bulk&&!window.PDRAWFAST?.pouring&&N())$()})}}addEventListener(`resize`,()=>{if(N())$()});setInterval(()=>{if(window.PDRAWFAST?.pouring)return;Y();if(N()&&!document.hidden)$()},180);window.DRAWTAB={mount:G,refresh:$,unmount:K,open:q,close:J,isActive:N,bounce:X,showCompare:t,clearCompare:H}})();
};
// p-pay.js
window.__D23.rest[72]=()=>{
;(()=>{"use strict";if(window.PAYUI)return;const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=e=>typeof nf===`function`?nf(e):Math.round(e||0).toLocaleString(`ko-KR`);const r=`prime/art/`,i=[`월`,`화`,`수`,`목`,`금`];const a=matchMedia(`(prefers-reduced-motion:reduce)`).matches;const o=e=>{try{SND.fx(e)}catch{}};const s=`<svg class="ppay-bag-svg" viewBox="0 0 320 226" aria-hidden="true"><g stroke="#342520" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="158" cy="196" rx="116" ry="18" fill="#342520" opacity="0.24" stroke="none"/><g transform="translate(88 54)"><rect x="-12" y="-12" width="52" height="28" rx="4" transform="rotate(-18)" fill="#74e0c8" stroke-width="3.6"/><rect x="6" y="-12" width="14" height="28" transform="rotate(-18)" fill="#ffd94d" stroke-width="2.6"/><rect x="74" y="-18" width="54" height="28" rx="4" transform="rotate(14)" fill="#2cc0a2" stroke-width="3.6"/><rect x="94" y="-18" width="14" height="28" transform="rotate(14)" fill="#fff4d8" stroke-width="2.6"/></g><path d="M122 68 V44 Q122 30 138 30 H182 Q198 30 198 44 V68" fill="none" stroke-width="9"/><path d="M122 68 V44 Q122 30 138 30 H182 Q198 30 198 44 V68" fill="none" stroke="#c07a34" stroke-width="3.2"/><path d="M62 84 Q160 54 258 84 L250 116 Q160 128 70 116 Z" fill="#5e3a1c" stroke-width="4.4"/><g transform="translate(108 72) rotate(-18)"><circle r="19" fill="#4e9bf2" stroke-width="3.8"/><path d="M-19 0 A19 19 0 0 1 19 0 Z" fill="#fffaf0" stroke-width="3.2"/><ellipse cx="-5" cy="-7" rx="4.5" ry="2.6" fill="#fff" stroke="none"/></g><g transform="translate(206 70) rotate(20)"><circle r="20" fill="#ff9d2b" stroke-width="3.8"/><path d="M-20 0 A20 20 0 0 1 20 0 Z" fill="#fffaf0" stroke-width="3.2"/><ellipse cx="-5" cy="-7" rx="4.5" ry="2.6" fill="#fff" stroke="none"/></g><g transform="translate(154 64)"><circle cx="-18" cy="12" r="16" fill="#ffd94d" stroke-width="3.6"/><circle cx="-18" cy="12" r="9.5" fill="#ff9d2b" stroke="none"/><circle cx="18" cy="10" r="16" fill="#ffd94d" stroke-width="3.6"/><circle cx="18" cy="10" r="9.5" fill="#ff9d2b" stroke="none"/><circle cx="0" cy="-2" r="18" fill="#ffd94d" stroke-width="3.8"/><circle cx="0" cy="-2" r="11" fill="#ff9d2b" stroke="none"/><path d="M-4 -8 L4 -8 L4 4 L-4 4 Z" fill="#fff4d8" stroke="none" opacity="0.65"/></g><g transform="translate(174 86) rotate(8)"><circle r="16" fill="#2cc0a2" stroke-width="3.5"/><path d="M-16 0 A16 16 0 0 1 16 0 Z" fill="#fffaf0" stroke-width="2.8"/></g><path d="M60 92 Q50 144 64 178 Q72 192 94 192 H226 Q248 192 256 178 Q270 144 260 92 Q160 114 60 92 Z" fill="#e8a860" stroke-width="4.6"/><path d="M63 148 Q160 166 257 148 L254 176 Q246 189 224 189 H96 Q74 189 66 176 Z" fill="#c07a34" stroke="none"/><path d="M60 92 Q50 144 64 178 Q72 192 94 192 H226 Q248 192 256 178 Q270 144 260 92 Q160 114 60 92 Z" fill="none" stroke-width="4.6"/><path d="M84 114 Q160 130 236 114" fill="none" stroke-width="3" stroke-dasharray="6 7"/><rect x="142" y="114" width="36" height="28" rx="6" fill="#ffd94d" stroke-width="3.8"/><rect x="147" y="128" width="26" height="10" rx="2" fill="#ff9d2b" stroke="none"/><rect x="142" y="114" width="36" height="28" rx="6" fill="none" stroke-width="3.8"/><circle cx="160" cy="127" r="4" fill="#342520" stroke="none"/><path d="M66 94 Q160 114 254 94" fill="none" stroke="#ffd94d" stroke-width="5.5" stroke-dasharray="5 5"/><g transform="translate(260 92) rotate(24)"><rect x="-4" y="-5" width="14" height="10" rx="3" fill="#ffd94d" stroke-width="3"/><path d="M10 0 L28 -5 Q34 -5 34 0 Q34 5 28 5 L10 0 Z" fill="#ffd94d" stroke-width="3.2"/><circle cx="24" cy="0" r="2.2" fill="#342520" stroke="none"/></g><g transform="translate(56 184)"><ellipse cx="0" cy="6" rx="18" ry="8" fill="#ff9d2b" stroke-width="3.2"/><ellipse cx="0" cy="0" rx="18" ry="8" fill="#ffd94d" stroke-width="3.2"/><ellipse cx="26" cy="10" rx="16" ry="7" fill="#ffd94d" stroke-width="3.2"/><circle cx="-18" cy="-4" r="12" fill="#ffd94d" stroke-width="3.2"/><circle cx="-18" cy="-4" r="6.5" fill="#ff9d2b" stroke="none"/></g><g transform="translate(254 182)"><circle cx="12" cy="-2" r="16" fill="#f2574c" stroke-width="3.5"/><path d="M-4 -2 A16 16 0 0 1 28 -2 Z" fill="#fffaf0" stroke-width="2.8"/><ellipse cx="-14" cy="10" rx="17" ry="7.5" fill="#ff9d2b" stroke-width="3.2"/><ellipse cx="-14" cy="4" rx="17" ry="7.5" fill="#ffd94d" stroke-width="3.2"/><circle cx="30" cy="12" r="10" fill="#ffd94d" stroke-width="3"/></g><path d="M44 64 L49 74 L59 79 L49 84 L44 94 L39 84 L29 79 L39 74 Z" fill="#ffd94d" stroke-width="2.6"/><path d="M276 46 L280 54 L288 58 L280 62 L276 70 L272 62 L264 58 L272 54 Z" fill="#74e0c8" stroke-width="2.4"/></g></svg>`;const c=`<svg class="ppay-env-svg" viewBox="0 0 330 226" aria-hidden="true"><g stroke="#342520" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="164" cy="204" rx="118" ry="15" fill="#342520" opacity="0.26" stroke="none"/><g transform="translate(164 98)"><g transform="rotate(-24) translate(-66 -66)"><rect width="74" height="46" rx="5" fill="#74e0c8" stroke-width="3.8"/><rect x="26" y="0" width="20" height="46" fill="#ffd94d" stroke-width="2.8"/><circle cx="14" cy="23" r="6" fill="#2cc0a2" stroke="none"/></g><g transform="rotate(-4) translate(-42 -82)"><rect width="84" height="54" rx="5" fill="#2cc0a2" stroke-width="4"/><rect x="6" y="6" width="72" height="42" rx="3" fill="#74e0c8" stroke="none"/><rect x="30" y="0" width="22" height="54" fill="#ffd94d" stroke-width="3"/><circle cx="41" cy="27" r="7" fill="#ff9d2b" stroke-width="2.2"/></g><g transform="rotate(19) translate(-6 -70)"><rect width="76" height="46" rx="5" fill="#74e0c8" stroke-width="3.8"/><rect x="28" y="0" width="20" height="46" fill="#fff4d8" stroke-width="2.8"/><circle cx="62" cy="23" r="6" fill="#2cc0a2" stroke="none"/></g><circle cx="-54" cy="-22" r="15" fill="#ffd94d" stroke-width="3.6"/><circle cx="-54" cy="-22" r="8.5" fill="#ff9d2b" stroke="none"/><circle cx="56" cy="-26" r="16" fill="#ffd94d" stroke-width="3.6"/><circle cx="56" cy="-26" r="9.5" fill="#ff9d2b" stroke="none"/><circle cx="18" cy="-42" r="12" fill="#ffd94d" stroke-width="3.2"/></g><path d="M254 88 L272 96 L266 196 L248 188 Z" fill="#b37b3d" stroke-width="4.2"/><path d="M258 104 L268 108 M257 122 L267 126 M256 140 L266 144 M255 158 L265 162 M254 176 L264 180" fill="none" stroke="#fff4d8" stroke-width="2.2"/><path d="M68 188 L248 188 L266 196 L84 196 Z" fill="#9a652d" stroke-width="4.2"/><path d="M64 88 L82 96 L98 86 L118 96 L138 85 L158 96 L178 86 L198 96 L218 85 L236 95 L254 88 L248 188 L68 188 Z" fill="#e6bd82" stroke-width="4.6"/><path d="M214 90 L252 90 L246 186 L206 186 Z" fill="#d1a05d" stroke="none"/><path d="M64 88 L82 96 L98 86 L118 96 L138 85 L158 96 L178 86 L198 96 L218 85 L236 95 L254 88 L248 188 L68 188 Z" fill="none" stroke-width="4.6"/><rect x="84" y="108" width="96" height="36" rx="4" fill="#fffaf0" stroke-width="3.2"/><line x1="94" y1="121" x2="170" y2="121" stroke="#cbbfb7" stroke-width="2.4"/><line x1="94" y1="133" x2="148" y2="133" stroke="#cbbfb7" stroke-width="2.4"/><path d="M65 150 Q158 158 251 150 L250 158 Q158 166 66 158 Z" fill="#f2574c" stroke-width="3"/><g transform="translate(212 126) rotate(-13)"><circle r="24" fill="#fffaf0" fill-opacity="0.5" stroke="#b92f2c" stroke-width="4" stroke-dasharray="36 3 44 3 34 2"/><line x1="-18" y1="-9" x2="18" y2="-9" stroke="#b92f2c" stroke-width="2"/><line x1="-18" y1="9" x2="18" y2="9" stroke="#b92f2c" stroke-width="2"/><path d="M-13 -4 H-5 L-11 4 M-8 -1 L-4 4 M-1 -5 V5" fill="none" stroke="#b92f2c" stroke-width="2.5"/><path d="M4 -5 H13 V-1 H4 M13 -3 L13 0 M4 2 H14 M5 2 V6 H13 V2" fill="none" stroke="#b92f2c" stroke-width="2.3"/></g><g transform="translate(178 36) rotate(-14)"><path d="M-84 18 L-66 10 L-50 20 L-30 10 L-10 21 L10 10 L30 20 L50 10 L70 21 L88 11 L92 -6 L-88 -6 Z" fill="#f0cfa0" stroke-width="3.8"/><line x1="-76" y1="2" x2="78" y2="2" stroke="#b37b3d" stroke-width="2" stroke-dasharray="6 6"/></g><path d="M40 76 L45 86 L55 91 L45 96 L40 106 L35 96 L25 91 L35 86 Z" fill="#ffd94d" stroke-width="2.6"/><path d="M294 64 L298 72 L306 76 L298 80 L294 88 L290 80 L282 76 L290 72 Z" fill="#fff4d8" stroke-width="2.4"/></g></svg>`;const l=`<svg class="ppay-ch-svg" viewBox="0 0 280 156" aria-hidden="true"><g stroke="#342520" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="148" cy="140" rx="88" ry="13" fill="#342520" opacity="0.26" stroke="none"/><g transform="translate(52 86) rotate(-56)"><path d="M-8 0 A58 50 0 0 1 108 0 Z" fill="#ffd94d" stroke-width="4.6"/><path d="M72 -42 A58 50 0 0 1 108 0 L78 0 Q82 -24 72 -42 Z" fill="#e5a623" stroke="none"/><path d="M-8 0 A58 50 0 0 1 108 0 Z" fill="none" stroke-width="4.6"/><path d="M22 -40 L14 -68 L36 -54 L50 -76 L64 -54 L86 -68 L78 -40 Z" fill="#ffd94d" stroke-width="4.2"/><path d="M22 -40 L78 -40 L76 -32 L24 -32 Z" fill="#ff9d2b" stroke-width="3.6"/><circle cx="14" cy="-70" r="4.5" fill="#fff4d8" stroke-width="2.6"/><circle cx="50" cy="-78" r="5.5" fill="#fff4d8" stroke-width="2.8"/><circle cx="86" cy="-70" r="4.5" fill="#fff4d8" stroke-width="2.6"/></g><ellipse cx="148" cy="72" rx="74" ry="20" fill="#5e2329" stroke-width="4.4"/><ellipse cx="148" cy="72" rx="56" ry="12" fill="#ffd94d" stroke="none" opacity="0.55"/><path d="M74 72 Q76 136 148 136 Q220 136 222 72 Q148 94 74 72 Z" fill="#ffd94d" stroke-width="4.8"/><path d="M182 83 Q204 80 220 74 Q216 132 152 134 Q182 120 182 83 Z" fill="#e09a1e" stroke="none"/><path d="M74 72 Q76 136 148 136 Q220 136 222 72 Q148 94 74 72 Z" fill="none" stroke-width="4.8"/><path d="M74 72 Q148 94 222 72" fill="none" stroke="#fff4d8" stroke-width="3"/><rect x="134" y="78" width="28" height="24" rx="6" fill="#f2574c" stroke-width="3.8"/><circle cx="148" cy="90" r="5" fill="#ffd94d" stroke-width="2.6"/><path d="M236 52 L241 61 L250 66 L241 71 L236 80 L231 71 L222 66 L231 61 Z" fill="#ffd94d" stroke-width="2.6"/><path d="M46 106 L50 113 L57 117 L50 121 L46 128 L42 121 L35 117 L42 113 Z" fill="#74e0c8" stroke-width="2.4"/></g></svg>`;const u=`<svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true" style="flex:none"><g stroke="#342520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="5" width="7" height="18" rx="2" transform="rotate(-12 7 14)" fill="#fbf7ef"/><rect x="11" y="4" width="7" height="19" rx="2" fill="#fffaf0"/><rect x="17" y="6" width="7" height="17" rx="2" transform="rotate(11 20 14)" fill="#74e0c8"/><line x1="13" y1="9" x2="16" y2="9" stroke="#796557" stroke-width="1.8"/><line x1="13" y1="14" x2="16" y2="14" stroke="#796557" stroke-width="1.8"/></g></svg>`;const d={1:[`#2cc0a2`,`#138370`,`#138370`],3:[`#ff9d2b`,`#d96d10`,`#d96d10`],4:[`#ffd94d`,`#e5a623`,`#e09a1e`]};const f=e=>{const t=d[e]||d[1];let n=l;if(e!==4)n=n.replace(/<path d="M22 -40 L14 -68.*?<circle cx="86" cy="-70"[^>]*\/>/s,``).replace(/#e5a623/g,t[1]).replace(/#e09a1e/g,t[2]).replace(/fill="#ffd94d" stroke-width="4\.(6|8)"/g,`fill="${t[0]}" stroke-width="4.$1"`);return n};const p=[`푹 쉬었어요? 가방이 두둑해졌어요.`];const m={gem:`개`,cap:`개`,paper:`장`,xp:``,gold:``};const h={gold:`${r}p/coin.webp`,gem:`${r}p/gem.webp`,cap:`${r}i-capbag.svg`,xp:`${r}p/paybag.webp`};const g=(e,n)=>`<div class="ppay-chip ${e.k===`gem`||e.k===`cap`?`mint`:``}" style="--i:${n}">${h[e.k]?`<img src="${h[e.k]}" alt="">`:u}<div><small>${t(e.name)}</small><b data-n="${e.n}" data-u="${m[e.k]??``}">+0</b></div></div>`;let _=null;function v(e){const t=e.getContext(`2d`),n=190,i=150;e.width=n*3;e.height=i*3;t.scale(3,3);let a=false;try{a=!!window.PDAY?.live?.happy?.(t,{x:n/2-4,y:176,H:170})}catch{}if(!a){const t=new Image;t.src=`${r}p/hero-win.webp`;t.className=`ppay-who`;e.replaceWith(t)}}function y(e,t,n,r,i){if(a){e.textContent=i(n);return}const o=performance.now();const s=a=>{const c=Math.max(0,Math.min(1,(a-o)/r));e.textContent=i(t+(n-t)*(1-(1-c)**3));if(c<1&&e.isConnected&&!e._stop)requestAnimationFrame(s);else e.textContent=i(n)};requestAnimationFrame(s)}function b(l,u){if(_)_.end();const d=(u.items||[]).filter(e=>e.n>0),m=e=>d.find(t=>t.k===e)?.n||0,h=typeof S!==`undefined`?S:window.S||{};const b=document.body.offsetHeight||innerHeight,x=document.createElement(`div`),C=u.day??4;const w={bag:{cls:`bag`,plate:``,title:`자리 비움`,go:`가방 챙기기`,btn:`mint`},envelope:{cls:`env`,plate:`orange`,title:`주급 도착!`,go:`봉투 받기`,btn:``},chest:{cls:C===4?`fri`:C===3?`thu`:`tue`,plate:C===4?`coral`:C===3?`orange`:``,title:`${i[C]}요일 상자!`,go:`상자 받기`,btn:`mint`}}[l];const T=Math.floor(u.hours||0),E=(u.pct||0)>=.99;const D=T>=24,O=window.SAYDATA?.back||p,k=O[Math.floor(Math.random()*O.length)];const A=l===`bag`?`<div class="ppay-note"><span class="l-tape mint">${D?`${Math.floor(T/24)}일 만이에요`:T?`${T}시간 모음`:`방금 모음`}</span><p>${t(T>=4?k:`잠깐 사이에도 모였어요.`)}</p></div>`:l===`envelope`?`<div class="ppay-meta"><span class="l-tape white">${u.week||1}주차 몫${u.skip?` · 반차 썼어요`:` · 금요일 정산`}</span></div>`:`<div class="ppay-wk">${i.map((e,t)=>`<div class="${t<C?`done`:t===C?`now`:``}">${[1,3,4].includes(t)&&window.PDAY?.chest?PDAY.chest(t):``}<span>${e}</span></div>`).join(``)}</div>`;const j=l===`bag`?`<div class="ppay-box">${`<img class="ppay-boom" src="${r}boom.svg" alt="">`}${E?`<span class="l-tape orange ppay-full">터질 듯 가득!</span>`:``}${s}</div>`:l===`envelope`?`<div class="ppay-box"><img class="ppay-boom" src="${r}boom.svg" alt="">${c}<div class="ppay-amt"><img src="${r}p/coin.webp" alt="골드"><b class="l-t1 l-duo" data-n="${m(`gold`)}" data-t="+0">+0</b></div></div>`:WORD2(`<div class="ppay-box"><img class="ppay-boom" src="${r}boom.svg" alt=""><div class="ppay-prize"><img src="${r}i-capbag.svg" alt="캡슐"></div><span class="l-tape orange ppay-tag">캡슐 ${m(`cap`)}개</span>${f(C)}</div>`);const M=d.filter(e=>!(l===`envelope`&&e.k===`gold`)&&!(l===`chest`&&e.k===`cap`));const N=(e,t,i)=>`<span class="l-pill${m(e)?` hot`:``}" data-k="${e}"><img src="${r}${t}" alt=""><b>${n(Math.max(0,(i||0)-m(e)))}</b></span>`;x.className=`full pr ppay ppay-${w.cls} ${b<=725?`ppay-sm`:``}`;x.setAttribute(`role`,`dialog`);x.setAttribute(`aria-label`,w.title);x.innerHTML=`
      <div class="ppay-bg"><i class="room"></i><i class="rays"></i><img class="bits" src="${r}bits.svg" alt=""><div class="desk"></div></div>
      <button type="button" class="l-x ppay-x" data-x="1" aria-label="닫기"></button>
      <header class="ppay-hud">${N(`gold`,`p/coin.webp`,h.gold)}${N(`gem`,`p/gem.webp`,h.gem)}${N(`cap`,`i-cap1.svg`,h.cap)}</header>
      <div class="ppay-hero"><canvas class="ppay-who"></canvas><h1 class="l-plate ${w.plate}"><b class="l-t1 l-duo" data-t="${w.title}">${w.title}</b></h1></div>
      <div class="ppay-sub">${A}</div>
      <section class="ppay-stage">${j}</section>
      <div class="ppay-loot">${u.praise?`<p class="ppay-praise">이번 주 잘한 일 · <em>${t(u.praise)}</em></p>`:``}<div class="ppay-chips">${M.map(g).join(``)}</div></div>
      <footer class="ppay-foot"><button type="button" class="l-btn big ${w.btn}" data-x="1">${w.go}</button></footer>`;const P=e(`.ppay-box > svg > g`,x);[...P.children].filter(e=>e.tagName===`g`).forEach((e,t)=>{const n=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);n.setAttribute(`class`,`ppay-up`);n.style.setProperty(`--i`,t);e.replaceWith(n);n.append(e)});document.body.append(x);v(e(`canvas`,x));o(`open`);const F=performance.now();let I=false,L;const R=new Promise(e=>{L=e});const z=()=>{if(I||!x.isConnected)return;I=true;o(`coin`);x.querySelectorAll(`.ppay-chip b`).forEach((e,t)=>setTimeout(()=>y(e,0,+e.dataset.n,520,t=>`+${n(t)}${e.dataset.u}`),t*70));const t=e(`.ppay-amt b`,x);if(t)y(t,0,+t.dataset.n,720,e=>t.dataset.t=`+${n(e)}`);const i=document.body.getBoundingClientRect().width/document.body.offsetWidth||1,s=x.getBoundingClientRect(),c=e(`.ppay-box`,x).getBoundingClientRect();for(const t of d){const o=e(`.l-pill[data-k="${t.k}"]`,x);if(!o)continue;const l=o.getBoundingClientRect(),u=(l.left+14-s.left)/i,d=(l.top+l.height/2-s.top)/i,f=(c.left+c.width/2-s.left)/i,p=(c.top+c.height*.42-s.top)/i;const m={gold:h.gold,gem:h.gem,cap:h.cap}[t.k]||0;if(a){e(`b`,o).textContent=n(m);continue}for(let i=0;i<6;i++){const a=document.createElement(`img`);a.src={gold:`${r}p/coin.webp`,gem:`${r}p/gem.webp`,cap:`${r}i-cap1.svg`}[t.k];a.className=`ppay-fly`;a.alt=``;x.append(a);const s=f+(i-2.5)*26,c=p-Math.abs(i-2.5)*8;a.animate([{transform:`translate(${f}px,${p}px) scale(.4)`,opacity:1},{transform:`translate(${s}px,${c-46}px) scale(1)`,opacity:1,offset:.35,easing:`cubic-bezier(.5,0,.9,.6)`},{transform:`translate(${u}px,${d}px) scale(.62)`,opacity:1}],{duration:620,delay:160+i*55,fill:`both`}).finished.catch(()=>{}).then(()=>{a.remove();if(i===0){y(e(`b`,o),m-t.n,m,420,n);o.classList.add(`bump`)}})}}};const B=setTimeout(z,a?0:520);let V=false;const H=()=>{if(V)return;V=true;clearTimeout(B);if(_===U)_=null;x.classList.add(`bye`);setTimeout(()=>{x.remove();L();try{window.PDAY?.sync?.()}catch{}},a?0:150)};const U=_={el:x,end:H};x.addEventListener(`click`,e=>{if(e.target.closest(`.ppay-x`)){e.stopPropagation();o(`tap`);return H()}if(performance.now()-F<320)return;e.stopPropagation();if(!I&&!e.target.closest(`[data-x]`)){clearTimeout(B);return z()}o(`tap`);H()});R.el=x;return R}window.PAYUI={bag:(e={})=>b(`bag`,e),envelope:(e={})=>b(`envelope`,e),chest:(e={})=>b(`chest`,e),close:()=>_?.end(),get on(){return!!_}};const x=new URLSearchParams(location.search).get(`pay`);if(x)setTimeout(()=>{const e=e=>e.map(([e,t,n])=>({k:e,name:t,n}));if(x===`bag`)PAYUI.bag({items:e([[`gold`,`골드`,107520],[`cap`,WORD2(`캡슐`),32]]),hours:8,pct:1});else if(x===`env`)PAYUI.envelope({items:e([[`gold`,`골드`,3096],[`paper`,WORD2(`파쇄 종이`),36],[`xp`,`승진 실적`,22],[`cap`,WORD2(`캡슐`),12]]),week:4,skip:true});else PAYUI.chest({items:e([[`cap`,WORD2(`캡슐`),12],[`gem`,`다이아`,12],[`paper`,WORD2(`파쇄 종이`),48]]),day:+x||4})},900)})();
};
// inline-149.js
window.__D23.rest[73]=()=>{
window.STAGE_ART_FILES=[`gear-h`,`gear-n`,`gear-sss-far`,`gear-sss-mid`,`gear-sss-near`,`gear-w`,`lose-night`,`s-hall`,`ss_beach_parasol`,`ss_frost_ac`,`ss_moon_rabbit`,`sss-chair-far`,`sss-chair-mid`,`sss-chair-near`,`sss-clock-far`,`sss-clock-mid`,`sss-clock-near`];window.STAGE_SVG_KEYS=[`gear-sss`,`sss-chair`,`sss-clock`];
};
// p-stage.js
window.__D23.rest[74]=()=>{
;(()=>{"use strict";const N=`#1d2733`;const e=()=>{if(window.STAGE_PATHS)return window.STAGE_PATHS;const e=typeof document!==`undefined`&&document.currentScript&&document.currentScript.src||typeof document!==`undefined`&&[...document.scripts].find(e=>/p-stage\.js(\?|$)/.test(e.src))?.src||``;if(e&&/\/tmp\/stage\//.test(e)){return{skinCut:`../../../pitch/cut/skin/`,skinArt:`../../../pitch-look/prime/skin/art/`,uiCut:`../../../pitch/cut/ui/`,stageArt:`../../../pitch/gen/stage/`,stageSvg:`../../../pitch-w-stage/prime/stage-art/`}}return{skinCut:`cut/skin/`,skinArt:`prime/skin-art/`,uiCut:`cut/ui/`,stageArt:`prime/stage-art/`,stageSvg:`prime/stage-art/`}};const n=e();const r=e=>window.__WEB_ASSETS__?.resolve?.(e)||e;const i=e=>window.SKIN22_ART?.src?.(e)||r(`${n.skinCut||`cut/skin/`}${e}.png`);const a=e=>window.PSKIN?.full?window.PSKIN.full(e):`${n.skinArt}b/${e}.webp`;const o=e=>r(`${n.uiCut}${e}.webp`);const s=e=>r(`${n.itemCut||(n.uiCut?n.uiCut.replace(/ui\/$/,`item/`):`cut/item/`)}${e}`);const c=e=>`${n.stageArt}${e}.webp`;const l=e=>`${n.stageSvg||n.stageArt}svg-${e}.js`;const u=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const d=6;const f=(e,t)=>{const n=Math.max(0,Math.min(11,Number(e??d)));const r=Math.max(0,Math.min(11,Number(t??8)));try{const e=typeof itemImg===`function`?itemImg(n,r):``;if(e)return e}catch{}return s(`gear-${u[n]}-${r<6?`lo`:`hi`}/${r%6+1}.png`)};const p=(e,t,n)=>{const r=Math.max(0,Math.min(11,Number(e??d)));const i=Math.max(0,Math.min(11,Number(t??8)));try{const e=typeof itemName===`function`?itemName(r,i):``;if(e)return e}catch{}return n};const m=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const ee=e=>m(e).replace(/([+-]?\d[\d.,]*(?:%p|%|배|만|억|개|초)?)/g,`<em class="stg-num">$1</em>`);const h=e=>{const t=Math.round(Number(e)||0);if(t>=99995e3)return(t>=1e10?Math.round(t/1e8).toLocaleString(`ko-KR`):+(t/1e8).toFixed(1))+`억`;if(t>=1e6)return Math.round(t/1e4).toLocaleString(`ko-KR`)+`만`;if(t>=1e4)return(Math.round(t/1e4*10)/10).toFixed(1).replace(/\.0$/,``)+`만`;return t.toLocaleString(`ko-KR`)};const g=()=>window.SAVE?.now?window.SAVE.now():Date.now();const te=()=>Boolean(typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches);const _=e=>{try{window.SND?.fx?.(e)}catch{}};const v={c_rain_poncho:{id:`c_rain_poncho`,name:`투명 우비 신입`,grade:`C`,equipIdx:3,speech:`비 오는 날엔 외근이 참 반갑습니다`,mateSay:`비 맞을까 봐 챙겨 두셨네요. 잘 어울려요`,perkName:`우비 방수`,perkLine:`공격력·체력 +0.5%`,stageKey:`grade-c`,cueKind:`none`,quietMs:300,totalMs:1200},b_cafe_beret:{id:`b_cafe_beret`,name:`창밖 보는 사람`,grade:`B`,equipIdx:4,speech:`점심시간에는 커피만 마시고 싶습니다`,mateSay:`오늘 점심은 이 차림으로 같이 가시죠`,perkName:`점심 여유`,perkLine:`공격력·체력 +1.0%`,stageKey:`grade-b`,cueKind:`none`,quietMs:380,totalMs:1450},a_hanbok_gat:{id:`a_hanbok_gat`,name:`빗줄기 정장`,grade:`A`,equipIdx:5,speech:`여섯 시에 곧장 나가겠습니다`,mateSay:`오, 오늘은 분위기가 확실히 다르시네요`,perkName:`가지고만 있어도`,perkLine:`공격력·체력 +1.8%`,stageKey:`grade-a`,cueKind:`none`,quietMs:500,totalMs:1750},s_castle_prince:{id:`s_castle_prince`,name:`사파이어 블레이저`,grade:`S`,equipIdx:6,speech:`금단추만큼 일도 반짝 끝내겠습니다`,mateSay:`그동안 애쓰신 보람이 여기 다 보이네요`,perkName:`금단추 광채`,perkLine:`공격력·체력 +3.0% · 방어력 +2.5%`,stageKey:`grade-s`,cueKind:`words`,cue:[`금단추 광채!`,`오늘 할 일 여섯 개가 빛난다`],quietMs:680,totalMs:2400},ss_beach_parasol:{id:`ss_beach_parasol`,name:`지중해 리넨`,grade:`SS`,equipIdx:7,speech:`휴가는 옷이 먼저 다녀왔습니다`,mateSay:`진짜 쉬러 가시는 것 같아서 다행이에요`,perkName:`바닷바람`,perkLine:`공격 속도 +3.5% · 회피 +1.8%p`,stageKey:`ss-beach`,cueKind:`words`,cue:[`바닷바람 도착!`,`휴가는 못 가도 옷은 다녀왔다`],quietMs:1e3,totalMs:2840},ss_moon_rabbit:{id:`ss_moon_rabbit`,name:`초승달 턱시도`,grade:`SS`,equipIdx:7,speech:`달 뜨기 전에 들어가 보겠습니다`,mateSay:`밤늦게까지 애쓰신 거 다 알고 있었어요`,perkName:`초승달 인사`,perkLine:`기술 피해 +7.0% · 멍때림 +1.2%p`,stageKey:`ss-moon`,cueKind:`words`,cue:[`초승달 인사!`,`달이 뜨기 전에 퇴근한다`],quietMs:1e3,totalMs:2840},ss_frost_ac:{id:`ss_frost_ac`,name:`빙하 정장`,grade:`SS`,equipIdx:7,speech:`할 말만 하고 나오겠습니다`,mateSay:`덕분에 오늘 회의실이 한결 시원해졌네요`,perkName:`찬바람 한마디`,perkLine:`치명타 피해 +7.5%p · 관통 +1.8%p`,stageKey:`ss-frost`,cueKind:`words`,cue:[`찬바람 한마디!`,`회의는 짧게, 퇴근은 빠르게`],quietMs:1e3,totalMs:2840},sss_golden_clock:{id:`sss_golden_clock`,name:`흑요석 쓰리피스`,grade:`SSS`,equipIdx:8,speech:`여섯 시입니다. 먼저 들어가 보겠습니다`,mateSay:`오늘 수고하셨어요. 6시 정각, 먼저 가세요`,perkName:`금시계 정각`,perkLine:`최종 피해 +1.8%p · 보스 피해 +3.5%`,stageKey:`sss-clock`,cueKind:`words`,cue:[`땡! 여섯 시 정각`,`금시계 바늘이 6에 닿았다`],quietMs:1e3,totalMs:3100},sss_rocket_chair:{id:`sss_rocket_chair`,name:`백장미 턱시도`,grade:`SSS`,equipIdx:8,speech:`얼룩 한 점 없이, 먼저 가 보겠습니다`,mateSay:`여태 제일 멋지세요. 오늘 저녁은 푹 쉬세요`,perkName:`장미 한 송이`,perkLine:`최종 피해 +1.6%p · 공격 속도 +3.0%`,stageKey:`sss-rocket`,cueKind:`words`,cue:[`장미 한 송이!`,`오늘은 얼룩 없이 퇴근한다`],quietMs:1e3,totalMs:3100},s_wind_corridor:{id:`s_wind_corridor`,name:`칼바람 롱코트`,grade:`S`,equipIdx:6,speech:`복도 좀 지나가겠습니다`,mateSay:`지나가시니까 서류가 먼저 비키던데요`,perkName:`칼바람 걸음`,stageKey:`grade-s`,cueKind:`words`,cue:[`칼바람 걸음!`,`서류가 알아서 길을 비킨다`],quietMs:680,totalMs:2400},s_bear_leave:{id:`s_bear_leave`,name:`아기곰 코트`,grade:`S`,equipIdx:6,speech:`잔소리는 코트가 대신 듣겠습니다`,mateSay:`폭신해 보여서 저까지 마음이 놓여요`,perkName:`폭신한 방패`,stageKey:`grade-s`,cueKind:`words`,cue:[`폭신한 방패!`,`잔소리가 닿기 전에 튕겨 나간다`],quietMs:680,totalMs:2400},s_singer_today:{id:`s_singer_today`,name:`샛별 재킷`,grade:`S`,equipIdx:6,speech:`앙코르는 내일 받겠습니다`,mateSay:`송년회 무대는 이제 걱정 없겠어요`,perkName:`앙코르`,stageKey:`grade-s`,cueKind:`words`,cue:[`앙코르!`,`송년회 무대는 이 재킷으로 끝`],quietMs:680,totalMs:2400},s_autumn_coat:{id:`s_autumn_coat`,name:`단풍 트렌치`,grade:`S`,equipIdx:6,speech:`깃 세웠습니다. 월요일도 괜찮습니다`,mateSay:`월요일인데 영화 주인공 같으세요`,perkName:`깃 세우기`,stageKey:`grade-s`,cueKind:`words`,cue:[`깃 세우기!`,`월요일 아침도 영화 한 장면`],quietMs:680,totalMs:2400},a_coffee_lord:{id:`a_coffee_lord`,name:`새벽 코트`,grade:`A`,equipIdx:5,speech:`얼음 커피는 겨울에도 포기 못 합니다`,mateSay:`손 시리실 텐데, 그래도 잘 어울려요`,perkName:`가지고만 있어도`,stageKey:`grade-a`,cueKind:`none`,quietMs:500,totalMs:1750}};const y={8:{id:`gear-sss`,name:`칼퇴 전설 시계`,grade:`SSS`,equipIdx:8,stageKey:`gear-sss`,cueKind:`vault`,speech:`이건 제가 챙기겠습니다`,mateSay:`드디어 나오네요. 이 자리 주인이 맞으세요`,perkName:`SSS 전설 장비`,perkLine:`공격력·체력 대폭 상승`,quietMs:1e3,totalMs:3100},9:{id:`gear-h`,name:`대청 마루 가보 시계`,grade:`가보`,equipIdx:9,stageKey:`gear-h`,cueKind:`hanok`,speech:`오래 버틴 사람 몫입니다`,mateSay:`오래 묵혀 둔 보람이 있네요. 정말 잘됐어요`,perkName:`가보 등급 장비`,perkLine:`집안 대대로 물려줄 명품`,quietMs:1e3,totalMs:3100},10:{id:`gear-n`,name:`국립 전시 국보 시계`,grade:`국보`,equipIdx:10,stageKey:`gear-n`,cueKind:`museum`,speech:`자리에 딱 맞게 놓겠습니다`,mateSay:`회사에 오래 남을 일이네요. 진심 축하드려요`,perkName:`국보 등급 장비`,perkLine:`전시실 한가운데 모실 명품`,quietMs:1e3,totalMs:3100},11:{id:`gear-w`,name:`세계 유산 시계`,grade:`세계 유산`,equipIdx:11,stageKey:`gear-w`,cueKind:`heritage`,speech:`오늘은 여기까지 하죠`,mateSay:`이런 날을 옆에서 보게 돼서 저도 기쁩니다`,perkName:`세계 유산 장비`,perkLine:`온 인류가 기억할 정점 장비`,quietMs:1e3,totalMs:3100}};const b={C:[`어제 정한 내용과 같습니다`,`비 맞을까 봐 챙겨 두셨네요. 잘 어울려요`],B:[`네, 라고 할 줄 아셨죠`,`오늘 점심은 이 차림으로 같이 가시죠`],A:[`저는 이미 퇴근했습니다`,`오, 오늘은 분위기가 확실히 다르시네요`],S:[`내일 이야기하죠`,`그동안 애쓰신 보람이 여기 다 보이네요`],SS:[`충분히 했습니다`,`진짜 쉬러 가시는 것 같아서 다행이에요`],SSS:[`먼저 들어가 보겠습니다`,`오늘 수고하셨어요. 6시 정각, 먼저 가세요`]};const ne={C:`grade-c`,B:`grade-b`,A:`grade-a`,S:`grade-s`,SS:`ss-beach`,SSS:`sss-clock`};const x={C:3,B:4,A:5,S:6,SS:7,SSS:8,가보:9,국보:10,"세계 유산":11};const C={"gear-sss":8,"gear-h":9,"gear-n":10,"gear-w":11};function w(e,t,n={}){const r=n.kind===`gear`||C[e]!=null||n.tier!=null&&Number(n.tier)>=8;if(r){const t=Math.max(8,Math.min(11,Number(n.tier??C[e]??8)));const r=y[t]||y[8];const i=n.slot??d;return{kind:`gear`,tier:t,slot:i,id:r.id,name:n.name||p(i,t,r.name),grade:r.grade,equipIdx:t,speech:n.speech||r.speech,mateSay:n.mateSay||r.mateSay,perkName:n.perkName||r.perkName,perkLine:n.perkLine||r.perkLine,stageKey:r.stageKey,cueKind:r.cueKind,quietMs:r.quietMs,totalMs:r.totalMs,img:n.img||f(i,t),webp:c(r.stageKey)}}const i=v[e];const a=typeof window!==`undefined`&&window.SKINDATA?.skins?.find(t=>t.id===e);const o=a?.grade||i?.grade||t||(e?.startsWith(`sss_`)?`SSS`:e?.startsWith(`ss_`)?`SS`:e?.startsWith(`s_`)?`S`:e?.startsWith(`a_`)?`A`:e?.startsWith(`b_`)?`B`:e?.startsWith(`c_`)?`C`:`S`);const s=i?.stageKey||(e?.startsWith(`gear-`)?e:ne[o]||`grade-s`);const l=(()=>{try{const t=window.PSKIN;if(!a||!t?.holdText)return null;const n=t.st?.()?.owned?.[e]?.star||1;const r=e=>String(e||``).split(` · `).slice(0,2).join(` · `);return a.perk?{n:a.perk.name,l:r(t.perkText(e,n))}:{n:`가지고만 있어도`,l:r(t.holdText(e,n))}}catch{return null}})();const u=n.perkName||l?.n||a?.perk?.name||i?.perkName||`가지고만 있어도`;const m=n.perkLine||l?.l||i?.perkLine||(a?.perk?.desc?a.perk.desc.split(`,`)[0]:`전투력이 올라요`);const[ee,h]=b[o]||b.S;const g={C:[300,1200,`none`],B:[380,1450,`none`],A:[500,1750,`none`],S:[680,2400,`awards`],SS:[1e3,2840,`parasol`],SSS:[1e3,3100,`clock`]}[o]||[680,2400,`awards`];return{kind:`skin`,id:e||`sss_golden_clock`,name:n.name||a?.name||i?.name||`전설의 한 벌`,grade:o,equipIdx:x[o]??6,joke:a?.joke||``,speech:n.speech||i?.speech||ee,mateSay:n.mateSay||i?.mateSay||h,perkName:u,perkLine:m,stageKey:s,cueKind:i?.cueKind||g[2],quietMs:i?.quietMs??g[0],totalMs:i?.totalMs??g[1],webp:c(s)}}const re=`<svg viewBox="0 0 292 368" aria-hidden="true">
    <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
      <path d="M30 350h38l-4 14H34zM224 350h38l-4 14h-30z" fill="#7c4720"/>
      <rect x="14" y="28" width="264" height="324" rx="14" fill="#bd7d3e"/>
      <path d="M4 12h284l-10 26H14z" fill="#e2b176"/>
      <rect x="30" y="52" width="232" height="288" rx="6" fill="#fff4be"/>
    </g>
  </svg>`;const ie=e=>`<svg viewBox="0 0 116 288" aria-hidden="true">
    <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
      <rect x="3" y="3" width="110" height="282" rx="6" fill="#dca667"/>
      <rect x="18" y="20" width="80" height="108" rx="6" fill="#c78d4c" stroke-width="3.5"/>
      <rect x="18" y="144" width="80" height="122" rx="6" fill="#c78d4c" stroke-width="3.5"/>
      <circle cx="${e?16:100}" cy="138" r="8" fill="#ffd94d" stroke-width="3.8"/>
    </g>
  </svg>`;const ae=`<svg viewBox="0 0 292 368" aria-hidden="true">
    <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
      <rect x="12" y="20" width="268" height="334" rx="22" fill="#203b4f"/>
      <rect x="26" y="42" width="240" height="296" rx="12" fill="#d9f7ff"/>
      <circle cx="34" cy="34" r="5" fill="#74e0c8"/><circle cx="258" cy="34" r="5" fill="#74e0c8"/>
      <circle cx="34" cy="340" r="5" fill="#74e0c8"/><circle cx="258" cy="340" r="5" fill="#74e0c8"/>
    </g>
  </svg>`;const oe=e=>`<svg viewBox="0 0 116 288" aria-hidden="true">
    <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
      <rect x="3" y="3" width="110" height="282" rx="8" fill="#46728c"/>
      <rect x="16" y="18" width="84" height="252" rx="6" fill="#2e5269" stroke-width="3.5"/>
      <circle cx="${e?20:96}" cy="144" r="16" fill="#74e0c8" stroke-width="3.5"/>
      <circle cx="${e?20:96}" cy="144" r="6" fill="#ffd94d" stroke-width="2.5"/>
    </g>
  </svg>`;function se(e){const t={C:[`#2cc0a2`,`#b8f5e8`,`#74e0c8`],B:[`#4392fb`,`#d9eeff`,`#7cb8ff`],A:[`#784ce0`,`#ffd94d`,`#b79af5`],S:[`#ff9d2b`,`#ffd94d`,`#f2574c`],SS:[`#f2574c`,`#ffe252`,`#ff9d2b`],SSS:[`#ff7ec7`,`#ffe252`,`#3fc4ff`],가보:[`#5fe3c8`,`#ffd94d`,`#1c4254`],국보:[`#ffd94d`,`#74e0c8`,`#209e88`],"세계 유산":[`#5cd3ff`,`#ffe252`,`#ff99cc`]}[e]||[`#ff7ec7`,`#ffe252`,`#3fc4ff`];const[n,r,i]=t;return`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polygon points="195,388 18,40 120,0 195,360" fill="${n}" opacity="0.86"/>
      <polygon points="195,388 140,0 250,0 195,360" fill="${r}" opacity="0.9"/>
      <polygon points="195,388 270,0 372,40 195,360" fill="${i}" opacity="0.86"/>
      <polygon points="195,388 0,240 0,430 195,410" fill="${i}" opacity="0.68"/>
      <polygon points="195,388 390,240 390,430 195,410" fill="${n}" opacity="0.68"/>
      <polygon points="195,410 40,844 150,844 195,424" fill="${r}" opacity="0.74"/>
      <polygon points="195,410 240,844 350,844 195,424" fill="${i}" opacity="0.74"/>
      <rect x="181" y="210" width="9" height="330" fill="${n}"/>
      <rect x="190" y="210" width="10" height="330" fill="${r}"/>
      <rect x="200" y="210" width="9" height="330" fill="${i}"/>
    </svg>`}function ce(e){if(e.kind!==`gear`)return at(e);if(e.cueKind===`vault`){return`
        <div class="stg-cue-art">
          <svg viewBox="0 0 260 260" aria-hidden="true">
            <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
              <circle cx="130" cy="130" r="94" fill="#29526b"/>
              <circle cx="130" cy="130" r="72" fill="#467c99"/>
              <circle cx="130" cy="130" r="24" fill="#74e0c8"/>
              <path d="M130 58v144M58 130h144M79 79l102 102M181 79L79 181" stroke="#ffd94d" stroke-width="8" stroke-linecap="round"/>
              <circle cx="130" cy="130" r="14" fill="#ffd94d"/>
            </g>
          </svg>
        </div>
        <b class="stg-cue-bang l-duo" data-t="금고 해제!">금고 해제!</b>
        <span class="l-tape mint stg-cue-sub">한밤 전설 금고가 열렸다</span>`}if(e.cueKind===`hanok`||e.cueKind===`museum`||e.cueKind===`heritage`){const t=e.cueKind===`hanok`?`가보 개봉!`:e.cueKind===`museum`?`국보 공개!`:`세계 유산!`;const n=e.cueKind===`hanok`?`오래된 한옥 대청이 열렸다`:e.cueKind===`museum`?`국립 전시장 진열실 점등`:`세계의 성소가 문을 열었다`;const r=e.cueKind===`hanok`?`#5fe3c8`:e.cueKind===`museum`?`#ffd94d`:`#5cd3ff`;return`
        <div class="stg-cue-art">
          <svg viewBox="0 0 260 260" aria-hidden="true">
            <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
              <polygon points="130,26 220,130 130,234 40,130" fill="${r}"/>
              <polygon points="130,58 188,130 130,202 72,130" fill="#fffdf7"/>
              <path d="M130 78l14 38 38 14-38 14-14 38-14-38-38-14 38-14z" fill="#ffd94d"/>
            </g>
          </svg>
        </div>
        <b class="stg-cue-bang l-duo" data-t="${t}">${t}</b>
        <span class="l-tape orange stg-cue-sub">${n}</span>`}if(e.cueKind===`awards`){return`
        <div class="stg-cue-art">
          <svg viewBox="0 0 260 260" aria-hidden="true">
            <g stroke="${N}" stroke-width="5" stroke-linejoin="round">
              <path d="M78 52h104v44c0 34-22 58-52 64-30-6-52-30-52-64z" fill="#ffd94d"/>
              <path d="M78 66H52c0 28 14 44 30 48M182 66h26c0 28-14 44-30 48" fill="none" stroke="#ff9d2b" stroke-width="10"/>
              <rect x="116" y="158" width="28" height="36" fill="#ff9d2b"/>
              <rect x="82" y="194" width="96" height="24" rx="6" fill="#a8221e"/>
            </g>
          </svg>
        </div>
        <b class="stg-cue-bang l-duo" data-t="시상식 개막!">시상식 개막!</b>
        <span class="l-tape orange stg-cue-sub">황금 무대 조명이 켜졌다</span>`}return``}function le(e){const t=16;let n=``;for(let r=0;r<t;r++){const i=r/t*Math.PI*2;const a=i+Math.PI/t*(r%2?.55:.92);const o=(340+460*Math.cos(i)).toFixed(1);const s=(340+460*Math.sin(i)).toFixed(1);const c=(340+460*Math.cos(a)).toFixed(1);const l=(340+460*Math.sin(a)).toFixed(1);n+=`<path d="M340 340L${o} ${s}L${c} ${l}Z" fill="${e[r%e.length]}"/>`}return`<svg viewBox="0 0 680 680" aria-hidden="true">${n}</svg>`}const ue={"sss-clock":[`sss-clock`],"sss-rocket":[`sss-chair`,`sss-rocket`],"sss-chair":[`sss-chair`,`sss-rocket`],"ss-beach":[`ss_beach_parasol`,`ss-beach`],"ss-moon":[`ss_moon_rabbit`,`ss-moon`],"ss-frost":[`ss_frost_ac`,`ss-frost`],"grade-s":[`s-hall`,`grade-s`],"grade-a":[`grade-a`],"grade-b":[`grade-b`],"grade-c":[`grade-c`],"gear-sss":[`gear-sss`],"gear-h":[`gear-h`],"gear-n":[`gear-n`],"gear-w":[`gear-w`]};const T=new Map;function E(e){if(window.STAGE_SVGS&&window.STAGE_SVGS[e])return Promise.resolve(window.STAGE_SVGS[e]);if(T.has(e))return T.get(e);const t=new Promise(t=>{if(typeof document===`undefined`){t(null);return}const n=document.createElement(`script`);n.src=l(e);n.async=true;n.onload=()=>t(window.STAGE_SVGS?.[e]||null);n.onerror=()=>t(null);document.head.appendChild(n)});T.set(e,t);return t}function de(e){const t=Array.isArray(window.STAGE_SVG_KEYS)?window.STAGE_SVG_KEYS:[];const n=Array.isArray(window.STAGE_ART_FILES)?window.STAGE_ART_FILES:[];const r=ue[e]||[e];for(const e of r){if(window.STAGE_SVGS?.[e]){return{mode:`svg-ready`,base:e,bundle:window.STAGE_SVGS[e]}}if(t.includes(e)){const t=n.includes(`${e}-far`)&&n.includes(`${e}-mid`)&&n.includes(`${e}-near`);return{mode:`svg-lazy`,base:e,fallbackTri:t?{far:c(`${e}-far`),mid:c(`${e}-mid`),near:c(`${e}-near`)}:null}}if(n.includes(`${e}-far`)&&n.includes(`${e}-mid`)&&n.includes(`${e}-near`)){return{mode:`tri`,base:e,far:c(`${e}-far`),mid:c(`${e}-mid`),near:c(`${e}-near`)}}if(n.includes(e)){return{mode:`single`,base:e,single:c(e)}}}return null}function D(e,t,n=false){const r=de(e);if(!r)return{...t,hasTriArt:false,artKey:e,svgPending:``};const i=n?`decoding="async"`:`loading="lazy" decoding="async"`;if(r.mode===`svg-ready`){return{...t,hasTriArt:true,hasLiveSvg:true,artKey:r.base,svgPending:``,back:r.bundle.far,mid:r.bundle.mid,front:r.bundle.near}}if(r.mode===`svg-lazy`){const e=r.fallbackTri;return{...t,hasTriArt:true,hasLiveSvg:false,artKey:r.base,svgPending:r.base,back:e?`<img class="stg-layer-img" src="${e.far}" ${i} alt="">`:t.back,mid:e?`<img class="stg-layer-img" src="${e.mid}" ${i} alt="">`:t.mid,front:e?`<img class="stg-layer-img" src="${e.near}" ${i} alt="">`:t.front}}if(r.mode===`tri`){return{...t,hasTriArt:true,hasLiveSvg:false,artKey:r.base,svgPending:``,back:`<img class="stg-layer-img" src="${r.far}" ${i} alt="">`,mid:`<img class="stg-layer-img" src="${r.mid}" ${i} alt="">`,front:`<img class="stg-layer-img" src="${r.near}" ${i} alt="">`}}const a=`<img class="stg-bg-img" src="${r.single}" ${i} alt="" onload="this.classList.add('is-loaded')" onerror="this.remove()">`;return{...t,hasTriArt:false,artKey:r.base,svgPending:``,back:a+t.back}}function et(e,t){if(!e||!t)return Promise.resolve(false);return E(t).then(t=>{if(!t||!e.isConnected)return false;const n=e.querySelector(`.stg-layer-back`);const r=e.querySelector(`.stg-layer-mid`);const i=e.querySelector(`.stg-layer-front`);if(n)n.innerHTML=t.far;if(r)r.innerHTML=t.mid;if(i)i.innerHTML=t.near;e.classList.add(`has-tri-art`,`has-live-svg`);e.removeAttribute(`data-svg-pending`);return true})}function O(e,t=false){const n=``;const r=n=>D(e,n,t);if(e===`sss-clock`){return r({rays:[`#ff8cd2`,`#ffe252`,`#3fc4ff`],podium:{top:`#ffe794`,side:`#f68411`,rim:`#ff7ec7`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 층진 6시 노을·프리즘 하늘 (매끈 그라데이션 0!) -->
          <rect width="390" height="170" fill="#1e3c6b"/>
          <rect y="170" width="390" height="140" fill="#c94b7d"/>
          <rect y="310" width="390" height="140" fill="#f7894a"/>
          <rect y="450" width="390" height="170" fill="#ffd26a"/>
          <rect y="620" width="390" height="224" fill="#2c3e52"/>
          <!-- 거대 6시 해와 시계탑 실루엣 -->
          <circle cx="195" cy="340" r="126" fill="#fff3bd" stroke="${N}" stroke-width="3.5"/>
          <circle cx="195" cy="340" r="96" fill="#ffd94d"/>
          <!-- 시계탑 톱니 고리 -->
          <circle cx="195" cy="340" r="146" fill="none" stroke="#ff7ec7" stroke-width="6" stroke-dasharray="14 10"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 천천히 흔들리는 거대 황금 시계추 -->
          <g class="stg-pendulum">
            <line x1="195" y1="156" x2="195" y2="520" stroke="${N}" stroke-width="10"/>
            <line x1="195" y1="156" x2="195" y2="520" stroke="#ffd94d" stroke-width="5"/>
            <circle cx="195" cy="524" r="24" fill="#ffd94d" stroke="${N}" stroke-width="4"/>
            <circle cx="195" cy="524" r="12" fill="#fff4d8"/>
          </g>
          <!-- 좌우 황금 시계탑 기둥 아치 -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="-10" y="76" width="66" height="540" fill="#9c4520"/>
            <rect x="6" y="76" width="22" height="540" fill="#d9752b" stroke="none"/>
            <rect x="334" y="76" width="66" height="540" fill="#9c4520"/>
            <rect x="362" y="76" width="22" height="540" fill="#d9752b" stroke="none"/>
            <!-- 상단 아치 -->
            <path d="M-10 76H400V128Q195 70 -10 128z" fill="#243a54"/>
          </g>
          <!-- 양옆 흔들리는 퇴근 축하 깃발 -->
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M36 124h42v138l-21-22-21 22z" fill="#ff7ec7"/>
            <path d="M48 142h18v72l-9-10-9 10z" fill="#ffd94d" stroke="none"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M312 124h42v138l-21-22-21 22z" fill="#3fc4ff"/>
            <path d="M324 142h18v72l-9-10-9 10z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 꽃길 레드카펫 & 황금 계단 바닥 (화면 하단까지 꽉 채움) -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 562H400V854H-10z" fill="#2c3f54"/>
            <path d="M-10 618H400M-10 682H400M-10 752H400" stroke="#1d2733" stroke-width="3.5"/>
            <path d="M24 562L76 508H314L366 562z" fill="#ffd94d"/>
            <path d="M88 562L126 512H264L302 562z" fill="#f2574c"/>
            <path d="M62 854L96 562H294L328 854z" fill="#c92e28"/>
            <path d="M80 854L108 562H122L98 854zM310 854L282 562H268L292 854z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-work/3`],[`c-r1`,`npc-clan/2`],[`c-l2`,`npc-book/3`],[`c-r2`,`npc-shop/3`]],particleKind:`petal`})}if(e===`sss-rocket`){return r({rays:[`#3fc4ff`,`#ffe252`,`#ff7ec7`],podium:{top:`#dff5ff`,side:`#3fc4ff`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 층진 성층권 하늘 -->
          <rect width="390" height="150" fill="#0f2547"/>
          <rect y="150" width="390" height="150" fill="#1c4c87"/>
          <rect y="300" width="390" height="150" fill="#3c8ad1"/>
          <rect y="450" width="390" height="150" fill="#8fd6f7"/>
          <rect y="600" width="390" height="244" fill="#1a2f47"/>
          <!-- 우주 별 반짝 (하드 다이아몬드) -->
          <g fill="#fff4be">
            <path d="M74 110l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>
            <path d="M316 128l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/>
            <path d="M126 196l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
            <path d="M270 184l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
          </g>
          <!-- 궤도 이중 링 -->
          <ellipse cx="195" cy="316" rx="188" ry="48" transform="rotate(-14 195 316)" fill="none" stroke="#ffd94d" stroke-width="6"/>
          <ellipse cx="195" cy="316" rx="188" ry="48" transform="rotate(14 195 316)" fill="none" stroke="#ff7ec7" stroke-width="5"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌우 로켓 발사대 철골 탑 -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="6" y="120" width="46" height="440" fill="#365470"/>
            <path d="M6 160l46 40M52 160l-46 40M6 240l46 40M52 240l-46 40M6 320l46 40M52 320l-46 40" stroke="#7eb4d9" stroke-width="4"/>
            <rect x="338" y="120" width="46" height="440" fill="#365470"/>
            <path d="M338 160l46 40M384 160l-46 40M338 240l46 40M384 240l-46 40M338 320l46 40M384 320l-46 40" stroke="#7eb4d9" stroke-width="4"/>
          </g>
          <!-- 발사대 깃발 -->
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M52 146l56 14-56 26z" fill="#ff9d2b"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M338 146l-56 14 56 26z" fill="#ffd94d"/>
          </g>
          <!-- 떠다니는 구름 바다 -->
          <g class="stg-cloud-drift-l" fill="#ffffff" stroke="${N}" stroke-width="3.5">
            <path d="M-30 510a44 44 0 0 1 78-24 54 54 0 0 1 92 4v86H-30z"/>
          </g>
          <g class="stg-cloud-drift-r" fill="#ffffff" stroke="${N}" stroke-width="3.5">
            <path d="M242 504a46 46 0 0 1 82-20 48 48 0 0 1 92 20v86H242z"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 발사대 갑판 & 부스터 철판 바닥 (화면 하단까지 꽉 채움) -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 562H400V854H-10z" fill="#20364f"/>
            <path d="M18 562L66 512H324L372 562z" fill="#8fd6f7"/>
            <path d="M84 562L116 522H274L306 562z" fill="#ffd94d"/>
            <rect x="0" y="556" width="390" height="16" fill="#ff9d2b"/>
            <path d="M36 556l14 16M96 556l14 16M156 556l14 16M216 556l14 16M276 556l14 16M336 556l14 16" stroke="${N}" stroke-width="5"/>
            <path d="M70 854L126 572H264L320 854z" fill="#2d4c6b"/>
            <path d="M195 572V854" stroke="#ffd94d" stroke-width="5" stroke-dasharray="18 14"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-clan/2`],[`c-r1`,`npc-work/3`],[`c-l2`,`npc-shop/3`],[`c-r2`,`npc-book/3`]],particleKind:`rocket`})}if(e===`ss-beach`){return r({rays:[`#ff9d2b`,`#ffd94d`,`#74e0c8`],podium:{top:`#ffe794`,side:`#f2574c`,rim:`#74e0c8`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 층진 열대 하늘 & 에메랄드 바다 -->
          <rect width="390" height="170" fill="#2a9bd4"/>
          <rect y="170" width="390" height="160" fill="#70cdf2"/>
          <rect y="330" width="390" height="100" fill="#c7f2ff"/>
          <!-- 뜨거운 해 & 뭉게구름 -->
          <circle cx="308" cy="186" r="52" fill="#fff4be" stroke="${N}" stroke-width="3.5"/>
          <circle cx="308" cy="186" r="36" fill="#ffd94d"/>
          <path d="M22 214h104a18 18 0 0 0-4-34 26 26 0 0 0-50-8 20 20 0 0 0-50 18z" fill="#ffffff" stroke="${N}" stroke-width="3"/>
          <!-- 에메랄드 바다 층 -->
          <rect y="410" width="390" height="150" fill="#18a6a8" stroke="${N}" stroke-width="3.5"/>
          <rect y="454" width="390" height="36" fill="#46cfc4"/>
          <rect y="600" width="390" height="244" fill="#d99f5e"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 흔들리는 파도 -->
          <g class="stg-wave-bob" stroke="${N}" stroke-width="3.5" stroke-linecap="round" fill="none">
            <path d="M-10 492q32-16 64 0t64 0 64 0 64 0 64 0 64 0 64 0" stroke="#ffffff" stroke-width="8"/>
            <path d="M-10 492q32-16 64 0t64 0 64 0 64 0 64 0 64 0 64 0" stroke="${N}" stroke-width="3"/>
          </g>
          <!-- 양옆 야자수 잎 -->
          <g class="stg-palm-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M-8 310Q52 246 112 270Q56 286 -8 336z" fill="#2cc0a2"/>
            <path d="M-8 340Q60 300 104 344Q48 344 -8 368z" fill="#1b947c"/>
            <path d="M-12 310Q18 420 22 548H-12z" fill="#a66838"/>
          </g>
          <g class="stg-palm-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M398 310Q338 246 278 270Q334 286 398 336z" fill="#2cc0a2"/>
            <path d="M398 340Q330 300 286 344Q342 344 398 368z" fill="#1b947c"/>
            <path d="M402 310Q372 420 368 548H402z" fill="#a66838"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 모래사장 & 리조트 원목 데크 판자 (화면 하단까지 꽉 채움) -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 518H400V854H-10z" fill="#f7d694"/>
            <path d="M18 564L56 518H334L372 564z" fill="#d99452"/>
            <path d="M-10 564H400V854H-10z" fill="#b8743a"/>
            <path d="M-10 622H400M-10 688H400M-10 760H400" stroke="#7d4a22" stroke-width="3.5"/>
            <path d="M98 564L62 854M195 564V854M292 564L328 854" stroke="#7d4a22" stroke-width="3"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-shop/3`],[`c-r1`,`npc-work/3`]],particleKind:`beach`})}if(e===`ss-moon`){return r({rays:[`#ffd94d`,`#98c8ff`],podium:{top:`#fff4d8`,side:`#f2574c`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="200" fill="#101833"/>
          <rect y="200" width="390" height="220" fill="#1d2d5c"/>
          <rect y="420" width="390" height="160" fill="#314982"/>
          <rect y="580" width="390" height="264" fill="#d8e0eb"/>
          <!-- 창백한 지구 -->
          <circle cx="298" cy="182" r="56" fill="#70cdf2" stroke="${N}" stroke-width="3.5"/>
          <path d="M268 158q20-12 36 8t26 14q-8 26-34 26t-34-16z" fill="#74e0c8" stroke="${N}" stroke-width="2.5"/>
          <!-- 종이별 -->
          <g fill="#ffd94d">
            <path d="M56 140l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>
            <path d="M138 198l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
            <path d="M342 266l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌측 나무 절구 & 떡방망이 -->
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M12 426h78l-10 92H22z" fill="#bd7d3e"/>
            <ellipse cx="51" cy="426" rx="39" ry="11" fill="#e2b176"/>
            <rect x="44" y="344" width="14" height="82" rx="4" transform="rotate(-14 51 385)" fill="#f2cf96"/>
            <!-- 우측 달 기지 돔 & 안테나 -->
            <path d="M298 518a52 52 0 0 1 104 0z" fill="#fffdf7"/>
            <rect x="334" y="486" width="24" height="32" rx="4" fill="#ff9d2b"/>
            <line x1="350" y1="414" x2="350" y2="466" stroke-width="4"/>
            <circle cx="350" cy="410" r="8" fill="#ffd94d"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 532H400V854H-10z" fill="#e8eef5"/>
            <ellipse cx="72" cy="610" rx="44" ry="16" fill="#c7d3e3"/>
            <ellipse cx="322" cy="642" rx="52" ry="18" fill="#c7d3e3"/>
            <ellipse cx="188" cy="730" rx="70" ry="22" fill="#c7d3e3"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-shop/3`],[`c-r1`,`npc-work/3`]],particleKind:`rocket`})}if(e===`ss-frost`){return r({rays:[`#74e0c8`,`#ffffff`,`#3fc4ff`],podium:{top:`#e6f8ff`,side:`#3fc4ff`,rim:`#ffffff`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="190" fill="#174673"/>
          <rect y="190" width="390" height="200" fill="#3a89c7"/>
          <rect y="390" width="390" height="170" fill="#a8e4fc"/>
          <rect y="560" width="390" height="284" fill="#d9f4ff"/>
          <!-- 천장 고드름 -->
          <g fill="#e6f8ff" stroke="${N}" stroke-width="3" stroke-linejoin="round">
            <polygon points="30,90 54,90 42,154"/>
            <polygon points="84,90 104,90 94,136"/>
            <polygon points="286,90 306,90 296,136"/>
            <polygon points="336,90 360,90 348,154"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌우 대형 스탠드 에어컨 타워 -->
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <rect x="-4" y="216" width="76" height="328" rx="10" fill="#f2fbff"/>
            <rect x="8" y="242" width="52" height="74" rx="6" fill="#204263"/>
            <line x1="16" y1="264" x2="52" y2="264" stroke="#74e0c8" stroke-width="4"/>
            <line x1="16" y1="284" x2="52" y2="284" stroke="#74e0c8" stroke-width="4"/>
            <rect x="318" y="216" width="76" height="328" rx="10" fill="#f2fbff"/>
            <rect x="330" y="242" width="52" height="74" rx="6" fill="#204263"/>
            <line x1="338" y1="264" x2="374" y2="264" stroke="#74e0c8" stroke-width="4"/>
            <line x1="338" y1="284" x2="374" y2="284" stroke="#74e0c8" stroke-width="4"/>
          </g>
          <!-- 냉기 바람 리본 -->
          <g class="stg-wave-bob" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round">
            <path d="M68 272q40-18 76 0M246 272q40-18 76 0"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M-10 540H400V854H-10z" fill="#c7eefc"/>
            <path d="M-10 606H400M-10 680H400M-10 760H400" stroke="#7dc3e6" stroke-width="3"/>
            <path d="M98 540L58 854M195 540V854M292 540L332 854" stroke="#7dc3e6" stroke-width="3"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-work/3`],[`c-r1`,`npc-shop/3`]],particleKind:`beach`})}if(e===`grade-s`){return r({rays:[`#ffd94d`,`#ff9d2b`],podium:{top:`#ffd94d`,side:`#c92e28`,rim:`#fff4d8`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="170" fill="#3a160c"/>
          <rect y="170" width="390" height="230" fill="#9c4208"/>
          <rect y="400" width="390" height="170" fill="#ffbd4a"/>
          <rect y="570" width="390" height="274" fill="#8c1b18"/>
          <!-- 시상식 무대 아치 벽 -->
          <rect x="66" y="128" width="258" height="404" rx="16" fill="#fff4d8" stroke="${N}" stroke-width="4"/>
          <rect x="82" y="144" width="226" height="372" rx="10" fill="#ffe5a3" stroke="#d98b1e" stroke-width="3"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌우 붉은 벨벳 커튼 & 황금 끈 -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-8 60H86Q56 260 28 548H-8z" fill="#c92e28"/>
            <path d="M-8 60H44Q30 250 10 548H-8z" fill="#8f1814" stroke="none"/>
            <path d="M398 60H304Q334 260 362 548H398z" fill="#c92e28"/>
            <path d="M398 60H346Q360 250 380 548H398z" fill="#8f1814" stroke="none"/>
            <path d="M-6 334q44 12 72-10M396 334q-44 12-72-10" fill="none" stroke="#ffd94d" stroke-width="9"/>
            <!-- 양옆 작은 트로피 받침 -->
            <path d="M22 454h38l-6 26H28z" fill="#ffd94d"/>
            <rect x="18" y="480" width="46" height="64" fill="#fff4d8"/>
            <path d="M330 454h38l-6 26h-26z" fill="#ffd94d"/>
            <rect x="326" y="480" width="46" height="64" fill="#fff4d8"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 544H400V854H-10z" fill="#6b1512"/>
            <path d="M72 854L108 544H282L318 854z" fill="#d42c26"/>
            <path d="M90 854L122 544H136L106 854zM300 854L268 544H254L284 854z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-shop/3`],[`c-r1`,`npc-work/3`]],particleKind:`petal`})}if(e===`grade-a`){return r({rays:[`#b79af5`,`#ffd94d`],podium:{top:`#dfd0ff`,side:`#663ecb`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="200" fill="#2a1466"/>
          <rect y="200" width="390" height="220" fill="#4b29a6"/>
          <rect y="420" width="390" height="150" fill="#7c56de"/>
          <rect y="570" width="390" height="274" fill="#351d75"/>
          <!-- 다이아 격자 벽 무늬 -->
          <g fill="#5c38bd" opacity="0.55">
            <polygon points="75,180 115,220 75,260 35,220"/>
            <polygon points="315,180 355,220 315,260 275,220"/>
            <polygon points="75,300 115,340 75,380 35,340"/>
            <polygon points="315,300 355,340 315,380 275,340"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M26 116h44v146l-22-22-22 22z" fill="#784ce0"/>
            <path d="M38 134h20v82l-10-10-10 10z" fill="#ffd94d" stroke="none"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M320 116h44v146l-22-22-22 22z" fill="#784ce0"/>
            <path d="M332 134h20v82l-10-10-10 10z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-10 554H400V854H-10z" fill="#3c2282" stroke="${N}" stroke-width="4"/>
          <path d="M-10 554H400" stroke="#ffd94d" stroke-width="6"/>
        </svg>`,crowd:[[`c-r1`,`npc-work/3`]],particleKind:`rocket`})}if(e===`grade-b`){return r({rays:[`#98c8ff`,`#ffffff`],podium:{top:`#e0f0ff`,side:`#3072d6`,rim:`#ffffff`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="220" fill="#2357a8"/>
          <rect y="220" width="390" height="200" fill="#4f94e8"/>
          <rect y="420" width="390" height="144" fill="#c7e2ff"/>
          <rect y="564" width="390" height="280" fill="#2a518f"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M-6 126Q195 174 396 126" fill="none" stroke-width="4"/>
            <polygon points="30,136 62,142 42,174" fill="#ffd94d"/>
            <polygon points="84,145 116,149 96,180" fill="#74e0c8"/>
            <polygon points="274,149 306,145 294,180" fill="#74e0c8"/>
            <polygon points="328,142 360,136 348,174" fill="#ffd94d"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-10 562H400V854H-10z" fill="#3263ad" stroke="${N}" stroke-width="4"/>
          <rect x="-10" y="562" width="410" height="14" fill="#8ac2ff" stroke="${N}" stroke-width="3.5"/>
        </svg>`,crowd:[],particleKind:`beach`})}if(e===`grade-c`){return r({rays:[`#9ef0e6`,`#ffffff`],podium:{top:`#e6fffb`,side:`#1aa3a5`,rim:`#ffffff`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="566" fill="#17787a"/>
          <!-- 안쪽 밝은 소품 벽 틀(좁고 아담한 스케일) -->
          <rect x="44" y="138" width="302" height="414" rx="22" fill="#d9faf5" stroke="${N}" stroke-width="4"/>
          <rect x="60" y="154" width="270" height="382" rx="14" fill="#b4efe8"/>
          <rect y="566" width="390" height="278" fill="#125b5e"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="3" stroke-linejoin="round" opacity="0.85">
            <rect x="64" y="178" width="44" height="58" rx="6" fill="#ffffff"/>
            <line x1="86" y1="178" x2="86" y2="236"/>
            <line x1="64" y1="207" x2="108" y2="207"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-10 564H400V854H-10z" fill="#186c70" stroke="${N}" stroke-width="4"/>
        </svg>`,crowd:[],particleKind:`beach`})}if(e===`gear-h`){return r({rays:[`#5fe3c8`,`#ffd94d`],podium:{top:`#5fe3c8`,side:`#15192b`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="150" fill="#2e1e14"/>
          <rect y="150" width="390" height="412" fill="#f7edd4"/>
          <!-- 창호지 문살 격자 -->
          <g stroke="#7a5230" stroke-width="3.5" opacity="0.6">
            <path d="M60 150V562M128 150V562M195 150V562M262 150V562M330 150V562"/>
            <path d="M0 230H390M0 314H390M0 398H390M0 482H390"/>
          </g>
          <rect y="562" width="390" height="282" fill="#8c5b32"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌우 흑칠 자개장 & 황금 경첩 -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="-8" y="210" width="76" height="340" fill="#17223b"/>
            <rect x="322" y="210" width="76" height="340" fill="#17223b"/>
            <rect x="44" y="274" width="18" height="30" fill="#ffd94d" stroke-width="2.5"/>
            <rect x="328" y="274" width="18" height="30" fill="#ffd94d" stroke-width="2.5"/>
            <circle cx="28" cy="360" r="14" fill="#5fe3c8" stroke-width="2.5"/>
            <circle cx="362" cy="360" r="14" fill="#5fe3c8" stroke-width="2.5"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 554H400V854H-10z" fill="#9c6638"/>
            <path d="M88 854L122 554H268L302 854z" fill="#b32422"/>
            <path d="M104 854L134 554H144L116 854zM286 854L256 554H246L274 854z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-book/3`],[`c-r1`,`npc-work/3`]],particleKind:`petal`})}if(e===`gear-n`){return r({rays:[`#f4df5a`,`#74e0c8`],podium:{top:`#fff4be`,side:`#b57a00`,rim:`#f4df5a`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="160" fill="#103d37"/>
          <rect y="160" width="390" height="404" fill="#21786b"/>
          <path d="M58 564V212a137 137 0 0 1 274 0v352z" fill="#dff5ef" stroke="#ffd94d" stroke-width="6"/>
          <path d="M98 180L158 520M136 164L176 400" stroke="#ffffff" stroke-width="10" opacity="0.45"/>
          <rect y="564" width="390" height="280" fill="#184f47"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 청자빛 박물관 기둥 + 벨벳 차단 줄 -->
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="0" y="130" width="46" height="426" fill="#23ae93"/>
            <rect x="344" y="130" width="46" height="426" fill="#23ae93"/>
            <rect x="-4" y="114" width="56" height="24" fill="#ffd94d"/>
            <rect x="338" y="114" width="56" height="24" fill="#ffd94d"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 556H400V854H-10z" fill="#1b4d46"/>
            <path d="M22 574Q195 628 368 574" fill="none" stroke="#c92e28" stroke-width="10" stroke-linecap="round"/>
            <circle cx="22" cy="570" r="10" fill="#ffd94d"/>
            <circle cx="368" cy="570" r="10" fill="#ffd94d"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-book/3`],[`c-r1`,`npc-clan/2`]],particleKind:`petal`})}if(e===`gear-w`){return r({rays:[`#5cd3ff`,`#ffe252`,`#ff99cc`],podium:{top:`#ffffff`,side:`#5cd3ff`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="170" fill="#132c54"/>
          <rect y="170" width="390" height="170" fill="#2b6cb3"/>
          <rect y="340" width="390" height="220" fill="#b8ebff"/>
          <ellipse cx="195" cy="272" rx="186" ry="44" transform="rotate(-14 195 272)" fill="none" stroke="#ffe252" stroke-width="6"/>
          <ellipse cx="195" cy="272" rx="186" ry="44" transform="rotate(14 195 272)" fill="none" stroke="#ff99cc" stroke-width="5"/>
          <rect y="560" width="390" height="284" fill="#d9e7f2"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <!-- 좌우 고대 대리석 기둥·피라미드·석탑 실루엣 -->
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <rect x="6" y="210" width="44" height="340" fill="#fffdf7"/>
            <rect x="0" y="192" width="56" height="22" fill="#ffd94d"/>
            <polygon points="56,548 118,452 178,548" fill="#f5d58c"/>
            <rect x="340" y="210" width="44" height="340" fill="#fffdf7"/>
            <rect x="334" y="192" width="56" height="22" fill="#ffd94d"/>
            <path d="M254 548h76l-10-28h-56zM264 520h56l-8-26h-40zM274 494h36l-18-32z" fill="#cfe4f2"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 554H400V854H-10z" fill="#e6eff7"/>
            <circle cx="195" cy="690" r="96" fill="none" stroke="#ffd94d" stroke-width="6"/>
            <path d="M195 586V794M92 690H298" stroke="#5cd3ff" stroke-width="4"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-book/3`],[`c-r1`,`npc-shop/3`]],particleKind:`rocket`})}return r({rays:[`#5cd3ff`,`#ffe252`,`#ff8cd2`],podium:{top:`#d9f7ff`,side:`#235e78`,rim:`#74e0c8`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="390" height="220" fill="#0d2638"/>
        <rect y="220" width="390" height="340" fill="#184661"/>
        <rect y="560" width="390" height="284" fill="#10293b"/>
      </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-10 562H400V850H-10z" fill="#16354a" stroke="${N}" stroke-width="4"/>
      </svg>`,crowd:[[`c-l1`,`npc-shop/3`],[`c-r1`,`npc-work/3`]],particleKind:`rocket`})}function tt(e){return`<svg viewBox="0 0 264 76" aria-hidden="true">
      <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
        <path d="M14 28v24c0 12 54 20 118 20s118-8 118-20V28z" fill="${e.side}"/>
        <ellipse cx="132" cy="28" rx="118" ry="21" fill="${e.top}"/>
        <ellipse cx="132" cy="26" rx="84" ry="12" fill="#ffffff" stroke="${e.rim}" stroke-width="3"/>
      </g>
    </svg>`}function nt(e,t=12){const n=[{l:6,t:10,w:22,r1:-18,r2:14,dx:10,dy:18,d:.02},{l:86,t:12,w:22,r1:20,r2:-12,dx:-10,dy:16,d:.08},{l:12,t:28,w:18,r1:24,r2:-16,dx:12,dy:20,d:.14},{l:82,t:26,w:20,r1:-22,r2:18,dx:-12,dy:18,d:.18},{l:5,t:48,w:24,r1:-14,r2:24,dx:8,dy:14,d:.05},{l:88,t:46,w:24,r1:16,r2:-22,dx:-8,dy:16,d:.11},{l:16,t:62,w:18,r1:30,r2:-10,dx:10,dy:12,d:.2},{l:78,t:60,w:18,r1:-28,r2:12,dx:-10,dy:14,d:.24},{l:8,t:78,w:20,r1:-10,r2:20,dx:8,dy:10,d:.16},{l:84,t:76,w:20,r1:14,r2:-18,dx:-8,dy:12,d:.22},{l:22,t:14,w:16,r1:12,r2:-20,dx:8,dy:14,d:.09},{l:72,t:16,w:16,r1:-16,r2:18,dx:-8,dy:14,d:.13},{l:4,t:34,w:16,r1:-24,r2:16,dx:10,dy:16,d:.26},{l:90,t:34,w:16,r1:24,r2:-16,dx:-10,dy:16,d:.28},{l:24,t:44,w:15,r1:18,r2:-14,dx:6,dy:14,d:.15},{l:72,t:46,w:15,r1:-18,r2:14,dx:-6,dy:14,d:.19}];const r=n.slice(0,Math.max(0,Math.min(n.length,t)));const i=t=>{if(e===`petal`){if(t%4===0){return`<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2" fill="#ffffff" stroke="${N}" stroke-width="2.4"/><line x1="8" y1="8" x2="16" y2="8" stroke="#ff7ec7" stroke-width="2"/><line x1="8" y1="13" x2="14" y2="13" stroke="#ff9d2b" stroke-width="2"/></svg>`}const e=[`#ff9cd4`,`#ffd94d`,`#ffb8e2`][t%3];return`<svg viewBox="0 0 24 24"><path d="M12 2C18 6 20 14 12 22C4 14 6 6 12 2z" fill="${e}" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/></svg>`}if(e===`rocket`){if(t%3===0){return`<svg viewBox="0 0 24 24"><path d="M2 12L22 3L16 21L11 14z" fill="#ffffff" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/></svg>`}const e=[`#ffd94d`,`#3fc4ff`,`#ff7ec7`][t%3];return`<svg viewBox="0 0 24 24"><path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${e}" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/></svg>`}if(t%3===0){return`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#ffd94d" stroke="${N}" stroke-width="2.4"/><path d="M7 7l10 10" stroke="#f2574c" stroke-width="3"/></svg>`}const n=[`#74e0c8`,`#ffffff`,`#ff9184`][t%3];return`<svg viewBox="0 0 24 24"><path d="M12 3C16 9 19 13 19 16a7 7 0 0 1-14 0c0-3 3-7 7-13z" fill="${n}" stroke="${N}" stroke-width="2.2"/></svg>`};return r.map((e,t)=>`<i class="stg-pt" style="left:${e.l}%;top:${e.t}%;width:${e.w}px;height:${e.w}px;--r1:${e.r1}deg;--r2:${e.r2}deg;--dx:${e.dx}px;--dy:${e.dy}px;--bx:${e.l<50?60:-60}px;--by:48px;--d:${e.d}s;--dur:${(3.4+t%4*.5).toFixed(1)}s">${i(t)}</i>`).join(``)}function k(e){const t=[`C`,`B`,`A`,`S`,`SS`,`SSS`].includes(e);const n=t?w(``,e):w(e);const r=O(n.stageKey);if(r.svgPending){E(r.svgPending).then(e=>{if(!e||typeof document===`undefined`)return;document.querySelectorAll(`.stg-bg-embed[data-svg-pending="${r.svgPending}"]`).forEach(e=>{et(e,r.svgPending)})})}return`<div class="stg-bg-embed${r.hasTriArt?` has-tri-art`:``}${r.hasLiveSvg?` has-live-svg`:``}" data-stage-key="${m(n.stageKey)}" data-stage="${m(r.artKey||n.stageKey)}"${r.svgPending?` data-svg-pending="${m(r.svgPending)}"`:``} aria-hidden="true">
      <div class="stg-layer stg-layer-back">${r.back}</div>
      <div class="stg-rays-wrap">${le(r.rays)}</div>
      <div class="stg-layer stg-layer-mid">${r.mid}</div>
      <div class="stg-layer stg-layer-front">${r.front}</div>
    </div>`}function A(e){const t={8:`gear-sss`,9:`gear-h`,10:`gear-n`,11:`gear-w`}[e];if(!t)return``;return k(t)}const rt=e=>({SSS:`sss`,SS:`ss`,S:`s`})[e]||`a`;const it=e=>({...O(e.stageKey),hasTriArt:false,hasLiveSvg:false,svgPending:null,artKey:`skn22`,mid:``,front:``,back:`<span class="skn-sc" data-g="${m(e.grade)}"><i class="fx22-stage" data-fx="${rt(e.grade)}"></i>${[`S`,`SS`,`SSS`].includes(e.grade)?`<i class="fx22-rays"></i><b class="skn-gl"><i class="fx22-glints"></i></b>`:``}</span>`});const at=e=>{const t=v[e.id]?.cue;return t?`<b class="stg-cue-bang l-duo" data-t="${m(t[0])}">${m(t[0])}</b><span class="l-tape orange stg-cue-sub">${m(t[1])}</span>`:``};let j=null;function M(e={}){if(j)j.close(`replace`);const t=w(e.id||(e.kind===`gear`?`gear-sss`:`sss_golden_clock`),e.grade,e);const n=t.kind===`gear`;const r=t.grade===`SSS`||t.equipIdx>=8;const c=t.grade===`SS`;const l=t.kind===`gear`?O(t.stageKey,true):it(t);const u=e.mount||document.body;const d=Boolean(e.mount&&e.mount!==document.body);const f=Boolean(e.reduced)||te();const p=Boolean(e.still);const v=e.phase?Math.max(1,Math.min(6,Number(e.phase))):null;const y=e.power!==false;const b=Number(e.powerFrom??124e3);const ne={3:1500,4:3200,5:6500,6:11200,7:15200,8:24500,9:36e3,10:52e3,11:78e3}[t.equipIdx]||15e3;const x=Number(e.powerTo??b+ne);const C=Math.max(0,x-b);const ue=typeof document!==`undefined`&&document.body.offsetHeight>0&&document.body.offsetHeight<=720;const T=window.GR?.badge?window.GR.badge(t.equipIdx,{size:`sm`}):`<span class="l-tape orange">${m(t.grade)}</span>`;const E=n?t.equipIdx===9?`mint`:t.equipIdx===10?`orange`:`orange`:r||t.grade===`S`?`orange`:c?`coral`:`mint`;const de={3:4,4:6,5:8,6:10,7:12,8:12,9:12,10:14,11:16}[t.equipIdx]??10;const D=document.createElement(`div`);D.className=`stg-ov pr`+(d?` is-inline`:``)+(f||p?` is-reduced`:``)+(ue?` stg-sm`:``);D.setAttribute(`role`,`dialog`);D.setAttribute(`aria-modal`,`true`);D.setAttribute(`aria-label`,`${t.grade} ${t.name} 등장 무대`);const k=e.heroSrc||e.img||(n?t.img:i(t.id));const A=n?s(`gear-watch-hi/3.png`):a(t.id);const rt=l.hasTriArt?l.crowd.slice(0,2):l.crowd;const at=n?ae:re;const M=n?oe(false):ie(false);const N=n?oe(true):ie(true);const ot=e.ctaWear||(n?`장착하기`:`바로 입기`);const F=e.ctaSub===``?``:e.ctaSub||(n?`보관함`:`한 번 더`);D.innerHTML=WORD2(`
      <div class="stg-frame${t.kind===`gear`?``:` skn22s`}${l.hasTriArt?` has-tri-art`:``}${l.hasLiveSvg?` has-live-svg`:``}" data-p="1" data-kind="${m(t.kind)}" data-grade="${m(t.grade)}" data-skin="${m(t.id)}" data-stage="${m(l.artKey||t.stageKey)}"${l.svgPending?` data-svg-pending="${m(l.svgPending)}"`:``}>
        <!-- 3겹 패럴랙스 전용 무대 (3~6박자) -->
        <div class="stg-world" aria-hidden="true">
          <div class="stg-layer stg-layer-back">${l.back}</div>
          <div class="stg-rays-wrap">${le(l.rays)}</div>
          <div class="stg-layer stg-layer-mid">${l.mid}</div>
          <div class="stg-layer stg-layer-front">${l.front}</div>
        </div>

        <!-- 1~3박자: 옷장/금고 문 + 문틈 빛 (1박자 1초는 말 없이 조용하게 비워 둔다) -->
        <div class="stg-intro" aria-hidden="true">
          <div class="stg-leak">${se(t.grade)}</div>
          <div class="stg-closet">
            <div class="stg-closet-body">${at}</div>
            <div class="stg-door stg-door-l">${M}</div>
            <div class="stg-door stg-door-r">${N}</div>
          </div>
        </div>

        <!-- 2박자 핵심 연출 장치 (C/B/A는 담백하게 생략) -->
        <div class="stg-cue">${ce(t)}</div>

        <!-- 4~6박자: 단상 + 주인공(또는 24px 띄운 장비) 착지 + 양옆 동료 환호 -->
        <div class="stg-cast">
          <div class="stg-podium">${tt(l.podium)}</div>
          ${n?`<div class="stg-gear-shadow" aria-hidden="true"></div>`:``}
          <div class="stg-impact-ring" aria-hidden="true"></div>
          <div class="stg-hero-wrap">
            ${n?`<div class="stg-gear-showcase"><img class="stg-hero-img" src="${m(k)}" alt="${m(t.name)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${m(A)}';}"></div>`:`<img class="stg-hero-img" src="${m(k)}" alt="${m(t.name)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${m(A)}';}">`}
          </div>
          ${rt.map(([e,t])=>`<img class="stg-crowd ${e}" src="${m(o(t))}" alt="">`).join(``)}
        </div>

        <!-- 4박자 착지 '쿵!' 효과음 (.stg-frame 직속 z-index 108 — 조각 가림 0!) -->
        <span class="stg-land-bang" aria-hidden="true">쿵!</span>

        <!-- 등급별 조각 (C 4 ~ SSS/유산 16 <= 40, 글자 영역 바깥 전용 레이어) -->
        <div class="stg-particles" aria-hidden="true">${nt(l.particleKind,de)}</div>

        <!-- 5~6박자 상단 이름표 + HEART.md 주인공 한마디 (z-index: 110) -->
        <header class="stg-top-ui">
          <div class="stg-plate-row">
            <h1 class="l-plate ${E} stg-title-plate">
              <b class="stg-title-txt l-duo" data-t="${m(t.grade)} 등장!">${m(t.grade)} 등장!</b>
            </h1>
          </div>
          <span class="l-tape white stg-speech">"${m(t.speech)}"</span>
        </header>

        <!-- 5~6박자 하단 정보 + 동료의 진심 어린 한마디 + 전투력 롤업 + 단추 (z-index: 112) -->
        <footer class="stg-bottom-ui">
          <section class="l-paper stg-card">
            <div class="stg-card-head">
              ${T}
              <h2>${m(t.name)}</h2>
            </div>
            <p class="stg-card-perk"><b>${m(t.perkName)}</b> · ${ee(t.perkLine)}</p>
            <div class="stg-mate-say">
              <span class="stg-mate-tag">동료</span>
              <span class="stg-mate-txt">"${m(t.mateSay)}"</span>
            </div>
            ${y?`<div class="l-dark stg-power-bar">
              <span class="stg-pw-lbl">전투력</span>
              <span class="stg-pw-vals">
                <strong class="stg-pw-now" data-stg-pw>${h(x)}</strong>
                ${C>0?`<span class="stg-pw-delta">+${h(C)}</span>`:``}
              </span>
            </div>`:``}
          </section>
          <div class="stg-actions">
            <button type="button" class="l-btn big orange stg-btn-wear" data-stg-act="wear">${m(ot)}</button>
            ${F?`<button type="button" class="l-btn mid white stg-btn-sub" data-stg-act="again">${m(F)}</button>`:``}
          </div>
        </footer>

        <!-- 우상단 건너뛰기 / 닫기 (z-index: 125) -->
        <div class="stg-hud-right">
          <button type="button" class="l-btn sm slate stg-skip-btn" data-stg-act="skip">건너뛰기</button>
          <button type="button" class="l-x stg-close-btn" data-stg-act="close" data-x="1" aria-label="닫기"></button>
        </div>
      </div>
    `);u.appendChild(D);const I=D.querySelector(`.stg-frame`);const L=l.svgPending?et(I,l.svgPending):Promise.resolve(true);const R=D.querySelector(`[data-stg-pw]`);const z=g();const B=t.equipIdx>=8;let V=[];let H=0;let U=1;let W=false;let st=null;const G=new Promise(e=>{st=e});const K=()=>{V.forEach(e=>clearTimeout(e));V=[];if(H){cancelAnimationFrame(H);H=0}};const q=(e,t)=>{const n=setTimeout(()=>{if(!W&&D.isConnected)t()},e);V.push(n)};const J=()=>{if(f||p)return;I.classList.remove(`is-shake`);void I.offsetWidth;I.classList.add(`is-shake`)};const Y=()=>{if(!R||C<=0||f||p||v){if(R)R.textContent=h(x);return}if(B&&window.FEEL&&typeof window.FEEL.roll===`function`){P={usedFeel:true,tier:t.equipIdx,from:b,to:x};window.FEEL.roll(R,b,x,{fmt:h,duration:530}).then(e=>{if(!W&&D.isConnected&&!e?.cancelled){R.textContent=h(x);J()}});return}P={usedFeel:false,tier:t.equipIdx,from:b,to:x};const e=B?530:320;const n=performance.now();const r=t=>{if(W||!R.isConnected)return;const i=Math.min(1,(t-n)/e);const a=1-Math.pow(1-i,3);R.textContent=h(b+(x-b)*a);if(i<1)H=requestAnimationFrame(r);else{R.textContent=h(x);if(B)J()}};H=requestAnimationFrame(r)};const X=e=>{U=Math.max(1,Math.min(6,e));I.setAttribute(`data-p`,String(U));if(!v){if(U===1)_(`boxshake`);else if(U===2){J();_(`knock`)}else if(U===3)_(`popper`);else if(U===4){if(t.equipIdx>=6)J();_(`rare`)}else if(U===5){_(`power`);Y()}}};const Z=()=>{K();X(6);if(R)R.textContent=h(x)};const Q=(e=`close`)=>{if(W)return;W=true;K();D.remove();if(j===$)j=null;st?.({action:e,kind:t.kind,id:t.id,tier:t.equipIdx,grade:t.grade})};D.addEventListener(`click`,n=>{n.stopPropagation();const r=n.target.closest(`[data-stg-act]`);if(r){const n=r.dataset.stgAct;if(n===`skip`){Z();return}if(n===`close`){e.onClose?.(t);Q(`close`);return}if(n===`wear`){e.onWear?.(t);Q(`wear`);return}if(n===`again`){e.onAgain?.(t);Q(`again`);return}return}if(!v&&U<5){if(n.isTrusted&&g()-z<260)return;Z()}});const $={el:D,setPhase:X,skip:Z,close:Q,done:G,ready:L};j=$;if(v){X(v);if(R)R.textContent=v===5?h(Math.round(b+C*.72)):h(x)}else if(f){X(6)}else{const n=e.quick22?Math.min(200,t.quietMs):t.quietMs;const r=t.cueKind&&t.cueKind!==`none`;const i=Math.max(800,t.totalMs-n);X(1);if(r){q(n,()=>X(2));q(n+Math.round(i*.26),()=>X(3));q(n+Math.round(i*.48),()=>X(4));q(n+Math.round(i*.72),()=>X(5));q(t.totalMs,()=>X(6))}else{q(n,()=>X(3));q(n+Math.round(i*.34),()=>X(4));q(n+Math.round(i*.68),()=>X(5));q(t.totalMs,()=>X(6))}}return G}async function t(e=[],t={}){const n=Array.isArray(e)?e:[];const r=n.filter(e=>{const t=w(e.id||(e.kind===`gear`?`gear-sss`:``),e.grade,e);return t.equipIdx>=6});const a=t.topOnly&&r.length>1?[[...r].sort((e,t)=>w(t.id,t.grade,t).equipIdx-w(e.id,e.grade,e).equipIdx)[0]]:r;for(const e of a){await M({...e,mount:t.mount,ctaWear:`계속 보기`,ctaSub:w(e.id,e.grade,e).kind===`gear`?`장착하기`:`바로 입기`})}if(t.skipSummary)return{played:a.length,total:n.length};const o=t.mount||document.body;const s=document.createElement(`div`);s.className=`stg-batch-ov pr`;s.setAttribute(`role`,`dialog`);s.setAttribute(`aria-modal`,`true`);s.setAttribute(`aria-label`,`${n.length}회 뽑기 결과`);const c=n.map(e=>{const t=w(e.id||(e.kind===`gear`?`gear-sss`:``),e.grade,e);const n=e.img||(t.kind===`gear`?t.img:i(t.id));return`<div class="stg-batch-cell" data-g="${m(t.grade)}"><img src="${m(n)}" alt="${m(t.name)}"><span>${m(t.grade)}</span></div>`}).join(``);s.innerHTML=`<section class="l-paper stg-batch-card">
      <div class="stg-batch-hd"><h2>${n.length}회 결과</h2><span class="l-tape mint">S 이상 ${r.length}건</span></div>
      <div class="stg-batch-grid">${c}</div>
      <div class="stg-batch-foot">
        <button type="button" class="l-btn big orange" data-stg-batch="ok">확인</button>
      </div>
    </section>`;o.appendChild(s);return new Promise(e=>{s.addEventListener(`click`,t=>{if(t.target.closest(`[data-stg-batch="ok"]`)){s.remove();e({played:a.length,total:n.length})}})})}let P=null;let ot=``;let F=0;const I=e=>{const t=g();if(ot===e&&t-F<1200)return false;ot=e;F=t;return true};const L=()=>{try{return typeof window.power===`function`?window.power():window.ST?.power?.()||124e3}catch{return 124e3}};const R=(e,t)=>{const n=e?.g||e?.item||null;const r=L();let i=null;try{i=(typeof S!==`undefined`?S:window.S)?.gear?.[t]||null}catch{}try{const e=window.ST?.cmp&&n&&typeof n===`object`?ST.cmp(t,ST.wornAs?ST.wornAs(t,n):n):null;if(e){let n=false;try{n=Boolean(window.AUTO?.isLocked?.(t,i))}catch{}const a=Number(e.p0??r),o=Number(e.p1??a+(e.d||0));const s=(e.rows||[]).filter(e=>e.d>0&&e.name&&e.val).slice(0,2).map(e=>`${e.name} ${e.val}`).join(` · `);return{p0:a,p1:o,old:i,win:o>a,direct:o>a&&!e.warn&&!n,perk:s?{perkName:`장착하면`,perkLine:s}:{}}}}catch{}const a=Math.max(0,Number(e?.up)||0);return{p0:r,p1:r+a,old:i,win:a>0,direct:false}};let z={key:``,until:0};const B=(e,t,n)=>{const r=`${e}-${t}`;z={key:r,until:Infinity};Promise.resolve(n).then(()=>{if(z.key===r)z.until=g()+1500})};const V=(e,t)=>z.key===`${e}-${t}`&&g()<z.until;const H=(e,t)=>{const n=window.openCompare;if(typeof n!==`function`)return;let r=0;const i=()=>{clearTimeout(r);if(window.openCompare===a)window.openCompare=n};const a=function(r,a,...o){i();if(r&&Number(r.i)===t&&Number(r.t)===e&&typeof a===`function`){a();return null}return n.call(this,r,a,...o)};window.openCompare=a;r=setTimeout(i,80)};const U=`.full:not(.stg-ov),.pop,.dim,.sy,.sp-pan,.at-pop,.at-unlock`;const W=()=>new Promise(e=>{if(!document.querySelector(U)){e();return}const t=setInterval(()=>{if(!document.querySelector(U)){clearInterval(t);e()}},180)});async function st(e,t,n){await W();const r=R(e,n);const i=M({kind:`gear`,tier:t,slot:n,name:e.itemName||e.item?.name,img:e.itemImg||e.item?.img,powerFrom:Number(e?.power?.from??r.p0),powerTo:Number(e?.power?.to??r.p1),ctaWear:r.direct?r.old?`교체하기`:`장착하기`:r.win?`견줘 보기`:`확인`,ctaSub:r.direct?`견줘 보기`:``,...r.perk,onWear:()=>{if(r.direct)H(t,n)}});B(t,n,i);return i}function G(){const e=window.RV;if(!e||e._stgBridged)return;e._stgBridged=true;const t=e.show;if(typeof t===`function`){e.show=function(e={},...n){const r=Number(e?.grade??e?.t??0);const i=Number(e?.slot??e?.i??d);if(r>=8&&e?.stage!==false&&I(`gear-${r}-${i}`))return st(e,r,i);return t.call(this,e,...n)}}const n=e.open;if(typeof n===`function`){e.open=function(e={},...t){const r=Number(e?.grade??e?.t??0);const i=e?.kind||`pull`;if(r>=8&&(i===`pull`||i===`gift`||i===`promote`)&&e?.stage!==false&&I(`gear-${r}-${e?.item?.slot??e?.slot??0}`)){const t=Number(e?.power?.to??L());const n=Number(e?.power?.from??t);const i=M({kind:`gear`,tier:r,slot:e?.item?.slot??e?.slot??d,name:e?.item?.name||e?.name,img:e?.item?.img||e?.img,powerFrom:n,powerTo:t,ctaWear:e?.more?.primaryLabel||`확인`,ctaSub:e?.more?.singleBtn?``:e?.more?.subLabel||``});B(r,e?.item?.slot??e?.slot??d,i);return{el:j?.el,close:()=>j?.close(`close`),skip:()=>j?.skip(),done:i}}return n.call(this,e,...t)}}const r=e.giftFromGame;if(typeof r===`function`){e.giftFromGame=function(e={},...t){const n=Number(e?.t??0);if(n>=8&&I(`gear-${n}-${e?.i??0}`)){if(e.e?.isConnected)e.e.remove();const t=L();return M({kind:`gear`,tier:n,slot:e.i??d,powerFrom:Number(e.p??t),powerTo:t,ctaWear:`뽑으러 가기`,ctaSub:WORD2(`기계 화면`),onWear:()=>e.leave?.(),onAgain:()=>e.back?.(),onClose:()=>e.back?.()})}return r.call(this,e,...t)}}const i=e.fromLegacy;if(typeof i===`function`){e.fromLegacy=function(e,t=false,n=0,...r){const a=Number(e??0);if(a>=8&&I(`rv-legacy-${a}-${n}`)){return M({kind:`gear`,tier:a,slot:n,power:false,ctaWear:`확인`,ctaSub:``})}return i.call(this,e,t,n,...r)}}}function K(){const e=window.DRAWTAB;if(!e||e._stgBridged||typeof e.showCompare!==`function`)return;e._stgBridged=true;const t=e.showCompare;e.showCompare=function(n,r,i){const a=Number(n?.t??0);const o=Number(n?.i??d);const s=R(n,o);if(a>=8&&s.win&&!V(a,o)&&I(`gear-${a}-${o}`)){const c=()=>{try{t.call(e,n,r,i)}catch{}};const l=M({kind:`gear`,tier:a,slot:o,powerFrom:s.p0,powerTo:s.p1,ctaWear:s.direct?s.old?`교체하기`:`장착하기`:`견줘 보기`,ctaSub:s.direct?`견줘 보기`:``,...s.perk,onWear:()=>{if(s.direct){try{r?.()}catch{}}else c()},onAgain:c,onClose:c});B(a,o,l);return true}return t.call(this,n,r,i)}}let q=false;function J(e){const t=e.querySelector(`.skn-man img, .skn-sil img`);const n=t?.getAttribute(`src`)||``;const r=/\/([a-z0-9_]+?)(?:-face)?\.(?:webp|png)/i.exec(n);return r?r[1]:e.querySelector(`[data-wear]`)?.dataset?.wear||e.querySelector(`[data-3d]`)?.dataset?.[`3d`]||``}function Y(e){if(!e||e.classList.contains(`skn22`))return;const t=J(e);if(!t)return;const n=w(t);if(e.dataset.stgId===n.id&&e.querySelector(`:scope > .stg-bg-embed`))return;e.dataset.stgId=n.id;e.classList.add(`stg-upgraded`);e.querySelector(`:scope > .stg-bg-embed`)?.remove();e.insertAdjacentHTML(`afterbegin`,k(n.id))}function X(e){if(!e||e.classList.contains(`stg-gear-upgraded`))return;const t=Number(e.dataset.t||0);if(t<8)return;const n=e.querySelector(`.rvl-place`);if(!n)return;const r=A(t);if(!r)return;e.classList.add(`stg-gear-upgraded`);n.insertAdjacentHTML(`beforeend`,r)}const Z=e=>{const t=/([\d.,]+)\s*(만|억|조)?/.exec(e.querySelector(`.skn-pow em`)?.textContent||``);return t?Math.round(Number(t[1].replace(/,/g,``))*({만:1e4,억:1e8,조:1e12}[t[2]]||1)):0};let Q=1;const $=()=>{let e=null;try{e=typeof SKIN!==`undefined`?SKIN:null}catch{}if(!e||e._stgBridged||typeof e.draw!==`function`)return;try{const t=e.draw;e.draw=function(e,n=1,...r){Q=n;return t.call(this,e,n,...r)};e._stgBridged=true}catch{}};const ct=e=>{if(e.dataset.stgFast||e.classList.contains(`done`))return;e.dataset.stgFast=`1`;const t=J(e);if(!t||Q>1&&w(t).equipIdx<6)return;e.style.visibility=`hidden`;e.querySelector(`[data-skip]`)?.click();setTimeout(()=>{e.style.visibility=``},90)};function lt(e){if(!e)return;const t=J(e);if(!t)return;if(false){e.dataset.stgId=t;e.classList.add(`stg-op-upgraded`);e.querySelector(`:scope > .stg-bg-embed`)?.remove();e.insertAdjacentHTML(`afterbegin`,k(t))}if(e.dataset.stgPlayed)return;if(e.matches(`.skn-op.skn-r1.done`)){e.dataset.stgPlayed=`1`;if(!I(`skin1-${t}`))return;const n=L();M({id:t,powerFrom:Math.max(0,n-Z(e)),powerTo:n,onWear:()=>e.querySelector(`[data-wear]`)?.click(),onAgain:()=>e.querySelector(`[data-again]`)?.click(),onClose:()=>e.querySelector(`[data-x]`)?.click()})}else if(e.matches(`.skn-op.skn-r10.done`)){const n=w(t);e.dataset.stgPlayed=`1`;if(n.equipIdx>=6&&I(`skin10-${t}`)){const n=L();M({id:t,powerFrom:Math.max(0,n-Z(e)),powerTo:n,ctaWear:`10회 결과 보기`,ctaSub:`옷장 가기`,onAgain:()=>e.querySelector(`[data-closet]`)?.click()})}}}function ut(e){if(!e||e.dataset.stgPlayed)return;const t=e.matches?.(`.pm-gf-wrap.got`)?e:e.querySelector?.(`.pm-gf-wrap.got`);if(!t)return;const n=t.querySelector(`.pm-got-pic [data-g]`);const r=t.querySelector(`.pm-got-pic img[src*="gear-"]`);const i=r?.getAttribute(`src`)||``;const a=/gear-([a-z]+)-(lo|hi)\/(\d+)\.(?:png|webp)/i.exec(i);const o=a?Math.max(0,u.indexOf(a[1])):d;const s=a?(a[2]===`hi`?6:0)+(Number(a[3])-1):-1;const c=n?Number(n.dataset.g):s;if(c<8)return;e.dataset.stgPlayed=`1`;if(!I(`mach-gift-${c}-${o}`))return;const l=L();const p=t.closest(`.mg-gf`)||t;M({kind:`gear`,tier:c,slot:o,img:i||f(o,c),powerFrom:l,powerTo:l,ctaWear:`뽑으러 가기`,ctaSub:WORD2(`기계 화면`),onWear:()=>p.querySelector(`[data-tap]`)?.click(),onAgain:()=>p.querySelector(`[data-ok]`)?.click(),onClose:()=>p.querySelector(`[data-ok]`)?.click()})}function dt(){G();K();$();if(q||typeof MutationObserver===`undefined`||!document.body)return;q=true;const e=e=>{if(!(e instanceof Element))return;if(e.matches?.(`.skn-op:not(.done)`))ct(e);if(e.matches?.(`.skn-stage`))Y(e);e.querySelectorAll?.(`.skn-stage`).forEach(Y);if(e.matches?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`))lt(e);e.querySelectorAll?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`).forEach(lt);if(e.matches?.(`.rvl[data-t]`))X(e);e.querySelectorAll?.(`.rvl[data-t]`).forEach(X);if(e.matches?.(`.mg-gf, .pm-gf-wrap.got`))ut(e);e.querySelectorAll?.(`.mg-gf, .pm-gf-wrap.got`).forEach(ut)};const t=new MutationObserver(t=>{G();K();for(const n of t){if(n.type===`attributes`&&n.target instanceof Element){const e=n.target.closest?.(`.skn-stage`);if(e)Y(e);const t=n.target.closest?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`);if(t)lt(t);continue}n.addedNodes.forEach(t=>e(t))}});t.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:[`src`,`class`]});e(document.body);setTimeout(()=>{G();K();$()},300)}if(typeof document!==`undefined`){if(document.body)dt();else document.addEventListener(`DOMContentLoaded`,dt,{once:true})}window.STAGE={play:M,playBatch:t,backdrop:k,gearBackdrop:A,meta:w,hook:dt,ready:()=>j?.ready||Promise.resolve(true),loadSvg:E,close:()=>j?.close(`close`),setPhase:e=>j?.setPhase(e),get _lastRoll(){return P},SKINS:v,GEARS:y}})();
};
// p-office.js
window.__D23.rest[75]=()=>{
;(()=>{"use strict";if(window.OFFICE?._v>=2)return;const D=`prime/office-art/`,e=`prime/art/`,t=`prime/art/p/`;const Q=`#342520`,i=24;const a=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const o=[2,3,7,12,20,40,88,99],s=[`0.5평`,`1평`,`2평`,`5평`,`12평`,`30평`,`60평`,`99평`];const c=[7,18,3,12,22,9,0,15,5,20,11,2,17,8,23,4,13,19,6,1,16,10,21,14];const l=9*36e5,u=864e5;const d=(e,t=document)=>t.querySelector(e);const f=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const p=(e,t,n)=>Math.max(t,Math.min(n,e));const m=(e,t)=>{try{const n=e();return n===undefined?t:n}catch{return t}};const h=()=>typeof S!==`undefined`?S:window.S||{};const g=()=>window.SAVE?.now?SAVE.now():Date.now();const _=()=>Math.floor((g()+l)/u);const v=e=>m(()=>SND.fx(e));const y=()=>document.body.classList.contains(`still`)||m(()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,false);const b=e=>{const t=d(e);return!!t&&!t.hidden&&t.style.display!==`none`};const x=e=>m(()=>window.OPEN?.is?OPEN.is(e):true,true);const C=()=>{const e=h().mobSt;let t=0;for(const n of[e?.kills,e?.bosses])for(const e in n||{})t+=+n[e]||0;return t};function w(){const e=h(),t=_();if(!e.office||typeof e.office!==`object`)e.office={day:t,n:0,base:C(),seen:0};if(e.office.day!==t)e.office={day:t,n:0,base:C(),seen:0};return e.office}const T=()=>{const e=w();return Math.max(0,(e.n|0)+Math.max(0,C()-(e.base||0)))};function ee(e=1){const t=w();t.n=(t.n|0)+Math.max(0,e|0);m(()=>SAVE.touch());return T()}m(()=>BUS.on(`gohome`,e=>ee(e||1)));const E=e=>({no:o[e],py:s[e],rk:a[e]});const n=()=>x(`social_chat`)||!!(window.PTALK&&(window.OFFICE_PREVIEW===true||h().r>=1));const te=()=>h().shop?.trips||{};const ne=e=>m(()=>TM.list.find(t=>t.kind===e),null);const O=e=>{const t=Math.max(1,Math.ceil(m(()=>TM.left(e),0)/6e4));return t>=60?`${Math.floor(t/60)}시간${t%60?` ${t%60}분`:``}`:`${t}분`};const re=()=>d(`#it-mis`)?.dataset.s||``;const k={roof:{t:`퇴근 명부`,lock:`codex_ward_openui`,go:()=>window.PAFTER?PAFTER.open():window.PBOOK?.open?PBOOK.open(1):openBook(1)},team:{t:`우리 팀`,lock:`team_and_office`,go:()=>openTeam(0),say:()=>b(`#tm-pt`)&&d(`#tm-pt.dt1`)?`키워 주세요`:``,sub:()=>{const e=m(()=>TEAMS.metN().length,0);return e?`${e}명`:``}},annex:{t:`별관 다리`,lock:`clan_annex`,go:()=>openClan(),say:()=>b(`#bI .dot`)&&d(`#bI .dot`)?`이번 주 상이요`:``,sub:()=>window.CLAN?.s?.in?`${CLAN.s.floor}층`:``},talk:{t:`사내 대화`,lock:`social_chat`,free:n,go:()=>x(`social_chat`)&&window.openTalk?openTalk():PTALK.open(`list`),say:()=>m(()=>PTALK.unread(),0)>0?`톡 왔어요`:``},friends:{t:`친구와 커피`,lock:`social_friends`,go:()=>openFriends(`list`),say:()=>b(`#news [data-b=friend] u`)?`한 잔 해요`:``},ward:{t:`의상실`,lock:`codex_ward_openui`,go:()=>openWard(),say:()=>d(`#bC .dot`)?.textContent&&b(`#bC .dot`)?`새 옷 왔어요`:``},line:{t:`상사 방`,lock:`boss_one_line_preset`,go:()=>openLine(),say:()=>b(`#bL .ln-dt`)?`할 말 있어요?`:``},codex:{t:`자료실 · 도감`,lock:`codex_ward_openui`,go:()=>openBook(-1),say:()=>m(()=>CODEX.gifts().length,0)?`상 받아요`:``},guest:{t:`접견실`,lock:`boss_consumables`,go:()=>{const e=d(`#it-mis`);e?e.click():x(`hard_guest`)?ITEMS.openGuest():ITEMS.openBox()},say:()=>{const e=re();return!e?``:e.startsWith(`box`)?`배달 왔어요`:`손님 왔어요`}},mail:{t:`우편함`,go:()=>openMail(`gift`),say:()=>b(`#news [data-b=mail] u`)?`편지 왔어요`:``},sched:{t:`일정표`,go:()=>OPEN.openSchedule(),sub:()=>`${m(()=>OPEN.day(),1)}일째`},trip:{t:`주차장 · 외근`,lock:`team_trips`,go:()=>openTrip(),say:()=>te().home?.length?`다녀왔어요`:``,sub:()=>{const e=ne(`trip`);return e?`${O(e)} 뒤 와요`:``}},machine:{t:WORD2(`기계실`),lock:`machine_wait`,go:()=>openMachine(0),say:()=>h().mach?.ready?`준비 끝났어요`:``,sub:()=>{const e=ne(`mach`);return e?`${O(e)} 남음`:``}},seat:{t:`내 방`,lock:`my_room`,go:()=>ROOM.open(`view`,{over:1}),say:()=>d(`#bR .dot`)?.textContent&&b(`#bR .dot`)?h().room?.guest?`손님 왔어요`:`새 방이에요`:``},next:{t:`다음 자리`,go:()=>window.openCareer?openCareer(1):openRank(0),say:()=>{const e=m(()=>PMAIN.readPromo(),null);return e?.rdy||e?.termRdy?`올라오세요`:``}}};window.PCLOSED?.rooms(k);const A=[{k:`login`,t:`설정`,im:t+`gear.webp`,on:()=>!!(window.LOGIN?.open||window.openSettings),go:()=>window.LOGIN?.open?LOGIN.open():openSettings()},{k:`hit`,t:`소리`,im:t+`k-bell.webp`,on:()=>!!window.HIT?.menu,go:()=>{const e=d(`#snd`);HIT.menu(e||document.body,()=>{SND.toggle();if(e){e.textContent=SND.on?`소리 켬`:`소리 끔`;e.classList.toggle(`off`,!SND.on)}})}},{k:`away`,t:`자리 비움`,im:t+`k-nap.webp`,on:()=>x(`idle_core`)&&!!d(`#sh-side [data-w=away]`),go:()=>d(`#sh-side [data-w=away]`).click(),dot:()=>m(()=>SHOPT.awayOf().cap>=1,false)},{k:`att`,t:`출근 도장`,im:e+`i-card.svg`,on:()=>x(`free_3000`)||!!d(`#sh-side [data-w=att]`),go:()=>j()?d(`#sh-side [data-w=att]`).click():FREE.board(),dot:()=>j()?m(()=>SHOPT.attReady(),false):!!m(()=>FREE.ready,false)},{k:`ind`,t:`현장`,im:t+`bag-B.webp`,on:()=>typeof inds===`function`,go:()=>inds()},{k:`bag`,t:`준비물`,im:t+`k-boxes.webp`,on:()=>x(`boss_consumables`)&&!!window.ITEMS?.openBag,go:()=>ITEMS.openBag(`fight`)},{k:`speed`,t:`배속`,im:e+`i-ff2.svg`,on:()=>x(`speed_pass`)&&!!window.SPEED?.open,go:()=>SPEED.open()},{k:`auto`,t:`자동 뽑기`,im:e+`i-auto.svg`,on:()=>x(`auto_multi_draw`)&&!!m(()=>AUTO.canAuto(WORK.step()),false),go:()=>AUTO.openSettings()},{k:`study`,t:`자격증`,im:t+`k-memo.webp`,on:()=>x(`cert_study`)&&typeof openStudy===`function`,go:()=>openStudy()},{k:`road`,t:`승진 길`,im:t+`paybag.webp`,on:()=>window.OFFICE_PREVIEW===true||h().r>=7,go:()=>window.openCareer?openCareer(1):openRank(0),dot:()=>!!m(()=>PMAIN.readPromo().termRdy,false)},{k:`pour`,t:`100개 쏟기`,im:e+`i-capbag.svg`,on:()=>j()&&!!d(`#fd-more`)&&m(()=>h().free.n>=FREE.days.length&&h().cap>=FREE.pour,false),go:()=>d(`#fd-more`).click()}];const j=()=>!h().free||!window.FREE||!!h().free.done||!x(`free_3000`)||/[?&]fd=0/.test(location.search);const M=e=>{const t=k[e];return!t?.lock||(t.free?t.free():x(t.lock))};function N(e){if(window.OFFICE_PREVIEW===true&&M(e))return``;const t=m(()=>OPEN.why(k[e].lock),null);if(!t)return`곧 문을 열어요`;if(t.queued)return`내일 열려요`;if(t.leftDays>0)return`${{1:`내일`,2:`이틀 뒤`,3:`사흘 뒤`,4:`나흘 뒤`,5:`닷새 뒤`}[t.leftDays]||t.leftDays+`일 뒤`} 열려요`;const n=m(()=>OPEN.data.byId[k[e].lock],null),r=n?.selfRule?.rank;if(n?.selfRule?.week)return`${n.selfRule.week}주차를 마치면 열려요`;if(r!=null&&h().r<r)return`${a[r]}부터 열려요`;if(n?.selfRule?.weekClear)return`${n.selfRule.weekClear}주차까지 가면 열려요`;return`곧 문을 열어요`}function P(){const e={};for(const t in k)if(M(t)&&(t!==`next`||h().r<7)){const n=m(k[t].say||(()=>``),``);if(n)e[t]=n}return e}const ie=()=>Object.keys(P()).length+A.filter(e=>e.dot&&m(e.on,false)&&m(e.dot,false)).length;const ae=[[`brand`,`content`],[`sales`,`venture`],[`server`,`auto`],[`fund`,`account`]];function oe(e){const t=h(),n=m(()=>FACE.of(undefined,e,undefined,`happy`),null);if(n?.hasNewArt&&n.moods?.happy)return n.moods.happy;if(e<2)return D+`h-c${e}.webp`;const r=p(t.job>=0?t.job:1,0,3),i=e>2&&t.r>2?t.team||0:t.career?.look||0;const a=m(()=>CAREER.of(r,i).id,``)||ae[r][i?1:0];return D+`h-${a}${e===2?1:e===3?2:e<7?3:4}.webp`}const se=()=>m(()=>{const e=[];(TEAMS.crew(false)||[]).forEach((t,n)=>{const r=window.TMD?.members?.[t.n],i=r?.art||(n?`cut/b/custom/${1+(t.n??n)%12}.webp`:`prime/art/p/mate.webp`);if(e.length<3&&!/custom\/1\.png$/.test(i)&&!e.some(e=>e.img===i))e.push({name:r?.name||`팀원`,img:i})});return e},[])||[];function ce(){const e=p(h().r||0,0,7),t=E(e),n=e<7?E(e+1):null;const r=[{no:8,k:[`team`,`annex`],w:[1.04,1]},{no:6,k:[`talk`,`friends`],w:[1,1.1]},{no:5,k:[`ward`,`line`],w:[1.04,1]},{no:4,k:[`codex`,`guest`],w:[1.1,1]},{no:1,k:[`mail`,`sched`],w:[1.1,1]},{no:t.no,k:[`seat`],mine:1}];if(n)r.push({no:n.no,k:[`next`],next:1});if(window.NOCAP?.on)for(let e=r.length;e--;){const t=r[e],n=t.k.filter(e=>!NOCAP.noRoom(k[e]));if(!n.length)r.splice(e,1);else if(n.length<t.k.length){t.k=n;t.w=[1]}}window.PCLOSED?.floors(r);r.sort((e,t)=>t.no-e.no);let i=[];if(r[0].no<99)i.push({at:0,hi:99,lo:r[0].no+1});for(let e=0;e<r.length-1;e++)if(r[e].no-r[e+1].no>1)i.push({at:e+1,hi:r[e].no-1,lo:r[e+1].no+1});i=i.sort((e,t)=>t.hi-t.lo-(e.hi-e.lo)).slice(0,4).map(e=>({...e,rows:1}));for(let e=0,t=4-i.length;t>0;t--,e=(e+1)%Math.min(2,i.length))i[e].rows++;let a=0;i.sort((e,t)=>e.at-t.at).forEach(e=>{e.i0=a;a+=e.rows*6});const o=[];r.forEach((e,t)=>{const n=i.find(e=>e.at===t);if(n)o.push({win:n});o.push(e)});o.push({no:`B1`,k:[`trip`,`machine`],w:[1,1],under:1},{no:`B2`,k:[`manage`],under:1,keys:1});return o}const F=(e,t)=>c.indexOf(e)<t;function le(e){const t=`#6d5b4f`,n=`#62463c`;return[`<path d="M4 34h36v-7H4z" fill="`+n+`"/><path d="M24 27v-9h11v9z" fill="`+n+`"/><circle cx="15" cy="17" r="5" fill="`+t+`"/><path d="M8 27c0-6 14-6 14 0z" fill="`+t+`"/>`,`<path d="M4 34h36v-5H4z" fill="`+n+`"/><path d="M7 29V15h9v14z" fill="`+n+`"/><circle cx="28" cy="18" r="5" fill="`+t+`"/><path d="M20 29c0-7 16-7 16 0z" fill="`+t+`"/>`,`<circle cx="22" cy="13" r="5" fill="`+t+`"/><path d="M14 34V24q0-5 8-5t8 5v10z" fill="`+t+`"/><path d="M31 21h5v6h-5z" fill="`+n+`"/>`,`<circle cx="13" cy="16" r="4.6" fill="`+t+`"/><path d="M6 34v-8q0-5 7-5t7 5v8z" fill="`+t+`"/><circle cx="31" cy="14" r="4.6" fill="`+n+`"/><path d="M24 34v-9q0-5 7-5t7 5v9z" fill="`+n+`"/>`,`<path d="M4 34h36v-6H4z" fill="`+n+`"/><path d="M9 28q0-5 6-5h6v5z" fill="`+t+`"/><circle cx="24" cy="23" r="5" fill="`+t+`"/><path d="M30 14h7M30 9h5" stroke="`+n+`" stroke-width="2"/>`,`<path d="M4 4h36v12H4z" fill="#ffc35a"/><path d="M4 8h36M4 12h36" stroke="#d99a3c" stroke-width="1.4"/><path d="M4 34h36v-6H4z" fill="`+n+`"/><circle cx="22" cy="21" r="4.6" fill="`+t+`"/><path d="M15 29c0-6 14-6 14 0z" fill="`+t+`"/>`][e%6]}const ue=(e,t)=>`<svg class="pofc-pane${t?` pofc-off`:``}" data-pi="${e}" viewBox="0 0 44 38" aria-hidden="true"><g class="pofc-lit"><path d="M3 3h38v32H3z" fill="#ffe08a"/>${le(e*5+(e>>2))}</g><g class="pofc-night"><path d="M3 3h38v32H3z" fill="#4a352d"/><path d="M9 32 20 6h6L15 32z" fill="#6f4f44"/></g><path d="M3.4 3.2 41 2.8l-.4 32.4-37.2-.2z" fill="none" stroke="${Q}" stroke-width="2.6" stroke-linejoin="round"/><path d="M1.6 36.6h41" stroke="${Q}" stroke-width="2.6" stroke-linecap="round"/></svg>`;const I=e=>e>=18?2:e>=8?1:0;function de(e,t,n){const r=[{a:`#8fd0ec`,b:`#bfe5f3`,cl:`#ffffff`,far:`#a3cfe0`,near:`#83b6cb`,win:`#d6eef6`,dirt:`#9a7a5c`,dirt2:`#836549`,road:`#f1e2c4`},{a:`#f3b17c`,b:`#ffd9a0`,cl:`#fff0d3`,far:`#d99c86`,near:`#b97a70`,win:`#ffe39c`,dirt:`#8d6b50`,dirt2:`#77573f`,road:`#c5b3a6`},{a:`#543c33`,b:`#705044`,cl:`#705d51`,far:`#63473d`,near:`#4c362f`,win:`#ffd94d`,dirt:`#55453b`,dirt2:`#463830`,road:`#6e5b4f`}][e];const i=390,a=Math.round(t*.3);const o=(e,t,n)=>`<path transform="translate(${e} ${t}) scale(${n})" d="M4 34q-14-2-10-14 4-10 15-7 3-15 19-12 11 2 13 12 14-6 21 5 5 13-8 16z" fill="${r.cl}"/>`;const s=Array.from({length:8},(e,t)=>`q${t%2?26:22} ${t%3?-24:-34} ${t%2?52:48} 0`).join(``);const c=(t,i,a,o,s)=>{let c=`<path d="M${t} ${n}V${a}h${i}V${n}z" fill="${o}"/>`+(s%2?`<path d="M${t+i*.3} ${a}v-16h${i*.4}v16z" fill="${o}"/>`:`<path d="M${t+i*.5} ${a}v-26" stroke="${o}" stroke-width="3"/>`);for(let o=a+14,l=0;o<n-24;o+=26,l++)for(let n=0;n<3;n++)if((l*3+n*5+s)%4)c+=`<path d="M${t+5+n*(i-10)/3} ${o}h${(i-22)/3}v10h-${(i-22)/3}z" fill="${r.win}" opacity="${e===2?(l+n+s)%5?.16:.8:.55}"/>`;return c};const l=n;return`<svg viewBox="0 0 ${i} ${t}" width="${i}" height="${t}" aria-hidden="true">
      <path d="M0 0h${i}v${t}H0z" fill="${r.a}"/><path d="M0 ${a}${s}V${t}H0z" fill="${r.b}"/>
      ${e===2?`<path d="M338 34a22 22 0 1 0 18 34 18 18 0 0 1-18-34z" fill="#ffd94d"/>${[[40,40],[92,22],[150,58],[262,26],[300,84],[18,128],[376,150],[8,300],[383,390]].map(([e,t],n)=>`<path d="M${e} ${t-4}l1.4 2.6 2.6 1.4-2.6 1.4L${e} ${t+4}l-1.4-2.6L${e-4} ${t}l2.6-1.4z" fill="#fff4d8" opacity="${n%3?.9:.6}"/>`).join(``)}`:e===1?`<circle cx="334" cy="74" r="30" fill="#ffe9b0"/><circle cx="334" cy="74" r="21" fill="#fff6dc"/>`:``}
      <g class="pofc-drift">${o(14,34,.95)}${o(250,18,.7)}${o(306,96,.8)}${o(-26,210,.8)}${o(356,330,.8)}${o(-34,470,.7)}</g>
      ${c(-34,46,l*.42,r.far,1)}${c(378,46,l*.5,r.far,2)}${c(-22,40,l*.66,r.near,3)}${c(372,44,l*.74,r.near,5)}${c(-30,50,l*.86,r.far,4)}${c(368,50,l*.9,r.far,6)}
      <path d="M0 ${n}h${i}v${t-n}H0z" fill="${r.dirt}"/><path d="M0 ${n+70}q8-7 16 0v${t}H0zM374 ${n+104}q8-8 16 0v${t}h-16z" fill="${r.dirt2}"/>
      ${[[7,34],[382,48],[5,150],[384,170],[9,230]].map(([e,t])=>`<path d="M${e-4} ${n+t}q4-7 9-1 1 6-5 6-5 0-4-5z" fill="${r.road}" opacity=".5"/>`).join(``)}
      <path d="M0 ${n-5}h${i}v11H0z" fill="${r.road}"/><path d="M0 ${n+6}h${i}" stroke="${Q}" stroke-width="2.4"/>
    </svg>`}const et=e=>`<svg class="pofc-mini" viewBox="0 0 98 34" aria-hidden="true">${Array.from({length:i},(t,n)=>`<path data-mi="${n}" class="${F(n,e)?`pofc-moff`:``}" d="M${1+n%8*12.2} ${1+Math.floor(n/8)*11.4}h9.6v8.8h-9.6z"/>`).join(``)}</svg>`;const tt=`<svg class="pofc-fence" viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 6v33M148 6v33" stroke="${Q}" stroke-width="7" stroke-linecap="round"/><path d="M12 6v33M148 6v33" stroke="#cbbfb7" stroke-width="3" stroke-linecap="round"/><path d="M3 9.5 157 8v16.5L3 26z" fill="#ffd94d"/><path d="M14 25.8 26 9.2h13L27 25.6zM45 25.4 57 8.9h13L58 25.3zM76 25.2 88 8.6h13L89 25zM107 24.9 119 8.4h13l-12 16.4zM138 24.6 150 8.1h7V17l-6 7.6z" fill="${Q}"/><path d="M3 9.5 157 8v16.5L3 26z" fill="none" stroke="${Q}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;const nt={codex:[1,1],friends:[0,1]};let L=null,R=null,z=0,B=null,V=0,H=``,U=null,W=[];const G=(e,t,n=``)=>`<img class="${t}" data-src="${e}" alt="${f(n)}" draggable="false">`;function rt(e,t,n){if(e===`team`)return`<span class="pofc-crew">${se().map(e=>G(e.img,`pofc-mate`,e.name)).join(``)}</span>${t?`<em class="pofc-say pofc-say-team">${f(t)}</em>`:``}`;const r=t?`<em class="pofc-say">${f(t)}</em>`:``,i=e=>`<span class="pofc-who">${r}${e}</span>`;if(e===`seat`)return i(G(oe(h().r||0),`pofc-hero`,`나`));if(e===`next`){const e=oe(h().r||0),t=oe((h().r||0)+1);return i(e===t?G(D+`roof-cat2.webp`,`pofc-seatcat`,`자리를 맡아 둔 고양이`):G(t,`pofc-hero`,`다음 직급의 나`))}const a=t||I(n)===2?2:1;return i(G(`${D}m-${e}-${a}.webp`,`pofc-man${nt[e]?.[a-1]?` pofc-half`:``}${t?` pofc-wave`:``}`))}function it(e,t,n,r){const i=k[e],a=p(h().r||0,0,7),o=M(e),s=n[e]||``,c=e===`seat`?E(a):e===`next`?E(a+1):null;const l=c?`${i.t} · ${c.rk}`:i.t,u=o||c?c?c.py:m(i.sub||(()=>``),``):``;const d=c?`rm-seat${e===`seat`?a:a+1}`:`rm-${e}`;const g=!o&&/^내일/.test(N(e));return`<button type="button" class="pofc-room pofc-r-${e}${o?``:` pofc-shut`}${s?` pofc-call`:``}" data-rm="${e}" data-bg="${D}${d}.webp" aria-label="${f(o?`${l}${s?`, `+s:``}`:`${l}, ${N(e)}`)}">
      ${o||c?rt(e,s,r):g?`<span class="pofc-who">${G(D+`m-build-1.webp`,`pofc-man`)}</span>`:``}
      ${o?``:tt}
      <span class="l-tape ${e===`seat`?`orange`:e===`next`?`mint`:`white`} pofc-tag">${f(l)}</span>
      ${o?u?`<i class="pofc-sub">${f(u)}</i>`:``:`<b class="l-tape ${g?`orange`:``} pofc-when">${N(e)}</b>`}
    </button>`}const at=(e,t=``)=>`<div class="pofc-shaft ${t}"><b>${e}</b></div>`;function ot(){const e=ce(),t=P(),n=T(),r=p(w().seen|0,0,i),a=p(n,0,i),o=y()?a:Math.min(r,a);const s=A.filter(e=>m(e.on,false)),l=m(()=>TM.list.slice(0,2),[])||[];const u={...t};const h=e.map((e,t)=>{if(e.win)return`<div class="pofc-floor pofc-win" style="--rows:${e.win.rows}">${at(e.win.lo===e.win.hi?e.win.lo+`F`:`${e.win.lo}~${e.win.hi}`,`pofc-dim`)}<div class="pofc-panes">${Array.from({length:e.win.rows*6},(t,n)=>ue(e.win.i0+n,F(e.win.i0+n,o))).join(``)}</div></div>`;if(e.keys)return`<div class="pofc-floor pofc-b2" data-floor="manage">${at(`B2`,`pofc-low`)}<div class="pofc-manage" data-bg="${D}rm-manage.webp">
          ${G(`${D}m-manage-${I(a)===2?2:1}.webp`,`pofc-man`)}<span class="l-tape white pofc-tag">관리실</span>
          ${l.length?`<div class="pofc-jobs">${l.map(e=>`<p><span>${f(e.name)}</span><b>${O(e)}</b>${e.cuttable&&typeof openCut===`function`?`<button type="button" data-cut="${e.id}">줄이기</button>`:``}</p>`).join(``)}</div>`:``}
          <div class="pofc-keys">${s.map(e=>`<button type="button" data-key="${e.k}"><i></i><img data-src="${e.im}" alt=""><span>${e.t}</span>${e.dot&&m(e.dot,false)?`<em class="l-dot new"></em>`:``}</button>`).join(``)}</div></div></div>`;const n=e.under?`pofc-low`:e.mine?`pofc-here`:``;return`<div class="pofc-floor${e.mine?` pofc-mine`:e.next?` pofc-next`:``}${e.under?` pofc-under1`:``}" data-floor="${e.k[0]}">${at(e.under?e.no:e.no+`F`,n)}${e.k.map((t,n)=>`<div class="pofc-cell" style="flex:${e.w?.[n]||1}">${it(t,e,u,a)}</div>`).join(``)}</div>`}).join(``);const g=F(c[12],a)?`roof-cat2`:`roof-cat`,_=M(`roof`);L.innerHTML=`<header class="pofc-top"><div class="pofc-top-l"><h1>우리 회사</h1><p id="pofc-line"></p></div><div class="pofc-top-r">${et(o)}<p id="pofc-cnt"></p></div><button type="button" class="pofc-x" data-x="1" aria-label="닫기"></button></header>
      <div class="pofc-scroll"><div class="pofc-world"><div class="pofc-sky" aria-hidden="true"></div>
        <button type="button" class="pofc-roof${_?``:` pofc-shut`}" data-rm="roof" data-floor="roof" aria-label="${_?`옥상, 퇴근 명부 열기`:`옥상, `+N(`roof`)}">
          <span class="pofc-board"><b>${a>=i?`오늘도 수고했어요`:`오늘도 정시 퇴근`}</b></span>${G(D+`roof-leaf.webp`,`pofc-rleaf`)}${G(D+`roof-tree.webp`,`pofc-rtree`)}${G(D+g+`.webp`,`pofc-rcat`)}${G(`${D}m-roof-${I(a)?2:1}.webp`,`pofc-rman`)}
          <svg class="pofc-rail" viewBox="0 0 340 34" preserveAspectRatio="none" aria-hidden="true"><path d="M3 34V7M37 34V7M71 34V7M105 34V7M139 34V7M173 34V7M207 34V7M241 34V7M275 34V7M309 34V7M337 34V7" stroke="${Q}" stroke-width="5"/><path d="M3 34V7M37 34V7M71 34V7M105 34V7M139 34V7M173 34V7M207 34V7M241 34V7M275 34V7M309 34V7M337 34V7" stroke="#cbbfb7" stroke-width="1.8"/><path d="M1 6.5 339 6" stroke="${Q}" stroke-width="8" stroke-linecap="round"/><path d="M2 6.5 338 6" stroke="#fbf7ef" stroke-width="3.4" stroke-linecap="round"/><path d="M1 20h338" stroke="${Q}" stroke-width="2.4"/></svg>
          <span class="l-tape white pofc-tag">${k.roof.t}</span>${_?``:`<b class="l-tape pofc-when">${N(`roof`)}</b>`}
        </button>
        <section class="pofc-tower" aria-label="층마다 방이 있어요">${h}<div class="pofc-car" aria-hidden="true"><i></i></div></section>
        <button type="button" class="l-btn sm pofc-jump">내 방으로</button>
      </div></div>`;const v=d(`.pofc-world`,L),b=d(`.pofc-under1`,L),x=v.offsetHeight,C=b?b.offsetTop+d(`.pofc-tower`,L).offsetTop:x;d(`.pofc-sky`,L).innerHTML=de(I(a),x,C);L.classList.toggle(`pofc-nightfall`,I(a)===2);H=K();ct();dt();q(o,o);lt(w().at&&d(`[data-floor="${w().at}"]`,L)?w().at:`seat`,true);st(o,a,n)}const K=()=>JSON.stringify([h().r,T(),P(),Object.keys(k).map(e=>M(e)?1:N(e)),A.map(e=>(m(e.on,false)?1:0)+(e.dot&&m(e.dot,false)?2:0)),m(()=>TM.list.map(e=>e.id),0),se().map(e=>e.img)]);function q(e,t){const n=d(`#pofc-line`,L),r=d(`#pofc-cnt`,L);if(!n)return;n.innerHTML=e<=0?`오늘은 아직 아무도 안 갔어요`:t>=i?`오늘 <em>${e}명</em> 모두 퇴근했어요`:`오늘 <em>${e}명</em>이 집에 갔어요`;r.innerHTML=`오늘 꺼진 창 <em>${t}</em> / ${i}`}function st(e,t,n){W.forEach(clearTimeout);W=[];w().seen=t;if(t<=e)return q(n,t);q(e,e);const r=p(1500/(t-e),70,220);for(let i=e;i<t;i++)W.push(setTimeout(()=>{if(!L?.isConnected)return;const e=c[i];d(`[data-pi="${e}"]`,L)?.classList.add(`pofc-off`);d(`[data-mi="${e}"]`,L)?.classList.add(`pofc-moff`);v(`tap`);q(i+1===t?n:i+1,i+1)},420+(i-e)*r))}function ct(){B?.disconnect();const e=d(`.pofc-scroll`,L),t=e=>{if(e.dataset.bg){e.style.backgroundImage=`url(${e.dataset.bg})`;delete e.dataset.bg}if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}};const n=e=>{t(e);e.querySelectorAll(`[data-bg],[data-src]`).forEach(t)};B=new IntersectionObserver(e=>{for(const t of e){if(t.isIntersecting)n(t.target);t.target.classList.toggle(`pofc-see`,t.isIntersecting)}},{root:e,rootMargin:`90px 0px`});L.querySelectorAll(`.pofc-floor,.pofc-roof`).forEach(e=>B.observe(e))}function lt(e,t){const n=d(`.pofc-car`,L),r=d(`.pofc-floor[data-floor="${e}"]`,L);if(!n||!r)return;if(t)n.style.transition=`none`;n.style.transform=`translateY(${r.offsetTop+r.offsetHeight-68}px)`;if(t){n.offsetTop;n.style.transition=``}}function ut(e,t){const n=d(`.pofc-scroll`,L),r=d(`[data-rm="${e}"]`,L)?.closest(`.pofc-floor,.pofc-roof`)||d(`[data-floor="${e}"]`,L)||d(`.pofc-mine`,L);if(!r)return;let i=0;for(let e=r;e&&e!==n;e=e.offsetParent)i+=e.offsetTop;n.scrollTo({top:Math.max(0,i-(n.clientHeight-r.offsetHeight)*.5),behavior:t&&!y()?`smooth`:`instant`})}function dt(){d(`.pofc-x`,L).onclick=()=>{v(`tap`);$()};d(`.pofc-jump`,L).onclick=()=>{v(`tap`);ut(`seat`,true);if(!M(`seat`)){const e=window.OPEN?.why?.(`my_room`)?.text||`서버 2일째에 열려요`;if(typeof toast===`function`)toast(`내 자리는 `+e)}else{nn(`seat`,d(`[data-rm="seat"]`,L))}};L.querySelectorAll(`[data-rm]`).forEach(e=>{e.onclick=()=>nn(e.dataset.rm,e)});L.querySelectorAll(`[data-key]`).forEach(e=>{e.onclick=()=>{const t=A.find(t=>t.k===e.dataset.key);J(`manage`,t.go)}});L.querySelectorAll(`[data-cut]`).forEach(e=>{e.onclick=()=>{const t=m(()=>TM.list.find(t=>t.id===+e.dataset.cut),null);if(t)J(`manage`,()=>openCut(t))}})}const en=`.hit-m,.sp-pan`;const tn=()=>[...document.querySelectorAll(`.full:not(.pofc-shade),.k-pop,`+en)].some(e=>{if(e===L||L?.contains(e))return false;const t=e.getBoundingClientRect();return t.width>1&&t.height>1});function nn(e,t){if(R||performance.now()<z)return;const n=t?.closest(`.pofc-floor`);if(!M(e)){v(`tap`);if(window.OPEN?.openLockSheet)OPEN.openLockSheet(k[e].lock);const t=d(`.po-lk-ov .po-lock-card>.l-tape`);if(t)t.textContent=`${n?d(`.pofc-shaft b`,n).textContent+` `:``}${k[e].t}`;return}if(n&&!y()){lt(n.dataset.floor);t.classList.add(`pofc-in`)}w().at=n?n.dataset.floor:``;J(e,k[e].go)}function J(e,t){if(R||!L||performance.now()<z)return;v(`tap`);R={k:e,seen:false,t:0,iv:setInterval(Y,150)};L.classList.remove(`full`);L.classList.add(`pofc-back`);L.inert=true;try{if(t()===false)return X()}catch(t){console.warn(`[OFFICE] 방 열기`,e,t);return X()}if(R&&d(en)&&!d(`.full`)){const e=document.createElement(`div`);e.className=`full pofc-shade`;e.innerHTML=`<button type="button" data-x="1" tabindex="-1" aria-hidden="true"></button>`;e.firstChild.onclick=()=>{d(`.hit-m`)?.remove();if(d(`.sp-pan`))SPEED.shut();Y()};document.body.append(e)}R&&Y();const n=R;setTimeout(()=>{if(R===n&&n&&!n.seen&&!tn())X()},700)}function Y(){if(!R)return;if(tn()){R.seen=true;clearTimeout(R.t);R.t=0;if(d(`.pwk`))return $(true);const e=d(`.pb-pg`);if(e&&!e._pofc){e._pofc=1;new MutationObserver(()=>rn(e)).observe(e,{childList:true,subtree:true});rn(e)}return}if(R.seen&&!R.t){const e=R;e.t=setTimeout(()=>{if(R!==e)return;e.t=0;tn()?Y():X()},90)}}function rn(e){const t=d(`.pb-top-l`,e);if(!R||!t||!e.isConnected)return;let n=d(`.pb-back`,t);if(n&&(n.dataset.pofc||R.k!==`roof`))return;if(!n){n=document.createElement(`button`);n.type=`button`;n.className=`pb-back`;n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12L15 19" fill="none" stroke="${Q}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;t.prepend(n)}n.dataset.pofc=1;n.setAttribute(`aria-label`,`회사로 돌아가기`);n.onclick=t=>{t.stopPropagation();v(`tap`);const n=d(`.hd .x`,e);n?n.click():e.remove()}}function X(){const e=R?.k;clearTimeout(R?.t);clearInterval(R?.iv);R=null;d(`.pofc-shade`)?.remove();if(!L)return;L.classList.add(`full`);L.classList.remove(`pofc-back`);L.inert=false;z=performance.now()+260;L.querySelectorAll(`.pofc-in`).forEach(e=>e.classList.remove(`pofc-in`));if(H!==K())Z();return e}new MutationObserver(Y).observe(document.body,{childList:true});addEventListener(`click`,e=>{if(R&&e.target.closest?.(`#pday-nav button, #hm-nav button, #tab > div`))$(true)},true);function an(){if(!L)return;const e=document.body.offsetHeight||innerHeight;L.classList.toggle(`pofc-sm`,e<=720)}function Z(){if(!L?.isConnected)return;const e=d(`.pofc-scroll`,L)?.scrollTop||0;an();ot();d(`.pofc-scroll`,L).scrollTop=e}function r(e=`seat`){if(L?.isConnected){if(!R)ut(e,true);return L}w();R=null;z=performance.now()+300;L=document.createElement(`div`);L.className=`full pr pofc`;L.setAttribute(`role`,`dialog`);L.setAttribute(`aria-label`,`우리 회사`);document.body.append(L);an();ot();ut(k[e]||e===`manage`?e:`seat`);clearInterval(V);let t=_();V=setInterval(()=>{if(!L?.isConnected)return clearInterval(V);if(R||document.hidden)return;if(t!==_()){t=_();return Z()}if(H!==K())Z()},1e3);U=()=>{an();Z()};addEventListener(`resize`,U);v(`open`);return L}function $(e){if(!L)return;W.forEach(clearTimeout);W=[];clearInterval(V);clearTimeout(R?.t);clearInterval(R?.iv);d(`.pofc-shade`)?.remove();R=null;B?.disconnect();removeEventListener(`resize`,U);L.remove();L=null;if(!e)m(()=>PDAY.sync());on()}function on(){const e=d(`#pday-side [data-act=menu]`);if(!e)return;let t=d(`#pofc-dot`,e);if(!t){t=document.createElement(`em`);t.id=`pofc-dot`;t.className=`l-dot new`;t.hidden=true;e.append(t)}const n=[...document.querySelectorAll(`#pday-root .pday-stage .l-dot`)].filter(e=>e!==t&&!e.hidden).length;const r=n<3&&ie()>0;if(t.hidden===r)t.hidden=!r}setInterval(()=>{if(!document.hidden&&!L)m(on)},1500);window.OFFICE={_v:2,open:r,close:$,re:Z,isOpen:()=>!!L?.isConnected,inRoom:()=>R?.k||``,takes:()=>!!window.PDAY?.on,badgeCount:ie,calls:P,home:T,sent:ee,rooms:k,keys:A,unlocked:M,when:N,total:i}})();
};
// p-promo.js
window.__D23.rest[76]=()=>{
;(()=>{const e=(e,t=document)=>t.querySelector(e),t=(e,t=document)=>[...t.querySelectorAll(e)],n=e=>Array.from({length:e},(e,t)=>t);const r=(e,t,n)=>Math.max(t,Math.min(n,e)),i=e=>+e.toFixed(1),a=`#342520`,o=`#2a2422`,s=`#ffd94d`,c=`#2cc0a2`;const l=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const u=e=>{const t=String(e).charCodeAt(String(e).length-1)-44032;return t>=0&&t<11172?t%28:0},d=e=>e+(u(e)?`이`:`가`);const f=(e,t=1.9)=>e>=1?1:e<=0?0:1+(t+1)*(e-1)**3+t*(e-1)**2,p=e=>1-(1-r(e,0,1))**3,m=e=>(e=r(e,0,1),e<.5?4*e**3:1-(2-2*e)**3/2);const h=e=>`prime/art/p/`+e+`.webp`;const g=[5,3,2,8,9,11,7,14,10,12,17,15,4,22,13,21,18,0];const _=e=>[...new Set([...RANKX.mateOf(),...g])].slice(0,e);const v=()=>{try{return TEAMS.today()+1}catch{return 1}};const y=e=>window.TMD?.ranks?.[e];const b=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`],x=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`],C=e=>{const t=window.GEARBRIDGE?.state?.slots[e]?.t;return t>=0?`data-g="${x[t]}"`:``},w=e=>{const t=window.GEARBRIDGE?.state?.slots[e]?.t;return h(t>=0?`${b[e]}-${x[t]}`:`e-${b[e]}`)};const T=e=>{const t=window.OPEN;if(!e||t?.is?.(e)!==false)return``;const n=t.why(e);return n.comingSoon?`곧 이사 와요.`:n.queued?`내일부터`:n.dayOk?``:`서버 ${n.serverDay}일째부터`};function E(e){const t=e.r,n=y(t-1)||{},r=y(t)||{},i=RANKX,a=TMD.numbers,o=e=>t=>i.icon(e,t),s=e=>t=>`<img src="${h(e)}" alt="" style="width:${t}px;height:${t}px;object-fit:contain">`;const c=(e,t,n=``)=>`${e}${n} <i>→</i> <em>${t}${n}</em>`,u=[];const d={1:s(`paybag`),2:s(`stamp-obj`),4:s(`k-bell`),5:o(`corpcard`),6:o(`table`),7:s(`badge-S`)}[t]||o(r.thing?.id||`rec`);const f={2:`첫 도장은 ${a.approve.first/60}시간까지 한 번에 끝내요`,3:TMD.teamLine23?TMD.teamLine23():TMD.text.main.nextShort[3],6:`다섯이 함께 때리고 적을 ${a.meetAll.stop}초 멈춰요`,7:`고른 한 사람의 공격이 ${a.ARM}배가 돼요`}[t]||TMD.text.main.nextShort[t];const p=()=>{const e=t>1&&T(`skills_copier`);return e?{name:`기술 칸 ${t}개`,val:e}:{name:`기술 칸`,val:c(Math.max(0,t-1),t,`개`)}},m=T({4:`director_rally`,5:`team_and_office`,6:`team_and_office`,7:`team_and_office`}[t]);if(e.slots?.length)u.push({pic:t=>`<span class="prm-two">${e.slots.slice(0,2).map(e=>`<span class="l-slot" ${C(e)}><img src="${w(e)}" alt=""></span>`).join(``)}</span>`,name:`새 장비 칸 ${e.slots.length}개`,val:`<em>${e.slots.map(e=>l(GEARDATA.slots[e].name)).join(`, `)}</em>`,own:1});if(t<4&&u.length)u.push({pic:t===1?s(`k-plane`):s(`k-fist`),...p()});if(t>1&&r.approve>n.approve&&t!==2&&!(t===4&&u.length))u.push({pic:s(`stamp-obj`),name:`내 도장`,val:`하루 `+c(n.approve,r.approve,`번`)});if(r.corpCard>n.corpCard&&t!==5)u.push({pic:o(`corpcard`),name:`사장님 카드`,val:`하루 `+c(n.corpCard,r.corpCard,`번`)});if(r.seats>n.seats&&t>3&&u.length<2)u.push({pic:o(`team`),...window.OFFICE_PREVIEW===true?{name:`팀원 출근 정식 자리`,val:c(n.seats,r.seats,`칸`)+` (배율 100%)`}:{name:`팀원 자리`,val:c(n.seats,r.seats,`칸`)}});if(t===3&&!u.length)u.push({pic:s(`paybag`),name:`두툼해진 월급`,val:FIXW(`<em>업무 노트 +${r.salary.note}</em>`)});if(t<6&&u.length<2)u.push({pic:t===1?s(`k-plane`):s(`k-fist`),...p()});if(t===1&&u.length<2)u.unshift({pic:o(`idcard`),name:`사원증`,val:`<em>내 이름이 생겼어요</em>`});if(t===2&&u.length<2)u.unshift({pic:s(`mail`),name:`첫 명함`,val:`<em>${l(e.to)}</em>`});if(u.length<2)u.push({pic:s(`paybag`),name:`월급 봉투`,val:FIXW(`<em>업무 노트 ${r.salary.note}</em>`)});const g=window.SIX22?.SHOW?.[t];if(g)u.splice(Math.min(1,u.length),0,{pic:s(`k-fist`),name:g[0],val:c(g[1],g[2])});return{big:{pic:d,name:r.big?.name||i.dress(t)[0],line:f,wait:m},side:u.slice(0,2)}}function D(e){const t=e.r,n=y(t-1)||{},r=y(t)||{},i=[[`전투력`,nf(e.pow0),nf(e.pow1),1]];if(RANKX.goodSec(e))i.push([`같은 적과의 싸움`,e.sec0.toFixed(1)+`초`,e.sec1.toFixed(1)+`초`,2]);else i.push([`공격, 체력, 방어`,``,ST.PROMO+`배`,2]);if(t===3)i.push([`함께 싸우는 사람`,`혼자`,`나와 ${TMD.fieldAt23?TMD.fieldAt23(3):r.field}명`]);else if(r.seats>n.seats)i.push([window.OFFICE_PREVIEW===true?`팀원 정식 자리`:`팀원 자리`,n.seats+`칸`,r.seats+`칸`]);else if(r.approve>n.approve)i.push([`내 도장`,n.approve?`하루 ${n.approve}번`:`없음`,`하루 ${r.approve}번`]);else i.push([`월급`,`없음`,`매일`]);return i}const O=(e,t,n,r=`#fff`)=>`<path d="M${e} ${t}h${n}a${i(n*.16)} ${i(n*.16)} 0 0 0 ${i(-n*.07)} ${i(-n*.3)}a${i(n*.24)} ${i(n*.24)} 0 0 0 ${i(-n*.44)} ${i(-n*.08)}a${i(n*.2)} ${i(n*.2)} 0 0 0 ${i(-n*.31)} ${i(n*.12)}a${i(n*.14)} ${i(n*.14)} 0 0 0 ${i(-n*.18)} ${i(n*.26)}Z" fill="${r}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`;const k=(e,t,r,a,o,s=`#ffe39a`,c=1)=>{const{B:l}=RANKX,u=Math.max(1,Math.floor((r-12)/22)),d=Math.min(26,Math.floor((a-18)/30));return l(e,t,r,a,2,o,3.5)+n(d).map(r=>n(u).map(n=>(r*7+n*5+c)%3?`<path d="M${i(e+10+n*22)} ${t+14+r*30}h11v14h-11Z" fill="${(r*5+n*3+c)%4?s:`#ffffff55`}"/>`:``).join(``)).join(``)};const ee=(e,t)=>{const{P:n,X:r}=RANKX;return`<g>${n(`M-118 -6L-58 -16L-58 4Z`,e.m)+n(`M-126 -26L-112 -26L-104 6L-122 6Z`,e.d)+n(`M-64 -26Q-56 -48 -10 -48H26Q62 -40 66 -4Q58 24 18 24H-34Q-66 18 -64 -26Z`,e.m)+n(`M18 -38H32Q54 -30 56 -6H18Z`,`#cfeaf6`)+r(t,-18,2,28,e.t)+n(`M-44 24V38M26 24V38M-66 40H54`,`none`,5)+n(`M0 -48V-62`,`none`,6)}<g class="prm-rot">${n(`M-112 -64H112`,`none`,9)}</g></g>`};const te={3:e=>{const{P:t,C:r}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#a9ddf4"/><path d="M0 ${e*.62}H390V${e}H0Z" fill="#cdebf7"/>${[[20,e*.2,90],[240,e*.34,110],[60,e*.5,80]].map(e=>O(...e)).join(``)}${k(20,e*.66,78,e,`#f7e6c8`,`#8fc6dd`,1)}${k(286,e*.6,88,e,`#f3c9ad`,`#8fc6dd`,2)}${k(110,e*.8,70,e,`#f8f0e0`,`#8fc6dd`,3)}${k(196,e*.76,74,e,`#fff3d6`,`#8fc6dd`,4)}${n(6).map(n=>t(`M${12+n*70} ${e}v-46`,`none`,7,`#8a5a33`)+r(12+n*70,e-66,30,n%2?`#7cc27a`:`#92d08a`,3.5)).join(``)}`},4:e=>{const{C:t}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#66493e"/><path d="M0 ${e*.1}H390V${e}H0Z" fill="#855f51"/><path d="M0 ${e*.17}H390V${e}H0Z" fill="#f08a3c"/><path d="M0 ${e*.24}H390V${e}H0Z" fill="#ffb04f"/><path d="M0 ${e*.31}H390V${e}H0Z" fill="#ffcf7a"/>${t(276,e*.235,66,`#ffe9a8`,3.5)}${t(276,e*.235,46,`#fff7dc`,0)}${k(-14,e*.3,74,e,`#7a574b`,`#ffd873`,1)}${k(318,e*.27,86,e,`#6a4c41`,`#ffd873`,2)}${k(66,e*.36,66,e,`#41627c`,`#ffd873`,3)}${k(232,e*.37,80,e,`#7a574b`,`#ffd873`,5)}${k(140,e*.4,84,e,`#6a4c41`,`#ffd873`,4)}${k(20,e*.62,100,e,`#563e35`,`#ffd873`,2)}${k(210,e*.66,130,e,`#563e35`,`#ffd873`,1)}${n(7).map(t=>`<path d="M${(t*83+30)%380} ${14+t*37%(e*.09)}h5v5h-5Z" fill="#fff"/>`).join(``)}`},6:e=>{const{C:t,P:n}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#8fd0f2"/><path d="M0 0H390V${e*.3}H0Z" fill="#6dbbe8"/>${t(300,e*.13,48,`#fff2b8`,3.5)}${[[10,e*.16,150],[236,e*.27,170],[-30,e*.36,210],[180,e*.44,230],[-20,e*.54,200],[210,e*.6,190]].map(e=>O(...e)).join(``)}${k(36,e*.7,60,e,`#9c8677`,`#dff2fb`,1)}${k(290,e*.74,66,e,`#a79386`,`#dff2fb`,2)}${k(150,e*.8,80,e,`#9c8677`,`#dff2fb`,3)}${n(`M-10 ${e*.7}q40 -34 90 0t90 0t90 0t90 0t90 0V${e*.78}H-10Z`,`#fff`,3.5)}`},7:e=>{const{C:t,P:n}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#4aa3dd"/><path d="M0 ${e*.3}H390V${e}H0Z" fill="#7cc4ea"/><path d="M0 ${e*.52}H390V${e}H0Z" fill="#b8e0f4"/>${t(338,e*.19,46,`#ffe98f`,3.5)}${[[220,e*.15,130],[-20,e*.28,170],[250,e*.36,160],[20,e*.46,200],[200,e*.55,220]].map(e=>O(...e)).join(``)}${n(`M-10 ${e*.66}q46 -46 96 0t96 0t96 0t96 0t96 0V${e}H-10Z`,`#fff`,3.5)}${n(`M-10 ${e*.76}q56 -40 110 0t110 0t110 0t110 0V${e}H-10Z`,`#faf4e8`,3.5)}`}};let A=null;function j(k,j={}){A?.remove();const Q=RANKX,{P:$,B:x,C,G:T,burst:u,speed:h,fx:M,buzz:N}=Q,P=k.r,F=Q.colOf(P,k.job,k.team),I=Q.FL[P],L=Q.FL[P-1],R=Q.CUT[P],ae=y(P)||{},z=Q.calm(),B=document.body.offsetHeight||844,V=B<720,oe=`여섯칸`;document.body.insertAdjacentHTML(`beforeend`,`<div class="full pr rk-fm prm prm-r${P}${z?` prm-calm`:``}${V?` prm-sm`:``}" style="${Q.cvar(F)}" role="dialog" aria-modal="true" aria-label="${l(k.to)} 승진"><i class="x" style="display:none"></i><div class="prm-st"></div><div class="prm-hud"><div class="prm-pips">${n(5).map(()=>`<i></i>`).join(``)}</div>${j.again?`<button class="l-btn sm slate prm-skip" data-skip="1">건너뛰기</button>`:``}</div><p class="prm-tap">누르면 다음</p></div>`);const H=A=document.body.lastElementChild,U=e(`.prm-st`,H),W=(e,t=``)=>`<svg class="prm-svg ${t}" viewBox="0 0 390 ${B}" aria-hidden="true">${e}</svg>`,se=(e,t,n,r=``)=>`<g class="prm-a ${e}" style="--w:${t}s;${r}">${n}</g>`,ce=(e,t)=>`transform-origin:${i(e)}px ${i(t)}px;transform-box:view-box`;let G=-1,le=0,ue=0,de=null,et=false;const tt=[],K=(e,t)=>tt.push(setTimeout(()=>H.isConnected&&t(),e*1e3));const nt=(e=1)=>{if(z)return;const t=(4+P*1.3)*e;U.animate([{transform:`none`},{transform:`translate(${-t}px,${t*.8}px)`},{transform:`translate(${t*.8}px,${-t*.6}px)`},{transform:`translate(${-t*.4}px,${t*.3}px)`},{transform:`none`}],{duration:200+P*22})};const q=(e=``)=>`<canvas class="prm-cv ${e}"></canvas>`,J=e=>{const t=Math.min(3,Math.max(2,devicePixelRatio||2)),n=Math.round(390*t),r=Math.round(B*t);if(e.width!==n||e.height!==r){e.width=n;e.height=r}const i=e.getContext(`2d`);i.setTransform(t,0,0,t,0,0);i.clearRect(0,0,390,B);return i};const Y=(e,t,n)=>{const i=z?1:r((n-(t.at||0))/.32,0,1);if(i<=0)return;const a=t.x+(1-p(i))*(t.fx||0),o=t.y+(1-f(i,1.4))*(t.fy||0),s=t.hop&&!z?Math.abs(Math.sin(n*5.2+(t.k||0)))*t.hop:0;if(!t.nos)Q.shade(e,a,t.y,t.H*.23);const c=z?DOLL.IDLE:t.wave?DOLL.at(`cheer`,.3+.7*(Math.sin(n*5+(t.k||0))*.5+.5)):t.pose?t.pose(n-(t.at||0)):DOLL.IDLE,l=z?0:Math.sin(n*4.2+(t.k||0))*.013;if(t.n!=null)TEAMS.person(e,t.n,{x:a,y:o-s,H:t.H,p:c,breath:l,flip:t.flip});else Q.dollAt(e,t.d,a,o-s,t.H,c,l)};const X=(e,t,n)=>t.forEach(t=>Y(e,t,n));const rt=n(R.bits).map(e=>{const t=e*2.39996,n=.5+e*37%50/50;return{a:t,v:150+e*61%210+P*16,w:e*29%17-8,z:5+n*(P>4?8:6),c:[F.m,`#fff`,s,c,`#f2574c`][e%5],k:e%3}});const it=(e,t,n,r)=>{if(t<0)return;e.lineJoin=`round`;for(const i of rt){const a=z?.7:t,s=1-Math.exp(-a*2.6),c=n+Math.cos(i.a)*i.v*s*1.05,l=r+Math.sin(i.a)*i.v*s*1.25-70*s+a*a*46;if(l>B+20)continue;e.save();e.translate(c,l);e.rotate(i.a+(z?0:a*i.w));e.fillStyle=i.c;e.strokeStyle=o;e.lineWidth=2;e.beginPath();i.k===0?e.rect(-i.z,-i.z*.55,i.z*2,i.z*1.1):i.k===1?(e.moveTo(-i.z,i.z*.7),e.lineTo(i.z,i.z*.7),e.lineTo(0,-i.z)):e.ellipse(0,0,i.z*.8,i.z*.5,0,0,7);e.closePath();e.fill();e.stroke();e.restore()}};const Z=(e,t,n=0)=>`<div class="prm-say prm-p" style="${t};--w:${n}s">${e}</div>`,at=()=>`<canvas class="prm-seal prm-hit" width="300" height="300" style="--w:.62s"></canvas>`,ot=()=>{const t=e(`.prm-seal`,U);if(t)Q.drawSeal(t.getContext(`2d`),P)};const st=Math.max(1.12,B/520),ct=312*st,lt=(e=P)=>`<img class="prm-room" src="${Q.roomURL(e)}" alt="" style="width:${i(390*st)}px;height:${i(520*st)}px;left:${i(195-195*st)}px">`;const g=()=>{const t=[0,2,3,4,6,8,10,13][P],a=r((B-246)*.8,330,378),o=a*1.25,c=58+Math.max(0,B-58-o-168)*.45,u=_(t).map((e,n)=>{const r=n<6?0:1,i=Math.min(6,t-r*6),a=n-r*6,o=r?128:V?150:172;return{n:e,H:o,k:n,x:t<3?[62,326][a]:195+(a-(i-1)/2)*(330/Math.max(3,i))+(r?14:0),y:B+(r?-46:28),at:.1+n*7%t*.05,fy:160,hop:P>3?5:0,nos:1,wave:P>4&&n%2,row:r}}).sort((e,t)=>t.row-e.row);const d=[,`저 사람 이름이 뭐였지?`,`처음엔 여섯 명이었는데!`,`우리 팀장님이래요!`,`고객사가 또 늘었대요!`,`계열사에서도 오셨어요!`,`의자부터 바꿔 드려!`,``][P];if(P===7){const t=V?214:258;return{ms:3200,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="#4aa3dd"/><path d="M0 ${i(t+40)}H390V${B}H0Z" fill="#7cc4ea"/>${O(-24,t-70,130)}${O(276,t-110,130)}${O(260,t+90,170)}${O(-40,t+130,150)}${se(`prm-fly`,.1,T(300,V?92:104,.62,0,ee(F,I.no)),``)}<path d="M36 ${t+158}H354V${B}H36Z" fill="${F.d}"/>${$(`M24 ${t+156}H366V${t+180}H24Z`,`#f6ecd9`)}${n(Math.ceil((B-t)/52)).map(e=>n(6).map(n=>x(58+n*47,t+206+e*52,28,32,3,(e*3+n)%5?`#ffe9a6`:`#61453b`,3)).join(``)).join(``)}${$(`M36 ${t+180}V${B}M354 ${t+180}V${B}`,`none`,4)}`)}
          ${W(`${se(`prm-crane`,.25,`${$(`M84 -20V${t-70}M306 -20V${t-70}`,`none`,5)}${$(`M60 ${t-74}H330`,`none`,10)}${$(`M60 ${t-74}H330`,`none`,4,s)}${T(195,t,1.04,0,Q.PLATE[7](k.to,F))}`)}`)}
          <div class="prm-top"><span class="l-tape orange">${l(oe)} 본사 옥상</span></div><div class="prm-roof prm-p" style="--w:1.1s;top:${t+196}px"><div><p>위 사람을</p><b>${l(k.to)}</b><p>자리에 임명합니다</p></div>${at()}</div>${q()}`,on:()=>{ot();K(.3,()=>M(`drop`));K(.7,()=>{M(`bigburst`);nt(1.2);N(80,30,40)});K(.8,()=>M(`stamp`));const t=e(`.prm-cv`,U),n=u.map(e=>({...e,y:e.y+24,wave:1}));return e=>X(J(t),n,e)}}}return{ms:2700+P*60,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="${P>4?F.l:[``,`#dff1ee`,`#faf4e9`,`#f8f1e2`,`#f4e7d2`][P]}"/>${n(8).map(e=>`<path d="M${e*56-4} 0V${B}" stroke="#ffffff" stroke-opacity=".55" stroke-width="16"/>`).join(``)}<path d="M0 ${B-74}H390V${B}H0Z" fill="${[``,`#b9d5cf`,`#eedbb5`,`#c9a980`,`#d3a56e`,`#c94a3d`,`#cdc1b9`][P]}"/>${$(`M-6 ${B-74}H396`,`none`,4)}${P===5?$(`M-6 ${B-66}H396M-6 ${B-8}H396`,`none`,3,s):``}`)}
        <div class="prm-top"><span class="l-tape">${l(oe)} 게시판</span></div>
        <div class="prm-doc prm-drop" style="--w:.02s;top:${i(c)}px;left:${i(195-a/2)}px;width:${i(a)}px;height:${i(o)}px"><img src="${Q.decoURL(P,F)}" alt=""><div class="prm-doc1"><div class="prm-dh"><span>입사 ${v()}일째</span><span>${l(oe)}</span></div><h2>인사 발령</h2><div class="prm-ft"><s>${l(k.from)}</s><i></i><b style="font-size:${Q.fitZ(k.to,216,46)}px">${l(k.to)}</b></div><p class="prm-as">위 사람을 이 자리에 임명합니다.</p><p class="prm-jk"><em>발령 사유</em>${l(re(k))}</p><div class="prm-at"><p>새 자리<b>${I.no}층</b><span>${l(I.room)}</span></p>${at()}</div></div></div>
        ${q()}${Z(d,P<3?`left:16px;bottom:`+(V?136:164)+`px`:P%2?`left:14px;bottom:`+(V?128:154)+`px`:`right:14px;bottom:`+(V?128:154)+`px`,1.02)}`,on:()=>{ot();K(.04,()=>M(`page`));K(.74,()=>{M(`stamp`);nt(1);N(30+P*10)});K(1.05,()=>M(`pop`,.6));const t=e(`.prm-cv`,U);return e=>X(J(t),u,e)}}};const b=()=>{const t=+L.no,c=+I.no,u=[0,1.05,1.1,1.2,1.35,1.6,1.55,1.9][P],d=e=>Math.round(t+(c-t)*m((e-.1)/u)),f=`<div class="prm-led l-dark"><small>${l(k.from)}<br>${L.no}층에서</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l10 16H2Z" fill="#ff9d2b" stroke="${a}" stroke-width="2.500" stroke-linejoin="round"/></svg><b><u>${L.no}</u>층</b></div>`,h=`<div class="prm-cap l-dark prm-p" style="--w:${u*.72}s"><small>새 자리</small><b>${l(I.room)}</b></div>`,g=(e,t=-3)=>`<div class="prm-sign" style="${e};--r:${t}deg">${l(R.sign)}</div>`;const v=(t,n)=>{const r=e(`.prm-led u`,U),a=e(`.prm-tall`,U);let o=-1,s=0;K(.05,()=>M(`swing`));K(u+.1,()=>{M(`noti`);N(30)});return e=>{const l=z?c:d(e);if(l!==o){o=l;r.textContent=l;if(performance.now()-s>70){s=performance.now();M(`tick`,.5)}}if(a)a.style.transform=`translateY(${i((z?1:m((e-.1)/u))*n-n)}px)`;t?.(e)}};const y=B-(V?128:150),b=r(B*.36,226,300),w=1e3*(u+.9),E=(e=``,t=P===2?`#855f51`:F.d,n=P===2?s:F.m)=>W(`${x(-10,48,26,B,0,t,4)}${x(374,48,26,B,0,t,4)}${$(`M-6 ${y+22}H396V${B+6}H-6Z`,`#62463c`,4)}${$(`M-6 ${y+22}H396V${y+34}H-6Z`,n,4)}${$(`M-6 48H396V128H-6Z`,`#503931`,4)}${e}`),D=e=>({d:k.look0,x:178,y:y+34,H:b,...e}),O=e=>{const t=B*2.3;return`<div class="prm-tall" style="height:${i(t)}px"><svg viewBox="0 0 390 ${i(t)}" width="390" height="${i(t)}" aria-hidden="true">${te[e](t)}</svg></div>`},A=B*1.3;if(P===1){const t=B-120,a=V?330:400,o=8,s=292/o,l=(t-a)/o,d=`M20 ${t}${n(o).map(e=>`v${i(-l)}h${i(s)}`).join(``)}V${B+9}H20Z`,m=V?168:200;return{ms:w,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="#eaf3f2"/><path d="M0 ${a-20}H390V${B}H0Z" fill="#d5e8e4"/>${x(30,t-262,116,236,4,`#c5b8af`,5)}${$(`M88 ${t-260}V${t-28}`,`none`,4)}${$(d,`#fdfaf5`,4.5)}${n(o).map(e=>`<path d="M${i(24+e*s)} ${i(t-(e+1)*l+7)}h${i(s-6)}" stroke="${F.m}" stroke-width="7"/>`).join(``)}${x(312,a,90,B,0,`#fdfaf5`,4.5)}${$(`M34 ${t-74}L330 ${i(a-78)}H396`,`none`,9)}${$(`M34 ${t-74}L330 ${i(a-78)}H396`,`none`,4,F.m)}${n(5).map(e=>$(`M${i(54+e*68)} ${i(t-76-e*68*(t-a)/296)}v${V?60:72}`,`none`,4)).join(``)}<text x="350" y="${a+62}" text-anchor="middle" class="prm-no" fill="${F.d}">${c}층</text>`)}${q()}${g(`left:40px;top:${i(t-220)}px;width:96px`,-4)}${f}${h}`,on:()=>{const n=e(`.prm-cv`,U);return v(e=>{const i=z?1:r((e-.05)/(u+.1),0,1),a=i*o,c=Math.min(o,Math.floor(a)),d=a-c;Y(J(n),{d:k.look0,H:m,x:34+Math.min(o,c+p(d*1.6))*s+(i>=1?14:0),y:t-Math.min(o,c+(d>.3?1:d/.3))*l+(i>=1?0:-Math.sin(d*3.14)*9),nos:1},1)})}}}if(P===2){const t=[{n:5,x:66,y:y+6,H:b*.82,k:1},{n:11,x:330,y:y+4,H:b*.86,k:2},{n:3,x:128,y:y-8,H:b*.74,k:3},{n:9,x:268,y:y-6,H:b*.76,k:4}];return{ms:w,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="#f6ecd8"/>${x(28,140,334,y-116,4,`#efdebc`,4)}${n(4).map(e=>$(`M${112+e*56} 142V${y+20}`,`none`,3,`#c9bdb5`)).join(``)}${$(`M34 ${y-118}H356`,`none`,12)}${$(`M34 ${y-118}H356`,`none`,5,`#f3c14b`)}`)}${E()}${q()}${g(`right:26px;top:150px;width:112px`,4)}${Z(`조금만 더 들어가 주세요`,`left:22px;top:`+(V?206:250)+`px`,.35)}${f}${h}`,on:()=>{const n=e(`.prm-cv`,U);return v(e=>{const i=J(n),a=z?0:Math.sin(e*9)*2.4*r(1.3-e,0,1);i.save();i.translate(0,a);X(i,t,9+e);Y(i,D({x:196}),9+e);i.restore()})}}}if(P===5){const t=104,n=V?132:150,r=_(15).filter(e=>e!==1).slice(1);return{ms:w,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="#f3e3cc"/>`)}${q()}${W(`${$(`M${130} 0V${B}M260 0V${B}`,`none`,5)}`)}${Z(`사장님! 축하드려요!`,`left:12px;top:`+(V?262:330)+`px`,.3)}${Z(`점심은 어디서 드세요?`,`right:12px;top:`+(V?420:520)+`px`,.75)}${f}${g(`left:134px;top:${V?156:178}px;width:122px`,-2)}${h}`,on:()=>{const i=e(`.prm-cv`,U);return v(e=>{const a=J(i),s=(z?1:m((e-.1)/u))*n*4;a.lineJoin=`round`;a.strokeStyle=o;let c=0;for(const i of[13,273])for(let o=-5;o<8;o++){const l=60+o*n+s,u=r[((o*2+(i>99?1:0))%r.length+r.length)%r.length];c++;if(l>B||l<-n)continue;a.fillStyle=c%3?`#cfe9f4`:`#ffe9a6`;a.lineWidth=5;a.beginPath();a.rect(i,l,t,n-26);a.fill();a.save();a.clip();Y(a,{n:u,x:i+t/2,y:l+n+16,H:n*1.02,wave:1,k:c*1.7,nos:1,hop:4},9+e);a.restore();a.beginPath();a.rect(i,l,t,n-26);a.stroke();a.fillStyle=F.m;a.lineWidth=4;a.beginPath();a.rect(i-6,l+n-28,t+12,10);a.fill();a.stroke()}const l=y+26,d=V?206:244;a.fillStyle=`#bcaca2`;a.fillRect(132,0,126,B);a.fillStyle=`#f9f2e4`;a.lineWidth=6;a.beginPath();a.rect(134,l-d-44,122,d+44);a.fill();a.stroke();Y(a,{d:{...k.look0},x:190,y:l,H:d*.84,nos:1},9+e);a.lineWidth=6;a.beginPath();a.rect(134,l-d-44,122,d+44);a.stroke();a.fillStyle=F.m;a.lineWidth=4;for(const e of[l-d-58,l]){a.beginPath();a.rect(126,e,138,16);a.fill();a.stroke()}a.lineWidth=5;a.beginPath();a.moveTo(195,0);a.lineTo(195,l-d-58);a.stroke()})}}}if(P===7){const t=V?196:236,n=y-6,i=r(B*.27,176,236);return{ms:w,html:`${O(7)}<div class="prm-lift">${W(`${$(`M120 ${t+34}L96 ${n}M262 ${t+34}L294 ${n}`,`none`,5)}${T(188,t,1.22,0,ee(F,I.no))}${x(66,n,258,26,8,F.m,5)}${$(`M74 ${n+17}H316`,`none`,5,F.d)}${$(`M96 ${n+2}V${n-58}H294V${n+2}`,`none`,5)}`)}${q()}</div>${g(`left:6px;top:${t+62}px;width:92px`,-4)}${f}${h}`,on:()=>{const t=e(`.prm-cv`,U);return v(e=>Y(J(t),{d:k.look0,x:186,y:n+6,H:i,nos:1},9+e),A)}}}const j=P===3?Q.mateOf().slice(0,2).map((e,t)=>({n:e,x:[72,318][t],y:y+10,H:b*.82,k:t,at:.1+t*.12,fx:t?90:-90})):P===4?[]:[];const ne=P===6?`<g>${x(296,y-236,62,92,10,`#fbf7ef`,5)}${C(327,y-190,23,s,5)}<text x="327" y="${y-182}" text-anchor="middle" class="prm-bt88" fill="${a}">88</text></g>`:``;return{ms:w,html:`${O(P)}${E(`${$(`M130 130V`+(y+20)+`M262 130V`+(y+20),`none`,5,P===6?`#f7eedc`:`#62463c`)}${ne}`)}${q()}${g(P===3?`left:138px;top:150px;width:116px`:P===4?`left:24px;top:150px;width:100px`:`left:26px;top:150px;width:98px`,P===3?-2:-4)}${P===3?Z(`오늘부터 잘 부탁드립니다...`,`right:22px;top:`+(V?236:300)+`px`,.55):``}${f}${h}`,on:()=>{const t=e(`.prm-cv`,U);return v(e=>{const n=J(t);X(n,j,e);Y(n,D(P===6?{x:168}:{x:195}),9+e)},A)}}};const ut=()=>{j.fresh?.();const t=z?0:.34,n=V?128:142,i=B-n-(V?34:52),a=r(B*.455,296,400)*(P===7?.92:1),o=P===7?195:206,c=i-a*.55,u=Q.mateOf(),d=ae.call||{};const p=P>2?P===3?u.slice(0,2):P<6?u.slice(0,y(P).seats):u.slice(0,5):[],m=P===3?[[58,4,.66],[348,4,.66]]:[[52,-18,.56],[350,-18,.56],[112,-40,.48],[298,-40,.48],[22,-50,.46]],h=p.map((e,n)=>({n:e,x:m[n][0],y:i+m[n][1],H:a*m[n][2],k:n,at:t+.3+n*.1,fx:m[n][0]<195?-150:150,hop:P>3?4:0,wave:P>4})).sort((e,t)=>e.y-t.y);const g=[0,92,98,104,112,122,132,214][P],_=Q.put(`c`+P,P===7?195:64,i-(P===7?2:16),P===7?a*.86:g),v=P<5?Q.put(`d`+P,322,i-34,190):``,b=P===5?$(`M${195-190} ${B}L${195-70} ${ct}H${195+70}L${195+190} ${B}Z`,`#d9483f`)+$(`M${195-172} ${B}L${195-60} ${ct}M${195+172} ${B}L${195+60} ${ct}`,`none`,4,s):``;const x=P===6?se(`prm-pop`,t+.5,T(o+4,i-a*1.02,V?.8:1,0,$(`M0 -56V60`,`none`,6)+$(`M-130 -14Q-112 -84 0 -88Q112 -84 130 -14Q98 -32 65 -14Q32 -32 0 -14Q-32 -32 -65 -14Q-98 -32 -130 -14Z`,F.m)+$(`M0 -88Q-36 -60 -65 -14M0 -88V-14M0 -88Q36 -60 65 -14`,`none`,3)),ce(o,i-a)):``;const C=P===7?`저기요, 거기 처음 보는 분.<br><b>앗, 회장님!</b>`:d.guard||``,w=Q.fitZ(k.to,246,44);return{ms:1e3*(t+2.4+P*.08),html:`${lt()}${W(`${b}${v}${P===7?``:_}${P===7?se(`prm-pop`,t+.1,_,ce(195,i-60)):``}`)}${q()}${W(x)}
        <div class="prm-plate prm-hang" style="--w:${t}s"><h1 class="l-plate orange"><b class="l-duo" data-t="${l(k.to)}" style="font-size:${w}px">${l(k.to)}</b></h1><span class="l-tape">${I.no}층 · ${l(I.room)}</span></div>
        ${C?Z(C,`${P%2?`left`:`right`}:12px;top:${V?164:182}px`,t+.85):``}
        <div class="prm-dl l-dark" style="height:${n}px">${D(k).map(([e,n,r,i],a)=>`<div class="prm-p" style="--w:${t+.35+a*.16}s"><span>${e}</span>${n?`<s>${n}</s><i></i>`:``}<b class="${i===1?`big`:``}">${r}</b></div>`).join(``)}</div><p class="prm-pp" style="--pp:${n+16}px">${l(R.paper)}</p>`,on:()=>{const n=e(`.prm-cv`,U);let s=0;const l=e(`.prm-dl b.big`,U),u=nf(k.pow1);if(!z)K(0,()=>M(`swing`));K(t,()=>{M(`popper`);SND.sting?.(`promo`);if(P>4)M(`bigburst`);nt(P>1?1.2:.4);N(60,30,60)});K(t+.95,()=>{M(`power`);N(30)});return e=>{const d=J(n),p=e-t,m=z?1:.3+.7*f(p/.3,2.2);if(p<0&&!z){Y(d,{d:k.look0,x:o,y:i,H:a*.72},9);return}X(d,h.filter(e=>e.k!==1),e);const g=P===7&&!z?8+Math.sin(e*2.6)*6:0;Y(d,{d:k.look1,x:o,y:i-g,H:a*m,pose:e=>p<1.1?DOLL.at(`cheer`,r(p/1.1,0,.999)):DOLL.IDLE,hop:p<1.2?9:0},e+1);X(d,h.filter(e=>e.k===1),e);it(d,p-.02,o,c);if(!z&&p>.4&&p<1.05)l.textContent=nf(Math.round(k.pow0+(k.pow1-k.pow0)*((p-.4)/.65)**2));else if(p>=1.05&&!s){s=1;l.textContent=u;l.animate?.([{transform:`scale(1.35)`},{transform:`scale(.96)`},{transform:`none`}],{duration:z?1:240})}}}}};const dt=()=>{const t=E(k),n=V?176:196,a=372,o=Q.thing(`d`+P),s=o?o.h*a/o.w:140,c=B-n-s+(V?34:26),u=c+(P===2?s*.33:0),d=r((u-146)/1.38,178,244),f=V?104:146,p=V?78:90,m=Q.mateOf(),h=P===3&&m.length>1,g=(e,t,n,r,a=``)=>`<div class="prm-it prm-put ${a}" style="left:${i(t-n/2)}px;top:${i(u+8-n)}px;width:${n}px;height:${n}px;--w:${r}s">${e}</div>`;const _=h?[{n:m[0],x:82,y:u+40,H:d*.82,at:.1,fx:-160,hop:3},{n:m[1],x:308,y:u+40,H:d*.82,at:.4,fx:160,hop:3,k:2}]:[];return{ms:2900+P*50,html:`${lt()}${q()}${W(`${Q.put(`d`+P,195,c+s,a)}`)}
        <div class="prm-plate prm-hang prm-pl2" style="--w:0s"><h1 class="l-plate ${P===1?`mint`:`orange`}"><b class="l-duo" data-t="${t.big.wait?`새로 생긴 내 것`:`오늘부터 내 것`}">${t.big.wait?`새로 생긴 내 것`:`오늘부터 내 것`}</b></h1></div>
        ${g(t.side[0].pic(p),62,p,.12)}${g(t.side[1].pic(p),328,p,.42)}${g(t.big.pic(f),195,f,.74,`big`)}
        <div class="prm-sh" style="height:${n}px"><div class="prm-bg prm-p" style="--w:.95s"><h2>${l(t.big.name)}</h2><p${t.big.wait?` class="prm-wt"`:``}>${t.big.wait?`<em>${t.big.wait}</em>`:``}${l(t.big.line)}</p></div><div class="prm-sd">${t.side.map((e,t)=>`<div class="prm-p" style="--w:${.2+t*.3}s"><b>${l(e.name)}</b><span>${e.val}</span></div>`).join(``)}</div></div>`,on:()=>{K(.24,()=>M(`put`));K(.54,()=>M(`put`));K(.88,()=>{M(`rare`);nt(.8);N(40,20,40)});const t=e(`.prm-cv`,U),n=u+34;return e=>{const r=J(t);X(r,_.slice(0,1),e);Y(r,{d:k.look1,x:195,y:n,H:d,nos:1,hop:e>.85&&e<1.9?12:0},e+1);X(r,_.slice(1),e)}}}};const en=()=>{j.fresh?.();et=true;H.classList.add(`rk-last`);const t=E(k),n=Q.ownOf(k,ae.big?.name||``),a=P>=Q.TOP,o=y(P+1),s=CAREER?.terms,c=window.PWR&&!S.power?.seen?.[P],u=c?`첫 출근하기`:(ae.big?.button||`확인`).replace(/"/g,``),f=typeof openTalk===`function`;const p=150,m=27+23*ne(n.map(e=>e[1])),h=B-12-p-m-100,g=r(h*.74,150,300),_=B-p-m-106,v=Q.goodSec(k);const b=a?`<div class="prm-dr prm-dr7">${Q.icon(`rec`,60)}</div><div class="prm-nx"><small>다음 이야기</small><b>${s?s.name:`오른팔`}</b><p>${s?`한 번 더 할 때마다 공격, 체력, 방어 +${Math.round(s.per*100)}%`:`가장 믿는 사람을 옆에 세워요`}</p></div>`:`<div class="prm-dr"><img src="${Q.roomURL(P+1)}" alt=""><i></i></div><div class="prm-nx"><small>${Q.FL[P+1].no}층, 다음 문</small><b>${d(o.name)} 되면</b><p>${l(TMD.text.main.nextShort[P+1])}</p></div><div class="prm-ni">${Q.icon(o.thing.id,58)}</div>`;return{ms:0,html:`<div class="rk-page prm-page">${lt()}${q()}
        <button class="l-x prm-x" data-k="out" aria-label="닫기"></button>
        <div class="prm-tt">${P===4?`<small>부장님: "${l(window.GAMENAME?.promo4Say||`본부장님, 퇴근하세요!`)}"</small>`:V?``:`<small>오늘부터</small>`}<h1 class="l-duo" data-t="${l(k.to)}" style="font-size:${Q.fitZ(k.to,262,42)}px">${l(k.to)}</h1></div>
        <div class="prm-pw l-dark" style="top:${i(r(_-g*.62-122,62,132))}px"><small>전투력</small><s>${nf(k.pow0)}</s><b style="font-size:${Q.fitZ(nf(k.pow1),128,34)}px">${nf(k.pow1)}</b><p>공격, 체력, 방어 <em>${ST.PROMO}배</em></p>${v?`<p>같은 적 ${k.sec0.toFixed(1)}초 <i></i> <em>${k.sec1.toFixed(1)}초</em></p>`:``}</div>
        <div class="prm-own l-paper" style="bottom:${p+88}px;height:${m}px"><ul>${n.map(([e,t])=>`<li>${/^새 장비 칸/.test(t)&&k.slots?.length?`<img src="${w(k.slots[0])}" alt="">`:Q.icon(e,20)}<span>${l(t)}</span></li>`).join(``)}</ul></div>
        <div class="prm-next l-paper" style="bottom:${p-8}px">${b}</div>
        <div class="prm-go"><button class="l-btn big prm-cta" data-k="big">${l(u)}</button></div>
        <div class="prm-row"><button class="l-btn sm" data-k="photo">사진 찍기</button><button class="l-btn sm" data-k="save">발령장</button><button class="l-btn sm" data-k="room">${window.ROOM?`새 자리로 가기`:`싸움으로 돌아가기`}</button></div></div>`,on:()=>{M(`unlock`);const t=e(`.prm-cv`,U),n=Q.mateOf().slice(0,P<3?0:y(P).seats),i=n.map((e,t)=>({n:e,x:[232,26,282,330,368][t],y:_-[12,20,24,26,28][t],H:g*[.62,.58,.54,.5,.48][t],k:t,hop:0})).reverse();e(`.prm-cta`,U).dataset.talk=f?1:0;return e=>{const n=J(t);X(n,i.filter(e=>e.k),9+e);Y(n,{d:k.look1,x:112,y:_+4,H:g,pose:()=>e%5>3.6?DOLL.at(`cheer`,r((e%5-3.6)/1.1,0,.999)):DOLL.IDLE},9+e);X(n,i.filter(e=>!e.k),9+e)}}}};const tn=[g,b,ut,dt,en],nn=()=>{clearTimeout(le);tt.splice(0).forEach(clearTimeout)};const rn=e=>{nn();if(!H.isConnected||et)return;G=Math.min(e,tn.length-1);const n=tn[G]();H.dataset.cut=G+1;t(`.prm-pips i`,H).forEach((e,t)=>e.className=t<G?`done`:t===G?`on`:``);U.innerHTML=`<div class="prm-cut">${n.html}</div>`;ue=performance.now();de=null;de=n.on?.()||null;if(n.ms)le=setTimeout(()=>PPROMO.hold||rn(G+1),z?Math.max(1900,n.ms):n.ms)};(function t(n){if(!H.isConnected)return;requestAnimationFrame(t);if(!document.hidden&&!e(`.rk-ct`))de?.(Math.max(0,n-ue)/1e3)})(performance.now());const an=[],on=new MutationObserver(e=>{if(!H.isConnected)return on.disconnect();for(const t of e)for(const e of t.addedNodes){if(e.nodeType!==1||e===H||!e.isConnected)continue;if(e.id===`it-strip`)an.push(e.outerHTML);if(e.classList.contains(`full`)&&!e.classList.contains(`rk-ct`)&&H.compareDocumentPosition(e)&4)document.body.insertBefore(e,H)}});on.observe(document.body,{childList:true});const sn=()=>{if(!H.isConnected)return;nn();on.disconnect();H.remove();if(A===H)A=null;j.done?.();const t=an.at(-1);if(t){const n=performance.now(),r=()=>{if(performance.now()-n>9e4)return;if(e(`.full,.pwr-ov`))return setTimeout(r,500);e(`#it-strip`)?.remove();document.body.insertAdjacentHTML(`beforeend`,t);const i=document.body.lastElementChild;setTimeout(()=>i.remove(),3600)};setTimeout(r,700)}};H.onclick=e=>{if(e.target.closest(`.prm-ph`))return;if(e.target.closest(`[data-skip]`)){M(`tap`);return rn(tn.length-1)}if(!et)return performance.now()-ue>160&&rn(G+1);const t=e.target.closest(`[data-k]`)?.dataset.k;if(!t||performance.now()-ue<320&&e.isTrusted)return;if(t===`photo`)return ie(k,H,e=>Q.act(e,P,sn));Q.act(t,P,sn)};e(`.x`,H).onclick=t=>{t.stopPropagation();const n=e(`.prm-ph`,H);n?n.shut():et?sn():rn(tn.length-1)};rn(0);return H}const ne=e=>{const t=ne.cx||=document.createElement(`canvas`).getContext(`2d`);t.font=`14px LB,sans-serif`;let n=1,r=0;for(const i of e){const e=t.measureText(i).width+28;if(r&&r+12+e>334){n++;r=e}else r+=(r?12:0)+e}return n};const re=e=>{const t=RANKX.FL[e.r].joke;return(Array.isArray(t)?t[Math.max(0,e.job)]:t).replace(/^승진 사유: /,``)};const M=900,N=1200;function P(e,t,n,r){const i=RANKX,a=t.r,s=i.colOf(a,t.job,t.team),c=i.imgOf(i.roomURL(a)),l=34,u=M-l*2,d=800,f=124;e.lineJoin=`round`;e.textBaseline=`alphabetic`;e.fillStyle=s.m;e.fillRect(0,0,M,N);e.fillStyle=s.d;e.fillRect(0,N-26,M,26);e.strokeStyle=o;e.lineWidth=12;e.strokeRect(6,6,M-12,N-12);e.fillStyle=`#fffdf6`;e.fillRect(l,l,u,N-l*2-14);e.lineWidth=7;e.strokeRect(l,l,u,N-l*2-14);const p=(t,n,r,i,a,o=`center`,s=`LB`)=>{e.textAlign=o;e.fillStyle=a;let c=i;e.font=`${c}px ${s},sans-serif`;while(e.measureText(t).width>u-60&&c>20)e.font=`${--c}px ${s},sans-serif`;e.fillText(t,n,r)};p(`여섯칸 · 승진 기념`,l+26,96,36,`#342520`,`left`);p(`${i.FL[a].no}층`,l+u-26,96,36,s.t===`#ffffff`?s.d:`#342520`,`right`);e.save();e.beginPath();e.rect(l,f,u,d);e.clip();const m=u/390*1.08;if(c.naturalWidth)e.drawImage(c,M/2-195*m,f+d-520*m+20,390*m,520*m);else{e.fillStyle=s.l;e.fillRect(l,f,u,d)}const h=f+d-44,g=560,_=a===7?450:430;const b=t=>r&&i.mateOf().slice(0,a<3?0:Math.min(4,y(a).seats)).forEach((n,r)=>{if(r===1!==t)return;const a=[142,772,236,690][r],o=h-[6,6,30,30][r];i.shade(e,a,o,74);TEAMS.person(e,n,{x:a,y:o,H:[360,360,300,300][r],p:DOLL.at(`cheer`,.3)})});b(false);i.shade(e,_,h,g*.24);const x=i.dollAt(e,n,_,h,g,DOLL.IDLE,0);b(true);e.restore();e.lineWidth=7;e.strokeStyle=o;e.strokeRect(l,f,u,d);const C=f+d,w=`출근 ${t.shot?.day||v()}일 만에 ${t.to}`;e.textAlign=`center`;let T=74;e.font=`${T}px LT,LB,sans-serif`;while(e.measureText(w).width>u-80)e.font=`${--T}px LT,LB,sans-serif`;e.lineWidth=16;e.strokeStyle=`#342520`;e.strokeText(w,450,C+96);e.fillStyle=`#ffd94d`;e.fillText(w,450,C+96);p(`전투력 ${nf(t.pow0)} → ${nf(t.pow1)}`,450,C+154,36,`#342520`);e.font=`30px LB,sans-serif`;const E=i.wrapB?i.wrapB(re(t),26):[re(t)];E.slice(0,1).forEach(e=>p(E.length>1?re(t):e,450,C+204,28,`#796557`));const D=document.createElement(`canvas`);D.width=D.height=300;i.drawSeal(D.getContext(`2d`),a);e.save();e.translate(l+u-118,f+118);e.rotate(.14);e.fillStyle=`#fffdf6`;e.beginPath();e.arc(0,0,100,0,7);e.fill();e.lineWidth=6;e.strokeStyle=o;e.stroke();e.drawImage(D,-78,-78,156,156);e.restore();return x&&!!c.naturalWidth}const F=e=>new Promise((t,n)=>{try{e.toBlob(e=>e&&e.size>2e4?t(e):n(Error(`빈 그림`)),`image/png`)}catch(e){n(e)}});const I=async(e,t)=>{try{return[await F(t),false]}catch{const t=S.rank.at[e.r]||{};return[await F(await RANKX.clean(e.r,{...t,look:e.look1,head:t.head},M,N,(t,n)=>{P(t,e,n.look,false)})),e.r>2&&RANKX.mateOf().length>0]}};function L(t,n,{fresh:a=false,act:o}={}){const s=RANKX,c=t.r,u=document.body.offsetHeight||844,d=r((u-250)*.75,270,338);n.insertAdjacentHTML(`beforeend`,`<div class="prm-ph${a?` prm-new`:``}"><div class="prm-ph1" style="width:${i(d)}px;height:${i(d*4/3)}px"><canvas width="${M}" height="${N}"></canvas></div><p class="prm-pm" role="status">${a?`<b>찰칵!</b> 승진 기록에 남겼어요.<br>커리어의 발령장 모음에서 다시 볼 수 있어요.`:`<b>${l(t.to)}</b> 되던 날의 사진이에요.`}</p><div class="prm-pb"><button class="l-btn mid mint" data-p="file">사진 저장</button>${o&&typeof openTalk===`function`&&window.SOCIAL_ON!==false?`<button class="l-btn sm" data-p="brag">알리기</button>`:``}<button class="l-btn sm" data-p="shut" data-x="1">닫기</button></div>${a?`<i class="prm-fl"></i>`:``}</div>`);const f=n.lastElementChild,p=e(`canvas`,f),m=e(`.prm-pm`,f);f.shut=()=>{f.remove();o||n.remove()};const h=e=>{if(!f.isConnected)return;const n=p.getContext(`2d`);n.setTransform(1,0,0,1,0,0);n.clearRect(0,0,M,N);if(!P(n,t,s.okLook(t.look1,c),true)&&e)setTimeout(()=>h(e-1),120);else f.classList.add(`done`)};Promise.all([`LB`,`LT`,`BH`].map(e=>document.fonts.load(`40px ${e}`,`승진 0`))).catch(()=>{}).then(()=>{h(40);setTimeout(()=>h(0),500)});let g=false;f.onclick=async e=>{e.stopPropagation();const n=e.target.closest(`[data-p]`)?.dataset.p;if(!n||g)return;s.fx(`tap`);if(n===`shut`)return f.shut();if(n===`brag`)return o(`brag`);g=true;try{const[e,n]=await I(t,p),r=URL.createObjectURL(e),i=document.createElement(`a`);i.href=r;i.download=`승진-${t.to.replace(/\s/g,`-`)}.png`;document.body.append(i);i.click();i.remove();setTimeout(()=>URL.revokeObjectURL(r),4e3);S.rank.saved={name:i.download,size:e.size};m.innerHTML=`<b>사진을 저장했어요.</b>`+(n?`<br>여기서는 팀원 없이 나만 담겨요.`:``);s.fx(`check`)}catch{m.innerHTML=`여기서는 파일로 내려받을 수 없어요.<br>승진 기록에는 그대로 남아 있어요.`}finally{g=false}};return f}function ie(e,t,n){const r=S.rank.at[e.r];e.shot||={day:v()};if(r){r.film||=e;r.film.shot=e.shot;r.photo=e.shot}RANKX.fx(`shutter`);BUS.emit(`ui`);return L(e,t,{fresh:true,act:n})}const R=e=>!!(S.rank.at[e]?.photo&&S.rank.at[e]?.film);function ae(t){if(!R(t))return null;document.body.insertAdjacentHTML(`beforeend`,`<div class="full pr prm-pv" role="dialog" aria-label="승진 사진"><i class="x" style="display:none"></i></div>`);const n=document.body.lastElementChild;L(S.rank.at[t].film,n);e(`.x`,n).onclick=e=>{e.stopPropagation();n.remove()};return n}window.PPROMO={film:j,photo:ae,has:R,perksOf:E,deltas:D,hold:false}})();
};
// p-stopby.js
window.__D23.rest[77]=()=>{
;(()=>{"use strict";const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=()=>window.SAVE?.now?SAVE.now():Date.now();const r=e=>{try{window.SND?.fx?.(e)}catch{}};const i=e=>String(e).replace(/을\(를\)|이\(가\)|은\(는\)|과\(와\)|\(으\)로/g,(e,t,n)=>{const r=[...n.slice(0,t)].reverse().find(e=>e>=`가`&&e<=`힣`);const i=r?(r.charCodeAt(0)-44032)%28:0;if(e===`(으)로`)return i&&i!==8?`으로`:`로`;return e[i?0:2]});const a=[{id:`pocha`,name:`포장마차`,tag:`어묵 국물`,rank:0,role:`def`,art:`cut/stopby/pocha.webp`,shortEff:`월요일 최대 체력 +12%`,cutWin:`김이 모락모락 나는 어묵 국물 한 컵. 월요일 아침까지 속이 든든하다.`,cutLose:`지친 날엔 뜨거운 국물이 최고다. 월요일엔 조금 더 버틸 수 있다.`,monLine:`어제 어묵 국물이 아직 든든하다.`},{id:`stationery`,name:`문구점`,tag:`새 볼펜`,rank:0,role:`atk`,art:`cut/stopby/stationery.webp`,shortEff:`첫 싸움 B기술 들고 시작`,cutWin:`잘 나오는 볼펜 하나를 골랐다. 월요일 첫 일감이 술술 풀릴 기분이다.`,cutLose:`새 노트를 챙겼다. 다음 주엔 첫 단추부터 다르게 꿰어 보자.`,monLine:`어제 산 새 볼펜이 손에 착 감긴다.`},{id:`mate`,name:`동료와 한 잔`,tag:`동료 약속`,rank:0,role:`ally`,art:`cut/stopby/mate.webp`,shortEff:`화요일까지 동료가 함께`,cutWin:`{mate}과(와) 한 잔 기울였다. "화요일까진 제가 옆에서 거들어 드릴게요!"`,cutLose:`{mate}이(가) 어깨를 토닥였다. "다음 주 화요일까진 제가 같이 버텨 드릴게요."`,monLine:`어제 같이 야식 먹은 {mate}이(가) 화요일까지 거들어 준다.`},{id:`conv`,name:`편의점`,tag:`1+1 야식`,rank:0,role:`loot`,art:`cut/stopby/conv.webp`,shortEff:`골드 조금 · 든든한 야식`,cutWin:`원 플러스 원 삼각김밥과 골드 한 줌. 소소한 수확에 발걸음이 가볍다.`,cutLose:`편의점 불빛이 괜히 반갑다. 원 플러스 원 간식과 골드 한 줌을 챙겼다.`,monLine:`어제 편의점에서 챙긴 간식이 아직 가방에 있다.`},{id:`comic`,name:`만화방`,tag:`밀린 신간`,rank:1,role:`flow`,art:`cut/stopby/comic.webp`,shortEff:`의욕 속도 ↑ · 다시 고르기 +1`,cutWin:`밀린 신간을 끝까지 읽었다. 머리가 환기돼 다음 주 기술도 잘 고를 것 같다.`,cutLose:`만화책 한 권에 속이 좀 풀렸다. 다음 주엔 고를 기회도 한 번 더 생긴다.`,monLine:`어제 만화방에서 본 명대사가 떠올라 의욕이 빨리 찬다.`},{id:`karaoke`,name:`코인 노래방`,tag:`세 곡 열창`,rank:2,role:`atk`,art:`cut/stopby/karaoke.webp`,shortEff:`공격 +1.6% · 치명타 +1.8%`,cutWin:`목청껏 세 곡을 부르고 나왔다. 가슴이 뻥 뚫려 한 방이 더 매서워졌다.`,cutLose:`쌓인 걸 노래로 털어 냈다. 다음 주엔 첫 마디부터 시원하게 지르자.`,monLine:`어제 코인 노래방에서 목을 풀어서 한 방이 더 묵직하다.`},{id:`market`,name:`야시장`,tag:`길거리 주전부리`,rank:3,role:`def`,art:`cut/stopby/market.webp`,shortEff:`받는 피해 감소 · 회복 +6%`,cutWin:`북적이는 야시장에서 떡볶이 한 컵. 사람 온기에 버틸 힘이 생겼다.`,cutLose:`야시장 냄새에 기분이 조금 누그러졌다. 다음 주엔 덜 아프게 넘겨 보자.`,monLine:`어제 야시장에서 먹은 주전부리 덕에 회복이 잘 된다.`},{id:`river`,name:`강변 산책`,tag:`밤바람`,rank:4,role:`flow`,art:`cut/stopby/river.webp`,shortEff:`회피 +2% · 반격 +5%`,cutWin:`강바람을 쐬며 한 바퀴 걸었다. 눈이 맑아져 웬만한 건 쓱 피해질 것 같다.`,cutLose:`강변 벤치에 잠시 앉아 숨을 골랐다. 다음 주엔 받아칠 여유가 생겼다.`,monLine:`어제 강변 밤바람 덕에 몸이 가볍고 반격이 잘 터진다.`}];const o=Object.fromEntries(a.map(e=>[e.id,e]));function s(e={}){const t=window.TMD?.members||[];let n=-1;const r=e.team;if(Array.isArray(r)&&r.length){const e=r.find(e=>typeof e===`number`&&e>=0||e&&typeof e.n===`number`&&e.n>=0);if(typeof e===`number`)n=e;else if(e)n=e.n}if(n<0&&window.TEAMS?.seats){const e=TEAMS.seats().who?.find(e=>e>=0);if(e!=null&&e>=0)n=e}if(n<0&&window.TEAMS?.metN){const t=TEAMS.metN();if(Array.isArray(t)&&t.length){n=t[(e.week||1)%t.length]}}if(n<0&&t.length){n=((e.week||1)*3+2)%t.length}const i=n>=0?t[n]:null;const a=i?.name?String(i.name).trim():`동료`;const o=a.split(` `).slice(-1)[0]||a;return{id:n>=0?n:5,name:o,fullName:a}}function c(e,t){if(!e||!e.isConnected)return false;const n=e.clientWidth||64,r=e.clientHeight||80;const i=Math.max(2,window.devicePixelRatio||1);e.width=Math.round(n*i);e.height=Math.round(r*i);const a=e.getContext(`2d`);if(!a)return false;a.setTransform(i,0,0,i,0,0);a.clearRect(0,0,n,r);try{if(window.TEAMS?.person){const e=TEAMS.person(a,t,{x:n*.5,y:r-3,H:r*.92,p:window.DOLL?.IDLE,_noMood:true});if(e)return true}}catch{}return false}function l(e,t,n){if(!e)return;const r=document.createElement(`img`);if(n)r.className=n;r.src=`rooftop/mate23/hd/people40/${Math.abs(t||0)%40}.webp`;r.alt=`동료`;r.onerror=()=>{if(!r.isConnected||!window.TEAMS?.person)return;const e=document.createElement(`canvas`);if(n)e.className=n;r.replaceWith(e);let i=0;const a=()=>{if(!e.isConnected)return;if(!c(e,t)&&++i<12)setTimeout(a,120)};requestAnimationFrame(a)};e.append(r)}function u(e,t){if(!e||!e.isConnected)return;const n=e.clientWidth||96,r=e.clientHeight||112;const i=Math.max(2,window.devicePixelRatio||1);e.width=Math.round(n*i);e.height=Math.round(r*i);const a=e.getContext(`2d`);if(!a)return;let o=0;const s=()=>{if(!e.isConnected)return;if(window.RIDEMORE22?.scene(e,`happy`,n,r,r*.9))return;a.setTransform(i,0,0,i,0,0);a.clearRect(0,0,n,r);let t=false;try{if(window.EVENING?.hero){t=!!EVENING.hero(a,`happy`,{x:n*.5,y:r-4,H:r*.9})}else if(window.DOLL?.draw&&typeof doll===`function`){t=!!DOLL.draw(a,{...doll(),wp:`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`,back:0,x:n*.5,y:r-4,H:r*.9,p:DOLL.IDLE,breath:0})}}catch{}if(!t&&++o<12)setTimeout(s,130)};requestAnimationFrame(s)}const d={pocha:1,stationery:1,mate:1};const f=`월요일부터 다시 시작할 때 챙겨 가요 (금요일 재도전에는 미적용)`;function p(e){if(e?.win!==false||e.from19===`mon`)return false;const t=typeof S!==`undefined`?S:null;try{if(window.FRIDAY19?.offer?.(t))return true}catch{}return!!t?.week?.friReady19}const m=e=>p(e)?f:``;function h(e={}){const t=Math.max(0,e.rank??(typeof S!==`undefined`?S.r||0:0));const n=!!e.first||e.week===1&&!((typeof S!==`undefined`&&S.week?.clear)>1);if(n){return[o.pocha,o.stationery,o.mate]}const r=a.filter(n=>n.rank<=t&&!(e.win===false&&n.id===`conv`));const i=((e.week||1)*0x9e3779b1^(typeof S!==`undefined`?S.week?.n||0:0)*0x5f356495^t*0x85ebca77)>>>0;let s=i||13579;const c=()=>{s=s+0x6d2b79f5|0;let e=Math.imul(s^s>>>15,1|s);e=e+Math.imul(e^e>>>7,61|e)^e;return((e^e>>>14)>>>0)/4294967296};const l=r.slice();for(let e=l.length-1;e>0;e--){const t=Math.floor(c()*(e+1));[l[e],l[t]]=[l[t],l[e]]}const u=p(e)?l.filter(e=>!d[e.id]):l;const f=u.find(e=>e.rank===t&&t>0);const m=[];if(f)m.push(f);for(const e of[...u,...l]){if(m.length>=3)break;if(!m.includes(e))m.push(e)}return m.slice(0,3)}function g(e,t){if(typeof S===`undefined`)return null;S.week||={v:1};const r=i(e.monLine.replaceAll(`{mate}`,t?.name||`동료`));const a={id:e.id,name:e.name,tag:e.tag,role:e.role,art:e.art,shortEff:e.shortEff,monLine:r,mate:e.id===`mate`?{id:t.id,name:t.name}:null,at:n()};S.week.carry=a;try{window.SAVE?.touch?.(`stopby`)}catch{}try{window.SAVE?.save?.(`stopby`)}catch{}try{window.PDAY?.sync?.()}catch{}return a}function _(){if(typeof S===`undefined`||!S.week?.carry)return null;const e=S.week.carry;const t=e&&o[e.id];if(!t?.art)return null;return e.art===t.art?e:{...e,art:t.art}}function v(){if(typeof S===`undefined`||!S.week)return;if(S.week.carry){S.week.carry=null;try{window.SAVE?.touch?.(`stopby`)}catch{}try{window.SAVE?.save?.(`stopby`)}catch{}try{window.PDAY?.sync?.()}catch{}}}function y(e,t={},n={}){const r=t.carry||null;if(!r||!r.id||e.trial)return false;const a=o[r.id];if(!a)return false;const s=e=>Math.round(e*1e3)/1e3;e.carryId=a.id;e.carryArt=a.art;e.carryTag=r.tag||a.tag;e.carryNote=r.monLine||i(a.monLine.replaceAll(`{mate}`,r.mate?.name||`동료`));e.carryApplied=1;if(a.id===`pocha`){e.mods.maxHp=s((e.mods.maxHp||0)+.12);e.hp=Math.round(e.H*1.07);e._sb={id:`pocha`,until:1}}else if(a.id===`stationery`){const t=(typeof WEEKDATA!==`undefined`?WEEKDATA.skills:[])||[];const n=t.filter(t=>t.g===1&&!(t.open>e.rank));if(n.length){const t=n[(e.seed>>>0)%n.length];const r=e.skills.find(e=>e.id===t.id);let i=false;if(r){r.lv=(r.lv||0)+1;r.fresh=1;i=true}else{e.skills.push({id:t.id,lv:0,fresh:1,day:0,...e.six22&&{lend:1}})}e._sb={id:`stationery`,until:2,skillId:t.id,upgraded:i}}}else if(a.id===`mate`){const t=!!e.team;if(!t)e.team=1;else e.mods.mate=s((e.mods.mate||0)+.55);e.mods.atk=s((e.mods.atk||0)+.006);e.carryMate=r.mate||{id:5,name:`동료`};e._sb={id:`mate`,until:2,hadTeam:t}}else if(a.id===`conv`){e.mods.maxHp=s((e.mods.maxHp||0)+.022);e.mods.atk=s((e.mods.atk||0)+.012);e.hp=Math.round(e.H*(1+e.mods.maxHp));if(!t.sim&&!e.practice&&typeof S!==`undefined`){if(window.NOCAP?.on)NOCAP.giveCap(2);else S.cap=(S.cap||0)+2;try{if(typeof ui===`function`)ui()}catch{}}e._sb={id:`conv`,cap:2}}else if(a.id===`comic`){e.mods.epT=s((e.mods.epT||0)+2);e.mods.ult=s((e.mods.ult||0)+.06);e.rr=(e.rr||0)+1;e._sb={id:`comic`}}else if(a.id===`karaoke`){e.mods.atk=s((e.mods.atk||0)+.016);e.mods.crit=s((e.mods.crit||0)+.018);e._sb={id:`karaoke`}}else if(a.id===`market`){e.mods.take=s((e.mods.take||0)-.011);e.mods.healUp=s((e.mods.healUp||0)+.06);e._sb={id:`market`}}else if(a.id===`river`){e.mods.dodge=s((e.mods.dodge||0)+.02);e.mods.counter=s((e.mods.counter||0)+.05);e._sb={id:`river`}}return true}function b(e,t={}){const n=e?._sb;if(!n||n.done||n.until==null)return;if(e.day<n.until)return;n.done=1;const r=e=>Math.round(e*1e3)/1e3;if(n.id===`pocha`){e.mods.maxHp=r((e.mods.maxHp||0)-.12);const n=t.maxHp?t.maxHp(e):Math.max(1,Math.round(e.H*Math.max(.3,1+(e.mods.maxHp||0))));e.hp=Math.min(e.hp,n)}else if(n.id===`stationery`&&n.skillId){const t=e.skills.findIndex(e=>e.id===n.skillId);if(t>=0){if(n.upgraded)e.skills[t].lv=Math.max(0,(e.skills[t].lv||1)-1);else e.skills.splice(t,1)}if(typeof WEEKDATA!==`undefined`&&Array.isArray(WEEKDATA.combos)){e.combos=WEEKDATA.combos.filter(t=>t.need.every(t=>e.skills.some(e=>e.id===t))).map(e=>e.id)}}else if(n.id===`mate`){if(!n.hadTeam)e.team=0;else e.mods.mate=r((e.mods.mate||0)-.55)}}function x(e){if(!e||!e.carryNote)return``;e._carryShown=1;const n=o[e.carryId]?.art||o.pocha.art;return`<div class="psb-mon-note" role="status"><img src="${t(n)}" alt=""><span><b>들고 온 것</b> · ${t(e.carryNote)}</span></div>`}let C=null;function w(n={}){if(C?.isConnected)C.remove();const a=h(n);const c=s(n);const d=Math.max(1,n.speed||(typeof S!==`undefined`?S.week?.sp||1:1));const f=d>=2||!!n.fast||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches;const p=n.win!==false;const _=document.body.offsetHeight||window.innerHeight||844;const v=document.createElement(`div`);v.className=`full pr psb-ov`+(_<=720?` psb-sm`:``);v.setAttribute(`role`,`dialog`);v.setAttribute(`aria-modal`,`true`);v.setAttribute(`aria-label`,`퇴근길에 하나 들르기`);const y=p?`퇴근길, 하나 들를까요?`:`고생했어요, 잠시 들를까요?`;const b=p?`다음 주에 들고 갈 것 하나`:m(n)||`마음 풀고 다음 주 준비하기`;v.innerHTML=`
      <header class="psb-head">
        <h2 class="psb-title">${t(y)}</h2>
        <p class="psb-sub">${t(b)}</p>
      </header>
      <div class="psb-street">
        ${a.map((e,n)=>`
          <button type="button" class="psb-shop slot-${n}" data-sb="${t(e.id)}" aria-label="${t(e.name)}, ${t(e.shortEff)}">
            <span class="psb-art-wrap">
              <img class="psb-shop-img" src="${t(e.art)}" alt="${t(e.name)}">
              ${e.id===`mate`?`<span class="psb-mate-stand"></span>`:``}
            </span>
            <span class="psb-sign">
              <span class="psb-sign-top"><i class="psb-dot ${t(e.role)}" aria-hidden="true"></i><b class="psb-sign-nm">${t(e.name)}</b></span>
              <span class="psb-sign-eff">${t(e.shortEff)}</span>
            </span>
          </button>
        `).join(``)}
      </div>
      <footer class="psb-foot">
        <button type="button" class="psb-home-btn" data-sb-home="1">바로 집으로</button>
      </footer>
    `;document.body.append(v);C=v;const x=e(`.psb-mate-stand`,v);if(x)l(x,c.id);let w=false;let T=false;let E=null;const D=e=>{if(w)return;w=true;clearTimeout(E);v.remove();if(C===v)C=null;if(typeof n.onEnd===`function`){try{n.onEnd(e||null)}catch{}}};const O=a=>{if(T||w)return;const s=o[a];if(!s)return;T=true;r(`sel`);v.querySelectorAll(`.psb-shop`).forEach(e=>{e.classList.toggle(`psb-picked`,e.dataset.sb===a);e.classList.toggle(`psb-dim`,e.dataset.sb!==a)});const m=g(s,c);const h=(p?s.cutWin:s.cutLose).replaceAll(`{mate}`,c.name);const _=i(h);if(window.COZY?.showStopbyCut?.({el:v,spot:s,mate:c,carry:m,line:_,isWin:p,speed:d,fast:f,finish:D}))return;const y=document.createElement(`div`);y.className=`psb-cut`;y.setAttribute(`role`,`status`);y.innerHTML=`
        <div class="psb-cut-stage">
          <span class="psb-cut-floor" aria-hidden="true"></span>
          <img class="psb-cut-shop" src="${t(s.art)}" alt="${t(s.name)}">
          <canvas class="psb-cut-hero" aria-hidden="true"></canvas>
          ${s.id===`mate`?`<span class="psb-cut-mate"></span>`:``}
        </div>
        <p class="psb-cut-line">${t(_)}</p>
        <div class="psb-cut-pill"><img src="${t(s.art)}" alt=""><span>${t(s.tag)} · ${t(s.shortEff)}</span></div>
        <p class="psb-cut-tap">누르면 바로 넘어가요</p>
      `;v.append(y);u(e(`.psb-cut-hero`,y),n.rank||0);if(s.id===`mate`){const t=e(`.psb-cut-mate`,y);if(t)l(t,c.id)}const b=Math.max(Math.round((String(_||``).trim().length*.07+.5)*1e3),f?1100:1600);const x=performance.now();y.onclick=e=>{e.stopPropagation();if(performance.now()-x>180)D(m)};E=setTimeout(()=>D(m),b)};const k=performance.now();v.querySelectorAll(`.psb-shop`).forEach(e=>{e.onclick=t=>{t.stopPropagation();if(performance.now()-k<180)return;O(e.dataset.sb)}});const A=e(`[data-sb-home]`,v);if(A){A.onclick=e=>{e.stopPropagation();if(performance.now()-k<180)return;r(`close`);D(null)}}return{close:()=>D(null),pick:O,spots:a.map(e=>e.id)}}function T(n){const i=n||e(`#pday-root`);if(!i)return;const a=e(`.pday-road`,i);if(!a)return;let o=e(`.psb-main-carry`,a);const s=_();if(!s){if(o)o.hidden=true;return}if(!o){o=document.createElement(`button`);o.type=`button`;o.className=`psb-main-carry`;o.setAttribute(`aria-label`,`퇴근길에 들러 챙긴 것`);a.insertBefore(o,a.firstElementChild);o.onclick=e=>{e.stopPropagation();r(`tap`);const t=_();if(t&&typeof toast===`function`)toast(`${t.tag}: ${t.shortEff}`)}}const c=`${s.id}|${s.tag}|${s.shortEff}`;if(o.dataset.k!==c){o.dataset.k=c;o.innerHTML=`
        <span class="psb-main-carry-l">
          <img src="${t(s.art)}" alt="">
          <b>${t(s.tag)}</b>
        </span>
        <em>월</em>
      `}o.hidden=false}const E=`시험판: 모든 상품을 돈 없이 받아 볼 수 있어요`;const D=`시험판이라 돈은 나가지 않아요`;const O=/(₩\s?[\d,]+|[\d,]+\s*원)/;function k(){r(`tap`);document.querySelectorAll(`.full.psb-pop`).forEach(e=>e.remove());const t=document.createElement(`div`);t.className=`full pr psb-pop`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-modal`,`true`);t.setAttribute(`aria-label`,`시험판 안내`);t.innerHTML=`
      <div class="psb-pop-box">
        <p class="psb-pop-msg">${D}</p>
        <button type="button" class="psb-pop-close" data-x="1">닫기</button>
      </div>
    `;const n=e=>{if(e)e.stopPropagation();r(`close`);t.remove()};t.onclick=e=>{if(e.target===t)n(e)};e(`[data-x="1"]`,t).onclick=n;document.body.append(t);return{ok:false,trial:true,close:n,el:t}}function A(t){if(!t||!t.querySelector)return;const n=t.classList?.contains(`psh`)||t.classList?.contains(`k-pg`)&&/매점|상점/.test(e(`.k-top h1`,t)?.textContent||``);if(!n)return;const r=e(`:scope > .bd`,t)||t;if(e(`:scope > .psb-trial-bar`,r))return;const i=document.createElement(`div`);i.className=`psb-trial-bar`;i.setAttribute(`role`,`status`);i.textContent=E;r.insertBefore(i,r.firstElementChild)}function j(){return;if(window.SHOP2&&!window.SHOP2._psbPatched){window.SHOP2._psbPatched=1;window.SHOP2.ask=()=>k();window.SHOP2.buy=()=>k()}if(window.PSHOP&&!window.PSHOP._psbPatched){window.PSHOP._psbPatched=1;window.PSHOP.ask=()=>k();window.PSHOP.buy=()=>k();window.PSHOP.passAsk=()=>k()}if(window.PAY&&!window.PAY._psbPatched){window.PAY._psbPatched=1;window.PAY.ask=()=>k()}if(window.PASS&&!window.PASS._psbPatched){window.PASS._psbPatched=1;window.PASS.openConfirm=()=>k();window.PASS.buy=()=>{k();return{ok:false,reason:D}}}}function M(e){if(!e||!e.closest)return false;if(e.closest(`.psb-pop`))return false;if(e.closest(`[data-lim], [data-l], .psh-lim-grid, .s-lm, .s-paid, [data-free], [data-free-ad], [data-gem], [data-pass-claim], [data-promise], [data-osub], [data-go-cat], [data-skin-open]`)){return false}const t=e.closest(`[data-buy]`);if(t&&t.closest(`.k-pg.psh, .k-pg, .tm-shop, .s-clo`))return true;if(e.closest(`[data-pass-open]`))return true;if(e.closest(`[data-won]`))return true;if(e.closest(`.skn-packs [data-pack], [data-do="direct"]`))return true;const n=e.closest(`button, [role="button"], .bn, .k-buy`);if(n&&!n.disabled&&!n.classList.contains(`no`)&&!n.classList.contains(`off`)){const e=(n.textContent||``).trim();if(O.test(e)&&e.length<=28&&!n.closest(`.psh-receipt, .psb-main-carry`)){return true}}return false}let N=false;function P(){j();if(N)return;N=true;document.addEventListener(`click`,e=>{if(false&&M(e.target)){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();k()}},true);const e=()=>{document.querySelectorAll(`.k-pg`).forEach(A);j()};e();new MutationObserver(e).observe(document.body,{childList:true});if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{j();setTimeout(()=>{j();T()},200)})}}if(document.readyState===`loading`){document.addEventListener(`DOMContentLoaded`,P)}else{P()}window.STOPBY={SPOTS:a,BY_ID:o,TRIAL_BANNER:E,TRIAL_MSG:D,get active(){return!!(C&&C.isConnected)},pickThree:h,fridayNote22:m,pickMate:s,play:w,getCarry:_,saveCarry:g,clearCarry:v,applyToRun:y,onDay:b,monNoteHtml:x,syncMain:T,trialBlock:k,installTrialShop:P}})();
};
// p-carry.js
window.__D23.rest[78]=()=>{
;(()=>{"use strict";if(window.CARRY)return;const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const r=e=>{try{window.SND?.fx?.(e)}catch{}};const i=e=>window.WEEK?.josa?window.WEEK.josa(e):String(e||``).replace(/([가-힣])이\(가\)/g,(e,t)=>t+((t.charCodeAt(0)-44032)%28?`이`:`가`));const a=e=>{const t=Math.round(Number(e)||0);try{if(typeof nf===`function`)return nf(t)}catch{}return t.toLocaleString(`ko-KR`)};const o={atk:{label:`공격`,icon:`prime/art/p/fist.webp`},def:{label:`안전`,icon:`prime/art/p/shield.webp`},ally:{label:`동료`,icon:`prime/art/p/mate.webp`},loot:{label:`챙기기`,icon:window.WORDS2?.on?`prime/art/i-key.svg`:`prime/art/i-cap2.svg`},flow:{label:`흐름`,icon:`prime/art/p/k-coffee.webp`}};const s=e=>window.STOPBY?.BY_ID?.[e]?.art||`cut/stopby/pocha.webp`;const c={pocha:{role:`def`,when:`다음 주 월요일`,big:`최대 체력 +12%`,pin:`+12%`,tipHead:`포장마차 · 어묵 국물`,tipBody:`월요일 최대 체력 +12%`,monLine:()=>`어제 어묵 국물 덕분에 최대 체력 +12%`,growKind:`hp`,growPct:.12,growLabel:`최대 체력`,growDelta:`+12%`,growIcon:`prime/art/p/heart.webp`},stationery:{role:`atk`,when:`다음 주 화요일까지`,big:`B등급 기술 +1장`,pin:`B+1`,tipHead:`문구점 · 새 볼펜`,tipBody:`화요일까지 B등급 기술 +1장`,monLine:e=>{const t=e?._sb?.skillId;const n=t&&window.WEEK?.nameOf?window.WEEK.nameOf(t):``;return n?`어제 새 볼펜 덕분에 "${n}" 들고 시작`:`어제 새 볼펜 덕분에 B등급 기술 1장 추가`},growKind:`skill`,growBadge:`B등급 +1`,growLabel:`새 볼펜 기술 칸`},mate:{role:`ally`,when:`다음 주 화요일까지`,big:`동료 합류 · 공+0.6%`,pin:`동료`,tipHead:`동료 약속`,tipBody:`화요일까지 동료 합류 · 공+0.6%`,monLine:e=>{const t=e?.carryMate?.name||`동료`;return i(WORD2(`어제 동료 약속 덕분에 ${t}이(가) 화요일까지 함께`))},growKind:`mate`,growPct:.006,growBadge:`동료 합류`,growLabel:`공격 +0.6% · 화요일까지 동행`},conv:{role:`loot`,when:`다음 주 내내`,big:`골드 조금 · 체·공 ↑`,pin:`야식`,tipHead:`편의점 · 1+1 야식`,tipBody:`골드 조금 · 체력 +2.2% · 공격 +1.2%`,monLine:()=>`어제 1+1 야식 덕분에 체력·공격 상승`,growKind:`hp_atk`,growPct:.022,growLabel:`체력 +2.2% · 공격 +1.2%`,growDelta:`골드 조금`,growIcon:`prime/art/i-coin.svg`},comic:{role:`flow`,when:`다음 주 내내`,big:`직무 기술 +2% · 다시 +1`,pin:`다시`,tipHead:`만화방 · 밀린 신간`,tipBody:`직무 기술 +2% · 다시 고르기 +1회`,monLine:()=>`어제 밀린 신간 덕분에 직무 기술 +2% · 다시 고르기 +1`,growKind:`flow`,growBadge:`다시 +1`,growLabel:`턴마다 직무 기술 +2% · 피해 +6%`},karaoke:{role:`atk`,when:`다음 주 내내`,big:`공격 +1.6% · 치명 ↑`,pin:`치명`,tipHead:`코인 노래방 · 세 곡 열창`,tipBody:`공격 +1.6% · 치명타 +1.8%`,monLine:()=>`어제 세 곡 열창 덕분에 공격 +1.6% · 치명타 +1.8%`,growKind:`atk`,growPct:.016,growLabel:`공격력 · 치명타`,growDelta:`+1.6%`,growIcon:`prime/art/p/fist.webp`},market:{role:`def`,when:`다음 주 내내`,big:`피해 -1.1% · 회복 +6%`,pin:`회복`,tipHead:`야시장 · 길거리 주전부리`,tipBody:`받는 피해 -1.1% · 회복 +6%`,monLine:()=>`어제 길거리 주전부리 덕분에 받는 피해 -1.1% · 회복 +6%`,growKind:`def`,growPct:.06,growLabel:`버티기 · 회복량`,growDelta:`회복 +6%`,growIcon:`prime/art/p/shield.webp`},river:{role:`flow`,when:`다음 주 내내`,big:`회피 +2% · 반격 +5%`,pin:`반격`,tipHead:`강변 산책 · 밤바람`,tipBody:`회피 +2% · 반격 +5%`,monLine:()=>`어제 밤바람 덕분에 회피 +2% · 반격 +5%`,growKind:`def`,growPct:.05,growLabel:`회피 · 반격`,growDelta:`반격 +5%`,growIcon:`prime/art/p/k-coffee.webp`}};function l(e){return c[e]||c.pocha}function u(e){const t=window.COZY?.scene?.(e);const n=t?.animals&&t.animals[0]||window.COZY?.todayMini?.()||`turtle`;const r=window.COZY?.miniSprite?.(n,`cheer`)||window.COZY?.miniSprite?.(n,`idle`);return{src:r?.file||``,name:window.COZY?.miniName?.(n)||`작은 친구`}}function d(n){if(!n||!n.isConnected||n.classList.contains(`pcr-ov`))return;n.classList.add(`pcr-ov`);const r=e(`.psb-sub`,n);if(r)r.textContent=`고른 하나가 다음 주 월요일 칸에 붙어요`;const i=window.STOPBY?.BY_ID||{};n.querySelectorAll(`.psb-shop[data-sb]`).forEach(n=>{const r=n.dataset.sb;const a=i[r];const s=c[r];if(!a||!s)return;const l=o[s.role]||o.atk;const u=e(`.psb-sign`,n);if(!u)return;u.className=`psb-sign pcr-sign pcr-role-${s.role}`;u.innerHTML=`
        <span class="pcr-role-bar">
          <span class="pcr-role-left">
            <img class="pcr-role-ico" src="${t(l.icon)}" alt="">
            <b class="pcr-role-nm">${t(l.label)}</b>
          </span>
          <span class="pcr-kicker">${t(s.when)}</span>
        </span>
        <span class="pcr-sign-body">
          <strong class="pcr-big-eff">${t(s.big)}</strong>
          <span class="pcr-shop-nm">${t(a.name)} · ${t(a.tag)}</span>
        </span>
      `;n.setAttribute(`aria-label`,`${s.when}, ${l.label}, ${s.big}, ${a.name}`)})}let f=null;let p=null;let m=false;let h=null;function g(e){const n=l(e.id);const r=u(e.id);const i=document.createElement(`div`);i.className=`pcr-handover pcr-role-${n.role}`;i.setAttribute(`data-pcr-handover`,e.id);i.innerHTML=`
      ${r.src?`<img class="pcr-ho-mini" src="${t(r.src)}" alt="${t(r.name)}">`:``}
      <span class="pcr-ho-arrow" aria-hidden="true">→</span>
      <span class="pcr-ho-item"><img src="${t(e.art)}" alt="${t(e.tag)}"></span>
      <span class="pcr-ho-tx">
        <small>${t(n.when)} · 월요일 칸에 챙겨요</small>
        <b>${t(e.tag)} · ${t(n.big)}</b>
      </span>
    `;return i}function _(t,n){if(!t||!t.isConnected||!n)return;const r=e(`.psb-cut`,t);if(!r||e(`.pcr-handover`,r))return;const i=g(n);const a=e(`.cozy-gain`,r);if(a){a.replaceWith(i)}else{const t=e(`.psb-cut-pill`,r);if(t)t.replaceWith(i);else r.append(i)}}function v(t){const n=t&&e(`.pcr-ho-item`,t);if(!n)return null;const r=n.getBoundingClientRect();if(r.width>0&&r.height>0){return{x:r.left+r.width/2,y:r.top+r.height/2}}return null}function y(){const t=e(`#pday-root`);if(!t||!t.isConnected)return false;if(document.body.classList.contains(`pday-draw`))return false;const n=e(`#pday-draw-host`,t);if(n&&!n.hidden)return false;const r=document.querySelectorAll(`.full`);for(const e of r){if(e.hidden)continue;const t=getComputedStyle(e);if(t.display!==`none`&&t.visibility!==`hidden`&&parseFloat(t.opacity||`1`)>.05){return false}}return true}function b(e,t){if(!e||!e.id)return;f={carry:{...e},speed:Math.max(1,Number(t)||1),from:p?{...p}:null,at:Date.now()};p=null}function x(i){const a=e(`#pday-root`);if(!a||!i?.carry)return false;D(a);const o=e(`#pday-nodes button[data-d="0"]`,a);const s=e(`#pday-nodes .pcr-mon-pin`,a);if(!o)return false;const c=(s||o).getBoundingClientRect();if(c.width<=0||c.height<=0)return false;const l=c.left+c.width/2;const u=c.top+c.height/2;const d=a.getBoundingClientRect();const f=e(`.cozy-buddy-btn`,a);const p=f?f.getBoundingClientRect():null;const h=i.from?.x??(p&&p.width>0?p.left+p.width/2:d.left+d.width*.5);const g=i.from?.y??(p&&p.height>0?p.top+p.height*.35:d.top+d.height*.42);const _=Math.max(1,Number(i.speed)||1);const v=n()?150:Math.max(220,Math.round(600/Math.min(2.5,_)));m=true;if(s)s.classList.add(`pcr-pin-hide`);const y=document.createElement(`div`);y.className=`pcr-fly`;y.setAttribute(`aria-hidden`,`true`);y.dataset.carryId=i.carry.id;y.innerHTML=`<img src="${t(i.carry.art)}" alt="">`;y.style.transform=`translate3d(${h.toFixed(1)}px, ${g.toFixed(1)}px, 0) scale(1.12)`;document.body.append(y);const b=performance.now();const x=Math.min(68,Math.max(28,Math.hypot(l-h,u-g)*.28));const C=()=>{y.remove();m=false;const t=e(`#pday-nodes .pcr-mon-pin`,a);if(t){t.classList.remove(`pcr-pin-hide`);t.classList.remove(`pcr-land`);void t.offsetWidth;t.classList.add(`pcr-land`)}r(`sel`)};const w=e=>{if(!y.isConnected){m=false;return}const t=Math.min(1,(e-b)/v);const n=1-(1-t)**3;const r=h+(l-h)*n;const i=g+(u-g)*n-Math.sin(t*Math.PI)*x;const a=1.12-.36*n;y.style.transform=`translate3d(${r.toFixed(1)}px, ${i.toFixed(1)}px, 0) scale(${a.toFixed(3)})`;if(t<1){requestAnimationFrame(w)}else{C()}};requestAnimationFrame(w);return true}function C(){if(!f||m)return false;if(Date.now()-f.at>3e5){f=null;return false}const e=window.STOPBY?.getCarry?.();if(!e){f=null;return false}if(!y())return false;const t=f;f=null;return x(t)}function w(){requestAnimationFrame(()=>requestAnimationFrame(()=>{C()}))}function T(t){const n=t&&e(`.pcr-pin-tip`,t);if(n)n.hidden=true;clearTimeout(h);h=null}function E(n,r){if(!n||!r)return;const a=e(`.pday-road`,n);if(!a)return;const o=l(r.id);const s=r.id===`mate`&&r.mate?.name?`어제 약속한 ${r.mate.name}`:o.tipHead;const c=r.id===`mate`&&r.mate?.name?i(WORD2(`${r.mate.name}이(가) 화요일까지 함께 싸워 줘요`)):o.tipBody;let u=e(`.pcr-pin-tip`,a);if(!u){u=document.createElement(`div`);u.className=`pcr-pin-tip`;u.setAttribute(`role`,`status`);a.append(u)}u.className=`pcr-pin-tip pcr-role-${o.role}`;u.innerHTML=`
      <img src="${t(r.art)}" alt="">
      <span class="pcr-pin-tip-tx">
        <b>${t(s)}</b>
        <span>${t(c)}</span>
      </span>
    `;u.hidden=false;clearTimeout(h);h=setTimeout(()=>T(n),3400)}function D(n){const i=n||e(`#pday-root`);if(!i||!i.isConnected)return;const a=e(`#pday-nodes`,i);const o=a&&e(`button[data-d="0"]`,a);const s=window.STOPBY?.getCarry?.()||null;if(!s||!a||!o){if(i.classList.contains(`pcr-main-on`))i.classList.remove(`pcr-main-on`);if(o)o.classList.remove(`pcr-mon-carry`);e(`.pcr-mon-pin`,i)?.remove();T(i);return}i.classList.add(`pcr-main-on`);o.classList.add(`pcr-mon-carry`);const c=l(s.id);let u=e(`.pcr-mon-pin`,a);if(!u){u=document.createElement(`button`);u.type=`button`;u.className=`pcr-mon-pin`;u.setAttribute(`aria-label`,`월요일에 챙겨 둔 물건 보기`);a.append(u);u.addEventListener(`click`,e=>{e.stopPropagation();r(`tap`);const t=window.STOPBY?.getCarry?.();if(t)E(i,t)})}const d=o.offsetLeft||0;const p=o.offsetWidth||88;const h=p<72;const g=Math.max(19,d+21);const _=Math.max(30,d+p-g-1);const v=`${s.id}|${s.tag}|${g}|${_}|${h?1:0}`;if(u.dataset.k!==v){u.dataset.k=v;u.className=`pcr-mon-pin pcr-role-${c.role}${h?` pcr-compact`:``}${m?` pcr-pin-hide`:``}`;u.style.left=`${g}px`;u.style.maxWidth=`${_}px`;u.dataset.carryId=s.id;u.innerHTML=`
        <span class="pcr-mon-pin-ico"><img src="${t(s.art)}" alt=""></span>
        ${h?``:`<span class="pcr-mon-pin-tx">${t(c.pin)}</span>`}
      `}if(f&&!m)C()}function O(e,t,r,i,a){if(!e||!e.isConnected)return;if(n()||i<=40||t===r){e.textContent=a(r);return}const o=performance.now();const s=n=>{if(!e.isConnected)return;const c=Math.min(1,(n-o)/i);const l=1-(1-c)**3;const u=Math.round(t+(r-t)*l);e.textContent=a(u);if(c<1)requestAnimationFrame(s)};requestAnimationFrame(s)}function k(n,r){if(!n||!r||!r.carryId)return;const i=r._sb||{};const a=i.until??1;const o=n.querySelectorAll(`.pwk-cal .pwk-cell`);if(!o.length)return;o.forEach((n,o)=>{const c=o===0&&!i.done&&r.day<Math.max(1,a);const l=e(`.pcr-dock-pin`,n);if(!c){if(l)l.remove();n.classList.remove(`pcr-dock-carry`);return}n.classList.add(`pcr-dock-carry`);if(!l){const e=document.createElement(`span`);e.className=`pcr-dock-pin`;e.setAttribute(`aria-hidden`,`true`);e.innerHTML=`<img src="${t(s(r.carryId))}" alt="">`;n.append(e)}})}function A(n){const{el:r,s:i,sp:c,fmt:u}=n||{};if(!r||!r.isConnected||!i||!i.carryApplied||!i.carryId)return false;if(i._carryBannerDone)return false;i._carryBannerDone=1;i._carryShown=1;const d=l(i.carryId);const f=o[d.role]||o.def;const p=typeof d.monLine===`function`?d.monLine(i):i.carryNote||``;const m=window.WEEK?.me?window.WEEK.me(i):{hp:i.hp||100,max:i.H||100,atk:10,def:10};const h=typeof u===`function`?u:a;r.classList.add(`pcr-mon-on`,`pcr-has-mon`);e(`.pcr-mon-banner`,r)?.remove();const g=document.createElement(`div`);g.className=`pcr-mon-banner pcr-role-${d.role}`;g.setAttribute(`role`,`status`);g.dataset.carryId=i.carryId;let _=``;let v=null;let y=`.pwk-hp`;if(d.growKind===`hp`||d.growKind===`hp_atk`){const e=d.growPct||.12;const n=Math.max(1,Math.round(m.max));const r=Math.max(1,Math.round(n/(1+e)));const i=Math.max(70,Math.min(86,Math.round(r/n*100)-4));_=`
        <div class="pcr-mb-meter">
          <div class="pcr-mb-row">
            <span class="pcr-mb-row-l"><img src="${t(d.growIcon)}" alt=""><span>${t(d.growLabel)}</span></span>
            <span class="pcr-mb-num" data-pcr-num="1">${t(h(r))} → ${t(h(n))}</span>
            <span class="pcr-mb-delta">${t(d.growDelta)}</span>
          </div>
          <div class="pcr-mb-track" style="--pcr-from:${i}%;--pcr-to:100%">
            <span class="pcr-mb-base"></span>
            <span class="pcr-mb-gain"></span>
          </div>
        </div>
      `;v={from:r,to:n,base:r};y=d.growKind===`hp_atk`?`.pwk-hp, .pwk-atk`:`.pwk-hp`}else if(d.growKind===`atk`||d.growKind===`def`){const e=d.growPct||.05;const n=Math.max(66,Math.min(90,Math.round(100/(1+e*3))));_=`
        <div class="pcr-mb-meter">
          <div class="pcr-mb-row">
            <span class="pcr-mb-row-l"><img src="${t(d.growIcon)}" alt=""><span>${t(d.growLabel)}</span></span>
            <span class="pcr-mb-delta">${t(d.growDelta)}</span>
          </div>
          <div class="pcr-mb-track" style="--pcr-from:${n}%;--pcr-to:100%">
            <span class="pcr-mb-base"></span>
            <span class="pcr-mb-gain"></span>
          </div>
        </div>
      `;y=d.growKind===`atk`?`.pwk-atk`:`.pwk-def`}else{const e=i._sb?.skillId;const n=e&&window.WEEK?.nameOf?window.WEEK.nameOf(e):``;const r=d.growKind===`skill`?n?`기술 칸에 "${n}" 추가됨`:`기술 칸에 B등급 기술 1장 추가됨`:d.growKind===`mate`?`${i.carryMate?.name||`동료`} 합류 · 공격 +0.6%`:d.growLabel;_=`
        <div class="pcr-mb-slot">
          <span class="pcr-mb-badge">${t(d.growBadge||f.label)}</span>
          <span class="pcr-mb-slot-tx">${t(r)}</span>
        </div>
      `;y=d.growKind===`mate`?`.pwk-atk`:`.pwk-lv`}g.innerHTML=`
      <div class="pcr-mb-top">
        <span class="pcr-mb-ico"><img src="${t(s(i.carryId))}" alt=""></span>
        <div class="pcr-mb-copy">
          <span class="pcr-mb-tag">${t(f.label)} · 어제 들른 곳</span>
          <p class="pcr-mb-line">${t(p)}</p>
        </div>
      </div>
      ${_}
    `;r.append(g);k(e(`.pwk-dock`,r),i);r.querySelectorAll(y).forEach(e=>{e.classList.remove(`pcr-pill-boost`);void e.offsetWidth;e.classList.add(`pcr-pill-boost`);setTimeout(()=>e.classList.remove(`pcr-pill-boost`),900)});setTimeout(()=>{if(!g.isConnected)return;g.classList.add(`pcr-grown`);if(v){const t=e(`[data-pcr-num]`,g);O(t,v.from,v.to,800,e=>`${h(v.base)} → ${h(e)}`)}if((d.growKind===`hp`||d.growKind===`hp_atk`)&&v){const t=e(`.pwk-hp-v`,r);if(t){const e=Math.max(0,Math.round(m.hp));const n=Math.min(v.from,Math.max(1,Math.round(e/(1+(d.growPct||.12)))));O(t,n,e,800,t=>{const r=Math.round(v.from+(v.to-v.from)*((t-n)/Math.max(1,e-n)));return`${h(t)}/${h(r)}`})}}},60);const b=Math.max(1,Number(c)||1);const x=Math.max(1250,Math.round(2300/Math.min(1.8,b)));setTimeout(()=>{if(!g.isConnected)return;g.classList.add(`pcr-out`);setTimeout(()=>{g.remove();if(r.isConnected)r.classList.remove(`pcr-mon-on`)},240)},x);return true}function j(e,t){if(!e||!e.carryId||!t||!t.win)return null;const n=Array.isArray(t.log)?t.log:[];if(!n.length)return null;const r=e.carryId;const a=e._sb||{};const o=Number.isFinite(t.day)?t.day:e.day||0;const c=s(r);if(a.until!=null&&o>=a.until)return null;let l=0;let u=0;let d=0;let f=0;let p=0;let m=0;let h=0;let g=0;let _=0;const v=a.skillId||``;for(const e of n){if(!e)continue;if(e.by===`B`){if(e.dmg>0)l+=e.dmg;if(e.type===`miss`)p++}else if(e.by===`A`){if(e.dmg>0)u+=e.dmg;if(e.heal>0)d+=e.heal;if(e.crit>0)f+=e.crit;if(e.type===`counter`||e.skill===`counter`)m++;if(e.ult&&e.dmg>0)h++;if((e.skill===`team`||e.mate)&&(e.dmg>0||e.heal>0||e.sh>0))g++;if(v&&e.skill===v&&(e.dmg>0||e.heal>0||e.sh>0||e.add)){_++}}}const y=Math.max(0,(t.A?.max||0)-(t.hpEnd??t.A?.max??0));if(r===`pocha`){if(o!==0)return null;if(l<=0&&y<=0)return null;return{id:r,art:c,text:`어묵 국물 덕분에 버텼다`}}if(r===`stationery`){if(o>=2||_<=0)return null;const e=v&&window.WEEK?.nameOf?window.WEEK.nameOf(v):``;return{id:r,art:c,text:e?`새 볼펜으로 챙긴 ${e} 덕분에 앞섰다`:`새 볼펜 기술 덕분에 앞섰다`}}if(r===`mate`){if(o>=2||g<=0)return null;const t=e.carryMate?.name||`동료`;return{id:r,art:c,text:i(WORD2(`동료 약속 덕분에 ${t}이(가) 거들어 줬다`))}}if(r===`conv`){if(l>0||y>0)return{id:r,art:c,text:`1+1 야식 덕분에 버텼다`};if(u>0&&(t.turns||0)>=2)return{id:r,art:c,text:`1+1 야식 덕분에 한 끗 앞섰다`};return null}if(r===`comic`){if(h<=0)return null;return{id:r,art:c,text:`밀린 신간 덕분에 직무 기술이 빨리 터졌다`}}if(r===`karaoke`){if(f<=0)return null;return{id:r,art:c,text:`세 곡 열창 덕분에 치명타가 터졌다`}}if(r===`market`){if(l<=0&&d<=0)return null;return{id:r,art:c,text:`길거리 주전부리 덕분에 버텼다`}}if(r===`river`){if(p<=0&&m<=0)return null;if(p>0&&m>0)return{id:r,art:c,text:`밤바람 덕분에 피하고 받아쳤다`};return{id:r,art:c,text:p>0?`밤바람 덕분에 가볍게 피했다`:`밤바람 덕분에 바로 받아쳤다`}}return null}function M(n){const{el:r,s:i,c:a,ln:o,pushTail:s}=n||{};const c=r&&e(`.pcr-mon-banner`,r);if(c){c.remove();r.classList.remove(`pcr-mon-on`)}const l=j(i,a);if(!l||!o||!o.isConnected)return null;o.classList.add(`pcr-has-credit`);const u=document.createElement(`div`);u.className=`pcr-credit`;u.dataset.carryCredit=l.id;u.innerHTML=`<img src="${t(l.art)}" alt=""><span>${t(l.text)}</span>`;o.append(u);if(typeof s===`function`){s(`<p class="pcr-tail-credit">${t(l.text)}</p>`,``)}return l}function N(e){const t=String(e||``).trim();if(!t)return`부장님`;if(t.length<=9)return t;const n=t.split(/\s+/).filter(Boolean);if(n.length>=2){const e=n[n.length-1];if(e.length>=2&&e.length<=8)return e}return t.slice(0,9)}function P(){try{if(typeof window.BUILD?.name===`function`){return String(window.BUILD.name()||``).trim()}}catch{}return``}function F(e={}){const{c:t,s:n,bossName:r,hpPctOverride:i}=e;const a=Math.max(1,Number(t?.week||n?.week||1));let o=Number.isFinite(i)?Math.round(i):null;if(o==null){const e=n?.sum&&window.WEEK?.me?window.WEEK.me(n):null;const r=e?e.hp:t?.hpEnd??t?.me?.hp??1;const i=e?e.max:t?.me?.max??t?.A?.max??1;o=Math.max(1,Math.min(100,Math.round(r/Math.max(1,i)*100)))}const s=N(r||n?.foe||`부장님`);const c=P();const l=`${a}주차, 체력 ${o}%로 ${s} 퇴근 성공`;return{week:a,hpPct:o,boss:s,build:c,base:l,full:c?`${l} · ${c}`:l}}function I(n,r){if(!n||!r)return null;let i=e(`.pcr-photo-line`,n);if(!i){i=document.createElement(`div`);i.className=`pcr-photo-line`;n.append(i)}i.dataset.pcrSummary=r.full;i.innerHTML=`<span>${t(`${r.week}주차, 체력 `)}<b>${t(`${r.hpPct}%`)}</b>${t(`로 ${r.boss} 퇴근`)}</span>${r.build?`<em>${t(r.build)}</em>`:``}`;return i}function L(t,n={}){if(!t||!t.isConnected||!n.c?.win)return null;const r=e(`.pwx-pic`,t);if(!r)return null;const i=F({c:n.c,s:n.s,bossName:n.pic?.name||n.s?.foe});t._pcrWinMeta={week:i.week,hpPct:i.hpPct,bossName:i.boss};t.dataset.carrySummary=i.full;I(r,i);return i}function R(t){if(!t||!t.isConnected||!t._pcrWinMeta)return null;const n=e(`.pwx-pic`,t);if(!n)return null;const r=t._pcrWinMeta;const i=F({c:{week:r.week},bossName:r.bossName,hpPctOverride:r.hpPct});t.dataset.carrySummary=i.full;I(n,i);return i}function z(){const t=window.STOPBY;if(!t||t._pcrHooked)return;t._pcrHooked=1;const n=t.play;t.play=(r={})=>{const i=Math.max(1,r.speed||(typeof S!==`undefined`?S.week?.sp||1:1));const a=r.onEnd;const o={...r,onEnd:e=>{if(e)b(e,i);if(typeof a===`function`){try{a(e)}catch{}}w()}};const s=n(o);const c=e(`.full.pr.psb-ov`);if(c){d(c);const n=new MutationObserver(()=>{if(!c.isConnected){n.disconnect();return}const r=e(`.psb-cut`,c);if(r&&!e(`.pcr-handover`,r)){const e=t.getCarry?.();const n=e&&t.BY_ID?.[e.id];if(n)_(c,n)}const i=v(c);if(i)p=i});n.observe(c,{childList:true,subtree:true})}return s};const r=t.syncMain;t.syncMain=e=>{const t=r?.(e);D(e);return t}}function B(){const e=window.COZY;if(!e||e._pcrHooked)return;e._pcrHooked=1;const t=e.showStopbyCut;if(typeof t===`function`){e.showStopbyCut=e=>{if(!e)return t(e);const n=e.finish;const r={...e,finish:t=>{const r=v(e.el);if(r)p=r;if(t)b(t,e.speed);if(typeof n===`function`)n(t);w()}};const i=t(r);if(i&&e.el&&e.spot){_(e.el,e.spot);requestAnimationFrame(()=>{const t=v(e.el);if(t)p=t})}return i}}}let V=null;function H(){z();B();D();if(!V&&document.body){V=new MutationObserver(()=>{if(f&&!m&&y()){w()}});V.observe(document.body,{childList:true})}}if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{H();setTimeout(H,160)});BUS.on(`ui`,()=>{D();if(f&&!m)w()})}if(document.readyState===`loading`){document.addEventListener(`DOMContentLoaded`,H)}else{H()}window.CARRY={ROLES:o,META:c,dressStopbyOv:d,dressCutHandover:_,syncMainPin:D,showPinTip:E,hidePinTip:T,launchFly:x,tryPendingFly:C,onMondayStart:A,syncDock:k,computeCredit:j,afterFight:M,formatWinLine:F,dressWinCard:L,beforeSharePhoto:R,get pendingFly(){return f}}})();
};
// p-pow.js
window.__D23.rest[79]=()=>{
(()=>{"use strict";const e=window.KIT;const t=[[`mole`,`bag-B`,`빈손으로 출근해서 그냥 누웠대요`,`가방에 자리가 많이 남았어요`],[`owl`,`board`,`교육 자료를 베개로 쓰는 중이에요`,`연수 한 번이면 눈이 번쩍 떠져요`],[`squirrel`,`pen-B`,`숨은 재능이 아직 이불 속이에요`,`숨은 재능이 반쯤 깼어요`],[`meerkat`,`badge-obj`,`명함에 적을 게 없어서 누웠대요`,`이름표 줄이 바뀌길 기다려요`],[`snail`,`k-lamp`,`책만 펴면 잠이 온대요`,`한 장만 더 읽으면 된대요`],[`ant`,`k-staple`,`혼자 다 하다가 뻗었어요`,`같이 들어 줄 손이 모자라요`]];const n=(e,t)=>`cut/mini/${e}-${t}.webp`,r=e=>`prime/art/p/${e}.webp`;const i=e=>window.MINI?.[e]?.name||``;const a=(e,t)=>t>=1e8?(t/1e8).toFixed(1)+`억`:t>=1e7?Math.floor(t/1e4).toLocaleString()+`만`:e.full(t);const o=[`#e8562f`,`#2f8fd0`,`#23a06f`,`#fffaf0`,`#ff9eb0`];const s=e=>{const t=document.createElement(`div`);t.className=`pw5-bits`;t.innerHTML=Array.from({length:22},(e,t)=>`<s style="--x:${Math.round(t*47%100-50)*3}px;--y:${40+t*31%90}px;--r:${t*73%360}deg;--d:${t%5*40}ms;background:${o[t%5]};${t%3?``:`border-radius:50%;`}"></s>`).join(``);e.append(t);setTimeout(()=>t.remove(),1900)};const c=(e,t)=>e>0?Math.max(7,Math.round(e/t*100)):0;window.POWSHEET=(i,o,l)=>{const u=Math.max(...i,1),d=i.reduce((e,t)=>e+t,0),f=i.indexOf(Math.max(...i)),p=i.indexOf(Math.min(...i)),m=i.length>5;const h=e=>!(i[e]>0),g=matchMedia(`(prefers-reduced-motion:reduce)`).matches;const _=i.map((e,r)=>`<button class="pw5-f${h(r)?` zz`:``}" data-w="${r}" style="--i:${r}" aria-label="${o[r][0]}"><img src="${n(t[r][0],h(r)?`sleep`:`cheer`)}" alt="" draggable="false">${h(r)?`<i>쿨쿨</i>`:``}</button>`).join(``);const v=(e,n)=>`<button class="pw5-c c${n}${n===f&&e>0?` best`:``}${h(n)?` zz`:``}${n===p?` low`:``}" data-w="${n}" style="--i:${n}">${n===f&&e>0?`<u>든든!</u>`:``}<img src="${r(t[n][1])}" alt="" draggable="false"><span>${o[n][0]}</span><b>${a(l,e)}</b><em><i style="--p:${c(e,u)}%"></i></em></button>`;const y=`<button class="pw5-c cs" data-study="1" style="--i:5"><img src="${r(`stamp-obj`)}" alt="" draggable="false"><span>자격증</span><b class="sm">${l.sTxt().replace(/\s*\/\s*/,`/`)}</b><em class="no"></em></button>`;const b=`<button class="pw5-say" data-w="${p}"><img src="${n(t[p][0],h(p)?`sleep`:`cry`)}" alt="" draggable="false"><p><b>${o[p][0]}</b>${t[p][h(p)?2:3]}</p></button>`;const x=e.pop({title:`내 힘 모으기`,html:`<div class="pw5${m?` six`:``}${g?``:` go`}"><div class="pw5-top"><div class="pw5-flag"></div><div class="pw5-sign"><small>전투력</small><b>${l.full(g?d:0)}</b></div><div class="pw5-crew">${_}</div></div><div class="pw5-grid">${i.map(v).join(``)}${m?``:y}</div>${b}</div>`,foot:e.bn(`go`,o[p][1],`data-w="${p}"`),on:(e,t)=>{e.classList.add(`pw5-pop`);const n=(t,n)=>e.querySelectorAll(t).forEach(e=>{e.onclick=()=>n(e)});n(`[data-w]`,e=>{t.close();o[+e.dataset.w][2]()});n(`[data-study]`,()=>{t.close(1);l.openStudy()})}});if(g)return x;const S=x.el.querySelector(`.pw5-sign b`),C=x.el.querySelector(`.pw5-sign`),w=e=>260+e*150,T=performance.now();let E=-1;const D=e=>{if(!S.isConnected)return;const t=e-T;let n=0;i.forEach((e,r)=>{const i=Math.min(1,Math.max(0,(t-w(r))/320));n+=e*(1-(1-i)**3);if(i>0&&r>E){E=r;if(e>0){try{SND.fx(`pop`,0,{n:r})}catch{}C.classList.remove(`up`);void C.offsetWidth;C.classList.add(`up`)}}});S.textContent=l.full(Math.round(n));if(t<w(i.length-1)+340)return requestAnimationFrame(D);S.textContent=l.full(d);C.classList.remove(`up`);void C.offsetWidth;C.classList.add(`yay`);s(C.parentNode);try{SND.fx(`rise`)}catch{}};requestAnimationFrame(D);return x}})();
};
// p-sheet-a.js
window.__D23.rest[80]=()=>{
(()=>{"use strict";const e=window.KIT;const t=(e,t)=>`cut/mini/${e}-${t}.webp`;const n=e=>`prime/art/p/${e}.webp`;const r=[`#e8562f`,`#2f8fd0`,`#23a06f`,`#fffaf0`,`#ffc857`];const i=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const a=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="#3a2a24" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const o=()=>matchMedia(`(prefers-reduced-motion:reduce)`).matches;const s=(e,t=18)=>{if(!e||o())return;const n=document.createElement(`div`);n.className=`sa-bits`;n.innerHTML=Array.from({length:t},(e,t)=>{const n=t%2?1:-1;const i=n*(98+t*13%34);const a=n*(22+t*19%44);const o=30+t*29%72;const s=t*73%360;return`<s style="--x0:${i}px;--dx:${a}px;--y:${o}px;--r:${s}deg;--d:${t%5*35}ms;background:${r[t%r.length]};${t%3?``:`border-radius:50%;`}"></s>`}).join(``);e.append(n);setTimeout(()=>n.remove(),1600)};const c=(e,t,n)=>{try{window.SND?.fx?.(e,t,n)}catch{}};const l=[{ani:`turtle`,pic:`pen-B`,say0:`아직 첫 장도 안 펼쳤어요`,say1:`차근차근 따라 적고 있어요`,sayRun:WORD2(`형광펜으로 밑줄 긋는 중이에요!`)},{ani:`squirrel`,pic:`heart`,say0:`운동화는 신발장 속에 있어요`,say1:`간식 챙기고 몸 풀고 있어요`,sayRun:`숨차도 끝까지 달리는 중이에요!`},{ani:`mole`,pic:`shield-B`,say0:`안전모만 쓰고 대기 중이에요`,say1:`표지판부터 차근차근 외워요`,sayRun:`안전거리 딱 맞춰 달리는 중이에요!`},{ani:`ant`,pic:`coin`,say0:`통장이 아직 비어 있어요`,say1:`복리 계산표에 눈이 반짝여요`,sayRun:`오늘도 차트 공부하는 중이에요!`},{ani:`owl`,pic:`watch-B`,say0:`알람을 끄고 쿨쿨 자는 중이에요`,say1:`일정표 색칠하며 정리해요`,sayRun:`손전등 켜고 시간표 짜는 중이에요!`},{ani:`snail`,pic:`bag-B`,say0:`가방을 아직 안 꺼냈어요`,say1:`빈틈없이 착착 담는 중이에요`,sayRun:`짐을 알차게 채워 넣는 중이에요!`}];function u(r,a,u){const d=S.enhance;const f=ENH.ST_MAX;const p=ENH.SB;const m=ENH.stNow;const h=()=>d.study.reduce((e,t)=>e+t,0);const g=()=>d.study.reduce((e,t,n)=>t<f&&(e<0||t<d.study[e])?n:e,-1);let _=r??m()?.sub??Math.max(0,g());let v=false;const y=o();const b=()=>{const e=m();const r=d.study[_];const a=l[_];const o=e?.sub===_;const s=r>=f;const c=o||s?`cheer`:r===0?`sleep`:`idle`;const u=o||s?`ok`:r===0?`zz`:``;const h=s?`열 단계를 모두 따서 액자에 걸었어요!`:o?a.sayRun:r===0?a.say0:a.say1;const g=s?`max`:o?`run`:``;const b=s?`10단계 합격!`:o?`지금 공부 중`:r===0?`아직 시작 전`:`${r} / ${f}단계`;const x=p.map(({name:t},r)=>{const a=d.study[r];const o=e?.sub===r;const s=r===_;const c=a>=f?`<em class="sa-st-pill done">합격</em>`:o?`<em class="sa-st-pill" data-sa-ctm="${r}">${hm(TM.left(e))}</em>`:d.next===r?`<em class="sa-st-pill nx">다음</em>`:``;const u=Array.from({length:f},(e,t)=>`<i class="${t<a?`f`:``}"></i>`).join(``);return`<button type="button" class="sa-st-card c${r}${a===0&&!o?` zz`:``}${s?` on`:``}" data-su="${r}" style="--i:${r}" aria-pressed="${s}">
          ${c}
          ${s?`<span class="sa-ck">${i}</span>`:``}
          <img src="${n(l[r].pic)}" alt="" draggable="false">
          <span>${t}</span>
          <b>${a}/${f}</b>
          <span class="sa-st-dots" aria-hidden="true">${u}</span>
        </button>`}).join(``);return`<div class="sa-wrap sa-study${!v&&!y?` sa-go`:``}">
        <div class="sa-st-top">
          <div class="sa-st-board">
            <span class="sa-st-tag ${g}">${b}</span>
            <div class="sa-st-bname"><b>${p[_].name}</b><span>${p[_].eff}</span></div>
            <div class="sa-st-eff">
              <span>${ENH.eff(_,r)}</span>
              ${!s?`<span class="sa-arr">→</span><strong>${ENH.eff(_,r+1)}</strong>`:`<strong>최고 단계</strong>`}
            </div>
            ${o?`<div class="sa-st-live"><div class="sa-st-bar"><i data-sa-bar="1" style="--p:${Math.max(4,Math.round(TM.pct(e)))}%"></i></div><span class="sa-st-tm" data-sa-tm="1">${hm(TM.left(e))}</span></div>`:``}
            ${s?`<span class="sa-st-stamp">합격!</span>`:``}
          </div>
          <div class="sa-st-buddy ${u}">
            <img src="${t(a.ani,c)}" alt="" draggable="false">
            ${r===0&&!o?`<i>쿨쿨</i>`:``}
          </div>
        </div>
        <div class="sa-st-grid">${x}</div>
        <div class="sa-say">
          <img src="${t(a.ani,s||o?`cheer`:r===0?`sleep`:`idle`)}" alt="" draggable="false">
          <p><b>${window.MINI?.[a.ani]?.name||p[_].name}</b>${h}</p>
        </div>
        <div class="sa-st-auto">
          <span>한 단계 끝나면</span>
          <div class="sa-st-seg">
            <button type="button" class="${d.auto?`on`:``}" data-au="1">이어서 하기</button>
            <button type="button" class="${!d.auto?`on`:``}" data-au="0">멈추기</button>
          </div>
        </div>
      </div>`};const x=()=>{const t=m(),n=d.study[_],r=ENH.ST_PAY[n];if(n>=f)return e.bn(`no`,`이 과목은 끝냈어요`,`data-sg="done"`);if(t?.sub===_)return e.bn(`go`,`시간 줄이기`,`data-sg="cut"`);if(t)return d.next===_?e.bn(`sub`,`다음 차례에서 빼기`,`data-sg="next"`):e.bn(`go`,`다음 차례로 정하기`,`data-sg="next"`);return S.mat[0]<r?e.bn(`sub k-2l`,`<span>종이가 ${nf(r-S.mat[0])} 모자라요</span><small>${ENH.convOf([r,0,0,0])?`다른 재료를 바꿔서 하기`:`분해해서 얻기`}</small>`,`data-sg="need"`):e.bn(`go k-2l`,`<span>공부하기</span><small class="t-pay"><span>${e.mt(`mat0`,20)}${nf(r)}</span><span>${u.mm1(ENH.ST_MIN[n])}</span></small>`,`data-sg="go"`)};const C=e.pop({title:`자격증 공부`,html:b,foot:x,low:()=>`모두 ${h()} / ${p.length*f}단계`,on:(e,t)=>{e.classList.add(`sa-pop`);if(!v){v=true;c(`pop`);if(d.study[_]>=f)s(e.querySelector(`.sa-st-top`),14)}act(e,`[data-su]`,e=>{_=+e.su;c(`tap`);t.re()});act(e,`[data-au]`,e=>{d.auto=e.au===`1`;c(`tap`);t.re()});act(e,`[data-sg]`,e=>({done:()=>toast(`열 단계를 모두 마친 과목이에요.`),cut:()=>m()&&openCut(m()),next:()=>{d.next=d.next===_?-1:_;c(`tap`);t.re()},need:()=>u.swapDo([ENH.ST_PAY[d.study[_]],0,0,0],`공부하기`,()=>u.study(_,1),()=>u.study(_))||(t.close(1),openWork(2)),go:()=>{const e=ENH.studyGo(_);if(e)toast(e);else{c(`wear`);ui();t.re();s(t.el.querySelector(`.sa-st-top`),14)}}})[e.sg]?.())},off:()=>{u.setSp(null);SY?.el?.matches?.(`.k-pg`)&&SY.re?.()}});u.setSp(C);if(a)C.el.querySelector(`[data-sg="go"]`)?.click();const w=setInterval(()=>{if(u.getSp()!==C||!C.el.isConnected)return clearInterval(w);const e=m();if(!e)return;const t=C.el.querySelector(`[data-sa-tm]`),n=C.el.querySelector(`[data-sa-bar]`),r=C.el.querySelector(`[data-sa-ctm="${e.sub}"]`);const i=hm(TM.left(e));if(t)t.textContent=i;if(n)n.style.setProperty(`--p`,`${Math.max(4,Math.round(TM.pct(e)))}%`);if(r)r.textContent=i},1e3);return C}function d(r,i,l){const u=S.gear[r].pend?null:ST.cost(r);if(u&&!afford(u))return toast(`재료가 모자라요. ${matText(u)}이 들어요.`);const d=ST.reroll(r,i);if(d.wish)return l.wish(r,d.wish);if(!d.neu)return toast(d.why);const f=S.gear[r];const p=ST.cmp(r,{...f,lines:d.neu});const m=p.d>0;const h=p.d<0;const g=p.d===0;const _=o();const v=(e,t)=>e.map(e=>{const n=t&&!t.some(t=>t.id===e.id);return`<div class="sa-rl-li${n?` nw`:``}">
        ${l.ic(e.id,24)}
        <span>${e.name}${n?`<em class="sa-rl-nw">새</em>`:``}</span>
        <b>${e.val}</b>
      </div>`}).join(``);c(m?`rare`:`cap`);const y=e.pop({title:`새 능력이 나왔어요`,html:`<div class="sa-wrap sa-roll${_?``:` sa-go`}">
        <div class="sa-rl-top ${m?`up`:g?`dn eq`:`dn`}">
          ${m?`<div class="pw5-flag"></div>`:``}
          <div class="sa-rl-sign">
            <small>${m?`새것으로 바꾸면`:g?`전투력 변화`:`지금 것이 더 세요`}</small>
            <b data-sa-delta="1">${p.d?_?l.sg(p.d):p.d>0?`+0`:`-0`:`그대로`}</b>
          </div>
          <div class="sa-rl-mates">
            <img src="${t(m?`squirrel`:`hedgehog`,m?`cheer`:`cry`)}" alt="" draggable="false">
            <img src="${t(m?`ant`:`turtle`,m?`cheer`:`idle`)}" alt="" draggable="false">
          </div>
        </div>
        <div class="sa-rl-vs">
          <div class="sa-rl-card old ${h?`win`:m?`lose`:``}">
            ${h?`<u>더 세요</u>`:``}
            <div class="sa-rl-chd"><h4>지금 것</h4></div>
            <div class="sa-rl-lines">${v(d.old)}</div>
            <div class="sa-rl-pow"><span>전투력</span><b>${l.full(p.p0)}</b></div>
          </div>
          <span class="sa-rl-arrow" aria-hidden="true">${a}</span>
          <div class="sa-rl-card neu ${m?`win`:h?`lose`:``}">
            ${m?`<u>더 세요</u>`:``}
            <div class="sa-rl-chd"><h4>새로 나온 것</h4></div>
            <div class="sa-rl-lines">${v(d.neu,d.old)}</div>
            <div class="sa-rl-pow"><span>전투력</span><b>${l.full(p.p1)}</b></div>
          </div>
        </div>
        ${ST.left(r)>1?`<button type="button" class="sa-rl-again" data-ag="1">
          <img src="${n(`t-cap`)}" alt="" draggable="false">
          <div><b>센 쪽을 남기고 한 번 더</b><small>직접 고르기까지 ${ST.left(r)-1}번 남았어요</small></div>
          <span class="sa-rl-cost">${e.cost(ST.cost(r))}</span>
        </button>`:``}
      </div>`,foot:`${e.bn(m?`sub`:`go`,`지금 것 두기`,`data-y="0"`)}${e.bn(m?`go`:`sub`,`새것으로`,`data-y="1"`)}`,off:e=>e.done||l.win(r,0),on:(e,t)=>{e.classList.add(`sa-pop`);const n=performance.now();e.addEventListener(`click`,e=>{if(e.isTrusted&&performance.now()-n<320)e.stopPropagation()},true);const i=e=>{ST.choose(r,e);c(e?`wear`:`tap`);l.redo();t.done=1;t.close(1);l.win(r,0)};act(e,`[data-y]`,e=>i(e.y===`1`));act(e,`[data-ag]`,()=>{if(!afford(ST.cost(r)))return toast(`재료가 모자라요.`);ST.choose(r,m);t.done=1;t.close(1);l.redo();l.roll(r)})}});if(!_&&p.d){const e=y.el.querySelector(`[data-sa-delta]`),t=y.el.querySelector(`.sa-rl-sign`),n=y.el.querySelector(`.sa-rl-top`);const r=performance.now();const i=a=>{if(!e||!e.isConnected)return;const o=Math.min(1,Math.max(0,(a-r)/420));const c=Math.round(p.d*(1-(1-o)**3));e.textContent=c?l.sg(c):p.d>0?`+1`:`-1`;if(o<1)return requestAnimationFrame(i);e.textContent=l.sg(p.d);if(m){t?.classList.add(`yay`);s(n,18)}};requestAnimationFrame(i)}return y}const f={atk:[`g-atk`,`공격`,`ant`],aspd:[`g-atk`,`공격`,`ant`],boss:[`g-atk`,`공격`,`ant`],finalDmg:[`g-atk`,`공격`,`ant`],pierce:[`g-atk`,`공격`,`ant`],hp:[`g-def`,`생존`,`turtle`],def:[`g-def`,`생존`,`turtle`],dodge:[`g-def`,`생존`,`meerkat`],regen:[`g-def`,`생존`,`turtle`],counter:[`g-def`,`생존`,`hedgehog`],critRes:[`g-def`,`생존`,`mole`],heavyRes:[`g-def`,`생존`,`mole`],crit:[`g-spc`,`치명`,`squirrel`],critDmg:[`g-spc`,`치명`,`squirrel`],combo:[`g-spc`,`연타`,`squirrel`],skill:[`g-spc`,`기술`,`owl`],charge:[`g-spc`,`기술`,`owl`],stun:[`g-spc`,`특수`,`owl`],gold:[`g-rew`,`보상`,`ant`],exp:[`g-rew`,`성장`,`snail`]};const p=[`#f08a2c`,`#23a06f`,`#2f8fd0`,`#e0a010`,`#e8562f`,`#74921c`];function m(n,r){const i=r.DEF[n],a=r.isOpen(n),s=r.real(),l=ST.more(n);const u=ST.from(n).filter(e=>e.v);const d=u.reduce((e,t)=>e+Math.max(0,t.v),0)||1;const m=ST.miles(n),h=s.v[n];const g=e=>S.gear[e]?.lines?.some(e=>r.base(e.id)===r.base(l.id)||e.id===l.id);const _=l.slots.filter(e=>S.gear[e.i]);const v=_.filter(e=>e.p&&!g(e.i)).sort((e,t)=>t.p-e.p)[0]||_.find(e=>e.p);const y=m.find(e=>!e.on),b=i.s>=100?i.s:0;const x=e=>Math.max(0,Math.min(1,(e-b)/Math.max(1,i.h-b)));const[C,w,T]=f[n]||[`g-atk`,`능력`,`ant`];const E=o(),D=r.val(n);const O=a?r.EX[n](s):`${e.i(RK[ST.openAt(n)][0])} 되면 열려요.`;const k=!a?`sleep`:h>0?`cheer`:`idle`;c(`pop`);return e.pop({title:r.name(n),html:`<div class="sa-wrap sa-detail${E?``:` sa-go`}">
        <div class="sa-dt-top ${C}${a?``:` lk`}">
          ${window.DEMO1?`<div class="sa-dt-demo"><canvas class="t-dm" aria-hidden="true"></canvas></div>${DEMO1.cap[n]?`<p class="sa-dt-cap">${DEMO1.cap[n]}</p>`:``}`:``}
          <div class="sa-dt-hero">
            <span class="sa-dt-ic">${r.ic(n,34)}</span>
            <div class="sa-dt-val">
              <b data-sa-val="1">${D}</b>
              <small>${a?w:`${RK[ST.openAt(n)][0]} 개방`}</small>
            </div>
          </div>
          <div class="sa-say">
            <img src="${t(a?T:`owl`,k)}" alt="" draggable="false">
            <p><b>${a?`실전 체감`:`곧 열려요`}</b>${O}</p>
          </div>
        </div>
        ${i.h?`<div class="sa-dt-box">
          <div class="sa-dt-hd"><h3>달성 보너스</h3><span>끝 ${i.h}%</span></div>
          <div class="sa-dt-track">
            <div class="sa-dt-fill" style="--p:${(x(h)*100).toFixed(1)}%"></div>
            ${m.map(e=>`<span class="sa-dt-dot${e.on?` on`:``}" style="left:${Math.min(96.5,Math.max(3.5,x(e.at)*100)).toFixed(1)}%"></span>`).join(``)}
          </div>
          <div class="sa-dt-meta"><span>${y?`<b>${y.at}%</b> 되면 ${y.bonus}`:m.length?`덤을 모두 받았어요!`:`${i.so}%부터는 절반씩 올라요`}</span></div>
        </div>`:``}
        ${a&&l.gain?`<div class="sa-dt-box">
          <div class="sa-dt-hd"><h3>새 장비에 붙으면</h3><span class="sa-dt-gain">전투력 +${r.full(l.gain)}</span></div>
          <div class="sa-dt-slots">${_.map(t=>e.cell(S.gear[t.i].t,t.i,{d:`data-g="${t.i}"`,on:g(t.i),n:t.p?Math.round(t.p*100)+`%`:`기본`})).join(``)}</div>
          <p class="sa-dt-hint">숫자는 ${l.rr?`줄 하나를 손볼 때`:l.neu?`새 장비에 붙어`:`다시 뽑을 때`} 나올 확률, 체크는 이미 붙은 칸이에요</p>
        </div>`:``}
        ${u.length?`<div class="sa-dt-box">
          <div class="sa-dt-hd"><h3>어디서 왔나요</h3><span>${u.length}곳</span></div>
          <div class="sa-dt-from">${u.map((e,t)=>{const n=e.name.replace(`추가 줄`,`능력`).replace(`짝 능력치`,`특기`).replace(/ %$/,``).replace(`부드러운 상한을 넘어 절반`,`선을 넘어 절반만`).replace(`상한을 넘어`,`끝을 넘어`).replace(` %로`,`로`);const r=e.v<0?Math.min(100,Math.max(8,Math.round(Math.abs(e.v)/d*100))):Math.min(100,Math.max(6,Math.round(e.v/d*100)));const i=e.v<0?`#e8562f`:p[t%p.length];return`<div class="sa-dt-frow${e.v<0?` neg`:``}"><span>${n}</span><span class="sa-dt-fbar"><i style="--p:${r}%;--c:${i};--i:${t}"></i></span><b>${e.val}</b></div>`}).join(``)}</div>
        </div>`:``}
      </div>`,foot:a&&v&&l.neu?e.bn(`go`,`장비 뽑으러 가기`,`data-tp="1"`):a&&v?e.bn(`go`,`${SLOT[v.i]}에 붙이러 가기 <em>${Math.round(v.p*100)}%</em>`,`data-g="${v.i}"`):a?e.bn(`go`,`도감에서 올리기`,`data-bk="1"`):e.bn(`go`,`승진 보러 가기`,`data-rk="1"`),on:(e,t)=>{e.classList.add(`sa-pop`);const i=e.querySelector(`.t-dm`);if(i&&window.DEMO1)DEMO1(i,n,a);act(e,`[data-g]`,e=>{c(`tap`);if(window.GEARBRIDGE)t.close(1);r.win(+e.g,0)});act(e,`[data-tp]`,()=>{t.close(1);window.PPC?.goDraw?.()});act(e,`[data-bk]`,()=>{t.close();r.openBook()});act(e,`[data-rk]`,()=>{t.close();r.openCareer()})}})}const h=[[`atk`,`공격력`,`atk`],[`hp`,`체력`,`hp`],[`def`,`방어력`,`def`],[`crit`,`치명타 확률`,`crit`],[`critDmg`,`치명타 피해`,`critDmg`],[`skill`,`기술 피해`,`skill`],[`boss`,`보스 피해`,`boss`],[`mob`,`일반 적 피해`,`combo`],[`gold`,`골드 획득`,`gold`],[`idle`,`자리 비운 골드`,`exp`]];const g={skill:`stat-icons-3/1`,boss:`stat-icons-3/2`,gold:`items-1/5`,exp:`stat-icons-3/7`};const _=t=>{if(e.IT[t]&&t!==`gold`)return`<span class="k-mt" style="width:28px;height:28px"><img src="cut/ui/${e.IT[t]}.webp" alt="" draggable="false"></span>`;if(g[t])return`<span class="k-mt" style="width:28px;height:28px">${e.art(g[t],`<svg viewBox="0 0 48 48">${window.OLD?.ST?.[t]||``}</svg>`)}</span>`;return`<span class="k-mt" style="width:28px;height:28px"><svg viewBox="0 0 48 48">${window.OLD?.ST?.[t]||``}</svg></span>`};const v=(e,t=2)=>`+`+ +(e*100).toFixed(t)+`%`;function y(){const n=window.CODEX;if(!n)return null;const r=n.calc(),i=n.MAX;const a=h.map(([e])=>Math.min(1,(r[e]||0)/Math.max(.001,i[e])));const l=h.filter(([e])=>(r[e]||0)>0).length;const u=Math.round(a.reduce((e,t)=>e+t,0)/h.length*100);const d=Math.max(...a);const f=d>0?a.indexOf(d):-1;const p=6*n.V.hold;const m=Math.min(100,Math.round((r.hold||0)/Math.max(1,p)*100));const g=!!document.querySelector(`.pb-pg, .k-pg`);const y=o();const b=[[`snail`,l>=1?`cheer`:`sleep`],[`squirrel`,l>=4?`cheer`:l>=1?`idle`:`sleep`]];const x=h.map(([e,t,n],o)=>{const s=r[e]||0;const c=s>0?Math.max(7,Math.round(a[o]*100)):0;return`<div class="sa-bk-c c${o}${s>0?``:` zz`}" style="--i:${o}">
        ${o===f?`<u>으뜸!</u>`:``}
        <div class="sa-bk-crow">${_(n)}<div class="sa-bk-ctxt"><span>${t}</span><b>${s>0?v(s):`0%`}</b></div></div>
        <div class="sa-bk-barw"><span class="sa-bk-bar"><i style="--p:${c}%;--i:${o}"></i></span><small>끝 ${v(i[e],1).slice(1)}</small></div>
      </div>`}).join(``);c(l>0?`rise`:`pop`);const C=e.pop({title:`모은 힘`,html:`<div class="sa-wrap sa-bookpow${y?``:` sa-go`}">
        <div class="sa-bk-top">
          <div class="pw5-flag"></div>
          <div class="sa-bk-sign">
            <small>장비를 교체해도 영원히 남아요</small>
            <div class="sa-bk-sign-row">
              <b data-sa-cnt="1">${y?`${l} / 10가지`:`0 / 10가지`}</b>
              <em>채움 ${u}%</em>
            </div>
          </div>
          <div class="sa-bk-crew">
            ${b.map(([e,n],r)=>`<span class="sa-bk-m${n===`sleep`?` zz`:``}" style="--i:${r}">
              <img src="${t(e,n)}" alt="" draggable="false">
              ${n===`sleep`?`<i>쿨쿨</i>`:``}
            </span>`).join(``)}
          </div>
        </div>
        <div class="sa-bk-grid">${x}</div>
        <div class="sa-bk-hold">
          <img src="${t(`snail`,r.hold>0?`cheer`:`sleep`)}" alt="" draggable="false">
          <div class="sa-bk-htxt">
            <div class="sa-bk-htop"><b>자리 비운 골드 보관 +${r.hold||0}분</b><small>끝 ${p}분</small></div>
            <span class="sa-bk-bar"><i style="--p:${m}%;--b:#23a06f;background:#23a06f"></i></span>
          </div>
        </div>
      </div>`,foot:g?e.bn(`go`,`계속 모으기`,`data-ok="1"`):e.bn(`go`,`도감 채우러 가기`,`data-bk="1"`),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-ok]`,()=>t.close());act(e,`[data-bk]`,()=>{t.close(1);window.openBook?.(-1)})}});if(!y){const e=C.el.querySelector(`[data-sa-cnt]`),t=C.el.querySelector(`.sa-bk-sign`),n=C.el.querySelector(`.sa-bk-top`);const r=performance.now();const i=a=>{if(!e||!e.isConnected)return;const o=Math.min(1,Math.max(0,(a-r)/460));const c=Math.round(l*(1-(1-o)**3));e.textContent=`${c} / 10가지`;if(o<1)return requestAnimationFrame(i);e.textContent=`${l} / 10가지`;if(l>0){t?.classList.add(`yay`);s(n,18)}};requestAnimationFrame(i)}return C}function b(r,i,o){ST.sync();let s=r;const l=o.keys();const u=()=>S.gear[s];const d=()=>!u()?``:l[h.tab]===`en`?o.plan(s)<D8.enhCap[u().t]&&ENH.enough(ENH.costOf(o.plan(s)+1)):l[h.tab]===`ab`?u().lines.length&&afford(ST.cost(s)):``;const f=(t,n)=>`<button type="button" class="sa-wn-mv ${n}" data-mv="${t}" aria-label="${t<0?`앞 장비`:`다음 장비`}">${e.ic.go}</button>`;const p=()=>{const t=u();if(!t){return`<div class="sa-wn-head">${f(-1,`l`)}${e.cell(0,s,{gone:1})}<div class="sa-wn-info"><h3>${SLOT[s]}</h3><p>아직 비어 있는 칸이에요</p></div>${f(1,`r`)}</div>`}const n=Math.round(slotP(s)-t.p);return`<div class="sa-wn-head">
        ${f(-1,`l`)}
        ${e.cell(t.t,s,{q:t.q})}
        <div class="sa-wn-info">
          <h3>${itemName(s,t.t)}${enhOn(s)?`<em>+${enhOn(s)}</em>`:``}</h3>
          <p>${gname(t.t)} 등급 · 레벨 ${t.l}</p>
          <span class="sa-wn-sum">총 힘 <b>${o.full(t.p+n)}</b></span>
        </div>
        ${f(1,`r`)}
      </div>`};const m=r=>{const i=u();if(!i){return`<div class="sa-wrap sa-win">${p()}<div class="sa-empty"><img src="${t(`mole`,`sleep`)}" alt="" draggable="false"><b>${SLOT[s]} 칸이 비어 있어요</b><p>뽑기를 하면 빈 칸부터 채워져요.${S.enh[s]?` 이 칸의 연수 +${S.enh[s]}은 그대로 남아 있어요.`:``}</p></div></div>`}const c=l[r.tab];let d=``;if(c===`ab`){const n=ST.left(s),r=ST.WISH-n;const a=i.lines.length?`<div class="sa-wn-lines">${i.lines.map((t,n)=>`<div class="sa-wn-li${t.uniq?` uniq`:``}">${o.ic(t.id,30)}<div><h4>${t.name}${o.core(t.id)?` <u class="t-core">특기</u>`:``}${t.uniq?` <u class="t-core">고유</u>`:``}</h4>${e.bar(t.q)}</div><b>${t.val}</b>${t.uniq?``:`<button type="button" class="sa-wn-lk${t.lock?` on`:``}" data-lk="${n}" aria-label="${t.lock?`잠금 풀기`:`잠그기`}">${e.ic.lock}</button>`}</div>`).join(``)}</div>`:`<div class="sa-empty"><img src="${t(`owl`,`sleep`)}" alt="" draggable="false"><b>아직 추가 능력이 없어요</b><p>${gname(D8.grades.findIndex(e=>e.lines))} 등급부터 능력이 붙어요.</p></div>`;const c=i.lines.length?`<div class="sa-dt-box"><div class="sa-dt-hd"><h3>직접 고르기까지</h3><span class="sa-dt-gain">${n}번 남음</span></div><div class="sa-dt-track"><div class="sa-dt-fill" style="--p:${Math.round(r/ST.WISH*100)}%"></div></div></div>`:``;const l=S.inv[s].reduce((e,t)=>e+t,0);const u=`<div class="sa-wn-links">
          <button type="button" class="sa-wn-lbtn c0" data-l="own"><div><b>보관한 ${SLOT[s]}</b><small>${l}개</small></div>${e.ic.go}</button>
          <button type="button" class="sa-wn-lbtn c1" data-l="odds"><div><b>나올 확률</b><small>표 보기</small></div>${e.ic.go}</button>
          <button type="button" class="sa-wn-lbtn c2" data-l="ban"><div><b>싫은 능력 막기</b><small>${(S.ban||[]).length}/${ST.banMax()}</small></div>${e.ic.go}</button>
          <button type="button" class="sa-wn-lbtn c3" data-l="mem"><div><b>기억해 둔 능력</b><small>최고 기록</small></div>${e.ic.go}</button>
        </div>`;d=`${a}${c}${u}`}else if(c===`en`){const r=D8.enhCap[i.t],c=S.enhance.q,l=o.plan(s),u=TM.find(`enh`)[0],f=l>=r;const p=`<div class="sa-wn-track">${Array.from({length:Math.min(20,Math.max(r,S.enh[s]))},(e,t)=>`<i class="${t<S.enh[s]?`on`:t<l?`pd`:``} ${(t+1)%5?``:`m`}"></i>`).join(``)}</div>`;if(f){d=`<div class="sa-wn-stage">${e.cell(i.t,s,{p:S.enh[s]})}</div>${p}<div class="sa-empty"><img src="${t(`owl`,`cheer`)}" alt="" draggable="false"><b>+${r} 끝까지 마쳤어요!</b><p>등급을 올리면 연수를 더 보낼 수 있어요.</p></div>`}else{const t=l+1,r=ENH.odds(s,t),f=S.enh[s];S.enh[s]=l;const m=ST.power({enh:S.enh.map((e,t)=>t===s?l:e)});S.enh[s]=t;const h=ST.power({enh:S.enh.map((e,n)=>n===s?t:e)});S.enh[s]=f;d=`<div class="sa-wn-stage">${e.cell(i.t,s,{p:l})}<span class="sa-sw-arr">${a}</span><div class="big">${e.cell(i.t,s,{p:t})}</div></div>
            <div class="sa-wn-bigp">전투력 <b>+${o.full(Math.max(1,h-m))}</b></div>${p}
            <div class="sa-wn-kv">
              <div><span>수료할 확률</span><b>${+(r*100).toFixed(1)}%</b></div>
              <div><span>걸리는 시간</span><b>${o.mm1(ENH.minOf(t))}</b></div>
              <div><span>연수원 자리</span><b>${c.length} / ${D8.enhQueue}</b></div>
              ${r<1?`<div><span>꼭 수료</span><b>${ENH.ROW(t).maxTry-S.enhTry[s]}번 안에</b></div>`:`<div><span>연수 유지</span><b>교체해도 남음</b></div>`}
            </div>
            ${u?`<button type="button" class="sa-rl-again" data-l="cut"><img src="${n(`watch-B`)}" alt="" draggable="false"><div><b>속성반으로 바로 끝내기</b><small>${hm(TM.left(u))} 남았어요</small></div></button>`:``}`}}else{d=o.T[c][1](s,i)}return`<div class="sa-wrap sa-win">${p()}${d}</div>`};const h=e.pop({title:()=>SLOT[s],tabs:l.map(e=>o.T[e][0]),tab:i,html:m,foot:t=>u()?o.T[l[t.tab]][2](s,u()):e.bn(`go`,S.inv[s].some(Boolean)?`보관함에서 장착`:`뽑으러 가기`,`data-f="${S.inv[s].some(Boolean)?`own`:`tap`}"`),low:e=>l[e.tab]===`en`&&u()?`연수는 칸에 붙어서 장비를 교체해도 남아요`:``,on:(e,t)=>{e.classList.add(`sa-pop`,`t-win`);e.classList.toggle(`t-enh`,l[t.tab]===`en`);act(e,`[data-mv]`,e=>{c(`tap`);s=(s+ +e.mv+12)%12;t.re()});act(e,`[data-lk]`,e=>{const n=ST.lock(s,+e.lk);if(typeof n===`string`&&n)toast(n);c(`tap`);t.re()});act(e,`[data-l]`,e=>o.LINK[e.l](s,()=>o.win(s,t.tab)));act(e,`[data-gm]`,()=>o.soon());act(e,`[data-f]`,e=>({roll:()=>o.roll(s),merge:()=>{t.close(1);openWork(u().q===maxQ(u().t)?1:0)},send:()=>o.send(s),sure:()=>o.send(s,1),own:()=>o.LINK.own(s,()=>o.win(s)),tap:()=>{t.close(1);window.PPC?.goDraw?.()},book:()=>{t.close(1);openBook(1)},soon:()=>o.soon()})[e.f]?.())}});let g=[s,h.tab,d()].join();const _=setInterval(()=>{if(e.top!==h||!h.el.isConnected)return clearInterval(_);const t=[s,h.tab,d()].join();if(t===g)return;const n=t.replace(/[^,]*$/,``)===g.replace(/[^,]*$/,``);g=t;if(n)h.re()},500);return h}function x(r,i,a){const s=a.own(r);const l=s.filter(e=>e.d>0).length;const u=o();c(`pop`);return e.pop({title:`보관한 ${SLOT[r]}`,html:`<div class="sa-wrap sa-own${u?``:` sa-go`}">
        <div class="sa-ow-top">
          <img class="sa-ow-box" src="${n(`k-boxes`)}" alt="" draggable="false">
          <div>
            <small>${SLOT[r]} 서랍장</small>
            <b>${s.length}개</b>${l?`<em>더 센 것 ${l}</em>`:``}
          </div>
          <img class="sa-ow-pet" src="${t(`ant`,l?`cheer`:s.length?`idle`:`sleep`)}" alt="" draggable="false">
        </div>
        ${s.length?`<div class="sa-ow-list">${s.slice(0,24).map((t,n)=>`<div class="sa-ow-card${t.d>0?` up`:t.d<0?` dn`:``}" style="--i:${Math.min(n,8)}">
            ${e.cell(t.t,r,{q:t.q,c:`t-c52`})}
            <div class="sa-ow-mid">
              <h4>${itemName(r,t.t)}${t.d>0?`<em>더 세요</em>`:``}</h4>
              <p>레벨 ${t.l}${t.c>1?` · ${t.c}개`:``}</p>
              <b>${t.d?a.sg(t.d):`전투력 같아요`}</b>
            </div>
            <button type="button" class="sa-ow-wear" data-n="${t.n}">${S.gear[r]?`교체하기`:`장착하기`}</button>
          </div>`).join(``)}</div>`:`<div class="sa-empty"><img src="${t(`ant`,`sleep`)}" alt="" draggable="false"><b>아직 보관한 것이 없어요</b><p>새 ${(e=>e+(/[가-힣]$/.test(e)&&(e.charCodeAt(e.length-1)-44032)%28?`을`:`를`))(String(SLOT[r]||``))} 뽑아 보관하면 여기에 쌓여요.</p></div>`}
      </div>`,foot:e.bn(`sub`,`돌아가기`,`data-bk="1"`),off:e=>e.done||i?.(),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-bk]`,()=>t.close());act(e,`[data-n]`,e=>{const n=power();a.put(r,+e.n);c(`wear`);a.redo();const i=power();toast(i===n?`장착했어요.`:`전투력 ${a.sg(i-n)}`);t.done=1;t.close(1)})}})}function C(n,r,i){const a=ST.banMax();const s=o();let l=false;c(`pop`);return e.pop({title:`싫은 능력 막기`,html:()=>{const r=(S.ban||[]).length;const o=ST.odds(n,S.gear[n]?.t??2).filter(e=>e.open);const c=a?`<span class="sa-bn-pips">${Array.from({length:a},(e,t)=>`<i class="${t<r?`on`:``}"></i>`).join(``)}</span>`:``;const u=!a?`sleep`:r>0?`cheer`:`idle`;return`<div class="sa-wrap sa-ban${!l&&!s?` sa-go`:``}">
          <div class="sa-bn-top">
            <img src="${t(`meerkat`,u)}" alt="" draggable="false">
            <div class="sa-bn-info">
              <div class="sa-bn-cnt"><b>${a?`${r} / ${a}칸`:`아직 잠김`}</b>${c}</div>
              <p>${a?`${a}개까지 막아요. 막은 능력은 모든 칸에서 안 나와요.`:`${e.i(RK[3][0])} 되면 하나, ${e.i(RK[5][0])} 되면 두 개를 막을 수 있어요.`}</p>
            </div>
          </div>
          <div class="sa-bn-grid">${o.map((e,t)=>`<button type="button" class="sa-bn-card${e.ban?` on`:``}" data-x="${e.id}" style="--i:${Math.min(t,10)}" aria-pressed="${!!e.ban}">
            ${e.ban?`<em class="sa-bn-tag">막음</em>`:``}
            ${i.ic(e.id,30)}
            <div><h4>${e.name}</h4><small>${e.ban?`막았어요`:Math.round(e.p*100)+`%`}</small></div>
          </button>`).join(``)}</div>
        </div>`},foot:e.bn(`go`,`완료`,`data-ok="1"`),off:()=>r?.(),on:(e,t)=>{e.classList.add(`sa-pop`);l=true;act(e,`[data-ok]`,()=>t.close());act(e,`[data-x]`,e=>{const n=ST.ban(e.x);if(typeof n===`string`&&n)toast(n);c(`tap`);t.re()})}})}function w(n,r,i){const a=D8.grades.map((e,t)=>[t,S.mem?.[n+`-`+t]?.L]).filter(e=>e[1]?.length).reverse();const s=o();c(`pop`);return e.pop({title:`기억해 둔 능력`,html:`<div class="sa-wrap sa-mem${s?``:` sa-go`}">
        <div class="sa-mm-top">
          <img src="${t(`owl`,a.length?`idle`:`sleep`)}" alt="" draggable="false">
          <div>
            <b>${a.length?`${a.length}개 등급 기록`:`비어 있는 수첩`}</b>
            <p>등급마다 가장 좋았던 능력을 기억해요. 그 등급을 다시 장착하면 그대로 붙어요.</p>
          </div>
        </div>
        ${a.length?`<div class="sa-mm-list">${a.map(([t,r],a)=>`<div class="sa-mm-card" style="--i:${a}">
            ${e.cell(t,n,{c:`t-c52`})}
            <div class="sa-mm-lines">${ST.view(r,t,1).map(e=>`<div class="sa-mm-row">${i.ic(e.id,20)}<span>${e.name}</span><b>${e.val}</b></div>`).join(``)}</div>
          </div>`).join(``)}</div>`:`<div class="sa-empty"><img src="${t(`owl`,`sleep`)}" alt="" draggable="false"><b>아직 기억해 둔 능력이 없어요</b><p>등급이 오르면 잠근 능력 하나를 먼저 물려받아요.</p></div>`}
      </div>`,foot:e.bn(`go`,`좋아요`,`data-ok="1"`),off:()=>r?.(),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-ok]`,()=>t.close())}})}function T(n,r,i,s){const l=()=>ENH.convOf(n);if(!l())return false;const u=o();c(`pop`);e.pop({title:`재료를 바꿔서 할까요?`,html:()=>{const n=l();const r=n?.steps||[];const i=r.some(([e,,t])=>t>e);return`<div class="sa-wrap sa-swap${u?``:` sa-go`}">
          <div class="sa-sw-top">
            <img src="${t(`turtle`,`cheer`)}" alt="" draggable="false">
            <div><b>가진 재료로 딱 맞춰 바꿔요</b><p>모자란 양만큼만 바로 바꿔서 진행해요.</p></div>
          </div>
          <div class="sa-sw-steps">${r.map(([t,r,i,o])=>`<div class="sa-sw-card">
            <div class="sa-sw-side">${e.mt(`mat`+t,34)}<div><h4>${D8.mats[t]} ${nf(r)}</h4><p>남는 것 ${nf(n.left[t])}</p></div></div>
            <span class="sa-sw-arr">${a}</span>
            <div class="sa-sw-side to">${e.mt(`mat`+i,34)}<div><h4>${D8.mats[i]} ${nf(o)}</h4><p>받는 양</p></div></div>
          </div>`).join(``)}</div>
          ${i?`<div class="sa-warn">귀한 재료로 올려 바꾸면 절반을 잃어요.</div>`:``}
        </div>`},foot:`${e.bn(`sub k-s`,`그만두기`,`data-n="1"`)}${e.bn(`go`,`바꿔서 ${r}`,`data-y="1"`)}`,off:e=>e.done||s?.(),on:(e,t)=>{e.classList.add(`sa-pop`,`t-cvw`);act(e,`[data-n]`,()=>t.close());act(e,`[data-y]`,()=>{const e=l();if(!e)return t.close();ENH.convDo(e);t.done=1;t.close(1);i?.()})}});return true}function E(n,r,i){const a=S.gear[n].t;const l=r.map(e=>[e,ST.up(e)]).sort((e,t)=>t[1]-e[1]);const u=o();c(`rare`);const d=e.pop({title:`원하는 능력을 골라요`,html:`<div class="sa-wrap sa-wish${u?``:` sa-go`}">
        <div class="sa-ws-top">
          <div class="pw5-flag"></div>
          <div class="sa-ws-sign">
            <small>${ST.WISH}번째 확정 기회</small>
            <b>고른 능력 꼭 나와요!</b>
          </div>
          <div class="sa-ws-mates">
            <img src="${t(`squirrel`,`cheer`)}" alt="" draggable="false">
            <img src="${t(`ant`,`cheer`)}" alt="" draggable="false">
          </div>
        </div>
        <div class="sa-ws-list">${l.map(([e,t],n)=>`<button type="button" class="sa-ws-card${n===0?` top`:``}" data-w="${e}" style="--i:${Math.min(n,8)}">
          ${n===0?`<u>가장 세요</u>`:``}
          ${i.ic(e,34)}
          <div><h4>${i.name(e)}</h4><p>${i.range(a,e)}</p></div>
          <b>+${i.big(t)}</b>
        </button>`).join(``)}</div>
      </div>`,off:e=>e.done||i.win(n,0),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-w]`,e=>{t.done=1;t.close(1);i.roll(n,e.w)})}});if(!u)setTimeout(()=>s(d.el.querySelector(`.sa-ws-top`),16),240);return d}function D(n,r){const i=n&&n!==`std`?n:undefined;const l=ST.best(i);if(!l.list.length){if(!i&&S.sv)S.sv.dress=``;SY?.re?.();return toast(i?`장착한 장비가 이 보스에게도 가장 강해요.`:`이미 가장 강한 장비를 장착했어요.`)}const u=power(),d=l.p,f=d<u,p=i?ST.KIND[i].name:``;const m=Math.round(l.p1-l.p0);const h=o();c(`rise`);const g=e.pop({title:i?`${p} 맞춤`:window.PLAIN?PLAIN.EQUIP_LABEL:`한 번에 장착`,html:`<div class="sa-wrap sa-fit${h?``:` sa-go`}">
        <div class="sa-ft-top">
          <div class="pw5-flag"></div>
          <div class="sa-ft-sign">
            <small>${i?`${p} 상대 힘 변화`:`바꾸면 전투력`}</small>
            <b data-sa-fitd="1">${h?r.sg(m):`+0`}</b>
            <em>${r.full(l.p0)} → ${r.full(l.p1)}</em>
          </div>
          <div class="sa-ft-mates">
            ${i&&r.em?r.em(i,68):`<img src="${t(`mole`,`cheer`)}" alt="" draggable="false">`}
            <img src="${t(`ant`,`cheer`)}" alt="" draggable="false">
          </div>
        </div>
        ${i&&f?`<div class="sa-warn">평소 전투력은 ${r.full(u-d)} 내려가요. 이 보스를 이긴 뒤 평소대로 돌아오면 돼요.</div>`:``}
        <div class="sa-dt-hd"><h3>${l.list.length}칸이 바뀌어요</h3><span>평소 ${r.full(u)} → ${r.full(d)}</span></div>
        <div class="sa-ft-list">${l.list.map((t,n)=>{const o=S.gear[t.i];const s=ST.power({i:t.i,g:t.g})-u;const c=i?ST.power({i:t.i,g:t.g,foe:i})-l.p0:s;const d=e=>e.lines.map(e=>e.id);const f=t.g.lines.filter(e=>!o||!d(o).includes(e.id)).sort((e,t)=>(t.id===ST.KIND[i]?.wk)-(e.id===ST.KIND[i]?.wk))[0];return`<div class="sa-ft-card${c>=0?` up`:` dn`}" style="--i:${n}">
            ${o?e.cell(o.t,t.i,{q:o.q,c:`t-c52`}):`<span class="sa-ft-emp">빈칸</span>`}
            <span class="sa-ft-arr">${a}</span>
            ${e.cell(t.g.t,t.i,{q:t.g.q,c:`t-c52`})}
            <div class="sa-ft-mid"><h4>${SLOT[t.i]}</h4><p>${f?`${f.name} ${f.val}`:`레벨 ${t.g.l}`}</p></div>
            <b>${r.sg(c)}</b>
          </div>`}).join(``)}</div>
      </div>`,foot:`${e.bn(`sub k-s`,`그만두기`,`data-n="1"`)}${e.bn(`go`,`교체하기 <em>+${r.full(l.p1-l.p0)}</em>`,`data-y="1"`)}`,low:`기존 장비의 능력을 물려받은 뒤의 숫자예요`,on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-n]`,()=>t.close());act(e,`[data-y]`,()=>{const e=()=>i?ST.vsPower(i):power(),n=e();l.list.forEach(e=>r.put(e.i,e.n));(S.sv||={top:{}}).dress=i||``;c(`wear`);t.close(1);r.redo();toast(`${l.list.length}칸을 교체했어요.<br>${i?`${p} 상대 힘`:`전투력`} ${r.sg(e()-n)}`)})}});if(!h&&m>0){const e=g.el.querySelector(`[data-sa-fitd]`),t=g.el.querySelector(`.sa-ft-sign`),n=g.el.querySelector(`.sa-ft-top`);const i=performance.now();const a=o=>{if(!e||!e.isConnected)return;const c=Math.min(1,Math.max(0,(o-i)/420));e.textContent=r.sg(Math.max(1,Math.round(m*(1-(1-c)**3))));if(c<1)return requestAnimationFrame(a);e.textContent=r.sg(m);t?.classList.add(`yay`);s(n,16)};requestAnimationFrame(a)}return g}function O(t,n,r,i){let a=t??0;let o=Math.max(2,n??S.gear[a]?.t??2);c(`pop`);return e.pop({title:`능력이 나올 확률`,html:()=>{const t=D8.grades[o];const n=ST.odds(a,o).sort((e,t)=>t.p-e.p||e.at-t.at);return`<div class="sa-wrap sa-odds">
          <div class="sa-od-pick">
            <div class="sa-od-slots">${SLOT.map((t,n)=>e.cell(o,n,{d:`data-a="${n}"`,on:n===a})).join(``)}</div>
            <div class="sa-od-grades">${D8.grades.map((t,n)=>t.lines?`<button type="button" class="sa-od-gbtn${n===o?` on`:``}" data-b="${n}">${e.tag(n)}</button>`:``).join(``)}</div>
          </div>
          <div class="sa-od-banner">
            <h3>${gname(o)} ${SLOT[a]}</h3>
            <span>능력 ${t.lines}개${t.uniq?` + 고유 ${t.uniq}개`:``}</span>
          </div>
          <div class="sa-od-tbl">${n.map(e=>`<div class="sa-od-row${e.core?` core`:``}${e.p?``:` z`}">
            ${i.ic(e.id,26)}
            <span>${e.name}${e.core?` <u class="t-core">특기</u>`:``}</span>
            <em>${i.range(o,e.id)}</em>
            <b>${e.p?(e.p*100).toFixed(2)+`%`:e.ban?`막음`:`${RK[e.at][0]}부터`}</b>
          </div>`).join(``)}</div>
          <div class="sa-hp-list">
            <div class="sa-hp-card c1"><span class="sa-hp-num">1</span><h4>읽는 법</h4><p>이 장비 하나에 그 능력이 붙을 확률이에요. 실제 뽑기도 이 표를 그대로 써요. 특기는 두 배 자주 나오고, ${gname(ST.SURE)} 등급부터는 특기 하나가 꼭 나와요.</p></div>
            <div class="sa-hp-card c0"><span class="sa-hp-num">2</span><h4>별이 오르면</h4><p>${Array.from({length:maxQ(o)},(e,t)=>`별 ${t+1}개 ${maxQ(o)>1?Math.round(t/(maxQ(o)-1)*100):100}%`).join(`, `)}부터 나와요. 가장 나쁜 값도 한 등급 아래의 가장 좋은 값보다 높아요.</p></div>
          </div>
          <div class="sa-od-gtbl">
            <div class="sa-od-ghd"><span>등급</span><span>능력</span><span>치명타 확률</span><span>기본 힘</span></div>
            ${D8.grades.map((t,n)=>`<div class="sa-od-gr"><span>${e.tag(n)}</span><span>${t.lines||`없음`}${t.uniq?` +${t.uniq}`:``}</span><span>${t.lines?i.range(n,`crit`):`-`}</span><span>${+t.power.toFixed(1)}배</span></div>`).join(``)}
          </div>
        </div>`},foot:e.bn(`go`,`확인`,`data-ok="1"`),off:()=>r?.(),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-ok]`,()=>t.close());act(e,`[data-a]`,e=>{a=+e.a;c(`tap`);t.re()});act(e,`[data-b]`,e=>{o=+e.b;c(`tap`);t.re()})}})}function k(n){const{sb:r,b:i,one:a}=n.real();const s=r.A*r.A/(r.A+i.def*r.dk);const l=[[`내 공격력`,r.A,`장비, 연수, 승진을 모두 곱한 값`],[`보스 방어력을 뚫으면`,s,`방어력 ${nf(i.def)}`],[`기본 공격을 곱하면`,s*r.e.basic,`${r.e.basic.toFixed(2)}배`],[`보스 피해와 약점`,s*r.e.basic*r.mul[1],`${r.mul[1].toFixed(2)}배`],...r.fin>1?[[`최종 피해`,a(i,r),`${r.fin.toFixed(2)}배`]]:[],[`치명타가 터지면`,a(i,r)*r.cd,`${r.cd.toFixed(2)}배, 확률 ${n.pc(Math.min(100,r.crit[1]*100),0)}`]];const u=l[l.length-1][1];const d=[[`전투력`,`이길 수 있는 가장 센 싸움의 세기예요. 졸개 ${ST.F0.mobs}명과 보스를 이기는 싸움을 실제 전투와 같은 식으로 풀어요. 능력치가 하나라도 오르면 전투력도 올라요.`],[`필요 전투력`,`그 주를 넘기는 데 필요한 전투력이에요. 내 전투력이 이보다 높으면 해볼 만해요.`],[`특기`,`내 부서가 잘 쓰는 능력치 두 개예요. 장비에 더 크게, 더 자주 붙어요.`],[`품질`,`같은 등급에서 나올 수 있는 가장 낮은 값이 0%, 가장 높은 값이 100%예요.`],[`대박`,`치명타가 한 번 더 크게 터진 것이에요. 치명타 확률이 100%를 넘으면 넘은 만큼 나와요. 연타와 반격은 한 번 더 나와요.`],[`끝을 넘으면`,`정해진 선부터는 절반씩 오르고, 끝을 넘은 값은 공격력이나 체력으로 바뀌어요. 버려지지 않아요.`],[`맞을 때`,`적 공격력 × 적 공격력 ÷ (적 공격력 + 내 방어력)만큼 아파요.`],[`다시 뽑기와 잠그기`,`잠근 능력은 그대로 두고 나머지만 바꿔요. 하나 잠글 때마다 재료가 절반씩 더 들어요. ${ST.WISH}번째마다 하나를 직접 골라요.`]];const f=o();c(`pop`);return e.pop({title:`숫자가 나오는 방법`,html:`<div class="sa-wrap sa-calc${f?``:` sa-go`}">
        <div class="sa-ca-top">
          <img src="${t(`owl`,`cheer`)}" alt="" draggable="false">
          <div>
            <small>지금 보스에게 치명타 한 대</small>
            <b>${nf(u)}</b>
            <span>내 실제 능력치로 바로 셈했어요</span>
          </div>
        </div>
        <div class="sa-ca-steps">${l.map(([e,t,n],r)=>`<div class="sa-ca-step s${r%6}${r===l.length-1?` last`:``}" style="--i:${r}">
          <span class="sa-ca-num">${r+1}</span>
          <div><h4>${e}</h4><p>${n}</p></div>
          <b>${nf(t)}</b>
        </div>`).join(``)}</div>
        <div class="sa-hp-list">${d.map(([e,t],n)=>`<div class="sa-hp-card c${n%4}" style="--i:${n}">
          <span class="sa-hp-num">${n+1}</span>
          <h4>${e}</h4>
          <p>${t}</p>
        </div>`).join(``)}</div>
      </div>`,foot:e.bn(`go`,`확률 보기`,`data-o="1"`),on:e=>{e.classList.add(`sa-pop`);act(e,`[data-o]`,()=>n.odds(0,undefined,n.calc))}})}function A(t,n,r){const i=()=>r.R[t].rows().filter(e=>!e.lock||e.have).flatMap(e=>e.cells);let a=String(n);const s=()=>i().find(e=>String(e.id)===a)||i()[0];const l=e=>{const t=i(),n=t.findIndex(e=>String(e.id)===a);a=String(t[(n+e+t.length)%t.length].id)};const u=o();c(`pop`);return e.pop({title:()=>r.R[t].n,html:()=>{const n=s(),i=r.V1(n);delete r.C.nw[t+`:`+n.id];return`<div class="sa-wrap sa-bitem${u?``:` sa-go`}">
          <div class="sa-bi-stage${n.on?``:` no`}">
            <div class="sa-bi-top">
              <span class="sa-bi-badge">${n.on?`모았어요`:`아직 못 얻었어요`}</span>
              <span>${r.R[t].full}</span>
            </div>
            <div class="sa-bi-mid">
              <button type="button" class="sa-wn-mv l" data-nv="-1" aria-label="앞">${e.ic.go}</button>
              <div class="sa-bi-pic">${i.pic?i.pic:`<div class="sa-bi-name">${i.nm}</div>`}</div>
              <button type="button" class="sa-wn-mv r" data-nv="1" aria-label="뒤">${e.ic.go}</button>
            </div>
            ${i.pic?`<div class="sa-bi-name">${i.nm}</div>`:``}
          </div>
          ${i.tx?`<p class="sa-bi-tx">${i.tx}</p>`:``}
          ${i.more||``}
          ${i.kv.length?`<div class="sa-bi-kv">${i.kv.filter(Boolean).map(([e,t])=>`<div><span>${e}</span><b>${t}</b></div>`).join(``)}</div>`:``}
        </div>`},foot:()=>r.V1(s()).foot,off:()=>SY?.el?.matches?.(`.k-pg`)&&SY.re?.(),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-nv]`,e=>{c(`tap`);l(+e.nv);t.re()});act(e,`[data-ok]`,()=>t.close());act(e,`[data-to]`,e=>{t.close(1);r.go[e.to]?.()});act(e,`[data-tk]`,()=>{const e=r.V1(s()).P;t.close(1);r.take(e)});act(e,`[data-we]`,()=>{const e=r.wear(r.OUT[+a]);S.head=e.head;S.body=e.body;S.look=null;c(`wear`);ui();SY?.re?.();t.re();toast(`갈아입었어요.`)});act(e,`[data-tm]`,()=>{const e=+a,n=r.C.team.indexOf(e);if(n>=0)r.C.team.splice(n,1);else if(r.C.team.length>2)return toast(`세 명까지 같이 다녀요. 한 명을 먼저 빼 주세요.`);else r.C.team.push(e);c(`wear`);SY?.re?.();t.re()});act(e,`[data-sh]`,()=>{const e=+a,n=r.C.show.indexOf(e);if(n>=0)r.C.show.splice(n,1);else if(r.C.show.length>=r.slotN())return toast(`진열대가 가득 찼어요. 하나를 먼저 내려 주세요.`);else r.C.show.push(e);c(`wear`);SY?.re?.();t.re()});act(e,`[data-sn]`,()=>{r.onSnack(+a);SY?.re?.();t.re()});act(e,`[data-mt]`,()=>{r.C.motto=+a.slice(1);c(`coin`);SY?.re?.();t.re()})}})}function j(){const n=window.CODEX,r=window.CONTENT;if(!n)return null;const i=n.C,a=n.TOPS;const o=e=>`<svg viewBox="0 0 64 64"><g stroke="#3a2a24" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${n.art.desk(e,n.deskLv(e))}</g></svg>`;let s=-1;c(`pop`);return e.pop({title:`책상 꾸미기`,html:()=>`<div class="sa-wrap sa-desk">
        <div class="sa-dk-top">
          <img src="${t(s>=0?`hedgehog`:`snail`,s>=0?`cheer`:`idle`)}" alt="" draggable="false">
          <div>
            <b>${s>=0?`${s+1}번 자리를 골랐어요`:`내 책상 꾸미기`}</b>
            <p>${s>=0?`바꿀 자리를 누르면 서로 자리가 바뀌어요.`:`기념품 하나를 누르고, 놓을 자리를 눌러요.`}</p>
          </div>
        </div>
        <div class="sa-dk-board" style="--dk-top:${a[i.top][1]}">
          ${i.spot.map((e,t)=>`<button type="button" class="sa-dk-spot${s===t?` on`:``}${n.deskLv(e)?``:` no`}" data-p="${t}" aria-label="자리 ${t+1}">${o(e)}</button>`).join(``)}
        </div>
        <div class="sa-dt-hd"><h3>책상 배경</h3><span>${a[i.top][0]}</span></div>
        <div class="sa-dk-bgs">
          ${a.map((e,t)=>{const r=n.topOk(t);return`<button type="button" class="sa-dk-bg${i.top===t?` on`:``}${r?``:` lk`}" data-bg="${t}">
              <span class="sa-dk-sw" style="--sw:${e[1]}"></span>
              <b>${e[0]}</b>
              <small>${i.top===t?`사용 중`:r?`열림`:`잠김`}</small>
            </button>`}).join(``)}
        </div>
      </div>`,foot:e.bn(`go`,`꾸미기 완료`,`data-ok="1"`),low:`세트 넷을 모두 10단계로 키우면 배경이 하나씩 열려요`,off:()=>SY?.re?.(),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-ok]`,()=>t.close());act(e,`[data-p]`,e=>{const r=+e.p;c(`tap`);if(s<0)s=r;else{if(s!==r)n.moveDesk(s,r);s=-1}t.re()});act(e,`[data-bg]`,e=>{const a=+e.bg;if(!n.topOk(a))return toast(`${r.deskSets[a-1]} 넷을 모두 10단계로 키우면 열려요.`);i.top=a;c(`wear`);t.re()})}})}const M=e=>{const t=String(e||``);if(/도감/.test(t))return[`owl`,`idle`];if(/부서|갈래|직무/.test(t))return[`meerkat`,`idle`];if(/보스/.test(t))return[`hedgehog`,`idle`];if(/상점/.test(t))return[`ant`,`cheer`];if(/작업실|장비|연수/.test(t))return[`turtle`,`idle`];return[`squirrel`,`cheer`]};function N(n,r,i,a,s){const l=typeof n===`object`&&n!==null&&!Array.isArray(n);const u=l?n.title||`사내 안내서`:n||`도움말`;const d=l?n.tabs||s||[]:null;const f=!l&&Array.isArray(r)?r:[];const[p,m]=M(u);const h=o();c(`pop`);if(d&&d.length){return e.pop({title:u,tabs:d.map(e=>e.label),html:e=>{const n=d[e.tab]||d[0];const[r,i]=M(n.label||u);return`<div class="sa-wrap sa-help${h?``:` sa-go`}">
            <div class="sa-hp-top">
              <img src="${t(r,i)}" alt="" draggable="false">
              <div><b>${n.label} 안내</b><p>핵심만 쏙쏙 정리해 두었어요.</p></div>
            </div>
            <div class="sa-hp-rows">${(n.rows||[]).map(([e,t],n)=>`<div class="sa-hp-row c${n%4}" style="--i:${Math.min(n,6)}">
              <span class="sa-hp-ic"><img src="${e}" alt="" draggable="false"></span>
              <b>${t}</b>
            </div>`).join(``)}</div>
          </div>`},foot:i||e.bn(`go`,`알겠어요`,`data-hp-ok="1"`),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-hp-ok]`,()=>t.close());a?.(e,t)}})}return e.pop({title:u,html:`<div class="sa-wrap sa-help${h?``:` sa-go`}">
        <div class="sa-hp-top">
          <img src="${t(p,m)}" alt="" draggable="false">
          <div><b>${u} 안내</b><p>핵심만 쏙쏙 정리해 두었어요.</p></div>
        </div>
        <div class="sa-hp-list">${f.map(([e,t],n)=>`<div class="sa-hp-card c${n%4}" style="--i:${Math.min(n,6)}">
          <span class="sa-hp-num">${n+1}</span>
          <h4>${e}</h4>
          <p>${t}</p>
        </div>`).join(``)}</div>
      </div>`,foot:i||e.bn(`go`,`알겠어요`,`data-hp-ok="1"`),on:(e,t)=>{e.classList.add(`sa-pop`);act(e,`[data-hp-ok]`,()=>t.close());a?.(e,t)}})}window.SHEETA={study:u,roll:d,detail:m,bookPow:y,win:b,own:x,ban:C,mem:w,swapDo:T,wish:E,fit:D,odds:O,calc:k,bookItem:A,bookDesk:j,help:N}})();
};
// p-sheet-b.js
window.__D23.rest[81]=()=>{
(()=>{"use strict";const e=`#3a2a24`;const t=[`#e8562f`,`#2f8fd0`,`#23a06f`,`#fffaf0`,`#ff9eb0`];const n=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const r=(e,t)=>`cut/mini/${e}-${t}.webp`;const i=()=>matchMedia(`(prefers-reduced-motion:reduce)`).matches;const a=(e,t=0,n)=>{try{window.SND?.fx?.(e,t,n)}catch{}};const o=(e,n=44)=>{if(!e||i())return;const r=document.createElement(`div`);r.className=`pw5-bits`;r.style.top=n+`px`;r.innerHTML=Array.from({length:20},(e,n)=>`<s style="--x:${Math.round(n*47%100-50)*3}px;--y:${38+n*31%86}px;--r:${n*73%360}deg;--d:${n%5*35}ms;background:${t[n%5]};${n%3?``:`border-radius:50%;`}"></s>`).join(``);e.append(r);setTimeout(()=>r.remove(),1700)};const s=(t,n)=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><path d="M-17 0a17 17 0 0 0 34 0Z" fill="#fff6e4"/><path d="M-17 0a17 17 0 0 1 34 0q-17 6-34 0Z" fill="${t}"/><path d="M6-15.9A17 17 0 0 1 17 0Q14 1.7 11 2.3 13-8 6-15.9Z" fill="${n}" opacity=".55"/><path d="M-17 0q17 6 34 0" fill="none" stroke="${e}" stroke-width="2.4"/><circle r="17" fill="none" stroke="${e}" stroke-width="2.8"/></svg>`;function c(e){if(e.getPop()){e.closeSettings();return}const t=document.createElement(`div`);t.className=`at-pop full pr sb-au`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-label`,`자동 뽑기 설정`);document.body.append(t);e.setPop(t);const i=e=>{if(e.key===`Escape`&&t.isConnected){e.preventDefault();o()}};addEventListener(`keydown`,i);const o=()=>{removeEventListener(`keydown`,i);if(t.isConnected)t.remove();e.onClose()};const c=i=>{if(!t.isConnected)return;const l=t.querySelector(`.sb-au-bd`)?.scrollTop||0;const u=e.stepAt(WORK.step());const d=e.nextStep(WORK.step());const f=e.batch();const p=e.cleanPreview();const m=e.estimate3k(WORK.step(),f);const h=e.canAuto(WORK.step());const g=[-1,2,3,4,5,6,7,8,9,10,11];const _=d?d.n:0;const v=typeof machPic===`function`?machPic(WORK.step()):`cut/s/machine/1.webp`;const y=!h?`sleep`:S.auto?`cheer`:`idle`;const b=!h?WORD2(`기계 2단계부터`):S.auto?`켜져 있어요`:`대기 중`;const x=p.grades.map(e=>`<span class="at-chip" style="${gv(e)}">${D8.grades[e].short||gname(e)}</span>`).join(``);const C=e.cfg.stats.cleaned>0?`<div class="at-clean-stat">지금까지 ${nf(e.cfg.stats.cleaned)}개 정리 → ${matText(e.cfg.stats.mats)}</div>`:``;const w=(e,t,n,r)=>`<button type="button" class="sb-au-sw ${t?`on`:``}" data-sw="${e}" role="switch" aria-checked="${t}"><div><h4>${n}</h4><p>${r}</p></div><i class="sb-au-tog"></i></button>`;const T=!h?WORD2(`<button type="button" class="sb-au-cta go-org" data-act="mach">기계 단계 올리러 가기</button>`):S.auto?`<button type="button" class="sb-au-cta go-off" data-act="toggle">자동 뽑기 끄기</button>`:`<button type="button" class="sb-au-cta go-mint" data-act="toggle">자동 뽑기 켜기</button>`;t.innerHTML=WORD2(`<div class="at-bg"></div>
        <div class="sb-au-shell">
          <div class="sb-au-hd">
            <h2>자동 뽑기</h2>
            <span class="sb-au-pill ${S.auto?`on`:``}">${b}</span>
            <button class="sb-au-x" type="button" data-x="1" aria-label="닫기"></button>
          </div>

          <div class="sb-au-stage">
            <img class="sb-au-mach" src="${v}" alt="" draggable="false">
            <div class="sb-au-caps" aria-hidden="true">
              <span>${s(`#e8562f`,`#b3322a`)}</span>
              <span>${s(`#ffc857`,`#d99a1c`)}</span>
              <span>${s(`#33b8a0`,`#1b8673`)}</span>
            </div>
            <div class="sb-au-sign">
              <small>지금 한 번에</small>
              <b>x${f}</b>
              <em>${u.auto?`3,000개에 약 ${e.shortDur(m)}`:`직접 뽑는 중`}</em>
            </div>
            ${d?`<span class="sb-au-nxtag">${d.lv-WORK.step()}단계 더 → ${d.lv===2?`자동`:`x${d.n}`}</span>`:`<span class="sb-au-nxtag max">최고 속도!</span>`}
            <div class="sb-au-helper ${y===`sleep`?`zz`:``}">
              <img src="${r(`ant`,y)}" alt="" draggable="false">
              ${y===`sleep`?`<i>쿨쿨</i>`:``}
            </div>
          </div>

          ${e.cfg.stopMsg?`<div class="sb-au-why"><img src="${r(`ant`,`cry`)}" alt="" draggable="false"><span><b>방금 멈춘 까닭:</b> ${e.cfg.stopMsg}</span></div>`:``}

          <div class="sb-au-bd">
            <section class="sb-au-card c-cnt">
              <div class="sb-au-chd"><h3>한 번에 뽑을 수</h3><span>뽑은 수만큼 캡슐 사용</span></div>
              <div class="sb-au-cnts">${e.ALL_COUNTS.map(t=>{const n=e.unlockLvOf(t),r=WORK.step()<n,i=!r&&f===t,a=r&&t===_;return`<button type="button" class="sb-au-cnt ${i?`on`:``} ${r?`lk`:``} ${a?`nx`:``}" data-n="${t}" data-ul="${n}"><b>x${t}</b>${r?`<small>${n}단계</small>`:``}</button>`}).join(``)}</div>
            </section>

            <section class="sb-au-card c-gr">
              <div class="sb-au-chd"><h3>멈출 등급</h3><span>${e.cfg.stopGrade<0?`안 멈춤`:`${D8.grades[e.cfg.stopGrade].short||gname(e.cfg.stopGrade)}등급부터 멈춤`}</span></div>
              <div class="at-grs">${g.map(t=>{const r=e.cfg.stopGrade===t;const i=t<0?`안 멈춤`:D8.grades[t].short||gname(t);return`<button type="button" class="at-gr ${t<0?`off`:``} ${r?`on`:``}" ${t>=0?`data-gr="${n[t]}" aria-label="${i}부터 멈추기"`:``} data-g="${t}"><b>${i}</b></button>`}).join(``)}</div>
            </section>

            <section class="sb-au-card c-sw">
              <div class="sb-au-chd"><h3>알아서 챙기기</h3><span>잠근 장비는 안전해요</span></div>
              <div class="sb-au-sws">
                ${w(`autoEquip`,e.cfg.autoEquip,`더 좋으면 자동 장착`,`잠근 장비는 바꾸지 않아요`)}
                ${w(`autoClean`,e.cfg.autoClean,`나머지는 저절로 정리`,`장착하지 않은 낮은 등급을 재료로 바꿔요`)}
                ${e.cfg.autoClean?`<div class="sb-au-clean">
                  ${p.grades.length?`<div class="at-clean-top">${x}<span class="at-clean-mat">1개당 ${p.text}</span></div>`:WORD2(`<div class="at-clean-top"><span class="at-clean-mat">기계 4단계부터 정리해요. 그 전에는 보관함에 모아요</span></div>`)}
                  <div class="at-clean-sub">장착한 장비, 잠근 장비, 더 좋은 장비는 남겨요</div>
                  ${C}
                </div>`:``}
                ${w(`stopFirst`,e.cfg.stopFirst,`처음 보는 등급이면 멈추기`,`새 등급을 놓치지 않아요`)}
                ${w(`stopPity`,e.cfg.stopPity,`확정이나 더 좋은 능력이면 멈추기`,`직접 보고 고를 수 있어요`)}
              </div>
            </section>
          </div>

          <div class="sb-au-more">아래로 더 있어요</div>
          <div class="sb-au-ft">${T}</div>
        </div>`);const E=t.querySelector(`.sb-au-bd`);const D=t.querySelector(`.sb-au-more`);if(E&&l)E.scrollTop=l;const O=()=>{if(E&&D)D.classList.toggle(`on`,E.scrollHeight-E.clientHeight-E.scrollTop>12)};E?.addEventListener(`scroll`,O,{passive:true});requestAnimationFrame(O);t.querySelector(`.at-bg`).onclick=t.querySelector(`.sb-au-x`).onclick=()=>{e.fx(`close`,`tap`);o()};t.querySelectorAll(`[data-n]`).forEach(t=>{t.onclick=()=>{const n=+t.dataset.n,r=+t.dataset.ul;if(WORK.step()<r){e.fx(`no`,`tap`);return toast(WORD2(`기계 ${r}단계부터 ${n}개씩 뽑아요.`))}e.cfg.count=n===e.maxAt(WORK.step())?0:n;e.fx(`sel`,`tap`);e.paintMain();c(false)}});t.querySelectorAll(`[data-g]`).forEach(t=>{t.onclick=()=>{e.cfg.stopGrade=+t.dataset.g;e.fx(`sel`,`tap`);c(false)}});t.querySelectorAll(`[data-sw]`).forEach(t=>{t.onclick=()=>{const n=t.dataset.sw;e.cfg[n]=!e.cfg[n];if(n===`stopPity`)e.cfg.stopBetterLine=e.cfg.stopPity;e.fx(`sel`,`tap`);c(false)}});t.querySelector(`[data-act="toggle"]`)?.addEventListener(`click`,()=>{const t=!S.auto;o();e.toggle(t)});t.querySelector(`[data-act="mach"]`)?.addEventListener(`click`,()=>{o();openMachine(0)});if(i)a(`pop`)};c(true)}let l=null;const u=[{n:1,who:`turtle`,baseX:10,leadX:50,line:`×1 · 느긋하게 산책 중`},{n:2,who:`squirrel`,baseX:18,leadX:62,line:`×2 · 이용권`}];function d(e){const t=Math.min(3,Math.max(1,Number(e.Z.n)||1));const n=window.SPEED?.FREE_MAX??1;const r=t>n&&window.PASS?.covers?.(t);const i=e.left(t);if(t<=n)return`<span class="sb-sp-tag">×${t} · 늘 무료</span>`;if(r)return`<span class="sb-sp-tag">×${t} · ${window.PASS?.CFG?.tiers?.[window.PASS.tier()]?.short||`칼퇴권`} 무제한</span>`;if(i>0)return`<span class="sb-sp-tag paid">${t}배속 · ${e.dur(i)} 남음</span>`;return`<span class="sb-sp-tag paid">${t}배속</span>`}function f(e){const t=u.find(t=>t.n===e)||u[0];return`<div class="sb-sp-track" aria-label="싸움 속도 트랙">
      <div class="sb-sp-lanes">
        ${u.map(t=>`<div class="sb-sp-lane l${String(t.n).replace(`.`,`_`)} ${t.n===e?`on`:``}"><span>${t.n}×</span></div>`).join(``)}
      </div>
      <div class="sb-sp-finish" aria-hidden="true"></div>
      ${u.map((t,n)=>{const i=t.n===e;const a=(n+.5)*100/u.length;const o=i?t.leadX:t.baseX;return`<div class="sb-sp-racer ${i?`lead`:``}" data-rn="${t.n}" style="--y:${a}%;--x:${o}%">
          <span class="sb-sp-wind" aria-hidden="true"><i></i><i></i><i></i></span>
          <img src="${r(t.who,i?`cheer`:`idle`)}" alt="" draggable="false">
          <span class="sb-sp-leadlbl">${t.n}배속!</span>
        </div>`}).join(``)}
      <span class="sb-sp-line">${t.line}</span>
    </div>`}function p(e,t){const n=t.Z.n;const i=e.querySelector(`.sb-sp-taghost`);if(i)i.innerHTML=d(t);const a=e.querySelector(`.sb-sp-track`);if(!a)return;a.querySelectorAll(`.sb-sp-lane`).forEach((e,t)=>{e.classList.toggle(`on`,u[t]?.n===n)});u.forEach(e=>{const t=a.querySelector(`.sb-sp-racer[data-rn="${e.n}"]`);if(!t)return;const i=e.n===n;t.classList.toggle(`lead`,i);t.style.setProperty(`--x`,(i?e.leadX:e.baseX)+`%`);const o=t.querySelector(`img`);const s=r(e.who,i?`cheer`:`idle`);if(o&&o.getAttribute(`src`)!==s)o.setAttribute(`src`,s)});const o=u.find(e=>e.n===n)||u[0];const s=a.querySelector(`.sb-sp-line`);if(s)s.textContent=o.line}function m(e){if(e.getPan()){e.shut();return}l=e;a(`pop`);e.setSel(0);e.lay.insertAdjacentHTML(`beforeend`,`<div class="sp-pan sb-sp" role="dialog" aria-modal="true" aria-label="${e.SAY.title}"><div class="sp-out"></div><div class="sp-w">
        <div class="sb-sp-hd">
          <h3>${e.SAY.title}</h3>
          <span class="sb-sp-taghost">${d(e)}</span>
          <button type="button" class="sp-x" data-x="1" aria-label="닫기"></button>
        </div>
        ${f(e.Z.n)}
        <div class="sp-bd"></div>
      </div></div>`);const t=e.lay.lastElementChild;e.setPan(t);const n=e=>{if(e.key===`Escape`&&t.isConnected){e.preventDefault();r()}};addEventListener(`keydown`,n);const r=()=>{removeEventListener(`keydown`,n);e.shut()};t.querySelector(`.sp-out`).onclick=r;t.querySelector(`.sp-x`).onclick=r;t.addEventListener(`keydown`,e=>{if(e.key!==`Tab`)return;const n=[...t.querySelectorAll(`button:enabled`)].filter(e=>e.getClientRects().length);const r=n.indexOf(document.activeElement);if(r<0)return;e.preventDefault();n[(r+(e.shiftKey?-1:1)+n.length)%n.length].focus()});if(!i()){const e=t.querySelector(`.sb-sp-racer.lead`);if(e){const t=e.style.getPropertyValue(`--x`);e.style.setProperty(`--x`,`10%`);requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.setProperty(`--x`,t)))}}h();t.querySelector(`.sp-t.on, .sp-t[aria-pressed="true"]`)?.focus({preventScroll:true})}function h(){const e=l;const t=e?.getPan?.();if(!e||!t?.isConnected)return;p(t,e);const n=t.querySelector(`.sp-bd`);const r=n.contains(document.activeElement)&&document.activeElement.dataset.n;const i=n.scrollTop;const o=e.getSel();const s=window.SPEED?.FREE_MAX??1;const c=window.SPEED?.spCls||(e=>`sp`+String(e).replace(`.`,`_`));const u=!!window.DAY?.on;const d=o>s&&e.of(o);const f=e.over();const m=e.SET.ad;const _=e.SET.taste;const v=e.Z.n>1&&e.low()>1;const y=window.PASS?.tiles?PASS.tiles(e.SET,e.Z,o,e.left,e.dur,e.SAY):e.SET.speeds.map(t=>{const n=t.n,r=e.left(n),i=e.Z.n===n;return`<div class="sp-t ${c(n)} ${i?`on`:``} ${o===n?`sel`:``}" data-n="${n}" role="button"><b>${e.SAY.btn(n)}</b><img src="${t.art}"><small>${t.name}</small><p data-l="${n}">${n<=s?e.SAY.free:r>0?e.SAY.left(e.dur(r)):e.SAY.price(t.gem)}</p><u>${i?e.SAY.now:n<=s||r>0?e.SAY.on:e.SAY.see}</u></div>`}).join(``);const b=t=>t.won?`<div class="sp-by"><div class="bn bl" data-gem="${t.n}">${e.SAY.gemBtn(t.gem)}</div><div class="bn go" data-won="${t.n}">${e.SAY.wonBtn(e.SET.packH,t.won)}<small>${e.SAY.wonPer(t.won/e.SET.packH)}</small></div></div>`:`<div class="sp-by one"><div class="bn bl" data-gem="${t.n}">${e.SAY.gemBtn(t.gem)}</div></div>`;const x=t=>e.SAY.card(t.n,e.dur(e.fillMin(t.n)*60),Math.round(60/e.fillMin(t.n)));n.innerHTML=`<div class="sp-ts">${y}</div>
      ${d?window.PASS?.panBox?PASS.panBox(d,x(d),b(d)):`<div class="sp-bx ${c(d.n)}"><p>${x(d)}</p>${b(d)}</div>`:``}
      ${S.lost&&!S.lost.go?`<p class="sp-nt">${e.SAY.stuck(f)}</p>`:``}
      ${v?`<p class="sp-nt">${e.SAY.slow(e.rate().toFixed(1))}</p>`:``}
      ${window.PASS?.panFree?PASS.panFree(m,_,f,e.Z,e.SAY):``}
      ${u?``:`<div class="sp-cp"><b></b><div class="bar"><i></i></div><p></p></div>`}
      ${window.PASS?.panTop?PASS.panTop():``}
      ${u?``:`<div class="sp-sv ${e.Z.save?`on`:``}" data-save="1" role="switch" aria-checked="${e.Z.save}"><div><b>${e.SAY.save}</b><small>${e.SAY.saveSub}</small></div><i></i></div>`}
      <ul class="sp-ul">${e.SAY.notes.map(e=>`<li>${e}</li>`).join(``)}</ul>
      ${u?``:`<div class="sp-od" data-odds="1" role="button">${e.SAY.odds}</div>`}`;n.scrollTop=i;if(r)n.querySelector(`.sp-t[data-n="${r}"]`)?.focus({preventScroll:true});g();e.act2(n,`[data-n]`,t=>{const n=+t.n;if(n===e.Z.n){e.setSel(n>s&&e.getSel()!==n?n:0);a(`tap`);return h()}if(e.set(n)){e.setSel(0);return h()}e.setSel(e.getSel()===n?0:n);a(`tap`);h()});e.wire(n);window.PASS?.wirePan?.(n,e.shut);e.act2(n,`[data-ad]`,e.watchAd);e.act2(n,`[data-try]`,e.tryOut);e.act2(n,`[data-save]`,()=>{e.Z.save=!e.Z.save;if(e.Z.save)e.Z.go=false;a(`tap`);h()});e.act2(n,`[data-odds]`,()=>{e.shut();openMachine(1)})}function g(){const e=l;const t=e?.getPan?.();if(!e||!t?.isConnected)return;const n=Math.floor(Math.min(e.SET.capSec,e.Z.bonus)/60);const r=e.SET.capSec/60;const i=e.over();const a=t.querySelector(`.sp-cp b`);const o=t.querySelector(`.sp-cp i`);const s=t.querySelector(`.sp-cp p`);if(a)a.textContent=e.SAY.cap(n,r);if(o)o.style.transform=`scaleX(${Math.min(1,e.Z.bonus/e.SET.capSec)})`;if(s){const t=i?e.SAY.capFull:e.SAY.capNote(r);if(s.innerHTML!==t)s.innerHTML=t}if(e.Z.n>(window.SPEED?.FREE_MAX??1)&&!window.PASS?.covers?.(e.Z.n)){const n=t.querySelector(`[data-l="${e.Z.n}"]`);const r=e.SAY.left(e.dur(e.left(e.Z.n)));if(n&&n.innerHTML!==r)n.innerHTML=r}}const _={one:[`mole`,`cheer`],many:[`squirrel`,`cheer`],stop:[`turtle`,`idle`],dot:[`hedgehog`,`cheer`],guard:[`turtle`,`cheer`],buff:[`owl`,`cheer`],call:[`meerkat`,`cheer`]};function v(e){const t={0:[`#dccfb8`,`#efe4cf`],1:[`#ebd2a3`,`#f7e6c4`],2:[`#b3e2ad`,`#d4f2cf`],3:[`#9ae0d2`,`#c3f2e8`],4:[`#a3d6f5`,`#cce9fb`],5:[`#ccb1f2`,`#e4d4fa`]};const[n,r]=t[e]||t[0];let i=``;for(let e=0;e<12;e++){const t=e*Math.PI*2/12;const a=Math.PI/12;i+=`<polygon points="260,260 ${(260+260*Math.cos(t)).toFixed(1)},${(260+260*Math.sin(t)).toFixed(1)} ${(260+260*Math.cos(t+a)).toFixed(1)},${(260+260*Math.sin(t+a)).toFixed(1)}" fill="${e%2?n:r}" opacity=".75"/>`}return`<svg viewBox="0 0 520 520" aria-hidden="true">${i}</svg>`}function y(e,t,n,i){if(!n||!n.BY[e])return null;i.stopLive();a(`pop`);let s=e;let c=false;let l=null;const u=document.createElement(`div`);u.className=`full pr psk-dt sb-skd ${i.szCls()}`;u.setAttribute(`role`,`dialog`);u.setAttribute(`aria-label`,`기술 자세히`);document.body.appendChild(u);i.armGuard(260);const d=()=>{if(l){l.stop();l=null}i.setActiveStage(null)};const f=e=>{if(e.key===`Escape`&&u.isConnected){e.preventDefault();p()}};addEventListener(`keydown`,f);const p=()=>{removeEventListener(`keydown`,f);d();u.remove();i.armGuard(260);i.renderMain()};const m=()=>{d();u.className=`full pr psk-dt sb-skd ${i.szCls()}`;const e=n.BY[s];const t=n.G[e.g];const f=n.KD[e.kind];const h=n.t.own[s];const g=!!h;const y=g?h[0]:1;const b=g?h[1]:0;const x=g?h[2]:0;const C=g&&n.maxed(h);const w=g&&!C&&y>=n.lvCap(b);const T=g?n.needN(h):0;const E=g&&!C&&x>=T;const D=n.cur().slice(0,n.opens()).includes(s);const O=n.facts(s,y,b);const k=g&&!C?n.facts(s,w?y:y+1,w?b+1:b):null;const A=O[0];const j=k?k[0]:null;const M=window.COPIER19?.on?COPIER19.uiTotalPct():n.ownOf(e.g,y,b);const N=window.COPIER19?.on?COPIER19.previewLevel(s,w):n.ownOf(e.g,w?y:y+1,w?b+1:b);const P=e=>i.f1(e,e<1?3:2);const F=n.D.pairs.find(e=>e.a===s||e.b===s);const I=F?n.BY[F.a===s?F.b:F.a]:null;const L=F?n.pairsOf(n.line()).includes(F):false;const R=n.openLv(e.g);const z=n.oddsOf(R)[e.g];const B=e.g>=5?`복사기 ${R}단계 · ${i.fmtOdd(z)}`:`기본 기술 · ${i.fmtOdd(z)}`;const V=i.cutinOf(n,s);const H=s===`redday`||s===`sunset`;const U=V?H?`<img class="psk-cin-bg" src="${V}" alt="${i.esc(e.name)}">`:`${i.paintedBgSvg(e.g)}<img class="psk-cin-cut" src="${V}" alt="${i.esc(e.name)}">`:`${i.paintedBgSvg(e.g)}<img class="psk-cin-cut" src="${i.iconOf(n,s)}" alt="${i.esc(e.name)}">`;const W=!g?`<span class="psk-st-pill psk-lk">못 배움</span>`:D?`<span class="psk-st-pill">끼움</span>`:`<span class="psk-st-pill psk-stored">보관 중</span>`;const G=n.t.lock.includes(s);const[K,q]=_[e.kind]||[`owl`,`cheer`];const J=g?(()=>{const e=C?100:Math.min(100,Math.round(x/Math.max(1,T)*100));const t=n.craftCost(s);const r=n.have(`toner`);const a=Math.floor(r/t);const o=C?`최고 성장 완료`:w?`별 ${b+1}개 열기 조각`:`${y+1}레벨 조각`;return`<div class="psk-tray">
              <div class="psk-tray-l">
                <div class="psk-tray-hd">
                  <b>${o} · 토너 ${i.nf(r)}</b>
                  <span class="psk-bar-cnt ${E?`psk-ready`:``}">${C?`완료`:`${x} / ${T} 조각`}</span>
                </div>
                <div class="psk-bar ${E?`psk-ready`:``}">
                  <div class="psk-bar-fill" style="width:${e}%"></div>
                </div>
              </div>
              <button type="button" class="psk-tray-act" data-act="craft">
                <b>토너 제작</b>
                <span>1개=${t} (${a}가능)</span>
              </button>
            </div>`})():(()=>{const r=n.PITY[e.g]||0;const a=r?n.t.pity[e.g]||0:0;const o=r?Math.max(1,r-a):0;const s=r?Math.max(8,Math.round(a/r*100)):0;return`<div class="psk-tray">
              <div class="psk-tray-l">
                <div class="psk-tray-hd">
                  <b>${r?`${t.name} 확정까지 ${i.nf(o)}장`:`복사기 ${R}단계부터 등장`}</b>
                  <span class="psk-bar-cnt">${r?`${i.nf(a)} / ${i.nf(r)}`:i.fmtOdd(z)}</span>
                </div>
                <div class="psk-bar psk-gold">
                  <div class="psk-bar-fill" style="width:${s||15}%"></div>
                </div>
              </div>
              <button type="button" class="psk-tray-act" data-act="odds">
                <b>확률 보기</b>
                <span>${i.fmtOdd(z)}</span>
              </button>
            </div>`})();const Y=!g?WORD2(`<button type="button" class="l-btn mid white" data-act="demo">
            <span>${e.g>=8?`큰 장면 보기`:`전투 시연`}</span>
            <small>${i.esc(t.fx.size)}</small>
          </button>
          <button type="button" class="l-btn mid psk-main" data-act="tocopier">
            <span>비법 복사기 가기</span>
            <small>복사기 ${R}단계부터${n.PITY[e.g]?` · 확정 ${i.nf(n.PITY[e.g])}장`:``}</small>
          </button>`):`<button type="button" class="l-btn mid white" data-act="equip">
            <span>${D?`칸에서 빼기`:`칸에 끼우기`}</span>
            <small>${D?G?`고정 켜짐 · 장착`:`${n.t.set[n.t.on][0]} 장착`:`빈 칸에 바로 장착`}</small>
          </button>
          <button type="button" class="l-btn mid psk-main ${E?``:`off`}" data-act="up">
            <span>${C?`다 키웠어요`:w?`별 ${b+1}개 열기`:`레벨 올리기`}</span>
            <small>${C?`최고 레벨 60`:E?w?`전용 특기·배수 상승`:`${y}레벨 → ${y+1}레벨 (조각 ${T})`:`조각 ${T-x}개 더 필요`}</small>
          </button>`;u.innerHTML=`
        <header class="psk-top">
          <div class="psk-top-l">
            <span class="psk-kind-pill">${i.SVG.kind(e.kind)}${i.esc(f.name)}</span>
            <span class="psk-top-title">기술 자세히</span>
          </div>
          <div class="psk-top-r">
            ${g?`<button type="button" class="psk-chip-btn" data-act="lock">${G?`고정 켜짐`:`고정`}</button>`:``}
            ${e.g>=8?`<button type="button" class="psk-chip-btn" data-act="bigcut">큰 장면</button>`:``}
            <button type="button" class="psk-x" data-x="1" aria-label="닫기"></button>
          </div>
        </header>

        <section class="psk-dt-stage psk-g${e.g}" aria-label="기술 연출 무대">
          <div class="psk-dt-rays">${e.g>=6?i.raysSvg(e.g):v(e.g)}</div>
          ${i.trimSvg(e.g)}
          <div class="psk-dt-sc">
            <span class="psk-rare-pill">${e.g>=8?i.SVG.crown:i.SVG.spark}${i.esc(B)}</span>
            <span class="psk-cd-pill ${e.once?`psk-once`:``}">${e.once?`한 주에 단 1회`:`${e.cd}초마다 발동`}</span>
          </div>

          <div class="psk-dt-mid">
            <button type="button" class="psk-dt-nav psk-prev" data-step="-1" aria-label="이전 기술">
              <img src="${i.A}i-next.svg" alt="">
            </button>
            <div class="psk-cinema" id="psk-cin-box">
              ${U}
              <div class="psk-cin-live" id="psk-skfx-host" style="display:${c?`block`:`none`}"></div>
              <button type="button" class="psk-play-btn" data-act="demo">
                ${i.SVG.play}<span>${c?`다시`:`시연`}</span>
              </button>
            </div>
            <button type="button" class="psk-dt-nav" data-step="1" aria-label="다음 기술">
              <img src="${i.A}i-next.svg" alt="">
            </button>
          </div>

          <div class="psk-plaque">
            <div>${i.slotHtml(n,s,{size:54,locked:!g,shine:e.g>=6})}</div>
            <div class="psk-plaque-txt">
              <div class="psk-plaque-meta">
                <div class="psk-plaque-meta-l">
                  ${i.badgeHtml(e.g,t.name)}
                  <span class="psk-lv-pill">${y}레벨</span>
                  <span class="psk-stars" aria-label="별 ${b}개">${[0,1,2,3,4].map(e=>i.SVG.star(e<b)).join(``)}</span>
                </div>
                ${W}
              </div>
              <h1 class="psk-dt-name">${i.esc(e.name)}</h1>
              <p class="psk-dt-quote">“${i.esc(i.norm(e.line))}”</p>
            </div>
          </div>
        </section>

        <div class="psk-dt-lower">
          <div class="sb-skd-body">
            <div class="sb-skd-stats">
              <div class="sb-skd-stat c-main">
                <small>${i.esc(i.norm(A?A[0]:`핵심 효과`))}</small>
                <b>${i.esc(A?A[2](A[1]):`-`)}</b>
                <span class="sb-skd-nx">${j?`다음 → ${i.esc(j[2](j[1]))}`:e.soloText?i.esc(i.norm(e.soloText)).slice(0,20):`최고 성장`}</span>
              </div>
              <div class="sb-skd-stat c-own">
                <small>${window.COPIER19?.on?`복사기 효과`:`가지고만 있어도 (전체)`}</small>
                <b>+${P(M)}%</b>
                <span class="sb-skd-nx">${window.COPIER19?.on?C?`최고 단계`:N===M?`효과 유지`:`${g?`강화 후`:`습득 후`} +${P(N)}%`:C?`최대 덤 적용 중`:`다음 +${P(N)}% ↑`}</span>
              </div>
            </div>

            <div class="sb-skd-say">
              <img src="${r(K,q)}" alt="" draggable="false">
              <p>${i.esc(i.norm(e.text))}</p>
            </div>

            <div class="sb-skd-stamps">
              <div class="sb-skd-st c-star ${b>=3?`on`:``}">
                <div class="sb-skd-st-hd">
                  <span class="sb-skd-st-k">${i.SVG.star(true)}별 3개 특기</span>
                  <span class="sb-skd-st-tag">${b>=3?`켜짐`:`별 3개`}</span>
                </div>
                <p>${i.esc(i.norm(e.star3?.text||f.star3.text))}</p>
              </div>
              <div class="sb-skd-st c-pair ${L?`on`:``}">
                <div class="sb-skd-st-hd">
                  <span class="sb-skd-st-k">${i.SVG.pair}${F?i.esc(F.name):`부서 덤`}</span>
                  <span class="sb-skd-st-tag">${L?`켜짐`:F?`짝`:`+10%`}</span>
                </div>
                <p>${I?`${i.esc(I.short)}와 함께 · ${i.esc(i.norm(F.text))}`:`${i.esc(e.dept.join(`·`))} 부서 +10%`}</p>
              </div>
            </div>
          </div>

          ${J}
        </div>

        <footer class="psk-foot">${Y}</footer>
      `;if(window.GR){GR.wire(u);GR.observe(u)}const X=(t=false)=>{c=true;const r=u.querySelector(`#psk-skfx-host`);if(!r)return;r.style.display=`block`;const a=u.querySelector(`.psk-play-btn span`);if(a)a.textContent=`다시`;d();const o=u.querySelector(`#psk-cin-box`);const f=o?.clientWidth||282;const p=o?.clientHeight||196;l=SKFX.stage(r,s,{w:f,h:p,foot:44,doll:n.hands(),cut:t&&e.g>7?`full`:e.g>7?`short`:`none`});i.setActiveStage(l);l.go(t&&e.g>7?`full`:undefined)};if(c)X(false);u.querySelector(`[data-x="1"]`).onclick=()=>{a(`tap`);p()};i.bindAll(u,`[data-step]`,e=>{a(`tap`);const t=n.SK.findIndex(e=>e.id===s);s=n.SK[(t+ +e.step+n.SK.length)%n.SK.length].id;c=false;m()});i.bindAll(u,`[data-act="demo"]`,()=>{a(`tap`);X(true)});i.bindAll(u,`[data-act="bigcut"]`,()=>{a(`tap`);n.big(s)});i.bindAll(u,`[data-act="lock"]`,()=>{n.t.lock=n.t.lock.includes(s)?n.t.lock.filter(e=>e!==s):[...n.t.lock,s];a(`tap`);toast(n.t.lock.includes(s)?`알아서 끼우기에서 빼지 않아요`:`고정을 풀었어요`);m()});i.bindAll(u,`[data-act="odds"]`,()=>{a(`tap`);i.openOdds(n,0)});i.bindAll(u,`[data-act="tocopier"]`,()=>{a(`tap`);p();i.open(1,n)});i.bindAll(u,`[data-act="equip"]`,()=>{const t=ST.power();if(D){n.off(s);a(`tap`);toast(window.COPIER19?.on?window.COPIER19.toastDelta(`${e.short} 칸에서 뺐어요`,t):`${e.short} 칸에서 뺐어요`);return m()}if(n.put(s)){a(`wear`);toast(window.COPIER19?.on?window.COPIER19.toastDelta(`${e.short} 칸에 끼웠어요`,t):`${e.short} 칸에 끼웠어요`);return m()}i.setSwap(s);p();if(!i.rootEl()||!i.rootEl().isConnected)i.open(0,n);toast(`${e.short} 기술을 넣을 칸을 골라 주세요`)});i.bindAll(u,`[data-act="up"]`,()=>{const e=ST.power();const t=n.up(s);if(!t)return toast(`조각이 더 필요해요.`);a(t===`star`?`rise`:`wear`);const r=t===`star`?`별 ${n.t.own[s][1]}개가 열렸어요!`:`${n.t.own[s][0]}레벨 달성!`;toast(window.COPIER19?.on?window.COPIER19.toastDelta(r,e):r);m();o(u.querySelector(`.psk-dt-stage`),70);X(false)});i.bindAll(u,`[data-act="craft"]`,()=>{const t=n.t.own[s];const r=n.craftCost(s);const i=Math.max(1,n.needN(t)-t[2]);const o=Math.min(i,Math.floor(n.have(`toner`)/r));if(o<1)return toast(`토너가 모자라요. 다 키운 기술의 조각이 토너가 돼요.`);n.craft(s,o);a(`coin`);toast(`${e.short} 조각 ${o}개를 만들었어요`);m()})};m();return{el:u,re:m,close:p}}function b(e,t,n){n.stopLive();const s=window.COPIER19?.on?window.COPIER19.consumeUp():null;const c=s?s.bPct:e.ownAll();const l=s?s.dPct:t.reduce((t,n)=>t+(e.ownOf(e.BY[n.id].g,n.b[0],n.b[1])-e.ownOf(e.BY[n.id].g,n.a[0],n.a[1])),0);const u=s?s.aPct:Math.max(0,c-l);const d=t.reduce((e,t)=>e+Math.max(0,t.b[0]-t.a[0]),0);const f=t.reduce((e,t)=>e+Math.max(0,t.b[1]-t.a[1]),0);const p=t.length>6;const m=i();const h=e=>`+`+n.f1(e,e<1?3:2)+`%`;const g=document.createElement(`div`);g.className=`full pr sb-up ${n.szCls()} ${s?`cp19-up`:``}`;g.setAttribute(`role`,`dialog`);g.setAttribute(`aria-label`,`${t.length}개 기술을 키웠어요`);document.body.appendChild(g);n.armGuard(260);const _=e=>{if(e.key===`Escape`&&g.isConnected){e.preventDefault();v()}};addEventListener(`keydown`,_);const v=()=>{removeEventListener(`keydown`,_);g.remove();n.armGuard(260);n.renderMain()};const y=f>0?`총 +${d}레벨 · 별 ${f}개 성장!`:s?`모두 합쳐 ${d}레벨 성장!`:`총 +${d}레벨이나 올랐어요!`;const b=s?`복사기 효과 +${n.f1(u,2)}% → +${n.f1(c,2)}%`:`공격력·체력·방어력이 모두 든든해졌어요.`;g.innerHTML=`<section class="sb-up-sheet">
      <div class="sb-up-hd">
        <h2>${t.length}개 기술을 키웠어요</h2>
        <button type="button" class="sb-up-x" data-x="1" aria-label="닫기"></button>
      </div>

      <div class="sb-up-bd">
        <div class="sb-up-stage">
          <div class="pw5-flag"></div>
          <div class="sb-up-sign">
            <div class="sb-up-toprow">
              <small>${s?`내 전투력`:`가지고만 있어도 모든 능력`}</small>
              <span class="sb-up-gain">${s?s.dp>0?`+`+COPIER19.shortPower(s.dp):`유지`:`+${n.f1(l,l<.1?3:2)}% UP!`}</span>
            </div>
            <div class="sb-up-nums">
              ${s?COPIER19.upStats(s):`<s>${h(u)}</s><i>→</i><b data-roll="1">${h(m?c:u)}</b>`}
            </div>
          </div>
          <div class="sb-up-crew" aria-hidden="true">
            <img src="${r(`owl`,`cheer`)}" alt="" draggable="false">
            <img src="${r(`squirrel`,`cheer`)}" alt="" draggable="false">
            <img src="${r(`mole`,`cheer`)}" alt="" draggable="false">
          </div>
        </div>

        <div class="sb-up-grid ${p?`many`:``}">
          ${t.map((t,r)=>{const i=t.b[1]>t.a[1];const a=e.BY[t.id];const o=i?`★ 별 ${t.b[1]}`:`${t.a[0]} → ${t.b[0]}`;return`<div class="sb-up-tile c${r%5} ${i?`star`:``}" style="animation-delay:${Math.min(r,10)*45+140}ms">
              ${n.slotHtml(e,t.id,{size:p?42:48})}
              <span class="sb-up-nm">${n.esc(a.short)}</span>
              <span class="sb-up-lv">${o}</span>
            </div>`}).join(``)}
        </div>

        <div class="sb-up-say">
          <img src="${r(`hedgehog`,`cheer`)}" alt="" draggable="false">
          <p><b>${y}</b>${b}</p>
        </div>
      </div>

      <div class="sb-up-ft">
        <button type="button" class="sb-up-ok" data-ok="1">좋아요!</button>
      </div>
    </section>`;if(window.GR){GR.wire(g);GR.observe(g)}g.querySelector(`[data-x="1"]`).onclick=()=>{a(`tap`);v()};n.bindAll(g,`[data-ok]`,()=>{a(`tap`);v()});g.addEventListener(`click`,e=>{if(e.target===g){a(`tap`);v()}});if(m){a(`rise`);return{el:g,close:v}}const x=g.querySelector(`[data-roll="1"]`);const C=g.querySelector(`.sb-up-sign`);const w=g.querySelector(`.sb-up-stage`);const T=performance.now();let E=false;const D=()=>{if(E||!g.isConnected)return;E=true;if(x)x.textContent=h(c);if(C){C.classList.remove(`yay`);void C.offsetWidth;C.classList.add(`yay`)}o(w,40);a(`rise`)};const O=e=>{if(E||!g.isConnected)return;const t=Math.min(1,Math.max(0,(e-T-160)/560));const n=1-(1-t)**3;if(x)x.textContent=h(u+(c-u)*n);if(t<1)return requestAnimationFrame(O);D()};requestAnimationFrame(O);return{el:g,close:v}}function x(e){if(!e||!e.isConnected)return;e.classList.add(`sb-snd`);const t=()=>{const t=typeof SND!==`undefined`?!!SND.on:true;e.classList.toggle(`muted`,!t);const n=e.querySelector(`.ppc-hit-hd`);if(!n||n.dataset.sbDone===String(t))return;n.dataset.sbDone=String(t);const i=n.querySelector(`.ppc-hit-x`);n.innerHTML=`<img class="sb-snd-who" src="${r(`owl`,t?`cheer`:`sleep`)}" alt="" draggable="false">
        <div class="sb-snd-tx"><b>소리 설정</b><small>${t?`효과음과 타격감을 맞춰요`:`지금은 조용히 쉬는 중이에요`}</small></div>`;if(i)n.append(i)};t();if(!e._sbObs){e._sbObs=new MutationObserver(()=>t());e._sbObs.observe(e,{childList:true})}a(`pop`)}function C(e){if(!e||!e.isConnected)return;e.classList.add(`sb-pause`);const t=e.querySelector(`.ppc-pause-win`);const n=e.querySelector(`.ppc-pause-msg`);if(t&&n&&!t.querySelector(`.sb-pause-stage`)){const e=document.createElement(`div`);e.className=`sb-pause-stage`;e.innerHTML=`<img class="who" src="${r(`turtle`,`idle`)}" alt="" draggable="false"><img class="prop" src="prime/art/p/cup-C.webp" alt="" draggable="false">`;n.before(e)}a(`pop`)}function w(e,t,n){if(!t||!t.isConnected)return;t.classList.add(`sb-skm`);const i=t.querySelector(`.psk-sheet`);if(!i)return;if(!t.dataset.sbSfx){t.dataset.sbSfx=`1`;a(`pop`)}i.querySelector(`.sb-skm-hero`)?.remove();const o=i.querySelector(`.psk-sh-bd`);const s=i.querySelector(`.psk-sh-tabs`);const c=s||o;if(!c)return;let l=null;if(e.includes(`확률`)){const e=n?.lvOf?.()||1;const t=e<5?0:e<10?1:e<15?2:3;const r=n?.D?.pics?.[`copier`+t]||`cut/skill/skill-copier/${t+1}.webp`;l={cls:`t-sky`,pic:r,sm:`실제 추첨과 같은 표`,b:`복사기 ${e}단계 확률`,p:`등급과 기술, 확정 장수를 모두 공개해요`}}else if(e.includes(`점수`)){const e=n?.have?.(`point`)||0;l={cls:`t-gold`,pic:r(`ant`,`cheer`),sm:`복사 점수 교환소`,b:`지금 ${nf(e)}점 있어요`,p:`원하는 A~SSS 기술을 골라 받을 수 있어요`}}else if(e.includes(`알아서`)){const e=n?.best?.();l=e?.ok?{cls:`t-mint`,pic:r(`squirrel`,`cheer`),sm:`더 센 조합을 찾았어요`,b:`전투력이 올라가요!`,p:`아래 5칸을 비교해 보고 바로 끼워요`}:{cls:`t-gold`,pic:r(`owl`,`cheer`),sm:`조합 점검 완료`,b:`지금 짜임이 최고예요!`,p:`이미 가장 든든하게 끼고 있어요`}}else if(e.includes(`세팅`)||e.includes(`짜임`)){l={cls:`t-peach`,pic:r(`meerkat`,`cheer`),sm:`상황별 기술 묶음`,b:`짜임을 골라 써요`,p:`평소 업무와 보스전 묶음을 따로 챙겨요`}}else if(e.includes(`짝`)){const e=n?.pairsOf?.(n.line())?.length||0;const t=n?.D?.pairs?.length||16;l={cls:`t-mint`,duo:[r(`squirrel`,`cheer`),r(`ant`,`cheer`)],sm:`함께 끼우면 시너지!`,b:`복사기 짝 ${e} / ${t}`,p:`두 기술을 같이 끼우면 추가 효과가 열려요`}}else if(e.includes(`합친 덤`)){const e=n?n.ownAll().toFixed(2).replace(/\.?0+$/,``):`0`;l={cls:`t-gold`,duo:[r(`mole`,`cheer`),r(`owl`,`cheer`)],sm:`끼우지 않아도 모두 적용`,b:`모든 능력 +${e}%`,p:`공격력 · 체력 · 방어력이 함께 올라가요`}}else if(e.includes(`연출`)){l={cls:`t-pink`,pic:r(`hedgehog`,`cheer`),sm:`SSS 이상 큰 장면`,b:`연출 빈도를 골라요`,p:`언제든 화면을 눌러 바로 넘길 수 있어요`}}else if(e.includes(`안내`)){l={cls:`t-sky`,pic:r(`owl`,`idle`),sm:`기술 한눈에 보기`,b:`알아 두면 든든해요`,p:`기술은 차는 대로 저절로 나가요`}}else if(e.includes(`상품`)){l={cls:`t-peach`,pic:`prime/art/p/bag-B.webp`,sm:`우연 없는 정찰 안내`,b:`적힌 그대로 받아요`,p:`시험판이라 돈 없이 받아 볼 수 있어요`}}if(l){const e=document.createElement(`div`);e.className=`sb-skm-hero ${l.cls}`;const t=l.duo?`<div class="hero-duo"><img src="${l.duo[0]}" alt="" draggable="false"><img src="${l.duo[1]}" alt="" draggable="false"></div>`:`<img class="hero-pic" src="${l.pic}" alt="" draggable="false">`;e.innerHTML=`${t}<div class="hero-tx"><small>${l.sm}</small><b>${l.b}</b><p>${l.p}</p></div>`;c.before(e)}if(!t._sbEsc){t._sbEsc=true;const e=e=>{if(e.key===`Escape`&&t.isConnected){e.preventDefault();t.querySelector(`[data-x="1"]`)?.click()}};addEventListener(`keydown`,e);const n=new MutationObserver(()=>{if(!t.isConnected){removeEventListener(`keydown`,e);n.disconnect()}});n.observe(document.body,{childList:true})}}function T(e,t){const n=e?.closest?.(`.k-pop`)||e;if(!n)return;n.classList.add(`sb-machdt`);if(!n.dataset.sbSfx){n.dataset.sbSfx=`1`;a(`pop`)}if(t>=6){const e=n.querySelector(`.pm-dt, .mg-dt`);if(e&&!e.dataset.sbBurst){e.dataset.sbBurst=`1`;o(e,36)}}}function E(e){if(!e||!e.isConnected)return;e.classList.add(`sb-itp`);const t=()=>{const t=e.querySelector(`.k-pb`);const n=e.querySelector(`.k-ph h2`)?.textContent||``;if(!t||t.querySelector(`.sb-itp-banner`))return;let i={cls:`c-sky`,who:`squirrel`,pose:`cheer`,b:`필요한 준비물을 골라요`,p:`보스에게 꼭 맞는 준비물로 챙겨 보세요`};if(n.includes(`테이프`))i={cls:`c-yel`,who:`mole`,pose:`cheer`,b:`만능 수리 테이프`,p:`남는 재료는 연수 몫을 남기고 안전하게 바꿔요`};else if(n.includes(`챙길`))i={cls:`c-mint`,who:`meerkat`,pose:`cheer`,b:`이길 가능성을 미리 계산해요`,p:`이겨야만 줄고 지면 그대로 돌려받아요`};else if(n.includes(`가방`))i={cls:`c-sky`,who:`owl`,pose:`idle`,b:`출장 가방 안내서`,p:`합치기와 되돌리기는 언제든 공짜예요`};else if(n.includes(`당번`)||n.includes(`골라`))i={cls:`c-mint`,who:`hedgehog`,pose:`cheer`,b:`직접 골라 받아요`,p:`무작위가 아니라 원하는 것 하나를 정해요`};else if(n.includes(`별`))i={cls:`c-yel`,who:`ant`,pose:`cheer`,b:`방금 뽑은 장비에 별 +1!`,p:`확률은 그대로, 나온 장비에 별을 붙여요`};const a=document.createElement(`div`);a.className=`sb-itp-banner ${i.cls}`;a.innerHTML=`<img src="${r(i.who,i.pose)}" alt="" draggable="false"><div><b>${i.b}</b><p>${i.p}</p></div>`;t.prepend(a)};t();if(!e._sbObs){e._sbObs=new MutationObserver(()=>t());const n=e.querySelector(`.k-pb`);if(n)e._sbObs.observe(n,{childList:true})}a(`pop`)}function D(e){if(!e||!e.isConnected)return;e.classList.add(`sb-shp`);const t=()=>{const t=e.querySelector(`.k-pb`);const n=e.querySelector(`.k-ph h2`)?.textContent||``;if(!t)return;if(n.includes(`쓴 돈`)&&!t.querySelector(`.sb-shp-limstage`)){const e=t.querySelector(`.psh-lim-head, .s-sum`);if(e){const t=e.querySelector(`b`)?.textContent||`0원`;const n=e.querySelector(`span`)?.textContent||``;const i=document.createElement(`div`);i.className=`sb-shp-limstage`;i.innerHTML=`<img src="${r(`turtle`,`idle`)}" alt="" draggable="false"><div><small>이번 달 쓴 돈</small><b>${t}</b><span>${n}</span></div>`;e.replaceWith(i)}}if(n.includes(`약속`)&&!t.querySelector(`.sb-shp-promhd`)){const e=document.createElement(`div`);e.className=`sb-shp-promhd`;e.innerHTML=`<img src="${r(`owl`,`cheer`)}" alt="" draggable="false"><div><b>매점의 투명한 약속</b><p>적힌 값 그대로, 확률도 모두 공개해요</p></div>`;t.prepend(e)}};t();if(!e._sbObs){e._sbObs=new MutationObserver(()=>t());const n=e.querySelector(`.k-pb`);if(n)e._sbObs.observe(n,{childList:true})}if(!e.dataset.sbSfx){e.dataset.sbSfx=`1`;a(`pop`)}}window.SHEETB={autoOpen:c,speedOpen:m,speedRedraw:h,speedTick:g,skillSee:y,skillUpRes:b,soundEnhance:x,pauseEnhance:C,skillSheetEnhance:w,machDetail:T,itemsEnhance:E,shopEnhance:D}})();
};
// p-promo2.js
window.__D23.rest[82]=()=>{
;(()=>{"use strict";if(window.PPROMO2)return;const e=(e,t=document)=>t.querySelector(e);const t=(e,t=document)=>[...t.querySelectorAll(e)];const n=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const r=[`turtle`,`snail`,`owl`,`hedgehog`,`meerkat`,`mole`,`squirrel`,`ant`];const i=[0,1,2,3,5,6,7,8];const a=(e,t=`cheer`)=>`cut/mini/${e}-${t}.webp`;const o=`#3a2a24`;const s=[`#e8562f`,`#fffaf0`,`#23a06f`,`#2f8fd0`,`#ffc857`];const c=[`#e8562f`,`#ffc857`,`#23a06f`,`#2f8fd0`,`#fffaf0`,`#ff9eb0`];function l(e){const t=typeof S!==`undefined`?S:window.S;const n=Math.max(1,(t?.week?.clear||t?.week?.best||0)+1);let r=0;try{if(window.PLAIN?.need)r=PLAIN.need(n);else if(window.WEEK?.need)r=Math.round(WEEK.need(n));else if(window.ST?.stage)r=Math.round(ST.stage()?.rec||0)}catch{}if(!(r>0))return null;const i=Math.max(1,Number(e?.pow1)||(typeof power===`function`?power():1));const a=i/r;const o=window.NUM23?.grade?NUM23.grade(i,r,n)[0]:a>=2.1?`여유`:a>=1?`해볼 만함`:a>=.85?`빠듯함`:`${Math.max(1,Math.round(a*100))}%`;return{wkNo:n,need:r,pow:i,ratio:a,word:o}}function u(t,n){if(n===4||n===7)return;const r=e(`.prm-doc > img`,t);if(!r||!r.src||!r.src.startsWith(`data:image/svg+xml`))return;try{const i=r.src.indexOf(`,`);if(i<0)return;const a=r.src.slice(0,i+1);let o=decodeURIComponent(r.src.slice(i+1));o=o.replace(/<path d="M0 0H1080V1350H0Z" fill="[^"]*"\/>/,``);if(n===1||n===5||n===6){o=o.replace(/<path d="M0 1(18|21|23)0H1080V1350H0Z"[^>]*\/>/g,``);o=o.replace(/<path d="M0 12(1|3)0H1080"[^>]*\/>/g,``)}const s=e(`.prm-svg > path:first-child`,t);if(s&&n<5)s.setAttribute(`fill`,`#faf4e8`);r.src=a+encodeURIComponent(o)}catch{}}function d(t,n,r,i){const o=n.r;const s=r-(i?128:150);const c=i?48:58;let l=[];if(o===1){l=[[`turtle`,38,i?116:132,false,-52,.18,.92],[`hedgehog`,94,i?142:162,false,-44,.42,.84]]}else if(o===2){l=[[`turtle`,18,r-(s+30),false,-64,.2,1.08],[`snail`,78,r-(s+28),false,-52,.38,.92],[`hedgehog`,306,r-(s+30),true,64,.52,1.06]]}else if(o===3){l=[[`turtle`,22,r-(s+28),false,-56,.2,.92],[`snail`,102,r-(s+26),false,-46,.4,.88],[`hedgehog`,312,r-(s+28),true,56,.56,.92]]}else if(o===4){l=[[`turtle`,24,r-(s+28),false,-58,.18,.94],[`snail`,86,r-(s+26),false,-44,.36,.88],[`owl`,252,r-(s+26),true,44,.5,.9],[`hedgehog`,312,r-(s+28),true,58,.64,.94]]}else if(o===5){l=[[`turtle`,136,r-(s+24),false,-34,.26,.78],[`owl`,214,r-(s+24),true,34,.48,.78]]}else if(o===6){l=[[`turtle`,24,r-(s+28),false,-58,.2,.92],[`snail`,82,r-(s+26),false,-46,.38,.88],[`meerkat`,230,r-(s+28),true,48,.54,.92]]}else if(o===7){const e=s-6;l=[[`turtle`,84,r-(e+2),false,-40,.22,.84],[`snail`,124,r-(e+2),false,-30,.38,.8],[`owl`,228,r-(e+2),true,30,.52,.82],[`hedgehog`,268,r-(e+2),true,40,.66,.84]]}const u=o===7&&e(`.prm-lift`,t)||t;const d=document.createElement(`div`);d.className=`prm2-ride`;d.setAttribute(`aria-hidden`,`true`);d.innerHTML=l.map(([e,t,n,r,i,o,s],l)=>{const u=Math.round(c*s);const d=l%2===0?`idle`:`cheer`;const f=(r?-2.2:2.2)+`deg`;return`<div class="prm2-rd${r?` prm2-flip`:``}" data-mini="${e}" style="left:${t}px;bottom:${Math.round(n)}px;--rh:${u}px;--sx:${i}px;--d:${o}s;--b:${(o+.5).toFixed(2)}s;--tw:${f}"><div class="prm2-bob"><img src="${a(e,d)}" alt="" draggable="false"></div></div>`}).join(``);u.append(d)}function f(e,t,n,r,i){const a=e>=7?[[46,n-118,12],[344,n-114,12],[36,n+16,9],[354,n+12,9],[92,n-156,8],[306,n-154,8]]:e>=4?[[48,n-104,10],[342,n-98,10],[44,n+18,8],[348,n+16,8]]:[];const s=a.map(([e,t,n],r)=>{const i=n*.3;const a=r%2===0?`#fffaf0`:`#ffd94d`;return`<polygon points="${e},${t-n} ${e+i},${t-i} ${e+n},${t} ${e+i},${t+i} ${e},${t+n} ${e-i},${t+i} ${e-n},${t} ${e-i},${t-i}" fill="${a}" stroke="${o}" stroke-width="2" stroke-linejoin="round"/>`}).join(``);return s?`<svg viewBox="0 0 390 ${i}" aria-hidden="true">${s}</svg>`:``}function p(e){const t=(e,t,n,r,i=18,a=11)=>{let c=`<path d="M-8 ${e} Q195 ${e+t} 398 ${e}" fill="none" stroke="${o}" stroke-width="2.6"/>`;for(let l=0;l<n;l++){const u=(l+.5)/n;const d=10+u*370;const f=e+4*u*(1-u)*t;const p=s[(l+r)%s.length];c+=`<polygon points="${(d-a).toFixed(1)},${f.toFixed(1)} ${(d+a).toFixed(1)},${f.toFixed(1)} ${d.toFixed(1)},${(f+i).toFixed(1)}" fill="${p}" stroke="${o}" stroke-width="2.2" stroke-linejoin="round"/>`}return c};const n=t(10,32,e<=2?9:11,e,18,10.5);const r=e>=3?t(48,36,e>=6?12:10,e+2,17,10):``;return`<svg viewBox="0 0 390 120" aria-hidden="true">${n}${r}</svg>`}function m(o,s,u,d){const m=s.r;const h=d?128:142;const g=u-h-(d?34:52);const _=Math.max(296,Math.min(400,u*.455))*(m===7?.92:1);const v=m===7?195:206;const y=Math.round(g-_*.52);const b=e(`.prm-svg`,o);if(b){t(`g.prm-pop`,b).forEach(e=>{if(m===7&&e.querySelector(`image`))return;e.style.opacity=`0`});const e=document.createElement(`div`);e.className=`prm2-rays`;e.innerHTML=f(m,v,y,g,u);b.parentNode.insertBefore(e,b)}const x=document.createElement(`div`);x.className=`prm2-bunt`;x.style.setProperty(`--w`,`0.28s`);x.innerHTML=p(m);const C=e(`.prm-plate`,o);if(C)o.insertBefore(x,C);else o.append(x);const w=i[m]||2;const T=r.slice(0,w);const E=h+(d?42:52);const D={1:[[54,0,1.04,false]],2:[[52,0,1.12,false],[338,0,1.12,true]],3:[[44,0,1.04,false],[346,0,1.04,true],[106,16,.94,false]],5:[[34,0,.98,false],[356,0,.98,true],[90,18,.9,false],[302,18,.9,true],[48,52,.82,false]],6:[[32,0,.96,false],[358,0,.96,true],[86,16,.88,false],[306,16,.88,true],[46,52,.82,false],[344,52,.82,true]],7:[[28,0,.94,false],[362,0,.94,true],[80,14,.88,false],[312,14,.88,true],[44,52,.8,false],[346,52,.8,true],[130,26,.82,false]],8:[[26,0,.92,false],[364,0,.92,true],[76,14,.88,false],[316,14,.88,true],[126,26,.82,false],[268,26,.82,true],[44,54,.8,false],[346,54,.8,true]]};const O=D[w]||D[2];const k=d?58:72;const A=document.createElement(`div`);A.className=`prm2-minis`;A.setAttribute(`aria-hidden`,`true`);A.innerHTML=T.map((e,t)=>{const[n,r,i,o]=O[t];const s=Math.round(k*i);const c=Math.round(s*.82);const l=n<195?-44:44;const u=(.34+t*.085).toFixed(3);const d=(.82+t%4*.14).toFixed(2);return`<div class="prm2-m${o?` prm2-flip`:``}" data-mini="${e}" style="left:${Math.round(n-c/2)}px;bottom:${E+r}px;--mh:${s}px;--fx:${l}px;--d:${u}s;--b:${d}s"><i class="prm2-sh"></i><div class="prm2-bob"><img src="${a(e,`cheer`)}" alt="" draggable="false"></div></div>`}).join(``);const j=e(`.prm-dl`,o);if(j)o.insertBefore(A,j);else o.append(A);const M=10+m*3;const N=document.createElement(`div`);N.className=`prm2-bits`;N.style.setProperty(`--by`,Math.round(y-12)+`px`);N.setAttribute(`aria-hidden`,`true`);N.innerHTML=Array.from({length:M},(e,t)=>{const n=t/M*Math.PI*2+t%3*.16;const r=116+t*37%74+m*4;const i=Math.round(Math.cos(n)*r);const a=Math.round(Math.sin(n)*r*.86);const o=t*67%300-150;const s=t%3===0?8:10;const l=t%3===0?8:13;const u=t%3===0?`50%`:`2px`;const d=(.32+t%6*.045).toFixed(3);return`<i style="--tx:${i}px;--ty:${a}px;--rt:${o}deg;--bw:${s}px;--bh:${l}px;--br:${u};--bc:${c[t%c.length]};--d:${d}s"></i>`}).join(``);if(j)o.insertBefore(N,j);else o.append(N);const P=e(`.prm-pp`,o);if(P)P.classList.add(`prm2-pp`);const F=t(`.prm-dl > div`,o);const I=l(s);for(const t of F){const r=e(`span`,t);if(!r)continue;if(/같은 적/.test(r.textContent||``)){if(I){t.innerHTML=`<span>${I.wkNo}주 보스 대비</span><s>필요 ${n(nf(I.need))}</s><i></i><b>${n(I.word)}</b>`}else if(s.slots?.length&&window.GEARDATA?.slots){const e=s.slots.map(e=>GEARDATA.slots[e]?.name).filter(Boolean).join(`, `);t.innerHTML=`<span>새 장비 칸</span><b>${n(e)}</b>`}else{t.innerHTML=`<span>공격, 체력, 방어</span><b>${n(ST.PROMO)}배</b>`}}}}function h(r,i){const a=e(`.prm-tt`,r);if(a)a.classList.add(`prm2-tt`);const o=e(`.prm-pw`,r);if(o){const r=l(i);t(`p`,o).forEach(e=>{if(/같은 적/.test(e.textContent||``))e.remove()});if(r&&!e(`.prm2-boss`,o)){o.insertAdjacentHTML(`beforeend`,`<p class="prm2-boss">${r.wkNo}주 보스 <em>${n(nf(r.need))} · ${n(r.word)}</em></p>`)}}if(a&&o){const t=e(`.prm-page`,r)||r;const n=t.getBoundingClientRect();const i=n.width?n.width/390:1;const s=a.getBoundingClientRect();const c=o.getBoundingClientRect();const l=e(`.prm-own`,r);const u=l?l.getBoundingClientRect():null;const d=(s.right-n.left)/i;const f=(c.left-n.left)/i;const p=(s.bottom-n.top)/i;const m=(c.top-n.top)/i;if(d>f-6&&m<p+8){const t=c.height/i;const r=u?(u.top-n.top)/i:500;const s=Math.max(62,r-t-6);const l=Math.min(s,Math.ceil(p+8));o.style.top=`${l}px`;if(l<p+4){const t=e(`h1`,a);if(t)t.style.fontSize=Math.max(22,Math.floor(parseFloat(getComputedStyle(t).fontSize)*.82))+`px`}}}}function g(){const t=window.PPROMO;if(!t||!t.film||t._promo2Hooked)return;t._promo2Hooked=true;const n=t.film;t.film=(t,r={})=>{const i=n(t,r);if(!i||!i.isConnected)return i;const a=e(`.prm-st`,i);if(!a)return i;const o=document.body.offsetHeight||844;const s=o<720;const c=()=>{const n=e(`.prm-cut`,a);if(!n||n.dataset.prm2Done)return;n.dataset.prm2Done=`1`;const r=+i.dataset.cut||0;if(r===1)u(n,t.r);else if(r===2)d(n,t,o,s);else if(r===3)m(n,t,o,s);else if(r===5)h(n,t)};const l=new MutationObserver(()=>{if(!i.isConnected)return l.disconnect();c()});l.observe(a,{childList:true});c();return i}}g();if(typeof BUS!==`undefined`&&BUS.on)BUS.on(`boot`,g);addEventListener(`DOMContentLoaded`,g);window.PPROMO2={version:1,install:g,realBossCompare:l,SHOW_CNT:i,ALL_MINI:r}})();
};
// p-buy.js
window.__D23.rest[83]=()=>{
;(()=>{"use strict";if(window.PBUY)return;const i=`시험판: 모든 상품을 돈 없이 받아 볼 수 있어요`;const a=`시험판이라 돈은 나가지 않아요`;const le=`시험판이라 돈은 나가지 않았어요`;const $=`#3a2a24`;const e=`prime/shop-art/`;const t=`prime/art/`;const o=[`#e8562f`,`#2f8fd0`,`#23a06f`,`#ffc857`,`#ff9eb0`];const s=[`#e8562f`,`#fffaf0`,`#23a06f`,`#2f8fd0`,`#ffc857`];const c=[`a_duck_commute`,`a_offscreen_pj`,`s_singer_today`,`s_castle_prince`];const l={skFirst:`corpcard`,skPass:`_ticket`,skPick:`revise`,skPack:`_toner`,skBig:`_toner`,skLook:`bus`};const u=()=>typeof S!==`undefined`?S:window.S;const d=()=>typeof D8!==`undefined`?D8:window.DATA;const f=()=>window.SAVE?.now?SAVE.now():Date.now();const p=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const m=e=>Math.round(Number(e)||0).toLocaleString(`ko-KR`);const h=e=>`${m(e)}원`;const g=e=>`₩${m(e)}`;const _=()=>!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;const v=e=>{try{window.SND?.fx?.(e)}catch{}};const y=e=>{try{if(typeof toast===`function`)toast(e);else window.toast?.(e)}catch{}};const b=()=>{try{if(typeof ui===`function`)ui();else window.ui?.()}catch{}};const x=(e,t=`cheer`)=>`cut/mini/${e}-${t}.webp`;const C=(e=f())=>new Date(e+9*36e5);const w=(e=f())=>C(e).toISOString().slice(0,10);const ee=(e=f())=>C(e).toISOString().slice(0,7);const T=(e=f())=>{const t=Math.floor((e+9*36e5)/864e5);return`w`+Math.floor((t+3)/7)};function E(){const e=u();if(!e)return[];if(!Array.isArray(e.trialBuy))e.trialBuy=[];return e.trialBuy}function D(){const e=u();if(!e)return{once:{},week:{},month:{},growthClaimed:[],adSkip:false,lifePass:null,skPass:null,skLooks:{}};if(!e.buyMeta||typeof e.buyMeta!==`object`||Array.isArray(e.buyMeta)){e.buyMeta={once:{},week:{},month:{},growthClaimed:[],adSkip:false,lifePass:null,skPass:null,skLooks:{}}}const t=e.buyMeta;t.once||={};t.week||={};t.month||={};if(!Array.isArray(t.growthClaimed))t.growthClaimed=[];t.skLooks||={};return t}function O(e){const t=f();E().push({id:e,at:t});const n=u();if(n?.shop)n.shop.spent=0;if(n?.skin)n.skin.monthSpent=0;k();return t}function k(){try{window.SAVE?.touch?.(`trialBuy`)}catch{}try{window.SAVE?.save?.(`trialBuy`)}catch{}}const A=e=>!!D().once[e];const j=e=>{D().once[e]=f()};function M(e){const t=D(),n=T();const r=t.week[e];return r&&r.k===n?r.n||0:0}function N(e){const t=D(),n=T();const r=M(e);t.week[e]={k:n,n:r+1}}function P(e){const t=D(),n=ee();const r=t.month[e];return r&&r.k===n?r.n||0:0}function F(e){const t=D(),n=ee();const r=P(e);t.month[e]={k:n,n:r+1}}const I={"첫 출근 꾸러미":e+`pack-starter.svg`,"단축권 상자":e+`pack-ticket.svg`,"승진 축하 꾸러미":e+`pack-promo.svg`,"기계 성장 보너스":e+`pack-growth.svg`,"광고 건너뛰기":e+`pack-adskip.svg`,"평생 사원증":e+`pass-life.svg`,"보석 한 줌":e+`gem-1.svg`,"보석 한 통":e+`gem-3.svg`,"보석 한 상자":e+`gem-6.svg`};const L={gem:t+`p/gem.webp`,gold:t+`p/coin.webp`,m5:e+`it-m5.webp`,m30:e+`it-m30.webp`,m120:e+`it-m120.webp`,m480:e+`it-m480.webp`,badge:t+`p/badge-obj.webp`,plate:t+`p/stamp-obj.webp`,adskip:e+`ic-adskip.svg`,away:e+`ic-away.svg`,time:e+`tab-time.svg`,key:`cut/skin/ui-key.webp`,pass1:e+`pass-t1.svg`,pass2:e+`pass-t2.svg`};const R=(e,t=``)=>{if(!e)return`<img src="${L.gem}" alt="${p(t)}">`;if(e.startsWith(`<`))return e;const n=L[e]||e;return`<img src="${p(n)}" alt="${p(t)}">`};const z=e=>{if(I[e])return`<img src="${I[e]}" alt="${p(e)}">`;if(window.KIT?.good)return KIT.good(e);return`<img src="${L.gem}" alt="${p(e)}">`};function B(){if(!window.FAKEAD||window.FAKEAD._pbuWrap)return;const e=window.FAKEAD;const t=function(t,n){if(D().adSkip){v(`coin`);y(`광고 건너뛰기로 바로 받았어요`);t?.();return}return e.call(this,t,n)};t._pbuWrap=1;t._psWrap=e._psWrap;window.FAKEAD=t}function V(e=false){const t=u(),n=D();if(!n.once[`shop:기계 성장 보너스`])return 0;const r=window.SHOPT?.P?.find(e=>e.name===`기계 성장 보너스`);if(!r?.steps)return 0;let i=0;for(const[e,a]of r.steps){if(e<=(WORK.step()||1)&&!n.growthClaimed.includes(e)){n.growthClaimed.push(e);t.gem+=a;if(t.shop?.bought)t.shop.bought.gem=(t.shop.bought.gem||0)+a;i+=a}}if(i>0){b();k();if(!e)y(WORD2(`기계 성장 보너스 다이아 +${m(i)}개를 받았어요`))}return i}function H(){const e=D();if(!e.lifePass)return 0;return e.lifePass.lastDay>=w()?0:30}function te(){const e=H();if(!e)return 0;const t=u(),n=D();n.lifePass.lastDay=w();t.gem+=e;if(t.shop?.bought)t.shop.bought.gem=(t.shop.bought.gem||0)+e;v(`coin`);b();k();G();return e}function ne(e=false){const t=u(),n=D();if(!n.skPass||!(n.skPass.daysLeft>0)||!t?.sk)return null;const r=w();if(n.skPass.lastDay===r)return null;let i=1;if(n.skPass.lastDay){const e=Math.floor((Date.parse(r+`T00:00:00Z`)-Date.parse(n.skPass.lastDay+`T00:00:00Z`))/864e5);if(e>1)i=Math.min(n.skPass.daysLeft,e);else if(e<=0)return null}const a=Math.min(n.skPass.daysLeft,i);if(a<=0)return null;n.skPass.daysLeft-=a;n.skPass.lastDay=r;const o=50*a,s=10*a;t.sk.toner[1]=(t.sk.toner[1]||0)+o;t.sk.point[1]=(t.sk.point[1]||0)+s;k();if(!e)y(`복사기 정기권 ${a}일차 · 토너 +${m(o)}, 점수 +${m(s)}`);return{days:a,toner:o,point:s}}function U(){const e=u();if(!e)return;B();const t=D();if(t.lifePass&&e.autoCfg&&!e.autoCfg.lifeSlots){e.autoCfg.lifeSlots=3;e.autoCfg.presetSlots=Math.max(4,(e.autoCfg.presetSlots||1)+3)}V(true);ne(true);try{window.PSKIN?.apply?.()}catch{}if(e.shop)e.shop.spent=0;try{window.LEDGER21?.sync?.()}catch{}}function W(e=document){e.querySelectorAll(`.psb-trial-bar`).forEach(e=>{if(e.textContent!==i)e.textContent=i})}function G(){if(window.LEDGER21?.on){try{window.PARTS2?.re?.(`shop`)}catch{}}try{window.SHOP2?.re?.()}catch{}try{window.SPEED?.paint?.();window.SPEED?.redraw?.()}catch{}try{const e=window.PSKIN?.state?.();if(e?.s?.el?.isConnected)e.s.re()}catch{}W()}function K(e){const t=u();if(!e)return false;if(e===`첫 출근 꾸러미`)return A(`shop:첫 출근 꾸러미`);if(e===`기계 성장 보너스`)return A(`shop:기계 성장 보너스`);if(e===`광고 건너뛰기`)return A(`shop:광고 건너뛰기`)||!!D().adSkip;if(e===`평생 사원증`)return A(`shop:평생 사원증`)||!!D().lifePass;if(e===`단축권 상자`)return M(`shop:단축권 상자`)>=1;if(e===`승진 축하 꾸러미`){const e=t?.r||0;if(e<1)return false;for(let t=1;t<=e;t++){if(!A(`shop:승진 축하 꾸러미:r${t}`))return false}return true}return false}function q(e){if(e===`skin_first`)return A(`skin:skin_first`);if(e===`skin_weekly`)return M(`skin:skin_weekly`)>=1||P(`skin:skin_weekly`)>=4;if(e===`skin_monthly`)return P(`skin:skin_monthly`)>=2;return false}function J(e){const t=window.SKD?.shop?.items?.find(t=>t.id===e);if(!t)return false;if(t.once)return A(`skill:`+e);if(e===`skPass`)return(D().skPass?.daysLeft||0)>0||P(`skill:skPass`)>=1;if(t.monthMax)return P(`skill:`+e)>=t.monthMax;if(e===`skLook`){const e=window.SKD?.skills||[];return e.length>0&&e.every(e=>!!D().skLooks[e.id])}return false}function Y(e){const t=u(),n={team1:1,ops:1,pickS:2,pickSS:1};if(e===`team1`)return A(`team:team1`)||(t?.tm?.buy?.team1||0)>=1;if(e===`ops`)return(t?.tm?.ops||0)>0||P(`team:ops`)>=1||(t?.tm?.buy?.ops||0)>=1;const r=n[e]||1;return P(`team:`+e)>=r||(t?.tm?.buy?.[e]||0)>=r}const X=e=>{if(!e)return;const t=document.body.offsetHeight||window.innerHeight||844;e.classList.toggle(`pbu-sm`,t<=720);e.classList.toggle(`pbu-lg`,t>=880)};function Z(e){if(window.PASS23)return PASS23.ask(e,Q);document.querySelectorAll(`.full.pbu-ask`).forEach(e=>e.remove());document.querySelectorAll(`.toast.sp-say`).forEach(e=>e.remove());v(`tap`);const t=document.createElement(`div`);t.className=`full pr pbu-ask sh-ask`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-modal`,`true`);t.setAttribute(`aria-label`,`${e.title} 확인`);X(t);let n=false;const r=performance.now();const i=e=>{if(e.key===`Escape`&&t.isConnected){e.preventDefault();o()}};const o=(e=false)=>{removeEventListener(`keydown`,i);if(t.isConnected){if(!e)v(`close`);t.remove()}};const s=()=>{const i=typeof e.state===`function`?e.state():e;const c=i.items||[];const l=typeof i.extraHtml===`function`?i.extraHtml():i.extraHtml||``;const u=window.LEDGER21?.on&&i.priceKrw>0?window.LEDGER21:null;const d=!u||u.can(i.priceKrw);const f=i.canBuy!==false&&d;const m=!d?u.state().zero?`월 한도 0원(잠금)`:`이번 달 모의 한도 초과`:i.disabledMsg||`이미 산 상품이에요`;const _=Number(i.priceKrw||0);const v=i.priceLabel||g(_);const b=i.priceSub||h(_);const x=typeof i.art===`function`?i.art():i.art||``;t.innerHTML=`<div class="pbu-dim" data-out="1"></div>
        <section class="pbu-box" role="document">
          <header class="pbu-hd">
            <span class="pbu-hd-tag">${p(i.tag||`시험판 구매`)}</span>
            <h2 class="pbu-title">${p(i.title||``)}</h2>
            <button type="button" class="pbu-x" data-x="1" aria-label="닫기"></button>
          </header>
          <div class="pbu-bd">
            <div class="pbu-hero">
              <div class="pbu-art">${x}</div>
              <div class="pbu-loot ${c.length<=2?`n2`:``}">
                ${c.map(e=>`<div class="pbu-chip">
                  <span class="pbu-chip-ic">${R(e.ic,e.label)}</span>
                  <div class="pbu-chip-tx">
                    <b>${p(e.val)}</b>
                    <small>${p(e.label)}</small>
                  </div>
                </div>`).join(``)}
              </div>
            </div>
            ${l}
            <div class="pbu-price-card">
              <div class="pbu-price-row">
                <span class="pbu-price-lbl">${u?`모의 결제`:`원래 값`}</span>
                <strong class="pbu-price-val">${p(v)}</strong>
                ${!u&&v!==b?`<em class="pbu-price-kr">(${p(b)})</em>`:``}
              </div>
              <p class="pbu-free-pill">${u?`실제 지출 0원 · 이번 달 모의 한도에 반영`:a}</p>
            </div>
            ${i.note?`<p class="pbu-note">${i.note}</p>`:``}
          </div>
          <footer class="pbu-ft">
            <button type="button" class="pbu-btn pbu-btn-no" data-no="1">그만두기</button>
            ${f?`<button type="button" class="pbu-btn pbu-btn-yes" data-yes="1">${e.extend22?`30일 연장 확인`:`시험으로 받기`}</button>`:`<button type="button" class="pbu-btn pbu-btn-off" disabled>${p(m)}</button>`}
          </footer>
        </section>`;t.querySelector(`[data-out="1"]`).onclick=()=>o();t.querySelector(`[data-x="1"]`).onclick=()=>o();t.querySelector(`[data-no="1"]`).onclick=()=>o();const C=t.querySelector(`[data-yes="1"]`);if(C){C.onclick=()=>{if(n||!t.isConnected||performance.now()-r<120)return;if(u&&!u.can(i.priceKrw))return s();n=true;const a=e.onConfirm?.();if(!a||!a.ok){n=false;if(a?.reason)y(a.reason);return}if(u&&!e.ledgerOwn22)u.post(i.priceKrw,u.tx(`pbu`));o(true);Q(a)}}e.onWire?.(t,s,o)};document.body.append(t);addEventListener(`keydown`,i);s();return{el:t,close:o,re:s}}const re=`<svg class="pbu-flags" viewBox="0 0 360 32" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 4 Q180 18 360 4" fill="none" stroke="${$}" stroke-width="2.5"/>
    ${Array.from({length:12},(e,t)=>{const n=t*30+3,r=n+22,i=n+11;const a=5+Math.sin((t+.5)/12*Math.PI)*8;return`<polygon points="${n},${a.toFixed(1)} ${r},${a.toFixed(1)} ${i},${(a+16).toFixed(1)}" fill="${s[t%5]}" stroke="${$}" stroke-width="2" stroke-linejoin="round"/>`}).join(``)}
  </svg>`;const ie=`<svg class="pbu-rays" viewBox="-120 -120 240 240" aria-hidden="true">
    ${Array.from({length:14},(e,t)=>{const n=t/14*Math.PI*2,r=Math.PI/14*.65;return`<polygon points="0,0 ${(Math.cos(n-r)*165).toFixed(1)},${(Math.sin(n-r)*165).toFixed(1)} ${(Math.cos(n+r)*165).toFixed(1)},${(Math.sin(n+r)*165).toFixed(1)}" fill="${t%2?`#ffe39a`:`#fff4d4`}"/>`}).join(``)}
  </svg>`;function Q(e){if(window.PASS23)return PASS23.won(e,()=>{e.onDone?.();G();if(!document.querySelector(`.full`)){b();const e=u();if(e?.auto&&!e?.busy&&typeof tap===`function`)setTimeout(tap,300)}});document.querySelectorAll(`.full.pbu-win`).forEach(e=>e.remove());v(`rare`);const t=document.createElement(`div`);t.className=`full pr pbu-win ${e.tone||``}`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-modal`,`true`);t.setAttribute(`aria-label`,`${e.title||`상품`} 받기 완료`);X(t);const n=_();const r=e.who||`squirrel`;const i=n?``:`<div class="pbu-bits" aria-hidden="true">${Array.from({length:20},(e,t)=>`<s style="--x:${Math.round(t*47%100-50)*2.8}px;--y:${28+t*31%88}px;--r:${t*73%360}deg;--d:${t%5*40}ms;background:${o[t%5]};${t%3?``:`border-radius:50%;`}"></s>`).join(``)}</div>`;const a=e.granted||[];t.innerHTML=`<div class="pbu-dim" data-out="1"></div>
      <section class="pbu-win-card" role="document">
        <div class="pbu-win-stage">
          ${re}
          ${ie}
          ${i}
          <span class="pbu-win-ribbon">${p(e.headline||`받았어요!`)}</span>
          <div class="pbu-win-art-row">
            <img class="pbu-win-mini" src="${x(r,`cheer`)}" alt="" draggable="false">
            <div class="pbu-win-art">${typeof e.art===`function`?e.art():e.art||``}</div>
          </div>
          <h2 class="pbu-win-name">${p(e.title||``)}</h2>
        </div>
        <div class="pbu-win-body">
          <div class="pbu-win-grid ${a.length<=2?`n2`:``}">
            ${a.map((e,t)=>`<div class="pbu-win-item" style="animation-delay:${Math.min(t,6)*60}ms">
              <span class="pbu-win-ic">${R(e.ic,e.label)}</span>
              <b>${p(e.val)}</b>
              <small>${p(e.label)}</small>
            </div>`).join(``)}
          </div>
          ${e.subLine?`<p class="pbu-win-sub">${p(e.subLine)}</p>`:``}
          <p class="pbu-win-free">${le}</p>
        </div>
        <footer class="pbu-win-ft">
          <button type="button" class="pbu-btn pbu-btn-yes pbu-win-ok" data-x="1">좋아요</button>
        </footer>
      </section>`;const s=e=>{if(e.key===`Escape`&&t.isConnected){e.preventDefault();c()}};const c=()=>{removeEventListener(`keydown`,s);if(!t.isConnected)return;v(`tap`);t.remove();e.onDone?.();G();if(!document.querySelector(`.full`)){b();const e=u();if(e?.auto&&!e?.busy&&typeof tap===`function`)setTimeout(tap,300)}};t.querySelector(`[data-out="1"]`).onclick=c;t.querySelector(`[data-x="1"]`).onclick=c;document.body.append(t);addEventListener(`keydown`,s);return{el:t,close:c}}function ae(e){const t=u(),n=d(),r=window.SHOPT?.P||[];let i=typeof e===`string`?r.find(t=>t.name===e)||r.find(t=>t.name.startsWith(e)):e;if(!i)return null;if(i.name===`월 사원증`)return oe(1);const a=i.name===`기계 성장 보너스`?null:window.OPEN?.goodLockInfo?.(i.name);if(a){window.OPEN?.openLockSheet?.(a.id);return null}const o=n.tickets||[];const s=i.name.startsWith(`승진`);const c=i.name.startsWith(`광고`);const l=!!i.steps;const h=i.name.startsWith(`평생`);const g=i.name.startsWith(`첫 출근`);const _=i.name.startsWith(`단축권`);let y=Math.max(1,t.r||0);if(s&&(t.r||0)>=1){for(let e=1;e<=t.r;e++){if(!A(`shop:승진 축하 꾸러미:r${e}`)){y=e;break}}}const x=()=>{if(c){return[{ic:`adskip`,val:`하루 ${(n.adMax||4)+2}번`,label:`평생 광고 건너뛰기`}]}if(l){const e=i.steps.filter(([e])=>e<=(WORK.step()||1)).reduce((e,t)=>e+t[1],0);return[{ic:`gem`,val:`+${m(e)}개`,label:`지금 바로 다이아`},{ic:`gem`,val:`+${m(i.gem-e)}개`,label:`5~30단계 도달 시`}]}const e=[];if(i.now)e.push({ic:`gem`,val:`+${m(i.now)}개`,label:i.daily?`바로 다이아`:`다이아`});if(i.daily)e.push({ic:`gem`,val:`매일 +${m(i.daily)}개`,label:`평생 다이아`});for(const t of o){if(i.tk?.[t.id])e.push({ic:t.id,val:`+${m(i.tk[t.id])}장`,label:t.name})}if(g)e.push({ic:`badge`,val:`1개`,label:`새 사원증 소품`});if(s)e.push({ic:`plate`,val:`1개`,label:`${RK[y][0]} 책상 명패`});if(h)e.push({ic:`time`,val:`+3칸`,label:`자동 뽑기 조건 저장`});return e};const C=()=>{let e=true,n=`샀어요`;if(g&&A(`shop:첫 출근 꾸러미`)){e=false;n=`샀어요`}else if(l&&A(`shop:기계 성장 보너스`)){e=false;n=`샀어요`}else if(c&&(A(`shop:광고 건너뛰기`)||D().adSkip)){e=false;n=`샀어요`}else if(h&&(A(`shop:평생 사원증`)||D().lifePass)){e=false;n=`샀어요`}else if(_&&M(`shop:단축권 상자`)>=1){e=false;n=`이번 주 샀어요`}else if(s){if(y>(t.r||0)){e=false;n=`${RK[y][0]} 승진 후 열려요`}else if(A(`shop:승진 축하 꾸러미:r${y}`)){e=false;n=`샀어요`}}let r=``;if(s){r=`<div class="pbu-rk-row" role="tablist" aria-label="직급 고르기">${RK.slice(1).map((e,n)=>{const r=n+1;const i=A(`shop:승진 축하 꾸러미:r${r}`);const a=r>(t.r||0);return`<button type="button" class="pbu-rk-btn ${r===y?`on`:``} ${i?`done`:``} ${a?`lk`:``}" data-pbu-rk="${r}">${p(e[0])}${i?`<em>샀어요</em>`:``}</button>`}).join(``)}</div>`}else if(l){r=`<div class="pbu-steps">${i.steps.map(([e,t])=>`<div class="${e<=(WORK.step()||1)?`on`:``}"><b>${t}</b><small>${e}단계</small></div>`).join(``)}</div>`}return{tag:s?`직급별 1회`:g||l||c||h?`계정 1회`:_?`주 1회`:`사내 매점`,title:s?`${RK[y][0]} ${i.name}`:i.name,art:()=>z(i.name),items:x(),extraHtml:r,priceKrw:i.priceKrw,canBuy:e,disabledMsg:n,note:l?`늦게 사도 지난 단계 다이아를 바로 받아요. 앞으로 오르는 단계 다이아도 저절로 들어와요.`:``}};return Z({title:i.name,state:C,onWire:(e,t)=>{e.querySelectorAll(`[data-pbu-rk]`).forEach(e=>{e.onclick=()=>{y=+e.dataset.pbuRk;v(`tap`);t()}})},onConfirm:()=>{const e=C();if(!e.canBuy)return{ok:false,reason:e.disabledMsg};const n=s?`shop:승진 축하 꾸러미:r${y}`:`shop:${i.name}`;const r=[];if(c){j(n);D().adSkip=true;B();r.push({ic:`adskip`,val:`평생 적용`,label:`광고 건너뛰기`})}else if(l){j(n);const e=V(true);r.push({ic:`gem`,val:`+${m(e)}개`,label:`지금 받은 다이아`});if(i.gem-e>0){r.push({ic:`gem`,val:`예약 ${m(i.gem-e)}개`,label:`단계 오르면 자동 지급`})}}else{if(i.now){t.gem+=i.now;if(t.shop?.bought)t.shop.bought.gem=(t.shop.bought.gem||0)+i.now;r.push({ic:`gem`,val:`+${m(i.now)}개`,label:`다이아`})}for(const e of o){const n=i.tk?.[e.id]||0;if(n>0){t.tk[e.id]=(t.tk[e.id]||0)+n;if(t.shop?.bought)t.shop.bought[e.id]=(t.shop.bought[e.id]||0)+n;r.push({ic:e.id,val:`+${m(n)}장`,label:e.name})}}if(g){j(n);if(t.ward){t.ward.got||={};t.ward.got[`prop:first_badge`]=1}r.push({ic:`badge`,val:`1개`,label:`새 사원증 소품`})}if(s){j(n);if(t.ward){t.ward.got||={};t.ward.got[`plate:r${y}`]=1}r.push({ic:`plate`,val:`1개`,label:`${RK[y][0]} 책상 명패`})}if(_)N(n);if(h){j(n);D().lifePass={at:f(),lastDay:``};if(t.autoCfg){t.autoCfg.lifeSlots=3;t.autoCfg.presetSlots=Math.max(4,(t.autoCfg.presetSlots||1)+3)}r.push({ic:`gem`,val:`매일 +30개`,label:`상점에서 매일 받기`});r.push({ic:`time`,val:`+3칸`,label:`자동 뽑기 조건 저장`})}}O(n);b();G();return{ok:true,headline:`받았어요!`,title:e.title,art:()=>z(i.name),who:h?`owl`:l?`ant`:`squirrel`,granted:r}}})}function oe(e=2){if(!window.PASS)return null;const t=e===1?1:2;PASS.sync(1);const n=PASS.quote(t);if(!n.ok){y(n.reason);return null}const r=n.info;const i=r.art||(t===1?`cut/ui/goods-3/2.webp`:`cut/ui/goods-3/4.webp`);const a=[{ic:`time`,val:`${r.maxSpeed}배속 무제한`,label:`30일간 싸움 속도`},{ic:`gem`,val:`매일 +${r.dailyGem}개`,label:`다이아 · 접속한 날 첫 우편`},{ic:`away`,val:`+${r.holdHours}시간`,label:`자리 비움 보관`}];if(r.adSkip)a.push({ic:`adskip`,val:`광고 건너뛰기`,label:`30일간 바로 수령`});if(window.NOCAP?.on)a.splice(0,a.length,...NOCAP.passItems(t));const o=n.kind===`extend`?`연장 후 ${r.short} ${n.totalDays-n.carryT1Days}일 (${PASS.fmtDate(n.newEndAt)} ${new Date(n.newEndAt).toTimeString().slice(0,5)}까지)${n.carryT1Days?` · 이어서 칼퇴권 ${n.carryT1Days}일`:``}`:n.carryT1Days?`오늘부터 30일 (뒤에 칼퇴권 ${n.carryT1Days}일 자동 이어짐)`:`오늘부터 30일 (${PASS.fmtDate(n.newEndAt)}까지 · 자동 결제 없음)`;const s=window.LEDGER21?.on?LEDGER21.tx(`pass:`+t):``;return Z({ledgerOwn22:true,extend22:n.kind===`extend`,title:r.name,state:()=>{const e=window.LEDGER21?.on?window.LEDGER21:null;const t=!e||e.can(n.payableWon);const s=!!e&&e.state().zero;return{tag:`30일 · 시험판 모의 · 실제 청구 없음`,title:n.kind===`extend`?`${r.name} 30일 연장`:n.kind===`upgrade`?`${window.TXT23?TXT23.ro(r.name):r.name+`으로`} 올리기`:r.name,art:`<img src="${i}" alt="${p(r.name)}">`,items:a,priceKrw:n.payableWon,canBuy:t,disabledMsg:s?`월 한도 0원(잠금)`:`이번 달 모의 한도 초과`,note:`${o}. 두 이용권 모두 2배속을 고를 수 있어요.`}},onConfirm:()=>{const e=u();const a=e?.shop?.spent||0;if(s&&PASS.quote(t).kind!==n.kind)return{ok:false,reason:`기간이 달라졌어요. 다시 확인해 주세요`};const o=PASS.buy(t,s?{txId:s,confirmEnd:n.kind===`extend`?n.newEndAt:null}:undefined);if(e?.shop)e.shop.spent=a;if(!o||!o.ok)return{ok:false,reason:o?.reason||`이용권을 켜지 못했어요`};O(`pass:${t}`);b();G();const c=[{ic:`time`,val:`${r.maxSpeed}배속 열림`,label:`${PASS.remDays()}일 무제한`},{ic:`gem`,val:`매일 +${r.dailyGem}개`,label:`상점에서 매일 받기`},{ic:`away`,val:`+${r.holdHours}시간`,label:`자리 비움 보관`}];if(r.adSkip)c.push({ic:`adskip`,val:`켜짐`,label:`광고 건너뛰기`});if(window.NOCAP?.on)c.splice(0,c.length,...NOCAP.passItems(t));return{ok:true,tone:t===2?`t-orange`:`t-mint`,headline:n.kind===`extend`?`30일 연장!`:`${r.short} 발급!`,title:r.name,art:`<img src="${i}" alt="${p(r.name)}">`,who:t===2?`owl`:`meerkat`,granted:c,subLine:n.kind===`extend`?`${r.maxSpeed}배속을 ${PASS.remDays()}일 동안 쓸 수 있어요`:`${r.maxSpeed}배속을 고를 수 있어요 · ${PASS.remDays()}일 동안`}}})}function se(){return null}const ce={skin_first:`첫 옷장 열쇠 꾸러미`,skin_weekly:`주간 옷장 열쇠 묶음`,skin_monthly:`월간 옷장 열쇠 큰 상자`};function n(e){if(!e||!window.PSKIN)return null;const t=`skin:`+e.id;const n=ce[e.id]||e.name;const r=q(e.id);return Z({title:n,state:()=>({tag:e.limit?e.limit.replace(/ \(.*/,``):`스킨 상자`,title:n,art:`<img src="${L.key}" alt="옷장 열쇠">`,items:[{ic:`key`,val:`+${m(e.keys)}개`,label:`옷장 열쇠`}],priceKrw:e.won,canBuy:!r,disabledMsg:`샀어요`,note:`스킨 상자에서 1회에 1개, 10회에 10개를 써요.`}),onConfirm:()=>{if(q(e.id))return{ok:false,reason:`이미 산 상품이에요`};const r=PSKIN.st();r.keys=(r.keys||0)+e.keys;if(e.id===`skin_first`)j(t);else if(e.id===`skin_weekly`){N(t);F(t)}else if(e.id===`skin_monthly`)F(t);O(t);document.querySelectorAll(`.skn-pop`).forEach(e=>e.remove());b();G();return{ok:true,headline:`열쇠 받았어요!`,title:n,art:`<img src="${L.key}" alt="옷장 열쇠">`,who:`mole`,granted:[{ic:`key`,val:`+${m(e.keys)}개`,label:`옷장 열쇠 (보유 ${m(r.keys)}개)`}]}}})}function ue(e){if(!e||!window.PSKIN||!window.SKIN||!window.SKINDATA)return null;const t=SKINDATA.skins.find(t=>t.id===e);if(!t||!t.directPrice)return null;if(t.hidden){try{toast(`지금은 팔지 않는 옷이에요`)}catch{}return null}const n=PSKIN.st();const r=!!(n.owned?.[e]||n.directBought?.[e]);return Z({title:t.name,state:()=>({tag:`${t.grade} 등급 · 계정 1회`,title:t.name,art:`<img src="${PSKIN.cut(e)}" alt="${p(t.name)}">`,items:[...SKINDATA.craft?.cost?.[t.grade]?[{ic:PSKIN.face(e),val:`옷본 1장`,label:`${t.grade} 등급 옷본. 절반 값에 제작해요`},{ic:`cut/skin/ui-shard.webp`,val:`${SKINDATA.craft.packShards}개`,label:`옷감 조각`}]:[{ic:PSKIN.face(e),val:`1벌`,label:`${t.grade} 등급 옷`},{ic:`gem`,val:PSKIN.holdText(e,1),label:`가지고만 있어도 상승`}]],priceKrw:t.directPrice,canBuy:!r,disabledMsg:`샀어요`}),onConfirm:()=>{const n=u(),r=PSKIN.st();if(r.owned?.[e]||r.directBought?.[e])return{ok:false,reason:`이미 가진 옷이에요`};const i=r.wear;r.freeGems=n.gem;r.paidGems=0;r.monthLimit=Infinity;r.monthSpent=0;const a=SKIN.buyDirect(r,e,{now:f()});r.wear=i;r.monthSpent=0;r.monthLimit=0;if(!a||!a.ok)return{ok:false,reason:a?.err||`받지 못했어요`};n.gem=r.freeGems+r.paidGems;r.fresh||={};r.fresh[e]=1;j(`skin:`+e);PSKIN.apply();const o=c.indexOf(e);if(o>=0){try{BUS.emit(`suit`,o)}catch{}}O(`skin:`+e);b();G();const s=[...a.pack?[{ic:PSKIN.face(e),val:`${t.name} 옷본`,label:`옷장에서 제작해요`},{ic:`cut/skin/ui-shard.webp`,val:`+${a.result.shards}개`,label:`옷감 조각`}]:[{ic:PSKIN.face(e),val:t.name,label:`${t.grade} 등급 옷 해금`}]];if(a.newSets?.length){for(const e of a.newSets)s.push({ic:`gem`,val:`+${e.gem}개`,label:`묶음 '${e.name}' 완성`})}return{ok:true,headline:a.pack?`옷본 도착!`:`새 옷 도착!`,title:t.name,art:`<img src="${PSKIN.cut(e)}" alt="${p(t.name)}">`,who:`hedgehog`,granted:s,subLine:a.pack?`옷장에서 옷감 조각으로 제작해요`:`옷장에서 바로 입어 볼 수 있어요`}}})}function r(e){const t=c[e];if(t&&window.PSKIN&&window.SKIN&&window.SKINDATA)return ue(t);return null}function de(e,t){const n=window.SKD,r=window.SKILL,i=u();if(!n?.shop?.items||!r||!i?.sk)return null;if(window.TRIM22?.shown(e)===false)return;const a=n.shop.items.find(t=>t.id===e);if(!a)return null;const o=n.shop.mode||`fixed`;const s=a[o]||a.fixed||{};const c=n.skills.filter(e=>e.g===6);const d=n.skills.filter(e=>e.g>=6).slice(0,10);let f=e===`skPick`?c.find(e=>!i.sk.own?.[e.id])?.id||c[0]?.id||`revise`:e===`skLook`?d.find(e=>!D().skLooks[e.id])?.id||`bus`:``;const h=t=>window.SKFX?.icon?SKFX.icon(t||l[e]||`_toner`,82):`<img src="${L.gem}" alt="">`;const g=e=>window.SKFX?.icon?SKFX.icon(e,38):L.gem;const _=()=>{const t=[];if(e===`skFirst`){const e=!!i.sk.own?.corpcard;t.push({ic:g(`corpcard`),val:e?`조각 +4개`:`A 기술 1개`,label:`법인카드`});if(s.toner)t.push({ic:g(`_toner`),val:`+${m(s.toner)}`,label:`토너`})}else if(e===`skPass`){t.push({ic:g(`_toner`),val:`오늘 +50`,label:`30일간 매일 토너 50 (총 1,500)`});t.push({ic:g(`_point`),val:`오늘 +10`,label:`30일간 매일 점수 10 (총 300)`})}else if(e===`skPick`){const e=n.skills.find(e=>e.id===f)||c[0];const r=!!i.sk.own?.[e.id];t.push({ic:g(e.id),val:r?`조각 +${a.dupShard||35}개`:`S 기술 1개`,label:e.name})}else if(e===`skPack`){t.push({ic:g(`_toner`),val:`+${m(s.toner)}`,label:`토너`})}else if(e===`skBig`){t.push({ic:g(`_toner`),val:`+${m(s.toner)}`,label:`토너`});t.push({ic:g(`_point`),val:`+${m(s.point)}점`,label:`복사 점수`})}else if(e===`skLook`){const e=n.skills.find(e=>e.id===f)||d[0];t.push({ic:g(e.id),val:`다른 그림 1벌`,label:`${e.name} (능력치 없음)`})}return t};const y=()=>{let t=!J(e),n=`샀어요`;if(e===`skLook`&&D().skLooks[f]){t=false;n=`샀어요`}let r=``;if(e===`skPick`){r=`<p class="pbu-pick-lbl">받을 S 기술을 골라 주세요</p><div class="pbu-pick-grid">${c.map(e=>`<button type="button" class="pbu-pick-item ${e.id===f?`on`:``}" data-pbu-sk="${e.id}"><span>${g(e.id)}</span><b>${p(e.short||e.name)}</b><small>${i.sk.own?.[e.id]?`보유 · 조각 +${a.dupShard||35}`:`새 기술`}</small></button>`).join(``)}</div>`}else if(e===`skLook`){r=`<p class="pbu-pick-lbl">겉모습을 바꿀 기술을 골라 주세요</p><div class="pbu-pick-grid">${d.map(e=>{const t=!!D().skLooks[e.id];return`<button type="button" class="pbu-pick-item ${e.id===f?`on`:``} ${t?`done`:``}" data-pbu-sk="${e.id}"><span>${g(e.id)}</span><b>${p(e.short||e.name)}</b><small>${t?`샀어요`:`다른 그림`}</small></button>`}).join(``)}</div>`}return{tag:a.limit||`기술 상품`,title:a.name,art:()=>h(e===`skPick`||e===`skLook`?f:l[e]),items:_(),extraHtml:r,priceKrw:a.won,canBuy:t,disabledMsg:n}};return Z({title:a.name,state:y,onWire:(e,t)=>{e.querySelectorAll(`[data-pbu-sk]`).forEach(e=>{e.onclick=()=>{f=e.dataset.pbuSk;v(`tap`);t()}})},onConfirm:()=>{const o=y();if(!o.canBuy)return{ok:false,reason:o.disabledMsg};const u=[];let p=`skill:`+e;if(e===`skFirst`){const e=r.give(`corpcard`,1);i.sk.toner[1]=(i.sk.toner[1]||0)+(s.toner||260);j(p);u.push({ic:g(`corpcard`),val:e?.first?`법인카드 배움`:`조각 +${e?.shard||4}개`,label:`A 기술 법인카드`});u.push({ic:g(`_toner`),val:`+${m(s.toner||260)}`,label:`토너`})}else if(e===`skPass`){const e=s.daily?.toner||50,t=s.daily?.point||10;i.sk.toner[1]=(i.sk.toner[1]||0)+e;i.sk.point[1]=(i.sk.point[1]||0)+t;D().skPass={daysLeft:29,lastDay:w()};F(p);u.push({ic:g(`_toner`),val:`+${m(e)}`,label:`1일차 토너 (앞으로 29일 매일)`});u.push({ic:g(`_point`),val:`+${m(t)}점`,label:`1일차 복사 점수`})}else if(e===`skPick`){const e=n.skills.find(e=>e.id===f)||c[0];if(!i.sk.own?.[e.id]){r.give(e.id,1);u.push({ic:g(e.id),val:e.name,label:`S 기술 새로 배움`})}else{const t=a.dupShard||35;i.sk.own[e.id][2]+=t;u.push({ic:g(e.id),val:`조각 +${m(t)}개`,label:e.name})}F(p)}else if(e===`skPack`){const e=s.toner||1300;i.sk.toner[1]=(i.sk.toner[1]||0)+e;F(p);u.push({ic:g(`_toner`),val:`+${m(e)}`,label:`토너`})}else if(e===`skBig`){const e=s.toner||1800,t=s.point||500;i.sk.toner[1]=(i.sk.toner[1]||0)+e;i.sk.point[1]=(i.sk.point[1]||0)+t;F(p);u.push({ic:g(`_toner`),val:`+${m(e)}`,label:`토너`});u.push({ic:g(`_point`),val:`+${m(t)}점`,label:`복사 점수`})}else if(e===`skLook`){const e=n.skills.find(e=>e.id===f)||d[0];i.sk.col||={};i.sk.col[e.id]=1;D().skLooks[e.id]=1;p=`skill:skLook:${e.id}`;u.push({ic:g(e.id),val:`겉모습 해금`,label:e.name})}r.calc?.();O(p);b();t?.();return{ok:true,headline:`기술 상품 수령!`,title:a.name,art:()=>h(e===`skPick`||e===`skLook`?f:l[e]),who:`squirrel`,granted:u,onDone:()=>t?.()}}})}function et(e,t){const n=window.TMD,r=window.TEAMS,i=u();if(!n?.shop?.products||!r||!i?.tm)return null;const a=n.shop.products.find(t=>t.id===e);if(!a)return null;const o=a.code||{};const s=o.pick?n.members.filter(e=>e.grade===o.pick.g):[];let c=-1;const l=e=>{const t=n.pics?.[`team-${[``,``,``,`a`,`s`,`ss`][e.grade]}:${e.n}`];return t?`<img src="${t}" alt="${p(e.name)}">`:r.kicon?r.kicon(`note`,52):`<img src="${L.gem}" alt="">`};const d=()=>r.kicon?r.kicon(`note`,40):L.gem;const f=()=>r.kicon?r.kicon(`rec`,40):L.badge;const h=()=>{const e=[];if(o.pick&&c>=0){const t=n.members[c];e.push({ic:l(t),val:`명함 +${o.pick.n}장`,label:t.name})}if(o.days){e.push({ic:d(),val:`오늘 +${o.note}`,label:`30일간 매일 노트 ${o.note}`});e.push({ic:f(),val:`오늘 +${o.rec}장`,label:WORD2(`30일간 매일 추천서 ${o.rec}장`)});if(o.set)e.push({ic:`time`,val:`+${o.set}칸`,label:`팀 세팅 칸 (영구)`})}else{if(o.note)e.push({ic:d(),val:`+${m(o.note)}`,label:FIXW(`업무 노트`)});if(o.rec)e.push({ic:f(),val:`+${m(o.rec)}장`,label:WORD2(`추천서`)})}return e};const g=window.LEDGER21?.on?LEDGER21.tx(`team:`+e):``;const _=()=>{const t=Y(e);const r=window.LEDGER21?.on?window.LEDGER21:null;const i=!r||r.can(a.won);const u=!!r&&r.state().zero;let f=``;if(s.length){f=`<p class="pbu-pick-lbl">함께할 동료를 골라 주세요 (${n.grades[o.pick.g].name} 등급)</p>
          <div class="pbu-pick-grid">${s.map(e=>`<button type="button" class="pbu-pick-item ${e.n===c?`on`:``}" data-pbu-tm="${e.n}"><span>${l(e)}</span><b>${p(e.name.split(` `).at(-1))}</b><small>명함 +${o.pick.n}장</small></button>`).join(``)}</div>`}return{tag:a.limit||`팀 상점`,title:a.name,art:()=>o.pick&&c>=0?l(n.members[c]):d(),items:h(),extraHtml:f,priceKrw:a.won,canBuy:!t&&i&&(!o.pick||c>=0),disabledMsg:!t&&i&&o.pick&&c<0?`동료를 골라요`:t?`샀어요`:u?`월 한도 0원(잠금)`:`이번 달 모의 한도 초과`}};return Z({ledgerOwn22:true,title:a.name,state:_,onWire:(e,t)=>{window.TEAM23?.dressTeamPack?.(e);e.querySelectorAll(`[data-pbu-tm]`).forEach(e=>{e.onclick=()=>{c=+e.dataset.pbuTm;v(`tap`);t()}})},onConfirm:()=>{if(o.pick&&c<0)return{ok:false,reason:`동료를 골라 주세요`};if(Y(e))return{ok:false,reason:`이미 산 상품이에요`};const u=window.LEDGER21?.on?window.LEDGER21:null;if(u){if(!u.can(a.won))return{ok:false,reason:u.state().zero?`월 한도가 0원으로 잠겨 있어요 (시험판 모의)`:`이번 달 모의 결제 한도를 넘어요`};if(!u.post(a.won,g||u.tx(`team:`+e)))return{ok:false,reason:u.has(g)?`이미 처리된 모의 결제예요`:`이번 달 모의 결제 한도를 넘어요`}}const p=i.tm;p.buy||={};p.buy[e]=(p.buy[e]||0)+1;const h=[];if(o.pick&&c>=0){if(typeof r.give===`function`){r.give(c,o.pick.n)}else{if(c<24){i.codex||={};i.codex.mate||=Array(24).fill(0);const e=!i.codex.mate[c];i.codex.mate[c]+=o.pick.n;p.base[c]=i.codex.mate[c];p.card[c]+=e?o.pick.n-1:o.pick.n}else{const e=!(p.more[c-24]>0);p.more[c-24]+=o.pick.n;p.card[c]+=e?o.pick.n-1:o.pick.n}}const e=n.members[c];h.push({ic:l(e),val:`명함 +${o.pick.n}장`,label:e.name})}if(o.days){p.note+=o.note;p.rec+=o.rec;p.ops=(p.ops||0)+o.days-1;while(p.set.length<3+(o.set||0)){p.set.push([[`공부`,`이벤트`][p.set.length-3]||`새 세팅`,[-1,-1,-1,-1,-1],``])}h.push({ic:d(),val:`+${m(o.note)}`,label:FIXW(`1일차 업무 노트 (30일간)`)});h.push({ic:f(),val:`+${m(o.rec)}장`,label:WORD2(`1일차 추천서 (30일간)`)});if(o.set)h.push({ic:`time`,val:`+${o.set}칸`,label:`팀 세팅 칸`})}else{if(o.note){p.note+=o.note;h.push({ic:d(),val:`+${m(o.note)}`,label:FIXW(`업무 노트`)})}if(o.rec){p.rec+=o.rec;h.push({ic:f(),val:`+${m(o.rec)}장`,label:WORD2(`추천서`)})}}if(e===`team1`)j(`team:team1`);else F(`team:`+e);r.calc?.();O(`team:`+e);b();t?.();return{ok:true,headline:`팀 지원 도착!`,title:a.name,art:()=>o.pick?l(n.members[c]||s[0]):r.kicon?r.kicon(`note`,76):`<img src="${L.gem}" alt="">`,who:`meerkat`,granted:h,onDone:()=>t?.()}}})}function tt(e){if(!e)return null;if(!e.rows)return ae(e);const t=/^(\d+)배속/.exec(e.name||``);if(t&&window.SPEED){const e=SPEED.SET.speeds.find(e=>e.n===+t[1]);if(e)return se(e)}return Z({title:e.name,state:()=>({tag:`시험판 구매`,title:e.name,art:typeof e.art===`function`?e.art():``,items:(e.rows||[]).map(([e,t,n])=>({ic:e,val:n,label:t})),priceKrw:e.priceKrw||0,note:e.note||``}),onConfirm:()=>{O(`ask:`+(e.name||`item`));return{ok:true,headline:`받았어요!`,title:e.name,art:typeof e.art===`function`?e.art():``,granted:(e.rows||[]).map(([e,t,n])=>({ic:e,val:n,label:t}))}}})}function nt(e,t,n){if(!e)return;const r=e.closest(`.k-pg`)||document;W(r);e.querySelectorAll(`[data-buy]`).forEach(e=>{const t=e.dataset.buy;if(!t)return;const n=K(t);if(t===`광고 건너뛰기`){const t=e.querySelector(`.psh-card-tag, .l-tape`);if(t){t.textContent=n?`보유 중`:`평생 1회`;t.classList.remove(`white`);t.classList.add(`mint`)}const r=e.querySelector(`.psh-ad-soon-tx span`);if(r)r.textContent=n?`보상 광고 없이 바로 받아요 (적용 중)`:`하루 ${(d()?.adMax||4)+2}번 · 평생 광고 건너뛰기`;const i=e.querySelector(`.psh-price-btn`);if(i){i.textContent=n?`샀어요`:`9,900원`;i.classList.toggle(`off`,n);i.classList.toggle(`mint`,!n)}else if(e.classList.contains(`psh-ad-soon`)){const t=e.querySelector(`.l-tape`);if(t)t.textContent=n?`샀어요`:`9,900원`}}if(n){e.classList.add(`pbu-owned`);const t=e.querySelector(`.psh-price-btn, .psh-hero-buy, .psh-life-buy`);if(t){t.textContent=`샀어요`;t.classList.remove(`orange`,`mint`,`yellow`);t.classList.add(`off`)}}});if(t===2&&D().lifePass&&!e.querySelector(`.pbu-life-daily`)){const t=e.querySelector(`.psh-life-card`);if(t){const e=H();const n=document.createElement(`div`);n.className=`pbu-life-daily`;n.innerHTML=`<img src="${L.gem}" alt=""><div><b>평생 사원증 이용 중</b><span>매일 다이아 30개 · 자동 뽑기 조건 +3칸</span></div>`+(e>0?`<button type="button" class="l-btn sm mint" data-pbu-life-claim="1">+${e} 받기</button>`:`<em class="pbu-life-got">오늘 받음</em>`);t.parentElement.insertBefore(n,t);const r=n.querySelector(`[data-pbu-life-claim]`);if(r){r.onclick=e=>{e.stopPropagation();const t=te();if(t)y(`평생 사원증 다이아 +${t}개를 받았어요`)}}}}e.querySelectorAll(`[data-won]`).forEach(e=>{const t=+e.dataset.won;const n=t<=3?`low`:`high`;const r=window.PASS?.CFG?.wonPackMonthlyCap||2;if((window.PASS?.state?.wonPacks?.[n]||0)>=r){e.classList.add(`pbu-owned`,`no`);e.innerHTML=`샀어요<small>이번 달 2회 완료</small>`}})}function rt(e){if(!e)return;e.querySelectorAll(`[data-pack]`).forEach(e=>{const t=e.dataset.pack;if(q(t)){e.classList.add(`pbu-owned`);const t=e.querySelector(`span`);if(t)t.textContent=`샀어요`}})}function it(e){if(!e)return;e.querySelectorAll(`[data-buy]`).forEach(e=>{const t=e.dataset.buy;if(J(t)){e.classList.add(`pbu-owned`);const t=e.querySelector(`.k-buy`);if(t){t.textContent=`샀어요`;t.classList.remove(`pu`);t.classList.add(`no`)}}})}if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{U();W()});BUS.on(`day`,()=>{U();G()});BUS.on(`machine`,()=>{V(false)});BUS.on(`ui`,()=>{V(true)})}const at=new MutationObserver(()=>W());if(document.body)at.observe(document.body,{childList:true,subtree:false});else addEventListener(`DOMContentLoaded`,()=>at.observe(document.body,{childList:true,subtree:false}));addEventListener(`resize`,()=>{document.querySelectorAll(`.full.pbu-ask, .full.pbu-win`).forEach(X)});window.PBUY={on:true,BANNER:i,SUB_NOTE:a,buyShopGood:ae,buyPass:oe,buySpeed:se,buySkinPack:n,buySkinDirect:ue,buySuit:r,buySkillPack:de,buyTeamPack:et,ask:tt,openConfirm:Z,openCelebrate:Q,decorateShop:nt,decorateSkinPacks:rt,decorateSkillShop:it,isShopGoodBought:K,isSkinPackBought:q,isSkillPackBought:J,isTeamPackBought:Y,claimLifeDaily:te,lifeDailyLeft:H,claimGrowthSteps:V,settleSkPass:ne,sync:U,getLog:E,getMeta:D}})();
};
// p-street.js
window.__D23.rest[84]=()=>{
;(()=>{"use strict";if(window.STREET)return;const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const r=e=>{try{window.SND?.fx?.(e)}catch{}};const i=e=>String(e||``).replace(/이\(가\)|은\(는\)|을\(를\)|과\(와\)/g,(e,t,n)=>{const r=[...n.slice(0,t)].reverse().find(e=>e>=`가`&&e<=`힣`);const i=r?(r.charCodeAt(0)-44032)%28:0;return e[i?0:2]});const a=[`월`,`화`,`수`,`목`,`금`];const o=(e,t,n)=>{const r=String(e||``).match(t);return r?r[1]:n};function s(e,t,n){const r=t?.shortEff||``;const a=(n?.name||`동료`).trim()||`동료`;if(e===`pocha`){const e=o(r,/\+(\d+)%/,`12`);return{big:`속이 든든해요`,small:`체력 +${e}%`,days:1,when:`월요일까지`,fx:`steam`,icon:`prime/art/p/heart.webp`}}if(e===`stationery`){return{big:`기술 하나 들고 출근`,small:`B등급 기술 1장`,days:2,when:`화요일까지`,fx:`spark`,icon:`prime/art/p/pen-B.webp`}}if(e===`mate`){return{big:i(WORD2(`${a}이(가) 같이 싸워요`)),small:`함께 공격`,days:2,when:`화요일까지`,fx:`heart`,icon:`prime/art/p/mate.webp`}}if(e===`conv`){const e=o(r,/\+(\d+)/,`2`);const t=e===`2`?`두 번`:`${e}번`;return{big:`뽑기 ${t} 더`,small:`지금 바로 받기`,days:1,when:`월요일까지`,fx:`spark`,icon:window.WORDS2?.on?`prime/art/i-key.svg`:`prime/art/p/t-cap.webp`}}if(e===`comic`){const e=o(r,/\+(\d+)/,`1`);return{big:`참기가 빨리 차요`,small:`카드 다시 고르기 +${e}`,days:5,when:`한 주 내내`,fx:`tail`,icon:`prime/art/p/watch-B.webp`}}if(e===`karaoke`){const e=o(r,/공격\s*\+([\d.]+)%/,`1.6`);const t=o(r,/치명타\s*\+([\d.]+)%/,`1.8`);return{big:`더 세게 때려요`,small:`공격 +${e}%, 치명타 +${t}%`,days:5,when:`한 주 내내`,fx:`note`,icon:`prime/art/p/fist.webp`}}if(e===`market`){const e=o(r,/회복\s*\+(\d+)%/,`6`);return{big:`덜 아프고 잘 나아요`,small:`피해 -1.1%, 회복 +${e}%`,days:5,when:`한 주 내내`,fx:`steam`,icon:`prime/art/p/shield-B.webp`}}if(e===`river`){const e=o(r,/회피\s*\+(\d+)%/,`2`);const t=o(r,/반격\s*\+(\d+)%/,`5`);return{big:`잘 피하고 되받아쳐요`,small:`회피 +${e}%, 반격 +${t}%`,days:5,when:`한 주 내내`,fx:`breeze`,icon:`prime/art/p/shield.webp`}}return{big:t?.name||`잠시 들르기`,small:t?.tag||``,days:1,when:`월요일까지`,fx:`spark`,icon:`prime/art/p/heart.webp`}}function c(e){const t=window.COZY_ART?.scenes?.[e];const n=t?.file||`gen/cozy/${e}.webp`;const r=Array.isArray(t?.faceCenter)&&t.faceCenter.length===2?t.faceCenter:[.36,.44];const i=Math.round(Math.max(30,Math.min(70,r[0]*100+14)));const a=e===`karaoke`?5:e===`river`?1:-2;const o=Math.round(Math.max(26,Math.min(58,r[1]*100+a)));const s=Math.round(Math.max(25,Math.min(75,r[0]*100)));const c=Math.round(Math.max(26,Math.min(44,r[1]*80)));return{file:n,ox:`${i}%`,oy:`${o}%`,endOx:`${s}%`,endOy:`${c}%`}}const l={steam:`<svg viewBox="0 0 32 34" aria-hidden="true">
      <path class="s1" d="M10 28 C6 22 14 16 10 8" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linecap="round"/>
      <path class="s2" d="M21 26 C17 20 25 14 21 6" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/>
    </svg>`,heart:`<svg viewBox="0 0 28 30" aria-hidden="true">
      <g class="h1"><path d="M2 13L26 3l-7 23-6-8-5 4 1-6z" fill="#fffaf0" stroke="#24212a" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 16L26 3 13 18l-5 4z" fill="#8bd7e1" stroke="#24212a" stroke-width="1.35" stroke-linejoin="round"/></g>
    </svg>`,spark:`<svg viewBox="0 0 32 32" aria-hidden="true">
      <path class="p1" d="M12 3 L14.4 9.6 L21 12 L14.4 14.4 L12 21 L9.6 14.4 L3 12 L9.6 9.6 Z" fill="#ffe270" stroke="#2b1e1a" stroke-width="1.8" stroke-linejoin="round"/>
      <path class="p2" d="M24 16 L25.6 20.4 L30 22 L25.6 23.6 L24 28 L22.4 23.6 L18 22 L22.4 20.4 Z" fill="#fffaf0" stroke="#2b1e1a" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`,tail:`<svg viewBox="0 0 30 34" aria-hidden="true">
      <g class="t1">
        <path d="M8 26 C16 20 20 13 18 6" fill="none" stroke="#2b1e1a" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M8 26 C16 20 20 13 18 6" fill="none" stroke="#ffe270" stroke-width="2" stroke-linecap="round"/>
        <path d="M15 28 C22 23 25 18 24 12" fill="none" stroke="#2b1e1a" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M15 28 C22 23 25 18 24 12" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    </svg>`,note:`<svg viewBox="0 0 34 38" aria-hidden="true">
      <g class="n1">
        <path d="M12 26 V10 L22 7 V13 L14 15.5 V26" fill="none" stroke="#2b1e1a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="9.5" cy="26.5" rx="4.2" ry="3.2" fill="#ffe270" stroke="#2b1e1a" stroke-width="2"/>
      </g>
      <g class="n2">
        <path d="M26 30 V17 L31 15.5" fill="none" stroke="#2b1e1a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="23.8" cy="30.5" rx="3.4" ry="2.6" fill="#ff9f68" stroke="#2b1e1a" stroke-width="1.8"/>
      </g>
    </svg>`,breeze:`<svg viewBox="0 0 44 26" aria-hidden="true">
      <g class="b1">
        <path d="M4 11 H28 C33 11 35 6 31 4 C28 3 26 5 27 7" fill="none" stroke="#fffaf0" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M10 18 H34 C38 18 40 22 36 23" fill="none" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </svg>`};const u=`<svg class="pst-lantern" viewBox="0 0 16 20" aria-hidden="true">
    <line x1="8" y1="0" x2="8" y2="4" stroke="#2b1e1a" stroke-width="2"/>
    <rect x="3" y="4" width="10" height="12" rx="5" fill="#ffd970" stroke="#2b1e1a" stroke-width="2"/>
    <line x1="5" y1="10" x2="11" y2="10" stroke="#d97a26" stroke-width="1.4"/>
    <line x1="8" y1="16" x2="8" y2="19" stroke="#2b1e1a" stroke-width="2"/>
  </svg>`;function d(){const e=window.innerWidth||document.body.offsetWidth||390;const t=window.innerHeight||document.body.offsetHeight||844;if(e<=332||t<=590)return`pst-sm pst-xs`;if(e<=372||t<=710)return`pst-sm`;return``}function f(i,o,f){if(!i||!i.isConnected)return;const p=window.STOPBY;if(!p)return;const m=p.BY_ID||{};const h=Array.isArray(f?.spots)&&f.spots.length?f.spots:p.pickThree(o).map(e=>e.id);const g=p.pickMate(o||{});const _=d();i.classList.add(`pst-ov`);if(_)_.split(` `).forEach(e=>e&&i.classList.add(e));const v=e(`[data-sb-home]`,i);const y=v?.onclick||(()=>f?.close?.());const b=h.map((e,n)=>{const r=m[e];if(!r)return``;const i=s(e,r,g);const o=c(e);const u=l[i.fx]||``;const d=a.map((e,t)=>`<span class="pst-day${t<i.days?` on`:``}" aria-hidden="true">${e}</span>`).join(``);const f=i.when||(i.days===1?`월요일까지`:i.days===2?`화요일까지`:`한 주 내내`);const p=String(i.small||``).split(/,\s*/).filter(Boolean);const h=p.length>1?p.map((e,n)=>`<span class="pst-part">${t(e)}${n<p.length-1?`,`:``}</span>`).join(``):`<span class="pst-part">${t(i.small)}</span>`;return`
        <button type="button" class="pst-card pst-s-${t(e)} slot-${n}" data-sb="${t(e)}" aria-label="${t(r.name)}, ${t(i.big)}, ${t(i.small)}, ${f}">
          <span class="pst-pic-box">
            <img class="pst-pic" src="${t(o.file)}" alt="${t(r.name)}" style="--pst-ox:${o.ox};--pst-oy:${o.oy}" draggable="false">
            <span class="pst-place">${t(r.name)}</span>
            ${u?`<span class="pst-fx pst-fx-${t(i.fx)}" aria-hidden="true">${u}</span>`:``}
          </span>
          <span class="pst-info">
            <span class="pst-copy">
              <strong class="pst-big">${t(i.big)}</strong>
              <span class="pst-small"><img class="pst-small-ic" src="${t(i.icon)}" alt="" draggable="false"><span class="pst-small-tx">${h}</span></span>
            </span>
            <span class="pst-when-wrap">
              <span class="pst-when">${t(f)}</span>
              <span class="pst-days" role="img" aria-label="${f}">${d}</span>
            </span>
          </span>
        </button>
      `}).join(``);const x=p.fridayNote22?.(o)||``;i.innerHTML=`
      <header class="pst-head"${x?` style="flex-wrap:wrap"`:``}>
        ${u}
        <h2 class="pst-title">고생했어요. 어디 들렀다 갈까요?</h2>
        ${u}
        ${x?`<p class="pst-fri22" style="flex:0 0 100%;margin:0;font:700 13px/1.35 LB,sans-serif;color:#ffe9b8;word-break:keep-all;text-wrap:balance">${t(x)}</p>`:``}
      </header>
      <div class="pst-list" role="group" aria-label="퇴근길 들를 곳">
        ${b}
      </div>
      <footer class="pst-foot">
        <button type="button" class="pst-home" data-sb-home="1">바로 집으로</button>
      </footer>
    `;i._pstMate=g;let S=false;const C=performance.now();const w=(a,s)=>{if(S||!i.isConnected)return;if(!m[a])return;S=true;r(`sel`);const l=c(a);const u=n()||!!o?.fast;i.classList.add(`pst-picking`);i.querySelectorAll(`.pst-card`).forEach(e=>{e.classList.toggle(`pst-chosen`,e.dataset.sb===a);e.classList.toggle(`pst-dim`,e.dataset.sb!==a)});if(u||!s){f?.pick?.(a);return}const d=e(`.pst-pic-box`,s)||s;const p=i.getBoundingClientRect();const h=d.getBoundingClientRect();const g=document.createElement(`div`);g.className=`pst-morph`;g.style.left=`${(h.left-p.left).toFixed(1)}px`;g.style.top=`${(h.top-p.top).toFixed(1)}px`;g.style.width=`${h.width.toFixed(1)}px`;g.style.height=`${h.height.toFixed(1)}px`;g.innerHTML=`<img src="${t(l.file)}" alt="" style="--pst-ox:${l.ox};--pst-oy:${l.oy};--pst-end-ox:${l.endOx};--pst-end-oy:${l.endOy}">`;i.append(g);requestAnimationFrame(()=>{requestAnimationFrame(()=>{g.classList.add(`go`)})});setTimeout(()=>{if(!i.isConnected)return;f?.pick?.(a);requestAnimationFrame(()=>g.remove())},240)};i.querySelectorAll(`.pst-card[data-sb]`).forEach(e=>{e.onclick=t=>{t.stopPropagation();if(t.isTrusted&&performance.now()-C<180)return;w(e.dataset.sb,e)}});const T=e(`[data-sb-home]`,i);if(T){T.onclick=e=>{e.stopPropagation();if(e.isTrusted&&performance.now()-C<180)return;if(S)return;S=true;y(e)}}if(f&&typeof f.pick===`function`){const t=f.pick;f.pick=n=>{if(S)return t(n);const r=e(`.pst-card[data-sb="${CSS.escape(n)}"]`,i);S=true;if(r){i.classList.add(`pst-picking`);r.classList.add(`pst-chosen`)}return t(n)}}}function p(n,r,i){if(!n||!n.isConnected||!r)return;const a=e(`.psb-cut`,n);if(!a||e(`.pst-bag-strip`,a))return;const o=s(r.id,r,i||n._pstMate);const c=document.createElement(`div`);c.className=`pcr-handover pst-bag-strip pst-s-${t(r.id)}`;c.setAttribute(`data-pst-bag`,r.id);c.innerHTML=`
      <span class="pst-bag-anim" aria-hidden="true">
        <span class="pst-bag-drop"><img src="${t(o.icon)}" alt=""></span>
        <span class="pst-bag-box pcr-ho-item"><img src="prime/art/p/bag-B.webp" alt=""></span>
      </span>
      <span class="pst-bag-tx">
        <b>월요일에 같이 출근해요</b>
        <small>${t(r.name)} · ${t(o.small)}</small>
      </span>
    `;const l=e(`.pcr-handover`,a)||e(`.cozy-gain`,a)||e(`.psb-cut-pill`,a);if(l)l.replaceWith(c);else(e(`.cozy-bottom`,a)||a).append(c)}function m(){const t=window.STOPBY;if(t&&!t._pstHooked){t._pstHooked=1;const n=t.play;t.play=(t={})=>{const r=n(t);const i=e(`.full.pr.psb-ov`);if(i)f(i,t,r);return r}}const n=window.COZY;if(n&&typeof n.showStopbyCut===`function`&&!n._pstHooked){n._pstHooked=1;const e=n.showStopbyCut;n.showStopbyCut=t=>{const n=e(t);if(n&&t?.el&&t?.spot){p(t.el,t.spot,t.mate)}return n}}}m();if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{m();setTimeout(m,200)})}if(document.readyState===`loading`){document.addEventListener(`DOMContentLoaded`,m)}window.STREET={spotCopy:s,sceneCrop:c,dressStreet:f,dressBagStrip:p,install:m}})();
};
// p-report-titles.js
window.__D23.rest[85]=()=>{
window.REPORT_TITLES=[{"id":`razor_home`,"name":`턱걸이 퇴근`,"sub":`체력 5% 아래로 끝까지 버텨 문을 열었다`,"kind":`win`,"pri":98,"animal":`turtle`,"pose":`cheer`,"when":{"win":1,"hpPctMax":5}},{"id":`meeting_breaker`,"name":`회의 파괴자`,"sub":`큰 말 다섯 번을 정면으로 끊어 버렸다`,"kind":`any`,"pri":96,"animal":`hedgehog`,"pose":`cheer`,"when":{"sayCutsMin":5}},{"id":`cut_master`,"name":`안건 차단기`,"sub":`말 끊기 세 번으로 회의 시간을 반 토막 냈다`,"kind":`any`,"pri":90,"animal":`hedgehog`,"pose":`cheer`,"when":{"sayCutsMin":3}},{"id":`fast_clockout`,"name":`눈치 없는 칼퇴 전문가`,"sub":`5시 59분이 오기 전에 가방 지퍼를 닫았다`,"kind":`win`,"pri":94,"animal":`squirrel`,"pose":`cheer`,"when":{"win":1,"bossTurnsMax":7}},{"id":`speed_home`,"name":`6시 정각 인간`,"sub":`금요일 보스를 아홉 턴 안에 집에 보냈다`,"kind":`win`,"pri":86,"animal":`squirrel`,"pose":`cheer`,"when":{"win":1,"bossTurnsMax":9}},{"id":`sent_twelve`,"name":`집에 보낸 사람 열둘`,"sub":`이번 주에만 열두 명을 칼퇴시켜 드렸다`,"kind":`any`,"pri":91,"animal":`owl`,"pose":`cheer`,"when":{"killsMin":12}},{"id":`sent_nine`,"name":`퇴근 도우미`,"sub":`아홉 분께 오늘 수고하셨습니다 인사를 건넸다`,"kind":`any`,"pri":76,"animal":`owl`,"pose":`idle`,"when":{"killsMin":9}},{"id":`full_hp_win`,"name":`땀 한 방울 안 흘림`,"sub":`체력 90% 남고 퇴근해 헬스장까지 갔다`,"kind":`win`,"pri":92,"animal":`meerkat`,"pose":`cheer`,"when":{"win":1,"hpPctMin":90}},{"id":`healthy_home`,"name":`멀쩡한 퇴근길`,"sub":`금요일 저녁에도 산책할 힘이 남아 있다`,"kind":`win`,"pri":74,"animal":`turtle`,"pose":`idle`,"when":{"win":1,"hpPctMin":70}},{"id":`skin_teeth`,"name":`실낱같은 칼퇴`,"sub":`체력 15% 아래에서 기어이 6시를 맞았다`,"kind":`win`,"pri":88,"animal":`snail`,"pose":`cheer`,"when":{"win":1,"hpPctMax":15}},{"id":`revive_win`,"name":`알람 다섯 개 생존자`,"sub":`한 번 쓰러졌다가 벌떡 일어나 퇴근했다`,"kind":`win`,"pri":93,"animal":`squirrel`,"pose":`cheer`,"when":{"win":1,"reviveMin":1}},{"id":`revive_fight`,"name":`오뚝이 직장인`,"sub":`바닥을 찍고도 다시 의자에 앉았다`,"kind":`any`,"pri":80,"animal":`mole`,"pose":`cheer`,"when":{"reviveMin":1}},{"id":`pinpoint_king`,"name":`정곡 저격수`,"sub":`뼈 때리는 한마디를 네 번 정확히 꽂았다`,"kind":`any`,"pri":91,"animal":`meerkat`,"pose":`cheer`,"when":{"sayPinpointsMin":4}},{"id":`pinpoint_two`,"name":`촌철살인 사원`,"sub":`말대꾸가 나올 때마다 정곡만 찔렀다`,"kind":`any`,"pri":81,"animal":`meerkat`,"pose":`idle`,"when":{"sayPinpointsMin":2}},{"id":`say_burst6`,"name":`속마음 대방출`,"sub":`참았던 말을 여섯 번이나 시원하게 터뜨렸다`,"kind":`any`,"pri":89,"animal":`ant`,"pose":`cheer`,"when":{"sayFiresMin":6}},{"id":`say_burst3`,"name":`할 말은 하는 편`,"sub":`이번 주엔 속마음을 세 번 밖으로 꺼냈다`,"kind":`any`,"pri":72,"animal":`ant`,"pose":`idle`,"when":{"sayFiresMin":3}},{"id":`cut_hero`,"name":`큰 건 차단 전문가`,"sub":`보스의 큰 말을 끊어 큰 피해를 막아 냈다`,"kind":`any`,"pri":84,"animal":`hedgehog`,"pose":`cheer`,"when":{"sayCutsMin":1,"cutDmgMin":1}},{"id":`coffee_powered`,"name":`커피로 움직임`,"sub":`이번 주 회복이 혈액형 아메리카노 수준이다`,"kind":`any`,"pri":87,"animal":`owl`,"pose":`eat`,"when":{"healRatioMin":1.2}},{"id":`coffee_lover`,"name":`카페인 충전 완료`,"sub":`틈날 때마다 마신 커피가 체력을 살렸다`,"kind":`any`,"pri":75,"animal":`owl`,"pose":`eat`,"when":{"healNMin":6}},{"id":`coffee_tag`,"name":`탕비실 바리스타`,"sub":`커피 사건마다 빠지지 않고 한 잔씩 챙겼다`,"kind":`any`,"pri":78,"animal":`squirrel`,"pose":`eat`,"when":{"tag":{"커피":2}}},{"id":`shield_wall`,"name":`철벽 보고서`,"sub":`두꺼운 보호막으로 상사 공격을 다 튕겨 냈다`,"kind":`any`,"pri":85,"animal":`turtle`,"pose":`idle`,"when":{"shBlockRatioMin":.6}},{"id":`counter_pro`,"name":`되받아치기 장인`,"sub":`맞을 때마다 여덟 번 넘게 도장으로 돌려줬다`,"kind":`any`,"pri":86,"animal":`hedgehog`,"pose":`cheer`,"when":{"counterMin":8}},{"id":`counter_mid`,"name":`눈에는 눈, 도장엔 도장`,"sub":`가만히 맞지 않고 네 번 이상 되받아쳤다`,"kind":`any`,"pri":73,"animal":`hedgehog`,"pose":`idle`,"when":{"counterMin":4}},{"id":`combo_three`,"name":`짝 맞추기 달인`,"sub":`짝 기술 셋 맞추고 6시 전에 껐다`,"kind":`any`,"pri":93,"animal":`mole`,"pose":`cheer`,"when":{"combosMin":3}},{"id":`combo_two`,"name":`찰떡 호흡`,"sub":`짝 기술 둘이 서로 손발을 맞췄다`,"kind":`any`,"pri":82,"animal":`mole`,"pose":`cheer`,"when":{"combosMin":2}},{"id":`combo_one`,"name":`첫 짝 완성`,"sub":`손발 맞는 기술 둘이 만나 일이 술술 풀렸다`,"kind":`any`,"pri":68,"animal":`mole`,"pose":`idle`,"when":{"combosMin":1}},{"id":`mate_army`,"name":`우리 팀이 든든해`,"sub":`동료들이 열다섯 번 넘게 발 벗고 나섰다`,"kind":`any`,"pri":88,"animal":`ant`,"pose":`cheer`,"when":{"mateNMin":15}},{"id":`mate_help`,"name":`인복이 터진 주`,"sub":`동료 도움 여섯 번 덕분에 어깨가 가벼웠다`,"kind":`any`,"pri":77,"animal":`ant`,"pose":`idle`,"when":{"mateNMin":6}},{"id":`multi_storm`,"name":`손이 안 보이는 타자`,"sub":`한 턴에 열두 번 넘게 쏟아낸 폭풍 연타`,"kind":`any`,"pri":85,"animal":`squirrel`,"pose":`cheer`,"when":{"hitsMin":12}},{"id":`one_punch`,"name":`묵직한 한 방`,"sub":`전체 업무의 15%를 단 한 방에 해치웠다`,"kind":`any`,"pri":83,"animal":`mole`,"pose":`cheer`,"when":{"maxShareMin":.15}},{"id":`skill_collector`,"name":`만능 멀티플레이어`,"sub":`기술 열두 개를 책상에 줄 세워 놓았다`,"kind":`any`,"pri":81,"animal":`owl`,"pose":`idle`,"when":{"skillsMin":12}},{"id":`big_output`,"name":`업무 처리 기계`,"sub":`한 주 치 결산 서류를 점심 전에 다 털어 냈다`,"kind":`win`,"pri":70,"animal":`ant`,"pose":`cheer`,"when":{"win":1,"dmgMin":5e4}},{"id":`long_battle`,"name":`끈기의 마라토너`,"sub":`서른 턴 넘는 장기전을 끝까지 버텼다`,"kind":`win`,"pri":79,"animal":`snail`,"pose":`cheer`,"when":{"win":1,"turnsMin":30}},{"id":`early_home_tag`,"name":`가방 지퍼 대기조`,"sub":`기회만 오면 칼퇴 준비부터 챙겼다`,"kind":`win`,"pri":77,"animal":`turtle`,"pose":`cheer`,"when":{"win":1,"tag":{"칼퇴":2}}},{"id":`meeting_survivor`,"name":`회의실 생존자`,"sub":`회의실 의자에 내 자리 모양이 찍혔다`,"kind":`any`,"pri":75,"animal":`owl`,"pose":`idle`,"when":{"tag":{"회의":2}}},{"id":`snack_hunter`,"name":`탕비실 단골손님`,"sub":`간식 냄새를 귀신같이 맡고 두 번 챙겼다`,"kind":`any`,"pri":76,"animal":`squirrel`,"pose":`eat`,"when":{"tag":{"간식":2}}},{"id":`nap_master`,"name":`꿀잠 전략가`,"sub":`잠깐 눈 붙인 덕분에 오후를 이겨 냈다`,"kind":`any`,"pri":76,"animal":`snail`,"pose":`sleep`,"when":{"tag":{"낮잠":2}}},{"id":`dinner_pro`,"name":`회식 끝판왕`,"sub":`고기 굽기부터 2차 탈출까지 깔끔했다`,"kind":`any`,"pri":76,"animal":`meerkat`,"pose":`eat`,"when":{"tag":{"회식":2}}},{"id":`dodge_ninja`,"name":`눈치 백단 탈주범`,"sub":`귀찮은 일을 두 번이나 깔끔히 비켜 갔다`,"kind":`any`,"pri":76,"animal":`squirrel`,"pose":`idle`,"when":{"tag":{"도망":2}}},{"id":`mail_cleaner`,"name":`받은편지함 청소부`,"sub":`안 읽음 99+를 0으로 만든 날`,"kind":`any`,"pri":74,"animal":`owl`,"pose":`idle`,"when":{"tag":{"메일":2}}},{"id":`deal_shark`,"name":`협상의 달인`,"sub":`까다로운 조건을 웃으며 내 쪽으로 돌려 놨다`,"kind":`any`,"pri":74,"animal":`meerkat`,"pose":`cheer`,"when":{"tag":{"거래":2}}},{"id":`say_no_pro`,"name":`단호한 거절러`,"sub":`웃으면서 안 됩니다 한 마디로 일감을 절반 줄였다`,"kind":`any`,"pri":75,"animal":`hedgehog`,"pose":`idle`,"when":{"tag":{"거절":2}}},{"id":`praise_magnet`,"name":`칭찬 수집가`,"sub":`커피 한 잔 건넨 덕에 복도 인사가 부쩍 늘었다`,"kind":`any`,"pri":74,"animal":`turtle`,"pose":`cheer`,"when":{"tag":{"칭찬":2}}},{"id":`workout_worker`,"name":`계단 오르기 전도사`,"sub":`엘리베이터 기다릴 시간에 계단으로 먼저 올라갔다`,"kind":`any`,"pri":74,"animal":`ant`,"pose":`cheer`,"when":{"tag":{"운동":2}}},{"id":`rookie_first`,"name":`첫 주 완주 신입`,"sub":`첫 주 만에 탕비실 위치부터 다 외웠다`,"kind":`win`,"pri":95,"animal":`turtle`,"pose":`cheer`,"when":{"win":1,"first":1}},{"id":`rookie_win`,"name":`패기 넘치는 수습`,"sub":`수습 사원증 걸고도 6시 종소리를 지켜 냈다`,"kind":`win`,"pri":64,"animal":`turtle`,"pose":`cheer`,"when":{"win":1,"rankMax":0}},{"id":`exec_win`,"name":`임원의 품격`,"sub":`임원실 불부터 6시에 끄고 먼저 나섰다`,"kind":`win`,"pri":67,"animal":`owl`,"pose":`cheer`,"when":{"win":1,"rankMin":5}},{"id":`practice_win`,"name":`야무진 몸풀기`,"sub":`연습 출근인데 6시 종에 진짜 일어섰다`,"kind":`win`,"pri":84,"animal":`squirrel`,"pose":`idle`,"when":{"win":1,"practice":1}},{"id":`chair_glued`,"name":`의자가 놓아주지 않음`,"sub":`의자 바퀴가 6시 앞에서 꼼짝도 안 했다`,"kind":`lose`,"pri":95,"animal":`snail`,"pose":`cry`,"when":{"win":0,"why":`time`}},{"id":`close_overtime`,"name":`문고리 앞에서 야근`,"sub":`보스 체력을 코앞까지 깎아 놓고 아쉽게 멈췄다`,"kind":`lose`,"pri":93,"animal":`turtle`,"pose":`cry`,"when":{"win":0,"leftMax":.25}},{"id":`friday_overtime`,"name":`금요일 5시 59분`,"sub":`퇴근 문턱에서 보스의 마지막 부탁에 잡혔다`,"kind":`lose`,"pri":86,"animal":`hedgehog`,"pose":`cry`,"when":{"win":0,"dayMin":4}},{"id":`monday_ko`,"name":`월요병 직격탄`,"sub":`월요일 9시에 벌써 금요일을 찾았다`,"kind":`lose`,"pri":88,"animal":`snail`,"pose":`sleep`,"when":{"win":0,"dayMax":0}},{"id":`tuesday_ko`,"name":`화요일의 벽`,"sub":`아직 사흘 남았다는 사실에 먼저 지쳤다`,"kind":`lose`,"pri":82,"animal":`mole`,"pose":`cry`,"when":{"win":0,"dayExact":1}},{"id":`wednesday_ko`,"name":`수요일 고비 정차`,"sub":`주중 고비 앞에서 잠시 컵라면을 뜯었다`,"kind":`lose`,"pri":82,"animal":`owl`,"pose":`eat`,"when":{"win":0,"dayExact":2}},{"id":`thursday_ko`,"name":`목요일 방전`,"sub":`금요일만 코앞에 두고 배터리가 1%가 됐다`,"kind":`lose`,"pri":82,"animal":`meerkat`,"pose":`sleep`,"when":{"win":0,"dayExact":3}},{"id":`lose_say_fighter`,"name":`할 말은 다 하고 야근`,"sub":`속마음은 시원하게 질렀으니 후회는 없다`,"kind":`lose`,"pri":85,"animal":`ant`,"pose":`cry`,"when":{"win":0,"sayFiresMin":3}},{"id":`lose_coffee`,"name":`커피 한 잔 더 필요`,"sub":`아아 한 잔 더 마시고 다음 주 월요일을 기약했다`,"kind":`lose`,"pri":78,"animal":`owl`,"pose":`eat`,"when":{"win":0,"healNMin":3}},{"id":`lose_practice`,"name":`좋은 예행연습`,"sub":`연습 출근으로 상대 패를 미리 다 훔쳐봤다`,"kind":`lose`,"pri":83,"animal":`squirrel`,"pose":`idle`,"when":{"win":0,"practice":1}},{"id":`steady_worker`,"name":`무사 퇴근 직장인`,"sub":`큰 소리 안 내고 6시 정각에 의자를 밀어 넣었다`,"kind":`win`,"pri":10,"animal":`turtle`,"pose":`cheer`,"when":{"win":1}},{"id":`tomorrow_better`,"name":`내일은 꼭 칼퇴`,"sub":`오늘 본 패는 다 외웠다. 다음 주엔 먼저 나간다`,"kind":`lose`,"pri":10,"animal":`snail`,"pose":`cry`,"when":{"win":0}}];
};
// p-report.js
window.__D23.rest[86]=()=>{
;(e=>{"use strict";if(e.VERDICT18)return;const t=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const n=[[`retry`,`재도전`,`coral`,`#9d403a`],[`close`,`극적 승리`,`mint`,`#855332`],[`meet`,`목표 달성`,`mint`,`#126958`],[`above`,`우수`,`orange`,`#265998`],[`best`,`최우수`,`orange`,`#af381c`]];const r=[20,50,80],i=6;const a=`남은 체력 ${r.join(`·`)}%마다 한 단계 상승 · 보스 ${i}턴 이내 한 단계 추가`;const o=e=>Number.isFinite(+e)?Math.max(0,Math.round(+e)):0;function s(e){const t=e.hpPct??(o(e.maxHp)?o(e.hp)/o(e.maxHp)*100:0);return Math.min(100,Math.max(e.win&&o(e.hp)>0?1:0,o(t)))}function c(e={}){const t=s(e),c=o(e.bossTurns);const l=e.win?1+r.filter(e=>t>=e).length:0;const u=l>0&&l<4&&c>0&&c<=i?1:0;const d=l+u,[f,p,m,h]=n[d];const g=!e.win?e.why===`time`?`시간 초과 · 체력 ${t}% 남음`:`이번 도전 종료 · 체력 ${t}% 남음`:u?`체력 ${t}% · 보스 ${c}턴으로 한 단계 상승`:`남은 체력 ${t}%`;return{code:f,label:p,cls:m,color:h,reason:g,sub:g,rule:a,level:d,base:l,bonus:u,hpPct:t}}function l(e){if(!e?.name||!(o(e.dmg)||o(e.cnt)))return null;const t={...e,cnt:o(e.cnt),dmg:o(e.dmg),pct:Math.min(100,o(e.pct))};if(Array.isArray(e.need))t.need=e.need.slice();return t}function u(){try{const t=e.LOCKER?.doll?.()||typeof doll===`function`&&doll();if(!t?.body||!t.head)return null;const n={};for(const e of[`body`,`head`,`wp`,`back`,`weaponScale`]){const r=t[e];if(typeof r===`string`||Number.isFinite(r))n[e]=r}return n}catch{return null}}function d(e,n){if(!e?.m||e.summary?.verdict18)return e;const r=e.m,i=c(r),a=o(r.trial),s=o(r.rank);const d=a?t[a]||``:``;const f={verdict18:true,win:!!r.win,week:o(r.week),day:o(r.day),rank:s,rankName:t[s]||``,trial:a,trialName:d,practice:!!r.practice,first:!!r.first,retry:o(n?.lose)>0||Number.isInteger(n?.prevPaidDay)&&n.prevPaidDay>=0,hp:o(r.hp),maxHp:o(r.maxHp),hpPct:i.hpPct,heal:o(r.heal),revive:o(r.revive),bossName:r.bossName||``,bossTurns:o(r.bossTurns),turns:o(r.turns),power:o(n?.power),recommended:o(n?.rec),dmg:o(r.dmg),kills:o(r.kills),sayCuts:o(r.sayCuts),sayFires:o(r.sayFires),skillsN:o(r.skillsN),combosN:o(r.combosN),pin:typeof r.pin17===`string`?r.pin17.trim():``,skill:l(r.mvpSkill),combo:l(r.mvpCombo),title:e.title?.name||``,line:r.line||``,hero:u()};return{...e,m:{...r,hpPct:i.hpPct},grade:i,summary:f}}e.VERDICT18=Object.freeze({grade:c,view:d,rule:a})})(window);(()=>{"use strict";if(window.REPORT)return;const l=(e,t=document)=>t.querySelector(e);const y=(e,t=document)=>[...t.querySelectorAll(e)];const j=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const rt=()=>window.SAVE?.now?Number(SAVE.now()):Date.now();const i=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const a=e=>{try{window.SND?.fx?.(e)}catch{}};const o=()=>typeof S!==`undefined`?S:window.S||null;const s=e=>{const t=Math.max(0,Math.round(Number(e)||0));if(t>=1e8)return`${(t/1e8).toFixed(t>=1e9?1:2).replace(/\.?0+$/,``)}억`;if(t>=1e4)return`${(t/1e4).toFixed(t>=1e5?1:1).replace(/\.0$/,``)}만`;return t.toLocaleString(`ko-KR`)};const c=e=>Math.max(0,Math.round(Number(e)||0)).toLocaleString(`ko-KR`);const e=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const u=[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`];const d=[`C`,`B`,`A`,`S`,`전설`];const f=`prime/art/`;const p={연타:`${f}p/k-staple.webp`,때리기:`${f}p/k-fist.webp`,걸기:`${f}p/k-coffee.webp`,반격:`${f}p/stamp-obj.webp`,회복:`${f}p/heart.webp`,보호막:`${f}p/shield.webp`,동료:`${f}p/mate.webp`,배수:`${f}p/k-pen.webp`,되살아나기:`${f}p/k-bell.webp`};const m=[{key:`dmg`,label:`업무 처리량`,cls:`c0`,icon:`${f}p/fist.webp`,fmt:e=>s(e.dmg),sub:e=>e.turns?`${e.turns}턴 총 피해`:`총 피해`},{key:`sayFires`,label:`속마음 폭발`,cls:`c3`,icon:`${f}p/bubble.webp`,fmt:e=>`${e.sayFires}번`,sub:e=>e.sayPinpoints>0?`정곡 ${e.sayPinpoints}번`:`참았던 한마디`},{key:`sayCuts`,label:`막은 회의`,cls:`c1`,icon:`${f}p/shield.webp`,fmt:e=>`${e.sayCuts}번`,sub:e=>e.cutDmg>0?`피해 ${s(e.cutDmg)} 막음`:e.shBlock>0?`보호막 ${s(e.shBlock)}`:`막은 피해 0`},{key:`heal`,label:`커피 소비량`,cls:`c2`,icon:`${f}p/k-coffee.webp`,fmt:e=>s(e.heal),sub:e=>e.healN>0?`회복 ${e.healN}번`:`체력 회복 합`},{key:`mateN`,label:`동료 도움`,cls:`c4`,icon:`${f}p/mate.webp`,fmt:e=>`${e.mateN}번`,sub:e=>e.mateDmg>0?`도움 ${s(e.mateDmg)}`:`함께 싸운 횟수`},{key:`maxHit`,label:`가장 센 한 방`,cls:`c0`,icon:`${f}p/fist.webp`,fmt:e=>s(e.maxHit),sub:()=>`한 번에`},{key:`kills`,label:`집에 보낸 사람`,cls:`c5`,icon:`${f}p/cal.webp`,fmt:e=>`${e.kills}명`,sub:e=>e.win?`금요일까지 완주`:`${u[e.day]||`월요일`}까지`}];function h(){const e=o();if(!e)return{best:{},titles:{},history:[],lastKey:``};if(!e.report||typeof e.report!==`object`){e.report={best:{},titles:{},history:[],lastKey:``}}const t=e.report;if(!t.best||typeof t.best!==`object`)t.best={};if(!t.titles||typeof t.titles!==`object`)t.titles={};if(!Array.isArray(t.history))t.history=[];return t}function g(){return Array.isArray(window.REPORT_TITLES)&&window.REPORT_TITLES.length?window.REPORT_TITLES:[{id:`steady_worker`,name:`무사 퇴근 직장인`,sub:`흔들리지 않고 이번 주도 제 몫을 다했다`,kind:`win`,pri:10,animal:`turtle`,pose:`cheer`,when:{win:1}},{id:`tomorrow_better`,name:`내일은 꼭 칼퇴`,sub:`오늘 쌓은 경험치가 다음 주 첫 턴을 바꾼다`,kind:`lose`,pri:10,animal:`snail`,pose:`cry`,when:{win:0}}]}const _=(()=>{const e=new WeakMap,t=new WeakMap;const n=e=>Number.isSafeInteger(e)&&e>=0;const r=e=>e.reduce((e,t)=>e+t.dmg,0);const i=e=>e.sort((e,t)=>t.dmg-e.dmg);const a=[[`heal`,e=>`회복 `+g(e)],[`shield`,e=>`보호막 `+g(e)],[`gap`,e=>`빈틈 `+g(e)+`회`],[`ep`,e=>`의욕 +`+g(e)]];const o=[`dmg`,...a.map(([e])=>e)];const c=(e,t,r)=>{const i=e.get(t)||Object.fromEntries(o.map(e=>[e,0]));for(const e of o)if(n(r[e]))i[e]+=r[e];e.set(t,i)};const l=e=>a.some(([t])=>e[t]>0);const u=t=>[...e.get(t)?.values()||[]].some(e=>[...e.values()].some(l));function d(t){if(t.tab!==2||!t.team)return;const r=t.cur.fightNo;if(!n(r)||r<1||r>100||r!==t.fn)return;let i=e.get(t);if(!i){i=new Map;e.set(t,i)}const a=new Map;i.set(r,a);const o=e=>n(e)&&t.tmk?.mem?.some?.(t=>t?.n===e);for(const e of t.cur.log){if(e?.by===`A`&&o(e.tm)){const t={};if(e.type===`heal`){t.heal=e.heal;t.shield=e.sh}else if(e.type===`shield`)t.shield=e.sh;else{t.gap=e.tmGap;t.ep=e.tmEp}if(l(t))c(a,e.tm,t)}if(e?.skill!==`team`||e.type!==`skill`||e.by!==`A`)continue;if(!n(e.dmg)){i.delete(r);return}if(!e.dmg)continue;let s=``;if(e.meet)s=`meet`;else if(o(e.tm))s=e.tm;else if(e.tm==null&&!t.tmk)s=`base`;else{i.delete(r);return}c(a,s,{dmg:e.dmg})}}function f(t,n){const a=e.get(t);if(!a||t.retry19||!t.fn||a.size!==t.fn)return null;const o=new Map;for(let e=1;e<=t.fn;e++){if(!a.has(e))return null;for(const[t,n]of a.get(e))c(o,t,n)}const s=[];for(const[e,t]of o){const n=e===`meet`?`팀 회의`:e===`base`?`기본 지원`:window.TEAMGROWDATA?.members?.[e]?.name||window.TMD?.members?.[e]?.name;if(!n)return null;s.push({name:n,...t})}return s.length&&r(s)===n?i(s):null}function p(e,t,a,o){const s=t?.by;if(!s||typeof s!==`object`||Array.isArray(s))return null;const c=s.team??0,l=[];if(!n(c))return null;for(const[e,t]of Object.entries(s)){const r=a[e];if(e===`team`||r?.kind!==`동료`)continue;if(!n(t)||!r.name)return null;if(t)l.push({name:r.name,dmg:t})}if(c+r(l)!==o)return null;return{team:c,people:c||u(e)?f(e,c):[],skills:i(l)}}function m(e,r,i){const a=e.m;if(i?.tab!==2||!(a.mateDmg>0||u(i)))return e;const o=r?.report?.sum||i.sum;let s=null;if(n(a.mateDmg)&&n(a.dmg)&&a.dmg>=a.mateDmg&&o?.dmg===a.dmg&&o.mateDmg===a.mateDmg){s=p(i,o,window.WEEK?.book?.()||{},a.mateDmg)}t.set(e,{total:a.dmg,amount:a.mateDmg,detail:s});return e}const h=(e,t)=>!(e>0)?`0%`:e/t<.001?`&lt;0.1%`:(100*e/t).toFixed(1).replace(/\.0$/,``)+`%`;const g=e=>e.toLocaleString(`ko-KR`);function _(e){const n=t.get(e);if(!n)return null;const{amount:r,total:i,detail:o}=n;const c=`동료 피해 `+(o?h(r,i):j(s(r)));const u=`<div class="cr20-head"><strong>동료 피해 합계</strong><b>`+g(r)+`</b></div>`;const d=e=>({badge:c,html:`<section class="cr20" aria-label="동료 피해 내역">`+u+e+`</section>`});if(!o)return d(`<p>피해 출처를 확인할 수 없어 합계만 표시해요.</p>`);const{team:f,people:p,skills:m}=o;const _=e=>a.filter(([t])=>e[t]>0).map(([t,n])=>`<span class="`+t+`">`+n(e[t])+`</span>`).join(``);const v=e=>{const t=_(e);return t&&`<div class="cr20-sub">`+t+`</div>`};const y=e=>`<div class="cr20-row"><span>`+j(e.name)+`</span>`+(e.dmg||!l(e)?`<b>`+g(e.dmg)+`</b>`:``)+v(e)+`</div>`;const b=(e,t,n,r)=>`<div class="cr20-group `+e+`"><div class="cr20-label"><strong>`+t+` <em>`+h(n,i)+`</em></strong><b>`+g(n)+`</b></div>`+(r?r.map(y).join(``):`<p>전투 기록이 일부 없어 개인별 피해는 표시할 수 없어요.</p>`)+`</div>`;const x=`<div class="cr20-rail" aria-hidden="true"><i style="width:`+(i?f/i*100:0)+`%"></i><i style="width:`+(i?(r-f)/i*100:0)+`%"></i></div>`;return d(x+b(`cr20-team`,`우리 팀`,f,p)+b(`cr20-card`,`동료 카드`,r-f,m)+(p?`<p>피해 비율 기준이며, 팀원별 회복·보호막·지원 기록을 함께 표시해요.</p>`:`<p>전체 피해에서 차지한 비율이에요.</p>`))}return{remember:d,bind:m,render:_}})();const v=new WeakMap;function t(e){if(e?.wait||e?.cur?.kind!==`fight`||!Array.isArray(e.cur.log))return;const t=e.cur.log;_.remember(e);for(let n=t.length-1;n>=0;--n){const r=t[n];if(r?.type!==`say`||!r.pinpoint||r.cut||!r.say3Manual||r.say3Kind!==`정곡`)continue;if(!r.direct17)continue;const i=typeof r.sayText===`string`?r.sayText.trim():``;if(i&&i!==`-`){v.set(e,i);return}}}function b(e,t){const n=e?.report||null;const r=n?.sum||t?.sum||{};const i=window.WEEK?.book?WEEK.book():{};const a=n?!!n.win:!!(e?.win??t?.win);const s=n?n.day:e?.day??t?.day??0;const c=n?n.week:e?.week??t?.week??1;const l=n?n.rank:t?.rank??o()?.r??0;const u=Math.max(1,n?.maxHp||(t&&window.WEEK?.me?WEEK.me(t).max:100));const d=Math.max(0,n?.hp??(t&&window.WEEK?.me?WEEK.me(t).hp:0));const m=n?.hpPct!=null?n.hpPct:Math.max(0,Math.min(100,Math.round(d/u*100)));const h=r.by||{};const g=r.cnt||{};const _=Object.values(h).reduce((e,t)=>e+Math.max(0,Math.round(Number(t)||0)),0);const y=Math.max(0,Math.round(r.max||e?.big||0));const b=Math.max(0,Math.round(r.dmg||0))||_||y;const x=Math.max(0,Math.round(r.sayFires||0));const C=Math.max(0,Math.round(r.sayPinpoints||0));const w=Math.max(0,Math.round(r.sayCuts||0));const ee=Math.max(0,Math.round(r.cutDmg||0));const T=Math.max(0,Math.round(r.shBlock||0));const E=Math.max(0,Math.round(r.heal||0));const te=Math.max(0,Math.round(r.healN||0));const D=Math.max(0,Math.round(r.mateN||0));const O=Math.max(0,Math.round(r.mateDmg||0));const ne=Math.max(0,Math.round(r.kills||0));const k=Math.max(0,Math.round(r.turns||0));const re=Math.max(0,Math.round(r.bossTurns||0));const A=Math.max(0,Math.round(r.counter||0));const ie=Math.max(0,Math.round(r.hits||0));const j=Math.max(0,Math.round(r.revive||0));const M=n?.tag||t?.tag||{};const N=n?.why||t?.why||``;const ae=Number(n?.left??e?.left??t?.left??0);const P=!!(n?.practice??e?.practice??t?.practice);const F=!!(n?.first??e?.first??t?.first);const I=Number(n?.trial??e?.trial??t?.trial??0);const L=n?.bossName||t?.foe||window.WEEK?.boss?.(c)?.name||`금요일 보스`;const R=n?.skills||(t?.skills||[]).map(e=>({id:e.id,lv:e.lv||0,name:window.WEEK?.nameOf?WEEK.nameOf(e.id,e.lv||0):i[e.id]?.name||e.id,g:i[e.id]?.g??0,kind:i[e.id]?.kind||``}));const z=n?.combos||(t?.combos||[]).map(e=>({id:e,name:window.WEEK?.nameOf?WEEK.nameOf(e):i[e]?.name||e,need:(i[e]?.need||[]).map(e=>window.WEEK?.nameOf?WEEK.nameOf(e):i[e]?.name||e)}));const oe=new Set(z.map(e=>e.id));const B=R.map(e=>{const t=Math.round(h[e.id]||0);const n=Math.round(g[e.id]||0);const r=b>0&&t>0?Math.max(1,Math.round(t/b*100)):0;return{...e,dmg:t,cnt:n,pct:r,icon:i[e.id]&&window.PBUILD?.skMeta?.(i[e.id])?.src||p[e.kind]||`${f}p/k-memo.webp`}}).sort((e,t)=>t.dmg-e.dmg||t.cnt-e.cnt||t.g-e.g);const V=t?.ult&&!oe.has(t.ult)&&i[t.ult]?t.ult:``;let H=B[0]||null;if(V&&(h[V]||0)>(H?.dmg||0)){const e=Math.round(h[V]||0);H={id:V,lv:0,name:i[V].name,g:2,kind:`때리기`,dmg:e,cnt:Math.round(g[V]||0),pct:b>0&&e>0?Math.max(1,Math.round(e/b*100)):0,icon:`${f}p/k-fist.webp`}}const U=z.map(e=>{const t=Math.round(h[e.id]||0);const n=Math.round(g[e.id]||0);const r=b>0&&t>0?Math.max(1,Math.round(t/b*100)):0;return{...e,dmg:t,cnt:n,pct:r,passive:i[e.id]?.on===`pass`}}).sort((e,t)=>t.dmg-e.dmg||t.cnt-e.cnt);const se=U[0]||null;return{win:a,day:s,week:c,rank:l,maxHp:u,hp:d,hpPct:m,dmg:b,sayFires:x,sayPinpoints:C,sayCuts:w,cutDmg:ee,shBlock:T,heal:E,healN:te,mateN:D,mateDmg:O,kills:ne,turns:k,bossTurns:re,counter:A,hits:ie,revive:j,maxHit:y,healRatio:E/u,shBlockRatio:T/u,maxShare:b>0?y/b:0,skillsN:R.length,combosN:z.length,tag:M,why:N,left:ae,practice:P,first:F,trial:I,bossName:L,mvpSkill:H,mvpCombo:se,line:e?.line||``,pin17:v.get(t)||``,stamp:e?.stamp||(a?`퇴근`:`야근`),seed:t?.seed||0}}function x(e){return window.VERDICT18.grade(e)}function C(e,t){const n=e.id;const r=/체력\s*(9\d|100)%/.test(String(t.line||``));if(n===`revive_win`&&(t.hpPct>=90||r))return false;if(n===`revive_fight`&&t.win&&(t.hpPct>=90||r))return false;if((n===`full_hp_win`||n===`healthy_home`)&&t.revive>0)return false;if((n===`sent_twelve`||n===`sent_nine`||n===`one_punch`||n===`multi_storm`||n===`big_output`||n===`long_battle`)&&t.dmg<=0)return false;if((n===`fast_clockout`||n===`speed_home`)&&t.day<4)return false;if((n===`meeting_survivor`||n===`shield_wall`)&&!t.win)return false;if(n===`nap_master`&&!t.win&&t.day<2)return false;if(n===`pinpoint_two`&&t.sayFires>0&&t.sayPinpoints*2<t.sayFires)return false;if(n===`close_overtime`&&t.day!==2&&t.day<4)return false;return true}function w(e,t={}){const n=g();const r=t=>{if(!C(t,e))return false;const n=t.when||{};if(n.win!=null&&(e.win?1:0)!==n.win)return false;if(n.first!=null&&(e.first?1:0)!==n.first)return false;if(n.practice!=null&&(e.practice?1:0)!==n.practice)return false;if(n.why!=null&&e.why!==n.why)return false;if(n.hpPctMax!=null&&!(e.hpPct<=n.hpPctMax))return false;if(n.hpPctMin!=null&&!(e.hpPct>=n.hpPctMin))return false;if(n.bossTurnsMax!=null&&!(e.bossTurns>0&&e.bossTurns<=n.bossTurnsMax))return false;if(n.turnsMin!=null&&!(e.turns>=n.turnsMin))return false;if(n.sayCutsMin!=null&&!(e.sayCuts>=n.sayCutsMin))return false;if(n.cutDmgMin!=null&&!(e.cutDmg>=n.cutDmgMin))return false;if(n.sayFiresMin!=null&&!(e.sayFires>=n.sayFiresMin))return false;if(n.sayPinpointsMin!=null&&!(e.sayPinpoints>=n.sayPinpointsMin))return false;if(n.killsMin!=null&&!(e.kills>=n.killsMin))return false;if(n.reviveMin!=null&&!(e.revive>=n.reviveMin))return false;if(n.healRatioMin!=null&&!(e.healRatio>=n.healRatioMin))return false;if(n.healNMin!=null&&!(e.healN>=n.healNMin))return false;if(n.shBlockRatioMin!=null&&!(e.shBlockRatio>=n.shBlockRatioMin))return false;if(n.counterMin!=null&&!(e.counter>=n.counterMin))return false;if(n.combosMin!=null&&!(e.combosN>=n.combosMin))return false;if(n.mateNMin!=null&&!(e.mateN>=n.mateNMin))return false;if(n.hitsMin!=null&&!(e.hits>=n.hitsMin))return false;if(n.maxShareMin!=null&&!(e.maxShare>=n.maxShareMin))return false;if(n.skillsMin!=null&&!(e.skillsN>=n.skillsMin))return false;if(n.dmgMin!=null&&!(e.dmg>=n.dmgMin))return false;if(n.rankMin!=null&&!(e.rank>=n.rankMin))return false;if(n.rankMax!=null&&!(e.rank<=n.rankMax))return false;if(n.dayMin!=null&&!(e.day>=n.dayMin))return false;if(n.dayMax!=null&&!(e.day<=n.dayMax))return false;if(n.dayExact!=null&&e.day!==n.dayExact)return false;if(n.leftMax!=null&&!(e.left>0&&e.left<=n.leftMax))return false;if(n.tag){for(const[t,r]of Object.entries(n.tag)){if((e.tag?.[t]||0)<r)return false}}return true};const i=n.filter(e=>r(e)).map(n=>{const r=!e.win&&n.kind===`lose`?18:e.win&&n.kind===`win`?6:0;return{t:n,score:(n.pri||50)+r+(t[n.id]?-4:3)+(e.seed+n.id.charCodeAt(0))%5*.1}}).sort((e,t)=>t.score-e.score);return i[0]?.t||n.find(t=>(t.when?.win??-1)===(e.win?1:0))||n[0]}const ee=[`maxHit`,`dmg`,`sayFires`,`sayCuts`,`heal`,`mateN`,`kills`];function T(e,t){if(t?.tab!==2||t.am22?.v!==1||t.am22.w!==e.week||t.week!==e.week||e.day!==4||t.day!==4||e.first||e.practice||e.trial||t.first||t.practice||t.trial||!t.dl?.days?.[2]?.some(e=>e.trade22))return;const n=e.tag?.거래>=2?`deal_shark`:e.tag?.거절>=2?`say_no_pro`:``;return n&&g().some(e=>e.id===n)?n:``}function E(e){if(e!==`deal_shark`&&e!==`say_no_pro`)return``;const t=g().find(t=>t.id===e);return t?(e===`deal_shark`?`두 번 수락`:`두 번 거절`)+` · 새 칭호 `+j(t.name):``}function te(e,t,n,r){const i=h();const a=`${e.week}:${e.win?1:0}:${e.day}:${e.dmg}:${e.turns}:${e.seed}`;const o={};if(i.lastKey===a&&i.history.length){const e=i.history[i.history.length-1];return{records:e.records||{},isNewTitle:!!e.isNewTitle,totalTitles:Object.keys(i.titles).length}}i.lastKey=a;const s=i.history.length>0;for(const t of ee){const n=e[t]||0;const r=i.best[t]||0;if(n>r&&n>0){i.best[t]=n;if(t===`maxHit`?r>0:s||t===`dmg`||t===`kills`)o[t]=1}}const c=!i.titles[t.id];i.titles[t.id]=(i.titles[t.id]||0)+1;const l=r&&!i.titles[r]?r:``;if(l)i.titles[l]=1;const u=new Date(rt());const d=`${u.getMonth()+1}.${u.getDate()}`;i.history.push({week:e.week,win:e.win?1:0,day:e.day,titleId:t.id,...l?{stamp22:l}:{},title:t.name,sub:t.sub,animal:t.animal||`turtle`,pose:t.pose||(e.win?`cheer`:`cry`),grade:n.label,gradeCls:n.cls,dmg:e.dmg,kills:e.kills,sayFires:e.sayFires,sayCuts:e.sayCuts,records:o,isNewTitle:c,date:d,at:rt()});if(i.history.length>60)i.history.splice(0,i.history.length-60);try{window.SAVE?.touch?.(`report`)}catch{}return{records:o,isNewTitle:c,totalTitles:Object.keys(i.titles).length}}function D(e,t,n={}){const r=b(e,t);const i=h();const a=w(r,i.titles);const o=x(r);const s=!n.dry&&T(r,t);const c=n.dry?{records:{},isNewTitle:!i.titles[a.id],totalTitles:Object.keys(i.titles).length}:te(r,a,o,s);const l=s&&i.history[i.history.length-1]?.stamp22===s?s:``;return _.bind(window.VERDICT18.view({m:r,title:a,grade:o,...l?{stamp22:l}:{},records:c.records,isNewTitle:c.isNewTitle,totalTitles:c.totalTitles,allTitles:g().length},t),e,t)}function O(e=`turtle`,t=`cheer`){const n=[`ant`,`hedgehog`,`meerkat`,`mole`,`owl`,`snail`,`squirrel`,`turtle`];const r=n.includes(e)?e:`turtle`;const i=[`idle`,`cheer`,`eat`,`cry`,`sleep`].includes(t)?t:`cheer`;return`cut/mini/${r}-${i}.webp`}function ne(e){if(e.dmg>0){const t=e.sayCuts>0?`sayCuts`:e.sayFires>0?`sayFires`:`kills`;return[`dmg`,t]}const t=[`kills`,`sayCuts`,`sayFires`,`heal`,`mateN`].filter(t=>(e[t]||0)>0);if(t.length>=2)return t.slice(0,2);return t.length===1?[t[0],t[0]===`kills`?`sayFires`:`kills`]:[`dmg`,`kills`]}function k(e,t,n,r){const i=e.fmt(n);const a=e.sub(n);const o=!!r[e.key];return`
      <div class="prp-tile ${e.cls}" data-k="${e.key}" style="--prp-i:${t}">
        ${o?`<u class="prp-best">내 최고</u>`:``}
        <div class="prp-t-head"><img src="${e.icon}" alt=""><span>${j(e.label)}</span></div>
        <b>${j(i)}</b>
        <small>${j(a)}</small>
      </div>`}function re(e,t={}){const{m:n,title:r,grade:i,records:a,isNewTitle:o,totalTitles:s,allTitles:c}=e;const l=!!t.expanded;const u=!!t.inModal;const p=O(r.animal,r.pose);const h=ne(n);const g=h.map(e=>m.find(t=>t.key===e)).filter(Boolean);const _=g.map((e,t)=>k(e,t,n,a)).join(``);const v=m.map((e,t)=>k(e,t,n,a)).join(``);const y=n.mvpSkill;const b=n.mvpCombo;const x=y?`<div class="prp-mvp-card sk">
           <img src="${y.icon}" alt="">
           <div class="prp-mvp-body">
             <em>가장 활약한 기술</em>
             <b>${j(y.name)}</b>
             <span>${y.cnt>0?`${y.cnt}번`:`상시 발동`}${y.pct>0?` · 전체의 ${y.pct}%`:``}</span>
           </div>
           <i class="prp-grd g${y.g}">${d[y.g]||`C`}</i>
         </div>`:`<div class="prp-mvp-card sk empty">
           <img src="${f}p/k-memo.webp" alt="">
           <div class="prp-mvp-body">
             <em>가장 활약한 기술</em>
             <b>기본 업무 집중</b>
             <span>다음 주엔 기술을 골라 봐요</span>
           </div>
         </div>`;const C=b?`<div class="prp-mvp-card cb">
           <img src="${f}p/stamp-obj.webp" alt="">
           <div class="prp-mvp-body">
             <em>가장 활약한 짝</em>
             <b>${j(b.name)}</b>
             <span>${b.cnt>0?`${b.cnt}번${b.pct>0?` · 전체의 ${b.pct}%`:``}`:b.passive?`상시 발동`:b.need?.join(` + `)||`짝 완성`}</span>
           </div>
         </div>`:`<div class="prp-mvp-card cb empty">
           <img src="${f}p/k-boxes.webp" alt="">
           <div class="prp-mvp-body">
             <em>가장 활약한 짝</em>
             <b>아직 짝이 없어요</b>
             <span>다음 주엔 같은 색 짝을 맞춰 봐요</span>
           </div>
         </div>`;return`
      <section class="prp-paper${l?` prp-open`:``}" aria-label="이번 주 업무 평가서">
        <div class="prp-head">
          <div class="prp-title-wrap">
            <div class="prp-animal"><img src="${p}" alt=""></div>
            <div class="prp-title-txt">
              <div class="prp-tags">
                <span class="prp-tag-wk">${n.week}주차 평가서</span>
                ${o?`<span class="prp-tag-new">새 칭호</span>`:``}
              </div>
              <h2 class="prp-tname">${j(r.name)}</h2>
              <p class="prp-tsub">${j(r.sub)}</p>
            </div>
          </div>
          <div class="prp-grade ${i.cls}" style="--v18-stamp:${i.color}" aria-label="평가 등급 ${j(i.label)}">${ue(i.level)}
            <b>${j(i.label)}</b>
          </div>
        </div>
        <div class="prp-top3" aria-label="핵심 성과 3칸">
          <div class="prp-grid-top">${_}</div>
          <div class="prp-mvp-one">${x}</div>
        </div>
        <div class="prp-detail" aria-label="전체 평가서 8칸">
          ${n.pin17?`<p class="prp-pin17"><b>정곡</b>“${j(n.pin17)}”</p>`:``}
          <div class="prp-grid" aria-label="이번 주 실측 지표">${v}</div>
          <div class="prp-mvp" aria-label="가장 활약한 기술과 짝">${x}${C}</div>
        </div>
        <div class="prp-bar${u?` prp-bar-2`:``}">
          ${u?``:`<button class="prp-btn-more" type="button" data-prp="more" aria-expanded="${l?`true`:`false`}">${l?`접기`:`자세히`}</button>`}
          <button class="prp-btn-album" type="button" data-prp="album">추억 앨범 <b>${s}/${c}</b></button>
          <button class="prp-btn-share" type="button" data-prp="share">자랑하기</button>
        </div>
      </section>`}let A=null;function ie(e,t){const n=l(`.tn-night, .pwx-pic`,e);if(!n)return;let r=l(`.prt-rep-btn`,n);if(!r){r=document.createElement(`button`);r.type=`button`;r.className=`prt-rep-btn`;r.setAttribute(`aria-label`,`이번 주 업무 평가서 보기`);r.innerHTML=`<img src="${f}p/t-book.webp" alt=""><span>평가서</span>`;n.append(r)}r.onclick=e=>{e.stopPropagation();a(`open`);Z(t)}}function n(e,t={}){if(!e||!e.isConnected||l(`.prp-paper`,e))return A;const n=D(t.c,t.s);A=n;e._report=n;ae(e,n);if(!t.isWin&&(e.classList.contains(`prt-lose`)||e.dataset.prtDone===`1`)){e.classList.add(`prt-has-report`);ie(e,n);return n}e.classList.add(`prp-on`);if(t.isTenseLose||e.classList.contains(`tn-lose`))e.classList.add(`prp-lose`);const r=l(`.pwx-low`,e);if(!r)return n;r.classList.add(`prp-scroll`);const o=document.createElement(`div`);o.className=`prp-wrap`+(i()?``:` prp-go`);o.innerHTML=re(n,{expanded:false});y(`.pfl-recap`,r).forEach(e=>{e.hidden=true});if(e.classList.contains(`prp-lose`)){const e=l(`.pwk-rwd-grid`,r);if(e)e.after(o);else r.prepend(o)}else{const t=l(`.pwx-good`,r);if(t)t.replaceWith(o);else r.prepend(o);y(`.pwx-sky svg text`,e).forEach(e=>{const t=e.previousElementSibling;if(t&&t.tagName.toLowerCase()===`rect`)t.style.display=`none`;e.style.display=`none`});const n=l(`.pwx-cap-txt`,r);if(n){const t=!!l(`.pwx-pic .pcr-photo-line`,e);const r=l(`.pb-end-say`,n);const i=!!l(`.pwk-cert-line.psmo-dup`,n);if((t||i)&&r&&r.textContent.trim())n.classList.add(`prp-one-say`)}}const s=l(`.prp-paper`,o);const c=l(`[data-prp="share"]`,o);if(c)c.onclick=e=>{e.stopPropagation();a(`tap`);J(n)};const u=l(`[data-prp="album"]`,o);if(u)u.onclick=e=>{e.stopPropagation();a(`tap`);$()};const d=()=>{e.classList.remove(`prp-tall`);for(const t of[`--prp-pic-h`,`--prp-sky-top`,`--prp-foot`,`--prp-hero-l`,`--prp-hero-w`,`--prp-hero-h`,`--prp-foe-l`,`--prp-foe-h`,`--prp-plate-h`,`--prp-plate-fs`,`--prp-say-top`]){e.style.removeProperty(t)}};const f=t=>{const n=Math.round(Math.max(192,Math.min(344,t)));const r=Math.max(0,Math.min(1,(n-192)/140));const i=Math.round(32+r*8);const a=n-630;const o=Math.round(102+r*58);const s=Math.round(o*1.12);const c=Math.round(106+r*62);const l=Math.round(70+r*34);const u=Math.round(312-r*32);const d=n>=250?42:36;const f=n>=250?21:18;const p=n>=250?50:44;e.classList.add(`prp-tall`);e.style.setProperty(`--prp-pic-h`,`${n}px`);e.style.setProperty(`--prp-sky-top`,`${a}px`);e.style.setProperty(`--prp-foot`,`${i}px`);e.style.setProperty(`--prp-hero-l`,`${l}px`);e.style.setProperty(`--prp-hero-w`,`${s}px`);e.style.setProperty(`--prp-hero-h`,`${o}px`);e.style.setProperty(`--prp-foe-l`,`${u}px`);e.style.setProperty(`--prp-foe-h`,`${c}px`);e.style.setProperty(`--prp-plate-h`,`${d}px`);e.style.setProperty(`--prp-plate-fs`,`${f}px`);e.style.setProperty(`--prp-say-top`,`${p}px`)};const p=()=>{if(!e||!e.isConnected||!e.classList.contains(`prp-on`)||e.classList.contains(`prt-lose`))return;const t=l(`.pwk-end-foot`,e);if(!t||!r)return;e.classList.remove(`prp-tight`,`prp-tight2`,`prp-tight3`);d();const n=()=>{const n=y(`button`,t).filter(e=>e.offsetWidth);const i=n.length?Math.min(...n.map(e=>e.getBoundingClientRect().top)):t.getBoundingClientRect().top;const a=[...r.children].filter(e=>e.offsetHeight);const o=a.length?Math.max(...a.map(e=>{const t=e.classList.contains(`pwx-chips`)?e.querySelector(`.l-tape`)||e:e;return t.getBoundingClientRect().bottom})):0;const s=e.getBoundingClientRect().width/e.offsetWidth||1;const c=Math.ceil((o-i)/s)+4;const l=r.scrollHeight-r.clientHeight;return l>0?Math.max(c,l):c};const i=n();if(i>0){e.classList.add(`prp-tight`);if(n()>0)e.classList.add(`prp-tight2`);if(n()>0)e.classList.add(`prp-tight3`)}else if(!e.classList.contains(`prp-lose`)&&!(s&&s.classList.contains(`prp-open`))&&i<-20){let e=192+(-i-8);f(e);const t=n();if(t>0){e-=t+2;if(e>198)f(e);else d()}}};const m=l(`[data-prp="more"]`,o);if(m&&s){m.textContent=`평가서`;m.removeAttribute(`aria-expanded`);m.setAttribute(`aria-haspopup`,`dialog`);m.onclick=e=>{e.stopPropagation();a(`tap`);Z(n)}}p();requestAnimationFrame(()=>{if(e.isConnected)p()});if(window.ResizeObserver){let t=false;const n=new ResizeObserver(()=>{if(!e.isConnected)return n.disconnect();if(t)return;t=true;p();requestAnimationFrame(()=>{t=false})});n.observe(e);n.observe(r)}setTimeout(()=>{if(!o.isConnected)return;l(`.prp-grade`,o)?.classList.add(`prp-hit`);a(`stamp`)},i()?0:280);return n}const M=new WeakMap;const N=[[0,0,0,0],[34,14,561,574],[638,18,572,568],[15,600,594,642],[616,589,630,656]];function ae(e,t){const n=e?.querySelector?.(`.pwx-foe img`);const r=n?.getAttribute?.(`src`)||``;const i=P(e?.querySelector?.(`.pwx-say`)?.textContent);if(/^(?:cut|prime|gen|rooftop)\/[a-zA-Z0-9/_+.-]+\.(?:png|webp)$/.test(r)&&!r.includes(`..`))M.set(t,{src:r,goodbye:i,flip:n.dataset?.faceFlip===`-1`?-1:1})}const P=e=>String(e||``).replace(/[\r\n\s]+/g,` `).trim();const F=e=>Number.isFinite(+e)?Math.max(0,Math.round(e)):0;const I=(e,t)=>e.measureText(String(t))?.width||0;const L=`LT, BH, DH, sans-serif`,R=`LB, DH, JU, sans-serif`;function z(e,t,n,r,i,a,o,s=`left`,c=false,l=700){t=P(t);if(!t)return;e.save();const u=e=>c?`400 `+e+`px `+L:l+` `+e+`px `+R;e.font=u(i);const d=I(e,t);if(d>o)e.font=u(Math.max(21,Math.floor(i*o/d)));e.fillStyle=a;e.textAlign=s;e.textBaseline=`middle`;e.fillText(t,n,r,o);e.restore()}function oe(e,t,n,r,i,a,o,s=true){const c=P(t);e.save();e.font=s?`400 `+i+`px `+L:`700 `+i+`px `+R;let l=[c];if(I(e,c)>o*1.1){const t=c.split(` `);if(t.length>1){let n=Infinity;for(let r=1;r<t.length;r++){const i=t.slice(0,r).join(` `),a=t.slice(r).join(` `);const o=Math.max(I(e,i),I(e,a));if(o<n){l=[i,a];n=o}}}}const u=l.length>1?Math.min(i,44):i;l.forEach((t,i)=>z(e,t,n,r+(i-(l.length-1)/2)*u*1.17,u,a,o,`center`,s));e.restore()}function B(e,t,n,r,i,a,o){e.fillStyle=o;e.beginPath();e.roundRect(t,n,r,i,a);e.fill()}function V(e,t,n,r,i,a){e.fillStyle=a;e.beginPath();e.ellipse(t,n,r,i,0,0,2*Math.PI);e.fill()}function H(e,t,n,r,i,a,o=[]){e.save();e.strokeStyle=a;e.lineWidth=3;e.setLineDash(o);e.beginPath();e.moveTo(t,n);e.lineTo(r,i);e.stroke();e.restore()}function U(e,t,n,r,i,a,o=1){if(!t?.naturalWidth||!t.naturalHeight)return false;const s=Math.min(i/t.naturalWidth,a/t.naturalHeight);e.save();e.translate(n,r);e.scale(o,1);e.drawImage(t,-t.naturalWidth*s/2,-t.naturalHeight*s,t.naturalWidth*s,t.naturalHeight*s);e.restore();return true}const se=e=>!e||typeof Image===`undefined`?null:new Promise(t=>{const n=new Image;const r=e=>{n.onload=n.onerror=null;clearTimeout(i);t(e)};const i=setTimeout(()=>r(null),3500);n.onload=()=>r(n.naturalWidth?n:null);n.onerror=()=>r(null);n.src=e});function W(e){const t=e.summary,n=e.m;const r=t.win&&!t.trial&&M.get(e)?.goodbye;const i=t.pin||r||t.line||e.title?.sub||``;const a=t.pin?`정곡을 찌른 한마디`:r?`퇴근길 한마디`:t.line?`이번 주의 한 장면`:`이번 주의 칭호`;const o=[];const c=(e,t,n=true)=>{if(n)o.push({name:e,value:t})};c(`말 끊기`,F(n.sayCuts)+`회`,n.sayCuts>0);c(`정곡`,F(n.sayPinpoints)+`회`,n.sayPinpoints>0);c(`완성한 짝`,F(n.combosN)+`쌍`,n.combosN>0);c(`속마음`,F(n.sayFires)+`회`,n.sayFires>0);c(`반격`,F(n.counter)+`회`,n.counter>0);c(`회복한 체력`,s(n.heal),n.heal>0);c(`동료 도움`,F(n.mateN)+`회`,n.mateN>0);c(`전체 턴 수`,F(n.turns)+`턴`,n.turns>0);if(n.dmg>0)o.unshift({name:`총 피해량`,value:s(n.dmg)});const l=e.summary;const d=l.trial?(l.trialName||``)+` 승진 시험`:l.week+`주차  ·  `+(u[l.day]||`금요일`);const f=l.trial?l.win?`승진 시험`:`다음 도전`:!l.win?`이번에는`:n.kills>0?n.kills+`명과`:`다 같이`;const p=l.trial?l.win?`합격!`:`준비 중`:l.win?`함께 퇴근!`:`여기까지`;const m=o.slice(0,3);return{when:d,top:f,main:l.win&&!l.trial&&!n.kills?`퇴근!`:p,word:i,label:a,metric:m,other:o.slice(3)}}async function ce(e,t=true,n=false){const r=M.get(e);const i=e.summary,a=i.skill;const o=a&&window.ABILITIES15?.table?.[a.id];const s=t?se:()=>null;const[c,l,u,d,f]=await Promise.all([s(`rooftop/nightwalk.webp`),!n?s(`rooftop/clock-badges.webp`):null,s(r?.src),s(O(e.title?.animal,e.title?.pose)),!n?s(o?.src):null,document.fonts?.ready,document.fonts?.load?.(`400 46px LT`,`함께 퇴근 우수 승진 시험`),document.fonts?.load?.(`700 34px LB`,`이번 주 업무 평가서`)]);return{river:c,watch:l,other:u,mascot:d,skill:f,tile:o,flip:r?.flip||1}}function G(e,t,n,r,i={}){const a=t.summary,{when:s,top:l,main:u}=W(t);e.save();e.beginPath();e.rect(0,0,1080,454);e.clip();B(e,0,0,1080,454,0,`#073851`);if(n.river)U(e,n.river,540,455,1102,456);const d=a.practice?`연습  ·  `+s:s;B(e,58,47,10,35,5,`#ffd265`);z(e,d,84,65,33,`#ffe5a5`,447);e.shadowColor=`#062338`;e.shadowBlur=9;e.shadowOffsetY=5;z(e,l,52,158,85,`#fffdf1`,445,`left`,true);z(e,u,53,253,89,`#ffdb6f`,454,`left`,true);e.shadowBlur=0;e.shadowOffsetY=0;const f=[];if(i.includeName)f.push(o()?.name||a.rankName+` 직장인`);if(i.includePower){const e=a.power||window.ST?.power?.()||0;if(e)f.push(`전투력 `+c(e))}if(f.length){B(e,53,323,456,65,14,`rgba(3,35,48,.84)`);z(e,f.join(`  ·  `),281,355,30,`#fffae4`,424,`center`)}const p=n.other?875:886,m=n.other?620:664;if(n.other||n.mascot){V(e,p,413,109,15,`rgba(35,21,36,.36)`);if(!U(e,n.other,p,417,254,336,n.flip))U(e,n.mascot,p,417,193,185)}if(r&&a.hero&&typeof DOLL!==`undefined`){const t=document.createElement(`canvas`);t.width=520;t.height=416;const n=t.getContext(`2d`);try{const r=DOLL.draw(n,{...a.hero,x:248,y:389,H:327,p:DOLL.IDLE,backScale:.52,weaponScale:.58,breath:0,_noMood:true});if(r!==null){if(a.win)try{window.EVENING?.paintMood?.(n,a.hero.head,248,389,327,`happy`)}catch{}V(e,m,413,116,16,`rgba(35,21,36,.35)`);e.drawImage(t,m-248,27)}}catch{}}e.restore()}function le(e,t,n,r,i,a){const o=N[n.level];if(t&&n.level&&o){const[n,s,c,l]=o,u=a/Math.max(c,l);e.drawImage(t,n,s,c,l,r-c*u/2,i-l*u/2,c*u,l*u)}else{V(e,r,i,a*.34,a*.34,n.color);z(e,n.level?String(n.level):`↻`,r,i+5,a*.39,`#fff2cb`,a*.77,`center`,true)}}async function K(e,t={}){e=window.VERDICT18.view(e);const{m:n,title:r,grade:i,summary:a}=e;const{word:o,label:s,metric:c}=W(e);const l=t.useImages!==false&&location.protocol!==`file:`;const u=await ce(e,l);const d=document.createElement(`canvas`);d.width=1080;d.height=1350;const f=d.getContext(`2d`);f.imageSmoothingQuality=`high`;const p=`#432b21`,m=`#fbd06d`,h=`#7f5d3b`,g=`#fff8e7`,_=`#084b51`;B(f,0,0,1080,1350,0,g);G(f,e,u,l,t);B(f,0,451,1080,9,0,`#eabd68`);for(let e=8;e<1080;e+=26)V(f,e,456,7.2,7.2,g);le(f,u.watch,i,149,570,185);const v=276;z(f,i.label,v,546,66,i.color,405,`left`,true);z(f,i.reason,v,614,34,p,730);const y=4;for(let e=0;e<y;e++)B(f,780+e*59,532,50,17,7,e<i.level?i.color:`#ebdcbe`);B(f,54,684,972,209,28,_);f.save();f.beginPath();f.roundRect(67,697,946,183,19);f.setLineDash([10,9]);f.lineWidth=2;f.strokeStyle=`#9eb89a`;f.stroke();f.restore();z(f,`“`,99,776,109,m,80,`left`,true);z(f,`”`,984,864,109,m,80,`right`,true);z(f,s,540,735,29,m,742,`center`);oe(f,o||a.title,540,809,52,`#fffcef`,793);const b=972/Math.max(c.length,1);c.forEach((e,t)=>{const n=54+b*(t+.5);if(t)H(f,54+b*t,941,54+b*t,1033,`#d9c097`);z(f,e.name,n,954,33,h,b-32,`center`);z(f,e.value,n,1015,52,p,b-28,`center`,true)});if(!c.length)z(f,a.win?`이번 주도 수고하셨어요.`:`잠깐 쉬었다가 다시 해 봐요.`,540,979,49,p,943,`center`,true);H(f,44,1082,1036,1082,`#d7ba86`,[9,9]);V(f,0,1082,18,18,`#c99a5e`);V(f,1080,1082,18,18,`#c99a5e`);const x=a.skill||a.combo;if(u.skill&&u.tile){f.save();f.translate(71,1111);window.ABILITIES15.draw(f,u.skill,u.tile,121);f.restore()}else U(f,u.mascot,130,1231,129,123);const C=u.skill||u.mascot?221:65;z(f,x?a.skill?`최고의 기술`:`최고의 조합`:`이번 주 칭호`,C,1141,29,h,432);z(f,x?.name||a.title,C,1198,51,p,x?413:790,`left`,true);if(x){H(f,660,1131,660,1223,`#dec9a2`);z(f,a.skill&&a.combo?`최고의 조합`:`이번 주 칭호`,698,1141,29,h,323);z(f,a.skill&&a.combo?a.combo.name:a.title,698,1197,42,_,329,`left`,true)}B(f,0,1269,1080,81,0,`#103d45`);z(f,`부장님, 퇴근하세요!`,55,1310,36,m,356,`left`,true);const w=a.pin&&a.line?a.line:a.trial?`승진 시험 결과`:a.week+`주차 업무 평가서`;z(f,w,1025,1310,27,`#f9efd2`,589,`right`);return d}function ue(e){if(!e)return``;const[t,n,r,i]=N[e];return`<svg viewBox="${t} ${n} ${r} ${i}" class="v18-clock" aria-hidden="true"><image href="rooftop/clock-badges.webp" width="1254" height="1254"/></svg>`}function de(e){e=window.VERDICT18.view(e);const{m:t,grade:n,summary:r}=e,{metric:i,other:a,word:o,label:c,top:l,main:u,when:d}=W(e);const f=r.pin?`정곡`:c,p=window.REP22?.sheet?.(e)||null;const m=(e,t)=>`<li><span>${j(e)}</span><b>${j(t)}</b></li>`;const h=i.concat(a);if(t.cutDmg>0)h.push({name:`말 끊기로 막은 피해`,value:s(t.cutDmg)});if(t.shBlock>0)h.push({name:`보호막으로 막은 피해`,value:s(t.shBlock)});const g=_.render(e);if(!g&&t.mateDmg>0)h.push({name:`동료가 준 피해`,value:s(t.mateDmg)});if(t.bossTurns>0)h.push({name:`보스전`,value:t.bossTurns+`턴`});if(t.maxHit>0)h.push({name:`가장 센 한 방`,value:s(t.maxHit)});const v=(e,t)=>{if(!e)return``;const n=window.ABILITIES15?.badge?.(e.id)||``;const r=[e.cnt?e.cnt+`회 발동`:``,e.pct?`피해 비중 `+e.pct+`%`:``].filter(Boolean).join(` · `);return`<div class="v18-best">${n}<p><small>${t}</small><b>${j(e.name)}</b>${r?`<span>${r}</span>`:``}</p></div>`};return`<canvas class="v18-evening" width="1080" height="454" role="img" aria-label="${j(d+` `+l+` `+u)}"></canvas>
      <div class="v18-letter">
        <div class="v18-mark" style="--ink18:${n.color}">${ue(n.level)}
          <div><h3>${j(n.label)}</h3><p>${j(n.reason)}</p></div>
          <button type="button" data-v18-help aria-expanded="false" aria-label="평가 기준">?</button>
        </div>
        <p class="v18-rule" hidden>남은 체력이 20%, 50%, 80%에 이를 때마다 한 단계씩 올라요. 보스를 6턴 안에 이기면 한 단계 더 올라요. 최고 등급은 최우수예요.</p>
        ${o&&!p?`<blockquote><small>${f}</small><p>“${j(o)}”</p></blockquote>`:``}
        ${p?p.main:i.length?`<ul class="v18-stat">${i.map(e=>m(e.name,e.value)).join(``)}</ul>`:``}
        ${p?``:`<div class="v18-plays">${v(r.skill,`최고의 기술`)+v(r.combo,`최고의 조합`)}</div>`}
        <div class="v18-award${p?` rep22-t`:``}"${p?.again&&!e.stamp22?` hidden`:``}><img src="${O(e.title.animal,e.title.pose)}" alt=""><div><small>${e.isNewTitle?`새로 받은 칭호`:`이번 주 칭호`}</small><b>${j(r.title)}</b>${e.stamp22?`<small>${E(e.stamp22)}</small>`:``}</div></div>
        ${p||g||h.length>i.length?`<details class="v18-all"><summary>상세 기록${g?`<span class="cr20-badge">${g.badge}</span>`:``}</summary>${p&&o?`<blockquote><small>${f}</small><p>“${j(o)}”</p></blockquote>`:``}${g?.html||``}<ul>${h.slice(p?0:i.length).map(e=>m(e.name,e.value)).join(``)}</ul></details>`:``}
      </div>`}function et(e,t){const n=l(`[data-v18-help]`,e),r=l(`.v18-rule`,e);if(n&&r)n.onclick=()=>{r.hidden=!r.hidden;n.setAttribute(`aria-expanded`,String(!r.hidden))};const i=l(`.v18-evening`,e);if(!i?.getContext)return;t=window.VERDICT18.view(t);const a=i.getContext(`2d`);G(a,t,{},false);ce(t,true,true).then(e=>{if(i.isConnected)G(a,t,e,true)}).catch(()=>{})}function tt(e){return new Promise((t,n)=>{try{e.toBlob(e=>e?t(e):n(new Error(`empty blob`)),`image/png`)}catch(e){n(e)}})}async function nt(e,t={}){let n=await K(e,t);let r;try{r=await tt(n)}catch{n=await K(e,{...t,useImages:false});r=await tt(n)}return{cv:n,blob:r}}async function r(e,t={}){return it(e,await nt(e,{...t}))}async function it(e,{cv:t,blob:n},r=false){const i=`업무평가서-${e.m.week}주차.png`;try{if(!r&&typeof navigator!==`undefined`&&typeof navigator.share===`function`&&typeof File===`function`){const r=new File([n],i,{type:`image/png`});if(!navigator.canShare||navigator.canShare({files:[r]})){const i=window.GAMENAME||{};const a=i.full||`${i.title||`부장님, 퇴근하세요!`} : ${i.line||i.sub||`직장인 키우기`}`;await navigator.share({files:[r],title:`${e.m.week}주차 업무 평가서 · ${e.title.name}`,text:WORD2(`${e.m.week}주차 평가 [${e.grade.label}] · ${e.title.name} — ${a}`)});return{ok:true,mode:`share`,bytes:n.size,width:t.width,height:t.height}}}}catch(e){return{ok:false,mode:e?.name===`AbortError`?`cancel`:`manual`}}const a=URL.createObjectURL(n);const o=document.createElement(`a`);o.href=a;o.download=i;document.body.append(o);try{o.click()}finally{o.remove();setTimeout(()=>URL.revokeObjectURL(a),3e4)}return{ok:true,mode:`download`,bytes:n.size,width:t.width,height:t.height,filename:i}}let q=null;function J(e=A){if(!e)return null;e=window.VERDICT18.view(e);if(q)q._close17();const t={includeName:false,includePower:false};const n=document.createElement(`div`);n.className=`prp-modal-dim`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-modal`,`true`);n.setAttribute(`aria-label`,`퇴근 사진`);n.innerHTML=`
      <div class="prp-modal v18-share">
        <header class="prp-m-head">
          <h3>퇴근 사진</h3>
          <button class="prp-m-x" type="button" aria-label="닫기">×</button>
        </header>
        <div class="prp-m-body">
          <div class="prp-share-stage"><div class="prp-share-preview"></div></div>
          <div class="prp-toggles">
            <label class="prp-chk"><input type="checkbox" data-opt="includeName"><span>${o()?.name?`이름`:`직급`} 넣기</span></label>
            <label class="prp-chk"><input type="checkbox" data-opt="includePower"><span>전투력 넣기</span></label>
          </div>
          <p class="prp-share-note">기기에 저장하거나 직접 고른 곳에 공유해요.</p>
        </div>
        <footer class="prp-m-foot">
          <button class="prp-go-share" type="button">공유 · 저장하기</button>
        </footer>
      </div>`;document.body.append(n);q=n;const r=l(`.prp-share-preview`,n);const i=l(`.prp-go-share`,n),s=l(`.prp-share-note`,n);const c=s.textContent,u=y(`input[data-opt]`,n);let d=null,f=0,p=false,m=false,h=``;s.setAttribute(`aria-live`,`polite`);const g=()=>{d=null;r.replaceChildren();if(h){URL.revokeObjectURL(h);h=``}};const _=()=>{f++;g();n.remove();if(q===n)q=null};n._close17=_;l(`.prp-m-x`,n).onclick=()=>{a(`close`);_()};n.onclick=e=>{if(e.target===n){a(`close`);_()}};const v=async()=>{const a=++f;g();p=false;i.disabled=true;i.textContent=`그림 준비 중`;s.textContent=c;try{const o=await nt(e,{...t});if(a!==f||!n.isConnected)return;d=o;o.cv.className=`prp-share-cv`;r.append(o.cv);i.textContent=`공유 · 저장하기`}catch{if(a!==f||!n.isConnected)return;s.textContent=`그림을 만들지 못했어요. 다시 시도해 주세요.`;i.textContent=`다시 준비하기`}i.disabled=false};u.forEach(e=>{e.onchange=()=>{t[e.dataset.opt]=e.checked;a(`tap`);v()}});function b(){if(h||!d||!window.URL?.createObjectURL)return;const e=document.createElement(`img`);e.className=`prp-share-cv`;e.alt=`이번 주 업무 평가서`;h=URL.createObjectURL(d.blob);e.onload=()=>{if(d&&h===e.src&&n.isConnected)r.replaceChildren(e)};e.src=h}i.onclick=async()=>{if(i.disabled||m)return;if(!d)return v();const t=f;m=true;i.disabled=true;u.forEach(e=>{e.disabled=true});a(`snap`);try{const r=await it(e,d,p);if(t!==f||!n.isConnected)return;if(r.mode===`cancel`){s.textContent=`공유를 취소했어요.`;return}if(r.mode===`share`){s.textContent=`공유 창을 열었어요.`;return}p=true;i.textContent=`그림 저장 요청`;s.textContent=r.mode===`download`?`저장을 요청했어요. 그림을 길게 눌러도 돼요.`:`공유하지 못했어요. 그림을 길게 눌러 저장해 보세요.`;b()}catch{if(t===f&&n.isConnected){s.textContent=`저장을 요청하지 못했어요. 그림을 길게 눌러 보세요.`;try{b()}catch{}}}finally{m=false;u.forEach(e=>{e.disabled=false});if(t===f&&n.isConnected)i.disabled=false}};v();n._getCanvas=()=>d?.cv||null;n._opts=t;return n}function Y(e=30){const t=h();const n=t.history.slice().reverse().slice(0,e);const r=Object.keys(t.titles).length;const i=g().length;if(!n.length){return`<div class="prp-alb-empty">한 주를 마치면 이번 주 칭호가 추억 앨범에 차곡차곡 남아요. (${r}/${i})</div>`}return`
      <div class="prp-alb-sum">모은 칭호 <b>${r}/${i}</b> · 기록 ${t.history.length}주</div>
      <div class="prp-alb-list">${n.map(e=>`
        <div class="prp-alb-row">
          <img src="${O(e.animal,e.pose)}" alt="">
          <div class="prp-alb-txt">
            <div class="prp-alb-top">
              <span class="prp-alb-wk">${e.week}주차</span>
              <i class="prp-alb-gr ${j(e.gradeCls||`mint`)}">${j(e.grade)}</i>
              <small>${j(e.date||``)}</small>
            </div>
            <b>${j(e.title)}</b>
            <p>${j(e.sub)}</p>${e.stamp22?`<p>${E(e.stamp22)}</p>`:``}
          </div>
        </div>`).join(``)}</div>`}function at(){const e=h();if(!e.history.length)return``;return`<h4>이번 주 업무 평가 칭호 (${Object.keys(e.titles).length}/${g().length})</h4>${Y(12)}`}function ot(e){if(!e||e.dataset.prpAlbumMounted===`1`)return false;const t=l(`.pwk-modal-body`,e);if(!t)return false;e.dataset.prpAlbumMounted=`1`;const n=l(`.rt-tabs`,e);if(n){const r=l(`.pwk-modal-win h2.l-tape`,e);const i=h();const o=Object.keys(i.titles).length;const s=g().length;n.classList.add(`prp-rt-tabs3`);const c=document.createElement(`div`);c.className=`rt-pane prp-alb-pane`;c.dataset.rtPane=`album`;c.setAttribute(`role`,`tabpanel`);c.hidden=true;c.innerHTML=Y(30);t.append(c);const u=document.createElement(`button`);u.type=`button`;u.className=`rt-tab`;u.setAttribute(`role`,`tab`);u.dataset.rtTab=`album`;u.setAttribute(`aria-selected`,`false`);u.innerHTML=`<b>추억 앨범</b><small>${o}/${s}</small>`;n.append(u);const d=e._rtSetTab;const f=e=>{const i=e===`album`;if(i){y(`.rt-tab`,n).forEach(e=>{const t=e===u;e.classList.toggle(`is-on`,t);e.setAttribute(`aria-selected`,t?`true`:`false`)});y(`.rt-pane`,t).forEach(e=>{e.hidden=e!==c});const e=h();const i=Object.keys(e.titles).length;const a=g().length;c.innerHTML=Y(30);const o=l(`small`,u);if(o)o.textContent=`${i}/${a}`;if(r)r.textContent=`추억 앨범 ${i}/${a}`;t.scrollTop=0}else{c.hidden=true;u.classList.remove(`is-on`);u.setAttribute(`aria-selected`,`false`);if(typeof d===`function`)d(e)}};e._rtSetTab=f;y(`.rt-tab`,n).forEach(e=>{e.onclick=t=>{t.stopPropagation();a(`tap`);f(e.dataset.rtTab)}});return true}const r=Y(20);if(!r)return false;const i=document.createElement(`div`);i.className=`prp-in-ends`;i.innerHTML=`${r}<h4 class="prp-ends-sub">모은 결말</h4>`;t.prepend(i);return true}let X=null;function Z(e=A){if(!e)return null;if(X?.isConnected)X.remove();const t=document.createElement(`div`);t.className=`prp-modal-dim`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-modal`,`true`);t.setAttribute(`aria-label`,`이번 주 업무 평가서`);t.innerHTML=`
      <div class="prp-modal prp-modal-tall v18-sheet">
        <header class="prp-m-head">
          <h3>이번 주 업무 평가서</h3>
          <button class="prp-m-x" type="button" aria-label="닫기">×</button>
        </header>
        <div class="prp-m-body">${de(e)}</div>
        <footer class="v18-foot"><button type="button" data-prp="album">추억 앨범</button><button type="button" data-prp="share">사진 공유</button></footer>
      </div>`;document.body.append(t);X=t;et(t,e);const n=()=>{t.remove();if(X===t)X=null};l(`.prp-m-x`,t).onclick=()=>{a(`close`);n()};t.onclick=e=>{if(e.target===t){a(`close`);n()}};const r=l(`[data-prp="share"]`,t);if(r)r.onclick=t=>{t.stopPropagation();a(`tap`);J(e)};const i=l(`[data-prp="album"]`,t);if(i)i.onclick=e=>{e.stopPropagation();a(`tap`);$()};return t}let Q=null;function $(){if(Q?.isConnected)Q.remove();const e=document.createElement(`div`);e.className=`prp-modal-dim`;e.setAttribute(`role`,`dialog`);e.setAttribute(`aria-modal`,`true`);e.setAttribute(`aria-label`,`추억 앨범`);e.innerHTML=`
      <div class="prp-modal prp-modal-tall">
        <header class="prp-m-head">
          <h3>추억 앨범 · 주간 칭호</h3>
          <button class="prp-m-x" type="button" aria-label="닫기">×</button>
        </header>
        <div class="prp-m-body">${Y(40)}</div>
      </div>`;document.body.append(e);Q=e;const t=()=>{e.remove();if(Q===e)Q=null};l(`.prp-m-x`,e).onclick=()=>{a(`close`);t()};e.onclick=n=>{if(n.target===e){a(`close`);t()}};return e}window.REPORT={remember17:t,extract:b,gradeOf:x,matchTitle:w,evaluate:D,mountEnd:n,renderShareCanvas:K,shareOrSave:r,openShare:J,openSheet:Z,openAlbum:$,mountEndsAlbum:ot,albumHtml:Y,roomAlbumHtml:at,store:h,titles:g,get last(){return A}}})();
};
// p-shop3.js
window.__D23.rest[87]=()=>{
window.SHOP3_ITEMS={"_meta":{"version":1,"spec":`design/SHOP3.md + design/HEART.md`,"counts":{"cosmetics":96,"by_kind":{"ride":14,"desk":14,"bubble":12,"stamp":12,"laptop":10,"lanyard":16,"pet_outfit":18},"weird":60,"talk":60,"talk_by_when":{"enter":10,"buy":10,"leave_empty":10,"return":10,"payday":10,"late_night":10}}},"cosmetics":[{"id":`ride_01`,"kind":`ride`,"name":`바퀴 의자`,"line":`내리막길에선 엘리베이터보다 빠르다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`회색 바퀴 달린 사무실 의자를 발로 굴리며 퇴근`},{"id":`ride_02`,"kind":`ride`,"name":`엄마 자전거`,"line":`앞바구니에 반찬통이 딸그락거린다`,"grade":`S`,"get":`gold`,"price":3200,"how":``,"art":`하늘색 생활 자전거, 앞바구니에 보자기 싼 반찬통`},{"id":`ride_03`,"kind":`ride`,"name":`접이식 킥보드`,"line":`지하철역까지 딱 삼 분 줄었다`,"grade":`C`,"get":`gold`,"price":900,"how":``,"art":`크림색 접이식 킥보드, 손잡이에 작은 종`},{"id":`ride_04`,"kind":`ride`,"name":`붕어빵 수레`,"line":`지나가는 골목마다 고소한 냄새`,"grade":`A`,"get":`gold`,"price":2100,"how":``,"art":`김이 모락모락 나는 나무 붕어빵 손수레`},{"id":`ride_05`,"kind":`ride`,"name":`택배 구르마`,"line":`오늘 짐은 서류 말고 내 몸 하나`,"grade":`B`,"get":`gold`,"price":1400,"how":``,"art":`파란 플라스틱 손수레 위에 양반다리로 앉아 이동`},{"id":`ride_06`,"kind":`ride`,"name":`오리배`,"line":`아스팔트 위에서도 페달은 정직하다`,"grade":`A`,"get":`gem`,"price":220,"how":``,"art":`하얀 페달 오리배에 바퀴가 작게 달린 모습`},{"id":`ride_07`,"kind":`ride`,"name":`두더지 굴착기`,"line":`퇴근길 막히면 땅 밑으로 간다`,"grade":`S`,"get":`gem`,"price":380,"how":``,"art":`노란 안전모를 얹은 둥글둥글한 소형 노란 굴착기`},{"id":`ride_08`,"kind":`ride`,"name":`대형 장바구니`,"line":`동료 넷을 한 번에 싣고 퇴근`,"grade":`B`,"get":`gem`,"price":140,"how":``,"art":`체크무늬 천 바퀴 장바구니, 동물 동료들이 얼굴 내밈`},{"id":`ride_09`,"kind":`ride`,"name":`종이비행기`,"line":`반나절 고친 보고서가 날개가 됐다`,"grade":`A`,"get":`free`,"price":0,"how":`첫 주 금요일 퇴근`,"art":`사람이 올라탈 만큼 큰 흰 종이비행기`},{"id":`ride_10`,"kind":`ride`,"name":`거북이 썰매`,"line":`느려도 괜찮다, 어차피 퇴근했다`,"grade":`S`,"get":`free`,"price":0,"how":`거북이와 퇴근길 5회`,"art":`방석 깐 나무 썰매를 사원증 멘 거북이가 천천히 끎`},{"id":`ride_11`,"kind":`ride`,"name":`동네 마을버스`,"line":`맨 뒷자리에 기대면 십 분이 천국`,"grade":`B`,"get":`free`,"price":0,"how":`출근 10일 채우기`,"art":`연두색 뭉툭한 작은 마을버스, 창가에 기대어 웃음`},{"id":`ride_12`,"kind":`ride`,"name":`열기구`,"line":`회사 옥상보다 높이 올라가 본다`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`크림과 살구색 줄무늬 열기구 바구니에 동료와 탑승`},{"id":`ride_13`,"kind":`ride`,"name":`빨간 스포츠카`,"line":`주차장 출구까진 10킬로로 간다`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`납작하고 뭉툭한 빨간 오픈카, 넥타이가 뒤로 휘날림`},{"id":`ride_14`,"kind":`ride`,"name":`구름 이불`,"line":`누운 채로 현관 앞까지 배달된다`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`베개와 솜이불이 그대로 둥실 떠서 노을 속을 날아감`},{"id":`desk_01`,"kind":`desk`,"name":`외근 팻말`,"line":`어디 갔냐고 물으면 바람 쐬러요`,"grade":`C`,"get":`gold`,"price":500,"how":``,"art":`나무 받침에 꽂힌 소박한 손글씨 빈 나무 팻말`},{"id":`desk_02`,"kind":`desk`,"name":`식빵 베개`,"line":`부장님도 십 분쯤은 눈 붙이시라고`,"grade":`B`,"get":`gold`,"price":1100,"how":``,"art":`노릇노릇한 식빵 모양 푹신한 낮잠 쿠션`},{"id":`desk_03`,"kind":`desk`,"name":`대파 화분`,"line":`회의 길어질수록 대파가 쑥 자란다`,"grade":`A`,"get":`gold`,"price":1900,"how":``,"art":`종이컵에 흙 담아 키운 싱싱한 대파 두 줄기`},{"id":`desk_04`,"kind":`desk`,"name":`선인장 가족`,"line":`화나실 땐 말 대신 물 한 방울`,"grade":`B`,"get":`gold`,"price":1200,"how":``,"art":`갈색 토분에 옹기종기 모인 작은 둥근 선인장 셋`},{"id":`desk_05`,"kind":`desk`,"name":`허수아비 대역`,"line":`의자에 앉혀 두니 아무도 몰랐다`,"grade":`S`,"get":`gold`,"price":3400,"how":``,"art":`양복 재킷과 넥타이를 걸친 짚 허수아비 인형`},{"id":`desk_06`,"kind":`desk`,"name":`오리 인형 산`,"line":`하나만 누르면 여섯이 같이 꽥`,"grade":`A`,"get":`gem`,"price":210,"how":``,"art":`책상 위에 피라미드처럼 쌓인 노란 고무 오리들`},{"id":`desk_07`,"kind":`desk`,"name":`따뜻한 붕어빵`,"line":`팥부터 드시라고 머리 쪽을 놓았다`,"grade":`B`,"get":`gem`,"price":130,"how":``,"art":`종이봉투에 반쯤 꽂혀 김이 나는 노릇한 붕어빵`},{"id":`desk_08`,"kind":`desk`,"name":`낮잠 고양이`,"line":`자판 위에 누워 메일을 막아 준다`,"grade":`S`,"get":`gem`,"price":360,"how":``,"art":`키보드 위에 식빵 굽고 쿨쿨 자는 치즈 고양이`},{"id":`desk_09`,"kind":`desk`,"name":`미니 선풍기`,"line":`열 오를 때 제일 약한 바람으로`,"grade":`C`,"get":`free`,"price":0,"how":`버럭 부장님 첫 퇴근`,"art":`연하늘색 탁상용 작은 선풍기, 리본이 살랑거림`},{"id":`desk_10`,"kind":`desk`,"name":`귤 탑`,"line":`층마다 표정이 그려진 귤 다섯 개`,"grade":`A`,"get":`free`,"price":0,"how":`금요일 퇴근 5회`,"art":`귀여운 점눈이 그려진 귤 다섯 개가 탑처럼 쌓임`},{"id":`desk_11`,"kind":`desk`,"name":`가족 사진틀`,"line":`보면 다섯 시엔 집에 가고 싶다`,"grade":`S`,"get":`free`,"price":0,"how":`대리 승진`,"art":`따뜻한 나무 액자, 웃는 아이와 강아지 실루엣`},{"id":`desk_12`,"kind":`desk`,"name":`종이학 한 병`,"line":`회의 짧은 주가 오길 빌며 접었다`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`유리병에 빼곡히 담긴 파스텔 종이학들`},{"id":`desk_13`,"kind":`desk`,"name":`미니 분수대`,"line":`물소리에 호통 소리가 반으로 준다`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`조약돌 위로 맑은 물이 흐르는 대나무 탁상 분수`},{"id":`desk_14`,"kind":`desk`,"name":`오르골 상자`,"line":`뚜껑 열면 여섯 시 종소리가 난다`,"grade":`B`,"get":`won`,"price":1100,"how":``,"art":`태엽 달린 작은 호두나무 오르골 상자`},{"id":`bub_01`,"kind":`bubble`,"name":`노란 접착쪽지`,"line":`모서리가 살짝 말려야 제맛이다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`오른쪽 아래가 살짝 들린 노란 사각 접착 메모지`},{"id":`bub_02`,"kind":`bubble`,"name":`찢은 공책장`,"line":`급하게 적었지만 진심은 또렷하다`,"grade":`B`,"get":`gold`,"price":1100,"how":``,"art":`스프링 자국이 왼쪽에 남은 줄 공책 찢은 종이`},{"id":`bub_03`,"kind":`bubble`,"name":`긴 영수증`,"line":`할 말 길어질수록 종이가 늘어난다`,"grade":`A`,"get":`gold`,"price":2e3,"how":``,"art":`톱니 끝이 위아래로 있는 길쭉한 흰 영수증 종이`},{"id":`bub_04`,"kind":`bubble`,"name":`택배 상자판`,"line":`상자 뜯어 굵은 펜으로 꾹 눌렀다`,"grade":`S`,"get":`gold`,"price":3e3,"how":``,"art":`투박하게 찢은 갈색 골판지 조각에 갈색 테이프`},{"id":`bub_05`,"kind":`bubble`,"name":`뭉게구름`,"line":`말은 둥글지만 핵심은 안 빠진다`,"grade":`B`,"get":`gem`,"price":140,"how":``,"art":`폭신폭신한 크림색 뭉게구름 모양 말풍선`},{"id":`bub_06`,"kind":`bubble`,"name":`신문 호외`,"line":`오늘의 속보, 드디어 정시 퇴근`,"grade":`S`,"get":`gem`,"price":360,"how":``,"art":`굵은 테두리와 붉은 머리띠가 있는 빈 신문 호외 판`},{"id":`bub_07`,"kind":`bubble`,"name":`칠판 조각`,"line":`분필 가루 날리며 또박또박 전한다`,"grade":`C`,"get":`free`,"price":0,"how":`속마음 10회 사용`,"art":`나무 테두리가 둘러진 짙은 청록색 작은 칠판`},{"id":`bub_08`,"kind":`bubble`,"name":`동네 현수막`,"line":`양쪽 끈으로 묶어 멀리서도 보인다`,"grade":`A`,"get":`free`,"price":0,"how":`정곡 15회 성공`,"art":`네 모서리에 노끈이 달린 흰 천 현수막 틀`},{"id":`bub_09`,"kind":`bubble`,"name":`손수건 쪽지`,"line":`네 귀퉁이 접어 얌전히 건넨다`,"grade":`S`,"get":`free`,"price":0,"how":`속마음 도감 25줄`,"art":`체크무늬 테두리가 있는 반듯하게 핀 면 손수건`},{"id":`bub_10`,"kind":`bubble`,"name":`목욕탕 바가지`,"line":`말이 둥글둥글 울려서 더 통쾌하다`,"grade":`B`,"get":`won`,"price":1100,"how":``,"art":`노란 플라스틱 목욕탕 바가지 모양 말풍선`},{"id":`bub_11`,"kind":`bubble`,"name":`자수 방석`,"line":`한 땀 한 땀 곱게 수놓은 한마디`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`꽃무늬 테두리와 네 귀 술이 달린 크림색 방석 틀`},{"id":`bub_12`,"kind":`bubble`,"name":`영화 슬레이트`,"line":`딱 소리 나면 오늘 하루도 끝`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`위쪽에 줄무늬 막대가 달린 손그림 영화 슬레이트 틀`},{"id":`stp_01`,"kind":`stamp`,"name":`감자 도장`,"line":`투박하게 파도 찍으면 제일 정겹다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`반 자른 감자에 별 모양을 칼로 투박하게 판 도장`},{"id":`stp_02`,"kind":`stamp`,"name":`고양이 발바닥`,"line":`말랑한 젤리 자국이 꾹 남는다`,"grade":`S`,"get":`gold`,"price":3100,"how":``,"art":`산호빛 잉크로 찍힌 통통한 고양이 발바닥 자국`},{"id":`stp_03`,"kind":`stamp`,"name":`무 도장`,"line":`시원하게 쾅 찍으면 속이 풀린다`,"grade":`B`,"get":`gold`,"price":1100,"how":``,"art":`동그란 무 단면에 웃는 얼굴을 새긴 주황빛 도장`},{"id":`stp_04`,"kind":`stamp`,"name":`커피잔 자국`,"line":`서류 모서리의 둥근 링이 훈장이다`,"grade":`A`,"get":`gold`,"price":1900,"how":``,"art":`종이 위에 동그랗게 남은 따뜻한 갈색 커피 링 자국`},{"id":`stp_05`,"kind":`stamp`,"name":`붓글씨 원`,"line":`먹물 뚝 떨어지게 크게 한 바퀴`,"grade":`A`,"get":`gem`,"price":210,"how":``,"art":`굵은 먹선으로 힘차게 그은 둥근 붓글씨 원 자국`},{"id":`stp_06`,"kind":`stamp`,"name":`붕어빵 자국`,"line":`오늘도 바삭하게 구워 낸 하루`,"grade":`S`,"get":`gem`,"price":350,"how":``,"art":`황토빛 잉크로 또렷하게 찍힌 통통한 붕어빵 문양`},{"id":`stp_07`,"kind":`stamp`,"name":`참잘했어요 별`,"line":`어른도 하루 끝엔 이 도장이 좋다`,"grade":`B`,"get":`free`,"price":0,"how":`첫 주 완료`,"art":WORD2(`붉은 인주로 찍힌 둥근 테두리 안 오각 별 도장`)},{"id":`stp_08`,"kind":`stamp`,"name":`고슴도치 꾹`,"line":`가시 조심하며 살짝 찍어 준다`,"grade":`A`,"get":`free`,"price":0,"how":`고슴도치와 퇴근 5회`,"art":`작은 고슴도치 얼굴이 동그랗게 찍히는 붉은 도장`},{"id":`stp_09`,"kind":`stamp`,"name":`해님 도장`,"line":`오늘 몫은 다 했다는 따뜻한 표시`,"grade":`S`,"get":`free`,"price":0,"how":`팀장 승진`,"art":`웃는 눈의 둥근 해님이 붉은 주황색으로 찍힌 자국`},{"id":`stp_10`,"kind":`stamp`,"name":`뽀뽀 자국`,"line":`강아지가 퇴근 축하로 꾹 찍었다`,"grade":`B`,"get":`won`,"price":1100,"how":``,"art":`부드러운 산호빛 작은 코와 입술 자국 도장`},{"id":`stp_11`,"kind":`stamp`,"name":`밀랍 봉인`,"line":`오늘 업무는 여기서 영원히 봉인`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`네잎클로버가 눌린 붉은 밀랍 왁스 봉인 자국`},{"id":`stp_12`,"kind":`stamp`,"name":`불꽃 놀이`,"line":`종이 위에서 조용히 팡 터진다`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`주황과 노랑 색판으로 번지는 납작한 폭죽 도장`},{"id":`lap_01`,"kind":`laptop`,"name":`살짝 덮기`,"line":`소리 없이 덮어야 아무도 못 본다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`양손 끝으로 조심조심 소리 안 나게 덮개를 닫는 모습`},{"id":`lap_02`,"kind":`laptop`,"name":`호쾌한 쾅`,"line":`복도 끝까지 퇴근 소식이 퍼진다`,"grade":`B`,"get":`gold`,"price":1300,"how":``,"art":`한 손바닥으로 덮개를 시원하게 탁 내려치는 동작`},{"id":`lap_03`,"kind":`laptop`,"name":`고양이 덮개`,"line":`고양이가 털썩 앉아 저절로 닫힌다`,"grade":`S`,"get":`gold`,"price":3500,"how":``,"art":`치즈 고양이가 노트북 덮개 위에 털썩 올라앉아 닫힘`},{"id":`lap_04`,"kind":`laptop`,"name":`팔꿈치 툭`,"line":`양손엔 이미 가방과 컵이 가득하다`,"grade":`A`,"get":`gold`,"price":2100,"how":``,"art":`양손에 짐을 든 채 팔꿈치로 덮개를 툭 밀어 닫음`},{"id":`lap_05`,"kind":`laptop`,"name":`발끝 슬쩍`,"line":`책상 밑에서 조용히 묘기 한 번`,"grade":`A`,"get":`gem`,"price":230,"how":``,"art":`구두 앞코를 쓱 올려 덮개를 우아하게 닫는 코믹 동작`},{"id":`lap_06`,"kind":`laptop`,"name":`두 손 합장`,"line":`오늘도 버텨 줘서 고맙다고 인사`,"grade":`B`,"get":`gem`,"price":150,"how":``,"art":`덮개를 닫은 뒤 그 위에 두 손을 공손히 모으는 모습`},{"id":`lap_07`,"kind":`laptop`,"name":`달팽이 닫기`,"line":`천천히 닫혀도 여섯 시는 온다`,"grade":`B`,"get":`free`,"price":0,"how":`달팽이와 퇴근 5회`,"art":`우편함 달린 달팽이가 덮개 끝에 매달려 천천히 닫음`},{"id":`lap_08`,"kind":`laptop`,"name":`이불 덮어주기`,"line":`기계도 밤에는 푹 자야 내일 돈다`,"grade":`S`,"get":`free`,"price":0,"how":`20일차 도달`,"art":`노트북을 덮고 작은 체크 손수건을 이불처럼 덮어 줌`},{"id":`lap_09`,"kind":`laptop`,"name":`부채질 닫기`,"line":`바람 한 번 일으키며 우아하게 끝`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`접부채를 착 펴서 바람으로 덮개를 닫는 동작`},{"id":`lap_10`,"kind":`laptop`,"name":`거북이 눌러줌`,"line":`거북이가 앞발로 꾹 눌러 마무리`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`사원증 멘 거북이가 엉금 올라가 앞발로 꾹 닫아 줌`},{"id":`lan_01`,"kind":`lanyard`,"name":`볼펜 스프링줄`,"line":`쭉 늘어나 찍고 팅 되돌아온다`,"grade":`C`,"get":`gold`,"price":500,"how":``,"art":`투명 짙은 파랑 코일 스프링 줄에 둥근 사원증 틀`},{"id":`lan_02`,"kind":`lanyard`,"name":`빨간 털실줄`,"line":`목이 따갑지 않고 겨울엔 포근하다`,"grade":`B`,"get":`gold`,"price":1e3,"how":``,"art":`굵게 땋은 따뜻한 벽돌빛 털실 줄과 나무 틀`},{"id":`lan_03`,"kind":`lanyard`,"name":`신발끈 리본`,"line":`줄이 끊어져 운동화 끈을 묶었다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`크림색 납작 운동화 끈에 리본 매듭이 진 사원증`},{"id":`lan_04`,"kind":`lanyard`,"name":WORD2(`클립 사슬`),"line":`회의 시간에 하나씩 이은 걸작이다`,"grade":`S`,"get":`gold`,"price":3100,"how":``,"art":WORD2(`알록달록한 사무용 클립을 줄줄이 이어 만든 목걸이`)},{"id":`lan_05`,"kind":`lanyard`,"name":`김밥 틀`,"line":`점심시간마다 괜히 배가 고파진다`,"grade":`A`,"get":`gold`,"price":1800,"how":``,"art":`김밥 단면처럼 검은 김과 밥 테두리가 둘러진 틀`},{"id":`lan_06`,"kind":`lanyard`,"name":`붕어빵 케이스`,"line":`배 속에 사원증이 따뜻하게 들었다`,"grade":`A`,"get":`gold`,"price":2100,"how":``,"art":`노릇한 붕어빵 봉제 파우치 안에 사원증이 쏙 들어감`},{"id":`lan_07`,"kind":`lanyard`,"name":`젤리 곰 줄`,"line":`말랑말랑해서 출입문이 부드럽다`,"grade":`B`,"get":`gem`,"price":140,"how":``,"art":`노랑·산호·하늘 곰 젤리 구슬이 꿰인 줄과 틀`},{"id":`lan_08`,"kind":`lanyard`,"name":`민들레 꽃줄`,"line":`옥상 화단에서 엮어 온 봄 내음`,"grade":`A`,"get":`gem`,"price":220,"how":``,"art":`작은 노란 민들레와 풀잎으로 엮은 화관 모양 줄`},{"id":`lan_09`,"kind":`lanyard`,"name":`고래 꼬리 틀`,"line":`바다로 떠나고 싶은 날 걸고 온다`,"grade":`S`,"get":`gem`,"price":340,"how":``,"art":`하늘색 고래 꼬리 장식이 아래 달린 바다빛 틀`},{"id":`lan_10`,"kind":`lanyard`,"name":`종이 테이프틀`,"line":`종이 테이프로 네 변을 감쌌다`,"grade":`C`,"get":`free`,"price":0,"how":`첫 사건 완료`,"art":`노랑 체크 종이 테이프로 테두리를 붙인 소박한 틀`},{"id":`lan_11`,"kind":`lanyard`,"name":`나무 명패 틀`,"line":`결이 고와서 오래 쓸수록 정든다`,"grade":`B`,"get":`free`,"price":0,"how":`사원 승진`,"art":`따뜻한 밝은 원목으로 깎은 둥근 모서리 명패 틀`},{"id":`lan_12`,"kind":`lanyard`,"name":`달팽이 우편틀`,"line":`작은 파란 우편함이 옆에 달렸다`,"grade":`A`,"get":`free`,"price":0,"how":`도감 15칸 채우기`,"art":`달팽이 집처럼 옆에 미니 파란 우편함이 붙은 틀`},{"id":`lan_13`,"kind":`lanyard`,"name":`황금 벼이삭`,"line":`올해 수확은 정시 퇴근뿐이다`,"grade":`S`,"get":`free`,"price":0,"how":`본부장 승진`,"art":`따뜻한 겨자빛 벼이삭 무늬가 새겨진 매듭 줄과 틀`},{"id":`lan_14`,"kind":`lanyard`,"name":`식빵 토스트틀`,"line":`버터 한 조각이 모서리에 얹혔다`,"grade":`B`,"get":`won`,"price":1100,"how":``,"art":`구운 식빵 모양 틀 위에 네모난 버터 조각 장식`},{"id":`lan_15`,"kind":`lanyard`,"name":`자개 꽃 틀`,"line":`전통 장롱처럼 은은하게 빛난다`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`짙은 남색 바탕에 소박한 크림색 매화 꽃무늬 틀`},{"id":`lan_16`,"kind":`lanyard`,"name":`미니 카메라줄`,"line":`오늘 웃은 순간만 조용히 찍는다`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`작은 필름 카메라 모양 틀과 굵은 천 어깨끈`},{"id":`pet_01`,"kind":`pet_outfit`,"name":`노란 우비`,"line":`비 안 와도 귀여워서 매일 입는다`,"grade":`B`,"get":`gold`,"price":1100,"how":``,"art":`모자 달린 샛노란 비옷과 작은 단추 둘`},{"id":`pet_02`,"kind":`pet_outfit`,"name":`빨간 넥타이`,"line":`작은 몸에 넥타이가 땅에 닿는다`,"grade":`C`,"get":`gold`,"price":600,"how":``,"art":`하얀 셔츠 깃에 큼직한 빨간 줄무늬 넥타이`},{"id":`pet_03`,"kind":`pet_outfit`,"name":`종이배 모자`,"line":`신문지로 접어 씌우니 선장 같다`,"grade":`C`,"get":`gold`,"price":500,"how":``,"art":`크림색 종이로 접은 작은 삼각 종이배 모자`},{"id":`pet_04`,"kind":`pet_outfit`,"name":`양머리 수건`,"line":`목욕탕 다녀온 듯 개운해 보인다`,"grade":`A`,"get":`gold`,"price":1900,"how":``,"art":`양쪽을 동그랗게 말아 올린 크림색 면수건 양머리`},{"id":`pet_05`,"kind":`pet_outfit`,"name":`귤 꼭지 모자`,"line":`가만 앉아 있으면 귤과 안 구별됨`,"grade":`S`,"get":`gold`,"price":3200,"how":``,"art":`주황색 털모자 위에 연두색 잎사귀 꼭지가 톡`},{"id":`pet_06`,"kind":`pet_outfit`,"name":`체크 앞치마`,"line":`탕비실 커피는 이제 내 담당이다`,"grade":`B`,"get":`gold`,"price":1200,"how":``,"art":`베이지 체크무늬 앞치마, 앞주머니에 작은 숟가락`},{"id":`pet_07`,"kind":`pet_outfit`,"name":`까만 선글라스`,"line":`실내에서도 눈부시다고 안 벗는다`,"grade":`B`,"get":`gem`,"price":130,"how":``,"art":`작고 둥근 까만 테 선글라스, 코에 살짝 걸침`},{"id":`pet_08`,"kind":`pet_outfit`,"name":`산타 모자`,"line":`한여름에도 선물 줄 마음은 진심`,"grade":`A`,"get":`gem`,"price":220,"how":``,"art":`하얀 방울이 옆으로 축 늘어진 빨간 산타 모자`},{"id":`pet_09`,"kind":`pet_outfit`,"name":`수면 안대`,"line":`이마에 올리면 야근 끝났다는 뜻`,"grade":`A`,"get":`gem`,"price":200,"how":``,"art":`감은 눈이 그려진 푹신한 하늘색 수면 안대`},{"id":`pet_10`,"kind":`pet_outfit`,"name":`탐정 모자`,"line":`사라진 탕비실 과자를 꼭 찾는다`,"grade":`S`,"get":`gem`,"price":350,"how":``,"art":`갈색 체크 사냥모자와 작은 돋보기 목걸이`},{"id":`pet_11`,"kind":`pet_outfit`,"name":`노란 안전모`,"line":`두더지가 빌려 준 안전 제일 모자`,"grade":`C`,"get":`free`,"price":0,"how":`두더지와 첫 퇴근`,"art":`둥근 노란색 플라스틱 안전모와 턱끈`},{"id":`pet_12`,"kind":`pet_outfit`,"name":`빨간 목도리`,"line":`찬 바람 불면 목을 두 바퀴 감음`,"grade":`B`,"get":`free`,"price":0,"how":`겨울 장면 1회 보기`,"art":`끝에 술이 달린 따뜻한 벽돌빛 털목도리`},{"id":`pet_13`,"kind":`pet_outfit`,"name":`미니 백팩`,"line":`가방 안엔 비상용 도토리 두 알`,"grade":`A`,"get":`free`,"price":0,"how":`동료 4마리 모으기`,"art":`베이지 천 미니 배낭, 작은 주머니가 볼록`},{"id":`pet_14`,"kind":`pet_outfit`,"name":`종이 왕관`,"line":`오늘 제일 수고한 동료에게 씌운다`,"grade":`S`,"get":`free`,"price":0,"how":`동료 8마리 모두 모으기`,"art":`겨자빛 색종이를 오려 테이프로 붙인 삐뚤한 왕관`},{"id":`pet_15`,"kind":`pet_outfit`,"name":`줄무늬 잠옷`,"line":`출근하자마자 집에 갈 준비 완료`,"grade":`B`,"get":`won`,"price":1100,"how":``,"art":`하늘색과 크림색 세로 줄무늬 단추 잠옷 상의`},{"id":`pet_16`,"kind":`pet_outfit`,"name":`요리사 모자`,"line":`점심 메뉴 고를 때만 쓰고 나온다`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`봉긋하게 부풀어 오른 하얀 주름 요리사 모자`},{"id":`pet_17`,"kind":`pet_outfit`,"name":`한복 조끼`,"line":`명절 아니어도 어른께 예쁨 받는다`,"grade":`A`,"get":`won`,"price":2200,"how":``,"art":`하늘색 털배자 조끼에 빨간 매듭 고름`},{"id":`pet_18`,"kind":`pet_outfit`,"name":`우주 헬멧`,"line":`회의 소리가 멀리서 들려서 평온함`,"grade":`S`,"get":`won`,"price":3300,"how":``,"art":`동그란 투명 어항 같은 흰 테두리 우주 헬멧`}],"weird":[{"id":`weird_01`,"name":`부장님이 버린 화분`,"line":`물 한 번 줬더니 잎이 벌떡 섰다`,"gold":180,"book":`관심만 조금 줘도 살아나는 건 화분만이 아니다.`},{"id":`weird_02`,"name":`반쯤 먹은 도넛`,"line":`누가 회의 불려 가다 두고 간 흔적`,"gold":150,"book":`설탕 가루가 아직 바삭한 걸 보니 급했던 모양이다.`},{"id":`weird_03`,"name":`누군가의 연차 신청서`,"line":`사유 칸에 그냥 쉼표 하나만 적혔다`,"gold":220,"book":`쉼표 하나만큼의 숨 고르기가 제일 간절한 날이 있다.`},{"id":`weird_04`,"name":`주인 없는 투명 우산`,"line":`비 오는 날마다 숫자가 늘어나는 신비`,"gold":140,"book":`손잡이에 붙은 테이프 색으로 주인을 짐작해 본다.`},{"id":`weird_05`,"name":`3년 된 손 소독제`,"line":`눌러도 쉭 소리만 나고 용기가 끈적하다`,"gold":120,"book":`서랍 맨 안쪽에서 지층처럼 발견된 시절의 기록.`},{"id":`weird_06`,"name":`뚜껑 없는 보드마카`,"line":`회의실 바닥에서 굴러다녀도 잉크가 남음`,"gold":130,"book":`끝까지 버티는 걸 보면 동질감이 살짝 든다.`},{"id":`weird_07`,"name":WORD2(`말라붙은 인주`),"line":`힘껏 눌러야 겨우 붉은 기가 묻는다`,"gold":160,"book":`오래된 도장만큼 손때가 반질반질하다.`},{"id":`weird_08`,"name":`심 빠진 스테이플러`,"line":`철컥 소리만 경쾌하고 종이는 안 찍힌다`,"gold":140,"book":`겉보기엔 멀쩡한데 속이 비어 있는 월요일 같다.`},{"id":`weird_09`,"name":`이름 없는 머그컵`,"line":`탕비실 구석에서 사 년째 자리를 지킴`,"gold":190,"book":`아무도 안 쓰지만 버리면 왠지 서운한 터줏대감.`},{"id":`weird_10`,"name":`한쪽뿐인 구멍 슬리퍼`,"line":`나머지 한 짝은 탕비실에 있다는 소문`,"gold":160,"book":`사무실 실내화에도 잃어버린 반쪽의 서사가 있다.`},{"id":`weird_11`,"name":`2019년 탁상 달력`,"line":`달만 맞으면 아직 쓸 수 있다고 우김`,"gold":150,"book":`요일은 안 맞아도 숫자는 여전히 예쁘다.`},{"id":`weird_12`,"name":`꼬여 버린 전화선`,"line":`풀려다 보니 매듭이 예술 작품이 됐다`,"gold":170,"book":`아무도 못 푸는 채로 평화롭게 공존하기로 했다.`},{"id":`weird_13`,"name":`비밀번호 적은 쪽지`,"line":`별표 네 개만 그려져 있어 아무도 모름`,"gold":210,"book":`보안 의식과 건망증이 완벽하게 화해한 결과.`},{"id":`weird_14`,"name":`안 나오는 빨간 볼펜`,"line":`낙서할 땐 잘 나오고 서명할 때만 멈춤`,"gold":120,"book":`종이 모서리에 동그라미 열 번 그리면 마음을 연다.`},{"id":`weird_15`,"name":`얼음만 남은 커피컵`,"line":`녹기 전에 한 모금 더 마실 수 있다`,"gold":130,"book":`오후 세 시, 책상 위에서 제일 오래 버티는 친구.`},{"id":`weird_16`,"name":`접힌 비상구 안내도`,"line":WORD2(`퇴근할 때 제일 빠른 길에 형광펜 칠함`),"gold":240,"book":`계단 두 칸씩 내려가는 지름길이 표시돼 있다.`},{"id":`weird_17`,"name":`정체불명 열쇠 꾸러미`,"line":`어느 서랍 열쇠인지 아는 사람이 없다`,"gold":200,"book":`가끔 열어 보고 싶지만 안 열려도 평화롭다.`},{"id":`weird_18`,"name":`고무줄 공`,"line":`도시락 고무줄을 석 달 모으니 야구공`,"gold":180,"book":`점심시간마다 조금씩 커진 뿌듯한 땀의 결정체.`},{"id":`weird_19`,"name":`뒤집힌 마우스패드`,"line":`오래 써서 앞보다 뒤가 더 잘 미끄러짐`,"gold":140,"book":`뒤집어 보니 새것 같아 괜히 기분이 좋아졌다.`},{"id":`weird_20`,"name":`찌그러진 명함통`,"line":`명함 대신 동네 중국집 쿠폰이 가득하다`,"gold":190,"book":`열 장 모으면 탕수육이라 명함보다 귀하게 다룬다.`},{"id":`weird_21`,"name":`사탕 껍질만 든 병`,"line":`하나쯤 남았겠지 하고 매일 흔들어 봄`,"gold":120,"book":`바닥에 박하 향기만 아련하게 남아 있다.`},{"id":`weird_22`,"name":`꺾인 넥타이 핀`,"line":`회식 날 노래 부르다 살짝 휘어졌다`,"gold":170,"book":`휘어진 각도가 오히려 개성처럼 보인다.`},{"id":`weird_23`,"name":`미니 가습기`,"line":`김은 안 나오고 무드등만 성실히 켜짐`,"gold":230,"book":`건조함은 못 잡아도 책상 분위기는 살려 준다.`},{"id":`weird_24`,"name":`노란 봉지 커피 묶음`,"line":`서랍을 열면 언제나 든든한 황금빛`,"gold":160,"book":`한 봉지 건네면 어색한 사이도 금세 풀린다.`},{"id":`weird_25`,"name":`구겨진 회의록 뭉치`,"line":`결론은 다음 주에 다시 보기로 했다`,"gold":150,"book":`두 시간의 열정이 종이 공 하나로 요약됐다.`},{"id":`weird_26`,"name":`부러진 구두주걱`,"line":`짧아져서 호주머니에 쏙 들어가게 됨`,"gold":130,"book":`불편함이 휴대성으로 바뀐 기적의 사무 용품.`},{"id":`weird_27`,"name":`초록색 지압 슬리퍼`,"line":`세 걸음 걸으면 잠이 확 깨는 마법`,"gold":220,"book":`오후 두 시 졸음 앞에서는 커피보다 정직하다.`},{"id":`weird_28`,"name":`배터리 없는 계산기`,"line":`창가 햇빛에 대야 숫자가 겨우 뜬다`,"gold":180,"book":`햇살 좋은 날만 일하는 낭만적인 계산기.`},{"id":`weird_29`,"name":`누군가의 텀블러 뚜껑`,"line":`몸통은 없고 뚜껑만 선반 위에 덩그러니`,"gold":120,"book":`언젠가 짝을 만나면 꼭 다시 합체하길 빈다.`},{"id":`weird_30`,"name":`비상용 칫솔 세트`,"line":`치약이 종이처럼 얇아져도 한 번 더 나옴`,"gold":150,"book":`끝까지 짜내는 법을 회사에서 배웠다.`},{"id":`weird_31`,"name":`한 장 남은 휴지갑`,"line":`뽑으면 끝이라 아무도 먼저 못 뽑는다`,"gold":140,"book":`마지막 한 장 앞에서는 모두가 양보왕이 된다.`},{"id":`weird_32`,"name":`말린 귤껍질`,"line":`겨울 내내 책상 옆에서 은은한 향을 냄`,"gold":130,"book":`작은 귤 하나가 오후의 공기를 바꿔 놓았다.`},{"id":`weird_33`,"name":`종이컵 전화기`,"line":`옆자리 대리와 실로 연결해 둔 비밀선`,"gold":210,"book":`메신저보다 느리지만 웃음소리는 그대로 들린다.`},{"id":`weird_34`,"name":`사라진 13층 버튼`,"line":`공사 때 남았다는 둥근 플라스틱 단추`,"gold":260,"book":`누르면 비밀 휴게실로 갈 것 같은 기분이 든다.`},{"id":`weird_35`,"name":`테이프 감은 의자 팔걸이`,"line":`해져서 감았는데 오히려 폭신해졌다`,"gold":160,"book":`오래 앉아 버틴 세월이 겹겹이 감겨 있다.`},{"id":`weird_36`,"name":`안 맞는 멀티탭`,"line":`구멍 여섯 중 둘만 꽂히는 까다로운 성격`,"gold":180,"book":`어느 구멍이 되는지 아는 사람은 고참 대우를 받는다.`},{"id":`weird_37`,"name":`빈 과자 선물 상자`,"line":`속은 비었는데 리본이 아까워 못 버림`,"gold":140,"book":WORD2(`결국 안에는 케이블과 클립이 가득 찼다.`)},{"id":`weird_38`,"name":`지워진 화이트보드 지우개`,"line":`닦을수록 보드가 회색으로 물드는 신비`,"gold":150,"book":`그래도 털어 쓰면 한 달은 더 간다.`},{"id":`weird_39`,"name":`접어 둔 종이학`,"line":`야근하던 밤 누군가 모니터 위에 올려둠`,"gold":250,"book":`말없이 놓인 작은 응원 하나가 밤을 덜 춥게 했다.`},{"id":`weird_40`,"name":`미지근한 보리차 병`,"line":`냉장고 맨 뒤에서 조용히 겨울잠을 잠`,"gold":130,"book":`한 모금 마시니 할머니 집 여름날이 스친다.`},{"id":`weird_41`,"name":WORD2(`클립 백 개 뭉치`),"line":`자석에 붙어 고슴도치처럼 뭉쳐 있다`,"gold":170,"book":`하나만 떼려다 스무 개가 딸려 나오는 재미.`},{"id":`weird_42`,"name":`방석 밑 비상금`,"line":`오백 원 동전 셋이 나란히 숨어 있었다`,"gold":300,"book":`어제의 내가 오늘의 나에게 남긴 붕어빵 값.`},{"id":`weird_43`,"name":`덜 마른 수정테이프`,"line":`그으면 반쯤 뜯어져 성격 시험을 한다`,"gold":140,"book":`숨 참고 천천히 그으면 가끔 완벽하게 붙는다.`},{"id":`weird_44`,"name":`사원증 옛날 사진`,"line":`입사 첫날 눈이 지금보다 두 배로 크다`,"gold":280,"book":`다크서클은 늘었지만 웃는 여유도 같이 늘었다.`},{"id":`weird_45`,"name":`고장 난 탁상시계`,"line":`바늘이 여섯 시 정각에서 멈춰 행복함`,"gold":320,"book":`고치지 않고 그대로 두니 볼 때마다 마음이 편하다.`},{"id":`weird_46`,"name":`짜투리 포장끈`,"line":`손톱으로 긁으면 동글동글 말리는 재미`,"gold":120,"book":`생각이 막힐 때 한 번 말아 보면 머리가 풀린다.`},{"id":`weird_47`,"name":`남겨 둔 젓가락 한 짝`,"line":`언젠가 쓸 날이 올 거라며 서랍에 보관`,"gold":110,"book":`어느새 서랍 안에 한 짝짜리가 다섯 개 모였다.`},{"id":`weird_48`,"name":`작은 손거울`,"line":`회의 전 치아에 고춧가루 없는지 확인용`,"gold":160,"book":`가끔 내 표정이 너무 굳었나 슬쩍 점검한다.`},{"id":`weird_49`,"name":`줄 끊어진 목걸이 줄`,"line":`묶어서 쓰니 길이가 딱 가슴께에 맞다`,"gold":130,"book":`짧아져서 출입문 찍을 때마다 고개를 꾸벅 숙인다.`},{"id":`weird_50`,"name":`낙서된 이면지 묶음`,"line":`구석마다 고양이 발바닥이 그려져 있다`,"gold":190,"book":`전화 통화가 길어질수록 고양이 숫자가 늘었다.`},{"id":`weird_51`,"name":`식어 버린 핫팩`,"line":`흔들어도 안 따뜻하지만 손에 쥐기 좋음`,"gold":140,"book":`겨울 출근길을 함께 건넌 작은 모래주머니.`},{"id":`weird_52`,"name":`동료가 준 박하사탕`,"line":`힘든 회의 끝날 때 손에 쥐여 준 한 알`,"gold":240,"book":`화한 향기 뒤에 남는 건 사탕보다 다정함이었다.`},{"id":`weird_53`,"name":`미니 각도기`,"line":`왜 서랍에 있는지 모르지만 버리기 아까움`,"gold":150,"book":`가끔 모니터 기울기를 재는 데 진지하게 쓴다.`},{"id":`weird_54`,"name":`종이 가방 모음`,"line":`큰 가방 안에 작은 가방이 일곱 개 겹침`,"gold":170,"book":`누가 짐 챙길 때 꺼내 주면 영웅이 된다.`},{"id":`weird_55`,"name":`무늬 지워진 키캡`,"line":`어느 글자였는지 손가락만 기억한다`,"gold":210,"book":`보지 않고도 치는 걸 보니 제법 익숙해졌다.`},{"id":`weird_56`,"name":`옥상에서 주운 단풍잎`,"line":`공책 사이에 끼워 두니 가을이 남았다`,"gold":260,"book":`잠깐 바람 쐬러 나갔던 십 분의 기념품.`},{"id":`weird_57`,"name":`비상용 바느질 통`,"line":`단추 떨어졌을 때 팀 전체를 구한 영웅`,"gold":200,"book":`실 색깔은 달라도 일단 달아 두면 든든하다.`},{"id":`weird_58`,"name":`소리 나는 뽁뽁이`,"line":`열 알만 남겨 둔 소중한 마음 진정제`,"gold":180,"book":`톡, 톡 터뜨리다 보면 한숨이 웃음으로 바뀐다.`},{"id":`weird_59`,"name":`수상한 USB 하나`,"line":`꽂아 보니 빈 폴더만 세 겹 들어 있다`,"gold":220,"book":`비어 있어서 오히려 제일 안전한 저장 장치.`},{"id":`weird_60`,"name":`여섯 시 알람 쪽지`,"line":`모니터 귀퉁이에 작게 붙인 오늘의 약속`,"gold":350,"book":`오늘도 잊지 않고 꼭 제시간에 가기로 했다.`}],"talk":[{"id":`talk_01`,"when":`enter`,"who":`매점 주인`,"line":`어서 와요. 구경만 해도 자리값은 안 받아요.`},{"id":`talk_02`,"when":`enter`,"who":`매점 주인`,"line":`문 종소리 반갑네요. 잠깐 숨 좀 돌리고 가요.`},{"id":`talk_03`,"when":`enter`,"who":`매점 주인`,"line":`오늘 선반 새로 닦아 뒀어요. 천천히 둘러봐요.`},{"id":`talk_04`,"when":`enter`,"who":`매점 주인`,"line":`아, 오셨네요. 따뜻한 보리차 한 잔 먼저 드릴까요?`},{"id":`talk_05`,"when":`enter`,"who":`다람쥐`,"line":`어, 왔다! 저 선반 맨 위 도토리 모양 봤어?`},{"id":`talk_06`,"when":`enter`,"who":`거북이`,"line":`천천히 들어와. 나도 방금 문턱을 넘었어.`},{"id":`talk_07`,"when":`enter`,"who":`병아리`,"line":`까치발 들면 윗칸까지 다 보여! 같이 보자.`},{"id":`talk_08`,"when":`enter`,"who":`달팽이`,"line":`오늘 구경할 게 많아서 집째로 눌러앉았어.`},{"id":`talk_09`,"when":`enter`,"who":`고슴도치`,"line":`좁아도 가시 접고 있으니까 편하게 지나가.`},{"id":`talk_10`,"when":`enter`,"who":`미어캣`,"line":`아까 들어온 이상한 물건이 저쪽 구석에 있대.`},{"id":`talk_11`,"when":`buy`,"who":`매점 주인`,"line":`안목이 좋으시네. 오늘 퇴근길이 한결 가볍겠어요.`},{"id":`talk_12`,"when":`buy`,"who":`매점 주인`,"line":`종이봉투에 곱게 담아 드릴게요. 손잡이 안 끊어지게.`},{"id":`talk_13`,"when":`buy`,"who":`매점 주인`,"line":`이거 고르실 줄 알았어요. 딱 어울려요.`},{"id":`talk_14`,"when":`buy`,"who":`매점 주인`,"line":`고마워요. 영수증엔 사탕 하나 그려 드렸어요.`},{"id":`talk_15`,"when":`buy`,"who":`매점 주인`,"line":`잘 고르셨어요. 쓰는 날마다 한 번씩 웃으시길.`},{"id":`talk_16`,"when":`buy`,"who":`다람쥐`,"line":`우와, 그거 나도 볼 때마다 탐났는데! 잘 썼으면.`},{"id":`talk_17`,"when":`buy`,"who":`부엉이`,"line":`오래오래 아껴 쓸 물건을 골랐네. 멋진 선택이야.`},{"id":`talk_18`,"when":`buy`,"who":`두더지`,"line":`무거우면 내가 땅 밑으로 집까지 배달해 줄까?`},{"id":`talk_19`,"when":`buy`,"who":`개미`,"line":`봉투 한쪽은 내가 들게. 같이 가면 가볍지.`},{"id":`talk_20`,"when":`buy`,"who":`거북이`,"line":`그거 들고 퇴근하는 모습 벌써 귀엽네.`},{"id":`talk_21`,"when":`leave_empty`,"who":`매점 주인`,"line":`빈손이면 어때요. 눈요기만 하고 가도 반가워요.`},{"id":`talk_22`,"when":`leave_empty`,"who":`매점 주인`,"line":`잘 보셨어요? 안 사도 괜찮아요, 박하사탕 하나 챙겨요.`},{"id":`talk_23`,"when":`leave_empty`,"who":`매점 주인`,"line":`다음에 또 들러요. 문은 늘 열려 있어요.`},{"id":`talk_24`,"when":`leave_empty`,"who":`매점 주인`,"line":`오늘은 그냥 구경하는 날이죠. 조심히 돌아가요.`},{"id":`talk_25`,"when":`leave_empty`,"who":`매점 주인`,"line":`물건은 도망 안 가요. 마음 편할 때 또 봐요.`},{"id":`talk_26`,"when":`leave_empty`,"who":`거북이`,"line":`나도 사흘째 구경만 하는 중이야. 천천히 골라도 돼.`},{"id":`talk_27`,"when":`leave_empty`,"who":`달팽이`,"line":`안 사고 나가도 주인아저씨가 늘 웃어 줘서 좋아.`},{"id":`talk_28`,"when":`leave_empty`,"who":`고슴도치`,"line":`구경만 하고 나가도 기분 전환은 확실히 되지?`},{"id":`talk_29`,"when":`leave_empty`,"who":`다람쥐`,"line":`나도 빈 바구니야. 내일 또 같이 구경 오자.`},{"id":`talk_30`,"when":`leave_empty`,"who":`부엉이`,"line":`지갑을 지킨 것도 오늘 잘한 일 중 하나야.`},{"id":`talk_31`,"when":`return`,"who":`매점 주인`,"line":`오랜만이에요! 푹 쉬다 오셨어요? 얼굴이 밝네요.`},{"id":`talk_32`,"when":`return`,"who":`매점 주인`,"line":`반가워요. 그동안 자리 따뜻하게 데워 두고 있었어요.`},{"id":`talk_33`,"when":`return`,"who":`매점 주인`,"line":`어이구, 오랜만에 종소리가 울리네. 차부터 한 잔해요.`},{"id":`talk_34`,"when":`return`,"who":`매점 주인`,"line":`잘 지내셨어요? 바쁠 땐 쉬다 오는 게 제일이에요.`},{"id":`talk_35`,"when":`return`,"who":`다람쥐`,"line":`와, 오랜만이야! 그동안 재미난 소품이 꽤 늘었어.`},{"id":`talk_36`,"when":`return`,"who":`거북이`,"line":`오랜만이야. 난 딱 두 걸음 옮긴 참이니까 늦지 않았어.`},{"id":`talk_37`,"when":`return`,"who":`두더지`,"line":`쉬고 왔구나! 잘 쉬어야 내일 땅도 잘 파지.`},{"id":`talk_38`,"when":`return`,"who":`달팽이`,"line":`보고 싶었어. 우편함에 안부 엽서 넣어 둘 뻔했잖아.`},{"id":`talk_39`,"when":`return`,"who":`미어캣`,"line":`돌아온 김에 편하게 둘러봐. 달라진 게 있나 찾아보게.`},{"id":`talk_40`,"when":`return`,"who":`개미`,"line":`오랜만에 보니 반갑다. 오늘도 무리하지 말고 쉬엄쉬엄.`},{"id":`talk_41`,"when":`payday`,"who":`매점 주인`,"line":`월급날이시죠? 오늘은 마음껏 웃는 날이에요.`},{"id":`talk_42`,"when":`payday`,"who":`매점 주인`,"line":`수고 많았어요. 맛있는 저녁 꼭 챙겨 드세요.`},{"id":`talk_43`,"when":`payday`,"who":`매점 주인`,"line":`통장 스쳐 가기 전에 작은 기쁨 하나쯤은 괜찮죠.`},{"id":`talk_44`,"when":`payday`,"who":`매점 주인`,"line":`한 달 버틴 보람이 있네요. 축하해요, 정말.`},{"id":`talk_45`,"when":`payday`,"who":`다람쥐`,"line":`월급날이래! 오늘은 붕어빵 두 마리 먹어도 되는 날이지?`},{"id":`talk_46`,"when":`payday`,"who":`미어캣`,"line":`카드값이 문밖에 줄 서 있기 전에 잠깐만 즐기자.`},{"id":`talk_47`,"when":`payday`,"who":`개미`,"line":`열심히 모았으니 오늘은 발걸음이 두 배로 가볍네.`},{"id":`talk_48`,"when":`payday`,"who":`거북이`,"line":`월급날엔 걸음이 살짝 빨라지더라. 나도 오늘만.`},{"id":`talk_49`,"when":`payday`,"who":`고슴도치`,"line":`오늘만큼은 가시 내려놓고 푹신하게 쉬어도 돼.`},{"id":`talk_50`,"when":`payday`,"who":`부엉이`,"line":`한 달 동안 고생했어. 스스로에게 작은 상을 줘도 좋아.`},{"id":`talk_51`,"when":`late_night`,"who":`매점 주인`,"line":`이 밤까지 고생했어요. 불 켜 두고 기다렸어요.`},{"id":`talk_52`,"when":`late_night`,"who":`매점 주인`,"line":`밤공기가 차네요. 따뜻한 유자차 한 컵 놓고 갈게요.`},{"id":`talk_53`,"when":`late_night`,"who":`매점 주인`,"line":`오늘은 여기까지 해요. 나머지는 내일 해가 해결할 거예요.`},{"id":`talk_54`,"when":`late_night`,"who":`매점 주인`,"line":`늦은 밤엔 조용해서 좋죠. 쉬다 막차 전에 가요.`},{"id":`talk_55`,"when":`late_night`,"who":`부엉이`,"line":`밤엔 내가 제일 멀쩡해. 집 앞까지 같이 걸어 줄까?`},{"id":`talk_56`,"when":`late_night`,"who":`고슴도치`,"line":`늦게까지 수고했어. 집에 가면 바로 이불 속으로.`},{"id":`talk_57`,"when":`late_night`,"who":`달팽이`,"line":`밤길은 조용해서 좋아. 가로등 밑으로 천천히 가자.`},{"id":`talk_58`,"when":`late_night`,"who":`두더지`,"line":`야근 끝났으면 안전모 벗고 이제 푹 자야지.`},{"id":`talk_59`,"when":`late_night`,"who":`거북이`,"line":`아직 불 켜진 창이 여기뿐이네. 이제 우리도 끄고 가자.`},{"id":`talk_60`,"when":`late_night`,"who":`매점 주인`,"line":`잘 버텼어요. 문 닫기 전에 얼굴 봐서 다행이에요.`}]};(()=>{"use strict";if(window.SHOP3)return;const e=`#342520`;const t=`stroke="${e}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;const n=()=>typeof S!==`undefined`?S:window.S;const r=e=>Math.round(Number(e)||0).toLocaleString(`ko-KR`);const i=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const a=e=>{try{window.SND?.fx?.(e)}catch{}};const o=e=>{try{if(typeof toast===`function`)toast(e);else window.toast?.(e)}catch{}};const s=()=>{try{if(typeof ui===`function`)ui();else window.ui?.()}catch{}};const c=(e=`shop3`)=>{try{window.SAVE?.touch?.(e);window.SAVE?.save?.(e)}catch{}};const l=()=>(window.OPEN?.day?OPEN.day():n()?.shop?.day||1)|0;function u(){const e=n();if(!e)return{day:1,refreshed:false,adFree:false,boughtToday:{},ownedCos:[],equip:{},weirdBook:[]};if(!e.shop3||typeof e.shop3!==`object`||Array.isArray(e.shop3)){e.shop3={day:l(),refreshed:false,adFree:false,boughtToday:{},ownedCos:[],equip:{},weirdBook:[]}}const t=e.shop3;t.boughtToday||={};if(!Array.isArray(t.ownedCos))t.ownedCos=[];t.equip||={};if(!Array.isArray(t.weirdBook))t.weirdBook=[];const r=l();if(t.day!==r){t.day=r;t.refreshed=false;t.adFree=false;t.boughtToday={}}return t}let d=null;function f(){if(d)return d;if(window.SHOP3_ITEMS)return d=window.SHOP3_ITEMS;try{const e=new XMLHttpRequest;e.open(`GET`,`lines/shop-items.json`,false);e.send(null);if((e.status===200||e.status===0)&&e.responseText){d=JSON.parse(e.responseText);return d}}catch{}fetch(`lines/shop-items.json`).then(e=>e.json()).then(e=>{d=e;C=b();if(O?.isConnected)W()}).catch(()=>{});return null}f();const p={parrot:`<svg viewBox="0 0 88 88" aria-hidden="true">
      <path d="M40 18c-2-7 5-12 9-8 1 2 0 5-1 7" fill="#f3c552" ${t}/>
      <path d="M46 19c4-6 11-7 12-2 0 3-3 5-5 6" fill="#77b6d6" ${t}/>
      <path d="M22 46c0-15 9-25 22-25s22 10 22 25c0 16-8 28-22 28s-22-12-22-28z" fill="#eb806e" ${t}/>
      <path d="M25 56c3 11 10 17 19 17s16-6 19-17c-6 4-12 6-19 6s-13-2-19-6z" fill="#d96a58"/>
      <path d="M29 53c0-10 7-16 15-16s15 6 15 16c0 10-6 18-15 18s-15-8-15-18z" fill="#fff4dc" ${t}/>
      <path d="M22 49c-7 2-9 9-6 14 4 1 8-2 10-6" fill="#77b6d6" ${t}/>
      <path d="M66 49c7 2 9 9 6 14-4 1-8-2-10-6" fill="#77b6d6" ${t}/>
      <circle cx="35" cy="36" r="2.7" fill="${e}"/><circle cx="53" cy="36" r="2.7" fill="${e}"/>
      <ellipse cx="30" cy="40.5" rx="4.2" ry="2.2" fill="#f4aba0"/><ellipse cx="58" cy="40.5" rx="4.2" ry="2.2" fill="#f4aba0"/>
      <path d="M40 37c2-2.5 6-2.5 8 0l-4 7.5z" fill="#f5c049" ${t}/>
      <path d="M28 49c5 4 27 4 32 0l2 13h-7l-2-7c-5 2-13 2-18 0l-2 7h-7z" fill="#f5c953" ${t}/>
      <path d="M35 55l9 8 9-8" fill="none" stroke="#6f97b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="39" y="61" width="10" height="12" rx="2.5" fill="#fffaf0" stroke="${e}" stroke-width="2"/>
    </svg>`,scarf:`<svg class="s3-scarf" viewBox="0 0 60 26" aria-hidden="true">
      <rect x="7" y="4" width="44" height="9" rx="4.5" fill="#d9534b" ${t}/>
      <path d="M38 10h10v12l-5-3-5 3z" fill="#c13e37" ${t}/>
      <path d="M17 4v9M28 4v9" stroke="#fff4dc" stroke-width="2.4"/>
    </svg>`,jar:`<svg class="s3-prop-jar" viewBox="0 0 36 40" aria-hidden="true">
      <rect x="6" y="10" width="24" height="26" rx="6" fill="#e1f0f5" ${t}/>
      <rect x="9" y="5" width="18" height="6" rx="2" fill="#c98952" ${t}/>
      <circle cx="14" cy="27" r="4" fill="#eb7568" ${t}/><circle cx="22" cy="28" r="4" fill="#f3c552" ${t}/><circle cx="18" cy="21" r="4" fill="#4cb5a0" ${t}/>
    </svg>`,wallJar:`<svg class="s3-wall-prop" viewBox="0 0 28 34" style="left:2px;top:-2px;width:18px;height:22px" aria-hidden="true">
      <rect x="6" y="2" width="16" height="5" rx="2" fill="#e8562f" stroke="${e}" stroke-width="2"/>
      <rect x="3" y="7" width="22" height="24" rx="6" fill="#fffaf0" stroke="${e}" stroke-width="2"/>
      <circle cx="10" cy="24" r="3.4" fill="#ffd94d" stroke="${e}" stroke-width="1.4"/>
      <circle cx="18" cy="24" r="3.4" fill="#1ea88d" stroke="${e}" stroke-width="1.4"/>
      <circle cx="14" cy="18" r="3.4" fill="#e8562f" stroke="${e}" stroke-width="1.4"/>
    </svg>`,hanger:`<svg class="s3-hanger-hook" viewBox="0 0 36 20" aria-hidden="true">
      <path d="M18 2a4 4 0 0 1 4 4c0 2-4 3-4 5l-14 7h28L18 11" fill="none" stroke="${e}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,carMini:`<svg viewBox="0 0 110 56" width="54" height="30" aria-hidden="true">
      <path d="M14 26 L28 20 L80 20 L98 25 Q106 27 106 36 L102 42 L10 42 Q6 40 8 32 Z" fill="#e8562f" stroke="${e}" stroke-width="3"/>
      <path d="M68 20 L77 10 L82 12 L75 20 Z" fill="#bfe5f3" stroke="${e}" stroke-width="2.5"/>
      <path d="M18 32 L92 32" stroke="#ffd94d" stroke-width="4" stroke-linecap="round"/>
      <circle cx="32" cy="43" r="10" fill="${e}"/><circle cx="32" cy="43" r="5" fill="#ffd94d"/>
      <circle cx="84" cy="43" r="10" fill="${e}"/><circle cx="84" cy="43" r="5" fill="#ffd94d"/>
    </svg>`,carBig:`<svg class="s3-car-svg" viewBox="0 0 214 76" aria-hidden="true">
      <path d="M4 26h20M0 38h16" stroke="${e}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M32 34 L56 26 L156 26 L188 32 Q200 35 200 48 L196 56 L28 56 Q22 54 24 42 Z" fill="#e8562f" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M72 26 L138 26 L134 32 L76 32 Z" fill="#4e3930" stroke="${e}" stroke-width="2"/>
      <path d="M138 26 L152 12 L159 14 L149 26 Z" fill="#bfe5f3" stroke="${e}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 42 L178 42" stroke="#ffd94d" stroke-width="5" stroke-linecap="round"/>
      <rect x="28" y="42" width="33" height="11" rx="3" fill="#fffaf0" stroke="${e}" stroke-width="2"/>
      <text x="44.5" y="50.5" font-family="LT,LB,sans-serif" font-size="8.5" text-anchor="middle" fill="${e}">6:00</text>
      <ellipse cx="194" cy="40" rx="5" ry="4" fill="#ffd94d" stroke="${e}" stroke-width="2"/>
      <circle cx="64" cy="57" r="15" fill="${e}"/><circle cx="64" cy="57" r="8" fill="#ffd94d" stroke="${e}" stroke-width="2"/>
      <circle cx="164" cy="57" r="15" fill="${e}"/><circle cx="164" cy="57" r="8" fill="#ffd94d" stroke="${e}" stroke-width="2"/>
    </svg>`,wind:`<svg class="s3-wind-lines" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M4 8h22M8 18h24M2 28h18" stroke="${e}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`};function m(e,t){const n=Array.from({length:10},(n,r)=>{const i=r*36;const a=r%2===0?e:t;return`<path d="M${i} 0h36v26a18 10 0 0 1-36 0z" fill="${a}" stroke="#342520" stroke-width="2.2"/>`}).join(``);const r=`<path d="M0 0h360v7c-14 4-28 0-42 5-16-4-34 2-50-3-18 5-36-1-54 3-20-5-38 2-58-2-18 4-36-2-52 3-18-4-36 2-54-2-16 4-32 0-50 2z" fill="#ffffff" stroke="#342520" stroke-width="1.8"/>`;const i=[30,86,142,218,274,330].map(e=>`<circle cx="${e}" cy="40" r="4" fill="#ffe169" stroke="#342520" stroke-width="1.8"/>`).join(``);return`<svg class="s3-awning-svg" viewBox="0 0 360 48" preserveAspectRatio="none">
      ${n}${r}
      <path d="M0 30Q90 42 180 32T360 30" fill="none" stroke="#342520" stroke-width="2"/>
      ${i}
    </svg>`}const h={ride:`퇴근길 탈것`,desk:`부장님 자리`,bubble:`말풍선`,stamp:`퇴근 도장`,laptop:`노트북 덮기`,lanyard:`사원증 줄`,pet_outfit:`동료 옷`};const g={ride_01:`cut/room/f01/4.webp`,ride_04:`cut/mob2/mob2-05/5.webp`,ride_06:`cut/mob2/mob2-01/4.webp`,ride_07:`cut/mini/mole-cheer.webp`,ride_09:`cut/ui/icons-menu-2/2.webp`,ride_10:`cut/mini/turtle-cheer.webp`,ride_13:`__CAR__`,desk_01:`cut/ui/icons-menu-1/1.webp`,desk_03:`cut/room/f05/3.webp`,desk_04:`cut/room/f05/6.webp`,desk_06:`cut/mob2/mob2-01/4.webp`,desk_07:`cut/mob2/mob2-05/5.webp`,desk_08:`cut/room/f05/1.webp`,bub_01:`cut/ui/icons-menu-2/3.webp`,bub_02:`cut/ui/icons-menu-2/3.webp`,stp_01:`cut/ui/items-2/3.webp`,stp_02:`cut/ui/items-2/3.webp`,lap_01:`cut/room/f01/5.webp`,lan_01:`cut/item/gear-badge-lo/3.webp`,lan_02:`cut/item/gear-badge-lo/2.webp`,pet_01:`cut/skin/a_duck_commute.webp`,pet_02:`cut/item/gear-tie-lo/1.webp`};const _={ride:`cut/ui/items-1/4.webp`,desk:`cut/room/f05/6.webp`,bubble:`cut/ui/icons-menu-2/3.webp`,stamp:`cut/ui/items-2/3.webp`,laptop:`cut/room/f01/5.webp`,lanyard:`cut/item/gear-badge-lo/3.webp`,pet_outfit:`cut/item/gear-hat-lo/3.webp`};const v=[`cut/room/f05/3.webp`,`cut/ui/goods-2/4.webp`,`cut/ui/icons-menu-1/1.webp`,`cut/ui/icons-menu-1/2.webp`,`cut/item/gear-cup-lo/3.webp`,`cut/ui/items-2/3.webp`];function y(e,t){const n=d?.talk?.filter(t=>t.when===e)||[];if(!n.length)return t;const r=Math.abs(w*2+(u().refreshed?1:0))%n.length;return n[r].line}function b(){const e={};(d?.cosmetics||[]).forEach(t=>{const n=g[t.id]||_[t.kind]||`cut/ui/goods-2/5.webp`;const a=n===`__CAR__`||t.id===`ride_13`;const o=t.get===`won`?`won`:t.get===`gem`?`gem`:t.get===`free`?`free`:`gold`;const s=o===`free`?`도감 공짜`:o===`won`?`${r(t.price||7700)}원`:o===`gem`?`다이아 ${r(t.price)}`:`골드 ${r(t.price)}`;e[t.id]={id:t.id,shop:`deco`,kind:t.kind,name:t.name.length>7?t.name.slice(0,7):t.name,fullName:t.name,cat:h[t.kind]||`꾸미기`,price:s,cur:o,amt:t.price||(o===`won`?7700:0),art:a?p.carMini:`<img src="${n}" alt="${i(t.name)}">`,artSrc:a?``:n,isCar:a,tryon:t.kind===`ride`?`ride`:`item`,badge:t.id===`ride_06`||t.id===`ride_13`?`타 보기`:o===`free`?`공짜`:``,anim:t.id===`ride_06`?`s3-anim-bob`:``,say:t.line,desc:`${h[t.kind]||`꾸미기`} · ${t.how||`전투력 없음(웃김 전용)`}`,grantType:`cosmetic`}});if(!e.ride_13){e.ride_13={id:`ride_13`,shop:`deco`,kind:`ride`,name:`빨간 오픈카`,fullName:`빨간 오픈카`,cat:`퇴근길 탈것`,price:`7,700원`,cur:`won`,amt:7700,art:p.carMini,isCar:true,tryon:`ride`,badge:`타 보기`,say:`금요일 보스 이기고 이거 타고 퇴근하면 다들 쳐다봐요!`,desc:`퇴근길 탈것 · 이기고 집에 갈 때 오픈카로 퇴근`,grantType:`cosmetic`}}else{e.ride_13.isCar=true;e.ride_13.art=p.carMini;e.ride_13.tryon=`ride`;e.ride_13.badge=`타 보기`};(d?.weird||[]).forEach((t,n)=>{const a=v[n%v.length];e[t.id]={id:t.id,shop:`today`,kind:`weird`,name:t.name.length>7?t.name.replace(`부장님이 버린 `,`부장님 `).replace(`반쯤 먹은 `,`반 먹은 `).slice(0,7):t.name,fullName:t.name,cat:`이상한 물건`,badge:`이상함`,price:`골드 ${r(t.gold)}`,cur:`gold`,amt:t.gold,art:`<img src="${a}" alt="${i(t.name)}">`,artSrc:a,say:t.line,desc:`${t.book} (도감 1칸)`,grantType:`weird`}});const t={pj_feat:{id:`pj_feat`,shop:`today`,name:`잠옷 출근`,cat:`퇴근 의상`,price:`5,500원`,cur:`won`,amt:5500,art:`<img src="cut/skin/a_offscreen_pj.webp" alt="잠옷 출근">`,tryon:`skin`,tryArt:`cut/skin/a_offscreen_pj.webp`,say:`화상 회의 상의만 정장, 안대까지 완벽해요.`,desc:`퇴근 의상 · 3초 입어 보기`,grantType:`skinDirect`,skinId:`a_offscreen_pj`},d_duck_suit:{id:`d_duck_suit`,shop:`deco`,name:`오리 우비`,cat:`퇴근 의상`,price:`5,500원`,cur:`won`,amt:5500,art:`<img src="cut/skin/a_duck_commute.webp" alt="오리 우비">`,tryon:`skin`,tryArt:`cut/skin/a_duck_commute.webp`,say:`비 오는 월요일에도 씩씩하게 출근해요.`,desc:`퇴근 의상 · 3초 입어 보기`,grantType:`skinDirect`,skinId:`a_duck_commute`},d_owl:{id:`d_owl`,shop:`deco`,name:`이불 말이`,cat:`퇴근 의상`,price:`다이아 600`,cur:`gem`,amt:600,art:`<img src="cut/skin/a_blanket_owl.webp" alt="이불 말이">`,tryon:`skin`,tryArt:`cut/skin/a_blanket_owl.webp`,say:`이불 밖은 위험해서 통째로 입고 나왔대요.`,desc:`퇴근 의상 · 3초 입어 보기`,grantType:`cosmetic`},d_beret:{id:`d_beret`,shop:`deco`,name:`카페 베레`,cat:`퇴근 의상`,price:`3,300원`,cur:`won`,amt:3300,art:`<img src="cut/skin/b_cafe_beret.webp" alt="카페 베레">`,tryon:`skin`,tryArt:`cut/skin/b_cafe_beret.webp`,say:`점심 산책 길에 화보 한 장 찍어 봐요.`,desc:`퇴근 의상 · 3초 입어 보기`,grantType:`cosmetic`},t_free:{id:`t_free`,shop:`today`,name:`공짜 간식`,cat:`매일 공짜`,price:`무료`,cur:`free`,amt:0,art:`<img src="cut/ui/items-1/2.webp" alt="커피">`,badge:`공짜`,say:`아이스 커피 1장이랑 다이아 5개 그냥 챙겨 가세요!`,desc:WORD2(`30분 단축권 1장 + 다이아 5개`),grantType:`dailyFree`},t_ad:{id:`t_ad`,shop:`today`,name:`영상 간식`,cat:`영상 보너스`,price:`영상 1/1`,cur:`free`,amt:0,art:`<img src="cut/ui/items-1/3.webp" alt="에너지캔">`,badge:`영상`,say:`짧은 영상 보고 에너지캔 1장이랑 다이아 5개 더 챙겨요!`,desc:WORD2(`30분 단축권 1장 + 다이아 5개`),grantType:`dailyAd`},t_skinbox:{id:`t_skinbox`,shop:`today`,name:`스킨 상자`,cat:`확률 공개`,price:`다이아 100`,cur:`gem`,amt:100,art:`<img src="cut/skin/ui-box-closed.webp" alt="스킨 상자">`,badge:`확률`,say:`확률표와 천장 숫자가 상자 옆에 모두 적혀 있어요!`,desc:`스킨 수레 열기 · 천장 확정`,grantType:`openSkinBox`},t_cap:{id:`t_cap`,shop:`today`,name:WORD2(`캡슐 3개`),cat:`오늘 좌판`,price:`골드 600`,cur:`gold`,amt:600,art:WORD2(`<img src="prime/art/p/t-cap.webp" alt="캡슐">`),say:`오늘 장비 뽑기 세 번 더 돌려 보세요.`,desc:WORD2(`캡슐 +3개 바로 지급`),grantType:`dailyRes`,res:{cap:3}},t_clip:{id:`t_clip`,shop:`today`,name:WORD2(`클립 묶음`),cat:`오늘 좌판`,price:`골드 450`,cur:`gold`,amt:450,art:WORD2(`<img src="cut/ui/items-2/2.webp" alt="클립">`),say:`작업실 연수 재료 모자랄 때 딱 좋아요.`,desc:WORD2(`클립 +12개 바로 지급`),grantType:`dailyRes`,res:{mat1:12}},t_ink:{id:`t_ink`,shop:`today`,name:WORD2(`붉은 인주`),cat:`오늘 좌판`,price:`골드 900`,cur:`gold`,amt:900,art:WORD2(`<img src="cut/ui/items-2/3.webp" alt="인주">`),say:`오늘 도장 잘 찍히라고 갓 열었어요.`,desc:WORD2(`인주 +4개 바로 지급`),grantType:`dailyRes`,res:{mat2:4}},t_m30:{id:`t_m30`,shop:`today`,name:`30분 커피`,cat:`오늘 좌판`,price:`다이아 25`,cur:`gem`,amt:25,art:`<img src="prime/shop-art/it-m30.webp" alt="커피">`,say:`얼음 녹기 전에 한 잔 챙겨 가세요.`,desc:WORD2(`30분 단축권 1장 바로 지급`),grantType:`dailyRes`,res:{m30:1}},t_foil:{id:`t_foil`,shop:`today`,name:WORD2(`금박 2장`),cat:`오늘 좌판`,price:`다이아 60`,cur:`gem`,amt:60,art:WORD2(`<img src="cut/ui/items-2/4.webp" alt="금박">`),say:WORD2(`반짝이는 금박, 딱 두 장 들어왔어요.`),desc:WORD2(`금박 +2개 바로 지급`),grantType:`dailyRes`,res:{mat3:2}},p_30:{id:`p_30`,shop:`pass`,name:`30일 칼퇴권`,cat:`월간 승차권`,price:`13,200원`,cur:`won`,amt:13200,art:`<img src="cut/ui/goods-3/4.webp" alt="30일 칼퇴권">`,say:`기본은 1배속이고, 이용권으로 2배속을 고를 수 있어요.`,desc:`2배속 · 매일 다이아 60개 · 자동 연장 없음`,grantType:`pass`,tier:2},p_tk5:{id:`p_tk5`,shop:`pass`,name:`5분 스틱×3`,cat:`단축권`,price:`골드 800`,cur:`gold`,amt:800,art:`<img src="prime/shop-art/it-m5.webp" alt="5분 스틱">`,say:WORD2(`골드로 사는 짧은 단축권 세 장이에요.`),desc:WORD2(`5분 단축권 3장 바로 지급`),grantType:`dailyRes`,res:{m5:3}},p_tk30:{id:`p_tk30`,shop:`pass`,name:`30분 커피×2`,cat:`단축권`,price:`다이아 40`,cur:`gem`,amt:40,art:`<img src="prime/shop-art/it-m30.webp" alt="30분 커피">`,say:WORD2(`기계 기다림 1시간을 뚝딱 줄여요.`),desc:WORD2(`30분 단축권 2장 바로 지급`),grantType:`dailyRes`,res:{m30:2}},p_tk120:{id:`p_tk120`,shop:`pass`,name:`2시간 캔×1`,cat:`단축권`,price:`다이아 75`,cur:`gem`,amt:75,art:WORD2(`<img src="prime/shop-art/it-m120.webp" alt="2시간 단축권">`),say:`기계 업그레이드 2시간을 한 번에 줄여요.`,desc:WORD2(`2시간 단축권 1장 바로 지급`),grantType:`dailyRes`,res:{m120:1}},p_tk480:{id:`p_tk480`,shop:`pass`,name:`8시간 텀블러`,cat:`단축권`,price:`다이아 240`,cur:`gem`,amt:240,art:WORD2(`<img src="prime/shop-art/it-m480.webp" alt="8시간 단축권">`),say:`하룻밤 기다림을 한 번에 건너뛰어요.`,desc:WORD2(`8시간 단축권 1장 바로 지급`),grantType:`dailyRes`,res:{m480:1}},p_tkbox:{id:`p_tkbox`,shop:`pass`,name:`단축권 상자`,cat:`주 1회`,price:`3,300원`,cur:`won`,amt:3300,art:WORD2(`<img src="cut/ui/goods-3/5.webp" alt="단축권 상자">`),say:WORD2(`모두 57시간어치 단축권이 한 상자에 들었어요.`),desc:WORD2(`주 1회 · 총 57시간 단축권 바로 지급`),grantType:`shopGood`,goodName:`단축권 상자`},p_adskip:{id:`p_adskip`,shop:`pass`,name:`광고 건너뛰기`,cat:`평생 1회`,price:`9,900원`,cur:`won`,amt:9900,art:`<img src="cut/ui/goods-4/1.webp" alt="광고 건너뛰기">`,say:`영상 없이 보상만 바로 받아요.`,desc:`평생 1회 · 보상 영상 바로 건너뛰기`,grantType:`shopGood`,goodName:`광고 건너뛰기`},v_g1:{id:`v_g1`,shop:`vault`,name:`보석 한 줌`,cat:`다이아`,price:`1,100원`,cur:`won`,amt:1100,art:`<img src="cut/ui/goods-1/1.webp" alt="다이아 한 줌">`,say:`가볍게 한 줌 캐 왔어요. 110개예요.`,desc:`사면 바로 다이아 110개 지급`,grantType:`shopGood`,goodName:`보석 한 줌`},v_g3:{id:`v_g3`,shop:`vault`,name:`보석 한 통`,cat:`다이아`,price:`5,500원`,cur:`won`,amt:5500,art:`<img src="cut/ui/goods-1/3.webp" alt="다이아 한 통">`,say:`덤 30개 얹어서 모두 580개예요.`,desc:`사면 바로 다이아 550 + 덤 30개 지급`,grantType:`shopGood`,goodName:`보석 한 통`},v_g6:{id:`v_g6`,shop:`vault`,name:`보석 한 상자`,cat:`다이아`,price:`11,000원`,cur:`won`,amt:11e3,art:`<img src="cut/ui/goods-1/6.webp" alt="다이아 한 상자">`,say:`손수레에 수북이! 덤 100개 포함 1,200개예요.`,desc:`사면 바로 다이아 1,100 + 덤 100개 지급`,grantType:`shopGood`,goodName:`보석 한 상자`},v_start:{id:`v_start`,shop:`vault`,name:`첫 출근백`,fullName:`첫 출근 꾸러미`,cat:`계정 1회`,price:`1,100원`,cur:`won`,amt:1100,art:`<img src="cut/shop/shop-packs-6/1.webp" alt="첫 출근 꾸러미">`,say:WORD2(`다이아 110개에 15시간 단축권까지 꽉 담았어요.`),desc:WORD2(`다이아 110 + 단축권 15시간 + 사원증 소품`),grantType:`shopGood`,goodName:`첫 출근 꾸러미`},v_grow:{id:`v_grow`,shop:`vault`,name:`기계 성장`,fullName:`기계 성장 보너스`,cat:`1회`,price:`9,900원`,cur:`won`,amt:9900,art:WORD2(`<img src="cut/shop/shop-packs-6/4.webp" alt="기계 성장">`),say:`기계를 올릴 때마다 다이아가 쏙쏙 들어와요.`,desc:`기계를 올릴 때마다 다이아, 모두 2,200개`,grantType:`shopGood`,goodName:`기계 성장 보너스`},v_promo:{id:`v_promo`,shop:`vault`,name:`승진 축하`,fullName:`승진 축하 꾸러미`,cat:`직급별`,price:`3,300원`,cur:`won`,amt:3300,art:`<img src="cut/shop/shop-packs-6/2.webp" alt="승진 축하">`,say:`승진할 때마다 한 번씩 축하 꾸러미예요.`,desc:WORD2(`다이아 200 + 단축권 24시간 + 책상 명패`),grantType:`shopGood`,goodName:`승진 축하 꾸러미`},v_paper:{id:`v_paper`,shop:`vault`,name:WORD2(`파쇄 종이`),cat:`재료`,price:`골드 500`,cur:`gold`,amt:500,art:WORD2(`<img src="cut/ui/items-2/1.webp" alt="파쇄 종이">`),say:WORD2(`창고 구석 파쇄 종이 200장 묶음이에요.`),desc:WORD2(`파쇄 종이 +200 바로 지급`),grantType:`dailyRes`,res:{mat0:200}},v_potgem:{id:`v_potgem`,shop:`vault`,name:`다이아 화분`,cat:`장식`,price:`다이아 350`,cur:`gem`,amt:350,art:`<img src="cut/ui/goods-2/6.webp" alt="다이아 화분">`,say:`다이아가 피는 신기한 화분이에요.`,desc:`사무실 장식 화분 (도감 수집)`,grantType:`cosmetic`},v_clipbig:{id:`v_clipbig`,shop:`vault`,name:WORD2(`클립 큰통`),cat:`재료`,price:`골드 1,200`,cur:`gold`,amt:1200,art:WORD2(`<img src="cut/ui/items-2/2.webp" alt="클립 큰통">`),say:`작업실 넉넉히 돌리라고 큰 통으로 챙겼어요.`,desc:WORD2(`클립 +35개 바로 지급`),grantType:`dailyRes`,res:{mat1:35}},v_inkbig:{id:`v_inkbig`,shop:`vault`,name:WORD2(`인주 큰통`),cat:`재료`,price:`골드 1,800`,cur:`gold`,amt:1800,art:WORD2(`<img src="cut/ui/items-2/3.webp" alt="인주 큰통">`),say:WORD2(`진한 붉은 인주 10개 한 묶음이에요.`),desc:WORD2(`인주 +10개 바로 지급`),grantType:`dailyRes`,res:{mat2:10}},v_capbig:{id:`v_capbig`,shop:`vault`,name:WORD2(`캡슐 상자`),cat:`재료`,price:`골드 1,500`,cur:`gold`,amt:1500,art:WORD2(`<img src="cut/ui/chests-flat/6.webp" alt="캡슐 상자">`),say:WORD2(`장비 캡슐 8개가 한 통에 들어 있어요.`),desc:WORD2(`장비 캡슐 +8개 바로 지급`),grantType:`dailyRes`,res:{cap:8}},v_foilbig:{id:`v_foilbig`,shop:`vault`,name:WORD2(`금박 묶음`),cat:`재료`,price:`다이아 140`,cur:`gem`,amt:140,art:WORD2(`<img src="cut/ui/items-2/4.webp" alt="금박 묶음">`),say:WORD2(`반짝이는 금박 5장 알뜰 묶음이에요.`),desc:WORD2(`금박 +5개 바로 지급`),grantType:`dailyRes`,res:{mat3:5}},c_key1:{id:`c_key1`,shop:`cart`,name:`열쇠 1개`,cat:`스킨 수레`,price:`다이아 180`,cur:`gem`,amt:180,art:`<img src="cut/skin/ui-key.webp" alt="열쇠">`,say:`상자 한 번 열어 볼 수 있다냥.`,desc:`스킨 상자 열쇠 +1 바로 지급`,grantType:`skinKeyGem`},c_key5:{id:`c_key5`,shop:`cart`,name:`첫 열쇠함`,cat:`스킨 수레`,price:`3,300원`,cur:`won`,amt:3300,art:`<img src="cut/skin/ui-box-closed.webp" alt="열쇠 꾸러미">`,say:`천장도 성큼 다가간다냥. 확률표는 옆에 있다냥.`,desc:`첫 옷장 열쇠 꾸러미 (PBUY 실지급)`,grantType:`skinPack`,packId:`skin_first`},c_keyw:{id:`c_keyw`,shop:`cart`,name:`주간 열쇠`,cat:`주 1회`,price:`5,500원`,cur:`won`,amt:5500,art:`<img src="cut/skin/ui-box-open.webp" alt="주간 열쇠">`,say:`매주 한 번 열쇠를 넉넉히 챙긴다냥.`,desc:`주간 옷장 열쇠 묶음 (PBUY 실지급)`,grantType:`skinPack`,packId:`skin_weekly`},c_keym:{id:`c_keym`,shop:`cart`,name:`월간 열쇠`,cat:`월 1회`,price:`11,000원`,cur:`won`,amt:11e3,art:`<img src="cut/ui/goods-2/5.webp" alt="월간 열쇠">`,say:`한 달에 한 번 큰 열쇠 상자다냥.`,desc:`월간 옷장 열쇠 큰 상자 (PBUY 실지급)`,grantType:`skinPack`,packId:`skin_monthly`},c_bear:{id:`c_bear`,shop:`cart`,name:`아기곰 코트`,cat:`S 스킨`,price:`수레 열기`,cur:`free`,amt:0,art:`<img src="rooftop/skins22/s_bear_leave.webp" alt="아기곰 코트">`,tryon:`skin`,tryArt:`rooftop/skins22/s_bear_leave.webp`,say:`폭신해서 잔소리도 튕겨 나간다냥. 확률은 모두 공개한다냥!`,desc:`S 2.8% · 50회 S 이상 확정 · 3초 입어 보기`,grantType:`openSkinBox`},c_prince:{id:`c_prince`,shop:`cart`,name:`사파이어 블레이저`,cat:`S 스킨`,price:`5,500원`,cur:`won`,amt:5500,art:`<img src="rooftop/skins22/s_castle_prince.webp" alt="사파이어 블레이저">`,tryon:`skin`,tryArt:`rooftop/skins22/s_castle_prince.webp`,say:`금단추 여섯 개가 반짝반짝한다냥.`,desc:`S등급 옷 1벌 · 입어 보기 가능`,grantType:`skinDirect`,skinId:`s_castle_prince`},c_rocket:{id:`c_rocket`,shop:`cart`,name:`백장미 턱시도`,cat:`SSS 스킨`,price:`수레 열기`,cur:`free`,amt:0,art:`<img src="rooftop/skins22/sss_rocket_chair.webp" alt="백장미 턱시도">`,tryon:`skin`,tryArt:`rooftop/skins22/sss_rocket_chair.webp`,say:`얼룩 한 점 없이 퇴근하는 옷이다냥!`,desc:`SSS 0.2% · 50회 S 이상 확정 · 3초 입어 보기`,grantType:`openSkinBox`},c_clock:{id:`c_clock`,shop:`cart`,name:`흑요석 쓰리피스`,cat:`SSS 스킨`,price:`수레 열기`,cur:`free`,amt:0,art:`<img src="rooftop/skins22/sss_golden_clock.webp" alt="흑요석 쓰리피스">`,tryon:`skin`,tryArt:`rooftop/skins22/sss_golden_clock.webp`,say:`이달의 대표 옷이다냥. 180회 안에 꼭 나온다냥!`,desc:`SSS 0.2% · 180회 대표 확정 · 3초 입어 보기`,grantType:`openSkinBox`}};Object.assign(e,t);return e}const x=[{id:`today`,name:`오늘의 좌판`,short:`오늘 좌판`,ownerName:`고슴도치 좌판장`,ownerArt:`<img src="cut/mini/hedgehog-cheer.webp" alt="고슴도치">`,guestArt:`<img src="cut/mini/squirrel-idle.webp" alt="다람쥐 손님">`,talkWhen:`enter`,fallbackSay:`오늘 부장님 화분 들어왔어요. 골드로도 사요!`,c1:`#df5a4f`,c2:`#fff6dc`,theme:`theme-today`},{id:`deco`,name:`꾸미기 가게`,short:`꾸미기`,ownerName:`앵무새 재단사`,ownerArt:p.parrot,guestArt:`<img src="cut/mini/owl-idle.webp" alt="올빼미 손님">`,talkWhen:`enter`,fallbackSay:`눌러서 3초 입어 보고 타 봐요! 공짜예요.`,c1:`#1ea88d`,c2:`#fff6dc`,theme:`theme-deco`,noOverlayScarf:true},{id:`pass`,name:`칼퇴권 매표소`,short:`칼퇴권`,ownerName:`거북이 매표원`,ownerArt:`<img src="cut/mini/turtle-cheer.webp" alt="거북이">`,guestArt:`<img src="cut/mini/meerkat-idle.webp" alt="미어캣 손님">`,talkWhen:`leave_empty`,fallbackSay:`자동 결제 없어요. 시험판이라 돈 없이 받아 봐요!`,c1:`#2f587a`,c2:`#ffd94d`,theme:`theme-pass`},{id:`vault`,name:`다이아 창고`,short:`다이아창고`,ownerName:`두더지 창고장`,ownerArt:`<img src="cut/mini/mole-cheer.webp" alt="두더지">`,guestArt:`<img src="cut/mini/ant-cheer.webp" alt="개미 손님">`,talkWhen:`payday`,fallbackSay:`방금 캐 온 다이아랑 재료 넉넉해요!`,c1:`#d98a36`,c2:`#fff6dc`,theme:`theme-vault`},{id:`cart`,name:`상자 뽑는 수레`,short:`스킨수레`,ownerName:`고양이 수레장`,ownerArt:`<img src="cut/room/f05/1.webp" alt="고양이">`,guestArt:`<img src="cut/mini/snail-idle.webp" alt="달팽이 손님">`,talkWhen:`late_night`,fallbackSay:`확률표는 수레 옆에 늘 붙여 뒀다냥.`,c1:`#c95443`,c2:`#fff6dc`,theme:`theme-cart`}];let C=b();let w=0;let T=`전체`;let E=null;let D=false;let O=null;function k(e){if(!e)return false;const t=n(),r=u();if(e.grantType===`dailyFree`)return!!t?.shop?.free;if(e.grantType===`dailyAd`)return!!r.adFree;if(e.grantType===`dailyRes`||e.grantType===`weird`)return!!r.boughtToday[e.id];if(e.grantType===`cosmetic`)return r.ownedCos.includes(e.id);if(e.grantType===`shopGood`&&e.goodName)return!!window.PBUY?.isShopGoodBought?.(e.goodName);if(e.grantType===`skinPack`&&e.packId)return!!window.PBUY?.isSkinPackBought?.(e.packId);if(e.grantType===`skinDirect`&&e.skinId){const t=window.PSKIN?.st?.();return!!(t?.owned?.[e.skinId]||t?.directBought?.[e.skinId]||r.ownedCos.includes(e.id))}return false}function A(e){if(k(e)){const t=e.grantType===`dailyFree`||e.grantType===`dailyAd`?`오늘 받음`:`샀어요`;return`<span class="s3-tag-pr p-done">${t}</span>`}if(e.cur===`won`){return`<span class="s3-tag-pr p-won"><span class="won-free">돈 없이 받기</span><span class="won-orig">${i(e.price)}</span></span>`}const t=e.cur===`gem`?`p-gem`:e.cur===`free`?`p-free`:`p-gold`;const n=e.cur===`gem`?`<img src="prime/art/p/gem.webp" alt="">`:e.cur===`gold`?`<img src="prime/art/p/coin.webp" alt="">`:``;const a=e.cur===`gold`?r(e.amt):e.cur===`gem`?r(e.amt):e.price;return`<span class="s3-tag-pr ${t}">${n}${i(a)}</span>`}function j(e,t={}){const n=C[e];if(!n)return``;const r=k(n);const a=n.anim?` ${n.anim}`:``;const o=t.tall?` tall`:``;const s=n.badge===`공짜`||n.badge===`타 보기`||n.badge===`입어 보기`?` mint`:n.badge===`확률`||n.badge===`영상`?` gold`:``;return`<button type="button" class="s3-item${r?` owned`:``}" data-inspect="${n.id}">
      <span class="s3-art-wrap${o}${a}">
        ${n.badge?`<span class="s3-badge${s}">${i(n.badge)}</span>`:``}
        ${n.art}
      </span>
      <span class="s3-tag">
        <span class="s3-tag-nm">${i(n.name)}</span>
        ${A(n)}
      </span>
    </button>`}function M(e,t=false){const n=e.id===`deco`?`눌러서 3초 입어 보고 타 봐요! 공짜예요.`:e.id===`pass`?`자동 결제 없어요. 돈 없이 받아 봐요!`:y(e.talkWhen,e.fallbackSay);const r=k(C.v_start);return`<div class="s3-counter ${e.theme}">
      <div class="s3-counter-upper">
        <div class="s3-keeper">${e.ownerArt}${e.noOverlayScarf?``:p.scarf}</div>
        <div class="s3-say">${i(n)}</div>
        ${p.jar}
        <div class="s3-guest">${e.guestArt}</div>
      </div>
      <div class="s3-counter-desk">
        <span class="s3-desk-name">${i(e.ownerName)}</span>
        ${t?`<button type="button" class="s3-counter-pick" data-inspect="v_start"><img src="cut/shop/shop-packs-6/1.webp" alt=""><b>첫 출근백</b><span>${r?`샀어요`:`돈 없이 받기`}</span></button>`:`<span class="s3-desk-note">물건을 누르면 계산대로 톡!</span>`}
      </div>
    </div>`}function N(){const e=u();const t=e.refreshed?C.weird_03?`weird_03`:`weird_01`:C.weird_01?`weird_01`:`t_ink`;const n=e.refreshed?C.weird_04?`weird_04`:`weird_02`:C.weird_02?`weird_02`:`t_foil`;const a=C.ride_06?`ride_06`:`ride_13`;const o=[`t_cap`,`t_clip`,`t_ink`,t];const s=[`t_m30`,n,a,`t_foil`];const c=C.pj_feat;return`<div class="s3-inner">
      <!-- 1단: 이 주의 옷 진열창 + 공짜 간식 + 영상 간식 + 스킨 상자 (4종 · 발높이 수평!) -->
      <div class="s3-shelf-block">
        <div class="s3-plank-row c4-hero">
          <img class="s3-wall-prop" src="cut/room/f05/6.webp" alt="" style="right:2px;top:-2px;width:20px;opacity:0.9">
          <button type="button" class="s3-win-cell" data-inspect="pj_feat">
            <span class="s3-win-frame">
              <span class="s3-win-ribbon">이 주의 옷</span>
              <img class="s3-anim-sway" src="cut/skin/a_offscreen_pj.webp" alt="${i(c.name)}">
            </span>
            <span class="s3-tag"><span class="s3-tag-nm">${i(c.name)}</span>${A(c)}</span>
          </button>
          ${j(`t_free`)}
          ${j(`t_ad`)}
          ${j(`t_skinbox`,{tall:true})}
        </div>
      </div>

      <!-- 2단 & 3단: 오늘의 좌판 8종 (빽빽한 2단 나무 선반 + 사탕병·어항 소품!) -->
      <div class="s3-shelf-block">
        <div class="s3-beam">
          <span class="s3-beam-lbl">오늘의 좌판 8종 · 자정에 바뀜</span>
          <button type="button" class="s3-beam-btn ${e.refreshed?`amber`:``}" data-refresh="1">${e.refreshed?`바꿈 완료`:`무료 바꾸기`}</button>
        </div>
        <div class="s3-plank-row">
          ${p.wallJar}
          ${o.map((e,t)=>j(e,{tall:t===3})).join(``)}
        </div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/5.webp" alt="" style="right:2px;top:-3px;width:24px;opacity:0.9">
          ${s.map((e,t)=>j(e,{tall:t===2})).join(``)}
        </div>
      </div>

      <!-- 4단: 옆 가게 맛보기 나무 상자 (4종) -->
      <div class="s3-crate-row">
        <div class="s3-crate-hd"><span>옆 가게 인기 · 눌러서 바로 구경</span><span>골목 5곳</span></div>
        <div class="s3-crate-grid">
          <button type="button" class="s3-crate-it" data-inspect="p_30"><img src="cut/ui/goods-3/4.webp" alt=""><b>30일 칼퇴권</b><small>돈 없이 받기</small></button>
          <button type="button" class="s3-crate-it" data-inspect="v_g1"><img src="cut/ui/goods-1/1.webp" alt=""><b>다이아 한 줌</b><small>돈 없이 받기</small></button>
          <button type="button" class="s3-crate-it" data-inspect="ride_13">${p.carMini}<b>빨간 오픈카</b><small>3초 타 보기</small></button>
          <button type="button" class="s3-crate-it" data-inspect="${C.pet_02?`pet_02`:`d_duck_suit`}"><img src="cut/item/gear-tie-lo/1.webp" alt=""><b>${i(C.pet_02?.name||`빨간 넥타이`)}</b><small class="orig-gold">골드 ${r(C.pet_02?.amt||600)}</small></button>
        </div>
      </div>

      <!-- 5단: 오늘의 골드·성장 추가 선반 (큰 화면 빈 벽 0 · 스크롤 시 4종 더!) -->
      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">오늘의 꾸미기 · 성장 특가 선반</span></div>
        <div class="s3-plank-row">
          ${[`ride_01`,`ride_04`,`v_grow`,`p_tkbox`].map(e=>j(e)).join(``)}
        </div>
      </div>
    </div>`}function P(){const e=[[`전체`,`전체(96)`],[`의상`,`의상`],[`ride`,`탈것 14`],[`desk`,`부장 14`],[`bubble`,`말풍선 12`],[`stamp`,`도장 12`],[`lanyard`,`사원증 16`],[`pet_outfit`,`동료옷 18`]];const t=[`pj_feat`,`d_duck_suit`,`d_owl`,`d_beret`];let n=[`ride_13`,`ride_06`,`ride_01`,`ride_04`];let r=[`desk_08`,`desk_01`,`stp_02`,`bub_01`];if(T!==`전체`&&T!==`의상`){const e=Object.values(C).filter(e=>e.kind===T).map(e=>e.id);if(e.length>=4){n=e.slice(0,4);r=e.slice(4,8).length>=4?e.slice(4,8):r}}return`<div class="s3-inner">
      <div class="s3-cat-grid" role="tablist">
        ${e.map(([e,t])=>`<button type="button" class="s3-cat-pill ${T===e?`on`:``}" data-dcat="${i(e)}">${i(t)}</button>`).join(``)}
      </div>

      <div class="s3-rack">
        <div class="s3-rack-bar" aria-hidden="true"></div>
        <div class="s3-rack-grid">
          ${t.map((e,t)=>{const n=C[e];return`<button type="button" class="s3-hanger" data-inspect="${e}">
              ${p.hanger}
              <span class="s3-hanger-fig ${t===0?`s3-anim-sway`:``}">${n.art}</span>
              <span class="s3-tag"><span class="s3-tag-nm">${i(n.name)}</span>${A(n)}</span>
            </button>`}).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam">
          <span class="s3-beam-lbl">퇴근길 탈것 · 눌러서 3초 도로 시승</span>
          <span class="s3-beam-sub">골드·다이아·공짜 ⅔</span>
        </div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/6.webp" alt="" style="left:2px;top:-2px;width:19px">
          ${n.map(e=>j(e)).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">부장님 자리 · 도장 · 말풍선 · 동료 옷</span></div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/5.webp" alt="" style="right:2px;top:-2px;width:23px">
          ${r.map(e=>j(e)).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">노트북 덮기 · 사원증 줄 · 동료 옷</span></div>
        <div class="s3-plank-row">
          ${[`lap_01`,`lan_01`,`pet_02`,`pet_01`].map(e=>j(e)).join(``)}
        </div>
      </div>
    </div>`}function F(){const e=[`p_tk5`,`p_tk30`,`p_tkbox`,`p_adskip`];const t=window.PASS?.tier?.()||0;return WORD2(`<div class="s3-inner">
      <div class="s3-tboard">
        <div class="s3-tboard-hd">
          <span>30일 칼퇴권</span>
          <small>30일 뒤 자동 결제 없음</small>
        </div>
        <div class="s3-tgrid" style="grid-template-columns:1fr">
          <button type="button" class="s3-ticket gold" data-inspect="p_30">
            <div class="s3-ticket-top"><img src="cut/ui/goods-3/4.webp" alt=""><b>30일 칼퇴권</b></div>
            <span class="t-desc">2배속 · 매일 다이아 60 · 광고 생략</span>
            <span class="s3-free-pill">
              <span class="fp-main">${t?`이용 중 · 연장`:`체험하기`}</span>
              <span class="fp-orig">${C.p_30.price}</span>
            </span>
          </button>
        </div>
      </div>

      <div class="ps-fr-note"><span>기본 1배속 · 이용권으로 2배속</span></div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">시간 단축권 · 광고 생략</span></div>
        <div class="s3-plank-row">${e.map(e=>j(e)).join(``)}</div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">대용량 단축권</span></div>
        <div class="s3-plank-row">${[`p_tk120`,`p_tk480`].map(e=>j(e)).join(``)}</div>
      </div>
    </div>`)}function I(){const e=[`v_g1`,`v_g3`,`v_g6`,`v_start`];const t=[`v_grow`,`v_promo`,`v_paper`,`v_potgem`];const n=[`v_capbig`,`v_clipbig`,`v_inkbig`,`v_foilbig`];return WORD2(`<div class="s3-inner">
      <div class="s3-shelf-block">
        <div class="s3-beam">
          <span class="s3-beam-lbl">다이아 상자 · 덤 다이아 투명 공개</span>
          <span class="s3-beam-sub">산 다이아 기한 없음</span>
        </div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/6.webp" alt="" style="left:2px;top:-2px;width:19px">
          ${e.map((e,t)=>j(e,{tall:t>=2})).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam">
          <span class="s3-beam-lbl">성장 · 기계를 올릴 때마다 다이아, 모두 2,200개</span>
        </div>
        <div class="s3-plank-row">
          ${p.wallJar}
          ${t.map((e,t)=>j(e,{tall:t===0})).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam">
          <span class="s3-beam-lbl">작업실 대용량 재료 선반</span>
          <span class="s3-beam-sub">골드 · 다이아 구매</span>
        </div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/5.webp" alt="" style="right:2px;top:-2px;width:23px">
          ${n.map(e=>j(e)).join(``)}
        </div>
      </div>

      <div class="s3-crate-row">
        <div class="s3-crate-hd"><span>창고 직거래 · 소량 재료 교환</span><span>매일 갱신</span></div>
        <div class="s3-crate-grid">
          <button type="button" class="s3-crate-it" data-inspect="t_cap"><img src="prime/art/p/t-cap.webp" alt=""><b>캡슐 3개</b><small class="orig-gold">골드 600</small></button>
          <button type="button" class="s3-crate-it" data-inspect="t_clip"><img src="cut/ui/items-2/2.webp" alt=""><b>클립 12</b><small class="orig-gold">골드 450</small></button>
          <button type="button" class="s3-crate-it" data-inspect="t_ink"><img src="cut/ui/items-2/3.webp" alt=""><b>인주 4</b><small class="orig-gold">골드 900</small></button>
          <button type="button" class="s3-crate-it" data-inspect="t_foil"><img src="cut/ui/items-2/4.webp" alt=""><b>금박 2</b><small>다이아 60</small></button>
        </div>
      </div>
    </div>`)}function L(){const e=[`c_bear`,`c_prince`,`c_rocket`,`c_clock`];const t=[`c_key1`,`c_key5`,`c_keyw`,`c_keym`];const n=[`pj_feat`,`d_duck_suit`,`d_owl`,`d_beret`];const i=window.PSKIN?.st?.()?.keys??0;return`<div class="s3-inner">
      <div class="s3-cart-stage">
        <div class="s3-cart-fig s3-anim-sway"><img src="rooftop/skins22/sss_golden_clock.webp" alt="흑요석 쓰리피스"></div>
        <div class="s3-cart-info">
          <b>이달의 스킨 수레 (열쇠 ${r(i)}개)</b>
          <p>SSS 0.2% · SS 0.6% · S 2.8% · 50회 S+ / 180회 대표 SSS 확정</p>
          <div class="s3-cart-btns">
            <button type="button" class="s3-btn-main yellow" data-open-skinbox="1">스킨 상자 열기</button>
            <button type="button" class="s3-btn-sub" data-info="1">확률표</button>
          </div>
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">전설 스킨 · 눌러서 3초 입어 보기</span></div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/6.webp" alt="" style="right:2px;top:-2px;width:19px">
          ${e.map(e=>j(e)).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">옷장 열쇠 묶음 선반</span><span class="s3-beam-sub">시험판 돈 없이 받기</span></div>
        <div class="s3-plank-row">
          ${p.wallJar}
          ${t.map(e=>j(e)).join(``)}
        </div>
      </div>

      <div class="s3-shelf-block">
        <div class="s3-beam"><span class="s3-beam-lbl">수레 옆 인기 의상 선반</span></div>
        <div class="s3-plank-row">
          <img class="s3-wall-prop" src="cut/room/f05/5.webp" alt="" style="left:2px;top:-2px;width:23px">
          ${n.map(e=>j(e)).join(``)}
        </div>
      </div>
    </div>`}function R(){if(!E)return``;const e=C[E];if(!e)return``;const t=x[w];const n=k(e);let r=``;let a=`계산대 쟁반 위`;const o=e.tryon===`ride`;const s=e.tryon===`skin`;if(o){a=`3초 퇴근 시승 · 공짜`;if(e.isCar){r=`<div class="s3-drive-track">
          <div class="s3-car-scene">
            <div class="s3-car-seat"><img src="prime/art/p/hero-win.webp" alt="오픈카 탄 주인공"></div>
            ${p.carBig}
          </div>
        </div>`}else{r=`<div class="s3-drive-track">
          <div class="s3-ride-combo">
            ${p.wind}
            <img class="s3-ride-hero" src="prime/art/p/hero-win.webp" alt="주인공">
            <div class="s3-ride-veh">${e.art}</div>
          </div>
        </div>`}}else if(s){a=`3초 입어 보기 · 공짜`;r=`<div class="s3-tryon-solo"><img src="${i(e.tryArt)}" alt="${i(e.name)}"></div>`}else{r=`<div class="s3-tryon-solo">${e.art}</div>`}let c=``;if(n){c=`<span>이미 받았어요</span>`}else if(e.cur===`won`){c=`<span>돈 없이 받기</span><span class="bm-sub">원래 ${i(e.price)} (시험판 무료)</span>`}else if(e.cur===`free`){c=`<span>${e.grantType===`openSkinBox`?`스킨 수레 열기`:`공짜로 받기`}</span>`}else{c=`<span>${i(e.price)}에 사기</span>`}const l=o||s;return`<div class="s3-sheet-dim" data-close-sheet="1">
      <div class="s3-sheet" role="dialog" aria-label="${i(e.fullName||e.name)}">
        <div class="s3-sheet-hd">
          <div class="s3-sheet-hd-l">
            <span class="s3-sheet-tag">${i(e.cat)}</span>
            <b class="s3-sheet-nm">${i(e.fullName||e.name)}</b>
          </div>
          <button type="button" class="s3-sheet-x" data-close-sheet="1" aria-label="닫기">×</button>
        </div>

        <div class="s3-tryon">
          <img class="s3-pv-bg" src="prime/bg/it-1.webp" alt="">
          <div class="s3-pv-sky"></div>
          <span class="s3-tryon-badge">${i(a)}</span>
          ${o?`<span class="s3-pv-exit">18:00 칼퇴문</span>`:``}
          ${l?`<button type="button" class="s3-tryon-replay" data-replay="1">다시 보기</button>`:``}
          <img class="s3-pv-cheer" src="cut/mini/squirrel-cheer.webp" alt="">
          <div class="s3-pv-road"><div class="s3-pv-dash"></div></div>
          ${r}
          ${l?`<div class="s3-tryon-bar"><i></i></div>`:``}
        </div>

        <div class="s3-sheet-keeper">
          ${t.ownerArt}
          <div>
            <b>${i(t.ownerName)}</b>
            <p>"${i(e.say)}"</p>
          </div>
        </div>

        <div class="s3-sheet-acts">
          <button type="button" class="s3-btn-sub" data-close-sheet="1">내려놓기</button>
          <button type="button" class="s3-btn-main" data-buy-it="${e.id}" ${n?`disabled style="opacity:0.65"`:``}>${c}</button>
        </div>
        <div class="s3-sheet-note">${i(e.desc)}${e.cur===`won`?` · 시험판이라 돈은 나가지 않아요`:``}</div>
      </div>
    </div>`}function z(){if(!D)return``;const e=n();const t=e?.shop||{spent:0,lim:55e3};const a=(window.PBUY?.getLog?.()||[]).length;const o=Object.fromEntries((window.SKINDATA?.grades||[]).map(e=>[e.id,e.baseRate]));const s=`SSS ${o.SSS??.2}% · SS ${o.SS??.6}% · S ${o.S??2.8}% · A ${o.A??13.2}%`;return`<div class="s3-sheet-dim" data-close-info="1">
      <div class="s3-modal" role="dialog" aria-label="영수증과 확률표">
        <div class="s3-modal-hd">
          <h3>영수증 · 확률표</h3>
          <button type="button" class="s3-sheet-x" data-close-info="1" aria-label="닫기">×</button>
        </div>
        <div class="s3-modal-row"><span>이번 달 쓴 돈 (시험판)</span><b>${r(t.spent)}원</b></div>
        <div class="s3-modal-row"><span>시험으로 받은 상품</span><b>${r(a)}건</b></div>
        <div class="s3-modal-row"><span>한 달 한도</span><b>${r(t.lim??55e3)}원</b></div>
        <div class="f13-lim-box"><div class="f13-lim-sub"><span>사용 ${r(t.spent||0)}원</span><span>남음 ${r(Math.max(0,(t.lim??55e3)-(t.spent||0)))}원</span></div><div class="f13-lim-bar${(t.spent||0)>=(t.lim??55e3)?` is-over`:``}"><i style="width:${Math.min(100,Math.round((t.spent||0)/Math.max(1,t.lim??55e3)*100))}%"></i></div></div>
        <div class="s3-modal-row"><span>스킨 상자 확률</span><b>${i(s)}</b></div>
        <div class="s3-modal-row"><span>스킨 확정 천장</span><b>${window.SKINDATA?.box?.pityS??50}회(S+${window.SKINDATA?.craft?` 옷본`:``}) · ${window.SKINDATA?.box?.pityFeatured??180}회(대표 SSS${window.SKINDATA?.craft?` 옷본`:``})</b></div>
        <div class="s3-modal-row"><span>오늘의 좌판 갱신</span><b>매일 자정 · 1회 무료 바꾸기</b></div>
        <div class="s3-modal-btns">
          <button type="button" class="s3-btn-sub" data-real-odds="1">장비·연수 확률표</button>
          <button type="button" class="s3-btn-sub" data-real-limit="1">한도·약속 보기</button>
        </div>
        <button type="button" class="s3-btn-main" data-close-info="1">닫기</button>
      </div>
    </div>`}function B(){const e=window.SHOPT?.P?.find(e=>e.name.startsWith(`매일`));return{gem:e?.gem||5,tk:e?.tk||{m30:1}}}function V(){const e=n();if(!e?.shop||e.shop.free)return null;const t=B();e.shop.free=true;e.gem=(e.gem||0)+t.gem;e.tk||={};for(const n in t.tk)e.tk[n]=(e.tk[n]||0)+t.tk[n];return{gem:t.gem,...t.tk}}function H(e){if(!e)return;const t=n(),i=u();if(k(e))return o(`이미 받은 상품이에요`);if(e.grantType===`dailyFree`){const e=V();if(!e)return o(`이미 받은 상품이에요`);a(`coin`);s();c(`shop3`);o(`커피 1장과 다이아 ${e.gem}개를 받았어요!`);E=null;W();return}if(e.grantType===`dailyAd`){const e=()=>{i.adFree=true;if(t){t.gem=(t.gem||0)+5;t.tk||={};t.tk.m30=(t.tk.m30||0)+1}a(`coin`);s();c(`shop3`);o(`에너지캔 1장과 다이아 5개를 받았어요!`);E=null;W()};if(window.FAKEAD)window.FAKEAD(e,`상점 무료 간식 한 번 더`);else e();return}if(e.grantType===`openSkinBox`){E=null;if(window.SKINBOX?.open){SKINBOX.open();return}w=4;W();return}if(e.grantType===`pass`&&window.PBUY?.buyPass){E=null;W();PBUY.buyPass(e.tier);return}if(e.grantType===`shopGood`&&window.PBUY?.buyShopGood){const t=window.SHOPT?.P?.find(t=>t.name===e.goodName||t.name.startsWith(e.goodName.slice(0,4)));if(t){E=null;W();PBUY.buyShopGood(t);return}}if(e.grantType===`speedWon`||e.grantType===`speedGem`){return o(`배속은 월 이용권으로 고를 수 있어요`)}if(e.grantType===`skinPack`&&window.PBUY?.buySkinPack&&window.SKINDATA?.shopPacks){const t=SKINDATA.shopPacks.find(t=>t.id===e.packId);if(t){E=null;W();PBUY.buySkinPack(t);return}}if(e.grantType===`skinDirect`&&window.PBUY?.buySkinDirect&&window.SKINDATA?.skins){const t=SKINDATA.skins.find(t=>t.id===e.skinId);if(t?.directPrice){E=null;W();PBUY.buySkinDirect(e.skinId);return}}if(e.grantType===`skinKeyGem`){if((t?.gem||0)<e.amt)return o(`다이아가 ${r(e.amt-(t?.gem||0))}개 모자라요`);t.gem-=e.amt;const n=window.PSKIN?.st?.();if(n)n.keys=(n.keys||0)+1;a(`rare`);s();c(`shop3`);o(`옷장 열쇠 1개를 받았어요!`);E=null;W();return}if(e.grantType===`dailyRes`){if(e.cur===`gold`&&(t?.gold||0)<e.amt)return o(`골드가 ${r(e.amt-(t?.gold||0))} 모자라요`);if(e.cur===`gem`&&(t?.gem||0)<e.amt)return o(`다이아가 ${r(e.amt-(t?.gem||0))}개 모자라요`);if(e.cur===`gold`)t.gold-=e.amt;if(e.cur===`gem`)t.gem-=e.amt;const n=e.res||{};if(n.cap)t.cap=(t.cap||0)+n.cap;if(n.m5){t.tk||={};t.tk.m5=(t.tk.m5||0)+n.m5}if(n.m30){t.tk||={};t.tk.m30=(t.tk.m30||0)+n.m30}if(n.m120){t.tk||={};t.tk.m120=(t.tk.m120||0)+n.m120}if(n.m480){t.tk||={};t.tk.m480=(t.tk.m480||0)+n.m480}t.mat||=[0,0,0,0];if(n.mat0)t.mat[0]=(t.mat[0]||0)+n.mat0;if(n.mat1)t.mat[1]=(t.mat[1]||0)+n.mat1;if(n.mat2)t.mat[2]=(t.mat[2]||0)+n.mat2;if(n.mat3)t.mat[3]=(t.mat[3]||0)+n.mat3;i.boughtToday[e.id]=1;a(`coin`);s();c(`shop3`);o(`${e.name} 챙겼어요!`);E=null;W();return}if(e.grantType===`weird`){if((t?.gold||0)<e.amt)return o(`골드가 ${r(e.amt-(t?.gold||0))} 모자라요`);t.gold-=e.amt;i.boughtToday[e.id]=1;if(!i.weirdBook.includes(e.id))i.weirdBook.push(e.id);a(`rare`);s();c(`shop3`);o(WORD2(`${e.fullName||e.name} — 도감에 담겼어요!`));E=null;W();return}if(e.cur===`won`&&window.PBUY?.openConfirm){E=null;W();PBUY.openConfirm({title:e.fullName||e.name,state:()=>({tag:`${e.cat} · 시험판 무료`,title:e.fullName||e.name,art:e.art,items:[{ic:e.artSrc||`prime/art/p/gem.webp`,val:`1개`,label:e.desc}],priceKrw:e.amt||5500,canBuy:!i.ownedCos.includes(e.id),disabledMsg:`샀어요`,note:`꾸미기 물건은 전투력 없이 웃김과 멋짐 전용이에요.`}),onConfirm:()=>{if(!i.ownedCos.includes(e.id))i.ownedCos.push(e.id);if(e.kind)i.equip[e.kind]=e.id;if(t){if(!Array.isArray(t.trialBuy))t.trialBuy=[];t.trialBuy.push({id:`shop3:`+e.id,at:Date.now()});if(t.shop)t.shop.spent=0}c(`shop3`);s();W();return{ok:true,headline:`꾸미기 받았어요!`,title:e.fullName||e.name,art:e.art,who:`squirrel`,granted:[{ic:e.artSrc||`prime/art/p/gem.webp`,val:e.fullName||e.name,label:e.cat}],subLine:e.say}}});return}if(e.cur===`gold`&&(t?.gold||0)<e.amt)return o(`골드가 ${r(e.amt-(t?.gold||0))} 모자라요`);if(e.cur===`gem`&&(t?.gem||0)<e.amt)return o(`다이아가 ${r(e.amt-(t?.gem||0))}개 모자라요`);if(e.cur===`gold`)t.gold-=e.amt;if(e.cur===`gem`)t.gem-=e.amt;if(!i.ownedCos.includes(e.id))i.ownedCos.push(e.id);if(e.kind)i.equip[e.kind]=e.id;a(`rare`);s();c(`shop3`);o(y(`buy`,`${e.fullName||e.name} 챙겼어요!`));E=null;W()}function U(e){const t=document.querySelectorAll(`#pday-nav > button`);if(t.length){t.forEach(t=>{const n=t.dataset.t===`0`;const r=t.dataset.t===`2`;if(e&&n)t.classList.remove(`calm-shut`);const i=e?n:r;t.classList.toggle(`on`,i);t.toggleAttribute(`aria-current`,i)})}const n=document.querySelectorAll(`#hm-nav > button`);if(n.length)n.forEach((t,n)=>t.classList.toggle(`on`,e?n===0:n===2));const r=document.querySelectorAll(`#tab > div`);if(r.length)r.forEach((t,n)=>t.classList.toggle(`on`,e?n===0:n===2));if(e&&window.PMAIN?.tabOn){try{PMAIN.tabOn(0)}catch{}}}function W(){if(!O||!O.isConnected)return;if(d&&!C.ride_06)C=b();const e=n();const t=x[w];const a=x[(w+x.length-1)%x.length];const o=x[(w+1)%x.length];const s=e?.gold??0;const c=e?.gem??0;const l=!e?.shop?.free;const u=[N,P,F,I,L];O.innerHTML=`
      <header class="s3-top">
        <div class="s3-title-wrap">
          <div class="s3-title-row">
            <h1 class="s3-title">퇴근길 골목 시장</h1>
            <button type="button" class="s3-q" data-help="1" aria-label="도움말">?</button>
          </div>
          <span class="s3-trial-sub">시험판: 모든 상품 돈 없이 받기</span>
        </div>
        <div class="s3-cur">
          <span class="s3-pill"><img src="prime/art/p/coin.webp" alt="">${r(s)}</span>
          <span class="s3-pill"><img src="prime/art/p/gem.webp" alt="">${r(c)}</span>
        </div>
        <button type="button" class="s3-info-btn" data-info="1"><span>영수증</span><span>확률</span></button>
      </header>

      <div class="s3-alley-roof">
        <div class="s3-peek left" style="background:${a.c1}" aria-hidden="true"></div>
        <div class="s3-awning-wrap">
          ${m(t.c1,t.c2)}
          <div class="s3-shop-sign">
            <span>${i(t.name)}</span>
            <small>${w+1}/5</small>
          </div>
        </div>
        <div class="s3-peek right" style="background:${o.c1}" aria-hidden="true"></div>
        <button type="button" class="s3-nav-btn prev" data-step="-1" aria-label="이전 가게"><span class="s3-nav-dot">‹</span></button>
        <button type="button" class="s3-nav-btn next" data-step="1" aria-label="다음 가게"><span class="s3-nav-dot">›</span></button>
      </div>

      <main class="s3-stage ${t.theme}">
        ${u[w]()}
      </main>

      ${M(t,w===0)}

      <nav class="s3-map" aria-label="골목 가게 지도">
        <div class="s3-signs">
          ${x.map((e,t)=>`
            <button type="button" class="s3-sign ${t===w?`on`:``}" data-go-shop="${t}">
              ${t===0&&l?`<span class="s3-sign-dot"></span>`:``}
              <span class="s3-sign-ic">${e.ownerArt}</span>
              <span>${i(e.short)}</span>
            </button>
          `).join(``)}
        </div>
      </nav>

      ${R()}
      ${z()}
    `;G();U(true)}function G(){if(!O)return;O.querySelectorAll(`[data-go-shop]`).forEach(e=>{e.onclick=()=>{w=+e.dataset.goShop;E=null;a(`tap`);W()}});O.querySelectorAll(`[data-step]`).forEach(e=>{e.onclick=()=>{w=(w+ +e.dataset.step+x.length)%x.length;E=null;a(`tap`);W()}});O.querySelectorAll(`[data-inspect]`).forEach(e=>{e.onclick=()=>{E=e.dataset.inspect;a(`tap`);W()}});O.querySelectorAll(`[data-dcat]`).forEach(e=>{e.onclick=()=>{T=e.dataset.dcat;a(`tap`);W()}});O.querySelectorAll(`[data-refresh]`).forEach(e=>{e.onclick=()=>{const e=u();if(e.refreshed)return o(`무료 바꾸기는 하루 한 번이에요`);e.refreshed=true;c(`shop3`);a(`tap`);o(`오늘의 좌판 물건을 새로 깔았어요!`);W()}});O.querySelectorAll(`[data-help]`).forEach(e=>{e.onclick=()=>{a(`tap`);if(window.TUTOR?.open){window.TUTOR.open(`shop`);return}if(window.SHOP2?.promise){window.SHOP2.promise();return}D=true;W()}});O.querySelectorAll(`[data-info]`).forEach(e=>{e.onclick=()=>{D=true;a(`tap`);W()}});O.querySelectorAll(`[data-real-odds]`).forEach(e=>{e.onclick=()=>{D=false;W();window.ODDS?.open?.()}});O.querySelectorAll(`[data-real-limit]`).forEach(e=>{e.onclick=()=>{D=false;W();window.SHOP2?.limit?.()}});O.querySelectorAll(`[data-open-skinbox]`).forEach(e=>{e.onclick=()=>{if(window.SKINBOX?.open){SKINBOX.open();return}o(`스킨 상자 화면을 열었어요`)}});O.querySelectorAll(`[data-close-info]`).forEach(e=>{e.onclick=t=>{if(e.classList.contains(`s3-sheet-dim`)&&t.target!==e)return;D=false;W()}});O.querySelectorAll(`[data-close-sheet]`).forEach(e=>{e.onclick=t=>{if(e.classList.contains(`s3-sheet-dim`)&&t.target!==e)return;E=null;W()}});O.querySelectorAll(`[data-replay]`).forEach(e=>{e.onclick=()=>{a(`tap`);W()}});O.querySelectorAll(`[data-buy-it]`).forEach(e=>{e.onclick=()=>H(C[e.dataset.buyIt])})}let K=null;function q(){if(K){K.disconnect();K=null}document.body.classList.remove(`s3-open`);O?.remove();O=null}function J(e=0,t=null){f();C=b();document.querySelectorAll(`.k-pg:not(#s3-root)`).forEach(e=>e.remove());document.body.classList.add(`s3-open`);w=Math.max(0,Math.min(x.length-1,Number(e)||0));E=t||null;D=false;if(!O||!O.isConnected){O=document.createElement(`section`);O.id=`s3-root`;O.className=`k-pg s3-pg`;O.setAttribute(`aria-label`,`퇴근길 골목 시장`);document.body.appendChild(O);if(K)K.disconnect();K=new MutationObserver(()=>{if(O&&!O.isConnected){document.body.classList.remove(`s3-open`);O=null;if(K){K.disconnect();K=null}}});K.observe(document.body,{childList:true})}W();setTimeout(()=>U(true),120)}document.addEventListener(`click`,e=>{const t=e.target.closest?.(`#pday-nav > button`);if(t&&O&&t.dataset.t!==`0`)q();const n=e.target.closest?.(`#hm-nav > button`);if(n&&O){const e=[...n.parentElement.children].indexOf(n);if(e!==0)q()}const r=e.target.closest?.(`#tab > div`);if(r&&O){const e=[...r.parentElement.children].indexOf(r);if(e!==0)q()}},true);const Y=window.SHOP2?.re;if(window.SHOP2){window.SHOP2.re=()=>{try{Y?.()}catch{}if(O?.isConnected)W()}}if(window.PSHOP){window.PSHOP._origOpen=window.PSHOP.open;window.PSHOP.open=J}window.openShop=J;if(typeof openShop!==`undefined`){try{openShop=J}catch{}}if(typeof BUS!==`undefined`){BUS.on(`day`,()=>{if(O?.isConnected)W()})}window.SHOP3={open:J,close:q,takeFree:V,freeDef:B,re:()=>{if(O?.isConnected)W()},go:e=>{w=Math.max(0,Math.min(x.length-1,Number(e)||0));E=null;W()},inspect:e=>{E=e;W()},get data(){return d},get items(){return C},get state(){return u()}}})();
};
// p-drawfast.js
window.__D23.rest[88]=()=>{
;(()=>{"use strict";if(window.PDRAWFAST)return;const e=`prime/art/`;const t=`#342520`;const n=32;const r=Math.PI*2;const i=n/r;const a=10;const o=e=>Math.round(e).toLocaleString(`ko-KR`);const s=e=>new Promise(t=>setTimeout(t,e));const c=()=>{const e=document.body.offsetHeight;return e<=720?`pf-sm`:e>=880?`pf-lg`:``};const l=Object.create(null);const u=e=>l[e]||(l[e]=Object.assign(new Image,{src:e}));const d=()=>{const e=window.IND?.[S.ind]?.[1]||`it`;const t=u(`prime/bg/${e}-1.webp`);if(t.naturalWidth)return t;return u(`prime/bg/it-1.webp`)};const f=()=>u(`${e}p/k-boxes.webp`);const p=new Map;function m(e,t,n,r){const i=window.IND?.[S.ind]?.[1]||`it`;const a=d();const o=f();const s=Math.max(0,Math.min(5,n|0));const c=`${e}|${t}|${s}|${i}|${a.naturalWidth?1:0}|${o.naturalWidth?1:0}|${r}`;const l=p.get(c);if(l)return l;const u=document.createElement(`canvas`);u.width=Math.round(390*r);u.height=Math.round(e*r);const m=u.getContext(`2d`,{alpha:false});m.setTransform(r,0,0,r,0,0);const h=t-26;m.fillStyle=`#f2e6cf`;m.fillRect(0,0,390,h+4);if(a.naturalWidth){const e=a.naturalWidth,t=a.naturalHeight;const n=t*.08,r=t*.6;const i=h+8;const o=Math.round(390*r/e);const s=Math.max(o,i);const c=Math.round(s*e/r);const l=Math.round((390-c)/2);m.drawImage(a,0,n,e,r,l,h-s+6,c,s);m.fillStyle=`rgba(255, 250, 240, 0.16)`;m.fillRect(0,0,390,h+4)}else{m.fillStyle=`#bfe5f3`;m.fillRect(36,Math.max(20,h-210),318,165);m.fillStyle=`#9fd3e8`;m.fillRect(58,Math.max(60,h-140),46,95);m.fillRect(118,Math.max(46,h-160),58,115);m.fillRect(216,Math.max(52,h-150),54,105);m.fillRect(284,Math.max(70,h-130),48,85);m.strokeStyle=`#796557`;m.lineWidth=3;m.strokeRect(36,Math.max(20,h-210),318,165)}m.fillStyle=`#f0d7a2`;m.fillRect(0,h,390,e-h);m.fillStyle=`#e4ae78`;m.fillRect(0,h,390,12);m.fillStyle=`#c98a52`;m.fillRect(0,h+12,390,6);m.fillStyle=`#fff4d8`;m.fillRect(18,h+30,86,4);m.fillRect(272,h+42,98,4);m.fillRect(128,h+62,110,3);m.fillStyle=`#796557`;m.fillRect(0,h-2,390,3);m.fillRect(0,h+16,390,2);if(o.naturalWidth){const e=s>=4?76:s>=2?66:56;const t=e*o.naturalHeight/o.naturalWidth;m.drawImage(o,-12,h+16-t,e,t);if(s>=1){const e=54+s*5;const t=e*o.naturalHeight/o.naturalWidth;m.save();m.translate(398,h+18-t);m.scale(-1,1);m.drawImage(o,0,0,e,t);m.restore()}}if(p.size>10)p.clear();p.set(c,u);return u}const h=new Map;function g(e,t,i,a){const o=`${t}|${i}|${a}`;const s=h.get(o);if(s)return s;const c=e(t,i);const l=i*2+4;const u=Math.ceil(l*a);const d=u*.5;const f=l*.5;const p=document.createElement(`canvas`);p.width=u*n;p.height=u;const m=p.getContext(`2d`);for(let e=0;e<n;e++){const t=e*r/n;m.save();m.translate(e*u+d,d);m.rotate(t);m.scale(a,a);m.drawImage(c,-f,-f,l,l);m.restore()}const g={cv:p,cellPx:u,halfCss:f};if(h.size>24)h.clear();h.set(o,g);return g}const _=new Map;function v(e,t,n,r){if(!e||!e.naturalWidth||!(t>0))return null;const i=Math.max(1,Math.round(t*r));const a=Math.max(1,Math.round(n*r));const o=`${e.src}|${i}x${a}`;const s=_.get(o);if(s)return s;const c=document.createElement(`canvas`);c.width=i;c.height=a;c.getContext(`2d`).drawImage(e,0,0,i,a);if(_.size>12)_.clear();_.set(o,c);return c}const y=new Map;function b(e,t,n,r){const i=`${t}|${n}|${r}`;const a=y.get(i);if(a)return a;const o=e(t,n);if(!o)return null;const s=Math.ceil(46*r);const c=document.createElement(`canvas`);c.width=s;c.height=s;c.getContext(`2d`).drawImage(o,0,0,s,s);if(y.size>96)y.clear();y.set(i,c);return c}function x(e){const t=e.parts.flatMap(e=>e.tail?[...e.L,e.tail]:e.L);const n=t.filter(e=>e.up);if(n.length){n.sort((e,t)=>stepOf(t.t,t.q)-stepOf(e.t,e.q)||(t.tailor?1:0)-(e.tailor?1:0));return n[0]}return e.best||t[0]}function C(e,t){const{F:n,FREE:r}=e;const i=t.gift?r.days[Math.max(0,n.n-1)]||r.pour:t.n;const a=t.gift?Math.max(1,Math.ceil(i/r.pour)):1;const o=t.gift?Math.min(i,Math.max(t.n,i-n.left)):t.n;const s=t.gift?Math.min(a,Math.max(1,Math.ceil(o/r.pour))):1;return{dayTotal:i,totalB:a,curB:s,leftAfter:n.left}}function w(e,t,n){if(n<=t)return 0;const r=t>0?(n-t)/t:.5;if(e>=3||r>=.35)return 3;if(e>=2||r>=.14)return 2;return 1}function T(e,t,n){if(e.heroT>-5)return DOLL.at(`slam`,e.heroT);if(!e.cheer){const e=Math.sin(t*7)*.5+.5;return[0,-34-e*8,50-e*6,-1,0,-e*3,1,6-e*8,-1]}if(n<=0){const e=Math.sin(t*3.2)*.5+.5;return[0,-26,54,0,0,0,1,10,e*3]}if(n===1){const e=Math.sin(t*8.5)*.5+.5;return[0,-56-e*12,46-e*10,-2,0,-e*7,1,-24-e*12,-3]}const r=Math.sin(t*10.5)*.5+.5;return[0,-78-r*14,34-r*8,-3,2,-r*12,1,-46-r*16,-4]}function E(e,t,n,r,i,a){e.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;const o=i%2?r*.36:r;const s=t+Math.cos(a)*o,c=n+Math.sin(a)*o;i?e.lineTo(s,c):e.moveTo(s,c)}e.closePath();e.fillStyle=i;e.fill();if(a){e.strokeStyle=a;e.lineWidth=1.6;e.stroke()}}function ee(e,n,r,i,a){if(!n||!window.RIG)return;const o=RIG.body[n.body],s=RIG.head[n.head];if(!o||!s)return;const c=r.p,l=r.H,u=Math.PI/180;const d=l*.475/o.b1.h,f=l*.56/274;const p=c[6]===2?o.b2:o.b1;const m=p.h*d*(1+(r.breath||0));const h=-p.neck*d+(c[6]===2?4:0)*l/140;const g=-m;const _=s.w*f,v=s.h*f;e.save();e.translate(r.x+c[4]*l/140,r.y+c[5]*l/140);e.rotate(c[3]*u);e.translate(h+p.neck*d,g+13*l/140);e.rotate((c[8]-c[3]*.5)*u);e.translate(-s.nx*f,-(s.cy||s.h)*f);const y=_*.469,b=v*.661;const x=_*.773,C=v*.658;const w=_*.633,T=v*.776;if(i<=0){const n=_*.89,r=v*.53+Math.sin(a*5)*1.5;e.fillStyle=`#9adcf4`;e.strokeStyle=t;e.lineWidth=1.6;e.beginPath();e.moveTo(n,r-6);e.quadraticCurveTo(n+5,r+2,n,r+6);e.quadraticCurveTo(n-5,r+2,n,r-6);e.closePath();e.fill();e.stroke();e.restore();return}e.fillStyle=`#ffdcc0`;e.beginPath();e.ellipse(w,T,_*.085,v*.036,0,0,Math.PI*2);e.fill();e.fillStyle=i>=3?`#ff8b7e`:`#ffa598`;e.beginPath();e.ellipse(_*.36,v*.75,_*.068,v*.034,0,0,Math.PI*2);e.ellipse(_*.85,v*.745,_*.056,v*.032,0,0,Math.PI*2);e.fill();if(i===1){e.fillStyle=`#fff`;e.beginPath();e.arc(y-1.2,b-1.4,Math.max(1.5,_*.017),0,Math.PI*2);e.arc(x-1.2,C-1.4,Math.max(1.5,_*.017),0,Math.PI*2);e.fill();e.strokeStyle=t;e.lineWidth=2.2;e.lineCap=`round`;e.beginPath();e.arc(w,T-2,_*.068,.15*Math.PI,.85*Math.PI);e.stroke()}else if(i===2){for(const[n,r]of[[y,b],[x,C]]){e.fillStyle=t;e.beginPath();e.arc(n,r,Math.max(3.4,_*.041),0,Math.PI*2);e.fill();e.fillStyle=`#fff`;e.beginPath();e.arc(n-1.5,r-1.6,Math.max(1.9,_*.022),0,Math.PI*2);e.fill()}const n=_*.092,r=v*.072;e.fillStyle=`#e5534b`;e.strokeStyle=t;e.lineWidth=2;e.beginPath();e.moveTo(w-n,T-2);e.lineTo(w+n,T-2);e.quadraticCurveTo(w,T+r*1.45,w-n,T-2);e.closePath();e.fill();e.stroke();const i=Math.sin(a*10)*2;e.save();e.translate(_*.06,v*.24+i);e.rotate(-.22);e.fillStyle=`#ff9d2b`;e.strokeStyle=t;e.lineWidth=2.2;e.beginPath();e.roundRect(-3.5,-14,7,13,3);e.fill();e.stroke();e.beginPath();e.arc(0,5,3.6,0,Math.PI*2);e.fill();e.stroke();e.restore()}else{for(const[n,r]of[[y,b],[x,C]]){e.fillStyle=t;e.beginPath();e.arc(n,r,Math.max(4.4,_*.052),0,Math.PI*2);e.fill();E(e,n,r,Math.max(5.5,_*.066),`#ffd94d`,t);e.fillStyle=`#fff`;e.beginPath();e.arc(n,r,Math.max(1.6,_*.018),0,Math.PI*2);e.fill()}const n=_*.115,r=v*.095;e.fillStyle=`#e5534b`;e.strokeStyle=t;e.lineWidth=2.2;e.beginPath();e.moveTo(w-n,T-3);e.lineTo(w+n,T-3);e.quadraticCurveTo(w,T+r*1.55,w-n,T-3);e.closePath();e.fill();e.stroke();e.fillStyle=`#fff`;e.fillRect(w-n*.65,T-2,n*1.3,3);const i=Math.sin(a*9)*2;E(e,_*.05,v*.28+i,9,`#ffd94d`,t);E(e,_*.96,v*.24-i,8,`#74e0c8`,t);E(e,_*.16,v*.12-i,6,`#fff`,t)}e.restore()}const D=new Map;function te(e,t,n,i,o,s){if(!e||typeof DOLL===`undefined`)return null;const c=`${e.body}|${e.head}|${e.wp}|${t}|${n}|${i?1:0}|${o}|${s}`;const l=D.get(c);if(l)return l;const u=!i?7:n<=0?3.2:n===1?8.5:10.5;const d=o/a*r/u;const f={heroT:-9,cheer:i};const p=T(f,d,n);const m=200,h=Math.round(t+72);const g=96,_=h-16;const v=document.createElement(`canvas`);v.width=Math.ceil(m*s);v.height=Math.ceil(h*s);const y=v.getContext(`2d`);y.setTransform(s,0,0,s,0,0);const b={x:g,y:_,H:t,p,breath:Math.sin(d*5)*.014};if(!DOLL.draw(y,{...e,...b}))return null;ee(y,e,b,n,d);const x={cv:v,pw:v.width,ph:v.height,axPx:Math.round(g*s),ayPx:Math.round(_*s)};if(D.size>80)D.clear();D.set(c,x);return x}function O(e,t){const n=Math.ceil(e);const r=1/n;const i=Math.ceil(390/n)+1;const a=Math.ceil((t+80)/n)+1;const o=i*a;const s=new Int16Array(o);let c=new Int16Array(256);const l=e*e;const u=(t,n)=>{const r=n.y-t.y;if(r>e||r<-e)return;const i=n.x-t.x;if(i>e||i<-e)return;const a=i*i+r*r;if(a>=l)return;const o=Math.sqrt(a)||.01;const s=Math.min(5,(e-o)*.5)/o;const c=i*s,u=r*s;t.x-=c;t.y-=u;n.x+=c;n.y+=u};const d=(e,t,n)=>{for(let r=n;r!==-1;r=c[r])u(t,e[r])};return function e(t,n){if(n>c.length)c=new Int16Array(Math.max(n*2,256));s.fill(-1);for(let e=0;e<n;e++){const n=t[e];let o=n.x*r|0;let l=(n.y+40)*r|0;if(o<0)o=0;else if(o>=i)o=i-1;if(l<0)l=0;else if(l>=a)l=a-1;const u=l*i+o;c[e]=s[u];s[u]=e}for(let e=0;e<a;e++){const n=e*i;const r=n+i;const o=e+1<a;for(let e=0;e<i;e++){const a=n+e;for(let n=s[a];n!==-1;n=c[n]){const l=t[n];d(t,l,c[n]);if(e+1<i)d(t,l,s[a+1]);if(o){if(e>0)d(t,l,s[r+e-1]);d(t,l,s[r+e]);if(e+1<i)d(t,l,s[r+e+1])}}}}}}const k=window.PDRAWFAST={version:1,pouring:false,last:null,getBgCanvas:m,getBallStrip:g,getMachSpr:v,getFastItemSpr:b,createGrid:O,_hooked:false};function A(){if(k._hooked||!window.PFREE||typeof PFREE.show!==`function`)return;k._hooked=true;const e=PFREE.show;k.origShow=e;if(window.WELCOME?._hooked){PFREE.show=async function t(n,r){const i=window.STILL;k.pouring=true;window.STILL=true;try{return await e.call(this,n,r)}finally{k.pouring=false;window.STILL=i;try{window.FASTHAS?.run?.()}catch{}}};return}PFREE.show=async function e(_,j){if(!j)return _.shut();const{F:ie,FREE:f,S:p,MS:h,COL:l,INK:y,ballSpr:E,itemSpr:D,cell:A,reveal:ne,last1:re,result:u,layer:d,tapOn:ae,snd:M,short:oe,calm:se,now:N}=_;const ce=N();const P=document.body.offsetHeight||844;const F=P<=720;const I=F?14.5:16;const le=P-6;const ue=F?114:138;const L=264,z=ue*1.02;const B=C(_,j);const de=j.gift?ie.left+j.n:Math.floor(p.cap)+j.n;const et=j.gift?B.totalB>1?`무료 ${o(B.dayTotal)}개 · ${B.curB}/${B.totalB} 묶음`:WORD2(`무료 캡슐 ${o(j.n)}개`):WORD2(`캡슐 ${o(j.n)}개 쏟기`);if(j.gift&&ie.n===1&&B.curB===1)PFREE._setDay1StartPw?.(j.pw0);const V=d(`fd-p pr pfr pf-pour ${c()}`,`
        <canvas class="fd-cv"></canvas>
        <div class="pf-pbar">
          <span class="pf-pbar-l">${et}</span>
          <b class="pf-pbar-r">남은 <em>${o(de)}</em>개</b>
        </div>
        <div class="fd-tray pf-ptray">${j.g0.map((e,t)=>`<div>${A(t,e)}</div>`).join(``)}</div>
        <div class="fd-n pf-pnum"><b>0</b><span>/ ${o(j.n)}</span></div>
        <div class="fd-ft pf-pft"><button class="x fd-skip l-btn sm" data-x="1">건너뛰기</button></div>
      `);try{window.FASTHAS?.run?.()}catch{}const tt=window.STILL;k.pouring=true;window.STILL=true;const H=V.querySelector(`canvas`);const U=H.getContext(`2d`,{alpha:false});const nt=V.querySelector(`.fd-n b`);const rt=V.querySelector(`.pf-pbar-r em`);const it=[...V.querySelectorAll(`.fd-tray>div`)];const W=Math.min(2,Math.max(1,devicePixelRatio||2));const at=Math.round(390*W);const ot=Math.round(P*W);H.width=at;H.height=ot;const st=j.g0.map(e=>e?stepOf(e.t,e.q):-1);const ct=()=>p.taps&&typeof doll===`function`?doll():null;const lt=V.getBoundingClientRect(),ut=(lt.width||390)/390;const dt=it.map(e=>{const t=e.getBoundingClientRect();return[(t.left+t.width/2-lt.left)/ut,(t.top+t.height/2-lt.top)/ut]});const en=x(j);const tn=j.slots.length>0&&j.pw1>j.pw0;const nn=j.gift&&ie.left===0&&tn;const rn=!tn?0:nn?3:w(en?en.t:0,j.pw0,j.pw1);const G=[],K=[],q=[],J=[];const Y={heroT:-9,cheer:false,base:0,sq:0,jit:0,shake:0,wp:j.doll,new:false,mood:1,top:0,res:false,boxesLeft:j.gift?Math.ceil(de/f.pour):1};let X=0,an=-1,on=null,sn=null,Z=false;const cn=new Promise(e=>{on=e});const ln=e=>Promise.race([s(e),cn]);const un=()=>Promise.race([new Promise(e=>requestAnimationFrame(e)),cn]);ae(V.querySelector(`.fd-skip`),()=>{SND.fx(`tap`);Z=true;on()});V.onclick=()=>sn?.();const dn=new Set;for(const e of j.parts){for(const t of e.L)dn.add(t.t);if(e.tail)dn.add(e.tail.t)}const er=Object.create(null);for(const e of dn)er[e]=g(E,e,I,W);m(P,P-40,Y.boxesLeft,W);let tr=0;const nr=(e,t,n=true)=>{const r=stepOf(t.t,t.q);if(r<=st[e]&&n!==`set`)return;st[e]=r;if(t.t>=3)Y.mood=Math.max(Y.mood,3);else if(t.t>=2)Y.mood=Math.max(Y.mood,2);else Y.mood=Math.max(Y.mood,1);it[e].innerHTML=A(e,t);if(n===true){const t=N();if(t-tr>70){tr=t;it[e].firstElementChild?.animate([{transform:`scale(1.45)`},{transform:`scale(.9)`,offset:.6},{transform:`none`}],{duration:190})}M(`put`,`cap`,.06)}};const rr=(e,t=false)=>{X=e;if(e===an&&!t)return;an=e;nt.textContent=o(e);const n=Math.max(0,de-e);if(rt)rt.textContent=o(n);if(j.gift)Y.boxesLeft=Math.ceil(n/f.pour)};const ir=I*2+.6;const ar=O(ir,P);let or=0,Q=0,sr=0;const cr=e=>{const t=G.length;if(!t)return;const n=1/e;const r=le-I;const i=I+2;const a=388-I;for(let n=0;n<t;n++){const t=G[n];t.age+=e;t.vy+=3e3*e;t.px=t.x;t.py=t.y;t.x+=t.vx*e;t.y+=t.vy*e}for(let e=0;e<4;e++){ar(G,t);for(let e=0;e<t;e++){const t=G[e];if(t.y>r){t.y=r;t.fl=1}if(t.x<i){t.x=i;t.wl=1}if(t.x>a){t.x=a;t.wl=1}}}for(let r=0;r<t;r++){const t=G[r];const i=t.vy;let a=(t.x-t.px)*n;let o=(t.y-t.py)*n;if(i>420&&o<i*.4){o=-i*.2;if(!t.snd){t.snd=1;if(++or%4===0)M(`drop`,`pop`,.045,{n:Math.min(7,or/14|0)})}}const s=t.age>.5?1300:1600;const c=a*a+o*o;if(c>s*s){const e=s/Math.sqrt(c);a*=e;o*=e}if(t.wl&&Math.abs(a)<60)a=t.x<195?60:-60;t.wl=0;a*=t.fl?.93:.996;o*=.996;t.vx=a;t.vy=o;t.a+=a*e/I;t.fl=0}};const lr=load(machPic());const ur=(e,t,r)=>{const a=e.x2.t;const o=er[a]||(er[a]=g(E,a,I,W));const s=e.age<.08?Math.min(1,.3+e.age*9):1;let c=e.a;if(e.wob)c+=Math.sin(Q*60)*.22;const l=Math.round(c*i)%n+n&31;const u=o.cellPx;const d=l*u;if(s>=1&&!e.wob){const n=Math.round((e.x-o.halfCss)*W)+t;const i=Math.round((e.y-o.halfCss)*W)+r;U.drawImage(o.cv,d,0,u,u,n,i,u,u)}else{const n=e.wob?s*1.12:s;const i=Math.round(u*n);const a=Math.round(e.x*W-i*.5)+t;const c=Math.round(e.y*W-i*.5)+r;U.drawImage(o.cv,d,0,u,u,a,c,i,i)}};function dr(e){if(!H.isConnected)return;if(_.getLive()!==V&&!Y.res)return;requestAnimationFrame(dr);const n=Math.min(.04,(e-(sr||e))/1e3);sr=e;Q+=n;const i=Math.min(3,Math.max(1,Math.round(n/.0085)));for(let e=0;e<i&&n;e++)cr(n/i);const o=G.length;let s=0;for(let e=0;e<o;e++)if(G[e].age>.42)s++;const c=s*I*I*3.14/.8/386;const l=Math.max(0,c-I*1.2);Y.base+=(l-Y.base)*Math.min(1,n*11);if(Y.heroT>-5){Y.heroT+=n*1e3/h.hit;if(Y.heroT>1)Y.heroT=-9}Y.sq*=Math.exp(-n*13);Y.shake*=Math.exp(-n*11);const u=P-40-Y.base;const d=Y.shake>.02&&!se;const f=d?(R()-.5)*16*Y.shake:0;const p=d?(R()-.5)*16*Y.shake:0;const g=Math.round(f*W);const b=Math.round(p*W);const x=m(P,P-40,Y.boxesLeft,W);U.setTransform(1,0,0,1,0,0);if(g||b){U.fillStyle=`#f0d7a2`;U.fillRect(0,0,at,ot);U.drawImage(x,g,b)}else{U.drawImage(x,0,0)}for(let e=0;e<o;e++){const t=G[e];if(t.z)ur(t,g,b)}const C=load(machPic());const w=C.naturalWidth?C:lr;const E=z*w.naturalWidth/(w.naturalHeight||1);if(Y.base<4){U.setTransform(W,0,0,W,g,b);U.fillStyle=`#3425202b`;U.beginPath();U.ellipse(L,P-37,E*.48,7,0,0,7);U.fill();U.beginPath();U.ellipse(106,P-37,38,7,0,0,7);U.fill()}if(E>0){const e=v(w,E,z,W);const t=Y.jit?Math.sin(Q*70)*.045*Y.jit:0;const n=Y.jit?Math.abs(Math.sin(Q*35))*5*Y.jit:0;const r=1+Y.sq*.3;const i=1-Y.sq*.42+(Y.jit?Math.sin(Q*50)*.05*Y.jit:0);if(e&&!t&&Math.abs(r-1)<.005&&Math.abs(i-1)<.005){U.setTransform(1,0,0,1,0,0);U.drawImage(e,Math.round((L-E*.5)*W)+g,Math.round((u+2-n-z)*W)+b)}else{U.setTransform(W,0,0,W,g,b);U.save();U.translate(L,u+2-n);if(t)U.rotate(t);U.scale(r,i);U.drawImage(e||w,-E*.5,-z,E,z);U.restore()}}const D=Y.cheer?rn:Y.mood;const O=Y.new&&ct();const k=O||Y.wp;if(k){if(Y.heroT>-5){U.setTransform(W,0,0,W,g,b);const e=T(Y,Q,D);const t={x:106,y:u,H:ue,p:e,breath:Math.sin(Q*5)*.014};const n=O&&DOLL.draw(U,{...O,...t})?O:Y.wp&&DOLL.draw(U,{...Y.wp,...t})?Y.wp:null;if(n)ee(U,n,t,D,Q)}else{const e=!Y.cheer?7:D<=0?3.2:D===1?8.5:10.5;const t=(Math.floor(Q*e/r*a)%a+a)%a;const n=te(k,ue,D,Y.cheer,t,W)||(O&&Y.wp?te(Y.wp,ue,D,Y.cheer,t,W):null);if(n){U.setTransform(1,0,0,1,0,0);U.drawImage(n.cv,Math.round(106*W)-n.axPx+g,Math.round(u*W)-n.ayPx+b)}}}U.setTransform(1,0,0,1,0,0);for(let e=0;e<o;e++){const t=G[e];if(!t.z)ur(t,g,b)}if(K.length||J.length||q.length){U.setTransform(W,0,0,W,g,b)}if(K.length){const e=Y.top||0;U.strokeStyle=y;U.lineWidth=1.2;for(let t=K.length;t--;){const r=K[t];r.y+=r.v*n;r.a+=r.s*n;if(r.y>P-e-56){K.splice(t,1);continue}U.save();U.translate(r.x+Math.sin(r.y/34+t)*9,r.y+e);U.rotate(r.a);U.scale(1,Math.cos(r.a*1.7)*.6+.5);U.fillStyle=r.c;U.fillRect(-r.w*.5,-r.w*.35,r.w,r.w*.7);U.strokeRect(-r.w*.5,-r.w*.35,r.w,r.w*.7);U.restore()}}if(J.length){U.strokeStyle=t;U.lineCap=`round`;for(let t=J.length;t--;){const n=J[t],r=(e-n.t0)/200;if(r>=1){J.splice(t,1);continue}if(r<0)continue;U.lineWidth=2.6*(1-r);U.beginPath();const i=9+r*13,a=i+7*(1-r);for(let e=0;e<6;e++){const t=e*1.047+n.a;const r=Math.cos(t),o=Math.sin(t);U.moveTo(n.x+r*i,n.y+o*i);U.lineTo(n.x+r*a,n.y+o*a)}U.stroke()}}if(q.length){for(let t=q.length;t--;){const n=q[t],r=(e-n.t0)/n.d;if(r<0)continue;if(r>=1){q.splice(t,1);n.end?.();continue}const i=n.im;const a=r*r*(1.6-.6*r);let o,s,c;if(n.to){o=n.x+(n.to[0]-n.x)*a;s=n.y+(n.to[1]-n.y)*a-Math.sin(r*3.14)*40;c=1.15-.25*r}else{o=n.x;s=n.y-30*(1-(1-r)*(1-r));c=r<.25?.5+r*2.6:r<.6?1.15:1.15*(1-(r-.6)/.4)}if(i){const e=42*c;U.drawImage(i,o-e*.5,s-e*.5,e,e)}}}}_.setLive(V);_.setScene(Y);requestAnimationFrame(dr);f.phase=[{n:`open`,t:0}];const $=e=>f.phase.push({n:e,t:N()-ce});try{for(let e=0;e<j.parts.length&&!Z;e++){const t=j.parts[e],n=e===j.parts.length-1,r=X,i=t.L.length;Y.heroT=0;M(`swing`,`swing`,.02);await ln(h.hit*.55);if(Z)break;Y.sq=1;Y.shake=1;Y.jit=1;navigator.vibrate?.(40);M(`knock`,`hit`);$(`knock`);const a=N();let o=0;while(o<i&&!Z){const e=Math.min(1,(N()-a)/h.pour),n=Math.ceil(i*e**1.25);for(;o<n;o++){const e=(F?760:880)+R()*(F?440:600);const n=L+(R()-.5)*34,r=I+o*.618034%1*(390-2*I);G.push({x2:t.L[o],x:n,y:P-40-Y.base-z*.45,px:0,py:0,vx:(r-n)/(2*e/3e3+.05),vy:-e,a:R()*6.28,age:0,z:R()<.3,fl:0,wl:0,snd:0,wob:0,dead:0})}if(o!==X-r)rr(r+o);if(o<i)await un()}rr(r+i,true);Y.jit=0;if(Z)break;await ln(h.settle);if(Z)break;$(`poured`);const s=[...G].sort((e,t)=>e.y-t.y+(R()-.5)*60);const c=[],l=[];for(let e=0;e<s.length;e++){if(s[e].x2.stop){s[e].wob=1;c.push(s[e])}else l.push(s[e])}const u=N();let d=0;while(d<l.length&&!Z){const e=Math.ceil(l.length*Math.min(1,(N()-u)/h.pop));let t=false;for(;d<e;d++){const e=l[d],n=e.x2;e.dead=1;t=true;const r=N();J.push({x:e.x,y:e.y,a:e.a,t0:r});q.push({im:b(D,n.i,n.t,W),x:e.x,y:e.y,t0:r,d:n.up?h.fly:230,to:n.up?dt[n.i]:null,end:n.up?()=>nr(n.i,n):null});if(d%5===0)M(`pop`,`pop`,.04,{n:d/14|0})}if(t){let e=0;for(let t=0;t<G.length;t++){if(!G[t].dead)G[e++]=G[t]}G.length=e}if(d<l.length)await un()}if(Z)break;await ln(h.fly-60);$(`popped`);for(const e of c.sort((e,t)=>e.x2.t-t.x2.t)){if(Z)break;const t=G.indexOf(e);if(t>=0)G.splice(t,1);await ne(V,e,I,dt,nr,e=>{sn=e},cn,()=>Z);$(`stop `+oe(e.x2.t))}if(Z)break;t.g1.forEach((e,n)=>{if(e&&(!t.tail||t.tail.i!==n))nr(n,e)});if(t.tail){await re(V,t.tail,n?h.tail:h.tailMid,P-40-z*.4,dt,nr,e=>{sn=e},cn,Y,()=>rr(X+1,true));if(t.tail.i===0)Y.new=true;$(`tailor`)}}if(!V.isConnected)return;Y.cheer=Y.new=true;Y.mood=rn;if(j.gift)Y.boxesLeft=Math.ceil(ie.left/f.pour);const e=j.slots.length>0&&j.pw1>j.pw0;if(e&&!se){for(let e=0;e<42;e++){K.push({x:R()*390,y:-R()*280-10,v:125+R()*105,w:7+R()*7,a:R()*6,s:(R()-.5)*9,c:[`#ff9d2b`,`#2cc0a2`,`#f2574c`,`#ffd94d`,`#fff4d8`][e%5]})}}if(Z){G.length=q.length=J.length=Y.jit=Y.sq=0;rr(j.n,true)}else{M(e?`done`:`coin`,e?`rare`:`tap`);await ln(380)}f.last={ms:Math.round(N()-ce),skipped:Z,n:j.n,stops:j.stops,laps:f.phase};k.last={...f.last,dpr:W}}finally{k.pouring=false;window.STILL=tt;try{window.FASTHAS?.run?.()}catch{}}if(!V.isConnected)return;u(j)}}A();if(!k._hooked){document.addEventListener(`DOMContentLoaded`,A,{once:true})}})();
};
// p-shop4.js
window.__D23.rest[89]=()=>{
;(()=>{"use strict";if(window.SHOP4)return;const e=window.G2DATA,x=window.PARTS2;if(!e||e.old||!x?.screen){window.SHOP4={on:false};return}const C=e.gear,j=C.pay,i=`#392a24`,a=x.esc,o=(e,t)=>{try{const n=e();return n==null?t:n}catch{return t}};const s=()=>(typeof S!==`undefined`?S:window.S)||{},c=()=>+s().week?.clear||0,l=()=>+s().r||0;const u=()=>o(()=>+SAVE.now(),Date.now()),d=()=>Math.floor((u()+324e5)/864e5),f=e=>Math.round(e).toLocaleString(`ko-KR`),p=e=>`${f(e)}원`;const m=()=>!!window.PBUY?.on,h=C.promo.names,g=(e=`shop3`)=>{o(()=>SAVE.touch(e));o(()=>SAVE.save(e))};const _=(e=3)=>`stroke="${i}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;const v=(e,t)=>e===0||e!=null&&e!==``&&Number.isFinite(Number(e))?Math.max(0,Math.round(Number(e))):t;function y(){if(window.LEDGER21?.on){const e=LEDGER21.state();const t=e.lim>0?Math.min(100,Math.round(e.spent/e.lim*100)):e.spent>0?100:0;return{lim:e.lim,spent:e.spent,rem:e.left,left:e.left,pct:t,zero:e.zero,over:e.zero||e.spent>=e.lim,mock:true}}const e=s().shop||{};const t=v(e.lim,55e3);const n=v(e.spent,0);const r=Math.max(0,t-n);const i=t>0?Math.min(100,Math.round(n/t*100)):n>0?100:0;const a=t===0;const o=a||n>=t;return{lim:t,spent:n,rem:r,pct:i,zero:a,over:o,mock:false}}const b=()=>{const e=y(),t=e.mock&&m();const n=t?`모의 월 한도`:`월 한도`,r=t?`모의 사용`:`사용`;return`<div class="s4-capbar${e.over?` is-over`:``}${e.zero?` is-zero`:``}" role="status" aria-label="${n} ${a(p(e.lim))}, ${r} ${a(p(e.spent))}, 남음 ${a(p(e.rem))}"><span class="s4-cap-hd"><b>${n}</b><em>${p(e.lim)}</em></span><span class="s4-cap-tr" aria-hidden="true"><i style="width:${e.zero?100:e.pct}%"></i></span><span class="s4-cap-num"><span>${r} <b>${p(e.spent)}</b></span><span>남음 <b>${p(e.rem)}</b></span></span></div>`};const ee=(e=0)=>{const t=y(),n=t.mock&&m();const r=window.LEDGER21?.on?!LEDGER21.can(e):!m()&&(t.zero||t.spent+e>t.lim);const i=t.zero?`모의 결제 잠금`:r?`모의 한도 초과`:m()?`실제 지출 0원`:`자동 결제 없이 한 번만 진행돼요`;const o=n?`모의 월 한도`:`월 한도`,s=n?`모의 사용`:`사용`;return`<div class="s4-capcard${t.over||r?` is-over`:``}${t.zero?` is-zero`:``}"><div class="s4-capcard-top"><span>${o} <b>${p(t.lim)}</b></span><em>${a(i)}</em></div><div class="s4-cap-tr" aria-hidden="true"><i style="width:${t.zero?100:t.pct}%"></i></div><div class="s4-capcard-sub"><span>${s} <b>${p(t.spent)}</b></span><span>남음 <b>${p(t.rem)}</b></span></div></div>`};const t=`prime/art/p/`,n=`prime/team-art/`;const te=[[`weird_01`,`부장님이 버린 화분`,`버려진 화분`,`물 한 번 줬더니 잎이 벌떡 섰다`,360,`관심만 조금 줘도 살아나는 건 화분만이 아니다.`,`cut/room/f05/4.webp`],[`weird_09`,`이름 없는 머그컵`,`이름 없는 컵`,`탕비실 구석에서 사 년째 자리를 지킨다`,380,`아무도 안 쓰지만 버리면 왠지 서운한 터줏대감.`,`cut/ui/book-icons-b/3.webp`],[`weird_08`,`심 빠진 스테이플러`,`심 빠진 찰칵이`,`철컥 소리만 경쾌하고 종이는 안 찍힌다`,280,`겉보기엔 멀쩡한데 속이 비어 있는 월요일 같다.`,t+`k-staple.webp`],[`weird_11`,`2019년 탁상 달력`,`2019년 달력`,`달만 맞으면 아직 쓸 수 있다고 우긴다`,300,`요일은 안 맞아도 숫자는 여전히 예쁘다.`,`cut/ui/icons-menu-1/2.webp`],[`weird_12`,`줄이 꼬인 전화기`,`꼬인 전화기`,`풀려다 보니 매듭이 예술 작품이 됐다`,340,`아무도 못 푸는 채로 평화롭게 지내기로 했다.`,`cut/item2/item2-3/2.webp`],[`weird_13`,`비밀번호 적은 쪽지`,`비밀 쪽지`,`별표 네 개만 그려져 있어 아무도 모른다`,420,`보안 의식과 건망증이 완벽하게 화해한 결과.`,t+`k-memo.webp`],[`weird_14`,`안 나오는 볼펜`,`안 나오는 펜`,`낙서할 땐 잘 나오고 서명할 때만 멈춘다`,250,`종이 모서리에 동그라미 열 번 그리면 마음을 연다.`,t+`k-pen.webp`],[`weird_25`,`묶어 둔 회의록 뭉치`,`회의록 뭉치`,`결론은 다음 주에 다시 보기로 했다`,300,`두 시간의 열정이 끈 하나로 묶였다.`,n+`prop-papers.png`],[`weird_35`,`삐걱거리는 의자`,`삐걱 의자`,`앉을 때보다 일어날 때 더 크게 운다`,320,`퇴근하는 소리를 제일 먼저 알려 주는 친구.`,t+`k-chair.webp`],[`weird_37`,`빈 과자 선물 상자`,`빈 선물 상자`,`속은 비었는데 리본이 아까워 못 버렸다`,280,`결국 안에는 쓰지 않는 충전 줄이 가득 찼다.`,`cut/item2/item2-6/3.webp`],[`weird_38`,`반만 남은 지우개`,`반쪽 지우개`,`보고서보다 마음을 더 많이 지웠다`,300,`지우고 남은 가루까지 모으면 하나가 더 된다.`,`cut/item2/item2-5/3.webp`],[`weird_39`,`접어 둔 종이비행기`,`종이비행기`,`야근하던 밤 누군가 모니터 위에 올려 뒀다`,500,`말없이 놓인 작은 응원 하나가 밤을 덜 춥게 했다.`,t+`k-plane.webp`],[`weird_43`,`끝을 못 찾는 테이프`,`끝없는 테이프`,`손톱으로 석 달째 끝을 찾는 중이다`,280,`숨 참고 천천히 돌리면 가끔 찾아진다.`,`cut/item2/item2-4/4.webp`],[`weird_44`,`사원증 옛날 사진`,`옛날 사원증`,`입사 첫날 눈이 지금보다 두 배로 크다`,560,`피곤한 눈은 늘었지만 웃는 여유도 같이 늘었다.`,`cut/ui/book-icons-b/2.webp`],[`weird_45`,`지친 벽시계`,`지친 벽시계`,`다섯 시부터 여섯 시까지가 제일 느리다`,640,`고치지 않고 그대로 두니 볼 때마다 마음이 편하다.`,n+`prop-clock.png`],[`weird_53`,`눈이 마주친 자`,`눈 마주친 자`,`몇 센티인지 물으면 먼저 부끄러워한다`,300,`가끔 모니터 기울기를 재는 데 진지하게 쓴다.`,`cut/item2/item2-5/4.webp`],[`weird_54`,`웃는 종이 가방`,`웃는 봉투`,`무엇을 담아도 표정이 안 바뀐다`,340,`누가 짐 챙길 때 꺼내 주면 영웅이 된다.`,`prime/one-art/bag.webp`],[`weird_60`,`여섯 시 알림 쪽지`,`여섯 시 쪽지`,`모니터 귀퉁이에 붙인 오늘의 약속`,700,`오늘도 잊지 않고 꼭 제시간에 가기로 했다.`,`cut/item2/item2-1/2.webp`],[`weird_61`,`화난 방석`,`화난 방석`,`앉을 때마다 한숨 소리를 낸다`,420,`방석도 참는다. 하루 여덟 시간씩.`,`cut/item2/item2-3/1.webp`],[`weird_62`,`말대꾸하는 고깔`,`대꾸하는 고깔`,`가지 말라는 쪽으로만 가고 싶어진다`,460,`두 팔을 벌리고 있지만 안아 준 사람은 없었다.`,`cut/item2/item2-4/1.webp`],[`weird_63`,`변장한 톱니`,`변장한 톱니`,`안경만 쓰면 아무도 모를 줄 안다`,480,`아무도 못 알아봤다. 본인 생각으로는.`,`cut/item2/item2-5/2.webp`],[`weird_64`,`토스트 묻은 보고서`,`아침 보고서`,`아침을 먹은 사람은 셋으로 좁혀졌다`,320,`발자국 주인은 아직도 모른 척하고 있다.`,`cut/item2/item2-1/6.webp`],[`weird_65`,`발 달린 사과 편지`,`발 달린 편지`,`쓴 사람보다 먼저 도착했다`,440,`미안하다는 말은 이렇게 빨라야 한다.`,`cut/item2/item2-2/1.webp`],[`weird_66`,`점심 종`,`점심 종`,`열두 시 정각에만 맑은 소리가 난다`,520,`이 소리를 들으면 부장님도 말을 멈춘다.`,`cut/item2/item2-2/4.webp`],[`weird_67`,`도망가는 계약서`,`달리는 계약서`,`도장만 보면 뛰기 시작한다`,460,`잡으려면 도장을 등 뒤에 숨겨야 한다.`,`cut/item2/item2-4/6.webp`],[`weird_68`,`마음에 붙이는 밴드`,`마음 반창고`,`말에 베인 데 붙이면 조금 낫는다`,500,`한 통을 다 쓰는 데 일주일도 안 걸렸다.`,`cut/item2/item2-3/6.webp`],[`weird_69`,`혼자 쓰는 폭죽`,`혼자 쓰는 폭죽`,`정시에 나가는 날 한 발씩 쏜다`,540,`소리가 커서 아직 한 번도 못 쐈다.`,`cut/item2/item2-7/3.webp`],[`weird_70`,`참 잘했어요 별`,`칭찬 별`,`어른도 받으면 기분이 좋다`,360,`이마에 붙이고 퇴근한 사람이 있다고 한다.`,`cut/item2/item2-5/6.webp`],[`weird_71`,`회의실용 안대`,`회의실 안대`,`불이 꺼지는 발표 시간에 쓴다`,400,`깨어 보니 회의가 끝나 있었다.`,t+`k-nap.webp`],[`weird_72`,`졸린 스탠드`,`졸린 스탠드`,`야근을 제일 싫어하는 물건이다`,420,`아홉 시가 넘으면 스스로 고개를 숙인다.`,t+`k-lamp.webp`],[`weird_73`,`시무룩한 트로피`,`시무룩 트로피`,`참가상인데 참가를 안 했다`,580,`받은 날부터 표정이 한 번도 안 바뀌었다.`,`cut/ui/icons-menu-2/5.webp`],[`weird_74`,`붙여 쓰는 컵`,`붙여 쓴 컵`,`붙였더니 커피가 더 맛있다. 조금 샌다`,300,`금이 간 자리마다 얽힌 이야기가 하나씩 있다.`,`cut/item2/item2-4/5.webp`],[`weird_75`,`첫차 표지판`,`첫차 표지판`,`떼어 온 것은 아니라고 한다`,620,`이걸 보면 집에 가고 싶어진다. 그래서 치워졌다.`,`cut/item2/item2-1/5.webp`],[`weird_76`,`끝없는 영수증`,`끝없는 영수증`,`커피값만 모았는데 이만큼이다`,260,`제일 아래 줄에는 내일 살 커피가 적혀 있다.`,`cut/item2/item2-1/1.webp`],[`weird_77`,`야근 반대 비상벨`,`야근 비상벨`,`여섯 시가 넘으면 울린다고 믿고 산다`,660,`한 번도 안 울렸다. 믿음이 조금 흔들린다.`,t+`k-bell.webp`],[`weird_78`,`졸린 텔레비전`,`졸린 텔레비전`,`켜면 텔레비전이 먼저 잔다`,520,`제일 재미있는 채널은 꺼진 화면이었다.`,`cut/ui/goods-4/1.webp`],[`weird_79`,`선인장 그린 칠판`,`선인장 칠판`,`회의 내용은 없고 선인장만 있다`,440,`두 시간 회의에서 남은 유일한 결과물.`,`cut/item2/item2-6/1.webp`],[`weird_80`,`성격 급한 배터리`,`급한 배터리`,`100에서 1까지 5분이면 간다`,340,`나도 월요일엔 그렇다.`,`cut/item2/item2-3/4.webp`],[`weird_81`,`빨간 줄 공책`,`빨간 줄 공책`,`고칠 데가 없는데 줄부터 그어 놨다`,320,`맨 뒷장에 작게 잘했다고 적혀 있었다.`,`cut/item2/item2-2/5.webp`],[`weird_82`,`속삭이는 확성기`,`작은 확성기`,`크게 말하면 오히려 작게 나온다`,480,`회의실에 꼭 하나씩 있었으면 좋겠다.`,`cut/ui/icons-menu-2/1.webp`]];const w={desk:[[`desk_15`,`숨기 좋은 화분`,`숨는 화분`,`부장님 눈에 안 띄게 가려 준다`,`gold`,1200,n+`plant-1.png`],[`desk_21`,`이삿짐 아닌 상자`,`이삿짐 아님`,`그만둔다는 뜻은 아니라고 적어 두었다`,`gold`,1200,t+`k-boxes.webp`],[`desk_04`,`말 잘 듣는 다육이`,`착한 다육이`,`화나실 땐 말 대신 물 한 방울`,`gold`,2400,n+`plant-succ.png`],[`desk_24`,`말조심 안전모`,`말조심 안전모`,`말이 떨어질 때 쓴다`,`gold`,2400,`cut/ui/stat-icons-3/5.webp`],[`desk_20`,`회식 끝난 마이크`,`회식 마이크`,`아직 한 곡 남았다고 한다`,`gold`,4800,`cut/ui/suit-prop/3.webp`],[`desk_23`,`인사만 오는 우체통`,`인사 우체통`,`택배는 없고 인사만 들어 있다`,`gold`,4800,`cut/item2/item2-7/4.webp`],[`desk_25`,`월급 오르는 그림`,`월급 그림`,`그림이다`,`gold`,9e3,`cut/item2/item2-7/1.webp`],[`desk_22`,`사장님 옛날 의자`,`사장님 의자`,`앉으면 등이 저절로 펴진다`,`gold`,9e3,`cut/room/f02/4.webp`],[`desk_28`,`이름 없는 과녁`,`이름 없는 과녁`,`누구 얼굴도 안 붙어 있다. 정말이다`,`gold`,2400,`cut/ui/stat-icons-1/5.webp`],[`desk_29`,`회의용 담요`,`회의용 담요`,`낮잠이 아니라 생각하는 중이다`,`gold`,1200,`cut/ui/suit-prop/2.webp`],[`desk_30`,`퇴근만 찍는 사진기`,`퇴근 사진기`,`찍으면 모두 집에 가는 얼굴로 나온다`,`dia`,90,`cut/ui/icons-menu-1/4.webp`],[`desk_18`,`점심 휴가용 튜브`,`점심 튜브`,`탕비실에서도 뜬다`,`dia`,90,`cut/ui/suit-prop/1.webp`],[`desk_19`,`서랍 속 휴가`,`서랍 속 휴가`,`파라솔만 펴도 바다 소리가 난다`,`dia`,90,`cut/item2/item2-2/6.webp`],[`desk_16`,`부러운 금붕어`,`부러운 금붕어`,`들은 말을 3초 만에 잊는다`,`dia`,90,n+`prop-fish.png`],[`desk_17`,`내 집 마련 모형`,`내 집 마련`,`모형은 샀다`,`dia`,210,`cut/ui/suit-prop/4.webp`],[`desk_08`,`의자 뺏은 고양이`,`의자 고양이`,`비켜 달라고 하면 넥타이를 고쳐 맨다`,`dia`,210,t+`k-cat.webp`]],stamp:[[`stp_07`,`참 잘했어요 별`,`참 잘했어요`,`어른도 하루 끝엔 이 도장이 좋다`,`free`,1],[`stp_01`,`감자 도장`,`감자 도장`,`투박하게 찍으면 제일 정겹다`,`gold`,1200],[`stp_13`,`퇴근 발자국`,`퇴근 발자국`,`언제나 문 쪽으로 찍혀 있다`,`gold`,1200],[`stp_03`,`무 도장`,`무 도장`,`시원하게 쾅 찍으면 속이 풀린다`,`gold`,2400],[`stp_04`,`커피잔 자국`,`커피 자국`,`서류 모서리의 둥근 자국이 훈장이다`,`gold`,2400],[`stp_02`,`고양이 발바닥`,`고양이 발`,`말랑한 자국이 꾹 남는다`,`gold`,4800],[`stp_05`,`붓글씨 원`,`붓글씨 원`,`먹물이 뚝 떨어지게 크게 한 바퀴`,`dia`,30],[`stp_08`,`고슴도치 꾹`,`고슴도치 꾹`,`가시 조심하며 살짝 찍어 준다`,`dia`,90],[`stp_06`,`붕어빵 자국`,`붕어빵 자국`,`오늘도 바삭하게 구워 낸 하루`,`dia`,90],[`stp_11`,`밀랍 봉인`,`밀랍 봉인`,`오늘 업무는 여기서 영원히 닫는다`,`dia`,90],[`stp_12`,`종이 불꽃놀이`,`종이 불꽃`,`종이 위에서 조용히 팡 터진다`,`dia`,210],[`stp_09`,`해님 도장`,`해님 도장`,`오늘 몫은 다 했다는 따뜻한 표시`,`free`,3]],bubble:[[`bub_07`,`칠판 조각`,`칠판 조각`,`분필 가루 날리며 또박또박 전한다`,`free`,2],[`bub_01`,`노란 접착쪽지`,`노란 쪽지`,`모서리가 살짝 말려야 제맛이다`,`gold`,1200],[`bub_02`,`찢은 공책장`,`찢은 공책`,`급하게 적었지만 진심은 또렷하다`,`gold`,2400],[`bub_04`,`택배 상자판`,`상자 조각`,`상자를 뜯어 굵은 펜으로 꾹 눌렀다`,`gold`,4800],[`bub_12`,`영화 슬레이트`,`영화 딱딱이`,`딱 소리 나면 오늘 하루도 끝`,`gold`,9e3],[`bub_05`,`뭉게구름`,`뭉게구름`,`말은 둥글지만 할 말은 다 한다`,`dia`,90],[`bub_11`,`자수 방석`,`자수 방석`,`한 땀 한 땀 곱게 수놓은 한마디`,`dia`,90],[`bub_06`,`신문 호외`,`신문 호외`,`오늘의 속보, 드디어 정시 퇴근`,`dia`,210]],lanyard:[[`lan_11`,`나무 명패 틀`,`나무 명패`,`결이 고와서 오래 쓸수록 정든다`,`free`,1],[`lan_03`,`신발끈 리본`,`신발끈 리본`,`줄이 끊어져 운동화 끈을 묶었다`,`gold`,1200],[`lan_10`,`종이 테이프 틀`,`테이프 틀`,`종이 테이프로 네 귀를 붙였다`,`gold`,1200],[`lan_02`,`빨간 털실 틀`,`빨간 털실`,`겨울엔 포근하고 목이 안 따갑다`,`gold`,2400],[`lan_01`,`볼펜 스프링 틀`,`스프링 틀`,`쭉 늘어났다가 팅 하고 돌아온다`,`gold`,1200],[`lan_05`,`김밥 틀`,`김밥 틀`,`점심시간마다 괜히 배가 고파진다`,`gold`,4800],[`lan_06`,`붕어빵 틀`,`붕어빵 틀`,`배 속에 사원증이 따뜻하게 들었다`,`gold`,4800],[`lan_14`,`식빵 틀`,`식빵 틀`,`버터 한 조각이 모서리에 얹혔다`,`dia`,30],[`lan_07`,`젤리 구슬 틀`,`젤리 구슬`,`말랑해서 출입문도 부드럽게 열린다`,`dia`,30],[`lan_08`,`민들레 꽃줄`,`민들레 꽃줄`,`옥상 화단에서 엮어 온 봄 내음`,`dia`,90],[`lan_09`,`고래 꼬리 틀`,`고래 꼬리`,`바다로 떠나고 싶은 날 걸고 온다`,`dia`,210],[`lan_13`,`황금 벼이삭`,`황금 벼이삭`,`올해 거둔 것은 정시 퇴근뿐이다`,`free`,4]]};const T={desk:[`자리 소품`,`출근 화면의 내 자리에 놓여요`,`내 자리에 놓기`,`치우기`],stamp:[`도장`,`이긴 주의 평가서에 찍혀요`,`이 도장 쓰기`,`원래 도장으로`],bubble:[`말풍선`,`내 혼잣말과 사건에서 하는 말이 담겨요`,`이 말풍선 쓰기`,`원래 말풍선으로`],lanyard:[`사원증 틀`,`출근 화면 왼쪽 위 사원증에 걸려요`,`사원증에 걸기`,`원래 틀로`]};const E=new Map;for(const[e,t,n,r,i,a,o]of te)E.set(e,{id:e,kind:`desk`,fun:1,name:t,s:n,line:r,cur:`gold`,price:i,book:a,img:o});for(const e in w)for(const[t,n,r,i,a,o,s]of w[e])E.set(t,{id:t,kind:e,name:n,s:r,line:i,cur:a,price:a===`free`?0:o,rank:a===`free`?o:0,img:s});const ne={free:0,gold:1,dia:2},D=e=>O(e).sort((e,t)=>ne[e.cur]-ne[t.cur]||e.price-t.price||e.rank-t.rank).map(e=>e.id);const O=(e,t)=>[...E.values()].filter(n=>!n.fun&&TRIM22.shown(n.id)&&(!e||n.kind===e)&&(!t||n.cur===t));const k={stp_07:[`#d8452f`,`<circle cx="32" cy="32" r="27" fill="none" stroke="C" stroke-width="4"/><path d="M32 12L37.600 24.800L51 26L41 35.200L44 49L32 41.800L20 49L23 35.200L13 26L26.400 24.800Z" fill="C"/>`],stp_01:[`#c9632a`,`<path fill-rule="evenodd" fill="C" d="M10 34Q6 14 26 8Q48 2 56 20Q62 40 48 52Q32 62 18 54Q11 48 10 34ZM33 17L28 28L17 29.500L25.500 37L23 48L33 42L43 48L40.500 37L49 29.500L38 28Z"/>`],stp_13:[`#2f8f6f`,`<g fill="C"><path d="M13 40Q8 22 17 14Q27 12 27 26Q27 35 24 40Z" transform="rotate(-8 19 30)"/><path d="M14 45H25Q26 54 19.500 55Q13 54 14 45Z" transform="rotate(-8 19 30)"/><path d="M37 30Q34 13 43 5Q54 4 53 17Q53 26 50 31Z" transform="rotate(10 45 20)"/><path d="M38 35H49Q50 44 43.500 45Q37 44 38 35Z" transform="rotate(10 45 20)"/></g>`],stp_03:[`#d8662f`,`<circle cx="32" cy="35" r="23" fill="none" stroke="C" stroke-width="5"/><path d="M32 12Q26 4 18 5M32 12Q32 4 34 1M32 12Q40 4 47 7" fill="none" stroke="C" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="32" r="3.200" fill="C"/><circle cx="40" cy="32" r="3.200" fill="C"/><path d="M23 40Q32 49 41 40" fill="none" stroke="C" stroke-width="4" stroke-linecap="round"/>`],stp_04:[`#8a5a34`,`<path d="M53 24A24 24 0 1 0 55 38" fill="none" stroke="C" stroke-width="6" stroke-linecap="round"/><path d="M46 27A16.500 16.500 0 1 0 46 40" fill="none" stroke="C" stroke-width="2.400" stroke-linecap="round" opacity=".7"/><circle cx="58" cy="50" r="3" fill="C"/><circle cx="51" cy="57" r="1.800" fill="C"/>`],stp_02:[`#e2604e`,`<ellipse cx="15" cy="27" rx="6" ry="8" fill="C" transform="rotate(-22 15 27)"/><ellipse cx="26" cy="15" rx="6.200" ry="8.500" fill="C"/><ellipse cx="40" cy="15" rx="6.200" ry="8.500" fill="C"/><ellipse cx="51" cy="27" rx="6" ry="8" fill="C" transform="rotate(22 51 27)"/><path d="M33 29Q45 31 49 45Q50 56 39 55Q33 53 27 55Q16 56 17 45Q21 31 33 29Z" fill="C"/>`],stp_05:[`#342520`,`<path d="M49 15A25 25 0 1 0 56 37" fill="none" stroke="C" stroke-width="8" stroke-linecap="round"/><path d="M49 15Q53 18 55 23" fill="none" stroke="C" stroke-width="3" stroke-linecap="round"/><circle cx="59" cy="49" r="2.600" fill="C"/><circle cx="54" cy="57" r="1.600" fill="C"/>`],stp_08:[`#a8532c`,`<path d="M8 44L11 33L6 28L15 25L14 15L24 18L29 8L36 17L46 10L47 21L57 22L52 31L59 38L50 42Q50 54 33 55Q14 55 8 44Z" fill="C"/><ellipse cx="29" cy="42" rx="14" ry="10" fill="#fff5e4"/><circle cx="24" cy="40" r="2.200" fill="C"/><circle cx="35" cy="40" r="2.200" fill="C"/><path d="M27 45H32L29.500 48Z" fill="C"/>`],stp_06:[`#b9721f`,`<path d="M5 34Q14 14 34 15Q46 16 51 27L61 18Q58 32 61 46L51 39Q45 51 32 51Q13 50 5 34Z" fill="none" stroke="C" stroke-width="4.500" stroke-linejoin="round"/><circle cx="16" cy="31" r="2.800" fill="C"/><path d="M26 22Q32 33 26 44M35 21Q41 33 35 45M44 26Q47 33 44 41" fill="none" stroke="C" stroke-width="3.200" stroke-linecap="round"/>`],stp_11:[`#b8302a`,`<path d="M31 5Q41 3 46 11Q57 13 56 25Q63 34 55 43Q54 56 41 55Q32 63 23 56Q10 58 9 45Q1 36 9 26Q7 13 20 11Q24 5 31 5Z" fill="C"/><g fill="#ffd9c8"><path d="M32 32Q20 27 24 20Q29 16 32 24Q35 16 40 20Q44 27 32 32Z"/><path d="M32 32Q44 37 40 44Q35 48 32 40Q29 48 24 44Q20 37 32 32Z"/><path d="M32 32Q27 44 20 40Q16 35 24 32Q16 29 20 24Q27 20 32 32Z"/><path d="M32 32Q37 20 44 24Q48 29 40 32Q48 35 44 40Q37 44 32 32Z"/></g>`],stp_12:[`#e2702a`,`<g stroke="C" stroke-width="4" stroke-linecap="round">`+Array.from({length:10},(e,t)=>`<path d="M32 ${t%2?20:18}V${t%2?11:6}" transform="rotate(${t*36} 32 32)"${t%2?` stroke="#e0a218"`:``}/>`).join(``)+`</g>`+`<path d="M32 21L35 28.500L43 29L36.800 34L39 42L32 37.500L25 42L27.200 34L21 29L29 28.500Z" fill="C"/>`],stp_09:[`#e0632c`,`<g fill="C">`+Array.from({length:10},(e,t)=>`<path d="M27.500 13L32 2L36.500 13Z" transform="rotate(${t*36} 32 32)"/>`).join(``)+`</g><circle cx="32" cy="32" r="16" fill="none" stroke="C" stroke-width="4.500"/><path d="M24 30Q26 27 28 30M36 30Q38 27 40 30M25 36Q32 43 39 36" fill="none" stroke="C" stroke-width="3.200" stroke-linecap="round"/>`]};const A=e=>{const[t,n]=k[e]||k.stp_07;return`<svg class="s4-mk" viewBox="0 0 64 64" style="--ink:${t}" aria-hidden="true">${/^(?:stp_01|stp_02|stp_03|stp_04|stp_05|stp_06|stp_07|stp_08|stp_09|stp_11|stp_12|stp_13)$/.test(e)?`<image href="rooftop/shop23/${e}.webp" width="64" height="64"/>`:n.replace(/"C"/g,`"${t}"`)}</svg>`};const r=(e,t=2.4)=>`<path fill-rule="evenodd" d="M15 1.500H43Q56.500 1.500 56.500 15V43Q56.500 56.500 43 56.500H15Q1.500 56.500 1.500 43V15Q1.500 1.500 15 1.500ZM17 9.500Q9.500 9.500 9.500 17V41Q9.500 48.500 17 48.500H41Q48.500 48.500 48.500 41V17Q48.500 9.500 41 9.500Z" fill="${e}" ${_(t)}/>`;const re=[9,17,25,33,41,49].map(e=>`<path d="M${e-3} 9Q${e} -1 ${e+3} 9M${e-3} 57Q${e} 47 ${e+3} 57M1 ${e-3}Q11 ${e} 1 ${e+3}M57 ${e-3}Q47 ${e} 57 ${e+3}"/>`).join(``);const M=(e,t,n=5.5,r=`#ffd23f`)=>`<g transform="translate(${e} ${t})">${[0,60,120,180,240,300].map(e=>`<ellipse cy="${-n*.62}" rx="${n*.36}" ry="${n*.55}" transform="rotate(${e})" fill="${r}" stroke="${i}" stroke-width="1.100"/>`).join(``)}<circle r="${n*.34}" fill="#e08a1e"/></g>`;const ie={lan_11:r(`#d39a5c`)+`<path d="M5 14Q4 28 6 42M53 16Q54 30 52 43M18 5.500H40M17 52.500H42" fill="none" stroke="#9c6430" stroke-width="1.800" stroke-linecap="round"/><circle cx="7" cy="7.500" r="2.200" fill="#ffd94d" stroke="#342520" stroke-width="1.600"/><circle cx="51" cy="7.500" r="2.200" fill="#ffd94d" stroke="#342520" stroke-width="1.600"/>`,lan_03:r(`#f6e9cd`)+`<path d="M29 8Q14 -4 12 6Q12 13 29 8Q46 13 46 6Q44 -4 29 8Z" fill="#fffaf0" ${_(2.2)}/><path d="M27 9L20 18M31 9L38 18" ${_(4)}/><path d="M27 9L20 18M31 9L38 18" stroke="#f0584d" stroke-width="2" stroke-linecap="round"/><circle cx="29" cy="7.500" r="3" fill="#f0584d" ${_(1.8)}/>`,lan_01:r(`#cfe6f2`)+`<g fill="none" stroke="#342520" stroke-width="4.600" stroke-linecap="round">`+re+`</g><g fill="none" stroke="#3f7fc0" stroke-width="2.400" stroke-linecap="round">`+re+`</g>`,lan_07:r(`#ffe7b8`)+[[7,8],[18,5.5],[29,5.5],[40,5.5],[51,8],[52.5,19],[52.5,30],[52.5,41],[50,51],[7,51],[5.5,41],[5.5,30],[5.5,19]].map(([e,t],n)=>`<circle cx="${e}" cy="${t}" r="5" fill="${[`#f2675c`,`#ffc62e`,`#58b368`,`#6fb9dc`,`#ff9a4a`][n%5]}" ${_(1.8)}/><circle cx="${e-1.5}" cy="${t-1.6}" r="1.200" fill="#fffaf0"/>`).join(``),lan_10:r(`#fff6dc`)+`<g ${_(1.8)}><rect x="-3" y="4" width="21" height="9" fill="#ffd94d" transform="rotate(-38 8 8)"/><rect x="40" y="4" width="21" height="9" fill="#7ccbb8" transform="rotate(38 50 8)"/><rect x="-3" y="45" width="21" height="9" fill="#ff9d86" transform="rotate(38 8 50)"/><rect x="40" y="45" width="21" height="9" fill="#8cc7e6" transform="rotate(-38 50 50)"/></g>`,lan_02:r(`#cc4b38`)+`<g fill="none" stroke="#ffb09a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">`+[14,22,30,38,46].map(e=>`<path d="M${e-3} 3.500L${e} 7L${e+3} 3.500M${e-3} 51.500L${e} 55L${e+3} 51.500M3.500 ${e-3}L7 ${e}L3.500 ${e+3}M51.500 ${e-3}L55 ${e}L51.500 ${e+3}"/>`).join(``)+`</g><circle cx="8" cy="8" r="7" fill="#fff3e0" ${_(2.2)}/><path d="M4 7L8 5M8 11L12 8" stroke="#d9c3a4" stroke-width="1.600" stroke-linecap="round"/>`,lan_05:r(`#22382c`)+`<path fill-rule="evenodd" d="M16 5H42Q53 5 53 16V42Q53 53 42 53H16Q5 53 5 42V16Q5 5 16 5ZM17 10.500Q10.500 10.500 10.500 17V41Q10.500 47.500 17 47.500H41Q47.500 47.500 47.500 41V17Q47.500 10.500 41 10.500Z" fill="#fffaf0"/><g ${_(1.4)}><rect x="6" y="6" width="8" height="8" rx="1.500" fill="#ffc62e"/><rect x="44" y="6" width="8" height="8" rx="1.500" fill="#ff8a3a"/><rect x="6" y="44" width="8" height="8" rx="1.500" fill="#58b368"/><rect x="44" y="44" width="8" height="8" rx="1.500" fill="#f0716a"/></g>`,lan_06:`<path d="M50 34Q62 26 63 18Q69 34 62 50Q58 44 50 42Z" transform="translate(-5 0)" fill="#e2a04c" ${_(2.4)}/>`+r(`#e9ad5a`)+`<path d="M16 4.500Q19 7 22 4.500Q25 7 28 4.500Q31 7 34 4.500Q37 7 40 4.500M16 53.500Q19 51 22 53.500Q25 51 28 53.500Q31 51 34 53.500Q37 51 40 53.500M4.500 24Q7 27 4.500 30Q7 33 4.500 36" fill="none" stroke="#a86a26" stroke-width="2" stroke-linecap="round"/><circle cx="7" cy="13" r="2.600" fill="#342520"/>`,lan_14:`<path fill-rule="evenodd" d="M14 3Q29 -2 44 3Q57 6 55 18Q54 22 52 24V46Q52 56 42 56H16Q6 56 6 46V24Q4 22 3 18Q1 6 14 3ZM18 10Q10.500 11 10.500 18V41Q10.500 48.500 18 48.500H40Q47.500 48.500 47.500 41V18Q47.500 11 40 10Z" fill="#e0a45c" ${_(2.4)}/><path d="M14 7Q29 3 44 7" fill="none" stroke="#f9dfae" stroke-width="3" stroke-linecap="round"/><path d="M40 -1L54 3L51 15L37 11Z" fill="#ffe36b" ${_(2)}/><path d="M43 3L49 4.800" stroke="#fffaf0" stroke-width="2.200" stroke-linecap="round"/>`,lan_08:r(`#86b95e`)+`<path d="M5 20Q9 24 5 29M53 30Q49 34 53 39M20 5Q24 9 30 5" fill="none" stroke="#4f8236" stroke-width="2" stroke-linecap="round"/>`+M(7,8,8)+M(51,9,7)+M(8,48,7)+M(50,49,8)+M(30,5,5.5),lan_09:r(`#7cc4ea`)+`<path d="M4 34Q7 31 10 34M4 41Q7 38 10 41M16 5Q19 2.500 22 5Q25 7.500 28 5" fill="none" stroke="#fffaf0" stroke-width="2.200" stroke-linecap="round"/><path d="M45 56Q42 46 45 40Q36 40 34 32Q43 30 48 37Q52 29 61 31Q60 40 51 41Q53 48 53 56Z" fill="#3f86c4" ${_(2.4)}/><path d="M50 10Q46 4 50 0Q54 4 50 10Z" fill="#d6effa" ${_(1.8)}/>`,lan_13:r(`#f0c84a`)+[[`3 52`,1],[`55 52`,-1]].map(([e,t])=>`<g transform="translate(${e}) scale(${t} 1)"><path d="M0 0Q-1 -24 3 -46" fill="none" stroke="#8a5a14" stroke-width="2"/>${[-12,-21,-30,-39].map(e=>`<ellipse cx="-3.500" cy="${e}" rx="3" ry="5.500" transform="rotate(28 -3.500 ${e})" fill="#ffdf6e" ${_(1.4)}/><ellipse cx="4.500" cy="${e-3}" rx="3" ry="5.500" transform="rotate(-28 4.500 ${e-3})" fill="#ffdf6e" ${_(1.4)}/>`).join(``)}</g>`).join(``)+`<circle cx="29" cy="5.500" r="3.400" fill="#f0584d" stroke="#342520" stroke-width="1.800"/>`};const N=e=>`<svg class="s4-fr" viewBox="0 0 58 58" aria-hidden="true">${/^(?:lan_01|lan_02|lan_03|lan_05|lan_06|lan_07|lan_08|lan_09|lan_10|lan_11|lan_13|lan_14)$/.test(e)?`<image href="rooftop/shop23/${e}.webp" width="58" height="58"/>`:ie[e]||``}</svg>`;const ae=`<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#cfeee6"/><path d="M6 40Q8 30 20 30Q32 30 34 40Z" fill="#fffaf0" ${_(2)}/><circle cx="20" cy="19" r="11.500" fill="#ffe0c7" ${_(2)}/><path d="M8 18Q7 5 20 5Q33 5 32 18Q28 10 20 11Q12 10 8 18Z" fill="#342520"/><circle cx="16" cy="20" r="1.700" fill="#342520"/><circle cx="24" cy="20" r="1.700" fill="#342520"/><path d="M17 25Q20 27.500 23 25" fill="none" ${_(1.7)}/></svg>`;const oe=window.ART2?.shop(`bungeo`)||`<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M4 24Q12 8 32 8Q46 8 52 18L61 11Q59 23 61 35L52 28Q46 38 32 38Q12 38 4 24Z" fill="#e6a04e" ${_(3.2)}/><path d="M24 13Q30 23 24 33M34 15Q38 23 34 31M43 18Q46 23 43 28" fill="none" stroke="#a5642a" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="21" r="2.600" fill="${i}"/></svg>`;const se=`<svg viewBox="0 0 90 70" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="3" width="84" height="64" rx="6" fill="#2c5963" ${_(3)}/><rect x="3" y="3" width="84" height="12" rx="5" fill="#173f49" ${_(3)}/>${[24,33,42,51,60].map(e=>`<path d="M8 ${e}H82" stroke="#4f828a" stroke-width="2.600" stroke-linecap="round"/>`).join(``)}<path d="M35 61H55" stroke="#ffd359" stroke-width="4" stroke-linecap="round"/></svg>`;const ce=window.ART2?.img(`cut/cur2/key.webp`)||`<img src="prime/art/i-key.svg" alt="">`,P=+(/열쇠 (\d+)/.exec(j.free)||[0,1])[1];const F=(()=>{const e=(j.pack||[])[0],t=+(/열쇠 (\d+)/.exec(e?.give||``)||[0,0])[1];return e&&t?{won:e.won,key:t}:null})();const le=()=>o(()=>ECO2.sync(),{day:{got:{},buy:0}}),I=()=>o(()=>ECO2.keyShop(),{dia:10,max:0,left:0}),ue=()=>o(()=>ECO2.shelf(),{key:4,gold:0,got:1});const de=()=>!!F&&(window.OFFICE_PREVIEW||c()>=j.shop.packWeek)&&I().max>=F.key,L=e=>!!j.firstDouble&&!o(()=>PBUY.getMeta().once[`dia:`+e],0),et=e=>j.dia[e][1]*(L(e)?2:1);const tt=e=>o(()=>{PASS.sync?.(1);return PASS.quote(e)},{ok:false,reason:`지금은 살 수 없어요`}),nt=()=>o(()=>PASS.tier(),0),R=()=>o(()=>PASS.remDays(),0);function z(e){if(!TRIM22.shown(e)&&!V(e))return null;const t=E.get(e);if(t){const n=V(e),r=n&&at(t.kind)===e,i=!window.OFFICE_PREVIEW&&t.rank&&l()<t.rank&&!n,a=n?r?`on`:`own`:i?`cond`:t.cur!==`free`&&x.have(t.cur)<t.price?`short`:`buy`;return{...t,pic:it(t),state:a,tag:r?`쓰는 중`:n?`내 것`:i?`${h[t.rank]}부터`:t.cur===`free`?`무료`:``,cost:t.cur===`free`?null:[t.cur,t.price],see:T[t.kind][1]}}if(e===`bun`){const t=!!le().day.got.bun;return{id:e,name:`갓 구운 붕어빵`,s:`붕어빵`,line:`꼬리부터 먹으면 퇴근이 빨라진다는 소문`,pic:oe,state:t?`sold`:`buy`,tag:t?`내일 또`:`열쇠 ${P} 무료`,see:`배 속에 보급 열쇠가 ${P}개 들어 있어요`,key:P}}if(e===`shelf`){const t=ue();return{id:e,name:`열쇠 ${t.key}개`,s:`열쇠 ${t.key}개`,line:`골드로 사는 보급 열쇠는 하루 한 번`,pic:ce,n:t.key,state:t.got?`sold`:x.have(`gold`)<t.gold?`short`:`buy`,tag:t.got?`내일 또`:``,cost:[`gold`,t.gold],key:t.key,odds:1,see:rt()}}if(/^key/.test(e)){const t=I(),n=e===`keyall`,r=n?Math.max(1,t.left):+e.slice(3),i=t.left<r;return{id:e,name:`열쇠 ${r}개`,s:n?`남은 ${r}개`:`열쇠 ${r}개`,line:i?`다이아로 사는 열쇠는 하루 ${t.max}개까지`:`오늘 ${t.left}개 더 살 수 있어요`,pic:window.ART2&&(n?ART2.shop(`key8`):r>1&&ART2.shop(`key5`))||ce,n:r,state:i?`sold`:x.have(`dia`)<r*t.dia?`short`:`buy`,tag:i?`내일 또`:``,cost:[`dia`,r*t.dia],key:r,odds:1,see:rt()}}if(e===`pass1`||e===`pass2`){const t=e===`pass1`?1:2;const n=window.PASS22?.TIERS?.[t]||window.PASS?.CFG?.tiers?.[t]||(t===1?{name:`칼퇴권`,short:`칼퇴권`,won:6600,maxSpeed:2,dailyGem:30,dailyKey:2,holdHours:2,art:`cut/ui/goods-3/2.webp`}:{name:`황금 칼퇴권`,short:`황금 칼퇴권`,won:13200,maxSpeed:2,dailyGem:60,dailyKey:4,holdHours:4,art:`cut/ui/goods-3/4.webp`});const r=tt(t),i=nt(),o=i===t?R():0,s=i===1&&t===2;const c=r.payableWon||n.won;return{id:e,name:n.name,s:n.short,pass:t,days:o,upgrade:s?R():0,keys:n.dailyKey,line:`30일 ${n.name} · ${p(c)}`,pic:`<img class="p22-buy-art" src="${n.art}" alt="${a(n.name)}">`,state:r.ok?`buy`:`sold`,tag:o?`${o}일 남음`:``,won:c,why:r.reason,see:`전투 ×${n.maxSpeed} 무제한 · 접속한 날 첫 우편에 다이아 ${n.dailyGem} · 열쇠 ${n.dailyKey} · 보관 +${n.holdHours}시간 · 보상 광고 생략`,more:!r.ok?r.reason:s?`오늘부터 황금 칼퇴권 30일 · 남은 칼퇴권 ${R()}일은 뒤에 자동 이어짐`:o?`남은 ${o}일에 30일이 더해져요`:`기본은 1배속이에요`}}if(/^dia/.test(e)){if(!/^dia[0-3]$/.test(e)||!(j.dia[+e.slice(3)]?.[0]<=55e3))return null;const t=+e.slice(3),[n]=j.dia[t],r=et(t);return{id:e,name:`다이아 ${f(r)}개`,s:f(r),line:[`주머니에 쏙 들어가는 한 줌`,`묵직한 주머니 하나`,`두 손으로 드는 상자`,`금고째로 옮겨 왔다`,`수레는 돌려주세요`][t],pic:`<img src="prime/shop-art/gem-${t+1}.svg" alt="">`,state:`buy`,tag:``,two:L(t),won:n,dia:r,see:`다이아로는 보급 열쇠와 꾸미기를 사요. 기한은 없어요`,more:L(t)?`묶음마다 처음 한 번은 두 배예요`:``}}if(e===`pack`){if(!de())return{id:e,shut:1,name:`닫힌 셔터`,s:``,pic:se,state:`shut`,tag:``};const t=I(),n=t.left<F.key;return{id:e,name:`오늘의 꾸러미`,s:`오늘 꾸러미`,tag22:n&&t.left?`오늘 다 샀어요`:``,why:n&&t.left?`오늘 더 살 수 있는 열쇠가 ${t.left}개라 ${F.key}개짜리는 못 담아요`:``,line:`열쇠만 가득 담았다`,pic:`<img src="cut/item2/item2-6/4.webp" alt="">`,n:F.key,state:n?`sold`:`buy`,tag:n?`오늘 열쇠 끝`:``,won:F.won,key:F.key,odds:1,see:n?`오늘 살 수 있는 열쇠가 ${t.left}개 남아서 ${F.key}개 꾸러미는 못 담아요`:`열쇠 ${F.key}개. 오늘 사는 열쇠 ${t.max}개에 함께 세요`,more:`교재와 S는 어떤 돈으로도 안 팔아요`}}return null}const rt=()=>{const e=C.boxes?.parcel;return e?`보급실에서 보급 상자를 열어요. 상자 하나에 보급 열쇠 ${e.key}개`:`뽑기에서 상자를 열어요`};function it(e){return e.kind===`stamp`?A(e.id):e.kind===`bubble`?`<span class="s4-bub" data-b="${e.id}">퇴근!</span>`:e.kind===`lanyard`?`<span class="s4-id">${ae}${N(e.id)}</span>`:`<img src="${e.img}" alt="">`}function B(){const e=s();let t=e.shop3;if(!t||typeof t!==`object`||Array.isArray(t))t=e.shop3={day:0,refreshed:false,adFree:false,boughtToday:{},ownedCos:[],equip:{},weirdBook:[]};if(!Array.isArray(t.ownedCos))t.ownedCos=[];if(!Array.isArray(t.weirdBook))t.weirdBook=[];if(!t.equip||typeof t.equip!==`object`)t.equip={};return t}const V=e=>{const t=B();return t.ownedCos.includes(e)||t.weirdBook.includes(e)},at=e=>B().equip[e]||``;function H(){const e=B(),t=d();if(e.d4?.n===t&&e.d4.trim22===TRIM22.off.length&&[`fun`,`gold`,`dia`].every(t=>Array.isArray(e.d4[t])&&e.d4[t].every(TRIM22.shown))&&e.d4.fun?.every(e=>E.has(e))&&e.d4.gold?.length===2&&e.d4.dia?.length===2)return e.d4;const n=(n,r,i)=>{const a=e=>{let n=t*0x9e3779b1+i*97>>>0;for(const t of e)n=Math.imul(n^t.charCodeAt(0),16777619)>>>0;return n},o=e=>V(e.id)?1:0,s=t=>e.d4?.[i]?.includes(t.id)?1:0;return[...n].sort((e,t)=>o(e)-o(t)||s(e)-s(t)||a(e.id)-a(t.id)).slice(0,r).map(e=>e.id)};const r=e=>e.filter(e=>e.price<=4800),i=n([...E.values()].filter(e=>e.fun&&TRIM22.shown(e.id)),4,1),a=n(r(O(``,`gold`)),2,2),o=n(O(``,`dia`),2,3);e.d4={n:t,fun:i,trim22:TRIM22.off.length,gold:a,dia:o,1:i,2:a,3:o};g();return e.d4}const U=(e,t)=>{const n=o(()=>PBUY.getLog(),null);if(n)n.push({id:e,at:u(),...t});g(`trialBuy`)};function ot(e,t){const n=z(e);if(!n)return{no:`없는 물건이에요`};if(n.state===`sold`)return{no:n.why||(n.key?`오늘 몫은 다 샀어요. 내일 또 와요`:`내일 또 와요`)};if(n.state===`cond`)return{no:`${h[n.rank]}이 되면 무료로 드려요`.replace(/(대리|회장)이 되면/,(e,t)=>t===`대리`?`대리가 되면`:e)};if(n.state===`shut`)return{no:`아직 문을 안 열었어요`};if(E.has(e)){if(V(e))return{no:`이미 내 것이에요`};if(n.cost&&!ECO2.pay({[n.cost[0]]:n.cost[1]},`shop4`))return W(n.cost[0]);const t=B();(n.fun?t.weirdBook:t.ownedCos).push(e);g();return{got:n.name}}if(n.cost&&x.have(n.cost[0])<n.cost[1])return W(n.cost[0]);if(e===`bun`){const e=window.NOCAP?.takeBun?NOCAP.takeBun():null;return e?{got:`열쇠 ${e.key}`}:{no:`하루에 하나씩 드려요. 내일 또 와요`}}if(e===`shelf`){const e=ECO2.buyShelf();return e?{got:`열쇠 ${e.give.key}`}:{no:o(()=>ECO2.shelf().week,15)+`주차를 마치면 살 수 있어요`}}if(/^key/.test(e)){const e=ECO2.buyKey(n.key);return e?{got:`열쇠 ${e.give.key}`}:W(`dia`)}if(!m()){const e=y();if(e.zero||e.spent+(n.won||0)>e.lim)return{no:`한 달 결제 한도를 넘어요`};return{no:`아직 준비 중이에요`}}const r=window.LEDGER21?.on?window.LEDGER21:null;if(r&&!r.can(n.won||0))return{no:r.state().zero?`월 한도가 0원으로 잠겨 있어요 (시험판 모의)`:`이번 달 모의 결제 한도를 넘어요`};if(n.pass){const e=s(),r=e.shop?.spent||0,i=o(()=>PASS.buy(n.pass,t),null);if(e.shop)e.shop.spent=r;if(!i?.ok)return{no:i?.reason||`지금은 살 수 없어요`};U(`pass:`+n.pass,{won:n.won});return{got:`${R()}일 남음`}}if(n.dia){const i=+e.slice(3),a=n.dia,s=t?.txId||(r?r.tx(`dia:`+i):``);if(r&&!r.post(n.won||0,s))return{no:r.has(s)?`이미 처리된 모의 결제예요`:`이번 달 모의 결제 한도를 넘어요`};o(()=>{PBUY.getMeta().once[`dia:`+i]=u()});ECO2.give({dia:a},`buyDia`);U(e.replace(`dia`,`dia:`),{n:a,won:n.won});g(`buyMeta`);return{got:`다이아 ${f(a)}`}}if(e===`pack`){const e=I();if(e.left<F.key)return{no:`오늘 몫은 다 샀어요. 내일 또 와요`};const n=t?.txId||(r?`pack:0:${r.day()}`:``);if(r&&!r.post(F.won,n))return{no:r.has(n)?`오늘 몫은 이미 받았어요`:`이번 달 모의 결제 한도를 넘어요`};const i=ECO2.sync();i.day.buy+=F.key;ECO2.give({key:F.key},`pack`);U(`pack:0`,{won:F.won});return{got:`열쇠 ${F.key}`}}return{no:`지금은 살 수 없어요`}}const st={gold:[`골드가 모자라요. 출근하면 모여요`,()=>x.back()],dia:[`다이아가 모자라요. 할 일과 편지에서 모여요`,null]};const W=e=>({no:(st[e]||[`모자라요`])[0],cur:e});function ct(e,t){const n=E.get(e),r=B();if(!n||!V(e))return false;if(t===false||t==null&&r.equip[n.kind]===e)delete r.equip[n.kind];else r.equip[n.kind]=e;g();G();return true}function G(){const e=o(()=>B().equip,{}),t=document.body,n=E.get(e.bubble)?.kind===`bubble`?e.bubble:``;if((t.dataset.s4Bub||``)!==n){if(n)t.dataset.s4Bub=n;else delete t.dataset.s4Bub}const r=document.getElementById(`pday-cast`),i=E.get(e.desk);let a=document.getElementById(`s4-prop`);if(!r||!i?.img)a?.remove();else{if(!a||a.parentElement!==r){a?.remove();a=document.createElement(`i`);a.id=`s4-prop`;a.innerHTML=`<img alt="">`;r.append(a)}const e=a.firstChild;if(e.getAttribute(`src`)!==i.img)e.src=i.img;const t=!!r.querySelector(`.cozy-main-buddy.pos-mid`);if(a.classList.contains(`l`)!==t)a.classList.toggle(`l`,t)}const s=document.querySelector(`#pday-root .pnx-id-box`),c=s?.querySelector(`.ph`);let l=document.getElementById(`s4-lan`);const u=ie[e.lanyard]?e.lanyard:``;if(!c||!u)l?.remove();else{if(!l||l.parentElement!==s){l?.remove();l=document.createElement(`i`);l.id=`s4-lan`;c.after(l)}if(l.dataset.k!==u){l.dataset.k=u;l.innerHTML=N(u)}const e=c.offsetWidth||38,t=`left:${c.offsetLeft-6}px;top:${c.offsetTop-6}px;width:${e+12}px;height:${e+12}px`;if(l.dataset.t!==t){l.dataset.t=t;l.style.cssText=t}}}function lt(e){const t=o(()=>B().equip.stamp,``),n=e?.querySelectorAll?.(`.pwk-stamp, .prp-grade`);if(!k[t]||!n?.length)return;n.forEach(e=>{if(e.classList.contains(`s4-st`))return;const n=e.textContent.trim();e.classList.add(`s4-st`);e.innerHTML=`${A(t)}<b style="color:${k[t][0]}">${a(n)}</b>`})}const ut=window.ART2?.shop(`parrot`)||`<svg viewBox="8 6 72 72" aria-hidden="true"><path d="M40 18c-2-7 5-12 9-8 1 2 0 5-1 7" fill="#f3c552" ${_()}/><path d="M46 19c4-6 11-7 12-2 0 3-3 5-5 6" fill="#77b6d6" ${_()}/><path d="M22 46c0-15 9-25 22-25s22 10 22 25c0 16-8 28-22 28s-22-12-22-28z" fill="#eb806e" ${_()}/><path d="M29 53c0-10 7-16 15-16s15 6 15 16c0 10-6 18-15 18s-15-8-15-18z" fill="#fff4dc" ${_()}/><path d="M22 49c-7 2-9 9-6 14 4 1 8-2 10-6" fill="#77b6d6" ${_()}/><path d="M66 49c7 2 9 9 6 14-4 1-8-2-10-6" fill="#77b6d6" ${_()}/><circle cx="35" cy="36" r="2.700" fill="${i}"/><circle cx="53" cy="36" r="2.700" fill="${i}"/><ellipse cx="30" cy="41" rx="4.200" ry="2.200" fill="#f4aba0"/><ellipse cx="58" cy="41" rx="4.200" ry="2.200" fill="#f4aba0"/><path d="M40 37c2-2.500 6-2.500 8 0l-4 7.500z" fill="#f5c049" ${_()}/><path d="M28 49c5 4 27 4 32 0l2 13h-7l-2-7c-5 2-13 2-18 0l-2 7h-7z" fill="#f5c953" ${_()}/><path d="M35 55l9 8 9-8" fill="none" stroke="#6f97b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const K=(e,t=`idle`)=>`<img src="cut/mini/${e}-${t}.webp" alt="">`;const q=[{id:`today`,name:`오늘의 좌판`,s:`좌판`,c:`#147369`,who:e=>K(`hedgehog`,e),guest:K(`squirrel`),say:[`구경만 해도 돼요. 자리값은 안 받아요`,`오늘의 꾸미기는 자정에 바뀌어요`,`붕어빵은 하루 하나씩 그냥 드려요`,`제 가시에 옷이 걸리면 말씀하세요`,`안 사도 돼요. 저도 이거 다 주운 거예요`]},{id:`deco`,name:`꾸미기 가게`,s:`꾸미기`,c:`#198679`,who:()=>ut,guest:K(`owl`),say:[`힘은 하나도 안 세져요. 대신 웃겨요`,`사면 바로 걸어 드려요. 마음에 안 들면 치우고요`,`거울이요? 제가 거울이에요`,`부장님도 어제 하나 사 가셨어요. 비밀이에요`]},{id:`pass`,name:`칼퇴권 매표소`,s:`칼퇴권`,c:`#173f49`,who:e=>K(`turtle`,e),guest:K(`meerkat`),say:[`기본 1배속, 이용권으로 2배속을 고를 수 있어요`,`없어도 끝까지 갈 수 있어요`,`30일 뒤에 저절로 다시 사지 않아요`,`저는 걸어서 퇴근해요. 천천히 고르세요`]},{id:`dia`,name:`다이아 가게`,s:`다이아`,c:`#1d626e`,who:e=>K(`mole`,e),guest:K(`squirrel`,`eat`),say:[`오늘 아침에 캔 거예요. 흙은 털었어요`,`묶음마다 처음 한 번은 두 배로 담아요`,`연수 교재와 S는 여기서도 안 팔아요`,`할 일을 다 하면 다이아가 조금씩 와요`]}];let J=0,Y=`desk`,X=0,Z=0,dt=null;const en=e=>`<svg class="s4-awn" viewBox="0 0 390 48" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:10},(t,n)=>`<path d="M${n*39} -4h39v39a19.500 9.500 0 0 1 -39 0z" fill="${n%2?`#fff9ec`:e}" stroke="#173f49" stroke-width="2.4" stroke-linejoin="round"/>`).join(``)}<path d="M0 44.5H390" stroke="#ffd359" stroke-width="2.5"/></svg>`;const tn=e=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${e?`M7 4L13 10L7 16`:`M13 4L7 10L13 16`}" fill="none" stroke="#173f49" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;const nn=e=>e.tag22||e.tag?`<em class="s4-pr t-${e.state}">${a(e.tag22||e.tag)}</em>`:e.won?`<em class="s4-pr is-won">${p(e.won)}</em>`:e.cost?`<em class="s4-pr${e.state===`short`?` low`:``}">${x.ic(e.cost[0],15)}${f(e.cost[1])}</em>`:``;function rn(e,t={}){if(!e)return`<span class="s4-it s4-mt" aria-hidden="true"><span class="s4-art"></span><span class="s4-tag"></span></span>`;const n=z(e);if(!n)return``;if(n.shut)return`<button type="button" class="s4-it s4-shut" data-shut="1" aria-label="닫힌 셔터"><span class="s4-art">${n.pic}</span><span class="s4-tag"><b>23주차 마치면</b><em class="s4-pr t-cond">준비 중</em></span></button>`;const r=e===`bun`&&n.state===`buy`||n.cur===`free`&&n.state===`buy`;return`<button type="button" class="s4-it st-${n.state}${n.kind?` k-${n.kind}`:``}${n.two?` two`:``}${n.won?` is-w`:``}${n.won&&window.LEDGER21?.on&&!LEDGER21.can(n.won)?` fq22-cap`:``}${r?` is-free`:``}" data-it="${e}"${e===`bun`&&n.state===`buy`?` data-free="1"`:``}${t.go?` data-go="${t.go}"`:``} aria-label="${a(`${n.name}, ${n.tag||(n.won?p(n.won):n.cost?`${x.head&&n.cost[0]===`gold`?`골드`:`다이아`} ${f(n.cost[1])}`:``)}`)}"><span class="s4-art">${n.pic}${n.n>1?`<u class="s4-n">x${n.n}</u>`:``}${n.two?`<u class="s4-n two">처음 두 배</u>`:``}</span><span class="s4-tag"><b>${a(n.s)}</b>${nn(n)}</span></button>`}const Q=(e,t,n,r={})=>`<section class="s4-row${r.cls?` `+r.cls:``}"${r.k?` data-k="${r.k}"`:``}>${e?`<p class="s4-cap"><b>${e}</b>${t?`<span>${t}</span>`:``}</p>`:``}<div class="s4-pl" style="--n:${r.n||4}">${n.map(e=>!e||typeof e===`string`?rn(e):rn(e[0],{go:e[1]})).join(``)}</div></section>`;const an=(e,t=4)=>{const n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n};const on={today(){const e=H(),t=nt()?1:2,n=[...O(``,`free`).filter(e=>window.OFFICE_PREVIEW||l()>=e.rank),...O(``,`gold`).filter(e=>e.price>4800),...O(``,`dia`)].find(t=>!V(t.id)&&!e.dia.includes(t.id))?.id||e.gold[0];return Q(`오늘의 매대`,`공짜 붕어빵 · 골드`,[`bun`,`shelf`,...e.gold])+Q(`웃긴 물건`,`골드 · 자정에 바뀜`,e.fun)+Q(`다이아 매대`,`열쇠 오늘 ${I().left}개 남음`,[`key1`,...e.dia],{n:3})+Q(`옆 가게에서`,`누르면 그 가게로 가요`,[[n,`deco`],[`pass1`,`pass`],[`pass2`,`pass`],[`dia`+t,`dia`]],{cls:`s4-near`,n:4})},deco(){const e=[[`desk`,`자리`],[`stamp`,`도장`],[`bubble`,`말풍선`],[`lanyard`,`사원증`],[`mine`,`내 것`]].filter(([e])=>e===`mine`||D(e).length),t=`<nav class="s4-chip">${e.map(([e,t])=>`<button type="button" class="${Y===e?`on`:``}" data-chip="${e}">${t}</button>`).join(``)}</nav>`;if(Y===`mine`)return t+`<div class="s4-scr">${cn()}</div>`;return t+`<div class="s4-scr">${Object.keys(w).map(e=>an(D(e)).map((t,n)=>Q(n?``:T[e][0],n?``:T[e][1],t,{k:n?``:e})).join(``)).join(``)}</div>`},pass(){const e=z(`pass1`),t=z(`pass2`);const n=(e,t)=>`<button type="button" class="s4-tk t${t}${e.days?` is-on`:``}" data-it="${e.id}"><span class="s4-tk-hd"><b>${a(e.name)}</b><u>${e.days?a(e.tag):`×2`}</u></span><span class="s4-tkp">${e.pic}</span><em class="s4-pr">${p(e.won)}</em></button>`;const r=o(()=>PBUY.getMeta().lifePass,null),i=r?o(()=>PBUY.lifeDailyLeft(),0):0;return`<div class="s4-tks">${n(e,1)}${n(t,2)}</div><section class="s4-tt" aria-label="전투 속도 안내">
        <h3>기본은 1배속이에요</h3>
        <p>두 이용권 모두 2배속을 고를 수 있어요.<br>속도를 바꿔도 전투 결과와 보상은 같아요.</p>
      </section>${r?`<button type="button" class="s4-life" data-life="1"><img src="prime/shop-art/pass-life.svg" alt=""><span><b>평생 사원증</b><small>매일 다이아 30개 · 2배속 제외</small></span><em class="s4-pr${i?``:` t-sold`}">${i?`받기`:`내일 또`}</em></button>`:``}`},dia(){return Q(`다이아 진열대`,`묶음마다 처음 두 배`,[`dia0`,`dia1`,`dia2`],{n:3})+Q(``,``,[`dia3`,`pack`],{n:2})+Q(`다이아로 열쇠`,`오늘 ${I().left}개 더 살 수 있어요`,[`key1`],{n:2})}};const sn={lan_04:`사슬 목걸이`,weird_07:`말라붙은 도장밥`,weird_16:`접힌 비상구 안내도`,weird_41:`쇠집게 백 개 뭉치`};function cn(){const e=B(),t=[...new Set([...e.ownedCos,...e.weirdBook])],n=[...E.values()].filter(e=>e.fun&&TRIM22.shown(e.id)),r=n.filter(e=>V(e.id)),i=[];const o=Object.keys(w).flatMap(e=>D(e).filter(V)),s=(e,t,n)=>t.length&&an(t).forEach((r,a)=>i.push(Q(a?``:e,a?``:`${n}가지 가운데 ${t.length}가지`,r)));s(`꾸미기`,o,O().length);s(`소품`,r.map(e=>e.id),n.length);const c=t.filter(e=>E.has(e)&&!TRIM22.shown(e));an(c).forEach((e,t)=>i.push(Q(t?``:`예전 꾸미기`,t?``:`다시 쓸 수 있어요`,e,{n:e.length})));const l=i.length;const u=window.SHOP3_ITEMS,d=t.filter(e=>!E.has(e)).map(e=>({id:e,x:[...u?.cosmetics||[],...u?.weird||[]].find(t=>t.id===e)})).filter(e=>e.x);if(d.length)i.push(`<section class="s4-row"><p class="s4-cap"><b>옛날에 산 것</b><span>지금은 안 팔지만 내 것이에요</span></p><div class="s4-olds">${d.map(e=>`<span>${a(sn[e.id]||e.x.name)}</span>`).join(``)}</div></section>`);if(!l)i.unshift(`<div class="s4-none">${K(`owl`,`sleep`)}<p>아직 산 것이 없어요<br>구경만 해도 돼요</p></div>`);if(l<4&&H().fun.length)i.push(Q(`오늘 좌판에는`,`누르면 볼 수 있어요`,H().fun));if(l<3)i.push(Q(``,``,[...H().gold,...H().dia]));if(l<2){const e=H();i.push(Q(``,``,Object.keys(w).map(t=>D(t).find(t=>!V(t)&&!e.gold.includes(t)&&!e.dia.includes(t))).filter(Boolean).slice(0,4)))}return i.join(``)}function ln(e,t,n){dt=n;if(t?.stall!=null){const e=q.findIndex(e=>e.id===t.stall);if(e>=0)J=e;if(t.view)Y=t.view;Z=0;n.arg=undefined}const r=q[J],i=c()>=j.shop.week||o(()=>ECO2.shelf().open,0)||!document.querySelector(`#pday-nav button[data-t="0"].calm-shut`);e.innerHTML=`<section class="s4 s-${r.id}${i?``:` s4-early`}" style="--s4c:${r.c}">${x.head({title:`상점`,q:`data-help="1"`,res:[`gold`,`dia`],x:false})}
      <div class="s4-aw">${en(r.c)}<button type="button" class="s4-nv" data-mv="-1" aria-label="앞 가게"><i>${tn(0)}</i></button><h2><i class="s4-riv" aria-hidden="true"></i><span>${r.name}</span><small>${J+1}/${q.length}</small><i class="s4-riv" aria-hidden="true"></i></h2><button type="button" class="s4-nv" data-mv="1" aria-label="뒤 가게"><i>${tn(1)}</i></button></div>
      <div class="s4-wall">${b()}${on[r.id]()}</div>
      <div class="s4-ct"><button type="button" class="s4-kp" data-say="1" aria-label="가게 주인">${r.who(`idle`)}</button><p class="s4-say">${r.say[X%r.say.length]}</p><span class="s4-gs">${r.guest}</span></div>
      <nav class="s4-st" aria-label="가게">${q.map((e,t)=>`<button type="button" class="${t===J?`on`:``}" data-st="${t}"${t===J?` aria-current="true"`:``}><i>${e.who(`idle`)}</i><span>${e.s}</span></button>`).join(``)}</nav></section>`;window.ROOFTOP?.market(e,r);const a=e.querySelector(`.s4-scr`);if(a){a.scrollTop=Z;a.onscroll=()=>{Z=a.scrollTop;if(Y===`mine`)return;let t=`desk`;a.querySelectorAll(`[data-k]`).forEach(e=>{if(e.dataset.k&&e.getBoundingClientRect().top<=a.getBoundingClientRect().top+110)t=e.dataset.k});if(a.scrollTop+a.clientHeight>=a.scrollHeight-4)t=`lanyard`;if(t!==Y){Y=t;e.querySelectorAll(`.s4-chip button`).forEach(e=>e.classList.toggle(`on`,e.dataset.chip===t))}}}e.onclick=t=>{const i=t.target.closest(`button`);if(!i||i.closest(`.g2-short`))return;const a=i.dataset;if(a.st!=null||a.mv){const e=a.mv?(J+ +a.mv+q.length)%q.length:+a.st;if(e===J)return;x.fx(`page`);J=e;Z=0;X++;return n.re()}if(a.chip){x.fx(`tap`);const t=Y;Y=a.chip;if(Y===`mine`||t===`mine`){Z=0;n.re()}if(Y!==`mine`){const t=e.querySelector(`.s4-scr`),n=t?.querySelector(`[data-k="${Y}"]`);if(n)t.scrollTop=n.offsetTop-4;e.querySelectorAll(`.s4-chip button`).forEach(e=>e.classList.toggle(`on`,e.dataset.chip===Y))}return}if(a.say){X++;x.fx(`chat`);e.querySelector(`.s4-say`).textContent=r.say[X%r.say.length];i.classList.remove(`hop`);void i.offsetWidth;i.classList.add(`hop`);return}if(a.shut)return x.short(i,`23주차를 마치면 셔터가 올라가요`);if(a.life){const e=o(()=>PBUY.claimLifeDaily(),0);if(e){x.fx(`coin`);x.wallet();x.bits(i,{n:10});setTimeout(()=>x.re(`shop`),420)}else x.short(i,`오늘 것은 받았어요. 내일 또 와요`);return}if(a.help)return x.go(`shophelp`);if(a.go){x.fx(`page`);J=q.findIndex(e=>e.id===a.go);Z=0;if(a.go===`deco`)Y=`desk`;const e=n.re();window.FIXQ22?.toGood(a.go,a.it);return e}if(a.it){x.fx(`tap`);x.go(`shopbuy`,{id:a.it})}}}let $=0;function un(e,t=118){cancelAnimationFrame($);if(!e||typeof DOLL===`undefined`)return;let n=0,r=0;const i=a=>{if(!e.isConnected)return;$=requestAnimationFrame(i);if(a-n<60||x.calm()&&r>12)return;n=a;const s=e.clientWidth,c=e.clientHeight;if(!s)return;const l=Math.min(3,Math.max(2,devicePixelRatio||2));if(e.width!==Math.round(s*l)){e.width=Math.round(s*l);e.height=Math.round(c*l)}const u=o(()=>window.LOCKER?.doll?.()||doll(),null),d=e.getContext(`2d`);if(!u)return;d.setTransform(l,0,0,l,0,0);d.clearRect(0,0,s,c);d.imageSmoothingQuality=`high`;o(()=>DOLL.draw(d,{...u,x:s/2-4,y:c-6,H:t,p:DOLL.IDLE,breath:x.calm()?0:Math.sin(a/480)*.012}));r++};$=requestAnimationFrame(i)}function dn(e){if(!e)return;let t=0;const n=()=>{if(!e.isConnected)return;e.width=e.height=224;const r=e.getContext(`2d`),i=o(()=>doll(),null),a=o(()=>RIG.weapon[`g2:0`]&&`g2:0`,``)||i?.wp,s=i&&o(()=>DOLL.draw(r,{...i,wp:a,x:112,y:300,H:288,p:DOLL.IDLE,breath:0})!==null,0);if(!s){const e=document.getElementById(`pday-photo`);if(e?.width>2)r.drawImage(e,0,0,224,224);if(++t<10)setTimeout(n,160)}};n()}const er=`<svg class="s4-tb" viewBox="0 0 150 56" preserveAspectRatio="none" aria-hidden="true"><path d="M18 14V54M132 14V54" stroke="#173f49" stroke-width="8" stroke-linecap="round"/><path d="M18 14V54M132 14V54" stroke="#2c6f75" stroke-width="4" stroke-linecap="round"/><rect x="3" y="3" width="144" height="14" rx="5" fill="#147369" stroke="#173f49" stroke-width="3"/><path d="M8 7H142" stroke="#ffd359" stroke-width="2" stroke-linecap="round"/></svg>`;const tr=`<svg class="s4-win" viewBox="0 0 96 66" aria-hidden="true"><rect x="3" y="3" width="90" height="56" rx="6" fill="#d9f0ee" stroke="#173f49" stroke-width="3"/><path d="M6 57V41H19V31H33V45H46V27H60V41H74V34H90V57Z" fill="#9bc7c7"/><path d="M48 5V58" stroke="#173f49" stroke-width="2.6"/><path d="M0 62H96" stroke="#173f49" stroke-width="5" stroke-linecap="round"/><path d="M2 62H94" stroke="#ffd359" stroke-width="2.2" stroke-linecap="round"/></svg>`;function nr(e,t){const n=`<span class="s4-bk">${t}</span>`;if(e.kind===`stamp`)return`<div class="s4-sg s4-sp"><div class="s4-paper"><h3>이번 주 평가서</h3><p><i></i>하고 싶은 말을 했다</p><p><i></i>여섯 시에 문을 나섰다</p><div class="s4-hit">${A(e.id)}<b style="color:${k[e.id][0]}">기대 이상</b></div></div><button type="button" class="s4-ag" data-ag="1">한 번 더</button>${n}</div>`;if(e.kind===`bubble`)return`<div class="s4-sg">${tr}<canvas class="s4-me"></canvas><span class="s4-bub big" data-b="${e.id}">먼저 들어가 보겠습니다!</span>${n}</div>`;if(e.kind===`lanyard`)return`<div class="s4-sg"><svg class="s4-str" viewBox="0 0 120 70" preserveAspectRatio="none" aria-hidden="true"><path d="M22 -4L56 62M98 -4L64 62" stroke="#173f49" stroke-width="12" stroke-linecap="round"/><path d="M22 -4L56 62M98 -4L64 62" stroke="#147369" stroke-width="7" stroke-linecap="round"/><rect x="52" y="56" width="16" height="12" rx="3" fill="#ffd359" stroke="#173f49" stroke-width="3"/></svg><span class="s4-id big"><canvas class="s4-fc"></canvas>${N(e.id)}<em>${a(h[Math.min(7,l())])}</em></span>${n}</div>`;return`<div class="s4-sg">${tr}<canvas class="s4-me"></canvas>${er}<span class="s4-thing${e.kind?``:` s4-big`}">${e.pic}${e.n>1?`<u class="s4-n">x${e.n}</u>`:``}</span>${n}</div>`}function rr(e,t,n){const r=t?.id,i=z(r);if(!i||i.shut)return n.close();const s=i.pass?q[2]:q[J],c=i.state===`own`||i.state===`on`,l=t.got,u=i.cost?.[0]||(i.dia?`dia`:``),d=i.key?[...new Set([`key`,u||`dia`])]:u?[u]:[`gold`,`dia`];const f=!!(t.settled22&&i.won);if(f&&i.dia&&t.title22)i.name=t.title22;const g=i.kind&&T[i.kind],_=f?x.big({text:`확인`,kind:`mint`,attr:`data-receipt="1"`}):c?x.big({text:i.state===`on`?g[3]:g[2],kind:i.state===`on`?`plain`:`mint`,attr:`data-wear="1"`}):i.state===`sold`?x.big({text:i.pass?`지금은 구매할 수 없어요`:i.tag22?`오늘은 다 못 담아요`:`내일 또 와요`,kind:`off`,attr:`data-buy="1"`}):i.state===`cond`?x.big({text:`${h[i.rank]}부터`,kind:`off`,attr:`data-buy="1"`}):i.won?m()?window.LEDGER21?.on&&!LEDGER21.can(i.won)?x.big({text:y().zero?`월 한도 0원(잠금)`:`월 한도를 넘어요`,kind:`off`,price:`<small>모의 ${p(i.won)}</small>`,attr:`data-buy="1" disabled aria-disabled="true"`}):x.big({text:i.pass&&i.days?`연장 내용 보기`:i.upgrade?`황금 칼퇴권으로 올리기`:`시험으로 받기`,kind:`gold`,price:`<small>모의 ${p(i.won)}</small>`,attr:`data-buy="1"`}):x.big({text:`준비 중이에요`,kind:`off`,attr:`data-buy="1"`}):i.cost?x.big({text:`사기`,kind:i.state===`short`?`off`:i.cost[0]===`gold`?`gold`:`mint`,price:i.cost,attr:`data-buy="1"`}):x.big({text:`무료로 받기`,kind:`mint`,attr:`data-buy="1"`});const v=c&&i.book?`<p class="s4-bk2">${a(i.book)}</p>`:`<p class="s4-see">${a(i.see||``)}</p>`,b=i.kind?c?i.book?g[1]:i.state===`on`?`지금 쓰는 중이에요`:``:`꾸미기에 쓰는 물건이에요`:i.more||``;const C=i.won?ee(f?0:i.won):``;e.innerHTML=`<section class="s4-by${i.won?` is-won`:``}" role="dialog" aria-modal="true" aria-label="${a(i.name)}">${x.head({title:i.name,res:d})}${nr(i,s.who(l?`cheer`:`idle`))}<div class="s4-tx"><p class="s4-ln">${a(f?`모의 결제 완료 · `+(t.receipt22||l||i.name):i.line||``)}</p>${f?``:v}${!f&&b?`<p class="s4-mo">${a(b)}</p>`:``}${C}</div><div class="s4-bt">${_}${!f&&r!==`bun`&&(i.odds||i.key)?x.twin({list:[{text:`확률`,attr:`data-odds="1"`},{text:`내려놓기`,attr:`data-put="1"`}]}):``}<p class="s4-ft">${i.won?`시험판 · 실제 지출 0원 · 자동 결제 없음`:c?`언제든 다시 바꿀 수 있어요`:`안 사도 끝까지 갈 수 있어요`}</p></div></section>`;un(e.querySelector(`.s4-me`),e.classList.contains(`g2-sm`)?92:118);dn(e.querySelector(`.s4-fc`));TRIM22.choice(e,i,I().left,n);if(l&&f){t.receipt22=l;t.got=null}if(l&&!f){const n=e.querySelector(`.s4-sg`),r=document.createElement(`b`);r.className=`s4-got`;r.textContent=`받았어요. ${l}`;n.append(r);x.bits(n.querySelector(`.s4-thing,.s4-paper,.s4-id,.s4-bub`),{n:14});t.got=null;setTimeout(()=>r.remove(),1500)}e.onclick=t=>{const a=t.target.closest(`button`);if(!a)return;const s=a.dataset;if(s.put)return n.close();if(s.odds){x.fx(`tap`);return x.go(`odds`)}if(s.ag){const t=e.querySelector(`.s4-hit`);t.classList.remove(`hit`);void t.offsetWidth;t.classList.add(`hit`);return x.fx(`stamp`)}if(s.wear){const t=i.state!==`on`;if(!ct(r))return;x.fx(t?`wear`:`close`);n.re({id:r,got:null});if(t){const t=e.querySelector(`.s4-sg`);x.bits(t.querySelector(`.s4-thing,.s4-paper,.s4-id,.s4-bub`),{n:8})}return}if(s.receipt)return n.close();if(s.buy){if(e._s4b||f||a.disabled||!e.contains(a))return;if(i.pass&&i.days){n.close();return window.PBUY?.buyPass?.(i.pass)}e._s4b=1;const t=i.won&&window.LEDGER21?.on?LEDGER21.tx(`s4:`+r):``;const s=ot(r,t?{txId:t}:undefined);if(s.no){e._s4b=0;return x.short(a,s.no,s.cur&&st[s.cur]?.[1]?()=>{x.back();o(()=>PDAY.openTab(2))}:null)}x.fx(i.won||i.key?`coin`:`open`);x.wallet();if(r===`bun`){n.close();o(()=>toast(`${s.got}개 받았어요`));return}setTimeout(()=>{e._s4b=0},260);n.re({id:r,got:s.got,settled22:!!i.won,title22:i.dia?i.name:null})}}}const ir=e=>{const[t,n]=String(e).split(`:`);if(t===`roul22`){const e=window.ROULETTE22?.GOODS?.find(e=>e.id===n&&e.won);return e?`응모권 ${e.n}장`:`경품 응모권`}return t===`pass`?n===`1`?`칼퇴권 (30일)`:`황금 칼퇴권 (30일)`:t===`dia`?`다이아 ${f(j.dia[n]?.[1]||0)}`:t===`pack`?`오늘의 꾸러미`:t===`shop`?String(n||``).replace(/보석/g,`다이아`).replace(/캡슐|클립|인주|금박|형광펜|비품|기계[^ ]*/g,`묶음`):window.FIXS22?.soldName(t,n)||`옛 상점의 물건`};const ar=(e,t,n)=>{const r=(window.FIXS22?.bills()||o(()=>PBUY.getLog(),[])||[]).slice(-40).reverse(),i=e=>{const t=new Date(+e+324e5);return`${t.getUTCMonth()+1}월 ${t.getUTCDate()}일`},s=t?.log;e.innerHTML=x.sheet({title:s?`산 기록`:`상점 안내`,cls:`s4-hp`,html:ee(0)+(s?r.length?`<ul class="s4-lg">${r.map(e=>`<li><b>${a(e.n>0&&/^dia:/.test(e.id)?`다이아 ${f(e.n)}`:ir(e.id))}</b><span>${i(e.at)}</span><em>${e.won>0?`모의 ${p(e.won)}`:`실제 0원`}</em></li>`).join(``)}</ul>`:`<div class="s4-none">${K(`hedgehog`,`sleep`)}<p>아직 산 것이 없어요</p></div>`:`<ul class="s4-hl"><li>${oe}<span><b>붕어빵</b>은 하루 하나 무료로 드려요</span></li><li>${x.ic(`gold`,28)}<span><b>오늘의 꾸미기</b>는 골드로 사고, 자정에 바뀌어요</span></li><li>${x.ic(`dia`,28)}<span><b>열쇠</b>는 다이아로 하루 ${I().max}개까지예요</span></li><li>${x.ic(`book`,28)}<span><b>교재와 S</b>는 어떤 돈으로도 안 팔아요</span></li><li><img src="prime/shop-art/pass-t2.svg" alt=""><span><b>기본 1배속 · 이용권으로 2배속</b>이에요</span></li></ul>`),foot:x.twin({list:s?[{text:`알겠어요`,kind:`mint`,attr:`data-ok="1"`}]:[{text:`산 기록`,attr:`data-log="1"`},{text:`확률`,attr:`data-odds="1"`}]})});e.onclick=e=>{const t=e.target.closest(`button`)?.dataset;if(!t)return;if(t.ok)return n.close();if(t.log)return n.re({log:1});if(t.odds)return x.go(`odds`)}};const or=x.screen;let sr={kind:`tab`,tab:0,name:`상점`,s4:1,mount:ln,wake:(e,t)=>t.re(),unmount:()=>{dt=null;Z=0}};x.screen=(e,t)=>or(e,e===`shop`&&!t?.s4?sr:t);x.screen(`shop`,sr);x.screen(`shopbuy`,{kind:`up`,name:`계산대`,mount:rr,wake:(e,t)=>t.re(),unmount:()=>cancelAnimationFrame($)});x.screen(`shophelp`,{kind:`pop`,name:`상점 도움말`,mount:ar});window.SHOP4={on:true,items:E,good:z,buy:ot,has:V,wear:ct,worn:at,today:H,dress:G,dressWin:lt,box:B,log:ir,cap:y,open:(e,t)=>{x.go(`shop`,{stall:e||`today`});if(t)x.go(`shopbuy`,{id:t})}};const cr=()=>setTimeout(()=>document.querySelector(`.g2-short`)&&document.querySelectorAll(`.fl-why`).forEach(e=>e.remove()),0);addEventListener(`click`,cr,true);addEventListener(`pointerdown`,e=>{if(e.target.closest?.(`.s4-by`))setTimeout(()=>document.querySelectorAll(`.fl-why`).forEach(e=>e.remove()),0)},true);const lr=()=>{o(G);setInterval(()=>{if(!document.hidden&&!window.FAST23?.away?.())o(G)},900)};if(document.readyState===`complete`)lr();else addEventListener(`plight:all`,lr)})();
};
// p-roadmap22.js
window.__D23.rest[90]=()=>{
;(()=>{"use strict";if(window.ROADMAP22)return;const u=window.PARTS2,h=window.ECO2,g=typeof BUS!==`undefined`?BUS:window.BUS;if(!u?.screen||!g)return;const v=()=>(typeof S!==`undefined`?S:window.S)||{};const i=(e,t)=>{try{const n=e();return n==null?t:n}catch(e){console.error(`ROADMAP22`,e);return t}};const a=(e,t=0)=>Number.isFinite(+e)?Math.floor(+e):t;const o=()=>window.SAVE?.now?+SAVE.now():Date.now();const{esc:s,fx:c,num:l,ic:e}=u;const d=[{id:`w27`,week:27,floor:25,title:`신사업 추진실`,tag:``,story:`새 일을 맡은 우리 팀의 첫 회의실`,perk:`창밖 풍경 1`,reward:{dia:60,key:3,book:40}},{id:`w33`,week:33,floor:30,title:`고객사 협업 라운지`,tag:``,story:`고객사 손님과 커피 한잔하는 층`,perk:`업종 간판: 스타트업`,reward:{dia:70,part:18,book:50}},{id:`w38`,week:38,floor:35,title:`동료 개인 사무실`,tag:``,story:`동료들이 아끼는 물건을 모아 둔 층`,perk:`동료 책상 소품`,reward:{dia:80,key:4,skinKey:1}},{id:`w43`,week:43,floor:40,title:`사장실`,tag:`승진`,story:`붉은 융단 위, 사장 명패가 처음 걸리는 층`,perk:`사장실`,reward:{dia:150,key:6,part:25,skinKey:1}},{id:`w50`,week:50,floor:48,title:`프랜차이즈 본부`,tag:``,story:`맛있는 냄새가 끊이지 않는 층`,perk:`간판·명함 테두리`,reward:{dia:90,key:4,book:65}},{id:`w58`,week:58,floor:56,title:`회식 사진관`,tag:``,story:`회식 날 찍은 사진이 걸린 복도`,perk:`회식 단체 사진`,reward:{dia:100,part:28,book:70}},{id:`w66`,week:66,floor:64,title:`메디컬 센터`,tag:`새 장`,story:`야근한 어깨를 풀어 주는 층`,perk:`간판·창밖 풍경 2`,reward:{dia:120,key:5,skinKey:1}},{id:`w74`,week:74,floor:72,title:`보스 액자 회랑`,tag:``,story:`퇴근시킨 보스들의 얼굴이 걸린 벽`,perk:`보스 액자 벽`,reward:{dia:110,part:35,book:85}},{id:`w82`,week:82,floor:80,title:`건설 현장 관제실`,tag:``,story:`안전모 쓴 동료들이 반겨 주는 층`,perk:`간판·승강기 음성`,reward:{dia:120,key:5,part:35}},{id:`w91`,week:91,floor:88,title:`부회장실 입성`,tag:`승진`,story:`도심 전체가 내려다보이는 부회장 전용 층`,perk:`부회장실`,reward:{dia:200,key:8,part:45,skinKey:2}},{id:`w99`,week:99,floor:89,title:`사내 방송국`,tag:``,story:`생방송 불이 반짝 켜진 층`,perk:`업종 간판: 방송국`,reward:{dia:120,key:5,book:100}},{id:`w107`,week:107,floor:90,title:`시즌 보스 2기 홀`,tag:``,story:`시즌마다 새 보스를 맞이하는 넓은 홀`,perk:`2기 도장`,reward:{dia:130,part:45,book:105}},{id:`w114`,week:114,floor:91,title:`물류 관제 타워`,tag:``,story:`택배가 한눈에 내려다보이는 층`,perk:`간판·창밖 풍경 3`,reward:{dia:130,key:6,skinKey:1}},{id:`w121`,week:121,floor:92,title:`동료 도감 아카이브`,tag:`새 장`,story:`함께 일한 동료들을 적어 둔 서재`,perk:`도감 표지`,reward:{dia:150,key:6,book:120}},{id:`w129`,week:129,floor:93,title:`본사 마케팅 협업실`,tag:``,story:`마케팅 깃발이 펄럭이는 층`,perk:`마케팅 부서 깃발`,reward:{dia:140,part:55,book:125}},{id:`w136`,week:136,floor:94,title:`본사 사업 협업실`,tag:``,story:`큰 계약이 줄줄이 적힌 층`,perk:`사업 부서 깃발`,reward:{dia:140,key:6,part:55}},{id:`w144`,week:144,floor:95,title:`본사 개발 협업실`,tag:``,story:`밤에도 화면이 꺼지지 않는 층`,perk:`개발 부서 깃발`,reward:{dia:150,part:60,skinKey:1}},{id:`w151`,week:151,floor:96,title:`무기 진열대`,tag:`마지막 장`,story:`손때 묻은 무기를 진열한 층`,perk:`무기 진열대`,reward:{dia:180,key:7,book:150,skinKey:1}},{id:`w161`,week:161,floor:97,title:`본사 재무 협업실`,tag:``,story:`든든한 금고가 지키는 복도`,perk:`재무 부서 깃발`,reward:{dia:160,part:70,book:160}},{id:`w171`,week:171,floor:98,title:`전 직원 포토월`,tag:``,story:`전 직원이 한 장에 담긴 층`,perk:`전 직원 단체 사진`,reward:{dia:180,key:8,part:75,skinKey:2}},{id:`w181`,week:181,floor:99,title:`구름 위 회장실`,tag:`승진`,story:`3층 자판기까지 한눈에 보이는 꼭대기`,perk:`회장실·엔딩`,reward:{dia:300,key:12,part:100,skinKey:3}}];const f=[{id:`d3`,days:3,title:`3일 출근 적응`,tag:`누적`,story:`하루 빠져도 초기화되지 않는 누적 출근 3일 기념`,perk:`적응 보급`,reward:{dia:60,key:3,book:30}},{id:`d7`,days:7,title:`7일 첫 업종 간판`,tag:`조각 1`,story:`일주일을 채운 날의 선물`,perk:`소품 세트 조각 1`,reward:{dia:120,key:5,part:20,skinKey:1}},{id:`d14`,days:14,title:`14일 동료 개인 사건`,tag:`조각 2`,story:`보름을 채운 날의 선물`,perk:`소품 세트 조각 2`,reward:{dia:200,key:8,book:80,skinKey:2}},{id:`d30`,days:30,title:`30일 한 달 앨범`,tag:`테마 1`,story:`한 달을 채운 날의 큰 선물`,perk:`방 테마 조각 1`,reward:{dia:400,key:15,part:60,skinKey:3}}];const p=Object.fromEntries([...d,...f].map(e=>[e.id,e]));const m={dia:`다이아`,key:`보급 열쇠`,book:`연수 교재`,part:`탈것 부품`,skinKey:`옷장 열쇠`};const t=`#342520`;const n=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`;const _=n(`<rect x="4" y="3" width="16" height="19" rx="2" fill="#fffaf0" stroke="${t}" stroke-width="2.1"/>`+`<path d="M2 22H22" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>`+`<rect x="7" y="6" width="3" height="3" rx=".5" fill="#157966"/><rect x="14" y="6" width="3" height="3" rx=".5" fill="#157966"/>`+`<rect x="7" y="11" width="3" height="3" rx=".5" fill="#ffca49"/><rect x="14" y="11" width="3" height="3" rx=".5" fill="#ffca49"/>`+`<rect x="10" y="16" width="4" height="6" fill="#d39a56" stroke="${t}" stroke-width="1.6"/>`);const r=(e,t,n,r,i)=>`background-image:url(${e});background-size:${r*100}% ${i*100}%;background-position:${t/(r-1)*100}% ${n/(i-1)*100}%`;const y={dia:r(`rooftop/essentials.webp`,1,0,3,3),key:r(`rooftop/goods.webp`,0,0,3,3),part:r(`rooftop/stationery.webp`,2,2,4,4),book:`background-image:url(cut/cur2/book.webp)`,skinKey:`background-image:url(cut/skin/ui-key.webp)`};function b(e,t=18){return`<i class="rm22-art" style="--z:${t}px;${y[e]||``}" role="img" aria-label="${m[e]||``}"></i>`}function x(){const e=v();if(!e.shop3||typeof e.shop3!==`object`||Array.isArray(e.shop3)){e.shop3={day:0,refreshed:false,adFree:false,boughtToday:{},ownedCos:[],equip:{},weirdBook:[]}}let t=e.shop3.roadmap22;if(!t||typeof t!==`object`||Array.isArray(t)){t=e.shop3.roadmap22={v:1,claimed:{},tab:`floors`}}if(!t.claimed||typeof t.claimed!==`object`||Array.isArray(t.claimed))t.claimed={};if(t.tab!==`floors`&&t.tab!==`days`)t.tab=`floors`;t.v=1;return t}function C(){try{window.SAVE?.touch?.(`shop3`);window.SAVE?.save?.(`shop3`)}catch(e){console.error(`ROADMAP22 save`,e)}}const w=()=>Math.max(0,a(v()?.week?.clear,0));const T=()=>{const e=v()?.eco2;return Math.max(0,a(e?.n,0),a(e?.stamp,0))};function E(e=w()){if(e>=27){let t=20;for(const n of d)if(e>=n.week)t=n.floor;return t}return[1,3,7,12,20,40,88,99][Math.max(0,Math.min(7,a(v().r,0)))]}function D(e,t=w(),n=T()){if(!e)return false;return e.week!=null?t>=e.week:n>=e.days}function ee(e){const t=p[e];if(!t)return false;const n=x();if(n.claimed[e])return false;return D(t)}function O(){const e=x();const t=w();const n=T();const r=E(t);let i=0,a=0,o=0,s=0;let c=null,l=22;for(const n of d){const r=t>=n.week;if(r){i++;l=n.week;if(!e.claimed[n.id])o++}else if(!c){c={...n,remain:n.week-t,prevWeek:i>0?l:0}}}let u=null;for(const t of f){const r=n>=t.days;if(r){a++;if(!e.claimed[t.id])s++}else if(!u){u={...t,remain:t.days-n}}}return{week:t,floor:r,days:n,tab:e.tab,claimed:{...e.claimed},floorDone:i,floorTotal:d.length,dayDone:a,dayTotal:f.length,claimableFloors:o,claimableDays:s,claimableCount:o+s,nextFloor:c,nextDay:u}}function k(e){const t={};const n={};for(const t of[`dia`,`key`,`book`,`part`]){const r=a(e?.[t],0);if(r>0)n[t]=r}if(Object.keys(n).length){if(h?.give){const e=h.give(n,`roadmap22`)||{};for(const n in e)if(e[n]>0)t[n]=e[n]}else{const e=v();if(n.dia){e.gem=(e.gem||0)+n.dia;t.dia=n.dia}e.eco2=e.eco2||{};for(const r of[`key`,`book`,`part`]){if(n[r]){e.eco2[r]=(e.eco2[r]||0)+n[r];t[r]=n[r]}}}}const r=a(e?.skinKey,0);if(r>0){if(window.PSKIN?.st){const e=PSKIN.st();e.keys=(e.keys||0)+r}else{const e=v();e.skin=e.skin||{keys:0,owned:{}};e.skin.keys=(e.skin.keys||0)+r}t.skinKey=r;try{window.SAVE?.touch?.(`skin`)}catch{}}return t}const A=e=>Object.entries(e||{}).filter(([e,t])=>t>0&&m[e]).map(([e,t])=>`${m[e]} +${l(t)}`).join(` · `);function j(e){const t=p[e];if(!t)return{ok:false,why:`없는 목표예요`};const n=x();if(n.claimed[e])return{ok:false,why:`이미 받은 보상이에요`};if(!D(t)){const e=t.week!=null?`${t.week}주차를 마치면 받을 수 있어요`:`누적 출근 ${t.days}일 달성 후 받을 수 있어요`;return{ok:false,why:e}}n.claimed[e]=o();const r=k(t.reward);C();g.emit(`roadmap22:change`,{kind:`claim`,id:e,give:r});$();return{ok:true,id:e,give:r}}function M(e=`all`){const t=e===`floors`?d:e===`days`?f:[...d,...f];const n=x();const r=[];const i={};for(const e of t){if(n.claimed[e.id]||!D(e))continue;n.claimed[e.id]=o();r.push(e.id);const t=k(e.reward);for(const e in t)i[e]=(i[e]||0)+t[e]}if(!r.length)return{ok:false,count:0,ids:[],give:{},why:`지금 받을 보상이 없어요`};C();g.emit(`roadmap22:change`,{kind:`claimAll`,ids:r,give:i});$();return{ok:true,count:r.length,ids:r,give:i}}let N=null;const P=e=>{try{if(typeof toast===`function`)toast(e)}catch{}};const F=[.003,.003,.494,.494],I=[.503,.003,.494,.494],L=[.003,.503,.494,.494],R=[.503,.503,.494,.494];const z={w27:[`first-week`,1,.3,R],w33:[`departments`,1.5,.42,L],w38:[`colleagues`,1,.3,F],w43:[`suite`,.8,.36],w50:[`canteen`,1,.46,R],w58:[`colleagues`,1,.5,L],w66:[`facilities`,1,.46,L],w74:[`honors`,1.25,.3],w82:[`worksites`,1,.42,R],w91:[`boardroom`,1,.34],w99:[`station`,1,.3,L],w107:[`onset`,1,.4,L],w114:[`shipping`,1,.3,F],w121:[`archive`,1,.3],w129:[`departments`,1.5,.4,F],w136:[`departments`,1.5,.42,I],w144:[`city`,1,.4,I],w151:[`workshop`,1.333,.2],w161:[`departments`,1.5,.5,R],w171:[`station`,1,.5,R],w181:[`sky`,1,.42,L],base:[`team`,.8,.4],w22:[`suite`,.8,.36]};const B=e=>Math.round(e*100)/100;function V(e){const[t,n,r,i]=z[e]||z.base;const a=i?`;background-size:${B(100/i[2])}% ${B(100/i[3])}%;background-position:${B(i[0]/(1-i[2])*100)}% ${B(i[1]/(1-i[3])*100)}%`:``;return`<i class="rm22-bg"><u data-bg="rooftop/${t}.webp" style="--r:${n};--v:${r}${a}"></u></i>`}function H(e){return Object.entries(e).filter(([e,t])=>t>0&&m[e]).map(([e,t])=>`<span class="rm22-rw k-${e}">${b(e,32)}<b>${l(t)}</b></span>`).join(``)}const te=e=>Object.entries(e||{}).filter(([e,t])=>t>0&&m[e]).map(([e,t])=>`<span class="rm22-nchip">${b(e,24)}<b>${l(t)}</b></span>`).join(``);const U=`<div class="rm22-stand"><em class="rm22-here">지금 여기</em><canvas class="rm22-me" aria-hidden="true"></canvas></div>`;const W=`<span class="rm22-got">받음</span>`;const G=`<i class="fx22-glints fx22-lite" style="--fx:190px" aria-hidden="true"></i>`;const K=(e,t,n)=>{const r=(t&&!n?`<i class="fx22-rays rm22-rays-promo" aria-hidden="true"></i>`:``)+(n?`<i class="fx22-rays rm22-rays-me" aria-hidden="true"></i>`:``)+(e?G:``);return r?`<i class="rm22-fx" aria-hidden="true">${r}</i>`:``};function ne(e){let t=a(v().r,0)>=4?`w22`:`base`;for(const n of d)if(e.week>=n.week)t=n.id;return t}function re(e,t,n){const r=!!t.claimed[e.id];const i=t.week>=e.week;const a=i&&!r;const o=Math.max(0,e.week-t.week);const c=e.tag===`승진`;const l=t.nextFloor?.id===e.id;const u=n===e.id;const d=`rm22-card rm22-flr${a?` is-ready`:r?` is-done`:` is-lock`}${c?` is-promo`:``}${l?` is-next`:``}${u?` is-here`:``}`;const f=a?`<span class="rm22-flag">도착</span>`:r?``:`<button type="button" class="rm22-left" data-rm22="locked" data-id="${e.id}" aria-disabled="true">${o}주 남음</button>`;const p=a?`<button type="button" class="rm22-btn go" data-rm22="claim" data-id="${e.id}">받기</button>`:r?W:``;return`<article class="${d}" data-id="${e.id}">
      <div class="rm22-pic">${V(e.id)}${K(a,c,u)}
        <div class="rm22-top"><div class="rm22-plate"><b class="rm22-led">${e.floor}층</b><h3>${s(e.title)}</h3>${e.tag?`<em class="rm22-tag${c?` promo`:``}">${s(e.tag)}</em>`:``}</div>${u?p:f}</div>
        <div class="rm22-mid">${u?U:``}<div class="rm22-shelf"><div class="rm22-rws">${H(e.reward)}</div>${u?``:p}</div></div>
        <p class="rm22-story"><b>${e.week}주차</b>${s(e.story)}</p>
      </div>
    </article>`}function ie(e,t){const n=t===`w22`,r=a(v().r,0)>=4,o=!r&&e.week>=22,s=i(()=>GROW2.bonus(4),null)||{};const c=r?W:o?`<button type="button" class="rm22-btn go" data-rm22="promo">승진</button>`:`<button type="button" class="rm22-left" data-rm22="promo">${22-e.week}주 남음</button>`;return`<article class="rm22-card rm22-flr fq22-chief is-promo${r?` is-done`:o?` is-ready`:` is-lock`}${n?` is-here`:``}" data-id="w22">
      <div class="rm22-pic">${V(`w22`)}${K(o,true,n)}
        <div class="rm22-top"><div class="rm22-plate"><b class="rm22-led">20층</b><h3>본부장실</h3><span class="gu22-rm-wk">22주차</span><em class="rm22-tag promo">승진</em></div>${c}</div>
        <div class="rm22-mid">${n?U:``}<div class="rm22-shelf"><div class="rm22-rws">${H({dia:s.dia,key:s.key})}${s.s?`<span class="rm22-rw k-s"><b>S 고르기</b></span>`:``}</div></div></div>
        <p class="rm22-story"><b>20층 · 22주차</b>내 방이 처음 생기는 층</p>
      </div>
    </article>`}function ae(e,t){const n=t===`base`;const r={week:22,floor:20,title:`본부장실`};const i=n?`${r.week}주차에 퇴근하면 ${r.floor}층 ${window.TXT23?TXT23.iga(r.title):r.title+`이`} 열려요`:`수습부터 팀장까지 지나온 층`;return`<div class="rm22-base${n?` is-here`:``}">
      <div class="rm22-pic">${V(`base`)}${K(false,false,n)}
        <div class="rm22-top"><div class="rm22-plate"><b class="rm22-led">${n?`${e.floor}층`:`1~12층`}</b><h3>사무동</h3>${n?``:`<span class="gu22-rm-wk">1~21주차</span>`}</div></div>
        <div class="rm22-mid">${n?U:``}</div>
        <p class="rm22-story">${n?`<b>${e.week}주차</b>`:``}${s(i)}</p>
      </div>
    </div>`}function oe(e){const t=ne(e);const n=[...d].reverse().map(n=>re(n,e,t)).join(``);return`<div class="rm22-bld">${n}${ie(e,t)}${ae(e,t)}</div>`}function se(e,t,n){const r=!!t.claimed[e.id];const i=t.days>=e.days;const a=i&&!r;const o=Math.max(0,e.days-t.days);const c=`rm22-card rm22-env${a?` is-ready`:r?` is-done`:` is-lock`}`;const l=a?`<button type="button" class="rm22-btn go" data-rm22="claim" data-id="${e.id}">받기</button>`:r?W:`<button type="button" class="rm22-left" data-rm22="locked" data-id="${e.id}" aria-disabled="true">${o}일 남음</button>`;return`<article class="${c}" data-id="${e.id}">${a?`<i class="rm22-fx" aria-hidden="true">${G}</i>`:``}
      <div class="rm22-seal"><i class="rm22-medal m${n}" aria-hidden="true"></i><b>${e.days}일</b></div>
      <div class="rm22-label">
        <div class="rm22-ttl"><h3>${s(e.title)}</h3>${e.tag?`<em class="rm22-tag">${s(e.tag)}</em>`:``}</div>
        <p class="rm22-note">${s(e.story)}</p>
        <div class="rm22-shelf"><div class="rm22-rws">${H(e.reward)}</div>${l}</div>
      </div>
    </article>`}function ce(e){const t=f[f.length-1].days;const n=Object.fromEntries(f.map(e=>[e.days,e]));let r=``;for(let i=1;i<=t;i++){const t=e.days>=i;const a=n[i];const o=i===e.days+1;r+=`<li class="${t?`on`:``}${a?` gift`:``}${a&&e.claimed[a.id]?` open`:``}${o?` next`:``}"><b>${i}</b>${a?`<i class="rm22-gf" aria-hidden="true"></i>`:``}${t?`<i class="rm22-ink k${i%3}" style="--a:${i*37%19-9}deg" aria-hidden="true"></i>`:``}</li>`}const i=e.nextDay?`다음 선물 <b>${e.nextDay.days}일</b>까지 <b>${e.nextDay.remain}일</b>`:`선물 네 개를 모두 채웠어요`;return`<section class="rm22-board">
      <header class="rm22-bhead"><img src="power-art/stamp-obj.webp" alt="" draggable="false"><h3>출근 도장판</h3><span>누적 <b>${e.days}일</b></span></header>
      <ol class="rm22-grid" aria-label="누적 출근 ${e.days}일">${r}</ol>
      <p class="rm22-dayban"><span>${i}</span><span>하루 빠져도 도장은 그대로</span></p>
      ${f.map((t,n)=>se(t,e,n)).join(``)}
    </section>`}function q(e,t,n){const r=x();if(t===`floors`||t===`days`)r.tab=t;const i=O();const a=r.tab;const o=e.querySelector(`.rm22-list`);const c=o&&!n?o.scrollTop:null;let l=1,d=`꼭대기 99층 도착`,f=`${i.floorTotal}개 층을 모두 올랐어요`;if(i.nextFloor){const e=Math.max(1,i.nextFloor.week-i.nextFloor.prevWeek);const t=Math.max(0,Math.min(1,(i.week-i.nextFloor.prevWeek)/e));l=Math.max(0,Math.min(1,(i.floorDone+t)/i.floorTotal));d=`다음 ${i.nextFloor.floor}층까지 ${i.nextFloor.remain}주`;f=`${i.nextFloor.title} · ${i.nextFloor.week}주차 퇴근`}const p=a===`floors`?oe(i):ce(i);e.innerHTML=`${u.head({title:`사옥 로드맵`,res:[`dia`,`key`]})}
      <section class="rm22-hero">
        <div class="rm22-hrow">
          <div class="rm22-now">
            <span class="rm22-badge-fl"><small>지금</small><b>${i.floor}층</b></span>
            <div class="rm22-nowt"><b>${s(d)}</b><small>${s(f)}</small></div>
          </div>
          <button type="button" class="rm22-all${i.claimableCount?` on`:``}" data-rm22="all" ${i.claimableCount?``:`aria-disabled="true"`}>
            <span>한 번에 받기</span>${i.claimableCount?`<u>${i.claimableCount}</u>`:``}
          </button>
        </div>
        <div class="rm22-prog">
          <div class="rm22-bar"><i style="width:${Math.round(l*100)}%"></i></div>
          <div class="rm22-ptop"><span class="rm22-nx">${i.nextFloor?`<em>다음 보상</em>${te(i.nextFloor.reward)}`:`<em>층별 보상을 모두 열었어요</em>`}</span><b>${i.floorDone}/${i.floorTotal}층</b></div>
        </div>
      </section>
      <nav class="rm22-tabs" role="tablist" aria-label="로드맵 분류">
        <button type="button" role="tab" class="${a===`floors`?`on`:``}" aria-selected="${a===`floors`}" data-rm22="tab" data-tab="floors">
          <span>층별 목표</span>${i.claimableFloors?`<u class="rm22-tdot">${i.claimableFloors}</u>`:``}
        </button>
        <button type="button" role="tab" class="${a===`days`?`on`:``}" aria-selected="${a===`days`}" data-rm22="tab" data-tab="days">
          <span>쌓인 출근 선물</span>${i.claimableDays?`<u class="rm22-tdot">${i.claimableDays}</u>`:``}
        </button>
      </nav>
      <div class="rm22-list is-${a}" role="tabpanel">${p}</div>
      <footer class="rm22-foot">한 주를 퇴근할 때마다 위로 올라가요</footer>`;u.wallet();const m=e.querySelector(`.rm22-list`);if(c!=null)m.scrollTop=c;else le(m);ue(m);de(m)}function le(e){const t=()=>{if(!e.isConnected)return;const t=e.querySelector(`.is-here`);if(!t){e.scrollTop=0;return}const n=t.previousElementSibling;e.scrollTop=Math.max(0,t.offsetTop-(n?n.offsetHeight:0),t.offsetTop+t.offsetHeight-e.clientHeight)};t();requestAnimationFrame(t)}function ue(e){const t=[...e.querySelectorAll(`u[data-bg]`)];const n=e=>{e.style.backgroundImage=`url(${e.dataset.bg})`;e.removeAttribute(`data-bg`)};if(typeof IntersectionObserver!==`function`)return t.forEach(n);const r=new IntersectionObserver(e=>{for(const t of e)if(t.isIntersecting){r.unobserve(t.target);n(t.target)}},{root:e,rootMargin:`360px 0px`});t.forEach(e=>r.observe(e))}function de(e){const t=e.querySelector(`canvas.rm22-me`);if(!t||typeof DOLL===`undefined`||!window.LOCKER?.doll)return;const n=()=>{if(!t.isConnected)return;const e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;const r=Math.min(2,window.devicePixelRatio||1)*1.2;const a=i(()=>LOCKER.doll(),null);if(!a)return;t.width=Math.round(e*r);t.height=Math.round(n*r);const o=t.getContext(`2d`);o.setTransform(r,0,0,r,0,0);o.clearRect(0,0,e,n);o.imageSmoothingQuality=`high`;i(()=>DOLL.draw(o,{...a,backScale:.67,weaponScale:.81,x:e/2,y:n-2,H:Math.min(n*.92,e*1.5),p:DOLL.IDLE,breath:0,restHands:true}))};n();for(const e of[120,500,1400])setTimeout(n,e)}function et(e,t,n){N={el:e,c:n};e.classList.add(`rm22-scr`);q(e,t?.tab,true);e.onclick=t=>{if(t.target.closest(`.g2-x`)){t.stopPropagation();Y();return}const n=t.target.closest(`[data-rm22]`);if(!n)return;const r=n.dataset.rm22;if(r===`tab`){c(`tap`);q(e,n.dataset.tab,true);return}if(r===`claim`){const t=n.dataset.id;const r=j(t);if(!r.ok)return u.short(n,r.why);c(`coin`);const i=e.querySelector(`.rm22-card[data-id="${t}"]`);if(i)u.bits(i,{n:12});P(`보상 수령 완료<br>${A(r.give)}`);return}if(r===`promo`){if(w()<22)return u.short(n,`22주차를 퇴근하고 본부장이 되면 받아요`);c(`tap`);Y();if(u.top?.()?.id!==`promo`)u.go(`promo`);return}if(r===`locked`){const e=p[n.dataset.id];if(!e)return;const t=e.week!=null?`${e.week}주차를 마치면 받을 수 있어요`:`누적 출근 ${e.days}일 달성 후 받을 수 있어요`;return u.short(n,t)}if(r===`all`){const t=M(`all`);if(!t.ok)return u.short(n,t.why);c(`prom`);const r=e.querySelector(`.rm22-hero`);if(r)u.bits(r,{n:18});P(`${t.count}건 한 번에 수령<br>${A(t.give)}`)}}}u.screen(`roadmap22`,{kind:`full`,name:`사옥 로드맵`,mount:et,unmount:()=>{N=null;$()},wake:e=>q(e)});function J(e){return u.go(`roadmap22`,e?{tab:e}:undefined)}function Y(){return u.close(`roadmap22`)}function X(e){if(!e)return;const t=O().claimableCount;const n=e.querySelector(`.rm22-dot`);if(n){n.textContent=t>99?`99+`:String(t);n.hidden=t<=0}e.classList.toggle(`has-new`,t>0)}function Z(e){if(!e)return;const t=e.querySelector(`.gr-st`);if(!t)return;let n=t.querySelector(`.rm22-entry`);if(!n){n=document.createElement(`button`);n.type=`button`;n.className=`rm22-entry`;n.setAttribute(`data-rm22-open`,`1`);n.setAttribute(`aria-label`,`사옥 로드맵 열기`);n.innerHTML=`<i class="rm22-ic" style="--z:18px">${_}</i><span>사옥 로드맵</span><u class="rm22-dot" hidden>0</u>`;n.onclick=e=>{e.stopPropagation();J()};t.append(n)}X(n)}function tt(e){if(!e)return;const t=e.querySelector(`.lk-drw`);if(!t)return;let n=t.querySelector(`[data-rm22-drw]`);if(!n){const e=O().claimableCount;t.insertAdjacentHTML(`beforeend`,`<button type="button" data-rm22-drw="1" aria-label="사옥 로드맵"><span class="rm22-dr">${_}</span><b>사옥 로드맵</b>${e>0?`<i class="one-dot"></i>`:``}</button>`);n=t.querySelector(`[data-rm22-drw]`);if(n)n.onclick=e=>{e.stopPropagation();J()}}}function Q(){const e=u.def?.(`promo`);if(e?.mount&&!e.rm22){e.rm22=1;const t=e.mount;e.mount=(e,n,r)=>{t(e,n,r);i(()=>Z(e))};const n=e.wake;e.wake=(e,t)=>{if(n)n(e,t);i(()=>Z(e))}}const t=u.def?.(`drawer`);if(t?.mount&&!t.rm22){t.rm22=1;const e=t.mount;t.mount=(t,n,r)=>{e(t,n,r);i(()=>tt(t))}}}function $(){document.querySelectorAll(`.rm22-entry`).forEach(X);if(N?.el?.isConnected)q(N.el)}Q();for(const e of[`boot`,`ui`,`week:win`,`weekEnd`,`eco:day`,`promote`]){g.on(e,()=>i(()=>{Q();$()}))}addEventListener(`plight:all`,()=>i(Q));window.ROADMAP22={v:1,open:J,close:Y,getState:O,canClaim:ee,claim:j,claimAll:M,syncEntry:$,FLOORS:d,DAYS:f}})();
};
// p-shopbag22.js
window.__D23.rest[91]=()=>{
;(()=>{"use strict";if(typeof window===`undefined`||window.SHOPBAG22)return;const p=(e,t=document)=>t.querySelector(e),m=(e,t=document)=>[...t.querySelectorAll(e)];const x=(e,t)=>{try{const n=e();return n===undefined?t:n}catch{return t}};const E=()=>typeof S!==`undefined`?S:null;const i=()=>window.PARTS2;const a=()=>window.ECO2;const o=e=>Math.round(e||0).toLocaleString(`ko-KR`);const s=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const c=()=>x(()=>SAVE.now(),Date.now());const l=()=>Math.floor((c()+324e5)/864e5);const u=e=>x(()=>SND.fx(e));const d=e=>x(()=>i().fx(e));const f=()=>+E()?.week?.clear||0;const e=e=>`<img src="${e}" alt="" draggable="false">`;const t=(e,t,n,r,i)=>`<i class="sb22-sp" style="background-image:url(${e});background-size:${r*100}% ${i*100}%;background-position:${t/(r-1)*100}% ${n/(i-1)*100}%"></i>`;const h={gold:t(`rooftop/essentials.webp`,0,0,3,3),dia:t(`rooftop/essentials.webp`,1,0,3,3),key:t(`rooftop/goods.webp`,0,0,3,3),book:e(`cut/cur2/book.webp`),skinKey:e(`cut/skin/ui-key.webp`),shard:e(`cut/skin/ui-shard.webp`),note:e(`cut/ui/hire-cards/6.webp`),snack:e(`rooftop/meta22/mat_snack.webp`),part:e(`rooftop/meta22/mat_part.webp`),boost_aa:e(`rooftop/meta22/boost_aa.webp`),boost_tonic:e(`rooftop/meta22/boost_tonic.webp`),boost_charm:e(`rooftop/meta22/boost_charm.webp`),boost_feast:e(`rooftop/meta22/boost_feast.webp`),bag:e(`cut/item2/item2-7/5.webp`)};const g={boost_aa:{name:`진한 아이스 아메리카노`,short:`진한 아아`,eff:`첫 전투 의욕 +35`,tag:`의욕 +35`,use:`다음 출근의 첫 전투를 의욕 35만큼 더 채운 채로 시작해요`,fx:{ep:35}},boost_tonic:{name:`비상 피로회복제`,short:`피로회복제`,eff:`체력 +18%, 회복 +15%`,tag:`체력 +18%`,use:`한 주 동안 최대 체력이 18%, 받는 회복이 15% 늘어요`,fx:{hp:.18,heal:.15}},boost_charm:{name:`칼퇴 기원 부적`,short:`칼퇴 부적`,eff:`보스 +15%, 치명타 +10%p`,tag:`보스 +15%`,use:`한 주 동안 보스에게 주는 피해가 15%, 치명타 확률이 10%p 늘어요`,fx:{boss:.15,crit:.1}},boost_feast:{name:`법인카드 야식권`,short:`야식권`,eff:`공격 +12%, 팀원 +12%`,tag:`공격 +12%`,use:`한 주 동안 내 공격력이 12%, 팀원이 주는 피해가 12% 늘어요`,fx:{atk:.12,mate:.12}}};const _=Object.keys(g),v=2,y=10;const b=e=>g[e]?e:g[`boost_${e}`]?`boost_${e}`:null;const ee=()=>x(()=>SHOP4.open(`today`))??i()?.go(`shop`);const n=()=>(x(()=>PDAY.openTab(1)),true);const C=()=>typeof window.PSKIN?.open===`function`;let w=null;function te(){if(C()||w||!window.KIT||typeof SKINDATA===`undefined`||typeof SKIN===`undefined`||!window.SKIN22_ART)return w||Promise.resolve();return w=new Promise(e=>{const t=document.createElement(`script`);t.src=`p-skin.js`;t.onload=()=>{x(()=>{if(S.skin?.owned)PSKIN.apply()});e()};t.onerror=()=>{t.remove();w=null;e()};document.head.append(t)})}const ne=e=>C()?PSKIN.open(e):typeof openWard===`function`?openWard():null;const re=e=>C()?ne(e):(te().then(()=>ne(e)),null);const ie=()=>[`ride22`,`ride`,`rides`,`vehicle`,`mount`].find(e=>x(()=>i().has(e),false));const ae=()=>[`RIDE22`,`RIDES22`,`RIDE`,`RIDES`,`VEHICLE22`].map(e=>window[e]).find(e=>typeof(e?.openRide||e?.open)===`function`);const T=()=>typeof window.META22?.open===`function`?window.META22:null;const oe=()=>!!(T()||ae()||ie());const r=()=>{if(T())return T().open(`mount`);const e=ae(),t=ie();if(e)return(e.openRide||e.open).call(e);if(t)return i().go(t);N(`탈것 화면은 아직 준비 중이에요. 부품은 그대로 모여요`,h.part);return null};const se=()=>typeof openTeam===`function`?openTeam(0):null;const D={gold:{name:`골드`,use:`자기 계발, 장비 연수, 상점에서 써요`,from:`출근 보상, 자리 비운 사이 수당, 할 일`,go:[`자기 계발 하러 가기`,()=>i().go(`promo`)]},dia:{name:`다이아`,use:`보급 열쇠와 옷장 열쇠, 다이아 성장 팩을 살 수 있어요`,from:`할 일, 승진 선물, 아침 택배`,go:[`상점 가기`,ee]},key:{name:`보급 열쇠`,use:`보급 상자를 열어요. 상자 하나에 1개`,from:`출근 승리, 할 일, 하루 하나 붕어빵, 성장 특가`,go:[`상자 열러 가기`,n]},book:{name:`연수 교재`,use:`장비 칸을 연수 보내 단계를 올려요`,from:`한 주를 이길 때마다, 성장 특가`,go:[`장비 연수 가기`,()=>i().go(`train`)]},skinKey:{name:`옷장 열쇠`,get use(){return C()?`스킨 상자를 열어 새 옷을 뽑아요`:`스킨 상자를 여는 열쇠예요. 모아 두면 그대로 남아요`},get from(){return`성장 특가, 다이아 성장 팩, 홈 가이드${C()?`, 이긴 주의 선물`:``}`},get go(){return C()?[`스킨 상자 가기`,()=>re(`box`)]:[`의상실 가기`,()=>re()]}},shard:{name:`옷감 조각`,use:`모아서 원하는 옷을 받거나 옷의 별을 올려요`,from:`스킨 상자에서 겹치는 옷이 나올 때`,get go(){return[C()?`옷장 가기`:`의상실 가기`,()=>re(`closet`)]}},note:{name:`업무 노트`,use:`팀원을 키울 때 써요`,from:`팀 살림, 성장 특가, 성장 팩`,go:[`팀원 보러 가기`,se]},snack:{name:`팀원 간식`,use:`하나 주면 팀원 교육에 쓰는 업무 노트가 ${y}장 생겨요`,from:`성장 특가(하루 첫 묶음은 무료), 다이아 성장 팩, 홈 가이드`,act:[`1개 사용하기`,`use`],go:[`팀원 보러 가기`,se]},part:{name:`탈것 부품`,get use(){return oe()?`출근 탈것을 정비하는 재료예요`:`출근 탈것을 정비하는 재료예요. 탈것 화면은 준비 중이에요`},get from(){return`성장 특가, 다이아 성장 팩, 홈 가이드${T()?`, 사옥 탑`:``}`},go:[`탈것 보러 가기`,r]}};for(const e of _)D[e]={name:g[e].name,use:g[e].use,from:`성장 특가(날마다 두 가지), 다이아 성장 팩, 홈 가이드`,boost:1};const ce=[`gold`,`dia`,`key`,`book`,`skinKey`,`shard`,`note`,`part`];function O(){const e=E();if(!e)return null;const t=x(()=>SHOP4.box())||(e.shop3||={});const n=(e.shop3||t).bag22||={};n.v=1;n.own||={};for(const e of _)n.own[e]=Math.max(0,Math.floor(+n.own[e]||0));n.load=(Array.isArray(n.load)?n.load:[]).filter((e,t,r)=>g[e]&&n.own[e]>0&&r.indexOf(e)===t).slice(0,v);n.seen||={};n.q=Math.max(0,Math.min(q.length,Math.floor(+n.q||0)));G(n);const r=l();if(!(n.day>=r)||!n.got){n.day=r;n.got={}}return n}const k=(e=`shop3`)=>{x(()=>SAVE.touch(`shop3`));x(()=>SAVE.save(e))};const A=()=>x(()=>window.PSKIN.st())||E()?.skin;const j=e=>{if(g[e])return O()?.own[e]||0;if(e===`skinKey`)return+A()?.keys||0;if(e===`shard`)return+A()?.shards||0;if(e===`note`)return Math.max(0,Math.floor(+E()?.tm?.note||0));return Math.floor(+x(()=>a().have(e),0)||0)};function le(e,t){const n=(e.note||0)+(e.snack||0)*y;if(n){if(!TRIM22.addNotes(E(),n))throw new Error(`업무 노트 지급 실패`);x(()=>SAVE.touch(`tm`));x(()=>BUS.emit(`team:change`,{reason:`note22`}))}const r={};for(const[t,n]of Object.entries(e)){if(t===`note`||t===`snack`)continue;if(!(n>0))continue;if(g[t])O().own[t]+=n;else if(t===`skinKey`){const e=E(),t=A()||(e.skin={keys:0,owned:{}});t.keys=(+t.keys||0)+n;x(()=>SAVE.touch(`skin`))}else r[t]=n}if(Object.keys(r).length)a().give(r,t);k()}const M=e=>g[e]?g[e].short:D[e]?.name||e;const ue=e=>Object.entries(e).map(([e,t])=>`${M(e)} ${e===`gold`||e===`dia`?o(t):`${o(t)}개`}`).join(`, `);let de=0;function N(e,t=``){p(`.sb22-toast`)?.remove();clearTimeout(de);const n=document.createElement(`div`);n.className=`sb22-toast`;n.setAttribute(`role`,`status`);n.innerHTML=`${t?`<span class="sb22-art">${t}</span>`:``}<b>${s(e)}</b>`;document.body.append(n);de=setTimeout(()=>n.remove(),1900)}const P=[[`boost_aa`,`boost_charm`],[`boost_tonic`,`boost_feast`],[`boost_aa`,`boost_tonic`],[`boost_charm`,`boost_feast`],[`boost_aa`,`boost_feast`],[`boost_tonic`,`boost_charm`]];const F=e=>e<100?Math.max(10,Math.round(e/5)*5):e<1e3?Math.round(e/10)*10:e<1e4?Math.round(e/50)*50:Math.round(e/100)*100;const et=()=>x(()=>{const e=[0,1,2,3,4,5].map(e=>GEAR2.trainCost(e));if(!e.every(e=>e.code===`cap`))return false;const t=G2DATA.gear.train.book,n=e=>t.find(([t])=>e+1<=t)?.[1]||0;return e.every(e=>e.nextRank<0)||j(`book`)>=e.reduce((e,t)=>e+n(t.from),0)},false);function I(){const e=O(),t=x(()=>a().wage(),null)||{gold:480,book:8},n=x(()=>a().shelf(),null),r=n?.gold&&n.key?n.gold/n.key:t.gold*.15;const i=[],o=(t,n,r,a,o,s,c,l={})=>{const u=Math.min(c,+e.got[t]||0),d=!!l.free&&u<l.free,f=l.coin||`gold`,p=f===`gold`?F(a):a;const m=d?0:f===`gold`?F(a*(1-o)):Math.round(a*(1-o));i.push({id:t,item:n,n:r,coin:f,was:p,price:m,free:d,badge:d?`무료`:s||`-${Math.round(o*100)}%`,max:c,left:c-u,sold:u>=c,why:l.why})};o(`key`,`key`,2,r*2,.4,``,2,{why:`상자 2번`});const s=P[(l()%P.length+P.length)%P.length],c=!e.got.book&&et()?_.find(e=>!s.includes(e)):``;if(c)o(c,c,1,t.gold*.5,.5,``,1,{why:g[c].tag});else o(`book`,`book`,Math.max(15,Math.min(30,Math.round((t.book||8)*1.6/5)*5)),t.gold*.8,.3,``,1,{why:`장비 연수`});o(`snack`,`note`,3*y,t.gold*.36,.3,``,2,{free:1,why:`팀원 교육`});o(`part`,`part`,5,t.gold*.4,.3,``,2,{why:`탈것 정비`});for(const e of P[(l()%P.length+P.length)%P.length])o(e,e,1,t.gold*.5,.5,``,1,{why:g[e].tag});o(`skinKey`,`skinKey`,1,150,.3,``,1,{coin:`dia`,why:`스킨 상자`});const u=i.filter(e=>e.coin===`gold`&&![`key`,`snack`].includes(e.id)),d=u[(l()%u.length+u.length)%u.length];if(d){const e=F(d.price*.8);if(e<d.price)Object.assign(d,{was:d.price,price:e,badge:`-${Math.round((1-e/d.price)*100)}%`,deal:1})}return i}function tt(e){const t=I().find(t=>t.id===(b(e)||e));if(!t)return{ok:false,why:`none`};if(t.sold)return{ok:false,why:`sold`};if(t.price>0){if(j(t.coin)<t.price||!a().pay({[t.coin]:t.price},`bag22`))return{ok:false,why:`poor`,coin:t.coin,need:Math.max(0,t.price-j(t.coin))}}const n=O();n.got[t.id]=(+n.got[t.id]||0)+1;n.seen.buy=1;le({[t.item]:t.n},`bag22`);Z();if(!(t.price>0))x(()=>(typeof BUS!==`undefined`?BUS:window.BUS).emit(`shop22:free`,{id:t.id}));return{ok:true,id:t.id,item:t.item,n:t.n,paid:t.price,coin:t.coin,left:t.left-1}}const nt=()=>{const e=Math.max(1,Math.ceil(((l()+1)*864e5-324e5-c())/6e4));return e>=60?`${Math.floor(e/60)}시간 뒤 새 물건`:`${e}분 뒤 새 물건`};const rt=e=>`<span class="sb22-coin">${h[e]}</span>`;const it=e=>{const t=D[e.item],n=M(e.item),r=e.sold?`품절`:e.free?`무료`:`${o(e.price)}`;return`<div class="sb22-of${e.sold?` sb22-out`:``}" data-offer="${e.id}"><button type="button" class="sb22-pic" data-sb="tip" data-k="${e.item}" aria-label="${s(t.name)} 설명"><span class="sb22-bdg${e.free?` sb22-gratis`:``}">${e.badge}</span><span class="sb22-art">${h[e.item]}</span><u>x${e.n}</u></button><b>${s(n)}</b><small>${s(e.why)}</small><button type="button" class="sb22-buy" data-sale-day="${l()}" data-quote="${e.price}-${e.n}" data-sb="buy" data-k="${e.id}" ${e.sold?`aria-disabled="true"`:``} aria-label="${s(n)} ${e.n}개, ${e.sold?`품절`:e.free?`무료`:`${D[e.coin].name} ${o(e.price)}`}">${!e.sold&&!e.free?rt(e.coin):``}<span>${r}</span></button><em>${e.sold?`내일 또 와요`:e.free?`하루 첫 묶음`:`<s>${e.was>=1e4?`${(e.was/1e4).toFixed(1)}만`:o(e.was)}</s>${e.max>1?` 오늘 ${e.left}번`:``}`}</em></div>`};function at(){const e=x(()=>a().shelf(),null);const t=e?.gold?`<div class="sb22-of${e.ok?``:` sb22-out`}" data-offer="shelf"><button type="button" class="sb22-pic" data-sb="tip" data-k="key" aria-label="보급 열쇠 설명"><span class="sb22-art">${h.key}</span><u>x${e.key}</u></button><b>열쇠 묶음</b><small>상자 ${e.key}번</small><button type="button" class="sb22-buy" data-sale-day="${l()}" data-quote="${e.gold}-${e.key}" data-sb="shelf" ${e.ok?``:`aria-disabled="true"`} aria-label="열쇠 ${e.key}개, ${e.ok?`골드 ${o(e.gold)}`:`품절`}">${e.ok?rt(`gold`):``}<span>${e.ok?o(e.gold):`품절`}</span></button><em>${e.ok?`하루 한 번`:`내일 또 와요`}</em></div>`:``;return`<p class="s4-cap sb22-cap"><b>오늘의 성장 특가 마켓</b><span>${nt()}</span></p><div class="sb22-grid">${I().map(it).join(``)}${t}</div>`}const ot=[{id:`pack_skin5`,name:`옷장 열쇠`,n:5,give:{skinKey:5},was:750,price:650,max:2,why:`스킨 5회 뽑기`,hot:1},{id:`pack_part25`,name:`탈것 부품`,n:25,give:{part:25},price:250,max:2,why:`출근 탈것 강화`},{id:`pack_snack10`,name:`업무 노트`,n:10*y,give:{note:10*y},price:200,max:2,why:`업무 노트 ${y*10}장`},{id:`pack_boost4`,name:`전투 소모품 4종 세트`,give:Object.fromEntries(_.map(e=>[e,1])),price:180,max:1,why:`출근 풀도핑`,tag:`4종 세트`,hot:1}];function L(){const e=O();return ot.map(t=>{const n=Math.min(t.max,+e.got[t.id]||0);return{...t,give:{...t.give},coin:`dia`,badge:t.was?`-${Math.round((1-t.price/t.was)*100)}%`:t.tag||``,left:t.max-n,sold:n>=t.max}})}function st(e){const t=L().find(t=>t.id===e||t.id===`pack_${e}`);if(!t)return{ok:false,why:`none`};if(t.sold)return{ok:false,why:`sold`};if(j(`dia`)<t.price||!a().pay({dia:t.price},`pack22`))return{ok:false,why:`poor`,coin:`dia`,need:Math.max(0,t.price-j(`dia`))};const n=O();n.got[t.id]=(+n.got[t.id]||0)+1;n.seen.buy=1;le(t.give,`pack22`);Z();return{ok:true,id:t.id,give:t.give,paid:t.price,coin:`dia`,left:t.left-1}}const ct=e=>{const t=Object.keys(e.give)[0],n=!e.n,r=`${e.name}${n?``:` ${e.n}개`}`;return`<div class="sb22-pk${e.hot?` hot`:``}${e.sold?` sb22-out`:``}" data-pack="${e.id}">${e.badge?`<span class="sb22-bdg${e.was?``:` sb22-set`}">${e.badge}</span>`:``}<div class="sb22-pkin"><button type="button" class="sb22-pic" data-sb="${n?`ready22`:`tip`}" data-k="${t}" aria-label="${s(r)} 설명">${Object.keys(e.give).map(e=>`<span class="sb22-art">${h[e]}</span>`).join(``)}${n?``:`<u>x${e.n}</u>`}</button><b>${n?`전투 4종`:s(e.name)}</b><small>${s(e.why)}</small><button type="button" class="sb22-buy" data-sale-day="${l()}" data-quote="${e.price}-${e.n||0}" data-sb="pack" data-k="${e.id}" ${e.sold?`aria-disabled="true"`:``} aria-label="${s(r)}, ${e.sold?`품절`:`다이아 ${o(e.price)}`}">${e.sold?``:rt(`dia`)}<span>${e.sold?`품절`:o(e.price)}</span></button><em>${e.sold?`내일 또 와요`:`${e.was?`<s>${o(e.was)}</s> `:``}오늘 ${e.left}번`}</em></div></div>`};const lt=()=>`<p class="s4-cap sb22-cap"><b>다이아 실속 성장 팩</b><span>매일 자정에 다시 채워요</span></p><div class="sb22-pks">${L().map(ct).join(``)}</div>`;const R=()=>typeof SKINDATA!==`undefined`&&SKINDATA.skins||[];const z=e=>R().find(t=>t.id===e);const ut=()=>{const e=x(()=>SKINDATA.box.currentBanner.featuredSSS);return z(e)?e:`sss_golden_clock`};const dt=()=>[...new Set([ut(),`sss_golden_clock`,`sss_rocket_chair`,`ss_beach_parasol`,`ss_moon_rabbit`])].filter(z).slice(0,4);const en={finalDmg:[`최종 피해`,`%p`],boss:[`보스`,`%`],aspd:[`공속`,`%`],combo:[`연타`,`%p`],dodge:[`회피`,`%p`],skill:[`기술 피해`,`%`],stun:[`멍때림`,`%p`]};const tn=()=>{const e=A()?.owned||{};return R().filter(t=>e[t.id]).map(e=>e.id)};const B=()=>x(()=>PSKIN.live(),true)?`이달의`:`우리 회사`;const nn=e=>Object.entries(e.perk?.stat||{}).filter(([e])=>en[e]).slice(0,2).map(([e,t])=>`<span>${en[e][0]} +${t.toFixed(1)}${en[e][1]}</span>`);const rn={SSS:`sss`,SS:`ss`,S:`s`},an=e=>rn[e]||`a`;const on=e=>`<i class="fx22-rays" aria-hidden="true"></i><img class="sb22-fig" src="rooftop/skins22/${e.id}.webp" alt="" draggable="false">${rn[e.grade]?`<i class="fx22-glints" aria-hidden="true"></i>`:``}`;const sn=e=>`<i class="sb22-gr" data-g="${e.grade}">${e.grade}</i>`;const cn=(e,t,n)=>{const r=z(e),i=n.includes(e)?`<i class="sb22-own">보유 중</i>`:``,a=nn(r),o=an(r.grade);const c=(t,n)=>`<button type="button" class="sb22-skb ${t}" data-sb="skin" data-sk="${e}" aria-label="${r.grade} ${s(r.name)}, ${a.join(` `).replace(/<[^>]+>/g,``)}${i?`, 보유 중`:``}">${n}</button>`;return t?c(`one`,`<span class="sb22-win fx22-stage" data-fx="${o}">${on(r)}${sn(r)}${i}</span><span class="sb22-tag"><b>${s(r.name)}</b><small>${a.join(``)}</small></span>`):c(`top`,`<span class="sb22-win fx22-stage" data-fx="${o}">${on(r)}${i}<span class="sb22-tag">${sn(r)}<b>${s(r.name)}</b><em>${s(r.joke||``)}</em><small>${a.join(``)}</small></span></span>`)};const ln=()=>`${tn().join()}|${B()}`;function un(){const e=tn();return`<p class="s4-cap sb22-cap"><b>${B()} 대표 스킨 옷장</b><span>누르면 스킨 상자로 가요</span></p><div class="sb22-sks">${dt().map((t,n)=>cn(t,n,e)).join(``)}</div><div class="sb22-sgo"><button type="button" class="gold" data-sb="skin" data-sk="box"><span class="sb22-art">${h.skinKey}</span><span><b>스킨 상자 열기</b><small>옷장 열쇠 <i data-sb-n="skinKey">${H(j(`skinKey`))}</i>개</small></span></button><button type="button" class="mint" data-sb="skin" data-sk="closet"><span class="sb22-art">${h.shard}</span><span><b>내 옷장 ${e.filter(e=>!z(e)?.hidden).length}/${R().filter(e=>!e.hidden).length}</b><small>모은 스킨 보기</small></span></button></div>`}const dn=()=>{const e=z(ut());return`<div class="sb22-skbar fx22-stage" data-fx="${an(e.grade)}" data-sb="skin" data-sk="box"><i class="fx22-rays" aria-hidden="true"></i><img class="sb22-bust" src="rooftop/skins22/${e.id}.webp" alt="" draggable="false"><i class="fx22-glints" aria-hidden="true"></i><span class="sb22-skt"><span><b>${B()} 대표 스킨</b><em>${s(e.name)}</em><small>옷장 열쇠 <i data-sb-n="skinKey">${H(j(`skinKey`))}</i>개</small></span><button type="button" data-sb="skin" data-sk="box" aria-label="${B()} 대표 스킨, 스킨 상자 열기">스킨 상자</button></span></div>`};async function er(e){await te();const t=dt().includes(e)?e:null;if(!C())return ne(`box`);if(t&&tn().includes(t))return PSKIN.open(`closet`,{id:t});PSKIN.open(e===`closet`?`closet`:`box`);if(t){const e=p(`body > .full.skn .skn-hs [data-id="${t}"]`);if(e&&!e.classList.contains(`on`))e.click()}}let V=0;function tr(e,t){const n=p(`.s4-scr`,e);if(!n||p(`.sb22-odd`,n))return;const r=p(`.s4-chip`,e),i=[...n.children],a=m(`.s4-it[data-it]`,n).length;const o=m(`.s4-it .s4-art > img`,n).slice(0,3).map(e=>`<img src="${s(e.getAttribute(`src`))}" alt="">`).join(``);const c=document.createElement(`section`);c.className=`sb22-odd${V?` on`:``}`;c.innerHTML=`<button type="button" class="sb22-fold" data-sb="odd" aria-expanded="${!!V}"><span><b>내 자리와 사원증 꾸미기</b><small>${r?.querySelector(`[data-chip=mine].on`)?`내 것`:`자리 · 도장 · 사원증`} ${a}개</small></span><i class="sb22-thumbs">${o}</i><u>${V?`접기`:`보기`}</u></button><div class="sb22-oddbox"></div>`;const l=p(`.sb22-oddbox`,c);if(r){l.append(r);r.addEventListener(`click`,e=>{const t=e.target.closest(`[data-chip]`)?.dataset.chip;if(t)setTimeout(()=>nr(t))})}l.append(...i);n.append(c);if(R().length){const e=document.createElement(`section`);e.className=`s4-row sb22-skins`;e.dataset.sig=ln();e.innerHTML=un();n.prepend(e)}const u=p(`.st15-hero`,e);if(u){const e=p(`small`,u),t=p(`.st15-badge`,u);if(e)e.textContent=`대표 스킨과 내 자리 꾸미기`;if(t)t.textContent=`스킨 ${R().filter(e=>!e.hidden).length}벌`}if(/^힘은 하나도/.test(t?.say?.[0]||``)){const n=t.say[0],r=`스킨은 힘도 세져요. 도장은 웃기기만 해요`;t.say[0]=r;const i=p(`.s4-say`,e);if(i?.textContent===n)i.textContent=r}}function nr(e){const t=p(`.s4.s-deco .s4-scr`),n=t&&p(`.s4-chip`,t);if(!n)return;const r=p(`[data-k="${e}"]`,t)||n.nextElementSibling;if(!r)return;t.scrollTop+=r.getBoundingClientRect().top/rr(t)-t.getBoundingClientRect().top/rr(t)-n.offsetHeight}const rr=e=>e.getBoundingClientRect().width/(e.offsetWidth||1)||1;function ir(e,t){const n=e?.matches?.(`.s4`)?e:p(`.s4`,e||document);if(!n)return;const r=p(`.one-head`,n);if(r&&!p(`.sb22-hbag`,r)){const e=document.createElement(`button`);e.type=`button`;e.className=`sb22-hbag`;e.dataset.sb=`bag`;e.setAttribute(`aria-label`,`소모품 가방`);e.innerHTML=`<span class="sb22-art">${h.bag}</span><b>가방</b>`;r.insertBefore(e,p(`.g2-res`,r))}ar();if(n.classList.contains(`s-deco`))return tr(n,t);if(!n.classList.contains(`s-today`))return;const i=p(`.s4-wall`,n);if(!i||p(`.sb22-mk`,i))return;const a=document.createElement(`section`);a.className=`s4-row sb22-mk`;a.dataset.day=l();a.innerHTML=at();i.prepend(a);const o=m(`:scope > .s4-row`,i).filter(e=>e!==a);const c=document.createElement(`section`);c.className=`s4-row sb22-packs`;c.innerHTML=lt();a.after(c);if(z(ut())){const e=document.createElement(`section`);e.className=`s4-row sb22-skin-bar`;e.dataset.sig=ln();e.innerHTML=dn();c.after(e)}const u=o.find(e=>e.classList.contains(`rt-picks`));const d=o.find(e=>/분실물|웃긴/.test(p(`.s4-cap b`,e)?.textContent||``));if(d&&!d.querySelector(`[data-it]`))d.remove();const f=[u,d].filter(e=>e?.parentNode);if(f.length){const e=O(),t=f.reduce((e,t)=>e+m(`.s4-it:not([data-it="shelf"])`,t).length,0),n=f.flatMap(e=>m(`.s4-it:not([data-it="shelf"]) .s4-art img`,e)).slice(0,4).map(e=>`<img src="${s(e.getAttribute(`src`))}" alt="">`).join(``);const r=document.createElement(`section`);r.className=`s4-row sb22-fun`;if(e.fun)r.classList.add(`on`);r.innerHTML=`<button type="button" class="sb22-fold" data-sb="fun" aria-expanded="${!!e.fun}"><span><b>오늘의 꾸미기</b><small>골드로 교환 · ${t}개</small></span><i class="sb22-thumbs">${n}</i><u>${e.fun?`접기`:`보기`}</u></button><div class="sb22-funbox"></div>`;u?.querySelector(`.s4-cap`)?.remove();if(u&&p(`[data-it="shelf"]`,u))u.classList.add(`sb22-nokey`);p(`.sb22-funbox`,r).append(...f);i.append(r)}const g=O();if(!g.seen.market){g.seen.market=1;k()}}function ar(){for(const e of m(`.s4 > .one-head`)){const t=p(`.sb22-hbag`,e),n=p(`.g2-res`,e);if(!t||!n)continue;const r=()=>t.getBoundingClientRect().left<(t.previousElementSibling?.getBoundingClientRect().right??-1)||n.getBoundingClientRect().right>e.getBoundingClientRect().right-5||e.scrollWidth>e.clientWidth+1;const i=n.textContent;if(t._n===i)continue;t._n=i;t.classList.remove(`sb22-mini`);if(r())t.classList.add(`sb22-mini`)}}function or(){const e=p(`.sb22-mk`);if(!e)return;if(+e.dataset.day!==l()){e.dataset.day=l();x(()=>i().re(`shop`));return}e.innerHTML=at();const t=p(`.sb22-packs`);if(t)t.innerHTML=lt()}function sr(){const e=p(`.sb22-skins,.sb22-skin-bar`);if(!e)return;const t=ln();if(e.dataset.sig===t)return;e.dataset.sig=t;e.innerHTML=e.classList.contains(`sb22-skins`)?un():dn()}function cr(){for(const e of m(`[data-g2="shophelp"] li span`))if(/교재와 S/.test(e.textContent))e.innerHTML=`<b>교재</b>는 성장 특가에서 골드로, <b>S 장비</b>는 안 팔아요`}const lr=e=>O().load.includes(e);const ur=()=>x(()=>O().run?.ids,null)||[];const dr=e=>`<button type="button" class="sb22-c" data-sb="tip" data-k="${e}" aria-label="${s(D[e].name)} ${o(j(e))}개, 설명 보기"><span class="sb22-art">${h[e]}</span><b data-sb-n="${e}">${H(j(e))}</b><small>${D[e].name}</small></button>`;const H=e=>e>=1e8?`${(e/1e8).toFixed(1)}억`:e>=1e4?nf(e):o(e);const ei=e=>{const t=j(e),n=lr(e),r=g[e];return`<div class="sb22-b${n?` on`:``}${t?``:` sb22-no0`}" data-boost="${e}"><button type="button" class="sb22-bp" data-sb="tip" data-k="${e}" aria-label="${s(r.name)} ${t}개, 설명 보기"><span class="sb22-art">${h[e]}</span><u data-sb-n="${e}">${t}</u></button><span class="sb22-bt"><b>${s(r.short)}</b><small>${r.eff.replace(`, `,`<br>`)}</small></span><button type="button" class="sb22-tg" data-sb="${t?`load`:`market`}" data-k="${e}" aria-pressed="${n}">${t?n?`챙김`:`챙기기`:`사러 가기`}</button></div>`};function ti(){const e=O(),t=ur(),n=P&&I().filter(e=>g[e.item]&&!e.sold).length;return`<div class="sb22-sec"><p class="sb22-h"><b>다음 출근에 챙기기</b><span class="sb22-dots" aria-label="${e.load.length}개 챙김, 최대 ${v}개">${e.load.length}/${v}</span></p><div class="sb22-bs">${_.map(ei).join(``)}</div><p class="sb22-note">${t.length?`이번 주에 쓰는 중: ${t.map(e=>g[e].short).join(`, `)}`:`출근하면 하나씩 쓰고, 한 주가 끝나면 효과도 끝나요`}</p></div>
    `}function ni(){return`<div class="trim22-pack"><button data-sb="ready22" type="button"><span class="trim22-tools">${_.map(e=>h[e]).join(``)}</span><b>출근 준비</b><small>전투 소모품 고르기</small></button></div>
    <div class="sb22-sec"><p class="sb22-h"><b>핵심 재화</b><span>누르면 쓰는 곳이 나와요</span></p><div class="sb22-cs">${ce.map(dr).join(``)}</div></div>
    <button type="button" class="sb22-mkgo" data-sb="market"${(i().open||[]).includes(`shop`)?` hidden style="display:none"`:``}><span class="sb22-art">${h.key}</span><b>오늘의 성장 특가</b><small>상점 보기</small></button>`}function ri(e){if(e===`note`||e===`part`){const t=D[e],n=I().find(t=>t.item===e),r=L().find(t=>t.give[e]);const a=`특가 ${n.left}번${n.free?`(하나는 무료)`:``}, 성장 팩 ${r.left}번`;return i().sheet({title:t.name,cls:`sb22-tip`,html:`<div class="sb22-hero"><span class="sb22-art">${h[e]}</span><p><small>지금 가진 것</small><b>${o(j(e))}개</b></p></div><dl><div class="sb22-r"><dt>쓰는 곳</dt><dd>${s(t.use)}</dd></div></dl>`,foot:`<div class="sb22-act"><button type="button" class="one-btn mid gold" data-sb="go" data-k="${e}"><span>${s(t.go[0])}</span></button></div>`})}const t=D[e],n=j(e),r=t.boost&&lr(e),a=e===`gold`||e===`dia`?``:`개`;const c=(e,t)=>`<div class="sb22-r"><dt>${e}</dt><dd>${s(t)}</dd></div>`;const l=[];if(t.boost)l.push(n?{t:r?`챙긴 것 빼기`:`다음 출근에 챙기기`,d:`load`,c:r?`plain`:`gold`}:{t:`성장 특가 보러 가기`,d:`market`,c:`gold`});if(t.act)l.push({t:n?t.act[0]:`성장 특가 보러 가기`,d:n?`use`:`market`,c:`gold`});if(t.go)l.push({t:t.go[0],d:`go`,c:t.act?`plain`:`gold`});return i().sheet({title:t.name,cls:`sb22-tip`,html:`<div class="sb22-hero"><span class="sb22-art">${h[e]}</span><p><small>지금 가진 것</small><b data-sb-n="${e}" data-full="1">${o(n)}${a}</b></p></div><dl>${c(`쓰는 곳`,t.use)}${c(`얻는 곳`,t.from)}</dl>`,foot:`<div class="sb22-act">${l.map(t=>`<button type="button" class="one-btn mid ${t.c}" data-sb="${t.d}" data-k="${e}"><span>${t.t}</span></button>`).join(``)}</div>`})}let ii=false;function ai(){const e=i();if(ii||!e?.screen)return ii;const t=(t,n,r)=>{t.innerHTML=e.sheet({title:`소모품 가방`,cls:`sb22-bag`,html:ni()});const i=r.el;i.classList.add(`sb22-scr`)};e.screen(`bag22`,{kind:`up`,name:`소모품 가방`,mount:t,wake:(e,t)=>t.re()});e.screen(`ready22`,{kind:`up`,name:`출근 준비`,mount:(t,n,r)=>{r.el.classList.add(`sb22-scr`);t.innerHTML=e.sheet({title:`출근 준비`,cls:`sb22-bag trim22-ready`,html:ti()})},wake:(e,t)=>t.re()});e.screen(`bag22tip`,{kind:`pop`,name:`물건 설명`,mount:(e,t,n)=>{e.innerHTML=ri(t);n.el.classList.add(`sb22-scr`)}});return ii=true}function oi(){if(!E()||!ai())return null;const e=O();if(!e.seen.bag){e.seen.bag=1;k()}const t=i().go(`bag22`);X();return t}function si(e){if(e===`snack`)e=`note`;const t=D[e]?e:b(e);if(!t||!ai())return null;return i().go(`bag22tip`,t)}function ci(e,t){const n=b(e),r=O();if(!n)return{ok:false,why:`none`};const i=r.load.includes(n),a=t===undefined?!i:!!t;if(a===i)return{ok:true,on:i,load:[...r.load]};if(a){if(!r.own[n])return{ok:false,why:`empty`};if(r.load.length>=v)return{ok:false,why:`full`};r.load.push(n)}else r.load=r.load.filter(e=>e!==n);k();Z();return{ok:true,on:a,load:[...r.load]}}function li(e){const t=D[e]?e:b(e);if(!t)return{ok:false,why:`none`};if(g[t])return ci(t);if(t!==`snack`){const e=x(()=>D[t].go[1]());return{ok:true,went:t,r:!!e}}if(j(`snack`)<1)return{ok:false,why:`empty`};const n=E(),r=window.TEAMG,i=x(()=>{r.ensure(n);return r.isOpen(n,`tm_yard`,{now:c(),officePreview:!!window.OFFICE_PREVIEW})},false)&&n.tm&&Number.isFinite(+n.tm.note);if(!a().pay({snack:1},`bag22`))return{ok:false,why:`empty`};let o;if(i){n.tm.note=(+n.tm.note||0)+y;o={note:y};x(()=>SAVE.touch(`tm`));x(()=>BUS.emit(`team:change`,{reason:`snack22`}))}else{o={gold:F(x(()=>a().wage().gold,480)*.08)};a().give(o,`snack22`)}k();Z();return{ok:true,used:`snack`,gain:o}}let U=0;const ui=e=>{const t={};for(const n of e)for(const[e,r]of Object.entries(g[n]?.fx||{}))t[e]=+((t[e]||0)+r).toFixed(4);return t};function W(e){if(typeof BONUS===`undefined`)return;if(e?.length)BONUS.bag22=ui(e);else delete BONUS.bag22}function di(e,t){const n=ui(t),r=e.mods||={},i=e.z||={},a=(e,t,n)=>{if(n)e[t]=(+e[t]||0)+n};if(n.ep){e.next||={};a(e.next,`ep`,n.ep)}a(r,`atk`,n.atk);a(r,`mate`,n.mate);a(r,`crit`,n.crit);a(r,`healUp`,n.heal);a(i,`boss`,n.boss);if(n.hp){const t=x(()=>WEEK.me(e).max,0),i=t?e.hp/t:1;a(r,`maxHp`,n.hp);e.hp=Math.round(x(()=>WEEK.me(e).max,e.hp)*i)}e.bag22=[...t]}function ea(){const e=a(),t=typeof WEEK!==`undefined`?WEEK:window.WEEK;if(e?.begin&&!e.begin._sb22){const t=e.begin,n=function(e={}){const n=t.apply(this,arguments);U=n&&!n.trial&&!n.practice&&e?.from19!==`fri`?1:0;if(U)queueMicrotask(()=>{U=0});return n};n._sb22=1;e.begin=n}if(t?.start&&!t.start._sb22){const e=t.start,n=function(t){const n=U;U=0;const r=e.apply(this,arguments);if(n&&r&&!r.trial&&!r.practice)x(()=>na(r));return r};n._sb22=1;t.start=n}const n=window.FRIDAY19;if(n?.restore&&!n.restore._sb22){const e=n.restore,t=function(){const t=e.apply(this,arguments);if(t?.bag22?.length){const e=ui(t.bag22).boss;if(e)t.z={...t.z,boss:(+t.z?.boss||0)+e};ta(t.bag22,t.week)}return t};t._sb22=1;n.restore=t}}function ta(e,t){O().run={ids:[...e],week:t};W(e);k()}function na(e){const t=O(),n=[...t.load];t.seen.week=1;if(!n.length){if(t.run){t.run=null;W()}k();return}for(const e of n)t.own[e]=Math.max(0,t.own[e]-1);t.load=[];di(e,n);ta(n,e.week);setTimeout(()=>N(`${n.map(e=>g[e].short).join(`, `)} 챙겨서 출근!`,h[n[0]]),500)}function ra(){if(!x(()=>WEEKUI.s.bag22.includes(`boost_aa`),false))return;for(const e of m(`[data-am-item] span`))if(e.textContent===`의욕 30 → 50`)e.textContent=`의욕 65 → 85`}function ia(){const e=O();if(!e)return;if(e.run){e.run=null;k()}W()}function aa(){const e=O();if(!e||typeof BONUS===`undefined`)return;if(!e.run){if(BONUS.bag22)W();return}if(E().week?.run||p(`.full.pwk`)){if(!BONUS.bag22)W(e.run.ids)}else ia()}const oa=()=>{const e=O();return{own:{...e.own},load:[...e.load],active:[...ur()],bonus:{...typeof BONUS!==`undefined`&&BONUS.bag22||{}},max:v}};const sa=[`gear`,`week`,`market`,`buy`,`bag`,`team`,`closet`];function G(e){const t=E().g2?.n||{};if(!e.q0||e.q0.i!==e.q){e.q0={i:e.q,open:+t.open||0,merge:+t.merge||0,self:+E().self?.n||0,clear:f()};for(const t of sa)delete e.seen[t]}return e.q0}const K=()=>{x(()=>PDAY.openTab(2));const e=p(`#pday-go`);if(e)e.click();else x(()=>PDAY.start())};const q=[{t:`보급 상자 1번 열기`,gift:{key:2},done:e=>+E().g2?.n?.open>G(e).open,go:n},{t:`장비 탭에서 내 장비 보기`,gift:{gold:1500},done:e=>e.seen.gear,go:()=>x(()=>PDAY.openTab(4))},{t:`1주차 출근 도전하기`,gift:{book:15},done:e=>e.seen.week||f()>G(e).clear,go:K},{t:`성장 특가 마켓 구경하기`,gift:{boost_aa:1},done:e=>e.seen.market||e.seen.buy,go:ee},{t:`소모품 가방 열어 보기`,gift:{dia:30},done:e=>e.seen.bag,go:()=>oi()},{t:`장비 1번 합치기`,gift:{key:3},done:e=>+E().g2?.n?.merge>G(e).merge,go:()=>i().go(`merge`)},{t:`자기 계발 1칸 올리기`,gift:{gold:3e3},done:e=>+E().self?.n>G(e).self,go:()=>i().go(`promo`)},{t:`팀원 편성 확인하기`,gift:{book:3},done:e=>e.seen.team,go:se},{t:`스킨 옷장 구경하기`,gift:{skinKey:2},done:e=>e.seen.closet,go:()=>re(`closet`)},{t:`3주차 퇴근하기`,gift:{part:8},done:()=>f()>=3,go:K,at:3,moved:1},{t:`5주차 퇴근하기`,gift:{dia:100},done:()=>f()>=5,go:K,at:5,moved:1},{t:`10주차 퇴근하기`,gift:{key:5},done:()=>f()>=10,go:K,at:10,moved:1}];function J(){const e=O(),t=e.q,n=q[t],r=q.length;return n&&!n.moved?{step:t+1,total:r-3,text:n.t,gift:{...n.gift},done:!!x(()=>n.done(e),false),over:false}:{step:r,total:r,text:``,gift:{},done:false,over:true}}function ca(){const e=O(),t=J();if(t.over)return{ok:false,why:`over`};if(!t.done)return{ok:false,why:`yet`};e.q+=1;le(t.gift,`guide22`);Z();return{ok:true,step:t.step,gift:t.gift,next:J()}}const la=()=>{const e=O(),t=q[e.q];return t&&!t.moved?x(()=>t.go()):x(()=>MISSION22.open())};const ua=()=>x(()=>window.MISSION22.hint(),null);const da=()=>!!x(()=>window.MISSION22.quiet(),false);const eo=e=>e?`<button type="button" class="sb22-q sb22-ms" data-sb="mission" aria-label="미션, ${s(e.text)}${e.goal?`, ${e.n}/${e.goal}`:``}${e.claim?`, 받기`:``}"><i class="sb22-no">미션</i><b>${s(e.text)}${e.goal?` ${e.n}/${e.goal}`:``}</b>${e.claim?`<em>받기</em>`:`<u aria-hidden="true"></u>`}</button>`:``;const Y=e=>{if(!e?.isConnected)return false;const t=getComputedStyle(e),n=e.getBoundingClientRect();return t.display!==`none`&&t.visibility!==`hidden`&&+t.opacity>.02&&n.width>1&&n.height>1};let to=``;const no={"보급 상자 1번 열기":`보급 상자 1회 완료`,"장비 탭에서 내 장비 보기":`내 장비 보기 완료`,"1주차 출근 도전하기":`1주차 출근 완료`,"성장 특가 마켓 구경하기":`특가 마켓 구경 완료`,"소모품 가방 열어 보기":`소모품 확인 완료`,"장비 1번 합치기":`장비 합치기 완료`,"자기 계발 1칸 올리기":`자기 계발 1칸 완료`,"팀원 편성 확인하기":`팀원 편성 확인 완료`,"스킨 옷장 구경하기":`옷장 구경 완료`};const ro=e=>no[e]||String(e).replace(/(\d+주차 퇴근)하기$/,`$1 완료`);function X(){const e=p(`#pday-root > .pday-stage`),t=e&&O();if(!t)return;let n=p(`#sb22-bar`,e);if(!n){n=document.createElement(`div`);n.id=`sb22-bar`;e.append(n);to=``}const r=J(),i=Object.entries(r.gift)[0],a=r.over?ua():null,c=[r.step,r.done,r.over,t.load.join(),r.over?``:q[t.q].at?f():``,a?[a.text,a.n,a.claim,da()].join():``].join(`|`);if(c!==to){to=c;const e=q[t.q]?.at&&!r.done?` ${Math.min(f(),q[t.q].at)}/${q[t.q].at}`:``;n.className=r.over?a?.claim&&!da()?`over ok`:`over`:r.done?`ok`:``;n.innerHTML=`${r.over?eo(a):`<button type="button" class="sb22-q" data-sb="${r.done?`claim`:`quest`}" aria-label="가이드 ${r.step}단계, ${s(r.text)}, 보상 ${s(ue(r.gift))}${r.done?`, 받기`:``}"><i class="sb22-no">${r.step}</i><b>${s(r.done?ro(r.text):r.text)}${e}</b><span class="sb22-gift"><span class="sb22-art">${h[i[0]]}</span>${o(i[1])}</span>${r.done?`<em>받기</em>`:`<u aria-hidden="true"></u>`}</button>`}<button type="button" class="sb22-hb" data-sb="bag" aria-label="소모품 가방${t.load.length?`, ${t.load.length}개 챙김`:``}"><span class="sb22-art">${h.bag}</span><b>소모품</b>${t.load.length?`<i class="sb22-ld">${t.load.length}</i>`:``}</button>`}io(n,e)}function io(e,t){if(!Y(t))return;const n=t.getBoundingClientRect(),r=n.width/(t.offsetWidth||n.width)||1,i=e.getBoundingClientRect();if(!i.height)return;let a=10,o=10;for(const e of m(`#ta-tag,.ptut-q-main,.cr-tr`))if(Y(e)){const t=e.getBoundingClientRect();if(t.bottom<=i.top+1||t.top>=i.bottom-1)continue;if(t.left+t.width/2<n.left+n.width/2)a=Math.max(a,(t.right-n.left)/r+6);else o=Math.max(o,(n.right-t.left)/r+6)}const s=`${Math.ceil(a)}px`,c=`${Math.ceil(o)}px`;if(e.style.left!==s)e.style.left=s;if(e.style.right!==c)e.style.right=c}function Z(){X();or();if(!E())return;const e=x(()=>i().open,[])||[];if(e.includes(`bag22`)){const e=p(`[data-g2="bag22"]`);const t=e&&p(`.g2-wb`,e);if(t){const e=t.scrollTop;t.innerHTML=ni();t.scrollTop=e}}if(e.includes(`ready22`))x(()=>i().re(`ready22`));if(e.includes(`bag22tip`))x(()=>i().re(`bag22tip`))}function ao(){for(const e of m(`[data-sb-n]`)){const t=e.dataset.sbN,n=j(t),r=e.dataset.full?`${o(n)}${t===`gold`||t===`dia`?``:`개`}`:g[t]?`${n}`:H(n);if(e.textContent!==r)e.textContent=r}}const Q=(e,t,n)=>x(()=>(i().short(e,t,n),1))||N(t);const oo=(e,t)=>t.why===`sold`?Q(e,`오늘 몫은 다 샀어요. 내일 새로 와요`):t.why===`poor`?Q(e,`${window.TXT23?TXT23.iga(D[t.coin].name):D[t.coin].name+`가`} ${o(t.need)} 모자라요`):0;function so(e){const{sb:t,k:n,saleDay:r,quote:i}=e.dataset;const o=Number(r)!==l();if(!o&&e.getAttribute(`aria-disabled`)===`true`){oo(e,{why:`sold`});return false}if(!o){const e=t===`shelf`?x(()=>a().shelf(),null):(t===`buy`?I():L()).find(e=>e.id===n);if(e&&i===(t===`shelf`?`${e.gold}-${e.key}`:`${e.price}-${e.n||0}`))return true}or();N(o?`날짜가 바뀌었어요. 오늘 특가를 확인해 주세요`:`상품이 바뀌었어요. 가격과 수량을 확인해 주세요`);return false}const co={ready22:()=>i().go(`ready22`),bag:()=>oi(),tip:e=>si(e),quest:()=>la(),market:()=>ee(),mission:()=>x(()=>MISSION22.open()),claim:()=>{const e=ca();if(e.ok){u(`coin`);const t=Object.keys(e.gift)[0];N(`${ue(e.gift)} 받았어요`,h[t]);const n=p(`#sb22-bar .sb22-q`);n?.classList.add(`in`)}},buy:(e,t)=>{const n=tt(e);if(!n.ok)return oo(t,n);u(`coin`);N(`${M(n.item)} ${n.n}개 ${n.paid?`샀어요`:`받았어요`}`,h[n.item])},pack:(e,t)=>{const n=st(e);if(!n.ok)return oo(t,n);u(`coin`);const r=Object.keys(n.give);N(r.length>1?`전투 소모품 4종을 하나씩 샀어요`:`${M(r[0])} ${n.give[r[0]]}개 샀어요`,h[r[0]])},skin:(e,t)=>{er(t.dataset.sk)},odd:(e,t)=>{const n=t.closest(`.sb22-odd`);V=V?0:1;n.classList.toggle(`on`,!!V);t.setAttribute(`aria-expanded`,!!V);p(`u`,t).textContent=V?`접기`:`보기`;if(V)n.scrollIntoView({block:`start`,behavior:x(()=>i().calm(),false)?`auto`:`smooth`})},shelf:(e,t)=>{const n=p(`.sb22-funbox [data-it="shelf"], .rt-picks [data-it="shelf"]`);if(!x(()=>a().shelf().ok,false))return oo(t,{why:`sold`});n?.click()},fun:(e,t)=>{const n=O(),r=t.closest(`.sb22-fun`);n.fun=n.fun?0:1;r.classList.toggle(`on`,!!n.fun);t.setAttribute(`aria-expanded`,!!n.fun);p(`u`,t).textContent=n.fun?`접기`:`보기`;k();if(n.fun)r.scrollIntoView({block:`start`,behavior:`smooth`})},load:(e,t)=>{const n=ci(e);if(!n.ok)return Q(t,n.why===`full`?`한 번에 두 가지까지 챙겨요`:`가진 것이 없어요`);d(`tap`)},use:(e,t)=>{const n=li(e);if(!n.ok)return Q(t,`간식이 없어요`);u(`coin`);N(n.gain?.note?`팀원 교육용 업무 노트 +${n.gain.note}`:`골드 +${o(n.gain.gold)}`,n.gain?.note?h.snack:h.gold)},go:e=>D[e]?.go?.[1]()};document.addEventListener(`click`,e=>{const t=e.target.closest?.(`[data-sb]`);if(!t||t.closest(`.psb-ov`))return;e.preventDefault();e.stopPropagation();const n=x(()=>i().open.length&&t.closest(`.sb22-scr`)&&i().top(),null);if(e.isTrusted&&n?.at&&performance.now()-n.at<320)return;if(t.classList.contains(`sb22-buy`)&&!so(t))return;d(`tap`);x(()=>(co[t.dataset.sb]?.(t.dataset.k,t),1))},true);const lo={gear:()=>p(`[data-g2="gear"]`),team:()=>p(`body > .full.ptm, body > .full .ptm`),closet:()=>p(`body > .full.skn, body > .full .skn, body > .full.wd, body > .full .skn-stage`)};let uo=0;function es(){const e=O();if(!e)return;let t=0;for(const n in lo)if(!e.seen[n]&&lo[n]()){e.seen[n]=1;t=1}if(!e.seen.closet&&uo){e.seen.closet=1;t=1}if(t){k();X()}cr()}function ts(){const e=window.ROOFTOP;if(e?.market&&!e.market._sb22){const t=e.market,n=function(e,n){const r=t.apply(this,arguments);x(()=>ir(e,n));return r};n._sb22=1;n._st15=t._st15;e.market=n}if(typeof window.openWard===`function`&&!window.openWard._sb22){const e=window.openWard,t=function(){uo=1;const t=e.apply(this,arguments);setTimeout(es,0);return t};t._sb22=1;window.openWard=t}}let $=null;function ns(){if($){if(E()?.shop3?.bag22!==$)$=null;else{if(!Y(p(`#pday-root`))||!document.body.classList.contains(`hm22-home`)||p(`body > .full, dialog[open], .sb22-toast, .p22-banner, .tl22-open-note, .r1-toast.hm-seat, .rl22-toast, .tk-banner`)||E()?.speed?.speed22Notice&&!E()?.shop3?.pass22?.speed22Done)return;$=null;N(`첫 출근 선물 · 진한 아아와 칼퇴 부적`,h.bag);p(`.sb22-toast`)?.classList.add(`sky22-gift`);return}}const e=O();if(!e||e.gift||!x(()=>a().live,false)||!Y(p(`#pday-root`)))return;e.gift=1;e.own.boost_aa+=1;e.own.boost_charm+=1;k();Z();$=e}function rs(){if(!E())return;ea();ts();ai();ns();if(Y(p(`#pday-root`))&&!window.GROW22?.busy?.())TRIM22.convert(E(),y,N,h.note);aa();es();X();ao();sr();ar();ra();const e=p(`.s4`);if(e&&!p(`.sb22-hbag`,e))ir(e);const t=p(`.sb22-mk`);if(t&&+t.dataset.day!==l())or()}window.SHOPBAG22={openBag:oi,openTooltip:si,useItem:li,buyOffer:tt,equipBoost:ci,getBoosts:oa,questState:J,claimQuest:ca,offers:I,packs:L,buyPack:st,goQuest:la,BOOST:g,get state(){return O()}};const is=typeof BUS!==`undefined`?BUS:window.BUS;is?.on?.(`weekEnd`,()=>x(ia));is?.on?.(`eco:change`,()=>x(ao));new MutationObserver(()=>x(es)).observe(document.body,{childList:true});te();rs();setInterval(()=>x(rs),400)})();
};
