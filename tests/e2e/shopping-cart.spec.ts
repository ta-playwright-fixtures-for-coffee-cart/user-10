import { asCartTotal, asUnitTimesQty } from '../../src/utils/money';
import { expect, test } from '../fixtures';

test.describe('Shopping cart', () => {
  test('shows empty state when nothing was added', async ({ shoppingCart }) => {
    await shoppingCart.open();
    await shoppingCart.expectEmpty();
    // Pay / Total control is rendered only when the cart has items
    await expect(shoppingCart.checkoutButton).toHaveCount(0);
  });

  test('lists added drinks and supports quantity controls', async ({
    coffeeMenu,
    shoppingCart,
    catalog,
  }) => {
    await coffeeMenu.open();
    await coffeeMenu.addCoffee('Cappuccino');
    await coffeeMenu.goToCart();

    await shoppingCart.expectItemVisible('Cappuccino');
    await expect(shoppingCart.itemRow('Cappuccino')).toContainText(
      asUnitTimesQty(catalog.Cappuccino, 1),
    );

    await shoppingCart.increaseItem('Cappuccino');
    await expect(shoppingCart.itemRow('Cappuccino')).toContainText(
      asUnitTimesQty(catalog.Cappuccino, 2),
    );
    await shoppingCart.expectTotal(asCartTotal(catalog.Cappuccino * 2));

    await shoppingCart.decreaseItem('Cappuccino');
    await shoppingCart.expectTotal(asCartTotal(catalog.Cappuccino));
  });

  test('removes an item completely', async ({ coffeeMenu, shoppingCart, catalog }) => {
    await coffeeMenu.open();
    await coffeeMenu.addCoffees(['Espresso', 'Mocha']);
    await coffeeMenu.goToCart();

    await shoppingCart.removeItem('Espresso');
    await expect(shoppingCart.itemRow('Espresso')).toHaveCount(0);
    await shoppingCart.expectItemVisible('Mocha');
    await shoppingCart.expectTotal(asCartTotal(catalog.Mocha));
  });
});
