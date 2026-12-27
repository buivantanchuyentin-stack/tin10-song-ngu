// Trò khởi động Bài 31: "Number detective!" Tìm số nguyên tố, phân tích thừa số, giải phương trình.
const GAME31=boxGame({n:31,cov:2,goal:"Number detective!",title:"Number detective",lesson:"Practice writing simple programs",
aim:"Dùng Python để khám phá bí mật của các con số. Chơi xong, em biết hôm nay học bài gì.",
vi:"Em là thám tử số học. Bấm vào một trong bốn thẻ để người máy tìm ra đúng đáp án.",
jobs:[
{q:"A prime number has only two friends: 1 and itself. Find one!",a:"Which number is prime?",vi:"Số nguyên tố chỉ chia hết cho <b>1 và chính nó</b>. Người máy phải nói <b>True</b>.",prog:"n = ____\nC = 0\nfor k in range(1, n):\n    if n % k == 0:\n        C = C + 1\nprint(C == 1)",k:"b",
 o:[["a","9","9 is 3 times 3. It has another friend."],["b","7"],["c","1","1 is special. It is not prime."],["d","8","8 is 2 times 4. Too many friends."]],ok:"7 is prime! Only 1 and 7.",say:"A prime number is bigger than 1. It has only two divisors."},
{q:"Break 12 into prime numbers. Only primes, please!",a:"Which card is right?",vi:"Cả bốn thẻ đều bằng 12, nhưng chỉ một thẻ gồm <b>toàn số nguyên tố</b>.",prog:"print(____)",k:"d",
 o:[["a","2 * 6","6 is not prime. Break it again!"],["b","3 * 4","4 is not prime."],["c","1 * 12","1 and 12 are not prime."],["d","2 * 2 * 3"]],ok:"2, 2 and 3. All of them are prime!",say:"We call this prime factorization."},
{q:"Take 2 out of 12 again and again. Keep each 2 in my list!",a:"Which card is right?",vi:"Mỗi lần chia hết cho 2 thì ghi số 2 vào danh sách, rồi <b>chia n cho 2</b>.",v:"NT",shape:"shelf",want:["2","2"],prog:"n = 12\nk = 2\nNT = []\nwhile n % k == 0:\n    NT.append(k)\n    n = ____",k:"a",
 o:[["a","n // k"],["b","n + k","n goes up and up. It never stops!"],["c","n * k","24, 48, 96… Help!"],["d","k","n is always 2. It never stops!"]],ok:"12, 6, 3. We took 2 two times!",say:"Divide, keep the factor, then do it again."},
{q:"A riddle: 2 times x, plus 4, is 0. What is x?",a:"Which card finds x?",vi:"Phương trình bậc nhất <b>ax + b = 0</b> với a = 2, b = 4.",prog:"a = 2\nb = 4\nx = ____\nprint(x)",k:"c",
 o:[["a","b / a","2 times 2, plus 4, is 8. Not 0!"],["b","-a / b","Back to front!"],["c","-b / a"],["d","a + b","6? Try it: 12 plus 4 is 16."]],ok:"Minus 2! 2 times minus 2, plus 4, is 0.",say:"The answer is minus b divided by a."},
{q:"Now 0 times x, plus 5, is 0. No x can do it!",a:"Which condition is right?",vi:"Khi <b>a = 0</b> thì không được chia. Phải kiểm tra trước khi tính.",prog:'a = 0\nb = 5\nif ____:\n    print("No solution")\nelse:\n    print(-b / a)',k:"a",
 o:[["a","a == 0"],["b","a = 0","One equals sign? Use two to ask!"],["c","b == 0","b is 5. So we divide by 0. Ouch!"],["d","a > 0","a is not more than 0. We divide by 0. Ouch!"]],ok:"No solution. The robot is safe!",say:"Look at a first. Is it zero?"},
{q:"x² − 5x + 6 = 0. How many answers? Find the secret number!",a:"Which card is the discriminant?",vi:"Biệt thức <b>Δ = b² − 4ac</b>. Ở đây a = 1, b = −5, c = 6, kết quả là <b>1</b>.",prog:"a, b, c = 1, -5, 6\nd = ____\nprint(d)",k:"d",
 o:[["a","b - 4 * a * c","You forgot: b times b."],["b","b * b + 4 * a * c","49? It is minus, not plus."],["c","4 * a * c","24 is only one part."],["d","b * b - 4 * a * c"]],ok:"1! It is positive. So we have two answers: 2 and 3.",say:"Positive: two roots. Zero: one root. Negative: no root."}],
end:[["Only 1 and itself.","Prime number"],["12 is 2 × 2 × 3.","Prime factorization"],["2x + 4 = 0","Linear equation"],["Two answers: 2 and 3.","Root"],["The secret number.","Discriminant"]],
endVi:"Số nguyên tố, phân tích thừa số, giải phương trình: tất cả đều viết được bằng Python. Hôm nay ta học bài <b>Thực hành viết chương trình đơn giản</b>."});
