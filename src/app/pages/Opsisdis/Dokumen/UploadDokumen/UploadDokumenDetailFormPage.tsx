import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Col, Form, Modal, InputGroup } from 'react-bootstrap';
import styled, { keyframes } from 'styled-components';
import requestApi from '@app/services/api.service';
import { postByPath } from "@app/services/main.service";
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Alert } from 'react-bootstrap';
import axios from 'axios';
import FDS from '@app/modules/Form/FormData';
import ButtonCancel from '@app/components/Button/ButtonCancel';
import { API_PATH } from '@app/services/_path.service';
import Button from '@app/components/Button/Button';
import { IFasUploadKatDokumen, FasUploadKatDokumenField } from '@app/interface/fasop-upload-kategori-dokumen.interface';
import InputUpload from '@app/components/Upload/InputUpload';
import { useDispatch } from 'react-redux';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';

interface IFormUploadDocument {
  kat_dok_id: any;
  handleClose: any;
}


const float = keyframes`
  0% {
    transform: translateY(7px);
  }
  50% {
    transform: translateY(-7px); /* Naik 10px */
  }
  100% {
    transform: translateY(0);
  }
`;

const StyledButton = styled(Button)`
  display: flex;
  align-items: center;

  .upload-icon {
    display: inline-block;
    transition: transform 0.3s ease; /* Transisi untuk animasi */
    margin-right: 5px; /* Jarak antara ikon dan teks */
    
    /* Animasi infinite saat kelas upload-icon ada */
    &.animate {
      animation: ${float} 1s ease-in-out infinite; /* Animasi infinite */
    }
  }
`;    

