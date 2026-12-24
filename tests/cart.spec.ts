import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartePage } from '../pages/CartePage';
/* // ancient code // new code after update with class
test('Ajouter un produit au panier', async ({ page }) => {
    // se connecter
    await page.goto('https://www.saucedemo.com/');
    await page.locator("#user-name").fill('standard_user');
    await page.locator("#password").fill('secret_sauce');
    await page.locator("#login-button").click();
    // une fois
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', {exact: true})).toBeVisible();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack');
    await expect(page.getByText('$29.99')).toHaveText('$29.99');
  });*///test("ajouter un produit au panier", async ({ page }) => { ...
test("ajouter un produit au panier", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartePage(page);

  //connexion

  await loginPage.gotosaucedemo();
  await loginPage.login("standard_user", "secret_sauce");

  //ajouter un produit au panier

  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText("1");

  // ouvrir le panier et vérifier que le produit est présent
  await inventoryPage.openCart();
  await expect(cartPage.items).toHaveCount(1);
});


  

