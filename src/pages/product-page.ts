import { BasePage } from './base-page.ts'
import type { Locator, Page } from '@playwright/test'

const SIZES_NAME = 'Select Size'
const ADD_BUTTON_NAME = 'Add to cart'

/** Product page. */
export class ProductPage extends BasePage {
  private readonly sizes: Locator
  private readonly addButton: Locator

  constructor(page: Page) {
    super(page)
    this.sizes = page.getByRole('group', { name: SIZES_NAME })
    this.addButton = page.getByRole('button', { name: ADD_BUTTON_NAME })
  }

  /**
   * Opens the page of a product.
   *
   * @param handle - product name in the URL, comes from the API
   */
  async open(handle: string): Promise<void> {
    await this.page.goto(`/products/${handle}`)
  }

  /**
   * Chooses a size.
   *
   * @param size - size as written on the button, such as `M`
   */
  async chooseSize(size: string): Promise<void> {
    await this.sizes.getByText(size, { exact: true }).click()
  }

  /** Clicks "Add to cart". Does not wait until the item is in the cart. */
  async addToCart(): Promise<void> {
    await this.addButton.click()
  }
}
