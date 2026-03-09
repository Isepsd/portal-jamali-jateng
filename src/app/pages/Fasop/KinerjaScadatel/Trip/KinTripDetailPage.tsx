import React, { useState,useEffect } from 'react';

/** CONFIG */
import { SCADATEL_KINERJA_DETAIL_COLUMN } from "@app/configs/react-table/fasop/scadatel-column";
/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
/** SERVICE */

import { API_PATH } from '@app/services/_path.service';

import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';


import { useSelector } from 'react-redux';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
export default function KinTelemeteringDetailPage({ filterParams }: any) {

    const [dataDetailRows, setDataDetailRows] = useState<any>([]);
    const [dataSelectedDetail] = useState<any>();
    const [columnsDetail,SetcolumnsDetail] = useState<any>(SCADATEL_KINERJA_DETAIL_COLUMN());
    const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([])

    const [action, setAction] = useState<string>();
    const { closeModal } = useSelector((state: any) => state.ui);
  /** MODAL JENIS POINT */
 
    const handleRespDetailApi = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        dataTableValue.push({
          ...item,
          id: item?.id,
          number: item?.number,
          path1: item?.path1,
          path2: item?.path2,
          path3: item?.path3,
          path4: item?.path4,
          datum_1: item?.datum_1,
          datum_2: item?.datum_2,
          ocr: item?.ocr,
          gfr: item?.gfr,
          i: item?.i,
          ifr: item?.ifr,
          ifs: item?.ifs,
          ift: item?.ift,
          ifn: item?.ifn,
          cbtr: item?.cbtr
        
        });
      });
      setDataDetailRows(dataTableValue);
    };



 

  /** EDIT HANDLING */


    /** HANDLE CLOSE MODAL */
    useEffect(() => {
      if (closeModal && action) {
        setAction(undefined)
      }
    }, [closeModal])
   


      useEffect(() => {
      
        let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);
      
        let roleAccess = ROLE_ACCESS("point-analog-digital")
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
    {filterParams?.path3 && filterParams?.path1 && (
      <>
        <TableDataListAction
          add={false}
          columns={columnsDetail}
          title="Detail Trip"
          setColumns={SetcolumnsDetail}
          filterLayout="card"
        />
        
        <TableDataFasop
          columnsConfig={dataColumnsDetail}
          respDataApi={handleRespDetailApi}
          rowData={dataDetailRows}
          path={API_PATH().fasop.history.trip}
          primaryKey="id_kin_digital_harian"
          deleteConfirmation
          action={action}
          pagingPresistance={false}
          selected={dataSelectedDetail}
          filterParams={{
            sort_by: '-datum_1',
            path1: filterParams?.path1,
            path3: filterParams?.path3,
          }}
          trigger={filterParams?.path3}
          ids="ids"
        />
      </>
    )}
  </>
);
}