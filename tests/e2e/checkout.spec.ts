import { asCartTotal } from '../../src/utils/money';
import { expect, test } from '../fixtures';

test.describe('Checkout', () => {
  test('completes payment and clears the cart badge', async ({ coffeeMenu, checkout, payer }) => {
    await coffeeMenu.open();
    await coffeeMenu.addCoffee('Flat White');
    await coffeeMenu.expectCartCount(1);

    await checkout.pay(payer);

    await coffeeMenu.expectCartCount(0);
    await coffeeMenu.expectTotal(asCartTotal(0));
    await expect(checkout.successSnack).toBeVisible();
  });

  test('paidOrder fixture leaves an empty cart after purchase', async ({ paidOrder }) => {
    await paidOrder.expectCartCount(0);
    await paidOrder.expectTotal(asCartTotal(0));
  });
});
