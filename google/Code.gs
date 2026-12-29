// Web app privada de DevEnglish. Configura las propiedades indicadas en README.md.
function preparar() {
  const props = PropertiesService.getScriptProperties()
  if ((props.getProperty('SYNC_SECRET') || '').length < 32)
    throw Error('Configura SYNC_SECRET antes de empezar.')
  if (!props.getProperty('SHEET_ID'))
    props.setProperty('SHEET_ID', SpreadsheetApp.create('DevEnglish 90').getId())
  if (!props.getProperty('FOLDER_ID'))
    props.setProperty('FOLDER_ID', DriveApp.createFolder('DevEnglish 90 - audios privados').getId())
  console.log('Hoja: ' + SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getUrl())
  console.log('Audios: ' + DriveApp.getFolderById(props.getProperty('FOLDER_ID')).getUrl())
}

function doPost(e) {
  const reply = (obj) =>
    ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
  const lock = LockService.getScriptLock()
  try {
    const props = PropertiesService.getScriptProperties()
    const secret = props.getProperty('SYNC_SECRET')
    const req = JSON.parse(e.postData.contents)
    if (!secret || secret.length < 32 || req.secret !== secret) return reply({ ok: false, reason: 'auth' })
    if (!props.getProperty('SHEET_ID') || !props.getProperty('FOLDER_ID'))
      return reply({ ok: false, reason: 'setup' })
    const p = req.payload
    lock.waitLock(15000)
    const book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'))
    if (p.op === 'read' && p.checkOnly === true) {
      const sheet = book.getSheetByName('DevEnglish')
      const revision = sheet ? String(sheet.getRange(1, 1).getValue() || '') : ''
      try {
        DriveApp.getFolderById(props.getProperty('FOLDER_ID')).getName()
      } catch (_) {
        return reply({ ok: false, reason: 'drive' })
      }
      return reply({ ok: true, revision })
    }
    if (p.op === 'keys' || p.op === 'store') {
      const vault = book.getSheetByName('Claves') || book.insertSheet('Claves')
      const providers = ['gemini', 'openrouter', 'openai']
      if (p.op === 'store') {
        const index = providers.indexOf(p.provider)
        if (index < 0 || !/^[a-zA-Z0-9+/=]{0,1000}$/.test(p.encrypted)) throw Error()
        vault.getRange(index + 1, 1, 1, 2).setValues([[p.provider, '#' + p.encrypted]])
        SpreadsheetApp.flush()
        return reply({ ok: true })
      }
      const keys = {}
      vault
        .getRange(1, 2, 3, 1)
        .getValues()
        .forEach((row, i) => (keys[providers[i]] = String(row[0]).slice(1)))
      return reply({ ok: true, vault: keys })
    }
    const sheet = book.getSheetByName('DevEnglish') || book.insertSheet('DevEnglish')
    const revision = String(sheet.getRange(1, 1).getValue() || '')
    if (p.op === 'read') {
      if (!revision || revision === p.revision) return reply({ ok: true, revision })
      const rows = sheet.getRange(2, 1, Number(sheet.getRange(1, 2).getValue()), 1).getValues()
      const content = rows.map((row) => row[0].slice(1)).join('')
      const snapshot = JSON.parse(Utilities.newBlob(Utilities.base64Decode(content)).getDataAsString())
      return reply({ ok: true, revision, snapshot })
    }
    if (revision !== p.revision) return reply({ ok: true, conflict: true })
    const folder = DriveApp.getFolderById(props.getProperty('FOLDER_ID'))
    if (p.op === 'upload' || p.op === 'download') {
      if (!/^day-\d+-(speaking|checkpoint|shadow-\d+)-\d+-\d+$/.test(p.name)) throw Error()
      const files = folder.getFilesByName(p.name)
      if (p.op === 'download') {
        if (!files.hasNext()) return reply({ ok: false, reason: 'missing_audio' })
        const data = Utilities.base64Encode(files.next().getBlob().getBytes())
        return reply({ ok: true, data })
      }
      if (typeof p.data !== 'string' || !p.data.length || p.data.length > 3600000) throw Error()
      if (files.hasNext()) {
        if (Utilities.base64Encode(files.next().getBlob().getBytes()) !== p.data)
          return reply({ ok: false, reason: 'different_audio' })
      } else
        folder.createFile(
          Utilities.newBlob(Utilities.base64Decode(p.data), 'application/octet-stream', p.name),
        )
      return reply({ ok: true })
    }
    if (
      p.op !== 'write' ||
      p.snapshot.app !== 'DevEnglish 90' ||
      !Array.isArray(p.snapshot.dayProgress) ||
      !Array.isArray(p.snapshot.recordings)
    )
      throw Error()
    const text = Utilities.base64Encode(JSON.stringify(p.snapshot), Utilities.Charset.UTF_8)
    const rows = text.match(/.{1,40000}/g).map((chunk) => ['#' + chunk, '', ''])
    const next = Utilities.getUuid()
    rows.unshift([next, rows.length, new Date()])
    const oldLength = sheet.getLastRow()
    if (rows.length > sheet.getMaxRows())
      sheet.insertRowsAfter(sheet.getMaxRows(), rows.length - sheet.getMaxRows())
    sheet.getRange(1, 1, rows.length, 3).setValues(rows)
    if (oldLength > rows.length) sheet.getRange(rows.length + 1, 1, oldLength - rows.length, 3).clearContent()
    SpreadsheetApp.flush()
    const summary = book.getSheetByName('Progreso') || book.insertSheet('Progreso')
    const days = p.snapshot.dayProgress.map((d) => [
      Number(d.dayId),
      d.mode === 'normal' ? 'Completa' : 'Corta',
      Object.values(d.mode === 'normal' ? d.blocksCompleted : d.survivalBlocksCompleted).filter(Boolean)
        .length,
      d.completedAt ? 'Sí' : 'Pendiente',
      new Date(d.updatedAt),
      p.snapshot.recordings.filter((r) => r.dayId === d.dayId).length,
    ])
    summary.clearContents()
    summary
      .getRange(1, 1, days.length + 1, 6)
      .setValues([['Día', 'Sesión', 'Pasos', 'Completado', 'Actualizado', 'Audios'], ...days])
    const report = book.getSheetByName('DevEnglish IA') || book.insertSheet('DevEnglish IA')
    const stats = [['Día', 'Respuestas con nota', 'Media / 100', 'Errores acumulados por categoría']]
    for (const day of p.snapshot.dayProgress) {
      const scores = Object.entries(day.feedback || {})
        .filter(([key, item]) => {
          const answers = key.startsWith('personal:') ? day.personalizationAnswers : day.comprehensionAnswers
          return (
            item &&
            item.rubric &&
            Number.isFinite(item.rubric.score) &&
            answers &&
            String(answers[item.id] || '').trim() === item.source
          )
        })
        .map(([, item]) => item.rubric.score)
      const counts = Object.entries(day.errorCounts || {}).filter(
        ([name, n]) => /^[a-záéíóúñü ]{1,40}$/i.test(name) && Number.isSafeInteger(n) && n > 0,
      )
      if (scores.length || counts.length)
        stats.push([
          Number(day.dayId),
          scores.length,
          scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : '',
          counts.map(([name, n]) => name + ': ' + n).join(' · '),
        ])
    }
    report.clearContents()
    report.getRange(1, 1, stats.length, 4).setValues(stats)
    SpreadsheetApp.flush()
    return reply({ ok: true, revision: next })
  } catch (_) {
    return reply({ ok: false })
  } finally {
    if (lock.hasLock()) lock.releaseLock()
  }
}
