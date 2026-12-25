{
const TF=["True","False"];
const COND=CHOOSE("19a",["Condition","Not a condition"],[["`m, n = 1, 2",1,"It puts values in two variables."],["`a + b > 1",0,"The answer is True or False."],["`a * b < a + b",0,"The answer is True or False."],["`12 + 15 > 2 * 13",0,"27 is bigger than 26. It is True."]]);
const TRUE=CHOOSE("19b",TF,[["`100 % 4 == 0",0,"100 ÷ 4 = 25. Nothing is left."],["`111 // 5 != 20 or 20 % 3 != 0",0,"111 // 5 is 22. It is not 20."],["`3 > 2 and 2 > 5",1,"2 is not bigger than 5."],["`not 4 == 5",0,"4 == 5 is False. Not changes it."]]);
const RANGE=CHOOSE("19c",["Right","Wrong"],[["x is between 0 and 10: <code>0 &lt; x and x &lt; 10</code>",0,"Both sides must be true.","x is between 0 and 10."],["y is not from 1 to 2: <code>y &lt; 1 or y &gt; 2</code>",0,"It is small, or it is big.","y is not from 1 to 2."],["y is not from 1 to 2: <code>y &lt; 1 and y &gt; 2</code>",1,"No number can do both!","y is not from 1 to 2."],["z is from 0 to 1, or from 5 to 10: <code>0 &lt;= z &lt;= 1 or 5 &lt;= z &lt;= 10</code>",0,"One part is enough. So we use or.","z is from 0 to 1, or from 5 to 10."]]);
const E1=quizSet("19e",[
["A logical expression is only ___.",["a number","a text","True or False","a name"],2,"There are only two values."],
["Which sign asks: are they the same?",["<code>==</code>","<code>=</code>","<code>!=</code>","<code>&gt;=</code>"],0,"One = sign puts a value in a variable."],
["What is <code>5 != 3</code>?",["5","False","3","True"],3,"5 is not 3."],
["Use and. When is the answer True?",["One side is true.","Both sides are true.","Both sides are false.","Always"],1,"Both must be true."],
["Use or. When is the answer True?",["One side is true, or both.","Never","Only the left side is true.","Both sides are false."],0,"One is enough."]]);
const E2=quizSet("19f",[
["What is at the end of the if line?",["a comma","a point","a colon","a star"],2,"Do not forget the colon."],
["Where is the block of if?",["It is on the left.","It is indented.","It is above the if line.","It is in quotes."],1,"We use 4 spaces."],
["The condition is false. What does Python do?",["It runs the block.","It closes.","It shows an error.","It skips the block."],3,"Then it goes on."],
["n is 5. What is on the screen? <code>if n &gt; 9: print(\"Big\")</code>",["Nothing","Big","5","An error"],0,"5 is not bigger than 9.","n is 5. What is on the screen?"],
["We forget to indent. What do we see?",["Nothing","IndentationError","NameError","True"],1,"Python cannot find the block."]]);
const E3=quizSet("19g",[
["When does the else block run?",["Always","The condition is true.","The condition is false.","Never"],2,"If not, do this."],
["How many blocks run in if and else?",["Only one","Two","Three","No blocks"],0,"Python chooses one way."],
["Which word is for one more condition?",["else","elif","end","print"],1,"Elif is short for else if."],
["Do we write a condition after else?",["Yes, always","Yes, in brackets","Yes, in quotes","No, never"],3,"Else is for all other cases."],
["x is 8. What is on the screen? <code>if x % 2 == 0: print(\"even\")</code>",["odd","8","even","Nothing"],2,"8 ÷ 2 = 4. Nothing is left.","x is 8. What is on the screen?"]]);
const E4=quizSet("19h",[
["Which one checks: n is an odd number?",["<code>n % 2 == 0</code>","<code>n / 2</code>","<code>n // 2 == 1</code>","<code>n % 2 != 0</code>"],3,"One is left."],
["Which one checks: k is not positive?",["<code>k &gt; 0</code>","<code>k &lt;= 0</code>","<code>k == 1</code>","<code>k != 0</code>"],1,"Zero is not positive."],
["Age is from 6 to 10. Which one is right?",["<code>6 &lt;= age &lt;= 10</code>","<code>age = 6, 10</code>","<code>age &lt; 6 or age &gt; 10</code>","<code>6 or 10</code>"],0,"Python can read this."],
["What is wrong? <code>if n = 5:</code>",["No quotes","No comma","We need two = signs.","The name is too short."],2,"We want to ask. So we use two = signs.","What is wrong?"],
["Python reads if, elif, else. How?",["From top to bottom","From bottom to top","All at the same time","It reads only else."],0,"It stops at the first true condition."]]);
const NV1='n = int(input("Enter n: "))\nif n % 2 == 0:\n    print(n, "is an even number")\nelse:\n    print(n, "is an odd number")';
const NV2='k = float(input("How many kWh? "))\nif k <= 50:\n    t = k * 1.678\nelif k <= 100:\n    t = 50 * 1.678 + (k - 50) * 1.734\nelse:\n    t = 50 * 1.678 + 50 * 1.734 + (k - 100) * 2.014\nprint("Pay:", round(t), "thousand dong")';
const LT2='m = int(input("m = "))\nn = int(input("n = "))\nif 100 % m == 0 and n % 5 != 0:\n    print("Yes")\nelse:\n    print("No")';
const VD1='k = float(input("How many kg? "))\nif k < 5:\n    t = k * 12000\nelse:\n    t = k * 10000\nprint("Pay:", t)';
const VD2='n = int(input("Year: "))\nif n % 400 == 0 or (n % 4 == 0 and n % 100 != 0):\n    print("Leap year")\nelse:\n    print("Not a leap year")';

progLesson({n:19,title:"If branching statement",name:"the if statement",
goals:["<b>Read</b> a condition: True or False.","<b>Write</b> if, elif and else.","<b>Make</b> a program that can choose."],
room:"Ô Python trên trang hiểu câu lệnh <code>if</code> nhiều dòng. Trong cửa sổ soạn thảo, sau dấu hai chấm nhấn Enter thì dòng mới tự thụt vào 4 dấu cách.",
game:{o:GAME19,goal:"Who can come in?",say:["The cat has a party. The robot is at the door.","The robot asks one question for each guest.","True? Come in! False? Sorry, no.","Which card is right? One, two, three, say it!","What did the robot do? It checked. Then it chose.","In Python, we use the word if."],
act:"Mục đích: học sinh thấy điều kiện chỉ có đúng hoặc sai, và máy chọn việc theo điều kiện đó. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Trước khi bấm, hỏi “Who comes in?” để cả đội đoán cho từng vị khách. Ô xanh là được vào, ô đỏ là không. Đáp án: 1. <code>animal == &quot;cat&quot;</code>; 2. <code>age &gt;= 10</code>; 3. <code>ticket and hat</code>; 4. <code>animal == &quot;cat&quot; or age &lt; 6</code>; 5. <code>number % 2 == 0</code>; 6. chương trình có đủ dấu hai chấm và thụt lề, mèo được cá."},
words:[
["Logical expression","/ˈlɒdʒɪkl ɪkˈspreʃn/","LO-ji-cồ ích-x-PRE-shần","A logical expression is True or False."],
["Branching statement","/ˈbrɑːntʃɪŋ ˈsteɪtmənt/","B-RAN-ching X-TÂY-t-mần-t","If is a branching statement."],
["Comparison operator","/kəmˈpærɪsn ˈɒpəreɪtə(r)/","cầm-PE-ri-sần O-pờ-rây-tờ","The sign > is a comparison operator."],
["Condition","/kənˈdɪʃn/","cần-ĐI-shần","Is the condition true?"],
["Indentation","/ˌɪndenˈteɪʃn/","in-đen-TÂY-shần","Do not forget the indentation."],
["Logical operator","/ˈlɒdʒɪkl ˈɒpəreɪtə(r)/","LO-ji-cồ O-pờ-rây-tờ","And, or, not are logical operators."],
["Syntax","/ˈsɪntæks/","XIN-tác-x","Check your syntax."]],page:"98, 99",
ask:{say:["The weather is nice. I go out.","The weather is bad. What do I do?"],act:"Đây là tình huống khởi động trong sách, trang 101: trời đẹp thì đi chơi, trời không đẹp thì ở nhà làm bài tập. Vẽ một đường rẽ thành hai nhánh Yes và No.",ans:["You stay at home and do homework."]},
speak:"Condition và indentation đều nhấn vào âm ngay trước -tion.",
parts:[
{id:"dieu-kien",nav:"1. Conditions",p:1,min:15,h:"1. True or false?",steps:[
{k:"Ask",m:2,src:"Hoạt động 1 trong sách, trang 101",say:["A condition is a question. The answer is True or False.","Which lines can be a condition?"],act:"Đáp án: dòng đầu là lệnh gán nên không phải điều kiện, ba dòng sau cho kết quả đúng hoặc sai.",x:PICKS(COND)},
{k:"Explain",m:4,say:["We use these signs to compare.","One = sign: put a value in a variable.","Two = signs: ask a question."],act:"Đọc từng dấu và ví dụ, học sinh trả lời True hoặc False. Lỗi hay gặp nhất là viết một dấu = trong điều kiện. Lưu ý dấu “lớn hơn hoặc bằng” viết liền hai kí tự &gt;=.",x:TABLE(["Sign","How to say it","Example"],[["`==","is equal to","`5 == 5   → True"],["`!=","is not equal to","`5 != 5   → False"],["`>","is greater than","`7 > 10   → False"],["`<","is less than","`7 < 10   → True"],["`>=","is greater than or equal to","`10 >= 10 → True"],["`<=","is less than or equal to","`11 <= 10 → False"]])},
{k:"Explain",m:3,say:["We can put two conditions together.","And: both are true. Or: one is enough.","Not: change True to False."],act:"Nhắc lại trò chơi: vé và mũ là and, mèo hoặc dưới 6 tuổi là or. Thứ tự tính: phép toán số trước, so sánh sau, rồi đến not, and, or.",x:COLS("three",BOX("And","Both must be true.",CODE("5 > 3 and 5 < 9\n→ True")),BOX("Or","One is enough.",CODE("5 > 3 or 5 > 9\n→ True")),BOX("Not","Say the opposite.",CODE("not 5 > 3\n→ False")))},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 102",say:["True or False? Think first. Then ask Python."],act:"Hai câu đầu là của sách, đều đúng. Câu 2: 111 // 5 = 22 khác 20 nên vế trái đã đúng. Hai câu sau luyện thêm and và not.",x:PICKS(TRUE)+shellBox("j1",["100 % 4 == 0","111 // 5 != 20 or 20 % 3 != 0","3 > 2 and 2 > 5","not 4 == 5"])},
quickStep(E1,"Câu 4 và 5: cho cả lớp nói lại “both” và “one is enough”.")],
nb:["# 1. Conditions","A logical expression is True or False. It can be a condition.","To compare, we use:","`==  !=  >  <  >=  <=","And: both are true. Or: one is enough. Not: the opposite.","`5 > 3 and 5 < 9 → True"]},
{id:"if",nav:"2. If",p:1,min:13,h:"2. The if statement",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 102",say:["If the condition is true, do the block.","If it is false, skip the block.","Put a colon at the end. Indent the block."],act:"Viết mẫu lên bảng: if, điều kiện, dấu hai chấm, xuống dòng, thụt vào. Python hiểu các dòng thụt vào bằng nhau là một khối lệnh. Thường dùng 4 dấu cách.",x:COLS("two",BOX("The syntax","Colon first. Then indent.",CODE("if <condition>:\n    <block>")),BOX("Example","5 is more than 0. So Python runs the block.",CODE('n = 5\nif n > 0:\n    print("n is positive")')))},
{k:"Task",m:3,src:"Câu hỏi mục 2 trong sách, trang 103",say:["Run the program. Type 7. Then type −3.","What does this program do?"],act:"Đáp án: chương trình báo lỗi nhập khi k không phải số nguyên dương. Gõ 7 thì không hiện gì vì điều kiện sai. Dấu trừ gõ bằng phím gạch nối thường.",x:editBox("ed19a",[["Check k",'k = int(input("Enter a positive integer: "))\nif k <= 0:\n    print("Wrong number!")'],["Empty",""]],"check.py"),ans:["It checks our number.","It is not positive. The program says wrong number."]},
{k:"Task",m:3,say:["Find the mistake. Then fix it!"],act:"Bấm từng nút, đọc tên lỗi rồi cho học sinh sửa ngay trong ô. Lần lượt: thiếu thụt lề, thiếu dấu hai chấm, dùng một dấu =.",x:editBox("ed19b",[["Mistake 1",'n = 5\nif n > 0:\nprint("Positive")'],["Mistake 2",'n = 5\nif n > 0\n    print("Positive")'],["Mistake 3",'n = 5\nif n = 5:\n    print("Five")']],"fix.py"),ans:["Indent the print line.","Add a colon.","Use two = signs."]},
quickStep(E2,"Sau câu 5, mời một em lên chỉ khối lệnh trên bảng.")],
nb:["# 2. The if statement","`if <condition>:","`    <block>","If the condition is true, Python runs the block. If not, it skips the block.","Remember: a colon and 4 spaces."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What does and mean?","What two things do we need in an if statement?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["Both must be true.","A colon and an indented block."]},
{k:"Homework",m:2,say:["Write a program. Get your score. Is it 5 or more? Show: Well done!"],act:"Học sinh làm trên máy hoặc viết vào vở. Tiết sau sẽ thêm phần else cho chương trình này.",x:CODE('score = float(input("Your score: "))\nif score >= 5:\n    print("Well done!")')}]},
{id:"if-else",nav:"3. If and else",p:2,min:14,h:"3. Two ways, or more",steps:[
backStep("the if statement"),
{k:"Check",m:1,say:["Read your homework. The score is 4. What do we see?"],act:"Đáp án: không hiện gì cả. Dẫn vào else: muốn chương trình nói gì đó khi điều kiện sai thì làm thế nào?",ans:["Nothing. The condition is false."]},
{k:"Explain",m:4,src:"Mục 2 trong sách, trang 102",say:["If yes, do block 1. Else, do block 2.","Python runs only one block.","Else has no condition. But it has a colon!"],act:"Vẽ lại đường rẽ hai nhánh. Chữ else thẳng hàng với chữ if, hai khối lệnh thụt vào như nhau.",x:COLS("two",BOX("The syntax","If and else are on the left.",CODE("if <condition>:\n    <block 1>\nelse:\n    <block 2>")),BOX("Example","4 is less than 5. So block 2 runs.",CODE('score = 4\nif score >= 5:\n    print("Well done!")\nelse:\n    print("Try again!")')))},
{k:"Task",m:3,say:["What is on the screen? Guess first!"],act:"Bấm từng nút rồi đổi số trong ô để thử lại. Đáp án: Smaller, Zero is not positive, Try again.",x:editBox("ed19c",[["Program 1",'a = 10\nif a > 15:\n    print("Greater")\nelse:\n    print("Smaller")'],["Program 2",'n = 0\nif n > 0:\n    print("Positive")\nelse:\n    print("Zero is not positive")'],["Program 3",'word = "dog"\nif word == "cat":\n    print("Good!")\nelse:\n    print("Try again!")']],"choose.py")},
{k:"Explain",m:2,src:"Mục 2 trong sách và phiếu của Bộ, trang 101",say:["Three ways or more? Use elif.","Python stops at the first true condition."],act:"elif là viết tắt của else if. Có thể dùng nhiều elif, còn else chỉ có một và đứng cuối.",x:CODE('n = 0\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")')},
quickStep(E3,"Câu 2: nhấn mạnh chỉ một khối được chạy.")],
nb:["# 3. If, elif and else","`if <condition 1>:","`    <block 1>","`elif <condition 2>:","`    <block 2>","`else:","`    <block 3>","Python runs only one block. Else has no condition."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 1 trong sách, trang 103",say:["Get an integer n. Is it even or odd?","Divide by 2. What is left?"],act:"Cho học sinh tự viết 3 phút với nút Empty, sau đó mới bấm nút Even or odd để so sánh. Thử với 8, 7 và 0.",x:editBox("ed19d",[["Empty",""],["Even or odd",NV1]],"even.py"),ans:["Zero is left. It is even.","One is left. It is odd."]},
{k:"Task",m:7,src:"Thực hành, nhiệm vụ 2 trong sách, trang 103",say:["This program finds the price of electricity.","The first 50 kWh are cheap. Then the price goes up.","Type 30. Then 80. Then 150. Which block runs?"],act:"Giá trong sách tính bằng nghìn đồng: 50 số đầu 1.678, từ 51 đến 100 là 1.734, trên 100 là 2.014. Đáp án sau khi làm tròn: 30 số là 50, 80 số là 136, 150 số là 271 nghìn đồng. Giá này để luyện tập, không phải giá điện hiện nay.",x:TABLE(["Use","Price for 1 kWh"],[["From 0 to 50","1.678 thousand dong"],["From 51 to 100","1.734 thousand dong"],["More than 100","2.014 thousand dong"]])+editBox("ed19e",[["Empty",""],["Electricity",NV2]],"power.py"),ans:["30: the if block. 80: the elif block. 150: the else block."]},
{k:"Ask",m:2,say:["Tell your friend: how does the program choose?"],act:"Cho học sinh dùng mẫu câu “If the condition is true, …. Else, …”.",ans:["If n % 2 is 0, it says even. Else, it says odd."]}],
nb:["# 4. Practice programs","Even number: n % 2 == 0","Odd number: n % 2 != 0","Three prices or more: use if, elif, else."]},
{id:"luyen-tap",nav:"Practice",p:2,min:12,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 104",say:["Is the Python line right or wrong?"],act:"Đáp án của sách: x thuộc khoảng (0; 10): 0 &lt; x and x &lt; 10. y nằm ngoài đoạn [1; 2]: y &lt; 1 or y &gt; 2, phải dùng or vì không số nào vừa nhỏ hơn 1 vừa lớn hơn 2. z thuộc đoạn [0; 1] hoặc [5; 10]: 0 &lt;= z &lt;= 1 or 5 &lt;= z &lt;= 10.",x:PICKS(RANGE)},
{k:"Task",m:4,src:"Luyện tập, câu 2 trong sách, trang 104",say:["Find m and n. The program must say Yes!"],act:"Ý a của sách: 100 % m == 0 and n % 5 != 0, ví dụ m = 10, n = 7. Hai ý còn lại làm miệng: m % 100 == 0 and m % 400 != 0, ví dụ m = 100 hoặc 200; n % 3 == 0 or (n % 3 != 0 and n % 4 == 0), ví dụ n = 3 hoặc n = 4.",x:editBox("ed19f",[["Find m and n",LT2]],"find.py"),ans:["m is 10 and n is 7. It says Yes."]},
quickStep(E4,"Các phương án là lệnh Python, thầy cô đọc to câu hỏi."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và ba bài chọn đáp án."}],
nb:["# Practice","x is between 0 and 10:","`0 < x and x < 10","y is not from 1 to 2:","`y < 1 or y > 2"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ condition.",x:COLS("three",...["A condition is ___ or ___.","If the condition is false, Python runs the ___ block.","I need a ___ at the end of the line."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 104",say:["Write the homework, please.","Great work today. See you next time!"],act:`Câu 1: dưới 5 kg giá 12 000 đồng một kg, từ 5 kg trở lên giá 10 000 đồng một kg. Mua 3 kg trả 36000.0, mua 6 kg trả 60000.0.${CODE(VD1)}Câu 2: năm nhuận chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100. 2024 và 2000 là năm nhuận, 2023 và 1900 thì không.${CODE(VD2)}`}],
nb:["# Homework","1. Oranges: 12,000 dong for 1 kg. Buy 5 kg or more: 10,000 dong for 1 kg. Get the weight. Show the price.","2. Get a year. Is it a leap year? We can divide it by 400. Or by 4, but not by 100."]}],
score:[...E1,...E2,...E3,...E4,...COND,...TRUE,...RANGE]});
}
