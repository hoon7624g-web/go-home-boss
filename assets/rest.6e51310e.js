window.__D23.rest[93]=()=>{
;(()=>{"use strict";if(window.PMAIN)return;const c=(e,t=document)=>t.querySelector(e);const ue=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const G=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const nt=[`월`,`화`,`수`,`목`,`금`];const i=`#342520`;const a=[{k:`todo`,r:1},{k:`week`,r:1},{k:`speed`,r:1},{k:`skill`,r:2},{k:`mate`,r:2},{k:`meet`,r:3},{k:`gather`,r:3}];const o={plane:`k-plane`,coffee:`k-coffee`,spill:`k-coffee`,desk:`k-fist`,slam:`k-fist`,bell:`k-bell`,chime:`k-bell`,box:`k-boxes`,boxes:`k-boxes`,cat:`k-cat`,chair:`k-chair`,lamp:`k-lamp`,memo:`k-memo`,postit:`k-memo`,nap:`k-nap`,pen:`k-pen`,staple:`k-staple`,stapler:`k-staple`};const s=[[`prime/art/p/paybag.webp`],[`prime/art/p/stamp-obj.webp`],[`prime/art/p/face-m2.webp`,`prime/art/p/face-m3.webp`],[`prime/art/p/k-bell.webp`],[`prime/art/i-card.svg`],[`prime/art/p/boss-tb.webp`],[`prime/art/p/k-chair.webp`],[`prime/art/p/k-chair.webp`]];const e=(e,t=22,n=24)=>`<svg viewBox="0 0 ${n} ${n}" width="${t}" height="${t}" fill="none" stroke="${i}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;const l={annex:`<svg viewBox="0 0 48 48" width="46" height="46" fill="none" stroke="#342520" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 44V17L24 6l17 11v27Z" fill="#ffd94d"/><path d="M24 6l17 11v27H28V20Z" fill="#ff9d2b" stroke="none"/><path d="M7 44V17L24 6l17 11v27Z"/><path d="M19 44V33h10v11" fill="#62463c"/><path d="M13 21h6v6h-6ZM29 21h6v6h-6Z" fill="#bfe5f3"/><path d="M24 6V2l7 2-7 2" fill="#f2574c"/></svg>`,sp:`<svg viewBox="0 0 52 48" width="54" height="50" fill="#ff9f33" stroke="#342520" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M5 8l20 16L5 40Z"/><path d="M25 8l22 16-22 16Z"/></svg>`,chat:`<svg viewBox="0 0 52 48" width="54" height="50" fill="none" stroke="#342520" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M20 16h28v20h-5v7l-8-7H20Z" fill="#74e0c8"/><path d="M4 5h32v21H19l-8 7v-7H4Z" fill="#fff"/><path d="M13 15.500h.01M20 15.500h.01M27 15.500h.01" stroke-width="5"/></svg>`,talk:e(`<path d="M4 6h13v9H9l-3 3v-3H4Z" fill="#74e0c8"/><path d="M11 15v3h4l3 3v-3h2V9h-3" fill="#fff"/>`),sndOn:e(`<path d="M4 9.5v5h4l4.5 4V5.5L8 9.5Z" fill="#2cc0a2"/><path d="M16 9a4 4 0 0 1 0 6M18.8 6.5a7.5 7.5 0 0 1 0 11"/>`,18),sndOff:e(`<path d="M4 9.5v5h4l4.5 4V5.5L8 9.5Z" fill="#cbbfb7"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="#f2574c"/>`,18),login:e(`<circle cx="12" cy="8.5" r="3.8" fill="#ffd94d"/><path d="M5 19.5c.8-4 3.4-6 7-6s6.2 2 7 6Z" fill="#74e0c8"/>`,18),hit:e(`<path d="M13 2L5 13h6l-1 9 9-12h-6Z" fill="#ff9d2b"/>`,18),bell:e(`<path d="M6 16a6 6 0 0 1 12 0Z" fill="#ffd94d"/><path d="M4 16h16v3H4Z" fill="#cbbfb7"/><circle cx="12" cy="7" r="2" fill="#f2574c"/>`,22),table:e(`<ellipse cx="12" cy="10" rx="8.5" ry="4" fill="#ff9d2b"/><path d="M4 10v3c0 2.5 3.8 4.2 8 4.2s8-1.7 8-4.2v-3" fill="#d96d10"/><path d="M10 17v4M14 17v4"/>`,22),finger:`<svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true"><path d="M18 4L6 16h7v14h10V16h7Z" transform="rotate(180 18 18)" fill="#ffd94d" stroke="#342520" stroke-width="3" stroke-linejoin="round"/></svg>`};let u=null;let d=2,f=null,p=null,m=null;let h=``,g=``,_=``,v=``,y=``,b=``,x=``,C=``,w=``;let T=false,E=false,D=false,ee=false;let O=null,te=null,k=null,A=0,j=false;let M=null;const N=[];const P=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const F=e=>Math.round(e||0).toLocaleString(`ko-KR`);const I=(e,t)=>`prime/art/p/${ue[e]}-${G[Math.max(0,Math.min(11,t))]}.webp`;const L=()=>{const e=document.querySelectorAll(`.full`);for(let t=0;t<e.length;t++){const n=e[t].getBoundingClientRect();if(n.width>1&&n.height>1)return true}return false};const R=e=>!window.OPEN?.is||window.OPEN.is(e)!==false;function z(){if(!window.S)return{seen:{},bootR:0,lastR:0};const e=S.r||0;if(!S.hmIntro||typeof S.hmIntro!==`object`){const t={};if(e>0){for(const n of a)if(n.r<=e)t[n.k]=1}S.hmIntro={seen:t,bootR:e,lastR:e}}if(!S.hmIntro.seen||typeof S.hmIntro.seen!==`object`)S.hmIntro.seen={};const t=typeof S.hmIntro.lastR===`number`?S.hmIntro.lastR:S.hmIntro.bootR||0;if(e-t>=2){for(const t of a)if(t.r<e)S.hmIntro.seen[t.k]=1}else if(e<t){S.hmIntro.seen={}}S.hmIntro.lastR=e;return S.hmIntro}function V(e){const t=z();if(!t.seen[e]){t.seen[e]=1;_=``;g=``;b=``;$()}}function H(e){if(!window.S)return true;const t=a.find(t=>t.k===e);if(!t)return true;if((S.r||0)<t.r)return false;const n=z();if(n.seen[e])return true;for(const t of a){if(t.k===e)return true;if((S.r||0)<t.r)continue;if(n.seen[t.k])continue;if(ne(t.k))return false}return true}function ne(e){if(!window.S)return false;if(e===`todo`)return S.r>=1;if(e===`week`)return S.r>=1&&R(`weekly_run`);if(e===`speed`)return S.r>=1&&R(`speed_pass`)&&!(Y()&&(S.speed?.n||1)<2&&!window.PASS?.covers?.(S.speed?.n||1));if(e===`skill`)return S.r>=2&&R(`skills_copier`)&&(window.SKILL?SKILL.seats().n>0:false);if(e===`mate`)return S.r>=2&&R(`team_and_office`)&&!!window.TEAMS;if(e===`meet`)return S.r>=3&&R(`team_and_office`);if(e===`gather`)return S.r===3||S.r>=4&&R(`director_rally`);return true}function re(){if(typeof machPic===`function`){const e=machPic();if(e&&e.includes(`machine-`))return e}const e=WORK.step()||1;const t=typeof LOOKS!==`undefined`?LOOKS:[1,5,7,10,14,18,22,26];let n=0;for(let r=0;r<t.length;r++)if(t[r]<=e)n=r;return`cut/item/machine-${n<4?`a`:`b`}/${n%4+1}.webp`}function ie(e){if(typeof window.GEARVIEW?.slot===`function`){const t=window.GEARVIEW.slot(e);if(!t||t.empty||t.open===false||t.grade<0)return null;const n=typeof t.grade===`number`?Math.max(0,Math.min(11,t.grade|0)):Math.max(0,G.indexOf(String(t.grade||`F`).toUpperCase()));const r=S.gear?.[e];return{grade:n,star:t.star||0,plus:t.plus||0,lv:t.lv!=null?t.lv:r?.l??null,img:t.img||I(e,n),up:!!t.up}}const t=S.gear?.[e];if(!t)return null;const n=Math.max(0,Math.min(11,t.t|0));return{grade:n,star:t.q||0,plus:typeof enhOn===`function`?enhOn(e):0,lv:t.l??null,img:I(e,n),up:false}}function ae(){const e=window.GEARVIEW;let t=0,n=12;for(let e=0;e<12;e++)if(ie(e))t++;if(e?.openCount){n=Math.max(1,e.openCount());t=Math.min(t,n)}return{filled:t,open:n}}const oe=e=>{const t=window.GEARVIEW?.slot?.(e);return t&&t.open===false?window.TRUTH?TRUTH.slotUnlock(e,`short`):`${t.opensAt||`승진`}${t.opensAt?` 때`:` 뒤`} 열려요`:``};function U(){if(window.PLAIN?.computePromo)return PLAIN.computePromo();const e=S.r||0;const t=e>=7;const n=t?(S.term||0)<9?`회장 ${(S.term||0)+2}기`:``:window.CAREER?.ranks?.[e+1]?.name||(typeof RK!==`undefined`?RK[e+1]?.[0]:``)||[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`][e+1]||``;const r=window.CAR?.conds?.();let i;if(window.GROW2?.live&&Array.isArray(r))i=r.map(e=>({...e,pct:e.ok?1:Math.max(0,Math.min(.99,e.have/Math.max(1,e.need)))}));else if(Array.isArray(r)&&r.length>=3){const e={lv:`레벨`,place:`보스`,xp:`실적`};i=r.slice(0,3).map(t=>({k:t.k,label:e[t.k]||t.k,have:Number(t.have)||0,need:Math.max(1,Number(t.need)||1),ok:!!t.ok,pct:t.ok?1:Math.max(0,Math.min(.99,(Number(t.have)||0)/Math.max(1,Number(t.need)||1)))}))}else{const e=Math.max(1,typeof need===`function`?need():100);const t=Math.floor(S.xp||0);i=[{k:`lv`,label:`레벨`,have:S.lv||1,need:S.lv||1,ok:true,pct:1},{k:`place`,label:`보스`,have:S.stage||1,need:S.stage||1,ok:true,pct:1},{k:`xp`,label:`실적`,have:t,need:e,ok:t>=e,pct:t>=e?1:Math.max(0,Math.min(.99,t/e))}]}const a=!!S.career?.trial;const o=i.every(e=>e.ok);const s=!t&&o&&(!window.CAR||CAR.ready())&&!a;const c=t&&!!n&&o&&!a;const l=!!O;let u=``;if(window.GROW2?.live&&!a){u=GROW2.homeLine()}else if(t&&!n){u=`최고 직급 달성`}else if(s){u=`${n} 승진 가능!`}else if(c){u=`${n} 연임 가능!`}else if(a){u=`체험 뒤 승진 가능`}else{const t=i.filter(e=>!e.ok);const r=e=>t.find(t=>t.k===e);let a=t[0];if(t.length>1){const n=i.find(e=>e.k===`xp`);if(n?.ok)a=r(`place`)||r(`lv`)||t[0];else if(e>=1&&r(`place`)&&(n?.pct||0)>=.6)a=r(`place`);else{a=t.slice().sort((e,t)=>e.pct-t.pct||(e.k===`place`?-1:t.k===`place`?1:0))[0]}}if(!a){u=`${n} 승진 준비`}else if(a.k===`place`){u=l?`${a.need}주차 보스 이기면 ${n}`:`${a.need}주차 보스를 이기면 ${n}`}else if(a.k===`lv`){u=l?`${a.need}레벨 되면 ${n}`:`${a.need}레벨이 되면 ${n}`}else{const e=Math.max(1,Math.ceil(a.need-a.have));u=l?`실적 ${nf(e)} → ${n}`:`실적 ${nf(e)} 모으면 ${n}`}}return{top:t,rdy:s,termRdy:c,nextRank:n,conds:i,say:u}}function se(){const e=S.shop?.todo;if(!e||!Array.isArray(e.l))return null;const t=window.SHOPT?.todoReady?SHOPT.todoReady():0;if(t<=0)return null;if(!e.all){const e=20;return{img:`prime/art/i-gem.svg`,txt:String(e),label:`다이아 ${e}개`}}const n=e.l.filter(e=>e.n>=e.x.n&&!e.got).length;if(n>0)return{img:`prime/art/i-ticket.svg`,txt:String(n),label:WORD2(`5분 단축권 ${n}장`)};return null}function ce(e){const t=window.OPEN?.why?.(e);if(!t||t.open)return``;if(!t.dayOk&&t.serverDay>1)return`${t.serverDay}일째`;const n=String(t.needText||``);const r=n.match(/(사원|대리|팀장|본부장|사장|부회장|회장)/);if(r)return r[1];const i=n.match(/기계\s*(?:Lv\.?|)(\d+)/);if(i)return`기계 ${i[1]}단`;return`잠김`}function le(){if(!u)return;const e=(window.__D23H?.()??document.body.offsetHeight)||844;const t=e<=725;const n=e>=890;if(t!==O||n!==te){O=t;te=n;document.body.classList.toggle(`hm-sm`,t);document.body.classList.toggle(`hm-lg`,n);u.classList.toggle(`hm-sm`,t);u.classList.toggle(`hm-lg`,n);M=null;h=``;y=``;un(-1);an()}rt()}let W=-44;const t=()=>W;function n(e,t){const n=document.body.classList,r=n.contains(`hm-boss-on`);let i=O?60:104;if(t<122)i=Math.max(i,O?124:146);if(t+(e?150:60)>285)i=Math.max(i,O?104:0);if(r)i=Math.max(i,O?154:194);return Math.max(e?150:128,i-62-W)}let de=``,et=0,tt=false;function r(e,t,n,r,i=true){if(tt)return true;if(!i)return false;if(document.body.classList.contains(`hm-ban`))return true;const a=performance.now();if(a-et>400)de=``;et=a;if(de===e)return true;const o=window.HIT?.view?.();if(o?.nums?.some(e=>o.t-e.t<e.life&&Math.abs(e.x-t)<r/2+26&&Math.abs(e.y-10-n)<26)){de=e;return true}return false}function rt(){const e=c(`.m-sc`,u);if(!e)return;const t=e.offsetHeight;if(t<120)return;const n=O?138:164;const r=Math.max(-168,Math.min(-6,Math.round(t-n-374)));const i=O?116:160;const a=document.documentElement.style;if(r!==W||!a.getPropertyValue(`--cvt`)){W=r;M=null;a.setProperty(`--cvt`,r+`px`)}const o=Math.max(0,i+30-184-r)+`px`;if(a.getPropertyValue(`--crop`)!==o)a.setProperty(`--crop`,o);const s=Math.max(O?260:340,Math.round(t-(O?79:89)));if(a.getPropertyValue(`--say-y`)!==s+`px`)a.setProperty(`--say-y`,s+`px`);const l=c(`#hm-mach`,u);if(l){const e=document.body.getBoundingClientRect(),t=e.width/document.body.offsetWidth||1,n=l.getBoundingClientRect();a.setProperty(`--mach-t`,Math.round((n.top-e.top)/t)+`px`);a.setProperty(`--mach-b`,Math.round((n.bottom-e.top)/t)+`px`)}}const it=[`.toast:not(.sp-say)`,`.so-tt`,`#at-note.show.stop`,`.tk-banner`,`#it-strip`,`.sv-msb`,`.mb-rare`,`.toast.sp-say`,`#at-note.show`,`.cx-no.big`,`.cx-no`];function at(e){if(!e||e.dataset.hmNorm)return;if(e.classList.contains(`cx-no`)){const t=e.querySelector(`span`)||e;const n=t.textContent.trim();let r=n;const i=n.match(/^새 칸\s*(\d+)\s*개$/);if(i)r=`도감 +${i[1]}`;else if(/^새 칸!\s*/.test(n))r=n.replace(/^새 칸!\s*/,`도감 +1 · `);else if(/^새 손님!\s*/.test(n))r=n.replace(/^새 손님!\s*/,`도감 +1 · `);if(r!==n)t.textContent=r;e.dataset.hmNorm=`1`}}function ot(){if(L()||!N.length)return;const e=N.shift();if(!e)return;if(window.KIT?.toast)KIT.toast(e.text,e.kind);else if(typeof toast===`function`)toast(e.text)}const K=(e,t,n)=>{if(e.classList.contains(t)!==n)e.classList.toggle(t,n)};function st(){if(!u)return;X();const e=L(),t=[];tt=!!c(`body > .it-card, body > #lost`);for(const e of it){for(const n of document.querySelectorAll(`body > `+e)){if(n.dataset?.overModal===`1`)continue;at(n);if(!t.includes(n))t.push(n)}}if(e){for(const e of t){if(e.classList.contains(`tk-banner`)){e.dispatchEvent(new Event(`home:defer`));continue}if(!e.dataset.hmDefer&&!e.classList.contains(`r1-toast`)&&e.id!==`at-note`){const t=e.textContent.replace(/\s+/g,` `).trim();if(t&&N.length<3&&N[N.length-1]?.text!==t){const n=e.classList.contains(`mb-rare`)?`orange`:`mint`;N.push({text:t,kind:n})}e.dataset.hmDefer=`1`}K(e,`hm-seat`,false);K(e,`hm-mute`,true)}}else{t.forEach((e,t)=>{K(e,`hm-seat`,t===0);K(e,`hm-mute`,t>0);if(!t)K(e,`hm-long`,e.textContent.trim().length>22);if(e.id===`at-note`&&!e._hmOb){e._hmOb=1;new MutationObserver(st).observe(e,{attributes:true,attributeFilter:[`class`]})}});if(ee&&N.length&&!t.length){setTimeout(ot,140)}}ee=e;const n=!e&&t.length>0;if(document.body.classList.contains(`hm-say`)!==n)document.body.classList.toggle(`hm-say`,n);lt();X()}function ct(e){const t=String(e).split(` · `)[0].replace(/<[^>]+>/g,` `).trim();const n=t.match(/^(.+?)\s([\d.,]+\S*)\s*받음$/);return n?`${n[1].split(`, `).pop()} +${n[2]}`:t.replace(`보관함에 `,`보관함 `)}let q=null;function lt(){const e=c(`.k-pg:not(.it-ov)`);let t=null;if(e){const n=document.body.getBoundingClientRect();for(const r of e.querySelectorAll(`.l-pill,[class*=pill],[class*=coin]`)){const e=r.getBoundingClientRect();if(e.width>30&&e.height>14&&e.top-n.top<74&&e.left-n.left>n.width*.45){t=r;break}}}if(t!==q){q=t;M=null}if(document.body.classList.contains(`hm-pgcoin`)!==!!t)document.body.classList.toggle(`hm-pgcoin`,!!t)}function ut(){if(u)return;document.body.classList.add(`hm-on`);u=document.createElement(`div`);u.id=`hm-root`;u.className=`pr m`;u.innerHTML=WORD2(`
      <div class="m-sc">
        <button type="button" class="m-id" id="hm-id" aria-label="내 사원증, 캐릭터 열기">
          <span class="ph"><img id="hm-bust" src="prime/art/p/bust-c.webp" alt=""></span>
          <span class="l-tape" id="hm-rk">수습</span>
        </button>
        <b class="m-pow" id="hm-pow"><img src="prime/art/i-power.svg" alt="전투력"><span class="hm-pow-v" id="hm-pow-v">0</span></b>
        <button type="button" class="hm-up-box" id="hm-up-host" aria-label="승진 조건 보기"></button>
        <div class="m-coin" id="hm-coin">
          <span class="l-pill" id="hm-gold"><img src="prime/art/i-coin.svg" alt="골드"><b>0</b></span>
          <span class="l-pill" id="hm-gem"><img src="prime/art/i-gem.svg" alt="다이아"><b>0</b></span>
        </div>
        <div class="m-side" id="hm-side">
          <button type="button" data-hm="todo" id="hm-todo-btn" aria-label="오늘 할 일" hidden>
            <span class="m-gift" id="hm-todo-gift" hidden><img src="prime/art/i-gem.svg" alt=""><b>20</b></span>
            <img src="prime/art/i-todo.svg" alt="">
            <span class="l-tape white">할 일</span>
            <em class="l-dot" data-dot="todo" hidden>1</em>
          </button>
          <button type="button" class="k-mini" data-hm="stamp" id="hm-kmini" aria-label="출근 도장판" hidden>
            <img src="prime/art/i-card.svg" alt="">
            <span class="l-tape white" id="hm-kmini-t">1/14</span>
            <em class="l-dot new" data-dot="stamp" hidden></em>
          </button>
          <button type="button" data-hm="menu" aria-label="사무실 메뉴" data-open-next>
            <img src="prime/art/p/k-chair.webp" alt="">
            <span class="l-tape white">사무실</span>
            <em class="l-dot new" data-dot="menu" hidden></em>
          </button>
        </div>
        <div class="m-way" id="hm-way"></div>
        <div class="hm-act-float" id="hm-act-float" hidden></div>
        <div class="m-go" id="hm-go">
          <div class="hm-go-l" id="hm-go-l">
            <button type="button" class="l-btn mid white m-boss" id="hm-boss" aria-label="보스 다시 도전" hidden>
              ${window.FAST23?.lazy?FAST23.lazy(`<img `):`<img `}id="hm-boss-img" src="prime/art/p/boss-sv.webp" alt="">
              <span><b>다시 도전</b><em class="hm-boss-say" id="hm-boss-txt">조금 부족해요</em><span class="l-bar thin yellow" id="hm-boss-bar" style="--v:.5"></span></span>
            </button>
          </div>
          <button type="button" class="l-btn big hm-promo-big" id="hm-promo-big" aria-label="승진 시험 보기" hidden>
            <img class="who" id="hm-promo-img" src="prime/art/p/paybag.webp" alt="">
            <span><b id="hm-promo-t">사원 승진!</b><small id="hm-promo-sub">조건 모두 달성</small></span>
          </button>
          <button type="button" class="l-btn big m-week" id="hm-week" aria-label="이번 주 출근" hidden>
            <img class="who" id="hm-week-img" src="prime/art/boss-table.svg" alt="">
            <span><b id="hm-week-t" style="font-weight:400">이번 주 출근</b><span class="l-week" id="hm-week-days">${nt.map((e,t)=>`<i class="${t===4?`boss`:``}">${e}</i>`).join(``)}</span></span>
          </button>
        </div>
      </div>

      <div class="m-my">
        <button type="button" class="k-band" id="hm-kband" aria-label="입사 축하 캡슐 3,000개" hidden></button>
        <div class="m-strip" id="hm-strip" hidden>
          <button type="button" class="hm-skills" id="hm-skills" aria-label="기술 열기" hidden></button>
          <button type="button" class="l-mate" id="hm-mate" aria-label="팀 열기" hidden></button>
          <button type="button" class="l-btn sm sp" id="hm-sp" aria-label="싸움 배속">
            <img id="hm-sp-img" src="prime/art/i-ff1.svg" alt=""><span id="hm-sp-t">1배</span>
          </button>
        </div>

        <div class="m-desk" id="hm-desk">
          <div class="l-drawer" id="hm-g1"></div>
          <div class="m-mach" id="hm-mach">
            <span class="l-tape white m-lv" id="hm-lv-txt">기계 1단계</span>
            <button type="button" class="l-btn sm yellow m-lv" id="hm-lv-btn" aria-label="기계 등급업" hidden>
              <img src="prime/art/i-up.svg" alt=""><b id="hm-lv-b" style="font-weight:400">기계 1단계</b>
              <em class="l-dot new" data-dot="mach" hidden></em>
            </button>
            <img class="who" id="hm-mc-img" src="cut/item/machine-a/1.webp" alt="뽑기 기계">
          </div>
          <div class="l-drawer" id="hm-g2"></div>
        </div>

        <div class="m-pull" id="hm-pull">
          <span class="l-pill hm-cap" id="hm-cap"><img src="prime/art/i-cap1.svg" alt="캡슐"><b>0</b></span>
          <button type="button" class="l-btn txt odds" id="hm-odds">확률 보기</button>
          <button type="button" class="l-btn big mint" id="hm-pull-btn">뽑기</button>
          <img class="cup" id="hm-cup" src="prime/art/cup.svg" alt="">
          <button type="button" class="l-btn sm auto" id="hm-auto" aria-label="자동 뽑기 켜기·끄기 (길게 눌러 설정)" hidden>
            <img src="prime/art/i-auto.svg" alt=""><b>자동</b>
          </button>
          <span class="hm-auto-lk" id="hm-auto-lk" hidden><img src="prime/art/i-lock.svg" alt=""><b>자동</b><small>기계 2단계</small></span>
          <div class="hm-finger" id="hm-finger" aria-hidden="true" hidden>${l.finger}</div>
        </div>
      </div>

      <nav class="l-nav" id="hm-nav" aria-label="아래 메뉴">
        <button type="button" data-t="0"><img src="prime/art/i-t-shop.svg" alt=""><span>상점</span><em class="l-dot new" data-dot="tab0" hidden></em></button>
        <button type="button" data-t="1"><img src="prime/art/i-t-work.svg" alt=""><span>작업실</span></button>
        <button type="button" data-t="2" class="on"><img src="prime/art/i-t-cap.svg" alt=""><span>뽑기</span></button>
        <button type="button" data-t="3"><img src="prime/art/i-t-book.svg" alt=""><span>도감</span><em class="l-dot new" data-dot="tab3" hidden></em></button>
        <button type="button" data-t="4"><img src="prime/art/i-t-me.svg" alt=""><span>캐릭터</span><em class="l-dot new" data-dot="tab4" hidden></em></button>
      </nav>
    `);document.body.append(u);dt();le();new MutationObserver(st).observe(document.body,{childList:true});const e=window.MOB2;if(e?.drawBg&&!e._hmTall&&typeof CVX===`number`){const t=e.drawBg;try{e.drawBg=(e,n)=>{e.save();e.translate(0,-62);e.scale(1,1+CVX/446);e.translate(0,62);t(e,n);e.restore()};e._hmTall=1}catch{}}}function J(){if(L())return;SND.fx(`tap`);if(window.openCareer)openCareer(1);else if(window.openRank)openRank(0);else if(window.openPerk)openPerk()}function dt(){c(`#hm-id`,u).onclick=()=>{if(!L()){SND.fx(`tap`);openChar()}};c(`#hm-up-host`,u).onclick=()=>J();c(`#hm-promo-big`,u).onclick=()=>{if(L())return;SND.fx(`tap`);const e=U();if(e.termRdy&&window.CAR?.term)CAR.term();else if(e.rdy&&typeof promote===`function`)promote();else J()};c(`#hm-side`,u).addEventListener(`click`,e=>{const t=e.target.closest(`[data-hm]`);if(!t||L())return;const n=t.dataset.hm;if(n===`todo`){V(`todo`);SND.fx(`tap`);c(`#sh-side [data-w=todo]`)?.click()}else if(n===`stamp`){SND.fx(`tap`);tn()}else if(n===`menu`){SND.fx(`tap`);rr()}});c(`#hm-kband`,u).onclick=()=>{if(L())return;if(R(`free_3000`))return tn();SND.fx(`tap`);toast(`장비 ${ae().open}칸을 채우면 첫 도장을 찍어요`)};c(`#hm-boss`,u).onclick=()=>{if(!L()){SND.fx(`tap`);challenge()}};c(`#hm-week`,u).onclick=()=>{if(!L()){V(`week`);openWeek()}};c(`#hm-skills`,u).onclick=()=>{if(!L()){V(`skill`);SND.fx(`tap`);window.openSkill?openSkill(0):toast(`사원이 되면 기술이 열려요`)}};c(`#hm-mate`,u).onclick=()=>{if(!L()){V(`mate`);SND.fx(`tap`);window.openTeam?openTeam(0):toast(`대리가 되면 팀원이 열려요`)}};c(`#hm-sp`,u).onclick=()=>{if(!L()){V(`speed`);window.SPEED?.open?.()}};c(`#hm-desk`,u).addEventListener(`click`,e=>{const t=e.target.closest(`button[data-i]`);if(!t||L())return;SND.fx(`tap`);openGear(+t.dataset.i)});c(`#hm-lv-btn`,u).onclick=()=>{if(!L()){SND.fx(`tap`);openMachine(0)}};c(`#hm-mc-img`,u).onclick=()=>{if(!L())en()};c(`#hm-odds`,u).onclick=()=>{if(!L()){SND.fx(`tap`);window.ODDS?ODDS.open():openMachine(1)}};c(`#hm-pull-btn`,u).onclick=()=>{if(!L())en()};const e=c(`#hm-auto`,u);e.addEventListener(`pointerdown`,()=>{clearTimeout(A);j=false;A=setTimeout(()=>{j=true;navigator.vibrate?.(12);if(!L())window.AUTO?.openSettings?.()},460)});const t=()=>clearTimeout(A);e.addEventListener(`pointerup`,t);e.addEventListener(`pointercancel`,t);e.addEventListener(`pointerleave`,t);e.addEventListener(`click`,e=>{e.stopPropagation();if(j){j=false;return}if(L())return;if(window.AUTO)AUTO.toggle();else c(`#bA`)?.click();dn()});e.addEventListener(`contextmenu`,e=>{e.preventDefault();if(!L())window.AUTO?.openSettings?.()});c(`#hm-nav`,u).addEventListener(`click`,e=>{const t=e.target.closest(`button[data-t]`);if(!t||t.disabled)return;const n=+t.dataset.t;if(c(`.it-ov`))c(`.it-ov .x`)?.click();const r=c(`.k-pg`);if(c(`.full:not(.k-pg)`))return;if(n===2){if(r){SND.fx(`tap`);const e=r.querySelector(`.hd .x`)||r.querySelector(`.x`);if(e)e.click();else r.remove();nr(2)}else{en()}return}if(r&&d===n)return;const i=c(`#tab`)?.children[n];if(i)i.click();else[openShop,openWork,en,openBook,openChar][n]?.()});window.GR?.wire?.(c(`#hm-desk`,u));window.GR?.observe?.(c(`#hm-desk`,u))}function en(){if(window.AUTO?.tap)AUTO.tap(false);else tap()}function tn(){const e=c(`#fd-bar`);if(e&&typeof e.onclick===`function`)e.onclick();else window.FREE?.board?.()}function nn(){if(window.FREE?.bulk||window.PDRAWFAST?.pouring)return;const e=c(`#hm-mc-img`,u);if(!e)return;e.classList.remove(`t`);void e.offsetWidth;e.classList.add(`t`)}function rn(){if(!u||!window.S)return;const e=c(`#hm-pow-v`,u);const t=c(`#hm-pow`,u);const n=window.PARTS2?.num?.(power())??nf(power());if(e&&e.textContent!==n){e.textContent=n;if(t){t.classList.toggle(`md`,n.length>=6&&n.length<7);t.classList.toggle(`xs`,n.length>=7)}}const r=c(`#hm-gold b`,u);const i=nf(S.gold);if(r&&r.textContent!==i)r.textContent=i;const a=c(`#hm-gem b`,u);const o=nf(S.gem);if(a&&a.textContent!==o)a.textContent=o;const s=title();const l=S.r>=2?`prime/art/p/bust-s.webp`:`prime/art/p/bust-c.webp`;const d=(S.r||0)===0;const f=s+`|`+S.lv+`|`+l+`|`+(d?1:0);if(f!==C){C=f;const e=c(`#hm-id`,u);const t=c(`#hm-rk`,u);if(t)t.textContent=s;const n=c(`#hm-bust`,u);if(n&&n.getAttribute(`src`)!==l)n.src=l;if(e){e.disabled=d;e.setAttribute(`aria-label`,d?`내 사원증, ${s} ${S.lv}레벨`:`내 사원증, ${s} ${S.lv}레벨, 캐릭터 열기`)}}}const Y=()=>S.r<2;function an(){if(!u||!window.S)return;if(document.body.classList.contains(`hm-early`)!==Y())document.body.classList.toggle(`hm-early`,Y());const e=U();const t=s[Math.min(7,S.r)]||s[0];const n=e.conds.map(e=>`${e.k}:${e.ok?1:0}:${Math.round(e.pct*50)}`).join(`,`);const r=[S.r,S.lv,n,e.rdy?1:0,e.termRdy?1:0,e.say,O?1:0].join(`|`);if(r===y)return;y=r;const i=c(`#hm-up-host`,u);if(!i)return;i.className=`hm-up-box`+(e.rdy||e.termRdy?` hm-rdy`:``);i.setAttribute(`aria-label`,`승진 조건: ${e.say}. 눌러서 승진 길 보기`);const a=`<img class="hm-up-ic" src="${t[0]}" alt="">`;i.innerHTML=`
      <div class="hm-up-hd"><b>${S.lv}레벨</b>${a}</div>
      <div class="hm-up-segs" role="group" aria-label="승진 세 조건">
        ${e.conds.map(e=>`<span class="hm-seg${e.ok?` ok`:``}" style="--v:${e.pct.toFixed(3)}"><i></i><em>${e.label}</em></span>`).join(``)}
      </div>
      <span class="l-tape ${e.rdy||e.termRdy?`orange`:`mint`} m-next">${P(e.say)}</span>
      <em class="l-dot new" data-dot="promo" hidden></em>
    `}function on(){if(!u||!window.S)return;const e=c(`#hm-way`,u);if(!e)return;if(p&&p.mx>0){const t=Math.max(0,Math.min(1,p.hp/p.mx));const n=p.f||{};const r=m&&window.ST?.rage?ST.rage(n,m.tb):1;const i=n.kind&&n.kind!==`std`?n.tag||``:``;let a=``;if(n.weak&&window.ST?.gauge){const e=ST.gauge(n.kind,n.b?.er);if(e)a=!e.open?`약점 ${e.name}`:e.k>=1?`약점 ${e.name} +80%`:`${e.name} ${e.now.toFixed(0)}/${e.need}`}const o=[`B`,p.name||`보스`,Math.round(t*200),r>1.001?r.toFixed(1):``,i,a].join(`|`);if(o===v)return;v=o;e.className=`m-way is-boss`;e.innerHTML=`<span class="l-tape coral">${P(p.name||`보스`)}${r>1.001?` · 분노 ${r.toFixed(1)}배`:``}</span>
        <div class="l-bar coral" style="--v:${t.toFixed(3)}"><b>${Math.ceil(t*100)}%</b></div>
        ${i||a?`<div class="hm-boss-sub">${a?`<span class="l-tape orange">${P(a)}</span>`:``}${i?`<span class="l-tape">${P(i)}</span>`:``}</div>`:``}`;return}const t=typeof place===`function`?place()[0]:`사무실`;const n=S.r>=1||S.kills>0;const r=Math.max(0,Math.min(1,(S.kills||0)/12));const i=[`S`,S.stage,t,n?Math.round(r*100):-1].join(`|`);if(i===v)return;v=i;e.className=`m-way`;e.innerHTML=`<span class="l-tape">${S.stage}. ${P(t)}</span>${n?`<div class="l-bar orange" style="--v:${r.toFixed(3)}"></div><span class="l-tape coral">보스</span>`:``}`}function sn(){if(!u||!window.S)return;const e=c(`#hm-kband`,u);const t=c(`#hm-kmini`,u);const n=c(`#hm-todo-btn`,u);const r=c(`#hm-strip`,u);const i=S.free,a=window.FREE;const o=Q.get(`fd`)===`0`;const s=U();const l=!!(i&&a&&!o&&!i.done&&(R(`free_3000`)||i.n===0));const{filled:d,open:f}=ae();const p=l&&i.n===0;const m=p&&R(`free_3000`)&&(d>=f||i.left>0);const h=l&&i.n>0;const g=S.r>=1&&H(`todo`);const v=S.r===0&&s.rdy;const y=R(`skills_copier`)&&H(`skill`)||R(`team_and_office`)&&H(`mate`)||R(`speed_pass`)&&H(`speed`);const b=!p&&y&&S.r>=1;const x=[l?1:0,i?.n||0,i?.left||0,i?.pick?.length||0,d,f,p?1:0,m?1:0,a?.ready?1:0,b?1:0,g?1:0,v?1:0,S.r<3?1:0].join(`|`);if(x===_)return;_=x;if(n)n.hidden=!g;if(e){e.hidden=!p;if(p){e.className=`k-band`+(m?` go`:``);if(i.left>0){e.innerHTML=WORD2(`<span class="k-l"><img class="pile" src="prime/art/i-capbag.svg" alt=""><b class="l-t2 l-duo" data-t="캡슐 ${F(i.left)}개">캡슐 ${F(i.left)}개</b><small>안 연 입사 축하 선물</small></span><span class="k-r"><img src="prime/art/stamp-tool.svg" alt=""><b>열기</b></span>`);e.setAttribute(`aria-label`,WORD2(`안 연 입사 축하 캡슐 ${F(i.left)}개 열기`))}else if(m){e.innerHTML=WORD2(`<span class="k-l"><img class="pile" src="prime/art/i-capbag.svg" alt=""><b class="l-t2 l-duo" data-t="캡슐 500개">캡슐 500개</b><small>첫 도장을 찍고 바로 받아요</small></span><span class="k-r"><img src="prime/art/stamp-tool.svg" alt=""><b>찍기</b></span>`);e.setAttribute(`aria-label`,WORD2(`첫 도장을 찍고 캡슐 500개 받기`))}else{e.innerHTML=WORD2(`<span class="k-l"><img class="pile" src="prime/art/i-capbag.svg" alt=""><b class="l-t2 l-duo" data-t="캡슐 ${F(a.total)}개">캡슐 ${F(a.total)}개</b><small>입사 축하, ${a.days.length}번에 나눠 드려요</small></span><span class="k-r"><b>${d}/${f}칸</b><em>채우면 첫 도장</em></span>`);e.setAttribute(`aria-label`,WORD2(`입사 축하 캡슐 ${F(a.total)}개. 장비 ${d}/${f}칸 채우면 첫 도장`))}}}if(t){const e=a&&(a.ready||i.left>0||i.pick?.length>0);t.hidden=!h||v||S.r<3&&!e;if(h){const e=i.left>0?`${F(i.left)}개`:i.pick?.length?`고르기`:`${i.n}/${a.days.length}`;const n=c(`#hm-kmini-t`,t);if(n)n.textContent=e;t.setAttribute(`aria-label`,`출근 도장 ${i.n}/${a.days.length}${a.ready?`, 오늘 도장 있음`:``}`)}}if(r)r.hidden=!b}function cn(){if(!u||!window.S)return;const e=c(`#hm-strip`,u);if(!e||e.hidden)return;const t=c(`#hm-skills`,u);const n=R(`skills_copier`)&&(S.r<2||H(`skill`));const r=n&&window.SKILL?SKILL.seats().n:0;const i=r>0?SKILL.seats().L.slice(0,r):[];const a=i.filter(Boolean);const s=c(`#hm-mate`,u);const l=window.TEAMS?TEAMS.seats():null;const d=l?.who?.find(e=>e>=0);const f=!!(window.TEAMS&&R(`team_and_office`)&&H(`mate`)&&(S.r>=2||TEAMS.metN().length>0));const p=l?.lv?.[0]||1;const m=S.speed?.n||1;const h=m<=(window.SPEED?.FREE_MAX??1);const _=!h&&!!window.PASS?.covers?.(m);const v=R(`speed_pass`)&&H(`speed`)&&!(Y()&&m<=1&&!_);const y=m>1&&!h&&window.SPEED?SPEED.left(m):0;const b=m>1?h?`무료`:_?`무제한`:y>=3600?Math.ceil(y/3600)+`시간`:`${Math.floor(y/60)}:${String(Math.ceil(y%60)%60).padStart(2,`0`)}`:``;const x=[Y()?1:0,r,i.join(`,`),f?1:0,d??-1,p,v?1:0,m,b].join(`|`);if(x!==g){g=x;if(t){t.hidden=r<1;t.disabled=Y()&&a.length>0;if(r>=1){t.classList.toggle(`many`,a.length>=4||r>=4);const e=a.length?a:[`_empty`];t.innerHTML=e.map(e=>{if(e===`_empty`){return`<span class="l-skill" data-sk=""><b style="font-size:22px">+</b></span>`}const t=window.SKFX?.BY?.[e];const n=G[t?.g??2]||`D`;const r=o[e]?`<img src="prime/art/p/${o[e]}.webp" alt="">`:window.SKFX?.icon?SKFX.icon(e,38):``;return`<span class="l-skill" data-g="${n}" data-sk="${P(e)}" style="--cd:0">${r}<b></b></span>`}).join(``)+`<em class="l-dot new" data-dot="skill" hidden></em>`;t.setAttribute(`aria-label`,a.length?`끼운 기술 ${a.length}개, 기술 열기`:`기술 끼우기`)}}if(s){s.hidden=!f;if(f){if(d!=null&&d>=0){s.innerHTML=`<img src="prime/art/p/face-m.webp" alt=""><u>${p}</u><em class="l-dot new" data-dot="team" hidden></em>`;const e=window.TMD?.members?.[d]?.name||`팀원`;s.setAttribute(`aria-label`,`${e}, 자리 ${p}레벨. 팀 열기`)}else{s.innerHTML=`<img src="prime/art/p/face-m2.webp" alt=""><u>팀</u><em class="l-dot new" data-dot="team" hidden></em>`;s.setAttribute(`aria-label`,`동료·팀 열기`)}}}const e=c(`#hm-sp`,u);if(e){e.hidden=!v;if(v){const t=m>=3?`prime/art/i-ff3.svg`:m>1?`prime/art/i-ff2.svg`:`prime/art/i-ff1.svg`;const n=c(`#hm-sp-img`,e);const r=c(`#hm-sp-t`,e);if(n&&n.getAttribute(`src`)!==t)n.src=t;if(r)r.textContent=m>1?`${m}배`:`1배`;e.classList.toggle(`on-sp`,m>1);e.setAttribute(`aria-label`,m>1?`${m}배속 사용 중${b?`, `+b:``}`:`1배속, 싸움 속도 열기`)}}}if(window.SKILL&&t&&!t.hidden){const e=SKILL.K||[];const n=performance.now();t.querySelectorAll(`[data-sk]`).forEach(t=>{const r=t.dataset.sk;if(!r)return;const i=e.find(e=>e.s?.id===r);const a=t.querySelector(`b`);if(!i){t.style.setProperty(`--cd`,`0`);if(a&&a.textContent)a.textContent=``;return}const o=i.s.once&&i.n&&!(S.lost&&!S.lost.go);const s=o?1:Math.max(0,Math.min(1,i.left/Math.max(.1,i.cd)));t.style.setProperty(`--cd`,s.toFixed(2));const c=Math.ceil(i.left);const l=o?`끝`:c>0?String(c):``;if(a&&a.textContent!==l)a.textContent=l;const u=n-(i.pop||-9999)<260;if(u!==t.classList.contains(`hop`))t.classList.toggle(`hop`,u)})}}function ln(){if(!u||!window.S)return;const e=U();const t=e.rdy||e.termRdy;const n=!!(S.lost&&!S.lost.go&&!(typeof B===`function`&&B().down));const r=window.PLAIN?PLAIN.need():window.ST?ST.stage().rec:100;const i=power();const a=i/Math.max(1,r);const o=n&&(typeof ready===`function`?ready():a>=1);const d=S.lost?.p?i>S.lost.p*1.03:true;const f=!!(o&&(S.lost?.rdy||d));const p=Math.max(0,Math.min(1,Number(S.lost?.left??.35)));const m=f?1:a<1?a:Math.max(.15,Math.min(.92,1-p));const h=f?`해볼 만해요`:m>=.62?`조금 부족해요`:m>=.38?`더 키워요`:`많이 부족해요`;const g=S.tm||{};const _=S.r>=3&&R(`team_and_office`)&&H(`meet`);const v=(S.r===3||S.r>=4&&R(`director_rally`))&&H(`gather`);const y=window.TMFIGHT?.state?TMFIGHT.state():{gather:0,meet:0,gatherOn:0,meetOn:0};const x=S.r>=1&&R(`weekly_run`)&&H(`week`)&&!t&&!(Y()&&c(`#hm-kband.go:not([hidden])`,u)&&!S.week?.run);const C=S.week||{};const w=C.run?(()=>{try{return JSON.parse(C.run)}catch{return null}})():null;const T=w?w.day||0:-1;const E=w?`이어서 출근`:`이번 주 출근`;const D=[t?1:0,t?e.nextRank:``,n?1:0,n?h:``,n?Math.round(a*20):0,f?1:0,v?1:0,_?1:0,S.r===3?Math.round(S.xp/Math.max(1,need())*50):0,g.try4?1:0,x?1:0,T,E,window.PWR?1:0].join(`|`);if(D!==b){b=D;const r=c(`#hm-boss`,u);if(r){r.hidden=!n;if(n){r.classList.toggle(`hm-rdy`,f);r.classList.toggle(`rdy`,f);const e=c(`#hm-boss-bar`,r);if(e){e.style.setProperty(`--v`,Math.max(.08,Math.min(1,m)).toFixed(3));e.className=`l-bar thin `+(f?`mint`:m>=.62?`yellow`:`coral`)}const t=c(`#hm-boss-txt`,r);if(t)t.textContent=h;r.setAttribute(`aria-label`,`보스 다시 도전, ${h}`)}}const i=c(`#hm-promo-big`,u);if(i){i.hidden=!t;if(t){const t=s[Math.min(7,S.r)]||s[0];const n=c(`#hm-promo-img`,i);if(n&&n.getAttribute(`src`)!==t[0])n.src=t[0];const r=c(`#hm-promo-t`,i);if(r)r.textContent=e.termRdy?`${e.nextRank} 연임!`:`${e.nextRank} 승진!`;const a=c(`#hm-promo-sub`,i);if(a)a.textContent=`조건 모두 달성 · 지금 도전`;i.setAttribute(`aria-label`,e.termRdy?`${e.nextRank} 연임 심사 보기`:`${e.nextRank} 승진 시험 보기`)}}const a=c(`#hm-go-l`,u);const o=c(`#hm-act-float`,u);const d=n?o:a;const p=n?a:o;p?.querySelectorAll(`.hm-act`).forEach(e=>e.remove());if(o)o.hidden=!(n&&(v||_));const y=[];if(v)y.push([`gather`,`소집`,l.bell]);if(_)y.push([`meet`,`회의`,l.table]);if(d){d.querySelectorAll(`.hm-act`).forEach(e=>{if(!y.some(t=>t[0]===e.dataset.act))e.remove()});for(const[e,t,n]of y){if(!d.querySelector(`.hm-act[data-act="${e}"]`)){const r=document.createElement(`button`);r.type=`button`;r.className=`l-btn sm hm-act`;r.dataset.act=e;r.setAttribute(`aria-label`,e===`gather`?`회의 소집`:`팀 회의`);r.innerHTML=`${n}<b>${t}</b><span class="hm-act-fill"><i></i></span>`;r.onclick=()=>{if(L()||!window.TMFIGHT)return;V(e);const t=c(`#tm-sb [data-k="${e}"]`);if(t?.onclick)return t.onclick();const n=TMFIGHT[e]();SND.fx(n?`wear`:`tap`);if(!n)toast(TMFIGHT.why(e))};d.append(r)}}const e=d.querySelector(`.hm-act[data-act="gather"]`);if(e&&window.PWR?.cover){const t=S.r===3?g.try4?8:Math.max(1,Math.round((1-Math.min(1,S.xp/(need()||1)))*100)):0;PWR.cover(e,4,t,{onBorrow:g.try4?()=>PWR.first(4,{speed:window.SPEED?.n||1,onDone:()=>TMFIGHT.gather(true)}):undefined})}}const C=c(`#hm-week`,u);if(C){C.hidden=!x;if(x){const e=c(`#hm-week-t`,C);if(e&&e.textContent!==E)e.textContent=E;const t=c(`#hm-week-days`,C);if(t){t.innerHTML=nt.map((e,t)=>{const n=[t<T?`in`:``,t===T?`on`:``,t===4?`boss`:``].filter(Boolean).join(` `);return`<i${n?` class="${n}"`:``}>${e}</i>`}).join(``)}C.setAttribute(`aria-label`,w?`이어서 출근, ${w.week}주차 ${nt[T]||`월`}요일`:`이번 주 출근`)}}}if(v||_){u.querySelectorAll(`.hm-act`).forEach(e=>{const t=e.dataset.act;const n=Math.max(0,Math.min(1,y[t]||0));e.style.setProperty(`--q`,n.toFixed(3));e.classList.toggle(`hm-rdy`,n>=1);e.classList.toggle(`hm-go-on`,!!y[t+`On`]);if(window.PWR?.charge&&!e.classList.contains(`pwr-cov-host`))PWR.charge(e,n,n>=1)})}}function un(e=-1){if(!u||!window.S)return;const t=u.classList.contains(`hm-sm`)?48:u.classList.contains(`hm-lg`)?54:50;const n=[];for(let e=0;e<12;e++)n.push(ie(e));const r=t+`|`+n.map((e,t)=>e?`${e.grade}:${e.lv??``}:${e.plus}:${e.star}:${e.up?1:0}:${e.img}`:oe(t)?`x`:`_`).join(`,`);if(r===h&&e<0)return;h=r;const i=c(`#hm-g1`,u),a=c(`#hm-g2`,u);if(!i||!a)return;let o=false;const s=r=>{const i=n[r];if(!i){const e=oe(r);if(e)return`<div class="l-slot lock" role="img" aria-label="${P(SLOT[r])}, ${P(e)}"><img src="prime/art/i-lock.svg" alt=""></div>`;return`<div class="l-slot" role="img" aria-label="${P(SLOT[r])} 빈칸"><img src="prime/art/p/e-${ue[r]}.webp" alt=""></div>`}const a=G[i.grade]||`F`;const s=window.D8?.grades?.[i.grade]?.name||a;const c=`${s} 등급 ${SLOT[r]}${i.lv!=null?`, `+i.lv+`레벨`:``}${i.plus?`, 연수 +`+i.plus:``}`;if(i.grade>=6&&window.GR?.slot){o=true;const n=[e===r?`hm-hot`:``,i.up?`hm-slot-up`:``].filter(Boolean).join(` `);return GR.slot(i.grade,i.img,{size:t-4,tag:false,lv:i.lv,plus:i.plus||0,stars:0,compact:true,cls:n,attr:`data-i="${r}"`,label:c}).replace(/>(\d+)레벨<\/span>/,`>$1</span>`)}const l=[`l-slot`,e===r?`hm-hot`:``,i.up?`hm-slot-up`:``].filter(Boolean).join(` `);const u=i.lv!=null?`<u>${P(i.lv)}</u>`:``;const d=i.plus?`<s>+${P(i.plus)}</s>`:``;const f=i.up?`<i class="hm-up-ic" aria-hidden="true"></i>`:``;return`<button type="button" class="${l}" data-g="${a}" data-i="${r}" aria-label="${P(c)}"><img src="${P(i.img)}" alt="">${u}${d}${f}</button>`};i.innerHTML=[0,1,2,3,4,5].map(s).join(``);a.innerHTML=[6,7,8,9,10,11].map(s).join(``);const l=c(`#hm-desk`,u);if(k){k();k=null}if(o&&window.GR?.manageGrid&&l){k=GR.manageGrid(l,{maxActive:2,interval:2e3});GR.observe(l)}}function dn(){if(!u||!window.S)return;const e=WORK.step()||1;const t=window.AUTO?.batch?AUTO.batch(e):typeof multi===`function`?multi():1;const n=Math.max(0,Math.floor(S.cap||0));const r=(window.AUTO?.canAuto?AUTO.canAuto(e):e>=2)&&R(`auto_multi_draw`);const i=!!S.auto&&r;const a=i&&(L()||!!c(`.pop`));const o=typeof machT===`function`?machT():null;const s=typeof NX===`function`?NX():null;const l=!!(S.mach?.ready||s&&!o&&S.gold>=(typeof bulbGold===`function`?bulbGold():1e18));const d=e>=2||S.taps>=1||S.r>=1||!!o;const f=S.taps===0&&S.r===0&&n>0&&!L();const p=re();const m=[e,p,t,n,r?1:0,i?1:0,a?1:0,l?1:0,S.mach?.ready?1:0,d?1:0,S.taps>0?1:0,o?hm(TM.left(o)):``,f?1:0].join(`|`);if(m===x)return;x=m;const h=c(`#hm-mc-img`,u);if(h){if(h.getAttribute(`src`)!==p)h.src=p;h.classList.toggle(`hm-mc-rdy`,!!S.mach?.ready)}const g=c(`#hm-lv-txt`,u);const _=c(`#hm-lv-btn`,u);if(g&&_){g.hidden=d;_.hidden=!d;if(!d)g.textContent=WORD2(`기계 ${e}단계`);else{const t=c(`#hm-lv-b`,_);const n=S.mach?.ready?`열기!`:o?hm(TM.left(o)):WORD2(`기계 ${e}단계`);if(t)t.textContent=n;_.classList.toggle(`hm-rdy`,l);_.setAttribute(`aria-label`,WORD2(`뽑기 기계 ${e}단계${l?`, 등급업 가능`:``}`))}}const v=c(`#hm-cap b`,u);if(v)v.textContent=nf(n);const y=c(`#hm-pull-btn`,u);if(y){y.innerHTML=t>1?`뽑기 <img class="x" src="prime/art/i-mul.svg" alt="곱하기">${t}`:`뽑기`;y.classList.toggle(`off`,n<1);y.setAttribute(`aria-label`,t>1?WORD2(`장비 ${t}개 뽑기, 캡슐 ${nf(n)}개 남음`):WORD2(`장비 뽑기, 캡슐 ${nf(n)}개 남음`))}const b=c(`#hm-cup`,u);const C=c(`#hm-auto`,u);if(b&&C){const t=c(`#hm-auto-lk`,u),n=window.AUTO?.steps?.find?.(e=>e.auto)?.lv||2;const o=!r&&S.taps>0&&e<n;if(t){t.hidden=!o;t.querySelector(`small`).textContent=WORD2(`기계 ${n}단계`)}b.hidden=r||o;C.hidden=!r;if(r){C.classList.toggle(`on-auto`,i&&!a);C.classList.toggle(`paused`,a);const e=C.querySelector(`b`);if(e)e.textContent=i?a?`대기`:`자동`:`자동`;C.setAttribute(`aria-pressed`,i?`true`:`false`)}}const w=c(`#hm-finger`,u);if(w)w.hidden=!f}function X(){if(!u||!window.S)return;const e=!!c(`.k-pg`);const t=(S.r||0)===0;const n=!R(`workshop_merge`);const r=!R(`codex_ward_openui`);const i=n?ce(`workshop_merge`):``;const a=r?ce(`codex_ward_openui`):``;const o=[t?1:0,e?1:0,n?i:``,r?a:``].join(`|`);if(o===w)return;w=o;const s=c(`#hm-nav`,u);if(!s)return;const l=s.querySelectorAll(`button[data-t]`);const d=(e,t,n,r)=>{if(!e)return;e.classList.toggle(`hm-tab-lk`,n);e.disabled=n;let i=e.querySelector(`.hm-lk-ic`);if(n&&!i){e.insertAdjacentHTML(`beforeend`,`<img class="hm-lk-ic" src="prime/art/i-lock.svg" alt="">`);i=e.querySelector(`.hm-lk-ic`)}else if(!n&&i){i.remove()}const a=e.querySelector(`span`);if(a)a.textContent=n&&r?r:t;e.setAttribute(`aria-label`,n?`${t} 잠김, ${r}에 열림`:t)};d(l[1],`작업실`,n,i);d(l[3],`도감`,r,a);if(l[2])l[2].disabled=!e}function er(){if(!u||!window.S)return;const e=window.SHOPT?.todoReady?SHOPT.todoReady():0;const t=c(`#hm-todo-gift`,u);if(t){const e=se();t.hidden=!e;if(e){const n=t.querySelector(`img`);const r=t.querySelector(`b`);if(n&&n.getAttribute(`src`)!==e.img)n.src=e.img;if(r&&r.textContent!==e.txt)r.textContent=e.txt;const i=c(`#hm-todo-btn`,u),a=`오늘 할 일, ${e.label} 받기`;if(i&&i.getAttribute(`aria-label`)!==a)i.setAttribute(`aria-label`,a)}}const n=U();const r=S.free,i=window.FREE;const a=window.PBACK?.dots?.();const o=!!(a?.stampDot||r&&i&&Q.get(`fd`)!==`0`&&!r.done&&r.n>0&&R(`free_3000`)&&(i.ready||r.left>0||r.pick?.length>0));const s=n.rdy||n.termRdy;const l=typeof machT===`function`?machT():null;const d=typeof NX===`function`?NX():null;const f=!!(S.mach?.ready||d&&!l&&S.gold>=(typeof bulbGold===`function`?bulbGold():1e18));const p=R(`codex_ward_openui`)&&!!c(`#tab > div:nth-child(4).cx-dot`);const m=R(`team_and_office`)&&!!c(`#tm-pt.dt1`);const h=R(`skills_copier`)&&!!c(`#slots.skl-dot`);const g=!!c(`#tab > div:nth-child(1) .sh-dot`);const _=!!(a?.officeDot||tr()>0);const v=[[`promo`,s,``],[`stamp`,o,``],[`todo`,e>0,String(e)],[`mach`,f,``],[`tab3`,p,``],[`team`,m,``],[`skill`,h,``],[`menu`,_,``],[`tab0`,g,``]];let y=0;for(const[e,t,n]of v){const r=u.querySelector(`[data-dot="${e}"]`);if(!r)continue;const i=r.parentElement?.closest(`[hidden]`);const a=t&&!i&&y<3;if(a)y++;if(r.hidden!==!a)r.hidden=!a;if(a&&n){if(r.classList.contains(`new`))r.classList.remove(`new`);if(r.textContent!==n)r.textContent=n}else if(a){if(!r.classList.contains(`new`))r.classList.add(`new`);if(r.textContent)r.textContent=``}}}function tr(){let e=0;if(window.SHOPT?.awayOf&&SHOPT.awayOf().cap>=1)e++;if(S.shop?.trips?.home?.length)e++;if(R(`clan_annex`)&&c(`#bI .dot`)&&getComputedStyle(c(`#bI .dot`)).display!==`none`)e++;if(R(`my_room`)&&c(`#bR .dot`)&&getComputedStyle(c(`#bR .dot`)).display!==`none`)e++;if(c(`#news [data-b=mail] u:not([hidden])`))e++;if(R(`social_friends`)&&c(`#news [data-b=friend] u:not([hidden])`))e++;if(R(`boss_one_line_preset`)&&c(`#bL .ln-dt:not([hidden])`))e++;if(S.r>=1&&window.PTALK?.unread?.())e++;return e}function nr(e){d=e;if(!u)return;u.querySelectorAll(`#hm-nav > button`).forEach((t,n)=>t.classList.toggle(`on`,n===e));X()}function rr(){if(window.OFFICE?.takes&&OFFICE.takes())return OFFICE.open();Z();const e=document.createElement(`div`);e.id=`hm-drawer`;e.className=`pr full hm-pop`;e.setAttribute(`role`,`dialog`);e.setAttribute(`aria-label`,`사무실 메뉴`);const t=()=>{if(!e.isConnected)return;const t=window.TM?.list||[];const n=S.shop?.trips?.home||[];const r=!!S.mach?.ready;const i=t.length>0||n.length>0||r;const a=S.free,o=window.FREE;const s=Q.get(`fd`)===`0`||!a||!o||a.done||!R(`free_3000`);const u=!!(s&&a&&o&&a.n>=o.days.length&&S.cap>=o.pour);const d=R(`clan_annex`);const f=!!window.CLAN?.isOpen?.();const p=!!window.CLAN?.s?.in;const m=p?`별관 ${CLAN.s.floor}층`:`별관`;const h=d&&!!(c(`#bI .dot`)&&getComputedStyle(c(`#bI .dot`)).display!==`none`);const g=!!(c(`#bC .dot`)&&c(`#bC .dot`).style.display!==`none`&&c(`#bC .dot`).textContent);const _=R(`my_room`)&&!!(c(`#bR .dot`)&&c(`#bR .dot`).style.display!==`none`);const v=window.SHOPT?.awayOf?Math.floor(SHOPT.awayOf().cap||0):0;const y=window.SHOPT?.attReady?SHOPT.attReady():false;const b=window.LINET?.getState?.();const x=b?.sec?Math.ceil(b.sec/60):0;const C=R(`boss_one_line_preset`)&&!!c(`#bL .ln-dt:not([hidden])`);const w=!!c(`#news [data-b=mail] u:not([hidden])`);const T=R(`social_friends`)&&!!c(`#news [data-b=friend] u:not([hidden])`);const E=c(`#news .so-tx`);const D=E?[...E.childNodes].filter(e=>!(e.nodeType===1&&e.tagName===`U`)).map(e=>e.textContent.trim()).filter(e=>e&&!/^(예시|시안)$/.test(e)).join(` · `).replace(/^(예시|시안)\s*[:·-]?\s*/,``):``;const ee=D||`사내 방송 · 대화 열기`;const O=c(`#it-mis`);const te=O?O.innerHTML.replace(/<svg[\s\S]*?<\/svg>|<u[\s\S]*?<\/u>/g,``).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim():``;const k=window.PTALK?.unread?.()||0;const A=!!window.PTALK&&S.r>=1;const j=window.OPEN?.next?.();const M=i?`
        <div class="hm-sec-h">진행 중인 일</div>
        <div class="hm-tray-list">
          ${r?WORD2(`<div class="hm-tray-row"><div><b>기계 등급업 준비 끝</b><small>전구가 모두 켜졌어요</small></div><button type="button" class="l-btn sm mint" data-m="mach">열기</button></div>`):``}
          ${n.length?`<div class="hm-tray-row"><div><b>외근 복귀 ${n.length}명</b><small>보상을 바로 받아요</small></div><button type="button" class="l-btn sm yellow" data-m="trip-home">받기</button></div>`:``}
          ${t.map(e=>`<div class="hm-tray-row"><div><b>${P(e.name)}</b><small>${hm(TM.left(e))} 남음</small></div>${e.cuttable?`<button type="button" class="l-btn sm" data-cut="${e.id}">줄이기</button>`:`<button type="button" class="l-btn sm" data-m="trip">보기</button>`}</div>`).join(``)}
        </div>`:``;const N=u?WORD2(`
        <div class="hm-tray-row"><div><b>캡슐 100개 쏟아 열기</b><small>캡슐 ${nf(S.cap)}개 보유 중</small></div><button type="button" class="l-btn sm mint" data-m="pour100">100개</button></div>`):``;const F=`prime/art/p/`;const I=[{k:`mail`,im:F+`mail.webp`,t:`우편함`,dot:w?1:0},...A?[{k:`ptalk`,ic:l.chat,t:SOCX(`사내 톡`,`회사 게시판`),dot:k?2:0}]:[],{k:`away`,im:F+`k-nap.webp`,t:`자리 비움`,n:v>0?WORD2(`캡슐 ${v}`):``,dot:v>0?3:0},{k:`att`,im:`prime/art/i-card.svg`,t:s?`출석`:`도장판`,n:s?``:`${a.n}/${o.days.length}`,dot:s&&y?4:0},...O?[{k:`it-mis`,im:F+`k-boxes.webp`,t:te||`오늘의 배달`,dot:0}]:[],...d&&f?[{k:`clan`,ic:l.annex,t:m,dot:h?5:0}]:[],...R(`social_friends`)?[{k:`friend`,im:F+`face-m2.webp`,t:SOCX(`친구`,`탕비실 커피`),dot:T?6:0}]:[],...R(`boss_one_line_preset`)?[{k:`line`,im:F+`k-memo.webp`,t:`한 줄`,n:x?`${x}분 남음`:``,dot:C?7:0}]:[],...R(`speed_pass`)&&Y()?[{k:`speed`,ic:l.sp,t:`배속`,dot:0}]:[],{k:`ward`,im:F+`suit-B.webp`,t:`옷장`,dot:g?9:0},...R(`my_room`)?[{k:`room`,im:F+`k-lamp.webp`,t:`내 자리`,dot:_?8:0}]:[],{k:`ind`,im:F+`bag-B.webp`,t:`업종`,dot:0},{k:`promo`,im:F+`paybag.webp`,t:`승진 길`,dot:0},...R(`auto_multi_draw`)&&window.AUTO?.canAuto?.(WORK.step())?[{k:`auto-set`,im:F+`gear.webp`,t:`자동 설정`,dot:0}]:[],...window.OPEN?.openSchedule&&!j?[{k:`sched`,im:F+`cal.webp`,t:`회사 일정`,dot:0}]:[]];const L=I.filter(e=>e.dot).sort((e,t)=>e.dot-t.dot).slice(0,3);const z=j&&window.OPEN?.openSchedule?`
        <button type="button" class="l-note hm-next" data-m="sched" aria-label="회사 일정 열기, 다음은 ${P(j.short)}">
          <img src="prime/art/${P(j.icon)}" alt=""><span><em>${P(j.leftDays>0?j.whenLabel+` 열려요`:j.selfText||j.whenLabel)}</em><b>${P(j.short)}</b></span><img class="go" src="prime/art/i-next.svg" alt="">
        </button>`:``;const V=window.LOGIN?.state?.();const H=V?.user?.name||`저장·계정`;const ne=R(`social_chat`);e.innerHTML=`<section class="l-win l-paper hm-pop-win">
        <h2 class="l-tape mint">사무실</h2>
        <button type="button" class="l-x x" data-x="1" aria-label="닫기"></button>
        <div class="hm-pop-bd">
          ${z}${M}${N}
          ${ne?`<button type="button" class="l-dark hm-news-bar" data-m="talk" aria-label="사내 대화 열기">${l.talk}<span>${P(ee)}</span><b>대화 ›</b></button>`:``}
          <div class="hm-grid">
            ${I.map(e=>`<button type="button" class="hm-tile" data-m="${e.k}"><span class="hm-ti">${e.im?`<img src="${e.im}" alt="">`:e.ic}${e.n?`<u>${P(e.n)}</u>`:``}${L.includes(e)?`<em class="l-dot new"></em>`:``}</span><b class="l-tape white">${P(e.t)}</b></button>`).join(``)}
          </div>
          <div class="hm-foot-row">
            <button type="button" class="l-btn sm" data-m="snd">${SND.on?l.sndOn:l.sndOff}<span>${SND.on?`소리 켬`:`소리 끔`}</span></button>
            <button type="button" class="l-btn sm" data-m="hit">${l.hit}<span>타격감</span></button>
            <button type="button" class="l-btn sm" data-m="login">${l.login}<span>${P(H)}</span></button>
          </div>
        </div>
      </section>`};e.addEventListener(`click`,n=>{if(n.target===e||n.target.closest(`[data-x]`)){SND.fx(`tap`);Z();return}const r=n.target.closest(`[data-cut]`);if(r){const e=TM.list.find(e=>e.id===+r.dataset.cut);Z();if(e&&typeof openCut===`function`)openCut(e);return}const i=n.target.closest(`[data-m]`);if(!i)return;const a=i.dataset.m;SND.fx(`tap`);if(a===`snd`){SND.toggle();const e=c(`#snd`);if(e){e.textContent=SND.on?`소리 켬`:`소리 끔`;e.classList.toggle(`off`,!SND.on)}t();return}Z();if(a===`mach`)openMachine(0);else if(a===`trip`)window.openTrip?openTrip():c(`#sh-tray [data-t]`)?.click();else if(a===`trip-home`){const e=c(`#sh-tray .pl`);if(e){e.click();setTimeout(()=>c(`#sh-tray [data-h]`)?.click(),30)}else if(window.openTrip)openTrip()}else if(a===`pour100`)c(`#fd-more`)?.click();else if(a===`ward`)window.openWard?openWard():c(`#bC`)?.click();else if(a===`room`)window.ROOM?.open?ROOM.open(`view`):c(`#bR`)?.click();else if(a===`ind`){if(window.CLAN?.isOpen?.()&&c(`#stage`)?.onclick)c(`#stage`).onclick();else if(c(`#bI`)?.onclick&&!window.CLAN?.isOpen?.())c(`#bI`).click();else if(typeof inds===`function`)inds()}else if(a===`clan`)window.openClan?openClan():toast(`대리가 되면 별관이 열려요`);else if(a===`away`)c(`#sh-side [data-w=away]`)?.click();else if(a===`att`){const e=Q.get(`fd`)===`0`||!S.free||!window.FREE||S.free.done||!R(`free_3000`);if(e)c(`#sh-side [data-w=att]`)?.click();else FREE.board()}else if(a===`line`)window.openLine?openLine():c(`#bL`)?.click();else if(a===`ptalk`)window.PTALK?.open(`list`);else if(a===`talk`)window.openTalk?openTalk():c(`#news [data-b=talk]`)?.click();else if(a===`friend`)window.openFriends?openFriends():c(`#news [data-b=friend]`)?.click();else if(a===`mail`)window.openMail?openMail():c(`#news [data-b=mail]`)?.click();else if(a===`auto-set`)window.AUTO?.openSettings?.();else if(a===`speed`)window.SPEED?.open?.();else if(a===`promo`)J();else if(a===`sched`)window.OPEN?.openSchedule?.();else if(a===`it-mis`)c(`#it-mis`)?.click();else if(a===`hit`){const e=c(`#snd`);if(window.HIT?.menu)HIT.menu(e||document.body,()=>{SND.toggle();if(e)e.textContent=SND.on?`소리 켬`:`소리 끔`})}else if(a===`login`)window.LOGIN?.open?LOGIN.open():window.openSettings?.()});document.body.append(e);f=e;t()}function Z(){if(f){f.remove();f=null}}function ir(){if(M)return M;const e=q?.isConnected?q.querySelector(`img`)||q:null;const t=c(`#cv`),n=e||c(`#hm-gold img`,u);if(!t||!n)return[248,24];const r=t.getBoundingClientRect(),i=n.getBoundingClientRect();const a=r.width/390||1;const o=(i.left+i.width/2-r.left)/a;const s=(i.top+i.height/2-r.top)/a-62;return M=[Math.round(o),Math.round(s)]}function ar(){return 145}function or(e,t){if(!u)return null;if(e===`pow`)return c(`#hm-pow-v`,u);if(e===`gold`)return c(`#hm-gold b`,u);if(e===`gem`)return c(`#hm-gem b`,u);if(e===`tab`)return u.querySelectorAll(`#hm-nav > button`)[t]||null;if(e===`pull`)return c(`#hm-pull-btn`,u);if(e===`mach`)return c(`#hm-mc-img`,u);return null}function sr(e){const t=e?.band;if(!Array.isArray(t)||!t.length)return;while(t.length){const e=t.shift();if(!e?.t)continue;const n=e.s?`${e.t} · ${e.s}`:e.t;if(window.KIT?.toast)KIT.toast(n,`orange`);else if(typeof toast===`function`)toast(n)}}function cr(e,t){sr(t);const n=window.SPEED?.n>1&&SPEED.view?SPEED.view.fx:fx;const r=n.some(e=>e.k===`ban`&&e.a>=0);if(r!==T){T=r;document.body.classList.toggle(`hm-ban`,r)}const i=!!window.MOB2?.state?.().bossScene?.active;if(i!==D){D=i;document.body.classList.toggle(`hm-scene`,i)}if(!!e!==E){E=!!e;document.body.classList.toggle(`hm-boss-on`,E)}const a=p!==e;p=e||null;m=t||null;if(a||p)on();return true}function lr(e,t){const n=c(`#hm-mate`,u);if(!n||n.hidden||L())return;n.animate([{transform:`none`},{transform:`translateY(-10px) scale(1.12)`,offset:.3},{transform:`none`}],{duration:480,easing:`ease-out`});if(t){n.querySelector(`.hm-mate-say`)?.remove();n.insertAdjacentHTML(`beforeend`,`<span class="hm-mate-say">${P(t)}</span>`);const e=n.querySelector(`.hm-mate-say`);setTimeout(()=>e?.remove(),1100)}}function $(){if(!u||window.FREE?.bulk||window.PDRAWFAST?.pouring)return;z();le();rn();an();on();sn();cn();ln();un(-1);dn();X();er()}function ur(){z();ut();$();setTimeout($,80);setTimeout($,400)}BUS.on(`boot`,ur);BUS.on(`tap`,nn);for(const e of[`ui`,`wear`,`tap`,`promote`,`machine`,`day`,`lose`,`boss`,`stamp`,`pour`,`skill:change`,`team:change`,`place`]){BUS.on(e,window.FAST23?.later?FAST23.later(()=>$(),1):()=>$())}addEventListener(`resize`,()=>{M=null;le();$()});setInterval(()=>{if(!u||document.hidden||window.PDRAWFAST?.pouring)return;if(document.body.matches(`.pday-on:not(.pday-draw)`)&&(window.FAST23&&!FAST23.off?!FAST23.tick(`oldhome`):window.QUIET22?.skip(`oldhome`)))return;rn();an();on();sn();cn();ln();dn();X();er();lt()},160);const dr=[[`play.js 동전 비행(292,24)`,`PMAIN.coinXY() -> #hm-gold img`],[`m-speed.js 배속 동전 비행(292,24)`,`PMAIN.coinXY() -> #hm-gold img`],[`play.js 보스 XP 구슬(tx)`,`PMAIN.xpX() -> #hm-up-host`],[`play.js 캔버스 bossHud`,`PMAIN.bossHud() -> #hm-way 보스 막대`],[`m-stats.js +전투력 떠오름(#pw)`,`PMAIN.el("pow") -> #hm-pow-v 바로 아래`],[`m-free.js 전투력 굴러오름(#pw)`,`PMAIN.el("pow") -> #hm-pow-v`],[`m-codex.js 사진·명언 날아감(#tab[3])`,`PMAIN.el("tab", 3) -> #hm-nav 도감 탭`],[`kit.js 탭 불 켜기(tabOn)`,`PMAIN.tabOn() -> #hm-nav`],[`m-team.js 팀원 발동(#tm-pt)`,`PMAIN.flashMate() -> #hm-mate`],[`m-auto.js 기계 흔들림·갱신(#mach, #cnt)`,`PMAIN.bounceMach() / PMAIN.el("pull") / PMAIN.syncPull()`]];const ei=[[`꾸미기(#bC)`,`사무실 메뉴(2번) + 캐릭터 탭 -> 옷장(2번)`],[`내 자리(#bR)`,`사무실 메뉴(2번) + 캐릭터 탭 -> 내 자리(2번)`],[`업종 옮기기(#bI / #stage)`,`사무실 메뉴 -> 업종(2번)`],[`별관(#bI)`,`사무실 메뉴 -> 별관(2번)`],[`자리 비움(#sh-side away)`,`사무실 메뉴 -> 자리 비움(2번)`],[`출석(#sh-side att)`,`첫 14일은 출근 카드(1번), 종료 후 사무실 메뉴 -> 출석(2번)`],[`진행 중인 일(#sh-tray)`,`사무실 메뉴 맨 위 목록(2번)`],[`상사에게 한 줄(#bL)`,`사무실 메뉴 -> 한 줄(2번) + 할 일 창`],[`사내 대화·친구·우편함(#news)`,`사무실 메뉴 -> 대화·친구·우편함(2번)`],[`소리·타격감(#snd)`,`사무실 메뉴 하단 -> 소리·타격감(2번)`],[`계정·저장(#lg-btn)`,`사무실 메뉴 하단 -> 계정·저장(2번)`],[`자동 뽑기 설정(#at-cog-bar)`,`자동 단추 길게 누르기(1번) + 사무실 메뉴 -> 자동 설정(2번)`],[`100개 쏟기(#fd-more)`,`14회 완료 & 100개 이상 시 사무실 메뉴 맨 위(2번)`],[`오늘의 배달·어려운 손님(#it-mis)`,`할 일 창(2번) + 사무실 메뉴(2번)`]];function ti(e,t={}){if(!e||!window.S)return null;const n=U();const r=s[Math.min(7,S.r)]||s[0];e.className=(t.cls||`hm-up-box`)+(n.rdy||n.termRdy?` hm-rdy`:``);e.setAttribute(`aria-label`,`승진 조건: ${n.say}. 눌러서 승진 길 보기`);e.innerHTML=`
      <div class="hm-up-hd"><b>${S.lv}레벨</b><img class="hm-up-ic" src="${r[0]}" alt=""></div>
      <div class="hm-up-segs" role="group" aria-label="승진 세 조건">
        ${n.conds.map(e=>`<span class="hm-seg${e.ok?` ok`:``}" style="--v:${e.pct.toFixed(3)}"><i></i><em>${e.label}</em></span>`).join(``)}
      </div>
      <span class="l-tape ${n.rdy||n.termRdy?`orange`:`mint`} m-next">${P(n.say)}</span>
      <em class="l-dot new" data-dot="promo" ${n.rdy||n.termRdy?``:`hidden`}></em>
    `;if(!e._hmPromoClick){e._hmPromoClick=1;e.addEventListener(`click`,()=>{if(!L()){SND.fx(`tap`);J()}})}return n}function ni(e){if(typeof e===`number`&&Number.isFinite(e)){document.documentElement.style.setProperty(`--say-y`,Math.round(e)+`px`)}}window.PMAIN={sync:$,cvTop:t,labTop:n,sayBusy:r,soldText:ct,syncGear:un,syncPull:dn,syncNav:X,readSlot:ie,readPromo:U,mountPromo:ti,openPromo:J,seatNotes:st,setNoticeY:ni,readTodoBubble:se,markIntro:V,introAvailable:H,isOpen:R,onGear:e=>un(e==null?-1:e),tabOn:nr,coinXY:ir,xpX:ar,el:or,bossHud:cr,flashMate:lr,bounceMach:nn,openDrawer:rr,closeDrawer:Z,COORD_MAP:dr,MENU_MAP:ei}})();
};
window.__D23.rest[94]=()=>{
;(()=>{"use strict";const o=window.KIT;if(!o||typeof S===`undefined`||!window.SHOPT||typeof D8===`undefined`)return;const H=`prime/shop-art/`;const U=`prime/art/`;const W=864e5;const i=S.shop;const a=D8.tickets;const e=D8.shopRules||{};const s=Array.isArray(D8.shopRules?.limits)&&D8.shopRules.limits.length?D8.shopRules.limits:[0,11e3,33e3,55e3,11e4];const c=1/D8.gemPerMin;const l=`미성년자가 부모님 동의 없이 산 것은 본인이나 부모님이 취소할 수 있어요.`;const u=()=>window.SAVE?.now?SAVE.now():Date.now();const d=e=>`${Math.round(e||0).toLocaleString()}원`;const f=e=>Math.round(e||0).toLocaleString();const p=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function m(){const e=SHOPT.P;for(let t=e.length-1;t>=0;t--){if(e[t].name===`월 사원증`)e.splice(t,1)}}m();function h(){if(!window.PASS||!S.pass||!S.shop)return 0;const e=PASS.now?PASS.now():u();let t=0;const n=[`monthPass`,`passDays`,`passEnd`,`monthly`,`oldPass`];for(const r of n){const n=S.shop[r];if(n==null)continue;if(typeof n===`number`&&n>0){if(r===`passEnd`||n>1e11)t=Math.max(t,n-e);else t=Math.max(t,n*W)}else if(typeof n===`object`){const r=Number(n.endAt||n.end||0);const i=Number(n.days||n.left||n.remDays||0);if(r>e)t=Math.max(t,r-e);else if(i>0)t=Math.max(t,i*W)}delete S.shop[r]}t=Math.floor(t/1e3)*1e3;if(t<=0)return 0;const r=(PASS.CFG?.maxDays||90)*W;t=Math.min(r,t);const i=Math.ceil(t/W);const a=S.pass;if(a.tier===0){a.tier=1;a.startAt=e;a.endAt=e+t;a.queued=null}else if(a.tier===1){a.endAt=Math.min(e+r,Math.max(a.endAt,e)+t)}else if(a.tier===2){const e=a.queued?.days||0;a.queued={tier:1,days:Math.min(60,e+i)}}PASS.sync(1);return i}h();const g=SHOPT.P;const ee=SHOPT.rate;const _=SHOPT.BASE;const v=e=>g.find(t=>t.name===e)||g.find(t=>t.name.startsWith(e));const y=v(`매일`);const b={"첫 출근":`한 번만`,"평생":`한 번 사면 평생`,"단축권":`한 주에 한 번`,"승진":`직급마다 한 번`,"기계 성장":`한 번`,"광고":`한 번 사면 평생`,"보석 한":`횟수 제한 없음`};const te=e=>b[Object.keys(b).find(t=>e.name.startsWith(t))]||``;const x=()=>window.OPEN?.is?.(`speed_pass`)!==false;const C=e=>e.name===`기계 성장 보너스`?null:window.OPEN?.goodLockInfo?.(e.name)||null;const w=e=>{const t=v(e);return t&&!C(t)?t:null};if(typeof i.freeAd!==`boolean`)i.freeAd=false;const T={"첫 출근 꾸러미":H+`pack-starter.svg`,"단축권 상자":H+`pack-ticket.svg`,"승진 축하 꾸러미":H+`pack-promo.svg`,"기계 성장 보너스":H+`pack-growth.svg`,"광고 건너뛰기":H+`pack-adskip.svg`,"평생 사원증":H+`pass-life.svg`,"보석 한 줌":H+`gem-1.svg`,"보석 한 통":H+`gem-3.svg`,"보석 한 상자":H+`gem-6.svg`};const E={gem:U+`p/gem.webp`,gold:U+`p/coin.webp`,m5:H+`it-m5.webp`,m30:H+`it-m30.webp`,m120:H+`it-m120.webp`,m480:H+`it-m480.webp`,badge:U+`p/badge-obj.webp`,plate:U+`p/stamp-obj.webp`};const D=e=>{if(T[e.name])return`<img src="${T[e.name]}" alt="${p(e.name)}">`;return o.good(e.name)};const O=e=>E[e]?`<img src="${E[e]}" alt="">`:o.IT[e]?`<img src="cut/ui/${o.IT[e]}.webp" alt="">`:`<img src="${U}p/gem.webp" alt="">`;const k=e=>{if(!e)return;const t=document.body.offsetHeight||844;e.classList.toggle(`psh-sm`,t<=720);e.classList.toggle(`psh-lg`,t>=880)};const A=e=>{if(e?.parentElement===document.body)e.classList.remove(`k-pg`);window.SHEETB?.shopEnhance?.(e)};let j=null;let M=1;let N=-1;let P=`machine`;let F=0;let I=0;let L=0;let R=0;const ne=()=>{const e=!i.free?1:0;const t=!i.freeAd?1:0;const n=e+t;const r=n===0?H+`clerk-wave.webp`:e?H+`clerk-gift.webp`:H+`clerk-wow.webp`;const a=n===0?`내일 또 놓아 둘게요`:e?`커피 식기 전에 챙겨요!`:`광고로 한 번 더 챙겨요!`;const o=y?.tk?.m30||1;const s=y?.gem||5;return`<section class="psh-counter" aria-label="오늘 공짜 간식">
      <div class="psh-clerk"><img src="${r}" alt="매점 점원"></div>
      <div class="psh-free-main">
        <div class="psh-free-top">
          <span class="psh-say">${a}</span>
          <span class="psh-free-cnt">남음 ${n}/2</span>
        </div>
        <div class="psh-free-row">
          <div class="psh-free-tiles s-my">
            <div class="psh-rtile cream"><img src="${E.m30}" alt="아이스 아메리카노"><b>x${o}</b></div>
            <div class="psh-rtile sky"><img src="${E.gem}" alt="다이아"><b>x${s}</b></div>
          </div>
          <div class="psh-free-acts">
            ${e?`<button type="button" class="l-btn mid mint psh-free-btn" data-free="1">받기<em class="l-dot">1</em></button>`:`<button type="button" class="l-btn mid off psh-free-btn" disabled>완료</button>`}
            ${t?`<button type="button" class="l-btn sm yellow psh-ad-btn" data-free-ad="1"><span class="psh-ad-top"><img src="${H}ic-play.svg" alt="">한 번 더</span><small>1/1</small></button>`:`<button type="button" class="l-btn sm off psh-ad-btn" disabled><span class="psh-ad-top"><img src="${H}ic-play.svg" alt="">한 번 더</span><small>0/1</small></button>`}
          </div>
        </div>
      </div>
    </section>`};const re=()=>{const e=window.SKINBOX;if(!e)return``;const t=typeof e.featured===`function`?e.featured():e.banner||e.current||e;const n=t?.bannerName||`이달의 스킨 상자`;const r=t?.name||`이달의 대표 스킨`;const i=t?.grade||`SSS`;const a=typeof t?.equipIdx===`number`?t.equipIdx:8;const o=t?.art||H+`skin-feat.webp`;const s=t?.statLine||`보유 효과 + 특별 능력`;const c=t?.pityLine||`확률 · 천장 100% 공개`;const l=t?.endDate||``;const u=window.GR?.badge?GR.badge(a,{pill:true}):`<span class="l-tape coral">${p(i)}</span>`;return`<section class="psh-sec" aria-label="이달의 스킨 상자 진열창">
      <div class="psh-sec-hd">
        <h2 class="l-tape coral">${p(n)}</h2>
        <button type="button" class="psh-sec-link" data-skin-open="box">옷장 상자 →</button>
      </div>
      <div class="psh-skin-door">
        <div class="psh-skin-char"><img src="${p(o)}" alt="${p(r)}"></div>
        <div class="psh-skin-info">
          <div class="psh-skin-top">${u}${l?`<span class="psh-skin-date">${p(l)}</span>`:``}</div>
          <h3 class="psh-skin-name">${p(r)}</h3>
          <span class="psh-skin-stat">${p(s)}</span>
          <span class="psh-skin-pity">${p(c)}</span>
          <div class="psh-skin-acts">
            <button type="button" class="l-btn mid mint psh-skin-go" data-skin-open="box">상자 보러 가기</button>
            <button type="button" class="l-btn sm psh-skin-odds" data-skin-open="odds">확률</button>
          </div>
        </div>
      </div>
    </section>`};const z=()=>{const e=i.lim?d(i.lim):`안 쓰기`;const t=i.lim?Math.min(1,i.spent/i.lim):0;const n=i.lim>0&&i.spent>=i.lim;return`<footer class="psh-foot-bar psh-receipt" aria-label="사내 매점 영수증">
      <div class="psh-rc-in">
        <div class="psh-rc-hd">
          <span class="psh-rc-brand">사내 매점 영수증</span>
          <span class="psh-rc-code" aria-hidden="true"></span>
        </div>
        <div class="psh-rc-rows">
          <div class="psh-rc-row"><span>이번 달 쓴 돈</span><b class="${n?`over`:``}">${d(i.spent)}</b></div>
          <div class="psh-rc-row"><span>한 달 한도</span><b>${e}</b></div>
          <div class="l-bar ${!i.lim||n?`coral`:`mint`} thin" style="--v:${t}"></div>
        </div>
        <div class="psh-foot-links">
          <button type="button" class="l-btn sm" data-lim="1">한도 바꾸기</button>
          <button type="button" class="l-btn sm" data-promise="1">매점 약속</button>
          <button type="button" class="l-btn sm mint" data-go-cat="4">확률 보기</button>
        </div>
        <p class="psh-foot-fine">부가세 포함 · 상품마다 다이아 값어치 비교</p>
      </div>
    </footer>`};const B=(e,t={})=>{if(!e)return``;const n=t.tone||`mint`;const r=t.btnTone||`mint`;const i=!!t.disabled;const a=t.btnLabel||d(e.priceKrw);const o=t.title||e.name;return`<button type="button" class="psh-card t-${n}" data-buy="${p(e.name)}">
      ${t.tag?`<span class="l-tape ${t.tagTone||`mint`} psh-card-tag">${t.tag}</span>`:``}
      <div class="psh-card-art">
        ${D(e)}
        ${t.qty?`<span class="psh-art-qty">${t.qty}</span>`:``}
      </div>
      <h3 class="psh-card-name">${o}${t.isNew?`<i class="s-new">새로</i>`:``}</h3>
      ${t.sub?`<p class="psh-card-meta">${t.sub}</p>`:``}
      <span class="l-btn mid ${i?`off`:r} psh-price-btn">${a}</span>
    </button>`};const V={1:{nm:`멤버십`,tone:`mint`,tape:`mint`,art:`cut/ui/goods-3/2.webp`,say:`2배속 · 다이아 30 + 광고 건너뛰기`},2:{nm:`골드 멤버십`,tone:`orange`,tape:`orange`,art:`cut/ui/goods-3/4.webp`,say:`2배속 · 다이아 60 + 광고 건너뛰기`}};const ie=()=>{if(!window.PASS?.quote||!x())return``;const e=PASS.tier(),t=PASS.remDays();const n=n=>{const r=PASS.quote(n),i=PASS.CFG.tiers[n],a=V[n];const o=r.ok?d(r.payableWon):e===n?`${t}일 남음`:`이용 중`;const s=e===n?`이용 중 ${t}일`:a.nm;const c=r.ok&&r.kind===`extend`?`${r.addDays}일 더 이어 쓰기`:r.ok&&r.creditWon>0?`쓰던 멤버십 ${d(r.creditWon)} 뺀 값`:a.say;return`<button type="button" class="psh-tk t${n}" ${r.ok?`data-pass-open="${n}"`:`data-go-cat="2"`} aria-label="30일 ${a.nm} ${i.maxSpeed}배속 ${o}">
        <span class="l-tape ${a.tape} psh-tk-nm">${s}</span>
        <span class="psh-tk-art"><img src="${a.art}" alt=""></span>
        <b class="psh-tk-x">${i.maxSpeed}배속</b>
        <span class="psh-tk-say">${c}</span>
        <span class="l-btn mid ${r.ok?a.tone:`off`} psh-price-btn">${o}</span>
      </button>`};return`<section class="psh-sec" aria-label="30일 멤버십">
      <div class="psh-sec-hd">
        <h2 class="l-tape">멤버십 · 30일</h2>
        <button type="button" class="psh-sec-link" data-go-cat="2">자세히 →</button>
      </div>
      <div class="psh-shelf psh-duo-shelf">
        <div class="psh-duo" style="grid-template-columns:1fr">${n(2)}</div>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
    </section>`};const t=()=>{const e=w(`첫 출근`);const t=w(`기계 성장`);const n=w(`승진`);const r=w(`단축권`);const i=x()?w(`평생`):null;const a=v(`보석 한 통`);const o=t?t.steps.filter(([e])=>e<=WORK.step()).reduce((e,t)=>e+t[1],0):0;const s=e?Math.round((e.min||0)/60):15;const c=e?`<section class="psh-sec" aria-label="대표 상품">
      <div class="psh-shelf">
        <button type="button" class="psh-hero-card" data-buy="${p(e.name)}">
          <div class="psh-hero-top">
            <h3 class="psh-hero-name">${e.name}</h3>
            <span class="l-tape mint">1번만</span>
          </div>
          <div class="psh-hero-stage">
            <div class="psh-hero-art">
              ${D(e)}
              <span class="psh-hero-big">+${s}<small>시간</small></span>
            </div>
            <div class="psh-hero-right">
              <div class="psh-hero-loot">
                <div class="psh-rtile sky"><img src="${E.gem}" alt="다이아"><b>x${f(e.now)}</b></div>
                <div class="psh-rtile cream"><img src="${E.m30}" alt="커피"><b>x${e.tk.m30||0}</b></div>
                <div class="psh-rtile cream"><img src="${E.m120}" alt="음료"><b>x${e.tk.m120||0}</b></div>
                <div class="psh-rtile cream"><img src="${E.badge}" alt="사원증"><b>x1</b></div>
              </div>
              <span class="l-btn mid orange psh-hero-buy">${d(e.priceKrw)}</span>
            </div>
          </div>
        </button>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
    </section>`:``;const l=t?B(t,{tone:`cream`,btnTone:`mint`,title:`기계 성장`,qty:`x${f(t.gem)}`,sub:`지금 ${f(o)} · 더 ${f(t.gem-o)}`}):``;const u=B(n,{title:`승진 축하`,tone:`cream`,btnTone:`mint`,sub:WORD2(`다이아 + 단축권 ${mm(n?.min||0)}`),qty:`x${f(n?.now)}`,isNew:S.r>0&&N<S.r});const m=[B(r,{tone:`mint`,btnTone:`mint`,qty:mm(r?.min||0)}),B(a,{tone:`std`,btnTone:`mint`,qty:`x${f(a?.gem)}`}),B(i,{tone:`std`,btnTone:`mint`,qty:`x${f(i?.now)}+`})].filter(Boolean);const h=`<section class="psh-sec" aria-label="꾸러미 선반">
      <div class="psh-sec-hd">
        <h2 class="l-tape mint">꾸러미 선반</h2>
        <button type="button" class="psh-sec-link" data-go-cat="3">다이아 창고 →</button>
      </div>
      <div class="psh-shelf">
        <div class="psh-grid-2">${l}${u}</div>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
      <div class="psh-shelf">
        <div class="psh-grid-${m.length===3?3:2}">${m.join(``)}</div>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
    </section>`;return ne()+re()+c+ie()+h+z()};const n=()=>{const e=v(`단축권`);const t=v(`광고`);const n=x();const r=WORD2(`<section class="psh-my-tk" aria-label="내 단축권">
      ${a.map(e=>`<div class="psh-tk-slot" aria-label="${e.name}">${O(e.id)}<span>${nf(S.tk[e.id])}</span></div>`).join(``)}
    </section>`);if(!n){const n=window.OPEN?.why?.(`speed_pass`);const i=`기본 1배속 · 멤버십으로 2배속`;const a=window.SPEED?.FREE_MAX??1;const o=(window.SPEED?.SET?.speeds||[]).filter(e=>e.n>a);const s=Math.round((e?.min||0)/60);const c=e?`<section class="psh-sec" aria-label="시간 단축 꾸러미">
        <div class="psh-sec-hd">
          <h2 class="l-tape mint">시간 단축 꾸러미</h2>
          <span class="psh-sec-sub">주 1번 입고</span>
        </div>
        <div class="psh-shelf">
          <button type="button" class="psh-hero-card psh-time-hero" data-buy="${p(e.name)}">
            <div class="psh-hero-top">
              <h3 class="psh-hero-name">${e.name}</h3>
              <span class="l-tape mint">주 1번</span>
            </div>
            <div class="psh-hero-stage">
              <div class="psh-hero-art">
                ${D(e)}
                <span class="psh-hero-big">+${s}<small>시간</small></span>
              </div>
              <div class="psh-hero-right">
                <div class="psh-hero-loot n3">
                  <div class="psh-rtile cream"><img src="${E.m30}" alt="아이스 아메리카노"><b>x${e.tk.m30||0}</b></div>
                  <div class="psh-rtile sky"><img src="${E.m120}" alt="에너지 음료"><b>x${e.tk.m120||0}</b></div>
                  <div class="psh-rtile cream"><img src="${E.m480}" alt="퀵서비스"><b>x${e.tk.m480||0}</b></div>
                </div>
                <span class="l-btn mid orange psh-hero-buy">${d(e.priceKrw)}</span>
              </div>
            </div>
          </button>
          <div class="psh-plank" aria-hidden="true"></div>
        </div>
      </section>`:``;const l=t?`<button type="button" class="psh-ad-soon" data-buy="${p(t.name)}">
        <div class="psh-ad-soon-art">${D(t)}</div>
        <div class="psh-ad-soon-tx">
          <b>${t.name}</b>
          <span>하루 ${D8.adMax+2}번 · 광고가 붙은 뒤에 열려요</span>
        </div>
        <span class="l-tape white">준비 중</span>
      </button>`:``;const u=`<section class="psh-sec psh-soon-sec" aria-label="사원이 되면 들어오는 배속 상품">
        <div class="psh-sec-hd">
          <h2 class="l-tape orange">사원이 되면 들어와요</h2>
          <button type="button" class="psh-sec-link" data-open-sched="speed_pass">일정표 →</button>
        </div>
        <div class="psh-shelf psh-soon-shelf">
          <div class="psh-soon-clerk-row">
            <img class="psh-soon-clerk" src="${H}clerk-wow.webp" alt="매점 아저씨">
            <div class="psh-soon-say-box">
              <span class="psh-say">기본은 1배속이에요. 멤버십이 있으면 더 빠르게 볼 수 있어요!</span>
              <p class="psh-soon-gift"><b>${p(i)}</b></p>
            </div>
          </div>
          <div class="psh-soon-sp-grid" style="--n:${o.length||4}">
            ${o.map(e=>`<div class="psh-soon-sp s${e.n}">
              <div class="psh-soon-sp-pic"><img src="${e.art}" alt="${e.n}배속"></div>
              <b>${e.n}배속</b>
              <small>${e.name}</small>
            </div>`).join(``)}
          </div>
          <div class="psh-plank" aria-hidden="true"></div>
        </div>
      </section>`;return r+c+u+l+z()}const i=window.SPEED?.shop?`<div class="psh-spd-shelf"><div class="s-spd" style="min-height:${SPEED.h}px"></div><div class="psh-plank" aria-hidden="true"></div></div>`:``;const o=WORD2(`<section class="psh-sec" aria-label="단축권과 광고 패스">
      <div class="psh-sec-hd">
        <h2 class="l-tape mint">시간 단축 꾸러미</h2>
      </div>
      <div class="psh-shelf">
        <div class="psh-grid-2">
          ${B(e,{tone:`cream`,btnTone:`mint`,tag:`주 1번`,tagTone:`mint`,qty:`+${Math.round((e.min||0)/60)}시간`,sub:`모두 ${mm(e.min)}`})}
          ${B(t,{tone:`std`,btnTone:`off`,disabled:true,tag:`준비 중`,tagTone:`white`,qty:`하루 ${D8.adMax+2}번`,sub:`평생 광고 생략`,btnLabel:`광고가 붙은 뒤에`})}
        </div>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
    </section>`);return r+i+o+z()};const r=()=>{if(!x()){const e=window.OPEN?.why?.(`speed_pass`);const t=Math.round((e?.selfPct||0)*100);const n=e?.needText||`사원 승진 필요 (수습 → 사원)`;const r=`기본 1배속 · 멤버십으로 2배속`;const i=window.PASS?.CFG?.tiers||{1:{maxSpeed:2,dailyGem:30,holdHours:2,adSkip:false},2:{maxSpeed:2,dailyGem:60,holdHours:4,adSkip:true}};const a=e=>{const t=i[e],n=V[e];return`<div class="psh-tk t${e} psh-tk-soon">
          <span class="l-tape ${n.tape} psh-tk-nm">${n.nm}</span>
          <span class="psh-tk-art"><img src="${n.art}" alt="30일 ${n.nm}"></span>
          <b class="psh-tk-x">${t.maxSpeed}배속</b>
          <span class="psh-tk-say">${n.say}</span>
          <span class="psh-soon-tag">사원이 되면 들어와요</span>
        </div>`};return`<section class="psh-counter psh-soon-counter" aria-label="사원증 입고 안내">
          <div class="psh-clerk"><img src="${H}clerk-gift.webp" alt="매점 아저씨"></div>
          <div class="psh-free-main">
            <div class="psh-free-top">
              <span class="psh-say">사원 달고 오면 바로 발급해요!</span>
              <span class="psh-free-cnt">1F 로비</span>
            </div>
            <div class="psh-soon-prog">
              <div class="psh-soon-prog-tx"><span>${p(n)}</span><b>${e?.selfCur||0}/${e?.selfNeed||1}</b></div>
              <div class="l-bar orange thin" style="--v:${e?.selfPct||0}"></div>
            </div>
            <p class="psh-soon-gift"><b>${p(r)}</b></p>
          </div>
        </section>
        <section class="psh-sec" aria-label="사원이 되면 들어오는 멤버십">
          <div class="psh-sec-hd">
            <h2 class="l-tape orange">사원이 되면 열려요 · 멤버십</h2>
            <span class="psh-sec-sub">30일 · 자동 결제 없음</span>
          </div>
          <div class="psh-shelf psh-duo-shelf">
            <div class="psh-duo" style="grid-template-columns:1fr">${a(2)}</div>
            <div class="psh-plank" aria-hidden="true"></div>
          </div>
          <button type="button" class="l-btn mid mint psh-sched-btn" data-open-sched="speed_pass">회사 일정표 보기</button>
        </section>
        ${z()}`}const e=v(`평생`);const t=window.PASS?.cardHtml?PASS.cardHtml():``;const n=e&&i.own?.[e.name]?WORD2(`<section class="psh-sec" aria-label="평생 사원증">
      <button type="button" class="psh-life-card" data-buy="${p(e.name)}">
        <div class="psh-life-art">${D(e)}</div>
        <div class="psh-life-info">
          <div class="psh-life-hd">
            <b>${e.name}</b>
            <span class="l-tape orange">영구</span>
          </div>
          <p>바로 다이아 ${f(e.now)} · 매일 ${e.daily}개 평생<br>자동 뽑기 조건도 3칸 늘어요</p>
          <span class="l-btn mid orange psh-life-buy">${d(e.priceKrw)}</span>
        </div>
      </button>
    </section>`):``;return t+n+z()};const ae=e=>{const t=new Date(e);return`${t.getMonth()+1}월 ${t.getDate()}일`};const oe=`속도만 빨라지고 싸움 결과와 보상은 같아요`;function se(){PASS.sync(1);const e=PASS.tier(),t=PASS.remDays(),n=PASS.state,r=PASS.dailyLeft();const i=r&&e&&r<PASS.CFG.tiers[e].dailyGem;const a=(e,t,n,r=``)=>`<li class="${r}"><img src="${e}" alt=""><span><b>${t}</b><small>${n}</small></span></li>`;const o=t=>{const n=PASS.CFG.tiers[t],r=V[t],i=PASS.quote(t);const o=!i.ok?``:i.kind===`extend`?`30일 이어 붙이기`:``;const s=i.ok?`<button type="button" class="l-btn mid ${r.tone} psh-ps-buy" data-pass-open="${t}">${d(i.payableWon)}</button>`:`<button type="button" class="l-btn mid off psh-ps-buy" disabled>${t<e?`이용 중`:`최대 ${PASS.CFG.maxDays}일`}</button>`;return`<div class="psh-ps-col t${t}${e===t?` now`:``}">
        <span class="l-tape ${r.tape} psh-tk-nm">${r.nm}${e===t?` · 이용 중`:``}</span>
        <div class="psh-ps-art"><img src="${r.art}" alt=""></div>
        <div class="psh-ps-x"><b>${n.maxSpeed}배속</b><small>30일 무제한</small></div>
        <ul class="psh-ps-perks">
          ${a(E.gem,`매일 ${n.dailyGem}개`,`다이아 모두 ${f(n.dailyGem*30)}개`)}
          ${a(H+`ic-away.svg`,`+${n.holdHours}시간`,`휴식 보상 보관`)}
          ${n.adSkip?a(H+`ic-adskip.svg`,`광고 없이`,`보상만 바로`):a(H+`ic-adskip.svg`,`광고 보기`,`건너뛰기 없음`,`no`)}
        </ul>
        <span class="psh-ps-sub">${o}</span>
        ${s}
      </div>`};const s=e?`<div class="psh-ps-now l-dark t${e}">
        <img src="${V[e].art}" alt="">
        <div><b>${V[e].nm} ${t}일 남음</b><span>${ae(n.endAt)}에 끝나요${n.queued?` · 뒤에 일반 ${n.queued.days}일`:``}</span></div>
        ${r?`<button type="button" class="l-btn mid mint" data-pass-claim="1">${i?`더 +${r}`:`+${r}`}<img src="${U}i-gem.svg" alt="다이아 받기"></button>`:`<em>오늘 받음</em>`}
      </div>`:``;const c=``;return`<section class="ps-card psh-ps" aria-label="30일 멤버십">
      ${s}
      ${n.tampered?`<p class="psh-ps-note"><b>기기 시계가 뒤로 돌아가 있어요.</b> 마지막 확인 시각으로 계산해요.</p>`:``}
      <div class="psh-ps-cols" style="grid-template-columns:1fr">${o(2)}</div>
      ${c}
      <p class="psh-ps-note"><b>멤버십은 30일 뒤 끝 · 다시 결제되지 않아요</b><br>${oe}<br>시험판이라 돈은 나가지 않아요</p>
    </section>`}function ce(e=2){return window.PBUY?.buyPass?.(e)}function le(e){window.PASS?.showReveal?.(e)}const ue=()=>{const e=g.filter(e=>e.name.startsWith(`보석 한`));const t=v(`기계 성장`);const n=t?t.steps.filter(([e])=>e<=WORK.step()).reduce((e,t)=>e+t[1],0):0;const r=Math.max(0,S.gem-i.bought.gem);const a=`<section class="psh-counter psh-gem-counter" aria-label="다이아 보유 현황">
      <div class="psh-clerk"><img src="${H}clerk-wow.webp" alt="매점 아저씨"></div>
      <div class="psh-gem-c-main">
        <span class="psh-say">다이아 1개 = ${Math.round(c)}분 단축!</span>
        <div class="psh-gem-c-pills">
          <span class="psh-gem-pill">받은 다이아 <strong>${f(r)}</strong></span>
          <span class="psh-gem-pill paid">산 다이아 <strong>${f(i.bought.gem)}</strong></span>
        </div>
      </div>
    </section>`;const o=e.slice(0,-1);const s=e.at(-1);const l=e=>Math.max(0,e.gem-Math.round(e.priceKrw/100*_));const u=`<section class="psh-sec psh-gems-sec" aria-label="다이아 진열대">
      <div class="psh-sec-hd">
        <h2 class="l-tape orange">다이아 창고</h2>
        <span class="psh-sec-sub">클수록 덤이 커져요</span>
      </div>
      <div class="psh-shelf psh-gem-duo-shelf">
        <div class="psh-gem-duo">
          ${o.map((e,t)=>{const n=l(e);const r=t>0;return`<button type="button" class="psh-gem-card ${r?`t2`:`t1`}" data-buy="${p(e.name)}">
              ${n>0?`<span class="l-tape mint psh-gem-top-tag">+${f(n)} 덤</span>`:`<span class="l-tape white psh-gem-top-tag">가볍게</span>`}
              <div class="psh-gem-art">
                ${D(e)}
                <span class="psh-gem-qty">x${f(e.gem)}</span>
              </div>
              <h3 class="psh-card-name">${e.name}</h3>
              <span class="l-btn mid mint psh-price-btn">${d(e.priceKrw)}</span>
            </button>`}).join(``)}
        </div>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
      ${s?`<div class="psh-shelf psh-gem-flag-shelf">
        <button type="button" class="psh-gem-flagship" data-buy="${p(s.name)}">
          <span class="l-tape orange psh-flag-ribbon">가장 큰 더미</span>
          <div class="psh-gem-flag-art">
            ${l(s)>0?`<span class="psh-gem-bonus hot">+${f(l(s))} 덤</span>`:``}
            ${D(s)}
          </div>
          <div class="psh-gem-flag-info">
            <h3 class="psh-gem-flag-name">${s.name}</h3>
            <div class="psh-gem-flag-qty">x${f(s.gem)}</div>
            <p class="psh-gem-flag-sub">기본 ${f(s.gem-l(s))} + 덤 ${f(l(s))}개</p>
            <span class="l-btn mid orange psh-price-btn">${d(s.priceKrw)}</span>
          </div>
        </button>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>`:``}
    </section>`;const m=t&&t.gem?Math.min(1,n/t.gem):0;const h=t?WORD2(`<section class="psh-sec psh-grow-sec" aria-label="기계 성장 보너스">
      <div class="psh-sec-hd">
        <h2 class="l-tape mint">기계 성장 보너스</h2>
        <button type="button" class="psh-sec-link" data-go-cat="4">기계 확률 보기 →</button>
      </div>
      <div class="psh-shelf">
        <button type="button" class="psh-hero-card psh-grow-card" data-buy="${p(t.name)}">
          <div class="psh-hero-top">
            <h3 class="psh-hero-name">${t.name}</h3>
            <span class="l-tape mint">총 ${f(t.gem)}개</span>
          </div>
          <div class="psh-hero-stage">
            <div class="psh-hero-art">${D(t)}</div>
            <div class="psh-hero-right">
              <div class="psh-grow-stat">
                <span>지금 바로 <b>${f(n)}개</b> · 앞으로 <b>${f(t.gem-n)}개</b></span>
                <div class="l-bar mint thin" style="--v:${Math.max(.04,m)}"></div>
              </div>
              <span class="l-btn mid mint psh-hero-buy">${d(t.priceKrw)}</span>
            </div>
          </div>
        </button>
        <div class="psh-plank" aria-hidden="true"></div>
      </div>
    </section>`):``;return a+u+h+z()};const G=e=>{const t=e.reduce((e,t)=>e+t,0);if(Math.abs(t-100)>1e-6)return e.map(e=>Math.round(e*1e3));const n=e.map(e=>e*1e3);const r=n.map(e=>Math.floor(e+1e-7));n.map((e,t)=>[e-r[t],t]).sort((e,t)=>t[0]-e[0]).slice(0,1e5-r.reduce((e,t)=>e+t,0)).forEach(([,e])=>r[e]++);return r};const K=e=>(e/1e3).toFixed(3)+`%`;const de=()=>{const e=D8.machine;const t=Math.max(1,Math.min(e.length,F||WORK.step()||1));F=t;const n=e.find(e=>e.level===t)||e[0];const r=window.ODDS?.calc?ODDS.calc(n.odds,n.pity):{total:n.odds};const i=G(n.odds);const a=G(r.total);const o=!!n.pity;const s=D8.grades;const c=s.map((e,t)=>({g:e,t,b:i[t],tot:a[t],raw:r.total[t]})).filter(e=>n.odds[e.t]>0).reverse();const l=s.map((t,n)=>({g:t,t:n,first:e.find(e=>e.odds[n]>0)?.level||99})).filter(e=>e.first>t).reverse();const u=a.reduce((e,t)=>e+t,0);const d=i.reduce((e,t)=>e+t,0);const m=n.pity?`${s[n.pity.grade].name} 이상 ${f(n.pity.every)}번 확정${t===WORK.step()?` · 지금 ${f(Math.min(S.pityN||0,n.pity.every-1))}/${f(n.pity.every)}`:``}`:`5단계부터 확정 열림`;const h=e=>window.GR?.badge?GR.badge(e,{pill:true,size:`sm`}):`<span class="l-tape">${p(s[e].short||s[e].name)}</span>`;return WORD2(`<div class="psh-lv-bar">
        <div>
          <b>기계 ${t}단계${t===WORK.step()?` (내 단계)`:``}</b>
          <small>${m}</small>
        </div>
        <div class="psh-lv-ctrl">
          <button type="button" class="l-btn sm" data-om="-1" ${t<=1?`disabled`:``}>-1</button>
          <button type="button" class="l-btn sm mint" data-om="1" ${t>=e.length?`disabled`:``}>+1</button>
        </div>
      </div>
      <section class="psh-odds-card" aria-label="기계 등급별 확률">
        <div class="psh-odds-hd">
          <h3 class="l-tape mint">${o?`확정까지 더한 확률`:`기본 확률`}</h3>
          <small>${SLOT.length}칸 모두 같아요</small>
        </div>
        ${c.map(e=>`
          <div class="psh-odds-row" data-grade-idx="${e.t}">
            <div>${h(e.t)}</div>
            <div class="l-bar ${e.t>=6?`orange`:`mint`} thin" style="--v:${Math.max(.03,e.raw/100)}"></div>
            <div>
              <span class="psh-odds-pct">${K(e.tot)}</span>
              ${o&&e.tot!==e.b?`<small class="psh-odds-sub">기본 ${K(e.b)}</small>`:``}
            </div>
          </div>
        `).join(``)}
        <div class="psh-odds-sum">
          <span>전체 합계 (기본 ${K(d)})</span>
          <b>${K(u)}</b>
        </div>
        ${l.length?`<div class="psh-odds-lock-row">${l.map(e=>`<span class="psh-odds-lock-chip">${h(e.t)}<span>${e.first}단계~</span></span>`).join(``)}</div>`:``}
        <button type="button" class="l-btn sm mint psh-odds-open-btn" data-open-odds="${t}">장비별 개별 확률 자세히 보기</button>
      </section>`)};const et=()=>{const e=window.SKD?.copier;if(!e||!window.SKILL){return WORD2(`<section class="psh-odds-card"><p class="psh-foot-fine">비법 복사기 자료를 불러오지 못했어요.</p></section>`)}const t=e.levels.length;const n=SKILL.lvOf();const r=Math.max(1,Math.min(t,I||n||1));I=r;const i=e.levels[r-1];const a=SKILL.odds(r);const o=G(a);const s=SKILL.effAll?SKILL.effAll(r):{};const c=SKD.grades;const l=c.map((e,t)=>SKD.skills.filter(e=>e.g===t).length);const u=c.map((e,t)=>({g:e,idx:t,kb:o[t],raw:a[t],eff:s[t]?s[t]*100:0,n:l[t]})).filter(e=>e.raw>0).reverse();const d=o.reduce((e,t)=>e+t,0);const m=Object.entries(SKILL.PITY||{}).filter(([e])=>a[+e]>0);const h=m.length?m.map(([e,t])=>`${c[+e].name} ${f(t)}장`).join(` · `):`높은 등급이 열리면 천장 표시`;const g=e=>window.GR?.badge?GR.badge(e,{pill:true,size:`sm`}):`<span class="l-tape">${p(c[e].name)}</span>`;return WORD2(`<div class="psh-lv-bar">
        <div>
          <b>비법 복사기 ${r}단계${r===n?` (내 단계)`:``}</b>
          <small>복사 ${f(i.from)}장부터 이 확률이에요</small>
        </div>
        <div class="psh-lv-ctrl">
          <button type="button" class="l-btn sm" data-oc="-1" ${r<=1?`disabled`:``}>-1</button>
          <button type="button" class="l-btn sm mint" data-oc="1" ${r>=t?`disabled`:``}>+1</button>
        </div>
      </div>
      <div class="psh-pity-strip">
        <span>등급별 확정</span>
        <b>${h}</b>
      </div>
      <section class="psh-odds-card" aria-label="복사기 등급별 확률">
        <div class="psh-odds-hd">
          <h3 class="l-tape mint">기본 확률</h3>
          <small>같은 등급은 똑같이 나와요</small>
        </div>
        ${u.map(e=>`
          <div class="psh-odds-row" data-copier-grade="${e.idx}">
            <div>${g(e.idx)}</div>
            <div class="l-bar ${e.idx>=6?`orange`:`mint`} thin" style="--v:${Math.max(.03,e.raw/100)}"></div>
            <div>
              <span class="psh-odds-pct">${K(e.kb)}</span>
              <small class="psh-odds-sub">${e.n}종${e.eff?` · 확정 ${e.eff.toFixed(2)}%`:``}</small>
            </div>
          </div>
        `).join(``)}
        <div class="psh-odds-sum">
          <span>전체 기본 확률 합계</span>
          <b>${K(d)}</b>
        </div>
      </section>`)};const tt=()=>{const e=D8.enhance||[];const t=Math.round((D8.enhPlus||.15)*100);const n=Math.round((D8.enhBack||.5)*100);const r=e.filter(e=>e.rate<1);const i=e.filter(e=>e.rate>=1);const a=i.length?`+${i[0].step}~+${i.at(-1).step}`:`+1~+10`;return`<div class="psh-pity-strip">
        <span>재수강 보정 · 파괴 없음</span>
        <b>실패마다 +${t}%p · 재료 ${n}% 반환</b>
      </div>
      <section class="psh-odds-card" aria-label="장비 연수 수료율">
        <div class="psh-odds-hd">
          <h3 class="l-tape orange">장비 연수 수료율</h3>
          <small>${a}은 100%</small>
        </div>
        ${r.map(e=>`
          <div class="psh-odds-row" data-enh-step="${e.step}">
            <span class="l-tape ${e.rate>=.8?`mint`:e.rate>=.6?`orange`:`coral`}">+${e.step}</span>
            <div class="l-bar ${e.rate>=.8?`mint`:`orange`} thin" style="--v:${e.rate}"></div>
            <div>
              <span class="psh-odds-pct">${Math.round(e.rate*100)}%</span>
              <small class="psh-odds-sub">최대 ${e.maxTry}번 확정</small>
            </div>
          </div>
        `).join(``)}
        <div class="psh-odds-sum">
          <span>실패 시 장비 유지 · 재료 ${n}% 환급</span>
          <b>파괴 없음</b>
        </div>
      </section>`};const nt=()=>{const e=WORD2(`<div class="psh-odds-tabs" role="tablist" aria-label="확률 종류">
      <button type="button" class="psh-odds-tab ${P===`machine`?`on`:``}" data-osub="machine">장비 기계</button>
      <button type="button" class="psh-odds-tab ${P===`copier`?`on`:``}" data-osub="copier">기술 복사기</button>
      <button type="button" class="psh-odds-tab ${P===`train`?`on`:``}" data-osub="train">장비 연수</button>
    </div>`);const t=P===`copier`?et():P===`train`?tt():de();return e+t+z()};const rt=[t,n,r,ue,nt];const it=[[`모음`,`<img src="${H}tab-rec.svg" alt="">`],[`시간`,`<img src="${H}tab-time.svg" alt="">`],[`멤버십`,`<img src="${H}tab-pass.svg" alt="">`],[`다이아`,`<img src="${H}tab-gem.svg" alt="">`],[`확률`,`<img src="${H}tab-odds.svg" alt="">`]];function q(e=0){if(window.FLAG24?.p7fix39!==false&&window.NOCAP?.on&&!window.G2DATA?.old){if(window.PARTS2?.def?.(`shop`)?.sh23)return window.PARTS2.go(`shop`);if(window.PDAY?.openTab)return window.PDAY.openTab(0);return}if(typeof e!==`number`||e<0||e>4)e=0;m();h();N=i.rankSeen;i.rankSeen=S.r;F=WORK.step()||1;I=window.SKILL?.lvOf?SKILL.lvOf():1;const t=performance.now();j=o.page({i:0,title:`사내 매점`,c:`#62463c`,c2:`#f6ecd7`,subs:it,sub:e,dot:e=>e===0&&!i.free||e===2&&!!window.PASS?.canClaimDaily?.(),help:$,head:()=>window.HONEST||window.STOPBY||window.PBUY?`<div class="psb-trial-bar" role="status">시험판: 모든 상품을 돈 없이 받아 볼 수 있어요</div>`:``,body:e=>rt[e](),on(e,n,r){k(r.el);if(window.GR){GR.wire(e);GR.observe(e)}act(e,`[data-free]`,()=>{const t=performance.now();if(i.free||t-L<320)return;L=t;i.free=true;S.gem+=y.gem;for(const e in y.tk)S.tk[e]+=y.tk[e];SND.fx(`coin`);r.re();ui();o.hop(e.querySelector(`.s-my`));toast(`커피 ${y.tk.m30||1}장과 다이아 ${y.gem}개를 받았어요`)});act(e,`[data-free-ad]`,()=>{const e=performance.now();if(i.freeAd||e-L<320)return;L=e;const t=()=>{if(i.freeAd)return;i.freeAd=true;S.gem+=y.gem;for(const e in y.tk)S.tk[e]+=y.tk[e];SND.fx(`coin`);ui();if(r.el.isConnected)r.re();toast(`광고 선물! 커피 ${y.tk.m30||1}장과 다이아 ${y.gem}개를 한 번 더 받았어요`)};if(window.FAKEAD)FAKEAD(t,`광고가 끝나면 커피 ${y.tk.m30||1}장과 다이아 ${y.gem}개를 받아요`);else t()});act(e,`[data-lim]`,()=>Q());act(e,`[data-promise]`,()=>$());act(e,`[data-go-cat]`,e=>r.go(+e.goCat));act(e,`[data-buy]`,e=>{if(performance.now()-t<180)return;const n=v(e.buy);if(n)Z(n)});act(e,`[data-skin-open]`,e=>{const t=window.SKINBOX;if(!t)return;if(e.skinOpen===`odds`&&typeof t.odds===`function`)t.odds();else if(typeof t.open===`function`)t.open(e.skinOpen===`odds`?`odds`:`box`)});act(e,`[data-osub]`,e=>{SND.fx(`tap`);P=e.osub;r.re()});act(e,`[data-om]`,e=>{SND.fx(`tap`);F=Math.max(1,Math.min(D8.machine.length,F+ +e.om));r.re()});act(e,`[data-oc]`,e=>{const t=window.SKD?.copier?.levels?.length||20;SND.fx(`tap`);I=Math.max(1,Math.min(t,I+ +e.oc));r.re()});act(e,`[data-open-odds]`,e=>{SND.fx(`tap`);window.ODDS?ODDS.open({level:+e.openOdds}):openMachine(1)});act(e,`[data-open-sched]`,e=>{SND.fx(`tap`);window.OPEN?.openSchedule?.(e.openSched||null)});const a=e.querySelector(`.s-spd`);if(a&&window.SPEED?.shop)SPEED.shop(a);window.PASS?.wireShop?.(e,r);window.PBUY?.decorateShop?.(e,n,r)}});j.el.classList.add(`pr`,`psh`);k(j.el);return j}const at=e=>{if(!e.min)return``;const t=a.reduce((e,t)=>e+S.tk[t.id]*t.min,0);const n=TM.list.filter(e=>e.cuttable);const r=n.reduce((e,t)=>e+TM.left(t)/6e4,0);const i=NX()&&!S.mach.ready&&!machT()?bulbGold()-S.gold:0;return n.length&&t>=r?WORD2(`<b>지금 가진 것으로 충분해요.</b> 단축권 ${mm(t)}어치가 있어요.`):i>0?`<b>골드가 먼저예요.</b> 다음 전구까지 골드가 ${nf(i)} 모자라요.`:n.length?``:WORD2(`<b>지금은 기다리는 일이 없어요.</b> 단축권 ${mm(t)}어치를 이미 가지고 있어요.`)};const ot=e=>{const t=[];if(e.steps){const t=e.steps.filter(([e])=>e<=WORK.step()).reduce((e,t)=>e+t[1],0);return[[`gem`,`사면 바로`,t],[`gem`,`앞으로 더`,e.gem-t]]}if(e.now)t.push([`gem`,e.daily?`바로`:`다이아`,e.now]);if(e.daily)t.push([`gem`,`매일`,e.daily]);for(const n of a)if(e.tk[n.id])t.push([n.id,mm(n.min),`${e.tk[n.id]}장`]);if(e.name.startsWith(`첫`))t.push([`badge`,`사원증 소품`,`1개`]);if(e.name.startsWith(`승진`))t.push([`plate`,`책상 명패`,`1개`]);return t};const J=()=>`이번 달 ${d(i.spent)} 썼어요 · 한도 ${d(i.lim)}`;const Y=e=>{e.close();toast(`아직 준비 중이에요.<br>돈은 나가지 않았어요.`)};const X=e=>{const t=performance.now();const n=o.pop({...e,on(n,r){k(n);e.on?.(n,r,t)}});n.el.classList.add(`sh-ask`,`pr`,`psh-pop`);A(n.el);k(n.el);return n};function Z(e){if(!e)return;if(window.PBUY?.buyShopGood)return PBUY.buyShopGood(e);if(typeof e===`string`){if(e===`월 사원증`){window.PASS?.openConfirm?.(1);return}e=v(e);if(!e)return}const t=C(e);if(t){OPEN.openLockSheet?.(t.id);return}SND.fx(`tap`);if(e.name.startsWith(`광고`)){const t=o.pop({title:e.name,html:`<div class="psh-buy-showcase"><div class="psh-buy-art">${D(e)}</div><div class="psh-buy-loot n1"><div class="psh-buy-chip"><img src="${H}ic-adskip.svg" alt=""><div class="psh-buy-chip-t"><b>하루 ${D8.adMax+2}번</b><small>평생 광고 생략</small></div></div></div></div><p class="psh-buy-warn"><b>아직 팔지 않아요.</b> 광고가 실제로 붙은 뒤에 열려요. 기계와 자리 비움 광고 하루 ${D8.adMax+2}번이고, 받는 양은 광고를 본 사람과 같아요. 배속 광고는 들어 있지 않아요.</p>`,foot:`<button type="button" class="l-btn mid white" data-ok="1">알겠어요</button>`,on:(e,t)=>{e.querySelector(`.k-foot2`)?.classList.add(`one`);act(e,`[data-ok]`,()=>t.close())}});t.el.classList.add(`pr`,`psh-pop`);A(t.el);k(t.el);return t}M=Math.max(1,S.r);const n=e.name.startsWith(`승진`);const r=e.name.startsWith(`다이아`);return X({title:()=>n?`${RK[M][0]} ${e.name}`:e.name,html:()=>{const t=ot(e);const r=ee(e);const a=at(e);const o=i.spent+e.priceKrw;const s=o>i.lim;const c=e.daily&&!e.days?`<div class="psh-buy-line"><span>덤</span><b>자동 뽑기 조건 +3칸</b></div>`:`<div class="psh-buy-line"><span>${e.min?`다이아 값어치`:`100원당 다이아`}</span><b>100원에 ${r.toFixed(1)}개${e.min?`어치`:``} (기준 ${_.toFixed(1)}개)</b></div>`;return`<div class="psh-buy-showcase">
            <div class="psh-buy-art">${D(e)}</div>
            <div class="psh-buy-loot n${t.length}">
              ${t.map(([e,t,n])=>`<div class="psh-buy-chip">${O(e)}<div class="psh-buy-chip-t"><b>${typeof n===`number`?f(n):n}</b><small>${t}</small></div></div>`).join(``)}
            </div>
          </div>
          ${n?`<div class="s-rk">${RK.slice(1).map((e,t)=>`<button type="button" data-r="${t+1}" class="${t+1===M?`on`:``} ${t+1>S.r?`lk`:``}">${e[0]}</button>`).join(``)}</div>`:``}
          ${e.steps?`<div class="s-st">${e.steps.map(([e,t])=>`<div class="${e<=WORK.step()?`on`:``}"><b>${t}</b><small>${e}단계</small></div>`).join(``)}</div>`:``}
          <div class="psh-buy-lines">
            ${c}
            <div class="psh-buy-line ${s?`over`:``}"><span>이번 달 쓴 돈</span><b>${d(i.spent)} → ${d(o)} · 한도 ${i.lim?d(i.lim):`안 쓰기`}</b></div>
          </div>
          ${a?`<p class="psh-buy-warn">${a}</p>`:``}`},foot:()=>{const t=i.spent+e.priceKrw>i.lim;const r=n&&M>S.r;return`<button type="button" class="l-btn mid white" data-n="1">그만두기</button>`+(r?`<button type="button" class="l-btn mid off" disabled>${o.i(RK[M][0])} 되면 열려요</button>`:t?`<button type="button" class="l-btn mid off" data-lim="1">한도를 넘어요</button>`:`<button type="button" class="l-btn mid orange" data-y="1">${d(e.priceKrw)}에 사기</button>`)},low:()=>`${te(e)} · 부가세까지 더한 값<br>${J()}<br>산 날부터 7일 안에 ${r?`쓰지 않은 만큼`:`쓰지 않았으면`} 취소할 수 있어요. ${l}`,on:(e,t,n)=>{act(e,`[data-n]`,()=>t.close());act(e,`[data-lim]`,()=>Q());act(e,`[data-r]`,e=>{M=+e.r;SND.fx(`tap`);t.re()});act(e,`[data-y]`,()=>{const e=performance.now();if(e-n<320||e-R<320)return;R=e;Y(t)})}})}function st(e){if(window.PBUY?.ask)return PBUY.ask(e);if(!e||!e.rows)return Z(e);return X({title:e.name,html:()=>{const t=i.spent+e.priceKrw;const n=t>i.lim;return`<div class="psh-buy-showcase">
            <div class="psh-buy-art">${e.art()}</div>
            <div class="psh-buy-loot n${e.rows.length}">
              ${e.rows.map(([e,t,n])=>`<div class="psh-buy-chip"><img src="${e}" alt=""><div class="psh-buy-chip-t"><b>${n}</b><small>${t}</small></div></div>`).join(``)}
            </div>
          </div>
          <div class="psh-buy-lines">
            <div class="psh-buy-line ${n?`over`:``}"><span>이번 달 쓴 돈</span><b>${d(i.spent)} → ${d(t)} · 한도 ${i.lim?d(i.lim):`안 쓰기`}</b></div>
          </div>
          ${e.note?`<p class="psh-buy-warn">${e.note}</p>`:``}`},foot:()=>{const t=i.spent+e.priceKrw>i.lim;return`<button type="button" class="l-btn mid white" data-n="1">그만두기</button>`+(t?`<button type="button" class="l-btn mid off" data-lim="1">한도를 넘어요</button>`:`<button type="button" class="l-btn mid orange" data-y="1">${e.yes||`${d(e.priceKrw)}에 사기`}</button>`)},low:()=>`부가세까지 더한 값 · ${J()}<br>${e.cancel} ${l}`,on:(e,t,n)=>{act(e,`[data-n]`,()=>t.close());act(e,`[data-lim]`,()=>Q());act(e,`[data-y]`,()=>{if(performance.now()-n<320)return;Y(t)})}})}function Q(){SND.fx(`tap`);const e=o.pop({title:`이번 달 쓴 돈`,html:()=>{const e=i.lim?Math.min(1,i.spent/i.lim):0;return WORD2(`<div class="psh-lim-head"><b>${d(i.spent)}</b><span>${i.lim?`한도까지 ${d(Math.max(0,i.lim-i.spent))} 남았어요`:`아무것도 살 수 없어요`}</span></div>
          <div class="l-bar ${i.lim?`mint`:`coral`}" style="--v:${e}"><b>${i.lim?d(i.lim):`결제 잠금`}</b></div>
          <h3 class="l-tape orange" style="margin-top:12px">한 달 한도</h3>
          <div class="psh-lim-grid">${s.map(e=>`<button type="button" data-l="${e}" class="${e===i.lim?`on`:``}">${e?d(e):`안 쓰기`}</button>`).join(``)}</div>
          <p class="psh-foot-fine">지금까지 산 것: 다이아 ${f(i.bought.gem)}개, 단축권 ${a.reduce((e,t)=>e+i.bought[t.id],0)}장. 산 것은 기한이 없고 받은 것과 따로 세요.</p>`)},on:(e,t)=>{k(e);act(e,`[data-l]`,e=>{i.lim=+e.l;SND.fx(`tap`);t.re();j?.el.isConnected&&j.re();toast(i.lim?`한 달 한도를 ${d(i.lim)}으로 바꿨어요`:`이제 아무것도 살 수 없어요`)})}});e.el.classList.add(`pr`,`psh-pop`);A(e.el);k(e.el);return e}const ct=D8.machine.reduce((e,t)=>e+(t.bulbs||1)*Math.ceil(t.minutes/(t.bulbs||1)*D8.gemPerMin),0);const lt=e.max30||[22,38];function $(){SND.fx(`tap`);const e=window.SPEED?.SET;const t=e?e.capSec/60:0;const n=[[WORD2(`캡슐과 장비는 팔지 않아요`),`뽑기와 골드도 팔지 않아요. 기본은 1배속이에요. 멤버십이 있으면 더 빠르게 볼 수 있어요.`],[`돈으로 사는 것은 시간과 꾸밈이에요`,`기다림을 줄이거나 싸움을 빠르게 해요. 멤버십도 30일이 지나면 자동 결제되지 않아요.`],[`마감도 가짜 할인도 없어요`,`한 번 열린 물건은 계속 남아요. 저절로 뜨는 구매 창도 없어요.`],[`적힌 값이 마지막 값이에요`,`부가세까지 더한 값이에요.`],[`산 것은 사라지지 않아요`,WORD2(`산 다이아와 단축권은 기한이 없고, 받은 것과 따로 세요.`)],[`기계를 끝까지 올리는 기다림은 다이아 ${f(ct)}개어치예요`,`골드도 모아야 해서 ${D8.machine.length}단계는 다이아를 하루 ${D8.gemDayMax}개까지 써도 ${lt[0]}일째쯤, 돈을 안 써도 ${lt[1]}일째쯤이에요. 1배속으로만 싸웠을 때의 계산이에요.`],[`확률은 모두 보여 드려요`,`뽑기 확률, 복사기 확률, 연수 수료율은 실제 계산과 같은 표를 숫자로 보여 드려요.`]];const r=o.pop({title:`매점의 약속`,html:`<div class="psh-prom-list">${n.map(([e,t])=>`<div class="psh-prom-item"><b>${e}</b><p>${t}</p></div>`).join(``)}</div>`,foot:`<button type="button" class="l-btn mid mint" data-odds="1">지금 뽑기 확률 보기</button>`,on:(e,t)=>{k(e);e.querySelector(`.k-foot2`)?.classList.add(`one`);act(e,`[data-odds]`,()=>{t.close();if(j?.el.isConnected)j.go(4);else if(window.ODDS)ODDS.open();else openMachine(1)})}});r.el.classList.add(`pr`,`psh-pop`);A(r.el);k(r.el);return r}BUS.on(`boot`,()=>{m();h()});BUS.on(`day`,()=>{i.freeAd=false;if(j?.el.isConnected&&!o.top)j.re()});addEventListener(`resize`,()=>{if(j?.el.isConnected)k(j.el);if(o.top?.el.isConnected&&o.top.el.classList.contains(`psh-pop`))k(o.top.el)});openShop=q;window.openShop=q;window.SHOP2={ask:st,buy:e=>Z(typeof e===`string`?e:e),limit:Q,promise:$,re:()=>j?.el.isConnected&&j.re()};window.PSHOP={open:q,buy:Z,ask:st,limit:Q,promise:$,passCard:se,passAsk:ce,passWin:le,migrateLegacyPass:h,stripLegacyMonthlyPass:m,get page(){return j}}})();
};
window.__D23.rest[95]=()=>{
;(()=>{const e=[{"no":1,"id":`weekly_run`,"name":`이번 주 출근 (월~금 2분 판 · 첫 주 3일 · 기술 3택 · 금요일 보스)`,"short":`이번 주 출근`,"serverDay":1,"self":`즉시 (첫 주 3일)`,"selfRule":{"rank":0},"where":`출근 메인 큰 단추`,"door":`week`,"openGift":WORD2(`주급 봉투 3개`),"giftPay":null,"shopLockGoods":[],"icon":`p/paybag.webp`,"grade":`orange`,"floor":`1F 출근 로비`,"major":true,"benefit":`월요일부터 금요일까지 사건과 기술을 골라 보스를 넘어요`,"hint":`켜고 10초 안에 시작하는 월~금 출근길 한 판`,"needsServer":false},{"no":2,"id":`gear_draw`,"name":`장비 뽑기 12칸 (4→12 해금 · 12등급 · 확률표 · 확정)`,"short":`장비 뽑기`,"serverDay":1,"self":`수습 (첫 주 뒤 첫 뽑기)`,"selfRule":{"rank":0},"where":`하단 [뽑기] 탭`,"door":`draw`,"openGift":`첫 4뽑기 빈칸 보장`,"giftPay":null,"shopLockGoods":[],"icon":`p/mc1.webp`,"grade":`mint`,"floor":`1F 뽑기실`,"major":true,"benefit":WORD2(`판에서 받은 캡슐로 12칸 장비를 뽑아 전투력을 키워요`),"hint":`새 장비를 바로 끼우는 하단 [뽑기] 탭`,"needsServer":false},{"no":3,"id":`career_tree`,"name":`직급 승진 8단계 · 승진 시험 7주 · 4부서 8갈래`,"short":`직급 승진`,"serverDay":1,"self":`사원 (첫 시험 합격)`,"selfRule":{"rank":1},"where":`상단 승진 막대·[캐릭터]`,"door":`career`,"openGift":`발령장 + 부서 옷·무기`,"giftPay":null,"shopLockGoods":[],"icon":`p/badge-S.webp`,"grade":`yellow`,"floor":`1F 인사과`,"major":true,"benefit":`승진 시험 한 주를 넘을 때마다 새 권한과 부서·갈래가 열려요`,"hint":`수습에서 회장까지 승진 시험으로 오르는 여덟 계단`,"needsServer":false},{"no":4,"id":`ui_capy_white`,"name":`출근 사옥 (상점·뽑기·출근·작업실·캐릭터)`,"short":`출근 사옥`,"serverDay":1,"self":`즉시`,"selfRule":{},"where":`전체 (도감은 캐릭터 안)`,"door":`main`,"openGift":`없음`,"giftPay":null,"shopLockGoods":[],"icon":`p/board.webp`,"grade":`mint`,"floor":`1F 로비`,"major":false,"benefit":`다섯 탭(상점·뽑기·출근·작업실·캐릭터)으로 깔끔하게 정리돼요`,"hint":`출근·뽑기·승진 세 축으로 시작하는 화이트톤 사옥`,"needsServer":false},{"no":5,"id":`mobs_base`,"name":`주차별 배경 40곳 · 사람 보스 · 초기 2업종(IT·외식)`,"short":`주차별 보스`,"serverDay":1,"self":`수습`,"selfRule":{"rank":0},"where":`출근 판 (주차별)`,"door":`week`,"openGift":`없음`,"giftPay":null,"shopLockGoods":[],"icon":`p/boss-sv.webp`,"grade":`orange`,"floor":`1F 출근길`,"major":false,"benefit":`주차마다 달라지는 배경에서 금요일 보스를 상대해요`,"hint":`첫날부터 만나는 두 업종과 주차별 금요일 보스`,"needsServer":false},{"no":6,"id":`web_save_login`,"name":`단일 저장(SAVE) + 구글 로그인(CLOUD) + PWA + 우편함`,"short":`저장과 우편`,"serverDay":1,"self":`즉시`,"selfRule":{"rank":0},"where":`[캐릭터]·설정·우편함`,"door":`main`,"openGift":`환영 우편 믹스커피 2장`,"giftPay":{"tk":{"m5":2}},"shopLockGoods":[],"icon":`p/mail.webp`,"grade":`mint`,"floor":`1F 로비`,"major":false,"benefit":`기록과 처음 연 날을 안전하게 보관하고 우편으로 선물을 받아요`,"hint":`기기가 바뀌어도 이어지는 사원 기록과 우편함`,"needsServer":true},{"no":7,"id":`idle_core`,"name":WORD2(`자리 비움 가방 (상시 골드·캡슐 적립) + 타격감 + 소리`),"short":`자리 비움 가방`,"serverDay":1,"self":`1주차 완료`,"selfRule":{"weekClear":1},"where":`출근 메인 좌하단 가방`,"door":`main`,"openGift":`없음(즉시 시작)`,"giftPay":null,"shopLockGoods":[],"icon":`p/paybag.webp`,"grade":`mint`,"floor":`1F 가방`,"major":false,"benefit":WORD2(`켜 두어도 꺼 두어도 골드와 캡슐이 가방에 차곡차곡 쌓여요`),"hint":`첫 주 출근을 마치면 열리는 상시 자리 비움 가방`,"needsServer":false},{"no":8,"id":`machine_wait`,"name":WORD2(`기계 등급업 1~30레벨 + 전구 기다림 + 단축`),"short":WORD2(`기계 등급업`),"serverDay":1,"self":WORD2(`1주차 완료 · 기계 1단계`),"selfRule":{"ml":1,"weekClear":1},"where":`[뽑기] 탭 상단 기계`,"door":`machine`,"openGift":`5분 이하 무료 끝내기`,"giftPay":null,"shopLockGoods":[],"icon":`p/mc2.webp`,"grade":`yellow`,"floor":`1F 뽑기실`,"major":false,"benefit":WORD2(`전구를 켜서 기계 단계를 올리고 높은 등급 장비 확률을 열어요`),"hint":WORD2(`높은 등급 장비 확률이 열리는 뽑기 기계`),"needsServer":false},{"no":9,"id":`free_3000`,"name":`입사 축하 3,000뽑기 + 14일 도장판 + 100개 쏟기`,"short":`3,000뽑기 도장`,"serverDay":1,"self":`사원 · 장비 4칸`,"selfRule":{"rank":1,"gearCount":4},"where":`출근 우측 [4/14] 도장`,"door":`free`,"openGift":WORD2(`첫날 캡슐 500개`),"giftPay":null,"shopLockGoods":[],"icon":`p/cal.webp`,"grade":`coral`,"floor":`1F 로비`,"major":true,"benefit":WORD2(`14일 출근 도장으로 캡슐 3,000개와 SS·SSS 장비를 받아요`),"hint":`사원 승진 뒤 열리는 열네 번 도장 입사 축하 선물`,"needsServer":false},{"no":10,"id":`auto_multi_draw`,"name":`자동 뽑기 + 다중 뽑기 x1~x10`,"short":`자동·다중 뽑기`,"serverDay":1,"self":WORD2(`2주차 완료 · 기계 2단계`),"selfRule":{"ml":2,"weekClear":2},"where":`하단 [뽑기] 탭`,"door":`draw`,"openGift":`없음`,"giftPay":null,"shopLockGoods":[],"icon":`p/mc3.webp`,"grade":`mint`,"floor":`1F 뽑기실`,"major":false,"benefit":`뽑기 탭에서 알아서 뽑고 한 번에 여러 개를 열어요`,"hint":`2주차 완료 뒤 열리는 자동 뽑기와 묶음 뽑기`,"needsServer":false},{"no":11,"id":`speed_pass`,"name":`멤버십 · 배속`,"short":`멤버십 배속`,"serverDay":1,"self":`사원 · 2주차 완료`,"selfRule":{"rank":1,"weekClear":2},"where":`출근 판 안 배속·[상점]`,"door":`shop_pass`,"openGift":``,"giftPay":null,"shopLockGoods":[`칼퇴권`,`멤버십`,`월간 사원증 1·2단계`,`월간 사원증`,`월 사원증`,`평생 사원증`,`배속권`,`배속`],"icon":`p/t-shop.webp`,"grade":`orange`,"floor":`1F 상점`,"major":false,"benefit":`기본은 1배속이에요. 멤버십이 있으면 더 빠르게 볼 수 있어요`,"hint":`기본 1배속 · 멤버십으로 더 빠르게`,"needsServer":false},{"no":12,"id":`codex_ward_openui`,"name":`도감(핵심 4책) + 옷장 + 회사 일정표`,"short":`도감과 일정표`,"serverDay":1,"self":`사원 · 3주차 완료`,"selfRule":{"rank":1,"weekClear":3},"where":`[캐릭터] 안 도감·우측 [일정]`,"door":`book`,"openGift":`없음`,"giftPay":null,"shopLockGoods":[],"icon":`p/t-book.webp`,"grade":`mint`,"floor":`1F 기록실`,"major":false,"benefit":`캐릭터 안 도감에 모은 장비와 보스를 기록할수록 영구 힘이 쌓여요`,"hint":`캐릭터 안 도감 4책과 1~90일 회사 일정표`,"needsServer":false},{"no":13,"id":`gear_training`,"name":`장비 연수 보내기 (+1~+20, 재수강 막대)`,"short":`장비 연수`,"serverDay":2,"self":`대리`,"selfRule":{"rank":2},"where":`장비 칸·작업실`,"door":`enh`,"openGift":`첫 연수 무료 1번`,"giftPay":{"mat":[120,0,0,0]},"shopLockGoods":[],"icon":`p/t-work.webp`,"grade":`mint`,"floor":`2F 연수실`,"major":true,"benefit":`끼운 장비를 연수 보내 전투력을 한 단계 더 올려요`,"hint":`끼운 장비를 차곡차곡 다듬는 연수 과정`,"needsServer":false},{"no":14,"id":`my_room`,"name":`내 자리 꾸미기(직급별 8개 방 이사 + 가구 132종)`,"short":`내 자리 꾸미기`,"serverDay":2,"self":`사원`,"selfRule":{"rank":1},"where":`캐릭터->내 자리`,"door":`room`,"openGift":`사원 방 이사 + 골드 300`,"giftPay":{"gold":300},"shopLockGoods":[],"icon":`p/t-me.webp`,"grade":`orange`,"floor":`2F 내 자리`,"major":false,"benefit":`직급마다 더 넓은 방으로 이사하고 가구를 놓아요`,"hint":`승진할수록 창밖 풍경이 달라지는 나만의 책상`,"needsServer":false},{"no":15,"id":`skills_copier`,"name":WORD2(`기술 55종 + 비법 복사기 + 화려한 연출`),"short":`기술·복사기`,"serverDay":3,"self":`대리 (1칸은 1일 사원)`,"selfRule":{"rank":2},"where":`기술 줄·캐릭터`,"door":`skill`,"openGift":`복사 카드 30장`,"giftPay":{"skCard":30},"shopLockGoods":[`첫 기술 꾸러미`,`복사기 정기권`,`S 기술 신청서`,`기술 묶음`,`기술 겉모습`],"icon":`p/k-fist.webp`,"grade":`orange`,"floor":`3F 기술실`,"major":true,"benefit":`55가지 업무 기술을 끼워 보스를 시원하게 날려요`,"hint":`복사기에서 뽑아 쓰는 쉰다섯 가지 업무 기술`,"needsServer":false},{"no":16,"id":`boss_one_line_preset`,"name":`상사에게 한 줄(미리 쓴 답 166개 · 0원판)`,"short":`상사에게 한 줄`,"serverDay":3,"self":`대리`,"selfRule":{"rank":2},"where":`[사무실]→한 줄`,"door":`line`,"openGift":`첫 기안 30분 덤`,"giftPay":{"tk":{"m30":1}},"shopLockGoods":[],"icon":`talk.svg`,"grade":`mint`,"floor":`3F 휴게실`,"major":false,"benefit":`속 시원한 한 줄을 골라 보내고 30분 덤 효과를 받아요`,"hint":`상사에게 재치 있게 건네는 오늘의 한마디`,"needsServer":false},{"no":17,"id":`workshop_merge`,"name":`작업실(합치기·승급·분해·되찾기·정리하기)`,"short":`작업실 합치기`,"serverDay":4,"self":WORD2(`기계 7단계`),"selfRule":{"ml":7},"where":`하단 [작업실] 탭`,"door":`work`,"openGift":WORD2(`파쇄 종이 300장`),"giftPay":{"mat":[300,0,0,0]},"shopLockGoods":[],"icon":`p/t-work.webp`,"grade":`mint`,"floor":`4F 작업실`,"major":true,"benefit":`같은 장비 둘을 합쳐 별을 올리고 안 쓰는 건 분해해요`,"hint":`모인 장비를 합치고 승급하는 전용 작업대`,"needsServer":false},{"no":18,"id":`skin_box`,"name":`스킨 상자 (옷장 열쇠 · 6등급 스킨 · 보유 효과)`,"short":`스킨 상자`,"serverDay":4,"self":`사원`,"selfRule":{"rank":1},"where":`상점→옷·옷장`,"door":`skinbox`,"openGift":`옷장 열쇠 3개`,"giftPay":{"skinKey":3},"shopLockGoods":[`첫 옷장 열쇠 꾸러미`,`주간 옷장 열쇠 묶음`,`월간 옷장 열쇠 큰 상자`,`정가 바로 사기 (기존 옷 4벌)`,`옷 한 벌`,`옷`],"icon":`p/suit-S.webp`,"grade":`coral`,"floor":`4F 의상실`,"major":true,"benefit":`6등급 출근 복장을 모아 보유 힘과 겉모습을 따로 즐겨요`,"hint":`옷장 열쇠로 여는 여섯 등급 출근 복장 상자`,"needsServer":false},{"no":19,"id":`boss_consumables`,"name":`보스 준비물 21종(서류·도구·한수)`,"short":`보스 준비물`,"serverDay":5,"self":`대리`,"selfRule":{"rank":2},"where":`[사무실]·출근 준비`,"door":`items`,"openGift":`1단계 준비물 3종`,"giftPay":{"itemSet":3},"shopLockGoods":[`조합 저장 칸`,`출장 가방 겉모습`],"icon":`p/bag-S.webp`,"grade":`orange`,"floor":`5F 준비실`,"major":true,"benefit":`금요일 보스 약점에 맞는 서류와 도구를 챙겨 막힌 주를 뚫어요`,"hint":`까다로운 금요일 보스 앞에 꺼내 드는 맞춤형 준비물`,"needsServer":false},{"no":20,"id":`my_room_3d`,"name":`내 방 3D 구경하기 (입체 회전 · 사내 사진관)`,"short":`내 방 3D`,"serverDay":5,"self":`사원`,"selfRule":{"rank":1},"where":`캐릭터→내 자리 3D`,"door":`room3d`,"openGift":`골드 300`,"giftPay":{"gold":300},"shopLockGoods":[],"icon":`p/k-chair.webp`,"grade":`mint`,"floor":`5F 3D 방`,"major":false,"benefit":`내가 꾸민 사무실 방을 3D로 돌려 보고 사진으로 남겨요`,"hint":`내 방을 입체로 둘러보고 기념사진을 찍는 공간`,"needsServer":false},{"no":21,"id":`social_chat`,"name":`사내 대화(1단계 정해진 말·소식·자랑)`,"short":`사내 대화`,"serverDay":6,"self":`사원`,"selfRule":{"rank":1},"where":`[사무실]→사내 대화`,"door":`social`,"openGift":`환영 도장`,"giftPay":{"tk":{"m5":3}},"shopLockGoods":[`말풍선`,`그림 도장`],"icon":`talk.svg`,"grade":`mint`,"floor":`6F 라운지`,"major":true,"benefit":`이웃 동료들과 인사하고 축하를 주고받아요`,"hint":`먼저 인사하고 승진을 축하해 주는 사내 대화방`,"needsServer":true},{"no":22,"id":`team_and_office`,"name":`우리 팀 사무실 · 정식 채용 · 사내 교육장 (40명)`,"short":`우리 팀 사무실`,"serverDay":7,"self":`팀장`,"selfRule":{"rank":3},"where":`[캐릭터]→내 팀·판 안 전투`,"door":`team`,"openGift":`첫 팀원 선택 + 채용 공고 10장`,"giftPay":{"tmPost":10,"tmNote":100},"shopLockGoods":[`첫 팀 꾸러미`,`팀 운영비`,`모셔 오기`,`임원 모시기`,`팀원 옷`,`팀 단체복`,`사내 교육장 월간 필기구`],"icon":`p/mate.webp`,"grade":`orange`,"floor":`3F 팀 사무실`,"major":true,"benefit":`전용 팀 사무실과 사내 교육장이 열려 마흔 명까지 정식 채용해요`,"hint":`우리 팀 전용 사무실과 사내 교육장, 40명 정식 채용`,"needsServer":false},{"no":23,"id":`clan_annex`,"name":`별관 (40층·주간 보스 8·건물주/공동 혜택)`,"short":`별관 (40층)`,"serverDay":7,"self":`팀장`,"selfRule":{"rank":3},"where":`[사무실]→별관`,"door":`clan`,"openGift":`목장갑 7켤레`,"giftPay":{"clanGlove":3,"clanCoin":50},"shopLockGoods":[`간식 트럭(커피 트럭)`,`외벽 묶음`,`창문과 책상 묶음`],"icon":`p/board.webp`,"grade":`coral`,"floor":`7F 별관 입구`,"major":true,"benefit":`동료들과 40층 별관을 함께 올리고 주간 보스에 도전해요`,"hint":`여럿이 힘을 합쳐 한 층씩 세우는 우리만의 별관`,"needsServer":true},{"no":24,"id":`team_posts`,"name":`보직 맡기 13종`,"short":`보직 맡기`,"serverDay":8,"self":`팀장`,"selfRule":{"rank":3},"where":`[캐릭터]→내 팀 안`,"door":`team`,"openGift":FIXW(`업무 노트 100`),"giftPay":{"tmNote":100},"shopLockGoods":[],"icon":`p/face-m.webp`,"grade":`mint`,"floor":`8F 인사팀`,"major":true,"benefit":`열세 가지 보직에 딱 맞는 팀원을 앉혀 매일 보상을 받아요`,"hint":`적재적소 배치가 빛나는 열세 가지 사내 보직`,"needsServer":false},{"no":25,"id":`social_friends`,"name":`친구·커피·쪽지·지원 요청`,"short":`친구와 커피`,"serverDay":8,"self":`팀장`,"selfRule":{"rank":3},"where":`[사무실]→친구·커피`,"door":`friends`,"openGift":`탕비실 커피 1잔`,"giftPay":{"tk":{"m30":1}},"shopLockGoods":[],"icon":`p/cup-S.webp`,"grade":`mint`,"floor":`8F 탕비실`,"major":false,"benefit":`친구를 맺고 매일 탕비실 커피와 지원 요청을 나눠요`,"hint":`커피 한 잔 주고받으며 가까워지는 사내 인연`,"needsServer":true},{"no":26,"id":`gear_sublines`,"name":`장비 줄 손보기(10번 확정)`,"short":`장비 줄 손보기`,"serverDay":9,"self":`팀장`,"selfRule":{"rank":3},"where":`[뽑기]·[작업실] 장비 칸`,"door":`char`,"openGift":`손보기 무료 5번`,"giftPay":{"mat":[0,20,0,0]},"shopLockGoods":[],"icon":`p/pen-S.webp`,"grade":`yellow`,"floor":`9F 정밀실`,"major":true,"benefit":`장비 보조 능력을 다시 골라 내 부서에 딱 맞춰요`,"hint":`장비의 숨은 능력을 취향대로 다듬는 정밀 작업`,"needsServer":false},{"no":27,"id":`hard_guest`,"name":`오늘의 어려운 손님`,"short":`어려운 손님`,"serverDay":9,"self":`팀장`,"selfRule":{"rank":3},"where":`[사무실]→어려운 손님`,"door":`guest`,"openGift":`손님 1단계 세트`,"giftPay":{"itemSet":3,"itemTape":15},"shopLockGoods":[],"icon":`p/boss-tb.webp`,"grade":`coral`,"floor":`9F 접견실`,"major":false,"benefit":`준비물과 팀 조합으로 까다로운 일일 손님을 해결해요`,"hint":`매일 한 번 찾아오는 특별한 손님 접대 무대`,"needsServer":false},{"no":28,"id":`team_trips`,"name":`외근(내 팀 탭 안으로 통합)`,"short":`외근 동행`,"serverDay":10,"self":`팀장`,"selfRule":{"rank":3},"where":`[사무실]·내 팀 안`,"door":`trip`,"openGift":`외근 도시락 1개`,"giftPay":{"tmNote":60,"tk":{"m30":1}},"shopLockGoods":[],"icon":`p/bag-S.webp`,"grade":`mint`,"floor":`10F 출장부`,"major":true,"benefit":`동료를 외근 보내고 돌아올 때 재료와 골드를 받아요`,"hint":`출근 판과 별개로 재료를 챙겨 오는 외근길`,"needsServer":false},{"no":29,"id":`director_rally`,"name":`본부장 승진(장비 12칸 완성·회의 소집)`,"short":`본부장·회의 소집`,"serverDay":11,"self":`본부장`,"selfRule":{"rank":4},"where":`출근 판 안 [소집]`,"door":`career`,"openGift":`열린 2칸 장비 + 회의 소집`,"giftPay":{"tmPost":5,"cap":30},"shopLockGoods":[],"icon":`p/badge-SS.webp`,"grade":`orange`,"floor":`20F 본부장실`,"major":true,"benefit":`장비 12칸이 완성되고 출근 판 안에서 회의 소집이 열려요`,"hint":`열두 칸 장비를 모두 채우는 첫 임원급 승진`,"needsServer":false},{"no":30,"id":`named_gear`,"name":`이름 있는 물건 12종(찜 막대)`,"short":`이름 있는 물건`,"serverDay":12,"self":`본부장`,"selfRule":{"rank":4},"where":`장비->물건`,"door":`work`,"openGift":`첫 이름 있는 물건 1개 직접 선택`,"giftPay":{"mat":[0,30,5,0]},"shopLockGoods":[],"icon":`p/watch-SS.webp`,"grade":`yellow`,"floor":`12F 명품관`,"major":true,"benefit":`갖고 싶은 명물 장비 하나를 찜해 확정으로 모아요`,"hint":`열두 가지 전설 비품을 찜해 모으는 목표 막대`,"needsServer":false},{"no":31,"id":`free_3000_finish`,"name":`입사 축하 3,000뽑기 완주(14번째 도장 SSS 확정)`,"short":`3,000뽑기 완주`,"serverDay":14,"self":`출근 도장 14번`,"selfRule":{"freeStamps":14},"where":`출근 도장판`,"door":`free`,"openGift":`SSS 장비 부위 선택 + 액자`,"giftPay":null,"shopLockGoods":[],"icon":`p/L-pen-SSS.webp`,"grade":`coral`,"floor":`14F 기념홀`,"major":true,"benefit":`14번째 도장을 찍고 원하는 SSS 장비를 골라 받아요`,"hint":`입사 2주 완주자에게 열리는 SSS 확정 선물`,"needsServer":false},{"no":32,"id":`industries_3_to_6`,"name":`업종 3~6 전면 확장(병원·건설·방송·물류)`,"short":`업종 3~6 확장`,"serverDay":15,"self":`본부장`,"selfRule":{"rank":4},"where":`출근 준비`,"door":`main`,"openGift":`신규 업종 첫 방문 다이아 50`,"giftPay":{"cap":40,"gem":50},"shopLockGoods":[],"icon":`p/hat-S.webp`,"grade":`orange`,"floor":`15F 신사업부`,"major":true,"benefit":`병원·건설·방송국·물류 네 업종과 새 보스가 열려요`,"hint":`네 가지 새로운 일터와 신선한 보스들의 등장`,"needsServer":false},{"no":33,"id":`cross_server_bracket`,"name":`이웃 지점 교류 (별관·순위 함께 즐기기)`,"short":`이웃 지점 교류`,"serverDay":15,"self":`본부장`,"selfRule":{"rank":4},"where":`별관·순위`,"door":`clan`,"openGift":`권역 개방 기념 식권 100`,"giftPay":{"clanCoin":100},"shopLockGoods":[],"icon":`p/board.webp`,"grade":`mint`,"floor":`15F 권역 로비`,"major":false,"benefit":`이웃 지점들과 별관·순위를 함께 즐겨요`,"hint":`이웃 지점 동료들과 만나는 공동 무대`,"needsServer":true},{"no":34,"id":`ceo_and_booking`,"name":WORD2(`사장 승진 (기술 5칸 · 사장님 카드 · 기계 예약 칸)`),"short":`사장·예약 칸`,"serverDay":16,"self":`사장`,"selfRule":{"rank":5},"where":`기존 탭 내부`,"door":`career`,"openGift":`사장님 카드 첫 사용`,"giftPay":{"skCard":20,"tk":{"m120":1}},"shopLockGoods":[],"icon":`p/suit-SS.webp`,"grade":`yellow`,"floor":`40F 사장실`,"major":true,"benefit":WORD2(`기술 5칸이 다 열리고 기계 등급업을 미리 예약할 수 있어요`),"hint":WORD2(`사장님 카드와 기계 예약이 열리는 경영자 자리`),"needsServer":false},{"no":35,"id":`cert_study`,"name":`자격증 공부`,"short":`자격증 공부`,"serverDay":19,"self":`본부장`,"selfRule":{"rank":4},"where":`캐릭터 안`,"door":`study`,"openGift":WORD2(`30분 단축권 1장`),"giftPay":{"mat":[160,0,0,0],"tk":{"m30":1}},"shopLockGoods":[],"icon":`p/t-book.webp`,"grade":`mint`,"floor":`19F 도서실`,"major":true,"benefit":`남는 종이로 자격증을 따 영구 능력치를 차곡차곡 쌓아요`,"hint":`틈틈이 쌓아 평생 써먹는 업무 자격증 코스`,"needsServer":false},{"no":36,"id":`club_badges`,"name":`동호회 배지 8벌(작은 세트)`,"short":`동호회 배지`,"serverDay":23,"self":`사장`,"selfRule":{"rank":5},"where":`장비->동호회`,"door":`char`,"openGift":`첫 배지 1개`,"giftPay":{"mat":[0,25,5,0]},"shopLockGoods":[],"icon":`p/badge-SSS.webp`,"grade":`orange`,"floor":`23F 동호회실`,"major":true,"benefit":`여덟 가지 동호회 배지를 모아 작은 세트 효과를 켜요`,"hint":`취향 따라 맞춰 끼우는 여덟 벌의 사내 동호회 배지`,"needsServer":false},{"no":37,"id":`month_album`,"name":`한 달 앨범(입사 28일 돌아보기)`,"short":`한 달 앨범`,"serverDay":28,"self":`접속 28일`,"selfRule":{"loginDays":28},"where":`도감·알림`,"door":`book`,"openGift":`한 달 앨범 공유 카드`,"giftPay":{"cap":100,"gem":50},"shopLockGoods":[],"icon":`p/cal.webp`,"grade":`coral`,"floor":`28F 기록관`,"major":true,"benefit":`입사 28일의 발자취를 한 장의 추억 앨범으로 남기고 공유해요`,"hint":`한 달간의 출근 기록을 묶어 주는 기념 사진첩`,"needsServer":false},{"no":38,"id":`team_edu_pro`,"name":`사내 교육장 고급 · 업무 습관 3칸 · 이번 주 출근 난입`,"short":`교육장 3칸`,"serverDay":28,"self":`사장`,"selfRule":{"rank":5},"where":`내 팀→사내 교육장`,"door":`team`,"openGift":FIXW(WORD2(`업무 노트 200개, 추천서 3장`)),"giftPay":{"tmNote":200,"tmRec":3},"shopLockGoods":[],"icon":`p/face-m2.webp`,"grade":`mint`,"floor":`28F 아카데미`,"major":false,"benefit":`업무 습관 3번 칸이 열리고 팀원이 이번 주 출근 사건에 끼어들어요`,"hint":`고급 교육장과 출근길 깜짝 동료 등장이 열리는 날`,"needsServer":false},{"no":39,"id":`machine_31_40`,"name":WORD2(`기계 31~40레벨 확장`),"short":`기계 31~40 확장`,"serverDay":30,"self":WORD2(`기계 30단계`),"selfRule":{"ml":30},"where":WORD2(`기계 등급업`),"door":`machine`,"openGift":WORD2(`확장 축하 캡슐 50개`),"giftPay":{"cap":50,"tk":{"m120":1}},"shopLockGoods":[WORD2(`기계 성장 보너스 2`)],"icon":`p/mc4.webp`,"grade":`yellow`,"floor":`30F 연구소`,"major":true,"benefit":`기계가 40레벨까지 열려 국보·세계 유산 등급이 가까워져요`,"hint":WORD2(`서른 레벨 너머 최고 등급이 깨어나는 기계 확장`),"needsServer":false},{"no":40,"id":`vp_and_wardrobe_sets`,"name":`부회장 승진(전원 회의·물건 2자리·옷걸이 3벌)`,"short":`부회장·옷걸이 3벌`,"serverDay":33,"self":`부회장`,"selfRule":{"rank":6},"where":`기존 탭 내부`,"door":`career`,"openGift":`전원 회의 첫 개방`,"giftPay":{"tmPost":10,"gold":500},"shopLockGoods":[],"icon":`p/suit-SSS.webp`,"grade":`orange`,"floor":`88F 부회장실`,"major":true,"benefit":`팀 전원 회의와 옷걸이 3벌 세트가 열려 조합이 편해져요`,"hint":`전원 회의와 세트 교체가 열리는 고위 임원층`,"needsServer":false},{"no":41,"id":`clan_sports`,"name":`별관 체육대회(시즌 마지막 주 4별관 대결)`,"short":`별관 체육대회`,"serverDay":35,"self":`별관 가입`,"selfRule":{"inClan":true},"where":`별관 안`,"door":`clan`,"openGift":`참가 식권 30`,"giftPay":{"clanCoin":30,"clanGlove":2},"shopLockGoods":[],"icon":`p/shoes-SS.webp`,"grade":`coral`,"floor":`35F 운동장`,"major":true,"benefit":`시즌 마지막 주에 4개 별관이 팀워크로 한판 승부를 벌여요`,"hint":`네 별관이 힘을 겨루는 시즌 하이라이트 대결`,"needsServer":true},{"no":42,"id":`peer_race_week`,"name":`동기 5인 승진 경주 · 주말 칼퇴 도전`,"short":`동기 승진 경주`,"serverDay":40,"self":`본부장`,"selfRule":{"rank":4},"where":`순위·출근`,"door":`week`,"openGift":WORD2(`30분 단축권 2장, 캡슐 40개`),"giftPay":{"tk":{"m30":2},"cap":40},"shopLockGoods":[],"icon":`p/paybag.webp`,"grade":`orange`,"floor":`40F 경주장`,"major":true,"benefit":`같은 직급 동기 다섯과 일주일 성장을 가볍게 겨뤄요`,"hint":`동기 다섯이 펼치는 유쾌한 한 주 승진 경주`,"needsServer":true},{"no":43,"id":`honor_train_dual_tools`,"name":`명예 연수(+21~+30) + 겸용 도구 15종`,"short":`명예 연수·겸용 도구`,"serverDay":45,"self":`모두 +20 또는 회장`,"selfRule":{"allEnh":20},"where":`장비·출근 준비`,"door":`enh`,"openGift":`명예 연수 첫 칸 재료`,"giftPay":{"mat":[0,0,15,2],"itemTape":30},"shopLockGoods":[],"icon":`p/glasses-SSS.webp`,"grade":`yellow`,"floor":`45F 명예관`,"major":true,"benefit":`+30 명예 연수와 두 효과를 겸한 도구 15종이 열려요`,"hint":`스무 단계 너머를 여는 명예 연수와 겸용 도구`,"needsServer":false},{"no":44,"id":`live_ai_one_line`,"name":`진짜 AI '상사에게 한 줄'(직접 쓰기)`,"short":`AI 직접 한 줄`,"serverDay":45,"self":`대리(성인 확인/약관)`,"selfRule":{"rank":2},"where":`우측 [한 줄]`,"door":`line`,"openGift":`직접 쓰기 3번`,"giftPay":{"tk":{"m30":2}},"shopLockGoods":[],"icon":`talk.svg`,"grade":`mint`,"floor":`45F 소통실`,"major":false,"benefit":`직접 적은 한 줄에 상사가 재치 있게 답장해 줘요`,"hint":`내 말을 직접 적어 보내는 실시간 한 줄 답장`,"needsServer":true},{"no":45,"id":`blind_contest`,"name":`공정 승부 월간 블라인드 경진대회`,"short":`블라인드 대회`,"serverDay":50,"self":`사장`,"selfRule":{"rank":5},"where":`출근 준비·순위`,"door":`week`,"openGift":`복사 카드 20장, 준비물 3종`,"giftPay":{"skCard":20,"itemSet":3},"shopLockGoods":[],"icon":`p/shield-SS.webp`,"grade":`mint`,"floor":`50F 대강당`,"major":true,"benefit":`전투력을 같게 맞추고 순수 기술 조합 실력으로 겨뤄요`,"hint":`장비 격차 없이 조합 실력으로 붙는 공정 대회`,"needsServer":true},{"no":46,"id":`team_bond_deep`,"name":FIXW(`팀원 친밀도 6~8단계 · 이달의 표창`),"short":FIXW(`친밀도 심화`),"serverDay":55,"self":`부회장`,"selfRule":{"rank":6},"where":`내 팀 안`,"door":`team`,"openGift":FIXW(WORD2(`추천서 5장, 업무 노트 150개`)),"giftPay":{"tmRec":5,"tmNote":150},"shopLockGoods":[],"icon":`p/heart.webp`,"grade":`coral`,"floor":`55F 표창실`,"major":true,"benefit":`오래 함께한 동료와 짝 보너스가 커지고 전용 책상 소품이 생겨요`,"hint":`오랜 동료에게 건네는 이달의 표창과 깊은 우정`,"needsServer":false},{"no":47,"id":`chairman_endgame`,"name":`회장 각성·오른팔 임명·정기 점검·연임 1기`,"short":`회장 각성·오른팔`,"serverDay":60,"self":`회장(접속 60일)`,"selfRule":{"rank":7,"loginDays":60},"where":`기존 탭 내부`,"door":`career`,"openGift":`99층 회장실 이사 + 3층 자판기 시험`,"giftPay":{"tmNote":300,"gold":1e3},"shopLockGoods":[],"icon":`p/hat-W.webp`,"grade":`coral`,"floor":`99F 회장실`,"major":true,"benefit":`99층 회장실 이사, 오른팔 임명, 연임 1기가 시작돼요`,"hint":`구름 위 99층 회장실과 든든한 오른팔 임명`,"needsServer":false},{"no":48,"id":`annex_edict`,"name":`별관 사내 특별 공고 · 특명 보직표`,"short":`별관 특별 공고`,"serverDay":65,"self":`별관 가입`,"selfRule":{"inClan":true},"where":`별관 안`,"door":`clan`,"openGift":`별관 식권 50장, 별관 목장갑 2켤레`,"giftPay":{"clanCoin":50,"clanGlove":2},"shopLockGoods":[],"icon":`p/k-bell.webp`,"grade":`orange`,"floor":`65F 별관 본부`,"major":true,"benefit":`별관 동료 모두가 30분 특명 보직을 돌려 맡아 혜택을 나눠요`,"hint":`별관 전체에 울려 퍼지는 특별 공고와 순번 보직`,"needsServer":true},{"no":49,"id":`clan_yard_bridge`,"name":`별관 별채 24채 + 건물 잇기(구름다리)`,"short":`별채·구름다리`,"serverDay":70,"self":`별관 40층`,"selfRule":{"clanFloor":40},"where":`별관 마당`,"door":`clan`,"openGift":`별채 첫 삽 벽돌 덤`,"giftPay":{"clanCoin":100,"mat":[0,0,0,3]},"shopLockGoods":[],"icon":`p/board.webp`,"grade":`mint`,"floor":`70F 하늘정원`,"major":true,"benefit":`별관 40층 너머 별채 24채와 건물 잇기 구름다리가 열려요`,"hint":`별관 마당을 구름다리로 이어 넓히는 장기 프로젝트`,"needsServer":true},{"no":50,"id":`term_2_hire_max`,"name":`연임 2기 · 채용 최고 단계 (관심 지명)`,"short":`연임 2기·지명`,"serverDay":75,"self":`회장`,"selfRule":{"rank":7},"where":`캐릭터·내 팀`,"door":`team`,"openGift":WORD2(`채용 공고 10장, 추천서 5장`),"giftPay":{"tmPost":10,"tmRec":5},"shopLockGoods":[],"icon":`p/face-m3.webp`,"grade":`yellow`,"floor":`75F 인재실`,"major":true,"benefit":`원하는 팀원을 관심 지명하고 연임 2기 명예 보상을 받아요`,"hint":`회장 두 번째 임기와 원하는 동료 관심 지명`,"needsServer":false},{"no":51,"id":`bracket_plaza`,"name":`이웃 지점 사옥 주차장 · 분기 결산 영구 상패`,"short":`권역 사옥 광장`,"serverDay":80,"self":`본부장`,"selfRule":{"rank":4},"where":`별관·도감`,"door":`clan`,"openGift":`별관 식권 80장, 골드 500`,"giftPay":{"clanCoin":80,"gold":500},"shopLockGoods":[],"icon":`p/board.webp`,"grade":`mint`,"floor":`80F 권역 광장`,"major":true,"benefit":`이웃 지점 동료들의 차량·방문 기록과 영구 분기 상패가 전시돼요`,"hint":`사옥 앞 광장에 남는 분기 결산 영구 트로피`,"needsServer":true},{"no":52,"id":`hall_of_busts`,"name":`본사 1층 명예의 흉상 · 전사 박수 응원`,"short":`명예의 흉상`,"serverDay":85,"self":`사장`,"selfRule":{"rank":5},"where":`본사 로비·도감`,"door":`book`,"openGift":WORD2(`캡슐 80개, 추천서 5장`),"giftPay":{"cap":80,"tmRec":5},"shopLockGoods":[],"icon":`p/bust-s.webp`,"grade":`coral`,"floor":`85F 명예 로비`,"major":true,"benefit":`로비 흉상에 매일 박수 치고 전사 공통 응원 덤을 받아요`,"hint":`모두가 박수 치며 혜택을 나누는 본사 명예 공간`,"needsServer":true},{"no":53,"id":`season_cycle_90plus`,"name":`연임 2~10기 + 4주 별관 시즌·3주 성장 축제 순환`,"short":`연임·시즌 순환`,"serverDay":90,"self":`회장 / 서버 90일`,"selfRule":{"rank":7},"where":`전체 순환 달력`,"door":`schedule`,"openGift":`시즌 간판 + 연임 3기 둥근 띠`,"giftPay":{"tmRec":10,"cap":100,"gem":100},"shopLockGoods":[],"icon":`p/pen-W.webp`,"grade":`yellow`,"floor":`90F 명예홀`,"major":true,"benefit":`연임 3~10기와 4주 별관 시즌·3주 성장 축제가 계속 이어져요`,"hint":`90일 이후에도 끊기지 않는 분기 시즌과 연임 여정`,"needsServer":true}];const t=[{"phase":`1일 · 첫 3분 (수습, 0판)`,"tabs":`상점·뽑기·출근·작업실·캐릭터 (도감=캐릭터 안)`,"targetTotal":6,"maxRedDots":1},{"phase":`1일 · 1~3판 완료 (사원)`,"tabs":`5탭`,"targetTotal":12,"maxRedDots":3},{"phase":`2~7일 (대리~팀장)`,"tabs":`5탭`,"targetTotal":12,"maxRedDots":3},{"phase":`10~90일+ (본부장~회장)`,"tabs":`5탭`,"targetTotal":12,"maxRedDots":3}];const n=[`상점`,`뽑기`,`출근`,`작업실`,`캐릭터`];const r={main:()=>true,draw:()=>true,week:()=>typeof window.DAY?.start===`function`||typeof window.openWeek===`function`,work:()=>typeof window.openWork===`function`,shop:()=>typeof window.openShop===`function`,shop_pass:()=>typeof window.openShop===`function`,skinbox:()=>typeof window.SKINBOX?.open===`function`||typeof window.PSKIN?.open===`function`,book:()=>typeof window.openBook===`function`,char:()=>typeof window.openChar===`function`||typeof window.openStat===`function`,room:()=>typeof window.ROOM?.open===`function`,room3d:()=>typeof window.ROOM3D?.open===`function`,ward:()=>typeof window.openWard===`function`,career:()=>typeof window.openCareer===`function`||typeof window.openRank===`function`,machine:()=>typeof window.openMachine===`function`,enh:()=>typeof window.openEnh===`function`,skill:()=>typeof window.SKILL?.open===`function`||typeof window.openSkill===`function`,line:()=>typeof window.openLine===`function`,items:()=>typeof window.ITEMS?.openPrep===`function`||typeof window.ITEMS?.openBag===`function`,guest:()=>typeof window.ITEMS?.openGuest===`function`,team:()=>typeof window.openTeam===`function`||typeof window.TEAMS?.open===`function`,clan:()=>typeof window.openClan===`function`||typeof window.CLAN?.open===`function`,social:()=>typeof window.TALK?.open===`function`||typeof window.openTalk===`function`,friends:()=>typeof window.openFriends===`function`,trip:()=>typeof window.openTrip===`function`,study:()=>typeof window.openStudy===`function`,free:()=>typeof window.FREE?.board===`function`,schedule:()=>typeof window.OPEN?.openSchedule===`function`};const i={main:()=>{document.querySelectorAll(`.full .l-x, .full .x`).forEach(e=>e.click());return true},draw:()=>{if(typeof window.DRAWTAB?.open===`function`){DRAWTAB.open();return true}const e=[...document.querySelectorAll(`.l-nav button`)].find(e=>e.textContent.includes(`뽑기`));if(e){e.click();return true}document.querySelectorAll(`.full .l-x, .full .x`).forEach(e=>e.click());return true},week:()=>window.DAY?.on&&typeof window.DAY?.start===`function`?(DAY.start(),true):typeof openWeek===`function`?(openWeek(),true):false,work:()=>typeof openWork===`function`?(openWork(0),true):false,shop:()=>typeof openShop===`function`?(openShop(0),true):false,shop_pass:()=>typeof openShop===`function`?(openShop(2),true):false,skinbox:()=>typeof window.SKINBOX?.open===`function`?(SKINBOX.open(),true):typeof window.PSKIN?.open===`function`?(PSKIN.open(`box`),true):false,book:()=>typeof openBook===`function`?(openBook(-1),true):false,char:()=>typeof openChar===`function`?(openChar(),true):typeof openStat===`function`?(openStat(),true):false,room:()=>typeof window.ROOM?.open===`function`?(ROOM.open(`view`,{over:1}),true):false,room3d:()=>typeof window.ROOM3D?.open===`function`?(ROOM3D.open(),true):false,ward:()=>typeof openWard===`function`?(openWard(),true):false,career:()=>typeof openCareer===`function`?(openCareer(),true):typeof openRank===`function`?(openRank(),true):false,machine:()=>typeof openMachine===`function`?(openMachine(),true):false,enh:()=>typeof openEnh===`function`?(openEnh(),true):false,skill:()=>typeof window.SKILL?.open===`function`?(SKILL.open(),true):typeof openSkill===`function`?(openSkill(),true):false,line:()=>typeof openLine===`function`?(openLine(),true):false,items:()=>typeof window.ITEMS?.openPrep===`function`?(e.openPrep(),true):typeof window.ITEMS?.openBag===`function`?(e.openBag(),true):false,guest:()=>typeof window.ITEMS?.openGuest===`function`?(e.openGuest(),true):false,team:()=>typeof openTeam===`function`?(openTeam(),true):typeof window.TEAMS?.open===`function`?(TEAMS.open(),true):false,clan:()=>typeof openClan===`function`?(openClan(),true):typeof window.CLAN?.open===`function`?(CLAN.open(),true):false,social:()=>typeof window.TALK?.open===`function`?(TALK.open(),true):typeof openTalk===`function`?(openTalk(),true):false,friends:()=>typeof openFriends===`function`?(openFriends(),true):false,trip:()=>typeof openTrip===`function`?(openTrip(),true):false,study:()=>typeof openStudy===`function`?(openStudy(),true):false,free:()=>typeof window.FREE?.board===`function`?(FREE.board(),true):false,schedule:()=>typeof window.OPEN?.openSchedule===`function`?(OPEN.openSchedule(),true):false};const a=Object.fromEntries(e.map(e=>[e.id,e]));window.OPEN_DATA={version:3,tabs:n,items:e,byId:a,budget:t,doors:i,hasScreen(e){const t=a[e];if(!t)return true;const n=r[t.door];try{return typeof n===`function`?!!n():false}catch{return false}},openDoor(e){const t=a[e];if(!t||!this.hasScreen(e)){if(typeof toast===`function`&&t)toast(t.short+` 화면이 곧 이사 와요`);return false}const n=i[t.door];if(typeof n===`function`){try{if(n())return true}catch(t){console.warn(`[OPEN] 문 열기 오류:`,e,t)}}if(typeof toast===`function`)toast(t.short+` 화면이 곧 이사 와요`);return false}}})();;window.PCLOSED?.openData(window.OPEN_DATA);
};
window.__D23.rest[96]=()=>{
;(()=>{"use strict";if(window.GOAL2)return;if(!window.NOCAP?.on||!window.CODEX?.x){window.GOAL2={on:false};return}const E=CODEX,x=E.x,T=E.C,e=G2DATA,i=e.gear,a=E.IK,o=[`스타트업`,`식당`,`병원`,`건설`,`방송국`,`물류`],s=window.CONTENT;const c=()=>(typeof S!==`undefined`?S:window.S)||{},l=(e,t)=>{try{const n=e();return n==null?t:n}catch{return t}},u=()=>l(()=>!!ECO2.live,false);const d=e=>Array.from({length:e},(e,t)=>t),f=e=>e.reduce((e,t)=>e+t,0),p=e=>l(()=>PARTS2.num(e),String(Math.round(e))),m=()=>+c().week?.clear||0;const ee=()=>l(()=>+SAVE.now(),Date.now()),te=()=>new Date(ee()),h=()=>l(()=>SAVE.touch(`book2`));const ne=e=>l(()=>OPEN.is(e)!==false,true);const g=()=>{const e=T.n2||={};for(const[t,n]of[[`tie`,0],[`one`,0],[`peek`,0],[`noon`,0],[`lose`,0],[`loseW`,0],[`boss`,{}],[`coin`,``],[`cozy`,0]])if(e[t]==null)e[t]=typeof n===`object`?{}:n;return e};const _={gem:`다이아`,key:`보급 열쇠`,book:`연수 교재`,gold:`골드`},re={gem:`개`,key:`개`,book:`권`,gold:``},v=Object.keys(_);const y={gear:[{key:1},{key:1},{key:2},{key:5},{key:10},{key:20}],late:{key:5},ten:{gold:100},group:{gold:200},boss:[{gold:40},{gold:100},{gold:200}],shot:{gold:100},gold:{gold:40},album:{gold:400},cloth:{gold:100},resume:{gold:200},mates:{gold:200},friend:{key:1},desk:{gold:200},page:{gem:20},case:{gold:60},first:{gold:60},snack:200,won:40,errand:{a:{gold:40},b:{gold:100}},trip:[{piece:1},{piece:3},{room:1}],coin:.08,more:{piece:2},salary:[0,.03,.04,.05,.06,.07,.08,.08],line:{gold:20},cup:{book:1},cozy:{gold:300},card:{gold:100},mail:`key`,kit:60};const ie=[1,3,7],ae=[10,20,30,40,50,60,70,80,90];const b=e=>{if(!e)return``;const t=e.tk||e.gold&&e.gold<1?NOCAP.codex(e):e;const n=COIN23.norm(t);return v.filter(e=>n[e]>0).map(e=>`${_[e]} ${p(n[e])}`).join(`, `)};const t=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 34'><g stroke='#45312a' stroke-width='2.4' stroke-linejoin='round' stroke-linecap='round'><path d='M3 7H35V13Q31 17 35 21V27H3V21Q7 17 3 13Z' fill='${e}'/>${t.replace(/"/g,`'`)}</g></svg>`)}`;const C={gem:`prime/art/i-gem.svg`,key:`prime/art/i-key.svg`,book:`prime/art/i-book.svg`,gold:`prime/art/i-coin.svg`};const w=(e,t=COIN23.norm(e))=>(e=t,v).filter(t=>e?.[t]>0).map(t=>`<span class="bk2-g"><img src="${C[t]}" alt="">${_[t]} <b>${p(e[t])}</b></span>`).join(``);const n=(e,t=COIN23.norm(e))=>(e=t,v).filter(t=>e?.[t]>0).map(t=>`<span class="bk2-g"><img src="${C[t]}" alt="${_[t]}"><b>${p(e[t])}</b></span>`).join(``);const oe=e=>{const t={gem:0,key:0,book:0,gold:0,tk:{}};for(const{g:n}of e){const e=COIN23.norm(n);for(const n of v)t[n]+=e[n]||0}return t};const r=()=>{const e=c();if(!e.room)e.room={t:0};return e.room};function se(e,t=`book`){e=COIN23.norm(e);const n={};for(const[t,r]of[[`gem`,`dia`],[`key`,`key`],[`book`,`book`],[`gold`,`gold`]])if(e[t]>0)n[r]=Math.round(e[t]);if(Object.keys(n).length)ECO2.give(n,t);h();return e}function ce(e,t=false){const n=new Set;e=(e||[]).filter(e=>!T.got[e.id]&&!n.has(e.id)&&n.add(e.id));if(!e.length)return null;const r=oe(e);for(const t of e)T.got[t.id]=1;se(r);if(t){l(()=>x.dot());return r}l(()=>SND.fx(`rare`));l(()=>ui());l(()=>SY?.re());l(()=>x.dot());l(()=>toast(`${b(r)}<br>${e.length>1?`모두 `:``}받았어요`));return r}const le=new Set(e.hide||[]),D=i.items.filter(e=>!le.has(e.id)),O=D.filter(e=>e.from<40),k=D.filter(e=>e.from>=40),A=i.colors.map(e=>e.name);const ue=e=>l(()=>PARTS2.grade(e).i,0);let j=null,de=-1;const et=()=>{const e=l(()=>GEAR2.ver,0);if(j&&de===e)return j;j={};de=e;for(const e of l(()=>GEAR2.bag(1),[]))j[e.id]=(j[e.id]||0)|1<<ue(e.step);return j};const M=(e,t)=>!!((c().g2?.seen?.[e]|0|(et()[e]|0))>>t&1);const tt=new Set([`office_cat`,`replyall`,`dotdotdot`,`kone`]),nt=[...(window.MOB_DATA?.mobs||[]).map(e=>({...e,_isBoss:false})),...(window.MOB_DATA?.bosses||[]).map(e=>({...e,_isBoss:true}))];const N=()=>{const e=c(),t=e.mobSt||={};t.kills||={};t.bosses||={};return t};const P=e=>(e._isBoss?N().bosses[e.id]:N().kills[e.id])||0,F=()=>nt.filter(e=>!tt.has(e.id)||P(e));const rt=[`common`,...a],I={common:`공통 사무실`,it:`사내 스타트업`,food:`프랜차이즈`,hospital:`병원`,build:`건설사`,tv:`방송국`,ship:`물류센터`},it=()=>F().filter(P).length;const L=nt.filter(e=>e._isBoss),R=e=>N().bosses[e]||0,at=e=>ie.map(t=>+(R(e)>=t));const z=e=>E.group(e).filter(E.shotLv).length;const ot={0:[`사원증 열 번 거절 사건`,`목이 시원해졌다는 제보가 들어왔다.`,`상자에서 나온 사원증을 열 번 그냥 지나쳐 보자.`,`상자에서 나온 사원증을 10번 이어서 목에 걸지 않는다`,`목이 시원한 사람`],1:[`새벽 2시의 철컥 소리`,`불 꺼진 층에서 물건 셋이 하나가 됐다.`,`작은바늘이 2에 있을 때 합쳐 보자.`,`새벽 2시에서 3시 사이에 합치기를 한다`,`2시의 기술자`],2:[`승강기 환복 소동`,`문이 닫힐 때와 열릴 때 옷이 달랐다.`,`옷을 갈아입고 바로 출근해 보자.`,`옷 칸을 바꿔 입고 10초 안에 출근한다`,`10초 환복`],4:[`빈손의 승전보`,`승리 기념사진에 빈손이 찍혔다.`,`무기를 내려놓고 보스를 만나 보자.`,`무기 칸을 비운 채 한 주를 이긴다`,`맨손 투혼`],5:[`열 개 열기 상심 사건`,`멀쩡한 열 개 열기가 서운해했다.`,`한 번에 열지 말고 하나씩 쉰 번.`,`상자를 하나씩 50번 이어서 연다`,`손맛 신봉자`],9:[`0에 가까운 지갑`,`골드가 자로 잰 듯 사라졌다.`,`잔돈만 남기고 다 써 보자. 백에 하나도 안 되게.`,`골드를 1만 넘게 모았다가 백에 하나도 안 남기고 쓴다`,`잔돈 예술가`],10:[`숟가락 든 신청자`,`연수 신청서에서 된장찌개 냄새가 났다.`,`낮 12시와 1시 사이, 연수 다섯 번.`,`낮 12시에서 1시 사이에 연수를 5번 보낸다`,`밥 먹다 신청`],11:[`무지개 옷차림 신고`,`출근길에 색이 너무 많다는 제보.`,`서로 다른 등급 다섯 가지를 함께 끼우자.`,`서로 다른 등급 다섯 가지를 동시에 끼운다`,`걸어 다니는 등급표`],12:[`보스가 외운 이름`,`보스가 먼저 또 오셨냐고 인사했다.`,`이기든 지든 한 보스를 일곱 번.`,`한 보스를 이기든 지든 일곱 번 만난다`,`단골손님`],13:[`거울 앞 팬 미팅`,`사물함 거울이 부끄러워했다.`,`장비 탭에서 내 얼굴을 열 번 눌러 보자.`,`장비 탭에서 내 얼굴을 10번 누른다`,`내 팬클럽 1호`],14:[`눕지 않는 한 가닥`,`빗 세 개가 사표를 냈다.`,`출근 화면에서 머리카락을 끈질기게 눌러 보자.`,`출근 화면에서 주인공의 뻗친 머리카락을 20번 누른다`,`빗도 포기한 머리`],15:[`여섯 칸 줄 맞춤 사건`,`자로 잰 듯 똑같은 숫자가 여섯 개.`,`여섯 칸의 연수 단계를 똑같이 맞추자.`,`여섯 칸의 연수 단계를 모두 같은 숫자로 맞춘다(10 이상)`,`수평 지킴이`],17:[`온몸 테이프 목격담`,`옷자락마다 찌지직 소리가 났다.`,`대리가 되고도 일반 등급 장비만 끼워 보자.`,`대리가 된 뒤 여섯 칸에 모두 일반 등급 장비를 끼운다`,`테이프 한 롤`],18:[`네 번째 알람`,`세 번 져도 알람은 또 울렸다.`,`같은 주에 세 번 지고도 또 나간 사람.`,`같은 주에 세 번 지고 바로 다시 출근한다`,`개근상 후보`],20:[`두 번째 첫인사`,`처음 뵙겠다고 했더니 어제도 봤다고 한다.`,`같은 S가 한 번 더 찾아온 날.`,`같은 S를 두 번 만난다`,`구면`],21:[`짤랑거리는 주머니`,`걸을 때마다 열쇠 소리가 났다.`,`열쇠를 안 쓰고 백 개까지 참아 보자.`,`열쇠를 100개까지 모은다`,`참기 본부장`],25:[`구경만 했는데 지나간 5분`,`의자도 사람도 움직이지 않았다.`,`출근 화면을 켜 두고 5분 동안 손을 떼 보자.`,`출근 화면에서 5분 동안 아무것도 누르지 않는다`,`눈으로 일한 사람`],26:[`합치기 과식 사건`,`철컥 소리가 점심까지 이어졌다.`,`한 번에 열 번 넘게 합쳐 보자.`,`[한 번에 합치기]로 10번 넘게 합친다`,`정비실 영양사`],29:[`금요일 5시 58분의 신청서`,`주말이 2분 남았는데 연수 신청서가 들어왔다.`,`금요일 저녁, 6시 되기 2분 전에 보내자.`,`금요일 오후 5시 58분에 연수를 보낸다`,`2분의 승부사`]};for(const e in ot){const t=s?.cases?.[e];if(!t)continue;const n={...t};[`title`,`clue`,`clue2`,`how`,`badge`].forEach((r,i)=>Object.defineProperty(t,r,{configurable:true,enumerable:true,get:()=>T.cas[e]&&!T.v2?.[e]?n[r]:ot[e][i]}))}{const e=s?.cases?.[16];if(e?.how)e.how=e.how.replace(`책상 위 기념품`,`책상 소품`)}const st=e=>{(T.v2||={})[e]=1;h()};function B(e){if(!u()||T.cas[e])return 0;T.cas[e]=x.today();st(e);l(()=>x.fresh(9,`c`+e,``));if(ne(`codex_ward_openui`)&&m()>=NOCAP.company)l(()=>toast(`사건 공개! ${s.cases[e].title}`));return 1}const ct=()=>c().g2||{},V=()=>l(()=>GEAR2.cells(),[]),H=()=>V().map(e=>e.item?ue(e.item.step):-1);const U=[[`셋이 하나가 된 날`,`장비 셋을 처음 합쳤다. 손에 쥔 건 하나인데 셋보다 무겁다.`,()=>(+ct().n?.merge||0)>0],[`빈칸이 없는 날`,`여섯 칸에 모두 장비를 끼웠다. 이제 빈손 출근은 핑계가 안 된다.`,()=>H().length===6&&H().every(e=>e>=0)],[`이름표가 바뀐 날`,`처음 승진했다. 명함 백 장을 새로 받았는데 줄 사람이 엄마뿐이다.`,()=>(+c().r||0)>0],[`쓴 커피의 날`,`처음 졌다. 보스도 피곤했는지 뒤따라 나오지 않았다.`,()=>(+T.desk[9]||0)>0],[`희귀 장비를 본 날`,`희귀 장비가 처음 왔다. 포장을 뜯는 데 십 분이 걸렸다.`,()=>D.some(e=>M(e.id,2))],[`영웅 장비를 끼운 날`,`처음 영웅 장비를 끼웠다. 할머니께 사진을 보냈더니 어디서 주웠냐고 하신다.`,()=>H().some(e=>e>=3)],[`S를 만난 날`,`이름이 긴 물건이 왔다. 설명서보다 사연이 길다.`,()=>Object.keys(ct().book||{}).length>0],[`전설 장비를 끼운 날`,`처음 전설 장비를 끼웠다. 점심에 짬뽕을 못 먹었다.`,()=>H().some(e=>e>=4)],[`신화의 날`,`신화 장비를 끼우고 지하철을 탔다. 아무도 못 알아봤다.`,()=>H().some(e=>e>=5)],[`맨 위층에 간 날`,`회장이 됐다. 창밖으로 첫 출근 날 걷던 길이 보인다.`,()=>(+c().r||0)>=7]];function lt(){if(!u())return;const e=T.f2||={};let t=0;U.forEach((n,r)=>{if(!e[r]&&l(n[2],false)){e[r]=x.today();T.nw[`9:f`+r]=1;t++}});if(t){h();l(()=>x.dot())}}const W=(e,t,n,r,i,a)=>({k:e,n:t,have:n,need:r,u:i,gift:a});const ut=[()=>[...i.colors.map((e,t)=>W(`g`+t,e.name,O.filter(e=>M(e.id,t)).length,O.length,`칸`,y.gear[t])),...k.map(e=>({...W(`h`+e.id,e.name,d(6).filter(t=>M(e.id,t)).length,6,`칸`,y.late),late:e.from}))],()=>[...rt.map(e=>{const t=F().filter(t=>t.industry===e);return W(e===`common`?`c`:a.indexOf(e),I[e],t.filter(P).length,t.length,`명`,y.group)}),...ae.filter(e=>e<=F().length).map(e=>({...W(`n`+e,`명부 ${e}명`,Math.min(e,it()),e,`명`,y.ten),ten:1}))],()=>rt.map(e=>{const t=L.filter(t=>t.industry===e);return W(e===`common`?`c`:a.indexOf(e),I[e],f(t.map(e=>f(at(e.id)))),t.length*3,`별`)}),()=>a.map((e,t)=>W(t,o[t],z(t),6,`장`,y.album)),()=>d(24).map(e=>W(e,`'${s.outfits[e].name}' 한 벌`,E.bits(T.out[e]),3,`점`,y.cloth)),()=>JOB.map((e,t)=>W(t,`${e[0]} 이력`,E.resN(t),5,`칸`)),()=>a.map((e,t)=>W(t,`${o[t]} 동료`,d(4).filter(e=>T.mate[t*4+e]).length,4,`명`,y.mates)),()=>[],()=>d(3).map(e=>W(e,s.deskSets[e],d(4).filter(t=>E.deskLv(e*4+t)>=10).length,4,`개`,y.desk)),()=>d(6).map(e=>W(`q`+e,`명언 ${e+1}쪽`,Math.max(0,Math.min(10,E.quoN()-e*10)),10,`줄`,y.page))];const dt={2:e=>L.forEach(t=>at(t.id).forEach((n,r)=>n&&e(`m2:${t.id}#${r}`,y.boss[r]))),3:e=>{for(const t in T.shot){if(T.shot[t]>0)e(t+`a`,y.shot);if(T.shot[t]>1)e(t+`b`,y.gold)}},5:e=>{for(const t in T.res)e(t,y.resume)},6:e=>d(24).forEach(t=>E.mateLv(t)>4&&e(`m`+t,y.friend)),9:e=>{for(const t in T.cas)e(`x`+t,y.case);for(const t in T.f2||{})e(`f`+t,y.first)}};function en(e=-1){const t=[];d(10).forEach(n=>{if(e>=0&&e!==n)return;const r=(e,r)=>{if(!T.got[n+`:`+e])t.push({b:n,id:n+`:`+e,g:r})};for(const e of ut[n]())if(e.gift&&e.need&&e.have>=e.need)r(`r`+e.k,e.gift);dt[n]?.(r)});for(const n of T.o2||[])if((e<0||e===n.b)&&!T.got[n.id]){const e=t.findIndex(e=>e.id===n.id);if(e>=0)t.splice(e,1);t.push(n)}return t}function tn(){if(T.o2||!u())return;g();if(!m()&&!+c().r){T.o2=[];return h()}let e=[];$.raw=1;try{e=E.gifts()}catch(e){console.error(e)}finally{$.raw=0}T.o2=e.map(e=>{const t=COIN23.norm(NOCAP.codex(e.g)),n={};for(const e of v)if(t[e]>0)n[e]=t[e];return{b:e.b,id:e.id,g:n}}).filter(e=>Object.keys(e.g).length);const t=Math.min(y.kit,f(Object.values(c().item?.n||{}).map(e=>+e||0)));if(t)T.o2.push({b:7,id:`7:kit`,g:{gold:t*20}});const n=m(),r=i.promo.week,a=e=>f(r.map(t=>+(e>t))),o=N();let s=``;for(let e=1;e<=n;e++){const t=l(()=>BOSSPAT.pickId(e,a(e),s),``);if(t){s=t;if(!o.met2)o.bosses[t]=(o.bosses[t]||0)+1}}o.met2=1;for(let e=Math.max(1,n-11);e<=n;e++)sn(e,1);if(+c().week?.lose>0&&!T.desk[9])T.desk[9]=1;h()}const nn=e=>{const t=+c().ind||0,n=l(()=>PBG.codex(`bg/`+(globalThis.TRIP23?.album?.(e)||PBG.at(e,t))),``);return/^spx/.test(n)||!n?`sp-`+t:n};const rn=e=>8+(e.startsWith(`sp`)?+e.slice(3):a.indexOf(e.split(`-`)[0])),an=e=>E.wear(E.OUT[rn(e)]).body,on=e=>window.SKIN22_ART?.on39?.()?!!l(()=>SKIN22_ART.worn(c()),null):E.hero().body===an(e)&&!l(()=>PSKIN.wearing(),0);function sn(e,t){const n=nn(e),r=E.shotLv(n),i=!t&&on(n)?2:1;if(i<=r)return 0;T.shot[n]=i;T.when[n]={d:x.today(),look:E.hero()};l(()=>t?0:x.fresh(3,n,``));const o=n.startsWith(`sp`)?+n.slice(3):a.indexOf(n.split(`-`)[0]),s=z(o);l(()=>x.cloth(8+o,(s>=2?1:0)|(s>=4?2:0)|(s>=5?4:0),1));if(dn()>=3)B(7);return i}let cn=0;function ln(){if(cn)return;const e=g(),t=c().album24?.shots;if(e.gold39)return void(cn=1);if(!Array.isArray(t)||!Object.values(T.shot).some(Boolean))return;cn=e.gold39=1;const n=new Set(Object.keys(T.shot).filter(e=>T.when[e]?.look?.body===an(e)));for(const e of t){const t=e&&e.w>0&&!e.of&&!e.old&&!e.s&&l(()=>nn(e.w),``);if(t&&e.b===an(t))n.add(t)}for(const e of n)if(E.shotLv(e)===1&&T.out[rn(e)]&2){T.shot[e]=2;T.nw[`3:`+e]=1}h();l(()=>x.dot())}const un=Object.entries(s?.places||{}).flatMap(([e,t])=>t.map((t,n)=>/고양이/.test(t.photo)?`${e}-${n}`:0)).filter(Boolean),dn=()=>un.filter(e=>E.shotLv(e)).length;const er=new WeakSet;let G=0;function tr(e,t,n){if(!u()||!e||er.has(e))return;er.add(e);if(!t)return;const r=N(),i=L.some(e=>e.id===t)?`bosses`:`kills`;r[i][t]=(r[i][t]||0)+1;if(i===`bosses`&&n)G=t;h()}const nr=e=>l(()=>WEEKFIGHT.pickBoss(window.TRUTH?TRUTH.bossWeek(e):e,c().ind||0)?.mob2Id,``)||l(()=>BOSSPAT.pickId(e,c().r||0),``);let rr=0,ir=0,ar=0,or=0,sr=0,cr=0,lr=Date.now(),ur=0;const dr=typeof BUS!==`undefined`?BUS:window.BUS,K=(e,t)=>dr?.on?.(e,(...n)=>{if(u())try{t(...n)}catch(t){console.error(`p-book2`,e,t)}});const ei=e=>V().some(t=>t.item?.id===e);K(`g2:open`,e=>{const t=g(),n=e.items||[];const r=n.filter(e=>e.id===`badge`).length;if(r&&!ei(`badge`)){t.tie+=r;if(t.tie>=10)B(0)}if(e.how!==`win`&&e.how!==`lose`&&e.how!==`first`&&e.how!==`gift`){t.one=e.n===1?t.one+1:0;if(t.one>=50)B(5)}});K(`g2:add`,e=>{const t=e.item?.id;if(/^s\d\d$/.test(t||``)&&!e.first&&e.how!==`undo`)B(20)});K(`wear`,()=>{const e=g(),t=H();if(ei(`badge`))e.tie=0;const n=V()[1]?.item,r=n?n.id+n.step:``;if(r!==ti){ti=r;rr=Date.now()}if(new Set(t.filter(e=>e>=0)).size>=5)B(11);if((+c().r||0)>=2&&t.length===6&&t.every(e=>e===0))B(17)});let ti=``;K(`merge`,(e=1)=>{e=+e||1;x.desk(2,e*2);if(e>1)x.desk(7,e-1);if(te().getHours()===2)B(1);if(e>=10)B(26)});K(`g2:train`,e=>{const t=te(),n=t.getHours(),r=g();ar=1;r.peek=0;x.desk(4,Math.max(1,e.up?f(e.up):(e.to||0)-(e.from||0)));if(n===12){const e=x.today();if(r.noonD!==e){r.noonD=e;r.noon=0}if(++r.noon>=5)B(10)}if(t.getDay()===5&&n===17&&t.getMinutes()===58)B(29);const i=c().g2?.L||[];if(i.length===6&&i[0]>=10&&i.every(e=>e===i[0]))B(15)});K(`job`,(e,t,n)=>{if(n||window._crPreview22||c().career?.trial)return;setTimeout(()=>{if(!window._crPreview22&&!c().career?.trial&&!document.body.classList.contains(`cr-try`))l(()=>E.sync(0))},80)});K(`grow:self`,e=>x.desk(5,Math.max(1,e?.up||1)));K(`week:win`,e=>{if(!e?.week)return;const t=G||nr(e.week),n=g();if(!G&&t)N().bosses[t]=(N().bosses[t]||0)+1;G=0;if(t){n.boss[t]=(n.boss[t]||0)+1;if(n.boss[t]>=7)B(12)}n.lose=0;sn(e.week);if(V().length&&!V()[0].item)B(4)});K(`week:lose`,e=>{const t=g(),n=e?.week||m()+1,r=G||nr(n);G=0;x.desk(9);if(r){t.boss[r]=(t.boss[r]||0)+1;if(t.boss[r]>=7)B(12)}if(t.loseW!==n){t.loseW=n;t.lose=0}t.lose++;t.loseAt=Date.now()});K(`eco:change`,e=>{if(e.k===`key`&&ECO2.have(`key`)>=100)B(21);if(e.k===`gold`){const e=ECO2.have(`gold`);if(e>=1e4)or=Math.max(or,e);if(or&&e<or/100)B(9)}});for(const e of[`wear`,`merge`,`promote`,`g2:add`,`week:lose`,`week:win`])K(e,()=>setTimeout(lt,0));addEventListener(`pointerdown`,e=>{lr=Date.now();const t=e.target;if(!u()||!t?.closest)return;if(t.closest(`.lk-me`)){if(++sr>=10)B(13)}if(!T.cas[14]&&!l(()=>PARTS2.open.length,0)&&!window.WEEKUI?.s){const n=document.querySelector(`#pday-cv`),r=n?.getBoundingClientRect();if(r?.width&&!t.closest(`button`)){const t=r.width/390,i=l(()=>HOME3.meH(!!n.closest(`.pday-sm`)),160)*t,a=r.left+l(()=>HOME3.seat(3).me[0],125)*t,o=r.bottom-14*t;if(Math.abs(e.clientX-a)<i*.36&&e.clientY>o-i*1.12&&e.clientY<o-i*.5&&++cr>=20)B(14)}}},true);setInterval(()=>{if(!u()||document.hidden)return;ic();ln();const e=l(()=>PARTS2.open,[]),t=g();if(e.includes(`train`)){if(!ir){ir=1;ar=0}}else if(ir){ir=0;if(!ar&&++t.peek>=3)B(3)}if(e.includes(`odds`)){const e=document.querySelector(`.bx-odd, .bx23-odds`),t=e&&[e,...e.querySelectorAll(`*`)].find(e=>e.scrollHeight>e.clientHeight+16&&/auto|scroll/.test(getComputedStyle(e).overflowY));ur=e&&(!t||t.scrollTop+t.clientHeight>=t.scrollHeight-8)?ur+.5:0;if(ur>=10)B(24)}else ur=0;if(!T.cas[25]&&!e.length&&Date.now()-lr>3e5&&document.querySelector(`#pday-cv`)?.offsetWidth&&!window.WEEKUI?.s)B(25)},500);function ni(){const e=window.ECO2;if(!e||e.begin.bk2)return;const t=e.begin;e.begin=e=>{const n=t(e);if(n&&u()){if(rr&&Date.now()-rr<1e4)B(2);const e=g();if(e.lose>=3&&e.loseW===(n.week||m()+1)&&Date.now()-(e.loseAt||0)<6e5)B(18)}return n};e.begin.bk2=1}if(s?.desk){Object.assign(s.desk[2],{by:`합칠 때 보탠 장비`,unit:`개`});Object.assign(s.desk[4],{by:`연수로 오른 단계`,unit:`단계`});Object.assign(s.desk[5],{by:`자기 계발로 오른 단계`,unit:`단계`});s.desk[6].by=`집에 보낸 사람`}d(6).forEach(e=>{const t=s?.outfits?.[18+e];if(t)Object.defineProperty(t,"from",{configurable:true,enumerable:true,get:()=>{const[,t,n,r]=Z[18+e];return`${t}, 지금 ${p(Math.min(r,n()))}/${r}`}})});d(6).forEach(e=>{const t=s?.outfits?.[8+e];if(t)t.from=`${I[a[e]]} 사진 다섯 장 모으기`});const ri=(e,t)=>l(()=>PARTS2.pic(e,ii[t]).src,`prime/art/p/gear.webp`),ii=i.colors.map(e=>i.steps.findIndex(t=>t.color===e.id)),ai=(e,t)=>l(()=>PARTS2.nameOf(e,ii[t]),``);const oi=e=>{const t=+c().r||0,n=l(()=>e._isBoss?window.PWHO?.roleName?.(e.id,t,e.name):t>=5?window.PDAYS?.look?.(e.id,t)?.name:``,``)||e.name;return n};const si=e=>{const t=oi(e),n=t!==e.name&&l(()=>window.BOSS23?.artKeyOf?.({name:t}),``);if(n)return`rooftop/boss23/${n}-idle.webp`;const r=window.MOB_HAVE?.[e._isBoss?`boss`:`mob`]?.[e.id]||(Array.isArray(e.pic)?e.pic[0]:e.pic);return r&&!String(r).startsWith(`draw:`)?r:``};const q=(e,t=``)=>`<img src="${e}" alt="" draggable="false" ${t}>`,ci=e=>{const t=si(e);return t?q(t,window.FACING?FACING.styleAttr(t,-1,e.id):``):``};const li=()=>{const e=+c().ind||0;return[`common`,a[e],...a.filter((t,n)=>n!==e)]},di=e=>e===`common`?`c`:a.indexOf(e);const ea=(e,t)=>{const n=e.need-e.have,r=e.gift?`<b class="bk2-l">${w(e.gift)}</b>`:e.note||``;return t?e.got||(e.gift?`이 줄은 다 모았어요`:e.note||``):e.gift?`<em>${n}${e.u}</em> 더 모으면 ${r}`:r};function ta(e,t={}){const n=e=>Object.fromEntries(ut[e]().map(e=>[e.k,e])),r=(t,r)=>{const i=e[t].rows;e[t].rows=()=>{const e=n(t);return i().map(t=>{const n=e[t.k];return r({...t,gift:n?.gift||null,ben:``,note:``},n)||t})}};Object.assign(e[0],{full:`장비 도감`,tot:O.length*6+(m()>=45?k.length*6:0),pay:`만난 물건이 한 칸씩 남아요`,col:4,have:()=>f(D.map(e=>k.includes(e)&&m()<45?0:f(d(6).map(t=>+M(e.id,t))))),rows:()=>{const e=n(0),t=(e,t)=>({id:`${e.id}-${t}`,on:M(e.id,t),h:q(ri(e.id,t),window.ROOFTOP?.illustration(e.id)),nm:ai(e.id,t),s:``,it:e,c:t});return[...d(6).map(n=>({...e[`g`+n],c4:1,cells:O.map(e=>t(e,n))})),...k.map(n=>({...e[`h`+n.id],lock:m()>=n.from-1||d(6).some(e=>M(n.id,e))?``:`${n.from}주차`,cells:d(6).map(e=>t(n,e))}))]}});Object.assign(e[1],{tot:F().length,pay:`집에 보낸 사람이 적혀요`,have:it,rows:()=>{const e=n(1);return li().map(t=>({...e[di(t)],cells:F().filter(e=>e.industry===t).map(e=>({id:`e:`+e.id,on:!!P(e),h:ci(e),nm:oi(e),s:P(e)?`${p(P(e))}번`:``,mob:e}))}))}});Object.assign(e[2],{tot:L.length,pay:`많이 보낼수록 별이 붙어요`,have:()=>L.filter(e=>R(e.id)).length,rows:()=>{const e=n(2);return li().map(t=>({...e[di(t)],note:`별마다 상이 있어요`,cells:L.filter(e=>e.industry===t).map(e=>({id:`m2:`+e.id,on:R(e.id)>0,h:ci(e),nm:window.PWHO?.roleName?.(e.id,c().r,e.name)||e.name,st:at(e.id),mobBoss:e,wins:R(e.id)}))}))}});e[3].pay=`한 주를 이기면 저절로 찍혀요`;r(3,e=>{e.cells=e.cells.map(e=>({...e,s:e.gold?`금테 사진`:e.on?`사진`:``}));return e});{const t=e[4].rows;e[4].tot=window.SKIN22_ART?.on39?.()?T.out.filter(e=>e===7).length:24;e[4].pay=`힘은 그대로, 멋만 달라져요`;e[4].have=()=>T.out.filter(e=>e===7).length;e[4].rows=()=>t().map(e=>({...e,gift:null,ben:``,note:`한 벌마다 ${w(y.cloth)}`})).map(e=>e.k===`o3`?{...e,n:`오래 다니면 받는 옷`}:e)}e[5].pay=`승진한 자리가 한 칸씩 남아요`;r(5,e=>{e.note=`한 칸마다 ${w(y.resume)}`;return e});e[6].pay=`한 주를 이기면 명함을 받아요`;r(6,e=>e);e[7].pay=`골드로 골라서 들여놔요`;e[7].full=`탕비실`;r(7,e=>{e.note=`한 주를 이길 때마다 골드 ${TXT23.eul(y.won)} 받아요`;return e});e[8].pay=`하던 일을 하면 저절로 자라요`;e[8].full=`책상 소품`;r(8,e=>{e.n2=e.n;e.need10=1;return e});e[9].tot=100;e[9].pay=`날마다 한 줄씩 적혀요`;e[9].have=()=>E.quoN()+E.casN()+Object.keys(T.f2||{}).length;{const n=e[9].rows,r=t.noteTab||0;e[9].rows=()=>r===2?[{...W(`f`,`처음 있는 날`,Object.keys(T.f2||{}).length,U.length,`날`),note:`하루마다 ${w(y.first)}`,cells:U.map((e,t)=>({id:`f`+t,on:!!T.f2?.[t],t:T.f2?.[t]?e[0]:`아직 오지 않은 날`}))}]:n().map(e=>r===1?{...e,gift:null,ben:``,note:`사건 하나마다 ${w(y.case)}`}:{...e,gift:y.page,ben:``})}return e}const na=[[`pen`,1],[`suit`,0],[`badge`,1],[`cup`,0],[`watch`,2],[`jacket`,3],[`badge`,3],[`glasses`,4],[`cup`,5],[`suit`,4]],ra=q(`cut/ui/book-icons/10.webp`);const ia=(e,t,n=`mint`)=>`<button type="button" class="l-btn mid ${n}" ${t}>${e}</button>`,aa=ia(`확인`,`data-ok="1"`);function oa(e,t,n,r){if(t>2&&!/^f\d$/.test(n)){const i=r(e,t,n);if(!i)return i;const o=i.v,c=i.x,l=c.on;if(t===3){const e=c.id.startsWith(`sp`)?+c.id.slice(3):a.indexOf(c.id.split(`-`)[0]);o.tx=l?o.tx:`${I[a[e]]}에서 일하는 주에 여기까지 가서 이기면 찍혀요`;o.kv=[[`금테 사진`,c.gold?`찍었어요`:window.SKIN22_ART?.on39?.()?`옷장의 옷 입고 이기기`:`'${s.outfits[8+e].name}' 입고 이기기`],...T.when[c.id]?[[`찍은 날`,T.when[c.id].d]]:[]];if(!l)o.foot=ia(`출근하러 가기`,`data-to="tap"`,``)}if(t===4){o.kv=[[`모은 옷가지`,`${E.bits(T.out[+c.id])} / 3점`]];if(!l)o.foot=aa}if(t===5)o.kv=[[`축하 선물`,b(y.resume)],...l?[[`발령 난 날`,T.res[c.id]]]:[]];if(t===6){const e=E.mateLv(+c.id),t=E.FLV[e];o.tx=l?o.tx:`${I[a[+c.id>>2]]}에서 한 주를 이기면 명함을 받아요`;o.kv=[[FIXW(`친밀도`),l?`${e}단계${t?` (${T.mate[+c.id]}/${t}장)`:``}`:`아직 몰라요`],[FIXW(`친밀도 5단계 선물`),b(y.friend)]];if(!l)o.foot=ia(`출근하러 가기`,`data-to="tap"`,``)}if(t===7)o.kv=[[`별`,`${T.snack[+c.id]} / 5`]];if(t===8)o.kv=o.kv.filter(e=>e[0]!==`골드 획득`);if(t===9&&!o.pic)o.pic=ra;if(o.grade===5)o.grade=4;if(t===9&&String(c.id)[0]===`c`&&!l)o.kv=[o.kv[0],[`풀면`,`배지, ${b(y.case)}`]];return i}const i=e[t].rows().filter(e=>!e.lock||e.have).flatMap(e=>e.cells),o=i.find(e=>String(e.id)===String(n))||i[0];if(!o)return null;if(t===0){const{it:e,c:t,on:n}=o,r=l(()=>GEAR2.bag(1).filter(n=>n.id===e.id&&ue(n.step)===t).reduce((e,t)=>e+(t.n||1),0),0);return{flat:i,x:o,v:{grade:[0,2,4,9,6,7][t],cat:`장비 도감, ${A[t]}`,stars:0,maxStars:0,pic:o.h,nm:o.nm,tx:n?l(()=>LOCKER.TALE[e.id][t],`${e.name}, ${A[t]}`):t?`${A[t-1]} 셋을 합치거나 상자에서 만나요`:`상자를 열면 만나요`,kv:n?[[`지금 가진 것`,r?`${r}개`:`없어요`],[`한 번 만난 칸은`,`그대로 남아요`]]:[],foot:n?aa:ia(`상자 열러 가기`,`data-to="draw"`,``)}}}if(t===1){const e=o.mob;return{flat:i,x:o,v:{grade:6,cat:`퇴근 명부`,stars:0,maxStars:0,pic:o.h,nm:o.on?oi(e):`아직 못 만난 사람`,tx:o.on?e.after||e.lore?.[0]||``:`${I[e.industry]}에서 이기면 만나요`,kv:[[`퇴근시킨 횟수`,`${p(P(e))}번`]],foot:aa}}}if(t===2){const e=o.mobBoss,t=en(2).filter(e=>e.id.startsWith(`2:${o.id}#`)),n=o.wins,r=ie.findIndex(e=>n<e);return{flat:i,x:o,v:{grade:7,cat:`보스 기록, ${e.floor||`본사`}`,stars:o.st.filter(Boolean).length,maxStars:3,pic:o.h,showColor:true,nm:o.nm||e.name,tx:e.say?.in?`“${e.say.in}”`:``,kv:[[`퇴근시킨 횟수`,`${n}번`],...ie.map((e,t)=>[`${e}번 보내면`,n>=e?T.got[`2:${o.id}#${t}`]?`받았어요`:b(y.boss[t]):b(y.boss[t])])],lore:(e.lore||[]).map(e=>({ok:n>0,txt:n>0?e:`퇴근시키면 적혀요`})).slice(0,n>0?9:1),P:t,foot:t.length?ia(`상 받기`,`data-tk="1"`):aa}}}const c=+String(o.id).slice(1),u=U[c];return{flat:i,x:o,v:{grade:6,cat:`업무 수첩, 처음 있는 날`,stars:0,maxStars:0,pic:q(ri(...na[c]),window.ROOFTOP?.illustration(na[c][0])),nm:o.on?u[0]:`아직 오지 않은 날`,tx:o.on?u[1]:`이 줄은 그날이 오면 저절로 적혀요`,kv:o.on?[[`그날`,T.f2[c]]]:[[`그날이 오면`,b(y.first)]],foot:aa}}}function sa(e,t,n){const r=d(10).flatMap(t=>(t===9?[]:e[t].rows()).filter(e=>e.gift&&!e.lock&&e.have<e.need).map(e=>({b:t,r:e}))).sort((e,t)=>(t.r.have>0)-(e.r.have>0)||e.r.need-e.r.have-(t.r.need-t.r.have));const i=r[0];if(!i)return{b:9,r:{cells:[]},left:0,pic:q(t(9)),ttl:`오늘도 한 줄`,rew:`날마다 수첩에 한 줄씩 적혀요`,gem:0,piece:0};const{b:a,r:o}=i,s=o.need-o.have,c=o.cells.find(e=>!e.on),l=a===0?`${o.n} 장비`:a===4?o.n:`${o.n} ${n[a]}`;return{b:a,r:o,left:s,pic:a<3&&c?.h?`<span class="bk2-near ${c.on?``:`no`}">${c.h}</span>`:q(t(a)),ttl:`${l} <em>${s}${o.u}${s<=4?`만`:``} 더!</em>`,rew:w(o.gift),gem:0,piece:0}}function ca(){const e=it(),t=ae.find(t=>e<t&&t<=F().length),n=N(),r=f(Object.values(n.kills).map(Number))+f(Object.values(n.bosses).map(Number));return`<section class="pb-set pb-ex"><div class="pb-board pb-ex-hd"><span class="l-tape orange">지금까지 ${p(r)}번 보냈어요</span><small>${e}명을 만났어요</small></div>${t?`<div class="bk2-ten"><div class="l-bar mint" style="--v:${(e%10/10).toFixed(2)}"><b>${e} / ${t}명</b></div><p>${t}명을 채우면 ${w(y.ten)}</p></div>`:``}</section>`}const la=(e,t)=>v.filter(t=>e[t]>0).map(t=>`<div class="l-row bk2-row"><span class="l-tile"><img src="${C[t]}" alt=""></span><b>${_[t]} ${p(e[t])}${re[t]}</b><p>${{gem:`열쇠와 꾸미기를 살 때 써요`,key:`상자를 열 때 써요`,book:`연수를 보낼 때 써요`,gold:`자기 계발을 할 때 써요`}[t]}</p></div>`).join(``)+`<p class="bk2-cnt">상 ${t}개를 받았어요</p>`;const ua=[[`한 번 만나면 그대로 남아요`,`장비를 합치거나 바꿔도 칸은 비지 않아요.`],[`한 줄을 채우면 상이 있어요`,`열쇠, 교재, 다이아, 골드를 받아요.`],[`빈칸을 누르면`,`어디서 만나는지 알려 줘요.`],[`탕비실과 내 자리`,`골드로 비품과 물건을 골라 들여놔요.`]];NOCAP.snack=(e,t)=>{const n=l(()=>ECO2.have(`gold`),0)>=y.snack;if(t&&!n)setTimeout(()=>l(()=>toast(`골드가 모자라요`)),0);return t?n&&!!ECO2.pay({gold:y.snack},`snack`)&&(h(),true):[`골드 ${y.snack}`,n]};const da=()=>l(()=>+ECO2.wage().gold,0),eo=i.promo.names,to=()=>l(()=>TM.find(`trip`),[]);const no=[`파지 수거`,`비품 구매`,`도장집 방문`,`수금`];function ro(e){if(e?.pay2)return e.pay2;const t=no.indexOf(e?.go||e?.n);if(t<3)return y.trip[Math.max(0,t)];return g().coin===x.today()&&!e.go?y.more:{gold:Math.max(1,Math.round(da()*y.coin))}}const io=()=>Math.min(4,2+d(6).filter(e=>z(e)>=6).length),ao=e=>{const t=[`key`,`book`].filter(t=>e?.[t]>0).map(t=>({i:C[t],t:_[t],n:e[t],u:re[t]})),n=COIN23.norm({piece:e?.piece||0,room:e?.room||0}).gold;return n>0?[...t,{i:`gold`,t:_.gold,n,u:``}]:t};K(`timerStart`,e=>{if(e?.kind===`trip`&&e.gold>0)g().coin=x.today()});const oo=e=>Math.round(da()*(y.salary[e]||0));const J={draw10:[`상자 10개 열기`,`상자를 열 번만 열어요`,`a`],clean3:[`장비 3번 합치기`,`셋을 하나로, 세 번만`,`a`],prep1:[`장비 바꾸기 또는 연수 보내기`,`둘 가운데 하나를 한 번만`,`b`]};const so=e=>e.map(e=>{const[t,n,r]=J[e.id]||J.clean3,i=y.errand[r],a=b(i);return{...e,title:t,desc:n,rewardId:`g2-`+r,rewardName:a,num:a,sub:``,badge:``,featured:false}});const co=e=>{const t=se(y.errand[String(e).slice(3)]||y.errand.a,`errand`);return{kind:`gold`,id:e,count:t.gold}};const lo=(e,t)=>l(()=>STREAK.tickErrand(e,t));K(`g2:train`,()=>lo(`prep`,1));K(`merge`,(e=1)=>+e>1&&lo(`clean`,e-1));const uo=e=>({draw:`상자를 ${e.target}개 열면 끝나요`,clean:`장비를 ${e.target}번 합치면 끝나요`})[e.kind]||`장비를 바꾸거나 연수를 한 번 보내면 끝나요`,es=e=>l(()=>PARTS2.go(e.kind===`draw`?`draw`:e.kind===`clean`?`merge`:l(()=>PARTS2.has(`train`)&&ne(`gear_training`),false)?`train`:`gear`));const ts=()=>[[`gold`,l(()=>ECO2.have(`gold`),0)]].map(([e,t])=>`<span class="l-pill" aria-label="${_[e]} ${p(t)}"><img src="${C[e]}" alt="">${p(t)}</span>`).join(``);const ns=e=>String(e).replace(/믹스커피를 두었어요/,`열쇠를 두었어요`);const rs=e=>{if(!u()||!ne(`my_room`))return 0;const t=g();let n=0;for(const r of window.ROOMD?.cozy?.steps||[])if(r.k===`tick`&&r.at<=e&&r.at>t.cozy){t.cozy=r.at;n++}if(n){se({gold:y.cozy.gold*n},`cozy`);l(()=>toast(`아늑함 ${t.cozy}!<br>골드 ${TXT23.eul(y.cozy.gold*n)} 받았어요`))}return n};const is=e=>O.filter(t=>M(t.id,e)).length,as=e=>F().filter(t=>t.industry===a[e]&&P(t)).length,os=e=>z(e)>0||(T.boss?.[a[e]+`-0`]?.w||0)+(T.boss?.[a[e]+`-1`]?.w||0)>0;const Y={w3:[`장비 도감 희귀 여덟 칸 채우기`,()=>is(2)>=8],p3:[`장비 도감 영웅 여섯 칸 채우기`,()=>is(3)>=6],f5:[`장비 도감 전설 네 칸 채우기`,()=>is(4)>=4],w7:[`장비 도감 신화 네 칸 채우기`,()=>is(5)>=4],a4:[`신화 장비 처음 만나기`,()=>D.some(e=>M(e.id,5))],a0:[`40주차 퇴근하기`,()=>m()>=40],a1:[`퇴근 명부에서 마흔 명 만나기`,()=>it()>=40],a2:[`보스 별 열두 개 모으기`,()=>f(L.map(e=>f(at(e.id))))>=12]};d(6).forEach(e=>{Y[`t`+(6+e)]=[`${I[a[e]]} 사람 여섯 명 만나기`,()=>as(e)>=6];Y[`b`+e]=[`${I[a[e]]}에서 한 주 이기기`,()=>os(e)]});const ss={p2:[`사람 3,000명 퇴근시키기`,3e3],k7:[`사람 500명 퇴근시키기`,500],p4:[`장비 300개 합치기`,300],s1:[`상자 300개 열기`,300],f3:[`상자 1,000개 열기`,1e3],r3:[`상자 2,000개 열기`,2e3],h7:[`상자 4,000개 열기`,4e3],s2:[`연수 60단계 보내기`,60],k8:[`연수 20단계 보내기`,20],s4:[`사진 24장 모으기`,24],n4:[`사진 12장 모으기`,12],f6:[`'눈 덮인 휴게소' 사진 찍기`],m2:[`도감 책상 소품: 장비 14개 합치기`],m5:[`도감 책상 소품: 자기 계발 1단계`],m6:[`도감 책상 소품: 사람 69명 퇴근시키기`]};for(const e of window.ROOMD?.items||[]){const t=e.get,n=t?.test;if(!n)continue;if(Y[e.id]){t.text=Y[e.id][0];t.test={k:`goal`,id:e.id,old:n}}else if(ss[e.id]){const[r,i]=ss[e.id];t.text=r;if(i&&i<n.n)t.test={...n,n:i}}else if(n.k===`make`){const e=n.cost+100*Math.round((n.mat?.[0]||0)/200+(n.mat?.[1]||0)/60);t.test={k:`shop`,cost:e,r:n.r};t.text=`골드 ${p(e)}, ${eo[n.r]}부터`}else if(/^도감 책상 위 기념품/.test(t.text))t.text=t.text.replace(`책상 위 기념품`,`책상 소품`)}const cs=e=>!!l(()=>Y[e.id][1](),0);for(const e of window.ROOMD?.cozy?.steps||[])if(e.k===`hold`){e.k=`tick`;e.text=`골드 ${y.cozy.gold}`}else e.text=`날마다 커피 한 잔 더`;{const e=window.TMD?.corpCard?.list?.find(e=>e.id===`cut`);if(e)e.name=`골드 100`}{const e=window.CAREER?.ui?.table;if(e)e.how=[`아래 메뉴에서 승진을 누른다`,`이번 직급의 조건 두세 가지를 채운다`,`승진하기를 누르고 부서나 갈래를 고른다`,`새 옷과 직함, 열쇠와 다이아를 받는다`]}const ls=e=>e?i.promo.cond[e-1].join(`<br>`):`첫 출근`,us=(e,t)=>t?`열쇠 ${i.promo.keys[t-1]}, 다이아 ${i.promo.dia[t-1]}${i.promo.s[t-1]?`, S 하나 고르기`:``}`:e.openWhat;{const e=window.OPEN_DATA,t=[`boss_consumables`,`hard_guest`];for(const n of t){delete NOCAP.WHEN[n];const t=e?.byId?.[n];if(t){t.gone=1;t.selfRule={week:9999};t.giftPay=null}}if(e)e.items=e.items.filter(e=>!t.includes(e.id))}const ds=()=>{const e=window.PASS;for(const t of Object.values(e?.CFG?.tiers||{})){if(!t?.maxSpeed)continue;t.adSkip=false;t.sub=`${t.maxSpeed}배속, 날마다 보급 열쇠 ${t.dailyKey}개`}const t=window.SPEED?.SAY;if(t){t.adLeft=e=>`오늘 ${e}번 남음`;t.tasteSub=`처음 한 번`}};const ec=(e,t=Boolean)=>Object.values(e||{}).filter(t).length,X=e=>+T.desk[e]||0,tc=()=>L.filter(e=>R(e.id)).length,nc=()=>f(D.map(e=>f(d(6).map(t=>+M(e.id,t))))),rc=()=>f(a.map((e,t)=>z(t)));const Z={18:[`출근 15일`,`열다섯 날 출근하기`,()=>X(0),15],19:[`휴식 보상 30번`,`자리 비운 보상 서른 번 받기`,()=>X(3),30],20:[`져 보기 10번`,`열 번 져 보기`,()=>X(9),10],21:[`영웅 네 칸`,`장비 도감 영웅 네 칸 채우기`,()=>is(3),4],22:[`외근 30번`,`외근 서른 번 보내기`,()=>X(8),30],23:[`비품 18가지`,`탕비실 비품 열여덟 가지 모으기`,()=>ec(T.snack),18]};const ic=()=>{for(const e in Z)if(T.out[e]!==7&&Z[e][2]()>=Z[e][3]){x.cloth(+e,7);h()}};const ac={1:[`뽑기 입문자`,`상자 100개 열기`,()=>X(1),100],2:[`상자계의 큰손`,`상자 2,000개 열기`,()=>X(1),2e3],7:[`철컥 소리를 들은 사람`,`처음으로 셋을 합치기`,()=>X(7),1],8:[`걸린 물건 전문가`,`장비 도감 20칸 채우기`,nc,20],9:[`비품 대장 지킴이`,`장비 도감 40칸 채우기`,nc,40],10:[`연수원 단골`,`연수로 50단계 올리기`,()=>X(4),50],11:[`져도 웃는 사람`,`세 번 져 보기`,()=>X(9),3],18:[`찰칵 담당`,`금테 사진 세 장 모으기`,()=>ec(T.shot,e=>e>1),3],27:[`책상과 한 몸`,`30주차 퇴근하기`,m,30],28:[`야근 전구 담당`,`120주차 퇴근하기`,m,120]};const oc={0:0,2:1,4:2,9:3,10:4,11:5};const Q={io:null,old:1,LATEW:Z,NICK:ac,dress:ic,cust:{crown:()=>[tc(),6,`보스 6명`,`서로 다른 보스 여섯 명을 퇴근시키면 받아요.`],book:()=>[nc(),30,`도감 30칸`,`장비 도감을 30칸 채우면 받아요.`],app:()=>[X(4),10,`연수 10단계`,`연수로 장비를 10단계 올리면 받아요.`],shot5:()=>[rc(),5,`사진 5장`,`사진첩에 사진을 5장 모으면 받아요.`],it5:()=>[z(0),5,`스타트업 사진 5장`,`사내 스타트업 사진을 5장 모으면 받아요.`]},hook(e,t){Q.io={lists:e,cust:t};const n=Q.old;Q.old=0;return n},out(e,t,n){if(e>17){const[t,n,r,i]=Z[e];return{s:t,l:`${n}에 성공하면 받아요. 지금 ${p(Math.min(i,r()))}/${i}.`,c:[`#fff0c4`,`#f0a040`]}}const r=[2,4,5][t];return{s:`${[`스타트업`,`식당`,`병원`,`건설`,`방송`,`물류`][e-8]} 사진 ${r}`,l:`${I[a[e-8]]} 사진을 ${r}장 모으면 받아요. 지금 ${z(e-8)}장.`,c:n}},list(e,t){const n=()=>c().ward?.got||{};if(e===`floor`||e===`back`){const r=e===`floor`?`발판`:`뒤판`;return t.flatMap(t=>{if(t.id[0]!==`t`)return[t];const i=+t.id.slice(1),a=oc[i],o=t.own;if(a==null)return o()||n()[e+`:`+t.id]?[{...t,n:`예전 ${r} ${i+1}`}]:[];const s=t.src;return[{...t,n:`${A[a]} ${r}`,own:()=>o()||D.some(e=>M(e.id,a)),src:()=>({...s(),s:`${A[a]} 만나기`,l:`${A[a]} 장비를 처음 만나면 받아요.`})}]})}if(e===`bg`)return t.map(e=>{if(e.fr)return e;const t=e.src,[n]=e.id.split(`-`);return{...e,src:()=>({...t(),s:n===`sp`?`특별 장소`:`${[`스타트업`,`식당`,`병원`,`건설`,`방송`,`물류`][a.indexOf(n)]} 사진`,l:`여기서 한 주를 이기면 사진과 함께 받아요.`})}});if(e===`nick`)return t.map((e,t)=>{const r=ac[t];if(!r)return e;const i=()=>!!n()[`n`+t],a=()=>!!n()[`m`+t]||r[2]()>=r[3]&&!!(n()[`m`+t]=1);const o={...e,own:()=>i()||a(),src:()=>({s:o.how,l:`${o.how}에 성공하면 받는 별명이에요.`,c:[`#fff`,`#7cc3b6`]})};const{n:s,how:c,z:l,cur:u}=e;Object.defineProperties(o,{n:{get:()=>i()?s:r[0],enumerable:true},how:{get:()=>i()?c:r[1],enumerable:true},z:{get:()=>i()?l:r[3],enumerable:true},cur:{get:()=>i()?u:r[2],enumerable:true}});return o});return t}};function sc(){const e=[],t=(t,n,r,i,a,o={})=>e.push({id:t,at:n,n:r,how:i,gift:typeof a===`string`?a:b(a),k:1,was:``,by:``,...o}),n=E.IK.map(e=>I[e]);i.colors.forEach((e,n)=>t(`gear-`+n,`도감 장비`,`${e.name} 한 줄`,`${e.name} 장비 ${O.length}가지를 한 번씩 만나기`,y.gear[n],{was:`옛 등급 한 줄 열두 칸`}));k.forEach(e=>t(`late-`+e.id,`도감 장비`,e.name,`${e.name} 여섯 등급을 모두 만나기(${e.from}주차부터)`,y.late,{was:`열두 칸`}));rt.forEach(e=>t(`group-`+e,`도감 퇴근 명부`,I[e],`이곳 사람을 모두 한 번씩 보내기`,y.group,{was:`없어진 옛 적 여섯 명`}));ae.filter(e=>e<=F().length).forEach(e=>t(`ten-`+e,`도감 퇴근 명부`,`명부 ${e}명`,`서로 다른 사람 ${e}명을 보내기`,y.ten,{was:`새로 만듦`}));ie.forEach((e,n)=>t(`star-`+n,`도감 보스`,`별 ${n+1}개`,`한 보스를 ${e}번 보내기`,y.boss[n],{k:L.length,was:[`이기기`,`60초 안에`,`특별 조건`][n]}));t(`shot`,`도감 사진첩`,`사진 한 장`,`한 주를 이기면 저절로`,y.shot,{k:36,was:`전투 위의 사진 단추`});t(`shot-gold`,`도감 사진첩`,`금테 사진`,`그곳 옷을 입고 이기기`,y.gold,{k:36});t(`album`,`도감 사진첩`,`한 곳 여섯 장`,`여섯 장 모으기`,y.album,{k:6});t(`cloth`,`도감 옷장`,`한 벌`,`머리, 옷, 신발 세 점 모으기`,y.cloth,{k:18});t(`resume`,`도감 이력서`,`이력 한 칸`,`승진하기`,y.resume,{k:20});t(`mates`,`도감 동료`,`한 곳 네 명`,`명함 네 가지 모으기`,y.mates,{k:6});t(`friend`,`도감 동료`,FIXW(`친밀도 5단계`),`같은 명함 모으기`,y.friend,{k:24});t(`snack`,`도감 탕비실`,`비품 하나, 별 하나`,`골드 ${y.snack} 내기`,`비품`,{k:120,was:`옛 재료`});t(`desk`,`도감 책상 소품`,`넷 모두 10단계`,`하던 일을 그대로`,y.desk,{k:3,was:`분해, 자격증 공부`});t(`quote`,`도감 수첩`,`명언 열 줄`,`날마다 한 줄씩`,y.page,{k:6,was:`전투 위의 말풍선`});s.cases.forEach((e,n)=>t(`case-`+n,`비공개 사건`,e.title,e.how,y.case,{was:ot[n]?`새 체계에 없는 일`:``}));U.forEach((e,n)=>t(`first-`+n,`처음 있는 날`,e[0],cc[n],y.first,{was:`새로 만듦`}));no.forEach((e,n)=>t(`trip-`+n,`외근`,e,`${[1,4,8,8][n]}시간 다녀오기`,n<3?y.trip[n]:`골드(이긴 한 주의 ${y.coin*100}%), 하루 두 번째부터 ${b(y.more)}`,{was:`옛 재료`}));t(`trip-slot`,`외근`,`자리 하나 더`,`사진첩 한 곳을 다 채우기`,`외근 자리`,{k:2,was:`퇴근 명부 한 업종 여섯 명`});for(const e in J)t(`errand-`+e,`1분 심부름`,J[e][0],J[e][1],y.errand[J[e][2]],{was:`보스 준비물`,off:1,shut:`새 판에서 닫음`});t(`salary`,`우리 팀`,`월급`,`날마다 한 봉투`,FIXW(`골드(이긴 한 주의 ${y.salary[7]*100}%까지), 업무 노트, 채용 공고`),{was:`전투 분어치`});t(`card`,`우리 팀`,`사장님 카드`,`셋 가운데 하나 고르기`,y.card,{was:`옛 시간권`});t(`seal`,`우리 팀`,`내 도장`,`외근 나간 동료를 15분 일찍 부르기`,`15분`,{was:`기계, 공부 기다림`});t(`line`,`상사 방`,`하루 첫 한 줄`,`상사에게 하고 싶은 말 하기`,y.line,{was:`30분 전투력`});t(`cup`,`내 자리`,`커피 한 잔`,`아늑함 10과 135부터 날마다`,y.cup,{was:`5분 시간권`});for(const e of(window.ROOMD?.cozy?.steps||[]).filter(e=>e.k===`tick`))t(`cozy-`+e.at,`내 자리`,`아늑함 ${e.at}`,`물건을 모으기`,y.cozy,{was:`자리 비운 골드 보관`});for(const e of window.ROOMD?.items||[])if(e.get.test.k!==`rank`&&e.get.test.k!==`shop`)t(`room-`+e.id,`내 자리의 물건`,e.name,e.get.text,e.name,{was:Y[e.id]||ss[e.id]?`옛 도감과 옛 숫자`:``});t(`room-shop`,`내 자리의 물건`,`골드로 들이는 물건`,`골드 내기`,`물건`,{k:(window.ROOMD?.items||[]).filter(e=>e.get.test.k===`shop`).length,was:`옛 재료`});t(`mail`,`우편함`,`입사를 환영해요`,`받기`,{[y.mail]:2},{was:`5분 시간권 2장`});{const e=`의상실`,n=Q.io,r=`꾸미기 하나`,i=n?.lists()||{},a={res:`베테랑 머리`,crown:`황금 왕관`,book:`키보드 방패`,idle:`꾸벅 졸기`,mobs:`지각 5분 전`,app:`한참 고민, 번개`,r2:`무광 검정 줄`,r3:`펜 휘두르기, 팀장 청록 줄`,r4:`도장 쾅, 본부장 노랑 줄, 법인 카드`,r5:`번쩍 자랑하기, 왕관 스티커`,r7:`무지개 줄`,boss5:`불꽃, 월급날 하늘 줄`,shot5:`사무실 고양이, 깨끗한 하양 줄`,mate5:`참 잘했어요`,set8:`오리`,it5:`로켓`};for(const i in a)t(`ward-`+i,e,a[i],l(()=>n.cust(i)[3],``),r,{was:Q.cust[i]?`옛 도감과 옛 장소`:``});for(const n in Z)t(`ward-o`+n,e,`'${s.outfits[n].name}' 한 벌`,Z[n][1],`머리, 옷, 손에 드는 것, 자세, 도감에서 ${b(y.cloth)}`,{was:`상점과 계절 행사`});for(const n of(i.nick||[]).slice(1))t(`ward-`+n.id,e,`별명 ${n.n}`,n.how,`별명`,{was:ac[+n.id.slice(1)]?`옛 뽑기와 옛 도감`:``});A.forEach((n,r)=>t(`ward-t`+r,e,`${n} 발판과 뒤판`,`${n} 장비를 처음 만나기`,`발판, 뒤판`,{was:`옛 열두 등급`}));t(`ward-r`,e,`직급의 발판과 뒤판`,`승진하기`,`발판, 뒤판`,{k:8});t(`ward-bg`,e,`무대 배경`,`그곳에서 한 주를 이기기`,`배경`,{k:36,was:`그 장소까지 가기`});t(`ward-set`,e,`한 벌의 조각`,`도감 옷장의 옷을 모으기`,`머리, 옷, 손에 드는 것, 자세`,{k:18})}for(const[e,n,r,i,a,o]of lc)t(e,n,r,i,l(a,``),{by:o});return e}const cc=[`장비 셋을 처음 합치기`,`여섯 칸 모두 끼우기`,`사원이 되기`,`한 번 져 보기`,`희귀 장비를 처음 만나기`,`영웅 장비 처음 끼우기`,`S를 처음 만나기`,`전설 장비 처음 끼우기`,`신화 장비 처음 끼우기`,`회장이 되기`];const lc=[[`won`,`도감 탕비실`,`한 주를 이길 때`,`이긴 주마다`,()=>`골드 ${y.won}`,`m-codex`],[`task`,`받을 것`,`오늘 할 일 다섯`,`다섯 가지를 모두 하기`,()=>{const e=ECO2.tasks().give;return b({key:e.key,gem:e.dia,gold:e.gold})},`p-econ2`],[`morning`,`받을 것`,`아침 택배와 편지`,`날마다 켜기`,()=>`보급 열쇠, 다이아, 연수 교재, 보급 도장`,`p-econ2`],[`bag`,`받을 것`,`자리 비움`,`한 시간 넘게 쉬기`,()=>`골드, 연수 교재, 보급 열쇠`,`p-econ2`],[`stamps`,`받을 것`,`출근 도장 열넷`,`나온 날마다 한 칸`,()=>`S 하나 고르기`,`p-econ2`],[`promo`,`승진`,`승진 선물`,`조건을 채우고 승진하기`,()=>`보급 열쇠, 다이아, 팀장부터 S 하나 고르기`,`p-grow2`],[`pack`,`승진`,`자기 계발 열 칸마다`,`열 칸을 채우기`,()=>`골드 봉투`,`p-grow2`],[`parcel`,`보급실`,`보급 도장`,`상자를 열 때마다 하나`,()=>`보급 열쇠`,`p-g2`],[`sbook`,`장비`,`S 책의 묶음`,`함께 나온 S를 모으기`,()=>`보급 열쇠, 영웅 하나, 능력치`,`p-g2`],[`bun`,`상점`,`붕어빵`,`하루 하나`,()=>`보급 열쇠 ${l(()=>/열쇠 (\d+)/.exec(i.pay.free)[1],1)}`,`p-nocap`],[`open`,`새로 열릴 때`,`열림 선물`,`정해진 주차에 퇴근하기`,()=>`보급 열쇠, 연수 교재, 복사 카드`,`p-nocap`],[`tutor`,`고양이 사수`,`과 하나`,`배운 것을 해 보기`,()=>`보급 열쇠, 연수 교재`,`p-tutor2`],[`tok`,`톡`,`답장`,`팀원의 톡에 답하기`,()=>FIXW(`업무 노트, 친밀도, 분위기`),`p-talk`],[`stopby`,`퇴근길`,`들르는 곳`,`20주차 퇴근부터`,()=>`골드`,`p-nocap`],[`visit`,`내 자리`,`들른 날`,`날마다 한 번`,()=>`골드 100`,`m-room`],[`guest`,`내 자리`,`하루 첫 손님`,`손님을 배웅하기`,()=>`골드 100`,`m-room`],[`check`,`내 자리`,`총무팀 자리 점검표`,`이레마다 한 번`,()=>`골드 300`,`m-room`],[`set`,`내 자리`,`물건 묶음`,`한 묶음을 다 모으기`,()=>`골드 100`,`m-room`]];const $=window.GOAL2={on:true,raw:0,PAY:y,KN:_,KU:re,text:b,chip:w,icons:n,addUp:oe,give:se,take:ce,gifts:en,ROW:ut,CASE:ot,FIRST:U,GA:O,GB:k,seen:M,met:P,entries:F,wins:R,stars:at,shots:z,shoot:sn,spot:nn,suit:on,solve:B,mark:st,firsts:lt,first:tn,ko:tr,bossOf:nr,cats:dn,metN:it,N:g,clear:m,IS:o,GN2:I,BOSS:L,ICON:C,live:u,rooms:ta,item:oa,goal:sa,line:ea,cele:la,HELP:ua,row:W,homeCount:ca,trip:ro,slots:io,list:ao,salary:oo,errands:so,errand:co,guide:uo,goErr:es,pills:ts,isOpen:ne,mailBody:ns,cond:ls,opens:us,cozy:rs,room:cs,ward:Q,boxes:()=>X(1),RG:Y,RT:ss,wage:da,table:sc};$.boot=()=>{ni();ds();Q.old=1;if(!u())return;tn();lt();l(()=>rs(ROOM.cozy()));ti=(()=>{const e=V()[1]?.item;return e?e.id+e.step:``})()};dr?.on?.(`boot`,()=>setTimeout($.boot,500));addEventListener(`plight:all`,()=>setTimeout($.boot,900));dr?.on?.(`wipe`,()=>{for(const e of[`o2`,`f2`,`v2`,`n2`])delete T[e];setTimeout($.boot,60)})})();
};
window.__D23.rest[97]=()=>{
;(()=>{const l=()=>window.OPEN_DATA||{items:[],byId:{},budget:[],openDoor:()=>false};const u=9*3600*1e3;const f=86400*1e3;const y=`prime/art/`;const i=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const a=new Set;const o=()=>typeof performance!==`undefined`?performance.now():0;const s=e=>Math.floor((e+u)/f);const c=e=>e*f-u;const e=(()=>{try{if(window.SAVE?.now)return Number(window.SAVE.now())}catch{}return Date.now()})();const t=o();const d=typeof location!==`undefined`?new URLSearchParams(location.search):new URLSearchParams;const n=d.get(`sd`);const p=n&&/^\d+$/.test(n)&&+n>=1?Math.min(999,+n):null;const m=[`k`,`fresh`,`noMoment`,`open`,`sd`,`login`,`still`,`dev`,`instant`,`late`,`joinDay`,`lang`,`joyfx`];const h=p==null&&[...d.keys()].some(e=>!m.includes(e));const g=d.has(`late`)||d.get(`joinDay`)!=null&&Number(d.get(`joinDay`))>1;const _=d.get(`joinDay`)&&/^\d+$/.test(d.get(`joinDay`))?Math.max(1,Number(d.get(`joinDay`))):null;const v=3;const r=[1,2,6,10,16,23,33,60];const ee=p||(h?Math.max(r[Math.max(0,Math.min(7,Number(d.get(`r`))||0))],Number(d.get(`fd`))||1):1);const b={baseEpoch:e,basePerf:t,shiftMs:0,openedAt:c(s(e)-(ee-1)),worldName:`1호관 본사`,lastDay:ee,mockOverridden:false};function te(){let e=Date.now();try{if(window.SAVE?.now){const t=Number(window.SAVE.now());if(Number.isFinite(t)&&t>0)e=t}}catch{}b.baseEpoch=e;b.basePerf=o();b.shiftMs=0;return e}function x(){const e=Math.max(0,o()-b.basePerf);return Math.round(b.baseEpoch+e+b.shiftMs)}function ne(){const e=s(x());const t=s(b.openedAt);return Math.max(1,e-t+1)}function re(){return p==null&&!h&&!b.mockOverridden}const ie=Date.UTC(2025,0,1);let ae=``,oe=``;function se(e,t,n){const r=`po3|${Math.floor(e||0)}|${Math.floor(t||1)}|${Math.floor(n||1)}|k7m2`;return r===ae?oe:(oe=ce(r),ae=r,oe)}function ce(e){let t=0x811c9dc5,n=0x9e3779b9;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);t=Math.imul(t^i,16777619)>>>0;n=Math.imul(n^i+r*31,0x85ebca6b)>>>0}return t.toString(36)+`.`+n.toString(36)}function C(e){if(!e||typeof e.sig!==`string`||!e.sig)return false;return e.sig===se(e.openedAt,e.maxDay,e.firstDay)}function le(e){if(!e)return;e.sig=se(e.openedAt,e.maxDay,e.firstDay)}function w(){const e=ne();if(re()&&typeof S!==`undefined`&&S&&S.open&&S.open.openedAt>0&&C(S.open)){const t=Number(S.open.maxDay||1);const n=Math.max(1,e,Number.isFinite(t)?t:1);if(n>t){S.open.maxDay=n;le(S.open);try{window.SAVE?.touch?.(`open-day`)}catch{}}return n}return e}function ue(){const e=x();const t=c(s(e)+1);return Math.max(0,t-e)}function T(){const e=te();if(p!=null||h){b.openedAt=c(s(e)-(ee-1));b.mockOverridden=false;return b.openedAt}b.mockOverridden=false;const t=c(s(e));const n=E();let r=false;const i=typeof n.openedAt===`number`&&Number.isFinite(n.openedAt)&&n.openedAt>0;if(i){const e=n.openedAt>=ie&&Number.isFinite(n.maxDay)&&n.maxDay>=1&&n.maxDay<=9999;if(!e||!C(n)){console.warn(`[OPEN] 저장된 날짜 변조(되돌리기/부풀리기)를 감지해 오늘 기준으로 보정합니다.`);b.openedAt=t;n.openedAt=t;n.maxDay=1;n.opened={};n.dailyOpened={};n.celebrated={};n.tampered=(Number(n.tampered)||0)+1;le(n);r=true}else{let e=c(s(n.openedAt));if(window.SAVE?.clockState!==`back`&&e>t){e=t;r=true}if(n.openedAt!==e){n.openedAt=e;r=true}b.openedAt=e}}else{b.openedAt=t;n.openedAt=t;n.maxDay=1;n.opened={};n.dailyOpened={};r=true}const a=Number(n.maxDay||1);const o=Math.max(1,ne(),Number.isFinite(a)?a:1);if(n.maxDay!==o){n.maxDay=o;r=true}const u=l().byId||{};for(const e of Object.keys(n.opened)){const t=u[e];if(t&&t.serverDay>o&&!n.legacy[e]){delete n.opened[e];r=true}}if(!C(n)){le(n);r=true}if(r){try{window.SAVE?.touch?.(`open-origin`)}catch{}}return b.openedAt}function de(e){if(!e||typeof e!==`object`)return;const t=e.isMock||(e.source||`mock`)===`mock`;if(h||p==null&&t&&!b.mockOverridden){if(e.name)b.worldName=e.name;$();return}if(typeof e.now===`number`&&Number.isFinite(e.now)){b.baseEpoch=e.now;b.basePerf=o();b.shiftMs=0}if(typeof e.openedAt===`number`&&Number.isFinite(e.openedAt)){b.openedAt=e.openedAt}else if(typeof e.serverDay===`number`&&e.serverDay>=1){b.openedAt=c(s(x())-(Math.floor(e.serverDay)-1))}if(e.name)b.worldName=e.name;$()}async function et(){if(!window.CLOUD?.world)return;try{const e=await CLOUD.world({instant:true,allowCached:true});if(e&&e.ok)de(e)}catch{}}function tt(){const e=window.CLOUD?.mock;if(!e||e.__openHooked)return;e.__openHooked=true;if(typeof e.advanceServerClock===`function`){const t=e.advanceServerClock.bind(e);e.advanceServerClock=e=>{const n=t(e);if(typeof n===`number`&&Number.isFinite(n)){b.baseEpoch=n;b.basePerf=o();b.shiftMs=0}else{b.shiftMs+=Number(e)||0}$();return n}}if(typeof e.setWorld===`function`){const t=e.setWorld.bind(e);e.setWorld=e=>{const n=t(e);b.mockOverridden=!!e;if(n&&typeof n.openedAt===`number`){b.openedAt=n.openedAt;if(n.name)b.worldName=n.name}else if(e&&typeof e.serverDay===`number`&&e.serverDay>=1){b.openedAt=c(s(x())-(Math.floor(e.serverDay)-1))}else if(!e){T()}$();return n}}}function E(){if(typeof S===`undefined`||!S)return{opened:{},legacy:{},giftGot:{},momentDay:0,celebrated:{},firstDay:1,lateJoin:false,dailyOpened:{},openedAt:0,maxDay:1};if(!S.open||typeof S.open!==`object`){const e=ne();const t=Number(S.r||0)===0&&Number(S.taps||0)===0;const n=g||!h&&p!=null&&e>1&&t;const r=_||(n?e:1);S.open={opened:{},legacy:{},giftGot:{},momentDay:0,celebrated:{},firstDay:r,lateJoin:n,dailyOpened:{},openedAt:0,maxDay:1}}if(!S.open.opened||typeof S.open.opened!==`object`)S.open.opened={};if(!S.open.legacy||typeof S.open.legacy!==`object`)S.open.legacy={};if(!S.open.giftGot||typeof S.open.giftGot!==`object`)S.open.giftGot={};if(!S.open.celebrated||typeof S.open.celebrated!==`object`)S.open.celebrated={};if(!S.open.dailyOpened||typeof S.open.dailyOpened!==`object`)S.open.dailyOpened={};if(typeof S.open.momentDay!==`number`)S.open.momentDay=0;if(typeof S.open.firstDay!==`number`)S.open.firstDay=1;if(typeof S.open.lateJoin!==`boolean`)S.open.lateJoin=S.open.firstDay>1;if(typeof S.open.openedAt!==`number`)S.open.openedAt=0;if(typeof S.open.maxDay!==`number`||S.open.maxDay<1)S.open.maxDay=1;return S.open}function D(e){const t=l();return typeof t.hasScreen===`function`?!!t.hasScreen(e):true}const nt={auto_multi_draw:e=>!!(e.auto||e.autoCfg&&e.autoCfg.multi>1),free_3000:e=>!!(e.free&&(e.free.n>0||e.free.open>0||e.free.opened>0||e.free.left>0)),weekly_run:e=>!!(e.week&&(e.week.clear>0||e.week.n>0||e.week.run)),career_tree:e=>!!(e.job>=0||e.career&&e.career.branch),speed_pass:e=>!!(e.pass&&(e.pass.tier>0||e.pass.history&&e.pass.history.length>0)||e.speed&&(e.speed.n>1||e.speed.bought>0)),codex_ward_openui:e=>!!(e.look||e.codex&&Object.keys(e.codex.got||{}).length>0),gear_training:e=>!!(Array.isArray(e.enh)&&e.enh.some(e=>e>0))||!!(Array.isArray(e.enhTry)&&e.enhTry.some(e=>e>0))||!!window.TM?.find?.(`enh`)?.length,my_room:e=>!!(e.room&&(Object.keys(e.room.buy||{}).length>0||(e.room.shots||[]).length>0||(e.room.bye||0)>0||(typeof e.room.cur===`number`?e.room.cur>0:Object.keys(e.room.cur||{}).length>0))),my_room_3d:e=>!!(e.room&&((e.room.shots||[]).length>0||e.room.seen3d)),skin_box:e=>!!(e.skin&&(Object.keys(e.skin.owned||e.skin.own||{}).length>0||e.skin.pulls>0))||!!(e.ward&&Object.keys(e.ward.bought||{}).length>0)||!!(e.codex?.out||[]).slice(18,24).some(e=>e>0),skills_copier:e=>!!(e.sk&&(Object.keys(e.sk.own||{}).length>1||(e.sk.slots||[]).some(e=>e!=null)||(e.sk.copier||0)>1||(e.sk.draws||e.sk.n||0)>0)),boss_one_line_preset:e=>!!(e.line&&(e.line.log||[]).length>0||(window.LINET?.getState?.()?.log||[]).length>0),workshop_merge:e=>!!(Array.isArray(e.mat)&&e.mat.some(e=>e>0))||!!(Array.isArray(e.gear)&&e.gear.some(e=>e&&e.q>1)),boss_consumables:e=>!!(e.item&&(Object.values(e.item.bag||{}).some(e=>e>0)||(e.item.eq||[]).some(Boolean))),social_chat:e=>!!(e.social&&((e.social.msgs||[]).length>0||(e.social.sent||0)>0||(e.social.friends||[]).length>0)),team_and_office:e=>!!(e.tm&&(Object.keys(e.tm.own||{}).length>0||(e.tm.line||[]).some(e=>e!=null)||(e.tm.hire||0)>0)),team_posts:e=>!!(e.tm&&Object.keys(e.tm.posts||{}).length>0),clan_annex:e=>!!(e.clan&&(e.clan.in||e.clan.id||e.clan.joined||(e.clan.floor||0)>0)),social_friends:e=>!!(e.social&&((e.social.friends||[]).length>0||(e.social.coffees||0)>0)),gear_sublines:e=>!!(Array.isArray(e.gear)&&e.gear.some(e=>e&&(e.pend||(e.rerolls||0)>0))),hard_guest:e=>!!(e.item&&(e.item.guestClear||0)>0),team_trips:e=>!!((e.shop?.trips?.sent||0)>0||(e.shop?.trips?.home||[]).length>0||window.TM?.find?.(`trip`)?.length),director_rally:e=>!!(e.r>=4&&e.power?.seen?.[4])||!!(e.tm&&(e.tm.rallyUsed||0)>0),named_gear:e=>!!(e.gearCore&&(e.gearCore.named||[]).length>0),free_3000_finish:e=>!!(e.free&&e.free.n>=14),cert_study:e=>!!(e.enhance&&(e.enhance.study||0)>0)||!!window.TM?.find?.(`study`)?.length,club_badges:e=>!!(e.gearCore&&(e.gearCore.badges||[]).length>0),machine_31_40:e=>(WORK.step()||1)>30,honor_train_dual_tools:e=>!!(Array.isArray(e.enh)&&e.enh.some(e=>e>20))};const rt=new Set([`speed_pass`,`skin_box`,`team_and_office`,`clan_annex`,`skills_copier`,`director_rally`]);function it(e){if(typeof S===`undefined`||!S)return false;const t=nt[e];if(!t)return false;try{return!!t(S)}catch{return false}}function at(){const e=E();const t=l().items;let n=0;e.scan=1;for(const r of t){if(e.opened[r.id])continue;if(it(r.id)){e.opened[r.id]=1;e.legacy[r.id]=1;e.celebrated[r.id]=1;n++}}return n}function ot(){T();b.lastDay=w();if(!E().scan)at()}function O(e){if(typeof RK!==`undefined`&&RK[e]?.[0])return RK[e][0];return i[e]||`${e}직급`}function st(e){const t=e.selfRule||{};const n=typeof S!==`undefined`&&S?S:{};const r=Object.keys(t);if(!r.length)return{ok:true,cur:1,need:1,pct:1,text:`바로 가능`};const i=[];let a=true;let o=0,s=1;if(t.rank!=null){const e=Number(n.r||0);const r=e>=t.rank;if(!r)a=false;o=Math.min(e,t.rank);s=Math.max(1,t.rank);i.push(r?`${O(t.rank)} 달성`:`${O(t.rank)} 승진 필요 (${O(e)} → ${O(t.rank)})`)}if(t.week!=null){const e=Number(n.week?.clear||0),r=e>=t.week;if(!r)a=false;o=Math.min(e,t.week);s=Math.max(1,t.week);i.push(`${t.week}주차 퇴근`)}if(t.weekClear!=null){const e=Number(n.r||0);const r=Math.max(Number(n.week?.clear||0),Math.max(0,Number(n.stage||1)-1),e>=2?3:e>=1?1:0);const c=r>=t.weekClear;if(!c)a=false;o=Math.min(r,t.weekClear);s=Math.max(1,t.weekClear);i.push(c?`${t.weekClear}주차 출근 완료`:`${t.weekClear}주차 출근 완료 필요 (${o}/${s})`)}if(t.ml!=null){const e=Number(WORK.step()||1);const n=e>=t.ml;if(!n)a=false;o=Math.min(e,t.ml);s=Math.max(1,t.ml);i.push(n?WORD2(`기계 ${t.ml}단계 달성`):WORD2(`기계 ${t.ml}단계 필요 (지금 ${e}단계)`))}if(t.gearCount!=null){const e=Array.isArray(n.gear)?n.gear.filter(Boolean).length:0;const r=e>=t.gearCount;if(!r)a=false;o=Math.min(e,t.gearCount);s=Math.max(1,t.gearCount);i.push(r?`장비 ${t.gearCount}칸 채움`:`장비 ${t.gearCount}칸 채우기 (${e}/${t.gearCount})`)}if(t.freeOpen!=null){const e=Math.max(Number(n.free?.open||0),Number(n.free?.opened||0),n.free?.n?t.freeOpen:0,n.taps>=20?t.freeOpen:0);const r=e>=t.freeOpen||(n.r||0)>=1;if(!r)a=false;o=r?t.freeOpen:Math.min(e,t.freeOpen);s=t.freeOpen;i.push(r?`첫 100개 쏟기 완료`:`첫 100개 쏟기 (${o}/${s})`)}if(t.freeStamps!=null){const e=Number(n.free?.n||0);const r=e>=t.freeStamps;if(!r)a=false;o=Math.min(e,t.freeStamps);s=t.freeStamps;i.push(r?`출근 도장 ${t.freeStamps}번 완료`:`출근 도장 ${e}/${t.freeStamps}번`)}if(t.loginDays!=null){const e=Math.max(Number(n.shop?.day||1),Number(n.free?.n||0));const r=e>=t.loginDays;if(!r)a=false;o=Math.min(e,t.loginDays);s=t.loginDays;i.push(r?`접속 ${t.loginDays}일 달성`:`접속 ${e}/${t.loginDays}일`)}if(t.inClan){const e=!!(n.clan&&(n.clan.in||n.clan.id||n.clan.joined));if(!e)a=false;o=e?1:0;s=1;i.push(e?`별관 가입 완료`:`별관 가입 필요`)}if(t.clanFloor!=null){const e=Number(n.clan?.floor||0);const r=e>=t.clanFloor;if(!r)a=false;o=Math.min(e,t.clanFloor);s=t.clanFloor;i.push(r?`별관 ${t.clanFloor}층 달성`:`별관 ${e}/${t.clanFloor}층`)}if(t.allEnh!=null){const e=Array.isArray(n.enh)?n.enh:[];const r=e.length>=12?Math.min(...e.slice(0,12)):0;const c=r>=t.allEnh||Number(n.r||0)>=7;if(!c)a=false;o=c?t.allEnh:Math.min(r,t.allEnh);s=t.allEnh;i.push(c?`모든 칸 +${t.allEnh} 달성`:`모든 장비 +${t.allEnh} 또는 회장 (최저 +${r})`)}const c=a?1:Math.max(0,Math.min(.99,o/Math.max(1,s)));return{ok:a,cur:o,need:s,pct:c,text:i.join(` · `)}}function ct(e){if(e<=0)return`오늘`;if(e===1)return`하루 남음`;if(e===2)return`이틀 남음`;if(e===3)return`사흘 남음`;if(e===4)return`나흘 남음`;return`${e}일 남음`}function k(e){if(e<=0)return`조건만 남음`;if(e===1)return`내일`;if(e===2)return`이틀 뒤`;if(e===3)return`사흘 뒤`;if(e===4)return`나흘 뒤`;return`${e}일 뒤`}function A(e){return e<=0?`조건을 채우면 열려요`:e===1?`내일 열려요`:`${k(e)}에 열려요`}function lt(e){const t=Math.max(0,Math.floor(e/6e4));const n=Math.floor(t/60),r=t%60;return`${n}시간 ${String(r).padStart(2,`0`)}분`}const ut=[[WORD2(`파쇄 종이`),`장`],[WORD2(`클립`),`개`],[WORD2(`인주`),`개`],[WORD2(`금박`),`장`]];const dt={m5:`5분`,m30:`30분`,m120:`2시간`,m480:`8시간`};const en=[[`skCard`,`복사 카드`,`장`,`${y}p/k-fist.webp`],[`tmPost`,`채용 공고`,`장`,`${y}p/mate.webp`],[`tmNote`,FIXW(`업무 노트`),`개`,`${y}p/todo.webp`],[`tmRec`,WORD2(`추천서`),`장`,`${y}p/badge-S.webp`],[`skinKey`,`옷장 열쇠`,`개`,`${y}p/suit-S.webp`],[`clanGlove`,`별관 목장갑`,`켤레`,`${y}p/board.webp`],[`clanCoin`,`별관 식권`,`장`,`${y}p/board.webp`],[`itemSet`,`준비물`,`종`,`${y}p/bag-S.webp`],[`itemTape`,`준비물 테이프`,`개`,`${y}p/bag-S.webp`]];function j(e){const t=e?.giftPay,n=[];let r=``;if(t){for(const[e,i,a,o]of en){if(t[e]){n.push(`${i} ${t[e]}${a}`);r||=o}}if(window.NOCAP?.on)for(const e of NOCAP.giftText(t)){n.push(e.t);r||=e.ic}if(t.cap){n.push(WORD2(`캡슐 ${t.cap}개`));r||=window.WORDS2?.on?`${y}i-key.svg`:`${y}i-cap2.svg`}for(const e in t.tk||{})if(t.tk[e]){n.push(WORD2(`${dt[e]||e} 단축권 ${t.tk[e]}장`));r||=`${y}i-ticket.svg`};(t.mat||[]).forEach((e,t)=>{if(e){n.push(`${ut[t][0]} ${e}${ut[t][1]}`);r||=`cut/ui/items-2/${t+1}.webp`}});if(t.gem){n.push(`다이아 ${t.gem}개`);r||=`${y}p/gem.webp`}if(t.gold){n.push(`골드 ${t.gold}`);r||=`${y}p/coin.webp`}}if(n.length)return{text:n.map(e=>e.replace(/ /g,`\xA0`)).join(`, `),icon:r};const i=e?.openGift||``;return/^없음/.test(i)||!i?null:{text:i,icon:window.WORDS2?.on?`${y}i-key.svg`:`${y}i-cap2.svg`}}function M(e){return l().byId[e]||null}function N(){const e=E();return!h&&!!e.lateJoin&&e.firstDay>1}function P(){const e=E();const t=w();const n=l().items;const r=N();const i=Array.isArray(e.dailyOpened[t])?e.dailyOpened[t]:e.dailyOpened[t]=[];let a=0;for(const o of n){if(e.opened[o.id])continue;if(!D(o.id))continue;if((h||rt.has(o.id))&&it(o.id)){e.opened[o.id]=1;e.legacy[o.id]=1;e.celebrated[o.id]=1;continue}if(t<o.serverDay)continue;if(!st(o).ok)continue;if(r&&o.serverDay>1){if(i.length>=v)continue;i.push(o.id)}e.opened[o.id]=t;a++}return a}function F(e,t=false){if(window.PCLOSED?.shut(e))return false;const n=M(e);if(!n){if(!a.has(e)){a.add(e);console.warn(`[OPEN] 모르는 해금 ID "${e}"`)}return true}const r=E();if(n.gone)return false;if(r.legacy[e])return true;if(!D(e))return false;if(r.opened[e])return true;if(!t&&window.OFFICE_PREVIEW)return true;if(window.TRYALL?.can(n))return true;if((h||rt.has(e))&&it(e)){r.opened[e]=1;r.legacy[e]=1;r.celebrated[e]=1;return true}const i=w();const o=i>=n.serverDay;const s=st(n);if(!o||!s.ok)return false;if(N()&&n.serverDay>1){P();return!!r.opened[e]}r.opened[e]=i;return true}function tn(e){const t=M(e);if(!t)return 0;return Math.max(0,t.serverDay-w())}function I(e){if(window.PCLOSED?.shut(e))return{id:e,open:false,ready:false,comingSoon:false,queued:false,dayOk:true,selfOk:true,serverDay:1,curDay:1,leftDays:0,needText:``,selfCur:0,selfNeed:1,selfPct:0,text:``};const t=M(e);const n=w();if(!t){F(e);return{id:e,open:true,ready:true,comingSoon:false,queued:false,dayOk:true,selfOk:true,serverDay:1,curDay:n,leftDays:0,needText:``,selfCur:1,selfNeed:1,selfPct:1,text:``}}const r=D(e);const i=F(e);const a=Math.max(0,t.serverDay-n);const o=a===0;const s=st(t);const c=!i&&r&&o&&s.ok&&N()&&t.serverDay>1;const l=!r&&!i;let u=``;if(i){u=`열려 있어요`}else if(l){u=`곧 이사 와요`}else if(c){u=`내일 차례로 열려요 · 오늘은 ${v}개 열렸어요`}else if(!o){u=A(a)}else{u=s.text}return{id:t.id,name:t.name,short:t.short,open:i,ready:r,comingSoon:l,queued:c,dayOk:o,selfOk:s.ok,serverDay:t.serverDay,curDay:n,leftDays:a,needText:s.text,selfCur:s.cur,selfNeed:s.need,selfPct:s.pct,openGift:j(t)?.text||``,text:u}}function nn(e=`all`){const t=w();const n=E();P();const r=l().items.map(e=>{const r=I(e.id);const i=!!n.legacy[e.id];const a=n.opened[e.id]||0;return{...e,open:r.open,ready:r.ready,comingSoon:r.comingSoon,queued:r.queued,dayOk:r.dayOk,selfOk:r.selfOk,leftDays:r.leftDays,needText:r.needText,selfCur:r.selfCur,selfNeed:r.selfNeed,selfPct:r.selfPct,whyText:r.text,legacy:i,openedToday:r.open&&!i&&(e.serverDay===t||a===t),giftClaimed:!!n.giftGot[e.id]}});if(e===`open`)return r.filter(e=>e.open);if(e===`locked`)return r.filter(e=>!e.open);if(e===`soon_move`)return r.filter(e=>e.comingSoon);if(e===`today`)return r.filter(e=>e.serverDay===t);if(e===`soon`)return r.filter(e=>!e.open&&e.ready&&e.leftDays<=7);return r}function rn(){const e=nn(`locked`).filter(e=>e.ready);if(!e.length)return null;const t=e.filter(e=>e.leftDays>0);const n=(t.length?t:e).sort((e,t)=>e.leftDays-t.leftDays||(t.major?1:0)-(e.major?1:0)||e.serverDay-t.serverDay)[0];if(!n)return null;return{id:n.id,name:n.name,short:n.short,floor:n.floor,icon:n.icon,grade:n.grade,serverDay:n.serverDay,curDay:w(),leftDays:n.leftDays,whenLabel:n.queued?`내일 차례`:k(n.leftDays),leftText:n.queued?n.whyText:n.leftDays>0?A(n.leftDays):n.needText,selfOk:n.selfOk,selfText:n.needText,selfCur:n.selfCur,selfNeed:n.selfNeed,selfPct:n.selfPct,openGift:j(n)?.text||``,hint:n.hint}}const an=e=>String(e||``).replace(/\s+/g,``).replace(/비법|스킬/g,`기술`).toLowerCase();function on(e){const t=an(e);if(!t)return null;for(const e of l().items){if(!e.shopLockGoods||!e.shopLockGoods.length)continue;if(F(e.id))continue;for(const n of e.shopLockGoods){const r=[n,...String(n).split(/[()]/)].map(an).filter(Boolean);if(r.some(e=>t.includes(e)))return I(e.id)}}return null}function sn(e){return!!on(e)}function cn(){if(!S.clan)S.clan={in:0,coin:0,mydays:0,deco:{},taken:null};if(S.clan.gloves==null){const e=window.CLAND?.boss?.ticketsPerWeek||7;Object.assign(S.clan,{gloves:e,runs:0,best:[0,0,0,0],light:0,give:0,today:0,helped:0,gave:0,gaveN:0,used:{},leafDay:0,taken:[],paid:null,gotDay:null,task:{},on:0,away:0,dow:0})}}function ln(e){const t=window.ITEMS;if(t?.give&&t.PAPERS&&t.TOOLS&&t.MOVES){const n=[t.PAPERS[0],t.TOOLS[0],t.MOVES[0]].filter(Boolean);for(let r=0;r<e;r++){const e=n[r%n.length];if(e)t.give(e,1,true)}return}if(S.item&&S.item.n){const t=[`audit`,`mug`,`note`];for(let n=0;n<e;n++){const e=t[n%t.length];S.item.n[e]=(S.item.n[e]||0)+1;if(S.item.open)S.item.open[e]=1}}}function L(e){const t=M(e);const n=E();if(!t||n.giftGot[e])return false;if(!n.opened[e]&&!F(e,true))return false;n.giftGot[e]=1;const r=t.giftPay;if(r&&typeof S!==`undefined`&&S){if(window.NOCAP?.on)NOCAP.gift(r);if(r.skCard){if(window.SKILL?.card)SKILL.card(r.skCard);else if(S.sk?.card)S.sk.card[0]=(S.sk.card[0]||0)+r.skCard}if(r.tmPost){S.tm=S.tm||{post:0,note:0,rec:0};S.tm.post=(S.tm.post||0)+r.tmPost}if(r.tmNote){S.tm=S.tm||{post:0,note:0,rec:0};S.tm.note=(S.tm.note||0)+r.tmNote}if(r.tmRec){S.tm=S.tm||{post:0,note:0,rec:0};S.tm.rec=(S.tm.rec||0)+r.tmRec}if(r.roomTicket){COIN23.give(r.roomTicket*100)}if(r.skinKey){if(window.PSKIN?.st){const e=PSKIN.st();e.keys=(e.keys||0)+r.skinKey}else{S.skin=S.skin||{keys:0,owned:{}};S.skin.keys=(S.skin.keys||0)+r.skinKey}}if(r.clanGlove){cn();S.clan.gloves+=r.clanGlove}if(r.clanCoin){S.clan=S.clan||{in:0,coin:0,mydays:0,deco:{},taken:null};S.clan.coin=(S.clan.coin||0)+r.clanCoin}if(r.itemSet)ln(r.itemSet);if(r.itemTape){if(window.ITEMS?.tape)ITEMS.tape(r.itemTape);else if(S.item)S.item.tape=(S.item.tape||0)+r.itemTape}if(r.gem)S.gem=(S.gem||0)+r.gem;if(r.gold)S.gold=(S.gold||0)+r.gold;if(r.cap)S.cap=(S.cap||0)+r.cap;if(r.tk&&S.tk)for(const e in r.tk)S.tk[e]=(S.tk[e]||0)+r.tk[e];if(r.mat&&typeof gain===`function`)gain(r.mat);try{if(typeof ui===`function`)ui()}catch{}try{window.SND?.fx?.(`coin`)}catch{}try{window.SAVE?.touch?.()}catch{}}return true}const un=e=>!h&&!F(e);const dn=[[`openWork`,`workshop_merge`],[`openBook`,`codex_ward_openui`],[`openWard`,`codex_ward_openui`],[`openTeam`,`team_and_office`],[`TEAMS.open`,`team_and_office`],[`openSkill`,`skills_copier`],[`SKILL.open`,`skills_copier`],[`openClan`,`clan_annex`],[`CLAN.open`,`clan_annex`],[`openEnh`,`gear_training`],[`openWeek`,`weekly_run`],[`openLine`,`boss_one_line_preset`],[`openTalk`,`social_chat`],[`openFriends`,`social_friends`],[`openTrip`,`team_trips`],[`openStudy`,`cert_study`],[`ROOM.open`,`my_room`],[`ROOM3D.open`,`my_room_3d`],[`SKINBOX.open`,`skin_box`],[`PSKIN.open`,`skin_box`],[`ITEMS.openBag`,`boss_consumables`],[`ITEMS.openPrep`,`boss_consumables`],[`ITEMS.openGuest`,`hard_guest`],[`AUTO.openSettings`,`auto_multi_draw`]];function er(e,t){const n=e.split(`.`),r=n.pop();const i=n.length?window[n[0]]:window;const a=i?.[r];if(typeof a!==`function`||a.__po===t)return;const o=function(...e){if(un(t)){try{window.SND?.fx?.(`tap`)}catch{}or(t);return}return a.apply(this,e)};try{Object.assign(o,a)}catch{}o.__po=t;try{i[r]=o}catch{}}function tr(){for(const[e,t]of dn)er(e,t)}function R(e,t){if(!e)return;e.classList.toggle(`po-locked-hide`,!!t);if(t){if(e.getAttribute(`aria-hidden`)!==`true`)e.setAttribute(`aria-hidden`,`true`)}else e.removeAttribute(`aria-hidden`)}function z(){if(typeof document===`undefined`||!document.body)return;const e=e=>document.querySelector(e);R(e(`#bA`),!F(`auto_multi_draw`));R(e(`#fd-bar`),!F(`free_3000`));R(e(`#fd-more`),!F(`free_3000`));R(e(`#wk-go`),!F(`weekly_run`));R(e(`#sp-b`),!F(`speed_pass`));R(e(`#bC`),!F(`codex_ward_openui`));R(e(`#bL`),!F(`boss_one_line_preset`));R(e(`#news`),!F(`social_chat`));R(e(`#tm-pt`),!F(`team_and_office`));R(e(`#tm-sb`),!F(`director_rally`));R(e(`#bI`),!F(`clan_annex`));const t=F(`skills_copier`);const n=e(`#slots`);if(n){n.querySelectorAll(`.lk, .sk-s`).forEach(e=>R(e,!t));if(!t&&typeof S!==`undefined`&&S&&S.r===0)R(n,true);else R(n,false)}const r=typeof S!==`undefined`&&S&&Number(S.r||0)===0;const i=e(`#sh-side`);if(i){R(i.querySelector(`[data-w="att"]`),true);R(i.querySelector(`[data-w="todo"]`),r);R(i.querySelector(`[data-w="away"]`),r)}R(e(`#hm-auto`),!F(`auto_multi_draw`));R(e(`#hm-speed`),!F(`speed_pass`));R(e(`#hm-week`),!F(`weekly_run`));R(e(`#hm-clan`),!F(`clan_annex`));R(e(`#hm-line`),!F(`boss_one_line_preset`));R(e(`#hm-talk`),!F(`social_chat`));document.querySelectorAll(`[data-open-id]`).forEach(e=>{const t=e.getAttribute(`data-open-id`);if(t)R(e,!F(t))});R(e(`.day-bag`),!F(`idle_core`));R(e(`.draw-pull .auto`),!F(`auto_multi_draw`));R(e(`.draw-lv-btn`),!F(`machine_wait`));const a=e(`.day-side`);if(a){const e=F(`idle_core`);const t=[...a.querySelectorAll(`button`)];for(const n of t){if(n.hasAttribute(`data-open-id`))continue;const t=n.getAttribute(`aria-label`)||n.textContent||``;if(/도장|\/14/.test(t))R(n,!F(`free_3000`));else if(/일정/.test(t))R(n,!F(`codex_ward_openui`));else if(/할 일/.test(t))R(n,!e||r)}}nr()}function nr(){if(typeof document===`undefined`||!document.body)return;if(document.querySelector(`.pr.m [data-open-next]`))return;let e=document.getElementById(`po-next-chip`);const t=rn();const n=!t||typeof S!==`undefined`&&S&&Number(S.r||0)===0&&w()===1;if(n){if(e)e.remove();return}if(!e){e=document.createElement(`button`);e.id=`po-next-chip`;e.type=`button`;e.className=`pr po-chip`;e.setAttribute(`aria-label`,`회사 일정표 열기`);e.onclick=()=>{try{window.SND?.fx?.(`tap`)}catch{}J()};document.body.append(e)}const r=`${t.id}:${t.whenLabel}:${w()}`;if(e.dataset.k===r)return;e.dataset.k=r;e.innerHTML=`<img src="${y}${t.icon}" alt=""><b class="l-tape white">${B(t.whenLabel)}</b>`;e.setAttribute(`aria-label`,`다음에 열릴 것: ${t.short}, ${t.whenLabel}. 회사 일정표 열기`)}const rr=e=>e.selfRule?.rank!=null&&Number(S.r||0)<e.selfRule.rank?`${O(e.selfRule.rank)}부터`:e.selfNeed>1?`${ir(e.selfCur)}/${ir(e.selfNeed)}`:`조건 남음`;const ir=e=>Number(e||0).toLocaleString(`en-US`);const B=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const V=e=>e===`coral`?`SS`:e===`orange`?`S`:e===`yellow`?`B`:`get`;const H=e=>e&&e.includes(`/`)?y+e:y+e;function ar(e){const t=M(e);const n=I(e);if(!t)return``;const r=j(t);const i=Math.round((n.selfPct||0)*100);const a=n.comingSoon?`곧 이사 와요 · 준비 중인 공간이에요`:n.queued?n.text:n.leftDays>0?A(n.leftDays):n.needText;return`<div class="pr po-lock-box">
      <div class="l-paper po-lock-card">
        <span class="l-tape ${n.comingSoon?`white`:n.leftDays>0?`orange`:`coral`}">${B(n.comingSoon?`곧 이사 와요`:t.floor)}</span>
        <div class="po-lock-top">
          <div class="l-tile po-lock-art" data-g="${V(t.grade)}">
            <img src="${H(t.icon)}" alt="">
            <img class="po-lk-ic" src="${y}i-lock.svg" alt="잠김">
          </div>
          <div class="po-lock-info">
            <h3 class="l-t3">${B(t.short)}</h3>
            <p class="po-lock-when">${B(a)}</p>
            <p class="po-lock-hint">${B(t.hint)}</p>
          </div>
        </div>
        ${n.comingSoon?``:`<div class="po-lock-cond">
          <div class="po-lock-row"><span>내 조건</span><b>${B(n.needText)}</b></div>
          <div class="l-bar ${n.selfOk?`mint`:`orange`}" style="--v:${n.selfPct}"><b>${n.selfOk?`조건 완료`:`${n.selfCur} / ${n.selfNeed} (${i}%)`}</b></div>
        </div>`}
        ${r?`<div class="po-lock-gift"><img src="${r.icon}" alt=""><span>여는 날 선물: <b>${B(r.text)}</b></span></div>`:``}
        ${window.TRYALL?.lockBtn(e)||``}
        <button type="button" class="l-btn mid mint po-lock-go" data-open-sched="1">회사 일정표 보기</button>
      </div>
    </div>`}let U=null;function or(e){const t=M(e);if(!t)return false;sr();const n=document.body.offsetHeight||844;const r=n<=720?`po-sm`:n>=880?`po-lg`:``;const i=document.createElement(`div`);i.className=`full pr po-lk-ov ${r}`;i.setAttribute(`role`,`dialog`);i.setAttribute(`aria-modal`,`true`);i.setAttribute(`aria-label`,`${t.short} 해금 안내`);i.innerHTML=`<div class="l-cover"></div>
      <div class="po-lk-in">
        <button type="button" class="l-x po-lk-x" aria-label="닫기" data-x="1"></button>
        ${ar(e)}
      </div>`;const a=()=>{try{window.SND?.fx?.(`tap`)}catch{}i.remove();if(U===i)U=null};i.querySelector(`[data-x="1"]`).onclick=a;i.querySelector(`[data-open-sched]`).onclick=()=>{a();J(e)};i.onclick=e=>{if(e.target===i||e.target.classList.contains(`l-cover`))a()};window.PFIRST3?.dressLockEl?.(i,e);document.body.append(i);U=i;return true}function sr(){if(U?.isConnected)U.remove();U=null}let W=null;let G=`all`;let cr=0;let K=null;function lr(){const e=document.body.offsetHeight||844;return e<=720?`po-sm`:e>=880?`po-lg`:``}function q(){if(K){clearInterval(K);K=null}if(W?.isConnected)W.remove();W=null}function J(e=null){q();cr=o()+320;const t=document.createElement(`div`);t.className=`full pr po-scr ${lr()}`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-modal`,`true`);t.setAttribute(`aria-label`,`회사 일정표`);function n(){if(!t.isConnected)return;const r=w();const i=nn(`all`);const a=i.filter(e=>e.open).length;const s=rn();const c=lt(ue());let u=i;if(G===`week1`)u=i.filter(e=>e.serverDay<=7);else if(G===`open`)u=i.filter(e=>e.open);const d=[];const f=new Map;for(const e of u){if(!f.has(e.serverDay)){const t={day:e.serverDay,items:[]};f.set(e.serverDay,t);d.push(t)}f.get(e.serverDay).items.push(e)}const p=d.some(e=>e.day===r);if(G===`all`&&!p){d.push({day:r,items:[],virtualToday:true});d.sort((e,t)=>e.day-t.day)}const m=s?(()=>{const e=V(s.grade),t=j(M(s.id));const n=s.leftDays<=0?`mint`:s.leftDays<=2?`coral`:`orange`;const r=s.leftDays>0?A(s.leftDays):`오늘 열 수 있어요`;return`<section class="po-feat" aria-label="다음에 열릴 기능">
          <div class="po-feat-head">
            <span class="l-tape ${n}">${B(r)}</span>
            <span class="po-feat-fl">${B(s.floor)}</span>
          </div>
          <div class="po-feat-body">
            <div class="l-tile po-feat-tile" data-g="${e}">
              <img src="${H(s.icon)}" alt="">
            </div>
            <div class="po-feat-tx">
              <h2 class="l-t3">${B(s.short)}</h2>
              <p class="po-feat-sub">${B(s.hint)}</p>
              <div class="po-cond-wrap">
                <span class="po-cond-lbl">내 조건 · ${B(s.selfText)}</span>
                <div class="l-bar ${s.selfOk?`mint`:`orange`} thin" style="--v:${s.selfPct}"></div>
              </div>
              ${t?`<div class="po-gift-line">
                <img src="${t.icon}" alt="">
                <span>여는 날 선물 <em>${B(t.text)}</em></span>
              </div>`:``}
            </div>
          </div>
        </section>`})():`<section class="po-feat po-feat-done">
        <div class="po-feat-head"><span class="l-tape mint">90일 전 층 개방 완료</span></div>
        <div class="po-feat-body">
          <div class="l-tile po-feat-tile" data-g="SSS"><img src="${y}p/pen-W.webp" alt=""></div>
          <div class="po-feat-tx">
            <h2 class="l-t3">모든 층이 열렸어요</h2>
            <p class="po-feat-sub">${SOCX(`4주 별관 시즌과 `,``)}3주 성장 축제가 계속 이어져요</p>
          </div>
        </div>
      </section>`;const h=t=>{const n=t.day===r;const i=t.day<r;const a=t.day-r>7;const o=t.items.length>0&&t.items.every(e=>e.open);const c=n?`today`:o?`done`:a?`far`:i?`wait`:`near`;const l=n?`<div class="po-me-stand"><img src="${y}p/hero.webp" alt="오늘 내 위치"><span class="l-tape orange">오늘</span></div>`:`<div class="po-fl-num"><b>${t.day}일</b><small>${t.day===1?`개관`:i?`지남`:`D-${t.day-r}`}</small></div>${o?`<img class="po-stamp" src="${y}stamp-in${t.day%2?``:`2`}.webp" alt="열림">`:``}`;if(t.virtualToday){return`<div class="po-row today" data-day="${t.day}">
            <div class="po-rail">${l}</div>
            <div class="po-items">
              <div class="po-card today-empty">
                <span class="l-tape orange">입사 ${r}일째 · 지금 여기</span>
                <p>${s?`다음은 ${s.short}, ${ct(s.leftDays)}`:`모든 층을 함께 누리고 있어요`}</p>
              </div>
            </div>
          </div>`}const u=t.items.filter(e=>e.open&&e.ready);const d=u.length===1?(()=>{const t=u[0];return`<div class="po-card is-open-one ${e===t.id?`is-focus`:``}" data-fid="${B(t.id)}">
                <div class="l-tile po-ic" data-g="${V(t.grade)}"><img src="${H(t.icon)}" alt=""></div>
                <div class="po-tx"><div class="po-tx-top"><b>${B(t.short)}</b></div><p>${B(t.benefit)}</p></div>
                <div class="po-act"><button type="button" class="l-btn sm mint po-go-btn" data-door="${B(t.id)}" aria-label="${B(t.short)} 가기">가기</button></div>
              </div>`})():u.length>1?`<div class="po-tls">${u.map(t=>`<button type="button" class="po-tl po-go-btn ${e===t.id?`is-focus`:``}" data-door="${B(t.id)}" data-fid="${B(t.id)}" aria-label="${B(t.short)} 가기"><span class="l-tile po-ic" data-g="${V(t.grade)}"><img src="${H(t.icon)}" alt=""></span><b>${B(t.short)}</b></button>`).join(``)}</div>`:``;const f=d+t.items.filter(e=>!(e.open&&e.ready)).map(t=>{const n=t.comingSoon;const r=!n&&!t.open&&a;const i=s&&s.id===t.id;const o=V(t.grade);const c=r?t.floor:t.short;const l=n?t.hint:r?t.hint:t.queued?t.whyText:t.leftDays>0?t.benefit:t.needText;const u=n?`<span class="po-pill-soon">곧 이사 와요</span>`:!r?`<span class="po-pill-left">${t.queued?`내일 차례`:t.leftDays>0?k(t.leftDays):rr(t)}</span>`:`<span class="po-pill-far">${t.serverDay}일째</span>`;return`<div class="po-card ${n?`is-soon`:r?`is-far`:`is-near`} ${i?`is-next`:``} ${e===t.id?`is-focus`:``}" data-fid="${B(t.id)}">
            <div class="l-tile po-ic ${r?`sil`:``}" data-g="${r?`F`:o}">
              <img src="${H(t.icon)}" alt="">
              ${!r&&!n?`<img class="po-mini-lk" src="${y}i-lock.svg" alt="">`:``}
            </div>
            <div class="po-tx">
              <div class="po-tx-top"><b>${B(c)}</b>${i?`<span class="l-tape coral po-mini-tp">다음</span>`:``}</div>
              <p>${B(l)}</p>
              ${!r&&!n?`<div class="l-bar ${t.selfOk?`mint`:`orange`} thin po-mini-bar" style="--v:${t.selfPct}"></div>`:``}
            </div>
            <div class="po-act">${u}</div>
          </div>`}).join(``);return`<div class="po-row ${c}" data-day="${t.day}">
          <div class="po-rail">${l}</div>
          <div class="po-items">${f}</div>
        </div>`};const g=i.filter(e=>e.open&&e.ready&&!e.legacy&&(e.serverDay===r||N()&&e.openedToday)&&e.serverDay>1&&e.door!==`main`);const _=g.length?`<button type="button" class="l-btn big orange" data-door="${B(g[0].id)}">${B(g[0].short)} 가기</button>`:`<button type="button" class="l-btn big mint" data-close="1">돌아가기</button>`;t.innerHTML=`<div class="l-cover"></div><div class="po-base"></div>
        <i class="l-rays mint"></i>
        <img class="po-bits" src="${y}bits.svg" alt="">
        <div class="po-in">
          <div class="l-hero po-hero">
            <img class="who" src="${y}p/hero-win.webp" alt="">
            <h1 class="l-plate"><b class="l-t1 l-duo" data-t="회사 일정표">회사 일정표</b></h1>
          </div>
          <section class="po-board l-paper">
            <div class="po-meta l-dark">
              <div class="po-meta-l">
                <span class="l-tape orange">입사 ${r}일째</span>
                <span class="po-meta-clock" data-po-clock="1">내일까지 ${B(c)}</span>
              </div>
              <div class="po-meta-r">
                <div class="l-bar mint" style="--v:${a/Math.max(1,i.length)}"><b>${a}/${i.length}</b></div>
              </div>
            </div>
            ${m}
            <div class="l-wtabs po-tabs" role="tablist">
              <button type="button" role="tab" class="l-wtab ${G===`all`?`on`:``}" data-tab="all" aria-selected="${G===`all`}">전체 1~90일</button>
              <button type="button" role="tab" class="l-wtab ${G===`week1`?`on`:``}" data-tab="week1" aria-selected="${G===`week1`}">첫 주</button>
              <button type="button" role="tab" class="l-wtab ${G===`open`?`on`:``}" data-tab="open" aria-selected="${G===`open`}">열린 것 ${a}</button>
            </div>
            <div class="po-shaft" id="po-shaft">
              ${d.map(h).join(``)}
              <div class="po-after90">
                <span class="l-tape white">90일 이후에도</span>
                <p>${SOCX(`4주 별관 시즌 · `,``)}3주 성장 축제 · 연임 10기가 이어져요</p>
              </div>
            </div>
          </section>
          <div class="po-foot">${_}</div>
        </div>
        <button type="button" class="l-x po-x" aria-label="닫기" data-x="1"></button>`;t.querySelector(`[data-x="1"]`).onclick=()=>{if(o()<cr)return;try{window.SND?.fx?.(`tap`)}catch{}q()};const v=t.querySelector(`[data-close="1"]`);if(v)v.onclick=()=>{if(o()<cr)return;try{window.SND?.fx?.(`tap`)}catch{}q()};t.querySelectorAll(`[data-tab]`).forEach(e=>{e.onclick=()=>{try{window.SND?.fx?.(`tap`)}catch{}G=e.dataset.tab;n()}});t.querySelectorAll(`[data-door]`).forEach(e=>{e.onclick=()=>{const t=e.dataset.door;try{window.SND?.fx?.(`tap`)}catch{}q();l().openDoor(t)}});requestAnimationFrame(()=>{const n=t.querySelector(`#po-shaft`);if(!n)return;const r=e&&n.querySelector(`[data-fid="${e}"]`)||n.querySelector(`.po-row.today`)||n.querySelector(`.po-card.is-next`);if(r){n.scrollTop=Math.max(0,r.offsetTop-8)}})}document.body.append(t);W=t;n();K=setInterval(()=>{if(!t.isConnected){q();return}const e=t.querySelector(`[data-po-clock]`);if(e)e.textContent=`내일까지 ${lt(ue())}`},1e4);return{el:t,re:n,close:q}}let Y=null;let ur=null;function X(){if(ur){clearTimeout(ur);ur=null}if(Y?.isConnected)Y.remove();Y=null}function dr(e){if(!Array.isArray(e)||!e.length)return false;const t=e.map(e=>M(e)).filter(Boolean);if(!t.length)return false;X();t.sort((e,t)=>(t.major?1:0)-(e.major?1:0)||t.serverDay-e.serverDay);const n=t[0];const r=t.slice(1);const i=E();const a=w();i.momentDay=a;t.forEach(e=>{i.celebrated[e.id]=a});try{window.SAVE?.touch?.()}catch{}const s={tk:{},mat:[0,0,0,0]};const c=[`key`,`book`,`gem`,`gold`,`cap`,...en.map(e=>e[0])];t.forEach(({id:e,giftPay:t})=>{if(!t||i.giftGot[e])return;for(const e of c)if(t[e])s[e]=(s[e]||0)+t[e];for(const e in t.tk||{})s.tk[e]=(s.tk[e]||0)+t.tk[e];(t.mat||[]).forEach((e,t)=>{s.mat[t]+=e})});const u=j({giftPay:s,openGift:n.giftPay?``:n.openGift});const d=V(n.grade);const f=n.grade===`coral`?`coral`:n.grade===`orange`?`orange`:`mint`;const p=n.grade===`coral`?`coral`:n.grade===`orange`?`orange`:``;const m=o()+260;const h=document.createElement(`div`);h.className=`full pr po-mom opening ${lr()}`;h.setAttribute(`role`,`dialog`);h.setAttribute(`aria-modal`,`true`);h.setAttribute(`aria-label`,`${n.short} 개방 안내`);h.innerHTML=`<div class="l-cover"></div><div class="po-base"></div>
      <i class="l-rays ${f}"></i>
      <img class="po-bits" src="${y}bits.svg" alt="">
      <div class="po-shutter po-sh-l" aria-hidden="true"><span>${B(n.floor)}</span></div>
      <div class="po-shutter po-sh-r" aria-hidden="true"><span>${window.NOCAP?.on?`${S.week?.clear||0}주차 퇴근`:`입사 ${a}일째`}</span></div>
      <div class="po-mom-in">
        <div class="l-hero po-mom-hero">
          <img class="who" src="${y}p/hero-win.webp" alt="">
          <h1 class="l-plate ${p}"><b class="l-t1 l-duo" data-t="${window.NOCAP?.on?`새로 열렸어요`:`새 층 개방!`}">${window.NOCAP?.on?`새로 열렸어요`:`새 층 개방!`}</b></h1>
        </div>
        <div class="po-mom-stage">
          <span class="l-tape orange po-mom-fl">${window.NOCAP?.on?`${S.week?.clear||0}주차 퇴근`:`입사 ${a}일째 · ${B(n.floor)}`}</span>
          <div class="l-tile po-mom-art" data-g="${d}">
            <img src="${y}${n.icon}" alt="">
          </div>
          <h2 class="l-t2 l-ol po-mom-name">${B(n.short)}</h2>
          <p class="po-mom-ben">${B(n.benefit)}</p>
          ${u?`<div class="l-paper po-mom-gift"><img src="${u.icon}" alt=""><div><small>여는 날 선물</small><b>${B(u.text)}</b></div></div>`:``}
          ${r.length?`<div class="po-mom-rest"><small>함께 열린 것 ${r.length}가지</small><div>${r.map(e=>`<span class="l-tape white">${B(e.short)}</span>`).join(``)}</div></div>`:``}
        </div>
        <div class="po-mom-foot">
          <button type="button" class="l-btn big mint" data-go-main="1">바로 가 보기</button>
          <button type="button" class="l-btn txt po-mom-cal" data-go-sched="1">${window.NOCAP?.on?`여는 차례 보기`:`회사 일정표 보기`}</button>
        </div>
      </div>
      <button type="button" class="l-x po-x" aria-label="닫기" data-x="1"></button>`;const g=()=>{h.classList.remove(`opening`);h.classList.add(`opened`)};h.onclick=e=>{if(o()<m)return;if(h.classList.contains(`opening`)&&!e.target.closest(`button`)){g()}};h.querySelector(`[data-x="1"]`).onclick=()=>{if(o()<m)return;t.forEach(e=>L(e.id));try{window.SND?.fx?.(`tap`)}catch{}X()};h.querySelector(`[data-go-main]`).onclick=()=>{if(o()<m)return;t.forEach(e=>L(e.id));try{window.SND?.fx?.(`rare`)}catch{}X();l().openDoor(n.id)};h.querySelector(`[data-go-sched]`).onclick=()=>{if(o()<m)return;t.forEach(e=>L(e.id));try{window.SND?.fx?.(`tap`)}catch{}X();J(n.id)};document.body.append(h);Y=h;t.forEach(e=>L(e.id));try{window.SND?.fx?.(`rare`)}catch{}ur=setTimeout(g,700);return true}function Z(e=false){if(typeof document===`undefined`||!document.body)return false;if(!e&&(h||d.has(`noMoment`)||window.FIRST3?.quiet?.()||document.querySelector(`.full`)))return false;if(window.OFFICE_PREVIEW||!e&&window.TRYALL?.on)return false;const t=E();const n=w();if(!e&&n<=1)return false;if(!e&&t.momentDay===n)return false;const r=[];let i=false;P();for(const e of l().items){if(e.serverDay<=1)continue;if(!D(e.id))continue;if(!F(e.id))continue;if(t.legacy[e.id]||t.celebrated[e.id])continue;r.push(e.id);if(e.serverDay===n)i=true}if(!r.length)return false;if(!e&&!i&&!(typeof S!==`undefined`&&S&&S.r>=1))return false;return dr(r)}function ei(){P();z();if(typeof document===`undefined`||!document.body)return false;if(window.OFFICE_PREVIEW||h||d.has(`noMoment`)||window.TRYALL?.on||window.FIRST3?.quiet?.())return false;const e=E();const t=w();const n=[];for(const r of l().items){if(!D(r.id))continue;if(!F(r.id))continue;if(e.legacy[r.id]||e.celebrated[r.id])continue;const i=r.quiet||r.serverDay===1&&!r.selfRule?.week&&!r.selfRule?.weekClear&&!r.selfRule?.rank&&!r.selfRule?.gearCount;if(i){e.celebrated[r.id]=t;continue}n.push(r.id)}if(!n.length)return false;if(window.DAY?.on){if(document.querySelector(`.full`))return false;return dr([n[0]])}return Z(false)}const ti=[[/비법 복사기|기술 복사기|기술 칸 [2-5]|스킬 칸 [2-5]/,`skills_copier`],[/별관 문/,`clan_annex`],[/보직 맡기|보직 겸직|보직 셋|큰 보직/,`team_posts`],[/채용 공고와 하루 한 번 면접|사내 교육장/,`team_and_office`],[/친구,?\s*지원 요청|탕비실 커피/,`social_friends`],[/한 줄 대화|우편함과 말하기|점심 모임/,`social_chat`],[/작업실 도우미/,`workshop_merge`],[/칸막이가 있는 내 자리|창가 자리|팀장석|문이 달린 첫 사무실|붉은 융단이 깔린 층|구름이 보이는 응접실|구름 위의 회장실/,`my_room`],[/회의 소집/,`director_rally`],[/사장님 카드/,`ceo_and_booking`],[/팀 전원 회의/,`vp_and_wardrobe_sets`],[/오른팔 한 명|연임\(/,`chairman_endgame`]];function ni(e){const t=String(e||``);for(const[e,n]of ti)if(e.test(t))return n;return null}function ri(e,t){const n=String(e||``).replace(/\s*\(\d+일째부터\)/g,``).replace(/스킬/g,`기술`).trim();const r=ni(t||e);if(!r)return n;if(F(r))return n;const i=I(r);if(i.comingSoon)return`${n} (곧 이사 와요)`;if(!i.dayOk)return`${n} (${i.leftDays>0?`${k(i.leftDays)} 열림`:`조건만 남음`})`;return n}function ii(e,t){if(!e)return e;const n=String(e.t||``).replace(/\s*\(\d+일째부터\)/g,``).replace(/스킬/g,`기술`).trim();const r=ni(t||e.t);if(!r||F(r))return{...e,t:n};const i=I(r);const a=i.comingSoon?`곧 이사 와요`:!i.dayOk?`${A(i.leftDays)} · 준비 완료!`:i.needText;return{...e,t:n,x:a}}function ai(e,t,n={},r=0){const i=n.machine||WORD2(`비법 복사기`);const a=n.ticket||`복사 카드`;const o=F(`skills_copier`);const s=I(`skills_copier`);if(e===`copier`){if(o)return`${i}가 열렸어요. ${a} ${r}장을 받았어요`;return`${i}는 ${A(s.leftDays)}. ${a} ${r}장은 맡아 뒀어요`}if(e===`slot`){if(o)return`기술 ${t}번 칸이 열렸어요`;return`기술 ${t}번 칸도 ${A(s.leftDays)}`}return``}const Q=typeof BUS!==`undefined`?BUS:null;function $(){const e=w();const t=e!==b.lastDay;if(t){b.lastDay=e;at();P();z();if(W?.isConnected){J()}try{Q?.emit(`open:day`,e)}catch{}try{Q?.emit(`open:change`,e)}catch{}setTimeout(()=>Z(false),120)}else{z()}return e}let oi=false;function si(){if(oi)return;oi=true;tt();T();ot();tr();b.lastDay=w();P();et().then(()=>{z();const e=d.get(`open`);if(e===`schedule`){setTimeout(()=>J(),120)}else if(e===`moment`){setTimeout(()=>dr([`team_and_office`,`clan_annex`]),120)}else if(!d.has(`noMoment`)){setTimeout(()=>Z(false),450)}});z()}if(typeof window!==`undefined`){window.addEventListener(`cloud:world`,()=>{tt();et();$()});window.addEventListener(`day:change`,()=>{P();z()})}if(Q){const e=()=>{P();z()};Q.on(`boot`,si);Q.on(`ui`,()=>z());Q.on(`promote`,e);Q.on(`machine`,e);Q.on(`wear`,e);Q.on(`weekEnd`,()=>setTimeout(()=>ei(),180));Q.on(`day`,()=>$());Q.on(`wipe`,()=>{if(typeof S!==`undefined`&&S)S.open=null;T();b.lastDay=w();P();z()})}setInterval(()=>{tt();if(oi)tr();$();if(oi&&!h&&!d.has(`noMoment`)&&w()>1&&!document.querySelector(`.full`)){const e=E();if(e.momentDay!==w())Z(false)}},500);const ci={m10:{rAt:[1,1,2,6,12,24,52,999],mlAt:[[1,5],[4,10],[8,14],[16,18],[24,22],[33,26],[43,30],[72,40]]},m30:{rAt:[1,1,1,4,8,15,33,69],mlAt:[[1,7],[3,10],[6,14],[11,18],[20,22],[28,26],[38,30],[64,40]]},m60:{rAt:[1,1,1,3,6,12,30,60],mlAt:[[1,8],[3,10],[6,14],[12,18],[20,22],[29,26],[38,30],[64,40]]}};function li(e=30,t=`m30`,n=90){const r=ci[t]||ci.m30;const i=l().items;const a=new Set;const o=[];let s=0,c=0;for(let t=1;t<=n;t++){const n=e+(t-1);let l=0;for(let e=0;e<r.rAt.length;e++)if(t>=r.rAt[e])l=e;let u=1;for(const[e,n]of r.mlAt)if(t>=e)u=n;const d=a.has(`clan_annex`)||l>=3&&n>=7&&t>=2;const f=d?Math.min(40,Math.floor(n*.6)):0;const p=t>=55?20:Math.min(19,Math.floor(t*.4));const m=e=>{const n=e.selfRule||{};if(n.rank!=null&&l<n.rank)return false;if(n.weekClear!=null&&t*3<n.weekClear)return false;if(n.ml!=null&&u<n.ml)return false;if(n.gearCount!=null&&t<1)return false;if(n.freeOpen!=null&&l<1)return false;if(n.freeStamps!=null&&t<n.freeStamps)return false;if(n.loginDays!=null&&t<n.loginDays)return false;if(n.inClan&&!d)return false;if(n.clanFloor!=null&&f<n.clanFloor)return false;if(n.allEnh!=null&&!(l>=7||p>=n.allEnh))return false;return true};const h=[];const g=[];const _=[];for(const t of i){if(a.has(t.id))continue;if(n<t.serverDay)continue;if(!m(t))continue;if(t.serverDay===1){a.add(t.id);h.push(t.id)}else if(e>1&&g.length>=v){_.push(t.id)}else{a.add(t.id);g.push(t.id)}}if(g.length>s){s=g.length;c=t}o.push({pDay:t,sDay:n,r:l,ml:u,day1Cnt:h.length,newCnt:g.length,newIds:g,queuedCnt:_.length,totalOpen:a.size})}return{joinServerDay:e,profile:t,cap:v,maxNew:s,maxNewDay:c,ok:s<=v,totalOpen:a.size,rows:o}}window.OPEN={day:w,now:x,msToNextDay:ue,is:F,ready:D,locked:un,guardAll:tr,restored:ot,show:h,why:I,left:tn,leftText:ct,next:rn,list:nn,isGoodLocked:sn,goodLockInfo:on,openSchedule:J,closeSchedule:q,openLockSheet:or,closeLockSheet:sr,renderLockCard:ar,checkMoment:Z,onRunEnd:ei,showMoment:dr,closeMoment:X,grantGift:L,giftOf:j,syncLegacy:at,syncUnlocks:P,syncMainGates:z,syncWorld:et,initOrigin:T,verifySeal:C,promoFeatureId:ni,promoLine:ri,promoSlide:ii,skillRankMsg:ai,simulateLateJoin:li,onBoot:si,LATE_CAP:v,get data(){return l()},get state(){return E()}}})();
};
window.__D23.rest[98]=()=>{
;(()=>{"use strict";if(typeof window===`undefined`||!window.GEAR||!window.GEARDATA||typeof S===`undefined`)return;const f=window.GEARDATA,M=!!window.GEAR2?.on;const I=window.GR||null;const L=`prime/art/`;const i=`cut/`;const a=f.slots.map(e=>e.key);const o=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const s=f.grades.map(e=>e.short||e.name);const c=f.slots.map(e=>e.name);const l=()=>window.SAVE&&typeof SAVE.now===`function`?SAVE.now():Date.now();const u=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const d=e=>typeof nf===`function`?nf(e):Math.round(e||0).toLocaleString(`ko-KR`);const e=e=>Math.round(e||0).toLocaleString(`ko-KR`);const p=(e,t)=>typeof itemImg===`function`?itemImg(e,t):`${i}item/gear-${a[e]}-${t<6?`lo`:`hi`}/${t%6+1}.webp`;const m=(e,t)=>`${L}p/${a[e]}-${o[t]}.webp`;const h=e=>`${L}p/e-${a[e]}.webp`;const g=(e,t)=>{try{SND.fx(window.SFX?.D?.[e]?e:t)}catch{try{SND.fx(t)}catch{}}};let _=1;const v=Array(12).fill(1);const y=Array(12).fill(null);const b=Array.from({length:12},()=>[]);let x=GEAR.create({r:S.r|0,job:S.job??-1,team:S.team|0,lv:S.lv||1,ml:S.ml||1,gold:S.gold||0,cap:S.cap||0,mat:Array.isArray(S.mat)?S.mat.slice():[0,0,0,0],days:S.shop?.day||1,seed:Date.now()&0xfffffff||20261226});x.pulls=S.taps||0;x.pityN=S.pityN||0;x.swapLeft=S.swap||0;x.term=S.term||0;if(x.bornAt==null)x.bornAt=l();const C=()=>{if(window.OPEN&&typeof OPEN.is===`function`)return!!OPEN.is(`gear_training`);return(x.days||1)>=2||x.slots.some(e=>e.en>0)};const w=()=>{if((x.days||1)>=2)return false;if(window.OPEN&&typeof OPEN.day===`function`&&OPEN.day()>=2)return false;return l()-(x.bornAt||l())<36e5};const T=(e=-1)=>{_++;if(e>=0&&e<12)v[e]++;else for(let e=0;e<12;e++)v[e]++;P.rev=-1};const E=(e,t)=>{if(!t||t.t<0)return[];const n=t.t,r=t.q||1;const i=f.grades[n];const a=i.lines||0;const o=f.combat.defs;const s=x.r>1&&x.job>=0?f.combat.jobs[x.job]:f.combat.noj;const c=new Set(s?.core||[]);const l=[];const u=b[e]||[];for(let r=0;r<Math.min(a,t.L.length);r++){const i=t.L[r];const a=o[i.id]||{name:i.id,u:`%`};const s=GEAR.lineValue(n,i.s,i.id);const d=Math.max(0,Math.min(1,(i.s-1)/4));const f={id:i.id,name:a.name,v:s,u:d,q:d,s:i.s,step:i.s,val:`+`+ +s.toFixed(2)+(a.u||`%`),core:c.has(i.id),uniq:0};const p=r;Object.defineProperty(f,"lock",{enumerable:true,configurable:true,get:()=>!!u[p],set:t=>{u[p]=!!t;T(e)}});l.push(f)}if(i.finalDamage>0){l.push({id:`finalDmg`,name:o.finalDmg.name,v:i.finalDamage,u:.5,q:.5,s:5,step:5,val:`+`+i.finalDamage+`%p`,core:false,uniq:1})}if(i.hasPairLine&&x.r>1&&x.job>=0){const e=f.lines.pairByJob[x.job][0];const t=o[e];const r=GEAR.lineValue(n,5,e);l.push({id:e,name:t.name,v:r,u:1,q:1,s:5,step:5,val:`+`+ +r.toFixed(2)+(t.u||`%`),core:true,uniq:1})}return l};const D=e=>{const t=x.slots[e];if(!t||!t.open||t.t<0){y[e]=null;return null}const n=y[e];if(n&&n.ver===v[e]&&n.lv===x.lv&&n.r===x.r&&n.job===x.job){return n.obj}const r=t.t,i=t.q||1,a=x.lv||1;const o=GEAR.itemP(r,a,i);const s=E(e,t);const c={open:t.open,t:t.t,q:t.q,top:t.top,en:t.en,cell:t.cell,fail:t.fail,pit:t.pit,locked:!!t.locked,L:t.L.map(e=>({id:e.id,s:e.s})),locks:(b[e]||[]).slice()};const l={t:r,q:i,l:a,p:o,lines:s,lt:r,lq:i,ln:v[e]};Object.defineProperty(l,"_slSnap",{value:c,enumerable:false});Object.defineProperty(l,"locked",{enumerable:true,configurable:true,get:()=>!!x.slots[e].locked,set:t=>{x.slots[e].locked=!!t}});Object.defineProperty(l,"lock",{enumerable:false,configurable:true,get:()=>!!x.slots[e].locked,set:t=>{x.slots[e].locked=!!t}});if(t.pending)l.pend=t.pending;y[e]={ver:v[e],lv:a,r:x.r,job:x.job,obj:l};return l};const O=(e,t)=>{const n=x.slots[e];if(!n)return;if(!t){n.t=-1;n.q=0;n.L=[];n.locked=false;n.pending=null;b[e]=[];T(e);return}if(t._slSnap){const r=t._slSnap;n.open=r.open;n.t=r.t;n.q=r.q;n.top=r.top;n.en=r.en;n.cell=r.cell;n.fail=r.fail;n.pit=r.pit;n.locked=!!r.locked;n.L=r.L.map(e=>({id:e.id,s:e.s}));b[e]=r.locks.slice();T(e);return}n.open=true;n.t=Math.max(0,Math.min(f.grades.length-1,t.t|0));n.q=Math.max(1,Math.min(f.grades[n.t].stars,t.q||1));n.top=Math.max(n.top,n.t);n.locked=!!(t.locked||t.lock);const r=Array.isArray(t.L)?t.L:Array.isArray(t.lines)?t.lines:null;if(r){const t=f.slots[e].kinds;const i=[];b[e]=[];for(const n of r){if(!n||n.uniq)continue;if(!t.includes(n.id)||i.some(e=>e.id===n.id))continue;const r=n.s!=null?Math.max(1,Math.min(5,n.s|0)):n.step!=null?Math.max(1,Math.min(5,n.step|0)):GEAR.uToStepCeil(n.u??n.q??0);b[e].push(!!n.lock);i.push({id:n.id,s:r})}n.L=i}else if(!n.L.length&&f.grades[n.t].lines>0){n.L=GEAR.rollGearLines(x,e,n.t,n.q,{rng:R})}if(t.pend)n.pending=t.pend;T(e)};const k=new Proxy(Array(12).fill(null),{get(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t))return D(+t);if(t===`length`)return 12;if(t===`toJSON`)return()=>Array.from({length:12},(e,t)=>D(t));if(t===`fill`)return(e,t=0,r=12)=>{const i=Math.max(0,t|0),a=Math.min(12,r==null?12:r|0);for(let t=i;t<a;t++)O(t,e);return n};if(t===Symbol.iterator){return function*(){for(let e=0;e<12;e++)yield D(e)}}const r=e[t];if(typeof r===`function`)return r.bind(n);return Reflect.get(e,t,n)},set(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t)){O(+t,n);return true}return Reflect.set(e,t,n)}});const A=new Proxy(Array(12).fill(0),{get(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t))return x.slots[+t]?.en||0;if(t===`length`)return 12;if(t===`toJSON`)return()=>x.slots.map(e=>e.en||0);if(t===Symbol.iterator)return function*(){for(let e=0;e<12;e++)yield x.slots[e].en||0};const r=e[t];if(typeof r===`function`)return r.bind(n);return Reflect.get(e,t,n)},set(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t)){const e=+t;if(x.slots[e]){x.slots[e].en=Math.max(0,Math.min(30,n|0));T(e)}return true}return Reflect.set(e,t,n)}});const j=new Proxy(Array(12).fill(0),{get(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t))return x.slots[+t]?.fail||0;if(t===`length`)return 12;if(t===`toJSON`)return()=>x.slots.map(e=>e.fail||0);if(t===Symbol.iterator)return function*(){for(let e=0;e<12;e++)yield x.slots[e].fail||0};const r=e[t];if(typeof r===`function`)return r.bind(n);return Reflect.get(e,t,n)},set(e,t,n){if(typeof t===`string`&&/^(?:[0-9]|1[01])$/.test(t)){const e=+t;if(x.slots[e]){x.slots[e].fail=Math.max(0,n|0);T(e)}return true}return Reflect.set(e,t,n)}});function t(){Object.defineProperties(S,{gear:{enumerable:true,configurable:true,get:()=>k,set:e=>{if(e===k)return;if(Array.isArray(e))for(let t=0;t<12;t++)O(t,e[t]||null)}},enh:{enumerable:true,configurable:true,get:()=>A,set:e=>{if(e===A)return;if(Array.isArray(e))for(let t=0;t<12;t++){x.slots[t].en=Math.max(0,Math.min(30,e[t]|0))}T()}},enhTry:{enumerable:true,configurable:true,get:()=>j,set:e=>{if(e===j)return;if(Array.isArray(e))for(let t=0;t<12;t++){x.slots[t].fail=Math.max(0,e[t]|0)}T()}},inv:{enumerable:true,configurable:true,get:()=>x.inv,set:e=>{if(e===x.inv)return;if(Array.isArray(e)){for(let t=0;t<12;t++){const n=e[t]||[];for(let e=0;e<x.inv[t].length;e++)x.inv[t][e]=n[e]||0}}T()}},seen:{enumerable:true,configurable:true,get:()=>x.seen,set:e=>{if(e===x.seen)return;for(const e of Object.keys(x.seen))delete x.seen[e];x.seenGrade.fill(0);if(e&&typeof e===`object`){for(const[t,n]of Object.entries(e)){x.seen[t]=n;const e=+t.split(`-`)[1];if(e>=0&&e<12)x.seenGrade[e]=1}}T()}},policy:{enumerable:true,configurable:true,get:()=>x.opt.policy,set:e=>{if(e===x.opt.policy)return;if(Array.isArray(e)){for(let t=0;t<Math.min(12,e.length);t++){x.opt.policy[t]=e[t]===`dis`&&t<f.dismantle.confirmHighGrade?`dis`:`keep`}}T()}},mat:{enumerable:true,configurable:true,get:()=>x.mat,set:e=>{if(e===x.mat)return;if(Array.isArray(e))for(let t=0;t<4;t++)x.mat[t]=Math.max(0,e[t]||0);T()}},pityN:{enumerable:true,configurable:true,get:()=>x.pityN,set:e=>{x.pityN=Math.max(0,e|0)}},swap:{enumerable:true,configurable:true,get:()=>x.swapLeft,set:e=>{x.swapLeft=Math.max(0,e|0)}},gold:{enumerable:true,configurable:true,get:()=>x.gold,set:e=>{x.gold=Math.max(0,Number(e)||0)}},cap:{enumerable:true,configurable:true,get:()=>x.cap,set:e=>{x.cap=Math.max(0,Number(e)||0)}},taps:{enumerable:true,configurable:true,get:()=>x.pulls,set:e=>{x.pulls=Math.max(0,e|0)}},r:{enumerable:true,configurable:true,get:()=>x.r,set:e=>{const t=Math.max(0,Math.min(7,e|0));const n=x.r;x.r=t;if(t>n){M||GEAR.checkOpen(x,{rng:R});N()}T()}},lv:{enumerable:true,configurable:true,get:()=>x.lv,set:e=>{x.lv=Math.max(1,e|0);T()}},ml:{enumerable:true,configurable:true,get:()=>x.ml,set:e=>{x.ml=Math.max(1,Math.min(f.machine.top,e|0));T()}},job:{enumerable:true,configurable:true,get:()=>x.job,set:e=>{x.job=e==null?-1:e|0;T()}},team:{enumerable:true,configurable:true,get:()=>x.team,set:e=>{x.team=e|0;T()}},term:{enumerable:true,configurable:true,get:()=>x.term||0,set:e=>{x.term=Math.max(0,e|0);T()}}})}t();if(M)GEAR2.mirror.bind(S);const N=()=>{if(M){if(typeof BONUS!==`undefined`)BONUS.enh={};return}const e={};for(let t=0;t<12;t++){const n=x.slots[t];if(!n||!n.open||n.t<0)continue;const r=f.slots[t].row;const i=Math.min(n.en,GEAR.trainCap(x,t));for(const[t,n,a]of f.enhance.bonus[r]||[]){if(i>=t)e[n]=(e[n]||0)+a/100}}const t=GEAR.openSlots(x);const n=t.length?Math.min(...t.map(e=>x.slots[e].t>=0?Math.min(x.slots[e].en,GEAR.trainCap(x,e)):0)):0;const r=GEAR.allPct(n);if(r>0){e.atk=(e.atk||0)+r/100;e.hp=(e.hp||0)+r/100;e.def=(e.def||0)+r/100}if(typeof BONUS!==`undefined`)BONUS.enh=e};const P={rev:-1,byKey:Object.create(null)};function F(e){if(globalThis.ABIL?.on)return 1;const t=e?.r??x.r;const n=e?.job??x.job;const r=e?.team??x.team;const i=typeof e?.foe===`string`?e.foe:e?.foe?.kind||`std`;const a=!!(e&&(e.gear||e.enh||e.i!=null));if(!a){if(P.rev!==_){P.rev=_;P.byKey=Object.create(null)}const e=`${t}|${n}|${r}|${i}`;if(e in P.byKey)return P.byKey[e];const a=GEAR.power(x,{r:t,job:n,team:r,foe:i,off:[`effect`,`item`,`club`,`all`,`honor`,`book`]});if(!(a>0))return P.byKey[e]=1;const o=GEAR.power(x,{r:t,job:n,team:r,foe:i,off:[`all`,`honor`,`book`]});return P.byKey[e]=Math.max(1,o/a)}if(e.i!=null&&!e.gear&&!e.enh){const a=x.slots[e.i];const o=a&&a.open&&a.t>=0?GEAR.effectStage(a.t):-1;const s=e.g?GEAR.effectStage(e.g.t):-1;const c=!!(a&&a.open&&a.t>=0);const l=!!e.g;if(o===s&&c===l){return F({r:t,job:n,team:r,foe:i})}const u=a?{...a,L:a.L.slice()}:{open:true,t:-1,q:0,en:0,cell:0,fail:0,L:[],pit:0,top:-1};if(e.g){u.open=true;u.t=e.g.t;u.q=e.g.q||1;u.top=Math.max(u.top,u.t)}else{u.t=-1;u.q=0}const d=GEAR.power(x,{r:t,job:n,team:r,foe:i,slotOverride:{[e.i]:u},off:[`effect`,`item`,`club`,`all`,`honor`,`book`]});if(!(d>0))return 1;const f=GEAR.power(x,{r:t,job:n,team:r,foe:i,slotOverride:{[e.i]:u},off:[`all`,`honor`,`book`]});return Math.max(1,f/d)}return F({r:t,job:n,team:r,foe:i})}window.enhPct=(e,t=0)=>GEAR.enPct(e,t);window.enhOn=e=>{const t=x.slots[e];if(!t||!t.open||t.t<0)return 0;return Math.min(t.en,GEAR.trainCap(x,e))};window.slotP=(e,t=S.gear[e])=>{if(!t)return 0;const n=x.slots[e];const r=n?Math.min(n.en,GEAR.trainCap(x,e)):0;const i=n?n.cell:0;return t.p*(1+GEAR.enPct(r,i))};window.swapMax=()=>GEAR.swapMax(x.ml);window.recDis=e=>{if(e>=f.dismantle.confirmHighGrade)return false;if(e<=f.dismantle.earlyMaxGrade)return x.ml>=4;const t=GEAR.openSlots(x);if(!t.length||t.some(e=>x.slots[e].t<0))return false;const n=Math.min(...t.map(e=>x.slots[e].t));return e<=n-f.dismantle.autoGap};window.markSeen=(e,t,n=1)=>{const r=e+`-`+t;const i=x.seen[r]||0;if(n>i)x.seen[r]=n;if(t>=0&&t<12&&!x.seenGrade[t])x.seenGrade[t]=1;if(!i){T(e);BUS.emit(`seen`,e,t,n)}};window.rollG=()=>{const e=GEAR.rollGrade(x.ml,x.pityN,R);x.pityN=e.pityN;const t=GEAR.rollStar(e.t,R);return{t:e.t,q:t,sure:e.sure}};const n=window.wearIt;window.wearIt=(e,t,n,r,i)=>{const a=x.slots[e];if(!a)return;if(a.open&&a.t>=0)stash(e,a.t,a.q);a.open=true;const o=Array.isArray(i?.L)?i.L:Array.isArray(i?.lines)?i.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):null;GEAR.equip(x,e,{t,q:n,L:o},{rng:R,discardOld:true});if(i?.locked||i?.lock)a.locked=true;T(e);N();BUS.emit(`wear`,e,t,n);if(!window.FREE?.bulk&&typeof gear===`function`)gear(e)};window.stash=(e,t,n,r)=>{const i=x.slots[e];let a=false;if(i&&i.open&&i.t>=0&&t>=i.t&&r){const o=Array.isArray(r.L)?r.L:Array.isArray(r.lines)?r.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):[];const s=GEAR.findTakeLines(x,e,{t,q:n,L:o});for(const e of s.auto){if(i.L[e.lineIdx]&&e.toStep>i.L[e.lineIdx].s){i.L[e.lineIdx].s=e.toStep;a=true}}if(a)T(e)}const o=a?` · 더 좋은 줄은 끼운 장비로`:``;if(x.opt.policy[t]===`dis`&&t<f.dismantle.confirmHighGrade){const e=f.dismantle.yields[t][n-1];gain(e);BUS.emit(`dismantle`,1,e);_++;return matText(e)+` 받음`+o}x.inv[e][GEAR.stepOf(t,n)]++;_++;return`보관함에 +1`+o};window.giftTake=(e,t)=>{const n=x.slots[e];if(!n)return;n.open=true;const r={t,q:1,L:GEAR.rollGearLines(x,e,t,1,{rng:R})};const i={t,q:1,l:x.lv,p:GEAR.itemP(t,x.lv,1),L:r.L,lines:E(e,{t,q:1,L:r.L})};markSeen(e,t,1);if(n.t<0||ST.gain(e,i)>0){wearIt(e,t,1,x.lv,i)}else{x.inv[e][GEAR.stepOf(t,1)]++}T(e);BUS.emit(`gift`,e,t);if(typeof gear===`function`)gear(e);if(typeof ui===`function`)ui()};window.canStar=e=>GEAR.previewStarUp(x,e).ok;window.canProm=e=>GEAR.previewPromote(x,e).ok;window.mergeStep=(e,t)=>{const[n,r]=GEAR.ofStep(e);const i=r===f.grades[n].stars;const a=i?GEAR.promote(x,e,{rng:R,from:t}):GEAR.starUp(x,e,{rng:R,from:t});if(!a.ok)return null;T(a.slot);N();BUS.emit(`merge`,a.slot,a.toGrade??a.t,a.toStar??a.q,!!a.big);if(a.worn)BUS.emit(`wear`,a.slot,a.toGrade??a.t,a.toStar??a.q);return{i:a.slot,t:a.toGrade??a.t,q:a.toStar??a.q,big:!!a.big,up:!!i,worn:!!a.worn}};if(typeof ST!==`undefined`){const e=ST.exact;const t=ST.power;const n=ST.cmp;const r=ST.sync;ST.exact=t=>(t===undefined?e():e(t))*F(t);ST.power=(e={})=>Math.round(t(e)*F(e));ST.sync=()=>{N();return r()};ST.born=(e,t,n=1,r=x.lv)=>{const i=x.lv||r||1;const a=GEAR.rollGearLines(x,e,t,n,{rng:R});const o=E(e,{t,q:n,L:a});return{t,q:n,l:i,p:GEAR.itemP(t,i,n),L:a,lines:o,lt:t,lq:n,ln:1}};ST.keep=(e,t)=>{const n=x.slots[e];if(!n||!n.open||n.t<0||!t)return false;if(t.t<n.t)return false;const r=Array.isArray(t.L)?t.L:Array.isArray(t.lines)?t.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):[];const i=GEAR.findTakeLines(x,e,{t:t.t,q:t.q||1,L:r});let a=false;for(const e of i.auto){if(n.L[e.lineIdx]&&e.toStep>n.L[e.lineIdx].s){n.L[e.lineIdx].s=e.toStep;a=true}}if(a)T(e);return a&&C()};const i=(e,t)=>{const n=x.slots[e];if(!n||!t||!(t.t>=0))return t;const r=Array.isArray(t.L)?t.L:Array.isArray(t.lines)?t.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):null;const i=t.t,a=t.q||1;const o={...n,open:true,L:n.L.map(e=>({...e}))};const s={...x,slots:x.slots.map((t,n)=>n===e?o:t),seen:{...x.seen},seenGrade:[...x.seenGrade],promo:{...x.promo||{},grades:Array.isArray(x.promo?.grades)?x.promo.grades.slice():[]},stat:{...x.stat}};if(!GEAR.equip(s,e,{t:i,q:a,L:r},{rng:()=>.5,discardOld:true}).ok)return t;const c=new Set([...n.L,...r||[]].map(e=>e.id));const l=o.L.filter(e=>c.has(e.id));return{...t,t:i,q:a,L:l,lines:E(e,{t:i,q:a,L:l})}};ST.wornAs=i;const a=(e,t)=>{const n=x,r=i(e,t);try{x=JSON.parse(JSON.stringify(n));const i=x.slots[e],a=new Set(r.L?.map(e=>e.id));i.open=true;if(!GEAR.equip(x,e,{t:t.t,q:t.q||1,L:r.L||null},{rng:()=>.5,discardOld:true}).ok)return ST.power({i:e,g:t});i.L=i.L.filter(e=>a.has(e.id));T(e);N();return ST.power()}finally{x=n;T(e);N()}};ST.gain=(e,t)=>{if(!t)return 0;return ST.exact({i:e,g:i(e,t)})-ST.exact()};ST.cmp=(e,t)=>{const r=n(e,t);const i=Array.isArray(t?.L)?t.L:Array.isArray(t?.lines)?t.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):[];r.takeLines=t?GEAR.findTakeLines(x,e,{t:t.t,q:t.q||1,L:i}):{auto:[],offers:[]};r.keepNotice=f.texts.wear;r.p0=ST.power();r.p1=t?a(e,t):r.p0;r.d=r.p1-r.p0;r.pct=(r.p1/Math.max(1,r.p0)-1)*100;return r};ST.after=(e,t)=>{const n=x,r=t&&t!==`std`?t:undefined;try{x=JSON.parse(JSON.stringify(n));for(const{i:t,n}of e){const[e,r]=GEAR.ofStep(n);x.slots[t].open=true;GEAR.equip(x,t,{t:e,q:r},{rng:()=>.5,discardOld:true});T(t)}N();const t=ST.power();return{p:t,v:r?ST.vsPower(r):t,gear:[...S.gear].map(e=>e&&{...e})}}finally{x=n;for(const{i:t}of e)T(t);N()}};ST.fill=(e,t={})=>{if(M)return void GEAR2.sample();const n=x.r,r=f.grades[e].stars;x.lv=Math.max(x.lv,ST.PACE.lv[n]);if(!t.ml)x.ml=Math.max(ST.PACE.ml[n],opened(e)||1);M||GEAR.checkOpen(x,{rng:R});const i=GEAR.openSlots(x);const a=new Set(i);for(let t=0;t<12;t++){const i=x.slots[t];if(!a.has(t)){i.open=false;i.t=-1;i.q=0;i.en=0;i.L=[];continue}i.open=true;const o=1+[2,0,1,3,1,2,0,4,1,2,0,3][t]%r;i.t=e;i.q=o;i.top=Math.max(i.top,e);i.en=Math.min(GEAR.trainCap(x,t),Math.max(0,ST.PACE.enh[n]+[0,1,-1,0,1,0,-1,0,1,0,-1,0][t]));i.L=GEAR.rollGearLines(x,t,e,o,{rng:R});for(let n=0;n<=e;n++)markSeen(t,n,n===e?o:f.grades[n].stars);if(e>0){for(let n=0;n<2;n++){const r=Math.max(0,e-n);x.inv[t][GEAR.stepOf(r,1+(t+n)%f.grades[r].stars)]++}}}x.mat=[Math.max(x.mat[0],900*n),Math.max(x.mat[1],60*n),Math.max(x.mat[2],4*n),x.mat[3]];x.pulls=Math.max(x.pulls,x.lv);T();N();if(!t.stage){let e=1;const t=ST.power();while(e<400&&ST.stage(e+1).rec<=t)e++;S.stage=e}};ST.best=e=>{const t=e&&e!==`std`?e:undefined;const n=t?ST.vsPower(t):ST.power();const r=ST.power();const i=[];for(const e of GEAR.openSlots(x)){const a=x.slots[e];let o=-1,s=0,c=null;for(let i=x.inv[e].length-1;i>=0;i--){if(!x.inv[e][i])continue;const[l,u]=GEAR.ofStep(i);if(a.t>=0&&GEAR.stepOf(l,u)<=GEAR.stepOf(a.t,a.q))continue;const d={t:l,q:u,l:x.lv,p:GEAR.itemP(l,x.lv,u),L:a.L,lines:E(e,{t:l,q:u,L:a.L})};const f=t?ST.power({i:e,g:d,foe:ST.bossOf(t,ST.stage().er)})-n:ST.power({i:e,g:d})-r;if(f>s+.5){s=f;o=i;c=d}}if(o>=0)i.push({i:e,n:o,g:c})}if(!i.length)return{list:[],p0:n,p1:n,p:r,gear:S.gear};return{list:i,p0:n,p1:n+i.reduce((e,t)=>e+Math.max(0,ST.gain(t.i,t.g)),0),p:r+i.reduce((e,t)=>e+Math.max(0,ST.gain(t.i,t.g)),0),gear:S.gear}};ST.dress=e=>{const t=ST.best(e);for(const{i:e,n}of t.list){const[t,r]=GEAR.ofStep(n);GEAR.equip(x,e,{t,q:r},{fromInv:true,rng:R});T(e);BUS.emit(`wear`,e,t,r)}if(e&&e!==`std`)GEAR.autoBossDress(x,e);N();T();return t}}if(window.ENH){const e=ENH.recalc;ENH.recalc=()=>{N();if(typeof e===`function`){try{e()}catch{}N()}}}const r=window.GEARBRIDGE={get oldView(){return{gear:k,enh:A}},get state(){return x},bump:T,recalcEnhBonus:N,isTrainOpen:C,isFirstHour:w,packForSave(){x.days=S.shop?.day||x.days||1;return GEAR.save(x)},restoreFromBundle(e){if(!e)return false;if(e.gearState){x=GEAR.load(e.gearState);if(x.bornAt==null)x.bornAt=e.savedAt||l();for(let e=0;e<12;e++)b[e]=[];T();N();return{migrated:false}}const t=e.core||e;let n=t.lv||1;if(Array.isArray(t.gear)){for(const e of t.gear)if(e&&e.l>n)n=e.l}const r={r:t.r??0,job:t.job??-1,team:t.team??0,lv:n,ml:t.ml??1,gold:t.gold??0,mat:Array.isArray(t.mat)?t.mat.slice():[0,0,0,0],cap:t.cap??0,taps:t.taps??0,pityN:t.pityN??0,swap:t.swap??0,gear:Array.isArray(t.gear)?t.gear:Array(12).fill(null),enh:Array.isArray(t.enh)?t.enh:Array(12).fill(0),enhTry:Array.isArray(t.enhTry)?t.enhTry:Array(12).fill(0),inv:Array.isArray(t.inv)?t.inv:Array.from({length:12},()=>Array(54).fill(0)),seen:t.seen||{},policy:Array.isArray(t.policy)?t.policy:Array(12).fill(`keep`),mem:t.mem||{}};x=GEAR.migrate(r,{days:e.shop?.day||1,seed:Date.now()&0xfffffff||20261226});x.term=t.term||0;x.bornAt=e.savedAt||l();for(let e=0;e<12;e++)b[e]=[];T();N();return{migrated:true,raisedLvFrom:t.lv||1,toLv:n}},wearFromAuto(e,t,n,r,i){if(M)return;const a=x.slots[e];if(!a)return;a.open=true;const o=Array.isArray(i?.L)?i.L:Array.isArray(i?.lines)?i.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??GEAR.uToStepCeil(e.u??e.q??0)})):null;GEAR.equip(x,e,{t,q:n,L:o},{rng:R,discardOld:true});if(i?.locked||i?.lock)a.locked=true;T(e);N()},rollSlotForPull(e){if(M)return 0;const t=GEAR.openSlots(x);if(!t.length)return 0;const n=t.find(t=>x.slots[t].t<0&&(!e||!e.includes(t)));if(n!=null&&x.pulls<=14)return n;return t[Math.floor(R()*t.length)]},onPullBadgeStep(e=1){if(M)return[];if(x.r<f.clubs.openRank)return[];const t=[];for(let n=0;n<e;n++){if(x.badge.total>=f.clubs.badge.max)break;if(x.pulls>=x.badge.nextAt){const e=x.badge.total<f.clubs.badge.first?f.clubs.badge.every1:f.clubs.badge.every2;x.badge.nextAt+=e;const n=x.badge.nextClub!=null?[x.badge.nextClub,...f.clubs.list.map((e,t)=>t).filter(e=>e!==x.badge.nextClub)]:f.clubs.list.map((e,t)=>t);for(const e of n){const n=x.clubs[e].findIndex(e=>e<f.clubs.badge.maxStage);if(n>=0){x.clubs[e][n]++;x.badge.total++;t.push({club:e,slot:n,stage:x.clubs[e][n]});break}}}}if(t.length)T();return t}};function ee(e){const t=x.slots[e];if(!t||!t.open)return false;const n=t.t>=0?GEAR.stepOf(t.t,t.q):-1;for(let t=x.inv[e].length-1;t>n;t--){if(x.inv[e][t]>0)return true}return false}function te(e){const t=f.slots[e];const n=x.slots[e];const r=!!n?.open;const i=!r||n.t<0;const a=i?-1:n.t;const o=i?0:n.q||1;const s=i?0:f.grades[a].stars;const c=x.item.on.find(t=>f.items.list.find(e=>e.id===t)?.slot===e)||null;const l=c?f.items.list.find(e=>e.id===c):null;return{i:e,key:t.key,name:t.name,row:t.row,open:r,empty:i,grade:a,gradeName:a>=0?f.grades[a].name:``,star:o,maxQ:s,plus:i?0:Math.min(n.en,GEAR.trainCap(x,e)),rawPlus:i?0:n.en,cell:i?0:n.cell,lv:x.lv,img:l?l.art:i?h(e):m(e,a),heroImg:l?l.art:i?h(e):p(e,a),up:r&&ee(e),locked:!!n?.locked,item:c,effectStage:i?0:GEAR.effectStage(a),opensAt:t.opensAt,lateDay:t.lateDay}}async function ne(e={}){const t=e.grade??e.t??0;const n=e.slot??e.i??0;const r={kind:e.kind||`gear`,grade:t,t,q:e.q||1,slot:n,i:n,first:!!e.first,title:e.title||``,sub:e.sub||``,itemImg:e.itemImg||p(n,t),itemName:st(e.itemName||(typeof itemName===`function`?itemName(n,t):c[n])),power:e.power||d(ST.power())};if(window.RV&&typeof RV.open===`function`){const i=ST.power(),a=e.pw||{from:i,to:i,delta:0};const o=RV.open({kind:`pull`,grade:t,item:{slot:n,name:r.itemName,img:r.itemImg,stars:r.q,maxQ:f.grades[t].stars},before:e.before?{grade:e.before.t,stars:e.before.q,img:m(n,e.before.t)}:null,power:a,more:{title:r.title,first:r.first,fakeout:false,tease:false,primaryLabel:`확인`,singleBtn:true},interactive:true,tapCloses:true,onOk:e=>e.close(true),onBack:e=>e.close(true)});if(o?.done){await o.done;return}}if(I&&typeof I.burst===`function`){await new Promise(e=>{let n=false;const i=()=>{if(!n){n=true;e()}};const a=I.burst(t,{...r,onClose:i});if(a&&a.duration)setTimeout(()=>{if(!n){a.close?.();i()}},Math.min(4500,a.duration+900))});return}if(typeof reveal===`function`)await reveal(t,!!e.first,n)}const z={starOn:`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5-4.8-4.6 6.6-.9z" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`,starOff:`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5-4.8-4.6 6.6-.9z" fill="var(--recess)" stroke="var(--dim)" stroke-width="2" stroke-linejoin="round"/></svg>`,rightArrow:`<svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10h12V4l10 10-10 10v-6H3z" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/></svg>`,box:`<svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M5 13l13-6 13 6v14l-13 6-13-6V13z" fill="var(--cream-d)" stroke="var(--ink)" stroke-width="2.8" stroke-linejoin="round"/><path d="M5 13l13 6 13-6L18 7 5 13z" fill="var(--cream)" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 19v14" stroke="var(--ink)" stroke-width="2.6"/><path d="M11 10l13 6" stroke="var(--orange)" stroke-width="3" stroke-linecap="round"/></svg>`,itemBox:`<svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="6" y="7" width="24" height="22" rx="5" fill="var(--orange-l)" stroke="var(--ink)" stroke-width="2.8"/><path d="M18 12l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>`,club:`<svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="13" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.8"/><circle cx="18" cy="18" r="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><path d="M14 18l3 3 5-6" stroke="var(--mint-d)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,lockOn:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 019 0v3" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="var(--orange)" stroke="var(--ink)" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.6" fill="var(--ink)"/></svg>`,lockOff:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 018.6-1.8" stroke="var(--slate)" stroke-width="2.6" stroke-linecap="round"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="var(--paper2)" stroke="var(--slate)" stroke-width="2.2"/></svg>`,statCrit:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.2L21 9l-5 4.3L17.6 20 12 16.4 6.4 20 8 13.3 3 9l6.4-.8z" fill="var(--orange)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`,statBoss:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l2-10 4 4 2-6 2 6 4-4 2 10H4z" fill="var(--coral)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`,statCombo:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15l7-11v6h5l-7 11v-6H4z" fill="var(--mint)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`,statSkill:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.2"/><path d="M12 7v5l3.5 2" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/></svg>`,statDef:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" fill="var(--sky)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`,statAtk:`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 4l2 2-9 9-3-3 10-8zM8 12l4 4-5 4-3-3 4-5z" fill="var(--coral)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/></svg>`};const re=e=>{if(e===`crit`||e===`critDmg`)return{ico:`statCrit`,color:`c-orange`};if(e===`combo`||e===`aspd`||e===`regen`)return{ico:`statCombo`,color:`c-mint`};if(e===`boss`||e===`pierce`||e===`atkp`)return{ico:`statBoss`,color:`c-coral`};if(e===`skill`||e===`charge`||e===`stun`)return{ico:`statSkill`,color:`c-yellow`};return{ico:`statDef`,color:`c-sky`}};const B=e=>({atkp:`공격`,hpp:`체력`,defp:`방어`,crit:`치명타`,critDmg:`치명타 피해`,aspd:`공격 속도`,combo:`연타`,regen:`회복`,dodge:`회피`,counter:`반격`,skill:`기술 피해`,charge:`기술 충전`,boss:`보스`,stun:`멍때림`,pierce:`관통`,critRes:`치명타 저항`,heavyRes:`큰 공격 저항`})[e]||f.combat.defs[e]?.name||e;const V=(e,t)=>Array.from({length:t},(t,n)=>n<e?z.starOn:z.starOff).join(``);const ie=e=>{if(e<=2){return`<svg class="pg-pedestal-svg" viewBox="0 0 214 64" fill="none" aria-hidden="true"><rect x="20" y="24" width="174" height="24" rx="8" fill="#87593b" stroke="var(--ink)" stroke-width="3"/><rect x="24" y="40" width="166" height="11" rx="4" fill="var(--cream-d)" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="107" cy="32" rx="56" ry="8" fill="var(--slate3)"/><path d="M36 30h18M160 30h18" stroke="var(--cream)" stroke-width="2.5" stroke-linecap="round"/></svg>`}if(e<=5){return`<svg class="pg-pedestal-svg" viewBox="0 0 214 64" fill="none" aria-hidden="true"><path d="M16 38L32 18h150l16 20v12H16V38z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="16" y="40" width="182" height="12" rx="4" fill="#1B49B8" stroke="var(--ink)" stroke-width="3"/><ellipse cx="107" cy="28" rx="60" ry="8" fill="#99C7FF" stroke="var(--ink)" stroke-width="2.2"/><circle cx="34" cy="46" r="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="180" cy="46" r="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/></svg>`}return`<svg class="pg-pedestal-svg" viewBox="0 0 214 64" fill="none" aria-hidden="true"><path d="M12 42L26 18h162l14 24v12H12V42z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="42" width="190" height="15" rx="5" fill="#32C4FF" stroke="var(--ink)" stroke-width="3"/><ellipse cx="107" cy="27" rx="66" ry="9" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.6"/><rect x="74" y="45" width="66" height="9" rx="3" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.2"/></svg>`};const H=(e,t,n={})=>{if(!I)return`<div class="pg-empty-slot"><span>${s[t]||``}</span></div>`;return I.slot(t,m(e,t),{size:n.size||56,tag:false,lv:null,plus:n.plus||0,stars:n.stars||0,maxQ:n.maxQ||f.grades[t]?.stars,locked:!!n.locked,isNew:!!n.isNew,tilt:e===0,shine:!!n.shine,compact:(n.size||56)<=66,label:`${s[t]} ${c[e]}${n.worn?`, 끼는 중`:``}`,attr:n.attr||``})};const U=e=>{const t=document.body.offsetHeight||844;e.classList.toggle(`pg-sm`,t<=720);e.classList.toggle(`pg-lg`,t>=880)};const ae=e=>{if(e===`atk`||e===`atkp`)return`<img src="${L}p/fist.webp" alt="">`;if(e===`hp`||e===`hpp`)return`<img src="${L}p/heart.webp" alt="">`;if(e===`def`||e===`defp`)return`<img src="${L}p/shield.webp" alt="">`;return z[re(e).ico]||z.statDef};const oe=e=>`<svg class="pg-cmp-arr ${e?`up`:`dn`}" width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><path d="M3 10h14V3l14 12-14 12v-7H3z" fill="${e?`var(--mint-l)`:`#baaa9f`}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/></svg>`;const se=e=>{const t=f.grades[e]&&f.grades[e].box||`#74e0c8`;const n=Array.from({length:10},(e,n)=>{const r=(n*36-10)*Math.PI/180,i=(n*36+10)*Math.PI/180;return`<polygon points="70,70 ${(70+Math.cos(r)*68).toFixed(1)},${(70+Math.sin(r)*68).toFixed(1)} ${(70+Math.cos(i)*68).toFixed(1)},${(70+Math.sin(i)*68).toFixed(1)}" fill="${t}" opacity="0.28"/>`}).join(``);return`<svg class="pg-cmp-burst" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="56" fill="${t}" opacity="0.16"/>${n}</svg>`};const ce=e=>{const t=st(e||``).trim();if(!t)return{stop:``,batch:``};const n=t.split(/\s*·\s*/).filter(Boolean);let r=``,i=``;for(const e of n){if(/^\d+개 중 /.test(e))i=e;else if(!r)r=e;else i=i?`${i} · ${e}`:e}return{stop:r,batch:i}};let le=0;window.openCompare=function(e,t,n){clearInterval(le);document.querySelectorAll(`.pg-cmp,.pg-cmp-dim`).forEach(e=>e.remove());const{t:r,q:i=1,i:a,l:o=x.lv,more:p=``,sure:m,first:_}=e;const v=e.g||ST.born(a,r,i,o);const y=e.old===undefined?S.gear[a]:e.old;const b=ST.cmp(a,ST.wornAs?ST.wornAs(a,v):v);const E=C();const D=w();const O=E?ST.cmp(a,v).takeLines?.offers||[]:[];const k=O[0]||null;if(b.d<=0){const e=r>=6||!!m||!!_||E&&O.length>0||!!(v.locked||v.lock);const t=E&&O.length>0?`${s[r]} ${st(c[a])}에 좋은 줄이 있어 보관함에 담아 뒀어요`:e?`${s[r]} ${st(c[a])} · 보관함에 담아 뒀어요`:``;if(n){const t=x.opt.policy[r];if(e&&t===`dis`)x.opt.policy[r]=`keep`;try{n()}finally{if(e&&t===`dis`)x.opt.policy[r]=t}}else if(e){x.inv[a][GEAR.stepOf(r,i)]++;T(a)}if(t&&typeof toast===`function`)toast(t);return null}const A=true;const j=!y;const M=!!y&&y.t===r;const N=b.rows.slice(0,3);const{stop:P,batch:F}=ce(p);const ee=!E&&/가져올|줄/.test(P)?``:P;const te=(document.body.offsetHeight||844)<=720;const ne=te?74:84;const z=te?82:94;const re=y?enhOn(a):0;let V=``;if(j)V=`첫 장비`;else if(M){if(i!==y.q)V=`같은 ${s[r]} · 별 ${y.q}→${i}`;else V=`같은 ${s[r]} · 더 셈`}const ie=N.length?`
      <div class="pg-cmp-chips n${N.length}">
        ${N.map(e=>{const t=e.id||Object.keys(f.combat.defs).find(t=>f.combat.defs[t].name===e.name)||`atkp`;const n=e.d>0;return`<div class="pg-cmp-chip ${n?`up`:`dn`}">
            <span class="pg-cmp-cico">${ae(t)}</span>
            <div class="pg-cmp-ctxt">
              <small>${u(B(t))}</small>
              <b>${u(e.val)}</b>
            </div>
          </div>`}).join(``)}
      </div>`:``;const ue=b.warn?`<div class="pg-cmp-boss"><b>${u(b.boss.name)}</b>에게 ${Math.max(1,Math.round(-b.boss.pct))}% 약해져요</div>`:``;const W=E?F?`${f.texts.wear} · ${F}`:f.texts.wear:F;const de=W?`<div class="pg-cmp-keep">${u(W)}</div>`:``;const et=E&&k&&y&&!D?`
      <div class="pg-take-box">
        <span class="pg-take-ico">${ae(k.neu.id)}</span>
        <div class="pg-take-txt">
          <b>${u(B(k.neu.id))} ${k.neu.s}단 무료 가져오기</b>
          <span>${u(B(k.old.id))} ${k.old.s}단 자리와 바로 교체</span>
        </div>
        <button type="button" class="pg-take-btn" data-pg-take="1">가져오기</button>
      </div>`:``;const G=!!(ie||ue||de||et);const K=[_?`<span class="l-tape orange">새 도감</span>`:``,m?`<span class="l-tape mint">확정</span>`:``].filter(Boolean).join(``);const q=document.createElement(`div`);q.className=`dim pg-cmp-dim`;const J=document.createElement(`div`);J.className=`pop pr pg-cmp win${j?` empty`:``}${M?` same`:``}${ee?` auto-stop`:``}`;U(J);J.setAttribute(`role`,`dialog`);J.setAttribute(`aria-modal`,`true`);J.setAttribute(`aria-label`,`장비 비교`);J.innerHTML=`
      <div class="l-paper pg-cmp-card">
        ${ee?`<div class="pg-cmp-stop"><span class="l-tape orange">자동 뽑기</span><b>${u(ee)}</b></div>`:``}

        <div class="pg-cmp-hd">
          <div class="pg-cmp-title">
            ${I?I.badge(r,{pill:true}):``}
            <h2>${u(ct(a,r))}</h2>
          </div>
          <div class="pg-cmp-tags">
            ${K||`<span class="pg-cmp-slot-tag">${u(st(c[a]))}</span>`}
          </div>
        </div>

        <div class="pg-cmp-stage is-win">
          ${V?`<div class="pg-cmp-stage-top"><span class="pg-cmp-midtag">${u(V)}</span></div>`:``}
          <div class="pg-cmp-duo">
            <div class="pg-cmp-side old">
              <span class="pg-cmp-cap">지금</span>
              <div class="pg-cmp-slotw">
                ${y?H(a,y.t,{size:ne,stars:re>0?0:y.q,plus:re}):`<div class="pg-cmp-emp" style="--cz:${ne}px"><img src="${h(a)}" alt=""><span>빈 칸</span></div>`}
              </div>
              <small>${y?`${s[y.t]} · 별 ${y.q}`:`비어 있음`}</small>
            </div>

            <div class="pg-cmp-mid">
              ${oe(true)}
            </div>

            <div class="pg-cmp-side neu">
              <span class="pg-cmp-cap mint">새 것</span>
              <div class="pg-cmp-slotw pg-cmp-neuw">
                ${se(r)}
                ${H(a,r,{size:z,stars:i,shine:true})}
              </div>
              <small>${s[r]} · 별 ${i} · ${x.lv}레벨</small>
            </div>
          </div>

          <div class="pg-cmp-pow up">
            <div class="pg-cmp-pow-main">
              <img src="${L}i-power.svg" alt="전투력">
              <span class="pg-cmp-pow-txt"><span class="pg-cmp-pow-verb">끼우면</span> <strong>+${u(d(b.d))}</strong></span>
            </div>
            <span class="pg-cmp-pow-sub">${j?`전투력 ${d(b.p1)}`:`${d(b.p0)} → ${d(b.p1)}`}</span>
          </div>
        </div>

        ${G?`
          <div class="pg-cmp-more-wrap">
            <button type="button" class="pg-cmp-more-btn" data-pg-detail="1" aria-expanded="false">
              <span>자세히</span>
              <svg class="pg-cmp-chev" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="pg-cmp-detail" hidden>
              ${ie}
              ${ue}
              ${et}
              ${de}
            </div>
          </div>`:``}

        <div class="bt ${n?``:`one`}">
          ${n?`<div class="pg-btn-sub l-btn mid white" role="button" tabindex="0">그대로 두기</div>`:``}
          <div class="pg-btn-go l-btn big mint" role="button" tabindex="0">${y?`바꾸기`:`끼우기`}</div>
        </div>
      </div>`;let tt=l();const nt=()=>{document.body.append(q,J);if(I){I.wire(J);I.observe(J)}tt=l()};if(document.querySelector(`.full`)){clearInterval(le);le=setInterval(()=>{if(document.querySelector(`.full`))return;clearInterval(le);nt()},200)}else nt();J.addEventListener(`click`,e=>{if(e.isTrusted&&l()-tt<180)e.stopPropagation()},true);const rt=J.querySelector(`[data-pg-detail]`);const it=J.querySelector(`.pg-cmp-detail`);if(rt&&it){rt.onclick=()=>{const e=it.hidden;it.hidden=!e;rt.classList.toggle(`open`,e);rt.setAttribute(`aria-expanded`,e?`true`:`false`);const t=rt.querySelector(`span`);if(t)t.textContent=e?`접기`:`자세히`;g(`tap`,`tap`)}}const at=e=>()=>{if(!J.isConnected)return;J.remove();q.remove();e?.()};const ot=J.querySelectorAll(`.bt > div`);if(n)ot[0].onclick=at(n);ot[ot.length-1].onclick=at(t);const Y=J.querySelector(`[data-pg-take]`);if(Y&&k){Y.onclick=()=>{const e=Array.isArray(v.L)?v.L:v.lines.filter(e=>!e.uniq).map(e=>({id:e.id,s:e.s??e.step??1}));const t=e.findIndex(e=>e.id===k.neu.id&&e.s===k.neu.s);const o=GEAR.takeLine(x,a,{t:r,q:i,L:e},k.replaceIdx,Math.max(0,t));if(o.ok){T(a);g(`wear`,`wear`);toast(`${B(o.neu.id)} ${o.neu.s}단계를 가져왔어요!`);if(typeof gear===`function`)gear(a);if(typeof ui===`function`)ui()}J.remove();q.remove();n?.()}}return J};let ue=null;let W=0;let de=0;let et=null;function G(e,t){if(!e?.isConnected)return;let n=e.querySelector(`.pg-toast`);if(!n){n=document.createElement(`div`);n.className=`pg-toast`;e.append(n)}n.textContent=t;n.classList.add(`on`);clearTimeout(de);de=setTimeout(()=>n.classList.remove(`on`),1900)}function K(e=false){if(!ue)return;const t=ue;ue=null;if(et){removeEventListener(`resize`,et);et=null}if(!e)g(`close`,`tap`);t.remove();W=l()+320;if(typeof gear===`function`)gear();if(typeof ui===`function`)ui();if(S.auto&&!S.busy&&!document.querySelector(`.full,.pop,.dim`)){setTimeout(()=>typeof tap===`function`&&tap(true),260)}}function q(e,t){K(true);document.querySelectorAll(`.toast`).forEach(e=>e.remove());const n=document.createElement(`div`);n.className=`full pr pg-root ${e||``}`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-modal`,`true`);n.setAttribute(`aria-label`,t||`장비`);U(n);document.body.append(n);ue=n;W=l()+320;et=()=>ue&&U(ue);addEventListener(`resize`,et);return n}function J(e){return x.inv[e].reduce((e,t)=>e+t,0)}function tt(){let e=0;for(let t=0;t<12;t++)for(let n=0;n<x.inv[t].length;n++)e+=x.inv[t][n];return e+x.locked.length}function nt(){let e=0;for(let t=0;t<54;t++){if(GEAR.previewStarUp(x,t).ok||GEAR.previewPromote(x,t).ok)e++}return e}function rt(e,t,n){const r=f.grades[t];const i=r.stars;const a=Math.max(0,i-n);if(t>=11){return{cls:`nh-h`,gradeIdx:11,kicker:`최고 등급`,title:`세계 유산 달성!`,sub:`연수 최대 +${Math.min(window.ENH?.LAST||20,GEAR.trainCap(x,e))} · 부서 전용 줄 적용`,prog:``,slotSize:58}}let o=t+1;if(t<2)o=2;else if(t<5)o=5;else o=t+1;const s=f.grades[o];const c=o<=2?`nh-d`:o===5?`nh-a`:o<=8?`nh-s`:`nh-h`;const l=f.effects.list[e];const u=GEAR.effectStage(o);const d=o===2?`첫 능력 칸 열림 · 기본 힘 2.25배`:o===5&&l?`${l.name} 깨어남 · 능력 ${s.lines}칸`:u>GEAR.effectStage(t)&&l?`${l.name} ${u}단계 · 연수 +${Math.min(window.ENH?.LAST||20,s.trainCap)}`:`${s.newThing} · 연수 +${Math.min(window.ENH?.LAST||20,s.trainCap)}`;const p=o===t+1?a>0?`별 ${a}개만 더!`:`지금 승급 가능!`:WORD2(`기계 ${s.firstMachineLevel}단계부터`);return{cls:t<5?`${c} pg-tall`:c,gradeIdx:o,kicker:o===t+1?`다음 승급`:`${s.name} 해금`,title:`${s.name} ${ct(e,o)}`,sub:d,prog:p,slotSize:t<5?66:58}}function it(e=0){M||GEAR.checkOpen(x,{rng:R});const t=GEAR.openSlots(x);let n=e;if(!x.slots[n]?.open){const e=f.slots[n];toast(window.TRUTH?TRUTH.slotUnlock(n,`full`):`${TXT23.iga(e.opensAt)} 되거나 입사 ${e.lateDay}일째에 열리는 칸이에요.`);const r=t.find(e=>x.slots[e].t>=0);if(r==null)return null;n=r}else if(x.slots[n].t<0){const e=t.find(e=>x.slots[e].t>=0);if(e==null){toast(WORD2(`먼저 캡슐을 뽑아 장비를 끼워 보세요.`));return null}n=e}const r=q(`pg-item-screen`,`장비 상세`);let i=null;const a=()=>GEAR.openSlots(x).filter(e=>x.slots[e].t>=0);function o(){if(!r.isConnected)return;const e=x.slots[n];const t=e.t,a=e.q||1,o=enhOn(n);const l=f.grades[t];const h=t>=7;r.classList.toggle(`pg-hi`,h);r.classList.toggle(`pg-mid`,t>=2&&!h);U(r);const g=ct(n,t);const _=GEAR.itemP(t,x.lv,a)*(1+GEAR.enPct(o,e.cell));const v=a<l.stars?GEAR.itemP(t,x.lv,a+1)*(1+GEAR.enPct(o,e.cell)):t<11?GEAR.itemP(t+1,x.lv,1)*(1+GEAR.enPct(o,e.cell)):_;const y=Math.max(0,Math.round(v-_));const b=GEAR.slotEffect(x,n);const C=GEAR.slotLines(x,n);const w=GEAR.lineRerollOpen(x);const T=rt(n,t,a);const E=nt();const D=tt();const O=Math.min(window.ENH?.LAST||20,GEAR.trainCap(x,n));const k=o<O;const A=k?`연수 +${o+1}`:`연수 +${o}`;const j=a>=l.stars&&t<11?`${f.grades[t+1].name} 승급`:`합치기`;const M=E>0?`<em class="l-dot">${E}</em>`:``;const N=window.TX?.gear?.[n]?.[t]?.desc||`${c[n]} 칸 장비. 바꿔도 연수와 줄은 그대로 남아요.`;const P=`
        <div class="pg-stage-top">
          <div class="pg-stage-top-l">
            ${I?I.badge(t,{size:`sm`}):``}
            <span class="pg-slot-pill">${u(c[n])}</span>
          </div>
          <div class="pg-stage-top-r">
            <button class="pg-lock-btn ${e.locked?`on`:``}" type="button" data-pg-lock="1" aria-label="${e.locked?`잠금 풀기`:`장비 잠그기`}">${e.locked?z.lockOn:z.lockOff}</button>
            <button class="pg-x" type="button" data-x="1" aria-label="닫기"></button>
          </div>
        </div>

        <div class="pg-stage-mid">
          <button class="pg-nav-arrow pg-prev" type="button" data-pg-step="-1" aria-label="이전 장비"><img src="${L}i-next.svg" alt=""></button>
          <div class="pg-pedestal-wrap">
            ${o>0?`<span class="pg-hero-enh">+${o}${e.cell>0?`·${e.cell}/5`:``}</span>`:``}
            <img class="pg-hero-img" src="${u(p(n,t))}" alt="${u(g)}">
            ${ie(t)}
          </div>
          <button class="pg-nav-arrow" type="button" data-pg-step="1" aria-label="다음 장비"><img src="${L}i-next.svg" alt=""></button>
        </div>

        <div class="l-paper pg-stage-plate">
          <div class="pg-plate-l">
            <h1 class="pg-plate-name">${u(g)}</h1>
            <div class="pg-plate-meta">
              <span class="pg-plate-lv">${x.lv}레벨</span>
              <span class="pg-star-row" aria-label="별 ${a}개">${V(a,l.stars)}</span>
            </div>
          </div>
          <div class="pg-plate-pow">
            <span class="pg-pow-val"><img src="${L}i-power.svg" alt="힘">${d(_)}</span>
            ${y>0?`<span class="pg-pow-delta">다음 +${d(y)}</span>`:`<span class="pg-pow-delta">최고</span>`}
          </div>
        </div>`;const F=b&&b.active?`
        <div class="pg-uniq-seal">
          <div class="pg-uniq-l">
            ${I?I.badge(t,{pill:true}):``}
            <div class="pg-uniq-txt">
              <b>${u(b.name)}</b>
              <span>${u(b.text)}</span>
            </div>
          </div>
          <span class="l-tape mint">${b.stage}단계</span>
        </div>`:``;const ee=(e,t)=>{const n=Number(e||0);const r=n<1?+n.toFixed(2):+n.toFixed(1);return`+${r}${t||`%`}`};const te=x.r<f.lines.openRank?`줄 손보기: 팀장부터 열림`:`줄 손보기: ${Math.max(1,(x.lineOpenDay||x.days+2)-x.days)}일 뒤 열림`;const ne=C.length?`
        <div class="pg-pin-rack">
          ${C.map((e,t)=>{const n=re(e.id);const r=C.length<=2?`pg-big-pin`:C.length>=4&&t>=2?`pg-compact-pin`:``;const i=ee(e.v,e.unit||f.combat.defs[e.id]?.u||`%`);const a=Math.max(1,Math.min(5,e.s||1));const o=`<span class="pg-step-dots" aria-hidden="true">${[1,2,3,4,5].map(e=>`<i class="${e<=a?`on`:``}"></i>`).join(``)}</span>`;const s=e.uniq?`<span class="pg-ab-star">고유</span>`:e.rec?`<span class="pg-ab-star">잘 맞음</span>`:``;return`<button type="button" class="pg-ab-pin ${n.color} ${r}" data-pg-line="${e.idx}" aria-label="${u(e.name)} ${u(i)} 손보기">
              <span class="pg-ab-ico">${z[n.ico]}</span>
              <div class="pg-ab-txt">
                <div class="pg-ab-lbl"><span>${u(B(e.id))}</span>${s}</div>
                <div class="pg-ab-val">${u(i)}</div>
                ${o}
              </div>
            </button>`}).join(``)}
        </div>
        <div class="pg-reroll-hint">
          <span>${w?`능력 뱃지를 눌러 손보기`:te}</span>
          <b>${w?`공짜 ${x.freeRR}번 · 고르기까지 ${Math.max(1,f.lines.pick-e.pit)}번`:`남은 ${f.lines.pick-e.pit}번`}</b>
        </div>`:`
        <div class="pg-e-row">
          <span class="pg-lock-stamp"><img src="${L}i-lock.svg" alt=""><span>D부터</span></span>
          <div class="l-note pg-flavor-slip">${u(N)}</div>
        </div>
        <div class="pg-e-socket">
          <div class="pg-e-socket-l">
            <span class="pg-e-socket-ico"><img src="${L}i-lock.svg" alt=""></span>
            <div class="pg-e-socket-txt">
              <b>첫 번째 능력 칸</b>
              <span>D 등급 ${u(c[n])}에서 바로 열림</span>
            </div>
          </div>
          ${I?I.badge(2,{pill:true}):``}
        </div>`;const ae=`
        <div class="pg-next-hero ${T.cls}">
          <div class="pg-next-art">${H(n,T.gradeIdx,{size:T.slotSize,shine:true})}</div>
          <div class="pg-next-copy">
            <div class="pg-next-kicker">
              ${I?I.badge(T.gradeIdx,{pill:true}):``}
              <span class="l-tape orange">${u(T.kicker)}</span>
              ${T.prog?`<span class="pg-next-prog">${u(T.prog)}</span>`:``}
            </div>
            <div class="pg-next-title">${u(T.title)}</div>
            <div class="pg-next-sub">${u(T.sub)}</div>
          </div>
        </div>`;const oe=GEAR.itemSeats(x);const se=GEAR.badgeProgress(x);const ce=i?s(n,i):``;r.innerHTML=`
        <section class="pg-stage-host">
          ${I?I.backdrop(t,P):P}
        </section>

        <main class="pg-item-lower">
          ${F}
          ${ne}
          ${ae}
        </main>

        <div class="pg-pic-dock" aria-label="보조 메뉴">
          <button class="pg-pic-btn" type="button" data-pg-util="bag">
            ${z.box}
            <span>보관함</span>
            ${D>0?`<em class="l-dot">${D>99?`99+`:D}</em>`:``}
          </button>
          <button class="pg-pic-btn" type="button" data-pg-util="odds">
            <img src="${L}i-odds.svg" alt="">
            <span>확률</span>
          </button>
          <button class="pg-pic-btn" type="button" data-pg-util="items">
            ${z.itemBox}
            <span>물건</span>
            ${oe>0&&x.item.own.length?`<em class="l-dot">${x.item.on.length}/${oe}</em>`:``}
          </button>
          <button class="pg-pic-btn" type="button" data-pg-util="clubs">
            ${z.club}
            <span>${CLUBX(`동호회`,`배지`)}</span>
            ${se.total>0?`<em class="l-dot">${se.total}</em>`:``}
          </button>
        </div>

        <footer class="pg-dock">
          <button class="l-btn mid ${k?`mint`:`white`}" type="button" data-pg-go="train">${u(A)}</button>
          <button class="l-btn big" type="button" data-pg-go="merge">${M}${u(j)}</button>
        </footer>
        ${ce}`;if(I){I.wire(r);I.observe(r)}m()}function s(e,t){const n=x.slots[e];if(t.kind===`reroll`){const r=t.lineIdx;const i=n.pending;const a=GEAR.previewRerollLine(x,e,r);const o=n.L[r];const s=f.combat.defs[o.id]||{name:o.id,u:`%`};const c=`+`+ +GEAR.lineValue(n.t,o.s,o.id).toFixed(2)+(s.u||`%`);if(i){const e=f.combat.defs[i.old.id]||{name:i.old.id,u:`%`};const t=f.combat.defs[i.neu.id]||{name:i.neu.id,u:`%`};const r=`+`+ +GEAR.lineValue(n.t,i.old.s,i.old.id).toFixed(2)+(e.u||`%`);const a=`+`+ +GEAR.lineValue(n.t,i.neu.s,i.neu.id).toFixed(2)+(t.u||`%`);const o=Math.round(i.diff||0);return`<div class="pg-modal-cover" role="dialog" aria-label="줄 고르기">
            <div class="l-win l-paper pg-modal-sheet">
              <h2 class="l-tape mint">옛 줄 · 새 줄 고르기</h2>
              <div class="pg-rr-vs">
                <div class="pg-rr-box"><small>지금 줄 (${i.old.s}단)</small><b>${u(e.name)}</b><em>${u(r)}</em></div>
                ${z.rightArrow}
                <div class="pg-rr-box neu"><small>새 줄 (${i.neu.s}단)</small><b>${u(t.name)}</b><em>${u(a)}</em></div>
              </div>
              <div class="pg-rr-diff ${o>0?`up`:o<0?`dn`:``}">전투력 <b>${o>0?`+`+d(o):o<0?`-`+d(-o):`같음`}</b></div>
              <div class="pg-rr-bns">
                <button type="button" class="pg-mbtn white" data-pg-choose="0">지금 줄 유지</button>
                <button type="button" class="pg-mbtn mint" data-pg-choose="1">새 줄로 바꾸기</button>
              </div>
            </div>
          </div>`}if(a.isTenthPick&&a.pickChoices){return`<div class="pg-modal-cover" role="dialog" aria-label="열 번째 직접 고르기">
            <div class="l-win l-paper pg-modal-sheet">
              <h2 class="l-tape orange">열 번째! 직접 고르기</h2>
              <button class="l-x" type="button" data-pg-mclose="1" aria-label="닫기"></button>
              <div class="pg-modal-body">
                <div class="pg-rr-meta"><span>지금: ${u(s.name)} ${c} (${o.s}단)</span><b>같은 줄이면 +1단!</b></div>
                <div class="pg-pick-grid">
                  ${a.pickChoices.map(e=>`<button type="button" class="pg-pick-opt ${e.rec?`rec`:``}" data-pg-pick="${u(e.id)}">
                    <b>${u(e.name)}${e.rec?` · 잘 맞음`:``}</b>
                    <span>${e.sameAsOld?`${e.nextStepIfSame}단계로 올리기`:`3단계 이상 확정`}</span>
                  </button>`).join(``)}
                </div>
              </div>
            </div>
          </div>`}const l=a.useFree?`공짜 몫 사용 (남음 ${a.freeLeft}번)`:typeof matText===`function`?matText(a.loseMats):`재료 사용`;return`<div class="pg-modal-cover" role="dialog" aria-label="줄 손보기">
          <div class="l-win l-paper pg-modal-sheet">
            <h2 class="l-tape mint">줄 손보기</h2>
            <button class="l-x" type="button" data-pg-mclose="1" aria-label="닫기"></button>
            <div class="pg-pill-row"><span>지금 능력</span><b>${u(s.name)} ${u(c)} (${o.s}단)</b></div>
            <div class="pg-pill-row sky"><span>직접 고르기까지</span><b>${a.leftToPick}번 남음</b></div>
            <div class="pg-pill-row mint"><span>드는 것</span><b>${u(l)}</b></div>
            ${!a.ok?`<div class="pg-rr-diff dn"><b>${u(a.why)}</b></div>`:``}
            <div class="pg-rr-bns">
              <button type="button" class="pg-mbtn white" data-pg-cont="1" ${!a.ok||x.freeRR<1?`disabled`:``}>이어서 손보기</button>
              <button type="button" class="pg-mbtn pg-go" data-pg-roll="1" ${!a.ok?`disabled`:``}>손보기</button>
            </div>
          </div>
        </div>`}if(t.kind===`items`){const t=GEAR.itemSeats(x);const n=f.items.list.find(t=>t.slot===e);const r=n&&x.item.own.includes(n.id);const i=n&&x.item.on.includes(n.id);return`<div class="pg-modal-cover" role="dialog" aria-label="이름 있는 물건">
          <div class="l-win l-paper pg-modal-sheet">
            <h2 class="l-tape orange">이름 있는 물건</h2>
            <button class="l-x" type="button" data-pg-mclose="1" aria-label="닫기"></button>
            <div class="pg-pill-row"><span>열린 자리</span><b>${t?`${x.item.on.length} / ${t}개 끼는 중`:`본부장부터 열림`}</b></div>
            ${n?`
              <div class="pg-pill-row sky"><span>이 칸의 물건</span><b>${u(n.name)}</b></div>
              <div class="pg-pill-row mint"><span>효과</span><b>${u(n.text.replace(`{v}`,n.v?n.v[GEAR.itemStage(enhOn(e))]:n.n?.[GEAR.itemStage(enhOn(e))]))}</b></div>
              <div class="pg-rr-meta"><span>${u(n.joke)}</span><b>조각 ${x.item.piece}/16</b></div>
              <div class="pg-rr-bns">
                ${r?`<button type="button" class="pg-mbtn ${i?`white`:`mint`}" data-pg-item-toggle="${u(n.id)}">${i?`빼기`:`끼우기`}</button>`:t>0?`<button type="button" class="pg-mbtn mint" data-pg-item-wish="${u(n.id)}">${x.item.wish===n.id?`찜한 물건`:`찜하기`}</button>`:``}
              </div>
            `:``}
          </div>
        </div>`}if(t.kind===`clubs`){const t=GEAR.badgeProgress(x);const n=f.slots[e].row;const r=f.clubs.list.map((e,t)=>({...e,idx:t})).filter(e=>e.row===n);return WORD2(`<div class="pg-modal-cover" role="dialog" aria-label="${CLUBX(`동호회 배지`,`사내 배지`)}">
          <div class="l-win l-paper pg-modal-sheet">
            <h2 class="l-tape mint">${CLUBX(`동호회 배지`,`사내 배지`)}</h2>
            <button class="l-x" type="button" data-pg-mclose="1" aria-label="닫기"></button>
            <div class="pg-pill-row"><span>모은 배지</span><b>${t.total} / 96개 (다음까지 ${t.left}캡슐)</b></div>
            ${r.map(e=>{const t=x.clubs[e.idx].filter(e=>e>0).length;const r=x.clubOn[n]===e.idx;return`<div class="pg-pill-row ${r?`mint`:`sky`}">
                <span>${u(e.name)} (${t}/4)</span>
                <b>${r?`켜짐`:t>=2?`<button type="button" class="l-btn sm mint" data-pg-club="${e.idx}">켜기</button>`:`2칸부터`}</b>
              </div>`}).join(``)}
          </div>
        </div>`)}return``}function m(){const e=e=>t=>{t.stopPropagation();if(!r.isConnected||l()<W)return;e(t)};const t=r.querySelector(`[data-x="1"]`);if(t)t.onclick=e(()=>{if(i){if(i.kind===`reroll`&&x.slots[n].pending)return G(r,`옛 줄과 새 줄 가운데 골라 주세요`);i=null;o();return}K()});r.querySelectorAll(`[data-pg-step]`).forEach(t=>{t.onclick=e(()=>{const e=a();if(e.length<=1)return;const r=e.indexOf(n);n=e[(r+Number(t.dataset.pgStep)+e.length)%e.length];g(`sel`,`tap`);o()})});const s=r.querySelector(`[data-pg-lock]`);if(s)s.onclick=e(()=>{x.slots[n].locked=!x.slots[n].locked;T(n);g(`tap`,`tap`);G(r,x.slots[n].locked?`이 칸을 잠갔어요 (저절로 바뀌지 않음)`:`잠금을 풀었어요`);o()});r.querySelectorAll(`[data-pg-line]`).forEach(t=>{t.onclick=e(()=>{const e=Number(t.dataset.pgLine);if(e<0){g(`no`,`tap`);return G(r,`고유 능력 줄은 바뀌지 않아요`)}if(!GEAR.lineRerollOpen(x)){g(`no`,`tap`);return G(r,`줄 손보기는 팀장이 되면 열려요`)}g(`open`,`tap`);i={kind:`reroll`,lineIdx:e};o()})});r.querySelectorAll(`[data-pg-util]`).forEach(t=>{t.onclick=e(()=>{const e=t.dataset.pgUtil;g(`open`,`tap`);if(e===`bag`){K(true);if(typeof GEARVIEW.openBag===`function`)GEARVIEW.openBag()}else if(e===`odds`){if(window.ODDS?.open)ODDS.open()}else if(e===`items`){i={kind:`items`};o()}else if(e===`clubs`){i={kind:`clubs`};o()}})});r.querySelectorAll(`[data-pg-go]`).forEach(t=>{t.onclick=e(()=>{const e=t.dataset.pgGo;g(`open`,`tap`);const r=n;K(true);if(e===`train`)GEARVIEW.openTrain(r);else if(e===`merge`)GEARVIEW.openMerge({slot:r})})});r.querySelector(`[data-pg-mclose]`)?.addEventListener(`click`,e(()=>{i=null;o()}));r.querySelector(`[data-pg-roll]`)?.addEventListener(`click`,e(()=>{const e=GEAR.rerollLine(x,n,i.lineIdx,{rng:R});if(!e.ok){g(`no`,`tap`);return G(r,e.why||`손볼 수 없어요`)}T(n);g(`capopen`,`tap`);o()}));r.querySelector(`[data-pg-cont]`)?.addEventListener(`click`,e(()=>{const e=GEAR.continueReroll(x,n,i.lineIdx,{rng:R});T(n);g(`wear`,`wear`);G(r,`${e.rolls}번 손봄 (${e.acceptedCount}번 상승)`);o()}));r.querySelectorAll(`[data-pg-pick]`).forEach(t=>{t.onclick=e(()=>{const e=GEAR.rerollLine(x,n,i.lineIdx,{pickKind:t.dataset.pgPick,rng:R});if(!e.ok){g(`no`,`tap`);return G(r,e.why||`고를 수 없어요`)}T(n);g(`rare`,`wear`);o()})});r.querySelectorAll(`[data-pg-choose]`).forEach(t=>{t.onclick=e(()=>{const e=t.dataset.pgChoose===`1`;GEAR.chooseLine(x,n,e);T(n);g(e?`wear`:`tap`,`tap`);if(typeof gear===`function`)gear(n);if(typeof ui===`function`)ui();o()})});r.querySelector(`[data-pg-item-toggle]`)?.addEventListener(`click`,e(e=>{const t=e.currentTarget.dataset.pgItemToggle;const r=x.item.on.slice();const i=r.indexOf(t);if(i>=0)r.splice(i,1);else{const e=GEAR.itemSeats(x);if(r.length>=e)r.shift();r.push(t)}GEAR.equipItems(x,r);T(n);g(`wear`,`wear`);o()}));r.querySelector(`[data-pg-item-wish]`)?.addEventListener(`click`,e(e=>{GEAR.setWish(x,e.currentTarget.dataset.pgItemWish);g(`sel`,`tap`);G(r,`찜했어요!`);o()}));r.querySelectorAll(`[data-pg-club]`).forEach(t=>{t.onclick=e(()=>{const e=Number(t.dataset.pgClub);const r=f.slots[n].row;GEAR.equipClub(x,r,f.clubs.list[e].id);T();g(`wear`,`wear`);o()})})}o();return r}const at=[`공격`,`버팀`,`재주`];const ot=e=>{const t=f.slots[e].row;return typeof t===`number`?t:Math.max(0,[`attack`,`guard`,`skill`].indexOf(t))};const st=e=>String(e||``).replace(/결재/g,`서명`).replace(/승인/g,`통과`).replace(/반려/g,`되돌림`);const ct=(e,t)=>st(typeof itemName===`function`?itemName(e,t):c[e]);const Y=e=>`${i}ui/items-2/${e+1}.webp`;const lt=`${L}p/coin.webp`;const ut=(e,t,n)=>{const r=String(e).charCodeAt(String(e).length-1);return e+(r>=44032&&(r-44032)%28?t:n)};const dt=e=>{const t=String(e).charCodeAt(String(e).length-1),n=t>=44032?(t-44032)%28:0;return e+(n&&n!==8?`으로`:`로`)};const en=e=>(typeof hm===`function`?hm(e):``).replace(/ 0(시간|분|초)$/,``);const tn=e=>(e>0?`+`:e<0?`-`:``)+d(Math.abs(e));const nn=(e,t,n=``)=>{const r=[];if(e)r.push([lt,`골드`,e,x.gold]);(t||[]).forEach((e,t)=>e&&r.push([Y(t),D8.mats[t],e,x.mat[t]]));return r.map(([e,t,r,i])=>`<span class="pg-mc ${i<r?`lack`:``} ${n}"><img src="${e}" alt="${u(t)}"><b class="pcost-mc"><i>${d(i)}</i>/${d(r)}</b></span>`).join(``)};const rn=(e,t=``)=>(e||[]).map((e,n)=>e?`<span class="pg-mc ${t}"><img src="${Y(n)}" alt="${u(D8.mats[n])}"><b>+${d(e)}</b></span>`:``).join(``);const an=()=>`<div class="pg-own" aria-label="가진 재료">${x.mat.map((e,t)=>`<span data-mat="${t}"><img src="${Y(t)}" alt=""><b>${d(e)}</b><small>${u(D8.mats[t])}</small></span>`).join(``)}</div>`;const on=()=>{N();if(typeof gear===`function`)gear();if(typeof ui===`function`)ui()};const sn=(e,t=``)=>`<header class="pg-top"><div class="pg-top-l"><h1 class="l-t3">${e}</h1></div><div class="pg-top-r">${t}<button class="pg-x" type="button" data-x="1" aria-label="닫기"></button></div></header>`;const X=(e,t,n)=>e.querySelectorAll(t).forEach(t=>{t.onclick=r=>{r.stopPropagation();if(!e.isConnected||l()<W)return;n(t.dataset,t)}});const Z=(e,t,n={})=>{const r=[n.n>1||n.showN?`<span class="pg-t-n">${n.n>999?`999+`:`x${n.n}`}</span>`:``,n.worn?`<span class="pg-t-worn">끼는 중</span>`:``,n.up?`<img class="pg-slot-up" src="${L}i-up.svg" alt="더 세요">`:``,n.chk?`<img class="pg-slot-chk" src="${L}i-check.svg" alt="고름">`:``].join(``);const i=[n.sel?`pg-picked`:``,n.dim?`pg-dim`:``].filter(Boolean).join(` `);let a=H(e,t,{worn:!!n.worn,size:n.size||74,stars:n.stars||0,plus:n.plus||0,shine:!!n.shine,attr:n.attr||``});if(i)a=a.replace(`class="`,`class="${i} `);return r?a.replace(/<\/(button|div)>\s*$/,`${r}</$1>`):a};const cn=(e,t=3)=>`<i class="pg-blank"></i>`.repeat(Math.max(0,Math.max(t,Math.ceil(e/4))*4-e));const Q=(e,t,n=``)=>`<div class="pg-empty-slot" style="--ez:${t}px"><img src="${h(e)}" alt="">${n?`<span>${n}</span>`:``}</div>`;function $(e,t){e._ask?.close();const n=document.createElement(`div`);n.className=`pg-modal-cover pg-ask`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-label`,t.title);n.innerHTML=`<div class="l-win l-paper pg-modal-sheet"><h2 class="l-tape ${t.tape||`orange`}">${t.title}</h2>
      <div class="pg-ask-body">${t.body||``}</div>
      <div class="pg-rr-bns">${t.no===``?``:`<button type="button" class="pg-mbtn white" data-pg-no="1">${t.no||`그만두기`}</button>`}<button type="button" class="pg-mbtn ${t.cls||`pg-go`}" data-pg-yes="1">${t.yes||`하기`}</button></div></div>`;e.append(n);W=Math.max(W,l()+260);const r=()=>{if(e._ask===i)e._ask=null;n.remove()};const i=e._ask={el:n,close:r};X(e,`[data-pg-no]`,()=>{g(`close`,`tap`);r();t.onNo?.()});X(e,`[data-pg-yes]`,()=>{W=l()+260;r();t.onYes?.()});if(I){I.wire(n);I.observe(n)}return i}const ln=e=>X(e,`[data-x="1"]`,()=>{if(e._ask){g(`close`,`tap`);return e._ask.close()}K()});const un=(e,t=1.18)=>e?.animate?.([{transform:`scale(1)`},{transform:`scale(${t})`,offset:.35},{transform:`scale(.96)`,offset:.7},{transform:`none`}],{duration:300,easing:`ease-out`});const dn=()=>{const e=GEAR.openSlots(x).filter(e=>x.slots[e].t>=0);if(!e.length)return-1;const t=e.filter(e=>ENH.state(e)===`ok`);return(t.length?t:e).reduce((e,t)=>e<0||ENH.plan(t)<ENH.plan(e)?t:e,-1)};const er=`<svg class="pt-board-bg" viewBox="0 0 330 150" preserveAspectRatio="none" aria-hidden="true"><path d="M7 6 324 4 327 144 4 147z" fill="#c98a4b" stroke="#342520" stroke-width="3" stroke-linejoin="round"/><path d="M15 14 316 12 318 135 13 137z" fill="#2f5a50" stroke="#342520" stroke-width="2.6" stroke-linejoin="round"/><path d="M15 14 316 12 316 24 15 27z" fill="#3b6d61"/><path d="M28 118h38M34 126h22" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/><path d="M262 40c10-9 20-9 30 0M266 49c7-6 15-6 22 0" stroke="#ffd94d" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/><rect x="222" y="131" width="24" height="7" rx="2" fill="#fff" stroke="#342520" stroke-width="2"/><rect x="250" y="131" width="18" height="7" rx="2" fill="#ffd94d" stroke="#342520" stroke-width="2"/><rect x="272" y="127" width="32" height="11" rx="2" fill="#ff9d2b" stroke="#342520" stroke-width="2"/></svg>`;const tr=`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M11 5h17l2 16H12z" fill="#eedbb5" stroke="#796557" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 22h25v6H8z" fill="#fbf7ef" stroke="#796557" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 28v8M29 28v8" stroke="#796557" stroke-width="3" stroke-linecap="round"/></svg>`;function nr(e){if(window.OPEN?.is?.(`gear_training`)===false){OPEN.openLockSheet(`gear_training`);return null}M||GEAR.checkOpen(x,{rng:R});if(dn()<0){toast(WORD2(`먼저 캡슐을 뽑아 장비를 끼워 보세요.`));return null}let t=e==null||!(x.slots[e]?.open&&x.slots[e].t>=0)?dn():e;const n=q(`pg-train`,`연수 보내기`);let r=null,a=0,o=``;const l=()=>GEAR.openSlots(x).filter(e=>x.slots[e].t>=0);const h=e=>{const n=S.enh[t];S.enh[t]=e;const r=power();S.enh[t]=n;return r};const _=D8.enhQueue||5;const v=()=>TM.find(`enh`)[0]||null;const y=()=>`${S.enhance.q.length}|${S.enh[t]}|${ENH.plan(t)}`;const b=()=>{const e=S.enhance.q.find(e=>e.i===t);if(e?.joke)return st(e.joke);const n=(window.CONTENT?.wait?.enhance||[]).filter(e=>!/결재|승인|반려/.test(e)&&e.length<=20);return n.length?n[(t*5+ENH.plan(t))%n.length]:`맨 앞자리만 비어 있어요`};function C(){if(!n.isConnected)return;n._ask?.close();U(n);o=y();const e=x.slots[t],a=e.t,l=ENH.state(t),g=ENH.plan(t),C=S.enh[t],w=g+1;const T=ENH.capOf(t),E=S.enhance.q.length>=_,D=v();const k=l===`ok`;const A=k?ENH.costOf(w):null,j=k?ENH.odds(t,w):0,M=k?ENH.ROW(w):null;const N=h(g),P=k?h(w):N;const F=k&&j<1&&M.sure?ENH.costOf(w,1):null;const ee=k?Math.max(1,M.maxTry-S.enhTry[t]):0;const te=k?ENH.lackOf(A):null;const ne=k&&ENH.enough(A),re=k&&!ne&&!te.gold?ENH.convOf(A.mats):null;const B=ENH.MS[ENH.KIND[t]].find(e=>e.n>g);const V=k?ENH.minOf(w):0;const ie=Math.max(T,1);const H=r?`<div class="pt-stamp ${r.cls}"><b>${r.t}</b><span>${r.s}</span></div>`:k?`<div class="pt-step"><s>+${g}</s><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10h12V4l10 10-10 10v-6H3z" fill="#fff"/></svg><b>+${w}</b></div>`:`<div class="pt-step"><b>+${g}</b></div>`;const ae=r?``:l===`cap`?`${s[a]} 등급은 +${T}까지예요`:l===`max`?`더 배울 것이 없어요`:g>C?`${g-C}단계 듣는 중`:b();const oe=l===`max`?[``,`연수를 모두 마쳤어요`,`off`,`none`]:l===`cap`?[``,e.q>=f.grades[a].stars?`승급하러 가기`:`합치러 가기`,``,`merge`]:E?[``,`자리 비우기`,`mint`,`cut`]:ne?[``,S.enhTry[t]?`다시 보내기`:`연수 보내기`,``,`send`]:re?[``,`바꿔서 보내기`,`mint`,`conv`]:[``,te.gold?`골드가 모자라요`:`재료가 모자라요`,`off`,`lack`];n.innerHTML=`
        ${sn(`연수 보내기`,`<button class="pg-help-ic" type="button" data-pt-help="1" aria-label="도움말">?</button>`)}
        <section class="pt-room">
          <img class="pt-bg" src="${i}ui/scene-flat/book.webp" alt="">
          <div class="pt-board">${er}${H}<p class="pt-say">${u(ae)}</p></div>
          <button class="pg-nav-arrow pg-prev" type="button" data-pt-step="-1" aria-label="이전 장비"><img src="${L}i-next.svg" alt=""></button>
          <div class="pt-hero ${r?.cls||``}"><img src="${u(p(t,a))}" alt="${u(ct(t,a))}">${I?I.badge(a,{size:`sm`}):``}</div>
          <button class="pg-nav-arrow" type="button" data-pt-step="1" aria-label="다음 장비"><img src="${L}i-next.svg" alt=""></button>
          <div class="pt-name"><b>${u(c[t])}</b></div>
        </section>
        <div class="pt-track" role="img" aria-label="연수 ${C}단계, 끝은 ${T}단계">${Array.from({length:ie},(e,t)=>`<i class="${t<C?`on`:t<g?`wait`:k&&t===g?`next`:``} ${(t+1)%5?``:`mile`}"></i>`).join(``)}</div>
        <main class="pt-low">
          <div class="l-dark pt-pow">
            <img src="${L}i-power.svg" alt="">
            <div class="pt-pow-n"><small>전투력</small><b>${d(N)}</b></div>
            ${k?`${z.rightArrow}<div class="pt-pow-n up"><small>수료하면</small><b>${tn(P-N)}</b></div>`:``}
          </div>
          ${B?`<div class="pt-goal"><span class="pt-goal-n">+${B.n}</span><b>${u(B.name)} +${B.v}${B.u}</b><span>${B.n>T?`등급을 올리면 열려요`:`${B.n-g}단계 남음`}</span></div>`:``}
          ${r?.back?`<div class="pt-back"><b>돌려받은 것</b><div>${rn(r.back.mats)}${r.back.gold?`<span class="pg-mc"><img src="${lt}" alt="골드"><b>+${d(r.back.gold)}</b></span>`:``}</div></div>`:``}
          ${k&&!r?.back?`<div class="pt-form">
            <div class="pt-medal ${j>=1?`sure`:``}"><small>수료 확률</small><b>${Math.round(j*100)}%</b><em>${j>=1?`꼭 수료`:`${ee}번 안에 꼭`}</em></div>
            <div class="pt-cost"><div class="pt-cost-h"><b>드는 것</b><span>${V<=0?`바로 끝나요`:en(V*6e4)}</span></div><div class="pt-cost-r">${nn(A.gold,A.mats)}</div></div>
          </div>`:``}
          <div class="pt-seats"><b>연수원 자리</b>${Array.from({length:_},(e,t)=>{const n=S.enhance.q[t];if(!n)return`<span class="pt-seat">${tr}</span>`;const r=x.slots[n.i];return`<button type="button" class="pt-seat on" data-pt-cut="${t}" aria-label="${u(c[n.i])} 연수 중"><img src="${m(n.i,Math.max(0,r.t))}" alt=""><em ${t===0&&D?`data-pt-left="1"`:``}>${t===0&&D?en(TM.left(D)):`+${n.n}`}</em></button>`}).join(``)}</div>
        </main>
        <footer class="pg-dock">
          ${F&&!E?`<button class="l-btn mid white pt-sure" type="button" data-pt-sure="1"><span>꼭 수료</span><small>${+M.sure.toFixed(1)}배</small></button>`:``}
          <button class="l-btn big ${oe[2]}" type="button" data-pt-go="${oe[3]}">${oe[1]}</button>
        </footer>`;O();if(r)un(n.querySelector(`.pt-stamp`),1.25)}function w(e){r=e;clearTimeout(a);a=setTimeout(()=>{if(!n.isConnected||!r)return;r=null;if(!n._ask)C()},2400)}function T(e){const n=ENH.plan(t)+1,r=ENH.costOf(n,e);if(ENH.state(t)!==`ok`||S.enhance.q.length>=_||!ENH.enough(r))return;const i=ENH.submit(t,!!e);on();if(i.ok){g(`rare`,`rare`);w({cls:`ok`,t:i.now?`수료!`:`합격!`,s:i.now?`전투력 +${d(Math.max(0,i.neu[1]-i.old[1]))}`:`${en(i.min*6e4)} 뒤 +${i.n}`})}else{g(`no`,`boo`);w({cls:`no`,t:`재수강`,s:i.next>=1?`다음에는 꼭 수료`:`다음 확률 ${Math.round(i.next*100)}%`,back:i.back})}C()}function E(e){const r=ENH.costOf(ENH.plan(t)+1,e),i=ENH.convOf(r.mats);if(!i)return;$(n,{title:`재료를 바꿔서 보낼까요?`,tape:`mint`,yes:`바꿔서 보내기`,cls:`mint`,body:i.steps.map(([e,t,n,r])=>`<div class="pg-cv"><span><img src="${Y(e)}" alt=""><b>${d(t)}</b><small>${D8.mats[e]}</small></span>${z.rightArrow}<span><img src="${Y(n)}" alt=""><b>${d(r)}</b><small>${D8.mats[n]}</small></span></div>`).join(``)+(i.steps.some(([e,,t])=>t>e)?`<p class="pg-ask-t">귀한 재료로 올려 바꾸면 절반을 잃어요.</p>`:``),onYes:()=>{ENH.convDo(i);T(e)}})}function D(e){const t=ENH.lackOf(e);g(`no`,`tap`);G(n,`더 필요해요. ${[t.gold?`골드 ${d(t.gold)}`:``,...t.mats.map((e,t)=>e?`${D8.mats[t]} ${d(e)}`:``)].filter(Boolean).join(`, `)}`)}function O(){ln(n);X(n,`[data-pt-step]`,e=>{const n=l();if(n.length<2)return;t=n[(n.indexOf(t)+Number(e.ptStep)+n.length)%n.length];r=null;g(`sel`,`tap`);C()});X(n,`[data-pt-go]`,e=>{const n=ENH.state(t)===`ok`?ENH.costOf(ENH.plan(t)+1):null;if(e.ptGo===`send`){r=null;return T(false)}if(e.ptGo===`conv`){g(`open`,`tap`);return E(false)}if(e.ptGo===`lack`)return D(n);if(e.ptGo===`cut`){g(`open`,`tap`);return openCut(v())}if(e.ptGo===`merge`){g(`open`,`tap`);const e=t;K(true);return sr({slot:e})}g(`no`,`tap`)});X(n,`[data-pt-sure]`,()=>{const e=ENH.plan(t)+1,r=ENH.costOf(e,1);if(!ENH.enough(r))return!ENH.lackOf(r).gold&&ENH.convOf(r.mats)?E(true):D(r);g(`open`,`tap`);$(n,{title:`꼭 수료반`,yes:`보내기`,body:`<div class="pg-ask-pic"><img src="${u(p(t,x.slots[t].t))}" alt=""><b>+${e} 확실히 수료</b></div><div class="pg-ask-cost">${nn(r.gold,r.mats)}</div>`,onYes:()=>T(true)})});X(n,`[data-pt-cut]`,()=>{const e=v();if(e){g(`open`,`tap`);openCut(e)}});X(n,`[data-pt-help]`,()=>{g(`open`,`tap`);$(n,{title:`연수 안내`,tape:`mint`,no:``,yes:`알겠어요`,cls:`mint`,body:`<ul class="pg-ask-ul"><li>연수는 <b>칸</b>에 붙어요. 장비를 바꿔도 그대로 남아요.</li><li>재수강해도 단계는 내려가지 않고, 쓴 것의 <b>${Math.round(D8.enhBack*100)}%</b>를 돌려받아요.</li><li>재수강할 때마다 다음 확률이 <b>${Math.round(D8.enhPlus*100)}%p</b> 올라요.</li><li>연수원 자리는 <b>${_}개</b>, 한 번에 하나씩 끝나요.</li></ul>`})})}const k=setInterval(()=>{if(!n.isConnected)return clearInterval(k);if(y()!==o&&!n._ask)return C();const e=v(),t=n.querySelector(`[data-pt-left]`);if(t&&e){const n=en(TM.left(e));if(t.textContent!==n)t.textContent=n}},500);C();return n}const rr=e=>{for(let t=0;t<12;t++){const n=x.slots[t];if(n.open&&n.t>=0&&GEAR.stepOf(n.t,n.q)===e)return t}return-1};const ir=x.inv[0].length;function ar(){const e=[];for(let t=ir-1;t>=0;t--){const n=rr(t);let r=0,i=-1;for(let e=0;e<12;e++){const n=x.inv[e][t];r+=n;if(n>(i<0?0:x.inv[i][t]))i=e}if(!r&&n<0)continue;const[a,o]=GEAR.ofStep(t),s=o>=f.grades[a].stars;if(s&&a>=f.grades.length-1)continue;const c=s?GEAR.previewPromote(x,t,{fast:true}):GEAR.previewStarUp(x,t,{fast:true});e.push({n:t,t:a,q:o,w:n,c:r,rep:i,i:n>=0?n:i,full:s,ok:c.ok,why:c.why||``,cost:(s?D8.promoteCost[a]:D8.starCost[a])||[]})}return e}function or(){const e=q(`pg-merge`,`합치기`);e.innerHTML=`${sn(`합치기`)}
      <section class="pm-room"><img class="pm-bg" src="${i}ui/scene-flat/work.webp" alt=""><img class="pm-npc" src="${i}ui/npc-work/1.webp" alt="">
        <div class="l-dark pm-talk"><b>작업대는</b><strong>준비 중</strong><span>공구를 닦고 있어요</span></div>
        <div class="pm-tree"><div class="pm-res wait">${H(0,2,{size:84,stars:1})}</div><div class="pm-mats">${Q(0,56)}<img src="${L}i-plus.svg" alt="">${Q(0,56)}</div></div>
        <div class="pm-desk"><span class="l-tape mint">100% 성공</span><div class="pm-cost"><small>둘을 하나로 합쳐요</small></div></div></section>
      <main class="pg-shelf"><div class="k-pg pm-lock">${OPEN.renderLockCard(`workshop_merge`)}</div></main>`;if(I){I.wire(e);I.observe(e)}ln(e);X(e,`[data-open-sched]`,()=>{g(`open`,`tap`);OPEN.openSchedule?.(`workshop_merge`)});return e}function sr(e){if(window.OPEN?.is?.(`workshop_merge`)===false)return or();const t=ar();let n=e===`up`||e?.tab===1?1:0,r=-1,a=null,o=0;if(e?.slot!=null&&x.slots[e.slot]?.t>=0){const i=x.slots[e.slot],a=GEAR.stepOf(i.t,i.q),o=t.find(e=>e.n===a);if(o){n=o.full?1:0;r=a}}else if(e==null&&!t.some(e=>!e.full&&e.ok)&&t.some(e=>e.full&&e.ok))n=1;const p=q(`pg-merge`,`합치기`);const m=e=>{if(!e||e.w<0)return 0;const t=S.gear[e.w],n=e.full?e.t+1:e.t,r=e.full?1:e.q+1;return Math.max(0,Math.round(ST.power({i:e.w,g:{...t,t:n,q:r,p:itemP(n,t.l,r)}})-power()))};const h=e=>!e?``:e.why.includes(`두 개`)?`하나 더 모아 주세요`:e.why.includes(`재료`)?`재료가 모자라요`:(e.why.match(/(?:기계|일터) \d+(?:레벨|단계)부터/)||e.why.match(/\d+일째부터/)||[e.why])[0];function _(){if(!p.isConnected)return;p._ask?.close();U(p);const e=ar(),t=e.filter(e=>!e.full),o=e.filter(e=>e.full);const l=n?o:t,g=l.filter(e=>e.ok),_=l.filter(e=>!e.ok);const y=l.find(e=>e.n===r)||g.find(e=>e.w>=0)||g[0]||_[0]||null;r=y?y.n:-1;const b=t.filter(e=>e.ok).length,C=o.filter(e=>e.ok).length;const w=m(y);let T=-1;if(y&&!n){const e=x.inv.map(e=>e[y.n]);if(y.w<0)e[y.i]--;e.forEach((t,n)=>{if(t>(T<0?0:e[T]))T=n})}if(y)y.from=n?y.w<0?[y.i]:[]:y.w<0?[y.i,T]:[T];const E=y?n?y.t+1:y.t:0,D=y?n?1:y.q+1:0;const O=p.classList.contains(`pg-sm`),k=O?74:92,A=O?48:58;const j=a?`<div class="pm-res pm-now">${H(a.o.i,a.o.t,{size:k+14,stars:a.o.q,shine:true})}</div><div class="pm-hit"><b>${a.o.up?`${s[a.o.t]} 승급!`:a.big?`대성공!`:`별 하나 더!`}</b></div>`:!y?`<div class="pm-res">${Q(10,k)}</div><img class="pm-up pm-wait" src="${L}i-up.svg" alt=""><div class="pm-mats">${n?Q(10,A):`${Q(0,A)}<img src="${L}i-plus.svg" alt="">${Q(0,A)}`}</div>`:`<div class="pm-res ${y.ok?``:`wait`}">${H(y.i,E,{size:k,stars:D,shine:y.ok})}</div>
           <img class="pm-up ${y.ok?``:`pm-wait`}" src="${L}i-up.svg" alt="">
           <div class="pm-mats">${H(y.i,y.t,{size:A,stars:y.q})}${n?``:`<img src="${L}i-plus.svg" alt="더하기">${T<0?Q(y.i,A):H(T,y.t,{size:A,stars:y.q})}`}</div>`;const M=a?`<b>${u(ct(a.o.i,a.o.t))}</b><strong>${a.dp>0?`+${d(a.dp)}`:a.o.up?`${s[a.o.t]} 등급`:`별 ${a.o.q}`}</strong><span>${a.o.worn?`끼는 중`:`보관함에 넣었어요`}</span>`:!y?`<b>${n?`별을 가득 채우면`:`같은 등급, 같은 별`}</b><strong>${n?`승급!`:`두 개`}</strong><span>${n?`여기에서 올려요`:`모이면 합쳐요`}</span>`:`<b>${n?`${s[E]} ${u(c[y.i])}`:`${s[y.t]} 별 ${y.q+1}`}</b><strong>${w>0?`+${d(w)}`:n?`${s[E]} 등급`:`별 +1`}</strong><span>${w>0?`낀 채로 강해져요`:`결과는 보관함으로`}</span>`;const N=(e,t,n=0)=>`<div class="pg-grid4">${e.map(e=>Z(e.i,e.t,{stars:e.q,n:e.c+(e.w>=0?1:0),worn:e.w>=0,dim:t&&e.n!==r,sel:e.n===r,attr:`data-pm-n="${e.n}"`})).join(``)}${n?cn(e.length,n):``}</div>`;const P=y&&!y.ok?h(y):``;p.innerHTML=`
        ${sn(`합치기`,`<button class="pg-help-ic" type="button" data-pm-help="1" aria-label="도움말">?</button>`)}
        <section class="pm-room ${a?`hit`:``}">
          <img class="pm-bg" src="${i}ui/scene-flat/work.webp" alt="">
          ${a?`<i class="pm-rays ${a.big||a.o.up?`hot`:``}"></i>`:``}
          <img class="pm-npc" src="${i}ui/npc-work/${a?3:y?.ok?2:1}.webp" alt="">
          <div class="l-dark pm-talk">${M}</div>
          <div class="pm-tree">${j}</div>
          <div class="pm-desk">
            <span class="l-tape mint">100% 성공</span>
            ${!n&&y&&y.q+2<=f.grades[y.t].stars?`<span class="pm-big">대성공 ${+(D8.bigWin*100).toFixed(1)}%</span>`:``}
            <div class="pm-cost">${y&&y.cost.some(Boolean)?nn(0,y.cost):`<small>드는 재료 없음</small>`}</div>
          </div>
        </section>
        <div class="pg-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${!n}" class="${n?``:`on`}" data-pm-tab="0">별 올리기${b?`<em>${b}</em>`:``}</button>
          <button type="button" role="tab" aria-selected="${!!n}" class="${n?`on`:``}" data-pm-tab="1">승급${C?`<em>${C}</em>`:``}</button>
        </div>
        <main class="pg-shelf">
          ${g.length?N(g,false,_.length?1:O?2:3):`<p class="pg-none">${n?`별이 가득 찬 장비가 생기면 여기에 나타나요`:`같은 등급, 같은 별이 두 개 모이면 여기에 나타나요`}</p>`}
          ${_.length?`<h2 class="pg-h">${n?`아직 못 올려요`:`하나 더 모으면`}</h2>${N(_,true,O||g.length>4?1:2)}`:``}
        </main>
        <footer class="pg-dock">
          ${!n&&g.length>1?`<button class="l-btn mid mint" type="button" data-pm-all="1">모두 ${g.length}가지</button>`:``}
          ${y?.ok?`<button class="l-btn big" type="button" data-pm-go="1">${n?`${s[E]} 승급!`:`합치기!`}</button>`:`<button class="l-btn big off" type="button" data-pm-why="1">${P||(n?`승급할 것이 없어요`:`합칠 것이 없어요`)}</button>`}
        </footer>`;if(I){I.wire(p);I.observe(p)}v(y,g);if(a){un(p.querySelector(`.pm-res`),1.3);un(p.querySelector(`.pm-npc`),1.06)}}function v(e,t){ln(p);X(p,`[data-pm-tab]`,e=>{if(n===+e.pmTab)return;n=+e.pmTab;r=-1;a=null;g(`sel`,`tap`);_()});X(p,`[data-pm-n]`,e=>{const t=p.querySelector(`.pg-shelf`)?.scrollTop||0;r=+e.pmN;a=null;g(`sel`,`tap`);_();const n=p.querySelector(`.pg-shelf`);if(n)n.scrollTop=t;un(p.querySelector(`.pm-res`),1.1)});X(p,`[data-pm-why]`,()=>{g(`no`,`tap`);G(p,e?.why||(n?`합치기로 별을 가득 채워 주세요`:`뽑기로 같은 장비를 모아 주세요`))});X(p,`[data-pm-go]`,()=>{const t=power(),n=mergeStep(e.n,e.from);if(!n){g(`no`,`tap`);return _()}on();if(n.up)return b(n,t);g(`rare`,`rare`);if(!ar().some(e=>e.n===r&&e.ok))r=-1;y(n,power()-t,1300)});X(p,`[data-pm-all]`,()=>{const e=t.length,n=power(),i=[];for(let e=1;e;){e=0;for(let t=0;t<ir;t++)while(canStar(t)){i.push(mergeStep(t));e=1}}if(!i.length)return _();on();g(`rare`,`rare`);const o=i.filter(e=>e.big).length,s=power()-n;const c=[...i].sort((e,t)=>GEAR.stepOf(t.t,t.q)-GEAR.stepOf(e.t,e.q)).filter((e,t,n)=>n.findIndex(t=>t.t===e.t&&t.q===e.q)===t).slice(0,4);r=-1;a=null;_();$(p,{title:`${e}가지를 합쳤어요`,tape:`mint`,no:``,yes:`확인`,cls:`mint`,body:`<div class="pg-ask-tiles">${c.map(e=>Z(e.i,e.t,{size:72,stars:e.q,worn:e.worn,shine:true})).join(``)}</div>${s>0?`<p class="pg-ask-up"><img src="${L}i-power.svg" alt="">+${d(s)}</p>`:``}<p class="pg-ask-t">${i.length}번 합침${o?` · 대성공 ${o}번`:``}</p>`})});X(p,`[data-pm-help]`,()=>{g(`open`,`tap`);$(p,{title:`합치기 안내`,tape:`mint`,no:``,yes:`알겠어요`,cls:`mint`,body:`<ul class="pg-ask-ul"><li><b>별 올리기</b>: 같은 등급, 같은 별 두 개가 하나로 합쳐지고 별이 올라요. 칸이 달라도 돼요.</li><li><b>승급</b>: 별이 가득 찬 장비 하나가 다음 등급이 돼요.</li><li>둘 다 <b>실패가 없어요</b>. 별 올리기는 ${+(D8.bigWin*100).toFixed(1)}%로 별이 두 개 올라요.</li><li>끼운 장비는 그 자리에서 승급해요. 없으면 결과 칸은 열린 칸 가운데 하나예요.</li></ul>`})})}function y(e,t,n){a={o:e,big:e.big,dp:t};clearTimeout(o);o=setTimeout(()=>{if(p.isConnected&&a){a=null;if(!p._ask)_()}},n);_()}async function b(e,t){r=-1;a=null;if(!window.RV){g(`rare`,`rare`);return y(e,power()-t,2400)}_();W=l()+320;await ne({kind:`promote`,grade:e.t,q:e.q,slot:e.i,title:`${s[e.t]} 승급!`,sub:e.worn?`끼는 중`:`보관함에 넣었어요`,before:{t:e.t-1,q:f.grades[e.t-1].stars},pw:{from:t,to:power(),delta:power()-t}});if(p.isConnected){W=l()+320;_()}}_();return p}function cr(e){let t=e===`dis`||e?.mode===`dis`?1:0,n=-1,r=null,a=false;const o=q(`pg-bag`,`보관함`);const c=48;const l=()=>{const e=[];for(let t=0;t<12;t++)for(let n=0;n<ir;n++)if(x.inv[t][n]){const[r,i]=GEAR.ofStep(n);e.push({i:t,n,t:r,q:i,c:x.inv[t][n]})}return e.sort((e,t)=>t.n-e.n||e.i-t.i)};const p=e=>{const t=x.slots[e.i];return!!t?.open&&(t.t<0||e.n>GEAR.stepOf(t.t,t.q))};const m=e=>({t:e.t,q:e.q,l:x.lv,p:GEAR.itemP(e.t,x.lv,e.q),L:x.slots[e.i].L,lines:E(e.i,{t:e.t,q:e.q,L:x.slots[e.i].L})});const h=()=>f.grades.map((e,t)=>{let n=0,r=-1,i=0;const a=[0,0,0,0];x.inv.forEach((e,o)=>{let s=0;for(let n=1;n<=f.grades[t].stars;n++){const r=e[GEAR.stepOf(t,n)];s+=r;D8.dismantle[t][n-1].forEach((e,t)=>{a[t]+=e*r})}n+=s;if(s>i){i=s;r=o}});return{t,c:n,y:a,i:Math.max(0,r)}});const _=f.dismantle.confirmHighGrade;function v(e){if(!o.isConnected)return;const n=e?o.querySelector(`.pg-shelf`)?.scrollTop||0:0;o._ask?.close();U(o);o.innerHTML=t?C():b();if(I){I.wire(o);I.observe(o)}if(n){const e=o.querySelector(`.pg-shelf`);if(e)e.scrollTop=n}D()}const y=()=>`<button class="l-btn sm ${t?`mint`:``}" type="button" data-pb-mode="${t?0:1}">${t?`보관함`:`분해`}</button>`;function b(){const e=l(),t=n<0?e:e.filter(e=>ot(e.i)===n);if(!r||!x.inv[r.i][r.n]||n>=0&&ot(r.i)!==n)r=t.find(p)||t[0]||null;const s=r,h=ST.best(),g=Math.max(0,h.p1-h.p0),_=ar().filter(e=>e.ok).length;const v=s?x.slots[s.i]:null,b=s&&v.open?Math.round(ST.gain(s.i,m(s))):0;const C=o.classList.contains(`pg-sm`),w=C?76:96;const T=a?t:t.slice(0,c);return`
        ${sn(`보관함 <span class="pg-top-n">${d(tt())}개</span>`,y())}
        <section class="pb-room">
          <img class="pb-bg" src="${i}ui/scene-flat/stat.webp" alt="">
          ${s?`<div class="pb-duo">
            <div class="pb-side"><span class="pb-cap">${!v.open?`잠김`:v.t>=0?`끼는 중`:`빈 칸`}</span>${v.open&&v.t>=0?H(s.i,v.t,{size:w-32,stars:v.q}):Q(s.i,w-32)}</div>
            ${z.rightArrow}
            <div class="pb-side big">${H(s.i,s.t,{size:w,stars:s.q,shine:true})}</div>
          </div>
          <div class="l-dark pb-info"><b>${u(ct(s.i,s.t))}</b>
            ${!v.open?`<span class="pb-off">${u(window.TRUTH?TRUTH.slotUnlock(s.i,`short`):f.slots[s.i].opensAt+`에 열리는 칸`)}</span>`:`<strong class="${b<0?`dn`:b>0?`up`:``}">${b?tn(b):`같은 힘`}</strong>`}
            <button class="l-btn mid ${v.open&&b>0?`mint`:`white`}" type="button" data-pb-wear="1" ${v.open?``:`disabled`}>${v.open&&v.t>=0?`바꾸기`:`끼우기`}</button></div>`:`<p class="pb-none l-dark">뽑기로 얻은 장비가 여기에 모여요</p>`}
        </section>
        <div class="pg-tabs four" role="tablist">${[[-1,`전체`],[0,at[0]],[2,at[2]],[1,at[1]]].map(([e,t])=>`<button type="button" role="tab" aria-selected="${n===e}" class="${n===e?`on`:``}" data-pb-row="${e}">${t}</button>`).join(``)}</div>
        <main class="pg-shelf">
          ${T.length?`<div class="pg-grid4">${T.map(e=>Z(e.i,e.t,{stars:e.q,n:e.c,up:p(e),sel:!!s&&s.i===e.i&&s.n===e.n,attr:`data-pb-i="${e.i}" data-pb-n="${e.n}"`})).join(``)}${cn(T.length,5)}</div>`:`<p class="pg-none">이 갈래의 장비가 아직 없어요</p>`}
          ${t.length>T.length?`<button type="button" class="l-btn sm pb-more" data-pb-more="1">${t.length-T.length}칸 더 보기</button>`:``}
        </main>
        <footer class="pg-dock">
          <button class="l-btn mid ${_?``:`white`}" type="button" data-pb-merge="1">${_?`<em class="l-dot">${_}</em>`:``}합치기</button>
          ${h.list.length?`<button class="l-btn big mint" type="button" data-pb-all="1">${window.PLAIN?PLAIN.EQUIP_LABEL:`한 번에 끼우기`} <span class="pb-plus">+${d(g)}</span></button>`:`<button class="l-btn big off" type="button" data-pb-none="1">최강 장비 끼는 중</button>`}
        </footer>`}function C(){const e=Math.max(0,...x.slots.map(e=>e.open?e.t:0));const t=h().reverse(),n=t.filter(t=>t.c||t.t<=e&&t.t<_),r=n.filter(e=>S.policy[e.t]===`dis`);const a=r.reduce((e,t)=>e+t.c,0),o=[0,1,2,3].map(e=>r.reduce((t,n)=>t+n.y[e],0));const c=x.opt.policy.every((e,t)=>t>=_||e===`dis`===!!recDis(t));return`
        ${sn(`분해`,y())}
        <section class="pd-room">
          <img class="pm-bg" src="${i}ui/scene-flat/work.webp" alt="">
          <img class="pd-bin" src="${i}item2/item2-6/5.webp" alt="">
          <div class="l-dark pd-say"><b>${a?`${a}개를 재료로`:`분해할 등급을 고르세요`}</b><span>끼운 장비는 그대로 있어요</span></div>
          <div class="pd-out">${o.map((e,t)=>`<span class="${e?``:`zero`}"><img src="${Y(t)}" alt=""><b>${e?`+${d(e)}`:d(x.mat[t])}</b><small>${D8.mats[t]}</small></span>`).join(``)}</div>
        </section>
        <main class="pg-shelf">
          <p class="pd-tip">고른 등급은 앞으로 뽑은 것도 바로 재료가 돼요</p>
          ${n.length?`<div class="pg-grid4 pd-grid">${n.map(e=>{const t=e.t>=_,n=S.policy[e.t]===`dis`;return`<div class="pd-cell">${Z(e.i,e.t,{n:e.c,showN:e.c>0,sel:n,chk:n,dim:!e.c&&!n,attr:t?`data-pd-one="${e.t}"`:`data-pd-t="${e.t}" aria-pressed="${n}"`})}<b class="${n?`on`:``}">${s[e.t]} ${t?`직접 분해`:n?`분해`:`모으기`}</b>${!t&&!n&&recDis(e.t)?WORD2(`<i class="pd-rec">추천</i>`):``}</div>`}).join(``)}${cn(n.length,3)}</div>`:`<p class="pg-none">보관함이 비어 있어요</p>`}
        </main>
        <footer class="pg-dock">
          <button class="l-btn mid white" type="button" data-pd-rec="1" ${c?`disabled`:``}>자동 선택</button>
          ${a?`<button class="l-btn big coral" type="button" data-pd-go="1">${a}개 분해</button>`:`<button class="l-btn big off" type="button" data-pb-none="1">고른 등급이 없어요</button>`}
        </footer>`}function w(e){const t=h().filter(t=>e.includes(t.t)&&t.c);if(!t.length)return;const n=t.reduce((e,t)=>e+t.c,0),r=[0,1,2,3].map(e=>t.reduce((t,n)=>t+n.y[e],0)),i=Math.max(...t.map(e=>e.t)),a=i>=9?3:i>=6?2:1;const c=l=>$(o,{title:l===1?`${n}개를 분해할까요?`:l===2?`${s[i]} 등급이 들어 있어요`:`마지막으로 물어볼게요`,tape:`coral`,cls:`coral`,yes:l<a?`계속하기`:`분해하기`,body:`<div class="pg-ask-tiles">${[...t].reverse().slice(0,4).map(e=>Z(e.i,e.t,{size:68,n:e.c,showN:true})).join(``)}</div><div class="pg-ask-cost">${rn(r)}</div>${l>1?`<p class="pg-ask-t">되돌릴 수 없어요.</p>`:``}`,onYes:()=>{if(l<a)return c(l+1);const t=[0,0,0,0];let n=0;x.inv.forEach(r=>e.forEach(e=>{for(let i=1;i<=f.grades[e].stars;i++){const a=GEAR.stepOf(e,i);n+=r[a];D8.dismantle[e][i-1].forEach((e,n)=>{t[n]+=e*r[a]});r[a]=0}}));gain(t);T();BUS.emit(`dismantle`,n,t);g(`coin`,`coin`);on();v();o.querySelectorAll(`.pd-out span`).forEach((e,n)=>t[n]&&un(e,1.2));G(o,`${n}개를 분해했어요. ${matText(t)}`)}});g(`open`,`tap`);c(1)}function D(){ln(o);X(o,`[data-pb-mode]`,e=>{t=+e.pbMode;g(`sel`,`tap`);v()});X(o,`[data-pb-row]`,e=>{n=+e.pbRow;a=false;g(`sel`,`tap`);v()});X(o,`[data-pb-i]`,e=>{r={i:+e.pbI,n:+e.pbN};const[t,n]=GEAR.ofStep(r.n);r.t=t;r.q=n;g(`sel`,`tap`);v(true);un(o.querySelector(`.pb-side.big`),1.1)});X(o,`[data-pb-more]`,()=>{a=true;g(`tap`,`tap`);v(true)});X(o,`[data-pb-merge]`,()=>{g(`open`,`tap`);K(true);sr()});X(o,`[data-pb-none]`,()=>g(`no`,`tap`));X(o,`[data-pb-wear]`,()=>{if(!r)return;const{i:e,n:t,t:n,q:i}=r,a=power();const s=GEAR.equip(x,e,{t:n,q:i},{fromInv:true,rng:R});if(!s.ok){g(`no`,`tap`);return G(o,s.why)}T(e);N();BUS.emit(`wear`,e,n,i);g(`wear`,`wear`);on();r=null;const c=power()-a;v(true);G(o,`${ut(ct(e,n),`을`,`를`)} 끼웠어요${c?` (${tn(c)})`:``}`)});X(o,`[data-pb-all]`,()=>{if(window.PLAIN?.equipBest){const e=PLAIN.equipBest({silent:true,onDone:()=>{on();r=null;v()}});if(!e.ok)return;$(o,{title:`${e.count}칸을 바꿨어요`,tape:`mint`,no:``,yes:`확인`,cls:`mint`,body:`<div class="pg-ask-tiles">${e.list.slice(0,8).map(e=>{const[t,n]=GEAR.ofStep(e.n);return Z(e.i,t,{size:66,stars:n,shine:true})}).join(``)}</div><p class="pg-ask-up"><img src="${L}i-power.svg" alt="">+${d(e.gain)}</p>`});return}const e=power(),t=ST.dress();on();g(`rare`,`wear`);r=null;v();$(o,{title:`${t.list.length}칸을 바꿨어요`,tape:`mint`,no:``,yes:`확인`,cls:`mint`,body:`<div class="pg-ask-tiles">${t.list.slice(0,8).map(e=>{const[t,n]=GEAR.ofStep(e.n);return Z(e.i,t,{size:66,stars:n,shine:true})}).join(``)}</div><p class="pg-ask-up"><img src="${L}i-power.svg" alt="">+${d(Math.max(0,power()-e))}</p>`})});X(o,`[data-pd-t]`,e=>{const t=+e.pdT;S.policy[t]=S.policy[t]===`dis`?`keep`:`dis`;T();g(`sel`,`tap`);v(true)});X(o,`[data-pd-rec]`,()=>{S.policy=S.policy.map((e,t)=>t>=_?e:recDis(t)?`dis`:`keep`);g(`sel`,`tap`);v(true)});X(o,`[data-pd-go]`,()=>w(h().filter(e=>e.c&&S.policy[e.t]===`dis`).map(e=>e.t)));X(o,`[data-pd-one]`,e=>w([+e.pdOne]))}v();return o}const lr=[[1,0,1,D8.downRate],[2,1,1,D8.downRate],[3,2,1,D8.downRate],[0,1,D8.upRate,1],[1,2,D8.upRate,1]];function ur(e){let t=e===`slot`||e?.tab===1?1:0,n=0,r=1,a=null,o=-1;const s=lr.findIndex(([e,,t])=>x.mat[e]>=t);if(s>=0)n=s;const l=q(`pg-swap`,`바꾸기`);const p=()=>x.ml>=10;const m=()=>{const e=[];for(let t=ir-1;t>=GEAR.stepOf(3,1);t--)for(let n=0;n<12;n++)if(x.inv[n][t]){const[r,i]=GEAR.ofStep(t);e.push({i:n,n:t,t:r,q:i,c:x.inv[n][t]})}return e};function h(e){if(!l.isConnected)return;const n=e?l.querySelector(`.pg-shelf`)?.scrollTop||0:0;l._ask?.close();U(l);l.innerHTML=`
        ${sn(`바꾸기`)}
        ${t?b():y()}`;if(I){I.wire(l);I.observe(l)}if(n){const e=l.querySelector(`.pg-shelf`);if(e)e.scrollTop=n}C()}const _=()=>`<div class="pg-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!t}" class="${t?``:`on`}" data-ps-tab="0">재료</button><button type="button" role="tab" aria-selected="${!!t}" class="${t?`on`:``}" data-ps-tab="1">장비 칸</button></div>`;const v=(e,t,n,r)=>`<section class="ps-room"><img class="pm-bg" src="${i}ui/scene-flat/work.webp" alt=""><img class="ps-npc" src="${i}ui/npc-work/1.webp" alt=""><div class="l-dark ps-say"><b>${n}</b>${r?`<span>${r}</span>`:``}</div><div class="ps-duo">${e}${z.rightArrow}${t}</div><div class="ps-front"></div></section>`;function y(){const[e,t,i,a]=lr[n],o=Math.floor(x.mat[e]/i),s=Math.max(1,Math.min(r,o));const c=(e,t,n=``)=>`<div class="ps-big ${n}"><img src="${Y(e)}" alt="${D8.mats[e]}"><b>${d(t)}</b></div>`;const l=([e,t,r,i],a)=>`<button type="button" class="ps-way ${a===n?`on`:``} ${x.mat[e]<r?`poor`:``}" data-ps-cv="${a}" aria-pressed="${a===n}" aria-label="${D8.mats[e]} ${r}개를 ${D8.mats[t]} ${i}개로"><img src="${Y(e)}" alt=""><b>${r}</b><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10h12V4l10 10-10 10v-6H3z" fill="var(--orange)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/></svg><img src="${Y(t)}" alt=""><b>${i}</b></button>`;return WORD2(`
        ${v(c(e,i*s),c(t,a*s,`to`),e>t?`잘게 나누기`:`모아서 올리기`,e>t?`하나도 잃지 않아요`:`절반은 사라져요`)}
        ${an()}
        ${_()}
        <main class="pg-shelf">
          <h2 class="pg-h">잘게 나누기</h2>
          <div class="ps-ways">${lr.slice(0,3).map((e,t)=>l(e,t)).join(``)}</div>
          <h2 class="pg-h">모아서 올리기</h2>
          <div class="ps-ways">${lr.slice(3).map((e,t)=>l(e,t+3)).join(``)}</div>
          <p class="pd-tip">금박은 바꿔서 만들 수 없어요</p>
        </main>
        <footer class="pg-dock">
          <button class="l-btn mid white" type="button" data-ps-times="1">${r>=1e9?`모두`:`${r}번씩`}</button>
          ${o?`<button class="l-btn big mint" type="button" data-ps-go="1">${d(Math.min(r,o))}번 바꾸기</button>`:`<button class="l-btn big off" type="button" data-ps-no="${ut(D8.mats[e],`이`,`가`)} 모자라요">${ut(D8.mats[e],`이`,`가`)} 모자라요</button>`}
        </footer>`)}function b(){const e=p()?m():[],t=a;const n=`오늘 ${x.swapLeft}번 남음`;return`
        ${v(t?H(t.i,t.t,{size:72,stars:t.q}):Q(0,72,`장비`),t&&o>=0?H(o,t.t,{size:84,stars:t.q,shine:true}):Q(1,84,`칸`),!p()?WORD2(`기계 10단계부터`):!t?`바꿀 장비 고르기`:o<0?`어느 칸으로?`:`${dt(c[o])}!`,p()?n:`지금 ${x.ml}단계`)}
        ${_()}
        <main class="pg-shelf">
          ${!p()?`<p class="pg-none"><img src="${L}i-lock.svg" alt="">장비를 다른 칸의 같은 등급, 같은 별로 바꿔요</p>`:t?`<div class="pg-grid4 ps-slots">${f.slots.map((e,n)=>x.slots[n].open?`<div class="pd-cell">${Z(n,t.t,{size:72,dim:n===t.i,sel:o===n,attr:`data-ps-to="${n}" ${n===t.i?`disabled`:``}`})}<b>${u(e.name)}</b></div>`:``).join(``)}</div>`:e.length?`<div class="pg-grid4">${e.slice(0,60).map(e=>Z(e.i,e.t,{stars:e.q,n:e.c,attr:`data-ps-i="${e.i}" data-ps-n="${e.n}"`})).join(``)}</div>`:`<p class="pg-none">C 등급부터 바꿀 수 있어요</p>`}
        </main>
        <footer class="pg-dock">
          ${t?`<button class="l-btn mid white" type="button" data-ps-stop="1">다시 고르기</button>`:``}
          ${!t||o<0?`<button class="l-btn big off" type="button" data-ps-no="${t?`바꿀 칸을 눌러 주세요`:p()?`바꿀 장비를 눌러 주세요`:WORD2(`기계 10단계부터 할 수 있어요`)}">${t?`칸을 골라 주세요`:p()?`장비를 골라 주세요`:`아직 잠겨 있어요`}</button>`:!x.swapLeft?`<button class="l-btn big off" type="button" data-ps-no="내일 다시 할 수 있어요">오늘은 다 썼어요</button>`:`<button class="l-btn big mint" type="button" data-ps-swap="1">바꾸기</button>`}
        </footer>`}function C(){ln(l);X(l,`[data-ps-tab]`,e=>{if(t===+e.psTab)return;t=+e.psTab;a=null;o=-1;g(`sel`,`tap`);h()});X(l,`[data-ps-cv]`,e=>{n=+e.psCv;g(`sel`,`tap`);h(true)});X(l,`[data-ps-times]`,()=>{r=r===1?10:r===10?1e9:1;g(`sel`,`tap`);h(true)});X(l,`[data-ps-no]`,e=>{g(`no`,`tap`);G(l,e.psNo)});X(l,`[data-ps-go]`,()=>{const[e,t,i,a]=lr[n],o=Math.min(r,Math.floor(x.mat[e]/i));if(!o)return;x.mat[e]-=i*o;x.mat[t]+=a*o;g(`coin`,`coin`);if(typeof ui===`function`)ui();h(true);un(l.querySelector(`.ps-big.to`),1.2);G(l,`${ut(`${D8.mats[t]} ${d(a*o)}개`,`을`,`를`)} 받았어요`)});X(l,`[data-ps-i]`,e=>{if(!x.swapLeft){g(`no`,`tap`);return G(l,`오늘은 다 썼어요. 내일 다시 할 수 있어요`)}const t=+e.psN,[n,r]=GEAR.ofStep(t);a={i:+e.psI,n:t,t:n,q:r};o=-1;g(`sel`,`tap`);h()});X(l,`[data-ps-to]`,e=>{if(+e.psTo===a.i)return;o=+e.psTo;g(`sel`,`tap`);h(true)});X(l,`[data-ps-stop]`,()=>{a=null;o=-1;g(`tap`,`tap`);h()});X(l,`[data-ps-swap]`,()=>{const{i:e,n:t,t:n,q:r}=a;if(!x.swapLeft||!x.inv[e][t])return h();x.inv[e][t]--;x.inv[o][t]++;ST.recall?.(o,n);markSeen(o,n,r);x.swapLeft--;T();const i=o;a=null;o=-1;g(`rare`,`wear`);if(typeof ui===`function`)ui();h();$(l,{title:`${dt(c[i])} 바꿨어요`,tape:`mint`,no:``,yes:`확인`,cls:`mint`,body:`<div class="pg-ask-tiles">${Z(i,n,{size:84,stars:r,shine:true})}</div><p class="pg-ask-t">${u(ct(i,n))} · 보관함에 있어요</p>`})})}h();return l}window.openGear=(e=0)=>{g(`tap`,`tap`);return it(e)};if(window.ENH)window.openEnh=Object.assign(e=>{g(`tap`,`tap`);return nr(typeof e===`number`?e:null)},{submit:ENH.submit,plan:ENH.plan,avg:ENH.avg});if(window.STAT2&&typeof STAT2.win===`function`)STAT2.win=(e=0,t=0)=>t===1?nr(e):it(e);window.GEARVIEW={slot:te,slots:()=>Array.from({length:12},(e,t)=>te(t)),openCount:()=>GEAR.openSlots(x).length,openFilledCount:()=>GEAR.openSlots(x).filter(e=>x.slots[e].t>=0).length,allOpenFilled:()=>{const e=GEAR.openSlots(x);return e.length>0&&e.every(e=>x.slots[e].t>=0)},state:()=>x,openItem:(e=0)=>it(e),openMerge:sr,openPromote:()=>sr(`up`),openTrain:nr,openBag:cr,openSwap:ur,reveal:ne,close:K};const dr=()=>{if(typeof TM!==`undefined`&&window.SAVE?.dayStr&&!/^\d{4}-\d{2}-\d{2}$/.test(TM.day)){TM.day=SAVE.dayStr()}};dr();BUS.on(`boot`,()=>{dr();if(S.shop?.day>x.days)x.days=S.shop.day;M||GEAR.checkOpen(x,{rng:R});N()});BUS.on(`promote`,()=>{M||GEAR.checkOpen(x,{rng:R});N();T()});BUS.on(`day`,()=>{GEAR.nextDay(x,{rng:R});T()})})();
};
window.__D23.rest[99]=()=>{
;(()=>{"use strict";const Q=`prime/art/`;const t=`#342520`;const n=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const r=new Proxy({},{get:(e,t)=>window.KIT?.[t]});const i=()=>window.GR;const a=()=>window.SAVE?.now?SAVE.now():Date.now();const o=()=>matchMedia(`(prefers-reduced-motion:reduce)`).matches;const s=(e,t,n)=>e&&!o()?e.animate(t,n):{finished:Promise.resolve()};const c=(e,t,n)=>{try{SND.fx(e,.03,n)}catch{try{SND.fx(t||`tap`)}catch{}}};const l=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const u=e=>e.reduce((e,t)=>e+t,0);const d=e=>Math.round(e).toLocaleString(`ko-KR`);const f=(e,t,n)=>Math.max(t,Math.min(n,e));const p=e=>nf(e).replace(/\.0(?=[만억])/,``);const m=()=>{const e=document.body.offsetHeight;return e<=720?`pm-sm`:e>=880?`pm-lg`:``};const h=D8.machine,g=h.length,_=D8.freeUnder,v=4;const y=D8.grades.map((e,t)=>t);const b=e=>h[f(e,1,g)-1];const x=e=>D8.grades[e].short||gname(e);const C=(e=WORK.step())=>n[machLook(e)]||`회장`;const w=e=>b(e).odds.findLastIndex(e=>e>0);const T=e=>h.findLastIndex(t=>t.odds[e]>0)+1;const ee=e=>D8.grades.findLastIndex((t,n)=>e>1&&opened(n)===e);const E=e=>{return WORK.at(e,multi)};const D=(e,t)=>D8.grades[e].power*(1+D8.starPct*(t-1));const O=e=>String(+e.toFixed(e<100?2:1));const k=(e,t)=>{const n=t/Math.max(1e-6,e);return(n>=10?Math.round(n):n.toFixed(1))+`배`};const A=e=>{if(!e)return`0%`;const t=Math.max(3,3-Math.floor(Math.log10(e)));return(t>3?e.toFixed(t).replace(/0+$/,``):e.toFixed(3))+`%`};const j=e=>!(e>0)?`0%`:e>=99.95?`100%`:e.toFixed(Math.min(9,Math.max(0,2-Math.floor(Math.log10(e)))))+`%`;const te=e=>{const t=100/Math.max(1e-9,e);return(t<10?t.toFixed(1).replace(/\.0$/,``):d(t))+`번에 1번`};const ne=e=>{const t=e.charCodeAt(e.length-1)-44032;return t>=0&&t<11172?t%28>0:/[LMNRlmnr]$/.test(e)};const re=e=>ne(e)?`은`:`는`;const ie=e=>2*e.level+3*e.bulbs;const M=e=>SLOT.filter((t,n)=>S.seen[n+`-`+e]).length;const ae=()=>{const e=NX();return e&&!S.mach.ready?Math.min(e.bulbs-S.mach.paid,Math.floor(S.gold/Math.max(1,bulbGold()))):0};const oe=()=>{let e=-1,t=0,n=false;S.gear.forEach((r,i)=>{if(r&&stepOf(r.t,r.q)>e){e=stepOf(r.t,r.q);t=i;n=true}});S.inv.forEach((r,i)=>r.forEach((r,a)=>{if(r&&a>e){e=a;t=i;n=false}}));return e<0?null:{n:e,i:t,on:n,t:ofStep(e)[0],q:ofStep(e)[1]}};const se=e=>hm(e).replace(/ 0(시간|분|초)$/,``);const N=e=>{const t=new Date(e),n=new Date(a());const r=Math.round((new Date(t).setHours(0,0,0,0)-new Date(n).setHours(0,0,0,0))/864e5);const i=String(t.getHours()).padStart(2,`0`)+`:`+String(t.getMinutes()).padStart(2,`0`);return(r===0?`오늘 `:r===1?`내일 `:`${t.getMonth()+1}월 ${t.getDate()}일 `)+i};const P=e=>{let t=Math.max(0,Math.ceil(e/1e3));const n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);t%=60;return[n&&`${n}<i>일</i>`,(n||r)&&`${r}<i>시간</i>`,(n||r||i)&&`${i}<i>분</i>`,!n&&`${t}<i>초</i>`].filter(Boolean).join(` `)};const ce=e=>{const t=b(e).pity;if(!t)return null;const n=b(e).odds.map((e,n)=>n>=t.grade?e:0),r=u(n);return{...t,list:n.map((e,t)=>[t,e/r*100]).filter(e=>e[1]>0)}};const le=()=>typeof GEARDATA!==`undefined`&&GEARDATA.merge?.openDay||0;const ue=()=>{const e=window.GEARBRIDGE?.state,t=le();return t&&e?e.days<t:WORK.step()<v};const de=()=>le()?`출근 ${le()}일째부터`:WORD2(`기계 ${v}단계부터`);const et=e=>{const t=b(e),n=e>1?b(e-1):null,r=[];if(!n)return[{s:`시작`}];const i=w(e);if(opened(i)<e)r.push({k:`u`,s:`${gname(i)} 확률 ${k(n.odds[i],t.odds[i])}`});D8.grades.forEach((n,i)=>{if(t.odds[i]>0&&opened(i)===e)r.push({k:`n`,t:i,s:`${gname(i)} 열림${t.gift===i?`, 1개 선물`:``}`})});if(E(e)>E(e-1))r.push({k:`g`,s:`한 번에 ${E(e)}개 뽑기`});if(e===v&&!le())r.push({k:`g`,s:`합치기 열림`});const a=D8.swapAt.indexOf(e);if(a>=0)r.push({k:`g`,s:a?`자리 바꾸기 하루 ${a+1}번`:`자리 바꾸기 열림`});if(e===D8.leafFrom)r.push({k:`g`,s:`${MATN[3]} ${D8.leafGift}개 선물`});if(t.pity&&t.pity.grade!==n.pity?.grade)r.push({k:`p`,s:`${p(t.pity.every)}번 안에 ${gname(t.pity.grade)} 이상 꼭 1개`,a:`${gname(t.pity.grade)} 이상 꼭 1개`,b:`${p(t.pity.every)}번 뽑는 안에`});else if(t.pity&&t.pity.every!==n.pity?.every)r.push({k:`p`,s:`꼭 나오는 횟수 ${p(n.pity.every)}번 → ${p(t.pity.every)}번`,a:`${p(t.pity.every)}번 안에 꼭`,b:`전에는 ${p(n.pity.every)}번`});D8.grades.forEach((e,i)=>{if(n.odds[i]>0&&!t.odds[i])r.push({k:`e`,s:`${gname(i)} 등급은 이제 안 나옴`})});return r};const tt=(e,n=0,r=`b0`)=>{const i=`M30 74C45 74 55 63 55 49c0-10-6-15-10-21-3-4-3-6-3-9H18c0 3 0 5-3 9C11 34 5 39 5 49c0 14 10 25 25 25z`;const a=`M45 28c4 6 10 11 10 21 0 12-7 21-18 24 7-6 9-14 9-24 0-9-5-14-9-20-2-4-3-6-3-10h8c0 3 0 5 3 9z`;const o=[`#fbf7ef`,`#fff0cc`,`#fff8e6`,`#ffd94d`][e];const s=[`#f1e1c2`,`#f0cf8c`,`#f3dcae`,`#ff9d2b`][e];const c=(74-f(n,.08,.94)*55).toFixed(1);return`<svg viewBox="0 0 60 88" aria-hidden="true">
      ${e===3?`<path d="M30 79v7M8 70l-5 5M52 70l5 5" stroke="#ffd94d" stroke-width="5" stroke-linecap="round"/><path d="M30 79v7M8 70l-5 5M52 70l5 5" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>`:``}
      <path d="${i}" fill="${o}"/>
      ${e===2?`<clipPath id="pmb-${r}"><path d="${i}"/></clipPath><g clip-path="url(#pmb-${r})"><rect class="mg-fill" x="0" y="${c}" width="60" height="62" fill="#ffd94d"/></g>`:``}
      <path d="${a}" fill="${s}" ${e===2?`opacity="0.5"`:``}/>
      <path d="${i}" fill="none" stroke="${t}" stroke-width="3.6" stroke-linejoin="round"/>
      <rect x="17" y="10" width="26" height="9" rx="2" fill="#ae9b8e" stroke="${t}" stroke-width="3.2"/>
      <rect x="21" y="3" width="18" height="7" rx="2" fill="#eedbb5" stroke="${t}" stroke-width="3.2"/>
      ${e===0?`<path d="M30 39v16M22 47h16" stroke="#816c5e" stroke-width="4.8" stroke-linecap="round"/>`:``}
      ${e===1?`<circle cx="30" cy="48" r="11" fill="#ffd94d" stroke="${t}" stroke-width="3"/><path d="M30 42v12" stroke="#d96d10" stroke-width="3.6" stroke-linecap="round"/>`:``}
      ${e===2?`<path d="M24 52l4-10h-5l7-11-3 9h6z" fill="#ff9d2b" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>`:``}
      ${e===3?`<path d="M21 48l6.5 6.5L40 41" fill="none" stroke="${t}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 48l6.5 6.5L40 41" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:``}
    </svg>`};const nt=`<svg class="pm-arrow" viewBox="0 0 46 38" aria-hidden="true"><path d="M4 13h18V5l20 14-20 14v-8H4z" fill="#d96d10" stroke="${t}" stroke-width="3.5" stroke-linejoin="round" transform="translate(0 3)"/><path d="M4 13h18V5l20 14-20 14v-8H4z" fill="#ffd94d" stroke="${t}" stroke-width="3.5" stroke-linejoin="round"/><path d="M8 16h16v-5l12 8" fill="none" stroke="#fff4d8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const rt=`<svg viewBox="0 0 64 60" aria-hidden="true"><path d="M20 5l12 11L45 4" fill="none" stroke="${t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="5" y="16" width="54" height="36" rx="7" fill="#855f51" stroke="${t}" stroke-width="3.4"/><rect x="49" y="16" width="10" height="36" rx="4" fill="#62463c"/><rect x="5" y="16" width="54" height="36" rx="7" fill="none" stroke="${t}" stroke-width="3.4"/><rect x="11" y="22" width="33" height="24" rx="4" fill="#faf5eb" stroke="${t}" stroke-width="3"/><path d="M22 27l13 7-13 7z" fill="#f2574c" stroke="${t}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="51" cy="27" r="3" fill="#ffd94d" stroke="${t}" stroke-width="2"/><circle cx="51" cy="36" r="3" fill="#2cc0a2" stroke="${t}" stroke-width="2"/><path d="M16 52v5M48 52v5" stroke="${t}" stroke-width="4" stroke-linecap="round"/></svg>`;const F=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#fff4d8" stroke="${t}" stroke-width="2.6"/><path d="M12 7v5.5l3.8 2.2" fill="none" stroke="#f2574c" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.6" fill="${t}"/></svg>`;const it=`<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3.5L12.5 9L6 14.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const I=`<svg class="mg-to" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const at=e=>{const t=CONTENT.wait||{},n=t[e===`mach`?`machine`:e]||t.enhance||[`커피 한 잔이면 금방 끝나요`];return n[(W.joke||0)%n.length]};const ot=e=>e===`mach`?`<img src="${machPic(WORK.step())}" alt="">`:e===`study`?`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 14C22 8 12 8 5 11v38c8-3 18-2 25 3 7-5 17-6 25-3V11c-7-3-17-3-25 3z" fill="#fff3d0" stroke="${t}" stroke-width="3" stroke-linejoin="round"/><path d="M30 14v38" stroke="${t}" stroke-width="3"/><path d="M11 22h13M11 31h13" stroke="#8f7248" stroke-width="3" stroke-linecap="round"/></svg>`:`<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="6" y="8" width="48" height="36" rx="4" fill="#fff" stroke="${t}" stroke-width="3"/><path d="M14 18h22M14 27h16" stroke="#9e887a" stroke-width="3.5" stroke-linecap="round"/><circle cx="42" cy="33" r="9" fill="#f2574c" stroke="${t}" stroke-width="3"/></svg>`;const st={0:`background:#f3e6cb;color:#342520`,1:`background:#9e6b4f;color:#fff`,2:`background:#27803a;color:#fff`,3:`background:#00686c;color:#fff`,4:`background:#1b49b8;color:#fff`,5:`background:#5c35b8;color:#fff`,6:`background:#bd5200;color:#fff`,7:`background:#c41214;color:#fff`,8:`background:#ffd6f0;color:#342520`,9:`background:#2a1e1a;color:#5fe3c8`,10:`background:#ffd94d;color:#342520`,11:`background:#e8f4fc;color:#342520`};const ct=[{hi:11,lo:8,idxs:[11,10,9,8]},{hi:7,lo:4,idxs:[7,6,5,4]},{hi:3,lo:0,idxs:[3,2,1,0]}];const lt=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const ut=[{lv:1,n:1,auto:false,label:`직접 뽑기`},{lv:2,n:1,auto:true,label:`자동 열림 · 느긋하게`},{lv:3,n:2,auto:true,label:`조금 빠르게`},{lv:8,n:4,auto:true,label:`빠르게`},{lv:13,n:6,auto:true,label:`더 빠르게`},{lv:18,n:8,auto:true,label:`매우 빠르게`},{lv:24,n:10,auto:true,label:`가장 빠르게`}];const dt=(()=>{const e=[`#F052B4`,`#FFD938`,`#12B2F5`,`#F052B4`,`#FFD938`,`#12B2F5`];return`<svg class="pm-prism-svg" viewBox="0 0 100 100" aria-hidden="true">${e.map((e,t)=>{const n=t*Math.PI/3,r=(t+1)*Math.PI/3;return`<polygon points="50,50 ${(50+75*Math.cos(n)).toFixed(1)},${(50+75*Math.sin(n)).toFixed(1)} ${(50+75*Math.cos(r)).toFixed(1)},${(50+75*Math.sin(r)).toFixed(1)}" fill="${e}"/>`}).join(``)}</svg>`})();const en=(()=>{const e=[`#FFFFFF`,`#1CB8FF`,`#FFFFFF`,`#FFD426`,`#FFFFFF`,`#FF5AA6`,`#FFFFFF`,`#1DD9A0`,`#FFFFFF`,`#38C6FF`];return`<svg class="pm-prism-svg" viewBox="0 0 100 100" aria-hidden="true">${e.map((e,t)=>{const n=t*Math.PI/5,r=(t+1)*Math.PI/5;return`<polygon points="50,50 ${(50+75*Math.cos(n)).toFixed(1)},${(50+75*Math.sin(n)).toFixed(1)} ${(50+75*Math.cos(r)).toFixed(1)},${(50+75*Math.sin(r)).toFixed(1)}" fill="${e}"/>`}).join(``)}</svg>`})();const L=`<svg class="pm-sweep-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="10" y="0" width="34" height="100" fill="#FFFFFF" opacity="0.9"/><rect x="54" y="0" width="16" height="100" fill="#FFFFFF" opacity="0.72"/></svg>`;const R=`<svg class="pm-sweep-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="8" y="0" width="32" height="100" fill="#FFF9CC" opacity="0.94"/><rect x="48" y="0" width="18" height="100" fill="#FFFFFF" opacity="0.88"/><rect x="72" y="0" width="10" height="100" fill="#FFE359" opacity="0.85"/></svg>`;const z=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2Z" fill="${e}" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;const tn=e=>{if(!e)return;e.querySelectorAll(`.gr-t8 .gr-prism`).forEach(e=>{if(!e.firstElementChild)e.innerHTML=dt});e.querySelectorAll(`.gr-t11 .gr-prism`).forEach(e=>{if(!e.firstElementChild)e.innerHTML=en});e.querySelectorAll(`.gr-sweep`).forEach(e=>{if(e.firstElementChild)return;e.innerHTML=e.closest(`.gr-t6,.gr-t7,.gr-t9,.gr-t10`)?R:L})};const nn=(()=>{let e=``;for(let t=0;t<12;t++){const n=t*Math.PI/6;e+=`<polygon points="100,100 ${(100+130*Math.cos(n)).toFixed(1)},${(100+130*Math.sin(n)).toFixed(1)} ${(100+130*Math.cos(n+.25)).toFixed(1)},${(100+130*Math.sin(n+.25)).toFixed(1)}" fill="${t%2?`#FFCC42`:`#FFA626`}"/>`}return`<svg class="pm-gfx-spin" viewBox="0 0 200 200" aria-hidden="true">${e}</svg>`})();const rn=(()=>{const e=[`#1CB8FF`,`#FFD426`,`#FF5AA6`,`#1DD9A0`,`#7FE3FF`,`#FFE66D`,`#FF85C0`,`#48E5B8`];let t=``;for(let n=0;n<16;n++){const r=n*Math.PI/8;t+=`<polygon points="100,100 ${(100+140*Math.cos(r)).toFixed(1)},${(100+140*Math.sin(r)).toFixed(1)} ${(100+140*Math.cos(r+.2)).toFixed(1)},${(100+140*Math.sin(r+.2)).toFixed(1)}" fill="${e[n%e.length]}" opacity="0.46"/>`}return`<svg class="pm-gfx-spin fast" viewBox="0 0 200 200" aria-hidden="true">${t}</svg>`})();const an=e=>{if(e===0){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 60" preserveAspectRatio="none"><polygon points="320,0 340,0 340,20" fill="#cabdb5"/><polygon points="320,0 320,20 340,20" fill="#f3e6cd"/></svg></div>`}if(e===1){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 60" preserveAspectRatio="none"><rect width="68" height="60" fill="#D4A480" opacity="0.45"/><path d="M0 16H340M0 32H340M0 48H340" stroke="#B6805B" stroke-width="2" opacity="0.22"/></svg></div>`}if(e===2){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 60" preserveAspectRatio="none"><rect width="74" height="60" fill="#7BE088" opacity="0.34"/><path d="M90 0V60M130 0V60M170 0V60M0 20H340M0 40H340" stroke="#2D9646" stroke-width="1.2" opacity="0.16"/></svg></div>`}if(e===3){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 60" preserveAspectRatio="none"><polygon points="0,0 92,0 74,60 0,60" fill="#008B90" opacity="0.22"/><polygon points="150,0 184,0 156,60 122,60" fill="#FFFFFF" opacity="0.46"/><polygon points="194,0 206,0 178,60 166,60" fill="#FFFFFF" opacity="0.32"/></svg></div>`}if(e===4){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 64" preserveAspectRatio="none"><polygon points="0,0 98,0 78,64 0,64" fill="#2E7FF7" opacity="0.26"/><polygon points="130,0 168,0 140,64 102,64" fill="#FFFFFF" opacity="0.52"/><polygon points="180,0 198,0 170,64 152,64" fill="#82BCFF" opacity="0.45"/></svg><i class="pm-gfx-sweep pm-sw-slow">${L}</i></div>`}if(e===5){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 68" preserveAspectRatio="none"><polygon points="0,0 104,0 82,68 0,68" fill="#663ECB" opacity="0.3"/><polygon points="170,8 202,34 170,60 138,34" fill="none" stroke="#9D7AF0" stroke-width="2.4" opacity="0.42"/><polygon points="242,14 266,34 242,54 218,34" fill="none" stroke="#9D7AF0" stroke-width="2" opacity="0.34"/></svg><i class="pm-gfx-sweep pm-sw-med">${L}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-a1">${z(`#E0CCFF`)}</i><i class="pm-sp pm-sp-a2">${z(`#FFFFFF`)}</i></div>`}if(e===6){return`<div class="pm-gfx" aria-hidden="true"><div class="pm-gfx-sun">${nn}</div><svg class="pm-gfx-bg" viewBox="0 0 340 74" preserveAspectRatio="none"><polygon points="0,0 116,0 92,74 0,74" fill="#F67A08" opacity="0.26"/><polygon points="220,0 340,0 340,26 240,26" fill="#FFF3B0" opacity="0.5"/></svg><i class="pm-gfx-sweep pm-sw-fast">${R}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-s1">${z(`#FFF7B2`)}</i><i class="pm-sp pm-sp-s2">${z(`#FF9E1F`)}</i><i class="pm-sp pm-sp-s3">${z(`#FFFFFF`)}</i></div>`}if(e===7){let e=``;for(let t=0;t<14;t++)e+=`<path d="M${t*26} 12a13 13 0 0 0 26 0M${t*26-13} 34a13 13 0 0 0 26 0" fill="none" stroke="#FF6B5E" stroke-width="2" opacity="0.34"/>`;return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 80" preserveAspectRatio="none">${e}<polygon points="0,0 110,0 86,80 0,80" fill="#8C050A" opacity="0.55"/></svg><svg class="pm-gfx-flames" viewBox="0 0 340 34" preserveAspectRatio="none"><path d="M0 34V16L14 4L28 18L44 2L60 19L76 5L94 20L112 3L130 18L148 5L166 20L184 2L204 19L222 4L240 19L258 5L276 20L294 3L312 18L328 6L340 16V34Z" fill="#FF6E1A"/><path d="M8 34V24L22 14L38 25L56 12L74 26L92 14L110 26L128 13L146 25L166 13L184 26L204 14L224 26L242 13L262 25L280 14L300 26L318 14L334 24V34Z" fill="#FFD938"/></svg><i class="pm-gfx-sweep pm-sw-fast">${R}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-r1">${z(`#FFD43B`)}</i><i class="pm-sp pm-sp-r2">${z(`#FFFFFF`)}</i><i class="pm-sp pm-sp-r3">${z(`#FF7B54`)}</i></div>`}if(e===8){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-prism-band" viewBox="0 0 680 86" preserveAspectRatio="none"><polygon points="0,0 74,0 44,86 -30,86" fill="#F052B4" opacity="0.52"/><polygon points="74,0 148,0 118,86 44,86" fill="#FFD938" opacity="0.48"/><polygon points="148,0 226,0 196,86 118,86" fill="#12B2F5" opacity="0.52"/><polygon points="226,0 304,0 274,86 196,86" fill="#1DD9A0" opacity="0.4"/><polygon points="340,0 414,0 384,86 310,86" fill="#F052B4" opacity="0.52"/><polygon points="414,0 488,0 458,86 384,86" fill="#FFD938" opacity="0.48"/><polygon points="488,0 566,0 536,86 458,86" fill="#12B2F5" opacity="0.52"/><polygon points="566,0 644,0 614,86 536,86" fill="#1DD9A0" opacity="0.4"/></svg><svg class="pm-gfx-bg" viewBox="0 0 340 86" preserveAspectRatio="none"><path d="M110 66L146 28L188 52L236 18L290 42" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.55"/><circle cx="110" cy="66" r="3" fill="#FFF"/><circle cx="146" cy="28" r="3.5" fill="#FFD938"/><circle cx="188" cy="52" r="3" fill="#FFF"/><circle cx="236" cy="18" r="4" fill="#12B2F5"/><circle cx="290" cy="42" r="3" fill="#F052B4"/></svg><i class="pm-gfx-sweep pm-sw-turbo">${L}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-p1">${z(`#FFFFFF`)}</i><i class="pm-sp pm-sp-p2">${z(`#FFD938`)}</i><i class="pm-sp pm-sp-p3">${z(`#12B2F5`)}</i><i class="pm-sp pm-sp-p4">${z(`#F052B4`)}</i></div>`}if(e===9){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-bg" viewBox="0 0 340 92" preserveAspectRatio="none"><path d="M4 4H26V12H12V26H4ZM336 4H314V12H328V26H336ZM4 88H26V80H12V66H4ZM336 88H314V80H328V66H336Z" fill="#F2BD2E"/></svg><svg class="pm-gfx-pearl" viewBox="0 0 420 92" preserveAspectRatio="none"><polygon points="60,72 96,30 118,46 82,88" fill="#3CE0C0" opacity="0.45"/><polygon points="154,68 188,24 208,40 174,84" fill="#FF9AD2" opacity="0.42"/><polygon points="246,74 282,28 302,44 266,90" fill="#FFE87A" opacity="0.46"/><polygon points="330,66 364,22 384,38 350,82" fill="#3CE0C0" opacity="0.42"/></svg><svg class="pm-gfx-lid" viewBox="0 0 340 36" preserveAspectRatio="none"><polygon points="10,0 330,0 340,36 0,36" fill="#3CE0C0" opacity="0.34"/><polygon points="40,0 300,0 314,18 26,18" fill="#FFE87A" opacity="0.54"/></svg><i class="pm-gfx-sweep pm-sw-fast">${R}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-h1">${z(`#3CE0C0`)}</i><i class="pm-sp pm-sp-h2">${z(`#FFE87A`)}</i><i class="pm-sp pm-sp-h3">${z(`#FF9AD2`)}</i><i class="pm-sp pm-sp-h4">${z(`#FFFFFF`)}</i></div>`}if(e===10){return`<div class="pm-gfx" aria-hidden="true"><svg class="pm-gfx-spot pm-sl" viewBox="0 0 120 120" preserveAspectRatio="none"><polygon points="44,0 76,0 118,120 2,120" fill="#FFF6B3" opacity="0.38"/><polygon points="52,0 68,0 88,120 32,120" fill="#FFFFFF" opacity="0.34"/></svg><svg class="pm-gfx-spot pm-sr" viewBox="0 0 120 120" preserveAspectRatio="none"><polygon points="44,0 76,0 118,120 2,120" fill="#8CFFEE" opacity="0.34"/><polygon points="52,0 68,0 88,120 32,120" fill="#FFFFFF" opacity="0.3"/></svg><i class="pm-gflake pm-gf1"></i><i class="pm-gflake pm-gf2"></i><i class="pm-gflake pm-gf3"></i><i class="pm-gflake pm-gf4"></i><i class="pm-gflake pm-gf5"></i><i class="pm-gfx-sweep pm-sw-fast">${R}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-n1">${z(`#FFCC29`)}</i><i class="pm-sp pm-sp-n2">${z(`#FFFFFF`)}</i><i class="pm-sp pm-sp-n3">${z(`#6CE8CE`)}</i><i class="pm-sp pm-sp-n4">${z(`#FFF4A3`)}</i></div>`}return`<div class="pm-gfx" aria-hidden="true"><div class="pm-gfx-world">${rn}</div><svg class="pm-gfx-bg" viewBox="0 0 340 106" preserveAspectRatio="none"><ellipse cx="78" cy="53" rx="92" ry="30" transform="rotate(-14 78 53)" fill="none" stroke="#FFD426" stroke-width="3" opacity="0.72"/><ellipse cx="220" cy="54" rx="116" ry="34" transform="rotate(11 220 54)" fill="none" stroke="#1CB8FF" stroke-width="2.8" opacity="0.62"/><polygon points="0,0 340,0 340,12 0,12" fill="#FFD426" opacity="0.28"/><polygon points="0,94 340,94 340,106 0,106" fill="#1CB8FF" opacity="0.3"/></svg><i class="pm-gfx-sweep pm-sw-turbo">${L}</i><i class="pm-gfx-sweep pm-sw-turbo2">${R}</i></div><div class="pm-gsparks" aria-hidden="true"><i class="pm-sp pm-sp-w1">${z(`#FFD426`)}</i><i class="pm-sp pm-sp-w2">${z(`#1CB8FF`)}</i><i class="pm-sp pm-sp-w3">${z(`#FF5AA6`)}</i><i class="pm-sp pm-sp-w4">${z(`#FFFFFF`)}</i><i class="pm-sp pm-sp-w5">${z(`#1DD9A0`)}</i><i class="pm-sp pm-sp-w6">${z(`#FFE66D`)}</i></div>`};const on=(e,t,n={})=>`<${n.tag||`button`} ${n.tag?``:`type="button"`} class="pm-tik ${n.cls||``}" data-tg="${lt[e]}" ${n.attr||``}>
    <span class="pm-tik-pic">${i()?i().slot(e,itemImg(n.slot||0,e),{size:n.size||78,tag:x(e),shine:true}):`<img src="${itemImg(n.slot||0,e)}" alt="">`}</span>
    <div class="pm-tik-body">${t}</div>
    ${n.tag?``:`<span class="pm-tik-go">${it}</span>`}
  </${n.tag||`button`}>`;const B=(e,t,n)=>`<span class="pm-gain ${n?`hi`:``}">${e?`<img src="${e}" alt="">`:``}${t}</span>`;const V=e=>`<span class="pm-gpip" style="${st[e]||``}">${l(x(e))}</span>`;const H=e=>TM.list.includes(e);const sn=e=>TM.left(e)/6e4;const cn=e=>D8.tickets.filter(t=>e.use[t.id]>0);const ln=(e,t)=>Math.floor(t-sn(e));const un=(e,t,n,i)=>{const a=ln(e,t);if(TM.gem(e)===0)return ask2(`지금은 무료예요`,`${_}분 이하로 남아서 그냥 끝낼 수 있어요. 그래도 ${r.eul(n)} 쓸까요?`,`쓰기`,i);if(a>=1)return ask2(`${r.i(mm(a))} 남아서 버려져요`,`남은 시간은 ${se(TM.left(e))}, ${r.eun(n)} ${mm(t)}짜리예요.`,`그래도 쓰기`,i);i()};const dn=e=>{const t=NX(),n=S.mach;return e.kind===`mach`&&t&&n.lit+1<t.bulbs&&n.paid<=n.lit+1&&S.gold<bulbGold()?`다음 전구에 넣을 골드가 ${p(bulbGold()-S.gold)} 모자라요. 지금 끝내도 골드를 모으는 동안 멈춰요.`:``};const U=(e,t=`orange`)=>window.KIT?.toast?KIT.toast(e,t,{overModal:true}):toast(e);const er=e=>{if(e){c(`no`,`sell`);U(e,`coral`)}return!e};const W={s:null,lv:1,page:0,inner:0,slot:0,ended:false,lock:false,one:null,joke:0,sig:``,sc:{},d:null,grp:-1,up:0};const G=()=>!!(W.s&&W.s.el.isConnected&&SY===W.s);const tr=()=>[NX()?.joke,...CONTENT.wait?.machine||CONTENT.wait?.enhance||[`설명서를 거꾸로 들고 읽는 중`,`나사가 하나 남았습니다. 못 본 척하는 중`,`전원 단추에 붙은 비닐을 떼는 중`]].filter(Boolean);const nr=()=>{const e=tr();return e[W.joke%e.length]};const K=()=>{const e=S.mach,t=$(`#bM`),n=$(`#mach`);if(!t||!n)return;let r=t.querySelector(`.mc-tag`);if(!r){t.insertAdjacentHTML(`beforeend`,`<span class="mc-tag"></span>`);r=t.querySelector(`.mc-tag`)}const i=e.ready||S.mc.gift>=0;t.classList.toggle(`mc-go`,i);const a=e.ready?`다 됐어요`:`선물 있음`;if(r.textContent!==a)r.textContent=a;n.classList.toggle(`mc-shk`,e.ready);const o=n.querySelector(`img`),s=machPic(WORK.step());if(o&&o.getAttribute(`src`)!==s)o.src=s};const rr=()=>{const e=machT(),t=S.mach,n=e&&TM.fit(e);return[WORK.step(),t.lit,t.paid,t.ready,e?.id,ae(),S.mc.gift,TM.ads,e?[TM.gem(e),S.gem>=TM.gem(e),n.full,TM.gemUsed,Object.values(S.tk).join(`.`)].join(`/`):``].join()};const ir=e=>{const t=TM.gem(e)===0,n=TM.fit(e);const r=(e,n,r,i,a,o=``)=>`<button type="button" class="pm-tk ${o} ${i&&!t?``:`z`}" ${e} aria-label="${l(a)}, ${i}개 남음"><u>${i}</u>${n}<b>−${r}</b></button>`;return`<div class="pm-tks mg-tks">${D8.tickets.map((e,i)=>r(`data-tk="${e.id}"`,`<img src="cut/ui/items-1/${i+1}.webp" alt="">`,mm(e.min),S.tk[e.id]||0,e.name,!t&&n.use[e.id]>0?`sel`:``)).join(``)}${r(`data-ad="1"`,rt,mm(D8.adCut),TM.ads,`광고 보기`,`ad`)}</div>`};const ar=(e,t,n)=>{act(e,`[data-free]`,()=>{if(TM.gem(t)===0)er(TM.buy(t));else U(`${se(TM.left(t)-_*6e4)} 뒤부터 무료로 끝낼 수 있어요.`)});act(e,`[data-tk]`,(e,i)=>{const a=D8.tickets.find(t=>t.id===e.tk);if(!S.tk[a.id])return U(`${r.i(a.name)} 아직 없어요<br><span>${a.getBy.split(/\. 유료|\. 돈/)[0].split(`,`).slice(0,2).join(`,`)}</span>`);un(t,a.min,a.name,()=>{if(er(H(t)?TM.ticket(t,a.id):`이미 끝났어요.`))n.bump(a.min,i,r.mt(a.id,38))})});act(e,`[data-fit]`,(e,i)=>{const a=TM.fit(t),o=cn(a).map(e=>`${e.name} ${a.use[e.id]}장`).join(`, `);if(!o)return;ask2(a.full?`이만큼 쓰면 끝나요`:WORD2(`가진 단축권을 모두 쓸까요?`),`${o}${a.full?`<br>${a.waste>=1?`${mm(a.waste)}은 남아서 버려져요.`:`버려지는 시간이 없어요.`}`:`<br>다 써도 ${mm(a.rest+_)} 남아요.`}`,`쓰기`,()=>{if(!H(t))return U(`이미 끝났어요.`);const e=sn(t),o=r.mt(cn(a)[0].id,38);TM.useFit(t);n.bump(e-(H(t)?sn(t):0),i,o)})});act(e,`[data-ad]`,(e,r)=>{if(TM.gem(t)===0)return U(`지금은 광고 없이도 무료로 끝낼 수 있어요.`);if(!TM.ads)return U(`오늘 광고는 다 봤어요. 내일 다시 채워져요.`);un(t,D8.adCut,`광고`,()=>FAKEAD(()=>{if(er(H(t)?TM.ad(t):`그사이에 저절로 끝났어요. 광고 횟수는 줄지 않았어요.`))n.bump(D8.adCut,null,rt)}))});act(e,`[data-gem]`,()=>{const e=TM.gem(t),n=D8.gemDayMax-TM.gemUsed;if(!e)return U(`지금은 무료로 끝낼 수 있어요.`);if(e>n||S.gem<e)return er(TM.buy(t));const i=dn(t);ask2(`다이아 ${p(e)}개를 쓸까요?`,`남은 ${r.eul(se(TM.left(t)))} 바로 끝내요.<br>가진 다이아 ${p(S.gem)}개, 오늘 ${p(n)}개까지 쓸 수 있어요.${TM.fit(t).full?WORD2(`<br><b class="mg-hl">가진 단축권만으로도 끝낼 수 있어요.</b>`):``}${i?`<br><b class="mg-hl">${i}</b>`:``}`,`다이아 ${p(e)}개 쓰기`,()=>{if(!H(t))return U(`이미 끝났어요. 다이아는 쓰지 않았어요.`);if(er(TM.buy(t)))c(`gems`,`coin`)})})};const or=e=>{const t=TM.gem(e);if(!t)return`<button type="button" class="l-btn big mint go" data-free="1">무료로 바로 끝내기</button>`;const n=TM.fit(e),r=cn(n).length,i=D8.tickets.reduce((e,t)=>e+t.min*(n.use[t.id]||0),0);const a=t>D8.gemDayMax-TM.gemUsed?`오늘 한도 넘음`:S.gem<t?`다이아가 모자라요`:``;const o=r?`<button type="button" class="l-btn big go" data-fit="1">${n.full?WORD2(`단축권으로 끝내기`):WORD2(`단축권 쓰기<small>−${mm(i)}</small>`)}</button>`:TM.ads?`<button type="button" class="l-btn big go" data-ad="2">광고 보고 ${mm(D8.adCut)} 줄이기</button>`:``;return`<button type="button" class="l-btn sm ${a?`off`:`white`} pm-sub-cta" data-gem="1"><span class="mg-gp"><img src="${Q}p/gem.webp" alt="" style="width:16px;height:16px">${p(t)}</span><small>${a||`바로 끝내기`}</small></button>${o}`};const sr=[()=>[[WORD2(`기계 단계를 올리면`),WORD2(`높은 등급이 더 자주 나오고, 정해진 단계마다 새 등급이 처음 나와요. 확률은 기계 단계로만 바뀌어요.`)],[`전구는 무엇인가요?`,`한 단계를 여러 개로 나눈 것이에요. 골드를 넣으면 하나씩 켜지고, 다 켜지면 등급업을 할 수 있어요. 미리 넣어 두면 차례로 저절로 켜져요.`],[WORD2(`받는 캡슐`),`전구 하나에 3개, 단계가 오르면 새 단계의 두 배만큼 받아요.`],[`시간 줄이기`,WORD2(`단축권, 광고(하루 ${D8.adMax}번, 한 번에 ${mm(D8.adCut)}), 다이아로 줄여요. 다이아 1개에 ${mm(1/D8.gemPerMin)}, 하루 ${D8.gemDayMax}개까지예요. ${_}분 이하로 남으면 무료로 끝나요.`)],[`기다리지 않아도 돼요`,`기다리는 동안에도 계속 뽑고 싸울 수 있어요. 게임을 꺼 두어도 시간이 가요.`]],()=>[[`확률은 언제 바뀌나요?`,WORD2(`기계 단계가 오를 때만 바뀌어요. 시간대, 접속 횟수, 광고, 결제로는 바뀌지 않아요.`)],[`꼭 나오는 횟수`,`정해진 횟수 안에 그 등급 이상이 한 번도 안 나오면 마지막 한 번은 꼭 나와요. 나오면 0부터 다시 세요. 합치기와 선물은 세지 않아요.`],[`표와 확률 미리보기는 무엇이 다른가요?`,`이 표는 한 번 뽑을 때의 기본 확률이에요. 확률 미리보기는 꼭 나오는 횟수까지 더한 실제 확률과 물건 하나하나의 확률을 보여 줘요.`]],()=>[[`세기는 무엇인가요?`,`같은 레벨의 F 등급 별 하나와 견준 값이에요. 별이 하나 오를 때마다 그 등급 세기의 `+Math.round(D8.starPct*100)+`%씩 더 세져요.`],[`글자가 먼저예요`,`장비 레벨이 같으면 위 등급 별 하나가 아래 등급 별 가득보다 세요.`],[`어떻게 올리나요?`,`기계에서 뽑거나, 작업실에서 같은 것 두 개를 합쳐요. 별이 가득 차면 재료를 내고 다음 등급으로 올려요.`]]];const cr=()=>{const e=NX(),n=S.mach,r=machT(),i=e?e.bulbs:0;const a=e&&machLook(e.level)!==machLook(WORK.step());const o=!!(r&&e&&e.bulbs-n.lit>1);const s=i?Array.from({length:i},(e,t)=>{const a=n.ready||t<n.lit?3:r&&t===n.lit?2:t<n.paid?1:0;const o=i>1?t/(i-1)*2-1:0;const s=Math.round((1-o*o)*6);return`<button type="button" class="pm-bulb mg-b mg-b${a}" data-b="${t}" style="--drop:${s}px" aria-label="${t+1}번째 전구, ${[`비었음`,`차례를 기다림`,`켜지는 중`,`켜짐`][a]}">${tt(a,r?TM.pct(r)/100:0,`a`+t)}</button>`}).join(``):``;const c=[2,2,1,1,5,5,6,6][machLook(e?e.level:WORK.step())]||1;return`<div class="pm-booth pl${c} ${n.ready?`rdy`:``} ${r?`wait`:``} ${o?`wait-nb`:``}">
      ${i?`<svg class="pm-wire" viewBox="0 0 388 24" preserveAspectRatio="none" aria-hidden="true"><path d="M-4 4Q194 22 392 4" fill="none" stroke="${t}" stroke-width="3.4"/></svg><div class="pm-bulbs">${s}</div>`:``}
      <div class="pm-stage ${e?``:`one`}">
        <div class="pm-mcol">
          ${e?``:`<img class="pm-boom" src="${Q}boom.svg" alt="">`}
          <button type="button" class="pm-mbtn mg-m0" data-mac="1" aria-label="내 기계"><img src="${machPic(WORK.step())}" alt=""></button>
          <span class="pm-plate-tag mg-pl a"><b>${WORK.step()}단계</b><small>${C(WORK.step())}</small></span>
        </div>
        ${e?`<div class="pm-arrow-box">${nt}</div>
        <div class="pm-mcol next mg-m1">
          <img class="pm-boom" src="${Q}boom.svg" alt="">
          <img class="pm-mimg" src="${machPic(e.level)}" alt="">
          ${a?`<span class="l-tape coral pm-new-tag">새 모습!</span>`:``}
          <span class="pm-podium mg-pl b"><b>${e.level}단계</b><small>${C(e.level)}</small></span>
        </div>`:``}
      </div>
    </div>`};const lr=()=>{const e=NX();if(!e){const e=w(WORK.step());return on(e,`<h3 class="pm-tik-t">모든 등급이 열려 있어요</h3><div class="pm-gains">${B(``,`${gname(e)} ${pct(ML().odds[e])}`,1)}${B(`${Q}i-cap3.svg`,`한 번에 ${multi()}개`)}</div>`,{attr:`data-tt="${e}"`})}const t=ee(e.level),n=t>=0?t:w(e.level);const r=window.AUTO?.steps?.find?.(t=>t.lv===e.level);const i=!!(r&&e.level===2);const a=E(e.level)>E(WORK.step());const o=i?t>=0?`자동 뽑기 · ${gname(n)}${n<9?` 등급`:``} 열림!`:`자동 뽑기 처음 열림!`:t>=0?`${gname(n)}${n<9?` 등급`:``} 처음 열림!`:a?`한 번에 ${E(e.level)}개 · ${gname(n)} <em>${k(ML().odds[n],e.odds[n])}</em>`:`${gname(n)} 확률 <em>${k(ML().odds[n],e.odds[n])}</em>`;const s=e.gift>=0?B(itemImg(0,e.gift),`${x(e.gift)} 장비 1개`,1):a?B(``,`한 번에 ${E(e.level)}개 뽑기`,1):B(``,`${pct(ML().odds[n])} → ${pct(e.odds[n])}`,1);const c=(a&&e.gift>=0?B(``,`한 번에 ${E(e.level)}개`,1):``)+(e.pity&&(!ML().pity||e.pity.grade!==ML().pity.grade)?B(``,`${p(e.pity.every)}번 안에 ${x(e.pity.grade)} 이상`):``);return`<div class="pm-prize"><span class="l-tape pm-prize-k">${e.level}단계가 되면</span>
      ${on(n,`<h3 class="pm-tik-t">${o}</h3><div class="pm-gains">${s}${B(`${Q}i-cap3.svg`,WORD2(`캡슐 ${ie(e)}개`))}${c}</div>`,{attr:`data-tt="${n}"`,cls:`big`})}</div>`};const ur=()=>{const e=NX(),t=S.mach,n=machT();if(!e){return`<div class="pm-meter ready mg-tm">
        <div class="pm-meter-top"><span class="pm-meter-lbl">${F}회장 황금 기계</span><span class="pm-meter-eta">${g} / ${g} 단계</span></div>
        <div class="pm-meter-main"><b class="pm-time-big">전 등급 개방 완료</b></div>
        <q class="pm-joke">준공식 리본도 잘랐습니다. 이제 마음껏 뽑으세요!</q>
      </div>`}if(t.ready){return WORD2(`<div class="pm-meter ready mg-tm">
        <div class="pm-meter-top"><span class="pm-meter-lbl">${F}전구 ${e.bulbs}/${e.bulbs} 완료</span><span class="pm-meter-eta">기다리는 동안 캡슐 ${3*e.bulbs}개를 받았어요</span></div>
        <div class="pm-meter-main"><b class="pm-time-big">다 켜졌어요!</b></div>
        <div class="pm-bar-wrap"><div class="pm-bar"><i style="--p:1"></i></div></div>
      </div>`)}const r=e.bulbs-t.paid,i=bulbGold(),a=ae();if(!n){const n=e.bulbs-t.lit,o=!a&&r;const s=f(S.gold/Math.max(1,i),0,1);return`<div class="pm-meter mg-tm">
        <div class="pm-meter-top"><span class="pm-meter-lbl">${F}${n>1?`전구 ${n}개가 다 켜지는 시간`:`전구가 켜지는 시간`}</span><span class="pm-meter-eta">${e.bulbs>1?`전구당 ${mm(bulbMin())}`:``}</span></div>
        <div class="pm-meter-main"><b class="pm-time-big">${P(n*bulbMin()*6e4).replace(/(^| )0<i>(시간|분|초)<\/i>/g,``)}</b><span class="pm-chip ${a?`hi`:``}"><img src="${Q}p/coin.webp" alt="">${p(i)} / 개</span></div>
        ${o?`<div class="pm-bar-wrap"><div class="pm-bar"><i style="--p:${s.toFixed(4)}"></i></div></div><div class="pm-gold-line"><span><img src="${Q}p/coin.webp" alt=""><b id="mgGold">${p(S.gold)}</b> / ${p(i)}</span><small>${window.PDAY?.on?`한 주를 마치면 모여요`:`싸우면 저절로 모여요`}</small></div>`:`<q class="pm-joke">${e.bulbs>1?`넣어 둔 전구는 차례로 저절로 켜져요`:`기다리는 동안에도 계속 뽑고 싸울 수 있어요`}</q>`}
      </div>`}const o=TM.gem(n)===0,s=f(TM.pct(n)/100,0,1),c=dn(n);const u=n.end+(e.bulbs-t.lit-1)*bulbMin()*6e4,d=e.bulbs-t.lit>1;const m=a?`<button type="button" class="l-btn sm yellow pm-nb-btn" data-pay="${a}" aria-label="전구 ${a}개 더 넣기"><img src="${Q}p/coin.webp" alt="">${p(i*a)}</button>`:r?`<small>골드 <b id="mgNeed">${p(Math.max(1,i-S.gold))}</b> 부족</small>`:``;return`<div class="pm-meter wait ${o?`ready`:``} ${d?`wait-nb`:``} mg-tm">
        <div class="pm-meter-top"><span class="pm-meter-lbl">${F}${e.bulbs>1?`${e.bulbs}개 중 ${t.lit+1}번째 전구 켜는 중`:`전구 켜는 중`}</span><span class="pm-meter-eta" id="mcEnd">${N(n.end)}에 켜져요</span></div>
        <div class="pm-meter-main"><b class="pm-time-big mg-tb" id="mcLeft">${P(TM.left(n))}</b><div class="pm-bar-wrap"><div class="pm-bar"><i style="--p:${s.toFixed(4)}"></i></div></div></div>
        ${o?``:`${ir(n)}${d?``:`<q class="pm-joke" id="mcJoke">${l(nr())}</q>`}`}
      </div>
      ${c?`<div class="pm-warn"><b>!</b><span>${c}</span></div>`:``}
      ${o?WORD2(`<div class="pm-free-stage">
        <div class="pm-free-scene">
          <span class="pm-free-bubble">꿀꺽! 다 왔어요</span>
          <img class="pm-free-mac" src="${machPic(WORK.step())}" alt="">
          <img class="pm-free-cup" src="cut/ui/items-1/2.webp" alt="아이스 아메리카노">
        </div>
        <b class="pm-free-cap">단축권 없이 지금 무료로 끝낼 수 있어요!</b>
      </div>`):``}
      ${d?`<div class="pm-nb mg-nb">${tt(r?0:1)}<p>${a?`전구 ${a}개 더 넣기`:r?`전구가 더 필요해요`:`남은 전구도 다 넣었어요`}<b>${N(u)}에 모두 켜져요</b></p>${m}</div>`:``}`};const dr=()=>{const e=window.AUTO;const t=e?.steps?.length?e.steps:ut;const n=[];for(const e of t)if(!n.some(t=>t.n===e.n))n.push(e);const r=e?.stepAt?e.stepAt(WORK.step()):t.filter(e=>e.lv<=WORK.step()).at(-1)||t[0];const i=e?.nextStep?e.nextStep(WORK.step()):t.find(e=>e.lv>WORK.step())||null;const a=n.find(e=>e.lv>WORK.step())||null;const o=a?n.indexOf(a):n.length-1;const s=n.findLastIndex(e=>e.lv<=WORK.step());const c=e?.machineHint?e.machineHint():``;const u=c.match(/<h4>(.*?)<\/h4>/)?.[1]?.replace(/<[^>]+>/g,``).trim();const d=c.match(/<p>(.*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g,``).trim();const f=u?/개$/.test(u)?`${u} 뽑기`:u:i?i.lv===2?`2단계가 되면 자동 뽑기 열림`:`${i.lv}단계가 되면 한 번에 ${i.n}개 뽑기`:`최고! 한 번에 ${r.n}개 뽑기`;const p=i?.lv===2&&a?`${a.lv}단계엔 한 번에 ${a.n}개 · 지금 직접 1개`:d||(i?`지금 x${r.n} → 다음 x${i.n} · ${i.lv-WORK.step()}단계만 더!`:`모든 단계 열림 · 자동 설정 보기`);const m=n.map((e,t)=>t===o?`1.62fr`:`1fr`).join(` `);const h=[28,34,40,46,52,58];return`<button type="button" class="pm-stairs" data-auto-open="1" aria-label="${l(f)}, 자동 설정 열기">
      <div class="pm-st-hd">
        <span class="pm-st-ico"><img src="${Q}i-cap3.svg" alt=""><b>×${a?a.n:r.n}</b></span>
        <div class="pm-st-tx">
          <span class="pm-st-k">${i?i.lv===2?`다음 단계 · 자동`:`다음 계단 · ${i.lv-WORK.step()}단계만 더!`:`한 번에 뽑는 개수`}</span>
          <h3>${l(f)}</h3>
          <p>${l(p)}</p>
        </div>
        <span class="pm-st-go">${it}</span>
      </div>
      <div class="pm-st-grid" style="grid-template-columns:${m}">
        ${n.map((e,t)=>{const r=!!a&&t===o;const i=t===s;const c=e.lv<=WORK.step();const l=r?`nx`:i?`now`:c?`ok`:`lk`;const u=(h[t]||56)+(r?10:0);return`<div class="pm-st-col ${l}">
            <span class="pm-st-tag">${r?`다음!`:i?`지금`:!a&&t===n.length-1?`최고`:``}</span>
            <span class="pm-st-bar" style="--sh:${u}px"><b>${e.n}개</b></span>
            <small class="pm-st-lv">${`${e.lv}단계`}</small>
          </div>`}).join(``)}
      </div>
    </button>`};const ei=(e,t,n)=>{const r=n>0&&!t,i=n>t,a=n!=null&&n<t,o=e=>e>0?pct(e):`안 나옴`;return`<button type="button" class="pm-or-row mg-or mc-od ${r?`pm-new`:``}" data-tt="${e}">
      <h4 style="${st[e]||``}">${l(gname(e))}</h4>
      ${n==null?`<b class="n">${o(t)}</b>`:`<span>${o(t)}</span>${I}<b class="${i?`up`:a?`dn`:``}">${o(n)}</b>`}
    </button>`};const ti=()=>{const e=NX(),t=ML().odds,n=i();const r=S.mc.gift>=0?`<button type="button" class="pm-gift-bar" data-gift="1">${n?n.slot(S.mc.gift,itemImg(0,S.mc.gift),{size:50,tag:false}):``}<div><h3>아직 안 고른 선물이 있어요</h3><p>${gname(S.mc.gift)} 장비 1개, 부위를 골라 주세요</p></div><span class="pm-go-ico">${it}</span></button>`:``;const a=[...new Set([...LOOKS,...y.map(opened).filter(e=>e>=LOOKS[1])])].sort((e,t)=>e-t);const o=a.findLastIndex(e=>e<=WORK.step());const s=WORD2(`<div class="pm-sec-hd"><span class="l-tape orange">기계 8단계 변신</span><span>새 모습이 되면 새 등급</span></div>
      <div class="pm-road mg-pa" data-keep="road">${a.map((e,t)=>{const n=y.filter(n=>opened(n)>=e&&opened(n)<(a[t+1]||99));return`<button type="button" class="${t===o?`me`:t<o?`ok`:``}" data-tt="${n.at(-1)}"><img src="${machPic(e)}" alt=""><b>${t===o?`지금`:`${e}단계`}</b><small>${LOOKS.includes(e)?C(e):`하나 더`}</small><i>${n.map(V).join(``)}</i></button>`}).join(``)}</div>`);const c=e?(()=>{const n=y.filter(n=>t[n]!==e.odds[n]).reverse();const r=et(e.level).filter(e=>![`n`,`u`,`e`].includes(e.k));const i=WORD2(`<div class="pm-gifts-grid">
            ${e.gift>=0?`<div class="pm-gift-card"><img src="${itemImg(0,e.gift)}" alt=""><p><b>${x(e.gift)} 장비 1개</b>부위를 골라 받아요</p></div>`:``}
            <div class="pm-gift-card"><img src="${Q}i-cap3.svg" alt=""><p><b>캡슐 ${ie(e)}개</b>올리는 동안 모두</p></div>
            ${r.slice(0,2).map(t=>`<div class="pm-gift-card"><img src="${t.k===`p`?itemImg(0,e.pity.grade):Q+`i-cap2.svg`}" alt=""><p><b>${l(t.a||t.s)}</b>${l(t.b||``)}</p></div>`).join(``)}
          </div>`);return`<div class="pm-sec-hd"><span class="l-tape">${e.level}단계가 되면</span><span>확률과 혜택 변화</span></div>${i}${n.slice(0,5).map(n=>ei(n,t[n],e.odds[n])).join(``)}`})():`<div class="pm-sec-hd"><span class="l-tape">지금 나오는 등급</span></div>${y.filter(e=>t[e]>0).reverse().map(e=>ei(e,t[e])).join(``)}`;const u=`<div class="pm-jump-pair">
      <button type="button" class="l-btn sm white" data-go="1">확률표 보기</button>
      <button type="button" class="l-btn sm yellow" data-odds-open="1">물건마다 확률</button>
    </div>`;const d=dr();return`${r}${machT()?ur()+lr()+d:lr()+ur()+d}${s}${c}${u}`};const ni=()=>{const e=NX(),t=S.mach,n=machT();if(S.mc.gift>=0)return`<button type="button" class="l-btn big go" data-gift="1">선물 고르기</button>`;if(!e)return`<button type="button" class="l-btn big mint" data-odds-open="1">확률 보기</button>`;if(t.ready)return`<button type="button" class="l-btn big mint go" data-up="1">등급업! ${e.level}단계</button>`;if(n)return or(n);const r=e.bulbs-t.paid,i=ae(),a=bulbGold();if(!i)return`<button type="button" class="l-btn sm off pm-sub-cta" data-pay="1">전구 넣기<small>${p(a)} 골드</small></button><button type="button" class="l-btn big go" data-fight="1">${window.PDAY?.on?`출근해서`:`싸워서`} 골드 모으기</button>`;return`${r>1&&i>1?`<button type="button" class="l-btn sm white pm-sub-cta" data-pay="1">1개만<small>${p(a)} 골드</small></button>`:``}<button type="button" class="l-btn big go" data-pay="${i}">${r>1?`전구 ${i}개 넣기`:`전구 넣기`}<span class="pm-cta-cost"><img src="${Q}p/coin.webp" alt="">${p(a*i)}</span></button>`};const ri=[`지금과 다음`,`${g}단계 표`,`장비 하나`,`합치기`];const ii=()=>{const e=W.lv;const t=`<div class="pm-subseg">${ri.map((e,t)=>`<button type="button" data-page="${t}" class="${t===W.page?`on`:``}">${e}</button>`).join(``)}</div>`;const n=W.page===0||W.page===2?`<div class="pm-lv-dial mg-lv">
      <button type="button" class="l-btn sm white" data-l="-1" ${e<=1?`disabled`:``} aria-label="앞 단계">◀</button>
      <div class="pm-lv-center">
        <b>${e}단계${e<g?` → ${e+1}단계`:` (최고)`}</b>
        ${e===WORK.step()?`<small>지금 내 기계 · ${C(e)}</small>`:`<button type="button" data-l="0">내 기계는 ${WORK.step()}단계, 돌아가기</button>`}
      </div>
      <button type="button" class="l-btn sm yellow" data-l="1" ${e>=g?`disabled`:``} aria-label="다음 단계">▶</button>
    </div>`:``;return t+n};const ai=()=>{const e=W.lv,t=b(e),n=e<g?b(e+1):null,a=i();if(W.page===0){const i=y.filter(e=>t.odds[e]>0||n?.odds[e]>0).reverse();const o=y.filter(t=>!i.includes(t)&&T(t)<e);const s=y.filter(t=>!i.includes(t)&&opened(t)>e);const c=t.pity&&ce(e),d=n?.pity,m=S.pityN,g=c?Math.max(1,c.every-m):0;const _=e=>u(e).toFixed(3)+`%`;const v=e=>{const t=b(e).odds;return`<div class="pm-ribbon-row"><small>${e}단계</small><div class="pm-ribbon">${y.filter(e=>t[e]>0).map(e=>`<i style="flex:${Math.max(t[e],1.6)};background:${D8.grades[e].c1}"></i>`).join(``)}</div></div>`};return WORD2(`<div class="mg-p1" style="display:flex;flex-direction:column;gap:8px">
        <div class="pm-ribbon-box">${v(e)}${n?v(e+1):``}</div>
        ${s.length?`<button type="button" class="pm-fold ${W.lock?`open`:``}" data-lock="1">${V(s[0])}<span>${opened(s[0])}단계부터 나와요${s.length>1?`, 그 위로 ${s.length-1}등급 더`:``}</span>${s.length>1?r.ic.down:``}</button>
        ${W.lock?s.slice(1).map(e=>`<button type="button" class="pm-or-row mg-or lk" data-tt="${e}">${a?a.badge(e,{size:`sm`,locked:true}):V(e)}<h4 style="${st[e]}">${gname(e)}</h4><b class="n">${opened(e)}단계부터</b></button>`).join(``):``}`:``}
        ${i.map(e=>ei(e,t.odds[e],n?n.odds[e]:null)).join(``)}
        <div class="pm-or-row mg-or sum"><h4>합계</h4>${n?`<span>${_(t.odds)}</span>${I}<b>${_(n.odds)}</b>`:`<b class="n">${_(t.odds)}</b>`}</div>
        ${o.length?`<button type="button" class="pm-fold ${W.ended?`open`:``}" data-ended="1">${o.map(V).join(``)}<span>이제 안 나와요</span>${r.ic.down}</button>
        ${W.ended?o.map(e=>`<button type="button" class="pm-or-row mg-or lk" data-tt="${e}"><h4 style="${st[e]}">${gname(e)}</h4><b class="n">${T(e)}단계까지만</b></button>`).join(``):``}`:``}
        <section class="pm-pity-card mg-py">${c?`<h3>${p(c.every)}번 안에 ${gname(c.grade)} 이상 꼭 1개</h3>
          ${e===WORK.step()?`<div class="pm-bar-wrap"><div class="pm-bar"><i style="--p:${f(m/c.every,0,1).toFixed(4)}"></i></div></div><p><b>${p(m)}</b>번 뽑았어요. 앞으로 <b>${p(g)}번</b> 안에 꼭 나와요</p>`:`<p>${e}레벨의 규칙이에요</p>`}
          <div class="pm-pity-sure"><span>${p(c.every)}번째에 꼭 나올 때</span>${c.list.reverse().map(([e,t])=>`<div>${V(e)}<b>${t.toFixed(4)}%</b></div>`).join(``)}</div>
          ${d&&(d.grade!==c.grade||d.every!==c.every)?`<p>${e+1}단계가 되면 ${d.grade!==c.grade?`${gname(d.grade)} 이상, ${p(d.every)}번으로 바뀌어요.`:`${p(d.every)}번으로 줄어요.`} 센 횟수는 이어져요.</p>`:``}`:`<h3>꼭 나오는 횟수</h3><p>아직 없어요. ${h.findIndex(e=>e.pity)+1}단계부터 생겨요.</p>`}
        </section>
        <div class="pm-star-box"><div class="pm-sec-hd"><span class="l-tape orange">별 확률</span><span>모든 단계 동일</span></div>
          ${Object.entries(D8.starOdds).map(([e,t])=>`<div class="pm-star-row mg-so"><p>${y.filter(t=>maxQ(t)===+e).map(V).join(` `)}</p><div>${t.map((e,t)=>`<span><i>★${t+1}</i><b>${e}%</b></span>`).join(``)}</div></div>`).join(``)}
        </div>
        <div class="pm-sec-hd"><span class="l-tape">부위 ${SLOT.length}곳 동일</span><span>하나에 ${(100/SLOT.length).toFixed(3)}%</span></div>
        <div class="pm-slot12">${SLOT.map((e,t)=>`<div><img src="${itemImg(t,2)}" alt=""><small>${l(e)}</small></div>`).join(``)}</div>
        <p style="font:400 var(--pm6)/1.35 LB,JU,sans-serif;color:var(--slate3);text-align:center">기계 단계가 오를 때만 바뀌어요. 시간대·광고·결제로는 바뀌지 않아요.</p>
      </div>`)}if(W.page===1){return`<div class="pm-table-wrap mg-tw" data-keep="all"><table><tr><th>단계</th>${y.map(e=>`<th>${x(e)}</th>`).join(``)}<th>확정</th><th>골드·시간</th><th>변화</th></tr>
        ${h.map(e=>`<tr class="${e.level===WORK.step()?`me`:``}" data-lv="${e.level}"><td>${e.level}${e.level===WORK.step()?`★`:``}</td>${e.odds.map((t,n)=>`<td class="${t?opened(n)===e.level&&e.level>1?`op`:`v`:`nil`}">${t?t.toFixed(3):opened(n)>e.level?``:`끝`}</td>`).join(``)}<td>${e.pity?`${x(e.pity.grade)} ${p(e.pity.every)}`:`없음`}</td><td>${e.gold?`${p(e.gold)} · ${mm(e.minutes)}`:`처음`}</td><td>${et(e.level).map(e=>e.s).join(`, `)}</td></tr>`).join(``)}
      </table></div>`}if(W.page===2){const n=t.odds,r=y.filter(e=>n[e]>0);if(W.one==null||!r.includes(W.one))W.one=r[r.length-1];const i=W.one,o=D8.starOdds[maxQ(i)];return`<div class="pm-sls mg-sls" data-keep="slots">${SLOT.map((e,t)=>`<button type="button" class="${t===W.slot?`on`:``}" data-slot="${t}"><img src="${itemImg(t,2)}" alt=""><small>${l(e)}</small></button>`).join(``)}</div>
        <div class="pm-gchips">${r.map(e=>`<button type="button" class="${e===i?`on`:``}" data-one="${e}">${l(x(e))}</button>`).join(``)}</div>
        <div class="pm-each-hd mg-eh">${a?a.slot(i,itemImg(W.slot,i),{size:58,stars:maxQ(i),tag:x(i)}):``}<div><h3>${l(itemName(W.slot,i))}</h3><p>${gname(i)} ${l(SLOT[W.slot])} · ${e}레벨 한 번 뽑을 때</p></div></div>
        <p style="font:400 var(--pm6)/1.2 LB,JU,sans-serif;color:var(--slate3)">등급 확률 × 별 확률을 부위 ${SLOT.length}곳으로 나눈 값이에요</p>
        <div class="pm-list">${o.map((e,t)=>{const r=n[i]*e/100/SLOT.length;return`<div class="pm-er mg-er"><i>★${t+1}</i><span>${pct(n[i])} × ${e}%</span><b>${A(r)}</b><small>약 ${p(Math.round(100/r))}번에 1번</small></div>`}).join(``)}</div>
        <div class="pm-table-wrap mg-tw" data-keep="each"><table><tr><th>등급</th>${[1,2,3,4,5].map(e=>`<th>★${e}</th>`).join(``)}</tr>${[...r].reverse().map(e=>`<tr><td>${x(e)}</td>${[0,1,2,3,4].map(t=>{const r=D8.starOdds[maxQ(e)][t];return`<td>${r?A(n[e]*r/100/SLOT.length).slice(0,-1):`없음`}</td>`}).join(``)}</tr>`).join(``)}</table></div>`}const o=Math.round(D8.bigWin*100);return`<div class="pm-mo mg-mo"><div><b>0%</b><small>실패</small></div><div><b>${100-o}%</b><small>별 하나 오름</small></div><div class="w"><b>${o}%</b><small>대성공 별 두 개</small></div></div>
      ${Object.keys(D8.starOdds).map(e=>{const t=+e,n=y.filter(e=>maxQ(e)===t);return`<div class="pm-sec-hd"><span class="l-tape">별이 ${t}개까지인 등급</span><span>${n.length>4?`${x(n[0])}부터 ${x(n.at(-1))}까지`:n.map(x).join(` · `)}</span></div>
        <div class="pm-list">${Array.from({length:t-1},(e,n)=>{const r=n+1,i=r+2<=t;return`<div class="pm-mr"><span>★${r} 두 개</span>${I}<b>★${r+1} ${i?100-o:100}%</b><b class="${i?`up`:`z`}">${i?`★${r+2} ${o}%`:`대성공 없음`}</b></div>`}).join(``)}
        <div class="pm-mr"><span>★${t} 하나 + 재료</span>${I}<b class="w2">다음 등급 ★1 · 100%</b></div></div>`}).join(``)}
      <p style="font:400 var(--pm6)/1.35 LB,JU,sans-serif;color:var(--slate3)">보관한 것끼리 합치면 ${SLOT.length}곳 가운데 하나(${(100/SLOT.length).toFixed(3)}%)로 나와요. 끼운 장비는 그 자리에서 그대로 올라가요.</p>`};const oi=()=>W.page===3?`<button type="button" class="l-btn big go" data-work="0">합치러 가기</button>`:W.page===0?`<button type="button" class="l-btn big mint" data-odds-open="1" data-odds-lv="${W.lv}">물건마다 확률 보기</button>`:``;const si=[`등급`,`별 단계`,`합치는 길`,`분해`];const ci=()=>{const e=[];for(let t=NS-1;t>=0;t--)if(canStar(t)||canProm(t))e.push(t);return e};const li=()=>`<div class="pm-subseg">${si.map((e,t)=>`<button type="button" data-inner="${t}" class="${t===W.inner?`on`:``}">${e}</button>`).join(``)}</div>`;const di=()=>{const e=i();if(W.inner===0){const t=oe(),n=WORK.step(),i=t?D(t.t,t.q):0;const a=y.find(e=>opened(e)>n)??11;const o=W.grp>=0?ct[W.grp].idxs[0]:a;const s=opened(o),c=s>n,u=Math.max(0,s-n),d=b(s);const f=document.body.offsetHeight<=720;const p=[0,1,10];const m=`<div class="pm-next-inner">
        <div class="pm-next-head">
          ${e?e.badge(o,{size:f?`sm`:`md`,locked:c}):V(o)}
          <div class="pm-next-ht">
            <small>${c?u===1?`다음 단계에 바로 열림!`:`${u}단계 더 올리면 열림!`:WORD2(`기계 ${s}단계 개방 완료`)}</small>
            <b>${l(gname(o))} 등급</b>
          </div>
        </div>
        <div class="pm-next-trio">${p.map(t=>`<div class="pm-next-item">${e?e.slot(o,itemImg(t,o),{size:f?42:50,tag:false,shine:true}):``}<span>${l(SLOT[t])}</span></div>`).join(``)}</div>
        <div class="pm-chips">
          <span class="pm-chip hi">세기 ${O(D8.grades[o].power)}배</span>
          <span class="pm-chip">${c?`${s}단계 ${pct(d.odds[o])}`:`지금 ${pct(ML().odds[o])}`}</span>
          ${d.gift===o?`<span class="pm-chip hi">${x(o)} 1개 선물</span>`:``}
        </div>
      </div>`;const h=`<div class="pm-gtabs">${ct.map((e,t)=>WORD2(`<button type="button" class="pm-gtab ${W.grp===t?`on`:``}" data-grp="${t}" aria-label="${gname(e.hi)}부터 ${gname(e.lo)}까지">${V(e.hi)}<span>–</span>${V(e.lo)}</button>`)).join(``)}</div>`;const g=[52,52,54,56,58,64,72,78,84,90,96,104];const _=[42,42,44,44,46,50,54,58,62,64,68,72];const v=`<div class="pm-ld mg-ld">${[...y].reverse().map(a=>{const o=D8.grades[a],s=opened(a),c=n>=s,u=ML().odds[a],d=M(a),f=i?D(a,1)/i:0;const p=t?.t===a&&doll()?r.doll(22,22,{body:doll().body,head:doll().head,x:11,y:42,H:38},`mg-face`):``;return`<button type="button" class="mg-g g${a} ${c?``:`lk`} ${a>5?`hi`:``} ${t?.t===a?`me`:``}" style="${gv(a)};--h:${g[a]}px" data-open="${a}">
          ${an(a)}
          <span class="pm-g-pic">${e?e.slot(a,itemImg(W.slot,a),{size:_[a],tag:false,shine:a>=5}):`<img src="${itemImg(W.slot,a)}" alt="">`}</span>
          <div class="pm-g-mid"><h3>${l(o.name)}${t?.t===a?`<span class="pm-me-pill">${p}내 장비</span>`:a===11?`<span class="pm-top-pill">최고</span>`:``}</h3><p>${c?T(a)<n?`${T(a)}레벨까지 나왔어요`:pct(u):`${r.ic.lock}${s}단계부터`}${d?` · ${d}/${SLOT.length}`:``}</p></div>
          <div class="n"><b>${O(o.power)}배</b>${t?.t===a?``:f>1.05?`<em>내 것의 ${f>=10?Math.round(f):f.toFixed(1)}배</em>`:``}</div>
        </button>`}).join(``)}</div>`;const C=`<div class="pm-sec-hd"><span class="l-tape">다른 부위로 보기</span></div><div class="pm-sls mg-sls" data-keep="slots">${SLOT.map((e,t)=>`<button type="button" class="${t===W.slot?`on`:``}" data-slot="${t}"><img src="${itemImg(t,2)}" alt=""><small>${l(e)}</small></button>`).join(``)}</div>`;return`<div class="pm-next-stage">${e?e.backdrop(o,m):m}</div>${h}${v}${C}`}if(W.inner===1){const t=oe(),n=D(GN-1,maxQ(GN-1)),i=y.filter(M).length;return`<div class="pm-each-hd">${t?e?e.slot(t.t,itemImg(t.i,t.t),{size:58,stars:t.q,tag:x(t.t)}):r.cell(t.t,t.i,{q:t.q,worn:t.on}):``}<div><h3>${t?`${NS}단계 중 ${t.n+1}단계`:`아직 장비가 없어요`}</h3><p>${t?`${l(itemName(t.i,t.t))} · ${t.on?`끼는 중`:`보관함에 있어요`}`:`기계에서 첫 장비를 뽑아요`}</p></div>${t?`<button type="button" class="l-btn sm yellow" data-jump="1">내 자리</button>`:``}</div>
        <div class="pm-54 mg-54">${Array.from({length:NS},(e,n)=>{const[r]=ofStep(n);return`<i class="${t&&n===t.n?`now`:t&&n<t.n?`ok`:``}" style="${gv(r)}"></i>`}).join(``)}</div>
        <p style="font:400 var(--pm6)/1.2 LB,JU,sans-serif;color:var(--slate3)">글자가 먼저, 별이 그다음 · 얻어 본 등급 ${i} / ${GN}</p>
        <div class="pm-list">${Array.from({length:NS},(e,i)=>{const a=NS-1-i,[o,s]=ofStep(a),c=D(o,s),l=a?D(...ofStep(a-1)):0;return`<div class="pm-sr mg-sr ${t?.n===a?`here`:``}" style="${gv(o)}"><small>${a+1}</small>${V(o)}<span>${`★`.repeat(s)}</span><i><u style="transform:scaleX(${Math.max(.008,c/n).toFixed(4)})"></u></i><b>${O(c)}배</b></div>${s===1&&a?`<div class="pm-cu">${r.i(gname(o))} 되면서 +${Math.round((c/l-1)*100)}%</div>`:``}`}).join(``)}</div>`}if(W.inner===2){const e=ci();return`${r.mats()}<div class="pm-sec-hd"><span class="l-tape orange">지금 할 수 있는 것</span><span>${e.length}가지</span></div>
        ${e.length?e.slice(0,5).map(e=>{const[t,n]=ofStep(e),i=n===maxQ(t),a=Math.max(0,wornAt(e)>=0?wornAt(e):S.inv.findIndex(t=>t[e]));const o=i?t+1:t,s=i?1:n+1;return`<div class="pm-merge-row mg-pr">${r.cell(t,a,{q:n})}${I}${r.cell(o,a,{q:s})}<div><h4>${invN(e)+(wornAt(e)>=0?1:0)}개</h4><p>${r.cost(i?D8.promoteCost[t]:D8.starCost[t])}</p></div><button type="button" class="l-btn sm mint" data-mg="${e}">${i?`승급`:`합치기`}</button></div>`}).join(``):`<p style="font:400 13px/1.4 LB,JU,sans-serif;color:var(--slate3);text-align:center;padding:12px 0">${ue()?`${de()} 합칠 수 있어요`:`같은 등급, 같은 별 두 개가 모이면 여기에 나타나요`}</p>`}
        <div class="pm-sec-hd"><span class="l-tape">올라가는 길</span><span>실패 0% · 대성공 ${Math.round(D8.bigWin*100)}%</span></div>
        <div class="pm-list">${[...y].reverse().map(e=>`<div class="pm-ds-card"><div class="pm-ds-top">${V(e)}<div><h4>${gname(e)} <small>별 ${maxQ(e)}개까지</small></h4><p style="font:400 var(--pm6)/1.2 LB,JU,sans-serif;color:var(--slate3)">별마다 2개${D8.starCost[e].some(Boolean)?` + `+r.cost(D8.starCost[e]):`, 재료 없음`}${e<GN-1?WORD2(` · 승급은 기계 ${opened(e+1)}단계부터`):``}</p></div></div></div>`).join(``)}</div>`}const t=e=>e.map((e,t)=>e?`<b>${r.mt(`mat`+t,18)}${nf(e)}</b>`:``).join(``);return`${r.mats()}<p style="font:400 var(--pm6)/1.35 LB,JU,sans-serif;color:var(--slate3)">분해로 두면 뽑을 때 끼우지 않은 장비가 바로 재료가 돼요. 모으기는 보관함에 남겨 합치기에 써요.</p>
      <div class="pm-list">${[...y].reverse().map(e=>`<div class="pm-ds-card"><div class="pm-ds-top">${V(e)}<div><h4>${gname(e)}${recDis(e)?WORD2(`<u>분해 추천</u>`):``}</h4>${D8.grades[e].uniq?`<p style="font:400 var(--pm6)/1.2 LB,JU,sans-serif;color:var(--slate3)">작업실에서만 분해해요</p>`:``}</div>${D8.grades[e].uniq?``:`<div class="pm-pol-seg"><button type="button" data-pol="${e}-keep" class="${S.policy[e]!==`dis`?`on`:``}">모으기</button><button type="button" data-pol="${e}-dis" class="${S.policy[e]===`dis`?`on bad`:``}">분해</button></div>`}</div><p class="pm-ds-dq">${D8.dismantle[e].map((e,n)=>`<span>★${n+1} ${t(e)}</span>`).join(``)}</p></div>`).join(``)}</div>`};const ea=()=>{const e=oe();if(W.inner===3)return`<button type="button" class="l-btn big go" data-rec="1">알맞게 맞추기</button>`;if(W.inner===2){const e=ci().filter(canStar);return e.length?`<button type="button" class="l-btn big go" data-allm="1">한 번에 모두 합치기 (${e.length}가지)</button>`:`<button type="button" class="l-btn big off" data-none="1">${ue()?`${de()} 열려요`:`합칠 것이 없어요`}</button>`}if(!e)return`<button type="button" class="l-btn big go" data-draw="1">첫 장비 뽑으러 가기</button>`;const t=canStar(e.n)||canProm(e.n);return`<button type="button" class="l-btn big ${t?`go`:`mint`}" data-work="${e.q===maxQ(e.t)?1:0}">${t?`합치러 가기`:`작업실 보기`}</button>`};const ta=e=>{W.d=e;const t=i();return r.pop({title:()=>`${gname(W.d)} 등급`,html:()=>{const e=W.d,n=D8.grades[e],i=opened(e),a=WORK.step()>=i,o=ML().odds[e],s=NX()?.odds[e];const c=oe(),u=c?D(e,1)/D(c.t,c.q):0;const d=[[`나오는 기계`,a?T(e)<WORK.step()?`${i}~${T(e)}단계`:`지금 나와요`:`${i}단계부터 나와요`],[`지금 확률`,o?pct(o):`안 나옴`],...NX()?[[`다음 단계 확률`,s?pct(s):`안 나옴`,s>o]]:[],[`연수`,`+${D8.enhCap[e]}까지`],...S.gear.some(e=>e?.lines?.length)||n.uniq?[[`추가 능력`,n.lines?n.lines+`줄`:`없음`],...n.uniq?[[`고유 능력`,`${n.uniq}줄`]]:[]]:[]];return`<div class="pm-dt" style="${gv(e)}">
          <div class="pm-dt-pic"><img class="pm-boom" src="${Q}boom.svg" alt="">${t?t.slot(e,itemImg(W.slot,e),{size:92,tag:x(e),shine:true}):`<img src="${itemImg(W.slot,e)}" alt="">`}</div>
          <div class="pm-dt-tx"><h4 class="mg-in pm-dt-nm">${l(itemName(W.slot,e))}</h4><h3>세기 ${O(n.power)}배</h3><p>${u>1.05?`내 가장 좋은 장비의 ${u>=10?Math.round(u):u.toFixed(1)}배예요`:`F 등급 별 하나와 견준 세기예요`}</p></div>
        </div>
        <div class="pm-dt-kv">${d.map(([e,t,n])=>`<p><small>${e}</small><b class="${n?`up`:``}">${t}</b></p>`).join(``)}</div>
        <div class="pm-sec-hd"><span class="l-tape">별이 오르면</span><span>별마다 세져요</span></div>
        <div class="pm-dt-qs" style="${gv(e)}">${Array.from({length:maxQ(e)},(t,n)=>`<div><i>★${n+1}</i><span class="pm-bar"><u style="--p:${(D(e,n+1)/D(e,maxQ(e))).toFixed(4)}"></u></span><b>${O(D(e,n+1))}배</b></div>`).join(``)}</div>
        <div class="pm-sec-hd"><span class="l-tape">찾은 부위</span><span>${M(e)} / ${SLOT.length}</span></div>
        <div class="k-gr" style="--n:6">${SLOT.map((t,n)=>r.cell(e,n,{q:S.seen[n+`-`+e]||null,gone:!S.seen[n+`-`+e],on:n===W.slot,d:`data-sl="${n}"`})).join(``)}</div>`},foot:()=>`<button type="button" class="l-btn sm white pm-dt-mv" data-mv="-1" aria-label="낮은 등급" ${W.d?``:`disabled`}>◀</button><button type="button" class="l-btn sm white pm-dt-b" data-rv="${W.d}">나올 때 모습</button><button type="button" class="l-btn sm yellow pm-dt-b" data-odd="1">확률 보기</button><button type="button" class="l-btn sm white pm-dt-mv" data-mv="1" aria-label="높은 등급" ${W.d<GN-1?``:`disabled`}>▶</button>`,on:(e,t)=>{i()?.wire(e);tn(e);window.SHEETB?.machDetail?.(e,W.d);act(e,`[data-mv]`,e=>{W.d=f(W.d+ +e.mv,0,GN-1);c(`sel`,`tap`);t.re()});act(e,`[data-sl]`,e=>{W.slot=+e.sl;c(`sel`,`tap`);t.re()});act(e,`[data-rv]`,e=>reveal(+e.rv,true,W.slot));act(e,`[data-odd]`,()=>{t.close(1);W.lv=WORK.step();W.page=0;W.s?.go(1)})},off:()=>G()&&W.s.re()})};const na=[WORD2(`기계 등급업`),`기계 확률표`,`다음 열릴 등급`];const ra=[`orange`,`mint`,`orange`];function ia(e=0){$(`.sy`)?.remove();W.lv=WORK.step();W.page=0;W.inner=0;W.sc={};W.lock=false;W.ended=false;W.grp=-1;const t=typeof e===`number`?e:0;const n=document.createElement(`div`);n.className=`full pr sy k-pg mg-pg pm-pg ${m()}`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-label`,`기계`);document.body.append(n);const a=performance.now();const o={tab:t,el:n,bd:null,go(e){c(`tap`);r.top?.close(1);o.tab=e;W.sc={};if(e===2)W.up=1;o.re();const t=n.querySelector(`.pm-bd`);if(t)t.scrollTop=0},close(e){if(!n.isConnected)return;r.top?.close(1);n.remove();if(SY===o)SY=null;r.tabOn?.(2);K();ui();gear();if(!e&&S.auto&&!S.busy&&!$(`.full`))setTimeout(tap,300)},re(){if(!n.isConnected)return;const e=n.querySelector(`.pm-bd`);const t=e?e.scrollTop:0;n.className=`full pr sy k-pg mg-pg pm-pg ${m()}`;n.dataset.t=o.tab;const s=o.tab,c=NX(),l=S.mach.ready||S.mc.gift>=0;const u=na[s]||WORD2(`기계 등급업`),d=ra[s]||`orange`;const f=s===0?`<div class="pm-cap"><span class="pm-cap-lv"><i class="pm-rivet"></i>${!c?`가장 높은 단계예요`:S.mach.ready?`전구가 다 켜졌어요`:`전구 ${c.bulbs-S.mach.lit}개만 더 켜면 ${c.level}단계`}</span><span class="pm-pill"><img src="${Q}p/coin.webp" alt="">${p(S.gold)}</span></div>`:``;const h=s===0?cr():s===1?ii():li();const g=s===0?ti():s===1?ai():di();const _=s===0?ni():s===1?oi():ea();n.innerHTML=`<div class="l-cover ${d===`mint`?`pm-cm`:``}"></div>
          <i class="l-rays ${d}"></i>
          <img class="pm-bits" src="${Q}bits.svg" alt="">
          <header class="pm-top">
            <button type="button" class="pm-q" data-kq="1" aria-label="도움말">?</button>
            <h1 class="l-plate ${d}"><b class="pm-duo" data-t="${u}">${u}</b></h1>
            <div class="hd" style="display:contents"><button type="button" class="pm-x x" data-x="1" aria-label="닫기"></button></div>
          </header>
          <nav class="pm-tabs" role="tablist">
            ${[`등급업`,`확률표`,`등급표`].map((e,t)=>`<button type="button" role="tab" data-kc="${t}" class="${t===s?`on`:``}">${e}${t===0&&l?`<i class="pm-dot"></i>`:``}</button>`).join(``)}
          </nav>
          <section class="pm-cab">
            ${f}
            ${h}
            <div class="pm-bd ${s===1?`bd`:``} ${s===0&&machT()?`is-wait`:``} ${s===0&&machT()&&c&&c.bulbs-S.mach.lit>1?`has-nb`:``}">${g}</div>
          </section>
          ${_?`<footer class="pm-foot">${_}</footer>`:``}`;o.bd=n.querySelector(`.pm-bd`);if(o.bd)o.bd.scrollTop=t;W.sig=rr();r.paint(n);i()?.wire(n);i()?.observe(n);tn(n);aa(n,o,a)}};SY=o;W.s=o;r.tabOn?.(2);if(t===2)W.up=1;o.re();return o}function aa(e,t,n){e.querySelectorAll(`[data-keep]`).forEach(e=>{const t=e.dataset.keep,n=W.sc[t];if(n){e.scrollLeft=n[0];e.scrollTop=n[1]}else if(t===`all`){const t=e.querySelector(`.me`);if(t){e.scrollTop=t.offsetTop-130;const n=t.querySelector(`td.v,td.op`);if(n)e.scrollLeft=n.offsetLeft-52}}else if(t===`slots`){const t=e.children[W.slot];if(t)e.scrollLeft=t.offsetLeft-140}else if(t===`road`){const t=e.querySelector(`.me`);if(t)e.scrollLeft=t.offsetLeft-12}e.onscroll=()=>{W.sc[t]=[e.scrollLeft,e.scrollTop]}});if(W.up&&t.tab===2&&W.inner===0){W.up=0;queueMicrotask(()=>{const t=e.querySelector(`.mg-g.me`),n=e.querySelector(`.pm-bd`);if(t&&n){const e=Math.max(0,t.offsetTop+t.offsetHeight+8-n.clientHeight);const r=Math.max(0,t.offsetTop-6);const i=[...n.querySelectorAll(`.mg-g`)].find(t=>t.offsetTop-6>=e&&t.offsetTop-6<=r);n.scrollTop=i?i.offsetTop-6:e}})}e.querySelector(`[data-x="1"]`).onclick=e=>{e.stopPropagation();if(performance.now()-n<80&&e.isTrusted)return;c(`tap`);t.close()};act(e,`[data-kc]`,e=>t.go(+e.kc));act(e,`[data-kq]`,()=>{c(`tap`);r.help([`등급업`,`확률표`,`등급표`][t.tab],sr[t.tab]())});act(e,`[data-pay]`,(e,t)=>da(+e.pay,t));act(e,`[data-up]`,()=>no());act(e,`[data-fight]`,()=>{t.close();if(window.PDAY?.on)setTimeout(()=>PDAY.openTab(2),0)});act(e,`[data-draw]`,()=>{t.close(true);setTimeout(()=>window.PPC?.goDraw?.(),0)});act(e,`[data-mac]`,(e,t)=>S.mach.ready?no():sa(t));act(e,`[data-b]`,(e,t)=>eo(+e.b,t));act(e,`[data-gift]`,()=>io(S.mc.gift));act(e,`[data-open-cut]`,()=>{const e=machT();if(e)oo(e)});const i=machT();if(i&&t.tab===0)ar(e,i,{bump:(e,t,n)=>to(e,t,n)});act(e,`[data-go]`,e=>{W.lv=WORK.step();t.go(+e.go)});act(e,`[data-tt]`,e=>{c(`open`,`tap`);ta(+e.tt)});act(e,`[data-open]`,e=>{c(`open`,`tap`);ta(+e.open)});act(e,`[data-page]`,e=>{W.page=+e.page;W.sc={};c(`sel`,`tap`);t.re();if(t.bd)t.bd.scrollTop=0});act(e,`[data-inner]`,e=>{W.inner=+e.inner;W.sc={};W.up=!W.inner;c(`sel`,`tap`);t.re();if(t.bd)t.bd.scrollTop=0});act(e,`[data-l]`,e=>{W.lv=+e.l?f(W.lv+ +e.l,1,g):WORK.step();c(`sel`,`tap`);t.re()});act(e,`[data-ended]`,()=>{W.ended=!W.ended;c(`sel`,`tap`);t.re()});act(e,`[data-lock]`,()=>{W.lock=!W.lock;c(`sel`,`tap`);t.re()});act(e,`[data-lv]`,e=>{W.lv=+e.lv;W.page=0;W.sc={};c(`sel`,`tap`);t.re();if(t.bd)t.bd.scrollTop=0});act(e,`[data-one]`,e=>{W.one=+e.one;c(`sel`,`tap`);t.re()});act(e,`[data-slot]`,e=>{W.slot=+e.slot;c(`sel`,`tap`);t.re()});act(e,`[data-grp]`,n=>{W.grp=+n.grp;c(`sel`,`tap`);t.re();const r=e.querySelector(`.mg-g[data-open="${ct[W.grp].idxs[0]}"]`);if(r&&t.bd)t.bd.scrollTop=Math.max(0,r.offsetTop-8)});act(e,`[data-work]`,e=>{t.close(1);openWork(+e.work)});act(e,`[data-none]`,()=>U(ue()?`합치기는 ${de()} 열려요.`:`같은 등급, 같은 별 두 개가 모이면 합칠 수 있어요.`));act(e,`[data-mg]`,e=>{const n=mergeStep(+e.mg);if(n)oa([n],t)});act(e,`[data-allm]`,()=>{const e=[];for(let t=1;t;){t=0;for(let n=0;n<NS;n++)while(canStar(n)){e.push(mergeStep(n));t=1}}if(e.length)oa(e,t)});act(e,`[data-pol]`,e=>{const[n,r]=e.pol.split(`-`);S.policy[n]=r;c(`sel`,`tap`);t.re()});act(e,`[data-rec]`,()=>{S.policy=S.policy.map((e,t)=>recDis(t)?`dis`:`keep`);c(`wear`);U(`지금 끼운 장비에 맞게 바꿨어요.`,`mint`);t.re()});act(e,`[data-jump]`,()=>{const n=e.querySelector(`.here`),r=t.bd;if(n&&r)r.scrollTo({top:r.scrollTop+n.getBoundingClientRect().top-r.getBoundingClientRect().top-(r.clientHeight-n.offsetHeight)/2,behavior:o()?`auto`:`smooth`})})}const oa=(e,n)=>{const i=[...e].sort((e,t)=>stepOf(t.t,t.q)-stepOf(e.t,e.q))[0],a=e.filter(e=>e.big).length;n.re();gear();ui();r.result({cell:r.cell(i.t,i.i,{q:i.q,worn:i.worn}),big:i.t>=6,npc:`npc-work/3`,title:e.length>1?`${e.length}번 합쳤어요`:i.up?`${gname(i.t)} 등급이 됐어요`:i.big?`대성공! 별이 두 개 올랐어요`:`별이 하나 올랐어요`,lines:[`<b style="font:18px DH;color:${t}">${e.length>1?`가장 좋은 것은 `:``}${l(itemName(i.i,i.t))}</b>`,`${i.worn?`끼는 중`:`보관함에 넣었어요`}${e.length>1&&a?`, 대성공 ${a}번`:``}`]},()=>n.re())};const sa=e=>{c(`knock`,`tap`);s(e,[{transform:`scale(1)`},{transform:`scale(1.06,.9)`},{transform:`scale(.97,1.05)`},{transform:`scale(1)`}],{duration:240})};const ca=(e,t)=>{if(!e?.isConnected)return;const n=document.createElement(`em`);n.className=`mg-mn`;n.textContent=`−${mm(Math.max(1,Math.round(t)))}`;e.append(n);setTimeout(()=>n.remove(),900)};const la=(e,t)=>{if(!e?.isConnected)return;const n=document.createElement(`b`);n.className=`mg-wd`;n.textContent=t;e.append(n);setTimeout(()=>n.remove(),600)};const ua=(e,t,n,r,i)=>{const a=$(`.pm-pg`)||document.body;if(!a?.isConnected||!n?.isConnected){i?.();return}const o=a.getBoundingClientRect(),c=o.width/a.offsetWidth||1;const l=t.getBoundingClientRect?t.getBoundingClientRect():t,u=n.getBoundingClientRect?n.getBoundingClientRect():n;const d=document.createElement(`div`);d.className=`mg-fly`;d.innerHTML=e;const f=(l.left+l.width/2-o.left)/c,p=(l.top+l.height/2-o.top)/c;const m=(u.left+u.width/2-o.left)/c-f,h=(u.top+u.height/2-o.top)/c-p;d.style.left=f+`px`;d.style.top=p+`px`;a.append(d);s(d,[{transform:`translate(-50%,-50%) scale(.6)`},{transform:`translate(calc(-50% + ${m*.4}px),calc(-50% + ${h*.4-44}px)) scale(1.2)`,offset:.45},{transform:`translate(calc(-50% + ${m}px),calc(-50% + ${h}px)) scale(.7)`}],{duration:r,easing:`cubic-bezier(.4,0,.6,1)`}).finished.then(()=>{d.remove();if(a.isConnected)i?.()})};function da(e,t){const n=t.getBoundingClientRect(),r=S.mach.paid;let i=``;for(let t=0;t<e&&!i;t++)i=machPay();const a=S.mach.paid-r;if(!a){c(`no`,`sell`);U(i,`coral`);return}W.s?.re();ui();for(let e=0;e<a;e++){const t=W.s?.el.querySelector(`[data-b="${r+e}"]`);if(t)setTimeout(()=>{if(!t.isConnected)return;ua(`<span class="coin"></span>`,n,t,300,()=>{c(`coinin`,`coin`);if(t.isConnected)s(t,[{scale:1},{scale:1.25},{scale:1}],{duration:200})})},e*70)}}function eo(e,t){const n=S.mach,r=machT();if(n.ready)return no();if(e<n.lit||!NX())return sa(t);if(r&&e===n.lit)return oo(r);if(e<n.paid)return U(`앞 전구가 켜지면 저절로 이어서 켜져요.`);da(1,t)}function to(e,t,n){const r=W.s;if(!G()||r.tab!==0)return;const i=t?.isConnected?t.getBoundingClientRect():null;r.re();const a=r.el.querySelector(`.mg-m0`),l=r.el.querySelector(`#mcLeft`);const u=()=>{if(!G())return;c(`drink`,`coin`);if(a?.isConnected){s(a,[{transform:`scale(1)`},{transform:`scale(1.12,.86)`},{transform:`scale(1)`}],{duration:220});la(a,`꿀꺽`)}if(l?.isConnected){s(l,[{transform:`scale(1)`},{transform:`scale(1.08)`},{transform:`none`}],{duration:180});ca(l.parentElement,e)}};if(i&&a&&!o())ua(n,i,a,280,u);else u()}function no(){if(!S.mach.ready||$(`.mg-lu`))return;if(S.mc.gift>=0){U(`먼저 받은 선물부터 골라 주세요.`);return io(S.mc.gift)}const e=performance.now(),t=WORK.step(),n=b(t).odds,a=S.cap;const s=machUp(),u=WORK.step(),d=b(u).odds;const f=ee(u),p=f>=0?f:w(u);S.mc.gift=s;W.lv=u;W.sc={};const h=machLook(t)!==machLook(u);const g=document.body.offsetHeight<=720;const _=y.filter(e=>(n[e]>0||d[e]>0)&&e!==p&&n[e]!==d[e]).reverse().slice(0,g?1:2);const v=[...h?[{s:`${r.i(C(u))} 됐어요`}]:[],...et(u).filter(e=>![`n`,`e`,`u`].includes(e.k))].slice(0,2);const T=i()?.info(p)||{c1:D8.grades[p].c1,c2:D8.grades[p].c2,short:x(p),name:gname(p)};const E=[[10,14,-14],[24,9,-7],[76,9,7],[90,14,14],[7,42,-12],[20,36,-5],[80,36,5],[93,42,12],[11,72,-10],[27,83,-4],[73,83,4],[89,72,10]];const D=SLOT.map((e,t)=>{const[n,r,i]=E[t];return`<span class="pm-lu-drop" style="--x:${n}%;--y:${r}%;--rot:${i}deg;--dl:${(.12+t*.03).toFixed(2)}s;--dc:${T.c1};--dd:${T.c2}"><img src="${itemImg(t,p)}" alt=""></span>`}).join(``);const O=i();document.body.insertAdjacentHTML(`beforeend`,WORD2(`<div class="full pr mg-w mg-lu pm-lu ${h?`mc-chg`:``} ${o()?`calm`:``} ${m()}" role="dialog" aria-label="기계 등급업 완료">
      <i class="x" style="display:none"></i>
      <i class="l-rays orange"></i>
      <img class="pm-bits" src="${Q}bits.svg" alt="">
      <div class="pm-lu-top">
        <h1 class="l-plate orange pm-lu-plate"><b class="pm-duo" data-t="기계 ${u}단계!">기계 ${u}단계!</b></h1>
        <span class="l-tape orange">${h?`${C(u)} 승진 · 새 모습!`:WORD2(`${C(u)} · 기계 성장!`)}</span>
      </div>
      <div class="pm-lu-stage mg-lus">
        ${h?`<img class="pm-m-old" src="${machPic(t)}" alt="">`:``}
        <img class="pm-m-new" src="${machPic(u)}" alt="">
        <div class="pm-lu-ring" aria-hidden="true">${D}</div>
      </div>
      <div class="pm-lu-panel mg-lup">
        ${on(p,`<h3 class="pm-tik-t">${l(gname(p))} ${f>=0?`나와요!`:`<em>${k(n[p],d[p])}</em>`}</h3>
          <div class="pm-gains">${B(``,`${n[p]?`${pct(n[p])} → `:`확률 `}${pct(d[p])}`)}${s>=0?B(itemImg(0,s),`${x(s)} 장비 1개 선물`,1):``}</div>`,{tag:`div`,cls:`mg-lub big`})}
        ${_.length?`<div class="pm-lu-rows">${_.map(e=>`<div class="pm-lu-row ${d[e]<n[e]?`dn`:``}"><span>${V(e)}</span><b>${pct(n[e])} → ${pct(d[e])}</b></div>`).join(``)}</div>`:``}
        <div class="pm-lu-gains">
          <span class="pm-chip hi"><img src="${Q}i-cap3.svg" alt="">축하 캡슐 +${S.cap-a}</span>
          ${v.map(e=>`<span class="pm-chip">${l(e.s)}</span>`).join(``)}
        </div>
        <div class="pm-lu-foot mg-lf">
          ${s>=0?`<button type="button" class="l-btn big mint" data-g="1">${x(s)} 선물 상자 열기</button>`:WORD2(`<button type="button" class="l-btn sm white pm-lu-sub" data-ok="1">기계 화면</button><button type="button" class="l-btn big mint" data-tap="1">뽑으러 가기</button>`)}
        </div>
      </div>
    </div>`));const A=$(`.mg-lu`);i()?.wire(A);tn(A);c(`machup`,`rare`);const j=[];if(!o()){j.push(setTimeout(()=>{if(A.isConnected)c(`stamp`,`crit`)},260));if(f>=0)try{SND.sting(`promo`)}catch{}j.push(setTimeout(()=>{if(A.isConnected)c(`g`+p,`crit`)},520))}const te=()=>{if(G())W.s.re();else{ui();gear()}K()};const ne=()=>{if(G())W.s.close(true);else{ui();gear();K()}setTimeout(()=>window.PPC?.goDraw?.(),0)};A.onclick=t=>{const n=t.target.classList.contains(`x`);if(!n&&performance.now()-e<450)return;const r=t.target.closest(`[data-g],[data-ok],[data-tap]`);if(n){j.forEach(clearTimeout);A.remove();return te()}if(!r){if(!A.classList.contains(`mc-skip`)){j.forEach(clearTimeout);A.classList.add(`mc-skip`)}return}j.forEach(clearTimeout);if(r.dataset.g){io(s);setTimeout(()=>A.remove(),180)}else{A.remove();r.dataset.tap?ne():te()}}}const ro=(e,t)=>{const n=S.gear[e],r=itemP(t,S.lv,1);if(n&&r<=n.p)return{i:e,d:0,o:n};return{i:e,d:ST.power({i:e,g:{t,q:1,l:S.lv,p:r,lines:n?.lines||[]}})-power(),o:n}};function io(e){if(e<0||$(`.mg-gf`))return;const t=()=>{if(G())W.s.re();else{ui();gear()}K()};const n=()=>{if(G())W.s.close(true);else{ui();gear();K()}setTimeout(()=>window.PPC?.goDraw?.(),0)};document.body.insertAdjacentHTML(`beforeend`,`<div class="full pr mg-w mg-gf pm-gf ${m()}" role="dialog" aria-label="축하 선물">
      <i class="x" style="display:none"></i>
      <i class="l-rays orange"></i>
      <img class="pm-bits" src="${Q}bits.svg" alt="">
      <div class="pm-gf-wrap">
        <div class="pm-top"><h1 class="l-plate orange"><b class="pm-duo" data-t="축하 선물!">축하 선물!</b></h1></div>
        <button type="button" class="pm-gf-box mg-box" aria-label="상자 열기"><img class="pm-boom" src="${Q}boom.svg" alt=""><img class="who" src="cut/ui/npc-shop/2.webp" alt=""><b class="l-tape coral">${l(gname(e))} 장비 1개</b></button>
        <p class="pm-gf-say">${(()=>{const e=window.GEARBRIDGE&&window.GEAR?.openSlots?GEAR.openSlots(GEARBRIDGE.state):null;return e&&e.length<SLOT.length?`열린 ${e.length}곳 가운데 하나를 골라요`:`열두 가지 가운데 하나를 골라요`})()}</p>
        <div class="pm-gf-12strip">${SLOT.map((t,n)=>`<img src="${itemImg(n,e)}" alt="">`).join(``)}</div>
        <div class="pm-lu-foot mg-lf"><button type="button" class="l-btn big go">상자 열기</button></div>
      </div>
    </div>`);const r=$(`.mg-gf`);c(`boxshake`,`wear`);let i=false;const a=performance.now();r.onclick=o=>{if(o.target.classList.contains(`x`)){r.remove();return t()}if(i||performance.now()-a<350)return;i=true;c(`box`,`rare`);setTimeout(()=>ao(r,e,t,n),260)}}function ao(e,t,n,a){if(!e.isConnected)return;const o=window.GEARBRIDGE&&window.GEAR?.openSlots?GEAR.openSlots(GEARBRIDGE.state):null;const s=Array.isArray(o)&&o.length?new Set(o):null;const u=e=>!!(s&&!s.has(e));const d=e=>{try{const t=window.GEARDATA?.slots?.[e]?.opensAt;return t?`${t} 열림`:`잠김`}catch{return`잠김`}};const f=SLOT.map((e,n)=>({...ro(n,t),lk:u(n)}));const m=f.filter(e=>!e.lk);const h=m.length?Math.max(...m.map(e=>e.d)):0;const g=m.find(e=>e.d===h&&h>0)||m[0]||f[0];let _=g?g.i:0;let v=false;const y=i();const b=()=>{const{d:o,o:s}=f[_],m=_;e.innerHTML=`<i class="x" style="display:none"></i>
        <i class="l-rays orange"></i>
        <div class="pm-gf-wrap">
          <div class="pm-top"><h1 class="l-plate orange"><b class="pm-duo" data-t="하나 고르기">하나 고르기</b></h1></div>
          <div class="pm-gf-grid mg-pg1">${f.map(({i:e,d:n,o:r,lk:i})=>`<button type="button" class="pm-gf-cell mg-pc ${e===_?`on`:``}${i?` pm-gf-locked`:``}" data-i="${e}"${i?` disabled aria-disabled="true"`:``}>
            ${y?y.slot(t,itemImg(e,t),{size:document.body.offsetHeight<=720?44:60,tag:false}):`<img src="${itemImg(e,t)}" style="width:42px;height:42px;object-fit:contain">`}
            <b class="${!i&&n>0?``:`z`}">${i?`잠김`:n>0?`+${p(n)}`:`보관함`}</b>
            <small>${i?l(d(e)):r?`지금 ${x(r.t)}★${r.q}`:`빈 칸`}</small>
          </button>`).join(``)}</div>
          <div class="pm-gf-pv">
            ${s?y?y.slot(s.t,itemImg(m,s.t),{size:50,tag:x(s.t)}):``:`<span class="pm-chip">빈 칸</span>`}
            ${I}
            ${y?y.slot(t,itemImg(m,t),{size:54,tag:x(t),shine:true}):``}
            <div><h3>${l(itemName(m,t))}</h3>${o>0?`<em>전투력 +${p(o)}</em><p>추가 능력이 붙으면 더 올라요</p>`:`<p>지금 것이 더 세서 보관함에 넣어요</p>`}</div>
          </div>
          <div class="pm-lu-foot mg-lf"><button type="button" class="l-btn big mint go" data-take="1">${g&&m===g.i&&h>0?`가장 많이 오르는 `:``}${r.ro(SLOT[m])} 받기</button></div>
        </div>`;i()?.wire(e);tn(e);e.onclick=r=>{if(r.target.classList.contains(`x`)){e.remove();return n()}const d=r.target.closest(`[data-i]`);if(d){const e=+d.dataset.i;if(u(e))return;_=e;c(`sel`,`tap`);b();return}if(r.target.closest(`[data-take]`)&&!v){if(u(m))return;v=true;const r=power(),d=s&&`${x(s.t)} ★${s.q}`,f=s?stepOf(t,1)-stepOf(s.t,s.q):0;giftTake(m,t);S.mc.gift=-1;if(window.RV&&RV.giftFromGame){RV.giftFromGame({e,i:m,t,o:s,d:o,p:r,back:n,leave:a});return}c(`g`+t,`crit`);const h=performance.now();e.innerHTML=WORD2(`<i class="x" style="display:none"></i>
            <i class="l-rays mint"></i>
            <img class="pm-bits" src="${Q}bits.svg" alt="">
            <div class="pm-gf-wrap got">
              <div class="pm-top"><h1 class="l-plate mint"><b class="pm-duo" data-t="받았어요!">받았어요!</b></h1></div>
              <div class="pm-got-pic"><img class="pm-boom" src="${Q}boom.svg" alt="">${y?y.slot(t,itemImg(m,t),{size:150,tag:x(t),shine:true}):`<img src="${itemImg(m,t)}" alt="">`}</div>
              <h2 class="pm-got-nm">${l(itemName(m,t))}</h2>
              <div class="pm-got-say l-dark">${o>0?`<p class="pw">전투력 <b>${p(power())}</b> <em>+${p(power()-r)}</em></p><small>${d?`${d} → ${x(t)} ★1${f>0?` (${f}단계 위)`:``}`:`빈 칸을 채웠어요`}</small>`:`<p>보관함에 넣었어요</p><small>지금 끼운 장비가 더 세요</small>`}</div>
              <div class="pm-lu-foot mg-lf"><button type="button" class="l-btn sm white pm-lu-sub" data-ok="1">기계 화면</button><button type="button" class="l-btn big mint" data-tap="1">뽑으러 가기</button></div>
            </div>`);i()?.wire(e);tn(e);e.onclick=t=>{if(t.target.classList.contains(`x`)){e.remove();return n()}if(performance.now()-h<450)return;if(t.target.closest(`[data-ok]`)){e.remove();n()}else if(t.target.closest(`[data-tap]`)){e.remove();a()}}}}};b()}let q=null;function oo(e){if(!e||!H(e))return U(`지금 기다리는 일이 없어요.`);if(e.cuttable===false)return U(`이 일은 시간을 줄일 수 없어요.`);$(`.mc-cut0`)?.remove();const t=document.createElement(`div`);t.className=`full pr mg-w mc-cut0 pm-cut ${m()}`;t.setAttribute(`role`,`dialog`);t.setAttribute(`aria-label`,`시간 줄이기`);document.body.append(t);const n=performance.now();const r=at(e.kind);const i=q={x:e,el:t,end:false};c(`open`,`tap`);const a=()=>{if(q===i)q=null;clearInterval(g);if(t.isConnected)t.remove()};i.done=()=>{if(i.end)return;i.end=true;c(`done`,`wear`);ui();a()};const o=()=>{const t=TM.fit(e);return[TM.gem(e),t.full,TM.ads,S.gem,TM.gemUsed,Object.values(S.tk).join(`.`)].join()};const u=e=>{if(i.end||!t.isConnected)return;d();const n=t.querySelector(`.mg-tb`);c(`drink`,`coin`);if(n?.isConnected){s(n,[{transform:`scale(1)`},{transform:`scale(1.1)`},{transform:`none`}],{duration:180});ca(n.parentElement,e)}};const d=()=>{if(!t.isConnected||!H(e))return;const n=TM.gem(e)===0,i=dn(e),o=f(TM.pct(e)/100,0,1);const s=TM.gem(e),d=D8.gemDayMax-TM.gemUsed,h=s>0&&S.gem>=s&&s<=d;t.className=`full pr mg-w mc-cut0 pm-cut ${m()}`;t.innerHTML=`<div class="l-cover ${n?`pm-cm`:``}"></div>
        <i class="l-rays ${n?`mint`:`orange`}"></i>
        <img class="pm-bits" src="${Q}bits.svg" alt="">
        <header class="pm-top">
          <h1 class="l-plate ${n?`mint`:`orange`}"><b class="pm-duo" data-t="시간 줄이기">시간 줄이기</b></h1>
          <button type="button" class="pm-x mc-cx x" data-x="1" aria-label="닫기"></button>
        </header>
        <section class="pm-cab">
          <div class="pm-cap">
            <span class="pm-cap-lv"><i class="pm-rivet"></i>${l(e.name||`기다리는 일`)}</span>
            <span class="pm-pill"><img src="${Q}p/gem.webp" alt="">${p(S.gem)}</span>
          </div>
          ${n?``:`<div class="pm-cut-hero pl${[2,2,1,1,5,5,6,6][machLook(WORK.step())]||1}">
            <div class="pm-cut-icon ${e.kind===`mach`?`mach`:``}"><img class="pm-boom" src="${Q}boom.svg" alt="">${ot(e.kind)}</div>
            <div class="pm-cut-who"><p class="pm-cut-say">${l(r)}</p><img src="${Q}p/bust-c.webp" alt=""></div>
          </div>`}
          <div class="pm-bd">
            <div class="pm-meter ${n?`ready`:``}">
              <div class="pm-meter-top"><span class="pm-meter-lbl">${F}남은 시간</span><span class="pm-meter-eta">${N(e.end)}에 끝나요</span></div>
              <div class="pm-meter-main"><b class="pm-time-big mg-tb">${P(TM.left(e))}</b><span class="pm-chip hi">${n?`무료 구간!`:`${_}분 이하 무료`}</span></div>
              <div class="pm-bar-wrap"><div class="pm-bar"><i style="--p:${o.toFixed(4)}"></i></div></div>
            </div>
            ${i?`<div class="pm-warn"><b>!</b><span>${i}</span></div>`:``}
            ${n?WORD2(`<div class="pm-free-stage">
              <div class="pm-free-scene">
                <span class="pm-free-bubble">꿀꺽! 다 왔어요</span>
                <img class="pm-free-mac" src="${machPic(WORK.step())}" alt="">
                <img class="pm-free-cup" src="cut/ui/items-1/2.webp" alt="아이스 아메리카노">
              </div>
              <b class="pm-free-cap">단축권 없이 지금 무료로 끝낼 수 있어요!</b>
            </div>`):WORD2(`
              <div class="pm-sec-hd"><span class="l-tape orange">단축권 · 광고</span><span>누르면 1장씩 바로 줄어요</span></div>
              ${ir(e)}
              <div class="pm-gem-row">
                <div><b>다이아로 바로 끝내기</b><small>다이아 1개 = ${mm(1/D8.gemPerMin)} · 오늘 한도 ${d}개 남음</small></div>
                <button type="button" class="l-btn sm ${h?`mint`:`off`} pm-gem-btn" data-gem="1"><img src="${Q}p/gem.webp" alt="">${s>d?`오늘 한도`:p(s)}</button>
              </div>`)}
          </div>
        </section>
        <footer class="pm-foot mg-lf">${or(e)}</footer>`;ar(t,e,{bump:u});t.querySelector(`[data-x="1"]`).onclick=e=>{e.stopPropagation();c(`close`,`tap`);a()}};let h=o();const g=setInterval(()=>{if(!t.isConnected){clearInterval(g);if(q===i)q=null;return}if(!H(e))return i.done();const n=o();if(n!==h){h=n;return d()}const r=t.querySelector(`.mg-tb`),a=P(TM.left(e));if(r&&r.innerHTML!==a)r.innerHTML=a;const s=t.querySelector(`.pm-bar i`);if(s)s.style.setProperty(`--p`,f(TM.pct(e)/100,0,1).toFixed(4))},250);t.onclick=e=>{if(e.target===t&&performance.now()-n>320){c(`close`,`tap`);a()}};d();return i}BUS.on(`timer`,e=>{if(q?.x===e)q.done()});const so=(()=>{const e=(e,t=``)=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/>${t}</svg>`;return[e(`M5 19l1.2-5L16 4.2l3.8 3.8L10 17.8z`),e(`M3 7h18v10H3zM8 13.5h8M7 10.3h.1M12 10.3h.1M17 10.3h.1`),e(`M8 4L4 7v13h16V7l-4-3-4 6zM12 10v10`),e(`M9.5 3h5l-1 4 2.5 9-4 5-4-5 2.5-9z`),e(`M3 9v9h18c0-4-5-3.5-8-9H9z`),e(`M2.5 9.5h19`,`<circle cx="7" cy="13" r="4"/><circle cx="17" cy="13" r="4"/>`),e(`M9 6l.8-4h4.4L15 6M9 18l.8 4h4.4l.8-4M12 9.5V12l1.8 1`,`<circle cx="12" cy="12" r="6.5"/>`),e(`M3 8h18v12H3zM8.5 8V4h7v4M3 13.5h18`),e(`M6 6h12l-1.5 15h-9zM5 6h14M9 3h6`),e(`M5 14V9.5a3.5 3.5 0 017 0V20M19 14V9.5`),e(`M5 7h14v14H5zM12 7V2.5M9 17h6`,`<circle cx="12" cy="12.3" r="1.7"/>`),e(`M4 15a8 8 0 0116 0M3 15h18v5H3zM12 7V3.5`)]})();const co=`<svg viewBox="0 0 24 24"><path d="M7.5 11V8a4.5 4.5 0 019 0v3" fill="none" stroke="#342520" stroke-width="3"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="#ffd94d" stroke="#342520" stroke-width="2.2"/></svg>`;const lo={C:{edge:`#06494c`},SSS:{face:`#fde0f3`,edge:`#a03a83`},"가보":{face:`#d6f5ee`,ring:`#2a1e1a`,edge:`#2a1e1a`},"국보":{face:`#fff3bd`,ring:`#d9980b`,edge:`#8a5a00`},"세계 유산":{c2:`#3f9be0`,face:`#e2f3fb`,ring:`#5fb7d8`,edge:`#274b7d`}};const uo=(e,t)=>{const n=t?u(e.slice(t.grade))/u(e):0;if(!n)return{total:e,sure:null,p:0,avg:0};const r=n<1?(1-(1-n)**t.every)/n:1;return{p:n,avg:r,total:e.map((e,i)=>i>=t.grade?e/n/r:(1-1/r)*e/(1-n)),sure:e.map((e,r)=>r>=t.grade?e/n:0)}};const es=e=>{if(Math.abs(u(e)-100)>1e-6)return e.map(e=>Math.round(e*1e3));const t=e.map(e=>e*1e3),n=t.map(e=>Math.floor(e+1e-7));t.map((e,t)=>[e-n[t],t]).sort((e,t)=>t[0]-e[0]).slice(0,1e5-u(n)).forEach(([,e])=>n[e]++);return n};const J=e=>(e/1e3).toFixed(3)+`%`;const ts=e=>{if(!/^#[0-9a-f]{6}$/i.test(e||``))return .3;return u([1,3,5].map((t,n)=>(parseInt(e.slice(t,t+2),16)/255)**2.2*[.2126,.7152,.0722][n]))};const ns=e=>{for(let t=0;t<12&&ts(e)<=.43&&ts(e)>.18;t++)e=`#`+[1,3,5].map(t=>Math.round(parseInt(e.slice(t,t+2),16)*.94).toString(16).padStart(2,`0`)).join(``);return e};const Y=e=>{const t=ns(e.c1||`#7e6a5c`),n=e.c2||`#62463c`;const r=ts(t)>.43?`#342520`:`#ffffff`;return`--a:${t};--b:${n};--x:${r};--f:${e.face&&!/gradient/.test(e.face)?e.face:`#fffaf0`};--k:${e.ring||t};--e:${e.edge||n}`};const rs=()=>({title:`확률 보기`,levelName:`기계`,mine:WORK.step(),level:WORK.step(),count:S.pityN,levels:D8.machine,grades:D8.grades.map((e,t)=>({name:e.name,short:e.short||e.name,c1:e.c1,c2:e.c2,...lo[e.name]||{},items:SLOT.map((e,n)=>({name:itemName(n,t),sub:e,img:itemImg(n,t),mark:so[n],turn:!n}))})),more:(e,t,n)=>`<h4>별은 이렇게 나와요</h4><div class="odd-st">${D8.starOdds[maxQ(n)].map((e,t)=>`<span><i>${`★`.repeat(t+1)}</i><b>${e}%</b></span>`).join(``)}</div>`,help:[`부위 ${SLOT.length}곳은 모두 같은 확률이에요. 그래서 물건 하나의 확률은 등급 확률을 ${TXT23.ro(SLOT.length)} 나눈 값이에요. 맨 처음 14번까지만 빈 부위부터 채워요.`,`합치기와 단계 선물로 받는 장비는 횟수에 넣지 않아요.`]});let X=null;function Z(e){if(!X)return;X.el.remove();X=null;if(!e&&S.auto&&!S.busy&&!$(`.full`))setTimeout(tap,300)}function e(e){const t={title:`확률 보기`,levelName:`단계`,count:0,...e?.grades?e:{...rs(),...e||{}}};const n=t.levels||[{level:0,odds:t.odds,pity:t.pity,total:t.total,rule:t.rule}];const r=n.length>1,i=t.grades,a=t.levels===D8.machine&&i.length===12;Z(true);const o=n.map(e=>{const t=uo(e.odds,e.pity);if(e.total)t.total=e.total;return{...e,...t,kb:es(e.odds),kt:es(t.total)}});const s=e=>o.find(t=>t.odds[e]>0)?.level;const p=t.mine??n[0].level;const h=e=>Math.max(0,o.findIndex(t=>t.level===e));const g=(e,t)=>{const n=i[e].items;return(n[t].w??1)/u(n.map(e=>e.w??1))};const _={i:h(t.level??p),look:-1};const v=e=>`<i class="odd-bg" style="${Y(i[e])}">${l(i[e].short||i[e].name)}</i>`;const y=e=>`${t.levelName} ${e}단계`;const b=document.createElement(`div`);b.className=`full odd pr pm-odd ${m()}`;b.setAttribute(`role`,`dialog`);b.setAttribute(`aria-modal`,`true`);b.setAttribute(`aria-label`,t.title);b.innerHTML=`<div class="l-cover pm-cm"></div>
      <i class="l-rays mint"></i>
      <img class="pm-bits" src="${Q}bits.svg" alt="">
      <header class="pm-top">
        <button type="button" class="pm-q" data-o="help" aria-label="어떻게 셈했는지 보기">?</button>
        <h1 class="l-plate mint"><b class="pm-duo" data-t="${l(t.title)}">${l(t.title)}</b></h1>
        <button type="button" class="pm-x x" data-o="close" data-x="1" aria-label="닫기"></button>
      </header>
      <div class="odd-w">
        ${r?`<div class="odd-lv"><div class="odd-ls">${o.map((e,t)=>{const n=i.map((e,t)=>t).filter(n=>t&&s(n)===e.level).pop();return`<button type="button" data-o="lv" data-i="${t}"><b>${e.level}</b>${e.level===p?`<small>내 단계</small>`:n!=null?v(n):``}</button>`}).join(``)}</div></div>`:``}
        <div class="odd-bd"></div>
        ${a?`<div class="mg-ol"><button type="button" data-ol="0">지금과 다음 비교하기</button><button type="button" data-ol="1">모든 단계 표</button></div>`:``}
      </div>`;document.body.append(b);const x=b.querySelector(`.odd-bd`),C=b.querySelector(`.odd-ls`),w=52;const T=performance.now();X={el:b,V:_,X:t,R:o};const ee=(e,t,n)=>{const r=i[e].items[t],a=o[_.i].total[e]*g(e,t);const s=j(a).length>7?12:12.5;return`<button type="button" class="odd-c" data-o="item" data-t="${e}" data-k="${t}" aria-label="${l(r.name)}${n?``:` `+j(a)}"><span class="odd-b${r.turn?` odd-pn`:``}">${r.html||`<img src="${l(r.img)}" alt="">`}${r.mark?`<i>${r.mark}</i>`:``}</span>${n?`<small>${l(r.name)}</small>`:`<b style="font-size:${s}px">${j(a)}</b>`}</button>`};const E=(e,t)=>`<div class="odd-gd">${i[e].items.map((n,r)=>ee(e,r,t)).join(``)}</div>`;const D=()=>{const e=o[_.i],t=o[_.i+1],n=e.level!==p?`<button type="button" class="odd-me" data-o="me">내 단계로</button>`:``;if(!t)return`<div class="odd-nx"><h3>가장 높은 단계예요</h3></div>${n}`;const r=i.map((e,t)=>t).reverse(),a=r.filter(n=>t.odds[n]&&!e.odds[n]),s=r.filter(n=>e.odds[n]&&t.total[n]/e.total[n]>=1.05);const c=e.pity,l=t.pity;const u=!l||c&&c.grade===l.grade&&c.every===l.every?``:c&&c.grade===l.grade?`<span>확정 ${d(c.every)}번 → <b>${d(l.every)}번</b></span>`:`<span>확정이 ${v(l.grade)} <b>이상으로</b></span>`;return`<div class="odd-nx"><h3>${t.level}단계가 되면</h3>${a.map(e=>`<span class="odd-nw">${v(e)} <b>처음 나와요</b>${t.gift===e?` 1개 선물`:``}</span>`).join(``)}${s.slice(0,a.length||u?1:2).map(n=>{const r=t.total[n]/e.total[n];return`<span>${v(n)} <b>▲ ${r>=10?Math.round(r):r.toFixed(1)}배</b></span>`}).join(``)}${u}</div>${n}`};const O=()=>{const e=o[_.i],n=e.pity;if(t.rule||e.rule)return`<div class="odd-pt"><p>${l(e.rule||t.rule)}</p></div>`;if(!n)return``;const r=e.level===p,i=Math.min(t.count,n.every-1);return`<div class="odd-pt"><p>${v(n.grade)} 이상 <b>${d(n.every)}번 안에 꼭 1개</b></p>${r?`<small aria-label="지금 ${d(i)}번째">${d(i)} / ${d(n.every)}</small><div class="odd-pb"><i style="transform:scaleX(${i/n.every})"></i></div>`:``}</div>`};const k=()=>{const e=o[_.i],n=i.map((e,t)=>t).filter(t=>s(t)>e.level).reverse();if(!n.length)return``;const r=n.includes(_.look)?_.look:-1;return`<section class="odd-lk"><h3>${co}${l(t.levelName)} 단계를 올리면 나와요</h3><div class="odd-gd">${n.map(e=>`<button type="button" data-o="look" data-t="${e}" class="${e===r?`on`:``}" style="${Y(i[e])}"><span class="odd-b">${l(i[e].short||i[e].name)}</span><small>${s(e)}단계부터</small></button>`).join(``)}</div>${r>=0?`<div class="odd-lo" style="${Y(i[r])}"><p>${v(r)} ${l(y(s(r)))}부터 이런 것이 나와요</p>${E(r,true)}</div>`:``}</section>`};const A=e=>{const t=o[_.i],n=o[_.i+1],r=t.total[e],a=n?.total[e],s=!n?0:a>r*1.0005?1:a<r*.9995?-1:0;const c=!!(t.pity||t.total!==t.odds);return`<section class="odd-g" data-g="${e}" style="${Y(i[e])}"><header><i class="odd-rb"><i>${l(i[e].name)}</i></i><div><p>${c?`실제 확률`:`확률`} <b class="odd-tot">${J(t.kt[e])}</b></p><p class="odd-s2">기본 <span class="odd-base">${J(t.kb[e])}</span>${n?n.odds[e]?`<em class="${s>0?`up`:``}">${n.level}레벨 ${s>0?`▲ `:s<0?`▼ `:``}${J(n.kt[e])}</em>`:`<em>${n.level}단계부터 종료</em>`:``}</p></div></header>${E(e)}</section>`};const ne=()=>{const e=o[_.i],t=i.map((e,t)=>t).filter(t=>e.odds[t]>0).reverse(),n=e.total!==e.odds,r=e=>u(e)===1e5;return`<section class="odd-sm"><h3>모두 더하면 100.000%</h3><div class="odd-br">${t.map(t=>`<i style="flex:${e.total[t]};${Y(i[t])}"></i>`).join(``)}</div><table><tr><th>등급</th><th>기본</th>${n?`<th>실제(확정 포함)</th>`:``}</tr>${t.map(t=>`<tr><td>${v(t)}</td><td>${J(e.kb[t])}</td>${n?`<td>${J(e.kt[t])}</td>`:``}</tr>`).join(``)}<tr class="odd-al"><td>합계</td><td class="${r(e.kb)?``:`bad`}">${J(u(e.kb))}</td>${n?`<td class="${r(e.kt)?``:`bad`}">${J(u(e.kt))}</td>`:``}</tr></table></section>`};const ie=()=>{const e=o[_.i],t=i.map((e,t)=>t).filter(t=>!e.odds[t]&&s(t)<e.level);return t.length?`<p class="odd-go">${t.reverse().map(v).join(` `)} 등급은 이제 안 나와요</p>`:``};const M=()=>{const e=o[_.i],n=x.scrollTop;const a=!!(e.pity||e.total!==e.odds);const s=`<p class="pm-odd-explain">${a?`확정까지 더해, 오래 뽑았을 때 실제로 나오는 확률`:`한 번 뽑을 때 실제로 나오는 확률`}</p>`;const c=`${r?`<div class="odd-tp">${D()}</div>`:``}${s}${i.map((e,t)=>t).filter(t=>e.odds[t]>0).reverse().map(A).join(``)}${ie()}${r?k():``}${ne()}`;if(window.UX1?.oddSummaryHtml){const n=UX1.oddSummaryHtml({m:e,X:t,G:i,R0:o,own:p,badge:v,p3:J,int:d,once:te});x.innerHTML=`${n}<details class="ux1-odd-detail"${_.moreOpen?` open`:``}><summary class="ux1-odd-sum-btn"><span>장비별·등급별 상세 확률 펼쳐 보기</span><small>합계 100.000%</small></summary><div class="ux1-odd-more">${c}</div></details>`;const r=x.querySelector(`.ux1-odd-detail`);if(r)r.addEventListener(`toggle`,()=>{_.moreOpen=r.open})}else{const t=`${O()}${r?D():``}`;x.innerHTML=`${t?`<div class="odd-tp">${t}</div>`:``}${s}${i.map((e,t)=>t).filter(t=>e.odds[t]>0).reverse().map(A).join(``)}${ie()}${r?k():``}${ne()}`}x.scrollTop=n;C?.querySelectorAll(`button`).forEach((e,t)=>{e.classList.toggle(`on`,t===_.i);e.setAttribute(`aria-current`,t===_.i)})};const ae=e=>{b.querySelector(`.odd-dm`)?.remove();b.insertAdjacentHTML(`beforeend`,`<div class="odd-dm" data-o="shut"><div class="odd-pp" data-o="stay"><button type="button" class="odd-px" data-o="shut" aria-label="닫기"></button>${e}</div></div>`)};const oe=(e,n)=>{const r=o[_.i],a=i[e].items[n],c=g(e,n),u=o[_.i+1],f=r.odds[e]>0;const p=i[e].items.every(t=>(t.w??1)===(i[e].items[0].w??1)),m=i[e].items.length;const v=e=>p?`<u>${J(Math.round(e*1e3))} ÷ ${m}</u>`:``;ae(`<div class="odd-ih" style="${Y(i[e])}"><span class="odd-b${a.turn?` odd-pn`:``}">${a.html||`<img src="${l(a.img)}" alt="">`}</span><div><i class="odd-bg">${l(i[e].name)}</i><h3>${l(a.name)}</h3>${a.sub?`<small>${l(a.sub)}</small>`:``}</div></div>
        ${f?`<dl><div><dt>기본</dt><dd>${v(r.odds[e])}<b>${j(r.odds[e]*c)}</b></dd></div>${r.sure?.[e]?`<div><dt>${d(r.pity.every)}번째 확정 때</dt><dd>${v(r.sure[e])}<b>${j(r.sure[e]*c)}</b></dd></div>`:``}${r.total!==r.odds?`<div class="odd-hi"><dt>확정 포함 실제</dt><dd><u>${te(r.total[e]*c)}쯤</u><b>${j(r.total[e]*c)}</b></dd></div>`:``}${u?.odds[e]&&u.total[e]>r.total[e]*1.0005?`<div class="odd-up"><dt>${u.level}단계가 되면</dt><dd><b>▲ ${j(u.total[e]*c)}</b></dd></div>`:``}</dl>`:`<p style="margin-top:10px;font:400 13px/1.4 LB,JU,sans-serif;color:var(--slate3)">${l(y(s(e)))}부터 나와요. 처음에는 ${j(o[h(s(e))].total[e]*c)}예요.</p>`}${t.more?t.more(a,i[e],e):``}`)};const se=()=>{const e=o[_.i],n=e.pity,a=n&&l(i[n.grade].name),s=i.map((e,t)=>t).reverse();ae(`<h3 class="odd-ht">어떻게 셈했나요?</h3><div class="odd-hs"><h4>기본 확률</h4><p>한 번 뽑을 때마다 쓰는 표예요. ${r?`${l(t.levelName)} 단계가 오를 때만 바뀌어요.`:`늘 같아요.`} 화면과 실제 뽑기가 같은 표를 읽어요.</p>
        ${e.rule||t.rule?`<h4>확정</h4><p>${l(e.rule||t.rule)}</p>`:n?`<h4>확정</h4><p>${d(n.every-1)}번 잇달아 ${a} 이상이 없으면 ${d(n.every)}번째에는 꼭 ${a} 이상이 나와요. ${a} 이상이 나오면 0부터 다시 세요.</p><p class="odd-ch">${d(n.every)}번째 확정 때 ${s.filter(t=>e.sure[t]).map(t=>`<span>${v(t)}${e.sure[t].toFixed(3)}%</span>`).join(` `)}</p>
        <h4>확정 포함 실제 확률</h4><p>꼭 나오는 횟수(확정)까지 더해 오래 뽑았을 때 실제로 나오는 비율이에요.</p><div class="odd-fx"><p>${a} 이상의 기본 확률 합<b>p = ${+(e.p*100).toFixed(4)}%</b></p><p>${a} 이상 하나가 나오는 데 걸리는 평균<b>L = (1 − (1 − p)<sup>${d(n.every)}</sup>) ÷ p = ${e.avg.toFixed(2)}번</b></p><p>${a} 이상인 등급<b>기본 ÷ p ÷ L</b></p><p>${a}보다 낮은 등급<b>기본 ÷ (1 − p) × (1 − 1 ÷ L)</b></p></div><p>보기: ${a}${re(i[n.grade].name)} ${J(e.kb[n.grade])} ÷ ${+(e.p*100).toFixed(4)}% ÷ ${e.avg.toFixed(2)} = <b>${J(e.kt[n.grade])}</b></p>`:r?`<h4>확정</h4><p>이 레벨에는 아직 확정이 없어요. 그래서 실제 확률이 기본 확률과 같아요.</p>`:``}
        <h4>물건 하나의 확률</h4><p>등급의 실제 확률을 그 등급의 물건에 나눈 값이에요. 물건을 누르면 기본 확률도 보여요.</p>${(t.help||[]).map(e=>`<p>${e}</p>`).join(``)}</div>`)};const N=(e,t)=>{e=f(e,0,o.length-1);if(C&&t!==null)C.scrollTo({left:e*w,behavior:t?`smooth`:`instant`});if(e!==_.i){_.i=e;_.look=-1;M()}};X.go=e=>N(h(e));let P=0;if(C){let e=0;C.onscroll=()=>{if(!e)e=requestAnimationFrame(()=>{e=0;if(!b.isConnected||P)return;const t=Math.round(C.scrollLeft/w);if(t!==_.i){c(`tap`);N(t,null)}})}}const ce=e=>{P++;N(e,true);setTimeout(()=>{P--;if(b.isConnected&&!P)C.scrollTo({left:_.i*w,behavior:`instant`})},420)};b.onclick=e=>{e.stopPropagation();const t=e.target.closest(`[data-ol]`);if(t){const e=o[_.i].level,n=+t.dataset.ol;c(`sel`,`tap`);Z(true);if(!G())ia(1);W.lv=e;W.page=n;W.sc={};W.s.go(1);return}const n=e.target.closest(`[data-o]`);if(!n){if(e.target===b&&performance.now()-T>320)Z();return}const r=n.dataset,i=r.o;if(i===`stay`)return;c(`tap`);if(i===`close`)Z();else if(i===`shut`)b.querySelector(`.odd-dm`)?.remove();else if(i===`help`)se();else if(i===`item`)oe(+r.t,+r.k);else if(i===`lv`)ce(+r.i);else if(i===`me`)ce(h(p));else if(i===`look`){_.look=_.look===+r.t?-1:+r.t;M()}};M();if(C)C.scrollLeft=_.i*w;c(`tap`);return X}BUS.on(`bulb`,e=>{K();if(G()&&W.s.tab===0){setTimeout(()=>{if(!G())return;W.s.re();const t=W.s.el.querySelector(`[data-b="${e-1}"]`),n=W.s.el.querySelector(`.mg-m0`);if(!t)return;c(`bulb`,`cap`);s(t,[{scale:1},{scale:1.4},{scale:1}],{duration:280});la(t,`반짝`);for(let e=0;e<3;e++)setTimeout(()=>{if(G()&&t.isConnected&&n?.isConnected){c(`drop`,`pop`);ua(`<img src="${Q}i-cap1.svg" style="width:28px;height:28px">`,t,n,460,()=>c(`capget`,`coin`))}},180+e*90)},q?200:0)}});setInterval(()=>{K();if(!G()||W.s.tab!==0)return;if(W.sig!==rr()&&!document.querySelector(`.mg-fly`))return W.s.re();const e=machT(),t=e=>W.s.el.querySelector(e),n=t(`#mgGold`),r=t(`#mgNeed`);if(n&&n.textContent!==p(S.gold)){n.textContent=p(S.gold);t(`.mg-tm .pm-bar i`)?.style.setProperty(`--p`,f(S.gold/Math.max(1,bulbGold()),0,1).toFixed(4))}if(r)r.textContent=p(Math.max(1,bulbGold()-S.gold));if(!e)return;const i=t(`#mcLeft`);if(!i)return;const a=TM.pct(e),o=P(TM.left(e));if(i.innerHTML!==o)i.innerHTML=o;t(`.mg-tm .pm-bar i`)?.style.setProperty(`--p`,f(a/100,0,1).toFixed(4));t(`.mg-b2 .mg-fill`)?.setAttribute(`y`,(74-a*.55).toFixed(1))},500);setInterval(()=>{W.joke++;const e=G()&&W.s.el.querySelector(`#mcJoke`);if(e)e.textContent=nr()},7e3);addEventListener(`resize`,()=>{const e=m();document.querySelectorAll(`.pm-pg,.pm-cut,.pm-odd,.pm-lu,.pm-gf`).forEach(t=>{t.classList.remove(`pm-sm`,`pm-lg`);if(e)t.classList.add(e)})});addEventListener(`keydown`,e=>{if(e.key!==`Escape`)return;const t=[...document.querySelectorAll(`.full`)].filter(e=>e.getClientRects().length).at(-1);if(!t)return;const n=t.matches(`.pm-pg,.pm-cut,.pm-odd`)?t:t.matches(`.k-pop`)?t.closest(`.pm-pg`):null;if(!n)return;e.preventDefault();e.stopImmediatePropagation();if(n!==t)return void t.querySelector(`.k-x`)?.click();if(t.matches(`.pm-odd`)){const e=t.querySelector(`.odd-dm`);if(e)e.remove();else Z();return}if(t.matches(`.pm-cut`))return void t.querySelector(`[data-x="1"]`)?.click();if(G())W.s.close()},true);window.PMACH={open:ia,openCut:oo,openOdds:e,closeOdds:Z,oddsNow:()=>X}})();
};
window.__D23.rest[100]=()=>{
;(()=>{const e=`prime/art/`;const t=`prime/r1/`;const n=new URLSearchParams(location.search);const r=n.get(`dev`)===`1`;const i=[`시발`,`씨발`,`병신`,`개새끼`,`운영자`,`관리자`,`어드민`];const a=`<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;const o=()=>window.SAVE?.now?SAVE.now():Date.now();const s=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const c=e=>{try{window.SND?.fx?.(e)}catch{}};const l=()=>{const e=document.body.offsetHeight||844;return e<=720?`r1-sm`:e>=880?`r1-lg`:``};const u=e=>{if(!e||!e.isConnected)return;const t=document.body.offsetHeight||844;e.classList.toggle(`r1-sm`,t<=720);e.classList.toggle(`r1-lg`,t>=880)};let d=0,f=-9999,p=-999,m=-999;const h=(e=280)=>{d=performance.now()+e};addEventListener(`click`,e=>{if(!e.isTrusted)return;const t=performance.now();if(t<d&&t-f<280&&Math.hypot(e.clientX-p,e.clientY-m)<24){e.stopImmediatePropagation();e.preventDefault();return}f=t;p=e.clientX;m=e.clientY},true);const g=()=>{if(document.querySelector(`.full`))return;try{if(typeof ui===`function`)ui()}catch{}try{if(typeof gear===`function`)gear()}catch{}try{if(window.S?.auto&&!S.busy&&typeof tap===`function`)setTimeout(tap,300)}catch{}};const _=[];addEventListener(`resize`,()=>_.forEach(e=>u(e.el)));addEventListener(`keydown`,e=>{if(e.key!==`Escape`||!_.length)return;const t=_[_.length-1];if(t.closeable!==false)t.close()});function v({cls:e=``,kind:t=``,label:n=`창`,closeable:r=true,onClose:i=null}={}){document.querySelectorAll(`.r1-toast`).forEach(e=>e.remove());const a=document.createElement(`div`);a.className=`full pr r1-full ${l()} ${e}`.trim();a.setAttribute(`role`,`dialog`);a.setAttribute(`aria-modal`,`true`);a.setAttribute(`aria-label`,n);if(t)a.dataset.lgKind=t;document.body.append(a);h(320);const o={el:a,kind:t,closeable:r,close(e=false){if(!a.isConnected)return;const t=_.indexOf(o);if(t>=0)_.splice(t,1);if(!e)c(`tap`);a.remove();h(320);i?.();g()}};_.push(o);return o}const ee=[{next:`사원까지`,sub:`매일 월급`,img:e+`p/paybag.webp`,tag:`월급`,tape:`white`},{next:`대리까지`,sub:`부서 선택`,img:e+`p/badge-obj.webp`,tag:`부서`,tape:`white`},{next:`팀장까지`,get sub(){return window.TMD?.teamSub23?TMD.teamSub23():`팀원 둘`},img:e+`p/face-m.webp`,tag:`팀원`,tape:`mint`},{next:`본부장까지`,sub:`새 자리`,img:e+`p/todo.webp`,tag:`자리`,tape:`mint`},{next:`사장까지`,sub:`새 권한`,img:e+`p/stamp-obj.webp`,tag:`권한`,tape:`orange`},{next:`부회장까지`,sub:`큰 보상`,img:e+`p/gem.webp`,tag:`다이아`,tape:`orange`},{next:`회장까지`,sub:`황금 사원증`,img:e+`p/gem.webp`,tag:`회장`,tape:`orange`},{next:`최고 직급 달성!`,sub:`전 직급 수료`,img:e+`p/gem.webp`,tag:`명예`,tape:`orange`}];function y(e){try{if(window.RK?.[e]?.[0])return RK[e][0]}catch{}return[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`][e]||`수습`}function b(){if(window.PLAIN?.promo){const e=PLAIN.promo();return{pct:e.barPct,text:e.end?`MAX`:e.rdy||e.termRdy?`승진!`:e.short}}const e=window.S?.r|0;if(e>=7)return{pct:1,text:`MAX`};let t=null;try{t=window.CAR?.conds?.()}catch{}if(Array.isArray(t)&&t.length){const e=t.every(e=>e.ok);if(e)return{pct:1,text:`승진!`};const n=t.reduce((e,t)=>e+Math.max(0,Math.min(1,(t.have||0)/Math.max(1,t.need||1))),0)/t.length;const r=t.find(e=>!e.ok);const i=r?.k===`place`?`${r.need}주차 보스 (${r.have}/${r.need})`:window.GROW2?.live&&r?`${r.label} ${r.have}/${r.need}`:r?.k===`lv`?`${r.need}레벨 (${r.have}/${r.need})`:`${Math.round(n*100)}%`;return{pct:Math.min(.95,n),text:i}}let n=100;try{if(typeof need===`function`)n=Math.max(1,need())}catch{}const r=Math.max(0,Math.min(1,(window.S?.xp||0)/n));return{pct:r,text:r>=1?`승진!`:`${Math.round(r*100)}%`}}function x(){try{return localStorage.getItem(`office-grow-vib`)!==`0`}catch{return true}}function C(){const e=!x();try{localStorage.setItem(`office-grow-vib`,e?`1`:`0`)}catch{}if(e)navigator.vibrate?.(25);return e}const w=window.KIT=window.KIT||{};let T=null;const E=[];let D=null,O=-9e9,k=0;const A=()=>{const e=document.querySelectorAll(`.full`);for(let t=0;t<e.length;t++){const n=e[t].getBoundingClientRect();if(n.width>1&&n.height>1)return true}return false};const j=(n,r=`mint`,i={})=>{if(T){clearTimeout(T);T=null}document.querySelectorAll(`.r1-toast,.toast,.sv-toast,.lg-toast,.so-tt,.rm-to,.ln-ts`).forEach(e=>e.remove());const a=r===`warn`||r===`bad`||r===`coral`?`coral`:r===`orange`||r===`info`?`orange`:`mint`;const o=i.icon||(a===`coral`?t+`i-warn.svg`:a===`orange`?e+`p/stamp-obj.webp`:e+`p/badge-obj.webp`);const s=document.createElement(`div`);s.className=`pr r1-toast toast ${a} ${i.cls||``}${document.body.classList.contains(`hm22-home`)?``:` off23`}`.trim();s.setAttribute(`role`,`status`);if(i.overModal)s.dataset.overModal=`1`;s.dataset.msg=String(n??``);const c=String(n??``).replace(/<(?!br\s*\/?>|\/?span\b|\/?b\b)[^>]+>/gi,``);s.innerHTML=`<img src="${o}" alt=""><span>${c}</span>`;document.body.append(s);O=performance.now();const l=i.ms||(a===`coral`?3e3:2100);T=setTimeout(()=>{if(s.isConnected)s.remove();T=null;M()},l);return s};const M=()=>{if(T&&!document.querySelector(`.r1-toast`)){clearTimeout(T);T=null}if(!E.length||A()||T)return;const e=E.shift();if(e)j(e.msg,e.kind,e.opts)};const N=()=>{if(D||!document.body)return;D=new MutationObserver(()=>{if(A()){const e=document.querySelectorAll(`.r1-toast:not([data-over-modal="1"])`);if(e.length){e.forEach(e=>e.remove());if(T){clearTimeout(T);T=null}}}else if(E.length){setTimeout(M,120)}});D.observe(document.body,{childList:true})};w.toast=(e,t=`mint`,n={})=>{N();if(!n.overModal&&A()){const r=String(e??``);if(E.length<4&&E[E.length-1]?.msg!==r){E.push({msg:r,kind:t,opts:n})}return null}if(window.FIX10?.on&&!n.overModal&&T&&performance.now()-O<1200){const r=String(e??``);if(document.querySelector(`.r1-toast`)?.dataset.msg!==r&&E.length<4&&E[E.length-1]?.msg!==r)E.push({msg:r,kind:t,opts:n});clearTimeout(k);k=setTimeout(()=>{if(E.length&&!A()){if(T){clearTimeout(T);T=null}M()}},1200-(performance.now()-O));return null}return j(e,t,n)};w.toastQueue=()=>E.slice();w.ask=(t,n)=>{const r=typeof t===`string`?{title:t}:t||{};const i=Math.max(1,Number(r.n)||1);let a=1;const o=v({cls:`r1-kit k-ask ${r.cls||``}`,label:r.title||`확인`,onClose:()=>r.onNo?.()});const l=()=>{const t=o.el;const u=a>1?`${a}번째 확인이에요`:r.title||`진행할까요?`;const d=`${a>1&&r.title?`<b>${r.title}</b><br>`:``}${r.text||``}${r.warn?`<br><span style="color:#a82422">${r.warn}</span>`:``}`;const f=r.no||r.keepLabel||`그만두기`;const p=a<i?`계속`:r.yes||r.goLabel||`하기`;const m=r.danger===false?`orange`:`coral`;const h=r.cells?``:`<img class="r1-clip-hero" src="${r.hero||e+`p/hero-c2.webp`}" alt="">`;t.innerHTML=`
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
    `;if(window.UX1)UX1.bindSettings(F.el,U,e=>w.toast(e,`orange`));F.el.querySelectorAll(`[data-lg]`).forEach(e=>{e.onclick=async()=>{const t=e.dataset.lg;if(t===`close`)return V();if(t===`google-start`)return W(n);if(t===`open-inapp`)return G(n,CLOUD.detectInApp()||`카카오톡`);if(t===`open-conflict`)return K(n);if(t===`open-corrupt`)return q(n);if(t===`open-offline`)return J(n);if(t===`sync-now`){const e=await n.syncNow();if(e?.ok){z=true;U()}else if(e?.code===`OFFLINE`)J(n);return}if(t===`rename`)return Y(n);if(t===`logout`)return X(n);if(t===`delete`)return Z(n);if(t===`sound`){try{SND?.toggle?.()}catch{}try{const e=document.getElementById(`snd`);if(e)e.textContent=SND.on?`소리 켬`:`소리 끔`}catch{}U();w.toast(SND?.on?`소리를 켰어요`:`소리를 껐어요`,`orange`);return}if(t===`vib`){const e=C();U();w.toast(e?`진동을 켰어요`:`진동을 껐어요`,`orange`);return}if(t===`intro`){c(`tap`);window.FILM20?.showHall();return}if(t===`help`){c(`tap`);w.help({title:`사내 안내서`,tabs:P});return}if(t===`move`)return window.SAFE?.openMove?.();if(t===`terms`){c(`tap`);w.tell({title:`이용약관`,text:`개발 중인 게임이에요. 돈은 받지 않아요. 정식판은 모두 새로 시작하고, 지금 오신 분께는 기념 칭호를 드려요. 칭호는 이 브라우저에 남은 기록이나 기록 옮기기 파일로 확인해요. 파일은 설정의 기록 옮기기에서 저장할 수 있어요.`});return}if(t===`privacy`){c(`tap`);w.tell({title:`개인정보 안내`,text:`시험판은 아무것도 밖으로 보내지 않아요. 기록은 이 브라우저 안에만 있고, 브라우저 기록을 지우면 함께 지워져요.`});return}if(t===`reset-local`){if(window.SAVE?.openReset){V();SAVE.openReset();return}w.ask({title:`처음부터 다시 할까요?`,text:`지금 ${M} ${S.lv||1}레벨 기록이 비워지고 첫날부터 다시 시작해요.`,keepLabel:`계속 하기`,goLabel:`처음부터 시작`},()=>{n.Local.wipeAllLocal();n.updateStatus();V();w.toast(`첫날부터 다시 시작해요`,`orange`)});return}if(t===`toggle-lab`){R=!R;U();return}if(t===`lab-net`){CLOUD.mock.setOnline(!n.isOnline());U();return}if(t===`lab-inapp`){CLOUD.mock.setInApp(CLOUD.detectInApp()?null:`카카오톡`);U();return}if(t===`lab-conflict`){const e=n.makeMockCloudBundle({r:Math.min(7,(S.r||0)+2),lv:(S.lv||1)+14,stage:(S.stage||1)+8,ml:Math.max(8,(WORK.step()||1)+4),taps:(S.taps||0)+75,gem:(S.gem||0)+1800});CLOUD.mock.seedCloud(e,{rev:(i.meta.lastSyncedRev||1)+3,savedAt:o()-48e4,device:`집 태블릿`});if(!i.user)await n.completeGoogleSignIn({instant:true});else await n.syncNow({instant:true});return}if(t===`lab-corrupt`){CLOUD.mock.seedCloud(`{깨진_JSON_데이터`,{rev:(i.meta.lastSyncedRev||1)+1,device:`다른 기기`});if(!i.user)await n.completeGoogleSignIn({instant:true});else await n.syncNow({instant:true});return}if(t===`lab-day`){const e=[1,7,14,30];const t=i.world?.serverDay||1;const r=e.find(e=>e>t)||1;CLOUD.mock.setWorld({serverDay:r});await n.refreshWorld();U();w.toast(`서버 ${r}일째로 바꿨어요`,`orange`)}}})}function W(n){L=n;const r=CLOUD.detectInApp();if(r)return G(n,r);B();let i=true;const o=(S.social?.name&&S.social.name!==`나`?S.social.name:S.ward?.nick)||`신입사원`;I=v({cls:`r1-sub lg-dim`,kind:`consent`,label:`정식 사원증 발급`,onClose:()=>{I=null}});const s=()=>{if(!I||!I.el.isConnected)return;I.el.innerHTML=`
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
              <p class="r1-sheet-p"><b>${o}</b>(전투력 ${s(t.fmtNum(i.power))})${window.TXT23?.pick?.(t.fmtNum(i.power),`으로`,`로`)??`으로`} 덮어쓸까요?</p>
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
window.__D23.rest[101]=()=>{
;(()=>{"use strict";const e=`prime/art/`;const t=`cut/`;const n=`prime/bg/`;const r=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const i=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const a=()=>window.SAVE?.now?SAVE.now():Date.now();const o=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const s=e=>String(e==null?``:e).replace(/결재\s*펜/g,`서명 펜`).replace(/결재/g,`서명`).replace(/승인/g,`통과`).replace(/반려/g,`되돌림`).replace(/진상/g,`어려운 손님`).replace(/인턴/g,`신입`);const c=e=>s(typeof SLOT!==`undefined`&&SLOT[e]||`장비`);const l=e=>typeof nf===`function`?nf(e):Math.round(e).toLocaleString(`ko-KR`);const u=e=>{const t=Math.round(e||0);if(t>=99995e7&&window.PARTS2)return PARTS2.num(t);if(t>=99995e3)return(t>=1e10?Math.round(t/1e8).toLocaleString(`ko-KR`):+(t/1e8).toFixed(1))+`억`;if(t>=1e6)return Math.round(t/1e4).toLocaleString(`ko-KR`)+`만`;if(t>=1e5)return`${(t/1e4).toFixed(1).replace(/\.0$/,``)}만`;return t.toLocaleString(`ko-KR`)};const d=e=>Math.round(e).toLocaleString(`ko-KR`);let f=0;const p=(e=320)=>{f=Math.max(f,performance.now()+e)};const m=()=>performance.now()>=f;const h=(e,t,n,r=260)=>{e.querySelectorAll(t).forEach(e=>{e.addEventListener(`click`,t=>{if(e.disabled||!m())return;p(r);n(e.dataset,e,t)})})};const g=()=>{const e=document.body.offsetHeight||844;return e<=720?`r7-sm`:e>=880?`r7-lg`:``};function _(){window.ui?.();if(window.S?.auto&&!S.busy&&!document.querySelector(`.full`)){setTimeout(()=>{if(!document.querySelector(`.full`))window.tap?.()},300)}}function v(e,t,n){document.querySelectorAll(`.full.pr.r7-root.${e}`).forEach(e=>e.remove());window.KIT?.top?.close?.(1);const r=document.createElement(`div`);r.className=`full pr r7-root ${e} ${g()}`;r.setAttribute(`role`,`dialog`);r.setAttribute(`aria-label`,t);document.body.appendChild(r);p(320);const i=()=>{if(!r.isConnected){window.removeEventListener(`resize`,i);return}const e=document.body.offsetHeight||844;r.classList.toggle(`r7-sm`,e<=720);r.classList.toggle(`r7-lg`,e>=880)};window.addEventListener(`resize`,i);const a=e=>{if(!r.isConnected)return;p(320);window.removeEventListener(`resize`,i);if(!e)SND.fx(`tap`);r.remove();n?.();_()};return{el:r,close:a}}const y={loaded:false,loading:false,map:Object.create(null),listeners:[]};function b(e){if(e)y.listeners.push(e);if(y.loaded){e?.();return}if(y.loading)return;y.loading=true;const t=()=>{y.loaded=true;y.loading=false;y.listeners.splice(0).forEach(e=>{try{e()}catch{}})};if(typeof fetch!==`function`){t();return}fetch(`${n}bg.json`).then(e=>e.ok?e.json():null).then(e=>{if(e&&Array.isArray(e.places)){e.places.forEach(e=>{if(!e||!e.ready||!e.industry||!e.layers)return;if(!y.map[e.industry]||e.order===1)y.map[e.industry]=e})}t()}).catch(t)}function x(e,t){const r=y.map[e];if(!r||!r.layers)return``;return[`far`,`mid`,`floor`].map(e=>{const i=r.layers[e];if(!i)return``;const a=n+(i.webp||i.svg);const o=i.svg?n+i.svg:``;return`<img class="${t} r7-${e}" src="${a}" ${o&&o!==a?`data-r7-fb="${o}"`:``} alt="">`}).join(``)}function C(e){e.querySelectorAll(`img[data-r7-fb]`).forEach(e=>{e.addEventListener(`error`,()=>{const t=e.getAttribute(`data-r7-fb`);if(t&&e.src!==t){e.removeAttribute(`data-r7-fb`);e.src=t}else e.style.display=`none`})})}function w(e,t){const n=window.GEARVIEW||window.GEAR;if(!n)return false;if(e===`merge`){if(typeof n.openMerge===`function`){n.openMerge();return true}if(typeof n.merge===`function`){n.merge();return true}if(typeof n.open===`function`){n.open(`merge`);return true}}if(e===`prom`){if(typeof n.openPromote===`function`){n.openPromote();return true}if(typeof n.openMerge===`function`){n.openMerge(`up`);return true}if(typeof n.open===`function`){n.open(`promote`);return true}}if(e===`train`){if(typeof n.openTrain===`function`){n.openTrain(t);return true}if(typeof n.train===`function`){n.train(t);return true}if(typeof n.open===`function`){n.open(`train`,t);return true}}if(e===`dis`){if(typeof n.openBag===`function`){n.openBag(`dis`);return true}if(typeof n.openDis===`function`){n.openDis();return true}if(typeof n.open===`function`){n.open(`bag`);return true}}if(e===`swap`){if(typeof n.openSwap===`function`){n.openSwap();return true}}return false}function T(e){if(e===0&&w(`merge`))return true;if(e===1&&w(`prom`))return true;if(e===2&&w(`dis`))return true;if(e===3&&w(`swap`))return true;if(typeof window._r7OldWork===`function`){window._r7OldWork(e);return true}return false}function E(e){if(w(`train`,e))return true;if(typeof window.openEnh===`function`){window.openEnh(e);return true}return false}function D(t,n,a){const o=Math.max(0,Math.min(11,t|0));const s=r[n]||`badge`;const c=i[o]||`F`;const l=`${e}p/${s}-${c}.webp`;if(window.GR?.slot){return GR.slot(o,l,a)}return`<span class="l-slot" data-g="${c}" style="--z:${a.size||54}px"><img src="${l}" alt=""></span>`}function O(e){if(!e)return``;if(e===`new`||e===`!`)return`<em class="l-dot new" aria-label="알림"></em>`;return`<em class="l-dot">${o(e)}</em>`}const k=`<svg class="r7-wk-jump-arrow" viewBox="0 0 28 28" aria-hidden="true">
    <path d="M3 10h12V4l11 10-11 10v-6H3z" fill="#ff9d2b" stroke="#342520" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M5 12h11V8l7 6-7 6v-4H5z" fill="#ffc35a"/>
  </svg>`;function A(){const e=e=>{let t=-1;for(let n=0;n<12;n++){const r=(n+e*5+2)%12;if(S.inv[r][e]>(t<0?0:S.inv[t][e]))t=r}return t};const t=(e,t,n)=>{if(e<0||!S.gear[e])return 0;const r=S.gear[e],i=power();return Math.max(0,Math.round(ST.power({i:e,g:{...r,t,q:n,p:itemP(t,r.l,n)}})-i))};const n=[],r=[];for(let i=NS-1;i>=0;i--){const a=invN(i),o=wornAt(i);if(!a&&o<0)continue;const[s,c]=ofStep(i);const l={n:i,c:a,w:o,t:s,q:c,i:o>=0?o:Math.max(0,e(i))};if(c===maxQ(s)&&s<GN-1){if(canProm(i))r.push({...l,dp:t(o,s+1,1)})}else if(c<maxQ(s)){if(canStar(i))n.push({...l,dp:t(o,s,c+1)})}}const i=e=>window.OPEN?.is?.(e)===false;const a=i(`workshop_merge`),o=i(`gear_training`);if(a){n.length=0;r.length=0}const s=e=>e.find(e=>e.w>=0)||e[0]||null;const c=s(r);const l=s(n);const u=TM.find(`enh`)?.[0]||null;const d=[];if(window.ENH){for(let e=0;e<12;e++)if(!o&&ENH.ready(e))d.push(e)}d.sort((e,t)=>(S.enh[e]||0)-(S.enh[t]||0));const f=d.length?d[0]:S.gear.findIndex(Boolean)>=0?S.gear.findIndex(Boolean):0;let p=0,m=1,h=1;if(window.ENH&&S.gear[f]){m=ENH.plan(f)+1;if(m<=ENH.LAST){const e=S.enh[f];const t=power();S.enh[f]=m;p=Math.max(0,Math.round(power()-t));S.enh[f]=e;h=ENH.odds(f,m)}}let g=0;const _=[0,0,0,0];for(let e=0;e<GN;e++){if(S.policy[e]!==`dis`&&!recDis(e))continue;for(let t=0;t<12;t++){for(let n=1;n<=maxQ(e);n++){const r=S.inv[t][stepOf(e,n)];if(!r)continue;g+=r;D8.dismantle[e][n-1].forEach((e,t)=>{_[t]+=e*r})}}}const v=window.ITEMS?.S;const y=!!window.ITEMS?.has?.(`tape`);const b=v?v.tape:0;const x=window.ITEMS?.skill?ITEMS.skill():0;const C=window.ITEMS?.luck?Math.round(ITEMS.luck()*100):10;const w=v?Object.keys(v.fresh||{}).length:0;const T=S.shop?.trips?.home?.length||0;const E=!!document.querySelector(`#hm-nav [data-t="3"] .l-dot`);const D=S.inv.reduce((e,t)=>e+t.reduce((e,t)=>e+t,0),0);const O=ST.best?ST.best():{list:[]};const k=O.list.length;return{mergeOk:n,promOk:r,bestProm:c,bestMerge:l,enhRun:u,enhReady:d,bestEnhSlot:f,bestEnhDp:p,bestEnhNext:m,bestEnhRate:h,disCnt:g,disYield:_,mergeShut:a,trainShut:o,hasTape:y,tapeVal:b,skillLv:x,luckPct:C,freshN:w,tripHome:T,bookDot:E,stockN:D,wearN:k,wear:O}}function j(){document.querySelectorAll(`.full.k-pg, .full.sh-shop`).forEach(e=>e.remove());let n=null;const{el:a,close:s}=v(`r7-wk`,`작업실`,()=>{if(n)clearInterval(n);window.KIT?.tabOn?.(2)});window.KIT?.tabOn?.(1);function d(){if(!a.isConnected)return;const n=A();const f=a.classList.contains(`r7-sm`);const p=f?50:60,m=f?66:82;const g=e=>`${t}ui/npc-work/${e}.webp`;let _;if(n.bestProm){const e=n.bestProm;_={npc:3,say:`${c(e.i)} 승급`,big:e.dp>0?`+${u(e.dp)}`:`${gname(e.t+1)} 등급`,from:{slot:e.i,grade:e.t,stars:e.q,maxQ:maxQ(e.t)},to:{slot:e.i,grade:e.t+1,stars:1,maxQ:maxQ(e.t+1)},cta:`${gname(e.t+1)} 등급으로 승급`,cls:``,act:`prom`}}else if(n.bestMerge){const e=n.bestMerge;_={npc:1,say:`${c(e.i)} 별 올리기`,big:e.dp>0?`+${u(e.dp)}`:`별 ${e.q+1}`,from:{slot:e.i,grade:e.t,stars:e.q,maxQ:maxQ(e.t)},to:{slot:e.i,grade:e.t,stars:e.q+1,maxQ:maxQ(e.t)},cta:`${n.mergeOk.length}가지 합치기`,cls:``,act:`merge`}}else if(n.wearN){const e=[...n.wear.list].sort((e,t)=>t.g.t-e.g.t||t.g.q-e.g.q)[0],t=S.gear[e.i],r=Math.round(n.wear.p1-n.wear.p0);_={npc:3,say:`더 센 장비가 있어요`,big:r>0?`+${window.PLAIN?PLAIN.fmtPow(r):u(r)}`:`${n.wearN}개`,from:t?{slot:e.i,grade:t.t,stars:t.q,maxQ:maxQ(t.t)}:null,to:{slot:e.i,grade:e.g.t,stars:e.g.q,maxQ:maxQ(e.g.t)},cta:window.PLAIN?PLAIN.EQUIP_LABEL:`한 번에 끼우기`,cls:`mint`,act:`wear`}}else if(n.enhReady.length&&S.gear[n.bestEnhSlot]){const e=n.bestEnhSlot,t=S.gear[e];_={npc:1,say:`${c(e)} 연수`,big:n.bestEnhDp>0?`+${u(n.bestEnhDp)}`:`+${n.bestEnhNext}`,from:{slot:e,grade:t.t,plus:n.bestEnhNext-1},to:{slot:e,grade:t.t,plus:n.bestEnhNext},cta:`연수 보내기`,cls:`mint`,act:`train`}}else{const e=Math.max(0,S.gear.findIndex(Boolean)),t=S.gear[e]||{t:0,q:1};const r=Math.min(GN-1,t.t+1);_={npc:1,say:n.disCnt>0?`안 쓰는 장비`:r>t.t?`다음 목표`:`열두 칸 모두`,big:n.disCnt>0?`${n.disCnt}개`:r>t.t?`${gname(r)} 등급`:`최고예요`,from:{slot:e,grade:t.t,stars:t.q||1,maxQ:maxQ(t.t)},to:{slot:e,grade:r,stars:1,maxQ:maxQ(r)},cta:n.disCnt>0?`재료로 바꾸기`:`장비 뽑으러 가기`,cls:`mint`,act:n.disCnt>0?`dis`:`draw`}}const v=n.mergeOk.length+n.promOk.length;const y=n.enhRun;const b=D8.mats||[];const x=[{act:n.promOk.length&&!n.mergeOk.length?`prom`:`merge`,cls:`r7-a`,name:`합치기`,stat:n.mergeShut?`아직 잠김`:WORK.step()<4?WORD2(`기계 4단계`):v?`${v}가지`:`둘이 하나로`,lock:n.mergeShut||WORK.step()<4,dot:v,pic:`${e}p/${r[(n.bestProm||n.bestMerge)?.i??1]}-${i[(n.bestProm||n.bestMerge)?.t??1]}.webp`,two:true,pet:`turtle-idle`,fx:.365,fy:.967,side:`r`},{act:`train`,cls:`r7-b`,name:`연수`,stat:n.trainShut?`아직 잠김`:y?hm(TM.left(y)):n.enhReady.length?`+${n.bestEnhNext} 가능`:`+${S.enh[n.bestEnhSlot]||0}`,id:y?y.id:0,v:y?Math.min(1,(TM.pct(y)||0)/100):0,lock:n.trainShut,dot:y?0:n.enhReady.length,pic:`${t}R7/r7-prop-train-diploma/1.webp`,board:`+${y?y.n:n.bestEnhNext}`,pet:`owl-idle`,fx:.573,fy:.967,side:`l`},{act:`stash`,cls:`r7-c`,name:`보관함`,stat:n.wearN?`더 센 것 ${n.wearN}`:n.stockN?`${l(n.stockN)}개`:`비어 있어요`,dot:n.wearN,pic:`${e}p/k-boxes.webp`,pet:`ant-cheer`,fx:.622,fy:.892,side:`r`},{act:`dis`,cls:`r7-d`,name:`분해`,stat:n.disCnt?`${n.disCnt}개`:`재료로 바꿔요`,dot:n.disCnt,pic:`${t}item2/item2-6/5.webp`,pet:`hedgehog-idle`,fx:.492,fy:.967,side:`r`}];let C=0;const w=e=>{if(!e||C>=3)return``;C++;return O(typeof e===`number`?String(Math.min(99,e)):e)};a.innerHTML=`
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
      `;const A=d.querySelector(`.r7-bg-drawer`);if(A&&x)A.scrollTop=x;h(d,`[data-x="1"]`,()=>f());h(d,`[data-r7-help]`,()=>{SND.fx(`tap`);n.helpBag()});h(d,`[data-r7-tape]`,()=>{if(!n.has(`tape`)){SND.fx(`no`);toast(`테이프는 4일째부터 쓸 수 있어요.`);return}SND.fx(`tap`);n.openTape(p)});h(d,`[data-r7-pickboss]`,()=>{SND.fx(`tap`);n.openPick({n:S.stage,goal:0},g.s)});h(d,`[data-r7-dr]`,e=>{c=+e.r7Dr;l(c);SND.fx(`tap`);y()},150);h(d,`[data-r7-pick]`,e=>{const t=e.r7Pick;n.setSel([t,n.lowOf(t)]);delete n.I.fresh[t];SND.fx(`sel`);y()},120);h(d,`[data-r7-tier]`,e=>{const t=n.getSel();if(!t)return;n.setSel([t[0],+e.r7Tier]);SND.fx(`sel`);y()},120);h(d,`[data-r7-w]`,e=>{n.setWsel(+e.r7W);SND.fx(`sel`);y()},120);h(d,`[data-r7-idle]`,e=>{SND.fx(`tap`);f(1);n.WK[+e.r7Idle]?.[2]?.()});h(d,`[data-r7-m]`,e=>{n.doIt(e.r7M,p)},280)}y();u=setInterval(()=>{if(!d.isConnected){clearInterval(u);return}d.querySelectorAll(`[data-r7-wtm]`).forEach(e=>{const t=TM.list?.find(t=>t.id===+e.dataset.r7Wtm);if(t)e.textContent=hm(TM.left(t))})},1e3);return p}const L={it:{id:`boss_angry_dir`,name:`호통 상무님`,pic:`${t}mob3/boss4-01/1.webp`,home:`${t}mob3/boss4-01/2.webp`,sayIn:`다들 이리 와! 다시!`,sayHome:`나도 집에 가고 싶었어!`},food:{id:`boss_food_peak`,name:`피크타임 점장님`,pic:`${t}mob3/boss4-01/3.webp`,home:`${t}mob3/boss4-01/4.webp`,sayIn:`12시 10분! 불 올려!`,sayHome:`피크 끝! 다들 밥 먹자!`},hospital:{id:`boss_hosp_chief`,name:`밤샘 당직 과장님`,pic:`${t}mob3/boss4-04/3.webp`,home:`${t}mob3/boss4-04/4.webp`,sayIn:`회진 두 바퀴만 더 돌자!`,sayHome:`믿고 맡길게! 집으로!`},build:{id:`boss_build_exec`,name:`공기 단축 소장님`,pic:`${t}mob3/boss4-05/1.webp`,home:`${t}mob3/boss4-05/2.webp`,sayIn:`다음 주 금요일까지 되지?`,sayHome:`튼튼한 게 최고! 오늘 끝!`},tv:{id:`boss_tv_live`,name:`생방 10초 전 피디`,pic:`${t}mob3/boss4-04/5.webp`,home:`${t}mob3/boss4-04/6.webp`,sayIn:`생방 10초 전! 1번 큐!`,sayHome:`생방 무사고! 다들 퇴근!`},ship:{id:`boss_ship_dawn`,name:`새벽 배송 센터장`,pic:`${t}mob3/boss4-05/3.webp`,home:`${t}mob3/boss4-05/4.webp`,sayIn:`아침 7시 정각 도착 보장!`,sayHome:`조기 도착 끝! 푹 잡니다!`}};const R={it:{id:`promo_r2`,name:`5시 55분 팀장님`,pic:`${t}mob3/boss4-02/3.webp`,home:`${t}mob3/boss4-02/4.webp`,sayIn:`간단한 건데 오늘 중으로만~`,sayHome:`내일 합시다! 같이 퇴근!`},food:{id:`boss_food_menu`,name:`신메뉴 집착 본부장`,pic:`${t}mob3/boss4-04/1.webp`,home:`${t}mob3/boss4-04/2.webp`,sayIn:`민트 김치 버거 한 입만!`,sayHome:`역시 기본이 최고! 퇴근!`},hospital:{id:`promo_r5`,name:`10원 감사실장`,pic:`${t}mob3/boss4-03/3.webp`,home:`${t}mob3/boss4-03/4.webp`,sayIn:`참석 3명인데 왜 4잔이죠?`,sayHome:`10원 찾았다! 완벽 감사!`},build:{id:`promo_r3`,name:`목표 올리는 본부장님`,pic:`${t}mob3/boss4-02/5.webp`,home:`${t}mob3/boss4-02/6.webp`,sayIn:`이번 목표 1.5배로 가죠!`,sayHome:`통과! 본부장으로 모십니다!`},tv:{id:`promo_r4`,name:`회식에 진심 전무님`,pic:`${t}mob3/boss4-03/1.webp`,home:`${t}mob3/boss4-03/2.webp`,sayIn:`2차는 노래방 딱 30분만!`,sayHome:`전원 택시 타! 나도 간다!`},ship:{id:`promo_r6`,name:`까다로운 대주주`,pic:`${t}mob3/boss4-03/5.webp`,home:`${t}mob3/boss4-03/6.webp`,sayIn:`칼퇴하고 회사가 클까요?`,sayHome:`일찍 가도 잘 크네요!`}};const z=(e,t)=>{const n=IND[e.ind]?.[1]||`it`;return Math.floor((t||0)/6)%2===1&&R[n]?R[n]:L[n]};const B={piece:`${t}item2/item2-4/5.webp`,paper:`${t}ui/items-2/1.webp`,clip:`${t}ui/items-2/2.webp`,ink:`${t}ui/items-2/3.webp`};function V(n){const r=n.guestOf(n.I.day);const i=n.guestOf(n.I.day+1);const a=e=>({g:e,kind:r.kind,ind:r.ind});n.I.guest.seen=1;let s=0;const c={};const u=e=>{if(c[e])return c[e];const t=n.advise(a(e));const r=e<2&&u(e+1);if(r?.s&&r.z>t.z)Object.assign(t,{s:r.s,z:n.chance(a(e),r.s)});return c[e]=t};if(n.I.day!==6){for(let e=2;e>=0;e--)if(u(e).z>=.5){s=e;break}}const{el:d,close:f}=v(`r7-vp`,`오늘의 어려운 손님`,()=>{n.paint()});const p=IND[r.ind][1];const m=z(r,n.I.day);const g=z(i,n.I.day+1);const _=n.TOOLI[r.ind];const y=n.P[_]?.name||`업종 도구`;function x(){if(!d.isConnected)return;const c=n.I.guest.tries<1&&n.I.guest.best>=0;const v=n.I.guest.tries<1;const b=u(s);const w=b.s;const T=!!(w?.tn&&_===w.t);const E=w?n.tagsOf(w):[];const D=n.oneOf(E);const O=n.mixOf(E);const k=c?`웃으며 배웅 완료! 최고 보상을 받았어요`:D?`같은 색 셋을 챙겨 1.25배`:O?`세 색을 고루 챙겨 보호막 10%`:T?`${IND[r.ind][0]} 도구 1.5배 적용`:w?`이렇게 챙겨서 맞이해요`:`맨손으로도 이길 만해요`;const A=c?`내일: ${IND[i.ind][0]} · ${g.name}`:T?`${y} 일치로 1.5배 추가`:w?`바꾸기 버튼으로 직접 바꿀 수 있어요`:`원하면 준비물을 더 챙길 수 있어요`;const j=w?[`p`,`t`,`m`].filter(e=>w[e+`n`]).map(e=>{const t=w[e],n=w[e+`n`];const r=e===`t`&&t===_;return{id:t,tag:r?`1.5배`:n>1?`${n}단계`:{p:`서류`,t:`도구`,m:`한 수`}[e],fit:r}}):[];d.innerHTML=`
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
            <b>가장 높은 보상 1개 받기</b>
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
window.__D23.rest[102]=()=>{
;(()=>{const N=`#342520`;const P=4;const F=16;const te=.08;const i=.05;const a=320;const o=(e,t,n)=>Math.max(t,Math.min(n,e));const s=()=>window.SAVE?.now?window.SAVE.now():Date.now();const c=()=>{try{return matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.body.classList.contains(`still`)}catch{return false}};const l=()=>typeof S!==`undefined`?S:window.S;const u=()=>typeof B===`function`?B():window.B?.();const d=e=>!!e&&(typeof alive===`function`?alive(e):!e.dead&&!e.gone);const f=()=>typeof mobs!==`undefined`?mobs:window.mobs||[];const p=()=>typeof near===`function`?near():f().filter(e=>d(e)&&e.in);const m=()=>typeof boss!==`undefined`?boss:window.boss;const h=()=>typeof RK!==`undefined`?RK:window.RK||[];const g=e=>typeof title===`function`?title(e):window.title?.(e)||h()?.[e]?.[0]||`수습`;const _=()=>typeof BUS!==`undefined`?BUS:window.BUS;const v=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL;const y=()=>typeof SND!==`undefined`?SND:window.SND;const b=e=>{if(typeof quake===`function`)quake(e);else window.quake?.(e)};const x=e=>{if(typeof toast===`function`)toast(e);else window.toast?.(e)};const C={0:`선배님`,1:`사원님`,2:`대리님`,3:`팀장님`,4:`본부장님`,5:`사장님`,6:`부회장님`,7:`회장님`};const w={3:[`알겠습니다, 팀장님!`,`바로 처리할게요, 팀장님!`],4:[`알겠습니다, 본부장님!`,`바로 붙겠습니다!`,`전원 집중!`],5:[`알겠습니다, 사장님!`,`즉시 처리하겠습니다!`,`최우선 진행!`],6:[`명령 받들겠습니다, 부회장님!`,`전 부서 집중!`,`바로 움직이겠습니다!`],7:[`뜻대로 하겠습니다, 회장님!`,`회장님 안건 최우선!`,`일괄 처리!`]};const T={it:{ind:0,indName:`사내 스타트업`,member:0,bossSay:`휴... 나머지는 내일 메일로! 먼저 퇴근하겠습니다!`,bossPic:`rooftop/thing23/cut/mob-hd/meeting5.webp`,bossFallback:`cut/s/bosses/3.webp`},food:{ind:1,indName:`프랜차이즈`,member:4,bossSay:`기름 불 껐다! 오늘 장사 끝, 편하게 쉽시다!`,bossPic:`cut/mob/boss2-food-1/2.webp`,bossFallback:`cut/mob/boss-it-food/2.webp`},hospital:{ind:2,indName:`병원`,member:9,bossSay:`가운 걸어 두고 드디어 집으로! 오늘 수고하셨습니다!`,bossPic:`cut/mob/boss2-hospital-1/2.webp`,bossFallback:`cut/mob/boss-hospital-build/1.webp`},build:{ind:3,indName:`건설사`,member:12,bossSay:`안전모 벗고 오늘 작업 끝! 다들 편히 가세요!`,bossPic:`rooftop/thing23/cut/mob/boss2-build-1/1.webp`,bossFallback:`cut/s/bosses/2.webp`},tv:{ind:4,indName:`방송국`,member:16,bossSay:`컷! 오늘 녹화 끝! 이제 진짜 퇴근입니다!`,bossPic:`cut/mob2/boss3-02/1.webp`,bossFallback:`cut/mob/boss-tv-ship/1.webp`},ship:{ind:5,indName:`물류센터`,member:21,bossSay:`마지막 송장 찍었다! 오늘 물량 끝, 퇴근!`,bossPic:`cut/mob/boss2-ship-1/2.webp`,bossFallback:`cut/mob/boss-tv-ship/2.webp`}};const E=[`it`,`food`,`hospital`,`build`,`tv`,`ship`];const D=(()=>{let e=null;const t=()=>{if(document.hidden)return false;const e=y();if(e&&e.on===false)return false;return true};const n=()=>{const e=typeof window.SFX?.vol===`number`?window.SFX.vol:.72;return Math.max(.08,Math.min(1,e))};const r=()=>{if(!t())return null;try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;if(!e)e=new t;if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const i=(e,t,r,i,a,o=`triangle`,s=0)=>{const c=e.currentTime+s;const l=e.createOscillator();const u=e.createGain();l.type=o;l.frequency.setValueAtTime(t,c);if(r!==t)l.frequency.exponentialRampToValueAtTime(Math.max(24,r),c+i);u.gain.setValueAtTime(1e-4,c);u.gain.linearRampToValueAtTime(a*n(),c+Math.min(.012,i*.25));u.gain.exponentialRampToValueAtTime(1e-4,c+i);l.connect(u);u.connect(e.destination);l.start(c);l.stop(c+i+.02)};const a=(e,t,r,i,a,o=1.6,s=0)=>{const c=e.currentTime+s;const l=Math.max(128,Math.floor(e.sampleRate*i));const u=e.createBuffer(1,l,e.sampleRate);const d=u.getChannelData(0);for(let e=0;e<l;e++)d[e]=(Math.random()*2-1)*(1-e/l);const f=e.createBufferSource();f.buffer=u;const p=e.createBiquadFilter();p.type=`bandpass`;p.frequency.setValueAtTime(t,c);if(r!==t)p.frequency.exponentialRampToValueAtTime(Math.max(80,r),c+i);p.Q.value=o;const m=e.createGain();m.gain.setValueAtTime(a*n(),c);m.gain.exponentialRampToValueAtTime(1e-4,c+i);f.connect(p);p.connect(m);m.connect(e.destination);f.start(c)};document.addEventListener(`visibilitychange`,()=>{if(document.hidden&&e&&e.state===`running`){try{e.suspend()}catch{}}});return{mark(e=4){const t=r();if(!t)return;a(t,1500,3800,.095,.26,2,0);i(t,290,145,.065,.34,`triangle`,.045);a(t,3200,1900,.04,.22,1.5,.045);const n=e>=6?1174.7:e>=4?1046.5:880;i(t,n*.75,n,.085,.24,`triangle`,.075);if(e>=5)i(t,196,130.8,.14,.22,`sine`,.05)},salute(e=4,t=0){const n=r();if(!n)return;const a=587.3+t*55+Math.max(0,e-3)*24;i(n,a,a*1.12,.055,.16,`triangle`,0);i(n,a*1.33,a*1.48,.09,.18,`sine`,.05)},done(){const e=r();if(!e)return;i(e,1046.5,1318.5,.07,.22,`triangle`,0);i(e,1567.9,1567.9,.15,.22,`sine`,.06)},cdTap(){const e=r();if(!e)return;i(e,680,480,.04,.14,`triangle`,0)},cardSlide(){const e=r();if(!e)return;a(e,1400,4200,.11,.24,1.7,0);[523.25,659.25,783.99].forEach((t,n)=>i(e,t,t,.2,.16,`sine`,.06+n*.06))},cardStamp(){const e=r();if(!e)return;i(e,210,80,.11,.34,`triangle`,0);a(e,2600,1200,.06,.24,1.4,0);[523.25,659.25,783.99,1046.5].forEach((t,n)=>{i(e,t,t,.26,.22,`triangle`,.05+n*.06)})}}})();function O(){const e=l();const t=window.TEAMS?.state?.()||e&&(e.tm||={});const n=t||e||(window.S||={});if(!n.lead||typeof n.lead!==`object`){n.lead={scouted:{},marks:0,done:0}}n.lead.scouted||={};return n.lead}const k={m:null,rem:0,cd:0,age:0,rank:0,taste:false,who:new Set,mult:0,bubbles:[],pops:[],hintUsed:false,hintT:0,bonusDmg:0,lastTapMs:0};function ee(e=l()?.r??0){return C[e]||`본부장님`}function A(){if(!window.TMFIGHT?.list)return[];return window.TMFIGHT.list().filter(e=>e&&e.tm&&e.c)}function j(e=`end`){if(k.m&&e===`kill`){const e=k.m;k.pops.push({x:o(e.x,64,326),y:o(e.y-(e.h||70)*.72,114,272),txt:`안건 완료!`,col:`#2cc0a2`,a:0,d:.9});O().done=(O().done||0)+1;D.done()}k.m=null;k.rem=0;k.who.clear();k.mult=0}function M(e,t={}){const n=l();const r=u();if(!n||!e||!d(e))return{ok:false,reason:`invalid`};if(r?.demo||r?.down)return{ok:false,reason:`inactive`};const a=n.r||0;if(a<3)return{ok:false,reason:`locked`};const s=A();if(!s.length){if(!t.silent)x(`팀원을 앉히면 긴급 안건을 지시할 수 있어요`);return{ok:false,reason:`no-team`}}if(k.m===e&&k.rem>0&&!t.force){return{ok:false,reason:`already`,left:Math.ceil(k.rem)}}if(k.cd>0&&!t.force){const t=k.rem>0;const n=Math.max(1,Math.ceil(t?k.rem:k.cd));k.pops.push({x:o(e.x,64,326),y:o(e.y-(e.h||70)-18,108,258),txt:t?`안건 진행 ${n}초`:`충전 ${n}초`,col:`#fff4d8`,ink:true,a:0,d:.9});D.cdTap();return{ok:false,reason:t?`active`:`cooldown`,left:n}}const f=a===3;const p=f?s.slice(0,1):s;k.m=e;k.rem=P;k.cd=F;k.age=0;k.rank=a;k.taste=f;k.mult=f?i:te;k.who=new Set(p.map(e=>e.n));k.hintUsed=true;k.bubbles=[];k.pops=[];const m=w[a]||w[4];p.forEach((t,n)=>{t.hop=.28;if(t.g>.6)t.m=e;if(n<2){k.bubbles.push({q:t,txt:m[n]||m[0],delay:n*.16,a:-n*.16,d:1.85,primary:n===0})}window.TEAMS?.flashFace?.(t.n,n===0?`집중!`:``);if(!c()){setTimeout(()=>D.salute(a,n),90+n*115)}});O().marks=(O().marks||0)+1;D.mark(a);if(!c())b(f?.08:.14);try{_()?.emit?.(`lead:mark`,{mob:e,rank:a,taste:f,count:p.length})}catch{}return{ok:true,taste:f,count:p.length,mult:k.mult,dur:P,cd:F}}function e(e,t){if(!k.m||k.rem<=0)return null;if(!d(k.m))return null;if(!t||!t.includes(k.m))return null;if(!e||!k.who.has(e.n))return null;return k.m}function t(e,t,n=0){if(!k.m||k.rem<=0||e!==k.m)return 1;if(t!=null&&!k.who.has(t))return 1;if(n>0)k.bonusDmg+=n*k.mult;return 1+k.mult}function n(e,t,n){if(!t||t.demo)return;k.hintT+=e;if(k.cd>0)k.cd=Math.max(0,k.cd-e);if(t.down){if(k.m)j(`down`);k.bubbles=[]}if(k.m){k.age+=e;k.rem-=e;const t=n||f();if(!d(k.m)||!t.includes(k.m)){const e=P-Math.max(0,k.rem);k.cd=Math.max(8,F-e);j(`kill`)}else if(k.rem<=0){j(`timeout`)}}for(const t of k.bubbles)t.a+=e;k.bubbles=k.bubbles.filter(e=>e.a<e.d);for(const t of k.pops)t.a+=e;k.pops=k.pops.filter(e=>e.a<e.d)}function r(e){if(!k.m||k.rem<=0||!d(k.m))return;const t=k.m;const n=c()?1:o(k.age/.14,0,1);const r=Math.max(30,(t.h||70)*(t.boss?.36:.48));const i=t.y+3;e.save();const a=r*2.15*n;const s=t.x-r*1.08;e.beginPath();e.moveTo(s+6,i-8);e.lineTo(s+a+6,i-8);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.fillStyle=`#ffe645`;e.fill();e.beginPath();e.moveTo(s,i+2);e.lineTo(s+a,i+2);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.fillStyle=`#f5b800`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.lineJoin=`round`;e.beginPath();e.moveTo(s+6,i-8);e.lineTo(s+a+6,i-8);e.lineTo(s+a-4,i+8);e.lineTo(s-4,i+8);e.closePath();e.stroke();const l=t.boss?28:19;const u=t.y-(t.h||70)*.48;const f=c()?0:Math.sin(k.age*11)*2.2;const p=r*.88+f;e.lineWidth=5;e.strokeStyle=N;e.lineCap=`round`;const m=()=>{e.beginPath();e.moveTo(t.x-p+8,u-l);e.lineTo(t.x-p,u-l);e.lineTo(t.x-p,u+l);e.lineTo(t.x-p+8,u+l);e.moveTo(t.x+p-8,u-l);e.lineTo(t.x+p,u-l);e.lineTo(t.x+p,u+l);e.lineTo(t.x+p-8,u+l);e.stroke()};m();e.lineWidth=2.6;e.strokeStyle=`#ffe645`;m();const h=A().filter(e=>k.who.has(e.n));for(const n of h){const a=n.x+14;const o=n.y+1;const s=t.x-r*.72;const l=i;const u=(a+s)*.5;const d=Math.max(o,l)+12;e.save();e.setLineDash([7,5]);e.lineDashOffset=c()?0:-k.age*46;e.lineWidth=4.2;e.strokeStyle=N;e.beginPath();e.moveTo(a,o);e.quadraticCurveTo(u,d,s,l);e.stroke();e.lineWidth=2.2;e.strokeStyle=`#ff9d2b`;e.stroke();e.restore()}e.restore()}function ne(e,t,n,r,i,a,s){e.save();e.translate(t,n);e.rotate(-.11);e.scale(a,a);const c=s?88:82;const l=38;const u=-c/2;const d=-l/2;e.beginPath();e.moveTo(u,d);e.lineTo(u+c,d);e.lineTo(u+c,d+l-10);e.lineTo(u+c-10,d+l);e.lineTo(u,d+l);e.closePath();e.fillStyle=`#fff176`;e.fill();e.lineWidth=2.2;e.strokeStyle=N;e.lineJoin=`round`;e.stroke();e.fillStyle=s?`#ffd94d`:`#ff9d2b`;e.fillRect(u+2,d+2,c-4,6);e.beginPath();e.moveTo(u+c-10,d+l);e.lineTo(u+c-10,d+l-10);e.lineTo(u+c,d+l-10);e.closePath();e.fillStyle=`#e5be2e`;e.fill();e.stroke();e.beginPath();e.arc(0,d+1,5.2,0,Math.PI*2);e.fillStyle=`#f2574c`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.stroke();e.fillStyle=`#ffffff`;e.beginPath();e.arc(-1.6,d-.5,1.5,0,Math.PI*2);e.fill();e.font=`13.5px DH, LB, sans-serif`;e.textAlign=`center`;e.fillStyle=N;e.fillText(r,0,d+22);const f=c-20;e.fillStyle=N;e.fillRect(u+6,d+l-9,f,5);e.fillStyle=s?`#2cc0a2`:`#f2574c`;e.fillRect(u+7,d+l-8,Math.max(0,(f-2)*o(i,0,1)),3);e.restore()}function re(e,t,n,r,i,a,s){e.save();e.globalAlpha=o(a,0,1);e.font=(s?`13.5px`:`12.5px`)+` DH, LB, sans-serif`;const c=e.measureText(r).width;const l=14;const u=11;const d=c+l+u;const f=s?25:22;const p=Math.min(195,d/2+64);const m=Math.max(195,322-d/2);const h=o(t,p,m);const g=o(n,114,286);const _=h-d/2;const v=g-f/2;e.beginPath();e.roundRect(_,v,d,f,9);e.fillStyle=s?`#fffdf2`:`#ffffff`;e.fill();e.lineWidth=2.2;e.strokeStyle=N;e.stroke();e.fillStyle=s?`#ff9d2b`:`#ffe645`;e.beginPath();e.roundRect(_+3,v+3.5,5,f-7,2);e.fill();const y=o(i,_+14,_+d-14);e.beginPath();e.moveTo(y-5,v+1);e.lineTo(y,v-7);e.lineTo(y+5,v+1);e.closePath();e.fillStyle=s?`#fffdf2`:`#ffffff`;e.fill();e.stroke();e.fillRect(y-4.5,v-.5,9,4);e.fillStyle=N;e.textAlign=`left`;e.fillText(r,_+l,g+4.5);e.restore();return{x0:_,y0:v,w:d,h:f,cy:g}}function ie(e){const t=l();const n=u();if(!t||n?.demo)return;const r=t.r||0;const i=parseFloat(document.documentElement.style.getPropertyValue(`--crop`))||0;const a=(m()?132:112)+i;if(!k.m&&!k.hintUsed&&r>=3&&k.cd<=0&&!n?.down&&A().length>0){const t=p();const n=t[0];if(n&&n.x>80&&n.x<350){const t=c()?0:Math.sin(k.hintT*4.5);const r=o(n.x,100,300);const i=n.y-5;e.save();e.beginPath();e.ellipse(r,n.y-1,27+t*2,7+t*.6,0,0,Math.PI*2);e.lineWidth=5;e.strokeStyle=N;e.stroke();e.lineWidth=2.4;e.strokeStyle=`#ffd94d`;e.stroke();e.font=`700 12px LB, sans-serif`;const a=`콕 눌러요`;const s=e.measureText(a).width+14;e.beginPath();e.roundRect(r-s/2,i-9,s,18,6);e.fillStyle=`#ffd94d`;e.fill();e.lineWidth=2;e.strokeStyle=N;e.stroke();e.fillStyle=N;e.textAlign=`center`;e.fillText(a,r,i+4.2);e.restore()}}if(k.m&&k.rem>0&&d(k.m)){const t=k.m;const n=o(t.x+(t.boss?4:0),108,278);const r=o(t.y-(t.h||70)-(t.boss?20:42),a+20,206);const i=c()?1:k.age<.14?1.55-k.age/.14*.62:k.age<.22?.93+(k.age-.14)/.08*.07:1;if(!c()&&k.age<.22){const t=k.age/.22;e.save();e.globalAlpha=1-t;e.translate(n,r);for(let n=0;n<6;n++){const r=n/6*Math.PI*2+.35;const i=26+t*14;const a=44+t*22;e.strokeStyle=n%2?`#ffe645`:N;e.lineWidth=3;e.lineCap=`round`;e.beginPath();e.moveTo(Math.cos(r)*i,Math.sin(r)*i);e.lineTo(Math.cos(r)*a,Math.sin(r)*a);e.stroke()}e.restore()}let s=false;try{s=!!window.SPEED?.view?.ban||fx.some(e=>e.k===`ban`&&e.a<e.d)}catch{}if(!s)ne(e,n,r,k.taste?`안건 맛보기`:`긴급 안건!`,k.rem/P,i,k.taste)}const s=[];for(const t of k.bubbles){if(t.a<0)continue;const n=t.a<.12?t.a/.12:t.a>t.d-.28?(t.d-t.a)/.28:1;let r=o((t.q.y||295)-(t.primary?18:50),a+14,282);for(const e of s){if(Math.abs(r-e)<30)r=e-31}if(r<a+10)r=(s[s.length-1]||a+14)+31;const i=Math.max(122,(t.q.x||74)+46);const c=re(e,i,r,t.txt,Math.max(76,t.q.x||76),n,t.primary);s.push(c.cy)}for(const t of k.pops){const n=t.a/t.d;const r=n>.72?(1-n)/.28:1;const i=!c()&&n<.16?1.45-n/.16*.45:1;e.save();e.globalAlpha=o(r,0,1);e.translate(t.x,t.y-n*18);e.rotate(t.ink?0:-.1);e.scale(i,i);e.font=(t.ink?`13px`:`16px`)+` BH, LT, DH, sans-serif`;const a=e.measureText(t.txt).width+20;const s=t.ink?24:30;e.beginPath();e.roundRect(-a/2,-s/2,a,s,8);e.fillStyle=t.col;e.fill();e.lineWidth=2.4;e.strokeStyle=N;e.stroke();e.fillStyle=t.ink?N:`#ffffff`;e.textAlign=`center`;if(!t.ink){e.lineWidth=3.5;e.strokeStyle=N;e.lineJoin=`round`;e.strokeText(t.txt,0,5.5)}e.fillText(t.txt,0,t.ink?4.5:5.5);e.restore()}}function I(){const e=document.getElementById(`cv`);if(!e||e.dataset.ldTap)return;e.dataset.ldTap=`1`;e.addEventListener(`pointerdown`,t=>{const n=l();const r=u();if(!n||n.r<3)return;if(r?.demo||r?.down)return;if(document.querySelector(`.full, .pop, .k-pop, .ld-scout`))return;const i=s();if(i-k.lastTapMs<140)return;const a=e.getBoundingClientRect();if(!a.width||!a.height)return;const o=(t.clientX-a.left)/a.width*390;const c=(t.clientY-a.top)/a.height*446-62;const p=f().filter(e=>d(e)&&(e.in||e.x>16&&e.x<384));if(!p.length)return;let m=null;let h=Infinity;for(const e of p){const t=e.h||70;const n=e.x;const r=e.y-t*.62;const i=Math.max(38,t*(e.boss?.54:.5));const a=Math.max(46,t*.72);if(Math.abs(o-n)<=i&&Math.abs(c-r)<=a){const t=Math.hypot(o-n,c-r);if(t<h){h=t;m=e}}}if(!m)return;k.lastTapMs=i;M(m)})}function L(){const e=l();const t=e?.r??0;const n=window.TMD;const r=n?.ranks||[];const i=window.TEAMS?.seats?window.TEAMS.seats():{n:0,field:0,who:[]};const a=window.TEAMS?.state?window.TEAMS.state():{};const o=!!window.TEAMS?.deputy?.();const s=i.n||0;const c=(i.who||[]).slice(0,s);const u=c.filter(e=>e>=0);const d=c.slice(0,Math.min(3,s)).filter(e=>e>=0).length;const f=Math.max(0,u.length-d);const p=t>=3&&(window.TEAMS?.postK?.(`support`)||0)>0&&a.call>=0;const m=u.length+(p?1:0);const _=window.TEAMS?.metN?window.TEAMS.metN():[];const v=_.length;const y=typeof a.arm===`number`&&a.arm>=0?a.arm:-1;let b=null;for(let e=t+1;e<r.length;e++){if((r[e]?.seats||0)>s){b={r:e,name:r[e].name,seats:r[e].seats};break}}let x=``;if(t<3&&!o){x=v>0?`만난 동료 ${v}명 · 팀장부터 2명을 이끌어요`:`팀장이 되면 2명을 이끌어요`}else if(m<s){x=`빈자리 ${s-m}칸 · 팀 화면에서 앉혀 보세요`}else if(b){x=`동료 ${v}명 · ${(e=>e+(/[가-힣]$/.test(e)&&(e.charCodeAt(e.length-1)-44032)%28?`이`:`가`))(String(b.name||``))} 되면 ${b.seats}명`}else if(y>=0&&n?.members?.[y]){x=`오른팔 ${n.members[y].name.split(` `).slice(-1)[0]} 포함 · 동료 ${v}명`}else{x=`현장 ${d}명 · 지원 ${f+(p?1:0)}명 · 동료 ${v}명`}const C={n:m,active:m,seats:s,field:d,support:f+(p?1:0),met:v,arm:y,deputy:o,rank:t,rankName:h()?.[t]?.[0]||r[t]?.name||`수습`,title:g(t),nextRank:b,label:`내가 이끄는 사람`,text:`${m}명`,sub:x,valueOf(){return m},toString(){return`${m}명`}};return C}function R(e,t,n=42,r=14){if(!e||!window.TEAMS?.person)return;const i=e.getContext(`2d`);if(!i)return;const a=2;const o=n;const s=Math.round(n*1.05);if(e.width!==o*a||e.height!==s*a){e.width=o*a;e.height=s*a}i.setTransform(a,0,0,a,0,0);i.clearRect(0,0,o,s);const c=window.TEAMS.person(i,t,{x:o*.5,y:s*1.18,H:s*1.24,p:v()?.IDLE,breath:0});if(!c&&r>0&&e.isConnected){setTimeout(()=>R(e,t,n,r-1),120)}}function z(e={}){const t=window.TMD;if(!t||!window.TEAMS)return[];const n=window.TEAMS.seats();const r=window.TEAMS.state();const i=n.n||0;const a=(n.who||[]).slice(0,i);const o=e.includeEmpty!==false;const s=e.limit||5;const c=[];for(let n=0;n<i&&c.length<s;n++){const i=a[n];if(i==null||i<0){if(o){c.push({n:-1,empty:true,seatIdx:n,field:n<3,arm:false,name:`빈자리`,shortName:`+`,job:``,role:``,grade:-1,gradeName:``,gradeColor:[`#fdfaf5`,`#ae9b8e`],title:``,st:0,render(){}})}continue}const s=t.members[i];if(!s)continue;const l=t.grades[s.grade]||{name:`C`,c:[`#cfe8db`,`#2e9b78`]};const u=r.st?.[i]||0;const d=s.name.split(` `);c.push({n:i,empty:false,seatIdx:n,field:n<3,arm:r.arm===i,name:s.name,shortName:d[d.length-1]||s.name,tag:d[0]||s.name,job:s.job||``,role:s.role||``,grade:s.grade,gradeName:l.name,gradeColor:l.c,title:t.numbers?.titles?.[u]||`사원`,st:u,render(t,n=e.size||42){R(t,i,n)}})}const u=(l()?.r||0)>=3&&(window.TEAMS.postK?.(`support`)||0)>0&&r.call>=0;if(u&&c.length<s&&!c.some(e=>e.n===r.call)){const n=t.members[r.call];if(n){const a=t.grades[n.grade]||{name:`C`,c:[`#cfe8db`,`#2e9b78`]};const o=n.name.split(` `);c.push({n:r.call,empty:false,seatIdx:i,field:false,supportCall:true,arm:r.arm===r.call,name:n.name,shortName:o[o.length-1]||n.name,tag:o[0]||n.name,job:n.job||``,role:n.role||``,grade:n.grade,gradeName:a.name,gradeColor:a.c,title:t.numbers?.titles?.[r.st?.[r.call]||0]||`사원`,st:r.st?.[r.call]||0,render(t,n=e.size||42){R(t,r.call,n)}})}}return c}function ae(e={}){const t=L();const n=e.variant===`badge`;const r=z({limit:n?4:5,includeEmpty:!n});const i=t.n===0?`ld-zero`:t.n>=5?`ld-max`:`ld-has`;const a=e.interactive===false;const o=a?`div`:`button`;const s=a?`data-static="1"`:`type="button" data-ld-open="1"`;let c=``;if(t.seats===0&&!r.length){c=n?`<span class="ld-face ld-face-lock" aria-label="팀장부터 개방"><span>팀장+</span></span>`:`<span class="ld-face ld-face-lock"><span>팀장</span></span><span class="ld-face ld-face-lock"><span>+2명</span></span>`}else{c=r.map(e=>{if(e.empty){return`<span class="ld-face ld-face-empty" aria-label="빈 팀원 자리"><span>+</span></span>`}const t=e.gradeColor[0]||`#fbf7ef`;const n=e.gradeColor[1]||`#62463c`;return`<span class="ld-face" style="--ld-bg:${t};--ld-sh:${t};--ld-bd:${n}" title="${e.name}">`+`${e.arm?`<i class="ld-face-arm" title="오른팔"></i>`:``}`+`<canvas data-ld-n="${e.n}" width="84" height="88"></canvas>`+`<em class="ld-face-nm">${e.shortName}</em></span>`}).join(``);if(t.n>r.filter(e=>!e.empty).length){c+=`<span class="ld-face-more">+${t.n-r.filter(e=>!e.empty).length}</span>`}}const l=t.seats>0?`자리 ${t.n}/${t.seats}`:`팀장부터`;if(n){return`<div class="pr ld-piece ld-badge ${i}" data-ld-piece="badge">`+`<${o} class="ld-card" ${s}>`+`<div class="ld-num-box">`+`<span class="ld-kicker"><i class="ld-kicker-dot"></i>${t.label}</span>`+`<div class="ld-big-line"><b class="ld-big-num">${t.n}</b><span class="ld-big-unit">명</span></div>`+`</div>`+`<div class="ld-faces">${c}</div>`+`</${o}></div>`}return`<div class="pr ld-piece ${i}" data-ld-piece="card">`+`<${o} class="ld-card" ${s}>`+`<div class="ld-card-top">`+`<div class="ld-num-box">`+`<span class="ld-kicker"><i class="ld-kicker-dot"></i>${t.label}</span>`+`<div class="ld-big-line"><b class="ld-big-num">${t.n}</b><span class="ld-big-unit">명</span><span class="ld-cap-tag">${l}</span></div>`+`</div>`+`</div>`+`<div class="ld-faces">${c}</div>`+`<p class="ld-sub">${t.sub}</p>`+`</${o}></div>`}function oe(e,t=42){if(!e)return;e.querySelectorAll(`canvas[data-ld-n]`).forEach(e=>{const n=+e.dataset.ldN;if(n>=0)R(e,n,t)})}function se(e,t={}){if(!e)return null;const n=t.variant===`badge`;const r=t.size||(n?34:42);const i=()=>{if(!e.isConnected)return;e.innerHTML=ae(t);oe(e,r);const n=e.querySelector(`[data-ld-open="1"]`);if(n){n.onclick=e=>{e.stopPropagation();if(typeof t.onClick===`function`)return t.onClick(L(),z());if(window.openTeam){y()?.fx?.(`tap`);window.openTeam(0)}}}};i();const a=[`team:change`,`promote`,`lead:scout`];const o=()=>{if(e.isConnected)i()};if(_()?.on)a.forEach(e=>_().on(e,o));return{update:i,destroy(){e.innerHTML=``}}}let V=null;let H=0;const ce=3e3;const le=2e4;function U(){const e=O();if(!Array.isArray(e.cards))e.cards=[];if(e.cards.some(t=>!t||!T[t.k]||e.scouted[t.k]))e.cards=e.cards.filter(t=>t&&T[t.k]&&!e.scouted[t.k]);return e.cards}const ue=()=>{const e=O();if(e.shown==null)e.shown=Object.keys(e.scouted).length?1:0;return!!e.shown};const de=e=>e<24&&!window.TEAMS?.state?.().base?.[e]&&(l()?.codex?.mate?.[e]||0)>0;function et(e,t,n){const r=T[e];const i=window.MOB_DATA?.bosses||[];const a=window.MOB_HAVE?.bossHome||{};const o=window.MOB_HAVE?.boss||{};const s=t?.mobId||t?.def?.id||t?.bossId||n?.bossId||``;const c=t?.name||n?.name||``;const l=t?.p||n?.pic||``;let u=s?i.find(e=>e.id===s):null;if(!u&&l){const e=String(l).split(`#`)[0];u=i.find(t=>o[t.id]===e||a[t.id]===e||t.pic?.[0]===e||t.picHome?.[0]===e)}if(!u&&c){u=i.find(e=>e.name===c||c.endsWith(e.name))}const d=u&&u.industry&&u.industry!==`common`&&u.industry!==e;if(d){u=i.find(t=>t.industry===e&&t.kind===`사람`)||i.find(t=>t.industry===e)||null}const f=u?.name||!d&&c||`${r.indName} 보스`;const p=u?.id?a[u.id]||``:``;const m=u?.id?o[u.id]||``:``;const h=p||!d&&l||m||r.bossPic;const g=!d&&(t?.say?.home||n?.say)||u?.say?.home||u?.say?.die||r.bossSay;return{bossId:u?.id||``,name:f,pic:h,say:g}}function W(e,t,n){if(O().scouted[e]||U().some(t=>t.k===e))return;const r=et(e,t,null);U().push({k:e,bossId:r.bossId,name:r.name,pic:r.pic,say:r.say,gave:n?1:0,at:s()});X(true)}function tt(){if(c())return``;const e=[`#ff9d2b`,`#2cc0a2`,`#ffd94d`,`#f2574c`,`#ffffff`];let t=``;for(let n=0;n<16;n++){const r=n%2===0;const i=r?3+n*3%11:85+n*3%11;const a=(r?1:-1)*(6+n%4*4)+`px`;const o=n*59+140+`deg`;const s=(n%5*.07).toFixed(2)+`s`;t+=`<i class="ld-cf" style="left:${i}%;background:${e[n%e.length]};--x:${a};--r:${o};--d:${s}"></i>`}return t}function nt(e){if(typeof e===`string`&&T[e])return e;const t=typeof e===`number`?e:l()?.ind??0;return E[t]||`it`}function G(){clearTimeout(H);if(V){V.remove();V=null;X()}}function K(e,t,n=20){const r=e?.getContext(`2d`);if(!r||!window.TEAMS?.person)return;const i=Math.max(2,Math.min(4,(e.clientHeight||210)/210*(window.devicePixelRatio||1)));e.width=Math.ceil(200*i);e.height=Math.ceil(210*i);r.setTransform(e.width/200,0,0,e.height/210,0,0);r.clearRect(0,0,200,210);const a=window.TEAMS.person(r,t,{x:100,y:200,H:186,p:v()?.IDLE,breath:0});if(!a&&n>0&&e.isConnected)setTimeout(()=>K(e,t,n-1),120)}function q(e,t=null,n={}){if(!window.TEAMS||!window.TMD)return null;const r=nt(e);const i=T[r];if(!i)return null;if(!n.force&&O().scouted[r])return null;if(V)G();const c=i.member;const u=window.TMD.members[c];if(!u)return null;const d=U().find(e=>e.k===r);const f=d?!!d.gave:de(c);const p=f?false:!!window.TEAMS.met(c);const m=(window.TMD.grades[u.grade]||{name:`C`}).name;const h=et(r,t,d);const g=h.name;const v=h.pic;const y=`${h.say} 우리 ${i.indName} ${u.name} 명함 받아 가요!`;const b=ee(l()?.r||0);O().shown=1;let x=`offer`;let C=false;let w=0;let E=null;function k(){if(C)return E;C=true;const e=p?2:1;let t=false;if(f){window.TEAMS.sync?.();t=true;try{_()?.emit?.(`team:join`,c)}catch{}}else{t=!!window.TEAMS.give(c,e)}const n=window.TEAMS.state();const a={indKey:r,indName:i.indName,member:c,memberName:u.name,bossName:g,isNew:t,shards:p?e:0,cardNow:n.card?.[c]||0,cardNeed:window.TEAMS.needOf?.(c)||1,canUp:!!window.TEAMS.canUp?.(c),at:s()};O().scouted[r]=a;U();E=a;try{_()?.emit?.(`lead:scout`,a);_()?.emit?.(`team:change`)}catch{}return a}const A=document.createElement(`div`);A.className=`full pr ld-scout`;A.setAttribute(`role`,`dialog`);A.setAttribute(`aria-label`,`우리 팀 오실래요?`);A.dataset.ind=r;A.dataset.stage=`offer`;if(n.auto)A.dataset.auto=`1`;const j=(e,t)=>`<h2 class="l-plate ${t}"><b class="ld-sc-title l-duo" data-t="${e}">${e}</b></h2>`;function M(){A.innerHTML=``+`<i class="ld-sc-cov"></i><i class="l-rays orange ld-sc-rays"></i>`+`<button type="button" class="ld-sc-x" data-x="1" aria-label="나중에 보기"></button>`+`<div class="ld-sc-head">`+`<p class="ld-sc-bubble">${y}</p>`+`<img class="ld-sc-boss" src="${v}" alt="${g}" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src='${i.bossFallback}'">`+j(`우리 팀 오실래요?`,`orange`)+`</div>`+`<div class="ld-sc-stage">`+`<div class="ld-bizcard">`+`<canvas class="ld-biz-face" data-ld-biz="${c}"></canvas>`+WORD2(`<div class="ld-biz-body"><small class="ld-biz-co">${g} 추천 · ${i.indName}</small><b class="ld-biz-rank">${u.name}</b></div>`)+`<span class="ld-biz-note">${p?`명함 조각 2장을 받아요`:WORD2(`추천 팀원 영입 명함`)}</span>`+`</div>`+`</div>`+`<div class="ld-sc-foot">`+`<button type="button" class="l-btn big mint ld-cta" data-ld-act="give">명함 내밀기</button>`+`</div>`;R(A.querySelector(`[data-ld-biz]`),c,74);P()}function N(e){x=`joined`;A.dataset.stage=`joined`;const t=U().length;const n=e.cardNeed>0?o(e.cardNow/e.cardNeed,0,1):1;const r=e.isNew?`잘 부탁드립니다, ${b}!`:`반갑습니다, ${b}!`;const i=e.isNew?(l()?.r||0)>=3?`팀 화면에서 바로 자리에 앉힐 수 있어요`:`팀장이 되면 함께 싸워요`:e.canUp?`명함이 다 모였어요. 팀 화면에서 직함을 올려요`:`다음 직함까지 명함 ${Math.max(0,e.cardNeed-e.cardNow)}장`;A.innerHTML=``+`<i class="ld-sc-cov"></i><i class="l-rays ld-sc-rays"></i>`+`<div class="ld-sc-confetti">${tt()}</div>`+`<button type="button" class="ld-sc-x" data-x="1" aria-label="닫기"></button>`+`<div class="ld-sc-head">`+`<p class="ld-sc-bubble">${r}</p>`+`<canvas class="ld-sc-boss" data-ld-join="${c}" width="400" height="420"></canvas>`+j(e.isNew?`한 팀이 됐어요!`:`명함 조각 +2`,``)+`</div>`+`<div class="ld-sc-stage">`+`<div class="l-paper ld-mate-card">`+`<span class="l-slot ld-mate-grade" data-g="${m}"><b>${m}</b></span>`+`<div class="ld-mate-info">`+`<div class="ld-mate-name">${u.name}</div>`+`<div class="ld-mate-job">${u.job}</div>`+`</div>`+`<span class="ld-mate-badge">${e.isNew?`새 팀원`:`명함 조각 +${e.shards}`}</span>`+(e.isNew?``:`<div class="l-bar mint ld-shard-bar" style="--v:${n.toFixed(3)}"><b>명함 ${e.cardNow}/${e.cardNeed}</b></div>`)+`<p class="ld-mate-tip">${i}</p>`+`</div>`+`</div>`+`<div class="ld-sc-foot">`+(t?`<button type="button" class="l-btn big mint ld-cta" data-ld-act="next">다음 명함</button>`:`<button type="button" class="l-btn big mint ld-cta" data-ld-act="done">좋아요</button>`)+((l()?.r||0)>=3?`<button type="button" class="ld-sublink" data-ld-act="team">팀 화면 보기</button>`:``)+`</div>`;K(A.querySelector(`canvas[data-ld-join]`),c);P()}function P(){const e=(e,t)=>{const n=A.querySelector(e);if(n)n.onclick=e=>{e.stopPropagation();const n=s();if(n-w<a)return;w=n;t()}};e(`[data-x="1"]`,()=>{D.cdTap();if(!C)W(r,{name:g,p:v},f);G()});e(`[data-ld-act="give"]`,()=>{if(x!==`offer`)return;clearTimeout(H);const e=k();D.cardStamp();N(e)});e(`[data-ld-act="done"]`,()=>{D.cdTap();G()});e(`[data-ld-act="next"]`,()=>{G();J()});e(`[data-ld-act="team"]`,()=>{D.cdTap();G();setTimeout(()=>window.openTeam?.(0),50)})}document.body.appendChild(A);V=A;M();D.cardSlide();X();if(n.auto){H=setTimeout(()=>{if(V===A&&x===`offer`){W(r,{name:g,p:v},f);G()}},le);A.addEventListener(`pointerdown`,()=>clearTimeout(H),{once:true})}return A}const J=()=>{const e=U()[0];return e?q(e.k,null):null};let Y=``;function rt(e,t){const n=t.getBoundingClientRect(),r=n.width/(t.offsetWidth||1)||1,i=e.offsetWidth,a=e.offsetHeight;if(!n.width||!i)return;const o=[];for(const e of t.querySelectorAll(`#hm-boss, .hm-act, #hm-week`)){let t=null;for(const n of[e,...e.querySelectorAll(`*`)]){const e=n.getBoundingClientRect();if(e.width&&e.height)t=t?[Math.min(t[0],e.left),Math.min(t[1],e.top),Math.max(t[2],e.right)]:[e.left,e.top,e.right]}if(t)o.push([(t[0]-n.left)/r,(t[1]-n.top)/r,(t[2]-n.left)/r])}const s=t.offsetHeight-(parseFloat(getComputedStyle(t).getPropertyValue(`--gob`))||64)-a;const c=e=>o.reduce((t,n)=>n[0]<e+i+5&&n[2]>e-5?Math.min(t,n[1]-a-5):t,s);let l=8,u=c(8);for(const e of[74,132]){const t=c(e);if(t>u+40){l=e;u=t}}const d=`left:${l}px;top:${Math.round(u)}px;bottom:auto`;if(e.dataset.at!==d){e.dataset.at=d;e.style.cssText=d}}function X(e){const t=document.querySelector(`#hm-root .m-sc`);let n=document.getElementById(`ld-note`);const r=U();const i=l();if(!t||!r.length||V||(i?.r||0)<1||(i?.taps||0)<1){n?.remove();Y=``;return}if(!n||!n.isConnected){n=document.createElement(`button`);n.id=`ld-note`;n.type=`button`;n.className=`ld-note`;n.innerHTML=`<canvas></canvas><b>명함</b><em class="l-dot"></em>`;n.onclick=e=>{e.stopPropagation();if(!document.querySelector(`.full`))J()};t.append(n);Y=``;e=true}rt(n,t);const a=`${r[0].k}|${r.length}`;if(a!==Y){Y=a;const e=window.TMD?.members?.[T[r[0].k].member];n.setAttribute(`aria-label`,`모아 둔 명함 ${r.length}장. ${e?.name||``}`);n.querySelector(`.l-dot`).textContent=r.length;R(n.querySelector(`canvas`),T[r[0].k].member,34)}if(e&&!c())n.animate([{transform:`translateY(26px) scale(.5)`,opacity:0},{transform:`translateY(-5px) scale(1.12)`,opacity:1,offset:.6},{transform:`none`,opacity:1}],{duration:420,easing:`cubic-bezier(.2,1.2,.4,1)`})}const it={cv:1,"skl-cv":1,"hm-root":1};function at(){if(window.FIRST3?.quiet?.())return false;const e=l(),t=u();if(!e||document.hidden||t?.demo||t?.down||e.busy||e.auto||e.week?.on||(e.r||0)<1||(e.taps||0)<1||window.DRAWTAB?.isActive?.()||document.body.classList.contains(`pdr-active`)||document.body.classList.contains(`pday-draw`))return false;const n=m();if(n&&d(n))return false;const r=window.TMFIGHT?.state?.();if(r&&(r.gatherOn||r.meetOn))return false;if(document.querySelector(`.full, .k-pg, .r7-root, .pop, .k-pop, .at-pop, .at-unlock, .sy, .sp-pan, .ps-win, .k-res, .it-card, #lost, .tk-bann, .hit-m`))return false;const i=innerWidth*innerHeight*.2;for(const e of document.body.children){if(it[e.id]||e.classList.contains(`cx-live`)||/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(e.tagName))continue;const t=e.getBoundingClientRect();if(t.width*t.height<i)continue;const n=getComputedStyle(e);if(n.display!==`none`&&n.visibility!==`hidden`&&+n.opacity>.05)return false}return true}let Z=0;function ot(){if(!window.TEAMS?.state||!window.TMD)return;if(!U().length){Z=0;if(Y)X();return}X();if(ue()||V){Z=0;return}const e=performance.now();if(!at()){Z=0;return}if(!Z)Z=e;else if(e-Z>=ce){Z=0;const e=U()[0];q(e.k,null,{auto:1})}}setInterval(ot,500);const Q=_();if(Q?.on){Q.on(`boss`,(e,t)=>{if(u()?.demo||e?.sp||!window.TMD)return;const n=nt(t);W(n,e,de(T[n].member))});Q.on(`boot`,()=>{I()})}if(document.readyState!==`loading`)I();else document.addEventListener(`DOMContentLoaded`,I);const $={mark:M,clear:j,target:()=>k.m&&k.rem>0&&d(k.m)?k.m:null,focusOf:e,bonus:t,step:n,drawUnder:r,drawOver:ie,agendaState:()=>({active:!!(k.m&&k.rem>0&&d(k.m)),mobName:k.m?.name||``,mobBoss:!!k.m?.boss,mobX:k.m?Math.round(k.m.x):0,mobY:k.m?Math.round(k.m.y):0,rem:Number(k.rem.toFixed(3)),cd:Number(k.cd.toFixed(3)),rank:k.rank,taste:k.taste,who:[...k.who],mult:k.mult,dur:P,cooldown:F,bonusDmg:k.bonusDmg,marks:O().marks||0,done:O().done||0}),count:L,faces:z,piece:ae,paint:oe,mount:se,offerCard:q,closeScout:G,cards:()=>U().map(e=>({...e})),openNote:J,scouted:()=>({...O().scouted||{}}),industries:T,honor:ee,sound:D,state:O,resetMetrics:()=>{k.bonusDmg=0}};try{if(typeof LEAD===`function`){Object.assign(LEAD,$);window.LEAD=LEAD}else{window.LEAD=$}}catch{window.LEAD=$}})();
};
window.__D23.rest[103]=()=>{
window.TALKD={version:`m2-39`,open:{start:{serverDay:1,selfRank:1,label:`첫날 사내 톡`},dm:{serverDay:3,selfRank:1,label:`팀원 개인 톡`},grp:{serverDay:5,selfRank:3,label:`부서 단톡방`},promo:{serverDay:1,selfRank:1,label:`승진 축하 단톡방`}},daily:{minPerDay:1,maxPerDay:2,dayMs:18e4},reward:{start:{note:10,mood:2},dm:{note:12,bond:1},grp:{note:18,mood:3},promo:{note:25,mood:5}},extra:{guard:{name:`정문 지킴이`,job:`1층 안내`,rk:0,look:{head:`heads-1/1`,body:`build`,tint:`blue`,cap:1}},mentor:{name:`한서준 선배`,job:`같은 부서`,rk:2,look:{head:`heads-3/2`,body:`suit`,tint:``}},shop:{name:`1층 매점 사장`,job:`사내 매점`,rk:1,look:{head:`heads-5/1`,body:`c1`,tint:``}}},callOf:[`수습님`,`사원님`,`대리님`,`팀장님`,`본부장님`,`사장님`,`부회장님`,`회장님`],rankName:[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`],scripts:[{id:`promo-4`,kind:`promo`,rank:4,room:`전사 부서 단톡방`,roomSub:`참여 18명 · 호칭 자동 변경`,badge:`본부장 발령`,preview:`지운 톡이에요`,who:2,cast:[2,0,4,1,3,7,24,`guard`],open:[{w:`sys`,t:`인사 공고 · {prevRank}에서 본부장으로 승진했습니다. 방 호칭이 "본부장님"으로 바뀝니다.`},{w:2,tm:`10:00`,t:`아까 그 화면 간단한 건데 {prev}이 오늘 중으로 좀 봐주실 수 있나요`,recall:true,recallMs:1100,recallHint:`방금 올린 톡을 급하게 지웠다`},{w:2,tm:`10:00`,t:`어 방금 공고 떴네요`},{w:2,tm:`10:00`,t:`본부장님. 그건 제가 점심 전까지 깔끔하게 끝내 놓겠습니다.`},{w:0,tm:`10:01`,typing:[0,4,3,1],t:`축하드려요 본부장님 ㅋ`},{w:4,tm:`10:01`,t:`아 1등 뺏겼네`},{w:4,tm:`10:01`,t:`본부장님 축하드립니다 오늘 튀김 상태가 평소보다 바삭합니다`},{w:1,tm:`10:02`,photo:`plate4`,cap:`20층 본부장실 명패_최종_진짜최종`,t:`명패 미리 만들어 뒀어요 진짜 1픽셀도 안 밀림`},{w:`guard`,tm:`10:02`,t:`본부장님, 첫날 수습 사원증 달라고 해서 죄송했습니다. 오늘부터 로비 문 미리 열어 두겠습니다.`}],choices:[{label:`다들 고마워요. 오늘 오후 첫 회의 소집합니다`,tone:`mint`,my:`다들 고마워요. 오늘 오후에 첫 회의 한번 소집해 볼게요.`,after:[{w:0,tm:`10:03`,typing:[0,2,3],t:`어 벌써요 ㅋ 노트북 들고 바로 갑니다`},{w:2,tm:`10:03`,t:`간단하게 3분 안에 정리해서 들어가겠습니다 본부장님.`},{w:3,tm:`10:03`,t:`회의실에 아몬드 빼고 초코파이 채워 두었습니다. 첫 회의시니까요.`}]},{label:`방금 지운 톡 다 봤어요. 일단 커피부터 돌릴게요`,tone:`yellow`,my:`방금 지운 톡 다 봤어요 ㅋ 오늘은 제가 커피 돌릴게요.`,after:[{w:2,tm:`10:03`,typing:[2,7,24],t:`아 본부장님 눈이 너무 빠르십니다`},{w:7,tm:`10:03`,t:`본부장님 커피 쏘는 날 인증샷 각 바로 잡는 중`},{w:24,tm:`10:04`,t:`아이스. 벤티. 감사합니다 본부장님.`}]}],reward:{note:25,mood:5}},{id:`promo-1`,kind:`promo`,rank:1,room:`3층 신입 환영방`,roomSub:`참여 4명 · 사원 발령`,badge:`사원 발령`,preview:`사원증 나왔대요 이제 저기요 안 불러도 되네`,who:`mentor`,cast:[`mentor`,`guard`,`shop`],open:[{w:`sys`,t:`인사 공고 · 수습에서 사원으로 승진했습니다. 이제 매일 월급 봉투가 들어옵니다.`},{w:`mentor`,tm:`09:05`,t:`사원증 나왔대요 이제 저기요 안 불러도 되네`},{w:`guard`,tm:`09:06`,typing:[`guard`,`shop`],t:`아, 사원증 있으시네요. 출입문 태그 한 번만 찍어 보실래요.`},{w:`shop`,tm:`09:06`,t:`사원님 축하합니다 믹스커피 하나는 서비스로 올려 뒀어요`}],choices:[{label:`사원증 목에 걸고 출근했습니다`,tone:`mint`,my:`사원증 목에 딱 걸고 왔어요. 문도 한 번에 열리네요.`,after:[{w:`mentor`,tm:`09:07`,t:`첫날엔 다들 밥 먹을 때도 안 빼고 다녀요 ㅋ`},{w:`guard`,tm:`09:07`,t:`줄 꼬이지 않게 조심하세요 사원님.`}]},{label:`첫 월급 봉투가 제일 궁금해요`,tone:`yellow`,my:`사원증도 좋은데 첫 월급 봉투가 제일 두근거리네요.`,after:[{w:`mentor`,tm:`09:07`,t:`봉투 뜯는 소리 녹음해 두세요 첫 달이 제일 크거든요`},{w:`shop`,tm:`09:08`,t:`봉투 뜯고 매점 들르시면 과자 위치 알려 드릴게요`}]}],reward:{note:15,mood:3}},{id:`promo-3`,kind:`promo`,rank:3,room:`12층 우리 팀 단톡방`,roomSub:`참여 6명 · 첫 내 팀 개설`,badge:`팀장 발령`,preview:`대리님 아니 팀장님 방금 방 이름 바꿨어요`,who:0,cast:[0,3,5,11],open:[{w:`sys`,t:`인사 공고 · 대리에서 팀장으로 승진했습니다. 호칭이 "팀장님"으로 바뀝니다.`},{w:5,tm:`09:30`,t:`대리님 여기 골목 고양이 사진 올리려다`,recall:true,recallMs:950,recallHint:`호칭을 틀려서 급히 지웠다`},{w:5,tm:`09:30`,t:`팀장님으로 바뀌셨네요 축하드려요 방 이름도 바꿨어요`},{w:0,tm:`09:31`,typing:[0,3,11],t:`팀장님 이제 옆에서 같이 뛰는 건가요 ㅋ`},{w:11,tm:`09:31`,t:`팀장석 멀티탭 새 걸로 꽂아 뒀습니다. 이제 전원 안 나갑니다.`},{w:3,tm:`09:32`,t:`팀장님 취향 간식 알려 주시면 다음 주부터 반영하겠습니다.`}],choices:[{label:`혼자 일할 때보다 훨씬 든든하네요`,tone:`mint`,my:`다들 반가워요. 혼자 싸울 때보다 훨씬 든든하네요.`,after:[{w:0,tm:`09:32`,t:`막히면 부르세요 일단 껐다 켜 드림`},{w:5,tm:`09:33`,t:`오늘 점심은 제가 지름길로 안내할게요 팀장님`}]},{label:`간식은 아몬드 빼고 아무거나 부탁해요`,tone:`yellow`,my:`고마워요 총무님. 간식은 견과류만 조금 줄여 주시면 좋겠어요.`,after:[{w:3,tm:`09:33`,t:`아몬드 3봉지로 줄이고 과자 2봉지 늘리겠습니다. 팀장님.`},{w:11,tm:`09:33`,t:`팀장님 되시니까 간식표가 바로 바뀌는군요.`}]}],reward:{note:20,mood:4}},{id:`promo-2`,kind:`promo`,rank:2,room:`4층 실무자 단톡방`,roomSub:`참여 9명 · 호칭 자동 변경`,badge:`대리 발령`,preview:`지운 톡이에요`,who:`mentor`,cast:[`mentor`,`shop`,`guard`,0],open:[{w:`sys`,t:`인사 공고 · 사원에서 대리로 승진했습니다. 방 호칭이 "대리님"으로 바뀝니다.`},{w:`mentor`,tm:`09:12`,t:`야 어제 정리한 거래처 표 어느 폴더에 뒀어`,recall:true,recallMs:1050,recallHint:`어제까지 반말하던 선배가 급히 지웠다`},{w:`mentor`,tm:`09:12`,t:`어 방금 인사 공고 떴네요`},{w:`mentor`,tm:`09:12`,t:`대리님. 어제 정리해 주신 표 위치 혹시 공유 부탁드려도 될까요.`},{w:`shop`,tm:`09:13`,typing:[`shop`,`guard`,0],photo:`stamp2`,cap:`4층 대리석 새 도장_잉크보충`,t:`대리님, 주문하신 도장 잉크 들어왔어요. 오늘부터 찍으실 일 많으시겠네요`},{w:`guard`,tm:`09:13`,t:`대리님, 좋은 아침입니다. 이제 출입문 지나실 때 호칭이 달라졌습니다.`},{w:0,tm:`09:14`,t:`와 선배님 말투 0.3초 만에 바뀐 거 다 봤음 ㅋ`}],choices:[{label:`선배님, 그냥 편하게 말씀하셔도 돼요`,tone:`mint`,my:`선배님 갑자기 존댓말 하시니까 어색해요. 편하게 부르셔도 돼요.`,after:[{w:`mentor`,tm:`09:14`,t:`그래도 공고가 떴는데 지켜야죠. 그럼 단둘이 있을 때만 편하게 부를게요 대리님`},{w:0,tm:`09:15`,t:`방금 문장 끝에 대리님 붙인 거 너무 어색함 ㅋ`}]},{label:`도장 잉크부터 받아 올게요. 이제 대리니까요`,tone:`yellow`,my:`매점부터 들러서 도장 잉크 챙겨 올게요. 이제 대리니까요.`,after:[{w:`shop`,tm:`09:14`,t:WORD2(`대리님 몫으로 빨간 인주 새 걸로 빼 뒀어요`)},{w:`mentor`,tm:`09:15`,t:`오늘 점심은 제가 쏘겠습니다 대리님. 아 아직 입에 안 붙네`}]}],reward:{note:18,mood:3}},{id:`promo-5`,kind:`promo`,rank:5,room:`임원 회의 단톡방`,roomSub:`참여 24명 · 전사 발령`,badge:`사장 취임`,preview:`지운 톡이에요`,who:4,cast:[4,28,`shop`,`guard`,38],open:[{w:`sys`,t:`인사 공고 · 본부장에서 사장으로 취임했습니다. 전사 호칭이 "사장님"으로 바뀝니다.`},{w:4,tm:`10:20`,t:`야 오늘 저녁에 닭다리 180도로 튀겨 둘게 편하게 와`,recall:true,recallMs:1050,recallHint:`사장 취임 공고를 늦게 보고 급히 지웠다`},{w:4,tm:`10:20`,t:`사장님, 금일 저녁 만찬용 튀김 온도 175도로 정중히 맞춰 두었습니다.`},{w:28,tm:`10:21`,typing:[28,`shop`,`guard`,38],t:`사장님 축하드립니다. 오늘부터 거래처 대표들이 먼저 악수 청하러 줄 설 겁니다.`},{w:`shop`,tm:`10:21`,t:`사장님, 외상 장부는 오늘부로 접겠습니다. 카드 단말기 광내 두었습니다.`},{w:`guard`,tm:`10:22`,t:`사장님, 1층 승강기 문 잡고 대기 중입니다. 이제 로비에서 뛰지 않으셔도 됩니다.`},{w:38,tm:`10:22`,photo:`card5`,cap:`대표 법인카드_한도개방`,t:`법인카드 개통해 두었습니다. 그래도 비상금은 비상시에만 쓰시죠 사장님.`}],choices:[{label:`첫 일정은 전 직원 튀김 회식으로 하죠`,tone:`mint`,my:`다들 고마워요. 첫 공식 일정은 전 직원 튀김 회식으로 잡죠.`,after:[{w:4,tm:`10:23`,typing:[4,38],t:`지금 바로 기름 새 걸로 갈겠습니다 사장님. 0.1초 오차 없이 튀기겠습니다.`},{w:38,tm:`10:23`,t:`비상금은 안 건드리고 회식 예산으로 깔끔하게 잡아 두겠습니다 사장님.`}]},{label:`매점 외상 장부는 오늘 제가 다 정리할게요`,tone:`yellow`,my:`매점 사장님, 제 카드 첫 사용은 1층 매점 외상 정리로 하겠습니다.`,after:[{w:`shop`,tm:`10:23`,t:`아이고 사장님 카드 첫 손님이 매점이라니 영광입니다`},{w:28,tm:`10:24`,t:`역시 사장님 첫 걸음부터 민심을 딱 잡으시네요.`}]}],reward:{note:30,mood:6}},{id:`promo-6`,kind:`promo`,rank:6,room:`그룹 경영진 단톡방`,roomSub:`참여 31명 · 그룹 발령`,badge:`부회장 취임`,preview:`지운 톡이에요`,who:16,cast:[16,30,36,24,`shop`,`guard`],open:[{w:`sys`,t:`인사 공고 · 사장에서 부회장으로 취임했습니다. 그룹 호칭이 "부회장님"으로 바뀝니다.`},{w:16,tm:`11:00`,t:`사장님 취임식 마이크 테스트 셋 둘 하나 갑니다`,recall:true,recallMs:1e3,recallHint:`호칭이 바뀐 걸 깨닫고 큐사인을 다시 잡았다`},{w:16,tm:`11:00`,t:`부회장님 마이크 테스트 셋, 둘 (손가락) 준비됐습니다.`},{w:30,tm:`11:01`,typing:[30,36,24,`shop`],t:`부회장님 취임 축하드립니다. (*본 축하는 별도 조건 없이 영구 유효합니다)`},{w:36,tm:`11:01`,t:`전 층 장부 10원 단위까지 딱 맞춰 놓았습니다. 마음 편히 앉으시죠 부회장님.`},{w:24,tm:`11:02`,t:`축하. 두 글자. 근데 진심입니다 부회장님.`},{w:`shop`,tm:`11:02`,photo:`chair6`,cap:`88층 부회장실_구름의자`,t:`부회장님, 새로 들어온 의자가 구름처럼 푹신하다던데 정말인가요`},{w:`guard`,tm:`11:03`,t:`부회장님, 오후에 비 예보 10퍼센트라 현관에 큰 우산 두 개 세워 두었습니다.`}],choices:[{label:`의자 한 번씩 돌아가며 앉아 보셔도 돼요`,tone:`mint`,my:`진짜 구름 같긴 하네요. 점심시간에 한 번씩 앉아 보러 오세요.`,after:[{w:`shop`,tm:`11:03`,t:`그럼 점심시간에 88층 구경 한 번 가겠습니다 부회장님`},{w:36,tm:`11:04`,t:`의자 수명도 10원 단위까지 제가 계산해 두겠습니다 부회장님.`}]},{label:`별표 주석 없는 축하가 제일 반갑네요`,tone:`yellow`,my:`법무담당님, 오늘만큼은 별표 주석 빼고 축하해 주셔도 돼요.`,after:[{w:30,tm:`11:03`,t:`아, 별표는 직업병입니다. 이번엔 정말 조건 없이 축하드립니다 부회장님.`},{w:24,tm:`11:04`,t:`짧고 좋네요. 부회장님.`}]}],reward:{note:35,mood:8}},{id:`promo-7`,kind:`promo`,rank:7,room:`전사 임직원 축하방`,roomSub:`참여 40명 · 전사 호칭 변경`,badge:`회장 취임`,preview:`지운 톡이에요`,who:`guard`,cast:[`guard`,`shop`,`mentor`,0,39],open:[{w:`sys`,t:`인사 공고 · 부회장에서 회장으로 취임했습니다. 전사 호칭이 "회장님"으로 바뀝니다.`},{w:`guard`,tm:`09:00`,t:`저기요, 1층 자판기 앞 처음 보는 분. 수습 사원증 먼저 보여 주셔야`,recall:true,recallMs:1150,recallHint:`편하게 입고 내려온 회장님을 첫날로 착각했다`},{w:`guard`,tm:`09:00`,t:`앗, 회장님. 편하게 입고 내려오셔서 수습 첫날인 줄 알고 그만 죄송합니다.`},{w:`shop`,tm:`09:01`,typing:[`shop`,`mentor`,0,39],t:`방금 저도 매점 줄 서 계신 분께 줄 서 달라고 했는데 회장님이셨네요. 오늘부터 믹스커피 평생 무료입니다`},{w:`mentor`,tm:`09:01`,t:`회장님. 첫날 복사기 앞에서 종이 걸려 땀 흘리시던 게 엊그제 같은데. 이제 제가 90도로 인사드리네요.`},{w:0,tm:`09:02`,t:`회장님 되셔도 4층 서버 껐다 켤 땐 꼭 말씀드리고 끄겠습니다 ㅋ`},{w:39,tm:`09:02`,photo:`vending7`,cap:`1층 자판기_회장님_전용컵`,t:`첫 월급 봉투 받으시던 날 기억나시죠. 이제 25일마다 전 직원 봉투에 회장님 이름이 찍혀 나갑니다.`}],choices:[{label:`수습 첫날 기억 다 나요. 다들 고마워요`,tone:`mint`,my:`첫날 복사기 앞에서 헤매던 거 아직도 생생해요. 여기까지 같이 와 줘서 고마워요.`,after:[{w:`mentor`,tm:`09:03`,typing:[`mentor`,`guard`],t:`저도 그날 같이 마신 자판기 커피 맛을 아직 기억합니다 회장님.`},{w:`guard`,tm:`09:03`,t:`앞으로는 편하게 입으셔도 걸음걸이만 보고 멀리서 바로 알아보겠습니다 회장님.`}]},{label:`1층 자판기 커피는 저도 줄 서서 뽑을게요`,tone:`yellow`,my:`지킴이님, 매점 사장님 괜찮아요. 자판기 커피는 저도 줄 서서 뽑아야 제맛이죠.`,after:[{w:`shop`,tm:`09:03`,t:`역시 회장님답네요. 대신 회장님 차례엔 얼음 세 알 딱 맞춰 드릴게요`},{w:39,tm:`09:04`,t:`전 직원에게 오늘 오후 커피 한 잔씩 돌리겠다고 공지 올리겠습니다 회장님.`}]}],reward:{note:50,mood:10}},{id:`d1-01`,kind:`start`,who:`mentor`,room:`한서준 선배`,roomSub:`같은 부서 · 첫날 안내`,badge:`첫날`,preview:`점심은 11시 50분에 일어나야 승강기 한 번에 탑니다`,open:[{w:`mentor`,tm:`09:15`,t:`자리 정리 좀 됐어요? 첫날엔 모니터 각도 맞추다 오전이 다 가더라고요`},{w:`mentor`,tm:`09:15`,t:`복사기 용지 걸리면 왼쪽 문 열고 천천히 빼면 돼요. 세게 당기면 종이 눈보라 날림`},{w:`mentor`,tm:`09:16`,t:`아 그리고 점심은 11시 50분에 일어나야 승강기 한 번에 탑니다`}],choices:[{label:`11시 50분, 바로 메모해 뒀어요`,tone:`mint`,my:`꿀팁 감사해요. 11시 50분 바로 메모해 뒀어요.`,after:[{w:`mentor`,tm:`09:16`,t:`역시 눈치가 빠르시네. 이따 49분에 제가 슬쩍 눈짓할게요`},{w:`mentor`,tm:`09:17`,t:`첫날 점심은 국밥이 국룰입니다`}]},{label:`복사기 종이 눈보라가 제일 무섭네요`,tone:`yellow`,my:`복사기 종이 눈보라는 꼭 피하고 싶네요.`,after:[{w:`mentor`,tm:`09:16`,t:`저도 첫 주에 두 번 겪고 나서 도사 됐어요`},{w:`mentor`,tm:`09:17`,t:`막히면 언제든 옆자리 톡 주세요 바로 출동함`}]}],reward:{note:10,mood:2}},{id:`d1-02`,kind:`start`,who:`guard`,room:`정문 지킴이`,roomSub:`1층 안내 · 출입 안내`,badge:`첫날`,preview:`3분만 일찍 오시면 빈 승강기를 혼자 타실 수 있습니다.`,open:[{w:`guard`,tm:`08:54`,t:`좋은 아침입니다 {call}. 출입문 태그는 지갑째 대셔도 잘 찍힙니다.`},{w:`guard`,tm:`08:54`,t:`8시 55분부터 59분 사이엔 로비 승강기 줄이 회전초밥처럼 돕니다.`},{w:`guard`,tm:`08:55`,t:`3분만 일찍 오시면 빈 승강기를 혼자 타실 수 있습니다.`}],choices:[{label:`내일은 8시 52분 도착으로 도전해 볼게요`,tone:`mint`,my:`내일은 꼭 8시 52분에 로비 통과해 볼게요.`,after:[{w:`guard`,tm:`08:55`,t:`그 시간이면 2호기가 항상 1층에 서 있습니다.`},{w:`guard`,tm:`08:56`,t:`오실 때 문 미리 잡아 두겠습니다 {call}.`}]},{label:`지갑째 찍어도 되는 줄 몰랐네요`,tone:`yellow`,my:`매번 꺼내서 찍어야 하는 줄 알았어요. 감사합니다.`,after:[{w:`guard`,tm:`08:55`,t:`대신 교통카드랑 겹치면 삐 소리가 두 번 납니다.`},{w:`guard`,tm:`08:56`,t:`한 번만 살짝 대 보시면 금방 익히십니다.`}]}],reward:{note:10,mood:2}},{id:`d1-03`,kind:`start`,who:`shop`,room:`1층 매점 사장`,roomSub:`사내 매점 · 단골 안내`,badge:`첫날`,preview:`오후 3시에 소금빵이 나오는데 3시 4분이면 다 나갑니다`,open:[{w:`shop`,tm:`10:10`,t:`어서 오세요 {call}, 1층 매점입니다. 출근 축하해요`},{w:`shop`,tm:`10:10`,t:`오후 3시에 소금빵이 갓 구워져 나오는데 3시 4분이면 다 나갑니다`},{w:`shop`,tm:`10:11`,t:`첫날 기념으로 오늘 3시에 하나 따로 빼 둘까요`}],choices:[{label:`3시 정각에 내려가겠습니다. 감사해요`,tone:`mint`,my:`와 감사해요. 3시 정각에 1층으로 바로 내려갈게요.`,after:[{w:`shop`,tm:`10:11`,t:`좋아요, 종이봉투에 따뜻하게 담아 둘게요`},{w:`shop`,tm:`10:12`,t:`믹스커피 물은 종이컵 눈금 딱 반이 제일 맛있어요`}]},{label:`저는 빵보다 믹스커피 황금비율이 궁금해요`,tone:`yellow`,my:`소금빵도 좋지만 1층 매점 믹스커피 황금비율이 궁금해요.`,after:[{w:`shop`,tm:`10:11`,t:`물 반 컵에 얼음 세 알 넣으면 1층 최고급 라떼 됩니다`},{w:`shop`,tm:`10:12`,t:`오후에 잠 올 때 내려오시면 바로 타 드릴게요`}]}],reward:{note:10,mood:2}},{id:`dm-00-a`,kind:`dm`,who:0,room:`껐다켜는 윤선임`,roomSub:`사내 스타트업 · 서버 담당`,preview:`혹시 방금 4층 불 꺼졌나요`,open:[{w:0,tm:`14:12`,t:`혹시 방금 4층 불 꺼졌나요`},{w:0,tm:`14:12`,t:`서버만 껐다 켠다는 게 멀티탭을 잘못 누름 ㅋ`},{w:0,tm:`14:13`,t:`지금 다시 올렸는데 {call} 모니터 살아 계신가요`}],choices:[{label:`다행히 방금 저장 눌렀어요`,tone:`mint`,my:`딱 3초 전에 저장해 둬서 살았어요.`,after:[{w:0,tm:`14:13`,t:`휴 다행이네 한끗차이 디자이너님 자리에서는 비명 들렸거든요`},{w:0,tm:`14:14`,t:`근데 서버는 진짜 빨라짐 ㅋ`}]},{label:`다음엔 라벨부터 보고 꺼 주세요`,tone:`yellow`,my:`윤선임님 멀티탭에 색 테이프 좀 붙여 두시죠.`,after:[{w:0,tm:`14:14`,t:`안 그래도 콘센트 정비사님이 빨간 테이프 감고 가셨어요`},{w:0,tm:`14:14`,t:`이제 커피 머신은 안 끌게요`}]}],reward:{note:12,bond:1}},{id:`dm-01-a`,kind:`dm`,who:1,room:`한끗차이 디자이너`,roomSub:`사내 스타트업 · 화면 디자인`,preview:`사진을 보냈습니다`,open:[{w:1,tm:`11:04`,photo:`px1`,cap:`캡처_확대_800퍼센트.png`},{w:1,tm:`11:04`,t:`{call} 여기 단추 왼쪽으로 1픽셀만 옮겨도 되죠`},{w:1,tm:`11:05`,t:`(아까부터 저것만 보여서 밥이 안 넘어감)`}],choices:[{label:`확대하니까 진짜 삐뚤어 보이네요. 옮겨요`,tone:`mint`,my:`800퍼센트로 보니까 저도 신경 쓰이네요. 옮기시죠.`,after:[{w:1,tm:`11:05`,t:`역시 {call} 눈썰미가 다르시네`},{w:1,tm:`11:06`,t:`지금 바로 저장부터 누르고 옮길게요 (오늘은 진짜 저장함)`}]},{label:`저장은 먼저 누르고 옮기세요`,tone:`yellow`,my:`옮기셔도 되는데 일단 저장 키부터 두 번 눌러 주세요.`,after:[{w:1,tm:`11:06`,t:`앗 들켰네 방금 파일명 최종_진짜최종_4로 저장했어요`},{w:1,tm:`11:06`,t:`이제 1픽셀만 옮기고 칼퇴하겠습니다`}]}],reward:{note:12,bond:1}},{id:`dm-02-a`,kind:`dm`,who:2,room:`슬쩍기획 하책임`,roomSub:`사내 스타트업 · 서비스 기획`,preview:`잠깐 시간 되시나요`,open:[{w:2,tm:`16:40`,t:`{call} 잠깐 시간 되시나요`},{w:2,tm:`16:40`,t:`진짜 간단한 건데요`},{w:2,tm:`16:40`,t:`화면 하나만 추가하면 되거든요 오늘 말고 내일 아침까지요`}],choices:[{label:`하책임님 "간단"은 보통 사흘 걸리던데요`,tone:`yellow`,my:`하책임님 입에서 간단하다 나오면 보통 야근이던데요.`,after:[{w:2,tm:`16:41`,t:`어 어떻게 아셨죠`},{w:2,tm:`16:41`,t:`이번엔 진짜 반나절짜리예요 절반은 제가 그려 왔습니다`}]},{label:`딱 세 줄로만 정리해서 보내 주세요`,tone:`mint`,my:`세 줄 안으로 정리해 주시면 바로 볼게요.`,after:[{w:2,tm:`16:41`,t:`한줄카피 고문님한테 검수받아서 세 줄로 줄여 올게요`},{w:2,tm:`16:42`,t:`역시 {call}이랑 일하면 속도가 달라요`}]}],reward:{note:12,bond:1}},{id:`dm-03-a`,kind:`dm`,who:3,room:`간식창고 총무님`,roomSub:`사내 스타트업 · 간식과 비품`,preview:`오후 2시 간식 입고 안내드립니다.`,open:[{w:3,tm:`13:58`,t:`오후 2시 간식 입고 안내드립니다.`},{w:3,tm:`13:58`,t:`아몬드 6봉지, 호두 4봉지, 초코파이 1상자입니다.`},{w:3,tm:`13:59`,t:`{call} 몫으로 초코파이 두 개는 맨 뒤칸에 숨겨 두었습니다.`}],choices:[{label:`맨 뒤칸 비밀번호가 따로 있나요`,tone:`mint`,my:`역시 총무님뿐이네요. 맨 뒤칸 잘 찾아가겠습니다.`,after:[{w:3,tm:`13:59`,t:`견과류 통 뒤에 있습니다. 다른 분들껜 비밀입니다.`},{w:3,tm:`14:00`,t:`그래도 아몬드도 두 알은 드십시오. 건강에 좋습니다.`}]},{label:`이번 달 견과류 비중이 너무 높은 거 아닌가요`,tone:`yellow`,my:`총무님 솔직히 아몬드는 조금 남고 있지 않나요.`,after:[{w:3,tm:`14:00`,t:`지난주보다 세 봉지 덜 샀습니다. 양보한 겁니다.`},{w:3,tm:`14:00`,t:`다음 주엔 바삭한 과자 한 상자 더 넣겠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-04-a`,kind:`dm`,who:4,room:`겉바속촉 점장님`,roomSub:`프랜차이즈 · 튀김 주방`,preview:`사진을 보냈습니다`,open:[{w:4,tm:`15:20`,photo:`rain`,cap:`주방 옆 창문`},{w:4,tm:`15:20`,t:`{call} 밖에 비 오죠`},{w:4,tm:`15:21`,t:`3분 동안 기름 소리인 줄 알고 튀김기 켰다 껐어요 3초만 늦어도 눅눅해지는데`}],choices:[{label:`빗소리 들으니까 바삭한 게 당기네요`,tone:`mint`,my:`빗소리랑 튀김 소리가 똑같긴 하죠. 마침 배고팠는데.`,after:[{w:4,tm:`15:21`,t:`지금 막 175도 맞췄습니다`},{w:4,tm:`15:22`,t:`4분 뒤에 사무실로 올릴게요 3초 안에 드셔야 합니다`}]},{label:`귀 대신 타이머를 믿어 보세요`,tone:`yellow`,my:`비 오는 날엔 타이머 소리만 믿으시는 게 안전해요.`,after:[{w:4,tm:`15:22`,t:`맞아요 그래서 방수 타이머 하나 새로 달았어요`},{w:4,tm:`15:22`,t:`0.1초 오차도 안 납니다 {call} 몫은 따로 빼 둘게요`}]}],reward:{note:12,bond:1}},{id:`dm-05-a`,kind:`dm`,who:5,room:`골목박사 배달팀장`,roomSub:`프랜차이즈 · 배달 담당`,preview:`사진을 보냈습니다`,open:[{w:5,tm:`12:18`,photo:`cat`,cap:`3번 골목 입구`},{w:5,tm:`12:18`,t:`{call} 3번 골목 대장님이 길을 막고 계셔서 4분 늦어요`},{w:5,tm:`12:19`,t:`턱 밑을 세 번 긁어 드려야 비켜 주시더라고요`}],choices:[{label:`대장님 사진 한 장만 더 찍어 주세요`,tone:`mint`,my:`천천히 오세요. 기왕 멈춘 김에 한 장만 더요.`,after:[{w:5,tm:`12:19`,t:`지금 하품하는 거 찍었어요 들어가서 보여 드릴게요`},{w:5,tm:`12:20`,t:`아 이제 비켜 주셨네요 바로 출발합니다`}]},{label:`국물 식기 전에 옆 골목으로 돌아오세요`,tone:`yellow`,my:`대장님껜 인사만 하고 옆 골목으로 슬쩍 지나오시죠.`,after:[{w:5,tm:`12:20`,t:`옆 골목엔 얼룩무늬 부대장님이 계셔서 더 오래 걸려요`},{w:5,tm:`12:20`,t:`다행히 지금 비켜 주셨어요 2분 안에 도착합니다`}]}],reward:{note:12,bond:1}},{id:`dm-07-a`,kind:`dm`,who:7,room:`찰칵먼저 홍보담당`,roomSub:`프랜차이즈 · 가게 홍보`,preview:`사진을 보냈습니다`,open:[{w:7,tm:`12:34`,photo:`soup`,cap:`점심 국밥_45도_항공샷`},{w:7,tm:`12:34`,t:`{call} 지금 점심 사진 각도 잡는 중`},{w:7,tm:`12:35`,t:`김이 다 빠졌는데 숟가락 위치가 완벽해서 못 먹겠음`}],choices:[{label:`지금 안 드시면 냉국밥 됩니다`,tone:`yellow`,my:`사진 충분히 잘 나왔어요. 제발 숟가락 좀 드세요.`,after:[{w:7,tm:`12:35`,t:`딱 한 컷만 세로로 찍고 바로 먹겠음`},{w:7,tm:`12:36`,t:`근데 진짜 미지근할 때가 맛 제일 잘 느껴지지 않나요`}]},{label:`파 고명 왼쪽으로 조금만 밀면 완벽각이네요`,tone:`mint`,my:`파만 왼쪽으로 살짝 옮기면 전단지 표지각이네요.`,after:[{w:7,tm:`12:36`,t:`오 {call} 진짜 감각 있으시다 바로 옮김`},{w:7,tm:`12:36`,t:`이번 주 홍보 사진 이걸로 확정각`}]}],reward:{note:12,bond:1}},{id:`dm-10-a`,kind:`dm`,who:10,room:`암호해독 약사님`,roomSub:`병원 · 조제실 담당`,preview:`아까 적어 드린 메모 말인데요`,open:[{w:10,tm:`10:42`,t:`{call}, 아까 적어 드린 메모 말인데요`},{w:10,tm:`10:42`,t:`두 번째 줄이 뭐라고 적은 건지 혹시 읽히시나요`},{w:10,tm:`10:43`,t:`제가 쓰고도 해독이 안 돼서 여쭤봅니다`}],choices:[{label:`"점심 전에 물 많이 마시기" 아닌가요`,tone:`mint`,my:`한참 들여다보니까 물 많이 마시라고 적으신 것 같아요.`,after:[{w:10,tm:`10:43`,t:`아 맞습니다. 물이었습니다. 낚시라고 읽힐 뻔했네요.`},{w:10,tm:`10:44`,t:`{call}은 약국에서도 바로 일하실 수 있겠습니다.`}]},{label:`그냥 타자로 쳐서 보내 주시면 안 될까요`,tone:`yellow`,my:`다음엔 메모지 말고 이렇게 톡으로 보내 주시죠.`,after:[{w:10,tm:`10:44`,t:`톡이 훨씬 잘 읽히긴 하네요. 오타만 안 내면요.`},{w:10,tm:`10:44`,t:`방금도 오타 날 뻔한 걸 세 번 지웠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-11-a`,kind:`dm`,who:11,room:`콘센트먼저 정비사`,roomSub:`병원 · 기기 정비`,preview:`자리 밑 멀티탭 3번 구멍 확인했습니다.`,open:[{w:11,tm:`11:30`,t:`{call} 자리 밑 멀티탭 3번 구멍이 헐거웠습니다.`},{w:11,tm:`11:30`,t:`발 뻗으시면 모니터가 바로 꺼지는 각도였습니다.`},{w:11,tm:`11:31`,t:`개별 스위치 새 걸로 갈아 두었습니다.`}],choices:[{label:`어쩐지 다리만 꼬면 화면이 깜빡이더라고요`,tone:`mint`,my:`그게 제 발 때문이었군요. 감사합니다 정비사님.`,after:[{w:11,tm:`11:31`,t:`열에 아홉은 콘센트 문제입니다. 때리지 마시고 저를 부르십시오.`},{w:11,tm:`11:32`,t:`이제 마음 편히 다리 뻗으셔도 됩니다.`}]},{label:`혹시 윤선임님 자리도 좀 봐 주실래요`,tone:`yellow`,my:`윤선임님 자리 멀티탭이 제일 위험해 보이던데요.`,after:[{w:11,tm:`11:32`,t:`거기는 스위치 위에 플라스틱 덮개까지 씌워 두었습니다.`},{w:11,tm:`11:32`,t:`그래도 어제 한 번 끄시더군요. 대단한 분입니다.`}]}],reward:{note:12,bond:1}},{id:`dm-13-a`,kind:`dm`,who:13,room:`달걀집는 굴착기사`,roomSub:`건설 현장 · 굴착기 운전`,preview:`회의실 의자 하나가 내려앉았습니다.`,open:[{w:13,tm:`15:02`,t:`{call}, 회의실 의자 하나가 또 내려앉았습니다.`},{w:13,tm:`15:02`,t:`진짜 달걀 잡듯이 살살 앉았습니다.`},{w:13,tm:`15:03`,t:`바퀴 다섯 개 중 세 개가 먼저 항복했습니다.`}],choices:[{label:`다치신 데는 없으시죠. 튼튼한 걸로 바꿔 둘게요`,tone:`mint`,my:`의자는 또 사면 되죠. 허리 안 다치셨어요?`,after:[{w:13,tm:`15:03`,t:`저는 멀쩡합니다. 의자가 약했을 뿐입니다.`},{w:13,tm:`15:04`,t:`다음 회의 땐 그냥 튼튼한 나무 스툴 가져가겠습니다.`}]},{label:`살살 앉으신 게 3톤 느낌은 아니시죠`,tone:`yellow`,my:`굴착기 감각으로 살살 앉으신 건 아니죠 ㅋ`,after:[{w:13,tm:`15:04`,t:`정확히 0.3톤 정도로 줄여서 앉았습니다.`},{w:13,tm:`15:04`,t:`간식창고 총무님께 강철 의자 하나 부탁드려야겠습니다.`}]}],reward:{note:12,bond:1}},{id:`dm-24-a`,kind:`dm`,who:24,room:`한줄카피 고문님`,roomSub:`본사 마케팅 · 광고 문구`,preview:`길어요.`,open:[{w:24,tm:`11:48`,t:`보고서 봤어요.`},{w:24,tm:`11:48`,t:`길어요.`},{w:24,tm:`11:48`,t:`세 글자로 줄이세요.`}],choices:[{label:`다 됨.`,tone:`mint`,my:`다 됨.`,after:[{w:24,tm:`11:49`,t:`두 글자네요.`},{w:24,tm:`11:49`,t:`합격. 밥 먹죠.`}]},{label:`고문님도 지금 다섯 글자 쓰셨어요.`,tone:`yellow`,my:`방금 고문님도 "세 글자로 줄이세요" 여덟 글자 쓰셨는데요.`,after:[{w:24,tm:`11:49`,t:`반박 불가.`},{w:24,tm:`11:50`,t:`커피 살게요. {call}.`}]}],reward:{note:12,bond:1}},{id:`dm-33-a`,kind:`dm`,who:33,room:`새벽배포 운영담당`,roomSub:`본사 개발 · 서버 운영`,preview:`좋은 저녁입니다 방금 일어났어요`,open:[{w:33,tm:`02:14`,t:`혹시 깨어 계신가요 지금 조용히 패치 올려도 아무도 모르는데`,recall:true,recallMs:1150,recallHint:`새벽 2시에 보냈다 지운 흔적`},{w:33,tm:`09:02`,t:`좋은 저녁입니다 {call} 방금 일어났어요`},{w:33,tm:`09:02`,t:`새벽에 보낸 건 못 보신 걸로 해 주세요`}],choices:[{label:`지금 아침 9시예요. 새벽에 또 일하셨죠`,tone:`yellow`,my:`지금 오전 9시인데요. 어젯밤엔 주무셨어요?`,after:[{w:33,tm:`09:03`,t:`어 해가 떴네요 3시간 잤으니 충분합니다`},{w:33,tm:`09:03`,t:`서버 상태 아주 고요합니다 안심하고 출근하세요`}]},{label:`알림 미리보기에서 다 봤어요 ㅋ`,tone:`mint`,my:`지우시기 전에 잠금 화면에서 다 읽었습니다.`,after:[{w:33,tm:`09:03`,t:`아 잠금 화면 미리보기를 깜빡했네`},{w:33,tm:`09:04`,t:`다음엔 새벽 4시에 조용히 생각만 하겠습니다 {call}`}]}],reward:{note:12,bond:1}},{id:`dm-37-a`,kind:`dm`,who:37,room:`영수증탐정 감사담당`,roomSub:`본사 재무 · 영수증 확인`,preview:`사진을 보냈습니다`,open:[{w:37,tm:`16:05`,photo:`receipt`,cap:`편의점 영수증 15:12`},{w:37,tm:`16:05`,t:`{call}, 어제 15시 12분 아이스 아메리카노 두 잔.`},{w:37,tm:`16:06`,t:`하나는 제 자리 책상에 있던 그 컵 맞죠.`}],choices:[{label:`맞아요. 감사담당님 몫까지 같이 사 왔어요`,tone:`mint`,my:`네, 졸리실 것 같아서 한 잔 슬쩍 올려 두고 왔어요.`,after:[{w:37,tm:`16:06`,t:`역시 맞았군요. 영수증은 거짓말을 안 합니다.`},{w:37,tm:`16:07`,t:`잘 마셨습니다. 내일 오후 3시는 제가 사겠습니다.`}]},{label:`제 개인 영수증은 어디서 보신 건가요`,tone:`yellow`,my:`잠깐, 그 영수증은 제 책상에 있던 건데요.`,after:[{w:37,tm:`16:07`,t:`지나가다 바람에 날려 제 발밑에 떨어진 겁니다.`},{w:37,tm:`16:07`,t:`버리기 전에 버릇처럼 품목부터 확인해 버렸습니다. 죄송합니다.`}]}],reward:{note:12,bond:1}},{id:`grp-01`,kind:`grp`,room:`탕비실 소식방`,roomSub:`참여 9명`,preview:`초코파이 행방 아시는 분 조용히 손 드세요`,who:3,cast:[3,0,4],open:[{w:3,tm:`15:10`,t:`오후 2시에 채운 초코파이 12개가 40분 만에 사라졌습니다.`},{w:3,tm:`15:10`,t:`아몬드는 그대로 6봉지입니다.`},{w:0,tm:`15:11`,typing:[0,4],t:`저는 두 개만 먹음 ㅋ`},{w:4,tm:`15:11`,t:`아몬드 튀겨 드리면 좀 나가려나요 180도에 20초면 고소한데`}],choices:[{label:`튀긴 아몬드는 솔직히 한 번 먹어 보고 싶네요`,tone:`mint`,my:`점장님이 튀겨 주시면 아몬드 6봉지 오늘 다 없어질 것 같은데요.`,after:[{w:4,tm:`15:12`,t:`바로 시범 삼아 반 봉지만 튀겨 보겠습니다`},{w:3,tm:`15:12`,t:`그렇게 다 드셔 주신다면 다음 주에 2봉지 더 사겠습니다.`}]},{label:`남은 10개는 제가 못 본 걸로 하겠습니다`,tone:`yellow`,my:`누가 먹었는지 안 묻겠습니다. 내일 두 상자 시키시죠.`,after:[{w:0,tm:`15:12`,t:`역시 {call} 넓으시다`},{w:3,tm:`15:13`,t:`알겠습니다. 대신 껍질만 휴지통에 넣어 주십시오.`}]}],reward:{note:18,mood:3}},{id:`grp-02`,kind:`grp`,room:`점심 메뉴 눈치방`,roomSub:`참여 11명`,preview:`국밥. 끝.`,who:2,cast:[2,5,24],open:[{w:2,tm:`11:52`,t:`오늘 점심 뭐 드실래요`},{w:2,tm:`11:52`,t:`간단하게 먹을까요`},{w:5,tm:`11:53`,typing:[5,24],t:`앞집 돈가스 줄이 벌써 골목 끝까지 섰더라고요`},{w:24,tm:`11:53`,t:`국밥. 끝.`}],choices:[{label:`고문님 의견에 한 표 던집니다`,tone:`mint`,my:`세 글자 설득력이 세네요. 국밥으로 가죠.`,after:[{w:24,tm:`11:54`,t:`현명해요. {call}.`},{w:2,tm:`11:54`,t:`그럼 55분에 승강기 앞에서 뵙겠습니다`}]},{label:`배달팀장님 아는 숨은 맛집 없나요`,tone:`yellow`,my:`배달팀장님이 아는 줄 안 서는 집으로 가 보시죠.`,after:[{w:5,tm:`11:54`,t:`2번 골목 안쪽에 제육 잘하는 집 있어요 고양이도 있고요`},{w:24,tm:`11:55`,t:`제육. 인정.`}]}],reward:{note:18,mood:3}},{id:`grp-03`,kind:`grp`,room:`사무실 온도 위원회`,roomSub:`참여 8명`,preview:`방금 에어컨 끄신 분 누구신가요`,who:13,cast:[13,0,11],open:[{w:13,tm:`14:35`,t:`방금 에어컨이 멈췄습니다. 저는 22도도 조금 덥습니다.`},{w:0,tm:`14:35`,t:`아 죄송요 리모컨이랑 마우스 헷갈림 ㅋ`},{w:11,tm:`14:36`,typing:[11,13],t:`리모컨 말고 차단기를 보셔야 합니다. 방금 제가 다시 올렸습니다.`}],choices:[{label:`24도로 맞추고 담요 필요한 분께 나눠 드리죠`,tone:`mint`,my:`중간 잡아서 24도로 고정하고, 추운 분께 담요 챙겨 드릴게요.`,after:[{w:13,tm:`14:37`,t:`24도면 충분합니다. 감사합니다 {call}.`},{w:11,tm:`14:37`,t:`리모컨 온도에 투명 테이프 붙여 두겠습니다.`}]},{label:`윤선임님 손에서 리모컨부터 압수합시다`,tone:`yellow`,my:`일단 윤선임님 책상에서 리모컨을 멀리 치워 두죠 ㅋ`,after:[{w:0,tm:`14:37`,t:`인정합니다 제 손에 버튼이 있으면 자꾸 누르게 됨`},{w:13,tm:`14:38`,t:`리모컨은 제가 안전하게 보관하겠습니다. 안 부수겠습니다.`}]}],reward:{note:18,mood:3}},{id:`grp-04`,kind:`grp`,room:`금요일 퇴근 대기방`,roomSub:`참여 14명`,preview:`3분 남았습니다 다들 숨 참으세요`,who:1,cast:[1,33,10],open:[{w:1,tm:`17:57`,t:`3분 남았습니다 지금 아무도 전화 받지 마세요`},{w:1,tm:`17:57`,t:`(방금 가방 다 쌌는데 저장 버튼 한 번 더 누르고 옴)`},{w:33,tm:`17:58`,typing:[33,10],t:`어 다들 퇴근하시나요 저는 이제 출근 느낌인데`},{w:10,tm:`17:58`,t:`다들 한 주 고생 만으셨습니다 -> 많으셨습니다`}],choices:[{label:`6시 땡 치면 다 같이 일어나시죠`,tone:`mint`,my:`2분 남았네요. 6시 정각에 바로 일어나시죠 다들.`,after:[{w:1,tm:`17:59`,t:`마우스 손 뗐습니다 59초에 바로 나감`},{w:10,tm:`17:59`,t:`주말 푹 쉬십시오 {call}. 물 많이 드시고요.`}]},{label:`새벽배포님은 오늘 밤엔 꼭 주무세요`,tone:`yellow`,my:`다들 고생하셨어요. 운영담당님은 오늘 새벽엔 배포 금지입니다.`,after:[{w:33,tm:`17:59`,t:`약속은 못 드리지만 노력해 보겠습니다 {call}`},{w:1,tm:`18:00`,t:`6시 00분입니다 퇴근합니다`}]}],reward:{note:18,mood:3}},{id:`sea-tax-1`,kind:`dm`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:37,room:`영수증탐정 감사담당`,roomSub:`본사 재무 · 12월 연말 정산`,preview:`사진을 보냈습니다`,open:[{w:37,tm:`14:22`,photo:`receipt`,cap:`1년치_커피_합산내역`},{w:37,tm:`14:22`,t:`{call}, 방금 제 연말 정산 자료를 열어 봤습니다.`},{w:37,tm:`14:23`,t:`올해 카페 결제액만 모았더니 중고 경차 한 대 값이 나왔더군요.`},{w:37,tm:`14:23`,t:`남의 영수증만 보다가 제 영수증에 제일 크게 놀랐습니다.`}],choices:[{label:`그 돈이면 작은 커피 머신 한 대는 샀겠는데요`,tone:`mint`,my:`집에 에스프레소 머신을 들였어도 남았을 금액이네요.`,after:[{w:37,tm:`14:24`,t:`계산해 봤더니 3월에 이미 머신 값을 넘겼더군요.`},{w:37,tm:`14:24`,t:`내년엔 텀블러부터 꺼내 보겠습니다. 다짐만 세 번째입니다.`}]},{label:`저는 무서워서 카페 항목은 아직 못 눌렀어요`,tone:`yellow`,my:`저도 카페 합계는 심장 떨려서 아직 못 열어 봤어요.`,after:[{w:37,tm:`14:24`,t:`심호흡 한 번 하고 누르시는 걸 권합니다.`},{w:37,tm:`14:25`,t:`그래도 일 년 동안 안 졸고 버틴 값이라고 생각하기로 했습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-tax-2`,kind:`dm`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:39,room:`이십오일 급여담당`,roomSub:`본사 재무 · 12월 연말 정산`,preview:`연말 정산 서류 마감 내일 오후 5시입니다.`,open:[{w:39,tm:`11:20`,t:`{call}, 연말 정산 서류 마감 내일 오후 5시입니다.`},{w:39,tm:`11:20`,t:`방금 제 옛 서류함 뒤지다 영수증 대신 안 쓴 문화상품권 두 장을 찾았습니다.`},{w:39,tm:`11:21`,t:`13월의 월급보다 서랍 정리가 먼저 보너스를 주네요.`}],choices:[{label:`저도 지금 바로 책상 서랍부터 열어 볼게요`,tone:`mint`,my:`그 말 들으니까 제 서랍 맨 아래칸이 갑자기 궁금해지네요.`,after:[{w:39,tm:`11:21`,t:`의외로 굴러다니는 쿠폰이랑 도장 카드가 꽤 나옵니다.`},{w:39,tm:`11:22`,t:`서류만 내일 5시 전에 올려 주시면 딱 맞습니다 {call}.`}]},{label:`13월의 월급이 올까요, 13월의 청구서가 올까요`,tone:`yellow`,my:`매년 조회 버튼 누를 때가 제일 떨리는 순간이죠.`,after:[{w:39,tm:`11:22`,t:`화면 뜨기 전 3초가 1년 중 제일 긴장됩니다.`},{w:39,tm:`11:22`,t:`반가운 숫자 뜨기를 같이 빌겠습니다 {call}.`}]}],reward:{note:14,bond:1}},{id:`sea-tax-3`,kind:`grp`,season:`dec`,seasonTag:`연말`,badge:`연말 정산`,who:36,cast:[36,0,32],room:`연말 정산 대기실`,roomSub:`참여 12명 · 12월 한정`,preview:`대기 인원 4만 8천 명입니다`,open:[{w:36,tm:`10:05`,t:`간소화 사이트 대기 인원 4만 8천 명입니다. 지금 들어가면 점심 뒤에 열립니다.`},{w:0,tm:`10:06`,t:`저 방금 10명 남았을 때 무의식중에 새로고침 눌러 버림 ㅋ`},{w:32,tm:`10:06`,typing:[32,36],t:`자동 새로고침 만들어 둘까 하다 대기열 맨 뒤로 갈 것 같아서 멈췄습니다.`}],choices:[{label:`차라리 점심 먹고 느긋하게 들어가는 게 낫겠어요`,tone:`mint`,my:`지금 줄 서는 것보다 점심 뒤에 들어가는 게 빠르겠네요.`,after:[{w:36,tm:`10:07`,t:`1시 10분쯤이 제일 한산합니다. 작년 기록으로 확인했습니다.`},{w:0,tm:`10:07`,t:`그럼 그전까지 F5 키에 테이프 붙여 둘게요`}]},{label:`10명 남기고 새로고침이라니 손이 너무 빠르네요`,tone:`yellow`,my:`기다림의 99퍼센트를 한 손가락으로 날리셨네요.`,after:[{w:0,tm:`10:07`,t:`직업 습관이 여기서 발목을 잡네요 다시 5만 번대임`},{w:32,tm:`10:08`,t:WORD2(`잠시 키보드에서 손 떼시는 게 좋겠어요.`)}]}],reward:{note:18,mood:3}},{id:`sea-party-1`,kind:`grp`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:27,cast:[27,3,4],room:`송년회 준비위원회`,roomSub:`참여 10명 · 12월 한정`,preview:`안마기 아니면 대용량 아몬드 상자입니다.`,open:[{w:27,tm:`16:15`,t:`올해 송년회 1등 경품 도착했습니다. 절대 비밀이라 박스만 창고에 넣어 뒀어요`},{w:3,tm:`16:15`,t:`박스 크기가 가로 60에 무게 4킬로그램입니다. 안마기 아니면 대용량 아몬드 상자입니다.`},{w:4,tm:`16:16`,typing:[4,27],t:`아몬드 상자면 제가 현장에서 바로 180도로 튀겨 드릴 수 있습니다`}],choices:[{label:`비밀이라면서 벌써 다 들킨 분위기인데요`,tone:`mint`,my:`가로 60에 4킬로면 이미 후보가 두 개로 좁혀졌는데요.`,after:[{w:27,tm:`16:16`,t:`아닙니다 박스 안에 완충재가 절반이라 무게에 속으신 겁니다`},{w:3,tm:`16:17`,t:`그래도 아몬드 한 봉지는 참가상으로 꼭 넣어 두었습니다.`}]},{label:`꽝만 없으면 저는 뭐든 기대됩니다`,tone:`yellow`,my:`경품담당님 행사니까 꽝은 없을 테고 기대되네요.`,after:[{w:27,tm:`16:17`,t:`당연하죠 제 사전에 꽝은 없습니다 모두 두 손 무겁게 가실 거예요`},{w:4,tm:`16:17`,t:`저는 경품보다 송년회 고기 굽는 타이밍을 책임지겠습니다`}]}],reward:{note:18,mood:3}},{id:`sea-party-2`,kind:`dm`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:16,room:`큐사인 조감독`,roomSub:`방송국 · 12월 송년회`,preview:`건배사 리허설을 혼자 해 봤습니다.`,open:[{w:16,tm:`17:08`,t:`{call}, 어제 송년회 건배사 리허설을 혼자 해 봤습니다.`},{w:16,tm:`17:08`,t:`짧게 끝내려다 습관처럼 셋, 둘 (손가락) 세는 바람에 말 한마디 못 하고 잔만 들었네요.`},{w:16,tm:`17:09`,t:`오히려 다들 짧아서 제일 좋다고 박수 쳐 줄 것 같습니다.`}],choices:[{label:`말 없이 잔만 부딪히는 건배사, 최고인데요`,tone:`mint`,my:`송년회에서 제일 인기 많은 건배사가 제일 짧은 건배사죠.`,after:[{w:16,tm:`17:09`,t:`오 진짜로요. 그럼 올해는 "셋, 둘, 짠" 세 글자로 가겠습니다.`},{w:16,tm:`17:10`,t:`한줄카피 고문님도 합격 주실 길이네요.`}]},{label:`저도 차례 오면 그 방식 써먹어도 될까요`,tone:`yellow`,my:`제 차례 돌아오면 저도 손가락 카운트로 넘어가도 될까요.`,after:[{w:16,tm:`17:10`,t:`손가락 각도만 45도로 맞춰 주시면 완벽합니다.`},{w:16,tm:`17:10`,t:`당일 테이블 건너편에서 제가 몰래 큐사인 보내 드리겠습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-party-3`,kind:`dm`,season:`dec`,seasonTag:`송년`,badge:`송년회`,who:7,room:`찰칵먼저 홍보담당`,roomSub:`프랜차이즈 · 12월 송년회`,preview:`단체 사진 14장 고르는 중`,open:[{w:7,tm:`21:14`,t:`{call} 송년회 단체 사진 14장 찍은 거 지금 고르는 중`},{w:7,tm:`21:14`,t:`18명이 한 번에 눈 다 뜬 컷이 단 한 장도 없음`},{w:7,tm:`21:15`,t:`첫 장엔 윤선임님, 둘째 장엔 총무님, 마지막 장엔 타이머 누른 제가 감았음`}],choices:[{label:`다들 웃고 있으면 눈 살짝 감아도 추억이죠`,tone:`mint`,my:`다들 진짜 웃고 있으면 그게 제일 잘 나온 사진이에요.`,after:[{w:7,tm:`21:15`,t:`맞음 오히려 마지막 장이 웃음소리 들리는 느낌이라 그걸로 확정각`},{w:7,tm:`21:16`,t:`인화해서 탕비실 게시판에 딱 붙여 둘게요`}]},{label:`14장 중에 제일 환하게 웃은 컷으로 올려 주세요`,tone:`yellow`,my:`눈 감은 건 아무도 신경 안 써요. 제일 환한 컷으로 가죠.`,after:[{w:7,tm:`21:16`,t:`7번 컷이 조명까지 완벽해서 딱 좋음`},{w:7,tm:`21:16`,t:`잠시 뒤에 단톡방에 원본 올려 드릴게요 {call}`}]}],reward:{note:14,bond:1}},{id:`sea-leave-1`,kind:`dm`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:31,room:`시차적응 해외담당`,roomSub:`본사 사업 · 12월 연차 소진`,preview:`오전 7시 40분에 눈이 번쩍 떠졌네요.`,open:[{w:31,tm:`08:12`,t:`{call}, 남은 연차 쓰려고 오늘 야심 차게 휴가를 냈습니다.`},{w:31,tm:`08:12`,t:`그런데 몸이 출근 시간 시차에 적응해서 오전 7시 40분에 눈이 번쩍 떠졌네요.`},{w:31,tm:`08:13`,t:`침대 위에서 지하철 도착 시간표만 5분 쳐다보다 다시 이불 덮었습니다.`}],choices:[{label:`평일 아침에 다시 이불 덮는 순간이 제일 행복하죠`,tone:`mint`,my:`출근 안 해도 된다는 걸 깨닫고 돌아눕는 맛이 최고죠.`,after:[{w:31,tm:`08:13`,t:`맞습니다. 알람 끄고 이불 속으로 들어가는 맛이 휴가의 8할이더군요.`},{w:31,tm:`08:14`,t:`이제 느긋하게 브런치 먹으러 나가 보겠습니다 {call}.`}]},{label:`휴가 날엔 시계부터 멀리 치워 두셔야 해요`,tone:`yellow`,my:`평일 휴가엔 휴대폰 알람부터 싹 끄고 주무셔야 해요.`,after:[{w:31,tm:`08:14`,t:`지금 바로 탁상시계를 서랍 안에 넣었습니다.`},{w:31,tm:`08:14`,t:`{call}도 남은 연차 꼭 푹 쉬시면서 쓰십시오.`}]}],reward:{note:14,bond:1}},{id:`sea-leave-2`,kind:`grp`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:20,cast:[20,12,35],room:`12월 마지막 주 출근조`,roomSub:`참여 4명 · 12월 한정`,preview:`초코파이 상자가 42센티미터 높이로 그대로 쌓여 있습니다.`,open:[{w:20,tm:`14:40`,t:`오늘 층 전체에 사람 네 명뿐이라 사무실이 축구장처럼 넓네요`},{w:12,tm:`14:40`,t:`방금 탕비실 재 보니까 초코파이 상자가 42센티미터 높이로 그대로 쌓여 있습니다.`},{w:35,tm:`14:41`,typing:[35,20],t:`[참고] 평소엔 40분 만에 동나던 과자가 오늘은 3시간째 제자리에 있습니다.`}],choices:[{label:`연말 출근조만의 소소한 특권이네요`,tone:`mint`,my:`조용한 사무실에 과자까지 넉넉하니 은근히 괜찮네요.`,after:[{w:20,tm:`14:41`,t:`커피 머신도 줄 안 서고 1초 만에 뽑았습니다`},{w:12,tm:`14:42`,t:`오늘 점심엔 우리끼리 제일 넓은 창가 자리 앉으시죠.`}]},{label:`초코파이 두 개는 제 몫으로 챙겨 주세요`,tone:`yellow`,my:`잠시 외근 중인데 초코파이 두 개만 미리 확보해 주세요.`,after:[{w:35,tm:`14:42`,t:`책상 왼쪽 모서리에 메모 붙여서 올려 두었습니다.`},{w:20,tm:`14:42`,t:`무너지지 않게 각 맞춰 쌓아 뒀습니다 {call}`}]}],reward:{note:18,mood:3}},{id:`sea-leave-3`,kind:`dm`,season:`dec`,seasonTag:`연차`,badge:`연차 소진`,who:32,room:`로봇조수 자동화담당`,roomSub:`본사 개발 · 12월 연차 소진`,preview:`저 대신 로봇이 제일 부지런하게 인사하고 다녔습니다.`,open:[{w:32,tm:`15:30`,t:`{call}, 연차 쓰기 전에 부재중 자동 답장을 완벽하게 걸어 두고 쉬었습니다.`},{w:32,tm:`15:30`,t:`그런데 아까 보니 마트 전단지랑 뉴스레터에도 0.2초 만에 정중히 회신을 보냈더군요.`},{w:32,tm:`15:31`,t:`저 대신 로봇이 제일 부지런하게 인사하고 다녔습니다.`}],choices:[{label:`마트 전단지도 예의 바르게 챙겨 줬네요`,tone:`mint`,my:`광고 메일함까지 예절 바르게 관리해 주는 로봇이네요.`,after:[{w:32,tm:`15:31`,t:`심지어 회신 불가 주소에도 꼬박꼬박 답장을 넣었습니다.`},{w:32,tm:`15:32`,t:`내일 출근하면 필터 한 줄만 추가해 두겠습니다.`}]},{label:`그래도 급한 연락은 안 놓쳤으니 절반은 성공이네요`,tone:`yellow`,my:`중요한 메일에 답장만 잘 갔으면 임무 완수죠.`,after:[{w:32,tm:`15:32`,t:`맞습니다. 정작 중요한 연락은 딱 한 통이었고 깔끔하게 안내됐습니다.`},{w:32,tm:`15:32`,t:`남은 하루는 자동화 끄고 조용히 쉬겠습니다.`}]}],reward:{note:14,bond:1}},{id:`sea-new-1`,kind:`dm`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:9,room:`하루2만보 수간호사`,roomSub:`병원 · 12월 새해 목표`,preview:`새해 목표로 매일 만 보 걷기를 적어 두었습니다.`,open:[{w:9,tm:`16:50`,t:`{call}, 새해 목표로 매일 만 보 걷기를 적어 두었습니다.`},{w:9,tm:`16:50`,t:`그런데 방금 기록을 보니 이번 달 평균이 이미 1만 8천 보더군요.`},{w:9,tm:`16:51`,t:`사무실이랑 탕비실, 회의실만 왕복해도 목표를 미리 달성해 버렸습니다.`}],choices:[{label:`이미 목표 초과 달성이라니 제일 부러운 고민이네요`,tone:`mint`,my:`시작하기도 전에 달성한 새해 목표는 처음 보네요.`,after:[{w:9,tm:`16:51`,t:`그래서 목표를 "뛰지 않고 천천히 걷기"로 바꿨습니다.`},{w:9,tm:`16:52`,t:`물 한 잔 마시러 갈 때가 제일 좋은 산책입니다.`}]},{label:`그럼 새해엔 편한 운동화부터 장만하시죠`,tone:`yellow`,my:`매일 2만 보 가까이 걸으시니 신발이 제일 중요하겠어요.`,after:[{w:9,tm:`16:52`,t:`벌써 바닥 푹신한 걸로 한 켤레 주문해 두었습니다.`},{w:9,tm:`16:52`,t:`{call}도 가끔 자리에서 일어나 기지개 한번 켜십시오.`}]}],reward:{note:14,bond:1}},{id:`sea-new-2`,kind:`dm`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:24,room:`한줄카피 고문님`,roomSub:`본사 마케팅 · 12월 새해 목표`,preview:`사진을 보냈습니다`,open:[{w:24,tm:`13:18`,photo:`diary12`,cap:`새해_다이어리_1페이지`},{w:24,tm:`13:18`,t:`새해 다이어리 샀어요.`},{w:24,tm:`13:19`,t:`첫 장에 다섯 글자 적었습니다.`},{w:24,tm:`13:19`,t:`끝.`}],choices:[{label:`다섯 글자가 제일 오래 지킬 수 있는 목표네요`,tone:`mint`,my:`길게 쓰는 것보다 딱 다섯 글자가 제일 잘 지켜지죠.`,after:[{w:24,tm:`13:20`,t:`길면 1월 3일에 잊어버려요.`},{w:24,tm:`13:20`,t:`{call}도 한 줄만 적으세요.`}]},{label:`혹시 두 번째 장은 벌써 백지인가요`,tone:`yellow`,my:`그럼 두 번째 장부터는 일단 비워 두신 건가요.`,after:[{w:24,tm:`13:20`,t:`여백의 미.`},{w:24,tm:`13:21`,t:`1월 2일에 채울 겁니다.`}]}],reward:{note:14,bond:1}},{id:`sea-new-3`,kind:`grp`,season:`dec`,seasonTag:`새해`,badge:`새해 목표`,who:1,cast:[1,2,22],room:`새해 한 줄 다짐방`,roomSub:`참여 15명 · 12월 한정`,preview:`작업 10분마다 저장 버튼 누르기`,open:[{w:1,tm:`17:32`,t:`올해 새해 목표: 작업 10분마다 저장 버튼 누르기 (진짜 함)`},{w:2,tm:`17:32`,t:`저는 "이거 간단한 건데요" 하루에 딱 한 번만 쓰기 도전합니다`},{w:22,tm:`17:33`,typing:[22,1,2],t:`저는 새해 첫날 아침에 휴게소 우동 국물 안 남기기입니다`}],choices:[{label:`하책임님 목표가 제일 난이도 높아 보이는데요`,tone:`mint`,my:`하루 한 번 제한이면 오전 10시에 이미 소진되실 것 같은데요.`,after:[{w:2,tm:`17:33`,t:`방금도 쓸 뻔한 걸 참고 "조금 손이 가는 건데요"로 고쳤습니다`},{w:1,tm:`17:34`,t:`오 벌써 하루 성공 각이네요 (저도 방금 저장함)`}]},{label:`세 분 목표 다 현실적이라 꼭 이뤄질 것 같아요`,tone:`yellow`,my:`거창한 계획보다 이런 다짐이 훨씬 오래가더라고요.`,after:[{w:22,tm:`17:34`,t:`거창한 것보다 따뜻한 우동 한 그릇이 제일 확실하더라고요`},{w:1,tm:`17:34`,t:`다들 1월 말에 중간 점검 한 번 하시죠`}]}],reward:{note:18,mood:3}}]};
};
window.__D23.rest[104]=()=>{
;(()=>{const e=window.TALKD;if(!e)return console.error(`p-talk: 자료 없음`);const t=`prime/art/`;const n=`prime/r6-art/`;const r=new URLSearchParams(location.search);const i=()=>typeof SAVE!==`undefined`&&SAVE?.now?SAVE.now():Date.now();const a=e=>new Promise(t=>setTimeout(t,e));const o=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.body.classList.contains(`still`)||r.has(`still`);const s=(e,t=`tap`)=>{try{SND.fx(e)}catch{try{SND.fx(t)}catch{}}};const c=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const l=e=>{const t=String(e||``).trim().slice(-1),n=t.charCodeAt(0);return n>=44032&&n<=55203?(n-44032)%28:`178`.includes(t)?8:`036`.includes(t)?1:0};const u=(e,t,n)=>{const r=l(e);return e+((t===`으로`?r&&r!==8:r)?t:n)};const d=()=>typeof S!==`undefined`?S:window.S;const f=()=>Math.max(0,Math.min(7,d()?.r??0));const p=()=>{const t=parseInt(r.get(`sd`)||``,10);if(Number.isFinite(t)&&t>0)return t;const n=d();if(n?.serverDay)return n.serverDay;if(r.has(`ptalk`))return 7;const a=window.OPEN?.day?.();if(Number.isFinite(a)&&a>0)return a;const o=n?.tm?.born||i();return Math.max(1,Math.floor((i()-o)/e.daily.dayMs)+1)};const m=t=>{if(r.has(`ptalk`)||window.TRYALL?.on)return true;const n=e.open[t];if(!n)return true;return p()>=n.serverDay&&f()>=n.selfRank};const h=t=>{const n=e.open[t];if(!n)return``;const r=p(),i=f();const a=[];if(r<n.serverDay)a.push((e=>e===1?`내일 열려요`:`${[``,``,`이틀`,`사흘`,`나흘`][e]||`${e}일`} 뒤에 열려요`)(n.serverDay-r));if(i<n.selfRank)a.push(`${e.rankName[n.selfRank]}부터 열려요`);return a.join(` · `)};const g=()=>({day:-1,todayCount:0,day1Done:0,inbox:[],done:{},promos:{}});function _(){const e=d();const t=e&&(e.tm||e)||(window.__ptalkMem||={});if(!t.ptalk||!Array.isArray(t.ptalk.inbox))t.ptalk=g();return t.ptalk}const v={"사내 스타트업":[`IT`,2],"프랜차이즈":[`외식`,4],"병원":[`병원`,3],"건설 현장":[`건설`,1],"방송국":[`방송`,5],"물류센터":[`물류`,0],"본사 마케팅":[`마케팅`,4],"본사 사업":[`사업`,2],"본사 개발":[`개발`,6],"본사 재무":[`재무`,7]};const y=Object.fromEntries(e.scripts.map(e=>[e.id,e]));const b=t=>{if(typeof t===`number`){const e=typeof TMD!==`undefined`&&TMD?.members?.[t]||null;if(e){const[n,r]=v[e.placeName]||[`팀원`,3];return{id:t,name:e.name,short:e.name.split(` `).pop(),job:e.job,dept:n,rk:r,look:e.look}}return{id:t,name:`팀원 ${t}`,short:`팀원${t}`,job:`우리 팀`,dept:`우리팀`,rk:2}}const n=e.extra[t];if(n){const e=t===`guard`?`1층`:t===`mentor`?`선배`:`매점`;return{id:t,name:n.name,short:n.name,job:n.job,dept:e,rk:n.rk,look:n.look}}return{id:t,name:`동료`,short:`동료`,job:``,dept:`동료`,rk:1}};const x=(t,n)=>{const r=n?.rank??f();const i=n?.prevRank??Math.max(0,r-1);const a=e.callOf[r]||`본부장님`;const o=e.callOf[i]||`팀장님`;const s=e.rankName[i]||`팀장`;const c=e.rankName[r]||`본부장`;const l={call:a,prev:o,prevRank:s,rank:c};return String(t||``).replace(/\{(\w+)(?::([^/}]+)\/([^}]+))?\}/g,(e,t,n,r)=>{if(!(t in l))return e;return n?u(l[t],n,r):l[t]})};const ee={px1:`<svg class="tk-photo-svg" viewBox="0 0 220 106" aria-hidden="true">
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
    </svg>`};function C(e,t,n=18){if(t===`me`&&window.FACE&&e?.isConnected){const t=e.getContext(`2d`),n=e.width/2,r=e.height/2;t.setTransform(2,0,0,2,0,0);t.clearRect(0,0,n,r);if(FACE.drawCrop(t,n,r))return}if(!e||!e.isConnected)return;const r=e.getContext(`2d`);const i=e.width/2,a=e.height/2;r.setTransform(2,0,0,2,0,0);r.clearRect(0,0,i,a);let o=false;try{if(typeof t===`number`&&typeof TEAMS!==`undefined`&&TEAMS?.person&&typeof TMD!==`undefined`&&TMD?.members?.[t]){o=!!TEAMS.person(r,t,{x:i/2,y:a*1.46,H:a*1.5})}else if(typeof DOLL!==`undefined`&&typeof RIG!==`undefined`){const e=b(t);const n=e.look||{head:`heads-1/1`,body:`suit`,tint:``};const s=RIG.head[n.head],c=RIG.body[n.body];if(s&&c){o=!!DOLL.draw(r,{head:n.head,body:n.body,wp:`wd-none`,p:DOLL.IDLE||[0,30,-24,0,0,0,1,8,0],breath:0,x:i/2,y:a*1.38,H:a*1.42});if(o&&n.cap){r.fillStyle=`#7d594c`;r.strokeStyle=`#342520`;r.lineWidth=1.8;r.beginPath();r.moveTo(i*.2,a*.22);r.quadraticCurveTo(i*.5,a*.02,i*.8,a*.22);r.closePath();r.fill();r.stroke();r.fillStyle=`#342520`;r.fillRect(i*.16,a*.21,i*.68,a*.07);r.fillStyle=`#ffd94d`;r.beginPath();r.arc(i*.5,a*.14,2.5,0,Math.PI*2);r.fill()}}}}catch{}if(!o){const o=[`#74e0c8`,`#ffc35a`,`#bfe5f3`,`#ff9184`,`#fff4d8`];const s=typeof t===`number`?t%o.length:String(t).length%o.length;r.fillStyle=o[s];r.strokeStyle=`#342520`;r.lineWidth=2;r.beginPath();r.arc(i/2,a*.48,i*.34,0,Math.PI*2);r.fill();r.stroke();r.fillStyle=`#342520`;r.beginPath();r.arc(i*.4,a*.46,2.2,0,Math.PI*2);r.arc(i*.6,a*.46,2.2,0,Math.PI*2);r.fill();r.beginPath();r.moveTo(i*.43,a*.58);r.lineTo(i*.57,a*.58);r.stroke();if(n>0&&e.isConnected)setTimeout(()=>C(e,t,n-1),160)}}const w=e=>e.querySelectorAll(`canvas[data-tkw]`).forEach(e=>{const t=e.dataset.tkw;C(e,/^\d+$/.test(t)?+t:t)});const T=(e,t=false,n=false)=>`<span class="tk-ava${t?` tk-ava-sm`:``}"><canvas data-tkw="${c(e)}" width="${t?48:76}" height="${t?48:76}"></canvas>${n?`<i class="tk-live"></i>`:``}</span>`;function E(e,t={}){const n=_();const r=y[e];if(!r)return null;const a=n.inbox.find(t=>t.id===e);if(a)return a;const o={id:e,at:i(),read:0,choice:-1,claimed:0,prevRank:t.prevRank??Math.max(0,(r.rank??f())-1),rank:t.rank??r.rank??f()};n.inbox.unshift(o);if(n.inbox.length>28)n.inbox.length=28;F();return o}function D(t=0){const n=_();const a=p();let o=0;if(!n.day1Done&&(f()>=1||r.has(`ptalk`))){const t=e.scripts.filter(e=>e.kind===`start`);for(let e=t.length-1;e>=0;e--){if(!n.inbox.some(n=>n.id===t[e].id)){E(t[e].id);o++}}n.day1Done=1}if(!t&&n.day===a)return o;if(n.day!==a){n.day=a;n.todayCount=0}let s=t||+(a%2||a>24);const c=e.scripts.filter(e=>{if(e.kind===`promo`||e.kind===`start`)return false;if(!m(e.kind))return false;if(n.inbox.some(t=>t.id===e.id))return false;return true});const l=e=>typeof e===`number`&&typeof TEAMS!==`undefined`&&TEAMS?.met?.(e);const u=new Date(i()+324e5),d=u.getUTCMonth(),h=e=>d===11||d===0&&e.seasonTag===`새해`&&u.getUTCDate()<=15;const g=c.filter(e=>e.season&&h(e));if(!t&&g.length)s=1;const v=c.filter(e=>!e.season).sort((e,t)=>(l(t.who)?1:0)-(l(e.who)?1:0));const y=[];if(g.length)y.push(g.shift());while(v.length||g.length){if(v.length)y.push(v.shift());if(g.length)y.push(g.shift())}while(n.todayCount<s&&y.length){const e=y.shift();E(e.id);n.todayCount++;o++}return o}function O(t,n){const r=_();const i=e.scripts.find(e=>e.kind===`promo`&&e.rank===t);if(!i)return null;r.promos[t]=1;const a=E(i.id,{rank:t,prevRank:n??Math.max(0,t-1)});A(a,i);return a}let k=0;function A(t,n,r=90){clearTimeout(k);document.querySelectorAll(`.tk-banner`).forEach(e=>e.remove());const i=()=>t&&!t.read&&_().inbox.includes(t);if(!i())return;const a=()=>document.hidden||document.querySelector(`.full, dialog[open], .sb22-toast, .p22-banner:not(.f22c-bn-inline), .tl22-open-note, .r1-toast, .rl22-toast`);const o=()=>{if(r>0)k=setTimeout(()=>A(t,n,r-1),700)};if(a()){o();return}const c=document.createElement(`button`);c.type=`button`;c.className=`tk-banner`;c.setAttribute(`aria-label`,`${n.room} 새 톡 열기`);c.innerHTML=`<img src="prime/art/talk.svg" alt=""><b>${e.rankName[n.rank]||``} 승진 축하 톡</b><span>열기</span>`;c.addEventListener(`home:defer`,()=>{if(c.isConnected){c.remove();o()}},{once:true});c.onclick=()=>{if(!c.isConnected)return;c.remove();if(!i())return;if(a()){o();return}s(`open`);$(n.id)};document.body.append(c);setTimeout(()=>{if(!c.isConnected)return;c.remove();if(i()&&a())o()},6500)}const j=()=>_().inbox.filter(e=>!e.read).length;function te(t,n){if(t.claimed)return null;t.claimed=1;_().done[n.id]=1;const r=(e=>window.FIX10?.talk?FIX10.talk(e):e)(n.reward||e.reward[n.kind]||{note:12});const i=[];if(r.book)i.push(FIX10.book(r.book));const a=d();if(a?.tm){if(r.note){a.tm.note=(a.tm.note||0)+r.note;i.push(FIXW(`업무 노트 +${r.note}`))}if(r.bond&&typeof n.who===`number`){a.tm.talk||={};a.tm.talk[n.who]=(a.tm.talk[n.who]||0)+r.bond;i.push(FIXW(`친밀도 +${r.bond}`))}if(r.mood){const e=typeof TMD!==`undefined`&&TMD?.mood?.max||100;a.tm.mood=Math.min(e,(a.tm.mood||60)+r.mood);i.push(`팀 분위기 +${r.mood}`)}try{if(typeof TEAMS!==`undefined`)TEAMS.calc?.();if(typeof ui===`function`)ui()}catch{}}else{if(r.note)i.push(FIXW(`업무 노트 +${r.note}`));if(r.bond)i.push(FIXW(`친밀도 +${r.bond}`));if(r.mood)i.push(`팀 분위기 +${r.mood}`)}try{if(typeof SAVE!==`undefined`)SAVE.mark?.()}catch{}F();return i.join(` · `)}const M=`<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="#342520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M5 6H25Q28 6 28 9V20Q28 23 25 23H14L7 28V23H5Q2 23 2 20V9Q2 6 5 6Z" fill="#fff4d8"/><path d="M8.5 13H21.5M8.5 17.5H17" stroke="#138370" stroke-width="2.6"/></g></svg>`;let N=null;function P(){const e=document.getElementById(`news`);if(!e||e.querySelector(`.tk-bar-btn`))return;const t=document.createElement(`button`);t.type=`button`;t.className=`tk-bar-btn`;t.dataset.tkbar=`1`;t.setAttribute(`aria-label`,SOCX(`사내 톡 열기`,`회사 게시판 열기`));t.innerHTML=`${M}<u class="tk-bar-dot" hidden></u>`;t.onclick=e=>{e.stopPropagation();if(document.querySelector(`.full`)||window.S?.busy)return;s(`open`);$(`list`)};const n=e.querySelector(`[data-b=friend]`);if(n)e.insertBefore(t,n);else e.appendChild(t);N=t;F()}function F(){if(!N)return;N.hidden=window.OFFICE_PREVIEW!==true&&f()===0&&!r.has(`ptalk`);const e=N.querySelector(`.tk-bar-dot`);if(e)e.hidden=j()===0}let I=null,L=0,R=0;const z=()=>{L=performance.now()+320};const B=()=>performance.now()<L;function V(){R++;if(!I)return;I.remove();I=null;z();F();if(X)X.refresh();try{window.ui?.()}catch{}if(window.S?.auto&&!S.busy&&!document.querySelector(`.full`))setTimeout(()=>window.tap?.(),300)}function ne(){if(I&&I.isConnected)return I;const e=document.body.offsetHeight||window.innerHeight;const t=e<=720?`tk-sm`:e>=880?`tk-lg`:``;const n=document.createElement(`div`);n.className=`full pr tk ${t}`;n.setAttribute(`role`,`dialog`);n.setAttribute(`aria-modal`,`true`);n.setAttribute(`aria-label`,SOCX(`사내 톡`,`회사 게시판`));document.body.append(n);I=n;z();return n}let H=`new`;const U=[[`new`,`온 톡`],[`dm`,`팀원`],[`grp`,`단톡방`],[`promo`,`승진 축하`]];const W=e=>({id:e.id,at:i(),read:0,choice:-1,claimed:0,prevRank:Math.max(0,(e.rank??f())-1),rank:e.rank??f()});function G(t){const n=_();const r=n.inbox.map(e=>({entry:e,sc:y[e.id]})).filter(e=>e.sc&&(t===`new`||e.sc.kind===t));if(window.OFFICE_PREVIEW===true){const n=new Set(r.map(e=>e.sc.id));const i=e.scripts.filter(e=>(t===`new`||e.kind===t)&&!n.has(e.id));return[...r,...i.map(e=>({entry:{...W(e),read:1,demo:true},sc:e}))]}if(t!==`promo`)return r;const i=new Set(r.map(e=>e.sc.id));const a=e.scripts.filter(e=>e.kind===`promo`&&!i.has(e.id)).sort((e,t)=>e.rank-t.rank).map(e=>({entry:W(e),sc:e,lock:e.rank>f()||!m(`promo`)}));return[...r,...a]}const K=()=>_().inbox.find(e=>!e.read&&y[e.id]);function re({entry:n,sc:r,lock:i}){const a=b(r.who);const o=r.kind===`promo`;const s=o?e.rankName[r.rank]:r.seasonTag?r.seasonTag:r.kind===`grp`?`단톡`:a.dept;const l=o?r.rank:r.seasonTag?4:a.rk;const d=`<i class="tk-rk tk-r${l}">${c(s)}</i>`;if(i){return`<div class="tk-strip tk-done tk-row-btn tk-row-lock">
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
                <span>방 호칭이 <em>${c(k)}</em>${TXT23.pick(k,`으로`,`로`)} 바뀌었어요</span>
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
window.__D23.rest[105]=()=>{
;(()=>{"use strict";const e=`#342520`;const t=`pitch-power-keepsakes-rt1`;const n=()=>window.SAVE?.now?SAVE.now():Date.now();let r=0;const i={1:{r:1,rank:`사원`,title:`월급날`,btn:`첫 월급 받기`,cta:`첫 월급 챙기기`,quickLabel:`월급 도착!`,tone:`mint`,gradeIdx:2,gesture:`drag`,gestureHint:`봉투 위를 꾹 누르거나 옆으로 뜯어 보세요`,holdSec:1.4,holdSub:`아무 곳이나 꾹 눌러도 천천히 뜯어져요`,gulp:`진짜 내 월급...!`,holdTag:`첫 월급 봉투`,holdWords:`찌이이이익... 두툼하다!`,burstTitle:`첫 월급!`,burstSub:`통장을 스치지 않고 들렀다 갑니다`,finTitle:`첫 월급 수령!`,bangLine:`두툼한 첫 월급이 쏟아진다!!`,cheers:`<b>사원님!</b> 첫 월급 축하드려요! 가족방 난리 났대요!`,keepsake:{id:`ks-envelope`,name:`첫 월급 봉투`,place:`내 방 책상 위`,desc:`처음 뜯은 봉투 그대로`},art:`paybag.webp`},2:{r:2,rank:`대리`,title:`첫 도장`,btn:`첫 도장 찍어 보기`,cta:`대리로 출근`,quickLabel:`확인 완료!`,tone:`coral`,gradeIdx:4,gesture:`press`,gestureHint:`꾹 눌러서 힘껏 내리찍어 보세요`,holdSec:1.4,holdSub:WORD2(`빨간 인주를 듬뿍 묻히는 중이에요`),gulp:`제 선에서 처리하죠...`,holdTag:`대리 전용 도장`,holdWords:WORD2(`인주 꾹... 자, 갑니다!`),burstTitle:`확인 완료!`,burstSub:`이제 내 선에서 끝낸다!`,finTitle:`첫 도장 완료!`,bangLine:`쾅!! 붉은 첫 도장이 찍혔다!`,cheers:`<b>대리님!</b> 첫 도장, 정말 시원했어요!`,keepsake:{id:`ks-stamp`,name:`붉은 첫 도장 자국`,place:`내 방 벽 액자`,desc:`선명하게 찍힌 첫 확인`},art:`stamp-obj.webp`},3:{r:3,rank:`팀장`,title:`내 팀`,btn:`첫 팀원 부르기`,cta:`팀과 함께 출동`,quickLabel:`우리 팀 출동!`,tone:`mint`,gradeIdx:5,gesture:`hold`,gestureHint:`문손잡이를 꾹 잡아 팀장실 문을 여세요`,holdSec:1.45,holdSub:`문틈 너머에서 두근두근 발소리가 들려요`,gulp:`드디어 우리 팀...`,holdTag:`12층 팀장실 문`,holdWords:`똑똑... 들어오세요!`,burstTitle:`우리 팀!`,burstSub:`이제 혼자 싸우지 않는다!`,finTitle:`첫 팀원 합류!`,bangLine:`활짝!! 첫 팀원들이 걸어 들어온다!`,cheers:`<b>팀장님!</b> 오늘부터 잘 부탁드립니다!`,keepsake:{id:`ks-photo`,name:`첫 팀 단체 사진`,place:`내 방 선반`,desc:`처음 나란히 선 날`},art:`mate.webp`},4:{r:4,rank:`본부장`,title:`첫 임원 회의`,btn:`첫 회의 열기`,cta:`본부장으로 출근`,quickLabel:`회의 소집!`,tone:`orange`,gradeIdx:6,gesture:`hold`,gestureHint:`꾹 눌러서 전 직원을 소집하세요`,holdSec:1.5,holdSub:`아무 곳이나 꾹 누르면 방송이 나가요`,gulp:`꿀꺽...`,holdTag:`사내 방송`,holdWords:`아, 아. 회의 소집하겠습니다.`,burstTitle:`회의 소집!`,burstSub:`전 층 승강기 만원 출발!`,finTitle:`첫 임원 회의 완료!`,bangLine:WORD2(`땡——!! 전 층 회의 소집!`),cheers:`<b>본부장님!</b> 전원 회의실 도착했습니다!`,keepsake:{id:`ks-bell`,name:`본부장 첫 놋쇠 종`,place:`내 방 책상 위`,desc:`온 건물을 울린 첫 종`},art:`k-bell.webp`},5:{r:5,rank:`사장`,title:`사장님 카드`,btn:`오늘은 제가 쏩니다`,cta:`오늘 한 턱 내기`,quickLabel:`오늘은 제가 쏩니다!`,tone:`gold`,gradeIdx:7,gesture:`drag`,gestureHint:`카드를 꾹 누르거나 옆으로 쓱 긁어 보세요`,holdSec:1.4,holdSub:`단말기에 천천히 긁는 중이에요`,gulp:`한도는... 괜찮겠지?`,holdTag:`사장님 법인 카드`,holdWords:`오늘은... 제가 쏩니다!`,burstTitle:`제가 쏩니다!`,burstSub:`온 사무실 환호 폭발!`,finTitle:`첫 한 턱 완료!`,bangLine:WORD2(`삐빅!! 결제 완료 — 온 사무실 환호!`),cheers:`<b>사장님 최고!!</b> 특선 도시락도 되는 거죠?!`,keepsake:{id:`ks-receipt`,name:`첫 회식 영수증 액자`,place:`내 방 벽면`,desc:`사장님 카드 첫 사용`},art:`coin.webp`},6:{r:6,rank:`부회장`,title:`첫 전원 회의`,btn:`전원 회의 열기`,cta:`부회장으로 출근`,quickLabel:`전원 회의!`,tone:`orange`,gradeIdx:8,gesture:`hold`,gestureHint:`탁자 중앙 단추를 꾹 눌러 전원을 부르세요`,holdSec:1.5,holdSub:`다섯 자리에 차례로 불이 켜져요`,gulp:`다섯 명 전부 모인다...`,holdTag:`88층 대회의실`,holdWords:`안건은 하나. 전원 출동!`,burstTitle:`전원 회의!`,burstSub:`다섯 명이 한 번에 움직인다!`,finTitle:`첫 전원 회의 완료!`,bangLine:`전원 기립!! 다섯 명 동시 출동!`,cheers:`<b>부회장님!</b> 다섯 명 모두 자리했습니다!`,keepsake:{id:`ks-minutes`,name:`전원 서명 회의록`,place:`내 방 서재`,desc:`다섯 명 첫 합동 기록`},art:`boss-tb.webp`},7:{r:7,rank:`회장`,title:`오른팔 임명`,btn:`오른팔 임명하기`,cta:`오른팔과 함께`,quickLabel:`오른팔 임명!`,tone:`gold`,gradeIdx:10,gesture:`drag`,gestureHint:`금빛 명찰을 꾹 눌러 가슴에 달아 주세요`,holdSec:1.5,holdSub:`가장 믿는 동료의 옷깃에 천천히 찰칵`,gulp:`이제 내 옆자리를...`,holdTag:`99층 회장실`,holdWords:`내 옆자리, 맡아 주겠나?`,burstTitle:`오른팔 임명!`,burstSub:`가장 믿는 동료가 한 뼘 더 커진다`,finTitle:`첫 오른팔 임명!`,bangLine:`찰칵!! 금빛 오른팔 명찰 수여!`,cheers:`<b>회장님!</b> 평생 옆에서 든든히 지키겠습니다!`,keepsake:{id:`ks-pin`,name:`금빛 오른팔 명찰 케이스`,place:`내 방 진열장`,desc:`첫 오른팔 임명 기념`},art:`badge-obj.webp`}};const a=()=>typeof S!==`undefined`?S:window.S||null;const o=()=>typeof ST!==`undefined`?ST:window.ST||null;const s=()=>typeof D8!==`undefined`?D8:window.DATA||null;const c=()=>typeof TM!==`undefined`?TM:window.TM||null;const l=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL||null;const u=()=>typeof RIG!==`undefined`?RIG:window.RIG||null;const d=()=>{try{return typeof doll===`function`?doll():null}catch{return null}};const f=()=>{try{return typeof NX===`function`?NX():null}catch{return null}};const p=()=>{try{return typeof bulbMin===`function`?bulbMin():0}catch{return 0}};const m=()=>{try{if(typeof machRun===`function`)machRun()}catch{}};const h=()=>{try{if(typeof ui===`function`)ui()}catch{}};const g=e=>{const t=Math.round(Number(e)||0);try{if(typeof nf===`function`)return nf(t)}catch{}return t.toLocaleString(`ko-KR`)};const _=e=>{const t=Math.max(0,Number(e)||0);if(t<=0)return`0초`;try{if(typeof hm===`function`)return hm(t)}catch{}const n=Math.ceil(t/1e3);if(n<60)return`${n}초`;const r=Math.ceil(t/6e4);const i=Math.floor(r/60),a=r%60;return i?a?`${i}시간 ${a}분`:`${i}시간`:`${a}분`};const v=e=>{const t=Math.max(0,Math.round(Number(e)||0));if(t<=0)return`0분`;try{if(typeof mm===`function`)return mm(t)}catch{}const n=Math.floor(t/60),r=t%60;return n?r?`${n}시간 ${r}분`:`${n}시간`:`${r}분`};const y=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const ee=e=>!!(e&&e.sec1>0&&e.sec0>e.sec1+.05&&e.sec0<600);const te=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`;const b=()=>{if(window.PWR_ART)return{flat:true,base:window.PWR_ART};const e=document.currentScript?.src||[...document.scripts].find(e=>/power\.js(\?|$)/.test(e.src))?.src||``;if(e&&/\/prime\/power\//.test(e)){return{flat:false,p:`../art/p/`,r5:`../R5/art/`,art:`../art/`,bg:`../bg/`}}return{flat:true,base:`power-art/`}};const x=b();function ne(e={}){if(e.artBase){const t=e.artBase;const n=!/\/art\/p\/?$/.test(t);if(n)return{p:e=>t+e,r5:e=>t+e,art:e=>t+e,bg:n=>(e.bgBase||t)+n};return{p:e=>t+e,r5:e=>`../R5/art/`+e,art:e=>`../art/`+e,bg:t=>(e.bgBase||`../bg/`)+t}}const t=(e,t)=>window.FACE&&/^hero/.test(t)&&FACE.of().hasNewArt?FACE.heroAsset(t):e+t;if(x.flat){const n=x.base;return{p:e=>t(n,e),r5:e=>n+e,art:e=>n+e,bg:t=>(e.bgBase||n)+t}}return{p:e=>x.p+e,r5:e=>x.r5+e,art:e=>x.art+e,bg:t=>(e.bgBase||x.bg)+t}}const C={sound:true,vibrate:true,shake:true,reduced:false};const w=()=>C.reduced||typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const T=()=>{if(!C.sound)return false;if(typeof window.SND!==`undefined`&&typeof window.SND.on===`boolean`)return window.SND.on&&window.SND.sfxOn!==false;try{return localStorage.getItem(`pitch-sound`)!==`0`}catch{return true}};const E=()=>{const e=typeof window.SFX?.vol===`number`?window.SFX.vol:1;return Math.max(0,Math.min(1.5,e))};const D=e=>{if(!C.vibrate||w())return;try{navigator.vibrate?.(e)}catch{}};const O=(()=>{let e=null;let t=null;const n=()=>{if(!T()||document.hidden)return null;if(window.SND?.ctx)return window.SND.ctx;try{if(!e)e=new(window.AudioContext||window.webkitAudioContext);if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const r=e=>{if(t&&t.sampleRate===e.sampleRate)return t;const n=e.createBuffer(1,e.sampleRate,e.sampleRate);const r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return t=n};const i=(e,t,n,r,i,a=`sine`,o=0)=>{const s=e.currentTime+o;const c=e.createOscillator();const l=e.createGain();c.type=a;c.frequency.setValueAtTime(Math.max(20,t),s);if(n!==t)c.frequency.exponentialRampToValueAtTime(Math.max(20,n),s+r);const u=Math.max(5e-4,i*E()*.5);l.gain.setValueAtTime(5e-4,s);l.gain.linearRampToValueAtTime(u,s+Math.min(.015,r*.2));l.gain.exponentialRampToValueAtTime(5e-4,s+r);c.connect(l).connect(window.PUNCH_OUT?PUNCH_OUT(e,`sfx`):e.destination);c.start(s);c.stop(s+r+.02)};const a=(e,t,n,i,a,o=1.2,s=0)=>{const c=e.currentTime+s;const l=e.createBufferSource();const u=e.createBiquadFilter();const d=e.createGain();l.buffer=r(e);u.type=`bandpass`;u.Q.value=o;u.frequency.setValueAtTime(t,c);if(n!==t)u.frequency.exponentialRampToValueAtTime(Math.max(60,n),c+i);const f=Math.max(5e-4,a*E()*.45);d.gain.setValueAtTime(5e-4,c);d.gain.linearRampToValueAtTime(f,c+Math.min(.012,i*.25));d.gain.exponentialRampToValueAtTime(5e-4,c+i);l.connect(u).connect(d).connect(window.PUNCH_OUT?PUNCH_OUT(e,`sfx`):e.destination);l.start(c,Math.random()*.4);l.stop(c+i+.02)};const o=(e,t=.25)=>{try{const n=window.SND?.cur;const r=window.SND?.ctx;if(!n?.g?.gain||!r)return;const i=r.currentTime;const a=typeof e===`number`?e:e?.14:1;n.g.gain.cancelScheduledValues(i);n.g.gain.setTargetAtTime(a,i,t)}catch{}};return{duck:o,heartbeat(e=.3){const t=n();if(!t)return;const r=.34+e*.42;const a=1+e*.22;i(t,84*a,42*a,.11,r,`sine`,0);i(t,118*a,52*a,.09,r*.72,`triangle`,.13)},glassRattle(){const e=n();if(!e)return;i(e,1180,920,.05,.22,`triangle`,0);i(e,1520,1200,.05,.18,`sine`,.06);a(e,2400,1400,.06,.22,2.2,0)},glassOpen(){const e=n();if(!e)return;i(e,880,1480,.09,.22,`triangle`,0);i(e,1760,2120,.11,.16,`sine`,.05)},tick(e=0){const t=n();if(!t)return;const r=920+e%5*90;i(t,r,r*.7,.032,.16,`triangle`,0)},bell(e=false){const t=n();if(!t)return;const r=e?.55:1;const o=784;[[1,.55,1.3],[2.01,.32,.95],[2.76,.24,.72],[4.07,.14,.45],[5.43,.08,.28]].forEach(([n,a,s])=>i(t,o*n,o*n*.996,s*(e?.65:1),a*r,`sine`,0));a(t,4800,2200,.05,.35*r,1.4,0)},dingdong(){const e=n();if(!e)return;i(e,1046.5,1046.5,.28,.32,`sine`,0);i(e,784,784,.46,.34,`sine`,.17)},doorBeep(){const e=n();if(!e)return;i(e,880,880,.07,.24,`square`,0);i(e,880,880,.07,.22,`square`,.12)},chairCreak(){const e=n();if(!e)return;i(e,290,440,.12,.34,`sawtooth`,0);i(e,430,235,.16,.3,`triangle`,.11);a(e,720,420,.22,.28,4.5,.02);i(e,110,62,.14,.36,`sine`,.04)},penDrop(){const e=n();if(!e)return;i(e,2450,1480,.026,.34,`triangle`,0);a(e,3600,1800,.022,.28,3,0);i(e,2720,1780,.022,.22,`triangle`,.12);a(e,3200,2100,.018,.18,3.5,.12);i(e,1960,1620,.016,.12,`sine`,.22);i(e,2120,1720,.014,.09,`sine`,.29);i(e,1840,1520,.012,.07,`sine`,.36)},scrape(){const e=n();if(!e)return;a(e,640,1420,.14,.34,2,0);i(e,210,320,.12,.2,`triangle`,0)},slam(){const e=n();if(!e)return;i(e,160,42,.24,.68,`triangle`,0);a(e,1800,280,.18,.52,.7,0)},fanfare(e=false){const t=n();if(!t)return;const r=e?.5:1;[523.25,659.25,783.99,1046.5].forEach((e,n)=>{i(t,e,e,.28,.24*r,`triangle`,n*.065)})},tear(){const e=n();if(!e)return;a(e,2800,4600,.12,.32,1.5,0)},coin(){const e=n();if(!e)return;i(e,1318.5,1318.5,.06,.24,`triangle`,0);i(e,1760,1760,.18,.24,`triangle`,.06)},swipe(){const e=n();if(!e)return;a(e,1600,3800,.12,.28,1.8,0);i(e,1320,1760,.16,.3,`sine`,.1)},knock(){const e=n();if(!e)return;i(e,240,110,.07,.42,`triangle`,0);i(e,260,120,.07,.38,`triangle`,.15)},pin(){const e=n();if(!e)return;i(e,1560,2240,.06,.28,`triangle`,0);i(e,2093,2093,.18,.24,`sine`,.05)},suspend(){try{if(e&&e.state===`running`)e.suspend()}catch{}}}})();const re=()=>{const e=new Date(n());return`${e.getFullYear()}.${String(e.getMonth()+1).padStart(2,`0`)}.${String(e.getDate()).padStart(2,`0`)}`};function k(){if(window.S)return window.S.power?.keepsakes||{};try{return JSON.parse(localStorage.getItem(t)||`{}`)||{}}catch{return{}}}function ie(e){const n=i[e];if(!n)return null;const r=k(),a=window.EXAM24?.ks?.(e)||n.keepsake;const o=r[e]||{rank:e,id:a.id,name:a.name,place:a.place,desc:a.desc,date:re(),count:0};o.count=(o.count||0)+1;r[e]=o;if(window.S){window.S.power||={seen:{},keepsakes:{}};window.S.power.seen[e]=1;window.S.power.keepsakes=r}if(!window.S)try{localStorage.setItem(t,JSON.stringify(r))}catch{}else try{window.SAVE?.save?.()}catch{}try{(typeof BUS!==`undefined`?BUS:null)?.emit?.(`power:keepsake`,o)}catch{}return o}function ae(){const e=l();const t=d();const n=u();const r=!!(e?.draw&&t);if(r&&n?.weapon&&!n.weapon[te]){n.weapon[te]={w:1,h:1,gx:0,gy:0}}const i={};const a={};let o=false;const s={idle:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:168,y:348,H:332,p:e.IDLE,breath:0})},win:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:168,y:348,H:332,p:e.IDLE,breath:.015})},hit:{w:360,h:360,draw:(t,n)=>e.draw(t,{...n,x:158,y:348,H:320,p:e.at?e.at(`slash`,.48):e.IDLE,breath:0})},peek:{w:160,h:180,draw:(t,n)=>e.draw(t,{...n,wp:te,x:80,y:244,H:246,p:e.IDLE,breath:0})}};function c(){if(!r)return false;const e=d()||t;let n=true;let c=false;for(const t of Object.keys(s)){if(a[t])continue;const r=s[t];const o=i[t]||Object.assign(document.createElement(`canvas`),{width:r.w,height:r.h});i[t]=o;const l=o.getContext(`2d`);l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,r.w,r.h);const u=!!r.draw(l,e);if(u){a[t]=true;c=true}else n=false}o=n;return c}function f(e){if(!r||!e)return;c();e.querySelectorAll(`canvas.pwr-me-cv`).forEach(e=>{const t=e.dataset.pose||`idle`;const n=i[t];if(!n||!a[t])return;const r=e.getContext(`2d`);if(!r)return;r.setTransform(1,0,0,1,0,0);r.clearRect(0,0,e.width,e.height);r.drawImage(n,0,0,e.width,e.height);e.dataset.painted=`1`})}return{hasDoll:r,get ready(){return o},ensure:c,paint:f,svg(e,t,n,i,a,o,s){if(!r){return`<image href="${o.p(s)}" x="${t}" y="${n}" width="${i}" height="${a}"/>`}const c=Math.max(64,Math.round(i*2));const l=Math.max(64,Math.round(a*2));return`<foreignObject class="pwr-fo-hero" x="${t}" y="${n}" width="${i}" height="${a}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="pwr-me-cv" data-pose="${e}" width="${c}" height="${l}" style="width:${i}px;height:${a}px"></canvas></foreignObject>`},html(e,t,n,i,a=104,o=126){if(!r){return`<img class="${t}" src="${n.p(i)}" alt="">`}return`<canvas class="pwr-me-cv ${t}" data-pose="${e}" width="${Math.round(a*2)}" height="${Math.round(o*2)}" aria-hidden="true"></canvas>`}}}function A(e,t){const n=t?.rank?.at?.[e]?.film;if(!n)return null;if(ee(n)){const t=n.sec0/n.sec1;return{beforeLbl:n.from||`승진 전`,beforeVal:`${n.sec0.toFixed(1)}초`,afterLbl:n.to||i[e].rank,afterVal:`${n.sec1.toFixed(1)}초`,gain:t>=1.15?`${t.toFixed(1)}배 빠름`:`-${(n.sec0-n.sec1).toFixed(1)}초`}}if(n.pow0>0&&n.pow1>n.pow0){const t=n.pow1/n.pow0;return{beforeLbl:n.from||`승진 전`,beforeVal:g(n.pow0),afterLbl:n.to||i[e].rank,afterVal:g(n.pow1),gain:`×${t.toFixed(t<10?2:0)}`}}return null}function oe(e,t){const r=a();const l=i[e];const u=!!r;const d={rank:e,inGame:u,isPreview:t,compare:null,rewards:[],cheers:l.cheers,bangLine:l.bangLine,handled:false,totalGold:0,goldBefore:0,goldAfter:0,waitRows:[],target:null,hungBulb:false,hitTotal:(o()?.me?.()?.hits?.basic||3)+2,gatherDur:window.TMD?.numbers?.gather?.for||4,mood0:72,mood1:92,armMult:window.TMD?.numbers?.ARM||1.5,film:r?.rank?.at?.[e]?.film||null,actionApplied:false,applyAction(){},summary(){return{rank:e,inGame:u,handled:d.handled,totalGold:d.totalGold,goldBefore:d.goldBefore,goldAfter:d.goldAfter,compare:d.compare?{...d.compare}:null,rewards:d.rewards.map(e=>({...e})),target:d.target?{...d.target}:null,hungBulb:d.hungBulb,hitTotal:d.hitTotal,gatherDur:d.gatherDur}}};if(!u)return d;if(e===1&&window.TEAMS?.payOf){try{TEAMS.roll?.()}catch{}const e=TEAMS.state?.();const n=Math.max(1,Number(e?.day?.env)||1);const i=TEAMS.payOf(n,Math.max(1,r.r||1))||{gold:0,note:0,post:0,days:n};const a=f();const o=s()?.enhance||[];const c=Array.isArray(r.enh)&&r.enh.length?Math.min(...r.enh):0;const l=o[Math.min(c,Math.max(0,o.length-1))]?.gold||120;const u=Math.max(Math.round((i.gold||0)*5),Math.round((a?.gold||0)*4),Math.round(l*5),6e3);const p=Math.round(i.note||0);const m=Math.round(i.post||0);d.totalGold=u;d.goldBefore=Math.round(r.gold||0);d.goldAfter=d.goldBefore+u;d.bangLine=`두툼한 첫 월급 +${g(u)} 골드가 쏟아진다!!`;d.cheers=`<b>사원님!</b> 첫 월급 +${g(u)} 골드 입금 완료! 장비부터 바꿔 볼까요?`;d.rewards=[{kind:`gold`,label:`첫 월급`,val:`+${g(u)} 골드`}];if(p>0)d.rewards.push({kind:`note`,label:FIXW(`업무 노트`),val:`+${g(p)}`});if(m>0)d.rewards.push({kind:`post`,label:`채용 공고`,val:`+${g(m)}장`});d.compare={beforeLbl:`월급 전 골드`,beforeVal:g(d.goldBefore),afterLbl:`첫 월급 뒤`,afterVal:g(d.goldAfter),gain:`+${g(u)} 골드`};d.applyAction=()=>{if(d.actionApplied||t)return;d.actionApplied=true;r.power||={seen:{},keepsakes:{}};if(!r.power.firstPayDone){const e=Math.round(r.gold||0);let t=null;if(window.TEAMS?.salary&&(TEAMS.state?.()?.day?.env||0)>0){t=TEAMS.salary()}const n=Math.round(r.gold||0)-e;const i=u-n;if(i>0)r.gold+=i;if(TEAMS.state?.()?.day)TEAMS.state().day.env=0;r.power.firstPayDone=1;const a=Math.round(r.gold||0)-e;d.goldBefore=e;d.goldAfter=Math.round(r.gold||0);d.totalGold=a;d.compare={beforeLbl:`월급 전 골드`,beforeVal:g(d.goldBefore),afterLbl:`첫 월급 뒤`,afterVal:g(d.goldAfter),gain:`+${g(a)} 골드`};const o=Math.round(t?.note||p||0);const s=Math.round(t?.post||m||0);d.rewards=[{kind:`gold`,label:`첫 월급`,val:`+${g(a)} 골드`}];if(o>0)d.rewards.push({kind:`note`,label:FIXW(`업무 노트`),val:`+${g(o)}`});if(s>0)d.rewards.push({kind:`post`,label:`채용 공고`,val:`+${g(s)}장`});d.cheers=`<b>사원님!</b> 첫 월급 +${g(a)} 골드 입금 완료! 장비부터 바꿔 볼까요?`;r.power.lastFirst={rank:1,goldBefore:d.goldBefore,goldAfter:d.goldAfter,gold:a,note:o,post:s};h();try{window.SAVE?.save?.()}catch{}}d.handled=true};return d}if(e===2&&window.TEAMS?.waits){let e=TEAMS.waits();if(!e.length){const n=f();const i=!!(n&&r.mach&&!r.mach.ready&&(r.mach.lit||0)<n.bulbs);if(i){if(!t){r.mach.paid=Math.max(r.mach.paid||0,(r.mach.lit||0)+1);m();e=TEAMS.waits();d.hungBulb=e.length>0}else{const t=p()||n.minutes/n.bulbs;const i=Math.max(1e3,Math.round(t*6e4));e=[{id:`__preview__`,kind:`mach`,name:WORD2(`기계 ${n.level}단계 전구 ${(r.mach.lit||0)+1}/${n.bulbs}`),_ms:i,_total:i}]}}}const i=c();const a=window.TMD?.numbers?.approve?.first||120;d.waitRows=e.slice(0,3).map(e=>{const t=e._ms!=null?e._ms:i?.left?i.left(e):Math.max(0,(e.end||0)-n());const r=e._total!=null?e._total:e.total||t||6e4;const o=r>0?Math.max(.08,Math.min(1,1-t/r)):.3;const s=String(e.name||`기다림`);const c=s.replace(/\s+\d+\/\d+$/,``);const l=Math.max(0,t-a*6e4);return{id:e.id,kind:e.kind,name:s,shortName:c,beforeMs:t,beforeText:_(t),afterMs:l,afterText:l<=0?`0초`:_(l),pct:o}});const o=d.waitRows[0]||null;d.target=o;if(o){d.compare={beforeLbl:o.shortName,beforeVal:o.beforeText,afterLbl:`첫 도장 뒤`,afterVal:o.afterText,gain:o.afterMs<=0?`즉시 완료`:`-${v(a)}`};d.cheers=o.afterMs<=0?`<b>대리님!</b> ${y(o.name)} (${y(o.beforeText)})이 한 번에 끝났어요!`:`<b>대리님!</b> ${y(o.name)} 기다림을 ${y(v(a))} 줄였어요!`}else{d.compare=null;d.cheers=`<b>대리님!</b> 첫 도장 축하드려요! 오늘부터 부서 특기로 싸워요!`}d.applyAction=()=>{if(d.actionApplied||t)return;d.actionApplied=true;if(o&&o.id!==`__preview__`&&window.TEAMS?.stamp){const e=TEAMS.state?.();if(e?.day&&(e.day.stamp||0)<1)e.day.stamp=1;const t=TEAMS.stamp(o.id);const i=c();const a=i?.list?.find(e=>e.id===o.id);const s=a?i.left?i.left(a):Math.max(0,a.end-n()):0;const l=s<=0?`0초`:_(s);const u=Math.max(1,Math.round((o.beforeMs-s)/6e4));o.afterMs=s;o.afterText=l;o.stamped=true;d.compare={beforeLbl:o.shortName,beforeVal:o.beforeText,afterLbl:`첫 도장 뒤`,afterVal:l,gain:s<=0?`즉시 완료`:`-${v(u)}`};d.cheers=s<=0?`<b>대리님!</b> ${y(o.name)} (${y(o.beforeText)})이 한 번에 끝났어요!`:`<b>대리님!</b> ${y(o.name)} 기다림이 ${y(o.beforeText)}에서 ${TXT23.ro(y(l))} 줄었어요!`;r.power||={seen:{},keepsakes:{}};r.power.lastFirst={rank:2,id:o.id,name:o.name,beforeMs:o.beforeMs,beforeText:o.beforeText,afterMs:s,afterText:l,stampRes:t,hungBulb:d.hungBulb};h();try{window.SAVE?.save?.()}catch{}}d.handled=true};return d}const ee=A(e,r);if(e===5&&window.TEAMS?.state){const e=Math.max(0,Math.round(TEAMS.state()?.mood??72));const t=window.TMD?.mood?.max||100;d.mood0=e;d.mood1=Math.min(t,e+20)}if(ee){d.compare=ee;return d}if(e===3&&window.TMD?.ranks?.[3]){const e=TMD.ranks[3].seats||2;d.compare={beforeLbl:`혼자 싸울 때`,beforeVal:`1명`,afterLbl:`팀과 함께`,afterVal:`나 + ${e}명`,gain:`팀원 ${e}명`}}else if(e===4){const e=o()?.me?.()?.hits?.basic||0;if(e>0){d.compare={beforeLbl:`한 주 기술`,beforeVal:`6칸`,afterLbl:`본부장`,afterVal:`7칸`,gain:`한 칸 더`}}}else if(e===5&&window.TEAMS?.state){d.compare={beforeLbl:`현재 분위기`,beforeVal:`${d.mood0}%`,afterLbl:`회식 뒤`,afterVal:`${d.mood1}%`,gain:`분위기 +${d.mood1-d.mood0}`}}else if(e===6&&window.TMD?.ranks?.[6]){const e=TMD.ranks[5]?.seats||3;const t=TMD.ranks[6].seats||5;const n=TMD.numbers?.meetAll?.stop||1.2;d.compare={beforeLbl:`금요일 아침`,beforeVal:`조금 회복`,afterLbl:`부회장`,afterVal:`체력 가득`,gain:`푹 쉬고 출근`}}else if(e===7&&window.TMD?.numbers?.ARM){d.compare={beforeLbl:`한 주 첫 기술`,beforeVal:`A등급`,afterLbl:`회장`,afterVal:`S등급`,gain:`금빛 명찰`}}return d}const j={rays(e=`#ff9d2b`,t=`#ffd94d`){let n=``;for(let r=0;r<12;r++){const i=r*30*Math.PI/180;const a=(r*30+16)*Math.PI/180;const o=310+Math.cos(i)*310,s=310+Math.sin(i)*310;const c=310+Math.cos(a)*310,l=310+Math.sin(a)*310;n+=`<path d="M310 310L${o.toFixed(1)} ${s.toFixed(1)}L${c.toFixed(1)} ${l.toFixed(1)}Z" fill="${r%2?t:e}" opacity="${r%2?`0.32`:`0.45`}"/>`}return`<svg viewBox="0 0 620 620" width="620" height="620" aria-hidden="true">${n}<circle cx="310" cy="310" r="118" fill="${t}" opacity="0.24"/><circle cx="310" cy="310" r="76" fill="#ffffff" opacity="0.28"/></svg>`},glassDome(t=false){return`<svg viewBox="0 0 190 176" width="190" height="176" aria-hidden="true">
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
        ${n.third?a(n.third,86,29,32,44):``}${a(n.p(`mate.webp`),14,40,38,51)}${a(n.r5(`dev.webp`),78,40,38,51)}${r?r.svg(`win`,42,30,48,62,n,`hero-win.webp`):a(n.p(`hero-win.webp`),42,30,48,62)}
        <text x="65" y="110" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:14px;font-weight:700">첫 우리 팀</text></g>`);if(t===5)return o(`<rect x="14" y="6" width="102" height="118" rx="7" fill="#c8894c" stroke="${e}" stroke-width="4"/><rect x="24" y="16" width="82" height="98" fill="#fff4d8" stroke="${e}" stroke-width="3"/>
        <path d="M36 22H94V100L88 106L82 100L76 106L70 100L64 106L58 100L52 106L46 100L40 106L36 101Z" fill="#ffffff" stroke="${e}" stroke-width="2.6" stroke-linejoin="round"/>
        <text x="65" y="42" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">첫 회식</text>
        <path d="M43 52H70M78 52H87M43 62H66M78 62H87" stroke="#b2a094" stroke-width="4"/><path d="M42 72H88" stroke="${e}" stroke-width="2.4" stroke-dasharray="4 3"/>
        <rect x="46" y="78" width="38" height="17" rx="4" fill="none" stroke="#f2574c" stroke-width="3"/><text x="65" y="91" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:12px;font-weight:700">제가 쏨</text>`);if(t===6)return o(`<rect x="16" y="12" width="98" height="114" rx="8" fill="#62463c" stroke="${e}" stroke-width="4"/><rect x="25" y="26" width="80" height="92" rx="3" fill="#ffffff" stroke="${e}" stroke-width="2.6"/>
        <rect x="45" y="5" width="40" height="18" rx="6" fill="#ffd94d" stroke="${e}" stroke-width="3.4"/>
        <text x="65" y="46" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">회의록</text>
        ${[0,1,2,3,4].map(e=>`<path d="M34 ${60+e*12}H52" stroke="#cbbfb7" stroke-width="4"/><path d="M60 ${62+e*12}q5 -9 9 -1t9 -2t8 0t8 -3" fill="none" stroke="${[`#138370`,`#62463c`,`#d96d10`,`#b92f2c`,`#1d6fb8`][e]}" stroke-width="3" stroke-linecap="round"/>`).join(``)}`);const s=window.FLAG24?.story39!==false&&window.EXAM24?.ks?.(t)?.art;return`<img src="${s||(t===4?n.p(window.FLAG24?.artfix39!==false?`k-bell39.webp`:`k-bell.webp`):n.p(i[t].art))}" alt="">`},prop(t,n,r,i){if(t===1){const t=36+n*148;const r=n*26;const a=i?.totalGold>0?`+${g(i.totalGold)} 골드`:`첫 월급!`;const o=n>.06?Math.min(1,(n-.06)/.24):0;const s=74-n*46;const c=.72+n*.3;const l=Math.min(204,Math.max(122,a.length*14+34));return`<svg viewBox="0 0 220 210" width="220" height="210" aria-hidden="true">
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
        
        <rect width="390" height="780" fill="#bfe5f3"/>
        <image href="${i.r5(`sky-bg.svg`)}" x="0" y="0" width="390" height="520" preserveAspectRatio="xMidYMin slice" opacity="0.95"/>
        <path d="M12 114h66a11 11 0 0 0-4-20a17 17 0 0 0-32-4a14 14 0 0 0-30 24Z" fill="#ffffff" stroke="${e}" stroke-width="2.4"/>
        <path d="M302 96h72a11 11 0 0 0-4-20a18 18 0 0 0-36-5a14 14 0 0 0-32 25Z" fill="#ffffff" stroke="${e}" stroke-width="2.4"/>

        
        <path d="M138 128V114M252 128V114" stroke="${e}" stroke-width="6"/>
        <rect x="116" y="84" width="158" height="34" rx="9" fill="#fff4d8" stroke="${e}" stroke-width="3.2"/>
        <rect x="120" y="87" width="150" height="7" rx="3.5" fill="#ffffff"/>
        <text x="195" y="108" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:18px;font-weight:700">우리 회사 본사</text>
        <rect x="12" y="124" width="366" height="10" rx="4" fill="#fbf7ef" stroke="${e}" stroke-width="3.5"/>

        
        <rect x="14" y="132" width="362" height="560" rx="8" fill="#342520" stroke="${e}" stroke-width="4.5"/>

        
        ${p.map(m).join(``)}

        
        <rect x="262" y="156" width="96" height="44" rx="5" fill="#ffe1b0" stroke="${e}" stroke-width="2.4"/>
        <rect x="264" y="182" width="92" height="16" fill="#ffbe76"/>
        <path d="M310 156V200M262 178H358" stroke="${e}" stroke-width="2"/>
        <rect x="26" y="246" width="114" height="8" rx="4" fill="#f2574c" stroke="${e}" stroke-width="1.8"/>
        <image href="${i.r5(`desk.webp`)}" x="26" y="212" width="66" height="42"/>
        <image href="${i.r5(`mon.webp`)}" x="34" y="190" width="36" height="32"/>
        <image href="${i.r5(`plant1.webp`)}" x="328" y="204" width="38" height="48"/>
        <rect x="252" y="206" width="44" height="24" rx="4" fill="#c98a52" stroke="${e}" stroke-width="2"/>
        <image href="${i.r5(`ic-trophy.webp`)}" x="260" y="208" width="24" height="20"/>
        
        <circle cx="118" cy="216" r="${16+t*7}" fill="none" stroke="#ff9d2b" stroke-width="4" opacity="${Math.max(.22,.9-r*.45)}"/>
        <circle cx="118" cy="216" r="${28+t*10}" fill="none" stroke="#ffd94d" stroke-width="3" opacity="${Math.max(.16,.72-r*.45)}"/>
        <image href="${i.p(window.FLAG24?.artfix39!==false?`k-bell39.webp`:`k-bell.webp`)}" x="96" y="194" width="42" height="42"/>
        ${a?a.svg(`idle`,48,178,68,76,i,`hero.webp`):`<image href="${i.p(`hero.webp`)}" x="48" y="178" width="68" height="76"/>`}
        ${this.runnerSprite(i.r5(`m8.webp`),d(314),254,48,66,-1,n,.4)}

        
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

        
        <rect x="148" y="136" width="94" height="546" fill="#d9eef7" stroke="${e}" stroke-width="3.5"/>
        <rect x="150" y="136" width="38" height="546" fill="#eef9fd" opacity="0.55"/>
        <path d="M195 136V682" stroke="#816c5e" stroke-width="2" stroke-dasharray="7 6"/>
        <path d="M158 148V676M232 148V676" stroke="#9ec6d8" stroke-width="1.6" stroke-dasharray="2 18"/>

        
        <g transform="translate(150 ${s.toFixed(1)})">
          
          <rect x="0" y="0" width="90" height="98" rx="8" fill="#ffd94d" stroke="${e}" stroke-width="3.5"/>
          
          <rect x="5" y="4" width="80" height="15" rx="4" fill="${e}"/>
          <text x="45" y="15" text-anchor="middle" fill="${c?`#ff9184`:`#ffd94d`}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${r>.88?`20F 띵동!`:c?`삐- 정원 주의!`:`▲ ${f}F 직행`}</text>
          
          <rect x="5" y="21" width="80" height="71" rx="5" fill="#fff8e8" stroke="${e}" stroke-width="2"/>
          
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
          
          ${c?`
            <g transform="translate(94 82) rotate(-14)">
              <image href="${i.r5(`m6.webp`)}" x="-24" y="-62" width="50" height="66"/>
            </g>
            
            <path d="M74 34L66 28M76 46L66 46M74 58L66 64" stroke="#f2574c" stroke-width="3" stroke-linecap="round"/>
            <path d="M116 24C120 30 120 35 116 35C112 35 112 30 116 24Z" fill="#74e0c8" stroke="${e}" stroke-width="1.8"/>
            <g transform="translate(45 -18)">
              <rect x="-58" y="-14" width="116" height="27" rx="10" fill="#fff4d8" stroke="${e}" stroke-width="2.6"/>
              <text x="0" y="5" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">문 좀! 끼었어요!!</text>
            </g>
          `:``}
        </g>

        
        <rect x="0" y="692" width="390" height="88" fill="#74d6a6"/>
        <path d="M0 692H390" stroke="${e}" stroke-width="4"/>
        <rect x="150" y="684" width="90" height="12" rx="3" fill="#fbf7ef" stroke="${e}" stroke-width="2.6"/>
        <rect x="136" y="694" width="118" height="10" rx="3" fill="#f6ecd7" stroke="${e}" stroke-width="2.6"/>
        <image href="${i.r5(`mailbox.svg`)}" x="340" y="656" width="38" height="46"/>
      </svg>`},conference(t,n,r,i){const a=t===`empty`?Math.min(1,n*1.4):1;const o=t!==`empty`;const s=t===`sit`||t===`silence`||t===`start`;const c=t===`silence`;const l=t===`start`;const u=[356,450,544,638];const d=[`m1.webp`,`m3.webp`,`dev.webp`,`m2.webp`];const f=[`m4.webp`,`m5.webp`,`m8.webp`,`lead.webp`];const p=(i,o,c,l,u)=>{const d=a>u*.16;if(!d)return``;const f=Math.min(1,(a-u*.16)/.25);const p=(1-f)*l*78;const m=s?l*12:0;const h=s?-6:0;const g=l<0?1:-1;return`<g transform="translate(${(i+p).toFixed(1)} ${(o+h).toFixed(1)})">
          
          <rect x="${l<0?-40:12}" y="-42" width="28" height="62" rx="10" fill="#62463c" stroke="${e}" stroke-width="3.2"/>
          <rect x="${l<0?-34:18}" y="-34" width="16" height="44" rx="6" fill="#855f51"/>
          
          <g transform="rotate(${m}) scale(${g} 1)">
            <image href="${r.r5(c)}" x="-36" y="-58" width="72" height="84" preserveAspectRatio="xMidYMax meet"/>
          </g>
          ${t===`sit`&&n>=.45?`
            
            <g transform="translate(${l<0?30:-30} -60)">
              <circle cx="0" cy="0" r="13" fill="#ffd94d" stroke="${e}" stroke-width="2.5"/>
              <text x="0" y="5" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-fb);font-size:15px;font-weight:700">!!</text>
            </g>
          `:t===`sit`?`
            <path d="M${l<0?22:-22} -54L${l<0?33:-33} -63M${l<0?27:-27} -42L${l<0?38:-38} -44" stroke="#ff9d2b" stroke-width="3.5" stroke-linecap="round"/>
          `:``}
        </g>`};const m=o?248:180;const h=t===`sit`?Math.sin(Math.min(1,n)*Math.PI)*5:0;const g=t===`sit`?Math.sin(n*Math.PI*2)*2.5:0;const _=148+Math.min(1,n)*56;const v=398+Math.sin(Math.min(1,n)*Math.PI*3)*(n<.35?-10:-2);const y=-18+Math.min(1,n)*140;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        
        <rect width="390" height="780" fill="#fbf6ea"/>
        <rect x="0" y="0" width="390" height="74" fill="#f0e4c9"/>
        <rect x="18" y="68" width="354" height="148" rx="10" fill="#ffe1b0" stroke="${e}" stroke-width="4"/>
        <rect x="20" y="148" width="350" height="66" fill="#ffbe76"/>
        <path d="M32 214V160H64V214M74 214V136H112V214M124 214V168H154V214M236 214V152H272V214M282 214V132H324V214M334 214V168H360V214" fill="#816c5e" stroke="${e}" stroke-width="2.5"/>
        <path d="M136 68V216M254 68V216" stroke="${e}" stroke-width="3.5"/>

        
        <rect x="0" y="216" width="390" height="564" fill="#f6ecd7"/>
        <path d="M0 216H390" stroke="${e}" stroke-width="4"/>
        <path d="M0 326H390M0 446H390M0 566H390M0 686H390" stroke="#efdebc" stroke-width="2"/>
        
        <image href="${r.r5(`plant1.webp`)}" x="10" y="168" width="54" height="68"/>
        <image href="${r.r5(`plant2.webp`)}" x="326" y="168" width="54" height="68"/>

        
        <ellipse cx="195" cy="242" rx="${o?98:74}" ry="${o?48:34}" fill="#ffd94d" opacity="${l?`0.68`:o?`0.52`:`0.38`}"/>
        ${l?`<path d="M195 104L222 184L296 146L252 216L324 242L252 268L296 334L222 296L195 362L168 296L94 334L138 268L66 242L138 216L94 146L168 184Z" fill="#ffd94d" opacity="0.48" stroke="#ff9d2b" stroke-width="3"/>`:``}

        
        <g transform="translate(195 ${(242+h*.4).toFixed(1)}) rotate(${g.toFixed(1)})">
          <rect x="-46" y="-80" width="92" height="96" rx="18" fill="#62463c" stroke="${e}" stroke-width="4.5"/>
          <rect x="-35" y="-68" width="70" height="68" rx="11" fill="#855f51"/>
          <rect x="-26" y="-62" width="52" height="10" rx="5" fill="#ffd94d" stroke="${e}" stroke-width="2.2"/>
          <rect x="-58" y="-22" width="16" height="44" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
          <rect x="42" y="-22" width="16" height="44" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.5"/>
        </g>

        
        <g transform="translate(195 ${(m+h).toFixed(1)})" style="opacity:${o?1:0}">
          ${i?i.svg(l?`win`:`idle`,-74,-124,148,158,r,l?`hero-win.webp`:`hero.webp`):`<image href="${r.p(l?`hero-win.webp`:`hero.webp`)}" x="-74" y="-124" width="148" height="158"/>`}
        </g>

        
        ${t===`sit`?WORD2(`
          <g transform="translate(292 184) rotate(8)">
            <rect x="-44" y="-20" width="88" height="38" rx="12" fill="#fff4d8" stroke="${e}" stroke-width="3.5"/>
            <text x="0" y="7" text-anchor="middle" fill="#f2574c" style="font-family:var(--pwr-ft);font-size:22px">삐걱—</text>
          </g>
          <path d="M254 202L272 192M256 218L276 216" stroke="#f2574c" stroke-width="3.5" stroke-linecap="round"/>
        `):``}

        
        <rect x="92" y="276" width="206" height="428" rx="22" fill="#c8894c" stroke="${e}" stroke-width="5"/>
        <rect x="104" y="288" width="182" height="396" rx="14" fill="#d99f62"/>
        
        <rect x="136" y="294" width="118" height="30" rx="7" fill="#62463c" stroke="${e}" stroke-width="3.2"/>
        <text x="195" y="315" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:16px;font-weight:700">본 부 장</text>
        <image href="${r.p(window.FLAG24?.artfix39!==false?`k-bell39.webp`:`k-bell.webp`)}" x="252" y="286" width="38" height="38"/>

        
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
        
        <rect width="390" height="780" fill="#c3e3ec"/>
        <rect x="0" y="0" width="390" height="204" fill="#f0e4c9"/>
        <image href="${u}" x="0" y="152" width="390" height="517" preserveAspectRatio="xMidYMid slice"/>
        
        <rect x="0" y="666" width="390" height="114" fill="#c3e3ec"/>
        <path d="M0 722H390" stroke="#a3ccd9" stroke-width="2.5"/>
        <g transform="translate(0 84)">

        
        <ellipse cx="274" cy="518" rx="106" ry="68" fill="#ffd94d" fill-opacity="0.44" stroke="#ff9d2b" stroke-width="5" stroke-dasharray="14 8"/>

        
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

        
        <g transform="translate(${t===`hit`?116:92} 508) rotate(${t===`hit`?6:0})">
          <ellipse cx="0" cy="76" rx="64" ry="16" fill="#342520" opacity="0.24"/>
          ${i?i.svg(t===`fly`?`win`:t===`hit`?`hit`:`idle`,-96,-128,192,206,r,t===`fly`?`hero-win.webp`:`hero.webp`):`<image href="${r.p(t===`fly`?`hero-win.webp`:`hero.webp`)}" x="-96" y="-128" width="192" height="206"/>`}
        </g>

        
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
      </svg>`},rank2Story(t,n,r,i){const a=t>.38;const o=r?.waitRows?.length?r.waitRows:[{name:`첫 서류`,beforeText:`도장 기다리는 중`,afterMs:0,afterText:``,pct:.35,paper:1}];const s=o.length===1?[300]:o.length===2?[250,360]:[210,310,410];return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        ${o.map((t,n)=>{const r=n===0;const i=a&&r;const c=i?6:0;const l=i?-3:0;const u=o.length===1?92:68;const d=Math.round(88*(t.pct||.35));const f=t.paper?`도장 꾹!`:t.afterMs<=0?`즉시 완료! 0초`:`단축 완료! ${t.afterText} 남음`;return`<g transform="translate(195 ${s[n]+c}) rotate(${l})">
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
        <text x="195" y="162" text-anchor="middle" fill="#ffd94d" style="font-family:var(--pwr-fb);font-size:17px;font-weight:700">3층 · 우리 팀</text>
        <g transform="translate(-29 -73) scale(1.15)">
        <g transform="translate(${o.toFixed(1)} 478)">
          <image href="${n.p(`mate.webp`)}" x="-52" y="-76" width="104" height="122"/>
        </g>
        <g transform="translate(195 490)">
          ${i?i.svg(`win`,-66,-92,132,142,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="-66" y="-92" width="132" height="142"/>`}
        </g>
        <g transform="translate(${s.toFixed(1)} 482)">
          <image href="${n.r5(`dev.webp`)}" x="-52" y="-76" width="104" height="122"/>
        </g>${n.third?`<image href="${n.third}" x="${(s-94).toFixed(1)}" y="486" width="88" height="104"/>`:``}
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
      </svg>`},rank7Battle(t,n,r,i){const a=t>.52;const o=`오른팔`;return`<svg class="pwr-scene-svg" viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${this.officeBg(n)}
        <g transform="translate(0 88)">
        ${i?i.svg(`win`,16,384,132,144,n,`hero-win.webp`):`<image href="${n.p(`hero-win.webp`)}" x="16" y="384" width="132" height="144"/>`}
        <image href="${n.p(`mate.webp`)}" x="112" y="346" width="136" height="164"/>
        <g transform="translate(180 462)"><rect x="-30" y="-12" width="60" height="24" rx="7" fill="#ffd94d" stroke="${e}" stroke-width="3"/><text x="0" y="5" text-anchor="middle" fill="${e}" style="font-family:var(--pwr-fb);font-size:13px;font-weight:700">${o}</text></g>
        <g transform="translate(${a?364:296} ${a?326:464}) rotate(${a?48:0})">
          <image href="${n.p(`boss-sv.webp`)}" x="-60" y="-76" width="120" height="128"/>
        </g>
        </g>
      </svg>`}};let M=null;function se(e,t=18){if(w())return;const n=[`#ff9d2b`,`#ffd94d`,`#2cc0a2`,`#f2574c`,`#ffffff`];let r=``;for(let e=0;e<t;e++){const t=(e*37+11)%94+3;const i=9+e%3*4;const a=11+(e+1)%3*4;const o=(e%2?1:-1)*(18+e*13%52);const s=(e%2?1:-1)*(240+e*33);const c=(1.35+e%5*.22).toFixed(2);const l=(e%7*.06).toFixed(2);r+=`<i class="pwr-bit" style="left:${t}%;width:${i}px;height:${a}px;background:${n[e%n.length]};--dx:${o}px;--rot:${s}deg;--d:${c}s;--dl:${l}s"></i>`}e.innerHTML=r}function ce(e){if(!e)return;const t=document.body?.offsetHeight||0;const n=window.innerHeight||999;const r=t>200?Math.min(t,n):n;e.classList.toggle(`pwr-sm`,r<=720);e.classList.toggle(`pwr-lg`,r>=880)}function N(f,F={}){f=Math.max(1,Math.min(7,Number(f)||4));if(M)return M;if(typeof F.seekSec!==`number`&&!F.immediate&&n()-r<320)return null;const $=i[f];const s=window.AF39B?.art?.(f,ne(F))||ne(F);const c=typeof F.seekSec===`number`||!!F.preview;const l=ae();const u=oe(f,c);const d=w();const t=Math.max(1,Math.min(5,Number(F.speed)||1));const p=t>1?Math.min(2.4,1+(t-1)*.35):1;const m=n();const h={orange:[`#ff9d2b`,`#ffd94d`],mint:[`#2cc0a2`,`#74e0c8`],coral:[`#f2574c`,`#ffd94d`],gold:[`#ffd94d`,`#ff9d2b`]}[$.tone]||[`#ff9d2b`,`#ffd94d`];const _=document.createElement(`div`);_.className=`pwr-ov full ${d?`pwr-calm`:``}`;_.setAttribute(`role`,`dialog`);_.setAttribute(`aria-modal`,`true`);_.setAttribute(`aria-label`,`${$.rank} ${$.title}`);_.dataset.rank=String(f);_.dataset.beat=`2`;_.innerHTML=`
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
            <span class="pwr-rank-pill"><em>${$.rank}</em> 첫날 · ${$.title}</span>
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
                <div class="pwr-impact-sub">본부장님의 첫 회의, 안건은 퇴근!</div>
              </div>
            `}else{I.html=`
              <div class="pwr-impact-wrap">
                <div class="pwr-impact-stamp pwr-tone-mint">${u.hitTotal}명 동시 정리!</div>
              </div>
              <div class="pwr-bub pwr-tone-mint" style="left:50%;bottom:4%;transform:translateX(-50%)">모여든 적들이 의자째 날아갔다!</div>
            `}return}Q();return}if(e<3.55){const t=(e-1.15)/2.4;if(G!==`story`){G=`story`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);E.innerHTML=``;if(!z){if(f===1)O.coin();else if(f===2)O.slam();else if(f===3)O.glassOpen();else if(f===5)O.fanfare(true);else if(f===6)O.scrape();else O.pin()}}if(f===1){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank1Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">첫 월급 소식에 가족 단체방 폭발!</div>`}else if(f===2){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank2Story(t,s,u,l)}</div>`;const e=u.target;const n=e?t>.38?e.afterMs<=0?`${y(e.shortName)} 기다림 즉시 완료!`:`${y(e.shortName)} ${TXT23.ro(y(e.afterText))} 단축!`:`${y(e.name)} · ${y(e.beforeText)} 남음`:t>.38?`대리 도장이 쾅!`:`첫 서류가 도착했어요`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${n}</div>`}else if(f===3){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank3Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">${t>.55?`"팀장님! 오늘부터 한 팀입니다!"`:`첫 팀원들이 걸어 들어온다!`}</div>`}else if(f===5){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank5Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${t>.5?`간식이 하늘에서 내려온다!`:`"와아아!! 사장님 최고!!"`}</div>`}else if(f===6){L.html=`<div class="pwr-cut-wrap">${j.rank6Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-bub-big" style="left:50%;top:0;transform:translateX(-50%)">${t>.25?`다섯 명이 한 번에 일어섰다!`:`88층 대회의실 · 전원 착석`}</div>`}else if(f===7){L.html=`<div class="pwr-cut-wrap">${j.rank7Story(t,s,u,l)}</div>`;I.html=`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">${t>=.5?`첫날의 나 같은 신입에게 먼저 악수`:`금빛 오른팔 명찰이 반짝!`}</div>`}return}if(e<5.75){const t=(e-3.55)/2.2;if(G!==`battle`){G=`battle`;k.classList.remove(`pwr-is-on`);T.classList.remove(`pwr-is-on`);if(!z)O.slam();rt(6,200);D(40)}if(t>.65&&G===`battle`){G=`battle-fin`;if(!z)O.fanfare(false);se(E,14)}if(f===1){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank1Battle(t,s,u,l)}</div>`;const e=u.film;const n=ee(e)?`같은 적 ${e.sec0.toFixed(1)}초 → ${e.sec1.toFixed(1)}초!`:e&&e.pow0>0&&e.pow1>e.pow0?`전투력 ${g(e.pow0)} → ${g(e.pow1)}!`:`사원 첫 출근, 가볍게 출발!`;I.html=t>.35?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp pwr-tone-mint">사원 첫 일격!</div></div>`:`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">${n}</div>`}else if(f===2){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank2Battle(t,s,u,l)}</div>`;I.html=t>.36?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">확인 완료!</div></div>`:`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">첫 도장, 바로 찍어 볼까!</div>`}else if(f===3){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank3Battle(t,s,u,l)}</div>`;I.html=t>.35?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp pwr-tone-mint">3인 합동 공격!</div></div>`:`<div class="pwr-bub pwr-tone-mint" style="left:50%;top:0;transform:translateX(-50%)">팀원들과 합동 공격 시작!</div>`}else if(f===5){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank5Battle(t,s,u,l)}</div>`;I.html=`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">분위기 최고!</div></div>`}else if(f===6){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank6Battle(t,s,u,l)}</div>`;I.html=t>=.42?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">5인 동시 일격!</div></div>`:`<div class="pwr-bub pwr-bub-big" style="left:50%;top:0;transform:translateX(-50%)">하늘에서 대형 회의 탁자가...!</div>`}else if(f===7){L.html=`<div class="pwr-cut-wrap pwr-bg-office">${j.rank7Battle(t,s,u,l)}</div>`;I.html=t>.52?`<div class="pwr-impact-wrap"><div class="pwr-impact-stamp">한 방에 퇴근!</div></div>`:`<div class="pwr-bub pwr-tone-orange" style="left:50%;top:0;transform:translateX(-50%)">오른팔이 한발 먼저 나선다!</div>`}return}Q()}function Q(){if(V===5)return;V=5;H=0;_.dataset.beat=`5`;u.applyAction();K=ie(f);O.duck(1,.35);if(!z)O.fanfare(false);b.style.transform=`scale(1)`;T.classList.add(`pwr-is-on`);k.classList.add(`pwr-is-on`,`pwr-banner-compact`);k.querySelector(`.pwr-duo`).textContent=window.AF39B?.say?.(f,`fin`)||$.finTitle||`첫 ${$.title} 완료!`;k.querySelector(`.pwr-plate-sub`).textContent=`${$.rank}의 새 힘을 내 손으로 써 봤어요`;I.html=``;N.innerHTML=``;P.style.display=`none`;P.removeAttribute(`data-x`);L.html=`<div class="pwr-cut-wrap" style="background:transparent"></div>`;const t=window.GR?.badge?window.GR.badge($.gradeIdx,{pill:true}):``;const n=u.rewards?.length?`<div class="pwr-fin-rewards">${u.rewards.map(e=>`<span class="pwr-rw-chip ${e.kind===`gold`?`pwr-rw-gold`:``}"><span>${y(e.label)}</span><b>${y(e.val)}</b></span>`).join(``)}</div>`:``;const r=u.compare;const i=r?`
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
            <span class="pwr-fin-obj">${window.TG39?.keep?.(f)||j.keepArt(f,s,l)}</span>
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
              ${window.AF39B?.faces?.(f)||`<img src="${s.r5(`f1.webp`)}" alt=""><img src="${s.r5(`lead-face.webp`)}" alt="">`}
            </div>
            <p>${window.AF39B?.say?.(f,`cheers`)||u.cheers||$.cheers}</p>
          </div>
          <button type="button" class="pwr-cta ${$.tone===`mint`?`pwr-tone-mint`:``}" data-pw-done="1" data-x="1">${window.AF39B?.say?.(f,`cta`)||$.cta}</button>
        </div>
      `;te.appendChild(a);l.paint(a);a.querySelector(`[data-pw-done]`).addEventListener(`click`,()=>tn(false))}function tn(e){if(R)return;R=true;r=n();cancelAnimationFrame(le);window.removeEventListener(`resize`,nn);document.removeEventListener(`visibilitychange`,on);window.removeEventListener(`pointermove`,rn);window.removeEventListener(`pointerup`,an);window.removeEventListener(`pointercancel`,an);O.duck(1,.25);if(!K)K=ie(f);for(const e of v){if(e&&e.isConnected)e.inert=false}v.length=0;_.remove();if(M===ln)M=null;try{(typeof BUS!==`undefined`?BUS:null)?.emit?.(`power:first`,f,K)}catch{}try{F.onDone?.({rank:f,skipped:!!e,keepsake:K,handled:!!u.handled,live:u.summary()})}catch{}}const nn=()=>ce(_);const o=e=>{if(R||V>3)return;if(e.target.closest(`[data-pw-skip]`))return;U=true;V=3;_.dataset.beat=`3`;ue=e.clientX||0;if(X)X.textContent=`두근두근...!`;O.heartbeat(.45);D(18);if(Y){Y.classList.remove(`pwr-beat`);void Y.offsetWidth;Y.classList.add(`pwr-beat`)}};const rn=e=>{if(!U||V!==3)return;if($.gesture===`drag`){const t=Math.abs((e.clientX||0)-ue);if(t>8){W=Math.max(W,Math.min(1,t/170));Z();if(W>=1)ut()}}};const an=()=>{if(!U||V!==3)return;U=false;if(W>=.94){W=1;Z();ut()}else{V=2;_.dataset.beat=`2`;if(X)X.textContent=`앗, 다시 꾹!`}};te.addEventListener(`pointerdown`,o);window.addEventListener(`resize`,nn);window.addEventListener(`pointermove`,rn);window.addEventListener(`pointerup`,an);window.addEventListener(`pointercancel`,an);P.addEventListener(`click`,e=>{e.stopPropagation();if(!z&&!F.immediate&&n()-m<320)return;if(V<5)Q();else tn(true)});const on=()=>{if(document.hidden){U=false;O.suspend()}else{B=performance.now()}};document.addEventListener(`visibilitychange`,on);function sn(e){if(R||!_.isConnected){if(!R)tn(true);return}le=requestAnimationFrame(sn);if(l.hasDoll&&!l.ready){if(l.ensure())l.paint(_)}if(document.hidden||c){B=e;return}const t=B?Math.min(.05,Math.max(0,(e-B)/1e3)):.016;B=e;if(V===2||V===3){H+=t;const e=.92-W*.62;de+=t;if(de>=e){de=0;O.heartbeat(.25+W*.75);if(U)D(14+Math.round(W*18));if(Y&&!d){Y.classList.remove(`pwr-beat`);void Y.offsetWidth;Y.classList.add(`pwr-beat`)}}if(U){W=Math.min(1,W+t/$.holdSec);Z();if(W>=1)ut()}else if(W>0){W=Math.max(0,W-t*2.6);Z()}}else if(V===4){H+=t*p;et+=t;if(et>=.03){et=0;en(H)}}}lt();const cn=f===4?7.75:5.75;const ln={el:_,skip:()=>{if(!R){if(V<5)Q();else tn(true)}},close:()=>tn(true),seek(e){if(R)return;z=true;_.classList.add(`pwr-instant`);re.style.opacity=`0`;try{if(e<.75){if(V!==2)lt();U=false;W=0;if(e>=.25)J?.classList.add(`pwr-is-open`);else J?.classList.remove(`pwr-is-open`);Z();return}if(e<2.25){if(V>3)lt();J?.classList.add(`pwr-is-open`);V=3;_.dataset.beat=`3`;U=true;W=Math.min(1,(e-.75)/1.5);if(X)X.textContent=`두근두근...!`;Z();return}if(e<2.25+cn){if(V!==4){ut();_.querySelector(`.pwr-fin`)?.remove();P.style.display=``;P.setAttribute(`data-x`,`1`)}H=e-2.25;G=``;en(H);return}Q()}finally{z=false}},get beat(){return V},get holdProg(){return W},get duration(){return 2.25+cn},get live(){return u.summary()}};M=ln;if(typeof F.seekSec===`number`)ln.seek(F.seekSec);B=performance.now();le=requestAnimationFrame(sn);return ln}const P=new WeakMap;function F(e){document.querySelectorAll(`.pwr-cov-tip`).forEach(e=>e.remove());const t=document.createElement(`div`);t.className=`pwr-cov-tip`;t.innerHTML=e;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}function I(t,n,r,a={}){if(!t)return null;n=Math.max(1,Math.min(7,Number(n)||4));const o=i[n];const s=Math.max(0,Math.min(100,Number(r)||0));let c=P.get(t);if(s<=0){if(c&&c.isConnected){c.classList.add(`pwr-cov-open`);O.glassOpen();setTimeout(()=>c.remove(),380)}P.delete(t);t.classList.remove(`pwr-cov-host`);return null}const l=s<=10;t.classList.add(`pwr-cov-host`);if(!c||!c.isConnected){c=document.createElement(`div`);c.className=`pwr-cov`;c.setAttribute(`role`,`button`);c.setAttribute(`tabindex`,`0`);t.appendChild(c);P.set(t,c);c.addEventListener(`click`,e=>{e.stopPropagation();e.preventDefault();const t=Number(c.dataset.rem||s);const r=Number(c.dataset.rank||n);const a=i[r]||o;const l=t<=10;c.classList.remove(`pwr-cov-rattle`);void c.offsetWidth;c.classList.add(`pwr-cov-rattle`);O.glassRattle();D(22);if(l&&typeof c._onBorrow===`function`){F(`유리 덮개에 금이 갔어요! <b>${a.title}</b> 한 번 빌려 써 보기!`);c._onBorrow(r)}else if(l){F(`유리 덮개에 금이 갔어요! <b>${a.rank}</b>까지 ${Math.ceil(t)}% · 미리 써 볼 수 있어요`)}else{F(`<b>${a.rank}</b>${TXT23.pick(a.rank,`이`,`가`)} 되면 눌러요 · 실적 <b>${Math.ceil(t)}%</b> 남음`)}})}c._onBorrow=a.onBorrow;c.dataset.rem=String(s);c.dataset.rank=String(n);c.classList.toggle(`pwr-cov-cracked`,l);const u=(t.offsetWidth||99)<84;const d=l?u?`미리쓰기`:`미리 써 보기!`:u?o.rank:`${o.rank} · ${Math.ceil(s)}% 남음`;c.innerHTML=`
      ${l?`<svg class="pwr-cov-crack" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M84 4L66 28L76 42L52 72M66 28L44 34" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M84 4L66 28L76 42L52 72M66 28L44 34" fill="none" stroke="${e}" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`:``}
      <span class="pwr-cov-tag">${d}</span>
    `;return c}function L(e,t={}){e=Math.max(1,Math.min(7,Number(e)||4));const n=i[e];const r=!!t.auto;const a=ne(t);if(!r){if(e===4)O.bell(true);else if(e===1)O.coin();else if(e===2)O.slam();else if(e===5)O.swipe();else if(e===7)O.pin();else O.fanfare(true);D(24)}else{if(e===4)O.bell(true)}const o=document.createElement(`div`);o.className=`pwr-quick ${r?`pwr-quick-auto`:``} ${w()?`pwr-calm`:``}`;o.innerHTML=`
      ${r?``:`<div class="pwr-quick-ring"></div>`}
      <div class="pwr-quick-card">
        <img class="pwr-quick-icon" src="${n.art===`k-bell.webp`?a.p(window.FLAG24?.artfix39!==false?`k-bell39.webp`:`k-bell.webp`):a.p(n.art)}" alt="">
        <span class="pwr-quick-txt">${n.quickLabel}</span>
      </div>
    `;document.body.appendChild(o);const s=r?460:600;setTimeout(()=>{o.remove();try{t.onDone?.()}catch{}},s);return o}function R(e,t,n){if(!e)return;const r=Math.max(0,Math.min(1,Number(t)||0));const i=e.dataset.pwReady===`1`;e.classList.toggle(`pwr-btn-charging`,!n&&r>.72&&!w());if(n&&!i){e.dataset.pwReady=`1`;e.classList.remove(`pwr-btn-ready`);void e.offsetWidth;e.classList.add(`pwr-btn-ready`);O.glassOpen()}else if(!n&&e.dataset.pwReady!==`0`){e.dataset.pwReady=`0`}}window.PWR={first:N,cover:I,quick:L,charge:R,keepsakes:k,saveKeepsake:ie,setPrefs(e={}){Object.assign(C,e);return{...C}},get prefs(){return{...C}},get active(){return M},specs:i,audio:O}})();
};
window.__D23.rest[106]=()=>{
;(()=>{"use strict";const F=`#342520`;const I=`#846e5f`;const L=`#6c4d42`;const z=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`;const i=()=>typeof S!==`undefined`?S:window.S||null;const a=()=>typeof DOLL!==`undefined`?DOLL:window.DOLL||null;const o=()=>typeof RIG!==`undefined`?RIG:window.RIG||null;const s=()=>typeof BUS!==`undefined`?BUS:window.BUS||null;const c=()=>{try{return typeof doll===`function`?doll():null}catch{return null}};const l=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);const u=e=>{const t=String(e||``);const n=t.charCodeAt(t.length-1)-44032;return n>=0&&n<11172&&n%28!==0?`${t}과`:`${t}와`};const d=()=>window.SAVE?.now?SAVE.now():Date.now();const f=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const p=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const m={"heads-1/1":[-24,-100,62,-102,22,-66,`#ffdcc0`,0],"heads-1/2":[-16,-100,72,-100,29,-64,`#fedec9`,0],"heads-1/3":[-42,-92,48,-92,6,-57,`#fedec7`,1],"heads-1/4":[-48,-92,42,-92,-3,-58,`#ffe0cb`,0],"heads-2/1":[-26,-103,64,-104,22,-67,`#ffdcc0`,0],"heads-2/2":[-24,-102,65,-103,22,-67,`#ffdbc0`,1],"heads-2/3":[-11,-139,79,-140,38,-103,`#fedec9`,0],"heads-2/4":[-27,-106,64,-108,22,-54,`#f6ceab`,0],"heads-3/1":[-28,-110,64,-111,22,-74,`#ffdcc0`,0],"heads-3/2":[-22,-122,68,-123,26,-86,`#ffdcc0`,0],"heads-3/3":[-27,-106,64,-107,22,-70,`#ffdcc0`,0],"heads-3/4":[-28,-106,64,-107,22,-70,`#ffdcc0`,0],"heads-4/1":[3,-98,92,-98,52,-62,`#fedbbf`,2],"heads-4/2":[-40,-95,48,-96,6,-60,`#ffddc9`,0],"heads-4/3":[-38,-92,51,-92,8,-56,`#fad0ac`,0],"heads-4/4":[-53,-88,36,-88,-8,-54,`#fedfca`,0],"heads-5/1":[-18,-112,68,-114,28,-78,`#fedabd`,0],"heads-5/2":[-26,-108,62,-108,19,-72,`#ffdcc6`,0],"heads-5/3":[-24,-92,64,-92,22,-58,`#ffdbc0`,0],"heads-5/4":[-46,-92,44,-92,-3,-58,`#ffddc7`,0],"heads-6/1":[-24,-100,61,-100,22,-66,`#ffdcc0`,0],"heads-6/2":[-22,-95,65,-96,23,-60,`#ffddc9`,0],"heads-6/3":[-40,-176,49,-176,8,-140,`#ffdcc0`,0],"heads-6/4":[-53,-92,36,-92,-8,-58,`#ffdfca`,0]};const h=[`붕어빵은 꼬리부터 먹기로 합의했다.`,`창밖 노을이 예뻐서 한 정거장 더 갔다. 걸어오는 중이다.`,`캔커피 하나에 1,200원. 내 마음의 평화는 생각보다 싸다.`,`월요일에 보자는 말은 일단 안 들은 걸로 했다.`,`버스 하차 벨을 가장 먼저 눌렀다. 오늘의 첫 승리다.`,`팥 둘, 슈크림 둘. 의견 충돌 없이 만장일치였다.`,`퇴근하자마자 회사 비밀번호가 기억나지 않는다. 건강한 신호다.`,`편의점 앞 의자가 회의실 의자보다 편하다는 결론이 났다.`,`신호등이 초록불로 바뀌었다. 오늘 운을 여기서 다 썼다.`,`가방이 아침보다 가벼운 건 기분 탓이다. 노트북은 그대로다.`,`횡단보도에서 만난 팀원과 눈이 마주쳤고, 둘 다 못 본 척 웃었다.`,`메신저 알림을 껐더니 세상이 이렇게 조용한 줄 몰랐다.`,`집에 가서 뭐 먹을지 정하는 데 회의보다 시간이 덜 걸렸다.`,`오늘의 유일한 마감은 붕어빵 아저씨 퇴근 시간이다.`,`강바람이 차갑다. 그런데 사무실 에어컨보다는 따뜻하다.`,`노을 색이 예쁘다고 찍었는데 전봇대가 가운데 서 있다.`,`캔커피를 주머니에 넣으니 손이 녹았다. 월요일 걱정도 녹았다.`,`버스가 급정거했다. 아무도 쓰러지지 않았다. 직장인의 코어 힘이다.`,`주말에 아무것도 안 할 계획을 아주 치밀하게 세웠다.`,`어깨가 내려간 걸 버스 창문에 비친 모습을 보고 알았다.`,`회장이 되어도 붕어빵 봉투는 두 손으로 받게 된다.`,`골목 고양이에게 인사했다. 부장님보다 대답이 빨랐다.`,`신발 끈이 풀려 있었는데, 급할 일이 없어서 천천히 묶었다.`,`하늘이 살구빛이다. 표지 색으로 쓰면 시끄럽다고 할 뻔했다.`,`지하철 계단을 두 칸씩 오르다 말고 그냥 한 칸씩 걸었다.`,`옆자리 팀원이 월요일 얘기를 꺼내려다 입을 닫았다. 고맙다.`,`비 온 뒤 웅덩이에 비친 구름을 밟지 않으려고 크게 돌아갔다.`,`따뜻한 어묵 국물 한 컵에 이번 주 야근이 조금 용서됐다.`,`이어폰을 꽂았는데 노래를 안 틀었다. 이대로도 괜찮다.`,`금요일 저녁 바람은 평일 바람과 성분이 다른 게 분명하다.`,`승강기에서 내리자마자 걸음 속도가 절반으로 줄었다.`,`팀원에게 붕어빵 한 마리를 건넸다. 보고서보다 반응이 좋았다.`,`편의점 1+1을 집어 들었다. 하나는 월요일의 나에게 뇌물이다.`,`해가 지는 걸 끝까지 본 게 얼마 만인지 세다가 그만뒀다.`,`버스 뒷자리에 앉았다. 오늘은 아무 결정도 내리지 않겠다.`,`가로등이 켜지는 소리가 들린 것 같다. 아마 배고픈 소리일 것이다.`,`내일 알람을 껐다. 손가락이 가장 보람차게 움직인 순간이다.`,`하늘에 뜬 초승달이 쉼표처럼 생겼다. 문장이 잘 끝났다.`,`우리 동네 오르막길이 금요일에는 유난히 평지처럼 느껴진다.`,`아무 일도 안 일어나는 저녁이다. 오늘 중 가장 좋은 소식이다.`];const g={bus:[1,4,17,19,34,3,9,25],cvs:[2,7,16,21,32,11,12,36],bung:[0,5,13,20,31,27,29,39],puddle:[26,22,15,28,38,8],bridge:[14,23,33,35,37,29],snow:[6,18,24,30,8,16],sakura:[10,29,33,38,39,23],firework:[37,39,18,33,11]};const _={bus:{key:`bus`,name:`버스 창가에 기댄 노을`,time:`18:18`},cvs:{key:`cvs`,name:`편의점 앞 의자의 캔커피`,time:`18:32`},bung:{key:`bung`,name:`붕어빵 봉투`,time:`18:45`},puddle:{key:`puddle`,name:`비 그친 골목 웅덩이`,time:`18:26`},bridge:{key:`bridge`,name:`강바람 다리`,time:`18:22`},snow:{key:`snow`,name:`첫눈 오는 퇴근길`,time:`18:40`},sakura:{key:`sakura`,name:`벚꽃 아래`,time:`18:15`},firework:{key:`firework`,name:`옥상 불꽃놀이`,time:`19:05`,rare:true}};const v={store:`cvs`,conv:`cvs`,coffee:`cvs`,bungeoppang:`bung`,fish:`bung`,alley:`puddle`,rain:`puddle`,river:`bridge`,wind:`bridge`,winter:`snow`,cherry:`sakura`,blossom:`sakura`,roof:`firework`,rooftop:`firework`,fireworks:`firework`};const y=[`bus`,`cvs`,`puddle`,`bung`,`bridge`,`snow`,`sakura`];const b=(()=>{let e=null;const t=()=>{if(typeof window.SND!==`undefined`&&typeof window.SND.on===`boolean`)return window.SND.on&&window.SND.sfxOn!==false;try{return localStorage.getItem(`pitch-sound`)!==`0`}catch{return true}};const n=()=>{if(!t()||document.hidden)return null;if(window.SND?.ctx)return window.SND.ctx;try{if(!e)e=new(window.AudioContext||window.webkitAudioContext);if(e.state===`suspended`)e.resume().catch(()=>{});return e}catch{return null}};const r=(e,t,n,r,i=.14)=>{const a=e.currentTime+n;const o=e.createOscillator();const s=e.createOscillator();const c=e.createGain();o.type=`sine`;s.type=`triangle`;o.frequency.setValueAtTime(t,a);s.frequency.setValueAtTime(t*2,a);const l=e.createGain();l.gain.value=.18;c.gain.setValueAtTime(5e-4,a);c.gain.linearRampToValueAtTime(i,a+.03);c.gain.exponentialRampToValueAtTime(5e-4,a+r);o.connect(c);s.connect(l).connect(c);c.connect(window.SND?.sfx||e.destination);o.start(a);s.start(a);o.stop(a+r+.04);s.stop(a+r+.04)};return{clickOff(){const e=n();if(!e)return;r(e,392,0,.14,.08)},doorOpen(){const e=n();if(!e)return;r(e,523.25,0,.45,.11);r(e,659.25,.14,.55,.1)},chime(){if(window.BGM?.playEvening||window.SND?.evening)return;const e=n();if(!e)return;r(e,130.81,0,2.4,.09);r(e,196,.05,2.2,.07);[[523.25,0,.9],[587.33,.42,.85],[659.25,.84,1],[783.99,1.32,1.2],[659.25,1.9,1.8]].forEach(([t,n,i])=>r(e,t,n,i,.11))}}})();function x(e){if(!e)return``;if(window.FACE?.rawHeadKey){const t=FACE.rawHeadKey(e);if(t&&m[t])return t}const t=String(e).split(`@`)[0];return m[t]?t:``}const C=e=>/^face\/b\/h-.+-normal$/.test(e||``)||!!o()?.head?.[e]?.kb;function w(e,t,n,r,i,s){const c=t.replace(/-normal$/,`-${s}`),l=o()?.head;if(!l?.[c])return false;const u=l[t],d=a()?.src?.head?.(c);if(d&&!d.naturalWidth)window.PLIGHT?.releaseImg?.(d,true);if(!u||!d||!(d.naturalWidth||d.width)||d.complete===false)return false;const f=i*.56*(u.kh||1)/274;e.drawImage(d,n-u.nx*f,r-i*.475*(u.kb||1)+13*i/140-(u.cy||u.h)*f,u.w*f,u.h*f);return true}setTimeout(()=>{try{const e=c()?.head;if(C(e))for(const t of[`happy`,`shock`,`tired`]){const n=e.replace(/-normal$/,`-${t}`);if(o()?.head?.[n])a().src.head(n)}}catch{}},1500);function T(e,t,n,r,i,a=`hero`){if(C(t))return w(e,t,n,r,i,`happy`);const o=x(t);const s=m[o];if(!s)return false;const[c,l,u,d,f,p,h,g]=s;const _=i*.56/274;const v=n;const y=r-i*.475+13*i/140;const b=e=>v+e*_;const T=e=>y+e*_;e.save();e.lineCap=`round`;e.lineJoin=`round`;const E=[{ex:c,ey:l,glass:g===1||g===2},{ex:u,ey:d,glass:g===1}];for(const t of E){const n=t.glass?`#fff0de`:h;const r=(t.glass?17.5:21.5)*_;const i=(t.glass?16.5:19.5)*_;e.fillStyle=n;e.beginPath();e.ellipse(b(t.ex),T(t.ey+7.5),r,i,0,0,Math.PI*2);e.fill()}e.fillStyle=h;e.beginPath();e.ellipse(b(f),T(p+.5),21*_,9.5*_,0,0,Math.PI*2);e.fill();e.fillStyle=`#ff9889`;e.globalAlpha=.52;const D=g===1?30:25;const O=g===1?24:20;e.beginPath();e.ellipse(b(c-O),T(l+D),15.5*_,8*_,0,0,Math.PI*2);e.fill();e.beginPath();e.ellipse(b(u+O),T(d+D),15.5*_,8*_,0,0,Math.PI*2);e.fill();e.globalAlpha=1;e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.6,6.2*_);for(const t of E){const n=(t.glass?11.5:13.5)*_;const r=(t.glass?12.5:14.5)*_;const i=T(t.ey+5.5);e.beginPath();e.moveTo(b(t.ex)-n,i);e.quadraticCurveTo(b(t.ex),i-r,b(t.ex)+n,i);e.stroke()}if(a===`mate`){e.fillStyle=`#e87e6c`;e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.2,4.6*_);e.beginPath();e.moveTo(b(f-12.5),T(p-3.5));e.quadraticCurveTo(b(f),T(p+13.5),b(f+12.5),T(p-3.5));e.closePath();e.fill();e.stroke()}else{e.strokeStyle=`#1e1918`;e.lineWidth=Math.max(2.4,5.4*_);e.beginPath();e.moveTo(b(f-14),T(p-3.5));e.quadraticCurveTo(b(f),T(p+12),b(f+14),T(p-3.5));e.stroke()}e.restore();return true}function E(e,t,n,r,i){if(C(t))return w(e,t,n,r,i,`shock`);const a=m[x(t)];if(!a)return false;const[o,s,c,l,u,d,f,p]=a;const h=i*.56/274,g=r-i*.475+13*i/140;const _=e=>n+e*h,v=e=>g+e*h;e.save();e.lineCap=`round`;e.strokeStyle=`#1e1918`;for(const[t,n,r]of[[o,s,p>0],[c,l,p===1]]){const i=(r?13:16.5)*h;e.fillStyle=r?`#fff0de`:f;e.beginPath();e.ellipse(_(t),v(n+7.5),(r?17.5:21.5)*h,(r?16.5:19.5)*h,0,0,Math.PI*2);e.fill();e.fillStyle=`#fffdf8`;e.lineWidth=Math.max(2.2,4.4*h);e.beginPath();e.ellipse(_(t),v(n+1),i,i*1.08,0,0,Math.PI*2);e.fill();e.stroke();e.fillStyle=`#1e1918`;e.beginPath();e.arc(_(t+1),v(n+2),5.2*h,0,Math.PI*2);e.fill()}e.fillStyle=f;e.beginPath();e.ellipse(_(u),v(d+.5),21*h,9.5*h,0,0,Math.PI*2);e.fill();e.fillStyle=`#8d3f38`;e.lineWidth=Math.max(2,4*h);e.beginPath();e.ellipse(_(u),v(d+2),7.5*h,9*h,0,0,Math.PI*2);e.fill();e.stroke();e.restore();return true}function D(e,t,n,r,i,a){if(a===`happy`||a===`calm`)return T(e,t,n,r,i,`hero`);if(a===`shock`)return E(e,t,n,r,i);if(a===`tired`&&o()?.head?.[t]?.kb)return w(e,t,n,r,i,`tired`);return false}function O(e,t){const n=a();const r=o();const i=c();const s=!!(n?.draw&&i);if(s&&r?.weapon&&!r.weapon[z]){r.weapon[z]={w:1,h:1,gx:0,gy:0}}let l=-1;let u=``;const d=e.team;if(Array.isArray(d)&&d.length){const e=d.find(e=>e!=null&&e>=0);if(typeof e===`number`)l=e;else if(e&&typeof e.n===`number`){l=e.n;u=e.name||``}}else if(typeof d===`number`&&d>=0){l=d}else if(window.TEAMS?.seats){const e=TEAMS.seats().who?.find(e=>e>=0);if(e!=null&&e>=0)l=e;else if(window.TEAMS?.metN){const e=TEAMS.metN()[0];if(e!=null&&e>=0)l=e}}if(l<0&&window.TEAMS?.person&&window.TMD?.members?.length){l=5}if(l>=0&&!u&&window.TMD?.members?.[l])u=String(TMD.members[l].name||``);u=u.trim().split(` `).pop();const f=!!(l>=0&&window.TEAMS?.person);const p=window.FACE?.of?FACE.of(null,t):null;const m=p?.hasNewArt&&typeof p.moodHeads?.happy===`string`&&p.moodHeads.happy.startsWith(`cut/face/`)?p.moodHeads.happy:``;let h=``;if(m&&r?.head){const e=m.replace(/^cut\//,``).replace(/\.(?:png|webp)$/i,``);if(r.head[e])h=e}const g={};const _=window.MEM38?.obj?.({})||{};let v=false;function y(){let e=false;let t=true;if(s&&!_.heroTired){const a=c()||i;const o=g.heroTired||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.heroTired=o;const s=o.getContext(`2d`);s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,360,360);const l=!!n.draw(s,{...a,wp:z,back:0,_noMood:true,x:180,y:348,H:330,p:n.IDLE,breath:0});if(l&&!a.skinId&&r?.head?.[a.head]?.kb&&!w(s,a.head,180,348,330,`tired`)&&(_.wait25=(_.wait25||0)+1)<40)t=false;else if(l){_.heroTired=true;e=true}else t=false}if(s&&!_.heroHappy){const r=c()||i;const a=g.heroHappy||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.heroHappy=a;const o=a.getContext(`2d`);o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,360,360);const s=h||r.head;const l=!!n.draw(o,{...r,head:s,wp:z,back:0,_noMood:true,x:180,y:348,H:330,p:n.IDLE,breath:0});if(l){if(!h&&!r.skinId){T(o,r.head,180,348,330,`hero`)}_.heroHappy=true;e=true}else{t=false}}if(f&&!_.mateHappy){const r=g.mateHappy||Object.assign(document.createElement(`canvas`),{width:360,height:360});g.mateHappy=r;const i=r.getContext(`2d`);i.setTransform(1,0,0,1,0,0);i.clearRect(0,0,360,360);const a=!!TEAMS.person(i,l,{x:180,y:348,H:320,p:n?.IDLE,_noMood:true});if(a){const t=window.TMD?.members?.[l]?.look?.head;const n=Object.keys(window.TMD?.pics||{}).some(e=>new RegExp(`^team-\\w+:${l}$`).test(e));if(!n&&t){T(i,t,180,348,320,`mate`)}_.mateHappy=true;e=true}else{t=false}}v=t;return e}function b(e){if(!e)return;y();const t=e.querySelector(`canvas.evn-cv`);if(t)window.MEM38?.draw?.(t,()=>b(e));e.querySelectorAll(`canvas.evn-cv`).forEach(e=>{const t=e.dataset.who;if(t.startsWith(`ride-`)){window.RIDEMORE22?.paint(e,{key:h});return}const n=e.dataset.flip===`1`;const r=g[t];if(!r||!_[t])return;const i=e.getContext(`2d`);if(!i)return;i.setTransform(1,0,0,1,0,0);i.clearRect(0,0,e.width,e.height);i.save();if(n){i.translate(e.width,0);i.scale(-1,1)}const a=+e.dataset.cut||1;i.drawImage(r,0,0,r.width,r.height*a,0,0,e.width,e.height);i.restore();e.dataset.painted=`1`})}const x=window.PWR_ART||`power-art/`;return{hasHero:s,hasMate:f,mateId:l,mateName:u||`동료`,get ready(){return v},ensure:y,paint:b,heroSvg(e,n,r,i,a=false,o=false,c=1){e-=(i-r)/2;r=i;if(!s){const a=o?`${x}hero.webp`:window.FACE?.of?FACE.of(null,t).moods.happy:`${x}hero-win.webp`;return`<image href="${a}" x="${e}" y="${n}" width="${r}" height="${i}" preserveAspectRatio="xMidYMax meet"/>`}const l=o?`heroTired`:`heroHappy`,u=c===1&&window.RIDEMORE22?.svg(e,n,r,i,a,o);if(u)return u;return`<foreignObject class="evn-fo" x="${e}" y="${n}" width="${r}" height="${i}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="evn-cv" data-who="${l}" data-cut="${c}" data-flip="${a?`1`:`0`}" width="${Math.round(r*2)}" height="${Math.round(i*2*c)}" style="width:${r}px;height:${i*c}px"></canvas></foreignObject>`},mateSvg(e,t,n,r,i=false,a=1){e-=(r-n)/2;n=r;if(!f){return`<image href="${x}dev.webp" x="${e}" y="${t}" width="${n}" height="${r}" preserveAspectRatio="xMidYMax meet"/>`}return`<foreignObject class="evn-fo" x="${e}" y="${t}" width="${n}" height="${r}" overflow="visible"><canvas xmlns="http://www.w3.org/1999/xhtml" class="evn-cv" data-who="mateHappy" data-cut="${a}" data-flip="${i?`1`:`0`}" width="${Math.round(n*2)}" height="${Math.round(r*2*a)}" style="width:${n}px;height:${r*a}px"></canvas></foreignObject>`}}}function k(e,t,n){const r=(t-e)/n.length;return n.map((t,n)=>`<rect x="-40" y="${(e+n*r).toFixed(1)}" width="470" height="${(r+1).toFixed(1)}" fill="${t}"/>`).join(``)}function A(e,t,n=`warm`){const r=n===`dusk`?[`#6c4e42`,`#486c87`,`#d87b62`,`#ee9f5b`,`#ffd272`,`#ffefc2`]:n===`deep`?[`#61453b`,`#3f617c`,`#cf735d`,`#ea9755`,`#fccb6c`,`#ffebc0`]:n===`winter`?[`#543c33`,`#775549`,`#806a5c`,`#c98e7b`,`#ebb890`,`#f8dfc2`]:n===`spring`?[`#3b6380`,`#998273`,`#e59a86`,`#f7bda0`,`#ffe0b8`,`#fff4d8`]:n===`night`?[`#382822`,`#5d4339`,`#7d594c`,`#bd685a`,`#e49257`,`#fad07a`]:[`#825d50`,`#8e7666`,`#e8896b`,`#f4a862`,`#ffd97a`,`#fff1c4`];return k(e,t,r)}function j(e=64,t=318){return`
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

        
        <rect x="34" y="458" width="136" height="178" rx="22" fill="${u}" stroke="${F}" stroke-width="4"/>
        <rect x="44" y="468" width="116" height="34" rx="12" fill="#fffaf0" stroke="${F}" stroke-width="2.6"/>
        <rect x="34" y="596" width="136" height="40" rx="12" fill="${d}"/>
        <rect x="34" y="458" width="136" height="178" rx="22" fill="none" stroke="${F}" stroke-width="4"/>

        <rect x="192" y="458" width="136" height="178" rx="22" fill="${u}" stroke="${F}" stroke-width="4"/>
        <rect x="202" y="468" width="116" height="34" rx="12" fill="#fffaf0" stroke="${F}" stroke-width="2.6"/>
        <rect x="192" y="596" width="136" height="40" rx="12" fill="${d}"/>
        <rect x="192" y="458" width="136" height="178" rx="22" fill="none" stroke="${F}" stroke-width="4"/>

        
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
        <path d="M100 608L92 660M168 608L172 654M222 608L218 654M290 608L298 660" stroke="${F}" stroke-width="9" stroke-linecap="round"/>
        <path d="M100 608L92 660M168 608L172 654M222 608L218 654M290 608L298 660" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
        <rect x="90" y="514" width="88" height="96" rx="16" fill="#ffffff" stroke="${F}" stroke-width="3.6"/>
        <rect x="212" y="514" width="88" height="96" rx="16" fill="#ffffff" stroke="${F}" stroke-width="3.6"/>

        <g transform="translate(0 ${(Math.sin(e*Math.PI*2)*1.4).toFixed(1)})">
          ${n.heroSvg(16,428,236,236,false,false,.72)}
          ${n.mateSvg(144,438,224,224,true,.72)}
        </g>

        <ellipse cx="195" cy="662" rx="116" ry="17" fill="#342520" opacity="0.24"/>
        <path d="M122 594L108 658M268 594L282 658M195 596V656" stroke="${F}" stroke-width="11" stroke-linecap="round"/>
        <path d="M122 594L108 658M268 594L282 658M195 596V656" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>

        <ellipse cx="195" cy="597" rx="128" ry="25" fill="#f6ecd7" stroke="${F}" stroke-width="4"/>
        <ellipse cx="195" cy="589" rx="128" ry="23" fill="#ffffff" stroke="${F}" stroke-width="4"/>

        ${[[156,590,`#c8894c`,`#fff4d8`],[234,590,`#855f51`,`#e5fbf5`]].map(([e,t,n,r],i)=>`
          <g transform="translate(${e} ${t})">
            <ellipse cx="0" cy="14" rx="14" ry="4.5" fill="#342520" opacity="0.2"/>
            <rect x="-12" y="-22" width="24" height="34" rx="5" fill="${n}" stroke="${F}" stroke-width="3"/>
            <rect x="-12" y="-10" width="24" height="12" fill="${r}" stroke="${F}" stroke-width="2.2"/>
            <ellipse cx="0" cy="-22" rx="12" ry="3.8" fill="#f6ecd7" stroke="${F}" stroke-width="2.5"/>
            <circle cx="3" cy="-22" r="2.2" fill="${F}"/>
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

      
      <g class="evn-far">
        ${A(0,355,`warm`)}
        
        <path d="M-24 276A220 185 0 0 1 224 114" fill="none" stroke="#f28c76" stroke-width="11" opacity="0.55"/>
        <path d="M-14 282A210 175 0 0 1 226 125" fill="none" stroke="#ffe184" stroke-width="10" opacity="0.55"/>
        <path d="M-4 288A200 165 0 0 1 228 136" fill="none" stroke="#7fd4be" stroke-width="10" opacity="0.52"/>
        ${j(82,314)}
        <g transform="translate(${r.toFixed(1)} 0)">
          ${M(114,152,.92,`#fff5e0`,`#f0a67e`)}
          ${M(286,174,.78,`#ffe9c4`,`#e89872`)}
        </g>
        
        <path d="M98 352V244L142 214L188 244V352Z" fill="#796557" stroke="${I}" stroke-width="2"/>
        <path d="M188 352V234H268V352Z" fill="#855f51" stroke="${I}" stroke-width="2"/>
        <rect x="132" y="264" width="22" height="24" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>
        <rect x="208" y="258" width="20" height="24" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>
        <rect x="236" y="258" width="20" height="24" rx="3" fill="#62463c" stroke="${I}" stroke-width="1.6"/>
        <path d="M-8 196Q195 236 398 188M-8 214Q195 250 398 206" fill="none" stroke="${I}" stroke-width="1.8"/>
      </g>

      
      <g class="evn-mid">
        
        <polygon points="-10,162 114,258 114,522 -10,584" fill="#9c5b4b" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M0 246L114 316M0 318L114 374M0 392L114 434M0 468L114 494" stroke="#7d4437" stroke-width="2.2"/>
        
        <polygon points="24,258 84,292 84,358 24,332" fill="#ffe694" stroke="${F}" stroke-width="3"/>
        <path d="M54 275V345M24 295L84 325" stroke="${F}" stroke-width="2.4"/>
        
        <rect x="74" y="422" width="28" height="36" rx="5" fill="#e5624e" stroke="${F}" stroke-width="2.8"/>
        <rect x="79" y="430" width="18" height="5" rx="2" fill="#342520"/>

        
        <polygon points="400,152 276,256 276,522 400,584" fill="#e5d7be" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <polygon points="276,256 400,152 400,174 276,274" fill="#6e5c50" stroke="${F}" stroke-width="3"/>
        
        <polygon points="292,318 378,284 378,342 292,366" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        <text x="335" y="335" text-anchor="middle" fill="#62463c" style="font-family:var(--evn-fb);font-size:15px;font-weight:700">동네 세탁</text>
        
        <path d="M276 522V238L244 226" fill="none" stroke="${F}" stroke-width="7" stroke-linecap="round"/>
        <path d="M276 522V238L244 226" fill="none" stroke="#6f5c50" stroke-width="3" stroke-linecap="round"/>
        <circle cx="242" cy="232" r="20" fill="#ffd94d" opacity="0.34"/>
        <ellipse cx="242" cy="232" rx="12" ry="7" fill="#fff8d6" stroke="${F}" stroke-width="2.6"/>

        
        <polygon points="114,516 276,516 410,602 410,854 -20,854 -20,602" fill="#756255" stroke="${F}" stroke-width="3.6"/>
        <polygon points="114,516 276,516 336,574 54,574" fill="#8c7565"/>
        
        <path d="M114 516L-10 618M276 516L400 618" stroke="#6d4e43" stroke-width="3"/>

        
        <circle cx="28" cy="496" r="4" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
        <circle cx="358" cy="488" r="4" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
      </g>

      
      <g class="evn-near">
        
        <g clip-path="url(#evn-puddle-clip)">
          <rect x="44" y="570" width="302" height="24" fill="#fff1c4"/>
          <rect x="44" y="594" width="302" height="20" fill="#ffd97a"/>
          <rect x="44" y="614" width="302" height="22" fill="#f4a862"/>
          <rect x="44" y="636" width="302" height="28" fill="#8e7666"/>
          
          <g transform="translate(${(194+r*.5).toFixed(1)} 616) scale(0.95 -0.78)">
            ${M(0,0,1,`#fffaf0`,`#ffe3b3`)}
          </g>
          
          <ellipse cx="198" cy="618" rx="${(18+o).toFixed(1)}" ry="${(5+o*.28).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="${(1-o/24).toFixed(2)}"/>
          <ellipse cx="268" cy="604" rx="${(10+(o+11)%22*.7).toFixed(1)}" ry="${(3+(o+11)%22*.2).toFixed(1)}" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.72"/>
        </g>
        
        <path d="M62 612C76 584 150 572 224 576C294 580 342 600 330 626C318 652 246 664 166 658C96 652 48 638 62 612Z" fill="none" stroke="${F}" stroke-width="3.6"/>
        <path d="M84 598Q142 582 214 584" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round"/>

        
        <g transform="translate(${i.toFixed(1)} ${(-a).toFixed(1)})">
          <ellipse cx="116" cy="596" rx="46" ry="10" fill="#342520" opacity="0.22"/>
          <ellipse cx="256" cy="592" rx="46" ry="10" fill="#342520" opacity="0.22"/>
          ${n.heroSvg(34,412,166,188,false)}
          ${n.mateSvg(176,410,162,186,true)}

          
          <g transform="translate(158 538) rotate(22)">
            <path d="M0 -34V34" stroke="${F}" stroke-width="4" stroke-linecap="round"/>
            <path d="M0 -34Q0 -44 10 -44Q18 -44 18 -36" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
            <path d="M0 -34Q0 -44 10 -44Q18 -44 18 -36" fill="none" stroke="${F}" stroke-width="2.2" stroke-linecap="round"/>
            <polygon points="-7,-18 7,-18 4,34 -4,34" fill="${s}" stroke="${F}" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="-8" y="2" width="16" height="6" rx="2" fill="#ffd94d" stroke="${F}" stroke-width="2"/>
            <path d="M0 44L4 52A4 4 0 1 1 -4 52Z" fill="#bfe5f3" stroke="${F}" stroke-width="1.8"/>
          </g>
        </g>

        
        <g transform="translate(342 644)">
          <path d="M-16 8H14Q20 8 18 2Q14 -2 6 2H-12Z" fill="#d9c6a3" stroke="${F}" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="-4" cy="-2" r="10" fill="#c8894c" stroke="${F}" stroke-width="2.4"/>
          <path d="M-4 -2A5 5 0 1 1 -1 2" fill="none" stroke="${F}" stroke-width="2"/>
          <path d="M14 2L19 -6M11 2L14 -7" stroke="${F}" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`}function R(e,t,n){const r=-80+e*440;const i=e*24;const a=Math.abs(Math.sin(e*Math.PI*4))*3.5;const o=Math.sin(e*Math.PI*3)*8;const s=e*70%70;const c=t>=6?`한강 인도교 · 맑음`:`한강 보행교`;return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      
      <g class="evn-far">
        ${A(0,392,`warm`)}
        ${j(82,314)}
        <circle cx="152" cy="340" r="66" fill="#ffe082" opacity="0.52"/>
        <circle cx="152" cy="340" r="46" fill="#ffefad"/>
        <circle cx="152" cy="340" r="32" fill="#fffaf0"/>
        ${M(84,154,.9,`#ffe5b8`,`#ef9a70`)}
        ${M(272,182,.82,`#ffdfb0`,`#e88d67`)}
        
        <path d="M-10 388Q76 346 154 374Q246 336 334 368L400 356V394H-10Z" fill="#927969"/>
        <path d="M-4 392V346H26V392M32 392V334H68V392M248 392V336H284V392M292 392V348H326V392M334 392V328H372V392" fill="#756154" stroke="${I}" stroke-width="1.5"/>
        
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

      
      <g class="evn-mid">
        <rect x="-10" y="390" width="410" height="162" fill="#7f6a5c"/>
        <rect x="-10" y="390" width="410" height="26" fill="#e5936a"/>
        <rect x="-10" y="416" width="410" height="22" fill="#f3b26e"/>
        <rect x="-10" y="438" width="410" height="18" fill="#967d6d"/>
        
        <rect x="${(92+o*.4).toFixed(1)}" y="400" width="124" height="9" rx="4.5" fill="#fff4c4"/>
        <rect x="${(108-o*.35).toFixed(1)}" y="418" width="92" height="8" rx="4" fill="#ffe694"/>
        <rect x="${(118+o*.5).toFixed(1)}" y="436" width="70" height="7" rx="3.5" fill="#ffd97a"/>
        <rect x="${(126-o*.4).toFixed(1)}" y="456" width="52" height="6" rx="3" fill="#f4b36d"/>
        <rect x="${(264+o*.3).toFixed(1)}" y="424" width="48" height="5" rx="2.5" fill="#ffe694" opacity="0.72"/>
        
        <path d="M262 276Q270 268 278 276Q286 268 294 276" fill="none" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M294 294Q300 288 306 294Q312 288 318 294" fill="none" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/>

        
        ${[42,344].map(e=>`
          <rect x="${e-5}" y="254" width="10" height="292" fill="#7a584b" stroke="${F}" stroke-width="3"/>
          <circle cx="${e}" cy="246" r="24" fill="#ffd94d" opacity="0.34"/>
          <circle cx="${e}" cy="246" r="13" fill="#fff8d6" stroke="${F}" stroke-width="3"/>
        `).join(``)}

        
        <rect x="-10" y="454" width="410" height="12" fill="#bdaea4" stroke="${F}" stroke-width="3.2"/>
        <rect x="-10" y="492" width="410" height="8" fill="#ac998d" stroke="${F}" stroke-width="2.6"/>
        <rect x="-10" y="524" width="410" height="8" fill="#ac998d" stroke="${F}" stroke-width="2.6"/>
        ${[16,74,132,190,248,306,364].map(e=>`<rect x="${e}" y="464" width="8" height="86" fill="#a18c7e" stroke="${F}" stroke-width="2.6"/>`).join(``)}
        
        <rect x="252" y="468" width="96" height="26" rx="6" fill="#fffaf0" stroke="${F}" stroke-width="2.4"/>
        <text x="300" y="486" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:12px;font-weight:700">${c}</text>

        
        <rect x="-10" y="548" width="410" height="304" fill="#ccc1b9" stroke="${F}" stroke-width="3.8"/>
        <rect x="-10" y="548" width="410" height="18" fill="#bbaba0"/>
        <path d="M0 606H390" stroke="#fffaf0" stroke-width="3.5" stroke-dasharray="26 18"/>
        <path d="M0 662H390" stroke="#b6a59a" stroke-width="2.2"/>
      </g>

      
      <g class="evn-near">
        <g transform="translate(${i.toFixed(1)} ${(-a).toFixed(1)})">
          <ellipse cx="122" cy="656" rx="50" ry="11" fill="#342520" opacity="0.22"/>
          <ellipse cx="246" cy="656" rx="48" ry="11" fill="#342520" opacity="0.22"/>
          ${n.heroSvg(38,466,170,194,false)}
          ${n.mateSvg(166,472,164,188,true)}

          
          <path d="M126 572Q148 564 166 576Q150 586 128 582Z" fill="${t>=6?`#ffd94d`:`#e5624e`}" stroke="${F}" stroke-width="2.6" stroke-linejoin="round"/>
        </g>

        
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
      
      <g class="evn-far">
        ${A(0,368,`winter`)}
        ${j(76,306)}
        ${M(102,138,.86,`#f6eddb`,`#bcada3`)}
        ${M(278,152,.72,`#f9f2e4`,`#c4b6ad`)}
        
        <rect x="-8" y="218" width="124" height="170" fill="#6e4f43" stroke="${I}" stroke-width="2"/>
        <path d="M-8 220Q22 208 54 218Q86 208 116 220V232H-8Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        <rect x="128" y="196" width="144" height="192" fill="#5f443a" stroke="${I}" stroke-width="2"/>
        <path d="M128 198Q164 186 200 198Q236 186 272 198V210H128Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        <rect x="282" y="210" width="116" height="178" fill="#765448" stroke="${I}" stroke-width="2"/>
        <path d="M282 212Q314 200 346 212Q374 202 398 212V224H282Z" fill="#fcf9f2" stroke="${I}" stroke-width="1.8"/>
        ${[[18,250],[64,250],[156,230],[204,230],[308,244],[348,244]].map(([e,t])=>`<rect x="${e}" y="${t}" width="24" height="28" rx="3" fill="#ffe694" stroke="${I}" stroke-width="1.6"/>`).join(``)}
        ${u.map(([t,n])=>`<circle cx="${((t+e*24)%390).toFixed(1)}" cy="${((n+a*.45)%440).toFixed(1)}" r="2.8" fill="#fffaf0" opacity="0.82"/>`).join(``)}
      </g>

      
      <g class="evn-mid">
        
        <rect x="18" y="294" width="248" height="264" fill="#d9c6a3" stroke="${F}" stroke-width="3.6"/>
        
        <polygon points="8,294 276,294 264,254 20,254" fill="#c85a46" stroke="${F}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M14 256Q54 240 94 254Q138 238 184 254Q228 240 268 256L272 272Q232 280 192 270Q144 282 96 270Q52 282 12 270Z" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        <rect x="64" y="298" width="154" height="36" rx="8" fill="#fff4d8" stroke="${F}" stroke-width="2.8"/>
        <text x="141" y="322" text-anchor="middle" fill="${F}" style="font-family:var(--evn-fb);font-size:16px;font-weight:700">동네 빵집 · 따뜻한 차</text>
        
        <rect x="36" y="346" width="142" height="156" rx="8" fill="#ffe694" stroke="${F}" stroke-width="3.2"/>
        <rect x="38" y="348" width="138" height="36" fill="#fff6d1"/>
        <path d="M38 446H176" stroke="${F}" stroke-width="3"/>
        <ellipse cx="74" cy="436" rx="18" ry="12" fill="#d48c32" stroke="${F}" stroke-width="2.4"/>
        <ellipse cx="118" cy="436" rx="16" ry="12" fill="#e5a648" stroke="${F}" stroke-width="2.4"/>
        <ellipse cx="152" cy="438" rx="13" ry="10" fill="#c87728" stroke="${F}" stroke-width="2.4"/>
        <rect x="192" y="346" width="60" height="208" rx="6" fill="#fff4d8" stroke="${F}" stroke-width="3"/>
        <circle cx="240" cy="454" r="4" fill="${F}"/>

        
        <polygon points="334,264 254,562 406,562" fill="#ffe694" opacity="0.22"/>
        <rect x="328" y="256" width="12" height="304" fill="#62463c" stroke="${F}" stroke-width="3.2"/>
        <path d="M312 256H356L348 232H320Z" fill="#62463c" stroke="${F}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M316 234Q334 222 352 234Z" fill="#fffaf0" stroke="${F}" stroke-width="2.4"/>
        <circle cx="334" cy="260" r="12" fill="#fff8d6" stroke="${F}" stroke-width="2.6"/>

        
        <rect x="-10" y="556" width="410" height="296" fill="#f6eddb" stroke="${F}" stroke-width="3.8"/>
        <path d="M-10 556Q88 544 190 558Q292 544 400 556V584Q290 594 190 582Q88 594 -10 584Z" fill="#fffaf0" stroke="${F}" stroke-width="3"/>
        ${[[32,650],[54,658],[76,650],[96,658]].map(([e,t])=>`<ellipse cx="${e}" cy="${t}" rx="8" ry="3.8" fill="#cec3bc"/>`).join(``)}

        
        <g transform="translate(342 546)">
          <circle cx="0" cy="8" r="18" fill="#fffaf0" stroke="${F}" stroke-width="2.8"/>
          <circle cx="0" cy="-14" r="13" fill="#fffaf0" stroke="${F}" stroke-width="2.8"/>
          <circle cx="-4" cy="-16" r="1.8" fill="${F}"/>
          <circle cx="4" cy="-16" r="1.8" fill="${F}"/>
          <polygon points="0,-13 11,-11 0,-9" fill="#ff9d2b" stroke="${F}" stroke-width="1.6"/>
          <rect x="-11" y="-4" width="22" height="5" rx="2" fill="#e5624e" stroke="${F}" stroke-width="1.8"/>
        </g>
      </g>

      
      <g class="evn-near">
        <g transform="translate(${r.toFixed(1)} ${(-i).toFixed(1)})">
          <ellipse cx="122" cy="662" rx="50" ry="11" fill="#342520" opacity="0.2"/>
          <ellipse cx="246" cy="662" rx="48" ry="11" fill="#342520" opacity="0.2"/>
          ${n.heroSvg(38,470,170,194,false)}
          ${n.mateSvg(166,476,164,188,true)}

          
          <rect x="94" y="576" width="56" height="14" rx="7" fill="${s}" stroke="${F}" stroke-width="2.8"/>
          <rect x="132" y="582" width="14" height="24" rx="5" fill="${s}" stroke="${F}" stroke-width="2.6"/>
          <path d="M104 578V588M120 578V588" stroke="${c}" stroke-width="2.6"/>

          <rect x="218" y="580" width="52" height="13" rx="6.5" fill="#2cc0a2" stroke="${F}" stroke-width="2.8"/>
          <rect x="218" y="586" width="13" height="22" rx="5" fill="#2cc0a2" stroke="${F}" stroke-width="2.6"/>

          
          <g transform="translate(0 ${o.toFixed(1)})">
            <path d="M158 552A7 7 0 1 1 170 546A6 6 0 1 1 178 554A5 5 0 1 1 164 558Z" fill="#fffaf0" stroke="${I}" stroke-width="1.8" opacity="0.9"/>
            <path d="M210 554A6 6 0 1 0 198 548A5 5 0 1 0 192 556A5 5 0 1 0 206 560Z" fill="#fffaf0" stroke="${I}" stroke-width="1.8" opacity="0.88"/>
          </g>
        </g>

        
        ${d.map(([t,n,r],i)=>{const o=(t+e*(26+i%3*10))%390;const s=(n+a*(.85+i%2*.25))%670;return l(o.toFixed(1),s.toFixed(1),r)}).join(``)}
      </g>
    </svg>`}function B(e,t,n){const r=e*22;const i=Math.abs(Math.sin(e*Math.PI*4))*3.5;const a=e*96;const o=(e,t,n,r=`#ffdce2`,i=1)=>`<g transform="translate(${e} ${t}) rotate(${n}) scale(${i})">
      <path d="M0 -8C5 -6 7 2 0 8C-7 2 -5 -6 0 -8L0 -4Z" fill="${r}" stroke="${F}" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`;const s=[[34,194,24,`#ffdce2`,1.1],[116,268,-18,`#f8b8c4`,1],[198,224,42,`#fff0f3`,1.15],[284,248,-32,`#ffdce2`,.95],[348,312,16,`#f8b8c4`,1.1],[72,396,-40,`#fff0f3`,1],[164,368,28,`#ffdce2`,.9],[248,412,-14,`#f8b8c4`,1.05],[326,456,36,`#ffdce2`,1],[48,524,-22,`#f8b8c4`,.95],[296,544,18,`#fff0f3`,1]];return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      
      <g class="evn-far">
        ${A(0,410,`spring`)}
        ${j(84,310)}
        ${M(96,152,.88,`#fff4e6`,`#f2b5a0`)}
        ${M(272,166,.74,`#fff4e6`,`#f2b5a0`)}
        
        <path d="M-20 402Q84 358 195 376Q304 354 410 392V432H-20Z" fill="#7aa08a"/>
        ${[[24,362,34],[76,352,40],[134,360,32],[254,354,38],[312,348,42],[368,358,34]].map(([e,t,n],r)=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="${r%2?`#f7bec8`:`#ffdce2`}" stroke="${I}" stroke-width="1.8"/>
        `).join(``)}
        
        <rect x="-10" y="406" width="410" height="58" fill="#6f9bb2"/>
        <rect x="-10" y="406" width="410" height="16" fill="#f7c4ad"/>
        <path d="M138 416Q195 390 252 416" fill="none" stroke="#846e5f" stroke-width="5" stroke-linecap="round"/>
        <path d="M148 416V406M172 412V400M195 408V398M218 412V400M242 416V406" stroke="#846e5f" stroke-width="2.4"/>
      </g>

      
      <g class="evn-mid">
        
        <path d="M22 578Q36 452 28 296L54 296Q60 444 58 578Z" fill="#63473c" stroke="${F}" stroke-width="3.6"/>
        <path d="M36 376Q108 326 176 286" fill="none" stroke="#63473c" stroke-width="14" stroke-linecap="round"/>
        <path d="M36 376Q108 326 176 286" fill="none" stroke="${F}" stroke-width="3"/>

        <path d="M332 578Q336 446 342 296L368 296Q364 452 374 578Z" fill="#63473c" stroke="${F}" stroke-width="3.6"/>
        <path d="M354 366Q284 316 216 276" fill="none" stroke="#63473c" stroke-width="14" stroke-linecap="round"/>
        <path d="M354 366Q284 316 216 276" fill="none" stroke="${F}" stroke-width="3"/>

        
        ${[[32,238,62,`#f8b8c4`],[104,214,58,`#ffdce2`],[178,224,52,`#fff0f3`],[254,214,56,`#ffdce2`],[334,232,64,`#f8b8c4`],[66,286,48,`#ffdce2`],[138,272,42,`#f8b8c4`],[246,268,44,`#f8b8c4`],[316,286,50,`#ffdce2`]].map(([e,t,n,r])=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="${L}" stroke-width="2.6"/>
        `).join(``)}
        ${[[94,224,28],[182,216,26],[264,226,28],[326,248,24]].map(([e,t,n])=>`
          <circle cx="${e}" cy="${t}" r="${n}" fill="#fff7f9"/>
        `).join(``)}

        
        <rect x="278" y="346" width="9" height="202" fill="#78564a" stroke="${F}" stroke-width="2.8"/>
        <circle cx="282" cy="340" r="22" fill="#ffd94d" opacity="0.32"/>
        <circle cx="282" cy="340" r="13" fill="#fff8d6" stroke="${F}" stroke-width="2.8"/>

        <rect x="78" y="492" width="110" height="14" rx="4" fill="#c8894c" stroke="${F}" stroke-width="2.8"/>
        <rect x="78" y="512" width="110" height="12" rx="4" fill="#b3743b" stroke="${F}" stroke-width="2.8"/>
        <path d="M90 524V552M176 524V552" stroke="${F}" stroke-width="6" stroke-linecap="round"/>

        
        <rect x="-10" y="544" width="410" height="308" fill="#dfd5c3" stroke="${F}" stroke-width="3.8"/>
        <path d="M0 598H390M0 652H390" stroke="#c4b8a3" stroke-width="2.2"/>
        ${[[44,578,12],[92,628,-28],[148,566,36],[234,650,-14],[308,588,22],[352,642,-32],[184,668,18]].map(([e,t,n])=>o(e,t,n,`#f8b8c4`,.85)).join(``)}
      </g>

      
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

        
        ${s.map(([t,n,r,i,s],c)=>{const l=(t+a*(.55+c%3*.18))%390;const u=150+(n-150+a*(.75+c%2*.2))%520;return o(l.toFixed(1),u.toFixed(1),(r+e*45).toFixed(1),i,s)}).join(``)}
      </g>
    </svg>`}function V(e,t,n){const r=Math.sin(e*Math.PI*2)*1.6;const i=(t,n,r,i,a,o)=>{const s=Math.max(.35,Math.min(1.08,.55+Math.sin((e+o)*Math.PI)*.52));const c=r*s;const l=[];for(let e=0;e<12;e++){const r=e*30*Math.PI/180;const o=(t+Math.cos(r)*c*.34).toFixed(1);const s=(n+Math.sin(r)*c*.34).toFixed(1);const u=(t+Math.cos(r)*c).toFixed(1);const d=(n+Math.sin(r)*c).toFixed(1);const f=(t+Math.cos(r)*(c+10)).toFixed(1);const p=(n+Math.sin(r)*(c+10)).toFixed(1);l.push(`<line x1="${o}" y1="${s}" x2="${u}" y2="${d}" stroke="${e%2?a:i}" stroke-width="4.2" stroke-linecap="round"/>`);l.push(`<circle cx="${f}" cy="${p}" r="3.4" fill="${e%2?`#fffaf0`:i}"/>`)}return`<g>
        <circle cx="${t}" cy="${n}" r="${(c*.62).toFixed(1)}" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="6 9"/>
        ${l.join(``)}
        <circle cx="${t}" cy="${n}" r="7" fill="#fffaf0"/>
      </g>`};return`<svg class="evn-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      
      <g class="evn-far">
        ${A(0,500,`night`)}
        ${j(84,326)}
        ${[[76,124],[148,92],[238,108],[344,146],[42,224],[286,206]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.4" fill="#fff4d8"/>`).join(``)}

        <!-- 납작한 손그림 불꽃놀이 세 송이 (빛 번짐/그라데이션 0!) -->
        ${i(124,198,62,`#ffd94d`,`#ff9d2b`,0)}
        ${i(274,174,50,`#74e0c8`,`#fff4d8`,.35)}
        ${i(208,284,42,`#f57564`,`#ffd94d`,.65)}

        
        <path d="M-8 492V382H38V492M44 492V346H92V492M98 492V396H142V492M148 492V358H198V492M206 492V334H256V492M264 492V376H316V492M322 492V352H398V492" fill="#533b33" stroke="${I}" stroke-width="1.6"/>
        ${[[56,362],[72,362],[56,382],[164,376],[180,396],[220,352],[236,352],[220,372],[280,394],[340,370],[362,370],[340,392]].map(([e,t],n)=>`
          <rect x="${e}" y="${t}" width="9" height="11" rx="1.5" fill="${n%3===0?`#ffd94d`:`#fff4c4`}" opacity="0.88"/>
        `).join(``)}
      </g>

      
      <g class="evn-mid">
        
        <rect x="-12" y="388" width="66" height="176" fill="#66493e" stroke="${F}" stroke-width="3.4"/>
        <rect x="6" y="348" width="38" height="40" rx="6" fill="#796557" stroke="${F}" stroke-width="3"/>
        <path d="M36 364L126 322M126 322L284 342M284 342L398 310" fill="none" stroke="${F}" stroke-width="2.4"/>
        ${[[68,349],[116,327],[174,330],[234,337],[296,338],[354,322]].map(([e,t])=>`
          <circle cx="${e}" cy="${t+6}" r="11" fill="#ffd94d" opacity="0.32"/>
          <circle cx="${e}" cy="${t+6}" r="5.5" fill="#fff8d6" stroke="${F}" stroke-width="2"/>
        `).join(``)}

        
        <rect x="-10" y="458" width="410" height="10" fill="#ac998d" stroke="${F}" stroke-width="3"/>
        <rect x="-10" y="492" width="410" height="8" fill="#988070" stroke="${F}" stroke-width="2.4"/>
        ${[24,96,168,240,312,372].map(e=>`<rect x="${e}" y="466" width="8" height="90" fill="#8b7464" stroke="${F}" stroke-width="2.4"/>`).join(``)}

        
        <rect x="-10" y="554" width="410" height="298" fill="#4f7c6e" stroke="${F}" stroke-width="3.8"/>
        <path d="M0 622H390M0 676H390" stroke="#3f665a" stroke-width="2.4"/>
      </g>

      
      <g class="evn-near">
        <g transform="translate(0 ${r.toFixed(1)})">
          <ellipse cx="128" cy="656" rx="50" ry="11" fill="#342520" opacity="0.24"/>
          <ellipse cx="256" cy="656" rx="48" ry="11" fill="#342520" opacity="0.24"/>
          ${n.heroSvg(42,466,172,194,false)}
          ${n.mateSvg(172,472,166,188,true)}
        </g>

        
        <rect x="292" y="592" width="106" height="62" rx="8" fill="#efdebc" stroke="${F}" stroke-width="3.6"/>
        <rect x="292" y="592" width="106" height="14" rx="5" fill="#fbf7ef" stroke="${F}" stroke-width="3"/>
        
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
window.__D23.rest[107]=()=>{
;(()=>{"use strict";if(window.DRAWTAB)return;const g=(e,t=document)=>t.querySelector(e);const U=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`];const r=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const i=[`서명 펜`,`키보드 방패`,`정장`,`넥타이`,`구두`,`안경`,`손목시계`,`서류가방`,`텀블러`,`이어폰`,`사원증`,`모자`];const a=new URLSearchParams(location.search);const o=`<svg class="pdr-cmp-arr" viewBox="0 0 34 30" aria-hidden="true"><path d="M3 10h14V3l14 12-14 12v-7H3z" fill="#74e0c8" stroke="#342520" stroke-width="3" stroke-linejoin="round"/></svg>`;const s=e=>!window.OPEN?.is||window.OPEN.is(e)!==false;const c=e=>typeof nf===`function`?nf(e):Math.round(e||0).toLocaleString(`ko-KR`);const l=(e,t)=>`prime/art/p/${r[e]}-${n[Math.max(0,Math.min(11,t))]}.webp`;let u=null;let d=null;let f=null;let p=null;let m=0;let h=false;let e=0;let _=``;let v=``;let y=``;let b=``;let x=-1;let C=-1;let w=[],T=0,E=0,D=0,O=``,k=0;let A=null;let j=null;function M(){const e=document.querySelectorAll(`.full:not(.k-pg)`);for(let t=0;t<e.length;t++){const n=e[t];if(n.hidden)continue;const r=getComputedStyle(n);if(r.display===`none`||r.visibility===`hidden`||r.pointerEvents===`none`||parseFloat(r.opacity||`1`)<.05)continue;const i=n.getBoundingClientRect();if(i.width>1&&i.height>1)return true}return false}function N(){if(!d||!d.isConnected)return false;if(u?.hidden)return false;if(d.closest(`[hidden]`))return false;const e=d.getBoundingClientRect();return e.width>10&&e.height>10}function ee(){if(typeof machPic===`function`){const e=machPic();if(e&&e.includes(`machine-`))return e}const e=WORK.step()||1;const t=typeof LOOKS!==`undefined`?LOOKS:[1,5,7,10,14,18,22,26];let n=0;for(let r=0;r<t.length;r++)if(t[r]<=e)n=r;return`cut/item/machine-${n<4?`a`:`b`}/${n%4+1}.webp`}function te(e){if(typeof window.PMAIN?.readSlot===`function`)return PMAIN.readSlot(e);if(typeof window.GEARVIEW?.slot===`function`){const t=window.GEARVIEW.slot(e);if(!t||t.empty||t.open===false||t.grade<0)return null;const r=typeof t.grade===`number`?Math.max(0,Math.min(11,t.grade|0)):Math.max(0,n.indexOf(String(t.grade||`F`).toUpperCase()));const i=S.gear?.[e];return{grade:r,star:t.star||0,plus:t.plus||0,lv:t.lv!=null?t.lv:i?.l??null,img:t.img||l(e,r),up:!!t.up}}const t=S.gear?.[e];if(!t)return null;const r=Math.max(0,Math.min(11,t.t|0));return{grade:r,star:t.q||0,plus:typeof enhOn===`function`?enhOn(e):0,lv:t.l??null,img:l(e,r),up:false}}const P=e=>{const t=window.GEARVIEW?.slot?.(e);return t&&t.open===false?window.TRUTH?TRUTH.slotUnlock(e,`short`):`${t.opensAt||`승진`}${t.opensAt?` 때`:` 뒤`} 열려요`:``};function ne(){const e=WORK.step()||1;const t=typeof ML===`function`?ML():null;const r=typeof NX===`function`?NX():null;if(!r)return{title:WORD2(`기계 ${e}단계`),sub:`가장 높은 단계예요`,max:true};const i=r.level||e+1;const a=window.AUTO?.steps?.find?.(e=>e.lv===i);if(a){if(i===2)return{title:`다음 ${i}단계`,sub:`다음은 자동 뽑기`};if(a.n>1)return{title:`다음 ${i}단계`,sub:`다음은 한 번에 ${a.n}개`}}if(t?.odds&&r.odds&&typeof D8!==`undefined`){for(let e=r.odds.length-1;e>=0;e--){if((t.odds[e]||0)===0&&(r.odds[e]||0)>0){const t=D8.grades[e]?.short||D8.grades[e]?.name||n[e];return{title:`다음 ${i}단계`,sub:`다음은 ${t} 등급 등장`}}}for(let e=r.odds.length-1;e>=0;e--){if((r.odds[e]||0)>(t.odds[e]||0)){const t=D8.grades[e]?.short||D8.grades[e]?.name||n[e];return{title:`다음 ${i}단계`,sub:`다음은 ${t} 확률 상승`}}}}return{title:`다음 ${i}단계`,sub:`다음은 확률 상승`}}function re(){const e=typeof ML===`function`?ML():null;const t=e?.pity;if(t&&t.every>0){const e=typeof D8!==`undefined`&&D8.grades[t.grade]?.short||n[t.grade]||`S`;const r=Math.min(t.every,Math.max(0,S.pityN||0));return{show:true,text:`${Math.max(1,t.every-r)}번 안에 ${e} 이상 확정`,pct:r/t.every,barCls:`mint`,aria:`${e} 이상 확정 ${r}번 진행, ${t.every}번 중`}}const r=typeof NX===`function`?NX():null;if(r&&r.bulbs>0){const e=Math.min(r.bulbs,Math.max(0,S.mach?.lit||0));return{show:true,text:WORD2(`기계 등급업까지 전구 ${Math.max(0,r.bulbs-e)}칸`),pct:e/r.bulbs,barCls:`yellow`,aria:`기계 다음 단계 전구 ${e}칸 켜짐, ${r.bulbs}칸 중`}}return{show:false}}function ie(){if(!d)return;const e=document.body.offsetHeight||window.innerHeight||844;const t=e<=725?`sm`:e>=890?`lg`:`md`;if(t!==_){_=t;d.classList.toggle(`pdr-sm`,t===`sm`);d.classList.toggle(`pdr-lg`,t===`lg`);y=``}const n=g(`#pdr-show`,d);if(n&&N()){const e=document.body.getBoundingClientRect(),t=e.width/document.body.offsetWidth||1,r=n.getBoundingClientRect();document.documentElement.style.setProperty(`--pdr-cy`,Math.round(((r.top+r.bottom)/2-e.top)/t)+`px`);d.style.setProperty(`--pdr-top`,g(`.pdr-top`,d).offsetHeight+`px`)}}function F(){if(M())return;if(window.AUTO?.tap)AUTO.tap(false);else if(typeof tap===`function`)tap()}const ae=e=>[...e].sort((e,t)=>t.t-e.t||t.q-e.q)[0];const I=(e,t)=>typeof itemName===`function`?itemName(e,t):i[e];const L=e=>window.GR?.badge&&e>=6?GR.badge(e,{pill:true}):`<span class="pdr-gr" style="background:${typeof D8!==`undefined`&&D8.grades[e]?.c1||`#b1a094`}">${U(typeof D8!==`undefined`&&D8.grades[e]?.short||n[e])}</span>`;function R(){clearTimeout(E);if(!d)return;d.classList.remove(`pdr-has-res`,`pdr-burst`);const e=g(`#pdr-res`,d);e.hidden=true;e.innerHTML=``;g(`#pdr-rest`,d).innerHTML=``}function oe(e){let t=false;return w.filter(n=>t||n.i!==e.i||n.t!==e.t?true:(t=true,false)).sort((e,t)=>t.t-e.t).slice(0,4).map(e=>`<div class="l-slot" data-g="${n[e.t]||`F`}" style="--z:40px"><img src="${U(l(e.i,e.t))}" alt=""></div>`).join(``)}function z(e,t,n=``){if(!d||!N()||!e)return;clearTimeout(E);clearTimeout(D);d.classList.remove(`pdr-burst`);d.classList.add(`pdr-has-res`);const r=g(`#pdr-res`,d);r.className=`pdr-res ${n} ${e.t>=6?`hi`:``}`;r.innerHTML=`${e.t>=6?`<img class="pdr-boom" src="prime/art/boom.svg" alt="">`:``}<div class="pdr-big">${V(e.i,{t:e.t,q:e.q,l:e.l},se())}</div><p class="pdr-nm">${L(e.t)}<b>${U(I(e.i,e.t))}</b></p>${t?`<span class="l-tape ${n===`wear`?`mint`:``}">${U(t)}</span>`:``}`;r.hidden=false;g(`#pdr-rest`,d).innerHTML=oe(e);window.GR?.observe?.(r);E=setTimeout(R,S.auto?1500:2600)}const se=()=>_===`sm`?96:128;function ce(e){const t=String(e||``),n=t.match(/^(.+?) 받음/);z(ae(w),n?`분해하고 ${n[1]}`:`보관함에 넣었어요`)}function B(e=-1){const t=d&&g(`#pdr-me`,d),n=typeof DOLL!==`undefined`?DOLL:window.DOLL,r=typeof doll===`function`?doll():null;if(!t||!n||!r)return false;const i=270,a=240,o=t.getContext(`2d`);if(t.width!==i*2){t.width=i*2;t.height=a*2}o.setTransform(2,0,0,2,0,0);o.clearRect(0,0,i,a);o.fillStyle=`#34252033`;o.beginPath();o.ellipse(118,230,46,8,0,0,7);o.fill();return!!n.draw(o,{...r,x:118,y:230,H:190,p:e<0?n.IDLE:n.at(`cheer`,e),breath:0})}function le(){const e=typeof doll===`function`?doll():null,t=e?[e.body,e.head,e.wp].join(`|`):``;if(t&&t!==O&&B())O=t}function ue(){const e=performance.now();const t=n=>{const r=(n-e)/900;if(!d)return;if(r>=1){B();return}B(r);requestAnimationFrame(t)};requestAnimationFrame(t)}function de(e,t){const n=g(`#pdr-drawer [data-i="${e}"]`,d),r=document.body.getBoundingClientRect().width/document.body.offsetWidth||1;if(!n||!t)return;const i=t.getBoundingClientRect(),a=n.getBoundingClientRect(),o=d.getBoundingClientRect(),s=document.createElement(`div`);s.className=`pdr-fly`;s.innerHTML=t.innerHTML;s.style.cssText=`left:${(i.left-o.left)/r}px;top:${(i.top-o.top)/r}px;width:${i.width/r}px;height:${i.height/r}px`;d.append(s);const c=(a.left+a.width/2-i.left-i.width/2)/r,l=(a.top+a.height/2-i.top-i.height/2)/r,u=a.width/i.width;s.animate([{transform:`none`},{transform:`translate(${c*.35}px,${l*.1-34}px) scale(${(1+u)/2})`,offset:.4},{transform:`translate(${c}px,${l}px) scale(${u})`}],{duration:340,easing:`cubic-bezier(.45,0,.7,1)`}).finished.catch(()=>{}).then(()=>{s.remove();const t=d&&g(`#pdr-drawer [data-i="${e}"]`,d);if(t){t.classList.remove(`pdr-hot`);void t.offsetWidth;t.classList.add(`pdr-hot`)}ue()})}function V(e,t,i=52){if(!t){return`<div class="l-slot" style="--z:${i}px" role="img" aria-label="빈 칸"><img src="prime/art/p/e-${r[e]}.webp" alt=""></div>`}const a=Math.max(0,Math.min(11,t.t|0));const o=n[a]||`F`;const s=l(e,a);const c=typeof enhOn===`function`?enhOn(e):0;if(a>=6&&window.GR?.slot){return GR.slot(a,s,{size:i-2,tag:false,lv:t.l,plus:c,stars:0,compact:true}).replace(/(<span class="gr-lv">)(?:Lv\.\s*)?(\d+)(?:레벨)?(<\/span>)/,`$1$2$3`)}const u=t.l!=null?`<u>${U(t.l)}</u>`:``;const d=c?`<s>+${U(c)}</s>`:``;return`<div class="l-slot" data-g="${o}" style="--z:${i}px"><img src="${U(s)}" alt="">${u}${d}</div>`}function H(){C=-1;if(d){d.classList.remove(`pdr-has-cmp`);const e=g(`#pdr-cmp-host`,d);if(e){e.innerHTML=``;e.hidden=true}d.querySelectorAll(`.pdr-match`).forEach(e=>e.classList.remove(`pdr-match`))}}function t(e,t,n){if(!d||!N()||!e)return false;const{t:r,q:i=1,i:a,l:s=S.lv,more:l=``,sure:u,first:f}=e;const p=e.g||(window.ST?.born?ST.born(a,r,i,s):{t:r,q:i,l:s});const m=e.old===undefined?S.gear?.[a]:e.old;const h=window.ST?.cmp?ST.cmp(a,ST.wornAs?ST.wornAs(a,p):p):{d:1,rows:[]};if(h.d<=0){const e=r>=6||!!u||!!f||!!(p.locked||p.lock);if(n){const t=S.policy?.[r];if(e&&t===`dis`)S.policy[r]=`keep`;try{n()}finally{if(e&&t===`dis`)S.policy[r]=t}}z({t:r,q:i,i:a,l:s},`보관함에 넣었어요`);return true}const v=g(`#pdr-cmp-host`,d);if(!v)return false;const y=String(l||``).split(/\s*·\s*/).map(e=>e.trim()).filter(Boolean);let b=``,x=``;for(const e of y){if(/^\d+개 중 /.test(e))x=e;else if(!b)b=e;else x=x?`${x} · ${e}`:e}const w=(h.rows||[]).slice(0,_===`sm`?2:3);const T=S.policy?.[r]===`dis`?`분해`:`보관`;const E=m?`바꾸기`:`끼우기`;R();v.innerHTML=`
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
    `);e.innerHTML=``;e.append(d);g(`#pdr-lv-btn`,d).onclick=()=>{if(!M()){try{SND.fx(`tap`)}catch{}openMachine(0)}};g(`#pdr-mach-btn`,d).onclick=()=>F();g(`#pdr-pull-btn`,d).onclick=()=>F();g(`#pdr-odds`,d).onclick=()=>{if(!M()){try{SND.fx(`tap`)}catch{}window.ODDS?ODDS.open():openMachine(1)}};if(t.closable){g(`[data-x="1"]`,d).onclick=()=>J()}g(`#pdr-drawer`,d).addEventListener(`click`,e=>{const t=e.target.closest(`.l-slot.lock[data-i]`);if(t&&!M()){try{SND.fx(`tap`)}catch{};toast(window.TRUTH?TRUTH.slotUnlock(+t.dataset.i,`full`):P(+t.dataset.i));return}const n=e.target.closest(`button[data-i], .gr-slot[data-i]`);if(!n||M())return;try{SND.fx(`tap`)}catch{}openGear(+n.dataset.i)});const n=g(`#pdr-auto`,d);n.addEventListener(`pointerdown`,()=>{clearTimeout(m);h=false;m=setTimeout(()=>{h=true;navigator.vibrate?.(12);if(!M())window.AUTO?.openSettings?.()},460)});const r=()=>clearTimeout(m);n.addEventListener(`pointerup`,r);n.addEventListener(`pointercancel`,r);n.addEventListener(`pointerleave`,r);n.addEventListener(`click`,e=>{e.stopPropagation();if(h){h=false;return}if(M())return;if(window.AUTO)AUTO.toggle();else g(`#bA`)?.click();Q()});n.addEventListener(`contextmenu`,e=>{e.preventDefault();if(!M())window.AUTO?.openSettings?.()});window.GR?.wire?.(g(`#pdr-drawer`,d));window.GR?.observe?.(g(`#pdr-drawer`,d));v=``;y=``;b=``;_=``;O=``;x=-1;Y();$();return d}function K(){H();if(p){p();p=null}if(d){d.remove();d=null}u=null;Y()}function q(){if(window.PDAY?.on&&PDAY.openTab){PDAY.openTab(1);if(u&&!u.hidden)return u}if(f&&f.isConnected){$();return f}document.querySelectorAll(`.k-pg:not(.pdr-pg), .r7-root`).forEach(e=>{const t=e.querySelector(`.hd .x, [data-x], .x`);if(t)t.click();else e.remove()});f=document.createElement(`div`);f.className=`pr k-pg pdr-pg`;f.setAttribute(`role`,`region`);f.setAttribute(`aria-label`,`장비 뽑기`);document.body.append(f);G(f,{closable:false});window.PMAIN?.tabOn?.(2);return f}function J(){if(f){const e=f;f=null;K();e.remove()}else if(u){u.hidden=true;Y()}}function Y(){if(f&&document.querySelector(`.k-pg:not(.pdr-pg), .r7-root`)){J();return}if(u&&!u.hidden&&document.querySelector(`.k-pg:not(.pdr-pg):not(.pm-pg):not(.mg-pg):not(.it-ov), .r7-root`)){J();return}const e=N();document.body.classList.toggle(`pdr-active`,e)}function X(){if(!d||!N())return;const e=g(`#pdr-mach-img`,d);if(!e)return;e.classList.remove(`t`);void e.offsetWidth;e.classList.add(`t`)}function et(e,t,n){const r=++k;if(!(t>=0)||n<=t){e.textContent=c(n);return}const i=performance.now(),a=o=>{if(r!==k)return;const s=Math.min(1,(o-i)/520);e.textContent=c(t+(n-t)*(1-(1-s)**3));if(s<1)requestAnimationFrame(a)};requestAnimationFrame(a)}function tt(){if(!d||!window.S)return;const e=c(S.gold||0);const t=c(S.gem||0);const n=typeof power===`function`?power():window.ST?.power?.()||100;const r=c(n);const i=WORK.step()||1;const a=ee();const o=typeof machT===`function`?machT():null;const l=typeof NX===`function`?NX():null;const u=!!(S.mach?.ready||l&&!o&&S.gold>=(typeof bulbGold===`function`?bulbGold():1e18));const f=s(`machine_wait`);const p=S.mach?.ready?`열기!`:o?hm(TM.left(o)):WORD2(`기계 ${i}단계`);const m=re();const h=ne();const _=[e,t,r,i,a,f?1:0,u?1:0,S.mach?.ready?1:0,p,m.show?`${m.text}:${Math.round(m.pct*50)}`:``,h.title,h.sub].join(`|`);if(_===v)return;v=_;g(`#pdr-gold b`,d).textContent=e;g(`#pdr-gem b`,d).textContent=t;const y=g(`#pdr-pow`,d);const b=g(`#pdr-pow-v`,d);if(b.textContent!==r){et(b,x,n);y.classList.toggle(`md`,r.length>=6&&r.length<7);y.classList.toggle(`xs`,r.length>=7);if(x>=0&&n>x){y.classList.remove(`pdr-pow-pop`);void y.offsetWidth;y.classList.add(`pdr-pow-pop`)}x=n}const C=g(`#pdr-mach-img`,d);if(C.getAttribute(`src`)!==a)C.src=a;C.classList.toggle(`pdr-mc-rdy`,!!S.mach?.ready);const w=g(`#pdr-lv-btn`,d);w.hidden=!f;g(`#pdr-lv-b`,w).textContent=p;w.classList.toggle(`pdr-rdy`,u);w.setAttribute(`aria-label`,WORD2(`뽑기 기계 ${i}단계${u?`, 등급업 가능`:``}`));g(`#pdr-lv-dot`,w).hidden=!u;const T=g(`#pdr-pity`,d);T.hidden=!m.show||!f;if(m.show&&f){g(`#pdr-pity-txt`,T).textContent=m.text;const e=g(`#pdr-pity-bar`,T);e.className=`l-bar ${m.barCls} thin`;e.style.setProperty(`--v`,Math.max(0,Math.min(1,m.pct)).toFixed(3));T.setAttribute(`aria-label`,m.aria)}g(`#pdr-nx-s`,d).textContent=h.sub}function Z(e=-1){if(!d||!window.S)return;const t=_===`sm`?60:72;const a=[];for(let e=0;e<12;e++)a.push(te(e));const o=t+`|`+C+`|`+a.map((e,t)=>e?`${e.grade}:${e.lv??``}:${e.plus}:${e.star}:${e.up?1:0}:${e.img}`:P(t)?`x`:`_`).join(`,`);if(o===y&&e<0)return;y=o;const s=g(`#pdr-drawer`,d);if(!s)return;let c=false;s.innerHTML=a.map((a,o)=>{if(!a){const e=P(o);if(e)return`<div class="l-slot lock" data-i="${o}" role="img" aria-label="${U(i[o])}, ${U(e)}"><img src="prime/art/p/e-${r[o]}.webp" alt=""><span class="one-lock-tag s">${U(window.GEARVIEW?.slot?.(o)?.opensAt||`승진`)}</span></div>`;return`<div class="l-slot" data-i="${o}" role="img" aria-label="${U(i[o])} 빈칸"><img src="prime/art/p/e-${r[o]}.webp" alt=""></div>`}const s=n[a.grade]||`F`;const l=typeof D8!==`undefined`&&D8.grades[a.grade]?.name||s;const u=`${l} 등급 ${i[o]}${a.lv!=null?`, `+a.lv+`레벨`:``}${a.plus?`, 연수 +`+a.plus:``}`;const d=C===o?`pdr-match`:``;const f=e===o?`pdr-hot`:``;if(a.grade>=6&&window.GR?.slot){c=true;const e=[f,d,a.up?`pdr-slot-up`:``].filter(Boolean).join(` `);return GR.slot(a.grade,a.img,{size:t-4,tag:false,lv:a.lv,plus:a.plus||0,stars:0,compact:true,cls:e,attr:`data-i="${o}" role="button" tabindex="0"`,label:u}).replace(/(<span class="gr-lv">)(?:Lv\.\s*)?(\d+)(?:레벨)?(<\/span>)/,`$1$2$3`)}const p=[`l-slot`,f,d].filter(Boolean).join(` `);const m=a.lv!=null?`<u>${U(a.lv)}</u>`:``;const h=a.plus?`<s>+${U(a.plus)}</s>`:``;const g=a.up?`<i class="pdr-up-ic" aria-hidden="true"></i>`:``;return`<button type="button" class="${p}" data-g="${s}" data-i="${o}" aria-label="${U(u)}"><img src="${U(a.img)}" alt="">${m}${h}${g}</button>`}).join(``);if(p){p();p=null}if(c&&window.GR?.manageGrid){p=GR.manageGrid(s,{maxActive:2,interval:2e3});GR.observe(s)}}function Q(){if(!d||!window.S)return;const e=WORK.step()||1;const t=window.AUTO?.batch?AUTO.batch(e):typeof multi===`function`?multi():1;const n=Math.max(0,Math.floor(S.cap||0));const r=(window.AUTO?.canAuto?AUTO.canAuto(e):e>=2)&&s(`auto_multi_draw`);const i=!!S.auto&&r;const a=i&&(M()||!!g(`.pop`));const o=window.AUTO?.steps?.find?.(e=>e.auto)?.lv||2;const l=!r&&e<o;const u=[e,t,n,r?1:0,i?1:0,a?1:0,l?1:0].join(`|`);if(u===b)return;b=u;g(`#pdr-cap b`,d).textContent=c(n);const f=g(`#pdr-pull-btn`,d);f.innerHTML=t>1?`뽑기 <img class="x" src="prime/art/i-mul.svg" alt="곱하기">${t}`:`뽑기`;f.classList.toggle(`off`,n<1);f.setAttribute(`aria-label`,t>1?WORD2(`장비 ${t}개 뽑기, 캡슐 ${c(n)}개 남음`):WORD2(`장비 뽑기, 캡슐 ${c(n)}개 남음`));const p=g(`#pdr-auto`,d);const m=g(`#pdr-auto-lk`,d);const h=g(`#pdr-cup`,d);p.hidden=!r;m.hidden=!l;if(l)m.querySelector(`small`).textContent=WORD2(`기계 ${o}단계`);h.hidden=true;if(r){p.classList.toggle(`on-auto`,i&&!a);p.classList.toggle(`paused`,a);p.querySelector(`b`).textContent=i?a?`대기`:`자동`:`자동`;p.setAttribute(`aria-pressed`,i?`true`:`false`)}}function $(){Y();if(!d||!window.S)return;ie();tt();le();Z(-1);Q()}if(typeof BUS!==`undefined`){BUS.on(`boot`,()=>{W();if(a.get(`tab`)===`draw`||a.get(`draw`)===`1`){setTimeout(()=>{if(!document.body.classList.contains(`pday-on`))q()},60)}});BUS.on(`tap`,(e,t,n)=>{if(window.FREE?.bulk||window.PDRAWFAST?.pouring||!N())return;const r=performance.now();if(r-T>60){w=[];X();R();d.classList.add(`pdr-burst`);clearTimeout(D);D=setTimeout(()=>d?.classList.remove(`pdr-burst`),2600)}T=r;w.push({t:e,i:t,q:n})});BUS.on(`wear`,(e,t,n)=>{if(N()&&S.auto){z({t,i:e,q:n},`바로 끼웠어요`,`wear`);setTimeout(()=>{if(d)Z(e)},0)}});for(const e of[`ui`,`wear`,`tap`,`promote`,`machine`,`bulb`,`day`,`dismantle`,`gift`]){BUS.on(e,()=>{if(!window.FREE?.bulk&&!window.PDRAWFAST?.pouring&&N())$()})}}addEventListener(`resize`,()=>{if(N())$()});setInterval(()=>{if(window.PDRAWFAST?.pouring)return;Y();if(N()&&!document.hidden)$()},180);window.DRAWTAB={mount:G,refresh:$,unmount:K,open:q,close:J,isActive:N,bounce:X,showCompare:t,clearCompare:H}})();
};
window.__D23.rest[108]=()=>{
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
window.__D23.rest[109]=()=>{
window.STAGE_ART_FILES=[`gear-h`,`gear-n`,`gear-sss-far`,`gear-sss-mid`,`gear-sss-near`,`gear-w`,`lose-night`,`s-hall`,`ss_beach_parasol`,`ss_frost_ac`,`ss_moon_rabbit`,`sss-chair-far`,`sss-chair-mid`,`sss-chair-near`,`sss-clock-far`,`sss-clock-mid`,`sss-clock-near`];window.STAGE_SVG_KEYS=[`gear-sss`,`sss-chair`,`sss-clock`];
};
window.__D23.rest[110]=()=>{
;(()=>{"use strict";const N=`#1d2733`;const e=()=>{if(window.STAGE_PATHS)return window.STAGE_PATHS;const e=typeof document!==`undefined`&&document.currentScript&&document.currentScript.src||typeof document!==`undefined`&&[...document.scripts].find(e=>/p-stage\.js(\?|$)/.test(e.src))?.src||``;if(e&&/\/tmp\/stage\//.test(e)){return{skinCut:`../../../pitch/cut/skin/`,skinArt:`../../../pitch-look/prime/skin/art/`,uiCut:`../../../pitch/cut/ui/`,stageArt:`../../../pitch/gen/stage/`,stageSvg:`../../../pitch-w-stage/prime/stage-art/`}}return{skinCut:`cut/skin/`,skinArt:`prime/skin-art/`,uiCut:`cut/ui/`,stageArt:`prime/stage-art/`,stageSvg:`prime/stage-art/`}};const n=e();const r=e=>window.__WEB_ASSETS__?.resolve?.(e)||e;const i=e=>window.SKIN22_ART?.src?.(e)||r(`${n.skinCut||`cut/skin/`}${e}.png`);const a=e=>window.PSKIN?.full?window.PSKIN.full(e):`${n.skinArt}b/${e}.webp`;const o=e=>r(`${n.uiCut}${e}.webp`);const s=e=>r(`${n.itemCut||(n.uiCut?n.uiCut.replace(/ui\/$/,`item/`):`cut/item/`)}${e}`);const c=e=>`${n.stageArt}${e}.webp`;const l=e=>`${n.stageSvg||n.stageArt}svg-${e}.js`;const u=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`];const d=6;const f=(e,t)=>{const n=Math.max(0,Math.min(11,Number(e??d)));const r=Math.max(0,Math.min(11,Number(t??8)));try{const e=typeof itemImg===`function`?itemImg(n,r):``;if(e)return e}catch{}return s(`gear-${u[n]}-${r<6?`lo`:`hi`}/${r%6+1}.png`)};const p=(e,t,n)=>{const r=Math.max(0,Math.min(11,Number(e??d)));const i=Math.max(0,Math.min(11,Number(t??8)));try{const e=typeof itemName===`function`?itemName(r,i):``;if(e)return e}catch{}return n};const m=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const ee=e=>m(e).replace(/([+-]?\d[\d.,]*(?:%p|%|배|만|억|개|초)?)/g,`<em class="stg-num">$1</em>`);const h=e=>{const t=Math.round(Number(e)||0);if(t>=99995e7&&window.PARTS2)return PARTS2.num(t);if(t>=99995e3)return(t>=1e10?Math.round(t/1e8).toLocaleString(`ko-KR`):+(t/1e8).toFixed(1))+`억`;if(t>=1e6)return Math.round(t/1e4).toLocaleString(`ko-KR`)+`만`;if(t>=1e5)return(Math.round(t/1e4*10)/10).toFixed(1).replace(/\.0$/,``)+`만`;return t.toLocaleString(`ko-KR`)};const g=()=>window.SAVE?.now?window.SAVE.now():Date.now();const te=()=>Boolean(typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches);const _=e=>{try{window.SND?.fx?.(e)}catch{}};const v={c_rain_poncho:{id:`c_rain_poncho`,name:`투명 우비 신입`,grade:`C`,equipIdx:3,speech:`비 오는 날엔 외근이 참 반갑습니다`,mateSay:`비 맞을까 봐 챙겨 두셨네요. 잘 어울려요`,perkName:`우비 방수`,perkLine:`공격력·체력 +0.5%`,stageKey:`grade-c`,cueKind:`none`,quietMs:300,totalMs:1200},b_cafe_beret:{id:`b_cafe_beret`,name:`창밖 보는 사람`,grade:`B`,equipIdx:4,speech:`점심시간에는 커피만 마시고 싶습니다`,mateSay:`오늘 점심은 이 차림으로 같이 가시죠`,perkName:`점심 여유`,perkLine:`공격력·체력 +1.0%`,stageKey:`grade-b`,cueKind:`none`,quietMs:380,totalMs:1450},a_hanbok_gat:{id:`a_hanbok_gat`,name:`빗줄기 정장`,grade:`A`,equipIdx:5,speech:`여섯 시에 곧장 나가겠습니다`,mateSay:`오, 오늘은 분위기가 확실히 다르시네요`,perkName:`가지고만 있어도`,perkLine:`공격력·체력 +1.8%`,stageKey:`grade-a`,cueKind:`none`,quietMs:500,totalMs:1750},s_castle_prince:{id:`s_castle_prince`,name:`사파이어 블레이저`,grade:`S`,equipIdx:6,speech:`금단추만큼 일도 반짝 끝내겠습니다`,mateSay:`그동안 애쓰신 보람이 여기 다 보이네요`,perkName:`금단추 광채`,perkLine:`공격력·체력 +3.0% · 방어력 +2.5%`,stageKey:`grade-s`,cueKind:`words`,cue:[`금단추 광채!`,`오늘 할 일 여섯 개가 빛난다`],quietMs:680,totalMs:2400},ss_beach_parasol:{id:`ss_beach_parasol`,name:`지중해 리넨`,grade:`SS`,equipIdx:7,speech:`휴가는 옷이 먼저 다녀왔습니다`,mateSay:`진짜 쉬러 가시는 것 같아서 다행이에요`,perkName:`바닷바람`,perkLine:`공격 속도 +3.5% · 회피 +1.8%p`,stageKey:`ss-beach`,cueKind:`words`,cue:[`바닷바람 도착!`,`휴가는 못 가도 옷은 다녀왔다`],quietMs:1e3,totalMs:2840},ss_moon_rabbit:{id:`ss_moon_rabbit`,name:`초승달 턱시도`,grade:`SS`,equipIdx:7,speech:`달 뜨기 전에 들어가 보겠습니다`,mateSay:`밤늦게까지 애쓰신 거 다 알고 있었어요`,perkName:`초승달 인사`,perkLine:`기술 피해 +7.0% · 멍때림 +1.2%p`,stageKey:`ss-moon`,cueKind:`words`,cue:[`초승달 인사!`,`달이 뜨기 전에 퇴근한다`],quietMs:1e3,totalMs:2840},ss_frost_ac:{id:`ss_frost_ac`,name:`빙하 정장`,grade:`SS`,equipIdx:7,speech:`할 말만 하고 나오겠습니다`,mateSay:`덕분에 오늘 회의실이 한결 시원해졌네요`,perkName:`찬바람 한마디`,perkLine:`치명타 피해 +7.5%p · 관통 +1.8%p`,stageKey:`ss-frost`,cueKind:`words`,cue:[`찬바람 한마디!`,`회의는 짧게, 퇴근은 빠르게`],quietMs:1e3,totalMs:2840},sss_golden_clock:{id:`sss_golden_clock`,name:`흑요석 쓰리피스`,grade:`SSS`,equipIdx:8,speech:`여섯 시입니다. 먼저 들어가 보겠습니다`,mateSay:`오늘 수고하셨어요. 6시 정각, 먼저 가세요`,perkName:`금시계 정각`,perkLine:`최종 피해 +1.8%p · 보스 피해 +3.5%`,stageKey:`sss-clock`,cueKind:`words`,cue:[`땡! 여섯 시 정각`,`금시계 바늘이 6에 닿았다`],quietMs:1e3,totalMs:3100},sss_rocket_chair:{id:`sss_rocket_chair`,name:`백장미 턱시도`,grade:`SSS`,equipIdx:8,speech:`얼룩 한 점 없이, 먼저 가 보겠습니다`,mateSay:`여태 제일 멋지세요. 오늘 저녁은 푹 쉬세요`,perkName:`장미 한 송이`,perkLine:`최종 피해 +1.6%p · 공격 속도 +3.0%`,stageKey:`sss-rocket`,cueKind:`words`,cue:[`장미 한 송이!`,`오늘은 얼룩 없이 퇴근한다`],quietMs:1e3,totalMs:3100},s_wind_corridor:{id:`s_wind_corridor`,name:`칼바람 롱코트`,grade:`S`,equipIdx:6,speech:`복도 좀 지나가겠습니다`,mateSay:`지나가시니까 서류가 먼저 비키던데요`,perkName:`칼바람 걸음`,stageKey:`grade-s`,cueKind:`words`,cue:[`칼바람 걸음!`,`서류가 알아서 길을 비킨다`],quietMs:680,totalMs:2400},s_bear_leave:{id:`s_bear_leave`,name:`아기곰 코트`,grade:`S`,equipIdx:6,speech:`잔소리는 코트가 대신 듣겠습니다`,mateSay:`폭신해 보여서 저까지 마음이 놓여요`,perkName:`폭신한 방패`,stageKey:`grade-s`,cueKind:`words`,cue:[`폭신한 방패!`,`잔소리가 닿기 전에 튕겨 나간다`],quietMs:680,totalMs:2400},s_singer_today:{id:`s_singer_today`,name:`샛별 재킷`,grade:`S`,equipIdx:6,speech:`앙코르는 내일 받겠습니다`,mateSay:`송년회 무대는 이제 걱정 없겠어요`,perkName:`앙코르`,stageKey:`grade-s`,cueKind:`words`,cue:[`앙코르!`,`송년회 무대는 이 재킷으로 끝`],quietMs:680,totalMs:2400},s_autumn_coat:{id:`s_autumn_coat`,name:`단풍 트렌치`,grade:`S`,equipIdx:6,speech:`깃 세웠습니다. 월요일도 괜찮습니다`,mateSay:`월요일인데 영화 주인공 같으세요`,perkName:`깃 세우기`,stageKey:`grade-s`,cueKind:`words`,cue:[`깃 세우기!`,`월요일 아침도 영화 한 장면`],quietMs:680,totalMs:2400},a_coffee_lord:{id:`a_coffee_lord`,name:`새벽 코트`,grade:`A`,equipIdx:5,speech:`얼음 커피는 겨울에도 포기 못 합니다`,mateSay:`손 시리실 텐데, 그래도 잘 어울려요`,perkName:`가지고만 있어도`,stageKey:`grade-a`,cueKind:`none`,quietMs:500,totalMs:1750}};const y={8:{id:`gear-sss`,name:`칼퇴 전설 시계`,grade:`SSS`,equipIdx:8,stageKey:`gear-sss`,cueKind:`vault`,speech:`이건 제가 챙기겠습니다`,mateSay:`드디어 나오네요. 이 자리 주인이 맞으세요`,perkName:`SSS 전설 장비`,perkLine:`공격력·체력 대폭 상승`,quietMs:1e3,totalMs:3100},9:{id:`gear-h`,name:`대청 마루 가보 시계`,grade:`가보`,equipIdx:9,stageKey:`gear-h`,cueKind:`hanok`,speech:`오래 버틴 사람 몫입니다`,mateSay:`오래 묵혀 둔 보람이 있네요. 정말 잘됐어요`,perkName:`가보 등급 장비`,perkLine:`집안 대대로 물려줄 명품`,quietMs:1e3,totalMs:3100},10:{id:`gear-n`,name:`국립 전시 국보 시계`,grade:`국보`,equipIdx:10,stageKey:`gear-n`,cueKind:`museum`,speech:`자리에 딱 맞게 놓겠습니다`,mateSay:`회사에 오래 남을 일이네요. 진심 축하드려요`,perkName:`국보 등급 장비`,perkLine:`전시실 한가운데 모실 명품`,quietMs:1e3,totalMs:3100},11:{id:`gear-w`,name:`세계 유산 시계`,grade:`세계 유산`,equipIdx:11,stageKey:`gear-w`,cueKind:`heritage`,speech:`오늘은 여기까지 하죠`,mateSay:`이런 날을 옆에서 보게 돼서 저도 기쁩니다`,perkName:`세계 유산 장비`,perkLine:`온 인류가 기억할 정점 장비`,quietMs:1e3,totalMs:3100}};const b={C:[`어제 정한 내용과 같습니다`,`비 맞을까 봐 챙겨 두셨네요. 잘 어울려요`],B:[`네, 라고 할 줄 아셨죠`,`오늘 점심은 이 차림으로 같이 가시죠`],A:[`저는 이미 퇴근했습니다`,`오, 오늘은 분위기가 확실히 다르시네요`],S:[`내일 이야기하죠`,`그동안 애쓰신 보람이 여기 다 보이네요`],SS:[`충분히 했습니다`,`진짜 쉬러 가시는 것 같아서 다행이에요`],SSS:[`먼저 들어가 보겠습니다`,`오늘 수고하셨어요. 6시 정각, 먼저 가세요`]};const ne={C:`grade-c`,B:`grade-b`,A:`grade-a`,S:`grade-s`,SS:`ss-beach`,SSS:`sss-clock`};const x={C:3,B:4,A:5,S:6,SS:7,SSS:8,가보:9,국보:10,"세계 유산":11};const C={"gear-sss":8,"gear-h":9,"gear-n":10,"gear-w":11};function w(e,t,n={}){const r=n.kind===`gear`||C[e]!=null||n.tier!=null&&Number(n.tier)>=8;if(r){const t=Math.max(8,Math.min(11,Number(n.tier??C[e]??8)));const r=y[t]||y[8];const i=n.slot??d;return{kind:`gear`,tier:t,slot:i,id:r.id,name:n.name||p(i,t,r.name),grade:r.grade,equipIdx:t,speech:n.speech||r.speech,mateSay:n.mateSay||r.mateSay,perkName:n.perkName||r.perkName,perkLine:n.perkLine||r.perkLine,stageKey:r.stageKey,cueKind:r.cueKind,quietMs:r.quietMs,totalMs:r.totalMs,img:n.img||f(i,t),webp:c(r.stageKey)}}const i=v[e];const a=typeof window!==`undefined`&&window.SKINDATA?.skins?.find(t=>t.id===e);const o=a?.grade||i?.grade||t||(e?.startsWith(`sss_`)?`SSS`:e?.startsWith(`ss_`)?`SS`:e?.startsWith(`s_`)?`S`:e?.startsWith(`a_`)?`A`:e?.startsWith(`b_`)?`B`:e?.startsWith(`c_`)?`C`:`S`);const s=i?.stageKey||(e?.startsWith(`gear-`)?e:ne[o]||`grade-s`);const l=(()=>{try{const t=window.PSKIN;if(!a||!t?.holdText)return null;const n=t.st?.()?.owned?.[e]?.star||1;const r=e=>String(e||``).split(` · `).slice(0,2).join(` · `);return a.perk?{n:a.perk.name,l:r(t.perkText(e,n))}:{n:`가지고만 있어도`,l:r(t.holdText(e,n))}}catch{return null}})();const u=n.perkName||l?.n||a?.perk?.name||i?.perkName||`가지고만 있어도`;const m=n.perkLine||l?.l||i?.perkLine||(a?.perk?.desc?a.perk.desc.split(`,`)[0]:`전투력이 올라요`);const[ee,h]=b[o]||b.S;const g={C:[300,1200,`none`],B:[380,1450,`none`],A:[500,1750,`none`],S:[680,2400,`awards`],SS:[1e3,2840,`parasol`],SSS:[1e3,3100,`clock`]}[o]||[680,2400,`awards`];return{kind:`skin`,id:e||`sss_golden_clock`,name:n.name||a?.name||i?.name||`전설의 한 벌`,grade:o,equipIdx:x[o]??6,joke:a?.joke||``,speech:n.speech||i?.speech||ee,mateSay:n.mateSay||i?.mateSay||h,perkName:u,perkLine:m,stageKey:s,cueKind:i?.cueKind||g[2],quietMs:i?.quietMs??g[0],totalMs:i?.totalMs??g[1],webp:c(s)}}const re=`<svg viewBox="0 0 292 368" aria-hidden="true">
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
  </svg>`;function se(e){const t={C:[`#98a6b4`,`#e3e9ee`,`#c3cdd6`],B:[`#4392fb`,`#d9eeff`,`#7cb8ff`],A:[`#de5590`,`#ffd94d`,`#f7a9c6`],S:[`#ff9d2b`,`#ffd94d`,`#f2574c`],SS:[`#f2574c`,`#ffe252`,`#ff9d2b`],SSS:[`#1597a1`,`#a5f0ec`,`#5fe0dc`],가보:[`#5fe3c8`,`#ffd94d`,`#1c4254`],국보:[`#ffd94d`,`#74e0c8`,`#209e88`],"세계 유산":[`#5cd3ff`,`#ffe252`,`#ff99cc`]}[e]||[`#ff7ec7`,`#ffe252`,`#3fc4ff`];const[n,r,i]=t;return`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
          
          <rect width="390" height="170" fill="#1e3c6b"/>
          <rect y="170" width="390" height="140" fill="#c94b7d"/>
          <rect y="310" width="390" height="140" fill="#f7894a"/>
          <rect y="450" width="390" height="170" fill="#ffd26a"/>
          <rect y="620" width="390" height="224" fill="#2c3e52"/>
          
          <circle cx="195" cy="340" r="126" fill="#fff3bd" stroke="${N}" stroke-width="3.5"/>
          <circle cx="195" cy="340" r="96" fill="#ffd94d"/>
          
          <circle cx="195" cy="340" r="146" fill="none" stroke="#ff7ec7" stroke-width="6" stroke-dasharray="14 10"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g class="stg-pendulum">
            <line x1="195" y1="156" x2="195" y2="520" stroke="${N}" stroke-width="10"/>
            <line x1="195" y1="156" x2="195" y2="520" stroke="#ffd94d" stroke-width="5"/>
            <circle cx="195" cy="524" r="24" fill="#ffd94d" stroke="${N}" stroke-width="4"/>
            <circle cx="195" cy="524" r="12" fill="#fff4d8"/>
          </g>
          
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="-10" y="76" width="66" height="540" fill="#9c4520"/>
            <rect x="6" y="76" width="22" height="540" fill="#d9752b" stroke="none"/>
            <rect x="334" y="76" width="66" height="540" fill="#9c4520"/>
            <rect x="362" y="76" width="22" height="540" fill="#d9752b" stroke="none"/>
            
            <path d="M-10 76H400V128Q195 70 -10 128z" fill="#243a54"/>
          </g>
          
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M36 124h42v138l-21-22-21 22z" fill="#ff7ec7"/>
            <path d="M48 142h18v72l-9-10-9 10z" fill="#ffd94d" stroke="none"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M312 124h42v138l-21-22-21 22z" fill="#3fc4ff"/>
            <path d="M324 142h18v72l-9-10-9 10z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-10 562H400V854H-10z" fill="#2c3f54"/>
            <path d="M-10 618H400M-10 682H400M-10 752H400" stroke="#1d2733" stroke-width="3.5"/>
            <path d="M24 562L76 508H314L366 562z" fill="#ffd94d"/>
            <path d="M88 562L126 512H264L302 562z" fill="#f2574c"/>
            <path d="M62 854L96 562H294L328 854z" fill="#c92e28"/>
            <path d="M80 854L108 562H122L98 854zM310 854L282 562H268L292 854z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,crowd:[[`c-l1`,`npc-work/3`],[`c-r1`,`npc-clan/2`],[`c-l2`,`npc-book/3`],[`c-r2`,`npc-shop/3`]],particleKind:`petal`})}if(e===`sss-rocket`){return r({rays:[`#3fc4ff`,`#ffe252`,`#ff7ec7`],podium:{top:`#dff5ff`,side:`#3fc4ff`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <rect width="390" height="150" fill="#0f2547"/>
          <rect y="150" width="390" height="150" fill="#1c4c87"/>
          <rect y="300" width="390" height="150" fill="#3c8ad1"/>
          <rect y="450" width="390" height="150" fill="#8fd6f7"/>
          <rect y="600" width="390" height="244" fill="#1a2f47"/>
          
          <g fill="#fff4be">
            <path d="M74 110l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>
            <path d="M316 128l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/>
            <path d="M126 196l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
            <path d="M270 184l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
          </g>
          
          <ellipse cx="195" cy="316" rx="188" ry="48" transform="rotate(-14 195 316)" fill="none" stroke="#ffd94d" stroke-width="6"/>
          <ellipse cx="195" cy="316" rx="188" ry="48" transform="rotate(14 195 316)" fill="none" stroke="#ff7ec7" stroke-width="5"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <rect x="6" y="120" width="46" height="440" fill="#365470"/>
            <path d="M6 160l46 40M52 160l-46 40M6 240l46 40M52 240l-46 40M6 320l46 40M52 320l-46 40" stroke="#7eb4d9" stroke-width="4"/>
            <rect x="338" y="120" width="46" height="440" fill="#365470"/>
            <path d="M338 160l46 40M384 160l-46 40M338 240l46 40M384 240l-46 40M338 320l46 40M384 320l-46 40" stroke="#7eb4d9" stroke-width="4"/>
          </g>
          
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M52 146l56 14-56 26z" fill="#ff9d2b"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M338 146l-56 14 56 26z" fill="#ffd94d"/>
          </g>
          
          <g class="stg-cloud-drift-l" fill="#ffffff" stroke="${N}" stroke-width="3.5">
            <path d="M-30 510a44 44 0 0 1 78-24 54 54 0 0 1 92 4v86H-30z"/>
          </g>
          <g class="stg-cloud-drift-r" fill="#ffffff" stroke="${N}" stroke-width="3.5">
            <path d="M242 504a46 46 0 0 1 82-20 48 48 0 0 1 92 20v86H242z"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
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
          
          <rect width="390" height="170" fill="#2a9bd4"/>
          <rect y="170" width="390" height="160" fill="#70cdf2"/>
          <rect y="330" width="390" height="100" fill="#c7f2ff"/>
          
          <circle cx="308" cy="186" r="52" fill="#fff4be" stroke="${N}" stroke-width="3.5"/>
          <circle cx="308" cy="186" r="36" fill="#ffd94d"/>
          <path d="M22 214h104a18 18 0 0 0-4-34 26 26 0 0 0-50-8 20 20 0 0 0-50 18z" fill="#ffffff" stroke="${N}" stroke-width="3"/>
          
          <rect y="410" width="390" height="150" fill="#18a6a8" stroke="${N}" stroke-width="3.5"/>
          <rect y="454" width="390" height="36" fill="#46cfc4"/>
          <rect y="600" width="390" height="244" fill="#d99f5e"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g class="stg-wave-bob" stroke="${N}" stroke-width="3.5" stroke-linecap="round" fill="none">
            <path d="M-10 492q32-16 64 0t64 0 64 0 64 0 64 0 64 0 64 0" stroke="#ffffff" stroke-width="8"/>
            <path d="M-10 492q32-16 64 0t64 0 64 0 64 0 64 0 64 0 64 0" stroke="${N}" stroke-width="3"/>
          </g>
          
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
          
          <circle cx="298" cy="182" r="56" fill="#70cdf2" stroke="${N}" stroke-width="3.5"/>
          <path d="M268 158q20-12 36 8t26 14q-8 26-34 26t-34-16z" fill="#74e0c8" stroke="${N}" stroke-width="2.5"/>
          
          <g fill="#ffd94d">
            <path d="M56 140l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>
            <path d="M138 198l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
            <path d="M342 266l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M12 426h78l-10 92H22z" fill="#bd7d3e"/>
            <ellipse cx="51" cy="426" rx="39" ry="11" fill="#e2b176"/>
            <rect x="44" y="344" width="14" height="82" rx="4" transform="rotate(-14 51 385)" fill="#f2cf96"/>
            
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
          
          <g fill="#e6f8ff" stroke="${N}" stroke-width="3" stroke-linejoin="round">
            <polygon points="30,90 54,90 42,154"/>
            <polygon points="84,90 104,90 94,136"/>
            <polygon points="286,90 306,90 296,136"/>
            <polygon points="336,90 360,90 348,154"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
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
          
          <rect x="66" y="128" width="258" height="404" rx="16" fill="#fff4d8" stroke="${N}" stroke-width="4"/>
          <rect x="82" y="144" width="226" height="372" rx="10" fill="#ffe5a3" stroke="#d98b1e" stroke-width="3"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
          <g stroke="${N}" stroke-width="4" stroke-linejoin="round">
            <path d="M-8 60H86Q56 260 28 548H-8z" fill="#c92e28"/>
            <path d="M-8 60H44Q30 250 10 548H-8z" fill="#8f1814" stroke="none"/>
            <path d="M398 60H304Q334 260 362 548H398z" fill="#c92e28"/>
            <path d="M398 60H346Q360 250 380 548H398z" fill="#8f1814" stroke="none"/>
            <path d="M-6 334q44 12 72-10M396 334q-44 12-72-10" fill="none" stroke="#ffd94d" stroke-width="9"/>
            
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
        </svg>`,crowd:[[`c-l1`,`npc-shop/3`],[`c-r1`,`npc-work/3`]],particleKind:`petal`})}if(e===`grade-a`){return r({rays:[`#f7a9c6`,`#ffd94d`],podium:{top:`#ffd3e3`,side:`#c23c75`,rim:`#ffd94d`},back:`${n}<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="390" height="200" fill="#5c1236"/>
          <rect y="200" width="390" height="220" fill="#a82d63"/>
          <rect y="420" width="390" height="150" fill="#de5590"/>
          <rect y="570" width="390" height="274" fill="#7a1f48"/>
          
          <g fill="#c23c75" opacity="0.55">
            <polygon points="75,180 115,220 75,260 35,220"/>
            <polygon points="315,180 355,220 315,260 275,220"/>
            <polygon points="75,300 115,340 75,380 35,340"/>
            <polygon points="315,300 355,340 315,380 275,340"/>
          </g>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g class="stg-flag-l" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M26 116h44v146l-22-22-22 22z" fill="#de5590"/>
            <path d="M38 134h20v82l-10-10-10 10z" fill="#ffd94d" stroke="none"/>
          </g>
          <g class="stg-flag-r" stroke="${N}" stroke-width="3.5" stroke-linejoin="round">
            <path d="M320 116h44v146l-22-22-22 22z" fill="#de5590"/>
            <path d="M332 134h20v82l-10-10-10 10z" fill="#ffd94d" stroke="none"/>
          </g>
        </svg>`,front:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-10 554H400V854H-10z" fill="#7a1f48" stroke="${N}" stroke-width="4"/>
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
          
          <g stroke="#7a5230" stroke-width="3.5" opacity="0.6">
            <path d="M60 150V562M128 150V562M195 150V562M262 150V562M330 150V562"/>
            <path d="M0 230H390M0 314H390M0 398H390M0 482H390"/>
          </g>
          <rect y="562" width="390" height="282" fill="#8c5b32"/>
        </svg>`,mid:`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          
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
    </div>`}function A(e){const t={8:`gear-sss`,9:`gear-h`,10:`gear-n`,11:`gear-w`}[e];if(!t)return``;return k(t)}const rt=e=>({SSS:`sss`,SS:`ss`,S:`s`})[e]||`a`;const it=e=>({...O(e.stageKey),hasTriArt:false,hasLiveSvg:false,svgPending:null,artKey:`skn22`,mid:``,front:``,back:`<span class="skn-sc" data-g="${m(e.grade)}"><i class="fx22-stage" data-fx="${rt(e.grade)}"></i>${[`S`,`SS`,`SSS`].includes(e.grade)?`<i class="fx22-rays"></i><b class="skn-gl"><i class="fx22-glints"></i></b>`:``}</span>`});const at=e=>{const t=v[e.id]?.cue;return t?`<b class="stg-cue-bang l-duo" data-t="${m(t[0])}">${m(t[0])}</b><span class="l-tape orange stg-cue-sub">${m(t[1])}</span>`:``};let j=null;function M(e={}){if(j)j.close(`replace`);const t=w(e.id||(e.kind===`gear`?`gear-sss`:`sss_golden_clock`),e.grade,e);const n=t.kind===`gear`;const r=t.grade===`SSS`||t.equipIdx>=8;const c=t.grade===`SS`;const l=t.kind===`gear`?O(t.stageKey,true):it(t);const u=e.mount||document.body;const d=Boolean(e.mount&&e.mount!==document.body);const f=Boolean(e.reduced)||te();const p=Boolean(e.still);const v=e.phase?Math.max(1,Math.min(6,Number(e.phase))):null;const y=e.power!==false;const b=Number(e.powerFrom??124e3);const ne={3:1500,4:3200,5:6500,6:11200,7:15200,8:24500,9:36e3,10:52e3,11:78e3}[t.equipIdx]||15e3;const x=Number(e.powerTo??b+ne);const C=Math.max(0,x-b);const ue=typeof document!==`undefined`&&document.body.offsetHeight>0&&document.body.offsetHeight<=720;const T=window.GR?.badge?window.GR.badge(t.equipIdx,{size:`sm`}):`<span class="l-tape orange">${m(t.grade)}</span>`;const E=n?t.equipIdx===9?`mint`:t.equipIdx===10?`orange`:`orange`:r||t.grade===`S`?`orange`:c?`coral`:`mint`;const de={3:4,4:6,5:8,6:10,7:12,8:12,9:12,10:14,11:16}[t.equipIdx]??10;const D=document.createElement(`div`);D.className=`stg-ov pr`+(d?` is-inline`:``)+(f||p?` is-reduced`:``)+(ue?` stg-sm`:``);D.setAttribute(`role`,`dialog`);D.setAttribute(`aria-modal`,`true`);D.setAttribute(`aria-label`,`${t.grade} ${t.name} 등장 무대`);const k=e.heroSrc||e.img||(n?t.img:i(t.id));const A=n?s(`gear-watch-hi/3.png`):a(t.id);const rt=l.hasTriArt?l.crowd.slice(0,2):l.crowd;const at=n?ae:re;const M=n?oe(false):ie(false);const N=n?oe(true):ie(true);const ot=e.ctaWear||(n?`끼우기`:`바로 입기`);const F=e.ctaSub===``?``:e.ctaSub||(n?`보관함`:`한 번 더`);D.innerHTML=WORD2(`
      <div class="stg-frame${t.kind===`gear`?``:` skn22s`}${l.hasTriArt?` has-tri-art`:``}${l.hasLiveSvg?` has-live-svg`:``}" data-p="1" data-kind="${m(t.kind)}" data-grade="${m(t.grade)}" data-skin="${m(t.id)}" data-stage="${m(l.artKey||t.stageKey)}"${l.svgPending?` data-svg-pending="${m(l.svgPending)}"`:``}>
        
        <div class="stg-world" aria-hidden="true">
          <div class="stg-layer stg-layer-back">${l.back}</div>
          <div class="stg-rays-wrap">${le(l.rays)}</div>
          <div class="stg-layer stg-layer-mid">${l.mid}</div>
          <div class="stg-layer stg-layer-front">${l.front}</div>
        </div>

        
        <div class="stg-intro" aria-hidden="true">
          <div class="stg-leak">${se(t.grade)}</div>
          <div class="stg-closet">
            <div class="stg-closet-body">${at}</div>
            <div class="stg-door stg-door-l">${M}</div>
            <div class="stg-door stg-door-r">${N}</div>
          </div>
        </div>

        
        <div class="stg-cue">${ce(t)}</div>

        
        <div class="stg-cast">
          <div class="stg-podium">${tt(l.podium)}</div>
          ${n?`<div class="stg-gear-shadow" aria-hidden="true"></div>`:``}
          <div class="stg-impact-ring" aria-hidden="true"></div>
          <div class="stg-hero-wrap">
            ${n?`<div class="stg-gear-showcase"><img class="stg-hero-img" src="${m(k)}" alt="${m(t.name)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${m(A)}';}"></div>`:`<img class="stg-hero-img" src="${m(k)}" alt="${m(t.name)}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${m(A)}';}">`}
          </div>
          ${rt.map(([e,t])=>`<img class="stg-crowd ${e}" src="${m(o(t))}" alt="">`).join(``)}
        </div>

        
        <span class="stg-land-bang" aria-hidden="true">쿵!</span>

        
        <div class="stg-particles" aria-hidden="true">${nt(l.particleKind,de)}</div>

        
        <header class="stg-top-ui">
          <div class="stg-plate-row">
            <h1 class="l-plate ${E} stg-title-plate">
              <b class="stg-title-txt l-duo" data-t="${m(t.grade)} 등장!">${m(t.grade)} 등장!</b>
            </h1>
          </div>
          <span class="l-tape white stg-speech">"${m(t.speech)}"</span>
        </header>

        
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

        
        <div class="stg-hud-right">
          <button type="button" class="l-btn sm slate stg-skip-btn" data-stg-act="skip">건너뛰기</button>
          <button type="button" class="l-x stg-close-btn" data-stg-act="close" data-x="1" aria-label="닫기"></button>
        </div>
      </div>
    `);u.appendChild(D);const I=D.querySelector(`.stg-frame`);const L=l.svgPending?et(I,l.svgPending):Promise.resolve(true);const R=D.querySelector(`[data-stg-pw]`);const z=g();const B=t.equipIdx>=8;let V=[];let H=0;let U=1;let W=false;let st=null;const G=new Promise(e=>{st=e});const K=()=>{V.forEach(e=>clearTimeout(e));V=[];if(H){cancelAnimationFrame(H);H=0}};const q=(e,t)=>{const n=setTimeout(()=>{if(!W&&D.isConnected)t()},e);V.push(n)};const J=()=>{if(f||p)return;I.classList.remove(`is-shake`);void I.offsetWidth;I.classList.add(`is-shake`)};const Y=()=>{if(!R||C<=0||f||p||v){if(R)R.textContent=h(x);return}if(B&&window.FEEL&&typeof window.FEEL.roll===`function`){P={usedFeel:true,tier:t.equipIdx,from:b,to:x};window.FEEL.roll(R,b,x,{fmt:h,duration:530}).then(e=>{if(!W&&D.isConnected&&!e?.cancelled){R.textContent=h(x);J()}});return}P={usedFeel:false,tier:t.equipIdx,from:b,to:x};const e=B?530:320;const n=performance.now();const r=t=>{if(W||!R.isConnected)return;const i=Math.min(1,(t-n)/e);const a=1-Math.pow(1-i,3);R.textContent=h(b+(x-b)*a);if(i<1)H=requestAnimationFrame(r);else{R.textContent=h(x);if(B)J()}};H=requestAnimationFrame(r)};const X=e=>{U=Math.max(1,Math.min(6,e));I.setAttribute(`data-p`,String(U));if(!v){if(U===1)_(`boxshake`);else if(U===2){J();_(`knock`)}else if(U===3)_(`popper`);else if(U===4){if(t.equipIdx>=6)J();_(`rare`)}else if(U===5){_(`power`);Y()}}};const Z=()=>{K();X(6);if(R)R.textContent=h(x)};const Q=(e=`close`)=>{if(W)return;W=true;K();D.remove();if(j===$)j=null;st?.({action:e,kind:t.kind,id:t.id,tier:t.equipIdx,grade:t.grade})};D.addEventListener(`click`,n=>{n.stopPropagation();const r=n.target.closest(`[data-stg-act]`);if(r){const n=r.dataset.stgAct;if(n===`skip`){Z();return}if(n===`close`){e.onClose?.(t);Q(`close`);return}if(n===`wear`){e.onWear?.(t);Q(`wear`);return}if(n===`again`){e.onAgain?.(t);Q(`again`);return}return}if(!v&&U<5){if(n.isTrusted&&g()-z<260)return;Z()}});const $={el:D,setPhase:X,skip:Z,close:Q,done:G,ready:L};j=$;if(v){X(v);if(R)R.textContent=v===5?h(Math.round(b+C*.72)):h(x)}else if(f){X(6)}else{const n=e.quick22?Math.min(200,t.quietMs):t.quietMs;const r=t.cueKind&&t.cueKind!==`none`;const i=Math.max(800,t.totalMs-n);X(1);if(r){q(n,()=>X(2));q(n+Math.round(i*.26),()=>X(3));q(n+Math.round(i*.48),()=>X(4));q(n+Math.round(i*.72),()=>X(5));q(t.totalMs,()=>X(6))}else{q(n,()=>X(3));q(n+Math.round(i*.34),()=>X(4));q(n+Math.round(i*.68),()=>X(5));q(t.totalMs,()=>X(6))}}return G}async function t(e=[],t={}){const n=Array.isArray(e)?e:[];const r=n.filter(e=>{const t=w(e.id||(e.kind===`gear`?`gear-sss`:``),e.grade,e);return t.equipIdx>=6});const a=t.topOnly&&r.length>1?[[...r].sort((e,t)=>w(t.id,t.grade,t).equipIdx-w(e.id,e.grade,e).equipIdx)[0]]:r;for(const e of a){await M({...e,mount:t.mount,ctaWear:`계속 보기`,ctaSub:w(e.id,e.grade,e).kind===`gear`?`끼우기`:`바로 입기`})}if(t.skipSummary)return{played:a.length,total:n.length};const o=t.mount||document.body;const s=document.createElement(`div`);s.className=`stg-batch-ov pr`;s.setAttribute(`role`,`dialog`);s.setAttribute(`aria-modal`,`true`);s.setAttribute(`aria-label`,`${n.length}회 뽑기 결과`);const c=n.map(e=>{const t=w(e.id||(e.kind===`gear`?`gear-sss`:``),e.grade,e);const n=e.img||(t.kind===`gear`?t.img:i(t.id));return`<div class="stg-batch-cell" data-g="${m(t.grade)}"><img src="${m(n)}" alt="${m(t.name)}"><span>${m(t.grade)}</span></div>`}).join(``);s.innerHTML=`<section class="l-paper stg-batch-card">
      <div class="stg-batch-hd"><h2>${n.length}회 결과</h2><span class="l-tape mint">S 이상 ${r.length}건</span></div>
      <div class="stg-batch-grid">${c}</div>
      <div class="stg-batch-foot">
        <button type="button" class="l-btn big orange" data-stg-batch="ok">확인</button>
      </div>
    </section>`;o.appendChild(s);return new Promise(e=>{s.addEventListener(`click`,t=>{if(t.target.closest(`[data-stg-batch="ok"]`)){s.remove();e({played:a.length,total:n.length})}})})}let P=null;let ot=``;let F=0;const I=e=>{const t=g();if(ot===e&&t-F<1200)return false;ot=e;F=t;return true};const L=()=>{try{return typeof window.power===`function`?window.power():window.ST?.power?.()||124e3}catch{return 124e3}};const R=(e,t)=>{const n=e?.g||e?.item||null;const r=L();let i=null;try{i=(typeof S!==`undefined`?S:window.S)?.gear?.[t]||null}catch{}try{const e=window.ST?.cmp&&n&&typeof n===`object`?ST.cmp(t,ST.wornAs?ST.wornAs(t,n):n):null;if(e){let n=false;try{n=Boolean(window.AUTO?.isLocked?.(t,i))}catch{}const a=Number(e.p0??r),o=Number(e.p1??a+(e.d||0));const s=(e.rows||[]).filter(e=>e.d>0&&e.name&&e.val).slice(0,2).map(e=>`${e.name} ${e.val}`).join(` · `);return{p0:a,p1:o,old:i,win:o>a,direct:o>a&&!e.warn&&!n,perk:s?{perkName:`끼우면`,perkLine:s}:{}}}}catch{}const a=Math.max(0,Number(e?.up)||0);return{p0:r,p1:r+a,old:i,win:a>0,direct:false}};let z={key:``,until:0};const B=(e,t,n)=>{const r=`${e}-${t}`;z={key:r,until:Infinity};Promise.resolve(n).then(()=>{if(z.key===r)z.until=g()+1500})};const V=(e,t)=>z.key===`${e}-${t}`&&g()<z.until;const H=(e,t)=>{const n=window.openCompare;if(typeof n!==`function`)return;let r=0;const i=()=>{clearTimeout(r);if(window.openCompare===a)window.openCompare=n};const a=function(r,a,...o){i();if(r&&Number(r.i)===t&&Number(r.t)===e&&typeof a===`function`){a();return null}return n.call(this,r,a,...o)};window.openCompare=a;r=setTimeout(i,80)};const U=`.full:not(.stg-ov),.pop,.dim,.sy,.sp-pan,.at-pop,.at-unlock`;const W=()=>new Promise(e=>{if(!document.querySelector(U)){e();return}const t=setInterval(()=>{if(!document.querySelector(U)){clearInterval(t);e()}},180)});async function st(e,t,n){await W();const r=R(e,n);const i=M({kind:`gear`,tier:t,slot:n,name:e.itemName||e.item?.name,img:e.itemImg||e.item?.img,powerFrom:Number(e?.power?.from??r.p0),powerTo:Number(e?.power?.to??r.p1),ctaWear:r.direct?r.old?`교체하기`:`끼우기`:r.win?`견줘 보기`:`확인`,ctaSub:r.direct?`견줘 보기`:``,...r.perk,onWear:()=>{if(r.direct)H(t,n)}});B(t,n,i);return i}function G(){const e=window.RV;if(!e||e._stgBridged)return;e._stgBridged=true;const t=e.show;if(typeof t===`function`){e.show=function(e={},...n){const r=Number(e?.grade??e?.t??0);const i=Number(e?.slot??e?.i??d);if(r>=8&&e?.stage!==false&&I(`gear-${r}-${i}`))return st(e,r,i);return t.call(this,e,...n)}}const n=e.open;if(typeof n===`function`){e.open=function(e={},...t){const r=Number(e?.grade??e?.t??0);const i=e?.kind||`pull`;if(r>=8&&(i===`pull`||i===`gift`||i===`promote`)&&e?.stage!==false&&I(`gear-${r}-${e?.item?.slot??e?.slot??0}`)){const t=Number(e?.power?.to??L());const n=Number(e?.power?.from??t);const i=M({kind:`gear`,tier:r,slot:e?.item?.slot??e?.slot??d,name:e?.item?.name||e?.name,img:e?.item?.img||e?.img,powerFrom:n,powerTo:t,ctaWear:e?.more?.primaryLabel||`확인`,ctaSub:e?.more?.singleBtn?``:e?.more?.subLabel||``});B(r,e?.item?.slot??e?.slot??d,i);return{el:j?.el,close:()=>j?.close(`close`),skip:()=>j?.skip(),done:i}}return n.call(this,e,...t)}}const r=e.giftFromGame;if(typeof r===`function`){e.giftFromGame=function(e={},...t){const n=Number(e?.t??0);if(n>=8&&I(`gear-${n}-${e?.i??0}`)){if(e.e?.isConnected)e.e.remove();const t=L();return M({kind:`gear`,tier:n,slot:e.i??d,powerFrom:Number(e.p??t),powerTo:t,ctaWear:`뽑으러 가기`,ctaSub:WORD2(`기계 화면`),onWear:()=>e.leave?.(),onAgain:()=>e.back?.(),onClose:()=>e.back?.()})}return r.call(this,e,...t)}}const i=e.fromLegacy;if(typeof i===`function`){e.fromLegacy=function(e,t=false,n=0,...r){const a=Number(e??0);if(a>=8&&I(`rv-legacy-${a}-${n}`)){return M({kind:`gear`,tier:a,slot:n,power:false,ctaWear:`확인`,ctaSub:``})}return i.call(this,e,t,n,...r)}}}function K(){const e=window.DRAWTAB;if(!e||e._stgBridged||typeof e.showCompare!==`function`)return;e._stgBridged=true;const t=e.showCompare;e.showCompare=function(n,r,i){const a=Number(n?.t??0);const o=Number(n?.i??d);const s=R(n,o);if(a>=8&&s.win&&!V(a,o)&&I(`gear-${a}-${o}`)){const c=()=>{try{t.call(e,n,r,i)}catch{}};const l=M({kind:`gear`,tier:a,slot:o,powerFrom:s.p0,powerTo:s.p1,ctaWear:s.direct?s.old?`교체하기`:`끼우기`:`견줘 보기`,ctaSub:s.direct?`견줘 보기`:``,...s.perk,onWear:()=>{if(s.direct){try{r?.()}catch{}}else c()},onAgain:c,onClose:c});B(a,o,l);return true}return t.call(this,n,r,i)}}let q=false;function J(e){const t=e.querySelector(`.skn-man img, .skn-sil img`);const n=t?.getAttribute(`src`)||``;const r=/\/([a-z0-9_]+?)(?:-face)?\.(?:webp|png)/i.exec(n);return r?r[1]:e.querySelector(`[data-wear]`)?.dataset?.wear||e.querySelector(`[data-3d]`)?.dataset?.[`3d`]||``}function Y(e){if(!e||e.classList.contains(`skn22`))return;const t=J(e);if(!t)return;const n=w(t);if(e.dataset.stgId===n.id&&e.querySelector(`:scope > .stg-bg-embed`))return;e.dataset.stgId=n.id;e.classList.add(`stg-upgraded`);e.querySelector(`:scope > .stg-bg-embed`)?.remove();e.insertAdjacentHTML(`afterbegin`,k(n.id))}function X(e){if(!e||e.classList.contains(`stg-gear-upgraded`))return;const t=Number(e.dataset.t||0);if(t<8)return;const n=e.querySelector(`.rvl-place`);if(!n)return;const r=A(t);if(!r)return;e.classList.add(`stg-gear-upgraded`);n.insertAdjacentHTML(`beforeend`,r)}const Z=e=>{const t=/([\d.,]+)\s*(만|억|조)?/.exec(e.querySelector(`.skn-pow em`)?.textContent||``);return t?Math.round(Number(t[1].replace(/,/g,``))*({만:1e4,억:1e8,조:1e12}[t[2]]||1)):0};let Q=1;const $=()=>{let e=null;try{e=typeof SKIN!==`undefined`?SKIN:null}catch{}if(!e||e._stgBridged||typeof e.draw!==`function`)return;try{const t=e.draw;e.draw=function(e,n=1,...r){Q=n;return t.call(this,e,n,...r)};e._stgBridged=true}catch{}};const ct=e=>{if(e.dataset.stgFast||e.classList.contains(`done`))return;e.dataset.stgFast=`1`;const t=J(e);if(!t||Q>1&&w(t).equipIdx<6)return;e.style.visibility=`hidden`;e.querySelector(`[data-skip]`)?.click();setTimeout(()=>{e.style.visibility=``},90)};function lt(e){if(!e)return;const t=J(e);if(!t)return;if(false){e.dataset.stgId=t;e.classList.add(`stg-op-upgraded`);e.querySelector(`:scope > .stg-bg-embed`)?.remove();e.insertAdjacentHTML(`afterbegin`,k(t))}if(e.dataset.stgPlayed)return;if(e.matches(`.skn-op.skn-r1.done`)){e.dataset.stgPlayed=`1`;if(!I(`skin1-${t}`))return;const n=L();M({id:t,powerFrom:Math.max(0,n-Z(e)),powerTo:n,onWear:()=>e.querySelector(`[data-wear]`)?.click(),onAgain:()=>e.querySelector(`[data-again]`)?.click(),onClose:()=>e.querySelector(`[data-x]`)?.click()})}else if(e.matches(`.skn-op.skn-r10.done`)){const n=w(t);e.dataset.stgPlayed=`1`;if(n.equipIdx>=6&&I(`skin10-${t}`)){const n=L();M({id:t,powerFrom:Math.max(0,n-Z(e)),powerTo:n,ctaWear:`10회 결과 보기`,ctaSub:`옷장 가기`,onAgain:()=>e.querySelector(`[data-closet]`)?.click()})}}}function ut(e){if(!e||e.dataset.stgPlayed)return;const t=e.matches?.(`.pm-gf-wrap.got`)?e:e.querySelector?.(`.pm-gf-wrap.got`);if(!t)return;const n=t.querySelector(`.pm-got-pic [data-g]`);const r=t.querySelector(`.pm-got-pic img[src*="gear-"]`);const i=r?.getAttribute(`src`)||``;const a=/gear-([a-z]+)-(lo|hi)\/(\d+)\.(?:png|webp)/i.exec(i);const o=a?Math.max(0,u.indexOf(a[1])):d;const s=a?(a[2]===`hi`?6:0)+(Number(a[3])-1):-1;const c=n?Number(n.dataset.g):s;if(c<8)return;e.dataset.stgPlayed=`1`;if(!I(`mach-gift-${c}-${o}`))return;const l=L();const p=t.closest(`.mg-gf`)||t;M({kind:`gear`,tier:c,slot:o,img:i||f(o,c),powerFrom:l,powerTo:l,ctaWear:`뽑으러 가기`,ctaSub:WORD2(`기계 화면`),onWear:()=>p.querySelector(`[data-tap]`)?.click(),onAgain:()=>p.querySelector(`[data-ok]`)?.click(),onClose:()=>p.querySelector(`[data-ok]`)?.click()})}function dt(){G();K();$();if(q||typeof MutationObserver===`undefined`||!document.body)return;q=true;const e=e=>{if(!(e instanceof Element))return;if(e.matches?.(`.skn-op:not(.done)`))ct(e);if(e.matches?.(`.skn-stage`))Y(e);e.querySelectorAll?.(`.skn-stage`).forEach(Y);if(e.matches?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`))lt(e);e.querySelectorAll?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`).forEach(lt);if(e.matches?.(`.rvl[data-t]`))X(e);e.querySelectorAll?.(`.rvl[data-t]`).forEach(X);if(e.matches?.(`.mg-gf, .pm-gf-wrap.got`))ut(e);e.querySelectorAll?.(`.mg-gf, .pm-gf-wrap.got`).forEach(ut)};const t=new MutationObserver(t=>{G();K();for(const n of t){if(n.type===`attributes`&&n.target instanceof Element){const e=n.target.closest?.(`.skn-stage`);if(e)Y(e);const t=n.target.closest?.(`.skn-op.skn-r1, .skn-op.skn-r10, .skn-r10-s`);if(t)lt(t);continue}n.addedNodes.forEach(t=>e(t))}});t.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:[`src`,`class`]});e(document.body);setTimeout(()=>{G();K();$()},300)}if(typeof document!==`undefined`){if(document.body)dt();else document.addEventListener(`DOMContentLoaded`,dt,{once:true})}window.STAGE={play:M,playBatch:t,backdrop:k,gearBackdrop:A,meta:w,hook:dt,ready:()=>j?.ready||Promise.resolve(true),loadSvg:E,close:()=>j?.close(`close`),setPhase:e=>j?.setPhase(e),get _lastRoll(){return P},SKINS:v,GEARS:y}})();
};
window.__D23.rest[111]=()=>{
;(()=>{"use strict";if(window.OFFICE?._v>=2)return;const D=`prime/office-art/`,e=`prime/art/`,t=`prime/art/p/`;const Q=`#342520`,i=24;const a=[`수습`,`사원`,`대리`,`팀장`,`본부장`,`사장`,`부회장`,`회장`];const o=[2,3,7,12,20,40,88,99],s=[`0.5평`,`1평`,`2평`,`5평`,`12평`,`30평`,`60평`,`99평`];const c=[7,18,3,12,22,9,0,15,5,20,11,2,17,8,23,4,13,19,6,1,16,10,21,14];const l=9*36e5,u=864e5;const d=(e,t=document)=>t.querySelector(e);const f=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const p=(e,t,n)=>Math.max(t,Math.min(n,e));const m=(e,t)=>{try{const n=e();return n===undefined?t:n}catch{return t}};const h=()=>typeof S!==`undefined`?S:window.S||{};const g=()=>window.SAVE?.now?SAVE.now():Date.now();const _=()=>Math.floor((g()+l)/u);const v=e=>m(()=>SND.fx(e));const y=()=>document.body.classList.contains(`still`)||m(()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,false);const b=e=>{const t=d(e);return!!t&&!t.hidden&&t.style.display!==`none`};const x=e=>m(()=>window.OPEN?.is?OPEN.is(e):true,true);const C=()=>{const e=h().mobSt;let t=0;for(const n of[e?.kills,e?.bosses])for(const e in n||{})t+=+n[e]||0;return t};function w(){const e=h(),t=_();if(!e.office||typeof e.office!==`object`)e.office={day:t,n:0,base:C(),seen:0};if(e.office.day!==t)e.office={day:t,n:0,base:C(),seen:0};return e.office}const T=()=>{const e=w();return Math.max(0,(e.n|0)+Math.max(0,C()-(e.base||0)))};function ee(e=1){const t=w();t.n=(t.n|0)+Math.max(0,e|0);m(()=>SAVE.touch());return T()}m(()=>BUS.on(`gohome`,e=>ee(e||1)));const E=e=>({no:o[e],py:s[e],rk:a[e]});const n=()=>x(`social_chat`)||!!(window.PTALK&&(window.OFFICE_PREVIEW===true||h().r>=1));const te=()=>h().shop?.trips||{};const ne=e=>m(()=>TM.list.find(t=>t.kind===e),null);const O=e=>{const t=Math.max(1,Math.ceil(m(()=>TM.left(e),0)/6e4));return t>=60?`${Math.floor(t/60)}시간${t%60?` ${t%60}분`:``}`:`${t}분`};const re=()=>d(`#it-mis`)?.dataset.s||``;const k={roof:{t:`퇴근 명부`,lock:`codex_ward_openui`,go:()=>window.PAFTER?PAFTER.open():window.PBOOK?.open?PBOOK.open(1):openBook(1)},team:{t:`우리 팀`,lock:`team_and_office`,go:()=>openTeam(0),say:()=>b(`#tm-pt`)&&d(`#tm-pt.dt1`)?`키워 주세요`:``,sub:()=>{const e=m(()=>TEAMS.metN().length,0);return e?`${e}명`:``}},annex:{t:`별관 다리`,lock:`clan_annex`,go:()=>openClan(),say:()=>b(`#bI .dot`)&&d(`#bI .dot`)?`이번 주 상이요`:``,sub:()=>window.CLAN?.s?.in?`${CLAN.s.floor}층`:``},talk:{t:`사내 대화`,lock:`social_chat`,free:n,go:()=>x(`social_chat`)&&window.openTalk?openTalk():PTALK.open(`list`),say:()=>m(()=>PTALK.unread(),0)>0?`톡 왔어요`:``},friends:{t:`친구와 커피`,lock:`social_friends`,go:()=>openFriends(`list`),say:()=>b(`#news [data-b=friend] u`)?`한 잔 해요`:``},ward:{t:`의상실`,lock:`codex_ward_openui`,go:()=>openWard(),say:()=>d(`#bC .dot`)?.textContent&&b(`#bC .dot`)?`새 옷 왔어요`:``},line:{t:`상사 방`,lock:`boss_one_line_preset`,go:()=>openLine(),say:()=>b(`#bL .ln-dt`)?`할 말 있어요?`:``},codex:{t:`자료실 · 도감`,lock:`codex_ward_openui`,go:()=>openBook(-1),say:()=>m(()=>CODEX.gifts().length,0)?`상 받아요`:``},guest:{t:`접견실`,lock:`boss_consumables`,go:()=>{const e=d(`#it-mis`);e?e.click():x(`hard_guest`)?ITEMS.openGuest():ITEMS.openBox()},say:()=>{const e=re();return!e?``:e.startsWith(`box`)?`배달 왔어요`:`손님 왔어요`}},mail:{t:`우편함`,go:()=>openMail(`gift`),say:()=>b(`#news [data-b=mail] u`)?`편지 왔어요`:``},sched:{t:`일정표`,go:()=>OPEN.openSchedule(),sub:()=>`${m(()=>OPEN.day(),1)}일째`},trip:{t:`주차장 · 외근`,lock:`team_trips`,go:()=>openTrip(),say:()=>te().home?.length?`다녀왔어요`:``,sub:()=>{const e=ne(`trip`);return e?`${O(e)} 뒤 와요`:``}},machine:{t:WORD2(`기계실`),lock:`machine_wait`,go:()=>openMachine(0),say:()=>h().mach?.ready?`준비 끝났어요`:``,sub:()=>{const e=ne(`mach`);return e?`${O(e)} 남음`:``}},seat:{t:`내 방`,lock:`my_room`,go:()=>ROOM.open(`view`,{over:1}),say:()=>d(`#bR .dot`)?.textContent&&b(`#bR .dot`)?h().room?.guest?`손님 왔어요`:`새 방이에요`:``},next:{t:`다음 자리`,go:()=>window.openCareer?openCareer(1):openRank(0),say:()=>{const e=m(()=>PMAIN.readPromo(),null);return e?.rdy||e?.termRdy?`올라오세요`:``}}};window.PCLOSED?.rooms(k);const A=[{k:`login`,t:`설정`,im:t+`gear.webp`,on:()=>!!(window.LOGIN?.open||window.openSettings),go:()=>window.LOGIN?.open?LOGIN.open():openSettings()},{k:`hit`,t:`소리`,im:t+`k-bell.webp`,on:()=>!!window.HIT?.menu,go:()=>{const e=d(`#snd`);HIT.menu(e||document.body,()=>{SND.toggle();if(e){e.textContent=SND.on?`소리 켬`:`소리 끔`;e.classList.toggle(`off`,!SND.on)}})}},{k:`away`,t:`자리 비움`,im:t+`k-nap.webp`,on:()=>x(`idle_core`)&&!!d(`#sh-side [data-w=away]`),go:()=>d(`#sh-side [data-w=away]`).click(),dot:()=>m(()=>SHOPT.awayOf().cap>=1,false)},{k:`att`,t:`출근 도장`,im:e+`i-card.svg`,on:()=>x(`free_3000`)||!!d(`#sh-side [data-w=att]`),go:()=>j()?d(`#sh-side [data-w=att]`).click():FREE.board(),dot:()=>j()?m(()=>SHOPT.attReady(),false):!!m(()=>FREE.ready,false)},{k:`ind`,t:`현장`,im:t+`bag-B.webp`,on:()=>typeof inds===`function`,go:()=>inds()},{k:`bag`,t:`준비물`,im:t+`k-boxes.webp`,on:()=>x(`boss_consumables`)&&!!window.ITEMS?.openBag,go:()=>ITEMS.openBag(`fight`)},{k:`speed`,t:`배속`,im:e+`i-ff2.svg`,on:()=>x(`speed_pass`)&&!!window.SPEED?.open,go:()=>SPEED.open()},{k:`auto`,t:`자동 뽑기`,im:e+`i-auto.svg`,on:()=>x(`auto_multi_draw`)&&!!m(()=>AUTO.canAuto(WORK.step()),false),go:()=>AUTO.openSettings()},{k:`study`,t:`자격증`,im:t+`k-memo.webp`,on:()=>x(`cert_study`)&&typeof openStudy===`function`,go:()=>openStudy()},{k:`road`,t:`승진 길`,im:t+`paybag.webp`,on:()=>window.OFFICE_PREVIEW===true||h().r>=7,go:()=>window.openCareer?openCareer(1):openRank(0),dot:()=>!!m(()=>PMAIN.readPromo().termRdy,false)},{k:`pour`,t:`100개 쏟기`,im:e+`i-capbag.svg`,on:()=>j()&&!!d(`#fd-more`)&&m(()=>h().free.n>=FREE.days.length&&h().cap>=FREE.pour,false),go:()=>d(`#fd-more`).click()}];const j=()=>!h().free||!window.FREE||!!h().free.done||!x(`free_3000`)||/[?&]fd=0/.test(location.search);const M=e=>{const t=k[e];return!t?.lock||(t.free?t.free():x(t.lock))};function N(e){if(window.OFFICE_PREVIEW===true&&M(e))return``;const t=m(()=>OPEN.why(k[e].lock),null);if(!t)return`곧 문을 열어요`;if(t.queued)return`내일 열려요`;if(t.leftDays>0)return`${{1:`내일`,2:`이틀 뒤`,3:`사흘 뒤`,4:`나흘 뒤`,5:`닷새 뒤`}[t.leftDays]||t.leftDays+`일 뒤`} 열려요`;const n=m(()=>OPEN.data.byId[k[e].lock],null),r=n?.selfRule?.rank;if(n?.selfRule?.week)return`${n.selfRule.week}주차를 마치면 열려요`;if(r!=null&&h().r<r)return`${a[r]}부터 열려요`;if(n?.selfRule?.weekClear)return`${n.selfRule.weekClear}주차까지 가면 열려요`;return`곧 문을 열어요`}function P(){const e={};for(const t in k)if(M(t)&&(t!==`next`||h().r<7)){const n=m(k[t].say||(()=>``),``);if(n)e[t]=n}return e}const ie=()=>Object.keys(P()).length+A.filter(e=>e.dot&&m(e.on,false)&&m(e.dot,false)).length;const ae=[[`brand`,`content`],[`sales`,`venture`],[`server`,`auto`],[`fund`,`account`]];function oe(e){const t=h(),n=m(()=>FACE.of(undefined,e,undefined,`happy`),null);if(n?.hasNewArt&&n.moods?.happy)return n.moods.happy;if(e<2)return D+`h-c${e}.webp`;const r=p(t.job>=0?t.job:1,0,3),i=e>2&&t.r>2?t.team||0:t.career?.look||0;const a=m(()=>CAREER.of(r,i).id,``)||ae[r][i?1:0];return D+`h-${a}${e===2?1:e===3?2:e<7?3:4}.webp`}const se=()=>m(()=>{const e=[];(TEAMS.crew(false)||[]).forEach((t,n)=>{const r=window.TMD?.members?.[t.n],i=r?.art||(n?`cut/b/custom/${1+(t.n??n)%12}.webp`:`prime/art/p/mate.webp`);if(e.length<3&&!/custom\/1\.png$/.test(i)&&!e.some(e=>e.img===i))e.push({name:r?.name||`팀원`,img:i})});return e},[])||[];function ce(){const e=p(h().r||0,0,7),t=E(e),n=e<7?E(e+1):null;const r=[{no:8,k:[`team`,`annex`],w:[1.04,1]},{no:6,k:[`talk`,`friends`],w:[1,1.1]},{no:5,k:[`ward`,`line`],w:[1.04,1]},{no:4,k:[`codex`,`guest`],w:[1.1,1]},{no:1,k:[`mail`,`sched`],w:[1.1,1]},{no:t.no,k:[`seat`],mine:1}];if(n)r.push({no:n.no,k:[`next`],next:1});if(window.NOCAP?.on)for(let e=r.length;e--;){const t=r[e],n=t.k.filter(e=>!NOCAP.noRoom(k[e]));if(!n.length)r.splice(e,1);else if(n.length<t.k.length){t.k=n;t.w=[1]}}window.PCLOSED?.floors(r);r.sort((e,t)=>t.no-e.no);let i=[];if(r[0].no<99)i.push({at:0,hi:99,lo:r[0].no+1});for(let e=0;e<r.length-1;e++)if(r[e].no-r[e+1].no>1)i.push({at:e+1,hi:r[e].no-1,lo:r[e+1].no+1});i=i.sort((e,t)=>t.hi-t.lo-(e.hi-e.lo)).slice(0,4).map(e=>({...e,rows:1}));for(let e=0,t=4-i.length;t>0;t--,e=(e+1)%Math.min(2,i.length))i[e].rows++;let a=0;i.sort((e,t)=>e.at-t.at).forEach(e=>{e.i0=a;a+=e.rows*6});const o=[];r.forEach((e,t)=>{const n=i.find(e=>e.at===t);if(n)o.push({win:n});o.push(e)});o.push({no:`B1`,k:[`trip`,`machine`],w:[1,1],under:1},{no:`B2`,k:[`manage`],under:1,keys:1});return o}const F=(e,t)=>c.indexOf(e)<t;function le(e){const t=`#6d5b4f`,n=`#62463c`;return[`<path d="M4 34h36v-7H4z" fill="`+n+`"/><path d="M24 27v-9h11v9z" fill="`+n+`"/><circle cx="15" cy="17" r="5" fill="`+t+`"/><path d="M8 27c0-6 14-6 14 0z" fill="`+t+`"/>`,`<path d="M4 34h36v-5H4z" fill="`+n+`"/><path d="M7 29V15h9v14z" fill="`+n+`"/><circle cx="28" cy="18" r="5" fill="`+t+`"/><path d="M20 29c0-7 16-7 16 0z" fill="`+t+`"/>`,`<circle cx="22" cy="13" r="5" fill="`+t+`"/><path d="M14 34V24q0-5 8-5t8 5v10z" fill="`+t+`"/><path d="M31 21h5v6h-5z" fill="`+n+`"/>`,`<circle cx="13" cy="16" r="4.6" fill="`+t+`"/><path d="M6 34v-8q0-5 7-5t7 5v8z" fill="`+t+`"/><circle cx="31" cy="14" r="4.6" fill="`+n+`"/><path d="M24 34v-9q0-5 7-5t7 5v9z" fill="`+n+`"/>`,`<path d="M4 34h36v-6H4z" fill="`+n+`"/><path d="M9 28q0-5 6-5h6v5z" fill="`+t+`"/><circle cx="24" cy="23" r="5" fill="`+t+`"/><path d="M30 14h7M30 9h5" stroke="`+n+`" stroke-width="2"/>`,`<path d="M4 4h36v12H4z" fill="#ffc35a"/><path d="M4 8h36M4 12h36" stroke="#d99a3c" stroke-width="1.4"/><path d="M4 34h36v-6H4z" fill="`+n+`"/><circle cx="22" cy="21" r="4.6" fill="`+t+`"/><path d="M15 29c0-6 14-6 14 0z" fill="`+t+`"/>`][e%6]}const ue=(e,t)=>`<svg class="pofc-pane${t?` pofc-off`:``}" data-pi="${e}" viewBox="0 0 44 38" aria-hidden="true"><g class="pofc-lit"><path d="M3 3h38v32H3z" fill="#ffe08a"/>${le(e*5+(e>>2))}</g><g class="pofc-night"><path d="M3 3h38v32H3z" fill="#4a352d"/><path d="M9 32 20 6h6L15 32z" fill="#6f4f44"/></g><path d="M3.4 3.2 41 2.8l-.4 32.4-37.2-.2z" fill="none" stroke="${Q}" stroke-width="2.6" stroke-linejoin="round"/><path d="M1.6 36.6h41" stroke="${Q}" stroke-width="2.6" stroke-linecap="round"/></svg>`;const I=e=>e>=18?2:e>=8?1:0;function de(e,t,n){const r=[{a:`#8fd0ec`,b:`#bfe5f3`,cl:`#ffffff`,far:`#a3cfe0`,near:`#83b6cb`,win:`#d6eef6`,dirt:`#9a7a5c`,dirt2:`#836549`,road:`#f1e2c4`},{a:`#f3b17c`,b:`#ffd9a0`,cl:`#fff0d3`,far:`#d99c86`,near:`#b97a70`,win:`#ffe39c`,dirt:`#8d6b50`,dirt2:`#77573f`,road:`#c5b3a6`},{a:`#543c33`,b:`#705044`,cl:`#705d51`,far:`#63473d`,near:`#4c362f`,win:`#ffd94d`,dirt:`#55453b`,dirt2:`#463830`,road:`#6e5b4f`}][e];const i=390,a=Math.round(t*.3);const o=(e,t,n)=>`<path transform="translate(${e} ${t}) scale(${n})" d="M4 34q-14-2-10-14 4-10 15-7 3-15 19-12 11 2 13 12 14-6 21 5 5 13-8 16z" fill="${r.cl}"/>`;const s=Array.from({length:8},(e,t)=>`q${t%2?26:22} ${t%3?-24:-34} ${t%2?52:48} 0`).join(``);const c=(t,i,a,o,s)=>{let c=`<path d="M${t} ${n}V${a}h${i}V${n}z" fill="${o}"/>`+(s%2?`<path d="M${t+i*.3} ${a}v-16h${i*.4}v16z" fill="${o}"/>`:`<path d="M${t+i*.5} ${a}v-26" stroke="${o}" stroke-width="3"/>`);for(let o=a+14,l=0;o<n-24;o+=26,l++)for(let n=0;n<3;n++)if((l*3+n*5+s)%4)c+=`<path d="M${t+5+n*(i-10)/3} ${o}h${(i-22)/3}v10h-${(i-22)/3}z" fill="${r.win}" opacity="${e===2?(l+n+s)%5?.16:.8:.55}"/>`;return c};const l=n;return`<svg viewBox="0 0 ${i} ${t}" width="${i}" height="${t}" aria-hidden="true">
      <path d="M0 0h${i}v${t}H0z" fill="${r.a}"/><path d="M0 ${a}${s}V${t}H0z" fill="${r.b}"/>
      ${e===2?`<path d="M338 34a22 22 0 1 0 18 34 18 18 0 0 1-18-34z" fill="#ffd94d"/>${[[40,40],[92,22],[150,58],[262,26],[300,84],[18,128],[376,150],[8,300],[383,390]].map(([e,t],n)=>`<path d="M${e} ${t-4}l1.4 2.6 2.6 1.4-2.6 1.4L${e} ${t+4}l-1.4-2.6L${e-4} ${t}l2.6-1.4z" fill="#fff4d8" opacity="${n%3?.9:.6}"/>`).join(``)}`:e===1?`<circle cx="334" cy="74" r="30" fill="#ffe9b0"/><circle cx="334" cy="74" r="21" fill="#fff6dc"/>`:``}
      <g class="pofc-drift">${o(14,34,.95)}${o(250,18,.7)}${o(306,96,.8)}${o(-26,210,.8)}${o(356,330,.8)}${o(-34,470,.7)}</g>
      ${c(-34,46,l*.42,r.far,1)}${c(378,46,l*.5,r.far,2)}${c(-22,40,l*.66,r.near,3)}${c(372,44,l*.74,r.near,5)}${c(-30,50,l*.86,r.far,4)}${c(368,50,l*.9,r.far,6)}
      <path d="M0 ${n}h${i}v${t-n}H0z" fill="${r.dirt}"/><path d="M0 ${n+70}q8-7 16 0v${t}H0zM374 ${n+104}q8-8 16 0v${t}h-16z" fill="${r.dirt2}"/>
      ${[[7,34],[382,48],[5,150],[384,170],[9,230]].map(([e,t])=>`<path d="M${e-4} ${n+t}q4-7 9-1 1 6-5 6-5 0-4-5z" fill="${r.road}" opacity=".5"/>`).join(``)}
      <path d="M0 ${n-5}h${i}v11H0z" fill="${r.road}"/><path d="M0 ${n+6}h${i}" stroke="${Q}" stroke-width="2.4"/>
    </svg>`}const et=e=>`<svg class="pofc-mini" viewBox="0 0 98 34" aria-hidden="true">${Array.from({length:i},(t,n)=>`<path data-mi="${n}" class="${F(n,e)?`pofc-moff`:``}" d="M${1+n%8*12.2} ${1+Math.floor(n/8)*11.4}h9.6v8.8h-9.6z"/>`).join(``)}</svg>`;const tt=`<svg class="pofc-fence" viewBox="0 0 160 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 6v33M148 6v33" stroke="${Q}" stroke-width="7" stroke-linecap="round"/><path d="M12 6v33M148 6v33" stroke="#cbbfb7" stroke-width="3" stroke-linecap="round"/><path d="M3 9.5 157 8v16.5L3 26z" fill="#ffd94d"/><path d="M14 25.8 26 9.2h13L27 25.6zM45 25.4 57 8.9h13L58 25.3zM76 25.2 88 8.6h13L89 25zM107 24.9 119 8.4h13l-12 16.4zM138 24.6 150 8.1h7V17l-6 7.6z" fill="${Q}"/><path d="M3 9.5 157 8v16.5L3 26z" fill="none" stroke="${Q}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;const nt={codex:[1,1],friends:[0,1]};let L=null,R=null,z=0,B=null,V=0,H=``,U=null,W=[];const G=(e,t,n=``)=>`<img class="${t}" data-src="${e}" alt="${f(n)}" draggable="false">`;function rt(e,t,n){if(e===`team`)return`<span class="pofc-crew">${se().map(e=>G(e.img,`pofc-mate`,e.name)).join(``)}</span>${t?`<em class="pofc-say pofc-say-team">${f(t)}</em>`:``}`;const r=t?`<em class="pofc-say">${f(t)}</em>`:``,i=e=>`<span class="pofc-who">${r}${e}</span>`;if(e===`seat`)return i(G(window.ME25?.worn()&&ME25.full()||oe(h().r||0),`pofc-hero`,`나`));if(e===`next`){const e=oe(h().r||0),t=oe((h().r||0)+1);return i(e===t?G(D+`roof-cat2.webp`,`pofc-seatcat`,`자리를 맡아 둔 고양이`):G(t,`pofc-hero`,`다음 직급의 나`))}const a=t||I(n)===2?2:1;return i(G(`${D}m-${e}-${a}.webp`,`pofc-man${nt[e]?.[a-1]?` pofc-half`:``}${t?` pofc-wave`:``}`))}function it(e,t,n,r){const i=k[e],a=p(h().r||0,0,7),o=M(e),s=n[e]||``,c=e===`seat`?E(a):e===`next`?E(a+1):null;const l=c?`${i.t} · ${c.rk}`:i.t,u=o||c?c?c.py:m(i.sub||(()=>``),``):``;const d=c?`rm-seat${e===`seat`?a:a+1}`:`rm-${e}`;const g=!o&&/^내일/.test(N(e));return`<button type="button" class="pofc-room pofc-r-${e}${o?``:` pofc-shut`}${s?` pofc-call`:``}" data-rm="${e}" data-bg="${D}${d}.webp" aria-label="${f(o?`${l}${s?`, `+s:``}`:`${l}, ${N(e)}`)}">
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
window.__D23.rest[112]=()=>{
;(()=>{const e=(e,t=document)=>t.querySelector(e),t=(e,t=document)=>[...t.querySelectorAll(e)],n=e=>Array.from({length:e},(e,t)=>t);const r=(e,t,n)=>Math.max(t,Math.min(n,e)),i=e=>+e.toFixed(1),a=`#342520`,o=`#2a2422`,s=`#ffd94d`,c=`#2cc0a2`;const l=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const u=e=>{const t=String(e).charCodeAt(String(e).length-1)-44032;return t>=0&&t<11172?t%28:0},d=e=>e+(u(e)?`이`:`가`);const f=(e,t=1.9)=>e>=1?1:e<=0?0:1+(t+1)*(e-1)**3+t*(e-1)**2,p=e=>1-(1-r(e,0,1))**3,m=e=>(e=r(e,0,1),e<.5?4*e**3:1-(2-2*e)**3/2);const h=e=>`prime/art/p/`+e+`.webp`;const g=[5,3,2,8,9,11,7,14,10,12,17,15,4,22,13,21,18,0];const _=e=>[...new Set([...RANKX.mateOf(),...g])].slice(0,e);const v=()=>{try{return TEAMS.today()+1}catch{return 1}};const y=e=>window.TMD?.ranks?.[e];const b=[`pen`,`shield`,`suit`,`tie`,`shoes`,`glasses`,`watch`,`bag`,`cup`,`ear`,`badge`,`hat`],x=[`F`,`E`,`D`,`C`,`B`,`A`,`S`,`SS`,`SSS`,`H`,`N`,`W`],C=e=>{const t=window.GEARBRIDGE?.state?.slots[e]?.t;return t>=0?`data-g="${x[t]}"`:``},w=e=>{const t=window.GEARBRIDGE?.state?.slots[e]?.t;return h(t>=0?`${b[e]}-${x[t]}`:`e-${b[e]}`)};const T=e=>{const t=window.OPEN;if(!e||t?.is?.(e)!==false)return``;const n=t.why(e);return n.comingSoon?`곧 이사 와요.`:n.queued?`내일부터`:n.dayOk?``:`서버 ${n.serverDay}일째부터`};function E(e){const t=e.r,n=y(t-1)||{},r=y(t)||{},i=RANKX,a=e=>t=>i.icon(e,t),o=e=>t=>`<img src="${h(e)}" alt="" style="width:${t}px;height:${t}px;object-fit:contain">`;const s=(e,t,n=``)=>`${e}${n} <i>→</i> <em>${t}${n}</em>`,c=window.SIX22?.SHOW?.[t],u=window.GROW2,d=e=>window.OPEN?.is?.(e)!==false;const f=(e,t)=>u?.bonus?.(e)?.[t]||(t===`train`?window.G2DATA?.gear?.train?.cap?.[e]:0)||0,p=!!window.TEAMG?.weeklyTeam20?.({r:Math.max(3,t)});const m={train:()=>({pic:e=>`<img src="prime/art/i-book.svg" alt="" style="width:${e}px;height:${e}px;object-fit:contain">`,name:`연수 한도`,val:d(`gear_training`)?s(f(t-1,`train`),f(t,`train`),`단계`):`<em>${window.G2DATA?.gear?.train?.openWeek||6}주차 마치면 열려요</em>`}),self:()=>({pic:e=>`<img src="prime/art/p/k-plane.webp" alt="" style="width:${e}px;height:${e}px;object-fit:contain">`,name:`계발 한도`,val:s(f(t-1,`self`),f(t,`self`),`칸`)}),seats:()=>({pic:a(`team`),name:`팀원 자리`,val:s(n.seats,r.seats,`칸`)}),first:()=>({pic:o(`k-fist`),name:c[0],val:s(c[1],c[2])}),card:()=>({pic:a(`corpcard`),name:`사장님 카드`,val:`하루 `+s(n.corpCard,r.corpCard,`번`)}),id:()=>({pic:a(`idcard`),name:`사원증`,val:`<em>내 이름이 생겼어요</em>`}),name:()=>({pic:o(`mail`),name:`첫 명함`,val:`<em>${l(e.to||r.name)}</em>`}),power:()=>({pic:o(`k-fist`),name:`내 힘`,val:`<em>${ST.PROMO}배</em>`})};const g=typeof S!==`undefined`?S:window.S,_=e.job>=0?e.job:g?.job,v=window.DEPT22?.PERK?.[_];const b={1:[o(`paybag`),`월급날`,`매일 월급이 들어와요`],2:[e=>`<img src="${v?.art||h(`stamp-obj`)}" alt="" style="width:${e}px;height:${e}px;object-fit:contain">`,`부서 특기`,v?`${v.name}: ${v.line}`:`부서마다 이기는 법이 달라요`],3:[a(`team`),`내 팀`,d(`team_and_office`)?TMD.text.main.nextShort[3]:window.PROMO39?.on?.()?`팀장이 되면 함께 싸워요`:`12주차를 마치면 함께 싸워요`],4:[o(`k-fist`),c?.[0]||`한 주 기술 칸`,c?`${c[1]}에서 ${TXT23.ro(c[2])} 늘어요`:`한 칸 늘어요`],5:[a(`corpcard`),`사장님 카드`,`하루 한 번 셋 가운데 하나가 공짜예요`],6:[o(`heart`),`금요일 아침 회복`,`체력이 가득 차서 보스를 만나요`],7:[o(`badge-S`),c?.[0]||`한 주 첫 기술`,c?`${c[1]}에서 ${TXT23.ro(c[2])} 올라요`:`S등급으로 시작해요`]}[t];const x={1:[`id`,`power`],2:[`name`,`train`],3:[`train`,`self`],4:[`train`,p?`self`:`seats`],5:[c&&`first`,p?`train`:`seats`,`self`],6:[`train`,p?`self`:`seats`],7:[`card`,`train`]}[t].filter(Boolean).slice(0,2).map(e=>m[e]());return{big:{pic:b[0],name:b[1],line:b[2],wait:t===5?T(`team_and_office`):``},side:x}}function D(e){const t=e.r,n=y(t-1)||{},r=y(t)||{},i=[[`전투력`,nf(e.pow0),nf(e.pow1),1]];if(RANKX.goodSec(e))i.push([`같은 적과의 싸움`,e.sec0.toFixed(1)+`초`,e.sec1.toFixed(1)+`초`,2]);else i.push([`공격, 체력, 방어`,``,ST.PROMO+`배`,2]);if(t===3)i.push([`함께 싸우는 사람`,`혼자`,`나와 ${TMD.fieldAt23?TMD.fieldAt23(3):r.field}명`]);else if(r.seats>n.seats&&!window.TEAMG?.weeklyTeam20?.({r:t}))i.push([window.OFFICE_PREVIEW===true?`팀원 정식 자리`:`팀원 자리`,n.seats+`칸`,r.seats+`칸`]);else if(t===2)i.push([`부서 특기`,`없음`,`생김`]);else if(r.corpCard>n.corpCard)i.push([`사장님 카드`,`하루 ${n.corpCard}번`,`하루 ${r.corpCard}번`]);else if(window.SIX22?.SHOW?.[t])i.push(SIX22.SHOW[t].slice());else if(t===1)i.push([`월급`,`없음`,`매일`]);else i.push([`금요일 아침`,``,`체력 가득`]);return i}const O=(e,t,n,r=`#fff`)=>`<path d="M${e} ${t}h${n}a${i(n*.16)} ${i(n*.16)} 0 0 0 ${i(-n*.07)} ${i(-n*.3)}a${i(n*.24)} ${i(n*.24)} 0 0 0 ${i(-n*.44)} ${i(-n*.08)}a${i(n*.2)} ${i(n*.2)} 0 0 0 ${i(-n*.31)} ${i(n*.12)}a${i(n*.14)} ${i(n*.14)} 0 0 0 ${i(-n*.18)} ${i(n*.26)}Z" fill="${r}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`;const k=(e,t,r,a,o,s=`#ffe39a`,c=1)=>{const{B:l}=RANKX,u=Math.max(1,Math.floor((r-12)/22)),d=Math.min(26,Math.floor((a-18)/30));return l(e,t,r,a,2,o,3.5)+n(d).map(r=>n(u).map(n=>(r*7+n*5+c)%3?`<path d="M${i(e+10+n*22)} ${t+14+r*30}h11v14h-11Z" fill="${(r*5+n*3+c)%4?s:`#ffffff55`}"/>`:``).join(``)).join(``)};const ee=(e,t)=>{const{P:n,X:r}=RANKX;return`<g>${n(`M-118 -6L-58 -16L-58 4Z`,e.m)+n(`M-126 -26L-112 -26L-104 6L-122 6Z`,e.d)+n(`M-64 -26Q-56 -48 -10 -48H26Q62 -40 66 -4Q58 24 18 24H-34Q-66 18 -64 -26Z`,e.m)+n(`M18 -38H32Q54 -30 56 -6H18Z`,`#cfeaf6`)+r(t,-18,2,28,e.t)+n(`M-44 24V38M26 24V38M-66 40H54`,`none`,5)+n(`M0 -48V-62`,`none`,6)}<g class="prm-rot">${n(`M-112 -64H112`,`none`,9)}</g></g>`};const te={3:e=>{const{P:t,C:r}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#a9ddf4"/><path d="M0 ${e*.62}H390V${e}H0Z" fill="#cdebf7"/>${[[20,e*.2,90],[240,e*.34,110],[60,e*.5,80]].map(e=>O(...e)).join(``)}${k(20,e*.66,78,e,`#f7e6c8`,`#8fc6dd`,1)}${k(286,e*.6,88,e,`#f3c9ad`,`#8fc6dd`,2)}${k(110,e*.8,70,e,`#f8f0e0`,`#8fc6dd`,3)}${k(196,e*.76,74,e,`#fff3d6`,`#8fc6dd`,4)}${n(6).map(n=>t(`M${12+n*70} ${e}v-46`,`none`,7,`#8a5a33`)+r(12+n*70,e-66,30,n%2?`#7cc27a`:`#92d08a`,3.5)).join(``)}`},4:e=>{const{C:t}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#66493e"/><path d="M0 ${e*.1}H390V${e}H0Z" fill="#855f51"/><path d="M0 ${e*.17}H390V${e}H0Z" fill="#f08a3c"/><path d="M0 ${e*.24}H390V${e}H0Z" fill="#ffb04f"/><path d="M0 ${e*.31}H390V${e}H0Z" fill="#ffcf7a"/>${t(276,e*.235,66,`#ffe9a8`,3.5)}${t(276,e*.235,46,`#fff7dc`,0)}${k(-14,e*.3,74,e,`#7a574b`,`#ffd873`,1)}${k(318,e*.27,86,e,`#6a4c41`,`#ffd873`,2)}${k(66,e*.36,66,e,`#41627c`,`#ffd873`,3)}${k(232,e*.37,80,e,`#7a574b`,`#ffd873`,5)}${k(140,e*.4,84,e,`#6a4c41`,`#ffd873`,4)}${k(20,e*.62,100,e,`#563e35`,`#ffd873`,2)}${k(210,e*.66,130,e,`#563e35`,`#ffd873`,1)}${n(7).map(t=>`<path d="M${(t*83+30)%380} ${14+t*37%(e*.09)}h5v5h-5Z" fill="#fff"/>`).join(``)}`},6:e=>{const{C:t,P:n}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#8fd0f2"/><path d="M0 0H390V${e*.3}H0Z" fill="#6dbbe8"/>${t(300,e*.13,48,`#fff2b8`,3.5)}${[[10,e*.16,150],[236,e*.27,170],[-30,e*.36,210],[180,e*.44,230],[-20,e*.54,200],[210,e*.6,190]].map(e=>O(...e)).join(``)}${k(36,e*.7,60,e,`#9c8677`,`#dff2fb`,1)}${k(290,e*.74,66,e,`#a79386`,`#dff2fb`,2)}${k(150,e*.8,80,e,`#9c8677`,`#dff2fb`,3)}${n(`M-10 ${e*.7}q40 -34 90 0t90 0t90 0t90 0t90 0V${e*.78}H-10Z`,`#fff`,3.5)}`},7:e=>{const{C:t,P:n}=RANKX;return`<path d="M0 0H390V${e}H0Z" fill="#4aa3dd"/><path d="M0 ${e*.3}H390V${e}H0Z" fill="#7cc4ea"/><path d="M0 ${e*.52}H390V${e}H0Z" fill="#b8e0f4"/>${t(338,e*.19,46,`#ffe98f`,3.5)}${[[220,e*.15,130],[-20,e*.28,170],[250,e*.36,160],[20,e*.46,200],[200,e*.55,220]].map(e=>O(...e)).join(``)}${n(`M-10 ${e*.66}q46 -46 96 0t96 0t96 0t96 0t96 0V${e}H-10Z`,`#fff`,3.5)}${n(`M-10 ${e*.76}q56 -40 110 0t110 0t110 0t110 0V${e}H-10Z`,`#faf4e8`,3.5)}`}};let A=null;function j(k,j={}){A?.remove();const Q=RANKX,{P:$,B:x,C,G:T,burst:u,speed:h,fx:M,buzz:N}=Q,P=k.r,F=Q.colOf(P,k.job,k.team),I=Q.FL[P],L=Q.FL[P-1],R=Q.CUT[P],ae=y(P)||{},z=Q.calm(),B=document.body.offsetHeight||844,V=B<720,oe=`여섯칸`;document.body.insertAdjacentHTML(`beforeend`,`<div class="full pr rk-fm prm prm-r${P}${z?` prm-calm`:``}${V?` prm-sm`:``}" style="${Q.cvar(F)}" role="dialog" aria-modal="true" aria-label="${l(k.to)} 승진"><i class="x" style="display:none"></i><div class="prm-st"></div><div class="prm-hud"><div class="prm-pips">${n(5).map(()=>`<i></i>`).join(``)}</div>${j.again?`<button class="l-btn sm slate prm-skip" data-skip="1">건너뛰기</button>`:``}</div><p class="prm-tap">누르면 다음</p></div>`);const H=A=document.body.lastElementChild,U=e(`.prm-st`,H),W=(e,t=``)=>`<svg class="prm-svg ${t}" viewBox="0 0 390 ${B}" aria-hidden="true">${e}</svg>`,se=(e,t,n,r=``)=>`<g class="prm-a ${e}" style="--w:${t}s;${r}">${n}</g>`,ce=(e,t)=>`transform-origin:${i(e)}px ${i(t)}px;transform-box:view-box`;let G=-1,le=0,ue=0,de=null,et=false;const tt=[],K=(e,t)=>tt.push(setTimeout(()=>H.isConnected&&t(),e*1e3));const nt=(e=1)=>{if(z)return;const t=(4+P*1.3)*e;U.animate([{transform:`none`},{transform:`translate(${-t}px,${t*.8}px)`},{transform:`translate(${t*.8}px,${-t*.6}px)`},{transform:`translate(${-t*.4}px,${t*.3}px)`},{transform:`none`}],{duration:200+P*22})};const q=(e=``)=>`<canvas class="prm-cv ${e}"></canvas>`,J=e=>{const t=Math.min(3,Math.max(2,devicePixelRatio||2)),n=Math.round(390*t),r=Math.round(B*t);if(e.width!==n||e.height!==r){e.width=n;e.height=r}const i=e.getContext(`2d`);i.setTransform(t,0,0,t,0,0);i.clearRect(0,0,390,B);return i};const Y=(e,t,n)=>{const i=z?1:r((n-(t.at||0))/.32,0,1);if(i<=0)return;const a=t.x+(1-p(i))*(t.fx||0),o=t.y+(1-f(i,1.4))*(t.fy||0),s=t.hop&&!z?Math.abs(Math.sin(n*5.2+(t.k||0)))*t.hop:0;if(!t.nos)Q.shade(e,a,t.y,t.H*.23);const c=z?DOLL.IDLE:t.wave?DOLL.at(`cheer`,.3+.7*(Math.sin(n*5+(t.k||0))*.5+.5)):t.pose?t.pose(n-(t.at||0)):DOLL.IDLE,l=z?0:Math.sin(n*4.2+(t.k||0))*.013;if(t.n!=null)TEAMS.person(e,t.n,{x:a,y:o-s,H:t.H,p:c,breath:l,flip:t.flip});else Q.dollAt(e,t.d,a,o-s,t.H,c,l)};const X=(e,t,n)=>t.forEach(t=>Y(e,t,n));const rt=n(R.bits).map(e=>{const t=e*2.39996,n=.5+e*37%50/50;return{a:t,v:150+e*61%210+P*16,w:e*29%17-8,z:5+n*(P>4?8:6),c:[F.m,`#fff`,s,c,`#f2574c`][e%5],k:e%3}});const it=(e,t,n,r)=>{if(t<0)return;e.lineJoin=`round`;for(const i of rt){const a=z?.7:t,s=1-Math.exp(-a*2.6),c=n+Math.cos(i.a)*i.v*s*1.05,l=r+Math.sin(i.a)*i.v*s*1.25-70*s+a*a*46;if(l>B+20)continue;e.save();e.translate(c,l);e.rotate(i.a+(z?0:a*i.w));e.fillStyle=i.c;e.strokeStyle=o;e.lineWidth=2;e.beginPath();i.k===0?e.rect(-i.z,-i.z*.55,i.z*2,i.z*1.1):i.k===1?(e.moveTo(-i.z,i.z*.7),e.lineTo(i.z,i.z*.7),e.lineTo(0,-i.z)):e.ellipse(0,0,i.z*.8,i.z*.5,0,0,7);e.closePath();e.fill();e.stroke();e.restore()}};const Z=(e,t,n=0)=>`<div class="prm-say prm-p" style="${t};--w:${n}s">${e}</div>`,at=()=>`<canvas class="prm-seal prm-hit" width="300" height="300" style="--w:.62s"></canvas>`,ot=()=>{const t=e(`.prm-seal`,U);if(t)Q.drawSeal(t.getContext(`2d`),P)};const st=Math.max(1.12,B/520),ct=312*st,lt=(e=P)=>`<img class="prm-room" src="${Q.roomURL(e)}" alt="" style="width:${i(390*st)}px;height:${i(520*st)}px;left:${i(195-195*st)}px">`;const g=()=>{const t=[0,2,3,4,6,8,10,13][P],a=r((B-246)*.8,330,378),o=a*1.25,c=58+Math.max(0,B-58-o-168)*.45,u=_(t).map((e,n)=>{const r=n<6?0:1,i=Math.min(6,t-r*6),a=n-r*6,o=r?128:V?150:172;return{n:e,H:o,k:n,x:t<3?[62,326][a]:195+(a-(i-1)/2)*(330/Math.max(3,i))+(r?14:0),y:B+(r?-46:28),at:.1+n*7%t*.05,fy:160,hop:P>3?5:0,nos:1,wave:P>4&&n%2,row:r}}).sort((e,t)=>t.row-e.row);const d=[,`저 사람 이름이 뭐였지?`,`처음엔 여섯 명이었는데!`,`우리 팀장님이래요!`,`고객사가 또 늘었대요!`,`지사에서도 오셨어요!`,`의자부터 바꿔 드려!`,``][P];if(P===7){const t=V?214:258;return{ms:3200,html:`${W(`<path d="M0 0H390V${B}H0Z" fill="#4aa3dd"/><path d="M0 ${i(t+40)}H390V${B}H0Z" fill="#7cc4ea"/>${O(-24,t-70,130)}${O(276,t-110,130)}${O(260,t+90,170)}${O(-40,t+130,150)}${se(`prm-fly`,.1,T(300,V?92:104,.62,0,ee(F,I.no)),``)}<path d="M36 ${t+158}H354V${B}H36Z" fill="${F.d}"/>${$(`M24 ${t+156}H366V${t+180}H24Z`,`#f6ecd9`)}${n(Math.ceil((B-t)/52)).map(e=>n(6).map(n=>x(58+n*47,t+206+e*52,28,32,3,(e*3+n)%5?`#ffe9a6`:`#61453b`,3)).join(``)).join(``)}${$(`M36 ${t+180}V${B}M354 ${t+180}V${B}`,`none`,4)}`)}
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
window.__D23.rest[113]=()=>{
;(()=>{"use strict";const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=()=>window.SAVE?.now?SAVE.now():Date.now();const r=e=>{try{window.SND?.fx?.(e)}catch{}};const i=e=>String(e).replace(/을\(를\)|이\(가\)|은\(는\)|과\(와\)|\(으\)로/g,(e,t,n)=>{const r=[...n.slice(0,t)].reverse().find(e=>e>=`가`&&e<=`힣`);const i=r?(r.charCodeAt(0)-44032)%28:0;if(e===`(으)로`)return i&&i!==8?`으로`:`로`;return e[i?0:2]});const a=[{id:`pocha`,name:`포장마차`,tag:`어묵 국물`,rank:0,role:`def`,art:`cut/stopby/pocha.webp`,shortEff:`월요일 최대 체력 +12%`,cutWin:`김이 모락모락 나는 어묵 국물 한 컵. 월요일 아침까지 속이 든든하다.`,cutLose:`지친 날엔 뜨거운 국물이 최고다. 월요일엔 조금 더 버틸 수 있다.`,monLine:`지난 금요일에 먹은 어묵 국물이 아직 든든하다.`},{id:`stationery`,name:`문구점`,tag:`새 볼펜`,rank:0,role:`atk`,art:`cut/stopby/stationery.webp`,shortEff:`첫 싸움 B기술 들고 시작`,cutWin:`잘 나오는 볼펜 하나를 골랐다. 월요일 첫 일감이 술술 풀릴 기분이다.`,cutLose:`새 노트를 챙겼다. 다음 주엔 첫 단추부터 다르게 꿰어 보자.`,monLine:`지난 금요일에 산 새 볼펜이 손에 착 감긴다.`},{id:`mate`,name:`동료와 한 그릇`,tag:`동료 약속`,rank:0,role:`ally`,art:`cut/stopby/mate.webp`,shortEff:`화요일까지 동료가 함께`,cutWin:`따뜻한 국수 한 그릇. {mate}이(가) 화요일까지 거들어 주기로 했다.`,cutLose:`국수 국물까지 다 마셨다. {mate}이(가) 다음 주 화요일까지 같이 버텨 준다.`,monLine:`지난 금요일에 국수를 같이 먹은 {mate}이(가) 화요일까지 거들어 준다.`},{id:`conv`,name:`편의점`,tag:`1+1 야식`,rank:0,role:`loot`,art:`cut/stopby/conv.webp`,shortEff:`골드 조금 · 든든한 야식`,cutWin:`원 플러스 원 삼각김밥과 골드 한 줌. 소소한 수확에 발걸음이 가볍다.`,cutLose:`편의점 불빛이 괜히 반갑다. 원 플러스 원 간식과 골드 한 줌을 챙겼다.`,monLine:`지난 금요일에 편의점에서 챙긴 간식이 아직 가방에 있다.`},{id:`comic`,name:`만화방`,tag:`밀린 신간`,rank:1,role:`flow`,art:`cut/stopby/comic.webp`,shortEff:`다시 고르기 +1 · 직무 기술 +6%`,cutWin:`밀린 신간을 끝까지 읽었다. 머리가 환기돼 다음 주 기술도 잘 고를 것 같다.`,cutLose:`만화책 한 권에 속이 좀 풀렸다. 다음 주엔 고를 기회도 한 번 더 생긴다.`,monLine:`지난 금요일에 만화방에서 본 명대사가 떠올라 직무 기술이 세졌다.`},{id:`karaoke`,name:`코인 노래방`,tag:`세 곡 열창`,rank:2,role:`atk`,art:`cut/stopby/karaoke.webp`,shortEff:`공격 +1.6% · 치명타 +1.8%`,cutWin:`목청껏 세 곡을 부르고 나왔다. 가슴이 뻥 뚫려 한 방이 더 매서워졌다.`,cutLose:`쌓인 걸 노래로 털어 냈다. 다음 주엔 첫 마디부터 시원하게 지르자.`,monLine:`지난 금요일에 노래방에서 목을 풀어서 한 방이 더 묵직하다.`},{id:`market`,name:`야시장`,tag:`길거리 주전부리`,rank:3,role:`def`,art:`cut/stopby/market.webp`,shortEff:`받는 피해 감소 · 회복 +6%`,cutWin:`북적이는 야시장에서 따끈한 간식 하나. 사람 온기에 버틸 힘이 생겼다.`,cutLose:`야시장 냄새에 기분이 조금 누그러졌다. 다음 주엔 덜 아프게 넘겨 보자.`,monLine:`지난 금요일에 야시장에서 먹은 주전부리 덕에 회복이 잘 된다.`},{id:`river`,name:`강변 산책`,tag:`밤바람`,rank:4,role:`flow`,art:`cut/stopby/river.webp`,shortEff:`회피 +2% · 반격 +5%`,cutWin:`강바람을 쐬며 한 바퀴 걸었다. 눈이 맑아져 웬만한 건 쓱 피해질 것 같다.`,cutLose:`강변 벤치에 잠시 앉아 숨을 골랐다. 다음 주엔 받아칠 여유가 생겼다.`,monLine:`지난 금요일에 쐰 강변 밤바람 덕에 반격이 잘 터진다.`}];const o=Object.fromEntries(a.map(e=>[e.id,e]));function s(e={}){const t=window.TMD?.members||[];let n=-1;const r=e.team;if(Array.isArray(r)&&r.length){const e=r.find(e=>typeof e===`number`&&e>=0||e&&typeof e.n===`number`&&e.n>=0);if(typeof e===`number`)n=e;else if(e)n=e.n}if(n<0&&window.TEAMS?.seats){const e=TEAMS.seats().who?.find(e=>e>=0);if(e!=null&&e>=0)n=e}if(n<0&&window.TEAMS?.metN){const t=TEAMS.metN();if(Array.isArray(t)&&t.length){n=t[(e.week||1)%t.length]}}if(n<0&&t.length){n=((e.week||1)*3+2)%t.length}const i=n>=0?t[n]:null;const a=i?.name?String(i.name).trim():`동료`;const o=a.split(` `).slice(-1)[0]||a;return{id:n>=0?n:5,name:o,fullName:a}}function c(e,t){if(!e||!e.isConnected)return false;const n=e.clientWidth||64,r=e.clientHeight||80;const i=Math.max(2,window.devicePixelRatio||1);e.width=Math.round(n*i);e.height=Math.round(r*i);const a=e.getContext(`2d`);if(!a)return false;a.setTransform(i,0,0,i,0,0);a.clearRect(0,0,n,r);try{if(window.TEAMS?.person){const e=TEAMS.person(a,t,{x:n*.5,y:r-3,H:r*.92,p:window.DOLL?.IDLE,_noMood:true});if(e)return true}}catch{}return false}function l(e,t,n){if(!e)return;const r=document.createElement(`img`);if(n)r.className=n;r.src=`rooftop/mate23/hd/people40/${Math.abs(t||0)%40}.webp`;r.alt=`동료`;r.onerror=()=>{if(!r.isConnected||!window.TEAMS?.person)return;const e=document.createElement(`canvas`);if(n)e.className=n;r.replaceWith(e);let i=0;const a=()=>{if(!e.isConnected)return;if(!c(e,t)&&++i<12)setTimeout(a,120)};requestAnimationFrame(a)};e.append(r)}function u(e,t){if(!e||!e.isConnected)return;const n=e.clientWidth||96,r=e.clientHeight||112;const i=Math.max(2,window.devicePixelRatio||1);e.width=Math.round(n*i);e.height=Math.round(r*i);const a=e.getContext(`2d`);if(!a)return;let o=0;const s=()=>{if(!e.isConnected)return;if(window.RIDEMORE22?.scene(e,`happy`,n,r,r*.9))return;a.setTransform(i,0,0,i,0,0);a.clearRect(0,0,n,r);let t=false;try{if(window.EVENING?.hero){t=!!EVENING.hero(a,`happy`,{x:n*.5,y:r-4,H:r*.9})}else if(window.DOLL?.draw&&typeof doll===`function`){t=!!DOLL.draw(a,{...doll(),wp:`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`,back:0,x:n*.5,y:r-4,H:r*.9,p:DOLL.IDLE,breath:0})}}catch{}if(!t&&++o<12)setTimeout(s,130)};requestAnimationFrame(s)}const d={pocha:1,stationery:1,mate:1};const f=`월요일부터 다시 시작할 때 챙겨 가요 (금요일 재도전에는 미적용)`;function p(e){if(e?.win!==false||e.from19===`mon`)return false;const t=typeof S!==`undefined`?S:null;try{if(window.FRIDAY19?.offer?.(t))return true}catch{}return!!t?.week?.friReady19}const m=e=>p(e)?f:``;function h(e={}){const t=Math.max(0,e.rank??(typeof S!==`undefined`?S.r||0:0));const n=!!e.first||e.week===1&&!((typeof S!==`undefined`&&S.week?.clear)>1);if(n){return[o.pocha,o.stationery,o.mate]}const r=a.filter(n=>n.rank<=t&&!(e.win===false&&n.id===`conv`));const i=((e.week||1)*0x9e3779b1^(typeof S!==`undefined`?S.week?.n||0:0)*0x5f356495^t*0x85ebca77)>>>0;let s=i||13579;const c=()=>{s=s+0x6d2b79f5|0;let e=Math.imul(s^s>>>15,1|s);e=e+Math.imul(e^e>>>7,61|e)^e;return((e^e>>>14)>>>0)/4294967296};const l=r.slice();for(let e=l.length-1;e>0;e--){const t=Math.floor(c()*(e+1));[l[e],l[t]]=[l[t],l[e]]}const u=p(e)?l.filter(e=>!d[e.id]):l;const f=u.find(e=>e.rank===t&&t>0);const m=[];if(f)m.push(f);for(const e of[...u,...l]){if(m.length>=3)break;if(!m.includes(e))m.push(e)}return m.slice(0,3)}function g(e,t){if(typeof S===`undefined`)return null;S.week||={v:1};const r=i(e.monLine.replaceAll(`{mate}`,t?.name||`동료`));const a={id:e.id,name:e.name,tag:e.tag,role:e.role,art:e.art,shortEff:e.shortEff,monLine:r,mate:e.id===`mate`?{id:t.id,name:t.name}:null,at:n()};S.week.carry=a;try{window.SAVE?.touch?.(`stopby`)}catch{}try{window.SAVE?.save?.(`stopby`)}catch{}try{window.PDAY?.sync?.()}catch{}return a}function _(){if(typeof S===`undefined`||!S.week?.carry)return null;const e=S.week.carry;const t=e&&o[e.id];if(!t?.art)return null;return e.art===t.art?e:{...e,art:t.art}}function v(){if(typeof S===`undefined`||!S.week)return;if(S.week.carry){S.week.carry=null;try{window.SAVE?.touch?.(`stopby`)}catch{}try{window.SAVE?.save?.(`stopby`)}catch{}try{window.PDAY?.sync?.()}catch{}}}function y(e,t={},n={}){const r=t.carry||null;if(!r||!r.id||e.trial)return false;const a=o[r.id];if(!a)return false;const s=e=>Math.round(e*1e3)/1e3;e.carryId=a.id;e.carryArt=a.art;e.carryTag=r.tag||a.tag;e.carryNote=(window.FLAG24?.story39!==false?``:r.monLine)||i(a.monLine.replaceAll(`{mate}`,r.mate?.name||`동료`));e.carryApplied=1;if(a.id===`pocha`){e.mods.maxHp=s((e.mods.maxHp||0)+.12);e.hp=Math.round(e.H*1.07);e._sb={id:`pocha`,until:1}}else if(a.id===`stationery`){const t=(typeof WEEKDATA!==`undefined`?WEEKDATA.skills:[])||[];const n=t.filter(t=>t.g===1&&!(t.open>e.rank));if(n.length){const t=n[(e.seed>>>0)%n.length];const r=e.skills.find(e=>e.id===t.id);let i=false;if(r){r.lv=(r.lv||0)+1;r.fresh=1;i=true}else{e.skills.push({id:t.id,lv:0,fresh:1,day:0,...e.six22&&{lend:1}})}e._sb={id:`stationery`,until:2,skillId:t.id,upgraded:i}}}else if(a.id===`mate`){const t=!!e.team;if(!t)e.team=1;else e.mods.mate=s((e.mods.mate||0)+.55);e.mods.atk=s((e.mods.atk||0)+.006);e.carryMate=r.mate||{id:5,name:`동료`};e._sb={id:`mate`,until:2,hadTeam:t}}else if(a.id===`conv`){e.mods.maxHp=s((e.mods.maxHp||0)+.022);e.mods.atk=s((e.mods.atk||0)+.012);e.hp=Math.round(e.H*(1+e.mods.maxHp));if(!t.sim&&!e.practice&&typeof S!==`undefined`){if(window.NOCAP?.on)NOCAP.giveCap(2);else S.cap=(S.cap||0)+2;try{if(typeof ui===`function`)ui()}catch{}}e._sb={id:`conv`,cap:2}}else if(a.id===`comic`){e.mods.epT=s((e.mods.epT||0)+2);e.mods.ult=s((e.mods.ult||0)+.06);e.rr=(e.rr||0)+1;e._sb={id:`comic`}}else if(a.id===`karaoke`){e.mods.atk=s((e.mods.atk||0)+.016);e.mods.crit=s((e.mods.crit||0)+.018);e._sb={id:`karaoke`}}else if(a.id===`market`){e.mods.take=s((e.mods.take||0)-.011);e.mods.healUp=s((e.mods.healUp||0)+.06);e._sb={id:`market`}}else if(a.id===`river`){e.mods.dodge=s((e.mods.dodge||0)+.02);e.mods.counter=s((e.mods.counter||0)+.05);e._sb={id:`river`}}return true}function b(e,t={}){const n=e?._sb;if(!n||n.done||n.until==null)return;if(e.day<n.until)return;n.done=1;const r=e=>Math.round(e*1e3)/1e3;if(n.id===`pocha`){e.mods.maxHp=r((e.mods.maxHp||0)-.12);const n=t.maxHp?t.maxHp(e):Math.max(1,Math.round(e.H*Math.max(.3,1+(e.mods.maxHp||0))));e.hp=Math.min(e.hp,n)}else if(n.id===`stationery`&&n.skillId){const t=e.skills.findIndex(e=>e.id===n.skillId);if(t>=0){if(n.upgraded)e.skills[t].lv=Math.max(0,(e.skills[t].lv||1)-1);else e.skills.splice(t,1)}if(typeof WEEKDATA!==`undefined`&&Array.isArray(WEEKDATA.combos)){e.combos=WEEKDATA.combos.filter(t=>t.need.every(t=>e.skills.some(e=>e.id===t))).map(e=>e.id)}}else if(n.id===`mate`){if(!n.hadTeam)e.team=0;else e.mods.mate=r((e.mods.mate||0)-.55)}}function x(e){if(!e||!e.carryNote)return``;e._carryShown=1;const n=o[e.carryId]?.art||o.pocha.art;return`<div class="psb-mon-note" role="status"><img src="${t(n)}" alt=""><span><b>들고 온 것</b> · ${t(e.carryNote)}</span></div>`}let C=null;function w(n={}){if(C?.isConnected)C.remove();const a=h(n);const c=s(n);const d=Math.max(1,n.speed||(typeof S!==`undefined`?S.week?.sp||1:1));const f=d>=2||!!n.fast||window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches;const p=n.win!==false;const _=document.body.offsetHeight||window.innerHeight||844;const v=document.createElement(`div`);v.className=`full pr psb-ov`+(_<=720?` psb-sm`:``);v.setAttribute(`role`,`dialog`);v.setAttribute(`aria-modal`,`true`);v.setAttribute(`aria-label`,`퇴근길에 하나 들르기`);const y=p?`퇴근길, 하나 들를까요?`:`고생했어요, 잠시 들를까요?`;const b=p?`다음 주에 들고 갈 것 하나`:m(n)||`마음 풀고 다음 주 준비하기`;v.innerHTML=`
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
window.__D23.rest[114]=()=>{
;(()=>{"use strict";if(window.CARRY)return;const e=(e,t=document)=>t.querySelector(e);const t=e=>String(e==null?``:e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);const n=()=>typeof matchMedia===`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;const r=e=>{try{window.SND?.fx?.(e)}catch{}};const i=e=>window.WEEK?.josa?window.WEEK.josa(e):String(e||``).replace(/([가-힣])이\(가\)/g,(e,t)=>t+((t.charCodeAt(0)-44032)%28?`이`:`가`));const a=e=>{const t=Math.round(Number(e)||0);try{if(typeof nf===`function`)return nf(t)}catch{}return t.toLocaleString(`ko-KR`)};const o={atk:{label:`공격`,icon:`prime/art/p/fist.webp`},def:{label:`안전`,icon:`prime/art/p/shield.webp`},ally:{label:`동료`,icon:`prime/art/p/mate.webp`},loot:{label:`챙기기`,icon:window.WORDS2?.on?`prime/art/i-key.svg`:`prime/art/i-cap2.svg`},flow:{label:`흐름`,icon:`prime/art/p/k-coffee.webp`}};const s=e=>window.STOPBY?.BY_ID?.[e]?.art||`cut/stopby/pocha.webp`;const c={pocha:{role:`def`,when:`다음 주 월요일`,big:`최대 체력 +12%`,pin:`+12%`,tipHead:`포장마차 · 어묵 국물`,tipBody:`월요일 최대 체력 +12%`,monLine:()=>`어제 어묵 국물 덕분에 최대 체력 +12%`,growKind:`hp`,growPct:.12,growLabel:`최대 체력`,growDelta:`+12%`,growIcon:`prime/art/p/heart.webp`},stationery:{role:`atk`,when:`다음 주 화요일까지`,big:`B등급 기술 +1장`,pin:`B+1`,tipHead:`문구점 · 새 볼펜`,tipBody:`화요일까지 B등급 기술 +1장`,monLine:e=>{const t=e?._sb?.skillId;const n=t&&window.WEEK?.nameOf?window.WEEK.nameOf(t):``;return n?`어제 새 볼펜 덕분에 "${n}" 들고 시작`:`어제 새 볼펜 덕분에 B등급 기술 1장 추가`},growKind:`skill`,growBadge:`B등급 +1`,growLabel:`새 볼펜 기술 칸`},mate:{role:`ally`,when:`다음 주 화요일까지`,big:`동료 합류 · 공+0.6%`,pin:`동료`,tipHead:`동료 약속`,tipBody:`화요일까지 동료 합류 · 공+0.6%`,monLine:e=>{const t=e?.carryMate?.name||`동료`;return i(WORD2(`어제 동료 약속 덕분에 ${t}이(가) 화요일까지 함께`))},growKind:`mate`,growPct:.006,growBadge:`동료 합류`,growLabel:`공격 +0.6% · 화요일까지 동행`},conv:{role:`loot`,when:`다음 주 내내`,big:`골드 조금 · 체·공 ↑`,pin:`야식`,tipHead:`편의점 · 1+1 야식`,get tipBody(){return(window.SHOP39?.conv()||`골드 조금`)+` · 체력 +2.2% · 공격 +1.2%`},monLine:()=>`어제 1+1 야식 덕분에 체력·공격 상승`,growKind:`hp_atk`,growPct:.022,growLabel:`체력 +2.2% · 공격 +1.2%`,get growDelta(){return window.SHOP39?.conv()||`골드 조금`},growIcon:`prime/art/i-coin.svg`},comic:{role:`flow`,when:`다음 주 내내`,big:`직무 기술 +2% · 다시 +1`,pin:`다시`,tipHead:`만화방 · 밀린 신간`,tipBody:`직무 기술 +2% · 다시 고르기 +1번`,monLine:()=>`어제 밀린 신간 덕분에 직무 기술 +2% · 다시 고르기 +1`,growKind:`flow`,growBadge:`다시 +1`,growLabel:`턴마다 직무 기술 +2% · 피해 +6%`},karaoke:{role:`atk`,when:`다음 주 내내`,big:`공격 +1.6% · 치명 ↑`,pin:`치명`,tipHead:`코인 노래방 · 세 곡 열창`,tipBody:`공격 +1.6% · 치명타 +1.8%`,monLine:()=>`어제 세 곡 열창 덕분에 공격 +1.6% · 치명타 +1.8%`,growKind:`atk`,growPct:.016,growLabel:`공격력 · 치명타`,growDelta:`+1.6%`,growIcon:`prime/art/p/fist.webp`},market:{role:`def`,when:`다음 주 내내`,big:`피해 -1.1% · 회복 +6%`,pin:`회복`,tipHead:`야시장 · 길거리 주전부리`,tipBody:`받는 피해 -1.1% · 회복 +6%`,monLine:()=>`어제 길거리 주전부리 덕분에 받는 피해 -1.1% · 회복 +6%`,growKind:`def`,growPct:.06,growLabel:`버티기 · 회복량`,growDelta:`회복 +6%`,growIcon:`prime/art/p/shield.webp`},river:{role:`flow`,when:`다음 주 내내`,big:`회피 +2% · 반격 +5%`,pin:`반격`,tipHead:`강변 산책 · 밤바람`,tipBody:`회피 +2% · 반격 +5%`,monLine:()=>`어제 밤바람 덕분에 회피 +2% · 반격 +5%`,growKind:`def`,growPct:.05,growLabel:`회피 · 반격`,growDelta:`반격 +5%`,growIcon:`prime/art/p/k-coffee.webp`}};function l(e){return c[e]||c.pocha}function u(e){const t=window.COZY?.scene?.(e);const n=t?.animals&&t.animals[0]||window.COZY?.todayMini?.()||`turtle`;const r=window.COZY?.miniSprite?.(n,`cheer`)||window.COZY?.miniSprite?.(n,`idle`);return{src:r?.file||``,name:window.COZY?.miniName?.(n)||`작은 친구`}}function d(n){if(!n||!n.isConnected||n.classList.contains(`pcr-ov`))return;n.classList.add(`pcr-ov`);const r=e(`.psb-sub`,n);if(r)r.textContent=`고른 하나가 다음 주 월요일 칸에 붙어요`;const i=window.STOPBY?.BY_ID||{};n.querySelectorAll(`.psb-shop[data-sb]`).forEach(n=>{const r=n.dataset.sb;const a=i[r];const s=c[r];if(!a||!s)return;const l=o[s.role]||o.atk;const u=e(`.psb-sign`,n);if(!u)return;u.className=`psb-sign pcr-sign pcr-role-${s.role}`;u.innerHTML=`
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
window.__D23.rest[115]=()=>{
(()=>{"use strict";const e=window.KIT;const t=[[`mole`,`bag-B`,`빈손으로 출근해서 그냥 누웠대요`,`가방에 자리가 많이 남았어요`],[`owl`,`board`,`교육 자료를 베개로 쓰는 중이에요`,`연수 한 번이면 눈이 번쩍 떠져요`],[`squirrel`,`pen-B`,`숨은 재능이 아직 이불 속이에요`,`숨은 재능이 반쯤 깼어요`],[`meerkat`,`badge-obj`,`명함에 적을 게 없어서 누웠대요`,`이름표 줄이 바뀌길 기다려요`],[`snail`,`k-lamp`,`책만 펴면 잠이 온대요`,`한 장만 더 읽으면 된대요`],[`ant`,`k-staple`,`혼자 다 하다가 뻗었어요`,`같이 들어 줄 손이 모자라요`]];const n=(e,t)=>`cut/mini/${e}-${t}.webp`,r=e=>`prime/art/p/${e}.webp`;const i=e=>window.MINI?.[e]?.name||``;const a=(e,t)=>t>=1e8?(t/1e8).toFixed(1)+`억`:t>=1e7?Math.floor(t/1e4).toLocaleString()+`만`:e.full(t);const o=[`#e8562f`,`#2f8fd0`,`#23a06f`,`#fffaf0`,`#ff9eb0`];const s=e=>{const t=document.createElement(`div`);t.className=`pw5-bits`;t.innerHTML=Array.from({length:22},(e,t)=>`<s style="--x:${Math.round(t*47%100-50)*3}px;--y:${40+t*31%90}px;--r:${t*73%360}deg;--d:${t%5*40}ms;background:${o[t%5]};${t%3?``:`border-radius:50%;`}"></s>`).join(``);e.append(t);setTimeout(()=>t.remove(),1900)};const c=(e,t)=>e>0?Math.max(7,Math.round(e/t*100)):0;window.POWSHEET=(i,o,l)=>{const u=Math.max(...i,1),d=i.reduce((e,t)=>e+t,0),f=i.indexOf(Math.max(...i)),p=i.indexOf(Math.min(...i)),m=i.length>5;const h=e=>!(i[e]>0),g=matchMedia(`(prefers-reduced-motion:reduce)`).matches;const _=i.map((e,r)=>`<button class="pw5-f${h(r)?` zz`:``}" data-w="${r}" style="--i:${r}" aria-label="${o[r][0]}"><img src="${n(t[r][0],h(r)?`sleep`:`cheer`)}" alt="" draggable="false">${h(r)?`<i>쿨쿨</i>`:``}</button>`).join(``);const v=(e,n)=>`<button class="pw5-c c${n}${n===f&&e>0?` best`:``}${h(n)?` zz`:``}${n===p?` low`:``}" data-w="${n}" style="--i:${n}">${n===f&&e>0?`<u>든든!</u>`:``}<img src="${r(t[n][1])}" alt="" draggable="false"><span>${o[n][0]}</span><b>${a(l,e)}</b><em><i style="--p:${c(e,u)}%"></i></em></button>`;const y=`<button class="pw5-c cs" data-study="1" style="--i:5"><img src="${r(`stamp-obj`)}" alt="" draggable="false"><span>자격증</span><b class="sm">${l.sTxt().replace(/\s*\/\s*/,`/`)}</b><em class="no"></em></button>`;const b=`<button class="pw5-say" data-w="${p}"><img src="${n(t[p][0],h(p)?`sleep`:`cry`)}" alt="" draggable="false"><p><b>${o[p][0]}</b>${t[p][h(p)?2:3]}</p></button>`;const x=e.pop({title:`내 힘 모으기`,html:`<div class="pw5${m?` six`:``}${g?``:` go`}"><div class="pw5-top"><div class="pw5-flag"></div><div class="pw5-sign"><small>전투력</small><b>${l.full(g?d:0)}</b></div><div class="pw5-crew">${_}</div></div><div class="pw5-grid">${i.map(v).join(``)}${m?``:y}</div>${b}</div>`,foot:e.bn(`go`,o[p][1],`data-w="${p}"`),on:(e,t)=>{e.classList.add(`pw5-pop`);const n=(t,n)=>e.querySelectorAll(t).forEach(e=>{e.onclick=()=>n(e)});n(`[data-w]`,e=>{t.close();o[+e.dataset.w][2]()});n(`[data-study]`,()=>{t.close(1);l.openStudy()})}});if(g)return x;const S=x.el.querySelector(`.pw5-sign b`),C=x.el.querySelector(`.pw5-sign`),w=e=>260+e*150,T=performance.now();let E=-1;const D=e=>{if(!S.isConnected)return;const t=e-T;let n=0;i.forEach((e,r)=>{const i=Math.min(1,Math.max(0,(t-w(r))/320));n+=e*(1-(1-i)**3);if(i>0&&r>E){E=r;if(e>0){try{SND.fx(`pop`,0,{n:r})}catch{}C.classList.remove(`up`);void C.offsetWidth;C.classList.add(`up`)}}});S.textContent=l.full(Math.round(n));if(t<w(i.length-1)+340)return requestAnimationFrame(D);S.textContent=l.full(d);C.classList.remove(`up`);void C.offsetWidth;C.classList.add(`yay`);s(C.parentNode);try{SND.fx(`rise`)}catch{}};requestAnimationFrame(D);return x}})();
};
