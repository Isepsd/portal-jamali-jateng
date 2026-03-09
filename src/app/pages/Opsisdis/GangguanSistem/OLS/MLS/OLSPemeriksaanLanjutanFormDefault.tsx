
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";


import React from "react";
import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";

interface IPemeriksaanLanjutanForm {
  control: any
  errors: any
  register: any
 
  setValue?: any
}

export default function PemeriksaanLanjutanFormDefault({
  control,
  errors,
  // setValue,
  register,
  
}: IPemeriksaanLanjutanForm) {
   
  

  
  return (

    <>
            
      
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label column md={4}>
                      Tanggal Input :
                    </Form.Label>
                    <Col md={8}>
                    <InputDate
                      errors={errors}
                      register={register}
                      type="date"
                      // fieldName="tanggal_gangguan"
                      fieldName="tanggal"
                      // step={1}
                    />
                    </Col>
                  </Form.Group>
                 

                  <hr />
                  <Form.Group as={Row} className='mb-3'>
                    <Form.Label column md={4}>
                  Penyebab Gangguan
                    </Form.Label>
                    <Col md={8}>
                      <SelectAsyncDynamic
                        required={false}
                        fieldName={'penyebab_gangguan'}
                        // fieldName={'jenis_gangguan'}
                        pathServiceName={'master.opsisdis.rekap_padam.penyebab_gangguan'}
                        labelField={'nama'}
                        // valueField={'id'}
                        valueField={'nama'}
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