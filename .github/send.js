// msg.json が更新されたら、登録された端末に通知を送る
const fs=require('fs');const wp=require('web-push');
const pub=fs.readFileSync('vapid_public.txt','utf8').trim();
const priv=(process.env.VAPID_PRIVATE||'').trim();const raw=(process.env.PUSH_SUB||'').trim();
if(!priv||!raw){console.log('VAPID_PRIVATE または PUSH_SUB が未登録のため送信しません');process.exit(0)}
wp.setVapidDetails('https://github.com/taishi-jfcc/dotdaily',pub,priv);
const m=JSON.parse(fs.readFileSync('msg.json','utf8'));
let subs;try{const j=JSON.parse(raw);subs=Array.isArray(j)?j:[j]}catch(e){subs=raw.split('\n').filter(Boolean).map(s=>JSON.parse(s))}
const icon=(m.c!==undefined&&m.c!==null&&/^\d+$/.test(String(m.c)))?`icons/chars/${m.c}.png`:'icons/icon-192.png';
const payload=JSON.stringify({title:m.title||'ドットデイリー',body:m.body||'',url:m.url,tag:m.tag||'dd',icon});
(async()=>{let ok=0;for(const s of subs){try{await wp.sendNotification(s,payload,{TTL:43200,urgency:'high'});ok++}catch(e){console.log('送信失敗',e.statusCode,e.body||e.message)}}
  console.log(`送信 ${ok}/${subs.length}`);if(!ok)process.exit(1)})();
