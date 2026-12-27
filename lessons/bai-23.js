{
const ISIN=CHOOSE("23a",["True","False"],[["`1 in A",1,"The list has the string 1, not the number 1."],["`\"01\" in A",0,"01 is the third element."],["`\"10\" in A",0,"It is the last element."],["`\"2\" in A",1,"There is no 2."]]);
const CMD=CHOOSE("23b",["append","insert","remove","clear"],[["Add an element at the end.",0,"Append always goes to the end."],["Put an element at index 2.",1,"Insert needs an index and a value."],["Take away the first 5.",2,"Remove needs a value."],["Take away everything.",3,"The list is empty now."],["Put an element at the start.",1,"Use index 0."]]);
const E1=quizSet("23e",[
["What does the word in ask?",["How long is the list?","Is it in the list?","Where is the end?","Is the list new?"],1,"It looks for a value."],
["What can the answer be?",["a number","a list","an index","True or False"],3,"It is a boolean."],
["A is [3, 5, 7]. What is 5 in A?",["True","False","1","5"],0,"5 is in the list."],
["<code>for x in A:</code> What is x?",["the index","the length","each element","the list"],2,"We do not need an index here.","What is x?"],
["A is [2, 4]. The loop is: for x in A. How many turns?",["One","Four","Six","Two"],3,"One turn for each element."]]);
const E2=quizSet("23f",[
["A is [1, 2, 3]. We run A.clear(). What is A?",["[]","[1]","0","No list"],0,"The list is empty."],
["A is [5, 8, 5]. We run A.remove(5). What is A?",["[8]","[5, 8]","[8, 5]","[5, 5]"],2,"Only the first 5 is gone."],
["A is [1, 3]. We run A.insert(1, 2). What is A?",["[2, 1, 3]","[1, 2, 3]","[1, 3, 2]","[1, 2]"],1,"2 is now at index 1."],
["We remove a value. It is not in the list. What happens?",["Nothing","The list is empty.","Python adds it.","An error"],3,"Python cannot find it."],
["Which line puts 9 at the start?",["<code>A.append(9)</code>","<code>A.insert(9, 0)</code>","<code>A.insert(0, 9)</code>","<code>A.remove(9)</code>"],2,"First the index, then the value."]]);
const E3=quizSet("23g",[
["Which command counts a value?",["index","sort","clear","count"],3,"It gives a number."],
["A is [7, 9, 7]. What is A.index(7)?",["0","1","2","7"],0,"It finds the first 7."],
["A is [3, 1, 2]. We run A.sort(). What is A?",["[3, 2, 1]","[1, 2, 3]","[2, 1, 3]","[3, 1, 2]"],1,"From small to big."],
["What does reverse do?",["Small to big","Deletes the list","Back to front","Counts"],2,"The last one is now the first one."],
["Which line is wrong?",["<code>A.sort()</code>","<code>A = A.sort()</code>","<code>A.reverse()</code>","<code>A.count(1)</code>"],1,"Sort changes A. It gives back None."]]);
const E4=quizSet("23h",[
["A.append(1) and A.insert(0, 1) do the same thing when ___.",["A is empty","A has one element","A is sorted","never"],0,"The start is also the end."],
["[1, 4, 10, 0] is now [1, 4, 10, 5, 0]. Which line did it?",["<code>A.insert(5, 3)</code>","<code>A.append(5)</code>","<code>A.insert(3, 5)</code>","<code>A.insert(4, 5)</code>"],2,"5 is at index 3."],
["We know the index. We want to delete. What do we use?",["remove","count","in","del"],3,"Del uses an index. Remove uses a value."],
["A has 5 elements. Which one is in the middle?",["A[3]","A[2]","A[5]","A[1]"],1,"5 floor divided by 2 is 2."],
["We insert each new name at index 0. The names are ___.",["in the same order","sorted","in the opposite order","deleted"],2,"The last name is the first one."]]);
const T1='n = int(input("How many students? "))\nA = []\nfor i in range(n):\n    name = input("Name: ")\n    A.insert(0, name)\nfor name in A:\n    print(name)';
const T2='A = [0, 1, -3, -10, 5, 9, -20, 55]\nk = 0\nwhile k < len(A):\n    if A[k] < 0:\n        A.remove(A[k])\n    else:\n        k = k + 1\nprint(A)';
const T3='A = [0, 4, 0, 1, 2, 3, 8, 9, 0, 1, 2, 3]\nplace = -1\nfor i in range(len(A) - 2):\n    if A[i] == 1 and A[i+1] == 2 and A[i+2] == 3:\n        place = i\n        break\nif place >= 0:\n    print("Found at index", place)\nelse:\n    print("Not found")';
const MID='A = [10, 20, 30, 40, 50]\nk = len(A) // 2\nif len(A) % 2 == 1:\n    del A[k]\nelse:\n    del A[k]\n    del A[k - 1]\nprint(A)';
const VD1='n = int(input("n = "))\nA = []\nfor i in range(n):\n    A.append(2 * i)\nprint(A)';
const VD2='n = int(input("n = "))\nF = [0, 1]\nfor i in range(2, n):\n    F.append(F[i-1] + F[i-2])\nprint(F)';

progLesson({n:23,title:"Some commands working with lists",name:"list commands",
goals:["<b>Ask</b>: is it in the list?","<b>Insert</b> and remove an element.","<b>Count</b>, find and sort."],
room:"Bấm từng lệnh mẫu và cho cả lớp đọc dòng Memory để thấy danh sách đổi ra sao.",
game:{o:GAME23,goal:"Tidy the toy shelf!",say:["Look at the cat’s shelf. What a mess!","The robot does the same thing as the card.","I want, I have. Are they the same?","Which card is right? One, two, three, say it!","Each job has one command.","Today we learn these list commands."],
act:"Mục đích: mỗi việc hay làm với danh sách đã có sẵn một lệnh. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>\"ball\" in A</code>; 2. <code>A.insert(0, \"kite\")</code>; 3. <code>A.remove(\"sock\")</code>; 4. <code>A.count(\"ball\")</code>; 5. <code>A.sort()</code>; 6. <code>A.clear()</code>."},
words:[
["In operator","/ɪn ˈɒpəreɪtə(r)/","in O-pơ-rây-tờ","The in operator asks: is it in the list?"],
["Clear method","/klɪə(r) ˈmeθəd/","c-lia ME-thợt","The clear method makes the list empty."],
["Remove method","/rɪˈmuːv ˈmeθəd/","ri-MU-v ME-thợt","The remove method takes away a value."],
["Insert method","/ɪnˈsɜːt ˈmeθəd/","in-XỚT ME-thợt","The insert method puts a value at an index."],
["Index method","/ˈɪndeks ˈmeθəd/","IN-đếch-x ME-thợt","The index method finds the place."],
["Count method","/kaʊnt ˈmeθəd/","cao-n-t ME-thợt","The count method counts a value."],
["Sort method","/sɔːt ˈmeθəd/","xo-t ME-thợt","The sort method goes from small to big."],
["Reverse method","/rɪˈvɜːs ˈmeθəd/","ri-VỚT-x ME-thợt","The reverse method goes back to front."]],page:"114, 115",
ask:{say:["How did the robot put the kite first?","How did it take the sock away?"],act:"Dẫn từ trò chơi vào bài. Đây cũng là câu khởi động của sách, trang 115: xóa nhanh cả danh sách, chèn vào đầu hoặc giữa, kiểm tra một phần tử có trong danh sách không.",ans:["It used insert.","It used remove."]},
speak:"Method có âm /θ/, đặt đầu lưỡi giữa hai răng. Reverse nhấn âm sau.",
parts:[
{id:"in",nav:"1. In",p:1,min:15,h:"1. Is it in the list?",steps:[
{k:"Ask",m:2,say:["Look around. Is Nam in our class today?","Yes or no? Python says True or False."],act:"Dùng tên học sinh thật trong lớp, hỏi hai ba câu cho vui, học sinh hô True hoặc False.",ans:["True! He is here.","False! She is not here."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 115",say:["Use in to ask about one value.","Use for and in to visit each element.","We do not need an index now."],act:"So sánh hai cách duyệt: for i in range(len(A)) cho chỉ số, for x in A cho luôn phần tử.",x:COLS("two",BOX("Ask a question","The answer is True or False.",CODE("A = [1, 2, 3, 4, 5]\n2 in A    → True\n10 in A   → False")),BOX("Visit each element","x is each element.",CODE("A = [10, 11, 12]\nfor x in A:\n    print(x)")))},
{k:"Task",m:3,src:"Câu hỏi 1 trong sách, trang 116",say:["A has four strings: 0, 1, 01, 10.","True or False?"],act:"A = [\"0\", \"1\", \"01\", \"10\"]. Chỗ dễ sai: số 1 khác xâu \"1\". Hai câu cuối là câu thêm.",x:PICKS(ISIN)+shellBox("k23",['A = ["0", "1", "01", "10"]',"1 in A",'"01" in A'],1)},
{k:"Task",m:3,src:"Câu hỏi 2 trong sách, trang 116",say:["What does in mean here? Watch the loop."],act:"Trong for x in A, từ in không hỏi đúng sai mà cho x lần lượt nhận từng giá trị.",x:loopBox("lb23",'A = [4, 7, 9]\nfor x in A:\n    print(x)',[["x",0]]),ans:["x is 4, then 7, then 9."]},
quickStep(E1,"Câu 4: x là phần tử, không phải chỉ số.")],
nb:["# 1. In","`x in A → True or False","`for x in A:","`    print(x)","Here x is each element. We do not need an index."]},
{id:"lenh",nav:"2. Clear, remove, insert",p:1,min:13,h:"2. Clear, remove, insert",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 116",say:["Clear: take away everything.","Remove: take away the first one with this value.","Insert: first the index, then the value."],act:"Bấm từng lệnh theo thứ tự, trước mỗi lệnh cho cả lớp đoán danh sách mới.",x:shellBox("m23",["A = [1, 2, 6, 10]","A.insert(2, 5)","A.remove(10)","A.append(1)","A.remove(1)","A.clear()"],1),ans:["1, 2, 5, 6, 10.","Only the first 1 is gone."]},
{k:"Task",m:3,say:["I say a job. You say the command!"],act:"Đọc từng việc thật nhanh, cả lớp hô tên lệnh.",x:PICKS(CMD)},
{k:"Task",m:3,src:"Câu hỏi 1 và 2 trong sách, trang 117",say:["When are append and insert at 0 the same?","How do we get 5 between 10 and 0?"],act:"Câu 1: khi danh sách rỗng. Câu 2: từ [1, 4, 10, 0] thành [1, 4, 10, 5, 0] bằng A.insert(3, 5).",x:shellBox("m23b",["A = [1, 4, 10, 0]","A.insert(3, 5)"],1),ans:["When the list is empty.","A insert 3, 5."]},
quickStep(E2,"Câu 2: remove chỉ bỏ phần tử đầu tiên tìm thấy.")],
nb:["# 2. Commands to change a list","`A.append(x)    → x at the end","`A.insert(k, x) → x at index k","`A.remove(x)    → the first x is gone","`A.clear()      → the list is empty","No x in the list? Remove gives an error."]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. How do we empty a list?","How do we put 7 at the start?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["We use clear.","We insert 7 at index 0."]},
{k:"Homework",m:2,src:"Luyện tập, câu 1 trong sách, trang 118",say:["Start with 1, 2, 2, 3, 4, 5, 5. Do two jobs."],act:"a) Chèn số 1 vào ngay sau số 1. b) Chèn để có hai lần cặp 3, 4 liền nhau: 3, 4, 3, 4.",x:CODE("A = [1, 2, 2, 3, 4, 5, 5]\nA.insert(1, 1)   # a) 1, 1, 2, 2, 3, 4, 5, 5\n\nB = [1, 2, 2, 3, 4, 5, 5]\nB.insert(5, 3)   # b)\nB.insert(6, 4)   # 1, 2, 2, 3, 4, 3, 4, 5, 5")}]},
{id:"tim-xep",nav:"3. Count, find, sort",p:2,min:13,h:"3. Count, find and sort",steps:[
backStep("in, insert and remove"),
{k:"Check",m:1,say:["Read your homework. Which commands did you use?"],act:"Gọi một em đọc câu a.",ans:["A insert 1, 1."]},
{k:"Explain",m:4,src:"Từ khóa trong tài liệu của Bộ, trang 114, 115",say:["Count: how many times?","Index: where is the first one?","Sort: small to big. Reverse: back to front."],act:"Bốn lệnh này có trong tài liệu của Bộ, sách không dạy riêng. Lưu ý: sort và reverse đổi chính danh sách, không viết A = A.sort().",x:shellBox("m23c",["A = [7, 2, 9, 2]","A.count(2)","A.index(9)","A.sort()","A.reverse()","A"],1),ans:["There are two 2s.","9 is at index 2."]},
{k:"Do",m:4,say:["Five students, stand in a line. Take a number card.","Class, say a command. Students, move!"],act:"Phát năm tờ giấy ghi số 4, 1, 3, 1, 5. Cả lớp hô sort, reverse, remove 1, insert… Các em đứng trên bảng di chuyển đúng theo lệnh, chính là danh sách đang thay đổi.",ans:["Sort! 1, 1, 3, 4, 5.","Reverse! 5, 4, 3, 1, 1.","Remove 1! 5, 4, 3, 1."]},
quickStep(E3,"Câu 5: A = A.sort() làm mất danh sách, A thành None.")],
nb:["# 3. Count, find and sort","`A.count(x)  → how many x","`A.index(x)  → the index of the first x","`A.sort()    → small to big","`A.reverse() → back to front"]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get n names. Show them in the opposite order.","Insert each name at index 0."],act:"Nhập An, Bình, Chi thì hiện Chi, Bình, An. Mỗi tên mới đẩy các tên cũ sang phải.",x:editBox("ed23a",[["Empty",""],["Names",T1]],"names.py"),ans:["The last name is now the first one."]},
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Take away all the negative numbers.","Why do we use while here?"],act:"Kết quả: [0, 1, 5, 9, 55]. Khi xóa một phần tử thì phần tử sau dồn lên, nên chỉ tăng k khi không xóa.",x:editBox("ed23b",[["Start here","A = [0, 1, -3, -10, 5, 9, -20, 55]\n"],["Answer",T2]],"negative.py"),ans:["The list gets shorter. So we use while."]},
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 3 trong sách",say:["Find 1, 2, 3 in a row. Where does it start?"],act:"Kết quả: chỉ số 3. Dùng break để dừng ở lần đầu tiên. Dừng ở len(A) − 2 để A[i+2] không vượt danh sách. Danh sách ở đây rút ngắn từ danh sách của sách.",x:editBox("ed23c",[["Start here","A = [0, 4, 0, 1, 2, 3, 8, 9, 0, 1, 2, 3]\n"],["Answer",T3]],"find.py"),ans:["It starts at index 3."]}],
nb:["# 4. Practice programs","Opposite order: insert each name at index 0.","Delete in a loop: use while, not for.","Find the first one: use break."]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:9,src:"Luyện tập, câu 2 trong sách, trang 118",say:["Delete the middle of the list.","5 elements: delete one. 4 elements: delete two."],act:"Danh sách có số lẻ phần tử thì xóa một phần tử giữa, số chẵn thì xóa hai phần tử giữa. Với [10, 20, 30, 40, 50] còn [10, 20, 40, 50]. Cho học sinh đổi danh sách thành [1, 2, 3, 4] để thử, kết quả là [1, 4]. Xóa A[k] trước rồi mới xóa A[k − 1].",x:editBox("ed23d",[["Empty",""],["Answer",MID]],"middle.py"),ans:["The middle index is len(A) floor divided by 2."]},
quickStep(E4,"Câu 1 và câu 2 là câu hỏi trang 117 của sách."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","`k = len(A) // 2 → the middle index","Know the index: use del. Know the value: use remove."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ method, insert.",x:COLS("three",...["Insert puts a value at ___.","Remove takes away the first ___.","Sort goes from ___ to ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 118",say:["Write the homework, please.","You are a list master now. Goodbye!"],act:`Câu 1: với n = 5 được [0, 2, 4, 6, 8].${CODE(VD1)}Câu 2: dãy Fibonacci, với n = 6 được [0, 1, 1, 2, 3, 5]. Mỗi số bằng tổng hai số đứng trước. Chương trình dùng cho n từ 2 trở lên.${CODE(VD2)}`}],
nb:["# Homework","1. Get n. Make a list of the first n even numbers.","2. Get n. Make a list: 0, 1, 1, 2, 3, 5, …","Each number is the sum of the two before it."]}],
score:[...E1,...E2,...E3,...E4,...ISIN,...CMD]});
}
