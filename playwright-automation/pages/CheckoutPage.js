class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.errorMessage = page.locator('[data-test="error"]');
    this.completeMessage = page.getByText('Thank you for your order!');
  }

  async startCheckout() {
    await this.checkoutButton.click();
  }

  async submitCustomerInformation(customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async completeOrder(customer) {
    await this.startCheckout();
    await this.submitCustomerInformation(customer);
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
