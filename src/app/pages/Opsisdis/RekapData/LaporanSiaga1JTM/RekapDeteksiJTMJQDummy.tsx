import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { REKAP_DETEKSI_JTM_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function RekapDeteksiJTMJQDummy() {


    const DUMMY_DATA = [
        { id: 1, area_jaringan: 'BANTEN SELATAN', number: 1, rownum: 1, gi: 'KOPO', feeder: 'ANGGUR', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 2, area_jaringan: 'BANTEN SELATAN', number: 2, rownum: 2, gi: 'BAYAH', feeder: 'SINAGAR', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 3, area_jaringan: 'BANTEN SELATAN', number: 3, rownum: 3, gi: 'MENES', feeder: 'PAGELARAN', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 4, area_jaringan: 'BANTEN UTARA', number: 4, rownum: 1, gi: 'CILEGON LAMA', feeder: 'NIKEL', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 5, area_jaringan: 'BANTEN UTARA', number: 5, rownum: 2, gi: 'CILEGON BARU', feeder: 'BERING', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },
        { id: 6, area_jaringan: 'BANTEN UTARA', number: 6, rownum: 3, gi: 'SURALAYA', feeder: 'UDIKLAT', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-20', },

        { id: 7, area_jaringan: 'BANTEN SELATAN', number: 7, rownum: 1, gi: 'RANGKASBITUNG BARU', feeder: 'CIBADAK', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 8, area_jaringan: 'BANTEN SELATAN', number: 8, rownum: 2, gi: 'KOPO', feeder: 'KECAPI', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 9, area_jaringan: 'BANTEN SELATAN', number: 9, rownum: 3, gi: 'MENES', feeder: 'WISATA', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 10, area_jaringan: 'BANTEN UTARA', number: 10, rownum: 1, gi: 'ASAHIMAS', feeder: 'MODERN', kawasan_wcs: 2, no_ggn: 'TGR0291/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 11, area_jaringan: 'BANTEN UTARA', number: 11, rownum: 2, gi: 'SERANG', feeder: 'GURITA', kawasan_wcs: 2, no_ggn: 'BTN0290/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
        { id: 12, area_jaringan: 'BANTEN UTARA', number: 12, rownum: 3, gi: 'SALIRA INDAH', feeder: 'LILY', kawasan_wcs: 2, no_ggn: 'TGR0294/2024', jam_padam: '2024-08-19 14:53:00', date: '2024-11-19', },
    ]

    const [filterStartDate, setFilterStartDate] = useState<string>("");
    const [filterEndDate, setFilterEndDate] = useState<string>("");
    const [filteredData, setFilteredData] = useState<any[]>([]);

    const startDate = moment(filterStartDate).format('YYYY-MM-DD');
    const endDate = moment(filterEndDate).format('YYYY-MM-DD');
    console.log('Filter datanya: ', filteredData);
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

        // Filter data based on date range
        const filtered = DUMMY_DATA.filter((item) => {
            const tglPadam = moment(item.date, 'YYYY-MM-DD'); // Convert item.tgl_padam to moment
            return tglPadam.isBetween(startDate, endDate, null, '[]'); // Using moment's isBetween method

        });

        setFilteredData(filtered);
        console.log("Filtered Data:", filtered);
    };

    const pathexcel = `/static/file/RekapData/Rekap_Deteksi_SJTM_2024.xlsx`;

    return (
        <>
            <Row>
                <Col md={12} className='mb-4 mt-4 position-static'>
                    <Card className='card-widget position-static'>
                        <Card.Body>

                            <Form className="d-flex align-items-center mb-3">
                                <Col md={2} className="mb-0 mt-0">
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
                                columnsConfig={REKAP_DETEKSI_JTM_JQX()}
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
