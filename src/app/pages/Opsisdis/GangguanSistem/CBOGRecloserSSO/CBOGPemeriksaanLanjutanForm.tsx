
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";


import React from "react";
import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import { useWatch } from "react-hook-form";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

interface IPemeriksaanLanjutanForm {
  control: any
  errors: any
  register: any
//  onFilterChange: (field: string, value: any) => void; // Tambahkan prop
  setValue?: any
}

export default function PemeriksaanLanjutanForm({
  control,
  errors,
  register,
  // onFilterChange,
  
}: IPemeriksaanLanjutanForm) {
   
  const OPTION_PROTEKSI = [
    { label: 'GANGGUAN TRAFO GI', value: 'GANGGUAN TRAFO GI' },
    { label: 'PENGAMANAN TRAFO GI', value: 'PENGAMANAN TRAFO GI' },
  ];

  const OPTION_SISI = [
    { label: 'TRAFO GI', value: 'TRAFO GI' },
    { label: 'INCOMING 20KV', value: 'INCOMING 20KV' },
  ];

  // const watchPemilik = useWatch({ control, name: "up3_id" });
  // const watchGI = useWatch({ control, name: "gardu_induk_id" });
  // const watchTrafoGI = useWatch({ control, name: "trafo_id" });
  // useEffect(() => {
  //   if (onFilterChange) {
  //     // onFilterChange("id_gi", watchGI);
  //     onFilterChange("trafo_id", watchTrafoGI);
  //   }
  // }, [watchTrafoGI, onFilterChange]);

  
  return (

    <>
            
      
                  <Form.Group as={Row} className='mb-3'>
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
                    />
                    </Col>
                    <Form.Label column md={2}>
                      No Ggn
                        </Form.Label>
                        <Col md={4}>
                        <Form.Control
                          {...register('no_ggn')}
                          isInvalid={errors.no_ggn}
                        />
                        <Form.Control.Feedback type='invalid'>
                          {errors?.no_ggn?.message}
                        </Form.Control.Feedback>
                        {/* <Form.Control
                          {...register('id_gangguan')}
                          isInvalid={errors.id_gangguan}
                        />
                        <Form.Control.Feedback type='invalid'>
                          {errors?.id_gangguan?.message}
                        </Form.Control.Feedback> */}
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
                        // watchParent={watchPemilik} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          // up3_id:watchPemilik,
                          sort_by: "nama_lokasi",
                          id_ref_jenis_lokasi:JENIS_LOKASI().gardu_induk,
                          page:1,
                          limit:100
                        }}
                      />
                      </Col>
                      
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
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  Jenis Manuver
                    </Form.Label>
                    <Col md={4}>
                    <SelectFormStatic
                        control={control}
                        errors={errors}
                        fieldName={`jenis_manuver`}
                        options={OPTION_PROTEKSI}
                      />
                    </Col>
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
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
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
                  {/* <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={2}>
                  PIC MGT
                    </Form.Label>
                    <Col md={4}>
                    <SelectAsyncDynamic
                        required={false}
                        fieldName={'mgt_id'}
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
                    PIC APKT
                        </Form.Label>
                        <Col md={4}>
                        <SelectAsyncDynamic
                        required={false}
                        fieldName={'apkt_id'}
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
                  <hr /> */}

                  {/* <Form.Group as={Row} className='mb-3'>
                    
                    <Form.Label column md={3}>
                  Trafo :
                    </Form.Label>
                    <Col md={9}>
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
                      />
                      
                      </Col>
                  </Form.Group> */}
                   
      
     
    </>
  )
}