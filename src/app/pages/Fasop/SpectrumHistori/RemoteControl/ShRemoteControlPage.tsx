import React, { useState, useEffect } from 'react';

/** CONFIG */
import { HIS_REMOTE_COLUMNS } from '@app/configs/react-table/fasop/spectrum-history.column';

/** COMPONENTS */
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {  Form } from 'react-bootstrap';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { useSelector } from 'react-redux';
import ModalFormWO from '@app/components/Modals/ModalFormWO';
import ShRemoteControlPageForm from './ShRemoteControlPageForm'
import CpointUpload from './CpointUpload'
import { Badge } from 'react-bootstrap';



export default function ShRemoteControlPage() {
  /** DATA RESP */
  const { closeModal } = useSelector((state: any) => state.ui);
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});
  const [columns, setColumns] = useState<any>(HIS_REMOTE_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [modalEdit, setModalEdit] = useState<any>({
    approved: false,
    size: "lg",
    title: `Edit Data`,
  });
  const [modal, setModal] = useState<any>({
    approved: false,
    size: 'lg',
    title: `Upload From Excel`,
  });

  const onShowModal = () => {
    setModal((prev: any) => ({ ...prev, show: true }));
  };

  const handleEdit = (item: any) => {
    setDataSelected(item);
    setModalEdit((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set('id', item.id_his_rc || '');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };
  const handleClose = () => {
    setModal((prevState: any) => ({ ...prevState, show: false }));
    // Close all modals

    setModalEdit((prevState: any) => ({
      ...prevState,
      show: false,
    }));
   

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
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
            {/* {roleActions?.delete && (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            )} */}
          </div>
        ),
        id_his_rc: item?.id_his_rc,
        point_number: item?.point_number,
        nama_pointtype: item?.nama_pointtype,
        number: item?.number,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        path4: item?.path4,
        path5: item?.path5,
        msgoperator: item?.msgoperator,
        datum_1: item?.datum_1,
        datum_2: item?.datum_2,
        status_2: item?.status_2,
        status_1: item?.status_1,
        durasi: item?.durasi,
        kesimpulan: (
          <Badge
            bg={
              item?.kesimpulan === 'BERHASIL'
                ? 'success'  // Berhasil
                : item?.kesimpulan === 'GAGAL'
                ? 'danger'   // Gagal
                : 'secondary' // No Response (Abu-Abu)
            }
            className="text-white"
          >
            {item?.kesimpulan === 'BERHASIL'
              ? 'BERHASIL'  // Berhasil
              : item?.kesimpulan === 'GAGAL'
              ? 'GAGAL'     // Gagal
              : 'NO RESPONSE' // No Response
            }
          </Badge>
        ),
        rekon: (  <div className="position-relative text-center w-100">
          <Form.Check checked={item?.rekon === 1} disabled />
        </div>),
        datum_rekon: item?.datum_rekon,
        kesimpulan_rekon: (
          <Badge
            bg={
              item?.kesimpulan_rekon === 'BERHASIL'
                ? 'success'  // Berhasil
                : item?.kesimpulan_rekon === 'GAGAL'
                ? 'danger'   // Gagal
                : 'secondary' // No Response (Abu-Abu)
            }
            className="text-white"
          >
            {item?.kesimpulan_rekon === 'BERHASIL'
              ? 'BERHASIL'  // Berhasil
              : item?.kesimpulan_rekon === 'GAGAL'
              ? 'GAGAL'     // Gagal
              : 'NO RESPONSE' // No Response
            }
          </Badge>
        ),
        keterangan: item?.keterangan,
      });
    });

    setDataRows(dataTableValue)
  }

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("point-analog-digital")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      update: ROLE_ACTION(roleAccess, 'update'),
      delete: ROLE_ACTION(roleAccess, 'delete'),
      upload: ROLE_ACTION(roleAccess, 'upload'),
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
        add={false} 
        columns={columns} 
        setColumns={setColumns} 
        filterLayout='card'
        isUpload={roleActions?.upload}
        onShowModal={onShowModal}
        title='Fasop - Histori Status'
      >
          <Filter />
      </TableDataListAction>

      <TableDataFasop 
      columnsConfig={dataColumns} 
      respDataApi={handleRespDataApi} 
      rowData={dataRows} 
      selected={dataSelected}
      action={action}
     
      primaryKey={'id_his_rc'}
      path={API_PATH().fasop.history.rc}
      deleteConfirmation
      pagingPresistance={false}
      />
      <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
            <CpointUpload handleClose={handleClose} dataSelected={dataSelected} exporttemplatebtn={true} />
          </ModalFormWO>
      <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
        <ShRemoteControlPageForm handleClose={handleClose} dataSelected={dataSelected} />
      </ModalFormWO>
    </>

    
  );
  
}
