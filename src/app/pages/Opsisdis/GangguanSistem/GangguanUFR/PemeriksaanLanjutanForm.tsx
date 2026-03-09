import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
// import SelectFormStatic from "@app/modules/SelectForm/SelectFormStaticOnChange";
import React from "react";
import InputDate from '@app/components/Date/InputDate';
import {  Col, Row, Form  } from "react-bootstrap";
import CardWidget from '@app/components/Card/CardWidget';
interface IPemeriksaanLanjutanForm {
  control: any
  errors: any
  register: any
 
  setValue?: any
  setStatus: (status: string) => void;
  // status: string;
}

export default function PemeriksaanLanjutanForm({
  control,
  errors,
  // setValue,
  register,
  setStatus,
  // status,
  
}: IPemeriksaanLanjutanForm) {

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value);
  };

  const STATUS_PADAM = [
    { label: 'SEMUA', value: '' },
    { label: '1', value: '0' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '7', value: '7' },
  ];
  
  console.log("handlenya :", handleStatusChange);
   
  return (

    <>
            
       
        <Row>
    
        <Col md={6} sm>
        <CardWidget>
                  <Form.Group as={Row} className='mb-3'>
                  <Form.Label  column md={3}>
                    Tahap :
                    </Form.Label>
                    <Col md={3}>
                      <SelectFormStatic
                      control={control}
                      errors={errors}
                      fieldName={`tahap`}
                      options={STATUS_PADAM}
                      // onChange={(e: any) => handleStatusChange(e.target.value)}
                      // value={status} // Set value to status from props
                    />
                    </Col>
                  <Form.Label column md={3}>
                      Tanggal Input :
                    </Form.Label>
                    <Col md={3}>
                    <InputDate
                      errors={errors}
                      register={register}
                      type="date"
                      fieldName="tanggal"
                      // step={1}
                    />
                    </Col>
                  </Form.Group>
                  <hr />
          </CardWidget>
        </Col>
       
        <Col md={6}>
        <CardWidget className="mb-4">
        <Form.Group as={Row} className='mb-3'>
        <Form.Label column md={3}>
            HZ :
          </Form.Label>
          <Col md={3}>
          <Form.Control
            {...register('hz')}
            isInvalid={errors.hz}
          />
          <Form.Control.Feedback type='invalid'>
            {errors?.hz?.message}
          </Form.Control.Feedback>
          </Col>
          <Form.Label column md={3}>
          Penyebab Gangguan
            </Form.Label>
            <Col md={3}>
              <SelectAsyncDynamic
                required={true}
                // fieldName={'penyebab_gangguan'}
                fieldName={'penyebab_gangguan_id'}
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
       
          <hr />
          </CardWidget>

        </Col>
      </Row>
     
    </>
  )
}