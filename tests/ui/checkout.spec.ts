import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { checkoutCustomer, products, users } from '../../utils/testData';

test('user can complete an end-to-end checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.navigate();
  await loginPage.login(users.standard.username, users.standard.password);

  await inventoryPage.verifyLoaded();
  await inventoryPage.addProductToCart(products.backpack);
  await inventoryPage.openCart();

  await cartPage.verifyProduct(products.backpack);
  await cartPage.checkout();

  await checkoutPage.enterCustomerDetails(
    checkoutCustomer.firstName,
    checkoutCustomer.lastName,
    checkoutCustomer.postalCode
  );

  await checkoutPage.finishOrder();
  await checkoutPage.verifyOrderComplete();
});
