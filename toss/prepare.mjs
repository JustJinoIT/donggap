// 웹 버전(../index.html, ../qs.js)에서 토스용 index.html을 만든다
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
let s = readFileSync('../index.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replace(a, b); };
rep('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">');
s = s.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<meta name="twitter:[^>]*>\n?/g, '');
s = s.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/, '');  // 외부 글꼴 없이 기기 글꼴
rep('h1,h2,.big{font-family:"Do Hyeon",sans-serif;font-weight:400;', 'h1,h2,.big{font-family:"Do Hyeon",sans-serif;font-weight:800;');
rep('<script src="qs.js"></script>\n<script>', '<script src="./qs.js"></script>\n<script type="module">\nimport "/toss.js";');
writeFileSync('index.html', s);
mkdirSync('public', { recursive: true });
copyFileSync('../qs.js', 'public/qs.js');
console.log('toss index.html ready');
