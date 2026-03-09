import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import moment from 'moment';
import fileDownload from 'js-file-download';
// import { useSearchParams } from 'react-router-dom';
// import { Column } from 'devextreme-react/data-grid';
/** COMPONENTS */
// import TableData from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { getAllDownload } from '@app/services/main.service';
// import { dateTimeFormat, monthTimeFormat, timeFormatAlt, yearTimeFormat } from '@app/helper/time.helper';
import { exportingData } from '@app/store/reducers/app';
import { useDispatch } from 'react-redux';
// import TableDevExpress from '@app/modules/Table/TableDevExpress';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
// import { formatPercentage } from '@app/helper/number.helper';
import TableDataJQWidget from '@app/modules/Table/TableDataJQWidget1000';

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
};

function DynamicBebanAreaTableBebanPerHari({
  pathService,
  columnsConfig,
  primaryKey,
  // configParams = [],
  tabActive,
  filterParams = {},
  label,
  columnsGroupConfig = null
}: Props) {
  const source = axios.CancelToken.source();
  const dispatch = useDispatch();

  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>(columnsConfig);
  // const [dataColumns, setDataColumns] = useState<any>([]);
  const [path, setPath] = useState<string>()
  // let [searchParams, setSearchParams] = useSearchParams();

  const { activeFilters } = useSelector((state: any) => state.ui);
  const { exportData } = useSelector((state: any) => state.app);

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let groupedData: Record<string, any[]> = {};

    // Kelompokkan data berdasarkan tanggal
    data.forEach((item: any) => {
      const trafo = item.trafo;
      if (!groupedData[trafo]) {
        groupedData[trafo] = [];
      }
      groupedData[trafo].push(item);
    });

    // Transformasi setiap kelompok data menjadi satu baris
  const dataTableValue = Object.keys(groupedData).map((trafo, index) => {
    const group = groupedData[trafo];
    const newRow: Record<string, any> = {
      number: index + 1,
      datum: group[0]?.date_hari,
      gi: group[0]?.gi,
      trafo: trafo,
      jenis_layanan: group[0]?.jenis_layanan,
      kapasitas: group[0]?.kapasitas,
    };

    // let dataTableValue: any = [];
    // const newRow: any = {};

    // Iterasi data untuk setiap kolom
      // data.slice(0, 114).forEach((item : any, index : any) => {
    group.forEach((item: any) => {
      item.id = index
      if (item.jam=="00:00:00") {
        newRow['number'] = index + 1;
        newRow['datum'] = item.date_hari;
        newRow['gi'] = item.gi;
        newRow['trafo'] = item.trafo;
        newRow['jenis_layanan'] = item.jenis_layanan;
        newRow['kapasitas'] = item.kapasitas;
        newRow['ir0000'] = item.i_r;
        newRow['is0000'] = item.i_s;
        newRow['it0000'] = item.i_t;
        newRow['p0000'] = item.p;
      }
      // Kolom "01" mengambil dari data index ke-1
      else if (item.jam=="00:30:00") {
        newRow['ir0030'] = item.i_r;
        newRow['is0030'] = item.i_s;
        newRow['it0030'] = item.i_t;
        newRow['p0030'] = item.p;
      }
      // Kolom "02" mengambil dari data index ke-2
      else if (item.jam=="01:00:00") {
        newRow['ir0100'] = item.i_r;
        newRow['is0100'] = item.i_s;
        newRow['it0100'] = item.i_t;
        newRow['p0100'] = item.p;
      }
      else if (item.jam=="01:30:00") {
        newRow['ir0130'] = item.i_r;
        newRow['is0130'] = item.i_s;
        newRow['it0130'] = item.i_t;
        newRow['p0130'] = item.p;
      }
      else if (item.jam=="02:00:00") {
        newRow['ir0200'] = item.i_r;
        newRow['is0200'] = item.i_s;
        newRow['it0200'] = item.i_t;
        newRow['p0200'] = item.p;
      }
      else if (item.jam=="02:30:00") {
        newRow['ir0230'] = item.i_r;
        newRow['is0230'] = item.i_s;
        newRow['it0230'] = item.i_t;
        newRow['p0230'] = item.p;
      }
      else if (item.jam=="03:00:00") {
        newRow['ir0300'] = item.i_r;
        newRow['is0300'] = item.i_s;
        newRow['it0300'] = item.i_t;
        newRow['p0300'] = item.p;
      }
      else if (item.jam=="03:30:00") {
        newRow['ir0330'] = item.i_r;
        newRow['is0330'] = item.i_s;
        newRow['it0330'] = item.i_t;
        newRow['p0330'] = item.p;
      }
      else if (item.jam=="04:00:00") {
        newRow['ir0400'] = item.i_r;
        newRow['is0400'] = item.i_s;
        newRow['it0400'] = item.i_t;
        newRow['p0400'] = item.p;
      }
      else if (item.jam=="04:30:00") {
        newRow['ir0430'] = item.i_r;
        newRow['is0430'] = item.i_s;
        newRow['it0430'] = item.i_t;
        newRow['p0430'] = item.p;
      }
      else if (item.jam=="05:00:00") {
        newRow['ir0500'] = item.i_r;
        newRow['is0500'] = item.i_s;
        newRow['it0500'] = item.i_t;
        newRow['p0500'] = item.p;
      }
      else if (item.jam=="05:30:00") {
        newRow['ir0530'] = item.i_r;
        newRow['is0530'] = item.i_s;
        newRow['it0530'] = item.i_t;
        newRow['p0530'] = item.p;
      }
      else if (item.jam=="06:00:00") {
        newRow['ir0600'] = item.i_r;
        newRow['is0600'] = item.i_s;
        newRow['it0600'] = item.i_t;
        newRow['p0600'] = item.p;
      }
      else if (item.jam=="06:30:00") {
        newRow['ir0630'] = item.i_r;
        newRow['is0630'] = item.i_s;
        newRow['it0630'] = item.i_t;
        newRow['p0630'] = item.p;
      }
      else if (item.jam=="07:00:00") {
        newRow['ir0700'] = item.i_r;
        newRow['is0700'] = item.i_s;
        newRow['it0700'] = item.i_t;
        newRow['p0700'] = item.p;
      }
      else if (item.jam=="07:30:00") {
        newRow['ir0730'] = item.i_r;
        newRow['is0730'] = item.i_s;
        newRow['it0730'] = item.i_t;
        newRow['p0730'] = item.p;
      }
      else if (item.jam=="08:00:00") {
        newRow['ir0800'] = item.i_r;
        newRow['is0800'] = item.i_s;
        newRow['it0800'] = item.i_t;
        newRow['p0800'] = item.p;
      }
      else if (item.jam=="08:30:00") {
        newRow['ir0830'] = item.i_r;
        newRow['is0830'] = item.i_s;
        newRow['it0830'] = item.i_t;
        newRow['p0830'] = item.p;
      }
      else if (item.jam=="09:00:00") {
        newRow['ir0900'] = item.i_r;
        newRow['is0900'] = item.i_s;
        newRow['it0900'] = item.i_t;
        newRow['p0900'] = item.p;
      }
      else if (item.jam=="09:30:00") {
        newRow['ir0930'] = item.i_r;
        newRow['is0930'] = item.i_s;
        newRow['it0930'] = item.i_t;
        newRow['p0930'] = item.p;
      }
      else if (item.jam=="10:00:00") {
        newRow['ir1000'] = item.i_r;
        newRow['is1000'] = item.i_s;
        newRow['it1000'] = item.i_t;
        newRow['p1000'] = item.p;
      }
      else if (item.jam=="10:30:00") {
        newRow['ir1030'] = item.i_r;
        newRow['is1030'] = item.i_s;
        newRow['it1030'] = item.i_t;
        newRow['p1030'] = item.p;
      }
      else if (item.jam=="11:00:00") {
        newRow['ir1100'] = item.i_r;
        newRow['is1100'] = item.i_s;
        newRow['it1100'] = item.i_t;
        newRow['p1100'] = item.p;
      }
      else if (item.jam=="11:30:00") {
        newRow['ir1130'] = item.i_r;
        newRow['is1130'] = item.i_s;
        newRow['it1130'] = item.i_t;
        newRow['p1130'] = item.p;
      }
      else if (item.jam=="12:00:00") {
        newRow['ir1200'] = item.i_r;
        newRow['is1200'] = item.i_s;
        newRow['it1200'] = item.i_t;
        newRow['p1200'] = item.p;
      }
      else if (item.jam=="12:30:00") {
        newRow['ir1230'] = item.i_r;
        newRow['is1230'] = item.i_s;
        newRow['it1230'] = item.i_t;
        newRow['p1230'] = item.p;
      }
      else if (item.jam=="13:00:00") {
        newRow['ir1300'] = item.i_r;
        newRow['is1300'] = item.i_s;
        newRow['it1300'] = item.i_t;
        newRow['p1300'] = item.p;
      }
      else if (item.jam=="13:30:00") {
        newRow['ir1330'] = item.i_r;
        newRow['is1330'] = item.i_s;
        newRow['it1330'] = item.i_t;
        newRow['p1330'] = item.p;
      }
      else if (item.jam=="14:00:00") {
        newRow['ir1400'] = item.i_r;
        newRow['is1400'] = item.i_s;
        newRow['it1400'] = item.i_t;
        newRow['p1400'] = item.p;
      }
      else if (item.jam=="14:30:00") {
        newRow['ir1430'] = item.i_r;
        newRow['is1430'] = item.i_s;
        newRow['it1430'] = item.i_t;
        newRow['p1430'] = item.p;
      }
      else if (item.jam=="15:00:00") {
        newRow['ir1500'] = item.i_r;
        newRow['is1500'] = item.i_s;
        newRow['it1500'] = item.i_t;
        newRow['p1500'] = item.p;
      }
      else if (item.jam=="15:30:00") {
        newRow['ir1530'] = item.i_r;
        newRow['is1530'] = item.i_s;
        newRow['it1530'] = item.i_t;
        newRow['p1530'] = item.p;
      }
      else if (item.jam=="16:00:00") {
        newRow['ir1600'] = item.i_r;
        newRow['is1600'] = item.i_s;
        newRow['it1600'] = item.i_t;
        newRow['p1600'] = item.p;
      }
      else if (item.jam=="16:30:00") {
        newRow['ir1630'] = item.i_r;
        newRow['is1630'] = item.i_s;
        newRow['it1630'] = item.i_t;
        newRow['p1630'] = item.p;
      }
      else if (item.jam=="17:00:00") {
        newRow['ir1700'] = item.i_r;
        newRow['is1700'] = item.i_s;
        newRow['it1700'] = item.i_t;
        newRow['p1700'] = item.p;
      }
      else if (item.jam=="17:30:00") {
        newRow['ir1730'] = item.i_r;
        newRow['is1730'] = item.i_s;
        newRow['it1730'] = item.i_t;
        newRow['p1730'] = item.p;
      }
      else if (item.jam=="18:00:00") {
        newRow['ir1800'] = item.i_r;
        newRow['is1800'] = item.i_s;
        newRow['it1730'] = item.i_t;
        newRow['p1800'] = item.p;
      }
      else if (item.jam=="18:30:00") {
        newRow['ir1830'] = item.i_r;
        newRow['is1830'] = item.i_s;
        newRow['it1830'] = item.i_t;
        newRow['p1830'] = item.p;
      }
      else if (item.jam=="19:00:00") {
        newRow['ir1900'] = item.i_r;
        newRow['is1900'] = item.i_s;
        newRow['it1900'] = item.i_t;
        newRow['p1900'] = item.p;
      }
      else if (item.jam=="19:30:00") {
        newRow['ir1930'] = item.i_r;
        newRow['is1930'] = item.i_s;
        newRow['it1930'] = item.i_t;
        newRow['p1930'] = item.p;
      }
      else if (item.jam=="20:00:00") {
        newRow['ir2000'] = item.i_r;
        newRow['is2000'] = item.i_s;
        newRow['it2000'] = item.i_t;
        newRow['p2000'] = item.p;
      }
      else if (item.jam=="20:30:00") {
        newRow['ir2030'] = item.i_r;
        newRow['is2030'] = item.i_s;
        newRow['it2030'] = item.i_t;
        newRow['p2030'] = item.p;
      }
      else if (item.jam=="21:00:00") {
        newRow['ir2100'] = item.i_r;
        newRow['is2100'] = item.i_s;
        newRow['it2100'] = item.i_t;
        newRow['p2100'] = item.p;
      }
      else if (item.jam=="21:30:00") {
        newRow['ir2130'] = item.i_r;
        newRow['is2130'] = item.i_s;
        newRow['it2130'] = item.i_t;
        newRow['p2130'] = item.p;
      }
      else if (item.jam=="22:00:00") {
        newRow['ir2200'] = item.i_r;
        newRow['is2200'] = item.i_s;
        newRow['it2200'] = item.i_t;
        newRow['p2200'] = item.p;
      }
      else if (item.jam=="22:30:00") {
        newRow['ir2230'] = item.i_r;
        newRow['is2230'] = item.i_s;
        newRow['it2230'] = item.i_t;
        newRow['p2230'] = item.p;
      }
      else if (item.jam=="23:00:00") {
        newRow['ir2300'] = item.i_r;
        newRow['is2300'] = item.i_s;
        newRow['it2300'] = item.i_t;
        newRow['p2300'] = item.p;
      }
      else if (item.jam=="23:30:00") {
        newRow['ir2330'] = item.i_r;
        newRow['is2330'] = item.i_s;
        newRow['it2330'] = item.i_t;
        newRow['p2330'] = item.p;
      }
    });
      return newRow;
    });

    // Tambahkan baris baru ke data tabel
    // dataTableValue.push(newRow);

    // Set data untuk tabel
    setDataRows(dataTableValue);
  }

  /** EXPORTING DATA */
  const getAllDataExport = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // setLoading(true);
    let params: any = {
      page: -1,
      limit: -1,
      export_type: exportData?.type,
      export: true,
      ...activeFilters?.filters,
      sort_by: "datum"
    };

    if (activeFilters?.filters?.id_ref_lokasi_trafo_gi) {
      params.id_lokasi = activeFilters?.filters?.id_ref_lokasi_trafo_gi
    } else if (activeFilters?.filters?.id_ref_lokasi_penyulang) {
      params.id_lokasi = activeFilters?.filters?.id_ref_lokasi_penyulang
    }

    switch (tabActive) {
      case "beban_perjam":
        params.datum_before = activeFilters?.filters?.datum_befores + ' 23:59';
        params.datum_after = activeFilters?.filters?.datum_afters + " 00:00";

        break;
      case "beban_harian":
        params.day_before = activeFilters?.filters?.day_before;
        params.day_after = activeFilters?.filters?.day_after;
        break;
      case "beban_bulanan":
      case "puncak_bulanan":

        params.month_before = moment(activeFilters?.filters?.month_before).format("YYYY-MM-DD");

        params.month_after = moment(activeFilters?.filters?.month_after).format("YYYY-MM-DD")

        break;
      case "beban_tahunan":
      case "puncak_tahunan":
        params.year_before = activeFilters?.filters?.year_before ? activeFilters?.filters?.year_before + "-01-01" : undefined;
        params.year_after = activeFilters?.filters?.year_after ? activeFilters?.filters?.year_after + "-01-01" : undefined;
        // delete params.day_before
        // delete params.day_after

        // delete params.month_after
        // delete params.month_before
        // delete params.datum_after
        // delete params.datum_before
        break;

      default:
        break;
    }

    const path_export: any = pathService;

    try {
      let req: any = await getAllDownload(
        path_export,
        params,
        source.token
      );

      /** RESET EXPORT */
      // dispatch(exportingData(null));

      const dataBlob = req?.data;
      const headers = req?.headers;
      let content: string = headers['content-disposition'];
      dispatch(exportingData(null))
      const filename = content
        .replace('attachment; filename=', '')
        .replaceAll('"', '');
      fileDownload(
        dataBlob,
        `${label}_${moment().format('YYYY-MM-DD HH_mm_ss')}_${filename.includes(exportData?.type) ? filename : `${filename}.${exportData?.type}`}`
      );
      // setLoading(false)

    } catch (err: any) {
      // console.log("err", err?.response?.data?.message);

      dispatchNotification(`Gagal export / download data`, 'danger');
      // setLoading(false);
      dispatch(exportingData(null));
    }
  };


  useEffect(() => {
    setColumns(columnsConfig)
  }, [columnsConfig])

  /** COLUMN SHOW HIDE EVENT HANDLE */
  // useEffect(() => {
  //   const cols = columns?.filter(({ show }: any) => show === true);
  //   setDataColumns(cols);
  // }, [columns]);

  useEffect(() => {
    if (exportData && exportData?.table == label) {
      getAllDataExport();
    }
  }, [exportData]);

  useEffect(() => {
    // searchParams.delete("page")
    // setSearchParams(searchParams)
    setPath(pathService)
  }, [pathService, tabActive])

  // console.log("pathService", pathService);

  return (
    <>
      <TableDataListAction
        add={false}
        columns={false}
        setColumns={setColumns}
        spaceTop={0}
        module={label}
        title='LAPORAN'
        exporting={false}
        column={false}
        reload={false}
        exportOptions={[
          // { label: 'CSV', type: 'csv' },
          { label: 'EXCEL', type: 'xlsx' },
        ]}
      />
      {/* <TableDevExpress
        columnsConfig={dataColumns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={primaryKey}
        deleteConfirmation
        filterParams={{ sort_by: 'datum', ...filterParams }}
        validExport={false}
        paging={{ show: true }}
      /> */}

      <TableDataJQWidget
        columnsConfig={columns}
        respDataApi={handleRespDataApi}
        rowData={dataRows}
        path={path}
        primaryKey={primaryKey}
        deleteConfirmation
        filterParams={{ sort_by: 'datum', ...filterParams }}
        validExport={false}
        paging={{ show: false }}
        columnsGroupConfig={columnsGroupConfig}

      />
    </>
  );
}

export default DynamicBebanAreaTableBebanPerHari