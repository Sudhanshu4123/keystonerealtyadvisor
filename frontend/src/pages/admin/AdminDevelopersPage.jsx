import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, Plus, Edit2, Trash2, Search, FolderPlus,
  CheckCircle2, X, Globe, MapPin, Star
} from 'lucide-react';
import { developerService } from '../../services/developerService';
import { useToast } from '../../hooks/useToast';
import ConfirmModal from '../../components/admin/ConfirmModal';

const EMPTY_FORM = {
  name: '',
  shortName: '',
  slug: '',
  tagline: '',
  established: '',
  headquarters: '',
  websiteUrl: '',
  aboutText: '',
  isFeatured: false,
  isActive: true,
  displayOrder: 0,
};

export default function AdminDevelopersPage() {
  const { success, error } = useToast();
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDev, setEditingDev] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [logoFile, setLogoFile] = useState(null);
  const [saving, setSaving] = useState(false);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadDevelopers = async () => {
    setLoading(true);
    try {
      const list = await developerService.getAdminDevelopers();
      setDevelopers(Array.isArray(list) ? list : []);
    } catch (err) {
      error(err?.message || 'Failed to load developers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevelopers();
  }, []);

  const openCreateModal = () => {
    setEditingDev(null);
    setFormData(EMPTY_FORM);
    setLogoFile(null);
    setModalOpen(true);
  };

  const openEditModal = (dev) => {
    setEditingDev(dev);
    const aboutArr = Array.isArray(dev.about) ? dev.about : [];
    setFormData({
      name: dev.name || '',
      shortName: dev.shortName || '',
      slug: dev.slug || '',
      tagline: dev.tagline || '',
      established: dev.established || '',
      headquarters: dev.headquarters || '',
      websiteUrl: dev.websiteUrl || '',
      aboutText: aboutArr.join('\n\n'),
      isFeatured: Boolean(dev.isFeatured),
      isActive: dev.isActive !== false,
      displayOrder: dev.displayOrder ?? 0,
    });
    setLogoFile(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      error('Company / Developer name is required.');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      shortName: formData.shortName.trim() || null,
      slug: formData.slug.trim() || undefined,
      tagline: formData.tagline.trim() || null,
      established: formData.established.trim() || null,
      headquarters: formData.headquarters.trim() || null,
      websiteUrl: formData.websiteUrl.trim() || null,
      about: formData.aboutText.trim()
        ? formData.aboutText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
        : [],
      isFeatured: Boolean(formData.isFeatured),
      isActive: Boolean(formData.isActive),
      displayOrder: Number(formData.displayOrder) || 0,
    };

    setSaving(true);
    try {
      let saved;
      if (editingDev) {
        saved = await developerService.updateDeveloper(editingDev.id, payload);
        success('Company updated successfully.');
      } else {
        saved = await developerService.createDeveloper(payload);
        success('Company created successfully.');
      }

      if (logoFile && saved?.id) {
        try {
          await developerService.uploadDeveloperLogo(saved.id, logoFile);
        } catch {
          error('Company saved, but logo upload failed.');
        }
      }

      setModalOpen(false);
      await loadDevelopers();
    } catch (err) {
      error(err?.response?.data?.message || err?.message || 'Failed to save company.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await developerService.deleteDeveloper(deleteTarget.id);
      success('Company deleted successfully.');
      setDeleteTarget(null);
      await loadDevelopers();
    } catch (err) {
      error(err?.response?.data?.message || 'Failed to delete company.');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = developers.filter((d) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (d.name || '').toLowerCase().includes(q) ||
      (d.shortName || '').toLowerCase().includes(q) ||
      (d.headquarters || '').toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
            Companies &amp; Developers
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: '0.25rem 0 0' }}>
            Manage real estate companies and add multiple projects under each company.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={openCreateModal} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} />
          <span>Add Company / Developer</span>
        </button>
      </div>

      {/* Search */}
      <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          className="form-control"
          placeholder="Search company by name or headquarters..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ border: 'none', boxShadow: 'none', padding: '0.25rem 0' }}
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading companies...
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <Building2 size={40} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            No companies found. Add your first developer company to group multiple projects.
          </p>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            Add Company / Developer
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filtered.map((dev) => (
            <div key={dev.id} className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '0.75rem' }}>
                  {dev.logoUrl ? (
                    <img
                      src={dev.logoUrl}
                      alt={dev.name}
                      style={{ width: '48px', height: '48px', objectFit: 'contain', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: '#FFFFFF', padding: '4px' }}
                    />
                  ) : (
                    <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                      <Building2 size={22} color="var(--color-gold-600)" />
                    </div>
                  )}
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {dev.name}
                    </h3>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      /{dev.slug}
                    </div>
                  </div>
                </div>

                {dev.tagline && (
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '0 0 0.75rem', lineHeight: 1.5 }}>
                    {dev.tagline}
                  </p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {dev.headquarters && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--bg-secondary)', padding: '3px 8px', borderRadius: '999px' }}>
                      <MapPin size={12} /> {dev.headquarters}
                    </span>
                  )}
                  {dev.isFeatured && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#FEF3C7', color: '#92400E', padding: '3px 8px', borderRadius: '999px', fontWeight: 600 }}>
                      <Star size={12} /> Featured
                    </span>
                  )}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: dev.isActive !== false ? '#DCFCE7' : '#F1F5F9', color: dev.isActive !== false ? '#166534' : '#475569', padding: '3px 8px', borderRadius: '999px', fontWeight: 600 }}>
                    <CheckCircle2 size={12} /> {dev.isActive !== false ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                <Link
                  to={`/admin/projects/new?developerId=${dev.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8125rem' }}
                >
                  <FolderPlus size={15} />
                  <span>Add Project</span>
                </Link>

                <div style={{ display: 'flex', gap: '0.375rem' }}>
                  {dev.websiteUrl && (
                    <a
                      href={dev.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      title="Visit Website"
                      style={{ padding: '0.375rem 0.5rem' }}
                    >
                      <Globe size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => openEditModal(dev)}
                    title="Edit Company"
                    style={{ padding: '0.375rem 0.625rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Edit2 size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setDeleteTarget(dev)}
                    title="Delete Company"
                    style={{ padding: '0.375rem 0.5rem', color: '#DC2626' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000,
          }}
        >
          <div className="card" style={{ width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                {editingDev ? `Edit Company: ${editingDev.name}` : 'Add New Company / Developer'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Company Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="e.g. Signature Global"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Short Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Signature"
                    value={formData.shortName}
                    onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Headquarters</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Gurugram, Haryana"
                    value={formData.headquarters}
                    onChange={(e) => setFormData({ ...formData, headquarters: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Established Year</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 2014"
                    value={formData.established}
                    onChange={(e) => setFormData({ ...formData, established: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Website URL</label>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://..."
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Custom URL Slug (optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="auto-generated if blank"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tagline</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Short one-line summary"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">About Company</label>
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Company background (separate paragraphs with a blank line)"
                  value={formData.aboutText}
                  onChange={(e) => setFormData({ ...formData, aboutText: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Logo (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                  Active
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  />
                  Featured
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)} disabled={saving}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingDev ? 'Update Company' : 'Create Company'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Company"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Existing projects will remain but will be unlinked.`}
        confirmText={deleting ? 'Deleting...' : 'Delete'}
        variant="danger"
      />
    </div>
  );
}
