// Khung chung cho các bài lập trình từ Bài 18. Mỗi bài chỉ cần khai báo nội dung, khung lo phần mục tiêu, mở bài, trò chơi, từ khóa, vở ghi và phiếu học tập.
const CODE=t=>`<pre class="code">${esc(t)}</pre>`;
const BOX=(h,...t)=>`<div class="box"><h3>${h}</h3>${t.map(x=>x[0]=="<"&&!x.startsWith("<b>")?x:bi(x)).join("")}</div>`;
const COLS=(k,...a)=>`<div class="${k}">${a.join("")}</div>`;
const PICKS=a=>`<div>${a.map(pick).join("")}</div>`;
// Bảng: ô bắt đầu bằng dấu ` là lệnh Python, không có phiên âm
const TABLE=(head,rows)=>{const cell=x=>x[0]=="`"?`<code>${esc(x.slice(1))}</code>`:x?bi(x):"";return`<div class="wide"><table class="cmp"><thead><tr>${head.map(x=>`<th>${cell(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${cell(x)}</td>`:`<th>${cell(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`};
// Câu chọn nhanh: [câu hỏi hoặc `lệnh, thứ tự đáp án, giải thích, cách đọc (0: không ghi phiên âm)]
const CHOOSE=(id,o,a)=>reg(a.map(([q,k,why,say],i)=>({id:id+i,q:q[0]=="`"?`<code>${esc(q.slice(1))}</code>`:q,say:q[0]=="`"?say??0:say,o,k,why})));
// Vở ghi: chuỗi "# mục lớn", "## mục nhỏ", "`lệnh", còn lại là ý thường
const NOTES=a=>a.map(t=>t.startsWith("## ")?["s",t.slice(3)]:t.startsWith("# ")?["h",t.slice(2)]:t[0]=="`"?["c",`<code>${esc(t.slice(1))}</code>`]:["p",t]);
// o: {n, title, goals:[3 câu], room, game:{el,o,goal,say,act}, words, page, ask:{say,act,ans}, name, speak, parts:[{id,nav,p,min,h,steps,nb,practice}], score:[câu], init}
const progLesson=o=>{const ID="bai-"+o.n,TITLE=`Lesson ${o.n}. ${o.title}`,first=[["t",TITLE],["p","Key words: "+o.words.map(w=>w[0].replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase())).join(", ")+"."]],col=["yel","","blue",""];
const all=[...first,...o.parts.flatMap(x=>NOTES(x.nb||[]))];
LESSONS[ID]={title:TITLE,sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="stk"><h1>${o.title}</h1>${ph(o.title)}</div>
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">${o.goals.map(t=>`<div class="box">${bi(t)}</div>`).join("")}</div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó.</p><p><b>Nên dạy ở phòng máy.</b> ${o.room}</p></div>`},
OPENING,
{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`<div class="stk"><h2>${o.game.goal}</h2></div><div id="${o.game.o.el.slice(1)}" class="gamebox"></div>${say(o.game.say.map(t=>[t]),o.game.act)}`},
{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([{k:"Ask",m:1,...o.ask},introStep(o.name),{k:"Speak",m:2,src:`Từ khóa và phiên âm theo tài liệu của Bộ, trang ${o.page}`,say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo, rồi mời một em đọc câu ví dụ. "+o.speak,x:`<div class="words">${o.words.map(word).join("")}</div>`}])}
${note(first)}`},
...o.parts.map((x,i)=>({id:x.id,nav:x.nav,p:x.p,min:x.min,c:col[i%4],html:`
${x.practice?`<div class="hd"><h2>${x.h}</h2><p class="m" id="score" aria-live="polite"></p></div>`:`<h2>${x.h}</h2>`}
${steps(x.steps)}
${x.practice?'<div class="row"><button id="redo">Làm lại từ đầu</button></div>':""}${x.nb?note(NOTES(x.nb)):""}`})),
sheet(o.n),
{id:"vo-ghi",nav:"Notebook",min:0,c:"yel",html:`
<h2>Your notebook for Lesson ${o.n}</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(all)}`}],
init(){$("#plan").innerHTML=plan(ID,1)+plan(ID,2);game(o.game.o);startPy();scoring(o.score.map(x=>x.id));o.init?.()}}};
