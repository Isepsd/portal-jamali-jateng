import React, { useState,useEffect } from 'react';

/** CONFIG */
import { DETAIL_HIS_REMOTE_COLUMNS } from "@app/configs/react-table/fasop/scadatel-column";
/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableData';
/** SERVICE */
import {  Form } from 'react-bootstrap';
import { API_PATH } from '@app/services/_path.service';

import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

export default function KinTelemeteringDetailPage({ filterParams }: any) {

    const [dataDetailRows, setDataDetailRows] = useState<any>([]);
    const [dataSelectedDetail] = useState<any>();
    const [columnsDetail,SetcolumnsDetail] = useState<any>(DETAIL_HIS_REMOTE_COLUMNS());
    const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([])

  /** MODAL JENIS POINT */
 
    const handleRespDetailApi = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        dataTableValue.push({
          ...item,
          number: item?.number,
       
          id_kin_digital_harian:item?.id_kin_digital_harian,
          thn_bln:item?.thn_bln,
          point_number: item?.point_number,
          path1: item?.path1,
          path2: item?.path2,
          path3: item?.path3,
          path4: item?.path4,
          path5: item?.path5,
          status_2: item?.status_2,
          datum: item?.datum,
          durasi_alltime: item?.durasi_alltime,
          durasi_uptime: item?.durasi_uptime,
          durasi_downtime: item?.durasi_downtime,
          avability: item?.avability,
          kinerja: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.kinerja} disabled /></div>),
          nama_pointtype: item?.nama_pointtype,
          rekon: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.rekon} disabled /></div>),
          datum_rekon: item?.datum_rekon,
          kesimpulan_rekon: item?.kesimpulan_rekon,
          keterangan: item?.keterangan,
          kesimpulan: item?.kesimpulan,
          performance_rekon: item?.performance_rekon,
        
        });
      });
      setDataDetailRows(dataTableValue);
    };


      useEffect(() => {
      
        let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);
      
        let roleAccess = ROLE_ACCESS("rtu")
        const roleAct = {
          view: ROLE_ACTION(roleAccess, 'view'),
          update: ROLE_ACTION(roleAccess, 'update'),
          delete: ROLE_ACTION(roleAccess, 'delete'),
          upload: ROLE_ACTION(roleAccess, 'upload'),
        };
      
     
        if (!roleAct?.delete && !roleAct?.update) {
          colsdetail = colsdetail?.filter((item: any) => {
            return item?.accessor != "action"
          })
        }
      
        setDataColumnsDetail(colsdetail);
      }, [columnsDetail]);
      

    return (
        <>
      {filterParams?.point_number  &&
       <>
            <TableDataListAction
            add={false}
            columns={columnsDetail}
             title='Detail Remote Control'
            setColumns={SetcolumnsDetail}
            filterLayout='card'
          >   
            </TableDataListAction>      
        <TableDataFasop
        columnsConfig={dataColumnsDetail}
        respDataApi={handleRespDetailApi}
        rowData={dataDetailRows}
        path={API_PATH().fasop.history.rc}
        primaryKey={'id_kin_digital_harian'}
        deleteConfirmation
        selected={dataSelectedDetail}
        filterParams={{
       sort_by:'datum_1',
       point_number: filterParams?.point_number
        }}
        trigger={filterParams?.point_number}
        ids={'ids'}
      />
  </>
            } 
            
           
        </>
    );
}
