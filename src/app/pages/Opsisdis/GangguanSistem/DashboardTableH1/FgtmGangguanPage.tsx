import React, { useEffect, useState,useRef  } from 'react';
import { Card, Row} from 'react-bootstrap';
import axios from 'axios';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import KinerjaScadaPage from './KinerjaScadaPage';

import moment from 'moment';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useSearchParams } from "react-router-dom";


export default function LapPenyulangGangguanHariJQDummy() {
  const [loading, setLoading] = useState(false);
 const [dataZonaALL, setDataZonaAll] = useState<any[]>([]);

 const [dataZona1, setDataZona1] = useState<any[]>([]);

 const [dataZonaALLTopAnev, setDataZonaAllTopAnev] = useState<any[]>([]);

 const [dataZonaALLPeny, setDataZonaAllPeny] = useState<any[]>([]);
  const pdfRef = useRef(null);

 const [dataZonaALLBulananKomulatif, setDataZonaAllBulananKomulatif] = useState<any[]>([]);
 
 const [dataZonaALLBulanan, setDataZonaAllBulanan] = useState<any[]>([]);

 const [dataZonaALLperbandingan, setDataZonaAllPerbandingan] = useState<any[]>([]);

   const [searchParams] = useSearchParams();
  const tanggalParam = searchParams.get("tanggal");
const handleDownloadPDF = async () => {

  const element = pdfRef.current;
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 3.5,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/jpeg", 0.5);
  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgProps = pdf.getImageProperties(imgData);
  const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, imgHeight);
  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position -= pdfHeight;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  const tanggal = tanggalParam || new Date().toISOString().slice(0, 10);
  pdf.save(`FGTM-${tanggal}.pdf`);
};

  const [filterParams] = useState <any>({
    //  tanggal: moment().subtract(1, 'days').format("YYYY-MM-DD")
     tanggal: moment().format("YYYY-MM-DD")
   });
   
// const tanggalMoment = moment(filterParams.tanggal);
// const tahunIni = tanggalMoment.year();              // 2025
// const tahunLalu = tahunIni - 1;                     // 2024
// const namaBulan = tanggalMoment.format("MMMM");     // "Juni"
// const namaBulanUpper = namaBulan.toUpperCase();     // "JUNI"

  const source = axios.CancelToken.source();
