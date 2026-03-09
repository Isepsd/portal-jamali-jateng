import React, { useState } from 'react';
import { Col, Form, Modal } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import FormData from '@app/modules/Form/FormData';
import moment from 'moment';

interface IFormNoAPKT {
  id_apkt_trans_jar: any;
  status_apkt_kirim_padam: any;
  setModal?: any;
  handleClose?: any;
}

function FormUpdateNOAPKT({ id_apkt_trans_jar, handleClose, status_apkt_kirim_padam }: IFormNoAPKT) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  // Misal status ini kamu terima dari luar atau props atau hasil fetch
  const [statusApktKirimPadam, setStatusApktKirimPadam] = useState<number | null>(null);

  // Contoh, hardcode dulu (nanti bisa diganti dari props atau API)
  // setStatusApktKirimPadam(1); bisa pakai useEffect
  console.log('ini statusnya',status_apkt_kirim_padam);
  console.log('ini idnya',id_apkt_trans_jar);
  const showNotificationOnly = statusApktKirimPadam === 1;

  /** VALIDATION & FORM SETUP */
  const validationSchema = Yup.object().shape({
    tgl_laporan: Yup.string().required("Data Harus diisi"),
    tgl_padam: Yup.string().required("Data Harus diisi"),
  });

  const [formModel] = useState<any>({
    tgl_laporan: moment().format("YYYY-MM-DD HH:mm:ss"),
    tgl_padam: moment().format("YYYY-MM-DD HH:mm:ss"),
  });

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState;

  /** SUBMIT FORM HANDLER */
  const onSubmitForm = (data: any) => {
    data.id_apkt_trans_jar = id_apkt_trans_jar;
    data.status_apkt_kirim_padam = 1;
    setDataParams(data);
    handleClose();
  };

  /** JIKA status_apkt_kirim_padam === 1, MAKA TAMPILKAN NOTIF SAJA */
  if (showNotificationOnly) {
    return (
      <Modal.Body>
        <div className="alert alert-info mb-0">
          Data sudah dikirim, tidak bisa diubah kembali.
        </div>
        <Modal.Footer>
          <ButtonCancel type="modal" onClick={handleClose} />
        </Modal.Footer>
      </Modal.Body>
    );
  }

  /** ELSE: TAMPILKAN FORM */
  return (
    <FormData
      setError={setError}
      setValue={setValue}
      dataParams={dataParams}
      fields={{ id_apkt_trans_jar: undefined, tgl_laporan: "", tgl_padam: "" }}
      path={API_PATH().apkt.trans_jar}
      onLoading={setLoading}
      customLabel={'hide'}
      isModal={true}
      onGetDataResult={(data: any) => {
        setStatusApktKirimPadam(data?.status_apkt_kirim_padam);
      }}
    >
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <Modal.Body>
          <Form.Group as={Col} className="mb-3">
            <Form.Label>Tanggal Mulai Pelaksanaan</Form.Label>
            <Form.Control
              isInvalid={errors?.tgl_laporan as boolean | undefined}
              type="datetime-local"
              {...register("tgl_laporan")}
            />
            <Form.Control.Feedback type="invalid">
              {errors?.tgl_laporan?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} className="mb-3">
            <Form.Label>Tanggal Selesai Pelaksanaan</Form.Label>
            <Form.Control
              isInvalid={errors?.tgl_padam as boolean | undefined}
              type="datetime-local"
              {...register("tgl_padam")}
            />
            <Form.Control.Feedback type="invalid">
              {errors?.tgl_padam?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <div className="d-flex gap-2">
            <ButtonCancel type="modal" onClick={handleClose} />
            <Button type="submit" variant="primary" isLoading={loading}>
              Simpan
            </Button>
          </div>
        </Modal.Footer>
      </Form>
    </FormData>
  );
}


export default FormUpdateNOAPKT