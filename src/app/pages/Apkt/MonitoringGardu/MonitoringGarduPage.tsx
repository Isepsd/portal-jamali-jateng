import React, { useState, useEffect } from "react";
import { Row, Col, Card } from "react-bootstrap";
// import Button from "@app/components/Button/Button";
import { get } from "lodash";

/** COMPONENT */
import TableDataListActionDetailPage from "@app/modules/Table/TableDataListActionDetailPage";
import TableData from "@app/modules/Table/TableData";
// import ModalData from "@app/components/Modals/ModalForm";
// import MonitoringStatusGarduForm from "@app/modules/APKT/MonitoringStatusGarduForm";

/** CONFIG */
import {
  MONITORING_GARDU,
  MONITORING_GARDU_DETAIL,
  // MONITORING_GARDU_SCADA,
} from "@app/configs/react-table/apkt.columns.config";

import { CONFIG_BOX_KAFKA } from "@app/configs/monitoring-gardu.config";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
// import { useSelector } from "react-redux";
import FilterMonGar from "./FilterMonGar";
// import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { head } from "lodash";
import CardWidgetMontor from "@app/components/Card/CardWidgetMontor";
import CardWidget from "@app/components/Card/CardWidget";
import { nanoid } from "@reduxjs/toolkit";
import RekapTrafoGardu from "@app/modules/Dashboard/RekapTrafoGardu";
import moment from "moment";
import { getAllByPath } from "@app/services/main.service";
import axios from "axios";
// import { timeFormatSec } from "@app/helper/time.helper";
// import qs from "query-string";

// const tabOptions = [
//   {
//     label: "Histori Status Padam/Nyala Gardu",
//     value: "1",
//     pathService: API_PATH().apkt.monitoring_gardu_status_detail,
//     column: MONITORING_GARDU_DETAIL(),
//     primaryKey: "id_scd_statusgardu",
//   },
//   // {
//   //   label: "Histori Log SCADA",
//   //   value: "2",
//   //   pathService: API_PATH().apkt.his_11_digitalt,
//   //   column: MONITORING_GARDU_SCADA(),
//   //   primaryKey: "point_number",
//   // },
// ];

