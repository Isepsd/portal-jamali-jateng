import { ACTION_COLUMN } from "./_more.columns.config";

export const MASTER_PENYEBAB_GANGGUAN = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Kategori', accessor: 'kategori', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },
  ];
};

export const MASTER_KELOMPOK_GANGGUAN = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_JENIS_PEKERJAAN = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'name', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_FASILITAS = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_SUB_FASILITAS = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_EQUIPMENT = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_DAMPAK_KERUSAKAN = () => {
  return [
    // ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1400, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },

  ];
};

export const MASTER_PENYEBAB_GANGGUAN_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      { name: 'kategori', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'No', datafield: 'number', width: '5%', editable: false, disableFilters: true },
      { text: 'Nama', datafield: 'nama', width: '55%', editable: false, },
      { text: 'Kategori', datafield: 'kategori', width: '40%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '30%', editable: false, columntype: 'checkbox', filtertype: 'bool' },
    ],
  };
};


export const MASTER_FREQUENSI_METER = () => {
  return [
    { Header: 'No', accessor: 'number', width: '5%', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Lokasi', accessor: 'lokasi', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Interval Logging', accessor: 'interval_logging', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Logging', accessor: 'logging', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Scale', accessor: 'scale', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Slave ID', accessor: 'slave_id', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Modbus ADR', accessor: 'address', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Mode', accessor: 'mode', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Parity', accessor: 'parity', minWidth: 40, disableFilters: true, show: true },
    { Header: 'Port', accessor: 'port', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Baut Rate', accessor: 'baut_rate', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Stop Bits', accessor: 'stop_bits', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Byte Size', accessor: 'byte_size', minWidth: 150, disableFilters: true, show: true },
    { Header: 'RTS Control', accessor: 'xonxoff', minWidth: 150, disableFilters: true, show: true },
    { Header: 'IP Host', accessor: 'ip_host', minWidth: 150, disableFilters: true, show: true },
    { Header: 'IP Port', accessor: 'ip_port', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_FREQUENSI_METER_NEW = () => {
  return [
    { Header: 'No', accessor: 'number', width: '5%', disableFilters: true, show: true },
    { Header: 'Sumber Data', accessor: 'sumber_data', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Point Number', accessor: 'point_number', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Lokasi', accessor: 'lokasi', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Path1', accessor: 'path1', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Path2', accessor: 'path2', minWidth: 100, disableFilters: false, show: true },
    { Header: 'Path3', accessor: 'path3', minWidth: 200, disableFilters: false, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_FREQUENSI_METER_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'id_meter', type: 'string' },
      { name: 'status', type: 'number' },
      { name: 'lokasi', type: 'string' },
      { name: 'general_slaveid', type: 'number' },
      { name: 'general_address', type: 'number' },
      { name: 'general_scale', type: 'number' },
      { name: 'general_mode', type: 'string' },
      { name: 'serial_port', type: 'string' },
      { name: 'serial_baudrate', type: 'number' },
      { name: 'serial_bytesize', type: 'number' },
      { name: 'serial_parity', type: 'string' },
      { name: 'serial_stopbits', type: 'number' },
      { name: 'serial_xonxoff', type: 'number' },
      { name: 'ip_host', type: 'string' },
      { name: 'ip_port', type: 'number' },
      { name: 'general_koneksi', type: 'string' },
      { name: 'general_logging', type: 'number' },
      { name: 'general_interval_logging', type: 'number' },
      { name: 'path1', type: 'string' },
      { name: 'path2', type: 'string' },
      { name: 'path3', type: 'string' },
      { name: 'sumber_data', type: 'string' },
      { name: 'point_number', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: 50, editable: false, disableFilters: true },
      { text: 'Sumber Data', datafield: 'sumber_data', width: 200, editable: false, },
      { text: 'Point Number', datafield: 'point_number', width: 200, editable: false, },
      { text: 'Nama', datafield: 'nama', width: 200, editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: 200, editable: false, columntype: 'checkbox', filtertype: 'bool' },
      { text: 'Lokasi', datafield: 'lokasi', width: 200, editable: false, },
      { text: 'Path1', datafield: 'path1', width: 200, editable: false, },
      { text: 'Path2', datafield: 'path2', width: 200, editable: false, },
      { text: 'Path3', datafield: 'path3', width: 200, editable: false, },
      // { text: 'Interval Logging', datafield: 'interval_logging', width: 200, editable: false, },
      // { text: 'Logging', datafield: 'logging', width: 200, editable: false, columntype: 'checkbox', filtertype: 'bool' },
      // { text: 'Scale', datafield: 'scale', width: 100, editable: false, },
      // { text: 'Slave ID', datafield: 'slave_id', width: 200, editable: false, },
      // { text: 'Modbus ADR', datafield: 'address', width: 200, editable: false, },
      // { text: 'Mode', datafield: 'mode', width: 200, editable: false, },
      // { text: 'Parity', datafield: 'parity', width: 100, editable: false, },
      // { text: 'Port', datafield: 'port', width: 100, editable: false, },
      // { text: 'Baut Rate', datafield: 'baut_rate', width: 150, editable: false, },
      // { text: 'Stop Bits', datafield: 'stop_bits', width: 150, editable: false, },
      // { text: 'Byte Size', datafield: 'byte_size', width: 150, editable: false, },
      // { text: 'RTS Control', datafield: 'xonxoff', width: 150, editable: false, },
      // { text: 'IP Host', datafield: 'ip_host', width: 150, editable: false, },
      // { text: 'IP Port', datafield: 'ip_port', width: 100, editable: false, },

    ],
  };
};

export const TRANS_FREQUENSI_HISTORY = () => {
  return [
    { Header: 'Folder', accessor: 'folder', minWidth: 200, disableFilters: true, show: true },
  ];
};

export const TRANS_FREQUENSI_HISTORY_LIST_DIRECTORY = () => {
  return [
    { Header: 'Folder', accessor: 'directory_name', minWidth: 200, disableFilters: true, show: true },
  ];
};
export const TRANS_FREQUENSI_HISTORY_DETAIL = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Filename', accessor: 'filename', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Action', accessor: 'dokumen', minWidth: 100, disableFilters: true, show: true },
  ];
};

