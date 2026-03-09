import React, { useState,useEffect, } from 'react';
// import { Card, Col, Row, Form,Table, InputGroup } from 'react-bootstrap';
import { Card, Col, Row, Form,Table } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// import InputForm from '@app/components/Input/FormInputNoLabel';
import { postByPath } from'@app/services/main.service';// Pastikan path ini sesuai dengan lokasi `postByPath`
// import { Dispatch } from 'redux'; // Sesuaikan dengan cara Anda mengimpor Dispatch
// import SelectFormStaticTable from "@app/modules/SelectForm/SelectFormStaticTable";
import FormData from '@app/modules/Form/FormData';
import Button from '@app/components/Button/Button';
// import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTable";
import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTableValue";
// import { get } from 'lodash';
import CardWidget from '@app/components/Card/CardWidget';
import CardWidgetMiddleTittle from '@app/components/Card/CardWidgetMiddleTittle';

// import {  FAULT_INDIKATOR } from "@app/configs/select-options/rekap_padam.select";
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
import {
  EditRekapPadamField,
  IUpdateRekapPadam,
} from '@app/interface/rekap-padam/edit-form-rekap-padam-sistem.interface';
import axios from 'axios';

import { useDispatch } from 'react-redux';
import { API_PATH } from '@app/services/_path.service';
// import InfoRekapPadamForm from './InfoRekapPadamForm';
import PemeriksaanLanjutanForm from './PemeriksaanLanjutanForm';
import { useNavigate } from 'react-router-dom';
import InputDate from '@app/components/Date/InputDate';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { getAllByPath } from'@app/services/main.service';// Pastikan path ini sesuai dengan lokasi `postByPath`
import { addNotification } from '@app/store/notification/notification.action';
import { useWatch } from 'react-hook-form';
function UpdateRekapPadam() {
  const dispatch = useDispatch();
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };
  const [loading, setLoading] = useState<boolean>(false);

  const [dataParams, setDataParams] = useState<any>();
  useEffect(() => {
    console.log("Effect running");
  }, [setDataParams]); // Meskipun rowSelected ada di sini, logika di dalam useEffect tidak terpengaruh oleh perubahan rowSelected.

  const navigate = useNavigate();



  /** FORM  HANDLE */
  const validationSchema = Yup.object().shape({
 
    tanggal_gangguan: Yup.string().nullable(),
    time: Yup.string().nullable(),
    id_ref_ep_cuaca: Yup.string().nullable(),
    penyulang_id: Yup.string().nullable(),
    up3_id: Yup.string().nullable(),
    trafo_id: Yup.string().nullable(),
    kode_j: Yup.string().nullable(),
    status: Yup.string().nullable(),
    kat_gangguan: Yup.string().nullable(),
    penyebab_gangguan_id: Yup.string().nullable(),
    jenis_gangguan: Yup.string().nullable(),
    titik_gangguan: Yup.string().nullable(),
    zone: Yup.string().nullable(),
    nama_proteksi: Yup.string().nullable(),
    proteksi_gangguan: Yup.string().nullable(),
    kendala_apkt: Yup.string().nullable(),
    fault_indikator: Yup.string().nullable(),
    gardukecil_id: Yup.string().nullable(),
    arah_gardu: Yup.string().nullable(),
    status_gangguan: Yup.string().nullable(),
    perform_gangguan: Yup.string().nullable(),
    tanggal: Yup.string().nullable(),
 
    peralatan: Yup.string().nullable(),
    nama_created: Yup.string().nullable(),
    arah_lokasi: Yup.string().nullable(),
    gardu_padam: Yup.string().nullable(),
    arus: Yup.string().nullable(),
    eksekusi_gangguan: Yup.string().nullable(),
    dispatcher: Yup.string().nullable(),
    uraian: Yup.string().nullable(),
    tmp: Yup.string().nullable(),

    //tambahan real dar UFR
    tahap: Yup.string().nullable(),
    hz: Yup.string().nullable(),
    jam_masuk: Yup.string().nullable(),
    jam_keluar: Yup.string().nullable(),
    ampere: Yup.string().nullable(),
    mw: Yup.string().nullable(),
    ens: Yup.string().nullable(),
    gardu_id: Yup.string().nullable(),
    id_pusat: Yup.string().nullable(),
    id_pemilik: Yup.string().nullable(),
    id_regional: Yup.string().nullable(),
    id_pengelola: Yup.string().nullable(),
    id_sub_pengelola: Yup.string().nullable(),
    created_by: Yup.string().nullable(),
    updated_by: Yup.string().nullable()
    
  });

  const [formModel] = useState<any>({
    status_data: 0,
  });

  const { handleSubmit, setValue, setError, control, formState ,register} = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
  const [rows, setRows] = useState<any[]>([]);
  
  const [selectedTrafoGi, setSelectedTrafoGi] = useState({});
  const [selectedoGi, setSelectedoGi] = useState({});
  const [selectedUP3, setSelectedUP3] = useState({});
  // const WatchPenyulang = useWatch({ control, name: "penyulang_id" });
  // const [Penyulangg, SetPenyulangg] = useState({});
  const fetchTrafoData = async (penyulangId: any, index: number) => {
    try {
      // Cek apakah penyulangId valid (tidak null atau kosong)
      if (!penyulangId) {
        // Jika penyulangId tidak valid, reset data terkait
        const updatedRows = rows.map((row, i) =>
          i === index ? { ...row, trafo_id: '', gardu_id: '', up3_id: '', penyulang_id: '' } : row
        );
        setRows(updatedRows);
  
        // Reset nilai di react-hook-form
        setValue(`gardu_id${index}`, '');
        setValue(`trafo_id${index}`, '');
        setValue(`up3_id${index}`, '');
        setValue(`penyulang_id${index}`, '');
  
  
        return; // Keluar dari fungsi jika penyulangId kosong
      }
  
      const source = axios.CancelToken.source();
      const req: any = await getAllByPath(
        `${API_PATH().master.jaringan.ref_lokasi}/${penyulangId}`,
        { page: -1, limit: 100 },
        source.token
      );
      console.log('API response:', req); // Inspect API response
  
      // Ambil data yang terkait
      const idTrafoGi = req?.results?.id_trafo_gi || '';
      const idGi = req?.results?.id_gardu_induk || '';
      const idUP3 = req?.results?.id_up3_1 || req?.results?.id_up3_2 || '';
  
      // Update state per baris hanya untuk baris yang relevan
      const updatedRows = rows.map((row, i) =>
        i === index ? { ...row, trafo_id: idTrafoGi, gardu_id: idGi, up3_id: idUP3, penyulang_id:penyulangId } : row
      );
      setRows(updatedRows);
  
      // Set values in react-hook-form for specific row
      setValue(`gardu_id${index}`, idGi);
      setValue(`trafo_id${index}`, idTrafoGi);
      setValue(`up3_id${index}`, idUP3);
      setValue(`penyulang_id${index}`, penyulangId);
      console.log('ini dia', setSelectedTrafoGi, setSelectedoGi, setSelectedUP3);
    } catch (error) {
      console.error('Error fetching Trafo data:', error);
    }
  };
  const addRow = () => {
    // setRows([...rows, {}]); // Add two empty rows
    setRows([...rows, { isDeletable: true }]); // New rows are deletable
  };

 // Handle perubahan data pada row
