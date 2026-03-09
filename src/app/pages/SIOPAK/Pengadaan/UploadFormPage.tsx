import React, { useState } from 'react';
import { Col, Form, Modal } from 'react-bootstrap';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// import { Alert } from 'react-bootstrap';

import FormData from '@app/modules/Form/FormData';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
// import RequiredInfo from '@app/components/Info/RequiredInfo';
// import InputUpload from '@app/components/Upload/InputUpload';
import InputUploadNew from '@app/components/Upload/InputUploadNew';
// import { useDispatch } from 'react-redux';
// import { notificationTemplate } from '@app/helper/notificationTemplate';
// import { addNotification } from '@app/store/notification/notification.action';

interface IFormUploadDocument {
  isAlreadyGangguanID: any;
  // jenisGID: any;
  // tanggalPID: any;
  // peralatan:any;
  handleClose: any;
}

function UsulanJadwalHarDetailFormPage({ 
  isAlreadyGangguanID,
  handleClose, }: IFormUploadDocument) {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    id_trans_anev_gangguan: Yup.string().nullable(),
    upload_spk: Yup.string().nullable(),
    datum_created: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({});

  const {
    // register,
    handleSubmit,
    setValue,
    setError,
    // control,
    formState,
    watch,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState;
  // const watchNamaFile = useWatch({ control, name: 'upload_spk' })
  // const dispatch = useDispatch();
  /** NOTIFICATION HANDLER */
  // const dispatchNotification = (msg: string = '', type: string = '') => {
  //   const notification = notificationTemplate(msg, type);
  //   dispatch(addNotification({ ...notification, message: msg, type: type }));
  // };

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {

    data.id = isAlreadyGangguanID
    // data.jenis_gangguan = jenisGID
    // data.tanggal_padam = tanggalPID
    // data.peralatan = peralatan
    
    data.upload_spk = folderBefore ? folderBefore : watch('upload_spk')
    // if (watchNamaFile) {
      setDataParams(data);
    // }
    handleClose();


  };
  
    const [folderBefore, setFolderBefore] = useState('');
  const handleUploadedSebelum = (e: any) => {
    setFolderBefore(e.data);
    setValue('upload_spk', e.data);
  }

  // const id = isAlreadyGangguanID
  // const isAllreadyId = {
  //   isAlreadyGangguanID: id
  // };

  // console.log('isAlreadyGangguanID:', isAlreadyGangguanID);
  // console.log('isAllreadyId.isAlreadyGangguanID:', isAllreadyId.isAlreadyGangguanID);
  return (
    <>
      {/* {isAllreadyId.isAlreadyGangguanID === null && (
        <Alert variant="danger" className="text-center mb-4">
          Silahkan Pilih Jadwal Pemeliharaan Terlebih Dahulu!
        </Alert>
      )} */}
      {/* {isAllreadyId.isAlreadyGangguanID && ( */}
        <FormData
          setError={setError}
          setValue={setValue}
          dataParams={dataParams}
          fields={{upload_spk: null}}
          path={API_PATH().master.siopak.pengadaan}
          onLoading={setLoading}
          customLabel={'hide'}
          isModal
          // ids='id_dok'
          // overrideType={{ created_at: 'datetime' }}
        >
          <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
            <Form.Group as={Col} className='mb-3'>
              <Form.Label>
                Upload SPK
              </Form.Label>
              <div className='d-flex align-items-center flex-grow-1'>
                  <span className='mx-2 mb-4'>:</span>
                  <div style={{ width: '97%' }}>
                    <InputUploadNew
                      fieldName='upload_spk'
                      path='upload_file'
                      rootFolder='portal'
                      previewUrl={folderBefore ? folderBefore : watch('upload_spk')}
                      folder="siopak"
                      // accept="image/*"
                      accept=".vsdx,.vsd,.pdf,application/pdf,image/*,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,.csv,application/csv"
              
                      // onChange={(file) => setFolderBefore(file)}
                      onUploaded={handleUploadedSebelum}
                      setValue={setValue} // Ensure setValue is correctly passed
                    />
                  </div>
                </div><Form.Control.Feedback type='invalid'>
                {errors?.upload_spk?.message}
              </Form.Control.Feedback>
            </Form.Group>


            <Modal.Footer>
              <div className='d-flex gap-2'>
                <ButtonCancel type='modal' onClick={handleClose} />
                <Button type='submit' variant='primary' isLoading={loading}>
                  Simpan
                </Button>
              </div>
            </Modal.Footer>
          </Form>
        </FormData>
      {/* )} */}
    </>
  );
}

export default UsulanJadwalHarDetailFormPage