export const MASTER_AMR_CUSTOMER = () => {
  return [
    { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
    { Header: 'Customer RID', accessor: 'customer_rid', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Lokasi', accessor: 'lok', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Alamat', accessor: 'alamat', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Meter ID', accessor: 'meter_id', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Meter Type', accessor: 'meter_type', minWidth: 150, disableFilters: true, show: true },
    { Header: 'Rate', accessor: 'rate', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Modem ADR', accessor: 'modem_adr', minWidth: 140, disableFilters: true, show: true },
    { Header: 'Daya', accessor: 'daya', minWidth: 100, disableFilters: true, show: true },
    { Header: 'BAPM', accessor: 'bapm', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Faktor Kali', accessor: 'faktor_kali', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Nofa', accessor: 'nofa', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Gol Tarif', accessor: 'goltarif', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Kode Gardu', accessor: 'kodegardu', minWidth: 150, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_AMR_CUSTOMER_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'customer_rid', type: 'string' },
      { name: 'nama', type: 'string' },
      { name: 'lok', type: 'string' },
      { name: 'alamat', type: 'string' },
      { name: 'meter_id', type: 'string' },
      { name: 'meter_type', type: 'string' },
      { name: 'rate', type: 'string' },
      { name: 'modem_adr', type: 'string' },
      { name: 'daya', type: 'string' },
      { name: 'bapm', type: 'string' },
      { name: 'faktor_kali', type: 'string' },
      { name: 'nofa', type: 'string' },
      { name: 'goltarif', type: 'string' },
      { name: 'kodegardu', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: 80, editable: false, disableFilters: true },
      { text: 'Customer RID', datafield: 'customer_rid', width: 200, editable: false, },
      { text: 'Nama', datafield: 'nama', width: 200, editable: false, },
      { text: 'Lokasi', datafield: 'lok', width: 200, editable: false, },
      { text: 'Alamat', datafield: 'alamat', width: 200, editable: false, },
      { text: 'Meter ID', datafield: 'meter_id', width: 100, editable: false, },
      { text: 'Meter Type', datafield: 'meter_type', width: 150, editable: false, },
      { text: 'Rate', datafield: 'rate', width: 100, editable: false, },
      { text: 'Modem ADR', datafield: 'modem_adr', width: 140, editable: false, },
      { text: 'Daya', datafield: 'daya', width: 100, editable: false, },
      { text: 'BAPM', datafield: 'bapm', width: 100, editable: false, },
      { text: 'Faktor Kali', datafield: 'faktor_kali', width: 200, editable: false, },
      { text: 'Nofa', datafield: 'nofa', width: 100, editable: false, },
      { text: 'Gol Tarif', datafield: 'goltarif', width: 100, editable: false, },
      { text: 'Kode Gardu', datafield: 'kodegardu', width: 150, editable: false, },

    ],
  };
};


export const FORM_CHECKLIST_COLUMN = () => {
  return [
    { Header: 'Nama', accessor: 'nama', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Kategori Aset', accessor: 'kategori', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Level', accessor: 'level', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const FORM_CHECKLIST_DETAIL_COLUMN = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Nilai Acuan', accessor: 'nilai_acuan', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Satuan', accessor: 'satuan', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Jenis', accessor: 'jenis', minWidth: 100, disableFilters: true, show: true },
    { Header: 'Tipe', accessor: 'tipe', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const FORM_CHECKLIST_DETAIL_LOGIC_COLUMN = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Nilai/Range', accessor: 'nilai_range', minWidth: 50, disableFilters: true, show: true },
    { Header: 'Kesimpulan', accessor: 'kesimpulan', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_DATA_PETUGAS_REGU = () => {
  return [
    { Header: 'Nama Petugas', accessor: 'fullname', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Regu', accessor: 'regu', minWidth: 200, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_DATA_TOKEN = () => {
  return [
    { Header: 'No', accessor: 'number', width: '20px', disableFilters: true, show: true },
    { Header: 'Nama Token', accessor: 'namatoken', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Token', accessor: 'token', minWidth: 200, disableFilters: true, show: true },
    { Header: 'User', accessor: 'user_token', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Tanggal Buat', accessor: 'tanggal_buat', minWidth: 200, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_DATA_TOKEN_JQX = () => {
  return {
    datafields: [
      { name: 'id_token', type: 'number' },
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      { name: 'user_token', type: 'string' },
      { name: 'token', type: 'string' },
      { name: 'tanggal_buat', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '3%' },
      { text: 'Nama Token', datafield: 'nama', width: '25%' },
      { text: 'Token', datafield: 'token', width: '25%' },
      { text: 'User', datafield: 'user_token', width: '22%' },
      { text: 'Tanggal Buat', datafield: 'tanggal_buat', width: '25%', },

    ],
  };
}

export const MASTER_ROLES_TOKEN = () => {
  return [
    { Header: 'Nama Module', accessor: 'namamodule', minWidth: 200, disableFilters: true, show: true },
    { Header: 'Id Module', accessor: 'id_module', minWidth: 200, disableFilters: true, show: true },
  ];
};

export const MASTER_ROLES_TOKEN_DETAIL_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      { name: 'tanggal_buat', type: 'string' },
      { name: 'id_module', type: 'int' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '3%', editable: false, },
      { text: 'Nama Module', datafield: 'nama', width: '50%', editable: false, },
      { text: 'Tanggal Buat', datafield: 'tanggal_buat', width: '47%', editable: false, },

    ],
  };
};


export const MASTER_ROLES_TOKEN_DETAIL_FORM_JQX = () => {
  return {
    datafields: [
      { name: 'nama_module', type: 'string' },
      { name: 'id_module', type: 'int' },

    ],
    columns: [
      { text: 'Nama Module', datafield: 'nama_module', width: 450 },
      // { text: 'ID MODULE', datafield: 'id_module', width: 450 },


    ],
  };
};


export const MASTER_MODULE_API = () => {
  return [
    { Header: 'No', accessor: 'number', width: '20px', disableFilters: true, show: true },
    { Header: 'Nama Module', accessor: 'namamodule', minWidth: 200, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_MODULE_API_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '3%', editable: false, },
      { text: 'Nama Module', datafield: 'nama', width: '97%', editable: false, },

    ],
  };
};


export const MASTER_INDIKASI = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 600, disableFilters: false, show: true },
    // { Header: 'Kategori', accessor: 'kategori', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true }
    { Header: 'Jenis', accessor: 'jenis', minWidth: 500, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
    // ...ACTION_COLUMN(),
  ];
};

export const MASTER_INDIKASI_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      { name: 'jenis', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '55%', editable: false, },
      { text: 'Jenis', datafield: 'jenis', width: '40%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '30%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

    ],
  };
};


export const MASTER_FIOHL = () => {
  return [
    { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: true, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_FIOHL_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'id', type: 'string' },
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' }

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '10%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '90%', editable: false, },

    ],
  };
};

export const MASTER_FAILMTRZ = () => {
  return [
    { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: false, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_FAILMTRZ_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'id', type: 'string' },
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '10%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '90%', editable: false, },

    ],
  };
};
export const MASTER_FAILHMI = () => {
  return [
    { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: false, show: true },
    ...ACTION_COLUMN(),
  ];
};
export const MASTER_FDIR = () => {
  return [
    { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_FDIR_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '95%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '45%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

    ],
  };
};

export const MASTER_CUACA = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 1200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
  ];
};

