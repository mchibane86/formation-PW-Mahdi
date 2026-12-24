// import { test as base, expect } from "@playwright/test"; --aprés avoir intaler BDD on mis le nouveau import ligne 2
import { test as base} from 'playwright-bdd';
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartePage } from "../pages/CartePage";
import { CheckoutPage } from "../pages/CheckoutPage";
 
 
 
// 1. La liste de nos fixtures et leur type
type MyFixtures = {
    loginPage: LoginPage;
    // ... d'autres fixtures si nécessaire
    inventoryPage: InventoryPage;
    cartePage: CartePage;
    checkoutPage: CheckoutPage;
   
};
 
// 2. On étend le test de Playwright
export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
 
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
   
    cartePage: async ({ page }, use) => {
        await use(new CartePage(page));
    },
 
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
 
 
});
 
// 3. On ré-exporte expect expect pour tout importer d'ici
export { expect } from "@playwright/test";