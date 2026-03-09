import React, { useEffect, useState ,useRef} from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_REKAP_PADAM_UFR,GANGGUAN_DETAIL_ENTRI_GRID } from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
import Filter from './Filter'
/** COMPONENTS */
import TableDataJqxGridNewButton from '@app/modules/Table/TableDataJqxGridNewButtonToolTip';

// import ModalForm from '@app/components/Modals/ModalForm';
import moment from 'moment';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import JqxGrid, { IGridProps } from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxgrid';
import ReactDOM from "react-dom/client";
import axios from 'axios';
import { getAllByPath } from'@app/services/main.service';

export default function ConfigsPage() {

    const [roleActions, setRoleActions] = useState<any>({});

    const dataSelected = useRef<any>();

 



    /** MAP DATA FROM API RESPONSE */
   const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
  
      dataTableValue.push({
        ...item,
        number: item.number,
        id: item.id,
        gangguan_sistem_id: item?.gangguan_sistem_id,
        date: moment(item.tanggal_gangguan).format('DD-MM-YYYY'),
        up3_id: item?.up3,
        penyulang: item?.penyulang,
        ulp: item?.ulp,
        titik_gangguan: item?.titik_gangguan,
        zone: item?.zone,
        proteksi_gangguan: item?.nama_proteksi,
        kinerja: item?.kinerja,
        created_at:  moment(item.created_at).format('DD-MM-YYYY'),
      
      //Get yang UFR tambahan dari SWAGGER 
      nama_penyulang: item?.nama_penyulang,
      nama_trafo: item?.nama_trafo,
      nama_gardu: item?.nama_gardu,
      nama_penyebab: item?.nama_penyebab,
      tanggal: item?.tanggal,
      tahap: item?.tahap,
      hz: item?.hz,
      jam_masuk: item?.jam_masuk,
      jam_keluar: item?.jam_keluar,
      ampere: item?.ampere,
      mw: item?.mw,
      ens: item?.ens,
      updated_at: item?.updated_at,
      gardu_id: item?.gardu_id,
      trafo_id: item?.trafo_id,
      penyulang_id: item?.penyulang_id,
      penyebab_gangguan_id: item?.penyebab_gangguan_id,
      id_pusat: item?.id_pusat,
      id_pemilik: item?.id_pemilik,
      id_regional: item?.id_regional,
      id_pengelola: item?.id_pengelola,
      id_sub_pengelola: item?.id_sub_pengelola,
      created_by: item?.created_by,
      updated_by: item?.updated_by
      });
    });
    return dataTableValue;
  };
    const handleCheckedRows = async (data: any) => {
        // dataSelected.current= data;
        dataSelected.current= data.current;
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

    
    const [filterValues, setFilterValues] = useState<any>({
        // datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
        // datum_range_before: moment().format("YYYY-MM-DD") ,
        
      });
      const handleFilterChange = (newFilterValues: any) => {
        setFilterValues(newFilterValues);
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

    const [rows, setRows] = useState<any[]>([]);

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
        };

    return (
        <> 
      <Filter onFilterChange={handleFilterChange} />
           {roleActions.create && roleActions.update && roleActions.delete &&
            <JqxTabs theme="light">
                <ul style={{ marginLeft: 10 }} key="1">
                    <li><i className="fa-solid fa-server"></i> Gangguan UFR</li>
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

                //TABLE DATA
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan_ufr}
                filterParams={{
                  sort_by: '-tanggal_gangguan',
                ...filterValues
                }}
                dataFieldsColsConfig={GANGGUAN_REKAP_PADAM_UFR()}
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
           
            </div>
        </JqxTabs>
        }
        </>
    );
}
