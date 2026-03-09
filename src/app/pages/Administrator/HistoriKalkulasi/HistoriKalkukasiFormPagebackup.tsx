import React, { useState, useEffect } from 'react';
import { Row, Form, Modal, Col } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import SelectFormStaticNewOnchange from '@app/modules/SelectForm/SelectFormStaticNewOnchange';
import InputDateNew from '@app/components/Date/InputDateNew';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import SelectAsyncDynamicNewOnchange from '@app/modules/SelectForm/SelectAsyncDynamicNewOnchange';
import { IHisKalkulasi, AdminHisKalkulasiField } from '@app/interface/admin-his-rekona.interface';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';

export default function HistoriKalkukasiFormPage() {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>(null);

  const options_status = [
    { label: "Selesai Di Hitung", value: '2' },
    { label: "Hitung Ulang", value: '1' },
  ];

  // Validation Schema
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Nama Wajib diisi'),
    jenis: Yup.string().nullable(),
    datum: Yup.string().nullable(),
    status: Yup.string().nullable(),
  });

  const [formModel, setFormModel] = useState<any>({ status: '1', id_ref_province: process.env.ADM_PROVINCE });
  const { register, handleSubmit, setValue, setError, control, formState } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

  useEffect(() => {
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormModel(parsedData); // Update state, jangan langsung setValue
    }
  }, []);

  const { errors }: any = formState || {};

  useEffect(() => {
    if (formModel) {
      Object.keys(formModel).forEach((key) => {
        setValue(key, formModel[key]);
      });
    }
  }, [formModel, setValue]);

  // Menyimpan data ke localStorage setiap kali ada perubahan pada formModel
  useEffect(() => {
    return () => {
      if (formModel) {
        localStorage.setItem('formData', JSON.stringify(formModel));
      }
    };
  }, [formModel]);

  const handleInputChange = (field: string, value: any) => {
    setFormModel((prevState: any) => {
      const newFormModel = { ...prevState, [field]: value };
      setValue(field, value); // Update form value directly
      return newFormModel;
    });
  };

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
        customLabel="state"
        onLoading={setLoading}
        isModal={true}
        ids="ids"
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Modal.Body>
            <Row className="mb-3">
              {/* LEFT COLUMN */}
              <Form.Group className="mt-3 d-flex align-items-center">
                <Form.Label className="mb-0" style={{ minWidth: '80px' }}>Tanggal <RequiredInfo /></Form.Label>
                <InputDateNew
                  errors={errors}
                  register={register}
                  type="date"
                  fieldName="datum"
                  step={1}
                  onChange={(e) => handleInputChange('datum', e.target.value)} // Save data on input change
                />
              </Form.Group>
              <Form.Group className="mt-3" controlId="name">
                <Form.Label>Nama Kalkulasi <RequiredInfo /></Form.Label>
                <Form.Control
                  {...register('name')}
                  isInvalid={errors?.name}
                  onChange={(e) => handleInputChange('name', e.target.value)} // Save data on input change
                />
                <Form.Control.Feedback type="invalid">
                  {errors?.name?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mt-3" controlId="jenis">
                <Form.Label>Jenis <RequiredInfo /></Form.Label>
                <SelectAsyncDynamicNewOnchange
                  fieldName="jenis"
                  control={control}
                  errors={errors}
                  labelField={'jenis'}
                  valueField={'jenis'}
                  pathServiceName={'admin.his_kalkulasi'}
                  queryParams={{ page: -1, limit: -1 }}
                  setValue={setValue}
                  options={dataParams?.jenis}
                  onChange={(value) => handleInputChange('jenis', value)} // Save data on selection change
                />
              </Form.Group>
            </Row>

            <Form.Group>
              <Form.Label>Hitung Ulang</Form.Label>
              <Col md={4}>
                <SelectFormStaticNewOnchange
                  control={control}
                  errors={errors}
                  fieldName={'status'}
                  options={options_status}
                  placeholder="-"
                  onChange={(value) => handleInputChange('status', value)} // Save data on selection change
                />
              </Col>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Form.Group className="mt-4">
              <Button type="submit" variant="primary" isLoading={loading}>Simpan</Button>
              <ButtonCancel type="modal" />
            </Form.Group>
          </Modal.Footer>
        </Form>
      </FormData>
    </>
  );
}
