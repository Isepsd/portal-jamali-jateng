
import { ACTION_COLUMN, NO } from "../../_more.columns.config"
export const GANGGUAN_REKAP_PADAM = () => {
  return [
    ...NO(),
    { Header: 'Aksi', accessor: 'action', minWidth: '170px', disableFilters: true, show: true },
    { Header: 'Hari/Tanggal', accessor: 'date', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'No Event', accessor: 'no_event', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Key Point/GI/GH', accessor: 'keypoint', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'No APKT', accessor: 'no_apkt', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Photo', accessor: 'photo', minWidth: '220px', disableFilters: true, show: true },
    { Header: 'Status', accessor: 'status', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Jam Lepas', accessor: 'jam_buka', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Trip', accessor: 'jam_trip', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Tutup', accessor: 'jam_tutup', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Normal', accessor: 'jam_normal', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Beban Padam', accessor: 'beban_padam', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Durasi', accessor: 'durasi', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'ENS (kWh)', accessor: 'ens', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Indikasi', accessor: 'indikasi', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Kategori', accessor: 'kategori', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'R', accessor: 'r', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'S', accessor: 's', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'T', accessor: 't', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'N', accessor: 'n', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'UP3', accessor: 'up3', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'ULP', accessor: 'ulp', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Lat', accessor: 'lat', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Lon', accessor: 'lon', minWidth: '200px', disableFilters: true, show: true },
  ]
}
export const GANGGUAN_REKAP_PADAM_NEW = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: '50px', pinned: true, stickyLeft: 0,disableSortBy: true, disableFilters: true, show: true, fixed: true },
    { Header: 'Aksi', accessor: 'action', minWidth: '20px',pinned: true, stickyLeft: 50, disableSortBy: true,maxWidth: '20px', canFilter: false, show: true, hideColumn: false , disableFilters: true,},
   

    {
      Header: "Tanggal Gangguan",
      accessor: "date",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Area(UP3)",
      accessor: "up3_id",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Penyulang",
      accessor: "penyulang",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "ULP",
      accessor: "ulp",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Penyebab Gangguan",
      accessor: "penyebab_gangguan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Tiktik Gangguan",
      accessor: "titik_gangguan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Zona",
      accessor: "zone",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Proteksi",
      accessor: "proteksi_gangguan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
      
    },

    {
      Header: "Kinerja",
      accessor: "status",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },

    {
      Header: "Dibuat Pada",
      accessor: "created_at",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    }
  
  ];
};
export const GANGGUAN_REKAP_PADAM_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'penyebab_gangguan_id', type: 'string' },
      { name: 'penyulang_id', type: 'string' },
      { name: 'date', type: 'string' },
      { name: 'up3_id', type: 'string' },
      { name: 'penyulang', type: 'string' },
      { name: 'ulp', type: 'string' },
      { name: 'penyebab_gangguan', type: 'string' },
      { name: 'titik_gangguan', type: 'string' },
      { name: 'zone', type: 'string' },
      { name: 'proteksi_gangguan', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'created_at', type: 'string' },

    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Tanggal Gangguan', datafield: 'date', width: '13%', editable: false },
      { text: 'Area(UP3)', datafield: 'up3_id', width: '13%', editable: false },
      { text: 'Penyulang', datafield: 'penyulang', width: '13%', editable: false },
      { text: 'ULP', datafield: 'ulp', width: '13%', editable: false },
      { text: 'Penyebab Gangguan', datafield: 'penyebab_gangguan', width: '13%', editable: false },
      { text: 'Tiktik Gangguan', datafield: 'titik_gangguan', width: '13%', editable: false },
      { text: 'Zona', datafield: 'zone', width: '13%', editable: false },
      { text: 'Proteksi', datafield: 'proteksi_gangguan', width: '13%', editable: false },
      { text: 'Kinerja', datafield: 'status', width: '13%', editable: false },
      { text: 'Dibuat Pada', datafield: 'created_at', width: '13%', editable: false },
    
    ],
  };
};
export const GANGGUAN_DETAIL_ENTRI_MODAL_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'jam', type: 'string' },
      { name: 'eksekusi_gangguan', type: 'string' },
      { name: 'peralatan', type: 'string' },
      { name: 'lokasi', type: 'string' },
      { name: 'gardu_padam', type: 'string' },
      { name: 'arus', type: 'string' },
 
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Tanggal', datafield: 'tanggal', width: '13%', editable: false },
      { text: 'Jam', datafield: 'jam', width: '13%', editable: false },
      { text: 'uraian', datafield: 'eksekusi_gangguan', width: '13%', editable: false },
      { text: 'Peralatan', datafield: 'peralatan', width: '13%', editable: false },
      { text: 'Nama', datafield: 'lokasi', width: '13%', editable: false },
      { text: 'Gardu Padam', datafield: 'gardu_padam', width: '13%', editable: false },
      { text: 'Arus', datafield: 'arus', width: '13%', editable: false },
      
    
    ],
  };
};
export const GANGGUAN_DETAIL_ENTRI_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'gangguan_penyulang_id', type: 'string' },
      { name: 'dispatcher', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'eksekusi_gangguan', type: 'string' },
      { name: 'peralatan', type: 'string' },
      { name: 'lokasi', type: 'string' },
      { name: 'gardu_padam', type: 'string' },
      { name: 'arus', type: 'string' },
      { name: 'rele_kerja', type: 'string' },
      { name: 'remote_gangguan', type: 'string' },
      { name: 'titik_manuver', type: 'string' },
      { name: 'arus_r', type: 'string' },
      { name: 'arus_s', type: 'string' },
      { name: 'arus_t', type: 'string' },
      { name: 'arus_n', type: 'string' },
      { name: 'ens', type: 'string' },
     

    ],
    columngroups: [
      { text: 'Arus Gangguan (A)', align: 'center', name: 'arusgangguan' },
    
    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      { text: 'Dispatcher', datafield: 'dispatcher', width: 140, editable: false, },
      { text: 'Tanggal', datafield: 'tanggal', width: 140, editable: false, },
      { text: 'Uraian', datafield: 'eksekusi_gangguan', width: 140, editable: false, },
      { text: 'Peralatan', datafield: 'peralatan', width: 120, editable: false, },
      { text: 'Nama', datafield: 'lokasi', width: 140, editable: false, },
      { text: 'Gardu Padam', datafield: 'gardu_padam', width: 140, editable: false, },
      { text: 'Arus (A)', datafield: 'arus', width: 100, editable: false, },
      { text: 'Rele Kerja', datafield: 'rele_kerja', width: 140, editable: false, },
      { text: 'Remote', datafield: 'remote_gangguan', width: 120, editable: false, },
      { text: 'Manuver', datafield: 'titik_manuver', width: 140, editable: false, },
      
      { text: 'R', columngroup: 'arusgangguan', datafield: 'arus_r', width: 50, editable: false, },
      { text: 'S', columngroup: 'arusgangguan', datafield: 'arus_s', width: 50, editable: false, },
      { text: 'T', columngroup: 'arusgangguan', datafield: 'arus_t', width: 50, editable: false, },
      { text: 'N', columngroup: 'arusgangguan', datafield: 'arus_n', width: 50, editable: false, },
     
      { text: 'ENS', datafield: 'ens', width: 100, editable: false,  },
   

    ]
  };
};
export const GANGGUAN_DETAIL_TRAFO_GI_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'id_gi', type: 'string' },
      { name: 'id_trafo', type: 'string' },
      { name: 'nama_gi', type: 'string' },
      { name: 'nama_trafo', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_nyala', type: 'string' },
      { name: 'lama_padam', type: 'string' },
      { name: 'wilayah_padam', type: 'string' },
     

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      { text: 'Status', datafield: 'status', width: 50, editable: false,
        cellsRenderer: function (row: any, column: any, value: any) {
          if (value === "Padam") {
            return '<div style="background-color: red; color: white;">' + value + '</div>';
          } else{
              return '<div style="background-color: green; color: white;">' + value + '</div>';
            }
        }
       },
      { text: 'GI', datafield: 'nama_gi', width: 200, editable: false, },
      { text: 'No Trafo', datafield: 'nama_trafo', width: 140, editable: false, },
      { text: 'Waktu Padam', datafield: 'jam_padam', width: 140, editable: false, },
      { text: 'Waktu Nyala', datafield: 'jam_nyala', width: 140, editable: false, },
      { text: 'Lama Padam (Menit)', datafield: 'lama_padam', width: 140, editable: false, },
      { text: 'Wilayah Padam', datafield: 'wilayah_padam', width: 400, editable: false, },
     ]
  };
};