export const SOE_HARIAN = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    // ...ACTION_COLUMN(),
    { Header: 'Folder', accessor: 'folder', minWidth: 200, disableFilters: false, show: true },
    { Header: 'URL', accessor: 'url', minWidth: 200, disableFilters: false, show: true },
    { Header: 'Dibuat', accessor: 'created_at', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
  ];
};

export const MASTER_PELANGGAN_VIP = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'UP3', accessor: 'up3', minWidth: 180, disableFilters: true, show: true },
    { Header: 'Pelanggan', accessor: 'pelanggan', minWidth: 300, disableFilters: false, show: true },
    { Header: 'ID Pelanggan', accessor: 'id_pelanggan', minWidth: 180, disableFilters: true, show: true },
    { Header: 'Gardu', accessor: 'gardu', minWidth: 120, disableFilters: true, show: true },
    { Header: 'Daya (kVA)', accessor: 'daya_kva', minWidth: 120, disableFilters: true, show: true },
    { Header: 'Kategori Pelanggan', accessor: 'kategori_pelanggan', minWidth: 140, disableFilters: true, show: true },
    { Header: 'Layanan Lapis', accessor: 'layanan_lapis', minWidth: 140, disableFilters: true, show: true },
    { Header: 'Kategori', accessor: 'kategori', minWidth: 140, disableFilters: true, show: true },

     {
      Header: 'Pasokan Utama',
      accessor: '',
      minWidth: 800,
      show: true,
      disableFilters: true,
      columns: [
        {
          Header: 'Penyulang',
          accessor: 'pasokan_utama_penyulang',
          minWidth: 200,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Trafo',
          accessor: 'pasokan_utama_trafo',
          minWidth: 160,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Gardu Induk',
          accessor: 'pasokan_utama_gardu_induk',
          minWidth: 240,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Subsistem',
          accessor: 'pasokan_utama_subsistem',
          minWidth: 200,
          show: true,
          disableFilters: true,
        },
      ],
    },

    /** PASOKAN CADANGAN */
    {
      Header: 'Pasokan Cadangan',
      accessor: '',
      minWidth: 900,
      show: true,
      disableFilters: true,
      columns: [
        {
          Header: 'Penyulang',
          accessor: 'pasokan_cadangan_penyulang',
          minWidth: 220,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Trafo',
          accessor: 'pasokan_cadangan_trafo',
          minWidth: 180,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Gardu Induk',
          accessor: 'pasokan_cadangan_gardu_induk',
          minWidth: 260,
          show: true,
          disableFilters: true,
        },
        {
          Header: 'Subsistem',
          accessor: 'pasokan_cadangan_subsistem',
          minWidth: 220,
          show: true,
          disableFilters: true,
        },
      ],
    },

    {
      Header: 'Backup Genset (kVA)',
      accessor: 'backup_genset_kva',
      minWidth: 180,
      disableFilters: true,
      show: true,
    },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
  ];
};

