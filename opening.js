// Câu cửa miệng khi vào bài, dùng chung cho mọi bài. Sửa một lần ở đây là đổi ở tất cả các bài.
// Bài mới chỉ cần: OPENING ngay sau phần muc-tieu, introStep("tên bài nói gọn") trong tu-khoa, backStep("nội dung tiết 1") ở đầu tiết 2.
const PHRASES=[
["Khi cần giới thiệu",["My name is ___. I am your Informatics teacher.","Nice to meet you, class!","We have guests today. Let’s say hello!","Today we learn Informatics in English.","Do not worry. My English is simple."]],
["Ổn định lớp",["Stand up, please.","Sit down, please.","Quiet, please. Eyes on me.","Phones away, please.","Take out your books and notebooks.","Turn on your computers, please."]],
["Khi đang dạy",["Look at the screen, please.","Work with your partner.","Raise your hand, please.","Do you understand?","Any questions?","One more time, please.","You have two minutes.","Time is up."]],
["Khen và động viên",["Well done!","Great answer!","Good try! Try again.","Do not worry. It is OK.","Let’s clap for your friend!"]],
["Kết thúc tiết học",["What did we learn today?","Do your homework, please.","That is all for today.","Thank you, everyone. Goodbye!","See you next time!"]]];
const OPENING={id:"chao-lop",nav:"Hello",p:1,min:2,c:"yel",html:`
<h2>Hello, everyone!</h2>
${steps([
{k:"Greet",m:1,say:["Good morning, everyone! (Good afternoon, everyone!)","It is great to see you today! How are you?","Sit down, please. Is everyone here?"],act:"Buổi sáng nói morning, buổi chiều nói afternoon. Cười, nhìn cả lớp và chờ các em đáp lại rồi mới nói câu tiếp. Tiết nào cũng dùng đúng mấy câu này, vài buổi là học sinh tự đáp được.",ans:["Good morning, teacher!","We are fine, thank you. And you?","Yes, we are all here.","Nam is not here today."]},
{k:"Get ready",m:1,say:["What did we learn last time?","Good! Thank you.","Are you ready? Let’s play a game!","After the game, you will know our lesson."],act:"Gọi một em nhắc lại bài cũ bằng một câu. Chưa nói tên bài mới vì cuối trò chơi tên bài sẽ hiện ra. Nếu bỏ qua trò chơi, thầy cô nói luôn câu giới thiệu bài ở phần “Title and key words”.",ans:["We learned about ___.","Yes, we are ready!"]}])}
<details class="say"><summary>Thêm câu cửa miệng cho cả tiết học</summary><p style="margin:0 0 14px">Không tính vào 2 phút mở bài. Thầy cô chọn câu cần dùng, bấm loa để nghe mẫu. Chỗ có dấu ___ thì thay bằng tên của mình.</p><div class="phr">${PHRASES.map(([h,a])=>`<div><p><b>${h}</b></p><div class="lines">${a.map(t=>line([t])).join("")}</div></div>`).join("")}</div></details>`};
// Câu tập nói ở trang đầu của bài: [[tên nhóm, [câu…]]…]
const talkBox=a=>`<div class="stk"><h2>Say it!</h2><div class="phr talk">${a.map(([h,l])=>`<div><p><b>${h}</b></p><div class="lines">${l.map(t=>line([t])).join("")}</div></div>`).join("")}</div></div>`;
// Giới thiệu bài mới và viết tên bài. t: tên bài nói gọn
const introStep=t=>({k:"Introduce",m:1,say:[`Let’s start our lesson about ${t}.`,"After this lesson, you can do three things.","Write the title, please."],act:"Đây là mẫu giới thiệu bài dùng cho mọi bài, chỉ thay tên bài ở câu đầu. Đọc nhanh ba mục tiêu ở đầu trang. Viết tên bài giữa bảng, chờ cả lớp viết xong rồi mới sang từ khóa."});
// Mở đầu tiết 2. t: nội dung đã học ở tiết 1
const backStep=t=>({k:"Greet",m:1,say:["Hello again, everyone! It is great to see you.",`Last time, we learned about ${t}.`,"Today we go on. Are you ready?"],act:"Mẫu mở đầu cho tiết 2 của mọi bài. Nếu dạy hai tiết liền nhau thì bỏ câu thứ hai.",ans:["Hello, teacher!","Yes, we are ready!"]});
