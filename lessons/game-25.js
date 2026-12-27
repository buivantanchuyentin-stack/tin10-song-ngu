// Trò khởi động Bài 25: "Cut and glue!" Xâu là dải giấy: split là kéo, join là hồ dán, find là kính lúp.
const GAME25=boxGame({n:25,goal:"Cut and glue!",title:"Cut and glue",lesson:"Some commands working with strings",
aim:"Chọn đúng lệnh để cắt, dán và tìm chữ trên dải giấy. Chơi xong, em biết hôm nay học bài gì.",
vi:"Mèo có những dải giấy ghi chữ. Em bấm vào một trong bốn thẻ để cắt rời, dán lại hoặc tìm chữ đúng như mèo muốn.",
jobs:[
{q:"My shopping paper is too long. Cut it into 3 words!",a:"Which line cuts the paper?",vi:"Cắt dải giấy <b>fish milk egg</b> thành ba mảnh, mỗi mảnh một từ.",v:"A",shape:"paper",want:["fish","milk","egg"],prog:'s = "fish milk egg"\nA = ____',k:"c",
 o:[["a","s.join()","Join is glue. I need scissors!"],["b","[s]","One big piece. Not cut!"],["c","s.split()"],["d","list(s)","Too small! Only letters."]],ok:"Cut, cut! Three words.",say:"Split cuts a string. We get a list."},
{q:"This paper has commas. Cut at the commas!",a:"Which line cuts the paper?",vi:"Các từ cách nhau bằng <b>dấu phẩy</b>. Phải nói cho kéo biết cắt ở đâu.",v:"A",shape:"paper",want:["cat","dog","cow"],prog:'s = "cat,dog,cow"\nA = ____',k:"a",
 o:[["a",'s.split(",")'],["b","s.split()","No spaces here! One big piece."],["c",'s.split("cat")',"Ouch! Do not cut me!"],["d",'s.split("-")',"There is no line here. Nothing is cut."]],ok:"Cat, dog, cow. Three friends!",say:"We tell split where to cut. This sign is the separator."},
{q:"Three words. Glue them! Put a space between them.",a:"Which card is right?",vi:"Dán ba mảnh thành một câu, <b>giữa hai từ có một dấu cách</b>.",prog:'A = ["I", "love", "fish"]\nprint(____)',k:"d",
 o:[["a",'"".join(A)',"Ilovefish? No spaces!"],["b","A.join()","The list has no glue."],["c",'"-".join(A)',"Lines? I want spaces."],["d",'" ".join(A)']],ok:"I love fish! What a good sentence.",say:"Join glues the words. The sign comes first."},
{q:"Where is the cat? Find the place!",a:"Which card is right?",vi:"Tìm xem từ <b>cat</b> bắt đầu ở ô số mấy. Màn hình phải hiện số <b>3</b>.",v:"s",shape:"paper",want:[..."my cat"],start:'s = "my cat"',prog:'s = "my cat"\nprint(____)',k:"b",
 o:[["a",'"cat" in s',"True. But where?"],["b",'s.find("cat")'],["c",'s.find("my")',"0 is the place of my. Find cat!"],["d","len(s)","6 is the length."]],ok:"Number 3! Count: m, y, space, cat.",say:"Find gives the place where the word starts."},
{q:"Now find a dog in my paper. There is no dog!",a:"What does the robot say?",vi:"Trong câu không có từ <b>dog</b>. Lệnh find sẽ trả lời số mấy?",v:"s",shape:"paper",want:[..."my cat"],start:'s = "my cat"',prog:'s = "my cat"\nprint(s.find("dog"))',k:"c",
 o:[["a","0","0 is the first place. The dog is not there!","Not 0!"],["b","Error","No, find does not stop the program.","No error!"],["c","-1"],["d","False","False is for the word in.","A number!"]],ok:"Minus 1! It means: not found.",say:"Not found? Find gives minus 1."},
{q:"Oh no! Too many spaces. One space only, please!",a:"Which card is right?",vi:"Câu có quá nhiều dấu cách. Cắt ra rồi dán lại, <b>mỗi chỗ chỉ một dấu cách</b>.",prog:'s = "my   cat    sleeps"\nprint(____)',k:"a",
 o:[["a",'" ".join(s.split())'],["b",'"".join(s.split())',"Now no spaces at all!"],["c","s.split()","This is a list. I want one sentence."],["d","s","Still too many spaces!"]],ok:"My cat sleeps. So clean!",say:"First split, then join. It is a good trick."}],
end:[["A small part of the paper.","Substring"],["Where is it?","Find method"],["Scissors: cut the paper.","Split method"],["Glue: one paper again.","Join method"],["Cut here!","Separator"]],
endVi:"Kéo là split, hồ dán là join, kính lúp là find. Hôm nay ta học <b>một số lệnh làm việc với xâu kí tự</b>."});
