import {expect, test} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage.js'
import {defaultCredentials, negativeUsers, positiveUsers} from '../data/users.js'
import {urls} from '../data/urls.js'

test.describe('Sauce Demo login', () => {
	test.describe('positive scenarios', () => {
		for (const user of positiveUsers) {
			test(`logs in successfully as ${user.description}`, async ({page}) => {
				const loginPage = new LoginPage(page)

				await loginPage.goto()
				await loginPage.login(user.username, user.password)

				await expect(page).toHaveURL(urls.inventory)
				await expect(page).toHaveTitle(/Swag Labs/)
			})
		}
	})

	test.describe('negative scenarios', () => {
		for (const user of negativeUsers) {
			test(`shows the correct error for ${user.description}`, async ({page}) => {
				const loginPage = new LoginPage(page)

				await loginPage.goto()
				await loginPage.login(user.username, user.password)

				await loginPage.expectErrorMessage(user.expectedError)
				await expect(page).toHaveURL(urls.base)
			})
		}

		test('shows an error when the password is invalid for a valid username', async ({page}) => {
			const loginPage = new LoginPage(page)

			await loginPage.goto()
			await loginPage.login(defaultCredentials.username, 'wrong_password')

			await loginPage.expectErrorMessage('Epic sadface: Username and password do not match any user in this service')
		})
	})
})
