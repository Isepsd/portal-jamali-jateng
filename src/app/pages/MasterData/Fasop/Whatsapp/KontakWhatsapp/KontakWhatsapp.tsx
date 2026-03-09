import React, { useEffect, useState } from "react";
import TableData from "@app/modules/Table/TableData";
import TableDataListAction from "@app/modules/Table/TableDataListAction";
import { API_PATH } from "@app/services/_path.service";
/** CONFIG */
import { WHATSAPP_KONTAK_COLUMNS } from "@app/configs/react-table/master-fasop.columns.config";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { useSelector } from "react-redux";
import {  Form } from 'react-bootstrap';
export default function MonitoringProsesPage() {
  const [dataRows, setDataRows] = useState<any>([]);
    const { closeModal } = useSelector((state: any) => state.ui);
  const [columns, setColumns] = useState<any>(WHATSAPP_KONTAK_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
    const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  const [dataSelected, setDataSelected] = useState<any>();
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        id_wa_kontak: item?.id_wa_kontak,
        nama: item?.nama,
        no_kontak: item?.no_kontak,
        status: (  <div className="position-relative text-center w-100">
          <Form.Check checked={item?.status === 1} disabled />
        </div>),
        action: (
          <div className="d-flex gap-2">
            {roleActions?.update && (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>
            )}
            {roleActions?.delete && (
              <button
                className="btn btn-sm btn-danger"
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



  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelected(item);
    setAction('edit');
  };
 
  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete');
  };

  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("nomor-kontak")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
      create: ROLE_ACTION(roleAccess, 'create'),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action"
      })
    }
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
        add={roleActions?.create}
        columns={columns}
        setColumns={setColumns}
        filterLayout='card'
        title={'WhatsApp Kontak'}
      ></TableDataListAction>

      <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        selected={dataSelected}
        action={action}
        path={API_PATH().master.fasop.whatsapp.kontak}
        primaryKey={"id_wa_kontak"}
        deleteConfirmation
      ></TableData>
    </>
  );
}
