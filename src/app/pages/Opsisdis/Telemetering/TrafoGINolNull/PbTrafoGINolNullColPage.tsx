import TableDataListActionNew from "@app/modules/Table/TableDataListActionNew";
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBeban from "@app/modules/Table/TableDataJqxGridTelemetering";
import Filter from "../Filter/FilterCol";
import { useSelector } from "react-redux";
import axios from "axios";
// import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { infoLabelsNew } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { PENGUKURAN_BEBAN_PENYULANG_COLUMN_3PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
import moment from "moment";
import CardWidget from "@app/components/Card/CardWidget";
import { getAllByPath } from "@app/services/main.service";

export default function PbPbPenyulangColPage() {
  const source = axios.CancelToken.source();
  const [loading, setLoading] = useState<any>(true);
  const [roleActions, setRoleActions] = useState<any>({});
  // START FILTER BERDASARKAN HIRARKI LEVEL
  const { currentUser } = useSelector((state: any) => state.auth);
  const [id_roles, setid_roles] = useState<any>('');
  useEffect(() => {
    new Promise((resolve) => setTimeout(resolve, 300));
    setLoading(false);
    let roleAccess = ROLE_ACCESS("penyulang-col");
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
  //   setFilterValues(newFilterValues);
  // };

  const handleCheckedRows = (data: any) => {
    return data;
  };

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_gardu_induk =
        item?.ref_parent_lokasi?.parent_lokasi?.nama_lokasi;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.kode_gardu_induk =
        item?.ref_parent_lokasi?.parent_lokasi?.kode_lokasi;
      item.penyulang_gardu_induk =
        item?.ref_parent_lokasi?.parent_lokasi?.nama_lokasi;
      item.kode_penyulang = item?.ref_lokasi?.kode_lokasi;
      item.nama_lokasi = item?.ref_lokasi?.nama_lokasi;
      item.id_pemilik = item?.ref_lokasi?.id_pemilik;
      item.nama_parent = item?.ref_parent_lokasi?.nama_lokasi;
      item.up3 = item?.ref_lokasi?.up3_1
        ? item?.ref_lokasi?.up3_1?.nama_lokasi
        : null;
      item.ulp = item?.ulp;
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
          <CardWidget title="FILTER">
            <Filter
              // setAdd={true}
              // onFilterChange={handleFilterChange}
              optionCurrentUser={currentUser}
              optionJenisLayanan={false}
            />
            <br />
              <TableDataListActionNew
            filterLayout="card"
            infoLabels={infoLabelsNew()}
          ></TableDataListActionNew>
          </CardWidget>
        

          <TablePengukuranBeban
            //TABLE DATA
            path={API_PATH().opsisdis.pengukuran_beban.penyulang_col}
            filterParams={{

              ...filterValues,
            }}
            dataFieldsColsConfig={PENGUKURAN_BEBAN_PENYULANG_COLUMN_3PHASE_JQWIDGET()}
            primaryKey={"id"}
            respDataApi={handleRespDataApi}
            filterable={false}
            pageable={false}
            onRowSelected={handleCheckedRows}
            id_roles={id_roles}
            allowEdit={roleActions?.update || false}
            selectionmode={"singlecell"}
       
            exportbtn={true}
          />
        </div>
      )}
    </>
  );
}
