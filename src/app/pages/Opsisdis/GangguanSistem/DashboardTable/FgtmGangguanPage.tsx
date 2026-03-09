import React, { useEffect, useState,useRef  } from 'react';
import { Card, Row} from 'react-bootstrap';
import axios from 'axios';
import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import KinerjaScadaPage from './KinerjaScadaPage';
import KinerjaScadaPageZon1 from './KinerjaScadaPageZon1';
import KinerjaScadaPageZon2 from './KinerjaScadaPageZon2';
import CardWidget from '@app/components/Card/CardWidget';
import Filter from './Filter';
import moment from 'moment';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useSearchParams } from "react-router-dom";



export default function LapPenyulangGangguanHariJQDummy() {
  const [loading, setLoading] = useState(false);
 const [dataZonaALL, setDataZonaAll] = useState<any[]>([]);
 const [dataZonaGtd1, setDataZonaGtd1] = useState<any[]>([]);
 const [dataZonaProteksi, setDataZonaProteksi] = useState<any[]>([]);
 const [dataTemp, setDataTemp] = useState<any[]>([]);
 const [dataZona1, setDataZona1] = useState<any[]>([]);
 const [dataZona2, setDataZona2] = useState<any[]>([]);
 const [dataZonaALLTopAnev, setDataZonaAllTopAnev] = useState<any[]>([]);
 const [dataZona1TopAnev, setDataZona1TopAnev] = useState<any[]>([]);
 const [dataZona2TopAnev, setDataZona2TopAnev] = useState<any[]>([]);
 const [dataZonaALLPeny, setDataZonaAllPeny] = useState<any[]>([]);
  const pdfRef = useRef(null);

 const [dataZonaALLBulananKomulatif, setDataZonaAllBulananKomulatif] = useState<any[]>([]);
 const [dataZonaALLBulananKomulatif1, setDataZonaAllBulananKomulatif1] = useState<any[]>([]);
 const [dataZonaALLBulananKomulatif2, setDataZonaAllBulananKomulatif2] = useState<any[]>([]);
 const [dataZonaALLBulanan, setDataZonaAllBulanan] = useState<any[]>([]);
 const [dataZonaALLBulanan1, setDataZonaAllBulanan1] = useState<any[]>([]);
 const [dataZonaALLBulanan2, setDataZonaAllBulanan2] = useState<any[]>([]);
 const [dataZonaALLperbandingan, setDataZonaAllPerbandingan] = useState<any[]>([]);
 const [dataZonaALLperbandingan1, setDataZonaAllPerbandingan1] = useState<any[]>([]);
 const [dataZonaALLperbandingan2, setDataZonaAllPerbandingan2] = useState<any[]>([]);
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

  const [filterParams,setFilterParams] = useState <any>({
     tanggal: moment().format("YYYY-MM-DD")
   });
 const handleFilterChange = (newFilterValues: any) => {
    setFilterParams(newFilterValues);
  };
const tanggalMoment = moment(filterParams.tanggal);
const tahunIni = tanggalMoment.year();              // 2025
const tahunLalu = tahunIni - 1;                     // 2024
const namaBulan = tanggalMoment.format("MMMM");     // "Juni"
const namaBulanUpper = namaBulan.toUpperCase();     // "JUNI"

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
      API_PATH().opsisdis.rekap_padam.dash_fgtm,
      params,
      source.token
    );
    const result = req.fgtm
    const resultPerbandinganKali = req.perbandingan_kali_ggn
    const resultPerbulan = req.ggn_bulanan_uid
    const resultPerbulanKomulatif = req.ggn_bulanan_uid_komulatif
    const resultTopAnev = req.top_anev_ggn_uid
    const resultPenyggn = req.top_ggn_penyulang
    const resultgtd = req.rekap_gtd
    const resultProteksi = req.rekap_zona_proteksi
    const resultTemp = req.fgtm_temporer

   if (result["zona1"] || result["zona2"] || result["allzona"]) {
        setDataZona1(result["zona1"] || []);
        setDataZona2(result["zona2"] || []);
        setDataZonaAll(result["allzona"] || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2':", req);
        setDataZona1([]);
        setDataZona2([]);
        setDataZonaAll([]);
      }
        if (resultPerbandinganKali?.zona1 || resultPerbandinganKali?.zona2 || resultPerbandinganKali?.allzona) {
        setDataZonaAllPerbandingan1(resultPerbandinganKali.zona1 || []);
        setDataZonaAllPerbandingan2(resultPerbandinganKali.zona2 || []);
        setDataZonaAllPerbandingan(resultPerbandinganKali.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaAllPerbandingan1([]);
        setDataZonaAllPerbandingan2([]);
        setDataZonaAllPerbandingan([]);
      }
        if (resultPerbulan?.zona1 || resultPerbulan?.zona2 || resultPerbulan?.allzona) {
        setDataZonaAllBulanan1(resultPerbulan.zona1 || []);
        setDataZonaAllBulanan2(resultPerbulan.zona2 || []);
        setDataZonaAllBulanan(resultPerbulan.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaAllBulanan1([]);
        setDataZonaAllBulanan2([]);
        setDataZonaAllBulanan([]);
      }
        if (resultPerbulanKomulatif?.zona1 || resultPerbulanKomulatif?.zona2 || resultPerbulanKomulatif?.allzona) {
        setDataZonaAllBulananKomulatif1(resultPerbulanKomulatif.zona1 || []);
        setDataZonaAllBulananKomulatif2(resultPerbulanKomulatif.zona2 || []);
        setDataZonaAllBulananKomulatif(resultPerbulanKomulatif.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaAllBulananKomulatif1([]);
        setDataZonaAllBulananKomulatif2([]);
        setDataZonaAllBulananKomulatif([]);
      }
        if (resultTopAnev?.zona1 || resultTopAnev?.zona2 || resultTopAnev?.allzona) {
        setDataZona1TopAnev(resultTopAnev.zona1 || []);
        setDataZona2TopAnev(resultTopAnev.zona2 || []);
        setDataZonaAllTopAnev(resultTopAnev.allzona || []);
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZona1TopAnev([]);
        setDataZona2TopAnev([]);
        setDataZonaAllTopAnev([]);
      }
        if (resultgtd  ) {
        setDataZonaGtd1(resultgtd || []);
        // setDataZonaGtd2(resultgtd || []);
        
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaGtd1([]);
        // setDataZonaGtd2([]);
     
      }
        if (resultProteksi  ) {
        setDataZonaProteksi(resultProteksi || []);
        // setDataZonaGtd2(resultgtd || []);
        
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaProteksi([]);
        // setDataZonaGtd2([]);
     
      }
        if (resultTemp  ) {
        setDataTemp(resultTemp || []);
        // setDataZonaGtd2(resultgtd || []);
        
      } else {
        console.warn("⚠️ Data tidak memiliki 'zona1' atau 'zona2' (perbandingan):", req);
        setDataZonaProteksi([]);
        // setDataZonaGtd2([]);
     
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
    setDataZona2([]);
    setDataZonaAll([]);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  getAllData();
}, [filterParams]);


const renderVSIcon = (value: string) => {
  if (!value) return '-';

  const percent = parseFloat(value.replace('%', '').replace(',', '.'));

  if (isNaN(percent)) return value;

  const isDecrease = percent < 0;

  return (
    <span
      style={{
        color:
          percent === 0
            ? '#ffc107' // kuning untuk 0%
            : isDecrease
            ? '#00ff00'
            : '#ff0000',
        fontWeight: 'bold',
      }}
    >
      <i
        className={
          percent === 0
            ? 'fa fa-arrow-right'
            : isDecrease
            ? 'fa fa-arrow-down'
            : 'fa fa-arrow-up'
        }
        style={{ marginRight: '4px' }}
      ></i>
      {value}
    </span>
  );
};



  return (
    <>
      <TopBarLoader isLoading={loading} />
       <CardWidget title='Filter'>
              <Filter onFilterChange={handleFilterChange} />
            </CardWidget>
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
  <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
    FGTM ALL ZONA
  </div>
  <div className="card-body p-0">
<table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>TAHUN</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>JML</div>
  <div>PNY</div>
</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>PJG</div>
  <div>PNY</div>
  <div>(KMS)</div>
</th>

    <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th>
    <th colSpan={4} style={{ backgroundColor: '#bdd7ee' }}>{namaBulanUpper} {tahunIni}</th>
    <th colSpan={9} style={{ backgroundColor: '#c6efce' }}>TAHUN {tahunIni}</th>
  </tr>
  <tr>
    {['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
  <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>

     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>TAHUN</div>
</th>
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KALI</div>
  <div>GGN /</div>
  <div>100 KMS</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', }}>KALI GGN / 100 KMS</th> */}
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', color: 'black' }}>VS {tahunLalu}</th> */}
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>TANPA</div>
  <div>GGN</div>
</th>
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>GGN</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI TANPA GGN</th> */}
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI GGN</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>
   <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>SISA</div>
  <div>YOY</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>SISA</div>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>
</th>
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataZonaALL.map((up3, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(up3.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = up3.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr  className="hoverable-row" style={{  cursor: 'pointer', backgroundColor: '#FFFF00', color: 'black' }}>
          {up3.nama_lokasi === 'UID BANTEN' ? (
            <td
              colSpan={2}
              rowSpan={2}
              style={{
                backgroundColor: '#a0522d',
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
                paddingLeft: '8px'
              }}
            >
              {up3.nama_lokasi}
            </td>
          ) : (
            <>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black',
                  fontWeight: 'bold'
                }}
              >
                {nomor}
              </td>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black'
                }}
              >
                {up3.nama_lokasi}
              </td>
            </>
          )}

          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.des}</td>
             <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '60px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
  <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_bulan}
          </td>

          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kali_kms}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '60px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_tahun)}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_tanpa_ggn}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_ggn}</td>
           <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_tahun}
          </td>

          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.sisa_yoy}
          </td>

        </tr>

        <tr className="hoverable-row" style={{ backgroundColor: '#c6efce' }}>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.des}</td>
         <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
               <td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_bulan}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kom_tahun}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kali_kms}
