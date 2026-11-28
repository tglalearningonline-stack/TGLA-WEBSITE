import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getSupabaseAdmin } from '@/lib/supabase-server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { slug, post } = data;

    if (!slug || !post) {
      return NextResponse.json({ error: "Slug and post payload are required." }, { status: 400 });
    }

    let savedToSupabase = false;

    // 1. Save directly to Supabase if environment variables are configured
    try {
      const supabaseAdmin = getSupabaseAdmin();
      const { error: dbError } = await supabaseAdmin
        .from('blogs')
        .upsert({
          slug: post.slug || slug,
          title: post.title,
          category: post.category,
          author: post.author || 'TGLA Academic Team',
          read_time: post.readTime || '5 min read',
          excerpt: post.excerpt,
          body: post.body,
          status: 'published',
          updated_at: new Date().toISOString()
        }, { onConflict: 'slug' });

      if (dbError) {
        console.warn("Supabase upsert warning:", dbError.message);
      } else {
        savedToSupabase = true;
      }
    } catch (sbErr: any) {
      // Supabase not configured or credentials not set yet
      console.log("Supabase not active yet, saving to local filesystem:", sbErr.message);
    }

    // 2. Also keep local filesystem copy in development
    try {
      const blogsDirectory = path.join(process.cwd(), 'src/content/blogs');
      if (!fs.existsSync(blogsDirectory)) {
        fs.mkdirSync(blogsDirectory, { recursive: true });
      }
      const filePath = path.join(blogsDirectory, `${slug}.json`);
      fs.writeFileSync(filePath, JSON.stringify(post, null, 2), 'utf8');
    } catch (fsErr) {
      // Non-blocking in serverless production
    }

    return NextResponse.json({ 
      success: true, 
      savedToSupabase,
      message: savedToSupabase ? "Saved to Supabase database successfully!" : "Saved locally." 
    });
  } catch (error: any) {
    console.error("Failed to save blog post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to save blog post" },
      { status: 500 }
    );
  }
}
