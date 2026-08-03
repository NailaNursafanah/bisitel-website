import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  const envInfo = {
    db_host: process.env.DB_HOST || 'KOSONG',
    db_host_length: (process.env.DB_HOST || '').length,
    db_port: process.env.DB_PORT || 'KOSONG',
  };

  try {
    const [rows] = await pool.query('SELECT 1 AS test');
    return NextResponse.json({
      status: 'KONEKSI BERHASIL',
      env: envInfo,
      result: rows,
    });
  } catch (err: any) {
    return NextResponse.json({
      status: 'KONEKSI GAGAL',
      env: envInfo,
      error_message: err.message,
      error_code: err.code,
    });
  }
}