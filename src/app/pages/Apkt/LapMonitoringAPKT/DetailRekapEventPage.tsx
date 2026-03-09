import React, { useState, useEffect } from "react";
import { Row, Col, Card } from "react-bootstrap";
// import Button from "@app/components/Button/Button";
import { get } from "lodash";

/** COMPONENT */
import TableDataListActionDetailPage from "@app/modules/Table/TableDataListActionDetailPage";
import TableDataListActionDetailPageapkt from "@app/modules/Table/TableDataListActionDetailPageapkt";
import TableData from "@app/modules/Table/TableData";
import TableDataDetail from "@app/modules/Table/TableDataDetail";
// import ModalData from "@app/components/Modals/ModalForm";
// import MonitoringStatusGarduForm from "@app/modules/APKT/MonitoringStatusGarduForm";

/** CONFIG */

import { LAPORAN_APKT ,DETAIL_LAPORAN_APKT} from '@app/configs/react-table/fasop/spectrum-history.column';
// import { CONFIG_BOX_KAFKA, CONFIG_BOX_PADAM_NYALA } from "@app/configs/monitoring-gardu.config";
import MonitoringGarduPage from "./MonitoringGarduPage"
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
// import { useSelector } from "react-redux";
import FilterMonGar from "./FilterMonGar";
// import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { head } from "lodash";

import CardWidget from "@app/components/Card/CardWidget";

import moment from "moment";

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
export default function DetailRekapEventPage() {
  // const { closeModal } = useSelector((state: any) => state.ui);
  const [filterParams, setFilterParams] = useState<any>({
    tanggal_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    tanggal_before: moment().format("YYYY-MM-DD"),
  });
  const handleFilterChange = (filterFormValues: any) => {
    setFilterParams({
      tanggal_after: filterFormValues.tanggal_after,
      tanggal_before: filterFormValues.tanggal_before,
    });
  };
  // console.log("ayaan123", filterParams);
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
  const [columns, setColumns] = useState<any>(LAPORAN_APKT());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [trigger, setTrigger] = useState<any>(null);
  console.log("id",trigger)
  // const [roleActions, setRoleActions] = useState<any>({});

  // const [tabActive, setTabActive] = useState<string>(tabOptions[0]["value"]);
  // const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0]);
  // const { currentUser } = useSelector((state: any) => state.auth);




  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,

        id: item?.id,
        tgl_hari: item?.tgl_hari,
        padam: item?.padam,
        nyala: item?.nyala,
        total: item?.total,
        belum_kirim: item?.belum_kirim,
        sukses_kirim: item?.sukses_kirim,
        gagal_kirim: item?.gagal_kirim,
        tidak_kirim: item?.tidak_kirim,
        total_pornas: item?.total_kirim,
        min_buat: item?.min_buat,
        max_buat: item?.max_buat,
        min_pornas: item?.min_pornas,
        max_pornas: item?.max_pornas,
        jumlah_durasi_buat_lebih_5m: item?.jumlah_durasi_buat_lebih_5m,
        jumlah_durasi_pornas_lebih_5m: item?.jumlah_durasi_pornas_lebih_5m,
      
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
   

      dataTableValue.push({
        ...item,
        point_number: item?.point_number,
        nama_trafo: item?.nama_trafo,
        nama_gardu: item?.nama_gardu,
        tgl_status: item?.tgl_status,
        tgl_buat: item?.tgl_buat,
        tgl_kirim_pornas: item?.tgl_kirim_pornas,
        durasi_buat: item?.durasi_buat,
        durasi_pornas: item?.durasi_pornas,
        server_kafka: item?.server_kafka,
        mode_kafka: item?.mode_kafka,
    
           status: (() => {
        const statusMap:any = {
          1: { text: "Sudah Terkirim", color: "success" },
          2: { text: "Gagal Kirim", color: "danger" },
          4: { text: "Sedang Dikirim", color: "info" },
          3: { text: "Tidak Dikirim", color: "secondary" },
          "-1": { text: "Di Tolak", color: "dark" },
          0: { text: "Belum Dikirim", color: "warning" }
        };

        const { text, color } = statusMap[item?.status_2] || { text: "Belum Dikirim", color: "warning" };

        return (
          <span className={`w-100 badge badge-${color}`}>
            {text}
          </span>
        );
      })(),
status_2: (
          <span
            className={`w-100 badge badge-${
              item?.status_2 == "up"
                ? "success"
                : item?.status_2 == "down"
                ? "danger"
                : "secondary"
            }`}
          >
            {item?.status_2 == "up"
              ? "NYALA"
              : item?.status_2 == "down"
              ? "PADAM"
              : "UNDIFINED"}
          </span>
        ),
        
      });
    });

    setDetailRows(dataTableValue);
  };

  /** HANDLE SELECTED ROWS */
  const handleSelectedRows = (v: any) => {
    const selected = get(v, "0");
    setTrigger(selected?.tgl_hari);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols = columns?.filter((col: any) => col?.show === true);
    setDataColumns(cols);
  }, [columns]);



  return (
    <>
 

   <MonitoringGarduPage filterParams={filterParams} />

 <CardWidget title="FILTER LAPORAN PORNAS">
   <FilterMonGar onFilter={handleFilterChange} />
</CardWidget>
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
                path={API_PATH().apkt.rekap_status_gardu}
                filterParams={{}}
                title="Laporan Pornas"
              ></TableDataListActionDetailPage>
             
              <TableData
                columnsConfig={dataColumns}
                respDataApi={handleRespDataApi}
                rowData={dataRows}
                path={API_PATH().apkt.rekap_status_gardu}
                primaryKey={"id"}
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
                  <TableDataListActionDetailPageapkt
                    add={false}
                    columns={columns}
                    setColumns={setColumns}
                    spaceTop={0}
                    exporting={true}
                    path={API_PATH().apkt.rekap_status_gardu_detail}
                    filterParams={{
                      tanggal_after: trigger,
                      tanggal_before: trigger,
                    }}
                    title="Detail Laporan Pornas"
                  ></TableDataListActionDetailPageapkt>
                  <TableDataDetail
                    columnsConfig={DETAIL_LAPORAN_APKT()}
                    respDataApi={handleRespDetailApi}
                    path={API_PATH().apkt.rekap_status_gardu_detail}
                    primaryKey="id_scd_statusgardu"
                    rowData={detailRows}
                    pagingPresistance={false}
                    trigger={trigger}
                    filterParams={{      tanggal_after: trigger,
                      tanggal_before: trigger, }}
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
