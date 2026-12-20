import { expect, test } from '@playwright/test'

test('starter guide can be opened and closed', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Your app starts here' })).toBeVisible()
  await page.getByRole('button', { name: 'Show setup guide' }).click()
  await expect(page.getByRole('region', { name: 'Setup guide' })).toBeVisible()
  await page.getByRole('button', { name: 'Hide setup guide' }).click()
  await expect(page.getByRole('region', { name: 'Setup guide' })).toHaveCount(0)
})
