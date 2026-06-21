import {expect} from '@playwright/test'

// Page Object for the Sauce Demo login page.
export class LoginPage {
	constructor(page) {
		this.page = page
		this.usernameInput = page.getByPlaceholder('Username')
		this.passwordInput = page.getByPlaceholder('Password')
		this.loginButton = page.getByRole('button', {name: 'Login'})
		this.errorMessage = page.locator('[data-test="error"]')
	}

	async goto() {
		await this.page.goto('/')
		await expect(this.loginButton).toBeVisible()
	}

	async login(username, password) {
		await this.usernameInput.fill(username)
		await this.passwordInput.fill(password)
		await this.loginButton.click()
	}

	async loginWithCredentials(credentials) {
		await this.login(credentials.username, credentials.password)
	}

	async expectErrorMessage(expectedMessage) {
		await expect(this.errorMessage).toBeVisible()
		await expect(this.errorMessage).toHaveText(expectedMessage)
	}

	async clearForm() {
		await this.usernameInput.fill('')
		await this.passwordInput.fill('')
	}
}
