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
// import SubSistemFilter from './SubSistemFilter';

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
// import SelectFormStatic from '@app/modules/SelectForm/SelectFormStaticOnChange';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

const tabOptions = [
  { label: 'Kali Trip Per Penyulang Per Bulan', value: 'beban_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.gangguan_penyulang.kali_trip_per_penyulang_per_bulan, column: KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN(), primaryKey: 'id' },
]

// const months = [
//   { value: 'Januari', label: 'Januari' },
//   { value: 'Februari', label: 'Februari' },
//   { value: 'Maret', label: 'Maret' },
//   { value: 'April', label: 'April' },
//   { value: 'Mei', label: 'Mei' },
//   { value: 'Juni', label: 'Juni' },
//   { value: 'Juli', label: 'Juli' },
//   { value: 'Agustus', label: 'Agustus' },
//   { value: 'September', label: 'September' },
//   { value: 'Oktober', label: 'Oktober' },
//   { value: 'November', label: 'November' },
//   { value: 'Desember', label: 'Desember' },
// ];

export default function KaliTripPerPenyulangPerBulan() {
  // const queryParams = qs.parse(location.search);
  const dispatch = useDispatch();

  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])

  // const { currentUser } = useSelector((state: any) => state.auth);
  const shapes: any = {};
  const models: any = {};

  const validationSchema = Yup.object().shape({
    tahun: Yup.string().required("Data harus diisi"),
    bulan: Yup.string().required("Data harus diisi"),
    ...shapes
  });

  const [formModel] = useState<any>({
    tahun: moment().format('YYYY'),
    // bulan: moment().format('YYYY-MM-DD'),
    bulan: moment().format('MMMM'), // Menggunakan format 'MMMM' untuk bulan teks
    // bulan: "Januari",
    models
  });

  const {
    // control,
    // formState,
    // register,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  // const { errors }: any = formState;

  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
    dispatch(exportingData(null));
  }, [tabActive])

  const DUMMY_DATA = [
    // { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2024-11-17', bulan:'November',tahun:'2024'},
    // { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2024-11-17', bulan:'November',tahun:'2024'},
    // { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2024-11-17' ,jumlah_kali_trip:'2', bulan:'November',tahun:'2024'},

    //2025
    { id: 1,number: 1, nama_penyulang:'ABSTRAK',jumlah_kali_trip:'3',tgl_padam:'2025-01-07', bulan:'Januari',tahun:'2025'},
    { id: 2,number: 2, nama_penyulang:'AMPANA',jumlah_kali_trip:'4',tgl_padam:'2025-01-07', bulan:'Januari',tahun:'2025'},
    { id: 3,number: 3, nama_penyulang:'BILEO',tgl_padam:'2025-01-07' ,jumlah_kali_trip:'2', bulan:'Januari',tahun:'2025'},
  ];

  const [selectedMonth, setSelectedMonth] = useState<string>(moment().format('MMMM')); // Bulan default
  const [selectedYear, setSelectedYear] = useState<string>(moment().format('YYYY')); // Tahun default

  const filteredData = DUMMY_DATA.filter(
    (data) => data.bulan === selectedMonth && data.tahun === selectedYear
  );

  useEffect(() => {
    const active = head(tabOptions.filter((x) => x.value === tabActive));
    setTabActiveConf(active);
    dispatch(exportingData(null));
  }, [tabActive]);
  
  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_gp_kali_trip_bulan.xlsx`;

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
                {/* Filter Bulan dan Tahun */}
                <Form>
                  <Row>
                    <Col md={3}>
                      <Form.Group>
                        <Form.Label>Bulan</Form.Label>
                        <Form.Control
                          as="select"
                          value={selectedMonth}
                          onChange={(e) => setSelectedMonth(e.target.value)}
                        >
                          {moment.months().map((month) => (
                            <option key={month} value={month}>
                              {month}
                            </option>
                          ))}
                        </Form.Control>
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group>
                        <Form.Label>Tahun</Form.Label>
                        <Form.Control
                          as="select"
                          value={selectedYear}
                          onChange={(e) => setSelectedYear(e.target.value)}
                        >
                          {[...Array(10)].map((_, index) => {
                            const year = moment().year() - index;
                            return (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            );
                          })}
                        </Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
                </Form>
              </div>
              <hr />
              {/* {Object.keys(queryParams).length > 0 && ( */}
                <ChartlaporanBeban
                  tabActive={tabActive}
                  path={tabActiveConf.pathService}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                  selectedMonth={selectedMonth} // Tambahkan props bulan
                  selectedYear={selectedYear}  // Tambahkan props tahun
                  // selectedMonth="November" selectedYear="2024" 
                  // dataDummy={DUMMY_DATA}  // Pass DUMMY_DATA here
                />
              {/* )} */}
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && ( */}
              <Card.Body>
                {/* {tabActive == "beban_bulanan" && */}
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.gangguan_penyulang.kali_trip_per_penyulang_per_bulan}
                  pathService={null}
                  dataDummy={filteredData} // Kirim data dummy
                  columnsConfig={KALI_TRIP_PER_PENYULANG_PER_BULAN_COLUMN_JQWidget()} 
                  primaryKey={tabActiveConf.primaryKey} 
                  tabActive={'beban_bulanan'}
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
