// Keep navigation online-first and let the browser handle all music requests.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' ||
      new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>classic.rec</title><body style="font:1rem system-ui;padding:2rem;background:#fff7ed;color:#36211d">' +
    '<h1>classic.rec</h1><p>인터넷에 연결한 뒤 다시 열어 주세요.</p>' +
    '<p lang="en">Connect to the internet and try again.</p></body></html>',
    {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8'}}
  )));
});