</td>
          <td style={{
            backgroundColor: '#404040',
          width: '90px',
              textAlign: 'center'
          }}>
           
            {renderVSIcon(up3.vs_tahun)}
          </td>
         <td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_tanpa_ggn}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_ggn}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_tahun}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.sisa_target}
</td>
        </tr>
      </React.Fragment>
    );
  })}
</tbody>
    </table>
  </div>
</div>
     <br />
        <br />
        <KinerjaScadaPage 
        PerbandinganKaliZone={dataZonaALLperbandingan}
        GangguanPerbulan={dataZonaALLBulanan}
        GangguanPerbulanKomulatif={dataZonaALLBulananKomulatif}
        resultTopAnev={dataZonaALLTopAnev}
        dataZonaALLPeny={dataZonaALLPeny}
        />
         <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />



  <div className="card mb-3">
  <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
    FGTM ZONA 1
  </div>
  <div className="card-body p-0">
   <table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>TAHUN</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>JML</div>
  <div>PNY</div>
</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>PJG</div>
  <div>PNY</div>
  <div>(KMS)</div>
</th>

    <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th>
    <th colSpan={4} style={{ backgroundColor: '#bdd7ee' }}>{namaBulanUpper} {tahunIni}</th>
    <th colSpan={9} style={{ backgroundColor: '#c6efce' }}>TAHUN {tahunIni}</th>
  </tr>
  <tr>
    {['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
  <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>

     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>TAHUN</div>
</th>
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KALI</div>
  <div>GGN /</div>
  <div>100 KMS</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', }}>KALI GGN / 100 KMS</th> */}
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', color: 'black' }}>VS {tahunLalu}</th> */}
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>TANPA</div>
  <div>GGN</div>
</th>
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>GGN</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI TANPA GGN</th> */}
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI GGN</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>
   <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>SISA</div>
  <div>YOY</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>SISA</div>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>
</th>
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataZona1.map((up3, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(up3.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = up3.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr className="hoverable-row" style={{ backgroundColor: '#FFFF00', color: 'black' }}>
          {up3.nama_lokasi === 'UID BANTEN' ? (
            <td
              colSpan={2}
              rowSpan={2}
             style={{
                backgroundColor: '#a0522d',
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
                paddingLeft: '8px'
              }}
            >
              {up3.nama_lokasi}
            </td>
          ) : (
            <>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black',
                  fontWeight: 'bold'
                }}
              >
                {nomor}
              </td>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black'
                }}
              >
                {up3.nama_lokasi}
              </td>
            </>
          )}

          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.des}</td>
         <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
             width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
           <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_bulan}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kali_kms}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_tahun)}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_tanpa_ggn}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_ggn}</td>
          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_tahun}
          </td>

          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.sisa_yoy}
          </td>


        </tr>

        <tr className="hoverable-row" style={{ backgroundColor: '#c6efce' }}>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.des}</td>
           <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
        <td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_bulan}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kom_tahun}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kali_kms}
