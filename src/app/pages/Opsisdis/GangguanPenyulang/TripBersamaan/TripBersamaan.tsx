import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form,Button } from 'react-bootstrap';
import { head } from 'lodash';
// import qs from 'query-string';
import { exportingData } from '@app/store/reducers/app';
// import { useDispatch, useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import Filter from '@app/modules/opsisdis/PadamPenyulang/Filter';
// import SubSistemFilter from './SubSistemFilter';

/** CONFIG */
// import {
//   BEBAN_UID_BULANAN_COLUMN, BEBAN_UID_HARIAN_COLUMN, BEBAN_UID_PERJAM_COLUMN, BEBAN_UID_TAHUNAN_COLUMN,
// } from '@app/configs/react-table/opsisdis/laporan-beban.column.config';
import {
  TRIP_BERSAMAAN_COLUMN
  // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';
import { TRIP_BERSAMAAN_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

// import ChartlaporanBeban from '@app/modules/opsisdis/ChartPadamPenyulang/ChartlaporanBeban';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment
// import { useSelector } from 'react-redux';
// import TableDataPagination from '@app/modules/Table/TableDataPagination';

const tabOptions = [
  { label: 'Trip Bersamaan', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.gangguan_penyulang.trip_bersamaan, column: TRIP_BERSAMAAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.harian, column: BEBAN_UID_HARIAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Kali Trip Per Penyulang Per Tanggal', value: 'beban_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.bulanan, column: KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Tahunan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.tahunan, column: BEBAN_UID_TAHUNAN_COLUMN(), primaryKey: 'id' },
]
export default function TripBersamaan() {
  // const queryParams = qs.parse(location.search);
  const dispatch = useDispatch();

  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])
  // const { activeFilters } = useSelector(
  //   (state: any) => state.ui
  // );
  // const { currentUser } = useSelector((state: any) => state.auth);

  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
    dispatch(exportingData(null));
  }, [tabActive])

  const DUMMY_DATA = [
    { id: 1, gi: 'ALAM SUTERA', number: 1, lamaPadam: 120,trafo:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'',jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA'},
    { id: 2, gi: 'ALAM SUTERA', number: 2, lamaPadam: 90,trafo:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'',jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA'},
    { id: 3, gi: 'ALAM SUTERA', number: 3, lamaPadam: 150,trafo:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' ,jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA'},
  ];

  const [filterStartDate, setFilterStartDate] = useState<string>("");
  const [filterEndDate, setFilterEndDate] = useState<string>("");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  
  const startDate = moment(filterStartDate).format('YYYY-MM-DD');
  const endDate = moment(filterEndDate).format('YYYY-MM-DD');
  console.log('Filter datanya: ',filteredData);
  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);
  useEffect(() => {
    // Set default tanggal hari ini untuk filter start dan end date
    const today = moment().format('YYYY-MM-DD');
    const yesterday = moment().subtract(1, 'day').format('YYYY-MM-DD');
    setFilterStartDate(yesterday);
    setFilterEndDate(today);
  }, []);
  

  const handleFilter = () => {
    if (!filterStartDate || !filterEndDate) {
      alert("Mohon isi tanggal mulai dan akhir.");
      return;
    }
    
    // const startDate = new Date(filterStartDate);
    // const endDate = new Date(filterEndDate);
  
    // const filtered = DUMMY_DATA.filter((item) => {
    //   const tglPadam = new Date(item.tgl_ggn);
    //   return tglPadam >= startDate && tglPadam <= endDate;

     // Convert startDate and endDate to moment objects
    //  const startDate = moment(filterStartDate, 'YYYY-MM-DD');
    //  const endDate = moment(filterEndDate, 'YYYY-MM-DD');
 
     // Filter data based on date range
     const filtered = DUMMY_DATA.filter((item) => {
       const tglPadam = moment(item.tgl_ggn, 'YYYY-MM-DD'); // Convert item.tgl_ggn to moment
       return tglPadam.isBetween(startDate, endDate, null, '[]'); // Using moment's isBetween method
     
    });
  
    setFilteredData(filtered);
    console.log("Filtered Data:", filtered);
  };

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_gp_trip_bersamaan.xlsx`;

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
              <div>
                {/* <Filter
                  tabActive={tabActive}
                  optionCurrentUser={currentUser}
                  optionJenisLayanan={false}
                  isUID={true}
                  // isOperator={true}
                  // isSatuan={true}
                  // isNilai={true}
                  isUP2D={true}
                  // isBebanPuncak={tabActive != 'beban_perjam'}
                  // isJumlah={true}
                  configFilter={["id_pengelola"]}
                /> */}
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
                <Button variant="primary" onClick={handleFilter}>
                  Filter
                </Button>
              </Form>
              </div>
              <hr />
              {/* <ChartlaporanBeban
                  tabActive={tabActive}
                  path={tabActiveConf.pathService}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                /> */}
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && (
              // {activeFilters?.filters?.id_pengelola && (    */}
              <Card.Body>
                {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.gangguan_penyulang.trip_bersamaan}
                  pathService={null} // Tidak lagi memanggil API
                  dataDummy={filteredData} // Kirim data dummy  
                  columnsConfig={TRIP_BERSAMAAN_COLUMN_JQWidget()} 
                    primaryKey={tabActiveConf.primaryKey} 
                    tabActive={'beban_perjam'} 
                    dummyExcelFile={pathecel}
                    label="beban_uid" />
                }
              </Card.Body>
            {/* )} */}

          </Card>
        </Col>
      </Row>
    </>
  )
}
