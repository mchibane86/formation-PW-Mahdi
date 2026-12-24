import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartePage } from '../pages/CartePage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { uniqueName, uniqueLastName, randomPostalCode } from '../helpers/random'; 
 
 
test('commande complète', async ({ page }) => {
 
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartePage(page);
    const checkoutPage = new CheckoutPage(page);
 
    await loginPage.gotosaucedemo();
    await loginPage.login('standard_user', 'secret_sauce');
 
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
 
    await cartPage.checkout();
 
    await checkoutPage.fillInformation(uniqueName('Jean'), uniqueLastName('Dupont'), randomPostalCode());
    //console.log('Nom unique génerer: ', uniqueName('Jean'));
    //console.log('prenom unique génerer: ', uniqueLastName('Dupont'));
    //console.log('code postal aléatoire: ', randomPostalCode()););
    await checkoutPage.finish();
 
    await expect(checkoutPage.completeHeader)
        .toHaveText('Thank you for your order!');
 
});