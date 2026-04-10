import PDFDocument from 'pdfkit';

async function streamToBuffer(stream: any): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const buffers: Buffer[] = [];
    stream.on('data', (data: Buffer) => buffers.push(data));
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
