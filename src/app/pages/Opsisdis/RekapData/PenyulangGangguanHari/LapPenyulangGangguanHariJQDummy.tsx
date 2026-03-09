import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { GANGGUAN_PENYULANG_HARIAN_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapPenyulangGangguanHariJQDummy() {


  const DUMMY_DATA = [
    { id: 1, area: 'BANTEN SELATAN', number: 1, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 2, area: 'BANTEN UTARA', number: 2, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 3, area: 'CIKOKOL', number: 3, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 4, area: 'CIKUPA', number: 4, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 5, area: 'SERPONG', number: 5, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 6, area: 'TELUK NAGA', number: 6, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 7, area: 'UP2D JATENG', number: 7, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-20', },
    { id: 1, area: 'BANTEN SELATAN', number: 1, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 2, area: 'BANTEN UTARA', number: 2, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 3, area: 'CIKOKOL', number: 3, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 4, area: 'CIKUPA', number: 4, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 5, area: 'SERPONG', number: 5, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 6, area: 'TELUK NAGA', number: 6, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },
    { id: 7, area: 'UP2D JATENG', number: 7, jlh_gangguan: 0, keterangan: 'NIHIL', date: '2024-11-19', },


  ];

  const [searchDate, setSearchDate] = useState<string>(moment().format('YYYY-MM-DD'));
  const [filterDate, setFilterDate] = useState<string>(moment().format('YYYY-MM-DD')); // Default: hari ini
  const [filteredData, setFilteredData] = useState<any[]>([]);

  useEffect(() => {
    setFilteredData(DUMMY_DATA); // Set data awal
  }, []);

  useEffect(() => {
    if (filterDate) {
      const filtered = DUMMY_DATA.filter(item => item.date === filterDate);
      setFilteredData(filtered);
    }
  }, [filterDate]);

  const handleFilter = () => {
    setFilterDate(searchDate); // Terapkan filter dari input
    console.log('Filter diterapkan dengan tanggal:', searchDate); // Menampilkan nilai filter yang diterapkan
    console.log('Data setelah difilter:', filteredData); // Menampilkan data yang difilter
  };

  const pathexcel = `/static/file/RekapData/lap_ggn2024-11-26.xlsx`;

  return (
    <>
      <Row>
        <Col md={12} className='mb-4 mt-4 position-static'>
          <Card className='card-widget position-static'>
            <Card.Body>

              <Form className="d-flex align-items-center mb-3">
                <Col md={2} className="mb-0 mt-0">
                  <Form.Group controlId="filterDate" className="me-3">
                    <Form.Label>Filter Tanggal</Form.Label>
                    <Form.Control
                      type="date"
                      placeholder="YYYY-MM-DD"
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
                columnsConfig={GANGGUAN_PENYULANG_HARIAN_JQX()}
                // primaryKey={tabActiveConf.primaryKey}
                tabActive={'beban_perjam'}
                dummyExcelFile={pathexcel}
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
