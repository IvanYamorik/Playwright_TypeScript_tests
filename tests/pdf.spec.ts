import { test, expect } from '@playwright/test';
import { PDFParse } from 'pdf-parse';

//use pdf-parce: in terminal: npm i pdf-parse --save-dev

test('pdf testing', async ({ page }) => {
  const parser = new PDFParse({ url: 'https://www.princexml.com/samples/invoice-plain/index.pdf' });

  const result = await parser.getText();
  console.log(result.text);

  //assertion using regular expression
  const invoiceRegex = /Invoice\s*number:\s*(\d+)/i;
  // Match "Invoice number: 161126" and capture the digits
  const match = result.text.match(invoiceRegex);
  // Assert the label + value exist
  expect(match, 'Invoice number label should be present in PDF').not.toBeNull();
  // Assert the captured invoice number
  expect(match![1]).toBe('161126');
});

test('pdf download & parsing testing', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/extra-components/pdf-download');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download PDF' }).click(),
  ]);

  //Create a buffer to read the downloaded PDF
  const buffer = await download.createReadStream().then((stream) => {
    return new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      stream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
      stream.on('error', reject);
      stream.on('end', () => resolve(Buffer.concat(chunks)));
    });
  });

  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  const invoiceRegex = /Invoice\s*number:\s*(\d+)/i;
  const match = result.text.match(invoiceRegex);
  expect(match, 'Invoice number label should be present in PDF').not.toBeNull();
  // Assert the captured invoice number
  expect(match![1]).toBe('161126');
});
