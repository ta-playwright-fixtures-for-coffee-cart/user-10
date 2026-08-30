import { asCartTotal, sumPrices } from '../../src/utils/money';
import { test } from '../fixtures';

test.describe('Coffee menu', () => {
  test('adds a single espresso and updates cart badge + total', async ({
    menuWithEspresso,
    catalog,
  }) => {
    await menuWithEspresso.expectCartCount(1);
    await menuWithEspresso.expectTotal(asCartTotal(catalog.Espresso));
  });

  test('adds several drinks and shows the summed total', async ({ coffeeMenu, catalog }) => {
    const picks = ['Espresso', 'Americano', 'Cafe Latte'] as const;
    const expected = sumPrices(picks.map((name) => catalog[name]));

    await coffeeMenu.open();
    await coffeeMenu.addCoffees([...picks]);

    await coffeeMenu.expectCartCount(picks.length);
    await coffeeMenu.expectTotal(asCartTotal(expected));
  });
});
