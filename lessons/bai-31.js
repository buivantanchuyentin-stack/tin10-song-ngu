{
const PR=CHOOSE("31a",["Prime","Not prime"],[["2",0,"2 is the first prime number."],["1",1,"1 is special. It is not prime."],["9",1,"9 is 3 times 3."],["13",0,"Only 1 and 13."],["21",1,"21 is 3 times 7."]]);
const DE=CHOOSE("31b",["No real root","One root","Two roots"],[["d = 9",2,"d is positive.","d is 9."],["d = 0",1,"d is zero.","d is 0."],["d = -7",0,"d is negative.","d is minus 7."],["x² − 5x + 6 = 0",2,"25 − 24 is 1.","x squared, minus 5 x, plus 6, is 0."],["x² + 1 = 0",0,"0 − 4 is negative.","x squared, plus 1, is 0."]]);
const E1=quizSet("31e",[
["Which list is the prime factorization of 12?",["[3, 4]","[2, 6]","[2, 2, 3]","[1, 12]"],2,"2, 2 and 3 are all prime."],
["We start with k = ___.",["2","0","1","n"],0,"2 is the first prime number."],
["n % k is 0. What do we do?",["Add 1 to k.","Stop the program.","Set n to 0.","Put k in the list. Then divide n by k."],3,"k is a factor of n."],
["n % k is not 0. What do we do?",["Divide n by k.","Add 1 to k.","Put k in the list.","Stop."],1,"Try the next number."],
["When does the loop stop?",["n is 0","n is 1","k is 1","k is 10"],1,"Nothing is left to divide."]]);
const E2=quizSet("31f",[
["n is 7. What is the list?",["[7]","[1, 7]","[]","[7, 1]"],0,"7 is prime."],
["The list has one element. What is n?",["n is 1","n is even","n is a prime number","n is big"],2,"Only n itself is in it."],
["n is 1. What is the list?",["[1]","[0]","[1, 1]","[]"],3,"The loop does not start."],
["Why do we use // and not / ?",["It is faster to type.","We want an integer.","/ is an error.","No reason"],1,"12 / 2 is 6.0. 12 // 2 is 6.","Why do we use two lines, not one line?"],
["What is the factorization of 100?",["[2, 2, 5, 5]","[10, 10]","[4, 25]","[2, 5, 10]"],0,"2 × 2 × 5 × 5 = 100"]]);
const E3=quizSet("31g",[
["ax + b = 0, and a is not 0. What is x?",["b / a","a / b","-b / a","b - a"],2,"Move b, then divide by a.","a x plus b is 0, and a is not 0. What is x?"],
["a is 0 and b is 5. How many solutions?",["None","One","Two","Every number"],0,"5 is never 0."],
["a is 0 and b is 0. Which x is right?",["Only 0","No number","Only 1","Every number"],3,"0 is 0 for every x."],
["What is the discriminant?",["<code>b + 4 * a * c</code>","<code>b * b - 4 * a * c</code>","<code>2 * a * b</code>","<code>-b / a</code>"],1,"It tells us the number of roots."],
["We need a square root. What do we write?",["<code>d * 2</code>","<code>d / 2</code>","<code>d ** 0.5</code>","<code>d ** 2</code>"],2,"0.5 is one half."]]);
const E4=quizSet("31h",[
["We ask again until a is more than 0. Which loop?",["for","while","No loop","if"],1,"We do not know how many times."],
["The condition for asking again is ___.",["a > 0","a == 1","a != 0","a <= 0"],3,"a is not OK. Ask again."],
["How many loops do we need for a multiplication table 1 to 5?",["Two loops, one in the other","One","None","Five"],0,"One for the rows, one for the columns."],
["Which year is a leap year?",["2023","1900","2024","2100"],2,"2024 divides by 4, not by 100."],
["What is the GCD of 12 and 18?",["3","6","36","2"],1,"6 divides both."]]);
const N1='n = int(input("n = "))\nm = n\nk = 2\nNT = []\nwhile m > 1:\n    while m % k == 0:\n        NT.append(k)\n        m = m // k\n    k = k + 1\n\nif len(NT) == 0:\n    print("n is 1")\nelif len(NT) == 1:\n    print("It is a prime number")\nelse:\n    print("Factors:", NT)';
const G1='def GiaiPT1(b, c):\n    if b == 0:\n        if c == 0:\n            print("Every x is a solution")\n        else:\n            print("No solution")\n    else:\n        print("x =", -c / b)\n\n';
const G2='def GiaiPT2(a, b, c):\n    d = b * b - 4 * a * c\n    if d < 0:\n        print("No real root")\n    elif d == 0:\n        print("One root: x =", -b / (2 * a))\n    else:\n        x1 = (-b - d ** 0.5) / (2 * a)\n        x2 = (-b + d ** 0.5) / (2 * a)\n        print("Two roots:", x1, x2)\n\n';
const NH='def NhapDL():\n    a = float(input("a = "))\n    b = float(input("b = "))\n    c = float(input("c = "))\n    return a, b, c\n\n';
const N2=NH+G1+G2+'a, b, c = NhapDL()\nif a == 0:\n    GiaiPT1(b, c)\nelse:\n    GiaiPT2(a, b, c)';
const T1=G1+'GiaiPT1(2, 4)\nGiaiPT1(0, 5)\nGiaiPT1(0, 0)';
const T2=G2+'GiaiPT2(1, -5, 6)\nGiaiPT2(1, 2, 1)\nGiaiPT2(1, 0, 1)';
const L1='a = float(input("Type a: "))\nwhile a <= 0:\n    print("a must be more than 0")\n    a = float(input("Type a: "))\nprint("Thank you! a =", a)';
const L2='for i in range(1, 11):\n    for j in range(1, 6):\n        print(j, "x", i, "=", i * j, end="\\t")\n    print()\nprint()\nfor i in range(1, 11):\n    for j in range(6, 11):\n        print(j, "x", i, "=", i * j, end="\\t")\n    print()';
const V1='def leap(y):\n    return y % 400 == 0 or y % 4 == 0 and y % 100 != 0\n\nY1 = int(input("From year: "))\nY2 = int(input("To year: "))\nS = 0\nfor y in range(Y1, Y2 + 1):\n    if leap(y):\n        S = S + 1\nprint(S, "leap years")';
const V2='def gcd(a, b):\n    while b > 0:\n        r = a % b\n        a = b\n        b = r\n    return a\n\nm = int(input("m = "))\nn = int(input("n = "))\nprint("GCD:", gcd(m, n))';

progLesson({n:31,title:"Practice writing simple programs",name:"two real programs",
goals:["<b>Break</b> a number into prime numbers.","<b>Solve</b> an equation with Python.","<b>Cut</b> a program into functions."],
room:"Bài thực hành: dành phần lớn thời gian cho học sinh gõ và chạy. Có thể cho làm theo cặp, một em gõ, một em đọc và kiểm tra.",
game:{o:GAME31,goal:"Number detective!",say:["You are a detective. The numbers have secrets!","Find the prime number!","Which card is right? One, two, three, say it!","Oh! 12 is 2 times 2 times 3.","Today Python does this work for us."],
act:"Mục đích: nhớ lại số nguyên tố, phân tích thừa số nguyên tố và công thức nghiệm trước khi viết chương trình. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. số 7; 2. <code>2 * 2 * 3</code>; 3. <code>n // k</code>; 4. <code>-b / a</code>; 5. <code>a == 0</code>; 6. <code>b * b - 4 * a * c</code>."},
words:[
["Prime number","/praɪm ˈnʌmbə(r)/","p-rai-m NĂM-bờ","7 is a prime number."],
["Linear equation","/ˈlɪniə(r) ɪˈkweɪʒn/","LI-ni-ờ i-QUÂY-zần","2x + 4 = 0 is a linear equation."],
["Quadratic equation","/kwɒˈdrætɪk ɪˈkweɪʒn/","quo-Đ-RE-tích i-QUÂY-zần","A quadratic equation has x squared."],
["Coefficient","/ˌkəʊɪˈfɪʃnt/","câu-i-PHI-sần-t","In 2x + 4, the coefficient of x is 2."],
["Solution / Root","/səˈluːʃn/, /ruːt/","xờ-LU-sần, ru-t","The solution is x = -2."],
["Prime factorization","/praɪm ˌfæktəraɪˈzeɪʃn/","p-rai-m phéc-tơ-rai-ZÂY-sần","12 = 2 × 2 × 3 is prime factorization."],
["Discriminant","/dɪˈskrɪmɪnənt/","đi-X-K-RI-mi-nần-t","The discriminant tells us the number of roots."]],page:"147, 148",
ask:{say:["Break 60 into prime numbers. How do you do it?","Tell me the steps."],act:"Cho học sinh làm tính chia cột trên bảng: 60, 30, 15, 5, 1. Chỉ ra đây là một vòng lặp.",ans:["Divide by 2. Divide by 2 again.","Then 3. Then 5. We get 2, 2, 3, 5."]},
speak:"Equation có âm /ʒ/. Solution là nghiệm nói chung, root thường dùng cho phương trình bậc hai.",
parts:[
{id:"phan-tich",nav:"1. The idea",p:1,min:15,h:"1. Break a number into primes",steps:[
{k:"Task",m:3,say:["Prime or not prime? Say it!"],act:"Nhắc lại: số nguyên tố lớn hơn 1, chỉ chia hết cho 1 và chính nó.",x:PICKS(PR)},
{k:"Explain",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Start with k = 2. The list is empty.","Can we divide by k? Put k in the list. Divide.","If not, add 1 to k. Stop when m is 1."],act:"Làm bảng với m = 60. Hỏi: vì sao không cần kiểm tra k có phải số nguyên tố? Vì các thừa số nhỏ hơn đã được chia hết trước đó.",x:TABLE(["m","k","The list"],[["60","2","[2]"],["30","2","[2, 2]"],["15","3","[2, 2, 3]"],["5","5","[2, 2, 3, 5]"],["1","Stop","[2, 2, 3, 5]"]])},
{k:"Task",m:5,say:["Do the same table for 100.","Use a pencil, not the computer."],act:"Đáp án: 100, 50, 25, 5, 1, danh sách [2, 2, 5, 5].",ans:["2, 2, 5, 5."]},
quickStep(E1,"Câu 3 và 4 là hai nhánh của thuật toán.")],
nb:["# 1. Break a number into primes","Start: k = 2, an empty list.","Can m be divided by k? Put k in the list. Divide m by k.","If not, add 1 to k.","Stop when m is 1."]},
{id:"viet-ct",nav:"2. The program",p:1,min:13,h:"2. Write the program",steps:[
{k:"Task",m:10,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Now write the program in Python.","Look at the list. How many elements? 0, 1 or more?"],act:"Thử với 1 (danh sách rỗng), 7 (số nguyên tố), 12, 100. Dùng m là bản sao của n để giữ lại giá trị n ban đầu.",x:editBox("ed31a",[["Empty",""],["Answer",N1]],"factors.py"),ans:["1: the list is empty.","7: it is a prime number.","100: 2, 2, 5, 5."]},
quickStep(E2,"Câu 4: hỏi thêm 7 // 2 bằng mấy.")],
nb:["# 2. The program","`while m > 1:","`    while m % k == 0:","`        NT.append(k)","`        m = m // k","`    k = k + 1"]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Break 18 into prime numbers. Say it!","What about 13?"],act:"18 là 2, 3, 3. Số 13 là số nguyên tố.",ans:["2, 3, 3.","13 is a prime number."]},
{k:"Homework",m:2,src:"Luyện tập, câu 1 trong sách, trang 152",say:["Get a number a. It must be more than 0.","If not, ask again and again."],act:"Dùng while vì chưa biết phải hỏi mấy lần.",x:CODE(L1)}]},
{id:"pt-bac-nhat",nav:"3. Equations",p:2,min:13,h:"3. Solve an equation",steps:[
backStep("prime factorization"),
{k:"Check",m:1,say:["Read your homework. Which loop did you use?"],act:"Đáp án: while a <= 0.",ans:["A while loop."]},
{k:"Explain",m:4,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Look at ax² + bx + c = 0.","a is 0? It is a linear equation: bx + c = 0.","a is not 0? Find the discriminant d."],act:"Vẽ sơ đồ cây lên bảng, hỏi từng nhánh: “How many roots?”",x:COLS("two",BOX("a is 0: linear","<b>b is not 0:</b> x = -c / b","<b>b is 0, c is not 0:</b> no solution","<b>b is 0, c is 0:</b> every x is a solution"),BOX("a is not 0: quadratic",CODE("d = b * b - 4 * a * c"),"<b>d is negative:</b> no real root","<b>d is 0:</b> one root","<b>d is positive:</b> two roots"))},
{k:"Task",m:4,say:["How many roots? Say it!","Then run the linear function."],act:"Chương trình thử hàm GiaiPT1 với ba trường hợp: x = -2.0, vô nghiệm, vô số nghiệm.",x:PICKS(DE)+editBox("ed31b",[["Linear",T1]],"linear.py")},
quickStep(E3,"Câu 5: d ** 0.5 là căn bậc hai của d.")],
nb:["# 3. Solve ax² + bx + c = 0","`d = b * b - 4 * a * c","d < 0: no real root.","d = 0: one root.","`x = -b / (2 * a)","d > 0: two roots.","`x1 = (-b - d ** 0.5) / (2 * a)","`x2 = (-b + d ** 0.5) / (2 * a)"]},
{id:"thuc-hanh",nav:"4. Three functions",p:2,min:14,h:"4. Put it together",steps:[
{k:"Task",m:11,src:"Thực hành, nhiệm vụ 2 trong sách",say:["We need three functions.","One gets the data. One solves the linear equation.","One solves the quadratic equation."],act:"Tên hàm theo sách: NhapDL, GiaiPT1, GiaiPT2. Nút Quadratic là phần khó nhất, có thể cho lớp yếu bắt đầu từ đó. Dữ liệu thử: 1 -5 6 (2.0 và 3.0), 1 2 1 (-1.0), 1 0 1 (vô nghiệm), 0 2 4 (-2.0), 0 0 5 (vô nghiệm).",x:editBox("ed31c",[["Empty",""],["Quadratic",T2],["Answer",N2]],"equation.py"),ans:["1, -5, 6: two roots, 2 and 3.","1, 0, 1: no real root."]},
{k:"Ask",m:3,say:["Which test data did you use?","Did you test a = 0?"],act:"Nối với Bài 30: mỗi nhánh if phải có ít nhất một bộ dữ liệu thử.",ans:["Yes. 0, 2, 4. The answer is -2."]}],
nb:["# 4. Put it together","`a, b, c = NhapDL()","`if a == 0:","`    GiaiPT1(b, c)","`else:","`    GiaiPT2(a, b, c)","Test each part of the if."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Luyện tập, câu 2 trong sách, trang 152",say:["Show the multiplication tables.","First 1 to 5. Then 6 to 10."],act:"Hai vòng lặp lồng nhau. Lệnh end=\"\\t\" thêm một khoảng cách lớn để các cột thẳng hàng, print() để xuống dòng.",x:editBox("ed31d",[["Empty",""],["Answer",L2]],"tables.py"),ans:["We need two loops.","print() makes a new line."]},
quickStep(E4,"Câu 4 và 5 chuẩn bị cho bài về nhà."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","A loop in a loop: rows and columns.",'`print(i * j, end="\\t")   # stay on the line',"`print()                  # new line"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ prime, equation, solution.",x:COLS("three",...["7 is a ___ number.","d is 0. We have ___ root.","If a is 0, it is a ___ equation."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 152",say:["Write the homework, please.","You are real programmers now. See you!"],act:`Câu 1: đếm số năm nhuận từ năm Y1 đến năm Y2. Từ 2001 đến 2100 có 24 năm nhuận.${CODE(V1)}Câu 2: tìm ước chung lớn nhất bằng phép chia lấy dư.${CODE(V2)}`}],
nb:["# Homework","1. Get two years. Count the leap years from the first to the second.","2. Get m and n. Find the GCD. Use mod."]}],
score:[...E1,...E2,...E3,...E4,...PR,...DE]});
}
