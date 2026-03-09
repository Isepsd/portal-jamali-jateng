import React, { useEffect, useState ,useRef} from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_REKAP_PADAM_OLS} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
import Filter from './Filter'
/** COMPONENTS */
import { useLocation, useNavigate } from 'react-router-dom';
import TableDataJqxGridNewButton from '@app/modules/Table/TableDataJqxGridNewButtonToolTip';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
// import ModalForm from '@app/components/Modals/ModalForm';
import moment from 'moment';
import UpdateOLS from './UpdateOLS'
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import UpdateAddOLS from './UpdateAddOLS'
import UpdateEditOLS from './UpdateEditOLS'
// import { Card, Col, Row } from 'react-bootstrap';
// import OlsDeetailPageJQ from './OlsDeetailPageJQ'
import axios from 'axios';
import { getAllByPath } from'@app/services/main.service';
import JqxGrid, { IGridProps } from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid';
import ReactDOM from "react-dom/client";
import { GANGGUAN_DETAIL_ENTRI_GRID, } from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';


export default function ConfigsPage() {

    const [roleActions, setRoleActions] = useState<any>({});

    const dataSelected = useRef<any>();
    const [detailID,setdetailID] = useState<any>();
    const location = useLocation();
    const navigate = useNavigate();
  
 
    const [modalAdd, setModalAdd] = useState<any>({
      approved: false,
      size: "lg",
      title: `Tambah Detail Data`,
    });

  
    const [modalEdit, setModalEdit] = useState<any>({
      approved: false,
      size: "lg",
      title: `Edit Data`,
    });
    /** MAP DATA FROM API RESPONSE */
   const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
  
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item.id,
        date: moment(item.tanggal_gangguan).format('DD-MM-YYYY'),
        up3_id: item?.up3,
        penyulang: item?.penyulang,
        ulp: item?.ulp,
        penyebab_gangguan_id: item?.penyebab_gangguan,
        titik_gangguan: item?.titik_gangguan,
        zone: item?.zone,
        proteksi_gangguan: item?.nama_proteksi,
        kinerja: item?.kinerja,
        created_at:  moment(item.created_at).format('DD-MM-YYYY'),
       
        beban_padam_amp: item?.kinerja,
        beban_padam_mw: item?.kinerja,
        beban_masuk_amp: item?.kinerja,
        jam_masuk_sesuai_tmp: item?.kinerja,
        jam_tmp: item?.kinerja,
        id_pusat: item?.kinerja,
        id_pemilik: item?.kinerja,
        id_regional: item?.kinerja,
        id_pengelola: item?.kinerja,
        id_sub_pengelola: item?.kinerja,
        created_by: item?.kinerja,
        updated_by: item?.kinerja,

        up3: item?.up3,
        gardu: item?.gardu,
        trafo: item?.trafo,
        penyebab_gangguan: item?.penyebab_gangguan,
        cuaca: item?.cuaca,
        indikasi: item?.indikasi,
        nama_created: item?.nama_created,
        nama_updated: item?.nama_updated,
        nama_kategori: item?.nama_kategori,
        jenis_gangguan: item?.jenis_gangguan,
        indikasi_gangguan: item?.indikasi_gangguan,
        proteksi_keterangan: item?.proteksi_keterangan,
        nama_proteksi: item?.nama_proteksi,
        status: item?.status,
        tanggal_gangguan: item?.tanggal_gangguan,
        jam_masuk: item?.jam_masuk,
        jam_masuk_verifikasi: item?.jam_masuk_verifikasi,
        jam_keluar: item?.jam_keluar,
        jam_normal: item?.jam_normal,
        lama_padam: item?.lama_padam,
        kwh_rupiah: item?.kwh_rupiah,
        total_mwh: item?.total_mwh,
        total_ens: item?.total_ens,
        pola_rc: item?.pola_rc,
        sld_tidak_update: item?.sld_tidak_update,
        gagal_rc: item?.gagal_rc,
        non_rc: item?.non_rc,
        tidak_bisa_manuver: item?.tidak_bisa_manuver,
        manuver_tidak_sesuai: item?.manuver_tidak_sesuai,
        telegram_gateway: item?.telegram_gateway,
        telegram_trip: item?.telegram_trip,
        telegram_keterangan: item?.telegram_keterangan,
        apkt: item?.apkt,
        apkt_trip: item?.apkt_trip,
        status_input: item?.status_input,
        tanggal_input: item?.tanggal_input,
        jam_input: item?.jam_input,
        updated_at: item?.updated_at,
        kendala_apkt: item?.kendala_apkt,
        no_gangguan: item?.no_gangguan,
        kode_j: item?.kode_j,
        ulp_id: item?.ulp_id,
        gardu_id: item?.gardu_id,
        trafo_id: item?.trafo_id,
        penyulang_id: item?.penyulang_id,
        cuaca_id: item?.cuaca_id,
        indikasi_id: item?.indikasi_id,
        kategori_gangguan_id: item?.kategori_gangguan_id,
      });
    });
    return dataTableValue;
  };

  
  const [rows, setRows] = useState<any[]>([]);
    const handleCheckedRows = async (data: any) => {
        // dataSelected.current= data;
        dataSelected.current= data.current;
        setdetailID(dataSelected?.current.id);
            const source = axios.CancelToken.source();
        try {
          const params = {
            page: -1,
            limit: -1,
            gangguan_sistem_id: dataSelected?.current.id,
          };

          // Define your API paths
          
        const penyulangfiPath = API_PATH().opsisdis.rekap_padam.detail_sistem;

          // Fetch primary data, penyulangfi data, and detail data
        const penyulangfiData: any = await getAllByPath(penyulangfiPath, params,  source.token);

          // Combine all data (optional)
          const combinedData = {
            ...penyulangfiData?.results,
          };
          
          console.log("combinedData:", combinedData);

          // Tambahkan rownum ke data
          const dataWithRowNum = penyulangfiData.results.map((item: any, index: number) => ({
            ...item,
            rownum: index // Tambahkan rownum di sini
        }));
          console.log("dataWithRowNum:", dataWithRowNum);
          setRows(dataWithRowNum);

        } catch (error) {
          console.error("Error fetching data:", error);
        }
    }

    const handleAdd = () => {
      // Open the add modal
      setModalAdd((prevState: any) => ({
        ...prevState,
        show: true,
      }));
  
      // Remove `id` parameter from URL
      const params = new URLSearchParams(location.search);
      params.delete('id');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };

    const handleEdit = (item: any) => {
      dataSelected.current = item.current;
      setModalEdit((prevState: any) => ({
        ...prevState,
        show: true,
      }));
  
      // Add `id` parameter to URL
      const params = new URLSearchParams(location.search);
      params.set('id', item.current?.id_trans_drafting_wo || '');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };
    const [filterValues, setFilterValues] = useState<any>({
        // datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
        // datum_range_before: moment().format("YYYY-MM-DD") ,
        
      });
      const handleFilterChange = (newFilterValues: any) => {
        setFilterValues(newFilterValues);
    };
    const handleClose = () => {
      // Close all modals
  
      setModalAdd((prevState: any) => ({
        ...prevState,
        show: false,
      }));
      setModalEdit((prevState: any) => ({
        ...prevState,
        show: false,
      }));
  
  
      // Remove the `id` parameter from the URL search parameters
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.delete('id');
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      window.history.replaceState({}, '', newUrl);
    };
    useEffect(() => {
        let roleAccess = ROLE_ACCESS("fasop-md-kinerja-scada");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),
            create: ROLE_ACTION(roleAccess, 'create'),
            update: ROLE_ACTION(roleAccess, 'update'),
            delete: ROLE_ACTION(roleAccess, 'delete'),
        };
        setRoleActions(roleAct);
    }, []);
      //ngukur panjang detail kebawah
  const titleHeight = 20; // Tinggi judul
  const baseGridHeight = 86; // Tinggi untuk 1 baris
  const additionalHeightPerRow = 32; // Penambahan tinggi per baris

  const rowCount = rows.length; // Jumlah baris
  const totalHeight = titleHeight + baseGridHeight + (rowCount > 1 ? (rowCount - 1) * additionalHeightPerRow : 0);

  console.log("Total Height:", totalHeight);

    const initRowDetails = (index: number, parentElement: HTMLElement, gridElement: any, data: any, dataRecord: any) => {
      const rowDetailsElement = parentElement.children[0] as HTMLElement;
      dataRecord = rows || [];
      const dataArray = Array.isArray(dataRecord) ? dataRecord : [dataRecord];
  
      if (dataArray.length === 0) {
        console.warn('Data untuk row detail belum tersedia.');
        return;
      }
  
      const titleElement = document.createElement('div');
      titleElement.textContent = 'Detail Entry Gangguan';
      titleElement.style.fontWeight = 'bold';
      titleElement.style.marginBottom = '10px';
      titleElement.style.fontSize = '16px';
      parentElement.prepend(titleElement);
  
      // Gunakan JSX JqxGrid, tidak perlu `createComponent`
      const gridProps: IGridProps = {
        width: '100%',
        autoheight: true,
        columnsresize: true,
        columnsreorder: true,
        // onRowselect:handleRowSelected1,
        source: {
          localdata: dataArray,
          datatype: 'array',
          datafields: GANGGUAN_DETAIL_ENTRI_GRID().datafields as any, // Pastikan tipe data yang benar
        },
        columns: GANGGUAN_DETAIL_ENTRI_GRID().columns,
      };
  
      const gridContainer = document.createElement('div');
      rowDetailsElement.appendChild(gridContainer);
  
      // Render langsung dengan JSX JqxGrid
      const root = ReactDOM.createRoot(gridContainer);
      root.render(<JqxGrid {...gridProps} />);

      // Calculate heights after rendering the grid
      // setTimeout(() => {
      //   // Get heights after the grid has rendered
      //   const titleHeight = titleElement.offsetHeight; // Height of the title element
      //   const gridHeight = gridContainer.offsetHeight; // Height of the grid container

      //   // Ensure gridHeight is greater than zero before calculating totalHeight
      //   const totalHeight = titleHeight + (gridHeight > 0 ? gridHeight : 0); // +20 for additional margin if needed
      //   console.log('Total Height:', totalHeight);
      //   console.log('Tittle Height:', titleHeight);
      //   console.log('grid Height:', gridHeight);
      // }, 100); // Allow some time for the grid to fully render
        };

    return (
        <> 
        <UpdateOLS/>
        <br></br>
        <br></br>
      <Filter onFilterChange={handleFilterChange} />
           {roleActions.create && roleActions.update && roleActions.delete &&
            <JqxTabs theme="light">
                <ul style={{ marginLeft: 10 }} key="1">
                    <li><i className="fa-solid fa-server"></i> Gangguan OLS/MLS</li>
                </ul>
                <div key="2">
                  {/* Tambahkan tulisan di atas tabel */}
                <div style={{ marginBottom: 5, color: 'red', fontSize: '12px' }}>
                  (*) Pilih data lalu double klik panah di ujung kiri untuk melihat detail
                </div>
            <TableDataJqxGridNewButton
                //AKSI 
                // addbtn={roleActions.create}
                // onClickAdd={handleAdd}
                updatebtn={roleActions.update}
                onClickUpdate={handleEdit}
                deletebtn={roleActions.delete}
                SetPrint={roleActions.update}
                btnAddDetail={roleActions.create}
                onClickAddDetail={handleAdd}

                //TABLE DATA
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan_ols}
                filterParams={{
                  sort_by: '-tanggal_gangguan',
                ...filterValues
                }}
                dataFieldsColsConfig={GANGGUAN_REKAP_PADAM_OLS()}
                primaryKey={'id'}
                respDataApi={handleRespDataApi}
                filterable={true}
                onRowSelected={handleCheckedRows}
                exportbtn={true}
                minWidth={300}
                maxWidth={600}
                rowdetails={true}
                initRowDetails={initRowDetails}
                rowdetailsheight={totalHeight}
            />
              <hr className='my-4' />
           {/* <Row>
                            <Col md={12} className='mb-4'>
                                <Card className='card-widget'>
                                    <Card.Header> Detail Entri Gangguan </Card.Header>
                                    <OlsDeetailPageJQ 
                                        filterParams={{ gangguan_penyulang_id: detailID }} 
                                        filterValues={filterValues} 
                                    />
                                </Card>
                            </Col>
                        </Row> */}
            </div>
        </JqxTabs>
        }
         <ModalFormWO modalProps={{ ...modalAdd, setShow: handleClose }}>
        <UpdateAddOLS handleClose={handleClose} dataSelected={dataSelected} paramid={detailID}/>
      </ModalFormWO>
         <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
        <UpdateEditOLS handleClose={handleClose} dataSelected={dataSelected} />
      </ModalFormWO>
        </>
    );
}
