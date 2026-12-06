'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  RefreshCw,
  Save,
  Star,
  Trash2,
} from 'lucide-react';
import adminStyles from '@/components/admin/AdminCommon.module.css';
import type { LinkHubCategoryData, LinkHubItemData, LinkHubProfileData } from '@/lib/link-hub/defaults';
import type { LinkHubAnalyticsSummary } from '@/lib/link-hub/service';

const ICON_OPTIONS = [
  'globe',
  'cpu',
  'sparkles',
  'briefcase',
  'layers',
  'file-text',
  'shield-check',
  'table',
  'zap',
  'users',
  'bar-chart',
  'book-open',
  'flask',
  'award',
  'compass',
  'linkedin',
  'github',
  'message-square',
  'send',
  'mail',
];

export default function AdminLinksPage() {
  const [tab, setTab] = useState<'links' | 'profile' | 'analytics'>('links');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [profile, setProfile] = useState<LinkHubProfileData | null>(null);
  const [categories, setCategories] = useState<LinkHubCategoryData[]>([]);
  const [analytics, setAnalytics] = useState<LinkHubAnalyticsSummary | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategoryId, setNewCategoryId] = useState('');
  const [newIcon, setNewIcon] = useState('globe');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/links');
      if (res.ok) {
        const json = await res.json();
        setProfile(json.profile);
        setCategories(json.categories || []);
        setAnalytics(json.analytics || null);
        if (!newCategoryId && json.categories?.[0]?.id) {
          setNewCategoryId(json.categories[0].id);
        }
      } else {
        setNotice('Failed to load Link Hub data.');
      }
    } catch {
      setNotice('Unable to reach /api/admin/links.');
    } finally {
      setLoading(false);
    }
  }, [newCategoryId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const postAction = async (payload: Record<string, unknown>, successMessage: string) => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch('/api/admin/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setNotice(json.error || 'Operation failed.');
      } else {
        setNotice(successMessage);
        await loadData();
      }
    } catch {
      setNotice('Request failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim() || !newCategoryId) return;
    await postAction(
      {
        action: 'createItem',
        item: {
          categoryId: newCategoryId,
          title: newTitle.trim(),
          description: newDesc.trim() || newTitle.trim(),
          url: newUrl.trim(),
          icon: newIcon,
          isPublished: true,
          isFeatured: false,
          healthStatus: 'MANUAL_CHECK',
        },
      },
      'Link item created.'
    );
    setNewTitle('');
    setNewUrl('');
    setNewDesc('');
  };

  const handleToggleItem = async (item: LinkHubItemData, patch: Partial<LinkHubItemData>) => {
    await postAction(
      {
        action: 'updateItem',
        id: item.id,
        item: {
          categoryId: item.categoryId,
          title: item.title,
          description: item.description,
          url: item.url,
          secondaryUrl: item.secondaryUrl,
          secondaryLabel: item.secondaryLabel,
          icon: item.icon,
          thumbnail: item.thumbnail,
          sortOrder: item.sortOrder,
          isFeatured: patch.isFeatured ?? item.isFeatured,
          isPublished: patch.isPublished ?? item.isPublished,
          publishAt: item.publishAt,
          expiresAt: item.expiresAt,
          healthStatus: item.healthStatus,
        },
      },
      'Link updated.'
    );
  };

  const handleReorder = async (cat: LinkHubCategoryData, index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= cat.items.length) return;
    const reordered = [...cat.items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    await postAction(
      {
        action: 'reorderItems',
        items: reordered.map((it, idx) => ({ id: it.id, sortOrder: idx + 1 })),
      },
      'Order saved.'
    );
  };

  return (
    <div style={{ padding: '24px', maxWidth: 1240, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Link Hub CMS</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '0.875rem' }}>
            Manage links, categories, featured cards, link health, and analytics for /links.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/links" target="_blank" className={adminStyles.secondary}>
            Preview /links <ExternalLink size={14} />
          </Link>
          <button type="button" onClick={() => void loadData()} className={adminStyles.secondary} disabled={loading}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {notice && (
        <div role="status" style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface2)', marginBottom: 16, fontSize: '0.875rem' }}>
          {notice}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <button type="button" onClick={() => setTab('links')} className={tab === 'links' ? adminStyles.primary : adminStyles.secondary}>
          Links &amp; Categories
        </button>
        <button type="button" onClick={() => setTab('profile')} className={tab === 'profile' ? adminStyles.primary : adminStyles.secondary}>
          Profile &amp; SEO
        </button>
        <button type="button" onClick={() => setTab('analytics')} className={tab === 'analytics' ? adminStyles.primary : adminStyles.secondary}>
          Analytics
        </button>
      </div>

      {loading ? (
        <p>Loading Link Hub...</p>
      ) : tab === 'links' ? (
        <div style={{ display: 'grid', gap: 20 }}>
          <form onSubmit={handleCreateItem} style={{ padding: 16, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Add New Link</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              <select value={newCategoryId} onChange={(e) => setNewCategoryId(e.target.value)} className={adminStyles.input} aria-label="Category">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Title" className={adminStyles.input} required />
              <input value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="https://... or /path" className={adminStyles.input} required />
              <select value={newIcon} onChange={(e) => setNewIcon(e.target.value)} className={adminStyles.input} aria-label="Icon">
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>{ic}</option>
                ))}
              </select>
            </div>
            <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Concise description" className={adminStyles.input} />
            <div>
              <button type="submit" className={adminStyles.primary} disabled={saving}>
                <Plus size={14} /> Add Link
              </button>
            </div>
          </form>

          {categories.map((cat) => (
            <section key={cat.id} style={{ padding: 16, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{cat.name} ({cat.items.length})</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Slug: {cat.slug}</span>
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                {cat.items.map((item, idx) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)' }}>
                    <div style={{ minWidth: 220, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                        {item.title}{' '}
                        <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 500 }}>
                          [{item.isPublished ? 'Published' : 'Draft'} · {item.healthStatus}]
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{item.url}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" className={adminStyles.secondary} onClick={() => void handleReorder(cat, idx, -1)} aria-label={`Move ${item.title} up`} disabled={idx === 0 || saving}>
                        <ArrowUp size={13} />
                      </button>
                      <button type="button" className={adminStyles.secondary} onClick={() => void handleReorder(cat, idx, 1)} aria-label={`Move ${item.title} down`} disabled={idx === cat.items.length - 1 || saving}>
                        <ArrowDown size={13} />
                      </button>
                      <button type="button" className={adminStyles.secondary} onClick={() => void handleToggleItem(item, { isFeatured: !item.isFeatured })} aria-label={`Toggle featured for ${item.title}`} disabled={saving}>
                        <Star size={13} /> {item.isFeatured ? 'Featured' : 'Feature'}
                      </button>
                      <button type="button" className={adminStyles.secondary} onClick={() => void handleToggleItem(item, { isPublished: !item.isPublished })} aria-label={`Toggle visibility for ${item.title}`} disabled={saving}>
                        {item.isPublished ? <Eye size={13} /> : <EyeOff size={13} />} {item.isPublished ? 'Enabled' : 'Disabled'}
                      </button>
                      <button type="button" className={adminStyles.secondary} onClick={() => void postAction({ action: 'checkHealth', id: item.id }, `Checked health for ${item.title}.`)} disabled={saving}>
                        <Activity size={13} /> Check
                      </button>
                      <button type="button" className={adminStyles.secondary} onClick={() => void postAction({ action: 'deleteItem', id: item.id }, 'Link deleted.')} aria-label={`Delete ${item.title}`} disabled={saving}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : tab === 'profile' && profile ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void postAction({ action: 'updateProfile', profile }, 'Profile & SEO saved.');
          }}
          style={{ padding: 20, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', display: 'grid', gap: 12 }}
        >
          <label className={adminStyles.label}>Display Name
            <input className={adminStyles.input} value={profile.displayName} onChange={(e) => setProfile({ ...profile, displayName: e.target.value })} />
          </label>
          <label className={adminStyles.label}>Headline
            <input className={adminStyles.input} value={profile.headline} onChange={(e) => setProfile({ ...profile, headline: e.target.value })} />
          </label>
          <label className={adminStyles.label}>Biography
            <textarea className={adminStyles.input} rows={3} value={profile.biography} onChange={(e) => setProfile({ ...profile, biography: e.target.value })} />
          </label>
          <label className={adminStyles.label}>Availability Banner (optional)
            <input className={adminStyles.input} value={profile.availability || ''} onChange={(e) => setProfile({ ...profile, availability: e.target.value || null })} />
          </label>
          <label className={adminStyles.label}>SEO Title
            <input className={adminStyles.input} value={profile.seoTitle} onChange={(e) => setProfile({ ...profile, seoTitle: e.target.value })} />
          </label>
          <label className={adminStyles.label}>SEO Description
            <textarea className={adminStyles.input} rows={2} value={profile.seoDescription} onChange={(e) => setProfile({ ...profile, seoDescription: e.target.value })} />
          </label>
          <div>
            <button type="submit" className={adminStyles.primary} disabled={saving}>
              <Save size={14} /> Save Profile
            </button>
          </div>
        </form>
      ) : analytics ? (
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
            <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Page Views (30d)</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics.totalViews}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Link Clicks (30d)</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics.totalClicks}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>CTR</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics.ctrPercent}%</div>
            </div>
            <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>vCard / QR / Resume</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                {analytics.vcardDownloads} / {analytics.qrActions} / {analytics.resumeDownloads}
              </div>
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 700 }}>Top Links</h2>
            {analytics.topLinks.length === 0 ? (
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: 0 }}>No recorded clicks yet.</p>
            ) : (
              analytics.topLinks.map((row) => (
                <div key={row.itemId} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{row.title}</span>
                  <strong>{row.clicks}</strong>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
