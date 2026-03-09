// import React, { useState,useCallback, useEffect,useRef} from 'react';
import React, { useState, useEffect,useRef} from 'react';
// import React, { useState, useEffect} from 'react';
import { Card, Col, Row, Form ,Modal} from 'react-bootstrap';
import { useForm,useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FormData from '@app/modules/Form/FormData';
// import FormData from '@app/modules/Form/FormData_currentUser_postpath';
import Button from '@app/components/Button/Button';
import { REF_PENYULANG} from '@app/configs/react-table/opsisdis/rekap-padam/rekap-padam.column';

import {
  EditRekapPadamField,
  IUpdateRekapPadam,
} from '@app/interface/rekap-padam/edit-form-rekap-padam-sistem.interface';

import 'bootstrap/dist/css/bootstrap.min.css'; // Jika belum menggunakan Bootstrap

import { API_PATH } from '@app/services/_path.service';
import OLSPemeriksaanLanjutanForm from './TrafoGIPemeriksaanLanjutanForm';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { postByPath,getAllByPath } from '@app/services/main.service';
import { get } from 'lodash';
import axios from 'axios';
import { useNavigate  } from 'react-router-dom';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { useDispatch } from 'react-redux';
import { addNotification } from '@app/store/notification/notification.action';
import moment from 'moment';
import TableDataJqxGrid from "@app/modules/Table/TableDataJqxGridNew";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import DynamicDropdown from '@app/components/DynamicDropdown/DynamicDropDownListWithCheckboxWatch';
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";

function UpdateRekapPadam({ handleClose }: any) {
 


const dropdownRef = useRef<any>(null);
const [dataSelected1, setDataSelected1] = useState<any>([]);
const [selectedTrafo, setSelectedTrafo] = useState<any>([]);
const handleChecked = (item: any) => {
  setDataSelected1(item.current);
  setSelectedTrafo(item.current);
};


  const [loading, setLoading] = useState<boolean>(false);

  const [dataParams, setDataParams] = useState<any>();
  useEffect(() => {
    console.log("Effect running");
  }, [setDataParams]);
    /** Dari Table Tree ///////////////////////////////*/
  const dispatch = useDispatch();
    const dispatchNotification = (msg: string = '', type: string = '') => {
      const notification = notificationTemplate(msg, type);
      dispatch(addNotification({ ...notification, message: msg, type: type }));
    };
    const history = useNavigate ();
    const source = axios.CancelToken.source();
    // const [filters, setFilters] = useState<any>(null);
    const [dataSelected, setDataSelected] = useState<any>([]);
    //new
    const [showTable, setShowTable] = useState(false); // State untuk mengontrol tampilan tabel
    const handleRespDataApi = (data: any) => {
      let dataTableValue: any = [];
      data?.forEach((item: any) => {
        dataTableValue.push({
          checked: true,
          key: item?.key,
          number: item.number,
          // nama_kontak: item.nama,
          nama_lokasi: item.nama_lokasi,
          id_ref_lokasi: item.id_ref_lokasi,
        });
      });
      return dataTableValue;
    };
    const handleRowsSelected = (item: any) => {
      setDataSelected(item.current);
    };
  // const handleFormFilterChange = useCallback((field: string, value: any) => {
  //   setFilters((prev: any) => ({
  //     ...prev,
  //     id_parent_lokasi: value,
  //   }));
  // }, []);
  

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
 
    tanggal: Yup.string().nullable(),
    jam_padam: Yup.string().nullable(),
    no_gangguan: Yup.string().nullable(),
    id_gangguan: Yup.string().nullable(),
    id_gi: Yup.string().nullable(),
    // id_trafo: Yup.string().nullable(),
    id_trafo: Yup.array().min(1, 'Data tidak valid').required('This field is required'),
    jenis_manuver: Yup.string().nullable(),
    penyebab_ggn_id: Yup.string().nullable(),
    penyebab_gangguan: Yup.string().nullable(),
    tegangan: Yup.string().nullable(),
    keterangan_gangguan: Yup.string().nullable(),
    sisi_gangguan: Yup.string().nullable(),
    jenis_pekerjaan: Yup.string().nullable(),
    pengawas_id: Yup.string().nullable(),
    dispatcher1_id: Yup.string().nullable(),
    dispatcher2_id: Yup.string().nullable(),
    mgt_id: Yup.string().nullable(),
    apkt_id: Yup.string().nullable(),
    nama_gangguan: Yup.string().nullable(),

    // sisi_ggn:Yup.string().nullable(),
    // keterangan_ggn:Yup.string().nullable(),
    // no_ggn:Yup.string().nullable(),
    sisi_ggn:Yup.string().required('Data harus diisi'),
    keterangan_ggn:Yup.string().required('Data harus diisi'),
    no_ggn:Yup.string().required('Data harus diisi'),
    jam_masuk: Yup.string().nullable(),
    jam_normal: Yup.string().nullable(),
    daerah_padam: Yup.string().nullable(),
    indikasi_rele_trafo: Yup.string().nullable(),
    indikasi_rele_penyulang: Yup.string().nullable(),
    amper_trafo: Yup.string().nullable(),
    amper_penyulang: Yup.string().nullable(),
    amper_masuk_trafo: Yup.string().nullable(),
    amper_masuk_penyulang: Yup.string().nullable(),
    lama_padam: Yup.string().nullable(),
    mva_lost: Yup.string().nullable(),
    kwh_lost: Yup.string().nullable(),
    kategori_ggn_id: Yup.string().nullable(),
    gardu_induk_id: Yup.string().nullable(),
    trafo_id: Yup.string().nullable(),
    // status: Yup.string().nullable(),
    
  });
 
  const [formModel] = useState<any>({
    status_data: 0,
    status_listrik: 0,
  });

  const { handleSubmit, setValue, setError, control, formState ,register} = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};

  const handleTableToggle = () => {
    setShowTable((prev) => !prev); // Toggle tampilan tabel saat tombol diklik
  };

