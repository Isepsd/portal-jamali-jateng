import React, { useState, useEffect } from 'react';
/** CONFIG */
import { SCADATEL_STATUS_SOE_COLUMN } from '@app/configs/react-table/fasop/spectrum-realtime.column'
/** COMPONENTS */
import TableDatasoe from '@app/modules/Table/TableDatasoe';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import {timeFormatMilSec } from '@app/helper/time.helper';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { getAllByPath } from '@app/services/main.service';
import axios from 'axios';


export default function StatSoePage() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>(SCADATEL_STATUS_SOE_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);

  const formatMessageText = (text: string) => {
    const isFailed = /failed/i.test(text);
    return isFailed ? `<span style="color:red">${text}</span>` : text;
  };
  
  // Dalam komponen React:
  const MessageComponent = ({ text }: { text: string }) => {
    return (
      <div dangerouslySetInnerHTML={{ __html: formatMessageText(text) }} />
    );
  };
  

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

        data?.forEach((item: any,index: number) => {
          // Konversi time_stamp dan system_time_stamp ke GMT+7 dengan spasi
          const timeStampGMT7 = item?.time_stamp ? convertToGMT7(item.time_stamp) : '';
          // const systemTimeStampGMT7 = item?.system_time_stamp ? convertToGMT7(item.system_time_stamp) : '';
        const timemilisec = timeFormatMilSec(timeStampGMT7)
          dataTableValue.push({
            no: index + 1, // Gunakan index + 1 untuk nomor urut
            time_stamp: item?.msec ? `${timemilisec}.${item.msec}` : timemilisec,
            system_time_stamp: timeFormatMilSec (item?.system_time_stamp_tzlocal),
            message_text: <MessageComponent text={item?.message_text} />
          });
        });

        setDataRows(dataTableValue)
      };


  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = {
          keyword: '', // Replace with your actual keyword
          page: 1,
          limit: 20,
          sort_by: '-system_time_stamp',
        };

        const req: any = await getAllByPath(API_PATH().fasop.realtime.soe, params, source.token);

        const { results } = req;
        handleRespDataApi(results);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    const timer = setInterval(() => {
      fetchData();
    }, 5000); // Refresh every 5 seconds (5000 milliseconds)

    // Initial data fetch
    fetchData();

    return () => {
      source.cancel();
      clearInterval(timer);
    };
  }, []);
  return (
    <>

  
        <>
          <TableDataListAction
            add={false}
            columns={columns}
            title='Fasop - Status Realtime'
            setColumns={setColumns}
            filterLayout='card'
          >
      
          </TableDataListAction>
          <TableDatasoe
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id'}
            paging={false}
            path={API_PATH().fasop.realtime.soe}
            filterParams={{ sort_by: '-system_time_stamp'}} // Use the filterParams state
            selected={dataSelected}
            deleteConfirmation
            pagingPresistance={false}
          ></TableDatasoe>
   
        </>
     

    </>
  );
}
