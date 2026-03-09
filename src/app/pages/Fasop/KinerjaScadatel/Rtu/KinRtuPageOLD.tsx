import React, { useState, useEffect } from 'react';
/** CONFIG */
import { SCADATEL_KINERJA_RTU_BULAN,SCADATEL_KINERJA_DETAIL_COLUMN } from  "@app/configs/react-table/fasop/scadatel-column";
/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import Filter from './Filter';
// import { Badge } from 'react-bootstrap';
import { get } from "lodash";
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import ModalFormWO from '@app/components/Modals/ModalFormWO';
import CpointUpload from './CpointUpload'
import {  Form } from 'react-bootstrap';

import KinRtuDetailPageForm from './KinRtuDetailPageForm'

import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
export default function StatRtuPage() {
  /** DATA RESP */
  let [searchParams, setSearchParams] = useSearchParams();
  const pointTypeSearchParams = searchParams.get("path1");
  const [rowSelected, setRowSelected] = useState<any>({
    id: pointTypeSearchParams,
  });
  const { activePaging, closeModal } = useSelector((state: any) => state.ui);
  const location = useLocation();
  const navigate = useNavigate();

  const [dataRows, setDataRows] = useState<any>([]);
  const [dataDetailRows, setDataDetailRows] = useState<any>([]);
  const [dataSelected] = useState<any>();
  const [dataSelectedDetail,setDataSelectedDetail] = useState<any>();
  const [columns, setColumns] = useState<any>(SCADATEL_KINERJA_RTU_BULAN());
  const [columnsDetail] = useState<any>(SCADATEL_KINERJA_DETAIL_COLUMN());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});


  const [action, setAction] = useState<string>();
  const [modal,setModalEdit] = useState<any>({
    approved: false,
    size: "lg",
    title: `Edit Data`,
  });
  const [modalUpload, setModalUpload] = useState<any>({
    approved: false,
    size: 'lg',   
    title: `Upload From Excel`,
  });
  const onShowModal = () => {
    setModalUpload((prev: any) => ({ ...prev, show: true }));
  };
   /** EDIT HANDLING */

   const handleEdit = (item: any) => {
    setDataSelectedDetail(item);
    setModalEdit((prevState: any) => ({
      ...prevState,
      show: true,
    }));

    // Add `id` parameter to URL
    const params = new URLSearchParams(location.search);
    params.set('id', item.id_kin_digital_harian || '');
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };
  const handleClose = () => {
    setModalUpload((prevState: any) => ({ ...prevState, show: false }));
    setModalEdit((prevState: any) => ({ ...prevState, show: false }));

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
              number: item?.number,
              id_kin_digital_harian: item?.id_kin_digital_harian,
              point_number: item?.point_number,
              nama_pointtype: item?.nama_pointtype,
              path1: item?.path1,
              path2: item?.path2,
              path3: item?.path3,
              path4: item?.path4,
              poin: item?.poin,
              durasi_alltime: item?.durasi_alltime,
              durasi_uptime: item?.durasi_uptime,
              durasi_downtime: item?.durasi_downtime,
              avability: item?.avability,
              avability_rekon: item?.avability_rekon,
              dcc: item?.dcc,
              up3: item?.up3,
              kinerja: 1
                // kesimpulan:(
                //   <Badge bg={item?.kesimpulan === 'VALID' ? 'success' : 'danger'} className="text-white">
                //     {item?.kesimpulan === 'VALID' ? 'VALID' : 'INVALID'}
                //   </Badge>
                // ),
                    
            })
          });

          setDataRows(dataTableValue)
        }

        const handleRespDetailApi = (data: any) => {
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
              id_kin_digital_harian:item?.id_kin_digital_harian,
              thn_bln:item?.thn_bln,
              point_number: item?.point_number,
              path1: item?.path1,
              path2: item?.path2,
              path3: item?.path3,
              path4: item?.path4,
              path5: item?.path5,
              status_2: item?.status_2,
              datum: item?.datum,
              durasi_alltime: item?.durasi_alltime,
              durasi_uptime: item?.durasi_uptime,
              durasi_downtime: item?.durasi_downtime,
              avability: item?.avability,
              kinerja: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.kinerja} disabled /></div>),
              nama_pointtype: item?.nama_pointtype,
              rekon: (<div className='position-relative text-center w-100'><Form.Check defaultChecked={!!item?.rekon} disabled /></div>),
              datum_rekon: item?.datum_rekon,
              kesimpulan_rekon: item?.kesimpulan_rekon,
              keterangan: item?.keterangan,
              kesimpulan: item?.kesimpulan,
              performance_rekon: item?.performance_rekon,
            
            });
          });
          setDataDetailRows(dataTableValue);
        };

/** COLUMN SHOW HIDE EVENT HANDLE */
useEffect(() => {
  let cols: any = columns?.filter(({ show }: any) => show === true);
  let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);

  let roleAccess = ROLE_ACCESS("telemetering")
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
  setDataColumnsDetail(colsdetail);
}, [columns]);

const handleSelectedRows = (v: any) => {
  const selected = get(v, "0");
  if (selected?.path1) {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev.toString());
      newParams.set("path1", selected?.path1);
      return newParams;
    });
  }
  setRowSelected(selected);
 
};
useEffect(() => {
  if (pointTypeSearchParams) {
    setRowSelected({
      id: pointTypeSearchParams ? pointTypeSearchParams : "0",
    });
  }
}, [pointTypeSearchParams]);

useEffect(() => {
  if (activePaging) {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev.toString());
      newParams.delete("id_kin_digital_harian");
      return newParams;
    });
  }
}, [activePaging]);

/** HANDLE CLOSE MODAL */
useEffect(() => {
  if (closeModal && action) {
    setAction(undefined);
  }
}, [closeModal]);

/** INITIAL SETUP FOR SEARCH PARAMS */
useEffect(() => {
  setSearchParams((prev) => {
    const newParams = new URLSearchParams(prev.toString());
    newParams.delete("ids");
    newParams.delete("id");
    return newParams;
  });
}, []);


  return (
    <>
        <>
          <TableDataListAction
            add={false}
            columns={columns}
            title='Fasop - Status Realtime'
            setColumns={setColumns}
            filterLayout='card'
            isUpload={roleActions?.update}
            onShowModal={onShowModal} // Show modal on action
          >
            <Filter    />
          </TableDataListAction>
          <TableData
            columnsConfig={dataColumns}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            primaryKey={'id_kin_digital_harian'}
            rowSelect={true}
            rowSelectType={'radio'}
            onCheckedRows={handleSelectedRows}
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{  rekap_kinerja: 1,
            id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
            selected={dataSelected}
            deleteConfirmation
          ></TableData>
   <ModalFormWO modalProps={{ ...modalUpload, setShow: handleClose }}>
  <CpointUpload handleClose={handleClose} dataSelected={dataSelected}  />
</ModalFormWO>
          
      <hr className='my-4' />
      {rowSelected?.path1 &&

        <TableData
          columnsConfig={dataColumnsDetail}
          respDataApi={handleRespDetailApi}
          rowData={dataDetailRows}
          path={API_PATH().fasop.kinerja.digital}
          primaryKey={'id_kin_digital_harian'}
          deleteConfirmation
          action={action}
          selected={dataSelectedDetail}
          filterParams={{
          sort_by:'-datum',
            path1: rowSelected?.path1,
            path3: rowSelected?.path3
          }}
          trigger={rowSelected?.path3}
          pagingPresistance={false}
          ids={'ids'}
        />}
 <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
        <KinRtuDetailPageForm />
      </ModalFormWO>
        </>
     

    </>
  );
}
