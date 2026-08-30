import { asCartTotal, sumPrices } from '../../src/utils/money';
import { expect, test } from '../fixtures';

/**
 * Promo appears when cart item count hits multiples of 3 (3, 6, 9, ...).
 * Discounted Mocha costs $4 when the offer is accepted.
 */
test.describe('Lucky day promo', () => {
  test('offers discounted mocha on every 3rd item and can be accepted', async ({
    cartReadyForPromo,
    catalog,
  }) => {
    const thirdDrink = 'Cafe Latte' as const;
    const baseTotal = sumPrices([catalog.Espresso, catalog.Americano, catalog[thirdDrink]]);

    await cartReadyForPromo.addCoffee(thirdDrink);

    await expect(cartReadyForPromo.promoBanner).toBeVisible();
    await expect(cartReadyForPromo.promoBanner).toContainText('Mocha for $4');

    const accepted = await cartReadyForPromo.acceptPromoIfVisible();
    expect(accepted).toBe(true);

    await cartReadyForPromo.expectCartCount(4);
    await cartReadyForPromo.expectTotal(asCartTotal(baseTotal + catalog['(Discounted) Mocha']));
  });

  test('keeps original total when promo is declined', async ({ cartReadyForPromo, catalog }) => {
    const thirdDrink = 'Cafe Latte' as const;
    const baseTotal = sumPrices([catalog.Espresso, catalog.Americano, catalog[thirdDrink]]);

    await cartReadyForPromo.addCoffee(thirdDrink);

    const declined = await cartReadyForPromo.declinePromoIfVisible();
    expect(declined).toBe(true);

    await cartReadyForPromo.expectCartCount(3);
    await cartReadyForPromo.expectTotal(asCartTotal(baseTotal));
  });
});
