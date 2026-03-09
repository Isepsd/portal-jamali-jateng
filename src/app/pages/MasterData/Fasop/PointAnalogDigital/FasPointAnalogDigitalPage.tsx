import React, { useState, useEffect } from 'react';
import {  Form } from 'react-bootstrap';

/** CONFIG */
import { POINT_ANALOG_DIGITAL_COLUMNS } from '@app/configs/react-table/master-fasop.columns.config';

/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import FasPointAnalogDigitalFormPage from './FasPointAnalogDigitalFormPage';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { IFasopCPoint } from '@app/interface/fasop-c-point.interface';
import { timeFormatAlt } from '@app/helper/time.helper';
import { useSelector } from 'react-redux';
import Filter from './Filter';
// import ModalForm from '@app/components/Modals/ModalForm';
import CpointUpload from './CpointUpload';
import axios from 'axios';
import { getAllByPath } from '@app/services/main.service';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { useLocation, useNavigate } from 'react-router-dom';
import ModalFormWO from '@app/components/Modals/ModalFormWO';
import FasJenisPointCopy from './FasJenisPointCopy';
import ModalformCopyJenispoint from '@app/components/Modals/modalformMappingPoint';

export default function FasPointAnalogDigitalPage() {
  const { closeModal } = useSelector((state: any) => state.ui);
  const [modalMappingPeralatan, setModalMappingPeralatan] = useState({
    show: false,
    size: 'fullscreen',
    title: 'Pilih Jenis Pointtype Yang Akan Di Mapping'
  });
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>(POINT_ANALOG_DIGITAL_COLUMNS());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
  const [scada, setScada] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [modalEdit, setModalEdit] = useState<any>({
    approved: false,
    size: 'lg',
    title: `Edit Data`,
  });
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        action: (
          <div className="d-flex gap-2">
            {roleActions?.update && (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => onShowModalEdit(item)}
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
        id: item?.id,
        nama_pointtype:item?.nama_pointtype|| '-',
        id_pointtype: item?.nama_pointtype || '-',
        point_number: item?.point_number,
        point_name: item?.point_name,
        point_text: item?.point_text || '-',
        point_type: item?.point_type,
        kinerja: (  <div className="position-relative text-center w-100">
                 <Form.Check checked={item?.kinerja === 1} disabled />
               </div>),
        send_telegram: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.send_telegram} disabled /></div>),
        capture_telemetring: (  <div className="position-relative text-center w-100">
                 <Form.Check checked={item?.capture_telemetring === 1} disabled />
               </div>),
        ack: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.ack} disabled /></div>),
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        path4: item?.path4,
        path5: item?.path5,
        keterangan_point: item?.keterangan_point,
        zona: item?.zona,
        station: item?.station,
        bay: item?.bay,
        value: item?.value,
        last_update: timeFormatAlt(item?.last_update),
       
      })
    });

    setDataRows(dataTableValue)
  }

  const getAllData = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    try {
      const params = {
        page: -1,
        limit: -1,
        is_induk: 'INDUK',
      };


      const req: any = await getAllByPath(API_PATH().master.fasop.point_type_get, params, source.token);

      const { results } = req;
      let unit: any = []
      results?.map((item: any) => {
        unit.push({
          label: item?.name,
          value: item?.id_pointtype,
          jenis: item?.jenispoint
        })
      })
      setLoading(false)
      setScada(unit)
    } catch (err: any) {
      setScada(null)
      setLoading(false)
    }
  };

  /** DELETE HANDLING */
  // const handleDelete = (item: any) => {
  //   setDataSelected(item);
  //   setAction('delete')
  // };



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

  useEffect(() => {
    getAllData()
  }, [])

  const [modal, setModal] = useState<any>({
    approved: false,
    size: 'md',
    title: `Form Upload Data Update CPoint`,
  });
  
  const onShowModal = () => {
    setModal((prev: any) => ({ ...prev, show: true }))
  }


  const onShowModalEdit = (item: any) => {
    setDataSelected(item);
    setModalEdit((prevState: any) => ({
      ...prevState,
      show: true,
    }));
    const params = new URLSearchParams(location.search);
    params.set('id', item.id || '');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const handleClose = () => {
    setModal((prevState: any) => ({ ...prevState, show: false }));
    setModalEdit((prevState: any) => ({ ...prevState, show: false }));
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };

  const handleMapping = () => {
    setModalMappingPeralatan((prevState) => ({
      ...prevState,
      show: true,
    }));
  };
  const handleCloseMapping = () => {
    setModalMappingPeralatan((prevState) => ({
      ...prevState,
      show: false,
    }));
  };

  return (
    <>
      <TopBarLoader isLoading={loading} />
      {scada &&
        <>
          <TableDataListAction
            add={false}
            Mapping={false}
            onClickMapping={handleMapping}
            columns={columns}
            setColumns={setColumns}
            filterLayout='card'
            isUpload={roleActions?.upload}
            onShowModal={onShowModal}
            title='Master Data - Fasop'
          >
            <Filter optionsScada={scada} />
          </TableDataListAction>
          <TableData
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            path={API_PATH().master.fasop.c_point}
            primaryKey={'id'}
            action={action}
       
            filterParams={{ sort_by: '-path3'}}
            selected={dataSelected}
            // columnFilters={true}
            deleteConfirmation
            pagingPresistance={false}
          ></TableData>
          {/* <ModalForm modalProps={modal}>
          <CpointUpload />
        </ModalForm> */}
        <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
              <CpointUpload handleClose={handleClose} dataSelected={dataSelected} />
            </ModalFormWO>
        <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
              <FasPointAnalogDigitalFormPage
                handleClose={handleClose}
                 />
            </ModalFormWO>

            <ModalformCopyJenispoint modalProps={{ ...modalMappingPeralatan, setShow: handleCloseMapping  }}>
        <FasJenisPointCopy handleClose={handleCloseMapping}  />
      </ModalformCopyJenispoint>
        </>
      }

    </>
  );
}
