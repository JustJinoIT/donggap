// 웹 버전(../index.html, ../qs.js)에서 토스용 index.html을 만든다
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
let s = readFileSync('../index.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replace(a, b); };
rep('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">');
s = s.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<meta name="twitter:[^>]*>\n?/g, '');
s = s.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/, '');  // 외부 글꼴 없이 기기 글꼴
rep('h1,h2,.big{font-family:"Do Hyeon",sans-serif;font-weight:400;', 'h1,h2,.big{font-family:"Do Hyeon",sans-serif;font-weight:800;');
rep('<script src="qs.js"></script>\n<script>', '<script src="./qs.js"></script>\n<script type="module">\nimport "/toss.js";');
rep('--hw:400', '--hw:700');
rep('overflow-x:clip}', 'overflow-x:clip;word-break:keep-all;overflow-wrap:anywhere}');
// 토스 문구 기준(해요체)
for (const [a, b] of [
  ['년생에게 묻습니다', '년생에게 물어볼게요'], ['이 너처럼 「', '나와 같은 답이에요 · 「'],
  ['너의 유형', '나의 유형'], ['너의 답을', '내 답을'], ['너 같은 동갑이', '나와 같은 동갑이'],
  ['여기선 너랑 같은', '여기선 나와 같은'], ['꽤 닮았다', '꽤 닮았어요'],
]) { if (!s.includes(a)) throw new Error('not found: ' + a); s = s.replaceAll(a, b); }
writeFileSync('index.html', s);
mkdirSync('public', { recursive: true });
copyFileSync('../qs.js', 'public/qs.js');
console.log('toss index.html ready');
