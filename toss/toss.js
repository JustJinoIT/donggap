// 토스 미니앱 연결: 익명 사용자 키, 토스 공유 링크. 웹 버전에서는 쓰이지 않음.
import { getAnonymousKey, getTossShareLink, share } from '@apps-in-toss/web-framework';
const APP = 'donggap';
const OG = 'https://justjinoit.github.io/donggap/og.png';
let cid = null;
try {
  const r = await getAnonymousKey();
  const k = String((r && r.hash) || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (k.length >= 8) cid = k.slice(0, 24);
} catch (e) { /* 키를 못 받으면 기기 임의 번호로 */ }
window.AIT = {
  cid,
  link: (q) => getTossShareLink(`intoss://${APP}${q || ''}`, OG),
  share: (message) => share({ message }),
};
