const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Then('the book table should have {int} rows including the header', async function (count) {
  await expect(this.page.locator('table[name="BookTable"] tr')).toHaveCount(count);
});

Then('the book table headers should be {string}', async function (headers) {
  const actual = await this.page.locator('table[name="BookTable"] th').allTextContents();
  expect(actual).toEqual(headers.split(',').map((h) => h.trim()));
});

When('I tick the first row on every page of the product table', async function () {
  const pages = this.page.locator('#pagination li a');
  const total = await pages.count();
  expect(total).toBeGreaterThan(1);

  for (let i = 0; i < total; i++) {
    await pages.nth(i).click();
    const firstRow = this.page.locator('#productTable tbody tr').first();
    await expect(firstRow).toBeVisible();
    const checkbox = firstRow.locator('input[type="checkbox"]');
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }
});

Then('the product table should have been paged through successfully', async function () {
  // The assertions are made while paging; this step documents the expected outcome.
  await expect(this.page.locator('#productTable')).toBeVisible();
});
