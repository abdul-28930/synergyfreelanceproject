import redis from '@/lib/redis';
import { NextResponse } from 'next/server';

const META_KEY = 'synergy_applications_meta';

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// POST /api/applications — submit a new application (public)
export async function POST(req) {
  try {
    const body = await req.json();

    // Admin status update (has password)
    if (body.password) {
      if (body.password !== process.env.ADMIN_PASSWORD)
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

      const { id, status } = body;
      const app = await redis.get(`synergy_app:${id}`);
      if (!app) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

      await redis.set(`synergy_app:${id}`, { ...app, status });
      const meta = await redis.get(META_KEY) || [];
      const idx = meta.findIndex(a => a.id === id);
      if (idx >= 0) { meta[idx].status = status; await redis.set(META_KEY, meta); }
      return NextResponse.json({ success: true });
    }

    // New application submission
    const { name, age, email, instagram, situation, goals, why, commitment, source } = body;
    if (!name?.trim() || !email?.trim())
      return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });

    const id = uid();
    const now = new Date().toISOString();
    const application = {
      id, name: name.trim(), age: age?.trim() || '', email: email.trim(),
      instagram: instagram?.trim() || '', situation: situation?.trim() || '',
      goals: goals?.trim() || '', why: why?.trim() || '',
      commitment: commitment || '', source: source?.trim() || '',
      status: 'new', submittedAt: now,
    };

    await redis.set(`synergy_app:${id}`, application);

    const meta = await redis.get(META_KEY) || [];
    meta.unshift({ id, name: application.name, email: application.email, instagram: application.instagram, status: 'new', submittedAt: now });
    await redis.set(META_KEY, meta);

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Failed to submit.' }, { status: 500 });
  }
}

// GET /api/applications?password=xxx — admin fetch all
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const pw = searchParams.get('password');
  if (!pw || pw !== process.env.ADMIN_PASSWORD)
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const meta = await redis.get(META_KEY) || [];
    return NextResponse.json({ applications: meta });
  } catch {
    return NextResponse.json({ applications: [] });
  }
}

// DELETE /api/applications?password=xxx&id=xxx — admin delete
export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const pw = searchParams.get('password');
  const id = searchParams.get('id');
  if (!pw || pw !== process.env.ADMIN_PASSWORD)
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    await redis.del(`synergy_app:${id}`);
    const meta = await redis.get(META_KEY) || [];
    await redis.set(META_KEY, meta.filter(a => a.id !== id));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed.' }, { status: 500 });
  }
}
