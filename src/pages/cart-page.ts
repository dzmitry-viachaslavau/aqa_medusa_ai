import { BasePage } from './base-page.ts'
import type { Locator, Page } from '@playwright/test'

const TOTAL_ID = 'cart-total'

/** Cart page. */
export class CartPage extends BasePage {
  /** Total price of the cart. */
  readonly total: Locator

  constructor(page: Page) {
    super(page)
    this.total = page.getByTestId(TOTAL_ID)
  }

  /**
   * Returns the cart row of a product.
   *
   * @param title - product title
   */
  item(title: string): Locator {
    return this.page.getByRole('row').filter({ hasText: title })
  }

  /**
   * Returns the quantity dropdown of a product.
   *
   * @param title - product title
   */
  quantity(title: string): Locator {
    return this.item(title).getByRole('combobox')
  }
}
