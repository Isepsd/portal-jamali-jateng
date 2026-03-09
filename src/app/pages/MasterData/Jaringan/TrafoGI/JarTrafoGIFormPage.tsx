import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';
import { Row, Col, Button, Form, InputGroup, Table } from 'react-bootstrap';
import { useForm, Controller, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import InputForm from '@app/components/Input/FormInputNoLabel';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import { get } from 'lodash';
import { JaringanTrafoGIField } from '@app/interface/jaringan-trafo-gi.interface';
import RequiredInfo from '@app/components/Info/RequiredInfo';
// import SelectRefLokasi from '@app/modules/SelectForm/SelectRefLokasi';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import { API_PATH } from '@app/services/_path.service';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
import { JENIS_TRAFO, JENIS_LAYANAN, STATUS_TRAFO } from '@app/configs/select-options/jaringan.select';
import FormMappingScada from '@app/modules/MasterData/FormMappingScada';


export default function JarTrafoGIForm() {
  // const { id } = useParams();
  // // const queryParams = qs.parse(location.search);
  // const { currentUser } = useSelector((state: any) => state.auth);
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected, setDataSelected] = useState<any>();
  const optionData = JENIS_TRAFO;
  const optionDataStatus = STATUS_TRAFO;
  const optionDataJenisLayanan = JENIS_LAYANAN;

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    nama_lokasi: Yup.string().nullable().required('Nama Wajib diisi'),
    // alamat: Yup.string().nullable(),
    id_gardu_induk: Yup.string().typeError('Belum pilih gardu induk').required('Belum pilih gardu induk'),
    coverage: Yup.string().nullable(),
    // kva: Yup.string().nullable(),
    phase: Yup.string().nullable(),
    status_listrik: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    rekon_beban: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    // lat: Yup.number().typeError("Latitude harus number").required('Latitude Wajib diisi'),
    // lon: Yup.number().typeError("Longitude harus number").required('Longitude Wajib diisi'),
    kapasitas: Yup.number().typeError("Kapasitas harus number").required('Kapasitas Wajib diisi'),
    id_sub_sistem: Yup.string().nullable(),
    nama: Yup.string().nullable(),
    id_pemilik: Yup.string().nullable(),
    pemilik: Yup.string().nullable(),
    status_trafo: Yup.string().nullable(),
    jenis_trafo: Yup.string().nullable().required('Belum pilih  jenis trafo'),
    sinkron_data: Yup.string().nullable().required('Sinkron data harus diisi'),
    jenis_layanan: Yup.string().nullable().required('Belum Pilih Jenis Layanan'),
    path1: Yup.string().nullable(),
    path2: Yup.string().nullable(),
    path3: Yup.string().nullable(),
    id_unit_induk: Yup.string().nullable(),
    id_i: Yup.string().nullable(),
    id_v: Yup.string().nullable(),
    // id_p: Yup.string().nullable(),
    id_amr: Yup.string().nullable(),
    id_portal_ext: Yup.string().nullable(),
    url_webservice: Yup.string().nullable(),
    def_pengukuran_teg_primer: Yup.string().nullable(),
    def_pengukuran_teg_sekunder: Yup.string().nullable(),
    // no_urut: Yup.string().nullable(),
    def_nilai_cosq: Yup.string().nullable(),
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


    kode_lokasi: Yup.string(),

    ssot_number: Yup.string().nullable(),
    // id_p: Yup.string().nullable(),
    entri_tegangan_trafo: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),
    entri_kwh_harian: Yup.string().nullable().transform((_, v) => (v == '1' ? '1' : '0')),

    id_pf: Yup.string().nullable(),
    id_scd_load: Yup.string().nullable()

  });

  const [formModel] = useState<any>({ rekon_beban: "0", entri_kwh_harian: '1', entri_tegangan_trafo: '1', status_listrik: '1', lat: 0, lon: 0 });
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
  // const watchProvince = useWatch({ control, name: 'id_ref_province' });
  // const watchKabKota = useWatch({ control, name: 'id_ref_regency' });
  const watchStatus = useWatch({ control, name: 'status_listrik' });
  const watchStatusTrafo = useWatch({ control, name: 'entri_tegangan_trafo' });
  const watchStatusKwh = useWatch({ control, name: 'entri_kwh_harian' });
  const watchRekon = useWatch({ control, name: 'rekon_beban' });

  const [owners, setOwners] = useState([{ id: 1 }])

  const handleAddOwner = () => {
    const newOwnerId = owners.length + 1; // ID baru untuk pemilik baru
    setOwners([...owners, { id: newOwnerId }]);
  };

  const handleRemoveOwner = (ownerId: any) => {
    // Dapatkan indeks pemilik berdasarkan id
    const indexToRemove = owners.findIndex((owner) => owner.id === ownerId);

    if (indexToRemove !== -1) {
      // Hapus pemilik dari array menggunakan splice atau filter
      const updatedOwners = [...owners];
      updatedOwners.splice(indexToRemove, 1); // Menggunakan splice untuk menghapus satu elemen dari array

      // Set state atau dispatch action untuk memperbarui daftar pemilik
      setOwners(updatedOwners); // Gantikan dengan cara Anda untuk memperbarui state pemilik
    }
  };

  const onSubmitForm = (data: any) => {
    // Mengisi data yang bersifat otomatis
    data.id_parent_lokasi = data?.id_gardu_induk;
    data.id_ref_jenis_lokasi = JENIS_LOKASI().trafo_gi;
    data.tree_jaringan = 1;

    // Menentukan id pengguna yang melakukan aksi (update atau create)
    // if (id) {
    //   data.id_user_updated = currentUser?.id_user;
    // } else {
    //   data.id_user_created = currentUser?.id_user;
    // }

    // Menghitung nilai fk_meter berdasarkan ratio_ct dan ratio_vt
    const ratio_ct = data?.ratio_ct ?? 0;
    const ratio_vt = data?.ratio_vt ?? 0;
    data.fk_meter = ratio_vt * ratio_ct;

    // Menyimpan data yang sudah diisi ke state atau data yang diperlukan
    setDataParams(data);
  };

  // console.log("errors", errors);


  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={JaringanTrafoGIField}
        path={API_PATH().master.jaringan.ref_lokasi}
        customLabel='state'
        onLoading={setLoading}
        onGetDataResult={setDataSelected}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            {/* LEFT COLUMN  */}
            <Col md="7">

              <Form.Group className='mt-3' controlId='nama_lokasi'>
                <Form.Label>
                  Trafo<RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register('nama_lokasi')}
                  isInvalid={errors.nama_lokasi}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.nama_lokasi?.message}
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
              <Form.Group className='mt-3' controlId='id_gardu_induk'>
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
                  Unit Induk <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_unit_induk"
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ id_ref_jenis_lokasi_in: `${JENIS_LOKASI().uiw},${JENIS_LOKASI().uid}` }}
                  setValue={setValue}
                  options={dataParams?.uid}
                ></SelectAsyncDynamic>
              </Form.Group>
              <div>
                {owners.map((pemilik, index) => (
                  <div key={index}>
                    <Form.Group className='mt-3 d-flex align-items-end' controlId={'pemilik'}>
                      <div style={{ flex: 1 }}>
                        <Form.Label>
                          Pengelola {index + 1}
                          {/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                        </Form.Label>
                        <Controller
                          control={control}
                          name={'pemilik'}
                          render={({ field }) => (
                            <SelectAsyncDynamic
                              {...field}
                              setValue={setValue}
                              control={control}
                              errors={errors}
                              fieldName={'pemilik'}
                              pathServiceName='master.jaringan.ref_lokasi'
                              labelField='nama_lokasi'
                              valueField='nama_lokasi'
                              placeholder='Pilih...'
                              isClearable={true}
                              queryParams={{
                                page: -1,
                                limit: -1,
                                status: 1,
                                id_ref_jenis_lokasi_in: `${JENIS_LOKASI().up2d},${JENIS_LOKASI().up2b},${JENIS_LOKASI().up3}`,
                              }}
                            />
                          )}
                        />
                      </div>
                      {index === owners.length - 1 && ( // Tampilkan tombol Tambah hanya pada pemilik terakhir
                        <Button className='ms-2' variant='primary' onClick={handleAddOwner}>
                          <i className='fa fa-plus' /> Tambah
                        </Button>
                      )}
                      {index !== owners.length - 1 && ( // Tampilkan tombol Hapus untuk semua pemilik kecuali yang terakhir
                        <Button
                          className='ms-2'
                          variant='danger'
                          onClick={() => handleRemoveOwner(pemilik.id)} // Ganti dengan fungsi yang sesuai untuk menghapus pemilik
                        >
                          <i className='fa fa-minus' /> Hapus
                        </Button>
                      )}
                    </Form.Group>
                  </div>
                ))}
              </div>
              <Form.Group className='mt-3' controlId='kapasitas'>
                <Form.Label>
                  Kapasitas (MVA) <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register('kapasitas')}
                  type="number"
                  isInvalid={errors.kapasitas}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.kapasitas?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='sub_sistem'>
                <Form.Label>
                  Subsistem

                </Form.Label>
                <SelectAsyncDynamic
                  fieldName='id_sub_sistem'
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
                    id_ref_jenis_lokasi: JENIS_LOKASI().subsistem
                  }}
                />
              </Form.Group>

              <Form.Group className='mt-3' controlId='status_trafo'>
                <Form.Label>
                  Status Trafo
                </Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="status_trafo"
                  placeholder='Pilih Status Trafo'
                  options={optionDataStatus}
                  defaultValue={dataSelected?.status_trafo}

                ></SelectFormStatic>

              </Form.Group>

              <Form.Group className='mt-3'>
                <Form.Label>
                  Jenis Trafo <RequiredInfo />
                </Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="jenis_trafo"
                  placeholder='Pilih Trafo'
                  options={optionData}
                  defaultValue={dataSelected?.jenis_trafo}

                ></SelectFormStatic>
              </Form.Group>
              <Form.Group className='mt-3' controlId='def_pengukuran_teg_primer'>
                <Form.Label>
                  Default Pengukuran Tegangan Primer
                </Form.Label>
                <Form.Control
                  {...register('def_pengukuran_teg_primer')}
                  isInvalid={errors.def_pengukuran_teg_primer}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.def_pengukuran_teg_primer?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='def_pengukuran_teg_sekunder'>
                <Form.Label>
                  Default Pengukuran Tegangan Sekunder
                </Form.Label>
                <Form.Control
                  {...register('def_pengukuran_teg_sekunder')}
                  isInvalid={errors.def_pengukuran_teg_sekunder}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.def_pengukuran_teg_sekunder?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='def_nilai_cosq'>
                <Form.Label>
                  Default Nilai COS PHI
                </Form.Label>
                <Form.Control
                  {...register('def_nilai_cosq')}
                  isInvalid={errors.def_nilai_cosq}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.def_nilai_cosq?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3'>
                <Form.Label>
                  Jenis Layanan <RequiredInfo />
                </Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName="jenis_layanan"
                  placeholder='Pilih Jenis Layanan'
                  options={optionDataJenisLayanan}
                  defaultValue={dataSelected?.jenis_layanan}

                ></SelectFormStatic>
              </Form.Group>
              {/* <Form.Group className='mt-3'>
                <Form.Label>Provinsi </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_ref_province"
                  control={control}
                  errors={errors}
                  labelField={'name'}
                  valueField={'id_ref_province'}
                  pathServiceName={'master.adm_wilayah.provinsi'}
                  queryParams={{ sort_by: 'name' }}
                  setValue={setValue}
                  options={dataSelected?.ref_province}
                ></SelectAsyncDynamic>
              </Form.Group>

              <Form.Group className='mt-3'>
                <Form.Label>Kab/Kota </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_ref_regency"
                  fieldNameParent="id_ref_province"
                  control={control}
                  errors={errors}
                  labelField={'name'}
                  valueField={'id_ref_regency'}
                  pathServiceName={'master.adm_wilayah.kota_kab'}
                  watchParent={watchProvince}
                  isDisabled={!watchProvince}
                  queryParams={{ sort_by: 'name' }}
                  setValue={setValue}
                  options={dataSelected?.ref_regency}
                ></SelectAsyncDynamic>
              </Form.Group>

              <Form.Group className='mt-3'>
                <Form.Label>Kecamatan </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_ref_district"
                  fieldNameParent="id_ref_regency"
                  control={control}
                  errors={errors}
                  labelField={'name'}
                  valueField={'id_ref_district'}
                  pathServiceName={'master.adm_wilayah.kecamatan'}
                  watchParent={watchKabKota}
                  isDisabled={!watchKabKota}
                  queryParams={{ sort_by: 'name' }}
                  setValue={setValue}
                  options={dataSelected?.ref_district}
                ></SelectAsyncDynamic>
              </Form.Group> */}

              {/* <Form.Group className='mt-3' controlId='lat'>
                <Form.Label>
                  Latitude <RequiredInfo />
                </Form.Label>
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
                <Form.Label>
                  Longitude <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register('lon')}
                  isInvalid={errors.lon}
                  type="number"
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.lon?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='kva'>
                <Form.Label>kVA</Form.Label>
                <Form.Control
                  {...register('kva')}
                  isInvalid={errors.kva}
                  type="number"
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.kva?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='phase'>
                <Form.Label>Phase</Form.Label>
                <Form.Control
                  {...register('phase')}
                  isInvalid={errors.phase}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.phase?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='no_urut'>
                <Form.Label>No Urut</Form.Label>
                <Form.Control
                  type="number"
                  {...register('no_urut')}
                  isInvalid={errors.no_urut}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.no_urut?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              <div className="d-flex justify-content gap-4 mt-3">
                <Form.Group controlId='rekon_beban'>
                  <Form.Label>Rekon Beban</Form.Label>
                  <Form.Check
                    type="switch"
                    id="rekon_beban"
                    {...register("rekon_beban")}
                    label={watchRekon ? "Iya" : "Tidak"}
                  />
                </Form.Group>

                <Form.Group controlId='status_listrik'>
                  <Form.Label>Status Listrik</Form.Label>
                  <Form.Check
                    type="switch"
                    id="status_listrik"
                    {...register("status_listrik")}
                    label={watchStatus ? "Active" : "Inactive"}
                  />
                </Form.Group>

                <Form.Group controlId='entri_tegangan_trafo'>
                  <Form.Label>Telemetering Trafo</Form.Label>
                  <Form.Check
                    type="switch"
                    id="entri_tegangan_trafo"
                    {...register("entri_tegangan_trafo")}
                    label={watchStatusTrafo ? "Active" : "Inactive"}
                  />
                </Form.Group>

                <Form.Group controlId='entri_kwh_harian'>
                  <Form.Label>Telemetering KWH</Form.Label>
                  <Form.Check
                    type="switch"
                    id="entri_kwh_harian"
                    {...register("entri_kwh_harian")}
                    label={watchStatusKwh ? "Active" : "Inactive"}
                  />
                </Form.Group>
              </div>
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
                              <InputGroup.Text>MW</InputGroup.Text>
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
                              <InputGroup.Text>MW</InputGroup.Text>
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
                              <InputGroup.Text>MW</InputGroup.Text>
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
                            <InputGroup.Text>A</InputGroup.Text>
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
                            <InputGroup.Text>A</InputGroup.Text>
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
                            <InputGroup.Text>A</InputGroup.Text>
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
                      <InputGroup.Text>HZ</InputGroup.Text>
                    </InputGroup>
                    {get(errors, "id_f") && (
                      <div className='invalid-feedback d-block'>
                        {get(errors, "id_f")?.message}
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
          </Row>
          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' disabled={loading}>Simpan</Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
