import React, { useState } from 'react';

import { Row,  Form,Modal, Col } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';
import InputDateNew from '@app/components/Date/InputDateNew';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import SelectAsyncDynamicDuplicate from '@app/modules/SelectForm/SelectAsyncDynamicDuplicate';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import { IHisKalkulasi,AdminHisKalkulasiField } from '@app/interface/admin-his-rekona.interface';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import { API_PATH } from '@app/services/_path.service';

// import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import Button from '@app/components/Button/Button';
// import SelectFormStatic from '@app/modules/SelectForm/SelectFormStatic';


export default function JarGarduDistribusiForm() {

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const options_status = [
    { label: "Selesai Di Hitung", value: '2' },
    { label: "Hitung Ulang", value: '1' },

  ]
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Nama Wajib diisi'),
    jenis: Yup.string().nullable(),
    datum: Yup.string().nullable(),
    status: Yup.string().nullable(),
    id_pemilik: Yup.string().nullable(),
    
  });

  const [formModel] = useState<any>({ status: '1', id_ref_province: process.env.ADM_PROVINCE });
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
  

  /** SUBSCRIBE FORM CHANGES */
  // const watchGarduInduk = useWatch({ control, name: 'id_gardu_induk' });
  // const watchTrafoGI = useWatch({ control, name: 'id_trafo_gi' });

  // const watchZone = useWatch({ control, name: 'id_zone' });
  // const watchSection = useWatch({ control, name: 'id_section' });
  // const watchProvince = useWatch({ control, name: 'id_ref_province' });
  // const watchKabKota = useWatch({ control, name: 'id_ref_regency' });


  const onSubmitForm = (data: IHisKalkulasi) => {

    setDataParams(data);
  };


  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={AdminHisKalkulasiField}
        path={API_PATH().admin.his_kalkulasi}
        customLabel='state'
        onLoading={setLoading}
        isModal={true}
        ids='ids'

      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <Modal.Body>
          <Row className='mb-3'>
            {/* LEFT COLUMN  */}
         
            <Form.Group className='mt-3 d-flex align-items-center'>
                <Form.Label className='mb-0' style={{ minWidth: '80px' }}>Tanggal <RequiredInfo /></Form.Label>
             
                    <InputDateNew
                      errors={errors}
                      register={register}
                      type="datetime-local"
                      fieldName="datum"
                      step={1}
                    // defaultValue={new Date().toISOString().split('T')[0]} // Today's date
                    />
                
              </Form.Group>
              <Form.Group className='mt-3' controlId='name'>
                <Form.Label>Nama Kalkulasi <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('name')}
                  isInvalid={errors.nama_lokasi}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.name?.message}
                </Form.Control.Feedback>
              </Form.Group>
              {/* <Form.Group className='mt-3' controlId='jenis'>
                <Form.Label>Jenis <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('jenis')}
                  isInvalid={errors.jenis}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.jenis?.message}
                </Form.Control.Feedback>
              </Form.Group> */}

         
              <Form.Group className='mt-3' controlId='jenis'>
              <Form.Label>Jenis <RequiredInfo /></Form.Label>
              <SelectAsyncDynamicDuplicate
                fieldName="jenis"
                control={control}
                errors={errors}
                labelField={'jenis'}
                valueField={'jenis'}
                pathServiceName={'admin.his_kalkulasi'}
                queryParams={{page:-1,limit:-1 }}
                setValue={setValue}
              
                options={dataParams?.jenis}
              />

              </Form.Group>
           
      
          </Row>
          <Form.Group className='mt-3' controlId='id_pemilik'>
                <Form.Label>
                  Pemilik{/* Jika Anda memiliki komponen RequiredInfo, tambahkan di sini */}
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName='id_pemilik'
                  pathServiceName='master.jaringan.ref_lokasi'
                  labelField='nama_lokasi'
                  valueField='id_ref_lokasi'
                  placeholder='Pilih...'
                  isClearable={true}
                  errors={errors}
                  control={control}
                  queryParams={{
                    page: -1,
                    limit: -1,
                    status: 1,
                    id_ref_jenis_lokasi: `${JENIS_LOKASI().uid}`,
                  }}
                />
              </Form.Group>
             <Form.Group>
                  <Form.Label>Hitung Ulang</Form.Label>
              <Col md={4}>
            <SelectFormStatic
              control={control}
              errors={errors}
              fieldName={'status'}
              options={options_status}
              placeholder="-"
            />
            </Col>
                </Form.Group>
              

          </Modal.Body>
          <Modal.Footer>
          <Form.Group className='mt-4'>
            <Button type='submit' variant='primary' isLoading={loading}>Simpan</Button>
            <ButtonCancel type='modal' />
          </Form.Group>
          </Modal.Footer>
        </Form>
      </FormData>
    </>
  );
}
