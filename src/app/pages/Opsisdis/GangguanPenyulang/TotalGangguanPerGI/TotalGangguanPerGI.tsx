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
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import Filter from '@app/modules/opsisdis/PadamPenyulang/Filter';

/** CONFIG */
import {
  TOTAL_GANGGUAN_PER_GI_COLUMN
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';
import { TOTAL_GANGGUAN_PER_GI_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

// import ChartlaporanBeban from '@app/modules/opsisdis/ChartPadamPenyulang/ChartlaporanBeban';
// import SubSistemFilter from './SubSistemFilter';
// import ChartlaporanBeban from './ChartNyobaPadamPenyulang';
import ChartlaporanBeban from './ChartStaticPadamPenyulang';
import moment from 'moment'; // Import moment

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';

const tabOptions = [
  // { label: 'Total Gangguan Per GI', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.gangguan_penyulang.total_gangguan_per_gi, column: TOTAL_GANGGUAN_PER_GI_COLUMN(), primaryKey: 'id' },
  { label: 'Total Gangguan Per GI', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.padam_penyulang.padam_5_menit_area, column: TOTAL_GANGGUAN_PER_GI_COLUMN(), primaryKey: 'id' },
]
export default function TotalGangguanPerGI() {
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
    // { id: 1,number: 1, gi:'ALAM SUTERA',jml:'9',tgl_padam:'2024-11-17'},

    //2025
    { id: 1,number: 1, gi:'ALAM SUTERA',jml:'9',tgl_padam:'2025-01-07'},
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

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_gp_ggn_gi.xlsx`;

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
                </Form>
              </div>
              <hr />
              {/* {(Object.keys(queryParams).length > 0) && (
                // {activeFilters?.filters?.id_pengelola && (  */}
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
              // {activeFilters?.filters?.id_pengelola && (  */}
              <Card.Body>
                {tabActive == "beban_perjam" &&
                  // <DynamicBebanAreaTable pathService={API_PATH().opsisdis.gangguan_penyulang.total_gangguan_per_gi}
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.padam_penyulang.padam_5_menit_area}
                  pathService={null}
                  dataDummy={filteredData}
                    columnsConfig={TOTAL_GANGGUAN_PER_GI_COLUMN_JQWidget()} 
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
