import React, { useState, useEffect } from 'react';
/** CONFIG */
import { SCADATEL_STATUS_TELESIGNAL_COLUMN } from '@app/configs/react-table/fasop/spectrum-realtime.column'
/** COMPONENTS */
// import TableData from '@app/modules/Table/TableData';
import TableDataFasop from '@app/modules/Table/TableDataFasop';
// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import TableDataListActionDetailPage from '@app/modules/Table/TableDataListActionDetailPage';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
// import { Badge } from 'react-bootstrap';
import { Row, Col } from "react-bootstrap";
import CardWidgetMontor from "@app/components/Card/CardWidgetMontor";
import RekapTrafoGardu from "@app/modules/Dashboard/RekapTrafoGardu";
import { nanoid } from "@reduxjs/toolkit";
import axios from "axios";
import { getAllByPath } from "@app/services/main.service";
import { get } from "lodash";
import { CONFIG_BOX_FLISR } from "@app/configs/monitoring-gardu.config";
import moment from "moment";
import KinTelesignalDetailPage from './MonitoringFLISRDetailPage';


export default function StatTelesignalPage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(SCADATEL_STATUS_TELESIGNAL_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [boxKomulatif] = useState<any>(CONFIG_BOX_FLISR);
  const [rekapKafkaData, setRekapKafkaData] = useState<any[]>([]);
  const [filterParams, setFilterParams] = useState<any>({
      datum_waktu_akhir_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
      datum_waktu_akhir_before: moment().format("YYYY-MM-DD"),
    });

    console.log(setFilterParams);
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

  /** MAP DATA FROM API RESPONSE */
              const handleRespDataApi = (data: any) => {
                let dataTableValue: any = [];
                data?.forEach((item: any) => {
                  dataTableValue.push({
                    ...item,
                    number: item?.number,
                    id_kin_digital_harian: item?.id_kin_digital_harian,
                    point_number: item?.point_number,
                    nama_pointtype: item?.nama_pointtype,
                    path1: item?.path1,
                    path2: item?.path2,
                    path3: item?.path3,
                    path4: item?.path4,
                    poin: item?.poin,
                    durasi_alltime: item?.durasi_alltime,
                    durasi_uptime: item?.durasi_uptime,
                    durasi_downtime: item?.durasi_downtime,
                    avability: item?.avability,
                    avability_rekon: item?.avability_rekon,
                    dcc: item?.dcc,
                    up3: item?.up3,
                    kinerja: 1,
                  });
                });

    
                setDataRows(dataTableValue);
                   // Auto-select the first row for CpointUpload filterParams only
                  if (dataTableValue.length > 0 && !rowSelected) {
                    setRowSelected({ point_number: dataTableValue[0].point_number });
                  }
              };


  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  const [rowSelected, setRowSelected] = useState<any>({
      // nama_induk_pointtype: pointTypeSearchParams,
    });
  const handleSelectedRows = (v: any) => {
            const selected = get(v, "0");
            if (selected) {
              let rowParams: any = {};
  
                // Jika ini adalah parent
                rowParams = {
                  point_number: selected.point_number,
         
                };
            
  
              // Memperbarui state dengan row yang dipilih
              setRowSelected(rowParams);
  
              // Menambahkan parameter ke URL menggunakan URLSearchParams
              
            }
          };
  
  return (
    <>

  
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
          {/* <TableDataListAction
            add={false}
            columns={columns}
            title='Fasop - Monitoring FLISR'
            setColumns={setColumns}
            filterLayout='card'
          >
            <Filter />
          </TableDataListAction> */}
          <TableDataListActionDetailPage
            add={false}
            columns={columns}
            title='Fasop - Monitoring FLISR'
            setColumns={setColumns}
            filterLayout='card'
            // isUpload={roleActions?.update}
            // onShowModal={onShowModal} 
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{
              sort_by:'path1',    
              rekap_kinerja: 1,
              id_induk_pointtype: '5a9d6c6f-a333-45cc-9c0f-06e244b7d00c'}}
          >
            <Filter    />
          </TableDataListActionDetailPage>
          {/* <TableData
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id'}
            path={API_PATH().fasop.realtime.digital}
            filterParams={{ id_induk_pointtype: '5a9d6c6f-a333-45cc-9c0f-06e244b7d00c' }}
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
          ></TableData> */}
          <TableDataFasop
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id_kin_digital_harian'}
            rowSelect={true}
            rowSelectType={'radio'}
            onCheckedRows={handleSelectedRows}
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{
              sort_by:'path1',    
              rekap_kinerja: 1,
              id_induk_pointtype: '5a9d6c6f-a333-45cc-9c0f-06e244b7d00c'}}
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
          ></TableDataFasop>
          <hr className='my-4' />
          <KinTelesignalDetailPage
            filterParams={{
              point_number: rowSelected?.point_number
            }}
          ></KinTelesignalDetailPage>
   
        </>
     

    </>
  );
}
