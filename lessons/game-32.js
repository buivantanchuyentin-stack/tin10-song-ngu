// Trò khởi động Bài 32: "Find the treasure!" Sáu cánh cửa, mỗi cửa ôn một phần đã học từ Bài 17 đến Bài 28.
const GAME32=boxGame({n:32,cov:3,goal:"Find the treasure!",title:"Find the treasure",lesson:"Review of Python programming",
aim:"Mở sáu cánh cửa bằng những gì đã học về Python để tới kho báu. Chơi xong, em biết hôm nay học bài gì.",
vi:"Mỗi cánh cửa là một câu ôn tập: vào ra, if, for, danh sách, xâu, hàm. Em bấm vào một trong bốn thẻ để mở cửa.",
jobs:[
{q:"Door 1. I type 4. The robot must say 5!",a:"Which card opens the door?",vi:"Mèo gõ <b>4</b>. Muốn cộng thêm 1 thì phải đổi thành <b>số nguyên</b>.",typed:["4"],prog:"n = ____\nprint(n + 1)",k:"a",
 o:[["a",'int(input("n = "))'],["b",'input("n = ")',"This is text. Text plus 1 is an error."],["c",'float(input("n = "))',"5.0? I want 5."],["d",'int("n")',"The letter n is not a number."]],ok:"5! Door 1 is open.",say:"Input gives a string. Int makes an integer."},
{q:"Door 2. Open it when k is more than 10 and even!",a:"Which condition is right?",vi:"Hai điều kiện <b>cùng đúng</b> thì cửa mới mở.",prog:'k = 12\nif ____:\n    print("Open!")\nelse:\n    print("Closed")',k:"c",
 o:[["a","k > 10 and k % 2 == 1","This asks for an odd number."],["b","k < 10 or k % 2 == 1","12 is not small, and not odd."],["c","k > 10 and k % 2 == 0"],["d","not k > 10","Not? 12 is more than 10!"]],ok:"Open! 12 is a good key.",say:"With and, both parts must be true."},
{q:"Door 3. Jump on stones 2, 4, 6!",a:"Which card is right?",vi:"Người máy in <b>i * 2</b>. Vậy i phải là 1, 2, 3.",prog:"for i in ____:\n    print(i * 2)",k:"d",
 o:[["a","range(3)","It starts at 0. I fall into the water!"],["b","range(1, 3)","No stone 6. It stops too early."],["c","range(2, 7)","4, 6, 8… Too far!"],["d","range(1, 4)"]],ok:"2, 4, 6. We are over the water!",say:"It starts at 1. It stops before 4."},
{q:"Door 4. Put the gold at the end of my bag!",a:"Which line is right?",vi:"Thêm <b>gold</b> vào <b>cuối</b> danh sách.",v:"A",shape:"shelf",want:["map","key","gold"],start:'A = ["map", "key"]',prog:'A = ["map", "key"]\n____',k:"b",
 o:[["a",'A[2] = "gold"',"There is no place 2 yet."],["b",'A.append("gold")'],["c",'A = "gold"',"I lost my map and my key!"],["d",'A.insert(0, "gold")',"Gold is first. I want it at the end."]],ok:"Map, key, gold. My bag is heavy!",say:"Append adds an element at the end."},
{q:"Door 5. The way is N,E,S. Cut it into 3 steps!",a:"Which card is right?",vi:"Tách xâu tại <b>dấu phẩy</b> để được ba bước đi.",v:"A",shape:"paper",want:["N","E","S"],prog:'s = "N,E,S"\nA = ____',k:"a",
 o:[["a",'s.split(",")'],["b","s.split()","No spaces here. Only one piece!"],["c","list(s)","The commas are here, too. 5 pieces!"],["d",'s.find(",")',"1 is the place of the first comma."]],ok:"N, E, S. I know the way!",say:"Split cuts a string into a list."},
{q:"Door 6. Take the biggest stone: 3, 9 or 5?",a:"Which condition is right?",vi:"Hàm <b>big</b> trả ra số lớn nhất. Khi nào thì đổi <b>m</b>?",mach:["3, 9, 5","big"],prog:"def big(A):\n    m = A[0]\n    for x in A:\n        if ____:\n            m = x\n    return m\n\nprint(big([3, 9, 5]))",k:"c",
 o:[["a","x < m","3 is the smallest one."],["b","x == m","3 again. Nothing changes."],["c","x > m"],["d","x != m","5 is only the last one."]],ok:"9! The treasure is fish. A lot of fish!",say:"See a bigger number? Keep it in m."}],
end:[["If, for and while.","Control structure"],["A list, a string.","Data structure"],["Step by step to the answer.","Algorithm"],["Why is it right?","Logic"],["We learned it. We do it again.","Review"]],
endVi:"Sáu cánh cửa là sáu phần đã học: vào ra, rẽ nhánh, lặp, danh sách, xâu và hàm. Hôm nay ta học bài <b>Ôn tập lập trình Python</b>."});
