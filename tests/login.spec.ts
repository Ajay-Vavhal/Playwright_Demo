import { test, expect } from '@playwright/test'

test("login test case", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")
    await page.getByPlaceholder('Username').fill("Admin")
    await page.getByPlaceholder('Password').fill("admin123")
    await page.getByRole('button', { name: 'Login' }).click()
    const header = page.getByRole('heading', { name: 'Dashboard' })
    console.log("Header is: " + await header.innerText())
    await expect(header).toBeVisible()
})

test("login test case wit invalid credentials",async ({page}) =>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator('//input[@name="username"]').fill("Admin")
    await page.locator('//input[@name="password"]').fill("admin12345")
    await page.locator('//button[@type="submit"]').click()
    const errorMsg = await page.locator('//p[contains(@class,"oxd-alert-content-text")]').innerText()
    expect(errorMsg).toEqual("Invalid credentials")
})