export const GANGGUAN_DETAIL_TRAFO_GI_GRID_NEW = () => {
  return [

    // ...NO(),
    // ...ACTION_COLUMN(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, fixed: true, disableSortBy: true },
    { Header: 'Status', accessor: 'status', minWidth: '150px', disableFilters: true, show: true,
      cellsRenderer: function (row: any, column: any, value: any) {
        if (value === "Padam") {
          return '<div style="background-color: red; color: white;">' + value + '</div>';
        } else{
            return '<div style="background-color: green; color: white;">' + value + '</div>';
          }
      }
     },
    { Header: 'GI', accessor: 'nama_gi', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'No Trafo', accessor: 'nama_trafo', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Waktu Padam', accessor: 'jam_padam', minWidth: '150px', disableFilters: true, show: true },
    {
      Header: 'Waktu Nyala', accessor: 'jam_nyala', minWidth: '150px', disableFilters: true, show: true,
    },
    { Header: 'Lama Padam (Menit)', accessor: 'lama_padam', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Wilayah Padam', accessor: 'wilayah_padam', minWidth: '150px', disableFilters: true, show: true },
    ]
}

export const GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'id_gi', type: 'string' },
      { name: 'id_trafo', type: 'string' },
      { name: 'id_feeder', type: 'string' },
      { name: 'nama_gi', type: 'string' },
      { name: 'nama_trafo', type: 'string' },
      { name: 'nama_penyulang', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_nyala', type: 'string' },
      { name: 'lama_padam', type: 'string' },
      { name: 'beban_a', type: 'string' },
      { name: 'wilayah_padam', type: 'string' },
     

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      { text: 'Status', datafield: 'status', width: 50, editable: false,
        cellsRenderer: function (row: any, column: any, value: any) {
          if (value === "Padam") {
            return '<div style="background-color: red; color: white;">' + value + '</div>';
          } else{
              return '<div style="background-color: green; color: white;">' + value + '</div>';
            }
        }
       },
      { text: 'GI', datafield: 'nama_gi', width: 200, editable: false, },
      { text: 'No Trafo', datafield: 'nama_trafo', width: 140, editable: false, },
      { text: 'Penyulang', datafield: 'nama_penyulang', width: 140, editable: false, },
      { text: 'Waktu Padam', datafield: 'jam_padam', width: 140, editable: false, },
      { text: 'Waktu Nyala', datafield: 'jam_nyala', width: 140, editable: false, },
      { text: 'Lama Padam (Menit)', datafield: 'lama_padam', width: 140, editable: false, },
      { text: 'Beban A', datafield: 'beban_a', width: 140, editable: false, },
      { text: 'Wilayah Padam', datafield: 'wilayah_padam', width: 400, editable: false, },
     ]
  };
};

