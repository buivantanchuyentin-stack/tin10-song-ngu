{
const WHICH=CHOOSE("21a",["for","while"],[["Run 20 laps.",0,"We know the number: 20."],["Run until you are tired.",1,"We do not know how many laps."],["Do 5 math exercises.",0,"We know the number: 5."],["Do exercises until lunch.",1,"We do not know how many."],["Carry 15 buckets of water.",0,"We know the number: 15."],["Carry water until the tank is full.",1,"We stop when it is full."]]);
const INF=CHOOSE("21b",["It stops","It never stops"],[["`while k < 5: k = k + 1",0,"k goes up. Then k < 5 is False.","k is 0 at the start."],["`while k < 5: k = k - 1",1,"k goes down. It is always less than 5.","k is 0 at the start."],["`while True: print(k)",1,"True is always true. There is no break."],["`while k > 5: k = k + 1",0,"k is 0 at the start. The block never runs."]]);
const STR=CHOOSE("21c",["Sequential","Branching","Loop"],[["Wake up. Brush your teeth. Go to school.",0,"One step, then the next step."],["If it rains, take a raincoat.",1,"We choose one way."],["Wash the dishes until they are all clean.",2,"We do it again and again."],["Get a. Get b. Show a + b.",0,"The lines run from top to bottom."],["Is n even? Say even. Else, say odd.",1,"Only one block runs."]]);
const E1=quizSet("21e",[
["When do we use while?",["We know the number of turns.","We do not know the number of turns.","We want to add two numbers.","We want to write a name."],1,"We only know when to stop."],
["When does Python check the condition?",["Before each turn","After the program","Only one time","Never"],0,"True: do it. False: stop."],
["The condition is false at the start. How many turns?",["One","Two","Zero","It never stops."],2,"The block never runs."],
["What is at the end of the while line?",["a star","a point","a comma","a colon"],3,"It is the same as if and for."],
["k is 1. The loop is: while k < 6. Each turn, k goes up by 2. How many turns?",["2","3","5","6"],1,"k is 1, 3, 5. Then k is 7. Stop."]]);
const E2=quizSet("21f",[
["What is an infinite loop?",["A loop with one turn","A loop with a for","A loop that never stops","A loop with no block"],2,"Its condition is always true."],
["What does break do?",["It stops the loop now.","It stops for one minute.","It skips one turn.","It closes Python."],0,"Python goes to the line after the loop."],
["Your program never stops. What can you do?",["Press Enter.","Type stop.","Wait.","Press Ctrl and C."],3,"Then fix the program."],
["We forget to change k in the loop. What can happen?",["It runs one time.","It never stops.","It is faster.","Nothing"],1,"The condition does not change."],
["In while True, how can we stop?",["Use break.","Use else.","Use print.","Use int."],0,"Break gets us out of the loop."]]);
const E3=quizSet("21g",[
["How many basic structures are there?",["Two","Four","Five","Three"],3,"Sequential, branching and loop."],
["The lines run from top to bottom. What is it?",["Loop","Sequential structure","Branching structure","Break"],1,"One line, then the next line."],
["The if statement makes a ___.",["branching structure","loop structure","sequential structure","number"],0,"It chooses one way."],
["For and while make a ___.",["branching structure","string","loop structure","sequential structure"],2,"They do a block again and again."],
["Which program can we make with these structures?",["Only games","Only math programs","No program","Any program"],3,"All programs use these three."]]);
const E4=quizSet("21h",[
["n is 3. The loop is: while n > 0. Each turn, n goes down by 1. How many turns?",["0","2","3","4"],2,"n is 3, 2, 1. Then n is 0. Stop."],
["Get numbers until we type 0. Which loop is good?",["for","while","if","print"],1,"We do not know how many numbers."],
["Which line shows the letter A?",["<code>print(chr(65))</code>","<code>print(65)</code>","<code>print(A)</code>","<code>chr(A)</code>"],0,"Number 65 is the letter A."],
["S starts at 0. When do we print the sum only one time?",["Before the loop","In the loop","In an if block","After the loop"],3,"Print is on the left, under the loop."],
["A while loop can do the job of a for loop.",["False","Only with break","True","Only with if"],2,"We change the variable by hand."]]);
const SMALL='k = 1\nwhile k < 12:\n    print(k)\n    k = k + 3';
const BK1='S = 0\nk = 1\nwhile k < 100:\n    S = S + k\n    k = k + 7\nprint(S)';
const BK2='S = 0\nk = 1\nwhile k * k < 100:\n    S = S + k * k\n    k = k + 1\nprint(S)';
const EVEN='S = 0\nk = 2\nwhile k <= 100:\n    S = S + k\n    k = k + 2\nprint(S)';
const NV1='k = 1\nwhile k <= 100:\n    print(k, end=" ")\n    k = k + 1';
const NV2='k = 65\ni = 1\nwhile k <= 90:\n    print(chr(k), end=" ")\n    if i % 10 == 0:\n        print()\n    k = k + 1\n    i = i + 1';
const LT1='k = 1\nwhile k + 3 < 100:\n    k = k + 3\nprint(k)';
const LT2='k = 0\ncount = 0\nwhile k < 100:\n    if k % 5 == 0 or k % 3 == 1:\n        count = count + 1\n    k = k + 1\nprint(count)';
const VD='k = 1\nwhile k <= 100:\n    print(k, end=" ")\n    if k % 10 == 0:\n        print()\n    k = k + 1';

progLesson({n:21,title:"The while loop statement",name:"the while loop",
goals:["<b>Use</b> while when you do not know how many times.","<b>Stop</b> a loop at the right time.","<b>Name</b> three basic structures."],
room:"Ô Python trên trang tự dừng khi gặp vòng lặp vô hạn và báo cho học sinh biết, nên cứ cho các em thử. Với Python trên máy, nhấn Ctrl và C để dừng.",
game:{o:GAME21,goal:"Stop at the right time!",say:["The cat is hungry. The robot gives fish.","The robot must stop at the right time.","I want, I get. Are they the same?","Which card is right? One, two, three, say it!","Why did the robot stop? The condition was false.","In Python, we use the word while."],
act:"Mục đích: học sinh thấy vòng lặp chạy khi điều kiện còn đúng, và phải có dòng làm điều kiện thay đổi. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Hàng “I want” và hàng “I get” phải giống nhau. Thẻ sai có khi làm người máy lặp mãi, cứ để học sinh thấy điều đó. Đáp án: 1. <code>fish &lt; 5</code>; 2. <code>fish = fish + 1</code>; 3. <code>k = k + 2</code>; 4. <code>n &gt; 0</code>; 5. <code>break</code>; 6. Eat until you are full."},
words:[
["While loop statement","/waɪl luːp ˈsteɪtmənt/","oai-l lu-p X-TÂY-t-mần-t","This is a while loop statement."],
["Loop condition","/luːp kənˈdɪʃn/","lu-p cần-ĐI-shần","Is the loop condition true?"],
["Infinite loop","/ˈɪnfɪnət luːp/","IN-phi-nịt lu-p","An infinite loop never stops."],
["Break statement","/breɪk ˈsteɪtmənt/","b-rây-k X-TÂY-t-mần-t","The break statement stops the loop."],
["Sequential structure","/sɪˈkwenʃl ˈstrʌktʃə(r)/","xi-QUEN-shồ X-T-RĂC-chờ","One line, then the next: a sequential structure."],
["Branching structure","/ˈbrɑːntʃɪŋ ˈstrʌktʃə(r)/","B-RAN-ching X-T-RĂC-chờ","If makes a branching structure."],
["Loop structure","/luːp ˈstrʌktʃə(r)/","lu-p X-T-RĂC-chờ","For and while make a loop structure."]],page:"106, 107",
ask:{say:["The robot stopped. Why did it stop?"],act:"Dẫn từ trò chơi vào bài. Nhắc lại Bài 20: vòng lặp for chạy với số lần biết trước.",ans:["The cat had 5 fish.","The condition was false."]},
speak:"Infinite nhấn âm đầu, đừng đọc thành in-FAI-nai. Structure có cụm phụ âm str-, cho học sinh đọc chậm.",
parts:[
{id:"while",nav:"1. The while loop",p:1,min:15,h:"1. While it is true, do it again",steps:[
{k:"Ask",m:2,src:"Khởi động trong sách, trang 108",say:["For or while? Do we know how many times?"],act:"Sách cho hai cột: cột A đã biết số lần (chạy 20 vòng, làm 5 bài, xách 15 xô nước), cột B chưa biết số lần (chạy, làm bài đến một lúc nào đó, xách nước đến khi đầy bể). Biết trước số lần thì dùng for, chưa biết thì dùng while.",x:PICKS(WHICH)},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 108",say:["First, Python checks the condition.","True: do the block, then check again.","False: stop the loop."],act:"Bấm Next từng lượt, chỉ vào cột điều kiện. Hỏi: “Is k less than 12?”. Khi k = 13 điều kiện sai, vòng lặp dừng. Python luôn kiểm tra điều kiện trước, nên khối lệnh có thể không chạy lần nào.",x:COLS("two",BOX("The syntax","A colon. Then indent the block.",CODE("while <condition>:\n    <block>")),BOX("Remember","Something must change in the block.",CODE("k = k + 3")))+loopBox("lb21",SMALL,[["k",0]],"k < 12"),ans:["1, 4, 7, 10. Then it stops."]},
{k:"Task",m:3,src:"Hoạt động 1 trong sách, trang 108",say:["The book program adds 1 + 8 + 15 + …","The numbers are less than 100. Run it!"],act:"Ví dụ mở đầu của sách cho S = 750. Ví dụ 1 của sách cộng các số k × k nhỏ hơn 100, cho 285. Mở từng chương trình, cho học sinh chỉ ra điều kiện và dòng làm k thay đổi.",x:editBox("ed21a",[["Book program",BK1],["Square numbers",BK2],["Empty",""]],"sum.py"),ans:["The sum is 750.","The line k = k + 7 changes k."]},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 109",say:["Now find 2 + 4 + 6 + … + 100.","Where do we start? How does k change?"],act:"Cho học sinh sửa chương trình trên trong 2 phút rồi bấm Answer. Đáp án: 2550.",x:editBox("ed21b",[["Start here",BK1],["Answer",EVEN]],"even.py"),ans:["Start at 2. Add 2 each turn. The sum is 2550."]},
quickStep(E1,"Câu 5: viết lên bảng các giá trị 1, 3, 5, 7 của k.")],
nb:["# 1. The while loop","We do not know the number of turns. So we use while.","`while <condition>:","`    <block>","Python checks the condition before each turn. True: do the block. False: stop."]},
{id:"vo-han",nav:"2. Infinite loop, break",p:1,min:13,h:"2. Stop! Infinite loop and break",steps:[
{k:"Explain",m:4,src:"Phiếu của Bộ, trang 106, 109",say:["The condition is always true. The loop never stops.","We call it an infinite loop.","Press Ctrl and C to stop it."],act:"Bấm Infinite loop: ô Python trên trang chạy một lúc rồi tự dừng và báo. Hỏi: “What is missing?”, rồi bấm Fixed.",x:editBox("ed21c",[["Infinite loop",'k = 1\nwhile k < 4:\n    print("Hello")'],["Fixed",'k = 1\nwhile k < 4:\n    print("Hello")\n    k = k + 1']],"loop.py"),ans:["k is always 1. We forgot to change it."]},
{k:"Task",m:3,say:["k is 0 at the start. Does the loop stop?"],act:"Dòng 4: điều kiện sai ngay từ đầu nên khối lệnh không chạy lần nào, vòng lặp kết thúc ngay.",x:PICKS(INF)},
{k:"Explain",m:3,src:"Phiếu của Bộ, trang 106, 109",say:["Break means: get out of the loop now.","It stops all the turns, not only one."],act:"Chạy chương trình, cho học sinh gõ vài từ rồi gõ stop. Dòng print cuối nằm ngoài vòng lặp nên chỉ chạy sau break.",x:editBox("ed21d",[["Say stop",'while True:\n    word = input("Say something: ")\n    if word == "stop":\n        break\n    print("You said", word)\nprint("Bye bye!")']],"talk.py"),ans:["I type stop. It says bye bye."]},
quickStep(E2,"Câu 2: break dừng hẳn vòng lặp, không phải bỏ qua một lượt.")],
nb:["# 2. Infinite loop and break","An infinite loop never stops. Its condition is always true.","So we must change something in the block.","`break → stop the loop now"]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. When do we use while?","What does break do?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["We do not know how many times.","It stops the loop now."]},
{k:"Homework",m:2,say:["Write a program. Count down from 10 to 1. Then say Go!"],act:"Học sinh làm trên máy hoặc viết vào vở, giống nhiệm vụ 4 của trò chơi.",x:CODE('n = 10\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Go!")')}]},
{id:"cau-truc",nav:"3. Three structures",p:2,min:13,h:"3. Three basic structures",steps:[
backStep("the while loop"),
{k:"Check",m:1,say:["Read your homework. What is your condition?"],act:"Gọi một em đọc dòng while của mình.",ans:["n is greater than 0."]},
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 109",say:["All programs use three basic structures.","Sequential: one line, then the next.","Branching: choose one way. Loop: do it again."],act:"Đây là ba cấu trúc lập trình cơ bản. Vẽ ba hình lên bảng: một mũi tên thẳng, một đường rẽ hai nhánh, một mũi tên quay vòng.",x:COLS("three",BOX("Sequential","From top to bottom.",CODE("a = 5\nb = 3\nprint(a + b)")),BOX("Branching","Choose one way.",CODE('if a > b:\n    print("a")\nelse:\n    print("b")')),BOX("Loop","Do it again and again.",CODE("while a > 0:\n    print(a)\n    a = a - 1")))},
{k:"Task",m:4,say:["Which structure is it? Show it with your hands!"],act:"Quy ước động tác: tay chỉ thẳng xuống là sequential, hai tay tách ra là branching, vẽ vòng tròn là loop.",x:PICKS(STR)},
quickStep(E3,"Sau câu cuối, hỏi thêm: “Which structure do you like?”.")],
nb:["# 3. Three basic structures","Sequential: the lines run from top to bottom.","Branching: if, elif, else. Choose one way.","Loop: for, while. Do it again and again."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 1 trong sách, trang 110",say:["Show the numbers from 1 to 100 on one line."],act:"Cho học sinh tự viết 3 phút rồi bấm 1 to 100 để so sánh. Nhắc lại end=\" \" đã học ở Bài 18.",x:editBox("ed21e",[["Empty",""],["1 to 100",NV1]],"numbers.py"),ans:["Start at 1. Add 1 each turn. Stop after 100."]},
{k:"Task",m:7,src:"Thực hành, nhiệm vụ 2 trong sách, trang 110",say:["Show the letters from A to Z in three lines.","The first two lines have 10 letters.","Number 65 is A. Number 90 is Z."],act:"Lệnh chr(k) cho kí tự có mã k. Biến i đếm số chữ đã in, cứ đủ 10 chữ thì print() để xuống dòng. Kết quả: hai dòng đầu 10 chữ, dòng cuối 6 chữ.",x:shellBox("m1",["chr(65)","chr(90)"])+editBox("ed21f",[["Empty",""],["A to Z",NV2]],"letters.py"),ans:["We use chr to get a letter.","After 10 letters, go to a new line."]},
{k:"Ask",m:2,say:["Can we use for here? Tell your friend."],act:"Đáp án: được, vì đã biết trước số lần: 100 số, 26 chữ. Sách dùng while để luyện tập.",ans:["Yes. We know the numbers: 100 and 26."]}],
nb:["# 4. Practice programs","Start: give k a value. Check: while. Change: k in each turn.","`chr(65) → 'A'","After 10 things, go to a new line:","`if i % 10 == 0:","`    print()"]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 110",say:["Look: 1, 4, 7, 10, … Add 3 each time.","Find the biggest number less than 100."],act:"Đáp án: 97. Vòng lặp tiếp tục khi số kế tiếp k + 3 vẫn nhỏ hơn 100.",x:editBox("ed21g",[["Empty",""],["Answer",LT1]],"biggest.py"),ans:["It is 97. The next number is 100."]},
{k:"Task",m:5,src:"Luyện tập, câu 2 trong sách, trang 110",say:["Look at the numbers from 0 to 99.","Count k when k % 5 is 0, or k % 3 is 1."],act:"Đề của sách: trong 100 số tự nhiên đầu tiên, đếm các số chia hết cho 5 hoặc chia 3 dư 1. Đáp án: 47, tính cả số 0.",x:editBox("ed21h",[["Empty",""],["Answer",LT2]],"count.py"),ans:["The answer is 47."]},
quickStep(E4,"Câu 1: viết các giá trị của n lên bảng."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và ba bài chọn đáp án."}],
nb:["# Practice","The biggest number less than 100:","`while k + 3 < 100:","`    k = k + 3","Count: use a loop, an if and count = count + 1."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ infinite, structure.",x:COLS("three",...["While the condition is ___, do it again.","An infinite loop never ___.","The three structures are ___, ___ and ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng trong sách, trang 110",say:["Write the homework, please.","You can write good programs now. Well done!"],act:`In các số từ 1 đến 100 thành 10 hàng, mỗi hàng 10 số. Đủ 10 số thì xuống dòng.${CODE(VD)}`}],
nb:["# Homework","Show the numbers from 1 to 100. Make 10 lines. Put 10 numbers in each line."]}],
score:[...E1,...E2,...E3,...E4,...WHICH,...INF,...STR]});
}
