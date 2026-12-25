{
const WORDS=[
["Variable","/ˈveəriəbl/","VE-ri-ờ-bồ","A variable name cannot start with a number."],
["Assignment statement","/əˈsaɪnmənt ˈsteɪtmənt/","ờ-XAI-mờn-t XTÂY-mờn-t","The sign = is in an assignment statement."],
["Identifier","/aɪˈdentɪfaɪə(r)/","ai-ĐEN-ti-phai-ờ","Choose a good identifier for your variable."],
["Keyword","/ˈkiːwɜːd/","KI-uớt","The words if, while and for are keywords."],
["Quotient","/ˈkwəʊʃnt/","CUÂU-shần-t","10 // 3 gives a quotient of 3."],
["Remainder","/rɪˈmeɪndə(r)/","ri-MÂYN-đờ","10 % 3 gives a remainder of 1."],
["Power","/ˈpaʊə(r)/","PAO-ờ","2 ** 3 is 8."],
["String concatenation","/strɪŋ kənˌkætɪˈneɪʃn/","x-trinh cần-két-ti-NÂY-shần","The sign + is for string concatenation."]];
const kind=(id,rows,o)=>reg(rows.map(([q,k,why,say],i)=>({id:id+i,q:`<code>${q}</code>`,say:say||q,o,k,why})));
const NAME=kind("v",[["_name",0,"It starts with an underscore. It is OK.","underscore name"],["12abc",1,"It starts with a number.","12 A B C"],["My country",1,"It has a space."],["m123&b",1,"The sign & is not OK.","M 123 and B"],["xyzABC",0,"It has only letters.","X Y Z A B C"]],["OK","Not OK"]);
const KEYW=kind("w",[["_if",0,"It is not the keyword if.","underscore if"],["global",1,"It is a keyword."],["nolocal",0,"The keyword is nonlocal. This one is different.","no local"],["return",1,"It is a keyword."],["true",0,"The keyword is True, with a big T."]],["OK","Not OK"]);
// Kiểm tra nhanh: bốn lượt, mỗi lượt 5 câu
const E1=quizSet("s1",[
["What is a variable?",["A name for a value","A big screen","A key on the keyboard","A robot"],0,"We use the name. Python finds the value."],
["Which line puts 5 in x?",["5 = x","x = 5","x + 5","put 5 in x"],1,"Name on the left. Value on the right."],
["First x = 5. Then x = 8. What is x now?",["5","13","8","Nothing"],2,"The new value takes the place of the old one."],
["We type a, b = 2, 3. What is b?",["2","5","23","3"],3,"The first value goes to a. The second goes to b."],
["We type x = 2 + 3. What does Python do first?",["It draws x.","It finds 2 + 3.","It closes.","It prints x."],1,"The right side goes first."]]);
const E2=quizSet("s2",[
["A name can start with ___.",["a number","a space","a letter","the sign +"],2,"Or with an underscore."],
["Which name is OK?",["2cats","my cat","cat!","cat2"],3,"It has letters and a number. The number is at the end."],
["Score and score are ___.",["two names","one name","two numbers","one error"],0,"Big S and small s are different."],
["Why is the name my cat wrong?",["It is too short.","It has a space.","It has a cat.","It has no number."],1,"A name has no spaces."],
["Which name is easy to understand?",["score","x9x9","zzz","aaa1"],0,"A good name tells us about the value."]]);
const E3=quizSet("s3",[
["7 / 2 is ___.",["3","1","3.5","14"],2,"Division: we can cut."],
["10 // 3 is ___.",["3","1","3.3","30"],0,"Integer division: we do not cut."],
["10 % 3 is ___.",["3","1","0","13"],1,"Modulo: 1 is left."],
["Which sign tells us what is left?",["The sign +","The sign //","The sign **","The sign %"],3,"Example: 7 % 2 is 1."],
["What goes first in 2 + 3 * 4?",["3 * 4","2 + 3","2 + 4","4 + 2"],0,"It is the same in math."]]);
// Ba phép chia: tên, phiên âm và nghĩa theo bảng ghi nhớ của thầy cô
const DIV=[
["Division","/dɪˈvɪʒən/","đi-VI-giần","Share all. We can cut.","/","7 / 2","3.5","Chia thông thường"],
["Integer division","/ˈɪntɪdʒər dɪˈvɪʒən/","ÍN-ti-giờ đi-VI-giần","Share. Do not cut.","//","7 // 2","3","Chia lấy phần nguyên"],
["Modulo operation","/ˈmɒdjʊləʊ ˌɒpəˈreɪʃən/","MO-điu-lâu","What is left?","%","7 % 2","1","Chia lấy phần dư"]];
const SIGN=reg([["9 candies, 2 friends. Do not cut. How many for one friend?",1,"9 // 2 is 4."],["9 candies, 2 friends. How many are left?",2,"9 % 2 is 1."],["5 cakes, 2 friends. We can cut. How many for one friend?",0,"5 / 2 is 2.5."],["We have 130 minutes. How many full hours?",1,"130 // 60 is 2."],["How many minutes are left?",2,"130 % 60 is 10."]].map(([q,k,why],i)=>({id:"dv"+i,q,o:["/","//","%"],k,why})));
// Hình chia 7 viên kẹo cho 2 bạn. k: 0 được cắt, 1 không cắt, 2 còn lại mấy viên
const CANDY=(x,y,half,dim)=>`<g transform="translate(${x} ${y}) scale(.84)" opacity="${dim?.3:1}">${half?"":'<path d="M9 0l13-8v16z" fill="#ff9c8a"/>'}<path d="M-9 0l-13-8v16z" fill="#ff9c8a"/>${half?'<path d="M0-11a11 11 0 0 0 0 22z" fill="#d92a14"/>':'<circle r="11" fill="#d92a14"/>'}</g>`;
const share=k=>`<svg viewBox="0 0 300 170" role="img" aria-label="${["Mỗi bạn được 3 viên rưỡi","Mỗi bạn được 3 viên, còn 1 viên không chia","Còn lại 1 viên"][k]}" style="width:100%;max-width:320px">${[0,1].map(i=>`<g transform="translate(${i*150} 0)" opacity="${k==2?.35:1}"><rect x="8" y="6" width="134" height="${k?104:158}" rx="14" fill="#fff" stroke="#1746c4" stroke-width="3"/><circle cx="34" cy="34" r="17" fill="#ffd43a"/><circle cx="28" cy="31" r="2.5" fill="#101a3a"/><circle cx="40" cy="31" r="2.5" fill="#101a3a"/><path d="M27 39q7 7 14 0" stroke="#101a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>${[0,1,2].map(n=>CANDY(32+n*43,82)).join("")}${k?"":CANDY(80,130,1)}</g>`).join("")}${k?`<rect x="118" y="118" width="64" height="46" rx="12" fill="${k==2?"#ffd43a":"none"}" stroke="${k==2?"#101a3a":"#8c9bd0"}" stroke-width="3" ${k==2?"":'stroke-dasharray="6 5"'}/>${CANDY(150,141,0,k==1)}`:""}</svg>`;
const E4=quizSet("s4",[
['"sun" + "flower" is ___.',["flowersun","sun","sunflower","an error"],2,"The sign + joins two strings."],
['"ha" * 3 is ___.',["ha3","hahaha","haha","an error"],1,"We say it three times."],
['"10" + "5" is ___.',["15","50","510","105"],3,"They are strings, not numbers."],
['"cat" * 0 is ___.',["an empty string","cat","0","an error"],0,"Zero times: no text."],
['"age" + 5 is ___.',["age5","5age","ageage","an error"],3,"We cannot join a string and a number."]]);
const c=(...a)=>a.map(x=>["c",`<code>${x}</code>`]);
const NB={ // Nội dung học sinh ghi vở. t: tên bài, h: mục lớn, s: mục nhỏ, p: ý, c: dòng lệnh
"tu-khoa":[["t","Lesson 17. Variables and assignment statements"],["p","Key words: variable, assignment statement, identifier, keyword, quotient, remainder, power, string concatenation."]],
"bien":[["h","1. Variables and assignment statements"],["p","A variable is a name for a place in memory. The value can change."],["p","An assignment statement makes a variable:"],...c("&lt;variable&gt; = &lt;value&gt;","&lt;variable&gt; = &lt;expression&gt;"),["p","Python finds the right side first."],["p","Many variables at once:"],...c("a, b = 2, 3","x = y = 10")],
"ten-bien":[["s","Rules for names"],["p","Use letters, numbers and the underscore _."],["p","Do not start with a number. No spaces."],["p","Big and small letters are different."],["p","Choose a name with a meaning. Example: score."]],
"so":[["h","2. Operators"],["s","a) Numbers"],...c("+  -  *"),["p","Division. We can cut:"],...c("7 / 2 → 3.5"),["p","Integer division. Do not cut:"],...c("7 // 2 → 3"),["p","Modulo. What is left?"],...c("7 % 2 → 1"),["p","Power:"],...c("2 ** 3 → 8"),["p","Order: brackets, power, then × and ÷, then + and −."]],
"xau":[["s","b) Strings"],["p","The sign + joins two strings. This is string concatenation:"],...c('"Hà Nội" + "Việt Nam" → "Hà NộiViệt Nam"'),["p","A string times 3. We say it three times:"],...c('"ha" * 3 → "hahaha"')],
"tu-khoa-python":[["h","3. Keywords"],["p","Keywords are special words in Python. Do not use them for names."],["p","Examples: if, else, for, while, and, or, not, def, return, True, False."]],
"luyen-tap":[["h","Practice"],...c("R = 4","C = 2 * 3.14 * R","S = 3.14 * R ** 2"),["p","The name 123a is wrong. It starts with a number."]],
"tong-ket":[["h","Homework"],["p","1. Change 684500 seconds to days, hours, minutes and seconds."],["p","2. What are x and y after these two lines?"],...c("x, y = 10, 7","x, y = y, x")]};
const nb=id=>note(NB[id]);
const box=(h,...t)=>`<div class="box"><h3>${h}</h3>${t.map(x=>bi(x)).join("")}</div>`;
const code=t=>`<pre class="code">${t}</pre>`;
// Dấu, tên phép tính, cách đọc, ví dụ
const OPS=[["+","Add","plus","7 + 2 → 9"],["-","Take away","minus","7 - 2 → 5"],["*","Multiply","times","7 * 2 → 14"],["/","Division","divided by","7 / 2 → 3.5"],["//","Integer division","floor divided by","7 // 2 → 3"],["%","Modulo","mod","7 % 2 → 1"],["**","Power","to the power of","7 ** 2 → 49"]];
const KEYS="False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");
const CIRCLE=[["Circle",'R = 4\npi = 3.14\nC = 2 * pi * R\nS = pi * R ** 2\nprint("C =", C)\nprint("S =", S)'],["Forget R",'pi = 3.14\nC = 2 * pi * R\nprint("C =", C)'],["Empty",""]];
const TIME='ss = 684500\nday = ss // 86400\nhour = ss % 86400 // 3600\nminute = ss % 3600 // 60\nsecond = ss % 60\nprint(day, "days", hour, "hours", minute, "minutes", second, "seconds")';

