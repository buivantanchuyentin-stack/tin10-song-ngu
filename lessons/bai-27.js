{
const WHO=CHOOSE("27a",["Parameter","Argument"],[["`def f(a, b, c):   → a",0,"It is in the def line."],["`f(1, 2, 3)   → 1",1,"It is in the call."],["The door of the machine",0,"It waits for a value."],["The thing we put in",1,"It is a real value."],["`f(x, y, z)   → x",1,"We give the value of x."]]);
const OK=CHOOSE("27b",["It works","An error"],[["`f(10, 5)",0,"10 plus 2 times 5 is 20."],["`f(10)",1,"One argument is missing."],["`f(1, 2, 3)",1,"One argument too many."],["`f(10, a)   (a is 5)",0,"a has a value. The answer is 20."],["`f(10, b)   (no b)",1,"NameError. There is no b."]]);
const E1=quizSet("27e",[
["Where is a parameter?",["In the function call","In the def line","In the return line","After the program"],1,"It is a name in the brackets."],
["In add(2, 3), what are 2 and 3?",["Parameters","Functions","Arguments","Loops"],2,"They are the real values."],
["<code>def f(a, b, c):</code> How many arguments do we need?",["3","1","2","0"],0,"One for each parameter.","How many arguments do we need?"],
["We have too many arguments. What do we get?",["NameError","IndexError","ValueError","TypeError"],3,"The numbers must match."],
["<code>def minus(a, b): return a - b</code> What is minus(2, 5)?",["3","7","-3","-7"],2,"a is 2. b is 5.","What is minus 2, 5?"]]);
const E2=quizSet("27f",[
["What is a subprogram?",["A big program","A game","A small part with one job","An error"],2,"A function is a subprogram."],
["Why is a function good?",["We write the code again and again.","We write one time and use many times.","It is always short.","It has no errors."],1,"We call this: reuse."],
["We want the primes from m to n. Which range?",["<code>range(m, n + 1)</code>","<code>range(m, n)</code>","<code>range(n, m)</code>","<code>range(1, n)</code>"],0,"It stops before n + 1. So n is in it."],
["There is a bug in a function. Where do we fix it?",["In every call","In the input","In a new file","In the function, one time"],3,"All the calls are OK after that."],
["The main program calls prime(k). What does it get?",["A list","True or False","A string","A loop"],1,"Then we use it in an if."]]);
const E3=quizSet("27g",[
["f_sum has two parameters: A and b. b is 0. What does it add?",["All the numbers","Only positive numbers","Only negative numbers","Nothing"],0,"b is like a button: 0 means all."],
["A is [1, -2, 3]. What is f_sum(A, 1)?",["2","1","4","6"],2,"Only 1 and 3."],
["What does f_dem give for one-two-three with a line?",["1","3","2","11"],1,"Split gives three parts."],
["The parameter is a list. What can the argument be?",["Only an empty list","A number","A string only","Any list"],3,"That is why functions are useful."],
["Which line gives the number of words?",["<code>msg.split()</code>","<code>len(msg)</code>","<code>len(msg.split())</code>","<code>msg.count()</code>"],2,"First cut, then count the parts."]]);
const E4=quizSet("27h",[
["What is power(1, 2, 3)? It gives a + b, to the power of c.",["9","6","8","27"],3,"3 × 3 × 3 = 27"],
["The user types 5 and 7 on one line. What do we do first?",["Split the string","Add them","Use int on the line","Print them"],0,"Then use int for each part."],
["Which line makes a string with big letters?",["<code>s.lower()</code>","<code>s.upper()</code>","<code>s.title()</code>","<code>s.sort()</code>"],1,"Upper: big letters. Lower: small letters."],
["Can a function have no parameter?",["No, never","Only with return","Yes, it can","Only one time"],2,"Example: meeting()."],
["merge_str(\"AB\", \"12\") gives ___.",["AB12","A1B2","1A2B","BA21"],1,"One from the first, one from the second."]]);
const PR='def prime(n):\n    if n < 2:\n        return False\n    for k in range(2, n):\n        if n % k == 0:\n            return False\n    return True\n\n';
const H2=PR+'n = int(input("n = "))\nfor k in range(1, n + 1):\n    if prime(k):\n        print(k, end=" ")';
const H3=PR+'m = int(input("m = "))\nn = int(input("n = "))\nfor k in range(m, n + 1):\n    if prime(k):\n        print(k, end=" ")';
const N1='def f_sum(A, b):\n    S = 0\n    for x in A:\n        if b == 0 or x > 0:\n            S = S + x\n    return S\n\nA = [1, -2, 3, -4, 5]\nprint(f_sum(A, 0))\nprint(f_sum(A, 1))';
const N2='def f_dem(msg, sep):\n    A = msg.split(sep)\n    return len(A)\n\nprint(f_dem("Mùa thu lịch sử", " "))\nprint(f_dem("Mùa thu lịch sử", "-"))';
const N3='def merge_str(s1, s2):\n    s = ""\n    k = min(len(s1), len(s2))\n    for i in range(k):\n        s = s + s1[i] + s2[i]\n    return s + s1[k:] + s2[k:]\n\nprint(merge_str("1111", "0000"))\nprint(merge_str("ABCD", "12"))';
const L1='def power(a, b, c):\n    return (a + b) ** c\n\nprint(power(1, 2, 3))';
const L2='def total(s):\n    S = 0\n    for x in s.split():\n        S = S + int(x)\n    return S\n\nline = input("Type numbers: ")\nprint("Sum:", total(line))';
const V1='def gcd(a, b):\n    while b > 0:\n        r = a % b\n        a = b\n        b = r\n    return a\n\nA = input("Two numbers: ").split(",")\nprint(gcd(int(A[0]), int(A[1])))';
const V2='def change(name, c):\n    if c == 0:\n        return name.upper()\n    else:\n        return name.lower()\n\nprint(change("Nguyễn Văn An", 0))\nprint(change("Nguyễn Văn An", 1))';

progLesson({n:27,title:"Function parameters",name:"parameters",
goals:["<b>Tell</b> a parameter from an argument.","<b>Call</b> a function with the right arguments.","<b>Use</b> functions in a big program."],
room:"Khi gọi sai số lượng đối số, cho học sinh đọc to câu báo lỗi của Python, câu này nói rõ thiếu hay thừa.",
game:{o:GAME27,goal:"Feed the machine!",say:["Every machine has doors.","Put the right thing in the right door!","How many doors? How many things?","Which card is right? One, two, three, say it!","The door is a parameter. The thing is an argument."],
act:"Mục đích: phân biệt tham số (tên cửa, ở dòng def) và đối số (thứ đưa vào khi gọi); số lượng và thứ tự phải khớp. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>cook(\"fish\", 3)</code>; 2. <code>add(a, b, c)</code>; 3. <code>minus(10, 3)</code>; 4. <code>x</code>; 5. <code>hi(x)</code>; 6. Arguments."},
words:[
["Parameter","/pəˈræmɪtə(r)/","pơ-RE-mi-tờ","A parameter is in the def line."],
["Argument","/ˈɑːɡjumənt/","A-giu-mần-t","An argument is in the function call."],
["Subprogram","/ˌsʌbˈprəʊɡræm/","xắp-P-RÂU-g-rem","A function is a subprogram."],
["Reuse","/ˌriːˈjuːz/","ri-DIU-z","We reuse a function many times."],
["Logical block","/ˈlɒdʒɪkl blɒk/","LO-gi-cồ b-lóc","Each function is a logical block."]],page:"131",
ask:{say:["Look: def f(a, b, c). Then f(1, 2, 3).","Which are the doors? Which are the things?"],act:"Câu khởi động của sách, trang 131: phân biệt tham số và đối số. Để học sinh chỉ lên bảng.",ans:["a, b, c are the doors.","1, 2, 3 are the things."]},
speak:"Argument nhấn âm đầu. Reuse là động từ, đọc /z/ ở cuối.",
parts:[
{id:"tham-so",nav:"1. Parameters",p:1,min:15,h:"1. Parameters and arguments",steps:[
{k:"Do",m:2,say:["Two chairs here: chair a and chair b.","I call minus(10, 3). Who sits on chair a?"],act:"Hai em cầm số 10 và 3, ngồi vào ghế theo đúng thứ tự. Đổi chỗ hai em, cả lớp nói kết quả mới: 3 − 10 = −7. Ghế là tham số, bạn ngồi là đối số.",ans:["10 sits on chair a.","3 sits on chair b. The answer is 7."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 131",say:["The parameters are names in the def line.","The arguments are values in the call.","The first value goes to the first name."],act:"Ví dụ của sách: f(1, 2, 3) cho 6. Gọi bằng biến cũng được: x, y, z = 10, 20, 5 thì f(x, y, z) cho 35.",x:COLS("two",BOX("Parameters","Names. They wait for values.",CODE("def f(a, b, c):\n    return a + b + c")),BOX("Arguments","Real values.",CODE("f(1, 2, 3)       → 6\nx, y, z = 10, 20, 5\nf(x, y, z)       → 35")))},
{k:"Task",m:3,say:["Parameter or argument? Say it!"],act:"Quy ước: parameter thì hai tay làm hình cánh cửa, argument thì giơ nắm tay như cầm một vật.",x:PICKS(WHO)},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 132",say:["Here f(x, y) gives x + 2 times y.","Does the call work?"],act:"Câu 1 của sách: hàm có một tham số thì không gọi được với hai đối số. Câu 2: f(10, a) chạy được nếu a đã có giá trị.",x:PICKS(OK)+shellBox("k27",["def f(x, y):\n    return x + 2 * y","f(10, 5)","f(10)","a = 5","f(10, a)"],1)},
quickStep(E1,"Câu 5: thứ tự đối số quyết định kết quả.")],
nb:["# 1. Parameters and arguments","Parameter: a name in the def line.","Argument: a value in the call.","`def add(a, b):   ← a, b: parameters","`add(2, 3)        ← 2, 3: arguments","The number of arguments must match."]},
{id:"chuong-trinh-con",nav:"2. Subprograms",p:1,min:13,h:"2. Small jobs in a big program",steps:[
{k:"Explain",m:3,src:"Hoạt động 2 trong sách, trang 132",say:["A big job is hard. Cut it into small jobs.","One small job, one function.","The program is short and easy to read."],act:"Ví dụ đời thường: nấu bữa cơm gồm nấu cơm, luộc rau, rán cá. Mỗi việc nhỏ là một chương trình con.",x:COLS("three",BOX("Easy to read","A good name tells us the job."),BOX("Reuse","Write one time. Call many times."),BOX("Easy to fix","Fix one function, not the whole program.")),ans:["Cook rice, cook fish, make soup."]},
{k:"Task",m:4,src:"Hoạt động 2 trong sách, trang 132",say:["We have the function prime.","Now show all the primes up to n."],act:"Hàm prime lấy từ Bài 26. Chương trình chính chỉ còn vài dòng. Với n = 20: 2 3 5 7 11 13 17 19.",x:editBox("ed27a",[["Start here",PR],["Answer",H2]],"primes.py"),ans:["A for loop from 1 to n. Is k prime? Show it."]},
{k:"Task",m:3,src:"Câu hỏi mục 2 trong sách, trang 133",say:["Change it: show the primes from m to n.","Do we change the function?"],act:"Không cần sửa hàm prime, chỉ sửa chương trình chính. Với m = 10, n = 20: 11 13 17 19.",x:editBox("ed27b",[["Answer",H3]],"primes2.py"),ans:["No! We only change the range."]},
quickStep(E2,"Câu 4: đây là lợi ích lớn nhất của hàm.")],
nb:["# 2. Subprograms","A function is a small program with one job.","Good: easy to read, reuse, easy to fix."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What is a parameter?","What is an argument?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["A name in the def line.","A value in the call."]},
{k:"Homework",m:2,src:"Luyện tập, câu 1 trong sách, trang 135",say:["Write power(a, b, c).","It returns a + b, to the power of c."],act:"power(1, 2, 3) cho 27.",x:CODE(L1)}]},
{id:"hai-ham",nav:"3. Sum and count",p:2,min:13,h:"3. Two useful functions",steps:[
backStep("parameters and arguments"),
{k:"Check",m:1,say:["Read your homework. What is power(2, 3, 2)?"],act:"Đáp án: 25.",ans:["It is 25."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["f_sum has two parameters: a list and b.","b is 0: add all the numbers.","b is not 0: add only the positive numbers."],act:"Tham số b giống một công tắc chọn cách làm. Với [1, −2, 3, −4, 5] được 3 và 9.",x:editBox("ed27c",[["Empty",""],["Answer",N1]],"f_sum.py"),ans:["All the numbers: 3.","Only the positive numbers: 9."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 2 trong sách",say:["f_dem counts the words in a string.","The second parameter is the separator."],act:"Ví dụ của sách: \"Mùa thu lịch sử\" với dấu cách cho 4, với dấu \"-\" cho 1.",x:editBox("ed27d",[["Empty",""],["Answer",N2]],"f_dem.py"),ans:["Split the string. Then count with len."]},
quickStep(E3,"Câu 1: hỏi thêm ví dụ công tắc trong đời sống.")],
nb:["# 3. Two useful functions","`f_sum(A, b)      → the sum of a list","`f_dem(msg, sep)  → the number of words","A parameter can be a number, a string or a list."]},
{id:"thuc-hanh",nav:"4. Mix two strings",p:2,min:14,h:"4. Mix two strings",steps:[
{k:"Do",m:3,say:["Two teams, two lines. Make one line!","One from team A, one from team B, again and again."],act:"Đội A bốn em, đội B hai em. Trộn thành A B A B A A, các em còn dư đứng ở cuối. Đây chính là thuật toán của merge_str.",ans:["A, B, A, B, A, A."]},
{k:"Task",m:9,src:"Thực hành, nhiệm vụ 3 trong sách",say:["Write merge_str(s1, s2).","Take one character from s1, then one from s2.","One string is longer? Put the rest at the end."],act:"Ví dụ của sách: \"1111\" và \"0000\" cho \"10101010\". Trong chương trình mẫu, s1[k:] là phần của s1 từ chỉ số k đến hết. Cách viết này mới với học sinh, có thể thay bằng một vòng for nối nốt phần còn lại.",x:editBox("ed27e",[["Empty",""],["Answer",N3]],"merge.py"),ans:["1111 and 0000 make 10101010.","ABCD and 12 make A1B2CD."]},
{k:"Ask",m:2,say:["How many parameters? What is the return value?"],act:"Cho học sinh nói theo cặp rồi mời một cặp trả lời.",ans:["Two parameters. They are strings.","It returns a new string."]}],
nb:["# 4. Mix two strings",'`merge_str("1111", "0000") → "10101010"',"`for i in range(k):","`    s = s + s1[i] + s2[i]","Then add the rest of the longer string."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Luyện tập, câu 2 trong sách, trang 135",say:["Get numbers on one line. Show the sum.","Write a function for it. What is the parameter?"],act:"Tham số là cả dòng vừa nhập, hàm tự tách và cộng. Nhập 5 7 thì hiện 12. Nên cho học sinh viết 5 phút, sau đó hai em đổi máy và gọi thử hàm của nhau.",x:editBox("ed27f",[["Empty",""],["Answer",L2]],"total.py"),ans:["The parameter is a string: the line.","The function returns the sum."]},
quickStep(E4,"Câu 5: nối lại với hoạt động trộn hai hàng."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`s.upper() → big letters","`s.lower() → small letters"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ parameter, argument.",x:COLS("three",...["A parameter is in the ___ line.","An argument is in the ___.","A function is good because ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 135",say:["Write the homework, please.","Great job, everyone. Goodbye!"],act:`Câu 1: hai số cách nhau dấu phẩy, tìm ước chung lớn nhất. Với 12,18 được 6.${CODE(V1)}Câu 2: c = 0 thì đổi thành chữ hoa, c khác 0 thì đổi thành chữ thường.${CODE(V2)}`}],
nb:["# Homework","1. Get two numbers with a comma. Find the biggest number that divides both.","2. Write change(name, c). c is 0: big letters. c is not 0: small letters."]}],
score:[...E1,...E2,...E3,...E4,...WHO,...OK]});
}
