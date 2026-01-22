
import { faker } from '@faker-js/faker';

// Allow only letters and spaces
function cleanName(name) {
  return name.replace(/[^A-Za-z ]/g, '').trim();
}

export function generateRandomUser() {
  const rawFirstName = faker.person.firstName();
  const rawLastName = faker.person.lastName();

  const firstName = cleanName(rawFirstName);
  const lastName = cleanName(rawLastName);

  const email = `${firstName}.${lastName}`.toLowerCase() + '@yopmail.com';

  const startingDigit = faker.helpers.arrayElement(['6', '7', '8', '9']);
  const phone = startingDigit + faker.string.numeric(9);

  return {
    name: `${firstName} ${lastName}`,
    email,
    phone,
  };
}

module.exports = { generateRandomUser };



/**
 * Fetches the forgot-password / temp password text from Yopmail.
 * Pass Playwright `page` (or any page) from your test/POM.
 */

