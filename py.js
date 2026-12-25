// Python thu nhỏ cho lớp học: số, xâu, phép toán, biến, lệnh gán, print(), quit(). Kết quả và tên lỗi viết như Python 3.
// PY.shell(dòng, env) chạy một lệnh ở dấu nhắc, env là Map giữ các biến; PY.file(văn bản, env) chạy cả tệp. Trả về {out, err, type, quit}
const PY=(()=>{
const bad=(k,m)=>{throw{py:k+": "+m}},syn=(m="invalid syntax")=>bad("SyntaxError",m);
const KEY=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const lex=s=>{const t=[];let i=0,deep=0;
 while(i<s.length){const c=s[i],r=s.slice(i);let m;
  if(c=="\n"){if(!deep)t.push(["nl"]);i++;continue}
  if(/[ \t\r]/.test(c)){if(!deep&&c!="\r"&&(!i||s[i-1]=="\n")&&/^[ \t]+[^\s#]/.test(r))bad("IndentationError","unexpected indent");i++;continue}
  if(r.startsWith("==")||c==";")bad("Note",`the sign ${c==";"?c:"=="} comes later.`);
  if(c=="#"){while(i<s.length&&s[i]!="\n")i++;continue}
  if(c=='"'||c=="'"){const q=r.startsWith(c.repeat(3))?c.repeat(3):c;let j=i+q.length,v="";
   for(;;){if(j>=s.length||q.length==1&&s[j]=="\n")syn(q.length==1?"unterminated string literal":"unterminated triple-quoted string literal");
    if(s.startsWith(q,j))break;
    if(s[j]=="\\"&&j+1<s.length){const e={n:"\n",t:"\t","\\":"\\","'":"'",'"':'"',"\n":""}[s[j+1]];v+=e??s.slice(j,j+2);j+=2}else v+=s[j++]}
   t.push(["str",v]);i=j+q.length;continue}
  if(m=r.match(/^(\d+\.\d*|\.\d+|\d+(?=e[+-]?\d))(e[+-]?\d+)?/i)){t.push(["num",{f:+m[0]}]);i+=m[0].length}
  else if(m=r.match(/^\d+/)){if(/^0\d/.test(m[0])&&+m[0])syn("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers");t.push(["num",{i:BigInt(m[0])}]);i+=m[0].length}
  else if(m=r.match(/^[\p{L}_][\p{L}\p{N}_]*/u)){if(t.at(-1)?.[0]=="num"&&s[i-1]!=" ")syn("invalid decimal literal");t.push(["id",m[0]]);i+=m[0].length}
  else if(m=r.match(/^((?:\*\*|\/\/|[-+*/%])=(?!=)|\*\*|\/\/|[-+*/%(),=&])/)){if(m[0]=="(")deep++;if(m[0]==")"&&--deep<0)syn("unmatched ')'");t.push([m[0]]);i+=m[0].length}
  else{const ch=String.fromCodePoint(s.codePointAt(i));ch.codePointAt(0)>127?syn(`invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")})`):syn()}}
 if(deep)syn("'(' was never closed");t.push(["nl"]);return t};
// Cây lệnh: [loại, ...]
const parse=t=>{let i=0;const pk=()=>t[i][0],eat=k=>pk()==k&&(i++,1);
 const and=()=>{let a=sum();while(eat("&"))a=["op","&",a,sum()];return a};
 const list=()=>{const a=and();if(pk()!=",")return a;const g=[a];while(eat(","))if(!["nl","=",")"].includes(pk()))g.push(and());return["tup",g]};
 const sum=()=>{let a=mul();while(pk()=="+"||pk()=="-"){const o=t[i++][0];a=["op",o,a,mul()]}return a};
 const mul=()=>{let a=un();while(["*","/","//","%"].includes(pk())){const o=t[i++][0];a=["op",o,a,un()]}return a};
 const un=()=>eat("-")?["neg",un()]:eat("+")?["pos",un()]:pow();
 const pow=()=>{const a=call();return eat("**")?["op","**",a,un()]:a};
 const call=()=>{let a=atom();while(eat("(")){const g=[];while(!eat(")")){if(pk()=="id"&&t[i+1][0]=="=")bad("Note","sep and end come later. Use print() with commas now.");g.push(and());if(!eat(",")&&pk()!=")")syn("invalid syntax. Perhaps you forgot a comma?")}a=["call",a,g]}return a};
 const atom=()=>{const k=t[i++];if(k[0]=="num")return["val",k[1]];if(k[0]=="str"){let v=k[1];while(pk()=="str")v+=t[i++][1];return["val",{s:v}]}if(k[0]=="id"){if(KEY.has(k[1])){if(["True","False","None"].includes(k[1]))return["const",k[1]];syn()}return["name",k[1]]}if(k[0]=="("){if(eat(")"))return["tup",[]];const a=list();if(!eat(")"))syn(pk()=="nl"?undefined:"invalid syntax. Perhaps you forgot a comma?");return a[0]=="tup"?a:["par",a]}syn()};
 // Kiểm tra vế trái của dấu =
 const left=(a,q)=>{if(a[0]=="name")return a;if(a[0]=="par")return left(a[1],q);if(a[0]=="tup")return["tup",a[1].map(x=>left(x,1))];const k={val:"literal",const:a[1],call:"function call"}[a[0]]||"expression";syn(`cannot assign to ${k}${q||a[0]=="const"?"":" here. Maybe you meant '==' instead of '='?"}`)};
 const all=[];while(i<t.length){if(eat("nl"))continue;const a=list(),m=pk();
  if(/^(\*\*|\/\/|[-+*/%])=$/.test(m)){if(a[0]!="name")syn(`'${{val:"literal",tup:"tuple",call:"function call",const:a[1]}[a[0]]||"expression"}' is an illegal expression for augmented assignment`);i++;const b=list();if(!eat("nl"))syn();all.push(["set",[a],["op",m.slice(0,-1),a,b]]);continue}
  if(m=="="){const g=[a];while(eat("="))g.push(list());const v=g.pop();if(!eat("nl"))syn();all.push(["set",g.map(x=>left(x)),v]);continue}
  if(!eat("nl"))syn(a[0]=="name"&&a[1]=="print"?"Missing parentheses in call to 'print'. Did you mean print(...)?":undefined);all.push(a)}return all};
const flt=x=>{if(!isFinite(x))return x>0?"inf":x<0?"-inf":"nan";const a=Math.abs(x);if(a&&(a>=1e16||a<1e-4)){const[m,e]=x.toExponential().split("e");return m+"e"+e[0]+e.slice(1).padStart(2,"0")}return Object.is(x,-0)?"-0.0":Number.isInteger(x)?x+".0":String(x)};
const type=v=>"i"in v?"int":"f"in v?"float":"s"in v?"str":"n"in v?"NoneType":"t"in v?"bool":"u"in v?"tuple":"builtin_function_or_method";
const str=v=>"i"in v?String(v.i):"f"in v?flt(v.f):"s"in v?v.s:"n"in v?"None":"t"in v?v.t:"u"in v?`(${v.u.map(repr).join(", ")}${v.u.length==1?",":""})`:`<built-in function ${v.b}>`;
const repr=v=>{if(!("s"in v))return str(v);const q=v.s.includes("'")&&!v.s.includes('"')?'"':"'";return q+v.s.replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/\t/g,"\\t").replaceAll(q,"\\"+q)+q};
const big=()=>bad("Note","this number is too big for this small box.");
const op=(o,a,b)=>{const A=type(a),B=type(b);if(o=="&"&&A=="int"&&B=="int")return{i:a.i&b.i};if(A=="bool"||B=="bool"||A=="tuple"||B=="tuple")bad("Note","this small box uses numbers and text only.");const n=x=>x=="int"||x=="float";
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
// Cất giá trị vào tên biến; vế trái có nhiều tên thì chia lần lượt
const put=(x,v,io)=>{if(x[0]=="name"){io.env.set(x[1],v);return}
 const g="u"in v?v.u:"s"in v?[...v.s].map(s=>({s})):bad("TypeError",`cannot unpack non-iterable ${type(v)} object`),n=x[1].length;
 if(g.length<n)bad("ValueError",`not enough values to unpack (expected ${n}, got ${g.length})`);
 if(g.length>n)bad("ValueError",`too many values to unpack (expected ${n})`);
 x[1].forEach((y,i)=>put(y,g[i],io))};
const run=(a,io)=>{switch(a[0]){
 case"val":return a[1];
 case"par":return run(a[1],io);
 case"const":return a[1]=="None"?{n:1}:{t:a[1]};
 case"tup":return{u:a[1].map(x=>run(x,io))};
 case"set":{const v=run(a[2],io);a[1].forEach(x=>put(x,v,io));return null}
 case"name":if(io.env.has(a[1]))return io.env.get(a[1]);if(["print","quit","exit"].includes(a[1]))return{b:a[1]};return bad("NameError",`name '${a[1]}' is not defined${{true:". Did you mean: 'True'?",false:". Did you mean: 'False'?",Print:". Did you mean: 'print'?"}[a[1]]||""}`);
 case"neg":case"pos":{const v=run(a[1],io),g=a[0]=="neg"?-1:1;if("i"in v)return{i:v.i*BigInt(g)};if("f"in v)return{f:v.f*g};return bad("TypeError",`bad operand type for unary ${g<0?"-":"+"}: '${type(v)}'`)}
 case"op":{const x=run(a[2],io);return op(a[1],x,run(a[3],io))}
 case"call":{const f=run(a[1],io);if(!f.b)bad("TypeError",`'${type(f)}' object is not callable`);const g=a[2].map(x=>run(x,io));if(f.b=="print"){io.out.push(g.map(str).join(" "));return{n:1}}io.quit=1;throw io}}};
const go=(src,echo,env=new Map())=>{const io={out:[],env};
 try{for(const a of parse(lex(src))){const v=run(a,io);if(echo&&v&&!("n"in v)){io.type=type(v);io.out.push(v.b=="quit"||v.b=="exit"?`Use ${v.b}() or Ctrl-Z plus Return to exit`:repr(v))}}}
 catch(e){if(e.py)io.err=e.py;else if(e!==io)throw e}
 return io};
return{shell:(s,env)=>go(s.trim(),1,env),file:(s,env)=>go(s,0,env),show:repr}})();
