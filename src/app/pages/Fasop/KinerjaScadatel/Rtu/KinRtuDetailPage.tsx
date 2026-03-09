import React, { useState,useEffect } from 'react';

/** CONFIG */
import { SCADATEL_KINERJA_DETAIL_COLUMN } from '@app/configs/react-table/fasop/spectrum-realtime.column';
/** COMPONENTS */
import { Tabs, Tab } from 'react-bootstrap';
import TableDataFasop from '@app/modules/Table/TableDataFasop';
import TableDataListActionDetailPage from '@app/modules/Table/TableDataListActionDetailPage';
/** SERVICE */
import {  Form } from 'react-bootstrap';
import { API_PATH } from '@app/services/_path.service';
import KinRtuDetailHariPageNew from './KinRtuDetailHariPageNew'
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import KinRtuDetailPageForm from './KinRtuDetailPageForm'
import ModalForm from '@app/components/Modals/ModalForm';
import { useSelector } from 'react-redux';
// import { get } from "lodash";
export default function KinTelemeteringDetailPage({ filterParams }: any) {

    const [dataDetailRows, setDataDetailRows] = useState<any>([]);
    const [dataSelectedDetail,setDataSelectedDetail] = useState<any>();
    const [columnsDetail,SetcolumnsDetail] = useState<any>(SCADATEL_KINERJA_DETAIL_COLUMN());
    const [dataColumnsDetail, setDataColumnsDetail] = useState<any>([])
    const [roleActions, setRoleActions] = useState<any>({});
    const [action, setAction] = useState<string>();
  
  
  
    const { closeModal } = useSelector((state: any) => state.ui);
  /** MODAL JENIS POINT */
  const [modal] = useState<any>({
    approved: false,
    size: 'lg',
    title: `Rekon`,
    path1: filterParams?.path1,
    path3: filterParams?.path3,

  });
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
          rekon: (  <div className="position-relative text-center w-100">
            <Form.Check checked={item?.rekon === 1} disabled />
          </div>),
          datum_rekon: item?.datum_rekon,
          kesimpulan_rekon: item?.kesimpulan_rekon,
          keterangan: item?.keterangan,
          kesimpulan: item?.kesimpulan,
          performance_rekon: item?.performance_rekon,
        
        });
      });
      setDataDetailRows(dataTableValue);
    };



 

  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelectedDetail(item);
    setAction('edit.modal');
  };

    /** HANDLE CLOSE MODAL */
    useEffect(() => {
      if (closeModal && action) {
        setAction(undefined)
      }
    }, [closeModal])
   


      useEffect(() => {
      
        let colsdetail:any = columnsDetail?.filter(({ show }: any) => show === true);
      
        let roleAccess = ROLE_ACCESS("rtu")
        const roleAct = {
          view: ROLE_ACTION(roleAccess, 'view'),
          update: ROLE_ACTION(roleAccess, 'update'),
          delete: ROLE_ACTION(roleAccess, 'delete'),
          upload: ROLE_ACTION(roleAccess, 'upload'),
        };
        setRoleActions(roleAct);
     
        // if (!roleAct?.delete && !roleAct?.update) {
        //   colsdetail = colsdetail?.filter((item: any) => {
        //     return item?.accessor != "action"
        //   })
        // }
      
        setDataColumnsDetail(colsdetail);
      }, [columnsDetail]);
      
    
      return (
        <>
            {filterParams?.point_number && (
                <Tabs defaultActiveKey="table" id="detail-tabs">
                    <Tab eventKey="table" title="Kinerja Harian">
                      <br></br>
         
                        <TableDataListActionDetailPage
                            add={false}
                            columns={columnsDetail}
                            title="Detail RTU"
                            setColumns={SetcolumnsDetail}
                            // rowSelected={filterParams?.point_number}
                            filterLayout="card"
                            path={API_PATH().fasop.kinerja.digital}
                            filterParams={{
                              sort_by: '-datum',
                              point_number: filterParams?.point_number,
                          }}
                        />

                        <TableDataFasop
                            columnsConfig={dataColumnsDetail}
                            respDataApi={handleRespDetailApi}
                            rowData={dataDetailRows}
                            path={API_PATH().fasop.kinerja.digital}
                            primaryKey="id_kin_digital_harian"
                            deleteConfirmation
                            action={action}
                            selected={dataSelectedDetail}
                            filterParams={{
                                sort_by: '-datum',
                                point_number: filterParams?.point_number,
                            }}
                            trigger={filterParams?.point_number}
                            ids="ids"
                            pagingPresistance={false}
                        />
                    </Tab>
                    <Tab eventKey="details" title="Histori">
                    <br></br>
                   
                        <KinRtuDetailHariPageNew
                            filterParams={{
                                point_number: filterParams?.point_number,
                            }}
                        />
                    </Tab>
                </Tabs>
            )}
            <ModalForm modalProps={modal} ids="ids">
                <KinRtuDetailPageForm />
            </ModalForm>
        </>
    );
}
