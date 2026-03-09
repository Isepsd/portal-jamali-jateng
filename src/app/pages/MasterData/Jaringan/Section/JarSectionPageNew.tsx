import React, { useState, useEffect } from 'react';

/** CONFIG */
import { IJaringan } from '@app/interface/jaringan-lokasi.interface';
import { SECTION } from '@app/configs/react-table/master-jaringan.columns.config';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

/** COMPONENTS */
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function JarSectionPage() {
  const { closeModal } = useSelector( (state: any) => state.ui );

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});

  const [columns, setColumns] = useState<any>(SECTION());
  const [dataColumns, setDataColumns] = useState<any>([]);
 
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data:any)=>{
    let dataTableValue: any = [];
    data?.forEach((item: IJaringan) => {
      dataTableValue.push({
        number: item.number,
        jenis_jaringan: item?.jenis_jaringan,
        nama: item?.nama_lokasi,
        // gardu_induk: item?.gardu_induk?.nama_lokasi,
        // parent_lokasi: item?.parent_lokasi?.nama_lokasi,
        // trafo_gi: item?.trafo_gi?.nama_lokasi,
        // penyulang: item?.penyulang?.nama_lokasi,
        
        gardu_induk: item?.gardu_induk,
        parent_lokasi: item?.zone,
        trafo_gi: item?.trafo_gi,
        penyulang: item?.penyulang,

        alamat: item?.alamat,
        lat: item?.lat,
        lon: item?.lon,
        uid: item?.uid?.nama_lokasi,
        // up3_1: item?.up3_1?.nama_lokasi,
        up3_1: item?.up3_1 || item?.up2d,
        ulp_1: item?.ulp_1?.nama_lokasi,
        count_gardu: item?.count_gardu,
        panjang_jaringan: item?.panjang_jaringan,
        status: (<BadgeStatus status={item?.status_listrik}></BadgeStatus>),

        id_ref_lokasi: item?.id_ref_lokasi,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        id_v: item?.id_v,
        id_p: item?.id_p,
        id_i: item?.id_i,
        id_amr: item?.id_amr,
        id_portal_ext: item?.id_portal_ext,
        url_webservice: item?.url_webservice,
        status_listrik: item?.status_listrik,
        unit_induk: item?.unit_induk,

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

    setDataRows(dataTableValue)
  }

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

/** COLUMN SHOW HIDE EVENT HANDLE */
useEffect(() => {
  let cols: any = columns?.filter(({ show }: any) => show === true);
  let roleAccess = ROLE_ACCESS("section")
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
    if(closeModal && action){
        setAction(undefined)
    }
  }, [closeModal])

  return (
    <>
      <TableDataListAction
        add={roleActions?.create}
        columns={columns}
        setColumns={setColumns}
      title='Master Data - Jaringan'
      ></TableDataListAction> 

      {/* <TableData
        columnsConfig={dataColumns} 
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.jaringan.ref_lokasi}
        // exportConfig={{path: API_PATH().master.management_upload.section+'/download-excel', customParams:{}}}
        primaryKey={'id_ref_lokasi'}
        action={action}
        selected={dataSelected}
        deleteConfirmation
        // filterParams={{id_ref_jenis_lokasi: JENIS_LOKASI().section, sort_by:'-tgl_update,id_ref_lokasi'}}
        filterParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().keypoint, fungsi_lokasi:'SECTION' }}
      ></TableData> */}
      <TableDataUpdate
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        // primaryKey={"id"}
        primaryKey={'id_ref_lokasi'}
        // rowSelect={true}
        action={action}
        // rowSelectType={"radio"}
        path={API_PATH().master.jaringan.ref_lokasi}
        filterParams={{
          id_ref_jenis_lokasi: JENIS_LOKASI().keypoint, fungsi_lokasi:'SECTION'
          }}
        selected={dataSelected}
        pagingPresistance={false}
        deleteConfirmation
        ids="ids"
      />
    </>
  );
}
