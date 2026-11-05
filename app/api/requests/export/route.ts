import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import ExcelJS from 'exceljs';

export const runtime = 'nodejs';

const STATUS_LIST = ['Pending', 'Scheduled', 'Completed'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function fmtDate(value: unknown) {
  if (!value) return '-';
  const d = new Date(value as string);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtJadwal(r: any) {
  if (!r.tanggal) return 'Belum dijadwalkan';
  const jam = r.jam ? `, ${String(r.jam).slice(0, 5).replace(':', '.')} WIB` : '';
  return `${fmtDate(r.tanggal)}${jam}`;
}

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

    const [rows]: any = await pool.query(
      `SELECT * FROM requests ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC`,
      params
    );

    if (!rows.length) {
      return NextResponse.json({ message: 'Tidak ada data pada filter yang dipilih' }, { status: 404 });
    }

    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;

    // ===== EXCEL (.xlsx) =====
    if (format === 'xlsx') {
      const wb = new ExcelJS.Workbook();
      wb.creator = 'BISITEL';
      wb.created = now;
      const ws = wb.addWorksheet('Project Request', { views: [{ state: 'frozen', ySplit: 4 }] });

      const widths = [6, 22, 28, 16, 16, 16, 48, 10, 12, 24, 32, 16];
      widths.forEach((w, i) => { ws.getColumn(i + 1).width = w; });

      const periodeText =
        dari || sampai
          ? `${dari ? fmtDate(dari) : 'Awal'} s/d ${sampai ? fmtDate(sampai) : 'Sekarang'}`
          : 'Semua periode';

      ws.mergeCells('A1:L1');
      ws.getCell('A1').value = 'Laporan Project Request';
      ws.getCell('A1').font = { name: 'Calibri', size: 16, bold: true, color: { argb: 'FF0C1E3E' } };
      ws.mergeCells('A2:L2');
      ws.getCell('A2').value = `PT Biruni Kreasi Teknologi (BISITEL)  |  Periode: ${periodeText}  |  Status: ${STATUS_LIST.includes(status) ? status : 'Semua status'}  |  Total: ${rows.length} data  |  Dicetak: ${fmtDate(now)}`;
      ws.getCell('A2').font = { name: 'Calibri', size: 10, color: { argb: 'FF64748B' } };
      ws.getRow(1).height = 26;

      const headRow = ws.getRow(4);
      headRow.values = ['No', 'Nama', 'Email', 'No. Telepon', 'Jenis Project', 'Timeline', 'Deskripsi', 'Meeting', 'Status', 'Jadwal Meeting', 'Catatan Admin', 'Tanggal Request'];
      headRow.height = 24;
      headRow.eachCell((c) => {
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF16305C' } };
        c.font = { name: 'Calibri', bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
        c.alignment = { vertical: 'middle', horizontal: 'left' };
      });

      const statusColor: Record<string, string> = {
        Pending: 'FFB45309',
        Scheduled: 'FF1D4ED8',
        Completed: 'FF15803D',
      };
      const border = { style: 'thin' as const, color: { argb: 'FFE2E8F0' } };

      rows.forEach((r: any, i: number) => {
        const row = ws.addRow([
          i + 1, r.nama, r.email, String(r.no_telp ?? ''), r.jenis_project, r.perusahaan || '-', r.deskripsi,
          r.meeting, r.status, fmtJadwal(r), r.catatan_admin || '-', fmtDate(r.created_at),
        ]);
        row.eachCell((c) => {
          c.font = { name: 'Calibri', size: 10.5, color: { argb: 'FF334155' } };
          c.alignment = { vertical: 'top', wrapText: true };
          c.border = { top: border, bottom: border, left: border, right: border };
          if (i % 2 === 1) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
        });
        row.getCell(1).alignment = { vertical: 'top', horizontal: 'center' };
        row.getCell(9).font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: statusColor[r.status] || 'FF334155' } };
      });

      ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4, column: 12 } };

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

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(12, 30, 62);
    doc.text('Laporan Project Request', 28, 38);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('PT Biruni Kreasi Teknologi (BISITEL)', 28, 53);

    const periode =
      dari || sampai
        ? `${dari ? fmtDate(dari) : 'Awal'} s/d ${sampai ? fmtDate(sampai) : 'Sekarang'}`
        : 'Semua periode';
    const statusLabel = STATUS_LIST.includes(status) ? status : 'Semua status';
    doc.text(`Periode: ${periode}   |   Status: ${statusLabel}   |   Total: ${rows.length} data`, 28, 67);
    doc.text(`Dicetak: ${fmtDate(now)}`, pageW - 28, 38, { align: 'right' });

    autoTable(doc, {
      startY: 80,
      margin: { left: 28, right: 28, bottom: 36 },
      head: [['No', 'Nama', 'Email', 'No. Telepon', 'Jenis Project', 'Timeline', 'Deskripsi', 'Meeting', 'Status', 'Jadwal Meeting', 'Diajukan']],
      body: rows.map((r: any, i: number) => [
        i + 1, r.nama, r.email, r.no_telp, r.jenis_project, r.perusahaan || '-', r.deskripsi,
        r.meeting, r.status, fmtJadwal(r), fmtDate(r.created_at),
      ]),
      styles: { fontSize: 7.5, cellPadding: 4, textColor: [51, 65, 85], valign: 'top', overflow: 'linebreak' },
      headStyles: { fillColor: [22, 48, 92], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 22 },
        1: { cellWidth: 62 },
        2: { cellWidth: 84 },
        3: { cellWidth: 58 },
        4: { cellWidth: 50 },
        5: { cellWidth: 46 },
        6: { cellWidth: 'auto' },
        7: { cellWidth: 38 },
        8: { cellWidth: 46 },
        9: { cellWidth: 70 },
        10: { cellWidth: 54 },
      },
    });

    const total = doc.getNumberOfPages();
    const pageH = doc.internal.pageSize.getHeight();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(`Halaman ${i} / ${total}`, pageW - 28, pageH - 18, { align: 'right' });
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