import type { Locator, Page } from '@playwright/test'

const CART_LINK_ID = 'nav-cart-link'

/** Base class of the page objects. Holds the header, which every page has. */
export abstract class BasePage {
  /** Cart link in the header, shows the number of items: `Cart (1)`. */
  readonly cartLink: Locator
  protected readonly page: Page

  constructor(page: Page) {
    this.page = page
    this.cartLink = page.getByTestId(CART_LINK_ID)
  }
}
