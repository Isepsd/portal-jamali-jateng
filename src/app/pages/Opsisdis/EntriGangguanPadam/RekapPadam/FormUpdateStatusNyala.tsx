import React, { useState,useEffect } from 'react';
// import { Form, Modal, Alert } from 'react-bootstrap';
import { Form, Modal,Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
// import FormData from '@app/modules/Form/FormData';
import FormData from '@app/modules/Form/FormDataModal_putJExtraQ';

import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
// import moment from 'moment';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { putAsetExtAtrBatch } from "@app/services/main.service";
// import { get } from "lodash";
import axios from "axios";
import moment from 'moment';
import { get } from 'lodash';
// import { useSearchParams } from "react-router-dom";

// interface IFormStatus {
//   paramid: any;
//   setModal?: any;
//   isAlreadyClosed?: any;
//   handleClose?: any;
// }

export default function FormUpdateStatusNyala({ 
  handleClose,
  kirimGarduNyala 
}: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();


  useEffect(() => {
    console.log("Effect running");
  }, [setDataParams]);

  // const ID = useSearchParams("id");
  const validationSchema = Yup.object().shape({
    status: Yup.string().nullable(),
    jam_nyala: Yup.string().nullable(),
    // id: Yup.string().nullable(),
  });

  const formModel = {
    jam_nyala: moment().format('YYYY-MM-DD HH:mm:ss'),
    status: 'nyala',
    // jam_nyala: '',
    // id: '',
  };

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
  const { errors }: any = formState || {};

  // const onSubmitForm = async(data: any) => {
  //       data.id = paramid;// Pastikan id_apkt_trans_jar diatur dengan benar
  //       data.status = 2;
  //       data.jam_nyala = data.jam_nyala;

  //       setDataParams(data);
        
  //       const source = axios.CancelToken.source();
  //       const datas = {
  //         jam_nyala:data.jam_nyala,
  //         id_gangguan:data.id_gangguan,
  //       };
  //       try{
  //       console.log({ datas: datas });
  //       await putAsetExtAtrBatch(API_PATH().opsisdis.rekap_padam.trafo_gi_batch,
  //         datas,
  //         source.token,
  //       );
  //       dispatchNotification("success");
  //       // getAllData();
  //       }catch (err: any) {
  //       setLoading(false);
  //       dispatchNotification("danger");
  //       }
        
  //       handleClose();
  // };
  useEffect(() => {
    console.log("Data Gardu Nyala yang diterima:", kirimGarduNyala);
  }, [kirimGarduNyala]);
  
  const source = axios.CancelToken.source();
  console.log('dari form status Nyala:',kirimGarduNyala)
  const onSubmitForm = async(data: any) => {
    const GarduPadamNyala = kirimGarduNyala.map((item: any) => ({
      ...item,
      jam_nyala:data.jam_nyala,
      status:'nyala',
    }));

    // const datas = { datas: formattedData };
    // console.log(datas);
    // setDataParams(GarduPadamNyala);


    const response_last2: any = await putAsetExtAtrBatch(API_PATH().opsisdis.rekap_padam.trafo_gi_batch, GarduPadamNyala, source.token);

    if (response_last2 && response_last2.status === 201) {
      console.log("Data berhasil dikirim ke Path 1:", response_last2);
    }
    else {
      console.error("Error submitting Path 1:", response_last2);
    }
  
    handleClose();
  };

  return (
    <>
      {/* {isAlreadyClosed === 2 && (
        <Alert variant="danger" className="text-center mb-4">
          <p>Data yang sudah closed tidak bisa closed kembali.</p>
        </Alert>
      )} */}

            {/* {(isAlreadyClosed === 1 ) && ( */}
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                fields={{ id: undefined, status: "",
                  jam_nyala:moment().format('YYYY-MM-DD HH:mm:ss'), 
                }}
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                // path={API_PATH().opsisdis.rekap_padam.trafo_gi_gd}
                path={get(API_PATH(), "opsisdis.rekap_padam.trafo_gi_batch")}
                customLabel="hide"
                isModal={true}
                onLoading={setLoading}
                 ids='id'
                // link="/opsisdis/gangguan-sistem/gangguan-trafo-gi"
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)} className="px-4 py-3">
                  {/* <p className="text-center mb-4 fs-5 fw-bold text-primary">
                    Apakah Anda yakin ingin diclose?
                  </p> */}
                  <Modal.Body>
                  <Row>
                    <Form.Group className='mb-3'>
                      <Form.Label>
                        Jam Normal
                        <RequiredInfo />
                      </Form.Label>
                      <Form.Control
                        isInvalid={errors?.jam_nyala as boolean | undefined}
                        // type='datetime-local'
                        // formTarget='YYYY-MM-DD HH:mm:ss'
                        type='datetime-local'
                        formTarget='HH:mm:ss'
                        {...register('jam_nyala')}
                        // {...register('date')}
                      />
                      <Form.Control.Feedback type='invalid'>
                        {errors?.jam_nyala?.message}
                        {/* {errors?.date?.message} */}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                </Modal.Body>

                  <Modal.Footer className="d-flex justify-content-center">
                    <Button type="submit" variant="primary" isLoading={loading} 
                    onClick={handleSubmit(onSubmitForm)}
                    >
                      Simpan
                    </Button>
                    <ButtonCancel type="modal" variant="danger" onClick={handleClose}/>
                  </Modal.Footer>
                </Form>
              </FormData>
            {/* )} */}
    </>
  );
}
