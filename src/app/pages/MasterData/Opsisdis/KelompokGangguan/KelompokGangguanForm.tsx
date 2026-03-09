import React, { useState } from 'react';
import { Row, Col, Button, Form } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';

import { API_PATH } from '@app/services/_path.service';
import FormData from '@app/modules/Form/FormData';
import {
  IPenyebabGangguan,
  PenyebabGangguanField,
} from '@app/interface/master-data/penyebaba-gangguan.interface';
import FormInputControl from '@app/components/Input/FormInputControl';

export default function KelompokGangguanForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    // id_ref_ep_kategori_ggn: Yup.string().required(),
    // id: Yup.string().required(),
    nama: Yup.string().required(),
    
  });

  const [formModel] = useState<any>();
  const { register, handleSubmit, setValue, setError, formState } =
    useForm<IPenyebabGangguan>({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};

  const onSubmitForm = (data: IPenyebabGangguan) => {
    const params = {
      ...data
    };
    setDataParams(params);
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={PenyebabGangguanField}
        path={API_PATH().master.opsisdis.rekap_padam.kelompok_penyebab}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            <Col md='6'>
              <FormInputControl
                required={true}
                labelName='Nama'
                type='text'
                register={register('nama')}
                isInvalid={errors?.nama as boolean | undefined}
                message={errors?.nama?.message}
                placeholder='Nama'
              />
              
            </Col>
          </Row>

          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' disabled={loading}>
              Save
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
