// 達爾文豪宅計劃 — Worker 進入點（網頁、API、定時提醒都在這一個 Worker）
// /api/* 交給後端程式，其餘網址回傳 public/ 裡的網頁檔案。
import { onRequest, runCron } from '../functions/api/[[path]].js';
import { watchPage } from './watch.js';
const CANON = 'https://darwin-plan.wellstoryhall.com';   // ← 正式網址

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // 舊網址（workers.dev）打開網頁：自動轉到正式網址，桌面小工具、舊書籤都會跟著過去（API 照常不轉）
    if (url.hostname.endsWith('.workers.dev') && !url.pathname.startsWith('/api/') && request.method === 'GET')
      return Response.redirect(CANON + url.pathname + url.search, 301);
    if (url.pathname.startsWith('/api/')) {
      return onRequest({ request, env, params: { path: url.pathname.slice(5).split('/').filter(Boolean) }, waitUntil: p => ctx.waitUntil(p) });
    }
    // 小工具程式（給手機複製）：一定要標明 UTF-8，不然中文會變亂碼
    if (url.pathname === '/widget.txt') {
      const r = await env.ASSETS.fetch(request);
      return new Response(r.body, { status: r.status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-cache' } });
    }
    // 單支影片分享頁：/w/mpcp 這種網址
    const w = url.pathname.match(/^\/w\/([a-z0-9_-]+)\/?$/i);
    if (w) return watchPage(w[1], url.origin);
    return env.ASSETS.fetch(request);
  },
  // 每 30 分鐘檢查一次要不要發 LINE 提醒（時間設定在 wrangler.jsonc 的 crons）
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runCron(env).then(r => console.log(JSON.stringify(r))));
  },
};
