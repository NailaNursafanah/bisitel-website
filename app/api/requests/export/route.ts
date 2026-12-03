import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';

const STATUS_LIST = ['Pending', 'Scheduled', 'Completed', 'Tidak Finish'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TZ = 'Asia/Jakarta';

const LOGO_FILE = 'images/image2.png';
const NAMA_DEVELOPER = 'Naila Nursafanah';

const KOLOM = {
  mulai: ['tanggal_mulai', 'timeline_mulai', 'start_date', 'tgl_mulai'],
  selesai: ['tanggal_selesai', 'timeline_selesai', 'end_date', 'tgl_selesai', 'deadline'],
  catatan: ['catatan', 'catatan_admin'],
};

const ambil = (r: any, keys: string[]) => {
  const k = keys.find((key) => r[key] !== null && r[key] !== undefined && r[key] !== '');
  return k ? r[k] : null;
};

function toDate(value: unknown) {
  if (!value) return null;
  const d = new Date(value as string);
  return isNaN(d.getTime()) ? null : d;
}

function fmtDate(value: unknown) {
  const d = toDate(value);
  return d ? d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: TZ }) : '-';
}

function fmtJam(value: unknown) {
  const d = toDate(value);
  if (!d) return '-';
  const jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ });
  return `${jam.replace(':', '.')} WIB`;
}

// Samakan bentuk data dengan tabel Kelola Project
function mapRow(r: any, i: number) {
  return {
    no: i + 1,
    nama: String(r.nama ?? '-'),
    email: String(r.email ?? '-'),
    tanggal: fmtDate(r.created_at),
    jam: fmtJam(r.created_at),
    jenis: String(r.jenis_project ?? '-'),
    mulai: fmtDate(ambil(r, KOLOM.mulai)),
    selesai: fmtDate(ambil(r, KOLOM.selesai)),
    catatan: String(ambil(r, KOLOM.catatan) ?? '-'),
    status: String(r.status ?? '-'),
  };
}

function loadLogo() {
  try {
    const file = fs.readFileSync(path.join(process.cwd(), 'public', LOGO_FILE));
    const isPng = file.length > 24 && file.toString('hex', 0, 4) === '89504e47';
    const ext: 'png' | 'jpeg' = isPng ? 'png' : 'jpeg';
    return {
      base64: `data:image/${ext};base64,${file.toString('base64')}`,
      ext,
      // rasio lebar : tinggi (dibaca dari header PNG)
      ratio: isPng ? file.readUInt32BE(16) / file.readUInt32BE(20) : 1,
    };
  } catch {
    console.warn(`Logo tidak ditemukan: public/${LOGO_FILE}`);
    return null;
  }
}

type RGB = [number, number, number];
const NAVY: RGB = [12, 30, 62];
const BLACK: RGB = [20, 20, 20];
const GRAY: RGB = [100, 116, 139];

