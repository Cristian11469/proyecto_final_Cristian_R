const { test, expect } = require("./fixtures");
const checkoutData = require("../test-data/checkout-data.json");
test.use({ baseURL: process.env.SHOP_URL });

test("CP-CHECKOUT-01 Completar pedido con transferencia bancaria", async ({
  homePage,
  checkoutLoginPage,
  productPage,
  checkoutCartPage,
  billingPage,
  paymentPage,
}) => {
  await homePage.openProduct(checkoutData.product);

  await productPage.addToCart();
  await productPage.openCart();

  await checkoutCartPage.startCheckout();

  await checkoutLoginPage.login(
    process.env.LOGIN_USER,
    process.env.LOGIN_PASSWORD,
  );

  await checkoutLoginPage.continueAfterLogin();

  // await billingPage.waitForBillingPage();
  await billingPage.fillBilling(checkoutData.billing);
  await billingPage.continueToPayment();

  await paymentPage.chooseBankTransfer();

  await paymentPage.fillBankTransfer(
    checkoutData.bankTransfer.bankName,
    checkoutData.bankTransfer.accountName,
    checkoutData.bankTransfer.accountNumber,
  );

  await paymentPage.confirmOrder();

  await expect(paymentPage.orderConfirmation).toBeVisible();
});
