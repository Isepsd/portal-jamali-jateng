import React, { useEffect, useRef, useState } from "react";
import { ACTION_COLUMN, NO } from "./fasop/_more.columns.config";
// import { Form } from 'react-bootstrap';
// import Badge from 'react-bootstrap/Badge';

export const WHATSAPP_BOT_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "90%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Url",
      accessor: "url",
      minWidth: "20%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Token",
      accessor: "token",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Instance_id",
      accessor: "instance_id",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const WHATSAPP_BOT_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_wa_bot", type: "number" },
      { name: "number", type: "number" },
      { name: "nama", type: "string" },
      { name: "url", type: "string" },
      { name: "status", type: "string" },
      { name: "id_pemilik", type: "number" },
      { name: "datum_created", type: "string" },
      { name: "token", type: "string" },
      { name: "instance_id", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "3%", editable: false },
      { text: "Nama Bot", datafield: "nama", width: "17%", editable: false },
      { text: "Pemilik", datafield: "id_pemilik", width: "20%" },
      { text: "Url", datafield: "url", width: "20%", editable: false },
      { text: "Token", datafield: "token", width: "20%", editable: false },
      {
        text: "Instance ID",
        datafield: "instance_id",
        width: "20%",
        editable: false,
      },
      {
        text: "Status",
        datafield: "status",
        width: "20%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const WHATSAPP_TAMBAH_KONTAK_GROUP_COLUMNS = () => {
  return {
    datafields: [
      { name: "nama", type: "string" },
      { name: "no_kontak", type: "number" },
      { name: "id_wa_kontak", type: "number" },
    ],
    columns: [
      { text: "Nama Kontak", datafield: "nama", width: 450 },
      { text: "No Kontak", datafield: "no_kontak", width: 150 },
    ],
  };
};

export const GANGGUAN_TRAFO_GI_MINI_COLUMNS = () => {
  return {
    datafields: [
      { name: "id_gi", type: "string" },
      { name: "id_trafo", type: "string" },
      { name: "id", type: "string" },
      { name: "id_gangguan", type: "string" },
    ],
    columns: [
      { text: "GI", datafield: "id_gi", width: 100 },
      { text: "TRAFO", datafield: "id_trafo", width: 100 },
    ],
  };
};

export const WHATSAPP_KONTAK_SETTING_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "90%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "No Kontak",
      accessor: "no_kontak",
      minWidth: "90%",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const WHATSAPP_KONTAK_GROUP_COLUMNS = () => {
  return {
    datafields: [
      { name: "nama_kontak", type: "string" },
      { name: "no_kontak", type: "number" },
      { name: "id_wa_kontak", type: "number" },
      { name: "id", type: "number" },
      { name: "number", type: "number" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "3%" },
      { text: "Nama Kontak", datafield: "nama_kontak", width: "47%" },
      { text: "No Kontak", datafield: "no_kontak", width: "50%" },
    ],
  };
};

