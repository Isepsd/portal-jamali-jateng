/* eslint-disable no-unused-vars, @typescript-eslint/no-unused-vars */

import React, { useState, useEffect } from 'react';
import Speedometer from './Speedometer';
import { Card, Row, Col, ProgressBar } from 'react-bootstrap';
import { getAllByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import axios from 'axios';
import TopBarLoader from '@app/components/Loader/TopBarLoader';

interface ServerStatusProps {
    datainfo: any;
}

function ServerStatus({ datainfo }: ServerStatusProps) {
    const source = axios.CancelToken.source();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<any>(null); // Change initial state to null

    const getInfoSistem = async () => {
        setLoading(true);
        try {
            const req: any = await getAllByPath(API_PATH().admin.info_sistem, { id_server: datainfo.id_server }, source.token);
            const { results } = req;
            console.log(results[0]);
            setData(results[0]); // Expecting results[0] to contain the data object

            setLoading(false);
        } catch (err: any) {
            setLoading(false);
            console.error("Error fetching system info:", err); // Log the error for debugging
        }
    }

    useEffect(() => {
        getInfoSistem();
    }, [datainfo]);

    useEffect(() => {
        const interval = setInterval(() => {
            getInfoSistem();
        }, 15000); // Update every 15 seconds

        return () => clearInterval(interval);
    }, [datainfo]);

    return (
        <>
            <Row className="my-3">
                <TopBarLoader isLoading={loading} />
                {/* Health Section */}
                <Col xs={12} md={4}>
                    <Card>
                        <Card.Body>
                            <h5 className="fw-bold">Health {datainfo.name}</h5>
                            <p><strong>Uptime: {data?.uptime ?? "Loading..."}</strong></p>

                            {data?.storage && data.storage.length > 0 ? ( // Check if data and storage exist
                                data.storage.map((drive: any, index: number) => {
                                    const used = drive.size - drive.free;
                                    const percentUsed = (used / drive.size) * 100;

                                    return (
                                        <Col xs={12} md={12} key={index}>
                                            <Card className="mb-3">
                                                <Card.Body>
                                                    <h5 className="fw-bold"> Drive {drive.deviceid}</h5>
                                                    <ProgressBar
                                                        now={percentUsed}
                                                        label={`${used.toFixed(1)} GB used`}
                                                        style={{ height: '20px' }} // Increase height of the progress bar
                                                        variant={percentUsed <= 10 ? 'danger' : 'primary'} // Change color based on usage
                                                    />
                                                    <p className="mt-2">{`${drive.free} GB free of ${drive.size} GB`}</p>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    );
                                })
                            ) : (
                                <p>No storage information available.</p>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Resource Section */}
                <Col xs={12} md={8}>
                    <Card>
                        <Card.Body>
                            <h5 className="fw-bold">Resource Usage {datainfo.name}</h5>
                            <div className="text-center">
                                <Row>
                                    {data?.processor && (
                                        <Col xs={12} md={6}>
                                            <Speedometer title={data.processor.title} value={data.processor.percent} max={100} label={`of ${data.processor.numberofcores} CPU(s)`} />
                                        </Col>
                                    )}
                                    {data?.ram && (
                                        <Col xs={12} md={6}>
                                            <Speedometer title={data.ram.title} value={data.ram.percent} max={100} label={`${data.ram.free} GiB of ${data.ram.total} GiB`} />
                                        </Col>
                                    )}
                                </Row>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </>
    );
}

export default ServerStatus;
