const { setWorldConstructor, World, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(30 * 1000);

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.context = null;
    this.page = null;
    this.dialogMessage = null; // last dialog text seen
    this.newPage = null;       // last tab/popup opened
  }
}

setWorldConstructor(CustomWorld);
