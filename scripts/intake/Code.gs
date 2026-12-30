// Workspace adapter. Keep the sheet private. Only the Vercel function knows the tokens.
const attributionHeader = ['Source', 'Medium', 'Campaign', 'Landing', 'Qualified', 'Paid USD', 'Paid UTC'];

// Run explicitly on an existing private ledger before updating the deployment.
function addAttributionColumns() {
  const book = PropertiesService.getScriptProperties().getProperty('BOOK');
  const api = Sheets.Spreadsheets;
  const sheet = api.get(book, { fields: 'sheets(properties)' }).sheets.find(s => s.properties.title === 'Requests');
  if (!sheet || sheet.properties.gridProperties.columnCount < 20) throw new Error('Check Requests layout');
  const sheetId = sheet.properties.sheetId;
  const values = api.Values;
  const header = values.get(book, 'Requests!K1:T1').values?.[0] || [];
  if (header[1] !== 'Request ID' || header[2] !== 'Follow-up') throw new Error('Unexpected ledger layout');
  if (attributionHeader.every((label, i) => header[i + 3] === label)) return;
  if (values.get(book, 'Requests!N:T', { valueRenderOption: 'FORMULA' }).values?.length)
    throw new Error('Columns N:T are already in use');
  const cells = api.get(book, {
    ranges: ['Requests!M1:T1'], fields: 'sheets(data(rowData(values(userEnteredFormat,userEnteredValue,dataValidation))))'
  }).sheets[0].data[0].rowData[0].values;
  if (cells.slice(1).some(c => c.userEnteredValue || c.dataValidation)) throw new Error('Check header cells');
  const requests = [{ updateCells: {
    start: { sheetId, rowIndex: 0, columnIndex: 13 },
    rows: [{ values: attributionHeader.map(label => ({
      userEnteredValue: { stringValue: label }, userEnteredFormat: cells[0].userEnteredFormat
    })) }],
    fields: 'userEnteredValue,userEnteredFormat'
  } }];
  [150, 110, 190, 300, 110, 110, 160].forEach((pixelSize, i) => requests.push({
    updateDimensionProperties: {
      range: { sheetId, dimension: 'COLUMNS', startIndex: 13 + i, endIndex: 14 + i },
      properties: { pixelSize }, fields: 'pixelSize'
    }
  }));
  api.batchUpdate({ requests }, book);
}

function setup() {
  const p = PropertiesService.getScriptProperties();
  let book = p.getProperty('BOOK');
  if (!book) {
    const header = ['Received (UTC)', 'Environment', 'Service', 'Reply to', 'Language', 'Issue', 'Expected / Frequency', 'Tried / Impact', 'Goal / Evidence', 'Evidence', 'Email', 'Request ID', 'Follow-up', ...attributionHeader];
    const sheet = Sheets.Spreadsheets.create({
      properties: { title: 'rossev.dev — Advisory requests' },
      sheets: [{ properties: { title: 'Requests', gridProperties: { frozenRowCount: 1 } },
        data: [{ rowData: [{ values: header.map(name => ({
          userEnteredValue: { stringValue: name },
          userEnteredFormat: { backgroundColor: { red: 0.78, green: 1, blue: 0.2 }, textFormat: { bold: true } }
        })) }], columnMetadata: header.map((_, i) => ({ pixelSize: [190, 105, 190, 220, 85, 290, 230, 230, 230, 230, 105, 130, 170, 150, 110, 190, 300, 110, 110, 160][i] })) }]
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
    const t = data.touch;
    const attribution = t ? [t.source, t.medium, t.campaign, t.landing] : ['unknown', 'unknown', '', ''];
    row.push(...attribution);
    const write = values.append({ values: [row] }, book, 'Requests!A:Q', { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' });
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
        body: 'Reply to the applicant at ' + data.email + '\nLanguage: ' + data.lang + '\nFirst touch (reported): ' + attribution.join(' / ') + '\n\n' + body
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
