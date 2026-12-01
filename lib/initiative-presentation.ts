import { load } from 'cheerio';

// Small, self-contained line icons keep the CMS presentation independent of image requests.
const SERVICE_ICONS = [
  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
  '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 14h3m-3 3h6M6 6.5h.01M9 6.5h.01"/>',
  '<path d="m3 4 2 1 3 12h10l3-9H6M9 21h.01M18 21h.01"/><path d="M11 4h7m-3-3v6"/>',
  '<path d="M3 7h11v11H3zM14 11h4l3 4v3h-7M5 7V4h7"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6m2 3c2 1 2 3 2 6"/>',
  '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 16v-3m5 3V8m5 8v-6"/>',
  '<path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z"/>',
  '<rect x="5" y="6" width="14" height="14" rx="4"/><path d="M12 3v3M2 12h3m14 0h3M9 11h.01M15 11h.01M9 16h6"/><circle cx="12" cy="2" r="1"/>',
  '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6V3h8v3M3 12a24 24 0 0 0 18 0m-9 0v4"/>',
  '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v9"/>',
  '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 3v18M8 9h13M13 14h4m-4 3h2"/>',
  '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
];

const SERVICE_OUTCOMES = [
  'Turn visitors into enquiries', 'Bring your product idea to life',
  'Make buying feel effortless', 'Keep your operations connected',
  'Give your team a clearer workflow', 'Make decisions with clearer data',
  'Get time back from repetitive work', 'Put practical AI to work',
  'Make your expertise stand out', 'Build a better learning experience',
  'Give every enquiry a next step', 'Build around the way you work',
];

