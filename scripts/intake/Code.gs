// Workspace adapter. Keep the sheet private. Only the Vercel function knows the tokens.
function setup() {
  const p = PropertiesService.getScriptProperties();
  let book = p.getProperty('BOOK');
  if (!book) {
    const header = ['Received (UTC)', 'Environment', 'Service', 'Reply to', 'Language', 'Issue', 'Expected / Frequency', 'Tried / Impact', 'Goal / Evidence', 'Evidence', 'Email', 'Request ID', 'Follow-up'];
    const sheet = Sheets.Spreadsheets.create({
      properties: { title: 'rossev.dev — Advisory requests' },
      sheets: [{ properties: { title: 'Requests', gridProperties: { frozenRowCount: 1 } },
        data: [{ rowData: [{ values: header.map(name => ({
          userEnteredValue: { stringValue: name },
          userEnteredFormat: { backgroundColor: { red: 0.78, green: 1, blue: 0.2 }, textFormat: { bold: true } }
        })) }], columnMetadata: header.map((_, i) => ({ pixelSize: [190, 105, 190, 220, 85, 290, 230, 230, 230, 230, 105, 130, 170][i] })) }]
      }]
    });
    book = sheet.spreadsheetId;
    p.setProperty('BOOK', book);
  }
  console.log('https://docs.google.com/spreadsheets/d/' + book + '/edit');
}

function response(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const denied = { saved: false };
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (_) { return response(denied); }
  if (!data || !/^[a-f0-9]{64}$/.test(data.token) || !/^[a-f0-9]{64}$/.test(data.id)) return response(denied);
  const p = PropertiesService.getScriptProperties();
  const hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, data.token)
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
  const env = ['production', 'preview'].find(name => p.getProperty(name) === hash);
  if (!env || !['call', 'diagnostics'].includes(data.service) || !['en', 'ru'].includes(data.lang)
      || typeof data.email !== 'string' || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(data.email)
      || !Array.isArray(data.answers) || data.answers.length !== (data.service === 'call' ? 5 : 4)
      || data.answers.some(a => typeof a !== 'string' || a.length > 1500) || !data.answers[0]) return response(denied);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return response(denied);
  try {
    const book = p.getProperty('BOOK');
    const values = Sheets.Spreadsheets.Values;
    const all = values.get(book, 'Requests!A2:L').values || [];
    const found = all.find(row => row[11] === data.id);
    if (found) return response({ saved: true, notified: found[10] === 'Sent', id: data.id });
    const recent = all.filter(row => row[1] === env && Date.parse(row[0]) > Date.now() - 3600000);
    if (recent.length >= 30 || recent.filter(row => row[3].toLowerCase() === data.email.toLowerCase()).length >= 3)
      return response({ saved: false, limited: true });
    const name = data.service === 'call' ? 'Technical Debugging Session' : 'Technical Diagnostics';
    const row = [new Date().toISOString(), env, name, data.email, data.lang, ...data.answers];
    while (row.length < 10) row.push('');
    row.push('Pending', data.id, 'New');
    const write = values.append({ values: [row] }, book, 'Requests!A:M', { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' });
    if (write.updates.updatedRows !== 1) return response(denied);
    let notified = false;
    try {
      const labels = data.service === 'call' ? ['Issue', 'Expected', 'Tried', 'Goal', 'Evidence'] : ['Question', 'Frequency', 'Impact', 'Evidence'];
      const body = data.answers.map((a, i) => labels[i] + '\n' + (a || '—')).join('\n\n');
      MailApp.sendEmail({
        // Sending from the account to its own alias skips the inbox. Workspace's
        // generic sender ignores Reply-To, so show the applicant's address first.
        to: 'advisory@rossev.dev', noReply: true, name: 'rossev.dev · Advisory',
        subject: (env === 'preview' ? '[Preview] ' : '') + name + ' · ' + data.id.slice(0, 8),
        body: 'Reply to the applicant at ' + data.email + '\nLanguage: ' + data.lang + '\n\n' + body
      });
      notified = true;
    } catch (_) { /* The saved request remains available even if the mail quota is exhausted. */ }
    try {
      const n = write.updates.updatedRange.match(/A(\d+):/)[1];
      values.update({ values: [[notified ? 'Sent' : 'Failed']] }, book, 'Requests!K' + n, { valueInputOption: 'RAW' });
    } catch (_) { /* Pending rows can be reconciled with the Inbox by request ID. */ }
    return response({ saved: true, notified, id: data.id });
  } finally {
    lock.releaseLock();
  }
}
