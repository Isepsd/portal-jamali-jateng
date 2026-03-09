// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBeban from '@app/modules/opsisdis/TablePengukuranBebanNewTegTrafoNew copy';
import Filter from "../Filter/FilterColTrafo";

import { useSelector } from "react-redux";
import { getAllByPath } from '@app/services/main.service';
import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { infoLabelsNew } from "@app/configs/opsis-select.config";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import { PENGUKURAN_BEBAN_TRAFO_COLUMN_3PHASE_JQWIDGET } from "@app/configs/jqwidget/pengukuran-beban-penyulang.column.config";
import moment from "moment";

export default function TrafoGIKTTColpage() {
  const source = axios.CancelToken.source();
  const url = API_PATH().opsisdis.pengukuran_beban.trafogi_col;
  
   const [id_roles, setIdRoles] = useState<string >(''); // atau number jika id-nya numerik
    // console.log ("ayaan mas nic",id_roles)
  const [loading, setLoading] = useState<any>(true);
  const [columns, setColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});

  // START FILTER BERDASARKAN HIRARKI LEVEL
  const { currentUser } = useSelector((state: any) => state.auth);
  

  /** GET DATA gardu induk */
  const getAllData = async () => {
       setLoading(false);
     
       await new Promise((resolve) => setTimeout(resolve, 300));
       const id_role = currentUser.roleId;
     
       try {
         const params = {
           page: 1,
           limit: 10,
           id_roles: id_role,
           sort_by:"-id_ref_lokasi_gi"
         };
     
         const req: any = await getAllByPath(API_PATH().admin.role_entri_beban, params, source.token);
     
        if (req?.results) {
            const results = req.results;

            // Ambil semua id_ref_lokasi_gi dan simpan sebagai array
            const ids = results.map((item: any) => item.id_ref_lokasi_gi);

            setIdRoles(ids); // Sekarang ids adalah array dari id_ref_lokasi_gi
          } else {
          setIdRoles("ef2846dd-08e8-406d-8cb6-1fb2b5844016");
         }
       } catch (err: any) {
         console.error("Error fetching data:", err);
         setIdRoles("ef2846dd-08e8-406d-8cb6-1fb2b5844016");
       } finally {
         setLoading(false);
       }
     };


  useEffect(() => {
    let roleAccess = ROLE_ACCESS("trafo-gi-ktt-col-1phase");
    const roleAct = {
     view: ROLE_ACTION(roleAccess, 'view'),
      generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    getAllData();
    return () => {
      source.cancel();
    };
  }, []);

  useEffect(() => {
    let fields: any =
    PENGUKURAN_BEBAN_TRAFO_COLUMN_3PHASE_JQWIDGET();
    setColumns(fields);
  }, [roleActions]);

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_gardu_induk = item?.gardu_induk;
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
      item.datum = moment(item?.datum).format("DD MMM YYYY HH:mm");
      return item;
    });
    // console.log("dataTableValue", dataTableValue);

    setDataRows(() => {
      return dataTableValue;
    });
  };

  return (
    <>
      <TopBarLoader isLoading={loading} />
     
        <>
        {id_roles &&  (
        <Filter
              // setAdd={setAdd}
              id_parent_lokasi={{id_roles}}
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
                   exporting={false}
                   reload={false}
                   module="Telemetring Trafo"
                   title={"Telemetring Trafo"}
                   filterLayout="card"
                   infoLabels={infoLabelsNew()}
                 >
          
          </TableDataListAction> */}
          <div>
          {id_roles &&  (
            <TablePengukuranBeban
         editAble={true}
         path={url}
         primaryKey="id"
         exportbtn={true}
         id_ref_lokasi_gi={id_roles}
         filterable={true}
         infoLabels={infoLabelsNew()}
         filterParams={{   
          // jenis_layanan: null,
          jenis_layanan: `KTT`,
          sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi"}}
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
