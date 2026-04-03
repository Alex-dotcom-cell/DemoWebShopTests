// pages/HomePage.js
export default class HomePage {
  constructor(page) {
    this.page = page;
    // первый попавшийся "Add to cart" на странице
    this.addToCartButton = page.locator('input.button-2.product-box-add-to-cart-button').first();
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'networkidle' });
  }

  async addFirstProductToCart() {
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 30000 });
    await this.addToCartButton.click();
  }
}