LESSONS["bai-17"]={title:"Lesson 17. Variables and assignment statements",sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="stk"><h1>Variables and assignment statements</h1>${ph("Variables and assignment statements")}</div>
${talkBox([
["1. Chào lớp",["Good morning, class!","How are you today?","Sit down, please."]],
["2. Giới thiệu bài",["Today is Lesson 17.","Variables and assignment.","It is easy and fun!"]],
["3. Giới thiệu trò chơi",["Let’s play a game!","Help the cat with the boxes!","It has six missions."]],
["4. Chia đội và chơi",["Two teams, please.","Look at the boxes.","Choose A, B, C or D.","Are you ready? Let’s go!"]]])}
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">
<div class="box">${bi("<b>Make</b> a variable and change its value.")}</div>
<div class="box">${bi("<b>Choose</b> a good name for a variable.")}</div>
<div class="box">${bi("<b>Work</b> with numbers and strings.")}</div></div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó.</p><p><b>Nên dạy ở phòng máy.</b> Các ô Python trên trang chạy được biến và lệnh gán. Dưới mỗi ô có dòng Memory, cho thấy các biến đang có và giá trị của chúng.</p></div>`},

OPENING,

{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`
<div class="stk"><h2>Help the cat with the boxes!</h2></div>
<div id="net17" class="gamebox"></div>
${say([["The cat has many boxes. It needs your help."],["We have two teams. Listen to the cat."],["Read the four cards. What will the robot do?"],["One, two, three, say it!"],["What did you do? You put things in boxes."],["In Python, a box is a variable."]],"Mục đích: học sinh gặp trước các ý của bài bằng lệnh Python thật, rồi mới học tên gọi. Mỗi chiếc hộp là một biến. Người máy chạy đúng lệnh được chọn, nên chọn sai cũng thấy ngay chiếc hộp bị sai ra sao. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Cho cả đội đoán trong hộp sẽ có gì rồi mới bấm. Đúng được 1 điểm, sai thì đến lượt đội kia. Đáp án: 1. <code>fish = 5</code> (lệnh gán); 2. <code>fish2 = 5</code> (quy tắc đặt tên, từ khóa); 3. <code>fish = fish - 2</code> (giá trị của biến thay đổi); 4. <code>one = 11 // 3</code> (integer division, chia lấy phần nguyên); 5. <code>laugh = &quot;ha&quot; * 3</code> (lặp xâu); 6. <code>cat, mouse = mouse, cat</code> (gán đồng thời). Lời nhắc tiếng Việt tắt được bằng nút “Hướng dẫn”.")}`},

{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([
{k:"Ask",m:1,say:["The box fish had 5. Then it had 3. What changed?"],act:"Dẫn từ trò chơi vào bài. Vẽ một chiếc hộp lên bảng, ghi tên fish bên ngoài và số 5 bên trong, rồi xóa số 5, viết số 3. Tên hộp không đổi, giá trị thì đổi.",ans:["The value changed. The name did not change."]},
introStep("variables and assignment statements"),
{k:"Speak",m:2,src:"Từ khóa và phiên âm theo tài liệu của Bộ, trang 90, 91",say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo, rồi mời một em đọc câu ví dụ. Trọng âm của variable rơi vào âm đầu.",x:`<div class="words">${WORDS.map(word).join("")}</div>`}])}
${nb("tu-khoa")}`},

