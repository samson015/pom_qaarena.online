import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qaarena.online/arena');
  await page.getByRole('link', { name: 'School Management Automate' }).click();
  await expect(page.getByRole('button', { name: 'Enroll Student' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Students' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Courses' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'EduTrack - School Management' })).toBeVisible();
  await page.getByRole('button', { name: 'Enroll Student' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('john');
  await page.getByRole('textbox', { name: 'First Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('doe');
  await page.getByRole('textbox', { name: 'Last Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('johndoe@gmail.com');
  await page.getByRole('textbox', { name: 'Email Address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('+23345454565');
  await page.getByRole('textbox', { name: 'Date of Birth' }).fill('2025-12-16');
  await page.getByLabel('Select Course').selectOption('Physics');
  await page.getByRole('textbox', { name: 'Emergency Contact' }).click();
  await page.getByRole('textbox', { name: 'Emergency Contact' }).fill('+23543436565');
  await page.getByRole('main').getByRole('button', { name: 'Enroll Student' }).click();
  await page.getByRole('button', { name: 'Students' }).click();
  await page.getByRole('button', { name: 'Courses' }).click();
  await page.getByRole('button', { name: 'Register for Course' }).first().click();

});