import { readDb, writeDb } from '@/app/api/lib/db';
import { NextResponse } from 'next/server';

export async function PUT(_req: Request, { params }: { params: { mandateId: string } }) {
  const { mandateId } = params;
  console.log({mandateId});
  
  try {
    const db = await readDb();
    if (db.mandate.mandateId !== mandateId) {
      return NextResponse.json({ error: 'Mandate not found' }, { status: 404 });
    }
    db.mandate.status = 'cancelled';
    await writeDb(db);
    return NextResponse.json(db.mandate, { status: 200 });
  } catch (error) {
    console.error('Error cancelling mandate:', error);
    return NextResponse.json({ error: 'Failed to cancel mandate' }, { status: 500 });
  }
}