import { NextResponse } from "next/server";
import { getSupabaseAdmin, MEDIA_BUCKET } from "@/lib/supabase/client";

export const runtime = "nodejs";

// POST /api/admin/upload/sign — { name } → { signedUrl, url }
// Videos are too big to pass through the server (Vercel caps request bodies at
// 4.5 MB), so the browser sends them straight to Supabase with a one-off URL.
export async function POST(req: Request) {
  const db = getSupabaseAdmin();
  if (!db) return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });

  const { name } = await req.json();
  const safeName = String(name || "video").replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${Date.now()}-${safeName}`;

  const { data, error } = await db.storage.from(MEDIA_BUCKET).createSignedUploadUrl(path);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  const { data: pub } = db.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return NextResponse.json({ signedUrl: data.signedUrl, url: pub.publicUrl });
}
