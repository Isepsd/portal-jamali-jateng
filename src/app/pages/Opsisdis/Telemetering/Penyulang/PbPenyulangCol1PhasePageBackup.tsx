// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBebanNew from "@app/modules/opsisdis/TablePengukuranBebanNew copy";
import Filter from "../Filter/FilterColNew";
// import { timeFormSelect } from '@app/helper/time.helper';
// import { useSelector } from 'react-redux';
import { getAllByPath } from "@app/services/main.service";
import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
// import TableLoader from "@app/components/Loader/TableLoader";
import { infoLabelsNew } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { PENGUKURAN_BEBAN_PENYULANG_COLUMN_3PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
import moment from "moment";
import { useSelector } from "react-redux";

export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.penyulang_col;
  // const urlCountNull = API_PATH().opsisdis.pengukuran_beban.penyulang_col;
  // const [add, setAdd] = useState<any>(false)

  const [loading, setLoading] = useState<any>(true);
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
 const [id_roles, setIdRoles] = useState<string | null | undefined>(undefined);

  console.log("🚀 ~ PbPenylanbPage ~ id_roles:", id_roles);

  const [roleActions, setRoleActions] = useState<any>({});
  const { currentUser } = useSelector((state: any) => state.auth);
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
  const getAllData = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));
    const id_role = currentUser.roleId;

    try {
      const params = {
        page: 1,
        limit: 10,
        id_roles: id_role,
        sort_by: "-id_ref_lokasi_gi",
      };

      const req: any = await getAllByPath(
        API_PATH().admin.role_entri_beban,
        params,
        source.token
      );

     if (Array.isArray(req?.results) && req.results.length > 0) {
      const giIds = req.results
        .map((item: any) => item.id_ref_lokasi_gi)
        .filter(Boolean)        // jaga-jaga kalau ada null
        .join(',');

      console.log('GI IDS:', giIds);

      setIdRoles(giIds);
    } else {
      setIdRoles(null);
    }

    } catch (err: any) {
      console.error("Error fetching data:", err);
      setIdRoles(null);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    let roleAccess = ROLE_ACCESS("penyulang-col");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    getAllData();
    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = PENGUKURAN_BEBAN_PENYULANG_COLUMN_3PHASE_JQWIDGET();
    setColumns(fields);
  }, [roleActions]);
  //  useEffect(() => {
  //           getAllData();
  //         }, []);

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;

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
        <TopBarLoader isLoading={loading} />
        {/* <TableLoader isLoading={loading} /> */}
        {id_roles !== undefined && (
          <Filter
            id_ref_lokasi_gi={id_roles}

            optionCurrentUser={currentUser}
            optionJenisLayanan={false}
          />
        )}
        <br></br>
        {/* <TableDataListAction
            generate={false}
            column={false}
            add={false}
            reload={false}
            module="Telemetring Penyulang"
            title={"Telemetring Penyulang"}
            filterLayout="card"
            infoLabels={infoLabelsNew()}
          >
           
          </TableDataListAction> */}
        <div>
        {id_roles !== undefined && (
            <TablePengukuranBebanNew
              editAble={true}
              path={url}
              primaryKey="id"
              id_ref_lokasi_gi={id_roles}
              filterable={true}
              exportbtn={true}
              infoLabels={infoLabelsNew()}
              filterParams={{
                sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
              }}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
            />
          )}
        </div>
      </>
    </>
  );
}
