// Trò khởi động Bài 16: "Make the robot talk!" Sáu nhiệm vụ, chọn lệnh cho người máy. Người máy chạy đúng lệnh đã chọn bằng PY (py.js), kể cả lệnh sai.
const GAME16=(()=>{
const LESSON="High-level programming languages and Python";
const MONO="ui-monospace,Menlo,Consolas,monospace";
const v=x=>`<svg viewBox="0 0 120 80" aria-hidden="true">${x}</svg>`;
const PIC={
translator:v('<rect x="4" y="4" width="44" height="22" rx="7" fill="#ffd43a"/><rect x="72" y="4" width="44" height="22" rx="7" fill="#7ff0e4"/><text x="26" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#101a3a">print</text><text x="94" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="#101a3a">0101</text><path d="M32 80q2-20 28-20t28 20z" fill="#1746c4"/><circle cx="60" cy="42" r="19" fill="#f2c49b"/><path d="M41 38q2-20 19-20t19 20q-12 0-19-9-7 9-19 9z" fill="#101a3a"/><circle cx="53" cy="43" r="2.6" fill="#101a3a"/><circle cx="67" cy="43" r="2.6" fill="#101a3a"/><path d="M52 51q8 7 16 0" stroke="#8f1608" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="42" r="6" fill="#d92a14"/><circle cx="80" cy="42" r="6" fill="#d92a14"/>'),
mouse:v('<path d="M60 18Q58 4 78 4" stroke="#101a3a" stroke-width="4" fill="none"/><rect x="38" y="16" width="44" height="60" rx="22" fill="#fff" stroke="#101a3a" stroke-width="4"/><path d="M38 42h44M60 18v24" stroke="#101a3a" stroke-width="3"/><rect x="56" y="24" width="8" height="13" rx="4" fill="#d92a14"/>'),
speaker:v('<path d="M22 30h16l26-22v64L38 50H22z" fill="#d92a14" stroke="#101a3a" stroke-width="3" stroke-linejoin="round"/><path d="M76 28q10 12 0 24M88 18q18 22 0 44M100 8q26 32 0 64" stroke="#1746c4" stroke-width="6" fill="none" stroke-linecap="round"/>'),
glasses:v('<circle cx="34" cy="42" r="22" fill="#fff" stroke="#101a3a" stroke-width="6"/><circle cx="86" cy="42" r="22" fill="#fff" stroke="#101a3a" stroke-width="6"/><path d="M56 40q4-6 8 0M12 38L4 26M108 38l8-12" stroke="#101a3a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="38" cy="44" r="8" fill="#101a3a"/><circle cx="82" cy="44" r="8" fill="#101a3a"/>')};
const ROCKET='<g transform="translate(150 196)"><path d="M0-44q24 20 20 58h-40q-4-38 20-58z" fill="#eef2ff"/><path d="M-20 0l-16 24h16zM20 0l16 24H20z" fill="#d92a14"/><circle cy="-10" r="8" fill="#1746c4"/><path d="M-12 16h24L0 44z" fill="#ffd43a"/></g><g fill="#fff"><circle cx="82" cy="170" r="3"/><circle cx="222" cy="184" r="3"/><circle cx="96" cy="226" r="2"/><circle cx="206" cy="228" r="2"/></g>';
// Người máy lớn: m là nét mặt (nap, wait, bad, good), t là các dòng trên màn hình ở bụng
const bot=(m,t,rocket)=>{
 const eye={nap:'<path d="M104 62q12 10 24 0M172 62q12 10 24 0" stroke="#7ff0e4" stroke-width="7" fill="none" stroke-linecap="round"/>',wait:'<circle cx="116" cy="62" r="13" fill="#7ff0e4"/><circle cx="184" cy="62" r="13" fill="#7ff0e4"/><circle cx="119" cy="62" r="6" fill="#0a1433"/><circle cx="187" cy="62" r="6" fill="#0a1433"/>',bad:'<path d="M104 52l22 20M126 52l-22 20M174 52l22 20M196 52l-22 20" stroke="#ff9c8a" stroke-width="7" stroke-linecap="round"/>',good:'<path d="M102 68q14-20 28 0M170 68q14-20 28 0" stroke="#7ff0e4" stroke-width="8" fill="none" stroke-linecap="round"/>'}[m];
 const mouth={nap:'<ellipse cx="150" cy="90" rx="6" ry="5" fill="#7ff0e4"/>',wait:'<path d="M136 90h28" stroke="#7ff0e4" stroke-width="6" stroke-linecap="round"/>',bad:'<path d="M130 95q10-12 20 0t20 0" stroke="#ff9c8a" stroke-width="6" fill="none" stroke-linecap="round"/>',good:'<path d="M126 82q24 28 48 0z" fill="#7ff0e4"/>'}[m];
 const long=Math.max(1,...t.map(x=>[...x].length)),s=Math.min(46,Math.floor(250/long),t.length>1?Math.floor(76/t.length):46),lh=s*1.15,y=200-(t.length-1)*lh/2+s*.34;
 const arm=m=="good"?'<path d="M52 176Q12 160 22 118M248 176q40-16 30-58" stroke="#8c9bd0" stroke-width="16" fill="none" stroke-linecap="round"/>':'<path d="M52 170Q20 190 30 232M248 170q32 20 22 62" stroke="#8c9bd0" stroke-width="16" fill="none" stroke-linecap="round"/>';
 return`<svg viewBox="0 0 300 266" role="img" aria-label="Màn hình người máy: ${at(t.join(", "))}"><path d="M150 24V10" stroke="#c3cdef" stroke-width="6"/><circle cx="150" cy="9" r="8" fill="${m=="good"?"#ffd43a":"#d92a14"}"/>${arm}<rect x="70" y="22" width="160" height="100" rx="26" fill="#eef2ff"/><rect x="84" y="34" width="132" height="76" rx="18" fill="#0a1433"/>${eye}${mouth}${m=="nap"?`<text x="236" y="40" font-size="30" font-family="Paytone One,Lexend,sans-serif" fill="#fff">Zz</text>`:""}<rect x="50" y="130" width="200" height="130" rx="24" fill="#eef2ff"/><rect x="62" y="142" width="176" height="106" rx="12" fill="#0a1433"/>${rocket?ROCKET:t.map((x,i)=>`<text x="150" y="${y+i*lh}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="${MONO}" fill="${m=="bad"&&/Error/.test(x)?"#ff9c8a":"#ffd43a"}">${esc(x)}</text>`).join("")}</svg>`};
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const run=c=>{const r=PY.file(c);return r.err?[r.err.split(":")[0]]:r.out};
// q: lời mèo, a: câu hỏi, vi: lời nhắc, s: màn hình lúc đầu, k: đáp án, o: [mã, chữ trên thẻ, lời mèo khi chọn sai, màn hình (bỏ trống thì chạy lệnh thật)]
const JOBS=[
{q:"The robot is sleeping. We need to wake it up. Here are four notes.",a:"Which note can you read?",vi:"Người máy đang ngủ. Chọn tờ giấy mà <b>em đọc và hiểu được ngay</b>.",s:["Zzz"],nap:1,k:"d",
 o:[["a","01010111\n01100001","It is only 0 and 1. Can you read it? I cannot!",["???"]],["b","MOV AX, 7\nINT 21","Hmm. What is MOV? It is hard!",["???"]],["c","kkkk;;;;\njjjjjhhh","Sorry! I walked on the keyboard.",["Meow?"]],["d",'print("Wake up!")']],ok:"It is awake! You can read Python!",say:"Python is close to human language."},
{q:"You write Python. But the robot knows only 0 and 1!",a:"What can help the robot?",vi:"Em viết bằng Python, người máy <b>chỉ hiểu 0 và 1</b>. Ở giữa cần có gì?",s:["Python","?","0101"],k:"a",pic:1,
 o:[["b","A mouse","A mouse can click. It cannot help here.",["Click!"]],["a","A translator","",["0101","OK!"]],["c","A loudspeaker","Too loud! It still does not understand.",["LOUD!","???"]],["d","New glasses","Very cool! But it still does not understand.",["Cool!","???"]]],ok:"Beep! Now the robot understands you!",say:"The translator changes Python into 0 and 1."},
{q:"Make the robot say: Hello!",a:"Which command is right?",vi:"Chọn lệnh để màn hình người máy hiện chữ <b>Hello!</b> Người máy chạy đúng lệnh em chọn.",s:[">>> ?"],k:"c",
 o:[["a","print(Hello)","No quotes! The robot does not know this word."],["b","Please say Hello!","You are very kind! But it is not Python."],["c",'print("Hello!")'],["d","hello()","The robot looks for hello. It finds nothing."]],ok:"The robot can talk!",say:"The print command shows text on the screen."},
{q:"I have 3 fish and 4 fish. Make the robot say 7!",a:"Which command does the math?",vi:"Chọn lệnh để người máy <b>tính</b> và hiện số 7. Nhìn kĩ dấu nháy!",s:["3 + 4 = ?"],k:"b",
 o:[["a",'print("3 + 4")',"Look at the quotes! The robot only reads the text."],["b","print(3 + 4)"],["c","print(34)","34 fish? I am a happy cat! But no."],["d","print(3 plus 4)","Python knows the sign. It does not know this word."]],ok:"Seven fish! Yummy!",say:"No quotes: the robot does the math."},
{q:"The robot has numbers. Now it needs text, not a number!",a:"Which one is text?",vi:"Ba thẻ là <b>số</b>, một thẻ là <b>chữ</b>. Tìm thẻ là chữ.",s:["text = ?"],k:"d",
 o:[["a","16","No. 16 is a whole number, an integer.",["integer"]],["b","2.5","No. It has a point. It is a float.",["float"]],["c","2026","No. It is a big number, an integer.",["integer"]],["d",'"16"',"",["string"]]],ok:"Yes! It has quotes. It is a string.",say:"Python knows numbers and text."},
{q:"Rocket time! The robot counts: 3, 2, 1, Go!",a:"Which line is next?",vi:"Bấm bốn dòng lệnh <b>theo đúng thứ tự</b> để phóng tên lửa. Hai đội thay nhau, mỗi dòng đúng được 1 điểm.",s:["3 2 1 Go!"],seq:["c","b","d","a"],
 o:[["a",'print("Go!")'],["b","print(2)"],["c","print(3)"],["d","print(1)"]],ok:"The rocket flies! Great work!",say:"Four commands in one file. It is a program!"}];
const LAST=JOBS.length-1;
const N=()=>({st:"play",c:0,s:[0,0],t:0,out:[],done:[],scr:null,m:["cat",JOBS[0].q],tm:[["Team Red","#d92a14","#fff"],["Team Yellow","#ffd43a","#101a3a"]]});
const code=(J,k)=>J.o.find(x=>x[0]==k)[1];
const view=g=>{const J=JOBS[g.c];
 if(g.st=="end")return{full:reveal(LESSON,g,[["We can read Python.","High-level language"],["It changes Python into 0 and 1.","Translator"],["The robot says hello.","The print command"],["We use numbers and text.","Data types"],["We run four lines.","Program"]],"Em vừa <b>điều khiển máy bằng lệnh Python thật</b>. Hôm nay ta học cách viết và chạy những lệnh đó.").replace('class="cols"','class="cols c5"')};
 const won=g.st=="won",bad=g.scr&&!won&&!J.seq||g.oops;
 const panel=won?`<div class="now1"><div><p class="big">${J.say}</p>${ph(J.say)}</div><button class="go xl" data-g="next">${g.c<LAST?"Next":"What did we do?"}</button></div>`
 :`<div class="now1 lit"><div><p class="big">${J.a} Tap!</p>${ph(J.a+" Tap!")}</div>${guide(J.vi)}</div>`;
 const cards=J.o.map(([k,t])=>{const o=g.out.includes(k),y=won&&!J.seq&&k==J.k,n=g.done.indexOf(k)+1;
  return`<button class="cmd${o||won&&!y&&!J.seq?" free":""}${y||n?" yes":""}" data-g="w-${k}">${J.pic?PIC[{a:"translator",b:"mouse",c:"speaker",d:"glasses"}[k]]+`<b>${t}</b>`:`<code>${esc(t)}</code>`}${g.c==0&&k!="d"?"":ph(t)}${o?"<em>NO</em>":y?"<em>YES!</em>":n?`<em>${n}</em>`:""}</button>`}).join("");
 return{skip:won?"":"Skip",at:won?4:g.out.length||g.done.length?3:2,step:`Mission ${g.c+1} of ${LAST+1}`,live:!won,part:Math.floor((g.c+won)*5/(LAST+1)),
  html:`<div class="lab"><div class="rob">${bot(won?"good":bad?"bad":J.nap&&!g.scr?"nap":"wait",g.scr||J.s,won&&J.seq)}</div><div class="stk">${panel}<div class="cmds">${cards}</div></div></div>`}};
// Trên điện thoại: kéo màn hình về chỗ mèo và người máy để thấy lệnh vừa chạy ra sao
const show=()=>matchMedia("(max-width:900px)").matches&&setTimeout(()=>$(".gm .host")?.scrollIntoView({block:"start"}));
const act=(a,g)=>{const J=JOBS[g.c];show();
 if(a=="next"||a=="skip"){if(g.c<LAST){g.c++;Object.assign(g,{st:"play",out:[],done:[],scr:null,oops:0,m:["cat",JOBS[g.c].q]});snd("pop");return 0}g.st="end";return 1}
 if(g.st=="won")return 0;
 const k=a.slice(2);g.oops=0;
 if(J.seq){
  if(g.done.includes(k))return 0;
  if(k!=J.seq[g.done.length]){g.oops=1;g.t^=1;snd("no");g.m=["cat",(k=="a"?"Too early!":"Not yet!")+" Count with me: 3, 2, 1, Go!"];return 0}
  g.done.push(k);g.s[g.t]++;g.t^=1;g.scr=run(g.done.map(x=>code(J,x)).join("\n"));
  if(g.done.length<J.seq.length){g.m=["cat","Yes! What is next?"];snd("pop");return 0}
  g.st="won";g.m=["cat",J.ok];return 1}
 const o=J.o.find(x=>x[0]==k);g.scr=o[3]||run(o[1]);
 if(k==J.k){g.s[g.t]++;g.t^=1;g.st="won";g.m=["cat",J.ok];return 1}
 if(!g.out.includes(k))g.out.push(k);
 g.t^=1;snd("no");g.m=["cat",o[2]+" Try again!"];return 0};
const cov=g=>cover(g,FACES.cat+bot("good",["Hello!"]),["Make the robot talk!","Chọn đúng lệnh để người máy nói, tính và phóng tên lửa. Chơi xong, em biết hôm nay học bài gì."],["Listen to the cat.","Think. Read the four cards.","Tap the right card."],"Mèo giao việc, em bấm vào một trong bốn thẻ. Người máy làm đúng y như thẻ đó, chọn sai cũng làm theo! Có 6 nhiệm vụ. Đúng được 1 điểm, sai thì đến lượt đội kia.");
return{el:"#net16",key:"t16",goal:"Make the robot talk!",steps:["Listen","Think","Tap"],title:"Robot school",lesson:LESSON,fresh:N,view,act,cover:cov};
})();