{id:"bien",nav:"1. Variables",p:1,min:15,c:"yel",html:`
<h2>1. What is in the box?</h2>
${steps([
{k:"Ask",m:2,src:"Khởi động trong sách, trang 91",say:["In math, we write letters for numbers. Why?","One number is in a program 20 times. Now we change it. Is it easy?"],act:"Câu đầu nhắc lại việc dùng chữ thay số trong đại số. Câu sau cho thấy lợi ích của biến: chỉ sửa một chỗ thay vì sửa hai mươi chỗ.",ans:["One letter can be many numbers.","No. A variable is better. We change it one time."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 91",say:["Type n = 5. Python makes a variable. Its name is n.","This is an assignment statement.","The name is on the left. The value is on the right.","Look at the memory. What is in n?"],act:"Bấm lần lượt các nút. Nhìn dòng Memory sau mỗi lệnh. Chốt: biến là tên của một vùng nhớ dùng để lưu giá trị, giá trị ấy có thể thay đổi khi chương trình chạy. Dấu = ở đây là phép gán, không phải “bằng nhau” như trong toán. Không cần khai báo kiểu: Python tự nhận kiểu dữ liệu lúc gán.",x:shellBox("v1",["n = 5","n","n = n + 1",'n = "Hello"',"m"],1),ans:["5 is in n. Now 6 is in n.","Python does not know m."]},
{k:"Explain",m:3,say:["Python finds the right side first. Then it puts the answer in the variable.","We can make two variables at once."],act:"Gán đồng thời: vế phải được tính hết rồi mới chia cho các biến ở vế trái, theo thứ tự. Lệnh cuối gán một giá trị cho hai biến.",x:shellBox("v2",["a, b = 2, 3","x = y = 10","x = 2 * a + b"],1)},
{k:"Task",m:3,src:"Câu hỏi 2 và 3 mục 1 trong sách, trang 93",say:["Work with your partner. Read the code. What are the values?","Write your answer. Then ask Python."],act:"Cho học sinh kẻ bảng theo dõi giá trị từng biến sau mỗi dòng, rồi mới bấm Ask Python để kiểm tra ở ô phía trên. Đáp án câu 2: y = 99, x = 6 (5 cộng số dư 1). Đáp án câu 3: a = 5, b = -1, vì vế phải dùng giá trị cũ của a và b.",x:`<div class="two"><div class="box"><h3>Question 1</h3>${ph("Question 1")}${code("x = 10\ny = x**2 - 1\nx = x//2 + y%2")}<div class="row">${cmdBtn("v2","x = 10\ny = x**2 - 1\nx = x//2 + y%2","Ask Python")}</div></div><div class="box"><h3>Question 2</h3>${ph("Question 2")}${code("a, b = 2, 3\na, b = a+b, a-b")}<div class="row">${cmdBtn("v2","a, b = 2, 3\na, b = a+b, a-b","Ask Python")}</div></div></div>`,ans:["Now x is 6 and y is 99.","Now a is 5 and b is minus 1."]},
quickStep(E1,"Chiếu từng câu, cả lớp giơ A, B, C hoặc D cùng lúc. Bấm phương án nhiều em chọn nhất rồi hỏi “Why?”.")])}
${nb("bien")}`},

