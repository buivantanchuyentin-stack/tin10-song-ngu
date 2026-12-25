{
const T4=["Integer","Float","String","Boolean"];
const TYPE=CHOOSE("18t",T4,[['`"15 + 20 - 7"',2,"Look at the quotes. It is text."],["`32 > 45",3,"The answer is False.","32 > 45"],["`13 != 8 + 5",3,"8 + 5 is 13. So the answer is False.","13 != 8 + 5"],["`1 == 2",3,"The answer is False.","1 == 2"],["`3.14",1,"It has a point.","3.14"],["`-12",0,"It is a whole number.","minus 12"]]);
const CONV=CHOOSE("18c",["OK","Error"],[["`str(150)",0,"It is the text 150."],['`int("1110")',0,"It is the number 1110."],['`float("15.0")',0,"It is the number 15.0."],['`int("12.0")',1,"The text has a point. Use float."]]);
const BAD=CHOOSE("18b",["OK","Error"],[['`int("12 + 45")',1,"It is not one number. Python does not do this math."],["`float(123.56)",0,"It is a number with a point."],['`float("123,5.5")',1,"The comma is wrong."]]);
const E1=quizSet("18e",[
["What does input do?",["It waits. You type.","It shows a picture.","It closes Python.","It does math."],0,"Then the variable keeps your text."],
["What does print do?",["It asks you.","It shows things on the screen.","It deletes things.","It waits."],1,"This is the output."],
["You type 5 after an input command. What does Python get?",["An integer","A float","A string","Nothing"],2,"Input always gives text."],
["We put a ___ between two things in print.",["star","point","dot","comma"],3,"Python shows a space there."],
["Why do we write a text in the input command?",["To tell the person what to type","To make it fast","To close the program","To draw"],0,"It is a small message."]]);
const E2=quizSet("18f",[
["Which command shows the data type?",["print","type","input","quit"],1,"Example: type(5)."],
["True is ___.",["an integer","a string","a float","a boolean"],3,"A boolean is True or False."],
["The type name for text is ___.",["str","int","float","bool"],0,"It is short for string."],
["What is the answer of 5 > 3?",["8","5","True","False"],2,"5 is bigger than 3."],
["What type is 7.0?",["Integer","Float","String","Boolean"],1,"It has a point."]]);
const E3=quizSet("18g",[
["Which command changes the text 25 to an integer?",['<code>str("25")</code>','<code>type("25")</code>','<code>int("25")</code>','<code>input("25")</code>'],2,"Now we can do math."],
["Which one is an error?",['<code>int("abc")</code>','<code>int("7")</code>','<code>float("7.5")</code>','<code>str(7)</code>'],0,"The text abc is not a number."],
["What is int(3.9)?",["4","3","3.9","An error"],1,"It cuts the part after the point."],
["What is float(5)?",["5.5","50","An error","5.0"],3,"Now it has a point."],
["Why do we need type conversion?",["To do math with numbers we type","To make text big","To save the file","To change the color"],0,"Text plus a number is an error."]]);
const E4=quizSet("18h",[
["Which line gets a whole number?",['<code>n = input("n: ")</code>','<code>n = int(input("n: "))</code>','<code>n = print("n: ")</code>','<code>n = str(input("n: "))</code>'],1,"First input. Then int."],
["Which line gets a number with a point?",['<code>x = input("x: ")</code>','<code>x = int(input("x: "))</code>','<code>x = type("x: ")</code>','<code>x = float(input("x: "))</code>'],3,"First input. Then float."],
["We type 2.5. The program uses int and input. What happens?",["An error","It gets 2","It gets 3","It gets 2.5"],0,"The text 2.5 is not a whole number."],
["What runs first in int(input())?",["int","print","input","quit"],2,"The inside part goes first."],
["How many closing brackets are at the end of int(input())?",["One","Two","Three","No brackets"],1,"One for input. One for int."]]);
const HI='name = input("Your name: ")\nage = int(input("Your age: "))\nprint("Hello", name)\nprint("Next year you are", age + 1)';
const REC='a = int(input("Width a = "))\nb = float(input("Length b = "))\nprint("The area of the rectangle is:", a * b)';
const VD1='ss = int(input("Seconds: "))\nday = ss // 86400\nhour = ss % 86400 // 3600\nminute = ss % 3600 // 60\nsecond = ss % 60\nprint(day, "days", hour, "hours", minute, "minutes", second, "seconds")';
const VD2='a = float(input("a = "))\nb = float(input("b = "))\nc = float(input("c = "))\nC = a + b + c\np = C / 2\nS = (p * (p-a) * (p-b) * (p-c)) ** 0.5\nprint("C =", C)\nprint("S =", S)';

progLesson({n:18,title:"Input and output commands",name:"input and output",
goals:["<b>Use</b> input and print to talk with a program.","<b>Name</b> four data types.","<b>Change</b> text to a number."],
room:"Các ô Python trên trang chạy được <code>input()</code>: khi chương trình hỏi, một ô nhập hiện ra ở bên dưới, học sinh gõ câu trả lời rồi nhấn Enter.",
game:{o:GAME18,goal:"Teach the robot to ask!",say:["Our robot wants to talk to the cat.","The robot asks. The cat types. The robot answers.","Read the four cards. Which one is right?","One, two, three, say it!","What did the robot do? It asked and it answered.","In Python, we say input and output."],
act:"Mục đích: học sinh gặp trước các ý của bài bằng lệnh Python thật. Cách chơi: bấm PLAY, có 6 nhiệm vụ, mỗi nhiệm vụ khoảng một phút. Cho cả đội đoán người máy sẽ làm gì rồi mới bấm. Hai ô vàng và nâu cho thấy mèo gõ gì và người máy nhớ gì; để ý dấu nháy quanh giá trị là dấu hiệu của xâu. Đáp án: 1. <code>name = input(&quot;Your name? &quot;)</code>; 2. <code>print(&quot;Hello&quot;, name)</code>; 3. <code>print(int(fish) + 2)</code> (đổi xâu thành số); 4. <code>milk = float(input(&quot;Milk? &quot;))</code>; 5. <code>print(type(milk))</code>; 6. <code>print(10 &gt; 5)</code> (kiểu lôgic)."},
words:[
["Input","/ˈɪnpʊt/","IN-pút","The program waits for the input."],
["Output","/ˈaʊtpʊt/","AO-pút","Look at the output on the screen."],
["Data type","/ˈdeɪtə taɪp/","ĐÂY-tờ tai-p","Use type to check the data type."],
["Integer (int)","/ˈɪntɪdʒə(r)/","IN-ti-giờ","5 and −12 are integers."],
["Float","/fləʊt/","phlâu-t","3.14 is a float."],
["String (str)","/strɪŋ/","x-trinh","Input always gives a string."],
["Boolean (bool)","/ˈbuːliən/","BU-li-ần","A boolean is True or False."],
["Type conversion","/taɪp kənˈvɜːʃn/","tai-p cần-VỚ-shần","We need type conversion before we do math."]],page:"94, 95",
ask:{say:["The robot asked the cat. What did the cat do?"],act:"Dẫn từ trò chơi vào bài. Vẽ ba ô nối bằng mũi tên: input, program, output. Input là thứ ta gõ vào, output là thứ hiện ra màn hình.",ans:["The cat typed its name."]},
speak:"Phân biệt input (nhấn âm đầu) và output (nhấn âm đầu). Int, str, bool là cách viết tắt trong Python.",
parts:[
{id:"vao-ra",nav:"1. Input and print",p:1,min:14,h:"1. Ask and answer",steps:[
{k:"Ask",m:2,src:"Khởi động trong sách, trang 97",say:["We know print. It shows things.","Now look at the word input. What does it do?"],act:"Cho học sinh đoán. Sách cũng mở bài bằng câu đoán cú pháp và chức năng của lệnh input().",ans:["It gets something from us.","We type on the keyboard."]},
{k:"Explain",m:4,src:"Hoạt động 1 trong sách, trang 97",say:["Input shows a message. Then it waits.","You type. Then press Enter.","The variable keeps your text."],act:"Bấm nút đầu tiên. Dấu nhắc đổi thành “Input:”, gõ tên rồi nhấn Enter. Bấm tiếp hai nút sau và chỉ vào dòng Memory. Mẫu lệnh: biến = input(dòng thông báo). Dòng thông báo có thể bỏ trống nhưng nên có để người dùng biết phải gõ gì.",x:shellBox("i1",['name = input("Your name: ")',"name",'print("Hello", name)'],1),ans:["My name is in the variable name."]},
{k:"Task",m:2,src:"Hoạt động 1 trong sách, trang 97",say:["Type the number 5. What is a * 3? Guess first!"],act:"Phần lớn học sinh đoán 15. Python cho 555, vì input() luôn trả về xâu kí tự, kể cả khi ta gõ số. Chỉ vào dấu nháy quanh '5' ở dòng Memory. Dùng tiếp ô Python ở trên.",x:`<div class="row chips">${cmdBtn("i1",'a = input("a = ")')}${cmdBtn("i1","a * 3")}</div>`,ans:["It is 555! The input is text."]},
{k:"Explain",m:3,say:["Print can show many things. Use commas.","Python puts a space between them.","At the end, it goes to a new line."],act:"Nhắc lại lệnh print ở Bài 16 và thêm hai tùy chọn hay dùng. sep đổi dấu ngăn cách, end đổi phần cuối dòng. Hai tùy chọn này sẽ dùng nhiều ở bài về vòng lặp.",x:COLS("three",BOX("Many things","Use commas.",CODE('print("Age:", 16)\n→ Age: 16')),BOX("Change the space","The word is sep.",CODE('print(1, 2, sep="-")\n→ 1-2')),BOX("Stay on the line","The word is end.",CODE('print("A", end=" ")\nprint("B")\n→ A B')))},
quickStep(E1,"Câu 3 là ý quan trọng nhất của bài. Nếu nhiều em chọn sai, cho làm lại phép a * 3 ở trên.")],
nb:["# 1. Input and print",'Input: the program waits. We type. The variable keeps the text.','`<variable> = input(<message>)','`name = input("Your name: ")',"Input always gives a string.","Output: print shows values. Use commas.",'`print("Hello", name)']},
{id:"kieu",nav:"2. Data types",p:1,min:14,h:"2. What type is it?",steps:[
{k:"Ask",m:2,src:"Hoạt động 2 trong sách, trang 98",say:["Python has many types of data.","How can we know the type?"],act:"Nhắc lại ba kiểu đã học ở Bài 16: số nguyên, số thực, xâu. Hỏi xem lệnh nào trong trò chơi cho biết kiểu dữ liệu.",ans:["We ask Python. We use type."]},
{k:"Explain",m:4,src:"Hoạt động 2 trong sách, trang 98",say:["Four types today: int, float, str and bool.","A boolean is True or False.","Type tells us the name."],act:"Bấm từng nút. Python trả lời dạng <code>&lt;class 'int'&gt;</code>, chỉ cần đọc chữ trong dấu nháy. True và False viết hoa chữ cái đầu và không có dấu nháy.",x:TABLE(["Name","In Python","Example"],[["Integer","`int","`5"],["Float","`float","`3.14"],["String","`str",'`"Hello"'],["Boolean","`bool","`True"]])+shellBox("i2",["type(5)","type(3.14)",'type("Hello")',"type(True)","5 > 3"],1)},
{k:"Task",m:3,src:"Câu hỏi mục 2 trong sách, trang 98",say:["Which type is it? Say the name."],act:"Bốn câu đầu là của sách, hai câu sau thêm vào để đủ bốn kiểu. Câu a dễ nhầm nhất: có dấu nháy nên là xâu, Python không tính. Một số trang giải ghi câu này là số nguyên 28, điều đó không đúng với Python.",x:PICKS(TYPE),ans:["It is a string. It has quotes."]},
{k:"Task",m:2,say:["Now check with Python."],act:"Mời vài em gõ thử vào ô Python ở phần giải thích. Dấu == nghĩa là “có bằng nhau không”, dấu != nghĩa là “có khác nhau không”. Hai dấu này sẽ học kĩ ở bài sau.",x:`<div class="row chips">${['type("15 + 20 - 7")',"32 > 45","13 != 8 + 5","1 == 2"].map(x=>cmdBtn("i2",x)).join("")}</div>`},
quickStep(E2,"Sau câu cuối, hỏi thêm: “Is 7 the same type?”.")],
nb:["# 2. Data types","Integer (int): 5. Float: 3.14. String (str): text. Boolean (bool): True or False.","Type tells us the data type:","`type(3.14) → <class 'float'>"]},
{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,h:"What did you learn today?",steps:[
{k:"Check",m:2,say:["Close your notebooks. What does input do?","Name four data types."],act:"Mời hai em chưa phát biểu trả lời.",ans:["It waits for my text.","Integer, float, string and boolean."]},
{k:"Homework",m:2,say:["At home, write a small program. It asks two questions."],act:"Học sinh làm trên máy hoặc viết vào vở. Ví dụ: hỏi tên và món ăn yêu thích rồi in một câu.",x:CODE('name = input("Your name: ")\nfood = input("Your food: ")\nprint(name, "likes", food)')}]},
{id:"doi-kieu",nav:"3. Change the type",p:2,min:14,h:"3. Change text to a number",steps:[
backStep("input and data types"),
{k:"Check",m:1,say:["Read your homework, please. What does your program ask?"],act:"Gọi một em đọc hai dòng input.",ans:["It asks my name and my food."]},
{k:"Ask",m:2,src:"Hoạt động 3 trong sách, trang 98",say:['Here is the text 123. I want the number 123. How?'],act:"Viết lên bảng s = \"123\". Nhắc lại nhiệm vụ 3 của trò chơi: người máy không cộng được chữ với số.",x:CODE('s = "123"'),ans:["We use int."]},
{k:"Explain",m:4,say:["Int makes an integer. Float makes a float. Str makes text.","The text must be one number only.","Python does not do the math inside the text."],act:"Bấm từng nút, so sánh dấu nháy ở dòng Memory. int() bỏ phần thập phân của số thực chứ không làm tròn. Nếu xâu không phải là một số thì Python báo ValueError.",x:shellBox("i3",['s = "123"',"n = int(s)","s + 1","n + 1",'float("2.5")',"str(150)","int(3.9)"],1),ans:["With quotes, it is text. Now it is a number."]},
{k:"Task",m:3,src:"Câu hỏi mục 3 trong sách, trang 99",say:["OK or error? Show your thumb!"],act:"Ba câu đầu cho xâu '150', số 1110 và số 15.0. Câu cuối là lệnh báo lỗi: xâu \"12.0\" có dấu chấm nên không đổi thẳng sang số nguyên được. Muốn đổi thì viết int(float(\"12.0\")).",x:PICKS(CONV)},
quickStep(E3,"Câu 3: nhấn mạnh int() cắt phần thập phân, không làm tròn.")],
nb:["# 3. Type conversion",'`int("123") → 123','`float("2.5") → 2.5',"`str(150) → '150'","The text must be one number. If not, we see an error."]},
{id:"nhap-so",nav:"4. Input a number",p:2,min:13,h:"4. Get a number from the keyboard",steps:[
{k:"Ask",m:2,src:"Hoạt động 4 và câu hỏi mục 4 trong sách, trang 99, 100",say:["I want a number x. Is this line right?"],act:"Đáp án: chưa đúng. Lệnh này cho x là xâu kí tự, không phải số. Hỏi tiếp: “How can we fix it?”.",x:CODE('x = input("Enter x: ")'),ans:["No. Now x is text.","We put float or int outside."]},
{k:"Explain",m:3,say:["Put input inside int. We get an integer.","Put input inside float. We get a float.","Count the brackets. Two at the end!"],act:"Đọc từ trong ra ngoài: input lấy xâu trước, int hoặc float đổi xâu thành số sau. Lỗi hay gặp nhất là thiếu một dấu đóng ngoặc.",x:COLS("two",BOX("A whole number","Example: your age.",CODE('n = int(input("Enter n: "))')),BOX("A number with a point","Example: your height.",CODE('x = float(input("Enter x: "))')))},
{k:"Task",m:5,src:"Phiếu của Bộ, Task 3, trang 97",say:["This program finds the area of a rectangle.","Run it. Type 4. Then type 2.5.","Now write 2.5 for the width. What happens?"],act:"Với a = 4, b = 2.5 thì diện tích là 10.0. Gõ 2.5 cho chiều rộng a sẽ báo ValueError vì a cần số nguyên. Nút “Text problem” là chương trình quên đổi kiểu, Python báo TypeError khi nhân hai xâu.",x:editBox("ed18",[["Rectangle",REC],["Text problem",'a = input("a = ")\nb = input("b = ")\nprint("Area:", a * b)'],["Empty",""]],"area.py"),ans:["The area is 10.0.","It is an error. It needs a whole number."]},
quickStep(E4,"Các phương án là lệnh Python. Cho học sinh đọc to lệnh đúng sau mỗi câu.")],
nb:["# 4. Input a number","A whole number:",'`n = int(input("Enter n: "))',"A number with a point:",'`x = float(input("Enter x: "))']},
{id:"luyen-tap",nav:"Practice",p:2,min:13,h:"Practice",practice:1,steps:[
{k:"Task",m:4,src:"Luyện tập, câu 1 trong sách, trang 100",say:["OK or error? Tell me why."],act:"Đáp án: câu a và câu c báo lỗi. int() không tính biểu thức trong xâu, float() không nhận dấu phẩy. Bấm nút để xem Python trả lời.",x:PICKS(BAD)+shellBox("i4",['int("12 + 45")',"float(123.56)",'float("123,5.5")']),ans:["Error. It is not one number."]},
{k:"Ask",m:3,src:"Luyện tập, câu 2 trong sách, trang 100",say:["Why do we write float and input together?","Say it with your partner."],act:"Đáp án: input() luôn cho xâu kí tự, nên cần float() để đổi xâu thành số thực rồi mới tính toán được.",x:CODE('x = float(input("Enter x: "))'),ans:["Input gives text. Float changes it to a number."]},
{k:"Task",m:5,say:["Run the program. Talk to it!","Then add one more question."],act:"Mỗi nhóm thêm một câu hỏi, ví dụ hỏi lớp hoặc chiều cao, rồi mời nhóm khác chạy thử. Có thể xóa int() ở dòng thứ hai để thấy lỗi TypeError khi cộng xâu với số.",x:editBox("ed18b",[["Say hello",HI],["Empty",""]],"hello.py"),ans:["It says: next year you are 17."]},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và ba bài chọn đáp án. Quay lại những câu nhiều em làm sai."}],
nb:["# Practice",'`int("12 + 45") → error','`float("123,5.5") → error',"Input gives text. So we use float or int before we do math."]},
{id:"tong-ket",nav:"Homework",p:2,min:5,h:"Before you go",steps:[
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ integer, string.",x:COLS("three",...["Input always gives a ___.","A boolean is ___ or ___.","Use ___ for a number with a point."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`))},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách, trang 100",say:["Write the homework, please.","Great work today. See you next time!"],act:`Câu 1 giống bài về nhà của Bài 17, nay số giây được nhập từ bàn phím. Gõ 684500 thì được 7 ngày 22 giờ 8 phút 20 giây.${CODE(VD1)}Câu 2: dùng nửa chu vi p và công thức Heron. Mũ 0.5 là căn bậc hai. Với 3, 4, 5 thì C = 12.0, S = 6.0.${CODE(VD2)}`}],
nb:["# Homework","1. Type a number of seconds. Show days, hours, minutes and seconds.","2. Type three sides a, b, c of a triangle. Show C and S."]}],
score:[...E1,...E2,...E3,...E4,...TYPE,...CONV,...BAD]});
}