const getAllData = async () => {
  setLoading(true);
  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const params = {
      page: 1,
      limit: 100,
      ...filterParams,
    };

    const req: any = await getAllByPath(
      API_PATH().opsisdis.rekap_padam.dash_fgtm_h1,
      params,
      source.token
    );
    const result = req.fgtm
    const resultPerbandinganKali = req.perbandingan_kali_ggn
    const resultPerbulan = req.ggn_bulanan_uid
    const resultPerbulanKomulatif = req.ggn_bulanan_uid_komulatif
    const resultTopAnev = req.top_anev_ggn_uid
    const resultPenyggn = req.top_ggn_penyulang


   if (result["zona1"] || result["zona2"] || result["allzona"]) {
        setDataZona1(result["zona1"] || []);
     
        setDataZonaAll(result["allzona"] || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2':", req);
        setDataZona1([]);
       
        setDataZonaAll([]);
      }
        if (resultPerbandinganKali?.zona1 || resultPerbandinganKali?.zona2 || resultPerbandinganKali?.allzona) {
      
        setDataZonaAllPerbandingan(resultPerbandinganKali.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
      
        setDataZonaAllPerbandingan([]);
      }
        if (resultPerbulan?.zona1 || resultPerbulan?.zona2 || resultPerbulan?.allzona) {
       
        setDataZonaAllBulanan(resultPerbulan.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
       
        setDataZonaAllBulanan([]);
      }
        if (resultPerbulanKomulatif?.zona1 || resultPerbulanKomulatif?.zona2 || resultPerbulanKomulatif?.allzona) {
      
        setDataZonaAllBulananKomulatif(resultPerbulanKomulatif.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
       
        setDataZonaAllBulananKomulatif([]);
      }
        if (resultTopAnev?.zona1 || resultTopAnev?.zona2 || resultTopAnev?.allzona) {
       
        setDataZonaAllTopAnev(resultTopAnev.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
       
        setDataZonaAllTopAnev([]);
      }
        
        if (resultPenyggn) {
        // setDataZonaAllPeny1(resultPenyggn.zona1 || []);
        // setDataZonaAllPeny2(resultPenyggn.zona2 || []);
        setDataZonaAllPeny(resultPenyggn || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
     
        setDataZonaAllPeny([]);
      }


  } catch (err: any) {
    console.error("❌ Error fetching data:", err);
    setDataZona1([]);

    setDataZonaAll([]);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  getAllData();
}, [filterParams]);


// const renderVSIcon = (value: string) => {
//   if (!value) return '-';

//   const percent = parseFloat(value.replace('%', '').replace(',', '.'));

//   if (isNaN(percent)) return value;

//   const isDecrease = percent < 0;

//   return (
//     <span
//       style={{
//         color:
//           percent === 0
//             ? '#ffc107' // kuning untuk 0%
//             : isDecrease
//             ? '#00ff00'
//             : '#ff0000',
//         fontWeight: 'bold',
//       }}
//     >
//       <i
//         className={
//           percent === 0
//             ? 'fa fa-arrow-right'
//             : isDecrease
//             ? 'fa fa-arrow-down'
//             : 'fa fa-arrow-up'
//         }
//         style={{ marginRight: '4px' }}
//       ></i>
//       {value}
//     </span>
//   );
// };
const now = new Date();
const bulan = now.toLocaleString('id-ID', { month: 'long' });
const tahun = now.getFullYear();
const tanggalUpdate = now.toLocaleString('id-ID', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

const bulanKey = [
  "jan","feb","mar","apr","mei","jun",
  "jul","agu","sep","okt","nov","des"
];

const bulanLabel = [
  "Jan","Feb","Mar","Apr","Mei","Jun",
  "Jul","Agu","Sep","Okt","Nov","Des"
];
const currentMonthIndex = now.getMonth(); 
const prevMonthIndex = currentMonthIndex === 0 ? 11 : currentMonthIndex - 1;

const currentMonthKey = bulanKey[currentMonthIndex];
const prevMonthKey = bulanKey[prevMonthIndex];

const currentMonthLabel = bulanLabel[currentMonthIndex];
const prevMonthLabel = bulanLabel[prevMonthIndex];
const total = dataZonaALL.reduce(
  (acc, row) => {
    acc.pickPrev += row.tahun_ini[prevMonthKey] ?? 0;
    acc.pickNow += row.tahun_ini[currentMonthKey] ?? 0;

    acc.execPrev += row.tahun_ini[prevMonthKey] ?? 0;
    acc.execNow += row.tahun_ini[currentMonthKey] ?? 0;

    acc.belumH2 += row.tahun_ini.target_tahun ?? 0;
    acc.belumNow += row.tahun_lalu.real_tahun ?? 0;

    return acc;
  },
  {
    pickPrev: 0,
    pickNow: 0,
    execPrev: 0,
    execNow: 0,
    belumH2: 0,
    belumNow: 0
  }
);
  return (
    <>
      <TopBarLoader isLoading={loading} />
   
            <br/>
            <br/>    
            <br/>    
              <button onClick={handleDownloadPDF} className="btn btn-danger mb-3">
        Download PDF
      </button>
      
      <Row>
       
      <div ref={pdfRef}>
  <Card.Body >
     <div className="card mb-3">
  <div
  style={{
    borderTop: '3px solid black',
    borderBottom: '3px solid black',
    fontFamily: 'Arial, sans-serif'
  }}
>
  <div className="d-flex">

    {/* KIRI */}
    <div
      style={{
      
        padding: '15px 20px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      {/* HEADER */}
      <div
      style={{
        backgroundColor: '#0f7c82',
        color: 'white',
        padding: '12px 20px',
        fontWeight: 'bold',
        fontSize: '18px'
      }}
    >
      DATA PICKUP UID JATENG
    </div>


      {/* UPDATE DI BAWAH HEADER */}
      <div
        style={{
          fontSize: '13px',
          marginTop: '5px'
        }}
      >
        Update {tanggalUpdate} WIB
      </div>
    </div>

    {/* KANAN */}
    <div style={{ flex: 1 }}>

      <div
        style={{
          padding: '15px 20px',
          fontSize: '18px',
          fontWeight: 'bold',
          color: 'red'
        }}
      >
        Bulan {bulan} {tahun}
      </div>

      <div
        style={{
          backgroundColor: '#efe2c3',
          padding: '12px 20px',
          fontWeight: 'bold',
          color: '#0c6b6b',
          fontSize: '16px'
        }}
      >
        Progress Tindak Lanjut Perbaikan
      </div>

    </div>
  </div>
</div>
  <div className="card-body p-0">
<table className="table table-bordered table-sm text-center table-hoverable">
    <thead>
<tr>
  <th rowSpan={2} style={{background:'#f3d7c6'}}>No</th>
  <th rowSpan={2} style={{background:'#f3d7c6'}}>Unit</th>

  <th colSpan={2} style={{background:'#f3d7c6'}}>Kali Arus Pick Up</th>
  <th colSpan={2} style={{background:'#f3d7c6'}}>Tindak Lanjut Eksekusi</th>
  <th colSpan={2} style={{background:'#e7b6b6'}}>Belum Tindak Lanjut</th>
  <th colSpan={2} style={{background:'#f3d7c6'}}>% Tindak Lanjut Pickup</th>
</tr>

<tr>
  <th style={{background:'#f7e2d7'}}>{prevMonthLabel}</th>
  <th style={{background:'#f7e2d7'}}>{currentMonthLabel}</th>

  <th style={{background:'#f7e2d7'}}>{prevMonthLabel}</th>
  <th style={{background:'#f7e2d7'}}>{currentMonthLabel}</th>

  <th style={{background:'#fa8072'}}>H+2</th>
  <th style={{background:'#f4cccc'}}>{currentMonthLabel}</th>

  <th style={{background:'#f7e2d7'}}>Bulanan</th>
  <th style={{background:'#f7e2d7'}}>Komulatif</th>
</tr>
</thead>
  
<tbody>
{dataZonaALL.map((row,i)=>(
<tr key={i}>
  <td>{i+1}</td>
  <td style={{textAlign:'left'}}>{row.nama_lokasi}</td>

  <td>{row.tahun_ini[prevMonthKey]}</td>
  <td>{row.tahun_ini[currentMonthKey]}</td>

  {/* <td>{row.exec_prev}</td>
  <td>{row.exec_now}</td> */}
   <td>{row.tahun_ini[prevMonthKey]}</td>
  <td>{row.tahun_ini[currentMonthKey]}</td>

  <td style={{color:'red',fontWeight:'bold'}}>{row.tahun_ini.target_tahun}</td>
  <td style={{color:'red',fontWeight:'bold'}}>{row.tahun_lalu.real_tahun}</td>

  {/* <td>{row.persen_bulan}</td>
  <td style={{background:'#f4cccc'}}>{row.persen_total}</td> */}
  <td>{row.vs_bulan}</td>
  <td style={{background:'#f4cccc'}}>{row.vs_tahun}</td>
</tr>
))}
</tbody>
<tfoot>
<tr style={{background:'#e8d1c3', fontWeight:'bold'}}>
  <td colSpan={2}>Total</td>

  <td>{total.pickPrev}</td>
  <td>{total.pickNow}</td>

  <td>{total.execPrev}</td>
  <td>{total.execNow}</td>

  <td style={{color:'red'}}>{total.belumH2}</td>
  <td style={{color:'red'}}>{total.belumNow}</td>

  <td>86,8%</td>
  <td>93,7%</td>
</tr>
</tfoot>
    </table>
  </div>
</div>
        <br />
        <KinerjaScadaPage 
        PerbandinganKaliZone={dataZonaALLperbandingan}
        GangguanPerbulan={dataZonaALLBulanan}
        GangguanPerbulanKomulatif={dataZonaALLBulananKomulatif}
        resultTopAnev={dataZonaALLTopAnev}
        dataZonaALLPeny={dataZonaALLPeny}
        />
         <br />

  <div className="card mb-3">
  {/* <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
    FGTM ZONA 1
  </div> */}
  <div className="card-body p-0">
   <table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
      <tr style={{background:'#d9d9d9'}}>
        <th rowSpan={2}>No</th>
        <th rowSpan={2}>UP3</th>
        <th rowSpan={2}>ULP</th>
        <th rowSpan={2}>Penyulang</th>
        <th rowSpan={2}>Recloser</th>

        <th colSpan={2}>x Event (Harian)</th>
        <th colSpan={2}>x Event (Komulatif)</th>

        <th rowSpan={2}>Ket</th>
      </tr>

      <tr>
        <th style={{background:'#a9d18e'}}>EARTH</th>
        <th style={{background:'#ff0066', color:'#fff'}}>PHASE</th>

        <th style={{background:'#a9d18e'}}>EARTH</th>
        <th style={{background:'#ff0066', color:'#fff'}}>PHASE</th>
      </tr>
      </thead>
     
        <tbody>
        {dataZona1.map((row,i)=>(
        <tr key={i}>
          <td>{i+1}</td>
          <td>{row.up3}</td>
          <td>{row.ulp}</td>
          <td>{row.penyulang}</td>
          <td>{row.recloser ?? '-'}</td>

          <td style={{color:'red',fontWeight:'bold'}}>
            {row.har_earth ?? '-'}
          </td>

          <td style={{color:'red',fontWeight:'bold'}}>
            {row.har_phase ?? '-'}
          </td>

          <td>{row.kum_earth}</td>
          <td>{row.kum_phase}</td>

          <td>
            <span style={{color:'#d27d3d'}}>📈</span>
          </td>
        </tr>
        ))}
        </tbody>
    </table>
  </div>
</div>
    
  </Card.Body>
</div>
      </Row>
    </>
  );
}
