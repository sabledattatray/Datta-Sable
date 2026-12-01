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

// Presentation only: keep the CMS copy, images, anchors and interactive markers.
export function polishInitiativeArticle<T extends { content: string }>(post: T): T {
  const $ = load(post.content, null, false);
  const opening = $.root().children('div').first();
  if (opening.find('p').first().text().includes('DEVELOPMENT INITIATIVE')) {
    opening.addClass('initiative-intro').removeAttr('style');
    opening.children('p').removeAttr('style');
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
  });
  $('#technology-benefits').nextUntil('h2').filter('ul').addClass('initiative-outcomes');
  $('#independent-consultant').nextUntil('h2').filter('ul').addClass('initiative-outcomes');
  $('#who-should-apply').nextUntil('h2').filter('ul').addClass('initiative-outcomes');
  $('#faq').nextUntil('h2').filter('p').addClass('initiative-faq');
  $('#portfolio-case-studies').nextUntil('h2').filter('div').has('article').addClass('initiative-portfolio');
  $('#indicative-pricing').nextUntil('h2').filter('div').has('table').addClass('initiative-pricing');
  $('#final-cta').nextUntil('h2').filter('div').first().addClass('initiative-closing').removeAttr('style');
  $('p,div').filter((_, e) => $(e).children('a[href^="#apply-"]').length > 0).addClass('initiative-actions');

  return { ...post, content: $.root().html() || post.content };
}
