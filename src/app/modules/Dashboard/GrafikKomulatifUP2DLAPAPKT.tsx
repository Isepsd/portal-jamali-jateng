import CardWidget from '@app/components/Card/CardWidget';
// import { toTitleCase } from '@app/helper/string.helper';
// import { chartMonthCategories, timeFormSelect } from '@app/helper/time.helper';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import axios from 'axios';
import {  Col, Row } from 'react-bootstrap';
import { get } from 'lodash';
import React, { useEffect, useState } from 'react';
import SplineChartApkt from '../Highcharts/SplineChartApkt';
import TopBarLoader from '@app/components/Loader/TopBarLoaderInLine';
// import CardInfo from "@app/components/Card/CardInfo";
// import { nanoid } from '@reduxjs/toolkit';
// import BarChartBangka from '../Highcharts/BarChartBangka';
function GrafikKomulatif({
  path,
  // title,
  // height = "20rem",
  // suffix,
  titleY = "",
  filterParams,
  // filterParamss
}: IGrafikKomulatif) {

  // const [series, setSeries] = useState<any[]>([]); // Inisialisasi dengan array kosong
console.log("filterparmas",filterParams)
const [dataRekap, setDataRekap] = useState<any>(null);
const [dataRekapGrafik, setDataRekapGrafik] = useState<any[]>([]); // ✅ default array kosong

// Inisialisasi dengan array kosong
    
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingRekap, setLoadingRekap] = useState<boolean>(true);

  const source = axios.CancelToken.source();
  // SERIES
const series = [
  // {
  //   name: "Nyala",
  //   data: dataRekapGrafik.map((item: any) => Number(item.nyala)),
  //   color: "#4CAF50",
  // },
  // {
  //   name: "Padam",
  //   data: dataRekapGrafik.map((item: any) => Number(item.padam)),
  //   color: "#F44336",
  // },
  {
    name: "Sukses Terkirim",
    data: dataRekapGrafik.map((item: any) => Number(item.sukses_kirim)),
    // color: "#2196F3",
  },
  
  {
    name: "Belum Dikirim",
    data: dataRekapGrafik.map((item: any) => Number(item.belum_kirim)),
    // color: "#FF9800",
  },
  {
    name: "Tidak Kirim",
    data: dataRekapGrafik.map((item: any) => Number(item.tidak_kirim)),
    // color: "#795548",
  },
  {
    name: "Gagal Kirim",
    data: dataRekapGrafik.map((item: any) => Number(item.gagal_kirim)),
    // color: "#9C27B0",
  }
];


// Urutkan dulu datanya
const sortedData = [...dataRekapGrafik].sort(
  (a: any, b: any) =>
    new Date(a.tgl_hari).getTime() - new Date(b.tgl_hari).getTime()
);

// Mapping ke categories dengan format YYYY-MM-DD
const categories = sortedData.map((item: any) => {
  const d = new Date(item.tgl_hari);
  return d.toISOString().split("T")[0]; 
  // contoh: "2025-08-20", "2025-08-21"
});