export const WHATSAPP_GROUP_COLUMNS = () => {
  return {
    datafields: [
      { name: "id_wa_group", type: "number" },
      { name: "number", type: "number" },
      { name: "id_pemilik", type: "number" },
      { name: "nama", type: "string" },
      { name: "nama_bot", type: "string" },
      { name: "status", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "3%" },
      { text: "Nama Group", datafield: "nama", width: "40%" },
      { text: "Pemilik", datafield: "id_pemilik", width: "20%" },
      // { text: "Id Group", datafield: "id_wa_group", width: "5%" },
      { text: "Bot", datafield: "nama_bot", width: "22%" },
      {
        text: "Status",
        datafield: "status",
        width: "10%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const WHATSAPP_KONTAK_COLUMNS = () => {
  return [
    ...NO(),
    ...ACTION_COLUMN(),
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "300px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "No Kontak",
      accessor: "no_kontak",
      minWidth: "300px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "300px",
      show: true,
      disableFilters: true,
    },
  ];
};

export const WHATSAPP_KONTAK_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "number" },
      { name: "id_wa_kontak", type: "number" },
      { name: "id_pemilik", type: "number" },
      { name: "nama", type: "string" },
      { name: "no_kontak", type: "sting" },
      { name: "status", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "3%" },
      { text: "Nama Kontak", datafield: "nama", width: "40%" },
      { text: "No Kontak", datafield: "no_kontak", width: "20%" },
      { text: "Pemilik", datafield: "id_pemilik", width: "20%" },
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

export const IP_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "Pointpid",
      accessor: "pointpid",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jenis Point",
      accessor: "jenis_point",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Hitung Kerja",
      accessor: "hitung_kerja",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Kirim Telegram",
      accessor: "kirim_telegram",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "IP 1",
      accessor: "ip1",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "IP 2",
      accessor: "ip2",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const POINT_ANALOG_DIGITAL_COLUMNS = () => {
  return [
    ...NO(),
    ...ACTION_COLUMN(),
    {
      Header: "Jenis Point",
      accessor: "nama_pointtype",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Station",
      accessor: "station",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Bay",
      accessor: "bay",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Point Number",
      accessor: "point_number",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Lokasi (B1)",
      accessor: "path1",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Tegangan (B2)",
      accessor: "path2",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Bay (B3)",
      accessor: "path3",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    // ...B1(),
    // ...B2(),
    // ...B3(),
    // {
    //   Header: "Element",
    //   accessor: "path4",
    //   minWidth: "150px",
    //   show: true,
    //   disableFilters: false,
    // },

    // {
    //   Header: "Info",
    //   accessor: "path5",
    //   minWidth: "150px",
    //   show: true,
    //   disableFilters: false,
    // },

    {
      Header: "Kelompok",
      accessor: "point_type",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Hitung Kinerja",
      accessor: "kinerja",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Capture Telemetring",
      accessor: "capture_telemetring",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "ACK",
      accessor: "ack",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Keterangan",
      accessor: "keterangan_point",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Zona",
      accessor: "zona",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
    // { Header: 'Send Telegram', accessor: 'send_telegram', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Telemetering 30M', accessor: 'capture_telemetring', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Path1', accessor: 'path1', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Path2', accessor: 'path2', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Path3', accessor: 'path3', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Path4', accessor: 'path4', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Path5', accessor: 'path5', minWidth: '150px', show: true, disableFilters: false },
    // { Header: 'Value', accessor: 'value', minWidth: '150px', show: true, disableFilters: false },
    {
      Header: "Last Update",
      accessor: "last_update",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    },
  
  ];
};
export const POINT_ANALOG_DIGITAL_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: "number", type: "number" },
      { name: "id_pointtype", type: "string" },
      { name: "point_number", type: "number" },
      { name: "updated_at", type: "string" },
      { name: "station", type: "string" },
      { name: "bay", type: "string" },
      { name: "point_number", type: "number" },
      { name: "path1", type: "string" },
      { name: "path2", type: "string" },
      { name: "path3", type: "string" },
      { name: "path4", type: "string" },
      { name: "path5", type: "string" },
      { name: "point_type", type: "string" },
      { name: "keterangan_point", type: "string" },
      { name: "capture_telemetring", type: "string" },
      { name: "ack", type: "string" },
      { name: "kinerja", type: "string" },
      { name: "last_update", type: "number" },
      { name: "zona", type: "number" },
    ],
    columns: [
      { text: "NO", datafield: "number", width: 50, editable: false },
      {
        text: "Jenis Point",
        datafield: "id_pointtype",
        width: 140,
        editable: false,
      },
      { text: "Station", datafield: "station", width: 200, editable: false },
      { text: "Bay", datafield: "bay", width: 120, editable: false },
      {
        text: "Point Number",
        datafield: "point_number",
        width: 120,
        editable: false,
      },
      { text: "Lokasi (B1)", datafield: "path1", width: 120, editable: false },
      {
        text: "Tegangan (B2)",
        datafield: "path2",
        width: 120,
        editable: false,
      },
      { text: "Bay (B3)", datafield: "path3", width: 150, editable: false },
      { text: "Element", datafield: "path4", width: 120, editable: false },
      { text: "Info", datafield: "path5", width: 120, editable: false },
      {
        text: "Kelompok",
        datafield: "point_type",
        width: 120,
        editable: false,
      },
      {
        text: "Hitung Kinerja",
        datafield: "kinerja",
        width: 100,
        editable: false,
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "Capture Telemetring",
        datafield: "capture_telemetring",
        width: 100,
        editable: false,
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "ACK",
        datafield: "ack",
        width: 100,
        editable: false,
        columntype: "checkbox",
        filtertype: "bool",
      },

      {
        text: "Keterangan",
        datafield: "keterangan_point",
        width: 170,
        editable: false,
      },
      {
        text: "Zona",
        datafield: "zona",
        width: 120,
        editable: false,
      },
      {
        text: "Last Update",
        datafield: "last_update",
        width: 120,
        editable: false,
      },
    ],
  };
};

export const RTU_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "ID",
      accessor: "id",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Station",
      accessor: "station",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "B3Text",
      accessor: "b3text",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jenis Point",
      accessor: "jenis_point",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Faktor",
      accessor: "faktor",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Aktif",
      accessor: "aktif",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Telegram",
      accessor: "telegram",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Kinerja",
      accessor: "kinerja",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const MASTER_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "Station",
      accessor: "station",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "B3Text",
      accessor: "b3text",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jenis Point",
      accessor: "jenis_point",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Faktor",
      accessor: "faktor",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Aktif",
      accessor: "aktif",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Telegram",
      accessor: "telegram",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Kinerja",
      accessor: "kinerja",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

