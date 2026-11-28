import { getSupabaseAdmin } from '@/lib/supabase-server';
import AdminDashboard from './AdminDashboard';
import { BlogPost } from '@/types';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: "TGLA Blog Studio | The Global Language Academy",
  robots: "noindex, nofollow",
};

export default async function AdminPage() {
  let posts: BlogPost[] = [];
  let categories: string[] = [
    'IELTS',
    'PTE',
    'German',
    'French',
    'Japanese',
    'Spoken English',
    'Study Abroad',
    'Career Guidance',
    'Grammar & Vocabulary'
  ];

  // 1. Fetch categories from Supabase (fallback to local json)
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { data: catData, error: catErr } = await supabaseAdmin
      .from('categories')
      .select('name')
      .order('id', { ascending: true });

    if (!catErr && catData && catData.length > 0) {
      categories = catData.map(c => c.name);
    } else {
      const catFile = path.join(process.cwd(), 'src/content/categories.json');
      if (fs.existsSync(catFile)) {
        categories = JSON.parse(fs.readFileSync(catFile, 'utf8'));
      }
    }
  } catch (error) {
    console.error("Error reading categories for admin:", error);
  }

  // 2. Fetch blogs directly from Supabase (fallback to local files)
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { data: blogData, error: blogErr } = await supabaseAdmin
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });

    if (!blogErr && blogData && blogData.length > 0) {
      posts = blogData.map((b: any) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        category: b.category,
        author: b.author || 'TGLA Academic Team',
        readTime: b.read_time || '5 min read',
        excerpt: b.excerpt || '',
        body: b.body || '',
        image: b.image || ''
      }));
    } else {
      const blogsDirectory = path.join(process.cwd(), 'src/content/blogs');
      if (fs.existsSync(blogsDirectory)) {
        const filenames = fs.readdirSync(blogsDirectory);
        posts = filenames
          .filter((file) => file.endsWith('.json'))
          .map((file) => {
            const filePath = path.join(blogsDirectory, file);
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const post = JSON.parse(fileContent) as BlogPost;
            post.slug = file.replace('.json', '');
            return post;
          });
        posts.sort((a, b) => (b.id || 0) - (a.id || 0));
      }
    }
  } catch (error) {
    console.error("Error reading blogs for admin panel:", error);
  }

  return <AdminDashboard initialPosts={posts} initialCategories={categories} />;
}
