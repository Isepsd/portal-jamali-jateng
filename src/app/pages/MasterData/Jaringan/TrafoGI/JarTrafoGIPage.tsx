import React, { useState, useEffect } from 'react';


/** CONFIG */
import { IJaringan } from '@app/interface/jaringan-lokasi.interface';
import { TRAFO_GI } from '@app/configs/react-table/master-jaringan.columns.config';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';


/** COMPONENTS */
import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import BadgeStatus from '@app/components/Status/BadgeStatus';
import { useSelector } from 'react-redux';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

export default function JarTrafoGIPage() {
  const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});

  const [columns, setColumns] = useState<any>(TRAFO_GI());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: IJaringan) => {
      dataTableValue.push({
        ...item,
        number: item?.number,
        nama_lokasi: item?.nama_lokasi,
        ssot_number: item?.ssot_number,
        pemilik: item?.pemilik,
        id_scd_load: item?.id_scd_load,
        parent_lokasi: item?.parent_lokasi,
        id_unit_induk: item?.unit_induk,
        alamat: item?.alamat,
        sub_sistem: item?.sub_sistem,
        lat: item?.lat,
        lon: item?.lon,
        no_urut: item?.no_urut,
        kapasitas: item?.kapasitas ? item?.kapasitas : "",
        coverage: item?.coverage ? item?.coverage : "",
        status_trafo: item?.status_trafo ? item?.status_trafo : "",
        i_max: item?.i_max ? item?.i_max : "",
        ratio_ct: item?.ratio_ct ? item?.ratio_ct : "",
        fk_meter_pembanding: item?.fk_meter_pembanding ? item?.fk_meter_pembanding : "",
        primer_tegangan_max: item?.primer_tegangan_max ? item?.primer_tegangan_max : "",
        primer_tegangan_min: item?.primer_tegangan_min ? item?.primer_tegangan_min : "",
        sekunder_tegangan_min: item?.sekunder_tegangan_min ? item?.sekunder_tegangan_min : "",
        sekunder_tegangan_max: item?.sekunder_tegangan_max ? item?.sekunder_tegangan_max : "",
        sinkron_data: item?.sinkron_data ? item?.sinkron_data : "",
        jenis_layanan: item?.jenis_layanan ? item?.jenis_layanan : "",
        nama_sub_sistem: item?.nama_sub_sistem ? item?.nama_sub_sistem : "",
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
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
        id_portal_ext: item?.id_portal_ext ? item?.id_portal_ext : "",
        url_webservice: item?.url_webservice ? item?.url_webservice : "",
        def_nilai_cosq: item?.def_nilai_cosq ? item?.def_nilai_cosq : "",
        def_pengukuran_teg_sekunder: item?.def_pengukuran_teg_sekunder ? item?.def_pengukuran_teg_sekunder : "",
        def_pengukuran_teg_primer: item?.def_pengukuran_teg_primer ? item?.def_pengukuran_teg_primer : "",
        rekon_beban: (<BadgeStatus status={item?.rekon_beban} trueMsg='IYA' falseMsg='TIDAK'></BadgeStatus>),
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
    let roleAccess = ROLE_ACCESS("trafo-gi")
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
        title={'Master Data - Jaringan'}
      ></TableDataListAction>

      <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.jaringan.ref_lokasi}
        // exportConfig={{ path: API_PATH().master.management_upload.trafo_gi + '/download-excel', customParams: {} }}
        primaryKey={'id_ref_lokasi'}
        action={action}
        pagingPresistance={false}
        selected={dataSelected}
        deleteConfirmation
        filterParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi, sort_by: '-tgl_update,id_ref_lokasi' }}
      ></TableData>
    </>
  );
}
