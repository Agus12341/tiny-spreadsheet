import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},G={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const isE=v=>v&&typeof v=='object';
const fl=Math.floor;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tk(s){const o=[];let a=0,m;TR.lastIndex=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;if(m[1]!==undefined)o.push(['n',+m[1]]);else if(m[2]!==undefined)o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push(['r',m[3].replaceAll('$','')]);else if(m[4]!==undefined)o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]])}return o}
function ps(s){const t=tk(s);let i=0;
const io=v=>t[i]!==undefined&&t[i][0]=='o'&&t[i][1]==v;
const ex=v=>{if(!io(v))throw 0;i++};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{const x=t[i++];if(x===undefined)throw 0;if(x[0]=='n')return['l',x[1]];if(x[0]=='s')return['l',x[1]];if(x[0]=='r'){const p=x[1].split(':');if(p.length===1){const c=cc(p[0]);return['r',c[0],c[1]]}const a=cc(p[0]),b=cc(p[1]);return['g',a[0],a[1],b[0],b[1]]}if(x[0]=='w'){if(io('(')){i++;const a=[];if(!io(')')){a.push(pe(1));while(io(',')){i++;a.push(pe(1))}}ex(')');return['f',x[1],a]}if(x[1]==='TRUE'||x[1]==='FALSE')return['l',x[1]==='TRUE'];return['m',x[1]]}if(x[0]=='o'&&x[1]==='('){const e=pe(1);ex(')');return e}throw 0;};
function pe(m){let a;if(io('-')||io('+')){const o=t[i++][1];a=['n',pe(6),o]}else a=pr();while(io('%')){i++;a=['p',a]}while(t[i]!==undefined&&t[i][0]=='o'&&BP[t[i][1]]>=m){const o=t[i++][1];a=['b',o,a,pe(BP[o]+1)]}return a;}
const T=pe(1);if(t[i]!==undefined)throw 0;return T;}
const D0=Date.UTC(1899,11,30);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number'||isE(v))return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m===null?V:m[2]==='%'?+m[1]/100:+m[1];};
const tt=v=>{if(typeof v=='string'||isE(v))return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)));};
const tb=v=>{if(typeof v=='boolean'||isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=[0,'',false][rk(b)];else b=[0,'',false][rk(a)]}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}const x=+a,y=+b;return x<y?-1:x>y?1:0;};
const wh=v=>isE(v)?v:Math.trunc(v);
const fin=x=>Number.isFinite(x)?x:U;
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
function lk(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f;}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
function wb(text){const at=new Map(),ord=[];
for(const l of text.split('\n')){if(!l)continue;const b=l.indexOf('\t'),d=l.slice(0,b),c=l.charCodeAt(0)-64,r=+l.slice(1,b),x=l.slice(b+1),m=x[0]==='=';const o={d,c,r,m,a:m?ps(x.slice(1)):null,v:m?undefined:x[0]==="'"?x.slice(1):x==='TRUE'?true:x==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x};at.set(r*32+c,o);if(m)ord.push(o)}
const stk=[],cir=new Set();
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
function cv(c,r){const x=at.get(r*32+c);if(x===undefined)return null;if(!x.m)return x.v;if(x.v!==undefined)return x.v;const k=stk.indexOf(x);if(k>=0){for(let j=k;j<stk.length;j++)cir.add(stk[j]);return C}stk.push(x);const v=ev(x.a);stk.pop();x.v=cir.has(x)?C:(v===null?0:v===undefined?V:v);return x.v;}
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
function nb(a){const o=[];for(const n of a){const q=rc(n);if(q!==null){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(n));if(isE(v))return v;o.push(v)}}return o;}
function sd(a,l){if(!cn(a,1,2))return V;const t=tt(ev(a[0]));if(isE(t))return t;const n=a.length>1?wh(tn(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(a.length!==1)return V;let n=tn(ev(a[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return U;const t=new Date(D0+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const ag=(a,f)=>{const x=nb(a);return Array.isArray(x)?f(x):x};
const F={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):G),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q))if(typeof v=='number')n++;continue}const v=ev(x);if(!isE(v)&&v!==null&&!isE(tn(v)))n++}return n},
IF:a=>{if(!cn(a,2,3))return V;const c=tb(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wh(tn(ev(a[2])));if(isE(c))return c;const p=a.length>3?tb(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wh(tn(ev(a[1])));if(isE(r))return r;let c=1;if(a.length>2){c=wh(tn(ev(a[2])));if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length>2){t=wh(tn(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q!==null?cs(q):[ev(n)]){const t=tt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return V;const t=tt(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return V;const p=[];for(const n of a){const x=wh(tn(ev(n)));if(isE(x))return x;p.push(x)}const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return U;let s=(Date.UTC(y,m-1,d)-D0)/864e5|0;if(s<61)s--;if(y===1900&&m===2&&d===29)s=60;return s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return cv(n[1],n[2]);case'g':return V;case'm':return M;case'n':{const v=ev(n[1]);if(n[2]==='+')return v;const x=tn(v);return isE(x)?x:x===0?0:-x}case'p':{const x=tn(ev(n[1]));return isE(x)?x:x/100}case'f':{const f=F[n[1]];return typeof f!='function'?M:f(n[2])}case'b':{const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op==='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;if(op==='+')return fin(x+y);if(op==='-')return fin(x-y);if(op==='*')return fin(x*y);if(op==='/')return y===0?G:fin(x/y);if(x===0&&y===0)return U;if(x===0&&y<0)return G;const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}}}
return ord.map(o=>o.d+'\t'+fv(cv(o.c,o.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