export const MONIT_TAGS = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '10%', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Tanggal', accessor: 'time', minWidth: '20%', disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Deskripsi', accessor: 'desc', minWidth: '50%', disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Point Name', accessor: 'point_name', minWidth: '20%', disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'B3', accessor: 'path1', minWidth: '20%', disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    ];
};

export const PLTD_PULAU_PANJANG = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    { Header: 'Tanggal', accessor: 'datum', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Station', accessor: 'pembangkitnya', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Peralatan', accessor: 'nama_point_text', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: '00:00', accessor: 'm0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: '00:30', accessor: 'm0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: '01:00', accessor: 'm0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '01:30', accessor: 'm0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '02:00', accessor: 'm0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '02:30', accessor: 'm0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '03:00', accessor: 'm0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '03:30', accessor: 'm0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '04:00', accessor: 'm0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '04:30', accessor: 'm0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '05:00', accessor: 'm0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '05:30', accessor: 'm0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '06:00', accessor: 'm0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '06:30', accessor: 'm0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '07:00', accessor: 'm0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '07:30', accessor: 'm0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '08:00', accessor: 'm0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '08:30', accessor: 'm0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '09:00', accessor: 'm0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '09:30', accessor: 'm0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '10:00', accessor: 'm1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '10:30', accessor: 'm1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '11:00', accessor: 'm1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '11:30', accessor: 'm1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '12:00', accessor: 'm1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '12:30', accessor: 'm1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '13:00', accessor: 'm1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '13:30', accessor: 'm1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '14:00', accessor: 'm1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '14:30', accessor: 'm1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '15:00', accessor: 'm1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '15:30', accessor: 'm1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '16:00', accessor: 'm1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '16:30', accessor: 'm1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '17:00', accessor: 'm1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '17:30', accessor: 'm1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '18:00', accessor: 'm1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '18:30', accessor: 'm1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '19:00', accessor: 'm1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '19:30', accessor: 'm1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '20:00', accessor: 'm2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '20:30', accessor: 'm2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '21:00', accessor: 'm2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '21:30', accessor: 'm2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '22:00', accessor: 'm2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '22:30', accessor: 'm2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '23:00', accessor: 'm2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '23:30', accessor: 'm2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  // { Header: 'Jenis', accessor: 'no_urut_cell', minWidth: 100, disableFilters: false, show: true, pinned: true, stickyLeft: 300, fixed: true },
    // { Header: '00:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '00:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '01:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '01:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '02:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '02:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '03:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '03:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '04:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '04:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '05:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '05:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '06:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '06:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '07:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '07:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '08:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '08:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '09:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '09:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '10:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '10:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '11:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '11:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '12:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '12:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '13:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '13:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '14:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '14:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '15:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '15:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '16:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '16:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '17:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '17:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '18:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '18:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '19:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '19:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '20:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '20:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '21:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '21:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '22:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '22:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '23:00', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
    // { Header: '23:30', accessor: '', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true, columns: [
    //   { Header: 'R', accessor: 'r2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'S', accessor: 's2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    //   { Header: 'T', accessor: 't2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
    // ]},
           
  ];
};

