"use client";

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { createPortal } from 'react-dom';
import { 
  User, 
  LogOut, 
  FileText, 
  Plus, 
  Save, 
  Eye, 
  Edit2, 
  CheckCircle, 
  AlertTriangle, 
  Trash2, 
  Sun, 
  Moon,
  Search,
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  Minus,
  List,
  ListOrdered,
  Quote,
  ExternalLink,
  Columns,
  X,
  Layers,
  Eraser,
  Code,
  Loader2,
  RefreshCw,
  Tag,
  Link as LinkIcon,
  Sparkles
} from 'lucide-react';
import { BlogPost } from '@/types';
import BlogContentRenderer, { legacyMarkdownToHtml } from '@/components/BlogContentRenderer';

interface AdminDashboardProps {
  initialPosts: BlogPost[];
  initialCategories: string[];
}

export default function AdminDashboard({ initialPosts, initialCategories }: AdminDashboardProps) {
  // In-memory data states
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts || []);
  const [categories, setCategories] = useState<string[]>(
    initialCategories && initialCategories.length > 0
      ? initialCategories
      : ['IELTS', 'PTE', 'German', 'French', 'Japanese', 'Spoken English', 'Study Abroad', 'Career Guidance']
  );
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  
  // Form fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(categories[0] || 'IELTS');
  const [author, setAuthor] = useState('');
  const [readTime, setReadTime] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');

  // UI state
  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'split'>('edit');
  const [editorMode, setEditorMode] = useState<'visual' | 'code'>('visual');
  const [user, setUser] = useState<any>(null);
  const [isDark, setIsDark] = useState(true);
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error' | 'loading' | null; message: string }>({ type: null, message: '' });
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [sidebarCategoryFilter, setSidebarCategoryFilter] = useState('all');
  const [mounted, setMounted] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Category modal state
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryModalError, setCategoryModalError] = useState('');
  const [categoryModalSuccess, setCategoryModalSuccess] = useState('');

  // Supabase Auth State
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // Editor reference
  const editorRef = useRef<HTMLDivElement>(null);

  // Sync / Fetch latest data directly from Supabase via API
  const fetchDataFromDatabase = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/admin/data');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (Array.isArray(data.posts)) {
            setPosts(data.posts);
            if (selectedPost) {
              const updated = data.posts.find((p: BlogPost) => p.slug === selectedPost.slug);
              if (updated) setSelectedPost(updated);
            }
          }
          if (Array.isArray(data.categories) && data.categories.length > 0) {
            setCategories(data.categories);
            if (!category || !data.categories.includes(category)) {
              setCategory(data.categories[0]);
            }
          }
        }
      }
    } catch (err) {
      console.warn("Could not sync with database:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  // Set mounted state and initial data sync
  useEffect(() => {
    setMounted(true);
    fetchDataFromDatabase();
    return () => setMounted(false);
  }, []);

  // Sync contentEditable innerHTML when post selection, activeTab, or editorMode changes
  useEffect(() => {
    if (editorRef.current && (activeTab === 'edit' || activeTab === 'split') && editorMode === 'visual') {
      if (editorRef.current.innerHTML !== body) {
        editorRef.current.innerHTML = body || '';
      }
    }
  }, [selectedPost, isCreatingNew, activeTab, editorMode]);

  // Lock background scroll when category modal is open
  useEffect(() => {
    if (isCategoryModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCategoryModalOpen]);

  // Sync theme with localStorage and root HTML document class
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const initialDark = savedTheme !== null ? savedTheme === 'dark' : true;
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Listen for Supabase Authentication State
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
      }
    }).catch(err => console.log('Supabase session check:', err));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        setUser((prev: any) => (prev?.isLocalAdmin ? prev : null));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSupabaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword.trim(),
      });

      if (error) {
        setAuthError(error.message || 'Invalid email or password.');
      } else if (data.user) {
        setUser(data.user);
        fetchDataFromDatabase();
      }
    } catch (err: any) {
      setAuthError(err.message || 'Failed to sign in. Please verify your Supabase configuration.');
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {}
    setUser(null);
  };

  const handleLocalAdminLogin = () => {
    setUser({
      email: 'admin@tglalearning.com',
      user_metadata: { full_name: 'TGLA Administrator' },
      isLocalAdmin: true
    });
    fetchDataFromDatabase();
  };

  const getSlug = (t: string) => {
    return t
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const selectPostToEdit = (post: BlogPost) => {
    setSelectedPost(post);
    setIsCreatingNew(false);
    setTitle(post.title);
    setCategory(post.category);
    setAuthor(post.author);
    setReadTime(post.readTime);
    setExcerpt(post.excerpt);
    
    const formattedHtml = legacyMarkdownToHtml(post.body);
    setBody(formattedHtml);
    if (editorRef.current) {
      editorRef.current.innerHTML = formattedHtml;
    }

    setActiveTab('edit');
    setEditorMode('visual');
    setSaveStatus({ type: null, message: '' });
  };

  const startNewPost = () => {
    setSelectedPost(null);
    setIsCreatingNew(true);
    setTitle('');
    setCategory(categories[0] || 'IELTS');
    setAuthor('TGLA Academic Team');
    setReadTime('5 min read');
    setExcerpt('');
    setBody('<p>Start typing your article here...</p>');
    if (editorRef.current) {
      editorRef.current.innerHTML = '<p>Start typing your article here...</p>';
    }
    setActiveTab('edit');
    setEditorMode('visual');
    setSaveStatus({ type: null, message: '' });
  };

  // Sync editor content to state
  const handleEditorInput = () => {
    if (editorRef.current) {
      setBody(editorRef.current.innerHTML);
    }
  };

  // Safe DOM node insertion that preserves cursor position
  const insertCustomHtml = (htmlString: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();

    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlString.trim();
      const frag = document.createDocumentFragment();
      let node: Node | null;
      let lastNode: Node | null = null;
      while ((node = tempDiv.firstChild)) {
        lastNode = frag.appendChild(node);
      }
      range.insertNode(frag);
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    } else {
      editor.innerHTML += htmlString;
    }
    handleEditorInput();
  };

  // Visual Editor Command Actions (Use onMouseDown with e.preventDefault to keep selection focus)
  const formatHeading1 = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('formatBlock', false, '<h2>');
    handleEditorInput();
  };

  const formatHeading2 = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('formatBlock', false, '<h3>');
    handleEditorInput();
  };

  const formatParagraph = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('formatBlock', false, '<p>');
    handleEditorInput();
  };

  const formatBold = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('bold', false);
    handleEditorInput();
  };

  const formatItalic = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('italic', false);
    handleEditorInput();
  };

  const formatUnderline = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('underline', false);
    handleEditorInput();
  };

  const insertDivider = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('insertHorizontalRule', false);
    handleEditorInput();
  };

  const formatBulletList = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('insertUnorderedList', false);
    handleEditorInput();
  };

  const formatNumberedList = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('insertOrderedList', false);
    handleEditorInput();
  };

  const formatQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('formatBlock', false, '<blockquote>');
    handleEditorInput();
  };

  const insertCalloutBox = (e: React.MouseEvent) => {
    e.preventDefault();
    insertCustomHtml(`
      <div class="blog-callout-box">
        <h4 class="font-bold text-sm mb-1">Key Insight / Study Tip</h4>
        <p class="text-xs leading-relaxed m-0">Write your highlighted recommendation or key takeaway here...</p>
      </div>
      <p><br></p>
    `);
  };

  const insertLink = (e: React.MouseEvent) => {
    e.preventDefault();
    const url = window.prompt('Enter destination URL (e.g. https://tglalearning.com/courses):', 'https://');
    if (url && url.trim() && url !== 'https://') {
      document.execCommand('createLink', false, url.trim());
      handleEditorInput();
    }
  };

  const clearFormatting = (e: React.MouseEvent) => {
    e.preventDefault();
    document.execCommand('removeFormat', false);
    document.execCommand('formatBlock', false, '<p>');
    handleEditorInput();
  };

  // Keyboard shortcut handler for editor
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        document.execCommand('bold', false);
        handleEditorInput();
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        document.execCommand('italic', false);
        handleEditorInput();
      } else if (e.key === 'u' || e.key === 'U') {
        e.preventDefault();
        document.execCommand('underline', false);
        handleEditorInput();
      }
    }
  };

  // Word & character stats
  const cleanPlainText = body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = cleanPlainText ? cleanPlainText.split(' ').length : 0;
  const charCount = cleanPlainText.length;
  const autoCalculatedReadTime = `${Math.max(1, Math.ceil(wordCount / 180))} min read`;

  // Category Manager Methods
  const handleAddCategory = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setCategoryModalError('');
    setCategoryModalSuccess('');

    const trimmed = newCategoryName.trim();
    if (!trimmed) {
      setCategoryModalError('Please enter a valid category name.');
      return;
    }

    if (categories.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
      setCategoryModalError('This category already exists.');
      return;
    }

    const updated = [...categories, trimmed];
    setCategories(updated);
    setNewCategoryName('');

    try {
      await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categories: updated })
      });
      setCategoryModalSuccess(`Category "${trimmed}" added to Supabase database!`);
      fetchDataFromDatabase();
    } catch (err: any) {
      console.warn('Category sync error:', err);
    }
  };

  // Delete Category directly from Supabase
  const handleDeleteCategory = async (catToDelete: string) => {
    setCategoryModalError('');
    setCategoryModalSuccess('');

    const countUsing = posts.filter(p => p.category === catToDelete).length;
    let confirmMsg = `Are you sure you want to permanently delete the category "${catToDelete}" from Supabase?`;
    if (countUsing > 0) {
      confirmMsg += `\nWarning: ${countUsing} existing post(s) are currently tagged with this category.`;
    }

    if (!window.confirm(confirmMsg)) return;

    try {
      // 1. Send DELETE request to API route (which permanently deletes from Supabase table)
      const res = await fetch('/api/categories', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: catToDelete })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to delete category');
      }

      // 2. Update local state
      const updated = categories.filter(c => c !== catToDelete);
      setCategories(updated);

      if (category === catToDelete) {
        setCategory(updated[0] || 'General');
      }

      setCategoryModalSuccess(`Category "${catToDelete}" deleted permanently from Supabase database.`);
      
      // 3. Re-sync from DB
      fetchDataFromDatabase();
    } catch (err: any) {
      console.error('Category delete error:', err);
      setCategoryModalError(err.message || 'Failed to delete category from database.');
    }
  };

  // Save / Publish article directly to Supabase database
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim() || body === '<p><br></p>') {
      setSaveStatus({ type: 'error', message: 'Please provide both an article title and content.' });
      return;
    }

    setSaveStatus({ type: 'loading', message: 'Publishing to Supabase database...' });

    const postID = selectedPost ? selectedPost.id : Math.max(...posts.map(p => p.id), 0) + 1;
    const slug = selectedPost ? selectedPost.slug : getSlug(title);

    const postPayload: BlogPost = {
      id: postID,
      slug,
      title: title.trim(),
      category,
      author: author.trim() || 'TGLA Academic Team',
      readTime: readTime.trim() || autoCalculatedReadTime,
      excerpt: excerpt.trim(),
      body
    };

    try {
      const res = await fetch('/api/save-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, post: postPayload })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to save blog');
      }

      updateLocalPostsState(postPayload);
      setSaveStatus({
        type: 'success',
        message: `Article "${title.trim()}" published live to Supabase!`
      });
      fetchDataFromDatabase();
    } catch (err: any) {
      console.error('Save blog error:', err);
      setSaveStatus({
        type: 'error',
        message: `Failed to publish: ${err.message || 'Network error'}`
      });
    }
  };

  // Delete article from database
  const handleDelete = async () => {
    if (!selectedPost) return;

    const confirmDelete = window.confirm(`Are you sure you want to delete "${selectedPost.title}" from the database?`);
    if (!confirmDelete) return;

    const slug = selectedPost.slug;
    const deletedTitle = selectedPost.title;

    setSaveStatus({ type: 'loading', message: 'Deleting from Supabase...' });

    try {
      const res = await fetch('/api/delete-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to delete blog');
      }

      removeLocalPostState(selectedPost.id);
      setSaveStatus({
        type: 'success',
        message: `Article "${deletedTitle}" deleted successfully.`
      });
      fetchDataFromDatabase();
    } catch (err: any) {
      console.error('Delete error:', err);
      setSaveStatus({
        type: 'error',
        message: `Failed to delete: ${err.message || 'Network error'}`
      });
    }
  };

  const updateLocalPostsState = (savedPost: BlogPost) => {
    setPosts(prev => {
      const idx = prev.findIndex(p => p.id === savedPost.id || p.slug === savedPost.slug);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = savedPost;
        return copy;
      } else {
        return [savedPost, ...prev];
      }
    });
    setSelectedPost(savedPost);
    setIsCreatingNew(false);
  };

  const removeLocalPostState = (idToDelete: number) => {
    setPosts(prev => prev.filter(p => p.id !== idToDelete));
    setSelectedPost(null);
    setIsCreatingNew(false);
    setTitle('');
    setExcerpt('');
    setBody('');
  };

  // Filter posts in sidebar
  const filteredSidebarPosts = posts.filter(post => {
    const matchesCategory = sidebarCategoryFilter === 'all' || post.category === sidebarCategoryFilter;
    const matchesSearch = !sidebarSearch.trim() || 
      post.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      post.category.toLowerCase().includes(sidebarSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- THEME TOKENS: MINIMALIST CORNERS (rounded-md/lg), CRISP CONTRAST ---
  const theme = {
    // Shell backgrounds
    pageBg: isDark ? 'bg-[#0b101b]' : 'bg-[#f8fafc]',
    headerBg: isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200',
    sidebarBg: isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200',
    cardBg: isDark ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200',
    toolbar: isDark ? 'bg-[#0b101b] border-slate-800' : 'bg-slate-100 border-slate-200',
    toolbarBtn: isDark 
      ? 'bg-[#111827] border-slate-800 text-slate-200 hover:bg-[#1e293b] hover:text-white' 
      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-slate-900',
    editorBg: isDark 
      ? 'bg-[#0b101b] border-slate-800 text-slate-100' 
      : 'bg-white border-slate-300 text-slate-900',
    
    // Text contrast
    textPrimary: isDark ? 'text-slate-100' : 'text-slate-900',
    textSecondary: isDark ? 'text-slate-400' : 'text-slate-600',
    textMuted: isDark ? 'text-slate-500' : 'text-slate-400',
    
    // Inputs (minimal rounded-md)
    input: isDark 
      ? 'bg-[#0b101b] border-slate-700 text-slate-100 placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500' 
      : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-purple-600 focus:ring-1 focus:ring-purple-600',
    label: isDark ? 'text-xs font-semibold text-slate-300' : 'text-xs font-semibold text-slate-700',
    
    // Buttons (minimal rounded-md)
    btnPrimary: 'bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-semibold transition-colors',
    btnSecondary: isDark 
      ? 'bg-[#1e293b] hover:bg-[#334155] border-slate-700 text-slate-200' 
      : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800',
  };

  // --- RENDER LOGIN VIEW IF NOT AUTHENTICATED ---
  if (!user) {
    return (
      <div className={`min-h-screen ${theme.pageBg} flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200`}>
        <div className={`${isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'} border p-8 rounded-lg w-full max-w-md flex flex-col gap-5 shadow-lg relative z-10 transition-colors duration-200`}>
          
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-md bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-400 font-extrabold text-sm tracking-wider font-display">
                TGLA
              </div>
              <div className="flex flex-col text-left">
                <span className={`text-base font-bold leading-tight font-display ${theme.textPrimary}`}>
                  TGLA Blog Studio
                </span>
                <span className={`text-[11px] ${theme.textMuted}`}>
                  The Global Language Academy
                </span>
              </div>
            </div>
            <p className={`text-xs ${theme.textSecondary} leading-relaxed mt-1 max-w-xs`}>
              Sign in with your administrator account to manage articles, categories, and published guides.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSupabaseLogin} className="flex flex-col gap-3.5">
            {authError && (
              <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-md text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="font-medium">{authError}</span>
              </div>
            )}
            
            <div className="flex flex-col gap-1 text-left">
              <label className={theme.label}>Admin Email</label>
              <input
                type="email"
                placeholder="care@tglalearning.com"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors ${theme.input}`}
                required
              />
            </div>

            <div className="flex flex-col gap-1 text-left">
              <label className={theme.label}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors ${theme.input}`}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isAuthLoading}
              className={`w-full py-2 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-sm disabled:opacity-50 flex items-center justify-center gap-2 ${theme.btnPrimary}`}
            >
              {isAuthLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  <span>Sign In to Studio</span>
                </>
              )}
            </button>

            {/* Local dev bypass */}
            <button
              type="button"
              onClick={handleLocalAdminLogin}
              className={`w-full py-2 border text-xs font-semibold rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${theme.btnSecondary}`}
            >
              <span>Continue as Local Admin</span>
            </button>
          </form>

          {/* Database Info Tag */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
            <span className={theme.textMuted}>Database:</span>
            <span className="text-emerald-500 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Supabase PostgreSQL
            </span>
          </div>

        </div>
      </div>
    );
  }

  // --- RENDER MAIN DASHBOARD VIEW ---
  return (
    <div className={`min-h-screen ${theme.pageBg} flex flex-col font-sans transition-colors duration-200`}>
      
      {/* Top Banner Control Header */}
      <header className={`${theme.headerBg} border-b px-4 sm:px-6 py-2.5 flex justify-between items-center shrink-0 sticky top-0 z-30 transition-colors duration-200`}>
        
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-400 font-extrabold text-xs tracking-wider font-display shrink-0">
            TGLA
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className={`text-sm sm:text-base font-bold tracking-tight font-display ${theme.textPrimary}`}>
                TGLA Blog Studio
              </h1>
              <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Supabase Live
              </span>
            </div>
            <span className={`text-[11px] ${theme.textMuted} font-normal hidden sm:inline`}>
              The Global Language Academy
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 text-xs">
          
          {/* Live Sync Button */}
          <button
            type="button"
            onClick={fetchDataFromDatabase}
            disabled={isSyncing}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${theme.btnSecondary}`}
            title="Refresh and sync blogs directly from Supabase database"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-purple-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span className="hidden md:inline">{isSyncing ? 'Syncing...' : 'Sync DB'}</span>
          </button>

          {/* Categories Manager */}
          <button
            type="button"
            onClick={() => setIsCategoryModalOpen(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${theme.btnSecondary}`}
          >
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>Categories</span>
            <span className="bg-purple-600 text-white px-1.5 py-0.2 rounded text-[10px] font-bold">
              {categories.length}
            </span>
          </button>

          {/* View Live Blog */}
          <a
            href="/blogs"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${theme.btnSecondary}`}
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          {/* Theme Toggler */}
          <button
            type="button"
            onClick={handleToggleTheme}
            className={`p-1.5 rounded-md border transition-colors cursor-pointer ${theme.btnSecondary}`}
            title="Toggle Light / Dark Mode"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer font-semibold text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Split */}
      <div className="flex flex-grow overflow-hidden relative">
        
        {/* Left Sidebar: Article Navigator */}
        <aside className={`w-80 sm:w-88 ${theme.sidebarBg} border-r flex flex-col shrink-0 overflow-hidden transition-colors duration-200`}>
          
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-2.5 shrink-0">
            {/* New Article Action */}
            <button
              onClick={startNewPost}
              className={`w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-sm ${theme.btnPrimary}`}
            >
              <Plus className="w-4 h-4" />
              <span>Write New Article</span>
            </button>

            {/* Search Input */}
            <div className="relative">
              <Search className={`w-3.5 h-3.5 ${theme.textMuted} absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none`} />
              <input
                type="text"
                placeholder="Search articles..."
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-md border focus:outline-none transition-colors ${theme.input}`}
              />
            </div>

            {/* Category Filter Pills in Sidebar */}
            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]">
              <button
                onClick={() => setSidebarCategoryFilter('all')}
                className={`px-2 py-1 rounded font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  sidebarCategoryFilter === 'all'
                    ? 'bg-purple-600 text-white'
                    : isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:text-slate-900'
                }`}
              >
                All ({posts.length})
              </button>
              {categories.map((cat, idx) => {
                const count = posts.filter(p => p.category === cat).length;
                return (
                  <button
                    key={`cat-filter-${cat}-${idx}`}
                    onClick={() => setSidebarCategoryFilter(cat)}
                    className={`px-2 py-1 rounded font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      sidebarCategoryFilter === cat
                        ? 'bg-purple-600 text-white'
                        : isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* List of Blog Posts */}
          <div className="flex-grow overflow-y-auto p-2.5 flex flex-col gap-1.5">
            {filteredSidebarPosts.length > 0 ? (
              filteredSidebarPosts.map((post, idx) => {
                const isSelected = (selectedPost?.slug && post.slug)
                  ? selectedPost.slug === post.slug && !isCreatingNew
                  : selectedPost?.id === post.id && !isCreatingNew;
                const uniqueKey = post.slug ? `post-slug-${post.slug}` : (post.id ? `post-id-${post.id}` : `post-idx-${idx}`);

                return (
                  <div
                    key={uniqueKey}
                    onClick={() => selectPostToEdit(post)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer text-left flex flex-col gap-1 ${
                      isSelected
                        ? isDark
                          ? 'bg-purple-950/40 border-purple-500 text-white shadow-xs ring-1 ring-purple-500'
                          : 'bg-purple-50/80 border-purple-600 text-purple-950 shadow-xs ring-1 ring-purple-600'
                        : isDark
                          ? 'bg-[#0f172a] border-slate-800 text-slate-200 hover:bg-[#131f37] hover:border-slate-700'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold">
                      <span className="text-purple-400 bg-purple-500/10 dark:bg-purple-950/50 px-1.5 py-0.5 rounded border border-purple-500/20">
                        {post.category}
                      </span>
                      <span className={theme.textMuted}>{post.readTime}</span>
                    </div>

                    <h3 className={`text-xs font-bold line-clamp-2 leading-snug font-display ${
                      isSelected 
                        ? isDark ? 'text-purple-300 font-extrabold' : 'text-purple-900 font-extrabold'
                        : theme.textPrimary
                    }`}>
                      {post.title}
                    </h3>

                    <span className={`text-[11px] ${theme.textMuted} truncate`}>
                      {post.excerpt || 'No summary excerpt'}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="py-10 px-4 text-center flex flex-col items-center gap-1.5">
                <FileText className={`w-7 h-7 ${theme.textMuted}`} />
                <span className={`text-xs font-semibold ${theme.textSecondary}`}>No articles found</span>
                <p className={`text-[11px] ${theme.textMuted} max-w-xs`}>
                  {sidebarSearch ? 'Try a different keyword' : 'Create an article or click Sync DB to refresh from Supabase.'}
                </p>
              </div>
            )}
          </div>

          {/* Footer stats in sidebar */}
          <div className={`p-2.5 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-[11px] ${theme.textMuted}`}>
            <span>Total: <strong className={theme.textPrimary}>{posts.length}</strong></span>
            <span>Categories: <strong className={theme.textPrimary}>{categories.length}</strong></span>
          </div>
        </aside>

        {/* Right Main Panel: Editor & Live Workspace */}
        <main className={`flex-grow flex flex-col overflow-hidden ${theme.pageBg}`}>
          
          {!selectedPost && !isCreatingNew ? (
            <div className="flex-grow flex flex-col items-center justify-center p-8 text-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Edit2 className="w-6 h-6" />
              </div>
              <div className="max-w-md">
                <h2 className={`text-base font-bold font-display ${theme.textPrimary}`}>
                  TGLA Publishing Studio
                </h2>
                <p className={`text-xs ${theme.textSecondary} leading-relaxed mt-1`}>
                  Select an article from the sidebar to edit its text, or click &ldquo;Write New Article&rdquo; to draft and publish directly to Supabase.
                </p>
              </div>
              <button
                onClick={startNewPost}
                className={`mt-1 flex items-center gap-2 py-2 px-4 rounded-md font-bold text-xs shadow-sm cursor-pointer ${theme.btnPrimary}`}
              >
                <Plus className="w-4 h-4" />
                <span>Create New Post</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="flex-grow flex flex-col overflow-hidden">
              
              {/* Editor Top Bar with Tabs and Action buttons */}
              <div className={`${theme.headerBg} border-b px-5 py-2 flex justify-between items-center shrink-0 transition-colors duration-200 flex-wrap gap-2`}>
                
                {/* View Mode Toggle Buttons */}
                <div className={`flex gap-1 p-0.5 rounded-md border ${isDark ? 'bg-[#0b101b] border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('edit')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'edit'
                        ? 'bg-purple-600 text-white shadow-xs'
                        : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Visual Writer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'preview'
                        ? 'bg-purple-600 text-white shadow-xs'
                        : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Live Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('split')}
                    className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'split'
                        ? 'bg-purple-600 text-white shadow-xs'
                        : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>Split View</span>
                  </button>
                </div>

                {/* Right Action buttons */}
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] ${theme.textMuted} font-medium hidden md:inline mr-1`}>
                    {selectedPost ? `Article ID: #${selectedPost.id}` : "Draft: Fresh Article"}
                  </span>

                  {/* Delete Button */}
                  {selectedPost && (
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={saveStatus.type === 'loading'}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 border border-rose-500/30 hover:bg-rose-500/10 text-rose-400 text-xs font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}

                  {/* Save & Publish to Database Button */}
                  <button
                    type="submit"
                    disabled={saveStatus.type === 'loading'}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-sm disabled:opacity-50 ${theme.btnPrimary}`}
                    title="Publish article to Supabase live database"
                  >
                    {saveStatus.type === 'loading' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>Save & Publish</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Status Alert Banner */}
              {saveStatus.type && (
                <div className={`px-5 py-2 border-b text-xs flex items-center justify-between shrink-0 animate-fade-in ${
                  saveStatus.type === 'success' 
                    ? isDark ? 'bg-emerald-950/60 text-emerald-200 border-emerald-800' : 'bg-emerald-50 text-emerald-900 border-emerald-200' 
                    : saveStatus.type === 'loading' 
                    ? isDark ? 'bg-indigo-950/60 text-indigo-200 border-indigo-800' : 'bg-indigo-50 text-indigo-900 border-indigo-200' 
                    : isDark ? 'bg-rose-950/60 text-rose-200 border-rose-800' : 'bg-rose-50 text-rose-900 border-rose-200'
                }`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    {saveStatus.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                    {saveStatus.type === 'loading' && <Loader2 className="w-4 h-4 text-indigo-400 animate-spin shrink-0" />}
                    {saveStatus.type === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />}
                    <span className="font-semibold">{saveStatus.message}</span>
                    {saveStatus.type === 'success' && (selectedPost?.slug || (title && getSlug(title))) && (
                      <a
                        href={`/blogs/${selectedPost?.slug || getSlug(title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-purple-400 hover:text-purple-300 ml-1 inline-flex items-center gap-1"
                      >
                        [View Live Article]
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSaveStatus({ type: null, message: '' })}
                    className="p-1 hover:bg-white/10 rounded"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Editor Workspace Content */}
              <div className="flex-grow overflow-y-auto p-4 sm:p-5">
                
                {/* 1. VISUAL EDIT TAB */}
                {activeTab === 'edit' && (
                  <div className="max-w-4xl mx-auto flex flex-col gap-4">
                    
                    {/* Blog Title */}
                    <div className="flex flex-col gap-1">
                      <label className={theme.label}>
                        Article Title <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 10 Essential Tips to Score 8+ Band in IELTS Writing..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className={`w-full px-3.5 py-2 rounded-md border text-sm sm:text-base font-bold focus:outline-none transition-colors font-display ${theme.input}`}
                        required
                      />
                    </div>

                    {/* Metadata 2-Column Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      
                      {/* Category Selector */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                          <label className={theme.label}>Category</label>
                          <button
                            type="button"
                            onClick={() => setIsCategoryModalOpen(true)}
                            className="text-[10px] text-purple-400 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" /> Add Category
                          </button>
                        </div>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors cursor-pointer ${theme.input}`}
                        >
                          {categories.map((cat, idx) => (
                            <option key={`cat-opt-${cat}-${idx}`} value={cat} className={isDark ? "bg-[#0f172a] text-white" : "bg-white text-slate-900"}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Author */}
                      <div className="flex flex-col gap-1">
                        <label className={theme.label}>Author</label>
                        <input
                          type="text"
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder="e.g. TGLA Academic Faculty"
                          className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors ${theme.input}`}
                        />
                      </div>

                      {/* Read Time */}
                      <div className="flex flex-col gap-1">
                        <label className={theme.label}>Read Time</label>
                        <input
                          type="text"
                          value={readTime}
                          onChange={(e) => setReadTime(e.target.value)}
                          placeholder={autoCalculatedReadTime}
                          className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors ${theme.input}`}
                        />
                      </div>

                      {/* URL Slug Preview */}
                      <div className="flex flex-col gap-1">
                        <label className={theme.label}>Live URL Path</label>
                        <div className={`w-full px-3 py-2 border rounded-md text-xs flex items-center font-mono overflow-x-auto ${isDark ? 'bg-[#0b101b] border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
                          <span>/blogs/{selectedPost ? selectedPost.slug : (title ? getSlug(title) : 'article-slug')}</span>
                        </div>
                      </div>

                    </div>

                    {/* Excerpt / Summary */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <label className={theme.label}>
                          Summary / SEO Excerpt <span className="text-rose-500">*</span>
                        </label>
                        <span className={`text-[10px] ${excerpt.length > 160 ? 'text-amber-400' : theme.textMuted}`}>
                          {excerpt.length}/160 recommended
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="A concise 1-2 sentence overview of the article for Google search previews and social sharing..."
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md text-xs focus:outline-none transition-colors ${theme.input}`}
                      />
                    </div>

                    {/* Rich Text Visual Editor Section - RESTORED PREVIOUS DEDICATED TOOLBAR & EDITOR */}
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className="flex justify-between items-center">
                        <label className={theme.label}>Article Content</label>
                        <div className="flex items-center gap-2 text-xs">
                          <span className={`text-[10px] ${theme.textMuted}`}>
                            {wordCount} words • {charCount} chars
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditorMode(editorMode === 'visual' ? 'code' : 'visual')}
                            className={`text-[10px] px-2 py-0.5 rounded border transition-colors cursor-pointer font-semibold flex items-center gap-1 ${
                              editorMode === 'code' 
                                ? 'bg-purple-600 text-white border-purple-500' 
                                : isDark ? 'border-slate-700 text-slate-400 hover:text-white' : 'border-slate-300 text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            <Code className="w-3 h-3" />
                            <span>{editorMode === 'visual' ? 'View HTML Code' : 'Back to Visual'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Sticky Dedicated Toolbar - Using onMouseDown to keep editor selection */}
                      <div className={`p-2 border rounded-t-lg flex flex-wrap items-center gap-1.5 sticky top-0 z-20 ${theme.toolbar}`}>
                        
                        {/* H1 Large Heading */}
                        <button
                          type="button"
                          onMouseDown={formatHeading1}
                          className={`px-2.5 py-1.5 rounded-md border text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1 ${theme.toolbarBtn}`}
                          title="Heading 1 (Large Title)"
                        >
                          <Heading1 className="w-3.5 h-3.5 text-purple-400" />
                          <span>H1 Large</span>
                        </button>

                        {/* H2 Section Heading */}
                        <button
                          type="button"
                          onMouseDown={formatHeading2}
                          className={`px-2.5 py-1.5 rounded-md border text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${theme.toolbarBtn}`}
                          title="Heading 2 (Section Header)"
                        >
                          <Heading2 className="w-3.5 h-3.5 text-purple-400" />
                          <span>H2 Section</span>
                        </button>

                        {/* Normal Text Paragraph */}
                        <button
                          type="button"
                          onMouseDown={formatParagraph}
                          className={`px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Normal Paragraph Text"
                        >
                          Paragraph
                        </button>

                        <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

                        {/* Bold */}
                        <button
                          type="button"
                          onMouseDown={formatBold}
                          className={`p-1.5 px-2 rounded-md border text-xs font-bold transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Bold (Ctrl+B)"
                        >
                          <Bold className="w-4 h-4" />
                        </button>

                        {/* Italic */}
                        <button
                          type="button"
                          onMouseDown={formatItalic}
                          className={`p-1.5 px-2 rounded-md border text-xs italic transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Italic (Ctrl+I)"
                        >
                          <Italic className="w-4 h-4" />
                        </button>

                        {/* Underline */}
                        <button
                          type="button"
                          onMouseDown={formatUnderline}
                          className={`p-1.5 px-2 rounded-md border text-xs underline transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Underline (Ctrl+U)"
                        >
                          <Underline className="w-4 h-4" />
                        </button>

                        <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

                        {/* Line Separation Divider */}
                        <button
                          type="button"
                          onMouseDown={insertDivider}
                          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Insert Horizontal Line Divider"
                        >
                          <Minus className="w-3.5 h-3.5 text-purple-400" />
                          <span>Line Divider</span>
                        </button>

                        <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

                        {/* Bullet List */}
                        <button
                          type="button"
                          onMouseDown={formatBulletList}
                          className={`p-1.5 px-2 rounded-md border text-xs transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Bullet List"
                        >
                          <List className="w-4 h-4" />
                        </button>

                        {/* Numbered List */}
                        <button
                          type="button"
                          onMouseDown={formatNumberedList}
                          className={`p-1.5 px-2 rounded-md border text-xs transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Numbered List"
                        >
                          <ListOrdered className="w-4 h-4" />
                        </button>

                        {/* Feature Box */}
                        <button
                          type="button"
                          onMouseDown={insertCalloutBox}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-bold transition-all cursor-pointer text-purple-400 hover:text-white ${theme.toolbarBtn}`}
                          title="Insert Highlight Callout Box"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                          <span>Feature Box</span>
                        </button>

                        {/* Blockquote */}
                        <button
                          type="button"
                          onMouseDown={formatQuote}
                          className={`p-1.5 px-2 rounded-md border text-xs transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Insert Blockquote"
                        >
                          <Quote className="w-4 h-4" />
                        </button>

                        {/* Link */}
                        <button
                          type="button"
                          onMouseDown={insertLink}
                          className={`p-1.5 px-2 rounded-md border text-xs transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Insert Web Link"
                        >
                          <LinkIcon className="w-4 h-4" />
                        </button>

                        {/* Clear Formatting */}
                        <button
                          type="button"
                          onMouseDown={clearFormatting}
                          className={`p-1.5 px-2 rounded-md border text-xs transition-all cursor-pointer ${theme.toolbarBtn}`}
                          title="Clear Selected Formatting"
                        >
                          <Eraser className="w-4 h-4 text-rose-400" />
                        </button>
                      </div>

                      {/* Visual ContentEditable Area - Attached to toolbar with border-t-0 rounded-b-lg */}
                      {editorMode === 'visual' ? (
                        <div
                          ref={editorRef}
                          contentEditable
                          suppressContentEditableWarning
                          onInput={handleEditorInput}
                          onKeyDown={handleKeyDown}
                          data-placeholder="Start typing your article here... Use the toolbar above to format headings, bold, italic, lists, and dividers."
                          className={`w-full p-4 sm:p-5 border border-t-0 rounded-b-lg min-h-[440px] focus:outline-none transition-colors rich-editor-content prose max-w-none text-sm sm:text-base leading-relaxed ${
                            isDark ? 'prose-invert' : ''
                          } ${theme.editorBg}`}
                        />
                      ) : (
                        <textarea
                          rows={18}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          className={`w-full p-4 border border-t-0 rounded-b-lg text-xs font-mono focus:outline-none transition-colors ${theme.editorBg}`}
                        />
                      )}

                      {/* Editor Sub-Footer Guide */}
                      <div className={`flex justify-between items-center text-[11px] ${theme.textMuted} pt-1 px-1`}>
                        <span>The Global Language Academy Article Publisher</span>
                        <span>{autoCalculatedReadTime}</span>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. LIVE PREVIEW TAB */}
                {activeTab === 'preview' && (
                  <div className="max-w-4xl mx-auto flex flex-col gap-5">
                    <div className={`p-6 sm:p-8 rounded-lg border shadow-xs ${theme.cardBg}`}>
                      
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <span className="text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                          {category}
                        </span>
                        <span className={theme.textMuted}>•</span>
                        <span className={theme.textMuted}>{readTime || autoCalculatedReadTime}</span>
                        <span className={theme.textMuted}>•</span>
                        <span className={theme.textMuted}>By {author || 'TGLA Academic Team'}</span>
                      </div>

                      <h1 className={`text-xl sm:text-3xl font-extrabold tracking-tight mt-3 font-display ${theme.textPrimary}`}>
                        {title || 'Untitled Article'}
                      </h1>

                      {excerpt && (
                        <p className={`text-sm sm:text-base font-normal mt-2.5 pb-5 border-b border-slate-200 dark:border-slate-800 ${theme.textSecondary}`}>
                          {excerpt}
                        </p>
                      )}

                      <div className="mt-5">
                        <BlogContentRenderer content={body} />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. SPLIT VIEW TAB */}
                {activeTab === 'split' && (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 h-full items-start">
                    
                    {/* Left: Quick Form & Editor */}
                    <div className="flex flex-col gap-3">
                      <input
                        type="text"
                        placeholder="Article Title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className={`w-full px-3 py-2 rounded-md border text-sm font-bold font-display ${theme.input}`}
                      />
                      <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={handleEditorInput}
                        onKeyDown={handleKeyDown}
                        className={`min-h-[350px] p-3.5 rounded-md border focus:outline-none prose max-w-none text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'bg-[#0b101b] border-slate-800 text-slate-100 prose-invert' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>

                    {/* Right: Live Render Preview */}
                    <div className={`p-5 rounded-md border overflow-y-auto max-h-[80vh] ${theme.cardBg}`}>
                      <h2 className={`text-lg font-bold font-display ${theme.textPrimary}`}>
                        {title || 'Untitled Article'}
                      </h2>
                      <div className="mt-3">
                        <BlogContentRenderer content={body} />
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </form>
          )}

        </main>
      </div>

      {/* Category Manager Modal - Minimal Rounded (rounded-lg) */}
      {isCategoryModalOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[99999] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className={`${isDark ? 'bg-[#0f172a] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'} border rounded-lg w-full max-w-md p-5 flex flex-col gap-4 shadow-xl relative animate-scale-up`}>
            
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold font-display">Manage Categories in Supabase</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCategoryModalOpen(false);
                  setCategoryModalError('');
                  setCategoryModalSuccess('');
                }}
                className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {categoryModalError && (
              <div className="p-2.5 bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-md text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{categoryModalError}</span>
              </div>
            )}
            {categoryModalSuccess && (
              <div className="p-2.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-md text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{categoryModalSuccess}</span>
              </div>
            )}

            {/* Add Category Input */}
            <form onSubmit={handleAddCategory} className="flex gap-2">
              <input
                type="text"
                placeholder="New category name..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className={`flex-grow px-3 py-1.5 text-xs rounded-md border focus:outline-none ${theme.input}`}
              />
              <button
                type="submit"
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-xs ${theme.btnPrimary}`}
              >
                Add Category
              </button>
            </form>

            {/* Active Categories List */}
            <div className="flex flex-col gap-1.5">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.textMuted}`}>
                Active Categories in Supabase ({categories.length})
              </span>
              
              <div className="max-h-52 overflow-y-auto flex flex-col gap-1 pr-1">
                {categories.map((cat, idx) => {
                  const usageCount = posts.filter(p => p.category === cat).length;
                  return (
                    <div
                      key={`cat-manage-${cat}-${idx}`}
                      className={`flex justify-between items-center p-2 rounded-md border text-xs ${
                        isDark ? 'bg-[#0b101b] border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{cat}</span>
                        <span className={`text-[10px] ${theme.textMuted} bg-black/20 px-1.5 py-0.2 rounded`}>
                          {usageCount} {usageCount === 1 ? 'article' : 'articles'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="p-1 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded transition-colors cursor-pointer"
                        title={`Delete ${cat} from Supabase`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsCategoryModalOpen(false);
                  setCategoryModalError('');
                  setCategoryModalSuccess('');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors cursor-pointer ${theme.btnSecondary}`}
              >
                Close
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
