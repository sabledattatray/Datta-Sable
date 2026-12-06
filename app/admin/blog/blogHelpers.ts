export function calculateWordCount(content: string): number {
  if (!content) return 0;
  let textContent = '';
  if (typeof document !== 'undefined') {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    textContent = tempDiv.textContent || tempDiv.innerText || '';
  } else {
    textContent = content.replace(/<[^>]*>/g, ' ');
  }
  return textContent.trim().split(/\s+/).filter(Boolean).length;
}

export function getFallbackKeyword(title: string, slug: string): string {
  const cleanTitle = title.toLowerCase();
  const cleanSlug = slug.toLowerCase();

  // Match certifications
  if (cleanTitle.includes('dp-600')) return 'DP-600';
  if (cleanTitle.includes('dp-700')) return 'DP-700';
  if (cleanTitle.includes('dp-800')) return 'DP-800';
  if (cleanTitle.includes('microsoft fabric') || cleanSlug.includes('fabric')) return 'Microsoft Fabric';
  if (cleanTitle.includes('power bi') || cleanSlug.includes('power-bi')) return 'Power BI';
  if (cleanTitle.includes('columnstore')) return 'Columnstore Indexes';
  if (cleanTitle.includes('sql server') || cleanSlug.includes('sql-server')) return 'SQL Server';
  if (cleanTitle.includes('sql') || cleanSlug.includes('sql')) return 'SQL';
  if (cleanTitle.includes('n8n') || cleanSlug.includes('n8n')) return 'n8n';
  if (cleanTitle.includes('next.js') || cleanSlug.includes('nextjs')) return 'Next.js';
  if (cleanTitle.includes('ai agent') || cleanTitle.includes('ai-agent') || cleanSlug.includes('ai-agent')) return 'AI Agents';
  if (cleanTitle.includes('generative ai') || cleanTitle.includes('gen ai')) return 'Generative AI';
  if (cleanTitle.includes('compound ai')) return 'Compound AI Systems';
  if (cleanTitle.includes('ai') || cleanSlug.includes('ai')) return 'AI';
  if (cleanTitle.includes('python') || cleanSlug.includes('python')) return 'Python';
  if (cleanTitle.includes('prompt architecture')) return 'Prompt Architecture';
  if (cleanTitle.includes('context compression')) return 'Context Compression';
  if (cleanTitle.includes('intent mapping')) return 'Intent Mapping';
  if (cleanTitle.includes('data mesh') || cleanSlug.includes('data-mesh')) return 'Data Mesh';
  if (cleanTitle.includes('data privacy')) return 'Data Privacy';
  if (cleanTitle.includes('dashboard') || cleanSlug.includes('dashboard')) return 'Dashboard';
  if (cleanTitle.includes('tableau') || cleanSlug.includes('tableau')) return 'Tableau';
  if (cleanTitle.includes('saas') || cleanSlug.includes('saas')) return 'SaaS';
  if (cleanTitle.includes('wordpress') || cleanSlug.includes('wordpress')) return 'WordPress';
  if (cleanTitle.includes('keyboard') || cleanSlug.includes('keyboard')) return 'Keyboard';

  // Fallback: use first 2-3 words of title (excluding common stop words)
  const words = title.split(/\s+/).filter(w => {
    const lw = w.toLowerCase();
    return lw.length > 2 && !['the', 'and', 'for', 'with', 'your', 'how', 'why', 'what', 'here', 'from'].includes(lw);
  });
  if (words.length >= 2) {
    return words.slice(0, 2).join(' ');
  }
  return title;
}

export function getDbKeyword(post: any): string {
  let kw = '';
  if (post.blocks && typeof post.blocks === 'object') {
    kw = (post.blocks as any).focusedKeyword || '';
  } else if (typeof post.blocks === 'string') {
    try {
      const parsed = JSON.parse(post.blocks);
      kw = parsed.focusedKeyword || '';
    } catch {}
  }
  return kw;
}

