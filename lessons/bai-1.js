{
const WORDS=[
["Informatics","/ˌɪnfəˈmætɪks/","in-phờ-MÁT-tích-x","Today, we are studying Informatics."],
["Data","/ˈdeɪtə/","ĐÂY-tờ","The text you type is data."],
["Information","/ˌɪnfəˈmeɪʃn/","in-phờ-MÂY-shần","Information is the meaning of data."],
["Input data","/ˈɪnpʊt ˈdeɪtə/","IN-pút ĐÂY-tờ","We use the keyboard to input data."],
["Process data","/ˈprəʊses ˈdeɪtə/","PRÂU-xét ĐÂY-tờ","The computer processes data fast."],
["Output results","/ˈaʊtpʊt rɪˈzʌlts/","AO-pút ri-DẮL-tx","The screen displays the results."],
["Bit","/bɪt/","bít","A bit is a 0 or a 1."],
["Byte","/baɪt/","bai-t","One byte has 8 bits."],
["Digital device","/ˈdɪdʒɪtl dɪˈvaɪs/","ĐÍ-gi-tồ đi-VAI-x","A smartphone is a digital device."],
["Digitization","/ˌdɪdʒɪtaɪˈzeɪʃn/","đi-gi-tai-DÂY-shần","Digitization turns books and photos into digital data."]];
const DEV=reg([["A watch with no battery",1],["A vinyl record",1],["A Wi-Fi router",0],["A memory card",0],["A laptop",0]].map(([q,vi,k],i)=>({id:"d"+i,q,vi,o:["Digital","Not digital"],k,why:k?"It does not use bits.":"It works with bits, 0 and 1."})));
const NUM=reg([
{id:"n2",q:"3 MB = ? KB",k:3072,why:"3 × 1024 = 3072"},
{id:"n3",q:"2 GB = ? KB",k:2097152,why:"2 × 1024 × 1024 = 2,097,152"},
{id:"n4",q:"2048 B = ? KB",k:2,why:"2048 ÷ 1024 = 2"}]);
const PHOTO=reg([{id:"n5",q:"How many photos?",k:1699,why:"16 × 1024 × 1024 ÷ 9,872 ≈ 1,699"}])[0];
const U=["B","KB","MB","GB","TB","PB","EB","ZB","YB"];
const EX={B:"the letter A",KB:"a short note",MB:"a photo is about 3 MB",GB:"an HD film",TB:"a computer’s hard disk"};
// Kiểm tra nhanh: bốn lượt, mỗi lượt 5 câu, theo thứ tự 20 câu của bài giảng e-learning
const QUICK=[["e1",[
["How many steps are there?",["two","three","four","five"],1,"Input, process, output."],
["Information helps us ___.",["understand","sleep","eat","run"],0,"Information helps us understand."],
["What happens in the process step?",["You press a key.","The screen shows text.","The computer makes new data.","The computer turns off."],2,"It works with data."],
["What happens in the output step?",["You type text.","You scan a QR code.","The computer adds numbers.","The computer shows the results."],3,"It can also read or save the results."],
["You scan a QR code with your phone. Which step is it?",["Input data","Process data","Output results","Save data"],0,"The phone gets data from the code."]]],
["e2",[
["What is information?",["The same as data","The meaning of data","A type of computer","A unit of data"],1,"Data shows it. Information is the meaning."],
["Some data is missing. What can happen?",["The information is correct.","The computer is faster.","The information can be wrong.","Nothing changes."],2,"We need enough data."],
["The same information can have:",["only one type of data","no data","only numbers","many types of data"],3,"For example: text, picture or sound."],
["The ice is melting. The temperature is going up. What do they tell us?",["The Earth is getting warmer.","The Earth is getting colder.","It is raining today.","The sea is getting smaller."],0,"Different data, the same information."],
["You see a long tail. You say: a horse. It is an elephant! Why?",["The computer is slow.","The tail is too short.","Some data is missing.","The data is too big."],2,"One clue is not enough."]]],
["e3",[
["What is the smallest unit a computer can read?",["Kilobyte","Byte","Megabyte","Gigabyte"],1,"The computer reads bits in groups of 8."],
["The letter A is one byte. How many bits is it?",["2 bits","4 bits","6 bits","8 bits"],3,"One byte has 8 bits."],
["The next unit is ___ times bigger.",["1024","100","1,000","2,000"],0,"2¹⁰ = 1024"],
["Which order is from small to big?",["GB, MB, KB","MB, KB, GB","KB, MB, GB","TB, GB, MB"],2,"Next is TB."],
["Which unit is best for an HD film?",["KB","GB","Byte","Bit"],1,"An HD film is some gigabytes."]]],
["e4",[
["Digital devices work with ___.",["smoke","paper","digital data","wind"],2,"They work with bits, 0 and 1."],
["A small memory card can hold a library. Why is it good?",["It stores a lot of data.","It sends data fast.","It works without people.","It is very heavy."],0,"Small card, a lot of data."],
["A supercomputer does billions of sums in one second. Why is it good?",["It is cheap.","It is small.","It stores photos.","It is very fast."],3,"It helps us make the weather news."],
["Which one is not a digital device?",["A laptop","A watch with no battery","A Wi-Fi router","A smartphone"],1,"It does not use bits."],
["A robot cleans the house every day. Why is it good?",["It stores a lot of data.","It sends data fast.","It works without people.","It is very loud."],2,"It is automatic."]]]].map(([g,a])=>[g,quizSet(g,a)]);
const quick=(g,act)=>quickStep(QUICK.find(x=>x[0]==g)[1],act);
const CLUES=["It has a long tail.","It is very big and grey.","It has two big ears.","It has a very long nose.","It is an elephant!"];
const opt=s=>U.map(u=>`<option${u==s?" selected":""}>${u}</option>`).join("");

// Tiến trình lên lớp, bám các mục và hoạt động của sách giáo khoa, trang lý thuyết và bài giảng e-learning thầy cô gửi. p: tiết, min: số phút. Tổng mỗi tiết là 45 phút.
const NB={ // Nội dung học sinh ghi vở, theo từng phần. t: tên bài, h: mục lớn, s: mục nhỏ, p: ý
"tu-khoa":[["t","Lesson 1. Information and information processing"],["p","Key words: informatics, data, information, input data, process data, output results, bit, byte, digital device, digitization."]],
"ba-buoc":[["h","1. Information and data"],["s","a) Information processing"],["p","Information helps us understand. Example: the weather news."],["p","Data is information in the computer. Data can be numbers, text, pictures or sound."],["p","Step 1. Input data: type text, scan a QR code."],["p","Step 2. Process data: make new data. Example: add the scores."],["p","Step 3. Output results: show, read aloud or save them."]],
"du-lieu":[["s","b) Data and information"],["p","Information is the meaning of data. Data shows information."],["p","39 °C is data. “This person has a fever” is information."]],
"toan-ven":[["p","Same information, many types of data. Example: rain in a text, a photo or a sound."],["p","Same data, many meanings. Example: 39 °C is a fever, or a very hot day."],["p","Different data, same information. Example: the ice is melting, the temperature is going up. The Earth is getting warmer."],["p","Missing data: the information can be wrong, or we do not know it."]],
"don-vi":[["h","2. Units of data"],["p","A bit is a 0 or a 1. 1 byte (B) = 8 bits."],["p","A byte is the smallest unit a computer can read."],["c","B, KB, MB, GB, TB, PB, EB, ZB, YB"],["p","Each next unit is 1024 times bigger. 2¹⁰ = 1024."],["c","1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB"],["p","To a smaller unit: × 1024. To a bigger unit: ÷ 1024."],["c","Example: 3 MB = 3 × 1024 = 3072 KB"]],
"thiet-bi-so":[["h","3. Digital devices"],["p","A digital device works with digital data (0 and 1). Examples: a laptop, a memory card, a Wi-Fi router."],["p","Store: a lot of data, small, cheap, easy to find."],["p","Process: very fast, correct, not tired."],["p","Send: very fast."],["p","Automatic: they can work without people."]],
"thu-vien":[["p","An email is faster and cheaper than a letter."],["c","2,000 books × 50 MB = 100,000 MB"],["c","100,000 ÷ 1024 ≈ 97.7 GB"],["p","The library fits in a 256 GB card."]],
"luyen-tap":[["h","Practice"],["c","16 GB = 16 × 1024 × 1024 = 16,777,216 KB."],["c","16,777,216 ÷ 9,872 ≈ 1,699 photos."]],
"tong-ket":[["h","Homework"],["p","1. Your ID card has a QR code. Why is it good?"],["p","2. We take photos with a phone. Why is it good?"]]};
const nb=id=>note(NB[id]);

LESSONS["bai-1"]={title:"Lesson 1. Information and information processing",sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="hd"><div class="stk"><h1>Information and information processing</h1>${ph("Information and information processing")}</div></div>
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">
<div class="box">${bi("<b>Tell</b> data from information.")}</div>
<div class="box">${bi("<b>Change</b> units of data.")}</div>
<div class="box">${bi("<b>Say</b> why digital devices are good.")}</div></div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó. Khi bấm “Trình chiếu”, các dòng dành cho thầy cô tự ẩn đi.</p></div>`},

OPENING,

{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`
<div class="stk"><h2>Who did it?</h2></div>
<div id="game" class="gamebox"></div>
${say([["Hello, detectives! We have two teams: Team Phở and Team Bún."],["Read the clue. The thief has 2 legs."],["Who does not have 2 legs?"],["The cat has 4 legs. The cat is not the thief."],["Who is the thief? Why?"],["What did you do? You look, you think, you answer."],["A computer does the same: input, process, output."]],"Mục đích: học sinh tự làm ba việc của máy tính trước khi học tên gọi của chúng. Mở manh mối là nhập dữ liệu, loại người là xử lí dữ liệu, gọi tên thủ phạm là đưa ra kết quả. Cách chơi: bấm PLAY, có 2 vụ. Bước 1 (Look): bấm nút vàng để mở manh mối. Bước 2 (Think): hai đội lần lượt bấm vào một người không khớp manh mối, dòng cần xem trên thẻ được tô vàng. Đúng thì được 1 điểm, sai thì mất lượt. Bước 3 (Answer): khi chỉ còn một người, cả đội gọi to tên thủ phạm rồi bấm vào người đó. Vụ 1 là con ngỗng (goose), vụ 2 là robot và được tính điểm đôi. Hết trò, thầy cô hỏi “What did you do?” trước khi đọc màn hình cuối. Lời nhắc tiếng Việt tắt được bằng nút “Hướng dẫn”.")}`},

{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([
{k:"Ask",m:1,say:["Informatics is about information. A computer works with data.","Are data and information the same?"],act:"Dẫn từ trò chơi vào bài. Chưa chốt đáp án, chỉ ghi câu hỏi lên góc bảng để cuối tiết quay lại.",ans:["I think they are different."]},
introStep("information and information processing"),
{k:"Speak",m:2,src:"Từ khóa và phiên âm theo tài liệu của Bộ, trang 20, 21",say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo, rồi mời một em đọc câu ví dụ. Bit và byte dễ nhầm, nên đọc liền nhau.",x:`<div class="words">${WORDS.map(word).join("")}</div>`}])}
${nb("tu-khoa")}`},

{id:"ba-buoc",nav:"1a. Information processing",p:1,min:11,c:"yel",html:`
<h2>1a. How does a computer process information?</h2>
${steps([
{k:"Ask",m:2,say:["You listen to the weather news. It says: it will rain. What do you do?","The news helps you understand. That is information."],act:"Chờ hai hoặc ba em trả lời rồi mới nói câu thứ hai. Chốt: thông tin là những gì đem lại hiểu biết cho con người, còn máy tính là công cụ xử lí thông tin.",ans:["I take a raincoat."]},
{k:"Explain",m:4,say:["Step 1: input data. You type text or scan a QR code.","Step 2: process data. The computer makes new data. It adds your scores.","Step 3: output results. The screen shows your average score. Or the computer reads it aloud. Or it saves it."],act:"Average score là điểm trung bình. Mời một em đọc ba điểm bất kì để nhập vào ô. Bấm Run, từng ô sáng lên theo ba bước. Vừa chỉ vừa đọc tên bước.",x:`<div class="steps" id="steps">
<div class="box"><h3>1. Input data</h3><div class="sc">${[8,7,9].map((v,i)=>`<label for="m${i}">Score ${i+1}<input id="m${i}" type="number" min="0" max="10" step="0.25" value="${v}"></label>`).join("")}</div></div><i></i>
<div class="box"><h3>2. Process data</h3><p class="big" id="calc" style="font-size:26px"></p></div><i></i>
<div class="box"><h3>3. Output results</h3><p class="big" id="out" aria-live="polite" style="font-size:28px"></p></div></div>
<div class="row"><button class="go" id="run" style="border-color:#101a3a">Run</button></div>`},
{k:"Task",m:2,say:["I write my name on paper. Can the computer process it?","How can we put it into the computer?"],act:"Viết tên mình lên một tờ giấy và giơ lên. Chốt: chữ trên giấy chưa phải dữ liệu máy tính xử lí được. Dữ liệu là thông tin đã đưa vào máy tính để máy nhận biết và xử lí.",ans:["No. It is not in the computer.","We can type it or scan it. Then it is data."]},
quick("e1","Chiếu từng câu, cả lớp giơ A, B, C hoặc D cùng lúc. Bấm phương án nhiều em chọn nhất rồi hỏi “Why?”.")])}
${nb("ba-buoc")}`},

{id:"du-lieu",nav:"1b. Data and information",p:1,min:8,c:"",html:`
<h2>1b. What is data? What is information?</h2>
${steps([
{k:"Ask",m:2,say:["Look at this number. What does it mean?"],act:"Chỉ viết số 39 lên bảng, không nói gì thêm. Học sinh sẽ đoán nhiều nghĩa khác nhau: cỡ giày, cân nặng, nhiệt độ. Nhận hết các ý kiến.",x:`<p class="big" style="font-size:64px">39</p>`,ans:["It can be a shoe size.","It can be a temperature."]},
{k:"Explain",m:3,say:["39 is data. What does it mean? We do not know.","Look again: 39 °C. This person has a fever.","Information is the meaning of data. Data shows information."],act:"Kẻ hai cột Data và Information trên bảng, viết 39 °C ở cột trái, câu “This person has a fever” ở cột phải.",x:`<div class="two"><div class="box"><h3>Data</h3><p class="big">39 °C</p></div><div class="box"><h3>Information</h3><p class="big">This person has a fever.</p></div></div>`},
{k:"Task",m:3,src:"Hoạt động 1 trong sách",say:["Three students talk about the data of one lesson. Who is right?","Work in pairs. You have two minutes."],act:"Đi quanh lớp, nghe hai hoặc ba cặp nói. Gọi một cặp trả lời, một cặp khác nhận xét.",x:`<div class="three"><div class="box"><h3>Student 1</h3>${bi("It is my notebook.")}</div><div class="box"><h3>Student 2</h3>${bi("It is the teacher’s Word file.")}</div><div class="box"><h3>Student 3</h3>${bi("It is the video of the lesson.")}</div></div>`,ans:["They are all right. One lesson can have many types of data."]}])}
${nb("du-lieu")}`},

{id:"toan-ven",nav:"1b. Two important ideas",p:1,min:10,c:"yel",html:`
<h2>Same information, different data</h2>
${steps([
{k:"Explain",m:3,say:["Same information, many types of data.","Different data can give the same information."],act:"Đây là tính độc lập tương đối. Với ô thứ hai, che dòng kết luận và hỏi “What do they tell us?” trước.",x:`<div class="two"><div class="box"><h3>It is raining.</h3>${bi("Text: a message.<br>Picture: a photo.<br>Sound: rain on the roof.")}</div><div class="box"><h3>The Earth is getting warmer.</h3>${bi("Data 1: the ice is melting.<br>Data 2: the temperature is going up.")}</div></div>`},
{k:"Ask",m:2,say:["We need enough data. Look at this clue. What animal is it?"],act:"Đây là tính toàn vẹn. Cho học sinh đoán ngay từ manh mối đầu, nhiều em sẽ nói horse. Bấm nút để mở từng manh mối, sau cùng mới hiện đáp án.",x:`<div class="box"><p class="big" id="an" aria-live="polite" style="font-size:28px"></p><span class="ph" id="anp"></span></div><div class="row"><button id="anb">More data</button></div>`,ans:["Is it a horse?","No, it is an elephant! Some data was missing."]},
{k:"Task",m:2,src:"Câu hỏi 1 và 2 cuối mục 1 trong sách",say:["Give me one more example. Use one of these sentences."],act:"Viết hai khung câu lên bảng. Học sinh nói với bạn một phút, rồi gọi hai em.",x:`<p class="big" style="font-size:26px">I can show ___ with a picture.</p><p class="big" style="font-size:26px">___ can mean ___ or ___.</p>`,ans:["I can show “Happy birthday” with a picture.","39 °C can mean a fever or a hot day."]},
quick("e2","Làm như lần trước. Câu có con voi nên hỏi thêm: “What data was missing?”.")])}
${nb("toan-ven")}`},

{id:"het-tiet-1",nav:"End of period 1",p:1,min:3,c:"",html:`
<h2>What did you learn today?</h2>
${steps([
{k:"Check",m:1,say:["Close your notebooks. What are the three steps?","Are data and information the same?"],act:"Quay lại câu hỏi đã ghi ở góc bảng đầu tiết. Mời một em chưa phát biểu trả lời.",ans:["Input data, process data, output results.","No. Information is the meaning of data."]},
{k:"Homework",m:2,say:["At home, find three pieces of data. Write what they mean."],act:"Làm mẫu một câu. Nhắc học sinh không dùng dữ liệu riêng tư như mật khẩu hay tin nhắn.",x:`<div class="box">${bi("Data: dark clouds in the sky.<br>Information: it will rain.")}</div>`}])}`},

{id:"don-vi",nav:"2. Units of data",p:2,min:17,c:"blue",html:`
<h2>2. How do we measure data?</h2>
${steps([
backStep("data and information"),
{k:"Check",m:2,say:["Read your homework, please. What is the data? What is the information?"],act:"Gọi hai em đọc bài về nhà. Cả lớp nói Yes hoặc No sau mỗi câu.",ans:["The data is dark clouds. The information is: it will rain."]},
{k:"Explain",m:5,say:["A bit is a 0 or a 1. Eight bits make one byte.","A byte is the smallest unit a computer can read. The letter A is one byte.","Each next unit is 1024 times bigger. 2¹⁰ = 1024."],act:"Đọc tên từng đơn vị từ nhỏ đến lớn, cả lớp đọc theo. Các thanh chỉ cho thấy thứ tự lớn dần, không vẽ đúng tỉ lệ.",x:`<div class="two"><div class="lad">${U.map((u,i)=>`<div><b>${u}</b><span style="width:${22+i*9.7}%;min-height:36px"></span></div>`).join("")}</div>
<div class="stk"><h3>How big is it?</h3><div>${Object.entries(EX).map(([u,t])=>`<div style="padding:5px 0"><p><b>${u}</b>: ${t}</p>${ph(t)}</div>`).join("")}</div></div></div>`},
{k:"Task",m:6,src:"Câu hỏi 2 cuối mục 2 trong sách",say:["To a smaller unit: times 1024. To a bigger unit: divide by 1024.","Change these numbers to KB. Then check with your partner."],act:"Làm mẫu câu đầu trên bảng, viết đủ phép tính. Hai câu sau học sinh tự làm vào vở, một em lên bảng. Dùng ô đổi đơn vị để kiểm tra.",x:`<div>${NUM.map(num).join("")}</div>
<h3>Unit changer</h3><div class="uch"><label for="uv">Number<input id="uv" type="number" min="0" value="3"></label><label for="uf">From<select id="uf">${opt("MB")}</select></label><label for="ut">To<select id="ut">${opt("KB")}</select></label></div><p class="big" id="ur" aria-live="polite" style="font-size:28px;overflow-wrap:anywhere"></p>`},
quick("e3","Câu về phim HD: hỏi thêm “Why not KB?” để học sinh so sánh độ lớn các đơn vị.")])}
${nb("don-vi")}`},

{id:"thiet-bi-so",nav:"3. Digital devices",p:2,min:13,c:"",html:`
<h2>3. Why are digital devices useful?</h2>
${steps([
{k:"Task",m:3,src:"Hoạt động 2 trong sách",say:["A digital device works with digital data: 0 and 1.","Look at these things. Which ones are digital devices?"],act:"Cho học sinh làm theo cặp, rồi bấm đáp án. Đồng hồ cơ chạy bằng dây cót nên không phải thiết bị số.",x:`<div>${DEV.map(pick).join("")}</div>`,ans:["A laptop is a digital device. It works with bits."]},
{k:"Ask",m:3,say:["Look at the two watches. What is the same? What is different?"],act:"So sánh đồng hồ cơ (a watch with no battery) với đồng hồ thông minh (a smartwatch). Kẻ hai cột Same và Different trên bảng, ghi nhanh ý học sinh nói.",ans:["The same: they tell the time.","Different: a smartwatch counts my steps."]},
{k:"Explain",m:4,say:["Digital devices are good. Here are four reasons."],act:"Mỗi ý đọc ví dụ trước, hỏi “Why is it good?”, rồi mới đọc phần ưu điểm.",x:`<div class="four">
<div class="box"><h3>Store</h3>${bi("They store a lot. They are small and cheap. We find data fast.")}${bi("<b>Example:</b> a small memory card can hold a library.")}</div>
<div class="box"><h3>Process</h3>${bi("They are fast and correct. They do not get tired.")}${bi("<b>Example:</b> a supercomputer does billions of sums in one second.")}</div>
<div class="box"><h3>Send</h3>${bi("They send data very fast.")}${bi("<b>Example:</b> your message goes to Japan in one second.")}</div>
<div class="box"><h3>Automatic</h3>${bi("They can work without people.")}${bi("<b>Example:</b> a robot cleans the house every day.")}</div></div>`,ans:["My phone can store thousands of photos."]},
quick("e4","Câu robot hút bụi: nhắc lại nhân vật Vacuum trong trò chơi để học sinh nhớ bài.")])}
${nb("thiet-bi-so")}`},

{id:"thu-vien",nav:"3. Letter and library",p:2,min:6,c:"yel",html:`
<h2>Can a library fit in a memory card?</h2>
${steps([
{k:"Task",m:3,src:"Câu hỏi 1 cuối mục 3 trong sách",say:["Look at a letter and an email. Which is faster? Which is cheaper?"],act:"Mỗi dãy lo một hàng trong bảng: tốc độ, chi phí, lưu trữ. Gọi mỗi dãy một câu.",x:`<table class="cmp"><thead><tr><th></th><th>${bi("A letter")}</th><th>${bi("An email")}</th></tr></thead><tbody><tr><th>${bi("Speed")}</th><td>${bi("some days")}</td><td>${bi("some seconds")}</td></tr><tr><th>${bi("Cost")}</th><td>${bi("you buy a stamp")}</td><td>${bi("almost free")}</td></tr><tr><th>${bi("Storage")}</th><td>${bi("a big box of paper")}</td><td>${bi("a very small space")}</td></tr></tbody></table>`,ans:["An email is faster and cheaper than a letter."]},
{k:"Task",m:3,src:"Câu hỏi 2 cuối mục 3 trong sách",say:["A library has 2,000 books. One digital book is about 50 MB.","How many GB is it? We have a 256 GB card. Is it enough?"],act:"Học sinh tính vào vở theo hai bước: nhân ra MB, rồi chia 1024 ra GB. Có người tính xong mới bấm hiện đáp án.",x:`<div class="row"><button id="lib" aria-expanded="false">Show the answer</button></div>
<div id="liba" class="stk" hidden><p>2,000 × 50 MB = 100,000 MB. Then 100,000 ÷ 1024 ≈ <b>97.7 GB</b>.</p><div class="bar"><i style="width:38.1%"></i></div>${bi("<b>Yes, it fits.</b> The books use about 38% of the card.")}</div>`,ans:["Yes. We need about 98 GB."]}])}
${nb("thu-vien")}`},

{id:"luyen-tap",nav:"Practice",p:2,min:6,c:"",html:`
<div class="hd"><h2>Practice</h2><p class="m" id="score" aria-live="polite"></p></div>
${steps([
{k:"Task",m:2,src:"Luyện tập, câu 1 trong sách",say:["Your scores are data. What information can you get?"],act:"Hỏi tiếp: “How do you process the data?” để học sinh nói ra cách tính điểm trung bình.",ans:["I add the scores and divide. I get my average score.","I can find my best subject."]},
{k:"Task",m:3,src:"Luyện tập, câu 2 trong sách",say:["A memory card is 16 GB. One photo is about 9,872 KB. How many photos?"],act:"9.872 KB là kích thước trung bình của các ảnh trong hình của sách. Nhắc học sinh đổi GB ra KB trước rồi mới chia.",x:`<div>${num(PHOTO)}</div>`},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và câu thẻ nhớ. Quay lại những câu nhiều em làm sai và cho các em giải thích cho nhau.",ans:["Question 3 was hard. Can you help me?"]}])}
<div class="row"><button id="redo">Làm lại từ đầu</button></div>
${nb("luyen-tap")}`},

{id:"tong-ket",nav:"Homework",p:2,min:3,c:"yel",html:`
<h2>Before you go</h2>
${steps([
{k:"Check",m:1,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ data, information.",x:`<div class="three">${["Data is ___.","Information is ___.","The three steps are ___, ___ and ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`).join("")}</div>`},
{k:"Homework",m:2,src:"Vận dụng, câu 1 và 2 trong sách",say:["Write the homework, please. Choose one question.","Great work today. See you next time!"],act:"Câu 1 nói về mã QR và chip trên thẻ căn cước, câu 2 nói về việc chụp ảnh bằng thiết bị số. Tiết sau gọi vài em đọc câu trả lời.",ans:["1. We scan the card. It is fast. We do not type.","2. We see the photo now. We can send it to friends."]}])}
${nb("tong-ket")}`},

sheet(1),

{id:"vo-ghi",nav:"Notebook",min:0,c:"",html:`
<h2>Your notebook for Lesson 1</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(Object.values(NB).flat())}`}
],
init(){
 $("#plan").innerHTML=plan("bai-1",1)+plan("bai-1",2);
 game(GAME1);
 const nf=n=>n.toLocaleString("en-US",{maximumFractionDigits:6}),boxes=$$("#steps .box");
 const calc=()=>{const v=[0,1,2].map(i=>Math.min(10,Math.max(0,+$("#m"+i).value||0)));$("#calc").textContent=`(${v.map(nf).join(" + ")}) ÷ 3`;$("#out").textContent="Average score: "+nf(Math.round((v[0]+v[1]+v[2])/3*10)/10)};
 let g=0;const run=()=>{const me=++g;calc();$("#out").textContent="…";boxes.forEach(b=>b.classList.remove("lit"));[0,1,2].forEach(i=>setTimeout(()=>{if(me!=g)return;boxes.forEach((b,k)=>b.classList.toggle("lit",k==i));if(i==2)calc()},i*1100))};
 $("#run").onclick=run;[0,1,2].forEach(i=>$("#m"+i).oninput=()=>{g++;calc()});calc();
 // Con vật bí ẩn: mở dần từng dữ liệu
 let c=0;const clue=()=>{$("#an").innerHTML=CLUES.slice(0,c+1).join("<br>");$("#anp").textContent="/"+ipa(CLUES.slice(0,c+1).join(" "))+"/";$("#anb").textContent=c==4?"Start again":"More data"};
 $("#anb").onclick=()=>{c=(c+1)%5;clue()};clue();
 const conv=()=>{const f=$("#uf").value,t=$("#ut").value,v=Math.max(0,+$("#uv").value||0),r=v*1024**(U.indexOf(f)-U.indexOf(t));$("#ur").textContent=`${nf(v)} ${f} = ${r&&(r<1e-4||r>=1e15)?r.toExponential(3):nf(r)} ${t}`};
 ["uv","uf","ut"].forEach(i=>$("#"+i).oninput=conv);conv();
 $("#lib").onclick=e=>{const o=$("#liba").hidden;$("#liba").hidden=!o;e.target.setAttribute("aria-expanded",o);e.target.textContent=o?"Hide the answer":"Show the answer"};
 scoring([PHOTO,...QUICK.flatMap(x=>x[1])].map(x=>x.id));
}};
}
