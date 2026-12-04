import test from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';

const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const envelope = { from: 'app@example.com', to: 'reader@example.com' };

for (const mode of ['defaults', 'reused message attachments']) {
  test(`inline images do not leak through ${mode} (GHSA-w5r8-mmxv-957g)`, async () => {
    const attachments = [{ filename: 'logo.txt', content: 'logo' }];
    const transport = nodemailer.createTransport(
      { streamTransport: true, buffer: true, attachDataUrls: true },
      mode === 'defaults' ? { attachments } : undefined,
    );
    const shared = mode === 'defaults' ? {} : { attachments };
    try {
      const first = await transport.sendMail({ ...envelope, ...shared, html: `<img src="${png}">` });
      assert.match(first.message.toString(), /image-1\.png/);
      const later = await transport.sendMail({ ...envelope, ...shared, html: '<p>A separate message</p>' });
      assert.doesNotMatch(later.message.toString(), /image-1\.png/);
      assert.equal(attachments.length, 1);
      assert.equal(attachments[0].content, 'logo');
    } finally {
      transport.close();
    }
  });
}

test('undecodable data URLs remain HTML instead of being opened as file paths', async () => {
  const transport = nodemailer.createTransport({ streamTransport: true, buffer: true, attachDataUrls: true });
  try {
    const result = await transport.sendMail({ ...envelope, html: '<img src="data:x;y">' });
    assert.match(result.message.toString(), /data:x;y/);
  } finally {
    transport.close();
  }
});