const HEADER_EXTRA_TREE_POINT_TYPE = () => {
  const [expandedRows, setExpandedRows] = useState(new Set());
  const expandedRowsRef = useRef(new Set());

  useEffect(() => {
    expandedRowsRef.current = expandedRows;
  }, [expandedRows]);

const toggleRowExpansion = (row: any) => {
  const rowKey = row.id; // sama seperti getRowId
  setExpandedRows((prev) => {
    const newExpandedRows = new Set(prev);
    if (newExpandedRows.has(rowKey)) {
      newExpandedRows.delete(rowKey);
      row.toggleRowExpanded(false);
    } else {
      newExpandedRows.add(rowKey);
      row.toggleRowExpanded(true);
    }
    return newExpandedRows;
  });
};



  return [
    {
      id: "name",
      accessor: "name",
      show: true,
      disableFilters: false,
      hideColumn: true,
      minWidth: "500px",
      Header: ({ getToggleAllRowsExpandedProps, isAllRowsExpanded }: any) => (
        <span {...getToggleAllRowsExpandedProps()}>
          {isAllRowsExpanded ? (
            <i className="fas fa-caret-down"></i>
          ) : (
            <i className="fas fa-caret-right"></i>
          )}{" "}
          Nama
        </span>
      ),

      Cell: ({ row }: any) => {
useEffect(() => {
  const shouldBeExpanded = expandedRowsRef.current.has(row.id);

  if (shouldBeExpanded && !row.isExpanded) {
    row.toggleRowExpanded(true);
  }

  if (!shouldBeExpanded && row.isExpanded) {
    row.toggleRowExpanded(false);
  }
}, [row]);



        return row.canExpand ? (
          <div
            onClick={() => toggleRowExpansion(row)}
            style={{ paddingLeft: `${row.depth * 1.25}rem`, cursor: "pointer" }}
            className="d-flex gap-2"
          >
           {row.isExpanded ? (
              <i className="fas fa-caret-down"></i>
            ) : (
              <i className="fas fa-caret-right"></i>
            )}

            <span>{row.original.name}</span>
          </div>
        ) : (
          <div
            style={{ paddingLeft: `${row.depth ? row.depth * 1.55 : 1.65}rem` }}
          >
            {row.original.name}
          </div>
        );
      },
    },
  ];
};
export const HEADER_EXTRA_TREE_POINT_TYPEE = [
  { Header: 'No', accessor: 'number', minWidth: '50px', pinned: true, stickyLeft: 0, disableSortBy: true, disableFilters: true, show: true, fixed: true },
  // { Header: 'Aksi', accessor: 'action', minWidth: '20px', pinned: true, stickyLeft: 50, disableSortBy: true, maxWidth: '20px', canFilter: false, show: true, hideColumn: false, disableFilters: true },

  { Header: "Dispatcher", accessor: "dispatcher", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Tanggal", accessor: "tanggal", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Uraian", accessor: "eksekusi_gangguan", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Peralatan", accessor: "peralatan", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Nama", accessor: "lokasi", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Gardu Padam", accessor: "gardu_padam", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Arus (A)", accessor: "arus", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Rele Kerja", accessor: "rele_kerja", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Remote", accessor: "remote_gangguan", minWidth: "150px", show: true, disableFilters: false },
  { Header: "Manuver", accessor: "titik_manuver", minWidth: "150px", show: true, disableFilters: false },
  { Header: "R", accessor: "arus_r", minWidth: "150px", show: true, disableFilters: false },
  { Header: "S", accessor: "arus_s", minWidth: "150px", show: true, disableFilters: false },
  { Header: "T", accessor: "arus_t", minWidth: "150px", show: true, disableFilters: false },
  { Header: "T", accessor: "arus_n", minWidth: "150px", show: true, disableFilters: false },
  { Header: "ENS", accessor: "ens", minWidth: "150px", show: true, disableFilters: false }
];


export const JENIS_POINT_COLUMNS = () => {
  return [
    ...HEADER_EXTRA_TREE_POINT_TYPE(),
    {
      Header: "Tipe Point",
      accessor: "jenispoint",
      minWidth: "400px",
      show: true,
      disableFilters: false,
    },
    // { Header: 'id_pointtype', accessor: 'id', minWidth: '150px', show: true, disableFilters: true },
    {
      Header: "No Urut",
      accessor: "no_urut",
      minWidth: "400px",
      show: true,
      disableFilters: false,
    },
    // {
    //   Header: "Group Telegram",
    //   accessor: "group_telegram",
    //   minWidth: "150px",
    //   show: true,
    //   disableFilters: true,
    // },
    // // { Header: 'Tampil Dashboard', accessor: 'tampil_dashboard', minWidth: '150px', show: true, disableFilters: true },
    // {
    //   Header: "Kirim Ke Telegram",
    //   accessor: "kirim_telegram",
    //   minWidth: "150px",
    //   show: true,
    //   disableFilters: true,
    // },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "80px",
      show: true,
      disableFilters: false,
    },
    // {
    //   Header: "Format Pesan",
    //   accessor: "format_pesan",
    //   minWidth: "350px",
    //   show: true,
    //   disableFilters: true,
    // },
    ...ACTION_COLUMN(),
  ];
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
 