const handleRowChange = (index: number, fieldName: string, value: any) => {
  // Update rows state
  const updatedRows = rows.map((row, i) =>
    i === index ? { ...row, [fieldName]: value } : row
  );
  setRows(updatedRows);

  // Update form state dengan react-hook-form
  setValue(`${fieldName}${index}`, value);
  if (`${fieldName}${index}` === `penyulang_id${index}`) {
    setValue(`penyulang_id${index}`, value);
    fetchTrafoData(value, index);
    // fetchTrafoData(value, index).then(() => {
    //   // Update form state setelah data terkait diambil
    //   setValue(`gardu_id${index}`, selectedoGi);
    //   setValue(`trafo_id${index}`, selectedTrafoGi);
    //   setValue(`up3_id${index}`, selectedUP3);
    // });
  }
};

 

  const handleDeleteRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
    // const updatedRows = rows.filter((row, i) => i !== index || row.isDeletable);
    // setRows(updatedRows);
  };

// Function to remove indexed fields and ensure values are strings
// const removeIndexedFields = (obj: any) => {
  
//   const cleanedObj: any = {};

//   // Iterate over all keys in the object
//   for (const key in obj) {
//     // Check if the key ends with a digit (indicating it's an indexed field)
//     if (/\d+$/.test(key)) {
//       // Get the base key by removing the trailing digits
//       const baseKey = key.replace(/\d+$/, '');
//       // Assign the value to the base key if it's an object with a single key
//       if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && Object.keys(obj[key]).length === 1) {
//         cleanedObj[baseKey] = Object.values(obj[key])[0];
//       } else {
//         cleanedObj[baseKey] = obj[key];
//       }
//     } else {
//       // For non-indexed fields, just copy them as is
//       if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && Object.keys(obj[key]).length === 1) {
//         cleanedObj[key] = Object.values(obj[key])[0];
//       } else {
//         cleanedObj[key] = obj[key];
//       }
//     }
//   }

