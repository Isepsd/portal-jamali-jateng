import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { LAP_SIAGA1JTM_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function Siaga1JTMPageJQDummy() {


    const DUMMY_DATA = [
        { id: 1, area_jaringan: 'BANTEN SELATAN', number: 1, rownum: 1, gi: 'KOPO', feeder: 'ANGGUR', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 2, area_jaringan: 'BANTEN SELATAN', number: 2, rownum: 2, gi: 'BAYAH', feeder: 'SINAGAR', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 3, area_jaringan: 'BANTEN SELATAN', number: 3, rownum: 3, gi: 'MENES', feeder: 'PAGELARAN', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 1, area_jaringan: 'BANTEN UTARA', number: 1, rownum: 1, gi: 'CILEGON LAMA', feeder: 'NIKEL', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 2, area_jaringan: 'BANTEN UTARA', number: 2, rownum: 2, gi: 'CILEGON BARU', feeder: 'BERING', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 3, area_jaringan: 'BANTEN UTARA', number: 3, rownum: 3, gi: 'SURALAYA', feeder: 'UDIKLAT', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },

        { id: 1, area_jaringan: 'BANTEN SELATAN', number: 1, rownum: 1, gi: 'RANGKASBITUNG BARU', feeder: 'CIBADAK', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 2, area_jaringan: 'BANTEN SELATAN', number: 2, rownum: 2, gi: 'KOPO', feeder: 'KECAPI', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 3, area_jaringan: 'BANTEN SELATAN', number: 3, rownum: 3, gi: 'MENES', feeder: 'WISATA', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 1, area_jaringan: 'BANTEN UTARA', number: 1, rownum: 1, gi: 'ASAHIMAS', feeder: 'MODERN', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 2, area_jaringan: 'BANTEN UTARA', number: 2, rownum: 2, gi: 'SERANG', feeder: 'GURITA', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 3, area_jaringan: 'BANTEN UTARA', number: 3, rownum: 3, gi: 'SALIRA INDAH', feeder: 'LILY', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
    ]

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

    const pathexcel = `/static/file/RekapData/LAPORAN_SIAGA_1_JTM.xlsx`;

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
                                columnsConfig={LAP_SIAGA1JTM_JQX()}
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
