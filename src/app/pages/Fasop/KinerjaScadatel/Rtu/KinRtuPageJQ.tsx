import React, { useEffect, useState ,useRef} from 'react';

/** CONFIG */
import CpointUpload from './CpointUpload'
import { SCADATEL_KINERJA_RTU_BULAN_COLUMN_JQX } from "@app/configs/react-table/fasop/scadatel-column";
import { Card, Col, Row } from 'react-bootstrap';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';
import 'jqwidgets-scripts/jqwidgets/jqxtabs';

import KinRtuDetailPage from './KinRtuDetailPage';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
// import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import Filter from './Filter';
import moment from 'moment';
import CardWidget from '@app/components/Card/CardWidget';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
export default function KinRtuPageJQ() {
  const [modal, setModal] = useState<any>({
    approved: false,
    size: 'lg',   
    title: `Upload From Excel`,
  });
  const onShowModal = () => {
    setModal((prev: any) => ({ ...prev, show: true }));
  };
  // const [roleActions, setRoleActions] = useState<any>({});
  const dataSelected = useRef<any>();
  const [roleActions, setRoleActions] = useState<any>({});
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
        dcc: item?.dcc,
        up3: item?.up3,
        kinerja: 1
  
      });
    });
    return dataTableValue;
  }

  const [filterValues] = useState<any>({
    datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
    datum_range_before: moment().format("YYYY-MM-DD") ,
    
  });

  // const handleFilterChange = (newFilterValues: any) => {
  //     setFilterValues(newFilterValues);
  // };

  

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
  const handleClose = () => {
    // Close all modals
    setModal((prevState: any) => ({ ...prevState, show: false }));
   
   

    // Remove the `id` parameter from the URL search parameters
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.delete('id');
    const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
    window.history.replaceState({}, '', newUrl);
  };

  useEffect(() => {
    let roleAccess = ROLE_ACCESS("rtu");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, 'view'),
      update: ROLE_ACTION(roleAccess, 'update'),
    };
    setRoleActions(roleAct);
    console.log('roleAct', roleAct);
  }, []);

  // Initialize jqxTabs
  useEffect(() => {
    const tabs = document.getElementById('tabs');
    if (tabs) {
      (window as any).jqwidgets.createInstance(tabs, 'jqxTabs', { theme: "light", reorder: true });
    }

  }, []);


  return (
    <>
            <CardWidget title='FILTER'>
            <Filter />
            </CardWidget>
            <div style={{ margin: '20px' }}>
      <div id="tabs">
        <ul style={{ marginLeft: 10 }} key="1">
        
        <li><i className="fa-solid fa-server"></i> RTU</li>
          {/* <li><i className="fa-solid fa-business-time"></i> Konfigurasi Retency</li> */}
        </ul>
       
        <div key="2">
          <TableDataJqxGridNew
            
            //TABLE DATA
            path={API_PATH().fasop.kinerja.digital}
            filterParams={{  rekap_kinerja: 1,
              id_induk_pointtype: '3d391819-4288-4699-80f4-7ebd5ae0d733',...filterValues}}
            dataFieldsColsConfig={SCADATEL_KINERJA_RTU_BULAN_COLUMN_JQX()}
            primaryKey={'id_pointtype'}
            respDataApi={handleRespDataApi}
            filterable={true}
            uploadbtn={roleActions.update}
            onShowModal={onShowModal} // Show modal on action
            onRowSelected={handleCheckedRows}
            exportbtn={true}
          />
        <ModalFormWO modalProps={{ ...modal, setShow: handleClose }}>
        <CpointUpload exporttemplatebtn={true} handleClose={handleClose} dataSelected={dataSelected} filterParams={filterValues} />
        </ModalFormWO>
<hr className='my-4' />

<Row>
    <Col md={12} className='mb-4'>
        <Card className='card-widget'>
            <Card.Header > Detail RTU {dataSelected?.current?.path1}</Card.Header>
            <KinRtuDetailPage 
             filterParams={{ path1: detailspath1 ? detailspath1 : null,path2: detailspath2,path3: detailspath3,path4: detailspath4,path5: detailspath5,point_number: detailspoint_number, nama_pointtype: detailsnama_pointtype}} 
             filterValues={filterValues} 
             />
        </Card>
    </Col>
</Row>
        </div>

      </div>
      </div>
    </>
  );
}