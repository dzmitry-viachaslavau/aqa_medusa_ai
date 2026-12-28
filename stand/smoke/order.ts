// Checks that the stand works: a guest buys a T-shirt with manual payment.
// This is a check of the stand, not a model for the tests in tests/.
import { chromium, expect } from '@playwright/test'

const STORE_URL = process.env.STORE_URL ?? 'http://localhost:8000'

// Google Chrome is already on the Mac and on GitHub runners, so nothing to download.
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage()
page.setDefaultTimeout(15_000)

try {
  await page.goto(`${STORE_URL}/dk/products/t-shirt`)
  await page.getByTestId('option-button').getByText('M', { exact: true }).click()
  await page.getByTestId('option-button').getByText('Black', { exact: true }).click()
  await page.getByTestId('add-product-button').click()
  await expect(page.getByRole('link', { name: 'Cart (1)' })).toBeVisible()

  await page.goto(`${STORE_URL}/dk/checkout?step=address`)
  await page.getByTestId('shipping-first-name-input').fill('Smoke')
  await page.getByTestId('shipping-last-name-input').fill('Test')
  await page.getByTestId('shipping-address-input').fill('Testvej 1')
  await page.getByTestId('shipping-postal-code-input').fill('2100')
  await page.getByTestId('shipping-city-input').fill('Copenhagen')
  await page.getByTestId('shipping-country-select').selectOption('dk')
  await page.getByTestId('shipping-email-input').fill('smoke@medusa.test')
  await page.getByTestId('submit-address-button').click()

  await page.getByTestId('delivery-option-radio').first().click()
  await page.getByTestId('submit-delivery-option-button').click()

  await page.getByText('Manual Payment').first().click()
  await page.getByTestId('submit-payment-button').click()
  await page.getByTestId('submit-order-button').click()

  await expect(page.getByTestId('order-complete-container')).toBeVisible({ timeout: 30_000 })
  const orderId = new URL(page.url()).pathname.split('/').at(-2)
  console.log(`Order placed: ${orderId}`)
} catch (error) {
  await page.screenshot({ path: 'failure.png', fullPage: true })
  console.error(`Failed at ${page.url()}, see failure.png`)
  throw error
} finally {
  await browser.close()
}
