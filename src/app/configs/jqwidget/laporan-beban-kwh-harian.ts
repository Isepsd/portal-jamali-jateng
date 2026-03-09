import { DATE_JQWidget, NO_JQWidget } from "./_more-jqwidget.column.config"
import { DATETIME_DATAFIELD_JQWidget, NO_DATAFIELD_JQWidget, GARDU_INDUK_DATAFIELD_JQWidget } from "./_more-jqwidget.datafield.config"
import { cdnUrl } from '@app/helper/cdn.helper';


export const BEBAN_KWH_HARIAN_HARIAN_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      ...NO_JQWidget(),
      ...DATE_JQWidget(),
      // ...GARDU_INDUK_JQWidget(),
      // ...PENYULANG_JQWidget(),
      {
        text: "Nama Gardu induk",
        cellsalign: "center",
        align: "center",
        datafield: "nama_gardu_induk",
        width: '10%',
        pinned: false,
      },
      {
        text: "Nama Penyulang",
        cellsalign: "center",
        align: "center",
        datafield: "nama_penyulang",
     width: '10%',
        pinned: false,
      },
      {
        text: "No Urut",
        cellsalign: "center",
        align: "center",
        datafield: "no_urut",
       width: '10%',
        pinned: false,
      },
      // {
      //   text: "Kelompok",
      //   cellsalign: "center",
      //   align: "center",
      //   datafield: "kelompok",
      //   width: 100,
      //   pinned: false,
      // },
      {
        text: "Jenis Ukur",
        cellsalign: "center",
        align: "center",
        datafield: "jenis_ukur",
        width: '10%',
        pinned: false,
      },
      {
        text: "FK",
        cellsalign: "center",
        align: "center",
        datafield: "faktor_kali",
       width: '10%',
        pinned: false,
      },
      {
        text: "Stand Awal",
        cellsalign: "center",
        align: "center",
        datafield: "stand_awal",
       width: '10%',
        pinned: false,
      },
      {
        text: "Stand Akhir",
        cellsalign: "center",
        align: "center",
        datafield: "stand_akhir",
        width: '10%',
        pinned: false,
      },
      {
        text: "Selisih",
        cellsalign: "center",
        align: "center",
        datafield: "f_pemakaian",
       width: '10%',
        pinned: false,
      },
      {
        text: "KWH",
        cellsalign: "center",
        align: "center",
        datafield: "kwh",
        width: '10%',
        pinned: false,
      },
      // {
      //   text: "Keterangan",
      //   cellsalign: "center",
      //   align: "center",
      //   datafield: "keterangan",
      //   width: 100,
      //   pinned: false,
      // },
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...GARDU_INDUK_DATAFIELD_JQWidget(),
      
    ],

  }
}

export const DOKUMEN = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'keterangan', type: 'string' },
     ],
    columns: [
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      {
        text: 'Nama File',
        datafield: 'keterangan',
        width: '47%',
        editable: false,
        align: 'center', // Untuk menengahkan judul kolom
        cellsalign: 'center', // Untuk menengahkan isi kolom
        cellsRenderer: function (row: any, column: any, value: any, defaultHtml: any, columnSettings: any, rowData: any) {
          const fullUrl = cdnUrl(rowData.nama); // Ganti dengan URL yang sesuai jika diperlukan
          const HexColor = '#1e0fbe'; // Hex code for blue

          return `<div style="text-align: center;">
                    <a href="${fullUrl}" target="_blank" style="color: ${HexColor}; display: inline-block; width: 100%; height: 100%; line-height: 30px; text-align: center; pointer-events: auto;">
                      ${value}
                    </a>
                  </div>`;
        }
      },
      ]
  };
};

export const PESAN = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'datum_sent', type: 'date' },
      { name: 'msg', type: 'string' },
      { name: 'nomor', type: 'string' },
      { name: 'no_kontak', type: 'string' },
    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      { text: 'Tanggal Kirim', cellsalign: 'center', align: 'center', datafield: 'datum_sent', width: 200, pinned: false, filterable:false },
      { text: 'Pesan', cellsalign: 'center', align: 'center', datafield: 'msg', width: 400, pinned: false, filterable:false },
      { text: 'Kirim Ke', cellsalign: 'center', align: 'center', datafield: 'nama_kontak', width: 200, pinned: false, filterable:false },
    ]
  };
};

