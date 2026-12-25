// Khung trò chọn lệnh (Bài 16, Bài 17): mèo giao việc, hai đội bấm một trong bốn thẻ, lệnh trên thẻ được chạy thật.
// o: {el, key, goal, title, lesson, jobs, exec(lệnh, J) trả về màn hình mới, art(nét mặt, màn hình, J, đã xong), pic(J, mã thẻ), end:[[việc, tên gọi]…], endVi, cover(g)}
// J: q lời mèo, a câu hỏi, vi lời nhắc, s màn hình lúc đầu, k đáp án, o các thẻ [mã, chữ trên thẻ, lời mèo khi chọn sai, màn hình đặt sẵn],
//    ok lời mèo khi đúng, say câu kết, seq thứ tự đúng nếu phải bấm lần lượt, no lời nhắc khi sai thứ tự, mute các thẻ không có phiên âm
// Người máy với bảng nói bên phải, khung hình rộng 300, cao tới 156. m: good, bad, wait
const robotArt=(m,says,err)=>{
 const eye={wait:'<circle cx="62" cy="58" r="9" fill="#7ff0e4"/><circle cx="102" cy="58" r="9" fill="#7ff0e4"/>',bad:'<path d="M54 50l16 16M70 50L54 66M94 50l16 16M110 50L94 66" stroke="#ff9c8a" stroke-width="6" stroke-linecap="round"/>',good:'<path d="M52 63q10-15 20 0M92 63q10-15 20 0" stroke="#7ff0e4" stroke-width="7" fill="none" stroke-linecap="round"/>'}[m];
 const mouth={wait:'<path d="M72 80h20" stroke="#7ff0e4" stroke-width="5" stroke-linecap="round"/>',bad:'<path d="M66 84q8-10 16 0t16 0" stroke="#ff9c8a" stroke-width="5" fill="none" stroke-linecap="round"/>',good:'<path d="M66 74q16 20 32 0z" fill="#7ff0e4"/>'}[m];
 const t=[].concat(says||(m=="good"?"OK!":">>>")).slice(-3),s=Math.min(26,(t.length>1?56:68)/t.length,Math.floor(225/Math.max(1,...t.map(x=>[...x].length)))),y=71-(t.length-1)*s*.6;
 return`<path d="M82 20V8" stroke="#c3cdef" stroke-width="5"/><circle cx="82" cy="8" r="7" fill="${m=="good"?"#ffd43a":"#d92a14"}"/><rect x="24" y="20" width="116" height="90" rx="22" fill="#eef2ff"/><rect x="34" y="30" width="96" height="70" rx="14" fill="#0a1433"/>${eye}${mouth}<rect x="58" y="110" width="48" height="46" fill="#b4c0ea"/><path d="M152 72l-14 8 14 8z" fill="#0a1433"/><rect x="150" y="36" width="144" height="70" rx="12" fill="#0a1433"/>${t.map((x,i)=>`<text x="222" y="${y+i*s*1.2+s*.35}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${err?"#ff9c8a":"#ffd43a"}">${esc(x)}</text>`).join("")}`};
const cmdGame=o=>{
const JOBS=o.jobs,LAST=JOBS.length-1;
const N=()=>({st:"play",c:0,s:[0,0],t:0,out:[],done:[],scr:null,m:["cat",JOBS[0].q],tm:[["Team Red","#d92a14","#fff"],["Team Yellow","#ffd43a","#101a3a"]]});
const code=(J,k)=>J.o.find(x=>x[0]==k)[1];
const view=g=>{const J=JOBS[g.c];
 if(g.st=="end")return{full:reveal(o.lesson,g,o.end,o.endVi).replace('class="cols"','class="cols c5"')};
 const won=g.st=="won",bad=g.scr&&!won&&!J.seq||g.oops;
 const panel=won?`<div class="now1"><div><p class="big">${J.say}</p>${ph(J.say)}</div><button class="go xl" data-g="next">${g.c<LAST?"Next":"What did we do?"}</button></div>`
 :`<div class="now1 lit"><div><p class="big">${J.a} Tap!</p>${ph(J.a+" Tap!")}</div>${guide(J.vi)}</div>`;
 const cards=J.o.map(([k,t],i)=>{const x=g.out.includes(k),y=won&&!J.seq&&k==J.k,n=g.done.indexOf(k)+1,p=o.pic?.(J,k);
  return`<button class="cmd${x||won&&!y&&!J.seq?" free":""}${y||n?" yes":""}" data-g="w-${k}"><i class="abc">${"ABCD"[i]}</i>${p?`${p}<b>${t}</b>`:`<code${t.includes("\n")?' class="ml"':""}>${esc(t)}</code>`}${J.mute==1||J.mute?.includes?.(k)?"":ph(t)}${x?"<em>NO</em>":y?"<em>YES!</em>":n?`<em>${n}</em>`:""}</button>`}).join("");
 return{skip:won?"":"Skip",at:won?4:g.out.length||g.done.length?3:2,step:`Mission ${g.c+1} of ${LAST+1}`,live:!won,part:Math.floor((g.c+won)*5/(LAST+1)),
  html:`<div class="lab"><div class="rob">${J.prog?`<pre class="code">${esc(J.prog).replace("____",won?`<b>${esc(code(J,J.k))}</b>`:"<b>____</b>")}</pre>`:""}${o.art(won?"good":bad?"bad":J.nap&&!g.scr?"nap":"wait",g.scr||J.s,J,won)}</div><div class="stk">${panel}<div class="cmds">${cards}</div></div></div>`}};
// Trên điện thoại: kéo màn hình về chỗ mèo và người máy để thấy lệnh vừa chạy ra sao
const show=()=>matchMedia("(max-width:900px)").matches&&setTimeout(()=>$(".gm .host")?.scrollIntoView({block:"start"}));
const act=(a,g)=>{const J=JOBS[g.c];show();
 if(a=="next"||a=="skip"){if(g.c<LAST){g.c++;Object.assign(g,{st:"play",out:[],done:[],scr:null,oops:0,m:["cat",JOBS[g.c].q]});snd("pop");return 0}g.st="end";return 1}
 if(g.st=="won")return 0;
 const k=a.slice(2);g.oops=0;
 if(J.seq){
  if(g.done.includes(k))return 0;
  if(k!=J.seq[g.done.length]){g.oops=1;g.t^=1;snd("no");g.m=["cat",(k==J.seq.at(-1)?"Too early!":"Not yet!")+" "+J.no];return 0}
  g.done.push(k);g.s[g.t]++;g.t^=1;g.scr=o.exec(g.done.map(x=>code(J,x)).join("\n"),J);
  if(g.done.length<J.seq.length){g.m=["cat","Yes! What is next?"];snd("pop");return 0}
  g.st="won";g.m=["cat",J.ok];return 1}
 const x=J.o.find(x=>x[0]==k);g.scr=x[3]||o.exec(x[1],J);
 if(k==J.k){g.s[g.t]++;g.t^=1;g.st="won";g.m=["cat",J.ok];return 1}
 if(!g.out.includes(k))g.out.push(k);
 g.t^=1;snd("no");g.m=["cat",x[2]+" Try again!"];return 0};
return{jobs:JOBS,el:o.el,key:o.key,goal:o.goal,steps:["Listen","Think","Tap"],title:o.title,lesson:o.lesson,fresh:N,view,act,cover:o.cover}};
