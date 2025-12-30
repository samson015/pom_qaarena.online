import { expect } from '@playwright/test';

export class ShopMartPage {
  constructor(page) {
    this.page = page;
  }

  async gotoArena() {
    await this.page.goto('https://qaarena.online/arena');
  }

  async clickEcommercePractice() {
    await this.page
      .getByRole('link', { name: 'E-Commerce Simulator Practice' })
      .click();
  }

  // locators
  shopMartHeading() {
    return this.page.getByRole('heading', { name: 'ShopMart - E-Commerce' });
  }

  allProductsButton() {
    return this.page.getByRole('button', { name: 'All Products' });
  }

  electronicsButton() {
    return this.page.getByRole('button', { name: 'Electronics' });
  }

  sportsButton() {
    return this.page.getByRole('button', { name: 'Sports' });
  }

  homeButton() {
    return this.page.getByRole('button', { name: 'Home' });
  }

  accessoriesButton() {
    return this.page.getByRole('button', { name: 'Accessories' });
  }

  cartButton() {
    return this.page.getByRole('button', { name: 'Cart', exact: true });
  }

  searchBox() {
    return this.page.getByRole('textbox', { name: 'Search products...' });
  }

  productsCountText() {
    return this.page.getByText('Showing 8 products');
  }

  // actions
  async addFirstProductToCart() {
    await this.page.getByRole('button', { name: 'Add to Cart' }).first().click();
  }

  async addSecondProductToCart() {
    await this.page
      .locator('div')
      .filter({ hasText: '$199.998 in stockAdd to Cart' })
      .nth(5)
      .click();
  }

  async addThirdProductToCart() {
    await this.page.getByRole('button', { name: 'Add to Cart' }).nth(2).click();
  }

  async addFourthProductToCart() {
    await this.page.getByRole('button', { name: 'Add to Cart' }).nth(3).click();
  }

  async addFifthProductToCart() {
    await this.page.getByRole('button', { name: 'Add to Cart' }).nth(4).click();
  }

  // assertions
  async expectShopMartHeadingVisible() {
    await expect(this.shopMartHeading()).toBeVisible();
  }

  async expectAllProductsButtonVisible() {
    await expect(this.allProductsButton()).toBeVisible();
  }

  async expectElectronicsButtonVisible() {
    await expect(this.electronicsButton()).toBeVisible();
  }

  async expectSportsButtonVisible() {
    await expect(this.sportsButton()).toBeVisible();
  }

  async expectHomeButtonVisible() {
    await expect(this.homeButton()).toBeVisible();
  }

  async expectAccessoriesButtonVisible() {
    await expect(this.accessoriesButton()).toBeVisible();
  }

  async expectCartButtonVisible() {
    await expect(this.cartButton()).toBeVisible();
  }

  async expectSearchBoxVisible() {
    await expect(this.searchBox()).toBeVisible();
  }

  async expectProductsCountTextVisible() {
    await expect(this.productsCountText()).toBeVisible();
  }
}
