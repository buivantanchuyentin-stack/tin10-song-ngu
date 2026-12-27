{
const YES=CHOOSE("22a",["1","\"One\"","False","An error"],[["`A[0]",0,"The first index is 0."],["`A[2]",1,"Index 2 is the third element."],["`A[7]",2,"Index 7 is the last element."],["`A[len(A)]",3,"There are 8 elements. The last index is 7."]]);
const EFF=CHOOSE("22b",["One more at the end","One more at the start","The first one is gone","Only one number"],[["`A = A + [10]",0,"10 goes to the end."],["`del A[0]",2,"The list is shorter."],["`A = [100] + A",1,"100 goes to the start."],["`A = A[1] * 25",3,"A is now a number. The list is gone."]]);
const E1=quizSet("22e",[
["Which one is a list?",["<code>(1, 2, 3)</code>","<code>[1, 2, 3]</code>","<code>\"1, 2, 3\"</code>","<code>1, 2, 3</code>"],1,"A list has square brackets."],
["A list has 5 elements. What is the last index?",["5","6","1","4"],3,"The indexes are 0, 1, 2, 3, 4."],
["Which line makes an empty list?",["<code>A = []</code>","<code>A = 0</code>","<code>A = \"\"</code>","<code>A = empty</code>"],0,"Two brackets. Nothing inside."],
["A is [4, 7, 9]. What is A[1]?",["4","9","7","1"],2,"4 is number 0. 7 is number 1."],
["Can one list keep numbers and strings together?",["No, only numbers.","Yes, it can.","Only strings.","Only two elements."],1,"Example: 1, One, True."]]);
const E2=quizSet("22f",[
["What does len(A) tell us?",["The last element","The first element","The number of elements","The sum"],2,"It counts the elements."],
["A has 4 elements. What is range(len(A))?",["0, 1, 2, 3","1, 2, 3, 4","0, 1, 2, 3, 4","Only 4"],0,"These are all the indexes."],
["In the loop, what is A[i]?",["the index","the list","the loop","one element"],3,"The index is i. The element is A[i]."],
["We want to add only positive numbers. What do we need?",["break","if","while True","input"],1,"The if chooses the right ones."],
["What does traversal mean?",["Delete the list.","Make a new list.","Visit each element.","Close the program."],2,"One by one, from first to last."]]);
const E3=quizSet("22g",[
["Where does append put a new element?",["At the end","At the start","In the middle","Anywhere"],0,"Always at the end."],
["A has 3 elements. We append one. What is len(A)?",["3","2","0","4"],3,"One more element."],
["Which line is right?",["<code>append(A, 5)</code>","<code>A.append(5)</code>","<code>A = append(5)</code>","<code>A.append = 5</code>"],1,"The list, a dot, then append."],
["A is empty. We append 1, then 2. What is A?",["[2, 1]","[1]","[1, 2]","[3]"],2,"1 goes first. 2 goes after 1."],
["A is [6, 7, 8]. We do del A[1]. What is A?",["[7, 8]","[6, 8]","[6, 7]","[1]"],1,"7 is number 1. It is gone."]]);
const E4=quizSet("22h",[
["Which line deletes the last element?",["<code>del A[len(A)]</code>","<code>del A[0]</code>","<code>del A</code>","<code>del A[len(A) - 1]</code>"],3,"The last index is len(A) - 1."],
["Which line puts 5 at the start?",["<code>A = [5] + A</code>","<code>A = A + [5]</code>","<code>A.append(5)</code>","<code>A[0] = 5</code>"],0,"The new list is on the left."],
["A is [2, 4]. We run A[0] = 9. What is A?",["[9, 2, 4]","[2, 9]","[9, 4]","[2, 4, 9]"],2,"We change number 0. We do not add."],
["To find the biggest number, we start with ___.",["zero","the first element","the index","the length"],1,"Then we compare it with the others."],
["A has 2 elements. We ask for A[2]. What do we get?",["The last element","0","An empty string","An error"],3,"The indexes are only 0 and 1."]]);
const BK='A = [1, 0, "One", 9, 15, "Two", True, False]\nprint(A[0])\nprint(A[2])\nprint(len(A))';
const TRAV='A = [3, 5, 2]\nfor i in range(len(A)):\n    x = A[i]';
const POS='A = [4, -2, 0, 7, -1, 3]\nS = 0\nfor i in range(len(A)):\n    if A[i] > 0:\n        S = S + A[i]\nprint(S)';
const CNT='A = [4, -2, 0, 7, -1, 3]\nC = 0\nfor i in range(len(A)):\n    if A[i] > 0:\n        C = C + 1\nprint(C)';
const EVEN='A = [1, 5, 7, 4, 18, 20]\nfor i in range(len(A)):\n    if A[i] % 2 == 0:\n        print(A[i], end=" ")';
const APP='A = [2, 4, 10, 1, 0]\nA.append(100)\ndel A[1]\nprint(A)';
const N1='n = int(input("How many students? "))\nA = []\nfor i in range(n):\n    name = input("Name: ")\n    A.append(name)\nfor i in range(len(A)):\n    print(A[i])';
const N2='n = int(input("How many numbers? "))\nA = []\nS = 0\nfor i in range(n):\n    x = int(input("Number: "))\n    A.append(x)\n    S = S + x\nfor i in range(n):\n    print(A[i], end=" ")\nprint()\nprint("Sum:", S)\nprint("Average:", S / n)';
const MAX='A = [1, 0, 10, 9, -1, 14, 7, 8]\nm = A[0]\nk = 0\nfor i in range(len(A)):\n    if A[i] > m:\n        m = A[i]\n        k = i\nprint("Biggest:", m, "Index:", k)';
const MIN='A = [1, 0, 10, 9, -1, 14, 7, 8]\nm = A[0]\nk = 0\nfor i in range(len(A)):\n    if A[i] < m:\n        m = A[i]\n        k = i\nprint("Smallest:", m, "Index:", k)';

progLesson({n:22,title:"List data type",name:"lists",
goals:["<b>Make</b> a list and use an index.","<b>Visit</b> each element with a loop.","<b>Add</b> and delete an element."],
room:"Dòng Memory dưới ô Python cho thấy danh sách thay đổi ngay sau mỗi lệnh.",
game:{o:GAME22,goal:"Build the fish train!",say:["The cat has a train. Look at the small numbers.","The first car is number 0!","I want, I have. Are they the same?","Which card is right? One, two, three, say it!","One train keeps many things.","In Python, we call it a list."],
act:"Mục đích: học sinh thấy một danh sách chứa nhiều phần tử, đánh số từ 0, và đổi, thêm, xóa được. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. thẻ có ngoặc vuông, đúng thứ tự; 2. <code>A[0]</code>; 3. <code>A[1] = \"milk\"</code>; 4. <code>A.append(\"egg\")</code>; 5. <code>del A[0]</code>; 6. <code>len(A)</code>."},
words:[
["List","/lɪst/","li-x-t","A list keeps many things in one place."],
["Element","/ˈelɪmənt/","E-lơ-mần-t","Fish is an element of the list."],
["Index","/ˈɪndeks/","IN-đếch-x","The first index is 0."],
["Length","/leŋθ/","leng-th (thè nhẹ lưỡi)","The length of the list is 3."],
["Del statement","/del ˈsteɪtmənt/","đeo X-TÂY-t-mần-t","The del statement deletes an element."],
["Traversal","/trəˈvɜːsl/","trơ-VƠ-xồ","Traversal means: visit each element."],
["Append","/əˈpend/","ơ-PEN-đ","Append adds an element at the end."]],page:"110, 111",
ask:{say:["The train has 3 cars. What is the number of the last car?"],act:"Đáp án: 2, vì đếm từ 0. Hỏi tiếp câu khởi động của sách: muốn lưu tên cả lớp thì dùng mấy biến? Một danh sách là đủ.",ans:["The last car is number 2.","One list for all the names."]},
speak:"Length có âm /ŋθ/ ở cuối, đừng đọc thành len. Element nhấn âm đầu.",
parts:[
{id:"danh-sach",nav:"1. Lists",p:1,min:15,h:"1. One list, many elements",steps:[
{k:"Ask",m:2,src:"Khởi động trong sách, trang 111",say:["We want to keep the names of 40 students.","Do we make 40 variables?"],act:"Để học sinh thấy 40 biến thì rất mệt. Hỏi thêm ví dụ về danh sách trong đời sống: danh sách lớp, bảng điểm, danh sách đi chợ.",ans:["No! It takes a long time.","We make one list."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 111",say:["A list has square brackets and commas.","Each element has an index. The first index is 0.","We can change an element. We can delete it."],act:"Viết danh sách lên bảng, ghi số 0, 1, 2 bên dưới từng phần tử. Trong một danh sách có thể có cả số, xâu và lôgic.",x:COLS("two",BOX("Make a list","Square brackets. Commas between elements.",CODE('A = [1, 2, 3, 4, 5]\nB = [1.5, 2, "Python", "List", 0]\nC = []   # empty')),BOX("Use a list","A name, then an index.",CODE('B[2]        → "Python"\nlen(A)      → 5\nA[0] = 9    # change\ndel A[1]    # delete')))},
{k:"Task",m:3,src:"Câu hỏi 1 mục 1 trong sách, trang 112",say:["Look at list A. Guess first.","Then run the program."],act:"A = [1, 0, \"One\", 9, 15, \"Two\", True, False]. Gọi A[len(A)] thì Python báo IndexError vì chỉ số cuối là len(A) − 1.",x:PICKS(YES)+editBox("ed22a",[["Book list",BK]],"list.py")},
{k:"Task",m:3,src:"Câu hỏi 2 mục 1 trong sách, trang 112",say:["What does each line do to list A?"],act:"Cho học sinh thử trong ô Python với A = [1, 2, 3]. Dòng cuối: A[1] * 25 là một số, nên A không còn là danh sách nữa.",x:PICKS(EFF)+shellBox("k22",["A = [1, 2, 3]","A = A + [10]","del A[0]","A = [100] + A","A = A[1] * 25"],1)},
quickStep(E1,"Câu 2 và câu 4: nhắc lại đếm từ 0.")],
nb:["# 1. Lists","`A = [v1, v2, …, vn]","The first index is 0. The last index is len(A) - 1.","`A[i]     → one element","`len(A)   → the number of elements","`del A[i] → delete one element"]},
{id:"duyet",nav:"2. Visit each element",p:1,min:13,h:"2. Visit each element",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 112",say:["We use a for loop and the length.","The index i goes 0, 1, 2, …","Each turn, A[i] is one element."],act:"Bấm Next từng lượt, cho học sinh đoán x trước. Phân biệt: i là chỉ số, A[i] là phần tử.",x:loopBox("lb22",TRAV,[["i",0],["x",1]]),ans:["Turn 1: i is 0. x is 3.","Turn 2: i is 1. x is 5."]},
{k:"Task",m:3,src:"Câu hỏi 1 mục 2 trong sách, trang 113",say:["Two programs. What does each one find?"],act:"Chương trình thứ nhất tính tổng các số dương (14), chương trình thứ hai đếm các số dương (3). Danh sách trong ô là ví dụ thêm.",x:editBox("ed22b",[["Program 1",POS],["Program 2",CNT]],"what.py"),ans:["Program 1 adds the positive numbers.","Program 2 counts the positive numbers."]},
{k:"Task",m:3,src:"Câu hỏi 2 mục 2 trong sách, trang 113",say:["Now show only the even numbers."],act:"Cho học sinh tự viết 2 phút rồi bấm Answer. Với danh sách mẫu, màn hình hiện 4 18 20.",x:editBox("ed22c",[["Start here",'A = [1, 5, 7, 4, 18, 20]\n'],["Answer",EVEN]],"even.py"),ans:["We need a for loop and an if.","4, 18 and 20."]},
quickStep(E2,"Câu 3: i là số thứ tự, A[i] là giá trị.")],
nb:["# 2. Visit each element","`for i in range(len(A)):","`    print(A[i])","The index is i. The element is A[i].","This is called traversal."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What is the first index?","How do we get the length of a list?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["The first index is 0.","We use len."]},
{k:"Homework",m:2,say:["Make a list of 5 foods you like. Show them all."],act:"Học sinh làm trên máy hoặc viết vào vở.",x:CODE('A = ["rice", "fish", "egg", "milk", "cake"]\nfor i in range(len(A)):\n    print(A[i])')}]},
{id:"them",nav:"3. Append",p:2,min:13,h:"3. Add an element",steps:[
backStep("lists"),
{k:"Check",m:1,say:["Read your homework. What is A[2] in your list?"],act:"Gọi một em đọc danh sách món ăn, cả lớp nói món số 2.",ans:["A[2] is egg."]},
{k:"Explain",m:4,src:"Hoạt động 3 trong sách, trang 113",say:["Append adds one element at the end.","The list, a dot, then append.","We often start with an empty list."],act:"Bấm từng lệnh theo thứ tự, chỉ vào dòng Memory. Append thay đổi chính danh sách đó, không cần viết A = ….",x:shellBox("m22",["A = []","A.append(3)","A.append(7)","A.append(10)","len(A)"],1),ans:["A is 3, 7, 10.","The length is 3."]},
{k:"Task",m:4,src:"Câu hỏi mục 3 trong sách, trang 113",say:["A is 2, 4, 10, 1, 0. We append 100. Then we delete A[1].","What is A now? Write it, then run it."],act:"Đáp án: [2, 10, 1, 0, 100]. Hỏi thêm câu 1 của sách: sau append, độ dài tăng 1.",x:editBox("ed22d",[["Run it",APP]],"append.py"),ans:["2, 10, 1, 0, 100.","4 is gone. 100 is at the end."]},
quickStep(E3,"Câu 3: nhấn mạnh thứ tự danh sách, dấu chấm, append.")],
nb:["# 3. Add an element","`A.append(x) → x goes to the end","The length goes up by 1.","We often start with A = []."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:6,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get n. Then get n names.","Put them in a list. Show one name on each line."],act:"Cho học sinh tự viết 4 phút rồi bấm Names để so sánh. Khi chạy thử nên nhập n nhỏ, ví dụ 3.",x:editBox("ed22e",[["Empty",""],["Names",N1]],"names.py"),ans:["Start with an empty list.","Use append in the first loop. Use print in the second loop."]},
{k:"Task",m:6,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Get n numbers. Show them on one line.","Then show the sum and the average."],act:"Ví dụ nhập 3 số 4, 6, 8: dãy 4 6 8, tổng 18, trung bình 6.0. Phải đổi input sang int trước khi cộng.",x:editBox("ed22f",[["Empty",""],["Sum and average",N2]],"sum.py"),ans:["The sum is 18. The average is 6.0."]},
{k:"Ask",m:2,say:["Why do we start with an empty list?","Tell your friend."],act:"Vì append chỉ thêm được vào danh sách đã có. Thử bỏ dòng A = [] để thấy NameError.",ans:["We need a list first. Then we can append."]}],
nb:["# 4. Get a list from the keyboard","`A = []","`for i in range(n):","`    x = int(input(\"Number: \"))","`    A.append(x)","Average = sum ÷ n"]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 114",say:["Delete the last element. Which line do we write?"],act:"Đáp án: del A[len(A) - 1]. Cho học sinh thử cả del A[len(A)] để thấy lỗi.",x:shellBox("q22",["A = [5, 6, 7, 8]","del A[len(A) - 1]","del A[len(A)]"],1),ans:["The last index is len(A) - 1."]},
{k:"Task",m:5,src:"Luyện tập, câu 2 trong sách, trang 114",say:["Can we add an element at the start? How?"],act:"Đáp án: được, viết A = [x] + A. Append chỉ thêm vào cuối. Bài 23 sẽ có lệnh insert.",x:shellBox("p22b",["A = [2, 3]","A = [1] + A","A = A + [4]"],1),ans:["Yes. Write A = [1] + A."]},
quickStep(E4,"Câu 5: nối lại với câu 1 trang 112."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`del A[len(A) - 1] → delete the last one","`A = [x] + A       → x goes to the start"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ length, element.",x:COLS("three",...["The first index is ___.","Append adds an element at the ___.","The command len(A) tells us ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng trong sách, trang 114",say:["Write the homework, please.","Good job today. See you next time!"],act:`Tìm số lớn nhất, số bé nhất và chỉ số của chúng. Với danh sách mẫu, lớn nhất là 14 ở chỉ số 5, bé nhất là −1 ở chỉ số 4.${CODE(MAX)}${CODE(MIN)}`}],
nb:["# Homework","A is a list of numbers.","1. Find the biggest number and its index.","2. Find the smallest number and its index."]}],
score:[...E1,...E2,...E3,...E4,...YES,...EFF]});
}
