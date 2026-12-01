'use client';
import { useState, useEffect, useRef } from 'react';
import {
  FileText, Plus, Search, Trash2, Edit2,
  ChevronLeft, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
  Type, Highlighter, Save, Settings, Image as ImageIcon,
  Eye, EyeOff, Columns, Globe, Laptop, Smartphone, CheckCircle2, XCircle, AlertCircle, Sparkles, Megaphone,
  BookOpen, TrendingUp, CheckCheck, ExternalLink
} from 'lucide-react';
import { posts as mainPosts } from '@/app/blog/data';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/components/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
import FullEditor from '@/components/editor/FullEditor';
import adminStyles from '@/components/admin/AdminCommon.module.css';

function calculateWordCount(content: string): number {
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

function getFallbackKeyword(title: string, slug: string): string {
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

function getDbKeyword(post: any): string {
  let kw = '';
  if (post.blocks && typeof post.blocks === 'object') {
    kw = (post.blocks as any).focusedKeyword || '';
  } else if (typeof post.blocks === 'string') {
    try {
      const parsed = JSON.parse(post.blocks);
      kw = parsed.focusedKeyword || '';
    } catch (e) {}
  }
  return kw;
}

function injectTableOfContents(content: string): string {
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

function getKeyword(post: any): string {
  return getDbKeyword(post) || getFallbackKeyword(post.title, post.slug || '');
}

const initialPosts = mainPosts.map((p, idx) => {
  const content = p.content || '';
  const wordCount = calculateWordCount(content);
  const dbKw = getDbKeyword(p);
  const kw = dbKw || getFallbackKeyword(p.title, p.slug || '');
  const isFallback = !dbKw;
  const seoResult = calculateSeoScore(p.title, p.slug || '', content, p.excerpt || '', kw, [], isFallback);

  return {
    id: idx + 1,
    title: p.title,
    slug: p.slug,
    category: p.category,
    status: 'Published',
    date: p.date,
    views: Math.floor(Math.random() * 2000).toString(),
    excerpt: p.excerpt,
    content: p.content,
    image: p.image,
    wordCount,
    seoScore: seoResult.score,
  };
});

function calculateSeoScore(title: string, slug: string, content: string, excerpt: string, keyword: string, otherPosts: any[] = [], isFallback: boolean = false) {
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
      } catch (e) {}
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

function calculateReadTime(content: string): number {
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

export default function AdminBlog() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState(['Tech Trends', 'Tutorials', 'Technical', 'BI Tools', 'SQL']);
  const [newCat, setNewCat] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'title' | 'date' | 'status' | 'reach' | 'wordCount' | 'seoScore'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isEditing, setIsEditing] = useState(false);
  const [editorMode, setEditorMode] = useState<'edit' | 'split' | 'preview'>('edit');
  const [editingPost, setEditingPost] = useState<any>(null);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'dirty' | ''>('saved');
  const [originalData, setOriginalData] = useState<any>(null);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [hasAutosaveToRestore, setHasAutosaveToRestore] = useState<any>(null);
  const [sidebarTab, setSidebarTab] = useState<'settings' | 'seo'>('settings');
  const [formData, setFormData] = useState({
    title: '', slug: '', category: 'Tech Trends', status: 'Draft',
    excerpt: '', content: '', image: '', date: '',
    readTime: 5, focusedKeyword: '',
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [isReadTimeManual, setIsReadTimeManual] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  // Phase 1: Writer Experience Foundation States
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [slugError, setSlugError] = useState('');
  const [imageTab, setImageTab] = useState<'upload' | 'url' | 'library'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [libraryImages, setLibraryImages] = useState<any[]>([]);
  const [loadingLibrary, setLoadingLibrary] = useState(false);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const triggerAutosaveRef = useRef<(() => void) | null>(null);

  // Rank Math SEO states
  const [activeKeywordIndex, setActiveKeywordIndex] = useState(0);
  const [seoTab, setSeoTab] = useState<'basic' | 'additional' | 'title' | 'content'>('basic');
  const [snippetDevice, setSnippetDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Google Indexing & GSC States
  const [gscStatusModal, setGscStatusModal] = useState<{ open: boolean; title: string; content: any; loading?: boolean; url?: string } | null>(null);
  const [indexingSlug, setIndexingSlug] = useState<string | null>(null);

  const handleRequestGoogleIndexing = async (slug: string) => {
    setIndexingSlug(slug);
    try {
      const res = await fetch('/api/admin/google-indexing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'submit', slug }),
      });
      const data = await res.json();
      setGscStatusModal({
        open: true,
        title: 'Google Web Search Indexing',
        content: data,
        url: `https://dattasable.com/blog/${slug}`,
      });
    } catch (err: any) {
      setGscStatusModal({
        open: true,
        title: 'Google Indexing Error',
        content: { error: err?.message || 'Network error' },
        url: `https://dattasable.com/blog/${slug}`,
      });
    } finally {
      setIndexingSlug(null);
    }
  };

  const handleInspectGsc = async (slug: string) => {
    setGscStatusModal({
      open: true,
      title: 'Google Search Console URL Inspection',
      content: null,
      loading: true,
      url: `https://dattasable.com/blog/${slug}`,
    });
    try {
      const res = await fetch('/api/admin/google-indexing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'inspect', slug }),
      });
      const data = await res.json();
      setGscStatusModal({
        open: true,
        title: 'Google Search Console URL Inspection',
        content: data,
        loading: false,
        url: `https://dattasable.com/blog/${slug}`,
      });
    } catch (err: any) {
      setGscStatusModal({
        open: true,
        title: 'Inspection Error',
        content: { error: err?.message || 'Failed to inspect URL' },
        loading: false,
        url: `https://dattasable.com/blog/${slug}`,
      });
    }
  };

  const [sitemapLoading, setSitemapLoading] = useState(false);

  const handleSubmitSitemap = async () => {
    setSitemapLoading(true);
    setGscStatusModal({
      open: true,
      title: 'Google Sitemaps Submission',
      content: null,
      loading: true,
      url: 'https://dattasable.com/sitemap.xml',
    });
    try {
      const res = await fetch('/api/admin/google-indexing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'submit_sitemap' }),
      });
      const data = await res.json();
      setGscStatusModal({
        open: true,
        title: 'Google Sitemaps Submission',
        content: data,
        loading: false,
        url: 'https://dattasable.com/sitemap.xml',
      });
    } catch (err: any) {
      setGscStatusModal({
        open: true,
        title: 'Sitemap Submission Error',
        content: { error: err?.message || 'Network error' },
        loading: false,
        url: 'https://dattasable.com/sitemap.xml',
      });
    } finally {
      setSitemapLoading(false);
    }
  };

  // Theme-aware CSS variables
  const css = isDark
    ? {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface2)',
        border: 'var(--border)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        inputBg: '#1e293b',
        shadow: '0 4px 24px rgba(0,0,0,0.35)',
        hoverBg: 'color-mix(in srgb, var(--accent) 5%, transparent)',
      }
    : {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface2)',
        border: 'var(--border)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        inputBg: '#f8faff',
        shadow: '0 4px 24px rgba(0,0,0,0.07)',
        hoverBg: 'color-mix(in srgb, var(--accent) 5%, transparent)',
      };

  // Renders the clean live preview markup (used in Split & Preview modes)
  const renderPreviewContent = () => {
    return (
      <div style={{ width: '100%', maxWidth: 760, paddingBottom: 80 }}>
        {/* Nav / Category Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span
            style={{
              fontSize: 'var(--text-small)',
              fontWeight: 700,
              color: css.accent,
              borderColor: `color-mix(in srgb, ${css.accent} 27%, transparent)`,
              borderWidth: 1,
              borderStyle: 'solid',
              padding: '3px 10px',
              borderRadius: 999,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}
          >
            {formData.category}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: css.muted, fontSize: 'var(--text-small)' }}>
            ⏱️ {formData.readTime || '5'} min read
          </span>
          <span style={{ color: css.muted, fontSize: 'var(--text-small)' }}>
            {formData.date}
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            lineHeight: 1.2,
            fontWeight: 900,
            color: css.text,
            marginBottom: '2rem',
          }}
        >
          {formData.title || 'Untitled Story'}
        </h1>

        {/* Featured Image */}
        {formData.image && (
          <div
            style={{
              width: '100%',
              marginBottom: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
              border: `1px solid ${css.border}`,
              borderRadius: '12px',
              background: css.surface2,
              aspectRatio: '16/9',
            }}
          >
            <Image
              src={formData.image}
              alt={formData.title}
              fill
              unoptimized
              style={{ objectFit: 'cover' }}
            />
          </div>
        )}

        {/* Author Box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: '2rem',
            paddingBottom: '1.5rem',
            borderBottom: `1px solid ${css.border}`,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              overflow: 'hidden',
              border: `2px solid ${css.accent}`,
              flexShrink: 0,
              position: 'relative',
            }}
          >
            <Image
              src="/images/datta.webp"
              alt="Datta Sable"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center 5%' }}
            />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: css.text }}>
              Datta Sable
            </div>
            <div style={{ color: css.muted, fontSize: 'var(--text-small)' }}>
              BI & Analytics Expert
            </div>
          </div>
        </div>

        {/* Content Renderer */}
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{
            __html: formData.content || '<p style="color:var(--muted)">Write some content to preview it.</p>'
          }}
        />

        {/* Author Bio Box */}
        <div
          style={{
            marginTop: '5rem',
            padding: '2.5rem',
            background: css.surface2,
            border: `1px solid ${css.border}`,
            borderRadius: '16px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '4px',
              height: '100%',
              background: css.accent,
            }}
          />
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `3px solid ${css.accent}`,
                flexShrink: 0,
                position: 'relative',
              }}
            >
              <Image
                src="/images/datta.webp"
                alt="Datta Sable"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 5%' }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div
                style={{
                  fontSize: 'var(--text-small)',
                  fontWeight: 800,
                  color: css.accent,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}
              >
                Verified Author
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: css.text, margin: '0 0 10px' }}>
                Datta Sable
              </h3>
              <p style={{ color: css.muted, fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                Senior BI Developer & Data Architect with over 10 years of experience in engineering high-fidelity analytics systems. Specialized in Tableau, Power BI, SQL, and Python-driven automation for enterprise-grade decision clarity.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/blog');
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      const mapped = data.map((p: any) => {
        const dbKw = getDbKeyword(p);
        const kw = dbKw || getFallbackKeyword(p.title, p.slug || '');
        const isFallback = !dbKw;
        const otherData = data.filter((other: any) => (p.id ? other.id !== p.id : other.slug !== p.slug));
        const seoResult = calculateSeoScore(p.title, p.slug || '', p.content || '', p.excerpt || '', kw, otherData, isFallback);
        const wCount = calculateWordCount(p.content || '');
        return {
          ...p,
          status: p.published ? 'Published' : 'Draft',
          views: p.views || '0',
          wordCount: wCount,
          seoScore: seoResult.score,
        };
      });
      setPosts(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while loading posts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (posts.length > 0) {
      const uniqueCats = Array.from(new Set(posts.map(p => p.category).filter(Boolean)));
      const merged = Array.from(new Set([...['Tech Trends', 'Tutorials', 'Technical', 'BI Tools', 'SQL'], ...uniqueCats]));
      setCategories(merged as string[]);
    }
  }, [posts]);

  useEffect(() => {
    if (isEditing && editorRef.current && editorRef.current.innerHTML !== formData.content) {
      editorRef.current.innerHTML = formData.content;
    }
  }, [isEditing]);

  useEffect(() => {
    if (editorMode === 'edit') return;

    const renderMermaidDiagrams = async () => {
      const mermaidElements = document.querySelectorAll('.blog-editor-preview-area .mermaid, .blog-editor-preview-area .language-mermaid');
      if (mermaidElements.length === 0) return;

      try {
        const mermaid = (await import('mermaid')).default;
        
        const isLightTheme = theme === 'light';
        
        mermaid.initialize({
          startOnLoad: false,
          theme: isLightTheme ? 'default' : 'dark',
          securityLevel: 'strict',
          flowchart: {
            useMaxWidth: true,
            htmlLabels: false
          },
          themeVariables: isLightTheme ? {
            background: 'transparent',
            primaryColor: '#e0f2fe',
            primaryTextColor: '#000000',
            lineColor: '#cbd5e1',
            primaryBorderColor: '#cbd5e1',
            nodeBorder: '#cbd5e1',
            mainBkg: '#ffffff',
            textColor: '#000000',
            actorTextColor: '#000000',
            actorBkg: '#ffffff',
            signalColor: '#0059B3',
            signalLineColor: '#cbd5e1',
          } : {
            background: '#0d1117',
            primaryColor: '#00e5ff',
            primaryTextColor: '#fff',
            lineColor: '#2f363d'
          }
        });

        for (let i = 0; i < mermaidElements.length; i++) {
          const element = mermaidElements[i] as HTMLElement;
          
          let text = element.getAttribute('data-original-code');
          if (!text) {
            text = element.innerText || element.textContent || '';
            if (!text.trim()) continue;
            element.setAttribute('data-original-code', text);
          }

          const id = `mermaid-svg-preview-${i}-${theme}`;
          try {
            const { svg } = await mermaid.render(id, text);
            element.innerHTML = svg;
            element.style.background = 'transparent';
            
            // If it is a <code> tag inside a <pre> block, style the parent <pre> block
            if (element.tagName.toLowerCase() === 'code' && element.parentElement?.tagName.toLowerCase() === 'pre') {
              const pre = element.parentElement;
              pre.style.background = 'transparent';
              pre.style.border = 'none';
              pre.style.padding = '0';
            }
          } catch (renderError) {
            console.error('Error rendering diagram in preview:', renderError);
          }
        }
      } catch (err) {
        console.error('Mermaid init failed inside blog preview:', err);
      }
    };

    const timer = setTimeout(() => {
      renderMermaidDiagrams();
    }, 150);

    return () => clearTimeout(timer);
  }, [editorMode, formData.content, theme]);

  // Window resize listener to automatically exit Split View on smaller screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 900 && editorMode === 'split') {
        setEditorMode('edit');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [editorMode]);

  // 1. Browser reload/external exit warning (beforeunload)
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isEditing || !originalData) return;
      const dirty = JSON.stringify(formData) !== JSON.stringify(originalData);
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isEditing, formData, originalData]);

  // Slug formatting helper
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '') // remove special chars
      .replace(/\s+/g, '-')         // replace spaces with -
      .replace(/-+/g, '-');         // remove multiple consecutive -
  };

  // Debounced Slug uniqueness check
  useEffect(() => {
    if (!isEditing || !formData.slug) {
      setSlugError('');
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const excludeParam = editingPost ? `&excludeId=${editingPost.id}` : '';
        const res = await fetch(`/api/admin/blog/validate-slug?slug=${formData.slug}${excludeParam}`);
        if (res.ok) {
          const data = await res.json();
          if (data.exists) {
            setSlugError('This URL slug is already in use by another article.');
          } else {
            setSlugError('');
          }
        }
      } catch (err) {
        console.error(err);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [formData.slug, isEditing, editingPost]);

  // Primary Autosave function to PostgreSQL
  const triggerAutosave = async () => {
    if (!isEditing || !originalData) return;
    const isDirty = JSON.stringify(formData) !== JSON.stringify(originalData);
    if (!isDirty || saveStatus === 'saving') return;

    if (!formData.title.trim() || !formData.content.trim()) {
      return; // Skip if title or content is empty (API requires both)
    }

    setSaveStatus('saving');
    try {
      const url = editingPost ? `/api/admin/blog/${editingPost.id}` : '/api/admin/blog';
      const method = editingPost ? 'PUT' : 'POST';
      
      const payload = {
        title: formData.title,
        slug: formData.slug || generateSlug(formData.title),
        category: formData.category,
        excerpt: formData.excerpt,
        content: injectTableOfContents(formData.content),
        image: formData.image || null,
        date: formData.date,
        published: editingPost ? editingPost.published : false, // defaults to draft
        readTime: Number(formData.readTime) || 1,
        blocks: {
          focusedKeyword: formData.focusedKeyword || '',
        },
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errData.error || 'Database autosave failed');
      }

      const data = await res.json();
      const mappedPost = {
        ...data,
        status: data.published ? 'Published' : 'Draft',
        views: data.views || '0',
      };

      // Update local storage backup to be in sync with DB
      try {
        localStorage.setItem(
          'admin_blog_autosave',
          JSON.stringify({
            editingId: mappedPost.id,
            formData,
            timestamp: Date.now()
          })
        );
      } catch (e) {}

      if (!editingPost) {
        setEditingPost(mappedPost);
      }
      
      setOriginalData(formData);
      setSaveStatus('saved');
      fetchPosts(); // refresh list in background
    } catch (err) {
      console.error('Autosave error:', err);
      setSaveStatus('dirty');
    }
  };

  // Keep triggerAutosaveRef updated
  useEffect(() => {
    triggerAutosaveRef.current = triggerAutosave;
  }, [formData, isEditing, originalData, editingPost, saveStatus]);

  // Debounced trigger for typing autosave (keeps UI responsive)
  useEffect(() => {
    if (!isEditing || !originalData) return;
    
    const isDirty = JSON.stringify(formData) !== JSON.stringify(originalData);
    if (isDirty) {
      setSaveStatus('dirty');
      
      // Save local backup immediately to avoid crash loss
      try {
        localStorage.setItem(
          'admin_blog_autosave',
          JSON.stringify({
            editingId: editingPost ? editingPost.id : 'new',
            formData,
            timestamp: Date.now()
          })
        );
      } catch (e) {}

      const timer = setTimeout(() => {
        if (triggerAutosaveRef.current) triggerAutosaveRef.current();
      }, 2000); // 2 seconds after user stops typing
      
      return () => clearTimeout(timer);
    } else {
      setSaveStatus('saved');
    }
  }, [formData, isEditing, originalData]);

  // Interval trigger for autosave (every 20 seconds)
  useEffect(() => {
    if (!isEditing) return;
    const interval = setInterval(() => {
      if (triggerAutosaveRef.current) triggerAutosaveRef.current();
    }, 20000);
    return () => clearInterval(interval);
  }, [isEditing]);

  // Auto-recovery check when entering editing mode
  useEffect(() => {
    if (!isEditing) {
      setHasAutosaveToRestore(null);
      setShowRecoveryModal(false);
      return;
    }
    
    try {
      const saved = localStorage.getItem('admin_blog_autosave');
      if (saved) {
        const parsed = JSON.parse(saved);
        const currentId = editingPost ? editingPost.id : 'new';
        
        if (parsed.editingId === currentId) {
          const isDifferent = parsed.formData.title !== formData.title || 
                              parsed.formData.content !== formData.content ||
                              parsed.formData.excerpt !== formData.excerpt;
          
          if (isDifferent) {
            setHasAutosaveToRestore(parsed);
            setShowRecoveryModal(true);
          }
        }
      }
    } catch (e) {
      console.error('Failed to retrieve autosave', e);
    }
  }, [isEditing]);

  const handleSort = (field: 'title' | 'date' | 'status' | 'reach' | 'wordCount' | 'seoScore') => {
    if (sortBy === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const filtered = posts
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      let fieldA: any = a[sortBy];
      let fieldB: any = b[sortBy];

      if (sortBy === 'date') {
        const dateA = new Date(a.date || a.createdAt || 0).getTime();
        const dateB = new Date(b.date || b.createdAt || 0).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      }
      if (sortBy === 'status') {
        fieldA = a.status || '';
        fieldB = b.status || '';
      }
      if (sortBy === 'reach') {
        fieldA = parseInt(a.views || '0');
        fieldB = parseInt(b.views || '0');
      }
      if (sortBy === 'wordCount') {
        fieldA = a.wordCount || 0;
        fieldB = b.wordCount || 0;
      }
      if (sortBy === 'seoScore') {
        fieldA = a.seoScore || 0;
        fieldB = b.seoScore || 0;
      }

      if (fieldA < fieldB) return sortOrder === 'desc' ? 1 : -1;
      if (fieldA > fieldB) return sortOrder === 'desc' ? -1 : 1;
      return 0;
    });

  const handleAddCategory = () => {
    if (newCat && !categories.includes(newCat)) {
      setCategories([...categories, newCat]);
      setNewCat('');
    }
  };

  const handleRenameCategory = async (oldName: string, newName: string) => {
    if (!newName.trim() || oldName === newName) {
      setEditingCategory(null);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('/api/admin/category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'rename', oldName, newName }),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to rename category');
      }
      setCategories(prev => prev.map(cat => cat === oldName ? newName : cat));
      if (formData.category === oldName) {
        setFormData(f => ({ ...f, category: newName }));
      }
      setEditingCategory(null);
      await fetchPosts();
    } catch (err: any) {
      alert(err.message || 'Error renaming category');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (name: string) => {
    if (confirm(`Are you sure you want to delete category "${name}"? Existing posts using this category will be reassigned to "Tech Trends".`)) {
      try {
        setLoading(true);
        const res = await fetch('/api/admin/category', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'delete', name }),
        });
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to delete category');
        }
        setCategories(prev => prev.filter(cat => cat !== name));
        if (formData.category === name) {
          setFormData(f => ({ ...f, category: 'Tech Trends' }));
        }
        await fetchPosts();
      } catch (err: any) {
        alert(err.message || 'Error deleting category');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAddNewCategory = (name: string) => {
    const trimmed = name.trim();
    if (trimmed && !categories.includes(trimmed)) {
      setCategories([...categories, trimmed]);
      setFormData(f => ({ ...f, category: trimmed }));
      setNewCat('');
    }
  };

  const handleOpenEditor = (post: any = null) => {
    setEditorMode('edit');
    setSidebarTab('settings');
    setSaveStatus('saved');
    setSlugError('');
    if (post) {
      setIsSlugManual(true);
      const keyword = getKeyword(post);
      const calculated = calculateReadTime(post.content || '');
      const isManual = post.readTime && post.readTime !== calculated;
      setIsReadTimeManual(!!isManual);
      setEditingPost(post);
      const initEdit = {
        title: post.title,
        slug: post.slug || post.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
        category: post.category,
        status: post.status,
        excerpt: post.excerpt || '',
        content: post.content || '',
        image: post.image || '',
        date: post.date,
        readTime: post.readTime || 5,
        focusedKeyword: keyword,
      };
      setFormData(initEdit);
      setOriginalData(initEdit);
    } else {
      setIsSlugManual(false);
      setIsReadTimeManual(false);
      setEditingPost(null);
      const initNew = {
        title: '', slug: '', category: 'Tech Trends', status: 'Draft',
        excerpt: '', content: '', image: '',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        readTime: 1,
        focusedKeyword: '',
      };
      setFormData(initNew);
      setOriginalData(initNew);
    }
    setIsEditing(true);
  };

  const handleSave = async (overrideStatus?: 'Draft' | 'Published') => {
    try {
      setLoading(true);
      const url = editingPost ? `/api/admin/blog/${editingPost.id}` : '/api/admin/blog';
      const method = editingPost ? 'PUT' : 'POST';
      
      const statusToSave = overrideStatus ?? 'Published';
      const payload = {
        title: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
        category: formData.category,
        excerpt: formData.excerpt,
        content: injectTableOfContents(formData.content),
        image: formData.image || null,
        date: formData.date,
        published: statusToSave === 'Published',
        readTime: Number(formData.readTime) || 5,
        blocks: {
          focusedKeyword: formData.focusedKeyword || '',
        },
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save post');
      }

      try {
        localStorage.removeItem('admin_blog_autosave');
      } catch (e) {}
      
      setOriginalData(null);
      setIsEditing(false);
      await fetchPosts();
    } catch (err: any) {
      alert(err.message || 'Error saving post');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPublish = async (post: any) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/blog/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: true }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to publish post');
      }
      await fetchPosts();
    } catch (err: any) {
      alert(err.message || 'Error publishing post');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (deleteId) {
      try {
        setLoading(true);
        const res = await fetch(`/api/admin/blog/${deleteId}`, {
          method: 'DELETE',
        });
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to delete post');
        }
        setShowDeleteModal(false);
        setDeleteId(null);
        await fetchPosts();
      } catch (err: any) {
        alert(err.message || 'Error deleting post');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEditorChange = (html?: string) => {
    const newContent = typeof html === 'string'
      ? html
      : (editorRef.current ? editorRef.current.innerHTML : '');

    setFormData(f => {
      let updatedReadTime = f.readTime;
      if (!isReadTimeManual) {
        updatedReadTime = calculateReadTime(newContent);
      }
      return { ...f, content: newContent, readTime: updatedReadTime };
    });
  };

  const execCommand = (cmd: string, val = '') => {
    document.execCommand(cmd, false, val);
    handleEditorChange();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setLoading(true);
        const form = new FormData();
        form.append('file', file);
        
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: form,
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Upload failed');
        }

        const data = await res.json();
        setFormData(f => ({ ...f, image: data.url }));
      } catch (err: any) {
        alert('Image upload failed: ' + err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  // ═══════════════════════════════════════════════════════
  //  BLOG LIST VIEW
  // ═══════════════════════════════════════════════════════
  if (!isEditing) {
    const publishedCount = posts.filter((p: any) => p.status === 'Published').length;
    const totalReach = posts.reduce((acc: number, p: any) => acc + (parseInt(p.views || '0', 10) || 0), 0);

    return (
      <div className={adminStyles.page}>
        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className={adminStyles.modalOverlay} onClick={() => setShowDeleteModal(false)}>
            <div className={adminStyles.modalContent} style={{ maxWidth: 420, textAlign: 'center' }} onClick={e => e.stopPropagation()}>
              <div
                style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: 'rgba(239,68,68,0.1)',
                  color: '#ef4444',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <Trash2 size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)', margin: '0 0 8px' }}>
                Delete this article?
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 'var(--text-small)', lineHeight: 1.6, margin: '0 0 24px' }}>
                This action is permanent and cannot be undone. The story will be removed from your public blog.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className={adminStyles.secondary}
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className={adminStyles.danger}
                  style={{ flex: 1 }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Google Indexing / Search Console Modal */}
        {gscStatusModal?.open && (
          <div className={adminStyles.modalOverlay} onClick={() => setGscStatusModal(null)}>
            <div className={adminStyles.modalContent} style={{ maxWidth: 580 }} onClick={e => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Globe size={18} style={{ color: 'var(--accent)' }} />
                  {gscStatusModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setGscStatusModal(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 18 }}
                >
                  ✕
                </button>
              </div>

              {gscStatusModal.url && (
                <div style={{ fontSize: 'var(--text-small)', color: 'var(--muted)', marginBottom: 16, wordBreak: 'break-all' }}>
                  URL: <strong style={{ color: 'var(--text)' }}>{gscStatusModal.url}</strong>
                </div>
              )}

              {gscStatusModal.loading ? (
                <div style={{ padding: '36px 0', textAlign: 'center' }}>
                  <Sparkles size={24} className="animate-spin" style={{ color: 'var(--accent)', margin: '0 auto 12px' }} />
                  <p style={{ color: 'var(--muted)', fontSize: 'var(--text-small)' }}>Querying Google Search Console API...</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  {gscStatusModal.content?.success !== undefined && (
                    <div style={{
                      padding: 14,
                      borderRadius: 10,
                      background: gscStatusModal.content.success ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      border: `1px solid ${gscStatusModal.content.success ? '#10b981' : '#ef4444'}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10
                    }}>
                      {gscStatusModal.content.success ? (
                        <>
                          <CheckCircle2 size={20} color="#10b981" />
                          <div>
                            <strong style={{ color: '#10b981', display: 'block' }}>Submission Successful</strong>
                            <span style={{ fontSize: 'var(--text-small)', color: 'var(--text)' }}>
                              Queued for Googlebot crawling. Notification timestamp: {gscStatusModal.content.notifiedAt || new Date().toLocaleTimeString()}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={20} color="#ef4444" />
                          <div>
                            <strong style={{ color: '#ef4444', display: 'block' }}>Submission Issue</strong>
                            <span style={{ fontSize: 'var(--text-small)', color: 'var(--text)' }}>
                              {gscStatusModal.content.error || 'Failed to submit URL'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Search Console Inspection Result */}
                  {gscStatusModal.content?.inspectionResult && (() => {
                    const idx = gscStatusModal.content.inspectionResult.indexStatusResult || {};
                    const isIndexed = idx.verdict === 'PASS' && idx.coverageState === 'Submitted and indexed';
                    return (
                      <div style={{ display: 'grid', gap: 10 }}>
                        <div style={{
                          padding: 12,
                          borderRadius: 8,
                          background: isIndexed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                          border: `1px solid ${isIndexed ? '#10b981' : '#f59e0b'}`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10
                        }}>
                          {isIndexed ? <CheckCircle2 size={18} color="#10b981" /> : <AlertCircle size={18} color="#f59e0b" />}
                          <div>
                            <strong style={{ color: isIndexed ? '#10b981' : '#f59e0b' }}>
                              Verdict: {idx.verdict || 'PENDING'} · {idx.coverageState || 'Processing'}
                            </strong>
                            {!isIndexed && (
                              <p style={{ margin: '4px 0 0', fontSize: 'var(--text-small)', color: 'var(--muted)' }}>
                                URL was recently submitted to Googlebot. Google Search Console typically updates its snapshot within a few hours of publication.
                              </p>
                            )}
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 'var(--text-small)' }}>
                          <div style={{ padding: 10, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--muted)', display: 'block', fontSize: 'var(--text-small)' }}>Robots.txt State</span>
                            <strong>{idx.robotsTxtState || 'ALLOWED'}</strong>
                          </div>
                          <div style={{ padding: 10, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--muted)', display: 'block', fontSize: 'var(--text-small)' }}>Page Fetch</span>
                            <strong>{idx.pageFetchState || 'SUCCESSFUL'}</strong>
                          </div>
                          <div style={{ padding: 10, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--muted)', display: 'block', fontSize: 'var(--text-small)' }}>Crawled As</span>
                            <strong>{idx.crawledAs || 'MOBILE'}</strong>
                          </div>
                          <div style={{ padding: 10, borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--muted)', display: 'block', fontSize: 'var(--text-small)' }}>Last Crawled</span>
                            <strong>{idx.lastCrawlTime ? new Date(idx.lastCrawlTime).toLocaleString() : 'Pending Googlebot visit'}</strong>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {gscStatusModal.content?.error && !gscStatusModal.content?.success && (
                    <div style={{ padding: 12, borderRadius: 8, background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', fontSize: 'var(--text-small)' }}>
                      {typeof gscStatusModal.content.error === 'string' ? gscStatusModal.content.error : JSON.stringify(gscStatusModal.content.error)}
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                {gscStatusModal.url && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const slug = gscStatusModal.url!.split('/blog/')[1];
                        if (slug) handleRequestGoogleIndexing(slug);
                      }}
                      className={adminStyles.primary}
                      style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <Sparkles size={13} /> Request Indexing
                    </button>
                    <a
                      href={gscStatusModal.content?.inspectionResult?.inspectionResultLink || 'https://search.google.com/search-console?resource_id=sc-domain%3Adattasable.com'}
                      target="_blank"
                      rel="noreferrer"
                      className={adminStyles.secondary}
                      style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    >
                      <ExternalLink size={13} /> Open in GSC Portal
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setGscStatusModal(null)}
                  className={adminStyles.secondary}
                  style={{ minWidth: 80 }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className={adminStyles.header}>
          <div className={adminStyles.headerCopy}>
            <div className={adminStyles.eyebrow}>
              <span className={adminStyles.eyebrowDot} />
              Editorial & Insights
            </div>
            <h1 className={adminStyles.title}>
              Blog <span className={adminStyles.titleAccent}>Articles</span>
            </h1>
            <p className={adminStyles.subtitle}>
              Manage technical publications, case studies, tutorials, and SEO performance metrics.
            </p>
          </div>
          <div className={adminStyles.headerActions}>
            <button
              type="button"
              onClick={handleSubmitSitemap}
              disabled={sitemapLoading}
              className={adminStyles.secondary}
              title="Ping Google Search Console Sitemaps API to re-crawl sitemap.xml for all blog articles"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Globe size={15} style={{ color: '#38bdf8' }} className={sitemapLoading ? 'animate-spin' : ''} />
              {sitemapLoading ? 'Submitting Sitemap...' : 'Submit Sitemap to GSC'}
            </button>
            <Link
              href="/admin/marketing/campaigns"
              className={adminStyles.secondary}
            >
              <Megaphone size={15} style={{ color: 'var(--accent)' }} /> Email Broadcast Hub
            </Link>
            <button
              onClick={() => handleOpenEditor()}
              className={adminStyles.primary}
            >
              <Plus size={15} /> Write New Story
            </button>
          </div>
        </div>

        {/* KPI Metric Cards */}
        <div className={adminStyles.metricGrid}>
          <div className={adminStyles.metricCard}>
            <div className={adminStyles.metricTop}>
              <span>Total Articles</span>
              <BookOpen size={16} />
            </div>
            <div className={adminStyles.metricValue}>{posts.length}</div>
            <div className={adminStyles.metricBottom}>
              <span>All articles in database</span>
              <span>{filtered.length} showing</span>
            </div>
          </div>

          <div className={adminStyles.metricCard}>
            <div className={adminStyles.metricTop}>
              <span>Published Stories</span>
              <CheckCheck size={16} />
            </div>
            <div className={adminStyles.metricValue}>{publishedCount}</div>
            <div className={adminStyles.metricBottom}>
              <span>Live on public website</span>
              <span>{posts.length - publishedCount} drafts</span>
            </div>
          </div>

          <div className={adminStyles.metricCard}>
            <div className={adminStyles.metricTop}>
              <span>Total Reach</span>
              <TrendingUp size={16} />
            </div>
            <div className={adminStyles.metricValue}>{totalReach.toLocaleString()}</div>
            <div className={adminStyles.metricBottom}>
              <span>Cumulative readers & views</span>
              <span>All-time</span>
            </div>
          </div>
        </div>

        {/* Search & Sort Controls */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
          <div className={adminStyles.searchBar} style={{ flex: 1, minWidth: 260 }}>
            <Search size={14} style={{ color: 'var(--muted)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search articles by title..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--muted)', fontSize: 'var(--text-small)', fontWeight: 600,
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0 10px', minHeight: 38 }}>
              <span style={{ fontSize: 'var(--text-small)', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>SORT:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  fontSize: 'var(--text-small)', color: 'var(--text)', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                <option value="date">Date Created</option>
                <option value="status">Status</option>
                <option value="reach">Reach (Views)</option>
                <option value="wordCount">Word Count</option>
                <option value="seoScore">SEO Score</option>
              </select>
            </div>
            <button
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              className={adminStyles.secondary}
              style={{ minHeight: 38, padding: '0 12px', fontSize: 'var(--text-small)' }}
            >
              {sortOrder === 'desc' ? '▼ DESC' : '▲ ASC'}
            </button>
          </div>
        </div>

        {/* Articles Table */}
        <div className="desktop-only">
          <div className={adminStyles.tableWrapper} style={{ marginTop: 0 }}>
            <table className={adminStyles.table}>
              <thead>
                <tr>
                  {[
                    { key: 'date', label: 'STORY' },
                    { key: 'wordCount', label: 'WORD COUNT' },
                    { key: 'seoScore', label: 'SEO SCORE' },
                    { key: 'category', label: 'CATEGORY' },
                    { key: 'status', label: 'STATUS' },
                    { key: 'reach', label: 'REACH' },
                    { key: 'actions', label: 'ACTIONS', sortable: false }
                  ].map(h => (
                    <th
                      key={h.label}
                      className={adminStyles.th}
                      onClick={() => h.sortable !== false && handleSort(h.key as any)}
                      style={{
                        cursor: h.sortable !== false ? 'pointer' : 'default',
                        userSelect: 'none',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        {h.label}
                        {h.sortable !== false && sortBy === h.key && (
                          <span style={{ color: 'var(--accent)' }}>
                            {sortOrder === 'desc' ? '▼' : '▲'}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className={adminStyles.td} style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--muted)' }}>
                      No articles found.
                    </td>
                  </tr>
                ) : (
                  filtered.map(post => (
                    <tr key={post.id} className={adminStyles.tr}>
                      {/* Title */}
                      <td className={adminStyles.td} style={{ maxWidth: 420 }}>
                        <div
                          style={{
                            fontWeight: 600, color: 'var(--text)',
                            lineHeight: 1.4,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            marginBottom: 3,
                          }}
                          title={post.title}
                        >
                          {post.title}
                        </div>
                        <div style={{ fontSize: 'var(--text-small)', color: 'var(--muted)', fontWeight: 500 }}>
                          {post.date} &bull; /blog/{post.slug}
                        </div>
                      </td>

                      {/* Word Count */}
                      <td className={adminStyles.td} style={{ whiteSpace: 'nowrap' }}>
                        <span style={{ fontWeight: 600 }}>{(post.wordCount || 0).toLocaleString()}</span>
                        <span style={{ color: 'var(--muted)', fontSize: 'var(--text-small)' }}> words</span>
                      </td>

                      {/* SEO Score */}
                      <td className={adminStyles.td} style={{ whiteSpace: 'nowrap' }}>
                        {getKeyword(post) ? (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              fontSize: 'var(--text-small)',
                              fontWeight: 600,
                              color: post.seoScore >= 80 ? '#34d399' : post.seoScore >= 50 ? '#fbbf24' : '#f87171',
                              background: post.seoScore >= 80 ? 'rgba(16,185,129,0.1)' : post.seoScore >= 50 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                              border: `1px solid ${post.seoScore >= 80 ? 'rgba(16,185,129,0.25)' : post.seoScore >= 50 ? 'rgba(245,158,11,0.25)' : 'rgba(239,68,68,0.25)'}`,
                              padding: '2px 8px',
                              borderRadius: 6,
                            }}
                          >
                            <Sparkles size={10} /> {post.seoScore || 0}/100
                          </span>
                        ) : (
                          <span style={{ color: 'var(--muted)', fontSize: 'var(--text-small)' }}>--</span>
                        )}
                      </td>

                      {/* Category */}
                      <td className={adminStyles.td} style={{ whiteSpace: 'nowrap' }}>
                        <span className={adminStyles.badgeNeutral}>
                          {post.category}
                        </span>
                      </td>

                      {/* Status */}
                      <td className={adminStyles.td} style={{ whiteSpace: 'nowrap' }}>
                        {post.status === 'Published' ? (
                          <span className={adminStyles.badge}>
                            <span className={adminStyles.badgeLiveDot} /> Published
                          </span>
                        ) : (
                          <span className={adminStyles.badgeNeutral}>
                            Draft
                          </span>
                        )}
                      </td>

                      {/* Views */}
                      <td className={adminStyles.td} style={{ whiteSpace: 'nowrap', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                        {parseInt(post.views || '0', 10).toLocaleString()}
                      </td>

                      {/* Actions */}
                      <td className={adminStyles.td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {post.status === 'Published' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleRequestGoogleIndexing(post.slug)}
                                disabled={indexingSlug === post.slug}
                                title="Request Google Indexing"
                                className={adminStyles.secondary}
                                style={{ minHeight: 30, padding: '4px 8px', color: '#10b981' }}
                              >
                                <Sparkles size={13} className={indexingSlug === post.slug ? 'animate-spin' : ''} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleInspectGsc(post.slug)}
                                title="Inspect in Google Search Console"
                                className={adminStyles.secondary}
                                style={{ minHeight: 30, padding: '4px 8px', color: '#38bdf8' }}
                              >
                                <Search size={13} />
                              </button>
                              <a
                                href="https://search.google.com/search-console?resource_id=sc-domain%3Adattasable.com"
                                target="_blank"
                                rel="noreferrer"
                                title="Open Google Search Console Dashboard"
                                className={adminStyles.secondary}
                                style={{ minHeight: 30, padding: '4px 8px', display: 'inline-flex', alignItems: 'center' }}
                              >
                                <Globe size={13} />
                              </a>
                            </>
                          )}
                          {post.status !== 'Published' && (
                            <button
                              type="button"
                              onClick={() => handleQuickPublish(post)}
                              title="Publish Article"
                              className={adminStyles.secondary}
                              style={{ minHeight: 30, padding: '4px 10px', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600 }}
                            >
                              <CheckCircle2 size={13} /> Publish
                            </button>
                          )}
                          <a
                            href={`/blog/${post.slug}${post.status === 'Published' ? '' : '?preview=1'}`}
                            target="_blank"
                            rel="noreferrer"
                            title={post.status === 'Published' ? 'View Live Article' : 'Preview Draft'}
                            className={adminStyles.secondary}
                            style={{ minHeight: 30, padding: '4px 8px', display: 'inline-flex', alignItems: 'center' }}
                          >
                            <ExternalLink size={13} />
                          </a>
                          <button
                            onClick={() => handleOpenEditor(post)}
                            title="Edit"
                            className={adminStyles.secondary}
                            style={{ minHeight: 30, padding: '4px 8px' }}
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => { setDeleteId(post.id); setShowDeleteModal(true); }}
                            title="Delete"
                            className={adminStyles.danger}
                            style={{ minHeight: 30, padding: '4px 8px' }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Articles Mobile Cards */}
        <div className={adminStyles.mobileOnly} style={{ flexDirection: 'column', gap: 12 }}>
          {filtered.length === 0 ? (
            <div className={adminStyles.panel} style={{ textAlign: 'center', color: 'var(--muted)', padding: '32px 16px' }}>
              No articles found.
            </div>
          ) : (
            filtered.map(post => (
              <div key={post.id} className={adminStyles.panel} style={{ padding: 16, marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4 }}>
                    {post.title}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0, alignItems: 'center' }}>
                    {post.status === 'Published' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleRequestGoogleIndexing(post.slug)}
                          disabled={indexingSlug === post.slug}
                          title="Request Google Indexing"
                          className={adminStyles.secondary}
                          style={{ minHeight: 28, padding: '4px 6px', color: '#10b981' }}
                        >
                          <Sparkles size={12} className={indexingSlug === post.slug ? 'animate-spin' : ''} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleInspectGsc(post.slug)}
                          title="Inspect in Google Search Console"
                          className={adminStyles.secondary}
                          style={{ minHeight: 28, padding: '4px 6px', color: '#38bdf8' }}
                        >
                          <Search size={12} />
                        </button>
                      </>
                    )}
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      title="View Live Article"
                      className={adminStyles.secondary}
                      style={{ minHeight: 28, padding: '4px 6px', display: 'inline-flex', alignItems: 'center' }}
                    >
                      <ExternalLink size={12} />
                    </a>
                    <button
                      onClick={() => handleOpenEditor(post)}
                      className={adminStyles.secondary}
                      style={{ minHeight: 28, padding: '4px 8px' }}
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={() => { setDeleteId(post.id); setShowDeleteModal(true); }}
                      className={adminStyles.danger}
                      style={{ minHeight: 28, padding: '4px 8px' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 12 }}>
                  <span className={adminStyles.badgeNeutral}>{post.category}</span>
                  {post.status === 'Published' ? (
                    <span className={adminStyles.badge}><span className={adminStyles.badgeLiveDot} /> Published</span>
                  ) : (
                    <span className={adminStyles.badgeNeutral}>Draft</span>
                  )}
                  <span style={{ fontSize: 'var(--text-small)', color: 'var(--muted)' }}>
                    📝 {(post.wordCount || 0).toLocaleString()} words
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: 10, fontSize: 'var(--text-small)', color: 'var(--muted)' }}>
                  <span>{post.date}</span>
                  <span style={{ fontWeight: 600, color: 'var(--text)' }}>👁️ {parseInt(post.views || '0', 10).toLocaleString()} views</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════
  //  EDITOR VIEW
  // ═══════════════════════════════════════════════════════
  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: css.bg,
        display: 'flex', flexDirection: 'column',
        color: css.text, zIndex: 1000,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Unsaved Changes Confirmation Modal */}
      {showUnsavedModal && (
        <div
          style={{
            position: 'fixed', inset: 0,
            background: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(15,23,42,0.3)',
            backdropFilter: 'blur(8px)',
            zIndex: 3000,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
          }}
        >
          <div
            style={{
              background: css.surface,
              border: `1px solid ${css.border}`,
              borderRadius: 24,
              padding: '2.5rem',
              maxWidth: 440,
              width: '100%',
              boxShadow: css.shadow,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'rgba(245,158,11,0.1)',
                color: '#f59e0b',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: 28,
              }}
            >
              ⚠️
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: css.text, margin: '0 0 10px' }}>
              You have unsaved changes
            </h3>
            <p style={{ color: css.muted, fontSize: 'var(--text-small)', lineHeight: 1.6, margin: '0 0 28px' }}>
              Would you like to save this article as a draft before leaving, or discard your modifications?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                onClick={async () => {
                  setShowUnsavedModal(false);
                  await handleSave('Draft');
                }}
                style={{
                  width: '100%', padding: '12px', borderRadius: 12,
                  background: `linear-gradient(135deg, ${css.accent}, var(--accent2))`, border: 'none',
                  color: 'var(--btn-primary-text)', fontWeight: 700, cursor: 'pointer', fontSize: 'var(--text-small)',
                  boxShadow: `0 4px 12px color-mix(in srgb, ${css.accent} 19%, transparent)`,
                }}
              >
                Save as Draft & Exit
              </button>
              <button
                onClick={() => {
                  setShowUnsavedModal(false);
                  try {
                    localStorage.removeItem('admin_blog_autosave');
                  } catch (e) {}
                  setOriginalData(null);
                  setIsEditing(false);
                }}
                style={{
                  width: '100%', padding: '12px', borderRadius: 12,
                  background: css.surface2, border: `1px solid ${css.border}`,
                  color: '#ef4444', fontWeight: 700, cursor: 'pointer', fontSize: 'var(--text-small)',
                  transition: 'background 0.15s',
                }}
              >
                Discard Changes & Exit
              </button>
              <button
                onClick={() => setShowUnsavedModal(false)}
                style={{
                  width: '100%', padding: '12px', borderRadius: 12,
                  background: 'none', border: `1px solid ${css.border}`,
                  color: css.text, fontWeight: 600, cursor: 'pointer', fontSize: 'var(--text-small)',
                }}
              >
                Keep Editing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Manager Modal */}
      {showCategoryManager && (
        <div
          style={{
            position: 'fixed', inset: 0,
            background: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(15,23,42,0.3)',
            backdropFilter: 'blur(8px)',
            zIndex: 3000,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
          }}
        >
          <div
            style={{
              background: css.surface,
              border: `1px solid ${css.border}`,
              borderRadius: 24,
              padding: '2.2rem',
              maxWidth: 480,
              width: '100%',
              boxShadow: css.shadow,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: css.text, margin: 0 }}>
                Manage Categories
              </h3>
              <button
                onClick={() => { setShowCategoryManager(false); setEditingCategory(null); }}
                style={{ background: 'none', border: 'none', color: css.muted, cursor: 'pointer', fontSize: 18, fontWeight: 700 }}
              >
                ✕
              </button>
            </div>

            {/* Add New Category */}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                placeholder="New category name..."
                value={newCat}
                onChange={e => setNewCat(e.target.value)}
                style={{
                  flex: 1, background: css.inputBg,
                  border: `1px solid ${css.border}`, color: css.text,
                  padding: '10px 12px', borderRadius: 10, outline: 'none', fontSize: 'var(--text-small)',
                }}
                onKeyDown={e => { if (e.key === 'Enter') handleAddNewCategory(newCat); }}
              />
              <button
                onClick={() => handleAddNewCategory(newCat)}
                style={{
                  background: css.accent, border: 'none',
                  borderRadius: 10, padding: '10px 16px',
                  fontSize: 'var(--text-small)', fontWeight: 700, cursor: 'pointer', color: 'var(--btn-primary-text)',
                }}
              >
                Add
              </button>
            </div>

            {/* Categories List */}
            <div style={{ maxHeight: 280, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {categories.map((cat) => (
                <div
                  key={cat}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 14px', background: css.surface2, borderRadius: 12,
                    border: `1px solid ${css.border}`, gap: 10,
                  }}
                >
                  {editingCategory === cat ? (
                    <div style={{ display: 'flex', gap: 6, flex: 1 }}>
                      <input
                        type="text"
                        value={renameValue}
                        onChange={e => setRenameValue(e.target.value)}
                        style={{
                          flex: 1, background: css.inputBg,
                          border: `1px solid ${css.border}`, color: css.text,
                          padding: '6px 10px', borderRadius: 8, outline: 'none', fontSize: 'var(--text-small)',
                        }}
                        autoFocus
                        onKeyDown={e => {
                          if (e.key === 'Enter') handleRenameCategory(cat, renameValue);
                          if (e.key === 'Escape') setEditingCategory(null);
                        }}
                      />
                      <button
                        onClick={() => handleRenameCategory(cat, renameValue)}
                        style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 12px', fontSize: 'var(--text-small)', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        style={{ background: 'none', border: `1px solid ${css.border}`, color: css.text, borderRadius: 8, padding: '6px 10px', fontSize: 'var(--text-small)', fontWeight: 600, cursor: 'pointer' }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <span style={{ fontSize: 'var(--text-small)', fontWeight: 600, color: css.text }}>{cat}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => { setEditingCategory(cat); setRenameValue(cat); }}
                          style={{
                            background: 'none', border: `1px solid ${css.border}`,
                            borderRadius: 8, padding: '5px 8px', fontSize: 'var(--text-small)', fontWeight: 600,
                            color: css.muted, cursor: 'pointer', transition: 'all 0.15s',
                          }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = css.accent; (e.currentTarget as HTMLElement).style.borderColor = css.accent; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = css.muted; (e.currentTarget as HTMLElement).style.borderColor = css.border; }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(cat)}
                          style={{
                            background: 'none', border: `1px solid ${css.border}`,
                            borderRadius: 8, padding: '5px 8px', fontSize: 'var(--text-small)', fontWeight: 600,
                            color: '#ef4444', cursor: 'pointer', transition: 'all 0.15s',
                          }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.06)'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none'; }}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Editor Top Bar */}
      <header
        style={{
          height: 56,
          background: css.surface,
          borderBottom: `1px solid ${css.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 20px',
          boxShadow: isDark ? '0 1px 0 rgba(255,255,255,0.03)' : '0 1px 0 rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => {
              const isDirty = originalData && JSON.stringify(formData) !== JSON.stringify(originalData);
              if (isDirty) {
                setShowUnsavedModal(true);
              } else {
                setIsEditing(false);
              }
            }}
            style={{
              background: 'none', border: `1px solid ${css.border}`,
              borderRadius: 9, padding: '7px 12px',
              cursor: 'pointer', color: css.muted,
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 'var(--text-small)', fontWeight: 600,
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = css.text;
              (e.currentTarget as HTMLElement).style.background = css.surface2;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = css.muted;
              (e.currentTarget as HTMLElement).style.background = 'none';
            }}
          >
            <ChevronLeft size={16} /> Back
          </button>
          <span
            style={{
              fontSize: 'var(--text-small)', fontWeight: 700,
              color: css.muted, padding: '3px 10px',
              background: css.surface2, borderRadius: 8,
            }}
          >
            {editingPost ? 'Editing article' : 'New article'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {saveStatus && (
            <span
              className="editor-header-draft-label"
              style={{
                fontSize: 'var(--text-small)',
                color: saveStatus === 'dirty' ? '#f59e0b' : saveStatus === 'saving' ? css.accent : '#10b981',
                fontWeight: 600,
                fontStyle: 'italic',
                marginRight: 6,
              }}
            >
              {saveStatus === 'dirty'
                ? 'Unsaved changes'
                : saveStatus === 'saving'
                ? 'Saving local backup...'
                : 'Draft saved locally'}
            </span>
          )}
          <div style={{
            display: 'flex',
            background: css.surface2,
            border: `1px solid ${css.border}`,
            borderRadius: 10,
            padding: 2,
            gap: 2,
          }}>
            {[
              { id: 'edit', label: 'Edit', icon: <FileText size={13} /> },
              { id: 'split', label: 'Split', icon: <Columns size={13} />, desktopOnly: true },
              { id: 'preview', label: 'Preview', icon: <Eye size={13} /> }
            ].map(tab => {
              const active = editorMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEditorMode(tab.id as any)}
                  className={tab.desktopOnly ? 'desktop-only-btn' : ''}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 8,
                    fontSize: 'var(--text-small)',
                    fontWeight: active ? 700 : 500,
                    background: active ? css.surface : 'transparent',
                    border: 'none',
                    color: active ? css.accent : css.muted,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
          <ThemeToggle />
          <button
            onClick={() => handleSave('Published')}
            style={{
              background: `linear-gradient(135deg, ${css.accent}, var(--accent2))`,
              border: 'none', color: 'var(--btn-primary-text)',
              padding: '8px 20px', borderRadius: 10,
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 7,
              boxShadow: `0 4px 12px color-mix(in srgb, ${css.accent} 25%, transparent)`,
            }}
          >
            <Save size={15} /> Publish
          </button>
        </div>
      </header>

      {/* Editor Main */}
      <div className="blog-editor-main" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {editorMode === 'preview' && (
          /* Live Preview Container */
          <div
            className="blog-editor-preview-area"
            style={{
              flex: 1,
              overflowY: 'auto',
              background: css.bg,
              display: 'flex',
              justifyContent: 'center',
              padding: '60px 20px',
            }}
          >
            {renderPreviewContent()}
          </div>
        )}

        {editorMode === 'edit' && (
          <>
            {/* Writing area */}
            <div
              className="blog-editor-writing-area"
              style={{
                flex: 1, overflowY: 'auto',
                background: css.bg,
                display: 'flex', justifyContent: 'center',
                padding: '60px 40px',
              }}
            >
              <div style={{ width: '100%', maxWidth: 1100 }}>
                {/* Recovery Banner */}
                {hasAutosaveToRestore && (
                  <div style={{
                    background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(79,70,229,0.05)',
                    border: `1px solid color-mix(in srgb, ${css.accent} 27%, transparent)`,
                    borderRadius: 12,
                    padding: '12px 18px',
                    marginBottom: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}>
                    <div>
                      <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: css.text }}>Unsaved local backup found</span>
                      <p style={{ fontSize: 'var(--text-small)', color: css.muted, margin: '2px 0 0' }}>
                        An auto-saved draft from {new Date(hasAutosaveToRestore.timestamp).toLocaleString()} was found.
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => {
                          setFormData(hasAutosaveToRestore.formData);
                          setOriginalData(hasAutosaveToRestore.formData);
                          setHasAutosaveToRestore(null);
                        }}
                        style={{
                          background: css.accent,
                          border: 'none',
                          color: 'var(--btn-primary-text)',
                          padding: '6px 14px',
                          borderRadius: 8,
                          fontSize: 'var(--text-small)',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        Restore Draft
                      </button>
                      <button
                        onClick={() => {
                          try {
                            localStorage.removeItem('admin_blog_autosave');
                          } catch (e) {}
                          setHasAutosaveToRestore(null);
                        }}
                        style={{
                          background: 'none',
                          border: `1px solid ${css.border}`,
                          color: css.text,
                          padding: '6px 14px',
                          borderRadius: 8,
                          fontSize: 'var(--text-small)',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Discard
                      </button>
                    </div>
                  </div>
                )}

                {/* Title */}
                <textarea
                  placeholder="Article title..."
                  value={formData.title}
                  onChange={e => {
                    const newTitle = e.target.value;
                    setFormData(f => {
                      const updated = { ...f, title: newTitle };
                      if (!isSlugManual) {
                        updated.slug = generateSlug(newTitle);
                      }
                      return updated;
                    });
                    e.target.style.height = 'auto';
                    e.target.style.height = `${e.target.scrollHeight}px`;
                  }}
                  ref={el => {
                    if (el) {
                      el.style.height = 'auto';
                      el.style.height = `${el.scrollHeight}px`;
                    }
                  }}
                  style={{
                    width: '100%', fontSize: '2.2rem', fontWeight: 800,
                    background: 'none', border: 'none',
                    color: css.text, outline: 'none', resize: 'none',
                    lineHeight: 1.2, letterSpacing: '-0.03em', marginBottom: '1.5rem',
                    fontFamily: "'Inter', sans-serif",
                    height: 'auto',
                    minHeight: '2.8rem',
                    overflow: 'hidden',
                  }}
                />

                {/* TipTap Full Editor */}
                <FullEditor
                  content={formData.content}
                  onChange={(html: string) => handleEditorChange(html)}
                  isDark={isDark}
                />
              </div>
            </div>

        {/* Settings sidebar */}
        <aside
          className="blog-editor-sidebar"
          style={{
            width: 310, background: css.surface,
            borderLeft: `1px solid ${css.border}`,
            display: 'flex', flexDirection: 'column',
            overflowY: 'auto',
          }}
        >
          {/* Tab Switcher */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${css.border}`, flexShrink: 0 }}>
            <button
              onClick={() => setSidebarTab('settings')}
              style={{
                flex: 1, padding: '14px 10px', fontSize: 'var(--text-small)', fontWeight: 700,
                background: sidebarTab === 'settings' ? css.surface2 : 'transparent',
                color: sidebarTab === 'settings' ? css.accent : css.muted,
                border: 'none', borderBottom: sidebarTab === 'settings' ? `2px solid ${css.accent}` : 'none',
                cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em',
                transition: 'all 0.15s',
              }}
            >
              ⚙️ Settings
            </button>
            <button
              onClick={() => setSidebarTab('seo')}
              style={{
                flex: 1, padding: '14px 10px', fontSize: 'var(--text-small)', fontWeight: 700,
                background: sidebarTab === 'seo' ? css.surface2 : 'transparent',
                color: sidebarTab === 'seo' ? css.accent : css.muted,
                border: 'none', borderBottom: sidebarTab === 'seo' ? `2px solid ${css.accent}` : 'none',
                cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em',
                transition: 'all 0.15s',
              }}
            >
              📈 SEO Score
            </button>
          </div>

          {sidebarTab === 'settings' ? (
            <div style={{ padding: '20px 20px' }}>
              <p style={{ fontSize: 'var(--text-small)', fontWeight: 800, color: css.muted, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 18px' }}>
                Post Settings
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {/* Category */}
                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    Category
                  </label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <select
                      value={formData.category}
                      onChange={e => setFormData(f => ({ ...f, category: e.target.value }))}
                      style={{
                        flex: 1, background: css.inputBg,
                        border: `1px solid ${css.border}`, color: css.text,
                        padding: '10px 12px', borderRadius: 10, outline: 'none',
                        cursor: 'pointer', fontSize: 'var(--text-small)', fontWeight: 600,
                      }}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => setShowCategoryManager(true)}
                      style={{
                        background: css.surface2, border: `1px solid ${css.border}`,
                        borderRadius: 10, padding: '10px', cursor: 'pointer', color: css.text,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        height: 40, width: 40,
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = css.hoverBg; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = css.surface2; }}
                      title="Manage Categories"
                    >
                      ⚙️
                    </button>
                  </div>
                </div>

                {/* Slug */}
                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    URL Slug
                  </label>
                  <input
                    type="text" value={formData.slug}
                    onChange={e => {
                      setIsSlugManual(true);
                      setFormData(f => ({ ...f, slug: e.target.value }));
                    }}
                    style={{
                      width: '100%', background: css.inputBg,
                      border: `1px solid ${slugError ? '#ef4444' : css.border}`, color: css.text,
                      padding: '10px 12px', borderRadius: 10, outline: 'none', fontSize: 'var(--text-small)',
                    }}
                  />
                  {slugError && (
                    <p style={{ fontSize: 'var(--text-small)', color: '#ef4444', fontWeight: 600, margin: '6px 0 0' }}>
                      ⚠️ {slugError}
                    </p>
                  )}
                  {isSlugManual && (
                    <button
                      onClick={() => {
                        setIsSlugManual(false);
                        setFormData(f => ({ ...f, slug: generateSlug(f.title) }));
                      }}
                      style={{
                        background: 'none', border: 'none', color: css.accent, fontSize: 'var(--text-small)', fontWeight: 700,
                        cursor: 'pointer', padding: 0, marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.05em'
                      }}
                    >
                      Auto-generate from title 🔄
                    </button>
                  )}
                </div>

                {/* Read Time */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0 }}>
                      Read Time (minutes)
                    </label>
                    {isReadTimeManual && (
                      <button
                        onClick={() => {
                          setIsReadTimeManual(false);
                          setFormData(f => ({ ...f, readTime: calculateReadTime(f.content) }));
                        }}
                        style={{
                          background: 'none', border: 'none', color: css.accent, fontSize: 'var(--text-small)', fontWeight: 700,
                          cursor: 'pointer', padding: 0, textTransform: 'uppercase', letterSpacing: '0.05em'
                        }}
                      >
                        Auto-detect 🔄
                      </button>
                    )}
                  </div>
                  <input
                    type="number"
                    min={1}
                    value={formData.readTime}
                    onChange={e => {
                      setIsReadTimeManual(true);
                      setFormData(f => ({ ...f, readTime: parseInt(e.target.value) || 1 }));
                    }}
                    style={{
                      width: '100%', background: css.inputBg,
                      border: `1px solid ${css.border}`, color: css.text,
                      padding: '10px 12px', borderRadius: 10, outline: 'none', fontSize: 'var(--text-small)',
                      fontWeight: 600,
                    }}
                  />
                </div>

                {/* Featured image */}
                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    Featured Image
                  </label>
                  <div
                    onClick={() => document.getElementById('featured-image-input')?.click()}
                    style={{
                      width: '100%', height: 130,
                      background: css.inputBg,
                      border: `2px dashed ${css.border}`,
                      borderRadius: 12,
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', overflow: 'hidden', position: 'relative',
                    }}
                  >
                    {formData.image ? (
                      <Image src={formData.image} fill unoptimized style={{ objectFit: 'cover' }} alt="Featured" />
                    ) : (
                      <>
                        <ImageIcon size={22} color={css.muted} style={{ pointerEvents: 'none' }} />
                        <span style={{ fontSize: 'var(--text-small)', color: css.muted, marginTop: 6, fontWeight: 500, pointerEvents: 'none' }}>
                          Set featured image
                        </span>
                      </>
                    )}
                  </div>
                  <input id="featured-image-input" type="file" hidden accept="image/*" onChange={handleImageUpload} />
                  <div style={{ marginTop: 8 }}>
                    <input
                      type="text"
                      placeholder="Or image path (e.g. /images/blog/...)"
                      value={formData.image || ''}
                      onChange={e => setFormData(f => ({ ...f, image: e.target.value }))}
                      style={{
                        width: '100%',
                        background: css.inputBg,
                        border: `1px solid ${css.border}`,
                        color: css.text,
                        padding: '6px 10px',
                        borderRadius: 8,
                        fontSize: '0.78rem',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  {formData.image && (
                    <button
                      onClick={() => setFormData(f => ({ ...f, image: '' }))}
                      style={{ marginTop: 6, background: 'none', border: 'none', color: '#ef4444', fontSize: 'var(--text-small)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                    >
                      Remove image
                    </button>
                  )}
                </div>

                {/* Excerpt */}
                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    Excerpt
                  </label>
                  <textarea
                    value={formData.excerpt}
                    onChange={e => setFormData(f => ({ ...f, excerpt: e.target.value }))}
                    rows={4}
                    style={{
                      width: '100%', background: css.inputBg,
                      border: `1px solid ${css.border}`, color: css.text,
                      padding: '10px 12px', borderRadius: 10, outline: 'none',
                      fontSize: 'var(--text-small)', resize: 'none', lineHeight: 1.6,
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ fontSize: 'var(--text-small)', fontWeight: 800, color: css.muted, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
                  SEO Analyzer
                </p>
                <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: css.accent, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Globe size={11} /> PRO Enabled
                </span>
              </div>

              {/* Focus Keyword Input */}
              <div>
                <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Focus Keyword(s)
                </label>
                <input
                  type="text"
                  placeholder="Enter keywords (comma separated)..."
                  value={formData.focusedKeyword}
                  onChange={e => setFormData(f => ({ ...f, focusedKeyword: e.target.value }))}
                  style={{
                    width: '100%', background: css.inputBg,
                    border: `1px solid ${css.border}`, color: css.text,
                    padding: '10px 12px', borderRadius: 10, outline: 'none', fontSize: 'var(--text-small)',
                    fontWeight: 600,
                  }}
                />
                <span style={{ fontSize: 'var(--text-small)', color: css.muted, marginTop: 4, display: 'block', fontWeight: 500 }}>
                  First keyword acts as the primary focus keyword.
                </span>
              </div>

              {(() => {
                const keywords = formData.focusedKeyword
                  ? formData.focusedKeyword.split(',').map((k: string) => k.trim()).filter(Boolean)
                  : [];

                if (keywords.length === 0) {
                  return (
                    <div style={{
                      padding: '30px 20px', textAlign: 'center', border: `1px dashed ${css.border}`,
                      borderRadius: 16, color: css.muted, fontSize: 'var(--text-small)', lineHeight: 1.6
                    }}>
                      Enter a focus keyword to see your SEO score and analyze content in real-time.
                    </div>
                  );
                }

                const otherPosts = posts.filter((p: any) => p.id !== editingPost?.id);
                const keywordAnalyses = keywords.map((kw: string) => {
                  return {
                    keyword: kw,
                    analysis: calculateSeoScore(
                      formData.title,
                      formData.slug,
                      formData.content,
                      formData.excerpt,
                      kw,
                      otherPosts
                    )
                  };
                });

                const activeIdx = activeKeywordIndex >= keywords.length ? 0 : activeKeywordIndex;
                const activeAnalysis = keywordAnalyses[activeIdx];
                if (!activeAnalysis) return null;

                const radius = 26;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (activeAnalysis.analysis.score / 100) * circumference;
                const scoreColor = activeAnalysis.analysis.score >= 80 ? '#10b981' : activeAnalysis.analysis.score >= 50 ? '#f59e0b' : '#ef4444';

                const googleBg = isDark ? '#171717' : '#ffffff';
                const googleTitleColor = isDark ? '#8ab4f8' : '#1a0dab';
                const googleUrlColor = isDark ? '#bdc1c6' : '#202124';
                const googleSnippetColor = isDark ? '#bdc1c6' : '#4d5156';

                const getLengthColor = (len: number, min: number, max: number) => {
                  if (len >= min && len <= max) return '#10b981';
                  if (len > 0 && (len >= min - 10 && len <= max + 10)) return '#f59e0b';
                  return '#ef4444';
                };

                return (
                  <>
                    {/* Keyword Tags Switcher */}
                    <div>
                      <label style={{ display: 'block', fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        Selected Keywords & Scores
                      </label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {keywordAnalyses.map((item, idx) => {
                          const isActive = idx === activeIdx;
                          const score = item.analysis.score;
                          const tagScoreColor = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';
                          const tagBg = isActive ? `${tagScoreColor}20` : css.surface2;
                          const tagBorder = `1px solid ${isActive ? tagScoreColor : css.border}`;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveKeywordIndex(idx)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '5px 10px',
                                borderRadius: 14,
                                background: tagBg,
                                border: tagBorder,
                                color: isActive ? css.text : css.muted,
                                fontSize: 'var(--text-small)',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.15s',
                              }}
                            >
                              {idx === 0 && <Sparkles size={11} style={{ color: '#f59e0b' }} />}
                              <span>{item.keyword}</span>
                              <span style={{
                                background: tagScoreColor,
                                color: '#fff',
                                borderRadius: 99,
                                padding: '1px 5px',
                                fontSize: 'var(--text-small)',
                                fontWeight: 800,
                              }}>{score}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Google Snippet Editor Accordion */}
                    <div style={{ borderTop: `1px solid ${css.border}`, paddingTop: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: css.muted, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                          Google Snippet Preview
                        </span>
                        <div style={{ display: 'flex', background: css.surface2, border: `1px solid ${css.border}`, borderRadius: 8, padding: 2, gap: 2 }}>
                          <button
                            type="button"
                            onClick={() => setSnippetDevice('desktop')}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', borderRadius: 6,
                              fontSize: 'var(--text-small)', fontWeight: 600, border: 'none', cursor: 'pointer',
                              background: snippetDevice === 'desktop' ? css.surface : 'transparent',
                              color: snippetDevice === 'desktop' ? css.accent : css.muted,
                            }}
                          >
                            <Laptop size={11} /> Desktop
                          </button>
                          <button
                            type="button"
                            onClick={() => setSnippetDevice('mobile')}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', borderRadius: 6,
                              fontSize: 'var(--text-small)', fontWeight: 600, border: 'none', cursor: 'pointer',
                              background: snippetDevice === 'mobile' ? css.surface : 'transparent',
                              color: snippetDevice === 'mobile' ? css.accent : css.muted,
                            }}
                          >
                            <Smartphone size={11} /> Mobile
                          </button>
                        </div>
                      </div>

                      {/* Mock Card */}
                      {(() => {
                        const displayTitle = formData.title || 'Untitled Story';
                        const displaySlug = formData.slug || 'untitled-story';
                        const displayExcerpt = formData.excerpt || 'Please write a meta description (excerpt) for this article to display here in Google search results.';
                        const isMobile = snippetDevice === 'mobile';

                        return (
                          <div style={{
                            background: googleBg,
                            border: `1px solid ${css.border}`,
                            borderRadius: 12,
                            padding: 14,
                            boxShadow: css.shadow,
                            fontFamily: 'arial, sans-serif',
                            marginBottom: 16,
                            width: '100%',
                            boxSizing: 'border-box',
                            maxWidth: isMobile ? 280 : '100%',
                            margin: isMobile ? '0 auto 16px' : '0 0 16px',
                            textAlign: 'left',
                          }}>
                            {/* Favicon & Breadcrumb */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                              <div style={{
                                width: 14, height: 14, borderRadius: '50%', background: css.accent,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--btn-primary-text)', fontSize: 'var(--text-small)', fontWeight: 800,
                              }}>
                                D
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <span style={{ fontSize: 'var(--text-small)', color: isDark ? '#bdc1c6' : '#202124', fontWeight: 500, lineHeight: 1 }}>
                                  dattasable.com
                                </span>
                                <span style={{ fontSize: 'var(--text-small)', color: isDark ? '#9aa0a6' : '#4d5156', lineHeight: 1 }}>
                                  blog › {displaySlug}
                                </span>
                              </div>
                            </div>

                            {/* Title */}
                            <h4 style={{
                              fontSize: isMobile ? 15 : 17,
                              fontWeight: 400,
                              color: googleTitleColor,
                              margin: '4px 0',
                              lineHeight: 1.3,
                              textDecoration: 'none',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              cursor: 'pointer',
                            }}
                            onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                            onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                            >
                              {displayTitle}
                            </h4>

                            {/* Excerpt */}
                            <p style={{
                              fontSize: 'var(--text-small)',
                              color: googleSnippetColor,
                              margin: '4px 0 0',
                              lineHeight: 1.4,
                              display: '-webkit-box',
                              WebkitLineClamp: isMobile ? 3 : 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}>
                              {displayExcerpt}
                            </p>
                          </div>
                        );
                      })()}

                      {/* Interactive Snippet Inputs */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderTop: `1px dashed ${css.border}`, paddingTop: 14 }}>
                        {/* SEO Title Input */}
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                            <label style={{ fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>SEO Title</label>
                            <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: getLengthColor(formData.title.length, 40, 70) }}>
                              {formData.title.length} / 70
                            </span>
                          </div>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={e => {
                              const newTitle = e.target.value;
                              setFormData(f => {
                                const updated = { ...f, title: newTitle };
                                if (!isSlugManual) {
                                  updated.slug = generateSlug(newTitle);
                                }
                                return updated;
                              });
                            }}
                            style={{
                              width: '100%', background: css.inputBg, border: `1px solid ${css.border}`, color: css.text,
                              padding: '8px 10px', borderRadius: 8, outline: 'none', fontSize: 'var(--text-small)', fontWeight: 600,
                            }}
                          />
                        </div>

                        {/* URL Slug Input */}
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                            <label style={{ fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>URL Slug</label>
                            <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: getLengthColor(formData.slug.length, 1, 75) }}>
                              {formData.slug.length} / 75
                            </span>
                          </div>
                          <input
                            type="text"
                            value={formData.slug}
                            onChange={e => {
                              setIsSlugManual(true);
                              setFormData(f => ({ ...f, slug: e.target.value }));
                            }}
                            style={{
                              width: '100%', background: css.inputBg, border: `1px solid ${slugError ? '#ef4444' : css.border}`, color: css.text,
                              padding: '8px 10px', borderRadius: 8, outline: 'none', fontSize: 'var(--text-small)', fontWeight: 600,
                            }}
                          />
                        </div>

                        {/* Meta Description Input */}
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                            <label style={{ fontSize: 'var(--text-small)', color: css.muted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Meta Description</label>
                            <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: getLengthColor(formData.excerpt.length, 120, 160) }}>
                              {formData.excerpt.length} / 160
                            </span>
                          </div>
                          <textarea
                            value={formData.excerpt}
                            onChange={e => setFormData(f => ({ ...f, excerpt: e.target.value }))}
                            rows={3}
                            style={{
                              width: '100%', background: css.inputBg, border: `1px solid ${css.border}`, color: css.text,
                              padding: '8px 10px', borderRadius: 8, outline: 'none', fontSize: 'var(--text-small)', fontWeight: 600,
                              resize: 'none', lineHeight: 1.5, fontFamily: 'inherit',
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Circular Score Progress */}
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 16,
                      background: css.surface2, padding: '12px 16px', borderRadius: 16,
                      border: `1px solid ${css.border}`
                    }}>
                      <div style={{ position: 'relative', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="56" height="56" viewBox="0 0 56 56" style={{ transform: 'rotate(-90deg)', position: 'absolute', top: 0, left: 0 }}>
                          <circle cx="28" cy="28" r="23" fill="transparent" stroke={isDark ? '#334155' : '#e2e8f0'} strokeWidth="5" />
                          <circle
                            cx="28" cy="28" r="23" fill="transparent"
                            stroke={scoreColor}
                            strokeWidth="5"
                            strokeDasharray={2 * Math.PI * 23}
                            strokeDashoffset={2 * Math.PI * 23 - (activeAnalysis.analysis.score / 100) * (2 * Math.PI * 23)}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dashoffset 0.35s' }}
                          />
                        </svg>
                        <span style={{ fontSize: 'var(--text-small)', fontWeight: 900, color: scoreColor }}>
                          {activeAnalysis.analysis.score}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: 14, fontWeight: 800, color: scoreColor }}>
                          {activeAnalysis.analysis.score >= 80 ? 'Great SEO' : activeAnalysis.analysis.score >= 50 ? 'Needs Work' : 'Poor SEO'}
                        </span>
                        <span style={{ fontSize: 'var(--text-small)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: css.muted }}>
                          Keyword: "{activeAnalysis.keyword}"
                        </span>
                      </div>
                    </div>

                    {/* Categorized Diagnostic Tabs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <span style={{ fontSize: 'var(--text-small)', fontWeight: 800, color: css.muted, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        Analysis Diagnostics
                      </span>

                      {/* Sub-tab Selector */}
                      <div style={{
                        display: 'flex',
                        background: css.surface2,
                        border: `1px solid ${css.border}`,
                        borderRadius: 10,
                        padding: 2,
                        gap: 2,
                      }}>
                        {[
                          { id: 'basic', label: 'Basic' },
                          { id: 'additional', label: 'Additional' },
                          { id: 'title', label: 'Title' },
                          { id: 'content', label: 'Content' }
                        ].map(t => {
                          const active = seoTab === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setSeoTab(t.id as any)}
                              style={{
                                flex: 1,
                                padding: '6px 2px',
                                borderRadius: 8,
                                fontSize: 'var(--text-small)',
                                fontWeight: active ? 700 : 500,
                                background: active ? css.surface : 'transparent',
                                border: 'none',
                                color: active ? css.accent : css.muted,
                                cursor: 'pointer',
                                textAlign: 'center',
                                transition: 'all 0.15s',
                              }}
                            >
                              {t.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Checklist */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                        {(activeAnalysis.analysis.categories[seoTab] || []).map((check: any) => (
                          <div
                            key={check.id}
                            style={{
                              display: 'flex', alignItems: 'flex-start', gap: 10,
                              fontSize: 'var(--text-small)', fontWeight: 500, color: check.passed ? css.text : css.muted
                            }}
                          >
                            <span style={{
                              marginTop: 1,
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              flexShrink: 0
                            }}>
                              {check.passed ? (
                                <CheckCircle2 size={14.5} style={{ color: '#10b981' }} />
                              ) : (
                                <XCircle size={14.5} style={{ color: '#ef4444' }} />
                              )}
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              <span style={{ lineHeight: 1.25 }}>{check.label}</span>
                              <span style={{ fontSize: 'var(--text-small)', color: css.muted, fontWeight: 600 }}>
                                {check.passed ? `Passed (+${check.pts} pts)` : `Missing (-${check.pts} pts)`}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </aside>
          </>
        )}
      </div>
      <style>{`
        .desktop-only {
          display: block !important;
        }
        .mobile-only {
          display: none !important;
        }
        @media (max-width: 768px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-only {
            display: flex !important;
          }
        }
        @media (max-width: 900px) {
          .blog-editor-main {
            flex-direction: column !important;
            overflow-y: auto !important;
          }
          .blog-editor-writing-area {
            padding: 30px 20px !important;
            flex: none !important;
            overflow-y: visible !important;
          }
          .blog-editor-sidebar {
            width: 100% !important;
            border-left: none !important;
            border-top: 1px solid ${css.border} !important;
            flex: none !important;
            overflow-y: visible !important;
          }
          .desktop-only-btn {
            display: none !important;
          }
        }
        @media (max-width: 500px) {
          .editor-header-draft-label {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
