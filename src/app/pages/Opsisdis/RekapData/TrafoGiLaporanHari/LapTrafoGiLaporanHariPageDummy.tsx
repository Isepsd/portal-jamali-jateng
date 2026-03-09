import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { GANGGUAN_TRAFOGI_HARI_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapTrafoGiLaporanHariPageDummy() {


  const DUMMY_DATA = [
    { id: 1, trafo_gi: 'ALAM SUTERA-TRAFO1', number: 1, sktm01: 0, sktm02: 0, sktm03: 1, sktm04: 0, sktm05: 0, sktm06: 0, sktm07: 0, sktm08: 0, sktm09: 0, sktm10: 1, sktm11: 0, sktm12: 1, jlh: 3, date: '2024-11-20', },
    { id: 2, trafo_gi: 'ALAM SUTERA-TRAFO2', number: 2, sktm01: 0, sktm02: 0, sktm03: 0, sktm04: 0, sktm05: 0, sktm06: 1, sktm07: 0, sktm08: 1, sktm09: 0, sktm10: 0, sktm11: 0, sktm12: 0, jlh: 2, date: '2024-11-20', },
    { id: 3, trafo_gi: 'ALAM SUTERA-TRAFO3', number: 3, sktm01: 0, sktm02: 0, sktm03: 0, sktm04: 0, sktm05: 1, sktm06: 0, sktm07: 0, sktm08: 0, sktm09: 1, sktm10: 0, sktm11: 0, sktm12: 1, jlh: 2, date: '2024-11-20', },

    { id: 1, trafo_gi: 'ALAM SUTERA-TRAFO1', number: 1, sktm01: 1, sktm02: 0, sktm03: 1, sktm04: 1, sktm05: 0, sktm06: 0, sktm07: 0, sktm08: 0, sktm09: 0, sktm10: 1, sktm11: 0, sktm12: 1, jlh: 5, date: '2024-11-19', },
    { id: 2, trafo_gi: 'ALAM SUTERA-TRAFO2', number: 2, sktm01: 1, sktm02: 0, sktm03: 1, sktm04: 0, sktm05: 0, sktm06: 0, sktm07: 0, sktm08: 0, sktm09: 0, sktm10: 1, sktm11: 0, sktm12: 1, jlh: 4, date: '2024-11-19', },
    { id: 3, trafo_gi: 'ALAM SUTERA-TRAFO3', number: 3, sktm01: 1, sktm02: 0, sktm03: 1, sktm04: 0, sktm05: 0, sktm06: 0, sktm07: 0, sktm08: 0, sktm09: 0, sktm10: 1, sktm11: 0, sktm12: 1, jlh: 4, date: '2024-11-19', },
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

  const pathexcel = `/static/file/RekapData/report_harian_gangguan_trafo.xlsx`;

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
                columnsConfig={GANGGUAN_TRAFOGI_HARI_JQX()}
                // primaryKey={tabActiveConf.primaryKey}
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
