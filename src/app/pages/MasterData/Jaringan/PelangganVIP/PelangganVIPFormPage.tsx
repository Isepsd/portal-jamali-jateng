import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';
import { Row, Col,InputGroup, Form ,Table} from 'react-bootstrap';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import axios from 'axios';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import { API_PATH } from '@app/services/_path.service';
import { getByIdPath } from '@app/services/main.service';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamicOLD';
import Button from '@app/components/Button/Button';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
// import FormMappingScada from '@app/modules/MasterData/FormMappingScada';
import InputForm from '@app/components/Input/FormInputNoLabel';
import { get } from 'lodash';
import { IPelangganVIP, PelangganVIPField } from '@app/interface/jaringan-pelanggan-vip.interface';
export default function JarGarduDistribusiForm() {
  const source = axios.CancelToken.source();
  // const { id } = useParams();
  // const { currentUser } = useSelector((state: any) => state.auth);

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected, setDataSelected] = useState<any>();

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    // nama_lokasi: Yup.string().required('Nama Wajib diisi'),
    nama: Yup.string().required('Nama Wajib diisi'),
    idpel: Yup.string().nullable(),
    nama_section: Yup.string().nullable(),
    jumlah_pelanggan: Yup.string().nullable(),
    kva: Yup.string().nullable(),
    alamat: Yup.string().nullable(),
    path1: Yup.string().nullable(),
    path2: Yup.string().nullable(),
    path3: Yup.string().nullable(),
    no_kontak: Yup.string().nullable(),
    id_penyulang: Yup.string().nullable(),
    id_parent_lokasi: Yup.string().nullable(),
    // parent: Yup.string().typeError('Belum pilih induk').required('Belum pilih induk'),
    parent: Yup.string().nullable(),
    status: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    lat: Yup.number().typeError("Latitude harus number").required('Latitude Wajib diisi'),
    lon: Yup.number().typeError("Longitude harus number").required('Longitude Wajib diisi'),
    id_uid: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    id_ulp_1: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    id_up3_1: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    fungsi_scada: Yup.string().nullable(),
    jenis_gardu: Yup.string().nullable(),
    daya_tersambung: Yup.string().nullable(),
        id_q: Yup.string().nullable(),
        id_s: Yup.string().nullable(),
        id_ir: Yup.string().nullable(),
        id_is: Yup.string().nullable(),
        id_it: Yup.string().nullable(),
        id_vrs: Yup.string().nullable(),
        id_vst: Yup.string().nullable(),
        id_vtr: Yup.string().nullable(),
        id_vrn: Yup.string().nullable(),
        id_vsn: Yup.string().nullable(),
        id_vtn: Yup.string().nullable(),
        satuan_daya_tersambung: Yup.string().nullable(),
        sinkron_data:Yup.string().nullable(),
        id_i: Yup.string().nullable(),
        id_v: Yup.string().nullable(),
           id_pf: Yup.string().nullable(),
               id_amr: Yup.string().nullable(),
                 id_portal_ext: Yup.string().nullable(),
        //  panjang_jaringan: Yup.number().typeError("Data harus number"),
            // jumlah_pelanggan: Yup.number().typeError("Data harus number"),
                id_scd_load: Yup.string().nullable(),
                id_scd_cb_lbs: Yup.string().nullable(),
                id_up3: Yup.string().nullable(),
                id_ulp: Yup.string().nullable(),
                id_pemilik: Yup.string().nullable()
    
  });

  const [formModel] = useState<any>({ status: '1', lat: 0, lon: 0, id_ref_province: process.env.ADM_PROVINCE });
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
  /** SUBSCRIBE FORM CHANGES */
  // const watchGarduInduk = useWatch({ control, name: 'id_gardu_induk' });
  // const watchTrafoGI = useWatch({ control, name: 'id_trafo_gi' });
  const watchPenyulang = useWatch({ control, name: 'id_penyulang' });
  const watchZone = useWatch({ control, name: 'id_zone' });
  const watchSection = useWatch({ control, name: 'id_section' });
  const watchSegment = useWatch({ control, name: 'id_segment' });
  // const watchProvince = useWatch({ control, name: 'id_ref_province' });
  const watchStatus = useWatch({ control, name: 'status' });
  const watchParent = useWatch({ control, name: 'parent' });
  const watchIdParentLokasi = useWatch({ control, name: 'id_parent_lokasi' });

  const effectivePenyulangId = React.useMemo(() => {
  // Jika id_penyulang ada → pakai itu
  if (watchPenyulang) {
    return watchPenyulang;
  }

  // Jika id_penyulang kosong, tapi zone/segment/section KOSONG → pakai id_parent_lokasi
  if (
    !watchZone &&
    !watchSegment &&
    !watchSection &&
    watchIdParentLokasi
  ) {
    return watchIdParentLokasi;
  }

  // Kalau tidak, null
  return null;
}, [
  watchPenyulang,
  watchZone,
  watchSegment,
  watchSection,
  watchIdParentLokasi,
]);

  // useEffect(() => {
  //   if (watchPenyulang) {
  //     getDataPenyulangById();
  //   }
  // }, [watchPenyulang])

  useEffect(() => {
  if (effectivePenyulangId) {
    getDataPenyulangById(effectivePenyulangId);
  }
}, [effectivePenyulangId]);

  useEffect(() => {
    return () => {
      source.cancel('Request Canceled');
    };
  }, []);

  const onSubmitForm = (data: IPelangganVIP) => {
    // let id_parent: any;
    // if (data?.id_penyulang) {
    //   id_parent = data?.id_penyulang
    // }
    // if (data?.id_zone) {
    //   id_parent = data?.id_zone
    // }
    // if (data?.id_section) {
    //   id_parent = data?.id_section
    // }
    // if (data?.id_segment) {
    //   id_parent = data?.id_segment
    // }

    // data.id_parent_lokasi = id_parent;
    // data.id_ref_jenis_lokasi = JENIS_LOKASI().gardu_distribusi;
    // data.jenis_jaringan = ""
    // data.tree_jaringan = 1;
    // if (id) {
    //   data.id_user_updated = currentUser.id_user
    // } else {
    //   data.id_user_created = currentUser.id_user
    // }
    setDataParams(data);
  };

  /** GET EDIT DATA */
  // const getDataPenyulangById = async () => {
  //   try {
  //     const req: any = await getByIdPath(API_PATH().master.jaringan.ref_lokasi, watchPenyulang, source.token);
  //     // console.log("req?.results", req?.results);

  //     // setValue("id_uid", req?.results?.id_uid?.id_ref_lokasi)
  //     // setValue("id_up3_1", req?.results?.id_up3_1?.id_ref_lokasi)
  //     // setValue("id_ulp_1", req?.results?.id_ulp_1?.id_ref_lokasi)
  //     // setValue("id_gardu_induk", dataSelected?.id_gardu_induk?.id_ref_lokasi)
  //     // setValue("id_trafo_gi", dataSelected?.trafo_gi?.id_ref_lokasi)

  //     setValue("id_uid", req?.results?.id_uid)
  //     setValue("id_up3_1", req?.results?.id_up3_1)
  //     setValue("id_ulp_1", req?.results?.id_ulp_1)
  //     setValue("id_gardu_induk", dataSelected?.id_gardu_induk)
  //     setValue("id_trafo_gi", dataSelected?.trafo_gi)
  //     setValue("id_penyulang", watchPenyulang)
  //     // setValue("id_zone", dataSelected?.zone?.id_ref_lokasi)
  //     // setValue("id_section", dataSelected?.section?.id_ref_lokasi)
  //     // setValue("id_segment", dataSelected?.segment?.id_ref_lokasi)

  //   } catch { }
  // };

  const getDataPenyulangById = async (id: string) => {
  try {
    const req: any = await getByIdPath(
      API_PATH().master.jaringan.pelanggan_vip,
      id,
      source.token
    );

    // Selalu isi id_penyulang di form (untuk POST)
    setValue("id_penyulang", id); // PENTING: Pastikan ini diisi!

    setValue("id_uid", req?.results?.id_uid);
    setValue("id_up3_1", req?.results?.id_up3_1);
    setValue("id_ulp_1", req?.results?.id_ulp_1);
    setValue("id_gardu_induk", dataSelected?.id_gardu_induk);
    setValue("id_trafo_gi", dataSelected?.trafo_gi);

    // Jangan isi zone/segment/section dari sini kalau kosong
  } catch (error) {
    console.error("Error fetching penyulang:", error);
  }
};

  const options_parent = [
    { label: 'PENYULANG', value: 'PENYULANG' },
    { label: 'ZONE', value: 'ZONE' },
    { label: 'SECTION', value: 'SECTION' },
    { label: 'SEGMENT', value: 'SEGMENT' },
  ]

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={PelangganVIPField}
        path={API_PATH().master.jaringan.pelanggan_vip}
        customLabel='state'
        onLoading={setLoading}
        onGetDataResult={setDataSelected}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            {/* LEFT COLUMN  */}
            <Col md="7">
              <Form.Group className='mt-3' controlId='parent'>
                <Form.Label>Parent (Induk)</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="parent"
                  options={options_parent}
                  placeholder="Pilih Parent..."
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.parent?.message}
                </Form.Control.Feedback>
              </Form.Group>
               <Form.Group className='mt-3' controlId='id_pemilik'>
                <Form.Label>
                  Pemilik{/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName='id_pemilik'
                  pathServiceName='master.jaringan.ref_lokasi'
                  labelField='nama_lokasi'
                  valueField='id_ref_lokasi'
                  placeholder='Pilih...'
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    status: 1,
                    id_ref_jenis_lokasi_in: `${JENIS_LOKASI().uid},${JENIS_LOKASI().up2d},${JENIS_LOKASI().up2b},${JENIS_LOKASI().up3}`,
                  }}
                />
              </Form.Group>
              <Form.Group className='mt-3' controlId='id_up3'>
                <Form.Label>
                  UP3{/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName='id_up3'
                  pathServiceName='master.jaringan.ref_lokasi'
                  labelField='nama_lokasi'
                  valueField='id_ref_lokasi'
                  placeholder='Pilih...'
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    status: 1,
                    id_ref_jenis_lokasi_in: `${JENIS_LOKASI().up3}`,
                  }}
                />
              </Form.Group>
              <Form.Group className='mt-3' controlId='id_ulp'>
                <Form.Label>
                  ULP{/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName='id_ulp'
                  pathServiceName='master.jaringan.ref_lokasi'
                  labelField='nama_lokasi'
                  valueField='id_ref_lokasi'
                  placeholder='Pilih...'
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    status: 1,
                    id_ref_jenis_lokasi_in: `${JENIS_LOKASI().ulp}`,
                  }}
                />
              </Form.Group>
              {(watchParent == 'PENYULANG') && 
              // watchPenyulang &&
                <Form.Group className='mt-3'>
                  <Form.Label>
                    Penyulang <RequiredInfo />
                  </Form.Label>
                  <SelectAsyncDynamic
                    fieldName="id_penyulang"
                    // fieldNameParent="id_trafo_gi"
                    control={control}
                    errors={errors}
                    labelField={'nama_lokasi'}
                    valueField={'id_ref_lokasi'}
                    pathServiceName={'master.jaringan.ref_lokasi'}
                    queryParams={{ 
                      // id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
                      id_ref_jenis_lokasi: watchPenyulang
                                                ? null
                                                : JENIS_LOKASI().penyulang,
                      // id_ref_lokasi:watchPenyulang ? null : watchIdParentLokasi
                      id_ref_lokasi:watchPenyulang
                     }}
                    setValue={setValue}
                    // isDisabled={!watchTrafoGI}
                    watchParent={watchPenyulang || watchIdParentLokasi}
                    options={dataSelected?.penyulang}
                  ></SelectAsyncDynamic>
                </Form.Group>
              }

              {(watchParent == 'ZONE') && 
              // watchZone &&
                <Form.Group className='mt-3'>
                  <Form.Label>
                    Zone
                  </Form.Label>
                  <SelectAsyncDynamic
                    fieldName="id_zone"
                    // fieldNameParent="id_penyulang"
                    control={control}
                    errors={errors}
                    labelField={'nama_lokasi'}
                    valueField={'id_ref_lokasi'}
                    pathServiceName={'master.jaringan.ref_lokasi'}
                    queryParams={{ 
                      // id_ref_jenis_lokasi: JENIS_LOKASI().keypoint, 
                      // fungsi_lokasi: 'ZONE',
                      id_ref_jenis_lokasi: watchZone
                                                ? null
                                                : JENIS_LOKASI().keypoint,
                      // fungsi_lokasi: watchZone ? null : 'ZONE',
                      id_ref_lokasi: watchZone
                     }}
                    setValue={setValue}
                    // isDisabled={!watchPenyulang}
                    watchParent={watchZone}
                    options={dataSelected?.zone}
                  ></SelectAsyncDynamic>
                </Form.Group>
              }
              {(watchParent == 'SECTION') && 
              // watchSection &&
                <Form.Group className='mt-3' controlId='id_section'>
                  <Form.Label>Section <RequiredInfo /></Form.Label>
                  <SelectAsyncDynamic
                    fieldName="id_section"
                    control={control}
                    errors={errors}
                    labelField={'nama_lokasi'}
                    valueField={'id_ref_lokasi'}
                    pathServiceName={'master.jaringan.ref_lokasi'}
                    queryParams={{ 
                      // id_ref_jenis_lokasi: JENIS_LOKASI().section,
                      id_ref_jenis_lokasi: watchSection
                                                ? null
                                                : JENIS_LOKASI().section,
                      id_ref_lokasi: watchSection
                     }}
                    setValue={setValue}
                    watchParent={watchSection}
                    options={dataSelected?.section}
                  ></SelectAsyncDynamic>
                </Form.Group>
              }
              {(watchParent == 'SEGMENT') && 
              // watchSegment &&
                <Form.Group className='mt-3'>
                  <Form.Label>Segment</Form.Label>
                  <SelectAsyncDynamic
                    fieldName="id_segment"
                    // fieldNameParent="id_section"
                    control={control}
                    errors={errors}
                    labelField={'nama_lokasi'}
                    valueField={'id_ref_lokasi'}
                    pathServiceName={'master.jaringan.ref_lokasi'}
                    queryParams={{ 
                      // id_ref_jenis_lokasi: JENIS_LOKASI().segment, 
                      id_ref_jenis_lokasi: watchSegment
                                                ? null
                                                : JENIS_LOKASI().segment,
                      fungsi_lokasi: watchSegment ? null : 'SEGMENT',
                      id_ref_lokasi: watchSegment
                     }}
                    setValue={setValue}
                    // isDisabled={!watchSection}
                    watchParent={watchSegment}
                    options={dataSelected?.segment}
                  ></SelectAsyncDynamic>
                </Form.Group>}

              <Form.Group className='mt-3' controlId='idpel'>
                <Form.Label>ID Pelanggan <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('idpel')}
                  isInvalid={errors.idpel}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.idpel?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='nama'>
                <Form.Label>Nama Pelanggan <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('nama')}
                  isInvalid={errors.nama}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.nama?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='nama_section'>
                <Form.Label>Nama Section <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('nama_section')}
                  isInvalid={errors.nama_section}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.nama_section?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className='mt-3' controlId='alamat'>
                <Form.Label>Alamat </Form.Label>
                <Form.Control
                  as="textarea"
                  {...register('alamat')}
                  isInvalid={errors.alamat}
                  rows={4}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.alamat?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className='mt-3' controlId='no_kontak'>
                <Form.Label>No. Kontak</Form.Label>
                <Form.Control
                  {...register('no_kontak')}
                  isInvalid={errors.idpel}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.no_kontak?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='status'>
                <Form.Label>Status</Form.Label>
                <div className="ms-3 py-2">
                  <Form.Check
                    type="switch"
                    id="status"
                    {...register("status")}
                    label={watchStatus ? "Active" : "Inactive"}
                  />
                </div>
              </Form.Group>

            </Col>
             <Col md="5">
                                    <Row>
                                    {/* Daya */}
                                    <Col md={5}> {/* Memperlebar kolom daya */}
                                      <Form.Group className="mb-3">
                                        <Form.Label>Daya Tersambung</Form.Label>
                                        <Table bordered>
                                          <tbody>
                                            <tr>
                                              <td className="w-75"> {/* Memperlebar kolom input */}
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="daya_tersambung" />
                                                  {/* <InputGroup.Text>MW</InputGroup.Text> */}
                                                </InputGroup>
                                                {get(errors, "daya_tersambung") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "daya_tersambung")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                          </tbody>
                                        </Table>
                                      </Form.Group>
                                    </Col>
                        
                                    
                                    <Col md={3}>
                                                <Form.Group className='mb-3'>
                                                  <Form.Label>Satuan Daya Tersambung</Form.Label>
                                                  <InputGroup>
                                                    <InputForm control={control} placeholder='MW/MVAR/MVA' name={'satuan_daya_tersambung'} />
                                                    {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                                                  </InputGroup>
                                                  {get(errors, "satuan_daya_tersambung") && (
                                                    <div className='invalid-feedback d-block'>
                                                      {get(errors, "satuan_daya_tersambung")?.message}
                                                    </div>
                                                  )}
                                                </Form.Group>
                                              </Col>
                             
                                    
                                  </Row>
                                    </Col>
            {/* !END LEFT COLUMN  */}
            {/* <Col md="5">
              <FormMappingScada
                control={control}
                errors={errors}
                register={register}
                dataSelected={dataSelected}
              />
            </Col> */}
          </Row>
          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' isLoading={loading}>Simpan</Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
