{
const VAL=CHOOSE("24a",["A string","Not a string"],[["`\"123&*()+-ABC\"",0,"It has quotes. The length is 12."],["`\"1010110&0101001\"",0,"It has quotes. The length is 15."],["`\"Tây Nguyên\"",0,"The space is a character, too. The length is 10."],["`11111111 = 256",1,"It has no quotes."]]);
const SUB=CHOOSE("24b",["True","False"],[["`\"abc\" in \"abcabcabca\"",0,"It is at the start."],["`\"abcabc\" in \"abcabcabca\"",0,"Two times abc is in it."],["`\"abcabca\" in \"abcabcabca\"",0,"Look at the last 7 letters."],["`\"abc123\" in \"abcabcabca\"",1,"There are no numbers in it."]]);
const E1=quizSet("24e",[
["What is a string?",["A number","A sequence of characters","A loop","A command"],1,"Letters, numbers, spaces and signs."],
["s is Python. What is s[0]?",["y","n","P","0"],2,"The first index is 0."],
["What is the length of the string A B C with two spaces?",["3","4","6","5"],3,"Three letters and two spaces."],
["What is the last index of a string s?",["<code>len(s) - 1</code>","<code>len(s)</code>","<code>len(s) + 1</code>","<code>0</code>"],0,"We count from 0."],
["We run s[0] = \"A\". What happens?",["The first letter changes.","The string is empty.","Nothing","An error"],3,"We cannot change one character."]]);
const E2=quizSet("24f",[
["<code>for ch in s:</code> What is ch?",["an index","one character","the length","the string"],1,"It goes from first to last.","What is C H?"],
["<code>for i in range(len(s)):</code> What is s[i]?",["one character","a number","the length","an error"],0,"The index is i. The character is s[i].","What is s[i]?"],
["What does the in operator give for two strings?",["A number","A list","True or False","A string"],2,"Is it in the string? Yes or no."],
["How many turns? The loop visits HELLO.",["4","6","1","5"],3,"Five letters. Five turns."],
["Which one is True?",["<code>\"py\" in \"Python\"</code>","<code>\"th\" in \"Python\"</code>","<code>\"no\" in \"Python\"</code>","<code>\"Pyt \" in \"Python\"</code>"],1,"Small p and big P are different."]]);
const E3=quizSet("24g",[
["Which condition asks: is ch a digit?",["<code>ch == 0</code>","<code>ch in \"0123456789\"</code>","<code>ch > 9</code>","<code>int = ch</code>"],1,"We look for ch in a string of digits."],
["We want to make a new string. How do we start?",["<code>t = 0</code>","<code>t = []</code>","<code>t = \"\"</code>","<code>t = s</code>"],2,"Start with an empty string."],
["Which line adds ch at the end of t?",["<code>t = t + ch</code>","<code>t.append(ch)</code>","<code>t = ch</code>","<code>t[0] = ch</code>"],0,"Strings have no append."],
["s is 81723. We keep only the odd digits. What do we get?",["82","8172","173","13"],2,"1, 7 and 3 are odd."],
["What is the same for lists and strings?",["We can change one element.","They have append.","They have sort.","They have an index and a length."],3,"Both start at index 0."]]);
const E4=quizSet("24h",[
["s is Python. What is s[0] + s[1] + s[2]?",["Pyt","yth","P","Pyth"],0,"Characters 0, 1 and 2."],
["s2 has 6 characters. Where is the middle?",["index 6","index 2","index 1","index 3"],3,"6 floor divided by 2 is 3."],
["We look for 10 in the string 0110. What do we get?",["False","True","An error","2"],1,"1 and 0 are next to each other."],
["We ask for s[10]. The string has 5 characters. What happens?",["We get a space.","We get the last one.","IndexError","NameError"],2,"The last index is 4."],
["How do we count the letter a?",["A loop and an if","Only len","Only print","Only input"],0,"See an a? Add 1."]]);
const ST='s = "Thời khóa biểu"';
const ODD='s = "81723"\nskq = ""\nfor ch in s:\n    if int(ch) % 2 != 0:\n        skq = skq + ch\nprint(skq)';
const N1='n = int(input("How many students? "))\nA = []\nfor i in range(n):\n    name = input("Full name: ")\n    A.append(name)\nfor name in A:\n    print(name)';
const N2A='s = input("Type a string: ")\nfound = False\nfor k in range(len(s) - 1):\n    if s[k] == "1" and s[k+1] == "0":\n        found = True\n        break\nif found:\n    print("10 is in the string")\nelse:\n    print("10 is not in the string")';
const N2B='s = input("Type a string: ")\nif "10" in s:\n    print("10 is in the string")\nelse:\n    print("10 is not in the string")';
const L1='s = input("Type a string: ")\nt = ""\nfor i in range(3):\n    t = t + s[i]\nprint(t)';
const L2='s = input("Type a string: ")\nfound = False\nfor ch in s:\n    if ch in "0123456789":\n        found = True\nif found:\n    print("There is a digit")\nelse:\n    print("No digits")';
const V1='s1 = input("s1 = ")\ns2 = input("s2 = ")\nk = len(s2) // 2\nt = ""\nfor i in range(len(s2)):\n    if i == k:\n        t = t + s1\n    t = t + s2[i]\nprint(t)';
const V2='n = int(input("How many students? "))\nC = 0\nfor i in range(n):\n    name = input("Full name: ")\n    if "Hương" in name:\n        C = C + 1\nprint("Students with the name Hương:", C)';

progLesson({n:24,title:"Strings",name:"strings",
goals:["<b>Get</b> a character with an index.","<b>Visit</b> each character with a loop.","<b>Ask</b>: is this word in the string?"],
room:"Học sinh nên thử với tên của chính mình: đếm số chữ, lấy chữ đầu, chữ cuối.",
game:{o:GAME24,goal:"Fix the letter necklace!",say:["The cat has a necklace with letters.","Look at the small numbers. The first one is 0!","Which card is right? One, two, three, say it!","Can we change one letter? No! It is glued.","Letters in a row: we call it a string."],
act:"Mục đích: học sinh thấy xâu giống danh sách ở chỗ có chỉ số và độ dài, nhưng không thay được từng kí tự. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Đáp án: 1. <code>len(s)</code>; 2. <code>s[0]</code>; 3. <code>s[len(s) - 1]</code>; 4. <code>s = \"HAT\"</code>; 5. <code>\"cat\" in s</code>; 6. <code>for ch in s:</code>."},
words:[
["String","/strɪŋ/","x-t-ring","A string is letters in a row."],
["Character","/ˈkærəktə(r)/","KE-rịc-tờ","A space is a character, too."],
["Index","/ˈɪndeks/","IN-đếch-x","The index of the first character is 0."],
["Length","/leŋθ/","leng-th (thè nhẹ lưỡi)","The length of Hello is 5."],
["Immutable","/ɪˈmjuːtəbl/","i-MIU-tơ-bồ","Immutable means: we cannot change it."],
["Traversal","/trəˈvɜːsl/","trơ-VƠ-xồ","Traversal means: visit each character."],
["In operator","/ɪn ˈɒpəreɪtə(r)/","in O-pơ-rây-tờ","The in operator looks for a word."]],page:"118, 119",
ask:{say:["How did the robot find the first letter?","How did it count the letters?"],act:"Câu khởi động của sách, trang 119, cũng hỏi đúng hai ý này: lấy từng kí tự của xâu và đếm số kí tự.",ans:["It used index 0.","It used len."]},
speak:"Character đọc /k/ ở đầu, không đọc ch. Immutable nhấn âm thứ hai.",
parts:[
{id:"xau",nav:"1. Strings",p:1,min:15,h:"1. A string is like a list",steps:[
{k:"Do",m:2,say:["Write your name on paper. Write numbers under it.","Start from 0! What is your last number?"],act:"Mỗi em viết tên mình và đánh số từ 0. Tên An thì số cuối là 1. Hỏi vài em: “What is character number 1?”",ans:["My name is Nam. The last number is 2."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 119",say:["A string is a sequence of characters.","It has an index and a length, like a list.","But we cannot change one character!"],act:"Ví dụ của sách: s = \"Thời khóa biểu\", độ dài 14, s[0] là T, s[10] là b. Dấu cách cũng là một kí tự. Bấm lệnh cuối để thấy TypeError.",x:COLS("two",BOX("The same as a list","An index and a length.",CODE(ST+'\nlen(s)   → 14\ns[0]     → "T"\ns[10]    → "b"')),BOX("Not the same","We cannot change one character.",CODE('A = [1, 2]\nA[0] = 5     # OK\ns = "abc"\ns[0] = "A"   # error')))+shellBox("k24",[ST,"len(s)","s[10]",'s[0] = "A"'],1)},
{k:"Task",m:3,src:"Câu hỏi mục 1 trong sách, trang 120",say:["Is it a string? What is the length?"],act:"Ba xâu đầu có độ dài 12, 15 và 10. Dòng cuối không có dấu nháy nên không phải xâu.",x:PICKS(VAL)},
{k:"Task",m:3,say:["Get your name. Show the length.","Then show the first and the last character."],act:"Học sinh chạy với tên thật của mình. Kí tự cuối là name[len(name) − 1].",x:editBox("ed24a",[["My name",'name = input("Your name: ")\nprint("Length:", len(name))\nprint("First:", name[0])\nprint("Last:", name[len(name) - 1])'],["Empty",""]],"name.py")},
quickStep(E1,"Câu 3: viết chữ A B C lên bảng, đếm cả dấu cách.")],
nb:["# 1. Strings","A string is a sequence of characters.","`s[0]     → the first character","`len(s)   → the length","We cannot change one character. We make a new string."]},
{id:"duyet",nav:"2. Visit and ask",p:1,min:13,h:"2. Visit each character",steps:[
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 120",say:["Way 1: use the index.","Way 2: use the character. It is short!","In asks: is this word in the string?"],act:"Hai cách duyệt cho kết quả giống nhau. Cách 2 gọn hơn nhưng không cho biết vị trí.",x:COLS("three",BOX("Way 1","Use an index.",CODE("for i in range(len(s)):\n    print(s[i])")),BOX("Way 2","Use each character.",CODE("for ch in s:\n    print(ch)")),BOX("Ask","True or False.",CODE('"th" in "Python"\n→ True')))},
{k:"Task",m:3,src:"Câu hỏi 1 mục 2 trong sách, trang 121",say:["What does this program keep?","Press Next. Watch skq."],act:"Đáp án: \"173\", chương trình giữ lại các chữ số lẻ. Cho học sinh đoán giá trị của skq trước mỗi lần bấm.",x:loopBox("lb24",ODD,[["ch",0],["skq",1]]),ans:["It keeps the odd digits.","The answer is 173."]},
{k:"Task",m:3,src:"Câu hỏi 2 mục 2 trong sách, trang 121",say:["Is the short one in the long one?"],act:"Trong sách: s1 = \"abc\", s2 = \"abcabcabca\". Dòng 2 chính là s1 + s1. Chỉ câu cuối sai.",x:PICKS(SUB)},
quickStep(E2,"Câu 5: Python phân biệt chữ hoa và chữ thường.")],
nb:["# 2. Visit each character","`for i in range(len(s)):   → s[i]","`for ch in s:              → ch","`s1 in s2 → True or False"]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What is immutable?","What is the last index?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["We cannot change one character.","The length minus 1."]},
{k:"Homework",m:2,say:["Get a word. How many times do you see the letter a?"],act:"Giống phiếu học tập, bài 3 câu 2.",x:CODE('s = input("A word: ")\nC = 0\nfor ch in s:\n    if ch == "a":\n        C = C + 1\nprint(C)')}]},
{id:"xau-moi",nav:"3. Make a new string",p:2,min:13,h:"3. Make a new string",steps:[
backStep("strings"),
{k:"Check",m:1,say:["Read your homework. How many a in banana?"],act:"Đáp án: 3.",ans:["Three."]},
{k:"Explain",m:4,say:["Start with an empty string.","Each turn, add a character at the end.","Plus joins two strings."],act:"Vì không sửa được xâu cũ nên ta tạo xâu mới. So với danh sách: danh sách rỗng [] và append, còn xâu rỗng \"\" và dấu cộng.",x:loopBox("lb24b",'s = "CAT"\nt = ""\nfor ch in s:\n    t = ch + t\nprint(t)',[["ch",0],["t",1]]),ans:["t is C, then AC, then TAC.","It is back to front!"]},
{k:"Task",m:4,say:["Put a star after each letter: C*A*T*","Change one line. Which one?"],act:"Sửa dòng t = ch + t thành t = t + ch + \"*\". Cho học sinh tự thử trước khi bấm Answer.",x:editBox("ed24b",[["Start here",'s = "CAT"\nt = ""\nfor ch in s:\n    t = ch + t\nprint(t)'],["Answer",'s = "CAT"\nt = ""\nfor ch in s:\n    t = t + ch + "*"\nprint(t)']],"star.py"),ans:["t = t + ch + star."]},
quickStep(E3,"Câu 3: xâu không có append.")],
nb:["# 3. Make a new string",'`t = ""',"`for ch in s:","`    t = t + ch","Start with an empty string. Add one character each turn."]},
{id:"thuc-hanh",nav:"4. Write programs",p:2,min:14,h:"4. Write programs",steps:[
{k:"Task",m:5,src:"Thực hành, nhiệm vụ 1 trong sách",say:["Get n full names. Put them in a list.","Show one name on each line."],act:"Giống Bài 22 nhưng dùng for name in A để in. Nhập n = 3 khi chạy thử.",x:editBox("ed24c",[["Empty",""],["Names",N1]],"names.py")},
{k:"Task",m:7,src:"Thực hành, nhiệm vụ 2 trong sách",say:["Get a string. Is 10 in the string?","Do it in two ways."],act:"Cách 1: tìm chỉ số k mà s[k] là \"1\" và s[k+1] là \"0\". Cách 2: dùng in. Vòng lặp ở cách 1 dừng ở len(s) − 1 để s[k+1] không vượt xâu. Thử với 00100 và 0011.",x:editBox("ed24d",[["Empty",""],["Way 1",N2A],["Way 2",N2B]],"find10.py"),ans:["Way 2 is shorter."]},
{k:"Ask",m:2,say:["Which way do you like? Why?"],act:"Cho học sinh nói theo cặp rồi mời một cặp trả lời.",ans:["I like way 2. It is short.","I like way 1. I can see every step."]}],
nb:["# 4. Is 10 in the string?",'`if "10" in s:','`    print("Yes")',"`else:",'`    print("No")']},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 122",say:["Get a string. Make a new string with the first 3 characters."],act:"Với Python được Pyt. Hỏi thêm: xâu có ít hơn 3 kí tự thì sao? Báo IndexError, nên cần kiểm tra độ dài trước.",x:editBox("ed24e",[["Empty",""],["Answer",L1]],"first3.py"),ans:["We need characters 0, 1 and 2."]},
{k:"Task",m:5,src:"Luyện tập, câu 2 trong sách, trang 122",say:["Get a string. Does it have a digit?"],act:"Thử với Lop10A1 (có) và Python (không).",x:editBox("ed24f",[["Empty",""],["Answer",L2]],"digit.py"),ans:["We visit each character. Is it in 0 to 9?"]},
quickStep(E4,"Câu 2: chuẩn bị cho bài về nhà câu 1."),
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài chọn đáp án."}],
nb:["# Practice","Is ch a digit?",'`if ch in "0123456789":']},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm từ character, immutable.",x:COLS("three",...["The first index of a string is ___.","We cannot change one ___.","The length of my name is ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 122",say:["Write the homework, please.","Great work! See you next time."],act:`Câu 1: chèn s1 vào giữa s2, tại vị trí len(s2) // 2. Với s1 = \"XY\", s2 = \"abcd\" được abXYcd.${CODE(V1)}Câu 2: đếm số bạn tên Hương trong danh sách. Cách dùng in đếm cả bạn có tên đệm là Hương; Bài 25 sẽ có cách lấy đúng tên.${CODE(V2)}`}],
nb:["# Homework","1. Get s1 and s2. Put s1 in the middle of s2.","2. Get n full names. How many students have the name Hương?"]}],
score:[...E1,...E2,...E3,...E4,...VAL,...SUB]});
}
