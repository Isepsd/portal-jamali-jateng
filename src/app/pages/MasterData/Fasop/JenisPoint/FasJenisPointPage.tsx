import React, { useState, useEffect, useMemo, useCallback,useRef } from "react";
import TreeGridComponent from '@app/components/JqxTreeGrid/JqxTreeGrid';
import { JENIS_POINT_COLUMNS_JQ } from '@app/configs/react-table/master-fasop.columns.config';
import { API_PATH } from "@app/services/_path.service";
import FasJenisPointDetailPage from "./FasJenisPointDetailPage";
import ModalForm from "@app/components/Modals/ModalForm";
import FasJenisPointFormPage from "./JenisPointForm";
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
  const [modal, setModal] = useState<any>({
    approved: false,
    size: "lg",
    title: `Jenis Point`,
  });

  /** DELETE HANDLING */
  const handleDelete = (item: any) => {
    console.log(item);
    // setAction('delete');
  };

  
  const handleSelectedRows = useCallback((row: any) => {
    setRowSelected(row);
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


  const handleAddClick = () => {
    setModal((prevState: any) => ({
      ...prevState,
      show: true,
    }));
  };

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
    path: API_PATH().master.fasop.point_type +'-tree',
    onInsert: handleAddClick,
    showInsertButton: true,
    showRefreshButton: true,
    showClearButton: true,
    showexcelButton: true,
    showActionButtons: true,
    showEditButtons: roleActions.update,
    showDeleteButtons: roleActions.delete,
    onEditClick: handleEdit,
    onDeleteClick: handleDelete,
    filterParams: { sort_by: 'name', ...filters },
    dataFieldsColsConfig: JENIS_POINT_COLUMNS_JQ(),
    primaryKey: 'id_pointtype',
    onRowSelect:handleSelectedRows
  }), [filters,roleActions]);

  return (
    <>
      <TreeGridComponent {...memoizedTreeGridProps} />
      <hr className="my-4" />
      {rowSelected &&
        <FasJenisPointDetailPage
        filterParams={{ id_pointtype: rowSelected?.id_pointtype ? rowSelected?.id_pointtype : null,}}
        ></FasJenisPointDetailPage>
      }
      <ModalForm modalProps={modal}>
        <FasJenisPointFormPage />
      </ModalForm>
    </>
  );
}
