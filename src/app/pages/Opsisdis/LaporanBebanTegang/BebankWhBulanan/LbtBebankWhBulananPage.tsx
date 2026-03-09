import React, { useState, useEffect } from 'react'
// import { Tab, Tabs, Card, Col, Row } from 'react-bootstrap';
import { Tab, Tabs, Card, Col, Row,Form,Button } from 'react-bootstrap';
import { head } from 'lodash';

/** HELPER */

/** COMPONENT */
// import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTable';
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';
// import SubSistemFilter from '@app/modules/opsisdis/LaporanBeban/SubSistemFilter';

/** CONFIG */
import {
  KWH_BULANAN,
  // BEBAN_PUNCAK_BULANAN_UP2B_COLUMN, BEBAN_PUNCAK_TAHUNAN_UP2B_COLUMN, BEBAN_UP2B_PERJAM_COLUMN,
} from '@app/configs/react-table/opsisdis/laporan-beban.column.config';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { useSelector } from 'react-redux';
import moment from 'moment'; // Import moment
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
// import ChartlaporanBeban from '@app/modules/opsisdis/ChartLaporanBeban/ChartlaporanBeban';

import { BEBAN_KWH_BULANAN_COLUMN_JQWIDGET } from '@app/configs/jqwidget/laporan-beban-kwh-bulanan';

