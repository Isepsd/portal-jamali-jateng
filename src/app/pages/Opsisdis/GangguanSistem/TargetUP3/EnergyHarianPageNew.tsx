// import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from '@app/services/_path.service';
import React, { useEffect, useState } from 'react'
import TablePengukuranBebanNewKWH from '@app/modules/opsisdis/TableTargetMingguanUP3';
// import Filter from './Filter';
// import { timeFormSelect } from '@app/helper/time.helper';
// import { useSelector } from 'react-redux';
import { getAllByPath } from '@app/services/main.service';
import axios from 'axios';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';

import { TARGET_MINGGUAN_UP3_JQWIDGET } from '@app/configs/jqwidget/target-gangguan.column.config';

import moment from 'moment';
import { useSelector } from 'react-redux';
export default function PbPenylanbPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.pembangkit;
  const [loading, setLoading] = useState<any>(true)
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [id_roles, setIdRoles] = useState<string >(''); // atau number jika id-nya numerik
  const [namagi, setNamagi] = useState<string>()
  const [roleActions, setRoleActions] = useState<any>({});
    const { currentUser } = useSelector((state: any) => state.auth);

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
           sort_by:"-id_ref_lokasi_gi"
        };
    
        const req: any = await getAllByPath(API_PATH().admin.role_entri_beban, params, source.token);
    
        if (req?.results) {
          const results = req.results[0];
          setIdRoles(results.id_ref_lokasi_gi); // Pastikan key-nya memang `id_ref_lokasi_gi`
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

    let roleAccess = ROLE_ACCESS("penyulang-col")
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      generate: ROLE_ACTION(roleAccess, 'generate'),
      update: ROLE_ACTION(roleAccess, 'update'),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    getAllData();
    return (() => {
      source.cancel()
     
      // setOptionsTimes(null)
    })
  }, [])

  useEffect(() => {
    let fields: any = TARGET_MINGGUAN_UP3_JQWIDGET()
    setColumns(fields)
  }, [roleActions])
//  useEffect(() => {
//           getAllData();
//         }, []);
        
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
    
  item.nama_gardu_induk =
        item?.nama_gardu_induk;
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
      item.i0000 = item?.i0000;
      item.tap0000 = item?.tap0000;
      item.sc0000 = item?.sc0000;
      item.sc0030 = item?.sc0030;
      item.sc2000 = item?.sc2000;
     item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });

     let filter = dataTableValue[0]?.nama_gardu_induk;
     setNamagi(filter)

    setDataRows(() => {
      return dataTableValue
    })
  }

  return (

    <>
      <TopBarLoader isLoading={loading} />``
     
        <>
         {/* {id_roles &&  (
              <Filter
              id_ref_lokasi_gi={{id_roles}}
                        // setAdd={setAdd}
              // optionCurrentUser={currentUser}
              // optionJenisLayanan={false}
          />
           )} */}
          <br></br>
          <br></br>
          {/* <TableDataListAction
    
            column={false}
            add={false}
            reload={false}
            module="Telemetring KWH Harian"
            title={"Telemetring KWH Harian"}
            filterLayout="card"
            // infoLabels={infoLabelsNew()}
          >
           
          </TableDataListAction> */}
          <div>
       {id_roles &&  (
            <TablePengukuranBebanNewKWH
              pathService={url}
              primaryKey="id"
                label='Telemetring KWH'
              module='Telemetring KWH'
              namagi={namagi}
              customParams={{   sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi"}}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
              JudulNya="Target Mingguan UP3 Zona 1"
            />
            

          )}
          {id_roles &&  (
            <TablePengukuranBebanNewKWH
              pathService={url}
              primaryKey="id"
                label='Telemetring KWH'
              module='Telemetring KWH'
              namagi={namagi}
              customParams={{   sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi"}}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
              JudulNya="Target Komulatif Mingguan UP3 Zona 1"
            />
            

          )}
          {id_roles &&  (
            <TablePengukuranBebanNewKWH
              pathService={url}
              primaryKey="id"
                label='Telemetring KWH'
              module='Telemetring KWH'
              namagi={namagi}
              customParams={{   sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi"}}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
              JudulNya="Target Mingguan UP3 Zona 2"
            />
            

          )}
          {id_roles &&  (
            <TablePengukuranBebanNewKWH
              pathService={url}
              primaryKey="id"
                label='Telemetring KWH'
              module='Telemetring KWH'
              namagi={namagi}
              customParams={{   sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi"}}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              columnsConfig={columns}
              JudulNya="Target Komulatif Mingguan UP3 Zona 2"
            />
            

          )}
          </div>
        </>
     
    </>
  )
}
