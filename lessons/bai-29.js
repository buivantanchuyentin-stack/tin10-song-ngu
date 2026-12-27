{
const KIND3=CHOOSE("29a",["Syntax error","Runtime error","Logic error"],[["`while True print(\"Hi\")",0,"The colon is missing."],["`A = [1, 2]   then   A[5]",1,"The program runs. Then it stops here."],["3, 1, 8, 10, 0 → 1, 3, 8, 10, 0",2,"It runs, but 0 is in the wrong place.","It sorts the list. But 0 is the last one."],["`print(\"Hello\"",0,"One round bracket is missing."],["The average of 2 and 4 is 4.0.",2,"The right answer is 3.0."]]);
const CODE4=CHOOSE("29b",["TypeError","ValueError","NameError","IndexError"],[["`A[1.5]",0,"An index is an integer. 1.5 is a float."],["`int(\"abc\")",1,"abc is not a number."],["`\"10\" * 3.5",0,"We can only do text times an integer."],["`12 + x(10)   (no x)",2,"Python does not know x."],["`A = [1, 2]   then   A[2]",3,"The last index is 1."]]);
const E1=quizSet("29e",[
["The program does not start. What kind of error is it?",["Logic error","Runtime error","Syntax error","No error"],2,"Python cannot read the line."],
["The program runs, then stops with an error name. What is it?",["Runtime error","Syntax error","Logic error","A loop"],0,"We also call it an exception."],
["The program ends well, but the answer is wrong. What is it?",["Syntax error","Logic error","Runtime error","TypeError"],1,"Python does not tell us."],
["Which kind is the hardest to find?",["Syntax error","Runtime error","All are the same.","Logic error"],3,"There are no red words."],
["What do we do first when we see an error?",["Close Python.","Read the error message.","Write a new program.","Ask for the answer."],1,"It tells us the line and the name."]]);
const E2=quizSet("29f",[
["We divide a number by 0. What do we get?",["ZeroDivisionError","ValueError","TypeError","0"],0,"We cannot divide by zero."],
["We do \"5\" + 5. What do we get?",["55","10","TypeError","NameError"],2,"Text plus a number."],
["The list has 3 elements. We ask for A[3]. What do we get?",["NameError","IndexError","None","SyntaxError"],1,"The indexes are 0, 1, 2."],
["We forget the spaces after a for line. What do we get?",["ValueError","TypeError","IndexError","IndentationError"],3,"The block must be indented."],
["We write pritn(5). What do we get?",["NameError","SyntaxError","ValueError","5"],0,"Python does not know pritn.","We write the name of print wrong. What do we get?"]]);
const E3=quizSet("29g",[
["The user types abc. The program uses int. What happens?",["ValueError","NameError","It gets 0.","Nothing"],0,"abc is not an integer."],
["The user types 5,7 with no space. We split at spaces. What is in the list?",["Two parts","Nothing","Two numbers","One part"],3,"Then A[1] is an IndexError."],
["n is 0. Which part is bad?",["m + n","m / n","m - n","m * n"],1,"We cannot divide by 0."],
["How do we stop a ZeroDivisionError?",["Use print.","Use a loop.","Check with an if first.","Use str."],2,"Is n equal to 0? Do not divide."],
["We type 3.5. The program uses int. What do we get?",["3","ValueError","4","3.5"],1,"The string 3.5 is not an integer."]]);
const E4=quizSet("29h",[
["A has 5 elements. The loop is: for k in range(1, len(A) + 1). What is wrong?",["The first turn","Nothing","The last turn: A[5]","The colon"],2,"The last index is 4."],
["s1 is a string. s2 is a number. What is s1 + s2?",["TypeError","A string","A number","ValueError"],0,"Two different types."],
["We do sum(A) / len(A). When is it an error?",["A has one element.","A has zeros.","Never","A is empty."],3,"The length is 0."],
["Which program makes a NameError?",["<code>print(5 / 0)</code>","<code>print(abc)</code>","<code>print(\"abc\")</code>","<code>print(int(5))</code>"],1,"No quotes, and no variable abc."],
["What is debugging?",["Writing a program","Running a program","Finding and fixing errors","Deleting a program"],2,"First find it. Then fix it."]]);
const S1='while True print("Hi")';
const S2='n = int(input("Type a number: "))\nprint(10 / n)';
const S3='A = [3, 1, 8, 10, 0]\nfor i in range(len(A) - 1):\n    if A[i] > A[i+1]:\n        A[i], A[i+1] = A[i+1], A[i]\n        break\nprint(A)';
const N1='s = input("Type m and n: ")\nA = s.split()\nm = int(A[0])\nn = int(A[1])\nprint(m + n, m - n, m / n)';
const N1B='s = input("Type m and n: ")\nA = s.split()\nif len(A) != 2:\n    print("Please type two numbers")\nelse:\n    m = int(A[0])\n    n = int(A[1])\n    print(m + n, m - n)\n    if n == 0:\n        print("We cannot divide by 0")\n    else:\n        print(m / n)';
const N2='n = int(input("n = "))\nA = []\nfor k in range(n):\n    x = int(input("Number: "))\n    A.append(x)\nprint(A)';
const L1A='A = [1, 3, 5, 10, 0]\nfor k in range(1, len(A) + 1):\n    print(A[k])';
const L1B='s1, s2 = "101010", 1010101\ns = s1 + s2\nprint(s)';
const L2='A = []\naverage = sum(A) / len(A)\nprint(average)';
const V1='n = int(input("n = "))\nfor k in range(1, n):\n    if n % k == 0:\n        print(k, end=" ")';
const V2='print(total(5, 10))\n\ndef total(a, b):\n    return a + b';

progLesson({n:29,title:"Identifying program errors",name:"program errors",
goals:["<b>Name</b> three kinds of errors.","<b>Read</b> an error message.","<b>Fix</b> common errors."],
room:"Bài này cố ý để chương trình báo lỗi. Hãy cho học sinh đọc to tên lỗi và số dòng (Line) trước khi sửa.",
game:{o:GAME29,goal:"Bug doctor!",say:["The robot is sick. It has a bug!","You are the doctor. Find the bug!","Which card is right? One, two, three, say it!","Some bugs are easy. Some bugs hide.","Today we learn the names of the bugs."],
act:"Mục đích: phân biệt lỗi cú pháp, lỗi khi chạy và lỗi lôgic, nhận ra vài tên lỗi hay gặp. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>if 5 &gt; 3:</code>; 2. <code>A[1]</code>; 3. NameError; 4. ValueError; 5. <code>int(\"5\") + 5</code>; 6. <code>(a + b) / 2</code>."},
words:[
["Syntax error","/ˈsɪntæks ˈerə(r)/","XIN-tắc-x E-rờ","A missing colon is a syntax error."],
["Runtime error","/ˈrʌntaɪm ˈerə(r)/","RĂN-tai-m E-rờ","A runtime error stops the program."],
["Logic error","/ˈlɒdʒɪk ˈerə(r)/","LO-gíc E-rờ","A logic error gives a wrong answer."],
["ZeroDivisionError","/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/","ZIA-râu đi-VI-zần E-rờ","5 / 0 is a ZeroDivisionError."],
["TypeError","/ˈtaɪp ˈerə(r)/","TAI-p E-rờ","Text plus a number is a TypeError."],
["ValueError","/ˈvæljuː ˈerə(r)/","VE-liu E-rờ","We cannot change abc to a number: ValueError."],
["IndexError","/ˈɪndeks ˈerə(r)/","IN-đếch-x E-rờ","The index is too big: IndexError."],
["Debugging","/ˌdiːˈbʌɡɪŋ/","đi-BĂ-ging","Debugging means: find and fix errors."]],page:"139, 140",
ask:{say:["A program gets data, works, and shows the answer.","Where can an error be?"],act:"Câu khởi động của sách, trang 141. Lỗi có thể ở dữ liệu nhập vào, ở câu lệnh, hoặc ở cách tính.",ans:["The user types a wrong thing.","We write a wrong command.","We use a wrong formula."]},
speak:"Error đọc gọn hai âm: E-rờ. Division có âm /ʒ/, không đọc thành sần.",
parts:[
{id:"ba-loai",nav:"1. Three kinds",p:1,min:15,h:"1. Three kinds of errors",steps:[
{k:"Ask",m:2,say:["Listen: I are teacher. OK or not OK?","Listen: I eat a table every morning. OK or not OK?"],act:"Câu 1 sai ngữ pháp, giống lỗi cú pháp. Câu 2 đúng ngữ pháp mà vô lí, giống lỗi lôgic. Học sinh cười là hiểu.",ans:["Not OK! I am a teacher.","The grammar is OK. But you cannot eat a table!"]},
{k:"Explain",m:5,src:"Hoạt động 1 trong sách, trang 141",say:["Syntax error: Python cannot read it. It does not start.","Runtime error: it starts, then it stops.","Logic error: it runs, but the answer is wrong."],act:"Bấm từng nút rồi chạy. Ví dụ 3 của sách: xếp dãy [3, 1, 8, 10, 0], chương trình cho [1, 3, 8, 10, 0], không báo lỗi mà kết quả sai. Runtime error trong sách gọi là lỗi ngoại lệ, tiếng Anh còn gọi là exception.",x:editBox("ed29a",[["Syntax error",S1],["Runtime error",S2],["Logic error",S3]],"errors.py"),ans:["Number 1: a colon is missing.","Number 2: I type 0. It stops.","Number 3: 0 must be the first one."]},
{k:"Task",m:5,src:"Câu hỏi mục 1 trong sách, trang 142",say:["Which kind of error is it?"],act:"Sách hỏi một lệnh gõ sai và một chương trình sắp xếp cho kết quả chưa đúng. Các câu khác là câu thêm. Học sinh giơ 1, 2 hoặc 3 ngón tay.",x:PICKS(KIND3)},
quickStep(E1,"Câu 5: tập thói quen đọc thông báo lỗi trước khi sửa.")],
nb:["# 1. Three kinds of errors","Syntax error: Python cannot read the line. The program does not start.","Runtime error: the program stops and shows an error name.","Logic error: the program runs, but the answer is wrong."]},
{id:"ma-loi",nav:"2. Error names",p:1,min:13,h:"2. The names of errors",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 143",say:["Each runtime error has a name.","The name tells us the problem.","Look at the line number, too."],act:"Đọc từng dòng trong bảng, cả lớp đọc theo tên lỗi. Tên lỗi viết liền nhưng đọc tách ra: Type – Error.",x:TABLE(["Error name","The problem","Example"],[["`NameError","Python does not know the name.","`print(abc)"],["`TypeError","The type is wrong.",'`"5" + 5'],["`ValueError","The value is wrong.",'`int("abc")'],["`IndexError","The index is too big.","`A[len(A)]"],["`ZeroDivisionError","We divide by zero.","`5 / 0"],["`IndentationError","The spaces are wrong.","`no spaces after if"]])},
{k:"Task",m:3,src:"Câu hỏi mục 2 trong sách, trang 143",say:["What is the name of the error?"],act:"Bốn dòng đầu là của sách, dòng cuối là câu thêm. Với 12 + x(10): nếu x chưa có thì NameError; nếu x là một số thì TypeError.",x:PICKS(CODE4)},
{k:"Task",m:3,say:["Make an error! Your friend says its name."],act:"Từng cặp thi nhau: một em gõ lệnh gây lỗi, em kia nói tên lỗi trước khi nhấn Enter.",x:shellBox("k29",["A = [1, 2, 3]","A[1.5]",'int("abc")','"10" * 3.5',"12 + x(10)","5 / 0"])},
quickStep(E2,"Câu 4: IndentationError là một loại lỗi cú pháp.")],
nb:["# 2. Error names","NameError: Python does not know the name.","TypeError: the type is wrong.","ValueError: the value is wrong.","IndexError: the index is too big.","ZeroDivisionError: we divide by zero."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. Name three kinds of errors.","Which one is hard to find?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["Syntax error, runtime error, logic error.","The logic error."]},
{k:"Homework",m:2,src:"Vận dụng, câu 2 trong sách, trang 144",say:["Write a short program with a NameError.","Then fix it."],act:"Ví dụ: gọi hàm trước khi định nghĩa. Chữa bằng cách đưa phần def lên trên.",x:CODE(V2)}]},
{id:"nhap-lieu",nav:"3. Two numbers",p:2,min:13,h:"3. What can go wrong?",steps:[
backStep("three kinds of errors"),
{k:"Check",m:1,say:["Read your program. Class, where is the error?"],act:"Gọi một em đọc chương trình, cả lớp tìm lỗi.",ans:["There is no variable with this name."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get m and n on one line. Show +, − and ÷.","Now be a bad user! Type strange things."],act:"Cho học sinh thử phá chương trình: nhập 6 0 (ZeroDivisionError), 6 (IndexError), 6 a (ValueError), 6,2 (ValueError).",x:editBox("ed29b",[["Program",N1]],"two.py"),ans:["6 and 0: ZeroDivisionError.","Only 6: IndexError.","6 and a: ValueError."]},
{k:"Task",m:4,say:["Now make it safe. Use if to check first."],act:"Kiểm tra có đủ hai phần không, kiểm tra n có bằng 0 không. Chữ cái thì vẫn báo ValueError, lớp 10 chưa học cách bắt lỗi này.",x:editBox("ed29c",[["Start here",N1],["Safe",N1B]],"safe.py"),ans:["Check the length of the list.","Check: is n equal to 0?"]},
quickStep(E3,"Câu 5: int(\"3.5\") lỗi, còn int(3.5) thì được 3.")],
nb:["# 3. Make a program safe","Think: what can the user type?","Check with an if before you divide.","`if n == 0:",'`    print("We cannot divide by 0")']},
{id:"thuc-hanh",nav:"4. A list of numbers",p:2,min:14,h:"4. Get a list. Find the errors.",steps:[
{k:"Task",m:6,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Get n. Then get n integers. Show the list.","What errors can we have?"],act:"Lỗi có thể gặp: n không phải số nguyên, một phần tử không phải số nguyên. Cả hai đều là ValueError, khác nhau ở số dòng báo lỗi: dòng 1 hay dòng 4.",x:editBox("ed29d",[["Empty",""],["Answer",N2]],"list.py"),ans:["n is not an integer: ValueError in line 1.","A number is wrong: ValueError in line 4."]},
{k:"Do",m:6,say:["Work in pairs. Break your friend’s program!","Then change places. Fix it!"],act:"Hai em đổi máy. Mỗi em sửa một chỗ cho sai trong chương trình vừa viết: bỏ dấu hai chấm, bỏ thụt lề, viết sai tên biến. Bạn kia đọc tên lỗi và sửa lại trong 2 phút.",ans:["It is a syntax error. The colon is missing.","It is a NameError in line 5."]},
{k:"Ask",m:2,say:["Which error do you make a lot?"],act:"Hỏi vài em, ghi lên bảng để cả lớp cùng nhớ.",ans:["I forget the colon.","I forget int with input."]}],
nb:["# 4. Fix an error in three steps","1. Read the error name.","2. Look at the line number.","3. Fix it. Run it again."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:6,src:"Luyện tập, câu 1 trong sách, trang 144",say:["Two short programs. Is there an error?","What is its name? Fix it!"],act:"Chương trình a: IndexError vì A[5] không có; sửa thành range(len(A)). Chương trình b: TypeError vì cộng xâu với số; sửa thành s1 + str(s2).",x:editBox("ed29e",[["Program a",L1A],["Program b",L1B]],"find.py"),ans:["Program a: IndexError. A[5] is not there.","Program b: TypeError. Use str for s2."]},
{k:"Task",m:3,src:"Luyện tập, câu 2 trong sách, trang 144",say:["We find the average: sum divided by length.","Can it be an error?"],act:"Có: danh sách rỗng thì len(A) = 0 và báo ZeroDivisionError.",x:editBox("ed29f",[["Run it",L2]],"average.py"),ans:["Yes. The list is empty. The length is 0."]},
quickStep(E4,"Câu 1 và 3 lấy từ hai bài vừa làm."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`for k in range(len(A)):   # good","`s1 + str(s2)              # good","An empty list: we cannot divide by its length."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ syntax, error.",x:COLS("three",...["A missing colon is a ___ error.","The answer is wrong. It is a ___ error.","Text plus a number is a ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 trong sách, trang 144",say:["Write the homework, please.","Good doctors! See you next time."],act:`Nhập n, in các ước của n, có số 1 nhưng không có n. Nêu các lỗi có thể gặp: nhập không phải số nguyên thì ValueError; quên int thì TypeError; viết range(n) thì chia cho 0, ZeroDivisionError.${CODE(V1)}`}],
nb:["# Homework","Get n. Show the divisors of n. Show 1, but not n.","What errors can this program have? Write their names."]}],
score:[...E1,...E2,...E3,...E4,...KIND3,...CODE4]});
}