const watchTrafoGI = useWatch({control, name:"id_trafo"});
// const watchTrafoGI = useWatch({control, name:"trafo_id"});
console.log('watch trafo: ',watchTrafoGI)  
const watchGI = useWatch({ control, name: "gardu_induk_id" });
console.log('Watch GI : ',watchGI);
// const watchTrafoGI = useWatch({control, name:"gardu_induk_id"});


const onSubmitForm = async (data: IUpdateRekapPadam) => {
  const apiPathTransGangguan = API_PATH().opsisdis.rekap_padam.trafo_gi;
  const resTransGangguan: any = await postByPath(apiPathTransGangguan, data, source.token);

    if (resTransGangguan?.status === 404 || resTransGangguan?.status === 400) {
      dispatchNotification(`Gagal mendapatkan gangguan_penyulang_id: ${resTransGangguan?.message || 'Unknown Error'}`, 'danger');
      handleClose();
      return;
    }

    const gangguan_penyulang_id = resTransGangguan?.gangguan_trafogi_id;

    if (!gangguan_penyulang_id) {
      dispatchNotification('gangguan_penyulang_id tidak ditemukan', 'danger');
      handleClose();
      return;
    }
  const jamPadamFormatted = `${moment().format('YYYY-MM-DD')} ${data.jam_padam}`;
  // const datas1 = {
  //   id_gangguan: gangguan_penyulang_id,
  //   id_gi: data.gardu_induk_id,
  //   id_trafo: data.trafo_id,
  //   jam_padam:jamPadamFormatted,
  //   sisi_gangguan : "TRAFO GI",
  //   status:'padam',
  // }  ;
  const formattedData = dataSelected1.map((item: any) => ({
    id_gangguan: gangguan_penyulang_id,
    id_gi: data.gardu_induk_id,
    jam_padam:jamPadamFormatted,
    sisi_gangguan : "TRAFO GI",
    jenis_pekerjaan: 'GANGGUAN',
    status:'padam',
    status_listrik:'0',
    id_trafo : item,
}));

  const datas1 = formattedData;
  const apiPathTrafoGD = API_PATH().opsisdis.rekap_padam.trafo_gi_gd;
  const resTrafo: any = await postByPath(apiPathTrafoGD, datas1, source.token);
  if (resTrafo?.status === 404 || resTrafo?.status === 400) {
    dispatchNotification(`Gagal mengupload trafo saja: ${resTrafo?.message || 'Unknown Error'}`, 'danger');
    handleClose();
    return;
  }
  if (showTable) {

  
  
    // const jamPadamFormatted = `${moment().format('YYYY-MM-DD')} ${data.jam_padam}`;
    const dataRows = dataSelected.map((item: any) => ({
      id_gangguan: gangguan_penyulang_id,
      // id_feeder: row?.id_ref_lokasi,
      // id_trafo: row?.id_parent_lokasi,
      id_feeder: item?.id_ref_lokasi,
      id_trafo: item?.id_gardu_induk,
      id_gi: data.gardu_induk_id,
      // id_trafo: row?.parent_lokasi.id_ref_lokasi,
      jam_padam:jamPadamFormatted,
      jenis_pekerjaan: 'GANGGUAN',
      sisi_gangguan : "PENYULANG",
      status:'padam',
      status_listrik:0,
    }));

    // const params = {
    //   event: 'new',
    //   data: dataRows,  // Asumsikan server mengharapkan array data ini di dalam kunci 'data'
    // };

    const datas = dataRows;
    console.log({ datas: datas });
    // const response: any =  await postByPath(get(API_PATH(), "apkt.trans_jar_detail"),
    const response: any =  await postByPath(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"),
      datas,
      source.token,
    );
    if (response && response.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response);
      // Navigasi ke halaman utama
    // history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    }
    const parentLokasiIn = dataSelected.map((row: any) => row?.id_ref_lokasi).join(',');
    // const params = { parent_lokasi_in: parentLokasiIn };
    // const params = { page: -1, limit: -1, sort_by: 'nama',
    const params = { page: 1, limit: 100, sort_by: 'nama',
      id_ref_jenis_lokasi:JENIS_LOKASI().gardu_distribusi,
      id_penyulang_in: parentLokasiIn, 
     };
    const fetchedData: any = await getAllByPath(API_PATH().master.jaringan.ref_lokasi, params, source.token);

    if (fetchedData?.status === 404 || fetchedData?.status === 400) {
      dispatchNotification(`Gagal mendapatkan data terkait: ${fetchedData?.message || 'Unknown Error'}`, 'danger');
      handleClose();
      return;
    }
    // Prepare data for the final post request
    // const finalDataRows = fetchedData.map((item: any) => ({
    const finalDataRows = fetchedData.results.map((item: any) => ({
      id_gangguan: gangguan_penyulang_id,
      id_feeder: item.id_penyulang, // assuming `id_ref_lokasi` is correct here
      id_gardu: item.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
      id_gi: data.gardu_induk_id,
      // id_trafo: data.trafo_id,
      // id_trafo: item.id_trafo_gi,
      id_trafo: item.id_parent_lokasi,
      jam_padam: jamPadamFormatted,
      jenis_pekerjaan: 'GANGGUAN',
      sisi_gangguan : "GARDU",
      status:'padam',
      status_listrik:'0',
    }));
    
    // Post the final data rows
    const response_last: any = await postByPath(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"), finalDataRows, source.token);

    if (response_last && response_last.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response_last);
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    } else {
      console.error("Error submitting Path 1:", response_last);
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    }
  }
  else {

    const parentLokasiIn = dataSelected1.map((item: any) => item).join(',');
    // const params = { parent_lokasi_in: parentLokasiIn };
    // const params = { page: -1, limit: -1, sort_by: 'nama',
    const params = { page: 1, limit: 100, sort_by: 'nama',
      id_ref_jenis_lokasi:JENIS_LOKASI().penyulang,
      id_parent_lokasi_in: parentLokasiIn, 
     };
    const fetchedData: any = await getAllByPath(API_PATH().master.jaringan.ref_lokasi, params, source.token);

    if (fetchedData?.status === 404 || fetchedData?.status === 400) {
      dispatchNotification(`Gagal mendapatkan data terkait: ${fetchedData?.message || 'Unknown Error'}`, 'danger');
      handleClose();
      return;
    }
    else if (fetchedData.total == 0) {
      // console.error('Fetched data kosong atau tidak valid:', fetchedData);
      // dispatchNotification(`Gagal mendapatkan data terkait: ${fetchedData?.message || 'Unknown Error'}`, 'danger');
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
      handleClose();
      return;
    }
    // Prepare data for the final post request
    // const finalDataRows = fetchedData.map((item: any) => ({
    const finalDataRows = fetchedData.results.map((item: any) => ({
      id_gangguan: gangguan_penyulang_id,
      id_feeder: item.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
      id_gi: data.gardu_induk_id,
      // id_trafo: data.trafo_id,
      // id_trafo: item.id_trafo_gi,
      id_trafo: item.id_parent_lokasi,
      jam_padam: jamPadamFormatted,
      jenis_pekerjaan: 'GANGGUAN',
      sisi_gangguan : "PENYULANG",
      lat : "6.223",
      lon : "180.223",
      status:'padam',
      status_listrik:'padam',
    }));
    
    // Post the final data rows
    const response_last: any = await postByPath(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"), finalDataRows, source.token);

    if (response_last && response_last.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response_last);
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    }
    const parentLokasiIn2 = fetchedData.results.map((row: any) => row?.id_ref_lokasi).join(','); 
    // if (!parentLokasiIn2){
    //   history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    // }
    const params2 = { page: -1, limit: -1, sort_by: 'nama',
      id_ref_jenis_lokasi:JENIS_LOKASI().gardu_distribusi,
      id_penyulang_in: parentLokasiIn2, 
     };
    const fetchedData1: any = await getAllByPath(API_PATH().master.jaringan.ref_lokasi, params2, source.token);

    if (fetchedData1?.status === 404 || fetchedData1?.status === 400) {
      dispatchNotification(`Gagal mendapatkan data terkait: ${fetchedData1?.message || 'Unknown Error'}`, 'danger');
      handleClose();
      return;
    }
    const finalDataRows2 = fetchedData1.results.map((item: any) => ({
      id_gangguan: gangguan_penyulang_id,
      event: 'trafogi',
      jenis_pekerjaan: 'GANGGUAN',
      id_feeder: item.id_penyulang, // assuming `id_ref_lokasi` is correct here
      id_gardu: item.id_ref_lokasi, // assuming `id_ref_lokasi` is correct here
      id_gi: data.gardu_induk_id,
      // id_trafo: data.trafo_id,
      id_trafo: item.id_trafo_gi,
      // id_trafo: item.id_parent_lokasi,
      jam_padam: jamPadamFormatted,
      sisi_gangguan : "GARDU",
      status:'padam',
      status_listrik:'0',
    }));
    
    // Post the final data rows
    const response_last2: any = await postByPath(get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_gd"), finalDataRows2, source.token);

    if (response_last2 && response_last2.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response_last2);
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    }
    else {
      console.error("Error submitting Path 1:", response_last);
      history('/opsisdis/gangguan-sistem/gangguan-trafo-gi');
    }
  }

  
  handleClose();
};

  return (
    <>
      <Row>
        <Col md={12} className='mb-4 position-static'>
          <Card>
            <Card.Body>
            <Row>
          
              {/* form input pemadaman */}
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                link="/opsisdis/gangguan-sistem/gangguan-trafo-gi"
                fields={EditRekapPadamField}
                // path={API_PATH().opsisdis.rekap_padam.detail_sistem}
                path={API_PATH().opsisdis.rekap_padam.trafo_gi}
                onLoading={setLoading}
                customLabel={'hide'}
                isModal={true}
                hideTitle
                // onGetDataResult={setDataSelected1}
               
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>

                <Modal.Body>
                      <OLSPemeriksaanLanjutanForm
                 
                        control={control}
                        register={register}
                        errors={errors}
                        // onFilterChange={handleFormFilterChange}
                      />
                      <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={3}>
                  Trafo :
                    </Form.Label>
                    <Col md={9}>
                      {/* <SelectAsyncDynamic
                        required={false}
                        fieldName={'trafo_id'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                        watchParent={watchGI} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          id_gardu_induk: watchGI, // Gunakan Trafo yang dipilih untuk query
                          sort_by: "nama_lokasi",
                          id_ref_jenis_lokasi:
                          watchGI
                            ? (JENIS_LOKASI() as any)["trafo_gi"]
                            : (JENIS_LOKASI() as any)["kosong"],
                          page:-1,
                          limit:100
                        }}
                      /> */}
                      <DynamicDropdown
                                ref={dropdownRef} 
                                pathServiceName={'master.jaringan.ref_lokasi'}
                                // pathServiceName='master.fasop.whatsapp.kontak'
                                displayMember={'nama_lokasi'}
                                valueMember={'id_ref_lokasi'}
                                theme={'light'}
                                checkboxes={true}
                                filterable={true}
                                placeHolder={'Silahkan Pilih Trafo'}
                                width={'100%'}
                                height={30}
                                errors={errors}
                                control={control}
                                onSelected={handleChecked}
                                // fieldName={'trafo_id'} 
                                fieldName={'id_trafo'} // Set the field name for validation
                                WatchParent={watchGI}
                                filterParams={{
                                  id_gardu_induk: watchGI, // Gunakan Trafo yang dipilih untuk query
                                  sort_by: "nama_lokasi",
                                  id_ref_jenis_lokasi:
                                  watchGI
                                    ? (JENIS_LOKASI() as any)["trafo_gi"]
                                    : (JENIS_LOKASI() as any)["kosong"],
                                  // id_ref_jenis_lokasi:JENIS_LOKASI().trafo_gi,
                                  // page:-1,
                                  // limit:100
                                }}                  
                            ></DynamicDropdown>
                            <Form.Control.Feedback type='invalid'>
                                {errors?.id_trafo?.message}
                            </Form.Control.Feedback>
                      </Col>
                  </Form.Group>
                  
                  <Button onClick={handleTableToggle}>Pilih Penyulang?</Button>
                  {showTable && (
                      <Form.Group as={Row} className='mb-3'>
                      <Form.Label>
                      -----------------------------------------------------Daftar Padam------------------------------------------------------------------------
                        </Form.Label>
                        {/* <TreeGridComponent {...memoizedTreeGridProps} /> */}
                        <TableDataJqxGrid
                          path={API_PATH().master.jaringan.ref_lokasi}
                          dataFieldsColsConfig={REF_PENYULANG()}
                          primaryKey={"id_ref_lokasi"}
                          selectionmode={"checkbox"}
                          respDataApi={handleRespDataApi}
                          // serachBar={true}
                          onRowSelected={handleRowsSelected}
                          filterable={true}
                          reloadbtn={false}
                          pageable={false}
                          filterParams={{
                            page:1,
                            limit:100,
                            // id_ref_jenis_lokasi:JENIS_LOKASI().penyulang,
                            // id_ref_jenis_lokasi_in:
                            // watchTrafoGI
                            // ? `${JENIS_LOKASI().trafo_gi},${
                            //     JENIS_LOKASI().penyulang
                            //   }`
                            // : (JENIS_LOKASI() as any)["kosong"],
                            id_ref_jenis_lokasi:
                            watchTrafoGI
                            ? (JENIS_LOKASI() as any)["penyulang"]
                            : (JENIS_LOKASI() as any)["kosong"],
                            // ...filters
                            // id_parent_lokasi_in:watchTrafoGI,
                            // id_parent_lokasi_in:selectedTrafo,
                            id_parent_lokasi_in:selectedTrafo.join(','),
                          }}
                        />
                      </Form.Group>
                      )}
                      <hr className='mt-2' />
                      </Modal.Body>
                      <Modal.Footer>
                  <div className='d-flex gap-2 mt-1'>
                  <ButtonCancel type='modal' onClick={handleClose} />
                    <Button type='submit' variant='primary' isLoading={loading} onClick={handleSubmit(onSubmitForm)}>
                      Simpan
                    </Button>
                    
                    {/* <Button type='button' variant='primary' isLoading={loading} onClick={handleButtonClick}>
                      + Buat Jurnal Baru
                    </Button> */}
                 
                  </div>
                  </Modal.Footer>

                 
                </Form>
             </FormData>
          
        </Row>
     </Card.Body>
    </Card>
  </Col>
</Row>
 </>
  );
}

export default UpdateRekapPadam;
