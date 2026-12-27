// Python thu nhỏ cho lớp học, đủ cho Bài 16 đến Bài 32: số, xâu, lôgic, biến, print, input, đổi kiểu, if, for, while, break, danh sách, lệnh của xâu và danh sách, hàm, global. Kết quả và tên lỗi viết như Python 3.
// PY.copy(env) chép các biến, kể cả danh sách, để chạy thử mà không đổi bản gốc.
// PY.shell(lệnh, env, gõ) chạy một lệnh ở dấu nhắc, env là Map giữ các biến; PY.file(văn bản, env, gõ) chạy cả tệp. gõ: những gì người dùng nhập cho input().
// Trả về {out: các dòng trên màn hình, err, line, type, quit, wait, turns}. wait có nghĩa là chương trình đang chờ nhập: gọi lại với thêm một giá trị trong gõ.
const PY=(()=>{
const bad=(k,m)=>{throw{py:k+": "+m}},syn=(m="invalid syntax")=>bad("SyntaxError",m);
const KEY=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
let at=1; // dòng đang đọc, để báo lỗi
const WORD=new Set("if elif else for in while and or not pass break continue def return global del".split(" "));
const lex=s=>{const t=[],ind=[0],open=[];let i=0,head=1;at=1;const add=(...x)=>{x[2]=at;t.push(x)};
 const nl=()=>{if(t.length&&!["nl","de"].includes(t.at(-1)[0]))add("nl")};
 while(i<s.length){
  if(head&&!open.length){let w=0;while(/[ \t\r]/.test(s[i]||"")){w=s[i]=="\t"?(w>>3)+1<<3:w+1;i++}head=0;
   if(i<s.length&&s[i]!="\n"&&s[i]!="#"){if(w>ind.at(-1)){ind.push(w);add("tab")}else while(w<ind.at(-1)){ind.pop();if(w>ind.at(-1))bad("IndentationError","unindent does not match any outer indentation level");add("de")}}
   continue}
  const c=s[i],r=s.slice(i,i+400);let m;
  if(c=="\n"){if(!open.length){nl();head=1}at++;i++;continue}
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
  else if(m=r.match(/^((?:\*\*|\/\/|[-+*/%])=(?!=)|[=!<>]=|\*\*|\/\/|[-+*/%(),=&:;<>[\].])/)){const k=m[0];if(k=="("||k=="[")open.push(k);if(k==")"||k=="]"){const o=open.pop();if(!o)syn(`unmatched '${k}'`);if((o=="(")!=(k==")"))syn(`closing parenthesis '${k}' does not match opening parenthesis '${o}'`)}add(k);i+=k.length}
  else if("{}".includes(c))bad("Note",`the sign ${c} comes later.`);
  else{const ch=String.fromCodePoint(s.codePointAt(i));ch.codePointAt(0)>127?syn(`invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")})`):syn()}}
 if(open.length)syn(`'${open.at(-1)}' was never closed`);nl();while(ind.length>1){ind.pop();add("de")}add("eof");return t};
// Tìm các tên được gán trong thân hàm: đó là biến cục bộ, trừ tên có khai báo global
const scan=(b,glo,loc)=>{const nm=x=>{if(x[0]=="name")loc.add(x[1]);else if(x[0]=="tup")x[1].forEach(nm)};for(const a of b){if(a[0]=="set")a[1].forEach(nm);else if(a[0]=="global")a[1].forEach(x=>glo.add(x));else if(a[0]=="def")loc.add(a[1]);else if(a[0]=="for"){nm(a[1]);scan(a[3],glo,loc)}else if(a[0]=="while")scan(a[2],glo,loc);else if(a[0]=="if"){a[1].forEach(x=>scan(x[1],glo,loc));if(a[2])scan(a[2],glo,loc)}}};
// Cây lệnh: [loại, ...]
const parse=t=>{let i=0,loop=0,fun=0;const pk=()=>t[i][0],eat=k=>pk()==k&&(i++,1),end=()=>["nl",";","=",")","]","eof",":"].includes(pk()),miss=(...a)=>{at=t[Math.min(i,t.length-1)][2]||at;syn(...a)};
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
 const slice=()=>{const one=()=>[":","]"].includes(pk())?null:test(),a=one();if(!eat(":"))return a||miss();const b=one(),c=eat(":")?one():null;return["slice",a,b,c]};
 const call=()=>{let a=atom();for(;;){
  if(eat("[")){const k=slice();if(!eat("]"))miss("invalid syntax. Perhaps you forgot a comma?");a=["idx",a,k];continue}
  if(eat(".")){if(pk()!="id")miss();a=["attr",a,t[i++][1]];continue}
  if(!eat("("))break;const g=[],kw=[];while(!eat(")")){if(pk()=="id"&&t[i+1][0]=="="){const n=t[i][1];i+=2;kw.push([n,test()])}else{if(kw.length)miss("positional argument follows keyword argument");g.push(test())}if(!eat(",")&&pk()!=")")miss("invalid syntax. Perhaps you forgot a comma?")}a=["call",a,g,kw]}return a};
 const target=()=>{const g=[];do{if(pk()!="id")miss();g.push(left(atom()))}while(eat(","));if(!eat("in"))miss();return g.length>1?["tup",g]:g[0]};
 const atom=()=>{const k=t[i++];if(k[0]=="num")return["val",k[1]];if(k[0]=="str"){let v=k[1];while(pk()=="str")v+=t[i++][1];return["val",{s:v}]}if(k[0]=="id"){if(KEY.has(k[1])){if(["True","False","None"].includes(k[1]))return["const",k[1]];if(["import","from","try","class","lambda","with","raise"].includes(k[1])&&pk()!="=")bad("Note",`the word ${k[1]} is not in this small box.`);i--;miss()}return["name",k[1]]}if(k[0]=="["){const g=[];while(!eat("]")){g.push(test());if(g.length==1&&eat("for")){const x=target(),v=both(),c=[];while(eat("if"))c.push(both());if(!eat("]"))miss();return["comp",g[0],x,v,c]}if(!eat(",")&&pk()!="]")miss("invalid syntax. Perhaps you forgot a comma?")}return["list",g]}
  if(k[0]=="("){if(eat(")"))return["tup",[]];const a=list();if(!eat(")"))miss(["nl","eof"].includes(pk())?undefined:"invalid syntax. Perhaps you forgot a comma?");return a[0]=="tup"?a:["par",a]}i--;miss()};
 // Kiểm tra vế trái của dấu =
 const left=(a,q)=>{if(a[0]=="name"||a[0]=="idx")return a;if(a[0]=="list")return["tup",a[1].map(x=>left(x,1))];if(a[0]=="par")return left(a[1],q);if(a[0]=="tup")return["tup",a[1].map(x=>left(x,1))];const k={val:"literal",const:a[1],call:"function call",cmp:"comparison"}[a[0]]||"expression";miss(`cannot assign to ${k}${q||a[0]=="const"||a[0]=="cmp"?"":" here. Maybe you meant '==' instead of '='?"}`)};
 const simple=()=>{const w=pk();
  if(w=="pass"||w=="break"||w=="continue"){if(!loop&&w!="pass")miss(w=="break"?"'break' outside loop":"'continue' not properly in loop");i++;return[w]}
  if(w=="return"){if(!fun)miss("'return' outside function");i++;return["return",["nl",";","eof"].includes(pk())?null:list()]}
  if(w=="global"){i++;const g=[];do{if(pk()!="id")miss();g.push(t[i++][1])}while(eat(","));return["global",g]}
  if(w=="del"){i++;const g=list();return["del",g[0]=="tup"?g[1]:[g[0]=="par"?g[1]:g]]}
  const a=list(),m=pk();
  if(/^(\*\*|\/\/|[-+*/%])=$/.test(m)){if(a[0]!="name"&&a[0]!="idx")miss(`'${{val:"literal",tup:"tuple",call:"function call",const:a[1]}[a[0]]||"expression"}' is an illegal expression for augmented assignment`);i++;return["set",[a],[m=="+="?"iadd":"op",m.slice(0,-1),a,list()]]}
  if(m=="="){const g=[a];while(eat("="))g.push(list());const v=g.pop();return["set",g.map(x=>left(x)),v]}
  if(!["nl",";","eof"].includes(m))miss(a[0]=="name"&&a[1]=="print"?"Missing parentheses in call to 'print'. Did you mean print(...)?":undefined);
  return a};
 const line=g=>{do{if(pk()=="nl")break;const n=t[i][2],a=simple();a.line=n;g.push(a)}while(eat(";"));if(!eat("nl")&&pk()!="eof")miss()};
 const suite=(w,n)=>{if(!eat(":"))miss(pk()=="="?"invalid syntax. Maybe you meant '==' or ':=' instead of '='?":"expected ':'");const g=[];
  if(!eat("nl")){line(g);return g}
  if(!eat("tab")){at=t[i][2]||at;bad("IndentationError",`expected an indented block after ${w[0]=="f"&&w!="for"?w:`'${w}' statement`} on line ${n}`)}
  while(!eat("de"))stmt(g);return g};
 const stmt=g=>{const w=pk(),n=t[i][2];let a;
  if(w=="tab"){at=n;bad("IndentationError","unexpected indent")}
  if(w=="if"){i++;a=["if",[[test(),suite("if",n)]],null];for(;;){const k=t[i][2];if(eat("elif"))a[1].push([test(),suite("elif",k)]);else if(eat("else")){a[2]=suite("else",k);break}else break}}
  else if(w=="while"){i++;const c=test();loop++;a=["while",c,suite("while",n)];loop--}
  else if(w=="for"){i++;const g=target(),v=list();loop++;a=["for",g,v,suite("for",n)];loop--}
  else if(w=="def"){i++;if(pk()!="id"||KEY.has(t[i][1]))miss();const name=t[i++][1],g=[];if(!eat("("))miss("expected '('");while(!eat(")")){if(pk()!="id"||KEY.has(t[i][1]))miss();const x=t[i++][1];if(g.some(y=>y[0]==x))miss(`duplicate argument '${x}' in function definition`);g.push([x,eat("=")?test():null]);if(!eat(",")&&pk()!=")")miss()}
   const was=loop;loop=0;fun++;const b=suite("function definition",n);fun--;loop=was;const glo=new Set(),loc=new Set(g.map(x=>x[0]));scan(b,glo,loc);glo.forEach(x=>loc.delete(x));a=["def",name,g,b,glo,loc]}
  else return line(g);
  a.line=n;g.push(a)};
 const all=[];while(pk()!="eof")if(!eat("nl"))stmt(all);return all};
const flt=x=>{if(!isFinite(x))return x>0?"inf":x<0?"-inf":"nan";const a=Math.abs(x);if(a&&(a>=1e16||a<1e-4)){const[m,e]=x.toExponential().split("e");return m+"e"+e[0]+e.slice(1).padStart(2,"0")}return Object.is(x,-0)?"-0.0":Number.isInteger(x)?x+".0":String(x)};
const type=v=>"i"in v?"int":"f"in v?"float":"s"in v?"str":"n"in v?"NoneType":"t"in v?"bool":"u"in v?"tuple":"r"in v?"range":"l"in v?"list":"d"in v?"function":"c"in v?"type":"builtin_function_or_method";
const str=v=>"i"in v?String(v.i):"f"in v?flt(v.f):"s"in v?v.s:"n"in v?"None":"t"in v?v.t:"c"in v?`<class '${v.c}'>`:"r"in v?`range(${v.r[0]}, ${v.r[1]}${v.r[2]==1?"":", "+v.r[2]})`:"u"in v?`(${v.u.map(repr).join(", ")}${v.u.length==1?",":""})`:"l"in v?`[${v.l.map(repr).join(", ")}]`:"d"in v?`<function ${v.d.name}>`:v.self?`<built-in method ${v.b} of ${type(v.self)} object>`:`<built-in function ${v.b}>`;
const repr=v=>{if(!("s"in v))return str(v);const q=v.s.includes("'")&&!v.s.includes('"')?'"':"'";return q+v.s.replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/\t/g,"\\t").replaceAll(q,"\\"+q)+q};
const big=()=>bad("Note","this number is too big for this small box.");
const num=v=>"t"in v?{i:v.t=="True"?1n:0n}:v;
const op=(o,a,b)=>{a=num(a);b=num(b);const A=type(a),B=type(b);if(o=="&"&&A=="int"&&B=="int")return{i:a.i&b.i};if(A=="tuple"||B=="tuple")bad("Note","this small box uses numbers and text only.");const n=x=>x=="int"||x=="float";
 if(o=="+"&&A=="list"){if(B!="list")bad("TypeError",`can only concatenate list (not "${B}") to list`);return{l:[...a.l,...b.l]}}
 if(o=="*"&&(A=="list"&&B=="int"||A=="int"&&B=="list")){const g=a.l||b.l,k=Math.max(0,Number(a.i??b.i));if(k*g.length>20000)big();return{l:Array.from({length:k},()=>g).flat()}}
 if(o=="+"&&A=="str"&&B=="str")return{s:a.s+b.s};
 if(o=="*"&&(A=="str"&&B=="int"||A=="int"&&B=="str")){const s=a.s??b.s,k=Number(a.i??b.i);if(k*s.length>5000)big();return{s:s.repeat(Math.max(0,k))}}
 if(o=="+"&&A=="str")bad("TypeError",`can only concatenate str (not "${B}") to str`);
 if(!n(A)||!n(B)||o=="&"){if(o=="*"&&[A,B].some(x=>x=="str"||x=="list"))bad("TypeError",`can't multiply sequence by non-int of type '${A=="str"||A=="list"?B:A}'`);if(o=="%"&&A=="str")bad("TypeError","not all arguments converted during string formatting");bad("TypeError",`unsupported operand type(s) for ${o=="**"?"** or pow()":o}: '${A}' and '${B}'`)}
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
const yes=v=>"i"in v?v.i!=0n:"f"in v?v.f!=0:"s"in v?v.s!="":"t"in v?v.t=="True":"n"in v?false:"u"in v?v.u.length>0:"r"in v||"l"in v?items(v).length>0:true;
const B=x=>({t:x?"True":"False"});
const same=(a,b)=>{const k=a.l?"l":a.u?"u":0;if(k&&b[k])return a[k].length==b[k].length&&a[k].every((x,i)=>same(x,b[k][i]));const A=num(a),C=num(b),x=A.i??A.f,y=C.i??C.f;return x!=null&&y!=null?x==y:type(a)==type(b)&&str(a)===str(b)};
const cmp=(o,a,b)=>{const A=num(a),C=num(b),x=A.i??A.f,y=C.i??C.f,n=x!=null&&y!=null;
 if(o=="in"||o=="not in"){let k;if("s"in b){if(!("s"in a))bad("TypeError",`'in <string>' requires string as left operand, not ${type(a)}`);k=b.s.includes(a.s)}else if("r"in b||"u"in b||"l"in b)k=items(b).some(z=>cmp("==",a,z));else bad("TypeError",`argument of type '${type(b)}' is not iterable`);return k==(o=="in")}
 if(o=="=="||o=="!="){return same(a,b)==(o=="==")}
 if(a.l&&b.l){for(let i=0;i<Math.min(a.l.length,b.l.length);i++)if(!same(a.l[i],b.l[i]))return cmp(o,a.l[i],b.l[i]);a={i:BigInt(a.l.length)};b={i:BigInt(b.l.length)};return cmp(o,a,b)}
 const p=n?x:a.s,q=n?y:b.s;if(!n&&!("s"in a&&"s"in b))bad("TypeError",`'${o}' not supported between instances of '${type(a)}' and '${type(b)}'`);
 return o=="<"?p<q:o==">"?p>q:o=="<="?p<=q:p>=q};
const whole=v=>{v=num(v);if(!("i"in v))bad("TypeError",`'${type(v)}' object cannot be interpreted as an integer`);return Number(v.i)};
const items=v=>{if("s"in v)return[...v.s].map(s=>({s}));if("u"in v)return v.u;if("l"in v)return v.l;if("r"in v){const[a,b,c]=v.r,g=[];if((b-a)/c>50000)big();for(let k=a;c>0?k<b:k>b;k+=c)g.push({i:BigInt(k)});return g}return bad("TypeError",`'${type(v)}' object is not iterable`)};
// Các hàm có sẵn
const need=(f,g,a,b=a)=>{if(g.length<a||g.length>b)bad("TypeError",`${f}() takes ${a==b?a:a+" to "+b} value${b==1?"":"s"}, not ${g.length}`)};
const FN={
 int(g){need("int",g,0,1);const v=num(g[0]||{i:0n});if("i"in v)return v;if("f"in v)return{i:BigInt(Math.trunc(v.f))};if("s"in v){if(!/^\s*[+-]?\d+(_\d+)*\s*$/.test(v.s))bad("ValueError",`invalid literal for int() with base 10: ${repr(v)}`);const x=v.s.replace(/[\s_+]/g,"");return{i:x[0]=="-"?-BigInt(x.slice(1)):BigInt(x)}}return bad("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${type(v)}'`)},
 float(g){need("float",g,0,1);const v=num(g[0]||{f:0});if("f"in v)return v;if("i"in v)return{f:Number(v.i)};if("s"in v){if(!/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v.s))bad("ValueError",`could not convert string to float: ${repr(v)}`);return{f:+v.s}}return bad("TypeError",`float() argument must be a string or a real number, not '${type(v)}'`)},
 str(g){need("str",g,0,1);return{s:g[0]?str(g[0]):""}},
 bool(g){need("bool",g,0,1);return B(g[0]&&yes(g[0]))},
 type(g){need("type",g,1);return{c:type(g[0])}},
 range(g){if(!g.length)bad("TypeError","range expected at least 1 argument, got 0");if(g.length>3)bad("TypeError",`range expected at most 3 arguments, got ${g.length}`);const n=g.map(whole);if(n[2]===0)bad("ValueError","range() arg 3 must not be zero");return{r:n.length==1?[0,n[0],1]:[n[0],n[1],n[2]??1]}},
 len(g){need("len",g,1);if(!["str","tuple","range","list"].includes(type(g[0])))bad("TypeError",`object of type '${type(g[0])}' has no len()`);return{i:BigInt(items(g[0]).length)}},
 abs(g){need("abs",g,1);const v=num(g[0]);if("i"in v)return{i:v.i<0n?-v.i:v.i};if("f"in v)return{f:Math.abs(v.f)};return bad("TypeError",`bad operand type for abs(): '${type(v)}'`)},
 round(g){need("round",g,1,2);const v=num(g[0]);if("i"in v)return v;if(!("f"in v))bad("TypeError",`type ${type(v)} doesn't define __round__ method`);if(g[1])return{f:+v.f.toFixed(Math.min(20,Math.max(0,whole(g[1]))))};let k=Math.floor(v.f);const d=v.f-k;if(d>.5||d==.5&&k%2)k++;return{i:BigInt(k)}},
 list(g){need("list",g,0,1);return{l:g[0]?[...items(g[0])]:[]}},
 sum(g){need("sum",g,1);return items(g[0]).reduce((a,x)=>op("+",a,x),{i:0n})},
 sorted(g,kw){need("sorted",g,1);return{l:order(items(g[0]),kw)}},
 divmod(g){need("divmod",g,2);return{u:[op("//",...g),op("%",...g)]}},
 max(g){return pickOne("max",g,">")},min(g){return pickOne("min",g,"<")},
 chr(g){need("chr",g,1);const n=whole(g[0]);if(n<0||n>0x10ffff)bad("ValueError","chr() arg not in range(0x110000)");return{s:String.fromCodePoint(n)}},
 ord(g){need("ord",g,1);if(!("s"in g[0]))bad("TypeError",`ord() expected string of length 1, but ${type(g[0])} found`);const c=[...g[0].s];if(c.length!=1)bad("TypeError",`ord() expected a character, but string of length ${c.length} found`);return{i:BigInt(c[0].codePointAt(0))}}};
const pickOne=(f,g,o)=>{const a=g.length==1?items(g[0]):g;if(!a.length)bad("ValueError",`${f}() iterable argument is empty`);return a.reduce((x,y)=>cmp(o,y,x)?y:x)};
// Lệnh của danh sách và của xâu. v là danh sách hoặc xâu, g là các đối số
const order=(g,kw)=>{const a=[...g].sort((x,y)=>cmp("<",x,y)?-1:cmp("<",y,x)?1:0);return kw.reverse&&yes(kw.reverse)?a.reverse():a};
const cut=(a,k)=>{const n=a.length,st=k[2]?whole(k[2]):1;if(!st)bad("ValueError","slice step cannot be zero");const lo=st>0?0:-1,hi=st>0?n:n-1,at=(x,d)=>{if(!x||"n"in x)return d;let i=whole(x);if(i<0)i+=n;return Math.max(lo,Math.min(hi,i))},g=[];for(let i=at(k[0],st>0?0:n-1),e=at(k[1],st>0?n:-1);st>0?i<e:i>e;i+=st)g.push(a[i]);return g};
const place=(v,k,m)=>{const t=type(v),x=num(k);if(!("i"in x))bad("TypeError",t=="str"?`string indices must be integers, not '${type(k)}'`:`${t} indices must be integers or slices, not ${type(k)}`);const n=items(v).length;let i=Number(x.i);if(i<0)i+=n;if(i<0||i>=n)bad("IndexError",m||(t=="str"?"string":t=="range"?"range object":t)+" index out of range");return i};
const text=(f,v)=>"s"in v?v.s:bad("TypeError",`${f} must be str, not ${type(v)}`);
const seek=(v,g)=>{const a=[...v.s],b=[...text("argument",g[0])],[lo,hi]=[g[1]?whole(g[1]):0,g[2]?whole(g[2]):a.length].map(i=>Math.max(0,i<0?i+a.length:i));for(let i=lo;i+b.length<=Math.min(hi,a.length);i++)if(b.every((c,j)=>c==a[i+j]))return i;return-1};
const up=(s,re)=>s.toLowerCase().replace(re,c=>c.toUpperCase()),NONE={n:1},I=n=>({i:BigInt(n)});
const LIST={
 append:[1,1,(v,g)=>{v.l.push(g[0]);return NONE}],
 insert:[2,2,(v,g)=>{let k=whole(g[0]);if(k<0)k=Math.max(0,k+v.l.length);v.l.splice(k,0,g[1]);return NONE}],
 remove:[1,1,(v,g)=>{const k=v.l.findIndex(x=>same(x,g[0]));if(k<0)bad("ValueError","list.remove(x): x not in list");v.l.splice(k,1);return NONE}],
 clear:[0,0,v=>{v.l.length=0;return NONE}],
 index:[1,1,(v,g)=>{const k=v.l.findIndex(x=>same(x,g[0]));return k<0?bad("ValueError",`${repr(g[0])} is not in list`):I(k)}],
 count:[1,1,(v,g)=>I(v.l.filter(x=>same(x,g[0])).length)],
 sort:[0,0,(v,g,kw)=>{v.l.splice(0,v.l.length,...order(v.l,kw));return NONE}],
 reverse:[0,0,v=>{v.l.reverse();return NONE}],
 pop:[0,1,(v,g)=>{if(!v.l.length)bad("IndexError","pop from empty list");return v.l.splice(g[0]?place(v,g[0],"pop index out of range"):v.l.length-1,1)[0]}],
 extend:[1,1,(v,g)=>{v.l.push(...items(g[0]));return NONE}],
 copy:[0,0,v=>({l:[...v.l]})]};
const STR={
 find:[1,3,(v,g)=>I(seek(v,g))],
 index:[1,3,(v,g)=>{const k=seek(v,g);return k<0?bad("ValueError","substring not found"):I(k)}],
 count:[1,1,(v,g)=>I(v.s.split(text("argument",g[0])).length-1)],
 split:[0,1,(v,g)=>{if(!g[0]||"n"in g[0])return{l:(v.s.match(/\S+/g)||[]).map(s=>({s}))};const p=text("sep",g[0]);if(!p)bad("ValueError","empty separator");return{l:v.s.split(p).map(s=>({s}))}}],
 join:[1,1,(v,g)=>{if(!["list","tuple","str","range"].includes(type(g[0])))bad("TypeError","can only join an iterable");return{s:items(g[0]).map((x,i)=>"s"in x?x.s:bad("TypeError",`sequence item ${i}: expected str instance, ${type(x)} found`)).join(v.s)}}],
 upper:[0,0,v=>({s:v.s.toUpperCase()})],lower:[0,0,v=>({s:v.s.toLowerCase()})],
 title:[0,0,v=>({s:up(v.s,/(?<!\p{L})\p{L}/gu)})],capitalize:[0,0,v=>({s:up(v.s,/^\p{L}/u)})],
 strip:[0,0,v=>({s:v.s.trim()})],
 replace:[2,2,(v,g)=>({s:v.s.split(text("replace() argument 1",g[0])).join(text("replace() argument 2",g[1]))})],
 isdigit:[0,0,v=>B(/^\d+$/.test(v.s))],isalpha:[0,0,v=>B(/^\p{L}+$/u.test(v.s))],isupper:[0,0,v=>B(v.s!=v.s.toLowerCase()&&v.s==v.s.toUpperCase())],islower:[0,0,v=>B(v.s!=v.s.toUpperCase()&&v.s==v.s.toLowerCase())],
 startswith:[1,1,(v,g)=>B(v.s.startsWith(text("argument",g[0])))],endswith:[1,1,(v,g)=>B(v.s.endsWith(text("argument",g[0])))]};
const method=(v,n)=>{const m=("l"in v?LIST:"s"in v?STR:{});return Object.hasOwn(m,n)?m[n]:bad("AttributeError",`'${type(v)}' object has no attribute '${n}'`)};
const CLASS=new Set("int float str bool type range list".split(" "));
const say=(io,x)=>{io.txt+=x;if(io.txt.length>40000)stop()};
const stop=()=>bad("Stopped","this loop never ends. Look at the condition.");
const BRK={},CNT={};
// Cất giá trị vào tên biến; vế trái có nhiều tên thì chia lần lượt
const put=(x,v,io)=>{if(x[0]=="name"){(io.fn?.glo.has(x[1])?io.glob:io.env).set(x[1],v);return}
 if(x[0]=="idx"){const o=run(x[1],io),k=run(x[2],io);if(!o.l)bad("TypeError",`'${type(o)}' object does not support item assignment`);if(k.sl)bad("Note","change one element at a time in this small box.");o.l[place(o,k,"list assignment index out of range")]=v;return}
 const g=["tuple","str","range","list"].includes(type(v))?items(v):bad("TypeError",`cannot unpack non-iterable ${type(v)} object`),n=x[1].length;
 if(g.length<n)bad("ValueError",`not enough values to unpack (expected ${n}, got ${g.length})`);
 if(g.length>n)bad("ValueError",`too many values to unpack (expected ${n})`);
 x[1].forEach((y,i)=>put(y,g[i],io))};
const run=(a,io)=>{switch(a[0]){
 case"val":return a[1];
 case"par":return run(a[1],io);
 case"const":return a[1]=="None"?{n:1}:{t:a[1]};
 case"list":return{l:a[1].map(x=>run(x,io))};
 case"comp":{const g=[],e=io.env,f=io.fn;io.env=new Map(e);const loc=new Set([...(f?.loc||[]),...e.keys()]);scan([["for",a[2],0,[]]],loc,loc);io.fn={glo:new Set(),loc};try{for(const v of items(run(a[3],io))){if(++io.n>200000)stop();put(a[2],v,io);if(a[4].every(c=>yes(run(c,io))))g.push(run(a[1],io))}}finally{io.env=e;io.fn=f}return{l:g}}
 case"slice":return{sl:a.slice(1).map(x=>x&&run(x,io))};
 case"idx":{const v=run(a[1],io),k=run(a[2],io);if(!["list","str","tuple","range"].includes(type(v)))bad("TypeError",`'${type(v)}' object is not subscriptable`);if(k.sl){const g=cut(items(v),k.sl);return"s"in v?{s:g.map(x=>x.s).join("")}:"u"in v?{u:g}:{l:g}}return items(v)[place(v,k)]}
 case"attr":{const v=run(a[1],io);method(v,a[2]);return{b:a[2],self:v}}
 case"iadd":{const x=run(a[2],io),y=run(a[3],io);if(x.l){x.l.push(...items(y));return x}return op("+",x,y)}
 case"return":throw{ret:a[1]?run(a[1],io):NONE};
 case"global":return null;
 case"def":put(["name",a[1]],{d:{name:a[1],par:a[2].map(([n,d])=>[n,d&&run(d,io)]),body:a[3],glo:a[4],loc:a[5]}},io);return null;
 case"del":for(const x of a[1]){if(x[0]=="name"){run(x,io);(io.fn&&!io.fn.glo.has(x[1])?io.env:io.glob).delete(x[1])}else if(x[0]=="idx"){const v=run(x[1],io),k=run(x[2],io);if(!v.l)bad("TypeError",`'${type(v)}' object doesn't support item deletion`);if(k.sl){const g=new Set(cut([...v.l.keys()],k.sl)),h=v.l.filter((y,i)=>!g.has(i));v.l.splice(0,v.l.length,...h)}else v.l.splice(place(v,k,"list assignment index out of range"),1)}else bad("SyntaxError","cannot delete this")}return null;
 case"tup":return{u:a[1].map(x=>run(x,io))};
 case"set":{const v=run(a[2],io);a[1].forEach(x=>put(x,v,io));return null}
 case"name":if((!io.fn||io.fn.loc.has(a[1]))&&io.env.has(a[1]))return io.env.get(a[1]);if(io.fn?.loc.has(a[1]))bad("UnboundLocalError",`cannot access local variable '${a[1]}' where it is not associated with a value`);if(io.glob.has(a[1]))return io.glob.get(a[1]);if(CLASS.has(a[1]))return{c:a[1]};if(["print","input","quit","exit"].includes(a[1])||a[1]in FN)return{b:a[1]};return bad("NameError",`name '${a[1]}' is not defined${{true:". Did you mean: 'True'?",false:". Did you mean: 'False'?",Print:". Did you mean: 'print'?",Input:". Did you mean: 'input'?",Int:". Did you mean: 'int'?",Float:". Did you mean: 'float'?",Range:". Did you mean: 'range'?"}[a[1]]||""}`);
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
 case"call":{const f=run(a[1],io);if(!f.b&&!f.c&&!f.d)bad("TypeError",`'${type(f)}' object is not callable`);const n=f.b||f.c,g=a[2].map(x=>run(x,io)),kw=Object.fromEntries((a[3]||[]).map(([k,x])=>[k,run(x,io)]));
  if(f.d)return invoke(f.d,g,kw,io);
  if(f.self){const m=method(f.self,n);if(Object.keys(kw).some(k=>n!="sort"||k!="reverse"))bad("TypeError",`${n}() takes no keyword arguments`);if(g.length<m[0]||g.length>m[1])bad("TypeError",m[0]==m[1]&&m[0]>1?`${n} expected ${m[0]} arguments, got ${g.length}`:m[0]==m[1]?`${type(f.self)}.${n}() takes ${m[0]?"exactly one argument":"no arguments"} (${g.length} given)`:`${n} expected at ${g.length<m[0]?"least "+m[0]:"most "+m[1]} argument${(g.length<m[0]?m[0]:m[1])==1?"":"s"}, got ${g.length}`);return m[2](f.self,g,kw)}
  if(n=="print"){for(const k in kw){if(k!="sep"&&k!="end")bad("TypeError",`print() got an unexpected keyword argument '${k}'`);if(!("s"in kw[k])&&!("n"in kw[k]))bad("TypeError",`${k} must be None or a string, not ${type(kw[k])}`)}say(io,g.map(str).join(kw.sep?.s??" ")+(kw.end?.s??"\n"));io.type=null;return{n:1}}
  if(Object.keys(kw).some(k=>n!="sorted"||k!="reverse"))bad("TypeError",`${n}() takes no keyword arguments`);
  if(n=="input"){if(g.length>1)bad("TypeError",`input expected at most 1 argument, got ${g.length}`);say(io,g[0]?str(g[0]):"");if(io.used>=io.typed.length){io.wait=1;throw io}const x=io.typed[io.used++];say(io,x+"\n");io.type=null;return{s:x}}
  if(FN[n])return FN[n](g,kw);
  io.quit=1;throw io}}};
// Gọi hàm do người dùng viết: biến cục bộ nằm trong env riêng, biến toàn cục ở io.glob
const invoke=(d,g,kw,io)=>{const k=d.par.length,no=d.par.filter(p=>!p[1]).length,e=new Map(),S=n=>n==1?"":"s";
 if(g.length>k)bad("TypeError",`${d.name}() takes ${no<k?`from ${no} to `:""}${k} positional argument${S(k)} but ${g.length} ${g.length==1?"was":"were"} given`);
 d.par.forEach(([n],i)=>{if(i<g.length)e.set(n,g[i])});
 for(const n in kw){if(!d.par.some(p=>p[0]==n))bad("TypeError",`${d.name}() got an unexpected keyword argument '${n}'`);if(e.has(n))bad("TypeError",`${d.name}() got multiple values for argument '${n}'`);e.set(n,kw[n])}
 const miss=d.par.filter(p=>!e.has(p[0])&&!p[1]).map(p=>`'${p[0]}'`);
 if(miss.length)bad("TypeError",`${d.name}() missing ${miss.length} required positional argument${S(miss.length)}: ${miss.length<3?miss.join(" and "):miss.slice(0,-1).join(", ")+", and "+miss.at(-1)}`);
 d.par.forEach(([n,v])=>{if(!e.has(n))e.set(n,v)});
 const was=[io.env,io.fn,io.line];if(++io.deep>400)bad("RecursionError","maximum recursion depth exceeded");io.env=e;io.fn=d;let r=NONE;
 try{block(d.body,io)}catch(x){if(!x?.ret)throw x;r=x.ret}finally{io.env=was[0];io.fn=was[1];io.deep--}
 io.line=was[2];return r};
const block=(b,io)=>{for(const a of b){io.line=a.line;if(++io.n>200000)stop();const v=run(a,io);if(io.echo&&!io.fn&&v&&!("n"in v)&&!["set","if","while","for","def","del"].includes(a[0])){io.type=type(v);say(io,(v.b=="quit"||v.b=="exit"?`Use ${v.b}() or Ctrl-Z plus Return to exit`:repr(v))+"\n")}}return null};
// Chép các biến; hai tên cùng chỉ một danh sách thì vẫn chung một danh sách
const copy=env=>{const seen=new Map(),c=v=>{if(!v.l&&!v.u)return v;if(!seen.has(v)){const x=v.l?{l:[]}:{u:[]};seen.set(v,x);(x.l||x.u).push(...(v.l||v.u).map(c))}return seen.get(v)};return new Map([...env].map(([k,v])=>[k,c(v)]))};
// Một lượt của vòng lặp; ghi lại giá trị các biến sau mỗi lượt để vẽ bảng theo dõi
const turn=(b,io)=>{let x=0;const pre=io.turns.length<60?copy(io.env):0;if(++io.n>200000)stop();try{block(b,io)}catch(e){if(e===BRK)x=1;else if(e!==CNT)throw e}if(io.turns.length<60)io.turns.push({pre,env:copy(io.env),txt:io.txt,brk:x});return x};
const go=(src,echo,env=new Map(),typed=[])=>{const io={txt:"",env,glob:env,deep:0,echo,typed,used:0,n:0,turns:[]};
 try{const a=parse(lex(src));block(a,io)}
 catch(e){if(e.py){io.err=e.py;if(/^(Syntax|Indent|Note)/.test(e.py)&&!io.line)io.line=at}else if(e instanceof RangeError)io.err="RecursionError: maximum recursion depth exceeded";else if(e!==io)throw e}
 io.out=io.txt.split("\n");if(io.out.at(-1)==""&&!io.wait)io.out.pop();
 return io};
return{shell:(s,env,typed)=>go(s.trim(),1,env,typed),file:(s,env,typed)=>go(s,0,env,typed),show:repr,copy}})();
