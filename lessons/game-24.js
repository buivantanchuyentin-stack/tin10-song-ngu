// Trò khởi động Bài 24: "Fix the letter necklace!" Xâu là chuỗi hạt, mỗi hạt một kí tự, số hạt bắt đầu từ 0.
const GAME24=boxGame({n:24,goal:"Fix the letter necklace!",title:"The letter necklace",lesson:"Strings",
aim:"Chọn đúng lệnh để đếm, tìm và đọc từng chữ trên chuỗi hạt. Chơi xong, em biết hôm nay học bài gì.",
vi:"Mỗi hạt là một chữ, số nhỏ bên dưới là số của hạt. Em bấm vào một trong bốn thẻ để làm đúng việc mèo nhờ.",
jobs:[
{q:"My necklace says KITTY. How many letters?",a:"Which card counts the letters?",vi:"Đếm xem chuỗi hạt có <b>mấy chữ</b>. Màn hình phải hiện số <b>5</b>.",v:"s",shape:"beads",want:[..."KITTY"],start:'s = "KITTY"',prog:'s = "KITTY"\nprint(____)',k:"d",
 o:[["a","s","KITTY. Yes, it is my name. But how many?"],["b","s[5]","There is no letter 5!"],["c","count(s)","The robot does not know this word."],["d","len(s)"]],ok:"Five letters: K, I, T, T, Y!",say:"The command len counts the letters."},
{q:"Show me the first letter!",a:"Which card is right?",vi:"Lấy hạt <b>đầu tiên</b>. Hạt này mang số mấy?",v:"s",shape:"beads",want:[..."KITTY"],start:'s = "KITTY"',prog:'s = "KITTY"\nprint(____)',k:"b",
 o:[["a","s[1]","This is I. I want K!"],["b","s[0]"],["c",'"s"',"S? This is not my letter."],["d","s[K]","The robot wants a number."]],ok:"K! The first one is number 0.",say:"A string is like a list. The first index is 0."},
{q:"Now show me the last letter: Y!",a:"Which card is right?",vi:"Có 5 hạt. Hạt <b>cuối cùng</b> mang số mấy?",v:"s",shape:"beads",want:[..."KITTY"],start:'s = "KITTY"',prog:'s = "KITTY"\nprint(____)',k:"a",
 o:[["a","s[len(s) - 1]"],["b","s[len(s)]","5? The last one is number 4!"],["c","s[3]","This is T. One more step!"],["d","s[0]","This is the first letter."]],ok:"Y! Five letters, and the last one is number 4.",say:"The last index is the length minus 1."},
{q:"I do not want CAT. I want HAT!",a:"Which line works?",vi:"Chuỗi hạt đã <b>dán chặt</b>, không thay được một hạt. Phải làm chuỗi mới!",v:"s",shape:"beads",want:[..."HAT"],start:'s = "CAT"',prog:'s = "CAT"\n____',k:"c",
 o:[["a",'s[0] = "H"',"Error! We cannot change one letter."],["b",'s.append("H")',"Append is for lists only!"],["c",'s = "HAT"'],["d",'s = "H"',"Only one letter left!"]],ok:"A new necklace: HAT!",say:"We cannot change one letter. We make a new string."},
{q:"I hide in this sentence! Can you find me?",a:"Which card says True?",vi:"Hỏi xem chữ <b>cat</b> có nằm trong câu của <b>s</b> hay không.",prog:'s = "a fat cat"\nprint(____)',k:"d",
 o:[["a",'s in "cat"',"The long one is not in the short one."],["b",'"Cat" in s',"Big C? In the sentence, c is small."],["c",'"dog" in s',"A dog? No, no, no!"],["d",'"cat" in s']],ok:"True! Here I am. Meow!",say:"In asks: is this word in the string?"},
{q:"Say my name slowly, letter by letter!",a:"Which line is right?",vi:"Người máy phải đọc <b>từng chữ</b> C, A, T, mỗi chữ một dòng.",v:"s",shape:"beads",want:[..."CAT"],start:'s = "CAT"',prog:'s = "CAT"\n____\n    print(ch)',k:"b",
 o:[["a","for ch in len(s):","The length is only one number: 3."],["b","for ch in s:"],["c","if ch in s:","The robot does not know ch."],["d","for s in ch:","Back to front! What is ch?"]],ok:"C, A, T. Cat! That is me.",say:"The loop visits each letter, from first to last."}],
end:[["The whole necklace.","String"],["One letter.","Character"],["The number of the letter.","Index"],["We cannot change one letter.","Immutable"],["Letter by letter.","Traversal"]],
endVi:"Chuỗi hạt gồm nhiều chữ, đánh số từ 0 và không đổi được từng chữ. Trong Python, đó là <b>xâu kí tự (string)</b>. Hôm nay ta học bài này."});
