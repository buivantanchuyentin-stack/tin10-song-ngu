// Trò khởi động Bài 27: "Feed the machine!" Tham số là cửa của máy, đối số là thứ ta bỏ vào cửa.
const GAME27=boxGame({n:27,cov:2,goal:"Feed the machine!",title:"Feed the machine",lesson:"Function parameters",
aim:"Bỏ đúng thứ, đúng số lượng, đúng thứ tự vào máy. Chơi xong, em biết hôm nay học bài gì.",
vi:"Mỗi chiếc máy có một hoặc nhiều cửa. Em bấm vào một trong bốn thẻ để đưa đúng thứ vào đúng cửa.",
jobs:[
{q:"The cook machine has 2 doors: food and n. I want 3 fish!",a:"Which card is right?",vi:"Cửa thứ nhất là <b>món ăn</b>, cửa thứ hai là <b>số lượng</b>.",prog:'def cook(food, n):\n    print((food + " ") * n)\n\n____',k:"c",
 o:[["a",'cook("fish")',"One door is empty! How many fish?"],["b",'cook("fish", 3, 1)',"Too many things! It has only 2 doors."],["c",'cook("fish", 3)'],["d",'cook(3, "fish")',"Wrong doors! 3 is not a food."]],ok:"Fish, fish, fish! Good cook.",say:"Two doors, two things. The order is important."},
{q:"This machine adds 3 numbers. Make 3 doors!",a:"Which card is right?",vi:"Máy cần ba cửa, mỗi cửa có <b>một cái tên</b>: a, b, c.",mach:["1, 2, 3","add"],prog:"def ____:\n    return a + b + c\n\nprint(add(1, 2, 3))",k:"a",
 o:[["a","add(a, b, c)"],["b","add()","No door at all!"],["c","add(a)","One door. But I have three numbers."],["d","add(1, 2, 3)","A door needs a name, not a number."]],ok:"1, 2, 3 go in. 6 comes out!",say:"The names in the def line are the parameters."},
{q:"I have 10 fish. I eat 3. How many are left?",a:"Which card gives 7?",vi:"Máy lấy số thứ nhất <b>trừ</b> số thứ hai. Đưa số nào vào trước?",mach:["a, b","minus"],prog:"def minus(a, b):\n    return a - b\n\nprint(____)",k:"d",
 o:[["a","minus(3, 10)","Minus 7 fish? Look at the order!"],["b","minus(10)","The second door is empty."],["c","minus(7)","Do not tell it the answer!"],["d","minus(10, 3)"]],ok:"7 fish for tomorrow!",say:"10 goes to a. 3 goes to b."},
{q:"The number is in box x. Give it to the machine!",a:"Which card is right?",vi:"Có thể đưa vào máy <b>giá trị của một biến</b>. Kết quả phải là <b>12</b>.",mach:["x is 6","double"],prog:"x = 6\ndef double(n):\n    return n * 2\n\nprint(double(____))",k:"b",
 o:[["a",'"x"',"xx? You gave it a letter!"],["b","x"],["c","y","There is no box y."],["d","12","24! It is already 12, and we double it again."]],ok:"12! The machine opens box x and takes 6.",say:"We can give a number or a variable."},
{q:"Say hi to all my friends: Cat, Dog, Cow!",a:"Which line is right?",vi:"Gọi <b>cùng một máy</b> ba lần, mỗi lần đưa vào <b>một tên khác</b>.",prog:'def hi(name):\n    print("Hi", name)\n\nfor x in ["Cat", "Dog", "Cow"]:\n    ____',k:"a",
 o:[["a","hi(x)"],["b",'hi("x")',"Who is x? This is only a letter."],["c","hi()","Hi who? The door is empty."],["d","hi(name)","Outside the machine, nobody knows name."]],ok:"Hi Cat, hi Dog, hi Cow!",say:"One function, many different values."},
{q:"cake and 2 go into the machine. What do we call them?",a:"Which word is right?",vi:"Tên cửa ở dòng def gọi là <b>parameter</b>. Còn thứ ta bỏ vào khi gọi máy?",prog:'def cook(food, n):\n    print((food + " ") * n)\n\ncook("cake", 2)',k:"c",
 o:[["a","Parameters","These are the doors: food and n.","The doors!"],["b","Functions","The function is the machine.","The machine!"],["c","Arguments"],["d","Loops","No loop here!","No loop!"]],ok:"Cake, cake! Yummy arguments.",say:"Parameters are the doors. Arguments go in."}],
end:[["The names of the doors.","Parameter"],["The things we put in.","Argument"],["A small machine in a big program.","Subprogram"],["Use the machine again.","Reuse"],["One machine, one job.","Logical block"]],
endVi:"Cửa của máy là tham số, thứ ta bỏ vào khi gọi máy là đối số. Hôm nay ta học bài <b>Tham số của hàm</b>."});
