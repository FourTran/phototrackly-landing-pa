import { test, expect } from '@playwright/test';

const guides = [
  ['schedule-multiple-property-photographers', 'weekly-studio-capacity-planner'],
  ['prevent-double-booked-photographers', 'weekly-studio-capacity-planner'],
  ['photographer-daily-shoot-capacity', 'weekly-studio-capacity-planner'],
  ['balance-photographer-editor-weekly-capacity', 'weekly-studio-capacity-planner'],
  ['real-estate-photography-job-profitability', 'photography-job-profit-calculator'],
  ['real-estate-photography-software-pricing-models', 'photography-software-pricing-calculator'],
];

for (const [guide, calculator] of guides) {
  test('article has a discoverable calculator: ' + guide, async ({ page }) => {
    await page.goto('/insights/' + guide);
    await expect(page.locator('article .in-related a[href="/resources/' + calculator + '"]')).toHaveCount(1);
  });
}

const tools = [
  ['capacity', 'weekly-studio-capacity-planner', 'New jobs requested', '25'],
  ['profit', 'photography-job-profit-calculator', 'Revenue per completed job', '600'],
  ['pricing', 'photography-software-pricing-calculator', 'Billable jobs per month', '40'],
];
for (const [id, slug, label, value] of tools) {
  test('free calculator works and offers attributable non-submission CTAs: ' + id, async ({ page }) => {
    await page.goto('/resources/' + slug + '?utm_source=synthetic&utm_content=external&email=private%40example.invalid');
    const input = page.getByRole('spinbutton', { name: label, exact: true });
    await input.fill(value);
    await expect(input).toHaveValue(value);
    await expect(page.locator('article [role="alert"]')).toHaveCount(0);
    const box = page.locator('article .resource-takeaway');
    await expect(box.getByRole('link', { name: 'Book a demo' })).toHaveAttribute('href', 'https://calendly.com/f4urtran/phototrackly-demo?utm_source=phototrackly&utm_medium=website&utm_campaign=calculator_demo&utm_content=calculator_' + id);
    const callback = box.getByRole('link', { name: 'Request a callback' });
    await expect(callback).toHaveAttribute('href', '/contact?utm_source=synthetic&utm_content=external&pt_calculator=' + id + '#early-access');
    await callback.click();
    await expect(page).toHaveURL(new RegExp('/contact\\?utm_source=synthetic&utm_content=external&pt_calculator=' + id + '#early-access$'));
    await expect(page.locator('#early-access').getByRole('link', { name: 'Book a demo' })).toHaveAttribute('href', /utm_content=calculator_/);
    // Do not submit the production lead form or visit Calendly.
  });
}
