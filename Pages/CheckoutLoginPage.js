class CheckoutLoginPage {
  constructor(page) {
    this.page = page;

    this.guestTab = page.locator('a[href="#guest-tab"]');

    this.guestEmail = page.locator('[data-test="guest-email"]');
    this.guestName = page.getByPlaceholder("Your first name");
    this.guestLastName = page.getByPlaceholder("Your last name");

    this.guestButton = page.locator('[data-test="guest-submit"]');
  }

  async continueAsGuest() {
    await this.guestTab.click();

    await this.guestEmail.fill("prueba@test.com");
    await this.guestName.fill("Cristian");
    await this.guestLastName.fill("Ruiz");

    await this.guestButton.click();
  }
}

module.exports = {
  CheckoutLoginPage,
};
