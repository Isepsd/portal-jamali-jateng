import React, { useMemo, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
// import moment from 'moment';
import GrafikKomulatifUP2DBANTEN from '@app/modules/Dashboard/GrafikKomulatifUP2DLAPAPKT';
// import GrafikKomulatifUP2DBANTENInfo from '@app/modules/Dashboard/GrafikKomulatifUP2DBANTENInfo';

// import DetailRekapEventPage from './DetailRekapEventPage';
// import StatisticKinerjaScadaUP2DBANTEN from '@app/modules/Dashboard/StatisticKinerjaScadaUP2DBANTEN';
// import CardWidget from '@app/components/Card/CardWidget';
import { nanoid } from '@reduxjs/toolkit';

import {
  CONFIG_GRAFIK_KOMULATIF,
} from '@app/configs/kinerja-scada-UP2D.config';

export default function KinerjaScadaPage({filterParams}:any) {

  const [grafikKomulatif] = useState<any>(CONFIG_GRAFIK_KOMULATIF);
   const pathMap: any = {
  path:"apkt.dashboard_apkt"
};


const memoizedGrafik = useMemo(() => {
    return grafikKomulatif?.map(() => (
      <div className='mb-2' key={nanoid()}>
        <GrafikKomulatifUP2DBANTEN
          path={pathMap?.path}
          title={"Rekap Event Trafo GD Ke PORNAS"}
          filterParams={filterParams}
        />
      </div>
    ));
  }, [grafikKomulatif, pathMap?.path, filterParams]);




  return (
    <>
  
      <hr />
      {/* <Row className='mb-2 gx-2'> */}
        {/* <Col md={12}>
          <CardWidget title='Kinerja SCADA UP2D JATENG'>
            <Row className='gx-1'>
              <Col md='4'>
            
                {updatedBoxBulanan?.map((item: any) => (
                  <Col md={8} key={item?.id || nanoid()} className='mb-2'>
                    <StatisticKinerjaScadaUP2DBANTEN
                      variant={item?.variant}
                      label0='name'
                      path={getPathBasedOnKinerjaScada(item?.basePath)} // Update path dynamically
                      suffix={item?.suffix}
                      filterParams={item?.filterParams}
                      fieldName0='value'
                      subname0='label'
                      fieldName1=''
                      subname1=''
                      fieldName2=''
                      subname2=''
                    />
                  </Col>
                ))}
              </Col>

              <Col md='4'>
               
                {updatedBoxBulananLalu?.map((item: any) => (
                  <Col md={8} key={item?.id || nanoid()} className='mb-2'>
                    <StatisticKinerjaScadaUP2DBANTEN
                      variant={item?.variant}
                      label1='name'
                      path={getPathBasedOnKinerjaScada(item?.basePath)} // Update path dynamically
                      suffix={item?.suffix}
                      filterParams={item?.filterParams}
                      fieldName1='value'
                      subname1='label'
                      fieldName0=''
                      subname0=''
                      fieldName2=''
                      subname2=''
                    />
                  </Col>
                ))}
              </Col>

              <Col md='4'>
                
                {updatedBoxKomulatif?.map((item: any) => (
                  <Col md={8} key={item?.id || nanoid()} className='mb-2'>
                    <StatisticKinerjaScadaUP2DBANTEN
                      variant={item?.variant}
                      label2='name'
                      path={getPathBasedOnKinerjaScada(item?.basePath)} // Update path dynamically
                      suffix={item?.suffix}
                      filterParams={item?.filterParams}
                      fieldName1='value'
                      subname1='label'
                      fieldName0=''
                      subname0=''
                      fieldName2='value'
                      subname2='label'
                    />
                  </Col>
                ))}
              </Col>
            </Row>
          </CardWidget>
        </Col> */}
      {/* </Row> */}

      <hr />
    <Row className='gx-2'>
      <Col md={12} className='mb-4'>
        {memoizedGrafik}
      </Col>
    </Row>
 {/* <DetailRekapEventPage/> */}
    
    
    </>
  );
}
