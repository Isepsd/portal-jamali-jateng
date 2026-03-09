import React, { useState, useEffect } from 'react';

/** CONFIG */
import { HIS_MASTER_COLUMNS } from '@app/configs/react-table/fasop/spectrum-history.column';

/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import HistoryFilter from './HistoryFilter';
import { useSelector } from 'react-redux';
import { Badge } from 'react-bootstrap';



export default function ShMasterPage() {
  /** DATA RESP */
  const { closeModal } = useSelector((state: any) => state.ui);
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [columns, setColumns] = useState<any>(HIS_MASTER_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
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

    setDataRows(dataTableValue)
  }

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
   
    setDataColumns(cols);
  }, [columns]);

    /** HANDLE CLOSE MODAL */
    useEffect(() => {
      if (closeModal && action) {
        setAction(undefined)
      }
    }, [closeModal])
  
  return (
    <>
      <TableDataListAction 
        add={false} 
        columns={columns} 
        setColumns={setColumns} 
        filterLayout='card'
        title='Fasop - Histori Status'
      >
        <HistoryFilter />
      </TableDataListAction>

      <TableDataFasop 
      columnsConfig={dataColumns} 
      respDataApi={handleRespDataApi} 
      rowData={dataRows} 
      selected={dataSelected}
      action={action}
      primaryKey={'id_his'}
      path={API_PATH().fasop.history.digital}
      filterParams={{ id_induk_pointtype: "3fc4d6b6-6faf-4089-a020-344d16ad4208", jenis_point_in: "MASTER" }}
      deleteConfirmation
      pagingPresistance={false}
      />
 
    </>

    
  );
  
}
