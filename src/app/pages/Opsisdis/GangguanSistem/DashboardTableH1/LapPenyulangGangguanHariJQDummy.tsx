import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button, Tabs, Tab } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTableStaticGangguan from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStaticGangguan';
import KinerjaScadaPage from './KinerjaScadaPage'
import KinerjaScadaPageZon2 from './KinerjaScadaPageZon2'
// import { GANGGUAN_PENYULANG_HARIAN_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapPenyulangGangguanHariJQDummy() {


  const GANGGUAN_PENYULANG_HARIAN_JQX = () => {
    const currentYear = new Date().getFullYear();

    return {
      datafields: [
        { name: 'number', type: 'string' },
        { name: 'up3', type: 'string' },
        { name: 'tahun', type: 'number' },
        { name: 'jml_pny', type: 'number' },
        { name: 'pjg_pny', type: 'number' },
        { name: 'jan', type: 'number' },
        { name: 'feb', type: 'number' },
        { name: 'mar', type: 'number' },
        { name: 'apr', type: 'number' },
        { name: 'mei', type: 'number' },
        { name: 'jun', type: 'number' },
        { name: 'jul', type: 'number' },
        { name: 'agt', type: 'number' },
        { name: 'sep', type: 'number' },
        { name: 'okt', type: 'number' },
        { name: 'nov', type: 'number' },
        { name: 'des', type: 'number' },
        { name: 'tgl_17', type: 'number' },
        { name: 'kom_bulan', type: 'number' },
        { name: 'vs_2024_bulan', type: 'number' },
        { name: 'real_2024_bulan', type: 'number' },
        { name: 'target_2025_bulan', type: 'number' },
        { name: 'kom_tahun', type: 'number' },
        { name: 'kali_gangguan_100kms', type: 'number' },
        { name: 'vs_2024_tahun', type: 'number' },
        { name: 'hari_tanpa_gangguan', type: 'number' },
        { name: 'hari_gangguan', type: 'number' },
        { name: 'real_2024_tahun', type: 'number' },
        { name: 'sisa_yoy_2024', type: 'number' },
        { name: 'target_2025_tahun', type: 'number' },
        { name: 'sisa_target_2025', type: 'number' },
      ],
      columngroups: [
        { text: `JUNI ${currentYear}`, align: 'center', name: 'juni' },
        { text: `TAHUN ${currentYear}`, align: 'center', name: 'tahun' },
      ],
      columns: [
          {
            text: 'No',
            datafield: 'number',
            width: '40px',
            editable: false,
            cellclassname: (row: number, column: any, value: any) => {
              const isNumeric = /^[0-9]+$/.test(value); // cek angka
              return isNumeric ? 'cell-merah-soft' : 'cell-abu-abu';
            }
          },
        {
            text: 'UP3',
            datafield: 'up3',
            width: '150px',
            editable: false,
            cellclassname: (row: number, column: any, value: string) => {
              const merahSoft = [
                'BANTEN SELATAN', 'BANTEN UTARA', 'CIKOKOL', 'CIKUPA', 'SERPONG', 'TELUK NAGA', 'UID BANTEN'
              ];
              return merahSoft.includes(value.toUpperCase()) ? 'cell-merah-soft' : 'cell-abu-abu';
            }
          },
        { text: 'TAHUN', datafield: 'tahun', width: '60px', editable: false },
        { text: 'JML PNY', datafield: 'jml_pny', width: '80px', editable: false },
        { text: 'PJG PNY (KMS)', datafield: 'pjg_pny', width: '100px', editable: false },
        { text: 'JAN', datafield: 'jan', width: '60px', editable: false },
        { text: 'FEB', datafield: 'feb', width: '60px', editable: false },
        { text: 'MAR', datafield: 'mar', width: '60px', editable: false },
        { text: 'APR', datafield: 'apr', width: '60px', editable: false },
        { text: 'MEI', datafield: 'mei', width: '60px', editable: false },
        { text: 'JUN', datafield: 'jun', width: '60px', editable: false },
        { text: 'JUL', datafield: 'jul', width: '60px', editable: false },
        { text: 'AGT', datafield: 'agt', width: '60px', editable: false },
        { text: 'SEP', datafield: 'sep', width: '60px', editable: false },
        { text: 'OKT', datafield: 'okt', width: '60px', editable: false },
        { text: 'NOV', datafield: 'nov', width: '60px', editable: false },
        { text: 'DES', datafield: 'des', width: '60px', editable: false },

        // Kolom Komulatif Bulan
        { text: `TGL 17`, datafield: 'tgl_17', width: '80px', editable: false, columngroup: 'juni' },
        { text: `KOM BULAN`, datafield: 'kom_bulan', width: '100px', editable: false, columngroup: 'juni' },
        { text: `VS 2024 (%)`, datafield: 'vs_2024_bulan', width: '120px', editable: false, cellsformat: 'p2', columngroup: 'juni' },
        { text: `REAL 2024`, datafield: 'real_2024_bulan', width: '100px', editable: false, columngroup: 'juni' },
        { text: `TARGET 2025`, datafield: 'target_2025_bulan', width: '120px', editable: false, columngroup: 'juni' },

        // Kolom Tahun (Pindahkan ke columngroup: 'tahun')
        { text: `KOM ${currentYear}`, datafield: 'kom_tahun', width: '100px', editable: false, columngroup: 'tahun' },
        { text: `KALI GGN / 100 KMS`, datafield: 'kali_gangguan_100kms', width: '150px', editable: false, columngroup: 'tahun' },
        { text: `VS 2024 (%)`, datafield: 'vs_2024_tahun', width: '120px', editable: false, cellsformat: 'p2', columngroup: 'tahun' },
        { text: `HARI TANPA GGN`, datafield: 'hari_tanpa_gangguan', width: '130px', editable: false, columngroup: 'tahun' },
        { text: `HARI GGN`, datafield: 'hari_gangguan', width: '100px', editable: false, columngroup: 'tahun' },
        { text: `REAL 2024`, datafield: 'real_2024_tahun', width: '100px', editable: false, columngroup: 'tahun' },
        { text: `SISA YOY 2024`, datafield: 'sisa_yoy_2024', width: '120px', editable: false, columngroup: 'tahun' },
        { text: `TARGET 2025`, datafield: 'target_2025_tahun', width: '120px', editable: false, columngroup: 'tahun' },
        { text: `SISA TARGET 2025`, datafield: 'sisa_target_2025', width: '150px', editable: false, columngroup: 'tahun' },
      ],
    };
  };



