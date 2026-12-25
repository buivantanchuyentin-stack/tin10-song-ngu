{
const WORDS=[
["High-level language","/ˌhaɪ ˈlevl ˈlæŋɡwɪdʒ/","hai LE-vồ LENG-gu-ịch","Python is a high-level language."],
["Machine language","/məˈʃiːn ˈlæŋɡwɪdʒ/","mơ-SIN LENG-gu-ịch","Machine language is only 0 and 1."],
["Translator","/trænsˈleɪtə(r)/","tren-x-LÂY-tờ","A translator helps the computer."],
["Command","/kəˈmɑːnd/","cờ-MAN-đ","I type a command."],
["Interactive mode","/ˌɪntərˈæktɪv məʊd/","in-tơ-REC-tiv mâu-đ","Interactive mode is good for quick work."],
["Script mode","/skrɪpt məʊd/","x-crip-t mâu-đ","Script mode is good for long programs."],
["Data type","/ˈdeɪtə taɪp/","ĐÂY-tờ tai-p","Integer is a data type."],
["String","/strɪŋ/","x-trinh","A string has quotes."]];
const TYPE=reg([["7",0,"No point. It is a whole number."],["2.5",1,"It has a point."],['"hello world!"',2,"It has quotes."],['"12"',2,"Look at the quotes! It is text."],["10/2",1,"Python says 5.0. The sign / gives a float.","10 ÷ 2"]].map(([q,k,why,say],i)=>({id:"y"+i,q:`<code>${q}</code>`,say:say||q,o:["Integer","Float","String"],k,why})));
const MODE=reg([["I want to check 25 × 4.",0,"One quick command."],["I write a long game.",1,"It has many lines."],["I want to use my program tomorrow.",1,"We save it in a file."],["I want to try one command.",0,"We see the answer at once."]].map(([q,k,why],i)=>({id:"z"+i,q,o:["Interactive","Script"],k,why})));
// Kiểm tra nhanh: bốn lượt, mỗi lượt 5 câu
const E1=quizSet("p1",[
["Which language is only 0 and 1?",["Machine language","Python","English","Java"],0,"The computer runs it at once."],
["Python is a ___ language.",["machine","high-level","secret","dead"],1,"It is easy to read."],
["What does a translator do?",["It draws a picture.","It cleans the computer.","It plays music.","It changes our program into machine language."],3,"Then the computer can run it."],
["Why do we like high-level languages?",["They are only numbers.","They are very old.","They are easy to read.","They need no computer."],2,"They are close to human language."],
["When did Python start?",["In 1975","In 1991","In 2015","In 2020"],1,"Python is older than you!"]]);
const E2=quizSet("p2",[
["Where do we type a command?",["After the three arrows","On the mouse","On paper","On the table"],0,"The three arrows say: I am ready."],
["Which key runs one command?",["Delete","Shift","Enter","Space"],2,"Type, then press Enter."],
["Interactive mode is good for ___.",["quick work","long programs","films","photos"],0,"One command, one answer."],
["You type 5 + 3 and press Enter. What do you see?",["5 + 3","53","Nothing","8"],3,"Python does the math."],
["How do we close Python?",["stop","quit()","sleep()","bye"],1,"Type quit() and press Enter."]]);
const E3=quizSet("p3",[
["How do we open a new file?",["File, then New File","Edit, then Copy","Help, then About","Press Delete"],0,"Now we are in script mode."],
["Which key runs the file?",["F1","F5","Shift","Space"],1,"Or choose Run, then Run Module."],
["What do we do before we run the file?",["Draw it.","Sing it.","Save it.","Delete it."],2,"Save first. Then run."],
["A Python file ends in ___.",[".txt",".jpg",".mp3",".py"],3,"Example: hello.py."],
["You write 20 lines. You need them tomorrow. What do you use?",["A file","Interactive mode","A calculator","A photo"],0,"A file keeps all the lines."]]);
const E4=quizSet("p4",[
["5 is ___.",["a string","an integer","a float","a file"],1,"It is a whole number."],
["2.6 is ___.",["a float","an integer","a string","a command"],0,"It has a point."],
['"16" is ___.',["an integer","a float","an error","a string"],3,"It has quotes."],
['What does print("3 + 4") show?',["7","34","3 + 4","An error"],2,"It is a string. Python shows the same text."],
["What does print(3 + 4) show?",["7","3 + 4","34","Nothing"],0,"No quotes. Python does the math."]]);
const c=(...a)=>a.map(x=>["c",`<code>${x}</code>`]);
const NB={ // Nội dung học sinh ghi vở. t: tên bài, h: mục lớn, s: mục nhỏ, p: ý, c: dòng lệnh
"tu-khoa":[["t","Lesson 16. High-level programming languages and Python"],["p","Key words: high-level language, machine language, translator, command, interactive mode, script mode, data type, string."]],
"bac-cao":[["h","1. High-level programming languages"],["p","Machine language: only 0 and 1. The computer runs it at once. It is hard for people."],["p","Assembly language: short words. It is still hard."],["p","High-level language: close to human language. It is easy to read and write."],["p","Examples: Python, Java, C++."],["p","A translator changes our program into machine language."],["p","Python is easy, free and popular. It started in 1991."]],
"go-lenh":[["h","2. Working with Python"],["s","a) Interactive mode"],["p","Type one command after the three arrows. Press Enter. See the answer at once."],["p","It is good for quick work."],...c(">>> 5 + 3","8"),["p","To close Python:"],...c(">>> quit()")],
"soan-thao":[["s","b) Script mode"],["p","Write many commands in one file. It is good for long programs."],["p","Step 1. Open: File, New File."],["p","Step 2. Write the program."],["p","Step 3. Save the file. The name ends in .py."],["p","Step 4. Run: press F5."]],
"lenh":[["h","3. First Python commands"],["s","a) Data types"],["p","Integer: a whole number."],...c("5"),["p","Float: a number with a point."],...c("2.6"),["p","String: text in quotes."],...c('"hello world!"'),["p","Python knows the data type."],["s","b) The print command"],["p","The print command shows things on the screen."],...c(">>> print(12)","12",'>>> print("3 + 7 =", 3 + 7)',"3 + 7 = 10")],
"luyen-tap":[["h","Practice"],...c(">>> 10 + 13 → 23",">>> 20 - 7 → 13",">>> 3*10 - 16 → 14",">>> 12/5 + 13/6 → 4.566666666666666"),["p","Two common errors: two signs together, and two different quotes."],...c('print("1 x 3 x 5 x 7 =", 1*3*5*7)','print("Bạn Hoa năm nay 16 tuổi.")')],
"tong-ket":[["h","Homework"],["p","1. Use three quotes. Print two lines with one command."],["p","2. Write a program. It shows a multiplication table."]]};
const nb=id=>note(NB[id]);
const box=(h,...t)=>`<div class="box"><h3>${h}</h3>${t.map(x=>bi(x)).join("")}</div>`;
const code=t=>`<pre class="code">${t}</pre>`;
// Cửa sổ gõ lệnh trực tiếp và cửa sổ soạn thảo. PY nằm trong py.js
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const KIND={int:"integer",float:"float",str:"string"};
const shellBox=(id,cmds)=>`<div class="row chips">${cmds.map(x=>`<button data-cmd="${id}" data-t="${at(x)}"><code>${esc(x)}</code></button>`).join("")}</div>
<div class="py"><p class="pyh"><b>Python</b> Interactive mode</p><div class="log" id="${id}-log" tabindex="0" role="log" aria-label="Kết quả lệnh"></div><div class="pin"><code>&gt;&gt;&gt;</code><input id="${id}" aria-label="Gõ lệnh Python rồi nhấn Enter" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="go" data-enter="${id}">Enter</button></div></div>`;
const HELLO='print("Hello!")\nprint("I am in Grade 10.")\nprint("5 + 3 =", 5 + 3)';
const EDIT=[["My first program",HELLO],["Forget the quotes","print(Hello)"],["Three quotes",'print("""Roses are red.\nMy cat is fat.""")'],["Empty",""]];
const TABLE='print("2 x 1 =", 2*1)\nprint("2 x 2 =", 2*2)\nprint("2 x 3 =", 2*3)\n…\nprint("2 x 10 =", 2*10)';

LESSONS["bai-16"]={title:"Lesson 16. High-level programming languages and Python",sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="stk"><h1>High-level programming languages and Python</h1>${ph("High-level programming languages and Python")}</div>
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">
<div class="box">${bi("<b>Say</b> what a high-level language is.")}</div>
<div class="box">${bi("<b>Use</b> Python in two modes.")}</div>
<div class="box">${bi("<b>Write</b> and run your first program.")}</div></div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó.</p><p><b>Nên dạy ở phòng máy.</b> Nếu máy chưa cài Python, học sinh vẫn gõ và chạy được lệnh ngay trên trang này. Các ô Python ở đây hiểu số, xâu, phép tính, <code>print()</code> và <code>quit()</code>, đủ cho Bài 16; biến và lệnh gán để dành cho Bài 17.</p></div>`},

OPENING,

{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`
<div class="stk"><h2>Make the robot talk!</h2></div>
<div id="net16" class="gamebox"></div>
${say([["This is our robot. It is sleeping."],["We have two teams. Listen to the cat."],["Read the four cards. Which one is right?"],["One, two, three, say it! What will the robot do?"],["What did you do? You gave commands to a robot."],["Today we write commands in Python."]],"Mục đích: học sinh gặp trước năm ý của bài bằng lệnh Python thật, rồi mới học tên gọi. Người máy chạy đúng lệnh được chọn, nên chọn sai cũng thấy ngay vì sao sai. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Cho cả đội đoán người máy sẽ hiện gì rồi mới bấm. Đúng được 1 điểm, sai thì đến lượt đội kia. Đáp án: 1. tờ giấy viết bằng Python (ngôn ngữ bậc cao); 2. a translator (chương trình dịch); 3. <code>print(&quot;Hello!&quot;)</code>; 4. <code>print(3 + 4)</code>, không có nháy; 5. <code>&quot;16&quot;</code>, vì có nháy nên là xâu; 6. bấm lần lượt 3, 2, 1, Go! (chương trình chạy từ trên xuống). Lời nhắc tiếng Việt tắt được bằng nút “Hướng dẫn”.")}`},

{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([
{k:"Ask",m:1,say:["The robot knows only 0 and 1. How can we talk to it?"],act:"Dẫn từ trò chơi vào bài. Viết lên bảng: Python, translator, 0 and 1, nối bằng hai mũi tên.",ans:["We use Python and a translator."]},
introStep("programming languages and Python"),
{k:"Speak",m:2,say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo, rồi mời một em đọc câu ví dụ. Chú ý âm /dʒ/ cuối từ language.",x:`<div class="words">${WORDS.map(word).join("")}</div>`}])}
${nb("tu-khoa")}`},

{id:"bac-cao",nav:"1. High-level languages",p:1,min:14,c:"yel",html:`
<h2>1. Which one can you read?</h2>
${steps([
{k:"Ask",m:2,src:"Khởi động trong sách, trang 86",say:["Three programs do the same job. They find 3 + 4.","Which one is easy to read?"],act:"Sách cho so sánh ba loại ngôn ngữ ở Hình 16.1. Ở đây dùng một phép cộng cho gọn. Hai dòng đầu là mã thật của máy tính dùng bộ xử lí Intel.",x:`<div class="three"><div class="box"><h3>Machine language</h3>${ph("Machine language")}${code("10111000 00000011 00000000\n00000101 00000100 00000000")}</div><div class="box"><h3>Assembly language</h3>${ph("Assembly language")}${code("MOV AX, 3\nADD AX, 4")}</div><div class="box"><h3>Python</h3>${ph("Python")}${code("3 + 4")}</div></div>`,ans:["Python is easy to read."]},
{k:"Explain",m:5,src:"Hoạt động 1 trong sách, trang 86",say:["Machine language is only 0 and 1. The computer runs it at once.","Assembly language has short words. It is still hard.","A high-level language is close to human language.","But the computer knows only 0 and 1. So we need a translator."],act:"Vẽ sơ đồ ở trên lên bảng và chỉ từng ô. Assembly language là hợp ngữ, translator ở đây là chương trình dịch. Nhắc lại nhiệm vụ 2 của trò chơi. Nói thêm: Python dùng trình thông dịch, tức là dịch và chạy từng lệnh.",x:`<div class="path all">${["You write Python.","The translator changes it.","The computer runs 0 and 1."].map(t=>`<div class="on">${bi(t)}</div>`).join("")}</div>`},
{k:"Task",m:2,src:"Câu hỏi mục 1 trong sách, trang 87",say:["Which language is the best for writing programs? Why?","Do you know other high-level languages?"],act:"Đáp án: ngôn ngữ lập trình bậc cao, vì câu lệnh gần với ngôn ngữ tự nhiên. Ví dụ khác: Java, C, C++, JavaScript.",ans:["A high-level language. It is easy to read and write.","Java and C++."]},
{k:"Explain",m:2,say:["Python started in 1991.","It is easy, free and popular."],act:"Kể thêm một ý vui: tên Python lấy từ nhóm hài Monty Python, không phải từ con trăn.",x:`<div class="three">${box("Easy","The words are simple.")}${box("Free","You can use it at home.")}${box("Useful","People use it for science, games and robots.")}</div>`},
quickStep(E1,"Chiếu từng câu, cả lớp giơ A, B, C hoặc D cùng lúc. Bấm phương án nhiều em chọn nhất rồi hỏi “Why?”.")])}
${nb("bac-cao")}`},

{id:"go-lenh",nav:"2a. Interactive mode",p:1,min:14,c:"",html:`
<h2>2a. Talk to Python</h2>
${steps([
{k:"Explain",m:3,src:"Hoạt động 2 trong sách, trang 87",say:["Open Python. Look at the three arrows.","They say: I am ready. Type one command.","Press Enter. See the answer at once."],act:"Mở IDLE trên máy chiếu và chỉ vào dấu nhắc <code>&gt;&gt;&gt;</code>. Gõ mẫu <code>5 + 3</code> rồi nhấn Enter. Đây là chế độ gõ lệnh trực tiếp. Dấu nhắc do Python hiện ra, học sinh không gõ ba dấu này.",x:`<div class="path all">${["Type a command.","Press Enter.","See the answer."].map(t=>`<div class="on">${bi(t)}</div>`).join("")}</div>`},
{k:"Task",m:6,say:["Now you try. What is the answer? Guess first!","Now make a mistake. What does Python say?"],act:"Cho học sinh đoán trước rồi bấm từng lệnh hoặc tự gõ vào ô Python ở trên. Dấu sao là phép nhân, dấu gạch chéo là phép chia. Lệnh cuối cố ý sai: Python báo SyntaxError, tức là viết sai quy tắc. Nói với các em rằng gặp lỗi là chuyện bình thường.",x:shellBox("sh1",["5 + 3","20 - 7","3 * 10","5 / 2","3 + * 5"]),ans:["Five plus three is eight.","Python says: error!"]},
{k:"Ask",m:2,say:["Your work is done. How do we say goodbye to Python?"],act:"Gõ <code>quit()</code> rồi nhấn Enter để kết thúc phiên làm việc. Trên trang này, ô Python sẽ được xóa sạch để làm lại.",x:`<div class="row chips"><button data-cmd="sh1" data-t="quit()"><code>quit()</code></button></div>`,ans:["We type quit."]},
quickStep(E2,"Câu 4: mời một em gõ thử vào ô Python để cả lớp kiểm tra.")])}
${nb("go-lenh")}`},

{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,c:"yel",html:`
<h2>What did you learn today?</h2>
${steps([
{k:"Check",m:2,say:["Close your notebooks. What is a high-level language?","Why do we need a translator?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["It is close to human language.","The computer knows only 0 and 1."]},
{k:"Homework",m:2,say:["At home, ask Python three math questions. Write the answers."],act:"Học sinh dùng máy có Python, hoặc ứng dụng Python trên điện thoại. Em nào không có máy thì viết ba lệnh vào vở và tự đoán kết quả.",x:`<div class="box">${bi("My question: 24 × 7. Python says: 168.")}${code(">>> 24 * 7\n168")}</div>`}])}`},

{id:"soan-thao",nav:"2b. Script mode",p:2,min:14,c:"blue",html:`
<h2>2b. Write a program in a file</h2>
${steps([
backStep("high-level languages"),
{k:"Check",m:2,say:["Read one question from your homework, please.","You want 20 commands. Is interactive mode good?"],act:"Gọi hai em. Câu thứ hai dẫn sang chế độ soạn thảo: gõ từng lệnh thì lâu và không lưu lại được. Nhắc lại bốn dòng lệnh phóng tên lửa trong trò chơi.",ans:["No. It is slow."]},
{k:"Explain",m:3,say:["In script mode, one file has many commands.","Open, write, save, run. Four steps!"],act:"Làm mẫu trên IDLE: File, New File; gõ lệnh; File, Save, đặt tên hello.py; Run, Run Module hoặc phím F5. Cho cả lớp vừa làm động tác vừa đọc “Open, write, save, run”.",x:`<div class="four">${box("1. Open","File, New File")}${box("2. Write","Write the program.")}${box("3. Save","Save it: hello.py")}${box("4. Run","Press F5.")}</div>`},
{k:"Task",m:3,say:["Write your first program. Change the words and run it again."],act:"Học sinh làm trên IDLE hoặc trên ô soạn thảo ở trên, nút Run thay cho phím F5. Nút “Forget the quotes” cho thấy lỗi quên dấu nháy: Python báo NameError.",x:`<div class="row chips">${EDIT.map((x,i)=>`<button data-ed="${i}">${x[0]}</button>`).join("")}</div>
<div class="py"><p class="pyh"><b>hello.py</b> Script mode</p><textarea id="ed" rows="5" aria-label="Soạn chương trình Python" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" wrap="off">${esc(HELLO)}</textarea><div class="pin"><button class="go" id="edrun">Run (F5)</button><span>The result is here:</span></div><div class="log" id="edout" tabindex="0" role="log" aria-label="Kết quả chạy chương trình"></div></div>`},
{k:"Ask",m:2,src:"Câu hỏi 1 và 2 mục 2 trong sách, trang 88",say:["Are the three arrows in the file, too?","What is different between the two modes?"],act:"Đáp án câu 1: dấu nhắc chỉ có ở chế độ gõ lệnh trực tiếp, chế độ soạn thảo chỉ có con trỏ soạn thảo. Câu 2: cả hai đều chạy lệnh Python; khác nhau ở bảng trên. Bốn câu nhỏ để cả lớp trả lời nhanh.",x:`<table class="cmp"><thead><tr><th></th><th>${bi("Interactive")}</th><th>${bi("Script")}</th></tr></thead><tbody>${[["Good for","quick work","long programs"],["Commands","one by one","all together"],["Run","Enter","F5"],["Save?","no","yes"]].map(r=>`<tr><th>${bi(r[0])}</th><td>${bi(r[1])}</td><td>${bi(r[2])}</td></tr>`).join("")}</tbody></table><div>${MODE.map(pick).join("")}</div>`,ans:["No. The arrows are only in interactive mode."]},
quickStep(E3,"Sau câu 3, nhắc lại: chưa lưu thì IDLE sẽ yêu cầu lưu trước khi chạy.")])}
${nb("soan-thao")}`},

{id:"lenh",nav:"3. First commands",p:2,min:15,c:"",html:`
<h2>3. Numbers, text and print</h2>
${steps([
{k:"Explain",m:4,src:"Hoạt động 3 trong sách, trang 88",say:["Type 5. It is a whole number, an integer.","Type 2.6. It has a point. It is a float.","Type hello world with quotes. It is a string."],act:"Bấm lần lượt ba nút đầu, ô Python ghi luôn tên kiểu dữ liệu. Chốt: Python tự nhận ra kiểu dữ liệu. Integer là số nguyên, float là số thực, string là xâu kí tự. Xâu đặt trong nháy đơn hay nháy kép đều được.",x:shellBox("sh2",["5","2.6",'"hello world!"',"print(12)",'print("3 + 7 =", 3 + 7)'])},
{k:"Task",m:3,src:"Câu hỏi 1 mục 3 trong sách, trang 89",say:["What data type is it? Show one, two or three fingers."],act:"Một ngón là integer, hai ngón là float, ba ngón là string. Dạng bài giống sách, số liệu được đổi lại. Gõ thử từng dòng vào ô Python ở trên để kiểm tra. Lưu ý phép chia bằng một dấu gạch chéo luôn cho số thực.",x:`<div>${TYPE.map(pick).join("")}</div>`},
{k:"Explain",m:3,say:["The print command shows things on the screen.","Use quotes for text. Use a comma between two things."],act:"Bấm hai nút cuối ở ô Python. Phần trong nháy được in nguyên văn, phần ngoài nháy được tính rồi mới in. Giữa hai giá trị, Python tự thêm một dấu cách.",x:`<div class="two"><div class="box"><h3>One thing</h3>${ph("One thing")}${code(">>> print(12)\n12")}</div><div class="box"><h3>Two things</h3>${ph("Two things")}${code('>>> print("3 + 7 =", 3 + 7)\n3 + 7 = 10')}</div></div>`},
{k:"Task",m:2,src:"Câu hỏi 2 mục 3 trong sách, trang 89",say:["Work with your partner. What is the answer?"],act:"Nhân chia trước, cộng trừ sau: 13 + 15 − 6 = 22. Vì có phép chia nên Python hiện 22.0, là số thực.",x:`${code("13 + 10*3/2 - 3*2")}<div class="row chips"><button data-cmd="sh2" data-t="13 + 10*3/2 - 3*2">Ask Python</button></div>`,ans:["It is 22.","Python says 22.0. It is a float."]},
quickStep(E4,"Hai câu cuối chỉ khác nhau ở dấu nháy. Cho học sinh so sánh kĩ.")])}
${nb("lenh")}`},

{id:"luyen-tap",nav:"Practice",p:2,min:11,c:"yel",html:`
<div class="hd"><h2>Practice</h2><p class="m" id="score" aria-live="polite"></p></div>
${steps([
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 90",say:["Write four Python commands. Then find the answers."],act:"Đề trong sách viết phép nhân bằng dấu ×, học sinh phải đổi thành dấu sao. Đáp án: 23, 13, 14 và 4.566666666666666. Phân số không gõ được nên viết bằng dấu gạch chéo. Gõ thử vào ô Python ở trên.",x:`<div class="tt math">${["a) 10 + 13","b) 20 − 7","c) 3 × 10 − 16","d) 12/5 + 13/6"].map(x=>`<span>${x}</span>`).join("")}</div>${shellBox("sh3",[])}`,ans:["Three star ten minus sixteen. The answer is fourteen."]},
{k:"Task",m:3,src:"Luyện tập, câu 2 trong sách, trang 90",say:["Python is angry! Find the two mistakes."],act:"Hai lỗi cùng dạng với câu 2 trong sách: lệnh đầu có hai phép toán đứng cạnh nhau, lệnh sau mở bằng nháy kép nhưng đóng bằng nháy đơn. Bấm để xem Python báo gì, rồi cho học sinh lên sửa.",x:`<div class="row chips">${["3 + * 5","print(\"Nguyễn Việt Anh')"].map(x=>`<button data-cmd="sh3" data-t="${at(x)}"><code>${x}</code></button>`).join("")}</div>`,ans:["Two signs are together.","The two quotes are different."]},
{k:"Task",m:3,src:"Luyện tập, câu 3 trong sách, trang 90",say:["Use print. Show these two lines on the screen."],act:"Đáp án: <code>print(\"1 x 3 x 5 x 7 =\", 1*3*5*7)</code> và <code>print(\"Bạn Hoa năm nay 16 tuổi.\")</code>. Phép nhân để ngoài nháy thì Python mới tính.",x:code("1 x 3 x 5 x 7 = 105\nBạn Hoa năm nay 16 tuổi.")},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài phân loại. Quay lại những câu nhiều em làm sai và cho các em giải thích cho nhau.",ans:["Question 4 was hard. Can you help me?"]}])}
<div class="row"><button id="redo">Làm lại từ đầu</button></div>
${nb("luyen-tap")}`},

{id:"tong-ket",nav:"Homework",p:2,min:5,c:"",html:`
<h2>Before you go</h2>
${steps([
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ language, Python.",x:`<div class="three">${["Python is a ___ language.","Script mode is good for ___.","The print command shows ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`).join("")}</div>`},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 90",say:["Write the homework, please.","Great work today. See you next time!"],act:`Câu 1: xâu đặt trong ba dấu nháy kép được xuống dòng, khi in vẫn giữ nguyên các dòng (xem nút “Three quotes” ở phần 2b). Câu 2: học sinh chỉ cần dùng nhiều lệnh print, vòng lặp sẽ học sau. Gợi ý lời giải với bảng nhân 2:${code(TABLE)}`,ans:["Three quotes keep my two lines.","My program shows the table of two."]}])}
${nb("tong-ket")}`},

{id:"vo-ghi",nav:"Notebook",min:0,c:"yel",html:`
<h2>Your notebook for Lesson 16</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(Object.values(NB).flat())}`}
],
init(){
 $("#plan").innerHTML=plan("bai-16",1)+plan("bai-16",2);
 game(GAME16);
 // Cửa sổ gõ lệnh: kết quả kèm tên kiểu dữ liệu, mũi tên lên xuống gọi lại lệnh cũ
 const sh={};
 const enter=(id,t)=>{const s=sh[id],log=$(`#${id}-log`),r=PY.shell(t);
  if(t.trim()){s.old.push(t);s.at=s.old.length}
  if(r.quit){log.innerHTML=`<p class="pt">Bye bye! Python is ready again.</p>`;return}
  log.insertAdjacentHTML("beforeend",`<div><p class="pc">&gt;&gt;&gt; ${esc(t)}</p>${r.out.map((o,i)=>`<p>${esc(o)}${KIND[r.type]&&i==r.out.length-1?`<i>${KIND[r.type]}</i>`:""}</p>`).join("")}${r.err?`<p class="pe">${esc(r.err)}</p>`:""}</div>`);log.scrollTop=log.scrollHeight};
 ["sh1","sh2","sh3"].forEach(id=>{const el=$("#"+id);sh[id]={old:[],at:0};el.value="";
  const go=()=>{enter(id,el.value);el.value=""};
  el.onkeydown=e=>{const s=sh[id];if(e.key=="Enter"&&!e.isComposing){e.preventDefault();go()}else if(e.key=="ArrowUp"||e.key=="ArrowDown"){e.preventDefault();s.at=Math.min(s.old.length,Math.max(0,s.at+(e.key=="ArrowUp"?-1:1)));el.value=s.old[s.at]||""}};
  $(`[data-enter="${id}"]`).onclick=()=>{go();el.focus({preventScroll:true})}});
 $$("[data-cmd]").forEach(b=>b.onclick=()=>enter(b.dataset.cmd,b.dataset.t));
 // Cửa sổ soạn thảo
 const ed=$("#ed"),run=()=>{const r=PY.file(ed.value);$("#edout").innerHTML=r.out.length||r.err?r.out.map(o=>`<p>${esc(o)||"&nbsp;"}</p>`).join("")+(r.err?`<p class="pe">${esc(r.err)}</p>`:""):`<p class="pt">Nothing to show. Use print.</p>`};
 $("#edrun").onclick=run;ed.onkeydown=e=>{if(e.key=="F5"){e.preventDefault();run()}};
 $$("[data-ed]").forEach(b=>b.onclick=()=>{ed.value=EDIT[b.dataset.ed][1];run()});
 scoring([...E1,...E2,...E3,...E4,...TYPE,...MODE].map(x=>x.id));
}};
}
