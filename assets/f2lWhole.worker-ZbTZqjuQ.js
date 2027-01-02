const e=[`U`,`R`,`F`,`D`,`L`,`B`],t=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]],n=[[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]],r=[[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]],i=[3,4,5,0,1,2],a=(e,t)=>`${e[0]},${e[1]},${e[2]}|${t[0]},${t[1]},${t[2]}`;function o(e){let i=Math.floor(e/9),a=Math.floor(e%9/3),o=e%3,s=t[i];return{pos:[0,1,2].map(e=>s[e]+n[i][e]*(a-1)+r[i][e]*(o-1)),normal:s}}const s=Array.from({length:54},(e,t)=>o(t)),c=new Map(s.map((e,t)=>[a(e.pos,e.normal),t]));function l(e,t){let n=c.get(a(e,t));if(n===void 0)throw Error(`no facelet at ${a(e,t)}`);return n}const u=[1,0,0,0,1,0,0,0,1];function d(e,t){let n=Array(9).fill(0);for(let r=0;r<3;r++)for(let i=0;i<3;i++)for(let a=0;a<3;a++)n[r*3+i]+=e[r*3+a]*t[a*3+i];return n}function f(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}function ee(e){return[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]]}const p=[[0,0,-1,0,1,0,1,0,0],[1,0,0,0,0,1,0,-1,0],[0,1,0,-1,0,0,0,0,1],[0,0,1,0,1,0,-1,0,0],[1,0,0,0,0,-1,0,1,0],[0,-1,0,1,0,0,0,0,1]],te=(e,t)=>e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2],ne=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function re(e){let n=t.findIndex(t=>te(t,e));if(n<0)throw Error(`not a face normal: ${e}`);return n}const ie=e.flatMap(e=>[e,`${e}2`,`${e}'`]),m=e=>Math.floor(e/3),h=e=>[1,2,3][e%3],ae=e=>m(e)*3+[2,1,0][e%3];function g(e){let t=ie.indexOf(e.replace(`2'`,`2`).replace(`’`,`'`));if(t<0)throw Error(`unknown move: ${e}`);return t}function oe(e,t){let n=/* @__PURE__ */ new Int8Array(54);for(let r=0;r<54;r++){let{pos:i,normal:a}=s[r];n[r]=e(i)?l(f(t,i),f(t,a)):r}return n}function se(e,t){let n=u;for(let r=0;r<t;r++)n=d(e,n);return n}const ce=Array.from({length:18},(e,n)=>{let r=m(n);return oe(e=>ne(e,t[r])===1,se(p[r],h(n)))}),le=ce.map(e=>{let t=/* @__PURE__ */ new Int8Array(54);for(let n=0;n<54;n++)t[e[n]]=n;return t});function ue(){let e=/* @__PURE__ */ new Uint8Array(54);for(let t=0;t<54;t++)e[t]=Math.floor(t/9);return e}function de(e,t,n){let r=le[t];for(let t=0;t<54;t++)n[t]=e[r[t]]}function fe(e,t){let n=/* @__PURE__ */ new Uint8Array(54);return de(e,t,n),n}function pe(e){return e.trim().split(/\s+/).filter(Boolean).map(g)}function _(e,t){let n=typeof t==`string`?pe(t):t,r=e;for(let e of n)r=fe(r,e);return r}function me(e){return[...e].reverse().map(ae)}function he(e){for(let t=0;t<6;t++){let n=e[t*9+4];for(let r=0;r<9;r++)if(e[t*9+r]!==n)return!1}return!0}const v={x:p[1],y:p[0],z:p[2]},y=(()=>{let e=[u],t=/* @__PURE__ */ new Set([u.join()]);for(let n=0;n<e.length;n++)for(let r of[v.x,v.y,v.z]){let i=d(r,e[n]);t.has(i.join())||(t.add(i.join()),e.push(i))}return e})(),ge=y.length,_e=new Map(y.map((e,t)=>[e.join(),t])),ve=e=>{let t=_e.get(e.join());if(t===void 0)throw Error(`not a cube rotation`);return t};function b(e,t,n=1){return ve(d(se(v[t],(n%4+4)%4),y[e]))}const x=(()=>{let e=/* @__PURE__ */ new Uint8Array(1296);return y.forEach((t,n)=>{let r=ee(t);for(let t=0;t<6;t++)for(let i=0;i<9;i++){let a=s[t*9+i];e[(n*6+t)*9+i]=l(f(r,a.pos),f(r,a.normal))}}),e})();function S(e,t){return Math.floor(x[(e*6+t)*9+4]/9)}function C(e,n){return re(f(y[e],t[n]))}function w(e,t){let n=/* @__PURE__ */ new Uint8Array(54);for(let r=0;r<6;r++)for(let i=0;i<9;i++)n[r*9+i]=e[x[(t*6+r)*9+i]];return n}function T(e,t){return S(t,m(e))*3+e%3}const ye=[`R U R' U' R' F R2 U' R' U' R U R' F'`,`R U R' F' R U R' U' R' F R2 U' R'`,`x R2 F R F' R U2 r' U r U2 x'`,`F R U' R' U' R U R' F' R U R' U' R' F R F'`,`R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`,`x R' U R' D2 R U' R' D2 R2 x'`,`x R2 D2 R U R' D2 R U' R x'`,`x' R U' R' D R U R' D' R U R' D R U' R' D' x`,`M2 U M2 U2 M2 U M2`,`M2 U M U2 M' U M2`,`M2 U' M U2 M' U' M2`,`R U' R U R U R U' R' U' R2`,`R2 U R U R' U' R' U' R' U R'`,`M' U M2 U M2 U M' U2 M2`,`R U' R' U' R U R D R' U' R D' R' U2 R'`,`R2 F R U R U' R' F' R U2 R' U2 R`,`R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'`,`R' U R U' R' F' U' F R U R' F R' F' R U' R`,`R' U R' U' y R' F' R2 U' R' U R' F R F`,`R2 U R' U R' U' R U' R2 U' D R' U R D'`,`R' U' R U D' R2 U R' U R U' R U' R2 D`,`R2 U' R U' R U R' U R2 U D' R U' R' D`,`R U R' U' D R2 U' R U' R' U R' U R2 D'`,`R2 U S' U2 S U R2`,`R2 U' S' U2 S U' R2`],be=[`R U R' U R U2 R'`,`R U2 R' U' R U' R'`,`R U R' U R U' R' U R U2 R'`,`R U2 R2 U' R2 U' R2 U2 R`,`R2 D R' U2 R D' R' U2 R'`,`r U R' U' r' F R F'`,`F R' F' r U R U' r'`,`F R U R' U' F'`,`f R U R' U' f'`,`R U R' U' R' F R F'`,`F R U R' U' R U R' U' F'`,`r U R' U R U2 r'`,`r' U' R U' R' U2 r`,`r U2 R' U' R U' r'`,`r' U2 R U R' U r`,`R U R' U' M' U R U' r'`,`R' U' R' F R F' U R`,`M U R U R' U' M2 U R U' r'`,`R U2 R2 F R F' U2 R' F R F'`,`F R U R' U' R F' r U R' U' r'`,`R' F R U R' U' F' U R`,`F U R U' R' F'`,`R U R2 U' R' F R U R U' F'`,`r U r' U2 r U2 R' U2 R U' r'`],E=[`R U R'`,`R U' R'`,`U R U' R'`,`U' R U R'`,`R U2 R' U' R U R'`,`U' R U' R' U R U R'`,`R U' R' U R U' R'`,`U' R U2 R' U2 R U' R'`,`U R U2 R' U R U' R'`,`R U2 R' U R U' R'`,`U' R U R' U2 R U' R'`,`R U R' U' R U R' U' R U R'`,`y' U' L' U L`,`y' L' U' L`,`y' U L' U' L`,`F' U' F`,`U' F' U F`,`R' F R F'`,`F R' F' R`,`R U' R' U' F' U F`,`U R U' R' U' F' U F`,`R U R' U2 R U R' U' R U R'`,`U' R U' R' U2 R U' R'`,`d R' U' R d' R U R'`],xe=[`R U R' U'`,`U R U' R'`,`R' F R F'`,`F R U R' U' F'`,`R U R' U R U2 R'`,`L' U' L U`,`R' U' R U`,`R U2 R'`,`R' U2 R`];function D(t){let n=[0,1,2,3,4,5],r=[],i=(e,t)=>{let r={x:[0,2,3,5],y:[2,1,5,4],z:[0,4,3,1]}[e];for(let e=0;e<t;e++){let e=[...n];for(let t=0;t<4;t++)e[r[t]]=n[r[(t+1)%4]];n=e}},a=(e,t)=>{let i=(t%4+4)%4;i&&r.push(n[e]*3+i-1)};for(let n of t.trim().split(/\s+/).filter(Boolean)){let t=/^([URFDLBMESxyzurfdlb])(w?)(2?)('?)$/.exec(n.replace(`’`,`'`));if(!t)throw Error(`unknown token: ${n}`);let[,r,o,s,c]=t,l=((s?2:1)*(c?-1:1)%4+4)%4,u=t=>e.indexOf(t.toUpperCase());if(`xyz`.includes(r)){i(r,l);continue}if(`MES`.includes(r)){let[e,t,n,o]={M:[1,4,`x`,-1],E:[0,3,`y`,-1],S:[2,5,`z`,1]}[r];r===`S`?(a(e,-l),a(t,l)):(a(e,l),a(t,-l)),i(n,(o*l%4+4)%4);continue}let d=u(r);if(r===r.toLowerCase()||o){let e=[3,4,5,0,1,2][d];a(e,l);let t=[`y`,`x`,`z`,`y`,`x`,`z`][d],n=[1,1,1,-1,-1,-1][d];i(t,(n*l%4+4)%4)}else a(d,l)}return r}[...ye,...be,...E,...xe];const O=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],k=Array.from({length:54},(e,t)=>o(t)),Se=e=>e.filter(e=>e!==0).length,A=[],j=[];for(let e=0;e<6;e++)A.push(k.map((e,t)=>({g:e,i:t})).filter(({g:n})=>O(n.pos,t[e])===1&&Se(n.pos)===2).map(({i:e})=>e)),j.push(k.map((e,t)=>({g:e,i:t})).filter(({g:n})=>O(n.pos,t[e])>=0).map(({i:e})=>e));const M=(e,t)=>e[t]===Math.floor(t/9),N=(e,t)=>A[t].every(t=>M(e,t)),P=(e,t)=>j[t].every(t=>M(e,t));function F(e,t){let n=i[t];for(let t=0;t<9;t++)if(e[n*9+t]!==n)return!1;return!0}const I={F2L:`
1: U R U' R' / R' F R F'
2: F R' F' R / y' U' R' U R
3: F' U' F
4: R U R'
5: U' R U R' U2 R U' R' / F2 L' U' L U F2 / U' R U R' U' R U2 R' / U' R U R' U R' F R F'
6: d R' U' R U2 R' U R / U' r U' R' U R U r'
7: U' R U2 R' U2 R U' R' / U' R U2 R' U' R U2 R' / M' U' M U2 r U' r' / U' R U2 R' U R' F R F'
8: d R' U2 R U2 R' U R / r' U2 R2 U R2 U r / d R' U2 R U R' U2 R
9: U' R U' R' U F' U' F / d R' U' R U' R' U' R
10: U' R U R' U R U R' / U2 R U' R' U' R U R' / y' U R' U R U' f R f'
11: U' R U2 R' d R' U' R / F' U L' U2 L U2 F / y' R U2 R2 U' R2 U' R'
12: R U' R' U R U' R' U2 R U' R' / R' U2 R2 U R2 U R / U F' U2 F U' R U R' / U R U' R' U' R U R' U' R U R'
13: d R' U R U' R' U' R / M' U' R U R' U2 R U' r' / R U' R' U R' F R F' R U' R'
14: U' R U' R' U R U R' / U2 R2 U R' U R U2 R2 / U' R2 D R' U R D' R2 / R U2 R' U2 R U R' U2 R U' R'
15: F' U F U2 R U R' / M U r U' r' U' M' / U R' F R F' U R U R'
16: R U' R' U2 F' U' F / U F U R U' R' F' R U R'
17: R U2 R' U' R U R' / R U R' U' R U2 R' U2 R U R' / y L F' L' F L' U L U' L' U L
18: F' U2 F U F' U' F / R' F R F' R U' R' U R U' R'
19: U R U2 R' U R U' R' / U R U2 R2 F R F' / R U' R' U R U' R' U R U R'
20: U' F' U2 F U' F' U F / U' R U' R2 F R F' R U' R'
21: R U' R' U2 R U R' / @3 r' U r U2 r' U' r / @3 U f U R U' R f' / U2 R U R' U R U' R'
22: y' R' U R U2 R' U' R / F' L' U2 L F / r U' r' U2 r U r' / y' U2 R' U' R U' R' U R
23: U2 R2 U2 R' U' R U' R2 / U F R' F' R U R U R' / R U' R2 D' R U2 R' D R / R U R' U2 R U R' U' R U R'
24: R U R' d R' U R U' R' U R / F U R U' R' F' R U' R' / U' R U R2 F R F' R U' R' / y' R' U' R U2 R' U' R U R' U' R
25: U' R' F R F' R U R' / R' F' R U R U' R' F / U' F' U F U R U' R' / U' F' R U R' U' R' F R
26: U R U' R' F R' F' R / U R U' R' U' F' U F / R S' R' U R S R' / U R U R' U' y L' U' L
27: R U' R' U R U' R' / F' U' F U2 R U' R' / y' f R' f' r' U' R U M'
28: F' U F U' F' U F / R U R' U' F R' F' R
29: y' R' U' R U R' U' R / R' F R F' U R U' R' / R' F R F' R' F R F'
30: R U R' U' R U R' / U' F R' F' R2 U R' / @1 U' F U' R U2 R' F' / U' R U2 R' U2 R U R'
31: R U' R' y' R' U2 R / R U' R' d R' U R / U' R' F R F' R U' R' / R U' R' U2 F R' F' R
32: R U R' U' R U R' U' R U R' / R2 U R2 U R2 U2 R2 / U' F R' F' R U' R U R' / U R U' R' U R U' R' U R U' R'
33: U' R U' R' U2 R U' R' / U' R U' R' U' R U2 R' / U' R U' R' U R' F R F' / y R' D R U' R' D' R
34: U' R U2 R' U R U R' / U R U R' U2 R U R' / U F' U F U2 F' U F / U R' D' R U' R' D R
35: U' R U R' U F' U' F / U2 R U R' F R' F' R / U2 R U R' y' U' R' U R
36: U F' U' F U' R U R' / U2 R' F R F' U2 R U R' / R2 u R U R' U' u' R' U R'
38: R' F R F' R U' R' U R U' R' U2 R U' R' / R2 U2 F R2 F' U2 R' U R' / R U2 R' U R U2 R' U F' U' F / R U R' U2 R U2 R' U y' R' U' R
39: R U' R' U' R U R' U2 R U' R' / R2 U2 R' U' R U' R' U2 R' / R U R' U' R U2 R' U' R U R' / R U' R' U' R U R' U' R U2 R'
40: R U' R' U R U2 R' U R U' R' / R U2 R U R' U R U2 R2 / R U R' U2 R U' R' U R U R' / R U2 R' U R U' R' U R U R'
41: r U' r' U2 r U r' R U R' / F' L' U2 L F R U R' / R U' R' U' R U' R' U y' R' U' R / R U' R' F R U R' U' F' R U' R'
42: R U' R' r U' r' U2 r U r' / R U' R' F' L' U2 L F / R U R' U' R U' R' U2 y' R' U' R / R U R' U' y M U' R' F R U M'`,OLL:`
1: @2 R U2 R2 F R F' U2 R' F R F' / @2 L' U2 L2 F' L' F U2 L F' L' F / @2 U R U' R2 D' r U' r' D R2 U R'
2: @3 r U r' U2 r U2 R' U2 R U' r' / @2 U r U r' U2 R U2 R' U2 r U' r' / f U R U' R' f' F U R U' R' F'
3: @1 U R' F2 R2 U2 R' F R U2 R2 F2 R / @1 U' f R U R' U' f' U' F R U R' U' F'
4: @1 U' R' F2 R2 U2 R' F' R U2 R2 F2 R / @1 U' f R U R' U' f' U F R U R' U' F' / @1 U F U R U' R' F' U' F R U R' U' F'
5: r' U2 R U R' U r
6: r U2 R' U' R U' r' / F U' R2 D R' U' R D' R2 U F'
7: r U R' U R U2 r' / L' U2 L U2 L F' L' F
8: @2 l' U' L U' L' U2 l / @2 R U2 R' U2 R' F R F'
9: @3 U2 F' U' F r U' r' U r U r' / @3 U R U R' U' R' F R2 U R' U' F' / @3 U' L' U' L U' L F' L' F L' U2 L
10: R U R' U R' F R F' R U2 R' / U F U F' R' F R U' R' F' R / U2 L' U' L U L F' L2 U' L U F
11: @2 U2 r U R' U R' F R F' R U2 r'
12: F R U R' U' F' U F R U R' U' F'
13: r U' r' U' r U r' F' U F / F U R U2 R' U' R U R' F' / F U R U' R2 F' R U R U' R'
14: l' U l U l' U' l F U' F' / r U R' U' r' F R2 U R' U' F' / F' U' L' U L2 F L' U' L' U L
15: r' U' r R' U' R U r' U r
16: r U r' R U R' U' r U' r' / U2 R' F R U R' U' F' R U' R' U2 R
17: R U R' U R' F R F' U2 R' F R F'
18: r U R' U R U2 r2 U' R U' R' U2 r / R D r' U' r D' R' U' R2 F R F' R
19: R' U2 F R U R' U' F2 U2 F R / r' R U R U R' U' r R2 F R F'
20: @2 M U R U R' U' M2 U R U' r' / @2 r U R' U' M2 U R U' R' U' M'
21: @2 R U R' U R U' R' U R U2 R' / @2 R' U' R U' R' U R U' R' U2 R / @2 U R U2 R' U' R U R' U' R U' R' / @2 U F R U R' U' R U R' U' R U R' U' F'
22: R' U2 R2 U R2 U R2 U2 R' / R U2 R2 U' R2 U' R2 U2 R / f R U R' U' f' F R U R' U' F'
23: R2 D R' U2 R D' R' U2 R' / U2 R2 D' R U2 R' D R U2 R / R U R' U R U2 R2 U' R U' R' U2 R / U R U R' U' R U' R' U2 R U' R' U2 R U R'
24: r U R' U' r' F R F' / U2 R' F' r U R U' r' F / U R U R D R' U' R D' R2 / U' x' R U R' D R U' R' D' x
25: @3 F R' F' r U R U' r' / @3 U F' r U R' U' r' F R / @3 R U2 R D R' U2 R D' R2
26: @3 R' U' R U' R' U2 R / @3 U R U2 R' U' R U' R' / @3 U2 L' U R U' L U R'
27: R U R' U R U2 R' / U' R' U2 R U R' U R
28: r U R' U' r' R U R U' R'
29: @3 r2 D' r U r' D r2 U' r' U' r / @3 U R U R' U' R U' R' F' U' F R U R'
30: @2 U2 F U R U2 R' U' R U2 R' U' F' / @2 U2 F R' F R2 U' R' U' R U R' F2 / @2 U' r' D' r U' r' D r2 U' r' U r U r'
31: R' U' F U R U' R' F' R / U' F R' F' R U R U R' U' R U' R'
32: @2 R U B' U' R' U R B R' / @2 U' R' F R F' U' r U' r' U r U r'
33: R U R' U' R' F R F' / U2 r' F' r U r U' r' F / R U R' F' U' F R U' R'
34: @2 U2 R U R2 U' R' F R U R U' F' / @2 F R U R' U' R' F' r U R U' r' / @2 U2 R U R' U' B' R' F R F' B
35: R U2 R2 F R F' R U2 R' / U L' U2 L2 F' L' F L' U2 L / R U2 R' d' R' F R U' R' F' R / f R U R' U' f' R U R' U R U2 R'
36: @2 U R U R2 F' U' F U R2 U2 R' / @2 U2 R' F' U' F2 U R U' R' F' R / @2 U2 L' U' L U' L' U L U L F' L' F / @2 U2 R U R' F' R U R' U' R' F R U' R' F R F'
37: F R' F' R U R U' R' / F R U' R' U' R U R' F' / U F' r U r' U' r' F r / U2 r2 D' r U' r' D r U r
38: R U R' U R U' R' U' R' F R F' / r U R' U' r' F R U R U' R' F'
39: @3 U L F' L' U' L U F U' L' / @3 U' R U R' F' U' F U R U2 R'
40: @3 U R' F R U R' U' F' U R / @3 R r D r' U r D' r' U' R' / @3 U' L' U' L F U F' U' L' U2 L
41: @2 U2 F U R2 D R' U' R D' R2 F' / @2 U2 R U R' U R U2 R' F R U R' U' F'
42: R' U' R U' R' U2 R F R U R' U' F' / U F R' F' R U2 R' U' R2 U' R2 U2 R / U R' F R F' R' F R F' R U R' U' R U R'
43: @3 f' L' U' L U f
44: f R U R' U' f'
45: F R U R' U' F' / U R' F' U' F U R
46: R' U' R' F R F' U R / R' F' U' F R U' R' U2 R / l' U2 L2 F' L' F U L' U l / U F R U R' U' F' U' R U R' U R U2 R'
47: F' L' U' L U L' U' L U F / R' U' R' F R F' R' F R F' U R / U' F R' F' R U2 R U' R' U R U2 R'
48: F R U R' U' R U R' U' F' / F R' F' U2 R U R' U R2 U2 R' / R U2 R' U' R U R' U2 R' F R F'
49: @2 l U' l2 U l2 U l2 U' l / @2 U2 R' F R' F' R2 U2 B' R B R'
50: r' U r2 U' r2 U' r2 U r' / U' R U2 R' U' R U' R' F R U R' U' F'
51: f R U R' U' R U R' U' f' / U r' F' U' F U F' U' F U r / U' R' U' R' F R F' R U' R' U2 R
52: F R U R' d R' U' R U' R' / @1 R U R' U R d' R U' R' F' / @1 U2 R' F' U' F U' R U R' U R
53: r' U2 R U R' U' R U R' U r / @3 r' U' R U' R' U R U' R' U2 r
54: r U2 R' U' R U R' U' R U' r' / @1 r U R' U R U' R' U R U2 r' / @1 U' r U r' R U R' U' R U R' U' r U' r'
55: @2 R U2 R2 U' R U' R' U2 F R F' / @2 r U2 R2 F R F' U2 r' F R F' / @2 U R' F U R U' R2 F' R2 U R' U' R / @2 U R' F R U R U' R2 F' R2 U' R' U R U R'
56: @2 F R U R' U' R F' r U R' U' r' / @2 r U r' U R U' R' U R U' R' r U' r' / @2 r' U' r U' R' U R U' R' U R r' U r
57: @2 R U R' U' M' U R U' r'`,PLL:`
Aa-perm: R' F R' B2 R F' R' B2 R2 / U x' R2 D2 R' U' R D2 R' U R' x U'
Ab-perm: R2 B2 R F R' B2 R F' R / R' B' R U' R D R' U R D' R2 B R / U x' R U' R D2 R' U R D2 R2 x U'
E-perm: @2 x' R U' R' D R U R' D' R U R' D R U' R' D' x / @3 R2 U F' R' U R U' R' U R U' R' U R U' F U' R2 / @2 x' L' U L D' L' U' L D L' U' L D' L' U L D / @2 x' D R U R' D' R U' R' D R U' R' D' R U R' x
F-perm: R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R / @3 U R2 F R F' R' U' F' U F R2 U R' U' R / @3 R' U R U' R2 F' U' F U R F R' F' R2 U' / R' U' R U' R' U R U R2 F' R U R U' R' F U R
Ga-perm: R2 U R' U R' U' R U' R2 U' D R' U R D' / R2 u R' U R' U' R u' R2 F' U F U' / D' R2 U R' U R' U' R U' R2 U' D R' U R
Gb-perm: R' U' R U D' R2 U R' U R U' R U' R2 D / U F' U' F R2 u R' U R U' R u' R2
Gc-perm: R2 U' R U' R U R' U R2 U D' R U' R' D / R2 u' R U' R U R' u R2 f R' f' U / D R2 U' R U' R U R' U R2 D' U R U' R'
Gd-perm: R U R' U' D R2 U' R U' R' U R' U R2 D' / R U R' y' R2 u' R U' R' U R' u R2 U' / D' R U R' U' D R2 U' R U' R' U R' U R2 / U R2 F' R U R U' R' F' R U2 R' U2 R' F2 R2 U2
H-perm: @2 M2 U M2 U2 M2 U M2 / @2 R2 U2 R U2 R2 U2 R2 U2 R U2 R2 / @2 M2 U' M2 U2 M2 U' M2
Ja-perm: x R2 F R F' R U2 r' U r U2 x' / @2 L' U' L F L' U' L U L F' L2 U L U / @2 R U' L' U R' U2 L U' L' U2 L / L' R' U2 R U R' U2 L U' R U
Jb-perm: R U R' F' R U R' U' R' F R2 U' R' / R U2 R' U' R U2 L' U R' U' L U / r' F R F' r U2 R' U R U2 R' U
Na-perm: @2 R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R' / @2 F' R U R' U' R' F R2 F U' R' U' R U F' R' / @2 R F U' R' U R U F' R2 F' R U R U' R' F / @2 R U R' U2 R U R2 F' R U R U' R' F R U' R' U' R U' R'
Nb-perm: @2 R' U R U' R' F' U' F R U R' F R' F' R U' R / @2 R' U L' U2 R U' L R' U L' U2 R U' L U / @2 R' U R U' R' F' U' F R U R' U' R U' f R f' / @2 r' D' F r U' r' F' D r2 U r' U' r' F r F'
Ra-perm: R U' R' U' R U R D R' U' R D' R' U2 R' / @3 L U2 L' U2 L F' L' U' L U L F L2 U2 / @3 U R U R' F' R U2 R' U2 R' F R U R U2 R' U' / @1 R U2 R D R' U R D' R' U' R' U R U R' U2
Rb-perm: R2 F R U R U' R' F' R U2 R' U2 R / @3 R' U2 R U2 R' F R U R' U' R' F' R2 U2 / R' U R U R' U' R' D' R U R' D R U2 R / @3 R' U2 R' D' R U' R' D R U R U' R' U' R U2
T-perm: R U R' U' R' F R2 U' R' U' R U R' F' / R2 u R2 u' R2 F2 u' F2 u F2 U' / F R U' R' U R U R2 F' R U R U' R' / R U R' U' R' F R2 U' R' U F' L' U L U2
Ua-perm: @3 R2 U' S' U2 S U' R2 / M2 U M U2 M' U M2 / R U' R U R U R U' R' U' R2 / @2 R2 U' R' U' R U R U R U' R
Ub-perm: @3 R2 U S' U2 S U R2 / M2 U' M U2 M' U' M2 / R2 U R U R' U' R' U' R' U R' / @2 R' U R' U' R' U' R' U R U R2
V-perm: R' U R' U' y R' F' R2 U' R' U R' F R F / R' U R U' R' f' U' R U2 R' U' R U' R' f R / D2 R' U R D' R2 U' R' U R' U R' D' R U2 R' / R' U R' U' R D' R' D R' U D' R2 U' R2 D R2
Y-perm: F R U' R' U' R U R' F' R U R' U' R' F R F' / R2 U' R2 U' R2 U F U F' R2 F U' F' / F R' F R2 U' R' U' R U R' F' R U R' U' F' / F R' F' R U R U' R2 U' R U R f' U' f U
Z-perm: @2 M' U M2 U M2 U M' U2 M2 / @3 M' U' M2 U' M2 U' M' U2 M2 U2`},Ce=e=>e[0]===`@`?{alg:e.slice(3),y:+e[1]}:{alg:e,y:0},we=Object.keys(I).flatMap(e=>I[e].trim().split(`
`).map(t=>{let n=t.indexOf(`: `);return{kind:e,name:e===`PLL`?t.slice(0,n):`${e} ${t.slice(0,n)}`,ways:t.slice(n+2).split(` / `).map(Ce)}})),Te=Array.from({length:54},(e,t)=>o(t)),Ee=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],L=(e,t)=>e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2],R=(...e)=>[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0));function z(e){let n=[0,1,2,3,4,5].filter(t=>t!==e&&t!==i[e]),r=[];for(let e of n)for(let i of n)e<i&&Ee(t[e],t[i])===0&&r.push([e,i]);return r}function De(e,[n,r]){let i=R(t[e],t[n],t[r]),a=R(t[n],t[r]);return Te.map((e,t)=>({g:e,i:t})).filter(({g:e})=>L(e.pos,i)||L(e.pos,a)).map(({i:e})=>e)}const Oe=(e,t)=>e[t]===Math.floor(t/9),B=(e,t,n)=>De(t,n).every(t=>Oe(e,t)),V={r:[`L`,`x`,1],l:[`R`,`x`,3],f:[`B`,`z`,1],b:[`F`,`z`,3],u:[`D`,`y`,1],d:[`U`,`y`,3]},H={M:[`R`,`L`,`x`,3],E:[`U`,`D`,`y`,3],S:[`F`,`B`,`z`,1]},ke=[``,``,`2`,`'`];function U(e,t){let n=t;return e.split(/\s+/).filter(Boolean).map(e=>{let t=/^([URFDLBMESxyzurfdlb])(w?)(2?)('?)$/.exec(e);if(!t)throw Error(`unknown token: ${e}`);let r=t[2]?t[1].toLowerCase():t[1],i=t[3]?2:t[4]?3:1,a=n,o=(e,t)=>T(g(e+ke[t]),a),s=[];if(r===`x`||r===`y`||r===`z`)n=b(n,r,i);else if(H[r]){let[e,t,a,c]=H[r];s=r===`S`?[o(e,4-i),o(t,i)]:[o(e,i),o(t,4-i)],n=b(n,a,c*i)}else if(V[r]){let[e,t,a]=V[r];s=[o(e,i)],n=b(n,t,a*i)}else s=[o(r,i)];return{label:e.replace(`2'`,`2`),moves:s,h0:a,h1:n}})}const Ae=e=>e.flatMap(e=>e.moves),W=e=>e.filter(e=>e.moves.length).length,G=Array.from({length:6},(e,t)=>Array.from({length:ge},(e,t)=>t).filter(e=>S(e,3)===t)),je=e=>G[e],Me=(e,t)=>G[e].find(e=>t.includes(S(e,2))&&t.includes(S(e,1))),K=G[0].find(e=>S(e,2)===2),Ne=z(0).find(e=>e.includes(S(K,2))&&e.includes(S(K,1))),Pe=(e,t)=>U(e.ways[t].alg,b(K,`y`,e.ways[t].y)),Fe=e=>_(ue(),me(Ae(Pe(e,0))));function q(e,t){let n=w(e,t),r=[0,1,2,3,4,5].map(e=>C(t,e));return n.map(e=>r[e])}const Ie=[2,1,5,4].flatMap(e=>[0,1,2].map(t=>e*9+t)),Le=[0,1,2,3,4,5,6,7,8];function Re(e,t){return G[t].map(t=>{let n=q(e,t);return[...Le,...Ie].map(e=>+(n[e]===0)).join(``)}).sort()[0]}function ze(e,t){let n=q(e,G[t][0]),r=[2,1,5,4],i=Ie.map(e=>r.indexOf(n[e])),a=[];for(let e=0;e<4;e++)for(let t=0;t<4;t++)a.push(i.map((n,r)=>(i[(r+e*3)%12]+t)%4).join(``));return a.sort()[0]}function Be(e,t,n){let r=Me(t,n),a=[e,...[0,1,2].map(n=>_(e,[i[t]*3+n]))].map(e=>Ve(q(e,r)));return a[0]===null?null:a.sort()[0]}function Ve(e){for(let t of Ke)if(J(e,t.corner)||J(e,t.edge))return null;let t=Ue.find(t=>J(e,t)),n=We.find(t=>J(e,t));return t&&n?[...t,...n].map(t=>`${t}:${e[t]}`).sort().join():null}const He=(()=>{let e=/* @__PURE__ */ new Map;for(let t=0;t<54;t++){let n=o(t).pos.join();e.set(n,[...e.get(n)??[],t])}return[...e.values()]})(),Ue=He.filter(e=>e.length===3),We=He.filter(e=>e.length===2),Ge=(e,...t)=>t.every(t=>e.some(e=>Math.floor(e/9)===t)),Ke=[[2,4],[5,1],[5,4]].map(([e,t])=>({corner:Ue.find(n=>Ge(n,3,e,t)),edge:We.find(n=>Ge(n,e,t))}));function J(e,t){let n=t.map(t=>e[t]);return n.includes(2)&&n.includes(1)&&(t.length===2||n.includes(3))}let qe=null;const Je=(e,t,n,r)=>e===`OLL`?Re(t,n):e===`PLL`?ze(t,n):r?Be(t,n,r):null;function Ye(e,t,n,r){if(e===`F2L`?!N(t,n)||!r||B(t,n,r):!P(t,n)||e===`PLL`!==F(t,n))return null;qe??=new Map(we.map(e=>[`${e.kind} ${Je(e.kind,Fe(e),0,Ne)}`,e]));let i=Je(e,t,n,r);return i&&qe.get(`${e} ${i}`)||null}function Xe(e,t,n,r,i){return e===`PLL`?he(n):e===`OLL`?P(n,r)&&F(n,r):N(n,r)&&z(r).every(e=>e===i||i&&e[0]===i[0]&&e[1]===i[1]||B(t,r,e)?B(n,r,e):!0)}const Ze=[``,`U`,`U2`,`U'`];function Y(e,t,n,r,i){let a=i.split(/\s+/),o=e=>!!e&&/^U[2']*$/.test(e);for(;o(a[0]);)a.shift();if(e===`PLL`)for(;o(a[a.length-1]);)a.pop();let s=a.join(` `);for(let i of Ze)for(let a of e===`PLL`?Ze:[``])for(let o of G[n]){let c=U(`${i} ${s} ${a}`,o);if(Xe(e,t,_(t,Ae(c)),n,r))return c}return null}const Qe=`T 1: L' U R' U' L R U2 R' U R U R' U R
T 2: L' U R' U' L U' R' U2 R' U R' U' R U2 R2
T 3: R' U' R U R' F2 R U2 R' U2 R' F2 R2
T 4: R' D R' U R D' R' U R2 U' R2 U' R2
T 5: R U L' U R' U' L U' R U R' U2 R U2 R'
T 6: F' r U R' U' r' F R
T 7: R' U' R F U' R' U' R U F' R' U2 R
T 8: L' R' U R U' L R' U' R U' R' U R
T 9: F R U' R' U' R U2 R' U' F'
T 10: F' R U2 R' U2 R' F R U R U' R'
T 11: R' U' R U' R' U R F R' U R U' F'
T 12: F B' R2 U R2 U' R2 F' U' B
T 13: R2 D r' U2 r R' U' R D' R' U' R'
T 14: R D' R U2 R2 U R2 U R2 U' R D R'
T 15: L U' R U R' L' U2 R U' R' U' R U' R'
T 16: L U' R U L' U R U2 R U' R U R' U2 R2
T 17: F R' F' r U R U' r'
T 18: R' U' L U' R U L' U R' U' R U2 R' U2 R
T 19: R U R' B' U R U R' U' B R U2 R'
T 20: L R U' R' U L' R U R' U R U' R'
T 21: F R U R' U' R' F' R U2 R U2 R'
T 22: R U R' F' U' r' F2 r U F
T 23: R U R D R' U2 R D' R' U' R' U R U R'
T 24: R U R' U R U' R' U' L' U R U' L R'
T 25: L' U R' U' R L U2 R' U' R
T 26: R U R2 F R F' R U' R' F' U F
T 27: L U' R U R' L' U2 R U R'
T 28: R' F R' F' R2 U' R' U R f R' f'
T 29: r' U2 R U R2 F2 R F R' F2 R U r
T 30: r' U' R' F2 R F' R' F2 R2 U' R' U2 r
T 31: F' r2 U2 R' F' R U2 r' U r'
T 32: R U R' U' R' U L' U2 R U' R' U2 L R2 U' R'
T 33: F U' R' U2 R U F' R' U' R U R' U R
T 34: F' U' L' U2 L U F R U R' U' R U' R'
T 35: R' U' R U' R' U R F U' R' U2 R U F'
T 36: R U R' U R U' R' F' U' L' U2 L U F
T 37: R U R' U' L' U2 R U R' U2 L R U' R'
T 38: R U2 R' U' R U' R D' R U2 R' D R U2 R
T 39: R' U' R F U' R' U' R U F' U R' U R
T 40: R' U2 R U R' U R' D R' U2 R D' R' U2 R'
T 41: R' F2 R U2 R U2 R' F2 R U2 R'
T 42: R U' D' R' D' R U2 R' D R U' D R'
T 43: F R U' R' U R U R' U R U' R' F'
T 44: R U2 F R U R U' R U R2 U' F' U2 R'
T 45: R' U2 R U R' U R' D' R U' R' D R U R
T 46: R F U' R' U' R U2 R' U' R F' R'
T 47: R' U' R U' R' U2 R F l' U' L U R U' r'
T 48: F' r U R' U' r' F R2 U R' U R U2 R'
T 49: R2 U' R D R' U' R D' R U R2 U R2
T 50: F R U2 R' U R2 U2 R' U' R U' R2 U F'
T 51: R U R' U R U R2 D' r U2 r' D R2 U R'
T 52: R2 U' R U F' U2 R' U2 R F U' R
T 53: r2 U R' U' r' F R F' U R' U' r' F R F'
T 54: R2 F R U R' U' R' F' R' U' R2 U2 R U2 R
T 55: R U' R2 D' r U2 r' D R2 U R'
T 56: R' U R2 D r' U2 r D' R2 U' R
T 57: R2 U2 R U2 R' U L' R U R' U' R2 L
T 58: F U' R2 U R' U R U2 R2 U' R U2 R' F'
T 59: R' U F' R' U2 R U2 F U' R' U R2
T 60: R U' R2 D' r U2 r' D R2 U' R' U' R U' R'
T 61: R' U' R U' R' U2 R U' R' U2 R U R' U R
T 62: R U R' U R U2 R' U R U2 R' U' R U' R'
T 63: r' F2 r2 U' r' F r' F U' F U r
T 64: R U2 R' U' R U' R' U' R U R' U R U2 R'
T 65: R U2 R2 F R F' R U' B U' B' R'
T 66: R' U2 R U R' U R U R' U' R U' R' U2 R
T 67: R' U' R U' R U2 R2 U' R2 U' R2 U R
T 68: R U R' U R' U2 R2 U R2 U R2 U' R'
T 69: R' U' R U' R' U2 R2 U R' U R U2 R'
T 70: R U R' U R U2 R2 U' R U' R' U2 R
T 71: R U R' U' R U' R U2 R2 U' R U R' U' R2 U' R2
T 72: R' U2 R U R' U R U2 R U2 R' U' R U' R'
U 1: L' U R U' L U R2 U2 R U R' U R
U 2: R U R' U R U2 R D R' U2 R D' R' U2 R'
U 3: R U2 R D r' U2 r D' R2
U 4: R U2 R2 D' R U' R' D R2 U' R'
U 5: R U2 R' U2 R U R2 D' R U2 R' D R2 U2 R'
U 6: R U2 R D R' U2 R D' R2
U 7: R U R' U R U R' U2 R' D' r U2 r' D R
U 8: R' U2 R' U' R' U R2 D' R U' R' D R' U' R
U 9: R' U' R U R' U R U' L U' R' U L' U R
U 10: R U R2 D' r U2 r' D R2 U' R' U' R U2 R'
U 11: L U2 L' U R' U2 L U2 R U L' U R' U R
U 12: R U' R2 D' R U' R' D R U2 R U' R' U' R U R'
U 13: R' U2 R' D' r U2 r' D R2
U 14: R D r' U2 r D' R' U2 R' U' R
U 15: L U' R' U L' U' R2 U2 R' U' R U' R'
U 16: r' F' r U' r' F2 r' U' r F2 r' U r F2 r
U 17: R' U2 R' D' R U2 R' D R2
U 18: F' r U R2 D R U R' D' R U2 r' F R
U 19: R' U' R U' R' U' R U2 R D r' U2 r D' R'
U 20: R U2 R' F U2 F' U' R F U' F' U2 R'
U 21: R' U2 R' D' R' F2 R2 U2 R2 F2 R D R2
U 22: R' U R U' R' U F' R U2 R' U2 R' F R2
U 23: f U' R2 U' R' F R' F' U' R U' R' U' f'
U 24: R U' R2 F2 R U2 R U2 R' F2 U2 R U' R'
U 25: R U' R' U F' r U' r' F2 R' F R F'
U 26: r2 F2 r U2 r U' L' U R' U R U' L
U 27: F2 R U r U2 R2 F R F' R U2 r' R' F2
U 28: R2 B2 R' B2 R' U R U' L U' L' U R'
U 29: R' U' R F R2 D' R U R' D R2 U' F'
U 30: F U R2 D' R U' R' D R2 F' R' U R
U 31: r2 U' r U r2 F2 R U R' F2 r F' U r2
U 32: R' B2 R2 U R' U R U' R2 B2 R U2 R U R'
U 33: R2 F R F' R U R2 F' U' F U R U2 R
U 34: F U R U2 R' U R U2 R' U' R' F' R U2 R U2 R'
U 35: R' U2 R2 L U2 L' U' L U2 R2 U L' R
U 36: F R2 U R' D R2 D' R U' R2 F' R U' R'
U 37: R U R' L' U2 R U' R' U2 L U R U' R'
U 38: R' U2 R' D' R U2 R' D R' U R' U R U2 R'
U 39: R' U' R U' F U' R' U R U F' R' U R
U 40: R' F2 R U' R2 F2 R2 U' R' U2 R' F2 R2
U 41: R' U2 R U' R' F R U R' U' R' F' R U' R
U 42: l' U2 R' D2 R U2 R' D2 l2
U 43: F R U R' U' R U' R' U' R U R' F'
U 44: F' U' F U R' F R2 U R' U' R' F' R2 U R'
U 45: r U R' U' r' F R F' R' U2 R U R' U R
U 46: R U2 R' U' R U' R2 F' r U R U' r' F
U 47: r' D' r U' r' F2 r U' r' F' D r
U 48: R F R' U R U2 R' U R U F' R'
U 49: L U2 L' F' U L U L' U' F
U 50: F' U' L' U L F2 U R U' R' U R U' R' F'
U 51: L' R U R' U R U R' U2 L R U' R'
U 52: F U' R' U R U F' R' U2 R
U 53: F U R U2 R' U R U R' U R U2 R' U R U R' F'
U 55: r U2 R2 F R F' U2 r' R U R U' R'
U 56: R' U' R U' R' L U' R U R' L' U2 R
U 57: F' U L U' L' U' F L U2 L'
U 58: R B' R2 F R2 B R2 F' R F U R U' R' F'
U 59: R' U2 R F U' R' U' R U F'
U 60: R U R' L' U2 R U' R' U' R U' R' L
U 61: R U R' U R U2 R' U' R U2 R' U' R U' R'
U 62: R U' R' U2 R U R' U2 R U R' U R U' R'
U 63: R U2 R' U' R U' R' U R U R' U R U2 R'
U 64: R' F' U' F U' R U R2 F R F' U R
U 65: R' U2 R U R' U R U' R' U' R U' R' U2 R
U 66: R' U' R U' R' U R U' R U R2 U R2 U2 R'
U 67: R U R2 U' R2 U' R2 U2 R U' R U' R'
U 68: R' U' R2 U R2 U R2 U2 R' U R' U R
U 69: R U2 R' U' R U' R2 U2 R U R' U R
U 70: R' U2 R U R' U R2 U2 R' U' R U' R'
U 71: R2 U R2 U R U' R' U R2 U2 R' U R' U R U' R'
U 72: R' U' R U' R' U2 R U2 R U R' U R U2 R'
L 1: R' U L U' R U L' R U R' U R U2 R'
L 2: R U R' U R U2 R2 U L U' R U L'
L 3: R' U' R2 D R' U' R D' R2 U2 R
L 4: R2 D' r U2 r' D R U2 R
L 5: R' F' r U2 R' D R U' R' D' R2 U' r' F
L 6: R2 D' R U2 R' D R U2 R
L 7: R D r' U2 r D' R' U2 R' U R U R' U R
L 8: R U2 F U F' R' U F U2 F' R U2 R'
L 9: R' U2 F U F' R F U2 R' U' R U F'
L 10: R2 F' R U2 R U2 R' F U' R U R' U' R
L 11: R' U' R U' R' U R F U' R' U' R U F' R' U2 R
L 12: R U R' U2 F2 R U2 R' U2 R' F2 R2 U R'
L 13: R U R D R' U R r' U2 r D' R2
L 14: R D' R' U R2 U' R2 U' R2 U2 R' D R'
L 15: R U R' U R U R' U2 L R U' R' U L'
L 16: F R U R' U' R' F' U2 R U R U' R2 U2 R
L 17: R L U2 L' U' R' U2 R' L U L' U' R2 U2 R'
L 18: r U R' U' r' F R F'
L 19: R U2 R' f' L U L' U' L' f R U' R'
L 20: R F U R' U' R U' R' U' R U F' R'
L 21: F U' B' R2 U' R2 U R2 F' B
L 22: f' L' U L U' f R U R' U' R U' R'
L 23: R U2 R' U2 R' F R U R U' R' F'
L 24: F' U' r' F2 r U F R U' R'
L 25: R2 F2 R U2 R U2 R' F2 R U' R' U R
L 26: R' U' R U' R' U' R U2 L' R' U R U' L
L 27: R2 U R2 U R2 U' R D R' U' R D' R
L 28: R' U2 R2 U R' U' R' U2 F' R U2 R U2 R' F
L 29: R' F' r U R U' r' F
L 30: R U2 R' U2 R U' R' U L' U R U' L U' R'
L 31: R' U' R U R' U L' R U R' U' L R
L 32: R' U2 R F U' R' U R U F' R' U R
L 33: R U R' U' R' F' R U2 R U2 R' F
L 34: F U R' U' R F' R' U' R U R' U R
L 35: R' U R U R' U' R' D' R U2 R' D R U R
L 36: F U R U2 R' U R U R' F'
L 37: R U' L' U R' U' L R' U' R U' R' U2 R
L 38: R2 D R' U R D' R2 U R U2 R'
L 39: R' U' R U' R' U2 R2 U' L' U R' U' L
L 40: R2 D r' U2 r D' R' U2 R'
L 41: R2 D R' U2 R D' R' U2 R'
L 42: R U' r2 B2 r U r' B2 r U' F R' F' r
L 43: R' F' R U2 R' F R2 D2 r' U r D2 R'
L 44: R U2 R2 U' R F' U' R' U2 R U F R U' R'
L 45: R F2 U' R2 U' R U2 R' U' R U' R U F2 R'
L 46: R U B2 U2 B2 R2 D' R U' R2 D R2
L 47: R2 U F' R2 U' R2 U' R2 U2 R2 U' F U' R2
L 48: L' U' L U2 F2 L' U2 L U2 L F2 L2 U' L
L 49: r U2 R r2 F R' F' r2 U2 r'
L 50: R' U' R U' R' U' F U' F' U' R F U2 F'
L 51: R U R' U R U' R' F2 R U2 R' U2 R' F2 R2 U' R'
L 52: r U2 r2 F R F' r2 R' U2 r'
L 53: L' U R2 D' R' U2 R D R' U L U R'
L 54: R U2 R2 F R F2 r' U' F2 U r F
L 55: F2 R U' R' U R U R2 F' R U R U' R' F'
L 56: R' U' F R U' R' U R U R2 F' R U R U' R' U R
L 57: r U2 R2 F R F' R U2 r'
L 58: F R U R2 F R F' R U' R' F'
L 59: L' U2 R U' R' U2 L R U' R'
L 60: R U R' U F' R U2 R' U' R' U' R' F R U R
L 61: R U2 R2 U2 R' U R' U' R U2 R U2 R U2 R'
L 62: R' U' R U' R' U2 R U' R U R' U R U2 R'
L 63: R' U2 R U R' U R U' R U2 R' U' R U' R'
L 64: R2 U' R U' R U R' U R U R' U' R' U R2
L 65: R U R' U R U2 R' U R' U' R U' R' U2 R
L 66: R2 U' R U R U' R' U' R U' R' U R' U R2
L 67: R U2 R' U' R U' R' U R' U2 R U R' U R
L 68: R2 U R' U R' U' R U' R' U' R U R U' R2
L 69: R' U2 R U R' U R U2 R' U' R U' R' U2 R
L 70: R' U' R U' R' U2 R U2 R' U2 R U R' U R
L 71: R U2 R' U' R U R' U' R U R' U' R U' R'
L 72: R U2 R' L' U' L U' L' U2 L R U R'
PI 1: F' r U R' U' r' F R2 U2 R' U' R U' R'
PI 2: L' R U R' U R U' R' U2 L U' R U2 R'
PI 3: R' U2 R2 B' U R2 U R2 U' B U' R'
PI 4: R U2 R2 F U' R2 U' R2 U F' U R
PI 5: R' U2 R U' L U2 R' U2 R U2 L' R' U R
PI 6: R U2 R' U L' U2 R U2 R' U2 L R U' R'
PI 7: F R U R' U' R' F' U2 R U R' U R2 U2 R'
PI 8: F R U' R' U R U2 R' U' R U R' U' F'
PI 9: F B' R2 B R2 U' R2 U' R2 U R2 F'
PI 10: f U2 R F R' F' R U2 R U2 R2 U2 f'
PI 11: R F R2 U' R2 U' R2 U2 R2 U' F' R'
PI 12: R' U2 R U2 R2 F' R U R U' R' F U R
PI 13: L' U R' U' L U2 R U' R' U' R U R' U' R
PI 14: R' U2 R U R' U' F' R U R' U' R' F R U2 R
PI 15: R2 D' R U2 R' D R' U R2 U R2 U2 R'
PI 16: R2 D R' U2 R D' R U' R2 U' R2 U2 R
PI 17: R' U' R U' R U R2 U R2 U L' U R' U' L
PI 18: R U R' U R' U' R2 U' R2 U' L U' R U L'
PI 19: R2 D' r U2 r' D R' U R2 U R2 U2 R'
PI 20: r' F' r U R U2 r' F2 r U' R' U R U2 R'
PI 21: R U R' U R U L' U R' U' L
PI 22: R U' L' U R2 U' R L U2 R' U' R
PI 23: R U R2 F R F' r U' r' U r U r'
PI 24: R' U' R U' R' U' L U' R U L'
PI 25: F U R' U' R F' U' R' U R U' R' U2 R
PI 26: R2 F2 R2 U' R U R' U R2 F2 R' U2 R'
PI 27: R U2 R' U' R U R' U2 L' U R U' R' L
PI 28: R U R' U R2 F2 R' U2 R' U2 R2 F2 R2
PI 29: R U2 R' U2 R' F R2 U' R' U2 R U2 R' U' F'
PI 30: R U R' U' R' F R2 U R' U' R U R' U' F'
PI 31: R U R' U R2 F2 U R U R2 U' R' U' F2 R2
PI 32: r' F' r U r U2 r' F2 U' R U R' U' R U' R'
PI 33: R U2 R' U2 R' F2 R F2 U L' U L
PI 34: R' U2 R U R' U R2 U' r' F R' F' r
PI 35: L U' R' U L' U' R2 U R' U R U2 R'
PI 36: R U R' U F2 R U2 R' U2 R' F2 R
PI 37: F' U R' F U' R' F' R2 F2 R' F' U R
PI 38: L' R U R' U' L U2 R U' R' U R U2 R'
PI 39: R U2 R F2 R2 U' R U' R' U R2 F2 R2
PI 40: R' U2 R U R' U' R U2 L U' R' U R L'
PI 41: F U R U' R' U R U' R2 F' R U R U' R'
PI 42: L U' R U R' L' U2 R U2 R' U R U2 R'
PI 43: R2 F2 U R U R2 U' R' U' F2 R2 U' R U' R'
PI 44: R U R' U R U' R' U F2 r U2 r' U' r' F r
PI 45: R' U' R U' B2 R' U2 R U2 l U2 l'
PI 46: L' U R U' L U R2 U' R U' R' U2 R
PI 47: R U2 R' U' R U' R2 U r f' U f r'
PI 48: R' F2 R U2 R U2 R' F2 U' R U' R'
PI 49: R F' U' R2 F U' F' U R2 U F R'
PI 50: R U2 R' U' F' R U2 R' U' R U' R' F R U' R'
PI 51: F R2 U' R U' R U' R' U2 R' U R2 F'
PI 52: F' R U F2 U R' U' R F2 U' R' F
PI 53: F U R' U' R2 U' R2 U2 R F' L' U L
PI 54: R' F2 D R U2 R' D' R2 U2 R' F2 R U2 R'
PI 55: R U R' U L' U2 R U2 R' U2 L U' R U' R'
PI 56: R' U' R U2 F U' R' U2 R U F' U2 R' U R
PI 57: R' U R U F R' U R U' F' U' R' U' R
PI 58: F R2 U' R U2 R U R' U R' U R2 F'
PI 59: R F' U' R2 U' F U F' R2 U F R'
PI 60: R U R' F' R U R' U R U2 R' F U R U2 R'
PI 61: R' U2 R2 U R2 U R2 U2 R'
PI 62: R' U' R U' R' U2 R2 U2 R' U' R U' R'
PI 63: r U2 R2 F R F' R' F R F' R U2 r'
PI 64: R' U R U2 R' U' R U2 R' U' R U2 R' U2 R
PI 65: R U2 L' U R' U' R U R' U' R L U2 R'
PI 66: R' U2 R U2 R' U R U2 R' U R U2 R' U' R
PI 67: R' U2 R U R' U R2 U R' U R U2 R'
PI 68: R U2 R2 U' R2 U' R2 U2 R
PI 69: R' U2 R2 U R' U R U2 R' U' R' U R
PI 70: R U2 R2 U' R U' R' U2 R U R U' R'
PI 71: R U2 R' U' R U' R' U' R U2 R' U' R U' R'
PI 72: R U2 R' U' R U R2 U2 R2 U R2 U R2 U' R'
H 1: R U R' U R U2 R2 F' r U R U' r' F
H 2: R U2 R' U L' U2 R U R' U' R U' R' L
H 3: R' U' R' D' R U R' D R' U R' U R U2 R'
H 4: R' U' F U' R2 U R2 U F' R2 U2 R'
H 5: R2 F2 r U r' F R2 U2 B' R B R'
H 6: R U2 R' U F2 R U2 R' U2 R' F2 R2 U R'
H 7: R U2 R2 U' R U' R' U2 F R U R U' R' F'
H 8: F U R U' R' U R U2 R' U' R U R' F'
H 9: R F U R2 U2 R2 U R2 U R2 F' R'
H 10: R' U' F' R U R' U' R' F R2 U2 R' U2 R
H 11: F R2 U' R2 U R2 U F' B U2 B'
H 12: R' B' U' R2 U2 R2 U' R2 U' R2 B R
H 13: R2 U R2 B' U' R2 U R2 B U R2 U' R2
H 14: R U2 R D' R U' R' D R' U' R2 U2 R
H 15: R2 U' R2 F U R2 U' R2 F' U' R2 U R2
H 16: R' U2 R' D R' U R D' R U R2 U2 R'
H 17: L U' R' U L' U R2 U R2 U R U' R U' R'
H 18: L' U R U' L U' R2 U' R2 U' R' U R' U R
H 19: R U2 R' U' R U r' F2 r U2 R' U' r' F r
H 20: R U2 R2 U' R2 U' R D' r U2 r' D R2
H 21: L U' R' U L' U R U R' U R
H 22: L' U R U' L U' R' U' R U' R'
H 23: r' U r U r' U' r U R2 F R F' R
H 24: r U' r' U' r U r' F R' F' R2 U' R'
H 25: f R f' U R' U R U' R2 F R F' R
H 26: R U' R2 F2 U' R2 U' R2 U F2 U R2 U R'
H 27: F U R U' R' U R U' R' U R U' R' F'
H 28: F R' F R F' R U2 R' F R' F' R F'
H 29: R' U' R U' L U' R' U L' U2 R2 U2 R' U' R U' R'
H 30: R' F2 r2 U' r' F r' F2 R2 U R' U R U2 R'
H 31: R U' R2 U' F2 U' R2 U R2 U F2 R2 U R'
H 32: R' F R' F' R2 U R' U' R U' f R' f'
H 33: R U2 R' U' R U R' U' R U' R'
H 34: R' U2 R U R' U' R U R' U R
H 35: R' U' R U' R' U R U' R' U2 R
H 36: R U R' U R U' R' U R U2 R'
H 37: R U2 R' U' R U' R' U' R' U' R U' R' U2 R
H 38: R U2 R2 U2 R' U2 R U2 R' U2 R2 U2 R
H 39: R' U' R' r2 U' R' U R' r2 U' r' U2 r
H 40: R U R' U R U' R' U R2 U R U R U' R' U' R' U R'
S 1: F U R' U' R F' U' R' U2 R
S 2: L R U2 R' U' R U2 L' U' R' U' R U' R'
S 3: R U' R' U2 L' U R U' L2 U' R' U L'
S 4: L' R' U R U' L R' U' R U2 R' U2 R
S 5: L' U R U' L U2 R' U' L' U R U' R' L
S 6: L' U R U' L U' R D R' U2 R D' R2
S 7: R' U' R U' R' U2 L' U2 L U L' U2 R U' L
S 8: R2 D r' U2 r D' R2 U' R U' R'
S 9: R' U' R U' R U R D R' U' R D' R U2 R
S 10: R2 D R' U2 R D' R2 U' R U' R'
S 11: F R U R2 U2 R2 U R2 U R F'
S 12: R U2 R' U R U L U' R' U L' U R U' R'
S 13: r U' r' U2 R' F R U2 F2 U' R U' R' F'
S 14: D R2 U' R U' R2 U R' U R2 D' R U2 R'
S 15: R U2 R2 F2 U' R2 U' R2 U F2 U R
S 16: R U R2 F' U' F U R F R' F' R2 U2 R'
S 17: R' F U' F' U' R F U' R' U' R F'
S 18: R' F U2 F' R F R' U2 R F'
S 19: R B' r2 R2 U2 r' U' r U2 R' r2 B R2
S 20: R2 F' R2 U R2 D' F' U' D F' U F2 R2
S 21: R U R' U2 L' U2 R U2 L U L' R' U2 L
S 22: R2 D' R2 U2 R' F2 U F2 U R2 D R'
S 23: L' U R U' L2 U2 R' U R U2 L' R'
S 24: R U' L' U R' U' L R' U2 R U R' U R
S 25: R U2 R' U' R U R D R' U2 R D' R2
S 26: R' U2 R' F' R U R U' R' F U2 R
S 27: R2 D' R U2 R' D R U R U' R' U2 R
S 28: L U2 F L' U' L U L F' L' U2 L'
S 29: L' U R U' L U R'
S 30: R U R' U R2 D' R U' R' D R' U' R2 U2 R
S 31: R U R' U R U L' U R' U L U L' U L
S 32: D R' U' R D' R U' R' U R2 U R' U' R2
S 33: R D' U R U' R' U2 D R2 U' R U R
S 34: R2 D' r U2 r' D R U R U' R' U2 R
S 35: L' U R U' L R U R U R U' R' U' R2
S 36: R U R U' R2 D U2 R' U' R D' U R
S 37: R U2 R' U2 r' F R F' r R'
S 38: L U' R' U L' U R2 U R2 U R2 U2 R'
S 39: R' U2 R' D' R U R' D R2 U' R' U2 R
S 40: R U' R U F' U2 R' U2 R F U' R2
S 41: L' R U' L U R' U' L' U2 R U' L U R'
S 42: R U R' U R' F U' R2 U' R2 U F' U R
S 43: R' U' R U' R2 D' r U2 r' D R2
S 44: F R' F' U2 R U F' R' U R U F R U' R'
S 45: R U2 R' U' F' r U R' U' r' F R2 U' R'
S 46: R' U2 R' D' R U2 R' D R U' R U' R' U2 R
S 47: R' U' R U R' F R U R' U' R' F' R2
S 48: R' U' R U' R2 D' R U2 R' D R2
S 49: R U R' U L' U2 R U2 R' U2 R L U2 R'
S 50: F R U R' U' R U R' F R' F' R U' F'
S 51: R U' R2 D' U' R U' R' D U2 R2 U R'
S 52: R' U2 R L U2 R' U2 R U2 L' U R' U R
S 53: L' U' L U R U' L' U R' U R U' L U R'
S 54: R U2 R' U' F2 R U2 R' U2 R' F2 R2 U' R'
S 55: R' U2 L U' R U L' R' U R U' R' U2 R
S 56: R U2 R' U' R U L' R' U R U' L U2 R'
S 57: R U2 L' U R' U' L U' R U' R'
S 58: R U2 R2 U' R2 U' R' F U' R' U' R U F'
S 59: R' U' R U' L U' R' U L' U2 R
S 60: F R U' R2 U' R U' R' U2 R2 U R' F'
S 61: R2 F2 R' U2 R' U' R U' R F2 R2
S 62: R2 U' R' U R U R' U2 R' U R2 U R2
S 63: R U2 R2 U2 R2 U R2 U R2 U' R'
S 64: R' U' R U' R' U2 R
S 65: R2 U R2 U R U2 R' U R U R U' R2
S 66: R2 U R2 U R' U2 R' U R U R' U' R2
S 67: R U2 R' U' R U' R'
S 68: R' U' R2 U R2 U R2 U2 R2 U2 R
S 69: R2 U R U R2 U' R' U' R2 U' R U' R'
S 70: R U2 R2 U' R' U' R' U R U R2 U' R'
S 71: R U2 R2 U' R2 U' R' U R' U R
S 72: R' F2 R D R' D' F2 U' R2 U R' U' R2
AS 1: R U2 R' U2 B' U R U R' U' B R U' R'
AS 2: R' U' F2 U' R2 U R2 U F2 R2 U2 R'
AS 3: R' U2 R U' L U' R2 U L' U' R2 U' R' U R
AS 4: R U R' U' R2 U' L' U R2 U' L U' R U2 R'
AS 5: F R' U2 R F' R' F U2 F' R
AS 6: F R' U R U F' R' U F U F' R
AS 7: R' F r2 R2 U2 r U r' U2 R r2 F' R2
AS 8: L' U' L U' R U2 L' U' R' U2 L U' R U' R'
AS 9: R U R' L' U2 R U2 R' U2 L U2 R U' R'
AS 10: R D' R2 U' F2 U' F2 R U2 R2 D R2
AS 11: L R U2 R' U' R U2 L2 U R' U' L
AS 12: R U' L' U R2 U2 L U' L' U2 L R
AS 13: R U2 R2 U' R2 U' R2 U' L U' R U L'
AS 14: L R U' R' U L' R U R' U2 R U2 R'
AS 15: L' R U R' U' L U2 R U2 R'
AS 16: L' R' U2 R U R' U2 L U R U R' U R
AS 17: R' U' F U' R2 U R2 U F' R U' R U' R'
AS 18: L U' R' U L' U2 R U L U' R' U L' R
AS 19: L U L' U L U2 R U2 R' U' R U2 L' U R'
AS 20: R2 D' r U2 r' D R2 U R' U R
AS 21: R2 D' R U2 R' D R2 U R' U R
AS 22: R U R2 F' r U R U' r' F U R U2 R'
AS 23: R U' L U' R2 D' F2 D R2 U2 L' R'
AS 24: R2 F R U R U' R' F' R U' R' U R
AS 25: R2 D R' U2 R D' R' U' R' U R U2 R'
AS 26: R' U2 F' R U R' U' R' F R U2 R
AS 27: R' U2 R U R' U' R' D' R U2 R' D R2
AS 28: L U2 L F L' U' L' U L F' U2 L'
AS 29: R' U2 R2 U R D' R U R' D R2 U' R U' R'
AS 30: L U' R' U L' U' R
AS 31: L' U' L U' L' U' R U' L U' R' U' R U' R'
AS 32: D' R2 U R U' R2 U' R U R' D R' U R
AS 33: R2 D r' U2 r D' R' U' R' U R U2 R'
AS 34: R' U' D R' U R D' U2 R2 U R' U' R'
AS 35: R' L' U2 R L2 U' R' U L2 U2 R U' L
AS 36: L U' R' U L' R' U' R' U' R' U R U R2
AS 37: R U2 R D R' U' R D' R2 U R U2 R'
AS 38: R' U2 R U2 R' U R L' U R' U' R L
AS 39: R' U2 R U F R' U R U' F'
AS 40: R' U R U2 R' U R2 D R' U R D' R'
AS 41: R' U2 R' D R' U R D' R U R U' R U' R'
AS 42: R L' U R' U' L U R U2 L' U R' U' L
AS 43: R U R' U R2 D r' U2 r D' R2
AS 44: L' U R' U2 L U' L' U2 L U2 R U R' U R
AS 45: R U R' U' L U' R U L' U' R' U' R U2 R'
AS 46: R' U2 L U' R2 U L' R' U2 R U R' U' R' U R
AS 47: R U R' U R2 D R' U2 R D' R2
AS 48: F R' U' R2 U' R2 U2 R2 U' R' F'
AS 49: R U R' U r' F R F' r U2 R'
AS 50: F U' R' U R U F' R U R2 U R2 U2 R'
AS 51: F R U' R2 U2 R U R' U R2 U R' F'
AS 52: R' U2 L U' R U L' U R' U R
AS 53: R' U2 L R2 U2 R' U' R U2 L' U R2 U R
AS 54: R U R2 F2 R U2 R U2 R' F2 U R U2 R'
AS 55: R' U2 R U R' U' R L U' R' U L' U2 R
AS 56: r F' U2 F r' U2 R' U' R' U R' U R2
AS 57: L' U2 R L U2 L' U2 R' U2 L U' R U' R'
AS 58: F U R' F R F' R U' R' U R U' R' F'
AS 59: R2 U2 R U' R' U R' U L' U R' U' L U' R'
AS 60: R U' R2 U2 D' R U R' U D R2 U R'
AS 61: R2 U' R2 U' R U R2 U' R2 U R' U R2
AS 62: R2 U R' U' R' U' R U2 R' U' R2 U' R2
AS 63: R2 U' R' U' R U R U R U R U R' U R
AS 64: R2 U' R2 U' R U2 R U' R' U' R U R2
AS 65: R' U2 R2 U2 R2 U' R2 U' R2 U R
AS 66: R U R' U R U2 R'
AS 67: R U R2 U' R2 U' R2 U2 R2 U2 R'
AS 68: R' U2 R U R' U R
AS 69: R' U2 R2 U R U R U' R' U' R2 U R
AS 70: R2 U' R' U' R2 U R U R2 U R' U R
AS 71: R' U2 R2 U R2 U R U' R U' R'
AS 72: R2 U R' U R U2 R U2 R U R' U R2 U R'`.split(`
`).map(e=>{let t=e.indexOf(`: `);return{name:`ZBLL ${e.slice(0,t)}`,alg:e.slice(t+2)}}),$e=[1,2,4,5];function et(e){let t=[];for(let n of e){let e=t[t.length-1];if(e===void 0||m(e)!==m(n)){t.push(n);continue}t.pop();let r=(h(e)+h(n))%4;r&&t.push(m(n)*3+r-1)}return t}const X=(e,t)=>Array.from({length:54},(e,t)=>t).find(n=>Math.floor(n/9)===t&&o(n).pos.join()===e.join()),Z=z(3),tt=e=>[0,1,2].map(t=>o(e[0]*9+4).normal[t]+o(e[1]*9+4).normal[t]),nt=Z.map(e=>X(tt(e).map((e,t)=>e+[0,-1,0][t]),3)),rt=Z.map(e=>X(tt(e),e[0])),it=[1,3,5,7].map(e=>27+e),at=[0,0,1,3,1.2,5];function ot(e){return Math.min(...je(3).map(t=>e.reduce((e,n)=>e+at[C(t,m(n))],0)))}let Q=null;function st(){if(Q)return Q;let e=[[],[0],[1],[2]],t=$e.flatMap(e=>[0,2].flatMap(t=>[0,1,2].map(n=>[e*3+t,n,e*3+2-t]))),n=E.flatMap(e=>[``,`y`,`y2`,`y'`].map(t=>D(`${t} ${e}`))),r=/* @__PURE__ */ new Map,i=e=>{if(!e.length||e.length>11)return;let t=/* @__PURE__ */ new Uint8Array(54);for(let n=0;n<54;n++)t[n]=e.reduce((e,t)=>ce[t][e],n);if(it.some(e=>t[e]!==e))return;let n=t.join(),i=e.length+.1*ot(e),a=r.get(n);(!a||i<a.w)&&r.set(n,{moves:e,map:t,w:i})};for(let r of e)for(let a of[...t,...n]){i(et([...r,...a]));for(let n of t)for(let t of e)i(et([...r,...n,...t,...a]))}return Q=[...r.values()].sort((e,t)=>e.w-t.w),Q}const ct=(e,t)=>e[t]===nt[t]&&e[t+4]===rt[t],lt=e=>[0,1,2,3].every(t=>ct(e,t)),ut=[400,1200,300];function dt(e){let t=st(),n=(t,n)=>{for(let r=0;r<54;r++){if(e[r]!==t)continue;let i=o(r).pos.join(),a=ft.get(i).map(t=>e[t]);if(a.length===n.length&&n.every(e=>a.includes(e)))return r}return-1},r=[...Z.map(e=>n(3,[3,...e])),...Z.map(e=>n(e[0],[...e]))],i=[...[[1,2],[2,4],[4,5],[1,5]].map(e=>n(0,[0,...e])),...$e.map(e=>n(0,[0,e]))];if([...r,...i].some(e=>e<0))return[];let a=[],s=[{p:r,top:i,segs:[],w:0,n:0}];for(let e=0;e<4&&s.length;e++){let n=/* @__PURE__ */ new Map;for(let e of s)for(let r of t){let t=!1,i=!0;for(let n=0;n<4&&i;n++){let a=r.map[e.p[n]]===nt[n]&&r.map[e.p[n+4]]===rt[n];ct(e.p,n)?i=a:a&&(t=!0)}if(!i||!t)continue;let a=e.p.map(e=>r.map[e]),o=e.w+r.w,s=e.top.map(e=>r.map[e]),c=String.fromCharCode(...a,...s),l={p:a,top:s,segs:[...e.segs,r.moves],w:o,n:e.n+r.moves.length},u=n.get(c);(!u||o<u.w)&&n.set(c,l)}let r=[...n.values()].sort((e,t)=>e.w-t.w);a.push(...r.filter(e=>lt(e.p))),s=r.filter(e=>!lt(e.p)).slice(0,ut[e]??0)}return a.sort((e,t)=>e.w-t.w)}const ft=(()=>{let e=/* @__PURE__ */ new Map;for(let t=0;t<54;t++){let n=o(t).pos.join();e.set(n,[...e.get(n)??[],t])}return e})(),pt=[2,1,5,4].map(e=>[0,1,2].map(t=>e*9+t)),mt=[[0,1,2,3,4,5,6,7,8],[6,3,0,7,4,1,8,5,2],[8,7,6,5,4,3,2,1,0],[2,5,8,1,4,7,0,3,6]];function ht(e){let t=[2,1,5,4],n=(e,n)=>e===0?`u`:String((t.indexOf(e)+n)%4),r=``;for(let t=0;t<4;t++)for(let i=0;i<4;i++){let a=mt[t].map(t=>n(e[t],i)).join(``)+[0,1,2,3].map(r=>pt[(r+t)%4].map(t=>n(e[t],i)).join(``)).join(``);(!r||a<r)&&(r=a)}return r}const gt=[1,3,5,7];let $=null;function _t(e){return $??=new Map(Qe.map(e=>[ht(_(ue(),me(D(e.alg)))),e])),$.get(ht(e))??null}function vt(e,t){let n=je(t)[0],r=[0,1,2,3,4,5].map(e=>C(n,e)),i=w(e,n).map(e=>r[e]),a=dt(i),o=e=>_(i,e.segs.flat()),s={},c=(e,t,a,o,c)=>{let l=s[e];if(l&&l.w<=c)return;let u=i,d=t.segs.map(e=>{let t=u;return u=_(u,e),{slot:Z.find(e=>B(u,3,e)&&!B(t,3,e)).map(e=>r.indexOf(e)).sort((e,t)=>e-t),moves:e.map(e=>T(e,n))}});s[e]={aim:e,segs:d,end:a,f2l:t.n,total:t.n+o,w:c}},l=e=>{let t=Ye(`PLL`,e,3);if(!t)return{end:[],n:+!he(e)};let n=Y(`PLL`,e,3,void 0,t.ways[0].alg);return{end:[{kind:`PLL`,name:t.name,alg:t.ways[0].alg}],n:W(n)}},u=0,d=0,f=0;for(let e of a){if(u>=120&&d>=120&&f>=120)break;let t=o(e),n=gt.every(e=>t[e]===0),r=n&&[0,2,6,8].every(e=>t[e]===0);if(r&&d++<120){let n=l(t);c(`skip`,e,n.end,n.n,e.w+n.n)}else if(n&&!r&&f<120){let n=_t(t),r=n&&Y(`PLL`,t,3,void 0,n.alg);n&&r&&(f++,c(`zbll`,e,[{kind:`ZBLL`,...n}],W(r),e.w+W(r)))}if(u++<120){let n=r?null:Ye(`OLL`,t,3),i=n&&Y(`OLL`,t,3,void 0,n.ways[0].alg),a=l(i?_(t,i.flatMap(e=>e.moves)):t),o=(i?W(i):0)+a.n;c(`few`,e,[...n?[{kind:`OLL`,name:n.name,alg:n.ways[0].alg}]:[],...a.end],o,e.n+o/1e3)}}return[`few`,`skip`,`zbll`].flatMap(e=>{let t=s[e];if(!t)return[];let{w:n,...r}=t;return[r]})}self.name===`cubevision-whole`&&self.addEventListener(`message`,e=>{if(typeof e.data?.id!=`number`||!Array.isArray(e.data.state))return;let{id:t,state:n,face:r}=e.data;self.postMessage({id:t,result:vt(Uint8Array.from(n),r)})});