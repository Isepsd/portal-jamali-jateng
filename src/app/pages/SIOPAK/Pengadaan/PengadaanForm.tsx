import React, { useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useWatch } from "react-hook-form";
import ButtonCancel from '@app/components/Button/ButtonCancel';

import { API_PATH } from '@app/services/_path.service';
import FormData from '@app/modules/Form/FormData';
import { PengadaanField, IPengadaan } from '@app/interface/master-data/pengadaan.interface';
import Button from '@app/components/Button/Button';
import FormInputControl from '@app/components/Input/FormInputControl';
import FormInputControlAngka from '@app/components/Input/FormInputControlAngka';
import InputDate from "@app/components/Date/InputDate";
import RequiredInfo from "@app/components/Info/RequiredInfo";
import CardWidget from "@app/components/Card/CardWidgetBlack";
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";


export default function CuacaForm() {
  const [path] = useState(API_PATH().master.siopak.pengadaan);
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);
    /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    judul: Yup.string().required(),
    bidang: Yup.string().nullable(),
    nodin: Yup.string().nullable(),
    no_pr: Yup.string().nullable(),
    no_rks: Yup.string().nullable(),
    nilai_anggaran: Yup.string().nullable(),
    hps: Yup.string().nullable(),
    no_spk: Yup.string().nullable(),
    nilai_spk: Yup.string().nullable(),
    no_po: Yup.string().nullable(),
    // alasan_pembatalan: Yup.string().nullable(),
    keterangan_dashboard: Yup.string().nullable(),
    tanggal_nodin: Yup.string().required("Tanggal Nodin harus diisi"),
    terima_nodin: Yup.string().nullable(),
    tanggal_rks: Yup.string().nullable(),
    tanggal_awal: Yup.string().nullable(),
    tanggal_akhir: Yup.string().nullable(),
    tanggal_akhir_perjanjian: Yup.string().nullable(),
    sumber_anggaran: Yup.string().nullable(),
    jenis: Yup.string().nullable(),
    metode: Yup.string().nullable(),
    penyedia: Yup.string().nullable(),
    pemeliharaan: Yup.string().nullable(),
    cara_bayar: Yup.string().nullable(),
    // id_induk: Yup.string().nullable(),
    id_induk: Yup.string().when("jenis", {
          is: (val: string) => val === "e7249898-d491-4db3-b9e5-d5d51651c05f",
          then: Yup.string().required(
            "Id Induk harus diisi ketika Kontrak Rinci atau SPK"
          ),
          otherwise: Yup.string().nullable(),
        }),
        
  });

  const { register, handleSubmit, setValue, setError,control,  formState } =
    useForm<IPengadaan>({
      resolver: yupResolver(validationSchema),
    });
  
  const watchStatus = useWatch({ control, name: "status" });
  const watchJaminan = useWatch({ control, name: "status_jaminan" });
  const isDisabled = String(watchStatus) === "1";
  const { errors }: any = formState || {};
   const watchJenisSPK = useWatch({ control, name: "jenis" });
  const BIDANG22 = [
    { label: 'FASOP', value: 'FASOP' },
    { label: 'HAR 20KV', value: 'HAR 20KV' },
    { label: 'K3L', value: 'K3L' },
    { label: 'OPSISDIS', value: 'OPSISDIS' },
    { label: 'KU', value: 'KU' },
  ];  
  const JAMINANN = [
    { label: 'IYA', value: '1' },
    { label: 'TIDAK', value: '0' },
  ];  
  const onSubmitForm = (data: any) => {
    const params = { ...data };
    setDataParams(params);
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={PengadaanField}
        path={path}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            
            <Col md={3} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Waktu SPK"
                      >
              <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Nodin <RequiredInfo />
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_nodin"
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Terima Nodin
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="terima_nodin"
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal RKS 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_rks"
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            
              </CardWidget>
            </Col>
            <Col md={6} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Judul"
                      >
              <FormInputControl
                required={true}
                labelName='judul'
                type='text'
                register={register('judul')}
                isInvalid={errors?.judul as boolean | undefined}
                message={errors?.judul?.message}
                placeholder='ketik judul disini'
              />
              <FormInputControl
                required={false}
                labelName='Keterangan Dashboard'
                type='text'
                register={register('keterangan_dashboard')}
                isInvalid={errors?.keterangan_dashboard as boolean | undefined}
                message={errors?.keterangan_dashboard?.message}
                placeholder='keterangan_dashboard'
              />
            </CardWidget>
            
            </Col>
            <Col md={3} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Detail Keuangan Pengadaan"
                      >
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-5 col-form-label">
                                  Nilai Anggaran
                </Form.Label>
                
                <Col md={7}>
              <FormInputControlAngka
                required={false}
                labelName=""
                type="text"                          // ubah jadi text
                inputMode="numeric"                 // biar keyboard HP muncul angka
                placeholder="1500000000"
                register={register('nilai_anggaran', {
                  onChange: (e: any) => {
                    // Hapus semua selain angka secara paksa
                    e.target.value = e.target.value.replace(/[^0-9]/g, '');
                  },
                  setValueAs: (value: string) => value ? parseInt(value, 10) : null
                })}
                isInvalid={!!errors?.nilai_anggaran}
                message={errors?.nilai_anggaran?.message}
              />
              </Col>
              </Form.Group>
              
            {/* </Col>
            <Col md='6'> */}
              
              
            {/* </Col>
            
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Sumber Anggaran
              </Form.Label>
              <Col md={7}>
                <SelectAsyncDynamic
                  fieldName="sumber_anggaran"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.sumber_anggaran"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Cara Bayar
              </Form.Label>
              <Col md={7}>
                <SelectAsyncDynamic
                  fieldName="cara_bayar"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.cara_bayar"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              </Form.Group>
              </CardWidget>
            </Col>
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Penomoran SPK"
                      >
            {/* </Col>
            <Col md='6'> */}
              <FormInputControl
                required={false}
                labelName='No.PR'
                type='text'
                register={register('no_pr')}
                isInvalid={errors?.no_pr as boolean | undefined}
                message={errors?.no_pr?.message}
                placeholder='no_pr'
              />
              
            {/* </Col>
            <Col md='6'> */}
              <FormInputControl
                required={false}
                labelName='No.RKS'
                type='text'
                register={register('no_rks')}
                isInvalid={errors?.no_rks as boolean | undefined}
                message={errors?.no_rks?.message}
                placeholder='no_rks'
              />
              
            {/* </Col>
            <Col md='6'> */}
              <FormInputControl
                required={false}
                labelName='No.SPK'
                type='text'
                register={register('no_spk')}
                isInvalid={errors?.no_spk as boolean | undefined}
                message={errors?.no_spk?.message}
                placeholder='no_spk'
              />
              
            {/* </Col>
            <Col md='6'> */}
              
              
              </CardWidget>
            </Col>
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Parameter Utama Pengadaan"
                      >
              <FormInputControl
                required={false}
                labelName='NODIN'
                type='text'
                register={register('nodin')}
                isInvalid={errors?.nodin as boolean | undefined}
                message={errors?.nodin?.message}
                placeholder='nodin'
              />          
              {/* <FormInputControl
                required={false}
                labelName='Bidang'
                type='text'
                register={register('bidang')}
                isInvalid={errors?.bidang as boolean | undefined}
                message={errors?.bidang?.message}
                placeholder='bidang'
              /> */}
              <Form.Label column md={4}>
                Bidang
              </Form.Label>
              <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`bidang`}
                options={BIDANG22}
              />
              </Col>
            {/* </Col>
            
            <Col md='6'> */}
              <FormInputControl
                required={false}
                labelName='HPS'
                type='text'
                register={register('hps')}
                isInvalid={errors?.hps as boolean | undefined}
                message={errors?.hps?.message}
                placeholder='hps'
              />
              <Form.Label column md={4}>
                Vendor
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="penyedia"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.master_vendor"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
            {/* </Col>
            <Col md='6'> */}
              
              </CardWidget>
            </Col>
            
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Spesifikasi Kontrak SPK"
                      >
              <Form.Label column md={4}>
                Jenis Kontrak
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="jenis"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.jenis_spk"}
                  queryParams={{ order_by : 'no_urut',page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              {watchJenisSPK == "e7249898-d491-4db3-b9e5-d5d51651c05f" && (
              <Form.Group>
              <Form.Label column md={4}>
                KHS Induk
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_induk"
                  control={control}
                  errors={errors}
                  labelField={"judul"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.pengadaan"}
                  queryParams={{ jenis_id:'04b0d069-d541-4ac2-b403-fd9df1e6b33b',page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              </Form.Group>
              )}
            {/* {watchJenisSPK == "e7249898-d491-4db3-b9e5-d5d51651c05f" && (
              <Form.Group>
              <Form.Label column md={4}>
                Kontrak Rinci (Induk)
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="id_induk"
                  control={control}
                  errors={errors}
                  labelField={"judul"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.pengadaan"}
                  queryParams={{ jenis_id:'e7249898-d491-4db3-b9e5-d5d51651c05f',page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              </Form.Group>
              )} */}
            {/* </Col>
            
            <Col md='6'> */}
              <Form.Label column md={4}>
                Pemeliharaan SPK
              </Form.Label>
              <Col md={8}>
                {/* <SelectAsyncDynamic
                  fieldName="pemeliharaan"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.pemeliharaan_spk"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                /> */}
                <FormInputControl
                  required={false}
                  labelName=''
                  type='text'
                  register={register('pemeliharaan')}
                  isInvalid={errors?.pemeliharaan as boolean | undefined}
                  message={errors?.pemeliharaan?.message}
                  placeholder='pemeliharaan'
                />
              </Col>
            {/* </Col>
            <Col md='6'> */}
              <Form.Label column md={4}>
                Metode Pengadaan
              </Form.Label>
              <Col md={8}>
                <SelectAsyncDynamic
                  fieldName="metode"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.metode_spk"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              <Form.Label column md={4}>
                Jaminan Pelaksanaan
              </Form.Label>
              <Col md={8}>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName={`status_jaminan`}
                options={JAMINANN}
              />
              </Col>
              </CardWidget>
            </Col>
            {(watchJaminan == "1") && (
             
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Jaminan Pelaksanaan"
                      >
            
              <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                No Jaminan
              </Form.Label>
              <Col md={7}>
              <FormInputControl
                required={false}
                labelName=''
                type='text'
                register={register('no_bank_garansi')}
                isInvalid={errors?.no_bank_garansi as boolean | undefined}
                message={errors?.no_bank_garansi?.message}
                placeholder='no_bank_garansi'
              />
              </Col>
              </Form.Group>
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Terbit
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_jaminan"
                />
              </Col>
              </Form.Group>
            
              <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                Bank
              </Form.Label>
              <Col md={7}>
                <SelectAsyncDynamic
                  fieldName="bank"
                  control={control}
                  errors={errors}
                  labelField={"nama"}
                  valueField={"id"}
                  pathServiceName={"master.siopak.master_bank"}
                  queryParams={{ page: 1, limit: 10 }}
                  setValue={setValue}
                />
              </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-5 col-form-label">
                                  Nilai Jaminan
                </Form.Label>
                
                <Col md={7}>
              <FormInputControlAngka
                required={false}
                labelName=""
                type="text"                          // ubah jadi text
                inputMode="numeric"                 // biar keyboard HP muncul angka
                placeholder="1500000000"
                register={register('nilai_jaminan', {
                  onChange: (e: any) => {
                    // Hapus semua selain angka secara paksa
                    e.target.value = e.target.value.replace(/[^0-9]/g, '');
                  },
                  setValueAs: (value: string) => value ? parseInt(value, 10) : null
                })}
                isInvalid={!!errors?.nilai_jaminan}
                message={errors?.nilai_jaminan?.message}
              />
              </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Berlaku
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_berlaku"
                />
              </Col>
              </Form.Group>
              </CardWidget>
            </Col>  
            )}
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Lanjut SPK"
                      >
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Awal 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_awal"
                  disabled={isDisabled}
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Akhir 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_akhir"
                  disabled={isDisabled}
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Akhir Perjanjian 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_akhir_perjanjian"
                  disabled={isDisabled}
                />
              </Col>
              </Form.Group>  
              <FormInputControl
                required={false}
                labelName='No.PO'
                type='text'
                register={register('no_po')}
                isInvalid={errors?.no_po as boolean | undefined}
                message={errors?.no_po?.message}
                placeholder='no_po'
                readOnly={isDisabled}
              />
              <FormInputControl
                required={false}
                labelName='Nilai SPK'
                type='text'
                register={register('nilai_spk')}
                isInvalid={errors?.nilai_spk as boolean | undefined}
                message={errors?.nilai_spk?.message}
                placeholder='nilai_spk'
                readOnly={isDisabled}
              />
              </CardWidget>
            </Col>
            
          </Row>

          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' isLoading={loading}>
              Save
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