export const GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID_NEW = () => {
  return [

    // ...NO(),
    // ...ACTION_COLUMN(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, fixed: true, disableSortBy: true },
    { Header: 'Status', accessor: 'status', minWidth: '150px', disableFilters: true, show: true,
      cellsRenderer: function (row: any, column: any, value: any) {
        if (value === "Padam") {
          return '<div style="background-color: red; color: white;">' + value + '</div>';
        } else{
            return '<div style="background-color: green; color: white;">' + value + '</div>';
          }
      }
     },
    { Header: 'GI', accessor: 'nama_gi', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'No Trafo', accessor: 'nama_trafo', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Penyulang', accessor: 'nama_penyulang', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Waktu Padam', accessor: 'jam_padam', minWidth: '150px', disableFilters: true, show: true },
    {
      Header: 'Waktu Nyala', accessor: 'jam_nyala', minWidth: '150px', disableFilters: true, show: true,
    },
    { Header: 'Lama Padam (Menit)', accessor: 'lama_padam', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Beban A', accessor: 'beban_a', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Wilayah Padam', accessor: 'wilayah_padam', minWidth: '150px', disableFilters: true, show: true },
    ]
}

export const GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'kode_lokasi', type: 'string' },
      // { name: 'nama_trafo', type: 'string' },
      { name: 'id_trafo', type: 'string' },
      { name: 'nama_penyulang', type: 'string' },
      { name: 'id_feeder', type: 'string' },
      { name: 'feeder', type: 'string' },
      { name: 'id_gardu', type: 'string' },
      { name: 'gardu', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_nyala', type: 'string' },
      { name: 'lama_padam', type: 'string' },
      { name: 'nama_area', type: 'string' },
      { name: 'wilayah_padam', type: 'string' },
     

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'NO', datafield: 'number', width: 50, editable: false, },
      { text: 'Status', datafield: 'status', width: 50, editable: false,
        cellsRenderer: function (row: any, column: any, value: any) {
          if (value === "Padam") {
            return '<div style="background-color: red; color: white;">' + value + '</div>';
          } else{
              return '<div style="background-color: green; color: white;">' + value + '</div>';
            }
        }
       },
      { text: 'Kode', datafield: 'kode_lokasi', width: 200, editable: false, },
      // { text: 'No Trafo', datafield: 'nama_trafo', width: 140, editable: false, },
      { text: 'Penyulang', datafield: 'nama_penyulang', width: 140, editable: false, },
      { text: 'Gardu', datafield: 'nama_gardu', width: 140, editable: false, },
      { text: 'Waktu Padam', datafield: 'jam_padam', width: 140, editable: false, },
      { text: 'Waktu Nyala', datafield: 'jam_nyala', width: 140, editable: false, },
      { text: 'Lama Padam (Menit)', datafield: 'lama_padam', width: 140, editable: false, },
      { text: 'Area', datafield: 'nama_area', width: 140, editable: false, },
      { text: 'Alamat', datafield: 'wilayah_padam', width: 400, editable: false, },
     ]
  };
};

