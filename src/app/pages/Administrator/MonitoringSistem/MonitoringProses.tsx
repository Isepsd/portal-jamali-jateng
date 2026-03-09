import { MONITORING_PROSES_COL } from "@app/configs/react-table/fasop/monitoring-proses.column";
import TableData from "@app/modules/Table/TableData";
import TableDataListAction from "@app/modules/Table/TableDataListAction";
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import { Badge } from 'react-bootstrap';
import { getAllByPath } from '@app/services/main.service';
import axios from 'axios';


export default function MonitoringProses() {
  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(MONITORING_PROSES_COL());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const source = axios.CancelToken.source();
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];

    data?.forEach((item: any) => {
      let badgeColor = '';
      let statusText = '';

      if (item.status === 'active') {
        badgeColor = 'success'; // Bootstrap class for green badge
        statusText = 'Active';
      } else if (item.status === 'inactive') {
        badgeColor = 'danger'; // Bootstrap class for red badge
        statusText = 'Inactive';
      } else {
        statusText = item.status; // Keep original status if it’s neither active nor inactive
      }

      let jobStateColor = '';
      let jobStateText = '';
      let tooltipText = '';

      switch (item.job_state) {
        case 'running':
          jobStateColor = 'green';
          jobStateText = 'Running';
          break;
        case 'failed':
          jobStateColor = 'orange';
          jobStateText = 'Failed';
          break;
        case 'stopped':
          jobStateColor = 'gray';
          jobStateText = 'Stopped';
          break;
        case 'error':
          jobStateColor = 'red';
          jobStateText = 'Error';
          break;
        default:
          jobStateText = item.job_state; // Keep original job state if none match
      }

      tooltipText = item.exception || item.job_state; // Use exception if available
      if (item.traceback) {
        tooltipText += `\n${item.traceback}`; // Append traceback if available
      }

      dataTableValue.push({
        ...item,
        name: item?.name,
        number: item?.number,
        tgl_update_proses: item?.tgl_update_proses,
        status_data: (
          <Badge bg={badgeColor} className="text-white">
            {statusText}
          </Badge>
        ),
        job_state: (
          <span
            style={{
              color: 'white',
              backgroundColor: jobStateColor,
              padding: '2px',
              borderRadius: '2px',
              cursor: 'pointer',
            }}
            title={tooltipText} // Tooltip text for job state
          >
            {jobStateText}
          </span>
        ),
        group_proses: item?.group_proses,
        expire_running: item?.expire_running,
        expire_satuan: item?.expire_satuan,
        keterangan: item?.keterangan,
      });
    });

    setDataRows(dataTableValue);
  };



  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = {
          keyword: '', // Replace with your actual keyword
          page: 1,
          limit: 10,
        };

        const req: any = await getAllByPath(API_PATH().admin.scheduler, params, source.token);

        const { results } = req;
        handleRespDataApi(results);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    const timer = setInterval(() => {
      fetchData();
    }, 30000); // Refresh every 5 seconds (5000 milliseconds)

    // Initial data fetch
    fetchData();

    return () => {
      source.cancel();
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  return (
    <>

      <div style={{ marginTop: '-55px' }} >
        <TableDataListAction
          add={false}
          columns={columns}
          setColumns={setColumns}
          filterLayout='card'
          exporting={false}
          reload={false}
          column={false}
          title='Dashboard - Sistem'
        ></TableDataListAction>

        <TableData
          columnsConfig={dataColumns}
          respDataApi={handleRespDataApi}
          rowData={dataRows}
          path={API_PATH().admin.scheduler}
          primaryKey={'id'}
          deleteConfirmation
        ></TableData>
      </div>
    </>
  );
}
