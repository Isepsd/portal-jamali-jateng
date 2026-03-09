import React, { useState, useEffect } from 'react';

/** COMPONENTS */
import TableDataForDummy from '@app/modules/Table/TableDataForDummy';
import TableDataListAction from '@app/modules/Table/TableDataListAction';

/** SERVICE */
import moment from 'moment';
import CardWidget from '@app/components/Card/CardWidget';
moment.locale('id');
import Filter from './Filter';
import KinerjaScadaPage from './KinerjaScadaPage'
import KinerjaScadaPageZon2 from './KinerjaScadaPageZon2'
import { Tab, Tabs } from 'react-bootstrap';
export default function LapTrafoGiLaporanBulanPageDummy() {
  /** DATA RESP */
  const [dataRows, setDataRows] = useState<any>([]);
  const [columns, setColumns] = useState<any>([]);
  const [dataColumns, setDataColumns] = useState<any>([]);

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = async () => {
    const path: any = 'https://example.com/dummy/path'; // Path for API or dummy data

    if (path === 'https://example.com/dummy/path') {
      // Data dummy
     
    } else {
      // If not dummy path, make API request
      const params: any = { page: 1, limit: 10, keyword: '' };

      // Create query string from params
      const queryParams = new URLSearchParams(params).toString();
      const fullPath = `${path}?${queryParams}`;

      // Fetch data from API
      const req: any = await fetch(fullPath, { method: 'GET' });
      const data: any = await req.json();

      // Set the data
      setDataRows(data.results || []);
    }
  };

 useEffect(() => {
  const dummyData = [
    { up3: 'BANTEN SELATAN', tahun: 2025, jml_pny: 5, pjg_pny: 120.5, jan: 1, feb: 2, mar: 1, apr: 3, mei: 2, jun: 1, jul: 2, agt: 1, sep: 2, okt: 1, nov: 3, des: 2 },
    { up3: 'LABUAN', tahun: 2025, jml_pny: 3, pjg_pny: 85.3, jan: 0, feb: 1, mar: 2, apr: 1, mei: 1, jun: 0, jul: 2, agt: 0, sep: 1, okt: 1, nov: 1, des: 2 },
    { up3: 'MALINGPING', tahun: 2025, jml_pny: 4, pjg_pny: 90.2, jan: 1, feb: 1, mar: 0, apr: 1, mei: 1, jun: 1, jul: 0, agt: 2, sep: 1, okt: 1, nov: 1, des: 0 },
    { up3: 'PANDEGLANG', tahun: 2025, jml_pny: 6, pjg_pny: 100.5, jan: 2, feb: 2, mar: 1, apr: 0, mei: 2, jun: 1, jul: 2, agt: 1, sep: 2, okt: 2, nov: 1, des: 2 },
    { up3: 'RANGKASBITUNG', tahun: 2025, jml_pny: 7, pjg_pny: 110.1, jan: 1, feb: 1, mar: 1, apr: 2, mei: 1, jun: 1, jul: 1, agt: 2, sep: 2, okt: 1, nov: 1, des: 1 },

    { up3: 'BANTEN UTARA', tahun: 2025, jml_pny: 4, pjg_pny: 115.6, jan: 1, feb: 0, mar: 2, apr: 1, mei: 1, jun: 1, jul: 1, agt: 1, sep: 2, okt: 1, nov: 1, des: 0 },
    { up3: 'ANYER', tahun: 2025, jml_pny: 3, pjg_pny: 80.4, jan: 0, feb: 1, mar: 1, apr: 0, mei: 1, jun: 0, jul: 1, agt: 0, sep: 0, okt: 1, nov: 1, des: 1 },
    { up3: 'CIKANDE', tahun: 2025, jml_pny: 2, pjg_pny: 70.2, jan: 1, feb: 0, mar: 0, apr: 1, mei: 0, jun: 1, jul: 0, agt: 1, sep: 1, okt: 0, nov: 1, des: 0 },
    { up3: 'CILEGON', tahun: 2025, jml_pny: 6, pjg_pny: 125.8, jan: 2, feb: 2, mar: 1, apr: 2, mei: 2, jun: 1, jul: 2, agt: 1, sep: 2, okt: 2, nov: 2, des: 2 },
    { up3: 'PRIMA KRAKATAU', tahun: 2025, jml_pny: 5, pjg_pny: 95.0, jan: 0, feb: 1, mar: 1, apr: 1, mei: 1, jun: 0, jul: 1, agt: 1, sep: 1, okt: 1, nov: 0, des: 1 },
    { up3: 'SERANG', tahun: 2025, jml_pny: 10, pjg_pny: 140.0, jan: 2, feb: 3, mar: 1, apr: 2, mei: 3, jun: 2, jul: 2, agt: 3, sep: 2, okt: 2, nov: 3, des: 2 },

    { up3: 'CIKOKOL', tahun: 2025, jml_pny: 4, pjg_pny: 100.4, jan: 1, feb: 0, mar: 1, apr: 0, mei: 1, jun: 1, jul: 1, agt: 1, sep: 1, okt: 1, nov: 1, des: 1 },
    { up3: 'CIKUPA', tahun: 2025, jml_pny: 3, pjg_pny: 85.0, jan: 0, feb: 1, mar: 0, apr: 1, mei: 0, jun: 1, jul: 0, agt: 1, sep: 0, okt: 1, nov: 0, des: 1 },
    { up3: 'SERPONG', tahun: 2025, jml_pny: 8, pjg_pny: 200.1, jan: 2, feb: 2, mar: 1, apr: 2, mei: 2, jun: 2, jul: 1, agt: 2, sep: 1, okt: 2, nov: 2, des: 2 },
    { up3: 'TELUK NAGA', tahun: 2025, jml_pny: 6, pjg_pny: 130.7, jan: 1, feb: 1, mar: 1, apr: 1, mei: 1, jun: 1, jul: 1, agt: 1, sep: 1, okt: 1, nov: 1, des: 1 },

    { up3: 'UID BANTEN', tahun: 2025, jml_pny: 30, pjg_pny: 350.0, jan: 4, feb: 4, mar: 3, apr: 3, mei: 4, jun: 4, jul: 3, agt: 4, sep: 3, okt: 4, nov: 4, des: 3 },
  ];

  const columns: any = [
    { Header: 'UP3', accessor: 'up3', minWidth: '200px', show: true },
    { Header: 'TAHUN', accessor: 'tahun', minWidth: '60px', show: true },
    { Header: 'JML PNY', accessor: 'jml_pny', minWidth: '50px', show: true },
    { Header: 'PJG PNY (KMS)', accessor: 'pjg_pny', minWidth: '60px', show: true },
    { Header: 'JAN', accessor: 'jan', minWidth: '20px', show: true },
    { Header: 'FEB', accessor: 'feb', minWidth: '20px', show: true },
    { Header: 'MAR', accessor: 'mar', minWidth: '20px', show: true },
    { Header: 'APR', accessor: 'apr', minWidth: '20px', show: true },
    { Header: 'MEI', accessor: 'mei', minWidth: '20px', show: true },
    { Header: 'JUN', accessor: 'jun', minWidth: '20px', show: true },
    { Header: 'JUL', accessor: 'jul', minWidth: '20px', show: true },
    { Header: 'AGT', accessor: 'agt', minWidth: '20px', show: true },
    { Header: 'SEP', accessor: 'sep', minWidth: '20px', show: true },
    { Header: 'OKT', accessor: 'okt', minWidth: '20px', show: true },
    { Header: 'NOV', accessor: 'nov', minWidth: '20px', show: true },
    { Header: 'DES', accessor: 'des', minWidth: '20px', show: true },

    {
      Header: `JUNI ${new Date().getFullYear()}`,show:true, // 👈 otomatis ambil tahun sekarang
      columns: [
        { Header: 'TGL 17', accessor: 'tgl_17', minWidth: '20px' },
        { Header: 'KOM BULAN', accessor: 'kom_bulan', minWidth: '20px' },
        { Header: 'VS 2024 (%)', accessor: 'vs_2024_bulan', minWidth: '100px', Cell: ({ value }: any) => `${value}%` },
        { Header: 'REAL 2024', accessor: 'real_2024_bulan', minWidth: '100px' },
        { Header: 'TARGET 2025', accessor: 'target_2025_bulan', minWidth: '120px' },
      ],
    },
    {
      Header: `TAHUN 2025 (${new Date().getFullYear()})`,show:true,
      columns: [
        { Header: 'KOM TAHUN', accessor: 'kom_tahun', minWidth: '100px' },
        { Header: 'KALI GGN / 100 KMS', accessor: 'kali_gangguan_100kms', minWidth: '150px' },
        { Header: 'VS 2024 (%)', accessor: 'vs_2024_tahun', minWidth: '100px', Cell: ({ value }: any) => `${value}%` },
        { Header: 'HARI TANPA GGN', accessor: 'hari_tanpa_gangguan', minWidth: '130px' },
        { Header: 'HARI GGN', accessor: 'hari_gangguan', minWidth: '100px' },
        { Header: 'REAL 2024', accessor: 'real_2024_tahun', minWidth: '100px' },
        { Header: 'SISA YOY 2024', accessor: 'sisa_yoy_2024', minWidth: '120px' },
        { Header: 'TARGET 2025', accessor: 'target_2025_tahun', minWidth: '120px' },
        { Header: 'SISA TARGET 2025', accessor: 'sisa_target_2025', minWidth: '150px' },
      ],
    },
  ];

  setDataRows(dummyData.map(row => ({
    ...row,
    tgl_17: 17,
    kom_bulan: 12,
    vs_2024_bulan: 75,
    real_2024_bulan: 10,
    target_2025_bulan: 14,

    kom_tahun: 88,
    kali_gangguan_100kms: 3.5,
    vs_2024_tahun: 80,
    hari_tanpa_gangguan: 170,
    hari_gangguan: 15,
    real_2024_tahun: 70,
    sisa_yoy_2024: 18,
    target_2025_tahun: 88,
    sisa_target_2025: 20,
  })));

  setColumns(columns);
}, []);

  
  

  /** COLUMN SHOW HIDE EVENT HANDLE */
  useEffect(() => {
    const cols = columns?.filter(({ show }: any) => show === true);
    setDataColumns(cols);
  }, [columns]);

  return (
    <>
      <CardWidget title="Filter">
        <br />
        <Filter />
      </CardWidget>
      <br />
   <Tabs defaultActiveKey="rekap1" id="rekap-tabs" className="mb-3">
  {/* Tab 1 */}
  <Tab eventKey="rekap1" title="FGTM ALL ZONE">
    <TableDataListAction
      add={false}
      columns={columns}
      setColumns={setColumns}
      title="Opsisdis - Rekap Data Gangguan"
    />

    <TableDataForDummy
      columnsConfig={dataColumns}
      respDataApi={handleRespDataApi}
      rowData={dataRows}
      path="https://example.com/dummy/path"
      primaryKey={'area'}
      deleteConfirmation
    />

    <br />
    <br />
    <KinerjaScadaPage />
  </Tab>

  {/* Tab 2 */}
  <Tab eventKey="rekap2" title="FGTM ZONA 2">
    <TableDataListAction
      add={false}
      columns={columns}
      setColumns={setColumns}
      title="Opsisdis - Rekap Data Gangguan"
    />

    <TableDataForDummy
      columnsConfig={dataColumns}
      respDataApi={handleRespDataApi}
      rowData={dataRows}
      path="https://example.com/dummy/path"
      primaryKey={'area'}
      deleteConfirmation
    />

    <br />
    <br />
    <KinerjaScadaPageZon2 />
  </Tab>
</Tabs>

    </>
  );
}
