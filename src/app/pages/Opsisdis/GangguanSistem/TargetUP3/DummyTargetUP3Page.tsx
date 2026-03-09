import React, { useState, useEffect } from 'react'
import { Tab, Tabs, Card, Col, Row,Form,Button } from 'react-bootstrap';
import { head } from 'lodash';

/** HELPER */

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

/** CONFIG */
// import {
//   KWH_BULANAN,
// } from '@app/configs/react-table/opsisdis/laporan-beban.column.config';


import { TARGET_UP3_JQ } from '@app/configs/jqwidget/target-gangguan.column.config';
import { GROUP_PERHARI_JQWidget } from '@app/configs/jqwidget/target-gangguan.column.config';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useForm } from "react-hook-form";

// import { BEBAN_KWH_BULANAN_COLUMN_JQWIDGET } from '@app/configs/jqwidget/laporan-beban-kwh-bulanan';

const tabOptions = [
  { label: 'Target  Bulanan', value: 'puncak_bulanan', format: 'MM/YYYY', pathService: API_PATH().opsisdis.laporan_beban.up2b.bulanan, column: TARGET_UP3_JQ(), primaryKey: 'id' },
]


const customFilter = [{
  search: "__ref_lokasi_gi",
  field: "id_ref_lokasi_gi",
}]

export default function LbtBebankWhBulananPage() {
  const [tabActive, setTabActive] = useState<string>(tabOptions[0]['value'])
  const [tabActiveConf, setTabActiveConf] = useState<any>(tabOptions[0])


  useEffect(() => {
    const active: any = head(tabOptions.filter((x: any) => x.value == tabActive))
    setTabActiveConf(active)
  }, [tabActive])

  //static
  const [filterStartDate, setFilterStartDate] = useState<string>("");
  // const [filterEndDate, setFilterEndDate] = useState<string>("");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  // const [selectedGarduInduk, setSelectedGarduInduk] = useState<string>("");
  console.log(setFilteredData);
  console.log('Filter datanya: ',filteredData);
  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);
