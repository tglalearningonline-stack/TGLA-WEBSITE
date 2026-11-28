import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import BlogsClient from './BlogsClient';
import { BlogPost } from '@/types';
import { getSupabaseAdmin } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Academic Insights & Study Guides | Language Exam Tips",
  description: "Read expert study guides on IELTS scoring, PTE tricks, and Goethe German certification written by senior trainers at The Global Language Academy.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Academic Insights & Study Guides | The Global Language Academy",
    description: "Expert articles on language exams, study abroad preparation, and career development from certified educators.",
    url: "https://tglalearning.com/blogs",
    type: "website",
  },
};

export default async function BlogsPage() {
  const blogsDirectory = path.join(process.cwd(), 'src/content/blogs');
  const categoriesFile = path.join(process.cwd(), 'src/content/categories.json');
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

  // 1. Fetch categories from Supabase, fallback to local categories.json
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { data: catData, error: catErr } = await supabaseAdmin
      .from('categories')
      .select('name')
      .order('id', { ascending: true });

    if (!catErr && catData && catData.length > 0) {
      categories = catData.map((c: any) => c.name);
    } else if (fs.existsSync(categoriesFile)) {
      const catContent = fs.readFileSync(categoriesFile, 'utf8');
      categories = JSON.parse(catContent);
    }
  } catch (error) {
    if (fs.existsSync(categoriesFile)) {
      try {
        const catContent = fs.readFileSync(categoriesFile, 'utf8');
        categories = JSON.parse(catContent);
      } catch {}
    }
  }

  // 2. Fetch blogs from Supabase
  let fetchedFromSupabase = false;
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { data: dbBlogs, error: dbError } = await supabaseAdmin
      .from('blogs')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (!dbError && dbBlogs && dbBlogs.length > 0) {
      posts = dbBlogs.map((b: any, index: number) => ({
        id: b.id || index + 1,
        slug: b.slug,
        title: b.title,
        category: b.category,
        author: b.author,
        readTime: b.read_time,
        excerpt: b.excerpt,
        body: b.body,
      }));
      fetchedFromSupabase = true;
    }
  } catch (sbErr) {
    // Supabase not active yet, fallback to filesystem
  }

  // 3. Fallback to local files if Supabase is not active or empty
  if (!fetchedFromSupabase) {
    try {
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
        
        // Sort posts by ID in descending order
        posts.sort((a, b) => b.id - a.id);
      }
    } catch (error) {
      console.error("Error reading blogs directory:", error);
    }
  }

  return <BlogsClient initialPosts={posts} initialCategories={categories} />;
}
