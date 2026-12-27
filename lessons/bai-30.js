{
const WAY=CHOOSE("30a",["Read the error","Use test data","Print values","Breakpoint"],[["Python shows: IndexError, line 3.",0,"The name and the line help us."],["Try 0, 1, 5 and a very big number.",1,"Many different numbers."],["Write print(i, s) in the loop.",2,"We see each step."],["Stop the program at line 4. Look at the variables.",3,"Many Python editors can do it."]]);
const BORDER=CHOOSE("30b",["Good test","Not a good test"],[["5 or more is a pass. Test the number 5.",0,"5 is at the border."],["We find the average. Test an empty list.",0,"A special case."],["We test only the number 2.",1,"One test is not enough."],["The program uses n from 1 to 100. Test 1 and 100.",0,"The first and the last number."]]);
const E1=quizSet("30e",[
["What is program testing?",["Writing a new program","Running a program with many data to find errors","Deleting errors","Reading a book"],1,"We look for errors."],
["What do we need before we test?",["The right answer for each test","A new computer","A long program","A picture"],0,"Then we can compare."],
["All ten tests are right. Are there no bugs?",["Yes, no bugs.","Yes, but only for short programs.","Python is wrong.","We cannot be sure."],3,"Testing finds bugs. It cannot say: no bugs."],
["Which data do we test?",["Only easy numbers","Only big numbers","Normal, border and special data","No data"],2,"Bugs like the border."],
["What is debugging?",["Making errors","Finding and fixing errors","Running fast","Writing notes"],1,"First test. Then debug."]]);
const E2=quizSet("30f",[
["We want to see s after each turn. Where is print?",["In the loop","Before the loop","After the loop","In the first line"],0,"It must be indented, too."],
["What is an intermediate value?",["The first input","The last answer","A value in the middle of the work","An error name"],2,"It is between input and output."],
["What does a breakpoint do?",["It deletes a line.","It stops the program for a short time.","It breaks the computer.","It ends the loop."],1,"We look at the variables. Then we go on."],
["The bug is fixed. What do we do with the extra print lines?",["Add more.","Keep them all.","Change them to input.","Take them away."],3,"The user does not need them."],
["The program shows an error name. What do we do first?",["Read the name and the line","Add print lines","Test more data","Start again"],0,"This is the fast way."]]);
const E3=quizSet("30g",[
["m is 20, n is 16. We take the small one from the big one. What is next?",["20 and 4","4 and 16","36 and 16","4 and 4"],1,"20 minus 16 is 4."],
["When does the loop stop?",["m is 0","n is 1","m equals n","m is more than n"],2,"4 and 4: the answer is 4."],
["The output shows 20 16 again and again. What is the problem?",["The loop never stops.","It is too fast.","No problem","A syntax error"],0,"m and n do not change."],
["What is the GCD of 20 and 16?",["2","8","16","4"],3,"4 is the biggest number that divides both."],
["What is a trace?",["A kind of loop","A new variable","A table of the values, step by step","A test number"],2,"We do it with a pencil, too."]]);
const E4=quizSet("30h",[
["The program sorts a list. One element is not in the right place. What kind of error is it?",["Syntax error","Logic error","NameError","No error"],1,"It runs, but it is wrong."],
["A has 7 elements. The loop is range(len(A) - 1). What is wrong?",["The last element is missing.","The first element is missing.","It never stops.","Nothing"],0,"It stops at index 5."],
["m is input(). n is input(). We show m + n. We type 2 and 3. What do we see?",["5","2 3","An error","23"],3,"Both are strings."],
["How do we fix it?",["<code>str(input())</code>","<code>print(m, n)</code>","<code>int(input())</code>","<code>m * n</code>"],2,"Change the strings to integers."],
["Which data finds a ZeroDivisionError?",["1","0","10","-5"],1,"Zero is a special case."]]);
const F1='def gcd(m, n):\n    while m != n:\n        print(m, n)\n        if m > n:\n            m = m - n\n        else:\n            n = n - m\n    print(m, n)\n    return m\n\nprint("GCD:", gcd(20, 16))';
const F0='def gcd(m, n):\n    k = 0\n    while m != n and k < 8:\n        print(m, n)\n        k = k + 1\n        if m > n:\n            m = m - n\n        else:\n            n = m - n\n    return m\n\nprint("GCD:", gcd(20, 16))';
const T1='def average(A):\n    return sum(A) / 3\n\nprint(average([3, 6, 9]))   # I want 6.0\nprint(average([4, 6]))      # I want 5.0\nprint(average([]))          # I want 0';
const T1B='def average(A):\n    if len(A) == 0:\n        return 0\n    return sum(A) / len(A)\n\nprint(average([3, 6, 9]))   # I want 6.0\nprint(average([4, 6]))      # I want 5.0\nprint(average([]))          # I want 0';
const P1='n = 5\ns = 1\nfor i in range(n):\n    s = s * i\nprint(s)   # I want 120';
const P2='n = 5\ns = 1\nfor i in range(n):\n    s = s * i\n    print(i, s)\nprint(s)   # I want 120';
const P3='n = 5\ns = 1\nfor i in range(1, n + 1):\n    s = s * i\nprint(s)   # I want 120';
const S0='A = [10, 1, 5, 2, 8, 0, 4]\nfor i in range(len(A) - 1):\n    j = i\n    while j > 1 and A[j] < A[j-1]:\n        A[j], A[j-1] = A[j-1], A[j]\n        j = j - 1\nprint(A)';
const S2='A = [10, 1, 5, 2, 8, 0, 4]\nfor i in range(len(A) - 1):\n    j = i\n    while j > 1 and A[j] < A[j-1]:\n        A[j], A[j-1] = A[j-1], A[j]\n        j = j - 1\n    print(i, A)';
const S1='A = [10, 1, 5, 2, 8, 0, 4]\nfor i in range(len(A)):\n    j = i\n    while j > 0 and A[j] < A[j-1]:\n        A[j], A[j-1] = A[j-1], A[j]\n        j = j - 1\nprint(A)';
const L1='m = int(input("m = "))\nn = int(input("n = "))\nif n == 0:\n    print("We cannot divide by 0")\nelse:\n    print(m / n)';
const L2='m = input("m = ")\nn = input("n = ")\nprint(m + n)';
const L2B='m = int(input("m = "))\nn = int(input("n = "))\nprint(m + n)';

progLesson({n:30,title:"Program testing and debugging",name:"testing and debugging",
goals:["<b>Test</b> a program with good data.","<b>Print</b> values in the middle to find a bug.","<b>Fix</b> a bug and test again."],
room:"Trước khi chạy thử, luôn cho học sinh viết ra kết quả đúng mong đợi. Không có kết quả mong đợi thì không gọi là kiểm thử.",
game:{o:GAME30,goal:"Catch the bug!",say:["A bug hides in the machine.","Test the machine with many numbers!","Look: I want, I get. The same or not?","Which card is right? One, two, three, say it!","Then fix the machine!"],
act:"Mục đích: một phép thử đúng chưa đủ, phải thử nhiều dữ liệu và xem giá trị trung gian. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. số 3; 2. <code>n * 2</code>; 3. <code>n + 1</code>; 4. <code>print(i, s)</code>; 5. <code>m &gt;= 5</code>; 6. <code>len(A) == 0</code>."},
words:[
["Program testing","/ˈprəʊɡræm ˈtestɪŋ/","P-RÂU-g-rem TÉT-x-ting","Program testing helps us find errors."],
["Debugging","/ˌdiːˈbʌɡɪŋ/","đi-BĂ-ging","Debugging means: find and fix errors."],
["Test data","/test ˈdeɪtə/","tét-x-t ĐÂY-tờ","Zero is good test data."],
["Intermediate parameter","/ˌɪntəˈmiːdiət pəˈræmɪtə(r)/","in-tờ-MI-đi-ợt pơ-RE-mi-tờ","Print the intermediate parameters in the loop."],
["Breakpoint","/ˈbreɪkpɔɪnt/","B-RÂY-c-poi-n","The program stops at a breakpoint."],
["Exception","/ɪkˈsepʃn/","ích-XÉP-sần","A runtime error is an exception."],
["Trace","/treɪs/","t-rây-x","We trace the program step by step."]],page:"143, 144",
ask:{say:["You buy new shoes. What do you do first?","And for a new program?"],act:"Dẫn vào bài: mua giày phải đi thử, viết chương trình phải chạy thử. Câu khởi động của sách ở trang 145 hỏi làm thế nào để biết chương trình còn lỗi.",ans:["I try the shoes. I walk.","We test the program."]},
speak:"Test có cụm /st/ ở cuối, đừng bỏ âm /t/. Trace đọc /s/ ở cuối.",
parts:[
{id:"kiem-thu",nav:"1. Testing",p:1,min:15,h:"1. Test a program",steps:[
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 145",say:["Testing has three steps.","One: choose the data. Two: write the right answer.","Three: run it and compare."],act:"Vẽ bảng ba cột lên bảng: Test, I want, I get. Đây cũng là bảng học sinh vừa thấy trong trò chơi.",x:COLS("three",BOX("Normal data","Easy numbers: 3, 6, 9."),BOX("Border data","The first and the last: 1 and 100."),BOX("Special data","Zero, a negative number, an empty list."))},
{k:"Task",m:5,say:["The first test is right. Look at the others!","Find the bug. Fix the function."],act:"Test 1 đúng chỉ vì danh sách có đúng ba phần tử. Test 2 cho 3.33… nên lộ lỗi. Sửa: chia cho len(A), và kiểm tra danh sách rỗng.",x:editBox("ed30a",[["With a bug",T1],["Fixed",T1B]],"average.py"),ans:["It divides by 3 every time.","Divide by len(A). Check the empty list."]},
{k:"Task",m:3,say:["Is it a good test?"],act:"Học sinh giơ ngón cái lên hoặc xuống.",x:PICKS(BORDER)},
quickStep(E1,"Câu 3 cũng là ý trả lời cho Vận dụng, câu 2 trong sách, trang 148.")],
nb:["# 1. Test a program","1. Choose the data: normal, border, special.","2. Write the right answer first.","3. Run the program and compare.","Testing can find bugs. It cannot say: no bugs."]},
{id:"go-loi",nav:"2. Debugging",p:1,min:13,h:"2. Four ways to find a bug",steps:[
{k:"Explain",m:3,src:"Hoạt động 1 trong sách, trang 145",say:["There are four ways to find a bug.","You know two of them now!"],act:"Breakpoint có trong các phần mềm soạn thảo Python. Trong IDLE: bấm chuột phải vào dòng lệnh, chọn Set Breakpoint, rồi bật Debug > Debugger ở cửa sổ Shell.",x:COLS("two",BOX("1. Read the error","The error name and the line."),BOX("2. Use test data","Many different data."),BOX("3. Print values","Print the variables in the middle."),BOX("4. Breakpoint","Stop at a line and look."))},
{k:"Task",m:4,say:["I want 1 × 2 × 3 × 4 × 5. It is 120.","The program shows 0. Why? Print i and s!"],act:"Chạy bản đầu, thấy 0. Bấm Print values, thấy ngay i = 0 làm s = 0. Sửa thành range(1, n + 1).",x:editBox("ed30b",[["With a bug",P1],["Print values",P2],["Fixed",P3]],"product.py"),ans:["The first i is 0. So s is 0.","Start the range at 1. Stop at n + 1."]},
{k:"Task",m:3,say:["Which way is it?"],act:"Học sinh giơ 1, 2, 3 hoặc 4 ngón tay.",x:PICKS(WAY)},
quickStep(E2,"Câu 4: nhắc học sinh xóa các lệnh print tạm sau khi sửa xong.")],
nb:["# 2. Four ways to find a bug","1. Read the error name and the line.","2. Use many test data.","3. Print values in the middle.","4. Use a breakpoint."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. Name the four ways.","Why is one test not enough?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["Read the error, test data, print values, breakpoint.","The bug can hide."]},
{k:"Homework",m:2,src:"Luyện tập, câu 1 trong sách, trang 148",say:["Get m and n. Show m divided by n.","No ZeroDivisionError, please!"],act:"Cách làm: kiểm tra n trước khi chia.",x:CODE(L1)}]},
{id:"vi-du",nav:"3. Step by step",p:2,min:13,h:"3. See each step",steps:[
backStep("four ways to find a bug"),
{k:"Check",m:1,say:["Read your homework. Which test data did you use?"],act:"Phải có trường hợp n = 0.",ans:["6 and 2. Then 6 and 0."]},
{k:"Task",m:5,src:"Ví dụ tìm ước chung lớn nhất trong sách",say:["We find the GCD of 20 and 16.","Take the small number from the big one. Again and again.","Trace it with a pencil. Then run it."],act:"Các dòng in ra: 20 16, 4 16, 4 12, 4 8, 4 4, kết quả 4. Học sinh kẻ bảng m, n vào vở và điền trước khi chạy.",x:TABLE(["Step","m","n"],[["1","20","16"],["2","4","16"],["3","4","12"],["4","4","8"],["5","4","4"]])+editBox("ed30c",[["Print values",F1]],"gcd.py"),ans:["It stops when m equals n. The GCD is 4."]},
{k:"Task",m:3,say:["Here is a bug. Look at the lines on the screen.","Where is it wrong?"],act:"Dòng cuối viết n = m - n thay vì n = n - m. Từ dòng thứ ba n thành số âm, học sinh thấy ngay nhờ lệnh print. Biến k chỉ để vòng lặp dừng sau 8 lượt.",x:editBox("ed30d",[["With a bug",F0]],"gcd_bug.py"),ans:["n is -12. It must be 12.","Write n = n - m."]},
quickStep(E3,"Câu 3: đây là dấu hiệu của vòng lặp vô hạn.")],
nb:["# 3. Trace a program","Write the values after each step.","GCD of 20 and 16: 20 16, 4 16, 4 12, 4 8, 4 4.","The answer is 4."]},
{id:"thuc-hanh",nav:"4. Debug a sort",p:2,min:14,h:"4. Be a debugger",steps:[
{k:"Task",m:10,src:"Vận dụng, câu 1 trong sách, trang 148",say:["This program sorts a list. It has two bugs!","Print A after each turn. Find them!"],act:"Bấm Print values để xem A sau mỗi lượt. Thấy ngay số 10 ở đầu không bao giờ đổi chỗ, và số 4 ở cuối không bao giờ được xét. Hai lỗi: j > 1 phải là j > 0; range(len(A) - 1) phải là range(len(A)). Đây là bài Vận dụng của sách, em nào chưa kịp thì làm tiếp ở nhà.",x:editBox("ed30e",[["With two bugs",S0],["Print values",S2],["Fixed",S1]],"sort.py"),ans:["10 never moves. Change to j > 0.","4 is never used. Change to range(len(A))."]},
{k:"Do",m:4,say:["Test the good program. Change the list!","What lists do we try?"],act:"Mỗi nhóm nghĩ một bộ dữ liệu thử: danh sách rỗng, một phần tử, đã xếp sẵn, xếp ngược, có số trùng nhau. Nhập vào và xem kết quả.",ans:["An empty list. One element.","A list with the same numbers."]}],
nb:["# 4. Be a debugger","Test → find the bug → fix it → test again."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Luyện tập, câu 2 trong sách, trang 148",say:["The program must show m + n.","Type 2 and 3. What do you see? Fix it!"],act:"Kết quả là 23 vì input cho xâu kí tự. Không có thông báo lỗi nên đây là lỗi lôgic. Sửa bằng int. Em làm xong sớm viết thêm ba bộ dữ liệu thử cho chương trình đã sửa.",x:editBox("ed30f",[["With a bug",L2],["Fixed",L2B]],"add.py"),ans:["It shows 23. I want 5.","m and n are strings. Use int."]},
quickStep(E4,"Câu 2 nối lại với chương trình sắp xếp."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`\"2\" + \"3\" → \"23\"","`2 + 3     → 5"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ testing, debugging.",x:COLS("three",...["Good test data: normal, ___ and special.","To see each step, I use ___.","After I fix a bug, I ___ again."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 2 trong sách, trang 148",say:["Think about this question at home.","All your tests are right. Is the program perfect?","Goodbye, bug hunters!"],act:"Gợi ý: không thể kết luận hết lỗi, vì không thử được mọi dữ liệu. Kiểm thử chỉ làm tăng độ tin cậy. Học sinh viết hai đến ba câu và cho một ví dụ, chẳng hạn hàm average ở mục 1."}],
nb:["# Homework","All your tests are right. Is the program perfect? Write two sentences and one example."]}],
score:[...E1,...E2,...E3,...E4,...WAY,...BORDER]});
}