function UploadDokumenDetailFormPage({ kat_dok_id }: IFormUploadDocument) {
  const source = axios.CancelToken.source();
  const [loading, setLoading] = useState<boolean>(false);
  const [dataParams, setDataParams] = useState<any>();
  const [uploadMode, setUploadMode] = useState('single'); // Default to single upload mode
  const [files, setFiles] = useState<File[]>([]);
  const [descriptions, setDescriptions] = useState<{ [key: string]: string }>({});
  const [uploadingFiles, setUploadingFiles] = useState<{ [key: string]: boolean }>({});

  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
    kat_dok_detail_id: Yup.string().nullable(),
    keterangan: Yup.string().nullable(),
    nama: Yup.string().nullable(),
    created_at: Yup.string().nullable(),
  });

  const [formModel] = useState<any>({});

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState;
  const watchNamaFile = useWatch({ control, name: 'nama' })
  const dispatch = useDispatch();
  /** NOTIFICATION HANDLER */
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  const handleUploaded = (e: any) => {
    if (typeof e === 'string' && e.includes('/portal/upload_dokumen/')) {
      setValue('nama', e); // Simpan URL file yang berhasil diupload
      dispatchNotification('Upload File Berhasil!', 'success');
    } else {
      dispatchNotification('Upload File Gagal!', 'danger');
    }
  };

  const id = kat_dok_id
  const isAllreadyId = {
    kat_dok_id: id
  }

  /** SUBMIT FORM HANDLING */
  const onSubmitForm = (data: IFasUploadKatDokumen) => {
    data.kat_dok_id = kat_dok_id;
    if (watchNamaFile) {
      setDataParams(data);
    } else {
      dispatchNotification("Belum Pilih File", 'danger');
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const timestamp = new Date().getTime();
    const newFiles = acceptedFiles.map(file => {
      const fileName = file.name.replace(/\.[^/.]+$/, "");
      const fileExtension = file.name.slice(file.name.lastIndexOf('.'));
      const newFileName = `${fileName}_${timestamp}${fileExtension}`;
      return {
        file: new File([file], newFileName, { type: file.type }),
        description: `${fileName}_${timestamp}`,
      };
    });

    setFiles(prevFiles => [...prevFiles, ...newFiles.map(item => item.file)]);
    setDescriptions(prevDescriptions => ({
      ...prevDescriptions,
      ...Object.fromEntries(newFiles.map(item => [item.file.name, item.description])), // Menambahkan deskripsi ke state
    }));
  }, []);

  const handleDescriptionChange = (fileName: string, newDescription: string) => {
    setDescriptions(prev => ({ ...prev, [fileName]: newDescription }));
  };

  const handleRemoveFile = (fileToRemove: File) => {
    setFiles(files.filter(file => file !== fileToRemove));
    const newDescriptions = { ...descriptions };
    delete newDescriptions[fileToRemove.name];
    setDescriptions(newDescriptions);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: '.vsdx,.vsd,.pdf,image/*,.xlsx,.csv',
    multiple: true,
  });

  const dropzoneStyle = {
    border: '2px dashed #007bff',
    padding: '20px',
    textAlign: 'center' as const,
    cursor: 'pointer',
    borderRadius: '4px',
    backgroundColor: '#f9f9f9',
  };

  const dropzoneHoverStyle = {
    ...dropzoneStyle,
    backgroundColor: '#f0f8ff',
  };

  const idNyooo = new URLSearchParams(window.location.search).get('id');


  const handleUpload = async () => {
    setLoading(true);
    if (files.length === 0) {
      dispatchNotification("Tidak ada file yang dipilih untuk diupload!", "danger");
      setLoading(false);
      return;
    }

    for (const file of files) {
      try {
        setUploadingFiles(prev => ({ ...prev, [file.name]: true }));

        const frmData = new FormData();
        frmData.append('file', file);
        frmData.append('root', 'portal');
        frmData.append('folder', 'upload_dokumen');
        const req = await requestApi().request({
          url: `${process.env.API_UPLOAD}/upload_file/`,
          method: 'POST',
          data: frmData,
          cancelToken: source.token, // <-- IMPORTANT!
        });
        // console.log(req?.data)
        const nama = req?.data;
        const resp = await postByPath(API_PATH().opsisdis.dokumen.kategori_dokumen_detail, {
          kat_dok_id: kat_dok_id,
          nama: nama,
          keterangan: descriptions[file.name] || '',
        }, source.token);
        if (resp?.status === 404 || resp?.status === 400 || resp?.status === 500) {
          dispatchNotification(`Dokumen ${descriptions[file.name]} gagal diupload!`, "danger");
        }
        dispatchNotification(`Dokumen ${descriptions[file.name]} uploaded!`, "success");

        // Jika upload berhasil, hapus file dari state
        setFiles(prevFiles => prevFiles.filter(f => f !== file));
        setDescriptions(prevDescriptions => {
          const newDescriptions = { ...prevDescriptions };
          delete newDescriptions[file.name];
          return newDescriptions;
        });
      } catch (error) {
        console.error("Error uploading files:", error);
        dispatchNotification("Terjadi kesalahan saat mengupload file!", "danger");
      } finally {
        setUploadingFiles(prev => ({ ...prev, [file.name]: false }));
      }
    }
    dispatchNotification("Upload dan simpan dokumen berhasil!", "success");

    setLoading(false);
  };



  return (
    <>
      {isAllreadyId.kat_dok_id === null && (
        <Alert variant="danger" className="text-center mb-4">
          Silahkan Pilih Kategori Dokumen Terlebih Dahulu!
        </Alert>
      )}
      {isAllreadyId.kat_dok_id && (
        <FDS
          setError={setError}
          setValue={setValue}
          dataParams={dataParams}
          fields={FasUploadKatDokumenField}
          path={API_PATH().opsisdis.dokumen.kategori_dokumen_detail}
          onLoading={setLoading}
          customLabel={'hide'}
          isModal={true}
          overrideType={{ created_at: 'datetime' }}
          redirectSubmitted={false}
        >
          <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
            <Modal.Body>
              {/* Radio Buttons for Upload Mode */}
              {!idNyooo && (
                <Form.Group className="mb-3">
                  <Form.Check
                    type="radio"
                    label="Single Upload"
                    name="uploadMode"
                    value="single"
                    checked={uploadMode === 'single'}
                    onChange={(e) => setUploadMode(e.target.value)}
                  />
                  <Form.Check
                    type="radio"
                    label="Multiple Upload"
                    name="uploadMode"
                    value="multiple"
                    checked={uploadMode === 'multiple'}
                    onChange={(e) => setUploadMode(e.target.value)}
                  />
                </Form.Group>
              )}

              {/* Single Upload */}
              {uploadMode === 'single' && (
                <>
                  <Form.Group as={Col} className="mb-3">
                    <Form.Label>Nama Dokumen</Form.Label>
                    <Form.Control {...register('keterangan')} isInvalid={errors.keterangan} />
                    <Form.Control.Feedback type="invalid">{errors?.keterangan?.message}</Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group as={Col} className="mb-3">
                    <Form.Label>File</Form.Label>
                    <InputUpload
                      fieldName="nama"
                      onUploaded={handleUploaded}
                      previewUrl={watchNamaFile}
                      folder={'upload_dokumen'}
                      accept=".vsdx,.vsd,.pdf,application/pdf,image/*,.xlsx,application/csv"
                    />
                    <Form.Control.Feedback type="invalid">{errors?.nama?.message}</Form.Control.Feedback>
                  </Form.Group>
                </>
              )}

              {/* Multiple Upload */}
              {uploadMode === 'multiple' && (
                <>
                  <Form.Group as={Col} className="mb-3">
                    <div {...getRootProps()} style={files.length ? dropzoneHoverStyle : dropzoneStyle}>
                      <input {...getInputProps()} />
                      <p>Drag & drop files here, or click to select files</p>
                    </div>
                  </Form.Group>
                  {files.length > 0 && (
                    <div>
                      {files.map((file, index) => (
                        <div key={index} className="mb-3">
                          <Form.Label>Nama Dokumen</Form.Label>
                          <InputGroup>
                            <Form.Control
                              type="text"
                              value={descriptions[file.name]}
                              onChange={(e) => handleDescriptionChange(file.name, e.target.value)}
                              placeholder="Masukkan nama dokumen"
                            />

                            <StyledButton
                              variant={uploadingFiles[file.name] ? 'outline-primary' : 'outline-danger'}
                              onClick={() => handleRemoveFile(file)}
                              disabled={uploadingFiles[file.name]}
                            >
                              {uploadingFiles[file.name] ? (
                                <span className={`upload-icon ${uploadingFiles[file.name] ? 'animate' : ''}`}>
                                  <i className="fas fa-cloud-upload-alt"></i>
                                </span>
                              ) : (
                                'Hapus'
                              )}
                            </StyledButton>

                          </InputGroup>
                          <div style={{ fontSize: '0.8em', marginTop: '4px' }}>
                            {` ${file.name} (${(file.size / 1048576).toFixed(2)} MB)`}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

            </Modal.Body>
            <Modal.Footer>
              <div className='d-flex gap-2'>
                <ButtonCancel type='modal' ids='id' />
                {uploadMode === 'single' && (
                  <Button type='submit' variant='primary' isLoading={loading}> Upload Files </Button>
                )}
                {uploadMode === 'multiple' && (
                  <Button variant='primary' onClick={handleUpload} isLoading={loading}> Upload Files </Button>
                )}
              </div>
            </Modal.Footer>
          </Form>
        </FDS>
      )}
    </>
  );
}

export default UploadDokumenDetailFormPage