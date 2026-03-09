import {
  CeilBackgroundTargetBulanan,
  CeilBackgroundPengukuranBeban,
  CeilBackgroundPengukuranBebanNew, CeilBackgroundPengukuranBebanKWHStand_awal, CeilBackgroundPengukuranBebanKWHStand_akhir
} from "@app/helper/jq-widget.helper";
// import { NO } from "../react-table/_more.columns.config";
import { ULP_JQWidget, UP3_JQWidget } from "./_more-jqwidget.column.config";
import { NO_DATAFIELD_JQWidget } from "./_more-jqwidget.datafield.config";
import {
  MORE_TABLE_TARGET_UP3_MINGGUAN,
  MORE_PENGUKURAN_BEBAN_3PHASE,
  MORE_TABLE_TARGET_UP3_MINGGUAN_KOMULATIF,
  MORE_PENGUKURAN_BEBAN_3PHASE_NEWW
} from "./_more-jqwidget.column.config";
const NO = () => [{ Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true }]
const ACTION_COLUMN = () => [{ Header: 'Aksi', accessor: 'action', minWidth: '130px', maxWidth: '20px', pinned: true, stickyLeft: 50, canFilter: false, show: true, hideColumn: false, disableFilters: true, disableSortBy: true }];
export const validateData = (cell: any, value: any) => {
  if (value < 0 || !value || value === "") {
    return { result: false, message: "Nilai min 0" };
  }
  // else if (isNaN(Number(value)) === true)
  //   return { result: false, message: "Nilai harus angka" };
  return true;
};

export const validateDataCOSPHI = (cell: any, value: any) => {
  if (value < 0 || !value || value === "") {
    return { result: false, message: "Nilai antara 0 sampai 1" };
  }
  // else if (isNaN(Number(value)) === true)
  //   return { result: false, message: "Nilai harus angka" };
  return true;
};


