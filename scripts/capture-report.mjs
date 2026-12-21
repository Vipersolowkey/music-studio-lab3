import {chromium} from '@playwright/test';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
for(const [selector,name] of [['.drum-layout','01-drum-kit'],['.piano-panel','02-piano'],['.arena-banner','03-arena'],['.drop-grid','04-airdrops'],['.arena-data','05-leaderboard']]){const el=page.locator(selector);await el.scrollIntoViewIfNeeded();await el.screenshot({path:`docs/screenshots/${name}.png`,animations:'disabled'});}
await browser.close();