export const GANGGUAN_REKAP_PADAM_NEW = () => {
 
  return [
      
        
        { Header: 'No', accessor: 'number', minWidth: '50px',disableSortBy: true, disableFilters: true, show: true, fixed: true },
        { Header: 'Aksi', accessor: 'action', minWidth: '20px', disableSortBy: true,maxWidth: '20px', canFilter: false, show: true, hideColumn: false , disableFilters: true,},
         {
          Header: "Area(UP3)",
          accessor: "up3",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
        {
          Header: "ULP",
          accessor: "ulp",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
        {
          Header: "Gardu Induk",
          accessor: "gi",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
        {
          Header: "Trafo",
          accessor: "trafo_gi",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
         {
          Header: "Tanggal Trip",
          accessor: "f_padam_tanggal",
          minWidth: "120px",
          show: true,
          disableFilters: true,
         
        },
         {
          Header: "Feeder",
          accessor: "penyulang",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
         {
          Header: "Recloser",
          accessor: "recloser",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
         {
          Header: "LBS SSO",
          accessor: "lbs_sso",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
        {
         Header: 'JAM', accessor: '', minWidth: '120px', show: true, disableFilters: true, columns: [
            { Header: 'Reclose', accessor: 'recolse', minWidth: '120px', show: true, disableFilters: false, },
            { Header: 'Trip', accessor: 'trip', minWidth: '120px', show: true, disableFilters: false, },
         ]
        },
        {
         Header: 'Penormalan', accessor: '', minWidth: '120px', show: true, disableFilters: true, columns: [
            { Header: 'Tanggal', accessor: 'tanggal', minWidth: '120px', show: true, disableFilters: false, },
            { Header: 'Jam', accessor: 'jam', minWidth: '120px', show: true, disableFilters: false, },
         ]
        },
        {
         Header: 'Kontrol Penormalan', accessor: '', minWidth: '120px', show: true, disableFilters: true, columns: [
            { Header: 'Close', accessor: 'close', minWidth: '120px', show: true, disableFilters: false, },
            { Header: 'Komunikasi', accessor: 'komunikasi', minWidth: '120px', show: true, disableFilters: false, },
         ]
        },
          {
          Header: "Beban",
          accessor: "beban",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Tegang",
          accessor: "tegang",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Durasi",
          accessor: "durasi",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Daya Hilang (Kilowat)",
          accessor: "daya_hilang",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Logsheet serial",
          accessor: "logsheet",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Kategori Trip",
          accessor: "kat_trip",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          
          {
          Header: "Indikasi Relay",
          accessor: "indikasi_relay",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Kode Indikasi",
          accessor: "kode_indikasi",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Arus Gangguan Phasa A",
          accessor: "phasa_a",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Arus Gangguan Phasa B",
          accessor: "phasa_b",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Arus Gangguan Phasa C",
          accessor: "phasa_c",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Arus Gangguan Phasa Netral",
          accessor: "phasa_net",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Penyebab Gangguan",
          accessor: "penyebab_gangguan",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Kode Penyebab",
          accessor: "kode_penyebab",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Klasifikasi Penyebab",
          accessor: "klasifikasi_penyebab",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Gangguan Tembus Zon Proteksi",
          accessor: "gangguan_zon",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "Cuaca",
          accessor: "cuaca",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
          {
          Header: "No Tiang",
          accessor: "no_tiang",
          minWidth: "150px",
          show: true,
          disableFilters: true,
         
        },
        
        {
          Header: "Kode J Gangguan",
          accessor: "f_kode_apkt",
          minWidth: "120px",
          show: true,
          disableFilters: false,
         
        },
        {
          Header: "Proteksi",
          accessor: "proteksi",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
        {
          Header: "Lokasi Gangguan",
          accessor: "lok_gangguan",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
        {
          Header: "Keterangan",
          accessor: "keterangan",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
        {
          Header: "Recovery",
          accessor: "recovery",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
        {
          Header: "Konfigurasi Jaringan Pasca Gangguan",
          accessor: "konfigurasi_jar",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
        {
          Header: "Titik Gangguan ULP",
          accessor: "titik_ulp",
          minWidth: "50px",
          show: true,
          disableFilters: true,
          
        },
      
      
      ];
};
export const GANGGUAN_DETAIL_ENTRI = () => {
  return [
    { Header: 'No', accessor: 'number', minWidth: '50px', pinned: true, stickyLeft: 0,disableSortBy: true, disableFilters: true, show: true, fixed: true },
    // { Header: 'Aksi', accessor: 'action', minWidth: '20px',pinned: true, stickyLeft: 50, disableSortBy: true,maxWidth: '20px', canFilter: false, show: true, hideColumn: false , disableFilters: true,},
 

    {
      Header: "Dispatcher",
      accessor: "dispatcher",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Tanggal",
      accessor: "tanggal",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Uraian",
      accessor: "eksekusi_gangguan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Peralatan",
      accessor: "peralatan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Nama",
      accessor: "lokasi",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Gardu Padam",
      accessor: "gardu_padam",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Arus (A)",
      accessor: "arus",
      minWidth: "150px",
      show: true,
      disableFilters: false,
     
    },
    {
      Header: "Rele Kerja",
      accessor: "rele_kerja",
      minWidth: "150px",
      show: true,
      disableFilters: false,
      
    },

    {
      Header: "Remote",
      accessor: "remote_gangguan",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },

    {
      Header: "Manuver",
      accessor: "titik_manuver",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
 
    {
      Header: "R",
      accessor: "arus_r",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
    {
      Header: "S",
      accessor: "arus_s",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
    {
      Header: "T",
      accessor: "arus_t",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
    {
      Header: "T",
      accessor: "arus_n",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
    {
      Header: "ENS",
      accessor: "ens",
      minWidth: "150px",
      show: true,
      disableFilters: false,
    
    },
  
  ];
};
export const JENIS_POINT_DETAIL_COLUMNS = () => {
  return [
    { Header: 'Aksi', accessor: 'action', minWidth: '20px',pinned: true, stickyLeft: 0, disableSortBy: true,maxWidth: '20px', canFilter: false, show: true, hideColumn: false , disableFilters: true,},
    {
      Header: "ID",
      accessor: "id",
      minWidth: "80px",
      show: true,
      disableFilters: false,
    },
  
    {
      Header: "Value",
      accessor: "value",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Quality Code",
      accessor: "quality_code",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "State Label",
      accessor: "state_label",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Valid",
      accessor: "valid",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
   
  ];
};
export const JENIS_POINT_DETAIL_COLUMNS_COPY = () => {
  return [
    // { Header: 'Aksi', accessor: 'action', minWidth: '20px',pinned: true, stickyLeft: 0, disableSortBy: true,maxWidth: '20px', canFilter: false, show: true, hideColumn: false , disableFilters: true,},
    {
      Header: "ID",
      accessor: "id",
      minWidth: "80px",
      show: true,
      disableFilters: false,
    },
  
    {
      Header: "Value",
      accessor: "statekey",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Quality Code",
      accessor: "quality_code",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "State Label",
      accessor: "state_label",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Valid",
      accessor: "valid",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "300px",
      show: true,
      disableFilters: false,
    },
   
  ];
};

export const JENIS_POINT_COLUMNS_JQ = () => {
  const cellsRenderer = (
    row: any,
    dataField: string,
    cellValueInternal: any,
    rowData: any,
    cellText: string
  ): any => {
    // console.log('row')
    // console.log(row)
    // console.log('dataField')
    // console.log(dataField)
    // console.log('cellValueInternal')
    // console.log(cellValueInternal)
    // console.log('rowData')
    // console.log(rowData)
    if (dataField == "status") {
      if (cellText == "1") {
        return "<div className='position-relative text-center w-100'><span style='background-color: green;color: white;padding: 4px 8px;text-align: center;border-radius: 5px;'>Aktif</span><span class='red-arrow-down'></span></div>";
      }
      return "<div className='position-relative text-center w-100'><span style='background-color: red;color: white;padding: 4px 8px;text-align: center;border-radius: 5px;'>Tidak Aktif</span><span class='green-arrow-up'></span></div>";
    } else if (dataField == "kirim_telegram") {
      if (cellText == "1") {
        return '<span className="text-success">Yes</span>';
      }
      return '<span className="text-danger">No</span>';
    }
    return "";
  };

  return {
    datafields: [
      { name: "jenis_point", type: "string" },
      { name: "id_pointtype", type: "number" },
      { name: "no_urut", type: "string" },
      { name: "group_telegram", type: "string" },
      { name: "kirim_telegram", type: "string" },
      { name: "status", type: "string" },
      { name: "format_pesan", type: "string" },
      { name: "children", type: "string" },
      { name: "name", type: "string" },
    ],

    columns: [
      { text: "Nama", datafield: "name", width: "20%" },
      { text: "Tipe Point", datafield: "jenis_point", width: "10%" },
      // { text:'id_pointtype', datafield: 'id', width: '15%' },
      { text: "No Urut", datafield: "no_urut", width: "5%" },
      // { text: "Group Telegram", datafield: "group_telegram", width: "10%" },
      // {
      //   text: "Kirim Ke Telegram",
      //   cellsAlign: "center",
      //   datafield: "kirim_telegram",
      //   width: "10%",
      //   cellsRenderer: cellsRenderer,
      // },
      // // { text: 'Status', datafield: 'status', width: '8%', editable: false, columntype: 'checkbox', filtertype: 'bool' },

      // {
      //   text: "Format Pesan Telegram",
      //   datafield: "format_pesan",
      //   width: "25%",
      // },
      {
        text: "Status",
        cellsAlign: "center",
        dataField: "status",
        width: "8%",
        cellsRenderer: cellsRenderer,
      },
    ],
    hierarchy: { root: 'children' }
  };
};
export const JENIS_POINT_DETAIL_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_pointtype_state", type: "number" },
      { name: "statekey", type: "number" },
      { name: "quality_code", type: "string" },
      { name: "state_label", type: "string" },
      { name: "valid", type: "string" },
      { name: "status", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%" },
      // { text: "ID", datafield: "id_pointtype_state", width: "10%" },
      { text: "Value", datafield: "statekey", width: "16%" },
      { text: "Quality Code", datafield: "quality_code", width: "15%" },
      { text: "State Label", datafield: "state_label", width: "20%" },
      { text: "Valid", datafield: "valid", width: "20%" },
      {
        text: "Status",
        datafield: "status",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const JENIS_POINT_DETAIL_MAPPING_COLUMNS = () => {
  return [
    ...NO(),
    { Header: 'State Label', accessor: 'state_label', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Tipe Point', accessor: 'jenispoint', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Status', accessor: 'status', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    
  ]
}
export const JENIS_POINT_DETAIL_MAPPING_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_pointtype", type: "number" },
      { name: "state_label", type: "string" },
      { name: "point_number", type: "string" },
      { name: "path1", type: "string" },
      { name: "path2", type: "string" },
      { name: "path3", type: "string" },
      { name: "path4", type: "string" },
      { name: "path5", type: "string" },
      { name: "kinerja", type: "string" },
      { name: "status", type: "string" },
      { name: "jenispoint", type: "string" },
      { name: "capture_telemetering", type: "string" },
   
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%" },
      { text: "State Label", datafield: "state_label", width: "20%" },
      { text: "Jenis Point", datafield: "jenispoint", width: "20%" },
      
      {
        text: "Status",
        datafield: "status",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
      // {
      //   text: "Hitung Kinerja",
      //   datafield: "capture_telemetering",
      //   width: "15%",
      //   columntype: "checkbox",
      //   filtertype: "bool",
      // },
    ],
  };
};
export const JENIS_POINT_MAPPING_COLUMNS = () => {
  return [
    ...NO(),
    { Header: 'Jenis Point', accessor: 'point_name', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'datum_updated', accessor: 'point_number', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Path1', accessor: 'path1', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Path2', accessor: 'path2', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Path3', accessor: 'path3', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Path4', accessor: 'path4', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Path5', accessor: 'path5', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Hitung Kinerja', accessor: 'kinerja', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Capture Telemetering', accessor: 'capture_telemetering', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'ACK', accessor: 'ack', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    
  ]
}
export const JENIS_POINT_MAPPING_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_pointtype", type: "number" },
      { name: "point_name", type: "string" },
      { name: "point_number", type: "string" },
      { name: "path1", type: "string" },
      { name: "path2", type: "string" },
      { name: "path3", type: "string" },
      { name: "path4", type: "string" },
      { name: "path5", type: "string" },
      { name: "kinerja", type: "string" },
      { name: "capture_telemetering", type: "string" },
      { name: "ack", type: "string" },
   
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%" },
      { text: "Jenis Point", datafield: "point_name", width: "20%" },
      // { text: "ID", datafield: "id_pointtype_state", width: "10%" },
      { text: "Point Number", datafield: "point_number", width: "16%" },
      { text: "Path1", datafield: "path1", width: "15%" },
      { text: "Path2", datafield: "path2", width: "20%" },
      { text: "Path3", datafield: "path3", width: "20%" },
      { text: "Element", datafield: "path4", width: "20%" },
      { text: "Info", datafield: "path5", width: "20%" },
      {
        text: "Hitung Kinerja",
        datafield: "kinerja",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "Capture Telemetering",
        datafield: "capture_telemetering",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "ACK",
        datafield: "ack",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};


export const JENIS_POINT_MAPPING_RESULT_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_pointtype", type: "number" },
      { name: "nama_pointtype", type: "string" },
      { name: "point_number", type: "string" },
      { name: "path1", type: "string" },
      { name: "path2", type: "string" },
      { name: "path3", type: "string" },
      { name: "path4", type: "string" },
      { name: "path5", type: "string" },
      { name: "kinerja", type: "string" },
      { name: "capture_telemetering", type: "string" },
      { name: "ack", type: "string" },
   
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%" },
      { text: "Jenis Point", datafield: "nama_pointtype", width: "20%" },
      // { text: "ID", datafield: "id_pointtype_state", width: "10%" },
      { text: "Point Number", datafield: "point_number", width: "16%" },
      { text: "Path1", datafield: "path1", width: "15%" },
      { text: "Path2", datafield: "path2", width: "20%" },
      { text: "Path3", datafield: "path3", width: "20%" },
      { text: "Element", datafield: "path4", width: "20%" },
      { text: "Info", datafield: "path5", width: "20%" },
      {
        text: "Hitung Kinerja",
        datafield: "kinerja",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "Capture Telemetering",
        datafield: "capture_telemetering",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
      {
        text: "ACK",
        datafield: "ack",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const JENIS_POINT_MAPPINGS_COLUMNS = () => {
  return [
    ...NO(),
    { Header: 'Nama Field', accessor: 'field', pinned: true, stickyLeft: 50, minWidth: '150px', disableFilters: false, show: true },
    { Header: 'Operator', accessor: 'operator', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Value', accessor: 'value', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    { Header: 'Status', accessor: 'status', pinned: true, stickyLeft: 210, minWidth: '65px', disableFilters: false, show: true },  // Adjust stickyLeft here
    
  ]
}
export const JENIS_POINT_MAPPINGS_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "id_pointtype", type: "number" },
      { name: "id_sistem_scada", type: "number" },
      { name: "field", type: "string" },
      { name: "operator", type: "string" },
      { name: "value", type: "string" },
      { name: "status", type: "string" },
  
   
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%" },
      { text: "Nama Field", datafield: "field", width: "20%" },
      { text: "Operator", datafield: "operator", width: "16%" },
      { text: "Value", datafield: "value", width: "15%" },
      {
        text: "Status",
        datafield: "status",
        width: "15%",
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const JENIS_POINT_DETAIL_COLUMNS_COPY_GRID = () => {
  return {
    datafields: [
      { name: "id_pointtype_state", type: "number" },
      { name: "statekey", type: "number" },
      { name: "quality_code", type: "string" },
      { name: "state_label", type: "string" },
      { name: "valid", type: "string" },
      { name: "status", type: "string" },
    ],
    columns: [
      { label: "No", dataField: "number", width: "4%" },
      // { label: "ID", dataField: "id_pointtype_state", width: "10%" },
      { label: "Value", dataField: "statekey", width: "16%" },
      { label: "Quality Code", dataField: "quality_code", width: "15%" },
      { label: "State Label", dataField: "state_label", width: "20%" },
      { label: "Valid", dataField: "valid", width: "20%" },
      {
        label: "Status",
        dataField: "status",
        width: "15%",
        template: "checkBox",
      },
    ],
  };
};
export const REF_POINT_RC_TRIP_COLUMNS = () => {
  return [
    ...NO(),
    {
      Header: "Point Number",
      accessor: "point_number",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Point Name",
      accessor: "point_name",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Point Text",
      accessor: "point_text",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Wilayah",
      accessor: "ref_lokasi",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "RC",
      accessor: "rc",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Kirim RC Ke Telegram",
      accessor: "kirim_rc_telegram",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "TRIP",
      accessor: "trip",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Kirim TRIP Ke Telegram",
      accessor: "kirim_trip_telegram",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};
export const REF_PATH1_COLUMNS = () => {
  return [
    {
      Header: "No",
      accessor: "number",
      width: "50px",
      disableFilters: true,
      show: true,
    },
    {
      Header: "Path 1",
      accessor: "path",
      minWidth: "150px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Lokasi",
      accessor: "lokasi",
      minWidth: "200px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};
export const REF_PATH3_COLUMNS = () => {
  return [
    {
      Header: "No",
      accessor: "number",
      width: "50px",
      disableFilters: true,
      show: true,
    },
    {
      Header: "Path 3",
      accessor: "path",
      minWidth: "350px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Lokasi",
      accessor: "lokasi",
      minWidth: "200px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const TELEGRAM_BOT_COLUMNS = () => {
  return [
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "90%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Chat Code",
      accessor: "chat_code",
      minWidth: "20%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};
export const TELEGRAM_BOT_COLUMNS_JQX = () => {
  return {
    datafields: [
      { name: "number", type: "number" },
      { name: "id_telegram_bot", type: "number" },
      { name: "nama", type: "string" },
      { name: "chat_code", type: "string" },
      { name: "status", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%", editable: false },
      { text: "Nama", datafield: "nama", width: "36%", editable: false },
      {
        text: "Chat Code",
        datafield: "chat_code",
        width: "30%",
        editable: false,
      },
      {
        text: "Status",
        datafield: "status",
        width: "30%",
        editable: false,
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const TELEGRAM_GROUP_COLUMNS = () => {
  return [
    {
      Header: "Nama",
      accessor: "nama",
      minWidth: "90%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Id Chat",
      accessor: "id_chat",
      minWidth: "20%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Bot",
      accessor: "bot_name",
      minWidth: "20%",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Status",
      accessor: "status",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const TELEGRAM_GROUP_COLUMNS_JQX = () => {
  return {
    datafields: [
      { name: "number", type: "number" },
      { name: "id_telegram_group", type: "number" },
      { name: "nama", type: "string" },
      { name: "id_chat", type: "string" },
      { name: "bot_name", type: "string" },
      { name: "status", type: "string" },
    ],
    columns: [
      { text: "No", datafield: "number", width: "4%", editable: false },
      { text: "Nama", datafield: "nama", width: "30%", editable: false },
      { text: "Id Chat", datafield: "id_chat", width: "26%", editable: false },
      { text: "Bot", datafield: "bot_name", width: "20%", editable: false },
      {
        text: "Status",
        datafield: "status",
        width: "20%",
        editable: false,
        columntype: "checkbox",
        filtertype: "bool",
      },
    ],
  };
};

export const FASOP_KINERJA_SCADA = () => {
  return [
    {
      Header: "Tahun",
      accessor: "tahun",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jenis Peralatan",
      accessor: "nama_pointtype",
      minWidth: "100px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jan",
      accessor: "t_01",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Feb",
      accessor: "t_02",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Mar",
      accessor: "t_03",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Apr",
      accessor: "t_04",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Mei",
      accessor: "t_05",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jun",
      accessor: "t_06",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Jul",
      accessor: "t_07",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Agu",
      accessor: "t_08",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Sep",
      accessor: "t_09",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Okt",
      accessor: "t_10",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Nov",
      accessor: "t_11",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    {
      Header: "Des",
      accessor: "t_12",
      minWidth: "80px",
      show: true,
      disableFilters: true,
    },
    ...ACTION_COLUMN(),
  ];
};

export const MONITORING_KINERJA_SCADA_COLUMN_JQX = () => {
  return {
    datafields: [
      { name: "id", type: "number" },
      { name: "tahun", type: "string" },
      { name: "name", type: "string" },
      { name: "nama_pointtype", type: "string" },
      { name: "t_01", type: "number" },
      { name: "t_02", type: "number" },
      { name: "t_03", type: "number" },
      { name: "t_04", type: "number" },
      { name: "t_05", type: "number" },
      { name: "t_06", type: "number" },
      { name: "t_07", type: "number" },
      { name: "t_08", type: "number" },
      { name: "t_10", type: "number" },
      { name: "t_11", type: "number" },
      { name: "t_12", type: "number" },
      { name: "number", type: "number" },
      // { name: 'group_name', type: 'string' },
      // { name: 'keterangan', type: 'string' },
      // { name: 'status_data', type: 'number' },
      // { name: 'tipe_data', type: 'bool' },
    ],
    columns: [
      // { text: 'trans_id_kinerja', datafield: 'trans_id_kinerja', width: 120, editable: false, },
      { text: "No", datafield: "number" },
      { text: "Tahun", datafield: "tahun", width: 100 },
      { text: "Nama Kinerja", datafield: "name", width: 140 },
      { text: "Jenis Point", datafield: "nama_pointtype", width: 140 },
      { text: "Jan", datafield: "t_01", width: 120 },
      { text: "Feb", datafield: "t_02", width: 120 },
      { text: "Mar", datafield: "t_03", width: 120 },
      { text: "Apr", datafield: "t_04", width: 120 },
      { text: "Mei", datafield: "t_05", width: 120 },
      { text: "Jun", datafield: "t_06", width: 120 },
      { text: "Jul", datafield: "t_07", width: 120 },
      { text: "Agu", datafield: "t_08", width: 120 },
      { text: "Sep", datafield: "t_09", width: 120 },
      { text: "Okt", datafield: "t_10", width: 120 },
      { text: "Nov", datafield: "t_11", width: 120 },
      { text: "Des", datafield: "t_12", width: 120 },
    ],
  };
};

export const API_WA_GATEWAY_COLUMN = () => {
  return {
    datafields: [
      { name: "groupId", type: "number" },
      { name: "name", type: "string" },
      { name: "contacts", type: "number" },
      { name: "created_at", type: "string" },
    ],
    columns: [
      { text: "GroupId", datafield: "groupId", width: "15%" },
      { text: "Name Group", datafield: "name", width: "20%" },
      { text: "Contacts", datafield: "contacts", width: "50%" },
      { text: "Created_at", datafield: "created_at", width: "15%" },
    ],
  };
};

export const MASTERFAS_SISTEM_SCADA_COLUMN_GRID = () => ({
  datafields: [
    { name: "id_sistem_scada", type: "string" },
    { name: "number", type: "number" },
    { name: "name", type: "string" },
    { name: "jenis_scada", type: "string" },
    { name: "jenis_koneksi", type: "string" },
    // { name: 'alias_db1', type: 'string' },
    { name: "ip_db1", type: "string" },
    { name: "name_db1", type: "string" },
    { name: "instance_db1", type: "string" },
    { name: "port_db1", type: "string" },
    { name: "username_db1", type: "string" },
    { name: "password_db1", type: "string" },
    { name: "status_db1", type: "string" },
    // { name: 'alias_db2', type: 'string' },
    { name: "ip_db2", type: "string" },
    { name: "name_db2", type: "string" },
    { name: "instance_db2", type: "string" },
    { name: "port_db2", type: "string" },
    { name: "username_db2", type: "string" },
    { name: "password_db2", type: "string" },
    { name: "status_db2", type: "string" },
  ],

  columns: [
    { label: "NO", dataField: "number", width: 50 },
    { label: "Nama", dataField: "name", width: 300 },
    { label: "Jenis SCADA", dataField: "jenis_scada", width: 150 },
    { label: "Jenis Koneksi", dataField: "jenis_koneksi", width: 150 },
    // { label: 'Hostname DB1', dataField: 'alias_db1', width: 150 },
    { label: "IP DB1", dataField: "ip_db1", width: 150 },
    { label: "Nama DB1", dataField: "name_db1", width: 150 },
    { label: "Instance DB1", dataField: "instance_db1", width: 150 },
    { label: "Port DB1", dataField: "port_db1", width: 150 },
    { label: "Username DB1", dataField: "username_db1", width: 150 },
    { label: "Password DB1", dataField: "password_db1", width: 150 },
    { label: "Status DB1", dataField: "status_db1", width: 150 },
    // { label: 'Hostname DB2', dataField: 'alias_db2', width: 150 },
    { label: "IP DB2", dataField: "ip_db2", width: 150 },
    { label: "Nama DB2", dataField: "name_db2", width: 150 },
    { label: "Instance DB2", dataField: "instance_db2", width: 150 },
    { label: "Port DB2", dataField: "port_db2", width: 150 },
    { label: "Username DB2", dataField: "username_db2", width: 150 },
    { label: "Password DB2", dataField: "password_db2", width: 150 },
    { label: "Status DB2", dataField: "status_db2", width: 150 },
  ],
});
