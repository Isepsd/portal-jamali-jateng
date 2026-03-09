export const CONFIG_BOX_BULANAN = [
  {
    "label": "MASTER STATION",
    "value": "99",
    "suffix": "%",
    "variant": "success",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_master"
  },
  {
    "label": "RTU",
    "value": "99",
    "suffix": "%",
    "variant": "warning",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_rtu"
  },
  {
    "label": "TELEKOMUNIKASI",
    "value": "99",
    "suffix": "%",
    "variant": "primary",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_telkom"
  },
  {
    "label": "RC",
    "value": "99",
    "suffix": "%",
    "variant": "danger",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_rc"
  }
]

export const CONFIG_BOX_BULANAN_SCADA = [
  {
    "label": "MASTER",
    "value": "99",
    "suffix": "",
    "variant": "success",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_master"
  },
  {
    "label": "RTU",
    "value": "99",
    "suffix": "",
    "variant": "warning",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_rtu"
  },
  {
    "label": "TELEKOMUNIKASI",
    "value": "99",
    "suffix": "",
    "variant": "primary",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_telkom"
  },
  {
    "label": "TELESIGNAL",
    "value": "99",
    "suffix": "",
    "variant": "danger",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_rc"
  },
  {
    "label": "TELEMETERING",
    "value": "99",
    "suffix": "",
    "variant": "disgust",
    path: "dashboard.kinerja_scada.kinerja_box.bulanan_telemetring"
  }
]

export const CONFIG_BOX_KOMULATIF = [
  {
    "label": "MASTER STATION",
    "suffix": "%",
    "variant": "success",
    path: "dashboard_up2d_banten.gangguan_peralatan",
    "fieldName": "MASTER"
  },
  {
    "label": "RTU",
    "suffix": "%",
    "variant": "warning",
    path: "dashboard_up2d_banten.gangguan_peralatan",
    "fieldName": "RTU"
  },
  {
    "label": "TELEKOMUNIKASI",
    "suffix": "%",
    "variant": "primary",
    path: "dashboard_up2d_banten.gangguan_peralatan",
    "fieldName": "TELEKOMUNIKASI"
  },
  {
    "label": "RC",
    "suffix": "%",
    "variant": "danger",
    path: "dashboard_up2d_banten.gangguan_peralatan",
    "fieldName": "RC"
  },
];


export const CONFIG_GRAFIK_KOMULATIF = [
  {
    label: "Master",
    title: "GRAFIK MASTER STATION TAHUN " + new Date().getFullYear(),
    path: "dashboard.kinerja_scada.komulatif.master"
  },
  {
    label: "RTU",
    title: "GRAFIK RTU (GSM) TAHUN " + new Date().getFullYear(),
    path: "dashboard.kinerja_scada.komulatif.rtu"
  },
  {
    label: "TELEKOMUNIKASI",
    title: "GRAFIK TELEKOMUNIKASI (FIBER) TAHUN " + new Date().getFullYear(),
    path: "dashboard.kinerja_scada.komulatif.telkom"
  },

]
  // CONFIG_GRAFIK_KOMULATIF.js
  export const CONFIG_GRAFIK_KOMULATIF_up2dbantendummi = [
    {
      label: "Master",
      title: "GRAFIK MASTER STATION TAHUN " + new Date().getFullYear(),
      path: "dashboard.kinerja_scada.komulatif.master",
      useDummyData: true // Tambahkan properti ini
    },
    {
      label: "RTU",
      title: "GRAFIK RTU (GSM) TAHUN " + new Date().getFullYear(),
      path: "dashboard.kinerja_scada.komulatif.rtu",
      useDummyData: true // Tambahkan properti ini
    },
    {
      label: "TELEKOMUNIKASI",
      title: "GRAFIK TELEKOMUNIKASI (FIBER) TAHUN " + new Date().getFullYear(),
      path: "dashboard.kinerja_scada.komulatif.telkom",
      useDummyData: true // Tambahkan properti ini
    },
  ];
  export const CONFIG_GRAFIK_KOMULATIF_gangguan_up2dbantendummi = [
    {
      label: "Master",
      title: "BEBAN SISTEM (MW) DISTRIBUSI - TANGGAL : " + new Date().getDate(),
      subtitle: "AREA : UID BANTEN",
      path: "dashboard.kinerja_scada.komulatif.master",
      useDummyData: true // This will use dummy data for testing
    },
  ];
  
  
export const CONFIG_GRAFIK_KOMULATIFRC = [

  {
    label: "RC",
    title: "GRAFIK REMOTE CONTROL TAHUN " + new Date().getFullYear(),
    path: "dashboard.kinerja_scada.grafik.rc"
  }
]

export const CONFIG_INFO_RTU = [
  {
    "label": "GI",
    "value": "10",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.rtu_komplikasi",
    filterParams: { "name": "RTU GI" }
  },
  {
    "label": "GH",
    "value": "9",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.rtu_komplikasi",
    filterParams: { "name": "RTU GH" }
  },
  {
    "label": "SSO",
    "value": "9",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.rtu_komplikasi",
    filterParams: { "name": "RTU SSO" }
  },
  {
    "label": "RCL",
    "value": "9",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.rtu_komplikasi",
    filterParams: { "name": "RTU RECLOSER" }
  },
]

export const CONFIG_RTU_POOL = [
  {
    "label": "RTU IN POOL",
    "value": "10",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.count_rtu_ip"
  },

  {
    "label": "RTU OUT POOL",
    "value": "10",
    "suffix": "",
    path: "dashboard.kinerja_scada.kinerja_box.count_rtu_oop"
  }
]