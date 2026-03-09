import React, { useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import moment from 'moment';
import GrafikKomulatifUP2DBANTEN from '@app/modules/Dashboard/GrafikKomulatifUP2DBANTEN';
// import GrafikKomulatifUP2DBANTENInfo from '@app/modules/Dashboard/GrafikKomulatifUP2DBANTENInfo';
import Filter from './Filter';
// import StatisticKinerjaScadaUP2DBANTEN from '@app/modules/Dashboard/StatisticKinerjaScadaUP2DBANTEN';
import CardWidget from '@app/components/Card/CardWidget';
import { nanoid } from '@reduxjs/toolkit';

import {
  CONFIG_GRAFIK_KOMULATIF,
} from '@app/configs/kinerja-scada-UP2D.config';

export default function KinerjaScadaPage() {

  const [grafikKomulatif] = useState<any>(CONFIG_GRAFIK_KOMULATIF);


  const [filterValues, setFilterValues] = useState<any>({
    kinerja_scada: 'SCADA',
    nama_induk_pointtype: 'RTU',
    tahun: moment().format('YYYY'),
    bulan:'',
  });

  const handleFilterChange = (newFilterValues: any) => {
    setFilterValues(newFilterValues);
  };



  const pathMap:any = {
    SCADA: 'dashboard_up2d_banten.kinerja_scada',
    RC: 'dashboard_up2d_banten.kinerja_rc',
    TRIP: 'dashboard_up2d_banten.kinerja_trip',
  };

  const getPathBasedOnKinerjaScada = (basePath: string) => {
    return pathMap[filterValues.kinerja_scada] || `${basePath}.default`; // Default path or handle unknown cases
  };

  return (
    <>
      <CardWidget title='Filter'>
        <Filter onFilterChange={handleFilterChange} />
      </CardWidget>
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
          {grafikKomulatif?.map((item: any) => (
            <div className='mb-2' key={nanoid()}>
              <GrafikKomulatifUP2DBANTEN
                path={getPathBasedOnKinerjaScada(item?.basePath)} // Update path dynamically
                title={item?.title}
                filterParams={{ ...item?.filterParams, ...filterValues }}
              />
            </div>
          ))}
        </Col>
      </Row>
    </>
  );
}
