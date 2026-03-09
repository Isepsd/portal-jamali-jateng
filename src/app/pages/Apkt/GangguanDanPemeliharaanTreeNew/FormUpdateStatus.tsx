import React, { useState,useEffect } from 'react';
import { Form, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';

import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import { JadwalPemerliharaanFeild } from '@app/interface/master-data/kirim-ke-apkt-gangguan';


interface IFormStatus {
  id_apkt_trans_jar: any;
  setModal?: any;
  isAlreadyClosed?: any;
  handleClose?: any;
  dataSelected?: any;
}

export default function WoDraftingForm({ isAlreadyClosed,id_apkt_trans_jar,handleClose,dataSelected }: IFormStatus) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  const validationSchema = Yup.object().shape({
    status_laporan: Yup.string().nullable(),
    id_apkt_trans_jar: Yup.string().nullable(),
  });

  const formModel = {
    status_laporan: '',
    id_apkt_trans_jar: '',
  };
  const [statusApktKirimPadam, setStatusApktKirimPadam] = useState<string | null>(null);
  const [statusID, setDataID] = useState<string>();
  console.log('ini idnya :',statusID )
  console.log('ini idnya :',isAlreadyClosed )
  const showNotificationOnly = statusApktKirimPadam === 'close';

  const {
    handleSubmit,
    setValue,
    setError,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });

   const initForm = (data: any) => {
          Object.keys(JadwalPemerliharaanFeild).map((field: any) => {
            switch (field) {
              case 'id_apkt_trans_jar':
              case 'status_laporan':
              
      
                setValue(field, data[field]);
                break;
              default:
                break;
            }
          });
        }
    
      useEffect(() => {
          if (dataSelected) {
            initForm(dataSelected)
          }
      
        }, [dataSelected])

  const onSubmitForm = (data: any) => {
        data.id_apkt_trans_jar = id_apkt_trans_jar;// Pastikan id_apkt_trans_jar diatur dengan benar
        data.status_laporan = 'close';

        setDataParams(data);
        handleClose();
  };

  /** JIKA status_apkt_kirim_padam === 1, MAKA TAMPILKAN NOTIF SAJA */
    if (showNotificationOnly) {
      return (
        <Modal.Body>
          <div className="alert alert-info mb-0">
          Data yang sudah closed tidak bisa closed kembali.
          </div>
          <Modal.Footer>
            <ButtonCancel type="modal" onClick={handleClose} />
          </Modal.Footer>
        </Modal.Body>
      );
    }

  return (
    <>
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                fields={{ id_apkt_trans_jar: undefined, status_laporan: "" }}
                path={API_PATH().apkt.trans_jar}
                customLabel="hide"
                isModal
                onLoading={setLoading}
                onGetDataResult={(data: any) => {
                  setStatusApktKirimPadam(data?.status_laporan);
                  setDataID(data?.id_apkt_trans_jar_har);
                  // setIdApkt(data?.id_apkt_trans_jar_har);
                }}
                ids='ids'
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
                  <p className="text-center mb-4 fs-5 fw-bold text-primary">
                    Apakah Anda yakin ingin diclose?
                  </p>

                  <Modal.Footer className="d-flex justify-content-center">
                    <Button type="submit" variant="primary" isLoading={loading}>
                      Simpan
                    </Button>
                    <ButtonCancel type="modal" variant="danger" onClick={handleClose}/>
                  </Modal.Footer>
                </Form>
              </FormData>
    </>
  );
}