</td>
          <td style={{
            backgroundColor: '#404040',
             width: '90px',
              textAlign: 'center'
          }}>
           
            {renderVSIcon(up3.vs_tahun)}
          </td>
  <td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_tanpa_ggn}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_ggn}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_tahun}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.sisa_target}
</td>
        </tr>
      </React.Fragment>
    );
  })}
</tbody>
    </table>
  </div>
</div>
     <br />
     <br />
     <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <KinerjaScadaPageZon1 
        PerbandinganKaliZone={dataZonaALLperbandingan1}
        GangguanPerbulan={dataZonaALLBulanan1}
        GangguanPerbulanKomulatif={dataZonaALLBulananKomulatif1}
        resultTopAnev = {dataZona1TopAnev}
        />
       <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />


  <div className="card mb-3">
  <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
    FGTM ZONA 2
  </div>
  <div className="card-body p-0">
 <table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>TAHUN</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>JML</div>
  <div>PNY</div>
</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>PJG</div>
  <div>PNY</div>
  <div>(KMS)</div>
</th>

    <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th>
    <th colSpan={4} style={{ backgroundColor: '#bdd7ee' }}>{namaBulanUpper} {tahunIni}</th>
    <th colSpan={9} style={{ backgroundColor: '#c6efce' }}>TAHUN {tahunIni}</th>
  </tr>
  <tr>
    {['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
  <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>

     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>TAHUN</div>
</th>
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KALI</div>
  <div>GGN /</div>
  <div>100 KMS</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', }}>KALI GGN / 100 KMS</th> */}
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', color: 'black' }}>VS {tahunLalu}</th> */}
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>TANPA</div>
  <div>GGN</div>
</th>
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>GGN</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI TANPA GGN</th> */}
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI GGN</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>
   <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>SISA</div>
  <div>YOY</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>SISA</div>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>
</th>
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataZona2.map((up3, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(up3.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = up3.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr className="hoverable-row" style={{ backgroundColor: '#FFFF00', color: 'black' }}>
          {up3.nama_lokasi === 'UID BANTEN' ? (
            <td
              colSpan={2}
              rowSpan={2}
              style={{
                backgroundColor: '#a0522d',
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
                paddingLeft: '8px'
              }}
            >
              {up3.nama_lokasi}
            </td>
          ) : (
            <>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black',
                  fontWeight: 'bold'
                }}
              >
                {nomor}
              </td>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black'
                }}
              >
                {up3.nama_lokasi}
              </td>
            </>
          )}

          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.des}</td>
         <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_bulan}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kali_kms}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_tahun)}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_tanpa_ggn}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_ggn}</td>
          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_tahun}
          </td>

          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.sisa_yoy}
          </td>

        </tr>

        <tr className="hoverable-row" style={{ backgroundColor: '#c6efce' }}>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.des}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
           width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
          <td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_bulan}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kom_tahun}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kali_kms}
