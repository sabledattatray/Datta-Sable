'use client';

import { useCallback, useRef } from 'react';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, Edit3, ExternalLink, RefreshCw, Save, Search, ShieldCheck, Trash2, X } from 'lucide-react';
import { LEAD_PIPELINE_STATUSES } from '@/lib/development-initiative/constants';

interface LeadRecord {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  existingWebsite: string | null;
  projectCategory: string;
  projectName: string;
  requirements: string;
  budgetRange: string;
  expectedTimeline: string;
  selectedOffer: string;
  status: string;
  internalNotes: string | null;
  leadSource: string | null;
  utmSource: string | null;
  createdAt: string;
  allocations: { id: string; offerType: string; allocationStatus: string }[];
  proposals: { id: string; projectScope: string; estimatedAmount: number; currency: string; estimatedTimeline: string; proposalStatus: string }[];
  payments: { id: string; amount: number; currency: string; paymentStatus: string; providerReference: string | null }[];
  activities: { id: string; activityType: string; description: string; performedBy: string; createdAt: string }[];
}

export default function AdminDevelopmentLeadsPage() {
  const [loading, setLoading] = useState(true);
  const [campaign, setCampaign] = useState<any>(null);
  const [kpis, setKpis] = useState<any>(null);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [offerFilter, setOfferFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<LeadRecord | null>(null);
  const [notes, setNotes] = useState('');
  const [statusEdit, setStatusEdit] = useState('NEW');
  const [proposalScope, setProposalScope] = useState('');
  const [proposalAmount, setProposalAmount] = useState('15000');
  const [proposalTimeline, setProposalTimeline] = useState('2–4 weeks');
  const [msg, setMsg] = useState('');
  const [tab, setTab] = useState<'leads' | 'settings'>('leads');
  const [modalMode, setModalMode] = useState<'manage' | 'edit'>('manage');
  const [editForm, setEditForm] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    projectName: '',
    projectCategory: '',
    selectedOffer: 'FREE_PROJECT',
    budgetRange: '',
    expectedTimeline: '',
    requirements: '',
  });

  function openLeadModal(lead: LeadRecord, mode: 'manage' | 'edit') {
    setSelected(lead);
    setModalMode(mode);
    setNotes(lead.internalNotes || '');
    setStatusEdit(lead.status);
    setEditForm({
      fullName: lead.fullName || '',
      businessName: lead.businessName || '',
      email: lead.email || '',
      phone: lead.phone || '',
      city: lead.city || '',
      country: lead.country || '',
      projectName: lead.projectName || '',
      projectCategory: lead.projectCategory || '',
      selectedOffer: lead.selectedOffer || 'FREE_PROJECT',
      budgetRange: lead.budgetRange || '',
      expectedTimeline: lead.expectedTimeline || '',
      requirements: lead.requirements || '',
    });
  }

  async function deleteLead(lead: LeadRecord) {
    if (!window.confirm(`Delete enquiry from "${lead.fullName}" (${lead.projectName})? This cannot be undone.`)) return;
    setMsg('');
    const res = await fetch(`/api/admin/development-leads/${lead.id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(data.error || 'Delete failed.');
      return;
    }
    if (selected?.id === lead.id) setSelected(null);
    setMsg('Lead deleted successfully.');
    load();
  }

  const searchSnapshot = useRef(search);
  useEffect(() => { searchSnapshot.current = search; }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (offerFilter !== 'ALL') params.set('offer', offerFilter);
      if (searchSnapshot.current.trim()) params.set('q', searchSnapshot.current.trim());
      const res = await fetch(`/api/admin/development-leads?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCampaign(data.campaign);
        setKpis(data.kpis);
        setLeads(data.leads || []);
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, offerFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  async function updateLead(id: string, payload: Record<string, unknown>) {
    setMsg('');
    const res = await fetch(`/api/admin/development-leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(data.error || 'Update failed.');
      return;
    }
    setMsg('Lead updated successfully.');
    setSelected(data.lead);
    load();
  }

  async function saveCampaignSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!campaign) return;
    setMsg('');
    const res = await fetch('/api/admin/development-leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        isActive: Boolean(campaign.isActive),
        bannerEnabled: Boolean(campaign.bannerEnabled),
        bannerText: campaign.bannerText,
        bannerCta: campaign.bannerCta,
        freeProjectCapacity: Number(campaign.freeProjectCapacity),
        discoveryCapacity: Number(campaign.discoveryCapacity),
        discoveryPrice: Number(campaign.discoveryPrice),
        waitlistEnabled: Boolean(campaign.waitlistEnabled),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setCampaign(data.campaign);
      setMsg('Campaign settings saved.');
    } else {
      setMsg('Failed to save campaign settings.');
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: 1320, margin: '0 auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Founder&apos;s Development Initiative</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13.5, margin: '4px 0 0' }}>
            Manage website development applications, slot allocations, ₹199 discovery bookings, and campaign visibility.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link href="/blog/free-website-development-launch-offer?preview=1" target="_blank" style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none', color: 'var(--text)' }}>
            Preview Draft Post <ExternalLink size={14} />
          </Link>
          <button
            type="button"
            onClick={() => {
              window.location.assign('/api/admin/development-leads?format=csv');
            }}
            style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'transparent', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text)', cursor: 'pointer' }}
          >
            <Download size={14} /> Export CSV
          </button>
          <button type="button" onClick={() => setTab(tab === 'leads' ? 'settings' : 'leads')} style={{ padding: '8px 14px', borderRadius: 8, background: 'var(--accent)', color: '#000', fontWeight: 700, fontSize: 13, border: 'none', cursor: 'pointer' }}>
            {tab === 'leads' ? 'Campaign Settings' : 'Back to Leads'}
          </button>
        </div>
      </div>

      {msg && (
        <div style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid var(--accent)', marginBottom: 18, fontSize: 13 }}>
          {msg}
        </div>
      )}

      {kpis && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
          {[
            ['Total Inquiries', kpis.totalInquiries],
            ['New Inquiries', kpis.newInquiries],
            ['Qualified', kpis.qualifiedLeads],
            ['Free Apps', kpis.freeApplications],
            ['₹199 Discovery', kpis.discoveryApplications],
            ['Consultations', kpis.consultationsBooked],
            ['Proposals Sent', kpis.proposalsSent],
            ['Projects Won', kpis.projectsWon],
            ['Pipeline Value', `₹${Number(kpis.estimatedPipelineValue || 0).toLocaleString('en-IN')}`],
            ['Revenue', `₹${Number(kpis.revenueReceived || 0).toLocaleString('en-IN')}`],
            ['Conversion', `${kpis.conversionRate}%`],
          ].map(([label, val]) => (
            <div key={String(label)} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{val}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'settings' && campaign ? (
        <form onSubmit={saveCampaignSettings} style={{ padding: 24, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--surface)', display: 'grid', gap: 16, maxWidth: 720 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Campaign Availability &amp; Banner Controls</h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
            <input type="checkbox" checked={campaign.isActive} onChange={(e) => setCampaign({ ...campaign, isActive: e.target.checked })} />
            Campaign Active
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
            <input type="checkbox" checked={campaign.bannerEnabled} onChange={(e) => setCampaign({ ...campaign, bannerEnabled: e.target.checked })} />
            Show Homepage Announcement Banner
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
            <input type="checkbox" checked={campaign.waitlistEnabled} onChange={(e) => setCampaign({ ...campaign, waitlistEnabled: e.target.checked })} />
            Enable Waitlist When Slots Full
          </label>
          <div>
            <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Banner Text</label>
            <input style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} value={campaign.bannerText} onChange={(e) => setCampaign({ ...campaign, bannerText: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Free Capacity</label>
              <input type="number" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} value={campaign.freeProjectCapacity} onChange={(e) => setCampaign({ ...campaign, freeProjectCapacity: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Discovery Capacity</label>
              <input type="number" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} value={campaign.discoveryCapacity} onChange={(e) => setCampaign({ ...campaign, discoveryCapacity: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Discovery Price (INR)</label>
              <input type="number" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} value={campaign.discoveryPrice} onChange={(e) => setCampaign({ ...campaign, discoveryPrice: Number(e.target.value) })} />
            </div>
          </div>
          <button type="submit" style={{ width: 'fit-content', padding: '10px 18px', borderRadius: 8, background: 'var(--accent)', color: '#000', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Save size={15} /> Save Campaign Settings
          </button>
        </form>
      ) : (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
            <div style={{ position: 'relative', flex: '1 1 240px' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--muted)' }} />
              <input
                placeholder="Search name, business, email, project..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && load()}
                style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}
              />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
              <option value="ALL">All Statuses</option>
              {LEAD_PIPELINE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={offerFilter} onChange={(e) => setOfferFilter(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
              <option value="ALL">All Offers</option>
              <option value="FREE_PROJECT">Free Project</option>
              <option value="DISCOVERY_199">₹199 Discovery</option>
              <option value="CUSTOM_WEBSITE">Custom Website</option>
              <option value="BUSINESS_AUTOMATION">Business Automation</option>
              <option value="ADVANCED_APP">Advanced App</option>
            </select>
            <button type="button" onClick={load} style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <RefreshCw size={14} /> Refresh
            </button>
          </div>

          <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflowX: 'auto', background: 'var(--surface)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
                  <th style={{ padding: 12 }}>Applicant</th>
                  <th style={{ padding: 12 }}>Project &amp; Category</th>
                  <th style={{ padding: 12 }}>Offer / Budget</th>
                  <th style={{ padding: 12 }}>Status</th>
                  <th style={{ padding: 12 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>Loading leads...</td></tr>
                ) : leads.length === 0 ? (
                  <tr><td colSpan={5} style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>No applications yet.</td></tr>
                ) : (
                  leads.map((l) => (
                    <tr key={l.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: 12 }}>
                        <strong>{l.fullName}</strong>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l.businessName} · {l.city}, {l.country}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l.email}</div>
                      </td>
                      <td style={{ padding: 12 }}>
                        <strong>{l.projectName}</strong>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l.projectCategory}</div>
                      </td>
                      <td style={{ padding: 12 }}>
                        <div>{l.selectedOffer}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l.budgetRange} · {l.expectedTimeline}</div>
                      </td>
                      <td style={{ padding: 12 }}>
                        <span style={{ padding: '4px 9px', borderRadius: 999, border: '1px solid var(--border)', fontSize: 11, fontWeight: 700 }}>{l.status}</span>
                      </td>
                      <td style={{ padding: 12 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          <button
                            type="button"
                            onClick={() => openLeadModal(l, 'manage')}
                            style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--accent)', background: 'transparent', color: 'var(--accent)', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                          >
                            Manage
                          </button>
                          <button
                            type="button"
                            onClick={() => openLeadModal(l, 'edit')}
                            title="Edit Lead"
                            style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            <Edit3 size={12} /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteLead(l)}
                            title="Delete Lead"
                            style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #dc2626', background: 'transparent', color: '#ef4444', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            <Trash2 size={12} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage Development Lead"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(0,0,0,0.65)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
            overflowY: 'auto',
          }}
        >
          <div style={{ width: '100%', maxWidth: 820, maxHeight: '90vh', overflowY: 'auto', padding: 24, borderRadius: 14, border: '1px solid var(--accent)', background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{selected.fullName} — {selected.projectName}</h2>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                  Ref: <code>{selected.id}</code> · {selected.email} · {selected.phone}
                </div>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close modal" style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)', padding: '6px 10px', borderRadius: 6, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <X size={14} /> Close
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
              <button type="button" onClick={() => setModalMode('manage')} style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)', background: modalMode === 'manage' ? 'var(--accent)' : 'var(--bg)', color: modalMode === 'manage' ? '#000' : 'var(--text)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                Manage &amp; Slots
              </button>
              <button type="button" onClick={() => setModalMode('edit')} style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid var(--border)', background: modalMode === 'edit' ? 'var(--accent)' : 'var(--bg)', color: modalMode === 'edit' ? '#000' : 'var(--text)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                Edit Lead Details
              </button>
              <button type="button" onClick={() => deleteLead(selected)} style={{ marginLeft: 'auto', padding: '6px 12px', borderRadius: 6, border: '1px solid #dc2626', background: 'transparent', color: '#ef4444', fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Trash2 size={13} /> Delete Lead
              </button>
            </div>

            {modalMode === 'edit' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateLead(selected.id, editForm);
                }}
                style={{ display: 'grid', gap: 12 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Full Name</label>
                    <input required value={editForm.fullName} onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Business Name</label>
                    <input value={editForm.businessName} onChange={(e) => setEditForm({ ...editForm, businessName: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Email</label>
                    <input type="email" required value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Phone</label>
                    <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>City</label>
                    <input value={editForm.city} onChange={(e) => setEditForm({ ...editForm, city: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Country</label>
                    <input value={editForm.country} onChange={(e) => setEditForm({ ...editForm, country: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Project Name</label>
                    <input required value={editForm.projectName} onChange={(e) => setEditForm({ ...editForm, projectName: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Offer</label>
                    <select value={editForm.selectedOffer} onChange={(e) => setEditForm({ ...editForm, selectedOffer: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                      <option value="FREE_PROJECT">FREE_PROJECT</option>
                      <option value="DISCOVERY_199">DISCOVERY_199</option>
                      <option value="CUSTOM_WEBSITE">CUSTOM_WEBSITE</option>
                      <option value="BUSINESS_AUTOMATION">BUSINESS_AUTOMATION</option>
                      <option value="ADVANCED_APP">ADVANCED_APP</option>
                      <option value="OTHER">OTHER</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Budget Range</label>
                    <input value={editForm.budgetRange} onChange={(e) => setEditForm({ ...editForm, budgetRange: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Expected Timeline</label>
                    <input value={editForm.expectedTimeline} onChange={(e) => setEditForm({ ...editForm, expectedTimeline: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Requirements</label>
                  <textarea rows={4} required value={editForm.requirements} onChange={(e) => setEditForm({ ...editForm, requirements: e.target.value })} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                </div>
                <button type="submit" style={{ width: 'fit-content', padding: '9px 16px', borderRadius: 8, background: 'var(--accent)', color: '#000', fontWeight: 700, fontSize: 13, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Save size={14} /> Save Lead Changes
                </button>
              </form>
            ) : (
              <>
                <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>{selected.requirements}</p>

                {selected.payments?.length > 0 && (
                  <div style={{ marginBottom: 12, padding: 10, borderRadius: 8, border: '1px solid var(--border)', fontSize: 12.5 }}>
                    <strong>Payments:</strong>{' '}
                    {selected.payments.map((p) => `${p.currency} ${p.amount} (${p.paymentStatus})`).join(' · ')}
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '16px 0' }}>
                  <button type="button" onClick={() => updateLead(selected.id, { action: 'ALLOCATE_FREE' })} style={{ padding: '8px 12px', borderRadius: 8, background: 'var(--accent)', color: '#000', fontWeight: 700, fontSize: 12, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <ShieldCheck size={14} /> Approve Free Project Slot
                  </button>
                  <button type="button" onClick={() => updateLead(selected.id, { action: 'ALLOCATE_DISCOVERY' })} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
                    Allocate ₹199 Discovery Slot
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12, marginTop: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Pipeline Status</label>
                    <select value={statusEdit} onChange={(e) => setStatusEdit(e.target.value)} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                      {LEAD_PIPELINE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Internal Notes</label>
                    <input value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: '100%', padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                </div>
                <button type="button" onClick={() => updateLead(selected.id, { status: statusEdit, internalNotes: notes })} style={{ marginTop: 10, padding: '8px 14px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', fontSize: 12, cursor: 'pointer' }}>
                  Save Status &amp; Notes
                </button>

                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                  <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Create Estimated Quotation / Proposal</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 10 }}>
                    <input placeholder="Scope summary..." value={proposalScope} onChange={(e) => setProposalScope(e.target.value)} style={{ padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                    <input type="number" placeholder="Amount (INR)" value={proposalAmount} onChange={(e) => setProposalAmount(e.target.value)} style={{ padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                    <input placeholder="Timeline" value={proposalTimeline} onChange={(e) => setProposalTimeline(e.target.value)} style={{ padding: 9, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
                  </div>
                  <button
                    type="button"
                    onClick={() => updateLead(selected.id, { action: 'CREATE_PROPOSAL', proposal: { projectScope: proposalScope, estimatedAmount: Number(proposalAmount), currency: 'INR', estimatedTimeline: proposalTimeline, proposalStatus: 'SENT' } })}
                    style={{ marginTop: 10, padding: '8px 14px', borderRadius: 8, background: 'var(--accent)', color: '#000', fontWeight: 700, fontSize: 12, border: 'none', cursor: 'pointer' }}
                  >
                    Send Proposal Record
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
