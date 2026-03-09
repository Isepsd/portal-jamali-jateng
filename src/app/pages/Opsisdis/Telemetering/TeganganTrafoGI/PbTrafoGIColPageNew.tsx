// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBebanNewTeg from '@app/modules/opsisdis/TablePengukuranBebanNewTeg';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import Filter from "../Filter/FilterCol";
import { useSelector } from "react-redux";
import axios from "axios";
// import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { infoLabelsNewTeg } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { PENGUKURAN_BEBAN_TRAFO_COLUMN_1PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-trafo.column.config";
import { TEGANGAN_TRAFO_COLUMN_JQWIDGET_NEW } from "@app/configs/jqwidget/pengukuran-beban-trafo.column.config";
import moment from "moment";
import { getAllByPath } from "@app/services/main.service";
export default function PbTrafoGIColPage() {
  const [loading, setLoading] = useState<any>(true)
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
 const [id_roles, setIdRoles] = useState<string | null | undefined>(undefined);

  const [roleActions, setRoleActions] = useState<any>({});
    const { currentUser } = useSelector((state: any) => state.auth);
 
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
      item.jenis_layanan = item?.jenis_layanan;
      item.up3 = item?.ref_lokasi?.up3_1
        ? item?.ref_lokasi?.up3_1?.nama_lokasi
        : null;
      item.i_max = item?.ref_lokasi?.i_max;
      // item.no_urut_cell = item?.ref_lokasi?.no_urut;
      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    // console.log("dataTableValue", dataTableValue);

    setDataRows(() => {
      return dataTableValue
    })
  };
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

    let roleAccess = ROLE_ACCESS("teg-trafo-gi")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      generate: ROLE_ACTION(roleAccess, 'generate'),
      update: ROLE_ACTION(roleAccess, 'update'),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    getAllData();
    return (() => {
      // source.cancel()
     
      // setOptionsTimes(null)
    })
  }, [])
  useEffect(() => {
    let fields: any = TEGANGAN_TRAFO_COLUMN_JQWIDGET_NEW()
    setColumns(fields)
  }, [roleActions])



  
  return (
   <>
        <TopBarLoader isLoading={loading} />
       
          <>
        {id_roles !== undefined && (
           <Filter
              //   setAdd={setAdd}
             id_ref_lokasi_gi={id_roles}
              optionCurrentUser={currentUser}
              optionJenisLayanan={false}
            />
          )}
                 <br></br>
                 <br></br>
                 {/* <TableDataListAction
                   generate={false}
                   column={false}
                   add={false}
                   reload={false}
                   module="Telemetring Tegangan Trafo"
                   title={"Telemetring Tegangan Trafo"}
                   filterLayout="card"
                   infoLabels={infoLabelsNew()}
                 >
                  
                 </TableDataListAction> */}
                   <div>
                 {id_roles !== undefined && (
          <TablePengukuranBebanNewTeg
            //TABLE DATA
            path={API_PATH().opsisdis.pengukuran_beban.teg_trafo_gi_non_ktt}
            filterParams={{
              jenis_layanan:"NON+KTT",
              // id_ref_lokasi_gi : id_roles,
 
              sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
            }}
            editAble={true}
            primaryKey="id"
            exportbtn={true}
            infoLabels={infoLabelsNewTeg()}
            id_ref_lokasi_gi={id_roles}
            filterable={true}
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
