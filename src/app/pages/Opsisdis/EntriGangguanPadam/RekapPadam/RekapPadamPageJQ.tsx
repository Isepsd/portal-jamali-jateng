import React, { useEffect, useState ,useRef} from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';
import { useLocation, useNavigate } from 'react-router-dom';
/** CONFIG */
import { GANGGUAN_REKAP_PADAM_GRID, GANGGUAN_DETAIL_ENTRI_GRID} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
import Filter from './Filter'
/** COMPONENTS */
import TableDataJqxGridNewButton from '@app/modules/Table/TableDataJqxGridNewButtonToolTip';
import JqxGrid, { IGridProps } from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid';
import ReactDOM from "react-dom/client";
import VerifikasiRekapPadamPageJQ from './VerifikasiRekapPadamPageJQ'
import moment from 'moment';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import { getAllByPath } from'@app/services/main.service';// Pastikan path ini sesuai dengan lokasi `postByPath`
import axios from 'axios';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

export default function ConfigsPage() {
  const location = useLocation();
  const navigate = useNavigate();

    const [roleActions, setRoleActions] = useState<any>({});

    const dataSelected = useRef<any>();
    // const dataSelected1 = useRef<any>();
    const [detailID,setdetailID] = useState<any>();
    const [IDPenyulang,setIDPenyulang] = useState<any>();
    const [IDJamVerifikasi,setIDJamVerifikasi] = useState<any>();
    const [IDStatus,setIDStatus] = useState<any>();
    const [modalPosting, setModalPosting] = useState<any>({
      approved: false,
      size: "xl",
      title: `Verifikasi Data`,
    });

    console.log('ada wae',detailID)


    /** MAP DATA FROM API RESPONSE */
   const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
  
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item.id,
        penyebab_gangguan_id: item.penyebab_gangguan_id,
        penyulang_id:item.penyulang_id,
        date: item.tanggal_gangguan,
        up3_id: item?.up3,
        penyulang: item?.penyulang,
        ulp: item?.ulp,
        penyebab_gangguan: item?.penyebab_gangguan,
        titik_gangguan: item?.titik_gangguan,
        zone: item?.zone,
        proteksi_gangguan: item?.nama_proteksi,
        status: item?.status=== 1 ? "Kinerja" : item?.status === 0 ? "Non Kinerja" : "",
        created_at:  moment(item.created_at).format('DD-MM-YYYY'),
       
      
      });
    });
    return dataTableValue;
  };

  const [rows, setRows] = useState<any[]>([]);
  // const [Height, setHeight] = useState<any>(null);

  const handleRowSelected = async (data: any) => {
    
    console.log("Struktur data yang diterima:", JSON.stringify(data, null, 2));
    dataSelected.current = data.current;
    // setdetailID(dataSelected?.current.penyulang_id);
    setdetailID(dataSelected?.current.id);
    setIDPenyulang(dataSelected?.current.penyulang_id);
    setIDJamVerifikasi(dataSelected?.current.jam_masuk_verifikasi);
    setIDStatus(dataSelected?.current.status);
    console.log('Selected row data:', data); // For debugging

    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        gangguan_penyulang_id: dataSelected?.current.id,
      };

      // Define your API paths
      
    const penyulangfiPath = API_PATH().opsisdis.rekap_padam.detail;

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

  };

  // const handleRowSelected1 = async (data: any) => {
  //   dataSelected1.current = data.current;
  // };

  //ngukur panjang detail kebawah
  const titleHeight = 20; // Tinggi judul
  const baseGridHeight = 86; // Tinggi untuk 1 baris
  const additionalHeightPerRow = 32; // Penambahan tinggi per baris

  const rowCount = rows.length; // Jumlah baris
  const totalHeight = titleHeight + baseGridHeight + (rowCount > 1 ? (rowCount - 1) * additionalHeightPerRow : 0);

  console.log("Total Height:", totalHeight);


    
    const [filterValues, setFilterValues] = useState<any>({
        // datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
        // datum_range_before: moment().format("YYYY-MM-DD") ,
        
      });
      const handleFilterChange = (newFilterValues: any) => {
        setFilterValues(newFilterValues);
    };
    const handlePosting = (item: any) => {
      if (item.current?.posting_wo === '1') {
        alert('Data yang sudah diposting tidak bisa diposting kembali.');
        return; // Stop further execution if already posted
      }
    
      dataSelected.current = item.current;
      setModalPosting((prevState: any) => ({
        ...prevState,
        show: true,
      }));
      // Add `id` parameter to URL
  const params = new URLSearchParams(location.search);
  params.set('id', item.current?.id || '');
  navigate(`${location.pathname}?${params.toString()}`, { replace: true });
};
const handleClose = () => {
  // Close all modals
 
  setModalPosting((prevState: any) => ({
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
        // let roleAccess = ROLE_ACCESS("fasop-md-kinerja-scada");
        let roleAccess = ROLE_ACCESS("entri_gangguan_padam");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),
            create: ROLE_ACTION(roleAccess, 'create'),
            update: ROLE_ACTION(roleAccess, 'update'),
            delete: ROLE_ACTION(roleAccess, 'delete'),
        };
        setRoleActions(roleAct);
    }, []);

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
        <TableDataListAction
                childrenPosition='left'
                add={false}
                filter={false}
                title='Gangguan - Penyulang'
                exporting={false}
                column={false}
                reload={false}
              ></TableDataListAction> 
      <Filter onFilterChange={handleFilterChange} />
           {roleActions.create && roleActions.update && roleActions.delete &&
            <JqxTabs theme="light">
                <ul style={{ marginLeft: 10 }} key="1">
                    <li><i className="fa-solid fa-server"></i> Entri Gangguan</li>
                </ul>
                <div key="2">
                {/* Tambahkan tulisan di atas tabel */}
                <div style={{ marginBottom: 5, color: 'red', fontSize: '12px' }}>
                  (*) Pilih data lalu double klik panah di ujung kiri untuk melihat detail
                </div>
            <TableDataJqxGridNewButton
                //AKSI 
                addbtn={roleActions.create}
                // onClickAdd={handleAddClick}
                updatebtn={roleActions.update}
                // onClickUpdate={handleEdit}
                deletebtn={roleActions.delete}
                SetVerivikasi={roleActions.update}
                onClickSetVerivikasi={handlePosting}
                //TABLE DATA
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan}
                filterParams={{
                  sort_by: '-created_at',
                ...filterValues
                }}
                dataFieldsColsConfig={GANGGUAN_REKAP_PADAM_GRID()}
                primaryKey={'id'}
                respDataApi={handleRespDataApi}
                filterable={true}
                onRowSelected={handleRowSelected}
                exportbtn={false}
                minWidth={300}
                maxWidth={600}
                rowdetails={true}
                initRowDetails={initRowDetails}
                rowdetailsheight={totalHeight}
            />
            </div>
        </JqxTabs>
        }
 <ModalFormWO modalProps={{ ...modalPosting, setShow: handleClose }}>
    <VerifikasiRekapPadamPageJQ 
          handleClose={handleClose} 
          dataSelected={dataSelected} 
          isAlreadyGangguanID={detailID}  // Pastikan ini adalah nilai boolean atau null
          IDPenyulang={IDPenyulang}
          IDJamVerifikasi={IDJamVerifikasi} 
          IDStatus={IDStatus}       
        />
    </ModalFormWO>

        </>
        
    );
}
