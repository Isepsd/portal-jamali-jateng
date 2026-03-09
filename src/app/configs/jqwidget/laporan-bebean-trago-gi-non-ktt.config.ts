import { BEBAN_PERJAM_JQWIDGET, DATETIME_JQWidget, GARDU_INDUK_JQWidget, MONTH_YEAR_JQWidget, MORE_BEBAN_MULTI_COLUMN_JQWidget, NO_JQWidget, TRAFO_JQWidget, YEAR_JQWidget, BEBAN_PERHARI_JQWIDGET } from "./_more-jqwidget.column.config"
import { BEBAN_PERJAM_DATAFIELD_JQWidget, DATETIME_DATAFIELD_JQWidget, NO_DATAFIELD_JQWidget, TRAFO_DATAFIELD_JQWidget, UNIT_PEMBANGKIT_DATAFIELD_JQWidget, BEBAN_PERHARI_DATAFIELD_JQWidget } from "./_more-jqwidget.datafield.config"

export const BEBAN_TRAFOGI_PERJAM_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      ...NO_JQWidget(),
      ...DATETIME_JQWidget(),
      ...GARDU_INDUK_JQWidget(),
      ...TRAFO_JQWidget(),

      { text: 'Jenis Layanan', cellsalign: 'left', align: 'left', datafield: 'jenis_layanan', width: 140 },
      { text: 'Kapasitas Trafo', cellsalign: 'left', align: 'left', datafield: 'kapasitas', width: 140 },
      ...BEBAN_PERJAM_JQWIDGET()
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...UNIT_PEMBANGKIT_DATAFIELD_JQWidget(),
      ...TRAFO_DATAFIELD_JQWidget(),
      { name: 'jenis_layanan', type: 'string' },
      { name: 'kapasitas', type: 'string' },
      ...BEBAN_PERJAM_DATAFIELD_JQWidget()
    ]
  }
}

export const GROUP_PERHARI_JQWidget = () => {
  return [
    { text: "Jam 00:00", align: "center", name: "0000" },
      { text: "Jam 00:30", align: "center", name: "0030" },
      { text: "Jam 01:00", align: "center", name: "0100" },
      { text: "Jam 01:30", align: "center", name: "0130" },
      { text: "Jam 02:00", align: "center", name: "0200" },
      { text: "Jam 02:30", align: "center", name: "0230" },
      { text: "Jam 03:00", align: "center", name: "0300" },
      { text: "Jam 03:30", align: "center", name: "0330" },
      { text: "Jam 04:00", align: "center", name: "0400" },
      { text: "Jam 04:30", align: "center", name: "0430" },
      { text: "Jam 05:00", align: "center", name: "0500" },
      { text: "Jam 05:30", align: "center", name: "0530" },
      { text: "Jam 06:00", align: "center", name: "0600" },
      { text: "Jam 06:30", align: "center", name: "0630" },
      { text: "Jam 07:00", align: "center", name: "0700" },
      { text: "Jam 07:30", align: "center", name: "0730" },
      { text: "Jam 08:00", align: "center", name: "0800" },
      { text: "Jam 08:30", align: "center", name: "0830" },
      { text: "Jam 09:00", align: "center", name: "0900" },
      { text: "Jam 09:30", align: "center", name: "0930" },
      { text: "Jam 10:00", align: "center", name: "1000" },
      { text: "Jam 10:30", align: "center", name: "1030" },
      { text: "Jam 11:00", align: "center", name: "1100" },
      { text: "Jam 11:30", align: "center", name: "1130" },
      { text: "Jam 12:00", align: "center", name: "1200" },
      { text: "Jam 12:30", align: "center", name: "1230" },
      { text: "Jam 13:00", align: "center", name: "1300" },
      { text: "Jam 13:30", align: "center", name: "1330" },
      { text: "Jam 14:00", align: "center", name: "1400" },
      { text: "Jam 14:30", align: "center", name: "1430" },
      { text: "Jam 15:00", align: "center", name: "1500" },
      { text: "Jam 15:30", align: "center", name: "1530" },
      { text: "Jam 16:00", align: "center", name: "1600" },
      { text: "Jam 16:30", align: "center", name: "1630" },
      { text: "Jam 17:00", align: "center", name: "1700" },
      { text: "Jam 17:30", align: "center", name: "1730" },
      { text: "Jam 18:00", align: "center", name: "1800" },
      { text: "Jam 18:30", align: "center", name: "1830" },
      { text: "Jam 19:00", align: "center", name: "1900" },
      { text: "Jam 19:30", align: "center", name: "1930" },
      { text: "Jam 20:00", align: "center", name: "2000" },
      { text: "Jam 20:30", align: "center", name: "2030" },
      { text: "Jam 21:00", align: "center", name: "2100" },
      { text: "Jam 21:30", align: "center", name: "2130" },
      { text: "Jam 22:00", align: "center", name: "2200" },
      { text: "Jam 22:30", align: "center", name: "2230" },
      { text: "Jam 23:00", align: "center", name: "2300" },
      { text: "Jam 23:30", align: "center", name: "2330" },
  ];
};

