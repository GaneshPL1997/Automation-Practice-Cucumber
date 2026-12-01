const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I type {string} in Field1 and double click Copy Text', async function (text) {
  await this.page.locator('#field1').fill(text);
  await this.page.getByRole('button', { name: 'Copy Text' }).dblclick();
});

Then('Field2 should contain {string}', async function (text) {
  await expect(this.page.locator('#field2')).toHaveValue(text);
});

When('I drag the draggable element onto the drop target', async function () {
  await this.page.locator('#draggable').dragTo(this.page.locator('#droppable'));
});

Then('the drop target should say {string}', async function (text) {
  await expect(this.page.locator('#droppable')).toContainText(text);
});

When('I hover over the Point Me button', async function () {
  await this.page.locator('.dropbtn').hover();
});

Then('the {string} hover link should be visible', async function (name) {
  await expect(this.page.getByRole('link', { name })).toBeVisible();
});
