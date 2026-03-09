import moment from "moment";
import "moment/locale/id";

export const generateWhatsappText = (data: any, tanggalSubmit: string) => {
    const hari = moment(tanggalSubmit).format("dddd, DD MMMM YYYY");

    const pagiTT = data?.bp_harian_dengan_tt?.pagi;
    const siangTT = data?.bp_harian_dengan_tt?.siang;
    const malamTT = data?.bp_harian_dengan_tt?.malam;

    const pagiTanpa = data?.bp_harian_tanpa_tt?.pagi;
    const siangTanpa = data?.bp_harian_tanpa_tt?.siang;
    const malamTanpa = data?.bp_harian_tanpa_tt?.malam;

    const up3 = data?.bp_per_up3;
    const bptBulan = data?.bpt_bulan;
    const bptTahun = data?.bpt_tahun;
    const bptVsBph = data?.bpt_vs_bph;
    const vmax = data?.v_trafogi_max;
    const vmin = data?.v_trafogi_min;

    let text = `
*INFORMASI SISTEM UP2D JATENG*
*${hari}*

*Beban Puncak Harian Dengan Beban TT*
*Pagi : ${pagiTT?.value} MW Pukul ${pagiTT?.waktu} WIB
*Siang : ${siangTT?.value} MW Pukul ${siangTT?.waktu} WIB
*Malam : ${malamTT?.value} MW Pukul ${malamTT?.waktu} WIB

*Beban Puncak Harian Tanpa Beban TT* 
*Pagi : ${pagiTanpa?.value} MW Pukul ${pagiTanpa?.waktu} WIB
*Siang : ${siangTanpa?.value} MW Pukul ${siangTanpa?.waktu} WIB
*Malam : ${malamTanpa?.value} MW Pukul ${malamTanpa?.waktu} WIB

*Beban Puncak Per UP3*
UP3 : Pagi, Jam / Siang, Jam / Malam, Jam
`;

    // ✅ Loop UP3
    let nomor = 1;
    for (const key in up3) {
        const p = up3[key]?.pagi;
        const s = up3[key]?.siang;
        const m = up3[key]?.malam;

        text += `${nomor}. ${key.toUpperCase()} : ${p?.value} MW (${p?.waktu} WIB) / ${s?.value} MW (${s?.waktu} WIB) / ${m?.value} MW (${m?.waktu} WIB)
`;
        nomor++;
    }

    // ✅ BPT Bulan
    text += `
*Beban Puncak Tertinggi Bulan* ${moment(tanggalSubmit).format("MMMM YYYY")}
*Siang : ${moment(bptBulan?.siang?.tanggal).format("DD-MM-YYYY")}, Pukul ${bptBulan?.siang?.waktu} WIB : ${bptBulan?.siang?.value} MW
*Malam : ${moment(bptBulan?.malam?.tanggal).format("DD-MM-YYYY")}, Pukul ${bptBulan?.malam?.waktu} WIB : ${bptBulan?.malam?.value} MW
`;

    // ✅ Tahunan Siang & Malam
    text += `
*Beban Puncak Tertinggi Tahunan dengan TT*
*Siang :
`;
    bptTahun?.siang?.forEach((item: any) => {
        text += `  ${item.hari}, ${item.tanggal}, Pukul ${item.jam} WIB : ${item.value} MW
`;
    });

    text += `
*Malam :
`;
    bptTahun?.malam?.forEach((item: any) => {
        text += `  ${item.hari}, ${item.tanggal}, Pukul ${item.jam} WIB : ${item.value} MW
`;
    });

    // ✅ Perbandingan
    text += `
*Perbandingan BP Tertinggi vs BP Harian*
*Siang :
`;
    bptVsBph?.siang?.forEach((item: any) => {
        text += `   ${item.keterangan}\n`;
    });

    text += `
*Malam :
`;
    bptVsBph?.malam?.forEach((item: any) => {
        text += `   ${item.keterangan}\n`;
    });

    // ✅ Tegangan
    text += `
*Realisasi Tegangan 20kV*
*Tertinggi : ${vmax?.value} GI ${vmax?.gardu_induk} ${vmax?.trafo}
*Terendah : ${vmin?.value} GI ${vmin?.gardu_induk} ${vmin?.trafo}

Terima Kasih
DCC BANTEN
🙏🏻🙏🏻⛑️⛑️
`;

    return text;
};
