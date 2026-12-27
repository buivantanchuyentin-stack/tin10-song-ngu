// Trò khởi động Bài 26: "Build a magic machine!" Hàm là chiếc máy: cho vào, máy làm, trả ra.
const GAME26=boxGame({n:26,cov:1,goal:"Build a magic machine!",title:"The magic machine",lesson:"Functions in Python",
aim:"Chọn đúng dòng lệnh để máy của mèo chạy. Chơi xong, em biết hôm nay học bài gì.",
vi:"Mèo đang làm những chiếc máy: bỏ một thứ vào, máy làm việc rồi trả ra kết quả. Em bấm vào một trong bốn thẻ để máy chạy đúng.",
jobs:[
{q:"My machine can say Hello! But it is sleeping.",a:"Which card starts the machine?",vi:"Máy <b>hello</b> đã làm xong nhưng chưa chạy. Phải <b>gọi tên</b> nó, có cả cặp ngoặc tròn.",prog:'def hello():\n    print("Hello!")\n\n____',k:"b",
 o:[["a","hello","You say its name, but you do not press the button!"],["b","hello()"],["c","def hello","This makes a machine. It does not start it."],["d","print(hello)","We see the machine. It does not work yet."]],ok:"Hello! It is awake!",say:"We make a function one time. Then we call it."},
{q:"This machine makes 4 fish into 8 fish!",a:"Which card is right?",vi:"Máy <b>double</b> nhận số cá, trả ra số cá <b>gấp đôi</b>.",mach:["4","double"],prog:"def double(n):\n    return ____\n\nprint(double(4))",k:"d",
 o:[["a","n","4 goes in, 4 comes out. No magic!"],["b","n + 2","6 fish? I want two times more."],["c","2","Only 2? The machine ate my fish!"],["d","n * 2"]],ok:"8 fish! I love this machine.",say:"4 goes in. The function works. 8 comes out."},
{q:"I want a new machine. What is the first word?",a:"Which word is right?",vi:"Python dùng <b>một từ rất ngắn</b> để bắt đầu làm một hàm.",mach:["5","triple"],prog:"____ triple(n):\n    return n * 3\n\nprint(triple(5))",k:"a",
 o:[["a","def"],["b","function","It is a good word, but Python does not use it."],["c","make","Make? Python does not know it."],["d","return","Return is the last job, not the first."]],ok:"Def! Now 5 fish are 15 fish.",say:"Def means: I make a function."},
{q:"2 and 3 go in. 5 must come out!",a:"Which line is right?",vi:"Máy phải <b>trả kết quả ra ngoài</b>, không chỉ tính rồi giữ trong bụng.",mach:["2, 3","add"],prog:"def add(a, b):\n    ____\n\nprint(add(2, 3))",k:"c",
 o:[["a","a + b","It knows the answer, but it does not tell us. None!"],["b","return a","Only 2 comes out."],["c","return a + b"],["d","print(a, b)","It shows 2 and 3. Then None comes out."]],ok:"5! The machine gives me the answer.",say:"Return gives the result back to us."},
{q:"3 cats and 5 cats come to dinner. 2 fish for each cat!",a:"Which card gives 16?",vi:"Máy <b>double</b> chỉ làm một lần nhưng <b>dùng được nhiều lần</b>.",prog:"def double(n):\n    return n * 2\n\nprint(____)",k:"b",
 o:[["a","double(3, 5)","The machine has one door. Only one number!"],["b","double(3) + double(5)"],["c","double(35)","35 cats? My house is small!"],["d","double + 8","This is a machine plus a number. Error!"]],ok:"6 and 10. 16 fish for my friends!",say:"Make it one time. Use it many times."},
{q:"This machine looks at a number. Is it even?",a:"Which card is right?",vi:"Máy <b>is_even</b> trả lời <b>True</b> nếu số đưa vào là số chẵn.",mach:["6","is_even"],prog:"def is_even(n):\n    return ____\n\nprint(is_even(6))",k:"d",
 o:[["a","n % 2 == 1","This asks: is it odd?"],["b","n / 2","3.0? I want True or False."],["c","n == 2","It is only for number 2."],["d","n % 2 == 0"]],ok:"True! 6 is an even number.",say:"A function can give back True or False."}],
end:[["A machine with one job.","Function"],["The first word.","Def keyword"],["The door for a number.","Parameter"],["Give me the answer!","Return statement"],["Start the machine.","Function call"]],
endVi:"Chiếc máy có tên, nhận đầu vào, làm một việc rồi trả kết quả. Trong Python, đó là <b>hàm (function)</b>. Hôm nay ta học bài này."});
