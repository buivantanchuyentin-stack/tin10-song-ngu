{
const FN=CHOOSE("26a",["float","str","len","list"],[["It changes 5 to the string 5.",1,"We get a string."],["It changes the string 2.5 to a number.",0,"We get a number with a point."],["It counts the elements.",2,"It works for strings and lists."],["It changes CAT to a list: C, A, T.",3,"One letter, one element."]]);
const PART=CHOOSE("26b",["Name","Parameter","Block","Return value"],[["`square",0,"We use the name to call it."],["`n",1,"It is in the round brackets."],["`k = n * n",2,"The indented lines are the block."],["`k   (after return)",3,"It goes back to us."]]);
const E1=quizSet("26e",[
["What is after the name of a function?",["A star","A colon","Square brackets","Round brackets"],3,"Example: print, then round brackets."],
["Which one is a built-in function?",["<code>len()</code>","<code>if</code>","<code>while</code>","<code>and</code>"],0,"We can use it right away."],
["What does int(\"12\") give?",["the string 12","the integer 12","an error","12.0"],1,"Int changes a string to an integer."],
["Which word starts a new function?",["function","make","def","return"],2,"It is very short: def."],
["What is at the end of the def line?",["a comma","a colon","a point","nothing"],1,"Then indent the block."]]);
const E2=quizSet("26f",[
["What does return do?",["It gives a value back.","It starts the loop again.","It deletes the function.","It asks a question."],0,"It also ends the function."],
["A function has no return. What does it give back?",["0","an error","None","True"],2,"None means: nothing."],
["We make a function, but we never call it. What happens?",["An error","It runs one time.","It runs two times.","Nothing"],3,"A function waits for a call."],
["<code>def f(n): return n + 1</code> What is f(4)?",["4","5","n + 1","41"],1,"4 goes to n.","What is f of 4?"],
["There is a print after return. What happens?",["It never runs.","It runs first.","It runs two times.","It is an error."],0,"Return ends the function."]]);
const E3=quizSet("26g",[
["What does prime(7) give?",["7","False","True","None"],2,"7 is a prime number."],
["What does prime(1) give?",["True","False","1","An error"],1,"1 is not a prime number."],
["n is prime. How many divisors are smaller than n?",["Zero","Two","Many","One"],3,"Only number 1."],
["Which divisor of 9 shows us: 9 is not prime?",["3","2","1","5"],0,"3 times 3 is 9."],
["Why do we write a function for this?",["It looks nice.","Python wants it.","We can use it again.","It is slow."],2,"Write it one time. Use it many times."]]);
const E4=quizSet("26h",[
["Which numbers are prime divisors of 12?",["1, 2, 3","2, 3, 4, 6","2, 6","2, 3"],3,"4 and 6 are not prime."],
["How many digits are in 0101abc?",["7","4","3","2"],1,"0, 1, 0, 1."],
["A function has two return lines. How many of them run in one call?",["One","Two","Zero","It is an error."],0,"The first return ends the function."],
["Which condition asks: is ch a small letter?",["<code>ch > \"a\"</code>","<code>ch == \"a\"</code>","<code>\"a\" <= ch <= \"z\"</code>","<code>\"A\" <= ch <= \"Z\"</code>"],2,"From a to z."],
["Which line calls the function hello?",["<code>def hello():</code>","<code>hello()</code>","<code>hello</code>","<code>return hello</code>"],1,"The name and round brackets."]]);
const T1='def inp():\n    name = input("Your name: ")\n    return name\n\nprint("Hello", inp())';
const T2='def show(n):\n    for k in range(n):\n        print(k, end=" ")\n\nshow(5)';
const N1='def meeting():\n    name = input("Your full name: ")\n    print("Hello,", name)\n    print("Nice to meet you!")\n\nmeeting()';
const N2='def prime(n):\n    C = 0\n    for k in range(1, n):\n        if n % k == 0:\n            C = C + 1\n    if C == 1:\n        return True\n    else:\n        return False\n\nn = int(input("n = "))\nif prime(n):\n    print(n, "is a prime number")\nelse:\n    print(n, "is not a prime number")';
const L1='def prime(n):\n    C = 0\n    for k in range(1, n):\n        if n % k == 0:\n            C = C + 1\n    return C == 1\n\ndef prime_divisors(n):\n    for k in range(2, n + 1):\n        if n % k == 0 and prime(k):\n            print(k, end=" ")\n\nprime_divisors(12)';
const L2='def numbers(s):\n    C = 0\n    for ch in s:\n        if "0" <= ch <= "9":\n            C = C + 1\n    return C\n\nprint(numbers("0101abc"))';
const V1='def prime(n):\n    if n < 2:\n        return False\n    for k in range(2, n):\n        if n % k == 0:\n            return False\n    return True';
const V2='def numbers(s):\n    C = 0\n    for ch in s:\n        if "0" <= ch <= "9":\n            C = C + 1\n    return C\n\ndef english(s):\n    C = 0\n    for ch in s:\n        if "a" <= ch <= "z" or "A" <= ch <= "Z":\n            C = C + 1\n    return C\n\ns = input("Type a string: ")\nprint("Digits:", numbers(s))\nprint("Letters:", english(s))';

progLesson({n:26,title:"Functions in Python",name:"functions",
goals:["<b>Use</b> built-in functions.","<b>Make</b> your own function with def.","<b>Return</b> a value."],
room:"Khi học sinh chạy chương trình mà không thấy gì, nhắc các em kiểm tra: đã gọi hàm chưa?",
game:{o:GAME26,goal:"Build a magic machine!",say:["The cat has a magic machine.","Something goes in. Something comes out!","Which card is right? One, two, three, say it!","We make the machine one time. We use it many times.","In Python, this machine is a function."],
act:"Mục đích: hàm có tên, nhận đầu vào, làm một việc rồi trả kết quả; làm xong phải gọi thì hàm mới chạy. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>hello()</code>; 2. <code>n * 2</code>; 3. <code>def</code>; 4. <code>return a + b</code>; 5. <code>double(3) + double(5)</code>; 6. <code>n % 2 == 0</code>."},
words:[
["Function","/ˈfʌŋkʃn/","PHĂNG-k-shần","A function does one job."],
["Built-in function","/ˌbɪlt ˈɪn ˈfʌŋkʃn/","biu-t IN PHĂNG-k-shần","Print is a built-in function."],
["User-defined function","/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/","DIU-dờ đi-PHAI-n-đ PHĂNG-k-shần","We write a user-defined function."],
["Def keyword","/diː iː ef ˈkiːwɜːd/","đi i ép KI-uốt","The def keyword starts a function."],
["Parameter","/pəˈræmɪtə(r)/","pơ-RE-mi-tờ","The parameter is in the brackets."],
["Return statement","/rɪˈtɜːn ˈsteɪtmənt/","ri-TƠN X-TÂY-t-mần-t","The return statement gives a value back."],
["Function call","/ˈfʌŋkʃn kɔːl/","PHĂNG-k-shần co-l","A function call starts the function."]],page:"126, 127",
ask:{say:["Which functions do you know already?"],act:"Câu khởi động của sách, trang 127: kể tên các hàm đã dùng và nêu điểm chung. Viết lên bảng: print(), input(), int(), len(), range(), type(). Điểm chung: tên hàm rồi đến cặp ngoặc tròn.",ans:["print, input, int, len.","They all have round brackets."]},
speak:"Function có âm /ŋk/ ở giữa: phăng-k-shần. Parameter nhấn vào âm -ra-.",
parts:[
{id:"ham",nav:"1. Built-in functions",p:1,min:15,h:"1. Functions we already know",steps:[
{k:"Do",m:2,say:["You are a function. Your name is double.","I give you a number. You say two times more!"],act:"Chỉ từng em: 3! 5! 10!, các em trả lời 6, 10, 20. Đổi luật: em tiếp theo tên là length, nghe một từ và nói số chữ cái.",ans:["Double 5? 10!","Length of cat? 3!"]},
{k:"Explain",m:3,src:"Hoạt động 1 trong sách, trang 127",say:["Python has many functions. They are ready for us.","Write the name and round brackets.","Some functions give a value back."],act:"Bảng 26.1 của sách liệt kê: abs, bool, chr, divmod, float, input, int, len, list, ord, print, range, round, str, type.",x:TABLE(["Function","It takes","It gives back"],[["`len(x)","a string or a list","the length"],["`int(x)","a string or a number","an integer"],["`str(x)","any value","a string"],["`print(x)","any value","None. It only shows x."]])},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 128",say:["Which function does this job?"],act:"Sách hỏi tham số và giá trị trả lại của float(), str(), len(), list().",x:PICKS(FN)+shellBox("k26",['float("2.5")',"str(5)",'len("CAT")','list("CAT")',"divmod(7, 2)"])},
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 128",say:["Now we make our own function.","First def, then the name, then the parameters.","Then the block. At the end: return."],act:"Viết ví dụ lên bảng, khoanh từng phần. Định nghĩa hàm thì chưa có gì chạy, chỉ khi gọi hàm thì khối lệnh mới chạy.",x:COLS("two",BOX("Make it","A colon, then indent the block.",CODE("def square(n):\n    k = n * n\n    return k")),BOX("Call it","The name and a value.",CODE("print(square(5))   → 25\nx = square(3) + 1  → 10")))+PICKS(PART)},
quickStep(E1,"Câu 1: ngoặc tròn, không phải ngoặc vuông.")],
nb:["# 1. Functions","A function has a name and round brackets.","Built-in functions: print, input, int, len, …","# Make a function","`def <name>(<parameters>):","`    <block>","`    return <value>"]},
{id:"tra-lai",nav:"2. Return or not",p:1,min:13,h:"2. Return or no return",steps:[
{k:"Explain",m:4,say:["Some functions give a value back. They have return.","Some functions only do a job. They have no return.","Return ends the function."],act:"So sánh máy bán nước (trả ra lon nước) với cái loa (chỉ kêu, không trả ra gì). Hàm không có return thì trả lại None.",x:COLS("two",BOX("With return","We can use the value.",CODE("def add(a, b):\n    return a + b\n\nx = add(2, 3)   # x is 5")),BOX("No return","It only does a job.",CODE('def hello(name):\n    print("Hello", name)\n\nhello("Nam")')))},
{k:"Task",m:4,src:"Câu hỏi mục 2 trong sách, trang 129",say:["Two functions. What does each one do?","Which one has a parameter? Which one has return?"],act:"Hàm 1 không có tham số, trả lại xâu người dùng nhập. Hàm 2 có tham số n, in các số từ 0 đến n − 1, không có return.",x:editBox("ed26a",[["Function 1",T1],["Function 2",T2]],"two.py"),ans:["Function 1 has return. It has no parameter.","Function 2 has a parameter: n. It has no return."]},
{k:"Task",m:2,say:["What is on the screen? Guess first."],act:"Hai dòng cuối: hello không có return nên print hiện None.",x:shellBox("m26",['def hello(name):\n    print("Hello", name)','hello("Nam")','print(hello("Nam"))']),ans:["Hello Nam. Then None."]},
quickStep(E2,"Câu 3 là lỗi hay gặp nhất: quên gọi hàm.")],
nb:["# 2. Return or no return","With return: we get a value. We can use it.","No return: the function gives back None.","Return ends the function."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. Which word starts a function?","How do we call a function?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["The word def.","Write its name and round brackets."]},
{k:"Homework",m:2,say:["Write a function: area. It takes a and b.","It returns a times b."],act:"Diện tích hình chữ nhật. Nhắc các em viết cả dòng gọi hàm.",x:CODE("def area(a, b):\n    return a * b\n\nprint(area(3, 5))")}]},
{id:"nguyen-to",nav:"3. Two functions",p:2,min:13,h:"3. Hello and prime",steps:[
backStep("functions"),
{k:"Check",m:1,say:["Read your homework. What is area(4, 6)?"],act:"Đáp án: 24.",ans:["It is 24."]},
{k:"Task",m:3,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Write a function: meeting.","It asks for a name. Then it says hello."],act:"Hàm không có tham số và không có return.",x:editBox("ed26b",[["Empty",""],["Answer",N1]],"meeting.py"),ans:["We need input and print in the block."]},
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Is n a prime number? True or False?","Count the divisors smaller than n.","Only one divisor? Then n is prime."],act:"Biến C đếm số ước thực sự của n, tức các ước từ 1 đến n − 1. n là số nguyên tố khi C = 1. Thử với 7, 9 và 1.",x:editBox("ed26c",[["Empty",""],["Answer",N2]],"prime.py"),ans:["7 is prime.","9 is not prime. 3 is a divisor."]},
quickStep(E3,"Câu 3: ước duy nhất nhỏ hơn n là số 1.")],
nb:["# 3. Is n prime?","`def prime(n):","`    C = 0","`    for k in range(1, n):","`        if n % k == 0:","`            C = C + 1","`    return C == 1"]},
{id:"luyen-ham",nav:"4. Write functions",p:2,min:14,h:"4. Write functions",steps:[
{k:"Task",m:7,src:"Luyện tập, câu 1 trong sách, trang 130",say:["Show all the prime divisors of n.","We have the function prime. Use it again!"],act:"Với 12 hiện 2 3. Đây là lúc học sinh thấy lợi ích của hàm: hàm mới gọi lại hàm cũ.",x:editBox("ed26d",[["Empty",""],["Answer",L1]],"divisors.py"),ans:["Is k a divisor? Is k prime? Then show k."]},
{k:"Task",m:7,src:"Luyện tập, câu 2 trong sách, trang 130",say:["Write a function: numbers.","It counts the digits in a string."],act:"Với \"0101abc\" kết quả là 4. So sánh \"0\" <= ch <= \"9\" dùng thứ tự kí tự; cũng có thể viết ch in \"0123456789\" như Bài 24.",x:editBox("ed26e",[["Empty",""],["Answer",L2]],"digits.py"),ans:["The parameter is a string. The function returns a number."]}],
nb:["# 4. Use a function in a function","`if n % k == 0 and prime(k):","`    print(k)","Write it one time. Use it many times."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Vận dụng, câu 1 trong sách, trang 130",say:["This function prime has three return lines.","Try 4. Which return runs? Then try 7 and 1.","Which function is faster: this one, or our old one?"],act:"Hàm mới nhanh hơn vì gặp ước đầu tiên là trả False và dừng ngay, không chạy hết vòng lặp. Với 1000 chỉ cần thử k = 2, còn hàm cũ phải thử 999 số. Mỗi lần gọi chỉ một return được chạy.",x:editBox("ed26f",[["Book function",V1+"\n\nprint(prime(1), prime(4), prime(7))"]],"prime2.py"),ans:["For 4, the second return runs.","The new one is faster. It stops early."]},
quickStep(E4,"Câu 1 và 2 lấy từ hai bài vừa làm."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","A function can have many return lines. Only one runs.","Return early: the function is faster."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ function, parameter.",x:COLS("three",...["The keyword ___ starts a function.","Return gives a ___ back.","My favorite function is ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 2 trong sách, trang 130",say:["Write the homework, please.","You can build machines now. Well done!"],act:`Nhập một xâu, cho biết có bao nhiêu chữ số và bao nhiêu chữ cái tiếng Anh. Với Lop10A1 được 3 chữ số, 4 chữ cái.${CODE(V2)}`}],
nb:["# Homework","Get a string. Write two functions.","1. How many digits?","2. How many English letters?"]}],
score:[...E1,...E2,...E3,...E4,...FN,...PART]});
}
