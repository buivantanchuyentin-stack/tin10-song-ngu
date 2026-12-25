// Trò khởi động Bài 20: "Fish in the bowls!" Người máy bỏ cá vào các bát đánh số 0 đến 9. Vòng lặp trên thẻ được chạy thật.
const GAME20=(()=>{
const fish=(x,y)=>`<path d="M${x-14} ${y}q12-12 24 0q-12 12-24 0zM${x+8} ${y}l9-7v14z" fill="#d92a14"/><circle cx="${x-7}" cy="${y-2}" r="1.8" fill="#fff"/>`;
const bowls=on=>[...Array(10).keys()].map(i=>{const x=36+(i%5)*57,y=182+(i>4?58:0),f=on.includes(i);return`${f?fish(x,y-10):""}<path d="M${x-25} ${y}h50q-3 28-25 28t-25-28z" fill="${f?"#ffd43a":"#e8ecfa"}"/><text x="${x}" y="${y+20}" font-size="18" font-weight="700" text-anchor="middle" font-family="Lexend,sans-serif" fill="#101a3a">${i}</text>`}).join("");
const art=(m,t,J)=>`<svg viewBox="0 0 300 ${J.b?270:160}" role="img" aria-label="${at(`Người máy: ${t.err||t.out.join(" ")||"im lặng"}`+(J.b?`. Bát có cá: ${t.on.join(" ")||"không có"}`:""))}">${robotArt(m,t.err||(J.b?t.out.join(" "):t.out),t.err)}${J.b?bowls(t.on):""}</svg>`;
const exec=(c,J)=>{const r=PY.file(J.prog?J.prog.replace("____",c):c),out=r.err?[]:r.out.filter(x=>x!="");return{out,err:r.err?r.err.split(":")[0]:"",on:J.b?out.map(Number):[]}};
const FOR="for i in ____:\n    print(i)";
const JOBS=[
{q:"I have many cats! One fish in bowls 0, 1, 2, 3, 4.",a:"Which card is right?",vi:"Người máy bỏ mỗi bát một con cá. Chỉ cần cá ở các bát <b>0, 1, 2, 3, 4</b>.",b:1,prog:FOR,k:"b",
 o:[["a","range(6)","Too many! Bowl 5 has a fish."],["b","range(5)"],["c","range(1, 5)","Bowl 0 is empty. Poor cat!"],["d","5","The robot needs many numbers. This is only one."]],ok:"Five bowls, five fish. The robot starts from 0!",say:"Range of 5 gives five numbers: 0, 1, 2, 3, 4."},
{q:"Bowl 0 is dirty. Now use bowls 1, 2, 3, 4, 5.",a:"Which card is right?",vi:"Bỏ cá vào các bát <b>1, 2, 3, 4, 5</b>. Bát 0 đang bẩn!",b:1,prog:FOR,k:"d",
 o:[["a","range(1, 5)","Bowl 5 is empty! It stops too early."],["b","range(5)","No! Bowl 0 is dirty!"],["c","range(5, 1)","No fish at all! It cannot go down."],["d","range(1, 6)"]],ok:"It starts at 1. It stops before 6!",say:"Range starts at the first number. It stops before the last one."},
{q:"Big cats need fish, too! Bowls 3, 4, 5, 6, 7, 8.",a:"Which card is right?",vi:"Bỏ cá vào các bát từ <b>3 đến 8</b>. Nhớ: dừng <b>trước</b> số cuối.",b:1,prog:FOR,k:"a",
 o:[["a","range(3, 9)"],["b","range(3, 8)","Bowl 8 is empty. It stops before 8!"],["c","range(9)","Too many fish! Start at 3."],["d","range(8)","It starts at 0. I want 3."]],ok:"From 3 to 8. Well done, robot!",say:"We want 8. So we write 9."},
{q:"The robot must say Meow 3 times. No more, no less!",a:"Which program is right?",vi:"Người máy phải nói <b>Meow</b> đúng <b>3 lần</b>. Để ý <b>dấu hai chấm</b> và <b>khoảng thụt vào</b>.",mute:1,k:"c",
 o:[["a",'for i in range(3)\n    print("Meow")',"Look at the end of the line. No colon!"],["b",'for i in range(3):\nprint("Meow")',"Move the block to the right!"],["c",'for i in range(3):\n    print("Meow")'],["d",'for i in 3:\n    print("Meow")',"Only 3? The robot needs range."]],ok:"Meow, meow, meow! It speaks my language!",say:"Write it one time. The robot does it 3 times."},
{q:"I ate 1 fish, then 2, then 3. How many in all?",a:"Which line gives 6?",vi:"Cộng dồn 1 + 2 + 3 vào biến <b>S</b>. Màn hình phải hiện số <b>6</b>.",prog:"S = 0\nfor i in range(1, 4):\n    ____\nprint(S)",k:"b",
 o:[["a","S = i","It keeps only the last number."],["b","S = S + i"],["c","S = S + 1","It adds 1 every time. Not i!"],["d","i = S + i","S is still 0. No fish?"]],ok:"6 fish! That is why I am fat.",say:"Each time, add a new number to S."},
{q:"My two eyes like even numbers! Bowls 0, 2, 4, 6, 8.",a:"Which condition is right?",vi:"Vòng lặp đi qua cả 10 bát. Chỉ bỏ cá vào bát <b>số chẵn</b>.",b:1,prog:"for i in range(10):\n    if ____:\n        print(i)",k:"d",
 o:[["a","i % 2 == 1","These are odd numbers!"],["b","i == 2","Only one fish? I have five cats!"],["c","i > 2","Look at bowl 3. It is odd."],["d","i % 2 == 0"]],ok:"0, 2, 4, 6, 8. All the cats are happy!",say:"The loop looks at each number. The if chooses."}];
JOBS.forEach(J=>J.s={out:[],err:"",on:[]});
const cov=g=>cover(g,FACES.cat+art("good",{out:["Yes!"],err:"",on:[0,1,2,3,4]},JOBS[0]),["Fish in the bowls!","Chọn đúng thẻ để người máy lặp lại công việc đúng số lần. Chơi xong, em biết hôm nay học bài gì."],["Listen to the cat.","Think. Read the four cards.","Tap the right card."],"Mèo nói cần cá ở những bát nào, em bấm vào một trong bốn thẻ. Người máy làm đúng y như thẻ đó, thừa hay thiếu đều thấy ngay. Có 6 nhiệm vụ. Đúng được 1 điểm, sai thì đến lượt đội kia.");
return cmdGame({el:"#net20",key:"t20",goal:"Fish in the bowls!",title:"Robot feeds the cats",lesson:"The for loop statement",jobs:JOBS,exec,art,cover:cov,
end:[["Do the same thing again and again.","Loop statement"],["Make the numbers 0, 1, 2, 3, 4.","Range"],["Start at 3.","Start value"],["Stop before 9.","End value"],["The number i changes each time.","Loop variable"]],
endVi:"Người máy lặp lại một việc với số lần biết trước. Trong Python, đó là <b>câu lệnh lặp for</b>. Hôm nay ta học bài này."});
})();