const tabOptions = [
  // { label: 'Beban Per Jam', value: 'beban_perjam', format: 'DD/MM/YYYY HH:mm', pathService: API_PATH().opsisdis.laporan_beban.up2b.jam, column: BEBAN_UP2B_PERJAM_COLUMN(), primaryKey: 'id' },
  // { label: 'Beban Harian', value: 'beban_harian', format: 'DD/MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.up2b.harian, column: BEBAN_HARIAN_UP2B_COLUMN(), primaryKey: 'id' },
  { label: 'Beban  Bulanan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.up2b.bulanan, column: KWH_BULANAN(), primaryKey: 'id' },
  // { label: 'Beban  Tahunan', value: 'puncak_tahunan', format: 'YYYY', pathService: API_PATH().opsisdis.laporan_beban.up2b.tahunan, column: BEBAN_PUNCAK_TAHUNAN_UP2B_COLUMN(), primaryKey: 'id' },
]


const customFilter = [{
  search: "__ref_lokasi_gi",
  field: "id_ref_lokasi_gi",
}]

export default function LbtBebankWhBulananPage() {
  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])
  // const { activeFilters } = useSelector(
  //   (state: any) => state.ui
  // );

  // const { currentUser } = useSelector((state: any) => state.auth);



  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
  }, [tabActive])

  //static
  const [filterStartDate, setFilterStartDate] = useState<string>("");
  const [filterEndDate, setFilterEndDate] = useState<string>("");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [selectedGarduInduk, setSelectedGarduInduk] = useState<string>("");
  console.log(setFilteredData);
  const startDate = moment(filterStartDate).format('YYYY-MM');
  const endDate = moment(filterEndDate).format('YYYY-MM');
  console.log('Filter datanya: ',filteredData);
  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);
  useEffect(() => {
    // Set default tanggal hari ini untuk filter start dan end date
    const today = moment().format('YYYY-MM');
    const yesterday = moment().subtract(30, 'day').format('YYYY-MM');
    setFilterStartDate(yesterday);
    setFilterEndDate(today);
  }, []);
  

  const handleFilter = () => {
    if (!filterStartDate || !filterEndDate) {
      alert("Mohon isi tanggal mulai dan akhir.");
      return;
    }

  //   const start = moment(filterStartDate, 'YYYY-MM');
  // const end = moment(filterEndDate, 'YYYY-MM');

     const filtered = DUMMY_DATA.filter((item) => {
       const tglPadam = moment(item.date, 'YYYY-MM-DD'); // Convert item.date to moment
       return tglPadam.isBetween(startDate, endDate, null, '[]'); // Using moment's isBetween method
      // const tglPadam = moment(item.date, 'YYYY-MM-DD'); // Tetap gunakan format asli data untuk parsing
      // return tglPadam.isBetween(start, end, 'month', '[]');
    });
  
    setFilteredData(filtered);
    console.log("Filtered Data:", filtered);
    console.log("Tanggal Mulai:", filterStartDate);
    console.log("Tanggal Akhir:", filterEndDate);
    console.log("Gardu Induk:", selectedGarduInduk);
  };

  const DUMMY_DATA = [
    { id: 1, gi: 'ALAM SUTERA', number: 1, no_urut: 120, nama_vip:'ABSTRAK',kelompok:'257891',jenis:'H',date:'2024-11-17', fk:'120', stand_awal:'12',stand_akhir:'1200',selisih:'1230',KWH:'1233',keterangan:''},
    { id: 2, gi: 'ALAM SUTERA', number: 2, no_urut: 90, nama_vip:'AMPANA',kelompok:'336421',jenis:'stand_akhir',date:'2024-11-17', fk:'120', stand_awal:'12',stand_akhir:'1200',selisih:'1230',KWH:'1233', keterangan:''},
    { id: 3, gi: 'ALAM SUTERA', number: 3, no_urut: 150, nama_vip:'BILEO',kelompok:'227649',jenis:'selisih',date:'2024-11-17', fk:'120', stand_awal:'12',stand_akhir:'1200',selisih:'1230',KWH:'1233', keterangan:'' },
  ];

  const selectGarduInduk = {
    fieldName: "gi",
    pathServiceName: "master.jaringan.ref_lokasi",
    labelField: "nama_lokasi",
    valueField: "nama_lokasi",
    placeholder: "Pilih...",
  };
  
  const models: any = {};
  const shapes: any = {};

  const [formModel] = useState<any>({
    models,
  });
  const validationSchema = Yup.object().shape({
    ...shapes,
  });

  const {
    control,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState;

  const pathecel = `/static/file/LaporanTelemetering/kwh_gi_bulan.xlsx`;
  //batas static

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
                {/* <SubSistemFilter tabActive={tabActive} optionCurrentUser={currentUser} optionJenisLayanan={false} isUID={true} isGarduInduk={true} configFilter={["id_ref_lokasi_gi"]} /> */}
                <Form className="d-flex align-items-center mb-3">
                <Form.Group controlId="filterStartDate" className="me-2">
                  <Form.Label>Tanggal Mulai</Form.Label>
                  <Form.Control
                    type="month"
                    value={filterStartDate}
                    onChange={(e) => setFilterStartDate(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId="filterEndDate" className="me-2">
                  <Form.Label>Tanggal Akhir</Form.Label>
                  <Form.Control
                    type="month"
                    value={filterEndDate}
                    onChange={(e) => setFilterEndDate(e.target.value)}
                  />
                </Form.Group>
                <Col md={3}>
                <Form.Group className="me-2">
                    <Form.Label>Gardu Induk</Form.Label>
                    <SelectAsyncDynamic
                      required={true}
                      {...selectGarduInduk}
                      isClearable={true}
                      errors={errors}
                      control={control}
                      queryParams={{
                        id_ref_jenis_lokasi: (JENIS_LOKASI() as any)["gardu_induk"],
                        page: -1,
                        limit: 100,
                        sort_by: "nama_lokasi",
                      }}
                      setValue={setSelectedGarduInduk}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors?.gi?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                  </Col>
                <Button variant="primary" onClick={handleFilter}>
                  Filter
                </Button>
              </Form>
              </div>
              <hr />
              {/* {activeFilters?.filters?.id_ref_lokasi_gi && (
                <ChartlaporanBeban tabActive={tabActive} path={tabActiveConf.pathService} format={tabActiveConf.format} page="laporan-beban-up2b" />
              )} */}
            </Card.Body>
            {/* {activeFilters?.filters?.id_ref_lokasi_gi && ( */}
              <Card.Body>
                {/* {tabActive == "beban_perjam" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.up2b.jam} columnsConfig={BEBAN_UP2B_PERJAM_COLUMN()} primaryKey={tabActiveConf.primaryKey} configParams={customFilter} tabActive={'beban_perjam'} label="laporan beban up2b" />
                } */}
                {/* {tabActive == "beban_harian" &&
                  <DynamicBebanAreaTable pathService={API_PATH().opsisdis.laporan_beban.up2b.harian} columnsConfig={BEBAN_HARIAN_UP2B_COLUMN()} primaryKey={tabActiveConf.primaryKey} configParams={customFilter} tabActive={'beban_harian'} label="laporan beban up2b" />
                } */}
                {tabActive == "puncak_bulanan" &&
                  <DynamicBebanAreaTable
                  //static
                  pathService={null} // Tidak lagi memanggil API
                  dataDummy={filteredData} // Kirim data dummy   

                  // pathService={API_PATH().opsisdis.laporan_beban.up2b.bulanan} 
                  columnsConfig={BEBAN_KWH_BULANAN_COLUMN_JQWIDGET()} 
                  primaryKey={tabActiveConf.primaryKey} 
                  configParams={customFilter} 
                  tabActive={'puncak_bulanan'} 
                  label="laporan beban up2b" 
                  dummyExcelFile={pathecel}/>
                }
              </Card.Body>
            {/* )} */}
          </Card>
        </Col>
      </Row>
    </>
  )
}
