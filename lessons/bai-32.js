{
const TOOL=CHOOSE("32a",["if","for","while","A list","A function"],[["Do it 10 times.",1,"We know the number of times."],["Ask again until the password is right.",2,"We do not know how many times."],["Pass or fail?",0,"There are two ways."],["Keep the marks of 40 students.",3,"Many values, one name."],["Use the same code in many places.",4,"Write once, call many times."]]);
const VAL=CHOOSE("32b",["int","float","str","list","bool"],[["`7 // 2",0,"3 is an integer."],["`8 / 2",1,"4.0. This operator always gives a float."],["`\"3\" + \"4\"",2,"34 is text."],["`\"a b\".split()",3,"Two strings in a list."],["`5 in [1, 5]",4,"It is True."]]);
const E1=quizSet("32e",[
["What does input give?",["An integer","A list","A string","A float"],2,"Use int or float to change it."],
["k is 8. Which condition is true?",["<code>k % 2 == 0 and k > 5</code>","<code>k % 2 == 1</code>","<code>k > 5 and k < 8</code>","<code>not k > 5</code>"],0,"8 is even and more than 5."],
["How many turns: for i in range(2, 6)?",["6","5","3","4"],3,"2, 3, 4, 5"],
["Which loop can run forever?",["for i in range(5)","while with a condition that is always true","No loop","for x in A"],1,"Change the variable in the loop."],
["n is 5. What does the program show? <code>if n > 5: print(\"A\") else: print(\"B\")</code>",["A","A and B","B","Nothing"],2,"5 is not more than 5.","n is 5. What does the program show?"]]);
const E2=quizSet("32f",[
["A is [4, 7, 9]. What is A[-1]?",["9","4","7","An error"],0,"Minus one is the last element."],
["Which command changes a list?",["<code>len(A)</code>","<code>A.append(5)</code>","<code>5 in A</code>","<code>A[0]</code>"],1,"It adds 5 to the end."],
["Can we change one character of a string?",["Yes, with =","Yes, with append","Only the first one","No, we make a new string."],3,"A string does not change."],
["Which command makes one string from a list?",["split","find","join","len"],2,"Split cuts. Join puts together."],
["What does a function give back?",["The value after return","The value in print","The parameter","Nothing, always"],0,"No return: it gives None."]]);
const E3=quizSet("32g",[
["The name is Nguyễn Thị Mai Hương. We split it. How do we get the given name?",["<code>A[0]</code>","<code>A[-1]</code>","<code>A[1]</code>","<code>A[4]</code>"],1,"In Vietnam, it is the last word.","We split a full name. How do we get the given name?"],
["A has 4 words. Which words are the middle name?",["0 and 1","1, 2 and 3","1 and 2","Only 3"],2,"Not the first, not the last."],
["What does s.strip() do?",["It takes away spaces at both ends.","It cuts the string into words.","It makes big letters.","It sorts the string."],0,"Good for a name from the user."],
["Weight on Earth is P. How do we get the mass?",["P * 9.8","P + 9.8","9.8 / P","P / 9.8"],3,"Weight is mass times 9.8."],
["We have 6 planets and 6 numbers. What do we use?",["Six if lines, always","Two lists","One string","One loop, no list"],1,"The same index: name and number."]]);
const E4=quizSet("32h",[
["What does A.sort() do with names?",["From A to Z","From Z to A","Short to long","Nothing"],0,"The same as a dictionary."],
["We want n names. Which loop is the best?",["while True","No loop","for i in range(n)","if"],2,"We know n."],
["To test if n is prime, where can we stop?",["At n + 1","At the square root of n","At 10","At n times 2"],1,"After that, there is nothing new."],
["How many days are in a leap year?",["365","364","360","366"],3,"February has 29 days."],
["What is an algorithm?",["Steps to solve a problem","A kind of error","A computer","A list"],0,"First the steps, then the code."]]);
const N1='name = input("Full name: ")\nslist = name.split()\nn = len(slist)\nprint("Family name:", slist[0])\nprint("Middle name:", " ".join(slist[1:n-1]))\nprint("Given name:", slist[n-1])';
const N2='planets = ["Moon", "Mars", "Venus", "Jupiter", "Saturn", "Sun"]\ng = [1.62, 3.711, 8.83, 24.79, 10.44, 274.0]\nP = float(input("Weight on Earth: "))\nm = P / 9.8\nfor i in range(len(planets)):\n    print(planets[i], round(m * g[i], 2))';
const N3='def leap(y):\n    return y % 400 == 0 or y % 4 == 0 and y % 100 != 0\n\ndef valid(d, m, y):\n    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    if leap(y):\n        days[1] = 29\n    if y < 1 or m < 1 or m > 12:\n        return False\n    return 1 <= d <= days[m - 1]\n\nA = input("Date (day-month-year): ").split("-")\nif valid(int(A[0]), int(A[1]), int(A[2])):\n    print("The date is right")\nelse:\n    print("The date is wrong")';
const L1='n = int(input("How many names? "))\nA = []\nfor i in range(n):\n    A.append(input("Name: "))\nA.sort()\nfor s in A:\n    print(s)';
const R1='n = int(input("n = "))\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")\n\nfor i in range(1, n + 1):\n    print(i, end=" ")';
const LP='def leap(y):\n    return y % 400 == 0 or y % 4 == 0 and y % 100 != 0\n\ndef month_days(m, y):\n    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    if m == 2 and leap(y):\n        return 29\n    return days[m - 1]\n\n';
const V1=LP+'def to_number(d, m, y):\n    S = d\n    for k in range(1990, y):\n        S = S + 365\n        if leap(k):\n            S = S + 1\n    for k in range(1, m):\n        S = S + month_days(k, y)\n    return S\n\nA = input("Date (day-month-year): ").split("-")\nprint(to_number(int(A[0]), int(A[1]), int(A[2])))';
const V1B=LP+'def to_date(n):\n    d, m, y = n, 1, 1990\n    while d > month_days(m, y):\n        d = d - month_days(m, y)\n        m = m + 1\n        if m > 12:\n            m = 1\n            y = y + 1\n    return d, m, y\n\nn = int(input("Day number: "))\nd, m, y = to_date(n)\nprint(d, m, y)';
const V2='def new_order(name):\n    A = name.split()\n    return A[-1:] + A[:-1]\n\nn = int(input("How many names? "))\nB = []\nfor i in range(n):\n    B.append(new_order(input("Name: ")))\nB.sort()\nfor A in B:\n    print(" ".join(A[1:] + A[:1]))';
const V3='def prime(n):\n    if n < 2:\n        return False\n    k = 2\n    while k * k <= n:\n        if n % k == 0:\n            return False\n        k = k + 1\n    return True\n\nfor n in [1, 2, 9, 97, 100]:\n    print(n, prime(n))';

progLesson({n:32,title:"Review of Python programming",name:"a big review",
goals:["<b>Remember</b> the big ideas of Python.","<b>Choose</b> the right tool for a problem.","<b>Write</b> programs with lists, strings and functions."],
room:"Bài ôn tập: cho học sinh nói trước, thầy cô chỉ bổ sung. Có thể chia lớp thành các đội và tính điểm suốt hai tiết.",
game:{o:GAME32,goal:"Find the treasure!",say:["There is a treasure behind six doors.","Each door has a Python question.","Which card is right? One, two, three, say it!","Next door! Hurry up!","We used everything from this chapter."],
act:"Mục đích: gọi lại kiến thức từ Bài 17 đến Bài 28. Cách chơi: bấm PLAY, có 6 cánh cửa, mỗi cửa khoảng một phút, có thể cho hai đội thi trả lời. Đáp án: 1. <code>int(input(\"n = \"))</code>; 2. <code>k &gt; 10 and k % 2 == 0</code>; 3. <code>range(1, 4)</code>; 4. <code>A.append(\"gold\")</code>; 5. <code>s.split(\",\")</code>; 6. <code>x &gt; m</code>."},
words:[
["Review","/rɪˈvjuː/","ri-VIU","Today we review Python."],
["Control structure","/kənˈtrəʊl ˈstrʌktʃə(r)/","cần-T-RÂU X-T-RẮC-chờ","If and for are control structures."],
["Algorithm","/ˈælɡərɪðəm/","EO-gơ-ri-đầm","An algorithm is the steps to the answer."],
["Efficiency","/ɪˈfɪʃnsi/","i-PHI-sần-xi","Efficiency: the program is fast."],
["Data structure","/ˈdeɪtə ˈstrʌktʃə(r)/","ĐÂY-tờ X-T-RẮC-chờ","A list is a data structure."],
["Logic","/ˈlɒdʒɪk/","LO-gíc","The logic of the program is right."],
["Debugging","/ˌdiːˈbʌɡɪŋ/","đi-BĂ-ging","Debugging makes the program right."]],page:"151, 152",
ask:{say:["What did we learn in Python?","Tell me one thing. No repeat!"],act:"Mời nhanh 8 đến 10 em, mỗi em một ý, không trùng. Ghi các từ lên bảng thành sơ đồ tư duy.",ans:["The for loop. The while loop.","Lists. Strings. Functions. Errors."]},
speak:"Efficiency và structure khó đọc, tách từng âm rồi ghép lại.",
parts:[
{id:"bang-tong-ket",nav:"1. The big table",p:1,min:15,h:"1. What do we know?",steps:[
{k:"Ask",m:7,src:"Khởi động trong sách, trang 153",say:["Look at the table. Read one line.","Then give one more example."],act:"Bảng tổng kết tám phần đã học. Mỗi nhóm nhận hai dòng, chuẩn bị 2 phút rồi nói một câu và viết một ví dụ khác lên bảng.",x:TABLE(["We learned","It does this","Example"],[["Input and output","Get data. Show data.",'`n = int(input("n = "))'],["The if command","Choose a way.","`if n > 0:"],["The for loop","We know how many times.","`for i in range(5):"],["The while loop","Repeat while it is true.","`while n > 0:"],["Lists","Keep many values.","`A.append(5)"],["Strings","Work with text.",'`s.split(",")'],["Functions","One job, one name.","`def add(a, b):"],["Errors","Read them and fix them.","`NameError"]])},
{k:"Task",m:3,say:["What do we use? Say the tool!"],act:"Năm công cụ, mỗi công cụ một câu. Chia hai đội, đội nào nói đúng trước được điểm.",x:PICKS(TOOL)},
{k:"Task",m:2,say:["What type is the answer?"],act:"Nhấn mạnh: dấu / luôn cho số thực, kể cả khi chia hết.",x:PICKS(VAL)},
quickStep(E1,"Câu 5: bẫy ở dấu > và >=.")],
nb:["# 1. What do we know?","Input, output, if, for, while.","Lists, strings, functions, errors.","`/  → always a float","`// → the whole part"]},
{id:"chay-thu",nav:"2. Warm up",p:1,min:13,h:"2. Warm up your fingers",steps:[
{k:"Task",m:5,say:["Get n. Is it even or odd?","Then show the numbers from 1 to n."],act:"Một chương trình ngắn dùng cả nhập, rẽ nhánh và lặp. Cho học sinh tự viết 3 phút rồi mới bấm Answer.",x:editBox("ed32a",[["Empty",""],["Answer",R1]],"warmup.py"),ans:["Use int, if, else and for."]},
{k:"Do",m:5,say:["Two teams! I show a line. Say the answer.","Then I press Enter. Who is right?"],act:"Thi nhanh hai đội. Đáp án: 3; 4.0; \"abab\"; 9; \"yth\"; [1, 2, 3]; \"HELLO\". Học sinh nói đáp án trước khi nhấn Enter.",x:shellBox("k32",["7 // 2","8 / 2",'"ab" * 2',"[4, 7, 9][-1]",'"Python"[1:4]',"sorted([3, 1, 2])",'"hello".upper()'])},
quickStep(E2,"Câu 4: split và join là hai lệnh ngược nhau.")],
nb:["# 2. Split and join",'`"a b".split()       → ["a", "b"]','`" ".join(["a", "b"]) → "a b"']},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["What is easy for you? What is hard?","Tell your friend."],act:"Ghi lại phần học sinh thấy khó để tiết sau ôn thêm.",ans:["Loops are easy. Functions are hard."]},
{k:"Homework",m:2,src:"Luyện tập trong sách, trang 155",say:["Get n names. Sort them from A to Z.","Show one name on each line."],act:"Python xếp chữ có dấu tiếng Việt sau chữ không dấu, nên các tên như Ánh, Đạt sẽ đứng cuối. Khi thử nên dùng tên không dấu.",x:CODE(L1)}]},
{id:"ho-ten",nav:"3. Names and planets",p:2,min:13,h:"3. Two real problems",steps:[
backStep("Python commands"),
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get a full name. Show the three parts.","Family name, middle name, given name."],act:"Thử với tên của một em trong lớp. Ví dụ của sách: Nguyễn Thị Mai Hương cho họ Nguyễn, đệm Thị Mai, tên Hương. slist[1:n-1] lấy các từ ở giữa.",x:editBox("ed32b",[["Empty",""],["Answer",N1]],"name.py"),ans:["The family name is the first word.","The given name is the last word."]},
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 2 trong sách",say:["How heavy are you on the Moon?","Weight on Earth, divided by 9.8, times g."],act:"P là trọng lượng trên Trái Đất, đo bằng niutơn. Thử P = 490: trên Mặt Trăng 81.0, trên Sao Hỏa 185.55. Hai danh sách song song, dùng chung chỉ số i.",x:editBox("ed32c",[["Empty",""],["Answer",N2]],"planets.py"),ans:["We need two lists: names and numbers.","On the Moon, I am very light!"]},
quickStep(E3,"Câu 5: danh sách song song giúp tránh viết sáu câu if.")],
nb:["# 3. Two real problems","`slist = name.split()","`slist[0]        → family name","`slist[1:n-1]    → middle name","`slist[n-1]      → given name","Two lists with the same index: name and number."]},
{id:"thuc-hanh",nav:"4. A real date?",p:2,min:14,h:"4. Is it a real date?",steps:[
{k:"Ask",m:3,say:["Is 30 February a real date? And 31 April?","How many days are in each month?"],act:"Đố bằng nắm tay: khớp xương là 31 ngày, chỗ lõm là 30 ngày, trừ tháng Hai.",ans:["No! February has 28 or 29 days.","April has 30 days."]},
{k:"Task",m:8,src:"Thực hành, nhiệm vụ 3 trong sách",say:["Get a date like this: 08-02-2021.","Is it right or wrong?"],act:"Dùng split(\"-\") tách ba phần, hai hàm leap và valid đã gặp ở Bài 28. Thử: 08-02-2021 đúng, 29-02-2021 sai, 29-02-2024 đúng, 31-04-2023 sai.",x:editBox("ed32d",[["Empty",""],["Answer",N3]],"date.py"),ans:["First split. Then use int.","Leap year: February has 29 days."]},
{k:"Do",m:3,say:["Swap! Test your friend’s program.","Find a date to break it."],act:"Gợi ý dữ liệu khó: 00-01-2020, 01-13-2020, 29-02-1900 (năm 1900 không nhuận).",ans:["29-02-1900 is wrong. 1900 is not a leap year."]}],
nb:["# 4. Leap year","`y % 400 == 0 or y % 4 == 0 and y % 100 != 0","2000 and 2024: yes. 1900 and 2023: no."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập trong sách, trang 155",say:["Check your homework: sort the names."],act:"Chạy thử với ba tên: Mai, An, Hoa.",x:editBox("ed32e",[["Empty",""],["Answer",L1]],"names.py"),ans:["An, Hoa, Mai."]},
{k:"Task",m:5,src:"Vận dụng, câu 3 trong sách, trang 155",say:["Is n prime? Make it faster!","Stop at the square root of n."],act:"Nếu n = a × b thì số nhỏ hơn không vượt quá căn bậc hai của n. Với n = 97 chỉ cần thử 2 đến 9 thay vì 2 đến 96. Điều kiện k * k <= n tránh phải tính căn.",x:editBox("ed32f",[["Empty",""],["Answer",V3]],"fast_prime.py"),ans:["For 97, we try only 2 to 9.","This is efficiency!"]},
quickStep(E4,"Câu 3 nối với bài vừa làm."),
{k:"Check",m:1,say:["Look at your score. Well done!"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`while k * k <= n:   # fast","`for k in range(2, n):   # slow","A good program is right and fast."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, mỗi em hoàn thành cả ba câu.",x:COLS("three",...["In Python, I like ___.","___ is hard for me.","I want to write a program for ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 155",say:["Choose one problem for your homework.","You finished the Python lessons. I am proud of you!"],act:`Câu 1: đổi ngày thành số thứ tự tính từ 1-1-1990, rồi làm ngược lại. Ngày 1-1-1991 là ngày thứ 366.${CODE(V1)}Chiều ngược lại:${CODE(V1B)}Câu 2: xếp họ tên theo tên, rồi họ, rồi đệm. Chương trình đưa tên lên đầu, xếp, rồi đưa về chỗ cũ.${CODE(V2)}`}],
nb:["# Homework","1. 1-1-1990 is day 1. Get a date. Which day is it? Then do it the other way.","2. Get n full names. Sort them by the given name."]}],
score:[...E1,...E2,...E3,...E4,...TOOL,...VAL]});
}
