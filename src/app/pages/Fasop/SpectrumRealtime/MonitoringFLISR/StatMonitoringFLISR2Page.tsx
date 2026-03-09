import React, { useState, useEffect } from 'react';
/** CONFIG */
// import { SCADATEL_STATUS_TELESIGNAL_COLUMN } from '@app/configs/react-table/fasop/spectrum-realtime.column'
import { SCADATEL_STATUS_FLISR_COLUMN } from '@app/configs/react-table/fasop/spectrum-realtime.column'
/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
import { Badge } from 'react-bootstrap';


export default function StatMonitoringFLISR2Page() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [columns, setColumns] = useState<any>(SCADATEL_STATUS_FLISR_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);


  /** MAP DATA FROM API RESPONSE */
        const handleRespDataApi = (data: any) => {
          let dataTableValue: any = [];
          data?.forEach((item: any) => {
            dataTableValue.push({
              ...item,
                number: item?.number,
                point_number: item?.point_number,
                nama_pointtype: item?.nama_pointtype,
                path1: item?.path1,
                path2: item?.path2,
                path3: item?.path3,
                path4: item?.path4,
                path5: item?.path5,
                status_2: item?.status_2,
                datum_2: item?.datum_2,
                durasi: item?.durasi,
                value: item?.value,
                datum_capture: item?.datum_capture,
                kesimpulan:(
                  <Badge bg={item?.kesimpulan ==='VALID' ? 'success' : 'danger'} className="text-white">
                    {item?.kesimpulan === 'VALID' ? 'VALID' : 'INVALID'}
                  </Badge>
                ),
                    
            })
          });

          setDataRows(dataTableValue)
        }


  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);


  
  return (
    <>

  
        <>
          <TableDataListAction
            add={false}
            columns={columns}
            title='Fasop - Monitoring FLISR'
            setColumns={setColumns}
            filterLayout='card'
          >
            <Filter />
          </TableDataListAction>
          <TableData
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id'}
            path={API_PATH().fasop.realtime.digital}
            // filterParams={{ id_induk_pointtype: '5a9d6c6f-a333-45cc-9c0f-06e244b7d00c',path1:'CS_FLISR' }}
            filterParams={{ id_induk_pointtype: 'ec46fa3b-5478-437d-969e-feeb85fad2f1' }}
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
          ></TableData>
   
        </>
     

    </>
  );
}
