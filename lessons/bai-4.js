{
const WORDS=[
["Binary system","/ˈbaɪnəri ˈsɪstəm/","BAI-nơ-ri XÍT-xtầm","The binary system uses only 0 and 1."],
["Decimal system","/ˈdesɪml ˈsɪstəm/","ĐÉ-xi-mồ XÍT-xtầm","The decimal system uses the digits 0 to 9."],
["Power of 2","/ˈpaʊə(r) ɒv tuː/","PAO-ờ ợp TU","Eight is a power of 2."],
["Convert","/kənˈvɜːt/","cần-VỚT","We convert decimal numbers to binary."],
["Remainder","/rɪˈmeɪndə(r)/","ri-MÂYN-đờ","Write down the remainder of each step."],
["Signed integer","/saɪnd ˈɪntɪdʒə(r)/","xai-nđ ÍN-ti-giờ","A signed integer can be positive, negative or zero."],
["Two’s complement","/tuːz ˈkɒmplɪmənt/","tu-z CÓM-pli-mần","Computers use two’s complement for negative integers."],
["Bit","/bɪt/","bít","One binary digit is one bit."]];
const V5=[16,8,4,2,1],V8=[128,64,32,16,8,4,2,1];
const bin=(n,w=0)=>n.toString(2).padStart(w,"0");
const bulb=(v,on)=>`<svg viewBox="0 0 60 84" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="${on?"#ffd43a":"#6b7699"}"/>${on?'<path d="M17 24q3-11 13-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>':'<path d="M17 24q3-11 13-12" fill="none" stroke="#98a3c4" stroke-width="4" stroke-linecap="round"/>'}<path d="M22 32l5 6 3-6 3 6 5-6M27 38v14M33 38v14" fill="none" stroke="#101a3a" stroke-width="2.4"/><path d="M20 53h20v14q0 9-10 9t-10-9z" fill="#c3cdef" stroke="#101a3a" stroke-width="1.5"/><path d="M20 60h20M21 67h18" stroke="#101a3a" stroke-width="2"/></svg>`;
const tab=(f,s)=>`<div class="tt">${[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>`<span>${a} ${s} ${b} = <b>${bin(f(a,b))}</b></span>`).join("")}</div>`;
// Phép tính học sinh tự làm, lấy từ câu hỏi và luyện tập trong sách. Đáp án nhị phân được so như một số.
const N=reg([
["b1","13 = ? (binary)",1101,"8 + 4 + 1 = 13"],
["b2","155 = ? (binary)",10011011,"128 + 16 + 8 + 2 + 1 = 155"],
["b3","76 = ? (binary)",1001100,"64 + 8 + 4 = 76"],
["d1","110011 = ? (decimal)",51,"32 + 16 + 2 + 1 = 51"],
["d2","10011011 = ? (decimal)",155,"128 + 16 + 8 + 2 + 1 = 155"],
["d3","1001110 = ? (decimal)",78,"64 + 8 + 4 + 2 = 78"],
["a1","101101 + 11001 = ?",1000110,"In decimal: 45 + 25 = 70"],
["m1","100111 × 1011 = ?",110101101,"In decimal: 39 × 11 = 429"],
["l1","125 + 17 = ? (binary)",10001110,"1111101 + 10001 = 10001110. It is 142."],
["l2","250 + 175 = ? (binary)",110101001,"11111010 + 10101111 = 110101001. It is 425."],
["l3","75 + 112 = ? (binary)",10111011,"1001011 + 1110000 = 10111011. It is 187."],
["l4","15 × 6 = ? (binary)",1011010,"1111 × 0110 = 1011010. It is 90."],
["l5","11 × 9 = ? (binary)",1100011,"1011 × 1001 = 1100011. It is 99."],
["l6","125 × 4 = ? (binary)",111110100,"1111101 × 0100 = 111110100. It is 500."]].map(([i,q,k,why])=>({id:"b4"+i,q,k,why})));
const nums=c=>`<div>${N.filter(x=>x.id[2]==c).map(num).join("")}</div>`;
// Kiểm tra nhanh: bốn lượt, mỗi lượt 5 câu
const F1=quizSet("f1",[
["Which digits are in binary?",["0 to 9","0 and 1","1 and 2","A to F"],1,"Binary has only two digits."],
["One binary digit is one ___.",["byte","word","bit","letter"],2,"8 bits make one byte."],
["What is 1101 in decimal?",["13","11","15","7"],0,"8 + 4 + 1 = 13"],
["Why does a computer use binary?",["It is easy for people.","It is very long.","It has ten digits.","Its parts are ON or OFF."],3,"ON is 1. OFF is 0."],
["1, 2, 4, 8. What is next?",["9","10","16","12"],2,"Each place is two times bigger."]]);
const F2=quizSet("f2",[
["Decimal to binary: divide by ___.",["10","2","8","5"],1,"We write the remainder each time."],
["7 ÷ 2 = 3. What is the remainder?",["3","2","0","1"],3,"3 × 2 + 1 = 7"],
["How do we read the remainders?",["From bottom to top","From top to bottom","From big to small","Only the last one"],0,"The last remainder is the first digit."],
["What is 6 in binary?",["0101","0111","0110","0011"],2,"4 + 2 = 6"],
["What is 10000 in decimal?",["8","16","32","10"],1,"Only the place of 16 has a 1."]]);
const F3=quizSet("f3",[
["A signed integer: the first bit is 1. The number is ___.",["positive","zero","negative","very big"],2,"0 is for zero and positive numbers."],
["8 bits, unsigned. What is the biggest number?",["255","127","256","8"],0,"All eight bits are 1."],
["Flip all the bits of 00000101.",["00000101","11111011","10000101","11111010"],3,"0 becomes 1. 1 becomes 0."],
["Two’s complement: flip all the bits, then ___.",["divide by 2","add 1","add 2","stop"],1,"Write, flip, add 1."],
["How many bits are in 2 bytes?",["2 bits","8 bits","16 bits","32 bits"],2,"2 × 8 = 16"]]);
const F4=quizSet("f4",[
["Binary: 1 + 1. Write ___, carry ___.",["1, 0","0, 0","1, 1","0, 1"],3,"1 + 1 = 10"],
["Binary: 1 × 1 = ___.",["1","0","2","3"],0,"It is the same in decimal."],
["Where do we start to add?",["On the left","In the middle","On the right","At the top"],2,"Go from right to left."],
["What is 0011 + 0001?",["0010","0100","0111","1000"],1,"3 + 1 = 4"],
["How can we check the answer?",["Use decimal.","Flip the bits.","Read it again.","Count the digits."],0,"Change the numbers to decimal and do it again."]]);
const NB={ // Nội dung học sinh ghi vở. t: tên bài, h: mục lớn, s: mục nhỏ, p: ý, c: phép tính (không cần phiên âm)
"tu-khoa":[["t","Lesson 4. Binary system and integer data"],["p","Key words: binary system, decimal system, power of 2, convert, remainder, signed integer, two’s complement, bit."]],
"he-nhi-phan":[["h","1. Binary system and integers"],["s","a) Binary system"],["p","Binary has only two digits: 0 and 1. One digit is one bit."],["p","Places from right to left: 1, 2, 4, 8, 16. Each place is two times bigger."],["c","1101 = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰ = 8 + 4 + 0 + 1 = 13"],["p","A computer uses binary. Its parts are ON (1) or OFF (0)."]],
"doi-so":[["s","b) Convert"],["p","Decimal to binary: divide by 2. Write the remainder. Stop at 0. Read from bottom to top."],["c","13 ÷ 2 = 6, remainder 1<br>6 ÷ 2 = 3, remainder 0<br>3 ÷ 2 = 1, remainder 1<br>1 ÷ 2 = 0, remainder 1<br>13 = 1101"],["p","Binary to decimal: find every 1. Add the places."],["c","110011 = 32 + 16 + 2 + 1 = 51"]],
"so-am":[["s","c) Integers in a computer"],["p","A computer uses 8, 16, 32 or 64 bits for one integer."],["p","Unsigned integer: no sign. 8 bits: from 0 to 255."],["p","Signed integer: the first bit on the left is the sign bit. 1 is negative. 0 is zero or positive."],["p","Two’s complement: write +5, flip all the bits, add 1."],["c","00000101, 11111010, 11111011. So −5 is 11111011."]],
"phep-tinh":[["h","2. Add and multiply"],["s","a) Two tables"],["c","0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 10"],["c","0 × 0 = 0, 0 × 1 = 0, 1 × 0 = 0, 1 × 1 = 1"],["s","b) Add"],["p","Go from right to left. 1 + 1 = 10: write 0, carry 1."],["c","11010 + 11011 = 110101 (26 + 27 = 53)"]],
"nhan":[["s","c) Multiply"],["p","Multiply by each digit. Move one place left. Then add."],["c","101 × 111 = 100011 (5 × 7 = 35)"]],
"luyen-tap":[["h","Practice"],["p","Change to binary. Add or multiply. Change to decimal."],["c","125 + 17: 1111101 + 10001 = 10001110 = 142"],["c","15 × 6: 1111 × 110 = 1011010 = 90"]],
"tong-ket":[["h","Homework"],["p","1. Change 0.625 to binary. Multiply by 2 each time."],["p","2. Write −9 in 8 bits. Use two’s complement."]]};
const nb=id=>note(NB[id]);
const low=t=>`<p class="big" style="font-size:26px">${t}</p>`;

LESSONS["bai-4"]={title:"Lesson 4. Binary system and integer data",sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="stk"><h1>Binary system and integer data</h1>${ph("Binary system and integer data")}</div>
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">
<div class="box">${bi("<b>Convert</b> decimal to binary, and binary to decimal.")}</div>
<div class="box">${bi("<b>Write</b> +5 and −5 in 8 bits.")}</div>
<div class="box">${bi("<b>Add and multiply</b> binary numbers.")}</div></div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó. Khi bấm “Trình chiếu”, các dòng dành cho thầy cô tự ẩn đi.</p></div>`},

OPENING,

{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`
<div class="stk"><h2>Moo or Baa?</h2></div>
<div id="cats" class="gamebox"></div>
${say([["We have a visitor from space! He says only Moo and Baa."],["Stand up and say Moo! Sit down and say Baa!"],["Every box has a number. Add the Moo numbers."],["How many bánh mì does he want?"],["Moo is one. Baa is zero. Who speaks like this every day?"],["What did you do? You use two words to write numbers."]],"Mục đích: học sinh tự đọc và viết số chỉ bằng hai từ, giống máy tính viết số bằng 1 và 0. Cách chơi: bấm PLAY, có 4 lượt. Mỗi ô có một số: 4, 2, 1. Ô MOO thì cộng số đó, ô BAA thì không cộng, nên MOO BAA MOO là 4 + 1 = 5. Lượt 1 và 2: cộng rồi chọn số bánh mì. Lượt 3 và 4: bấm từng ô để đổi MOO hoặc BAA sao cho đủ số, rồi bấm “Say it!”. Đáp án lượt 3 là MOO MOO MOO, lượt 4 là MOO BAA MOO BAA. Hai đội lần lượt trả lời, sai thì đội kia được cứu. Cho cả lớp cùng làm: Moo thì đứng dậy, Baa thì ngồi xuống. Cuối trò, Moo biến thành 1, Baa biến thành 0. Lời nhắc tiếng Việt tắt được bằng nút “Hướng dẫn”.")}`},

{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([
{k:"Ask",m:1,say:["Moo is 1. Baa is 0. What is Moo Baa Moo?","A computer writes numbers with 1 and 0. This is binary."],act:"Dẫn từ trò chơi vào bài. Viết 1 0 1 lên bảng, ghi 4, 2, 1 phía trên từng chữ số.",ans:["One, zero, one. It is five."]},
introStep("the binary system"),
{k:"Speak",m:2,src:"Từ khóa và phiên âm theo tài liệu của Bộ, trang 32, 33",say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo. Số nhị phân đọc từng chữ số: 1101 là “one one zero one”, không đọc là “một nghìn một trăm linh một”.",x:`<div class="words">${WORDS.map(word).join("")}</div>`}])}
${nb("tu-khoa")}`},

{id:"he-nhi-phan",nav:"1a. Binary system",p:1,min:12,c:"yel",html:`
<h2>1a. How do we write numbers with 0 and 1?</h2>
${steps([
{k:"Ask",m:2,say:["We use ten digits: 0 to 9. A computer uses only two. Why?"],act:"Chờ học sinh đoán. Bật rồi tắt đèn lớp học để gợi ý. Chốt: linh kiện máy tính có hai trạng thái, nên hai chữ số là đủ.",ans:["The parts are ON or OFF. ON is 1. OFF is 0."]},
{k:"Explain",m:4,say:["Decimal places are 1, 10, 100. Each place is ten times bigger.","Binary places are 1, 2, 4, 8. Each place is two times bigger.","So 1101 is 8 plus 4 plus 1. It is 13."],act:"Viết 1101 lên bảng, ghi 8, 4, 2, 1 phía trên. Chỉ vào từng chữ số từ phải sang trái và hỏi giá trị. Đây cũng là câu hỏi về số 13 ở mục 1 trong sách.",x:`<div class="two"><div class="box"><h3>Decimal</h3><p class="big">253</p><p>2 × 100 + 5 × 10 + 3 × 1</p></div><div class="box"><h3>Binary</h3><p class="big">1101</p><p>1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = <b>13</b></p></div></div>`},
{k:"Task",m:3,src:"Hoạt động 1 trong sách",say:["Turn the lights on. Make the number 19.","Now make your birthday."],act:"Cho học sinh viết 19 thành tổng các số 1, 2, 4, 8, 16 vào vở trước, rồi mời một em lên bật đèn. Hỏi thêm: cả tám đèn đều sáng là số mấy? Đáp án là 255.",x:`<div class="bulbs" id="lamps"></div><p class="big" id="lsum" aria-live="polite"></p><p id="lwork"></p>`,ans:["19 is 16 plus 2 plus 1.","In binary, it is 10011."]},
quickStep(F1,"Chiếu từng câu, cả lớp giơ A, B, C hoặc D cùng lúc. Bấm phương án nhiều em chọn nhất rồi hỏi “Why?”.")])}
${nb("he-nhi-phan")}`},

{id:"doi-so",nav:"1b. Convert",p:1,min:17,c:"",html:`
<h2>1b. From decimal to binary, and back</h2>
${steps([
{k:"Explain",m:4,say:["Divide by 2. Write the remainder.","Do it again. Stop at 0.","Read from bottom to top."],act:"Làm mẫu với số 13 trên bảng, viết các số dư thẳng một cột. Vẽ mũi tên từ dưới lên để nhấn mạnh chiều đọc.",x:`<label for="dn">Decimal number, 0 to 255<input id="dn" type="number" min="0" max="255" value="13"></label><div id="drows"></div><p class="big" id="dres" aria-live="polite" style="font-size:30px"></p>`,ans:["Thirteen divided by two is six, remainder one."]},
{k:"Task",m:4,src:"Câu hỏi 1 về đổi số, trang 21 trong sách",say:["Change these numbers to binary. Then check with your partner."],act:"Học sinh làm vào vở. Số 13 đã làm mẫu, dãy trái làm 155, dãy phải làm 76. Hai em lên bảng viết đủ các phép chia.",x:nums("b")},
{k:"Explain",m:2,say:["Now go back: binary to decimal.","Find every 1. Add the places."],act:"Viết 1, 2, 4, 8, 16 phía trên các chữ số, từ phải sang trái. Khoanh các chữ số 1.",x:`<label for="bn">Binary number, up to 8 digits<input id="bn" inputmode="numeric" maxlength="8" autocomplete="off" value="10110"></label><div id="brows" class="places"></div><p class="big" id="bres" aria-live="polite" style="font-size:30px"></p>`,ans:["16 plus 4 plus 2 is 22."]},
{k:"Task",m:4,src:"Câu hỏi 2 về đổi số, trang 21 trong sách",say:["Change these numbers to decimal."],act:"Câu giữa chính là số 155 vừa đổi, dùng để học sinh thấy hai chiều đổi khớp nhau.",x:nums("d")},
quickStep(F2,"Câu về chiều đọc số dư là chỗ hay sai nhất, nên cho một em giải thích lại bằng số 13.")])}
${nb("doi-so")}`},

{id:"het-tiet-1",nav:"End of period 1",p:1,min:3,c:"yel",html:`
<h2>What did you learn today?</h2>
${steps([
{k:"Check",m:1,say:["Close your notebooks. Which digits are in binary?","How do we change 13 to binary?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["0 and 1.","Divide by 2. Read the remainders from bottom to top."]},
{k:"Homework",m:2,say:["Ask three people in your family: how old are you?","Write the ages in binary."],act:"Làm mẫu một câu trên bảng.",x:`<div class="box">${bi("My mother is 40. In binary, it is 101000.")}</div>`}])}`},

{id:"so-am",nav:"1c. Integers in a computer",p:2,min:13,c:"blue",html:`
<h2>1c. How does a computer write −5?</h2>
${steps([
backStep("binary numbers"),
{k:"Check",m:2,say:["Read your homework, please. Your friends change it to decimal."],act:"Một em đọc tuổi bằng số nhị phân, cả lớp đổi ngược lại.",ans:["101000 is 40."]},
{k:"Explain",m:2,say:["A computer uses 8, 16, 32 or 64 bits for one integer.","No sign: 8 bits can write 0 to 255."],act:"Đây là số nguyên không dấu. Hỏi lại: vì sao số lớn nhất là 255? Nếu còn thời gian, nói thêm rằng số rất lớn, rất nhỏ hoặc không nguyên thường dùng dấu phẩy động.",x:`<div class="two"><div class="box"><h3>Unsigned: no sign</h3>${bi("8 bits: 0 to 255")}</div><div class="box"><h3>Signed: + or −</h3>${bi("8 bits, two’s complement: −128 to 127")}</div></div>`},
{k:"Explain",m:3,say:["A computer has no minus sign. The first bit on the left is the sign bit.","1 is negative. 0 is zero or positive.","For −5: write +5, flip all the bits, add 1."],act:"Ba ô dưới cùng là ba cách mã hoá số có dấu: mã thuận, mã bù 1, mã bù 2. Chỉ cần học sinh nhận ra sự khác nhau, phần cách làm tập trung vào mã bù 2.",x:`<label for="sn" style="max-width:330px">Whole number, −127 to 127<input id="sn" type="number" min="-127" max="127" value="-5"></label><div id="srows" class="stk" aria-live="polite"></div>
<div class="three"><div class="box"><h3>Sign and magnitude</h3><p class="bits" id="k1"></p>${bi("Change only the sign bit.")}</div><div class="box"><h3>One’s complement</h3><p class="bits" id="k2"></p>${bi("Flip all the bits.")}</div><div class="box"><h3>Two’s complement</h3><p class="bits" id="k3"></p>${bi("Flip all the bits. Add 1.")}</div></div>`},
{k:"Task",m:2,say:["Eight students, please. You are eight bits. Show +5.","Flip! Now add 1."],act:"Tám em cầm tám tờ giấy, mặt trước ghi 0, mặt sau ghi 1. Thầy cô nói “Flip!”, cả nhóm lật giấy, rồi cộng 1 từ phải sang. Cả lớp đọc to kết quả.",ans:["00000101. Flip: 11111010. Add 1: 11111011."]},
quickStep(F3,"Câu về 11111010 và 11111011: hỏi thêm “Which one is after add 1?”.")])}
${nb("so-am")}`},

{id:"phep-tinh",nav:"2a, 2b. Add",p:2,min:11,c:"",html:`
<h2>2. One plus one is one zero</h2>
${steps([
{k:"Explain",m:3,say:["Binary has no digit 2. So one plus one is one zero.","Look at the two tables. Read them with me."],act:"Mục 2a trong sách. Cả lớp đọc to hai bảng. Bảng nhân giống hệ thập phân, bảng cộng chỉ khác ở 1 + 1.",x:`<div class="two"><div class="stk"><h3>Addition table</h3>${tab((a,b)=>a+b,"+")}</div><div class="stk"><h3>Multiplication table</h3>${tab((a,b)=>a*b,"×")}</div></div>`},
{k:"Task",m:4,src:"Hoạt động 2, phép cộng, trang 22 trong sách",say:["26 plus 27 is 53. Let’s do it in binary.","Start from the right. Write 0, carry 1."],act:"Học sinh đổi 26 và 27 sang nhị phân trước. Sau đó bấm Next column, mỗi cột mời một em nói. Ô nhập cho phép đổi sang số khác.",x:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label for="aa">First number<input id="aa" inputmode="numeric" maxlength="8" autocomplete="off" value="11010"></label><label for="ab">Second number<input id="ab" inputmode="numeric" maxlength="8" autocomplete="off" value="11011"></label></div>
<div class="add" id="add"></div><p id="amsg" aria-live="polite" style="min-height:3.1em"></p><div class="row"><button class="go" id="anext">Next column</button><button id="areset">Start again</button></div>`,ans:["0 plus 1 is 1. Write 1.","1 plus 1 is one zero. Write 0, carry 1."]},
{k:"Task",m:4,src:"Câu hỏi a cuối mục 2, trang 23 trong sách",say:["Now you try. Then check in decimal."],act:"Học sinh đặt tính vào vở, thẳng cột bên phải. Một em lên bảng, một em khác kiểm tra bằng số thập phân.",x:nums("a"),ans:["45 plus 25 is 70. It is correct."]}])}
${nb("phep-tinh")}`},

{id:"nhan",nav:"2c. Multiply",p:2,min:9,c:"yel",html:`
<h2>2c. How do we multiply in binary?</h2>
${steps([
{k:"Explain",m:3,src:"Hoạt động 2, phép nhân, trang 22 trong sách",say:["5 times 7 is 35. Let’s do it in binary.","Multiply by each digit. Move one place left.","Then add."],act:"Viết từng dòng lên bảng, dừng lại sau mỗi dòng để cả lớp nói kết quả. Nhấn mạnh việc lùi sang trái một hàng.",x:`<pre class="sum">    101      5
×   111      7
-------
    101
   101
+ 101
-------
 100011     35</pre>`,ans:["One zero one. Move left. One zero one."]},
{k:"Task",m:3,src:"Câu hỏi b cuối mục 2, trang 23 trong sách",say:["Work in pairs. You have three minutes."],act:"Phép này dài, nên một em viết các dòng nhân, một em cộng. Chữ số 0 thì cả dòng bằng 0.",x:nums("m"),ans:["39 times 11 is 429. It is correct."]},
quickStep(F4,"Câu cuối nhắc học sinh luôn kiểm tra lại bằng số thập phân.")])}
${nb("nhan")}`},

{id:"luyen-tap",nav:"Practice",p:2,min:6,c:"",html:`
<div class="hd"><h2>Practice</h2><p class="m" id="score" aria-live="polite"></p></div>
${steps([
{k:"Explain",m:1,src:"Quy trình tính toán, Hình 4.4 trong sách",say:["A computer works in three steps."],act:"Chỉ vào từng ô, lấy ví dụ 3 + 4: 11 + 100 = 111, đổi lại là 7.",x:`<div class="three"><div class="box"><h3>1. Change to binary</h3></div><div class="box"><h3>2. Add or multiply</h3></div><div class="box"><h3>3. Change to decimal</h3></div></div>`},
{k:"Task",m:4,src:"Luyện tập, câu 1 và 2, trang 23 trong sách",say:["Six groups. One group, one question.","Write all three steps."],act:"Chia sáu nhóm, mỗi nhóm một phép tính. Nhóm xong trước lên nhập kết quả nhị phân, nhóm khác đổi lại sang thập phân để kiểm tra. Các câu còn lại làm ở nhà.",x:nums("l")},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và các phép tính trong bài.",ans:["Question 6 was hard. Can you help me?"]}])}
<div class="row"><button id="redo">Làm lại từ đầu</button></div>
${nb("luyen-tap")}`},

{id:"tong-ket",nav:"Magic cards and homework",p:2,min:6,c:"blue",html:`
<h2>One last trick: I can read your mind</h2>
${steps([
{k:"Play",m:3,say:["Think of your birthday: a number from 1 to 31.","Is it on this card? Yes or no?","Yes is 1. No is 0. That is binary!"],act:"Mời một em lên chơi, bấm Yes hoặc No qua năm thẻ. Mẹo đoán nhẩm: cộng số đầu tiên trên những thẻ được trả lời Yes. Hỏi lớp vì sao đoán được.",x:`<div class="case magic"><div class="card" id="mcard"></div><div class="stk" style="gap:20px"><div id="mtext" class="stk" aria-live="polite"></div><div class="bulbs five" id="mbulbs"></div><div class="row" id="mbtn"></div></div></div>`},
{k:"Check",m:1,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ binary, decimal.",x:`<div class="three">${["Binary has only ___ and ___.","My age in binary is ___.","For a negative number, flip and ___."].map(t=>`<div class="box">${low(t)}</div>`).join("")}</div>`},
{k:"Homework",m:2,src:"Vận dụng, câu 1 và 2, trang 23 trong sách",say:["Write the homework, please. Choose one question.","Great work today. See you next time!"],act:"Câu 1 là đổi phần thập phân sang nhị phân: nhân với 2, ghi phần nguyên, lấy phần lẻ nhân tiếp, dừng khi phần lẻ bằng 0. Câu 2 là mã bù 2.",ans:["1. 0.625 × 2 = 1.25, write 1. 0.25 × 2 = 0.5, write 0. 0.5 × 2 = 1, write 1. So 0.625 is 0.101 in binary.","2. +9 is 00001001. Flip: 11110110. Add 1: 11110111."]}])}
${nb("tong-ket")}`},

sheet(4),

{id:"vo-ghi",nav:"Notebook",min:0,c:"",html:`
<h2>Your notebook for Lesson 4</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(Object.values(NB).flat())}`}
],
init(){
 $("#plan").innerHTML=plan("bai-4",1)+plan("bai-4",2);
 game(GAME4);
 // Trò đọc suy nghĩ: S.mg là các câu trả lời 1/0, S.mr là đã giải bí mật
 S.mg??=[];S.mr??=0;S.lp??=[0,0,0,0,1,1,0,1];S.ac??=0;
 const magic=()=>{const i=S.mg.length,done=i>4,sum=S.mg.reduce((t,b,k)=>t+b*V5[k],0),show=done&&S.mr;
  $("#mcard").innerHTML=done?`<p>${sum?"Your day is":"Hmm!"}</p><p class="ans">${sum||"?"}</p>`:`<p>Card ${i+1} of 5</p><div class="nums">${Array.from({length:31},(_,k)=>k+1).filter(n=>n&V5[i]).map(n=>`<span>${n}</span>`).join("")}</div>`;
  $("#mtext").innerHTML=!done?`<h3 style="font-size:28px">Is your day on this card?</h3>${ph("Is your day on this card?")}`
   :!sum?bi("You said No five times. A day is from 1 to 31. Try again.")
   :!show?`<h3 style="font-size:28px">How did I know?</h3>${ph("How did I know?")}`
   :`<h3 style="font-size:28px">Yes is 1. No is 0. Your day is ${bin(sum,5)} in binary.</h3>${ph("Yes is 1. No is 0. Your day is "+bin(sum,5)+" in binary.")}<p>${V5.filter((_,k)=>S.mg[k]).join(" + ")} = <b>${sum}</b></p>`;
  $("#mbulbs").innerHTML=V5.map((v,k)=>show?`<div>${bulb(v,S.mg[k])}<b>${S.mg[k]}</b><span>${v}</span></div>`:`<div class="hid"><b>${S.mg[k]==null?"?":S.mg[k]?"Yes":"No"}</b></div>`).join("");
  $("#mbtn").innerHTML=done?(sum&&!show?`<button class="go" data-m="r">Show the secret</button>`:"")+`<button data-m="n">Play again</button>`:`<button class="go" data-m="1">Yes</button><button class="go" data-m="0">No</button>`+(i?`<button data-m="b">Back</button>`:"")};
 $("#mbtn").onclick=e=>{const m=e.target.dataset.m;if(!m)return;if(m=="r")S.mr=1;else if(m=="n"){S.mg=[];S.mr=0}else if(m=="b")S.mg.pop();else S.mg.push(+m);magic();$("#mbtn button")?.focus({preventScroll:true})};magic();
 // Tám bóng đèn
 const lamps=()=>{$("#lamps").innerHTML=V8.map((v,k)=>`<button data-l="${k}" aria-pressed="${!!S.lp[k]}" aria-label="Bóng đèn ${v}">${bulb(v,S.lp[k])}<b>${S.lp[k]}</b><span>${v}</span></button>`).join("");const a=V8.filter((_,k)=>S.lp[k]),t=a.reduce((x,y)=>x+y,0);$("#lsum").textContent=S.lp.join("")+" = "+t;$("#lwork").textContent=a.length>1?a.join(" + ")+" = "+t:a.length?"One light is on.":"All lights are off."};
 $("#lamps").onclick=e=>{const b=e.target.closest("[data-l]");if(b){const k=+b.dataset.l;S.lp[k]^=1;lamps();$$("#lamps button")[k].focus({preventScroll:true})}};lamps();
 // Đổi số
 const whole=(id,lo,hi)=>{const t=$("#"+id).value.trim(),n=+t;return t!==""&&Number.isInteger(n)&&n>=lo&&n<=hi?n:null};
 const isB=t=>/^[01]{1,8}$/.test(t);
 const dec=()=>{const n=whole("dn",0,255);if(n==null){$("#drows").innerHTML="";$("#dres").textContent="Type a number from 0 to 255.";return}let m=n,h="";do{h+=`<div><span>${m} ÷ 2 = ${m>>1}</span><span>remainder <b>${m%2}</b></span></div>`;m>>=1}while(m);$("#drows").innerHTML=h;$("#dres").textContent=n+" = "+bin(n)};
 const toD=()=>{const t=$("#bn").value.trim();if(!isB(t)){$("#brows").innerHTML="";$("#bres").textContent="Use only 0 and 1.";return}$("#brows").innerHTML=[...t].map((d,k)=>{const p=t.length-1-k;return`<div class="${d=="1"?"on":""}"><b>${d}</b><span>${2**p}</span><small>2<sup>${p}</sup></small></div>`}).join("");$("#bres").textContent=[...t].map((d,k)=>d*2**(t.length-1-k)).join(" + ")+" = "+parseInt(t,2)};
 $("#dn").oninput=dec;$("#bn").oninput=toD;dec();toD();
 // Số âm
 const row=(t,b)=>`<div class="srow"><div>${bi(t)}</div><p class="bits">${b}</p></div>`;
 const sg=()=>{const n=whole("sn",-127,127);if(n==null){$("#srows").innerHTML="<p>Type a whole number from −127 to 127.</p>";["k1","k2","k3"].forEach(i=>$("#"+i).textContent="");return}
  const a=Math.abs(n),p=bin(a,8),f=bin(255-a,8),c=bin((256-a)%256,8),hi=b=>`<i>${b[0]}</i>${b.slice(1)}`;
  $("#srows").innerHTML=n<0?row(`Write +${a} in 8 bits`,p)+row("Flip all the bits",f)+row(`Add 1. This is −${a}.`,hi(c)):row("This number is not negative. Write it in 8 bits. The sign bit is 0.",hi(p));
  $("#k1").innerHTML=hi(n<0?"1"+p.slice(1):p);$("#k2").innerHTML=hi(n<0?f:p);$("#k3").innerHTML=hi(n<0?c:p)};
 $("#sn").oninput=sg;sg();
 // Cộng từng cột
 const add=()=>{const A=$("#aa").value.trim(),B=$("#ab").value.trim(),ok=isB(A)&&isB(B);$("#anext").disabled=!ok;if(!ok){$("#add").innerHTML="";$("#amsg").textContent="Use only 0 and 1, up to 8 digits.";return}
  const w=Math.max(A.length,B.length)+1,a=[...A.padStart(w," ")],b=[...B.padStart(w," ")],r=Array(w).fill(""),cy=Array(w).fill("");let c=0,msg="Press Next column. Start from the right.";S.ac=Math.min(S.ac,w);
  for(let s=0;s<S.ac;s++){const k=w-1-s,x=+a[k]||0,y=+b[k]||0,t=x+y+c;
   if(k==0){r[k]=c?"1":"";msg=c?"Bring down the last carry. ":""}else{msg=`${x} + ${y}${c?" + 1 (carry)":""} = ${bin(t)}. Write ${t%2}${t>1?", carry 1":""}.`;r[k]=t%2;c=t>>1;cy[k-1]=c?"1":""}}
  const done=S.ac==w;if(done){const x=parseInt(A,2),y=parseInt(B,2);msg+=`Check in decimal: ${x} + ${y} = ${x+y}.`}
  const L=(h,arr,cl="")=>`<div class="${cl}" style="grid-template-columns:52px repeat(${w},minmax(0,1fr))"><small>${h}</small>${arr.map((v,k)=>`<span${k==w-S.ac&&S.ac?' class="now"':""}>${v}</span>`).join("")}</div>`;
  $("#add").innerHTML=L("carry",cy,"cy")+L("",a)+L("+",b)+L("=",r,"res");$("#amsg").textContent=msg;$("#anext").disabled=done};
 $("#anext").onclick=()=>{S.ac++;add()};$("#areset").onclick=$("#aa").oninput=$("#ab").oninput=()=>{S.ac=0;add()};add();
 scoring([...F1,...F2,...F3,...F4,...N].map(x=>x.id));
}};
}
