import React, { useEffect, useState ,useRef} from 'react';

/** CONFIG */
import { SCADATEL_KINERJA_RTU_BULAN_COLUMN_JQX } from "@app/configs/react-table/fasop/scadatel-column";
import { Card, Col, Row } from 'react-bootstrap';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
import 'jqwidgets-scripts/jqwidgets/jqxtabs';

import KinRtuDetailPage from './KinRtuDetailPage';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';


export default function KinRtuPageJQ() {
  // const [roleActions, setRoleActions] = useState<any>({});
  const dataSelected = useRef<any>();
  const [detailspath1, setDetailspath1] = useState<any>();
  const [detailspath2, setDetailspath2] = useState<any>();
const [detailspath3, setDetailspath3] = useState<any>();
const [detailspath4, setDetailspath4] = useState<any>();
const [detailspath5, setDetailspath5] = useState<any>();
const [detailspoint_number, setDetailspoint_number] = useState<any>();
const [detailsnama_pointtype, setDetailsnama_pointtype] = useState<any>();
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        number: item?.number,
        point_number: item?.point_number,
        nama_pointtype: item?.nama_pointtype,
        path1: item?.path1,
        path2: item?.path2,
        path3: item?.path3,
        path4: item?.path4,
        poin: item?.poin,
        durasi_alltime: item?.durasi_alltime,
        durasi_uptime: item?.durasi_uptime,
        durasi_downtime: item?.durasi_downtime,
        avability: item?.avability,
        avability_rekon: item?.avability_rekon,
        nama_dcc: item?.nama_dcc,
        nama_up3: item?.nama_up3,
        kinerja: 1
  
      });
    });
    return dataTableValue;
  }





  const handleCheckedRows = (data: any) => {
    dataSelected.current = data.current;
    setDetailspath1(dataSelected?.current.path1);
    setDetailspath2(dataSelected?.current.path2);
    setDetailspath3(dataSelected?.current.path3);
    setDetailspath4(dataSelected?.current.path4);
    setDetailspath5(dataSelected?.current.path5);
    setDetailspoint_number(dataSelected?.current.point_number);
    setDetailsnama_pointtype(dataSelected?.current.nama_pointtype);
  }
  // const handleCheckedRows2 = (data: any) => {
  //     return data;
  // }

  // Initialize jqxTabs
  useEffect(() => {
    const tabs = document.getElementById('tabs');
    if (tabs) {
      (window as any).jqwidgets.createInstance(tabs, 'jqxTabs', { theme: "light", reorder: true });
    }

  }, []);


  return (
    <>

            <div id="tabs">
                <ul style={{ marginLeft: 10 }} key="1">
                    <li><i className="fa-solid fa-server"></i> Konfigurasi Aplikasi Sync</li>
                    <li><i className="fa-solid fa-business-time"></i> Konfigurasi Retency</li>
                </ul>
                <div key="2">
          <TableDataJqxGridNew
            
            //TABLE DATA
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{  rekap_kinerja: 1,
              id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
            dataFieldsColsConfig={SCADATEL_KINERJA_RTU_BULAN_COLUMN_JQX()}
            primaryKey={'id_pointtype'}
            respDataApi={handleRespDataApi}
            filterable={true}
            onRowSelected={handleCheckedRows}
            exportbtn={true}
          />

      <hr className='my-4' />

          <Row>
              <Col md={12} className='mb-4'>
                  <Card className='card-widget'>
                      <Card.Header > Detail RTU {dataSelected?.current?.path1}</Card.Header>
                      <KinRtuDetailPage 
                      filterParams={{ path1: detailspath1 ? detailspath1 : null,path2: detailspath2,path3: detailspath3,path4: detailspath4,path5: detailspath5,point_number: detailspoint_number, nama_pointtype: detailsnama_pointtype}} 
                      //  filterValues={filterValues} 
                      />
                  </Card>
              </Col>
          </Row>
        </div>
        <div key="3">
        <TableDataJqxGridNew
            
            //TABLE DATA
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{  rekap_kinerja: 1,
              id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733'}}
            dataFieldsColsConfig={SCADATEL_KINERJA_RTU_BULAN_COLUMN_JQX()}
            primaryKey={'id_pointtype'}
            respDataApi={handleRespDataApi}
            filterable={true}
            onRowSelected={handleCheckedRows}
            exportbtn={true}
          />
                </div>
      </div>
  
    </>
  );
}