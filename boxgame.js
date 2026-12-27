// Khung trò chơi cho Bài 22 đến Bài 32, dựng trên cmdGame. Lệnh trên thẻ được chạy thật rồi vẽ ra bằng hình.
// o: {n, goal, title, lesson, jobs, end, endVi, aim, vi}. Ngoài các trường của cmdGame, mỗi nhiệm vụ J có thể có:
//  v tên biến cần vẽ thành hàng ô, want hàng ô mèo muốn có, shape kiểu ô (train, shelf, beads, paper), start chương trình tạo hàng ô lúc đầu
//  mach [đầu vào, tên hàm]: vẽ chiếc máy, đầu ra là dòng cuối trên màn hình
//  rooms [tên trong hàm, tên ngoài hàm]: vẽ hai căn phòng, giá trị là hai dòng đầu trên màn hình
//  tests [[đầu vào, kết quả đúng]…]: vẽ bảng thử, mỗi dòng trên màn hình là kết quả của một lần thử
const boxGame=o=>{
const MONO="ui-monospace,Menlo,Consolas,monospace",F='font-family="Lexend,sans-serif"';
const fit=(t,w,max)=>Math.min(max,Math.floor(w/(Math.max(1,[...t].length)*.62)));
const word=(t,x,y,w,max,c="#101a3a")=>`<text x="${x}" y="${y}" font-size="${fit(t,w,max)}" font-weight="700" text-anchor="middle" font-family="${MONO}" fill="${c}">${esc(t)}</text>`;
const cells=v=>v.s!=null?[...v.s]:(v.l||[]).map(x=>x.s??PY.show(x));
const row=(y,name,a,c,sh)=>{const w=Math.min(46,212/Math.max(1,a.length)),bg=`<rect x="6" y="${y}" width="288" height="58" rx="10" fill="#0c2a78"/><text x="14" y="${y+26}" font-size="14" font-weight="700" ${F} fill="#fff">${name}</text>`;
 if(!a.length)return bg+`<text x="186" y="${y+27}" font-size="15" text-anchor="middle" ${F} fill="#b4c0ea">empty</text>`;
 return bg+(sh=="shelf"?`<path d="M78 ${y+37}h212" stroke="#e0a34a" stroke-width="5"/>`:sh=="train"?`<path d="M80 ${y+24}h${a.length*w}" stroke="#b4c0ea" stroke-width="4"/>`:"")+a.map((t,i)=>{const x=80+i*w,m=x+w/2;
  return(sh=="beads"?`<ellipse cx="${m}" cy="${y+21}" rx="${w/2-1.5}" ry="14" fill="${c}"/>`:`<rect x="${x+2}" y="${y+7}" width="${w-4}" height="28" rx="${sh=="paper"?0:6}" fill="${c}"/>`)+(sh=="train"?`<circle cx="${m-w/4}" cy="${y+37}" r="4" fill="#eef2ff"/><circle cx="${m+w/4}" cy="${y+37}" r="4" fill="#eef2ff"/>`:"")+word(t,m,y+27,w-8,16,c=="#d92a14"?"#fff":"#101a3a")+`<text x="${m}" y="${y+53}" font-size="12" text-anchor="middle" ${F} fill="#b4c0ea">${i}</text>`}).join("")};
const mach=(y,[a,f],r,bad)=>`<rect x="6" y="${y}" width="288" height="62" rx="10" fill="#0c2a78"/><rect x="14" y="${y+15}" width="72" height="32" rx="7" fill="#eef2ff"/>${word(a||"empty",50,y+36,66,17)}<path d="M88 ${y+31}h12M94 ${y+25}l7 6-7 6M200 ${y+31}h12M206 ${y+25}l7 6-7 6" stroke="#fff" stroke-width="3" fill="none"/><rect x="103" y="${y+7}" width="95" height="48" rx="12" fill="#ffd43a"/><circle cx="116" cy="${y+16}" r="4" fill="#d92a14"/><circle cx="185" cy="${y+16}" r="4" fill="#d92a14"/>${word(f,150,y+38,86,18)}<rect x="215" y="${y+15}" width="72" height="32" rx="7" fill="${bad?"#d92a14":"#7ff0e4"}"/>${word(r,251,y+36,66,17,bad?"#fff":"#101a3a")}`;
const rooms=(y,[a,b],r,bad)=>[[6,"Inside",a,r[0],"#ffd43a"],[153,"Outside",b,r[1],"#7ff0e4"]].map(([x,h,n,v,c])=>`<path d="M${x} ${y+22}L${x+70} ${y}l71 22z" fill="${c}"/><rect x="${x}" y="${y+22}" width="141" height="58" fill="#0c2a78"/><text x="${x+70}" y="${y+18}" font-size="12" font-weight="700" text-anchor="middle" ${F} fill="#101a3a">${h}</text>${n?word(n+" = "+(v??"?"),x+70,y+58,130,19,bad&&v==null?"#ff9c8a":"#fff"):""}`).join("");
const tests=(y,a,r)=>`<rect x="6" y="${y}" width="288" height="${26+a.length*25}" rx="10" fill="#0c2a78"/>${["Test","I want","I get"].map((t,i)=>`<text x="${54+i*96}" y="${y+18}" font-size="13" font-weight="700" text-anchor="middle" ${F} fill="#b4c0ea">${t}</text>`).join("")}${a.map(([p,w],i)=>{const g=r[i],k=y+42+i*25;return word(p,54,k,88,16,"#fff")+word(w,150,k,88,16,"#ffd43a")+word(g??"?",246,k,88,16,g==null?"#b4c0ea":g==w?"#7ff0e4":"#ff9c8a")}).join("")}`;
const art=(m,t,J)=>{const more=J.want||J.mach||J.rooms||J.tests,bad=t.err||t.inf||m=="bad",h=!more?160:J.want?236:J.mach?178:J.rooms?198:142+J.tests.length*25;
 const says=t.inf?["I cannot","stop!"]:t.err||t.talk||(J.tests||J.rooms?"":t.out);
 return`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${at(`Người máy: ${t.err||t.talk||t.out.join(" ")||"im lặng"}`)}"><g${more?' transform="translate(30) scale(.74)"':""}>${robotArt(m,says,t.err||t.inf)}</g>${J.want?row(116,"I want",J.want,"#ffd43a",J.shape)+row(177,"I have",t.row||[],bad?"#d92a14":"#7ff0e4",J.shape):J.mach?mach(114,J.mach,t.err?"?":t.out.at(-1)??"?",bad):J.rooms?rooms(116,J.rooms,t.out,bad):J.tests?tests(114,J.tests,t.out):""}</svg>`};
const run=(src,J)=>{const env=new Map(),r=PY.file(src,env,J.typed||[]),inf=!!(r.wait||/^(Stopped|Recursion)/.test(r.err||"")),v=J.v&&env.get(J.v);return{out:r.out.slice(0,30),inf,err:!inf&&r.err?r.err.split(":")[0]:"",row:v&&!inf?cells(v).slice(0,20):[]}};
const exec=(c,J)=>run(J.prog?J.prog.replace("____",()=>c):c,J);
const JOBS=o.jobs;
JOBS.forEach(J=>{J.s=J.start?run(J.start,J):{out:[],err:"",row:[]};if(J.start&&!J.show)J.s.out=[];J.o.forEach(x=>{if(typeof x[3]=="string")x[3]={out:[],row:[],err:"",talk:x[3]}})});
const C=JOBS[o.cov||0],won=C.o.find(x=>x[0]==C.k);
const cov=g=>cover(g,FACES.cat+art("good",won[3]||exec(won[1],C),C),[o.goal,o.aim],["Listen to the cat.","Think. Read the four cards.","Tap the right card."],o.vi+` Có ${JOBS.length} nhiệm vụ. Đúng được 1 điểm, sai thì đến lượt đội kia.`);
return cmdGame({el:"#net"+o.n,key:"t"+o.n,goal:o.goal,title:o.title,lesson:o.lesson,jobs:JOBS,exec,art,cover:cov,end:o.end,endVi:o.endVi})};
