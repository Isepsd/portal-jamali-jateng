import React, { useEffect, useState ,useRef} from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_REKAP_PADAM_TRAFO_GI} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';
import Filter from './Filter'
/** COMPONENTS */
import { useLocation, useNavigate } from 'react-router-dom';
import TableDataJqxGridNewButton from '@app/modules/Table/TableDataJqxGridNewButtonToolTip';
import ModalFormWO from "@app/components/Modals/ModalFormWO";
// import ModalForm from '@app/components/Modals/ModalForm';
import moment from 'moment';
/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
import UpdateAddOLS from './UpdateAddTrafo'
import UpdateEditOLS from './UpdateEditTrafo'
import { Card, Col, Row } from 'react-bootstrap';
import OlsDeetailPageJQ from './TrafoGIDeetailPageJQ'
import FormUpdateStatus from "./FormUpdateStatus";
import FormUpdateStatusBatch from "./FormUpdateStatusBanyak";
import TableDataListAction from '@app/modules/Table/TableDataListAction';
import styled from 'styled-components';

const StyledCardHeader = styled(Card.Header)`
  background-color: #2aa198; /* Latar belakang hitam */
  color: #fff; /* Teks putih */
  text-transform: uppercase; /* Jika ingin teks uppercase */
  padding: 0.85rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
`;

// const StyledCardHeader = styled.div`
//   background-color: #2aa198;
//   color: #fff;
//   text-transform: uppercase;
//   padding: 0.85rem 1rem;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-top: 0.5rem;
//   margin-bottom: 0.5rem;
// `;


