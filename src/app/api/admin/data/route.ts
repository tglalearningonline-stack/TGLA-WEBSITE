import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase-server';
import { BlogPost } from '@/types';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    let posts: BlogPost[] = [];
    let categories: string[] = [];

    // 1. Fetch categories from Supabase
    try {
      const supabaseAdmin = getSupabaseAdmin();
      const { data: catData, error: catErr } = await supabaseAdmin
        .from('categories')
        .select('name')
        .order('id', { ascending: true });

      if (!catErr && catData && catData.length > 0) {
        categories = catData.map(c => c.name);
      }
    } catch (e: any) {
      console.warn("Could not fetch categories from Supabase:", e.message);
    }

    // Fallback categories if empty
    if (categories.length === 0) {
      const catFile = path.join(process.cwd(), 'src/content/categories.json');
      if (fs.existsSync(catFile)) {
        try {
          categories = JSON.parse(fs.readFileSync(catFile, 'utf8'));
        } catch {}
      }
    }

    // 2. Fetch blogs from Supabase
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
      }
    } catch (e: any) {
      console.warn("Could not fetch blogs from Supabase:", e.message);
    }

    // Fallback to local files if Supabase has 0 blogs
    if (posts.length === 0) {
      const blogsDir = path.join(process.cwd(), 'src/content/blogs');
      if (fs.existsSync(blogsDir)) {
        const files = fs.readdirSync(blogsDir).filter(f => f.endsWith('.json'));
        posts = files.map(file => {
          const content = JSON.parse(fs.readFileSync(path.join(blogsDir, file), 'utf8'));
          content.slug = file.replace('.json', '');
          return content;
        });
        posts.sort((a, b) => (b.id || 0) - (a.id || 0));
      }
    }

    return NextResponse.json({
      success: true,
      posts,
      categories,
      source: 'supabase'
    });
  } catch (error: any) {
    console.error("Admin data API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