export const MASTER_CUACA_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '95%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '45%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

    ],
  };
};

// export const MASTER_CATEGORI_GANGGUAN = () => {
//   return [
//     { Header: 'No', accessor: 'number', width: '50px', disableFilters: true, show: true },
//     { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: true, show: true },
//     // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
//     { Header: 'Aksi', accessor: 'action', minWidth: '130px', maxWidth: '20px',  pinned: true,canFilter: false, show: true, hideColumn: false , disableFilters: true,  disableSortBy: true},
//     // ...ACTION_COLUMN(),
//   ];
// };
export const MASTER_CATEGORI_GANGGUAN = () => {
  return [
    {
      Header: 'No',
      accessor: 'number',
      width: 50, // ukuran tetap
      disableFilters: true,
      show: true,
    },
    {
      Header: 'Nama',
      accessor: 'nama',
      minWidth: 300,
      // maxWidth: undefined, // jangan batasi
      // biarkan meluas
      disableFilters: false,
      show: true,
    },
    {
      Header: 'Aksi',
      accessor: 'action',
      width: 80, // kecil juga
      disableFilters: true,
      disableSortBy: true,
      show: true,
      pinned: true,
    },
  ];
};


export const MASTER_CATEGORI_GANGGUAN_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '95%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '45%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

    ],
  };
};

