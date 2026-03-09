import React, { useState, useEffect, FC } from "react";
// import { Dropdown } from 'react-bootstrap';

/** CONFIG */
import { IJaringanPenyulang } from "@app/interface/jaringan-penyulang.interface";
import { PENYULANG } from "@app/configs/react-table/master-jaringan.columns.config";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";

/** COMPONENTS */
import TableData from "@app/modules/Table/TableData";
import TableDataListAction from "@app/modules/Table/TableDataListAction";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import BadgeStatus from "@app/components/Status/BadgeStatus";
import { useSelector } from "react-redux";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";

export default function JarPenyulangPage() {
  const { closeModal } = useSelector((state: any) => state.ui);

  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [dataSelected, setDataSelected] = useState<any>();
  const [action, setAction] = useState<string>();
  const [roleActions, setRoleActions] = useState<any>({});

  const [columns, setColumns] = useState<any>(PENYULANG());
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    //See More
    interface ExpandableTextCellProps {
      value: string;
      limit?: number;
    }
    const ExpandableTextCell: FC<ExpandableTextCellProps> = ({
      value,
      limit = 35,
    }) => {
      const [expanded, setExpanded] = useState(false);

      if (!value) return null;

      const isLong = value.length > limit;
      const displayText =
        !expanded && isLong ? value.slice(0, limit) + "..." : value;

      return (
        <div>
          {displayText}
          {isLong && (
            <button
              onClick={() => setExpanded(!expanded)}
              style={{
                color: "blue",
                background: "none",
                border: "none",
                cursor: "pointer",
                marginLeft: "5px",
                padding: 0,
                fontSize: "0.85em",
              }}
            >
              {expanded ? "See Less" : "See More"}
            </button>
          )}
        </div>
      );
    };
    //See More
    data?.forEach((item: IJaringanPenyulang) => {
      dataTableValue.push({
        number: item?.number,
        jumlah_pelanggan: item.jumlah_pelanggan,
        jenis_jaringan: item?.jenis_jaringan,
        id_scd_load: item?.id_scd_load, //yang ini
        id_scd_cb_lbs: item?.id_scd_cb_lbs, //yang ini
        nama_lokasi: item?.nama_lokasi, //yang ini
        kode_lokasi: item?.kode_lokasi,
        ssot_number: item?.ssot_number,
        gardu_induk: item?.gardu_induk, //yang ini
        parent_lokasi: item?.parent_lokasi, //yang ini
        // alamat: item?.alamat,
        alamat: <ExpandableTextCell value={item?.alamat} />,
        status_penyulang: item?.status_penyulang,
        jenis_peralatan: item?.jenis_peralatan,
        jenis_penyulang: item?.jenis_penyulang,
        fungsi_lokasi: item?.fungsi_lokasi,
        lat: item?.lat,
        no_urut: item?.no_urut,
        lon: item?.lon,
        unit_induk: item?.unit_induk, //yang ini
        up3_1: item?.up3_1, //yang ini
        ulp_1: item?.ulp_1, //yang ini
        count_gardu: item?.count_gardu,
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
        jumlah_keypoint: item?.jumlah_keypoint,
        avg_keypoint: item?.avg_keypoint,
        id_portal_ext: item?.id_portal_ext ? item?.id_portal_ext : "",
        panjang_jaringan: item?.panjang_jaringan ? item?.panjang_jaringan : "",
        url_webservice: item?.url_webservice ? item?.url_webservice : "",
        faktor_kali: item?.faktor_kali ? item?.faktor_kali : "",
        // dcc: item?.dcc ? item?.dcc : "",
        id_pemilik: item?.id_pemilik ? item?.id_pemilik : "",
        rekon_beban: (
          <BadgeStatus
            status={item?.rekon_beban}
            trueMsg="IYA"
            falseMsg="TIDAK"
          ></BadgeStatus>
        ),
        status_listrik: (
          <BadgeStatus status={item?.status_listrik}></BadgeStatus>
        ),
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

    setDataRows(dataTableValue);
  };

  /** DELETE HANDLING */
  const handleDelete = (item: any) => {
    setDataSelected(item);
    setAction("delete");
  };

  /** EDIT HANDLING */
  const handleEdit = (item: any) => {
    setDataSelected(item);
    setAction("edit");
  };

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    let cols: any = columns?.filter(({ show }: any) => show === true);
    let roleAccess = ROLE_ACCESS("master-penyulang");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      create: ROLE_ACTION(roleAccess, "create"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
    };
    setRoleActions(roleAct);
    if (!roleAct?.delete && !roleAct?.update) {
      cols = cols?.filter((item: any) => {
        return item?.accessor != "action";
      });
    }
    setDataColumns(cols);
  }, [columns]);

  /** HANDLE CLOSE MODAL */
  useEffect(() => {
    if (closeModal && action) {
      setAction(undefined);
    }
  }, [closeModal]);

  return (
    <>
      <TableDataListAction
        add={roleActions?.create}
        columns={columns}
        title={"Master Data - Jaringan"}
        setColumns={setColumns}
      ></TableDataListAction>

      <TableData
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={API_PATH().master.jaringan.ref_lokasi}
        // exportConfig={{ path: API_PATH().master.management_upload.penyulang + '/download-excel', customParams: {} }}
        primaryKey={"id_ref_lokasi"}
        action={action}
        selected={dataSelected}
        pagingPresistance={false}
        deleteConfirmation
        filterParams={{
          id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
          sort_by: "-tgl_update,id_ref_lokasi",
        }}
      ></TableData>
    </>
  );
}
