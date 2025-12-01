import { NextResponse } from 'next/server';
import { Mandate, readDb, writeDb } from '../../lib/db';

export async function GET() {
  try {
    const db = await readDb();
    return NextResponse.json(db.mandate);
  } catch (error) {
    console.error('Error fetching mandate:', error);
    return NextResponse.json({ error: 'Failed to fetch mandate' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { accountNumber, sortCode } = await req.json();
    const newMandate:Mandate  = {
      mandateId: `MANDATE-${Date.now()}`,
      status: 'active',
      bankSortCode: sortCode,
      bankAccountNumber: accountNumber,
    };

    console.log({newMandate});
    

    const db = await readDb();
    db.mandate = newMandate;
    await writeDb(db);
    return NextResponse.json(newMandate, { status: 201 });
  } catch (error) {
    console.error('Error creating mandate:', error);
    return NextResponse.json({ error: 'Failed to create mandate' }, { status: 500 });
  }
}