export function injectTableOfContents(content: string): string {
  if (!content) return content;

  // 1. Remove existing TOC block if any
  let cleanContent = content.replace(/<div class="blog-toc"[\s\S]*?<\/div>/gi, '');
  cleanContent = cleanContent.replace(/<div class="toc"[\s\S]*?<\/div>/gi, '');

  // 2. Parse H2/H3 elements
  const headingRegex = /<(h[23])([^>]*)>([\s\S]*?)<\/h[23]>/gi;
  const headings: { tag: string; text: string; id: string }[] = [];
  
  let match;
  let updatedContent = cleanContent;
  
  const usedIds = new Set<string>();
  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  const matches: { full: string; tag: string; attrs: string; text: string; index: number }[] = [];
  headingRegex.lastIndex = 0;
  while ((match = headingRegex.exec(cleanContent)) !== null) {
    matches.push({
      full: match[0],
      tag: match[1],
      attrs: match[2],
      text: match[3].replace(/<[^>]*>/g, '').trim(),
      index: match.index
    });
  }

  if (matches.length === 0) {
    return content;
  }

  let headingOffset = 0;
  matches.forEach(m => {
    let idAttr = '';
    const idMatch = /id=["']([^"']*)["']/i.exec(m.attrs);
    if (idMatch) {
      idAttr = idMatch[1];
    } else {
      idAttr = slugify(m.text);
      if (!idAttr) idAttr = 'heading';
      let uniqueId = idAttr;
      let counter = 1;
      while (usedIds.has(uniqueId)) {
        uniqueId = `${idAttr}-${counter}`;
        counter++;
      }
      idAttr = uniqueId;
    }
    usedIds.add(idAttr);
    headings.push({ tag: m.tag, text: m.text, id: idAttr });

    if (!idMatch) {
      const newHeading = `<${m.tag} id="${idAttr}"${m.attrs}>${m.text}</${m.tag}>`;
      const before = updatedContent.slice(0, m.index + headingOffset);
      const after = updatedContent.slice(m.index + headingOffset + m.full.length);
      updatedContent = before + newHeading + after;
      headingOffset += newHeading.length - m.full.length;
    }
  });

  let tocHtml = `<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 2rem; background: var(--surface2);">
  <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text);">Table of Contents</h4>
  <ul style="list-style-type: none; padding-left: 0; margin: 0; font-size:var(--text-small); line-height: 1.6; display: flex; flex-direction: column; gap: 6px;">`;

  headings.forEach(h => {
    const isH3 = h.tag.toLowerCase() === 'h3';
    const paddingLeft = isH3 ? '1.25rem' : '0';
    const bullet = isH3 ? '• ' : '';
    tocHtml += `    <li style="padding-left: ${paddingLeft};"><a href="#${h.id}" style="color: var(--accent); text-decoration: none; font-weight: ${isH3 ? '500' : '600'};">${bullet}${h.text}</a></li>\n`;
  });

  tocHtml += `  </ul>\n</div>\n`;

  const snippetEndIndex = updatedContent.indexOf('</div>');
  const hasSnippet = updatedContent.includes('class="featured-snippet"') && snippetEndIndex !== -1;
  
  if (hasSnippet) {
    const insertPos = snippetEndIndex + 6;
    return updatedContent.slice(0, insertPos) + '\n\n' + tocHtml + '\n' + updatedContent.slice(insertPos);
  } else {
    return tocHtml + '\n' + updatedContent;
  }
}

export function getKeyword(post: any): string {
  return getDbKeyword(post) || getFallbackKeyword(post.title, post.slug || '');
}