export const GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID_NEW = () => {
  return [

    // ...NO(),
    // ...ACTION_COLUMN(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, fixed: true, disableSortBy: true },
    { Header: 'Status', accessor: 'status', minWidth: '150px', disableFilters: true, show: true,
      cellsRenderer: function (row: any, column: any, value: any) {
        if (value === "Padam") {
          return '<div style="background-color: red; color: white;">' + value + '</div>';
        } else{
            return '<div style="background-color: green; color: white;">' + value + '</div>';
          }
      }
     },
    { Header: 'Kode', accessor: 'kode_lokasi', minWidth: '150px', disableFilters: true, show: true },
    // { Header: 'No Trafo', accessor: 'nama_trafo', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Penyulang', accessor: 'nama_penyulang', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Gardu', accessor: 'nama_gardu', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Waktu Padam', accessor: 'jam_padam', minWidth: '150px', disableFilters: true, show: true },
    {
      Header: 'Waktu Nyala', accessor: 'jam_nyala', minWidth: '150px', disableFilters: true, show: true,
    },
    { Header: 'Lama Padam (Menit)', accessor: 'lama_padam', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Area', accessor: 'nama_area', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Alamat', accessor: 'wilayah_padam', minWidth: '150px', disableFilters: true, show: true },
    ]
}

export const GANGGUAN_REKAP_PADAM_SISTEM = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'gangguan_sistem_id', type: 'string' },
      { name: 'jenis_gangguan', type: 'string' },
      { name: 'penyebab_gangguan', type: 'string' },
      { name: 'beban_a', type: 'string' },
      { name: 'beban_mw', type: 'string' },
      { name: 'ens', type: 'string' },
      { name: 'rupiah', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'created_at', type: 'string' },
    
     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Jenis Gangguan', datafield: 'jenis_gangguan', width: '13%', editable: false },
      { text: 'Penyebab Gangguan', datafield: 'penyebab_gangguan', width: '13%', editable: false },
      { text: 'Beban A', datafield: 'beban_a', width: '13%', editable: false },
      { text: 'Beban MW', datafield: 'beban_mw', width: '13%', editable: false },
      { text: 'ENS', datafield: 'ens', width: '13%', editable: false },
      { text: 'Rupiah', datafield: 'rupiah', width: '13%', editable: false },
      { text: 'Status', datafield: 'status', width: '13%', editable: false },
      { text: 'Tanggal', datafield: 'tanggal', width: '13%', editable: false },
      // { text: 'Dibua', datafield: 'kinerja', width: '13%', editable: false },
      { text: 'Dibuat Pada', datafield: 'created_at', width: '13%', editable: false },
    
    ],
  };
};

