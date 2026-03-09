// import React from "react";
// import { ACTION_COLUMN, NO } from "./_more.columns.config";

export const JENIS_SENSOR_COLUMNS_JQ = () => {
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
      { text: "Nama", datafield: "nama", width: "70%" },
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

export const TEMPLATE_COLUMNS_JQ = () => {
  return {
    datafields: [
      { name: "number" },
      { name: "nama", type: "string" },
      { name: "keterangan", type: "string" },
      { name: "point_type", type: "string" },
      { name: "no_urut", type: "string" },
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
      { text: "Keterangan", datafield: "keterangan", width: "30%" },
      { text: "Point Type", datafield: "point_type", width: "5%" },
      { text: "No Urut", datafield: "no_urut", width: "10%" },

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