const mappedCardData = dataRekap ? [
  {
    id: 'mapping',
    icon: '✅',
    iconBg: '#E6F4F9',
    iconColor: '#4FC3F7',
    value: Number(dataRekap.jumlah_mapping.replace(/,/g, '')),
    subname: 'On asset mapping',
    percentage: `${dataRekap.persen_mapping.toFixed(2)}%`,
    text: 'than total asset',
  },

] : [];
const mappedCardData2 = dataRekap ? [
  
  {
    id: 'not-mapping',
    icon: '🚫',
    iconBg: '#FFF4E5',
    iconColor: '#FFA726',
    value: Number(dataRekap.jumlah_not_mapping.replace(/,/g, '')),
    subname: 'On asset not mapping',
    percentage: `${dataRekap.persen_not_mapping.toFixed(2)}%`,
    text: 'than total asset',
  }
] : [];
const mappedCardDataServer = [
  {
    id: "kafka",
    type: "kafka",
    icon: "🖥️",
    iconBg: "#E6F9EF",
    iconColor: "#28a745",
    label: "Server Kafka",
    value: "ONLINE",   // ✅ status
    subname: "Status server",
    percentage: "",
    text: "",
  },
  {
    id: "scada",
    type: "scada",
    icon: "🔄",
    iconBg: "#E6F0FA",
    iconColor: "#007bff",
    label: "Sync SCADA",
    value: "ONLINE",   // ✅ status
    subname: "Status sinkronisasi",
    percentage: "",
    text: "",
  },
  {
    id: "pornas",
    type: "pornas",
    icon: "📡",
    iconBg: "#FFF4E6",
    iconColor: "#fd7e14",
    label: "Kirim PORNAS",
    value: "ONLINE",   // ✅ status
    subname: "Status pengiriman",
    percentage: "",
    text: "",
  },
];

const CardInfoBoxServer = ({ item }: any) => {
  const variantColors: any = {
    kafka: "#28a745",   // green
    scada: "#007bff",   // blue
    pornas: "#fd7e14",  // orange
  };

  const borderColor = variantColors[item.type] || "#40E0D0";

  return (
    <div
      style={{
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        backgroundColor: "#fff",
        height: "100%",
        border: `2px solid ${borderColor}`,
        textAlign: "center",
      }}
    >
      {/* Icon Box */}
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 12,
          backgroundColor: item.iconBg,
          color: item.iconColor,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 22,
          margin: "0 auto 12px auto",
        }}
      >
        {item.icon}
      </div>

      {/* Title */}
      <h5 style={{ fontWeight: 600, marginBottom: 6 }}>{item.label}</h5>

      {/* Status Value */}
      <div
        style={{
          fontSize: 16,
          fontWeight: "bold",
          color: "#28a745", // hijau untuk ONLINE
          marginBottom: 6,
        }}
      >
        {item.value}
      </div>

      {/* Subtitle */}
      <div style={{ color: "#555", fontSize: 13 }}>{item.subname}</div>
    </div>
  );
};


const statusOverview = dataRekap ? {
  totalAsset: Number(dataRekap.jumlah_aset.replace(/,/g, '')),
  nyala: {
    name: 'NYALA',
    percentage: dataRekap.persen_nyala,
    count: Number(dataRekap.jumlah_nyala.replace(/,/g, '')),
    icon: '💡',
    color: '#4CAF50',
    bgColor: '#E6F9E9',
  },
  padam: {
    name: 'PADAM',
    percentage: dataRekap.persen_padam,
    count: Number(dataRekap.jumlah_padam.replace(/,/g, '')),
    icon: '❌',
    color: '#F44336',
    bgColor: '#FFE6E6',
  },
  increase: 0, // optional placeholder
  decrease: 0,
} : null;


