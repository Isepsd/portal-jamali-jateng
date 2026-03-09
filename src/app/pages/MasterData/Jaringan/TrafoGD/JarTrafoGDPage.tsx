import React, { useState, useEffect } from 'react';
// import { Dropdown } from 'react-bootstrap';

/** CONFIG */
import { IJaringan } from '@app/interface/jaringan-lokasi.interface';
import { TRAFO_GDISTRIBUSI } from '@app/configs/react-table/master-jaringan.columns.config';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function JarTrafoGDPage() {
  const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  
  // const [id_penyulang, setid_penyulang] = useState<any>();
  const [columns, setColumns] = useState<any>(TRAFO_GDISTRIBUSI());
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: IJaringan) => {
      dataTableValue.push({
        id_ref_lokasi: item?.id_ref_lokasi,
        number: item?.number,
        ssot_number: item?.ssot_number,
        kode_lokasi: item?.kode_lokasi,
        id_pemilik: item?.id_pemilik,
        jenis_jaringan: item?.jenis_jaringan,
        id_gardu_distribusi: item?.id_parent_lokasi,
        nama_lokasi: item?.nama_lokasi,
        gardu_induk: item?.gardu_induk?.nama_lokasi,
        parent_lokasi: item?.parent_lokasi,
        id_parent_lokasi: item?.id_parent_lokasi,
        id_penyulang: item?.id_penyulang,
        trafo_gi: item?.trafo_gi?.nama_lokasi,
        penyulang: item?.penyulang?.nama_lokasi,
        zone: item?.zone?.nama_lokasi,
        section: item?.zone?.nama_lokasi,
        alamat: item?.alamat,
        lat: item?.lat,
        lon: item?.lon,
        unit_induk: item?.unit_induk?.nama_lokasi,
        up3_1: item?.up3_1?.nama_lokasi,
        ulp_1: item?.ulp_1?.nama_lokasi,
        count_gardu: item?.count_gardu,
        no_tiang: item?.no_tiang,
        kva: item?.kva,
        coverage: item?.coverage,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        i_max: item?.i_max ? item?.i_max : "",
        id_i: item?.id_i ? item?.id_i : "",
        id_v: item?.id_v ? item?.id_v : "",
        id_p: item?.id_p,
        id_q: item?.id_q,
        id_s: item?.id_s,
        id_ir: item?.id_ir,
        id_is: item?.id_is,
        id_it: item?.id_it,
        id_vrs: item?.id_vrs,
        id_vst: item?.id_vst,
        id_vtr: item?.id_vtr,
        id_vrn: item?.id_vrn,
        id_vsn: item?.id_vsn,
        id_vtn: item?.id_vtn,
        id_f: item?.id_f,
        id_pf: item?.id_pf,
        id_amr: item?.id_amr ? item?.id_amr : "",
        id_scd_load: item?.id_scd_load,//yang ini
        id_scd_cb_lbs: item?.id_scd_cb_lbs,//yang ini
        id_portal_ext: item?.id_portal_ext ? item?.id_portal_ext : "",
        url_webservice: item?.url_webservice ? item?.url_webservice : "",
        phase: item?.phase,
        status_listrik: (<BadgeStatus status={item?.status_listrik}></BadgeStatus>),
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
  let roleAccess = ROLE_ACCESS("trafo-gd")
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
    <TableDataListAction
            add={roleActions?.create}
            columns={columns}
            title={'Master Data - Jaringan'}
            setColumns={setColumns}
          >
    
          </TableDataListAction>

      <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.jaringan.ref_lokasi}
        // exportConfig={{path: API_PATH().master.management_upload.trafo_gd+'/download-excel', customParams:{}}}
        primaryKey={'id_ref_lokasi'}
        action={action}
        selected={dataSelected}
        pagingPresistance={false}
        deleteConfirmation
        filterParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gd, sort_by: '-tgl_update,id_ref_lokasi' }}
      ></TableData>
    </>
  );
}
