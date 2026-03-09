import React, { useState } from 'react';
import { Row, Button, Form, Col } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';

import RequiredInfo from '@app/components/Info/RequiredInfo';
import { API_PATH } from '@app/services/_path.service';
import { IJarJenisLokasi, JarJenisLokasiField } from '@app/interface/jaringan-jenis-lokasi.interface';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';

export default function JarJenisLokasiFormPage() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const optionKategori = [
    { label: 'JARINGAN', value: 'JARINGAN' },
    { label: 'KANTOR', value: 'KANTOR' },
  ]

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    nama_jenis_lokasi: Yup.string().typeError('Nama jenis Lokasi wajib diisi').required('Nama jenis Lokasi wajib diisi'),
    kategori: Yup.string().nullable()
  });

  const [formModel] = useState<any>({ status_listrik: '1', lat: 0, lon: 0 });
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
  const onSubmitForm = (data: IJarJenisLokasi) => {
    setDataParams(data);
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={JarJenisLokasiField}
        path={API_PATH().master.jaringan.ref_jenis_lokasi}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            <Col md='6' xs='12'>
              <Form.Group className='mt-3'>
                <Form.Label>
                  Nama jenis Lokasi<RequiredInfo />
                </Form.Label>
                <Form.Control {...register('nama_jenis_lokasi')} isInvalid={errors.nama_jenis_lokasi} />
                <Form.Control.Feedback type='invalid'>
                  {errors?.nama_jenis_lokasi?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className='mt-3' controlId='kategori'>
                <Form.Label>Kategori</Form.Label>
                <SelectFormStatic
                  control={control}
                  errors={errors}
                  fieldName={'kategori'}
                  options={optionKategori}
                ></SelectFormStatic>
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' disabled={loading}>
              Simpan
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
