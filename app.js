{
let tts=null,cur=0,L=null,LID="";
const app=$("#app"),root=document.documentElement,B=document.body,mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const SCENE=`<svg viewBox="0 0 640 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Chiếc điện thoại bị rơi trước cổng trường lúc bình minh"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1746c4"/><stop offset=".6" stop-color="#6f8fe8"/><stop offset="1" stop-color="#ffd98a"/></linearGradient><linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1c3fae"/><stop offset="1" stop-color="#ef935c"/></linearGradient></defs>
<rect width="640" height="360" fill="url(#sk)"/><circle cx="470" cy="262" r="58" fill="#ffe9a8"/>
<path d="M0 270Q90 220 190 262T400 250T640 264V360H0z" fill="#5a78d6"/>
<g fill="#2c51bd"><rect x="150" y="196" width="340" height="150"/><path d="M130 196h380l-36-34H166z"/></g><g fill="#ffe08a">${[0,1,2,3,4,5,6].map(i=>`<rect x="${168+i*46}" y="212" width="26" height="34"/>`).join("")}</g>
<path d="M0 360V120Q56 74 92 130Q132 160 98 210L92 360z" fill="#12358f"/><path d="M640 360V96Q576 70 560 140Q524 178 560 226L566 360z" fill="#12358f"/>
<rect x="170" y="150" width="26" height="210" fill="#ffd43a"/><rect x="444" y="150" width="26" height="210" fill="#ffd43a"/><path d="M188 150h8v210h-8zM462 150h8v210h-8z" fill="#c99700"/><rect x="150" y="116" width="340" height="44" rx="4" fill="#d92a14"/><text x="320" y="147" text-anchor="middle" font-family="Paytone One,Lexend,sans-serif" font-size="25" fill="#fff">TRƯỜNG THPT</text>
<g stroke="#0c2a78" stroke-width="5" fill="none"><path d="M200 260h110v98M330 358v-98h110M200 300h110M330 300h110"/>${[222,244,266,288,352,374,396,418].map(x=>`<path d="M${x} 244V358"/>`).join("")}</g>
<rect y="358" width="640" height="202" fill="#22397f"/><path d="M0 358h640v14H0z" fill="#e8ecfa"/><path d="M0 372h640v12H0z" fill="#8c9bd0"/><path d="M40 470l110-14 6 10-112 16zM500 520l120-14 6 10-122 16z" fill="#ffd43a" opacity=".8"/>
<g transform="translate(330 402) rotate(-14)"><path d="M-92-158h210q18 0 18 18v296q0 18-18 18H-92z" fill="#0b1740" opacity=".55" transform="translate(10 12)"/><rect x="-112" y="-170" width="220" height="330" rx="28" fill="#080d1f"/><rect x="-112" y="-170" width="220" height="330" rx="28" fill="none" stroke="#7f8fc4" stroke-width="3"/><rect x="-100" y="-157" width="196" height="304" rx="18" fill="url(#ps)"/><path d="M-60 147l120-304h36v120L10 147z" fill="#fff" opacity=".09"/><text x="-2" y="-52" text-anchor="middle" font-family="Paytone One,Lexend,sans-serif" font-size="58" fill="#fff">04:30</text><text x="-2" y="-14" text-anchor="middle" font-family="Lexend,sans-serif" font-size="18" fill="#fff">Whose phone is this?</text><rect x="-84" y="22" width="164" height="44" rx="12" fill="#fff" opacity=".92"/><rect x="-84" y="76" width="164" height="44" rx="12" fill="#fff" opacity=".92"/><text x="-68" y="50" font-family="Lexend,sans-serif" font-size="16" fill="#101a3a">18,500 steps</text><text x="-68" y="104" font-family="Lexend,sans-serif" font-size="16" fill="#101a3a">1 new message</text></g></svg>`;
const btn=(id,t,p)=>`<button id="${id}"${p==null?"":` aria-pressed="${p}"`}>${t}</button>`;
const home=()=>{app.innerHTML=`<div class="hero"><div><h1>Dạy Tin 10 bằng tiếng Anh dễ hiểu</h1><p style="font-size:18px">Mỗi bài có trò chơi khởi động 5 đến 10 phút, nội dung tiếng Anh có phiên âm và lời giảng cho thầy cô.</p><a class="btn go" href="#bai-1">Bài 1: Thông tin và xử lí thông tin</a><a class="btn go" href="#bai-4">Bài 4: Hệ nhị phân và dữ liệu số nguyên</a><a class="btn go" href="#bai-8">Bài 8: Mạng máy tính trong cuộc sống hiện đại</a><a class="btn go" href="#bai-16">Bài 16: Ngôn ngữ lập trình bậc cao và Python</a><a class="btn go" href="#bai-17">Bài 17: Biến và lệnh gán</a><a class="btn go" href="#bai-18">Bài 18: Các lệnh vào ra đơn giản</a><a class="btn go" href="#bai-19">Bài 19: Câu lệnh điều kiện if</a><a class="btn go" href="#bai-20">Bài 20: Câu lệnh lặp for</a><a class="btn go" href="#bai-21">Bài 21: Câu lệnh lặp while</a></div>${SCENE}</div>
<div class="band"><div class="in" style="gap:12px"><h2>Bài giảng theo chủ đề</h2><p>Bài 1, 4, 8 và các bài từ 16 đến 21 đã dùng được. Bốn bài còn lại là đề xuất, kèm ý tưởng khởi động.</p><div>${CHAPTERS.map(c=>`<div class="chap"><div><p><b>Chủ đề ${c.c}</b></p><p>${c.t}</p></div><div><h3>${c.n}. ${c.vi}</h3><p>${c.en}</p>${c.open?`<a class="btn go" style="margin-top:12px" href="#${c.open}">Mở bài giảng</a>`:`<p style="margin-top:8px;opacity:.75">Chưa soạn</p>`}</div><div class="stk" style="gap:8px"><p>${c.why}</p><p><b>Khởi động:</b> ${c.warm}</p></div></div>`).join("")}</div></div></div>`;
 S.key=null;B.classList.remove("playing");$("#tools").innerHTML="";document.title="Tin 10 song ngữ"};
const lesson=id=>{L=LESSONS[id];LID=id;if(S.lid&&S.lid!=id)S.end=0;S.lid=id;
 app.innerHTML=`<nav class="jump" aria-label="Các phần của bài">${L.sections.map(s=>`<a href="#${id}-${s.id}">${s.nav}${s.min?` <b>${s.min}’</b>`:""}</a>`).join("")}</nav>`+L.sections.map(s=>`<section class="band ${s.c}" id="${id}-${s.id}"><div class="in">${s.html}</div></section>`).join("");
 $("#tools").innerHTML=btn("bph","Phiên âm",!B.classList.contains("noph"))+btn("bsay","Lời giảng",!B.classList.contains("nosay"))+`<button class="go" id="bshow">Trình chiếu</button>`;
 $("#bph").onclick=e=>flip(e.currentTarget,"noph");$("#bsay").onclick=e=>flip(e.currentTarget,"nosay");$("#bshow").onclick=()=>show(near());
 for(const e of $$("#app input[id],#app select[id]"))if(S.f?.[e.id]!=null)e.value=S.f[e.id];
 for(const h of $$("#app section h3,#app section p.big"))if(h.textContent.trim()&&!h.closest(".word,.gamebox,.magic,.nb")&&!h.nextElementSibling?.matches(".ph")&&(h.matches("h3")||h.textContent.includes("___")))h.insertAdjacentHTML("afterend",ph(h.textContent));
 for(const h of $$("#app h2"))h.insertAdjacentHTML("beforeend",ph(h.textContent));
 L.init();paintAll();if(B.classList.contains("show"))show(0)};
const flip=(b,c)=>{const off=B.classList.toggle(c);b.setAttribute("aria-pressed",!off);mem(c,off?1:0)};
const near=()=>Math.max(0,$$("section").findLastIndex(s=>s.getBoundingClientRect().top<innerHeight/2));
const show=i=>{const a=$$("section");if(!a.length)return;cur=Math.max(0,Math.min(a.length-1,i));if(!B.classList.contains("show")){B.classList.add("show");$("#deck").hidden=false;root.requestFullscreen?.().catch(()=>{})}
 a.forEach((s,k)=>s.classList.toggle("cur",k==cur));$("#pos").textContent=`${L.sections[cur].nav} (${cur+1}/${a.length})`;$("#prev").disabled=!cur;$("#next").disabled=cur==a.length-1;scrollTo(0,0)};
const hide=()=>{if(!B.classList.contains("show"))return;B.classList.remove("show");$("#deck").hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$$("section")[cur]?.scrollIntoView()};
$("#prev").onclick=()=>show(cur-1);$("#next").onclick=()=>show(cur+1);$("#exit").onclick=hide;
addEventListener("keydown",e=>{if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|SELECT/.test(e.target.tagName))S.key?.(e)});
addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)hide()});
addEventListener("keydown",e=>{if(B.classList.contains("playing")||!B.classList.contains("show")||/INPUT|SELECT/.test(e.target.tagName))return;if(["ArrowRight","PageDown"].includes(e.key)){e.preventDefault();show(cur+1)}if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();show(cur-1)}if(e.key=="Escape")hide()});
// Hết trò chơi thì sang phần kế tiếp
window.nextPart=()=>{if(B.classList.contains("show"))show(cur+1);else $(`#${LID}-tu-khoa`)?.scrollIntoView()};
// Chấm câu hỏi
window.paintAll=()=>{for(const el of $$("[data-q]")){const id=el.dataset.q,x=Q[id],v=S.a[id],fb=$(".fb",el),inp=$("input",el);$$("[data-pick]",el).forEach(b=>b.setAttribute("aria-pressed",v===+b.dataset.i));if(inp&&v==null)inp.value="";else if(inp&&document.activeElement!=inp)inp.value=v;const has=v!=null&&v!=="";fb.hidden=!has;if(has){const ok=val(v)===x.k;fb.className="fb "+(ok?"y":"n");const m=ok?"Correct! "+x.why:x.o?"Not yet. "+x.why:"Try again.";fb.innerHTML=m+ph(m)}}S.onAnswer?.()};
app.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(b){S.a[b.dataset.pick]=+b.dataset.i;paintAll()}});
app.addEventListener("click",e=>{const w=e.target.closest("[data-wipe]")?.dataset.wipe;if(w){for(const k in S.a)if(k.startsWith(w))delete S.a[k];paintAll()}});
app.addEventListener("change",e=>{const i=e.target.dataset?.num;if(i){const v=e.target.value.trim();if(v)S.a[i]=v;else delete S.a[i];paintAll()}});
// Đọc tiếng Anh
const syn=window.speechSynthesis;let on=null;
const off=()=>{on?.classList.remove("on");on=null};
const local=t=>new Promise(r=>{if(!syn)return r();syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.85;u.onend=u.onerror=r;syn.speak(u)});
app.addEventListener("click",async e=>{const b=e.target.closest("[data-say]");if(!b)return;const same=on==b;off();if(same){tts?.stop();syn?.cancel();return}on=b;b.classList.add("on");const t=b.dataset.say;
 try{if(tts)await tts.speak(t,{voice:"buttery",rate:.85,language:"en"});else await local(t)}catch(x){if(tts&&on==b&&x?.code=="not_granted"){tts=null;await local(t)}}if(on==b)off()});