export default function ConfigsPage() {

    const [roleActions, setRoleActions] = useState<any>({});

    const dataSelected = useRef<any>();
    const [detailID,setdetailID] = useState<any>();
    const location = useLocation();
    const navigate = useNavigate();
  
 
    const [modalAdd, setModalAdd] = useState<any>({
      approved: false,
      size: "lg",
      title: `Tambah Data`,
    });

  
    const [modalEdit, setModalEdit] = useState<any>({
      approved: false,
      size: "lg",
      title: `Edit Data`,
    });

    const [modalStatus, setModalStatus] = useState<any>({
      approved: false,
      size: "md",
      title: `Update Status`,
    });

    const [modalStatusBatch, setModalStatusBatch] = useState<any>({
      approved: false,
      size: "md",
      title: `Update StatusBatch`,
    });
    /** MAP DATA FROM API RESPONSE */
   const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
  
      dataTableValue.push({
        ...item,
        number: item.number,
        tanggal:  moment(item.created_at).format('DD-MM-YYYY'),
        no_ggn:item.no_ggn,
        sisi_ggn:item.sisi_ggn,
        keterangan_ggn:item.keterangan_ggn,
        tegangan: item.tegangan,
        jam_masuk: item.jam_masuk,
        jam_normal: item.jam_normal,
        daerah_padam: item.daerah_padam,
        indikasi_rele_trafo: item.indikasi_rele_trafo,
        indikasi_rele_penyulang: item.indikasi_rele_penyulang,
        amper_trafo: item.amper_trafo,
        amper_penyulang: item.amper_penyulang,
        amper_masuk_trafo: item.amper_masuk_trafo,
        amper_masuk_penyulang: item.amper_masuk_penyulang,
        lama_padam: item.lama_padam,
        mva_lost: item.mva_lost,
        kwh_lost: item.kwh_lost,
        kategori_ggn_id: item.kategori_ggn_id,
        penyebab_ggn_id: item.penyebab_ggn_id,
        gardu_induk_id: item.gardu_induk_id,
        trafo_id: item.trafo_id,
        pengawas_id: item.pengawas_id,
        dispatcher1_id: item.dispatcher1_id,
        dispatcher2_id: item.dispatcher2_id,
        status_listrik: item.status_listrik,

        id: item.id,
        id_trans_gangguan_trafogi: item.id_trans_gangguan_trafogi,
        nama_gardu_induk: item.nama_gardu_induk,
        nama_trafo: item.nama_trafo,
        nama_kategori_ggn: item.nama_kategori_ggn,
        nama_penyebab_ggn: item.nama_penyebab_ggn,
        id_gangguan: item.id_gangguan,
        date: moment(item.tanggal_gangguan).format('DD-MM-YYYY'),
        jam_padam:item.jam_padam,
        up3_id: item?.up3,
        penyulang: item?.penyulang,
        ulp: item?.ulp,
        penyebab_gangguan_id: item?.penyebab_gangguan,
        titik_gangguan: item?.titik_gangguan,
        zone: item?.zone,
        proteksi_gangguan: item?.nama_proteksi,
        kinerja: item?.kinerja,
        status: item?.jam_normal === null ? "Padam" : "Nyala",
        // status: item?.status === '1' ? "Padam" : item?.status === '2' ? "Nyala" : "Padam",
        created_at:  moment(item.created_at).format('DD-MM-YYYY'),
       
      
      });
    });
    return dataTableValue;
  };

  
  // const [detailClosed,setdetailClosed] = useState<any>();

    const handleCheckedRows = async (data: any) => {
        // dataSelected.current= data;
        dataSelected.current= data.current;
        // setdetailID(dataSelected?.current.id);
        setdetailID(dataSelected?.current.id_trans_gangguan_trafogi);
        // setdetailClosed(dataSelected?.current.status);
            
    }

    const handleAdd = () => {
      // Open the add modal
      setModalAdd((prevState: any) => ({
        ...prevState,
        show: true,
      }));
  
      // Remove `id` parameter from URL
      const params = new URLSearchParams(location.search);
      params.delete('id');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };

    // const handleStatusBatch = () => {
    //   // Open the StatusBatch modal
    //   setModalStatusBatch((prevState: any) => ({
    //     ...prevState,
    //     show: true,
    //   }));
  
    //   // Remove `id` parameter from URL
    //   const params = new URLSearchParams(location.search);
    //   params.delete('id');
    //   navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    // };

    const handleEdit = (item: any) => {
      dataSelected.current = item.current;
      setModalEdit((prevState: any) => ({
        ...prevState,
        show: true,
      }));
  
      // Add `id` parameter to URL
      const params = new URLSearchParams(location.search);
      params.set('id', item.current?.id_trans_drafting_wo || '');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };
    const handleUpdateStatus = (item: any) => {
    
      dataSelected.current = item.current;
      setModalStatus((prevState: any) => ({
        ...prevState,
        show: true,
      }));
  
      // Add `id` parameter to URL
      const params = new URLSearchParams(location.search);
      params.set('id', item.current?.id_trans_drafting_wo || '');
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    
      // }
    };
    const [filterValues, setFilterValues] = useState<any>({
        // datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD") ,
        // datum_range_before: moment().format("YYYY-MM-DD") ,
        
      });
      const handleFilterChange = (newFilterValues: any) => {
        setFilterValues(newFilterValues);
    };
    const handleClose = () => {
      // Close all modals
  
      setModalAdd((prevState: any) => ({
        ...prevState,
        show: false,
      }));
      setModalEdit((prevState: any) => ({
        ...prevState,
        show: false,
      }));
      setModalStatusBatch((prevState: any) => ({
        ...prevState,
        show: false,
      }));
      setModalStatus((prevState: any) => ({
        ...prevState,
        show: false,
      }));
  
  
      // Remove the `id` parameter from the URL search parameters
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.delete('id');
      // searchParams.delete('id_trans_gangguan_trafogi');
      const newUrl = `${window.location.pathname}?${searchParams.toString()}`;
      window.history.replaceState({}, '', newUrl);
    };
    useEffect(() => {
        let roleAccess = ROLE_ACCESS("gangguan-trafo-gi");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),
            create: ROLE_ACTION(roleAccess, 'create'),
            update: ROLE_ACTION(roleAccess, 'update'),
            delete: ROLE_ACTION(roleAccess, 'delete'),
        };
        setRoleActions(roleAct);
    }, []);

    

    return (
        <>
        <TableDataListAction
                        childrenPosition='left'
                        add={false}
                        filter={false}
                        title='Gangguan - Trafo'
                        exporting={false}
                        column={false}
                        reload={false}
                      ></TableDataListAction>  
      <Filter onFilterChange={handleFilterChange} />
           {roleActions.create && roleActions.update && roleActions.delete &&
            <JqxTabs theme="light">
                <ul style={{ marginLeft: 10 }} key="1">
                    <li><i className="fa-solid fa-server"></i> GANGGUAN TRAFO GI</li>
                </ul>
                <div key="2">
            <TableDataJqxGridNewButton
                //AKSI 
                addbtn={roleActions.create}
                // statusbtn={roleActions.update}
                onClickAdd={handleAdd}
                // onClickStatusBatch={handleStatusBatch}
                updatebtn={roleActions.update}
                onClickUpdate={handleEdit}
                deletebtn={roleActions.delete}
                btnStatus={roleActions.update}
                onClickStatus={handleUpdateStatus}
                // SetPrint={roleActions.update}
                // btnAddDetail={roleActions.create}
                // onClickAddDetail={handleAdd}

                //TABLE DATA
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                path={API_PATH().opsisdis.rekap_padam.trafo_gi}
                filterParams={{
                  sort_by: '-tanggal_gangguan',
                ...filterValues
                }}
                dataFieldsColsConfig={GANGGUAN_REKAP_PADAM_TRAFO_GI()}
                // primaryKey={'id'}
                primaryKey={'id_trans_gangguan_trafogi'}
                respDataApi={handleRespDataApi}
                filterable={true}
                onRowSelected={handleCheckedRows}
                exportbtn={false}
                minWidth={300}
                maxWidth={600}
            />
              <hr className='my-4' />
           <Row>
                            <Col md={12} className='mb-4'>
                                <Card className='card-widget'>
                                    <StyledCardHeader style={{ backgroundColor: '#2aa198', color: '#fff' }}
                                    > DETAIL ENTRI GANGGUAN </StyledCardHeader>
                                    <OlsDeetailPageJQ 
                                        filterParams={{ id_gangguan: detailID }} 
                                        filterValues={filterValues} 
                                    />
                                </Card>
                            </Col>
                        </Row>
            </div>
        </JqxTabs>
        }
         <ModalFormWO modalProps={{ ...modalAdd, setShow: handleClose }}>
        <UpdateAddOLS handleClose={handleClose} dataSelected={dataSelected}/>
      </ModalFormWO>
         <ModalFormWO modalProps={{ ...modalEdit, setShow: handleClose }}>
        <UpdateEditOLS handleClose={handleClose} dataSelected={dataSelected} />
      </ModalFormWO>
      <ModalFormWO modalProps={{...modalStatus, setShow: handleClose}}>
            <FormUpdateStatus
              setModal={setModalStatus}
              // isAlreadyClosed={detailClosed}
              handleClose={handleClose}
              dataSelected={dataSelected}
              paramid={detailID}
            />
        </ModalFormWO>
        <ModalFormWO modalProps={{ ...modalStatusBatch, setShow: handleClose }}>
        <FormUpdateStatusBatch handleClose={handleClose} dataSelected={dataSelected}/>
      </ModalFormWO>
        </>
    );
}