export const MASTER_STATUS_PROTEKSI = () => {
  return [
    { Header: 'No', accessor: 'number', width: '5%', disableFilters: true, show: true },
    { Header: 'Nama', accessor: 'nama', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 100, disableFilters: true, show: true },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_STATUS_PROTEKSI_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'id', type: 'string' },
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      // { name: 'status', type: 'string' },

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '95%', editable: false, },
      // { text: 'Status Aktif', datafield: 'status', width: '45%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

    ],
  };
};

export const MASTER_DISPATCHER = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    ...ACTION_COLUMN(),
    { Header: 'Nama', accessor: 'nama', minWidth: 600, disableFilters: false, show: true },
    // { Header: 'Kategori', accessor: 'kategori', minWidth: 200, disableFilters: false, show: true },
    // { Header: 'Status', accessor: 'status', minWidth: 200, disableFilters: true, show: true }
    { Header: 'Jenis', accessor: 'jenis', minWidth: 500, disableFilters: false, show: true },

  ];
};

export const MASTER_DISPATCHER_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: 'id', type: 'string' },
      { name: 'number', type: 'number' },
      { name: 'nama', type: 'string' },
      { name: 'jenis', type: 'string' },

    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: 'No', datafield: 'number', width: '5%', editable: false, },
      { text: 'Nama', datafield: 'nama', width: '50%', editable: false, },
      { text: 'Jenis', datafield: 'jenis', width: '45%', editable: false, },

    ],
  };
};

export const REC_RTU_SSO = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    { Header: 'Tanggal', accessor: 'datum', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Station', accessor: 'pembangkitnya', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Peralatan', accessor: 'nama_point_text', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'V min', accessor: 'teg_terendah', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: '00:00', accessor: 'm0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: '00:30', accessor: 'm0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: '01:00', accessor: 'm0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '01:30', accessor: 'm0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '02:00', accessor: 'm0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '02:30', accessor: 'm0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '03:00', accessor: 'm0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '03:30', accessor: 'm0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '04:00', accessor: 'm0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '04:30', accessor: 'm0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '05:00', accessor: 'm0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '05:30', accessor: 'm0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '06:00', accessor: 'm0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '06:30', accessor: 'm0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '07:00', accessor: 'm0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '07:30', accessor: 'm0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '08:00', accessor: 'm0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '08:30', accessor: 'm0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '09:00', accessor: 'm0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '09:30', accessor: 'm0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '10:00', accessor: 'm1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '10:30', accessor: 'm1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '11:00', accessor: 'm1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '11:30', accessor: 'm1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '12:00', accessor: 'm1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '12:30', accessor: 'm1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '13:00', accessor: 'm1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '13:30', accessor: 'm1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '14:00', accessor: 'm1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '14:30', accessor: 'm1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '15:00', accessor: 'm1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '15:30', accessor: 'm1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '16:00', accessor: 'm1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '16:30', accessor: 'm1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '17:00', accessor: 'm1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '17:30', accessor: 'm1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '18:00', accessor: 'm1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '18:30', accessor: 'm1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '19:00', accessor: 'm1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '19:30', accessor: 'm1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '20:00', accessor: 'm2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '20:30', accessor: 'm2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '21:00', accessor: 'm2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '21:30', accessor: 'm2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '22:00', accessor: 'm2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '22:30', accessor: 'm2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '23:00', accessor: 'm2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: '23:30', accessor: 'm2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  ];
};