export const GANGGUAN_REKAP_PADAM_UFR = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'gangguan_sistem_id', type: 'string' },
      { name: 'jenis_gangguan', type: 'string' },
      { name: 'penyebab_gangguan_id', type: 'string' },
      { name: 'penyebab_gangguan', type: 'string' },
      { name: 'hz', type: 'string' },
      { name: 'beban_mw', type: 'string' },
      { name: 'ens', type: 'string' },
      { name: 'rupiah', type: 'string' },
      { name: 'tahap', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'created_at', type: 'string' },
    
     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Tanggal', datafield: 'tanggal', width: '20%', editable: false },
      { text: 'Penyebab Gangguan', datafield: 'penyebab_gangguan_id', width: '20%', editable: false },
      { text: 'Tahap', datafield: 'tahap', width: '20%', editable: false },
      { text: 'HZ', datafield: 'hz', width: '20%', editable: false },
    
    ],
  };
};

export const GANGGUAN_REKAP_PADAM_OLS = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'gangguan_sistem_id', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'penyebab_gangguan_id', type: 'string' },
      { name: 'penyebab_gangguan', type: 'string' },
      // { name: 'gangguan_sistem_id', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Tanggal', datafield: 'tanggal', width: '13%', editable: false },
      { text: 'Penyebab Gangguan', datafield: 'penyebab_gangguan', width: '74%', editable: false },
     
    ],
  };
};

export const REF_PENYULANG = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id_ref_lokasi', type: 'string' },
      { name: 'nama_lokasi', type: 'string' },
      // { name: 'gangguan_sistem_id', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Penyulang', datafield: 'nama_lokasi', width: '20%', editable: false },
     
    ],
  };
};

export const REF_GARDU_EDIT = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id_ref_lokasi', type: 'string' },
      { name: 'nama_lokasi', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'penyulang', type: 'string' },
      { name: 'gardu_induk', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_nyala', type: 'string' },
      { name: 'alamat', type: 'string' },
      // { name: 'gangguan_sistem_id', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '5%', editable: false },
      { text: 'Status', datafield: 'status', width: 50, editable: false,
        cellsRenderer: function (row: any, column: any, value: any) {
          if (value === "Padam") {
            return '<div style="background-color: red; color: white;">' + value + '</div>';
          } else{
              return '<div style="background-color: green; color: white;">' + value + '</div>';
            }
        }
       },
      { text: 'GD', datafield: 'nama_lokasi', width: '10%', editable: false },
      { text: 'Penyulang', datafield: 'penyulang', width: '10%', editable: false },
      { text: 'Gardu Induk', datafield: 'gardu_induk', width: '10%', editable: false },
      { text: 'Jam Padam', datafield: 'jam_padam', width: '10%', editable: false },
      { text: 'Jam Nyala', datafield: 'jam_nyala', width: '10%', editable: false },
      { text: 'Alamat', datafield: 'alamat', width: '30%', editable: false },
     
    ],
  };
};

export const REF_GARDU = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id_ref_lokasi', type: 'string' },
      { name: 'nama_lokasi', type: 'string' },
      { name: 'penyulang', type: 'string' },
      { name: 'gardu_induk', type: 'string' },
      { name: 'alamat', type: 'string' },
      // { name: 'gangguan_sistem_id', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '5%', editable: false },
      { text: 'GD', datafield: 'nama_lokasi', width: '10%', editable: false },
      { text: 'Penyulang', datafield: 'penyulang', width: '10%', editable: false },
      { text: 'Gardu Induk', datafield: 'gardu_induk', width: '10%', editable: false },
      { text: 'Alamat', datafield: 'alamat', width: '30%', editable: false },
     
    ],
  };
};

