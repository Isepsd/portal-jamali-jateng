import React, { useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';

import { API_PATH } from '@app/services/_path.service';
import FormData from '@app/modules/Form/FormData';
import { PengadaanField, IPengadaan } from '@app/interface/master-data/pengadaan_lanjut_spk.interface';
import Button from '@app/components/Button/Button';
import FormInputControl from '@app/components/Input/FormInputControl';
// import FormInputControlAngka from '@app/components/Input/FormInputControlAngka';
import InputDate from "@app/components/Date/InputDate";
// import RequiredInfo from "@app/components/Info/RequiredInfo";
import CardWidget from "@app/components/Card/CardWidgetBlack";
// import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLD";


export default function CuacaForm() {
  const [path] = useState(API_PATH().master.siopak.pengadaan);
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    nilai_spk: Yup.string().nullable(),
    no_po: Yup.string().nullable(),
    keterangan_dashboard: Yup.string().nullable(),
    tanggal_awal: Yup.string().nullable(),
    tanggal_akhir: Yup.string().nullable(),
    tanggal_akhir_perjanjian: Yup.string().nullable(),
        
  });

  const { register, handleSubmit, setValue, setError,
    // control,  
    formState } =
    useForm<IPengadaan>({
      resolver: yupResolver(validationSchema),
    });

  const { errors }: any = formState || {};
    
  const onSubmitForm = (data: any) => {
    const params = { ...data,status: '2'}
         // INI YANG DITAMBAHIN – otomatis jadi batal };
    setDataParams(params);
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={PengadaanField}
        path={path}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            
            <Col md={4} sm>
            <CardWidget
                        className="mb-4 card-bordered"
                        title="Lanjut SPK"
                      >
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Awal 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_awal"
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Akhir 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_akhir"
                />
              </Col>
              </Form.Group>
            {/* </Col>
            <Col md='6'> */}
            <Form.Group as={Row} className="mb-3">
              <Form.Label className="col-md-5 col-form-label">
                  Tanggal Akhir Perjanjian 
                </Form.Label>
                <Col md={7}>
                  <InputDate
                  errors={errors}
                  register={register}
                  // type="datetime-local"
                  type="date"
                  fieldName="tanggal_akhir_perjanjian"
                />
              </Col>
              </Form.Group>  
              <FormInputControl
                required={false}
                labelName='No.PO'
                type='text'
                register={register('no_po')}
                isInvalid={errors?.no_po as boolean | undefined}
                message={errors?.no_po?.message}
                placeholder='no_po'
              />
              <FormInputControl
                required={false}
                labelName='Nilai SPK'
                type='text'
                register={register('nilai_spk')}
                isInvalid={errors?.nilai_spk as boolean | undefined}
                message={errors?.nilai_spk?.message}
                placeholder='nilai_spk'
              />
              </CardWidget>
            </Col>
            
          </Row>

          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' isLoading={loading}>
              Save
            </Button>
            <ButtonCancel />
          </Form.Group>
        </Form>
      </FormData>
    </>
  );
}
