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

  // Manual upsert: partial unique indexes don't work with PostgREST's
  // upsert/on_conflict, so try UPDATE first, INSERT if nothing matched.
  let upd = supabase
    .from("kv_store")
    .update({ value, updated_at: new Date().toISOString() })
    .eq("key", key)
    .eq("shared", !!shared);
  if (!shared) upd = upd.eq("user_id", user.id);
  const { data: updated, error: updErr } = await upd.select("id");
  if (updErr) return NextResponse.json({ error: updErr.message }, { status: 500 });

  if (!updated || updated.length === 0) {
    const { error: insErr } = await supabase.from("kv_store").insert({
      key,
      value,
      shared: !!shared,
      user_id: user.id,
    });
    if (insErr) return NextResponse.json({ error: insErr.message }, { status: 500 });
  }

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
