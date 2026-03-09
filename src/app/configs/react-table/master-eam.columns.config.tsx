// import React from "react";
// import { ACTION_COLUMN, NO } from "./_more.columns.config";

export const ASET_REF_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "number" },
      { name: "nama", type: "string" },
      { name: "status", type: "int" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Nama", datafield: "nama", width: "80%" },
      {
        text: "Status",
        datafield: "status",
        width: "17%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const ASET_REF_KATEGORI_COLUMNS_JQ = () => {
  return {
    // datafields: [
    //   { name: "number" },
    //   { name: "group_aset", type: "string" },
    //   { name: "nama", type: "string" },
    //   { name: "status", type: "int" },
    // ],
    columngroups: [{ text: "Level Inspeksi", align: "center", name: "il" }],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Nama Kategori", datafield: "nama", width: "30%" },
      { text: "Group", datafield: "aset_group", width: "32%" },
      {
        text: "IL-1",
        datafield: "il_1",
        width: "8%",
        columntype: "checkbox",
        filtertype: "bool",
        columnGroup: "il",
      },
      {
        text: "IL-2",
        datafield: "il_2",
        width: "8%",
        columntype: "checkbox",
        filtertype: "bool",
        columnGroup: "il",
      },
      {
        text: "IL-3",
        datafield: "il_3",
        width: "8%",
        columntype: "checkbox",
        filtertype: "bool",
        columnGroup: "il",
      },
      {
        text: "Status",
        datafield: "status",
        width: "8%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const ASET_REF_KATEGORI_EXT_ATR_COLUMNS_JQ = () => {
  return {
    columns: [
      // {
      //   text: "No",
      //   cellsalign: "center",
      //   align: "center",
      //   datafield: "number",
      //   width: "5%",
      // },

      { text: "Nama Atribut", datafield: "nama", width: "30%" },
      {
        text: "Urutan",
        datafield: "urutan",
        cellsalign: "center",
        align: "center",
        width: "10%",
      },
      { text: "Satuan", datafield: "satuan", width: "25%" },
    ],
  };
};

export const ASET_REF_PRIORITAS_COLUMNS_JQ = () => {
  return {
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Nama Prioritas", datafield: "nama", width: "15%" },
      { text: "Deskripsi", datafield: "deskripsi", width: "15%" },
      { text: "Range Tahun(Awal)", datafield: "nilai_awal", width: "15%" },
      { text: "Range Tahun(Akhir)", datafield: "nilai_akhir", width: "15%" },
      { text: "Keterangan", datafield: "keterangan", width: "40%" },
    ],
  };
};

export const ASET_REF_HI_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "number" },
      { name: "nama", type: "string" },
      { name: "bobot_awal", type: "int" },
      { name: "bobot_akhir", type: "int" },
      { name: "status", type: "int" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Nama", datafield: "nama", width: "30%" },
      { text: "Bobot Awal", datafield: "bobot_awal", width: "25%" },
      { text: "Bobot Akhir", datafield: "bobot_akhir", width: "25%" },
      {
        text: "Status",
        datafield: "status",
        width: "17%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const ASET_REF_ASET_COLUMNS_JQ = () => {
  return {
    columngroups: [
      { text: "Lokasi Aset", align: "center", name: "lokasi" },
      { text: "Pemeliharaan", align: "center", name: "har" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "No Aset", datafield: "no_aset_int", width: "5%" },
      // { text: "No Maximo", datafield: "no_aset_ext", width: "6%" },
      { text: "Group", datafield: "group_aset", width: "8%" },
      { text: "Kategori", datafield: "kategori_aset", width: "10%" },
      { text: "Deskripsi", datafield: "deskripsi", width: "15%" },
      // { text: "Parent Aset", datafield: "parent_aset", width: "15%" },

      // {
      //   text: "Ruangan",
      //   datafield: "ruangan",
      //   width: "10%",
      //   columnGroup: "lokasi",
      // },
      // {
      //   text: "Lantai",
      //   datafield: "lantai",
      //   width: "10%",
      //   columnGroup: "lokasi",
      // },
      // {
      //   text: "Rak",
      //   datafield: "rak",
      //   width: "10%",
        // columnGroup: "lokasi",
      // },
      // {
      //   text: "Tahun",
      //   datafield: "tahun",
      //   cellsalign: "center",
      //   align: "center",
      //   width: "5%",
      // },
      // {
      //   text: "Usia (Tahun)",
      //   datafield: "usia_tahun",
      //   cellsalign: "center",
      //   align: "center",
      //   width: "5%",
      // },
      // {
      //   text: "Prioritas (IL-3)",
      //   datafield: "prioritas",
      //   cellsalign: "center",
      //   align: "center",
      //   width: "9%",
      // },
      // {
      //   text: "Tgl Terakhir IL-1",
      //   datafield: "tgl_il1",
      //   columnGroup: "har",
      //   width: "8%",
      // },
      // {
      //   text: "Tgl Terakhir IL-2",
      //   datafield: "tgl_il2",
      //   columnGroup: "har",
      //   width: "8%",
      // },
      // {
      //   text: "Tgl Terakhir IL-3",
      //   datafield: "tgl_il3",
      //   columnGroup: "har",
      //   width: "8%",
      // },
      { text: "No Seri", datafield: "no_seri", width: "8%" },
      { text: "Manufaktur", datafield: "manufaktur", width: "8%" },
      // { text: "Tipe", datafield: "tipe", width: "8%" },
      // { text: "Model", datafield: "model", width: "8%" },
      { text: "Kondisi Aset", datafield: "kondisi_aset", width: "7%" },
      { text: "Status Aset", datafield: "status_aset", width: "7%" },
      { text: "Tgl Operasi", datafield: "tgl_operasi", width: "7%" },
      { text: "Pengelola", datafield: "bagian", width: "20%" },
      {
        text: "Station",
        datafield: "station",
        width: "8%",
        columnGroup: "lokasi",
      },
      { text: "Trafo", datafield: "trafo", width: "6%", columnGroup: "lokasi" },
      {
        text: "Penyulang",
        datafield: "penyulang",
        width: "8%",
        columnGroup: "lokasi",
      },
      // {
      //   text: "Unit Induk",
      //   datafield: "unit_induk",
      //   width: "10%",
      //   columnGroup: "lokasi",
      // },
      // {
      //   text: "UP3",
      //   datafield: "up3",
      //   width: "10%",
      //   columnGroup: "lokasi",
      // },
      // {
      //   text: "ULP",
      //   datafield: "ulp",
      //   width: "10%",
      //   columnGroup: "lokasi",
      // },
    ],
  };
};

export const ASET_REF_ASET_EXT_ATR_COLUMNS_JQ = () => {
  return {
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Atribut", datafield: "atribut", width: "30%" },
      { text: "Nilai", datafield: "nilai", width: "30%" },
      { text: "Satuan", datafield: "satuan", width: "10%" },
    ],
  };
};

export const ASET_REF_ASET_EXT_PENYULANG_COLUMNS_JQ = () => {
  return {
    columngroups: [
      { text: "RTU", align: "center", name: "rtu" },
      { text: "Modul I/O", align: "center", name: "modul_io" },
      { text: "Rectifier", align: "center", name: "rectifier" },
      { text: "Battery", align: "center", name: "battery" },
      { text: "Media Komunikasi 1 (Utama)", align: "center", name: "medkom_1" },
      { text: "Media Komunikasi 2", align: "center", name: "medkom_2" },
      { text: "Media Komunikasi 3", align: "center", name: "medkom_3" },
      { text: "Antena Radio Data/Modem KOM 1", align: "center", name: "antena_radio" },
      { text: "Server 1 IP Address 1", align: "center", name: "server_1_ip_1" },
      { text: "Server 1 IP Address 2", align: "center", name: "server_1_ip_2" },
      { text: "Server 2 IP Address 1", align: "center", name: "server_2_ip_1" },
      { text: "Server 2 IP Address 2", align: "center", name: "server_2_ip_2" },
      { text: "Kubikel", align: "center", name: "kubikel" },
      { text: "Status Arah", align: "center", name: "status_arah" },
      { text: "Power Meter", align: "center", name: "power_meter" },
      { text: "CT", align: "center", name: "ct" },
      { text: "HFD", align: "center", name: "hfd" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      // { text: "Atribut", datafield: "atribut", width: "30%" },
      // { text: "Nilai", datafield: "nilai", width: "30%" },
      // { text: "Satuan", datafield: "satuan", width: "10%" },
      // {text: 'id aset penyulang', datafield: 'id_aset_penyulang', width : '10%'},
      // {text: 'id up3', datafield: 'id_up3', width : '10%'},
      // {text: 'id ulp', datafield: 'id_ulp', width : '10%'},
      // {text: 'id ref aset', datafield: 'id_ref_aset', width : '10%'},
      // {text: 'no urut', datafield: 'no_urut', width : '10%'},
      {text: 'gardu', datafield: 'gardu', width : '10%'},
      {text: 'zona', datafield: 'zona', width : '10%'},
      {text: 'alamat', datafield: 'alamat', width : '10%'},
      {text: 'koordinat', datafield: 'koordinat', width : '10%'},
      {text: 'up3', datafield: 'up3', width : '10%'},
      {text: 'ulp', datafield: 'ulp', width : '10%'},
      {text: 'jenis gardu', datafield: 'jenis_gardu', width : '10%'},
      {text: 'fasilitas scada', datafield: 'fasilitas_scada', width : '10%'},
      {text: 'dual master', datafield: 'dual_master', width : '10%'},
      {text: 'merek', datafield: 'merek_rtu', width : '10%',
        columnGroup: "rtu",},
      {text: 'tipe', datafield: 'tipe_rtu', width : '10%',columnGroup: "rtu",},
      {text: 'kondisi', datafield: 'kondisi_rtu', width : '10%',columnGroup: "rtu",},
      {text: 'ssr', datafield: 'ssr', width : '10%'},
      {text: 'merek', datafield: 'merek_modul_io', width : '10%',columnGroup: "modul_io",},
      {text: 'tipe', datafield: 'tipe_modul_io', width : '10%',columnGroup: "modul_io",},
      {text: 'merek', datafield: 'merek_rectifier', width : '10%',columnGroup: "rectifier",},
      {text: 'tipe', datafield: 'tipe_rectifier', width : '10%',columnGroup: "rectifier",},
      {text: 'kondisi', datafield: 'kondisi_rectifier', width : '10%',columnGroup: "rectifier",},
      {text: 'jenis', datafield: 'jenis_battery', width : '10%',columnGroup: "battery",},
      {text: 'merek', datafield: 'merek_battery', width : '10%',columnGroup: "battery",},
      {text: 'tipe', datafield: 'tipe_battery', width : '10%',columnGroup: "battery",},
      {text: 'cell', datafield: 'cell_battery', width : '10%',columnGroup: "battery",},
      {text: 'tahun pasang', datafield: 'tahun_pasang_battery', width : '10%',columnGroup: "battery",},
      {text: 'tahun pasang 2', datafield: 'tahun_pasang_battery_2', width : '10%',columnGroup: "battery",},
      {text: 'usia dlm hari', datafield: 'usia_dlm_hari_battery', width : '10%',columnGroup: "battery",},
      {text: 'usia dlm tahun', datafield: 'usia_dlm_tahun_battery', width : '10%',columnGroup: "battery",},
      {text: 'kondisi', datafield: 'kondisi_battery', width : '10%',columnGroup: "battery",},
      {text: 'jenis', datafield: 'jenis_medkom_1', width : '10%',columnGroup: "medkom_1",},
      {text: 'merek', datafield: 'merek_medkom_1', width : '10%',columnGroup: "medkom_1",},
      {text: 'tipe', datafield: 'tipe_medkom_1', width : '10%',columnGroup: "medkom_1",},
      {text: 'sn', datafield: 'sn_medkom_1', width : '10%',columnGroup: "medkom_1",},
      {text: 'jenis', datafield: 'jenis_medkom_2', width : '10%',columnGroup: "medkom_2",},
      {text: 'merek', datafield: 'merek_medkom_2', width : '10%',columnGroup: "medkom_2",},
      {text: 'tipe', datafield: 'tipe_medkom_2', width : '10%',columnGroup: "medkom_2",},
      {text: 'sn', datafield: 'sn_medkom_2', width : '10%',columnGroup: "medkom_2",},
      {text: 'jenis', datafield: 'jenis_medkom_3', width : '10%',columnGroup: "medkom_3",},
      {text: 'merek', datafield: 'merek_medkom_3', width : '10%',columnGroup: "medkom_3",},
      {text: 'tipe', datafield: 'tipe_medkom_3', width : '10%',columnGroup: "medkom_3",},
      {text: 'sn', datafield: 'sn_medkom_3', width : '10%',columnGroup: "medkom_3",},
      {text: 'jenis antena radio', datafield: 'jenis_antena_radio', width : '10%',columnGroup: "antena_radio",},
      {text: 'tipe antena radio', datafield: 'tipe_antena_radio', width : '10%',columnGroup: "antena_radio",},
      {text: 'merek antena radio', datafield: 'merek_antena_radio', width : '10%',columnGroup: "antena_radio",},
      {text: 'provider', datafield: 'provider_server_1_ip_address_1', width : '10%',columnGroup: "server_1_ip_1",},
      {text: 'ip address', datafield: 'ip_address_server_1_ip_address_1', width : '10%',columnGroup: "server_1_ip_1",},
      {text: 'provider', datafield: 'provider_server_1_ip_address_2', width : '10%',columnGroup: "server_1_ip_2",},
      {text: 'ip address', datafield: 'ip_address_server_1_ip_address_2', width : '10%',columnGroup: "server_1_ip_2",},
      {text: 'provider', datafield: 'provider_server_2_ip_address_1', width : '10%',columnGroup: "server_2_ip_1",},
      {text: 'ip address', datafield: 'ip_address_server_2_ip_address_1', width : '10%',columnGroup: "server_2_ip_1",},
      {text: 'provider', datafield: 'provider_server_2_ip_address_2', width : '10%',columnGroup: "server_2_ip_2",},
      {text: 'ip address', datafield: 'ip_address_server_2_ip_address_2', width : '10%',columnGroup: "server_2_ip_2",},
      {text: 'penyulang', datafield: 'penyulang', width : '10%'},
      {text: 'arah', datafield: 'arah', width : '10%'},
      {text: 'merek', datafield: 'merek_kubikel', width : '10%',columnGroup: "kubikel",},
      {text: 'tipe', datafield: 'tipe_kubikel', width : '10%',columnGroup: "kubikel",},
      {text: 'motorize', datafield: 'motorize_kubikel', width : '10%',columnGroup: "kubikel",},
      {text: 'arah status', datafield: 'arah_status', width : '10%',columnGroup: "status_arah",},
      {text: 'rc status', datafield: 'rc_status', width : '10%',columnGroup: "status_arah",},
      {text: 'wiring status', datafield: 'wiring_status', width : '10%',columnGroup: "status_arah",},
      {text: 'motorized status', datafield: 'motorized_status', width : '10%',columnGroup: "status_arah",},
      {text: 'hfd status', datafield: 'hfd_status', width : '10%',columnGroup: "status_arah",},
      {text: 'lr status', datafield: 'lr_status', width : '10%',columnGroup: "status_arah",},
      {text: 'dcfm status', datafield: 'dcfm_status', width : '10%',columnGroup: "status_arah",},
      {text: 'fmd status', datafield: 'fmd_status', width : '10%',columnGroup: "status_arah",},
      {text: 'relay auxilary', datafield: 'relay_auxilary', width : '10%'},
      {text: 'merek power meter', datafield: 'merek_power_meter', width : '10%',columnGroup: "power_meter",},
      {text: 'tipe power meter', datafield: 'tipe_power_meter', width : '10%',columnGroup: "power_meter",},
      {text: 'merek ct', datafield: 'merek_ct', width : '10%',columnGroup: "ct",},
      {text: 'tipe ct', datafield: 'tipe_ct', width : '10%',columnGroup: "ct",},
      {text: 'note ct', datafield: 'note_ct', width : '10%',columnGroup: "ct",},
      {text: 'merek hfd', datafield: 'merek_hfd', width : '10%',columnGroup: "hfd",},
      {text: 'tipe hfd', datafield: 'tipe_hfd', width : '10%',columnGroup: "hfd",},
      {text: 'kondisi hfd', datafield: 'kondisi_hfd', width : '10%',columnGroup: "hfd",},
      {text: 'note hfd', datafield: 'note_hfd', width : '10%',columnGroup: "hfd",},
      {text: 'keterangan', datafield: 'keterangan', width : '10%'},
      {text: 'problem', datafield: 'problem', width : '10%'},
      {text: 'update data', datafield: 'update_data', width : '10%'},
      {text: 'tahun', datafield: 'tahun', width : '10%'},
      {text: 'spk', datafield: 'spk', width : '10%'},
      {text: 'vendor', datafield: 'vendor', width : '10%'},

    ],
  };
};

export const ASET_REF_ASET_RIWAYAT_MUTASI_COLUMNS_JQ = () => {
  return {
    columngroups: [
      { text: "Lokasi Lama", align: "center", name: "lama" },
      { text: "Lokasi Baru", align: "center", name: "baru" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: "3%",
      },
      { text: "Tgl Mutasi", datafield: "tgl_entri", width: "10%" },
      { text: "No Work Order", datafield: "nomor_wo", width: "10%" },

      {
        text: "Station",
        datafield: "station_lama",
        width: "10%",
        columnGroup: "lama",
      },
      {
        text: "Trafo",
        datafield: "trafo_lama",
        width: "6%",
        columnGroup: "lama",
      },
      {
        text: "Penyulang",
        datafield: "penyulang_lama",
        width: "10%",
        columnGroup: "lama",
      },
      {
        text: "Ruangan",
        datafield: "ruangan_lama",
        width: "6%",
        columnGroup: "lama",
      },
      {
        text: "Lantai",
        datafield: "lantai_lama",
        width: "6%",
        columnGroup: "lama",
      },
      {
        text: "Rak",
        datafield: "rak_lama",
        width: "6%",
        columnGroup: "lama",
      },
      {
        text: "Kondisi",
        datafield: "kondisi_lama",
        width: "6%",
        columnGroup: "lama",
      },

      {
        text: "Station",
        datafield: "station_baru",
        width: "10%",
        columnGroup: "baru",
      },
      {
        text: "Trafo",
        datafield: "trafo_baru",
        width: "6%",
        columnGroup: "baru",
      },
      {
        text: "Penyulang",
        datafield: "penyulang_baru",
        width: "10%",
        columnGroup: "baru",
      },
      {
        text: "Ruangan",
        datafield: "ruangan_baru",
        width: "6%",
        columnGroup: "baru",
      },
      {
        text: "Lantai",
        datafield: "lantai_baru",
        width: "6%",
        columnGroup: "baru",
      },
      {
        text: "Rak",
        datafield: "rak_baru",
        width: "6%",
        columnGroup: "baru",
      },
      {
        text: "Kondisi",
        datafield: "kondisi_baru",
        width: "6%",
        columnGroup: "baru",
      },
    ],
  };
};
