import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
// import CardWidget from "@app/components/Card/CardPage";


export default function DownloadLaporanBebanTegPage() {



  return (
    <>

      {/* Row untuk filter WhatsApp */}
      <Row>
        <Col md={3} className='mb-4'>
          <Card 
            className='h-100 border-0 shadow-lg rounded-4 overflow-hidden position-relative cursor-pointer transform-hover'
            style={{ 
              transition: 'all 0.4s ease',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
            onClick={() => window.open('https://192.168.7.30/sensor_config.asp?id=0', '_blank')}
          >
              <div className="position-absolute top-0 end-0 p-3">
                <i className="fas fa-arrow-right fs-3 opacity-75"></i>
              </div>
              <Card.Body className='text-center py-5'>
                <i className="fa fa-desktop fa-4x mb-3"></i>
                <h4 className='mb-2'>EMS Ruang Server</h4>
                <p className='mb-0 opacity-90'>Buka EMS di browser</p>
              </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}