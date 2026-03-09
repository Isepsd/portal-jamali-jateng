import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone'; // Import react-dropzone
import { Spinner } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import requestApi from '@app/services/api.service';
import { addNotification } from '@app/store/notification/notification.action';
import TopBarLoader from '../Loader/TopBarLoader';

const InputUploadDokumenMultiple = ({
  fieldName,
  rootFolder = 'portal',
  folder = '',
  thumbSize,
  path = 'upload_file',
  params = [],
  apiTarget = 'file',
  onUploaded,
  accept = '*',
  setValue,
  showNotification = false,
}: InputUploadDokumenMultiple) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);  
  const [fileNames, setFileNames] = useState<string[]>([]);  // New state for file renaming
  const [renamed, setRenamed] = useState<boolean>(false); // Track if renaming was done
  const dispatch = useDispatch();

  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };

  const postFiles = async () => {
    setLoading(true);
  
    const uploads = selectedFiles.map(async (file, index) => {
      const formData = new FormData();
      const newFileName = fileNames[index]; // Use the renamed file name
      const newFile = new File([file], newFileName, { type: file.type }); // Create a new file with the renamed name
  
      formData.append(apiTarget, newFile);
      const type_file = newFile.type;
      const currentPath = type_file.indexOf('image') >= 0 ? 'upload_image' : path;
  
      formData.append('root', rootFolder);
      formData.append('folder', folder);
  
      if (thumbSize && type_file.indexOf('image') >= 0) {
        formData.append('thumb_size', thumbSize);
      }
  
      params.forEach((value: any) => {
        formData.append(value.key, value.value);
      });
  
      // Use the renamed file name when uploading
      formData.append('file_name', newFileName);
  
      try {
        const response = await requestApi().request({
          url: `${process.env.API_UPLOAD}/${currentPath}/`,
          method: 'POST',
          data: formData,
        });
        return response.data;
      } catch (error) {
        console.error(`Error uploading file: ${file.name}`, error);
        dispatchNotification(`Failed to upload ${file.name}`, 'danger');
        return null;
      }
    });
  
    const results = await Promise.all(uploads);
    const successfulUploads = results.filter((res) => res !== null);
  
    setUploadedFiles([...uploadedFiles, ...successfulUploads]);
    setLoading(false);
  
    if (onUploaded) onUploaded(successfulUploads);
    if (setValue && fieldName) {
      setValue(fieldName, successfulUploads);
    }
  
    if (showNotification && successfulUploads.length > 0) {
      dispatchNotification('Files uploaded successfully', 'success');
    }
  };
  

  const handleUpload = () => {
    if (!loading && selectedFiles.length > 0) {
      postFiles();
    }
  };

  // Handle file name change
  const handleRename = (index: number, newName: string) => {
    const updatedFileNames = [...fileNames];
    updatedFileNames[index] = newName;
    setFileNames(updatedFileNames);
    setRenamed(true); // Mark as renamed
  };

  // Handle file removal
  const handleDelete = (index: number) => {
    const updatedFiles = [...selectedFiles];
    const updatedFileNames = [...fileNames];
    updatedFiles.splice(index, 1); // Remove the file from selectedFiles
    updatedFileNames.splice(index, 1); // Remove the file name from fileNames
    setSelectedFiles(updatedFiles);
    setFileNames(updatedFileNames);
  };

  // Using react-dropzone to handle drag and drop
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setSelectedFiles(acceptedFiles);
      setFileNames(acceptedFiles.map(file => file.name));  // Initialize with the original names
      setRenamed(false);  // Reset renamed state
    },
    accept, // Restrict accepted file types
  });

  return (
    <>
      {loading && <TopBarLoader isLoading={loading} />}
      <div className="d-flex flex-column gap-2 mb-3">
        <div
          {...getRootProps()} // Spread the dropzone props here
          className="border-dashed p-3"
          style={{
            cursor: 'pointer',
            borderColor: '#007bff',
            borderStyle: 'dashed',
            borderWidth: '2px',
            borderRadius: '5px',
          }}
        >
          <input {...getInputProps()} accept={accept} />
          <p>Drag & drop files here, or click to select files</p>
        </div>

        {/* Display selected files with renaming and delete option */}
        {selectedFiles.length > 0 && (
          <div className="mt-2">
            <h5>Selected Files:</h5>
            <ul>
                  {selectedFiles.map((file, index) => (
                    <li key={index} className="mb-4"> {/* Menambahkan margin bawah untuk jarak antar file */}
                      <strong>{fileNames[index]}</strong> ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                          <button
                        type="button"
                        className="btn btn-danger mt-2 ms-2"
                        onClick={() => handleDelete(index)}
                        style={{
                          fontSize: '10px',  // Ukuran font lebih kecil
                          padding: '1px 3px', // Padding lebih kecil
                        }}
                      >
                        Hapus
                      </button>

                      <input
                        type="text"
                        value={fileNames[index]}
                        onChange={(e) => handleRename(index, e.target.value)}
                        className="form-control mt-2"
                        placeholder="Rename file"
                      />
                    </li>
                  ))}
                </ul>

            {renamed && (
              <p className="mt-2 text-warning">
                Anda telah mengganti nama file. Silakan klik Upload untuk menyimpan perubahan.
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleUpload}
          disabled={loading || selectedFiles.length === 0}
        >
          {loading ? (
            <Spinner
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
            />
          ) : (
            'Upload'
          )}
        </button>
      </div>
    </>
  );
};

interface InputUploadDokumenMultiple {
  fieldName?: string;
  title?: string;
  rootFolder?: string;
  thumbSize?: string;
  apiTarget?: string;
  onUploaded?: (files: any[]) => void;
  folder?: string;
  path?: string;
  previewUrl?: string;
  params?: any[];
  accept?: string;
  showNotification?: boolean;
  setValue?: any;
}

export default InputUploadDokumenMultiple;
