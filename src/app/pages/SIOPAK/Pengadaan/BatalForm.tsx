import React, { useState } from 'react';
// import { Form, Modal, Alert } from 'react-bootstrap';
import { Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import FormInputControl from '@app/components/Input/FormInputControl';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';
// import { PengadaanField, IPengadaan } from '@app/interface/master-data/pengadaan_tambah.interface';

import { API_PATH } from '@app/services/_path.service';
// import moment from 'moment';
import Button from '@app/components/Button/Button';

export default function BatalForm({ handleClose, isAlreadyPosted,isAlreadyGangguanID }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const validationSchema = Yup.object().shape({
    status: Yup.string().nullable(),
    alasan_pembatalan: Yup.string()
      .required('Alasan pembatalan wajib diisi')
      .min(10, 'Minimal 10 karakter')
      .max(500, 'Maksimal 500 karakter'),
    // tanggal_Batal: Yup.string().nullable(),
    // status_pekerjaan: Yup.string().nullable()

  });

  // const formModel: any = {
  //   status: '',
  //   // tanggal_Batal: '',
  //   // status_pekerjaan: '',
  // };

    const [formModel] = useState<any>({});

  const {
    handleSubmit,
    setValue,
    setError,
    register,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState;
  const onSubmitForm = (data: any) => {
    // data.id = isAlreadyGangguanID
    if (isAlreadyPosted === 3) {
      alert('Data yang sudah batal tidak bisa dibatalkan kembali.');
      return;
    }

    // Jika konfirmasi diperlukan, tampilkan pesan konfirmasi sebelum melanjutkan
    // if (isAlreadyPosted === 1) {

      // data.status = '3';
      // setDataParams(data);

      // Isi data yang akan dikirim ke backend
    const payload = {
      id: isAlreadyGangguanID,
      status: '3',                              // status batal
      alasan_pembatalan: data.alasan_pembatalan, // ini yang baru
      // kalau butuh tanggal bisa ditambah:
      // tanggal_batal: moment().format('YYYY-MM-DD HH:mm:ss'),
    };

    setDataParams(payload);

      handleClose();
    // }
  };

  return (
    <>

      {/* {(isAlreadyPosted === 1) && ( */}
        <FormData
          setError={setError}
          setValue={setValue}
          dataParams={dataParams}
          fields={{status:null, alasan_pembatalan: null,}}
          path={API_PATH().master.siopak.pengadaan}
          customLabel="hide"
          ids='ids'
          isModal
          onLoading={setLoading}
        >
          <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
            <p className="text-center mb-4 fs-5 fw-bold text-primary">
              Apakah Anda yakin ingin dibatalkan?
            </p>
            {/* FIELD ALASAN PEMBATALAN */}
            <FormInputControl
              labelName="Alasan Pembatalan"
              required={true}
              as="textarea"
              register={register('alasan_pembatalan')}
              isInvalid={errors?.alasan_pembatalan as boolean | undefined}
              message={errors?.alasan_pembatalan?.message}
              placeholder="Tuliskan alasan pembatalan secara jelas..."
            />
            <Modal.Footer className="d-flex justify-content-center">
              <Button type="submit" variant="primary" isLoading={loading}>
                Simpan
              </Button>
              <ButtonCancel type="modal" onClick={handleClose} variant="danger" />
            </Modal.Footer>
          </Form>
        </FormData>
      {/* )} */}
    </>
  );
}
