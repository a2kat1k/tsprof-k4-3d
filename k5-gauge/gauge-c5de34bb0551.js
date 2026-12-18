(()=>{document.body.innerHTML=`<main>
<header><div><small>К5 &nbsp; / &nbsp; принцип работы</small><h1>Толщиномер в разрезе</h1></div>
<div class="sizes" aria-label="Общая толщина образца"><button aria-pressed="true">6 мм</button><button aria-pressed="false">8 мм</button></div></header>
<svg viewBox="0 0 730 428" role="img" aria-labelledby="desc">
<title id="desc">Шток и шкала движутся вверх вместе с лапкой. Оранжевая стрелка закреплена на корпусе.</title>
<defs>
 <linearGradient id="metal"><stop stop-color="#88949c"/><stop offset=".32" stop-color="#f7fbff"/><stop offset=".63" stop-color="#ced8df"/><stop offset="1" stop-color="#768792"/></linearGradient>
 <linearGradient id="base" x2="0" y2="1"><stop stop-color="#6e7c86"/><stop offset=".2" stop-color="#394855"/><stop offset="1" stop-color="#222e37"/></linearGradient>
 <pattern id="grit" width="12" height="9" patternUnits="userSpaceOnUse"><rect width="12" height="9" fill="#47535d"/><path d="M0 4h2m2-2h2M8 8h3M5 6h1" stroke="#a5b4bc" opacity=".42"/></pattern>
</defs>
<path d="M45 369V110Q45 85 71 85H355Q370 85 370 100V231Q370 245 355 245H161Q140 245 140 269V369Z" fill="#2e3b45"/>
<path d="M63 357V283Q63 260 80 260H123V357Z" fill="#1a2630"/>
<path d="M223 85H333V245H223Z" fill="#121e28"/>
<rect x="26" y="368" width="677" height="42" rx="6" fill="url(#base)"/>
<rect x="28" y="368" width="673" height="6" rx="2" fill="#879aa6"/>
<text x="365" y="398" fill="#eef4f7" text-anchor="middle">Неподвижная опора</text>
<g id="stone">
 <rect id="grain" x="226" width="454" fill="url(#grit)"/>
 <path d="M226 332H680L672 368H234Z" fill="#c6382e"/>
 <path d="M226 333H680" stroke="#ff8976" stroke-width="2"/>
 <text id="gritText" x="458" fill="white" text-anchor="middle">Абразив</text>
 <text x="458" y="357" fill="white" text-anchor="middle">Алюминиевый бланк · 3 мм</text>
</g>
<g id="shaft">
 <rect x="282" y="153" width="27" height="207" fill="url(#metal)" stroke="#596977"/>
 <rect x="244" y="151" width="42" height="184" rx="3" fill="#f3f0df" stroke="#6a7170"/>
 <g id="ticks"></g>
 <rect x="273" y="342" width="45" height="14" rx="3" fill="#74848f"/>
 <path d="M265 354H326L333 361V368H258V361Z" fill="#203440"/>
 <path d="M258 365H333" stroke="#e37732" stroke-width="5"/>
</g>
<rect x="59" y="130" width="153" height="91" rx="10" fill="#0c171e" stroke="#51636e" stroke-width="2"/>
<text x="136" y="154" font-size="15" fill="#b6c7cf" text-anchor="middle">Ход штока</text>
<text id="value" x="136" y="198" font-size="29" font-family="Consolas,monospace" text-anchor="middle" fill="#ffad69"/>
<path d="M213 187H229V182L247 194L229 206V201H213Z" fill="#ff802f"/>
<path d="M244 194H260" stroke="#e05b14" stroke-width="1.7"/>
<g fill="none" stroke="#70818a" stroke-width="1.6">
 <path id="scaleLink"/><path id="footLink"/>
 <path d="M289 194L390 194L417 167" stroke="#c4561a" stroke-dasharray="5 3"/>
</g>
<text x="424" y="80">Шкала на штоке</text>
<text x="424" y="105" font-weight="400" fill="#53616a">Ходит вверх и вниз</text>
<text x="424" y="163" fill="#ad4510">Считыватель</text>
<text x="424" y="188" font-weight="400" fill="#53616a">Стоит на месте</text>
<text id="footLabel" x="424">Лапка</text>
<g id="result" fill="#a34211"><path id="bracket" stroke="#b94a12" fill="none" stroke-width="2.2"/><text id="measured" x="218" text-anchor="end" font-size="19"/></g>
</svg>
<nav><button>1. Ноль</button><button>2. Подъём</button><button>3. Камень</button><button>4. Замер</button></nav>
<footer>
<div aria-live="polite"><h2 id="title"></h2><p id="copy"></p></div>
<div class="actions"><button id="auto">Показать целиком</button><button id="go"></button></div>
<div class="note">Схема для концепта К5. Толщина увеличена для наглядности. Деления показаны условно.</div>
</footer>
</main>`;const e=t=>document.getElementById(t),g=[...document.querySelectorAll("nav button")],M=[...document.querySelectorAll(".sizes button")];let a=6,c=0,d=0,h=0,r="idle",l=0;const p=matchMedia("(prefers-reduced-motion: reduce)");for(let t=-3;t<=11;t++){const i=194+12*t;e("ticks").innerHTML+='<path d="M244 '+i+"h"+(t%2?10:15)+'" stroke="#42505a" stroke-width="1.5"/>'+(t>=0&&t%2===0?'<text x="272" y="'+(i+4.7)+'" font-size="13" text-anchor="middle">'+t+"</text>":"")}function u(t){h=t;const i=t<1?10*t:t<2?10:10-(t-2)*(10-a),n=i*12,o=690*(1-Math.max(0,Math.min(1,t-1)));e("stone").style.visibility=t<=1?"hidden":"visible",e("shaft").setAttribute("transform","translate(0 "+-n+")"),e("stone").setAttribute("transform","translate("+o+" 0)"),e("grain").setAttribute("y",368-12*a),e("grain").setAttribute("height",(a-3)*12),e("gritText").setAttribute("y",339-(a-3)*6),e("gritText").textContent="Абразив · "+(a-3)+" мм",e("value").textContent=i.toFixed(1).replace(".",",")+" мм",e("scaleLink").setAttribute("d","M284 "+(162-n)+"L388 77H415");const s=Math.min(273,358-n);e("footLink").setAttribute("d","M332 "+(361-n)+"L392 "+s+"H415"),e("footLabel").setAttribute("y",s+5),e("result").style.display=t===3?"":"none",e("bracket").setAttribute("d","M186 "+(368-n)+"H226M186 368H226M191 "+(368-n)+"V368"),e("measured").setAttribute("x",184),e("measured").setAttribute("y",374-n/2),e("measured").textContent=a+" мм"}function f(t,i=!1){c=t,g.forEach((n,o)=>n.setAttribute("aria-current",o===t?"step":"false")),e("title").textContent=["Пустая площадка — это ноль","Поднимаем лапку рукой","Кладём камень бланком вниз",i?"Опускаем лапку":"Лапка легла на абразив"][t],e("copy").textContent=["Лапка касается опоры. Считыватель запоминает это положение как ноль. Смотрите на оранжевую стрелку у шкалы.","Лапка поднимается с нулевой отметки до 10 мм. Шкала движется вместе с ней, а оранжевая стрелка остаётся на месте.","Под лапкой ещё есть зазор. Датчик по-прежнему показывает 10 мм, потому что шток не сдвинулся.",i?"Пружина опускает лапку. Когда лапка коснётся абразива, на экране появится толщина камня вместе с бланком.":"Лапка остановилась на "+a+" мм выше пустой опоры. Бланк и абразив вместе дают 3 + "+(a-3)+" = "+a+" мм."][t],e("go").textContent=["Поднять лапку →","Вставить камень →","Опустить лапку →","Вернуть к нулю"][t]}const k=t=>t*t*(3-2*t);function b(){cancelAnimationFrame(d),d=0}function x(t){r=t,e("auto").setAttribute("data-mode",r),e("auto").textContent=r==="running"?"Пауза":r==="paused"?"Продолжить":"Показать целиком",r==="idle"&&e("auto").style.setProperty("--done","0%")}function m(t,i=!0){b(),x("idle");const n=h,o=performance.now(),s=i&&!p.matches?Math.abs(t-n)*860:0;f(t,t===3&&s>0);function w(H){const y=s?Math.min(1,Math.max(0,(H-o)/s)):1;u(y===1?t:n+(t-n)*k(y)),y<1?d=requestAnimationFrame(w):(d=0,f(t))}w(o)}function v(){b(),r!=="paused"&&(l=0,u(0),f(1)),x("running");let t=performance.now();function i(n){if(r!=="running")return;l+=Math.min(100,Math.max(0,n-t)),t=n;const o=l<2400?1:l<5e3?2:3,s=Math.min(1,(l-[0,0,2400,5e3][o])/1100);if(c!==o&&f(o,o===3&&!p.matches),u(o-1+(p.matches?1:k(s))),e("auto").style.setProperty("--done",Math.min(100,l/61)+"%"),l>=6100){d=0,f(3),x("idle");return}d=requestAnimationFrame(i)}i(t)}g.forEach((t,i)=>t.onclick=()=>m(i)),e("go").onclick=()=>m((c+1)%4),e("auto").onclick=()=>{r==="running"?(b(),x("paused")):v()},M.forEach((t,i)=>t.onclick=()=>{a=i?8:6,M.forEach(n=>n.setAttribute("aria-pressed",n===t)),u(h),f(c,c===3&&h<3)}),m(0,!1)})();
