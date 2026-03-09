import React, { useState, useEffect, useMemo, useCallback,useRef } from "react";
import JqxTreeGridDashboard from '@app/components/JqxTreeGrid/JqxTreeGridDashboard';
import { JENIS_POINT_COLUMNS_JQ } from './master-fasop.columns.config';
import { API_PATH } from "@app/services/_path.service";
import FasJenisPointDetailPage from "./FasJenisPointDetailPageJQ";
// import ModalForm from "@app/components/Modals/ModalForm";
// import FasJenisPointFormPage from "./JenisPointForm";
import { useSearchParams } from "react-router-dom";
// import { useSelector } from "react-redux";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { get } from 'lodash';
import JqxWindow from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxwindow';

export default function FasJenisPointPage() {
  let [searchParams, setSearchParams] = useSearchParams();
  // const { activePaging, closeModal } = useSelector((state: any) => state.ui);
  const [filters] = useState<any>();
  const [rowSelected, setRowSelected] = useState<any>();

  // const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  const alertWindow = useRef<JqxWindow>(null);
  const ShowAlert = (): void => {
    alertWindow.current?.open();
  };

  // const navigate = useNavigate();

  /** MODAL JENIS POINT */
  // const [modal, setModal] = useState<any>({
  //   approved: false,
  //   size: "lg",
  //   title: `Jenis Point`,
  // });

  /** DELETE HANDLING */
  const handleDelete = (item: any) => {
    console.log(item);
    // setAction('delete');
  };

  
  
const handleSelectedRows = useCallback((row: any) => {
  // Cek apakah row yang dipilih adalah parent atau child
 
  if (row?.parent) {
    // Jika ini adalah child
    setRowSelected({
      nama_induk_pointtype: row.parent.nama_pointtype, // Parent's nama_pointtype
      nama_pointtype: row.nama_pointtype, // Child's nama_pointtype
    });

    // Lakukan sesuatu dengan filterParams untuk children
    console.log('Filter Params for Child:', {
      nama_induk_pointtype: row.parent.nama_pointtype,
      // nama_pointtype: null,
    });
  } else {
    // Jika ini adalah parent
    setRowSelected({
      nama_induk_pointtype: row.nama_pointtype, // Parent's nama_pointtype
      nama_pointtype: null,
    });

    // Lakukan sesuatu dengan filterParams untuk parent
    console.log('Filter Params for Parent:', {
      nama_induk_pointtype: row.nama_pointtype,
      // nama_pointtype: null,
    });
  }
}, [setRowSelected]);
  /** EDIT HANDLING */
  const handleEdit = useCallback((item: any) => {
    // if (rowSelected) {
      if(item){
        searchParams.delete('id');
        searchParams.append('id', item);
        setSearchParams(searchParams);
      // }else{
      //   navigate(`edit/${rowSelected.id_pointtype}`);
      // }
    } else {
      ShowAlert();
    }
    
  }, [rowSelected]);

   /** COLUMN SHOW HIDE EVENT HANDLE */
   useEffect(() => {
    // let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("jenis-point");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      create: ROLE_ACTION(roleAccess, "create"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
    };
    setRoleActions(roleAct);
  }, []);


  // const handleAddClick = () => {
  //   setModal((prevState: any) => ({
  //     ...prevState,
  //     show: true,
  //   }));
  // };

  // useEffect(() => {
  //   if (activePaging) {
  //     setSearchParams((prev) => {
  //       const newParams = new URLSearchParams(prev.toString());
  //       newParams.delete("point_type");
  //       return newParams;
  //     });
  //   }
  // }, [activePaging]);

  /** HANDLE CLOSE MODAL */
  // useEffect(() => {
  //   if (closeModal && action) {
  //     setAction(undefined);
  //   }
  // }, [closeModal]);
  
  //memoized tree component
  const memoizedTreeGridProps = useMemo(() => ({
    showToolbar: true,
    path: API_PATH().master.fasop.gangguan_scada_rekap ,
    // onInsert: handleAddClick,
    showInsertButton: false,
    showRefreshButton: true,
    showClearButton: false,
    showexcelButton: true,
    showActionButtons: false,
    showEditButtons: false,
    showDeleteButtons: false,
    filterable:true,
    onEditClick: handleEdit,
    onDeleteClick: handleDelete,
    filterParams: { sort_by: 'nama_pointtype', ...filters },
    dataFieldsColsConfig: JENIS_POINT_COLUMNS_JQ(),
    primaryKey: 'nama_pointtype',
    onRowSelect:handleSelectedRows
  }), [filters,roleActions]);

  return (
    <>
      <JqxTreeGridDashboard {...memoizedTreeGridProps} />
      <hr className="my-4" />
      {rowSelected && (
        <FasJenisPointDetailPage
          // filterParams={filteralus}
          filterParams={{
            // Tetap tampilkan nama_induk_pointtype dan nama_pointtype berdasarkan kondisi
            nama_induk_pointtype: rowSelected.nama_induk_pointtype,
            nama_pointtype: rowSelected.nama_pointtype ?? null // Mengatur nama_pointtype ke null jika tidak ada
          }}
        />
      )}

      {/* <ModalForm modalProps={modal}>
        <FasJenisPointFormPage />
      </ModalForm> */}
    </>
  );
}
