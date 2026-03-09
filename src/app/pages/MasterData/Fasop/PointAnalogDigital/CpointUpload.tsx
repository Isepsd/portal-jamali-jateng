import React, { useState, useEffect } from 'react';
import { Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { postByPath } from '@app/services/main.service';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import RequiredInfo from '@app/components/Info/RequiredInfo';
import axios from 'axios';
import { addNotification } from '@app/store/notification/notification.action';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import TopBarLoader from '@app/components/Loader/TopBarLoader';


function CpointUpload({ handleClose }: any) {
  const { currentUser } = useSelector((state: any) => state.auth);
  const source = axios.CancelToken.source();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>(null);

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    file: Yup.mixed().required('Wajib diisi'),
  });

  const [formModel] = useState<any>({ status: '1' });
  const { register, handleSubmit, formState } = useForm<any>({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: any) => {
    setData(null);
    const formData = new FormData();
    formData.append('file', data.file[0]);
    formData.append('id_user_entri', currentUser.id_user);

    upsertData(formData);
  };

  /** PUT / UPDATE DATA REQUEST */
  const upsertData = async (formData: any) => {
    setLoading(true);
    try {
      const request = await postByPath(API_PATH().master.fasop.c_point, formData, source.token);
      const { results }: any = request;
      setData(results);
      setLoading(false);
      dispatchNotification(`Success import data excel peralatan SCADA`, 'success');
      // handleClose();
    } catch (err: any) {
      setLoading(false);
      setData(null);
      dispatchNotification(`Failed import data excel peralatan SCADA: ${err?.response?.data?.results ? err?.response?.data?.results : err.response?.data?.message}`, 'danger');
    }
  };

  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  useEffect(() => {
    return () => {
      source.cancel('Request Canceled');
    };
  }, []);


  /** RENDER TABLE */
  const renderTable = (rows: any[]) => {
    if (!rows || rows.length === 0) return <p>No data available.</p>;

    return (
      <table className="table table-bordered">
        <thead>
          <tr>
            {data.header.map((headerItem: string, index: number) => (
              <th key={index}>{headerItem}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any, index: number) => (
            <tr key={index}>
              {Object.values(row).map((value: any, i: number) => (
                <td key={i}>{value === 'None' ? null : value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const renderDetails = () => {
    if (!data) return <p>No data available.</p>;

    return (
      <div>
        <h5>Import data result</h5>

        {/* Berhasil Diupdate */}
        <details>
          <summary>Berhasil Diupdate: {data.berhasil_diupdate.length} rows</summary>
          {renderTable(data.berhasil_diupdate)}
        </details>

        {/* Gagal Diupdate */}
        <details>
          <summary>Gagal Diupdate: {data.gagal_diupdate.length} rows</summary>
          {renderTable(data.gagal_diupdate)}
        </details>

        {/* Tidak Diupdate */}
        <details>
          <summary>Tidak Diupdate: {data.tidak_diupdate.length} rows</summary>
          {renderTable(data.tidak_diupdate)}
        </details>
      </div>
    );
  };

  return (
    <>
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <TopBarLoader isLoading={loading} />
        <Modal.Body>
          <Row>
            <Form.Group className='mb-3'>
              <Form.Label>
                Upload File
                <RequiredInfo />
              </Form.Label>
              <Form.Control
                isInvalid={errors?.file as boolean | undefined}
                type='file'
                accept=".xlsx, .xls"
                {...register('file')}
              />
              <Form.Control.Feedback type='invalid'>
                {errors?.file?.message}
              </Form.Control.Feedback>
              <i className='mt-4'>Upload file dengan extesion .xlsx</i>
            </Form.Group>
          </Row>

          {loading && (
            <code><center><strong>Proses import sedang berlangsung. jangan menutup jendela atau keluar dari halaman ini samapai proses selesai!...</strong></center></code>
          )}

          {data && (
            <div className="mt-2">
              {renderDetails()}
            </div>
          )}

        </Modal.Body>

        <Modal.Footer>
          <div className='d-flex gap-2'>
            <Button type='button' variant={'page'} onClick={handleClose}>
              Close
            </Button>

            <Button
              type='submit'
              variant='primary'
              disabled={loading}
              isLoading={loading}
            >
              Import Data
            </Button>
          </div>
        </Modal.Footer>
      </Form>
    </>
  );
}

export default CpointUpload;
