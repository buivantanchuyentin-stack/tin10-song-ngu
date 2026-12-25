// Trò khởi động Bài 4: "Moo or Baa?" Giải mã thứ tiếng chỉ có hai từ, cuối trò lộ tên bài học.
const GAME4=(()=>{
const LESSON="Binary system and integer data";
// Vị khách: nửa bò (Moo), nửa cừu (Baa). mood: hungry, happy, sad
const alien=m=>`<svg viewBox="0 0 220 210" aria-hidden="true"><ellipse cx="110" cy="196" rx="92" ry="12" fill="#0a1433" opacity=".35"/><path d="M20 168q90-34 180 0-20 30-90 30t-90-30z" fill="#8c9bd0"/><path d="M110 152q60 0 90 16-20 30-90 30 60-20 0-46z" fill="#5f70ad"/><g fill="#ffd43a"><circle cx="58" cy="178" r="6"/><circle cx="92" cy="185" r="6"/><circle cx="128" cy="185" r="6"/><circle cx="162" cy="178" r="6"/></g>
<path d="M76 34Q58 26 60 6" stroke="#e8d9b5" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M140 34q6-18 22-24" stroke="#fff" stroke-width="5" fill="none"/><circle cx="164" cy="9" r="9" fill="#7ff0e4"/>
<path d="M52 62Q24 50 18 70q12 20 36 10z" fill="#101a3a"/><path d="M168 66q30-10 34 10-14 18-38 6z" fill="#3a3f55"/>
<path d="M110 26Q52 26 50 84q-2 84 60 84z" fill="#fff"/><path d="M110 26v44Q84 74 76 54q-4-16 10-24 12-4 24-4zM50 96q18 0 20 18t-14 24q-8-18-6-42z" fill="#101a3a"/>
<path d="M110 26q50-4 58 40 12 6 6 20 8 14-4 24 2 16-12 22-6 36-48 36z" fill="#d9dff0"/><path d="M110 58q34-2 36 32 4 54-36 60z" fill="#3a3f55"/>
<path d="M118 28q8-14 18-4 14-6 16 8 14 2 10 16-10 12-22 4-12 8-18-4z" fill="#fff"/>
<circle cx="86" cy="86" r="15" fill="#fff" stroke="#101a3a" stroke-width="3"/><circle cx="134" cy="86" r="15" fill="#fff"/>${m=="happy"?'<path d="M77 89q9-13 18 0M125 89q9-13 18 0" stroke="#101a3a" stroke-width="5" fill="none" stroke-linecap="round"/>':'<circle cx="88" cy="88" r="7" fill="#101a3a"/><circle cx="132" cy="88" r="7" fill="#101a3a"/>'}
<path d="M110 112Q66 108 66 134q0 28 44 28z" fill="#ffb7b0"/><circle cx="82" cy="124" r="4" fill="#b5524a"/><path d="M110 116h14l-14 12z" fill="#ffb7b0"/>
${m=="sad"?'<path d="M84 152q26-18 50-2" stroke="#8f1608" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M80 104q-10 16 0 20 10-4 0-20zM140 104q-10 16 0 20 10-4 0-20z" fill="#5bb8ff"/>':m=="happy"?'<path d="M80 136q30 34 56 0z" fill="#8f1608"/><path d="M96 150q14-8 24 1-12 8-24-1z" fill="#ff7a63"/>':'<ellipse cx="110" cy="143" rx="13" ry="10" fill="#8f1608"/>'}</svg>`;
const banh='<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M3 21Q3 4 30 4t27 17z" fill="#e6a44c"/><path d="M5 21q6-5 12 0t12 0 12 0 14 0v4H5z" fill="#3f9a45"/><path d="M4 24h52q0 8-10 8H14Q4 32 4 24z" fill="#c67f2b"/><path d="M17 9l4 6M29 7l3 6M41 9l2 5" stroke="#fff3df" stroke-width="3" stroke-linecap="round"/></svg>';
// w: số từ; o: các lựa chọn khi nghe; không có o là đội phải tự nói
const R=[
{n:3,w:3,o:[1,3,6],q:"He is hungry! How many bánh mì?"},
{n:5,w:3,o:[2,7,5],q:"More! How many now?"},
{n:7,w:3,q:"Your turn! Say 7."},
{n:10,w:4,x:2,q:"Now say 10. Look! A new box: 8."}];
const bits=(n,w)=>[...n.toString(2).padStart(w,"0")].map(Number);
const chip=(b,c="")=>`<i class="chip ${b?"moo":"baa"} ${c}">${b?"MOO":"BAA"}</i>`;
const N=()=>({st:"play",r:0,s:[0,0],t:0,bad:[],in:[],mood:"hungry",m:["think",R[0].q]});
const BOOK=`<div class="book"><p><b>His secret</b></p>${[[3,3],[5,3],[7,3],[10,4]].map(([n,w])=>`<div><b>${n}</b>${bits(n,w).map(b=>chip(b)).join("")}<span>=</span>${bits(n,w).map(b=>`<i class="chip dig ${b?"moo":"baa"}">${b}</i>`).join("")}</div>`).join("")}</div>`;
const sing=(n,w)=>bits(n,w).forEach((b,i)=>voice(b,.15+i*.62));
const view=g=>{
 if(g.st=="end")return{full:reveal(LESSON,g,[["You use 2 words: Moo and Baa.","A computer uses 1 and 0"],["Moo, Baa, Moo is 5.","Binary 101 is 5"],["You count 1, 2, 3.","1, 2, 3 are integers"]],"Em viết số chỉ bằng <b>hai từ</b> Moo và Baa. Máy tính viết số chỉ bằng <b>1 và 0</b>. Đó là <b>hệ nhị phân</b>. Hôm nay ta học bài này.")};
 const x=R[g.r],won=g.st=="won",code=g.st=="code",say=!x.o&&!won&&!code,V=x.w==4?[8,4,2,1]:[4,2,1];
 return{skip:won||code?"":"Skip",step:code?"The secret":`Game ${g.r+1} of 4${x.x?", double points":""}`,live:!won&&!code,at:won||code?4:say&&!g.in.length?1:2,part:code?4:g.r+won,html:`<div class="shop"><div class="guest">${alien(g.mood)}</div><div class="stk">
 ${code?`<p class="big">Moo is 1. Baa is 0.</p>${ph("Moo is one. Baa is zero.")}${bi("Who uses 1 and 0? A computer!")}${guide("Đổi MOO thành 1, BAA thành 0. Máy tính viết mọi con số như vậy.","Bí mật")}<div class="row"><button class="go xl" data-g="next">What did we do?</button></div>`
 :won?`<div class="row slots">${bits(x.n,x.w).map((b,i)=>`<span class="hw"><small>${V[i]}</small>${chip(b,"lg")}</span>`).join("")}<span class="big">= ${x.n}</span></div><p><b>${V.filter((_,i)=>bits(x.n,x.w)[i]).join(" + ")} = ${x.n}</b></p><div class="tray">${Array(x.n).fill(banh).join("")}</div><div class="row"><button class="go xl" data-g="next">${g.r<3?"Next":"Show the secret"}</button></div>`
 :say?`<div class="row slots">${V.map((v,i)=>`<button class="slot ${g.in[i]==null?"":g.in[i]?"moo":"baa"}" data-g="s${i}"><small>${v}</small><b>${g.in[i]==null?"?":g.in[i]?"MOO":"BAA"}</b></button>`).join("")}<span class="big">= ${x.n}</span></div><p>Tap the boxes. Then press Say it!</p>${ph("Tap the boxes. Then press Say it!")}${guide(`Bấm từng ô để đổi MOO hoặc BAA. Các ô MOO cộng lại phải bằng <b>${x.n}</b>. Ô không dùng thì để BAA.`)}<div class="row"><button class="go xl" data-g="say">Say it!</button></div>`
 :`<div class="row slots">${bits(x.n,x.w).map((b,i)=>`<span class="hw"><small>${V[i]}</small>${chip(b,"lg")}</span>`).join("")}<button data-g="hear">Listen</button></div><div class="row nums3">${x.o.map((n,i)=>g.bad.includes(i)?"":`<button class="pickn" data-g="o${i}">${n}</button>`).join("")}</div>${guide(g.r<1?"Mỗi ô có một số ở trên. Ô nào là <b>MOO</b> thì cộng số đó, ô <b>BAA</b> thì bỏ qua. Ở đây: 2 + 1 = ? Bấm vào kết quả.":"Cộng các số nằm trên ô <b>MOO</b>, bỏ qua ô BAA, rồi bấm vào kết quả.")}`}
 </div></div>${code?BOOK:""}`}};
const ok=g=>{const x=R[g.r];g.s[g.t]+=x.x||1;g.st="won";g.mood="happy";g.m=["happy",`Yes! ${x.n} bánh mì. He is happy!`];g.t^=1;sing(x.n,x.w);return 1};
const act=(a,g)=>{const x=R[g.r];
 if(a=="next"||a=="skip"){
  if(g.st=="code"){g.st="end";return 1}
  if(g.r<3){g.r++;g.st="play";g.bad=[];g.in=[];g.mood="hungry";g.m=["think",R[g.r].q];if(R[g.r].o)sing(R[g.r].n,R[g.r].w);else snd("pop");return 0}
  g.st="code";g.mood="happy";g.m=["shock","Look! This is his secret."];return 1}
 if(g.st!="play")return 0;
 if(a=="hear"){sing(x.n,x.w);return 0}
 if(a[0]=="o"){const i=+a[1];if(x.o[i]==x.n)return ok(g);g.bad.push(i);g.mood="sad";g.t^=1;g.m=["shock",`No, not ${x.o[i]}. Add the Moo numbers. Try again!`];snd("no");return 0}
 if(a!="say"&&a[0]=="s"){const i=+a[1];g.in[i]=g.in[i]?0:1;voice(g.in[i]);return 0}
 if(a=="say"){const w=Array.from({length:x.w},(_,i)=>g.in[i]);if(w.some(b=>b==null)){g.m=["think","Tap every box. Moo or Baa?"];snd("no");return 0}
  const n=w.reduce((s,b)=>s*2+b,0);if(n==x.n)return ok(g);g.t^=1;g.mood="sad";g.m=["shock",`No! This is ${n}, not ${x.n}. Try again!`];snd("no")}
 return 0};
const cov=g=>cover(g,alien("hungry"),["Give him the right number of bánh mì!","Đưa đúng số bánh mì cho vị khách. Chơi xong, em biết hôm nay học bài gì."],["Look at the boxes: Moo or Baa?","Add the Moo numbers.","Answer. How many bánh mì?"],"Mỗi ô có một số: 4, 2, 1. Ô MOO thì cộng số đó, ô BAA thì không cộng. Ví dụ MOO BAA MOO là 4 + 1 = 5 ổ bánh mì. Mỗi lượt đúng được 1 điểm.");
return{el:"#cats",key:"q4",goal:"Give him the right number of bánh mì!",steps:["Look","Add","Answer"],title:"Moo or Baa?",lesson:LESSON,fresh:N,view,act,cover:cov,R};
})();
