import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form } from 'react-bootstrap';
import { head } from 'lodash';
// import qs from 'query-string';
// import { exportingData } from '@app/store/reducers/app';
// import { useDispatch, useSelector } from 'react-redux';
// import { useDispatch } from 'react-redux';

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import Filter from '@app/modules/opsisdis/PadamPenyulang/Filter';
// import SubSistemFilter from './SubSistemFilter';
// import ChartNyoba from './ChartNyobaPadamPenyulang';
import ChartNyoba from './ChartStaticPadamPenyulang';

/** CONFIG */
// import {
//   BEBAN_UID_BULANAN_COLUMN, BEBAN_UID_HARIAN_COLUMN, BEBAN_UID_PERJAM_COLUMN, BEBAN_UID_TAHUNAN_COLUMN,
// } from '@app/configs/react-table/opsisdis/laporan-beban.column.config';
import {
  TOTAL_GANGGUAN_PER_BULAN_COLUMN
  // LOAD_SUBSISTEM_FAKTOR_BULANAN_COLUMN 
} from '@app/configs/react-table/opsisdis/padam-penyulang/padam-penyulang';

// import ChartlaporanBeban from '@app/modules/opsisdis/ChartPadamPenyulang/ChartlaporanBeban';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment
import { TOTAL_LAMA_PADAM_GANGGUAN_COLUMN_JQWidget } from '@app/configs/react-table/opsisdis/padam-penyulang/laporan-penyulang.column';

// import { useSelector } from 'react-redux';
// import TableDataPagination from '@app/modules/Table/TableDataPagination';

const tabOptions = [
  { label: 'Total Gangguan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.padam_penyulang.total_ggn_bulan, column: TOTAL_GANGGUAN_PER_BULAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.harian, column: BEBAN_UID_HARIAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Bulanan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.bulanan, column: BEBAN_UID_BULANAN_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban  Tahunan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.uid.tahunan, column: BEBAN_UID_TAHUNAN_COLUMN(), primaryKey: 'id' },
]

// type Props = {
//   optionCurrentUser?: any;
// };

export default function TotalGangguanPerBulanPage() {
  // export default function TotalGangguanPerBulanPage({ optionCurrentUser }: Props) {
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

  /** MAP DATA FROM API RESPONSE */
  const DUMMY_DATA = [
      { bulan: "Januari", tahun: "2024", jumlah_ggn: "0", number: 1 },
      { bulan: "Februari", tahun: "2024", jumlah_ggn: "0", number: 2 },
      { bulan: "Maret", tahun: "2024", jumlah_ggn: "0", number: 3 },
      { bulan: "April", tahun: "2024", jumlah_ggn: "0", number: 4 },
      { bulan: "Mei", tahun: "2024", jumlah_ggn: "0", number: 5 },
      { bulan: "Juni", tahun: "2024", jumlah_ggn: "0", number: 6 },
      { bulan: "Juli", tahun: "2024", jumlah_ggn: "0", number: 7 },
      { bulan: "Agustus", tahun: "2024", jumlah_ggn: "0", number: 8 },
      { bulan: "September", tahun: "2024", jumlah_ggn: "0", number: 9 },
      { bulan: "Oktober", tahun: "2024", jumlah_ggn: "0", number: 10 },
      { bulan: "November", tahun: "2024", jumlah_ggn: "3", number: 11 },
      { bulan: "Desember", tahun: "2024", jumlah_ggn: "0", number: 12 },

      //2025
      { bulan: "Januari", tahun: "2025", jumlah_ggn: "3", number: 1 },
      { bulan: "Februari", tahun: "2025", jumlah_ggn: "0", number: 2 },
      { bulan: "Maret", tahun: "2025", jumlah_ggn: "0", number: 3 },
      { bulan: "April", tahun: "2025", jumlah_ggn: "0", number: 4 },
      { bulan: "Mei", tahun: "2025", jumlah_ggn: "0", number: 5 },
      { bulan: "Juni", tahun: "2025", jumlah_ggn: "0", number: 6 },
      { bulan: "Juli", tahun: "2025", jumlah_ggn: "0", number: 7 },
      { bulan: "Agustus", tahun: "2025", jumlah_ggn: "0", number: 8 },
      { bulan: "September", tahun: "2025", jumlah_ggn: "0", number: 9 },
      { bulan: "Oktober", tahun: "2025", jumlah_ggn: "0", number: 10 },
      { bulan: "November", tahun: "2025", jumlah_ggn: "0", number: 11 },
      { bulan: "Desember", tahun: "2025", jumlah_ggn: "0", number: 12 },
    ];

    const [selectedYear, setSelectedYear] = useState<string>(moment().format('YYYY')); // Tahun default

  const filteredData = DUMMY_DATA.filter(
    (data) => data.tahun === selectedYear
  );

  const pathecel = `/static/file/PadamDanGangguanPenyulang/rpt_pp_tg_bulan.xlsx`;

  // useEffect(() => {
  //   const active = head(tabOptions.filter((x) => x.value === tabActive));
  //   setTabActiveConf(active);
  //   dispatch(exportingData(null));
  // }, [tabActive]);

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
              </Form>
              </div>
              <hr />
              {/* {activeFilters?.filters?.id_pengelola && ( */}
              {/* {(Object.keys(queryParams).length > 0) && ( */}
                <ChartNyoba
                  tabActive={tabActive}
                  path={tabActiveConf.pathService}
                  format={tabActiveConf.format}
                  page="laporan-beban-pembangkit"
                  selectedYear={selectedYear}  // Tambahkan props tahun
                />
              {/* )} */}
            </Card.Body>

            {/* {activeFilters?.filters?.id_pengelola && ( */}
            {/* {(Object.keys(queryParams).length > 0) && ( */}
              <Card.Body>
              {tabActive == "puncak_tahunan" &&
                  <DynamicBebanAreaTable 
                  // pathService={API_PATH().opsisdis.padam_penyulang.total_ggn_bulan} 
                  pathService={null}
                  dataDummy={filteredData} // Kirim data dummy
                  columnsConfig={TOTAL_LAMA_PADAM_GANGGUAN_COLUMN_JQWidget()} 
                  primaryKey={tabActiveConf.primaryKey} 
                  tabActive={'puncak_tahunan'} 
                  label="laporan beban pembangkit" 
                  dummyExcelFile={pathecel}
                    // filterParams={{
                    //   // id_pusat:
                    //   //   optionCurrentUser?.level == "PUSAT"
                    //   //     ? optionCurrentUser?.id_unit_lokasi
                    //   //     : queryParams?.__pusat,
                    //   // id_regional:
                    //   //   optionCurrentUser?.level == "REGIONAL"
                    //   //     ? optionCurrentUser?.id_unit_lokasi
                    //   //     : queryParams?.__regional,
                    //   // id_pemilik:
                    //   //   optionCurrentUser?.level == "UNIT_INDUK"
                    //   //     ? optionCurrentUser?.id_unit_lokasi
                    //   //     : queryParams?.__pemilik,
                    //   // id_pengelola:
                    //   //   optionCurrentUser?.level == "UP2D" ||
                    //   //     optionCurrentUser?.level == "UP3"
                    //   //     ? optionCurrentUser?.id_unit_lokasi
                    //   //     : queryParams?.__pengelola,
                    //   // id_sub_pengelola:
                    //   //   optionCurrentUser?.level == "ULP"
                    //   //     ? optionCurrentUser?.id_unit_lokasi
                    //   //     : queryParams?.__subpengelola,
                    // }}
                  />
                }
              </Card.Body>
            {/* )} */}

          </Card>
        </Col>
      </Row>
    </>
  )
}
