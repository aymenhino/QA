import {defineConfig, devices} from '@playwright/test'
import dotenv from 'dotenv'

dotenv.config({quiet: true})

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 2 : undefined,
	reporter: [
		['list'],
		[
			'html',
			{
				open: 'never',
				outputFolder: 'playwright-report',
			},
		],
		[
			'allure-playwright',
			{
				resultsDir: 'allure-results',
			},
		],
		['junit', {outputFile: 'test-results/results.xml'}],
	],
	use: {
		baseURL: 'https://www.saucedemo.com',
		trace: 'on-first-retry',
	},
	projects: [
		{
			name: 'chromium',
			use: {
				...devices['Desktop Chrome'],
			},
		},
	],
})
