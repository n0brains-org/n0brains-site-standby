import{r as g,s as f,e as r,b as i,d as u}from"./proofview.DxwpRTk6.js";import{i as y}from"./recordshape.C71MWwzI.js";const d=["#00ff41","#34d399","#22d3ee","#a3e635","#fbbf24"],n=s=>document.getElementById(s),m=s=>s==null?"—":Math.round(s*100)+"%",c=s=>(s??0)>=0?"pos":"neg";function $(s,p){const e=d[p%d.length],a=Math.round((s.win||0)*100);return`
      <article class="pcard" style="--c:${e}">
        <header class="pcard-top"><span class="pcard-name">${r(s.name)}</span><span class="pcard-badge">PASSING</span></header>
        <div class="pcard-mid">
          <div class="ring" style="background:conic-gradient(${e} ${a*3.6}deg, #1a1a1a 0);">
            <div class="ring-inner"><span class="ring-num">${a}<span class="ring-pct">%</span></span><span class="ring-lbl">win</span></div>
          </div>
          <div class="pcard-stats">
            <div class="ps"><span class="ps-k">vs BTC</span><span class="ps-v" style="color:${e}">${i(s.excess)}</span></div>
            <div class="ps"><span class="ps-k">average after cost</span><span class="ps-v ${c(s.avg)}">${i(s.avg)}</span></div>
            <div class="ps"><span class="ps-k">signals</span><span class="ps-v">${s.n.toLocaleString("en-US")}</span></div>
            <div class="ps"><span class="ps-k">vs BTC, 95% low</span><span class="ps-v ${c(s.low)}">${i(s.low)}</span></div>
          </div>
        </div>
        <p class="pcard-foot">${r(s.status)}</p>
      </article>`}function h(s,p){const e=g(s),a=f(s),l=e.filter(t=>t.pass),w=e.filter(t=>!t.pass);n("wr-status-text").textContent=`${a.pass} of ${a.types} types passing · rolling 30 days · live`,n("stat-proven").textContent=String(a.pass),n("stat-failed").textContent=String(a.fail),n("stat-tracked").textContent=String(a.types),n("stat-n").textContent=a.signals.toLocaleString("en-US"),n("wr-proven").innerHTML=l.length?l.map($).join(""):"<div class='wr-empty'>No type passes our test right now. Every type and its figures are listed below.</div>",n("wr-demoted").innerHTML=w.map(t=>`
      <div class="drow">
        <span class="drow-name">${r(t.name)}</span>
        <span class="drow-stat">${m(t.win)} <i>win</i></span>
        <span class="drow-stat ${c(t.excess)}">${i(t.excess)} <i>vs BTC</i></span>
        <span class="drow-stat drow-n">${t.n.toLocaleString("en-US")} <i>n</i></span>
        <span class="drow-why">${u(t)}</span>
      </div>`).join(""),n("wr-note").textContent=p||"",a.at&&(n("wr-meta").textContent="Measured on real Hyperliquid prices · last updated "+new Date(a.at*1e3).toISOString())}let o=!1;async function v(){try{const s=await(await fetch("https://api.n0brains.com/charts/proof",{cache:"no-store"})).json();if(!y(s.types))throw new Error("unexpected answer");h(s.types,s.yardstick_note),o=!0}catch{n("wr-status-text").textContent=o?"showing the last reading":"scoreboard unavailable",o||(n("wr-proven").innerHTML="<div class='wr-empty'>The record could not be read. Try again in a minute, or see <a href='/proof'>/proof</a>.</div>")}}v();setInterval(v,6e4);
