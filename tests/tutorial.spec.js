import { test } from '@playwright/test';
import { ShopMartPage } from '../pages/shopMart.page';

test('test', async ({ page }) => {
  const shopMart = new ShopMartPage(page);

  await shopMart.gotoArena();
  await shopMart.clickEcommercePractice();
  await shopMart.expectShopMartHeadingVisible();
  await shopMart.expectAllProductsButtonVisible();
  await shopMart.expectElectronicsButtonVisible();
  await shopMart.expectSportsButtonVisible();
  await shopMart.expectHomeButtonVisible();
  await shopMart.expectAccessoriesButtonVisible();
  await shopMart.expectCartButtonVisible();
  await shopMart.expectSearchBoxVisible();
  await shopMart.expectProductsCountTextVisible();
  await shopMart.addFirstProductToCart();
  await shopMart.addSecondProductToCart();
  await shopMart.addThirdProductToCart();
  await shopMart.addFourthProductToCart();
  await shopMart.addFifthProductToCart();
});
