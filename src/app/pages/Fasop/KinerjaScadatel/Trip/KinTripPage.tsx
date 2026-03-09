import React, { useState, useEffect } from 'react';
/** CONFIG */
import { SCADATEL_KINERJA_TRIP_BULAN_COLUMN } from  "@app/configs/react-table/fasop/scadatel-column";
/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
// import { Badge } from 'react-bootstrap';
import { get } from "lodash";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';


import KinTripDetailPage from './KinTripDetailPage';



export default function KinTelemeteringPage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(SCADATEL_KINERJA_TRIP_BULAN_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);

  const [rowSelected, setRowSelected] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });


  
  

              /** MAP DATA FROM API RESPONSE */
              const handleRespDataApi = (data: any) => {
                let dataTableValue: any = [];
                data?.forEach((item: any) => {
                  dataTableValue.push({
                    ...item,
                    number: item?.number,
                    point_number: item?.point_number,
                    path1: item?.path1,
                    path2: item?.path2,
                    path3: item?.path3,
                    path4: item?.path4,
                    path5: item?.path5,
                    tripx: item?.tripx,
                    // sukses: item?.sukses,
                    // gagal: item?.gagal,
                    performance: item?.avability
                  });
                });

                // Mengatur data ke state dan mempertahankan urutan asli
                setDataRows(dataTableValue);
              };

/** COLUMN SHOW HIDE EVENT HANDLE */
useEffect(() => {
  let cols: any = columns?.filter(({ show }: any) => show === true);

  let roleAccess = ROLE_ACCESS("telesignal")
  const roleAct = {
    view: ROLE_ACTION(roleAccess, 'view'),
    update: ROLE_ACTION(roleAccess, 'update'),
    delete: ROLE_ACTION(roleAccess, 'delete'),
    upload: ROLE_ACTION(roleAccess, 'upload'),
  };
 
  if (!roleAct?.delete && !roleAct?.update) {
    cols = cols?.filter((item: any) => {
      return item?.accessor != "action"
    })
  }
  setDataColumns(cols);
}, [columns]);

        const handleSelectedRows = (v: any) => {
          const selected = get(v, "0");
          if (selected) {
            let rowParams: any = {};

              // Jika ini adalah parent
              rowParams = {
                path1: selected.path1,
                path3: selected.path3,
              };
          

            // Memperbarui state dengan row yang dipilih
            setRowSelected(rowParams);

            // Menambahkan parameter ke URL menggunakan URLSearchParams
            
          }
        };


  return (
    <>
        <>
          <TableDataListAction
            add={false}
            columns={columns}
            title='Fasop - Kinerja'
            setColumns={setColumns}
            filterLayout='card'
          
          >
            <Filter    />
          </TableDataListAction>
          <TableDataFasop
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id_kin_digital_harian'}
            rowSelect={true}
            rowSelectType={'radio'}
            onCheckedRows={handleSelectedRows}
            path={API_PATH().fasop.kinerja.trip}
            filterParams={{
              sort_by:'-path1',  
              rekap_kinerja: 1,
              id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
          ></TableDataFasop>
 
          
      <hr className='my-4' />
      <KinTripDetailPage
        filterParams={{
          path3: rowSelected?.path3, path1: rowSelected?.path1
        }}
      ></KinTripDetailPage>
        </>
     

    </>
  );
}
