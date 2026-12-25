// Trò khởi động Bài 1: "Who did it?" Hai đội tìm thủ phạm bằng dữ liệu, cuối trò lộ tên bài học.
const GAME1=(()=>{
const LESSON="Information and information processing";
const face=(x1,x2,y,r=6)=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x1+1}" cy="${y}" r="${r*.55}" fill="#101a3a"/><circle cx="${x2+1}" cy="${y}" r="${r*.55}" fill="#101a3a"/>`;
const v=x=>`<svg viewBox="0 0 120 130" aria-hidden="true">${x}</svg>`;
// Nghi phạm: [tên, chân, cân nặng, hình]
const CAST={
cat:["Cat","4 legs","4 kg",v(`<g transform="translate(12 38)">${cat(1).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`)],
gran:["Grandma","2 legs","48 kg",v('<path d="M44 118v10h-10M76 118v10h10" stroke="#101a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M34 122q-4-52 26-52t26 52z" fill="#8a3fa0"/><path d="M62 70q26 4 24 52H70q8-30-8-52z" fill="#642b78"/><path d="M36 84q-22 6-14 24M84 84q20 4 16 22" stroke="#8a3fa0" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="60" cy="14" r="13" fill="#dfe4f2"/><circle cx="60" cy="42" r="28" fill="#dfe4f2"/><path d="M38 44q0-18 22-18t22 18v6q0 22-22 22T38 50z" fill="#f2c49b"/><circle cx="50" cy="48" r="9" fill="#fff" stroke="#101a3a" stroke-width="3"/><circle cx="71" cy="48" r="9" fill="#fff" stroke="#101a3a" stroke-width="3"/><circle cx="51" cy="49" r="3.5" fill="#101a3a"/><circle cx="72" cy="49" r="3.5" fill="#101a3a"/><path d="M52 63q8 6 16 0" stroke="#8f1608" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="60" cy="86" r="3" fill="#ffd43a"/><circle cx="60" cy="98" r="3" fill="#ffd43a"/>')],
tom:["Boy","2 legs","25 kg",v('<path d="M50 104v22h-9M70 104v22h9" stroke="#101a3a" stroke-width="9" fill="none"/><path d="M42 82h36l4 28H38z" fill="#fff"/><path d="M66 82h12l4 28H70z" fill="#c3cdef"/><path d="M43 87L24 70M77 87l19-17" stroke="#f2c49b" stroke-width="9" stroke-linecap="round"/><path d="M48 82l12 12 12-12z" fill="#d92a14"/><path d="M58 90l-7 16 9-5 7 6-4-17z" fill="#d92a14"/><path d="M34 34l4-20 10 9 8-14 9 13 12-10 3 13 9 3-3 12z" fill="#101a3a"/><path d="M36 40q0-14 24-14t26 14v14q0 26-26 26T36 54z" fill="#f2c49b"/>'+face(49,72,48,7)+'<path d="M46 62q14 16 30 0z" fill="#8f1608"/><rect x="55" y="62" width="7" height="6" fill="#fff"/><rect x="66" y="62" width="6" height="5" fill="#fff"/>')],
gus:["Goose","2 legs","5 kg",v('<path d="M54 106v20h-11M74 106v20h12" stroke="#f08a1d" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M26 86q2 26 40 24 34-2 36-34-14 6-24-4-8-10-24-8z" fill="#fff"/><path d="M56 90q20 4 40-8-8 22-34 24-26 2-34-10 14 2 28-6z" fill="#c3cdef"/><path d="M32 92Q46 62 38 34h24Q68 62 62 84z" fill="#fff"/><circle cx="48" cy="26" r="19" fill="#fff"/><path d="M34 24L4 32l30 8z" fill="#f08a1d"/><path d="M34 33L10 33l24 7z" fill="#b8600a"/><circle cx="44" cy="24" r="5" fill="#101a3a"/><path d="M35 14l14 6" stroke="#101a3a" stroke-width="5" stroke-linecap="round"/>')],
vac:["Vacuum","0 legs","3 kg",v('<ellipse cx="60" cy="122" rx="50" ry="5" fill="#101a3a" opacity=".25"/><circle cx="34" cy="116" r="9" fill="#101a3a"/><circle cx="86" cy="116" r="9" fill="#101a3a"/><path d="M10 108Q10 74 60 74t50 34q0 8-10 8H20q-10 0-10-8z" fill="#0e8a83"/><path d="M60 74q50 0 50 34 0 8-10 8H74q22-20-14-42z" fill="#08605b"/><rect x="46" y="64" width="28" height="12" rx="5" fill="#101a3a"/>'+face(44,74,94,10)+'<path d="M50 109h18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M10 114l-6 10M18 118l-6 9M110 114l6 10M102 118l6 9" stroke="#101a3a" stroke-width="3"/>')],
bit:["Robot","0 legs","20 kg",v('<circle cx="44" cy="120" r="9" fill="#101a3a"/><circle cx="76" cy="120" r="9" fill="#101a3a"/><path d="M38 78h44l7 38H31z" fill="#8c9bd0"/><path d="M70 78h12l7 38H74z" fill="#5f70ad"/><path d="M36 88L16 100M84 88l20 12" stroke="#8c9bd0" stroke-width="8" stroke-linecap="round"/><path d="M16 100l-8-3M16 100l-7 6M104 100l8-3M104 100l7 6" stroke="#5f70ad" stroke-width="5" stroke-linecap="round"/><path d="M60 14V4" stroke="#5f70ad" stroke-width="4"/><circle cx="60" cy="5" r="5" fill="#d92a14"/><rect x="22" y="13" width="76" height="62" rx="18" fill="#c3cdef"/><rect x="30" y="22" width="60" height="44" rx="11" fill="#0a1433"/><circle cx="47" cy="42" r="8" fill="#7ff0e4"/><circle cx="73" cy="42" r="8" fill="#7ff0e4"/><circle cx="50" cy="42" r="3.5" fill="#0a1433"/><circle cx="76" cy="42" r="3.5" fill="#0a1433"/><path d="M52 57h16" stroke="#7ff0e4" stroke-width="4" stroke-linecap="round"/>')]};
const WHO=Object.keys(CAST);WHO.forEach(k=>FACES[k]=CAST[k][3]);
const ic=x=>`<svg viewBox="0 0 90 80" aria-hidden="true">${x}</svg>`;
const ART={
table:ic('<path d="M6 30h78v9H6z" fill="#a8622a"/><path d="M14 39l-5 36M76 39l5 36" stroke="#7d4417" stroke-width="7"/><path d="M40 30l5 9-5 0" fill="#7d4417"/><path d="M22 28q0-14 24-14t24 14z" fill="#e6a44c"/><path d="M30 20l4 5M44 17l3 6M57 19l2 5" stroke="#fff" stroke-width="3"/>'),
feet:ic('<path d="M8 66q34 12 74-2-4-38-40-34T8 66z" fill="#d92a14"/><g fill="#fff"><path d="M26 62l-4-20 6 10 2-14 4 13 7-9-5 20zM54 58l-4-20 6 10 2-14 4 13 7-9-5 20z"/></g>'),
wheel:ic('<path d="M4 62Q30 26 86 18M12 76Q38 42 88 34" stroke="#101a3a" stroke-width="7" stroke-dasharray="7 5" fill="none"/>')};
// Mỗi vụ: q câu chuyện, k thủ phạm, x hệ số điểm, d các manh mối mở lần lượt.
// Manh mối: [hình, câu manh mối, câu hỏi, lời nhắc tiếng Việt, cột dữ liệu trên thẻ (1 chân, 2 cân nặng), những ai bị loại]
const CASES=[
{q:"Oh no! Who ate my bánh mì?",k:"gus",d:[
 ["feet","The thief has 2 legs.","Who does not have 2 legs?","Bấm vào những ai <b>không có 2 chân</b> để loại họ ra.",1,["cat","vac","bit"]],
 ["table","The thief is under 10 kg.","Who is over 10 kg?","Bấm vào những ai <b>nặng hơn 10 kg</b> để loại họ ra.",2,["gran","tom"]]],
 end:"Honk! Yes, it was me. Yummy!",say:"The goose is the thief!"},
{q:"Oh no! Who used all the Wi-Fi?",k:"bit",x:2,d:[
 ["wheel","The thief has 0 legs.","Who has legs?","Bấm vào những ai <b>có chân</b> để loại họ ra.",1,["cat","gran","tom","gus"]],
 ["table","The thief is over 10 kg.","Who is under 10 kg?","Bấm vào người <b>nhẹ hơn 10 kg</b> để loại ra.",2,["vac"]]],
 end:"Beep! It was me. Sorry! I like cat videos.",say:"The robot is the thief!"}];
const HEY={cat:"Meow!",gran:"Oh, dear!",tom:"Hey!",gus:"Honk!",vac:"Vroom!",bit:"Beep!"};
const N=()=>({st:"play",c:0,n:0,s:[0,0],t:0,out:[],m:["shock",CASES[0].q]});
// g.n: số manh mối đã mở; left: những người còn phải loại theo manh mối đang mở
const left=g=>g.n?CASES[g.c].d[g.n-1][5].filter(k=>!g.out.includes(k)):[];
const view=g=>{const C=CASES[g.c];
 if(g.st=="end")return{full:reveal(LESSON,g,[["You look at the clues.","Input data"],["You think.","Process data"],["You say the answer.","Output results"]],"Em <b>nhìn</b> manh mối, <b>nghĩ</b>, rồi <b>trả lời</b>. Máy tính cũng làm ba việc đó: <b>nhận dữ liệu, xử lí dữ liệu, đưa ra kết quả</b>. Hôm nay ta học bài này.")};
 const won=g.st=="won",x=C.d[g.n-1],todo=left(g),last=!won&&!todo.length&&g.n==C.d.length,more=!won&&!last&&!todo.length;
 const panel=won?`<div class="now1"><div><p class="big">${C.say}</p>${ph(C.say)}</div><button class="go xl" data-g="next">${g.c<1?"Next":"What did we do?"}</button></div>`
 :last?`<div class="now1 lit"><div><p class="big">Who is the thief?</p>${ph("Who is the thief?")}</div>${guide("Chỉ còn một người. Cả đội nói to tên, rồi bấm vào thủ phạm.")}</div>`
 :more?`<div class="now1"><button class="go xl" data-g="open">Open clue ${g.n+1}</button>${guide(g.n?"Vẫn còn nhiều người. Bấm nút vàng để xem manh mối thứ hai.":"Bấm nút vàng để xem manh mối đầu tiên.")}</div>`
 :`<div class="now1 lit">${ART[x[0]]}<div><p class="big">${x[1]}</p>${ph(x[1])}</div><div><h3>${x[2]} Tap!</h3>${ph(x[2]+" Tap!")}</div><div class="todo"><b>${todo.length}</b><span>more</span></div>${guide(x[3])}</div>`;
 return{skip:won?"":"Skip",at:won?4:last?3:todo.length?2:1,step:`Game ${g.c+1} of 2${C.x?", double points":""}`,live:!won,part:(g.c+won)*2,html:`${panel}<div class="wall">${WHO.map(k=>{const p=CAST[k],o=g.out.includes(k),th=won&&k==C.k;return`<button class="sus${o?" free":""}${th?" thief":""}${last&&k==C.k?" here":""}" data-g="w-${k}"><span class="pic">${p[3]}${o?'<em>NO</em>':th?'<em>THIEF!</em>':""}</span><b>${p[0]}</b>${[1,2].map(f=>`<small class="${todo.length&&!won&&x[4]==f?"see":""}">${p[f]}</small>`).join("")}${ph(p[0]+", "+p[1]+", "+p[2])}</button>`}).join("")}</div>`}};
const act=(a,g)=>{const C=CASES[g.c];
 if(a=="next"||a=="skip"){if(g.c<1){g.c++;g.st="play";g.n=0;g.out=[];g.m=["shock",CASES[g.c].q];snd("pop");return 0}g.st="end";return 1}
 if(g.st=="won")return 0;
 const todo=left(g);
 if(a=="open"){if(!todo.length&&g.n<C.d.length){g.n++;g.m=["think","Look at the yellow words."];snd("pop")}return 0}
 const k=a.slice(2),n=k=="gran"?"Grandma":"The "+CAST[k][0].toLowerCase();
 if(g.out.includes(k)){g.m=["happy",`${n} is not the thief.`];return 0}
 if(!todo.length&&g.n==C.d.length){g.s[g.t]+=C.x||1;g.t^=1;g.st="won";g.m=[C.k,C.end];return 1} // chỉ còn thủ phạm
 if(!todo.length){g.m=["shock","Open the clue first!"];snd("no");return 0}
 const f=C.d[g.n-1][4];
 if(!todo.includes(k)){g.t^=1;snd("no");g.m=["shock",`No! ${n} ${f==1?"has":"is"} ${CAST[k][f]}. Try again!`];return 0}
 g.out.push(k);snd("yes");g.s[g.t]+=C.x||1;g.t^=1;g.m=[k,`${HEY[k]} ${f==1?"I have":"I am"} ${CAST[k][f]}. Not me!`];return 0};
const cov=g=>cover(g,["gus","cat","bit"].map(k=>CAST[k][3]).join(""),["Find the thief!","Tìm ra thủ phạm. Chơi xong, em biết hôm nay học bài gì."],["Look at the clue.","Think. Who is not the thief? Tap!","Answer. Who is the thief?"],"Mở manh mối, ví dụ “thủ phạm có 2 chân”. Bấm vào những ai không có 2 chân để loại họ ra. Người cuối cùng còn lại là thủ phạm. Mỗi lần đúng được 1 điểm.");
return{el:"#game",key:"q1",goal:"Find the thief!",steps:["Look","Think","Answer"],title:"Who did it?",lesson:LESSON,fresh:N,view,act,cover:cov};
})();
