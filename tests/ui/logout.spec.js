import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../utils/testData';

test.describe('Authentication', () => {
  test('standard user can log out successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);

    await inventoryPage.verifyLoaded();
    await inventoryPage.logout();

    await loginPage.verifyLoggedOut();
  });
});
