import React, { useState,useEffect } from 'react';
import { Col, Form, Modal } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import FormData from '@app/modules/Form/FormData';
import moment from 'moment';
// import { putByPath } from '@app/services/main.service';
// import { get } from 'lodash';
// import axios from 'axios';
import { JadwalPemerliharaanFeild } from '@app/interface/master-data/kirim-ke-apkt-renhar';

interface IFormNoAPKT {
  id_apkt_trans_jar: any;
  status_apkt_kirim_padam: any;
  setModal?: any;
  handleClose?: any;
  dataSelected?: any;
}

function FormUpdateNOAPKT({ id_apkt_trans_jar, handleClose, status_apkt_kirim_padam,
  dataSelected }: IFormNoAPKT) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  console.log(setDataParams);
  // Misal status ini kamu terima dari luar atau props atau hasil fetch
  const [statusApktKirimPadam, setStatusApktKirimPadam] = useState<number | null>(null);
  const [statusApktKirim, setStatusApktKirim] = useState<number | null>(null);
  const [statusID, setDataID] = useState<string>();
  console.log('ini idnya :',statusID )
  console.log('ini krim :',statusApktKirimPadam )
  console.log('ini krim2 :',statusApktKirim )
  // const [IdApkt, setIdApkt] = useState<number | null>(null);
  
  // const source = axios.CancelToken.source();

  // Contoh, hardcode dulu (nanti bisa diganti dari props atau API)
  // setStatusApktKirimPadam(1); bisa pakai useEffect
  const initForm = (data: any) => {
      Object.keys(JadwalPemerliharaanFeild).map((field: any) => {
        switch (field) {
          case 'id_apkt_trans_jar_har':
          case 'tgl_mulai_pelaksanaan':
          case 'tgl_selesai_pelaksanaan':
          
  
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
  console.log('ini statusnya',status_apkt_kirim_padam);
  console.log('ini idnya',id_apkt_trans_jar);
  const showNotificationOnly = statusApktKirimPadam === 1 || statusApktKirim ===1 || statusApktKirimPadam === 2 || statusApktKirim ===2;

  /** VALIDATION & FORM SETUP */
  const validationSchema = Yup.object().shape({
    tgl_mulai_pelaksanaan: Yup.string().required("Data Harus diisi"),
    tgl_selesai_pelaksanaan: Yup.string().required("Data Harus diisi"),
  });

  const [formModel] = useState<any>({
    tgl_mulai_pelaksanaan: moment().format("YYYY-MM-DD HH:mm:ss"),
    tgl_selesai_pelaksanaan: moment().format("YYYY-MM-DD HH:mm:ss"),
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
  const onSubmitForm = async (data: any) => {

    // data.id_apkt_trans_jar_har = id_apkt_trans_jar_har;
    data.status_apkt_kirim_padam = 1;
    data.status_apkt_kirim = 1;

    setDataParams(data);
    // const paramslanjut = {
    //   id_apkt_trans_jar_har: IdApkt,
    //   page:1,
    //   limit:10,
    // };

    // const req: any = await getAllByPath(get(API_PATH(), "apkt.trans_jar_det_har"),
    // paramslanjut,
    //   source.token
    // );

    // const { results }: any = req;

    // // **Step 2: Hitung jumlah data dengan `tgl_nyala = null`**
    // // const countNullTglNyala = results?.filter((item: any) => item?.tgl_nyala === null || item?.tgl_nyala === 0)?.length || 0;
    // // const countTglNyala = results?.filter((item: any) => item?.tgl_nyala !== null)?.length;

    // // console.log("Jumlah tgl_nyala = null:", countNullTglNyala);
    // // console.log("Jumlah tgl_nyala = :", countTglNyala);

    // // **Step 3: Update `apkt.trans_jar` dengan jumlah hasil filter**
    // if (IdApkt) {
    //     // let updateParams = {
    //     //   status_apkt_kirim_padam: 1, // Simpan jumlahnya
    //     //     jlh_gardu_nyala: countTglNyala, // Simpan jumlahnya
    //     // };

    //     const updateParams: any = {
    //       ...data,
    //       // id_user_entri: currentUser.id_user,
    //       event:"padam"
    //     };
    
    //     const ids = results?.map((item: any) => item?.id_apkt_trans_jar_det).filter(Boolean);
    //     updateParams.ids = ids;


        // const putResponse = await postByPath(
        //     get(API_PATH(), "apkt.trans_jar"),
        //     updateParams,
        //     params.id_apkt_trans_jar,
        //     source.token
        // );

        // const putResponse = await putByPath(API_PATH().apkt.trans_jar_har,data,statusID,source.token )

        // if (putResponse && putResponse.status === 200) {
        //     console.log("PUT Success:", putResponse);
        // } else {
        //     console.error("PUT Error:", putResponse);
        // }
    // }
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
      // fields={{ id_apkt_trans_jar_har: undefined, tgl_mulai_pelaksanaan: "", tgl_selesai_pelaksanaan: "" }}
      fields={JadwalPemerliharaanFeild}
     path={API_PATH().apkt.trans_jar_har}
      onLoading={setLoading}
      customLabel={'hide'}
      isModal={true}
      onGetDataResult={(data: any) => {
        setStatusApktKirimPadam(data?.status_apkt_kirim_padam);
        setStatusApktKirim(data?.status_apkt_kirim);
        setDataID(data?.id_apkt_trans_jar_har);
        // setIdApkt(data?.id_apkt_trans_jar_har);
      }}
      ids='ids'
    >
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <Modal.Body>
          <Form.Group as={Col} className="mb-3">
            <Form.Label>Tanggal Mulai Pelaksanaan</Form.Label>
            <Form.Control
              isInvalid={errors?.tgl_mulai_pelaksanaan as boolean | undefined}
              type="datetime-local"
              {...register("tgl_mulai_pelaksanaan")}
            />
            <Form.Control.Feedback type="invalid">
              {errors?.tgl_mulai_pelaksanaan?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} className="mb-3">
            <Form.Label>Tanggal Selesai Pelaksanaan</Form.Label>
            <Form.Control
              isInvalid={errors?.tgl_selesai_pelaksanaan as boolean | undefined}
              type="datetime-local"
              {...register("tgl_selesai_pelaksanaan")}
            />
            <Form.Control.Feedback type="invalid">
              {errors?.tgl_selesai_pelaksanaan?.message}
            </Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <div className="d-flex gap-2">
            <ButtonCancel type="modal" onClick={handleClose} />
            <Button type="submit" variant="primary" isLoading={loading}>
              Kirim
            </Button>
          </div>
        </Modal.Footer>
      </Form>
    </FormData>
  );
}


export default FormUpdateNOAPKT