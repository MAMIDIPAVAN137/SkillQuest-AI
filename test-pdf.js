const PDFDocument = require('pdfkit');

async function streamToBuffer(stream) {
  return new Promise((resolve, reject) => {
    const buffers = [];
    stream.on('data', (data) => buffers.push(data));
    stream.on('end', () => resolve(Buffer.concat(buffers)));
    stream.on('error', reject);
  });
}

async function test1() {
  const doc = new PDFDocument();
  doc.text("Hello");
  doc.end();
  const buf = await streamToBuffer(doc);
  console.log("test1", buf.length);
}

test1().catch(e => console.error("test1 err", e));
