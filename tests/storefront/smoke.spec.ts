import { expect, test } from '@playwright/test'

test('guest opens a product from the catalog', async ({page }) => {
    await page.goto('/')
    await page.getByRole('button', {name: 'Menu'}).click()
    await page.getByRole('link', {name: 'Store', exact: true}).click()

    const productCard = page.getByTestId('product-wrapper').first()
    const productTitle = await productCard.getByTestId('product-title').innerText()
    await productCard.click()

    await expect(page.getByRole('heading', {name: productTitle, exact: true})).toBeVisible()
    await expect(page.getByRole('button', {name: 'Add to cart'})).toBeEnabled()
})