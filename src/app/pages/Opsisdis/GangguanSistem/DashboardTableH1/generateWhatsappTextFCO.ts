// ✅ generateWhatsappTextMingguan.ts
// import moment from "moment";

export function generateWhatsappTextFCO(payload: any
    // ,tanggal: string
) {
    if (!payload?.status) return "Data tidak tersedia";
    const tanggalInput = payload.tanggal_input || payload.periode || "2025-12-09";
    const date = new Date(tanggalInput);
    const hari = date.getDate();
    const senin = new Date(date);
    senin.setDate(hari - ((date.getDay() + 6) % 7)); // Senin minggu ini
    const minggu = new Date(senin);
    minggu.setDate(senin.getDate() + 6);
    const bulanMinggu = minggu.toLocaleString('id-ID', { month: 'long' });
    const tahun = date.getFullYear();
    
    let text = `*Gangguan FCO s.d ${hari} ${bulanMinggu} ${tahun}*
Total : Rekap Harian / Rekap Tahunan
FCO Aftak : 0 / 169
FCO Gardu : 0 / 151
Fuse TM Gardu : 0 / 17`;

    

    return text.trim();
}
