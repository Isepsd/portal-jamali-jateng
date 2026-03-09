import TableDataListActionNew from "@app/modules/Table/TableDataListActionNew";
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBeban from "@app/modules/Table/TableDataJqxGridTelemeteringTeg";

import Filter from "../Filter/FilterCol";
import { useSelector } from "react-redux";
import axios from "axios";
// import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { infoLabelsNew } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { PENGUKURAN_BEBAN_TRAFO_COLUMN_1PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-trafo.column.config";
import { TEGANGAN_TRAFO_COLUMN_JQWIDGET_NEW } from "@app/configs/jqwidget/pengukuran-beban-trafo.column.config";
import moment from "moment";
import { getAllByPath } from "@app/services/main.service";
export default function PbTrafoGIColPage() {
  const source = axios.CancelToken.source();
  //   const [add, setAdd] = useState<any>(false);
  const [loading, setLoading] = useState<any>(true);
  const [roleActions, setRoleActions] = useState<any>({});
  // START FILTER BERDASARKAN HIRARKI LEVEL
  const { currentUser } = useSelector((state: any) => state.auth);
  console.log("🚀 ~ PbTrafoGIColPage ~ currentUser:", currentUser)
  const [id_roles, setid_roles] = useState<any>('');
  useEffect(() => {
    new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(false);
    let roleAccess = ROLE_ACCESS("teg-trafo-gi");
    const roleAct = {
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };

    setRoleActions(roleAct);

    return () => {
      source.cancel();
    };
  }, []);

  const [filterValues] = useState<any>({
    datum: moment().format("YYYY-MM-DD"),
    id_ref_lokasi_gi: "ef2846dd-08e8-406d-8cb6-1fb2b5844016",
    // id_pusat:
    //   currentUser?.level == "PUSAT" ? currentUser?.id_unit_lokasi : null,
    // id_regional:
    //   currentUser?.level == "REGIONAL" ? currentUser?.id_unit_lokasi : null,
    // id_pemilik:
    //   currentUser?.level == "UNIT_INDUK" ? currentUser?.id_unit_lokasi : null,
    // id_pengelola:
    //   currentUser?.level == "UP2D" || currentUser?.level == "UP3"
    //     ? currentUser?.id_unit_lokasi
    //     : null,
    // id_sub_pengelola:
    //   currentUser?.level == "ULP" ? currentUser?.id_unit_lokasi : null,
  });
  // const handleFilterChange = (newFilterValues: any) => {
  //   console.log("newFilterValues");
  //   console.log(newFilterValues);
  //   setFilterValues(newFilterValues);
  // };

  const handleCheckedRows = (data: any) => {
    return data;
  };

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_gardu_induk = item?.nama_parent_lokasi;
      item.trafo = item?.nama_lokasi;
      item.kode_gardu_induk =
        item?.ref_parent_lokasi?.parent_lokasi?.kode_lokasi;
      item.penyulang_gardu_induk =
        item?.ref_parent_lokasi?.parent_lokasi?.nama_lokasi;
      item.kode_penyulang = item?.ref_lokasi?.kode_lokasi;
      item.nama_lokasi = item?.ref_lokasi?.nama_lokasi;
      item.id_pemilik = item?.ref_lokasi?.id_pemilik;
      item.jenis_layanan = item?.jenis_layanan;
      item.nama_parent = item?.ref_parent_lokasi?.nama_lokasi;
      item.up3 = item?.ref_lokasi?.up3_1
        ? item?.ref_lokasi?.up3_1?.nama_lokasi
        : null;
      item.i_max = item?.ref_lokasi?.i_max;
      // item.no_urut_cell = item?.ref_lokasi?.no_urut;
      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    // console.log("dataTableValue", dataTableValue);

    return dataTableValue;
  };

  const getAllData = async () => {
    setLoading(true); // Set loading saat mulai fetch data
  
    await new Promise((resolve) => setTimeout(resolve, 300));
    const id_roles = currentUser.roleId;
  
    try {
      const params = {
        page: 1,
        limit: 100,
      };
  
      const req: any = await getAllByPath(API_PATH().admin.role_entri_beban, params, source.token);
  
      if (req?.results) {
        const results = req.results; // Pastikan results ada
        if (Array.isArray(results)) {
          // Jika results berupa array
          const foundRole = results.find((item) => item.id_roles === id_roles);
          if (foundRole) {
            setid_roles(foundRole.id_ref_lokasi_gi);
          } else {
            setid_roles(null);
          }
        } else if (results.id_roles === id_roles) {
          // Jika results adalah objek langsung
          setid_roles(results.id_ref_lokasi_gi);
        } else {
          setid_roles(null);
        }
      } else {
        setid_roles(null);
      }
    } catch (err: any) {
      console.error("Error fetching data:", err);
      setid_roles(null);
    } finally {
      setLoading(false); // Set loading selesai setelah try-catch
    }
  };
  
  useEffect(() => {
    getAllData();
  }, []);
  
  return (
    <>
      {loading == false && (
        <div>
          <TableDataListActionNew
            filterLayout="card"
            infoLabels={infoLabelsNew()}
          >
            <Filter
              //   setAdd={setAdd}
              // onFilterChange={handleFilterChange}
              optionCurrentUser={currentUser}
              optionJenisLayanan={false}
            />
          </TableDataListActionNew>

          <TablePengukuranBeban
            //TABLE DATA
            path={API_PATH().opsisdis.pengukuran_beban.teg_trafo_gi_non_ktt}
            filterParams={{
              jenis_layanan: "NON KTT",
              ...filterValues,
            }}
            pageable={false}
            dataFieldsColsConfig={TEGANGAN_TRAFO_COLUMN_JQWIDGET_NEW()}
            primaryKey={"id"}
            respDataApi={handleRespDataApi}
            filterable={false}
            onRowSelected={handleCheckedRows}
            reloadbtn={true}
            id_roles={id_roles}
            exportbtn={true}
            allowEdit={roleActions?.update || false}
            selectionmode={"singlecell"}
        
          />
        </div>
      )}
    </>
  );
}