{id:"ten-bien",nav:"1. Names",p:1,min:13,c:"",html:`
<h2>1. A good name for a variable</h2>
${steps([
{k:"Ask",m:2,say:["Can I use any name for a variable?","Look at the game. Which names were wrong?"],act:"Nhắc lại nhiệm vụ 2 của trò chơi: my fish có dấu cách, 2fish bắt đầu bằng chữ số, if là từ khóa.",ans:["No. My fish has a space.","2fish starts with a number."]},
{k:"Explain",m:4,say:["Use letters, numbers and the underscore.","Do not start with a number. No spaces.","Big A and small a are different."],act:"Mỗi quy tắc hỏi học sinh cho một ví dụ đúng và một ví dụ sai. Sách yêu cầu dùng chữ cái tiếng Anh, vì vậy không đặt tên biến có dấu tiếng Việt. Nói thêm: tên có nghĩa giúp người khác đọc hiểu chương trình.",x:`<div class="three"><div class="box"><h3>What can I use?</h3>${ph("What can I use?")}${bi("Letters, numbers and the underscore.")}${code("score\ncat2\nmy_cat")}</div><div class="box"><h3>What is wrong?</h3>${ph("What is wrong?")}${bi("A number at the start, a space, or a sign.")}${code("2cat\nmy cat\ncat!")}</div><div class="box"><h3>Big or small?</h3>${ph("Big or small?")}${bi("These are two variables.")}${code("Age = 16\nage = 40")}</div></div>`},
{k:"Task",m:4,src:"Câu hỏi 1 mục 1 trong sách, trang 93",say:["OK or not OK? Show your thumb!","Tell me why."],act:"Đúng thì giơ ngón cái lên, sai thì chỉ xuống. Đáp án: _name và xyzABC hợp lệ. 12abc bắt đầu bằng chữ số, My country có dấu cách, m123&amp;b có kí tự &amp;.",x:`<div>${NAME.map(pick).join("")}</div>`,ans:["Not OK. It has a space."]},
quickStep(E2,"Sau câu cuối, hỏi thêm: “What is a good name for your age?”.")])}
${nb("ten-bien")}`},

