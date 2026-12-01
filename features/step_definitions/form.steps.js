const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I enter name {string}, email {string}, phone {string} and address {string}',
  async function (name, email, phone, address) {
    await this.page.locator('#name').fill(name);
    await this.page.locator('#email').fill(email);
    await this.page.locator('#phone').fill(phone);
    await this.page.locator('#textarea').fill(address);
  });

When('I select gender {string}', async function (gender) {
  await this.page.locator(`#${gender.toLowerCase()}`).check();
});

When('I select the days {string}', async function (days) {
  for (const day of days.split(',').map((d) => d.trim().toLowerCase())) {
    await this.page.locator(`#${day}`).check();
  }
});

When('I select country {string}', async function (country) {
  await this.page.locator('#country').selectOption({ label: country });
});

When('I select the colors {string}', async function (colors) {
  await this.page.locator('#colors').selectOption(colors.split(',').map((c) => c.trim()));
});

When('I select the animal {string}', async function (animal) {
  await this.page.locator('#animals').selectOption(animal);
});

Then('the name field should contain {string}', async function (name) {
  await expect(this.page.locator('#name')).toHaveValue(name);
});

Then('gender {string} should be selected and {string} should not', async function (on, off) {
  await expect(this.page.locator(`#${on.toLowerCase()}`)).toBeChecked();
  await expect(this.page.locator(`#${off.toLowerCase()}`)).not.toBeChecked();
});

Then('the day {string} should be checked', async function (day) {
  await expect(this.page.locator(`#${day.toLowerCase()}`)).toBeChecked();
});

Then('the country field should have value {string}', async function (value) {
  await expect(this.page.locator('#country')).toHaveValue(value);
});
