import React, { useState,useEffect } from 'react';
import { Card, Col, Row, Form,Table, InputGroup } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import InputForm from '@app/components/Input/FormInputNoLabel';
import { postByPath,getAllByPath,putByPath, deleteByPath } from'@app/services/main.service';// Pastikan path ini sesuai dengan lokasi `postByPath`
// import { Dispatch } from 'redux'; // Sesuaikan dengan cara Anda mengimpor Dispatch
// import SelectFormStaticTable from "@app/modules/SelectForm/SelectFormStaticTable";
import FormData from '@app/modules/Form/FormData';
import Button from '@app/components/Button/Button';
// import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTable";
import SelectAsyncDynamicTable from "@app/modules/SelectForm/SelectAsyncDynamicTableValue";
import { get } from 'lodash';
import CardWidget from '@app/components/Card/CardWidget';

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
import { useNavigate,useParams } from 'react-router-dom';
import InputDate from '@app/components/Date/InputDate';
import { notificationTemplate } from '@app/helper/notificationTemplate';
import { addNotification } from '@app/store/notification/notification.action';
// import { useWatch } from 'react-hook-form';
function UpdateRekapPadamEdit() {
  const dispatch = useDispatch();
  const dispatchNotification = (msg: string = '', type: string = '') => {
    const notification = notificationTemplate(msg, type);
    dispatch(addNotification({ ...notification, message: msg, type: type }));
  };
  const [loading, setLoading] = useState<boolean>(false);

  const [dataParams, setDataParams] = useState<any>();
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
    penyebab_gangguan: Yup.string().nullable(),
    rele_kerja: Yup.string().nullable(),
    jenis_gangguan: Yup.string().nullable(),
    titik_gangguan: Yup.string().nullable(),
    zone: Yup.string().nullable(),
    nama_proteksi: Yup.string().nullable(),
    proteksi_gangguan: Yup.string().nullable(),
    kendala_apkt: Yup.string().nullable(),
    fault_indikator: Yup.string().nullable(),
    gardukecil_id: Yup.string().nullable(),
    gardu_id: Yup.string().nullable(),
    arah_gardu: Yup.string().nullable(),
    status_gangguan: Yup.string().nullable(),
    perform_gangguan: Yup.string().nullable(),
    tanggal: Yup.string().nullable(),
    jam_masuk: Yup.string().nullable(),
    jam_keluar: Yup.string().nullable(),
 
    peralatan: Yup.string().nullable(),
    nama_created: Yup.string().nullable(),
    arah_lokasi: Yup.string().nullable(),
    gardu_padam: Yup.string().nullable(),
    arus: Yup.string().nullable(),
    eksekusi_gangguan: Yup.string().nullable(),
    dispatcher: Yup.string().nullable(),
    dispatcher_id: Yup.string().nullable(),
    uraian: Yup.string().nullable(),
    tmp: Yup.string().nullable(),
    
  });

  const [formModel] = useState<any>({
    status_data: 0,
  });

  const { handleSubmit, setValue, setError, control, formState ,register} = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: formModel,
  });
  const { errors }: any = formState || {};
  // const [activeSection, setActiveSection] = useState<'fault'>('fault');
  // const [activeSectionManuver, setActiveSectionManuver] = useState<'manuver'>('manuver');
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      // Perform your API call here using id
      console.log('Selected ID2:', id);
      getDataById();
    }

  }, [id]);
  const getDataById = async () => {
    
    const source = axios.CancelToken.source();
    try {
      const params = {
        page: -1,
        limit: -1,
        gangguan_sistem_id: id,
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
      setRows(penyulangfiData?.results || []);
      penyulangfiData.results.forEach((item: any, index: number) => {
        setValue(`jam_masuk${index}`, item.jam_masuk);
        setValue(`jam_keluar${index}`, item.jam_keluar);
        // setSelectedPenyulang(item.penyulang_id)
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const [rows, setRows] = useState<any[]>([]);
  // const selectedPenyulangId = useWatch({ control, name: "penyulang_id" });
  const [selectedTrafoGi, setSelectedTrafoGi] = useState({});
  const [selectedoGi, setSelectedoGi] = useState({});
  const [selectedUP3, setSelectedUP3] = useState({});
  // const [selectedPenyulang, setSelectedPenyulang] = useState({});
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
      // const idPenyulang = req?.results?.id_ref_lokasi;
  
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
      console.log("penyulang_id after set:", penyulangId); 
      // console.log('ini dia', setSelectedTrafoGi, setSelectedoGi, setSelectedUP3,setSelectedPenyulang);
      console.log('ini dia', setSelectedTrafoGi, setSelectedoGi, setSelectedUP3);
    } catch (error) {
      console.error('Error fetching Trafo data:', error);
    }
  };
  
  const refreshTableData = async () => {
    const source = axios.CancelToken.source();
    const params = {
      page: -1,
      limit: -1,
      gangguan_sistem_id: id,
    };
    
    try {
      // const response = await getAllData(); // Ambil data terbaru dari server
      const FIData :any = await getAllByPath(API_PATH().opsisdis.rekap_padam.detail_sistem, params, source.token);
      setRows(FIData?.results || []);
      // setRowsDetailManuver(response.data);  // Update state dengan data terbaru dari server
    } catch (err: any) {
      dispatchNotification('Gagal memuat data terbaru.', 'danger');
      console.error('Gagal memuat data:', err);
    }
  };

  // const addRow = () => {
  //   setRows([...rows, {}]); // Add two empty rows
  // };
  const addRow = async () => {
    const newRow = {
      gangguan_sistem_id:id,
      arus:0,
      ens:0,
      mw:0,
      mwh:0,

    }; // Data row kosong (atau data awal jika ada kebutuhan)
  
    // Update state dengan menambahkan baris baru
    setRows((prevRows) => [...prevRows, newRow]);
  
    // Lakukan postByPath untuk menambahkan data baru ke server
    const source = axios.CancelToken.source();
  
    try {
      // Kirimkan data baru ke server (misalnya data kosong atau data yang lebih spesifik)
      const response = await postByPath(
        API_PATH().opsisdis.rekap_padam.detail_sistem, 
        newRow, 
        source.token
      );
      
      // Jika berhasil
      dispatchNotification('Sukses Menambahkan data manuver.', 'success');
      console.log('Berhasil menambahkan data ke server:', response);
      refreshTableData();
    } catch (err: any) {
      // Jika gagal
      dispatchNotification('Gagal Menambahkan data manuver.', 'danger');
      console.error('Gagal menambahkan data ke server:', err);
      refreshTableData();
    }
  };

const handleDeleteRow = async (index: number) => {
  
  setRows(rows.filter((_, i) => i !== index));
  const rowData = rows[index];
  const source = axios.CancelToken.source();
  const { id: rowId1 } = rowData;  // Ganti id menjadi rowId untuk menghindari bentrok
  // Cek apakah rowId ada (berarti data sudah tersimpan di server)
  if (rowId1) {
    try {
      // Jika rowId ada, panggil deleteByPath untuk menghapus dari server
      await deleteByPath(API_PATH().opsisdis.rekap_padam.detail_sistem, rowId1, source.token);
      dispatchNotification(`Sukses Menghapus`, 'success');
      console.log('Berhasil menghapus ID:', rowId1);
      refreshTableData();
    } catch (err: any) {
      dispatchNotification(`Gagal Menghapus`, 'danger');
      console.error('Gagal menghapus data dengan ID:', rowId1, 'Error:', err);
      refreshTableData();
    }
  } else {
    // Jika rowId tidak ada, artinya data belum tersimpan di server, cukup hapus dari state lokal
    const updatedRows = rows.filter((_, i) => i !== index);
    setRows(updatedRows);
    dispatchNotification('Baris dihapus dari tampilan lokal.', 'info');
    console.log('Data lokal yang dihapus:', rowData);
    refreshTableData();
  }
};

const handleSimpanRow = async (index: number) => {
    // Dapatkan data row dari rowsDetailManuver berdasarkan index
    const rowData = rows[index];
    const source = axios.CancelToken.source();
    const { id: rowId1 } = rowData;  // Ganti id menjadi rowId1 untuk menghindari bentrok
    try {
      await putByPath(
        API_PATH().opsisdis.rekap_padam.detail_sistem,
        rowData,
        rowId1,
        source.token
      );
      dispatchNotification(`Sukses Update`, 'success');
      console.log('row Data :',rowData);
      console.log('ID :',rowId1);
      refreshTableData();
    } catch (err: any) {
      setLoading(false);
      dispatchNotification(`Gagal Update`, 'danger');
      console.log('row Data :',rowData);
      console.log('ID :',rowId1);
      refreshTableData();
    }
};

const handleRowChange = (index: number, fieldName: string, value: any) => {
  // Extract the actual value from the object
  const actualValue = value?.[`${fieldName}${index}`] || value;
  // const actualValue = value?.id_ref_lokasi || value;
  console.log(`Field: ${fieldName}, Extracted Value: ${actualValue}`);

  // Update rows state
  const updatedRows = rows.map((row, i) =>
    i === index ? { ...row, [fieldName]: actualValue } : row
  );
  console.log('Rows Before Update:', rows); // Check rows before the update
  setRows(updatedRows);

  // Update form state dengan react-hook-form
  setValue(`${fieldName}${index}`, actualValue);
  console.log('Updated Rows:', updatedRows); // Check the updated rows
  if (`${fieldName}${index}` === `penyulang_id${index}`) {
    setValue(`penyulang_id${index}`, actualValue);
    fetchTrafoData(actualValue, index);
  }
};

  const onSubmitForm = (data: IUpdateRekapPadam) => {
    console.log('in on Submitnya:',data);  // Pastikan zone sudah berupa number
    setDataParams(data);
  };

  const handleButtonClick = () => {
    // setLoading(true);
    // Buka halaman baru di tab atau jendela baru
    window.open('/opsisdis/gangguan-sistem/gangguan-sub-sistem/rekap/add', '_blank');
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
                link="/opsisdis/gangguan-sistem/gangguan-sub-sistem"
                fields={EditRekapPadamField}
                path={API_PATH().opsisdis.rekap_padam.trans_gangguan_sistem}
                onLoading={setLoading}
                customLabel={'hide'}
                hideTitle
               
              >
                <Form noValidate onSubmit={handleSubmit(onSubmitForm)}>
                      <PemeriksaanLanjutanForm
                 
                        control={control}
                        register={register}
                        errors={errors}
                       
                      />
                   <Card.Header className='text-uppercase mt-2 mb-2 d-flex justify-content-between align-items-center'>
      <div className='text-center flex-grow-1'>Detail Manuver Gangguan Sistem</div>
      <Button variant="primary" onClick={addRow} tooltip="Tambah Detail">+</Button>
    </Card.Header>

    <CardWidget classNameBody='mb-2'>
      <Table bordered className="mt-3">
        <thead>
          <tr>
            <th>Dispatcher</th>
            <th>Penyulang</th>
            <th>Area</th>
            <th>Gardu Induk</th>
            <th>Trafo</th>
            <th>Jam Keluar</th>
            <th>Jam Masuk</th>
            <th className="narrow-column">Arus</th>
            <th className="narrow-column">Eksekusi</th>
            <th className="narrow-column">Uraian</th>
            <th className="narrow-column">TMP</th>
            <th className="aksi-column">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
            <td className="narrow-column">
              {/* <Form.Control
                {...register(`dispatcher${index}`, {
                  onChange: (e) => handleRowChange(index, 'dispatcher', e.target.value),
                })} 
                isInvalid={errors[`dispatcher${index}`]}
              />
              <Form.Control.Feedback type="invalid">
                {errors[`dispatcher${index}`]?.message}
              </Form.Control.Feedback> */}
              <SelectAsyncDynamicTable
                fieldName={`dispatcher_id${index}`}
                pathServiceName="master.opsisdis.rekap_padam.ref_ep_petugas"
                labelField="nama"
                valueField="id"
                placeholder="Pilih..."
                isClearable={true}
                errors={errors}
                control={control}
                queryParams={{                }}
                onChange={(value) => handleRowChange(index, 'dispatcher_id', value)}
                value={row.dispatcher_id} // Pastikan value di-passing
              />
            </td>
              
            <td>
              <SelectAsyncDynamicTable
                  
                  fieldName={`penyulang_id${index}`}
                  pathServiceName={'master.jaringan.ref_lokasi'}
                  control={control}
                  errors={errors}
                  labelField={'nama_lokasi'}
                  valueField={'id_ref_lokasi'}
                  placeholder= 'Pilih...'
                  isClearable={true}
                  // watchParent={selectedPenyulang}
                  queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
                    page:-1,
                    limit:-1,
                    // id_ref_lokasi:selectedPenyulang,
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
                queryParams={{ id_ref_jenis_lokasi: JENIS_LOKASI().up3, 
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
                  watchParent={selectedoGi}
                  queryParams={{
                    id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
                    page:-1
                    ,limit:-1
                    ,id_ref_lokasi: selectedoGi,
                    // id_penyulang: watchPenyulang // Ini mengambil nilai penyulang yang dipilih
                  }}
                  onChange={(value: any) => handleRowChange(index, 'gardu_id', value)}
                  value={row.gardu_id} // Pastikan value di-passing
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
                    id_ref_lokasi: selectedTrafoGi,
                    sort_by: "nama_lokasi",
                    id_ref_jenis_lokasi: `${JENIS_LOKASI().trafo_gi}`,
                    status_listrik: 1,
                    jenis_layanan: "NON KTT",
                    page:-1,
                    limit:-1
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
        />
      </td>
      <td className="narrow-column">
  <Form.Control
    {...register(`arus${index}`, {
      value: row?.arus || '', // Menampilkan data jika ada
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
      value: row?.eksekusi_gangguan || '', // Menampilkan data jika ada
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
      value: row?.uraian || '', // Menampilkan data jika ada
      onChange: (e) => handleRowChange(index, 'uraian', e.target.value),
    })} 
    isInvalid={errors[`uraian${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`uraian${index}`]?.message}
  </Form.Control.Feedback>
</td>
      <td className="narrow-column">
  <Form.Control
    {...register(`tmp${index}`, {
      value: row?.tmp || '', // Menampilkan data jika ada
      onChange: (e) => handleRowChange(index, 'tmp', e.target.value),
    })} 
    isInvalid={errors[`tmp${index}`]}
  />
  <Form.Control.Feedback type="invalid">
    {errors[`tmp${index}`]?.message}
  </Form.Control.Feedback>
</td>
              <td className="aksi-column">
              {/* <div className="aksi-buttons"> */}
                <Button variant="danger" onClick={() => handleDeleteRow(index)} tooltip="Hapus">X</Button>
                <Button variant="success" onClick={() => handleSimpanRow(index)} tooltip="sudah diedit?">✓</Button>
                {/* </div> */}
                </td>
            </tr>
          ))}
        </tbody>
        
      </Table>
          <Row className='mb-2'>
                      
                      <Col md={9}>
                        <Row>
                          <Col md={2} className='mb-3'>
                            <InputGroup>
                            
                              <InputForm control={control}  placeholder='Beban A' name={'beban_a'} />
                              <InputGroup.Text>A</InputGroup.Text>
                            </InputGroup>
                            {get(errors, "beban_a") && (
                              <div className='invalid-feedback d-block'>
                                {get(errors, "beban_a")?.message}
                              </div>
                            )}
                          </Col>
                          <Col md={2} className='mb-3'>
                            <InputGroup>
                            
                              <InputForm control={control}  placeholder='Beban MW' name={'beban_mw'} />
                              <InputGroup.Text>MW</InputGroup.Text>
                            </InputGroup>
                            {get(errors, "beban_mw") && (
                              <div className='invalid-feedback d-block'>
                                {get(errors, "beban_mw")?.message}
                              </div>
                            )}
                          </Col>
                          <Col md={2} className='mb-3'>
                            <InputGroup>
                            
                              <InputForm control={control}  placeholder='Beban MWH' name={'beban_mwh'} />
                              <InputGroup.Text>MWH</InputGroup.Text>
                            </InputGroup>
                            {get(errors, "beban_mwh") && (
                              <div className='invalid-feedback d-block'>
                                {get(errors, "beban_mwh")?.message}
                              </div>
                            )}
                          </Col>
                          <Col md={2} className='mb-3'>
                            <InputGroup>
                            
                              <InputForm control={control}  placeholder='RP ENS' name={'ens'} />
                              <InputGroup.Text>M</InputGroup.Text>
                            </InputGroup>
                            {get(errors, "ens") && (
                              <div className='invalid-feedback d-block'>
                                {get(errors, "ens")?.message}
                              </div>
                            )}
                          </Col>
                          
                        </Row>
                      </Col>
                    </Row>  
    </CardWidget>

   
  
                  <hr className='mt-2' />
                  <div className='d-flex gap-2 mt-1'>
                    <Button type='submit' variant='primary'  isLoading={loading} >
                      Simpan
                    </Button>
                    {/* <Button type='button' variant='primary' isLoading={loading} onClick={handleButtonClick}>
                      + Buat Jurnal Baru
                    </Button> */}
                     <a className='btn btn-primary' type='button' onClick={handleButtonClick}>
                      + Buat Jurnal Baru
                    </a>
                  
                    <a className='btn btn-danger' type='button'
                      onClick={() => { navigate('/opsisdis/gangguan-sistem/gangguan-sub-sistem') }}>
                      Back
                    </a>
                  </div>
                </Form>
              </FormData>
            </Card.Body>
          </Card>
        </Col>
      </Row>


    </>
  );
}

export default UpdateRekapPadamEdit;
