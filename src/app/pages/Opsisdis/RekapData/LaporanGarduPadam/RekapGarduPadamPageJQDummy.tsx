import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { REKAP_GARDU_PADAM_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function RekapGarduPadamPageJQDummy() {


    const DUMMY_DATA = [
        { id: 1, area_jaringan: 'SERPONG', number: 1, rownum: 1, gi: 'CILEDUG', no_trafo: 'TRAFO 1', penyulang: 'BIMBING', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-20', },
        { id: 2, area_jaringan: 'SERPONG', number: 2, rownum: 2, gi: 'CILEDUG', no_trafo: 'TRAFO 1', penyulang: 'BIMBING', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-20', },
        { id: 3, area_jaringan: 'SERPONG', number: 3, rownum: 3, gi: 'CILEDUG', no_trafo: 'TRAFO 1', penyulang: 'BIMBING', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-20', },

        { id: 1, area_jaringan: 'SERPONG', number: 1, rownum: 1, gi: 'KOPO', no_trafo: 'TRAFO 1', penyulang: 'ANGGUR', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-21', },
        { id: 2, area_jaringan: 'SERPONG', number: 2, rownum: 2, gi: 'BAYAH', no_trafo: 'TRAFO 2', penyulang: 'SINAGAR', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-21', },
        { id: 3, area_jaringan: 'SERPONG', number: 3, rownum: 3, gi: 'MENES', no_trafo: 'TRAFO 3', penyulang: 'PAGELARAN', gardu: 'TG232C', jam_padam: '2024-08-19 14:53:00', jam_nyala: '2024-08-21 14:53:00', lama_padam: 20000, kondisi: 'D', date: '2024-11-21', },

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

    const pathexcel = `/static/file/RekapData/rpt_ggn_gardu_padam.xlsx`;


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
                                columnsConfig={REKAP_GARDU_PADAM_JQX()}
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
