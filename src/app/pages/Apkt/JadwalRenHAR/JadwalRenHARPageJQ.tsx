import React, { useState, useEffect, useRef } from "react";
import { Row, Col, Card, Tab, Tabs } from "react-bootstrap";
import TableDataJqxGridNew1 from "@app/modules/Table/TableDataJqxGridNewButtonAPKTRenHar";
import TableDataJqxGridNew from "@app/modules/Table/TableDataJqxGridNew";
/** CONFIG */
import {
  LAPORAN_RENHAR_JQ,
  LAPORAN_RENHAR_DETAIL_JQ,
} from "@app/configs/react-table/apkt.columns.config";``

import { useNavigate } from 'react-router-dom';
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import { useSelector } from "react-redux";
import Filter from "./Filter";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { head } from "lodash";
// import qs from "query-string";
import moment from 'moment';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import JadwalRenHARFormPage from "./FormUpdateNOAPKTJQ";
// import JadwalRenHARFormPage from "./JadwalRenHARFormPage";

const tabOptions = [
  {
    label: "Detail Laporan",
    value: "1",
    pathService: API_PATH().apkt.trans_jar_det_har,
    // pathService: API_PATH().apkt.trans_jar_detail,
    column: LAPORAN_RENHAR_DETAIL_JQ(),
    primaryKey: "id_apkt_trans_jar_det",
  },
];

type Props = {
  optionCurrentUser?: any;
  filterParams?: any;

};

