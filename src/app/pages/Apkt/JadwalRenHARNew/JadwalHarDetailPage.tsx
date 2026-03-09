import React, { useState, useEffect } from 'react';

/** CONFIG */
import { LAPORAN_RENHAR_DETAIL } from "@app/configs/react-table/apkt.columns.config";

/** COMPONENTS */
import { Tabs, Tab } from 'react-bootstrap';
import TableDataDetailJadwal from '@app/modules/Table/TableDataDetailJadwal';
import TableDataListAction from '@app/modules/Table/TableDataListActionDetailPage';
/** SERVICE */
// import {  Form } from 'react-bootstrap';
import { API_PATH } from '@app/services/_path.service';

import { useSelector } from 'react-redux';
// import { get } from "lodash";
export default function KinTelemeteringDetailPage({ filterParams }: any) {
  const [columnsDetailGardu, SetcolumnsDetailGardu] = useState<any>(LAPORAN_RENHAR_DETAIL());
  const [dataColumnsDetailGardu, setDataColumnsDetailGardu] = useState<any>([])
  const [dataDetailRowsgardu, setDataDetailRowsgardu] = useState<any>([]);
  const [action, setAction] = useState<string>();

  const { closeModal } = useSelector((state: any) => state.ui);

  useEffect(() => {
  
      
      let colsDetailGardu: any = columnsDetailGardu?.filter(({ show }: any) => show === true);
  
      
  
      // if (!roleAct?.delete && !roleAct?.update) {
      //   colsdetail = colsdetail?.filter((item: any) => {
      //     return item?.accessor != "action"
      //   })
      // }
  
      setDataColumnsDetailGardu(colsDetailGardu);
    }, [columnsDetailGardu]);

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
  const handleRespDataApigar = (data: any) => {
    let dataTableValue: any = [];
    // Memfilter data berdasarkan filterParams
    data?.forEach((item: any) => {

      dataTableValue.push({

        // number: item?.number,
        // id_apkt_trans_jar_har: item?.id_apkt_trans_jar_har,
        // id_apkt_trans_jar_har: item?.id_apkt_trans_jar_har,
        // gardu: item?.gardu?.nama_lokasi,
        // penyulang: item?.gardu?.nama_penyulang?.nama_lokasi,
        // gardu_induk: item?.gardu?.nama_gardu_induk?.nama_lokasi,
        // up3_1: item?.gardu?.nama_up3_1?.nama_lokasi,
        // alamat: item?.gardu?.alamat,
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
        status_kirim_padam: <MessageComponent text={item?.status_kirim_padam} />,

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



    setDataDetailRowsgardu(dataTableValue);
  };





  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined)
    }
  }, [closeModal])


  return (
    <>
      {filterParams?.id_apkt_trans_jar_har && (
        <Tabs defaultActiveKey="table" id="detail-tabs" >
          <Tab eventKey="table" title="APKT HAR">
            <br />
            <TableDataListAction
              add={false}
              columns={columnsDetailGardu}
              title="Detail APKT HAR"
              setColumns={SetcolumnsDetailGardu}
              filterLayout="card"
              path={API_PATH().apkt.trans_jar_det_har}
              filterParams={{
                sort_by: '-datum',
                id_apkt_trans_jar_har: filterParams?.id_apkt_trans_jar_har,
              }}
              exporting ={false}
            />
            <TableDataDetailJadwal
              columnsConfig={dataColumnsDetailGardu}
              respDataApi={handleRespDataApigar}
              rowData={dataDetailRowsgardu}
              path={API_PATH().apkt.trans_jar_det_har}
              primaryKey="id_apkt_trans_jar_har"
              deleteConfirmation
              // action={action}
              // selected={dataSelectedDetailGardu}
              filterParams={{
                sort_by: '-datum',
                id_apkt_trans_jar_har: filterParams?.id_apkt_trans_jar_har,
              }}
              trigger={filterParams?.id_apkt_trans_jar_har}
              ids="id"
              pagingPresistance={false}
            />
          </Tab>
        </Tabs>
      )}
    </>
  );
}