export const GANGGUAN_REKAP_PADAM_TRAFO_GI = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      // { name: 'gangguan_sistem_id', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'id_gangguan', type: 'string' },
      { name: 'no_ggn', type: 'string' },
      { name: 'gardu_induk_id', type: 'string' },
      { name: 'trafo_id', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'nama_gardu_induk', type: 'string' },
      { name: 'nama_trafo', type: 'string' },
      { name: 'nama_kategori_ggn', type: 'string' },
      { name: 'nama_penyebab_ggn', type: 'string' },
      { name: 'gardu', type: 'string' },
      { name: 'kode', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_normal', type: 'string' },
      { name: 'lama_padam', type: 'string' },
      { name: 'penyebab_ggn_id', type: 'string' },
      // { name: 'no_gangguan', type: 'string' },
      // { name: 'kode_gangguan', type: 'string' },
      { name: 'sisi_ggn', type: 'string' },
      { name: 'kategori_ggn_id', type: 'string' },
      { name: 'keterangan_ggn', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'Status Listrik', datafield: 'status', width: '5%', editable: false,
        cellsRenderer: function (row: any, column: any, value: any) {
          if (value === "Padam") {
            return '<div style="background-color: red; color: white;">' + value + '</div>';
          } else{
              return '<div style="background-color: green; color: white;">' + value + '</div>';
            }
        }
       },
      { text: 'No Gangguan', datafield: 'no_ggn', width: '13%', editable: false },
      { text: 'GI', datafield: 'nama_gardu_induk', width: '20%', editable: false },
      // { text: 'No Trafo', datafield: 'nama_trafo', width: '20%', editable: false },
      { text: 'Tanggal', datafield: 'tanggal', width: '20%', editable: false },
      { text: 'Jam Padam', datafield: 'jam_padam', width: '20%', editable: false },
      { text: 'Jam Nyala', datafield: 'jam_normal', width: '20%', editable: false },
      { text: 'Lama Padam (menit)', datafield: 'lama_padam', width: '20%', editable: false },
      { text: 'Penyebab Gangguan', datafield: 'nama_penyebab_ggn', width: '20%', editable: false },
      { text: 'Sisi Gangguan', datafield: 'sisi_ggn', width: '20%', editable: false },
      // { text: 'Kode Gangguan', datafield: 'kode_ggn', width: '20%', editable: false },
      // { text: 'Nama Gangguan', datafield: 'nama_gangguan', width: '20%', editable: false },
      { text: 'Kategori Gangguan', datafield: 'nama_kategori_ggn', width: '20%', editable: false },
      { text: 'Keterangan', datafield: 'keterangan_ggn', width: '20%', editable: false },
    ],
  };
};

export const GANGGUAN_REKAP_PADAM_TRAFO_GI_NEW = () => {
  return [

    ...NO(),
    ...ACTION_COLUMN(),
    { Header: 'Status Listrik', accessor: 'status', minWidth: '150px', disableFilters: true, show: true,
      cellsRenderer: function (row: any, column: any, value: any) {
        if (value === "Padam") {
          return '<div style="background-color: red; color: white;">' + value + '</div>';
        } else{
            return '<div style="background-color: green; color: white;">' + value + '</div>';
          }
      }
     },
    { Header: 'No Gangguan', accessor: 'no_ggn', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'GI', accessor: 'nama_gardu_induk', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Tanggal', accessor: 'tanggal', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Jam Padam', accessor: 'jam_padam', minWidth: '150px', disableFilters: true, show: true },
    {
      Header: 'Jam Nyala', accessor: 'jam_normal', minWidth: '150px', disableFilters: true, show: true,
    },
    { Header: 'Lama Padam (menit)', accessor: 'lama_padam', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Penyebab Gangguan', accessor: 'nama_penyebab_ggn', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Sisi Gangguan', accessor: 'sisi_ggn', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Kategori Gangguan', accessor: 'nama_kategori_ggn', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Keterangan', accessor: 'keterangan_ggn', minWidth: '150px', disableFilters: true, show: true },
  ]
}

