import { test, expect } from '@playwright/test'

test("frames test case", async ({ page }) => {
    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
    const frame = page.frameLocator('[name="packageListFrame"]')
    await frame.locator("//a[normalize-space()='java.lang']").click()
    await expect(page.frameLocator('[name="packageFrame"]').getByRole('heading', { name: 'java.lang' })).toBeVisible()

})