const S=JSON.parse(document.querySelector("#exam-data").textContent),d=S.topics,w=S.scenes,n=document.querySelector("#main");let m=[];const $=e=>d.find(t=>t.id===Number(e)),o=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),l=e=>o(e).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'),f=e=>`--route:${o(r==="mag"?e.sceneColor:e.color)}`,x=e=>`<span class="line-id">${e.lineId}</span>`,g=e=>`#q-${e.id}`,j="exam-accounting-ticket-v1";let y={},k="",b="";const I=matchMedia("(prefers-reduced-motion: reduce)"),E=document.querySelector(".mast"),T=()=>document.documentElement.style.setProperty("--mast-size",E.offsetHeight+"px");T();new ResizeObserver(T).observe(E);const C=new ResizeObserver(e=>{for(const{target:t}of e)t.classList.toggle("can-pan",t.clientWidth>0&&t.scrollWidth>t.clientWidth+1)});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault(),n.focus({preventScroll:!0}),window.scrollTo(0,0)});function V(){try{return sessionStorage.setItem(j,JSON.stringify({ids:m.map(e=>e.id),drafts:y})),!0}catch{try{sessionStorage.removeItem(j)}catch{}return!1}}function q(){try{const e=JSON.parse(sessionStorage.getItem(j));if(!Array.isArray(e?.ids)||e.ids.length!==2)return;const t=e.ids.map($);if(!t.every(Boolean)||t[0]===t[1])return;m=t;for(const a of t){const s=e.drafts?.[a.id];y[a.id]=typeof s=="string"?s:""}}catch{}}q();function N(e,t){try{return t!==void 0&&localStorage.setItem(e,t),localStorage.getItem(e)}catch{return null}}let r=N("exam-accounting-theme")||"chat";["chat","kino","mag"].includes(r)||(r="chat");function z(){document.documentElement.dataset.theme=r;for(const e of document.querySelectorAll("[data-theme-choice]"))e.setAttribute("aria-pressed",String(e.dataset.themeChoice===r))}document.querySelector(".themes").addEventListener("click",e=>{const t=e.target.closest("[data-theme-choice]");if(!t)return;r=t.dataset.themeChoice,N("exam-accounting-theme",r),z();const a=/^#q-\d+$/.test(location.hash)?$(location.hash.slice(3)):null;if(a)n.querySelector(".scene-card").style.setProperty("--route",r==="mag"?a.sceneColor:a.color),n.querySelector(".line-ref").style.setProperty("--route",r==="mag"?a.sceneColor:a.color),n.querySelector(".scene-key").setAttribute("style",f(a)),n.querySelector(".scene-place").hidden=r!=="chat",M(a);else for(const s of n.querySelectorAll(".route")){const c=s.querySelector("[data-station]")?.dataset.station,i=$(c);i&&s.setAttribute("style",f(i))}});function W(){const e=[...new Set(d.map(a=>a.color))];return`<svg viewBox="0 0 468 290" aria-hidden="true">${["M10 100H105l45 45h63l63-63h178","M0 193h103l46-48h135l45 45h130","M38 31h72l73 73h92l48-48h142","M64 254h67l92-92h85l49 49h102","M38 75h76l68 68h138l38-37h102","M19 226h85l71-72h55l79-80h136","M79 275h94l44-44h66l48 48h122","M23 132h95l62 62h113l77 77h84","M28 52h63l56 57h113l40-39h162","M90 13h36l97 98h111l42 42h78","M10 208h110l36 36h103l94-94h100"].map((a,s)=>`<path d="${a}" fill="none" stroke="${e[s]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".82"/>`).join("")}
    ${[[105,100],[149,145],[221,162],[223,111],[276,82],[329,190],[357,211],[370,271],[149,193],[181,194],[104,226],[353,150],[333,111],[260,109],[217,231],[92,52],[114,75],[283,231],[322,56],[126,13],[156,244]].map(([a,s])=>`<circle cx="${a}" cy="${s}" r="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`).join("")}</svg>`}function B(){const e=[...new Set(d.map(i=>i.lineId))];n.innerHTML=`
    <section class="hero" aria-labelledby="heading">
      <div>
        <p class="overline">Подготовка к экзамену</p>
        <h1 id="heading">Бухгалтерский<br>учёт</h1>
        <p class="lede">32 вопроса на 11 линиях. Найдите тему по номеру или названию. Для тренировки вытяните два вопроса и сравните свой ответ с планом.</p>
        <a class="action primary" href="#ticket">Вытянуть билет</a>
      </div>
      <div class="hero-art">${W()}</div>
    </section>
    <section aria-labelledby="route-title">
      <div class="map-header">
        <h2 id="route-title">Карта курса</h2>
        <label class="search">Поиск по номеру или теме<input id="search" type="search" placeholder="Например, 9 или касса"></label>
      </div>
      <div class="routes">${e.map(i=>{const p=d.filter(u=>u.lineId===i),h=p[0];return`<section class="route" style="${f(h)}">
          <h3>${x(h)} ${o(h.line)}</h3>
          <div class="station-list">${p.map(u=>`<a class="station" href="${g(u)}" data-station="${u.id}"><span class="spot">${u.id}</span><span>${o(u.short)}</span></a>`).join("")}</div>
        </section>`}).join("")}</div>
      <p class="map-note" id="search-status" role="status">Строка № 18 в кафедральном списке пустая. После № 17 следует № 19.</p>
    </section>`;const t=n.querySelector("#search");t.value=k;const a={9:"касса кассы кассу наличные пко рко",10:"расчетный счет банк",11:"ос основные средства",17:"мпз фифо",19:"тзр",20:"зарплата отпускные",21:"зарплата ндфл алименты",22:"взносы страхование",27:"ндс",33:"дивиденды"},s=i=>i.toLocaleLowerCase("ru").replace(/ё/g,"е").trim();function c(){k=t.value;const i=s(k).replace(/^(?:№|вопрос|тема)\s*(?=\d+$)/,"");let p=0;for(const h of n.querySelectorAll(".route")){let u=!1;for(const L of h.querySelectorAll("[data-station]")){const v=$(L.dataset.station),A=/^\d+$/.test(i)?v.id===Number(i):s(`${v.short} ${v.title} ${v.line} ${a[v.id]||""}`).includes(i);L.hidden=!A,A&&(p++,u=!0)}h.hidden=!u}n.querySelector("#search-status").textContent=i&&i!=="18"?p?`Найдено тем: ${p}`:"Темы не найдены. Попробуйте номер вопроса или часть названия.":"Строка № 18 в кафедральном списке пустая. После № 17 следует № 19."}t.addEventListener("input",c),c()}function J(e){return e.t==="h"?`<h3>${l(e.text)}</h3>`:e.t==="h3"||e.t==="cap"?`<h4>${l(e.text)}</h4>`:e.t==="ul"||e.t==="ol"?`<${e.t}${e.start?` start="${Number(e.start)}"`:""}>${e.items.map(t=>`<li>${l(t)}</li>`).join("")}</${e.t}>`:e.t==="table"?`<div class="table-wrap" role="region" aria-label="${o(e.cap||"Таблица по теме")}" tabindex="0"><table>
    ${e.cap?`<caption>${l(e.cap)}</caption>`:""}
    <thead><tr>${e.head.map(t=>`<th scope="col">${l(t)}</th>`).join("")}</tr></thead>
    <tbody>${e.rows.map(t=>`<tr>${t.map(a=>`<td>${l(a)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p${["ex","now","formula"].includes(e.t)?' class="callout"':""}>${l(e.text).replace("Сейчас.","По состоянию на 2026 г.")}</p>`}function O(e){return`<ol class="plan">${e.plan.map(t=>`<li><strong>${l(t.title)}</strong><span>${l(t.key)}</span></li>`).join("")}</ol>`}function M(e){const t=n.querySelector("iframe");if(!t)return;n.querySelector('[data-motion="scene-replay"]').hidden=I.matches,t.parentElement.scrollLeft=0;const a=`${r}-${e.id}`;w?t.srcdoc=w[a].replace("<style>",`<style>${S.fonts}
`):t.src=`./scenes/${a}.html`}I.addEventListener("change",()=>{const e=$(location.hash.slice(3));e&&n.querySelector("iframe")&&M(e)});function D(e){const t=e?.match(/^(Дт [\d-]+) (Кт [\d-]+) (.+)$/u);return t?`<p class="posting"><span class="dt">${o(t[1])}</span><span class="kt">${o(t[2])}</span><b>${o(t[3])}</b></p>`:""}function R(e){const t=d.indexOf(e),a=d[t-1],s=d[t+1];n.innerHTML=`
  <section class="topic-top">
    <div class="trail"><a href="#map">← Карта курса</a><span class="line-ref" style="${f(e)}">${x(e)} ${o(e.line)}</span></div>
    <h1 id="heading">${e.id}. ${o(e.short)}</h1>
    <nav class="topic-jumps" aria-label="Разделы ответа">
      <button data-jump="scene">Сцена</button><button data-jump="plan">План</button><button data-jump="full" aria-controls="full">Полный ответ</button><button data-jump="example">Пример</button><button data-jump="quiz">Самопроверка</button>
    </nav>
  </section>
  <section id="scene" class="scene-card chapter" style="${f(e)}" aria-label="Учебная сцена" tabindex="-1">
    ${e.scene.note?.trim()?`<p class="scene-note">${l(e.scene.note)}</p>`:""}
    <div class="scene-frame" role="region" tabindex="0" aria-label="Рисунок, прокручивается по горизонтали на узких экранах">
      <p class="pan-explainer">Рисунок можно прокручивать по горизонтали</p>
      <iframe sandbox="${w?"allow-scripts":"allow-scripts allow-same-origin"}" title="Анимация темы ${e.id}: ${o(e.short)}" tabindex="-1"></iframe>
    </div>
    <div class="scene-info">
      <div class="scene-place"${r==="chat"?"":" hidden"}><img alt="" src="${o(S.places?.[e.id]||`./places/place-${e.id}.jpg`)}"><span>${o(e.place)}</span></div>
      <div class="scene-line">${x(e)}<div><b>${o(e.line)}</b><span>${o(e.place)}</span></div></div>
      <p class="scene-station">Тема ${e.id}. ${o(e.short)}</p>
      <h2 class="scene-caption">${o(e.scene.caption)}</h2>
      <p><b>Почему так.</b> ${l(e.scene.why)}</p>
      ${e.scene.diff?`<p><b>Чем отличается.</b> ${l(e.scene.diff)}</p>`:""}
      ${D(e.scene.post)}
      <div class="scene-buttons">
        <button class="action" data-motion="scene-replay">Повторить анимацию</button>
        <button class="action" data-motion="scene-still" aria-controls="scene-key">Показать метки</button>
      </div>
    </div>
  </section>
  <details id="scene-key" class="scene-key" style="${f(e)}"><summary>Расшифровка меток на рисунке</summary>
    <ol class="pin-list">${e.scene.pins.map(([c,i])=>`<li><b>${o(c)}.</b> ${l(i)}</li>`).join("")}</ol>
  </details>
  <div class="lesson">
    <section id="plan" class="chapter" tabindex="-1">
      <h2>План ответа</h2>
      <p class="question-title">${o(e.title)}</p>
      ${O(e)}
      <details class="full" id="full"><summary><span class="open-label">Открыть полный ответ</span><span class="close-label">Свернуть полный ответ</span></summary><div class="long-answer">${e.blocks.map(J).join("")}</div></details>
    </section>
    <section id="example" class="chapter" tabindex="-1">
      <h2>Разбор примера</h2>
      ${e.examples.map(c=>`<p class="callout">${l(c)}</p>`).join("")}
    </section>
    <section id="quiz" class="chapter" tabindex="-1">
      <h2>Самопроверка</h2>
      <div class="quiz-list">${e.qa.map(([c,i])=>`<details><summary>${l(c)}</summary><p>${l(i)}</p></details>`).join("")}</div>
    </section>
    <p class="source"><b>Материалы курса.</b> ${l(e.meta.src)}</p>
    <nav class="topic-neighbors" aria-label="Предыдущая и следующая темы">
      ${a?`<a href="${g(a)}">← ${a.id}. ${o(a.short)}</a>`:'<a href="#map">← Карта</a>'}
      ${s?`<a href="${g(s)}">${s.id}. ${o(s.short)} →</a>`:'<a href="#ticket">К случайному билету →</a>'}
    </nav>
  </div>`,M(e);for(const c of n.querySelectorAll(".table-wrap"))C.observe(c)}function G(){const e=Math.floor(Math.random()*d.length);let t=Math.floor(Math.random()*(d.length-1));t>=e&&t++,m=[d[e],d[t]],y={}}function H(e=!1){(e||!m.length)&&G(),n.innerHTML=`<section class="ticket" aria-labelledby="heading">
    <a class="trail" href="#map">← Карта курса</a>
    <p class="overline">Самостоятельная подготовка</p>
    <h1 id="heading" tabindex="-1">Случайный билет</h1>
    <p class="lede">Распишите оба вопроса по памяти. Затем откройте план и сверьте свой ответ.</p>
    <p class="draft-note" role="status"></p>
    <div class="ticket-list">${m.map(s=>`<article class="ticket-card">
      <h2>${s.id}. ${o(s.title)}</h2>
      <label for="draft-${s.id}">Черновик ответа</label>
      <textarea id="draft-${s.id}" rows="4" spellcheck="false"></textarea>
      <details><summary>Сверить план</summary><div>${O(s)}
      <a href="${g(s)}">Перейти к разбору темы</a></div></details>
    </article>`).join("")}</div>
    <button class="action primary" data-new-ticket>Вытянуть новый билет</button>
  </section>`;const t=n.querySelector(".draft-note");function a(){const s=V()?"Черновики сохраняются только в этой вкладке. Новый билет очистит оба поля.":"Хранилище недоступно. Черновики сохраняются до перезагрузки страницы или смены билета.";t.textContent!==s&&(t.textContent=s)}for(const s of m){const c=n.querySelector(`#draft-${s.id}`);c.value=y[s.id]||"",c.addEventListener("input",()=>{y[s.id]=c.value,a()})}a()}function P(e){C.disconnect();const t=location.hash,a=/^#q-\d+$/.test(t)?$(t.slice(3)):null;a?R(a):t==="#ticket"?H():B();for(const s of document.querySelectorAll("[data-main-nav]"))s.dataset.mainNav===(t==="#ticket"?"ticket":a?"topic":"map")?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current");if(document.title=a?`${a.id}. ${a.short} · Бухгалтерский учёт`:t==="#ticket"?"Случайный билет · Бухгалтерский учёт":"Бухгалтерский учёт · Подготовка к экзамену",e){const s=b&&n.querySelector(`[data-station="${b}"]:not([hidden])`);if(s){b="",s.focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}window.scrollTo(0,0),n.focus({preventScroll:!0})}}n.addEventListener("click",e=>{const t=e.target.closest("[data-station]");t&&(b=t.dataset.station);const a=e.target.closest("button");if(a){if(a.dataset.motion)if(n.querySelector("iframe")?.contentWindow?.postMessage(a.dataset.motion,"*"),a.dataset.motion==="scene-still"){const s=n.querySelector(".scene-key");s.open=!0,s.querySelector("summary").focus({preventScroll:!0}),s.scrollIntoView({block:"nearest"})}else n.querySelector(".scene-frame").scrollIntoView({block:"nearest"});if(a.dataset.jump){const s=document.getElementById(a.dataset.jump);s.id==="full"&&(s.open=!0),(s.id==="full"?s.querySelector("summary"):s).focus({preventScroll:!0}),s.scrollIntoView()}if(a.hasAttribute("data-new-ticket")){if(Object.values(y).some(s=>s.trim())&&!window.confirm("Очистить оба черновика и вытянуть новый билет?"))return;H(!0),n.querySelector("#heading").focus({preventScroll:!0}),window.scrollTo(0,0)}}});window.addEventListener("hashchange",()=>P(!0));z();P(!1);
