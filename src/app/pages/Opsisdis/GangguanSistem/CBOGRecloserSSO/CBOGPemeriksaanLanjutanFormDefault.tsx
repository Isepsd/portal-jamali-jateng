
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";


import React ,{useEffect}from "react";
import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import { useWatch } from "react-hook-form";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

interface IPemeriksaanLanjutanForm {
  control: any
  errors: any
  register: any
  setValue?: any
}

export default function PemeriksaanLanjutanForm({
  control,
  errors,
  register,
  setValue,
  
}: IPemeriksaanLanjutanForm) {
   
  // const OPTION_PROTEKSI = [
  //   { label: 'GANGGUAN TRAFO GI', value: 'GANGGUAN TRAFO GI' },
  //   { label: 'PENGAMANAN TRAFO GI', value: 'PENGAMANAN TRAFO GI' },
  // ];

  const OPTION_SISI = [
    { label: 'TRAFO GI', value: 'TRAFO GI' },
    { label: 'INCOMING 20KV', value: 'INCOMING 20KV' },
  ];

  // const watchPemilik = useWatch({ control, name: "up3_id" });
  const watchGI = useWatch({ control, name: "gardu_induk_id" });
  const watchTrafo = useWatch({ control, name: "trafo_id" });

  useEffect(() => {
    if (watchGI) {
      setValue('gardu_induk_id', watchGI);
      console.log('gardu_induk_id:', watchGI);
    }
  }, [watchGI, setValue]);

  useEffect(() => {
    if (watchTrafo) {
      setValue('trafo_id', watchTrafo);
      console.log('trafo_id:', watchTrafo);
    }
  }, [watchTrafo, setValue]);

  
  return (

    <>
            
      
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                      No Ggn
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                          {...register('no_ggn')}
                          isInvalid={errors.no_ggn}
                          disabled
                        />
                        <Form.Control.Feedback type='invalid'>
                          {errors?.no_ggn?.message}
                        </Form.Control.Feedback>
                        </Col>
                  <Form.Label column md={2}>
                      Jam Padam :
                    </Form.Label>
                    <Col md={4}>
                    <InputDate
                      errors={errors}
                      register={register}
                      // type="datetime-local"
                      type="time"
                      fieldName="jam_padam"
                      // step={1}
                      disabled={true}
                    />
                    </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={2}>
                  GI :
                    </Form.Label>
                    <Col md={4}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'gardu_induk_id'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                        watchParent={watchGI} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          sort_by: "nama_lokasi",
                          id_ref_jenis_lokasi:JENIS_LOKASI().gardu_induk,
                          page:-1,
                          limit:100,
                          id_ref_lokasi:watchGI,
                        }}
                        isDisabled={true}
                        setValue={setValue}
                      />
                      </Col>
                    {/* <Form.Label column md={2}>
                  Trafo :
                    </Form.Label>
                    <Col md={4}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'trafo_id'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                        watchParent={watchTrafo} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          // id_gardu_induk: watchGI, // Gunakan Trafo yang dipilih untuk query
                          sort_by: "nama_lokasi",
                          // id_ref_jenis_lokasi:
                          // watchGI
                          //   ? (JENIS_LOKASI() as any)["trafo_gi"]
                          //   : (JENIS_LOKASI() as any)["kosong"],
                          id_ref_jenis_lokasi:JENIS_LOKASI().trafo_gi,
                          id_ref_lokasi:watchTrafo,
                          page:-1,
                          limit:100
                        }}
                        isDisabled={true}
                        setValue={setValue}
                      />
                      </Col> */}
                    <Form.Label column md={2}>
                  Tegangan
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('tegangan')}
                      isInvalid={errors.tegangan}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.tegangan?.message}
                    </Form.Control.Feedback>
                    </Col>
                  </Form.Group>
                  <hr />
                  {/* <Form.Group as={Row} className='mb-3'> */}
                  {/* <Form.Label column md={2}>
                  Penyulang
                    </Form.Label>
                    <Col md={4}>
                    <SelectAsyncDynamic
                        required={false}
                        fieldName={'id_feeder'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}// Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          id_gardu_induk: watchGI, // Gunakan Trafo yang dipilih untuk query
                          sort_by: "nama_lokasi",
                          // id_ref_jenis_lokasi:
                          // watchGI
                          //   ? (JENIS_LOKASI() as any)["trafo_gi"]
                          //   : (JENIS_LOKASI() as any)["kosong"],
                          id_ref_jenis_lokasi:JENIS_LOKASI().penyulang,
                          page:-1,
                          limit:100
                        }}
                        isDisabled={true}
                      />
                    </Col> */}
                  {/* </Form.Group>
                  <hr /> */}
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Penyebab Gangguan
                    </Form.Label>
                    <Col md={4}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'penyebab_ggn_id'}
                        pathServiceName={'master.opsisdis.rekap_padam.penyebab_gangguan'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                      {/* <Form.Control
                          {...register('penyebab_ggn_id')}
                          isInvalid={errors.penyebab_ggn_id}
                        />
                        <Form.Control.Feedback type='invalid'>
                          {errors?.penyebab_ggn_id?.message}
                        </Form.Control.Feedback> */}
                    </Col>
                    <Form.Label column md={2}>
                      Keterangan Gangguan
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                          {...register('keterangan_ggn')}
                          isInvalid={errors.keterangan_ggn}
                        />
                        <Form.Control.Feedback type='invalid'>
                          {errors?.keterangan_ggn?.message}
                        </Form.Control.Feedback>
                        </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  {/* <Form.Label column md={2}>
                  Jenis Manuver
                    </Form.Label>
                    <Col md={4}>
                    <SelectFormStatic
                        control={control}
                        errors={errors}
                        fieldName={`jenis_manuver`}
                        options={OPTION_PROTEKSI}
                      />
                    </Col> */}
                  <Form.Label column md={2}>
                  Kategori Gangguan
                    </Form.Label>
                    <Col md={4}>
                    {/* <Form.Control
                      {...register('nama_gangguan')}
                      isInvalid={errors.nama_gangguan}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.nama_gangguan?.message}
                    </Form.Control.Feedback> */}
                    <SelectAsyncDynamic
                        required={false}
                        fieldName={'kategori_ggn_id'}
                        pathServiceName={'master.opsisdis.rekap_padam.kategori_gangguan'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                    </Col>
                    <Form.Label column md={2}>
                  Sisi Gangguan
                    </Form.Label>
                    <Col md={4}>
                    <SelectFormStatic
                        control={control}
                        errors={errors}
                        fieldName={`sisi_ggn`}
                        options={OPTION_SISI}
                      />
                    </Col>
                  </Form.Group>
                  <hr />
                  {/* <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={3}>
                  Kode Gangguan
                    </Form.Label>
                    <Col md={9}>
                    <SelectAsyncDynamic
                        required={false}
                        fieldName={'kode_gangguan'}
                        pathServiceName={'master.opsisdis.rekap_padam.penyebab_gangguan'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />    
                    </Col>
                  </Form.Group>
                  <hr /> */}
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={2}>
                    MVA Lost (MVA)
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                      {...register('mva_lost')}
                      isInvalid={errors.mva_lost}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.mva_lost?.message}
                    </Form.Control.Feedback>
                        </Col>
                    <Form.Label column md={2}>
                    Daerah Padam
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                      {...register('daerah_padam')}
                      isInvalid={errors.daerah_padam}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.daerah_padam?.message}
                    </Form.Control.Feedback>
                        </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Indikasi Rele Trafo
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('indikasi_rele_trafo')}
                      isInvalid={errors.indikasi_rele_trafo}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.indikasi_rele_trafo?.message}
                    </Form.Control.Feedback>
                    </Col>
                    <Form.Label column md={2}>
                    Indikasi Rele Penyulang
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                      {...register('indikasi_rele_penyulang')}
                      isInvalid={errors.indikasi_rele_penyulang}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.indikasi_rele_penyulang?.message}
                    </Form.Control.Feedback>
                        </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Amp. Trafo (A)
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('amper_trafo')}
                      isInvalid={errors.amper_trafo}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.amper_trafo?.message}
                    </Form.Control.Feedback>
                    </Col>
                    <Form.Label column md={2}>
                    Amp. Penyulang (A)
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                      {...register('amper_penyulang')}
                      isInvalid={errors.amper_penyulang}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.amper_penyulang?.message}
                    </Form.Control.Feedback>
                        </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Amp. Masuk Trafo (A)
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('amper_masuk_trafo')}
                      isInvalid={errors.amper_masuk_trafo}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.amper_masuk_trafo?.message}
                    </Form.Control.Feedback>
                    </Col>
                    <Form.Label column md={2}>
                    Amp. Masuk Penyulang (A)
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                      {...register('amper_masuk_penyulang')}
                      isInvalid={errors.amper_masuk_penyulang}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.amper_masuk_penyulang?.message}
                    </Form.Control.Feedback>
                        </Col>
                  </Form.Group>
                  <hr />
                  {/* <Form.Group as={Row} className='mb-3'> */}
                  {/* <Form.Label column md={2}>
                  Lama Padam (menit)
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('lama_padam')}
                      isInvalid={errors.lama_padam}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.lama_padam?.message}
                    </Form.Control.Feedback>
                    </Col> */}
                  {/* </Form.Group> */}
                  {/* <hr /> */}
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  KWH Lost (kWh)
                    </Form.Label>
                    <Col md={4}>
                    <Form.Control
                      {...register('kwh_lost')}
                      isInvalid={errors.kwh_lost}
                    />
                    <Form.Control.Feedback type='invalid'>
                      {errors?.kwh_lost?.message}
                    </Form.Control.Feedback>
                    </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Dispatcher 1
                    </Form.Label>
                    <Col md={4}>
                    <SelectAsyncDynamic
                        required={false}
                        fieldName={'dispatcher1_id'}
                        pathServiceName={'master.opsisdis.rekap_padam.ref_ep_petugas'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                    </Col>
                    <Form.Label column md={2}>
                    Dispatcher 2
                        </Form.Label>
                        <Col md={4}>
                        <SelectAsyncDynamic
                        required={false}
                        fieldName={'dispatcher2_id'}
                        pathServiceName={'master.opsisdis.rekap_padam.ref_ep_petugas'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                        </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={2}>
                      Pengawas
                        </Form.Label>
                        <Col md={4}>
                        <SelectAsyncDynamic
                        required={false}
                        fieldName={'pengawas_id'}
                        // pathServiceName={'master.opsisdis.rekap_padam.ref_ep_petugas'}
                        pathServiceName={'master.admin_ksa.pengawas'}
                        labelField={'nama'}
                        valueField={'id'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                        </Col>
                  </Form.Group>
                   
      
     
    </>
  )
}