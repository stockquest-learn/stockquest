import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

async function getUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function GET(req) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const shared = searchParams.get("shared") === "true";
  const key = searchParams.get("key");
  const list = searchParams.get("list");

  if (list !== null) {
    let q = supabase.from("kv_store").select("key").eq("shared", shared);
    if (!shared) q = q.eq("user_id", user.id);
    if (list) q = q.like("key", `${list}%`);
    const { data, error } = await q;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ keys: data.map((r) => r.key), prefix: list || undefined, shared });
  }

  if (!key) return NextResponse.json({ error: "key required" }, { status: 400 });
  let q = supabase.from("kv_store").select("key,value,shared").eq("key", key).eq("shared", shared);
  if (!shared) q = q.eq("user_id", user.id);
  const { data, error } = await q.maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json(null);
  return NextResponse.json({ key: data.key, value: data.value, shared: data.shared });
}

export async function POST(req) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { key, value, shared } = await req.json();
  if (!key) return NextResponse.json({ error: "key required" }, { status: 400 });

  const row = { key, value, shared: !!shared, user_id: shared ? user.id : user.id, updated_at: new Date().toISOString() };
  const { error } = await supabase
    .from("kv_store")
    .upsert(row, { onConflict: shared ? "key" : "user_id,key" });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ key, value, shared: !!shared });
}

export async function DELETE(req) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  const shared = searchParams.get("shared") === "true";
  if (!key) return NextResponse.json({ error: "key required" }, { status: 400 });

  let q = supabase.from("kv_store").delete().eq("key", key).eq("shared", shared);
  if (!shared) q = q.eq("user_id", user.id);
  const { error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ key, deleted: true, shared });
}
