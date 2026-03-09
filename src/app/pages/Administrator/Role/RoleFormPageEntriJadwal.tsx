import React, { useState } from 'react';
import { Row, Col, Form, Modal } from 'react-bootstrap';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import SelectAsyncDynamic from '@app/modules/SelectForm/SelectAsyncDynamic';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { API_PATH } from '@app/services/_path.service';
import { RoleJadwal } from '@app/interface/role.interfaceentri';
import Button from '@app/components/Button/Button';

export default function RoleFormPage({ handleClose }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [dataSelected, setDataSelected] = useState<any>();
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    // id_ref_lokasi_gi: Yup.string().required('Role name wajib disi'),
    id_ref_lokasi_up3: Yup.string().required('Role name wajib disi'),
    // description: Yup.string().nullable(),
    // level: Yup.number()
    //   .typeError('Level wajib diisi')
    //   .required('Level wajib diisi'),
  });


  const [formModel] = useState<any>({ status: '1' });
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
  const WatchStatus = useWatch({ control, name: "status" });


  const onSubmitForm = (data: any) => {
    const params = new URLSearchParams(window.location.search);
    const id_roles = params.get("id_roles") || ""; // Ambil id dari URL, jika tidak ada beri nilai default kosong

    const updatedParams = {
      ...data,
      id_roles,
    };

    setDataParams(updatedParams);
    handleClose();
  };


  return (
    <>
      <FormData
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={RoleJadwal}
        path={API_PATH().admin.role_entri_jadwal}
        customLabel='state'
        isModal={true}
        onLoading={setLoading}
        onGetDataResult={setDataSelected}
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Row className='mb-3'>
            <Col md="12">
              <Form.Group className='mt-3' controlId='id_up3'>
                <Form.Label>
                  Area Jaringan / UP3 <RequiredInfo />
                </Form.Label>
                <SelectAsyncDynamic
                  fieldName="id_ref_lokasi_up3"
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().up3 }}
                  setValue={setValue}
                  options={dataSelected?.up3}
                ></SelectAsyncDynamic>
              </Form.Group>
              <br></br>
              <br></br>
              <Col sm>
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <div className="ms-3 py-2">
                    <Form.Check
                      type="switch"
                      id="status"
                      {...register("status")}
                      label={WatchStatus ? "Ya" : "Tidak"}
                    />
                  </div>
                </Form.Group>
              </Col>
              {/* <Form.Group className='mb-3' controlId='level'>
                <Form.Label>Level <RequiredInfo /></Form.Label>
                <Form.Control
                  type='number'
                  {...register('level')}
                  isInvalid={errors.level}
                  placeholder='Level'
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.level?.message}
                </Form.Control.Feedback>
              </Form.Group> */}

              {/* <Form.Group className='mt-3' controlId='about'>
                <Form.Label>Deskripsi</Form.Label>
                <Form.Control
                  {...register('description')}
                  as='textarea'
                  rows={3}
                />
              </Form.Group> */}
            </Col>
          </Row>

          <Modal.Footer>
            <ButtonCancel type='modal' onClick={handleClose} />
            <Button type='submit' variant='primary' isLoading={loading}>Simpan</Button>
          </Modal.Footer>
        </Form>
      </FormData>
    </>
  );
}