export const GANGGUAN_REKAP_PADAM_CBOG = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id', type: 'string' },
      { name: 'id_gangguan', type: 'string' },
      { name: 'no_ggn', type: 'string' },
      { name: 'gardu_induk_id', type: 'string' },
      { name: 'trafo_id', type: 'string' },
      { name: 'dokumen', type: 'string' },
      { name: 'tanggal', type: 'string' },
      { name: 'jenis_trip', type: 'string' },
      { name: 'trip', type: 'string' },
      { name: 'jenis_jaringan', type: 'string' },
      { name: 'nama_gardu_induk', type: 'string' },
      { name: 'nama_area', type: 'string' },
      { name: 'nama_penyulang', type: 'string' },
      { name: 'nama_kategori_ggn', type: 'string' },
      { name: 'nama_penyebab_ggn', type: 'string' },
      { name: 'gardu', type: 'string' },
      { name: 'kode', type: 'string' },
      { name: 'jam_padam', type: 'string' },
      { name: 'jam_normal', type: 'string' },
      { name: 'lama_padam', type: 'string' },
      { name: 'recovery_time', type: 'string' },
      { name: 'penyebab_ggn_id', type: 'string' },
      // { name: 'no_gangguan', type: 'string' },
      // { name: 'kode_gangguan', type: 'string' },
      { name: 'sisi_ggn', type: 'string' },
      { name: 'kategori_ggn_id', type: 'string' },
      { name: 'keterangan_ggn', type: 'string' },

     
    ],
    columns: [
      { text: 'NO', datafield: 'number', width: '3%', editable: false },
      { text: 'No Gangguan', datafield: 'no_ggn', width: '13%', editable: false },
      { text: 'Area', datafield: 'nama_area', width: '20%', editable: false },
      { text: 'GI', datafield: 'nama_gardu_induk', width: '20%', editable: false },
      { text: 'Penyulang', datafield: 'nama_penyulang', width: '20%', editable: false },
      { text: 'Dokumen', datafield: 'dokumen', width: '20%', editable: false },
      { text: 'Jenis Trip', datafield: 'jenis_trip', width: '20%', editable: false },
      { text: 'Trip', datafield: 'trip', width: '20%', editable: false },
      { text: 'Jenis Jaringan', datafield: 'jenis_jaringan', width: '20%', editable: false },
      { text: 'Jam Keluar', datafield: 'jam_padam', width: '20%', editable: false },
      { text: 'Jam Masuk', datafield: 'jam_normal', width: '20%', editable: false },
      { text: 'Lama Padam (menit)', datafield: 'lama_padam', width: '20%', editable: false },
      { text: 'Recovery Time (menit)', datafield: 'recovery_time', width: '20%', editable: false },
      { text: 'Jam Nyala Gardu', datafield: 'tanggal', width: '20%', editable: false },
      { text: 'Lama Normal CBO/REC/SSO', datafield: 'sisi_ggn', width: '20%', editable: false },
      { text: 'Beban', datafield: 'nama_kategori_ggn', width: '20%', editable: false },
      { text: 'Relay', datafield: 'keterangan_ggn', width: '20%', editable: false },
    ],
  };
};

export const GANGGUAN_REKAP_PADAM_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id_trans_ep', type: 'number' },
      { name: 'date', type: 'number' },
      { name: 'no_event', type: 'string' },
      { name: 'keypoint', type: 'string' },
      { name: 'no_apkt', type: 'number' },
      { name: 'photo', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'jam_buka', type: 'string' },
      { name: 'jam_trip', type: 'string' },
      { name: 'jam_tutup', type: 'string' },
      { name: 'jam_normal', type: 'string' },
      { name: 'beban_padam', type: 'string' },
      { name: 'durasi', type: 'string' },
      { name: 'ens', type: 'string' },
      { name: 'indikasi', type: 'string' },
      { name: 'kategori', type: 'string' },
      { name: 'r', type: 'string' },
      { name: 's', type: 'string' },
      { name: 't', type: 'string' },
      { name: 'n', type: 'string' },
      { name: 'up3', type: 'string' },
      { name: 'ulp', type: 'string' },
      { name: 'lat', type: 'string' },
      { name: 'lon', type: 'string' },
     
      
      
    
    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
    { text: 'No', datafield: 'number' },
    { text: 'Hari/Tanggal', datafield: 'date', width: 120,  },
    { text: 'No Event', datafield: 'no_event', width: 120,  },
    { text: 'Key Point/GI/GH', datafield: 'keypoint', width: 120,  },
    { text: 'No APKT', datafield: 'no_apkt', width: 120,  },
    { text: 'Photo', datafield: 'photo', width: 120,  },
    { text: 'Status', datafield: 'status', width: 120,  },
    { text: 'Jam Lepas', datafield: 'jam_buka', width: 120,  },
    { text: 'Jam Trip', datafield: 'jam_trip', width: 100,  },
    { text: 'Jam Tutup', datafield: 'jam_tutup', width: 100,  },
    { text: 'Jam Normal', datafield: 'jam_normal', width: 100,  },
    { text: 'Beban Padam', datafield: 'beban_padam', width: 80,  },
    { text: 'Durasi', datafield: 'durasi', width: 80,  },
    { text: 'ENS (kWh)', datafield: 'ens', width: 80,  },
    { text: 'Indikasi', datafield: 'indikasi', width: 80,  },
    { text: 'Kategori', datafield: 'kategori', width: 75,  },
    { text: 'R', datafield: 'r', width: 75,  },
    { text: 'S', datafield: 's', width: 75,  },
    { text: 'T', datafield: 't', width: 75,  },
    { text: 'N', datafield: 'n', width: 60,  },
    { text: 'UP3', datafield: 'up3', width:  60,  },
    { text: 'ULP', datafield: 'ulp', width:  60,  },
    { text: 'Lat', datafield: 'lat', width:  60,  },
    { text: 'Lon', datafield: 'lon', width:  60,  },
    ],
  };
};


