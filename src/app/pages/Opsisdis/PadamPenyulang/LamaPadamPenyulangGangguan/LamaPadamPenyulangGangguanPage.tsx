import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form } from 'react-bootstrap';
import { head } from 'lodash';

/** HELPER */

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/PadamPenyulang/DynamicBebanAreaTable';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import SubSistemFilter from './SubSistemFilter';
/** CONFIG */
// import {
//   BEBAN_PEMBANGKIT_PERJAM_COLUMN, BEBAN_PEMBANGKIT_HARIAN_COLUMN, BEBAN_PEMBANGKIT_BULANAN_COLUMN, BEBAN_PEMBANGKIT_TAHUNAN_COLUMN,
//   // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
// } from '@app/configs/react-table/opsisdis/laporan-beban.column.config';

import {
  LAMA_PADAM_PENYULANG_GANGGUAN_COLUMN
  // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { useSelector } from 'react-redux';
// import ChartlaporanBeban from './ChartNyobaPadamPenyulang';
import ChartlaporanBeban from './ChartStaticPadamPenyulang';
import moment from 'moment'; // Import moment
// import { BEBAN_PEMBANGKIT_BULAN_COLUMN_JQWidget, BEBAN_PEMBANGKIT_HARIAN_COLUMN_JQWidget, BEBAN_PEMBANGKIT_PERJAM_COLUMN_JQWIDGET, BEBAN_PEMBANGKIT_TAHUN_COLUMN_JQWidget } from '@app/configs/jqwidget/laporan-beban-pembangkit';
import { LAMA_PADAM_PENYULANG_GANGGUAN_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';
// import { GROUP_DAYA_AKTIF_JQWidget } from '@app/configs/jqwidget/_more-jqwidget.column.config';
// import TableDataPagination from '@app/modules/Table/TableDataPagination';
// import { useSelector } from 'react-redux';
// import qs from "query-string";

const tabOptions = [
  { label: 'Lama Padam Penyulang / Gangguan', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.padam_penyulang.lama_padam_penyulang_gangguan, column: LAMA_PADAM_PENYULANG_GANGGUAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.pembangkit.harian, column: BEBAN_PEMBANGKIT_HARIAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Total Gangguan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.pembangkit.bulanan, column: BEBAN_PEMBANGKIT_BULANAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Total Gangguan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.pembangkit.tahunan, column: TOTAL_GANGGUAN_PER_BULAN_COLUMN(), primaryKey: 'id' },
]



// const customFilter = [{
//   search: "__ref_lokasi_unit_pembangkit",
//   field: "id_ref_lokasi_unit_pembangkit",
// }, {
//   search: "__ref_lokasi_pembangkit",
//   field: "id_ref_lokasi_pembangkit",
// }]

// type Props = {
//   optionCurrentUser?: any;
// };

// export default function LamaPadamPenyulangGangguanPage({ optionCurrentUser }: Props) {
export default function LamaPadamPenyulangGangguanPage() {
  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])
  // const { activeFilters } = useSelector(
  //   (state: any) => state.ui
  // );
  // const queryParams = qs.parse(location.search);

  // const { currentUser } = useSelector((state: any) => state.auth);


  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
  }, [tabActive])

  
  const DUMMY_DATA = [
    // { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2024-11-17',nama_up3:'SERPONG',tgl_nyala_gangguan:'2024-11-17 12:12:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 10:12:00',lama_padam:'120'},
    // { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2024-11-17',nama_up3:'SERPONG',tgl_nyala_gangguan:'2024-11-17 13:10:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 12:10:00',lama_padam:'60'},
    // { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2024-11-17' ,jumlah_kali_trip:'2',nama_up3:'SERPONG',tgl_nyala_gangguan:'2024-11-17 14:14:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 14:00:00',lama_padam:'10'},
    
    //2025
    { id: 4,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2025-01-07',nama_up3:'SERPONG',tgl_nyala_gangguan:'2025-01-07 12:12:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 10:12:00',lama_padam:'120'},
    { id: 5,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2025-01-07',nama_up3:'SERPONG',tgl_nyala_gangguan:'2025-01-07 13:10:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 12:10:00',lama_padam:'60'},
    { id: 6,number: 3, nama_penyulang:'BILEO',tgl_padam:'2025-01-07' ,jumlah_kali_trip:'2',nama_up3:'SERPONG',tgl_nyala_gangguan:'2025-01-07 14:14:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 14:00:00',lama_padam:'10'},
  ];

  const [filterStartDate, setFilterStartDate] = useState<string>("");
  const [filterEndDate, setFilterEndDate] = useState<string>("");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  
  // const startDate = moment(filterStartDate).format('YYYY-MM-DD');
  // const endDate = moment(filterEndDate).format('YYYY-MM-DD');
  console.log('Filter datanya: ',filteredData);
  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);
  useEffect(() => {
    // Set default tanggal hari ini untuk filter start dan end date
    const today = moment().format('YYYY-MM-DD');
    const yesterday = moment().subtract(30, 'day').format('YYYY-MM-DD');
    setFilterStartDate(yesterday);
    setFilterEndDate(today);
  }, []);
  useEffect(() => {
    if (filterStartDate && filterEndDate) {
      const startDate = moment(filterStartDate).format('YYYY-MM-DD');
      const endDate = moment(filterEndDate).format('YYYY-MM-DD');
      const filtered = DUMMY_DATA.filter((item) => {
        const tglPadam = moment(item.tgl_padam, 'YYYY-MM-DD');
        return tglPadam.isBetween(startDate, endDate, null, '[]');
      });
      setFilteredData(filtered);
    }
  }, [filterStartDate, filterEndDate]);

  /** MAP DATA FROM API RESPONSE */
  // const dummyData = [
  //     { month: "Januari 2024", year: "2024", gangguan: "0", number: 1 },
  //     { month: "Februari 2024", year: "2024", gangguan: "0", number: 2 },
  //     { month: "Maret 2024", year: "2024", gangguan: "0", number: 3 },
  //     { month: "April 2024", year: "2024", gangguan: "0", number: 4 },
  //     { month: "Mei 2024", year: "2024", gangguan: "0", number: 5 },
  //     { month: "Juni 2024", year: "2024", gangguan: "0", number: 6 },
  //     { month: "Juli 2024", year: "2024", gangguan: "0", number: 7 },
  //     { month: "Agustus 2024", year: "2024", gangguan: "0", number: 8 },
  //     { month: "September 2024", year: "2024", gangguan: "0", number: 9 },
  //     { month: "Oktober 2024", year: "2024", gangguan: "0", number: 10 },
  //     { month: "November 2024", year: "2024", gangguan: "0", number: 11 },
  //     { month: "Desember 2024", year: "2024", gangguan: "0", number: 12 },

  //   ];

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_lama_padam_penyulang.xlsx`;

  return (
    <>

      <Row>
        <Col md={12} className='mb-4 mt-4 position-static'>
          <Card className='card-widget position-static'>
            <Card.Body>
              <Tabs defaultActiveKey="1" activeKey={tabActive} onSelect={(k: any) => setTabActive(k)} className="mb-3 tab-sm">
                {
                  tabOptions.map((tab: any) => (
                    <Tab key={tab.value} eventKey={tab.value} title={tab.label} />
                  ))
                }
              </Tabs>
              <div className='px-2 mt-2'>
                {/* <SubSistemFilter tabActive={tabActive} isUnitPembangkit={true} isPembangkit={true} configFilter={["id_ref_lokasi_unit_pembangkit"]} /> */}
                {/* <SubSistemFilter tabActive={tabActive} configFilter={["id_ref_lokasi_gi"]} /> */}
                
                {/* <SubSistemFilter tabActive={tabActive} optionCurrentUser={currentUser} optionJenisLayanan={false} isRegional={true} isUID={true} isUP2D={true} configFilter={[]} /> */}
                <Form className="d-flex align-items-center mb-3">
                <Form.Group controlId="filterStartDate" className="me-2">
                  <Form.Label>Tanggal Mulai</Form.Label>
                  <Form.Control
                    type="date"
                    value={filterStartDate}
                    onChange={(e) => setFilterStartDate(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId="filterEndDate" className="me-2">
                  <Form.Label>Tanggal Akhir</Form.Label>
                  <Form.Control
                    type="date"
                    value={filterEndDate}
                    onChange={(e) => setFilterEndDate(e.target.value)}
                  />
                </Form.Group>
              </Form>
              </div>
              <hr />
              {/* {activeFilters?.filters?.id_pengelola && ( */}
              {/* {Object.keys(queryParams).length > 0 && ( */}
                <ChartlaporanBeban
                  tabActive={tabActive}
                  path={tabActiveConf.pathService}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                  selectedStartDate={filterStartDate}
                  selectedEndDate={filterEndDate}
                />
              {/* )} */}
              {/* // } */}
            </Card.Body>
            {/* {activeFilters?.filters?.id_ref_lokasi_unit_pembangkit && ( */}
            {/* {activeFilters?.filters?.id_pengelola && ( */}
            {/* {Object.keys(queryParams).length > 0 && ( */}

              <Card.Body>
                {/* {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.pembangkit.jam} columnsConfig={TOTAL_LAMA_PADAM_GANGGUAN_COLUMN_JQWidget()} primaryKey={tabActiveConf.primaryKey} configParams={customFilter} tabActive={'beban_perjam'} label="laporan beban pembangkit" columnsGroupConfig={null} />
                } */}
                {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.padam_penyulang.lama_padam_penyulang_gangguan} 
                  pathService={null}
                  dataDummy={filteredData}
                  columnsConfig={LAMA_PADAM_PENYULANG_GANGGUAN_COLUMN_JQWidget()} 
                  primaryKey={tabActiveConf.primaryKey} 
                  tabActive={'beban_perjam'} 
                  label="laporan beban pembangkit" 
                  columnsGroupConfig={null}
                  dummyExcelFile={pathecel}
                  // filterParams={{
                  //   id_pusat:
                  //     optionCurrentUser?.level == "PUSAT"
                  //       ? optionCurrentUser?.id_unit_lokasi
                  //       : queryParams?.__pusat,
                  //   id_regional:
                  //     optionCurrentUser?.level == "REGIONAL"
                  //       ? optionCurrentUser?.id_unit_lokasi
                  //       : queryParams?.__regional,
                  //   id_pemilik:
                  //     optionCurrentUser?.level == "UNIT_INDUK"
                  //       ? optionCurrentUser?.id_unit_lokasi
                  //       : queryParams?.__pemilik,
                  //   id_pengelola:
                  //     optionCurrentUser?.level == "UP2D" ||
                  //       optionCurrentUser?.level == "UP3"
                  //       ? optionCurrentUser?.id_unit_lokasi
                  //       : queryParams?.__pengelola,
                  //   id_sub_pengelola:
                  //     optionCurrentUser?.level == "ULP"
                  //       ? optionCurrentUser?.id_unit_lokasi
                  //       : queryParams?.__subpengelola,
                  // }}
                  />
                }
                {/* {tabActive == "beban_harian" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.pembangkit.harian} columnsConfig={BEBAN_PEMBANGKIT_HARIAN_COLUMN_JQWidget()} primaryKey={tabActiveConf.primaryKey} configParams={customFilter} tabActive={'beban_harian'} label="laporan beban pembangkit" columnsGroupConfig={GROUP_DAYA_AKTIF_JQWidget("Hari")} />
                }
                {tabActive == "puncak_bulanan" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.pembangkit.bulanan} columnsConfig={BEBAN_PEMBANGKIT_BULAN_COLUMN_JQWidget()} primaryKey={tabActiveConf.primaryKey} configParams={customFilter} tabActive={'puncak_bulanan'} label="laporan beban pembangkit" columnsGroupConfig={GROUP_DAYA_AKTIF_JQWidget("Bulan")} />
                } */}
                {/* {tabActive == "puncak_tahunan" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.pembangkit.tahunan} columnsConfig={TOTAL_LAMA_PADAM_GANGGUAN_COLUMN_JQWidget()} primaryKey={tabActiveConf.primaryKey} tabActive={'puncak_tahunan'} label="laporan beban pembangkit" columnsGroupConfig={GROUP_DAYA_AKTIF_JQWidget("Tahun")} />
                } */}
                {/* {tabActive == "puncak_tahunan" &&
                  <DynamicBebanAreaTable data={dummyData} />
                } */}


                {/* <DynamicBebanAreaTable pathService={tabActiveConf.pathService} columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey}
                  configParams={customFilter} tabActive={tabActive}
                /> */}
              </Card.Body>
            {/* )} */}
            {/* )} */}
          </Card>
        </Col>

      </Row>
    </>
  )
}
