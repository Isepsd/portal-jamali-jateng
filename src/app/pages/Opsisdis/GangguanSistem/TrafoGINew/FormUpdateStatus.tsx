import React, { useState,useEffect } from 'react';
// import { Form, Modal, Alert } from 'react-bootstrap';
import { Form, Modal,Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import ButtonCancel from '@app/components/Button/ButtonCancel';
import FormData from '@app/modules/Form/FormData';

import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
// import moment from 'moment';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import { putAsetExtAtrBatch,putByPath,getAllByPath } from "@app/services/main.service";
// import { get } from "lodash";
import axios from "axios";
import { addNotification } from "@app/store/notification/notification.action";
import { notificationTemplate } from "@app/helper/notificationTemplate";
import { useDispatch } from "react-redux";
import moment from 'moment';
// import { useSearchParams } from "react-router-dom";

// interface IFormStatus {
//   paramid: any;
//   setModal?: any;
//   isAlreadyClosed?: any;
//   handleClose?: any;
// }

export default function WoDraftingForm({ handleClose,paramid }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();


  useEffect(() => {
    console.log("Effect running");
  }, [setDataParams]);

  // const ID = useSearchParams("id");
  const validationSchema = Yup.object().shape({
    status: Yup.string().nullable(),
    jam_normal: Yup.string().nullable(),
    // id: Yup.string().nullable(),
  });

  const formModel = {
    jam_normal: null,
    status: 2,
    status_listrik:1,
    // jam_normal: '',
    // id: '',
  };
  
  const dispatch = useDispatch();
  const dispatchNotification = (msg: string = "", type: string = "") => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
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
  //       data.jam_normal = data.jam_normal;

  //       setDataParams(data);
        
  //       const source = axios.CancelToken.source();
  //       const datas = {
  //         jam_nyala:data.jam_normal,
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
  
  const source = axios.CancelToken.source();
  const onSubmitForm = async(data: any) => {
    data.id = paramid;// Pastikan id_apkt_trans_jar diatur dengan benar
    data.status = 2;
    data.jam_normal = data.jam_normal;

    const apiPathTransGangguan = API_PATH().opsisdis.rekap_padam.trafo_gi;
    const resTransGangguan: any = await putByPath(apiPathTransGangguan, data, paramid , source.token);
  
      if (resTransGangguan?.status === 404 || resTransGangguan?.status === 400) {
        dispatchNotification(`Gagal mendapatkan gangguan_penyulang_id: ${resTransGangguan?.message || 'Unknown Error'}`, 'danger');
        return;
      }

    const params = { page: -1, limit: -1, 
    id_gangguan:paramid,
    };
    const fetchedData: any = await getAllByPath(API_PATH().opsisdis.rekap_padam.trafo_gi_gd, params, source.token);

    if (fetchedData?.status === 404 || fetchedData?.status === 400) {
    dispatchNotification(`Gagal mendapatkan data terkait: ${fetchedData?.message || 'Unknown Error'}`, 'danger');
    return;
    }  

  const jamNyalaFormatted = `${moment().format('YYYY-MM-DD')} ${data.jam_normal}`;
  const datas = fetchedData.results.map((item: any) => ({
      id: item.id,
      jam_nyala:jamNyalaFormatted,
      id_gangguan:paramid, 
      event: 'trafogi',
      jenis_pekerjaan: 'GANGGUAN',
      lat : "6.223",
      lon : "180.223",
      status:true,
      status_listrik:1,
  }));
  // const datas = {
    //   jam_nyala:jamNyalaFormatted,
    //   id_gangguan:paramid,
    // };
    try{
    console.log({ datas: datas });
    await putAsetExtAtrBatch(API_PATH().opsisdis.rekap_padam.trafo_gi_batch,
      datas,
      source.token,
    );
    dispatchNotification("success");
    // getAllData();
    }catch (err: any) {
    setLoading(false);
    dispatchNotification("danger");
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
                  jam_normal:null 
                }}
                // path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                path={API_PATH().opsisdis.rekap_padam.trafo_gi}
                customLabel="hide"
                isModal={true}
                onLoading={setLoading}
                link="/opsisdis/gangguan-sistem/gangguan-trafo-gi"
                ids='ids'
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
                        isInvalid={errors?.jam_normal as boolean | undefined}
                        // type='datetime-local'
                        // formTarget='YYYY-MM-DD HH:mm:ss'
                        type='time'
                        formTarget='HH:mm:ss'
                        {...register('jam_normal')}
                        // {...register('date')}
                      />
                      <Form.Control.Feedback type='invalid'>
                        {errors?.jam_normal?.message}
                        {/* {errors?.date?.message} */}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                </Modal.Body>

                  <Modal.Footer className="d-flex justify-content-center">
                    <Button type="submit" variant="primary" isLoading={loading} onClick={handleSubmit(onSubmitForm)}>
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