const hex = (c: RGB) => 'FF' + c.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const status = sp.get('status') || 'Semua';
    const dari = sp.get('dari') || '';
    const sampai = sp.get('sampai') || '';
    const format = sp.get('format') === 'xlsx' ? 'xlsx' : 'pdf';

    const where: string[] = [];
    const params: string[] = [];

    if (STATUS_LIST.includes(status)) {
      where.push('status = ?');
      params.push(status);
    }
    if (DATE_RE.test(dari)) {
      where.push('DATE(created_at) >= ?');
      params.push(dari);
    }
    if (DATE_RE.test(sampai)) {
      where.push('DATE(created_at) <= ?');
      params.push(sampai);
    }

    // Tabel & urutan harus sama dengan API halaman Kelola Project
    const [rows]: any = await pool.query(
      `SELECT * FROM requests ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC`,
      params
    );

    if (!rows.length) {
      return NextResponse.json({ message: 'Tidak ada data pada filter yang dipilih' }, { status: 404 });
    }

    // Cek di terminal kalau ada kolom yang masih "-"
    console.log('Kolom tabel:', Object.keys(rows[0]).join(', '));

    const data: ReturnType<typeof mapRow>[] = rows.map(mapRow);
    const now = new Date();
    const stamp = now.toLocaleDateString('en-CA', { timeZone: TZ }).replace(/-/g, '');
    const periode =
      dari || sampai
        ? `${dari ? fmtDate(dari) : 'Awal'} s/d ${sampai ? fmtDate(sampai) : 'Sekarang'}`
        : 'Semua periode';
    const statusLabel = STATUS_LIST.includes(status) ? status : 'Semua status';
    const dicetak = `${fmtDate(now)}, ${fmtJam(now)}`;
    const logo = loadLogo();

    // ===== EXCEL (.xlsx) =====
    if (format === 'xlsx') {
      const wb = new ExcelJS.Workbook();
      wb.creator = 'BISITEL';
      wb.created = now;
      const ws = wb.addWorksheet('Kelola Project', {
        views: [{ state: 'frozen', ySplit: 5, showGridLines: false }],
        pageSetup: { orientation: 'landscape', paperSize: 9, fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
      });

      [10, 22, 28, 18, 13, 18, 17, 17, 36, 16].forEach((w, i) => { ws.getColumn(i + 1).width = w; });

      if (logo) {
        const id = wb.addImage({ base64: logo.base64, extension: logo.ext });
        const scale = Math.min(60 / logo.ratio, 52);
        ws.addImage(id, { tl: { col: 0.1, row: 0.15 }, ext: { width: scale * logo.ratio, height: scale } });
      }

      const judul = (row: number, text: string, size: number, bold: boolean, color: RGB) => {
        ws.mergeCells(`B${row}:J${row}`);
        const c = ws.getCell(`B${row}`);
        c.value = text;
        c.font = { name: 'Calibri', size, bold, color: { argb: hex(color) } };
        c.alignment = { vertical: 'middle' };
      };
      judul(1, 'PT BIRUNI KREASI TEKNOLOGI', 18, true, NAVY);
      judul(2, 'Laporan Project Request', 12, true, NAVY);
      judul(3, `Periode: ${periode}  |  Status: ${statusLabel}  |  Total: ${data.length} data  |  Dicetak: ${dicetak}`, 10, false, GRAY);
      ws.getRow(1).height = 28;
      ws.getRow(2).height = 20;

      const headRow = ws.getRow(5);
      headRow.values = ['No', 'Nama', 'Email', 'Tanggal Request', 'Jam', 'Jenis Project', 'Timeline Mulai', 'Timeline Selesai', 'Catatan', 'Status'];
      headRow.height = 26;
      const garis = { style: 'thin' as const, color: { argb: 'FF000000' } };
      const border = { top: garis, bottom: garis, left: garis, right: garis };
      headRow.eachCell((c) => {
        c.font = { name: 'Calibri', bold: true, size: 11 };
        c.alignment = { vertical: 'middle', horizontal: 'center' };
        c.border = border;
      });

      data.forEach((d) => {
        const row = ws.addRow([d.no, d.nama, d.email, d.tanggal, d.jam, d.jenis, d.mulai, d.selesai, d.catatan, d.status]);
        row.eachCell((c, col) => {
          c.font = { name: 'Calibri', size: 10.5 };
          c.alignment = { vertical: 'middle', horizontal: [2, 3].includes(col) ? 'left' : 'center', wrapText: true };
          c.border = border;
        });
      });

      ws.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5 + data.length, column: 10 } };

      const out = await wb.xlsx.writeBuffer();
      return new Response(out as unknown as BodyInit, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="Laporan-Project-Request-${stamp}.xlsx"`,
        },
      });
    }

    // ===== PDF =====
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const M = 40;

    const text = (t: string, x: number, y: number, size: number, color: RGB, bold = false, align: 'left' | 'center' | 'right' = 'left') => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(size);
      doc.setTextColor(...color);
      doc.text(t, x, y, { align });
    };

    // --- Kop: logo + nama perusahaan (di tengah) ---
    const NAMA_PT = 'PT BIRUNI KREASI TEKNOLOGI';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    const namaW = doc.getTextWidth(NAMA_PT);
    const logoH = logo ? Math.min(58, 120 / logo.ratio) : 0;
    const logoW = logo ? logoH * logo.ratio : 0;
    const jarak = logo ? 16 : 0;
    const kopX = (pageW - (logoW + jarak + namaW)) / 2;
    if (logo) {
      doc.addImage(logo.base64, logo.ext.toUpperCase(), kopX, 28 + (58 - logoH) / 2, logoW, logoH);
    }
    doc.setTextColor(...NAVY);
    doc.text(NAMA_PT, kopX + logoW + jarak, 57, { baseline: 'middle' });

    // --- Garis hitam ---
    doc.setFillColor(20, 20, 20);
    doc.rect(M, 98, pageW - M * 2, 2.5, 'F');

    // --- Judul & info laporan (di tengah, bawah garis) ---
    text('LAPORAN PROJECT REQUEST', pageW / 2, 128, 15, NAVY, true, 'center');

    // Info 2 kolom: kiri (Periode, Status), kanan (Total Data, Dicetak)
    const info = (label: string, value: string, x: number, y: number) => {
      text(label, x, y, 10, BLACK);
      text(`: ${value}`, x + 68, y, 10, BLACK);
    };
    const kanan = pageW - M - 210;
    info('Periode', periode, M, 154);
    info('Status', statusLabel, M, 171);
    info('Total Data', `${data.length} data`, kanan, 154);
    info('Dicetak', dicetak, kanan, 171);

    // --- Tabel hitam putih (gaya agenda) ---
    autoTable(doc, {
      startY: 186,
      margin: { left: M, right: M, top: 36, bottom: 42 },
      theme: 'grid',
      rowPageBreak: 'avoid',
      head: [['NO', 'NAMA', 'EMAIL', 'TANGGAL REQUEST', 'JENIS PROJECT', 'TIMELINE', 'CATATAN', 'STATUS']],
      body: data.map((d) => [
        d.no, d.nama, d.email, `${d.tanggal}\n${d.jam}`, d.jenis,
        `${d.mulai}\ns/d ${d.selesai}`, d.catatan, d.status,
      ]),
      styles: {
        font: 'helvetica',
        fontSize: 9,
        cellPadding: { top: 7, bottom: 7, left: 6, right: 6 },
        textColor: [0, 0, 0],
        fillColor: [255, 255, 255],
        valign: 'middle',
        overflow: 'linebreak',
        lineColor: [0, 0, 0],
        lineWidth: 0.6,
      },
      headStyles: { fontStyle: 'bold', fontSize: 8.5, halign: 'center' },
      columnStyles: {
        0: { cellWidth: 32, halign: 'center' },
        1: { cellWidth: 90 },
        2: { cellWidth: 128 },
        3: { cellWidth: 100, halign: 'center' },
        4: { cellWidth: 82, halign: 'center' },
        5: { cellWidth: 92, halign: 'center' },
        6: { cellWidth: 'auto', halign: 'center' },
        7: { cellWidth: 74, halign: 'center' },
      },
    });

    // --- Tanda tangan developer (kanan bawah) ---
    const SIGN_H = 110;
    let y = (doc as any).lastAutoTable.finalY + 28;
    if (y + SIGN_H > pageH - 36) {
      doc.addPage();
      y = 50;
    }
    const signW = 180;
    const signX = pageW - M - signW;
    const signMid = signX + signW / 2;

    text('Developer,', signMid, y, 10, BLACK, false, 'center');
    text(NAMA_DEVELOPER, signMid, y + 85, 10, BLACK, true, 'center');
    // Garis bawah selebar tulisan nama (diukur setelah font nama dipasang oleh text())
    const garisW = doc.getTextWidth(NAMA_DEVELOPER);
    doc.setDrawColor(...BLACK);
    doc.setLineWidth(0.8);
    doc.line(signMid - garisW / 2, y + 87.5, signMid + garisW / 2, y + 87.5);
    text('Developer', signMid, y + 99, 10, BLACK, false, 'center');

    // --- Footer & nomor halaman ---
    const total = doc.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.7);
      doc.line(M, pageH - 30, pageW - M, pageH - 30);
      text('PT Biruni Kreasi Teknologi (BISITEL)', M, pageH - 16, 8, GRAY);
      text(`Halaman ${i} / ${total}`, pageW - M, pageH - 16, 8, GRAY, false, 'right');
    }

    const buf = doc.output('arraybuffer');
    return new Response(buf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Laporan-Project-Request-${stamp}.pdf"`,
      },
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ message: err.message || 'Gagal export laporan' }, { status: 500 });
  }
}