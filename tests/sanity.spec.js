import {expect, test} from '@playwright/test'
import {CartPage} from '../pages/CartPage.js'
import {CheckoutPage} from '../pages/CheckoutPage.js'
import {InventoryPage} from '../pages/InventoryPage.js'
import {LoginPage} from '../pages/LoginPage.js'
import {defaultCredentials} from '../data/users.js'
import {urls} from '../data/urls.js'

test.describe('Sauce Demo sanity flow', () => {
	test('completes the full end-to-end purchase journey', async ({page}) => {
		const loginPage = new LoginPage(page)
		const inventoryPage = new InventoryPage(page)
		const cartPage = new CartPage(page)
		const checkoutPage = new CheckoutPage(page)
		const productsToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light']

		await test.step('Login', async () => {
			await loginPage.goto()
			await loginPage.login(defaultCredentials.username, defaultCredentials.password)
			await expect(page).toHaveURL(urls.inventory)
			await inventoryPage.expectLoaded()
		})

		await test.step('Inventory', async () => {
			await inventoryPage.addProducts(productsToBuy)
			await inventoryPage.expectCartCount(productsToBuy.length)
		})

		await test.step('Shopping cart', async () => {
			await inventoryPage.openCart()
			await expect(page).toHaveURL(urls.cart)
			await cartPage.expectLoaded()
			await cartPage.expectProductsInCart(productsToBuy)
		})

		await test.step('Checkout step one', async () => {
			await cartPage.checkout()
			await expect(page).toHaveURL(urls.checkoutStepOne)
			await checkoutPage.expectStepOneLoaded()
			await checkoutPage.fillCustomerInformation('John', 'Doe', '12345')
			await checkoutPage.continueToStepTwo()
		})

		await test.step('Checkout step two', async () => {
			await expect(page).toHaveURL(urls.checkoutStepTwo)
			await checkoutPage.expectStepTwoLoaded()
			await checkoutPage.expectPriceSummary()
			await checkoutPage.finishOrder()
		})

		await test.step('Checkout complete', async () => {
			await expect(page).toHaveURL(urls.checkoutComplete)
			await checkoutPage.expectCheckoutComplete()
		})
	})
})
