
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";


import React from "react";
// import React, { } from "react";

// import axios from 'axios';
import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";
import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
import { useWatch } from "react-hook-form";
// import InputForm from '@app/components/Input/FormInputNoLabel';
// import { API_PATH } from "@app/services/_path.service";
// import { useWatch } from "react-hook-form";
// import { getAllByPath } from '@app/services/main.service';
// import { KOODINASI_PROTEKSI_OPTIONS } from "@app/configs/select-options/working-permit.select";
// import { get } from "lodash";
// import TablePeralatanRC from "./TablePeralatanRC";
// import TablePeralatanRCcopy from "./TablePeralatanRC copy";
// import TablePeralatanFIOHL from "./TabelPeralatanFIOHL";
// import InputDate from '@app/components/Date/InputDate';

interface IPemeriksaanLanjutanForm {
  control: any
  errors: any
  register: any
 
  setValue?: any
}

export default function PemeriksaanLanjutanForm({
  control,
  errors,
  // setValue,
  register,
  
}: IPemeriksaanLanjutanForm) {
   
  
  const watchPemilik = useWatch({ control, name: "up3_id" });
  const watchGI = useWatch({ control, name: "gardu_id" });
    // const watchPenyulang = useWatch({ control, name: 'penyulang_id' });
  

  
  return (

    <>
            
      
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={3}>
                      Tanggal Input :
                    </Form.Label>
                    <Col md={9}>
                    <InputDate
                      errors={errors}
                      register={register}
                      type="date"
                      // fieldName="tanggal_input"
                      fieldName="tanggal"
                      // step={1}
                    />
                    </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={1}>
                  Area :
                    </Form.Label>
                    <Col md={2}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'up3_id'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                        // watchParent={selectedTrafoGi} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          // id_ref_lokasi: selectedTrafoGi, // Gunakan Trafo yang dipilih untuk query
                          sort_by: "nama_lokasi",
                          id_ref_jenis_lokasi: `${JENIS_LOKASI().up3}`,
                        }}
                      />
                      </Col>
                  {/* </Form.Group> */}
                  {/* <hr /> */}
                  {/* <Form.Group as={Row} className='mb-3'> */}
                    <Form.Label column md={1}>
                  GI :
                    </Form.Label>
                    <Col md={2}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'gardu_id'}
                        pathServiceName={'master.jaringan.ref_lokasi'}
                        labelField={'nama_lokasi'}
                        valueField={'id_ref_lokasi'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                        watchParent={watchPemilik} // Melihat perubahan dari pilihan Trafo
                        queryParams={{
                          // id_ref_lokasi: selectedTrafoGi, // Gunakan Trafo yang dipilih untuk query
                          up3_id:watchPemilik,
                          sort_by: "nama_lokasi",
                          // id_ref_jenis_lokasi: `${JENIS_LOKASI().gardu_induk}`,
                          id_ref_jenis_lokasi:
                          watchPemilik
                            ? (JENIS_LOKASI() as any)["gardu_induk"]
                            : (JENIS_LOKASI() as any)["kosong"],
                          page:-1,
                          limit:100
                        }}
                      />
                      </Col>
                  {/* </Form.Group> */}
                  {/* <hr /> */}
                  {/* <Form.Group as={Row} className='mb-3'> */}
                    <Form.Label column md={2}>
                  Penyulang :
                    </Form.Label>
                    <Col md={4}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'penyulang_id'}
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
                          // id_ref_jenis_lokasi: `${JENIS_LOKASI().penyulang}`,
                          id_ref_jenis_lokasi:
                          watchGI
                            ? (JENIS_LOKASI() as any)["penyulang"]
                            : (JENIS_LOKASI() as any)["kosong"],
                          page:-1,
                          limit:100
                        }}
                      />
                      </Col>
                  </Form.Group>
                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={3}>
                  Penyebab Gangguan
                    </Form.Label>
                    <Col md={9}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'penyebab_gangguan_id'}
                        // fieldName={'penyebab_gangguan'}
                        pathServiceName={'master.opsisdis.rekap_padam.penyebab_gangguan'}
                        labelField={'nama'}
                        valueField={'id'}
                        // valueField={'nama'}
                        placeholder={'Pilih...'}
                        isClearable={true}
                        errors={errors}
                        control={control}
                      />
                    </Col>
                  </Form.Group>
                  <hr />
                  <Col md={8}>
                    
                  <Form.Group as={Row} className='mb-3'>
                      <Form.Label column md={4}>
                        Jam Keluar :
                      </Form.Label>
                      <Col md={3}>
                      <InputDate
                        errors={errors}
                        register={register}
                        type="time"
                        fieldName="jam_keluar"
                        // step={1}
                      />
                      </Col>
                      <Form.Label column md={2}>
                        Jam Masuk :
                      </Form.Label>
                      <Col md={3}>
                      <InputDate
                        errors={errors}
                        register={register}
                        type="time"
                        fieldName="jam_masuk"
                        // step={1}
                      />
                      </Col>
                    </Form.Group>
                
                  </Col> 
                  <hr/>
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={3}>
                B.Padam AMP :
                  </Form.Label>
                  <Col md={4}>
                  
                        
                          <Form.Control
                            {...register('beban_padam_amp')}
                            isInvalid={errors.beban_padam_amp}
                          />
                          <Form.Control.Feedback type='invalid'>
                            {errors?.beban_padam_amp?.message}
                          </Form.Control.Feedback>
                      
                  </Col>
                  <Form.Label column md={2}>
                  B.Masuk AMP :
                  </Form.Label>
                  <Col md={3}>
                  
                        
                          <Form.Control
                            {...register('beban_masuk_amp')}
                            isInvalid={errors.beban_masuk_amp}
                          />
                          <Form.Control.Feedback type='invalid'>
                            {errors?.beban_masuk_amp?.message}
                          </Form.Control.Feedback>
                      
                  </Col>
                </Form.Group>     
      
     
    </>
  )
}