import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  const logo = readFileSync('public/favicon.svg', 'utf8')
  const wave = [
    15, 25, 42, 68, 33, 18, 44, 87, 60, 30, 52, 75, 109, 65, 37, 16, 38, 64, 35, 19, 41, 58, 32, 19, 12,
  ]
  await page.setContent(`<!doctype html><html lang="es"><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet"><style>
body{height:100vh;margin:0;background:linear-gradient(115deg,#1535a9,#2455e6 62%,#407cff);color:white;font-family:Inter,sans-serif;overflow:hidden}
.lines{position:absolute;inset:0}main{position:absolute;left:78px;top:87px}.brand{display:flex;align-items:center;gap:22px;font:700 49px Poppins,sans-serif;letter-spacing:-2px}.brand svg{width:81px;border:1px solid #ffffff55;border-radius:21px}.brand b{color:#bcdcff}
h1{font:700 63px/1.13 Poppins,sans-serif;letter-spacing:-2.4px;margin:54px 0}h1 span{color:#bcdcff}
.steps{display:flex;align-items:center;gap:15px;font:600 23px Inter}.steps i{height:6px;width:6px;background:#94caff;border-radius:50%}
article{position:absolute;background:#fff;border-radius:31px;box-shadow:0 21px 50px #091d7545;width:321px;right:77px;top:143px;padding:38px;color:#0b1019;transform:rotate(4deg)}
header{font:700 17px Inter;letter-spacing:1px;color:#2455e6}h2{font:700 31px Poppins;letter-spacing:-1px;margin:25px 0 0}p{font-size:21px;margin:5px 0 29px;color:#50607a}section{display:flex;align-items:center;gap:6px;height:116px}section i{flex:1;border-radius:8px;background:#2455e6}section i:nth-child(n+17){background:#b5cbff}
</style></head><body><svg class="lines" width="1200" height="630">${Array.from({ length: 40 }, (_, i) => `<ellipse cx="1240" cy="680" rx="${320 + i * 18}" ry="${170 + i * 15}" fill="none" stroke="#ffffff" stroke-opacity=".12"/>`).join('')}</svg>
<main><div class="brand">${logo}<div>DevEnglish <b>90</b></div></div><h1>Inglés para<br>desarrolladores<br><span>en 90 días.</span></h1><div class="steps">Lee<i></i>Escucha<i></i>Repite<i></i>Habla</div></main>
<article><header>02 &nbsp; / &nbsp; ESCUCHA Y REPITE</header><h2>I fixed a bug today.</h2><p>Hoy corregí un error.</p><section>${wave.map((h) => `<i style="height:${h}px"></i>`).join('')}</section></article></body></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'public/devenglish-90.png' })
} finally {
  await browser.close()
}