// export default function MonitoringGarduPage({ optionCurrentUser }: Props) {
export default function MonitoringGarduPage() {
  // const { closeModal } = useSelector((state: any) => state.ui);
  const [filterParams, setFilterParams] = useState<any>({
    datum_waktu_akhir_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
  });
  const handleFilterChange = (filterFormValues: any) => {
    setFilterParams({
      datum_waktu_akhir_after: filterFormValues.datum_status_2_after,
      datum_waktu_akhir_before: filterFormValues.datum_status_2_before,
    });
  };
  console.log("ayaan123", filterParams);
  // const { currentUser } = useSelector((state: any) => state.auth);
  // let [searchParams, setSearchParams] = useSearchParams();
  // const apktTransJar = searchParams.get("id_apkt_trans_jar")

  /** MODAL */
  // const [modal, setModal] = useState<any>({
  //   approved: false,
  //   size: "md",
  //   title: `Status Gardu`,
  //   show: false,
  // });
  // const queryParams = qs.parse(location.search);

  /** DATA RESP */
  // const [dataSelected, setDataSelected] = useState<any>();
  // const [action, setAction] = useState<string>();
  const [dataRows, setDataRows] = useState<any>([]);
  const [detailRows, setDetailRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(MONITORING_GARDU());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [trigger, setTrigger] = useState<any>(null);
  // const [roleActions, setRoleActions] = useState<any>({});
  const [rekapKafkaData, setRekapKafkaData] = useState<any[]>([]);

  // const [tabActive, setTabActive] = useState<string>(tabOptions[0]["value"]);
  // const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0]);
  // const { currentUser } = useSelector((state: any) => state.auth);
  useEffect(() => {
    const source = axios.CancelToken.source();

    const getKafkaRekapData = async () => {
      try {
        const res: any = await getAllByPath(
          get(API_PATH(), "apkt.apkt_rekap_kafka"),
          filterParams,
          source.token // ← kirimkan token cancel
        );
        setRekapKafkaData(res?.results || []);
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log("Request canceled", err.message);
        } else {
          console.error("Gagal ambil data rekap kafka", err);
        }
      }
    };

    getKafkaRekapData();

    return () => {
      source.cancel("Request canceled by cleanup");
    };
  }, [filterParams]);

  /** ROW */

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,

        f_path1: item?.path1,
        f_path2: item?.path2,
        f_path3: item?.path3,
        f_path3_2: item?.path3_2,
        f_path4: item?.path4,
        f_path5: item?.path5,
        status_gardu: item?.status_2 == "up" ? 1 : 0,
        no_apkt: item?.no_apkt || item?.ref_apkt_trans_jar?.no_apkt,
        datum_created: item?.datum_created,
        tgl_padam: item?.tgl_padam,
        tgl_mulai_apkt_kirim_padam: item?.tgl_mulai_apkt_kirim_padam,
        tgl_apkt_kirim_padam: item?.tgl_apkt_kirim_padam,
        tgl_mulai: item?.tgl_mulai,
        point_number: item?.point_number_display,
        ssot_number: item?.ssot_number,
        tgl_selesai: item?.tgl_selesai,
        nama_trafo_gd: item?.nama_trafo_gd,
        datetime_status_2: item?.datetime_status_2,
        status: (
          <span
            className={`w-100 badge badge-${
              item?.status_2 == "up" ? "success" : "danger"
            }`}
          >
            {item?.status_2 == "up" ? "Nyala" : "Padam"}
          </span>
        ),
        status_2: (
          <span
            className={`w-100 badge badge-${
              item?.status_2 == "up" ? "success" : "danger"
            }`}
          >
            {item?.status_2 == "up" ? "Nyala" : "Padam"}
          </span>
        ),
      });
    });

    setDataRows(dataTableValue);
  };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDetailApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      const formatDateTime = (isoDate: string) => {
        if (!isoDate) return "-";

        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return "-";

        const year = date.getUTCFullYear();
        const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
        const day = date.getUTCDate().toString().padStart(2, "0");
        const hours = date.getUTCHours().toString().padStart(2, "0");
        const minutes = date.getUTCMinutes().toString().padStart(2, "0");
        const seconds = date.getUTCSeconds().toString().padStart(2, "0");

        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      };

      dataTableValue.push({
        ...item,
        f_path1: item?.path1,
        f_path2: item?.path2,
        f_path3: item?.path3,
        f_path4: item?.path4,
        f_path5: item?.path5,
        datetime_awal: item?.datetime_status_1,
        datetime_akhir: item?.datetime_status_2,
        durasi: item?.durasi,
        // kafka_kirim_datum: item?.kafka_kirim_datum,
        // kafka_kirim_datum: `${timeFormatSec(item?.kafka_kirim_datum)}`,
        kafka_kirim_datum: formatDateTime(item?.kafka_kirim_datum),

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

        status_akhir: (
          <span
            className={`w-100 badge badge-${
              item?.status_akhir == "Nyala" ? "success" : "danger"
            }`}
          >
            {item?.status_akhir}
          </span>
        ),
        status_awal: (
          <span
            className={`w-100 badge badge-${
              item?.status_awal == "Nyala" ? "success" : "danger"
            }`}
          >
            {item?.status_awal}
          </span>
        ),
      });
    });

    setDetailRows(dataTableValue);
  };

  /** HANDLE SELECTED ROWS */
  const handleSelectedRows = (v: any) => {
    const selected = get(v, "0");
    setTrigger(selected?.point_number);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols = columns?.filter((col: any) => col?.show === true);
    setDataColumns(cols);
  }, [columns]);

  const [boxKomulatif] = useState<any>(CONFIG_BOX_KAFKA);

  return (
    <>
      <CardWidgetMontor title="REKAP">
        <div style={{ overflowX: "hidden" }}>
          <Row className="gx-1 gy-1">
            {boxKomulatif?.map((item: any) => (
              <Col md={4} sm={6} xs={12} key={nanoid()} className="p-1">
                <RekapTrafoGardu
                  variant={item?.variant}
                  label={item?.label}
                  suffix={item?.suffix}
                  height="10rem"
                  fieldName={item?.fieldName}
                  iconClass={item.iconClass}
                  value={item?.value}
                  data={rekapKafkaData}
                />
              </Col>
            ))}
          </Row>
        </div>
      </CardWidgetMontor>

      <Row className="">
        <Col md={12} className="mb-4 position-static">
          <Card className="card-widget position-static">
            <Card.Body>
              <TableDataListActionDetailPage
                add={false}
                columns={columns}
                setColumns={setColumns}
                spaceTop={0}
                exporting={true}
                path={API_PATH().apkt.monitoring_gardu_status}
                filterParams={{}}
                title="APKT - Monitoring Status Gardu"
              ></TableDataListActionDetailPage>
              <CardWidget title="Filter">
                <FilterMonGar onFilter={handleFilterChange} />
              </CardWidget>
              <TableData
                columnsConfig={dataColumns}
                respDataApi={handleRespDataApi}
                rowData={dataRows}
                path={API_PATH().apkt.monitoring_gardu_status}
                primaryKey={"id_scd_statusgardu"}
                // selected={dataSelected}
                // action={action}
                rowSelect={true}
                pagingPresistance={false}
                rowSelectType={"radio"}
                onCheckedRows={handleSelectedRows}
                // onCloseModal={setAction}
                filterParams={{}}
              />
            </Card.Body>
          </Card>
        </Col>

        {trigger && (
          <>
            <br />
            <br />
            {/* <DetailMonitoringGardu pointName={rowSelected?.point_number} /> */}
            <Col md={12} className="mb-4 position-static">
              <Card className="card-widget position-static">
                {/* <Tabs
                  defaultActiveKey="1"
                  activeKey={tabActive}
                  onSelect={(k: any) => setTabActive(k)}
                  className="mb-3 tab-sm"
                >
                  {tabOptions.map((tab: any) => (
                    <Tab
                      key={tab.value}
                      eventKey={tab.value}
                      title={tab.label}
                    />
                  ))}
                </Tabs> */}
                {/* <Card.Header className='text-uppercase'>HISTORI STATUS PADAM/NYALA GARDU</Card.Header> */}
                <Card.Body>
                  <TableDataListActionDetailPage
                    add={false}
                    columns={columns}
                    setColumns={setColumns}
                    spaceTop={0}
                    exporting={true}
                    path={API_PATH().apkt.monitoring_gardu_status_detail}
                    filterParams={{
                      point_number: trigger,
                    }}
                    title="DETAIL- APKT - Monitoring Status Gardu"
                  ></TableDataListActionDetailPage>
                  <TableData
                    columnsConfig={MONITORING_GARDU_DETAIL()}
                    respDataApi={handleRespDetailApi}
                    path={API_PATH().apkt.monitoring_gardu_status_detail}
                    primaryKey="id_scd_statusgardu"
                    rowData={detailRows}
                    pagingPresistance={false}
                    trigger={trigger}
                    filterParams={{ point_number: trigger }}
                  />
                </Card.Body>
              </Card>
            </Col>
          </>
        )}
      </Row>

      {/* <ModalData modalProps={modal}>
        <MonitoringStatusGarduForm dataSelected={dataSelected} />
      </ModalData> */}
    </>
  );
}
