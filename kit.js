// Khối dùng chung cho mọi bài
const LESSONS={},S={a:{}},$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const at=s=>s.replace(/"/g,"&quot;");
const spk=t=>`<button class="spk" data-say="${at(ops(t)).replace(/([A-Za-z])_(?=[A-Za-z])/g,"$1 ").replace(/_+/g,"…")}" aria-label="Nghe: ${at(t)}">${ICON}</button>`;
// Dưới mỗi câu tiếng Anh là phiên âm, không dịch nghĩa. say: cách đọc riêng khi cần (ví dụ số nhị phân).
const plain=t=>String(t).replace(/<br>/g," ").replace(/<\/?[a-z][^>]*>/gi,"");
// Chữ cái A đọc là /eɪ/, khác mạo từ "a"; dấu hai chấm sau nguyên âm dài dễ nhầm với dấu kéo dài nên đổi thành dấu phẩy
const ph=(en,say)=>`<span class="ph">/${ipa(plain(say||en).replace(/\b(letter|Show) A\b/g,"$1 ay").replace(/\bA to F\b/g,"ay to F")).replace(/ː:/g,"ː,")}/</span>`;
const bi=(en,say)=>`<p>${en}</p>${say===0?"":ph(en,say)}`;
const line=([en])=>`<div class="ln">${spk(en)}<div>${bi(en)}</div></div>`;
const say=(rows,note="")=>`<details class="say" open><summary>Lời giảng cho thầy cô</summary>${note?`<p style="margin:0 0 14px">${note}</p>`:""}<div class="lines">${rows.map(line).join("")}</div></details>`;
const word=([en,tr,near,ex])=>`<div class="word">${spk(en+". "+ex)}<div><div class="h"><h3>${en}</h3><span class="ipa">${tr}</span></div><p class="near">Đọc gần giống: ${near}</p>${bi(ex)}</div></div>`;
// Câu hỏi chọn: {id,q,vi,o:[lựa chọn],k:đáp án đúng,why}
const pick=x=>`<div class="q${x.long?" long":""}" data-q="${x.id}"><div>${bi(x.q,x.say)}</div><div class="row">${x.o.map((o,i)=>`<button data-pick="${x.id}" data-i="${i}" aria-pressed="false">${x.o.length==4&&!x.ip?`<b class="ltr">${"ABCD"[i]}.</b> `:""}${o}${x.ip&&!o.includes("<code>")?ph(o.slice(3)):""}</button>`).join("")}</div><p class="fb" role="status" hidden></p></div>`;
const num=x=>`<div class="q" data-q="${x.id}"><label for="${x.id}"><span>${x.q}</span>${x.say===0?"":ph(x.q,x.say)}</label><input id="${x.id}" data-num="${x.id}" inputmode="decimal" autocomplete="off" placeholder="?"><p class="fb" role="status" hidden></p></div>`;
const Q={};const reg=a=>(a.forEach(x=>Q[x.id]=x),a);
// Điểm luyện tập: cần #score và #redo
const scoring=ids=>{S.onAnswer=()=>{$("#score").textContent=ids.filter(i=>S.a[i]!=null&&val(S.a[i])===Q[i].k).length+" / "+ids.length+" đúng"};S.onAnswer();$("#redo").onclick=()=>{ids.forEach(i=>delete S.a[i]);paintAll()}};
// Đọc số học sinh gõ: chấp nhận 2097152, 2,097,152, 2.097.152 và 97,7
const val=v=>+String(v).replace(/\s/g,"").replace(/[.,](?=\d{3}(\D|$))/g,"").replace(",",".");
// Các bước lên lớp. k: loại việc, m: phút, say: câu thầy cô nói, act: việc thầy cô làm, ans: câu học sinh trả lời, x: nội dung chiếu, src: nguồn trong sách
const steps=a=>`<ol class="flow">${a.map(x=>`<li><div class="kd"><b>${x.k}</b><span>${x.m}’</span></div><div class="stk"><div class="stk tell">${x.say.map(t=>line([t])).join("")}</div>${x.x||""}<div class="tn">${x.src?`<p><b>${x.src}</b></p>`:""}<p><b>Thầy cô làm:</b> ${x.act}</p>${x.ans?`<p><b>Học sinh trả lời:</b></p>${x.ans.map(t=>`<div class="an">${bi(t)}</div>`).join("")}`:""}</div></div></li>`).join("")}</ol>`;
// Khung ghi vở
const note=a=>`<div class="nb"><p class="nt">Write in your notebook <span>(Ghi vở)</span></p>${a.map(([c,t])=>`<div class="n${c=="c"?"p":c}">${c=="c"?`<p>${t}</p>`:bi(t)}</div>`).join("")}</div>`;
// Kiểm tra nhanh: 5 câu bốn phương án, phiên âm nằm trong nút. a: [câu hỏi, các phương án, đáp án đúng, lời giải thích]
const quizSet=(g,a)=>reg(a.map(([q,o,k,why,say],i)=>({id:g+i,say,long:1,ip:1,q,o:o.map((t,j)=>"ABCD"[j]+". "+t),k,why})));
const quickStep=(qs,act)=>({k:"Quick check",m:3,say:["Five questions. Show A, B, C or D."],act,x:`<div>${qs.map(pick).join("")}</div>`});
// Bảng phân bố thời gian của tiết p
const plan=(id,p)=>{const a=LESSONS[id].sections.filter(s=>s.p==p);return `<div class="box plan"><h3>Period ${p}: ${a.reduce((t,s)=>t+s.min,0)} minutes</h3><ol>${a.map(s=>`<li><a href="#${id}-${s.id}">${s.nav}</a><b>${s.min}’</b></li>`).join("")}</ol></div>`};