{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,c:"yel",html:`
<h2>What did you learn today?</h2>
${steps([
{k:"Check",m:2,say:["Close your notebooks. What is a variable?","Give me one good name and one wrong name."],act:"Mời hai em chưa phát biểu trả lời.",ans:["A variable is a name for a value.","My_cat is good. My cat is wrong."]},
{k:"Homework",m:2,say:["At home, make three variables about you. Print them."],act:"Học sinh làm trên máy hoặc viết vào vở rồi tự đoán kết quả.",x:`<div class="box">${bi("Example: my name, my age, my class.")}${code('name = "Nam"\nage = 16\nprint(name, age)')}</div>`}])}`},

{id:"so",nav:"2a. Numbers",p:2,min:14,c:"blue",html:`
<h2>2a. Math with variables</h2>
${steps([
backStep("variables"),
{k:"Check",m:1,say:["Read your homework, please. What are your three variables?"],act:"Gọi một em. Cả lớp nghe xem tên biến có đúng quy tắc không.",ans:["My variables are name, age and class number."]},
{k:"Do",m:2,say:["I have 7 candies. I have 2 friends. Let’s share!","How many for one friend?","How many are left?"],act:"Mời hai em lên bảng, chia thật 7 viên kẹo (hoặc 7 viên phấn). Mỗi em được 3 viên, còn 1 viên trên tay thầy cô. Hỏi tiếp: “Can we cut it?”. Nếu cắt đôi, mỗi em được 3.5. Ba câu trả lời 3.5, 3 và 1 chính là ba phép tính sắp học.",ans:["Three for one friend.","One candy is left.","We can cut it. Now it is 3.5."]},
{k:"Explain",m:3,src:"Ba phép chia trong lập trình",say:["Division: divided by. We can cut.","Integer division: floor divided by. Do not cut.","Modulo: mod. What is left?"],act:"Chỉ vào từng hình, cả lớp nói: “Share all.”, “Do not cut.”, “What is left?”. Khi đọc phép tính, nói divided by, floor divided by, mod, times, không đọc tên kí hiệu như slash, percent, star. Tên gọi khác: integer division còn gọi là floor division, modulo còn gọi là modulus operator. Kết quả của // là thương (quotient), của % là số dư (remainder), hai từ trong bảng từ khóa đầu bài. Các phép còn lại xem nhanh ở bảng dưới. Thứ tự tính: trong ngoặc, lũy thừa, rồi * / // %, cuối cùng là + và -.",x:`<div class="three">${DIV.map((x,k)=>`<div class="box">${share(k)}<h3>${x[0]}</h3><span class="ph">${x[1]}</span>${code(x[5]+" → "+x[6])}${ph(x[5]+" is "+x[6])}${bi(x[3])}</div>`).join("")}</div>
<h3>Quick memory table</h3><table class="cmp"><thead><tr><th>${bi("Sign")}</th><th>${bi("English")}</th><th>Tiếng Việt</th></tr></thead><tbody>${DIV.map(x=>`<tr><th><code>${x[4]}</code></th><td><div style="display:flex;gap:10px;align-items:center">${spk(x[0].replace(" operation",""))}<div><p>${x[0].replace(" operation","")}</p><span class="ph">${x[1].replace(" ˌɒpəˈreɪʃən","")}</span></div></div></td><td>${x[7]}</td></tr>`).join("")}</tbody></table>
<h3>All the signs</h3><table class="cmp"><thead><tr><th>${bi("Sign")}</th><th>${bi("Name")}</th><th>${bi("Say it")}</th><th>${bi("Example")}</th></tr></thead><tbody>${OPS.map(r=>`<tr><th><code>${r[0]}</code></th><td>${bi(r[1])}</td><td>${bi(r[2])}</td><td><code>${r[3]}</code></td></tr>`).join("")}</tbody></table>`},
{k:"Task",m:2,say:["Which sign do we need?","Show one finger, two fingers or three fingers."],act:"Một ngón là /, hai ngón là //, ba ngón là %. Hai câu cuối chuẩn bị cho bài đổi giây ra ngày, giờ, phút ở phần bài về nhà.",x:`<div>${SIGN.map(pick).join("")}</div>`,ans:["Integer division. We do not cut.","Modulo. It tells us what is left."]},
{k:"Task",m:2,src:"Câu hỏi 1 mục 2 trong sách, trang 94",say:["Which one is right? Which one is an error?"],act:"Đáp án: biểu thức đầu đúng, kết quả 48 (10 // 2 là 5, 12 trừ 5 là 7, bình phương là 49, trừ 1 là 48). Biểu thức sau lỗi vì thiếu phép toán giữa hai cặp ngoặc; Python báo TypeError. Thêm dấu * ở giữa thì chạy được.",x:shellBox("v3",["(12 - 10//2)**2 - 1","(13 + 45**2)(30//12 - 5/2)"],1),ans:["The first one is 48.","The second one is an error. There is no sign between the brackets."]},
quickStep(E3,"Câu 2 và câu 3: chia nhẩm 10 viên kẹo cho 3 bạn, mỗi bạn 3 viên, còn 1 viên.")])}
${nb("so")}`},

