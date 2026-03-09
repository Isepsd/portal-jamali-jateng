import { API_PATH } from "@app/services/_path.service";
import React, { useEffect, useState } from "react";
import Filter from "../Filter/FilterPantauanUPS";
import { getAllByPath } from "@app/services/main.service";
import axios from "axios";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
import moment from "moment";
import { PLTD_PULAU_PANJANG } from '@app/configs/react-table/master-opsisdis.columns.config';
import { nanoid } from "@reduxjs/toolkit";
import TableDataUpdate from '@app/modules/Table/TableData';
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import { Row, Col } from "react-bootstrap";
import RekapTrafoGardu from "@app/modules/Dashboard/RekapTrafoGardu";
import { get } from "lodash";
import SplineChart from '@app/modules/Highcharts/SplineChart';

export default function PbPantauanUPSPage() {
  const url = API_PATH().opsisdis.pengukuran_beban.pltd_pulau_panjang;
  
  const [dataColumns, setDataColumns] = useState<any>([]);
  const [dataRows, setDataRows] = useState<any>([]);
  const [roleActions, setRoleActions] = useState<any>({});
  useEffect(() => {
    let roleAccess = ROLE_ACCESS("pantauan-ups");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      // generate: ROLE_ACTION(roleAccess, "generate"),
      update: ROLE_ACTION(roleAccess, "update"),
    };
    setRoleActions(roleAct);
    // setOptionsTimes(times)
    // getAllData();
    return () => {
      // source.cancel()
      // setOptionsTimes(null)
    };
  }, []);

  useEffect(() => {
    let fields: any = PLTD_PULAU_PANJANG();
    setDataColumns(fields);
  }, [roleActions]);
  //  useEffect(() => {
            // getAllData();
  //         }, []);

  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    dataTableValue = data?.map((item: any) => {
      item.nama_lokasi = item?.nama_lokasi;
      item.pemilik = item?.pemilik;
      item.nama_gardu_induk = item?.gardu_induk;
      item.trafo = item?.ref_parent_lokasi?.nama_lokasi;
      item.i_max = item?.i_max;
      // item.pembangkitnya = 'PLTD PULAU PANJANG';

      item.datum = moment(item?.datum).format("DD MMMM YYYY");
      return item;
    });
    setDataRows(() => {
      return dataTableValue;
    });
  };

  const today = moment().format("YYYY-MM-DD");
  const [filterParams, setFilterParams] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    datum: moment().format("YYYY-MM-DD"),
    datum_after : `${today} 00:00:00`,
    datum_before : `${today} 23:59:00`,
    id_pembangkit: "4745"
  });
  // Terima filter dari komponen Filter
  const handleFilterChange = (params: any) => {
    setFilterParams(params);
  };

  const [filterParamsGrafik, setFilterParamsGrafik] = useState<any>({
    date: moment().format("YYYY-MM-DD"),
    datum: moment().format("YYYY-MM-DD"),
    datum_after : `${today} 00:00:00`,
    datum_before : `${today} 23:59:00`,
    id_pembangkit: "4745"
  });
  // Terima filter dari komponen Filter
  const handleFilterChangeGrafik = (params: any) => {
    setFilterParamsGrafik(params);
  };

    // Cari nama UPS dari id yang dipilih
    // Daftar UPS yang benar
const daftarUps = [
  { label: 'UPS MOBIL 1', id: '4745', kva: '1x300 KVA' },
  { label: 'UPS MOBIL 2', id: '4748', kva: '1x100 KVA' },
  { label: 'UPS MOBIL 3', id: '4749', kva: '1x100 KVA' },
  { label: 'UPS MOBIL 4', id: '4750', kva: '2x30 KVA' },
];

// Cari data UPS yang dipilih
const selectedUps = daftarUps.find(item => item.id === filterParams.id_pembangkit);

