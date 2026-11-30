import { createServer } from 'node:http'

const port = Number(process.env.PORT ?? 3000)

const page = () => `<!doctype html><html><head><meta charset="utf-8"><title>DUMMY-WEB DEVELOP</title>
<style>body{font:14px/1.5 system-ui;margin:2rem;background:#0b0b0c;color:#e8e8ea}code{background:#1b1b1e;padding:.15rem .35rem;border-radius:4px}td{padding:.25rem 1rem .25rem 0;vertical-align:top}</style></head>
<body><h1>deployer-DUMMY-WEB DEVELOP</h1><p>Rendered by release <code>${process.env.RELEASE_LABEL ?? 'local'}</code> at ${new Date().toISOString()}</p>
<table>${['PUBLIC_URL','SERVICE_NAME','ENVIRONMENT','API_URL','DB_HOST','BUILTIN_URL','EXTRA'].map((k) => `<tr><td><code>${k}</code></td><td>${process.env[k] ?? '<em>unset</em>'}</td></tr>`).join('')}</table>
<p><a href="/health">/health</a> · <a href="/api/echo">/api/echo</a></p></body></html>`

createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', service: process.env.SERVICE_NAME ?? 'DUMMY-WEB DEVELOP' }))
    return
  }
  if (req.url?.startsWith('/api/echo')) {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ echo: true, service: process.env.SERVICE_NAME ?? 'DUMMY-WEB DEVELOP', at: new Date().toISOString() }))
    return
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(page())
}).listen(port, '0.0.0.0', () => console.log(`DUMMY-WEB DEVELOP on ${port}`))
