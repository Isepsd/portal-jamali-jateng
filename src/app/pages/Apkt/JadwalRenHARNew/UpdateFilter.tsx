import React, { useState } from 'react';
import { Col, Form, FormControl, InputGroup, Row } from 'react-bootstrap';
// import { useForm, useWatch } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';
import moment from 'moment';
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";

export default function UpdateFilter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
    // day_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
    // day_before: moment().format('YYYY-MM-DD'),
    
  });

  
  const OPTION_kirim = [
    {
      label: "sukses kirim",
      value: "2"
    },
    {
      label: "gagal kirim",
      value: "3"
    },
    {
      label: "belum kirim",
      value: "0"
    },
    {
      label: "sedang kirim",
      value: "1"
    }
  ]

  const validationSchema = Yup.object().shape({
        day_after: Yup.string().typeError('Data wajib diisi').nullable(),
        day_before: Yup.string().typeError('Data wajib diisi').nullable(),
        status_apkt_kirim: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    // nama_laporan: null,
    status_apkt_kirim: null,
    day_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
    // day_before: moment().format('YYYY-MM-DD'),
    day_before: moment().add(10, 'day').format('YYYY-MM-DD'),
  });

  const { handleSubmit, register, setValue, setError, formState, control, } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { }: any = formState || {};
  const { errors }: any = formState || {};

  // const watchDate2After = useWatch({ control, name: 'day_after' });

  const onSubmitForm = (data: any) => {
    setDataParams(() => {
      return { ...data };
    });
  };

  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          day_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
          // day_before: moment().format('YYYY-MM-DD'),
          day_before: moment().add(10, 'day').format('YYYY-MM-DD'),
          status_apkt_kirim: null,
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("day_after")}
                    type="date"
                    // max={moment().format('YYYY-MM-DD')}
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("day_before")}
                    type="date"
                    // min={watchDate2After}
                    // max={moment().format('YYYY-MM-DD')}
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            <Col md={2}>
            <Form.Group className='mb-3'>
              <Form.Label>Status Kirim</Form.Label>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName="status_apkt_kirim"
                placeholder="All"
                options={OPTION_kirim}
                isClearable={true}
              />
            </Form.Group>
          </Col>

            <Col md={2} className="mt-2">
              <FilterActionButton className="justify-content-start" loading={loading} />
            </Col>
          </Row>
        </Form>
      </FiltersForm>
    </>
  );
}
