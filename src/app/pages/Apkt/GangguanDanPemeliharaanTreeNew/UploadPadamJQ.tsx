import React, { useState, useEffect } from 'react';
import { Form, Modal, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import axios from 'axios';
import FormDataModal from '@app/modules/Form/FormDataModal_APKT_putJQ';
import { get } from 'lodash';
import moment from 'moment';
import { UpdatePadamField } from '@app/interface/apkt-trans-jar.interface';
import { getAllByPath, putByPath, postByPath } from '@app/services/main.service';

function UploadPadamJQ({ dataRowsSelect, getAllData,handleClose }: any) {
  const { currentUser } = useSelector((state: any) => state.auth);
  const source = axios.CancelToken.source();

  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams,
    setDataParams
  ] = useState<any>();

  console.log(setDataParams);
  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    tgl_nyala: Yup.string().required("Data Harus diisi"),
  });

  const [formModel] = useState<any>({
    tgl_nyala: moment().format("YYYY-MM-DD HH:mm:ss"),
    // event: "update_nyala"
  });
  const { register, handleSubmit, setValue, setError, formState } =
    useForm<any>({
      resolver: yupResolver(validationSchema),
      defaultValues: formModel,
    });
  const { errors }: any = formState || {};
  /** WATCH / SUBSCRIBVE FORM CHANGES */

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = async (data: any) => {
    const params: any = {
      ...data,
      id_user_entri: currentUser.id_user,
      event:"update_nyala"
    };

    let ids: any = []
    dataRowsSelect?.map((item: any) => {
      params.id_apkt_trans_jar = item?.id_apkt_trans_jar
      item?.children?.map((items: any) => {
        ids.push(items?.id_apkt_trans_jar_det)

      })
      ids.push(item?.id_apkt_trans_jar_det)
    })
    params.ids = ids;
    //old
    // setDataParams(params);

    await postByPath(API_PATH().apkt.trans_jar_detail,params,source.token )
    // if (post1 && post1.status === 201) {
    try {
      // Kirim data ke API
      const paramslanjut = {
        id_apkt_trans_jar: params.id_apkt_trans_jar,
        page:1,
        limit:10,
        status:1,
      };

      const req: any = await getAllByPath(get(API_PATH(), "apkt.trans_jar_detail"),
      paramslanjut,
        source.token
      );

      const { results }: any = req;

      // **Step 2: Hitung jumlah data dengan `tgl_nyala = null`**
      const countNullTglNyala = results?.filter((item: any) => item?.tgl_nyala === null || item?.tgl_nyala === 0)?.length || 0;
      const countTglNyala = results?.filter((item: any) => item?.tgl_nyala !== null)?.length;

      console.log("Jumlah tgl_nyala = null:", countNullTglNyala);
      console.log("Jumlah tgl_nyala = :", countTglNyala);

      // **Step 3: Update `apkt.trans_jar` dengan jumlah hasil filter**
      if (params.id_apkt_trans_jar) {
          let updateParams = {
              jlh_gardu_padam: countNullTglNyala, // Simpan jumlahnya
              jlh_gardu_nyala: countTglNyala, // Simpan jumlahnya
          };

          const putResponse = await putByPath(
              get(API_PATH(), "apkt.trans_jar"),
              updateParams,
              params.id_apkt_trans_jar,
              source.token
          );

          if (putResponse && putResponse.status === 200) {
              console.log("PUT Success:", putResponse);
          } else {
              console.error("PUT Error:", putResponse);
          }
      }

      // Setelah submit berhasil, panggil getAllData
      await getAllData();
      handleClose();
      setLoading(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      setLoading(false);
    }
  // }
  // else {
  //   console.error("Error submitting form:");
  // }
  };


  useEffect(() => {
    return () => {
      source.cancel('Request Canceled');
    };
  }, []);



  return (
    <>
      <FormDataModal
        setError={setError}
        setValue={setValue}
        dataParams={dataParams}
        fields={UpdatePadamField}
        // path={get(API_PATH(), "apkt.trans_jar_detail_batch")}
        path={get(API_PATH(), "apkt.trans_jar_detail")}
        onLoading={setLoading}
        customLabel={'hide'}
        isModal={true}
        ids='id_apkt_trans_jar_det'
      >
        <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
          <Modal.Body>
            <Row>
              <Form.Group className='mb-3'>
                <Form.Label>
                  Tanggal
                  <RequiredInfo />
                </Form.Label>
                <Form.Control
                  isInvalid={errors?.tgl_nyala as boolean | undefined}
                  type='datetime-local'
                  formTarget='YYYY-MM-DD HH:mm:ss'
                  {...register('tgl_nyala')}
                  // {...register('date')}
                />
                <Form.Control.Feedback type='invalid'>
                  {errors?.tgl_nyala?.message}
                  {/* {errors?.date?.message} */}
                </Form.Control.Feedback>
              </Form.Group>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <div className='d-flex gap-2'>
              {/* <ButtonCancel type='modal' />
              <Button
                type='submit'
                variant='primary'
                disabled={loading}
                isLoading={loading}
              >
                Simpan
              </Button> */}
              <ButtonCancel type='modal' onClick={handleClose} />
                    <Button type='submit' variant='primary' isLoading={loading} onClick={handleSubmit(onSubmitForm)}>
                      Simpan
                    </Button>
            </div>
          </Modal.Footer>
        </Form>
      </FormDataModal>
    </>
  );
}

export default UploadPadamJQ;
