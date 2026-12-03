import f from'fs'
var B=v=>P(v)?+v.toPrecision(15)+"":v+""===v?v:v==null?"":v?"TRUE":"FALSE",P=x=>x===+x,L=x=>(x+"").toLowerCase(),z=v=>{throw v},J=n=>eval(n.join("+")),
A=g=>(...a)=>{var v=a.flat(),n=v.filter(P),e=v.filter(x=>x?.[0]=="#").sort()[0];return e?z(e):g(n,v)},
SUM=A(J),AVERAGE=A(n=>J(n)/n.length),MIN=A(n=>Math.min(...n)),MAX=A(n=>Math.max(...n)),CONCAT=A((n,v)=>v.map(B).join("")),COUNT=(...a)=>a.flat().filter(P).length,
LEFT=(t,n)=>t.slice(0,n),RIGHT=(t,n=1)=>t.slice(-n),LEN=v=>B(v).length,TRUE=1,FALSE=0,
D=s=>new Date((s-25569)*864e5),YEAR=s=>D(s).getUTCFullYear(),MONTH=s=>D(s).getUTCMonth()+1,DAY=s=>D(s).getUTCDate(),DATE=(y,m,d,s=Date.UTC(y,m-1,d)/864e5+25569)=>s<61?z("#NUM!"):s,
MATCH=(x,a,c=1)=>(c?a.filter(y=>y<=x).length:a.indexOf(x)+1)||z("#N/A"),INDEX=(a,i,c=1)=>a[(i-1)*a.w+--c]??z(!i?"#VALUE!":"#REF!"),VLOOKUP=(x,a,c,t=1)=>c>a.w?z("#REF!"):INDEX(a,MATCH(x,a.filter((_,d)=>d%a.w<1),t),c),
G=(i,v=u(i))=>v?.[0]=="#"?z(v):v??0,R=(a,b,o=[],p=a.charCodeAt(),q=b.charCodeAt())=>{for(var r=+a.slice(1);r<=b.slice(1);r++)for(var c=p;c<=q;c++)o.push(u(String.fromCharCode(c)+r));o.w=q-p+1;return o},
C=(s,t=[])=>s.replace(/IF\(|[(),]|"([ \d%]+|FALSE)"/g,(m,a)=>a||(m==")"?(t.pop(),m):m==","?t.at(-1)?++t[t.length-1]<4?"?":": ":m:(t.push(m.length-1),"("))).replace(/\$|<>|([^<>!])=/g,(m,a)=>a?a+"==":m=="<>"?"!=":"").replace(/(?<=^|[(?])([A-P]\d+|"\w+")(==|!=)([A-P]\d+|"\w+")(?=$|[)?])/g,(m,a,o,b)=>`L(${a})${o}L(${b})`).replace("TRUE&",'"TRUE"&').replace(/([A-P]\d+)(:([A-P]\d+))?|(\d+<"\w+")|0\^0|&|%|--|\^/g,(m,a,x,b,c)=>a?b?`R("${a}","${b}")`:`G("${a}")`:c?"!0":({"&":'+""+',"%":"/100","--":"+","^":"**","0^0":"NaN"})[m]),v,u;
f.readdirSync("/input").map(x=>{var p="/output/"+x,S=[],o=[];
u=i=>{var c=S[i];if(c?.[0]!="=")return c;S[i]="#CIRC!";try{v=eval(C(c.slice(1)));S[i]=v!=v||1/v==0?c.match(/\^/)?"#NUM!":c.match(/\//)?"#DIV/0!":"#VALUE!":v}catch(e){S[i]=e[0]=="#"?e:"#NAME?"}return S[i]};
f.mkdirSync(p);(f.readFileSync("/input/"+x+"/workbook.txt")+"").replace(/(.+)\t(.*)/g,(m,r,c)=>S[r]=c[0]=="="?(o.push(r),c):c=="TRUE"||c=="FALSE"?c=="TRUE":+c||c.replace("'",""));
f.writeFileSync(p+"/values.txt",o.map(i=>i+"\t"+((v=u(i))+""===v&&v[0]!="#"?`"${v}"`:B(v)||0)).join("\n")+"\n")})
