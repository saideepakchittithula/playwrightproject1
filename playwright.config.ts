const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    browserName: 'chromium',
    channel: 'chrome',     
    headless: false,       
    slowMo: 500            
  }
});
