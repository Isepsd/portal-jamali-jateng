// ✅ generateWhatsappTextMingguan.ts
import moment from "moment";

export function generateWhatsappTextMingguan(payload: any, tanggal: string) {
    if (!payload?.results) return "Data tidak tersedia";

    // Format tanggal + jam
    const tanggalFormatted = moment(tanggal).format("DD/MM/YYYY");
    const waktuFormatted = `Tanggal ${tanggalFormatted}`

    // Header
    let text = `*Laporan Beban Trafo GI Mingguan (DCC BANTEN)*\n${waktuFormatted}\n\n`;

    payload.results.forEach((group: any) => {
        if (!group.gardu_list) return;

        group.gardu_list.forEach((gardu: any) => {
            if (!gardu.trafo?.length) return;

            gardu.trafo.forEach((t: any) => {
                // Ambil nama trafo dan ubah "TRAFO 1" → "T1", "TRAFO 2" → "T2"
                let trafoName = t.nama_trafo.replace("TRAFO", "T").replace(/T\s+(\d+)/, "T$1");

                if (t.status_trafo === "OPERASI") {
                    // Tambahkan spasi rapi antara trafo dan arus
                    text += `GI ${gardu.gardu_induk} ${trafoName} ${t.value} A, ${t.persen_i_max}%\n`;
                } else {
                    text += `GI ${gardu.gardu_induk} ${trafoName} OFF\n`;
                }
            });

            text += "\n"; // spasi antar GI
        });
    });

    // Footer
    text += "Terima Kasih\nDCC BANTEN 🙏🏻";

    return text.trim();
}
