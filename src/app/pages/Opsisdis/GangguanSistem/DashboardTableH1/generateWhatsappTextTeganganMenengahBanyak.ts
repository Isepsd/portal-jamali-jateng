// ✅ generateWhatsappTextMingguan.ts
import moment from "moment";

export function generateWhatsappTextTeganganMenengahBanyak(payload: any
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
    const up3_tahun = payload?.up3_rangking_tahun;
    const ulp_tahun = payload?.ulp_rangking_tahun;
    const up3_hari = payload?.up3_rangking_hari;
    const ulp_hari = payload?.ulp_rangking_hari;

    let text = `*GANGGUAN PENYULANG TEGANGAN MENENGAH TERBANYAK TANGGAL ${hari} ${bulanMinggu} ${tahun}
~Rekap Pkl 00:00 s.d 23:59 WIB*

UP3 / Jml Ggn Permanen / Jml Ggn temporer (<5 MNT / AR)

*RANKING PER UP3*
`;
let nomor = 1;
    for (const key in up3_hari) {
        const p = up3_hari[key]?.permanen;
        const s = up3_hari[key]?.temporer;
        const m = up3_hari[key]?.menit_lima;
        const q = up3_hari[key]?.nama_up3;

        text += `${nomor}. ${q} : ${p}  / ${s}  / ( ${m} / 0 )
`;
        nomor++;
    }
text+=`
ULP / Jml Ggn Permanen / Jml Ggn temporer (<5 MNT / AR)

*RANKING PER ULP*
`;
let nomor_ulp = 1;
    for (const key in ulp_hari) {
        const p = ulp_hari[key]?.permanen;
        const s = ulp_hari[key]?.temporer;
        const m = ulp_hari[key]?.menit_lima;
        const q = ulp_hari[key]?.nama_ulp;

        text += `${nomor_ulp}. ${q} : ${p}  / ${s}  / ( ${m} / 0 )
`;
        nomor_ulp++;
    }

let total_permanen_ulp_hari = 0;
    if (ulp_hari) {
        for (const key in ulp_hari) {
        total_permanen_ulp_hari += ulp_hari[key]?.permanen || 0;
        }
    } 
let total_temporer_ulp_hari = 0;
    if (ulp_hari) {
        for (const key in ulp_hari) {
        total_temporer_ulp_hari += ulp_hari[key]?.temporer || 0;
        }
    }
let total_menit_lima_ulp_hari = 0;
    if (ulp_hari) {
        for (const key in ulp_hari) {
        total_menit_lima_ulp_hari += ulp_hari[key]?.menit_lima || 0;
        }
    }    
text += `
 TOTAL UID BANTEN HARIAN / ${total_permanen_ulp_hari} / ${total_temporer_ulp_hari} (${total_menit_lima_ulp_hari} / 0)
====================
Kumulatif Tahunan

UP3 / Jml Ggn Permanen / Jml Ggn temporer (<5 MNT / AR)
`;
let nomor_up3 = 1;
    for (const key in up3_tahun) {
        const p = up3_tahun[key]?.permanen;
        const s = up3_tahun[key]?.temporer;
        const m = up3_tahun[key]?.menit_lima;
        const q = up3_tahun[key]?.nama_up3;

        text += `${nomor_up3}. ${q} : ${p}  / ${s}  / ( ${m} / 0 )
`;
        nomor_up3++;
    }
text+=`
ULP / Jml Ggn Permanen / Jml Ggn temporer (<5 MNT / AR)
`;
let nomor_ulp_tahun = 1;
    for (const key in ulp_tahun) {
        const p = ulp_tahun[key]?.permanen;
        const s = ulp_tahun[key]?.temporer;
        const m = ulp_tahun[key]?.menit_lima;
        const q = ulp_tahun[key]?.nama_ulp;

        text += `${nomor_ulp_tahun}. ${q} : ${p}  / ${s}  / ( ${m} / 0 )
`;
        nomor_ulp_tahun++;
    }
let total_permanen_ulp_tahun = 0;
    if (ulp_tahun) {
        for (const key in ulp_tahun) {
        total_permanen_ulp_tahun += ulp_tahun[key]?.permanen || 0;
        }
    } 
let total_temporer_ulp_tahun = 0;
    if (ulp_tahun) {
        for (const key in ulp_tahun) {
        total_temporer_ulp_tahun += ulp_tahun[key]?.temporer || 0;
        }
    }
let total_menit_lima_ulp_tahun = 0;
    if (ulp_tahun) {
        for (const key in ulp_tahun) {
        total_menit_lima_ulp_tahun += ulp_tahun[key]?.menit_lima || 0;
        }
    }           
text+=`
AKUMULASI TAHUNAN UID : ${total_permanen_ulp_tahun} / ${total_temporer_ulp_tahun} (${total_menit_lima_ulp_tahun} / 318)`;

    

    return text.trim();
}
