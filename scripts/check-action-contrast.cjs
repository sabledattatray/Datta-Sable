// Check computed action colors directly: axe can skip some clipped/animated text.
module.exports = async function checkActionContrast(page) {
  const failures = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const rgb = value => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
    };
    const luminance = channels => channels.map(value => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    }).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    const failures = [];
    for (const control of document.querySelectorAll('a, button, [role="button"]')) {
      const style = getComputedStyle(control);
      const bounds = control.getBoundingClientRect();
      if (!bounds.width || !bounds.height || style.visibility === 'hidden' || control.matches(':disabled, [aria-disabled="true"]')) continue;
      const background = rgb(style.backgroundColor);
      // The site's blue filled actions; transparent and image-backed controls
      // require separate background compositing and remain covered by axe.
      if (background.length !== 3 || style.backgroundColor.startsWith('rgba') || background[2] <= background[0] + 30 || background[2] <= background[1] + 20) continue;
      const walker = document.createTreeWalker(control, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim()) continue;
        const parent = node.parentElement;
        const textStyle = getComputedStyle(parent);
        if (textStyle.visibility === 'hidden' || !parent.getClientRects().length) continue;
        const foreground = rgb(textStyle.color);
        const lights = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        const ratio = (lights[0] + 0.05) / (lights[1] + 0.05);
        const large = parseFloat(textStyle.fontSize) >= 24 || (parseFloat(textStyle.fontSize) >= 18.66 && parseInt(textStyle.fontWeight, 10) >= 700);
        if (ratio + 0.01 < (large ? 3 : 4.5)) failures.push({ text: node.textContent.trim().slice(0, 80), foreground: textStyle.color, background: style.backgroundColor, ratio: +ratio.toFixed(2) });
      }
    }
    return failures;
  });
  if (failures.length) throw new Error('Unreadable blue action text: ' + JSON.stringify(failures.slice(0, 8)));
};
