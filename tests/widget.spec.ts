import { test, expect } from '@playwright/test';
import { WidgetPage } from './widget.page';

test.describe('Uchi.ru widget ', () => {
  let widgetPage: WidgetPage;

  test.beforeEach(async ({ page }) => {
    widgetPage = new WidgetPage(page);

    // open uchi.ru main page
    await page.goto('/');

    // close cookies popup
    await page.click('._UCHI_COOKIE__button');
  });

  test('opens', async () => {
    await widgetPage.openWidget();

    await expect(widgetPage.getWidgetBody()).toBeVisible();
  });

  test('has correct title', async () => {
    await widgetPage.openWidget();

    const articles = widgetPage.getPopularArticles();

    await articles.first().click();

    await widgetPage.clickWriteToUs();

    await expect(widgetPage.wrapper().locator(WidgetPage.selector.HEADER_TEXT)).toHaveText('Связь с поддержкой');
  });
  
  test('opens registration page with correct title', async ({ page }) => {
    await widgetPage.clickRegister();

    await expect(page).toHaveTitle('Добро пожаловать на Uchi.ru!');
  });
});