{id:"xau",nav:"2b. Strings",p:2,min:8,c:"",html:`
<h2>2b. Text can add, too</h2>
${steps([
{k:"Explain",m:3,src:"Hoạt động 2 trong sách, trang 93",say:["The sign + joins two strings. This is string concatenation.","A string times 3: say it three times.","A string plus a number is an error."],act:"Bấm từng nút và cho học sinh đoán trước. Khi nối xâu, Python không tự thêm dấu cách. Muốn có dấu cách phải viết nó trong nháy.",x:shellBox("v4",['s1 = "Hà Nội"','s2 = "Việt Nam"',"s1 + s2",'s1 + " " + s2','"ha" * 3','"age" + 5'],1)},
{k:"Task",m:2,src:"Câu hỏi 2 mục 2 trong sách, trang 94",say:["What is the answer? Write it first."],act:"Đáp án: câu đầu cho xâu 010, vì xâu rỗng lặp 20 lần vẫn là xâu rỗng. Câu sau cho xâu 1000000, gồm 10 và năm số 0. Bấm để kiểm tra ở ô phía trên. Cả hai kết quả đều là xâu, không phải số.",x:`<div class="row chips">${cmdBtn("v4",'""*20 + "010"')}${cmdBtn("v4",'"10" + "0"*5')}</div>`,ans:["The first answer is zero, one, zero.","They are strings, not numbers."]},
quickStep(E4,"Câu 3 và câu 5 hay sai nhất. Hỏi: “Is it a string or a number?”.")])}
${nb("xau")}`},

