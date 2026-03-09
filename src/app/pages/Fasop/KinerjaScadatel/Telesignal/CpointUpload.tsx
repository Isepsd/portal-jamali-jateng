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
import {  getAllDownload } from '@app/services/main.service';
import fileDownload from 'js-file-download';
import moment from 'moment';
import JqxButton from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxbuttons';

function CpointUpload({ handleClose ,filterParams,exporttemplatebtn=false}: any) {
  const { currentUser } = useSelector((state: any) => state.auth);
  const source = axios.CancelToken.source();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>(null);
  const [loadingDownload, setLoadingDownload] = useState<boolean>(false);
  const [themeJqx] = useState<any>('light');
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
      const request = await postByPath(API_PATH().fasop.kinerja.digital, formData, source.token);
      const { results }: any = request;
      setData(results);
      setLoading(false);
      dispatchNotification(`Success import data excel TELESIGNAL`, 'success');
      // handleClose();
    } catch (err: any) {
      setLoading(false);
      setData(null);
      dispatchNotification(`Failed import data excel TELESIGNAL: ${err?.response?.data?.results ? err?.response?.data?.results : err.response?.data?.message}`, 'danger');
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
          {data?.header?.map((headerItem: string, index: number) => (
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

      {/* Check for empty arrays to avoid errors */}
      <details>
        <summary>Berhasil Diupdate: {data?.berhasil_diupdate?.length || 0} rows</summary>
        {renderTable(data?.berhasil_diupdate || [])}
      </details>

      <details>
        <summary>Gagal Diupdate: {data?.gagal_diupdate?.length || 0} rows</summary>
        {renderTable(data?.gagal_diupdate || [])}
      </details>

      <details>
        <summary>Tidak Diupdate: {data?.tidak_diupdate?.length || 0} rows</summary>
        {renderTable(data?.tidak_diupdate || [])}
      </details>
    </div>
  );
};
const pathTemplate = `${API_PATH().fasop.kinerja.digital}`;

 /** EXPORTING DATA */
const getAllDataExportTemplate = async (export_type: any) => {
  setLoadingDownload(true); // Set loading to true before starting export
  await new Promise((resolve) => setTimeout(resolve, 300));
  const filterParamUrl = Object.fromEntries(new URLSearchParams(window.location.search).entries());
  const params = { page: -1, limit: -1, export: true, export_type: export_type, ...filterParams, ...filterParamUrl }
  // jqxLoader.current?.open();

  try {
    let req: any = await getAllDownload(pathTemplate, params, source.token);
    /** RESET EXPORT */
    const dataBlob = req?.data;
    const headers = req?.headers;
    let content: string = headers['content-disposition'];
    const filename = content.replace('attachment; filename=', '').replaceAll('"', '');
    fileDownload(
      dataBlob,
      `${moment().format('YYYY-MM-DD HH_mm_ss')}_${filename.includes(export_type) ? filename : `${filename}.${export_type}`
      }`
    );
    // jqxLoader.current?.close();
  } catch (error: any) {
    let message: string = error?.response ? `, ${error?.response?.data?.message}` : error?.response?.data?.config?.statusText;
    dispatchNotification(`Gagal export / download data : ${message}`, 'danger');
    // jqxLoader.current?.close();
  } finally {
    setLoadingDownload(false); // Set loading to false once export is finished or if there's an error
  }
};

const buttonStyle: React.CSSProperties = {
  display: 'inline-block',
  marginLeft: '5px',
  // backgroundColor: '#0484cc', // #fff Warna dasar tombol #ff0e0e
  // color: '#fff', // Warna teks tombol
  border: 'none',
  borderRadius: '4px', // Membuat sudut tombol membulat
  cursor: 'pointer',
  transition: 'background-color 0.3s', // Transisi saat hover
};
// Gaya untuk header tabel
const headerCellStyle: React.CSSProperties = {
  backgroundColor: '#f2f2f2',
  padding: '10px',
  border: '1px solid #ddd',
  textAlign: 'center',
  fontWeight: 'bold'
};

// Gaya untuk sel tabel
const cellStyle: React.CSSProperties = {
  padding: '10px',
  border: '1px solid #ddd',
  textAlign: 'center'
};
  return (
    <>
      <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
        <TopBarLoader isLoading={loading} />
        <TopBarLoader isLoading={loadingDownload} />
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
            <div>
          <div>
          {/* Block merah dengan efek gradien dan bayangan */}
          <div style={{
            background: 'linear-gradient(90deg, #DC143C, #FF6347)', // Gradien merah
            color: 'white',
            padding: '15px',
            borderRadius: '8px',
            textAlign: 'center',
            margin: '10px 0',
            fontWeight: 'bold',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            transition: 'transform 0.2s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Field Yang Wajib Di isi Di Template
          </div>
        </div>

            {/* Tabel bergaya grid Excel */}
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              margin: '10px 0',
              boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)'
            }}>
              <thead>
                <tr>
                  <th style={headerCellStyle}><strong>STATUS REKON</strong></th>
                  <th style={headerCellStyle}><strong>DATUM REKON</strong></th>
                  <th style={headerCellStyle}><strong>AVABILITY REKON (%)</strong></th>
                  <th style={headerCellStyle}><strong>KETERANGAN REKON</strong></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={cellStyle}>Contoh Data 1</td>
                  <td style={cellStyle}>2024-11-01 13:34:58 (Optional)</td>
                  <td style={cellStyle}>90%</td>
                  <td style={cellStyle}>Keterangan 1</td>
                </tr>
                <tr>
                  <td style={cellStyle}>Contoh Data 0</td>
                  <td style={cellStyle}>2024-10-02 12:33:1 (Optional)</td>
                  <td style={cellStyle}>85%</td>
                  <td style={cellStyle}>Keterangan 2</td>
                </tr>
              </tbody>
            </table>
          </div>
            <hr></hr>
            {exporttemplatebtn && (
              
              <JqxButton
                onClick={() => getAllDataExportTemplate('xlsx')}
                theme={themeJqx}
                width={150}
                height={20}
                style={{ ...buttonStyle, backgroundColor: '#40b4c4', color: '#fff' }}
                className="jqx-button-custom" // Kelas CSS untuk efek hover
              >
                 <span>Download template Excel</span>
                <i className="fa-solid fa-file-excel"></i>
              </JqxButton>
            )}
          </Row>

          {loading && (
            <code><center><strong>Proses import sedang berlangsung. jangan menutup jendela atau keluar dari halaman ini samapai proses selesai!...</strong></center></code>
          )}
         {loadingDownload && (
            <code><center><strong>Proses Download sedang berlangsung. jangan menutup jendela atau keluar dari halaman ini sampai proses selesai!...</strong></center></code>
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
