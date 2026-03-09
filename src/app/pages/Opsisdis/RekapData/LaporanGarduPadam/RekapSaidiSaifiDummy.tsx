import React, { useState, useEffect } from 'react';
import { Card, Col, Row, Form, Button, Tabs, Tab } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

/** CONFIGS */
import { REKAP_SAIFI_JQX, REKAP_SAIDI_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** LIBRARY */
import moment from 'moment';

export default function RekapSaidiSaifiDummy() {
    const DUMMY_DATA_SAIFI = [
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 14508, padam0: 12456, padam1: 546, padam2: 57, padam3: 0, padam4: 0, padam5: 0, number: 1, years: 2023 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 14508, padam0: 23112, padam1: 654, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2023 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 14508, padam0: 13456, padam1: 5687, padam2: 2587, padam3: 458, padam4: 311, padam5: 54, number: 3, years: 2023 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 14508, padam0: 11234, padam1: 11, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2023 },
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 15029, padam0: 14220, padam1: 647, padam2: 57, padam3: 0, padam4: 0, padam5: 0, number: 1, years: 2024 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 15029, padam0: 13311, padam1: 65, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2024 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 15029, padam0: 10567, padam1: 4355, padam2: 1987, padam3: 234, padam4: 111, padam5: 34, number: 3, years: 2024 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 15029, padam0: 7880, padam1: 11, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2024 },
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 1, years: 2025 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2025 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 3, years: 2025 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2025 },
    ];

    const DUMMY_DATA_SAIDI = [
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 14508, padam0: 14320, padam1: 14320, padam2: 14320, padam3: 14320, padam4: 14320, padam5: 14320, number: 1, years: 2023 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 14508, padam0: 23112, padam1: 654, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2023 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 14508, padam0: 13456, padam1: 5687, padam2: 2587, padam3: 458, padam4: 311, padam5: 54, number: 3, years: 2023 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 14508, padam0: 11234, padam1: 11, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2023 },
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 15029, padam0: 12341, padam1: 345, padam2: 34, padam3: 0, padam4: 0, padam5: 0, number: 1, years: 2024 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 15029, padam0: 5643, padam1: 21, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2024 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 15029, padam0: 12345, padam1: 4333, padam2: 2445, padam3: 435, padam4: 268, padam5: 68, number: 3, years: 2024 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 15029, padam0: 9632, padam1: 345, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2024 },
        { id: 1, gangguan: 'Gangguan Pembangkit', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 1, years: 2025 },
        { id: 2, gangguan: 'Gangguan Transmisi', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 2, years: 2025 },
        { id: 3, gangguan: 'Gangguan Penyulang', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 3, years: 2025 },
        { id: 4, gangguan: 'Gangguan Gardu', gardu: 15109, padam0: 0, padam1: 0, padam2: 0, padam3: 0, padam4: 0, padam5: 0, number: 4, years: 2025 },
    ];

    const [searchYear, setSearchYear] = useState<string>(moment().format('YYYY'));
    const [filterYear, setFilterYear] = useState<string>(moment().format('YYYY'));
    const [filteredDataSaidi, setFilteredDataSaidi] = useState<any[]>([]);
    const [filteredDataSaifi, setFilteredDataSaifi] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<string>('saidi'); // Default tab

    useEffect(() => {
        setFilteredDataSaidi(DUMMY_DATA_SAIDI);
        setFilteredDataSaifi(DUMMY_DATA_SAIFI);
    }, []);

    useEffect(() => {
        if (filterYear) {
            const filteredSaidi = DUMMY_DATA_SAIDI.filter(item => item.years.toString() === filterYear);
            const filteredSaifi = DUMMY_DATA_SAIFI.filter(item => item.years.toString() === filterYear);
            setFilteredDataSaidi(filteredSaidi);
            setFilteredDataSaifi(filteredSaifi);
        }
    }, [filterYear]);

    const handleFilter = () => {
        setFilterYear(searchYear);
    };

    const pathexcelsaidi = `/static/file/RekapData/saidi.xlsx`;
    const pathexcelsaifi = `/static/file/RekapData/saifi.xlsx`;


    return (
        <>
            <Row>
                <Col md={12} className="mb-4 mt-4 position-static">
                    <Card className="card-widget position-static">
                        <Card.Body>
                            <Form className="d-flex align-items-center mb-3">
                                <Col md={2} className="mb-0 mt-0">
                                    <Form.Group controlId="filterYear" className="me-3">
                                        <Form.Label>Filter Tahun</Form.Label>
                                        <Form.Control
                                            type="number"
                                            min="2000"
                                            max={moment().year()}
                                            value={searchYear}
                                            onChange={(e) => setSearchYear(e.target.value)}
                                        />
                                    </Form.Group>
                                </Col>
                                <Button variant="primary" className="mt-auto ms-2" onClick={handleFilter}>
                                    Filter
                                </Button>
                            </Form>
                            <hr />
                        </Card.Body>
                        <Card.Body>
                            <Tabs
                                id="saidi-saifi-tabs"
                                activeKey={activeTab}
                                onSelect={(key) => {
                                    if (key) {
                                        setActiveTab(key); // Hanya set jika key bukan null/undefined
                                    }
                                }}
                                className="mb-3"
                            >
                                <Tab eventKey="saidi" title="SAIDI">
                                    <DynamicBebanAreaTable
                                        pathService={null}
                                        dataDummy={filteredDataSaidi}
                                        columnsConfig={REKAP_SAIDI_JQX()}
                                        tabActive="saidi"
                                        dummyExcelFile={pathexcelsaidi}
                                    // label="beban_uid"
                                    />
                                </Tab>
                                <Tab eventKey="saifi" title="SAIFI">
                                    <DynamicBebanAreaTable
                                        pathService={null}
                                        dataDummy={filteredDataSaifi}
                                        columnsConfig={REKAP_SAIFI_JQX()}
                                        tabActive="saifi"
                                        dummyExcelFile={pathexcelsaifi}
                                    // label="beban_uid"
                                    />
                                </Tab>
                            </Tabs>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </>
    );
}
