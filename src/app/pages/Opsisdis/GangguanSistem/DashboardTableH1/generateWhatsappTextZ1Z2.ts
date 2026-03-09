// ✅ generateWhatsappTextMingguan.ts
// import moment from "moment";
import moment from "moment";

export function generateWhatsappTextZ1Z2(payload: any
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
    const tahun_lalu = date.getFullYear() - 1;
    const up3_zona1 = payload?.per_up3_zona1;
    const up3_zona2 = payload?.per_up3_zona2;
    const tanggal_berikutnya = payload?.tgl_berikutnya;
    
    const bulanan_tahunan = payload?.bulanan_ini;
    const bulan_tahun_lalu = bulanan_tahunan?.bulan_lalu;
    const bulan_tahun_ini = bulanan_tahunan?.bulan_ini;
    const tahun_max_ini = bulanan_tahunan?.total_tahun_ini_sd_sekarang;
    const tahun_max_lalu = bulanan_tahunan?.total_tahun_lalu_full;
    const ket_bulan = bulanan_tahunan?.ket_bulan;
    const ket_tahun = bulanan_tahunan?.ket_tahun;

    const pagiTT = payload?.bp_harian_dengan_tt?.pagi;
    const siangTT = payload?.bp_harian_dengan_tt?.siang;
    const malamTT = payload?.bp_harian_dengan_tt?.malam;

    const tertinggisiangTT = payload?.bpt_tahun?.siang;
    const tertinggimalamTT = payload?.bpt_tahun?.malam;
    // ✅ BARU: Hitung sum dari semua jumlah_gangguan
    let total_gangguan_berikutnya = 0;
    if (tanggal_berikutnya) {
        for (const key in tanggal_berikutnya) {
        total_gangguan_berikutnya += tanggal_berikutnya[key]?.jumlah_gangguan || 0;
        }
    }

    let text = `Rekap Kinerja gangguan penyulang Z1 & Z2 per ${hari} ${bulanMinggu} ${tahun}

Kali gangguan berikutnya ${bulanMinggu} ${tahun_lalu} : ${total_gangguan_berikutnya} kali
`;
    // let nomor_tgl = 1;
    for (const key in tanggal_berikutnya) {
        const pt = tanggal_berikutnya[key]?.tanggal;
        const st = tanggal_berikutnya[key]?.jumlah_gangguan;

        text += `${pt} : ${st}x 
`;
        // nomor_tgl++;
    }
text +=`
Kumulatif bulanan Allzone :
${bulanMinggu} ${tahun_lalu} total ${bulan_tahun_lalu}x ggn
${bulanMinggu} ${tahun} total ${bulan_tahun_ini}x ggn
Jumlah gangguan ${ket_bulan}

Kumulatif tahunan Allzone :
Jumlah gangguan ${tahun_lalu} total ${tahun_max_lalu} kali
Jumlah gangguan ${tahun} total ${tahun_max_ini} kali
Total gangguan ${ket_tahun}

====================
Rekap Kumulatif Zone 1
Unit / Realisasi 2024 / Realisasi 2025 / Status '24vs'25 / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`;

let nomor = 1;
    for (const key in up3_zona1) {
        const p = up3_zona1[key]?.realisasi_2024;
        const s = up3_zona1[key]?.realisasi_2025;
        const m = up3_zona1[key]?.keterangan_perubahan;
        const q = up3_zona1[key]?.realisasi_sd_sekarang;

        text += `${nomor}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} / ${q} / Belum Tercapai 
`;
        nomor++;
    }
text+=`
====================
Rekap Kumulatif Zone 2
Unit / Realisasi 2024 / Realisasi 2025 / Status '24vs'25 / Kali Target s.d ${hari} ${bulanMinggu} ${tahun} / Pencapaian
`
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
text += `
====================
Beban Puncak Harian Dengan Beban TT
*Pagi : ${pagiTT?.value} MW Pukul ${pagiTT?.waktu} WIB
*Siang : ${siangTT?.value} MW Pukul ${siangTT?.waktu} WIB
*Malam : ${malamTT?.value} MW Pukul ${malamTT?.waktu} WIB
-Tertinggi ${tertinggisiangTT?.tahun}, ${tertinggisiangTT?.hari} ${tertinggisiangTT?.tanggal} Siang Jam ${tertinggisiangTT?.jam} WIB : ${tertinggisiangTT?.value} MW, tercatat tertinggi ${tertinggisiangTT?.tanggal} ${tertinggisiangTT?.value} MW
-Tertinggi ${tertinggimalamTT?.tahun}, ${tertinggimalamTT?.hari} ${tertinggimalamTT?.tanggal} Malam Jam ${tertinggimalamTT?.jam} WIB : ${tertinggimalamTT?.value} MW, tercatat tertinggi ${tertinggimalamTT?.tanggal} ${tertinggimalamTT?.value} MW

*Terima Kasih*`;

    

    return text.trim();
}
