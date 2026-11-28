import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getSupabaseAdmin } from '@/lib/supabase-server';

const DEFAULT_CATEGORIES = [
  "IELTS",
  "PTE",
  "German",
  "French",
  "Japanese",
  "Spoken English",
  "Study Abroad",
  "Career Guidance",
  "Grammar & Vocabulary"
];

function getCategoriesPath() {
  return path.join(process.cwd(), 'src/content/categories.json');
}

export async function GET() {
  try {
    // 1. Try fetching from Supabase first
    try {
      const supabaseAdmin = getSupabaseAdmin();
      const { data, error } = await supabaseAdmin.from('categories').select('name').order('id', { ascending: true });
      if (!error && data && data.length > 0) {
        return NextResponse.json({ success: true, categories: data.map(d => d.name) });
      }
    } catch {}

    // 2. Fallback to local filesystem
    const filePath = getCategoriesPath();
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const categories = JSON.parse(content);
      return NextResponse.json({ success: true, categories });
    }
    return NextResponse.json({ success: true, categories: DEFAULT_CATEGORIES });
  } catch (error: any) {
    console.error("Error reading categories:", error);
    return NextResponse.json({ success: false, categories: DEFAULT_CATEGORIES, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { categories } = data;

    if (!Array.isArray(categories)) {
      return NextResponse.json({ success: false, error: "Categories must be an array of strings." }, { status: 400 });
    }

    // Clean, trim and filter duplicates
    const cleaned = Array.from(new Set(categories.map((c: string) => String(c).trim()).filter(Boolean)));

    // 1. Sync to Supabase
    try {
      const supabaseAdmin = getSupabaseAdmin();
      
      // Delete any categories in Supabase that are no longer in the list
      const { data: existingRows } = await supabaseAdmin.from('categories').select('name');
      if (existingRows && existingRows.length > 0) {
        const toDelete = existingRows
          .map(r => r.name)
          .filter(name => !cleaned.includes(name));
        
        if (toDelete.length > 0) {
          await supabaseAdmin.from('categories').delete().in('name', toDelete);
        }
      }

      // Upsert current categories
      for (const catName of cleaned) {
        await supabaseAdmin.from('categories').upsert({ name: catName }, { onConflict: 'name' });
      }
    } catch (sbErr: any) {
      console.warn("Supabase category sync warning:", sbErr.message);
    }

    // 2. Also keep local json synced
    const filePath = getCategoriesPath();
    const contentDir = path.dirname(filePath);
    if (!fs.existsSync(contentDir)) {
      fs.mkdirSync(contentDir, { recursive: true });
    }

    fs.writeFileSync(filePath, JSON.stringify(cleaned, null, 2), 'utf8');
    return NextResponse.json({ success: true, categories: cleaned });
  } catch (error: any) {
    console.error("Error saving categories:", error);
    return NextResponse.json({ success: false, error: error.message || "Failed to save categories." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const data = await request.json();
    const { name } = data;

    if (!name) {
      return NextResponse.json({ success: false, error: "Category name is required to delete." }, { status: 400 });
    }

    // 1. Delete from Supabase
    try {
      const supabaseAdmin = getSupabaseAdmin();
      const { error: dbError } = await supabaseAdmin.from('categories').delete().eq('name', name);
      if (dbError) throw dbError;
    } catch (sbErr: any) {
      console.warn("Supabase category delete warning:", sbErr.message);
    }

    // 2. Also delete from local json
    const filePath = getCategoriesPath();
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        const categories = JSON.parse(content);
        const updated = categories.filter((c: string) => c !== name);
        fs.writeFileSync(filePath, JSON.stringify(updated, null, 2), 'utf8');
      } catch {}
    }

    return NextResponse.json({ success: true, message: `Category "${name}" deleted successfully.` });
  } catch (error: any) {
    console.error("Error deleting category:", error);
    return NextResponse.json({ success: false, error: error.message || "Failed to delete category." }, { status: 500 });
  }
}
