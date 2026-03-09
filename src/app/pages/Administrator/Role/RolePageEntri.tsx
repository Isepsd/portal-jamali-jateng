import React, { useState, useEffect } from 'react';
// import { Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

/** CONFIG */
import { ROLE_ENTRI_BEBAN_COLUMNS, ROLE_ENTRI_JADWAL_COLUMNS } from '@app/configs/react-table.config';
import { API_PATH } from '@app/services/_path.service';
// import { IRole } from '@app/interface/role.interface';

/** COMPONENTS */
import RoleFormPageEntri from './RoleFormPageEntri';
import RoleFormPageEntriJadwal from './RoleFormPageEntriJadwal';
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListActionOLD';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import CardPage from '@app/components/Card/CardPage';
import { Tab, Tabs } from 'react-bootstrap';
import ModalFormWO from '@app/components/Modals/ModalFormWO';

export default function RolePage({ filterParams }: any) {
  const { closeModal } = useSelector((state: any) => state.ui);
  const navigate = useNavigate();


  /** DATA RESP */

  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  // const [columns, setColumns] = useState<any>(ROLE_COLUMNS());
  // const [dataColumns, setDataColumns] = useState<any>([]);
  // const [dataRows, setDataRows] = useState<any>([]);
  // const [dataSelected] = useState<any>();

  const [columnsGardu, setColumnsGardu] = useState<any>(ROLE_ENTRI_BEBAN_COLUMNS());
  const [columnsJadwal, setColumnsJadwal] = useState<any>(ROLE_ENTRI_JADWAL_COLUMNS());
  const [dataColumnsGardu, setDataColumnsGardu] = useState<any>([]);
  const [dataColumnsJadwal, setDataColumnsJadwal] = useState<any>([]);
  const [dataRowsGardu, setDataRowsGardu] = useState<any>([]);
  const [dataRowsJadwal, setDataRowsJadwal] = useState<any>([]);
  // const [dataSelectedGardu, setDataSelectedGardu] = useState<any>();
  const [modalAdd, setModalAdd] = useState<any>({
    approved: false,
    size: "lg",
    title: `Tambah Data`,
  });

  const [modalAddJadwal, setModalAddJadwal] = useState<any>({
    approved: false,
    size: "lg",
    title: `Tambah Data`,
  });
  /** MAP DATA FROM API RESPONSE */
  //   const handleRespDataApi = (data: any) => {
  //     let dataTableValue: any = [];
  //     data?.forEach((item: IRole) => {
  //       dataTableValue.push({
  //         number:item?.number,
  //         name: item?.name,
  //         level: item?.level,
  //         description: item?.description,

  //         action: (

  //           <div className="d-flex gap-2">
  //           {roleActions?.update && (
  //             <button
  //               className="btn btn-sm btn-primary"
  //               onClick={() => handleEdit(item)}
  //             >
  //               Edit
  //             </button>
  //           )}

  // {/* {roleActions?.update && (
  //                         <button
  //                           className="btn btn-sm"
  //                           style={{ backgroundColor: '#6c757d', color: 'white' }} // Custom gray color for Posting button
  //                           onClick={() => handleSetPrivileges(item)}
  //                         >
  //                           <i className="fas fa-paper-plane"></i> Set Privileges
  //                         </button>
  //                       )} */}
  //           {roleActions?.delete && (
  //             <button
  //               className="btn btn-sm btn-danger"
  //               onClick={() => handleDelete(item)}
  //             >
  //               Delete
  //             </button>
  //           )}
  //         </div>

  //         ),
  //       });
  //     });

  //     setDataRows(dataTableValue)
  //   }
  const handleRespDataApiGardu = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        id_trans_roles_beban_akses: item?.id_trans_roles_beban_akses,
        number: item?.number,
        nama_gardu_induk: item?.nama_gardu_induk,
        description: item?.description,
        level: item?.level,

        // action: (

        //   <div className="d-flex gap-2">
        //     {roleActions?.updateentri && (
        //       <button
        //         className="btn btn-sm btn-primary"
        //         onClick={() => handleEditGardu(item)}
        //       >
        //         Edit
        //       </button>
        //     )}

        //     {/* {roleActions?.updateentri && (
        //                 <button
        //                   className="btn btn-sm"
        //                   style={{ backgroundColor: '#6c757d', color: 'white' }} // Custom gray color for Posting button
        //                   onClick={() => handleSetPrivilegesGardu(item)}
        //                 >
        //                   <i className="fas fa-paper-plane"></i> Set Privileges
        //                 </button>
        //               )} */}
        //     {roleActions?.delete && (
        //       <button
        //         className="btn btn-sm btn-danger"
        //         onClick={() => handleDeleteGardu(item)}
        //       >
        //         Delete
        //       </button>
        //     )}
        //   </div>

        // ),
      });
    });

    setDataRowsGardu(dataTableValue)
  }

  const handleRespDataApiJadwal = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        id: item?.id,
        number: item?.number,
        id_ref_lokasi_up3: item?.id_ref_lokasi_up3,
        id_roles: item?.id_roles,
        status: item?.status,
        nama_up3: item?.nama_up3,
        // action: (

        //   <div className="d-flex gap-2">
        //     {roleActions?.updateentri && (
        //       <button
        //         className="btn btn-sm btn-primary"
        //         onClick={() => handleEditGardu(item)}
        //       >
        //         Edit
        //       </button>
        //     )}

        //     {/* {roleActions?.updateentri && (
        //                 <button
        //                   className="btn btn-sm"
        //                   style={{ backgroundColor: '#6c757d', color: 'white' }} // Custom gray color for Posting button
        //                   onClick={() => handleSetPrivilegesGardu(item)}
        //                 >
        //                   <i className="fas fa-paper-plane"></i> Set Privileges
        //                 </button>
        //               )} */}
        //     {roleActions?.delete && (
        //       <button
        //         className="btn btn-sm btn-danger"
        //         onClick={() => handleDeleteGardu(item)}
        //       >
        //         Delete
        //       </button>
        //     )}
        //   </div>

        // ),
      });
    });

    setDataRowsJadwal(dataTableValue)
  }



  const handleAdd = () => {
    // Open the add modal
    setModalAdd((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Remove `id` parameter from URL
    const params = new URLSearchParams(location.search);
    params.delete('id');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };


  const handleAddJadwal = () => {
    // Open the add modal
    setModalAddJadwal((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Remove `id` parameter from URL
    const params = new URLSearchParams(location.search);
    params.delete('id');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };




  /** SET PRIVILEGES */
  // const handleSetPrivileges = (item: any) => {

  //   navigate(`settingsentri/${item?.id_trans_roles_beban_akses}`);
  // };

  /** DELETE HANDLING */
  // const handleDelete = (item: any) => {
  //   setDataSelected(item);
  //   setAction('delete')
  // };

  // /** EDIT HANDLING */
  // const handleEdit = (item: any) => {
  //   setDataSelected(item);
  //   setAction('edit')
  // };

  // const handleSetPrivilegesGardu = (item: any) => {
  //   navigate(`settingentri/${item?.id}`);
  // };
  // const handleDeleteGardu = (item: any) => {
  //   setDataSelectedGardu(item.id_trans_roles_beban_akses);
  //   setAction('delete')
  // };

  // /** EDIT HANDLING */
  // const handleEditGardu = (item: any) => {
  //   setDataSelectedGardu(item);
  //   setAction('editentri')
  // };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    // let cols: any = columns?.filter(({ show }: any) => show === true);
    let colsGardu: any = columnsGardu?.filter(({ show }: any) => show === true);
    let colsJadwal: any = columnsJadwal?.filter(({ show }: any) => show === true);

    let roleAccess = ROLE_ACCESS("roles")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      create: ROLE_ACTION(roleAccess, 'create'),
      updateentri: ROLE_ACTION(roleAccess, 'updateentri'),
      createentri: ROLE_ACTION(roleAccess, 'createentri'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
    };
    setRoleActions(roleAct);
    // if (!roleAct?.delete && !roleAct?.update) {
    //   cols = cols?.filter((item: any) => {
    //     return item?.accessor != "action"
    //   })
    // }
    // setDataColumns(cols);
    setDataColumnsJadwal(colsJadwal);
    setDataColumnsGardu(colsGardu);
  }, [columnsGardu]);

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined)
    }
  }, [closeModal])

  const handleClose = () => {
    // Close all modals

    setModalAdd((prevState: any) => ({
      ...prevState,
      show: false,
    }));


    setModalAddJadwal((prevState: any) => ({
      ...prevState,
      show: false,
    }));


    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };
  return (
    <>

      <CardPage title="Akses">

        {filterParams?.id_roles && (
          <Tabs defaultActiveKey="entri-beban" id="detail-tabs">
            <Tab eventKey="entri-beban" title="Entri Beban">
              <TableDataListAction
                add={roleActions?.createentri}
                columns={columnsGardu}
                setColumns={setColumnsGardu}
                exporting={false}
                onClickAdd={handleAdd}
              />
              <TableData
                columnsConfig={dataColumnsGardu}
                respDataApi={handleRespDataApiGardu}
                rowData={dataRowsGardu}
                path={API_PATH().admin.role_entri_beban}
                primaryKey={'id_trans_roles_beban_akses'}
                action={action}
                filterParams={{
                  sort_by: '-id_ref_lokasi_gi',
                  id_roles: filterParams?.id_roles
                }}
                trigger={filterParams?.id_roles}
                // selected={dataSelectedGardu}
                onCloseModal={setAction}
              />
            </Tab>

            <Tab eventKey="entri-jadwal" title="Entri Jadwal">
              <TableDataListAction
                add={roleActions?.createentri}
                columns={columnsGardu}
                setColumns={setColumnsJadwal}
                exporting={false}
                onClickAdd={handleAddJadwal}
              />
              <TableData
                columnsConfig={dataColumnsJadwal}
                respDataApi={handleRespDataApiJadwal}
                rowData={dataRowsJadwal}
                path={API_PATH().admin.role_entri_jadwal}
                primaryKey={'id'}
                action={action}
                filterParams={{
                  sort_by: '-datum',
                  id_roles: filterParams?.id_roles
                }}
                trigger={filterParams?.id_roles}
                // selected={dataSelectedGardu}
                onCloseModal={setAction}
              />
            </Tab>
          </Tabs>
        )}
      </CardPage>



      <ModalFormWO modalProps={{ ...modalAdd, setShow: handleClose }}>
        <RoleFormPageEntri handleClose={handleClose} />
      </ModalFormWO>

      <ModalFormWO modalProps={{ ...modalAddJadwal, setShow: handleClose }}>
        <RoleFormPageEntriJadwal handleClose={handleClose} />
      </ModalFormWO>

    </>
  );
}
