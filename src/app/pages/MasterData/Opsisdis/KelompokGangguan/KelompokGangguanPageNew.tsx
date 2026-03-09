
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API_PATH } from '@app/services/_path.service';
import { MASTER_KELOMPOK_GANGGUAN } from '@app/configs/react-table/master-opsisdis.columns.config';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function KelompokGangguanPage() {
  const navigate = useNavigate();
  const path = API_PATH().master.opsisdis.rekap_padam.kelompok_penyebab
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelectedtion, setDataSelected] = useState<any>();
  const [action, setAction] = useState<any>();
  const [roleActions, setRoleActions] = useState<any>({});
  const [columns, setColumns] = useState<any>(MASTER_KELOMPOK_GANGGUAN());
  const [dataColumns, setDataColumns] = useState<any>([]);

  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  const handleEdit = (item: any) => {
    // navigate(`edit/${item?.id_ref_ep_penyebab_ggn}`);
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
        // kategori: item?.ref_ep_kat_ggn?.nama,
        nama: item?.nama,
        kategori: item?.kategori,
        status: (<BadgeStatus status={item?.status}></BadgeStatus>),
        action: (
          <div className="d-flex gap-2">
            {roleActions?.update && (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleEdit(item)}
              >
                <i className="fas fa-edit"></i> Edit
              </button>
            )}
            {roleActions?.delete && (
              <button
                className="btn btn-danger" // Apply danger style for Delete
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            )}
          </div>
        ),
      });
    });

    setDataRows(dataTableValue);
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("kelompok-gangguan")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      create: ROLE_ACTION(roleAccess, 'create'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action"
      })
    }
    setDataColumns(cols);
  }, [columns]);

  return (
    <>
      <TableDataListAction 
      add={roleActions?.create} 
      columns={columns} 
      setColumns={setColumns} 
      exporting={false}
      title='Master Data - Kelompok Gangguan'
       />


      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={'id'}
        deleteConfirmation
        action={action}
        selected={dataSelectedtion}
        onCloseModal={setAction} */}

        <TableDataUpdate
                columnsConfig={dataColumns}
                respDataApi={handleRespDataApi}
                rowData={dataRows}
                primaryKey={"id"}
                // rowSelect={true}
                action={action}
                // rowSelectType={"radio"}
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
