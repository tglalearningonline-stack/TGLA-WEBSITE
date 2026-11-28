import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getSupabaseAdmin } from '@/lib/supabase-server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { slug } = data;

    if (!slug) {
      return NextResponse.json({ error: "Slug is required for deletion." }, { status: 400 });
    }

    let deletedFromSupabase = false;

    // 1. Delete from Supabase if active
    try {
      const supabaseAdmin = getSupabaseAdmin();
      const { error: dbError } = await supabaseAdmin
        .from('blogs')
        .delete()
        .eq('slug', slug);

      if (dbError) {
        console.warn("Supabase delete warning:", dbError.message);
      } else {
        deletedFromSupabase = true;
      }
    } catch (sbErr: any) {
      console.log("Supabase not active, deleting from filesystem:", sbErr.message);
    }

    // 2. Also delete from local files if existing
    try {
      const blogsDirectory = path.join(process.cwd(), 'src/content/blogs');
      const filePath = path.join(blogsDirectory, `${slug}.json`);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (fsErr) {
      // Non-blocking in production
    }

    return NextResponse.json({ 
      success: true, 
      deletedFromSupabase,
      message: "Blog post deleted successfully." 
    });
  } catch (error: any) {
    console.error("Failed to delete blog post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