</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
           
            {renderVSIcon(up3.vs_tahun)}
          </td>
        <td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_tanpa_ggn}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_ggn}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_tahun}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.sisa_target}
</td>
        </tr>
      </React.Fragment>
    );
  })}
</tbody>
    </table>
  </div>
</div>

    
     <br />
        <br />
        <KinerjaScadaPageZon2
         PerbandinganKaliZone={dataZonaALLperbandingan2}
         GangguanPerbulan={dataZonaALLBulanan2}
         GangguanPerbulanKomulatif={dataZonaALLBulananKomulatif2}
         resultTopAnev = {dataZona2TopAnev}
        />

  <div className="card mb-3">
  <div className="card-header bg-joy text-black text-center" style={{ fontWeight: 'bold' }}>
    FGTM Temporer
  </div>
  <div className="card-body p-0">
   <table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>TAHUN</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>JML</div>
  <div>PNY</div>
</th>
<th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>PJG</div>
  <div>PNY</div>
  <div>(KMS)</div>
</th>

    <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th>
    <th colSpan={4} style={{ backgroundColor: '#bdd7ee' }}>{namaBulanUpper} {tahunIni}</th>
    <th colSpan={9} style={{ backgroundColor: '#c6efce' }}>TAHUN {tahunIni}</th>
  </tr>
  <tr>
    {['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#bdd7ee', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
  <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>

     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>TAHUN</div>
</th>
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KALI</div>
  <div>GGN /</div>
  <div>100 KMS</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', }}>KALI GGN / 100 KMS</th> */}
     <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>VS</div>
  <div>{tahunLalu}</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce', color: 'black' }}>VS {tahunLalu}</th> */}
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>TANPA</div>
  <div>GGN</div>
</th>
      <th rowSpan={2} style={{ backgroundColor: '#ffc000', lineHeight: '1.2' }}>
  <div>HARI</div>
  <div>GGN</div>
</th>
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI TANPA GGN</th> */}
    {/* <th style={{ backgroundColor: '#c6efce' }}>HARI GGN</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>REAL</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>

</th>
   <th rowSpan={2} style={{ backgroundColor: '#fce4d6', lineHeight: '1.2' }}>
  <div>SISA</div>
  <div>YOY</div>
  <div>{tahunLalu}</div>
 <div style={{ borderTop: '1px solid #999', backgroundColor: '#fa8072', color: 'black' }}>
   <div>SISA</div>
   <div>TARGET</div>
  <div>{tahunIni}</div>
  {/* TARGET {tahunIni} */}
</div>
</th>
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataTemp.map((up3, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(up3.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = up3.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr className="hoverable-row" style={{ backgroundColor: '#FFFF00', color: 'black' }}>
          {up3.nama_lokasi === 'UID BANTEN' ? (
            <td
              colSpan={2}
              rowSpan={2}
             style={{
                backgroundColor: '#a0522d',
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
                paddingLeft: '8px'
              }}
            >
              {up3.nama_lokasi}
            </td>
          ) : (
            <>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black',
                  fontWeight: 'bold'
                }}
              >
                {nomor}
              </td>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black'
                }}
              >
                {up3.nama_lokasi}
              </td>
            </>
          )}

          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.des}</td>
         <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
             width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
           <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_bulan}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kom_tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.kali_kms}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_tahun)}
          </td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_tanpa_ggn}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_lalu.hari_ggn}</td>
          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.real_tahun}
          </td>

          <td
            style={{
              backgroundColor: '#fce4d6',
              fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal',
            }}
          >
            {up3.tahun_lalu.sisa_yoy}
          </td>


        </tr>

        <tr className="hoverable-row" style={{ backgroundColor: '#c6efce' }}>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.tahun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jumlah_penyulang}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.panjang_kms}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jan}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.feb}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mar}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.apr}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.mei}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jun}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.jul}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.agu}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.sep}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.okt}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.nov}</td><td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.des}</td>
           <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_hari}</td>
          <td style={up3.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{up3.tahun_ini.kom_bulan}</td>
          <td style={{
            backgroundColor: '#404040',
            width: '90px',
              textAlign: 'center'
          }}>
            {renderVSIcon(up3.vs_bulan)}
          </td>
        <td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_bulan}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kom_tahun}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.kali_kms}
