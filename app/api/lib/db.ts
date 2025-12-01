import fs from 'fs/promises';
import path from 'path';

export interface Mandate {
  mandateId: string;
  status: 'active' | 'cancelled';
  bankSortCode: string;
  bankAccountNumber: string;
}

export interface Database {
  mandate: Mandate;
}

const dbPath = path.join(process.cwd(), 'app', 'api', 'db.json');

export async function readDb(): Promise<Database> {
  const fileContent = await fs.readFile(dbPath, 'utf-8');
  return JSON.parse(fileContent);
}

export async function writeDb(data: Database): Promise<void>  {
  const jsonContent = JSON.stringify(data, null, 2);
  await fs.writeFile(dbPath, jsonContent, 'utf-8');
}