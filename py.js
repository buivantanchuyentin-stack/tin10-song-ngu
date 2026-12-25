// Python thu nhỏ cho lớp học, đủ cho Bài 16 đến Bài 21: số, xâu, lôgic, biến, print, input, đổi kiểu, if, for, while, break. Kết quả và tên lỗi viết như Python 3.
// PY.shell(lệnh, env, gõ) chạy một lệnh ở dấu nhắc, env là Map giữ các biến; PY.file(văn bản, env, gõ) chạy cả tệp. gõ: những gì người dùng nhập cho input().
// Trả về {out: các dòng trên màn hình, err, line, type, quit, wait, turns}. wait có nghĩa là chương trình đang chờ nhập: gọi lại với thêm một giá trị trong gõ.
const PY=(()=>{
const bad=(k,m)=>{throw{py:k+": "+m}},syn=(m="invalid syntax")=>bad("SyntaxError",m);
const KEY=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
let at=1; // dòng đang đọc, để báo lỗi
const WORD=new Set("if elif else for in while and or not pass break continue".split(" "));
const lex=s=>{const t=[],ind=[0];let i=0,deep=0,head=1;at=1;const add=(...x)=>{x[2]=at;t.push(x)};
 const nl=()=>{if(t.length&&!["nl","de"].includes(t.at(-1)[0]))add("nl")};
 while(i<s.length){
  if(head&&!deep){let w=0;while(/[ \t\r]/.test(s[i]||"")){w=s[i]=="\t"?(w>>3)+1<<3:w+1;i++}head=0;
   if(i<s.length&&s[i]!="\n"&&s[i]!="#"){if(w>ind.at(-1)){ind.push(w);add("tab")}else while(w<ind.at(-1)){ind.pop();if(w>ind.at(-1))bad("IndentationError","unindent does not match any outer indentation level");add("de")}}
   continue}
  const c=s[i],r=s.slice(i,i+400);let m;
  if(c=="\n"){if(!deep){nl();head=1}at++;i++;continue}
  if(/[ \t\r]/.test(c)){i++;continue}
  if(c=="#"){while(i<s.length&&s[i]!="\n")i++;continue}
  if(c=='"'||c=="'"){const q=r.startsWith(c.repeat(3))?c.repeat(3):c;let j=i+q.length,v="";
   if(t.at(-1)?.[0]=="id"&&/^f$/i.test(t.at(-1)[1])&&s[i-1]!=" ")bad("Note","f-strings come later. Use print() with commas now.");
   for(;;){if(j>=s.length||q.length==1&&s[j]=="\n")syn(q.length==1?"unterminated string literal":"unterminated triple-quoted string literal");
    if(s.startsWith(q,j))break;
    if(s[j]=="\\"&&j+1<s.length){const e={n:"\n",t:"\t","\\":"\\","'":"'",'"':'"',"\n":""}[s[j+1]];v+=e??s.slice(j,j+2);j+=2}else v+=s[j++]}
   add("str",v);at+=s.slice(i,j).split("\n").length-1;i=j+q.length;continue}
  if(m=r.match(/^(\d+\.\d*|\.\d+|\d+(?=e[+-]?\d))(e[+-]?\d+)?/i)){add("num",{f:+m[0]});i+=m[0].length}
  else if(m=r.match(/^\d+/)){if(/^0\d/.test(m[0])&&+m[0])syn("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers");add("num",{i:BigInt(m[0])});i+=m[0].length}
  else if(m=r.match(/^[\p{L}_][\p{L}\p{N}_]*/u)){if(t.at(-1)?.[0]=="num"&&/[\d.]/.test(s[i-1]))syn("invalid decimal literal");add(WORD.has(m[0])?m[0]:"id",m[0]);i+=m[0].length}
  else if(m=r.match(/^((?:\*\*|\/\/|[-+*/%])=(?!=)|[=!<>]=|\*\*|\/\/|[-+*/%(),=&:;<>])/)){if(m[0]=="(")deep++;if(m[0]==")"&&--deep<0)syn("unmatched ')'");add(m[0]);i+=m[0].length}
  else if("[]{}.".includes(c))bad("Note",`the sign ${c} comes later.`);
  else{const ch=String.fromCodePoint(s.codePointAt(i));ch.codePointAt(0)>127?syn(`invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")})`):syn()}}
 if(deep)syn("'(' was never closed");nl();while(ind.length>1){ind.pop();add("de")}add("eof");return t};
// Cây lệnh: [loại, ...]
const parse=t=>{let i=0,loop=0;const pk=()=>t[i][0],eat=k=>pk()==k&&(i++,1),end=()=>["nl",";","=",")","eof",":"].includes(pk()),miss=(...a)=>{at=t[Math.min(i,t.length-1)][2]||at;syn(...a)};
 const list=()=>{const a=test();if(pk()!=",")return a;const g=[a];while(eat(","))if(!end())g.push(test());return["tup",g]};
 const test=()=>{let a=both();while(eat("or"))a=["or",a,both()];return a};
 const both=()=>{let a=not();while(eat("and"))a=["and",a,not()];return a};
 const not=()=>eat("not")?["not",not()]:comp();
 const comp=()=>{const a=and(),g=[];for(;;){let o=pk();if(o=="not"&&t[i+1][0]=="in"){i++;o="not in"}else if(!["==","!=","<",">","<=",">=","in"].includes(o))break;i++;g.push([o,and()])}return g.length?["cmp",a,g]:a};
 const and=()=>{let a=sum();while(eat("&"))a=["op","&",a,sum()];return a};
 const sum=()=>{let a=mul();while(pk()=="+"||pk()=="-"){const o=t[i++][0];a=["op",o,a,mul()]}return a};
 const mul=()=>{let a=un();while(["*","/","//","%"].includes(pk())){const o=t[i++][0];a=["op",o,a,un()]}return a};
 const un=()=>eat("-")?["neg",un()]:eat("+")?["pos",un()]:pow();
 const pow=()=>{const a=call();return eat("**")?["op","**",a,un()]:a};
 const call=()=>{let a=atom();while(eat("(")){const g=[],kw=[];while(!eat(")")){if(pk()=="id"&&t[i+1][0]=="="){const n=t[i][1];i+=2;kw.push([n,test()])}else{if(kw.length)miss("positional argument follows keyword argument");g.push(test())}if(!eat(",")&&pk()!=")")miss("invalid syntax. Perhaps you forgot a comma?")}a=["call",a,g,kw]}return a};
 const atom=()=>{const k=t[i++];if(k[0]=="num")return["val",k[1]];if(k[0]=="str"){let v=k[1];while(pk()=="str")v+=t[i++][1];return["val",{s:v}]}if(k[0]=="id"){if(KEY.has(k[1])){if(["True","False","None"].includes(k[1]))return["const",k[1]];i--;miss()}return["name",k[1]]}if(k[0]=="("){if(eat(")"))return["tup",[]];const a=list();if(!eat(")"))miss(["nl","eof"].includes(pk())?undefined:"invalid syntax. Perhaps you forgot a comma?");return a[0]=="tup"?a:["par",a]}i--;miss()};
 // Kiểm tra vế trái của dấu =
 const left=(a,q)=>{if(a[0]=="name")return a;if(a[0]=="par")return left(a[1],q);if(a[0]=="tup")return["tup",a[1].map(x=>left(x,1))];const k={val:"literal",const:a[1],call:"function call",cmp:"comparison"}[a[0]]||"expression";miss(`cannot assign to ${k}${q||a[0]=="const"||a[0]=="cmp"?"":" here. Maybe you meant '==' instead of '='?"}`)};
 const simple=()=>{const w=pk();
  if(w=="pass"||w=="break"||w=="continue"){if(!loop&&w!="pass")miss(w=="break"?"'break' outside loop":"'continue' not properly in loop");i++;return[w]}
  const a=list(),m=pk();
  if(/^(\*\*|\/\/|[-+*/%])=$/.test(m)){if(a[0]!="name")miss(`'${{val:"literal",tup:"tuple",call:"function call",const:a[1]}[a[0]]||"expression"}' is an illegal expression for augmented assignment`);i++;return["set",[a],["op",m.slice(0,-1),a,list()]]}
  if(m=="="){const g=[a];while(eat("="))g.push(list());const v=g.pop();return["set",g.map(x=>left(x)),v]}
  if(!["nl",";","eof"].includes(m))miss(a[0]=="name"&&a[1]=="print"?"Missing parentheses in call to 'print'. Did you mean print(...)?":undefined);
  return a};
 const line=g=>{do{if(pk()=="nl")break;const n=t[i][2],a=simple();a.line=n;g.push(a)}while(eat(";"));if(!eat("nl")&&pk()!="eof")miss()};
 const suite=(w,n)=>{if(!eat(":"))miss(pk()=="="?"invalid syntax. Maybe you meant '==' or ':=' instead of '='?":"expected ':'");const g=[];
  if(!eat("nl")){line(g);return g}
  if(!eat("tab")){at=t[i][2]||at;bad("IndentationError",`expected an indented block after '${w}' statement on line ${n}`)}
  while(!eat("de"))stmt(g);return g};
 const stmt=g=>{const w=pk(),n=t[i][2];let a;
  if(w=="tab"){at=n;bad("IndentationError","unexpected indent")}
  if(w=="if"){i++;a=["if",[[test(),suite("if",n)]],null];for(;;){const k=t[i][2];if(eat("elif"))a[1].push([test(),suite("elif",k)]);else if(eat("else")){a[2]=suite("else",k);break}else break}}
  else if(w=="while"){i++;const c=test();loop++;a=["while",c,suite("while",n)];loop--}
  else if(w=="for"){i++;const g=[];do{if(pk()!="id")miss();g.push(left(atom()))}while(eat(","));if(!eat("in"))miss();const v=list();loop++;a=["for",g.length>1?["tup",g]:g[0],v,suite("for",n)];loop--}
  else return line(g);
  a.line=n;g.push(a)};
 const all=[];while(pk()!="eof")if(!eat("nl"))stmt(all);return all};
const flt=x=>{if(!isFinite(x))return x>0?"inf":x<0?"-inf":"nan";const a=Math.abs(x);if(a&&(a>=1e16||a<1e-4)){const[m,e]=x.toExponential().split("e");return m+"e"+e[0]+e.slice(1).padStart(2,"0")}return Object.is(x,-0)?"-0.0":Number.isInteger(x)?x+".0":String(x)};
const type=v=>"i"in v?"int":"f"in v?"float":"s"in v?"str":"n"in v?"NoneType":"t"in v?"bool":"u"in v?"tuple":"r"in v?"range":"c"in v?"type":"builtin_function_or_method";
const str=v=>"i"in v?String(v.i):"f"in v?flt(v.f):"s"in v?v.s:"n"in v?"None":"t"in v?v.t:"c"in v?`<class '${v.c}'>`:"r"in v?`range(${v.r[0]}, ${v.r[1]}${v.r[2]==1?"":", "+v.r[2]})`:"u"in v?`(${v.u.map(repr).join(", ")}${v.u.length==1?",":""})`:`<built-in function ${v.b}>`;
const repr=v=>{if(!("s"in v))return str(v);const q=v.s.includes("'")&&!v.s.includes('"')?'"':"'";return q+v.s.replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/\t/g,"\\t").replaceAll(q,"\\"+q)+q};
const big=()=>bad("Note","this number is too big for this small box.");
const num=v=>"t"in v?{i:v.t=="True"?1n:0n}:v;
const op=(o,a,b)=>{a=num(a);b=num(b);const A=type(a),B=type(b);if(o=="&"&&A=="int"&&B=="int")return{i:a.i&b.i};if(A=="tuple"||B=="tuple")bad("Note","this small box uses numbers and text only.");const n=x=>x=="int"||x=="float";
 if(o=="+"&&A=="str"&&B=="str")return{s:a.s+b.s};
 if(o=="*"&&(A=="str"&&B=="int"||A=="int"&&B=="str")){const s=a.s??b.s,k=Number(a.i??b.i);if(k*s.length>5000)big();return{s:s.repeat(Math.max(0,k))}}
 if(o=="+"&&A=="str")bad("TypeError",`can only concatenate str (not "${B}") to str`);
 if(!n(A)||!n(B)||o=="&"){if(o=="*"&&(A=="str"||B=="str"))bad("TypeError",`can't multiply sequence by non-int of type '${A=="str"?B:A}'`);if(o=="%"&&A=="str")bad("TypeError","not all arguments converted during string formatting");bad("TypeError",`unsupported operand type(s) for ${o=="**"?"** or pow()":o}: '${A}' and '${B}'`)}
 const zero=()=>bad("ZeroDivisionError",A=="int"&&B=="int"?{"/":"division by zero","//":"integer division or modulo by zero","%":"integer modulo by zero"}[o]:{"/":"float division by zero","//":"float floor division by zero","%":"float modulo by zero"}[o]);
 if(A=="int"&&B=="int"&&o!="/"){const x=a.i,y=b.i;let r;
  if(o=="+")r=x+y;else if(o=="-")r=x-y;else if(o=="*")r=x*y;
  else if(o=="**"){if(y<0n){if(x==0n)bad("ZeroDivisionError","0.0 cannot be raised to a negative power");return{f:Number(x)**Number(y)}}if(y*BigInt(x.toString(2).length)>6000n)big();r=x**y}
  else{if(!y)zero();const m=((x%y)+y)%y;r=o=="%"?m:(x-m)/y}
  if(r.toString().length>2000)big();return{i:r}}
 const x=Number(a.i??a.f),y=Number(b.i??b.f);
 if("/%".includes(o[0])&&!y)zero();
 if(o=="**"){if(!x&&y<0)bad("ZeroDivisionError","0.0 cannot be raised to a negative power");const r=x**y;if(isNaN(r))big();if(!isFinite(r))bad("OverflowError","(34, 'Numerical result out of range')");return{f:r}}
 let m=x%y;if(m&&(m<0)!=(y<0))m+=y;
 return{f:o=="+"?x+y:o=="-"?x-y:o=="*"?x*y:o=="/"?x/y:o=="%"?m:Math.round((x-m)/y)}};
const yes=v=>"i"in v?v.i!=0n:"f"in v?v.f!=0:"s"in v?v.s!="":"t"in v?v.t=="True":"n"in v?false:"u"in v?v.u.length>0:"r"in v?items(v).length>0:true;
const B=x=>({t:x?"True":"False"});
const cmp=(o,a,b)=>{const A=num(a),C=num(b),x=A.i??A.f,y=C.i??C.f,n=x!=null&&y!=null;
 if(o=="in"||o=="not in"){let k;if("s"in b){if(!("s"in a))bad("TypeError",`'in <string>' requires string as left operand, not ${type(a)}`);k=b.s.includes(a.s)}else if("r"in b||"u"in b)k=items(b).some(z=>cmp("==",a,z));else bad("TypeError",`argument of type '${type(b)}' is not iterable`);return k==(o=="in")}
 if(o=="=="||o=="!="){const k=n?x==y:type(a)==type(b)&&str(a)===str(b);return k==(o=="==")}
 const p=n?x:a.s,q=n?y:b.s;if(!n&&!("s"in a&&"s"in b))bad("TypeError",`'${o}' not supported between instances of '${type(a)}' and '${type(b)}'`);
 return o=="<"?p<q:o==">"?p>q:o=="<="?p<=q:p>=q};
const whole=v=>{v=num(v);if(!("i"in v))bad("TypeError",`'${type(v)}' object cannot be interpreted as an integer`);return Number(v.i)};
const items=v=>{if("s"in v)return[...v.s].map(s=>({s}));if("u"in v)return v.u;if("r"in v){const[a,b,c]=v.r,g=[];if((b-a)/c>50000)big();for(let k=a;c>0?k<b:k>b;k+=c)g.push({i:BigInt(k)});return g}return bad("TypeError",`'${type(v)}' object is not iterable`)};
// Các hàm có sẵn
const need=(f,g,a,b=a)=>{if(g.length<a||g.length>b)bad("TypeError",`${f}() takes ${a==b?a:a+" to "+b} value${b==1?"":"s"}, not ${g.length}`)};
const FN={
 int(g){need("int",g,0,1);const v=num(g[0]||{i:0n});if("i"in v)return v;if("f"in v)return{i:BigInt(Math.trunc(v.f))};if("s"in v){if(!/^\s*[+-]?\d+(_\d+)*\s*$/.test(v.s))bad("ValueError",`invalid literal for int() with base 10: ${repr(v)}`);const x=v.s.replace(/[\s_+]/g,"");return{i:x[0]=="-"?-BigInt(x.slice(1)):BigInt(x)}}return bad("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${type(v)}'`)},
 float(g){need("float",g,0,1);const v=num(g[0]||{f:0});if("f"in v)return v;if("i"in v)return{f:Number(v.i)};if("s"in v){if(!/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v.s))bad("ValueError",`could not convert string to float: ${repr(v)}`);return{f:+v.s}}return bad("TypeError",`float() argument must be a string or a real number, not '${type(v)}'`)},
 str(g){need("str",g,0,1);return{s:g[0]?str(g[0]):""}},
 bool(g){need("bool",g,0,1);return B(g[0]&&yes(g[0]))},
 type(g){need("type",g,1);return{c:type(g[0])}},
 range(g){if(!g.length)bad("TypeError","range expected at least 1 argument, got 0");if(g.length>3)bad("TypeError",`range expected at most 3 arguments, got ${g.length}`);const n=g.map(whole);if(n[2]===0)bad("ValueError","range() arg 3 must not be zero");return{r:n.length==1?[0,n[0],1]:[n[0],n[1],n[2]??1]}},
 len(g){need("len",g,1);if(!["str","tuple","range"].includes(type(g[0])))bad("TypeError",`object of type '${type(g[0])}' has no len()`);return{i:BigInt(items(g[0]).length)}},
 abs(g){need("abs",g,1);const v=num(g[0]);if("i"in v)return{i:v.i<0n?-v.i:v.i};if("f"in v)return{f:Math.abs(v.f)};return bad("TypeError",`bad operand type for abs(): '${type(v)}'`)},
 round(g){need("round",g,1,2);const v=num(g[0]);if("i"in v)return v;if(!("f"in v))bad("TypeError",`type ${type(v)} doesn't define __round__ method`);if(g[1])return{f:+v.f.toFixed(Math.min(20,Math.max(0,whole(g[1]))))};let k=Math.floor(v.f);const d=v.f-k;if(d>.5||d==.5&&k%2)k++;return{i:BigInt(k)}},
 max(g){return pickOne("max",g,">")},min(g){return pickOne("min",g,"<")},
 chr(g){need("chr",g,1);const n=whole(g[0]);if(n<0||n>0x10ffff)bad("ValueError","chr() arg not in range(0x110000)");return{s:String.fromCodePoint(n)}},
 ord(g){need("ord",g,1);if(!("s"in g[0]))bad("TypeError",`ord() expected string of length 1, but ${type(g[0])} found`);const c=[...g[0].s];if(c.length!=1)bad("TypeError",`ord() expected a character, but string of length ${c.length} found`);return{i:BigInt(c[0].codePointAt(0))}}};
const pickOne=(f,g,o)=>{const a=g.length==1?items(g[0]):g;if(!a.length)bad("ValueError",`${f}() iterable argument is empty`);return a.reduce((x,y)=>cmp(o,y,x)?y:x)};
const CLASS=new Set("int float str bool type range".split(" "));
const say=(io,x)=>{io.txt+=x;if(io.txt.length>40000)stop()};
const stop=()=>bad("Stopped","this loop never ends. Look at the condition.");
const BRK={},CNT={};
// Cất giá trị vào tên biến; vế trái có nhiều tên thì chia lần lượt
const put=(x,v,io)=>{if(x[0]=="name"){io.env.set(x[1],v);return}
 const g=["tuple","str","range"].includes(type(v))?items(v):bad("TypeError",`cannot unpack non-iterable ${type(v)} object`),n=x[1].length;
 if(g.length<n)bad("ValueError",`not enough values to unpack (expected ${n}, got ${g.length})`);
 if(g.length>n)bad("ValueError",`too many values to unpack (expected ${n})`);
 x[1].forEach((y,i)=>put(y,g[i],io))};
const run=(a,io)=>{switch(a[0]){
 case"val":return a[1];
 case"par":return run(a[1],io);
 case"const":return a[1]=="None"?{n:1}:{t:a[1]};
 case"tup":return{u:a[1].map(x=>run(x,io))};
 case"set":{const v=run(a[2],io);a[1].forEach(x=>put(x,v,io));return null}
 case"name":if(io.env.has(a[1]))return io.env.get(a[1]);if(CLASS.has(a[1]))return{c:a[1]};if(["print","input","quit","exit"].includes(a[1])||a[1]in FN)return{b:a[1]};return bad("NameError",`name '${a[1]}' is not defined${{true:". Did you mean: 'True'?",false:". Did you mean: 'False'?",Print:". Did you mean: 'print'?",Input:". Did you mean: 'input'?",Int:". Did you mean: 'int'?",Float:". Did you mean: 'float'?",Range:". Did you mean: 'range'?"}[a[1]]||""}`);
 case"neg":case"pos":{const v=num(run(a[1],io)),g=a[0]=="neg"?-1:1;if("i"in v)return{i:v.i*BigInt(g)};if("f"in v)return{f:v.f*g};return bad("TypeError",`bad operand type for unary ${g<0?"-":"+"}: '${type(v)}'`)}
 case"op":{const x=run(a[2],io);return op(a[1],x,run(a[3],io))}
 case"or":{const x=run(a[1],io);return yes(x)?x:run(a[2],io)}
 case"and":{const x=run(a[1],io);return yes(x)?run(a[2],io):x}
 case"not":return B(!yes(run(a[1],io)));
 case"cmp":{let x=run(a[1],io);for(const[o,b]of a[2]){const y=run(b,io);if(!cmp(o,x,y))return B(0);x=y}return B(1)}
 case"pass":return null;
 case"break":throw BRK;
 case"continue":throw CNT;
 case"if":for(const[c,b]of a[1])if(yes(run(c,io)))return block(b,io);return a[2]?block(a[2],io):null;
 case"while":{while(yes(run(a[1],io)))if(turn(a[2],io))break;return null}
 case"for":{for(const v of items(run(a[2],io))){put(a[1],v,io);if(turn(a[3],io))break}return null}
 case"call":{const f=run(a[1],io);if(!f.b&&!f.c)bad("TypeError",`'${type(f)}' object is not callable`);const n=f.b||f.c,g=a[2].map(x=>run(x,io)),kw=Object.fromEntries((a[3]||[]).map(([k,x])=>[k,run(x,io)]));
  if(n=="print"){for(const k in kw){if(k!="sep"&&k!="end")bad("TypeError",`print() got an unexpected keyword argument '${k}'`);if(!("s"in kw[k])&&!("n"in kw[k]))bad("TypeError",`${k} must be None or a string, not ${type(kw[k])}`)}say(io,g.map(str).join(kw.sep?.s??" ")+(kw.end?.s??"\n"));io.type=null;return{n:1}}
  if(Object.keys(kw).length)bad("TypeError",`${n}() takes no keyword arguments`);
  if(n=="input"){if(g.length>1)bad("TypeError",`input expected at most 1 argument, got ${g.length}`);say(io,g[0]?str(g[0]):"");if(io.used>=io.typed.length){io.wait=1;throw io}const x=io.typed[io.used++];say(io,x+"\n");io.type=null;return{s:x}}
  if(FN[n])return FN[n](g);
  io.quit=1;throw io}}};
const block=(b,io)=>{for(const a of b){io.line=a.line;if(++io.n>200000)stop();const v=run(a,io);if(io.echo&&v&&!("n"in v)&&!["set","if","while","for"].includes(a[0])){io.type=type(v);say(io,(v.b=="quit"||v.b=="exit"?`Use ${v.b}() or Ctrl-Z plus Return to exit`:repr(v))+"\n")}}return null};
// Một lượt của vòng lặp; ghi lại giá trị các biến sau mỗi lượt để vẽ bảng theo dõi
const turn=(b,io)=>{let x=0;const pre=io.turns.length<60?new Map(io.env):0;if(++io.n>200000)stop();try{block(b,io)}catch(e){if(e===BRK)x=1;else if(e!==CNT)throw e}if(io.turns.length<60)io.turns.push({pre,env:new Map(io.env),txt:io.txt,brk:x});return x};
const go=(src,echo,env=new Map(),typed=[])=>{const io={txt:"",env,echo,typed,used:0,n:0,turns:[]};
 try{const a=parse(lex(src));block(a,io)}
 catch(e){if(e.py){io.err=e.py;if(/^(Syntax|Indent|Note)/.test(e.py)&&!io.line)io.line=at}else if(e!==io)throw e}
 io.out=io.txt.split("\n");if(io.out.at(-1)==""&&!io.wait)io.out.pop();
 return io};
return{shell:(s,env,typed)=>go(s.trim(),1,env,typed),file:(s,env,typed)=>go(s,0,env,typed),show:repr}})();
