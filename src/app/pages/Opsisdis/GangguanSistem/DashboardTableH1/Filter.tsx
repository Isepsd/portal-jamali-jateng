import React, { useState } from 'react';
import { Col, Form, Row  } from 'react-bootstrap';
import InputDate from '@app/components/Date/InputDate';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';

import moment from 'moment';
// import { timeFormSelect } from '@app/helper/time.helper';

export default function RCKinFilter({onFilterChange}:any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();


  

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({

    tanggal: Yup.string().nullable(),
 
  });

  const [formModel] = useState<any>({
  
        tanggal: moment().format("YYYY-MM-DD"),

  });

  const { handleSubmit, setValue, setError, register, formState } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};


  // /** SUBMIT FORM HANDLING */
  // const onSubmitForm = (data: any) => {
  //   let params = { ...data }; 
  //   setDataParams(() => params);
  //   onFilterChange(() => params)
  // };
  /** SUBMIT FORM HANDLING */
const onSubmitForm = (data: any) => {
  // Ambil tanggal yang user pilih (default: hari ini)
  const tanggalDariUser = data.tanggal || moment().format("YYYY-MM-DD");

  // Ubah jadi H-1 (kemarin)
  // const tanggalUntukBackend = moment(tanggalDariUser).subtract(1, 'days').format("YYYY-MM-DD");

  // Kirim dengan nama PARAM TETAP "tanggal"
  const params = {
    tanggal: tanggalDariUser   // ini yang masuk ke API
  };

  setDataParams(params);
  onFilterChange(params); // kirim ke parent/table
};
  

  // console.log('errors', errors);
  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
    
        tanggal: moment().format("YYYY-MM-DD"),
         
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
          <Col md={1}  className="">
          <Form.Group className='mb-2'>
                  <Form.Label>Tanggal</Form.Label>
                  <InputDate 
                  errors={errors} register={register} 
                  type="date" 
                  fieldName="tanggal" 
           
                  />
                </Form.Group>
            </Col>
          
            <Col md={2} className='mt-2'>
              <FilterActionButton
                className='justify-content-start'
                loading={loading}
              />
            </Col>
          </Row>
        </Form>
      </FiltersForm>
    </>
  );
}
