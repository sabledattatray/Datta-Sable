const assert = require('node:assert/strict');

module.exports = async function checkLifecycle(page) {
  const section = page.locator('#data-lifecycle');
  await page.locator('#data-lifecycle[data-ready=true]').waitFor({ state: 'attached', timeout: 60000 });
  await section.scrollIntoViewIfNeeded();
  const selected = index => page.waitForFunction(index => document.querySelectorAll('#data-lifecycle [role=tab]')[index]?.getAttribute('aria-selected') === 'true', index);
  const tabs = section.getByRole('tab');
  assert.equal(await tabs.count(), 6, 'Six lifecycle stages remain available');
  for (let index = 0; index < 6; index++) {
    await tabs.nth(index).click();
    await selected(index);
    assert.equal(await tabs.nth(index).getAttribute('aria-selected'), 'true');
    assert.equal(await section.getByRole('tabpanel').getAttribute('aria-labelledby'), await tabs.nth(index).getAttribute('id'));
    assert.ok((await section.getByRole('tabpanel').locator('h3').innerText()).length > 10);
  }
  await tabs.nth(5).press('Home');
  await selected(0);
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true');
  await tabs.nth(0).press('ArrowLeft');
  await selected(5);
  assert.equal(await tabs.nth(5).getAttribute('aria-selected'), 'true');
  await tabs.nth(5).press('ArrowRight');
  await selected(0);
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true');
  await section.getByRole('button', { name: 'Previous lifecycle stage' }).click();
  await selected(5);
  assert.equal(await tabs.nth(5).getAttribute('aria-selected'), 'true');
  await section.getByRole('button', { name: 'Next lifecycle stage' }).click();
  await selected(0);
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true');
};
