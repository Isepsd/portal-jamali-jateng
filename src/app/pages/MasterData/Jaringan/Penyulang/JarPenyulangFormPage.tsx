import React, { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Row, Col, Form, InputGroup, Table } from "react-bootstrap";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import InputForm from "@app/components/Input/FormInputNoLabel";
import ButtonCancel from "@app/components/Button/ButtonCancel";
import FormData from "@app/modules/Form/FormData";

import {
  IJaringanPenyulang,
  JaringanPenyulangField,
} from "@app/interface/jaringan-penyulang.interface";
import RequiredInfo from "@app/components/Info/RequiredInfo";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import {
  OPTIONS_JENIS_JARINGAN,
  OPTIONS_STATUS_JARINGAN,
} from "@app/configs/select-options.config";
import { get } from "lodash";
import { API_PATH } from "@app/services/_path.service";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import Button from "@app/components/Button/Button";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import FormMappingScada from "@app/modules/MasterData/FormMappingScada";
import {
  OPTIONS_FUNGSI_PERALATAN,
  OPTIONS_JENIS_PENYULANG,
} from "@app/configs/select-options/jaringan.select";

export default function JarPenyulangForm() {
  const { id } = useParams();

  const { currentUser } = useSelector((state: any) => state.auth);

  const statusJaringanOptions = OPTIONS_STATUS_JARINGAN();
  const jenisJaringanOptions = OPTIONS_JENIS_JARINGAN();
  const jenisPenyulang = OPTIONS_JENIS_PENYULANG;
  const jenisPeralatan = OPTIONS_FUNGSI_PERALATAN;
  // const optionsParentInduk = OPTIONS_PARENT_INDUK;

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected, setDataSelected] = useState<any>();

  /** FORM  HANDLE */
  const validationSchema: any = Yup.object().shape({
    nama_lokasi: Yup.string().nullable(),
    alamat: Yup.string().nullable(),
    id_gardu_induk: Yup.string().nullable(),
    id_pembangkit: Yup.string().nullable(),
    id_gardu_hubung: Yup.string().nullable(),
    id_trafo_gi: Yup.string().nullable(),
    id_parent_lokasi: Yup.string().nullable(),
    id_uid: Yup.string().nullable(),
    id_unit_induk: Yup.string().nullable(),
    id_up3_1: Yup.string().nullable(),
    id_ulp_1: Yup.string().nullable(),
    jenis_jaringan: Yup.string().nullable(),
    jenis_penyulang: Yup.string().nullable(),
    fungsi_lokasi: Yup.string().nullable(),
    status_penyulang: Yup.string().nullable(),
    status_listrik: Yup.string()
      .nullable()
      .transform((_, v) => (v == "1" ? "1" : "0")),
    status_flisr: Yup.string()
    .nullable()
    .transform((_, v) => (v == "1" ? "1" : "0")),
    entri_beban_penyulang: Yup.string()
      .nullable()
      .transform((_, v) => (v == "1" ? "1" : "0")),
    entri_kwh_harian: Yup.string()
      .nullable()
      .transform((_, v) => (v == "1" ? "1" : "0")),
    rekon_beban: Yup.string()
      .nullable()
      .transform((_, v) => (v == "1" ? "1" : "0")),
    lat: Yup.number().nullable(),
    lon: Yup.number().nullable(),
    id_pemilik: Yup.string().nullable(),
    i_max: Yup.string().nullable(),
    // dcc: Yup.string().nullable(),
    id_penyulang: Yup.string().nullable(),
    // id_i: Yup.string().required('ID Arus harus diisi'),
    // id_v: Yup.string().required('ID Tegangan harus diisi'),
    // id_p: Yup.string().required('ID Daya harus diisi'),
    // id_amr: Yup.string().required('ID AMR harus diisi'),
    // id_portal_ext: Yup.string().required('ID Portal EXT harus diisi'),
    // ratio_ct: Yup.number().typeError('Data ini harus bilangan bulat').required('Data ini harus diisi'),
    // ratio_vt: Yup.number().typeError('Data ini harus bilangan bulat').required('Data ini harus diisi'),
    // faktor_kali: Yup.string().nullable().required('Faktor Kali harus diisi'),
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
    sinkron_data: Yup.string().nullable(),
    id_i: Yup.string().nullable(),
    kode_lokasi: Yup.string(),
    id_v: Yup.string().nullable(),
    ssot_number: Yup.string().nullable(),
    // id_p: Yup.string().nullable(),
    id_amr: Yup.string().nullable(),
    id_pf: Yup.string().nullable(),
    id_portal_ext: Yup.string().nullable(),
    panjang_jaringan: Yup.number().typeError("Data harus number"),
    jumlah_pelanggan: Yup.number().typeError("Data harus number"),
    // no_urut: Yup.string().typeError("Data harus angka").required('No Urut Cell harus diisi'),
    url_webservice: Yup.string().nullable(),
    id_scd_load: Yup.string().nullable(),
    id_scd_cb_lbs: Yup.string().nullable(),
    jumlah_keypoint: Yup.number().nullable().typeError("Data harus number"),
    avg_keypoint: Yup.number().nullable().typeError("Data harus number"),
  });

  const [formModel] = useState<any>({
    entri_kwh_harian: "1",
    entri_beban_penyulang: "1",
    status_listrik: "1",
    lat: 0,
    lon: 0,
    rekon_beban: "0",
  });
  const { register, handleSubmit, setValue, setError, control, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};
  /** SUBSCRIBE FORM CHANGES */
  const watchGarduInduk = useWatch({ control, name: "id_gardu_induk" });
  const watchUnitInduk = useWatch({ control, name: "id_unit_induk" });
  const watchUP3_1 = useWatch({ control, name: "id_up3_1" });
  // const watchProvince = useWatch({ control, name: 'id_ref_province' });
  // const watchKabKota = useWatch({ control, name: 'id_ref_regency' });
  // const watchJenisParent = useWatch({ control, name: 'jenis_parent' });
  const watchIDParent = useWatch({ control, name: "id_parent_lokasi" });
  const watchStatus = useWatch({ control, name: "status_listrik" });
  const watchRekon = useWatch({ control, name: "rekon_beban" });
  const watchStatusPeny = useWatch({ control, name: "entri_beban_penyulang" });
  const watchStatusKwh = useWatch({ control, name: "entri_kwh_harian" });
  // Biar saat edit, form langsung terisi walaupun data dari id_parent_lokasi
  useEffect(() => {
    if (dataSelected?.id_parent_lokasi && !dataSelected?.id_trafo_gi) {
      setValue("id_trafo_gi", dataSelected.id_parent_lokasi);
    }
  }, [dataSelected, setValue]);
  const onSubmitForm = (data: IJaringanPenyulang) => {
    let id_parent_lokasi: any;
    if (data?.id_gardu_hubung) {
      id_parent_lokasi = data?.id_gardu_hubung;
    }
    if (data?.id_trafo_gi) {
      id_parent_lokasi = data?.id_trafo_gi;
    }
    if (data?.id_pembangkit) {
      id_parent_lokasi = data?.id_pembangkit;
    }

    data.id_parent_lokasi = id_parent_lokasi; //data?.id_trafo_gi;
    data.id_ref_jenis_lokasi = JENIS_LOKASI().penyulang;
    data.tree_jaringan = 1;
    if (id) {
      data.id_user_updated = currentUser.id_user;
    } else {
      data.id_user_created = currentUser.id_user;
    }
    setDataParams(data);
  };

  // console.log("errors", errors);

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={JaringanPenyulangField}
        path={API_PATH().master.jaringan.ref_lokasi}
        customLabel="state"
        onLoading={setLoading}
        onGetDataResult={setDataSelected}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className="mb-3">
            {/* LEFT COLUMN  */}
            <Col md="7">
              <Form.Group className="mt-3" controlId="kode_lokasi">
                <Form.Label>Kode Penyulang</Form.Label>
                <Form.Control
                  {...register("kode_lokasi")}
                  isInvalid={errors.kode_lokasi}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.kode_lokasi?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="ssot_number">
                <Form.Label>Kode SSOT</Form.Label>
                <Form.Control
                  {...register("ssot_number")}
                  isInvalid={errors.ssot_number}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.ssot_number?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="nama_lokasi">
                <Form.Label>
                  Nama Penyulang <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register("nama_lokasi")}
                  isInvalid={errors.nama_lokasi}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.nama_lokasi?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="alamat">
                <Form.Label>Coverage</Form.Label>
                <Form.Control
                  as="textarea"
                  {...register("alamat")}
                  isInvalid={errors.alamat}
                  style={{ height: "8rem" }}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.alamat?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="panjang_jaringan">
                <Form.Label>Panjang Jaringan</Form.Label>
                <Form.Control
                  type="number"
                  {...register("panjang_jaringan")}
                  isInvalid={errors.panjang_jaringan}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.panjang_jaringan?.message}
                </Form.Control.Feedback>
              </Form.Group>
              {/* <Form.Group className='mt-3' controlId='jenis_parent'>
                <Form.Label>Parent (Induk)</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'jenis_parent'}
                  options={optionsParentInduk}
                ></SelectFormStatic>
              </Form.Group> */}
              {/* {(watchJenisParent == 'PEMBANGKIT') && */}
              <Form.Group className="mt-3">
                <Form.Label>
                  Pembangkit <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_pembangkit"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    id_ref_lokasi: watchIDParent,
                    id_ref_jenis_lokasi: JENIS_LOKASI().pembangkit,
                  }}
                  setValue={setValue}
                  options={dataSelected?.pembangkit}
                ></SelectAsyncDynamic>
              </Form.Group>
              {/* } */}
              {/* {(watchJenisParent == 'TRAFO GI') && */}
              <Form.Group className="mt-3" controlId="id_uid">
                <Form.Label>
                  Gardu Induk <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_gardu_induk"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{
                    page: 1,
                    limit: 100,
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                  }}
                  setValue={setValue}
                  options={dataSelected?.gardu_induk}
                ></SelectAsyncDynamic>
              </Form.Group>
              {/* } */}
              {/* {(watchJenisParent == 'TRAFO GI') && */}
              <Form.Group className="mt-3" controlId="id_trafo_gi">
                <Form.Label>
                  Trafo GI <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_trafo_gi"
                  // fieldName="id_parent_lokasi"
                  fieldNameParent="id_gardu_induk"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    // id_ref_lokasi: watchIDParent,
                    id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi,
                  }}
                  setValue={setValue}
                  watchParent={watchGarduInduk}
                  isDisabled={!watchGarduInduk}
                  options={dataSelected?.trafo_gi}
                ></SelectAsyncDynamic>
              </Form.Group>
              {/* } */}
              {/* { (watchJenisParent == 'GARDU HUBUNG') && */}
              <Form.Group className="mt-3">
                <Form.Label>
                  Gardu Hubung <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_gardu_hubung"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{
                    page: 1,
                    limit: 100,
                    id_ref_lokasi: watchIDParent,
                    id_ref_jenis_lokasi: JENIS_LOKASI().keypoint,
                    fungsi_lokasi: "GH",
                  }}
                  setValue={setValue}
                  options={dataSelected?.gardu_hubung}
                ></SelectAsyncDynamic>
              </Form.Group>
              {/* } */}
              <Form.Group className="mt-3" controlId="jenis_jaringan">
                <Form.Label>Jenis Jaringan</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={"jenis_jaringan"}
                  options={jenisJaringanOptions}
                ></SelectFormStatic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="status_penyulang">
                <Form.Label>Status Penyulang</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={"status_penyulang"}
                  options={statusJaringanOptions}
                ></SelectFormStatic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="jenis_penyulang">
                <Form.Label>Jenis Penyulang</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={"jenis_penyulang"}
                  options={jenisPenyulang}
                ></SelectFormStatic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="jenis_peralatan">
                <Form.Label>Jenis Peralatan</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={"jenis_peralatan"}
                  options={jenisPeralatan}
                ></SelectFormStatic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="id_pemilik">
                <Form.Label>
                  Pemilik
                  {/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_pemilik"
                  pathServiceName="master.jaringan.ref_lokasi"
                  labelField="nama_lokasi"
                  valueField="id_ref_lokasi"
                  placeholder="Pilih..."
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    status: 1,
                    id_ref_jenis_lokasi_in: `${JENIS_LOKASI().up2d},${
                      JENIS_LOKASI().up2b
                    },${JENIS_LOKASI().up3},${JENIS_LOKASI().uid}`,
                  }}
                />
              </Form.Group>
              <Form.Group className="mt-3" controlId="i_max">
                <Form.Label>
                  Arus Max (A)
                  <RequiredInfo />
                </Form.Label>
                <Form.Control {...register("i_max")} isInvalid={errors.i_max} />
                <Form.Control.Feedback type="invalid">
                  {errors?.i_max?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="jumlah_pelanggan">
                <Form.Label>
                  Total Pelanggan
                  <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register("jumlah_pelanggan")}
                  isInvalid={errors.jumlah_pelanggan}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.jumlah_pelanggan?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mt-3" controlId="id_unit_induk">
                <Form.Label>
                  Unit Induk <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_unit_induk"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().uid }}
                  setValue={setValue}
                  options={dataSelected?.uid}
                ></SelectAsyncDynamic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="id_up3_1">
                <Form.Label>
                  UP3 <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_up3_1"
                  fieldNameParent="id_unit_induk"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().up3 }}
                  setValue={setValue}
                  watchParent={watchUnitInduk}
                  isDisabled={!watchUnitInduk}
                  options={dataSelected?.up3}
                ></SelectAsyncDynamic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="id_ulp_1">
                <Form.Label>ULP</Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_ulp_1"
                  fieldNameParent="id_up3_1"
                  control={control}
                  errors={errors}
                  labelField={"nama_lokasi"}
                  valueField={"id_ref_lokasi"}
                  pathServiceName={"master.jaringan.ref_lokasi"}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().ulp }}
                  setValue={setValue}
                  watchParent={watchUP3_1}
                  isDisabled={!watchUP3_1}
                  options={dataSelected?.ulp}
                ></SelectAsyncDynamic>
              </Form.Group>
              <Form.Group className="mt-3" controlId="jumlah_gardu">
                <Form.Label>
                  Jumlah Gardu
                  <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register("jumlah_gardu")}
                  isInvalid={errors.jumlah_gardu}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.jumlah_gardu?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mt-3" controlId="jumlah_keypoint">
                <Form.Label>
                  Jumlah Keypoint
                  <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register("jumlah_keypoint")}
                  isInvalid={errors.jumlah_keypoint}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.jumlah_keypoint?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mt-3" controlId="avg_keypoint">
                <Form.Label>
                  Average Keypoint
                  <RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register("avg_keypoint")}
                  isInvalid={errors.avg_keypoint}
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.avg_keypoint?.message}
                </Form.Control.Feedback>
              </Form.Group>
              {/* <Form.Group className='mt-3' controlId='dcc'>
                <Form.Label>
                  DCC
                </Form.Label>
                <Form.Control
                  {...register('dcc')}
                  isInvalid={errors.dcc}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.dcc?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='ratio_ct'>
                <Form.Label>
                  Ratio CT
                </Form.Label>
                <Form.Control
                  type="number"
                  {...register('ratio_ct')}
                  isInvalid={errors.ratio_ct}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.ratio_ct?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='ratio_vt'>
                <Form.Label>
                  Ratio VT
                </Form.Label>
                <Form.Control
                  type="number"
                  {...register('ratio_vt')}
                  isInvalid={errors.ratio_vt}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.ratio_vt?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='faktor_kali'>
                <Form.Label>
                  Faktor Kali<RequiredInfo />
                </Form.Label>
                <Form.Control
                  {...register('faktor_kali')}
                  isInvalid={errors.faktor_kali}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.faktor_kali?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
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
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.lon?.message}
                </Form.Control.Feedback>
              </Form.Group> */}
              {/* <Form.Group className='mt-3' controlId='kva'>
                <Form.Label>KVA</Form.Label>
                <Form.Control
                  {...register('kva')}
                  isInvalid={errors.kva}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.kva?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='phase'>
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
                <Form.Label>No Urut Cell</Form.Label>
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
                <Form.Group controlId="rekon_beban">
                  <Form.Label>Rekon Beban</Form.Label>
                  <Form.Check
                    type="switch"
                    id="rekon_beban"
                    {...register("rekon_beban")}
                    label={watchRekon ? "Iya" : "Tidak"}
                  />
                </Form.Group>

                <Form.Group controlId="status_listrik">
                  <Form.Label>Status Listrik</Form.Label>
                  <Form.Check
                    type="switch"
                    id="status_listrik"
                    {...register("status_listrik")}
                    label={watchStatus ? "Active" : "Inactive"}
                  />
                </Form.Group>

                <Form.Group controlId="entri_beban_penyulang">
                  <Form.Label>Telemetering Penyulang</Form.Label>
                  <Form.Check
                    type="switch"
                    id="entri_beban_penyulang"
                    {...register("entri_beban_penyulang")}
                    label={watchStatusPeny ? "Active" : "Inactive"}
                  />
                </Form.Group>

                <Form.Group controlId="entri_kwh_harian">
                  <Form.Label>Telemetering KWH</Form.Label>
                  <Form.Check
                    type="switch"
                    id="entri_kwh_harian"
                    {...register("entri_kwh_harian")}
                    label={watchStatusKwh ? "Active" : "Inactive"}
                  />
                </Form.Group>
                <Form.Group controlId="status_flisr">
                  <Form.Label>Status Flisr</Form.Label>
                  <Form.Check
                    type="switch"
                    id="status_flisr"
                    {...register("status_flisr")}
                    label={watchStatus ? "Active" : "Inactive"}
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
                <Col md={5}>
                  {" "}
                  {/* Memperlebar kolom daya */}
                  <Form.Group className="mb-3">
                    <Form.Label>Daya</Form.Label>
                    <Table bordered>
                      <tbody>
                        <tr>
                          <td>
                            <strong>Active Power (P)</strong>
                          </td>
                          <td className="w-75">
                            {" "}
                            {/* Memperlebar kolom input */}
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_p"
                              />
                              {/* <InputGroup.Text>MW</InputGroup.Text> */}
                            </InputGroup>
                            {get(errors, "id_p") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_p")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>Reactive Power (Q)</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_q"
                              />
                              {/* <InputGroup.Text>MW</InputGroup.Text> */}
                            </InputGroup>
                            {get(errors, "id_q") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_q")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>Apparent Power (S)</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_s"
                              />
                              {/* <InputGroup.Text>MW</InputGroup.Text> */}
                            </InputGroup>
                            {get(errors, "id_s") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_s")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>PF</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_pf"
                              />
                            </InputGroup>
                            {get(errors, "id_pf") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_pf")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </Form.Group>
                </Col>

                {/* Arus Gangguan */}
                <Col md={7}>
                  {" "}
                  {/* Memperkecil area arus gangguan */}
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
                        <td>
                          <strong>IR</strong>
                        </td>
                        <td className="w-50">
                          {" "}
                          {/* Memperkecil form input */}
                          <InputGroup>
                            <InputForm control={control} name="id_ir" />
                            {/* <InputGroup.Text>A</InputGroup.Text> */}
                          </InputGroup>
                          {get(errors, "id_ir") && (
                            <div className="invalid-feedback d-block">
                              {get(errors, "id_ir")?.message}
                            </div>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>IS</strong>
                        </td>
                        <td className="w-50">
                          <InputGroup>
                            <InputForm control={control} name="id_is" />
                            {/* <InputGroup.Text>A</InputGroup.Text> */}
                          </InputGroup>
                          {get(errors, "id_is") && (
                            <div className="invalid-feedback d-block">
                              {get(errors, "id_is")?.message}
                            </div>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>IT</strong>
                        </td>
                        <td className="w-50">
                          <InputGroup>
                            <InputForm control={control} name="id_it" />
                            {/* <InputGroup.Text>A</InputGroup.Text> */}
                          </InputGroup>
                          {get(errors, "id_it") && (
                            <div className="invalid-feedback d-block">
                              {get(errors, "id_it")?.message}
                            </div>
                          )}
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>

                <Col md={5}>
                  {" "}
                  {/* Memperlebar kolom daya */}
                  <Form.Group className="mb-3">
                    <Form.Label>Tegangan</Form.Label>
                    <Table bordered>
                      <tbody>
                        <tr>
                          <td>
                            <strong>RS</strong>
                          </td>
                          <td className="w-75">
                            {" "}
                            {/* Memperlebar kolom input */}
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vrs"
                              />
                            </InputGroup>
                            {get(errors, "id_vrs") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vrs")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>ST</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vst"
                              />
                            </InputGroup>
                            {get(errors, "id_vst") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vst")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>TR</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vtr"
                              />
                            </InputGroup>
                            {get(errors, "id_vtr") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vtr")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>RN</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vrn"
                              />
                            </InputGroup>
                            {get(errors, "id_vrn") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vrn")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>SN</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vsn"
                              />
                            </InputGroup>
                            {get(errors, "id_vsn") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vsn")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>TN</strong>
                          </td>
                          <td className="w-75">
                            <InputGroup>
                              <InputForm
                                control={control}
                                placeholder="0.00"
                                name="id_vtn"
                              />
                            </InputGroup>
                            {get(errors, "id_vtn") && (
                              <div className="invalid-feedback d-block">
                                {get(errors, "id_vtn")?.message}
                              </div>
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group className="mb-3">
                    <Form.Label>Frekuensi</Form.Label>
                    <InputGroup>
                      <InputForm
                        control={control}
                        placeholder="0.00"
                        name={"id_f"}
                      />
                      {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                    </InputGroup>
                    {get(errors, "id_f") && (
                      <div className="invalid-feedback d-block">
                        {get(errors, "id_f")?.message}
                      </div>
                    )}
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>CB LBS</Form.Label>
                    <InputGroup>
                      <InputForm
                        control={control}
                        placeholder="0.00"
                        name={"id_scd_cb_lbs"}
                      />
                      {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                    </InputGroup>
                    {get(errors, "id_scd_cb_lbs") && (
                      <div className="invalid-feedback d-block">
                        {get(errors, "id_scd_cb_lbs")?.message}
                      </div>
                    )}
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>LOAD</Form.Label>
                    <InputGroup>
                      <InputForm
                        control={control}
                        placeholder="0.00"
                        name={"id_scd_load"}
                      />
                      {/* <InputGroup.Text>HZ</InputGroup.Text> */}
                    </InputGroup>
                    {get(errors, "id_scd_load") && (
                      <div className="invalid-feedback d-block">
                        {get(errors, "id_scd_load")?.message}
                      </div>
                    )}
                  </Form.Group>
                </Col>
              </Row>
            </Col>
          </Row>
          <Form.Group className="mt-4">
            <Button type="submit" variant="primary" disabled={loading}>
              Simpan
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
