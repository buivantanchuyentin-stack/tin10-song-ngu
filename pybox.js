// Ô Python trên trang, dùng chung cho các bài lập trình. Lệnh được chạy bằng PY (py.js).
// shellBox(id, [lệnh mẫu], mem): cửa sổ gõ lệnh trực tiếp; mem = 1 thì hiện các biến đang có trong bộ nhớ.
// editBox(id, [[tên nút, chương trình]…], tên tệp): cửa sổ soạn thảo. startPy() gọi một lần trong init của bài.
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const KIND={int:"integer",float:"float",str:"string"};
const EDITS={};
const RAW='autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';
const cmdBtn=(id,t,name)=>`<button data-cmd="${id}" data-t="${at(t)}">${name||`<code>${esc(t)}</code>`}</button>`;
const shellBox=(id,cmds,mem)=>`${cmds.length?`<div class="row chips">${cmds.map(x=>cmdBtn(id,x)).join("")}</div>`:""}
<div class="py"><p class="pyh"><b>Python</b> Interactive mode</p><div class="log" id="${id}-log" tabindex="0" role="log" aria-label="Kết quả lệnh"></div>${mem?`<div class="mem" id="${id}-mem" aria-live="polite"></div>`:""}<div class="pin"><code>&gt;&gt;&gt;</code><input id="${id}" aria-label="Gõ lệnh Python rồi nhấn Enter" ${RAW}><button class="go" data-enter="${id}">Enter</button></div></div>`;
const editBox=(id,ex,file)=>{EDITS[id]=ex;return`<div class="row chips">${ex.map((x,i)=>`<button data-ed="${id}" data-i="${i}">${x[0]}</button>`).join("")}</div>
<div class="py"><p class="pyh"><b>${file}</b> Script mode</p><textarea id="${id}" rows="${Math.max(5,ex[0][1].split("\n").length+1)}" aria-label="Soạn chương trình Python" ${RAW} wrap="off">${esc(ex[0][1])}</textarea><div class="pin"><button class="go" data-run="${id}">Run (F5)</button><span>The result is here:</span></div><div class="log" id="${id}-out" tabindex="0" role="log" aria-label="Kết quả chạy chương trình"></div></div>`};
const startPy=()=>{
 const sh={};
 const mem=id=>{const el=$(`#${id}-mem`);if(el)el.innerHTML=`<span>Memory:</span>${[...sh[id].env].map(([k,v])=>`<div><b>${esc(k)}</b><code>${esc(PY.show(v))}</code></div>`).join("")||"<span>empty</span>"}`};
 // Kết quả kèm tên kiểu dữ liệu, mũi tên lên xuống gọi lại lệnh cũ
 const enter=(id,t)=>{const s=sh[id],log=$(`#${id}-log`),r=PY.shell(t,s.env);
  if(t.trim()){s.old.push(t);s.at=s.old.length}
  if(r.quit){s.env.clear();mem(id);log.innerHTML=`<p class="pt">Bye bye! Python is ready again.</p>`;return}
  log.insertAdjacentHTML("beforeend",`<div><p class="pc">&gt;&gt;&gt; ${esc(t)}</p>${r.out.map((o,i)=>`<p>${esc(o)}${KIND[r.type]&&i==r.out.length-1?`<i>${KIND[r.type]}</i>`:""}</p>`).join("")}${r.err?`<p class="pe">${esc(r.err)}</p>`:""}</div>`);log.scrollTop=log.scrollHeight;mem(id)};
 $$("[data-enter]").forEach(b=>{const id=b.dataset.enter,el=$("#"+id);sh[id]={old:[],at:0,env:new Map()};el.value="";mem(id);
  const go=()=>{enter(id,el.value);el.value=""};
  el.onkeydown=e=>{const s=sh[id];if(e.key=="Enter"&&!e.isComposing){e.preventDefault();go()}else if(e.key=="ArrowUp"||e.key=="ArrowDown"){e.preventDefault();s.at=Math.min(s.old.length,Math.max(0,s.at+(e.key=="ArrowUp"?-1:1)));el.value=s.old[s.at]||""}};
  b.onclick=()=>{go();el.focus({preventScroll:true})}});
 $$("[data-cmd]").forEach(b=>b.onclick=()=>b.dataset.t.split("\n").forEach(t=>enter(b.dataset.cmd,t)));
 const run=id=>{const r=PY.file($("#"+id).value);$(`#${id}-out`).innerHTML=r.out.length||r.err?r.out.map(o=>`<p>${esc(o)||"&nbsp;"}</p>`).join("")+(r.err?`<p class="pe">${esc(r.err)}</p>`:""):`<p class="pt">Nothing to show. Use print.</p>`};
 $$("[data-run]").forEach(b=>{const id=b.dataset.run;b.onclick=()=>run(id);$("#"+id).onkeydown=e=>{if(e.key=="F5"){e.preventDefault();run(id)}}});
 $$("[data-ed]").forEach(b=>b.onclick=()=>{const id=b.dataset.ed;$("#"+id).value=EDITS[id][b.dataset.i][1];run(id)})};