if(!syn)B.classList.add("novoice");
window.claude?.use?.("tts").then(t=>{if(t){tts=t;B.classList.remove("novoice")}}).catch(()=>{});
for(const c of["noph","nosay"])if(mem(c)==="1")B.classList.add(c);
const route=()=>{const h=location.hash.slice(1),id=Object.keys(LESSONS).find(k=>h==k||h.startsWith(k+"-"));if(!id){hide();LID="";home();scrollTo(0,0);return}if(LID!=id)lesson(id);const t=document.getElementById(h);t?t.scrollIntoView():scrollTo(0,0)};
const start=d=>{Object.assign(S,d||{});S.a??={};addEventListener("hashchange",route);route();if(d?.show!=null&&L)show(d.show)};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({a:S.a,q1:S.q1,q4:S.q4,q8:S.q8,t16:S.t16,t17:S.t17,t18:S.t18,t19:S.t19,t20:S.t20,t21:S.t21,nogd:S.nogd,mute:S.mute,lid:S.lid,mg:S.mg,mr:S.mr,lp:S.lp,ac:S.ac,end:S.end,f:Object.fromEntries($$("#app input[id],#app select[id]").filter(e=>!e.dataset.num).map(e=>[e.id,e.value])),show:B.classList.contains("show")?cur:null}));
hot?.ready?hot.ready(start):start(hot?.data);
}
