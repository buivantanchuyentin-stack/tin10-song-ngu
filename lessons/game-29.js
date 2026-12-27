// Trò khởi động Bài 29: "Bug doctor!" Người máy bị ốm vì lỗi chương trình, học sinh chẩn đoán và chữa.
const GAME29=boxGame({n:29,goal:"Bug doctor!",title:"Bug doctor",lesson:"Identifying program errors",
aim:"Tìm đúng lỗi và chữa cho người máy khỏe lại. Chơi xong, em biết hôm nay học bài gì.",
vi:"Lỗi chương trình gọi vui là con bọ (bug). Em là bác sĩ: bấm vào một trong bốn thẻ để chữa hoặc gọi đúng tên lỗi.",
jobs:[
{q:"Help! The robot cannot start. Look at the first line!",a:"Which line is right?",vi:"Thiếu một dấu nhỏ ở cuối dòng <b>if</b> là cả chương trình không chạy.",prog:'____\n    print("I am OK")',k:"b",
 o:[["a","if 5 > 3","Something is missing at the end!"],["b","if 5 > 3:"],["c","if 5 > 3;","Look again: two points, not this sign."],["d","If 5 > 3:","Big I? Python wants a small i."]],ok:"The robot is OK! It was a syntax error.",say:"A small sign is missing. This is a syntax error."},
{q:"The list has fish and milk. Get the milk!",a:"Which card has no bug?",vi:"Danh sách có hai phần tử, số <b>0</b> và số <b>1</b>.",prog:'A = ["fish", "milk"]\nprint(____)',k:"d",
 o:[["a","A[2]","IndexError! There is no number 2."],["b","A[1.5]","TypeError! An index is an integer."],["c","a[1]","NameError! Small a is a new name."],["d","A[1]"]],ok:"Milk! No bug here.",say:"The program runs, then it stops. This is a runtime error."},
{q:"fish is 3. The robot says: Fish? Who is Fish?",a:"What is the name of this bug?",vi:"Tên biến viết <b>hoa</b> khác viết <b>thường</b>. Python không biết tên Fish.",prog:"fish = 3\nprint(Fish)",k:"a",
 o:[["a","NameError"],["b","ValueError","The value is OK. Look at the name!","Not this!"],["c","IndexError","There is no list here.","Not this!"],["d","ZeroDivisionError","We do not divide.","Not this!"]],ok:"NameError! Python does not know this name.",say:"The name is not defined. This is a NameError."},
{q:"The robot changes the word cat to an integer. Ouch!",a:"What is the name of this bug?",vi:"Lệnh int cần một xâu toàn chữ số. Xâu <b>cat</b> có <b>giá trị</b> không hợp lệ.",prog:'print(int("cat"))',k:"c",
 o:[["a","NameError","The names are OK.","Not this!"],["b","IndexError","There is no index here.","Not this!"],["c","ValueError"],["d","SyntaxError","The line is right. The value is bad.","Not this!"]],ok:"ValueError! I am a cat, not a number.",say:"The type is OK, but the value is wrong. This is a ValueError."},
{q:"The text 5 and the number 5. I want 10!",a:"Which card is right?",vi:"Cộng <b>xâu</b> với <b>số</b> thì Python báo TypeError. Chữa thế nào để ra 10?",prog:"print(____)",k:"b",
 o:[["a",'"5" + 5',"TypeError! Text plus a number."],["b",'int("5") + 5'],["c",'"5" + "5"',"55? This is text."],["d","5 + five","NameError! What is five?"]],ok:"10! First, change the text to a number.",say:"Text plus a number is a TypeError. Use int."},
{q:"The average of 2 and 4 is 3. The robot must say 3.0!",a:"Which card is right?",vi:"Có thẻ chạy ngon lành, không báo lỗi, mà <b>kết quả sai</b>. Loại lỗi này khó tìm nhất!",prog:"a = 2\nb = 4\nprint(____)",k:"d",
 o:[["a","a + b / 2","4.0? No red words, but it is wrong!"],["b","(a + b) / 0","ZeroDivisionError! We cannot divide by 0."],["c","a + b * 2","10? It runs, but it is wrong!"],["d","(a + b) / 2"]],ok:"3.0! Now the robot is well.",say:"It runs, but the answer is wrong. This is a logic error."}],
end:[["Python cannot read this line.","Syntax error"],["It runs, then it stops.","Runtime error"],["It runs, but it is wrong.","Logic error"],["Nobody knows this name.","NameError"],["Find the bug. Fix it.","Debugging"]],
endVi:"Có ba loại lỗi: sai cú pháp, lỗi khi đang chạy và lỗi lôgic. Hôm nay ta học bài <b>Nhận biết lỗi chương trình</b>."});
