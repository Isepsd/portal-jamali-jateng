
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API_PATH } from '@app/services/_path.service';
import { MASTER_FAILHMI } from '@app/configs/react-table/master-opsisdis.columns.config';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';

export default function FAIFIOHLHMIIPage() {
  const navigate = useNavigate();
  const path = API_PATH().master.opsisdis.rekap_padam.fiohl
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelectedtion, setDataSelected] = useState<any>();
  const [action, setAction] = useState<any>();

  const [dataColumns, setDataColumns] = useState<any>(MASTER_FAILHMI);

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  const handleEdit = (item: any) => {
    // navigate(`edit/${item?.id_ref_ep_fiohl}`);
    navigate(`edit/${item?.id}`);
  };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item?.id,
        status: (<BadgeStatus status={item?.status}></BadgeStatus>),
        action: (
          <div className="d-flex gap-2">
            {/* {roleActions?.update && ( */}
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleEdit(item)}
              >
                <i className="fas fa-edit"></i> Edit
              </button>
            {/* )} */}
            {/* {roleActions?.delete && ( */}
              <button
                className="btn btn-danger" // Apply danger style for Delete
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            {/* )} */}
          </div>
        ),
      });
    });

    setDataRows(dataTableValue);
  };

  return (
    <>
      <TableDataListAction 
      add={true} 
      columns={dataColumns} 
      setColumns={setDataColumns} 
      exporting={false} 
      title='Master Data - FAI FIOHL HMI'
      />

      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={'id_ref_ep_fiohl'}
        deleteConfirmation
        action={action}
        selected={dataSelectedtion}
        onCloseModal={setAction}
      /> */}
      <TableDataUpdate
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        primaryKey={"id"}
        rowSelect={true}
        action={action}
        rowSelectType={"radio"}
        path={path}
        filterParams={{
          sort_by: '-tanggal_gangguan',
          }}
        selected={dataSelectedtion}
        pagingPresistance={false}
        deleteConfirmation
        ids="ids"
      />
    </>
  )
}
