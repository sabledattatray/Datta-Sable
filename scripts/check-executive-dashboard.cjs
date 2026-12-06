const assert = require('node:assert/strict');

module.exports = async function checkExecutiveDashboard(page, width) {
  const report = page.getByRole('region', { name: 'Executive performance report', exact: true });
  await report.waitFor();
  const revenue = () => report.getByRole('region', { name: 'Gross revenue', exact: true }).innerText();
  await report.getByRole('button', { name: 'QTD', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[aria-label="Gross revenue"]').textContent.includes('$11.07M'));
  const qtd = await revenue();
  assert.match(qtd, /\$11\.07M/);
  assert.equal(await report.getByRole('button', { name: /^Inspect / }).count(), 9);
  await report.getByRole('button', { name: 'MTD', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[aria-label="Gross revenue"]').textContent.includes('$5.72M'));
  assert.notEqual(await revenue(), qtd);
  assert.equal(await report.getByRole('button', { name: /^Inspect / }).count(), 30);
  await report.getByRole('combobox', { name: 'Market', exact: true }).selectOption('Europe');
  assert.doesNotMatch(await revenue(), /\$5\.72M/);
  await report.getByRole('button', { name: 'Reset', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[aria-label="Gross revenue"]').textContent.includes('$49.34M'));
  await report.getByRole('button', { name: 'Focus view', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Executive performance report', exact: true });
  await dialog.waitFor();
  assert.ok(await page.locator('#main-content').evaluate(element => element.inert));
  if (width > 800) {
    const workspace = dialog.locator('[class*="workspace"]');
    assert.ok(await workspace.evaluate(element => element.scrollHeight <= element.clientHeight + 1), 'Desktop focus report fits without scrolling');
  }
  await dialog.getByRole('button', { name: 'Exit focus', exact: true }).press('Escape');
  await report.waitFor();
  assert.equal(await page.locator('#main-content').evaluate(element => element.inert), false);
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Focus view');
};