export const OPSISDIS_USULAN_GARDU_PEMELIHARAAN_COLUMN = () => {
  return [
    ...NO(),
    ...ACTION_COLUMN(),
    {
      Header: "Tanggal",
      accessor: "gardu",
      minWidth: "200px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Pesan",
      accessor: "penyulang",
      minWidth: "200px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Pengirim",
      accessor: "gardu_induk",
      minWidth: "100px",
      show: true,
      disableFilters: false,
    },

  ];
};
export const OPSISDIS_DOKUMENHAR_COLUMN_JQ = () => {
  return [
    ...NO(),
    ...ACTION_COLUMN(),
    {
      Header: "Nama Dokumen",
      accessor: "nama_dok",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    // {
    //   Header: "Tanggal Upload",
    //   accessor: "created_at",
    //   minWidth: "300px",
    //   show: true,
    //   disableFilters: false,
    // },


    // ...ACTION_COLUMN(),
  ];
};
export const PENGUKURAN_BEBAN_GH_COLUMN_JQWIDGET = (roleActions: any) => {
  return {
    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 160,
        pinned: true,
        editable: false,
      },
      {
        text: "Gardu Hubung",
        cellsalign: "left",
        align: "center",
        datafield: "nama_parent",
        width: 160,
        pinned: true,
        editable: false,
      },
      {
        text: "Trafo",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        width: 160,
        pinned: true,
      },
      {
        text: "I. Max (A)",
        cellsalign: "right",
        align: "center",
        datafield: "i_max",
        editable: false,
        width: 130,
      },
      {
        text: "Arus (A)",
        cellsalign: "right",
        align: "center",
        datafield: "i",
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        width: 130,
      },
      {
        text: "Tegangan (kV)",
        cellsalign: "right",
        align: "center",
        datafield: "v",
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        width: 130,
      },
      {
        text: "COS PHI",
        cellsalign: "right",
        align: "center",
        datafield: "cosq",
        width: 100,
        editable: roleActions?.update || false,
      },
      {
        text: "Daya Aktif (MW)",
        cellsalign: "right",
        align: "center",
        datafield: "p",
        width: 130,
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        validation: validateData,
      },
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const PENGUKURAN_BEBAN_PENYULANG_COLUMN_JQWIDGET = (
  roleActions: any
) => {
  return {
    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Gardu Induk",
        cellsalign: "left",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 160,
        pinned: true,
        editable: false,
      },

      {
        text: "Trafo",
        cellsalign: "left",
        align: "center",
        datafield: "trafo",
        editable: false,
        width: 160,
      },
      {
        text: "Penyulang",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        width: 160,
      },
      ...UP3_JQWidget(),
      ...ULP_JQWidget(),

      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },
      {
        text: "I. Max (A)",
        cellsalign: "right",
        align: "center",
        datafield: "i_max",
        editable: false,
        width: 140,
      },
      {
        text: "Arus (A)",
        cellsalign: "right",
        align: "center",
        datafield: "i",
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        width: 140,
      },
      {
        text: "Tegangan (kV)",
        cellsalign: "right",
        align: "center",
        datafield: "v",
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        width: 140,
      },
      {
        text: "COS PHI",
        cellsalign: "right",
        align: "center",
        datafield: "cosq",
        width: 140,
        editable: roleActions?.update || false,
        validation: validateData,
      },
      {
        text: "Daya Aktif (MW)",
        cellsalign: "right",
        align: "center",
        datafield: "p",
        width: 140,
        editable: roleActions?.update || false,
        cellclassname: CeilBackgroundPengukuranBeban,
        validation: validateData,
      },
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const PENGUKURAN_BEBAN_PENYULANG_COLUMN_1PHASE_JQWIDGET = (
  roleActions: any
) => {
  return {
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Penyulang",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        pinned: true,
        width: 160,
      },
      {
        text: "Gardu Induk",
        cellsalign: "left",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 160,
        pinned: true,
        editable: false,
      },
      {
        text: "Trafo",
        cellsalign: "left",
        align: "center",
        datafield: "trafo",
        editable: false,
        width: 160,
      },


      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },
      {
        text: "I. Max (A)",
        cellsalign: "right",
        align: "center",
        datafield: "i_max",
        editable: roleActions?.update || false,
        width: 140,
      },
      {
        text: "Status CB",
        cellsalign: "right",
        align: "center",
        datafield: "status_cb",
        editable: roleActions?.update || false,
        width: 140,
      },
      {
        text: "No Urut",
        cellsalign: "right",
        align: "center",
        datafield: "no_urut_cell",
        editable: roleActions?.update || false,
        width: 140,
      },
      {
        text: "Rel",
        cellsalign: "right",
        align: "center",
        datafield: "rel",
        editable: roleActions?.update || false,
        width: 140,
      },
      {
        text: "Keterangan",
        cellsalign: "right",
        align: "center",
        datafield: "keterangan",
        editable: roleActions?.update || false,
        width: 140,
      },

      ...MORE_PENGUKURAN_BEBAN_3PHASE_NEWW(),
    ],

    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const KWH_HARIAN_JQ = () => {
  return {
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Gardu Induk",
        cellsalign: "center",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 240,
        pinned: true,
        editable: false,
      },
      {
        text: "No Trafo",
        cellsalign: "center",
        align: "center",
        datafield: "nama_trafo",
        width: 240,
        pinned: true,
        editable: false,
      },
      {
        text: "Feeder",
        cellsalign: "left",
        align: "center",
        datafield: "nama_penyulang",
        editable: false,
        pinned: true,
        width: 240,
      },
      {
        text: "Jenis Ukur",
        cellsalign: "left",
        align: "center",
        datafield: "jenis_ukur",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "FK",
        cellsalign: "left",
        align: "center",
        datafield: "faktor_kali",
        width: 150,
        editable: true,
      },
      {
        text: "No Urut",
        cellsalign: "left",
        align: "center",
        datafield: "no_urut",
        width: 150,
        editable: true,
      },
      {
        text: "Stand Awal",
        cellsalign: "left",
        align: "center",
        datafield: "stand_awal",
        width: 250,
        cellclassname: CeilBackgroundPengukuranBebanKWHStand_awal, // Gunakan fungsi untuk kelas
        editable: true,
      },
      {
        text: "Stand Akhir",
        cellsalign: "left",
        align: "center",
        datafield: "stand_akhir",
        width: 250,
        cellclassname: CeilBackgroundPengukuranBebanKWHStand_akhir, // Gunakan fungsi untuk kelas
        editable: true,
      },
      {
        text: "Pemakaian",
        cellsalign: "left",
        align: "center",
        datafield: "f_pemakaian",
        width: 150,
        editable: false,
      },
      {
        text: "Cosv",
        cellsalign: "left",
        align: "center",
        datafield: "hitung_awal",
        width: 150,
        editable: false,
      },
      {
        text: "I Rellay",
        cellsalign: "left",
        align: "center",
        datafield: "relay",
        width: 150,
        editable: true,
      },
      {
        text: "I KWH",
        cellsalign: "left",
        align: "center",
        datafield: "kwh",
        width: 150,
        editable: true,
      },
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};


export const KWH_BULANAN_JQ = () => {

  return {

    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Nama",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Gardu Induk",
        cellsalign: "center",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 240,
        pinned: true,
        editable: false,
      },
      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut",
        width: 70,
        pinned: true,
        editable: false,
        // cellclassname: CeilBackgroundPengukuranBebanNew,
      },
      {
        text: "Kelompok",
        cellsalign: "left",
        align: "center",
        datafield: "kelompok",
        editable: false,
        pinned: true,
        width: 100,
      },

      {
        text: "Jenis",
        cellsalign: "left",
        align: "center",
        datafield: "jenis",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "FK",
        cellsalign: "left",
        align: "center",
        datafield: "fk",
        width: 150,

        editable: true,
      },

      {
        text: "Stand Awal",
        cellsalign: "left",
        align: "center",
        datafield: "stan_awal",
        width: 250,

        editable: true,
      },

      {
        text: "Stand Akhir",
        cellsalign: "left",
        align: "center",
        datafield: "stan_akhir",
        width: 250,

        editable: true,
      },

      // {
      //   text: "Stand Cabut",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "stan_cabut",
      //   width: 150,

      //   editable: true,
      // },

      // {
      //   text: "Stand Pasang",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "stan_pasang",
      //   width: 150,

      //   editable: true,
      // },

      // {
      //   text: "Hitungan Manual",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "hitung_awal",
      //   width: 150,

      //   editable: true,
      // },

      {
        text: "Selisih",
        cellsalign: "left",
        align: "center",
        datafield: "selisih",
        width: 150,

        editable: true,
      },

      {
        text: "Pemakaian (KWH)",
        cellsalign: "left",
        align: "center",
        datafield: "pemakaian",
        width: 150,

        editable: true,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "center",
        datafield: "keterangan",
        width: 250,

        editable: true,
      },


    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};
