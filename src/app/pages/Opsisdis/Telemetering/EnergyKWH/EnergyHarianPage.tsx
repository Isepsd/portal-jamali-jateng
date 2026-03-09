import React, { useState, useEffect } from 'react';
/** CONFIG */
import { KWH_HARIAN } from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListActionDetailPage from '@app/modules/Table/TableDataListActionDetailPage';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
// import { Badge } from 'react-bootstrap';
import { get } from "lodash";

// import CpointUpload from './CpointUpload'
import KinRtuDetailPage from './EnergyHarianDetailPage';
// import moment from 'moment';


export default function KinRtuPage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(KWH_HARIAN());
  const [dataColumns, setDataColumns] = useState<any>([]);
 
  const [rowSelected, setRowSelected] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });




  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any, index: number) => {
      dataTableValue.push({
        ...item,
        index: index,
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

  // let roleAccess = ROLE_ACCESS("rtu")
  // const roleAct = {
  //   view: ROLE_ACTION(roleAccess, 'view'),
  //   update: ROLE_ACTION(roleAccess, 'update'),
  //   delete: ROLE_ACTION(roleAccess, 'delete'),
  //   upload: ROLE_ACTION(roleAccess, 'upload'),
  // };
  // setRoleActions(roleAct);
  // if (!roleAct?.delete && !roleAct?.update) {
  //   cols = cols?.filter((item: any) => {
  //     return item?.accessor != "action"
  //   })
  // }
  setDataColumns(cols);
}, [columns]);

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
        // const [filterValues,setFilterValues] = useState<any>({
        //   datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
        //   datum_range_before: moment().format("YYYY-MM-DD") ,
        // });
        // const handleFilterChange = (newFilterValues: any) => {
        //   setFilterValues((prev: any) => ({ ...prev, ...newFilterValues }));
        // };
        

  return (
    <>
        <>
          <TableDataListActionDetailPage
            add={false}
            columns={columns}
            title='Telemetering - KWH Harian'
            setColumns={setColumns}
            filterLayout='card'
            path={API_PATH().fasop.kinerja.digital}
           
            filterParams={{  
              sort_by:'path1', 
             rekap_kinerja: 1,
             id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
          >
            <Filter   />
          </TableDataListActionDetailPage>
          <TableDataFasop
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id_kin_digital_harian'}
            // rowSelect={true}
            // rowSelectType={'radio'}
            onCheckedRows={handleSelectedRows}
            // filterValues={filterValues}
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{  
             sort_by:'path1', 
            rekap_kinerja: 1,
            id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
    
          ></TableDataFasop>
     
          
      <hr className='my-4' />
      <KinRtuDetailPage
        filterParams={{
          point_number: rowSelected?.point_number // Use manually selected row for this component
        }}

        
      ></KinRtuDetailPage>
        </>
     

    </>
  );
}
