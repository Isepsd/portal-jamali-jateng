import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { GANGGUAN_PENYULANG_BULAN_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapPenyulangGangguanBulanJQDummy() {


  const generateDummyData = () => {
    const data = [];
    for (let i = 1; i <= 31; i++) {
      data.push({
        [`sktm_${i}`]: 0,
        [`sutm_${i}`]: 0,
      });
    }
    return Object.assign({}, ...data); // Menggabungkan semua objek ke dalam satu objek
  };

  const generateDummyData2 = () => {
    const data = [];
    for (let i = 1; i <= 31; i++) {
      data.push({
        [`sktm_${i}`]: 1,
        [`sutm_${i}`]: 1,
      });
    }
    return Object.assign({}, ...data); // Menggabungkan semua objek ke dalam satu objek
  };

  const DUMMY_DATA = [
    { id: 1, area: 'BANTEN SELATAN', number: 1, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11', },
    { id: 2, area: 'BANTEN UTARA', number: 2, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 3, area: 'CIKOKOL', number: 3, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 4, area: 'CIKUPA', number: 4, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 5, area: 'SERPONG', number: 5, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 6, area: 'TELUK NAGA', number: 6, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 7, area: 'UP2D JATENG', number: 7, ...generateDummyData(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 11' },
    { id: 1, area: 'BANTEN SELATAN', number: 1, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10', },
    { id: 2, area: 'BANTEN UTARA', number: 2, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },
    { id: 3, area: 'CIKOKOL', number: 3, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },
    { id: 4, area: 'CIKUPA', number: 4, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },
    { id: 5, area: 'SERPONG', number: 5, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },
    { id: 6, area: 'TELUK NAGA', number: 6, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },
    { id: 7, area: 'UP2D JATENG', number: 7, ...generateDummyData2(), jlh_sktm: 0, jlh_sutm: 0, years: '2024 - 10' },

  ];

  const [searchDate, setSearchDate] = useState<string>(moment().format('YYYY - MM'));
  const [filterDate, setFilterDate] = useState<string>(moment().format('YYYY - MM')); // Default: bulan dan tahun saat ini
  const [filteredData, setFilteredData] = useState<any[]>([]);

  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);

  useEffect(() => {
    if (filterDate) {
      const filtered = DUMMY_DATA.filter(item => item.years === filterDate);
      setFilteredData(filtered);
    }
  }, [filterDate]);

  const handleFilter = () => {
    setFilterDate(searchDate); // Terapkan filter dari input
    console.log('Filter diterapkan dengan nilai bulan/tahun:', searchDate); // Menampilkan nilai filter yang diterapkan
    console.log('Data setelah difilter:', filteredData); // Menampilkan data yang difilter
  };

  const pathexcel = `/static/file/RekapData/report_bulanan_harian_penyulang.xlsx`;

  return (
    <>
      <Row>
        <Col md={12} className='mb-4 mt-4 position-static'>
          <Card className='card-widget position-static'>
            <Card.Body>

              <Form className="d-flex align-items-center mb-3">
                <Col md={2} className="mb-0 mt-0">
                  <Form.Group controlId="filterDate" className="me-3">
                    <Form.Label>Filter Bulan dan Tahun</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="YYYY - MM"
                      value={searchDate}
                      onChange={(e) => setSearchDate(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Button
                  variant="primary"
                  className="mt-auto ms-2"
                  onClick={handleFilter}>
                  Filter
                </Button>
              </Form>

              <hr />
            </Card.Body>
            {/* {(Object.keys(queryParams).length > 0) && ( */}
            <Card.Body>
              {/* {tabActive == "beban_perjam" && */}
              <DynamicBebanAreaTable
                // pathService={API_PATH().opsisdis.gangguan_penyulang.daftar_penyulang_padam}
                pathService={null} // Tidak lagi memanggil API
                dataDummy={filteredData} // Kirim data dummy
                // data={DUMMY_DATA} // Kirim dummy data ke komponen
                columnsConfig={GANGGUAN_PENYULANG_BULAN_JQX()}
                dummyExcelFile={pathexcel}
                tabActive={'beban_perjam'}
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
