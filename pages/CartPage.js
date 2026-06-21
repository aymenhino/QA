import {expect} from '@playwright/test'

// Page Object for the Sauce Demo cart page.
export class CartPage {
	constructor(page) {
		this.page = page
		this.cartItems = page.locator('.cart_item')
		this.checkoutButton = page.getByRole('button', {name: 'Checkout'})
	}

	async expectLoaded() {
		await expect(this.cartItems.first()).toBeVisible()
	}

	async expectProductsInCart(productNames) {
		for (const productName of productNames) {
			await expect(this.page.getByText(productName, {exact: true})).toBeVisible()
		}
	}

	async checkout() {
		await this.checkoutButton.click()
	}

	async expectCheckoutButtonVisible() {
		await expect(this.checkoutButton).toBeVisible()
	}
}
