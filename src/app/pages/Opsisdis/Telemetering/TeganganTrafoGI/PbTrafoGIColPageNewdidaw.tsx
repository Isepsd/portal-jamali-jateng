import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import TablePengukuranBebanNew from '@app/modules/opsisdis/TablePengukuranBebanNewTegTrafo';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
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
import KinRtuDetailPageForm from "./KinRtuDetailPageForm"
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useSearchParams } from 'react-router-dom'; // ← Tambah ini
import ModalFormPengukuranBeban from '@app/components/Modals/ModalFormPengukuranBeban';
export default function PbTrafoGIColPage() {
  const [loading, setLoading] = useState<any>(true)
  // const [searchParams] = useSearchParams(); // ← Ambil search params
  const source = axios.CancelToken.source();
  const [columns, setColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
    const [id_roles, setid_roles] = useState<any>('');
  const [modalEdit, setModalEdit] = useState<any>({
    approved: false,
    size: 'xl',
    title: `Edit Data`,
  });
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

  const onShowModal = () => {
    setModalEdit((prev: any) => ({ ...prev, show: true }));
  };
  // const idRefLokasiGi = searchParams.get('__ref_lokasi_gi') || '';

 const [filterValues, setFilterValues] = useState<any>({

  date: moment().format("YYYY-MM-DD"),
  datum: moment().format("YYYY-MM-DD"),
  sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
      
    });
    const handleFilterChange = (newFilterValues: any) => {
        setFilterValues(newFilterValues);
    };
    const handleClose = () => {
      // setModal((prevState: any) => ({ ...prevState, show: false }));
      setModalEdit((prevState: any) => ({ ...prevState, show: false }));
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.delete('id');
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      window.history.replaceState({}, '', newUrl);
    };
  return (
   <>
        <TopBarLoader isLoading={loading} />
       
          <>
           <Filter
              //   setAdd={setAdd}
              optionJenisLayanan={handleFilterChange}
              optionCurrentUser={currentUser}
              // optionJenisLayanan={false}
            />
         <br></br>
                 <br></br>
                 <TableDataListAction
                   generate={false}
                   column={false}
                   add={false}
                   reload={false}
                   module="Telemetring Tegangan Trafo"
                   title={"Telemetring Tegangan Trafo"}
                   filterLayout="card"
                   infoLabels={infoLabelsNew()}
                 >
                  
                 </TableDataListAction>
                   <div>
          {roleActions?.view &&(
          <TablePengukuranBebanNew
            //TABLE DATA
            path={API_PATH().opsisdis.pengukuran_beban.teg_trafo_gi_non_ktt}
            filterParams={{
              jenis_layanan: "NON KTT",
              sort_by: "datum,no_urut_cell,nama_lokasi,kode_lokasi",
            }}
            editAble={true}
            primaryKey="id"
            onClickUpdate={onShowModal}
            id_ref_lokasi_gi={id_roles}
            updatebtn={false}
            filterable={true}
            respDataApi={handleRespDataApi}
            rowData={dataRows}
            columnsConfig={columns}
        
          />
        )}
        </div>
      </>
      <ModalFormPengukuranBeban modalProps={{ ...modalEdit, setShow: handleClose }}>
              <KinRtuDetailPageForm
                handleClose={handleClose}
                filterValues={filterValues}
                />
            </ModalFormPengukuranBeban>
  </>
  );
}
