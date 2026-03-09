import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Row, Col,InputGroup, Form ,Table} from 'react-bootstrap';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import axios from 'axios';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';

import { IJaringanGarduDsitribusi, JaringanGarduDsitribusiField } from '@app/interface/jaringan-gardu-distribusi.interface';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import { API_PATH } from '@app/services/_path.service';
import { getByIdPath } from '@app/services/main.service';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamicOLD';
import Button from '@app/components/Button/Button';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
// import FormMappingScada from '@app/modules/MasterData/FormMappingScada';
import { FUNGSI_SCADA_GD, JENIS_GARDU } from '@app/configs/select-options/jaringan.select';
import FormMappingScada from '@app/modules/MasterData/FormMappingScada';
import InputForm from '@app/components/Input/FormInputNoLabel';
import { get } from 'lodash';
export default function JarGarduDistribusiForm() {
  const source = axios.CancelToken.source();
  const { id } = useParams();
  const { currentUser } = useSelector((state: any) => state.auth);

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected, setDataSelected] = useState<any>();

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    nama_lokasi: Yup.string().required('Nama Wajib diisi'),
    kode_lokasi: Yup.string().nullable(),
    jumlah_pelanggan: Yup.string().nullable(),
    kva: Yup.string().nullable(),
    alamat: Yup.string().nullable(),
    path1: Yup.string().nullable(),
    path2: Yup.string().nullable(),
    path3: Yup.string().nullable(),
    no_tiang: Yup.string().nullable(),
    id_penyulang: Yup.string().nullable(),
    id_parent_lokasi: Yup.string().nullable(),
    // id_parent: Yup.string().typeError('Belum pilih induk').required('Belum pilih induk'),
    parent: Yup.string().typeError('Belum pilih induk').required('Belum pilih induk'),
    // id_gardu_induk: Yup.number().typeError('Belum pilih gardu induk').required('Belum pilih gardu induk'),
    // id_trafo_gi: Yup.number().typeError('Belum pilih Trafo').required('Belum pilih Trafo'),
    // id_penyulang: Yup.number().typeError('Belum pilih penyulang').required('Belum pilih penyulang'),
    // id_zone: Yup.number().typeError('Belum pilih zone').required('Belum pilih zone'),
    // id_section: Yup.number().typeError('Belum pilih section').required('Belum pilih section'),
    // id_segment: Yup.number().typeError('Belum pilih segment').required('Belum pilih segmemt'),
    status_listrik: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    lat: Yup.number().typeError("Latitude harus number").required('Latitude Wajib diisi'),
    lon: Yup.number().typeError("Longitude harus number").required('Longitude Wajib diisi'),
    id_uid: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    id_ulp_1: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    id_up3_1: Yup.number().nullable().transform((_, val) => val === Number(val) ? val : null),
    fungsi_scada: Yup.string().nullable(),
    jenis_gardu: Yup.string().nullable(),
    ssot_number: Yup.string().nullable(),
        // kode_lokasi: Yup.string(),
    id_p: Yup.string().nullable(),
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
        id_f: Yup.string().nullable(),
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
                id_pemilik: Yup.string().nullable()
    
  });

  const [formModel] = useState<any>({ status_listrik: '1', lat: 0, lon: 0, id_ref_province: process.env.ADM_PROVINCE });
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
  const watchStatus = useWatch({ control, name: 'status_listrik' });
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

  const onSubmitForm = (data: IJaringanGarduDsitribusi) => {
    let id_parent: any;
    if (data?.id_penyulang) {
      id_parent = data?.id_penyulang
    }
    if (data?.id_zone) {
      id_parent = data?.id_zone
    }
    if (data?.id_section) {
      id_parent = data?.id_section
    }
    if (data?.id_segment) {
      id_parent = data?.id_segment
    }

    data.id_parent_lokasi = id_parent;
    data.id_ref_jenis_lokasi = JENIS_LOKASI().gardu_distribusi;
    data.jenis_jaringan = ""
    data.tree_jaringan = 1;
    if (id) {
      data.id_user_updated = currentUser.id_user
    } else {
      data.id_user_created = currentUser.id_user
    }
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
      API_PATH().master.jaringan.ref_lokasi,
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
        fields={JaringanGarduDsitribusiField}
        path={API_PATH().master.jaringan.ref_lokasi}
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
  <Form.Group className='mt-3' controlId='ssot_number'>
                              <Form.Label>
                                Kode SSOT
                              </Form.Label>
                              <Form.Control
                                {...register('ssot_number')}
                                isInvalid={errors.ssot_number}
                              />
                              <Form.Control.Feedback type='invalid'>
                                {errors?.ssot_number?.message}
                              </Form.Control.Feedback>
                            </Form.Group>
              {/* <Form.Group className='mt-3'>
                <Form.Label>
                  Gardu Induk <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_gardu_induk"
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk }}
                  setValue={setValue}
                  options={dataSelected?.gardu_induk}
                ></SelectAsyncDynamic>
              </Form.Group>

              <Form.Group className='mt-3'>
                <Form.Label>
                  Trafo <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_trafo_gi"
                  fieldNameParent="id_gardu_induk"
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi }}
                  setValue={setValue}
                  // isDisabled={!watchGarduInduk}
                  watchParent={watchGarduInduk}
                  options={dataSelected?.trafo_gi}
                ></SelectAsyncDynamic>
              </Form.Group> */}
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

              <Form.Group className='mt-3' controlId='kode_lokasi'>
                <Form.Label>Kode Gardu <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('kode_lokasi')}
                  isInvalid={errors.kode_lokasi}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.kode_lokasi?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='nama_lokasi'>
                <Form.Label>Nama Gardu Distribusi <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('nama_lokasi')}
                  isInvalid={errors.nama_lokasi}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.nama_lokasi?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className='mt-3' controlId='alamat'>
                <Form.Label>Coverage </Form.Label>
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

              <Form.Group className='mt-3' controlId='no_tiang'>
                <Form.Label>No. Tiang <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('no_tiang')}
                  isInvalid={errors.kode_lokasi}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.no_tiang?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className='mt-3' controlId='nama_lokasi'>
                <Form.Label>Jumlah Pelanggan</Form.Label>
                <Form.Control
                  type="number"
                  {...register('jumlah_pelanggan')}
                  isInvalid={errors.jumlah_pelanggan}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.jumlah_pelanggan?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='jenis_gardu'>
                <Form.Label>Jenis Gardu</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="jenis_gardu"
                  options={JENIS_GARDU}
                  placeholder="Pilih ..."
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.jenis_gardu?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3'>
                <Form.Label>
                  Fungsi Scada <RequiredInfo />
                </Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="fungsi_scada"
                  placeholder='Pilih Fungsi Scada'
                  options={FUNGSI_SCADA_GD}
                  defaultValue={dataSelected?.fungsi_scada}

                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.fungsi_scada?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='kva'>
                <Form.Label>Total Daya(kVA) </Form.Label>
                <Form.Control
                  {...register('kva')}
                  isInvalid={errors.kva}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.kva?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='lat'>
                <Form.Label>Latitude <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('lat')}
                  isInvalid={errors.lat}
                  type="number"
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.lat?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='lon'>
                <Form.Label>Longitude <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('lon')}
                  isInvalid={errors.lon}
                  type="number"
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.lon?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='status_listrik'>
                <Form.Label>Status Listrik</Form.Label>
                <div className="ms-3 py-2">
                  <Form.Check
                    type="switch"
                    id="status_listrik"
                    {...register("status_listrik")}
                    label={watchStatus ? "Active" : "Inactive"}
                  />
                </div>
              </Form.Group>

            </Col>
             <Col md="5">
                                      <FormMappingScada
                                        control={control}
                                        errors={errors}
                                        register={register}
                                        dataSelected={dataSelected}
                                      />
                                    <Row>
                                    {/* Daya */}
                                    <Col md={5}> {/* Memperlebar kolom daya */}
                                      <Form.Group className="mb-3">
                                        <Form.Label>Daya</Form.Label>
                                        <Table bordered>
                                          <tbody>
                                            <tr>
                                              <td><strong>Active Power (P)</strong></td>
                                              <td className="w-75"> {/* Memperlebar kolom input */}
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_p" />
                                                  {/* <InputGroup.Text>MW</InputGroup.Text> */}
                                                </InputGroup>
                                                {get(errors, "id_p") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_p")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>Reactive Power (Q)</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_q" />
                                                  {/* <InputGroup.Text>MW</InputGroup.Text> */}
                                                </InputGroup>
                                                {get(errors, "id_q") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_q")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>Apparent Power (S)</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_s" />
                                                  {/* <InputGroup.Text>MW</InputGroup.Text> */}
                                                </InputGroup>
                                                {get(errors, "id_s") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_s")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>PF</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_pf" />
                                                  
                                                </InputGroup>
                                                {get(errors, "id_pf") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_pf")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                          </tbody>
                                        </Table>
                                      </Form.Group>
                                    </Col>
                        
                                    {/* Arus Gangguan */}
                                    <Col md={7}> {/* Memperkecil area arus gangguan */}
                                      <Form.Group>
                                        <Form.Label>Arus</Form.Label>
                                      </Form.Group>
                                      <Table bordered>
                                        <thead>
                                          <tr>
                                            <th>Phase</th>
                                            <th>Value</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          <tr>
                                            <td><strong>IR</strong></td>
                                            <td className="w-50"> {/* Memperkecil form input */}
                                              <InputGroup>
                                                <InputForm control={control} name="id_ir" />
                                                {/* <InputGroup.Text>A</InputGroup.Text> */}
                                              </InputGroup>
                                              {get(errors, "id_ir") && (
                                                <div className="invalid-feedback d-block">{get(errors, "id_ir")?.message}</div>
                                              )}
                                            </td>
                                          </tr>
                                          <tr>
                                            <td><strong>IS</strong></td>
                                            <td className="w-50">
                                              <InputGroup>
                                                <InputForm control={control} name="id_is" />
                                                {/* <InputGroup.Text>A</InputGroup.Text> */}
                                              </InputGroup>
                                              {get(errors, "id_is") && (
                                                <div className="invalid-feedback d-block">{get(errors, "id_is")?.message}</div>
                                              )}
                                            </td>
                                          </tr>
                                          <tr>
                                            <td><strong>IT</strong></td>
                                            <td className="w-50">
                                              <InputGroup>
                                                <InputForm control={control} name="id_it" />
                                                {/* <InputGroup.Text>A</InputGroup.Text> */}
                                              </InputGroup>
                                              {get(errors, "id_it") && (
                                                <div className="invalid-feedback d-block">{get(errors, "id_it")?.message}</div>
                                              )}
                                            </td>
                                          </tr>
                                        </tbody>
                                      </Table>
                                    </Col>
                        
                                    <Col md={5}> {/* Memperlebar kolom daya */}
                                      <Form.Group className="mb-3">
                                        <Form.Label>Tegangan</Form.Label>
                                        <Table bordered>
                                          <tbody>
                                            <tr>
                                              <td><strong>RS</strong></td>
                                              <td className="w-75"> {/* Memperlebar kolom input */}
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vrs" />
                                                  
                                                </InputGroup>
                                                {get(errors, "id_vrs") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vrs")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>ST</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vst" />
                                                
                                                </InputGroup>
                                                {get(errors, "id_vst") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vst")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>TR</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vtr" />
                                               
                                                </InputGroup>
                                                {get(errors, "id_vtr") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vtr")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>RN</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vrn" />
                                               
                                                </InputGroup>
                                                {get(errors, "id_vrn") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vrn")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>SN</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vsn" />
                                               
                                                </InputGroup>
                                                {get(errors, "id_vsn") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vsn")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                            <tr>
                                              <td><strong>TN</strong></td>
                                              <td className="w-75">
                                                <InputGroup>
                                                  <InputForm control={control} placeholder="0.00" name="id_vtn" />
                                               
                                                </InputGroup>
                                                {get(errors, "id_vtn") && (
                                                  <div className="invalid-feedback d-block">{get(errors, "id_vtn")?.message}</div>
                                                )}
                                              </td>
                                            </tr>
                                          </tbody>
                                        </Table>
                                      </Form.Group>
                                      
                                    </Col>
                                    <Col md={3}>
                                                <Form.Group className='mb-3'>
                                                  <Form.Label>Frekuensi</Form.Label>
                                                  <InputGroup>
                                                    <InputForm control={control} placeholder='0.00' name={'id_f'} />
                                                    {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                                                  </InputGroup>
                                                  {get(errors, "id_f") && (
                                                    <div className='invalid-feedback d-block'>
                                                      {get(errors, "id_f")?.message}
                                                    </div>
                                                  )}
                                                </Form.Group>
                                                <Form.Group className='mb-3'>
                                                  <Form.Label>CB LBS</Form.Label>
                                                  <InputGroup>
                                                    <InputForm control={control} placeholder='0.00' name={'id_scd_cb_lbs'} />
                                                    {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                                                  </InputGroup>
                                                  {get(errors, "id_scd_cb_lbs") && (
                                                    <div className='invalid-feedback d-block'>
                                                      {get(errors, "id_scd_cb_lbs")?.message}
                                                    </div>
                                                  )}
                                                </Form.Group>
                                                <Form.Group className='mb-3'>
                                                  <Form.Label>LOAD</Form.Label>
                                                  <InputGroup>
                                                    <InputForm control={control} placeholder='0.00' name={'id_scd_load'} />
                                                    {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                                                  </InputGroup>
                                                  {get(errors, "id_scd_load") && (
                                                    <div className='invalid-feedback d-block'>
                                                      {get(errors, "id_scd_load")?.message}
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
