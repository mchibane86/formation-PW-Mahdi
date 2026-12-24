import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';

// une fonction reutilisable
test.describe('Login test' , () =>{

  test('connexion réussie',async({page})=> {
  // connexion reussi
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username, connexion.password);
    await expect(page.locator('.title')).toHaveText('Products');
    /*
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', {exact: true})).toBeVisible();*/
  });



  // se connecter avec un utilisateur bloqué
  test('Login avec compte bloqué', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login('locked_out_user', 'secret_sauce'); 
    //await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });


  // essayer de se connecter avec un mauvais mot de passe
  test('Mauvais mot de passe', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login('standard_user', '1234'); 
    await page.locator('#login-button').click();
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
  });

  //cas de test avec boucle pour tester plusieurs combinaisons de login et mot
test('Login avec plusieurs combinaisons', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotosaucedemo();

  for (const user of users) {
    await loginPage.login(user.username, user.password);

    console.log(`Test de connexion avec ${user.username} et ${user.password}`); // ces guillumer avec le $ on les mis avec ALT GR + 7
    console.log(`Message d'erreur attendu: ${user.error}`);
  }
}); // fin de boucle for

}); // fin de describe





