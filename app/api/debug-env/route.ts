import { NextResponse } from 'next/server';

export async function GET() {
  const host = process.env.DB_HOST || 'KOSONG';
  return NextResponse.json({
    db_host: host,
    db_host_length: host.length,
    db_port: process.env.DB_PORT || 'KOSONG',
    db_user: process.env.DB_USER || 'KOSONG',
    db_name: process.env.DB_NAME || 'KOSONG',
    db_ssl: process.env.DB_SSL || 'KOSONG',
  });
}