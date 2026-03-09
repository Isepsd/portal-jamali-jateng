import React, { useRef,useEffect, useState } from 'react';
// import React, { useRef } from 'react';

/** CONFIG */
import { GANGGUAN_DETAIL_TRAFO_GI_GRID_NEW,GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID_NEW,GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID_NEW } from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
/** COMPONENTS */
// import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
import TableData from '@app/modules/Table/TableData';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';


  export default function RekapPadamDetailPageJQ({ filterParams, filterValues,triggers }: any) {
  // export default function RekapPadamDetailPageJQ({ filterParams, filterValues }: any) {
    
    // const [dataSelected, setDataSelected] = useState<any>();
    const dataSelected = useRef<any>();
    const [dataColumns, setDataColumns] = useState<any>([]);
    const [columns, setColumns] = useState<any>(GANGGUAN_DETAIL_TRAFO_GI_GRID_NEW());
    const [dataRows, setDataRows] = useState<any>([]);
      useEffect(() => {
        const cols = columns?.filter(({ show }: any) => show === true);
        setDataColumns(cols);
      }, [columns]);
    console.log(setColumns);

    const dataSelected1 = useRef<any>();
    const [dataColumns1, setDataColumns1] = useState<any>([]);
    const [columns1, setColumns1] = useState<any>(GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID_NEW());
    const [dataRows1, setDataRows1] = useState<any>([]);
      useEffect(() => {
        const cols = columns1?.filter(({ show }: any) => show === true);
        setDataColumns1(cols);
      }, [columns1]);
    console.log(setColumns1);

    const dataSelected2 = useRef<any>();
    const [dataColumns2, setDataColumns2] = useState<any>([]);
    const [columns2, setColumns2] = useState<any>(GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID_NEW());
    const [dataRows2, setDataRows2] = useState<any>([]);
      useEffect(() => {
        const cols = columns2?.filter(({ show }: any) => show === true);
        setDataColumns2(cols);
      }, [columns2]);
    console.log(setColumns2);
      
    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
          const PadamText = item?.jam_nyala === null ? 'Padam' : 'Nyala';
          const PadamBgColor = item?.jam_nyala === null ? 'red' : 'green'; // Hijau untuk YA, Merah untuk TIDAK
      
            dataTableValue.push({
                number: item?.number,
                id:item?.id,
                id_gangguan:item?.id_gangguan,
                dispatcher_id:item?.dispatcher_id,
                tanggal:item?.itanggal,
                uraian:item?.uraian,
                peralatan:item?.peralatan,
                nama:item?.nama,
                gardu_padam:item?.gardu_padam,
                arus:item?.arus,
                rele_kerja:item?.rele_kerja,
                remote:item?.remote,
                titik_manuver:item?.titik_manuver,
                arus_r:item?.arus_r,
                arus_s:item?.arus_s,
                arus_t:item?.arus_t,
                arus_n:item?.arus_n,
                ens:item?.ens,

                kode: item?.kode,
                gardu: item?.gardu,
                area: item?.area,
                wilayah_padam: item?.wilayah_padam,
                jam_padam: item?.jam_padam,
                jam_nyala: item?.jam_nyala,
                lama_padam: item?.lama_padam,
                // status: item?.status,
                // status: item?.jam_nyala === null ? "Padam" : "Nyala",
                status: (
                  <div
                    style={{
                      backgroundColor: PadamBgColor, // Ganti warna latar belakang
                      color: 'white', // Teks warna putih agar kontras
                      padding: '5px 10px',
                      textAlign: 'center',
                      borderRadius: '5px'
                    }}
                  >
                    {PadamText} {/* Tampilkan 'YA' atau 'TIDAK' */}
                  </div>
                ),
                id_gi: item?.id_gi,
                id_trafo: item?.id_trafo,
                nama_gi: item?.nama_gi,
                nama_trafo: item?.nama_trafo,
                nama_penyulang: item?.nama_penyulang,
                nama_gardu: item?.nama_gardu,
                nama_area: item?.nama_area,
                kode_lokasi: item?.kode_lokasi,
                id_feeder: item?.id_feeder,
                id_gardu: item?.id_gardu,
                sisi_gangguan: item?.sisi_gangguan,

            });
        });
        // return dataTableValue;
        setDataRows(dataTableValue)
    }

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi1 = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        const PadamText = item?.jam_nyala === null ? 'Padam' : 'Nyala';
        const PadamBgColor = item?.jam_nyala === null ? 'red' : 'green'; // Hijau untuk YA, Merah untuk TIDAK
      
          dataTableValue.push({
              number: item?.number,
              id:item?.id,
              id_gangguan:item?.id_gangguan,
              dispatcher_id:item?.dispatcher_id,
              tanggal:item?.itanggal,
              uraian:item?.uraian,
              peralatan:item?.peralatan,
              nama:item?.nama,
              gardu_padam:item?.gardu_padam,
              arus:item?.arus,
              rele_kerja:item?.rele_kerja,
              remote:item?.remote,
              titik_manuver:item?.titik_manuver,
              arus_r:item?.arus_r,
              arus_s:item?.arus_s,
              arus_t:item?.arus_t,
              arus_n:item?.arus_n,
              ens:item?.ens,

              kode: item?.kode,
              gardu: item?.gardu,
              area: item?.area,
              wilayah_padam: item?.wilayah_padam,
              jam_padam: item?.jam_padam,
              jam_nyala: item?.jam_nyala,
              lama_padam: item?.lama_padam,
              // status: item?.status,
              // status: item?.jam_nyala === null ? "Padam" : "Nyala",
              status: (
                <div
                  style={{
                    backgroundColor: PadamBgColor, // Ganti warna latar belakang
                    color: 'white', // Teks warna putih agar kontras
                    padding: '5px 10px',
                    textAlign: 'center',
                    borderRadius: '5px'
                  }}
                >
                  {PadamText} {/* Tampilkan 'YA' atau 'TIDAK' */}
                </div>
              ),
              id_gi: item?.id_gi,
              id_trafo: item?.id_trafo,
              nama_gi: item?.nama_gi,
              nama_trafo: item?.nama_trafo,
              nama_penyulang: item?.nama_penyulang,
              nama_gardu: item?.nama_gardu,
              nama_area: item?.nama_area,
              kode_lokasi: item?.kode_lokasi,
              id_feeder: item?.id_feeder,
              id_gardu: item?.id_gardu,
              sisi_gangguan: item?.sisi_gangguan,

          });
      });
      // return dataTableValue;
      setDataRows1(dataTableValue)
  }

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi2 = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      const PadamText = item?.jam_nyala === null ? 'Padam' : 'Nyala';
      const PadamBgColor = item?.jam_nyala === null ? 'red' : 'green'; // Hijau untuk YA, Merah untuk TIDAK
      
        dataTableValue.push({
            number: item?.number,
            id:item?.id,
            id_gangguan:item?.id_gangguan,
            dispatcher_id:item?.dispatcher_id,
            tanggal:item?.itanggal,
            uraian:item?.uraian,
            peralatan:item?.peralatan,
            nama:item?.nama,
            gardu_padam:item?.gardu_padam,
            arus:item?.arus,
            rele_kerja:item?.rele_kerja,
            remote:item?.remote,
            titik_manuver:item?.titik_manuver,
            arus_r:item?.arus_r,
            arus_s:item?.arus_s,
            arus_t:item?.arus_t,
            arus_n:item?.arus_n,
            ens:item?.ens,

            kode: item?.kode,
            gardu: item?.gardu,
            area: item?.area,
            wilayah_padam: item?.wilayah_padam,
            jam_padam: item?.jam_padam,
            jam_nyala: item?.jam_nyala,
            lama_padam: item?.lama_padam,
            // status: item?.status,
            // status: item?.jam_nyala === null ? "Padam" : "Nyala",
            status: (
              <div
                style={{
                  backgroundColor: PadamBgColor, // Ganti warna latar belakang
                  color: 'white', // Teks warna putih agar kontras
                  padding: '5px 10px',
                  textAlign: 'center',
                  borderRadius: '5px'
                }}
              >
                {PadamText} {/* Tampilkan 'YA' atau 'TIDAK' */}
              </div>
            ),
            id_gi: item?.id_gi,
            id_trafo: item?.id_trafo,
            nama_gi: item?.nama_gi,
            nama_trafo: item?.nama_trafo,
            nama_penyulang: item?.nama_penyulang,
            nama_gardu: item?.nama_gardu,
            nama_area: item?.nama_area,
            kode_lokasi: item?.kode_lokasi,
            id_feeder: item?.id_feeder,
            id_gardu: item?.id_gardu,
            sisi_gangguan: item?.sisi_gangguan,

        });
    });
    // return dataTableValue;
    setDataRows2(dataTableValue)
}

    const id_gangguan = filterParams?.id_gangguan || null;

   

     const mergedFilterParams = {
        ...filterParams,
        ...filterValues,
        id_gangguan,
  
       
    };

    // const handleRowSelected = (data: any) => {
    //     dataSelected.current = data.current;
    // }

    return (
        <>
            {filterParams?.id_gangguan &&
            <JqxTabs
            width={'100%'}
            position={"top"}
            animationType={"none"}
            selectionTracker={true}
            theme={"light"}
          >
            <ul style={{ marginLeft: 10 }} key="1">
            <li><i className="fa-solid fa-server"></i> STATUS TRAFO</li>
            <li><i className="fa-solid fa-business-time"></i> STATUS PENYULANG</li>
            <li><i className="fa-solid fa-business-time"></i> STATUS GARDU</li>
          </ul>
          <div key="2">
          <div className='d-flex'></div>
                {/* <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"TRAFO GI"}}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                /> */}
                <TableData
                        columnsConfig={dataColumns}
                        respDataApi={handleRespDataApi}
                        rowData={dataRows}
                        path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                        primaryKey={"id_scd_statusgardu"}
                        selected={dataSelected}
                        // action={action}
                        filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"TRAFO GI"}}
                    
                        trigger={triggers}
                        pagingPresistance={false}
                        // onCloseModal={setAction}
                      />
            </div>
            <div key="3">
          <div className='d-flex'></div>
                {/* <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"PENYULANG" }}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_PENYULANG_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                /> */}
                <TableData
                        columnsConfig={dataColumns1}
                        respDataApi={handleRespDataApi1}
                        rowData={dataRows1}
                        path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                        primaryKey={"id_scd_statusgardu"}
                        selected={dataSelected1}
                        // action={action}
                        filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"PENYULANG"}}
                    
                        trigger={triggers}
                        pagingPresistance={false}
                        // onCloseModal={setAction}
                      />
            </div>  
            <div key="4">
          <div className='d-flex'></div>
                {/* <TableDataJqxGridNew
                    // TABLE DATA
                    path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                    filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"GARDU"}}
                    dataFieldsColsConfig={GANGGUAN_DETAIL_GARDU_TRAFO_GI_GRID()}
                    primaryKey={'id_scd_statusgardu'}
                    respDataApi={handleRespDataApi}
                    filterable={false}
                    onRowSelected={handleRowSelected}
                    exportbtn={false}
                    reloadbtn={false}
                    autorowheight={false}
                /> */}
                <TableData
                        columnsConfig={dataColumns2}
                        respDataApi={handleRespDataApi2}
                        rowData={dataRows2}
                        path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                        primaryKey={"id_scd_statusgardu"}
                        selected={dataSelected2}
                        // action={action}
                        filterParams={{sort_by:'-datum',...mergedFilterParams, sisi_gangguan:"GARDU"}}
                    
                        trigger={triggers}
                        pagingPresistance={false}
                        // onCloseModal={setAction}
                      />
            </div>
        </JqxTabs>
            }
        </>
    );
}
