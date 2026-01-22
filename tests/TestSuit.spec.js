const { test } = require('@playwright/test');

test.describe('Login Test Suite', () => {
  require('./Login.spec');
  // require('./Registration.spec');
  // require('./Dashboard.spec');
});