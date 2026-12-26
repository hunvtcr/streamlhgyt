const { chromium } = require('playwright');

(async () => {
  const url = process.env.APP_URL || 'https://yfsysj90.streamlit.app';
  
  console.log(`正在访问: ${url}`);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(url, { 
      waitUntil: 'domcontentloaded', 
      timeout: 120000 
    });
    
    // 检测并点击唤醒按钮
    const wakeButton = page.getByRole('button', { name: /Yes, get this app back up!/i });
    
    if (await wakeButton.count() > 0) {
      console.log('检测到睡眠页面，正在点击唤醒按钮...');
      await wakeButton.click();
      await page.waitForTimeout(45000);  // 等待唤醒完成
      console.log('✅ 已成功点击唤醒按钮');
    } else {
      console.log('✅ 应用当前是清醒状态，无需操作');
    }
  } catch (err) {
    console.error('❌ 出错:', err.message);
  } finally {
    await browser.close();
  }
})();