</td>
          <td style={{
            backgroundColor: '#404040',
             width: '90px',
              textAlign: 'center'
          }}>
           
            {renderVSIcon(up3.vs_tahun)}
          </td>
  <td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_tanpa_ggn}
</td>
<td style={{ backgroundColor: '#c6efce', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.hari_ggn}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.target_tahun}
</td>
<td style={{ backgroundColor: '#FA8072', fontWeight: up3.nama_lokasi === 'UID BANTEN' ? 900 : 'normal' }}>
  {up3.tahun_ini.sisa_target}
</td>
        </tr>
      </React.Fragment>
    );
  })}
</tbody>
    </table>
  </div>
</div>
    
          <br />
        <br />

     <div className="card mb-3">
  <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
  REKAP PENYEBAB GANGGUAN TIDAK DIKETAHUI
  </div>
  <div className="card-body p-0">
<table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>ZONE</th>
{['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th rowSpan={2} key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th> */}
    <th colSpan={2} style={{ backgroundColor: '#c6efce' }}>{namaBulanUpper} {tahunIni}</th>
    <th rowSpan={2} style={{ backgroundColor: '#c6efce' }}>KOM {tahunIni}</th>
  </tr>
  <tr>
    
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
 
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
 



     
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataZonaGtd1.map((item, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(item.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = item.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr  className="hoverable-row" style={{  cursor: 'pointer', backgroundColor: '#d9e3f0', color: 'black' }}>
          {item.nama_lokasi === 'UID BANTEN' ? (
            <td
              colSpan={2}
              rowSpan={2}
              style={{
                backgroundColor: '#a0522d',
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
                paddingLeft: '8px'
              }}
            >
              {item.nama_lokasi}
            </td>
          ) : (
            <>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black',
                  fontWeight: 'bold'
                }}
              >
                {nomor}
              </td>
              <td
                rowSpan={2}
                style={{
                  backgroundColor: bgColor,
                  color: 'black'
                }}
              >
                {item.nama_lokasi}
              </td>
            </>
          )}

          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{item.zona1.zona   }</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.jan}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.feb}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.mar}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.apr}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.mei}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.jun}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.jul}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.agu}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.sep}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.okt}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.nov}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.des}</td>
             <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.kom_hari}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.kom_bulan}</td>
          
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona1.kom_tahun}</td>
          
        </tr>

        <tr className="hoverable-row" style={{ backgroundColor: '#c0c9d6' }}>
                   <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.zona }</td>
          {/* <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.tahun_ini.jumlah_penyulang}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.tahun_ini.panjang_kms}</td> */}
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.jan}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.feb}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.mar}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.apr}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.mei}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.jun}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.jul}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.agu}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.sep}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.okt}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.nov}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.des}</td>
         <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.kom_hari}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.kom_bulan}</td>
         
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.zona2.kom_tahun}</td>
          
        </tr>
      </React.Fragment>
    );
  })}