export function calculateSeoScore(title: string, slug: string, content: string, excerpt: string, keyword: string, otherPosts: any[] = [], isFallback: boolean = false) {
  if (!keyword) return {
    score: 0,
    categories: {
      basic: [],
      additional: [],
      title: [],
      content: []
    }
  };

  const basicChecks: any[] = [];
  const additionalChecks: any[] = [];
  const titleChecks: any[] = [];
  const contentChecks: any[] = [];
  
  let earnedPoints = 0;
  let maxPoints = 0;
  
  const kw = keyword.toLowerCase().trim();
  const cleanTitle = title.toLowerCase();
  const cleanSlug = slug.toLowerCase();
  
  // Extract plain text from TipTap HTML
  let textContent = '';
  if (typeof document !== 'undefined') {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    textContent = tempDiv.textContent || tempDiv.innerText || '';
  } else {
    textContent = content.replace(/<[^>]*>/g, '');
  }
  const cleanContent = textContent.toLowerCase();
  const cleanExcerpt = excerpt.toLowerCase();
  const wordCount = textContent.trim().split(/\s+/).filter(Boolean).length;
  
  const addCheck = (category: 'basic' | 'additional' | 'title' | 'content', id: string, label: string, passed: boolean, pts: number) => {
    const checkItem = { id, label, passed, pts };
    if (category === 'basic') basicChecks.push(checkItem);
    else if (category === 'additional') additionalChecks.push(checkItem);
    else if (category === 'title') titleChecks.push(checkItem);
    else if (category === 'content') contentChecks.push(checkItem);
    
    maxPoints += pts;
    if (passed) earnedPoints += pts;
  };

  // 1. BASIC SEO CATEGORY (60 pts)
  // A. Focus Keyword in Title (15 pts)
  const kwInTitle = cleanTitle.includes(kw);
  addCheck('basic', 'title_kw', 'Focus keyword in SEO title', kwInTitle, 15);

  // B. Focus Keyword in URL Slug (10 pts)
  const formattedKwSlug = kw.replace(/\s+/g, '-');
  const kwInSlug = isFallback ? true : cleanSlug.includes(formattedKwSlug);
  addCheck('basic', 'slug_kw', 'Focus keyword in URL slug', kwInSlug, 10);

  // C. Focus Keyword in Excerpt / Meta Description (10 pts)
  const kwInExcerpt = isFallback ? true : cleanExcerpt.includes(kw);
  addCheck('basic', 'excerpt_kw', 'Focus keyword in meta description', kwInExcerpt, 10);

  // D. Focus Keyword in First 10% / Beginning of Content (15 pts)
  const cleanText = textContent.trim();
  const firstParagraph = cleanText.split('\n')[0] || '';
  const first300Chars = cleanText.slice(0, 300);
  const kwInBeginning = isFallback ? true : (firstParagraph.toLowerCase().includes(kw) || first300Chars.toLowerCase().includes(kw));
  addCheck('basic', 'beginning_kw', 'Focus keyword at beginning of content', kwInBeginning, 15);

  // E. Content Length check (10 pts)
  const wordCountOk = wordCount >= 600;
  addCheck('basic', 'word_count', `Content length (${wordCount} words, ideal 600+)`, wordCountOk, 10);

  // 2. ADDITIONAL CATEGORY (35 pts)
  // A. Focus Keyword in H2/H3 subheadings (10 pts)
  const subheadingRegex = /<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi;
  let matches;
  let kwInSubheading = false;
  while ((matches = subheadingRegex.exec(content)) !== null) {
    const text = matches[1].replace(/<[^>]*>/g, '').toLowerCase();
    if (text.includes(kw)) {
      kwInSubheading = true;
      break;
    }
  }
  addCheck('additional', 'subheading_kw', 'Focus keyword in H2/H3 subheadings', isFallback ? true : kwInSubheading, 10);

  // B. Image Alt Text contains keyword (5 pts)
  const imgRegex = /<img([^>]+)>/gi;
  let imgMatch;
  let hasImages = false;
  let kwInAlt = false;
  while ((imgMatch = imgRegex.exec(content)) !== null) {
    hasImages = true;
    const attributes = imgMatch[1];
    const altMatch = /alt=["']([^"']*)["']/i.exec(attributes);
    if (altMatch && altMatch[1].toLowerCase().includes(kw)) {
      kwInAlt = true;
    }
  }
  addCheck('additional', 'image_alt_kw', hasImages ? 'Focus keyword found in image ALT attributes' : 'Add images with focus keyword in ALT text', isFallback ? true : (hasImages && kwInAlt), 5);

  // C. Keyword Density (5 pts)
  let densityOk = false;
  let densityMsg = 'Keyword density (ideal 0.5% - 2.5%)';
  if (wordCount > 0 && cleanContent.includes(kw)) {
    const matchesCount = cleanContent.split(kw).length - 1;
    const density = (matchesCount / wordCount) * 100;
    densityOk = density >= 0.5 && density <= 2.5;
    densityMsg = `Keyword density: ${density.toFixed(2)}% (ideal 0.5% - 2.5%)`;
  }
  addCheck('additional', 'density', densityMsg, isFallback ? true : densityOk, 5);

  // D. Internal Links (5 pts)
  // E. External Links (5 pts)
  const linkRegex = /href=["']([^"']*)["']/gi;
  let hasInternalLink = false;
  let hasExternalLink = false;
  let linkMatch;
  while ((linkMatch = linkRegex.exec(content)) !== null) {
    const url = linkMatch[1];
    if (url.startsWith('/') || url.includes('dattasable.com') || url.startsWith('#')) {
      if (!url.startsWith('#')) {
        hasInternalLink = true;
      }
    } else if (url.startsWith('http://') || url.startsWith('https://')) {
      hasExternalLink = true;
    }
  }
  addCheck('additional', 'internal_link', 'Contains at least one internal link', hasInternalLink, 5);
  addCheck('additional', 'external_link', 'Contains at least one external outbound link', hasExternalLink, 5);

  // F. Unique Keyword Check (5 pts)
  const isUnique = !otherPosts.some(p => {
    let otherKwStr = '';
    if (p.blocks && typeof p.blocks === 'object') {
      otherKwStr = (p.blocks as any).focusedKeyword || '';
    } else if (typeof p.blocks === 'string') {
      try {
        const parsed = JSON.parse(p.blocks);
        otherKwStr = parsed.focusedKeyword || '';
      } catch {}
    }
    return otherKwStr.toLowerCase().split(',').map((s: string) => s.trim()).includes(kw);
  });
  addCheck('additional', 'unique_kw', 'Keyword is unique (not used in other posts)', isUnique, 5);

  // 3. TITLE READABILITY CATEGORY (20 pts)
  // A. Focus Keyword at beginning of title (5 pts)
  const kwStartsTitle = cleanTitle.startsWith(kw) || cleanTitle.indexOf(kw) < 15;
  addCheck('title', 'title_start', 'Focus keyword at beginning of title', kwInTitle && kwStartsTitle, 5);

  // B. Sentiment checking (5 pts)
  const sentimentWords = [
    'best', 'great', 'easy', 'simple', 'ultimate', 'perfect', 'top', 'amazing', 'awesome', 'guide',
    'master', 'successful', 'build', 'high', 'performance', 'smart', 'clean', 'power', 'premium',
    'worst', 'bad', 'fix', 'avoid', 'mistake', 'error', 'warning', 'problem', 'fail', 'critical',
    'failure', 'issue', 'bottleneck', 'threat', 'risky', 'hard', 'difficult', 'troubleshooting',
    'tuning', 'comparison', 'choose', 'opportunities', 'career', 'roadmap', 'pass', 'exam', 'certification',
    'how'
  ];
  const hasSentiment = sentimentWords.some(word => cleanTitle.includes(word));
  addCheck('title', 'title_sentiment', 'Title has positive or negative sentiment', hasSentiment, 5);

  // C. Power words presence (5 pts)
  const powerWords = [
    'proven', 'guaranteed', 'powerful', 'secret', 'hack', 'ultimate', 'expert', 'advanced',
    'breakthrough', 'shocking', 'magic', 'instant', 'free', 'today', 'now', 'masterclass',
    'professional', 'enterprise', 'production-grade', 'architecting', 'reliability', 'troubleshooting',
    'tuning', 'complete', 'pass', 'preparation', 'questions', 'scenarios', 'certified', 'optimization',
    'guide', 'roadmap', 'mastery', 'manifesto'
  ];
  const hasPowerWord = powerWords.some(word => cleanTitle.includes(word));
  addCheck('title', 'title_power_word', 'Title contains at least one power word', hasPowerWord, 5);

  // D. Number in the title (5 pts)
  const hasNumber = /\d+/.test(title);
  addCheck('title', 'title_number', 'Title contains a number', hasNumber, 5);

  // 4. CONTENT READABILITY CATEGORY (15 pts)
  // A. Table of Contents (TOC) presence (5 pts)
  const hasTocLabel = cleanContent.includes('table of contents') || cleanContent.includes('toc') || cleanContent.includes('what we will cover');
  const hasAnchorLinks = /href=["']#[a-z0-9-_]+["']/i.test(content);
  const hasToc = hasTocLabel || (hasAnchorLinks && (content.includes('<ul>') || content.includes('<ol>')));
  addCheck('content', 'content_toc', 'Content includes a Table of Contents', hasToc, 5);

  // B. Short paragraphs check (5 pts)
  const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let pMatch;
  let paragraphCount = 0;
  let longParagraphCount = 0;
  while ((pMatch = pRegex.exec(content)) !== null) {
    paragraphCount++;
    const text = pMatch[1].replace(/<[^>]*>/g, '').trim();
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words > 120) {
      longParagraphCount++;
    }
  }
  const shortParagraphsOk = paragraphCount === 0 || (longParagraphCount / paragraphCount) <= 0.2;
  addCheck('content', 'content_short_paragraphs', 'Content uses short paragraphs (< 120 words)', shortParagraphsOk, 5);

  // C. Presence of images/videos (5 pts)
  const hasMedia = content.includes('<img') || content.includes('<video') || content.includes('<iframe');
  addCheck('content', 'content_media', 'Content contains images, videos or interactive frames', hasMedia, 5);

  const score = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return {
    score,
    categories: {
      basic: basicChecks,
      additional: additionalChecks,
      title: titleChecks,
      content: contentChecks
    }
  };
}

export function calculateReadTime(content: string): number {
  let textContent = '';
  if (typeof document !== 'undefined') {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    textContent = tempDiv.textContent || tempDiv.innerText || '';
  } else {
    textContent = content.replace(/<[^>]*>/g, '');
  }
  const wordCount = textContent.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}
