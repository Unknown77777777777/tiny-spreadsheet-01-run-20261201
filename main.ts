const fs=require('node:fs'),F=Math.floor;
const VL={e:'#VALUE!'},DV={e:'#DIV/0!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'};
const q=v=>v&&v.e,G=v=>v&&v.R,I=v=>typeof v=='number',Y=v=>typeof v=='string',X=v=>typeof v=='boolean';
let C={},W=[],J=0;
const K=(c,r)=>String.fromCharCode(65+c)+r,A=r=>(r=r.replace(/\$/g,''),[r.charCodeAt()-65,+r.slice(1)]);
const R0=/\s*(?:(\d+(\.\d+)?)|"(([^"]|"")*)"|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w(.])|([^\W\d][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const t=s=>{let a=[],m;R0.lastIndex=0;while(m=R0.exec(s)){
if(m[1]!=null)a.push([0,+m[1]]);
else if(m[3]!=null)a.push([1,m[3].replace(/""/g,'"')]);
else if(m[5]!=null){let p=m[5].split(':'),b=A(p[0]),d=p[1]?A(p[1]):b;a.push(p[1]?[5,b[0],b[1],d[0],d[1]]:[4,b[0],b[1]])}
else if(m[6]!=null)a.push([2,m[6].toUpperCase()]);
else a.push([3,m[7]])}return a}
const k=()=>W[J],x=()=>W[J++];
const A4=(t,v)=>t&&t[0]==3&&t[1]==v;
const e=v=>{if(!A4(x(),v))throw 0}
const B=p=>{let l=U(),t,o;while((t=k())&&t[0]==3&&(o=t[1][1]?1:+'111233445'['=<>&+-*/^'.indexOf(t[1][0])])>=p){J++;l=[8,t[1],l,B(o+1)]}return l}
const U=()=>{let t=k();if(A4(t,'-')||A4(t,'+')){J++;return[6,t[1],U()]}let n=h();while(A4(t=k(),'%')){J++;n=[7,n]}return n}
const h=()=>{let t=x();if(!t)throw 0;
if(t[0]<2||t[0]>3)return t;
if(A4(t,'(')){let a=B(1);e(')');return a}
if(t[0]==2){let v=t[1];if(v=='TRUE'||v=='FALSE')return[2,v=='TRUE'];
let y=k();if(A4(y,'(')){J++;let a=[];while(!A4(k(),')')){if(a.length)e(',');a.push(B(1))}J++;return[9,v,a]}return[3]}
throw 0}
const P=s=>{W=t(s);J=0;return B(1)}
const W2=v=>{if(q(v)||G(v))throw q(v)?v:VL}
const N=v=>{W2(v);if(I(v))return v;if(v==null)return 0;if(X(v))return v?1:0;let m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw VL;return+m[1]/(m[4]?100:1)}
const S=v=>{W2(v);if(Y(v))return v;if(v==null)return'';if(X(v))return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
const b=v=>{W2(v);if(X(v))return v;if(v==null)return false;if(I(v))return v!==0;let u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw VL}
function y(a,b){let k=v=>v==null?9:I(v)?0:Y(v)?1:2,x=k(a),z=k(b);
if(x==9){if(z==9)return 0;a=[0,'',false][z];x=z}
if(z==9){b=[0,'',false][x];z=x}
if(x!=z)return x<z?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0}
const V=(c,r)=>{let k2=K(c,r),e=C[k2];if(e==null)return null;return e&&e.f?H(k2):e}
const H=k=>{let e=C[k];if(e.c)return{e:'#CIRC!'};if('v'in e)return e.v;let v;try{v=O(e.f)}catch(x){v=q(x)?x:VL}e.v=G(v)?VL:v;return e.v}
const D=n=>{let a=[],w=R(n);for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++)a.push(V(c,r));return a}
const R=n=>{return n[0]<5?[n[1],n[2],n[1],n[2]]:[Math.min(n[1],n[3]),Math.min(n[2],n[4]),Math.max(n[1],n[3]),Math.max(n[2],n[4])]}
function L(v,l,t){let r=-1,i=-1;for(let c of l){i++;if(c==null||q(c)||typeof c!=typeof v)continue;let k=y(c,v);if(!t){if(!k)return i}else{if(t==1?k>0:k<0)break;r=i}}return r}
function j(y,m,d){y-=m<=2;m+=m>2?-3:9;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*m+2)/5)+d-1-719468}
const Z=z=>{z+=719468;let e=F(z/146097),o=z-e*146097,a=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),d=o-(365*a+F(a/4)-F(a/100)),f=F((5*d+2)/153),m=f+(f<10?3:-9);return[a+e*400+(m<=2),m,d-F((153*f+2)/5)+1]}
const EP=j(1899,12,30);
const T=x=>{return Math.trunc(N(O(x)))}
const T2=t=>{if(t[0]-4>>1)throw VL;return R(t)}
const A3=(a,m,n)=>{if(a.length<m||a.length>n)throw VL};
const O=n=>{switch(n[0]){
case 0:case 1:case 2:return n[1];
case 3:throw NM;
case 4:{let v=V(n[1],n[2]);if(q(v))throw v;return v}
case 5:return{R:n.slice(1)};
case 7:return N(O(n[1]))/100;
case 6:return n[1]=='-'?-N(O(n[2])):O(n[2]);
case 8:{let o=n[1],a=O(n[2]),c=O(n[3]);
if(o=='&')return S(a)+S(c);
if('&+-*/^'.includes(o)){let p=N(a),z=N(c),r;
if(o=='+')r=p+z;else if(o=='-')r=p-z;else if(o=='*')r=p*z;
else if(o=='/'){if(z==0)throw DV;r=p/z}
else{if(p==0&&z==0)throw NU;if(p==0&&z<0)throw DV;r=p**z;if(r!=r)throw NU}
if(!isFinite(r))throw NU;return r}
W2(a);W2(c);let k=y(a,c);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}
case 9:return fn(n)}
throw VL}
function Q(f,a){if(!a.length&&f!='COUNT')throw VL;let A=[],c=0;
for(let x of a){if(x[0]>3&&x[0]<6){for(let v of D(x)){if(f=='COUNT'){if(I(v))c++;continue}if(q(v))throw v;if(I(v))A.push(v)}}
else if(f=='COUNT'){let v;try{v=O(x)}catch(e){continue}if(I(v)||X(v))c++;else if(Y(v))try{N(v);c++}catch(e){}}
else A.push(N(O(x)))}
if(f=='COUNT')return c;
let s=0;for(let v of A)s+=v;
if(f=='SUM'){if(!isFinite(s))throw NU;return s}
if(f=='AVERAGE'){if(!A.length)throw DV;if(!isFinite(s/A.length))throw NU;return s/A.length}
return A.length?(f=='MIN'?Math.min(...A):Math.max(...A)):0}
const fn=n=>{let f=n[1],a=n[2];
if(['SUM','AVERAGE','MIN','MAX','COUNT'].includes(f))return Q(f,a);
if(f=='IF'){A3(a,2,3);if(b(O(a[0])))return O(a[1]);return a[2]?O(a[2]):false}
if(f=='VLOOKUP'){A3(a,3,4);let v=O(a[0]);if(v==null)throw NA;let e=T2(a[1]),l=T(a[2]),p=a[3]?b(O(a[3])):true;if(l<1)throw VL;if(l>e[2]-e[0]+1)throw RF;let d=D([5,e[0],e[1],e[0],e[3]]),g=L(v,d,p?1:0);if(g<0)throw NA;return V(e[0]+l-1,e[1]+g)}
if(f=='INDEX'){A3(a,2,3);let e=T2(a[0]),r=T(a[1]),l=1;if(a[2])l=T(a[2]);else if(e[3]==e[1]&&e[2]>e[0]){l=r;r=1}if(r<1||l<1)throw VL;if(r>e[3]-e[1]+1||l>e[2]-e[0]+1)throw RF;return V(e[0]+l-1,e[1]+r-1)}
if(f=='MATCH'){A3(a,2,3);let v=O(a[0]);if(v==null)throw NA;let e=T2(a[1]),y=a[2]?Math.sign(T(a[2])):1;if(e[3]>e[1]&&e[2]>e[0])throw NA;let g=L(v,D(a[1]),y);if(g<0)throw NA;return g+1}
if(f=='CONCAT'){let s='';for(let x of a){if(x[0]>3&&x[0]<6){for(let v of D(x))s+=S(v)}else s+=S(O(x))}return s}
if(f=='LEFT'||f=='RIGHT'){A3(a,1,2);let s=S(O(a[0])),k=a[1]?T(a[1]):1;if(k<0)throw VL;return f=='LEFT'?s.slice(0,k):k==0?'':s.slice(-k)}
if(f=='LEN'){A3(a,1,1);return S(O(a[0])).length}
if(f=='DATE'){A3(a,3,3);let y=T(a[0]),m=T(a[1]),d=T(a[2]);if(y<1900||y>9999)throw NU;let mo=y*12+(m-1),yy=F(mo/12),s=j(yy,mo-yy*12+1,1)+(d-1)-EP;if(s<61||s>2958465)throw NU;return s}
if(['YEAR','MONTH','DAY'].includes(f)){A3(a,1,1);let s=F(N(O(a[0])));if(s<61||s>2958465)throw NU;return Z(s+EP)[f=='YEAR'?0:f=='MONTH'?1:2]}
throw NM}
const o=v=>{return v==null?'0':I(v)?''+(v||0):Y(v)?JSON.stringify(v):X(v)?(v?'TRUE':'FALSE'):v.e}
const E3=process.env,IN=E3.MAKEFUN_INPUT_DIR||'/input',OU=E3.MAKEFUN_OUTPUT_DIR||'/output';
for(let i of fs.readdirSync(IN)){let d=IN+'/'+i,u=OU+'/'+i;
C={};
let z=[];
for(let l of fs.readFileSync(d+'/workbook.txt','utf8').split('\n').slice(0,-1)){let[f,n]=l.split('\t');
if(n[0]=='='){let a,rf=[];try{a=P(n.slice(1));rf=W.filter(w=>w[0]>3)}catch(_){a=0}C[f]={f:a,rf};z.push(f)}
else C[f]=n[0]=="'"?n.slice(1):n=='TRUE'||n=='FALSE'?n=='TRUE':/^-?\d+(\.\d+)?$/.test(n)?+n:n}
for(let k of z){let s={},A5=k2=>{let e=C[k2];e&&e.f&&(s[k2]=1)};for(let w of C[k].rf){if(w[0]<5)A5(K(w[1],w[2]));else{let g=R(w);for(let a=g[1];a<=g[3];a++)for(let c=g[0];c<=g[2];c++)A5(K(c,a))}}C[k].e=s}
for(let k of z){let s={},g=0;!function f(u){for(let v in C[u].e)v==k?g=1:s[v]||f(v,s[v]=1)}(k);if(g)C[k].c=1}
let O2='';for(let f of z)O2+=f+'\t'+o(H(f))+'\n';
fs.mkdirSync(u,{recursive:true});fs.writeFileSync(u+'/values.txt',O2)}