{id:"tu-khoa-python",nav:"3. Keywords",p:2,min:7,c:"yel",html:`
<h2>3. Words we cannot use</h2>
${steps([
{k:"Ask",m:2,src:"Hoạt động 3 trong sách, trang 95",say:["Look at these two commands. Python is angry. Why?"],act:"Sách cho hai lệnh gán vào if và with, Python báo lỗi. Bấm từng nút để xem lỗi SyntaxError. Hai tên này đúng quy tắc chữ cái, nhưng là từ khóa nên không dùng được.",x:shellBox("v5",["if = 12",'with = "Hello"',"_if = 12"],1),ans:["The words if and with are special in Python."]},
{k:"Explain",m:2,say:["These are keywords. They belong to Python.","Do not learn them all today. Just look."],act:"Danh sách 35 từ khóa của Python 3. Học sinh không cần học thuộc, các em sẽ gặp dần if, for, while, def ở các bài sau.",x:`<div class="tt keys">${KEYS.map(k=>`<span><code>${k}</code></span>`).join("")}</div>`},
{k:"Task",m:3,src:"Câu hỏi mục 3 trong sách, trang 95",say:["OK or not OK? Look at the list."],act:"Đáp án: _if, nolocal và true dùng được; global và return là từ khóa. Lưu ý: một số trang giải chỉ ghi hai tên đầu là đúng, nhưng Python phân biệt chữ hoa và chữ thường nên true vẫn hợp lệ, chỉ True mới là từ khóa. Thầy cô có thể gõ thử <code>true = 1</code> vào ô Python. Dù vậy không nên đặt tên dễ nhầm như thế.",x:`<div>${KEYW.map(pick).join("")}</div>`}])}
${nb("tu-khoa-python")}`},

