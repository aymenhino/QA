// Centralized Sauce Demo credentials for positive and negative login scenarios.
export const positiveUsers = [
	{
		username: 'standard_user',
		password: 'secret_sauce',
		description: 'standard user',
	},
	{
		username: 'problem_user',
		password: 'secret_sauce',
		description: 'problem user',
	},
	{
		username: 'performance_glitch_user',
		password: 'secret_sauce',
		description: 'performance glitch user',
	},
	{
		username: 'error_user',
		password: 'secret_sauce',
		description: 'error user',
	},
	{
		username: 'visual_user',
		password: 'secret_sauce',
		description: 'visual user',
	},
]

export const negativeUsers = [
	{
		username: 'locked_out_user',
		password: 'secret_sauce',
		description: 'locked out user',
		expectedError: 'Epic sadface: Sorry, this user has been locked out.',
	},
	{
		username: 'standard_user',
		password: 'invalid_password',
		description: 'valid username with invalid password',
		expectedError: 'Epic sadface: Username and password do not match any user in this service',
	},
	{
		username: 'invalid_username',
		password: 'secret_sauce',
		description: 'invalid username with valid password',
		expectedError: 'Epic sadface: Username and password do not match any user in this service',
	},
	{
		username: 'invalid_username',
		password: 'invalid_password',
		description: 'invalid username with invalid password',
		expectedError: 'Epic sadface: Username and password do not match any user in this service',
	},
	{
		username: '',
		password: 'secret_sauce',
		description: 'empty username',
		expectedError: 'Epic sadface: Username is required',
	},
	{
		username: 'standard_user',
		password: '',
		description: 'empty password',
		expectedError: 'Epic sadface: Password is required',
	},
	{
		username: '',
		password: '',
		description: 'empty username and empty password',
		expectedError: 'Epic sadface: Username is required',
	},
]

export const defaultCredentials = {
	username: 'standard_user',
	password: 'secret_sauce',
}

export default {
	positiveUsers,
	negativeUsers,
	defaultCredentials,
}
