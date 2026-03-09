import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
// import TablePengukuranBebanNew from "@app/modules/opsisdis/TablePLTDPulauPanjangNew";
import Filter from "../Filter/FilterTanggal";
// import { timeFormSelect } from '@app/helper/time.helper';
// import { useSelector } from 'react-redux';
// import { getAllByPath } from "@app/services/main.service";
// import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
// import TableLoader from "@app/components/Loader/TableLoader";
// import { infoLabelsNew } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { PENGUKURAN_PLTD_COLUMN_3PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
import moment from "moment";
import { PLTD_PULAU_PANJANG } from '@app/configs/react-table/master-opsisdis.columns.config';

import TableDataUpdate from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
// import { infoLabelsNew } from "@app/configs/opsis-select.config";

// import { useSelector } from "react-redux";

export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.pltd_pulau_panjang;
  // const urlCountNull = API_PATH().opsisdis.pengukuran_beban.penyulang_col;
  // const [add, setAdd] = useState<any>(false)

  // const [loading, setLoading] = useState<any>(true);
  // const source = axios.CancelToken.source();
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  // const [id_roles, setIdRoles] = useState<string>(""); // atau number jika id-nya numerik

  // console.log("🚀 ~ PbPenylanbPage ~ id_roles:", id_roles);

  const [roleActions, setRoleActions] = useState<any>({});
  // const customFilter = [{
  //   search: "__pemilik",
  //   field: "id_pemilik",
  // }, {
  //   search: "__ref_lokasi_gi",
  //   field: "id_ref_lokasi_gi",
  // }
  // , {
  //   search: "__regional",
  //   field: "id_regional",
  // }
  // ,
  // ]

  // const [optionsTimes, setOptionsTimes] = useState<any>([]);

  // const { application } = useSelector((state: any) => state.ui);

  /** GET DATA gardu induk */
  // const getAllData = async () => {
  //   setLoading(true);

  //   await new Promise((resolve) => setTimeout(resolve, 300));
  //   const id_role = currentUser.roleId;

  //   try {
  //     const params = {
  //       page: 1,
  //       limit: 10,
  //       id_roles: id_role,
  //       sort_by: "-id_ref_lokasi_gi",
  //     };

  //     const req: any = await getAllByPath(
  //       API_PATH().admin.role_entri_beban,
  //       params,
  //       source.token
  //     );

  //     if (req?.results) {
  //       const results = req.results[0];
  //       setIdRoles(results.id_ref_lokasi_gi); // Pastikan key-nya memang `id_ref_lokasi_gi`
  //     } else {
  //       setIdRoles("ef2846dd-08e8-406d-8cb6-1fb2b5844016");
  //     }
  //   } catch (err: any) {
  //     console.error("Error fetching data:", err);
  //     setIdRoles("ef2846dd-08e8-406d-8cb6-1fb2b5844016");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  useEffect(() => {
    let roleAccess = ROLE_ACCESS("pltd-pulau-panjang");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    // getAllData();
    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = PLTD_PULAU_PANJANG();
    setDataColumns(fields);
  }, [roleActions]);
  //  useEffect(() => {
            // getAllData();
  //         }, []);

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
      // item.pembangkitnya = 'PLTD PULAU PANJANG';

      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    setDataRows(() => {
      return dataTableValue;
    });
  };

  return (
    <>
      <>
        <TopBarLoader isLoading={0} />
          <Filter
          />
        <br></br>
        <TableDataListAction
            generate={false}
            column={false}
            add={false}
            reload={false}
            title={"PLTD Pulau Panjang"}
            filterLayout="card"
            exporting={true}
            // infoLabels={infoLabelsNew()}
          >
           
          </TableDataListAction>
        <div>
            {/* <TablePengukuranBebanNew
              editAble={true}
              path={url}
              primaryKey="id"
              id_ref_lokasi_gi={'ef2846dd-08e8-406d-8cb6-1fb2b5844016'}
              filterable={true}
              exportbtn={true}
              infoLabels={infoLabelsNew()}
              filterParams={{
                id_ref_lokasi_gi:'ef2846dd-08e8-406d-8cb6-1fb2b5844016',
                sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
              }}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
            /> */}
            <TableDataUpdate
              columnsConfig={dataColumns}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              primaryKey={"id"}
              // rowSelect={true}
              // action={action}
              // rowSelectType={"radio"}
              path={url}
              // datamin={1000}
              filterParams={{
                // id_ref_lokasi_gi:'ef2846dd-08e8-406d-8cb6-1fb2b5844016',
                id_pembangkit:'1737',
                // pembangkitnya:'PLTD PULAU PANJANG',
                date: moment().format("YYYY-MM-DD"),
                datum_after: moment().format("YYYY-MM-DD"),
                datum_before: moment().format("YYYY-MM-DD"),
                sort_by: '-tanggal_gangguan',
                }}
              // selected={dataSelectedtion}
              pagingPresistance={false}
              deleteConfirmation
              ids="ids"
          />
        </div>
      </>
    </>
  );
}
