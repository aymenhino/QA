import {expect} from '@playwright/test'

// Page Object for the Sauce Demo inventory page.
export class InventoryPage {
	constructor(page) {
		this.page = page
		this.title = page.getByText('Products', {exact: true})
		this.cartLink = page.locator('.shopping_cart_link')
		this.cartBadge = page.locator('.shopping_cart_badge')
		this.inventoryItems = page.locator('.inventory_item')
	}

	async expectLoaded() {
		await expect(this.title).toBeVisible()
		await expect(this.inventoryItems.first()).toBeVisible()
	}

	async addProductByName(productName) {
		const item = this.page.locator('.inventory_item', {
			has: this.page.getByText(productName, {exact: true}),
		})

		await expect(item).toBeVisible()
		await item.getByRole('button', {name: 'Add to cart'}).click()
	}

	async addProducts(productNames) {
		for (const productName of productNames) {
			await this.addProductByName(productName)
		}
	}

	async expectCartCount(expectedCount) {
		await expect(this.cartBadge).toHaveText(String(expectedCount))
	}

	async openCart() {
		await this.cartLink.click()
	}

	async expectCartLinkVisible() {
		await expect(this.cartLink).toBeVisible()
	}
}