export const GANGGUAN_REKAP_PADAM_DETAIL = () => {
  return [
    ...NO(),
    { Header: 'Hari/Tanggal', accessor: 'date', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'No Event', accessor: 'no_event', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'No APKT', accessor: 'no_apkt', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Photo', accessor: 'photo', minWidth: '220px', disableFilters: true, show: true },
    { Header: 'Status', accessor: 'status', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Key Point/GI/GH', accessor: 'keypoint', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Trip', accessor: 'jam_trip', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Tutup', accessor: 'jam_tutup', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Jam Normal', accessor: 'jam_normal', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'ENS', accessor: 'ens', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Indikasi', accessor: 'indikasi', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'R', accessor: 'r', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'S', accessor: 's', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'T', accessor: 't', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'N', accessor: 'n', minWidth: '100px', disableFilters: true, show: true },
    { Header: 'UP3', accessor: 'up3', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'ULP', accessor: 'ulp', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Lat', accessor: 'lat', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Lon', accessor: 'lon', minWidth: '200px', disableFilters: true, show: true },
  ]
}

export const REKAM_PADAM_EKSEKUSI_RC = () => {
  return [
    ...NO(),
    { Header: 'Tanggal Input', accessor: 'tgl_entri', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Jenis Peralatan', accessor: 'jenis_peralatan', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Peralatan', accessor: 'peralatan_rc', minWidth: '150px', disableFilters: true, show: true },
    // { Header: 'LBS MANUAL', accessor: 'lbs_manual', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Arus Gangguan HMI', accessor: 'arus_gangguan', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Status Operasi', accessor: 'status_operasi', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Beban', accessor: 'beban', minWidth: '150px', disableFilters: true, show: true },
   
    { Header: 'r', accessor: 'r', minWidth: '200px', disableFilters: true, show: true },
    { Header: 's', accessor: 's', minWidth: '200px', disableFilters: true, show: true },
    { Header: 't', accessor: 't', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'n', accessor: 'n', minWidth: '200px', disableFilters: true, show: true },
    
    { Header: 'Open', accessor: 'rc_open', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Status Open', accessor: 'status_open', minWidth: '220px', disableFilters: true, show: true },
    { Header: 'Waktu Open', accessor: 'jam_open', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Close', accessor: 'rc_close', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Status Close', accessor: 'status_close', minWidth: '180px', disableFilters: true, show: true },
    { Header: 'Waktu Close', accessor: 'jam_close', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Keterangan', accessor: 'keterangan', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'section', accessor: 'section', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Waktu Masuk', accessor: 'waktu_masuk', minWidth: '200px', disableFilters: true, show: true },
    { Header: 'Beban Masuk', accessor: 'beban_masuk', minWidth: '200px', disableFilters: true, show: true },
    // { Header: 'Status Manuver', accessor: 'status_manuver', minWidth: '200px', disableFilters: true, show: true },
    ...ACTION_COLUMN()
  ]
}

export const REKAM_PADAM_EKSEKUSI_FIOHL = () => {
  return [
    ...NO(),
    { Header: 'Peralatan', accessor: 'peralatan', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Indikasi', accessor: 'indikasi', minWidth: '150px', disableFilters: true, show: true },
    { Header: 'Tanggal', accessor: 'tanggal', minWidth: '150px', disableFilters: true, show: true },
    ...ACTION_COLUMN()
  ]
}
