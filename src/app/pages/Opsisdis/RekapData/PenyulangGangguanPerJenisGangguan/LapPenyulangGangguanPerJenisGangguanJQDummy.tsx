import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { GANGGUAN_PENYULANG_JENIS_GANGGUAN_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapPenyulangGangguanPerJenisGangguanJQDummy() {


    const DUMMY_DATA = [
        { id: 1, area_jaringan: 'BANTEN SELATAN', number: 1, valid: true, bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', statuslistrik: 'ON', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'KOPO', feeder: 'ANGGUR', keterangan: 'NIHIL', status_penyulang: 'EXPRESS', jenis_jaringan: 'SKTM', cb_out_status: 'TRIP', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 2, area_jaringan: 'BANTEN UTARA', number: 2, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'BAYAH', feeder: 'SINAGAR', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', cb_out_status: 'TRIP', penyebab_ggn: 'CT', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 3, area_jaringan: 'CIKOKOL', number: 3, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'MENES', feeder: 'PAGELARAN', keterangan: 'NIHIL', status_penyulang: 'EXPRESS', jenis_jaringan: 'SKUM', cb_out_status: 'TRIP', penyebab_ggn: 'CT', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 4, area_jaringan: 'CIKUPA', number: 4, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'CILEGON LAMA', feeder: 'NIKEL', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 5, area_jaringan: 'SERPONG', number: 5, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'CILEGON BARU', feeder: 'BERING', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', penyebab_ggn: 'TRAFO', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 6, area_jaringan: 'TELUK NAGA', number: 6, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'SURALAYA', feeder: 'UDIKLAT', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKUM', cb_out_status: 'TRIP', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 7, area_jaringan: 'UP2D JATENG', number: 7, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'RANGKASBITUNG BARU', feeder: 'CIBADAK', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', cb_out_status: 'TRIP', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-20', },
        { id: 1, area_jaringan: 'BANTEN SELATAN', number: 8, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'KOPO', feeder: 'KECAPI', keterangan: 'NIHIL', status_penyulang: 'EXPRESS', jenis_jaringan: 'SKTM', cb_out_status: 'TRIP', penyebab_ggn: 'MISDIG', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 2, area_jaringan: 'BANTEN UTARA', number: 9, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'MENES', feeder: 'WISATA', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', cb_out_status: 'TRIP', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 3, area_jaringan: 'CIKOKOL', number: 10, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'ASAHIMAS', feeder: 'MODERN', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SUTM', cb_out_status: 'TRIP', penyebab_ggn: 'SKTM', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 4, area_jaringan: 'CIKUPA', number: 11, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'SERANG', feeder: 'GURITA', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', penyebab_ggn: 'MISDIG', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 5, area_jaringan: 'SERPONG', number: 12, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'SALIRA INDAH', feeder: 'LILY', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SUTM', penyebab_ggn: 'MISDIG', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 6, area_jaringan: 'TELUK NAGA', number: 13, statuslistrik: 'ON', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'MENES', feeder: 'PAGELARAN', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', penyebab_ggn: 'MISDIG', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },
        { id: 7, area_jaringan: 'UP2D JATENG', number: 14, statuslistrik: 'OFF', bagian: 'BANTEN', no_ggn: '01529/01.G/54.UP2D/2024', jlh_gangguan: 0, jam_padam: '2024-11-22 14:03:00', tgl_nyala_jaringan: '2024-11-22 14:08:00', gi: 'ASAHIMAS', feeder: 'MODERN', keterangan: 'NIHIL', status_penyulang: 'BERBEBAN', jenis_jaringan: 'SKTM', penyebab_ggn: 'MISDIG', sisi_ggn: 'AREA JARINGAN', dispatcher1: 'Dispacther 1', dispatcher2: 'Dispatcher 2', pengawas: 'PENGAWAS', date: '2024-11-19', },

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

    const pathexcel = `/static/file/RekapData/lap_penyulang_jenis.xlsx`;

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
                                columnsConfig={GANGGUAN_PENYULANG_JENIS_GANGGUAN_JQX()}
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
