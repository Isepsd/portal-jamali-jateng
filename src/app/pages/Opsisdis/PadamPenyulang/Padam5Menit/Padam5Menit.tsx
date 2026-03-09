import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form } from 'react-bootstrap';
import { head } from 'lodash';
// import qs from 'query-string';
import { exportingData } from '@app/store/reducers/app';
import { useDispatch } from 'react-redux';

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import Filter from './SubSistemFilter';

/** CONFIG */
// import {
//   BEBAN_UID_BULANAN_COLUMN, BEBAN_UID_HARIAN_COLUMN, BEBAN_UID_PERJAM_COLUMN, BEBAN_UID_TAHUNAN_COLUMN,
// } from '@app/configs/react-table/opsisdis/laporan-beban.column.config';
import {
  PADAM_5_MENIT_COLUMN
  // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';

import { PADAM_5_MENIT_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

// import ChartlaporanBeban from './ChartNyobaPadamPenyulang';
import ChartlaporanBeban from './ChartStaticPadamPenyulang';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment
// import { useSelector } from 'react-redux';
// import TableDataPagination from '@app/modules/Table/TableDataPagination';

const tabOptions = [
  { label: 'Padam 5 Menit', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.padam_penyulang.padam_5_menit, column: PADAM_5_MENIT_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.harian, column: BEBAN_UID_HARIAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Bulanan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.bulanan, column: BEBAN_UID_BULANAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Tahunan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.tahunan, column: BEBAN_UID_TAHUNAN_COLUMN(), primaryKey: 'id' },
]

// type Props = {
//   optionCurrentUser?: any;
// };

export default function Padam5MenitPage() {
  // export default function Padam5MenitPage({ optionCurrentUser }: Props) {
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
    // { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2024-11-17',nama_up3:'SERPONG',jam_nyala:'2024-11-17 12:12:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 10:12:00'},
    // { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2024-11-17',nama_up3:'SERPONG',jam_nyala:'2024-11-17 13:10:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 12:10:00'},
    // { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2024-11-17' ,jumlah_kali_trip:'2',nama_up3:'SERPONG',jam_nyala:'2024-11-17 14:14:00',jenis_jaringan:'SUTM',tgl_gangguan:'2024-11-17 14:00:00'},
  
    //2025
    { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2025-01-07',nama_up3:'SERPONG',jam_nyala:'2025-01-07 12:12:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 10:12:00'},
    { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2025-01-07',nama_up3:'SERPONG',jam_nyala:'2025-01-07 13:10:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 12:10:00'},
    { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2025-01-07' ,jumlah_kali_trip:'2',nama_up3:'SERPONG',jam_nyala:'2025-01-07 14:14:00',jenis_jaringan:'SUTM',tgl_gangguan:'2025-01-07 14:00:00'},
  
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
                isUID={true}
                isOperator={true}
                // isSatuan={true}
                isNilai={true}
                isBebanPuncak={tabActive != 'beban_perjam'}
                configFilter={[]}
              /> */}
                {/* <Filter
                  tabActive={tabActive}
                  optionCurrentUser={currentUser}
                  optionJenisLayanan={false}
                  isUID={true}
                  isOperator={true}
                  // isSatuan={true}
                  isNilai={true}
                  isUP2D={true}
                  isBebanPuncak={tabActive != 'beban_perjam'}
                  configFilter={[]}
                /> */}
                {/* <Filter tabActive={tabActive} optionCurrentUser={currentUser} optionJenisLayanan={false} isRegional={true} isUID={true} isUP2D={true} configFilter={[]} /> */}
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
                  path={API_PATH().opsisdis.padam_penyulang.padam_5_menit}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                  selectedStartDate={filterStartDate}
                  selectedEndDate={filterEndDate}
                />
              {/* )} */}
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && (
              // {activeFilters?.filters?.id_pengelola && ( */}

              <Card.Body>
                {/* {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable pathService={tabActiveConf.pathService}
                    columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey} tabActive={'beban_perjam'} label="beban_uid" />
                } */}
                {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.padam_penyulang.padam_5_menit}
                    pathService={null}
                    dataDummy={filteredData}
                    columnsConfig={PADAM_5_MENIT_COLUMN_JQWidget()} 
                    primaryKey={tabActiveConf.primaryKey} 
                    tabActive={'beban_perjam'} 
                    label="beban_uid"
                    exportbtn={false}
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
                  <DynamicBebanAreaTable pathService={tabActiveConf.pathService}
                    columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey} tabActive={'beban_harian'} label="beban_uid" />
                }
                {tabActive == "puncak_bulanan" &&
                  <DynamicBebanAreaTable pathService={tabActiveConf.pathService}
                    columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey} tabActive={'puncak_bulanan'} label="beban_uid" />
                }
                {tabActive == "puncak_tahunan" &&
                  <DynamicBebanAreaTable pathService={tabActiveConf.pathService}
                    columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey} tabActive={'puncak_tahunan'} label="beban_uid" />
                } */}
                {/* <DynamicBebanAreaTable
                  pathService={tabActiveConf.pathService}
                  columnsConfig={tabActiveConf.column}
                  primaryKey={tabActiveConf.primaryKey}
                  tabActive={tabActive}
                  label={'beban_uid'}
                /> */}
              </Card.Body>
            {/* )} */}

          </Card>
        </Col>
      </Row>
    </>
  )
}