export const PENYULANG_NOLNULL = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    { Header: 'Tanggal', accessor: 'datum', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Penyulang', accessor: 'nama_lokasi', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Pemilik', accessor: 'pemilik', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Gardu Induk', accessor: 'nama_gardu_induk', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Trafo', accessor: 'trafo', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'I. Max(A)', accessor: 'i_max', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Status CB', accessor: 'status_cb', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'No Urut', accessor: 'no_urut_cell', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Rel', accessor: 'rel', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Keterangan', accessor: 'keterangan', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'R(00:00)', accessor: 'r0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'R(00:30)', accessor: 'r0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'R(01:00)', accessor: 'r0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(01:30)', accessor: 'r0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(02:00)', accessor: 'r0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(02:30)', accessor: 'r0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(03:00)', accessor: 'r0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(03:30)', accessor: 'r0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(04:00)', accessor: 'r0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(04:30)', accessor: 'r0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(05:00)', accessor: 'r0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(05:30)', accessor: 'r0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(06:00)', accessor: 'r0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(06:30)', accessor: 'r0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(07:00)', accessor: 'r0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(07:30)', accessor: 'r0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(08:00)', accessor: 'r0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(08:30)', accessor: 'r0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(09:00)', accessor: 'r0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(09:30)', accessor: 'r0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(10:00)', accessor: 'r1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(10:30)', accessor: 'r1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(11:00)', accessor: 'r1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(11:30)', accessor: 'r1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(12:00)', accessor: 'r1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(12:30)', accessor: 'r1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(13:00)', accessor: 'r1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(13:30)', accessor: 'r1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(14:00)', accessor: 'r1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(14:30)', accessor: 'r1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(15:00)', accessor: 'r1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(15:30)', accessor: 'r1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(16:00)', accessor: 'r1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(16:30)', accessor: 'r1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(17:00)', accessor: 'r1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(17:30)', accessor: 'r1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(18:00)', accessor: 'r1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(18:30)', accessor: 'r1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(19:00)', accessor: 'r1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(19:30)', accessor: 'r1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(20:00)', accessor: 'r2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(20:30)', accessor: 'r2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(21:00)', accessor: 'r2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(21:30)', accessor: 'r2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(22:00)', accessor: 'r2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(22:30)', accessor: 'r2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(23:00)', accessor: 'r2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(23:30)', accessor: 'r2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  ];
};

export const TRAFOGI_NOLNULL = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    { Header: 'Tanggal', accessor: 'datum', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Trafo', accessor: 'nama_lokasi', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Gardu Induk', accessor: 'nama_gardu_induk', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Pemilik', accessor: 'pemilik', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'I. Max(A)', accessor: 'i_max', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Status CB', accessor: 'status_cb', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'No Urut', accessor: 'no_urut_cell', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Rel', accessor: 'rel', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Keterangan', accessor: 'keterangan', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'R(00:00)', accessor: 'r0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'R(00:30)', accessor: 'r0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'R(01:00)', accessor: 'r0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(01:30)', accessor: 'r0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(02:00)', accessor: 'r0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(02:30)', accessor: 'r0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(03:00)', accessor: 'r0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(03:30)', accessor: 'r0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(04:00)', accessor: 'r0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(04:30)', accessor: 'r0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(05:00)', accessor: 'r0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(05:30)', accessor: 'r0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(06:00)', accessor: 'r0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(06:30)', accessor: 'r0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(07:00)', accessor: 'r0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(07:30)', accessor: 'r0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(08:00)', accessor: 'r0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(08:30)', accessor: 'r0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(09:00)', accessor: 'r0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(09:30)', accessor: 'r0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(10:00)', accessor: 'r1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(10:30)', accessor: 'r1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(11:00)', accessor: 'r1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(11:30)', accessor: 'r1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(12:00)', accessor: 'r1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(12:30)', accessor: 'r1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(13:00)', accessor: 'r1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(13:30)', accessor: 'r1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(14:00)', accessor: 'r1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(14:30)', accessor: 'r1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(15:00)', accessor: 'r1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(15:30)', accessor: 'r1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(16:00)', accessor: 'r1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(16:30)', accessor: 'r1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(17:00)', accessor: 'r1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(17:30)', accessor: 'r1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(18:00)', accessor: 'r1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(18:30)', accessor: 'r1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(19:00)', accessor: 'r1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(19:30)', accessor: 'r1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(20:00)', accessor: 'r2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(20:30)', accessor: 'r2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(21:00)', accessor: 'r2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(21:30)', accessor: 'r2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(22:00)', accessor: 'r2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(22:30)', accessor: 'r2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(23:00)', accessor: 'r2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'R(23:30)', accessor: 'r2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  ];
};

