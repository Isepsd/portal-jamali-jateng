import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import FilterDownloadLaporanBeban from './FilterDownloadLaporanBeban';
import FilterCopyWaHarian from './FilterCopyWaHarian';
import FilterCopyWaMingguan from './FilterCopyWaMingguan';
// import CardWidget from "@app/components/Card/CardPage";


export default function DownloadLaporanBebanTegPage() {



  return (
    <>
      {/* Filter download laporan di atas */}
      <Row className='mb-4'>
        <FilterDownloadLaporanBeban />
      </Row>

      {/* Row untuk filter WhatsApp */}
      <Row>
        <Col md={3} className='mb-4'>
          <Card className='card-widget'>
            <Card.Header className='text-uppercase'>
              FILTER COPY WHATSAPP HARIAN
            </Card.Header>
            <Card.Body>
              <FilterCopyWaHarian />
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} className='mb-4'>
          <Card className='card-widget'>
            <Card.Header className='text-uppercase'>
              FILTER COPY WHATSAPP MINGGUAN
            </Card.Header>
            <Card.Body>
              <FilterCopyWaMingguan />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}