</tbody>
    </table>
  </div>
</div>
     

     <div className="card mb-3">
  <div className="card-header bg-primary text-white text-center" style={{ fontWeight: 'bold' }}>
  REKAP GANGGUAN ZONA 1 LOLOS PROTEKSI
  </div>
  <div className="card-body p-0">
<table className="table table-bordered table-sm text-center table-hoverable">
     <thead>
  <tr>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>NO</th>
    <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>UP3</th>
    {/* <th rowSpan={2} style={{ backgroundColor: '#ffc000' }}>ZONE</th> */}
{['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGT','SEP','OKT','NOV','DES'].map(b => (
      <th rowSpan={2} key={b} style={{ backgroundColor: '#ffc000' }}>{b}</th>
    ))}
    {/* <th colSpan={12} style={{ backgroundColor: '#ffc000' }}>BULAN</th> */}
    <th colSpan={2} style={{ backgroundColor: '#c6efce' }}>{namaBulanUpper} {tahunIni}</th>
    <th rowSpan={2} style={{ backgroundColor: '#c6efce' }}>KOM {tahunIni}</th>
  </tr>
  <tr>
    
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>TGL {tanggalMoment.date()}</th> */}
    <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>TGL</div>
  <div>{tanggalMoment.date()}</div>
</th>
    <th rowSpan={2} style={{ backgroundColor: '#c6efce', lineHeight: '1.2' }}>
  <div>KOM</div>
  <div>BULAN</div>
