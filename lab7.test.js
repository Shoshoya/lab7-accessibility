const { Builder, By } = require('selenium-webdriver');

let driver;

beforeAll(async () => {
  driver = await new Builder().forBrowser('chrome').build();
}, 30000);

afterAll(async () => {
  await driver.quit();
}, 30000);

// Тест 1: логотип
test('Перевірка логотипу на головній сторінці', async () => {
  await driver.get('https://rozetka.com.ua/');
  const logo = await driver.findElement(By.css('img[alt]'));
  const altText = await logo.getAttribute('alt');
  expect(altText).toMatch(/Rozetka/i);
}, 30000);

// Тест 2: пошукове поле
test('Перевірка пошукового поля', async () => {
  await driver.get('https://rozetka.com.ua/');
  const searchBox = await driver.findElement(By.name('search'));
  expect(searchBox).toBeDefined();
}, 30000);

// Тест 3: кнопка Купити на сторінці товару
test('Перевірка кнопки Купити', async () => {
  await driver.get('https://rozetka.com.ua/notebooks/c80004/');
  const buyButton = await driver.findElement(By.css('button.buy-button'));
  const ariaLabel = await buyButton.getAttribute('aria-label');
  expect(ariaLabel).toBeDefined();
}, 30000);
