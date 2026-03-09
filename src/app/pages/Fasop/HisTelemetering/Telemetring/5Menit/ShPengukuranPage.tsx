import React, { useState, useEffect } from 'react';
// import moment from 'moment';

/** CONFIG */
import { HIS_ANALOG_30M_COLUMNS } from '@app/configs/react-table/fasop/spectrum-history.column';

/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import FilterJQ from './FilterJQ'

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { timeFormat } from '@app/helper/time.helper';
import { get } from "lodash";
import StatTelemeteringDetailPage from './StatTelemeteringDetailPage';

export default function ShPengukuranPage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(HIS_ANALOG_30M_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [rowSelected, setRowSelected] = useState<any>();
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data:any)=>{
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        point_number: item.point_number,
        path1: item.path1,
        path2: item.path2,
        path3: item.path3,
        path4: item.path4,
        path5: item.path5,
        tanggal: timeFormat(item.datum),
        value: item?.value,
      });
    });

    setDataRows(dataTableValue)
  }

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  const handleSelectedRows = (v: any) => {
    const selected = get(v, '0');
    setRowSelected(selected);
  };
  return (
    <>
          <FilterJQ  />
      <TableDataListAction 
      add={false} 
      columns={columns} 
      setColumns={setColumns}
      title='Fasop - Histori Telemetering'
      >
     
      </TableDataListAction> 

      <TableData 
      columnsConfig={dataColumns} 
      respDataApi={handleRespDataApi} 
      rowData={dataRows} 
      path={API_PATH().master.fasop.c_point} 
      primaryKey={'id'} 
      filterParams={{ point_type:'A',sort_by:'path1' }} 
      rowSelect={true}
      rowSelectType={'radio'}
      onCheckedRows={handleSelectedRows}
       deleteConfirmation />

      <hr className='my-4' />
          <StatTelemeteringDetailPage 
              filterParams={{ point_number: rowSelected?.point_number ,path3: rowSelected?.path3 }}
              // filterValues={filterValues} 
          />
    </>
  );
}
