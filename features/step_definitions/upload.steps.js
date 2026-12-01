const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const os = require('os');

function makeTempFiles(names) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-'));
  return names.map((n) => {
    const p = path.join(dir, n);
    fs.writeFileSync(p, `content of ${n}`);
    return p;
  });
}

When('I upload the single file {string}', async function (name) {
  const [file] = makeTempFiles([name]);
  await this.page.locator('#singleFileInput').setInputFiles(file);
  await this.page.getByRole('button', { name: 'Upload Single File' }).click();
});

When('I upload the multiple files {string}', async function (names) {
  const files = makeTempFiles(names.split(',').map((n) => n.trim()));
  await this.page.locator('#multipleFilesInput').setInputFiles(files);
  await this.page.getByRole('button', { name: 'Upload Multiple Files' }).click();
});

Then('the single upload status should mention {string}', async function (name) {
  await expect(this.page.locator('#singleFileStatus')).toContainText(name);
});

Then('the multiple upload status should mention {string}', async function (name) {
  await expect(this.page.locator('#multipleFilesStatus')).toContainText(name);
});
