const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// Each step registers a one-time dialog handler, then clicks the button.

When('I click the simple alert button and accept it', async function () {
  this.page.once('dialog', async (d) => {
    this.dialogMessage = d.message();
    await d.accept();
  });
  await this.page.locator('#alertBtn').click();
});

When('I click the confirm button and accept it', async function () {
  this.page.once('dialog', async (d) => {
    this.dialogMessage = d.message();
    await d.accept();
  });
  await this.page.locator('#confirmBtn').click();
});

When('I click the confirm button and dismiss it', async function () {
  this.page.once('dialog', async (d) => {
    this.dialogMessage = d.message();
    await d.dismiss();
  });
  await this.page.locator('#confirmBtn').click();
});

When('I click the prompt button and enter {string}', async function (text) {
  this.page.once('dialog', async (d) => {
    this.dialogMessage = d.message();
    await d.accept(text);
  });
  await this.page.locator('#promptBtn').click();
});

Then('the dialog message should be {string}', async function (message) {
  expect(this.dialogMessage).toBe(message);
});

Then('the result text should be {string}', async function (text) {
  await expect(this.page.locator('#demo')).toHaveText(text);
});

Then('the result text should contain {string}', async function (text) {
  await expect(this.page.locator('#demo')).toContainText(text);
});
