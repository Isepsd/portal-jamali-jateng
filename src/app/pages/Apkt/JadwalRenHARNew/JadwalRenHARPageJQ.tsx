import React, { useState, useEffect } from "react";
import { Row, Col, Card } from "react-bootstrap";
/** CONFIG */
import {
  // LAPORAN_RENHAR_JQ,
  LAPORAN_RENHAR,
  // LAPORAN_RENHAR_DETAIL_JQ,
} from "@app/configs/react-table/apkt.columns.config";``

import { useNavigate } from 'react-router-dom';
/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import { useSelector } from "react-redux";
import Filter from "./UpdateFilter";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { get } from "lodash";
// import qs from "query-string";
// import moment from 'moment';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
import JadwalRenHARFormPage from "./FormUpdateNOAPKTJQ";
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import TableDataListAction from '@app/modules/Table/TableDataListActionDetailPage';

import UpdateJadwalHarDetailPageCopy from './JadwalHarDetailPage'
// import JadwalRenHARFormPage from "./JadwalRenHARFormPage";

// const tabOptions = [
//   {
//     label: "Detail Laporan",
//     value: "1",
//     pathService: API_PATH().apkt.trans_jar_det_har,
//     // pathService: API_PATH().apkt.trans_jar_detail,
//     column: LAPORAN_RENHAR_DETAIL_JQ(),
//     primaryKey: "id_apkt_trans_jar_det",
//   },
// ];

type Props = {
  optionCurrentUser?: any;
  filterParams?: any;

};

