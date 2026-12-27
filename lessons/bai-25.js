{
const FIND=CHOOSE("25a",["0","4","-1","2"],[["`\"ababababab\".find(\"ab\")",0,"The first ab is at the start."],["`\"ababababab\".find(\"ab\", 4)",1,"Start looking from index 4."],["`\"Python\".find(\"th\")",3,"P is 0, y is 1, t is 2."],["`\"001100\".find(\"010\")",2,"Not found. We get minus 1."]]);
const JOB=CHOOSE("25b",["in","find","split","join"],[["Is it in the string? Yes or no?",0,"The answer is True or False."],["Where does it start?",1,"The answer is an index."],["Cut a sentence into words.",2,"We get a list."],["Put the words together.",3,"We get a string."],["Read three numbers on one line.",2,"First cut the line into three parts."]]);
const E1=quizSet("25e",[
["What is a substring?",["A small part of a string","A list","A number","A long loop"],0,"Its characters are next to each other."],
["What does find give?",["True","a list","a new string","an index"],3,"The place of the first one."],
["We cannot find the substring. What does find give?",["0","An error","-1","False"],2,"Minus 1 means: not found."],
["s is banana. What is s.find(\"an\")?",["0","1","3","2"],1,"b is 0. Then a, n."],
["Is this true? <code>\"010\" in \"001100\"</code>",["Yes, True","No, False","It is an error.","It is 1."],1,"The three characters are never in this order.","Is this true? zero one zero in zero zero one one zero zero"]]);
const E2=quizSet("25f",[
["What does split give us?",["A string","A number","A list","True"],2,"A list of small strings."],
["We cut a-b-c at the line. How many parts?",["1","2","5","3"],3,"a, b and c."],
["What does join give us?",["A string","A list","A number","An index"],0,"One long string."],
["Which line gives 1-2-3?",["<code>\"123\".split(\"-\")</code>","<code>\"-\".join([\"1\", \"2\", \"3\"])</code>","<code>\"-\".join([1, 2, 3])</code>","<code>[\"1\", \"2\", \"3\"].join(\"-\")</code>"],1,"The sign is first. The list has strings."],
["Split with nothing in the brackets cuts at ___.",["commas","letters","spaces","numbers"],2,"Many spaces are OK, too."]]);
const E3=quizSet("25g",[
["The line is 3 5 8. We split it. What is in the list?",["Strings","Integers","Floats","Nothing"],0,"We need int for math."],
["How do we change each part to a number?",["Use str.","Use join.","Use len.","Use int in a loop."],3,"One by one."],
["How many numbers did we type?",["The sum of the list","The length of the list","The first element","The last element"],1,"Use len."],
["Split, then join with one space. What happens?",["No spaces","Two spaces","One space between words","An error"],2,"The extra spaces are gone."],
["Where is the given name in a Vietnamese full name?",["At the end","At the start","In the middle","It is not there."],0,"Example: Nguyễn Văn An. The given name is An."]]);
const E4=quizSet("25h",[
["A is a list of words. Which one is the last word?",["<code>A[0]</code>","<code>A[len(A)]</code>","<code>A.find()</code>","<code>A[len(A) - 1]</code>"],3,"Count from 0."],
["Change the commas to spaces. What do we do?",["Find, then in","Split, then join","Join, then find","Only len"],1,"Cut at the commas. Glue with spaces."],
["The numbers can be 2.5 or 3. What do we use?",["float","int","str","len"],0,"Float is good for 2.5."],
["We want to know: is Java in s? What do we use?",["split","join","in","append"],2,"Yes or no."],
["Which command gives a list?",["find","join","len","split"],3,"Split cuts a string into a list."]]);
const FD='s = "Bước chân trên dải Trường Sơn"\nc = "Trường Sơn"\nif c in s:\n    print("Yes. It starts at index", s.find(c))\nelse:\n    print("No")';
const ANI='s = "gà,vịt,chó,lợn,ngựa,cá"\nA = s.split(",")\ns = " ".join(A)\nprint(s)';
const N1='s = input("Type integers: ")\nA = s.split()\nfor i in range(len(A)):\n    A[i] = int(A[i])\nprint("How many:", len(A))\nfor k in A:\n    print(k, end=" ")';
const N2='s = input("Type a sentence: ")\nA = s.split()\ns = " ".join(A)\nprint(s)';
const N3='n = int(input("How many students? "))\nname = []\nmiddle = []\nfor i in range(n):\n    A = input("Full name: ").split()\n    name.append(A[len(A) - 1])\n    del A[len(A) - 1]\n    middle.append(" ".join(A))\nfor i in range(n):\n    print(name[i], "|", middle[i])';
const L1='s = input("Type numbers: ")\nS = 0\nfor x in s.split():\n    S = S + float(x)\nprint("Sum:", S)';
const L2='s = input("Full name: ")\nA = s.split()\nn = len(A)\nprint("Name:", A[n - 1])\nif n > 2:\n    print("Middle name:", A[n - 2])';
const V1='s = input("Two numbers: ")\nA = s.split()\na = int(A[0])\nb = int(A[1])\nwhile b > 0:\n    r = a % b\n    a = b\n    b = r\nprint("The answer is", a)';
const V2='n = int(input("How many students? "))\nnames = []\nfor i in range(n):\n    A = input("Full name: ").split()\n    names.append(A[len(A) - 1])\nx = input("Which name? ")\nprint(names.count(x), "students")';

progLesson({n:25,title:"Some commands working with strings",name:"string commands",
goals:["<b>Find</b> a word in a string.","<b>Split</b> a string into a list.","<b>Join</b> a list into a string."],
room:"Nên cho học sinh thử split và join với chính câu tiếng Anh các em vừa nói.",
game:{o:GAME25,goal:"Cut and glue!",say:["The cat has long papers with words.","We need scissors and glue.","Which card is right? One, two, three, say it!","Scissors: split. Glue: join.","Today we learn these string commands."],
act:"Mục đích: split là kéo cắt xâu thành danh sách, join là hồ dán danh sách thành xâu, find cho biết vị trí. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>s.split()</code>; 2. <code>s.split(\",\")</code>; 3. <code>\" \".join(A)</code>; 4. <code>s.find(\"cat\")</code>; 5. số <code>-1</code>; 6. <code>\" \".join(s.split())</code>."},
words:[
["Substring","/ˈsʌbstrɪŋ/","XẮP-x-t-ring","The word tho is a substring of Python."],
["Find method","/faɪnd ˈmeθəd/","phai-n-đ ME-thợt","The find method gives an index."],
["Split method","/splɪt ˈmeθəd/","x-p-lít ME-thợt","The split method cuts a string."],
["Join method","/dʒɔɪn ˈmeθəd/","choi-n ME-thợt","The join method puts words together."],
["Separator","/ˈsepəreɪtə(r)/","XE-pơ-rây-tờ","The comma is the separator."],
["Occurrence","/əˈkʌrəns/","ơ-CĂ-rần-x","Find gives the first occurrence."],
["Not found","/nɒt faʊnd/","nót phao-n-đ","Minus 1 means not found."]],page:"122, 123",
ask:{say:["Is Trường Sơn in this sentence? Where?"],act:"Câu khởi động của sách, trang 123: c = \"Trường Sơn\", m = \"Bước chân trên dải Trường Sơn\". Có, bắt đầu từ chỉ số 19. Để học sinh đếm tay trước cho thấy cần có lệnh find.",ans:["Yes, it is.","It starts at index 19."]},
speak:"Split có cụm phụ âm spl-, tập chậm: s, sp, spl, split. Occurrence nhấn âm thứ hai.",
parts:[
{id:"tim",nav:"1. In and find",p:1,min:15,h:"1. Is it there? Where?",steps:[
{k:"Ask",m:2,say:["I say a word. Is cat in the word caterpillar?","Is ten in the word listen?"],act:"Trò nhanh: tìm từ nhỏ trong từ to. Listen có list và ten, caterpillar có cat và pill.",ans:["Yes! Cat is at the start.","Yes! Ten is at the end."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 123",say:["In: yes or no?","Find: where does it start?","Not found? We get minus 1. No error."],act:"Find có thể có thêm số thứ hai là vị trí bắt đầu tìm. Find chỉ cho vị trí của lần xuất hiện đầu tiên.",x:COLS("two",BOX("In","The answer is True or False.",CODE('"cat" in "my cat"\n→ True')),BOX("Find","The answer is an index.",CODE('"my cat".find("cat")     → 3\n"my cat".find("dog")     → -1\n"ababab".find("ab", 1)   → 2')))},
{k:"Task",m:3,src:"Khởi động trong sách, trang 123",say:["Now ask Python the first question."],act:"Kết quả: chỉ số 19. Cho học sinh đổi c thành từ khác để thử.",x:editBox("ed25a",[["Book strings",FD]],"find.py"),ans:["Yes. It starts at index 19."]},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 124",say:["What does find give? Guess first."],act:"Dòng 2 và dòng 4 lấy từ câu hỏi của sách: find(\"ab\", 4) cho 4; \"010\" không có trong \"001100\".",x:PICKS(FIND)},
quickStep(E1,"Câu 5: các kí tự của xâu con phải đứng liền nhau.")],
nb:["# 1. In and find","`s1 in s         → True or False","`s.find(s1)      → the first index, or -1","`s.find(s1, k)   → start looking from index k"]},
{id:"tach-noi",nav:"2. Split and join",p:1,min:13,h:"2. Split and join",steps:[
{k:"Do",m:2,say:["Here is a paper: I love fish. Cut it into words!","Now glue it again. Put a line between the words."],act:"Chuẩn bị dải giấy, kéo và băng dính. Một em cắt, một em dán, cả lớp hô Split! và Join!.",ans:["Split! I, love, fish.","Join! I-love-fish."]},
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 124",say:["Split: from a string to a list.","Join: from a list to a string.","The separator says where to cut."],act:"Chỉ rõ thứ tự khi viết join: dấu nối đứng trước, danh sách trong ngoặc. Các phần tử phải là xâu.",x:COLS("two",BOX("Split","String to list.",CODE('"a b c".split()\n→ ["a", "b", "c"]\n"a,b".split(",")\n→ ["a", "b"]')),BOX("Join","List to string.",CODE('" ".join(["a", "b"])\n→ "a b"\n"-".join(["a", "b"])\n→ "a-b"')))},
{k:"Task",m:4,src:"Câu hỏi mục 2 trong sách, trang 125",say:["Six animals with commas. Change the commas to spaces!"],act:"Dùng split(\",\") rồi \" \".join. Kết quả: gà vịt chó lợn ngựa cá.",x:editBox("ed25b",[["Start here",'s = "gà,vịt,chó,lợn,ngựa,cá"\n'],["Answer",ANI]],"animals.py"),ans:["First split, then join."]},
quickStep(E2,"Câu 4: [1, 2, 3] là số nên join báo lỗi.")],
nb:["# 2. Split and join",'`s.split()      → a list, cut at spaces','`s.split(",")   → a list, cut at commas','`" ".join(A)    → one string, with spaces']},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What do split and join do?","What does minus 1 mean?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["Split cuts. Join glues.","It means not found."]},
{k:"Homework",m:2,say:["Get a sentence. How many words does it have?"],act:"Gợi ý: đếm số phần tử của danh sách sau khi split.",x:CODE('s = input("A sentence: ")\nA = s.split()\nprint(len(A), "words")')}]},
{id:"doc-so",nav:"3. Numbers on one line",p:2,min:13,h:"3. Numbers on one line",steps:[
backStep("split and join"),
{k:"Check",m:1,say:["Read your homework. Which command counts the words?"],act:"Đáp án: len sau khi split.",ans:["We use len."]},
{k:"Explain",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["We type many numbers on one line.","Split gives strings. We need int.","Change them one by one."],act:"Bấm từng lệnh, chỉ vào dòng Memory: trước khi đổi là ['5', '7'], sau khi đổi là [5, 7].",x:shellBox("k25",['s = "5 7 12"',"A = s.split()","A[0] + A[1]","for i in range(len(A)):\n    A[i] = int(A[i])","A[0] + A[1]"],1),ans:["57? They are strings!","Now it is 12."]},
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get integers on one line.","How many numbers? Show them again."],act:"Nhập 3 8 1 9 thì hiện How many: 4 và dãy 3 8 1 9.",x:editBox("ed25c",[["Empty",""],["Answer",N1]],"numbers.py"),ans:["Split, then int, then len."]},
quickStep(E3,"Câu 5: tên người Việt đứng cuối, khác tên người Anh.")],
nb:["# 3. Numbers on one line","`A = input().split()","`for i in range(len(A)):","`    A[i] = int(A[i])","Split gives strings. Use int before you do math."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:4,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Some people type too many spaces.","Keep only one space between two words."],act:"Hai dòng là đủ: split rồi join với một dấu cách.",x:editBox("ed25d",[["Empty",""],["Answer",N2]],"space.py"),ans:["Split, then join with one space."]},
{k:"Task",m:8,src:"Thực hành, nhiệm vụ 3 trong sách",say:["Get n full names.","Show the given name first. Then show the other words."],act:"Tên là phần tử cuối của danh sách, xóa phần tử cuối rồi nối phần còn lại thành họ đệm. Nguyễn Văn An thì in: An | Nguyễn Văn.",x:editBox("ed25e",[["Empty",""],["Answer",N3]],"names.py"),ans:["The given name is the last element.","Then we delete it and join the others."]},
{k:"Ask",m:2,say:["Where is the given name in English names?"],act:"Tên người Anh viết tên trước, họ sau: Tom Smith. Cho học sinh giới thiệu: “My given name is ___. My family name is ___.”",ans:["In English, the given name is first.","My family name is Nguyễn."]}],
nb:["# 4. Work with names","`A = name.split()","`A[len(A) - 1] → the given name","`A[0]          → the family name"]},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 126",say:["Get many numbers. Find the sum.","The numbers can have a point."],act:"Đề cho cả số thực nên dùng float. Nhập 1.5 2 3 thì tổng là 6.5.",x:editBox("ed25f",[["Empty",""],["Answer",L1]],"sum.py"),ans:["We use float here."]},
{k:"Task",m:3,src:"Luyện tập, câu 2 trong sách, trang 126",say:["Get a full name. Show the given name and the middle name."],act:"Nguyễn Thị Mai: tên Mai, tên đệm Thị. Họ tên chỉ có hai từ thì không có tên đệm.",x:editBox("ed25g",[["Empty",""],["Answer",L2]],"middle.py")},
{k:"Task",m:2,say:["Which command do we need?"],act:"Làm nhanh cả lớp, giơ 1, 2, 3 hoặc 4 ngón tay.",x:PICKS(JOB)},
quickStep(E4,"Câu 2 là câu hỏi trang 125 của sách."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","Sum of the numbers on one line:","`for x in s.split():","`    S = S + float(x)"]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ split, separator.",x:COLS("three",...["Split makes a ___ from a string.","Join makes a ___ from a list.","Not found? Find gives ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 126",say:["Write the homework, please.","Well done, class. Goodbye!"],act:`Câu 1: nhập hai số trên một dòng, tìm ước chung lớn nhất (ƯCLN). Với 12 18 được 6.${CODE(V1)}Câu 2: nhập n họ tên, nhập một tên, đếm số bạn có tên đó. Chỉ so với từ cuối nên không đếm nhầm tên đệm.${CODE(V2)}`}],
nb:["# Homework","1. Get two numbers on one line. Find the biggest number that divides both.","2. Get n full names and one given name. How many students have it?"]}],
score:[...E1,...E2,...E3,...E4,...FIND,...JOB]});
}