</th>
 
    {/* <th style={{ backgroundColor: '#bdd7ee' }}>KOM BULAN</th> */}
 



     
    {/* <th style={{ backgroundColor: '#fce4d6' }}>REAL {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>TARGET {tahunIni}</th> */}
    {/* <th style={{ backgroundColor: '#fce4d6' }}>SISA YOY {tahunLalu}</th>
    <th style={{ backgroundColor: '#fce4d6' }}>SISA TARGET</th> */}
  </tr>
</thead>
<tbody>
  {dataZonaProteksi.map((item, idx) => {
    // Logic penomoran & warna
    const getNomorLokasi = (nama:any) => {
      switch (nama) {
        case 'UID BANTEN': return null;
        case 'BANTEN SELATAN': return '1';
        case 'LABUAN': return 'A';
        case 'MALINGPING': return 'B';
        case 'PANDEGLANG': return 'C';
        case 'RANGKASBITUNG': return 'D';
        case 'BANTEN UTARA': return '2';
        case 'ANYER': return 'A';
        case 'CIKANDE': return 'B';
        case 'CILEGON': return 'C';
        case 'PRIMA KRAKATAU': return 'D';
        case 'SERANG': return 'E';
        case 'CIKOKOL': return '3';
        case 'CIKUPA': return '4';
        case 'SERPONG': return '5';
        case 'TELUK NAGA': return '6';
        default: return '-';
      }
    };

    const nomor:any = getNomorLokasi(item.nama_lokasi);
    const isAbjad = ['A', 'B', 'C', 'D', 'E'].includes(nomor);
    const bgColor = item.nama_lokasi === 'UID BANTEN'
      ? '#a0522d'
      : isAbjad
        ? '#d9d9d9'
        : '#f4b183';

    return (
      <React.Fragment key={idx}>
        <tr  className="hoverable-row" style={{  cursor: 'pointer', backgroundColor: '#d9e3f0', color: 'black' }}>
          {item.nama_lokasi === 'UID BANTEN' ? (
            <td
      colSpan={2} // ✅ gabung kolom NO, UP3, ZONA
      style={{
        backgroundColor: '#a0522d',
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        paddingLeft: '8px'
      }}
    >
      {item.nama_lokasi}
    </td>
  ) : (
    <>
      <td
        rowSpan={1}
        style={{
          backgroundColor: bgColor,
          color: 'black',
          fontWeight: 'bold'
        }}
      >
        {nomor}
      </td>
      <td
        rowSpan={1}
        style={{
          backgroundColor: bgColor,
          color: 'black'
        }}
      >
        {item.nama_lokasi}
      </td>
            </>
          )}

          {/* <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight: 900  } : {}}>{item.data.zona   }</td> */}
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.jan}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.feb}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.mar}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.apr}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.mei}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.jun}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.jul}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.agu}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.sep}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.okt}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.nov}</td><td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.des}</td>
             <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.kom_hari}</td>
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.kom_bulan}</td>
          
          <td style={item.nama_lokasi === 'UID BANTEN' ? { fontWeight : 900 } : {}}>{item.data.kom_tahun}</td>
          
        </tr>

     
      </React.Fragment>
        );
      })}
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