export const TEG_TRAFOGI_NOLNULL = () => {
  return [
    //  ...NO(),
    { Header: 'No', accessor: 'number', minWidth: '50px', disableFilters: true, show: true, pinned: true, stickyLeft: 0, fixed: true, disableSortBy: true },
    { Header: 'Tanggal', accessor: 'datum', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 50, fixed: true, disableSortBy: true },
    { Header: 'Trafo', accessor: 'nama_lokasi', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 200, fixed: true },
    { Header: 'Gardu Induk', accessor: 'nama_gardu_induk', minWidth: 150, disableFilters: false, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Pemilik', accessor: 'pemilik', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'I. Max(A)', accessor: 'i_max', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Status CB', accessor: 'status_cb', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'No Urut', accessor: 'no_urut_cell', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Rel', accessor: 'rel', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Keterangan', accessor: 'keterangan', minWidth: 150, disableFilters: true, show: true, pinned: true, stickyLeft: 350, fixed: true },
    { Header: 'Primer(00:00)', accessor: 'pr0000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'Primer(00:30)', accessor: 'pr0030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true},
    { Header: 'Primer(01:00)', accessor: 'pr0100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(01:30)', accessor: 'pr0130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(02:00)', accessor: 'pr0200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(02:30)', accessor: 'pr0230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(03:00)', accessor: 'pr0300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(03:30)', accessor: 'pr0330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(04:00)', accessor: 'pr0400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(04:30)', accessor: 'pr0430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(05:00)', accessor: 'pr0500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(05:30)', accessor: 'pr0530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(06:00)', accessor: 'pr0600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(06:30)', accessor: 'pr0630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(07:00)', accessor: 'pr0700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(07:30)', accessor: 'pr0730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(08:00)', accessor: 'pr0800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(08:30)', accessor: 'pr0830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(09:00)', accessor: 'pr0900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(09:30)', accessor: 'pr0930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(10:00)', accessor: 'pr1000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(10:30)', accessor: 'pr1030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(11:00)', accessor: 'pr1100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(11:30)', accessor: 'pr1130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(12:00)', accessor: 'pr1200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(12:30)', accessor: 'pr1230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(13:00)', accessor: 'pr1300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(13:30)', accessor: 'pr1330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(14:00)', accessor: 'pr1400', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(14:30)', accessor: 'pr1430', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(15:00)', accessor: 'pr1500', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(15:30)', accessor: 'pr1530', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(16:00)', accessor: 'pr1600', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(16:30)', accessor: 'pr1630', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(17:00)', accessor: 'pr1700', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(17:30)', accessor: 'pr1730', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(18:00)', accessor: 'pr1800', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(18:30)', accessor: 'pr1830', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(19:00)', accessor: 'pr1900', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(19:30)', accessor: 'pr1930', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(20:00)', accessor: 'pr2000', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(20:30)', accessor: 'pr2030', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(21:00)', accessor: 'pr2100', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(21:30)', accessor: 'pr2130', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(22:00)', accessor: 'pr2200', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(22:30)', accessor: 'pr2230', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(23:00)', accessor: 'pr2300', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  { Header: 'Primer(23:30)', accessor: 'pr2330', minWidth: '50px', show: true, disableFilters: true, disableSortBy: true },
  ];
};