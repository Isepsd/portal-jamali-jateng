import React, { useState,useEffect } from 'react';

/** CONFIG */
import { HIS_MASTER_COLUMNS } from '@app/configs/react-table/fasop/spectrum-history.column';

/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListActionDetailPage from '@app/modules/Table/TableDataListActionDetailPage';
/** SERVICE */
import {  Badge } from 'react-bootstrap';
import { API_PATH } from '@app/services/_path.service';


// import KinRtuDetailPageForm from './KinRtuDetailPageForm'
// import ModalForm from '@app/components/Modals/ModalForm';
// import { useSelector } from 'react-redux';

export default function KinTelemeteringDetailPage({ filterParams }: any) {

    const [dataDetailRows, setDataDetailRows] = useState<any>([]);
    const [dataSelectedDetail] = useState<any>();
    const [columnsDetail,SetcolumnsDetail] = useState<any>(HIS_MASTER_COLUMNS());
    const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([])

    // const [action, setAction] = useState<string>();

  
  

  /** MODAL JENIS POINT */

    const handleRespDetailApi = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        dataTableValue.push({
          ...item,
                number: item?.number,
                 id_his: item?.id_his,
                 point_number: item?.point_number,
                 jenis: item?.jenis,
                 path1: item?.path1,
                 path2: item?.path2,
                 path3: item?.path3,
                 path4: item?.path4,
                 path5: item?.path5,
                 datum_1: item?.datum_1,
                 status_1: item?.status_1,
                 value_1: item?.value_1,
                 msec_1: item?.msec_1,
                 datum_2: item?.datum_2,
                 status_2: item?.status_2,
                 value_2: item?.value_2,
                 msec_2: item?.msec_2,
                 durasi: item?.durasi,
                 kesimpulan:(
                   <Badge bg={item?.kesimpulan ==='VALID' ? 'success' : 'danger'} className="text-white">
                     {item?.kesimpulan === 'VALID' ? 'VALID' : 'INVALID'}
                   </Badge>
                 ),
         
        });
      });
      setDataDetailRows(dataTableValue);
    };





      useEffect(() => {
      
        let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);
      

     
        // if (!roleAct?.delete && !roleAct?.update) {
        //   colsdetail = colsdetail?.filter((item: any) => {
        //     return item?.accessor != "action"
        //   })
        // }
      
        setDataColumnsDetail(colsdetail);
      }, [columnsDetail]);
      

    return (
  
        <>
              {filterParams?.point_number  &&        
        <>
        
        <TableDataListActionDetailPage
        add={false}
        columns={columnsDetail}
         title='Detail Histori Master Station'
        setColumns={SetcolumnsDetail}
        path={API_PATH().fasop.history.digital}
        filterLayout='card'
        filterParams={{
          sort_by:'-datum',
          point_number: filterParams?.point_number, jenis_point_in: "MASTER"
          }}
          
      >   
        </TableDataListActionDetailPage>

  
        <TableDataFasop
        columnsConfig={dataColumnsDetail}
        respDataApi={handleRespDetailApi}
        rowData={dataDetailRows}
     path={API_PATH().fasop.history.digital}
        primaryKey={'id_kin_digital_harian'}
        deleteConfirmation
     
        selected={dataSelectedDetail}
        filterParams={{
        sort_by:'-datum',
        point_number: filterParams?.point_number, jenis_point_in: "MASTER"
        }}
        trigger={filterParams?.point_number}
        ids={'ids'}
        pagingPresistance={false}
      />
      </>
            } 
            
         
    
        </>
    );
}
