import { test as base, expect } from '@playwright/test';
import { COFFEE_CATALOG, type CoffeeName } from '../../src/data/coffee-catalog';
import { DEFAULT_PAYER, type PaymentProfile } from '../../src/data/payment-profiles';
import { CheckoutDialog } from '../../src/pages/CheckoutDialog';
import { CoffeeMenuPage } from '../../src/pages/CoffeeMenuPage';
import { ShoppingCartPage } from '../../src/pages/ShoppingCartPage';

type AppFixtures = {
  coffeeMenu: CoffeeMenuPage;
  shoppingCart: ShoppingCartPage;
  checkout: CheckoutDialog;
  catalog: typeof COFFEE_CATALOG;
  payer: PaymentProfile;
  /** Menu open with Espresso already in the cart. */
  menuWithEspresso: CoffeeMenuPage;
  /** Two drinks in cart — the next add triggers the lucky-day promo. */
  cartReadyForPromo: CoffeeMenuPage;
  /** One drink ordered and paid; cart badge is empty again. */
  paidOrder: CoffeeMenuPage;
  /** Auto: attaches a short annotation with the test title. */
  annotateTest: void;
};

export const test = base.extend<AppFixtures>({
  coffeeMenu: async ({ page }, use) => {
    await use(new CoffeeMenuPage(page));
  },

  shoppingCart: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },

  checkout: async ({ page }, use) => {
    await use(new CheckoutDialog(page));
  },

  // Playwright requires `{}` even when no deps are used (no-empty-pattern disabled).
  // eslint-disable-next-line no-empty-pattern -- fixture API
  catalog: async ({}, use) => {
    await use(COFFEE_CATALOG);
  },

  // eslint-disable-next-line no-empty-pattern -- fixture API
  payer: async ({}, use) => {
    await use(DEFAULT_PAYER);
  },

  menuWithEspresso: async ({ coffeeMenu }, use) => {
    await coffeeMenu.open();
    await coffeeMenu.addCoffee('Espresso');
    await use(coffeeMenu);
  },

  cartReadyForPromo: async ({ coffeeMenu }, use) => {
    const starter: CoffeeName[] = ['Espresso', 'Americano'];
    await coffeeMenu.open();
    await coffeeMenu.addCoffees(starter);
    await use(coffeeMenu);
  },

  paidOrder: async ({ coffeeMenu, checkout, payer }, use) => {
    await coffeeMenu.open();
    await coffeeMenu.addCoffee('Flat White');
    await checkout.pay(payer);
    await use(coffeeMenu);
  },

  annotateTest: [
    // eslint-disable-next-line no-empty-pattern -- fixture API
    async ({}, use, testInfo) => {
      testInfo.annotations.push({
        type: 'note',
        description: `Running: ${testInfo.title}`,
      });
      console.log(`[auto] ${testInfo.titlePath.join(' › ')}`);
      await use();
    },
    { auto: true },
  ],
});

export { expect };
