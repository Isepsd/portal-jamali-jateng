import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
// import axios from 'axios';
import moment from 'moment';
// import fileDownload from 'js-file-download';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
// import { getAllDownload } from '@app/services/main.service';
// import { exportingData } from '@app/store/reducers/app';
import { useDispatch } from 'react-redux';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
import TableDataJQWidgetDummy from '@app/modules/Table/TableDataJQWidgetDummy';

type Props = {
  pathService?: any,
  columnsConfig: any,
  primaryKey?: string,
  configParams?: any,
  tabActive?: any,
  label?: any,
  handleAPIChart?: any,
  filterParams?: any
  columnsGroupConfig?: any
  dataDummy?: any; // Tambahkan dataDummy sebagai props baru
  dummyExcelFile?: any;
  exportbtn?: any;
  judul?: any;
  filename2?: any;
};

function DynamicBebanAreaTableStatic({
  pathService,
  columnsConfig,
  primaryKey,
  // configParams = [],
  tabActive,
  filterParams = {},
  label,
  dataDummy = [], // Default kosong jika tidak ada data dummy
  columnsGroupConfig = null,
  dummyExcelFile,
  exportbtn=true,
  judul='OPSISDIS - REKAP DATA GANGGUAN',
  filename2=`Laporan_${moment().format('YYYY-MM-DD_HH_mm_ss')}.xlsx`,
}: Props) {
  // const source = axios.CancelToken.source();
  const dispatch = useDispatch();

  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(columnsConfig);
  // const [dataColumns, setDataColumns] = useState<any>([]);
  const [path, setPath] = useState<string>()
  // let [searchParams, setSearchParams] = useSearchParams();

  // const { activeFilters } = useSelector((state: any) => state.ui);
  const { exportData } = useSelector((state: any) => state.app);

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  
  const handleRespDataApi = (data: any) => {
    const processedData = pathService ? (data || []) : dataDummy; // Prioritaskan dataDummy jika pathService null

    setDataRows(
      processedData.map((item: any) => ({
        ...item,
        formattedLamaPadam: `${item.lamaPadam} menit`,
      }))
    );
  };

  useEffect(() => {
    console.log('Updated dataDummy:', dataDummy);
    handleRespDataApi(dataDummy);
  }, [dataDummy]);
  


  /** EXPORTING DATA */
  // const getAllDataExport = async () => {
  //   await new Promise((resolve) => setTimeout(resolve, 300));
  //   // setLoading(true);
  //   let params: any = {
  //     page: -1,
  //     limit: -1,
  //     export_type: exportData?.type,
  //     export: true,
  //     ...activeFilters?.filters,
  //     sort_by: "datum"
  //   };

  //   if (activeFilters?.filters?.id_ref_lokasi_trafo_gi) {
  //     params.id_lokasi = activeFilters?.filters?.id_ref_lokasi_trafo_gi
  //   } else if (activeFilters?.filters?.id_ref_lokasi_penyulang) {
  //     params.id_lokasi = activeFilters?.filters?.id_ref_lokasi_penyulang
  //   }

  //   switch (tabActive) {
  //     case "beban_perjam":
  //       params.datum_before = activeFilters?.filters?.datum_befores + ' 23:59';
  //       params.datum_after = activeFilters?.filters?.datum_afters + " 00:00";

  //       break;
  //     case "beban_harian":
  //       params.day_before = activeFilters?.filters?.day_before;
  //       params.day_after = activeFilters?.filters?.day_after;
  //       break;
  //     case "beban_bulanan":
  //     case "puncak_bulanan":

  //       params.month_before = moment(activeFilters?.filters?.month_before).format("YYYY-MM-DD");

  //       params.month_after = moment(activeFilters?.filters?.month_after).format("YYYY-MM-DD")

  //       break;
  //     case "beban_tahunan":
  //     case "puncak_tahunan":
  //       params.year_before = activeFilters?.filters?.year_before ? activeFilters?.filters?.year_before + "-01-01" : undefined;
  //       params.year_after = activeFilters?.filters?.year_after ? activeFilters?.filters?.year_after + "-01-01" : undefined;
  //       break;

  //     default:
  //       break;
  //   }

  //   const path_export: any = pathService;

  //   try {
  //     let req: any = await getAllDownload(
  //       path_export,
  //       params,
  //       source.token
  //     );

  //     /** RESET EXPORT */
  //     // dispatch(exportingData(null));

  //     const dataBlob = req?.data;
  //     const headers = req?.headers;
  //     let content: string = headers['content-disposition'];
  //     dispatch(exportingData(null))
  //     const filename = content
  //       .replace('attachment; filename=', '')
  //       .replaceAll('"', '');
  //     fileDownload(
  //       dataBlob,
  //       `${label}_${moment().format('YYYY-MM-DD HH_mm_ss')}_${filename.includes(exportData?.type) ? filename : `${filename}.${exportData?.type}`}`
  //     );
  //     // setLoading(false)

  //   } catch (err: any) {
  //     // console.log("err", err?.response?.data?.message);

  //     dispatchNotification(`Gagal export / download data`, 'danger');
  //     // setLoading(false);
  //     dispatch(exportingData(null));
  //   }
  // };

  const getAllDataExport = async () => {
    try {
      // Simulasi delay (opsional)
      await new Promise((resolve) => setTimeout(resolve, 300));
  
      // Unduh file statis
      // const filename = `Laporan_${moment().format('YYYY-MM-DD_HH_mm_ss')}.xlsx`;
      
      const filename = filename2;
  
      // Jika file statis diakses melalui URL publik:
      const link = document.createElement('a');
      link.href = dummyExcelFile;
      link.download = filename; // Tentukan nama file
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  
      console.log(`File "${filename}" berhasil diunduh.`);
    } catch (err) {
      console.error('Gagal mengunduh file:', err);
  
      // Dispatch notifikasi error jika diperlukan
      dispatchNotification(`Gagal export / download file statis`, 'danger');
    }
  };


  useEffect(() => {
    setColumns(columnsConfig)
  }, [columnsConfig])

  useEffect(() => {
    if (exportData && exportData?.table == label) {
      getAllDataExport();
    }
  }, [exportData]);

  useEffect(() => {
    setPath(pathService)
  }, [pathService, tabActive])

  return (
    <>
    {exportbtn &&
      <TableDataListAction
        add={false}
        column={false}
        reload={true}
        spaceTop={0}
        module={label}
        title={judul}
        exportOptions={[
          // { label: 'CSV', type: 'csv' },
          // { label: 'EXCEL', type: 'xlsx' },
          { label: 'Download Excel', file: dummyExcelFile },
        ]}
      />
      }

      <TableDataJQWidgetDummy
        columnsConfig={columns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={primaryKey}
        deleteConfirmation
        filterParams={{ sort_by: 'datum', ...filterParams }}
        validExport={false}
        paging={{ show: true }}
        columnsGroupConfig={columnsGroupConfig}

      />
    </>
  );
}

export default DynamicBebanAreaTableStatic