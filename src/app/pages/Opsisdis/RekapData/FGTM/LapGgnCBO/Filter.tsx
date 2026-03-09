import React, { useState } from 'react';
import { Col, Form, FormControl, InputGroup, Row  } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import moment from 'moment';
// import { timeFormSelect } from '@app/helper/time.helper';

export default function RCKinFilter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const kesimpulan = [

    { label: "VALID", value: "VALID" },
    { label: "INVALID", value: "INVALID" },


  ];

  

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({

    datum_range_after: Yup.string().nullable(),
    datum_range_before: Yup.string().nullable(),
    kesimpulan: Yup.string().nullable()
  });

  const [formModel] = useState<any>({
  
    datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
    datum_range_before: moment().format("YYYY-MM-DD"),
    kesimpulan: ""
  });

  const { handleSubmit, setValue, setError, register ,control, formState, } =
    useForm({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });

    const { errors }: any = formState || {};


  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    let params = { ...data }; 
    setDataParams(() => params);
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
    
          datum_range_after: moment().subtract(1, "day").format("YYYY-MM-DD"),
          datum_range_before: moment().format("YYYY-MM-DD"),
          kesimpulan: ""
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
          <Col md={3} className="">
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_range_after")}
                    type="date"
                    defaultValue={moment(formModel.after).format(
                      "YYYY-MM-DD"
                    )}
                  // min={moment(watchDatum2Before)
                  //   .subtract(1, 'month')
                  //   .format('YYYY-MM-DD')}
                  // max={watchDatum2Before}
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_range_before")}
                    type="date"
                    defaultValue={moment(formModel.after).format(
                      "YYYY-MM-DD"
                    )}
                  // min={watchDatum1After}
                  // max={moment().format('YYYY-MM-DD')}
                  />
                </InputGroup>
              </Form.Group>
            </Col>
            <Col md={2} className="">
              <Form.Group className="mb-2">
                <Form.Label>Validasi</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'kesimpulan'}
                  placeholder="Pilih..."
                  options={kesimpulan}
                ></SelectFormStatic>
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
