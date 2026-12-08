// 單支影片分享頁：/w/<影片代號>，例如 /w/mpcp
// 只顯示這一支影片（不會看到名單或其他影片），LINE 貼上時會顯示這支的標題和縮圖。

// ↓↓↓ 影片清單：要跟 public/index.html 的 BIZ_VIDEOS 一致（代號＝public/v/ 裡的檔名）
export const WATCH_VIDEOS = {
  tour:     { title: '網站導覽',             sub: '美安台灣購物網逛一遍' },
  wuying:   { title: '五贏平台',             sub: '五種角色都得到好處' },
  mpcp:     { title: 'MPCP 制度',            sub: '管理業績紅利計畫' },
  isotonix: { title: '等滲透的優勢',         sub: '愛尚它 Isotonix' },
  excel:    { title: '獨家代理產品的卓越性', sub: '為什麼選美安' },
  onestore: { title: '一家店計畫',           sub: '一步一步建立事業' },
};
const WATCH_BY = 'Ygrek';   // ← 分享頁上顯示的分享人

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function watchPage(id, origin) {
  const x = WATCH_VIDEOS[id];
  if (!x) return new Response('找不到這支影片', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const t = esc(x.title), s = esc(x.sub), img = `${origin}/v/${id}.jpg`;
  const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${t}｜${esc(WATCH_BY)} 分享</title>
<meta name="description" content="${s}">
<meta property="og:type" content="video.other">
<meta property="og:title" content="${t}｜${esc(WATCH_BY)} 分享">
<meta property="og:description" content="${s}">
<meta property="og:image" content="${img}">
<meta property="og:url" content="${origin}/w/${id}">
<link rel="icon" href="/img/app-icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#FFF3C9;--ink:#4A2C1A;--soft:#8C6B55;--orange-soft:#FFDDB8}
*{box-sizing:border-box}
body{margin:0;background:var(--bg) radial-gradient(#F2DFA6 1.5px,transparent 1.6px) 0 0/22px 22px;color:var(--ink);font-family:"Chiron GoRound TC",system-ui,sans-serif;min-height:100vh;padding:max(16px,env(safe-area-inset-top)) 14px 30px}
.card{max-width:960px;margin:0 auto;background:#FFFDF4;border:3px solid var(--ink);border-radius:22px;box-shadow:0 5px 0 var(--ink);padding:14px}
.top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.top img{width:46px}
h1{font-size:20px;margin:0;line-height:1.3}
h1 small{display:block;font-size:13px;color:var(--soft);font-weight:400}
video{width:100%;display:block;border-radius:14px;border:3px solid var(--ink);background:#000;aspect-ratio:16/9}
.bar{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;justify-content:flex-end}
.bar button{border:2.5px solid var(--ink);border-radius:999px;background:#fff;color:var(--ink);font:inherit;font-weight:700;font-size:13px;padding:4px 12px;cursor:pointer}
.bar button[aria-pressed=true]{background:var(--orange-soft)}
p.by{text-align:center;color:var(--soft);font-size:13px;margin:14px 0 0}
</style></head><body>
<main class="card">
  <div class="top"><img src="/img/cat-wave.png" alt=""><h1>${t}<small>${s}</small></h1></div>
  <video id="v" src="/v/${id}.mp4" poster="/v/${id}.jpg" controls playsinline preload="metadata" x-webkit-airplay="deny" disableremoteplayback></video>
  <div class="bar"><button data-sp="0.9">0.9×</button><button data-sp="1" aria-pressed="true">1×</button><button data-sp="1.1">1.1×</button><button id="full">⛶ 全螢幕</button></div>
</main>
<p class="by">${esc(WATCH_BY)} 分享給你的影片 🐾</p>
<script>
const v = document.getElementById('v');
document.querySelector('.bar').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'full'){ (v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen && v.webkitEnterFullscreen()); return; }
  v.playbackRate = +b.dataset.sp;
  document.querySelectorAll('[data-sp]').forEach(x => x.setAttribute('aria-pressed', x === b));
});
</script>
</body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