//   // Convert any arrays to a single string if needed
//   for (const key in cleanedObj) {
//     if (Array.isArray(cleanedObj[key])) {
//       cleanedObj[key] = cleanedObj[key].join(', '); // Combine the array into a string
//     }
//   }

//   return cleanedObj;
// };

function removeIndexedFields(data: any) {
  // Pastikan data tidak null atau undefined
  if (!data || typeof data !== 'object') {
      console.error("Invalid data provided to removeIndexedFields:", data);
      return {}; // Kembalikan objek kosong jika data tidak valid
  }

  // Buat salinan dari data untuk diolah
  const cleanedData = { ...data };

  // Contoh logika untuk menghapus field tertentu, misalnya "index"
  Object.keys(cleanedData).forEach((key) => {
      if (cleanedData[key] === null || cleanedData[key] === undefined) {
          delete cleanedData[key]; // Hapus jika nilainya null atau undefined
      }

      // Jika Anda ingin menghapus field yang memiliki nama tertentu
      if (key.startsWith('index')) {
          delete cleanedData[key];
      }
  });

  return cleanedData;
}

async function fetchDataAndClean() {
  try {
      const data = await getDataById();
      console.log('Data yang diterima:', data);

      // Memanggil removeIndexedFields hanya jika data valid
      const cleanedData = removeIndexedFields(data);
      console.log('Data setelah dibersihkan:', cleanedData);

      // Lanjutkan pemrosesan dengan cleanedData...
  } catch (error) {
      console.error("Error fetching data:", error);
  }
}


// Function to prepare rows data by removing indexed fields and merging their values
const prepareRowsData = (rows: any[]) => {
  return rows.map(row => {
    const cleanedRow: any = removeIndexedFields(row);
    return cleanedRow;
  });
};

