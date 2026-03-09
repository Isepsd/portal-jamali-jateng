import React, { useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

import { useForm,useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';

import { API_PATH } from '@app/services/_path.service';
import FormData from '@app/modules/Form/FormData';
import { CuacaField, ICuaca } from '@app/interface/master-data/monit-tags.interface';
import Button from '@app/components/Button/Button';
import FormInputControl from '@app/components/Input/FormInputControl';
import InputDate from "@app/components/Date/InputDate";
// import { useEffect } from 'react';
// import { dbToDatetimeLocal } from './datetime';
import SelectAsyncDynamic from "@app/modules/SelectForm/SelectAsyncDynamicOLDLabel2";
// import SelectAsyncDynamicNew from '@app/modules/SelectForm/SelectAsyncDynamic';

export default function CuacaForm() {
  const [path] = useState(API_PATH().opsisdis.pengukuran_beban.tags);
  const [dataParams, setDataParams] = useState<any>();
  const [loading, setLoading] = useState<boolean>(false);

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    desc: Yup.string().required(),
    time: Yup.string().nullable(),
    pid: Yup.string().nullable(),
  });

  const { register, handleSubmit,control, setValue, setError,  formState } =
    useForm<ICuaca>({
      resolver: yupResolver(validationSchema),
    });

  const { errors }: any = formState || {};
    const watchPath1 = useWatch({ control, name: 'pid' });
  const onSubmitForm = (data: any) => {
    const params = { ...data };
    setDataParams(params);
  };

  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={CuacaField}
        path={path}
        customLabel='state'
        onLoading={setLoading}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            <Col md='6'>
            <Form.Group as={Row} className="mb-3">
              <FormInputControl
                required={true}
                labelName='Deskripsi'
                type='text'
                register={register('desc')}
                isInvalid={errors?.desc as boolean | undefined}
                message={errors?.desc?.message}
                placeholder='desc'
              />
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
                <Form.Label className="col-md-5 col-form-label">
                  Waktu
                </Form.Label>
              <Col md='7'>
                  <InputDate
                  errors={errors}
                  register={register}
                  type="datetime-local"
                  // type="date"
                  fieldName="time"
                />
              </Col>
              </Form.Group>
              <Form.Group as={Row} className="mb-3">
              <Form.Label column md={5}>
                PID
              </Form.Label>
              <Col md={7}>
                {/* <SelectAsyncDynamic
                  fieldName="pid"
                  control={control}
                  errors={errors}
                  labelField={"pathname"}
                  valueField={"point_number"}
                  pathServiceName={"fasop.laporan_scada.path"}
                  queryParams={{ page: 1, limit: 10,point_number:watchPath1 }}
                  // setValue={setValue}
                /> */}
                <SelectAsyncDynamic
                  required={false}
                  fieldName={"pid"}
                  pathServiceName={
                    "master.fasop.c_point_station"
                  }
                  // labelField={"path3"}
                  labelField={['path1', 'path3']}
                  valueField={"point_number"}
                  placeholder={"Pilih..."}
                  isClearable={true}
                  errors={errors}
                  control={control}
                  watchParent={watchPath1}
                  queryParams={{ 
                    point_number:watchPath1,
                    // nama_pointtype_in:'RTU,ZONA_RELAY_RTU,ZONA1_RTU_GI,ZONA1_RTU_GH,ZONA1_RTU_MP,ZONA1_RTU_REC,ZONA2_RTU_GI,ZONA2_RTU_GH,ZONA2_RTU_MP,ZONA2_RTU_REC,ZONA3_RTU_GI,ZONA3_RTU_GH,ZONA3_RTU_MP,ZONA3_RTU_REC',
                    page: 1, limit: 10 }}
                />
              </Col>
              </Form.Group>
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