// Presentation only: keep the CMS copy, images, anchors and interactive markers.
export function polishInitiativeArticle<T extends { content: string }>(post: T): T {
  const $ = load(post.content, null, false);
  const opening = $.root().children('div').first();
  if (opening.find('p').first().text().includes('DEVELOPMENT INITIATIVE')) {
    opening.addClass('initiative-intro').removeAttr('style');
    opening.children('p').removeAttr('style');
  }

  const about = $('#about-datta-sable');
  if (about.length) {
    about.after(`<aside class="initiative-developer" aria-label="Meet your developer">
      <img src="/images/author.webp" alt="Datta Sable" width="112" height="112" loading="lazy">
      <div class="initiative-developer-copy">
        <span class="initiative-kicker">YOUR IDEA. A DIRECT COLLABORATION.</span>
        <h3>Hi, I'm Datta Sable.</h3>
        <span class="initiative-developer-role">Full-Stack Development · UI/UX · BI &amp; Automation</span>
        <p>I connect thoughtful interfaces with the systems behind them—so your website looks considered and works for your business.</p>
        <div class="initiative-actions"><a class="initiative-hire-action" href="#apply-custom">Discuss My Project</a><a href="/portfolio">Explore My Work</a></div>
      </div>
    </aside>`);
  }

  const offers = $('#special-offers').nextUntil('h2').filter('h3');
  offers.each((index, element) => {
    const heading = $(element);
    const body = heading.nextUntil('h2,h3').filter('p').filter((_, p) => !$(p).find('a').length);
    const card = $('<article class="initiative-offer"></article>');
    if (index === 0) card.addClass('initiative-offer-featured');
    heading.before(card);
    card.append(heading, ...body.toArray());
  });

  const capabilities = $('#project-types').nextUntil('h2').filter('ul').addClass('initiative-capabilities');
  capabilities.children('li').each((index, element) => {
    const item = $(element);
    if (item.children('.initiative-service-icon').length) return;
    const title = item.children('strong').first();
    const description = $('<span class="initiative-service-description"></span>');
    description.append(item.contents().filter((_, node) => node !== title[0]));
    item.append(description);
    item.prepend(`<span class="initiative-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${SERVICE_ICONS[index % SERVICE_ICONS.length]}</svg></span>`);
    if (SERVICE_OUTCOMES[index]) title.before($('<span class="initiative-service-outcome"></span>').text(SERVICE_OUTCOMES[index]));
  });
  $('#technology-benefits').nextUntil('h2').filter('ul').addClass('initiative-outcomes');
  const collaboration = $('#independent-consultant').nextUntil('h2').filter('ul').addClass('initiative-collaboration');
  collaboration.children('li').each((index, element) => {
    $(element).prepend(`<span class="initiative-collaboration-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${SERVICE_ICONS[[4, 5, 1][index % 3]]}</svg></span>`);
  });
  if (collaboration.length) {
    collaboration.append('<li><span class="initiative-collaboration-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/></svg></span>' +
      '<strong>Design reviews &amp; handover:</strong> Review the experience together, then receive a walkthrough and documentation when your project is ready.</li>');
    $('#independent-consultant').after('<p class="initiative-collaboration-lead">What working together feels like: a clear conversation, thoughtful decisions, and a build you understand.</p>');
  }
  $('#who-should-apply').nextUntil('h2').filter('ul').addClass('initiative-outcomes');
  $('#faq').nextUntil('h2').filter('p').addClass('initiative-faq');
  $('#portfolio-case-studies').nextUntil('h2').filter('div').has('article').addClass('initiative-portfolio');
  const pricing = $('#indicative-pricing').nextUntil('h2').filter('div').has('table').addClass('initiative-pricing').removeAttr('style');
  pricing.find('table').each((_, element) => {
    const table = $(element).removeAttr('style').attr('role', 'table');
    table.prepend('<caption><span class="initiative-pricing-eyebrow">PLAN YOUR NEXT CHAPTER</span><strong>Compare your starting points.</strong><span class="initiative-pricing-caption">Indicative pricing · Final scope agreed in writing</span></caption>');
    const labels = table.find('thead th').map((_, cell) => $(cell).text().trim()).get();
    table.find('thead').attr('role', 'rowgroup');
    table.find('tbody').attr('role', 'rowgroup');
    table.find('thead th').removeAttr('style').attr({ scope: 'col', role: 'columnheader' });
    table.find('tr').attr('role', 'row').removeAttr('style');
    table.find('tbody tr').each((index, row) => {
      const cells = $(row).children('td,th');
      $(row).attr('data-launch-offer', index < 2 ? 'true' : 'false');
      cells.each((column, cell) => {
        const item = $(cell).removeAttr('style');
        const value = item.text().trim();
        item.empty().attr('role', 'cell');
        if (column === 0) {
          item.addClass('initiative-plan-cell');
          item.append(`<span class="initiative-plan-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${SERVICE_ICONS[[0, 4, 1, 2, 11][index % 5]]}</svg></span>`);
          item.append($('<strong class="initiative-plan-name"></strong>').text(value));
        } else {
          item.prepend($('<span class="initiative-pricing-mobile-label" aria-hidden="true"></span>').text(labels[column] || ''));
          if (column === 1) {
            item.addClass('initiative-plan-price');
            const price = value.match(/^(.*?)\s*(\([^)]*\))$/);
            item.append($('<strong></strong>').text(price ? price[1].trim() : value));
            if (price) item.append($('<span class="initiative-price-note"></span>').text(price[2]));
          } else if (column === 3) {
            item.addClass('initiative-plan-timeline').append($('<span class="initiative-timeline-pill"></span>').text(value));
          } else {
            item.addClass('initiative-plan-scope').append($('<span></span>').text(value));
          }
        }
      });
    });
  });
  const closing = $('#final-cta').nextUntil('h2').filter('div').first().addClass('initiative-closing').removeAttr('style');
  if (closing.length) {
    closing.children('p').first().addClass('initiative-kicker');
    closing.children('p').first().after('<h3>Have an idea worth building?</h3>');
    closing.children('p').eq(1).text('A new business idea, a website ready for a better experience, or a workflow that could work smarter—tell me what you have in mind. We can start with a clear scope and the right next step.');
    const custom = closing.find('a[href="#apply-custom"]').first();
    if (custom.length) {
      custom.text('Discuss My Project').addClass('initiative-hire-action').removeAttr('style');
      custom.parent().prepend(custom);
      custom.siblings('a').addClass('initiative-secondary-action').removeAttr('style');
    }
  }
  $('p,div').filter((_, e) => $(e).children('a[href^="#apply-"]').length > 0).addClass('initiative-actions');

  return { ...post, content: $.root().html() || post.content };
}
