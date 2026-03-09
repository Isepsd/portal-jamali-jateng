// /* eslint-disable no-unused-vars, @typescript-eslint/no-unused-vars */

import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import axios from 'axios';

import TopBarLoader from '@app/components/Loader/TopBarLoader';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import MonitoringProses from './MonitoringProses';
import ServerStatus from './ServerStatus';

import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';


export default function MonitoringSistemPage() {
    const [roleActions, setRoleActions] = useState<any>({});
    const [loading, setLoading] = useState(false);
    const source = axios.CancelToken.source();
    const [dataInfo, setDataInfo] = useState<any>([]);
    const [dataInfoSistem, setDataInfoSistem] = useState<any>([]);
    const [activeTab, setActiveTab] = useState<string>('');
    const tabnya: any = [
        { nama: "SCADA" },
        { nama: "KAFKA" },
        { nama: "KINERJA/KALKULASI" },
    ]
    const [activeTabMon, setActiveTabMon] = useState<string>(tabnya[0].nama);


    const getAllData = async () => {
        setLoading(true);
        try {
            const req: any = await getAllByPath(API_PATH().admin.monitoring_sistem, { page: -1, limit: -1 }, source.token);
            const { results } = req;
            setDataInfo(results);

            setLoading(false);
        } catch (err: any) {
            setLoading(false);
        }
    }


    const handleOnclick = (data: any) => {
        setLoading(true);
        setActiveTab(data.name);
        setDataInfoSistem(data);
        setLoading(false);
    }

    useEffect(() => {
        if (dataInfo.length > 0) {
            setActiveTab(dataInfo[0].name);
            setDataInfoSistem(dataInfo[0]);
        }
    }, [dataInfo]);


    useEffect(() => {
        let roleAccess = ROLE_ACCESS("gardu-distribusi");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),
            create: ROLE_ACTION(roleAccess, 'create'),
            update: ROLE_ACTION(roleAccess, 'update'),
            delete: ROLE_ACTION(roleAccess, 'delete'),
        };
        setRoleActions(roleAct);

        getAllData();
        return () => {
            source.cancel('Request cancelled');
        };
    }, []);



    return (
        <>
            {roleActions.view && (
                <>
                    <Card>
                        <TopBarLoader isLoading={loading} />
                        <Card.Header>
                            <Row className="align-items-center my-1">
                                <Col xs={6}>
                                    <strong className="my-3" style={{ fontSize: '1.15rem' }}>
                                        SERVER STATUS
                                    </strong>
                                </Col>
                                <Col xs={6} className="text-end">
                                    {dataInfo && dataInfo.map((server: any) => (
                                        <Button
                                            key={server.id_server}
                                            variant={activeTab === server.name ? 'primary' : 'light'}
                                            className="me-2"
                                            onClick={() => handleOnclick(server)}
                                        >
                                            {server.name}
                                        </Button>
                                    ))}
                                </Col>
                            </Row>
                        </Card.Header>
                    </Card>

                    <ServerStatus datainfo={dataInfoSistem} />

                    <Card className='my-4'>
                        <Card.Header>
                            <Row className="align-items-center my-1">
                                <Col xs={6}>
                                    <strong className="my-3" style={{ fontSize: '1.15rem' }}>
                                        MONITORING PROSES
                                    </strong>
                                </Col>
                                <Col xs={6} className="text-end">
                                    {tabnya && tabnya.map((dewa: any) => (
                                        <Button
                                            key={dewa.nama}
                                            variant={activeTabMon === dewa.nama ? 'primary' : 'light'}
                                            className="me-2"
                                            onClick={() => setActiveTabMon(dewa.nama)}
                                        >
                                            {dewa.nama}
                                        </Button>
                                    ))}
                                </Col>
                            </Row>
                        </Card.Header>
                        <Card.Body>
                            <MonitoringProses />
                        </Card.Body>
                    </Card>
                </>
            )};
        </>
    );
}