export const PENGUKURAN_BEBAN_PENYULANG_COLUMN_3PHASE_JQWIDGET = () => {
  const statuscb: any[] = [
    { value: "", label: "" },
    { value: "ON", label: "ON" },
    { value: "OFF", label: "OFF" },
  ];

  return {
    columngroups: [
      { text: "Arus (A)", align: "center", name: "arus" },
      { text: "Tegangan (kV)", align: "center", name: "tegangan" },
      { text: "00:00", align: "center", name: "0000" },
      { text: "00:30", align: "center", name: "0030" },
      { text: "01:00", align: "center", name: "0100" },
      { text: "01:30", align: "center", name: "0130" },
      { text: "02:00", align: "center", name: "0200" },
      { text: "02:30", align: "center", name: "0230" },
      { text: "03:00", align: "center", name: "0300" },
      { text: "03:30", align: "center", name: "0330" },
      { text: "04:00", align: "center", name: "0400" },
      { text: "04:30", align: "center", name: "0430" },
      { text: "05:00", align: "center", name: "0500" },
      { text: "05:30", align: "center", name: "0530" },
      { text: "06:00", align: "center", name: "0600" },
      { text: "06:30", align: "center", name: "0630" },
      { text: "07:00", align: "center", name: "0700" },
      { text: "07:30", align: "center", name: "0730" },
      { text: "08:00", align: "center", name: "0800" },
      { text: "08:30", align: "center", name: "0830" },
      { text: "09:00", align: "center", name: "0900" },
      { text: "09:30", align: "center", name: "0930" },
      { text: "10:00", align: "center", name: "1000" },
      { text: "10:30", align: "center", name: "1030" },
      { text: "11:00", align: "center", name: "1100" },
      { text: "11:30", align: "center", name: "1130" },
      { text: "12:00", align: "center", name: "1200" },
      { text: "12:30", align: "center", name: "1230" },
      { text: "13:00", align: "center", name: "1300" },
      { text: "13:30", align: "center", name: "1330" },
      { text: "14:00", align: "center", name: "1400" },
      { text: "14:30", align: "center", name: "1430" },
      { text: "15:00", align: "center", name: "1500" },
      { text: "15:30", align: "center", name: "1530" },
      { text: "16:00", align: "center", name: "1600" },
      { text: "16:30", align: "center", name: "1630" },
      { text: "17:00", align: "center", name: "1700" },
      { text: "17:30", align: "center", name: "1730" },
      { text: "18:00", align: "center", name: "1800" },
      { text: "18:30", align: "center", name: "1830" },
      { text: "19:00", align: "center", name: "1900" },
      { text: "19:30", align: "center", name: "1930" },
      { text: "20:00", align: "center", name: "2000" },
      { text: "20:30", align: "center", name: "2030" },
      { text: "21:00", align: "center", name: "2100" },
      { text: "21:30", align: "center", name: "2130" },
      { text: "22:00", align: "center", name: "2200" },
      { text: "22:30", align: "center", name: "2230" },
      { text: "23:00", align: "center", name: "2300" },
      { text: "23:30", align: "center", name: "2330" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Penyulang",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        pinned: true,
        width: 100,
      },

      {
        text: "Pemilik",
        cellsalign: "left",
        align: "center",
        datafield: "pemilik",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "Gardu Induk",
        cellsalign: "left",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 150,
        pinned: true,
        editable: false,
      },
      {
        text: "Trafo",
        cellsalign: "left",
        align: "center",
        datafield: "trafo",
        editable: false,
        width: 80,
        pinned: true,
      },
      {
        text: "I. Max(A)",
        cellsalign: "center",
        align: "center",
        datafield: "i_max",
        // editable: false,
        pinned: true,
        width: 70,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Status CB",
        cellsalign: "center",
        align: "center",
        datafield: "status_cb",
        cellclassname: CeilBackgroundPengukuranBebanNew,
        width: "5%",
        pinned: true,
        // editable: false,
        columntype: "dropdownlist",
        createeditor: (row: number, value: any, editor: any): void => {
          editor.jqxDropDownList({
            height: 27,
            source: statuscb,
            displayMember: "label",
            valueMember: "value",
          });
        },
      },
      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut_cell",
        width: 70,
        pinned: true,
        // editable: false,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },
      {
        text: "Rel",
        cellsalign: "left",
        align: "center",
        datafield: "rel",
        width: 50,
        // editable: false,
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "left",
        datafield: "keterangan",
        width: "10%",
        // editable: false,
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_PENGUKURAN_BEBAN_3PHASE_NEWW(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const PENGUKURAN_PLTD_COLUMN_3PHASE_JQWIDGET = () => {
  [
  {
    text: "No",
    cellsalign: "center",
    align: "center",
    datafield: "number",
    width: 50,
    pinned: true,
    editable: false,
  },
  {
    text: "Tanggal",
    cellsalign: "center",
    align: "center",
    datafield: "datum",
    width: 140,
    pinned: true,
    editable: false,
  },
  {
    text: "Penyulang",
    cellsalign: "left",
    align: "center",
    datafield: "nama_lokasi",
    editable: false,
    pinned: true,
    width: 100,
  },
  // ... kolom lain
  ...MORE_PENGUKURAN_BEBAN_3PHASE_NEWW(),
]};

export const TARGET_MINGGUAN_UP3 = () => {

  return {

    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "NAMA UP3",
        cellsalign: "center",
        align: "center",
        datafield: "nama_lokasi",
        width: 140,
        pinned: true,
        editable: false,
      },
      // {
      //   text: "JML PNYL",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "penyulang",
      //   editable: false,
      //   pinned: true,
      //   width: 100,
      //   cellclassname: CeilBackgroundPengukuranBebanNew,
      // },

      // {
      //   text: "PNJG KMS",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "panjangkms",
      //   editable: true,
      //   pinned: true,
      //   width: 100,
      //    cellclassname: CeilBackgroundPengukuranBebanNew,
      // },


      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_TABLE_TARGET_UP3_MINGGUAN(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};
export const TARGET_MINGGUAN_UP3_KOMULATIF = () => {

  return {

    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "NAMA UP3",
        cellsalign: "center",
        align: "center",
        datafield: "nama_lokasi",
        width: 140,
        pinned: true,
        editable: false,
      },
      // {
      //   text: "JML PNYL",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "penyulang",
      //   editable: false,
      //   pinned: true,
      //   width: 100,
      //   cellclassname: CeilBackgroundPengukuranBebanNew,
      // },

      // {
      //   text: "PNJG KMS",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "panjangkms",
      //   editable: true,
      //   pinned: true,
      //   width: 100,
      //    cellclassname: CeilBackgroundPengukuranBebanNew,
      // },


      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_TABLE_TARGET_UP3_MINGGUAN_KOMULATIF(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const TARGET_BULANAN_ULP = () => {

  return {

    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: '3%',
        pinned: true,
        editable: false,
      },
      {
        text: "NAMA ULP",
        cellsalign: "center",
        align: "center",
        datafield: "nama_lokasi",
        width: '12%',
        pinned: true,
        editable: false,
      },
      {
        text: "JML PNYL",
        cellsalign: "center",
        align: "center",
        datafield: "jumlah_penyulang",
        width: '5%',
        pinned: true,
      },
      {
        text: "PJG KMS",
        cellsalign: "center",
        align: "center",
        datafield: "panjang_kms",
        width: '5%',
        pinned: true,
      },
      // {
      //   text: "JENIS GGN",
      //   cellsalign: "center",
      //   align: "center",
      //   datafield: "jenis_gangguan",
      //   width: '7%',
      //   pinned: true,
      // },
      {
        text: "JAN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt01",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "FEB",
        cellsalign: "center",
        align: "center",
        datafield: "tgt02",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "MAR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt03",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "APR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt04",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "MEI",
        cellsalign: "center",
        align: "center",
        datafield: "tgt05",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt06",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUL",
        cellsalign: "center",
        align: "center",
        datafield: "tgt07",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "AGU",
        cellsalign: "center",
        align: "center",
        datafield: "tgt08",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "SEP",
        cellsalign: "center",
        align: "center",
        datafield: "tgt09",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "OKT",
        cellsalign: "center",
        align: "center",
        datafield: "tgt10",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "NOV",
        cellsalign: "center",
        align: "center",
        datafield: "tgt11",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "DES",
        cellsalign: "center",
        align: "center",
        datafield: "tgt12",
        width: '4%',
        // pinned: true,
        cellclassname: CeilBackgroundTargetBulanan,
      },

      // {
      //   text: "JML PNYL",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "penyulang",
      //   editable: false,
      //   pinned: true,
      //   width: 100,
      //   cellclassname: CeilBackgroundPengukuranBebanNew,
      // },

      // {
      //   text: "PNJG KMS",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "panjangkms",
      //   editable: true,
      //   pinned: true,
      //   width: 100,
      //    cellclassname: CeilBackgroundPengukuranBebanNew,
      // },


      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },


    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const TARGET_BULANAN_ULP_KOMULATIF = () => {

  return {

    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: '3%',
        pinned: true,
        editable: false,
      },
      {
        text: "NAMA ULP",
        cellsalign: "center",
        align: "center",
        datafield: "nama_lokasi",
        width: '12%',
        pinned: true,
        editable: false,
      },
      {
        text: "JML PNYL",
        cellsalign: "center",
        align: "center",
        datafield: "jumlah_penyulang",
        width: '5%',
        pinned: true,
      },
      {
        text: "JAN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt01",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "FEB",
        cellsalign: "center",
        align: "center",
        datafield: "tgt02",
        width: '4%',
        // pinned: true,
        editable: false,
      },
      {
        text: "MAR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt03",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "APR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt04",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "MEI",
        cellsalign: "center",
        align: "center",
        datafield: "tgt05",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt06",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUL",
        cellsalign: "center",
        align: "center",
        datafield: "tgt07",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "AGU",
        cellsalign: "center",
        align: "center",
        datafield: "tgt08",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "SEP",
        cellsalign: "center",
        align: "center",
        datafield: "tgt09",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "OKT",
        cellsalign: "center",
        align: "center",
        datafield: "tgt10",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "NOV",
        cellsalign: "center",
        align: "center",
        datafield: "tgt11",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "DES",
        cellsalign: "center",
        align: "center",
        datafield: "tgt12",
        width: '4%',
        // pinned: true,
        editable: false,
        cellclassname: CeilBackgroundTargetBulanan,
      },

      // {
      //   text: "JML PNYL",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "penyulang",
      //   editable: false,
      //   pinned: true,
      //   width: 100,
      //   cellclassname: CeilBackgroundPengukuranBebanNew,
      // },

      // {
      //   text: "PNJG KMS",
      //   cellsalign: "left",
      //   align: "center",
      //   datafield: "panjangkms",
      //   editable: true,
      //   pinned: true,
      //   width: 100,
      //    cellclassname: CeilBackgroundPengukuranBebanNew,
      // },


      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },


    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};


export const PENGUKURAN_BEBAN_TRAFO_COLUMN_3PHASE_JQWIDGET = () => {
  const statuscb: any[] = [
    { value: null, label: "" },
    { value: "ON", label: "ON" },
    { value: "OFF", label: "OFF" },
  ];
  return {
    columngroups: [
      { text: "Arus (A)", align: "center", name: "arus" },
      { text: "Tegangan (kV)", align: "center", name: "tegangan" },
      { text: "00:00", align: "center", name: "0000" },
      { text: "00:30", align: "center", name: "0030" },
      { text: "01:00", align: "center", name: "0100" },
      { text: "01:30", align: "center", name: "0130" },
      { text: "02:00", align: "center", name: "0200" },
      { text: "02:30", align: "center", name: "0230" },
      { text: "03:00", align: "center", name: "0300" },
      { text: "03:30", align: "center", name: "0330" },
      { text: "04:00", align: "center", name: "0400" },
      { text: "04:30", align: "center", name: "0430" },
      { text: "05:00", align: "center", name: "0500" },
      { text: "05:30", align: "center", name: "0530" },
      { text: "06:00", align: "center", name: "0600" },
      { text: "06:30", align: "center", name: "0630" },
      { text: "07:00", align: "center", name: "0700" },
      { text: "07:30", align: "center", name: "0730" },
      { text: "08:00", align: "center", name: "0800" },
      { text: "08:30", align: "center", name: "0830" },
      { text: "09:00", align: "center", name: "0900" },
      { text: "09:30", align: "center", name: "0930" },
      { text: "10:00", align: "center", name: "1000" },
      { text: "10:30", align: "center", name: "1030" },
      { text: "11:00", align: "center", name: "1100" },
      { text: "11:30", align: "center", name: "1130" },
      { text: "12:00", align: "center", name: "1200" },
      { text: "12:30", align: "center", name: "1230" },
      { text: "13:00", align: "center", name: "1300" },
      { text: "13:30", align: "center", name: "1330" },
      { text: "14:00", align: "center", name: "1400" },
      { text: "14:30", align: "center", name: "1430" },
      { text: "15:00", align: "center", name: "1500" },
      { text: "15:30", align: "center", name: "1530" },
      { text: "16:00", align: "center", name: "1600" },
      { text: "16:30", align: "center", name: "1630" },
      { text: "17:00", align: "center", name: "1700" },
      { text: "17:30", align: "center", name: "1730" },
      { text: "18:00", align: "center", name: "1800" },
      { text: "18:30", align: "center", name: "1830" },
      { text: "19:00", align: "center", name: "1900" },
      { text: "19:30", align: "center", name: "1930" },
      { text: "20:00", align: "center", name: "2000" },
      { text: "20:30", align: "center", name: "2030" },
      { text: "21:00", align: "center", name: "2100" },
      { text: "21:30", align: "center", name: "2130" },
      { text: "22:00", align: "center", name: "2200" },
      { text: "22:30", align: "center", name: "2230" },
      { text: "23:00", align: "center", name: "2300" },
      { text: "23:30", align: "center", name: "2330" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },

      {
        text: "Gardu Induk",
        cellsalign: "left",
        align: "center",
        datafield: "nama_gardu_induk",
        width: 150,
        pinned: true,
        editable: false,
      },
      {
        text: "Trafo",
        cellsalign: "left",
        align: "center",
        datafield: "trafo",
        editable: false,
        width: 230,
        pinned: true,
      },
      {
        text: "Pemilik",
        cellsalign: "left",
        align: "center",
        datafield: "pemilik",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "I. Max(A)",
        cellsalign: "center",
        align: "center",
        datafield: "i_max",
        // editable: false,
        pinned: true,
        width: 70,
        // cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Status CB",
        cellsalign: "center",
        align: "center",
        datafield: "status_cb",
        // cellclassname: CeilBackgroundPengukuranBebanNew,
        width: "5%",
        pinned: true,
        // editable: false,
        columntype: "dropdownlist",
        createeditor: (row: number, value: any, editor: any): void => {
          editor.jqxDropDownList({
            height: 27,
            source: statuscb,
            displayMember: "label",
            valueMember: "value",
          });
        },
      },
      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut_cell",
        width: 70,
        // editable: false,
        pinned: true,
        // cellclassname: CeilBackgroundPengukuranBebanNew,
      },
      {
        text: "Rel",
        cellsalign: "left",
        align: "center",
        // editable: false,
        datafield: "rel",
        width: 50,
        pinned: true,
        // cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "left",
        // editable: false,
        datafield: "keterangan",
        width: "10%",
        pinned: true,
        // cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_PENGUKURAN_BEBAN_3PHASE_NEWW(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const PENGUKURAN_BEBAN_PEMBANGKIT_COLUMN_3PHASE_JQWIDGET = () => {
  return {
    columngroups: [
      { text: "Arus (A)", align: "center", name: "arus" },
      { text: "Tegangan (kV)", align: "center", name: "tegangan" },
      { text: "00:00", align: "center", name: "0000" },
      { text: "00:30", align: "center", name: "0030" },
      { text: "01:00", align: "center", name: "0100" },
      { text: "01:30", align: "center", name: "0130" },
      { text: "02:00", align: "center", name: "0200" },
      { text: "02:30", align: "center", name: "0230" },
      { text: "03:00", align: "center", name: "0300" },
      { text: "03:30", align: "center", name: "0330" },
      { text: "04:00", align: "center", name: "0400" },
      { text: "04:30", align: "center", name: "0430" },
      { text: "05:00", align: "center", name: "0500" },
      { text: "05:30", align: "center", name: "0530" },
      { text: "06:00", align: "center", name: "0600" },
      { text: "06:30", align: "center", name: "0630" },
      { text: "07:00", align: "center", name: "0700" },
      { text: "07:30", align: "center", name: "0730" },
      { text: "08:00", align: "center", name: "0800" },
      { text: "08:30", align: "center", name: "0830" },
      { text: "09:00", align: "center", name: "0900" },
      { text: "09:30", align: "center", name: "0930" },
      { text: "10:00", align: "center", name: "1000" },
      { text: "10:30", align: "center", name: "1030" },
      { text: "11:00", align: "center", name: "1100" },
      { text: "11:30", align: "center", name: "1130" },
      { text: "12:00", align: "center", name: "1200" },
      { text: "12:30", align: "center", name: "1230" },
      { text: "13:00", align: "center", name: "1300" },
      { text: "13:30", align: "center", name: "1330" },
      { text: "14:00", align: "center", name: "1400" },
      { text: "14:30", align: "center", name: "1430" },
      { text: "15:00", align: "center", name: "1500" },
      { text: "15:30", align: "center", name: "1530" },
      { text: "16:00", align: "center", name: "1600" },
      { text: "16:30", align: "center", name: "1630" },
      { text: "17:00", align: "center", name: "1700" },
      { text: "17:30", align: "center", name: "1730" },
      { text: "18:00", align: "center", name: "1800" },
      { text: "18:30", align: "center", name: "1830" },
      { text: "19:00", align: "center", name: "1900" },
      { text: "19:30", align: "center", name: "1930" },
      { text: "20:00", align: "center", name: "2000" },
      { text: "20:30", align: "center", name: "2030" },
      { text: "21:00", align: "center", name: "2100" },
      { text: "21:30", align: "center", name: "2130" },
      { text: "22:00", align: "center", name: "2200" },
      { text: "22:30", align: "center", name: "2230" },
      { text: "23:00", align: "center", name: "2300" },
      { text: "23:30", align: "center", name: "2330" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Pembangkit",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "Unit Pembangkit",
        cellsalign: "left",
        align: "center",
        datafield: "nama_parent",
        width: 150,
        pinned: true,
        editable: false,
      },
      {
        text: "I. Max(A)",
        cellsalign: "center",
        align: "center",
        datafield: "i_max",
        editable: false,
        pinned: true,
        width: 70,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut_cell",
        width: 70,
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "left",
        datafield: "keterangan",
        width: "10%",
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_PENGUKURAN_BEBAN_3PHASE(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};


export const KWH_HARIAN = () => {
  return [
    ...NO(),
    { Header: 'Gardu Induk', accessor: 'point_number', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Nama', accessor: 'nama_pointtype', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'No Urut', accessor: 'path1', pinned: true, stickyLeft: 290, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Kelompok', accessor: 'path2', pinned: true, stickyLeft: 415, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Jenis', accessor: 'path3', pinned: true, stickyLeft: 565, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'FK', accessor: 'path4', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Stand Awal', accessor: 'path5', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Stand Akhir', accessor: 'durasi_alltime', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Selisih', accessor: 'durasi_uptime', minWidth: '150px', disableFilters: false, show: true },
    { Header: 'KWH', accessor: 'durasi_downtime', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Keterangan', accessor: 'keterangan', minWidth: '120px', disableFilters: false, show: true },

  ]
}
export const PESAN = () => {
  return [
    ...NO(),
    { Header: 'Tanggal', accessor: 'durasi_alltime', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Pesan', accessor: 'nama_pointtype', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Pengirim', accessor: 'path1', pinned: true, stickyLeft: 290, minWidth: '150px', disableFilters: false, show: true },

  ]
}
export const Dokumen = () => {
  return [
    // ...NO(),
    { Header: 'Nama Dokumen', accessor: 'durasi_alltime', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },

  ]
}

export const PENGUKURAN_BEBAN_GH_COLUMN_3PHASE_JQWIDGET = () => {
  return {
    columngroups: [
      { text: "Arus (A)", align: "center", name: "arus" },
      { text: "Tegangan (kV)", align: "center", name: "tegangan" },
      { text: "00:00", align: "center", name: "0000" },
      { text: "00:30", align: "center", name: "0030" },
      { text: "01:00", align: "center", name: "0100" },
      { text: "01:30", align: "center", name: "0130" },
      { text: "02:00", align: "center", name: "0200" },
      { text: "02:30", align: "center", name: "0230" },
      { text: "03:00", align: "center", name: "0300" },
      { text: "03:30", align: "center", name: "0330" },
      { text: "04:00", align: "center", name: "0400" },
      { text: "04:30", align: "center", name: "0430" },
      { text: "05:00", align: "center", name: "0500" },
      { text: "05:30", align: "center", name: "0530" },
      { text: "06:00", align: "center", name: "0600" },
      { text: "06:30", align: "center", name: "0630" },
      { text: "07:00", align: "center", name: "0700" },
      { text: "07:30", align: "center", name: "0730" },
      { text: "08:00", align: "center", name: "0800" },
      { text: "08:30", align: "center", name: "0830" },
      { text: "09:00", align: "center", name: "0900" },
      { text: "09:30", align: "center", name: "0930" },
      { text: "10:00", align: "center", name: "1000" },
      { text: "10:30", align: "center", name: "1030" },
      { text: "11:00", align: "center", name: "1100" },
      { text: "11:30", align: "center", name: "1130" },
      { text: "12:00", align: "center", name: "1200" },
      { text: "12:30", align: "center", name: "1230" },
      { text: "13:00", align: "center", name: "1300" },
      { text: "13:30", align: "center", name: "1330" },
      { text: "14:00", align: "center", name: "1400" },
      { text: "14:30", align: "center", name: "1430" },
      { text: "15:00", align: "center", name: "1500" },
      { text: "15:30", align: "center", name: "1530" },
      { text: "16:00", align: "center", name: "1600" },
      { text: "16:30", align: "center", name: "1630" },
      { text: "17:00", align: "center", name: "1700" },
      { text: "17:30", align: "center", name: "1730" },
      { text: "18:00", align: "center", name: "1800" },
      { text: "18:30", align: "center", name: "1830" },
      { text: "19:00", align: "center", name: "1900" },
      { text: "19:30", align: "center", name: "1930" },
      { text: "20:00", align: "center", name: "2000" },
      { text: "20:30", align: "center", name: "2030" },
      { text: "21:00", align: "center", name: "2100" },
      { text: "21:30", align: "center", name: "2130" },
      { text: "22:00", align: "center", name: "2200" },
      { text: "22:30", align: "center", name: "2230" },
      { text: "23:00", align: "center", name: "2300" },
      { text: "23:30", align: "center", name: "2330" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Gardu Hubung",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "GI/Penyulang",
        cellsalign: "left",
        align: "center",
        datafield: "nama_parent",
        width: 150,
        pinned: true,
        editable: false,
      },
      {
        text: "I. Max(A)",
        cellsalign: "center",
        align: "center",
        datafield: "i_max",
        editable: false,
        pinned: true,
        width: 70,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut_cell",
        width: 70,
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "left",
        datafield: "keterangan",
        width: "10%",
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_PENGUKURAN_BEBAN_3PHASE(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const PENGUKURAN_BEBAN_KP_COLUMN_3PHASE_JQWIDGET = () => {
  return {
    columngroups: [
      { text: "Arus (A)", align: "center", name: "arus" },
      { text: "Tegangan (kV)", align: "center", name: "tegangan" },
      { text: "00:00", align: "center", name: "0000" },
      { text: "00:30", align: "center", name: "0030" },
      { text: "01:00", align: "center", name: "0100" },
      { text: "01:30", align: "center", name: "0130" },
      { text: "02:00", align: "center", name: "0200" },
      { text: "02:30", align: "center", name: "0230" },
      { text: "03:00", align: "center", name: "0300" },
      { text: "03:30", align: "center", name: "0330" },
      { text: "04:00", align: "center", name: "0400" },
      { text: "04:30", align: "center", name: "0430" },
      { text: "05:00", align: "center", name: "0500" },
      { text: "05:30", align: "center", name: "0530" },
      { text: "06:00", align: "center", name: "0600" },
      { text: "06:30", align: "center", name: "0630" },
      { text: "07:00", align: "center", name: "0700" },
      { text: "07:30", align: "center", name: "0730" },
      { text: "08:00", align: "center", name: "0800" },
      { text: "08:30", align: "center", name: "0830" },
      { text: "09:00", align: "center", name: "0900" },
      { text: "09:30", align: "center", name: "0930" },
      { text: "10:00", align: "center", name: "1000" },
      { text: "10:30", align: "center", name: "1030" },
      { text: "11:00", align: "center", name: "1100" },
      { text: "11:30", align: "center", name: "1130" },
      { text: "12:00", align: "center", name: "1200" },
      { text: "12:30", align: "center", name: "1230" },
      { text: "13:00", align: "center", name: "1300" },
      { text: "13:30", align: "center", name: "1330" },
      { text: "14:00", align: "center", name: "1400" },
      { text: "14:30", align: "center", name: "1430" },
      { text: "15:00", align: "center", name: "1500" },
      { text: "15:30", align: "center", name: "1530" },
      { text: "16:00", align: "center", name: "1600" },
      { text: "16:30", align: "center", name: "1630" },
      { text: "17:00", align: "center", name: "1700" },
      { text: "17:30", align: "center", name: "1730" },
      { text: "18:00", align: "center", name: "1800" },
      { text: "18:30", align: "center", name: "1830" },
      { text: "19:00", align: "center", name: "1900" },
      { text: "19:30", align: "center", name: "1930" },
      { text: "20:00", align: "center", name: "2000" },
      { text: "20:30", align: "center", name: "2030" },
      { text: "21:00", align: "center", name: "2100" },
      { text: "21:30", align: "center", name: "2130" },
      { text: "22:00", align: "center", name: "2200" },
      { text: "22:30", align: "center", name: "2230" },
      { text: "23:00", align: "center", name: "2300" },
      { text: "23:30", align: "center", name: "2330" },
    ],
    columns: [
      {
        text: "No",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      {
        text: "Tanggal",
        cellsalign: "center",
        align: "center",
        datafield: "datum",
        width: 140,
        pinned: true,
        editable: false,
      },
      {
        text: "Keypoint",
        cellsalign: "left",
        align: "center",
        datafield: "nama_lokasi",
        editable: false,
        pinned: true,
        width: 100,
      },
      {
        text: "GI/Penyulang",
        cellsalign: "left",
        align: "center",
        datafield: "nama_parent",
        width: 150,
        pinned: true,
        editable: false,
      },
      {
        text: "I. Max(A)",
        cellsalign: "center",
        align: "center",
        datafield: "i_max",
        editable: false,
        pinned: true,
        width: 70,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut_cell",
        width: 70,
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      {
        text: "Keterangan",
        cellsalign: "left",
        align: "left",
        datafield: "keterangan",
        width: "10%",
        pinned: true,
        cellclassname: CeilBackgroundPengukuranBebanNew,
      },

      // ...UP3_JQWidget(),
      // ...ULP_JQWidget(),
      // {
      //   text: 'Pemilik', cellsalign: 'right', align: 'center', datafield: 'pemilik', editable: false, width: 140
      // },

      ...MORE_PENGUKURAN_BEBAN_3PHASE(),
    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};

export const UID_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      // ...DATETIME_JQWidget(),
      { text: 'Waktu', datafield: 'jam', width: '150', pinned: true, cellsalign: 'left', align: 'center', },
      { text: 'Beban Rencana (MW)', datafield: 'beban_p', width: '150', pinned: true, cellsalign: 'left', align: 'center', },
      { text: 'Adj (%)', datafield: 'beban_adj', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
      { text: 'Beban Rencana (MW) + Adj', datafield: 'beban_p_adj', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
    ]
  }
}

export const DCC_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: 50,
        pinned: true,
        editable: false,
      },
      // ...DATETIME_JQWidget(),
      { text: 'Waktu', datafield: 'jam', width: '150', pinned: true, cellsalign: 'left', align: 'center', },
      { text: 'Beban Rencana (MW) BARAT', datafield: 'beban_p', width: '150', pinned: true, cellsalign: 'left', align: 'center', },
      { text: 'Adj (%) BARAT', datafield: 'beban_adj', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
      { text: 'Beban Rencana (MW) + Adj BARAT', datafield: 'beban_p_adj', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
      { text: 'Beban Rencana (MW) TIMUR', datafield: 'timur_customer_name', width: '150', pinned: true, cellsalign: 'left', align: 'center', },
      { text: 'Adj (%) TIMUR', datafield: 'timur_fk', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
      { text: 'Beban Rencana (MW) + Adj TIMUR', datafield: 'timur_kwh_prev', width: '150', cellsalign: 'left', align: 'center', columngroup: "stand_awal" },
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
    ]
  }
}

export const PELANGGAN_BULAN = () => {

  return {

    columns: [
      {
        text: "NO",
        cellsalign: "center",
        align: "center",
        datafield: "number",
        width: '3%',
        pinned: true,
        editable: false,
      },
      {
        text: "NAMA LOKASI",
        cellsalign: "center",
        align: "center",
        datafield: "nama_lokasi",
        width: '12%',
        pinned: true,
        editable: false,
      },
      // {
      //   text: "JENIS GGN",
      //   cellsalign: "center",
      //   align: "center",
      //   datafield: "jenis_gangguan",
      //   width: '7%',
      //   pinned: true,
      // },
      {
        text: "JAN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt01",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "FEB",
        cellsalign: "center",
        align: "center",
        datafield: "tgt02",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "MAR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt03",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "APR",
        cellsalign: "center",
        align: "center",
        datafield: "tgt04",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "MEI",
        cellsalign: "center",
        align: "center",
        datafield: "tgt05",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUN",
        cellsalign: "center",
        align: "center",
        datafield: "tgt06",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "JUL",
        cellsalign: "center",
        align: "center",
        datafield: "tgt07",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "AGU",
        cellsalign: "center",
        align: "center",
        datafield: "tgt08",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "SEP",
        cellsalign: "center",
        align: "center",
        datafield: "tgt09",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "OKT",
        cellsalign: "center",
        align: "center",
        datafield: "tgt10",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "NOV",
        cellsalign: "center",
        align: "center",
        datafield: "tgt11",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },
      {
        text: "DES",
        cellsalign: "center",
        align: "center",
        datafield: "tgt12",
        width: '4%',
        // pinned: true,
        // cellclassname: CeilBackgroundTargetBulanan,
      },


    ],
    dataField: [...NO_DATAFIELD_JQWidget()],
  };
};