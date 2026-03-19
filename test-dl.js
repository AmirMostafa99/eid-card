const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // inject card into localstorage
  await page.goto('http://localhost:8080/');
  await page.evaluate(() => {
    localStorage.setItem('eid-cards', JSON.stringify([{
      id: "1",
      senderName: "Manager",
      employeeName: "Amir",
      companyName: "Acme Corp",
      message: "Happy Eid",
      template: 0,
      slug: "Amir-123",
      createdAt: new Date().toISOString()
    }]));
  });

  // go to card view
  await page.goto('http://localhost:8080/card/Amir-123');

  // wait for animation to settle
  await page.waitForTimeout(1000);

  // set up download listener
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('button:has-text("تحميل البطاقة")')
  ]);

  const path = await download.path();
  const size = fs.statSync(path).size;
  console.log(`Downloaded image size: ${size} bytes`);
  
  if (size < 1000) {
    console.log("Image is likely corrupted or empty!");
  } else {
    console.log("Image is fine.");
  }
  
  await browser.close();
})();