const DUMMY_DATA = [
  {
    number:'1',up3: 'BANTEN SELATAN', tahun: 2025, jml_pny: 5, pjg_pny: 120.5, jan: 1, feb: 2, mar: 1, apr: 3, mei: 2, jun: 1, jul: 2, agt: 1, sep: 2, okt: 1, nov: 3, des: 2,
    tgl_17: 17, kom_bulan: 14, vs_2024_bulan: 0.7, real_2024_bulan: 10, target_2025_bulan: 15,
    kom_tahun: 80, kali_gangguan_100kms: 3.2, vs_2024_tahun: 0.82, hari_tanpa_gangguan: 165, hari_gangguan: 15, real_2024_tahun: 72, sisa_yoy_2024: 8, target_2025_tahun: 85, sisa_target_2025: 5,
  },
  { 
     number:'A',up3: 'LABUAN', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'B',up3: 'MALINGPING', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'C',up3: 'PANDEGLANG', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'D',up3: 'RANGKAS BITUNG', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'2',up3: 'BANTEN UTARA', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'A',up3: 'ANYER', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'B',up3: 'CIKANDE', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'C',up3: 'CILEGON', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'D',up3: 'PRIMA KRAKATAU', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'E',up3: 'SERANG', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'3',up3: 'CIKOKOL', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'4',up3: 'CIKUPA', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'5',up3: 'SERPONG', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'6',up3: 'TELUK NAGA', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  {
    number:'7',up3: 'UID BANTEN', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2,
    tgl_17: 17, kom_bulan: 10, vs_2024_bulan: 0.67, real_2024_bulan: 8, target_2025_bulan: 12,
    kom_tahun: 70, kali_gangguan_100kms: 2.5, vs_2024_tahun: 0.8, hari_tanpa_gangguan: 170, hari_gangguan: 10, real_2024_tahun: 65, sisa_yoy_2024: 5, target_2025_tahun: 75, sisa_target_2025: 10,
  },
  
];


  const [searchDate, setSearchDate] = useState<string>(moment().format('YYYY'));
  const [filterDate, setFilterDate] = useState<string>(moment().format('YYYY'));
  const [filteredData, setFilteredData] = useState<any[]>([]);

  // Data awal
  useEffect(() => {
    setFilteredData(DUMMY_DATA);
  }, []);

  // Filter berdasarkan tahun dari tanggal yang dipilih
  useEffect(() => {
    if (filterDate) {
      const selectedYear = moment(filterDate).year();
      const filtered = DUMMY_DATA.filter(item => item.tahun === selectedYear);
      setFilteredData(filtered);
    }
  }, [filterDate]);

  const handleFilter = () => {
    setFilterDate(searchDate); // Terapkan filter dari input
    console.log('Filter diterapkan dengan tanggal:', searchDate); // Menampilkan nilai filter yang diterapkan
    console.log('Data setelah difilter:', filteredData); // Menampilkan data yang difilter
  };

  const pathexcel = `/static/file/RekapData/lap_ggn2024-11-26.xlsx`;

  return (
    <>
     <Form className="d-flex align-items-center mb-3">
                <Col md={2} className="mb-0 mt-0">
                  <Form.Group controlId="filterDate" className="me-3">
                    <Form.Label>Filter Tahun</Form.Label>
                    <Form.Control
                      type="year"
                      placeholder="YYYY"
                      value={searchDate}
                      onChange={(e) => setSearchDate(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Button
                  variant="primary"
                  className="mt-auto ms-2"
                  onClick={handleFilter}>
                  Filter
                </Button>
              </Form>
              <br />
    <br />
      <Row>
        
               <Tabs defaultActiveKey="rekap1" id="rekap-tabs" className="mb-3">
                {/* Tab 1 */}
                <Tab eventKey="rekap1" title="FGTM ALL ZONE">
               
       
          <Card className='card-widget position-static'>
            <Card.Body>

              <hr />
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && ( */}
            <Card.Body>
              {/* {tabActive == "beban_perjam" && */}
              <DynamicBebanAreaTableStaticGangguan
                // pathService={API_PATH().opsisdis.gangguan_penyulang.daftar_penyulang_padam}
                pathService={null} // Tidak lagi memanggil API
                dataDummy={filteredData} // Kirim data dummy
                // data={DUMMY_DATA} // Kirim dummy data ke komponen
                columnsConfig={GANGGUAN_PENYULANG_HARIAN_JQX()}
                // primaryKey={tabActiveConf.primaryKey}
                tabActive={'beban_perjam'}
                dummyExcelFile={pathexcel}
                label="beban_uid" />
              {/* } */}
            </Card.Body>
            {/* )} */}
 <br />
    <br />
    <KinerjaScadaPage />
          </Card>
      
</Tab>
<Tab eventKey="rekap2" title="FGTM ZONA 2">
       
          <Card className='card-widget position-static'>
            <Card.Body>

             

              <hr />
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && ( */}
            <Card.Body>
              {/* {tabActive == "beban_perjam" && */}
              <DynamicBebanAreaTableStaticGangguan
                // pathService={API_PATH().opsisdis.gangguan_penyulang.daftar_penyulang_padam}
                pathService={null} // Tidak lagi memanggil API
                dataDummy={filteredData} // Kirim data dummy
                // data={DUMMY_DATA} // Kirim dummy data ke komponen
                columnsConfig={GANGGUAN_PENYULANG_HARIAN_JQX()}
                // primaryKey={tabActiveConf.primaryKey}
                tabActive={'beban_perjam'}
                dummyExcelFile={pathexcel}
                label="beban_uid" />
              {/* } */}
            </Card.Body>
            {/* )} */}
 <br />
    <br />
    <KinerjaScadaPageZon2 />
          </Card>
       
        </Tab>
        </Tabs>
      </Row>
    </>
  )
}
