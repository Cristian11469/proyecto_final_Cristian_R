class BillingPage {
  constructor(page) {
    this.page = page;

    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');

    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');

    this.proceedToPayment = page.locator('[data-test="proceed-3"]');
  }

  async waitForBillingPage() {
    await this.country.waitFor({ state: "visible" });
  }

  async fillBilling(data) {
    await this.country.selectOption({ label: data.country });
    await this.postalCode.fill(data.postalCode);
    await this.houseNumber.fill(data.houseNumber);
  }

  async continueToPayment() {
    await this.proceedToPayment.click();
  }
}

module.exports = {
  BillingPage,
};
