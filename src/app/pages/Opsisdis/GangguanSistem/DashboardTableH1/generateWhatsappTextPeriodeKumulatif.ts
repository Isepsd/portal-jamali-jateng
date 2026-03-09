// ✅ generateWhatsappTextMingguan.ts
import moment from "moment";

export function generateWhatsappTextPeriodeKumulatif(payload: any
    ,tanggal: string
) {
    // if (!payload?.status) return "Data tidak tersedia";
    // const tanggalInput = payload.tanggal_input || payload.periode || "2025-12-09";
    // const tanggalInput = moment(tanggal).subtract(1, 'days').format("YYYY-MM-DD");
    const tanggalInput = moment(tanggal).format("YYYY-MM-DD");
    const date = new Date(tanggalInput);
    const hari = date.getDate();
    const senin = new Date(date);
    senin.setDate(hari - ((date.getDay() + 6) % 7)); // Senin minggu ini
    const minggu = new Date(senin);
    minggu.setDate(senin.getDate() + 6);
    const bulanMinggu = minggu.toLocaleString('id-ID', { month: 'long' });
    const tahun = date.getFullYear();
    const up3 = payload?.bp_per_up3_singk;
    const up3_zona1 = payload?.per_up3_zona1;
    const up3_zona2 = payload?.per_up3_zona2;
    const up3_temporer = payload?.per_up3_temporer;
    let text = `*Kinerja Gangguan Penyulang Periode Kumulatif s.d ${hari} ${bulanMinggu} ${tahun}*

*1. Gangguan Permanen All Zone*
Unit / Realisasi 2024 / Realisasi 2025 / Status '24vs'25 / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`;
let nomor = 1;
    for (const key in up3) {
        const p = up3[key]?.realisasi_2024;
        const s = up3[key]?.realisasi_2025;
        const m = up3[key]?.keterangan_perubahan;
        const q = up3[key]?.realisasi_sd_sekarang;

        text += `${nomor}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} / ${q} / Belum Tercapai 
`;
        nomor++;
    }
text += `
*2. Gangguan Permanen Zona 1*
Unit / Realisasi 2024 / Realisasi 2025 / Status '24vs'25 / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`;
let nomor_zona1 = 1;
    for (const key in up3_zona1) {
        const p = up3_zona1[key]?.realisasi_2024;
        const s = up3_zona1[key]?.realisasi_2025;
        const m = up3_zona1[key]?.keterangan_perubahan;
        const q = up3_zona1[key]?.realisasi_sd_sekarang;

        text += `${nomor_zona1}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} / ${q} / Belum Tercapai 
`;
        nomor_zona1++;
    }
text += `
*3. Gangguan Permanen Zona 2*
Unit / Realisasi 2024 / Realisasi 2025 / Status '24vs'25 / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`;
let nomor_zona2 = 1;
    for (const key in up3_zona2) {
        const p = up3_zona2[key]?.realisasi_2024;
        const s = up3_zona2[key]?.realisasi_2025;
        const m = up3_zona2[key]?.keterangan_perubahan;
        const q = up3_zona2[key]?.realisasi_sd_sekarang;

        text += `${nomor_zona2}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} / ${q} / Belum Tercapai 
`;
        nomor_zona2++;
    }

text+=`
*4. Gangguan Temporer*
UP3 / Realisasi 2025 (<5 MNT/AR) / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`;
let nomor_temporer = 1;
    for (const key in up3_temporer) {
        const p = up3_temporer[key]?.realisasi_2024;
        const s = up3_temporer[key]?.realisasi_2025;
        const m = up3_temporer[key]?.keterangan_perubahan;
        const q = up3_temporer[key]?.realisasi_sd_sekarang;

        text += `${nomor_temporer}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} / ${q} / Belum Tercapai 
`;
        nomor_temporer++;
    }
text+=`
*5. Rekap Jumlah GTJ GGN Permanen*
Unit/Z1 Harian/Z1 Kom Bulan/Z1 Kom Tahun/Z2 Harian/Z2 Kom Bulan/Z2 Kom Tahun
1. BTS / 0 / 0 / 0 / 0 / 0 / 0
2. BTU / 0 / 0 / 0 / 0 / 0 / 0
3. CKL / 0 / 0 / 0 / 0 / 0 / 0
4. CKP / 0 / 0 / 0 / 0 / 0 / 0
5. SRP / 0 / 0 / 0 / 0 / 0 / 0
6. TLN / 0 / 0 / 0 / 0 / 0 / 0
 UID BANTEN / 0 / 0 / 0 / 0 / 0 / 0

*6. Rekap Jumlah GTJ GGN Temporer*
Unit/Z1 Harian/Z1 Kom Bulan/Z1 Kom Tahun/Z2 Harian/Z2 Kom Bulan/Z2 Kom Tahun
1. BTS / 0 / 0 / 0 / 0 / 0 / 1
2. BTU / 0 / 0 / 0 / 0 / 0 / 0
3. CKL / 0 / 0 / 0 / 0 / 0 / 0
4. CKP / 0 / 0 / 0 / 0 / 0 / 0
5. SRP / 0 / 0 / 0 / 0 / 0 / 1
6. TLN / 0 / 0 / 1 / 0 / 0 / 2
 UID BANTEN / 0 / 0 / 1 / 0 / 0 / 4

*Terima Kasih*`;

    

    return text.trim();
}
