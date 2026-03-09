import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form } from 'react-bootstrap';
import { head } from 'lodash';
// import qs from 'query-string';
import { exportingData } from '@app/store/reducers/app';
// import { useDispatch, useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
// import SubSistemFilter from './SubSistemFilter';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

/** CONFIG */
import {
  KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';
import { KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

// import ChartlaporanBeban from '@app/modules/opsisdis/ChartPadamPenyulang/ChartlaporanBeban';
// import ChartlaporanBeban from './ChartNyobaPadamPenyulang';
import ChartlaporanBeban from './ChartStaticPadamPenyulang';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment
// import { useForm } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import * as Yup from 'yup';

const tabOptions = [
  { label: 'Kali Trip Per Penyulang Per Tanggal', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.gangguan_penyulang.kali_trip_per_penyulang_per_tanggal, column: KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN(), primaryKey: 'id' },
]
export default function KaliTripPerPenyulangPerTanggal() {
  const dispatch = useDispatch();

  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])
  // const { currentUser } = useSelector((state: any) => state.auth);
  // const queryParams = qs.parse(location.search);

  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
    dispatch(exportingData(null));
  }, [tabActive])

  const DUMMY_DATA = [
    // { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2024-11-17'},
    // { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2024-11-17'},
    // { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2024-11-17' ,jumlah_kali_trip:'2'},

    //2025
    { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2025-01-07'},
    { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2025-01-07'},
    { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2025-01-07' ,jumlah_kali_trip:'2'},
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
  

  // const handleFilter = () => {
  //   if (!filterStartDate || !filterEndDate) {
  //     alert("Mohon isi tanggal mulai dan akhir.");
  //     return;
  //   }
 
  //    // Filter data based on date range
  //    const filtered = DUMMY_DATA.filter((item) => {
  //      const tglPadam = moment(item.tgl_padam, 'YYYY-MM-DD'); // Convert item.tgl_padam to moment
  //      return tglPadam.isBetween(startDate, endDate, null, '[]'); // Using moment's isBetween method
     
  //   });
  
  //   setFilteredData(filtered);
  //   console.log("Filtered Data:", filtered);
  // };
  useEffect(() => {
    if (filterStartDate && filterEndDate) {
      // Filter data langsung ketika tanggal mulai atau akhir berubah
      // const startDate = moment(filterStartDate, 'YYYY-MM-DD');
      // const endDate = moment(filterEndDate, 'YYYY-MM-DD');
      const startDate = moment(filterStartDate).format('YYYY-MM-DD');
      const endDate = moment(filterEndDate).format('YYYY-MM-DD');
      const filtered = DUMMY_DATA.filter((item) => {
        const tglPadam = moment(item.tgl_padam, 'YYYY-MM-DD');
        return tglPadam.isBetween(startDate, endDate, null, '[]');
      });
      setFilteredData(filtered);
    }
  }, [filterStartDate, filterEndDate]);

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_gp_kali_trip_tanggal.xlsx`;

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
                isJumlah={true}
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
                {/* <Button variant="primary" onClick={handleFilter}>
                  Filter
                </Button> */}
              </Form>
              </div>
              <hr />
              {/* {(Object.keys(queryParams).length > 0) && (
                // {activeFilters?.filters?.id_pengelola && (   */}
                <ChartlaporanBeban
                  tabActive={tabActive}
                  path={tabActiveConf.pathService}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                  selectedStartDate={filterStartDate}
                  selectedEndDate={filterEndDate}
                />
              {/* )} */}
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && (
              // {activeFilters?.filters?.id_pengelola && (   */}
              <Card.Body>
                {/* {tabActive == "beban_perjam" && */}
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.gangguan_penyulang.kali_trip_per_penyulang_per_tanggal}
                  pathService={null}  
                  columnsConfig={KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN_JQWidget()}
                  dataDummy={filteredData} // Kirim data dummy 
                    primaryKey={tabActiveConf.primaryKey} 
                    tabActive={'beban_perjam'} 
                    dummyExcelFile={pathecel}
                    label="beban_uid" />
                {/* } */}
              </Card.Body>
            {/* )} */}

          </Card>
        </Col>
      </Row>
    </>
  )
}
