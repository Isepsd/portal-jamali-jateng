import React, { useState } from 'react';
import { Col, Form, FormControl, InputGroup, Row } from 'react-bootstrap';
// import { Col, Form, Row } from 'react-bootstrap';
// import { useForm, useWatch } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FiltersForm from '@app/modules/Filters/FilterForm';
import FilterActionButton from '@app/modules/Filters/FilterActionButton';
import moment from 'moment';
import SelectFormStatic from "@app/modules/SelectForm/SelectFormStatic";
import { PROTEKSI } from "@app/configs/select-options/rekap_padam.select";
// import { JENIS_LOKASI } from "@app/configs/jenis-lokasi.config";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamic";

export default function UpdateFilter() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>({
  datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD 00:00:00'),
  datum_before: moment().add(2, 'day').format('YYYY-MM-DD 23:59:00'),
    // datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
    // datum_before: moment().add(2, 'day').format('YYYY-MM-DD'),

    
  });

  const validationSchema = Yup.object().shape({
        datum_after: Yup.string().nullable(),
        datum_before: Yup.string().nullable(),
        status_apkt_kirim: Yup.string().nullable(),
        id_up3: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({
    // nama_laporan: null,
    status_apkt_kirim: null,
    f_proteksi: null,
    f_jenis_gangguan: null,
    id_up3: null,
    datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD 00:00:00'),
    datum_before: moment().add(2, 'day').format('YYYY-MM-DD 23:59:00'),
    // datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
    // datum_before: moment().add(2, 'day').format('YYYY-MM-DD'),
  });

  const { 
    handleSubmit, 
    register, 
    setValue, 
    setError, 
    formState, 
    control, 
  } = useForm({
  // const { handleSubmit, setValue, setError, formState, control, } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { }: any = formState || {};
  const { errors }: any = formState || {};

  // const watchDate2After = useWatch({ control, name: 'datum_after' });

  const onSubmitForm = (data: any) => {
    setDataParams(() => {
      return { ...data };
    });
  };

//   const onSubmitForm = (data: any) => {
//   const formattedParams = {
//     ...data,
//     datum_after: data.datum_after
//       ? moment(data.datum_after).format("YYYY-MM-DD") + " 00:00:00"
//       : null,
//     datum_before: data.datum_before
//       ? moment(data.datum_before).format("YYYY-MM-DD") + " 23:59:00"
//       : null,
//   };

//   setDataParams(() => {
//     return formattedParams;
//   });
// };


  return (
    <>
      <FiltersForm
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        onLoading={setLoading}
        fields={{
          datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD 00:00:00'),
          datum_before: moment().add(2, 'day').format('YYYY-MM-DD 23:59:00'),
          // datum_after: moment().subtract(1, 'day').format('YYYY-MM-DD'),
          // datum_before: moment().add(2, 'day').format('YYYY-MM-DD'),
          f_proteksi: null,
          f_jenis_gangguan: null,
          id_up3: null,
        }}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Range Tanggal</Form.Label>
                <InputGroup>
                  <FormControl
                    {...register("datum_after")}
                    type="datetime-local"
                    // type="date"
                    defaultValue={moment(formModel.datum_after).format("YYYY-MM-DD 00:00:00")}
                    // max={moment().format('YYYY-MM-DD')}
                  />
                  <InputGroup.Text>
                    <i className="fa-solid fa-arrow-right"></i>
                  </InputGroup.Text>
                  <FormControl
                    {...register("datum_before")}
                    type="datetime-local"
                    // type="date"
                    defaultValue={moment(formModel.datum_before).format("YYYY-MM-DD 23:59:00")}
                    // min={watchDate2After}
                    // max={moment().format('YYYY-MM-DD')}
                  />
                </InputGroup>
              </Form.Group>
            </Col>

            <Col md={2}>
            <Form.Group className='mb-3'>
              <Form.Label>Kat Gangguan</Form.Label>
              <SelectFormStatic
                control={control}
                errors={errors}
                fieldName="f_proteksi"
                placeholder="All"
                options={PROTEKSI}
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
