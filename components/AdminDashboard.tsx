'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Lock,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Check,
  Upload,
  RefreshCw,
  LogOut,
  ArrowLeft,
  Search,
  Star,
  Copy,
  GitBranch,
  Download,
  GripVertical,
  ChevronUp,
  ChevronDown,
  ArrowUpDown,
  X,
  Eye,
  EyeOff,
  ChevronsUp,
} from 'lucide-react';
import { Pattern } from '@/lib/types';
import { uploadImageToSupabase, isSupabaseConfigured } from '@/lib/supabase';

const FALLBACK_IMAGE = '/santa-coaster-crochet-pattern.jpeg';

export function normalizeImageUrl(url?: string): string {
  if (!url) return '';
  let clean = url.trim();
  clean = clean.replace(/\[img\]/gi, '').replace(/\[\/img\]/gi, '').trim();
  if (!clean) return '';
  if (/^(https?:\/\/|data:)/i.test(clean)) {
    return clean;
  }
  clean = clean.replace(/^\/?public\//i, '/');
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  return clean;
}

type StatusFilter = 'all' | 'best-sellers' | 'published' | 'drafts';
type SortPreset =
  | 'custom'
  | 'best-sellers'
  | 'title-asc'
  | 'title-desc'
  | 'rating-desc'
  | 'reviews-desc'
  | 'newest'
  | 'reverse';

function QuickPositionInput({
  currentPosition,
  total,
  title,
  onMoveTo,
}: {
  currentPosition: number;
  total: number;
  title: string;
  onMoveTo: (target1Based: number) => void;
}) {
  const [draft, setDraft] = useState(String(currentPosition));
  const parsed = parseInt(draft, 10);
  const isDirty =
    !Number.isNaN(parsed) &&
    parsed >= 1 &&
    parsed <= total &&
    parsed !== currentPosition;

  const commit = () => {
    if (isDirty) {
      onMoveTo(parsed);
    } else {
      setDraft(String(currentPosition));
    }
  };

  return (
    <div className="inline-flex items-center gap-1">
      <span className="text-xs font-mono font-bold text-zinc-400">#</span>
      <input
        type="number"
        min={1}
        max={total}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          } else if (e.key === 'Escape') {
            setDraft(String(currentPosition));
          }
        }}
        aria-label={`Position for ${title}`}
        className="w-12 px-1.5 py-1 bg-zinc-50 border border-zinc-300 rounded-md text-xs font-mono font-bold text-zinc-900 text-center tabular-nums focus:outline-none focus:bg-white focus:border-[#2563EB]"
      />
      {isDirty && (
        <button
          type="button"
          onClick={commit}
          className="px-2 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-bold rounded-md cursor-pointer transition-colors"
        >
          Go
        </button>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [secretKeyInput, setSecretKeyInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);
  const [adminToken, setAdminToken] = useState<string>('');

  // Patterns & Sync state
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [isLoadingPatterns, setIsLoadingPatterns] = useState(false);
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Export & Reset modals
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportCopied, setExportCopied] = useState(false);
  const [bulkDeleteConfirm, setBulkDeleteConfirm] = useState(false);

  // Drag & Drop + 2-Click Move state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [movingPatternId, setMovingPatternId] = useState<string | null>(null);
  const [lastSortPreset, setLastSortPreset] = useState<SortPreset>('custom');

  // Add / Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPattern, setEditingPattern] = useState<Pattern | null>(null);
  const [formError, setFormError] = useState('');

  // Single Delete Confirmation
  const [deletingPattern, setDeletingPattern] = useState<Pattern | null>(null);

  // Form Fields
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formPdfSize, setFormPdfSize] = useState('3.5 MB');
  const [formDifficultyTag, setFormDifficultyTag] = useState('Beginner Friendly');
  const [formCpaLockerUrl, setFormCpaLockerUrl] = useState('');
  const [formGumroadUrl, setFormGumroadUrl] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formIsPublished, setFormIsPublished] = useState(true);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formRating, setFormRating] = useState(5.0);
  const [formReviewsCount, setFormReviewsCount] = useState(128);

  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getEffectiveToken = useCallback(
    (explicitToken?: string) =>
      explicitToken ||
      adminToken ||
      (typeof window !== 'undefined' ? sessionStorage.getItem('trendy_admin_token') : '') ||
      '',
    [adminToken]
  );

  // Auto-save & sync helper used across every Add, Edit, Delete, Toggle, Sort, and Reorder
  const persistPatterns = useCallback(
    async (updated: Pattern[]) => {
      setPatterns(updated);
      setSyncState('saving');

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('trendy_crochet_patterns', JSON.stringify(updated));
          window.dispatchEvent(new Event('crochet_patterns_updated'));
        } catch {}
      }

      try {
        const effectiveToken = getEffectiveToken() || 'BlackCanonerEoser#15';
        const res = await fetch('/api/admin/patterns', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${effectiveToken}`,
          },
          body: JSON.stringify({ action: 'sync', patterns: updated }),
        });

        if (res.ok) {
          setSyncState('saved');
          setTimeout(() => {
            setSyncState((prev) => (prev === 'saved' ? 'idle' : prev));
          }, 2500);
        } else {
          setSyncState('error');
        }
      } catch {
        setSyncState('error');
      }
    },
    [getEffectiveToken]
  );

  const fetchPatterns = useCallback(
    async (token?: string) => {
      setIsLoadingPatterns(true);
      const effectiveToken = getEffectiveToken(token);

      try {
        const res = await fetch('/api/admin/patterns', {
          headers: effectiveToken ? { Authorization: `Bearer ${effectiveToken}` } : {},
        });
        const data = await res.json();
        if (res.ok && data.patterns && Array.isArray(data.patterns)) {
          setPatterns(data.patterns);
          try {
            localStorage.setItem(
              'trendy_crochet_patterns',
              JSON.stringify(data.patterns)
            );
          } catch {}
          setIsLoadingPatterns(false);
          return;
        }
      } catch (err) {
        console.error('Failed to load patterns from server:', err);
      }

      if (typeof window !== 'undefined') {
        try {
          const saved = localStorage.getItem('trendy_crochet_patterns');
          if (saved !== null) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
              setPatterns(parsed);
            }
          }
        } catch {}
      }
      setIsLoadingPatterns(false);
    },
    [getEffectiveToken]
  );

  useEffect(() => {
    let active = true;
    const stored =
      typeof window !== 'undefined' ? sessionStorage.getItem('trendy_admin_token') : null;

    fetch('/api/admin/auth', {
      headers: stored ? { Authorization: `Bearer ${stored}` } : {},
    })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.authenticated || stored === 'BlackCanonerEoser#15') {
          setIsAuthenticated(true);
          if (stored) setAdminToken(stored);
          fetchPatterns(stored || undefined);
        } else {
          setIsAuthenticated(false);
        }
      })
      .catch(() => {
        if (active) {
          if (stored === 'BlackCanonerEoser#15') {
            setIsAuthenticated(true);
            setAdminToken(stored);
            fetchPatterns(stored);
          } else {
            setIsAuthenticated(false);
          }
        }
      });

    return () => {
      active = false;
    };
  }, [fetchPatterns]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsSubmittingLogin(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secretKey: secretKeyInput }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        const tokenVal = data.token || secretKeyInput;
        setIsAuthenticated(true);
        setAdminToken(tokenVal);
        sessionStorage.setItem('trendy_admin_token', tokenVal);
        fetchPatterns(tokenVal);
      } else {
        setLoginError(data.error || 'Invalid password. Please try again.');
      }
    } catch {
      setLoginError('Authentication failed. Please try again.');
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
    } catch {}
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('trendy_admin_token');
    }
    setIsAuthenticated(false);
    setAdminToken('');
    setPatterns([]);
  };

  // Reordering helpers (immediate auto-save)
  const movePattern = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= patterns.length) return;
    const updated = [...patterns];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setLastSortPreset('custom');
    persistPatterns(updated);
  };

  const handleSetPosition = (patternId: string, targetPosition1Based: number) => {
    const currentIdx = patterns.findIndex((p) => p.id === patternId);
    if (currentIdx === -1) return;
    const clampedTarget = Math.max(0, Math.min(patterns.length - 1, targetPosition1Based - 1));
    if (clampedTarget !== currentIdx) {
      movePattern(currentIdx, clampedTarget);
    }
  };

  const handlePlaceMovingAt = (targetIndex: number) => {
    if (!movingPatternId) return;
    const fromIndex = patterns.findIndex((p) => p.id === movingPatternId);
    if (fromIndex !== -1 && fromIndex !== targetIndex) {
      movePattern(fromIndex, targetIndex);
    }
    setMovingPatternId(null);
  };

  const handleApplySortPreset = (preset: SortPreset) => {
    if (preset === 'custom') return;
    const copy = [...patterns];
    if (preset === 'best-sellers') {
      copy.sort((a, b) => Number(Boolean(b.is_best_seller)) - Number(Boolean(a.is_best_seller)));
    } else if (preset === 'title-asc') {
      copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (preset === 'title-desc') {
      copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (preset === 'rating-desc') {
      copy.sort((a, b) => (b.rating ?? 5) - (a.rating ?? 5));
    } else if (preset === 'reviews-desc') {
      copy.sort((a, b) => (b.reviews_count ?? 0) - (a.reviews_count ?? 0));
    } else if (preset === 'newest') {
      copy.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    } else if (preset === 'reverse') {
      copy.reverse();
    }
    setLastSortPreset(preset);
    setMovingPatternId(null);
    persistPatterns(copy);
  };

  // Quick toggles (immediate auto-save)
  const handleToggleBestSeller = (id: string) => {
    const updated = patterns.map((p) =>
      p.id === id ? { ...p, is_best_seller: !p.is_best_seller } : p
    );
    persistPatterns(updated);
  };

  const handleTogglePublished = (id: string) => {
    const updated = patterns.map((p) =>
      p.id === id ? { ...p, is_published: !p.is_published } : p
    );
    persistPatterns(updated);
  };

  // Bulk actions
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkBestSeller = (value: boolean) => {
    const updated = patterns.map((p) =>
      selectedIds.has(p.id) ? { ...p, is_best_seller: value } : p
    );
    persistPatterns(updated);
    setSelectedIds(new Set());
  };

  const handleBulkPublish = (value: boolean) => {
    const updated = patterns.map((p) =>
      selectedIds.has(p.id) ? { ...p, is_published: value } : p
    );
    persistPatterns(updated);
    setSelectedIds(new Set());
  };

  const handleBulkDelete = () => {
    const updated = patterns.filter((p) => !selectedIds.has(p.id));
    persistPatterns(updated);
    setSelectedIds(new Set());
    setBulkDeleteConfirm(false);
  };

  // Add / Edit Modal handlers
  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    if (!editingPattern) {
      const autoSlug = val
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setFormSlug(autoSlug);
    }
  };

  const openCreateModal = () => {
    setEditingPattern(null);
    setFormTitle('');
    setFormSlug('');
    setFormImageUrl('');
    setFormPdfSize('3.5 MB');
    setFormDifficultyTag('Beginner Friendly');
    setFormCpaLockerUrl('');
    setFormGumroadUrl('');
    setFormDescription(
      'Get the full printable PDF crochet pattern with step-by-step instructions, detailed stitch counts, and everything you need to create your own beautiful handmade piece.'
    );
    setFormIsPublished(true);
    setFormIsBestSeller(false);
    setFormRating(5.0);
    setFormReviewsCount(128);
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (p: Pattern) => {
    setEditingPattern(p);
    setFormTitle(p.title);
    setFormSlug(p.slug);
    setFormImageUrl(p.image_url || '');
    setFormPdfSize(p.pdf_size || '3.5 MB');
    setFormDifficultyTag(p.difficulty_tag || 'Beginner Friendly');
    setFormCpaLockerUrl(p.cpa_locker_url || '');
    setFormGumroadUrl(p.gumroad_url || '');
    setFormDescription(p.description || '');
    setFormIsPublished(p.is_published);
    setFormIsBestSeller(Boolean(p.is_best_seller));
    setFormRating(p.rating ?? 5.0);
    setFormReviewsCount(p.reviews_count ?? 128);
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      if (isSupabaseConfigured()) {
        const publicUrl = await uploadImageToSupabase(file);
        if (publicUrl) {
          setFormImageUrl(publicUrl);
          setIsUploadingImage(false);
          return;
        }
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormImageUrl(event.target.result as string);
        }
        setIsUploadingImage(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setIsUploadingImage(false);
    }
  };

  const handleSavePattern = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formTitle.trim()) {
      setFormError('Pattern title is required.');
      return;
    }
    if (!formCpaLockerUrl.trim()) {
      setFormError('CPA Locker URL is required.');
      return;
    }

    const cleanImg = normalizeImageUrl(formImageUrl) || FALLBACK_IMAGE;
    const baseSlug =
      formSlug.trim() ||
      formTitle
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-');

    if (editingPattern) {
      const updated = patterns.map((p) =>
        p.id === editingPattern.id
          ? {
              ...p,
              title: formTitle.trim(),
              slug: baseSlug,
              image_url: cleanImg,
              pdf_size: formPdfSize.trim() || '3.5 MB',
              difficulty_tag: formDifficultyTag.trim() || 'Beginner Friendly',
              cpa_locker_url: formCpaLockerUrl.trim(),
              gumroad_url: formGumroadUrl.trim(),
              description: formDescription.trim(),
              is_published: formIsPublished,
              is_best_seller: formIsBestSeller,
              rating: Number(formRating) || 5.0,
              reviews_count: Number(formReviewsCount) || 128,
            }
          : p
      );
      persistPatterns(updated);
    } else {
      const newPattern: Pattern = {
        id: `pat-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        title: formTitle.trim(),
        slug: baseSlug,
        image_url: cleanImg,
        pdf_size: formPdfSize.trim() || '3.5 MB',
        difficulty_tag: formDifficultyTag.trim() || 'Beginner Friendly',
        cpa_locker_url: formCpaLockerUrl.trim(),
        gumroad_url: formGumroadUrl.trim(),
        description: formDescription.trim(),
        is_published: formIsPublished,
        is_best_seller: formIsBestSeller,
        rating: Number(formRating) || 5.0,
        reviews_count: Number(formReviewsCount) || 128,
        created_at: new Date().toISOString(),
      };
      persistPatterns([newPattern, ...patterns]);
    }

    setIsModalOpen(false);
  };

  const handleDeletePattern = () => {
    if (!deletingPattern) return;
    const filtered = patterns.filter((p) => p.id !== deletingPattern.id);
    persistPatterns(filtered);
    setDeletingPattern(null);
  };

  // Counts & Filtered View
  const counts = useMemo(() => {
    let bestSellers = 0;
    let published = 0;
    let drafts = 0;
    for (const p of patterns) {
      if (p.is_best_seller) bestSellers++;
      if (p.is_published) published++;
      else drafts++;
    }
    return { total: patterns.length, bestSellers, published, drafts };
  }, [patterns]);

  const filteredPatterns = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return patterns.filter((p) => {
      if (statusFilter === 'best-sellers' && !p.is_best_seller) return false;
      if (statusFilter === 'published' && !p.is_published) return false;
      if (statusFilter === 'drafts' && p.is_published) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.difficulty_tag?.toLowerCase().includes(q)
      );
    });
  }, [patterns, statusFilter, filterQuery]);

  const allVisibleSelected =
    filteredPatterns.length > 0 &&
    filteredPatterns.every((p) => selectedIds.has(p.id));

  const handleToggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredPatterns.map((p) => p.id)));
    }
  };

  const canDragReorder = statusFilter === 'all' && !filterQuery.trim();

  const generateInitialDataCode = () => {
    return `import { Pattern } from './types';\n\nexport const INITIAL_PATTERNS: Pattern[] = ${JSON.stringify(
      patterns,
      null,
      2
    )};\n`;
  };

  const handleCopyInitialDataCode = async () => {
    try {
      await navigator.clipboard.writeText(generateInitialDataCode());
      setExportCopied(true);
      setTimeout(() => setExportCopied(false), 3000);
    } catch {}
  };

  const handleDownloadInitialDataFile = () => {
    const code = generateInitialDataCode();
    const blob = new Blob([code], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'initial-data.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-2.5 text-zinc-600 text-sm font-medium">
          <RefreshCw className="w-4 h-4 animate-spin text-[#E11D48]" />
          <span>Loading Product Manager...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="py-20 px-4 max-w-sm mx-auto">
        <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-rose-50 text-[#E11D48] flex items-center justify-center mx-auto mb-4">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="font-display text-2xl font-extrabold text-zinc-900 text-center">
            Admin Sign In
          </h1>
          <p className="text-sm text-zinc-600 text-center mt-1 mb-6">
            Enter your password to manage products, pricing, and links.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-zinc-800 mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={secretKeyInput}
                onChange={(e) => setSecretKeyInput(e.target.value)}
                placeholder="Enter admin password..."
                className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-medium rounded-lg border border-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmittingLogin}
              className="w-full py-3 bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmittingLogin ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <span>Unlock Manager</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-6">
      {/* Top Navigation & Primary Controls */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-700 hover:text-[#E11D48] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View Storefront</span>
            </Link>
            <span className="text-zinc-300">|</span>
            <span className="font-display text-base sm:text-lg font-extrabold text-zinc-900">
              Product Manager
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Auto-Save Status */}
            <div className="text-xs font-semibold flex items-center gap-1.5">
              {syncState === 'saving' && (
                <span className="text-zinc-600 inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#E11D48]" />
                  Saving...
                </span>
              )}
              {syncState === 'saved' && (
                <span className="text-emerald-700 inline-flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  Saved automatically
                </span>
              )}
              {syncState === 'error' && (
                <button
                  type="button"
                  onClick={() => persistPatterns(patterns)}
                  className="text-red-600 hover:underline cursor-pointer"
                >
                  Sync error — Retry
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowExportModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Export File</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-zinc-600 hover:text-red-600 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Clean 4-Metric Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-zinc-100">
          <div>
            <p className="text-xs font-medium text-zinc-500">Total Products</p>
            <p className="font-display text-2xl font-extrabold text-zinc-900 tabular-nums mt-0.5">
              {counts.total}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">Published Live</p>
            <p className="font-display text-2xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
              {counts.published}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">Best Sellers</p>
            <p className="font-display text-2xl font-extrabold text-[#E11D48] tabular-nums mt-0.5">
              {counts.bestSellers}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">Drafts</p>
            <p className="font-display text-2xl font-extrabold text-zinc-600 tabular-nums mt-0.5">
              {counts.drafts}
            </p>
          </div>
        </div>

        {/* Primary Toolbar: Filter Tabs, Search, Quick Sort, Add Product */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {(
              [
                { id: 'all', label: `All (${counts.total})` },
                { id: 'best-sellers', label: `Best Sellers (${counts.bestSellers})` },
                { id: 'published', label: `Published (${counts.published})` },
                { id: 'drafts', label: `Drafts (${counts.drafts})` },
              ] as { id: StatusFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Add CTA */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Search title or slug..."
                className="w-full pl-9 pr-8 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs sm:text-sm text-zinc-900 focus:outline-none focus:bg-white focus:border-[#2563EB]"
              />
              {filterQuery && (
                <button
                  type="button"
                  onClick={() => setFilterQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold rounded-lg cursor-pointer transition-colors shadow-xs whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        {/* Dedicated Easy One-Click Sort Toolbar */}
        <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 mr-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Sort Store Order:</span>
          </span>
          {(
            [
              { id: 'best-sellers', label: 'Best Sellers First' },
              { id: 'title-asc', label: 'Name (A–Z)' },
              { id: 'title-desc', label: 'Name (Z–A)' },
              { id: 'rating-desc', label: 'Highest Rating' },
              { id: 'reviews-desc', label: 'Most Reviews' },
              { id: 'newest', label: 'Newest First' },
              { id: 'reverse', label: 'Reverse List' },
            ] as { id: SortPreset; label: string }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleApplySortPreset(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                lastSortPreset === opt.id
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-zinc-100 hover:bg-blue-50 text-zinc-800 hover:text-[#2563EB]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Active 2-Click Move Banner */}
        {movingPatternId && (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#EFF6FF] border border-blue-300 text-slate-900 rounded-xl px-4 py-3">
            <p className="text-xs sm:text-sm font-semibold">
              Moving{' '}
              <span className="font-extrabold text-[#2563EB]">
                {patterns.find((p) => p.id === movingPatternId)?.title}
              </span>{' '}
              — click <span className="font-bold">&ldquo;Place Here&rdquo;</span> on any product row to move it to that spot.
            </p>
            <button
              type="button"
              onClick={() => setMovingPatternId(null)}
              className="px-3 py-1 bg-white border border-blue-200 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              Cancel Move
            </button>
          </div>
        )}

        {/* Bulk Selection Bar */}
        {selectedIds.size > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900 text-white rounded-xl px-4 py-3">
            <span className="text-xs sm:text-sm font-bold tabular-nums">
              {selectedIds.size} selected
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleBulkBestSeller(true)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Mark Best Seller
              </button>
              <button
                type="button"
                onClick={() => handleBulkBestSeller(false)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Unmark Best Seller
              </button>
              <button
                type="button"
                onClick={() => handleBulkPublish(true)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Publish
              </button>
              <button
                type="button"
                onClick={() => handleBulkPublish(false)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Set Draft
              </button>
              <button
                type="button"
                onClick={() => setBulkDeleteConfirm(true)}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-xs font-bold cursor-pointer"
              >
                Delete Selected
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds(new Set())}
                className="px-2.5 py-1.5 text-zinc-300 hover:text-white text-xs cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Table (Desktop) / Compact Cards (Mobile) */}
      {isLoadingPatterns ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-16 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-zinc-600 font-medium">
            <RefreshCw className="w-4 h-4 animate-spin text-[#E11D48]" />
            <span>Loading products...</span>
          </div>
        </div>
      ) : filteredPatterns.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-14 text-center space-y-3">
          <p className="font-display text-lg font-bold text-zinc-900">
            No matching products
          </p>
          <p className="text-sm text-zinc-600">
            Adjust your filter or add a new crochet pattern.
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setFilterQuery('');
              }}
              className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              className="px-4 py-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-bold rounded-lg cursor-pointer"
            >
              + Add Product
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop High-Density Table */}
          <div className="hidden lg:block bg-white border border-zinc-200 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-xs font-bold text-zinc-600 uppercase tracking-wider">
                  <th className="py-3 pl-4 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={handleToggleSelectAll}
                      aria-label="Select all visible products"
                      className="w-4 h-4 rounded border-zinc-300 accent-[#E11D48] cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-2 w-56">Position &amp; Reorder</th>
                  <th className="py-3 px-3">Product</th>
                  <th className="py-3 px-3 w-36">Best Seller</th>
                  <th className="py-3 px-3 w-28">Status</th>
                  <th className="py-3 px-3 w-36">Rating / PDF</th>
                  <th className="py-3 pl-3 pr-4 w-44 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filteredPatterns.map((pattern) => {
                  const patternCleanImg =
                    normalizeImageUrl(pattern.image_url) || FALLBACK_IMAGE;
                  const actualIndex = patterns.findIndex((p) => p.id === pattern.id);
                  const isFirst = actualIndex === 0;
                  const isLast = actualIndex === patterns.length - 1;
                  const isSelected = selectedIds.has(pattern.id);
                  const isBeingMoved = movingPatternId === pattern.id;

                  return (
                    <tr
                      key={pattern.id}
                      draggable={canDragReorder}
                      onDragStart={() => setDraggedIndex(actualIndex)}
                      onDragOver={(e) => {
                        if (!canDragReorder) return;
                        e.preventDefault();
                        setDragOverIndex(actualIndex);
                      }}
                      onDragEnd={() => {
                        setDraggedIndex(null);
                        setDragOverIndex(null);
                      }}
                      onDrop={() => {
                        if (
                          canDragReorder &&
                          draggedIndex !== null &&
                          draggedIndex !== actualIndex
                        ) {
                          movePattern(draggedIndex, actualIndex);
                        }
                        setDraggedIndex(null);
                        setDragOverIndex(null);
                      }}
                      className={`transition-colors ${
                        isBeingMoved
                          ? 'bg-blue-50/80 ring-2 ring-inset ring-[#2563EB]'
                          : isSelected
                          ? 'bg-rose-50/50'
                          : 'hover:bg-zinc-50/80'
                      } ${
                        dragOverIndex === actualIndex
                          ? 'ring-2 ring-inset ring-[#2563EB]'
                          : ''
                      } ${draggedIndex === actualIndex ? 'opacity-40' : ''}`}
                    >
                      <td className="py-3 pl-4 pr-2">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(pattern.id)}
                          aria-label={`Select ${pattern.title}`}
                          className="w-4 h-4 rounded border-zinc-300 accent-[#2563EB] cursor-pointer"
                        />
                      </td>

                      {/* Easy Position Controls: Drag + Direct #/Go + 2-Click Move/Place Here + Up/Down/Top */}
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {canDragReorder && (
                            <span
                              className="cursor-grab active:cursor-grabbing text-zinc-400 hover:text-zinc-700 p-0.5"
                              title="Drag row to reorder"
                            >
                              <GripVertical className="w-4 h-4" />
                            </span>
                          )}
                          <QuickPositionInput
                            key={`${pattern.id}-${actualIndex}`}
                            currentPosition={actualIndex + 1}
                            total={patterns.length}
                            title={pattern.title}
                            onMoveTo={(targetPos) =>
                              handleSetPosition(pattern.id, targetPos)
                            }
                          />
                          <div className="flex items-center">
                            <button
                              type="button"
                              onClick={() => movePattern(actualIndex, actualIndex - 1)}
                              disabled={isFirst}
                              title="Move Up"
                              className="p-1 text-zinc-500 hover:text-zinc-900 disabled:opacity-25 cursor-pointer"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => movePattern(actualIndex, actualIndex + 1)}
                              disabled={isLast}
                              title="Move Down"
                              className="p-1 text-zinc-500 hover:text-zinc-900 disabled:opacity-25 cursor-pointer"
                            >
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                            {!isFirst && (
                              <button
                                type="button"
                                onClick={() => movePattern(actualIndex, 0)}
                                title="Send to #1"
                                className="p-1 text-zinc-500 hover:text-[#2563EB] cursor-pointer"
                              >
                                <ChevronsUp className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          {movingPatternId === null ? (
                            <button
                              type="button"
                              onClick={() => setMovingPatternId(pattern.id)}
                              className="px-2 py-1 bg-zinc-100 hover:bg-blue-50 text-zinc-700 hover:text-[#2563EB] rounded-md text-[11px] font-bold cursor-pointer transition-colors"
                            >
                              Move
                            </button>
                          ) : isBeingMoved ? (
                            <button
                              type="button"
                              onClick={() => setMovingPatternId(null)}
                              className="px-2 py-1 bg-slate-900 text-white rounded-md text-[11px] font-bold cursor-pointer"
                            >
                              Moving
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handlePlaceMovingAt(actualIndex)}
                              className="px-2 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-md text-[11px] font-bold cursor-pointer transition-colors"
                            >
                              Place Here
                            </button>
                          )}
                        </div>
                      </td>

                      {/* Product Thumbnail + Title + Links */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                            <Image
                              src={patternCleanImg}
                              alt={pattern.title}
                              fill
                              unoptimized
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/${pattern.slug}`}
                              target="_blank"
                              className="font-bold text-zinc-900 hover:text-[#E11D48] truncate block max-w-md"
                            >
                              {pattern.title}
                            </Link>
                            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono truncate max-w-md mt-0.5">
                              <span className="truncate">/{pattern.slug}</span>
                              <a
                                href={pattern.cpa_locker_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-[#E11D48] hover:underline shrink-0"
                                title="Test CPA Link"
                              >
                                <span>CPA</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Best Seller Quick Toggle */}
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => handleToggleBestSeller(pattern.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                            pattern.is_best_seller
                              ? 'bg-[#E11D48] text-white'
                              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                          }`}
                        >
                          {pattern.is_best_seller ? 'Best Seller' : 'Standard'}
                        </button>
                      </td>

                      {/* Published / Draft Quick Toggle */}
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => handleTogglePublished(pattern.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                            pattern.is_published
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                          }`}
                        >
                          {pattern.is_published ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Draft</span>
                            </>
                          )}
                        </button>
                      </td>

                      {/* Rating & PDF */}
                      <td className="py-3 px-3 tabular-nums">
                        <div className="flex items-center gap-1 text-xs font-semibold text-zinc-900">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{pattern.rating ?? 5.0}</span>
                          <span className="text-zinc-500 font-normal">
                            ({pattern.reviews_count ?? 128})
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                          {pattern.pdf_size || '3.5 MB'}
                        </p>
                      </td>

                      {/* Direct Edit / Delete Actions */}
                      <td className="py-3 pl-3 pr-4 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(pattern)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-lg text-xs font-bold cursor-pointer transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingPattern(pattern)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold cursor-pointer transition-colors"
                            aria-label={`Delete ${pattern.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Card List */}
          <div className="lg:hidden space-y-3">
            {filteredPatterns.map((pattern) => {
              const patternCleanImg =
                normalizeImageUrl(pattern.image_url) || FALLBACK_IMAGE;
              const actualIndex = patterns.findIndex((p) => p.id === pattern.id);
              const isFirst = actualIndex === 0;
              const isLast = actualIndex === patterns.length - 1;
              const isBeingMoved = movingPatternId === pattern.id;

              return (
                <div
                  key={pattern.id}
                  className={`bg-white rounded-xl p-4 space-y-3 ${
                    isBeingMoved
                      ? 'border-2 border-[#2563EB] bg-blue-50/40'
                      : 'border border-zinc-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(pattern.id)}
                      onChange={() => toggleSelect(pattern.id)}
                      className="w-4 h-4 mt-1 rounded border-zinc-300 accent-[#2563EB]"
                    />
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                      <Image
                        src={patternCleanImg}
                        alt={pattern.title}
                        fill
                        unoptimized
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/${pattern.slug}`}
                        target="_blank"
                        className="font-bold text-sm text-zinc-900 line-clamp-2 leading-snug"
                      >
                        {pattern.title}
                      </Link>
                      <p className="text-xs text-zinc-500 font-mono truncate mt-0.5">
                        {pattern.pdf_size} · ★ {pattern.rating ?? 5.0}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Easy Reordering Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100">
                    <QuickPositionInput
                      key={`mob-${pattern.id}-${actualIndex}`}
                      currentPosition={actualIndex + 1}
                      total={patterns.length}
                      title={pattern.title}
                      onMoveTo={(targetPos) =>
                        handleSetPosition(pattern.id, targetPos)
                      }
                    />

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => movePattern(actualIndex, actualIndex - 1)}
                        disabled={isFirst}
                        className="p-2 bg-zinc-100 rounded-lg text-zinc-700 disabled:opacity-30 cursor-pointer"
                        aria-label="Move up"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePattern(actualIndex, actualIndex + 1)}
                        disabled={isLast}
                        className="p-2 bg-zinc-100 rounded-lg text-zinc-700 disabled:opacity-30 cursor-pointer"
                        aria-label="Move down"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {!isFirst && (
                        <button
                          type="button"
                          onClick={() => movePattern(actualIndex, 0)}
                          className="px-2.5 py-2 bg-zinc-100 hover:bg-blue-50 text-zinc-700 hover:text-[#2563EB] rounded-lg text-xs font-bold cursor-pointer"
                          title="Send to #1"
                        >
                          #1
                        </button>
                      )}
                      {movingPatternId === null ? (
                        <button
                          type="button"
                          onClick={() => setMovingPatternId(pattern.id)}
                          className="px-2.5 py-2 bg-zinc-100 hover:bg-blue-50 text-zinc-800 hover:text-[#2563EB] rounded-lg text-xs font-bold cursor-pointer"
                        >
                          Move
                        </button>
                      ) : isBeingMoved ? (
                        <button
                          type="button"
                          onClick={() => setMovingPatternId(null)}
                          className="px-2.5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePlaceMovingAt(actualIndex)}
                          className="px-2.5 py-2 bg-[#2563EB] text-white rounded-lg text-xs font-bold cursor-pointer"
                        >
                          Place Here
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleBestSeller(pattern.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          pattern.is_best_seller
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {pattern.is_best_seller ? 'Best Seller' : 'Standard'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(pattern.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          pattern.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {pattern.is_published ? 'Live' : 'Draft'}
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(pattern)}
                        className="px-3 py-1.5 bg-zinc-900 text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingPattern(pattern)}
                        className="p-2 text-red-600 bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Export initial-data.ts Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-[#E11D48]" />
                <h3 className="font-display text-lg font-bold text-zinc-900">
                  Export Catalog File
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed">
              Your edits auto-save in this workspace. Download or copy <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded">lib/initial-data.ts</code> if you want to commit the updated catalog to GitHub.
            </p>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopyInitialDataCode}
                className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold text-xs rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                {exportCopied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{exportCopied ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadInitialDataFile}
                className="px-4 py-2.5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-xs rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download initial-data.ts</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Pattern Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-2xl w-full p-6 shadow-xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-5">
              <h3 className="font-display text-lg font-extrabold text-zinc-900">
                {editingPattern ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-lg border border-red-200 mb-4">
                {formError}
              </div>
            )}

            <form onSubmit={handleSavePattern} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    Pattern Title *
                  </label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Capybara Crochet Pattern"
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    placeholder="capybara-crochet-pattern"
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-sm font-mono text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                  />
                </div>
              </div>

              {/* Image URL + Upload + Preview */}
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  Image URL or Filename *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="/santa-claus-crochet-pattern.jpeg or https://..."
                    className="flex-1 px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingImage}
                    className="px-3.5 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isUploadingImage ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Upload</span>
                      </>
                    )}
                  </button>
                </div>

                {formImageUrl.trim() && (
                  <div className="mt-2.5 p-2.5 bg-zinc-50 rounded-xl border border-zinc-200 flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-200 shrink-0">
                      <Image
                        src={normalizeImageUrl(formImageUrl) || FALLBACK_IMAGE}
                        alt="Preview"
                        fill
                        unoptimized
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-xs font-mono text-zinc-600 truncate">
                      {normalizeImageUrl(formImageUrl)}
                    </span>
                  </div>
                )}
              </div>

              {/* Conversion Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#E11D48] mb-1">
                    CPA Locker URL (Free Unlock) *
                  </label>
                  <input
                    type="url"
                    value={formCpaLockerUrl}
                    onChange={(e) => setFormCpaLockerUrl(e.target.value)}
                    placeholder="https://verifiedlink.site/cl/i/..."
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs font-mono text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    Direct Buy URL ($2.00 Payhip/Gumroad)
                  </label>
                  <input
                    type="url"
                    value={formGumroadUrl}
                    onChange={(e) => setFormGumroadUrl(e.target.value)}
                    placeholder="https://payhip.com/b/..."
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs font-mono text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                  />
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    PDF Size
                  </label>
                  <input
                    type="text"
                    value={formPdfSize}
                    onChange={(e) => setFormPdfSize(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    Difficulty
                  </label>
                  <input
                    type="text"
                    value={formDifficultyTag}
                    onChange={(e) => setFormDifficultyTag(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    Rating
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={formRating}
                    onChange={(e) => setFormRating(parseFloat(e.target.value) || 5.0)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-800 mb-1">
                    Reviews
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={formReviewsCount}
                    onChange={(e) =>
                      setFormReviewsCount(parseInt(e.target.value, 10) || 0)
                    }
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-[#E11D48]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsPublished}
                    onChange={(e) => setFormIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded border-zinc-300 accent-emerald-600"
                  />
                  <span>Published on storefront</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBestSeller}
                    onChange={(e) => setFormIsBestSeller(e.target.checked)}
                    className="w-4 h-4 rounded border-zinc-300 accent-[#E11D48]"
                  />
                  <span>Featured as Best Seller</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-zinc-600 hover:text-zinc-900 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-xs sm:text-sm rounded-xl cursor-pointer transition-colors"
                >
                  {editingPattern ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Single Delete Confirmation */}
      {deletingPattern && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 text-center shadow-xl space-y-4">
            <h3 className="font-display text-lg font-extrabold text-zinc-900">
              Delete Product?
            </h3>
            <p className="text-sm text-zinc-600">
              Remove <span className="font-bold text-zinc-900">{deletingPattern.title}</span> from the storefront?
            </p>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeletingPattern(null)}
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeletePattern}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Delete Confirmation */}
      {bulkDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 text-center shadow-xl space-y-4">
            <h3 className="font-display text-lg font-extrabold text-zinc-900">
              Delete {selectedIds.size} Products?
            </h3>
            <p className="text-sm text-zinc-600">
              This removes the selected patterns from your catalog immediately.
            </p>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setBulkDeleteConfirm(false)}
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleBulkDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Delete Selected
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
