import redis from '@/lib/redis';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
  const { searchParams } = new URL(req.url);
  const pw = searchParams.get('password');
  if (!pw || pw !== process.env.ADMIN_PASSWORD)
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const app = await redis.get(`synergy_app:${params.id}`);
    if (!app) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    return NextResponse.json({ application: app });
  } catch {
    return NextResponse.json({ error: 'Failed.' }, { status: 500 });
  }
}
