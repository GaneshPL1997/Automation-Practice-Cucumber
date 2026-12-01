const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I click the New Tab button', async function () {
  const [tab] = await Promise.all([
    this.context.waitForEvent('page'),
    this.page.getByRole('button', { name: 'New Tab' }).click(),
  ]);
  await tab.waitForLoadState();
  this.newPage = tab;
});

When('I click the Popup Windows button', async function () {
  const [popup] = await Promise.all([
    this.page.waitForEvent('popup'),
    this.page.getByRole('button', { name: 'Popup Windows' }).click(),
  ]);
  await popup.waitForLoadState();
  this.newPage = popup;
});

Then('a new page should open with a URL', async function () {
  expect(this.newPage.url()).toBeTruthy();
  console.log('Opened:', this.newPage.url());
  await this.newPage.close();
});
