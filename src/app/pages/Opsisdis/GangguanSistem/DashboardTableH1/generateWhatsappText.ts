// import moment from "moment";
import "moment/locale/id";

export const generateWhatsappText = (
    data: any
    // tanggalSubmit: string
) => {

    // const hari = moment(tanggalSubmit).format("dddd, DD MMMM YYYY");

    // const all_zoneTT = data?.bp_harian_dengan_tt?.all_zone;
    // const permanenTT = data?.bp_harian_dengan_tt?.permanen;
    // const temporerTT = data?.bp_harian_dengan_tt?.temporer;

    // const all_zoneTanpa = data?.bp_harian_tanpa_tt?.all_zone;
    // const permanenTanpa = data?.bp_harian_tanpa_tt?.permanen;
    // const temporerTanpa = data?.bp_harian_tanpa_tt?.temporer;

    const up3 = data?.bp_per_up3;
    const up3_ftr = data?.ftr_per_up3;
    // const bptBulan = data?.bpt_bulan;
    // const bptTahun = data?.bpt_tahun;
    // const bptVsBph = data?.bpt_vs_bph;
    // const vmax = data?.v_trafogi_max;
    // const vmin = data?.v_trafogi_min;

//     let text = `
// *INFORMASI SISTEM UP2D JATENG*
// *${hari}*

// *Beban Puncak Harian Dengan Beban TT*
// *all_zone : ${all_zoneTT} MW Pukul ${all_zoneTT?.waktu} WIB
// *permanen : ${permanenTT} MW Pukul ${permanenTT?.waktu} WIB
// *temporer : ${temporerTT} MW Pukul ${temporerTT?.waktu} WIB

// *Beban Puncak Harian Tanpa Beban TT* 
// *all_zone : ${all_zoneTanpa} MW Pukul ${all_zoneTanpa?.waktu} WIB
// *permanen : ${permanenTanpa} MW Pukul ${permanenTanpa?.waktu} WIB
// *temporer : ${temporerTanpa} MW Pukul ${temporerTanpa?.waktu} WIB

// *Beban Puncak Per UP3*
// UP3 : all_zone, Jam / permanen, Jam / temporer, Jam
// `;
    let text = `*Rekap RCT, FTR  & Efektifitas SCADA UID BANTEN*
====================
*Recovery Time (RCT)*
Unit / Allzone / Permanen / Temporer
`;

    // ✅ Loop UP3
    let nomor = 1;
    for (const key in up3) {
        const p = up3[key]?.all_zone;
        const s = up3[key]?.permanen;
        const m = up3[key]?.temporer;

        text += `${nomor}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} 
`;
        nomor++;
    }

//     // ✅ BPT Bulan
        text += `
Note :
SLA RCT Ggn Permanen 60 Menit
SLA Ggn Temporer 5 Menit
====================
*First Time Recovery (FTR)*
Unit / JTM >=1,5 / JTM < 1,5
`;

        let nomor1 = 1;
    for (const key in up3_ftr) {
        const p = up3_ftr[key]?.all_zone;
        const s = up3_ftr[key]?.permanen;
        const m = up3_ftr[key]?.temporer;

        text += `${nomor1}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} 
`; 
        nomor1++;
    }

        text += `
Note :
SLA FTR JTM >+ 1,5 : 5
SLA JTM < 1,5 : 30
====================
*Efektifitas Scada JTM*
Unit / Allzone / Zona 1 / Zona 2
`;

        let nomor2 = 1;
        for (const key in up3) {
            const p = up3[key]?.all_zone;
            const s = up3[key]?.permanen;
            const m = up3[key]?.temporer;

            text += `${nomor2}. ${key.toUpperCase()} : ${p}  / ${s}  / ${m} 
`;
            nomor2++;
        }

        text += `
Note :
SLA Zona 1 : 0,65
SLA Zona 2 : 0,65
====================
`;

    return text;
};