const onSubmitForm = async (data: IUpdateRekapPadam) => {

  // Ambil nilai input form
  // const inputFormData = {
  //   arus_a: data.arus_a,
  //   mw: data.mw,
  //   mwh: data.mwh,
  //   ens: data.ens,
  // };

  // Prepare rows data by cleaning indexed fields
  const cleanedRows = prepareRowsData(rows);

  // Path untuk API trans_gangguan
  const apiPathTransGangguan = API_PATH().opsisdis.rekap_padam.trans_gangguan_ufr;

  // Create cancel token
  const source = axios.CancelToken.source();

  try {
    // Mengirim data dengan struktur yang telah dibersihkan
    const resTransGangguan: any = await postByPath(apiPathTransGangguan, data, source.token);

    if (resTransGangguan?.status === 404 || resTransGangguan?.status === 400) {
      dispatchNotification(`Gagal mendapatkan gangguan_sistem_id: ${resTransGangguan?.message || 'Unknown Error'}`, 'danger');
      return;
    }

    const gangguan_sistem_id = resTransGangguan?.results.id;

    if (!gangguan_sistem_id) {
      dispatchNotification('gangguan_sistem_id tidak ditemukan', 'danger');
      return;
    }

    // Add gangguan_sistem_id and form data to each row data
    const updatedRowsData = cleanedRows.map(row => ({
      ...row,
      gangguan_sistem_id,
      // ...inputFormData, // Add the form data here
    }));

    // API path for 'fault'
    const apiPathFault = API_PATH().opsisdis.rekap_padam.trans_gangguan_ufr_detail;

    // Send requests to API for each row
    const reqFaults = await Promise.all(updatedRowsData.map(row => postByPath(apiPathFault, row, source.token)));

    // Handle response for 'fault'
    reqFaults.forEach((res: any) => {
      if (res?.status === 404 || res?.status === 400) {
        dispatchNotification(`Gagal Submit Fault data: ${res?.message || 'Unknown Error'}`, 'danger');
      } else {
        console.log('Fault Success:', res.results);
      }
    });

    // Clear rows after successful submission
    setRows([]);

    // Redirect to the desired page
    navigate('/opsisdis/gangguan-sistem/gangguan-ufr');

  } catch (err: any) {
    let message: string = err?.response ? `, ${err?.response?.data?.message}` : err?.message;
    dispatchNotification(`Gagal Submit data ${message || 'Unknown Error'}`, 'danger');
  }

  // setDataParams(data); // Update form data
};

 
  const handleButtonClick = () => {
    // setLoading(true);
    // Buka halaman baru di tab atau jendela baru
    window.open('/opsisdis/gangguan-sistem/gangguan-ufr/rekap/add', '_blank');
  }; 

 const [status, setStatus] = useState<string>('');
 console.log(status);
  const watchStatus = useWatch({ control, name: "tahap" });
  // useEffect(() => {
  //   if (status === '1') {
  //     getDataById();
  //   }
  // }, [status]);
  useEffect(() => {
    if (watchStatus === '0') {
      getDataById();
      fetchDataAndClean();
    }
    else {
      clearData(); // Panggil fungsi clearData saat status bukan '1'
    }
  }, [watchStatus]);
 
  const getDataById = async () => {
    
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        status: 1,
      };

      // Define your API paths
      
    const penyulangfiPath = API_PATH().opsisdis.rekap_padam.detail_sistem;

      // Fetch primary data, penyulangfi data, and detail data
    const penyulangfiData: any = await getAllByPath(penyulangfiPath, params,  source.token);

      // Combine all data (optional)
      const combinedData = {
        ...penyulangfiData?.results,
      };
      
      console.log("combinedData:", combinedData);
      
      // Update rowsDetailManuver with the detail data
      // setRows(penyulangfiData?.results || []);
      const fetchedRows = (penyulangfiData?.results || []).map((row:any) => ({
        ...row,
        isDeletable: false,  // Mark as non-deletable
      }));
  
      setRows(fetchedRows);
      penyulangfiData.results.forEach((item: any, index: number) => {
        setValue(`jam_masuk${index}`, item.jam_masuk);
        setValue(`jam_keluar${index}`, item.jam_keluar);
        // setSelectedPenyulang(item.penyulang_id)
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // const getDataById = async () => {
  //   const source = axios.CancelToken.source();
  //   try {
  //     const params = { page: -1, limit: -1, status: 1 };
  //     const penyulangfiPath = API_PATH().opsisdis.rekap_padam.detail_sistem;
  //     const penyulangfiData: any = await getAllByPath(penyulangfiPath, params, source.token);
  
  //     const fetchedRows = (penyulangfiData?.results || []).map((row: any) => ({
  //       ...row,
  //       isDeletable: false,
  //     }));
    
  //     setRows(fetchedRows);
      
  //     penyulangfiData?.results?.forEach((item: any, index: number) => {
  //       setValue(`jam_masuk${index}`, item.jam_masuk);
  //       setValue(`jam_keluar${index}`, item.jam_keluar);
  //     });
  //   } catch (error) {
  //     console.error("Error fetching data:", error);
  //   }
  // };
  

  // Fungsi untuk mengosongkan tabel
const clearData = () => {
  setRows([]); // Set rows menjadi array kosong untuk mengosongkan tabel
};

  return (
    <>
      <Row>
        <Col md={12} className='mb-4 position-static'>
          <Card>
            <Card.Body>
              <FormData
                setError={setError}
                setValue={setValue}
                dataParams={dataParams}
                link="/opsisdis/gangguan-sistem/gangguan-ufr"
                fields={EditRekapPadamField}
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                onLoading={setLoading}
                customLabel={'hide'}
                hideTitle
               
              >
                <CardWidgetMiddleTittle title='Add Form UFR'>
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                      <PemeriksaanLanjutanForm

                        setStatus={setStatus} // Kirimkan fungsi setStatus sebagai props
                        control={control}
                        register={register}
                        errors={errors}
                       
                      />
                   <Card.Header className='text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center'>
      <div className='text-center flex-grow-1'>Detail Manuver Gangguan Sistem</div>
      <Button variant="primary" onClick={addRow}>+ Tambah Detail</Button>
    </Card.Header>

    <CardWidget classNameBody='mb-2'>
      <Table bordered className="mt-3">
        <thead>
          <tr>
            {/* <th>Dispatcher</th> */}
            <th>Penyulang</th>
            <th>Area</th>
            <th>Gardu Induk</th>
            <th>Trafo</th>
            <th>Jam Keluar</th>
            <th>Jam Masuk</th>
            <th className="narrow-column">Arus</th>
            <th className="narrow-column">MW</th>
            <th className="narrow-column">ENS</th>
            {/* <th className="narrow-column">TMP</th> */}
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
            {/* <td className="narrow-column">
              <Form.Control
                {...register(`dispatcher${index}`, {
                  onChange: (e) => handleRowChange(index, 'dispatcher', e.target.value),
                })} 
                isInvalid={errors[`dispatcher${index}`]}
              />
              <Form.Control.Feedback type="invalid">
                {errors[`dispatcher${index}`]?.message}
              </Form.Control.Feedback>
            </td> */}
              <td>
              <SelectAsyncDynamicTable
                  
                  fieldName={`penyulang_id${index}`}
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  // watchParent={Penyulangg}
                  queryParams={{ 
                    id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
                    // id_ref_lokasi:Penyulangg,
                    // page:-1,
                    // limit:-1,
                  }}
                 onChange={(value: any) => handleRowChange(index, 'penyulang_id', value)}
                 value={row.penyulang_id} // Pastikan value di-passing
          />
              </td>
              <td>
                <SelectAsyncDynamicTable
          
                fieldName= {`up3_id${index}`}
                // fieldNameParent="id_uid"
                pathServiceName={'master.jaringan.ref_lokasi'}
                labelField={'nama_lokasi'}
                valueField={'id_ref_lokasi'}
                placeholder= 'Pilih...'
                isClearable={true}
                errors={errors}
                control={control}
                watchParent={selectedUP3}
                queryParams={{ 
                  id_ref_jenis_lokasi: JENIS_LOKASI().up3,
                  id_ref_lokasi: selectedUP3, 
                  page:-1,
                  limit:-1
                 }}
                onChange={(value: any) => handleRowChange(index, 'up3_id', value)}
                value={row.up3_id} // Pastikan value di-passing

                />
              </td>
             
              <td>
              <SelectAsyncDynamicTable
                  // fieldName= {`id_gardu_induk${index}`}
                  fieldName= {`gardu_id${index}`}
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  // watchParent={watchPenyulang}
                  watchParent={selectedoGi}
                  queryParams={{
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                    page:-1
                    ,limit:-1
                    ,id_ref_lokasi: selectedoGi,
                    }}
                    onChange={(value: any) => handleRowChange(index, 'gardu_id', value)}
                    value={row.gardu_id} // Pastikan value di-passing
                  // onChange={(value: any) => handleRowChange(index, 'id_gardu_induk', value)}
                  // value={row.id_gardu_induk} // Pastikan value di-passing

          />
              </td>
              <td>
              <SelectAsyncDynamicTable
          
          fieldName={`trafo_id${index}`}
          pathServiceName="master.jaringan.ref_lokasi"
          labelField="nama_lokasi"
          valueField="id_ref_lokasi"
          placeholder="Pilih Trafo"
          isClearable={true}
          errors={errors}
          control={control}
          watchParent={selectedTrafoGi}
          queryParams={{
            sort_by: "nama_lokasi",
            id_ref_jenis_lokasi: `${JENIS_LOKASI().trafo_gi}`,
            status_listrik: 1,
            jenis_layanan: "NON KTT",
            id_ref_lokasi: selectedTrafoGi,
          }}
            onChange={(value: any) => handleRowChange(index, 'trafo_id', value)}
            value={row.trafo_id} // Pastikan value di-passing
          />
              </td>
              {/* Tanggal Field */}
      <td>
        <InputDate
        {...register(`jam_keluar${index}`, {
          value: row?.jam_keluar || '', // Menampilkan data jika ada
          onChange: (e) => handleRowChange(index, 'jam_keluar', e.target.value),
        })} 
          errors={errors}
          register={register}
          type="time"
          fieldName={`jam_keluar${index}`}
          // type="date"
          // fieldName={`tanggal${index}`}
        />
      </td>

      {/* Jam Field */}
      <td>
        <InputDate
        {...register(`jam_masuk${index}`, {
          value: row?.jam_masuk || '', // Menampilkan data jika ada
          onChange: (e) => handleRowChange(index, 'jam_masuk', e.target.value),
        })}
          errors={errors}
          register={register}
          type="time"
          fieldName={`jam_masuk${index}`}
          // fieldName={`jam${index}`}
        />
      </td>
      <td className="narrow-column">
  <Form.Control
    {...register(`arus${index}`, {
      onChange: (e) => handleRowChange(index, 'arus', e.target.value),
    })} 
    isInvalid={errors[`arus${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`arus${index}`]?.message}
  </Form.Control.Feedback>
</td>
      <td className="narrow-column">
  <Form.Control
    {...register(`eksekusi_gangguan${index}`, {
      onChange: (e) => handleRowChange(index, 'eksekusi_gangguan', e.target.value),
    })} 
    isInvalid={errors[`eksekusi_gangguan${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`eksekusi_gangguan${index}`]?.message}
  </Form.Control.Feedback>
</td>
      <td className="narrow-column">
  <Form.Control
    {...register(`uraian${index}`, {
      onChange: (e) => handleRowChange(index, 'uraian', e.target.value),
    })} 
    isInvalid={errors[`uraian${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`uraian${index}`]?.message}
  </Form.Control.Feedback>
</td>
      {/* <td className="narrow-column">
  <Form.Control
    {...register(`tmp${index}`, {
      onChange: (e) => handleRowChange(index, 'tmp', e.target.value),
    })} 
    isInvalid={errors[`tmp${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`tmp${index}`]?.message}
  </Form.Control.Feedback>
</td> */}
              <td>
                {/* <Button variant="danger" onClick={() => handleDeleteRow(index)}>Hapus</Button> */}
                {row.isDeletable && (
                  <Button variant="danger" onClick={() => handleDeleteRow(index)}>
                    Hapus
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        </Table>
    </CardWidget>
                  <hr className='mt-2' />
                  <div className='d-flex gap-2 mt-1'>
                    <Button type='submit' variant='primary'  isLoading={loading} >
                      Simpan
                    </Button>
                     <a className='btn btn-primary' type='button' onClick={handleButtonClick}>
                      + Buat Jurnal Baru
                    </a>
                  
                    <a className='btn btn-danger' type='button'
                      onClick={() => { navigate('/opsisdis/gangguan-sistem/gangguan-ufr') }}>
                      Back
                    </a>
                  </div>
                </Form>
                </CardWidgetMiddleTittle>
              </FormData>
            </Card.Body>
          </Card>
        </Col>
      </Row>


    </>
  );
}

export default UpdateRekapPadam;
