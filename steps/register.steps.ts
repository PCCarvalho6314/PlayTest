import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Page } from 'playwright';

let page: Page;

Given('I am on the register page', async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto('https://example.com/register'); // Substitua pela URL real
});

When('I fill in {string} with {string} by datatest', async (field: string, value: string) => {
  await page.fill(`[data-test=${field}]`, value);
});

When('I select in {string} with {string} by datatest', async (field: string, value: string) => {
  await page.selectOption(`[data-test=${field}]`, { label: value });
});

When('I fill textarea in {string} with {string} by datatest', async (field: string, value: string) => {
  await page.fill(`[data-test=${field}]`, value);
});

When('I click {string} by datatest', async (button: string) => {
  await page.click(`[data-test=${button}]`);
});

Then('I should see the email error message', async () => {
  const errorMessage = await page.textContent('[data-test=email-error]');
  if (!errorMessage || !errorMessage.includes('Invalid email')) {
    throw new Error('Email error message not displayed');
  }
});

Then('the page is refreshed', async () => {
  await page.waitForNavigation();
});

Then('I see in {string} with {string} by datatest', async (field: string, value: string) => {
  const fieldValue = await page.inputValue(`[data-test=${field}]`);
  if (fieldValue !== value) {
    throw new Error(`Expected ${field} to have value ${value}, but got ${fieldValue}`);
  }
});