export const BEBAN_TRAFOGI_PERHARI_COLUMN_JQWIDGET = () => {
  return {
  
    columns: [
      ...NO_JQWidget(),
      ...DATETIME_JQWidget(),
      ...GARDU_INDUK_JQWidget(),
      ...TRAFO_JQWidget(),

      { text: 'Jenis Layanan', cellsalign: 'left', align: 'left', datafield: 'jenis_layanan', width: 140 },
      { text: 'Kapasitas Trafo', cellsalign: 'left', align: 'left', datafield: 'kapasitas', width: 140 },
      ...BEBAN_PERHARI_JQWIDGET()
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...UNIT_PEMBANGKIT_DATAFIELD_JQWidget(),
      ...TRAFO_DATAFIELD_JQWidget(),
      { name: 'jenis_layanan', type: 'string' },
      { name: 'kapasitas', type: 'string' },
      ...BEBAN_PERHARI_DATAFIELD_JQWidget()
    ]
  }
}

export const BEBAN_TRAFOGI_HARIAN_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      ...NO_JQWidget(),
      ...DATETIME_JQWidget(),
      ...GARDU_INDUK_JQWidget(),
      ...TRAFO_JQWidget(),
      { text: 'Jenis Layanan', cellsalign: 'center', align: 'center', datafield: 'jenis_layanan ', width: 140 },
      { text: 'Kapasitas Trafo', cellsalign: 'center', align: 'center', datafield: 'kapasitas ', width: 140 },
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "", "MW", "Hari"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_siang", "MW", "Siang"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_malam", "MW", "Malam"),
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...UNIT_PEMBANGKIT_DATAFIELD_JQWidget(),
      ...TRAFO_DATAFIELD_JQWidget(),
    ],

  }
}

export const BEBAN_TRAFOGI_BULAN_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      ...NO_JQWidget(),
      ...MONTH_YEAR_JQWidget(),
      ...GARDU_INDUK_JQWidget(),
      ...TRAFO_JQWidget(),
      { text: 'Jenis Layanan', cellsalign: 'center', align: 'center', datafield: 'jenis_layanan ', width: 140 },
      { text: 'Kapasitas Trafo', cellsalign: 'center', align: 'center', datafield: 'kapasitas ', width: 140 },
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "", "MW", "Bulan"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_siang", "MW", "Siang"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_malam", "MW", "Malam"),
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...UNIT_PEMBANGKIT_DATAFIELD_JQWidget(),
      ...TRAFO_DATAFIELD_JQWidget(),
    ],

  }
}

export const BEBAN_TRAFOGI_TAHUN_COLUMN_JQWIDGET = () => {
  return {
    columns: [
      ...NO_JQWidget(),
      ...YEAR_JQWidget(),
      ...GARDU_INDUK_JQWidget(),
      ...TRAFO_JQWidget(),
      { text: 'Jenis Layanan', cellsalign: 'center', align: 'center', datafield: 'jenis_layanan', width: 140 },
      { text: 'Kapasitas Trafo', cellsalign: 'center', align: 'center', datafield: 'kapasitas', width: 140 },
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "", "MW", "Tahun"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_siang", "MW", "Siang"),
      ...MORE_BEBAN_MULTI_COLUMN_JQWidget("p", "_malam", "MW", "Malam"),
    ],
    dataField: [
      ...NO_DATAFIELD_JQWidget(),
      ...DATETIME_DATAFIELD_JQWidget(),
      ...UNIT_PEMBANGKIT_DATAFIELD_JQWidget(),
      ...TRAFO_DATAFIELD_JQWidget(),
    ],

  }
}