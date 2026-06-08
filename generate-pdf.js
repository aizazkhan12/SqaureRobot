const { chromium } = require('playwright-core');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const htmlPath = path.resolve(__dirname, 'report.html');
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });

  await page.pdf({
    path: path.resolve(__dirname, 'QA-Report-SquareRobot-Full.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' },
  });

  await browser.close();
  console.log('PDF generated: QA-Report-SquareRobot-Full.pdf');
})();
