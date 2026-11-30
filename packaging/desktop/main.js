// Desktop wrapper (Electron) for Dr.German.
// The app files live in resources/www and are served under the fixed address app://drgerman/,
// so the learner's progress (stored per address) survives restarts and updates.

const { app, BrowserWindow, protocol, session, shell } = require('electron')
const path = require('node:path')
const fs = require('node:fs')

const WWW = app.isPackaged ? path.join(process.resourcesPath, 'www') : path.join(__dirname, 'www')
const SMOKE = process.env.DRG_SMOKE === '1' // used by the build pipeline to prove the packaged app starts
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.pack': 'application/octet-stream',
}

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } },
])

async function serve(request) {
  try {
    let p = decodeURIComponent(new URL(request.url).pathname)
    if (p.endsWith('/')) p += 'index.html'
    const file = path.normalize(path.join(WWW, p))
    if (file !== WWW && !file.startsWith(WWW + path.sep)) return new Response('forbidden', { status: 403 })
    const data = await fs.promises.readFile(file)
    return new Response(data, { headers: { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' } })
  } catch {
    return new Response('not found', { status: 404 })
  }
}

async function smoke(win) {
  const js = code => win.webContents.executeJavaScript(code, true)
  let levels = 0, detail = ''
  const deadline = Date.now() + 40000
  while (Date.now() < deadline && levels < 7) {
    try { levels = await js("document.querySelectorAll('.item.level').length") } catch (e) { detail = String(e) }
    if (levels < 7) await new Promise(r => setTimeout(r, 500))
  }
  try {
    detail = await js(`(async () => {
      const idx = await (await fetch('audio/a1-01.json')).json()
      const pack = await (await fetch('audio/a1-01.pack?v=' + idx.v)).blob()
      const unit = await (await fetch('content/med/med-03.json')).json()
      const idb = await new Promise((res, rej) => { const r = indexedDB.open('drgerman'); r.onsuccess = () => res('ok'); r.onerror = () => rej(r.error) })
      return 'pack=' + pack.size + ' unit=' + unit.id + ' idb=' + idb
    })()`)
  } catch (e) { detail = 'ERR ' + e }
  const ok = levels >= 7 && /pack=\d{5,} unit=med-03 idb=ok/.test(detail)
  const line = `SMOKE ${ok ? 'OK' : 'FAIL'} levels=${levels} ${detail}`
  console.log(line)
  if (process.env.DRG_SMOKE_OUT) { try { fs.writeFileSync(process.env.DRG_SMOKE_OUT, line + '\n') } catch { /* best effort */ } }
  app.exit(ok ? 0 : 1)
}

if (SMOKE) app.disableHardwareAcceleration()
else if (!app.requestSingleInstanceLock()) app.quit()

app.whenReady().then(() => {
  protocol.handle('app', serve)
  session.defaultSession.setPermissionRequestHandler((wc, permission, done) => done(permission === 'media'))
  const win = new BrowserWindow({
    width: 480, height: 900, minWidth: 360, minHeight: 600,
    show: !SMOKE, title: 'Dr.German', autoHideMenuBar: true, backgroundColor: '#f6f7f9',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  })
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })
  win.loadURL('app://drgerman/index.html')
  if (SMOKE) smoke(win)
  app.on('second-instance', () => { if (win.isMinimized()) win.restore(); win.focus() })
})

app.on('window-all-closed', () => app.quit())
