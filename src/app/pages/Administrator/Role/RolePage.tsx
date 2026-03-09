import React, { useState, useEffect } from 'react';
// import { Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
/** CONFIG */
import { ROLE_COLUMNS } from '@app/configs/react-table.config';
import { API_PATH } from '@app/services/_path.service';
import { IRole } from '@app/interface/role.interface';
import { get } from "lodash";
/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListActionOLD';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import CardPage from '@app/components/Card/CardPage';
import { Col, Row } from 'react-bootstrap';
import RolePageEntri from'./RolePageEntri'
export default function RolePage() {
  const { closeModal } = useSelector((state: any) => state.ui);
  const navigate = useNavigate();


  /** DATA RESP */
 
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  const [columns, setColumns] = useState<any>(ROLE_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
 const [rowSelected, setRowSelected] = useState<any>({
    // nama_induk_pointtype: pointTypeSearchParams,
  });
//  console.log("🚀 ~ RolePage ~ rowSelected:", rowSelected)


  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: IRole) => {
      dataTableValue.push({
        ...item,
        number:item?.number,
        id: item?.id,
        name: item?.name,
        level: item?.level,
        description: item?.description,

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

{roleActions?.update && (
                        <button
                          className="btn btn-sm"
                          style={{ backgroundColor: '#6c757d', color: 'white' }} // Custom gray color for Posting button
                          onClick={() => handleSetPrivileges(item)}
                        >
                          <i className="fas fa-paper-plane"></i> Set Privileges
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

    setDataRows(dataTableValue)
  }
 

  /** SET PRIVILEGES */
  const handleSetPrivileges = (item: any) => {
    navigate(`settings/${item?.id}`);
  };

  /** DELETE HANDLING */
  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction('delete')
  };

  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelected(item);
    setAction('edit')
  };
  const handleSelectedRows = (v: any) => {
    const selected = get(v, "0");
    if (selected) {
      let rowParams: any = { id: selected.id };
  
      // Memperbarui state dengan row yang dipilih
      setRowSelected(rowParams);
  
      // Menambahkan parameter ke URL
      const params = new URLSearchParams(window.location.search);
      params.set("id_roles", selected.id);
      window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
    }
  };
  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
   

    let roleAccess = ROLE_ACCESS("roles")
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

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined)
    }
  }, [closeModal])

  return (
    <>
     <Row>
    <Col md={7}>
    <CardPage title="Role">
      <TableDataListAction
        add={roleActions?.create}
        columns={columns}
        setColumns={setColumns}
        exporting={false}

      ></TableDataListAction>
 
      <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        rowSelect={true}
        rowSelectType={'radio'}
        onCheckedRows={handleSelectedRows}
        path={API_PATH().admin.role}
        primaryKey={'id'}
        action={action}
        selected={dataSelected}
        onCloseModal={setAction}
      ></TableData>
        </CardPage>
        </Col>


         <Col md={5}>
         <RolePageEntri
         
         filterParams={{
          id_roles: rowSelected?.id
          // Use manually selected row for this component
        }}
         />
                    
                    
                    </Col>
                    </Row>
    </>
  );
}
