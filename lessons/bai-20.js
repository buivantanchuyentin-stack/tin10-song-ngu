{
const RNG=CHOOSE("20a",["0, 1, 2, 3, 4","1, 2, 3, 4","0, 1","Nothing"],[["`range(5)",0,"It starts at 0. It stops before 5."],["`range(2)",2,"Two numbers: 0 and 1."],["`range(1, 5)",1,"It starts at 1. It stops before 5."],["`range(5, 1)",3,"5 is already after 1."]]);
const MAKE=CHOOSE("20b",["<code>range(1, 51)</code>","<code>range(5, 11)</code>","<code>range(2)</code>","<code>range(10, 11)</code>"],[["1, 2, 3, …, 50",0,"We want 50. So we write 51."],["5, 6, 7, 8, 9, 10",1,"We want 10. So we write 11."],["0, 1",2,"It starts at 0."],["10",3,"Only one number: 10."]]);
const ORDER=CHOOSE("20c",["Line 1","Line 2","Line 3","Line 4"],[["`print(k, end=\" \")",3,"This is the last line. It is in the if block."],["`n = int(input(\"n = \"))",0,"First, get n."],["`if n % k == 0:",2,"It is in the for block. It checks k."],["`for k in range(1, n + 1):",1,"Then try each k from 1 to n."]]);
const E1=quizSet("20e",[
["When do we use for?",["We know the number of turns.","We want to ask a question.","We have only one command.","We close the program."],0,"Example: say hello 10 times."],
["What is at the end of the for line?",["a comma","a point","a star","a colon"],3,"Then we indent the block."],
["<code>for i in range(4): print(\"Hi\")</code> How many Hi?",["3","4","5","1"],1,"Range of 4 has four numbers.","How many Hi?"],
["In <code>for k in range(9):</code> what is k?",["the end value","a string","the loop variable","a condition"],2,"It changes in each turn.","What is k?"],
["Where are the commands of the loop?",["In the indented block","Above the for line","In the quotes","In another file"],0,"We use 4 spaces."]]);
const E2=quizSet("20f",[
["What is the first number of range(8)?",["1","0","8","7"],1,"We do not write a start. So it is 0."],
["What is the last number of range(8)?",["8","9","0","7"],3,"It stops before 8."],
["How many numbers are in range(3, 10)?",["7","10","3","6"],0,"3, 4, 5, 6, 7, 8, 9."],
["We want 1 to 20. Which one is right?",["<code>range(20)</code>","<code>range(1, 20)</code>","<code>range(1, 21)</code>","<code>range(20, 1)</code>"],2,"We want 20. So we write 21."],
["What is in range(4, 4)?",["Only 4","No numbers","0 to 4","An error"],1,"It stops before 4. So it is empty."]]);
const E3=quizSet("20g",[
["We want to add numbers. What is S at the start?",["1","10","0","n"],2,"Nothing is in S yet."],
["We want to count. Which line is right?",["<code>count = count + 1</code>","<code>count = 1</code>","<code>count + 1</code>","<code>count = k</code>"],0,"One more each time."],
["Which condition means: k is a divisor of n?",["<code>k % n == 0</code>","<code>n / k</code>","<code>n // k == 0</code>","<code>n % k == 0</code>"],3,"Nothing is left."],
["<code>print(S)</code> is after the loop. How many times does it run?",["n times","One time","No times","Two times"],1,"It is not in the block."],
["An if is in a for. How many spaces before print in the if block?",["0","4","8","2"],2,"4 for the loop and 4 for the if."]]);
const E4=quizSet("20h",[
["What is the sum of the numbers in range(5)?",["10","15","5","4"],0,"0 + 1 + 2 + 3 + 4 = 10"],
["How many even numbers are in range(10)?",["4","5","10","6"],1,"0, 2, 4, 6, 8."],
["Which numbers are the divisors of 6?",["1, 6","2, 3","0, 1, 2, 3, 6","1, 2, 3, 6"],3,"6 ÷ 1, 6 ÷ 2, 6 ÷ 3, 6 ÷ 6."],
["What does <code>end=\" \"</code> do?",["It ends the program.","It deletes the space.","It keeps us on the same line.","It stops the loop."],2,"Python puts a space, not a new line.","What does the word end do in print?"],
["<code>for c in \"CAT\":</code> How many turns?",["3","1","4","0"],0,"One turn for each letter.","How many turns?"]]);
const SUM='S = 0\nfor k in range(5):\n    S = S + k\nprint(S)';
const NV1='n = int(input("Enter n: "))\nfor k in range(1, n + 1):\n    if n % k == 0:\n        print(k, end=" ")';
const NV2='n = int(input("Enter n: "))\ncount = 0\nfor k in range(1, n):\n    if n % k == 0:\n        count = count + 1\nprint("Number of proper divisors:", count)';
const LT1='n = int(input("n = "))\ns = 0\nfor k in range(n + 1):\n    s = s + k\nprint(s * s)';
const LT2='n = int(input("n = "))\nP = 1\nfor k in range(1, n + 1):\n    P = P * k\nprint(P)';
const VD1='n = int(input("n = "))\nS = 0\nfor k in range(1, n + 1):\n    S = S + 1 / k\nprint(S)';
const VD2='n = int(input("n = "))\nS = 0\nfor k in range(1, n + 1):\n    S = S + k ** 3\nprint(S)';

progLesson({n:20,title:"The for loop statement",name:"the for loop",
goals:["<b>Use</b> for to do a thing many times.","<b>Use</b> range to make numbers.","<b>Find</b> a sum and count with a loop."],
room:"Bảng theo dõi vòng lặp trên trang mở từng lượt khi bấm Next, dùng để cả lớp đoán trước giá trị của biến.",
game:{o:GAME20,goal:"Fish in the bowls!",say:["The cat has many friends. They are hungry!","The robot puts one fish in each bowl.","It does the same thing again and again.","Which card is right? One, two, three, say it!","Did we write the command many times? No, one time!","In Python, we call this a loop."],
act:"Mục đích: học sinh thấy viết một lần mà máy làm nhiều lần, và range dừng trước số cuối. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Trước khi bấm, hỏi “Which bowls have fish?” để cả đội đoán. Đáp án: 1. <code>range(5)</code>; 2. <code>range(1, 6)</code>; 3. <code>range(3, 9)</code>; 4. chương trình có đủ dấu hai chấm, thụt lề và range(3); 5. <code>S = S + i</code>; 6. <code>i % 2 == 0</code>."},
words:[
["Loop statement","/luːp ˈsteɪtmənt/","lu-p X-TÂY-t-mần-t","For is a loop statement."],
["Iteration","/ˌɪtəˈreɪʃn/","i-tơ-RÂY-shần","One turn of the loop is an iteration."],
["Sequence","/ˈsiːkwəns/","XI-quần-x","0, 1, 2, 3 is a sequence."],
["Range","/reɪndʒ/","rây-n-j","The command range(3) gives 0, 1, 2."],
["Loop variable","/luːp ˈveəriəbl/","lu-p VE-ri-ơ-bồ","The loop variable changes in each turn."],
["Start value","/stɑːt ˈvæljuː/","x-ta-t VE-liu","The start value is 1."],
["End value","/end ˈvæljuː/","en-đ VE-liu","It stops before the end value."]],page:"102, 103",
ask:{say:["The robot said Meow 3 times. How many print lines did we write?"],act:"Đáp án: chỉ một dòng. Đây là ý chính của vòng lặp. Hỏi tiếp tình huống trong sách, trang 105: nhập tên 30 học sinh thì phải lặp mấy lần?",ans:["Only one line.","30 students. So 30 times."]},
speak:"Range đọc /reɪndʒ/, âm cuối bật nhẹ. Iteration nhấn vào -ra-.",
parts:[
{id:"lap",nav:"1. The for loop",p:1,min:15,h:"1. Do it many times",steps:[
{k:"Ask",m:2,src:"Khởi động trong sách, trang 105",say:["We count the multiples of 3 from 1 to 50.","How many numbers do we check?"],act:"Đáp án: 50 lần. Chốt ý: biết trước số lần lặp thì dùng for. Multiple of 3 là số chia hết cho 3.",ans:["We check 50 numbers.","We do the same thing 50 times."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 105",say:["S starts at 0. Each turn, k is a new number.","We add k to S.","Guess S. Then press Next!"],act:"Bấm Next từng lượt, học sinh nói giá trị mới của S. Ví dụ của sách dùng range(10) và cho S = 45, ở đây rút còn range(5) để kịp theo dõi, S = 10. Dòng print(S) không thụt vào nên chỉ chạy một lần, sau khi lặp xong.",x:loopBox("lb20",SUM,[["k",0],["S",1]]),ans:["0, 1, 3, 6, 10.","The answer is 10."]},
{k:"Do",m:3,say:["Five students, stand in a line, please.","I say: for k in range 5. You say your number and clap!"],act:"Năm em đứng thành hàng, đánh số từ 0 đến 4. Mỗi em nói số của mình và vỗ tay một cái, em cuối nói “Stop!”. Hỏi: “Who says 5?” Không ai cả, vì range(5) dừng trước 5.",ans:["Zero! One! Two! Three! Four! Stop!"]},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 106",say:["Run the book program. What is S?","Then change it: find 1 + 2 + … + 100."],act:"range(10) cho S = 45. Muốn cộng đến 100 thì đổi thành range(101) hoặc range(1, 101), S = 5050. Câu hỏi của sách: với range(n + 1), S có bằng 1 + 2 + … + n không? Đáp án: có, cộng thêm số 0 không làm thay đổi tổng.",x:editBox("ed20a",[["Book example","S = 0\nfor k in range(10):\n    S = S + k\nprint(S)"],["Empty",""]],"sum.py"),ans:["S is 45.","I write 101. S is 5050."]},
quickStep(E1,"Câu 3: nhấn mạnh range(4) có 4 số nhưng không có số 4.")],
nb:["# 1. The for loop","We know the number of turns. So we use for.","`for <variable> in range(n):","`    <block>","The variable is 0, 1, 2, … It stops before n.","Remember: a colon and 4 spaces."]},
{id:"range",nav:"2. Range",p:1,min:13,h:"2. The range command",steps:[
{k:"Explain",m:3,src:"Hoạt động 2 trong sách, trang 106",say:["Range makes a sequence of integers.","It starts at the start value.","It stops before the end value!"],act:"Nói mẫu câu: “It starts at 3. It stops before 10.” và cho học sinh đọc lại nhiều lần. Ví dụ của sách: range(3, 10) cho 3 đến 9, range(0, 15) cho 0 đến 14.",x:COLS("two",BOX("One number","It starts at 0.",CODE("range(5)\n→ 0, 1, 2, 3, 4")),BOX("Two numbers","It starts at 3. It stops before 10.",CODE("range(3, 10)\n→ 3, 4, 5, 6, 7, 8, 9")))},
{k:"Task",m:4,src:"Câu hỏi mục 2 trong sách, trang 107",say:["Which range makes these numbers?"],act:"Bốn dãy số của sách. Mẹo cho học sinh: muốn có số cuối là 50 thì viết 51.",x:PICKS(MAKE)},
{k:"Task",m:3,say:["What numbers do we get? Guess, then ask Python."],act:"Trong ô Python, gõ range(5) một mình thì không thấy các số, phải dùng vòng for để in ra.",x:PICKS(RNG)+shellBox("k1",['for i in range(1, 5):\n    print(i, end=" ")','for i in range(5, 12):\n    print(i, end=" ")'])},
quickStep(E2,"Câu 3: số lượng số bằng số cuối trừ số đầu, 10 − 3 = 7.")],
nb:["# 2. Range","`range(n) → 0, 1, …, n - 1","`range(a, b) → a, a + 1, …, b - 1","It starts at a. It stops before b."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. When do we use for?","Say the numbers in range(2, 6)."],act:"Mời hai em chưa phát biểu trả lời.",ans:["We know the number of turns.","2, 3, 4, 5."]},
{k:"Homework",m:2,say:["Write a program. Show your name 5 times."],act:"Học sinh làm trên máy hoặc viết vào vở. Em nào nhanh thì in thêm số thứ tự ở mỗi dòng.",x:CODE('for i in range(5):\n    print(i + 1, "My name is Cat")')}]},
{id:"vi-du",nav:"3. For and if",p:2,min:13,h:"3. A loop with an if",steps:[
backStep("the for loop"),
{k:"Check",m:1,say:["Read your homework. Which range did you use?"],act:"Gọi một em đọc dòng for của mình.",ans:["I used range(5)."]},
{k:"Explain",m:4,src:"Ví dụ trong mục 1 của sách, trang 106",say:["The loop looks at each number.","The if chooses the right ones.","Add them, or count them."],act:"Hai ví dụ của sách: tổng các số chẵn nhỏ hơn 10 bằng 20; có 7 bội của 3 nhỏ hơn 20, tính cả số 0. Chỉ rõ hai mức thụt lề: 4 dấu cách cho for, thêm 4 dấu cách cho if.",x:COLS("two",BOX("Add","Find the sum of the even numbers.",CODE("S = 0\nfor k in range(10):\n    if k % 2 == 0:\n        S = S + k\nprint(S)   → 20")),BOX("Count","How many multiples of 3?",CODE("C = 0\nfor k in range(20):\n    if k % 3 == 0:\n        C = C + 1\nprint(C)   → 7")))},
{k:"Task",m:4,src:"Kế hoạch bài dạy của Bộ, chương 6",say:["This program finds the divisors of n.","The four lines are mixed up. Put them in order!"],act:"Viết bốn dòng lên bốn tờ giấy và cho bốn em cầm, cả lớp xếp lại đúng thứ tự. Mẫu câu: “If n % k is 0, then k is a divisor of n.” Divisor là ước của một số.",x:PICKS(ORDER),ans:["First, get n. Then the for line.","Then the if line. Then print."]},
quickStep(E3,"Câu 4: print(S) thẳng hàng với for nên không nằm trong vòng lặp.")],
nb:["# 3. A loop with an if","Add: start with S = 0. Then S = S + k.","Count: start with C = 0. Then C = C + 1.","If n % k is 0, then k is a divisor of n."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:6,src:"Thực hành, nhiệm vụ 1 trong sách, trang 107",say:["Get n. Show all the divisors on one line.","Try 10. Then try 12."],act:"Cho học sinh tự viết 4 phút, sau đó bấm Divisors để so sánh. Với 10 được 1 2 5 10, với 12 được 1 2 3 4 6 12. Dùng range(1, n + 1) để không chia cho 0 và để có cả n.",x:editBox("ed20b",[["Empty",""],["Divisors",NV1]],"divisor.py"),ans:["1, 2, 5, 10.","1, 2, 3, 4, 6, 12."]},
{k:"Task",m:6,src:"Thực hành, nhiệm vụ 2 trong sách, trang 107",say:["A proper divisor is smaller than n.","How many proper divisors does n have?"],act:"Ước thực sự của n là ước nhỏ hơn n, nên chỉ cần range(1, n). Với 10 có 3 ước (1, 2, 5), với 7 có 1 ước (số 1).",x:editBox("ed20c",[["Empty",""],["Count",NV2]],"count.py"),ans:["10 has 3 proper divisors: 1, 2, 5.","7 has only one: 1."]},
{k:"Ask",m:2,say:["Program 1 shows. Program 2 counts. What is different?"],act:"Cho học sinh nói theo cặp rồi mời một cặp trả lời.",ans:["Program 1 uses print in the loop.","Program 2 adds 1. It prints at the end."]}],
nb:["# 4. Divisors of n","`for k in range(1, n + 1):","`    if n % k == 0:",'`        print(k, end=" ")',"A proper divisor is smaller than n."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 107",say:["What does this program find? Read it first.","Then run it. Type 3."],act:"Đáp án: chương trình tính bình phương của tổng, (1 + 2 + … + n)². Với n = 3 thì tổng là 6 và màn hình hiện 36.",x:editBox("ed20d",[["What is it?",LT1]],"what.py"),ans:["It finds the sum from 1 to n.","Then it shows sum times sum. It is 36."]},
{k:"Task",m:5,src:"Luyện tập, câu 2 trong sách, trang 107",say:["Now find 1 × 2 × 3 × … × n.","Look! P starts at 1, not 0. Why?"],act:"Tự viết 3 phút rồi bấm Product để so sánh. Với n = 5 thì tích là 120. Nếu P bắt đầu bằng 0 thì kết quả luôn bằng 0.",x:editBox("ed20e",[["Empty",""],["Product",LT2]],"product.py"),ans:["0 times a number is always 0."]},
quickStep(E4,"Cho học sinh tính nhẩm hoặc viết nháp."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và ba bài chọn đáp án."}],
nb:["# Practice","Find the sum: start with 0. Then add.","Find the product: start with 1. Then multiply.","`P = P * k"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ range.",x:COLS("three",...["The command range(4) gives ___, ___, ___, ___.","It starts at ___. It stops before ___.","To find a sum, S starts at ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 107",say:["Write the homework, please.","Great work today. See you next time!"],act:`Câu 1: với n = 2 được 1.5, với n = 4 được khoảng 2.0833.${CODE(VD1)}Câu 2: với n = 3 được 36, vì 1 + 8 + 27 = 36.${CODE(VD2)}`}],
nb:["# Homework","Get n. Find the two sums.","`1. S = 1 + 1/2 + 1/3 + … + 1/n","`2. S = 1³ + 2³ + 3³ + … + n³"]}],
score:[...E1,...E2,...E3,...E4,...RNG,...MAKE,...ORDER]});
}
