// Ô Python trên trang, dùng chung cho các bài lập trình. Lệnh được chạy bằng PY (py.js).
// shellBox(id, [lệnh mẫu], mem): cửa sổ gõ lệnh trực tiếp; mem = 1 thì hiện các biến đang có trong bộ nhớ.
// editBox(id, [[tên nút, chương trình]…], tên tệp): cửa sổ soạn thảo, có ô nhập khi chương trình gọi input().
// loopBox(id, chương trình, [[biến, 0 đầu lượt | 1 cuối lượt]…], điều kiện): bảng theo dõi vòng lặp, bấm Next để mở từng lượt.
// startPy() gọi một lần trong init của bài.
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const KIND={int:"integer",float:"float",str:"string",bool:"boolean",list:"list",tuple:"tuple"};
const EDITS={},LOOPS={};
const RAW='autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';
const cmdBtn=(id,t,name)=>`<button data-cmd="${id}" data-t="${at(t)}">${name||`<code>${esc(t)}</code>`}</button>`;
const shellBox=(id,cmds,mem)=>`${cmds.length?`<div class="row chips">${cmds.map(x=>cmdBtn(id,x)).join("")}</div>`:""}
<div class="py"><p class="pyh"><b>Python</b> Interactive mode</p><div class="log" id="${id}-log" tabindex="0" role="log" aria-label="Kết quả lệnh"></div>${mem?`<div class="mem" id="${id}-mem" aria-live="polite"></div>`:""}<div class="pin"><code id="${id}-pt">&gt;&gt;&gt;</code><input id="${id}" aria-label="Gõ lệnh Python rồi nhấn Enter" ${RAW}><button class="go" data-enter="${id}">Enter</button></div></div>`;
const editBox=(id,ex,file)=>{EDITS[id]=ex;return`<div class="row chips">${ex.map((x,i)=>`<button data-ed="${id}" data-i="${i}">${x[0]}</button>`).join("")}</div>
<div class="py"><p class="pyh"><b>${file}</b> Script mode</p><textarea id="${id}" rows="${Math.max(5,...ex.map(x=>x[1].split("\n").length+1))}" aria-label="Soạn chương trình Python" ${RAW} wrap="off">${esc(ex[0][1])}</textarea><div class="pin"><button class="go" data-run="${id}">Run (F5)</button><span>The result is here:</span></div><div class="log" id="${id}-out" tabindex="0" role="log" aria-label="Kết quả chạy chương trình"></div><div class="pin" id="${id}-ask" hidden><code>Input</code><input id="${id}-in" aria-label="Nhập dữ liệu cho chương trình rồi nhấn Enter" ${RAW}><button class="go" data-type="${id}">Enter</button></div></div>`};
const loopBox=(id,src,cols,cond)=>{LOOPS[id]={src,cols,cond};return`<div class="loop"><pre class="code">${esc(src)}</pre><div class="stk"><div class="wide"><table class="cmp"><thead><tr><th>Turn</th>${cols.map(([n])=>`<th><code>${n}</code></th>`).join("")}${cond?`<th><code>${esc(cond)}</code></th>`:""}<th>Screen</th></tr></thead><tbody id="${id}-tb" aria-live="polite"></tbody></table></div><div class="row"><button class="go" data-loop="${id}">Next</button><button data-loop="${id}" data-all="1">Show all</button><button data-loop="${id}" data-all="0">Start again</button></div></div></div>`};
// Tách lệnh mẫu nhiều dòng: dòng thụt lề, elif và else đi cùng dòng ở trên
const chunks=t=>t.split(/\n(?![ \t]|elif\b|else\b)/);
const startPy=()=>{
 const sh={},ed={};
 const mem=id=>{const el=$(`#${id}-mem`);if(el)el.innerHTML=`<span>Memory:</span>${[...sh[id].env].map(([k,v])=>`<div><b>${esc(k)}</b><code>${esc(PY.show(v))}</code></div>`).join("")||"<span>empty</span>"}`};
 const lines=(a,n=150)=>a.slice(0,n).map(o=>`<p>${esc(o)||"&nbsp;"}</p>`).join("")+(a.length>n?"<p>…</p>":"");
 // Chạy một lệnh. Nếu lệnh gọi input() thì chờ, lần Enter sau là dữ liệu nhập
 const enter=(id,t)=>{const s=sh[id],log=$(`#${id}-log`);let c=s.wait;
  if(c){c.typed.push(t);c.box.remove()}else{if(t.trim()){s.old.push(t);s.at=s.old.length}c={t,typed:[]}}
  const env=PY.copy(s.env),r=PY.shell(c.t,env,c.typed);s.wait=null;
  if(r.quit){s.env.clear();mem(id);log.innerHTML=`<p class="pt">Bye bye! Python is ready again.</p>`}
  else{const n=r.out.length-1,d=document.createElement("div");d.innerHTML=`<p class="pc">&gt;&gt;&gt; ${esc(c.t).replace(/\n/g,"\n... ")}</p>${KIND[r.type]&&n>=0?lines(r.out.slice(0,-1))+`<p>${esc(r.out[n])}<i>${KIND[r.type]}</i></p>`:lines(r.out)}${r.err?`<p class="pe">${esc(r.err)}</p>`:""}`;log.append(d);
   if(r.wait)s.wait={...c,box:d};else s.env=env;mem(id);if(!s.wait&&s.next?.length)enter(id,s.next.shift())}
  $(`#${id}-pt`).textContent=s.wait?"Input:":">>>";log.scrollTop=log.scrollHeight};
 $$("[data-enter]").forEach(b=>{const id=b.dataset.enter,el=$("#"+id);sh[id]={old:[],at:0,env:new Map(),wait:null};el.value="";mem(id);
  const go=()=>{enter(id,el.value);el.value=""};
  el.onkeydown=e=>{const s=sh[id];if(e.key=="Enter"&&!e.isComposing){e.preventDefault();go()}else if(e.key=="ArrowUp"||e.key=="ArrowDown"){e.preventDefault();s.at=Math.min(s.old.length,Math.max(0,s.at+(e.key=="ArrowUp"?-1:1)));el.value=s.old[s.at]||""}};
  b.onclick=()=>{go();el.focus({preventScroll:true})}});
 $$("[data-cmd]").forEach(b=>b.onclick=()=>{const id=b.dataset.cmd,s=sh[id];s.wait=null;s.next=chunks(b.dataset.t);enter(id,s.next.shift());if(s.wait)$("#"+id).focus({preventScroll:true})});
 // Cửa sổ soạn thảo. Mỗi lần nhập thêm dữ liệu thì chạy lại từ đầu với đủ các giá trị đã nhập
 const run=(id,typed=[])=>{ed[id]=typed;const r=PY.file($("#"+id).value,new Map(),typed),out=$(`#${id}-out`),ask=$(`#${id}-ask`);
  out.innerHTML=r.out.length||r.err?lines(r.out,r.err?30:150)+(r.err?`<p class="pe">${r.line?`Line ${r.line}. `:""}${esc(r.err)}</p>`:""):`<p class="pt">Nothing to show. Use print.</p>`;
  ask.hidden=!r.wait;if(r.wait||r.err||typed.length)out.scrollTop=out.scrollHeight;if(r.wait){$(`#${id}-in`).value="";$(`#${id}-in`).focus({preventScroll:true})}};
 $$("[data-run]").forEach(b=>{const id=b.dataset.run,el=$("#"+id),inp=$(`#${id}-in`),put=x=>{const a=el.selectionStart;el.setRangeText(x,a,el.selectionEnd,"end");el.dispatchEvent(new Event("input"))};inp.value="";
  b.onclick=()=>run(id);
  const type=()=>run(id,[...ed[id],inp.value]);$(`[data-type="${id}"]`).onclick=type;inp.onkeydown=e=>{if(e.key=="Enter"&&!e.isComposing){e.preventDefault();type()}};
  // Xuống dòng thì giữ thụt lề, sau dấu hai chấm thì thụt thêm 4 dấu cách
  el.onkeydown=e=>{const l=el.value.slice(0,el.selectionStart).split("\n").at(-1);if(e.key=="F5"){e.preventDefault();run(id)}else if(e.key=="Enter"&&!e.isComposing){e.preventDefault();put("\n"+l.match(/^[ \t]*/)[0]+(/:\s*$/.test(l)?"    ":""))}else if(e.key=="Tab"&&!e.shiftKey&&!l.trim()){e.preventDefault();put("    ")}}});
 $$("[data-ed]").forEach(b=>b.onclick=()=>{const id=b.dataset.ed;$("#"+id).value=EDITS[id][b.dataset.i][1];run(id)});
 // Bảng theo dõi vòng lặp
 const loop=id=>{const o=LOOPS[id],r=PY.file(o.src),get=(e,n)=>e.has(n)?esc(PY.show(e.get(n))):"",test=e=>PY.shell(o.cond,PY.copy(e)).out[0];
  const cut=(a,k)=>esc(a.slice(k).replace(/\n/g," "));
  const rows=r.turns.map((t,i)=>`<tr><td>${i+1}</td>${o.cols.map(([n,k])=>`<td><code>${get(k?t.env:t.pre,n)}</code></td>`).join("")}${o.cond?`<td><code>${test(t.pre)}</code></td>`:""}<td><code>${cut(t.txt,0)}</code></td></tr>`);
  rows.push(`<tr class="last"><td>Stop</td>${o.cols.map(([n])=>`<td><code>${get(r.env,n)}</code></td>`).join("")}${o.cond?`<td><code>${test(r.env)}</code></td>`:""}<td><code>${cut(r.txt,0)}</code></td></tr>`);return rows};
 const at0={};$$("[data-loop]").forEach(b=>{const id=b.dataset.loop,rows=at0[id]??={rows:loop(id),n:0},draw=()=>{$(`#${id}-tb`).innerHTML=rows.rows.slice(0,rows.n).join("")||`<tr><td colspan="9">Guess first. Then press Next.</td></tr>`;$(`[data-loop="${id}"]:not([data-all])`).disabled=rows.n==rows.rows.length};
  b.onclick=()=>{const a=b.dataset.all;rows.n=a=="1"?rows.rows.length:a=="0"?0:Math.min(rows.rows.length,rows.n+1);draw()};if(!b.dataset.all)draw()})};
