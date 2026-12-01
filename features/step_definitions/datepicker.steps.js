const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I pick day {int} from the jQuery date picker', async function (day) {
  await this.page.locator('#datepicker').click();
  await this.page
    .locator('.ui-datepicker-calendar a', { hasText: new RegExp(`^${day}$`) })
    .first()
    .click();
});

When('I enter {string} in the native date field', async function (date) {
  await this.page.locator('#txtDate').fill(date);
});

Then('the jQuery date picker should contain day {int}', async function (day) {
  await expect(this.page.locator('#datepicker')).toHaveValue(new RegExp(`/${day}/`));
});

Then('the native date field should have value {string}', async function (date) {
  await expect(this.page.locator('#txtDate')).toHaveValue(date);
});