const StatusOverviewCard = ({ data }: any) => {
  const total = data.totalAsset;
  const nyala = data.nyala;
  const padam = data.padam;
  const barPercent = nyala.percentage;

  return (
    <div
      style={{
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        backgroundColor: '#fff',
        height: '100%',
        border: '2px solid #40E0D0',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 8, fontSize: 14, color: '#666' }}>Status Overview</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0 }}>
          {total.toLocaleString()} <span style={{ fontWeight: 'normal', fontSize: 14, color: '#888' }}>Total asset</span>
        </h4>
        <div style={{ fontSize: 13 }}>
          {/* <span style={{ color: '#2196F3' }}>{data.increase.toLocaleString()}</span>{' '}
          <span style={{ color: '#F44336' }}>⇣{data.decrease.toLocaleString()}</span> */}
        </div>
      </div>

      {/* NYALA vs PADAM */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        {/* NYALA */}
        <div style={{ textAlign: 'center', flex: 1 }}>
          <div
            style={{
              backgroundColor: nyala.bgColor,
              color: nyala.color,
              borderRadius: 10,
              padding: 6,
              display: 'inline-block',
              fontSize: 20,
              marginBottom: 4,
            }}
          >
            {nyala.icon}
          </div>
          <div style={{ fontSize: 13, color: '#666', fontWeight: 600 }}>{nyala.name}</div>
          <div style={{ fontWeight: 600 }}>{nyala.percentage.toFixed(2)}%</div>
          <div style={{ color: '#888', fontSize: 13 }}>{nyala.count.toLocaleString()}</div>
        </div>

        {/* VS */}
        <div style={{ padding: '0 16px', textAlign: 'center', alignSelf: 'center', color: '#bbb' }}>vs</div>

        {/* PADAM */}
        <div style={{ textAlign: 'center', flex: 1 }}>
          <div
            style={{
              backgroundColor: padam.bgColor,
              color: padam.color,
              borderRadius: 10,
              padding: 6,
              display: 'inline-block',
              fontSize: 20,
              marginBottom: 4,
            }}
          >
            {padam.icon}
          </div>
          <div style={{ fontSize: 13, color: '#666', fontWeight: 600 }}>{padam.name}</div>
          <div style={{ fontWeight: 600 }}>{padam.percentage.toFixed(2)}%</div>
          <div style={{ color: '#888', fontSize: 13 }}>{padam.count.toLocaleString()}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ marginTop: 24, backgroundColor: '#eee', height: 8, borderRadius: 6, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${barPercent}%`,
            backgroundColor: nyala.color,
          }}
        ></div>
      </div>
    </div>
  );
};

const CardInfoBox = ({ item }: any) => {
  return (
    <div
      style={{
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        backgroundColor: '#fff',
        height: '100%',
        border: '2px solid #40E0D0', // ✅ Tambahkan garis tosca
      }}
    >
      {/* Icon Box */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: item.iconBg,
          color: item.iconColor,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: 18,
          marginBottom: 12,
        }}
      >
        {item.icon}
      </div>

      {/* Value */}
      <h4 style={{ fontWeight: 600, marginBottom: 4 }}>
        {item.value.toLocaleString()}
      </h4>

      {/* Subtitle */}
      <div style={{ color: '#555', fontSize: 14 }}>{item.subname}</div>

      {/* Percentage */}
      <div style={{ marginTop: 6, fontSize: 13 }}>
        <span style={{ fontWeight: 600 }}>{item.percentage}</span>{' '}
        <span style={{ color: '#999' }}>{item.text}</span>
      </div>
    </div>
  );
};

// let pathMon="fasop.laporan_scada.monitoring_proses"

//   /** GET DATA PAGINATION */
//   const getAllDataMon = async () => {
//     const updatedParams = {
//       page: 1, 
//       limit: 10, 
//       id:"f904d42e-bbee-4d91-a698-544bca61880a"
//     // tanggal_after: "2025-08-20",
//     // tanggal_before: "2025-08-21",
//     // ...filterParams,
//   };
//    try {
//     const req: any = await getAllByPath(
//       get(API_PATH(), pathMon),
//       updatedParams,
//       source.token
//     );

//     // cek apakah responsenya ada di req.data atau langsung req
//     const results = req?.data?.results || req?.results || [];

//     if (Array.isArray(results)) {
//       setDataRekapGrafik(results); // simpan array hasil
//     } else {
//       setDataRekapGrafik([]); // fallback
//     }

//     setLoading(false);
//   }  catch (err: any) {
//       setLoading(false);
//     }
//   };
 
  const getAllData = async () => {
    const updatedParams = {
 
    // tanggal_after: "2025-08-20",
    // tanggal_before: "2025-08-21",
    // ...filterParams,
  };
    try {
      const req: any = await getAllByPath(
        get(API_PATH(), path),
        updatedParams,
        source.token
      );
      const { results } = req;
        if (results) {
        setDataRekap(results); // ini menyimpan hasil rekap yang asli
      }

   
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  };
 
let pathMap="apkt.rekap_status_gardu"

const getAllDataGrafik = async () => {
  setLoadingRekap(true);
  const updatedParams = {
    keyword: "",
    page: 1,
    limit: 10,
    sort_by:"tgl_hari",
    // tanggal_after: "2025-08-20",
    // tanggal_before: "2025-08-21",
    ...filterParams,
  };

  try {
    const req: any = await getAllByPath(
      get(API_PATH(), pathMap),
      updatedParams,
      source.token
    );

    // cek apakah responsenya ada di req.data atau langsung req
    const results = req?.data?.results || req?.results || [];

    if (Array.isArray(results)) {
      setDataRekapGrafik(results); // simpan array hasil
    } else {
      setDataRekapGrafik([]); // fallback
    }

    setLoadingRekap(false);
  } catch (err: any) {
    console.error("Error getAllDataGrafik:", err);
    setLoadingRekap(false);
  }
};

  useEffect(() => {
  // panggil pertama kali
  getAllDataGrafik();

  // set interval 5 menit (300000 ms)
  const interval = setInterval(() => {
    getAllDataGrafik();
  }, 300000);

  // clear interval saat unmount
  return () => clearInterval(interval);
}, [filterParams, pathMap]);

  useEffect(() => {
    getAllData();
    // getAllDataMon();
    getAllDataGrafik();
    return () => {
      source.cancel();
      // setSeries([]);
      // setCategories([]);
      // setSeriesKin([]);
      // setCategorieskin([]);
      
    };
  }, []); // Adding filterParams as dependency

  return (
    <>
    <TopBarLoader isLoading={loading} position="inline" />
    <div style={{ minHeight: 450 }}>
  <Row className="gx-3 align-items-stretch">
  {/* Kolom Kiri: Konten Utama */}
 
  <Col md={12} lg={4} xl={4} style={{ height: '100%' }} className="d-flex flex-column h-100">

<CardWidget title="RekapStatus Trafo GD">
  <Row className="gx-4 gy-3 justify-content-between">
    {mappedCardData.map((item) => (
      <Col key={item.id} md={6}> {/* kiri */}
        <CardInfoBox item={item} />
      </Col>
    ))}
    {mappedCardData2.map((item) => (
      <Col key={item.id} md={6}> {/* kanan */}
        <CardInfoBox item={item} />
      </Col>
    ))}
  </Row>
  <br />
  {statusOverview && (
  
    <StatusOverviewCard data={statusOverview} />

)}

</CardWidget>




  </Col>

  {/* Kolom Kanan: JUMLAH JENIS POINT */}
  <Col md={12} lg={8} xl={8} className="d-flex flex-column h-100">
  <CardWidget title="Status Sync PORNAS">
  <Row className="gx-4 gy-3 justify-content-between">
    {mappedCardDataServer.map((item) => (
      <Col key={item.id} md={4}>
        <CardInfoBoxServer item={item} />
      </Col>
    ))}
  </Row>
</CardWidget>
<br/>
  <div
  
  style={{
    height: "240px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
  }}
>
  <TopBarLoader isLoading={loadingRekap} position="inline" />
  {/* Judul */}
  <div
    style={{
      fontSize: "16px",
      fontWeight: 600,
      marginBottom: "12px",
      borderBottom: "1px solid #eee",
      paddingBottom: "6px",
      color: "#333",
    }}
  >
    Rekap Event Trafo GD Ke PORNAS
  </div>

  {/* Chart */}
  <div style={{ flex: 1 }}>
    <SplineChartApkt
      categories={categories}
      series={series}
      loading={loading}
      titleY={titleY}
    />
  </div>
</div>

  </Col>
</Row>
</div>
    </>
      
  );
}

export default GrafikKomulatif;

interface IGrafikKomulatif {
  path: string;
  title: string;
  titleY?: string;
  height?: string;
  suffix?: string;
  filterParams?: any;
  // filterParamss?: any;
}
