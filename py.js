// Python thu nhỏ cho lớp học: số, xâu, phép toán, print(), quit(). Kết quả và tên lỗi viết như Python 3.
// PY.shell(dòng) chạy một lệnh ở dấu nhắc; PY.file(văn bản) chạy cả tệp. Trả về {out, err, type, quit}
const PY=(()=>{
const bad=(k,m)=>{throw{py:k+": "+m}},syn=(m="invalid syntax")=>bad("SyntaxError",m);
const lex=s=>{const t=[];let i=0,deep=0;
 while(i<s.length){const c=s[i],r=s.slice(i);let m;
  if(c=="\n"){if(!deep)t.push(["nl"]);i++;continue}
  if(/[ \t\r]/.test(c)){if(!deep&&c!="\r"&&(!i||s[i-1]=="\n")&&/^[ \t]+[^\s#]/.test(r))bad("IndentationError","unexpected indent");i++;continue}
  if(c=="#"){while(i<s.length&&s[i]!="\n")i++;continue}
  if(c=='"'||c=="'"){const q=r.startsWith(c.repeat(3))?c.repeat(3):c;let j=i+q.length,v="";
   for(;;){if(j>=s.length||q.length==1&&s[j]=="\n")syn(q.length==1?"unterminated string literal":"unterminated triple-quoted string literal");
    if(s.startsWith(q,j))break;
    if(s[j]=="\\"&&j+1<s.length){const e={n:"\n",t:"\t","\\":"\\","'":"'",'"':'"',"\n":""}[s[j+1]];v+=e??s.slice(j,j+2);j+=2}else v+=s[j++]}
   t.push(["str",v]);i=j+q.length;continue}
  if(m=r.match(/^(\d+\.\d*|\.\d+|\d+(?=e[+-]?\d))(e[+-]?\d+)?/i)){t.push(["num",{f:+m[0]}]);i+=m[0].length}
  else if(m=r.match(/^\d+/)){if(/^0\d/.test(m[0])&&+m[0])syn("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers");t.push(["num",{i:BigInt(m[0])}]);i+=m[0].length}
  else if(m=r.match(/^[\p{L}_][\p{L}\p{N}_]*/u)){if(t.at(-1)?.[0]=="num"&&s[i-1]!=" ")syn("invalid decimal literal");t.push(["id",m[0]]);i+=m[0].length}
  else if(m=r.match(/^(\*\*|\/\/|[-+*/%(),=])/)){if(m[0]=="(")deep++;if(m[0]==")"&&--deep<0)syn("unmatched ')'");t.push([m[0]]);i+=m[0].length}
  else{const ch=String.fromCodePoint(s.codePointAt(i));ch.codePointAt(0)>127?syn(`invalid character '${ch}' (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")})`):syn()}}
 if(deep)syn("'(' was never closed");t.push(["nl"]);return t};
// Cây lệnh: [loại, ...]
const parse=t=>{let i=0;const pk=()=>t[i][0],eat=k=>pk()==k&&(i++,1);
 const sum=()=>{let a=mul();while(pk()=="+"||pk()=="-"){const o=t[i++][0];a=["op",o,a,mul()]}return a};
 const mul=()=>{let a=un();while(["*","/","//","%"].includes(pk())){const o=t[i++][0];a=["op",o,a,un()]}return a};
 const un=()=>eat("-")?["neg",un()]:eat("+")?["pos",un()]:pow();
 const pow=()=>{const a=call();return eat("**")?["op","**",a,un()]:a};
 const call=()=>{let a=atom();while(eat("(")){const g=[];while(!eat(")")){if(pk()=="id"&&t[i+1][0]=="=")bad("Note","sep and end come later. Use print() with commas now.");g.push(sum());if(!eat(",")&&pk()!=")")syn("invalid syntax. Perhaps you forgot a comma?")}a=["call",a,g]}return a};
 const atom=()=>{const k=t[i++];if(k[0]=="num")return["val",k[1]];if(k[0]=="str"){let v=k[1];while(pk()=="str")v+=t[i++][1];return["val",{s:v}]}if(k[0]=="id")return["name",k[1]];if(k[0]=="("){const a=sum();if(!eat(")"))syn();return a}syn()};
 const all=[];while(i<t.length){if(eat("nl"))continue;const a=sum();if(pk()=="="){if(a[0]=="name")bad("Note","the sign = comes in Lesson 17.");syn()}if(!eat("nl"))syn(a[0]=="name"&&a[1]=="print"?"Missing parentheses in call to 'print'. Did you mean print(...)?":undefined);all.push(a)}return all};
const flt=x=>{if(!isFinite(x))return x>0?"inf":x<0?"-inf":"nan";const a=Math.abs(x);if(a&&(a>=1e16||a<1e-4)){const[m,e]=x.toExponential().split("e");return m+"e"+e[0]+e.slice(1).padStart(2,"0")}return Object.is(x,-0)?"-0.0":Number.isInteger(x)?x+".0":String(x)};
const type=v=>"i"in v?"int":"f"in v?"float":"s"in v?"str":"n"in v?"NoneType":"builtin_function_or_method";
const str=v=>"i"in v?String(v.i):"f"in v?flt(v.f):"s"in v?v.s:"n"in v?"None":`<built-in function ${v.b}>`;
const repr=v=>{if(!("s"in v))return str(v);const q=v.s.includes("'")&&!v.s.includes('"')?'"':"'";return q+v.s.replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/\t/g,"\\t").replaceAll(q,"\\"+q)+q};
const big=()=>bad("Note","this number is too big for this small box.");
const op=(o,a,b)=>{const A=type(a),B=type(b),n=x=>x=="int"||x=="float";
 if(o=="+"&&A=="str"&&B=="str")return{s:a.s+b.s};
 if(o=="*"&&(A=="str"&&B=="int"||A=="int"&&B=="str")){const s=a.s??b.s,k=Number(a.i??b.i);if(k*s.length>5000)big();return{s:s.repeat(Math.max(0,k))}}
 if(o=="+"&&A=="str")bad("TypeError",`can only concatenate str (not "${B}") to str`);
 if(!n(A)||!n(B)){if(o=="*"&&(A=="str"||B=="str"))bad("TypeError",`can't multiply sequence by non-int of type '${A=="str"?B:A}'`);if(o=="%"&&A=="str")bad("TypeError","not all arguments converted during string formatting");bad("TypeError",`unsupported operand type(s) for ${o=="**"?"** or pow()":o}: '${A}' and '${B}'`)}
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
const run=(a,io)=>{switch(a[0]){
 case"val":return a[1];
 case"name":if(["print","quit","exit"].includes(a[1]))return{b:a[1]};return bad("NameError",`name '${a[1]}' is not defined`);
 case"neg":case"pos":{const v=run(a[1],io),g=a[0]=="neg"?-1:1;if("i"in v)return{i:v.i*BigInt(g)};if("f"in v)return{f:v.f*g};return bad("TypeError",`bad operand type for unary ${g<0?"-":"+"}: '${type(v)}'`)}
 case"op":{const x=run(a[2],io);return op(a[1],x,run(a[3],io))}
 case"call":{const f=run(a[1],io);if(!f.b)bad("TypeError",`'${type(f)}' object is not callable`);const g=a[2].map(x=>run(x,io));if(f.b=="print"){io.out.push(g.map(str).join(" "));return{n:1}}io.quit=1;throw io}}};
const go=(src,echo)=>{const io={out:[]};
 try{for(const a of parse(lex(src))){const v=run(a,io);if(echo&&!("n"in v)){io.type=type(v);io.out.push(v.b=="quit"||v.b=="exit"?`Use ${v.b}() or Ctrl-Z plus Return to exit`:repr(v))}}}
 catch(e){if(e.py)io.err=e.py;else if(e!==io)throw e}
 return io};
return{shell:s=>go(s.trim(),1),file:s=>go(s,0)}})();
