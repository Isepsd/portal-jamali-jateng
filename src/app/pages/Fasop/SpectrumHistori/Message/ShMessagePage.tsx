import React, { useState, useEffect } from 'react';

/** CONFIG */
import { SOE_COLUMNS } from '@app/configs/react-table/fasop/soe.column';

/** COMPONENTS */
import TableDataHisSoe from '@app/modules/Table/TableDataHisSoe';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import SoeFilter from '@app/modules/Fasop/SoeFilter'
import {timeFormatMilSec } from '@app/helper/time.helper';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import ModalForm from '@app/components/Modals/ModalForm';
import EventFormPagePayload from './EventFormPagePayload';


export default function ShMessagePage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(SOE_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
 
   const [modallog, setModallog] = useState<any>({
      approved: false,
      size: 'lg',
      title: ``,
    });
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
       // Fungsi untuk mengonversi waktu ke GMT+7 dengan mengganti 'T' menjadi spasi
   const convertToGMT7 = (timeStamp: any) => {
    const date = new Date(timeStamp);
    const gmt7Offset = 7 * 60 * 60 * 1000; // GMT+7 dalam milidetik
    const localTime = new Date(date.getTime() + gmt7Offset);
    return localTime.toISOString().replace('T', ' ').replace('Z', ''); // Hapus 'Z' dan ubah 'T' menjadi spasi
  };
    data?.forEach((item: any) => {
    


    // Konversi time_stamp dan system_time_stamp ke GMT+7 dengan spasi
    const timeStampGMT7 = item?.time_stamp ? convertToGMT7(item.time_stamp) : '';
    // const systemTimeStampGMT7 = item?.system_time_stamp ? convertToGMT7(item.system_time_stamp) : '';
    const timemilisec = timeFormatMilSec(timeStampGMT7)
      dataTableValue.push({
        ...item,
        number: item?.number,
        time_stamp: item?.msec ? `${timemilisec}.${item.msec}` : timemilisec,
        // system_time_stamp: item?.system_time_stamp_tzlocal,
        system_time_stamp : timeFormatMilSec(item?.system_time_stamp_tzlocal),
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        path4: item?.path4,
        path5: item?.path5,
        message_text: item?.message_text,
        msgstatus: item?.msgstatus,
        // { text: 'Status', datafield: 'msgstatus', width: '10%', editable: false, },
        // { text: 'Tag', datafield: 'tag', width: '10%', editable: false, },
        // { text: 'Operator', datafield: 'operator', width: '10%', editable: false, },
        // { text: 'Limit', datafield: 'limit', width: '10%', editable: false, },
        // { text: 'value', datafield: 'value', width: '10%', editable: false, },
      });
    });
    setDataRows (dataTableValue);
  };
  const handleLog = () => {

        setModallog((prevState: any) => ({
          ...prevState,
          show: true,
        }));
      };
  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);
 
  return (
    <>

    
      <TableDataListAction 
      add={false} 
      columns={columns} 
      setColumns={setColumns} 
      filterLayout='card'
      title='Fasop - Histori Status'
      >
        <SoeFilter/>
         <div className="d-flex gap-2">
          
             <button
                className="btn btn-sm btn-outline-info d-flex align-items-center gap-1"
                onClick={() => handleLog()}
              >
                <i className="fa fa-file-code"></i> Download CSV
              </button>

          
         
          </div>
      </TableDataListAction>

      <TableDataHisSoe 
      columnsConfig={dataColumns} 
      respDataApi={handleRespDataApi} 
      rowData={dataRows} 
      pagingPresistance={false}
      path={API_PATH().fasop.laporan_scada.soe_alarm_proteksi}
      filterParams={{
        sort_by: "time_stamp",
     
      }}
      primaryKey={'id_kin_digital_harian'} 
      deleteConfirmation />
     <ModalForm modalProps={modallog} ids='ids'>
        <EventFormPagePayload
        
        ></EventFormPagePayload>



      </ModalForm>
    </>
    
  );
}
