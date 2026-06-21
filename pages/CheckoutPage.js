import {expect} from '@playwright/test'

// Page Object for the Sauce Demo checkout flow.
export class CheckoutPage {
	constructor(page) {
		this.page = page
		this.firstNameInput = page.getByPlaceholder('First Name')
		this.lastNameInput = page.getByPlaceholder('Last Name')
		this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code')
		this.continueButton = page.getByRole('button', {name: 'Continue'})
		this.finishButton = page.getByRole('button', {name: 'Finish'})
		this.completeHeader = page.getByRole('heading', {name: 'Thank you for your order!'})
		this.completeText = page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!', {
			exact: true,
		})
		this.subtotalLabel = page.locator('.summary_subtotal_label')
		this.taxLabel = page.locator('.summary_tax_label')
		this.totalLabel = page.locator('.summary_total_label')
	}

	async expectStepOneLoaded() {
		await expect(this.firstNameInput).toBeVisible()
		await expect(this.continueButton).toBeVisible()
	}

	async fillCustomerInformation(firstName, lastName, postalCode) {
		await this.firstNameInput.fill(firstName)
		await this.lastNameInput.fill(lastName)
		await this.postalCodeInput.fill(postalCode)
	}

	async continueToStepTwo() {
		await this.continueButton.click()
	}

	async expectStepTwoLoaded() {
		await expect(this.finishButton).toBeVisible()
		await expect(this.subtotalLabel).toBeVisible()
	}

	async expectPriceSummary() {
		await expect(this.subtotalLabel).toContainText('Item total')
		await expect(this.taxLabel).toContainText('Tax')
		await expect(this.totalLabel).toContainText('Total:')
	}

	async finishOrder() {
		await this.finishButton.click()
	}

	async expectCheckoutComplete() {
		await expect(this.completeHeader).toBeVisible()
		await expect(this.completeText).toBeVisible()
	}
}
