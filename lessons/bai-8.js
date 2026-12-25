{
const WORDS=[
["Local Area Network (LAN)","/ˈləʊkl ˈeəriə ˈnetwɜːk/","LÂU-cồ E-ri-ờ NÉT-uốc","Our school computer room has a LAN."],
["Wide Area Network (WAN)","/waɪd ˈeəriə ˈnetwɜːk/","oai-đ E-ri-ờ NÉT-uốc","The Internet is the largest WAN in the world."],
["Router","/ˈruːtə(r)/","RU-tờ","The router sends data to the right place."],
["Cloud computing","/klaʊd kəmˈpjuːtɪŋ/","clao-đ cờm-PIU-tinh","Google Docs is a service of cloud computing."],
["Internet of Things (IoT)","/ˈɪntənet ɒv θɪŋz/","ÍN-tờ-nét ợp thinh-z","A smart home uses the Internet of Things."],
["Software as a Service (SaaS)","/ˈsɒftweə(r) æz ə ˈsɜːvɪs/","XÓP-ue ợz ờ XƠ-vịt-x","Zoom and Google Docs are SaaS."],
["Real-time system","/ˈrɪəl taɪm ˈsɪstəm/","RI-ồ tai-m XÍT-xtầm","A self-driving car needs a real-time system."],
["Sensor","/ˈsensə(r)/","XEN-xờ","A sensor can feel heat."]];
const kind=(id,rows,o,why)=>reg(rows.map(([q,k,w],i)=>({id:id+i,q,o,k,why:w||why[k]})));
const CLOUD=kind("c",[["Gmail",0],["Google Photos",0],["A photo on paper",1],["Reading an online newspaper",1,"We only read it. We do not keep our data there."]],["Cloud","Not cloud"],["We keep our data there.","It is not on a network."]);
const RENT=kind("r",[["We use Google Docs. We do not install it.",0],["A taxi app uses Google Maps. The app team does not draw a map.",1],["A game company rents big computers from Viettel.",2]],["SaaS","PaaS","IaaS"],["They rent software.","They rent tools to make an app.","They rent machines."]);
// Kiểm tra nhanh: bốn lượt, mỗi lượt 5 câu
const E1=quizSet("k1",[
["Our computer room has 40 computers. What network is it?",["The Internet","LAN","A road","A cloud"],1,"It is small. It is in one school."],
["Who owns the Internet?",["Google","One country","Nobody","Our school"],2,"It is for the whole world."],
["A smartphone goes online with ___.",["Wi-Fi or mobile data","only Wi-Fi","only a cable","only a LAN"],0,"Both ways are OK."],
["What does a router do?",["It prints photos.","It cooks rice.","It plays music.","It connects two networks."],3,"It connects your LAN and the Internet."],
["Which one is an Internet service provider?",["Duolingo","Viettel","A printer","YouTube"],1,"Viettel, VNPT and FPT connect us to the Internet."]]);
const E2=quizSet("k2",[
["You call Grandma on Zalo. The Internet helps us ___.",["cook","sleep","talk","swim"],2,"We talk to people far away."],
["You learn English on Duolingo. The Internet helps us ___.",["learn","run","eat","drive"],0,"We can learn at any time."],
["You watch a film online. What is it for?",["Health","Work","Shopping","Fun"],3,"We relax after school."],
["An app shows your heart data to a doctor. What is it for?",["Fun","Health","Music","Games"],1,"The doctor can help you faster."],
["You buy a shirt online. What do you need?",["A big shop","A car","The Internet","A printer"],2,"This is online shopping."]]);
const E3=quizSet("k3",[
["Cloud computing means we ___ software and machines on the Internet.",["break","buy","draw","rent"],3,"We pay for what we use."],
["Google Docs is ___.",["SaaS","IaaS","a sensor","a LAN"],0,"It is software. We use it online."],
["Your phone breaks. Your photos in the cloud are ___.",["wet","gone","safe","old"],2,"They are not only on your phone."],
["Why is the cloud cheap?",["It is always free.","We do not buy big machines.","It is very small.","It has no Internet."],1,"We rent. We do not buy."],
["You write at school. You write again at home. What helps you?",["The cloud","A long cable","A sensor","A printer"],0,"The file is online."]]);
const E4=quizSet("k4",[
["IoT things can send data ___.",["only at night","without people","only by post","only in school"],1,"They work without people."],
["Which part feels heat or light?",["A chair","A photo","A sensor","A song"],2,"It gives data to the network."],
["Which one is an IoT thing?",["A smart lamp","A wood table","A paper book","An old shoe"],0,"It is in a network."],
["A car has a card. The gate reads it and opens. The car does not ___.",["move","go","turn","stop"],3,"This is an electronic toll."],
["Do IoT things always need the Internet?",["Yes, always.","No. Bluetooth is also OK.","Yes, and a cable.","No. They need no network."],1,"They can talk in a small network, too."]]);
const NB={ // Nội dung học sinh ghi vở. t: tên bài, h: mục lớn, s: mục nhỏ, p: ý
"tu-khoa":[["t","Lesson 8. Computer networks in modern life"],["p","Key words: LAN, WAN, router, cloud computing, Internet of Things (IoT), SaaS, real-time system, sensor."]],
"lan":[["h","1. LAN and the Internet"],["p","LAN: a small network. It is in a home, a school or an office. One person or one group controls it."],["p","WAN: a wide area network. It connects many LANs. Example: the bank network for ATMs."],["p","The Internet: the largest WAN. It is for the whole world. Nobody owns it."],["p","A router connects a LAN and the Internet."],["p","An Internet service provider connects us to the Internet. Examples: Viettel, VNPT, FPT."]],
"vai-tro":[["h","2. The Internet helps us"],["p","Talk: we call and send messages. Example: Zalo."],["p","Learn: we watch lessons and learn words. Examples: YouTube, Duolingo."],["p","Have fun: we play games, listen to music and watch films."],["p","Stay healthy: we can see our health data in an app."]],
"dam-may":[["h","3. Cloud computing"],["s","a) What is it?"],["p","We rent software and machines on the Internet. We pay for what we use."],["p","Example: we keep photos in Google Photos. We do not buy a hard disk."]],
"loai":[["s","b) Three types"],["p","SaaS: rent software. Example: Google Docs."],["p","PaaS: rent tools to make apps. Example: Google Maps in a taxi app."],["p","IaaS: rent machines. Example: a game company rents big computers."],["s","c) Why is it good?"],["p","We can work at any time, in any place."],["p","It is cheaper. We do not buy big machines."],["p","Our data is safe. There are copies."]],
"iot":[["h","4. Internet of Things (IoT)"],["p","IoT: smart things in one network. They have sensors. They send data without people."],["p","Good points: they get a lot of data, work all day and work in dangerous places."],["p","Examples: a smart home, a smartwatch, an electronic toll."],["p","IoT things can use the Internet, or Bluetooth."],["p","A real-time system works at once. Example: a self-driving car."]],
"luyen-tap":[["h","Practice"],["p","Electronic toll: cars do not stop. It is fast and correct. There are fewer traffic jams."],["p","Facebook and YouTube are cloud services. We keep photos and videos there."]],
"tong-ket":[["h","Homework"],["p","1. Find one company in Vietnam with a cloud service."],["p","2. A bus sends its speed and place every 30 seconds. What can we know?"]]};
const nb=id=>note(NB[id]);
const box=(h,...t)=>`<div class="box"><h3>${h}</h3>${t.map(x=>bi(x)).join("")}</div>`;
// Mô phỏng: mỗi nút là một chuỗi bước sáng lần lượt
const WAYS=[["To the TV in this room",["My phone","Router: LAN port","The TV"],"It stays in the LAN."],["To Grandma in Huế",["My phone","Router: Internet port","Service provider","Grandma’s router","Grandma’s phone"],"It goes on the Internet."]];
const ROOM=[["Nobody is in the room",["The sensor sees nobody.","It sends data to the network.","The light turns off."]],["The room is very hot",["The sensor feels heat.","It sends data to the network.","The fan turns on."]],["Dad is at the door",["The camera sees Dad.","It sends data to the network.","The door opens."]]];

LESSONS["bai-8"]={title:"Lesson 8. Computer networks in modern life",sections:[
{id:"muc-tieu",nav:"Goals",min:0,c:"",html:`
<div class="stk"><h1>Computer networks in modern life</h1>${ph("Computer networks in modern life")}</div>
<div class="stk"><h3>After this lesson, you can:</h3><div class="three">
<div class="box">${bi("<b>Tell</b> a LAN from the Internet.")}</div>
<div class="box">${bi("<b>Say</b> how the Internet helps us.")}</div>
<div class="box">${bi("<b>Give</b> examples of the cloud and the Internet of Things.")}</div></div></div>
<div class="two" id="plan"></div>
<div class="tn"><p><b>Cách dùng trang này:</b> dạy lần lượt từ trên xuống. Mỗi bước có câu thầy cô nói (bấm loa để nghe mẫu), việc thầy cô làm và câu học sinh nên trả lời. Cuối mỗi phần là khung giấy kẻ, học sinh chép đúng những dòng trong khung đó. Khi bấm “Trình chiếu”, các dòng dành cho thầy cô tự ẩn đi.</p></div>`},

OPENING,

{id:"khoi-dong",nav:"Game",p:1,min:7,c:"blue",html:`
<div class="stk"><h2>Help the cat!</h2></div>
<div id="net8" class="gamebox"></div>
${say([["The cat needs your help. We have two teams."],["Listen to the cat. Look at the four pictures."],["Which picture can help? One, two, three, say it!"],["What did you do? You sent a photo. You kept a photo."],["Computers do this every day. They are in a network."]],"Mục đích: học sinh tự gặp bốn ý của bài (mạng LAN, Internet, đám mây, Internet vạn vật) trước khi học tên gọi. Cách chơi: bấm PLAY, có 4 chuyện. Mỗi chuyện mèo cần giúp một việc, có 4 hình để chọn. Cho cả đội nói to tên hình bằng tiếng Anh rồi mới bấm. Đúng được 1 điểm, sai thì đến lượt đội kia. Đáp án: bộ phát Wi-Fi, Internet, đám mây, bát ăn thông minh. Lời nhắc tiếng Việt tắt được bằng nút “Hướng dẫn”.")}`},

{id:"tu-khoa",nav:"Title and key words",p:1,min:4,c:"",html:`
<h2>Open your notebooks</h2>
${steps([
{k:"Ask",m:1,say:["The cat’s photo goes to the TV and to Grandma. How?"],act:"Dẫn từ trò chơi vào bài. Vẽ điện thoại, TV và nhà bà lên bảng, nối bằng các đường kẻ rồi viết chữ network.",ans:["It goes on a network."]},
introStep("computer networks"),
{k:"Speak",m:2,src:"Từ khóa và phiên âm theo tài liệu của Bộ, trang 50, 51",say:["Listen and repeat after me."],act:"Mỗi từ đọc mẫu hai lần, cả lớp đọc theo, rồi mời một em đọc câu ví dụ. LAN và WAN đọc liền thành một tiếng, IoT đọc từng chữ cái.",x:`<div class="words">${WORDS.map(word).join("")}</div>`}])}
${nb("tu-khoa")}`},

{id:"lan",nav:"1. LAN and the Internet",p:1,min:14,c:"yel",html:`
<h2>1. Is it a small network or a big network?</h2>
${steps([
{k:"Ask",m:2,say:["Look at our computer room. Can the computers share a file?","Can you see a website from the USA?"],act:"Câu đầu gợi ra mạng LAN, câu sau gợi ra Internet. Chỉ vào dây mạng hoặc bộ phát Wi-Fi thật trong phòng nếu có.",ans:["Yes, they can. They are in one room.","Yes, I can. I use the Internet."]},
{k:"Explain",m:4,say:["A LAN is a small network. One school or one family controls it.","A WAN connects many LANs. The Internet is the largest WAN.","A service provider connects us to the Internet."],act:"Kẻ bảng hai cột LAN và Internet, điền từng hàng cùng học sinh. Hỏi thêm: “Which service provider do you know?”. Mạng LAN là mạng cục bộ, WAN là mạng diện rộng (tài liệu của Bộ, trang 50), service provider là nhà cung cấp dịch vụ Internet.",x:`<table class="cmp"><thead><tr><th></th><th>${bi("LAN")}</th><th>${bi("The Internet")}</th></tr></thead><tbody>${[["Size","small: a home, a school, an office","very big: the whole world"],["Owner","one person or one group","nobody"],["How?","cables or Wi-Fi","routers and service providers"]].map(r=>`<tr><th>${bi(r[0])}</th><td>${bi(r[1])}</td><td>${bi(r[2])}</td></tr>`).join("")}</tbody></table>`,ans:["Viettel, VNPT and FPT."]},
{k:"Task",m:2,src:"Hoạt động 1 trong sách",say:["Where can we use the Internet?","How does a smartphone go online?"],act:"Đáp án theo sách: Internet có phạm vi toàn cầu, điện thoại kết nối được bằng cả Wi-Fi và mạng di động 3G, 4G, 5G.",ans:["In the whole world.","With Wi-Fi or mobile data."]},
{k:"Ask",m:3,src:"Câu hỏi về bộ định tuyến trong sách",say:["A router has LAN ports and an Internet port. Why?","Let’s send a photo. Watch the path."],act:"Bấm từng nút, các ô sáng lên theo đường đi. Chốt: gửi trong nhà thì dùng cổng LAN, gửi ra ngoài thì đi qua cổng Internet. Đây là câu hỏi về cổng LAN và cổng Internet của sách.",x:`<div class="row">${WAYS.map((w,i)=>`<button data-way="${i}">${w[0]}</button>`).join("")}</div><div id="way" aria-live="polite"></div>`,ans:["LAN port: for things at home.","Internet port: for things far away."]},
quickStep(E1,"Chiếu từng câu, cả lớp giơ A, B, C hoặc D cùng lúc. Bấm phương án nhiều em chọn nhất rồi hỏi “Why?”.")])}
${nb("lan")}`},

{id:"vai-tro",nav:"2. The Internet helps us",p:1,min:14,c:"",html:`
<h2>2. How does the Internet help us?</h2>
${steps([
{k:"Ask",m:2,say:["No Internet for one day! What can you not do?"],act:"Ghi nhanh các ý học sinh nói lên bảng, rồi xếp thành bốn nhóm: Talk, Learn, Fun, Health.",ans:["I cannot call my friends.","I cannot play games."]},
{k:"Explain",m:3,say:["The Internet helps us talk and learn.","It helps us have fun and stay healthy."],act:"Hai ý đầu là giao tiếp và giáo dục, hai ý sau ứng với hai câu hỏi cuối mục 2 trong sách.",x:`<div class="four">${box("Talk","We call Grandma on Zalo.")}${box("Learn","We watch lessons on YouTube.","We learn words on Duolingo.")}${box("Have fun","We play games, listen to music and watch films.")}${box("Stay healthy","We see our health data in an app.")}</div>`},
{k:"Task",m:6,src:"Câu hỏi 1 và 2 cuối mục 2 trong sách",say:["Four groups. One group, one word: talk, learn, fun, health.","Write three examples. You have three minutes."],act:"Ba phút làm nhóm, ba phút trình bày. Mỗi nhóm cử một em nói theo khung câu. Các nhóm khác hỏi thêm “Is it good or bad?”.",x:`<p class="big" style="font-size:26px">We use ___ to ___.</p>`,ans:["We use Zalo to call our family.","We use an app to see our steps."]},
quickStep(E2,"Hỏi thêm sau câu cuối: “What do you buy online?”.")])}
${nb("vai-tro")}`},

{id:"het-tiet-1",nav:"End of period 1",p:1,min:4,c:"yel",html:`
<h2>What did you learn today?</h2>
${steps([
{k:"Check",m:2,say:["Close your notebooks. What is a LAN?","Who owns the Internet?"],act:"Mời hai em chưa phát biểu trả lời.",ans:["A LAN is a small network.","Nobody owns it."]},
{k:"Homework",m:2,say:["At home, find your router. How many things use it?"],act:"Làm mẫu một câu. Nhắc học sinh không tự rút dây và không ghi lại mật khẩu Wi-Fi.",x:`<div class="box">${bi("Five things use our router: three phones, one TV and one laptop.")}</div>`}])}`},

{id:"dam-may",nav:"3a. The cloud",p:2,min:11,c:"blue",html:`
<h2>3a. What is the cloud?</h2>
${steps([
backStep("LAN and the Internet"),
{k:"Check",m:2,say:["Read your homework, please. How many things use your router?"],act:"Gọi hai em đọc. Hỏi lại: đó là mạng LAN hay Internet?",ans:["Five things. They are in our LAN."]},
{k:"Ask",m:3,src:"Hoạt động 2 trong sách",say:["Nam keeps photos on Dropbox. Miss Bình writes on Google Docs.","What do they rent?","Is renting better than buying? Why?"],act:"Hỏi theo cặp trong một phút. Trong sách bạn này tên là An, ở đây đổi thành Nam để khỏi nhầm với từ “an”. Chốt: bạn Nam thuê chỗ lưu trữ, cô Bình thuê phần mềm. Cả hai đều dùng tài nguyên qua Internet.",x:`<div class="two">${box("Nam","I keep my photos on Dropbox.")}${box("Miss Bình","I write lessons on Google Docs.")}</div>`,ans:["Nam rents a place for photos.","Miss Bình rents software.","Renting is cheaper. We can use it in any place."]},
{k:"Explain",m:3,say:["The cloud is not in the sky! It is many big computers far away.","Cloud computing: we rent software and machines on the Internet.","We pay for what we use."],act:"Nhắc lại chuyện con mèo: điện thoại rơi vào bát canh nhưng ảnh vẫn còn trên đám mây. Nói thêm: dịch vụ cho người dùng thông thường nhiều khi miễn phí.",x:`<div class="two">${box("Buy","A hard disk for photos: about one million đồng.","It can break.")}${box("Rent","Google Photos keeps our photos.","We need the Internet.")}</div>`},
{k:"Task",m:2,src:"Câu hỏi về dịch vụ đám mây trong sách",say:["Cloud or not cloud?"],act:"Theo đáp án tham khảo, báo điện tử không phải dịch vụ đám mây vì người đọc không lưu trữ hay quản lí dữ liệu trên đó, còn Gmail thì có.",x:`<div>${CLOUD.map(pick).join("")}</div>`}])}
${nb("dam-may")}`},

{id:"loai",nav:"3b, 3c. Types and good points",p:2,min:11,c:"",html:`
<h2>3b. What can we rent?</h2>
${steps([
{k:"Explain",m:4,say:["We can rent three things.","SaaS: rent software. PaaS: rent tools. IaaS: rent machines."],act:"Giải thích bằng chuyện bán bánh mì: mua ổ bánh làm sẵn, thuê bếp có đủ đồ nghề, hoặc chỉ thuê gian nhà và lò rồi tự lo phần còn lại.",x:`<div class="three">${box("SaaS: software","You buy a bánh mì. You eat it.","<b>Example:</b> Google Docs.")}${box("PaaS: tools","You rent a kitchen with tools. You make bánh mì.","<b>Example:</b> Google Maps for a taxi app.")}${box("IaaS: machines","You rent a room and an oven. You do all the work.","<b>Example:</b> a game company rents big computers.")}</div>`},
{k:"Task",m:2,say:["SaaS, PaaS or IaaS? Show one, two or three fingers."],act:"Một ngón là SaaS, hai ngón là PaaS, ba ngón là IaaS.",x:`<div>${RENT.map(pick).join("")}</div>`},
{k:"Explain",m:2,say:["Why is the cloud good? Here are three reasons."],act:"Mỗi ý hỏi học sinh một ví dụ của các em trước khi đọc phần giải thích.",x:`<div class="three">${box("Any time, any place","You write at school. You write again at home.")}${box("Cheaper","A small company does not buy big machines.")}${box("Safe","Your phone breaks. Your mail is still there.")}</div>`},
quickStep(E3,"Câu “gone” và “safe”: nhắc lại chuyện điện thoại rơi vào bát canh.")])}
${nb("loai")}`},

{id:"iot",nav:"4. Internet of Things",p:2,min:12,c:"yel",html:`
<h2>4. Can things talk?</h2>
${steps([
{k:"Ask",m:3,src:"Hoạt động 3 trong sách",say:["An old meter: a worker walks to every house and reads the number.","A smart meter sends the number. Which one is better? Why?"],act:"Nói về công tơ điện. Cho học sinh so sánh theo cặp. Chốt: đọc từ xa nên nhanh, chính xác, nhân viên không phải trèo cột điện.",ans:["The smart meter is better. It is fast and correct.","It is safe for the worker."]},
{k:"Explain",m:4,say:["The Internet of Things is a network of smart things.","They have sensors. They send data without people.","Look at a smart home. What happens?"],act:"Bấm từng nút, ba ô sáng lên theo thứ tự: cảm biến nhận biết, gửi dữ liệu, thiết bị hành động. Nói thêm ví dụ cảm biến trong lò phản ứng hạt nhân, nơi con người không thể vào.",x:`<div class="row">${ROOM.map((r,i)=>`<button data-room="${i}">${r[0]}</button>`).join("")}</div><div id="room" aria-live="polite"></div>
<div class="three">${box("A lot of data","Sensors work in many places.")}${box("All day","They do not sleep.")}${box("Dangerous places","People cannot go there. Sensors can.")}</div>`},
{k:"Ask",m:2,src:"Câu hỏi cuối mục 4 trong sách",say:["Do smart things always need the Internet?","A self-driving car sees a person. Can it wait?"],act:"Đáp án: không nhất thiết. Các thiết bị có thể kết nối bằng Bluetooth, ZigBee hoặc hồng ngoại trong một mạng nhỏ. Câu sau giới thiệu hệ thống thời gian thực (real-time system, tài liệu của Bộ, trang 51): hệ thống phải xử lí và trả lời ngay lập tức.",ans:["No. My watch talks to my phone with Bluetooth.","No. It must stop at once. It is a real-time system."]},
quickStep(E4,"Câu về trạm thu phí chuẩn bị cho phần luyện tập ngay sau đây.")])}
${nb("iot")}`},

{id:"luyen-tap",nav:"Practice",p:2,min:6,c:"",html:`
<div class="hd"><h2>Practice</h2><p class="m" id="score" aria-live="polite"></p></div>
${steps([
{k:"Task",m:3,src:"Luyện tập, câu 1 trong sách",say:["Old toll: every car stops and pays. Electronic toll: a gate reads a card on the car.","Why is it good? Tell your partner."],act:"Hỏi thêm: thẻ trên kính xe là phần nào của IoT, dữ liệu gì được gửi đi? Gọi hai cặp trả lời.",ans:["Cars do not stop. It is fast.","There are fewer traffic jams.","The numbers are correct."]},
{k:"Task",m:2,src:"Luyện tập, câu 2 trong sách",say:["Are Facebook and YouTube cloud services? Why?"],act:"Đáp án: có. Người dùng thông thường không phải trả tiền, còn bán hàng hay quảng cáo thì phải trả.",ans:["Yes. We keep photos and videos there."]},
{k:"Check",m:1,say:["Look at your score. Which question was hard?"],act:"Số ở góc trên tính cả 20 câu kiểm tra nhanh và hai bài phân loại. Quay lại những câu nhiều em làm sai và cho các em giải thích cho nhau.",ans:["Question 2 was hard. Can you help me?"]}])}
<div class="row"><button id="redo">Làm lại từ đầu</button></div>
${nb("luyen-tap")}`},

{id:"tong-ket",nav:"Homework",p:2,min:5,c:"yel",html:`
<h2>Before you go</h2>
${steps([
{k:"Check",m:2,say:["Say one sentence to your friend."],act:"Cho học sinh nói theo cặp, thầy cô nghe và sửa phát âm hai từ network, cloud.",x:`<div class="three">${["A LAN is ___. The Internet is ___.","In the cloud, we rent ___.","A smart ___ can ___."].map(t=>`<div class="box"><p class="big" style="font-size:24px">${t}</p></div>`).join("")}</div>`},
{k:"Homework",m:3,src:"Vận dụng, câu 1 và 2 trong sách",say:["Write the homework, please. Choose one question.","Great work today. See you next time!"],act:"Câu 1: ví dụ CMC Cloud. Câu 2: xe khách có thiết bị giám sát hành trình, từ tốc độ và vị trí có thể biết xe chạy quá tốc độ hoặc đi vào đường cấm.",ans:["1. CMC has a cloud service. It rents machines to other companies.","2. We can see: the bus is too fast, or it is on the wrong road."]}])}
${nb("tong-ket")}`},

sheet(8),

{id:"vo-ghi",nav:"Notebook",min:0,c:"",html:`
<h2>Your notebook for Lesson 8</h2>
<div class="tn"><p>Đây là toàn bộ phần ghi vở của cả bài, gộp từ các khung ở trên. Thầy cô dùng để kiểm tra vở hoặc cho học sinh nghỉ học chép bù.</p></div>
${note(Object.values(NB).flat())}`}
],
init(){
 $("#plan").innerHTML=plan("bai-8",1)+plan("bai-8",2);
 game(GAME8);
 // Đường đi của dữ liệu và ngôi nhà thông minh: các ô sáng lên lần lượt
 const T={};
 const play=(el,a,end)=>{clearInterval(T[el]);$(el).innerHTML=`<div class="path">${a.map(t=>`<div>${bi(t)}</div>`).join("")}</div>${end?`<div class="pend">${bi(`<b>${end}</b>`)}</div>`:""}`;let i=0;const go=()=>{const d=$$(el+" .path>div");if(!d.length)return clearInterval(T[el]);d.forEach((x,k)=>x.classList.toggle("on",k<=i));if(++i>=d.length)clearInterval(T[el])};go();T[el]=setInterval(go,900)};
 const pickBtn=(k,i)=>$$(`[data-${k}]`).forEach((b,j)=>b.setAttribute("aria-pressed",i==j));
 const way=i=>{pickBtn("way",i);play("#way",WAYS[i][1],WAYS[i][2])},room=i=>{pickBtn("room",i);play("#room",ROOM[i][1])};
 $$("[data-way]").forEach((b,i)=>b.onclick=()=>way(i));$$("[data-room]").forEach((b,i)=>b.onclick=()=>room(i));
 way(0);room(0);
 scoring([...E1,...E2,...E3,...E4,...CLOUD,...RENT].map(x=>x.id));
}};
}
