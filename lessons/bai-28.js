{
const WH=CHOOSE("28a",["Local","Global"],[["A variable in a function",0,"Only the function can see it."],["A variable outside all functions",1,"The whole program can see it."],["The parameters of a function",0,"They live in the function, too."],["It is gone when the function ends.",0,"The room is empty again."],["`n = 10   (the first line)",1,"It is on the left, not in a def."]]);
const OUT=CHOOSE("28b",["1 2","10 20","16","NameError"],[["`print(a, b)   (after the call)",0,"The function changes only its own a and b."],["`print(n)   (after the call)",3,"n is only in the function."],["`print(func(1, 2))",2,"a is 2, b is 4, n is 10. The sum is 16."]]);
const E1=quizSet("28e",[
["What is the scope of a variable?",["Its value","The place where we can use it","Its type","Its name"],1,"In a function, or in the whole program."],
["Where can we use a local variable?",["Only in its function","In the whole program","In every function","Only in print"],0,"Outside, Python does not know it."],
["We print a local variable outside. What do we get?",["0","None","TypeError","NameError"],3,"The name is not defined there."],
["x is 5. A function has its own x and makes it 9. What is x outside?",["9","14","5","0"],2,"Two boxes with the same name."],
["What is a parameter?",["A global variable","A local variable","A loop","An error"],1,"It lives in the function."]]);
const E2=quizSet("28f",[
["Can a function read a global variable?",["Yes, it can.","No, never.","Only with input.","Only one time."],0,"The room has a window."],
["We want to change a global variable in a function. What do we write?",["open","change","outside","global"],3,"Write it before you change the value."],
["<code>N = 10</code>, <code>def f(a, b): return a + b + N</code>. What is f(1, 2)?",["3","10","13","An error"],2,"f can read N.","What is f of 1, 2?"],
["count is 0. The function has global count. It adds 1. We call it 3 times. What is count?",["3","0","1","An error"],0,"It is the same box each time."],
["No global line. The function writes count = count + 1. What happens?",["count goes up.","An error","count is 0.","Nothing"],1,"Python looks for a local count. It has no value yet."]]);
const E3=quizSet("28g",[
["The function makes a new list B. How do we get B outside?",["Print it.","Use return B.","Write B again.","Use break."],1,"Return takes the value out."],
["A is [1, 5, 3, 8]. We keep the numbers from 4 up. What is B?",["[1, 3]","[5, 3, 8]","[4]","[5, 8]"],3,"5 and 8 are 4 or more."],
["B is in the function. Where do we write B = []?",["In the function, before the loop","In the loop","After return","Outside, at the end"],0,"In the loop, it is empty again and again."],
["What does title do? Example: hello world",["HELLO WORLD","hello world","Hello World","Hello world"],2,"Each word starts with a big letter."],
["Two functions both have a variable S. Is it OK?",["No, it is an error.","Yes. They are two different boxes.","Only with global.","Only with numbers."],1,"Each function has its own S."]]);
const E4=quizSet("28h",[
["Can a function return two values?",["No","Only numbers","Yes: return a, b","Only with print"],2,"Then write: x, y = f()."],
["s is Python. What is the first character?",["<code>s[1]</code>","<code>s[0]</code>","<code>s.first()</code>","<code>s[-0.5]</code>"],1,"Count from 0."],
["Which indexes are even?",["0, 2, 4","1, 3, 5","1, 2, 3","0, 1, 2"],0,"i % 2 is 0."],
["We know the answer d for gcd of m and n. What is the lcm?",["m + n + d","m * n * d","m - n","m * n // d"],3,"Gcd times lcm is m times n.","We know the answer d for the G C D of m and n. What is the L C M?"],
["Which way is better?",["All variables are global.","No functions.","Use parameters and return.","No variables."],2,"It is easy to read and safe."]]);
const HD1='def func(a, b):\n    n = 10\n    a = a * 2\n    b = a + b\n    return a + b + n\n\na, b = 1, 2\nprint(func(1, 2))\nprint(a, b)\nprint(n)';
const HD2='N = 10\ndef f(a, b):\n    return a + b + N\n\nprint(f(1, 2))\n\nt = 5\ndef g(a):\n    global t\n    t = 2 * a + 1\n    return t\n\nprint(g(1), t)';
const Q2='def f(x, y):\n    a = 2 * (x + y)\n    print(a + n)\n\nn = 10\nf(1, 2)';
const N1='def select(A, x):\n    B = []\n    for k in A:\n        if k >= x:\n            B.append(k)\n    return B\n\nprint(select([1, 5, 3, 8], 4))';
const N2='def Tach_tu(Str, c):\n    A = Str.split()\n    for i in range(len(A)):\n        if c == 0:\n            A[i] = A[i].upper()\n        elif c == 1:\n            A[i] = A[i].lower()\n        else:\n            A[i] = A[i].title()\n    return A\n\nfor c in [0, 1, 2]:\n    print(Tach_tu("hello World", c))';
const N3='def get_list():\n    A = []\n    for x in input("Type integers: ").split():\n        A.append(int(x))\n    return A\n\ndef positive(A):\n    B = []\n    for x in A:\n        if x > 0:\n            B.append(x)\n    return B\n\ndef negative(A):\n    C = []\n    for x in A:\n        if x < 0:\n            C.append(x)\n    return C\n\nA = get_list()\nprint("A =", A)\nprint("B =", positive(A))\nprint("C =", negative(A))';
const L1='def first(A):\n    B = []\n    for s in A:\n        B.append(s[0])\n    return B\n\nprint(first(["Hà Nội", "Huế", "Đà Nẵng"]))';
const L2='def Tach_day(A):\n    A0 = []\n    A1 = []\n    for i in range(len(A)):\n        if i % 2 == 0:\n            A0.append(A[i])\n        else:\n            A1.append(A[i])\n    return A0, A1\n\nX, Y = Tach_day([10, 11, 12, 13, 14])\nprint(X)\nprint(Y)';
const V1='def both(m, n):\n    a, b = m, n\n    while b > 0:\n        r = a % b\n        a = b\n        b = r\n    return a, m * n // a\n\ng, k = both(12, 18)\nprint(g, k)';
const V2='def leap(y):\n    return y % 400 == 0 or y % 4 == 0 and y % 100 != 0\n\ndef valid(d, m, y):\n    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    if leap(y):\n        days[1] = 29\n    if y < 1 or m < 1 or m > 12:\n        return False\n    return 1 <= d <= days[m - 1]\n\nd = int(input("Day: "))\nm = int(input("Month: "))\ny = int(input("Year: "))\nif valid(d, m, y):\n    print("The date is right")\nelse:\n    print("The date is wrong")';

progLesson({n:28,title:"Scope of variables",name:"the scope of variables",
goals:["<b>Tell</b> a local variable from a global one.","<b>Read</b> a global variable in a function.","<b>Use</b> the keyword global."],
room:"Dòng Memory dưới ô Python chỉ hiện biến toàn cục, nên biến cục bộ không xuất hiện ở đó. Hãy chỉ cho học sinh thấy điều này.",
game:{o:GAME28,goal:"The secret room!",say:["A function is a secret room.","The room has its own boxes.","What is inside? What is outside?","Which card is right? One, two, three, say it!","Today we learn where we can see a variable."],
act:"Mục đích: biến trong hàm và biến ngoài hàm là hai biến khác nhau, dù trùng tên. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Trước khi bấm, hỏi: “Inside or outside?”. Đáp án: 1. số 10; 2. NameError; 3. <code>fish</code>; 4. <code>global fish</code>; 5. số 1; 6. <code>return key</code>."},
words:[
["Scope","/skəʊp/","x-câu-p","The scope of n is only this function."],
["Local variable","/ˈləʊkl ˈveəriəbl/","LÂU-cồ VE-ri-ơ-bồ","A local variable lives in a function."],
["Global variable","/ˈɡləʊbl ˈveəriəbl/","G-LÂU-bồ VE-ri-ơ-bồ","A global variable is outside all functions."],
["Inside","/ˌɪnˈsaɪd/","in-XAI-đ","The box is inside the room."],
["Outside","/ˌaʊtˈsaɪd/","ao-t-XAI-đ","We cannot see it from outside."],
["Global keyword","/ˈɡləʊbl ˈkiːwɜːd/","G-LÂU-bồ KI-uốt","Use the global keyword to change it."],
["NameError","/neɪm ˈerə(r)/","nâym E-rờ","NameError: Python does not know this name."]],page:"135, 136",
ask:{say:["In the game, fish was 2 inside.","What was fish outside? Why?"],act:"Câu khởi động của sách, trang 136: biến ngoài hàm có dùng được trong hàm không, và ngược lại thì sao? Chưa cần trả lời đầy đủ.",ans:["It was still 10.","They are two different boxes."]},
speak:"Phân biệt local /ˈləʊkl/ và global /ˈɡləʊbl/, cả hai đều nhấn âm đầu.",
parts:[
{id:"trong-ham",nav:"1. Local variables",p:1,min:15,h:"1. Variables in a function",steps:[
{k:"Do",m:2,say:["Close your eyes. Put a thing in your bag.","Can your friend see it? No! It is local."],act:"Cặp sách là hàm, đồ trong cặp là biến cục bộ, đồ trên bàn là biến toàn cục. Hỏi vài đồ vật: “Local or global?”",ans:["My pen is in my bag. It is local.","The book is on the table. It is global."]},
{k:"Explain",m:3,say:["We make a variable in a function. It is local.","Only this function can use it.","The function ends. The variable is gone."],act:"Nhấn mạnh: tham số cũng là biến cục bộ.",x:COLS("two",BOX("Inside: OK","The function knows n.",CODE("def f():\n    n = 10\n    print(n)\n\nf()   → 10")),BOX("Outside: error","Python does not know n.",CODE("print(n)\n→ NameError")))},
{k:"Task",m:4,src:"Hoạt động 1 trong sách, trang 136",say:["Read the program. Guess the three answers.","Then run it."],act:"func(1, 2) cho 16. Sau khi gọi, a và b bên ngoài vẫn là 1 và 2. Dòng print(n) báo NameError.",x:PICKS(OUT)+editBox("ed28a",[["Book program",HD1]],"local.py")},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 137",say:["Local or global? Say it!"],act:"Câu 2 của sách: biến trong hàm được trùng tên với biến ngoài hàm, đó vẫn là hai biến khác nhau.",x:PICKS(WH)},
quickStep(E1,"Câu 4: vẽ hai chiếc hộp cùng tên x, một trong phòng, một ngoài phòng.")],
nb:["# 1. Local variables","A variable in a function is local.","We can use it only in this function.","Outside, we get a NameError.","The same name inside and outside: two different variables."]},
{id:"ngoai-ham",nav:"2. Global variables",p:1,min:13,h:"2. Variables outside a function",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 137",say:["A variable outside all functions is global.","A function can read it.","To change it, write global first."],act:"Bấm Run, so sánh hai phần. Hàm f chỉ đọc N nên không cần global. Hàm g đổi t nên phải có global t.",x:COLS("two",BOX("Read it","No global line.",CODE("N = 10\ndef f(a, b):\n    return a + b + N")),BOX("Change it","Write global first.",CODE("t = 5\ndef g(a):\n    global t\n    t = 2 * a + 1")))+editBox("ed28b",[["Read and change",HD2]],"global.py"),ans:["f(1, 2) is 13.","t was 5. Now it is 3."]},
{k:"Task",m:3,src:"Câu hỏi mục 2 trong sách, trang 138",say:["n is 10. What does f(1, 2) show?"],act:"a = 2 × (1 + 2) = 6, cộng n = 10 được 16.",x:editBox("ed28c",[["Run it",Q2]],"read.py"),ans:["a is 6. n is 10. It shows 16."]},
{k:"Task",m:3,say:["Take away the global line. What happens?","Read the error."],act:"Không có global, Python coi count là biến cục bộ chưa có giá trị và báo UnboundLocalError.",x:editBox("ed28d",[["With global",'count = 0\ndef add_one():\n    global count\n    count = count + 1\n\nadd_one()\nadd_one()\nprint(count)'],["No global",'count = 0\ndef add_one():\n    count = count + 1\n\nadd_one()\nprint(count)']],"count.py"),ans:["With global, count is 2.","No global: we get an error."]},
quickStep(E2,"Câu 5: nối lại với chương trình vừa chạy.")],
nb:["# 2. Global variables","A variable outside all functions is global.","A function can read it.","To change it in a function:","`global <name>"]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. Where does a local variable live?","When do we need global?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["In a function.","When we change a global variable in a function."]},
{k:"Homework",m:2,src:"Luyện tập, câu 1 trong sách, trang 140",say:["Get a list of strings.","Return a list of the first characters."],act:"Ví dụ [\"Hà Nội\", \"Huế\", \"Đà Nẵng\"] cho [\"H\", \"H\", \"Đ\"].",x:CODE(L1)}]},
{id:"loc",nav:"3. Choose and split",p:2,min:13,h:"3. Make a list in a function",steps:[
backStep("local and global variables"),
{k:"Check",m:1,say:["Read your homework. Where is the list B?"],act:"Đáp án: B là biến cục bộ, return B đưa giá trị ra ngoài.",ans:["B is local. We return it."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get a list A and a number x.","Return a new list: only numbers from x up."],act:"Với A = [1, 5, 3, 8], x = 4 được [5, 8].",x:editBox("ed28e",[["Empty",""],["Answer",N1]],"select.py"),ans:["B is a local list. We append and return."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Split a string into words. Then change the letters.","0: big letters. 1: small letters. 2: big first letters."],act:"Dùng split, upper, lower, title. Hàm Tach_tu(Str, c) đặt tên theo sách.",x:editBox("ed28f",[["Empty",""],["Answer",N2]],"words.py"),ans:["HELLO WORLD. hello world. Hello World."]},
quickStep(E3,"Câu 3: đặt B = [] sai chỗ là lỗi hay gặp.")],
nb:["# 3. Make a list in a function","`def select(A, x):","`    B = []        # local","`    …","`    return B","`s.title() → Big First Letters"]},
{id:"thuc-hanh",nav:"4. Three functions",p:2,min:14,h:"4. One job, one function",steps:[
{k:"Task",m:11,src:"Thực hành, nhiệm vụ 3 trong sách",say:["Job 1: get a list of integers.","Job 2: make a list of the positive numbers.","Job 3: make a list of the negative numbers."],act:"Chia lớp thành ba nhóm, mỗi nhóm viết một hàm, sau đó ghép lại thành một chương trình. Nhập 3 -1 0 5 -7 thì B = [3, 5], C = [-1, -7]. Số 0 không thuộc danh sách nào.",x:editBox("ed28g",[["Empty",""],["Answer",N3]],"three.py"),ans:["We have three functions.","The main program is only four lines."]},
{k:"Ask",m:3,say:["Two functions have a variable x. Is it a problem?"],act:"Không sao, vì x trong mỗi hàm là biến cục bộ riêng. Nhờ vậy ba nhóm viết độc lập mà ghép vào vẫn chạy.",ans:["No. Each function has its own x."]}],
nb:["# 4. One job, one function","Cut the program into jobs. Write one function for each job.","Send values in with parameters. Take values out with return."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Luyện tập, câu 2 trong sách, trang 140",say:["Tach_day gets one list. It returns two lists.","List 1: elements with even indexes.","List 2: elements with odd indexes."],act:"Với [10, 11, 12, 13, 14] được [10, 12, 14] và [11, 13]. Đây là lần đầu hàm trả lại hai giá trị: return A0, A1. Nhấn mạnh xét chỉ số chẵn lẻ, không phải giá trị chẵn lẻ.",x:editBox("ed28h",[["Empty",""],["Answer",L2]],"two_lists.py"),ans:["We look at the index i, not the value.","Return A0, A1."]},
quickStep(E4,"Câu 4: ƯCLN × BCNN = m × n, gợi ý cho bài về nhà."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","A function can return two values.","`return A0, A1","`X, Y = Tach_day(A)"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ scope, local, global.",x:COLS("three",...["A local variable lives in a ___.","A function can ___ a global variable.","To change it, we write ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 140",say:["Write the homework, please.","You did a great job. See you next time!"],act:`Câu 1: hàm trả lại ước chung lớn nhất và bội chung nhỏ nhất. Với 12 và 18 được 6 và 36.${CODE(V1)}Câu 2: nhập ngày, tháng, năm, cho biết ngày đó có thật không. 29 2 2023 là sai, 29 2 2024 là đúng.${CODE(V2)}`}],
nb:["# Homework","1. Write one function. It returns the GCD and the LCM of two numbers.","2. Get a day, a month and a year. Is the date right or wrong?"]}],
score:[...E1,...E2,...E3,...E4,...WH,...OUT]});
}
