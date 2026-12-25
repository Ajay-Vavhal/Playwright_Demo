import { test, expect } from "@playwright/test"

test("Multiple Tab Tesst case", async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', { name: 'OrangeHRM, Inc' }).click()
    ])

    await newpage.getByPlaceholder('Your email address').fill('test@test.com')
    await newpage.waitForTimeout(2000)
    await newpage.close()
    await page.bringToFront()
    await page.getByPlaceholder('Username').fill("Admin")
    await page.getByPlaceholder('Password').fill("admin123")
    await page.getByRole('button', { name: 'Login' }).click()
    const header = page.getByRole('heading', { name: 'Dashboard' })
    console.log("Header is: " + await header.innerText())
    await expect(header).toBeVisible()
})