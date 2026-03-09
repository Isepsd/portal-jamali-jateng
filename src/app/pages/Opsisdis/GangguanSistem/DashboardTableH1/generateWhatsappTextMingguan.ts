// ✅ generateWhatsappTextMingguan.ts
// import moment from "moment";

export function generateWhatsappTextMingguan(payload: any
    // ,tanggal: string
) {
    if (!payload?.status) return "Data tidak tersedia";
    const pmt2025 = payload.gangguan_pmt_gi["2025"] || 0;
    const pmt2024 = payload.gangguan_pmt_gi["2024"] || 0;
    const menit_2025 = payload.status_padam_5_menit["2025"] || 0;
    const menit_2024 = payload.status_padam_5_menit["2024"] || 0;
    
    const rc_1_2025 = payload.rc_1x_tahun_ini_zona1["2025"] || 0;
    
    const total_zona_2_2025 = payload.total_zona2["2025"] || 0;
    const total_zona_2_2024 = payload.total_zona2["2024"] || 0;
    const rec_zona_2_2025 = payload.rec_zona2["2025"] || 0;
    const rec_zona_2_2024 = payload.rec_zona2["2024"] || 0;
    const menit_zona_2_2025 = payload.menit_zona2["2025"] || 0;
    const menit_zona_2_2024 = payload.menit_zona2["2024"] || 0;
    const rc_1_zona_2_2025 = payload.rc_1x_tahun_ini_zona2["2025"] || 0;
    
    const harian_total_zona_1_2025 = payload.harian_total_zona1["2025"] || 0;
    const harian_total_zona_1_2024 = payload.harian_total_zona1["2024"] || 0;
    const harian_pmt_zona_1_2025 = payload.harian_pmt_zona1["2025"] || 0;
    const harian_pmt_zona_1_2024 = payload.harian_pmt_zona1["2024"] || 0;
    const harian_menit_zona_1_2025 = payload.harian_menit_zona1["2025"] || 0;
    const harian_menit_zona_1_2024 = payload.harian_menit_zona1["2024"] || 0;
    const harian_rc_1_zona_1_2025 = payload.harian_rc_1x_tahun_ini_zona1["2025"] || 0;
    
    const harian_total_zona_2_2025 = payload.harian_total_zona2["2025"] || 0;
    const harian_total_zona_2_2024 = payload.harian_total_zona2["2024"] || 0;
    const harian_rec_zona_2_2025 = payload.harian_rec_zona2["2025"] || 0;
    const harian_rec_zona_2_2024 = payload.harian_rec_zona2["2024"] || 0;
    const harian_menit_zona_2_2025 = payload.harian_menit_zona2["2025"] || 0;
    const harian_menit_zona_2_2024 = payload.harian_menit_zona2["2024"] || 0;
    const harian_rc_1_zona_2_2025 = payload.harian_rc_1x_tahun_ini_zona2["2025"] || 0;
    
  // Format periode dari tanggal_input (contoh: 09 December 2025 → 8 - 14 Desember 2025)
    const tanggalInput = payload.tanggal_input || payload.periode || "2025-12-09";
    const date = new Date(tanggalInput);
    const hari = date.getDate();
    const tahun = date.getFullYear();
    const tahun_kemarin = date.getFullYear()-1;

    // Asumsi mingguan: Senin - Minggu, jadi minggu ini = Senin s/d Minggu
    const senin = new Date(date);
    senin.setDate(hari - ((date.getDay() + 6) % 7)); // Senin minggu ini
    const minggu = new Date(senin);
    minggu.setDate(senin.getDate() + 6);


    // const tglSenin = senin.getDate();
    // const tglMinggu = minggu.getDate();
    // const bulanMinggu = minggu.toLocaleString('id-ID', { month: 'long' });
    const bulanMinggu = date.toLocaleString('id-ID', { month: 'long' });

    // const periode = `${tglSenin} - ${tglMinggu} ${bulanMinggu} ${tahun}`;
    let text = `*REKAP GANGGUAN PENYULANG S.D ${hari} ${bulanMinggu} ${tahun} YoY (${tahun} VS ${tahun_kemarin})*
*Zona 1 - ${tahun} / ${tahun_kemarin}*
Total :`; 
// text += zona_1_2025; text += ` / `; text += zona_1_2024;

text += `
PMT : ${pmt2025} / ${pmt2024}
<5 MNT : ${menit_2025} / ${menit_2024}
Reclose Sukses : 4 / 5
RC 1X Tahun ${tahun} Z1  : ${rc_1_2025}x

*Zona 2 - ${tahun} / ${tahun_kemarin}*
Total : ${total_zona_2_2025} / ${total_zona_2_2024}
REC : ${rec_zona_2_2025} / ${rec_zona_2_2024}
<5 MNT : ${menit_zona_2_2025} / ${menit_zona_2_2024}
Reclose Sukses : 167 / 92
RC 1X Tahun ${tahun} Z2 : ${rc_1_zona_2_2025}x

*REKAP GGN HARIAN ${hari} ${bulanMinggu} YoY (${tahun} VS ${tahun_kemarin})*
*Zona 1 - ${tahun} / ${tahun_kemarin}*
Total : ${harian_total_zona_1_2025} / ${harian_total_zona_1_2024}
PMT : ${harian_pmt_zona_1_2025} / ${harian_pmt_zona_1_2024}
<5 MNT : ${harian_menit_zona_1_2025} / ${harian_menit_zona_1_2024}
Reclose Sukses : 0 / 0
RC 1X Tahun ${tahun} Z1 : ${harian_rc_1_zona_1_2025}x

*Zona 2 - ${tahun} / ${tahun_kemarin}*
Total : ${harian_total_zona_2_2025} / ${harian_total_zona_2_2024}
REC : ${harian_rec_zona_2_2025} / ${harian_rec_zona_2_2024}
<5 MNT : ${harian_menit_zona_2_2025} / ${harian_menit_zona_2_2024}
Reclose Sukses : 0 / 0
RC 1X Tahun ${tahun} Z2 : ${harian_rc_1_zona_2_2025}x`;

    

    return text.trim();
}
