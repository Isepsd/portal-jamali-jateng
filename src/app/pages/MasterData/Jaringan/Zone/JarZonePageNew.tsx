import React, { useState, useEffect } from 'react';

/** CONFIG */
import { IJaringanZone } from '@app/interface/jaringan-zone.interface';
import { ZONE } from '@app/configs/react-table/master-jaringan.columns.config';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

/** COMPONENTS */
import TableDataUpdate from '@app/modules/Table/TableDataUpdate';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function JarZonePage() {
  const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});

  const [columns, setColumns] = useState<any>(ZONE());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: IJaringanZone) => {
      dataTableValue.push({
        number: item.number,
        jenis_jaringan: item?.jenis_jaringan,
        nama: item?.nama_lokasi,
        kode_lokasi: item?.kode_lokasi,
        // parent_lokasi: item?.parent_lokasi?.nama_lokasi,
        parent_lokasi: item?.penyulang,
        penyulang: item?.penyulang?.nama_lokasi,
        // gardu_induk: item?.gardu_induk?.nama_lokasi,
        gardu_induk: item?.gardu_induk,
        alamat: item?.alamat,
        lat: item?.lat,
        zona: item?.zona,
        id_pemilik: item?.id_pemilik,
        lon: item?.lon,
        // uid: item?.uid?.nama_lokasi,
        uid: item?.unit_induk,
        // up3_1: item?.up3_1?.nama_lokasi,
        up3_1: item?.up3_1 || item?.up2d,
        // ulp_1: item?.ulp_1?.nama_lokasi,
        ulp_1: item?.ulp,
        count_gardu: item?.count_gardu,
        jumlah_pelanggan: item?.jumlah_pelanggan,
        panjang_jaringan: item?.panjang_jaringan,
        status_penyulang: item?.status_penyulang,
        jenis_peralatan: item?.jenis_peralatan,
        fungsi_lokasi: item?.fungsi_lokasi,
        i_max: item?.i_max ? item?.i_max : "",
        id_i: item?.id_i ? item?.id_i : "",
        id_v: item?.id_v ? item?.id_v : "",
        id_p: item?.id_p ? item?.id_p : "",
        id_amr: item?.id_amr ? item?.id_amr : "",
        id_portal_ext: item?.id_portal_ext ? item?.id_portal_ext : "",
        url_webservice: item?.url_webservice ? item?.url_webservice : "",
        status_listrik: (<BadgeStatus status={item?.status_listrik}></BadgeStatus>),
        rekon_beban: (<BadgeStatus status={item?.rekon_beban} trueMsg='IYA' falseMsg='TIDAK'></BadgeStatus>),
        
        id_ref_lokasi: item?.id_ref_lokasi,
        nama_lokasi: item?.nama_lokasi,
        jenis_penyulang: item?.jenis_penyulang,
        // status_listrik: item?.status_listrik,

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
  let roleAccess = ROLE_ACCESS("zone")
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
        setColumns={setColumns}
        exporting={false}
        title='Master Data - Jaringan'
      ></TableDataListAction>

      {/* <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.jaringan.ref_lokasi}
        // exportConfig={{ path: API_PATH().master.management_upload.zone + '/download-excel', customParams: {} }}
        primaryKey={'id_ref_lokasi'}
        action={action}
        selected={dataSelected}
        deleteConfirmation
        // filterParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().zone, sort_by: '-id_ref_lokasi' }}
        filterParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().keypoint, fungsi_lokasi:'ZONE', sort_by: '-id_ref_lokasi' }}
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
          id_ref_jenis_lokasi: JENIS_LOKASI().keypoint, fungsi_lokasi:'ZONE', sort_by: '-id_ref_lokasi'
          }}
        selected={dataSelected}
        pagingPresistance={false}
        deleteConfirmation
        ids="ids"
      />
    </>
  );
}