{id:"luyen-tap",nav:"Practice",p:2,min:11,c:"",html:`
<div class="hd"><h2>Practice</h2><p class="m" id="score" aria-live="polite"></p></div>
${steps([
{k:"Task",m:4,src:"Thực hành: chu vi và diện tích hình tròn",say:["R is 4. Find C and S of the circle.","Now change R to 10. Run it again.","How many lines did you change?"],act:"C là chu vi, S là diện tích. Với R = 4: C = 25.12, S = 50.24. Chỉ sửa một dòng là cả chương trình tính lại, đó chính là lợi ích của biến. Với R = 10, Python hiện C = 62.800000000000004 vì máy tính lưu số thực gần đúng. Nút “Forget R” cho thấy lỗi NameError khi dùng biến chưa có giá trị.",x:editBox("ed17",CIRCLE,"circle.py"),ans:["C is 25.12. S is 50.24.","I changed only one line."]},
{k:"Task",m:3,src:"Luyện tập, câu 1 trong sách, trang 96",say:["Find the mistake. Then fix it."],act:"Lỗi ở dòng thứ hai: tên 123a bắt đầu bằng chữ số, Python báo SyntaxError. Sửa thành a123 = x + 1.",x:`${code("x = 1\n123a = x + 1")}${shellBox("v6",[],1)}<div class="row chips">${cmdBtn("v6","x = 1\n123a = x + 1","Ask Python")}</div>`,ans:["The name starts with a number. We can write a123."]},
{k:"Task",m:3,src:"Luyện tập, câu 2 trong sách, trang 96",say:["What does this command show? Read it aloud. Sing it!"],act:"Đáp án: đồ rê mi ba lần, rồi pha son la si đô hai lần, trên cùng một dòng. Cho cả lớp hát theo cho vui rồi bấm để kiểm tra ở ô phía trên.",x:`<div class="row chips">${cmdBtn("v6",'print("đồ rê mi "*3 + "pha son la si đô "*2)')}</div>`,ans:["It says the first part three times. It says the second part two times."]},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh, hai bài chọn tên và bài chọn phép chia. Quay lại những câu nhiều em làm sai và cho các em giải thích cho nhau.",ans:["Question 3 was hard. Can you help me?"]}])}
<div class="row"><button id="redo">Làm lại từ đầu</button></div>
${nb("luyen-tap")}`},

{id:"tong-ket",nav:"Homework",p:2,min:5,c:"blue",html:`
<h2>Before you go</h2>
${steps([
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ variable, value.",x:`<div class="three">${["A variable has a ___ and a ___.","A name cannot start with ___.","10 % 3 is ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`).join("")}</div>`},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 96",say:["Write the homework, please.","One day has 86400 seconds. Use integer division and modulo.","Great work today. See you next time!"],act:`Câu 1: 684500 giây bằng 7 ngày 22 giờ 8 phút 20 giây. Gợi ý lời giải:${code(TIME)}Câu 2: sau dòng đầu x = 10, y = 7; sau dòng thứ hai x = 7, y = 10. Hai giá trị đổi chỗ cho nhau, giống nhiệm vụ cuối của trò chơi.`,ans:["It is 7 days, 22 hours, 8 minutes and 20 seconds.","Now x is 7 and y is 10. They swap."]}])}
${nb("tong-ket")}`},

sheet(17),

{id:"vo-ghi",nav:"Notebook",min:0,c:"",html:`
<h2>Your notebook for Lesson 17</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(Object.values(NB).flat())}`}
],
init(){
 $("#plan").innerHTML=plan("bai-17",1)+plan("bai-17",2);
 game(GAME17);
 startPy();
 scoring([...E1,...E2,...E3,...E4,...NAME,...KEYW,...SIGN].map(x=>x.id));
}};
}
