// Trò khởi động Bài 17: "Help the cat with the boxes!" Mỗi chiếc hộp là một biến. Lệnh trên thẻ được chạy thật, hộp đổi đúng theo kết quả.
const GAME17=(()=>{
const LESSON="Variables and assignment statements";
const MONO="ui-monospace,Menlo,Consolas,monospace";
const FISH=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-22q13 12 0 34-13-22 0-34z" fill="#7ff0e4" stroke="#101a3a" stroke-width="2.5"/><path d="M0-20l-10-12h20z" fill="#7ff0e4" stroke="#101a3a" stroke-width="2.5" stroke-linejoin="round"/></g>`;
const short=t=>/^-?\d+\.\d{3,}$/.test(t)?t.slice(0,4)+"…":t;
// Một chiếc hộp: n là tên biến, v là chữ hiện trên hộp, fish là số cá thò ra
const box=(x,w,n,v,fish)=>{const c=x+w/2,s=Math.min(34,Math.floor((w-14)*1.6/Math.max(1,[...v].length)));
 return`${Array.from({length:fish},(_,i)=>FISH(c+(i-(fish-1)/2)*24,150,(i-(fish-1)/2)*9)).join("")}<path d="M${x} 150l-14 18M${x+w} 150l14 18" stroke="#8a5a2c" stroke-width="9" stroke-linecap="round"/><rect x="${x}" y="150" width="${w}" height="108" rx="8" fill="#e0a45c" stroke="#8a5a2c" stroke-width="4"/><rect x="${x+10}" y="160" width="${w-20}" height="32" rx="6" fill="#fff"/><text x="${c}" y="183" font-size="20" font-weight="700" text-anchor="middle" font-family="${MONO}" fill="#1746c4">${esc(n)}</text><text x="${c}" y="${228+s*.2}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="${MONO}" fill="#101a3a">${esc(v)}</text>`};
// Người máy đứng sau hai chiếc hộp, bảng bên phải hiện điều Python trả lời
const art=(m,t,J)=>{
 const eye={wait:'<circle cx="62" cy="58" r="9" fill="#7ff0e4"/><circle cx="102" cy="58" r="9" fill="#7ff0e4"/>',bad:'<path d="M54 50l16 16M70 50L54 66M94 50l16 16M110 50L94 66" stroke="#ff9c8a" stroke-width="6" stroke-linecap="round"/>',good:'<path d="M52 63q10-15 20 0M92 63q10-15 20 0" stroke="#7ff0e4" stroke-width="7" fill="none" stroke-linecap="round"/>'}[m];
 const mouth={wait:'<path d="M72 80h20" stroke="#7ff0e4" stroke-width="5" stroke-linecap="round"/>',bad:'<path d="M66 84q8-10 16 0t16 0" stroke="#ff9c8a" stroke-width="5" fill="none" stroke-linecap="round"/>',good:'<path d="M66 74q16 20 32 0z" fill="#7ff0e4"/>'}[m];
 const names=t.box.length?t.box:J.names.map(n=>[n,""]),two=names.length>1,w=two?124:160;
 const says=t.err||t.out||(m=="good"?"OK!":""),s=Math.min(26,Math.floor(190/Math.max(1,says.length)));
 return`<svg viewBox="0 0 300 266" role="img" aria-label="${at(names.map(([n,v])=>`Hộp ${n}: ${v||"trống"}`).join(", ")+(says?`. Python: ${says}`:""))}"><path d="M82 20V8" stroke="#c3cdef" stroke-width="5"/><circle cx="82" cy="8" r="7" fill="${m=="good"?"#ffd43a":"#d92a14"}"/><rect x="24" y="20" width="116" height="90" rx="22" fill="#eef2ff"/><rect x="34" y="30" width="96" height="70" rx="14" fill="#0a1433"/>${eye}${mouth}<rect x="58" y="110" width="48" height="46" fill="#b4c0ea"/>
<path d="M152 72l-14 8 14 8z" fill="#0a1433"/><rect x="150" y="40" width="144" height="62" rx="12" fill="#0a1433"/><text x="222" y="${71+s*.35}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="${MONO}" fill="${t.err?"#ff9c8a":"#ffd43a"}">${esc(says||">>>")}</text>
${names.map(([n,v],i)=>box(two?18+i*140:70,w,n,short(v),J.fish&&/^[1-5]$/.test(v)?+v:0)).join("")}</svg>`};
// pre: lệnh đã chạy sẵn trước nhiệm vụ. names: tên các hộp cần vẽ
const see=(J,r,env)=>({out:r.out.at(-1)||"",err:r.err?r.err.split(":")[0]:"",box:J.names.map(n=>n=="?"?[...env].map(([k,v])=>[k,PY.show(v)])[0]||["?",""]:[n,env.has(n)?PY.show(env.get(n)):""])});
const exec=(c,J)=>{const env=new Map();PY.file(J.pre||"",env);return see(J,PY.shell(c,env),env)};
const JOBS=[
{q:"I have 5 fish. The box has a name: fish. Put 5 in it!",a:"Which command is right?",vi:"Chiếc hộp tên là <b>fish</b>. Chọn lệnh để <b>cất số 5 vào hộp</b>. Người máy làm đúng y như lệnh.",names:["fish"],fish:1,k:"b",
 o:[["a","5 = fish","Oh no! The name is on the left, please."],["b","fish = 5"],["c","fish + 5","The box is empty. The robot finds nothing."],["d","Put 5 in fish","Very clear! But it is not Python."]],ok:"Five fish in the box! Yummy!",say:"The name is on the left. The value is on the right."},
{q:"Here is a new box. It needs a good name.",a:"Which name is OK in Python?",vi:"Đặt tên cho hộp mới. Chỉ có <b>một cái tên</b> được Python chấp nhận.",names:["?"],fish:1,k:"c",
 o:[["a","my fish = 5","There is a space. Python sees two words."],["b","2fish = 5","A name cannot start with a number."],["c","fish2 = 5"],["d","if = 5","This is a Python word. We cannot use it."]],ok:"The new box is ready!",say:"No spaces. No number at the start."},
{q:"The box has 5 fish. I eat 2 fish. Now fix the box!",a:"Which command changes the box?",vi:"Hộp đang có 5, mèo ăn mất 2. Chọn lệnh để <b>số trong hộp</b> đổi thành 3.",names:["fish"],pre:"fish = 5",fish:1,k:"d",
 o:[["a","fish - 2","The answer is 3. But look! The box still has 5."],["b","fish = 2","Only 2? Where is my other fish?"],["c","fish = 2 - fish","Minus 3 fish? That is scary!"],["d","fish = fish - 2"]],ok:"Now the box has 3 fish!",say:"The value in a variable can change."},
{q:"11 fish for 3 cats. How many for one cat? Do not cut the fish!",a:"Which command is right?",vi:"Chia 11 con cá cho 3 con mèo, <b>không được cắt cá</b>. Mỗi con mèo được mấy con?",names:["one"],fish:1,k:"a",
 o:[["a","one = 11 // 3"],["b","one = 11 / 3","Oh no! You cut my fish!"],["c","one = 11 % 3","2 fish are left. But how many for one cat?"],["d","one = 11 * 3","33 fish for me? I love it! But no."]],ok:"3 fish for every cat!",say:"Two slashes: share, but do not cut."},
{q:"I am so happy! Put a big laugh in the box: hahaha!",a:"Which command says ha three times?",vi:"Trong hộp phải có chữ <b>hahaha</b>. Nhìn kĩ dấu nháy và dấu phép toán.",names:["laugh"],k:"c",
 o:[["a",'laugh = "ha" + 3',"Text plus a number? Python says no!"],["b",'laugh = "ha * 3"',"Look at the quotes! It is only text."],["c",'laugh = "ha" * 3'],["d","laugh = ha * 3","No quotes! Python does not know ha."]],ok:"Hahaha! So funny!",say:"Text star 3: we say it three times."},
{q:"Oh no! I have cheese, and the mouse has fish. Swap them!",a:"Which command is right?",vi:"Mèo thích cá, chuột thích phô mai, nhưng hai hộp bị để nhầm. Chọn lệnh <b>đổi chỗ</b> hai hộp.",names:["cat","mouse"],pre:'cat = "cheese"\nmouse = "fish"',k:"b",
 o:[["a","cat = mouse","Two fish! But the mouse wants cheese."],["b","cat, mouse = mouse, cat"],["c","mouse = cat","Two cheeses! But I want my fish."],["d","cat = cat + mouse","Cheese and fish together? Yuck!"]],ok:"Fish for me! Cheese for the mouse!",say:"Python can change two variables at once."}];
JOBS.forEach(J=>J.s=(({env,r})=>see(J,r,env))((()=>{const env=new Map(),r=PY.file(J.pre||"",env);return{env,r}})()));
const cov=g=>cover(g,FACES.cat+art("good",{out:"",err:"",box:[["fish","5"]]},{names:["fish"],fish:1}),["Help the cat with the boxes!","Chọn đúng lệnh để cất cá, chia cá và đổi chỗ các hộp. Chơi xong, em biết hôm nay học bài gì."],["Listen to the cat.","Think. Read the four cards.","Tap the right card."],"Mèo giao việc, em bấm vào một trong bốn thẻ. Người máy làm đúng y như thẻ đó, chọn sai cũng làm theo! Có 6 nhiệm vụ. Đúng được 1 điểm, sai thì đến lượt đội kia.");
return cmdGame({el:"#net17",key:"t17",goal:"Help the cat with the boxes!",title:"Cat and boxes",lesson:LESSON,jobs:JOBS,exec,art,cover:cov,
end:[["The box has a name.","Variable"],["We put 5 in the box.","Assignment statement"],["We cannot use the word if.","Keyword"],["We share, but do not cut.","Integer division"],["We say ha three times.","String"]],
endVi:"Mỗi chiếc hộp là một <b>biến</b>, mỗi lần cất đồ vào hộp là một <b>lệnh gán</b>. Hôm nay ta học bài này."});
})();
