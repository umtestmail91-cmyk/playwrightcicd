export default class ConfirmationPagePOM {
	page: any;

	constructor(page: any) {
		this.page = page;
	}

	getThankYouHeading() {
		return this.page.getByRole('heading', { name: 'Thank you for your purchase today!' });
	}

	getConfirmationTable() {
		return this.page.locator('table');
	}

	getIdText() {
		return this.page.locator('table').getByText('Id');
	}

	getAmountText() {
		return this.page.locator('table').getByText('Amount');
	}

	getCardNumberText() {
		return this.page.locator('table').getByText('Card Number');
	}

	getStatusText() {
		return this.page.locator('table').getByText('Status');
	}
}
