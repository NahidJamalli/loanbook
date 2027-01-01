// Only handle the cloud page itself. Never intercept auth, API or local dashboard requests.
const home = new URL('./cloud.html', self.location)
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.mode !== 'navigate' || request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== home.origin || url.pathname !== home.pathname) return
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(() => new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Loanbook · Offline</title>
    <body style="font:17px system-ui;background:#f5f7f3;color:#104c40;padding:12vh 8%">
    <h1>Loanbook</h1><p>Connect to the internet to open your cloud loans.</p>
    <a href="./cloud.html" style="color:inherit">Try again</a></body></html>`,
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )))
})