export default function MonitoringGarduPageJQ({ filterParams,
  // optionCurrentUser 
}: Props) {
  const { closeModal } = useSelector((state: any) => state.ui);

  const { currentUser } = useSelector((state: any) => state.auth);
  // const queryParams = qs.parse(location.search);

  /** DATA RESP */
  const dataSelected = useRef<any>();
  const dataSelected1 = useRef<any>();
  const [action, setAction] = useState<string>();
  const [trigger, setTrigger] = useState<any>(null);

  const [tabActive, setTabActive] = useState<string>(tabOptions[0]["value"]);
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0]);

  /** ROW */

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        id_apkt_trans_jar: item?.id_apkt_trans_jar,
        id_apkt_trans_jar_har: item?.id_apkt_trans_jar_har,
        tgl_laporan: item?.tgl_laporan,
        nama_laporan: item?.nama_laporan,
        jenis_laporan: item?.jenis_laporan,
        gardu: item?.gardu,
        feeder: item?.feeder,
        gi: item?.gi,
        no_apkt: item?.no_apkt,
        tgl_apkt_kirim: item?.tgl_apkt_kirim,
        status_apkt_kirim: item?.status_apkt_kirim,
        res_apkt_kirim: item?.res_apkt_kirim,
        pelaksana: item?.pelaksana,
        tgl_mulai_pelaksanaan: item?.tgl_mulai_pelaksanaan,
        tgl_selesai_pelaksanaan: item?.tgl_selesai_pelaksanaan,
        wilayah_padam: item?.wilayah_padam,
        status_apkt_kirim_padam: item?.status_apkt_kirim_padam,
        status_gardu: item?.status_2 == "up" ? 1 : 0,
        datum_created: item?.datum_created,
        tgl_padam: item?.tgl_padam,
        tgl_mulai_apkt_kirim_padam: item?.tgl_mulai_apkt_kirim_padam,
        tgl_apkt_kirim_padam: item?.tgl_apkt_kirim_padam,
        tgl_mulai: item?.tgl_mulai,
        tgl_selesai: item?.tgl_selesai,
        datetime_status_2: item?.datetime_status_2,
        action: `<button class="action-btn" onclick="handleAction('${item?.id_apkt_trans_jar}')">Action</button>`,
        status: (
          <span
            className={`w-100 badge badge-${item?.status_2 == "up" ? "success" : "danger"
              }`}
          >
            {item?.status_2 == "up" ? "Nyala" : "Padam"}
          </span>
        ),
      });
    });
    return dataTableValue;
  };

  const [filterValues, setFilterValues] = useState<any>({
    day_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    day_before: moment().format("YYYY-MM-DD"),
    nama_laporan: null,
    status_laporan: null,
    status_2: null,
    // id_pusat:
    //   optionCurrentUser?.level == "PUSAT"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pusat,
    // id_regional:
    //   optionCurrentUser?.level == "REGIONAL"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__regional,
    // id_pemilik:
    //   optionCurrentUser?.level == "UNIT_INDUK"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pemilik,
    // id_pengelola:
    //   optionCurrentUser?.level == "UP2D" || optionCurrentUser?.level == "UP3"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__pengelola,
    // id_sub_pengelola:
    //   optionCurrentUser?.level == "ULP"
    //     ? optionCurrentUser?.id_unit_lokasi
    //     : queryParams?.__subpengelola,
  });

  // const [filterValues1, setFilterValues1] = useState<any>({});
  const handleFilterChange = (newFilterValues: any) => {
    setFilterValues(newFilterValues);
    // setFilterValues1(newFilterValues);
  };

  const handleRowSelected = (data: any) => {
    dataSelected.current = data.current;
    setTrigger(dataSelected?.current?.id_apkt_trans_jar_har);
  };

  const handleRowSelected1 = (data: any) => {
    dataSelected1.current = data.current;
  };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDetailApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        id_apkt_trans_jar: item?.id_apkt_trans_jar,
        id_apkt_trans_jar_det: item?.id_apkt_trans_jar_det,
        id_apkt_trans_jar_har: item?.id_apkt_trans_jar_har,
        id_apkt_trans_jar_det_har: item?.id_apkt_trans_jar_det_har,
        no_apkt: item?.no_apkt,
        lokasi: item?.lokasi,
        penyulang: item?.penyulang,
        tgl_apkt_kirim: item?.tgl_apkt_kirim,
        status_apkt_kirim: item?.status_apkt_kirim,
        status_apkt_kirim_padam: item?.status_apkt_kirim_padam,
        res_apkt_kirim: item?.res_apkt_kirim,
        status_listrik: item?.status_listrik,
        tgl_status_listrik: item?.tgl_status_listrik,
        tgl_mulai_pelaksanaan: item?.tgl_mulai_pelaksanaan,
        tgl_selesai_pelaksanaan: item?.tgl_selesai_pelaksanaan,
        gardu: item?.gardu,
        datetime_awal: item?.datetime_status_1,
        datetime_akhir: item?.datetime_status_2,
        durasi: item?.durasi,
        status_akhir: (
          <span
            className={`w-100 badge badge-${item?.status_akhir == "Nyala" ? "success" : "danger"
              }`}
          >
            {item?.status_akhir}
          </span>
        ),
        status_awal: (
          <span
            className={`w-100 badge badge-${item?.status_awal == "Nyala" ? "success" : "danger"
              }`}
          >
            {item?.status_awal}
          </span>
        ),
      });
    });
    return dataTableValue;

    // setDetailRows(dataTableValue);
  };
  let roleAccess = ROLE_ACCESS("jadwal-renhar");
  const roleActions = {
    view: ROLE_ACTION(roleAccess, "view"),
    update: ROLE_ACTION(roleAccess, "update"),
    // update_status: ROLE_ACTION(roleAccess, "update-status"),
  };

  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined);
    }
  }, [closeModal]);

  useEffect(() => {
    const active: any = head(
      tabOptions.filter((x: any) => x.value == tabActive)
    );
    setTabActiveConf(active);
  }, [tabActive]);

  const navigate = useNavigate();
  
  const [modal, setModal] = useState<any>({
      approved: false,
      size: 'md',
      title: `Kirim Ke APKT`,
    });

  const handleUpdateNoApkt = (item: any) => {
    // Show the modal for updating no_apkt without permission check
    dataSelected.current = item.current;
    setModal((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set('id', item.current?.id_apkt_trans_jar || '');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const handleClose = () => {
    // Close all modals
    setModal((prevState: any) => ({
      ...prevState,
      show: false,
    }));

     // Perbarui trigger setelah modal ditutup
    // setTrigger((prev:any) => prev + 1);
    setTrigger((prev:any) => prev);

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };

  return (
    <>
      {roleActions.update && (
        <Row className="">
          <Col md={12} className="mb-4 position-static">
            <Card className="card-widget position-static">
              <Card.Header className="text-uppercase">
                Monitoring Pengiriman Approve Jadwal Pemeliharaan ke APKT
              </Card.Header>
              <Card.Body>
                <Filter
                  onFilterChange={handleFilterChange}
                  optionCurrentUser={currentUser}
                />
                <div key="2">
                  <TableDataJqxGridNew1
                    // updateKirimApkt={roleActions.update}
                    dataFieldsColsConfig={LAPORAN_RENHAR_JQ()}
                    respDataApi={handleRespDataApi}
                    path={API_PATH().apkt.trans_jar_har}
                    // path={API_PATH().apkt.trans_jar}
                    btnJenisLap={roleActions.update}
                    onClickUpdate={handleUpdateNoApkt}
                    // primaryKey={"id_scd_statusgardu"}
                    primaryKey={"id_apkt_trans_jar_har"}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    filterable={false}
                    filterParams={{
                      // id_pusat:
                      //   optionCurrentUser?.level == "PUSAT"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : queryParams?.__pusat,
                      // id_regional:
                      //   optionCurrentUser?.level == "REGIONAL"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : queryParams?.__regional,
                      // id_pemilik:
                      //   optionCurrentUser?.level == "UNIT_INDUK"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : queryParams?.__pemilik,
                      // id_pengelola:
                      //   optionCurrentUser?.level == "UP2D" ||
                      //     optionCurrentUser?.level == "UP3"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : queryParams?.__pengelola,
                      // id_sub_pengelola:
                      //   optionCurrentUser?.level == "ULP"
                      //     ? optionCurrentUser?.id_unit_lokasi
                      //     : queryParams?.__subpengelola,
                      ...filterValues,
                    }}
                  />
                </div>
              </Card.Body>
            </Card>
          </Col>

          {trigger && (
            <>
              <Col md={12} className="mb-4 position-static">
                <Card className="card-widget position-static">
                  <Tabs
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
                  </Tabs>
                  <Card.Body>
                    <TableDataJqxGridNew
                      dataFieldsColsConfig={tabActiveConf.column}
                      respDataApi={handleRespDetailApi}
                      path={tabActiveConf.pathService}
                      primaryKey={tabActiveConf.primaryKey}
                      filterParams={{ id_apkt_trans_jar_har: trigger }}
                      exportbtn = {false}
                      onRowSelected={handleRowSelected1}
                    />
                  </Card.Body>
                </Card>
              </Col>
            </>
          )}
        </Row>
      )}
      <ModalFormWO modalProps={{...modal, setShow: handleClose}}>
        <JadwalRenHARFormPage
          id_apkt_trans_jar={filterParams?.id_apkt_trans_jar}
          status_apkt_kirim_padam={filterParams?.status_apkt_kirim_padam}
          setModal={setModal}
          handleClose={handleClose}
        />
      </ModalFormWO>
    </>
  );
}