useEffect(() => {
  const currentYear = moment().format('YYYY');
  setFilterStartDate(currentYear);

  const filtered = DUMMY_DATA.filter((item) => item.tahun === currentYear);
  setFilteredData(filtered);
}, []);



  

  const handleFilter = () => {
  if (!filterStartDate) {
    alert("Mohon pilih tahun.");
    return;
  }

  const filtered = DUMMY_DATA.filter((item) => {
    return item.tahun === filterStartDate;
  });

  setFilteredData(filtered);
  console.log("Filtered Data:", filtered);
  console.log("Tahun:", filterStartDate);
  // console.log("Gardu Induk:", selectedGarduInduk);
};


  const DUMMY_DATA = [
    { id: 1, number: 1, tahun: '2024',unit: 'RANGKAS BITUNG', real:92,target:78,target_kumulatif:'KALI',jan:7,feb:13,mar:20,apr:26,mei:33,jun:39,jul:46,agu:52,sep:59,okt:65,nov:72,des:78},
    { id: 2, number: 2, tahun: '2024',unit: 'PANDEGLANG', real:30,target:30,target_kumulatif:'KALI',jan:3,feb:5,mar:8,apr:10,mei:13,jun:15,jul:18,agu:20,sep:23,okt:25,nov:28,des:30},
    { id: 3, number: 3, tahun: '2024',unit: 'MALINGPING', real:153,target:105,target_kumulatif:'KALI',jan:9,feb:18,mar:27,apr:36,mei:45,jun:53,jul:62,agu:71,sep:79,okt:88,nov:97,des:105},
    { id: 4, number: 4, tahun: '2024',unit: 'LABUAN', real:132,target:76,target_kumulatif:'KALI',jan:7,feb:13,mar:19,apr:26,mei:32,jun:38,jul:45,agu:51,sep:57,okt:64,nov:70,des:76},
    { id: 5, number: 5, tahun: '2024',unit: 'SERANG KOTA', real:43,target:29,target_kumulatif:'KALI',jan:3,feb:5,mar:8,apr:10,mei:13,jun:15,jul:18,agu:20,sep:22,okt:25,nov:27,des:29},
    { id: 6, number: 6, tahun: '2024',unit: 'CILEGON', real:27,target:10,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:5,jul:6,agu:7,sep:8,okt:9,nov:10,des:10},
    { id: 7, number: 7, tahun: '2024',unit: 'ANYER', real:18,target:9,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:5,jul:6,agu:7,sep:7,okt:8,nov:9,des:9},
    { id: 8, number: 8, tahun: '2024',unit: 'CIKANDE', real:60,target:28,target_kumulatif:'KALI',jan:3,feb:5,mar:7,apr:10,mei:12,jun:14,jul:17,agu:19,sep:21,okt:24,nov:26,des:28},
    { id: 9, number: 9, tahun: '2024',unit: 'PRIMA KRAKATA', real:7,target:12,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:6,jul:7,agu:8,sep:9,okt:10,nov:11,des:12},
    { id: 1, number: 1, tahun: '2025',unit: 'RANGKAS BITUNG', real:92,target:80,target_kumulatif:'KALI',jan:7,feb:13,mar:20,apr:26,mei:33,jun:39,jul:46,agu:52,sep:59,okt:65,nov:72,des:78},
    { id: 2, number: 2, tahun: '2025',unit: 'PANDEGLANG', real:30,target:27,target_kumulatif:'KALI',jan:3,feb:5,mar:8,apr:10,mei:13,jun:15,jul:18,agu:20,sep:23,okt:25,nov:28,des:30},
    { id: 3, number: 3, tahun: '2025',unit: 'MALINGPING', real:153,target:155,target_kumulatif:'KALI',jan:9,feb:18,mar:27,apr:36,mei:45,jun:53,jul:62,agu:71,sep:79,okt:88,nov:97,des:105},
    { id: 4, number: 4, tahun: '2025',unit: 'LABUAN', real:132,target:88,target_kumulatif:'KALI',jan:7,feb:13,mar:19,apr:26,mei:32,jun:38,jul:45,agu:51,sep:57,okt:64,nov:70,des:76},
    { id: 5, number: 5, tahun: '2025',unit: 'SERANG KOTA', real:43,target:90,target_kumulatif:'KALI',jan:3,feb:5,mar:8,apr:10,mei:13,jun:15,jul:18,agu:20,sep:22,okt:25,nov:27,des:29},
    { id: 6, number: 6, tahun: '2025',unit: 'CILEGON', real:27,target:12,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:5,jul:6,agu:7,sep:8,okt:9,nov:10,des:10},
    { id: 7, number: 7, tahun: '2025',unit: 'ANYER', real:18,target:15,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:5,jul:6,agu:7,sep:7,okt:8,nov:9,des:9},
    { id: 8, number: 8, tahun: '2025',unit: 'CIKANDE', real:60,target:30,target_kumulatif:'KALI',jan:3,feb:5,mar:7,apr:10,mei:12,jun:14,jul:17,agu:19,sep:21,okt:24,nov:26,des:28},
    { id: 9, number: 9, tahun: '2025',unit: 'PRIMA KRAKATA', real:7,target:15,target_kumulatif:'KALI',jan:1,feb:2,mar:3,apr:4,mei:5,jun:6,jul:7,agu:8,sep:9,okt:10,nov:11,des:12},
  
  ];

  // const selectGarduInduk = {
  //   fieldName: "gi",
  //   pathServiceName: "master.jaringan.ref_lokasi",
  //   labelField: "nama_lokasi",
  //   valueField: "nama_lokasi",
  //   placeholder: "Pilih...",
  // };
  
  const models: any = {};
  const shapes: any = {};

  const [formModel] = useState<any>({
    models,
  });
  const validationSchema = Yup.object().shape({
    ...shapes,
  });

  const {
    // control,
    // formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  // const { errors }: any = formState;

  const pathecel = `/static/file/LaporanTelemetering/excel_target_gangguan.xlsx`;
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
                <Form className="d-flex align-items-center mb-3">
                <Form.Group controlId="filterStartYear" className="me-2">
                  <Form.Label>Tahun</Form.Label>
                  <Form.Control
                    as="select"
                    value={filterStartDate}
                    onChange={(e) => setFilterStartDate(e.target.value)}
                  >
                    <option value="">Pilih Tahun</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                  </Form.Control>
                </Form.Group>

                <Button variant="primary" onClick={handleFilter}>
                  Filter
                </Button>
              </Form>
              </div>
              <hr />
            </Card.Body>
              <Card.Body>
                {tabActive == "puncak_bulanan" &&
                  <DynamicBebanAreaTable
                  //static
                  columnsGroupConfig={GROUP_PERHARI_JQWidget()}
                  pathService={null} // Tidak lagi memanggil API
                  dataDummy={filteredData} // Kirim data dummy   
                  columnsConfig={TARGET_UP3_JQ()} 
                  primaryKey={tabActiveConf.primaryKey} 
                  configParams={customFilter} 
                  tabActive={'puncak_bulanan'} 
                  label="laporan beban up2b" 
                  dummyExcelFile={pathecel}
                  judul = 'TARGET'
                  filename2 = {`TARGET_${moment().format('YYYY')}.xlsx`}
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