export default function MonitoringGarduPageJQ({ filterParams,
  // optionCurrentUser 
}: Props) {
  const { closeModal } = useSelector((state: any) => state.ui);

  // const { currentUser } = useSelector((state: any) => state.auth);
  // const queryParams = qs.parse(location.search);

  /** DATA RESP */
  const [action, setAction] = useState<string>();

  /** ROW */
  const formatMessageText = (text: string) => {
    const isRed = /gagal/i.test(text);
    const isGreen = /sukses/i.test(text);
  
    if (isRed) {
      return `<span style="color:red">${text}</span>`;
    } else if (isGreen) {
      return `<span style="color:green">${text}</span>`;
    } else {
      return text;
    }
  };
  
  
  // Dalam komponen React:
  const MessageComponent = ({ text }: { text: string }) => {
    return (
      <div dangerouslySetInnerHTML={{ __html: formatMessageText(text) }} />
    );
  };
  
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        action: (
          <div className="d-flex gap-2">
            {roleActions?.update && (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => onShowModalEdit(item)}
              >
                <i className="fas fa-edit"></i> Kirim Ke APKT
              </button>
            )}

            {/* {roleActions?.delete && (
            <button
              className="btn btn-sm btn-danger"
              onClick={() => handleDelete(item)}
            >
              <i className="fas fa-trash-alt"></i> Delete
            </button>
          )}
        */}


          </div>
        ),
        id_apkt_trans_jar: item?.id_apkt_trans_jar,
        id_apkt_trans_jar_har: item?.id_apkt_trans_jar_har,
        tgl_laporan: item?.tgl_laporan,
        nama_laporan: item?.nama_laporan,
        jenis_laporan: item?.jenis_laporan,
        gardu: item?.gardu,
        feeder: item?.feeder,
        gi: item?.gi,
        gardu_induk: item?.gardu_induk,
        no_apkt: item?.no_apkt,
        tgl_apkt_kirim: item?.tgl_apkt_kirim,
        status_apkt_kirim: item?.status_apkt_kirim,

        // status_kirim: item?.status_kirim,
        status_kirim: <MessageComponent text={item?.status_kirim} />,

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

        // action: `<button class="action-btn" onclick="handleAction('${item?.id_apkt_trans_jar}')">Action</button>`,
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
    setDataRows(dataTableValue)
  };

  

   const [dataRows, setDataRows] = useState<any>([]);
   const [dataColumns, setDataColumns] = useState<any>([]);
  const [detailsHar, setDetailsHar] = useState<any>();
  const handleSelectedRows = (v: any) => {
      const selected = get(v, "0");
      if (selected) {
        setDetailsHar({
          id_apkt_trans_jar_har: selected.id_apkt_trans_jar_har,
        });
  
  
      }
    };

  // let roleAccess = ROLE_ACCESS("jadwal-renhar");
  // const roleActions = {
  //   view: ROLE_ACTION(roleAccess, "view"),
  //   update: ROLE_ACTION(roleAccess, "update"),
  //   // update_status: ROLE_ACTION(roleAccess, "update-status"),
  // };
  
  const [roleActions, setRoleActions] = useState<any>({});
  const [columns, setColumns] = useState<any>(LAPORAN_RENHAR());
  
  useEffect(() => {
      let cols: any = columns?.filter(({ show }: any) => show === true);
  
      let roleAccess = ROLE_ACCESS("jadwal-renhar")
      const roleAct = {
        view: ROLE_ACTION(roleAccess, "view"),
        update: ROLE_ACTION(roleAccess, "update"),
      };
      setRoleActions(roleAct);
      // if (!roleAct?.delete && !roleAct?.update) {
      //   cols = cols?.filter((item: any) => {
      //     return item?.accessor != "action"
      //   })
      // }
      setDataColumns(cols);
    }, [columns]);

  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined);
    }
  }, [closeModal]);


  const navigate = useNavigate();
  
  const [modal, setModal] = useState<any>({
      approved: false,
      size: 'md',
      title: `Kirim Ke APKT`,
    });

  // const handleUpdateNoApkt = (item: any) => {
  //   // Show the modal for updating no_apkt without permission check
  //   dataSelected.current = item.current;
  //   setModal((prevState: any) => ({
  //     ...prevState,
  //     show: true,
  //   }));

  //   // Add `id` parameter to URL
  //   const params = new URLSearchParams(location.search);
  //   params.set('id', item.current?.id_apkt_trans_jar || '');
  //   navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  // };
  const [dataSelected, setDataSelected] = useState<any>();
  const onShowModalEdit = (item: any) => {
    setDataSelected(item);
    setModal((prevState: any) => ({
      ...prevState,
      show: true,
    }));
    const params = new URLSearchParams(location.search);
    params.set('ids', item.id_apkt_trans_jar_har || '');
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
    // setTrigger((prev:any) => prev);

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
              <TableDataListAction
                      add={false}
                      columns={columns}
                      filterLayout='card'
                      setColumns={setColumns}
                      title='APKT - Jadwal RenHar'
                      path={API_PATH().opsisdis.jadwal_pemeliharaan.har}
                      filterParams={{
                        }}
                      exporting ={false}
                    >
                </TableDataListAction>
              <Card.Body>
                <Filter/>
                <div key="2">
                  {/* <TableDataJqxGridNew1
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
                      ...filterValues,
                    }}
                  /> */}
                  <TableDataUpdate
                          columnsConfig={dataColumns}
                          respDataApi={handleRespDataApi}
                          rowData={dataRows}
                          primaryKey={"id_apkt_trans_jar_har"}
                          rowSelect={true}
                          action={action}
                          rowSelectType={"radio"}
                          onCheckedRows={handleSelectedRows}
                          path={API_PATH().apkt.trans_jar_har}
                          filterParams={{
                            }}
                          selected={dataSelected}
                          pagingPresistance={false}
                          deleteConfirmation
                          ids="ids"
                        />
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* {trigger && (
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
          )} */}
          <Col md={12} className="mb-4">
            <UpdateJadwalHarDetailPageCopy
              filterParams={{
                id_apkt_trans_jar_har: detailsHar?.id_apkt_trans_jar_har,
              }}
  
            />
          </Col>
        </Row>
      )}
      <ModalFormWO modalProps={{...modal, setShow: handleClose}}>
        <JadwalRenHARFormPage
          id_apkt_trans_jar={filterParams?.id_apkt_trans_jar}
          status_apkt_kirim_padam={filterParams?.status_apkt_kirim_padam}
          setModal={setModal}
          handleClose={handleClose}
          dataSelected={dataSelected}
        />
      </ModalFormWO>
    </>
  );
}
