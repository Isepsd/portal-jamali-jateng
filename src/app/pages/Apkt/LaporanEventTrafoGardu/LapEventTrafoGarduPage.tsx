import React, { useState, useEffect } from "react";
/** CONFIG */
import { LAPORAN_EVENT_TRAFO_GARDU } from "@app/configs/react-table/apkt.columns.config";
/** COMPONENTS */
import TableData from "@app/modules/Table/TableData";
import TableDataListAction from "@app/modules/Table/TableDataListAction";
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import Filter from "./Filter";
import CardWidget from "@app/components/Card/CardWidget";
// import { Badge } from "react-bootstrap";

export default function LapEventTrafoGarduPage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(LAPORAN_EVENT_TRAFO_GARDU());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        point_number: item?.point_number,
        ssot_number: item?.ssot_number,
        nama_lokasi: item?.nama_lokasi,
        lokasi: item?.lokasi,
        penyulang_lama: item?.penyulang_lama,
        penyulang_baru: item?.penyulang_baru,
        waktu_awal: item?.waktu_awal,
        waktu_akhir: item?.waktu_akhir,
        status_awal: (
          <span
            className={`w-100 badge badge-${
              item?.status_awal == "up" ? "success" : "danger"
            }`}
          >
            {item?.status_awal == "up" ? "Nyala" : "Padam"}
          </span>
        ),
        status_akhir: (
          <span
            className={`w-100 badge badge-${
              item?.status_akhir == "up" ? "success" : "danger"
            }`}
          >
            {item?.status_akhir == "up" ? "Nyala" : "Padam"}
          </span>
        ),
        kafka_kirim: (
          <span
            className={`w-100 badge badge-${
              item?.kafka_kirim == "1"
                ? "success"
                : item?.kafka_kirim == "2"
                ? "danger"
                : "secondary"
            }`}
          >
            {item?.kafka_kirim == "1"
              ? "Sudah Terkirim"
              : item?.kafka_kirim == "2"
              ? "Gagal Kirim"
              : "Belum Terkirim"}
          </span>
        ),

        kafka_kirim_datum: item?.kafka_kirim_datum,
      });
    });

    setDataRows(dataTableValue);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  return (
    <>
      <>
        <TableDataListAction
          add={false}
          columns={columns}
          title="APKT - Laporan Event Trafo Gardu"
          setColumns={setColumns}
          filterLayout="card"
        ></TableDataListAction>
        <CardWidget title="Filter">
          <Filter />
        </CardWidget>
        <TableData
          columnsConfig={dataColumns}
          respDataApi={handleRespDataApi}
          rowData={dataRows}
          primaryKey={"id"}
          path={API_PATH().apkt.apkt_event_trafo_gardu}
          filterParams={{}}
          selected={dataSelected}
          deleteConfirmation
          pagingPresistance={false}
        ></TableData>
      </>
    </>
  );
}
