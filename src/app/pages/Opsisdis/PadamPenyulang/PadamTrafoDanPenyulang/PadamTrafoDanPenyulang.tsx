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
  PADAM_TRAFO_DAN_PENYULANG_COLUMN
  // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';
import moment from 'moment'; // Import moment

import { PADAM_TRAFO_DAN_PENYULANG_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';
// import ChartlaporanBeban from '@app/modules/opsisdis/ChartPadamPenyulang/ChartlaporanBeban';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { useSelector } from 'react-redux';
// import TableDataPagination from '@app/modules/Table/TableDataPagination';

const tabOptions = [
  { label: 'Padam Trafo dan Penyulang', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.padam_penyulang.padam_trafo_penyulang, column: PADAM_TRAFO_DAN_PENYULANG_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.harian, column: BEBAN_UID_HARIAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Bulanan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.bulanan, column: BEBAN_UID_BULANAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Tahunan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.tahunan, column: BEBAN_UID_TAHUNAN_COLUMN(), primaryKey: 'id' },
]
export default function PadamTrafoDanPenyulang() {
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
    { id: 1, gi: 'ALAM SUTERA', number: 1, lamaPadam: 120,no_trafo:'TRAFO 1', nama_up3:'UP3 BANTEN',nama_penyulang:'ABSTRAK',no_ggn:'257891',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'BC',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'',jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA', jam_padam:'2024-11-17 08:30:20', jam_nyala:'2024-11-17 10:30:20',penyebab_ggn:'Beban Beban Rell C',sisi_ggn:'TRAFO GI'},
    { id: 2, gi: 'ALAM SUTERA', number: 2, lamaPadam: 90,no_trafo:'TRAFO 2', nama_up3:'UP3 BANTEN',nama_penyulang:'AMPANA',no_ggn:'336421',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'GF',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'',jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA', jam_padam:'2024-11-17 08:30:20', jam_nyala:'2024-11-17 10:30:20',penyebab_ggn:'GI Alam Sutera/Trafo 2',sisi_ggn:'TRAFO GI'},
    { id: 3, gi: 'ALAM SUTERA', number: 3, lamaPadam: 150,no_trafo:'TRAFO 3', nama_up3:'UP3 BANTEN',nama_penyulang:'BILEO',no_ggn:'227649',tgl_ggn:'2024-11-17', tgl_nyala:'2024-11-18',lama_padam:'120', AMPERE:'12',indikator_relei:'OCM',l1:'1200',l2:'1230',l3:'1233',l0:'1201',daerah_padam:'ALAM SUTERA', penyebab_padam:'INDOOR', keterangan:'' ,jenis_jaringan:'SUTM',sebab_ggn:'TIDAK ADA', jam_padam:'2024-11-17 08:30:20', jam_nyala:'2024-11-17 10:30:20',penyebab_ggn:'TRAFO 3 TRIP',sisi_ggn:'TRAFO GI'},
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

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_pp_trafo.xlsx`;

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
                // isUID={true}
                // isOperator={true}
                // isSatuan={true}
                // isNilai={true}
                // isBebanPuncak={tabActive != 'beban_perjam'}
                configFilter={[]}
              /> */}
                {/* <Filter
                  tabActive={tabActive}
                  optionCurrentUser={currentUser}
                  optionJenisLayanan={false}
                  isUID={true}
                  // isOperator={true}
                  // isSatuan={true}
                  // isNilai={true}
                  isUP2D={true}
                  isBebanPuncak={tabActive != 'beban_perjam'}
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
            {/* {activeFilters?.filters?.id_pengelola && ( */}
            {/* {(Object.keys(queryParams).length > 0) && ( */}
              <Card.Body>
                {/* {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable pathService={tabActiveConf.pathService}
                    columnsConfig={tabActiveConf.column} primaryKey={tabActiveConf.primaryKey} tabActive={'beban_perjam'} label="beban_uid" />
                } */}
                {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.padam_penyulang.padam_trafo_penyulang}
                  pathService={null} // Tidak lagi memanggil API
                  dataDummy={filteredData} // Kirim data dummy    
                  columnsConfig={PADAM_TRAFO_DAN_PENYULANG_COLUMN_JQWidget()} 
                    primaryKey={tabActiveConf.primaryKey} 
                    tabActive={'beban_perjam'} 
                    dummyExcelFile={pathecel}
                    label="beban_uid" />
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