// Gunakan nilai yang ditemukan, atau fallback
const namaUpsDipilih = selectedUps?.label || 'UPS MOBIL 1';
const kvaDipilih = selectedUps?.kva || '1x300 KVA';
    // Ambil jumlah sesuai UPS yang dipilih
  const [realtimeData, setRealtimeData] = useState<any>(null);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchRealtimeData = async () => {
      try {
        const params = {
          ...filterParams,
          date: filterParams.date || moment().format("YYYY-MM-DD"),
          datum: moment().format("YYYY-MM-DD"),
          datum_after : `${today} 00:00:00`,
          datum_before : `${today} 23:59:00`,
        };

        const res: any = await getAllByPath(
          get(API_PATH(), "opsisdis.pengukuran_beban.pltd_realtime"),
          params,
          source.token
        );

        console.log("Response realtime:", res?.results); // ← Tambahkan ini untuk debug!

        setRealtimeData(res?.data || []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Gagal ambil data realtime", err);
          setRealtimeData([]);
        }
      }
    };

    fetchRealtimeData();

    return () => source.cancel();
  }, [filterParams]);

  // ↓↓↓ PINDAHKAN FUNGSI INI KE SINI (sebelum return) ↓↓↓
  const getValueByCode = (code: string, type: 'in' | 'out'): string => {
    if (!realtimeData || !Array.isArray(realtimeData)) {
      return "-";
    }

    const item = realtimeData.find((d: any) => d.kode === code);
    if (!item) {
      return "0";
    }

    const rawValue = type === 'in' ? item.in_value : item.out_value;
    const value = rawValue !== null && rawValue !== undefined ? rawValue : 0;

    // Khusus frekuensi: 1 desimal, yang lain: 0 atau 1
    if (code === "F") {
      return Number(value).toFixed(1);
    }
    return Number(value).toFixed(0);
  };

  // Ambil waktu terbaru dari response realtime
  // Ambil waktu realtime (in_realtime untuk INPUT, out_realtime untuk OUTPUT)
  const getLatestTime = (type: 'in' | 'out'): string => {
    if (!realtimeData || !Array.isArray(realtimeData) || realtimeData.length === 0) {
      return "-";
    }

    // Cari item pertama yang punya waktu (biasanya semua sama)
    const itemWithTime = realtimeData.find((d: any) => 
      type === 'in' ? d.in_realtime : d.out_realtime
    );

    if (!itemWithTime) {
      return "-";
    }

    const timeStr = type === 'in' ? itemWithTime.in_realtime : itemWithTime.out_realtime;

    if (!timeStr) {
      return "-";
    }

    // Karena format hanya "HH:mm", tambah tanggal hari ini biar valid
    const today = moment().format("YYYY-MM-DD");
    const fullDateTime = `${today} ${timeStr}:00`; // tambah detik

    const m = moment(fullDateTime, "YYYY-MM-DD HH:mm:ss");
    if (!m.isValid()) {
      return timeStr; // fallback tampilkan mentah
    }

    return m.format("HH:mm"); // atau "DD MMM YYYY HH:mm" kalau mau lengkap
  };

  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchData = async () => {
      try {
        const params = {
          ...filterParamsGrafik,
          page:1,
          limit:1000,
        };

        const res: any = await getAllByPath(url, params, source.token);

        // Untuk grafik (full data hari ini)
        setChartData(res?.results || []);
      } catch (err) {
        console.error("Error fetch data:", err);
      }
    };

    fetchData();

    return () => source.cancel();
  }, [filterParams]);

  const generateSplineSeries = () => {
  if (!chartData || chartData.length === 0) return [];

  // Generate 48 slot waktu (J0000 - J2330)
  const timeSlots:any = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hour = h.toString().padStart(2, '0');
      const min = m.toString().padStart(2, '0');
      timeSlots.push(`m${hour}${min}`);
    }
  }

  // Buat series untuk setiap baris (nama_point_text)
  return chartData.map(item => {
    const values = timeSlots.map((slot:any) => {
      const rawValue = item[slot];
      // Ambil parsedValue kalau ada, kalau tidak ambil source atau 0
      if (rawValue && typeof rawValue === 'object') {
        return Number(rawValue.parsedValue || rawValue.source || 0);
      }
      return Number(rawValue || 0);
    });

    return {
      name: item.nama_point_text || `Point ${item.point_number}`,
      data: values,
      marker: { enabled: true, radius: 4 },
      tooltip: { valueSuffix: ' (nilai)' }
    };
  });
};
  // console.log("realtimeData saat ini:", realtimeData);
  // ↑↑↑ SELESAI ↑↑↑
   return (
    <>
      <>
        <TopBarLoader isLoading={0} />
          <Filter onFilterChange={handleFilterChange} onFilterChangeGrafik={handleFilterChangeGrafik}
          />
        <br></br>
        <Row className="gx-1 gy-1">
          <Col md={4} className="d-flex align-items-stretch">
            <div className="card w-100 shadow-sm border-primary">
              <div className="card-header bg-primary text-white text-center fw-bold">
                <span>INPUT - </span>
                <small className="text-white-50">{today} {getLatestTime('in')}</small>
              </div>
              <div className="card-body p-3">
                <table className="table table-sm table-borderless mb-0">
                  <tbody>
                    <tr><td className="text-muted">IN-VRS</td><td className="text-end fw-bold">{getValueByCode("VRS", "in")}</td></tr>
                    <tr><td className="text-muted">IN-IR</td><td className="text-end fw-bold">{getValueByCode("IR", "in")}</td></tr>
                    <tr><td className="text-muted">IN-VRT</td><td className="text-end fw-bold">{getValueByCode("VRT", "in")}</td></tr>
                    <tr><td className="text-muted">IN-IS</td><td className="text-end fw-bold">{getValueByCode("IS", "in")}</td></tr>
                    <tr><td className="text-muted">IN-VST</td><td className="text-end fw-bold">{getValueByCode("VST", "in")}</td></tr>
                    <tr><td className="text-muted">IN-IT</td><td className="text-end fw-bold">{getValueByCode("IT", "in")}</td></tr>
                    <tr><td className="text-muted">IN-Freq</td><td className="text-end fw-bold">{getValueByCode("F", "in")}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Col>
              <Col md={4} sm={6} xs={12} key={nanoid()} className="p-1">
            
                <RekapTrafoGardu
                  variant="success"
                  label={namaUpsDipilih}   // ← Otomatis berubah!
                  height="10rem"
                  fieldName="jumlah"
                  iconClass="bi-car-front"
                  value="1"  // ← kasih value apa saja yang pasti ada, misal "1"
                  data={[{ kafka_kirim: "1", jumlah: kvaDipilih }]}  // ← tambahkan kafka_kirim
                />
              </Col>
              <Col md={4} className="d-flex align-items-stretch">
    <div className="card w-100 shadow-sm border-danger">
      <div className="card-header bg-danger text-white text-center fw-bold">
        <span>OUTPUT - </span>
      <small className="text-white-50">{today} {getLatestTime('out')}</small>
      </div>
      <div className="card-body p-3">
        <table className="table table-sm table-borderless mb-0">
          <tbody>
            <tr><td className="text-muted">OUT-VRS</td><td className="text-end fw-bold">{getValueByCode("VRS", "out")}</td></tr>
            <tr><td className="text-muted">OUT-IR</td><td className="text-end fw-bold">{getValueByCode("IR", "out")}</td></tr>
            <tr><td className="text-muted">OUT-VRT</td><td className="text-end fw-bold">{getValueByCode("VRT", "out")}</td></tr>
            <tr><td className="text-muted">OUT-IS</td><td className="text-end fw-bold">{getValueByCode("IS", "out")}</td></tr>
            <tr><td className="text-muted">OUT-VST</td><td className="text-end fw-bold">{getValueByCode("VST", "out")}</td></tr>
            <tr><td className="text-muted">OUT-IT</td><td className="text-end fw-bold">{getValueByCode("IT", "out")}</td></tr>
            <tr><td className="text-muted">OUT-Freq</td><td className="text-end fw-bold">{getValueByCode("F", "out")}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </Col>
        </Row>
        <Row>
          <div className="mt-5 card p-3">
  <h5 className="mb-3">Grafik Pengukuran Harian ({filterParamsGrafik.date || today})</h5>

  {chartData.length > 0 ? (
    <SplineChart
      title={`Pengukuran - ${namaUpsDipilih}`}
      subtitle="Data per setengah jam"
      categories={Array.from({ length: 48 }, (_, i) => {
        const h = Math.floor(i / 2).toString().padStart(2, '0');
        const m = (i % 2 === 0 ? '00' : '30');
        return `${h}:${m}`;
      })}
      series={generateSplineSeries()}
      height="500px"
      // Opsi lain sesuai komponen SplineChart kamu
    />
  ) : (
    <p className="text-center text-muted">Tidak ada data untuk digrafikkan</p>
  )}
</div>
        </Row>
        <TableDataListAction
            generate={false}
            column={false}
            add={false}
            reload={false}
            title={"Histori Pantauan UPS"}
            filterLayout="card"
            exporting={true}
            // infoLabels={infoLabelsNew()}
          >
           
          </TableDataListAction>
        <div>
            <TableDataUpdate
              columnsConfig={dataColumns}
              respDataApi={handleRespDataApi}
              rowData={dataRows}
              primaryKey={"id"}
              // rowSelect={true}
              // action={action}
              // rowSelectType={"radio"}
              path={url}
              datamin={1000}
              filterParams={{
                // id_ref_lokasi_gi:'ef2846dd-08e8-406d-8cb6-1fb2b5844016',
                id_pembangkit:'4745',
                // pembangkitnya:'PLTD PULAU PANJANG',
                date: moment().format("YYYY-MM-DD"),
                datum_after: moment().format("YYYY-MM-DD"),
                datum_before: moment().format("YYYY-MM-DD"),
                sort_by: '-tanggal_gangguan',
                }}
              // selected={dataSelectedtion}
              pagingPresistance={false}
              deleteConfirmation
              ids="ids"
          />
        </div>
      </>
    </>
  );
}
